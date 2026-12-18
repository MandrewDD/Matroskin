"use strict";

const panorama = document.getElementById("panorama");
const catalogLink = document.getElementById("catalog-link");
const sceneTitle = document.getElementById("scene-title");
const status = document.getElementById("status");
const qualityStatus = document.getElementById("quality-status");
const returnScene = document.getElementById("return-scene");
const controls = document.getElementById("view-controls");
const fullscreen = document.getElementById("fullscreen");
const tourSurface = document.getElementById("tour");
const mapControls = document.getElementById("map-controls");
const mapPanel = document.getElementById("tour-map");
const mapImage = document.getElementById("map-image");
const mapPoints = document.getElementById("map-points");
const toggleMap = document.getElementById("toggle-map");
const destinations = document.getElementById("destinations");
const destinationOptions = document.getElementById("destination-options");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function showStatus(message) {
    status.textContent = message;
    status.hidden = !message;
}

function requireTour(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}

function mediaUrl(path, base) {
    const invalidPath = "Изображение должно находиться в папке тура.";
    requireTour(typeof path === "string" && path && !/^[\s/\\]|[:\\?#]/.test(path), invalidPath);
    const url = new URL(path, base);
    requireTour(url.origin === base.origin && url.pathname.startsWith(base.pathname), invalidPath);
    return url.href;
}

function previewUrl(path, base) {
    try {
        return mediaUrl(path, base);
    } catch {
        return undefined;
    }
}

async function decodePanorama(url, signal) {
    const response = await fetch(url, { signal });
    if (!response.ok) {
        throw new Error(`Не удалось загрузить панораму (HTTP ${response.status}).`);
    }
    const image = new Image();
    image.src = URL.createObjectURL(await response.blob());
    try {
        await image.decode();
        signal.throwIfAborted();
        return image;
    } catch (error) {
        URL.revokeObjectURL(image.src);
        throw error;
    }
}

function renderPanorama(viewer, image) {
    const renderer = viewer.getRenderer();
    const radians = Math.PI / 180;
    const { pitch, yaw, hfov, roll } = viewer.getConfig();
    renderer.init(image, "equirectangular", false, 2 * Math.PI, Math.PI, 0, () => {
        renderer.render(pitch * radians, yaw * radians, hfov * radians, { roll: roll * radians });
    }, {});
}

function replacePanoramaTexture(viewer, image, preview) {
    const canvas = viewer.getRenderer().getCanvas();
    const gl = canvas.getContext("experimental-webgl");
    if (!gl || gl.isContextLost()) {
        throw new Error("Контекст WebGL недоступен.");
    }
    const maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    // Pannellum splits a wide texture into at most two parts.
    if (Math.max(image.width / 2, image.height) > maxTextureSize) {
        throw new Error("Разрешение панорамы превышает допустимый размер текстуры WebGL на этом устройстве.");
    }
    try {
        renderPanorama(viewer, image);
    } catch (error) {
        // Renderer.init discards the old texture before uploading the new one.
        renderPanorama(viewer, preview);
        throw error;
    }
}

function readScenes(tour, base) {
    requireTour(
        tour?.generator === "smart-tour" && tour.version === 1,
        "Этот формат тура не поддерживается. Экспортируйте тур заново из Smart Tour.",
    );
    requireTour(
        typeof tour.title === "string" && Array.isArray(tour.scenes),
        "В туре не хватает данных. Экспортируйте его заново из Smart Tour.",
    );
    const scenes = new Map();
    for (const scene of tour.scenes) {
        requireTour(
            typeof scene?.id === "string" && scene.id && !scenes.has(scene.id) &&
                typeof scene.title === "string" && Array.isArray(scene.hotspots),
            "В туре есть ошибка или дубликат панорамы. Экспортируйте его заново из Smart Tour.",
        );
        const image = mediaUrl(scene.image, base);
        const preview = previewUrl(scene.preview, base);
        scenes.set(scene.id, { ...scene, image, preview: preview === image ? undefined : preview });
    }
    requireTour(scenes.has(tour.start), "В туре нет начальной панорамы.");
    for (const scene of scenes.values()) {
        for (const hotspot of scene.hotspots) {
            requireTour(
                scenes.has(hotspot?.target) &&
                    Number.isFinite(hotspot.yaw) && Number.isFinite(hotspot.pitch),
                "У одной из точек перехода отсутствует целевая панорама или неверно задан угол.",
            );
        }
    }
    return scenes;
}

const pluralRules = new Intl.PluralRules("ru");

function panoramaCount(count) {
    const form = pluralRules.select(count);
    const word = form === "one" ? "панорама" : form === "few" ? "панорамы" : "панорам";
    return `${count} ${word}`;
}

function createMap(data, base, scenes, openScene, chooseScene) {
    const points = new Map();
    if (!Array.isArray(data?.points)) {
        return points;
    }

    let url;
    try {
        url = mediaUrl(data.image, base);
    } catch {
        return points;
    }

    const positions = new Map();
    const seen = new Set();
    for (const point of data.points) {
        const scene = scenes.get(point?.id);
        if (!scene || seen.has(scene.id) ||
            !Number.isFinite(point.x) || point.x < 0 || point.x > 1 ||
            !Number.isFinite(point.y) || point.y < 0 || point.y > 1) {
            continue;
        }

        seen.add(scene.id);
        const key = `${Math.round(point.x * 10000)}:${Math.round(point.y * 10000)}`;
        if (!positions.has(key)) {
            positions.set(key, { x: point.x, y: point.y, targets: [] });
        }
        positions.get(key).targets.push(scene.id);
    }

    for (const { x, y, targets } of positions.values()) {
        const [id] = targets;
        const count = targets.length;
        const name = count === 1 ? scenes.get(id).title : panoramaCount(count);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "map-point";
        button.title = name;
        button.style.left = `${x * 100}%`;
        button.style.top = `${y * 100}%`;
        if (count === 1) {
            button.dataset.sceneId = id;
            button.setAttribute("aria-label", `Открыть «${name}»`);
            button.addEventListener("click", () => openScene(id));
        } else {
            button.setAttribute("aria-label", `Выбрать переход (${name})`);
            button.setAttribute("aria-haspopup", "dialog");
            button.addEventListener("click", () => chooseScene(targets));
        }
        for (const target of targets) {
            points.set(target, button);
        }
        mapPoints.append(button);
    }

    toggleMap.addEventListener("click", () => {
        const showMap = mapPanel.hidden;
        const label = showMap ? "Скрыть карту" : "Показать карту";
        mapPanel.hidden = !showMap;
        toggleMap.textContent = showMap ? "" : "К";
        toggleMap.setAttribute("aria-expanded", String(showMap));
        toggleMap.setAttribute("aria-label", label);
        toggleMap.title = label;
    });
    mapImage.addEventListener("load", () => {
        mapControls.hidden = false;
    });
    mapImage.src = url;
    return points;
}

function groupHotspots(hotspots) {
    const groups = new Map();
    for (const { yaw, pitch, target, distance } of hotspots) {
        const pitchKey = Math.round(pitch * 1000);
        const yawKey = ((Math.round(yaw * 1000) % 360000) + 360000) % 360000;
        const key = `${pitchKey}:${Math.abs(pitchKey) === 90000 ? 0 : yawKey}`;
        if (!groups.has(key)) {
            groups.set(key, { yaw, pitch, targets: [], nearestDistance: Infinity });
        }
        const group = groups.get(key);
        group.targets.push(target);
        if (Number.isFinite(distance) && distance > 0) {
            group.nearestDistance = Math.min(group.nearestDistance, distance);
        }
    }
    return groups.values();
}

function markerScale(distance) {
    if (!Number.isFinite(distance)) {
        return 1;
    }
    const logDistance = Math.log10(Math.min(100, Math.max(1, distance)));
    return logDistance <= 1 ? 3 - 2 * logDistance : 1 - .75 * (logDistance - 1);
}

function createMarker(container, { name, label, count, scale, open, highlight }) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tour-marker";
    button.setAttribute("aria-label", label);
    button.style.setProperty("--marker-scale", scale);

    if (count > 1) {
        button.setAttribute("aria-haspopup", "dialog");
    }

    const tooltip = document.createElement("span");
    tooltip.className = "marker-label";
    tooltip.setAttribute("aria-hidden", "true");
    tooltip.textContent = name;

    button.append(tooltip);
    button.addEventListener("click", open);
    if (highlight) {
        let hovered = false;
        let focused = false;
        const update = () => highlight(button, hovered || focused);
        button.addEventListener("pointerenter", (event) => {
            if (event.pointerType !== "touch") {
                hovered = true;
                update();
            }
        });
        button.addEventListener("pointerleave", () => {
            hovered = false;
            update();
        });
        button.addEventListener("focus", () => {
            focused = button.matches(":focus-visible");
            update();
        });
        button.addEventListener("blur", () => {
            focused = false;
            update();
        });
    }
    container.append(button);
}

async function enableProjectFiles(tour, viewer) {
    const { readIndex } = await import("./project-files/catalog.js?v=6ed21fe57cb3714b");
    const files = await readIndex(tour.projectFiles ?? []);
    if (!files.length) return;

    const button = document.getElementById("project-files-button");
    const dialog = document.getElementById("project-dialog");
    const fallback = dialog.querySelector("form");
    dialog.addEventListener("click", event => {
        // The iframe fills the dialog. Only its backdrop targets the dialog itself.
        if (event.target === dialog) dialog.close();
    });
    button.hidden = false;
    button.addEventListener("click", () => {
        viewer.stopMovement();
        if (viewer.isOrientationActive()) viewer.stopOrientation();

        const frame = document.createElement("iframe");
        frame.title = button.textContent;
        // The embedded browser shares this exact index, even during a Pages update.
        frame.projectFiles = files;
        frame.src = "project-files/index.html?v=6ed21fe57cb3714b";
        fallback.hidden = false;
        dialog.append(frame);
        dialog.addEventListener("close", () => {
            frame.remove();
            button.focus({ preventScroll: true });
        }, { once: true });
        dialog.showModal();
    });
}

function createViewer(tour, scenes, base) {
    const options = Object.create(null);
    let activeScene;
    let qualityRequest;

    function cancelQualityRequest() {
        if (qualityRequest) {
            qualityRequest.controller.abort();
            if (qualityRequest.preview) {
                URL.revokeObjectURL(qualityRequest.preview.src);
            }
            qualityRequest = undefined;
        }
        qualityStatus.hidden = true;
    }

    async function loadScene(id) {
        if (viewer.isLoaded() === false) {
            return;
        }
        cancelQualityRequest();
        const scene = scenes.get(id);
        if (!scene.preview) {
            viewer.loadScene(id);
            return;
        }
        const request = { id, controller: new AbortController() };
        qualityRequest = request;
        const { signal } = request.controller;
        try {
            request.preview = await decodePanorama(scene.preview, signal);
        } catch (error) {
            if (signal.aborted) {
                return;
            }
            console.warn("Не удалось загрузить миниатюру панорамы.", error);
            cancelQualityRequest();
            viewer.loadScene(id);
            return;
        }
        viewer.addScene(id, { ...options[id], panorama: request.preview.src });
        viewer.loadScene(id);
    }

    async function improveQuality(request) {
        const scene = scenes.get(request.id);
        const { signal } = request.controller;
        qualityStatus.hidden = false;
        let image;
        try {
            image = await decodePanorama(scene.image, signal);
            signal.throwIfAborted();
            replacePanoramaTexture(viewer, image, request.preview);
        } catch (error) {
            if (!signal.aborted) {
                console.warn("Не удалось загрузить оригинал панорамы.", error);
                showStatus("Панорама в полном разрешении недоступна.");
            }
        } finally {
            if (image) {
                URL.revokeObjectURL(image.src);
            }
            if (qualityRequest === request) {
                cancelQualityRequest();
            }
        }
    }

    const openScene = (id) => {
        if (id === activeScene && viewer.isLoaded()) {
            return;
        }
        panorama.focus({ preventScroll: true });
        void loadScene(id);
    };
    const chooseScene = (targets) => {
        const buttons = targets.map((id) => {
            const button = document.createElement("button");
            button.type = "button";
            button.value = id;
            button.textContent = scenes.get(id).title;
            button.addEventListener("click", (event) => {
                destinations.close();
                openScene(event.currentTarget.value);
            });
            return button;
        });
        destinationOptions.replaceChildren(...buttons);
        destinations.showModal();
    };
    const points = createMap(tour.map, base, scenes, openScene, chooseScene);
    const highlights = new Map();
    const syncHighlights = () => {
        const highlightedPoints = new Set([...highlights.values()].flat().map((id) => points.get(id)));
        for (const point of points.values()) {
            point.toggleAttribute("data-highlighted", highlightedPoints.has(point));
        }
    };

    for (const scene of scenes.values()) {
        const hotSpots = [];
        for (const { yaw, pitch, targets, nearestDistance } of groupHotspots(scene.hotspots)) {
            const count = targets.length;
            const name = count === 1 ? scenes.get(targets[0]).title : panoramaCount(count);
            hotSpots.push({
                yaw,
                pitch,
                cssClass: "tour-hotspot",
                createTooltipFunc: createMarker,
                createTooltipArgs: {
                    name,
                    label: count === 1 ? `Перейти к панораме «${name}»` : `Выбрать переход (${name})`,
                    count,
                    scale: markerScale(nearestDistance),
                    open: count === 1 ? () => openScene(targets[0]) : () => chooseScene(targets),
                    highlight: points.size ? (button, active) => {
                        if (active) {
                            highlights.set(button, targets);
                        } else {
                            highlights.delete(button);
                        }
                        syncHighlights();
                    } : null,
                },
            });
        }
        options[scene.id] = {
            panorama: scene.image,
            hotSpots,
        };
    }

    const viewer = window.pannellum.viewer(panorama, {
        default: {
            firstScene: tour.start,
            showControls: false,
            ignoreGPanoXMP: true,
            sceneFadeDuration: reducedMotion.matches ? 0 : 280,
        },
        escapeHTML: true,
        strings: {
            loadButtonLabel: "Загрузить панораму",
            loadingLabel: "Загрузка…",
            bylineLabel: "Автор — %s",
            noPanoramaError: "Не задан файл панорамы.",
            fileAccessError: "Не удалось загрузить панораму. Проверьте доступность файла.",
            malformedURLError: "Неверный адрес панорамы.",
            iOS8WebGLError: "Для просмотра на iOS 8 нужна панорама в формате прогрессивного JPEG.",
            genericWebGLError: "Для просмотра панорамы нужен браузер с поддержкой WebGL.",
            textureSizeError: "Ширина панорамы — %s пикс. Устройство поддерживает до %s пикс.",
            unknownError: "Не удалось показать панораму. Обновите страницу.",
        },
        scenes: options,
    });

    viewer.on("scenechange", (id) => {
        highlights.clear();
        syncHighlights();
        controls.hidden = true;
        returnScene.hidden = true;
        showStatus(`Загрузка панорамы «${scenes.get(id).title}»…`);
    });
    viewer.on("load", () => {
        points.get(activeScene)?.removeAttribute("aria-current");
        activeScene = viewer.getScene();
        points.get(activeScene)?.setAttribute("aria-current", "location");
        sceneTitle.textContent = scenes.get(activeScene).title;
        controls.hidden = false;
        showStatus("");
        if (qualityRequest?.id === activeScene) {
            viewer.addScene(activeScene, { ...options[activeScene], panorama: scenes.get(activeScene).image });
            void improveQuality(qualityRequest);
        }
    });
    viewer.on("error", (message) => {
        if (qualityRequest?.id === viewer.getScene()) {
            const { id } = qualityRequest;
            viewer.addScene(id, { ...options[id], panorama: scenes.get(id).image });
            cancelQualityRequest();
        }
        viewer.stopOrientation();
        controls.hidden = true;
        returnScene.hidden = !activeScene || activeScene === viewer.getScene();
        showStatus(message);
    });
    returnScene.addEventListener("click", () => openScene(activeScene));

    const zoom = (step) => {
        // Pannellum skips zoom animations while tracking the device orientation.
        const duration = reducedMotion.matches || viewer.isOrientationActive() ? 0 : 160;
        viewer.setHfov(viewer.getHfov() + step, duration);
    };
    document.getElementById("zoom-in").addEventListener("click", () => zoom(-15));
    document.getElementById("zoom-out").addEventListener("click", () => zoom(15));

    if (viewer.isOrientationSupported()) {
        const gyro = document.getElementById("gyro");
        const orientationControl = panorama.querySelector(".pnlm-orientation-button");
        // Pannellum updates its own button after permission and when manual input stops orientation.
        new MutationObserver(() => {
            gyro.setAttribute("aria-pressed", String(viewer.isOrientationActive()));
        }).observe(orientationControl, { attributeFilter: ["class"] });
        gyro.addEventListener("click", () => {
            if (viewer.isOrientationActive()) {
                viewer.stopOrientation();
            } else {
                viewer.startOrientation();
            }
        });
        gyro.hidden = false;
    }

    if (document.fullscreenEnabled && tourSurface.requestFullscreen) {
        fullscreen.hidden = false;
        fullscreen.addEventListener("click", async () => {
            try {
                if (document.fullscreenElement === tourSurface) {
                    await document.exitFullscreen();
                } else {
                    await tourSurface.requestFullscreen();
                }
            } catch (error) {
                console.warn("Не удалось переключить полноэкранный режим.", error);
            }
        });
        document.addEventListener("fullscreenchange", () => {
            const label = document.fullscreenElement === tourSurface ? "Выйти из полноэкранного режима" : "На весь экран";
            fullscreen.setAttribute("aria-label", label);
            fullscreen.title = label;
            viewer.resize();
        });
    }

    // Load after subscribing so every scene load uses the same status handlers.
    void loadScene(tour.start);
    enableProjectFiles(tour, viewer).catch(error => {
        console.warn("Не удалось загрузить список файлов проекта.", error);
    });
}

async function openTour() {
    if (window.location.protocol === "file:") {
        showStatus("Запустите локальный веб-сервер в папке тура и откройте index.html через HTTP.");
        return;
    }
    if (!window.pannellum) {
        showStatus("Не удалось загрузить плеер. Проверьте, все ли файлы тура доступны.");
        return;
    }

    const base = new URL(".", window.location.href);
    let tour;
    try {
        const response = await fetch(new URL("tour.json", base));
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        tour = await response.json();
    } catch (error) {
        console.warn("Не удалось прочитать данные тура.", error);
        showStatus("Не удалось прочитать tour.json. Проверьте доступность и содержимое файла.");
        return;
    }

    let scenes;
    try {
        scenes = readScenes(tour, base);
    } catch (error) {
        showStatus(error.message);
        return;
    }

    catalogLink.textContent = tour.title;
    if (tour.catalog === "../../index.html") {
        catalogLink.href = tour.catalog;
        catalogLink.title = "Вернуться в каталог туров";
    }
    document.title = tour.title;
    createViewer(tour, scenes, base);
}

openTour().catch((error) => {
    console.error("Не удалось открыть тур.", error);
    showStatus("Не удалось открыть тур. Обновите страницу.");
});
