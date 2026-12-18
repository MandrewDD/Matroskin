// One unit in scene.target is one metre. The projected origin follows a pan
// even when the camera is fixed and only the model moves.
const sides = new Set(["top", "bottom", "front", "back", "left", "right"]);

export function setupGrid(model, lighting, checkbox, overlay) {
    const row = checkbox.closest("label");
    const screen = overlay.getContext("2d");
    const target = lighting.scene.target;
    const available = camera => camera.isOrthographicCamera && sides.has(lighting.preset);

    function draw(ctx, camera, width, height) {
        if (!checkbox.checked || !available(camera) || !width || !height) return;
        camera.updateWorldMatrix(true, false);
        target.updateWorldMatrix(true, false);
        const m = camera.projectionMatrix.clone()
            .multiply(camera.matrixWorldInverse).multiply(target.matrixWorld).elements;
        // The two rows give pixels per metre for all six views, including
        // mirrored directions and a cropped or off-centre export frustum.
        const dx = Math.hypot(m[0], m[4], m[8]) * width / 2;
        const dy = Math.hypot(m[1], m[5], m[9]) * height / 2;
        if (!(Math.min(dx, dy) >= 7 && Math.max(dx, dy) < 1e6)) return;
        const x0 = (1 + m[12]) * width / 2;
        const y0 = (1 - m[13]) * height / 2;
        const line = ctx === screen || Math.max(width, height) < 2880 ? 1 : 2;
        ctx.save();
        ctx.resetTransform();
        ctx.globalCompositeOperation = "source-over";
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(75, 145, 202, .20)";
        for (let x = x0 % dx; x < width + 1; x += dx) {
            ctx.fillRect(Math.round(x - line / 2), 0, line, height);
        }
        for (let y = y0 % dy; y < height + 1; y += dy) {
            ctx.fillRect(0, Math.round(y - line / 2), width, line);
        }
        ctx.restore();
    }

    function refresh() {
        const camera = lighting.displayCamera();
        row.hidden = !available(camera);
        overlay.hidden = row.hidden || !checkbox.checked;
        if (overlay.hidden) return;
        const width = model.clientWidth, height = model.clientHeight;
        if (overlay.width !== width) overlay.width = width;
        if (overlay.height !== height) overlay.height = height;
        screen.clearRect(0, 0, width, height);
        draw(screen, camera, width, height);
    }

    const observer = new ResizeObserver(refresh);
    const controller = new AbortController();
    const options = { signal: controller.signal };
    model.addEventListener("camera-change", refresh, options);
    model.addEventListener("projection-change", refresh, options);
    model.addEventListener("preset-change", refresh, options);
    checkbox.addEventListener("change", refresh, options);
    observer.observe(model);
    refresh();
    function destroy() {
        controller.abort();
        observer.disconnect();
        overlay.hidden = row.hidden = true;
        overlay.width = overlay.height = 0;
    }
    return { draw, refresh, destroy };
}
