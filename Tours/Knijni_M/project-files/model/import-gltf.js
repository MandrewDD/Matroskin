import { binaryScene } from "./import-glb.js?v=37ee5cc07f211b0f";

// Resolve glTF buffers and images only within this tour's public materials.
// Reject ambiguous encodings before URL normalization can turn them into paths.
export function resourceURL(uri, modelURL) {
    if (typeof uri !== "string" || !uri || /[\\?#:\x00-\x1f]|^\/|%(?:25)*(?:2f|5c|00)/i.test(uri)) {
        throw Error("Invalid resource path");
    }
    const root = new URL("../../ProjectFiles/", import.meta.url);
    const url = new URL(uri, modelURL);
    if (!url.href.startsWith(root.href) || url.pathname.split("/").some(part => decodeURIComponent(part).startsWith("."))) {
        throw Error("Resource outside project");
    }
    return url.href;
}

export async function packGltf(buffer, modelURL, download) {
    const scene = JSON.parse(new TextDecoder().decode(buffer));
    if (scene.asset?.version !== "2.0" || !scene.meshes?.length || !scene.buffers?.length) {
        throw Error("Expected glTF 2.0");
    }
    const out = binaryScene(scene);
    const views = scene.bufferViews ??= [];
    let refs = 0;
    async function resource(uri) {
        if (++refs > 512) throw Error("Too many references");
        if (/^data:(?:application\/(?:octet-stream|gltf-buffer)|image\/(?:png|jpeg|webp))?;base64,/i.test(uri)) {
            return download(uri);
        }
        return download(resourceURL(uri, modelURL));
    }
    const offsets = [];
    for (const { uri, byteLength } of scene.buffers) {
        const bytes = await resource(uri);
        if (!Number.isSafeInteger(byteLength) || byteLength <= 0 || bytes.byteLength < byteLength) {
            throw Error("Missing glTF data");
        }
        offsets.push(out.append(bytes));
    }
    for (const view of views) {
        const offset = view.byteOffset ?? 0;
        if (!Number.isSafeInteger(view.buffer) || !Number.isSafeInteger(offset) || offset < 0 ||
            !Number.isSafeInteger(view.byteLength) || view.byteLength <= 0 ||
            offset + view.byteLength > scene.buffers[view.buffer].byteLength) throw Error("Invalid buffer view");
        view.byteOffset = offsets[view.buffer] + offset;
        view.buffer = 0;
    }
    for (const image of scene.images ?? []) {
        if (image.uri === undefined) continue;
        const data = await resource(image.uri);
        const magic = new DataView(data);
        if (magic.getUint32(0) === 0x89504e47) image.mimeType = "image/png";
        else if (magic.getUint16(0) === 0xffd8) image.mimeType = "image/jpeg";
        else if (magic.getUint32(0) === 0x52494646 && magic.getUint32(8) === 0x57454250) image.mimeType = "image/webp";
        else throw Error("Missing or unsupported texture");
        delete image.uri;
        image.bufferView = views.push({ buffer: 0, byteOffset: out.append(data), byteLength: data.byteLength }) - 1;
    }
    return out.finish();
}
