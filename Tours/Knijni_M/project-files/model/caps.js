// The static model and section levels use scene.target coordinates, in metres.
// Keep one position cache per source mesh, independent of the camera and cut.
function collectMeshes(scene) {
    scene.target.updateWorldMatrix(true, true);
    const inverse = scene.target.matrixWorld.clone().invert();
    const point = scene.target.position.clone();
    const meshes = [];
    scene.model.traverseVisible(mesh => {
        if (!mesh.isMesh || mesh.material.visible === false) return;
        const { attributes, index, drawRange } = mesh.geometry;
        const start = drawRange.start;
        const end = Math.min(index?.count ?? attributes.position.count, start + drawRange.count);
        if (end - start < 3) return;
        const ids = index?.array.subarray(start, end);
        const count = index ? attributes.position.count : end - start;
        const base = inverse.clone().multiply(mesh.matrixWorld);
        const transform = base.clone();
        const instance = base.clone();
        for (let j = 0; j < (mesh.isInstancedMesh ? mesh.count : 1); j++) {
            if (mesh.isInstancedMesh) {
                mesh.getMatrixAt(j, instance);
                transform.multiplyMatrices(base, instance);
            }
            const vertices = new Float32Array(count * 3);
            const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
            for (let i = 0; i < vertices.length; i += 3) {
                mesh.getVertexPosition(i / 3 + (index ? 0 : start), point)
                    .applyMatrix4(transform).toArray(vertices, i);
                for (let k = 0; k < 3; k++) {
                    min[k] = Math.min(min[k], vertices[i + k]);
                    max[k] = Math.max(max[k], vertices[i + k]);
                }
            }
            meshes.push({ vertices, min, max, ids, bins: [] });
        }
    });
    return meshes;
}

// Large meshes get a lazy interval index for each used axis. Store each
// triangle once, in the smallest tree node covering its entire extent.
const leaves = 32;
function indexFor(mesh, axis) {
    const { vertices: v, ids } = mesh;
    const min = mesh.min[axis], scale = leaves / (mesh.max[axis] - min);
    const leaf = h => leaves + Math.max(0, Math.min(leaves - 1, Math.floor((h - min) * scale)));
    const bins = Array.from({ length: 2 * leaves }, () => []);
    const count = ids?.length ?? v.length / 3;
    for (let i = 0; i < count; i += 3) {
        const a = v[3 * (ids ? ids[i] : i) + axis];
        const b = v[3 * (ids ? ids[i + 1] : i + 1) + axis];
        const c = v[3 * (ids ? ids[i + 2] : i + 2) + axis];
        if (a === b && b === c) continue;
        let l = leaf(Math.min(a, b, c)), r = leaf(Math.max(a, b, c));
        while (l !== r) {
            l >>= 1;
            r >>= 1;
        }
        bins[l].push(i);
    }
    return { leaf, bins: bins.map(items => new Uint32Array(items)) };
}

// Intersect triangles with a plane. Orient segments using triangle winding
// to distinguish openings from solids. Quantise shared sweep events to 1 µm.
function trace(mesh, axis, h, span) {
    if (h <= mesh.min[axis] || h >= mesh.max[axis]) return;
    const { vertices: v, ids } = mesh;
    const u = axis === 0 ? 2 : 0, w = axis === 1 ? 2 : 1;
    const edges = [], events = [];
    function intersect(i) {
        let a = 3 * (ids ? ids[i] : i);
        let b = 3 * (ids ? ids[i + 1] : i + 1);
        let c = 3 * (ids ? ids[i + 2] : i + 2);
        const upA = v[a + axis] > h, upB = v[b + axis] > h, upC = v[c + axis] > h;
        if (upA === upB && upB === upC) return;
        if (upA === upB) {
            const d = c;
            c = b; b = a; a = d;
        } else if (upA === upC) {
            const d = a;
            a = b; b = c; c = d;
        }
        const t = (h - v[a + axis]) / (v[b + axis] - v[a + axis]);
        const s = (h - v[a + axis]) / (v[c + axis] - v[a + axis]);
        const x1 = v[a + u] + t * (v[b + u] - v[a + u]);
        const x2 = v[a + u] + s * (v[c + u] - v[a + u]);
        const z1 = Math.round((v[a + w] + t * (v[b + w] - v[a + w])) * 1e6) / 1e6;
        const z2 = Math.round((v[a + w] + s * (v[c + w] - v[a + w])) * 1e6) / 1e6;
        if (z1 === z2) return;
        const start = Math.min(z1, z2), end = Math.max(z1, z2);
        edges.push({
            start, end, x: z1 < z2 ? x1 : x2, mid: 0, slope: (x2 - x1) / (z2 - z1),
            dir: (z1 < z2) === (v[a + axis] > h) ? 1 : -1,
        });
        events.push(start, end);
    }
    const count = ids?.length ?? v.length / 3;
    if (count < 2048) {
        for (let i = 0; i < count; i += 3) intersect(i);
    } else {
        const { leaf, bins } = mesh.bins[axis] ??= indexFor(mesh, axis);
        for (let j = leaf(h); j > 0; j >>= 1) {
            for (const i of bins[j]) intersect(i);
        }
    }

    edges.sort((a, b) => a.start - b.start);
    events.sort((a, b) => a - b);
    const active = [];
    let cursor = 0;
    for (let i = 1; i < events.length; i++) {
        const z0 = events[i - 1], z1 = events[i];
        if (z0 === z1) continue;
        let n = 0;
        for (const e of active) if (e.end > z0) active[n++] = e;
        active.length = n;
        while (cursor < edges.length && edges[cursor].start <= z0) active.push(edges[cursor++]);
        if (!active.length || active.length % 2) continue;
        let total = 0;
        for (const e of active) {
            e.mid = e.x + ((z0 + z1) * 0.5 - e.start) * e.slope;
            total += e.dir;
        }
        // Avoid drawing across the room when a contour is open.
        if (total) continue;
        active.sort((a, b) => a.mid - b.mid);
        let winding = 0, left;
        for (const e of active) {
            if (!winding) left = e;
            winding += e.dir;
            if (!winding && e.mid - left.mid > 1e-7) span(left, e, z0, z1);
        }
    }
}

function capMaterial(three, ink, clippingPlanes) {
    return new three.ShaderMaterial({
        side: 2,
        uniforms: { ink: { value: ink } },
        clipping: true,
        clippingPlanes,
        vertexShader: `
            #include <clipping_planes_pars_vertex>
            void main() {
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                #include <clipping_planes_vertex>
            }`,
        fragmentShader: `
            uniform vec3 ink;
            #include <clipping_planes_pars_fragment>
            void main() {
                #include <clipping_planes_fragment>
                gl_FragColor = vec4(ink, 1.0);
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
            }`,
    });
}

function makeFace(three, target, material, axis, side) {
    const geometry = new three.PlaneGeometry(1, 1);
    const Position = geometry.attributes.position.constructor;
    geometry.setIndex(null);
    geometry.deleteAttribute("uv");
    geometry.deleteAttribute("normal");
    let buffer = new Position(9216, 3);
    geometry.setAttribute("position", buffer);
    const cap = new three.Mesh(geometry, material);
    cap.name = "Сечение";
    cap.userData.sectionCap = true;
    cap.frustumCulled = false;
    cap.visible = false;
    target.add(cap);
    const u = axis === 0 ? 2 : 0, w = axis === 1 ? 2 : 1;
    let used = 0, last;
    function put(x, z) {
        buffer.array[used + u] = x;
        buffer.array[used + w] = z;
        used += 3;
    }
    function span(l, r, a, b) {
        if (used + 18 > buffer.array.length) {
            const more = new Position(buffer.array.length * 2, 3);
            more.array.set(buffer.array);
            geometry.dispose();
            buffer = more;
            geometry.setAttribute("position", buffer);
        }
        const x0 = l.x + (a - l.start) * l.slope, x1 = r.x + (a - r.start) * r.slope;
        const x2 = l.x + (b - l.start) * l.slope, x3 = r.x + (b - r.start) * r.slope;
        put(x0, a); put(x2, b); put(x1, a);
        put(x1, a); put(x2, b); put(x3, b);
    }

    function update(level, meshes) {
        cap.visible = level != null;
        if (!cap.visible || last === level) return;
        last = level;
        used = 0;
        // Sample just inside the retained half-space for cuts on existing faces.
        const h = level + (side ? -2e-6 : 2e-6);
        for (const mesh of meshes) trace(mesh, axis, h, span);
        cap.position.setComponent(axis, level);
        geometry.setDrawRange(0, used / 3);
        buffer.clearUpdateRanges();
        if (used) {
            buffer.addUpdateRange(0, used);
            buffer.needsUpdate = true;
        }
    }
    function dispose() {
        cap.removeFromParent();
        geometry.dispose();
    }
    return { update, dispose };
}

function linear(channel) {
    const s = channel / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function buildCaps({ scene, three }, planes) {
    let meshes;
    const ink = new Float32Array(3);
    const faces = Array(6);
    const materials = Array(3);
    function update(enabled, levels, hex) {
        const color = parseInt(hex.slice(1), 16);
        ink[0] = linear(color >> 16);
        ink[1] = linear((color >> 8) & 255);
        ink[2] = linear(color & 255);
        for (let i = 0; i < 6; i++) {
            const level = enabled ? levels[i] : null;
            if (!faces[i] && level != null) {
                meshes ??= collectMeshes(scene);
                const axis = i >> 1;
                // Other axes clip the cap in the shader. Only the moved face
                // needs new triangles, even when all six sections are active.
                materials[axis] ??= capMaterial(three, ink,
                    planes.filter((_, j) => (j >> 1) !== axis));
                faces[i] = makeFace(three, scene.target, materials[axis], axis, i & 1);
            }
            faces[i]?.update(level, meshes);
        }
    }
    function dispose() {
        for (const face of faces) face?.dispose();
        for (const material of materials) material?.dispose();
        faces.length = materials.length = 0;
        meshes = undefined;
    }
    return { update, dispose };
}
