// ASCII DXF preview of planar model-space entities. Only numeric geometry is read.
// Group codes follow Autodesk's DXF Reference (ENTITIES, Boundary Path Data).
const supported = new Set(["LINE", "LWPOLYLINE", "ARC", "CIRCLE", "ELLIPSE", "SPLINE", "HATCH"]);
const tau = 2 * Math.PI;
const maxBytes = 100 * 1024 * 1024;
const maxPoints = 1_000_000;

// Metres per model-space unit, indexed by the DXF HEADER variable $INSUNITS.
// Unitless drawings have no reliable physical scale.
const surveyFoot = 1200 / 3937;
const metresPerUnit = [
    null, 0.0254, 0.3048, 1609.344, 0.001, 0.01, 1, 1000, 2.54e-8, 2.54e-5,
    0.9144, 1e-10, 1e-9, 1e-6, 0.1, 10, 100, 1e9, 149597870700, 9.46073e15, 3.08568e16,
    surveyFoot, surveyFoot / 12, surveyFoot * 3, surveyFoot * 5280,
];

function* entities(text, header) {
    // Read one pair at a time. OLE and other binary payloads can dominate the file.
    let pos = 0;
    function line() {
        const end = text.indexOf("\n", pos);
        const value = text.slice(pos, end < 0 ? text.length : end).trim();
        pos = end < 0 ? text.length : end + 1;
        return value;
    }

    let section, variable, object, loop;
    while (pos < text.length) {
        const code = Number(line());
        const raw = line();
        if (code === 0) {
            if (object && !object[67] && !object[60]) yield object;
            object = loop = null;
            if (raw === "ENDSEC" && section === "ENTITIES") return;
            if (raw === "SECTION") section = null;
            if (section === "ENTITIES" && supported.has(raw)) {
                object = { type: raw, points: [], knots: [], weights: [], loops: [] };
            }
            continue;
        }
        if (section === null && code === 2) section = raw;
        if (section === "HEADER") {
            if (code === 9) variable = raw;
            if (variable === "$INSUNITS" && code === 70) header.units = Number(raw);
        }
        if (!object) continue;

        const value = Number(raw);
        if (!Number.isFinite(value)) continue;
        if (object.type === "HATCH") {
            if (code === 92) {
                loop = value & 2 ? { points: [] } : null;
                if (loop) object.loops.push(loop);
            }
            if (code === 97) loop = null;
            if (code === 73 && loop) loop[70] = value;
            if (!loop && ![60, 67, 210, 220, 230].includes(code)) continue;
        }
        if (object.type === "SPLINE" && (code === 40 || code === 41)) {
            const values = code === 40 ? object.knots : object.weights;
            if (values.length >= maxPoints) throw new Error("Too many spline values.");
            values.push(value);
        } else if ((loop || object.type === "LWPOLYLINE" || object.type === "SPLINE")
                   && (code === 10 || code === 20 || code === 42)) {
            const points = (loop || object).points;
            if (points.length >= maxPoints) throw new Error("Too many vertices.");
            if (code === 10) points.push([value, NaN, 0]);
            else if (points.length) points.at(-1)[code === 20 ? 1 : 2] = value;
        } else {
            object[code] = value;
        }
    }
    throw new Error("Incomplete DXF entities section.");
}

function arc(draw, x, y, dx, dy, ratio, start, sweep) {
    const steps = Math.ceil(Math.min(tau, Math.abs(sweep)) * 36);
    if (!steps || !Number.isFinite(sweep)) return;
    const open = Math.abs(sweep) < tau - 1e-8;
    for (let i = 0; i <= steps; i++) {
        const angle = start + sweep * i / steps;
        const u = Math.cos(angle);
        const v = Math.sin(angle) * ratio;
        draw(x + dx * u - dy * v, y + dy * u + dx * v, open && (i === 0 || i === steps));
    }
}

function polyline(draw, { points, 70: flags }) {
    const count = points.length;
    const end = flags & 1 ? count : count - 1;
    if (count < 2) return;
    draw(points[0][0], points[0][1]);
    for (let i = 0; i < end; i++) {
        const [x, y, bulge] = points[i];
        const [tx, ty] = points[(i + 1) % count];
        if (Math.abs(bulge) < 1e-8) {
            draw(tx, ty);
            continue;
        }
        // Bulge is tan(signed swept angle / 4). Offset the centre perpendicular to the chord.
        const k = (1 / bulge - bulge) / 4;
        const cx = (x + tx) / 2 - (ty - y) * k;
        const cy = (y + ty) / 2 + (tx - x) * k;
        arc(draw, cx, cy, x - cx, y - cy, 1, 0, 4 * Math.atan(bulge));
    }
}

function spline(draw, { points, knots, weights, 70: flags, 71: degree }) {
    if (!Number.isInteger(degree) || degree < 1 || degree > 10 ||
        knots.length !== points.length + degree + 1) return;
    // De Boor evaluation in homogeneous coordinates handles rational splines too.
    for (let span = degree; span < points.length; span++) {
        const length = knots[span + 1] - knots[span];
        if (length <= 0) continue;
        for (let step = 0; step <= 16; step++) {
            const u = knots[span] + length * step / 16;
            const start = span - degree;
            const work = points.slice(start, span + 1).map(([x, y], i) => {
                const w = weights[start + i] ?? 1;
                return [x * w, y * w, w];
            });
            for (let r = 1; r <= degree; r++) {
                for (let i = degree; i >= r; i--) {
                    const left = knots[start + i];
                    const right = knots[span + i + 1 - r];
                    const t = (u - left) / (right - left);
                    for (let axis = 0; axis < 3; axis++) {
                        work[i][axis] += (1 - t) * (work[i - 1][axis] - work[i][axis]);
                    }
                }
            }
            const [x, y, w] = work[degree];
            const endpoint = (step === 0 && span === degree) || (step === 16 && span === points.length - 1);
            draw(x / w, y / w, !(flags & 3) && endpoint);
        }
    }
}

// Index the same segments as the preview. A box per run of 64 points lets
// pointer moves skip most of the drawing without a separate tree of objects.
function snapIndex(count, unit, centreX, centreY) {
    const chunk = 64;
    const xy = new Float64Array(count * 2);
    const flags = new Uint8Array(count);
    const boxes = new Float64Array(Math.ceil(count / chunk) * 4);
    const data = { chunk, xy, flags, boxes, count: 0, centreX: centreX * unit, centreY: centreY * unit };
    function add(x, y, vertex, start) {
        const i = data.count++;
        x *= unit;
        y *= unit;
        xy[2 * i] = x;
        xy[2 * i + 1] = y;
        flags[i] = (vertex ? 1 : 0) | (start ? 2 : 0);
        const b = Math.floor(i / chunk) * 4;
        if (i % chunk === 0) {
            // Include the previous endpoint if the segment crosses a chunk boundary.
            boxes[b] = boxes[b + 2] = start ? x : xy[2 * i - 2];
            boxes[b + 1] = boxes[b + 3] = start ? y : xy[2 * i - 1];
        }
        boxes[b] = Math.min(boxes[b], x);
        boxes[b + 1] = Math.min(boxes[b + 1], y);
        boxes[b + 2] = Math.max(boxes[b + 2], x);
        boxes[b + 3] = Math.max(boxes[b + 3], y);
    }
    return { data, add };
}

function parseDrawing(text) {
    const header = {};
    let count = 0;
    let left = Infinity, bottom = Infinity, right = -Infinity, top = -Infinity;
    const paths = [];
    function path(mirror = 1) {
        const points = [];
        paths.push(points);
        return (x, y, vertex = true) => {
            if (++count > maxPoints) throw new Error("Drawing too complex.");
            if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error("Invalid vertex.");
            x *= mirror;
            points.push(x, y, Number(vertex));
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.max(top, y);
            bottom = Math.min(bottom, y);
        };
    }

    for (const entity of entities(text, header)) {
        const { type, 10: x, 20: y, 11: dx, 21: dy, 40: radius } = entity;
        if (entity[210] || entity[220]) continue;
        const sign = entity[230] < 0 ? -1 : 1;
        if (type === "LINE") {
            const draw = path();
            draw(x, y);
            draw(dx, dy);
        } else if (type === "SPLINE") {
            spline(path(), entity);
        } else if (type === "LWPOLYLINE") {
            polyline(path(sign), entity);
        } else if (type === "HATCH") {
            for (const loop of entity.loops) polyline(path(sign), loop);
        } else if (type === "ELLIPSE") {
            const start = entity[41] ?? 0;
            const sweep = (entity[42] ?? tau) - start;
            arc(path(), x, y, dx, dy, radius * sign, start, sweep <= 0 ? sweep + tau : sweep);
        } else {
            const start = type === "ARC" ? entity[50] * Math.PI / 180 : 0;
            const sweep = type === "ARC" ? entity[51] * Math.PI / 180 - start : tau;
            arc(path(sign), x, y, radius, 0, 1, start, sweep <= 0 ? sweep + tau : sweep);
        }
    }
    const width = right - left, height = top - bottom;
    const extent = Math.max(width, height);
    if (!(extent > 0) || !Number.isFinite(extent)) throw new Error("No 2D geometry.");
    // Keep a single vector path centred close to zero, even for survey coordinates.
    const centreX = left + width / 2;
    const centreY = bottom + height / 2;
    const unit = metresPerUnit[header.units];
    const metre = unit ? 1 / unit : null;
    const index = unit && snapIndex(count, unit, centreX, centreY);
    const geometry = new Path2D();
    for (const points of paths) {
        if (points.length < 6) continue;
        for (let i = 0; i < points.length; i += 3) {
            const x = points[i], y = points[i + 1];
            if (i === 0) geometry.moveTo(x - centreX, centreY - y);
            else geometry.lineTo(x - centreX, centreY - y);
            index?.add(x, y, points[i + 2], i === 0);
        }
    }
    const padding = extent / 24;
    return { geometry, centreX, centreY, metre, snaps: index?.data,
        width: width + padding, height: height + padding };
}

function draw(drawing, view) {
    const { width, height, zoom, x, y, ratio } = view;
    const scale = Math.min(width / drawing.width, height / drawing.height) * zoom;
    const cx = width / 2 + x;
    const cy = height / 2 + y;
    const canvas = new OffscreenCanvas(Math.round(width * ratio), Math.round(height * ratio));
    const ctx = canvas.getContext("2d");
    ctx.scale(canvas.width / width, canvas.height / height);
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    // Preserve fine detail. A 20x close-up adds less than half a CSS pixel.
    ctx.lineWidth = (0.56 + 0.105 * Math.log2(zoom)) / scale;
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.strokeStyle = "#f4f4f4";
    ctx.stroke(drawing.geometry);

    const { metre, centreX, centreY } = drawing;
    const grid = metre && {
        cx, cy,
        step: metre * scale,
        x: cx - (centreX % metre) * scale,
        y: cy + (centreY % metre) * scale,
    };
    const image = canvas.transferToImageBitmap();
    const { snaps } = drawing;
    const transfer = [image];
    if (snaps) transfer.push(snaps.xy.buffer, snaps.flags.buffer, snaps.boxes.buffer);
    self.postMessage({ image, grid, zoom, snaps }, transfer);
    drawing.snaps = null;
}

async function load(url) {
    const response = await fetch(url, { mode: "same-origin", redirect: "error" });
    if (!response.ok || Number(response.headers.get("content-length")) > maxBytes) {
        throw new Error("DXF unavailable.");
    }
    const file = await response.blob();
    if (file.size > maxBytes) throw new Error("DXF too large.");
    const text = await file.text();
    if (text.startsWith("AutoCAD Binary DXF")) throw new Error("Binary DXF.");
    return parseDrawing(text);
}

let drawing;
self.onmessage = async ({ data }) => {
    try {
        if (data.url) drawing = await load(data.url);
        draw(drawing, data);
    } catch {
        self.postMessage(null);
    }
};
