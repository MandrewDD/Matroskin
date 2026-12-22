import { Euler, Matrix4, Quaternion, Vector3 } from "../lib/mesh/loaders.js?v=37ee5cc07f211b0f";
import { triangulateFace } from "./import-faces.js?v=37ee5cc07f211b0f";
import { readBlocks } from "./import-blend-dna.js?v=37ee5cc07f211b0f";

// Only serialized base meshes from the saved view layer are read. No code,
// modifiers, linked libraries, animation or geometry node graphs are evaluated.
function* visibleObjects(file, scene) {
    const layer = file.link("cur_view_layer", scene) ?? scene.field("view_layers")?.link("first");
    const seen = new Set();
    const enabledRender = 1 << 7, hideRender = 1 << 2;
    let base = layer?.field("object_bases")?.link("first");
    while (base && !seen.has(base)) {
        seen.add(base);
        const object = base.link("object");
        if (object?.type.name === "Object" && (base.int("flag_from_collection") & enabledRender)
            && !(object.int("restrictflag") & hideRender)) {
            yield object;
        }
        base = base.link("next");
    }
}

function rotation(object, prefix) {
    const mode = object.int("rotmode");
    if (mode === 0) {
        const [w, x, y, z] = object.floats(prefix + "quat", 4);
        return new Quaternion(x, y, z, w).normalize();
    }
    if (mode === -1) {
        const axis = new Vector3(...object.floats(prefix + "rotAxis", 3)).normalize();
        return new Quaternion().setFromAxisAngle(axis, object.floats(prefix + "rotAngle", 1)[0]);
    }
    // Blender applies Euler rotations about fixed axes. Three uses moving axes.
    const order = [null, "ZYX", "YZX", "ZXY", "XZY", "YXZ", "XYZ"][mode];
    if (!order) throw new Error("Unsupported Blender rotation.");
    return new Quaternion().setFromEuler(new Euler(...object.floats(prefix + "rot", 3), order));
}

function worldMatrix(object, cache, depth = 0) {
    if (depth > 256) throw new Error("Invalid Blender object hierarchy.");
    if (cache.has(object)) return cache.get(object);
    const vector = name => new Vector3(...object.floats(name, 3));
    const matrix = new Matrix4().compose(
        vector("loc").add(vector("dloc")),
        rotation(object, "d").multiply(rotation(object, "")),
        vector("size").multiply(vector("dscale")),
    );
    const parent = object.link("parent");
    if (parent) {
        matrix.premultiply(new Matrix4().fromArray(object.floats("parentinv", 16)));
        matrix.premultiply(worldMatrix(parent, cache, depth + 1));
    }
    cache.set(object, matrix);
    return matrix;
}

function attribute(mesh, name, legacyLayer) {
    const storage = mesh.field("attribute_storage");
    const attributes = storage?.link("dna_attributes");
    if (attributes) {
        for (const attr of attributes.items(storage.int("dna_attributes_num"))) {
            if (attr.link("name")?.text() === name) return attr.link("data")?.link("data");
        }
    }
    // Blender 4.x stores these attributes in CustomData layers.
    const data = mesh.field(legacyLayer);
    const layers = data?.link("layers");
    if (layers) {
        for (const layer of layers.items(data.int("totlayer"))) {
            if (layer.field("name")?.text() === name) return layer.link("data");
        }
    }
}

function array(block, Type, length) {
    const view = block?.view;
    if (!view || view.byteLength < length * 4) throw new Error("Missing Blender mesh attribute.");
    // Blender 5.x blocks may start at arbitrary byte offsets.
    return new Type(view.buffer.slice(view.byteOffset, view.byteOffset + length * 4));
}

function readMesh(mesh) {
    const vertices = mesh.int("totvert"), faces = mesh.int("totpoly"), loops = mesh.int("totloop");
    if (vertices < 3 || faces < 1) return null;
    if (loops < 3 * faces || loops > 15000000 || vertices > 10000000) {
        throw new Error("Invalid or oversized Blender mesh.");
    }
    const positions = array(attribute(mesh, "position", "vdata"), Float32Array, vertices * 3);
    const corners = array(attribute(mesh, ".corner_vert", "ldata"), Uint32Array, loops);
    const offsets = array(mesh.link("poly_offset_indices"), Uint32Array, faces + 1);
    if (offsets[0] !== 0 || offsets[faces] !== loops || !positions.every(Number.isFinite)
        || corners.some(index => index >= vertices)) {
        throw new Error("Invalid Blender mesh topology.");
    }
    const indices = new Uint32Array(3 * (loops - 2 * faces));
    let at = 0;
    for (let i = 0; i < faces; ++i) {
        const a = offsets[i], b = offsets[i + 1];
        if (b > loops || b - a < 3 || b - a > 65536) throw new Error("Invalid Blender polygon.");
        if (b - a === 3) {
            indices[at++] = corners[a];
            indices[at++] = corners[a + 1];
            indices[at++] = corners[a + 2];
        } else {
            for (const index of triangulateFace(positions, corners, a, b)) indices[at++] = corners[a + index];
        }
    }
    return at ? { positions, indices: indices.subarray(0, at) } : null;
}

export async function readBlend(buffer) {
    const blocks = await readBlocks(buffer);
    const file = blocks.find(block => block.type.name === "FileGlobal");
    const scene = file?.link("curscene");
    if (!scene) throw new Error("No saved Blender scene.");
    const [scale] = scene.field("unit").floats("scale_length", 1);
    const conversion = new Matrix4().set(
        scale, 0, 0, 0,
        0, 0, scale, 0,
        0, -scale, 0, 0,
        0, 0, 0, 1,
    );
    const transforms = new Map(), geometry = new Map(), meshes = [];
    let total = 0;
    for (const object of visibleObjects(file, scene)) {
        const mesh = object.link("data");
        if (mesh?.type.name !== "Mesh") continue;
        if (!geometry.has(mesh)) geometry.set(mesh, readMesh(mesh));
        const data = geometry.get(mesh);
        if (!data) continue;
        total += data.positions.byteLength + data.indices.byteLength;
        if (total > 256 * 1024 * 1024) throw new Error("Oversized Blender scene.");
        const matrix = conversion.clone().multiply(worldMatrix(object, transforms)).toArray();
        if (!matrix.every(Number.isFinite)) throw new Error("Invalid Blender transform.");
        meshes.push({ ...data, matrix });
    }
    if (!meshes.length) throw new Error("No visible Blender base meshes.");
    return meshes;
}
