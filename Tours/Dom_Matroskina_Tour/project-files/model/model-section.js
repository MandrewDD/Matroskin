import { axisRange } from "./ranges.js?v=37ee5cc07f211b0f";
import { buildCaps } from "./caps.js?v=37ee5cc07f211b0f";
import { createModelSnap } from "../model-snap.js?v=37ee5cc07f211b0f";

const get = id => document.getElementById(id);
const negate = value => value == null ? null : -value;

export function setupProjection(model, lighting) {
    const { camera: orbit, three, scene, quad, signal } = lighting;
    const ortho = new three.OrthographicCamera();
    const mode = get("mode");
    const buttons = mode.querySelectorAll("button");
    // model-viewer controls the perspective camera in either mode. Match
    // the scale of its target plane while zooming and orbiting in ortho.
    lighting.displayCamera = () => {
        if (lighting.camera === orbit) return orbit;
        const distance = orbit.position.length();
        const halfWidth = distance * orbit.projectionMatrixInverse.elements[0];
        const halfHeight = distance * orbit.projectionMatrixInverse.elements[5];
        ortho.position.copy(orbit.position);
        ortho.quaternion.copy(orbit.quaternion);
        ortho.left = -halfWidth;
        ortho.right = halfWidth;
        ortho.bottom = -halfHeight;
        ortho.top = halfHeight;
        ortho.near = orbit.near;
        ortho.far = orbit.far;
        ortho.updateProjectionMatrix();
        ortho.updateMatrixWorld(true);
        return ortho;
    };

    function setProjection(useOrtho) {
        const camera = useOrtho ? ortho : orbit;
        if (lighting.camera === camera) return;
        lighting.camera = camera;
        if (quad) quad.material.uniforms.inverseProjection.value = lighting.camera.projectionMatrixInverse;
        buttons.forEach((button, index) => {
            button.setAttribute("aria-pressed", String(index === Number(useOrtho)));
        });
        if (!buttons.length) mode.setAttribute("aria-checked", String(useOrtho));
        model.dispatchEvent(new Event("projection-change"));
        scene.queueRender();
    }
    buttons.forEach((button, index) => {
        button.addEventListener("click", () => setProjection(index === 1), { signal });
    });
    // A cached manager page through 0.10.1 has a single switch in its template.
    if (!buttons.length) mode.addEventListener("click", () => setProjection(lighting.camera === orbit), { signal });
    return setProjection;
}

export function prepareSection(model, lighting, ruler) {
    const { scene, key, renderer, three } = lighting;
    const controller = new AbortController();
    const { signal } = controller;
    const button = get("cut"), panel = get("section-panel"), visibility = get("show-cut");
    const fill = get("fill"), color = get("color");
    const min = scene.boundingBox.min.toArray();
    const max = scene.boundingBox.max.toArray();
    const planes = Array.from({ length: 6 }, () => new three.Plane());
    const caps = buildCaps(lighting, planes);
    const previousClipping = renderer.localClippingEnabled;
    const materials = new Map();
    scene.model.traverse(object => {
        if (!object.isMesh) return;
        for (const mat of [object.material].flat()) {
            if (materials.has(mat)) continue;
            materials.set(mat, { clippingPlanes: mat.clippingPlanes, clipShadows: mat.clipShadows });
            mat.clippingPlanes = planes;
            mat.clipShadows = true;
            mat.needsUpdate = true;
        }
    });
    renderer.localClippingEnabled = true;

    // Keep the shadows and the cutting box attached to the model while panning.
    key.target.position.copy(scene.boundingSphere.center);
    key.position.add(key.target.position);
    scene.target.add(key, key.target);
    const section = lighting.section = {
        levels: Array(6).fill(null),
        prepare() {
            lighting.displayCamera();
            scene.target.updateWorldMatrix(true, false);
            planes.forEach((plane, i) => {
                const axis = i >> 1;
                const sign = (i & 1) ? -1 : 1;
                const fallback = sign > 0 ? min[axis] - 1 : max[axis] + 1;
                plane.normal.set(0, 0, 0).setComponent(axis, sign);
                plane.constant = -sign * (section.levels[i] ?? fallback);
                plane.applyMatrix4(scene.target.matrixWorld);
            });
        },
    };

    let frame;
    function schedule() {
        frame ??= requestAnimationFrame(refresh);
    }
    function makeRange(name, axis, sign) {
        const a = sign * min[axis], b = sign * max[axis];
        const from = Math.floor(Math.min(a, b) * 1000);
        const to = Math.max(from + 1, Math.ceil(Math.max(a, b) * 1000));
        return axisRange(get("ranges"), name, from, to, schedule, signal);
    }
    // Blender X, Y, Z correspond to glTF X, -Z, Y.
    const x = makeRange("X", 0, 1);
    const y = makeRange("Y", 2, -1);
    const z = makeRange("Z", 1, 1);
    function refresh() {
        frame = null;
        const [front, back] = y();
        const levels = visibility.checked ? [...x(), ...z(), negate(back), negate(front)] : Array(6).fill(null);
        const active = levels.some(value => value !== null);
        button.toggleAttribute("data-active", active);
        const geometryChanged = levels.some((value, i) => value !== section.levels[i]);
        section.levels = levels;
        if (geometryChanged) {
            key.shadow.needsUpdate = true;
            lighting.shadowPose = null;
        }
        if (!lighting.drawingView) {
            caps.update(active && fill.checked, levels, color.value);
            scene.queueRender();
        }
        model.dispatchEvent(new Event("section-change"));
    }
    // While viewing the drawing, defer updates to the 3D cap meshes.
    model.addEventListener("drawing-view", () => {
        if (!lighting.drawingView) schedule();
    }, { signal });
    function showPanel(open) {
        button.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
    }
    button.addEventListener("click", () => {
        showPanel(panel.hidden || getComputedStyle(panel).visibility === "hidden");
    }, { signal });
    visibility.addEventListener("change", schedule, { signal });
    fill.addEventListener("change", schedule, { signal });
    function changeColor() {
        fill.checked = true;
        schedule();
    }
    color.addEventListener("input", changeColor, { signal });
    color.addEventListener("change", changeColor, { signal });
    get("section-tool").addEventListener("keydown", event => {
        if (event.key === "Escape" && !panel.hidden) {
            event.preventDefault();
            event.stopPropagation();
            showPanel(false);
            button.focus();
        }
    }, { signal });
    visibility.checked = fill.checked = true;
    color.value = color.defaultValue;
    showPanel(false);
    refresh();
    ruler.bind(() => createModelSnap(model, lighting));

    return function destroy() {
        if (signal.aborted) return;
        controller.abort();
        if (frame != null) cancelAnimationFrame(frame);
        showPanel(false);
        button.removeAttribute("data-active");
        ruler.bind(null);
        caps.dispose();
        for (const [mat, previous] of materials) {
            Object.assign(mat, previous);
            mat.needsUpdate = true;
        }
        renderer.localClippingEnabled = previousClipping;
        lighting.section = null;
    };
}
