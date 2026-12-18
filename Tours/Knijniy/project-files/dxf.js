import { setViewportRenderer } from "./zoom.js";

export function openDXF(container, url, fail, onGridReady) {
    let worker;
    let canvas;
    let destroyed = false;
    let grid;
    let visible = true;
    let pending;
    let busy = false;

    function setGridVisible(show) {
        visible = show;
        // A very fine grid would turn into a solid wash of colour at low zoom.
        const active = show && grid && grid.step >= 7 && grid.step < 1e6;
        container.classList.toggle("dxf-grid", Boolean(active));
        if (active) {
            container.style.setProperty("--grid-step", grid.step + "px");
            container.style.setProperty("--grid-x", (grid.x % grid.step) - 0.5 + "px");
            container.style.setProperty("--grid-y", (grid.y % grid.step) - 0.5 + "px");
        } else {
            for (const key of ["--grid-x", "--grid-y", "--grid-step"]) container.style.removeProperty(key);
        }
    }

    function destroy() {
        if (destroyed) return;
        destroyed = true;
        worker?.terminate();
        setViewportRenderer(container, null);
        setGridVisible(false);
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

    function redraw(zoom, x, y) {
        // Keep at most one frame in flight and one requested view during a drag.
        if (busy) {
            pending = { zoom, x, y };
            return;
        }
        const { width, height } = container.getBoundingClientRect();
        if (width < 1 || height < 1) return;
        const ratio = Math.min(devicePixelRatio, 2, 4096 / Math.max(width, height),
            Math.sqrt(6000000 / (width * height)));
        busy = true;
        worker.postMessage({ url: canvas ? null : url, width, height, zoom, x, y, ratio });
    }

    function show({ data }) {
        if (!data) return unavailable();
        const { image, zoom } = data;
        try {
            if (destroyed) return;
            const first = !canvas;
            if (first) {
                canvas = document.createElement("canvas");
                canvas.setAttribute("aria-label", "Чертёж DXF");
            }
            if (canvas.width !== image.width) canvas.width = image.width;
            if (canvas.height !== image.height) canvas.height = image.height;
            const ctx = canvas.getContext("2d");
            ctx.globalCompositeOperation = "copy";
            ctx.drawImage(image, 0, 0);
            canvas.dataset.zoom = String(zoom);
            grid = data.grid;
            setGridVisible(visible);
            if (first) {
                container.append(canvas);
                if (grid) onGridReady?.();
            }
            busy = false;
            if (pending) {
                const next = pending;
                pending = null;
                redraw(next.zoom, next.x, next.y);
            }
        } catch {
            unavailable();
        } finally {
            image.close();
        }
    }

    try {
        const source = new URL(url, location.href);
        if (!["http:", "https:"].includes(source.protocol) || source.origin !== location.origin) {
            throw new Error("DXF files must be served from this site.");
        }
        url = source.href;
        worker = new Worker(new URL("./dxf-worker.js", import.meta.url), { type: "module" });
        worker.onmessage = show;
        worker.onerror = worker.onmessageerror = unavailable;
        setViewportRenderer(container, redraw);
        redraw(1, 0, 0);
    } catch {
        queueMicrotask(unavailable);
    }
    return { destroy, setGridVisible };
}
