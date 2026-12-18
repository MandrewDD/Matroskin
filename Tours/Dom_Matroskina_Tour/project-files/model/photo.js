import { setupGrid } from "./grid.js?v=37ee5cc07f211b0f";
import { renderImage } from "./export-image.js?v=37ee5cc07f211b0f";
import { fileStem, saveFile } from "./save-file.js?v=37ee5cc07f211b0f";
import { frameSize } from "./drawing-frame.js?v=37ee5cc07f211b0f";

const get = id => document.getElementById(id);

function setupLighting(lighting) {
    const { scene, key, three, quad } = lighting;
    const light = get("lighting");
    const shadows = get("shadows");
    const ao = get("ao");
    const strength = quad?.material.uniforms.strength;
    const originalStrength = strength?.value;
    const materials = new Map();
    const meshes = [];
    let shadowsPreferred = true;

    function unlit(original) {
        if (!materials.has(original)) {
            const flat = new three.MeshBasicMaterial();
            for (const prop of ["map", "vertexColors", "side", "opacity", "transparent", "alphaTest",
                "alphaMap", "clippingPlanes", "depthWrite", "visible", "polygonOffset",
                "polygonOffsetFactor", "polygonOffsetUnits"]) {
                if (original[prop] !== undefined) flat[prop] = original[prop];
            }
            if (original.color) flat.color.copy(original.color);
            materials.set(original, flat);
        }
        return materials.get(original);
    }

    scene.model.traverse(mesh => {
        if (mesh.isMesh) meshes.push([mesh, mesh.material]);
    });
    function lightingChanged() {
        key.visible = light.checked;
        shadows.disabled = !light.checked;
        shadows.checked = light.checked && shadowsPreferred;
        for (const [mesh, source] of meshes) {
            mesh.material = light.checked ? source : Array.isArray(source) ? source.map(unlit) : unlit(source);
        }
        shadowChanged();
    }
    function shadowChanged() {
        key.castShadow = shadows.checked;
        key.shadow.needsUpdate = key.castShadow;
        lighting.shadowPose = null;
        scene.queueRender();
    }
    light.onchange = lightingChanged;
    shadows.onchange = () => {
        shadowsPreferred = shadows.checked;
        shadowChanged();
    };
    if (strength) {
        ao.onchange = () => {
            strength.value = ao.checked ? originalStrength : 0;
            scene.queueRender();
        };
    } else {
        ao.checked = false;
        ao.disabled = true;
        ao.closest("label").title = "Устройство не поддерживает контактное затенение";
    }
    return () => {
        for (const [mesh, source] of meshes) mesh.material = source;
        for (const material of materials.values()) material.dispose();
    };
}

export function setupPhoto(model, lighting, drawing) {
    const disposeLighting = setupLighting(lighting);
    const { signal } = lighting;
    const grid = setupGrid(model, lighting, get("grid-visible"), get("model-grid"));
    const format = get("image-format");
    const panel = get("photo-panel"), toggle = get("photo");
    const size = get("resolution"), width = get("photo-width"), height = get("photo-height");
    const transparent = get("transparent"), frame = get("frame"), area = get("canvasArea");
    const error = get("photo-error"), save = get("save-photo");
    const png = get("png-options"), dwg = get("dwg-options");
    const tabs = [get("png-tab"),get("dwg-tab")];
    function report(message = "") {
        error.textContent = message;
        error.hidden = !message;
    }
    function updateFrame() {
        area.classList.toggle("checkerboard", !panel.hidden && !png.hidden && !transparent.disabled && transparent.checked);
        const w = width.valueAsNumber, h = height.valueAsNumber;
        frame.hidden = panel.hidden || !width.validity.valid || !height.validity.valid;
        if (frame.hidden) return;
        const vw = model.clientWidth, vh = model.clientHeight;
        const [fw, fh] = frameSize(vw, vh, w, h);
        frame.style.width = fw + "px";
        frame.style.height = fh + "px";
        frame.dataset.width = w;
        frame.dataset.height = h;
        // Put each label in the shaded margin when it has room on that side.
        const side = (vw - fw) / 2, margin = (vh - fh) / 2;
        frame.toggleAttribute("data-below", margin >= (vw <= 520 ? 80 : 32));
        frame.toggleAttribute("data-left", side >= 32);
        frame.toggleAttribute("data-header", margin >= get("actions").offsetHeight + 8);
        frame.toggleAttribute("data-tools", margin >= 52 || side >= get("tools").offsetWidth + 12);
        frame.toggleAttribute("data-controls", margin >= 52 || side >= 52);
    }
    function select(isDrawing) {
        if (isDrawing && tabs[1].hidden) return;
        if (isDrawing === png.hidden) return;
        if (isDrawing && !png.reportValidity()) return;
        png.hidden = isDrawing;
        dwg.hidden = !isDrawing;
        tabs.forEach((tab,i) => {
            const active = Number(isDrawing) === i;
            tab.setAttribute("aria-selected",String(active));
            tab.tabIndex = active ? 0 : -1;
        });
        if (isDrawing) drawing.show(width.valueAsNumber,height.valueAsNumber);
        else drawing.hide();
        updateFrame();
    }
    tabs.forEach((tab,i) => {
        tab.onclick = () => select(i === 1);
        tab.onkeydown = event => {
            if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
            event.preventDefault();
            const next = event.key === "Home" ? 0 : event.key === "End" ? 1 : 1-i;
            tabs[next].focus();
            select(next === 1);
        };
    });
    function show(open) {
        if (!open) select(false);
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        updateFrame();
    }
    toggle.onclick = () => show(panel.hidden);
    get("cut").addEventListener("click", () => {
        const section = get("section-panel");
        if (!section.hidden && getComputedStyle(section).visibility === "hidden") show(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !panel.hidden) {
            if (event.target.closest("#section-tool") && !get("section-panel").hidden) return;
            if (get("ruler").getAttribute("aria-pressed") === "true") return;
            event.preventDefault();
            event.stopImmediatePropagation();
            show(false);
            toggle.focus();
        }
    }, { capture: true, signal });
    format.onchange = () => {
        transparent.disabled = format.value === "jpeg";
        transparent.parentElement.hidden = transparent.disabled;
        report();
        updateFrame();
    };
    transparent.onchange = updateFrame;
    size.onchange = () => {
        if (size.value === "custom") {
            width.focus();
            width.select();
            return;
        }
        width.value = size.value;
        height.value = Number(size.value) * 9 / 16;
        report();
        updateFrame();
    };
    for (const input of [width, height]) {
        input.onfocus = () => input.select();
        input.oninput = () => {
            const preset = Array.from(size.options).find(option =>
                Number(option.value) === width.valueAsNumber && width.valueAsNumber * 9 === height.valueAsNumber * 16);
            size.value = preset?.value ?? "custom";
            report();
            updateFrame();
        };
    }
    const observer = new ResizeObserver(updateFrame);
    observer.observe(model);

    png.onsubmit = async event => {
        event.preventDefault();
        if (save.disabled || png.hidden) return;
        const w = width.valueAsNumber, h = height.valueAsNumber;
        if (w * h > 16777216) return report("Выберите размер до 16,7 Мп, например 3840 × 2160.");
        const type = format.value;
        const name = fileStem() + " — " + w + "×" + h + (type === "jpeg" ? ".jpg" : ".png");
        save.disabled = format.disabled = true;
        save.textContent = "Сохраняю…";
        report();
        try {
            await new Promise(resolve => requestAnimationFrame(resolve));
            if (signal.aborted) return;
            const blob = await renderImage(model, lighting, grid, w, h, transparent.checked, type);
            if (!signal.aborted) saveFile(blob, name);
        } catch (reason) {
            console.error(reason);
            report("Не удалось сохранить снимок. Попробуйте уменьшить разрешение.");
        } finally {
            save.textContent = "Сохранить";
            save.disabled = format.disabled = false;
        }
    };
    return () => {
        observer.disconnect();
        grid.destroy();
        frame.hidden = true;
        area.classList.remove("checkerboard");
        disposeLighting();
    };
}
