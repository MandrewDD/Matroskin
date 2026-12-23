// An in-memory GLB keeps the camera, section, snap and drawing code identical
// for every model. Only the original project URL is offered for download.
export function binaryScene(scene) {
    const parts = [];
    let length = 0;
    function append(bytes) {
        const offset = length;
        parts.push(bytes);
        length += bytes.byteLength;
        if (length > 512 * 1024 * 1024) throw Error("Model too large");
        const pad = (4 - length % 4) % 4;
        if (pad) {
            parts.push(new Uint8Array(pad));
            length += pad;
        }
        return offset;
    }
    function finish() {
        scene.buffers = [{ byteLength: length }];
        const json = new TextEncoder().encode(JSON.stringify(scene));
        const spaces = " ".repeat((4 - json.length % 4) % 4);
        const size = json.length + spaces.length;
        return new Blob([
            new Uint32Array([0x46546c67, 2, 28 + size + length, size, 0x4e4f534a]),
            json, spaces, new Uint32Array([length, 0x004e4942]), ...parts,
        ], { type: "model/gltf-binary" });
    }
    return { append, finish };
}

export function meshGLB(items) {
    const scene = {
        asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [] }],
        nodes: [], meshes: [], materials: [], accessors: [], bufferViews: [],
    };
    const blob = binaryScene(scene);
    const materials = new Map();
    const attributes = new Map();

    function accessor(array, width) {
        if (attributes.has(array)) return attributes.get(array);
        const bufferView = scene.bufferViews.length;
        const values = width === 1 ? Uint32Array : Float32Array;
        const data = array instanceof values ? array : new values(array);
        if (!data.length || data.length % width) throw Error("Invalid geometry");
        const entry = {
            bufferView, count: data.length / width,
            type: width === 1 ? "SCALAR" : "VEC3",
            componentType: width === 1 ? 5125 : 5126,
        };
        if (width === 3) {
            const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
            for (let i = 0; i < data.length; i++) {
                const k = i % 3;
                min[k] = Math.min(min[k], data[i]);
                max[k] = Math.max(max[k], data[i]);
            }
            if (!min.every(Number.isFinite) || !max.every(Number.isFinite)) throw Error("Invalid vertex");
            Object.assign(entry, { min, max });
        }
        scene.bufferViews.push({ buffer: 0, byteOffset: blob.append(data), byteLength: data.byteLength });
        const index = scene.accessors.push(entry) - 1;
        attributes.set(array, index);
        return index;
    }

    for (const { positions, indices, normals, colors, color, matrix, points } of items) {
        const count = positions.length / 3;
        const primitive = { attributes: { POSITION: accessor(positions, 3) } };
        if (points) primitive.mode = 0;
        else if ((indices?.length ?? count) % 3) throw Error("Incomplete triangles");
        if (indices) {
            for (let i = 0; i < indices.length; i++) {
                if (indices[i] < 0 || indices[i] >= count) throw Error("Invalid triangle");
            }
            primitive.indices = accessor(indices, 1);
        }
        if (normals?.length === positions.length) primitive.attributes.NORMAL = accessor(normals, 3);
        if (colors?.length === positions.length) primitive.attributes.COLOR_0 = accessor(colors, 3);
        const rgb = colors ? [1, 1, 1] : [0, 1, 2].map(i =>
            Number.isFinite(color?.[i]) ? Math.min(1, Math.max(0, color[i])) : 0.74);
        const key = rgb.join(",");
        if (!materials.has(key)) {
            materials.set(key, scene.materials.length);
            scene.materials.push({
                doubleSided: true,
                pbrMetallicRoughness: { baseColorFactor: [rgb[0], rgb[1], rgb[2], 1], metallicFactor: 0 },
            });
        }
        primitive.material = materials.get(key);
        const node = { mesh: scene.meshes.push({ primitives: [primitive] }) - 1 };
        if (matrix) {
            if (matrix.length !== 16 || !matrix.every(Number.isFinite)) throw Error("Invalid transform");
            node.matrix = Array.from(matrix);
        }
        scene.scenes[0].nodes.push(scene.nodes.push(node) - 1);
    }
    if (!scene.meshes.length) throw Error("No visible geometry");
    return blob.finish();
}
