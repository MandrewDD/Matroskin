function localSource(url) {
    const source = new URL(url);
    if (source.origin !== location.origin || !["http:", "https:"].includes(source.protocol)) {
        throw new Error("Project files must be served from this site.");
    }
    return source.href;
}

// Only self-contained glTF 2.0 binaries can be opened without extra resources.
// Check the same bytes we hand to the viewer, including optional decoder hints.
async function readModel(url, signal) {
    const response = await fetch(localSource(url), { signal, redirect: "error" });
    if (!response.ok) throw new Error("Could not load the model.");
    const file = await response.blob();
    const header = new DataView(await file.slice(0, 20).arrayBuffer());
    const length = header.getUint32(12, true);
    if (header.getUint32(0, true) !== 0x46546c67 || header.getUint32(4, true) !== 2 ||
        header.getUint32(8, true) !== file.size || header.getUint32(16, true) !== 0x4e4f534a ||
        length > file.size - 20) {
        throw new Error("Invalid GLB header.");
    }
    const gltf = JSON.parse(await file.slice(20, 20 + length).text());
    const resources = [...(gltf.buffers ?? []), ...(gltf.images ?? [])];
    if (resources.some(item => item.uri !== undefined && !/^data:/i.test(item.uri))) {
        throw new Error("External GLB resources are unsupported.");
    }
    const decoders = new Set([
        "KHR_draco_mesh_compression", "KHR_texture_basisu", "EXT_meshopt_compression",
    ]);
    if ([...(gltf.extensionsUsed ?? []), ...(gltf.extensionsRequired ?? [])].some(name => decoders.has(name))) {
        throw new Error("This GLB requires an additional decoder.");
    }
    return file;
}

// A failed custom element constructor yields HTMLUnknownElement without
// sending a model error. Check WebGL before the first model is created.
let checkedWebGL = false;

function requireWebGL() {
    if (checkedWebGL) return;
    const gl = document.createElement("canvas").getContext("webgl2");
    if (!gl) throw new Error("WebGL 2 is unavailable.");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    checkedWebGL = true;
}

export function openModel(container, url, fail) {
    const controller = new AbortController();
    const { signal } = controller;
    let model;
    let source;
    let pendingZoom = 1;

    function destroy() {
        if (signal.aborted) return;
        controller.abort();
        model?.remove();
        if (source) URL.revokeObjectURL(source);
    }

    function unavailable() {
        if (signal.aborted) return;
        destroy();
        fail();
    }

    function zoom(factor) {
        if (signal.aborted || !Number.isFinite(factor) || factor <= 0) return;
        if (!model?.loaded) {
            pendingZoom *= factor;
            return;
        }
        // model-viewer 4.1 scales the log of the field of view by 0.04 per zoom step.
        model.zoom(Math.log(factor) / 0.04);
    }

    async function load() {
        requireWebGL();
        const [{ ModelViewerElement }, file] = await Promise.all([
            import("./lib/model-viewer/model-viewer.min.js"),
            readModel(url, signal),
        ]);
        if (signal.aborted) return;
        ModelViewerElement.modelCacheSize = 0;
        model = document.createElement("model-viewer");
        if (!(model instanceof ModelViewerElement)) throw new Error("The model viewer could not start.");
        model.addEventListener("error", unavailable, { signal });
        model.addEventListener("load", () => {
            model.setAttribute("data-ready", "");
            if (pendingZoom !== 1) zoom(pendingZoom);
        }, { signal, once: true });

        model.setAttribute("camera-controls", "");
        model.setAttribute("disable-pan", "");
        model.setAttribute("disable-tap", "");
        model.setAttribute("interaction-prompt", "none");
        model.setAttribute("touch-action", "none");
        model.setAttribute("loading", "eager");
        model.setAttribute("camera-orbit", "33deg 71deg 105%");
        model.setAttribute("min-camera-orbit", "auto 6deg 105%");
        model.setAttribute("max-camera-orbit", "auto 174deg 105%");
        model.setAttribute("field-of-view", "25deg");
        model.setAttribute("min-field-of-view", "6deg");
        model.setAttribute("max-field-of-view", "50deg");
        model.setAttribute("environment-image", "neutral");
        model.setAttribute("tone-mapping", "neutral");
        model.setAttribute("exposure", "0.91");
        model.setAttribute("shadow-intensity", "0.95");
        model.setAttribute("shadow-softness", "0.9");
        source = URL.createObjectURL(file);
        model.src = source;
        container.append(model);
    }

    load().catch(unavailable);
    return {
        destroy,
        zoom,
        reset() {
            pendingZoom = 1;
            if (signal.aborted || !model?.loaded) return;
            model.requestUpdate("cameraOrbit");
            model.requestUpdate("fieldOfView");
        },
    };
}

export function openPDF(container, url, fail, setPages) {
    let disposed = false;
    let loading;
    let pdf;
    let drawing;
    let canvas;
    let request = 0;

    function destroy() {
        if (disposed) return;
        disposed = true;
        drawing?.cancel();
        canvas?.remove();
        void loading?.destroy();
    }

    function unavailable() {
        if (disposed) return;
        destroy();
        fail();
    }

    async function render(pageNumber, ticket) {
        const page = await pdf.getPage(pageNumber);
        if (disposed || ticket !== request) return;
        const { width, height } = page.getViewport({ scale: 1 });
        // Leave detail for CSS zoom without allocating a bitmap at print resolution.
        const longest = Math.max(container.clientWidth, container.clientHeight);
        const pixels = Math.min(3200, Math.max(1800, longest * 2));
        const viewport = page.getViewport({ scale: pixels / Math.max(width, height) });
        const next = document.createElement("canvas");
        next.width = Math.ceil(viewport.width);
        next.height = Math.ceil(viewport.height);
        drawing = page.render({ canvas: next, viewport });
        await drawing.promise;
        if (disposed || ticket !== request) return;
        drawing = undefined;
        canvas?.remove();
        container.append(next);
        canvas = next;
        page.cleanup();
        setPages(pageNumber, pdf.numPages);
    }

    function goTo(page) {
        if (disposed || !pdf || !Number.isInteger(page) || page < 1 || page > pdf.numPages) return;
        const ticket = ++request;
        drawing?.cancel();
        render(page, ticket).catch(() => {
            if (ticket === request) unavailable();
        });
    }

    async function load() {
        const pdfjs = await import("./lib/pdfjs/pdf.min.js");
        if (disposed) return;
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("./lib/pdfjs/pdf.worker.min.js", import.meta.url).href;
        loading = pdfjs.getDocument({
            url: localSource(url),
            isEvalSupported: false,
            stopAtErrors: true,
            useWasm: false,
            useWorkerFetch: false,
        });
        pdf = await loading.promise;
        goTo(1);
    }

    load().catch(unavailable);
    return { destroy, goTo };
}
