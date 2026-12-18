// Open CASCADE keeps the CAD axes. web-ifc already supplies Y-up placement
// matrices with the IFC project unit converted to metres.
const zUpToYUp = [1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1];

async function readBrep(bytes, format, append) {
    const { default: createOCCT } = await import("../lib/occt/occt-import-js.js?v=37ee5cc07f211b0f");
    const wasm = new URL("../lib/occt/occt-import-js.wasm?v=37ee5cc07f211b0f", import.meta.url);
    const occt = await createOCCT({ locateFile: () => wasm.href });
    const result = occt.ReadFile(format, bytes, { linearUnit: "meter" });
    if (!result.success) throw new Error("Cannot read CAD data.");
    for (const mesh of result.meshes) {
        append({
            vertices: mesh.attributes.position.array,
            normals: mesh.attributes.normal?.array,
            indices: mesh.index.array,
            matrix: zUpToYUp,
            color: mesh.color,
            faces: mesh.brep_faces.some(face => face.color) ? mesh.brep_faces : undefined,
        });
    }
}

async function readIFC(bytes, append) {
    const { IfcAPI, GEOM_TRIANGLES } = await import("../lib/ifc/web-ifc-api.js?v=37ee5cc07f211b0f");
    const wasm = new URL("../lib/ifc/web-ifc.wasm?v=37ee5cc07f211b0f", import.meta.url);
    const api = new IfcAPI();
    // Single-threaded WASM inside the import worker works without COOP/COEP.
    await api.Init(() => wasm.href, true);
    const id = api.OpenModel(bytes, { COORDINATE_TO_ORIGIN: true });
    if (id < 0) throw new Error("Cannot read IFC data.");
    try {
        api.StreamAllMeshes(id, mesh => {
            for (let i = 0; i < mesh.geometries.size(); i++) {
                const part = mesh.geometries.get(i);
                if (part.geomType !== GEOM_TRIANGLES) continue;
                const geometry = api.GetGeometry(id, part.geometryExpressID);
                try {
                    // web-ifc copies out interleaved position/normal triples.
                    const vertices = api.GetVertexArray(geometry.GetVertexData(), geometry.GetVertexDataSize());
                    const indices = api.GetIndexArray(geometry.GetIndexData(), geometry.GetIndexDataSize());
                    const { x, y, z } = part.color;
                    append({
                        vertices, indices, stride: 6, normals: vertices.subarray(3),
                        matrix: part.flatTransformation,
                        color: part.hasColor ? [x, y, z] : undefined,
                    });
                } finally {
                    geometry.delete();
                }
            }
        });
    } finally {
        api.CloseModel(id);
    }
}

function place(part, target, offset, firstIndex) {
    const { vertices, stride = 3, normals, indices, matrix: m } = part;
    // Inverse transpose up to scale, including mirrored IFC placements.
    const [a, b, c, , d, e, f, , g, h, i] = m;
    const nx = [e * i - f * h, f * g - d * i, d * h - e * g];
    const ny = [h * c - i * b, i * a - g * c, g * b - h * a];
    const nz = [b * f - c * e, c * d - a * f, a * e - b * d];
    const sign = Math.sign(a * nx[0] + b * nx[1] + c * nx[2]);
    if (!sign) throw new Error("Invalid CAD placement.");
    for (let k = 0, p = offset; k < vertices.length; k += stride, p += 3) {
        const x = vertices[k], y = vertices[k + 1], z = vertices[k + 2];
        target.positions[p] = a * x + d * y + g * z + m[12];
        target.positions[p + 1] = b * x + e * y + h * z + m[13];
        target.positions[p + 2] = c * x + f * y + i * z + m[14];
        if (normals) {
            const u = normals[k], v = normals[k + 1], w = normals[k + 2];
            const X = nx[0] * u + ny[0] * v + nz[0] * w;
            const Y = nx[1] * u + ny[1] * v + nz[1] * w;
            const Z = nx[2] * u + ny[2] * v + nz[2] * w;
            const scale = sign / (Math.hypot(X, Y, Z) || 1);
            target.normals[p] = X * scale;
            target.normals[p + 1] = Y * scale;
            target.normals[p + 2] = Z * scale;
        }
    }
    const base = offset / 3;
    // OCCT gives each B-rep face its own vertices and an inclusive range
    // of triangles. Keep face overrides without drawing each face separately.
    if (part.faces) {
        const fallback = part.color ?? [0.74, 0.74, 0.74];
        for (const face of part.faces) {
            const rgb = face.color ?? fallback;
            for (let k = face.first * 3; k < (face.last + 1) * 3; k++) {
                target.colors.set(rgb, offset + indices[k] * 3);
            }
        }
    }
    for (let k = 0; k < indices.length; k += 3) {
        target.indices[firstIndex++] = indices[k] + base;
        target.indices[firstIndex++] = indices[k + (sign < 0 ? 2 : 1)] + base;
        target.indices[firstIndex++] = indices[k + (sign < 0 ? 1 : 2)] + base;
    }
}

export async function readCAD(buffer, extension) {
    // One draw per material instead of a separate draw for every BIM element.
    const groups = new Map();
    let remaining = 512 * 1024 * 1024;
    function append(part) {
        if (!part.indices.length) return;
        const length = 3 * part.vertices.length / (part.stride ?? 3);
        // Stop repeated BIM placements before allocating an oversized GLB.
        const attributes = 1 + Number(Boolean(part.normals)) + Number(Boolean(part.faces));
        remaining -= 4 * (length * attributes + part.indices.length);
        if (remaining < 0) throw new Error("CAD geometry too large.");
        const key = (part.faces ? "faces" : String(part.color)) + "/" + Boolean(part.normals);
        if (!groups.has(key)) groups.set(key, { parts: [], length: 0, count: 0 });
        const group = groups.get(key);
        group.parts.push(part);
        group.length += length;
        group.count += part.indices.length;
    }
    const bytes = new Uint8Array(buffer);
    if (extension === "ifc") await readIFC(bytes, append);
    else if (extension === "step" || extension === "stp") await readBrep(bytes, "step", append);
    else if (extension === "iges" || extension === "igs") await readBrep(bytes, "iges", append);
    else throw new Error("Unknown CAD format.");
    if (!groups.size) throw new Error("No CAD surfaces.");

    return Array.from(groups.values(), ({ parts, length, count }) => {
        const mesh = {
            positions: new Float32Array(length),
            indices: new Uint32Array(count),
            color: parts[0].color ?? undefined,
            colors: parts[0].faces ? new Float32Array(length) : undefined,
            normals: parts[0].normals ? new Float32Array(length) : undefined,
        };
        let offset = 0, firstIndex = 0;
        for (const part of parts) {
            place(part, mesh, offset, firstIndex);
            offset += 3 * part.vertices.length / (part.stride ?? 3);
            firstIndex += part.indices.length;
        }
        return mesh;
    });
}
