// Vector previews can redraw at the current resolution instead of enlarging a bitmap.
const renderers = new WeakMap();

export function setViewportRenderer(content, render) {
    if (render) renderers.set(content, render);
    else renderers.delete(content);
}

// Zoom an image or a canvas about the pointer. The model viewer handles its own gestures.
export function setupZoom(content, level) {
    const touches = new Map();
    let scale = 1;
    let x = 0;
    let y = 0;

    function update() {
        const maxX = content.clientWidth * (scale - 1) / 2;
        const maxY = content.clientHeight * (scale - 1) / 2;
        x = Math.max(-maxX, Math.min(maxX, x));
        y = Math.max(-maxY, Math.min(maxY, y));
        level.textContent = Math.round(scale * 100) + "%";
        content.classList.toggle("grab", scale > 1);
        const render = renderers.get(content);
        if (render) return render(scale, x, y);
        const element = content.querySelector("img, canvas:not(#drawing-canvas)");
        if (element) element.style.transform = "translate(" + x + "px," + y + "px) scale(" + scale + ")";
    }

    function zoom(factor, clientX, clientY) {
        const bounds = content.getBoundingClientRect();
        const cx = clientX === undefined ? 0 : clientX - bounds.left - bounds.width / 2;
        const cy = clientY === undefined ? 0 : clientY - bounds.top - bounds.height / 2;
        const next = Math.max(1, Math.min(20, scale * factor));
        x = cx + (x - cx) * next / scale;
        y = cy + (y - cy) * next / scale;
        scale = next;
        update();
    }

    content.addEventListener("wheel", event => {
        if (!content.querySelector("img, canvas:not(#drawing-canvas)")) return;
        event.preventDefault();
        zoom(Math.exp(-Math.sign(event.deltaY) * .17), event.clientX, event.clientY);
    }, { passive: false });

    content.addEventListener("pointerdown", event => {
        if (!content.querySelector("img, canvas:not(#drawing-canvas)") || event.button !== 0 || touches.size >= 2) return;
        content.setPointerCapture(event.pointerId);
        touches.set(event.pointerId, event);
    });
    content.addEventListener("lostpointercapture", event => touches.delete(event.pointerId));
    content.addEventListener("pointermove", event => {
        const last = touches.get(event.pointerId);
        if (!last) return;
        touches.set(event.pointerId, event);
        if (touches.size === 1) {
            x += event.clientX - last.clientX;
            y += event.clientY - last.clientY;
            update();
        } else {
            const other = [...touches.values()].find(point => point !== event);
            const distance = point => Math.hypot(point.clientX - other.clientX, point.clientY - other.clientY);
            zoom(distance(event) / Math.max(1, distance(last)), other.clientX, other.clientY);
        }
    });
    new ResizeObserver(update).observe(content);
    return {
        zoom,
        reset() {
            touches.clear();
            scale = 1;
            update();
        },
    };
}
