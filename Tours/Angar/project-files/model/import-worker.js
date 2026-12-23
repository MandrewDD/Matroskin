import { meshGLB } from "./import-glb.js?v=37ee5cc07f211b0f";

// One disposable worker per selection. Its network budget includes all siblings
// referenced by the document, even on servers without a Content-Length header.
let remaining = 256 * 1024 * 1024;
async function download(url) {
    const response = await fetch(url, { mode: "same-origin", redirect: "error", credentials: "omit" });
    if (!response.ok || !response.body) throw Error("Missing file");
    if (Number(response.headers.get("content-length")) > remaining) throw Error("Input too large");
    const reader = response.body.getReader();
    const chunks = [];
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        remaining -= value.length;
        if (remaining < 0) throw Error("Input too large");
        chunks.push(value);
    }
    return new Blob(chunks).arrayBuffer();
}

async function convert(url, extension) {
    const buffer = await download(url);
    if (extension === "gltf") {
        const { packGltf } = await import("./import-gltf.js?v=37ee5cc07f211b0f");
        return packGltf(buffer, url, download);
    }
    if (extension === "skp") {
        const { readSKP } = await import("./import-skp.js?v=37ee5cc07f211b0f");
        return new Blob([await readSKP(buffer)], { type: "model/gltf-binary" });
    }
    if (extension === "blend") {
        const { readBlend } = await import("./import-blend.js?v=37ee5cc07f211b0f");
        return meshGLB(await readBlend(buffer));
    }
    if (["step", "stp", "iges", "igs", "ifc"].includes(extension)) {
        const { readCAD } = await import("./import-cad.js?v=37ee5cc07f211b0f");
        return meshGLB(await readCAD(buffer, extension));
    }
    const { readMesh } = await import("./import-mesh.js?v=37ee5cc07f211b0f");
    return meshGLB(await readMesh(buffer, extension, url, download));
}

self.onmessage = async ({ data: { url, extension } }) => {
    try {
        self.postMessage({ file: await convert(url, extension) });
    } catch (error) {
        self.postMessage({ error: error.message || "Invalid model" });
    }
};
