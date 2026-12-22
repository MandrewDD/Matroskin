// The GLB is static. Project once per camera pose, then inspect only triangles
// touching the pointer neighbourhood, including those just outside the silhouette.
function projectMeshes(scene, camera, three, width, height, planes) {
    const meshes = [];
    const view = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);
    const instance = view.clone();
    const vertex = camera.position.clone();
    const clip = new three.Vector4();
    scene.target.updateWorldMatrix(true, true);
    const inverse = scene.target.matrixWorld.clone().invert();
    function add(mesh) {
        if (!mesh.isMesh || mesh.userData.noHit || mesh.material.visible === false) return;
        const { index, attributes, drawRange } = mesh.geometry;
        const start = drawRange.start;
        const end = Math.min(index?.count ?? attributes.position.count, start + drawRange.count);
        const count = index ? attributes.position.count : end;
        if (end - start < 3) return;
        for (let n = 0; n < (mesh.isInstancedMesh ? mesh.count : 1); n++) {
            const world = mesh.matrixWorld.clone();
            if (mesh.isInstancedMesh) {
                mesh.getMatrixAt(n, instance);
                world.multiply(instance);
            }
            const matrix = view.clone().multiply(world);
            const points = new Float64Array(3 * count);
            const local = planes.length ? new Float64Array(3 * count) : null;
            const transform = inverse.clone().multiply(world);
            for (let i = 0; i < count; i++) {
                mesh.getVertexPosition(i, vertex);
                clip.copy(vertex).applyMatrix4(matrix);
                if (local) vertex.applyMatrix4(transform).toArray(local, i * 3);
                const invW = 1 / clip.w;
                points[3 * i] = (1 + clip.x * invW) * width / 2;
                points[3 * i + 1] = (1 - clip.y * invW) * height / 2;
                // In orthographic projection W is always one. Reversed NDC
                // depth keeps closer points larger and reserves zero for misses.
                points[3 * i + 2] = camera.isOrthographicCamera ? 2 - clip.z : invW;
            }
            meshes.push({
                points, local, index: index?.array, start, end,
                side: mesh.material.side, mirrored: world.determinant() < 0,
            });
        }
    }
    scene.model.traverseVisible(add);
    for (const mesh of scene.target.children) {
        if (mesh.visible && mesh.userData.sectionCap) add(mesh);
    }
    return meshes;
}

function cross(a, b, p) {
    return (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
}

// A signed distance divided by clip W is linear in screen space.
// Clip only the triangles under the pointer, before visibility and snapping.
function trim(polygon, plane) {
    const output = [];
    let a = polygon.at(-1);
    for (const b of polygon) {
        const u = a.d[plane], v = b.d[plane];
        if (u * v < 0) {
            const mix = (x, y) => (y * u - x * v) / (u - v);
            output.push({
                x: mix(a.x, b.x), y: mix(a.y, b.y), q: mix(a.q, b.q),
                d: a.d.map((value, i) => mix(value, b.d[i])),
            });
        }
        if (v >= 0) output.push(b);
        a = b;
    }
    return output;
}

function nearbyFaces({ meshes, planes, ortho, minDepth, maxDepth }, x, y, radius) {
    const faces = [];
    const left = x - radius, right = x + radius, top = y - radius, bottom = y + radius;
    for (const { points, local, index, side, mirrored, start, end } of meshes) {
        const vertices = new Map();
        function at(i) {
            let p = vertices.get(i);
            if (!p) {
                p = { x: points[i], y: points[i + 1], q: points[i + 2] };
                p.d = planes.map(({ axis, sign, level }) => {
                    const diff = (local[i + axis] - level) * sign;
                    return Math.abs(diff) < 1e-6 ? 0 : diff * (ortho ? 1 : p.q);
                });
                p.d.push(p.q - minDepth, maxDepth - p.q);
                vertices.set(i, p);
            }
            return p;
        }
        for (let i = start; i + 2 < end; i += 3) {
            const j = 3 * (index ? index[i] : i);
            const k = 3 * (index ? index[i + 1] : i + 1);
            const l = 3 * (index ? index[i + 2] : i + 2);
            if ((points[j] < left && points[k] < left && points[l] < left) ||
                (points[j] > right && points[k] > right && points[l] > right) ||
                (points[j + 1] < top && points[k + 1] < top && points[l + 1] < top) ||
                (points[j + 1] > bottom && points[k + 1] > bottom && points[l + 1] > bottom)) continue;
            const a = at(j), b = at(k), c = at(l);
            const area = cross(a, b, c);
            if (!area || (!ortho && (a.q <= 0 || b.q <= 0 || c.q <= 0))) continue;
            // Screen Y increases downwards. Three.js reverses winding for mirrored meshes.
            const front = (area < 0) !== mirrored;
            if ((side === 0 && !front) || (side === 1 && front)) continue;
            let polygon = [a, b, c];
            for (let n = 0; n < a.d.length && polygon.length; n++) {
                if (polygon.some(p => p.d[n] < 0)) polygon = trim(polygon, n);
            }
            for (let n = 2; n < polygon.length; n++) {
                const a = polygon[0], b = polygon[n - 1], c = polygon[n];
                const area = cross(a, b, c);
                if (Math.abs(area) > 1e-9) faces.push({ a, b, c, area });
            }
        }
    }
    return faces;
}

// Both depth keys vary linearly in screen space, even on a slanted face.
function depthAt({ a, b, c, area }, p, extend = false) {
    const u = cross(a, p, c) / area;
    const v = cross(a, b, p) / area;
    if (!extend && (u < -1e-9 || v < -1e-9 || u + v > 1 + 1e-9)) return 0;
    return a.q + (b.q - a.q) * u + (c.q - a.q) * v;
}

function frontDepth(faces, p) {
    let q = 0;
    for (const face of faces) q = Math.max(q, depthAt(face, p));
    return q;
}

function closestVisible(candidates, faces, { width, height }) {
    candidates.sort((a, b) => a.distance - b.distance || b.q - a.q);
    for (const p of candidates) {
        if (p.x < 0 || p.y < 0 || p.x > width || p.y > height) continue;
        if (!faces.some(face => depthAt(face, p) > p.q * (1 + 1e-8))) return p;
    }
}

function nearestVertex(faces, x, y, radius, viewport) {
    const vertices = [];
    for (const { a, b, c } of faces) {
        for (const p of [a, b, c]) {
            if (p.distance !== undefined) continue;
            p.distance = Math.hypot(p.x - x, p.y - y);
            if (p.distance <= radius) vertices.push(p);
        }
    }
    return closestVisible(vertices, faces, viewport);
}

function nearestEdge(faces, x, y, radius, viewport) {
    const edges = new Map();
    for (const face of faces) {
        const { a, b, c } = face;
        for (const [start, end, opposite] of [[a, b, c], [b, c, a], [c, a, b]]) {
            const dx = end.x - start.x, dy = end.y - start.y;
            const fraction = ((x - start.x) * dx + (y - start.y) * dy) / (dx * dx + dy * dy);
            const t = Math.max(0, Math.min(1, fraction));
            const px = start.x + t * dx, py = start.y + t * dy;
            const distance = Math.hypot(px - x, py - y);
            if (distance > radius) continue;
            // Use positions, not GLB indices. UV seams can duplicate both endpoints.
            const first = [start.x, start.y, start.q].join(",");
            const last = [end.x, end.y, end.q].join(",");
            const key = first < last ? first + "/" + last : last + "/" + first;
            const other = edges.get(key);
            if (other) {
                // The diagonal of a triangulated planar polygon is not a physical edge.
                const depth = depthAt(other.face, opposite, true);
                other.diagonal = Math.abs(depth - opposite.q) < opposite.q * 1e-7;
            } else {
                edges.set(key, { x: px, y: py, q: start.q + t * (end.q - start.q), distance, face });
            }
        }
    }
    return closestVisible([...edges.values()].filter(edge => !edge.diagonal), faces, viewport);
}

export function createModelSnap(model, lighting) {
    const { scene, three } = lighting;
    const cameraForView = () => lighting.displayCamera?.() ?? lighting.camera;
    const uncut = [];
    let cache;

    function pick(clientX, clientY, tolerance = 10) {
        const camera = cameraForView();
        const ortho = Boolean(camera.isOrthographicCamera);
        const { left, top, width, height } = model.getBoundingClientRect();
        const x = clientX - left, y = clientY - top;
        if (!width || !height || x < 0 || x > width || y < 0 || y > height) return null;
        camera.updateWorldMatrix(true, false);
        scene.target.updateWorldMatrix(true, false);
        const matrix = camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse)
            .multiply(scene.target.matrixWorld);
        const levels = lighting.section?.levels ?? uncut;
        if (!cache || ortho !== cache.ortho || levels !== cache.levels ||
                !cache.matrix.equals(matrix) || width !== cache.width || height !== cache.height) {
            const planes = levels.flatMap((level, i) => level === null ? [] :
                [{ axis: i >> 1, sign: i % 2 ? -1 : 1, level }]);
            const meshes = projectMeshes(scene, camera, three, width, height, planes);
            const minDepth = ortho ? 1 : 1 / camera.far;
            const maxDepth = ortho ? 3 : 1 / camera.near;
            cache = { matrix, width, height, levels, planes, meshes, ortho, minDepth, maxDepth };
        }
        const faces = nearbyFaces(cache, x, y, tolerance);
        if (!faces.length) return null;
        // A single wall can hide thousands of vertices. Check likely blockers first.
        const depth = face => Math.max(face.a.q, face.b.q, face.c.q);
        faces.sort((a, b) => depth(b) - depth(a));
        let kind = "vertex";
        let hit = nearestVertex(faces, x, y, tolerance, cache);
        if (!hit) {
            kind = "edge";
            hit = nearestEdge(faces, x, y, tolerance * 0.7, cache);
        }
        if (!hit) {
            kind = "face";
            hit = { x, y, q: frontDepth(faces, { x, y }) };
            if (!hit.q) return null;
        }
        const ray = camera.position.clone().set(2 * hit.x / width - 1, 1 - 2 * hit.y / height, ortho ? 2 - hit.q : 0)
            .applyMatrix4(camera.projectionMatrixInverse);
        if (!ortho) ray.multiplyScalar(-1 / (hit.q * ray.z));
        ray.applyMatrix4(camera.matrixWorld);
        scene.target.worldToLocal(ray);
        return { kind, point: [ray.x, -ray.z, ray.y] };
    }

    function project(point) {
        const camera = cameraForView();
        camera.updateWorldMatrix(true, false);
        const local = camera.position.clone().set(point[0], point[2], -point[1]);
        const p = scene.target.localToWorld(local)
            .applyMatrix4(camera.matrixWorldInverse);
        if (-p.z < camera.near || -p.z > camera.far) return null;
        p.applyMatrix4(camera.projectionMatrix);
        const { width, height } = model.getBoundingClientRect();
        return { x: (1 + p.x) * width / 2, y: (1 - p.y) * height / 2 };
    }

    function onViewChange(fn) {
        const update = () => fn();
        const invalidate = () => {
            cache = null;
            fn();
        };
        const observer = new ResizeObserver(update);
        observer.observe(model);
        model.addEventListener("camera-change", update);
        model.addEventListener("section-change", invalidate);
        model.addEventListener("projection-change", invalidate);
        return () => {
            cache = null;
            observer.disconnect();
            model.removeEventListener("camera-change", update);
            model.removeEventListener("section-change", invalidate);
            model.removeEventListener("projection-change", invalidate);
        };
    }

    return { pick, project, onViewChange };
}
