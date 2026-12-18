import { createModelSnap } from "../model-snap.js?v=37ee5cc07f211b0f";
import { setupProjection, prepareSection } from "./model-section.js?v=37ee5cc07f211b0f";
import { setupPhoto } from "./photo.js?v=37ee5cc07f211b0f";
import { setupDrawing } from "./drawing-preview.js?v=37ee5cc07f211b0f";

const id = key => document.getElementById(key);

function setupPresets(model, lighting, viewer) {
    const { signal } = lighting;
    const buttons = [...id("presets").querySelectorAll("button")];
    const views = [
        [["top", "Сверху", 0, 0], ["bottom", "Снизу", 0, 180]],
        [["front", "Спереди", 0, 90], ["back", "Сзади", 180, 90]],
        [["left", "Слева", -90, 90], ["right", "Справа", 90, 90]]
    ];
    let reversed, requested = null;
    lighting.preset = null;
    function highlight() {
        const { theta, phi } = model.getCameraOrbit();
        const aligned = ([, , azimuth, polar]) =>
            Math.abs(phi - polar * Math.PI / 180) < .0001 &&
            Math.cos(theta - azimuth * Math.PI / 180) > .99999999;
        lighting.preset = requested && aligned(requested) ? requested[0] : null;
        buttons.forEach((button, i) => {
            const side = views[i][Number(reversed)];
            const pressed = String(lighting.drawingView ? lighting.drawingView === side[0] : aligned(side));
            if (button.getAttribute("aria-pressed") !== pressed) button.setAttribute("aria-pressed", pressed);
        });
    }
    function labels(alternate) {
        if (alternate === reversed) return;
        reversed = alternate;
        buttons.forEach((button, i) => {
            button.textContent = views[i][Number(reversed)][1];
            button.title = reversed ? button.textContent : "Shift — " + views[i][1][1].toLowerCase();
        });
        highlight();
    }
    function select(i, alternate) {
        if (lighting.drawingView) {
            lighting.drawingView = views[i][Number(alternate)][0];
            model.dispatchEvent(new Event("drawing-view"));
            return;
        }
        requested = views[i][Number(alternate)];
        viewer.setView(requested[0]);
        highlight();
        model.dispatchEvent(new Event("preset-change"));
        // A drag changes the live orbit without changing the last preset string.
        model.requestUpdate("cameraOrbit");
    }
    buttons.forEach((button, i) => {
        let hold, held = false;
        signal.addEventListener("abort", () => clearTimeout(hold), { once: true });
        button.onclick = event => {
            if (!held) select(i, event.shiftKey || reversed);
            held = false;
        };
        button.onpointerdown = event => {
            held = false;
            if (event.pointerType !== "touch") return;
            hold = setTimeout(() => {
                held = true;
                labels(true);
                select(i, true);
            }, 470);
        };
        button.oncontextmenu = event => event.preventDefault();
        button.onpointercancel = button.onpointerup = button.onpointerleave = () => {
            clearTimeout(hold);
            if (held) labels(false);
        };
    });
    for (const type of ["keydown", "keyup"]) {
        window.addEventListener(type, event => {
            if (event.key === "Shift") labels(event.shiftKey);
        }, { signal });
    }
    window.addEventListener("pointermove", e => {
        if (e.pointerType === "mouse") labels(e.shiftKey);
    }, { passive: true, signal });
    window.addEventListener("blur", () => labels(false), { signal });
    document.addEventListener("visibilitychange", () => { if (document.hidden) labels(false); }, { signal });
    model.addEventListener("camera-change", highlight, { signal });
    model.addEventListener("drawing-view", highlight, { signal });
    labels(false);
    return view => {
        const index = views.findIndex(pair => pair.some(side => side[0] === view));
        if (index >= 0) select(index, views[index][1][0] === view);
    };
}

export function setupModelTools(model, lighting, viewer, ruler) {
    id("link").before(id("camera-template").content.cloneNode(true));
    id("tools").append(id("section-template").content.cloneNode(true));

    setupProjection(model, lighting);
    const removeSection = prepareSection(model, lighting, ruler);
    const selectView = setupPresets(model, lighting, viewer);
    const drawing = setupDrawing(model, lighting, ruler, () => createModelSnap(model, lighting), selectView);
    // PLY may contain only a point cloud. There is no surface to intersect,
    // dimension or project as an architectural drawing.
    let surfaces = false;
    lighting.scene.model.traverseVisible(object => {
        if (object.isMesh) surfaces = true;
        if (object.isPoints) {
            object.material.sizeAttenuation = false;
            object.material.size = 2;
            object.material.needsUpdate = true;
        }
    });
    if (!surfaces) {
        ruler.bind(null);
        id("section-tool").hidden = id("dwg-tab").hidden = true;
    }
    const removePhoto = setupPhoto(model, lighting, drawing);
    id("reset").onclick = () => lighting.drawingView ? drawing.fit() : viewer.reset();

    return () => {
        drawing.hide();
        removePhoto();
        removeSection();
        for (const name of ["camera-controls", "photo-panel", "section-tool"]) id(name).remove();
    };
}
