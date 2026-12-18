import { setViewportRenderer } from "./zoom.js?v=6ed21fe57cb3714b";

function nearest({ chunk, count, xy, flags, boxes }, x, y, radius) {
    let vertex = radius * radius;
    let edge = (0.7 * radius) ** 2;
    let kind = "plane", hitX = x, hitY = y;
    for (let first = 0, b = 0; first < count; first += chunk, b += 4) {
        if (x + radius < boxes[b] || y + radius < boxes[b + 1] ||
            x - radius > boxes[b + 2] || y - radius > boxes[b + 3]) continue;
        const end = Math.min(count, first + chunk);
        for (let i = first; i < end; i++) {
            const px = xy[2 * i], py = xy[2 * i + 1];
            const dx = x - px, dy = y - py;
            // Only original vertices and open curve ends, never tessellation samples.
            if (flags[i] & 1) {
                const d = dx * dx + dy * dy;
                if (d <= vertex) {
                    vertex = d;
                    kind = "vertex";
                    hitX = px;
                    hitY = py;
                }
            }
            if (kind === "vertex" || (flags[i] & 2)) continue; // Start of a new path.
            const vx = xy[2 * i - 2] - px, vy = xy[2 * i - 1] - py;
            const length2 = vx * vx + vy * vy;
            if (!length2) continue;
            const t = Math.max(0, Math.min(1, (vx * dx + vy * dy) / length2));
            const d = (dx - t * vx) ** 2 + (dy - t * vy) ** 2;
            if (d <= edge) {
                edge = d;
                kind = "edge";
                hitX = px + t * vx;
                hitY = py + t * vy;
            }
        }
    }
    return { kind, point: [hitX, hitY, 0] };
}

export function openDXF(container, url, fail, onGridReady) {
    let worker;
    let canvas;
    let destroyed = false;
    let grid;
    let visible = true;
    let pending;
    let busy = false;
    let snaps;
    const listeners = new Set();
    const adapter = {
        pick(clientX, clientY, tolerance = 10) {
            if (!snaps) return null;
            const { left, top } = container.getBoundingClientRect();
            const x = snaps.centreX + (clientX - left - grid.cx) / grid.step;
            const y = snaps.centreY - (clientY - top - grid.cy) / grid.step;
            return nearest(snaps, x, y, tolerance / grid.step);
        },
        project([x, y]) {
            if (!snaps) return null;
            return {
                x: grid.cx + (x - snaps.centreX) * grid.step,
                y: grid.cy - (y - snaps.centreY) * grid.step,
            };
        },
        onViewChange(fn) {
            listeners.add(fn);
            return () => listeners.delete(fn);
        },
    };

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
        snaps = null;
        listeners.clear();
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
                snaps = data.snaps;
                if (grid && snaps) onGridReady?.(adapter);
            } else {
                for (const fn of listeners) fn();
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
        worker = new Worker(new URL("./dxf-worker.js?v=6ed21fe57cb3714b", import.meta.url), { type: "module" });
        worker.onmessage = show;
        worker.onerror = worker.onmessageerror = unavailable;
        setViewportRenderer(container, redraw);
        redraw(1, 0, 0);
    } catch {
        queueMicrotask(unavailable);
    }
    return { destroy, setGridVisible };
}
