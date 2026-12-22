function localSource(url) {
    const source = new URL(url);
    if (source.origin !== location.origin || !["http:", "https:"].includes(source.protocol)) {
        throw new Error("Project files must be served from this site.");
    }
    return source.href;
}

// Validate imported and original GLBs at the same boundary. Never delegate an
// external URL or an additional decoder request to model-viewer.
async function readModel(source, signal) {
    let file = source;
    if (!(source instanceof Blob)) {
        const response = await fetch(localSource(source), { signal, redirect: "error" });
        if (!response.ok) throw new Error("Could not load the model.");
        file = await response.blob();
    }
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

// Reconstruct view-space points from the same depth buffer as the visible GLB.
// Bound the sampling footprint during zoom so narrow objects cannot cast distant copies.
const occlusionShader = `
    varying vec2 coord;
    uniform sampler2D image;
    uniform sampler2D depthMap;
    uniform mat4 inverseProjection;
    uniform float radius;
    uniform float strength;

    vec3 positionAt(vec2 uv) {
        float depth = texture2D(depthMap, uv).x;
        vec4 p = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        return p.xyz / p.w;
    }

    // Prefer the neighbour on the same surface at silhouettes.
    vec3 tangentAt(vec2 centre, vec3 p, vec2 offset) {
        vec3 a = positionAt(centre + offset) - p;
        vec3 b = p - positionAt(centre - offset);
        return abs(a.z) < abs(b.z) ? a : b;
    }

    float ambientOcclusion() {
        // Reconstruct points at depth texel centres, even when upscaling.
        vec2 pixel = 1.0 / vec2(textureSize(depthMap, 0));
        vec2 cell = floor(coord / pixel);
        vec2 centre = (cell + 0.5) * pixel;
        vec3 p = positionAt(centre);
        vec3 normal = cross(tangentAt(centre, p, vec2(pixel.x, 0.0)),
                            tangentAt(centre, p, vec2(0.0, pixel.y)));
        float normalLength = length(normal);
        if (normalLength == 0.0) return 0.0;
        normal /= normalLength;
        vec2 projection = vec2(inverseProjection[0][0], inverseProjection[1][1]);
        // Orthographic texels have the same size at every depth.
        vec2 span = 2.0 * (inverseProjection[2][3] == 0.0 ? 1.0 : -p.z) * projection;
        float reachRadius = min(radius, span.y * min(0.06, 28.0 * pixel.y));
        vec2 reach = reachRadius / span;
        float sum = 0.0;
        // Interleaved gradient noise rotates the spiral per texel, stable across frames.
        float angle = 6.2831853 * fract(52.982 * fract(dot(cell, vec2(0.06711056, 0.00583715))));
        vec2 dir = vec2(cos(angle), sin(angle));
        const int steps = 20;
        for (int i = 0; i < steps; i++) {
            vec2 offset = dir * reach * ((float(i) + 0.5) / float(steps));
            vec2 uv = centre + round(offset / pixel) * pixel;
            dir = mat2(-0.73737, 0.67549, -0.67549, -0.73737) * dir;
            if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) continue;
            vec3 delta = positionAt(uv) - p;
            float distanceToPoint = max(length(delta), reachRadius * 0.001);
            float facing = max(0.0, dot(normal, delta) / distanceToPoint - 0.08);
            sum += facing * (1.0 - smoothstep(0.18 * reachRadius, reachRadius, distanceToPoint));
        }
        return min(0.62, strength * sum / float(steps));
    }

    void main() {
        gl_FragColor = texture2D(image, coord);
        if (strength > 0.0 && gl_FragColor.a > 0.99 && texture2D(depthMap, coord).x < 1.0) {
            gl_FragColor.rgb *= 1.0 - ambientOcclusion();
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
    }
`;

class ModelLighting {
    constructor(three, signal) {
        this.three = three;
        this.signal = signal;
        this.viewport = new three.Vector4();
        this.key = new three.DirectionalLight(0xfffaf3, 2.45);
    }

    setRenderer(renderer) {
        this.renderer = renderer;
    }

    setMainCamera(camera) {
        this.camera = camera;
    }

    setMainScene(scene) {
        this.scene = scene;
        this.environment = scene.environmentIntensity;
        scene.environmentIntensity = 0.34;

        // model-viewer centres the model at the origin. Fit the shadow frustum
        // to its bounding sphere so metres and millimetres produce the same result.
        const radius = Math.max(scene.boundingSphere.radius, 0.0001);
        this.key.position.set(-4.3, 7, 3.8).setLength(radius * 2);
        this.key.castShadow = true;
        const { shadow } = this.key;
        Object.assign(shadow.camera, {
            left: -radius, right: radius, bottom: -radius, top: radius,
            near: radius * 0.25, far: radius * 4,
        });
        shadow.camera.updateProjectionMatrix();
        const resolution = matchMedia("(max-width: 700px)").matches ? 1024 : 2048;
        shadow.mapSize.set(resolution, resolution);
        shadow.bias = -0.00015;
        shadow.normalBias = radius * 0.0009;
        shadow.radius = 3;
        shadow.intensity = 0.85;
        // The GLB is static. Panning only translates it in the light's coordinate system.
        shadow.autoUpdate = false;
        shadow.needsUpdate = true;
        scene.model.traverse(object => {
            if (object.isMesh) object.receiveShadow = true;
        });
        scene.add(this.key);
        scene.queueRender();
    }

    // model-viewer calls both hooks even when it scales the viewport independently.
    beforeRender() {}
    setSize() {}

    prepareOcclusion() {
        const three = this.three;
        const gl = this.renderer.getContext();
        if (!gl.getExtension("EXT_color_buffer_float")) return;
        this.target = new three.WebGLRenderTarget(1, 1, {
            type: three.HalfFloatType,
            depthTexture: new three.DepthTexture(1, 1),
            samples: gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES).includes(4) ? 4 : 0,
        });
        this.screen = new three.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        this.quad = new three.Mesh(new three.PlaneGeometry(2, 2), new three.ShaderMaterial({
            uniforms: {
                image: { value: this.target.texture },
                depthMap: { value: this.target.depthTexture },
                inverseProjection: { value: this.camera.projectionMatrixInverse },
                radius: { value: Math.max(this.scene.boundingSphere.radius, 0.0001) * 0.16 },
                strength: { value: 3.7 },
            },
            vertexShader: `
                varying vec2 coord;
                void main() {
                    coord = uv;
                    gl_Position = vec4(position.xy, 0.0, 1.0);
                }
            `,
            fragmentShader: occlusionShader,
            depthTest: false,
            depthWrite: false,
        }));
        this.quad.frustumCulled = false;
    }

    render() {
        const { renderer, scene, camera, target } = this;
        this.section?.prepare();
        renderer.autoClear = true;
        renderer.toneMapping = scene.toneMapping;
        const previousShadows = renderer.shadowMap.enabled;
        const previousNear = camera.near;
        if (target) {
            // Bound the offscreen buffers on high-DPI phones and large monitors.
            const { z: width, w: height } = renderer.getViewport(this.viewport);
            const scale = Math.min(1, Math.sqrt(1600000 / Math.max(1, width * height)));
            target.setSize(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale)));
            renderer.setRenderTarget(target);
        }
        try {
            // The orbit target is inside the model. Leave two radii of clearance
            // and use the empty space in front to improve depth precision on flat walls.
            const clearance = camera.position.length() - 2 * scene.boundingSphere.radius;
            if (target && clearance * 0.5 > previousNear) {
                camera.near = clearance * 0.5;
                camera.updateProjectionMatrix();
            }
            renderer.shadowMap.enabled = this.key.castShadow;
            // model-viewer pans by translating the object. Undo that translation
            // when sampling the cached shadow map, without another shadow pass.
            const { shadow } = this.key;
            const position = scene.target.position;
            if (this.shadowPose) {
                const { origin, projection, translation } = this.shadowPose;
                translation.makeTranslation(origin.x - position.x, origin.y - position.y, origin.z - position.z);
                shadow.matrix.copy(projection).multiply(translation);
            }
            renderer.render(scene, camera);
            if (!this.shadowPose && shadow.map) {
                this.shadowPose = {
                    origin: position.clone(),
                    projection: shadow.matrix.clone(),
                    translation: shadow.matrix.clone(),
                };
            }
            if (target) {
                renderer.setRenderTarget(null);
                renderer.setViewport(this.viewport);
                renderer.render(this.quad, this.screen);
            }
        } finally {
            // model-viewer shares this renderer between instances and the floor shadow pass.
            renderer.shadowMap.enabled = previousShadows;
            if (target && renderer.getRenderTarget() === target) {
                renderer.setRenderTarget(null);
                renderer.setViewport(this.viewport);
            }
            if (camera.near !== previousNear) {
                camera.near = previousNear;
                camera.updateProjectionMatrix();
            }
        }
    }

    dispose() {
        this.key.removeFromParent();
        this.key.target.removeFromParent();
        this.scene.environmentIntensity = this.environment;
        this.key.dispose();
        this.target?.dispose();
        this.quad?.geometry.dispose();
        this.quad?.material.dispose();
    }
}

// Use a small positive polar limit: three.js clamps the poles internally.
// An unreachable exact 0 or 180 degree goal keeps the camera damper running.
const pole = 0.0001;
const initialOrbit = "33deg 71deg 105%";
const initialLens = { fieldOfView: "21deg", minFieldOfView: "6deg", maxFieldOfView: "50deg" };
const views = {
    top: [0, pole], bottom: [0, 180 - pole],
    front: [0, 90], back: [180, 90],
    left: [-90, 90], right: [90, 90],
};

// Native model-viewer panning consumes Shift+click and recentres on release.
// Reserve Shift for the ruler and move the target parallel to the screen.
function setupPan(model, { scene, camera }, signal) {
    const options = { capture: true, signal };
    let drag;
    function finish(event) {
        if (event.pointerId === drag?.id) drag = null;
    }
    model.addEventListener("pointerdown", event => {
        if (event.pointerType !== "mouse" || ![1, 2].includes(event.button)) return;
        event.preventDefault();
        event.stopPropagation();
        model.setPointerCapture(event.pointerId);
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, buttons: event.buttons };
    }, options);
    model.addEventListener("pointermove", event => {
        if (event.pointerId !== drag?.id) return;
        if (!(event.buttons & drag.buttons)) return finish(event);
        const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
        drag.x = event.clientX;
        drag.y = event.clientY;
        const height = model.getBoundingClientRect().height;
        if (!height || (!dx && !dy)) return;
        const scale = 2 * camera.position.length() * camera.projectionMatrixInverse.elements[5] / height;
        const offset = camera.position.clone().set(-dx, dy, 0).applyQuaternion(camera.quaternion);
        const target = scene.getTarget().addScaledVector(offset, scale);
        scene.boundingSphere.clampPoint(target, target);
        scene.setTarget(target.x, target.y, target.z);
        model.jumpCameraToGoal();
    }, options);
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
        model.addEventListener(type, finish, options);
    }
    model.addEventListener("contextmenu", event => event.preventDefault(), options);
    model.addEventListener("auxclick", event => event.preventDefault(), options);
}

export function openModel(container, url, fail, onReady, unit = 1) {
    const controller = new AbortController();
    const { signal } = controller;
    let model;
    let lighting;
    let source;
    let disposeTools;
    let pendingZoom = 1;

    function destroy() {
        if (signal.aborted) return;
        controller.abort();
        try {
            if (typeof disposeTools === "function") disposeTools();
        } finally {
            if (lighting) {
                model.unregisterEffectComposer();
                lighting.dispose();
            }
            model?.remove();
            if (source) URL.revokeObjectURL(source);
        }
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
        const [three, file] = await Promise.all([
            import("./lib/model-viewer/model-viewer.min.js?v=37ee5cc07f211b0f"),
            readModel(url, signal),
        ]);
        if (signal.aborted) return;
        const { ModelViewerElement } = three;
        ModelViewerElement.modelCacheSize = 0;
        model = document.createElement("model-viewer");
        if (!(model instanceof ModelViewerElement)) throw new Error("The model viewer could not start.");
        model.addEventListener("error", unavailable, { signal });
        model.addEventListener("load", () => {
            lighting = new ModelLighting(three, signal);
            model.registerEffectComposer(lighting);
            lighting.prepareOcclusion();
            setupPan(model, lighting, signal);
            model.setAttribute("data-ready", "");
            disposeTools = onReady?.(model, lighting);
            if (pendingZoom !== 1) zoom(pendingZoom);
        }, { signal, once: true });

        model.alt = "Трёхмерная модель";
        model.a11y = {
            "interaction-prompt": "Вращайте модель левой кнопкой мыши, пальцем или стрелками. Удерживайте среднюю или правую кнопку мыши для перемещения.",
            front: "Вид спереди", right: "Вид справа", back: "Вид сзади", left: "Вид слева",
            "upper-front": "Вид сверху спереди", "upper-right": "Вид сверху справа",
            "upper-back": "Вид сверху сзади", "upper-left": "Вид сверху слева",
            "lower-front": "Вид снизу спереди", "lower-right": "Вид снизу справа",
            "lower-back": "Вид снизу сзади", "lower-left": "Вид снизу слева",
        };
        model.setAttribute("camera-controls", "");
        model.setAttribute("disable-pan", "");
        // The invisible default pan target otherwise intercepts drags at the centre.
        const panTarget = document.createElement("span");
        panTarget.slot = "pan-target";
        panTarget.hidden = true;
        model.append(panTarget);
        model.setAttribute("disable-tap", "");
        model.setAttribute("interaction-prompt", "none");
        model.setAttribute("touch-action", "none");
        model.setAttribute("loading", "eager");
        model.setAttribute("camera-orbit", initialOrbit);
        model.setAttribute("min-camera-orbit", "auto " + pole + "deg 105%");
        model.setAttribute("max-camera-orbit", "auto " + (180 - pole) + "deg 105%");
        Object.assign(model, initialLens);
        model.setAttribute("environment-image", "neutral");
        model.setAttribute("tone-mapping", "neutral");
        model.setAttribute("exposure", "0.85");
        // The directional light already casts shadows on model surfaces.
        model.setAttribute("shadow-intensity", "0");
        if (unit !== 1) model.setAttribute("scale", [unit, unit, unit].join(" "));
        source = URL.createObjectURL(file);
        model.src = source;
        container.append(model);
    }

    load().catch(unavailable);
    return {
        destroy,
        zoom,
        setView(name) {
            if (signal.aborted || !model?.loaded || !Object.hasOwn(views, name)) return;
            const [theta, phi] = views[name];
            model.cameraOrbit = theta + "deg " + phi + "deg 105%";
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) model.jumpCameraToGoal();
        },
        reset() {
            pendingZoom = 1;
            if (signal.aborted || !model?.loaded) return;
            model.cameraOrbit = initialOrbit;
            model.cameraTarget = "auto auto auto";
            Object.assign(model, initialLens);
            for (const prop of ["fieldOfView", "cameraOrbit", "cameraTarget"]) model.requestUpdate(prop);
            if (matchMedia("(prefers-reduced-motion: reduce)").matches) model.jumpCameraToGoal();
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
        next.setAttribute("aria-label", `Страница ${pageNumber} из ${pdf.numPages}`);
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
        const pdfjs = await import("./lib/pdfjs/pdf.min.js?v=37ee5cc07f211b0f");
        if (disposed) return;
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("./lib/pdfjs/pdf.worker.min.js?v=37ee5cc07f211b0f", import.meta.url).href;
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
