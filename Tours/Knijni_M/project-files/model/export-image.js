function framedCamera(source, model, width, height, scene, precision) {
    const camera = source.clone();
    const scale = Math.max(width / model.clientWidth, height / model.clientHeight);
    const halfHeight = source.projectionMatrixInverse.elements[5] * height / (model.clientHeight * scale);
    const halfWidth = halfHeight * width / height;
    camera.zoom = 1;
    if (camera.isOrthographicCamera) {
        camera.left = -halfWidth;
        camera.right = halfWidth;
        camera.bottom = -halfHeight;
        camera.top = halfHeight;
    } else {
        camera.aspect = width / height;
        camera.fov = Math.atan(halfHeight) * 360 / Math.PI;
    }
    if (precision) camera.near = Math.max(camera.near, camera.position.length() / 2 - scene.boundingSphere.radius);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    return camera;
}

function postprocess(lighting, source, camera, reach) {
    const { three, quad } = lighting;
    const origin = new Float32Array(2);
    const uniforms = {
        image: { value: source.texture },
        tileOrigin: { value: origin },
    };
    if (reach) Object.assign(uniforms, {
        captureRadius: { value: reach },
        depthMap: { value: source.depthTexture },
        inverseProjection: { value: camera.projectionMatrixInverse },
        radius: { value: quad.material.uniforms.radius.value },
        strength: { value: quad.material.uniforms.strength.value },
    });
    const simple = [
        "varying vec2 coord;",
        "uniform sampler2D image;",
        "void main() {",
        "    gl_FragColor = texture2D(image, coord);",
        "    #include <tonemapping_fragment>",
        "    #include <colorspace_fragment>",
        "}",
    ].join("\n");
    // A regular RGBA8 target bypasses the display's colour transform. Apply
    // the same neutral tone mapper and transfer function as the live view.
    const frag = (reach ? quad.material.fragmentShader : simple)
        .replace("min(0.06, 28.0 * pixel.y)", "(captureRadius * pixel.y)")
        .replace("const int steps = 20;", "const int steps = 40;")
        .replace("dot(cell,", "dot(cell + tileOrigin,")
        .replace("#include <tonemapping_fragment>", [
            "if (gl_FragColor.a > 0.0 && gl_FragColor.a < 1.0) gl_FragColor.rgb /= gl_FragColor.a;",
            "gl_FragColor.rgb = NeutralToneMapping(gl_FragColor.rgb);",
        ].join("\n"))
        .replace("#include <colorspace_fragment>", "gl_FragColor = sRGBTransferOETF(gl_FragColor);");
    const material = new three.ShaderMaterial({
        uniforms,
        toneMapped: false,
        vertexShader: "varying vec2 coord; void main() { coord=uv; gl_Position=vec4(position.xy,0.0,1.0); }",
        fragmentShader: "#include <tonemapping_pars_fragment>\nuniform vec2 tileOrigin;\nuniform float captureRadius;\n" + frag,
        depthTest: false, depthWrite: false,
    });
    const mesh = new three.Mesh(new three.PlaneGeometry(2, 2), material);
    mesh.frustumCulled = false;
    return { mesh, origin };
}

function drawTiles(ctx, lighting, full, width, height) {
    const { three, scene, renderer, quad, target, key } = lighting;
    const useAO = Boolean(quad && quad.material.uniforms.strength.value > 0);
    // Scale the filter radius with the exported frame, retaining the same
    // physical reach as the preview. Include neighbouring texels at tile edges.
    const scale = useAO ? Math.max(width / target.width, height / target.height) : 0;
    const reach = useAO ? Math.min(112, Math.min(28, target.height * .06) * scale) : 0;
    const tile = 1024, pad = useAO ? Math.ceil(reach) + 3 : 0;
    const tw = Math.min(width, tile) + 2 * pad, th = Math.min(height, tile) + 2 * pad;
    const capture = full.clone();
    const source = new three.WebGLRenderTarget(tw, th, {
        ...(target ? { type: three.HalfFloatType, samples: target.samples } : { samples: 4 }),
        ...(useAO ? { depthTexture: new three.DepthTexture(tw, th) } : {}),
    });
    const output = new three.WebGLRenderTarget(tw, th, {depthBuffer: false});
    const { mesh, origin } = postprocess(lighting, source, capture, reach);
    const screen = new three.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const pixelBytes = new Uint8Array(tile * tile * 4);
    const old = {
        target: renderer.getRenderTarget(),
        viewport: renderer.getViewport(new three.Vector4()),
        autoClear: renderer.autoClear,
        shadows: renderer.shadowMap.enabled,
        tone: renderer.toneMapping,
        color: renderer.getClearColor(key.color.clone()),
        alpha: renderer.getClearAlpha(),
    };
    const gl = renderer.getContext();
    try {
        renderer.autoClear = true;
        renderer.toneMapping = scene.toneMapping;
        renderer.shadowMap.enabled = key.castShadow;
        if (key.castShadow) {
            key.shadow.needsUpdate = true;
            lighting.shadowPose = null;
        }
        renderer.setClearColor(0, 0);
        for (let y = 0; y < height; y += tile) {
            const h = Math.min(tile, height - y);
            for (let x = 0; x < width; x += tile) {
                const w = Math.min(tile, width - x);
                capture.setViewOffset(width, height, x - pad, y - pad, tw, th);
                origin[0] = x - pad;
                origin[1] = height - y + pad - th;
                renderer.setRenderTarget(source);
                renderer.render(scene, capture);
                renderer.setRenderTarget(output);
                renderer.render(mesh, screen);
                renderer.readRenderTargetPixels(output, pad, th - h - pad, w, h, pixelBytes);
                if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error("WebGL capture failed.");
                const image = ctx.createImageData(w, h);
                for (let row = 0; row < h; row++) {
                    const offset = (h - 1 - row) * w * 4;
                    image.data.set(pixelBytes.subarray(offset, offset + w * 4), row * w * 4);
                }
                ctx.putImageData(image, x, y);
            }
        }
    } finally {
        renderer.setRenderTarget(old.target);
        renderer.setViewport(old.viewport);
        renderer.setClearColor(old.color, old.alpha);
        renderer.autoClear = old.autoClear;
        renderer.shadowMap.enabled = old.shadows;
        renderer.toneMapping = old.tone;
        source.dispose();
        output.dispose();
        mesh.geometry.dispose();
        mesh.material.dispose();
        if (key.castShadow) key.shadow.needsUpdate = true;
        scene.queueRender();
    }
}

export async function renderImage(model, lighting, grid, width, height, transparent, format) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw Error("Canvas unavailable.");
    try {
        lighting.section.prepare();
        const camera = framedCamera(lighting.displayCamera(), model, width, height, lighting.scene, lighting.target);
        drawTiles(ctx, lighting, camera, width, height);
        if (!transparent || format === "jpeg") {
            ctx.globalCompositeOperation = "destination-over";
            ctx.fillStyle = "#fff";
            ctx.fillRect(0, 0, width, height);
            ctx.globalCompositeOperation = "source-over";
        }
        grid.draw(ctx, camera, width, height);
        const mime = format === "jpeg" ? "image/jpeg" : "image/png";
        const image = await new Promise(resolve => canvas.toBlob(resolve, mime, 0.60));
        if (image?.type !== mime) throw Error("Image encoding failed.");
        return image;
    } finally {
        canvas.width = canvas.height = 0;
    }
}
