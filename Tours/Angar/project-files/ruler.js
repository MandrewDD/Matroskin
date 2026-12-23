// Both viewers supply coordinates in metres. Only the overlay uses screen pixels.
const snaps = {
    vertex: ["Вершина", "M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"],
    edge: ["Ребро", "M0 -6 6 0 0 6 -6 0Z"],
    face: ["Грань", "M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"],
    plane: ["Плоскость", "M-5 0H5M0 -5V5"],
};
const millimetres = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

function measure(start, end, constrain) {
    const delta = end.map((value, i) => Math.abs(value - start[i]));
    const axis = constrain ? delta.indexOf(Math.max(...delta)) : -1;
    const length = 1000 * (constrain ? delta[axis] : Math.hypot(...delta));
    const size = length > 0 && length < 0.5 ? "< 1" : millimetres.format(length);
    return {
        label: (constrain ? "XYZ"[axis] + " · " : "") + size + " мм",
        point: constrain ? start.map((value, i) => i === axis ? end[i] : value) : end,
    };
}

function marker(element, p) {
    element.toggleAttribute("hidden", !p);
    if (p) element.setAttribute("transform", "translate(" + p.x + " " + p.y + ")");
}

function line(element, a, b) {
    element.setAttribute("d", a && b ? "M" + a.x + " " + a.y + "L" + b.x + " " + b.y : "");
}

// Use the visible part of a long dimension. When both points are off-screen
// a label clamped to the viewport alone can float over unrelated geometry.
function visibleMidpoint(a, b, width, height) {
    if (!a || !b) return null;
    let low = 0, high = 1;
    for (const [origin, delta, limit] of [[a.x, b.x - a.x, width], [a.y, b.y - a.y, height]]) {
        if (!delta) {
            if (origin < 0 || origin > limit) return null;
            continue;
        }
        const t0 = -origin / delta, t1 = (limit - origin) / delta;
        low = Math.max(low, Math.min(t0, t1));
        high = Math.min(high, Math.max(t0, t1));
        if (low > high) return null;
    }
    const t = (low + high) / 2;
    return { x: a.x + t * (b.x - a.x), y: a.y + t * (b.y - a.y) };
}

function label(element, text, x, y, width, height) {
    if (element.textContent !== text) element.textContent = text;
    const margin = element.offsetWidth / 2 + 5;
    element.style.left = Math.max(margin, Math.min(width - margin, x)) + "px";
    element.style.top = Math.max(12, Math.min(height - 12, y)) + "px";
}

export function setupRuler(content) {
    const get = id => document.getElementById(id);
    const button = get("ruler");
    const layer = get("measurement");
    const snap = get("snap");
    const name = get("snap-name");
    const distance = get("distance");
    const hint = get("pick-hint");
    let createAdapter, adapter, unsubscribe, controller;
    let start, end, hover, press;
    let constrained = false;
    let frame, pointer, settle;

    function draw() {
        const { clientWidth: width, clientHeight: height } = content;
        const a = start && adapter.project(start);
        const target = end || hover?.point;
        const result = start && target && measure(start, target, constrained);
        const b = result && adapter.project(result.point);
        const cursor = hover && adapter.project(hover.point);
        marker(get("start"), a);
        marker(get("end"), b);
        line(get("segment"), a, b);
        line(get("projection"), b, result && constrained && adapter.project(target));

        const middle = visibleMidpoint(a, b, width, height);
        distance.hidden = !middle;
        if (middle) label(distance, result.label, middle.x, middle.y - 18, width, height);
        marker(snap, cursor);
        name.hidden = !cursor;
        if (cursor) {
            const [text, shape] = snaps[hover.kind];
            snap.dataset.kind = hover.kind;
            snap.setAttribute("d", shape);
            label(name, text, cursor.x, cursor.y + 23, width, height);
        }
        hint.hidden = Boolean(end || hover || press);
        hint.textContent = start ? "Укажите вторую точку" : "Укажите первую точку";
    }

    function clearHover() {
        cancelAnimationFrame(frame);
        clearTimeout(settle);
        pointer = hover = null;
        draw();
    }

    function updateHover() {
        hover = pick(pointer);
        draw();
    }

    function viewChanged() {
        // Keep the endpoints attached during motion. Repick under a stationary
        // pointer only after zooming stops, avoiding a mesh projection per frame.
        if (pointer) {
            clearTimeout(settle);
            cancelAnimationFrame(frame);
            hover = null;
            settle = setTimeout(updateHover, 90);
        }
        draw();
    }

    function pick(event) {
        const tolerance = event.pointerType === "touch" ? 18 : 10;
        return adapter.pick(event.clientX, event.clientY, tolerance);
    }

    // Leave orbit, pan and pinch gestures to the viewer. Only a tap commits a point.
    function down(event) {
        press = event.isPrimary && event.button === 0 && !press ? event : null;
        clearHover();
    }

    function dragged(event) {
        const travel = Math.hypot(event.clientX - press.clientX, event.clientY - press.clientY);
        return travel > (event.pointerType === "touch" ? 8 : 4);
    }

    function move(event) {
        if (press) {
            if (dragged(event)) press = null;
            return;
        }
        if (event.buttons || event.pointerType === "touch") return;
        pointer = event;
        if (!end) constrained = event.shiftKey;
        cancelAnimationFrame(frame);
        clearTimeout(settle);
        frame = requestAnimationFrame(updateHover);
    }

    function up(event) {
        const tap = press?.pointerId === event.pointerId && !dragged(event);
        press = null;
        if (!tap) return;
        const hit = pick(event);
        if (!hit) return draw();
        if (!start || end) {
            start = hit.point;
            end = null;
        } else {
            end = hit.point;
            constrained = event.shiftKey;
        }
        clearHover();
    }

    function key(event) {
        if (event.key === "Escape" && event.type === "keydown") {
            event.preventDefault();
            event.stopPropagation();
            stop();
        } else if (event.key === "Shift" && !end) {
            constrained = event.shiftKey;
            draw();
        }
    }

    function stop() {
        cancelAnimationFrame(frame);
        clearTimeout(settle);
        pointer = null;
        controller?.abort();
        unsubscribe?.();
        controller = unsubscribe = adapter = start = end = hover = press = null;
        constrained = false;
        layer.hidden = true;
        distance.textContent = "";
        button.setAttribute("aria-pressed", "false");
    }

    button.onclick = () => {
        if (adapter) return stop();
        if (!createAdapter) return;
        adapter = createAdapter();
        controller = new AbortController();
        const options = { signal: controller.signal, capture: true };
        content.addEventListener("pointerdown", down, options);
        content.addEventListener("pointermove", move, options);
        content.addEventListener("pointerup", up, options);
        content.addEventListener("pointercancel", () => { press = null; clearHover(); }, options);
        content.addEventListener("pointerleave", clearHover, { signal: controller.signal });
        document.addEventListener("keydown", key, options);
        document.addEventListener("keyup", key, options);
        unsubscribe = adapter.onViewChange(viewChanged);
        button.setAttribute("aria-pressed", "true");
        layer.hidden = false;
        draw();
    };

    return {
        bind(factory) {
            stop();
            createAdapter = factory;
            button.hidden = !factory;
        },
    };
}
