const clamp = (x, low, high) => Math.min(high, Math.max(low, x));
const format = new Intl.NumberFormat("ru-RU");
const mm = x => format.format(x) + " мм";

export function axisRange(root, name, min, max, changed, signal) {
    const row = document.createElement("div");
    row.className = "axis";
    row.innerHTML =
        '<span class="axis-key" role="button" tabindex="0"></span>' +
        '<div class="rail"><div class="travel"><div class="selection"></div>' +
        '<span class="thumb low" role="slider" tabindex="0"></span>' +
        '<span class="thumb high" role="slider" tabindex="0"></span>' +
        '<output hidden></output></div></div>';
    root.appendChild(row);
    const key = row.querySelector(".axis-key");
    key.textContent = name;
    key.title = "Двойной щелчок — сбросить срез по оси " + name;
    key.setAttribute("aria-label", "Сбросить срез по оси " + name);
    const rail = row.querySelector(".rail");
    const path = row.querySelector(".travel");
    const handles = [...row.querySelectorAll(".thumb")];
    const hint = row.querySelector("output");
    const span = max - min;
    let low = min, high = max;
    let drag, dismiss;
    const percent = x => (x - min) / span * 100 + "%";
    const position = e => {
        const rect = path.getBoundingClientRect();
        return min + (e.clientX - rect.left) / rect.width * span;
    };
    function paint() {
        rail.style.setProperty("--start", percent(low));
        rail.style.setProperty("--end", percent(high));
        handles.forEach((thumb, i) => {
            thumb.setAttribute("aria-valuemin", i ? low + 1 : min);
            thumb.setAttribute("aria-valuemax", i ? max : high - 1);
            thumb.setAttribute("aria-valuenow", i ? high : low);
            thumb.setAttribute("aria-valuetext", mm(i ? high : low));
        });
    }
    function choose(a, b) {
        if (a === low && b === high) return;
        low = a;
        high = b;
        paint();
        changed();
    }
    function show(i) {
        clearTimeout(dismiss);
        handles.forEach((el, n) => el.classList.toggle("active", i === 2 || n === i));
        hint.hidden = false;
        hint.textContent = i === 2 ? format.format(low) + " … " + mm(high) : mm(i ? high : low);
        const ratio = ((i === 2 ? (low + high) / 2 : i ? high : low) - min) / span;
        const margin = hint.offsetWidth / 2 - 9;
        hint.style.left = clamp(ratio * path.clientWidth, margin, path.clientWidth - margin) + "px";
    }
    function hide() {
        hint.hidden = true;
        handles.forEach(el => el.classList.remove("active"));
        delete rail.dataset.drag;
    }
    function set(i, x) {
        x = Math.round(x);
        if (i) choose(low, clamp(x, low + 1, max));
        else choose(clamp(x, min, high - 1), high);
        show(i);
    }
    function target(e) {
        const x = position(e);
        const near = (e.pointerType === "touch" ? 20 : 11) * span / path.clientWidth;
        if (x > low + near && x < high - near) return 2;
        return x < (low + high) / 2 ? 0 : 1;
    }
    rail.addEventListener("pointerdown", e => {
        if (e.button !== 0 || drag) return;
        e.preventDefault();
        rail.setPointerCapture(e.pointerId);
        const index = target(e);
        const x = position(e);
        const pixels = (v) => Math.abs(x - v) * path.clientWidth / span;
        const overlap = pixels(low) < 9 && pixels(high) < 9;
        const jump = index !== 2 && pixels(index ? high : low) > 10;
        drag = { id: e.pointerId, x, low, high, index, jump, overlap };
        rail.dataset.drag = index === 2 ? "range" : "thumb";
        if (index !== 2) handles[index].focus({preventScroll:true});
        if (jump) set(index, x);
        else show(index);
    }, { signal });
    rail.addEventListener("pointermove", e => {
        if (!drag) {
            rail.style.cursor = target(e) === 2 ? "grab" : "ew-resize";
            return;
        }
        if (e.pointerId !== drag.id) return;
        const x = position(e);
        const delta = Math.round(x - drag.x);
        if (drag.index === 2) {
            const offset = clamp(delta, min - drag.low, max - drag.high);
            choose(drag.low + offset, drag.high + offset);
            show(2);
        } else {
            // When the handles coincide visually, drag left to expand the
            // lower end and right to expand the upper end.
            if (drag.overlap && delta) {
                drag.index = delta > 0 ? 1 : 0;
                drag.overlap = false;
            }
            set(drag.index, drag.jump ? x : (drag.index ? drag.high : drag.low) + delta);
        }
    }, { signal });
    const finish = e => {
        if (drag?.id !== e.pointerId) return;
        drag = null;
        hide();
        changed();
    };
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        rail.addEventListener(type, finish, { signal });
    }
    handles.forEach((thumb, i) => {
        thumb.setAttribute("aria-label", name + (i ? " — верхняя граница" : " — нижняя граница"));
        thumb.addEventListener("keydown", e => {
            const step = e.shiftKey ? 100 : 1;
            const size = Math.max(1, Math.round(span / 20));
            const delta = {
                ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step,
                PageUp: size, PageDown: -size, Home: -span, End: span,
            }[e.key];
            if (delta === undefined) return;
            e.preventDefault();
            set(i, (i ? high : low) + delta);
            dismiss = setTimeout(hide, 1050);
        }, { signal });
        thumb.addEventListener("blur", () => { if (!drag) hide(); }, { signal });
    });
    const reset = () => { choose(min, max); hide(); };
    key.addEventListener("dblclick", reset, { signal });
    key.addEventListener("keydown", e => {
        if (["Enter"," "].includes(e.key)) { e.preventDefault(); reset(); }
    }, { signal });
    signal.addEventListener("abort", () => {
        clearTimeout(dismiss);
        if (drag && rail.hasPointerCapture(drag.id)) rail.releasePointerCapture(drag.id);
        row.remove();
    }, { once: true });
    paint();
    return () => [low === min ? null : low / 1000, high === max ? null : high / 1000];
}
