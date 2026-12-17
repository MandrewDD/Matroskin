export function openDXF(container, url, fail) {
    let worker;
    let canvas;
    let destroyed = false;

    function destroy() {
        if (destroyed) return;
        destroyed = true;
        worker?.terminate();
        if (canvas) {
            canvas.remove();
            canvas.width = canvas.height = 0;
        }
    }

    function unavailable() {
        if (destroyed) return;
        destroy();
        fail();
    }

    function show({ data: bitmap }) {
        worker.terminate();
        if (!bitmap) return unavailable();
        try {
            if (destroyed) return;
            canvas = document.createElement("canvas");
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            canvas.setAttribute("aria-label", "2D DXF preview");
            canvas.getContext("2d").drawImage(bitmap, 0, 0);
            container.append(canvas);
        } catch {
            unavailable();
        } finally {
            bitmap.close();
        }
    }

    try {
        const source = new URL(url, location.href);
        if (!["http:", "https:"].includes(source.protocol) || source.origin !== location.origin) {
            throw new Error("DXF files must be served from this site.");
        }
        worker = new Worker(new URL("./dxf-worker.js", import.meta.url), { type: "module" });
        worker.onmessage = show;
        worker.onerror = worker.onmessageerror = unavailable;
        worker.postMessage(source.href);
    } catch {
        queueMicrotask(unavailable);
    }
    return { destroy };
}
