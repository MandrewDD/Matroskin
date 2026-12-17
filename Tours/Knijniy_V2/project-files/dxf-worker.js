// ASCII DXF preview of planar model-space entities. Only numeric geometry is read.
// Group codes follow Autodesk's DXF Reference (ENTITIES, Boundary Path Data).
const supported = new Set(["LINE", "LWPOLYLINE", "ARC", "CIRCLE", "ELLIPSE", "SPLINE", "HATCH"]);
const tau = 2 * Math.PI;
const maxBytes = 100 * 1024 * 1024;
const maxPoints = 1_000_000;

function* entities(text) {
    // Read one pair at a time. OLE and other binary payloads can dominate the file.
    let pos = 0;
    function line() {
        const end = text.indexOf("\n", pos);
        const value = text.slice(pos, end < 0 ? text.length : end).trim();
        pos = end < 0 ? text.length : end + 1;
        return value;
    }

    let section, object, loop;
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
    for (let i = 0; i <= steps; i++) {
        const angle = start + sweep * i / steps;
        const u = Math.cos(angle);
        const v = Math.sin(angle) * ratio;
        draw(x + dx * u - dy * v, y + dy * u + dx * v);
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

function spline(draw, { points, knots, weights, 71: degree }) {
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
            draw(x / w, y / w);
        }
    }
}

function render(text) {
    let count = 0;
    let left = Infinity, bottom = Infinity, right = -Infinity, top = -Infinity;
    const paths = [];
    function path(mirror = 1) {
        const points = [];
        paths.push(points);
        return (x, y) => {
            if (++count > maxPoints) throw new Error("Drawing too complex.");
            if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error("Invalid vertex.");
            x *= mirror;
            points.push(x, y);
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.max(top, y);
            bottom = Math.min(bottom, y);
        };
    }

    for (const entity of entities(text)) {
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
    const scale = 3840 / extent;
    const canvas = new OffscreenCanvas(Math.ceil(width * scale) + 160, Math.ceil(height * scale) + 160);
    const ctx = canvas.getContext("2d");
    ctx.lineWidth = 3.6;
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.strokeStyle = "#f4f4f4";
    for (const points of paths) {
        if (points.length < 4) continue;
        ctx.beginPath();
        ctx.moveTo(80 + (points[0] - left) * scale, 80 + (top - points[1]) * scale);
        for (let i = 2; i < points.length; i += 2) {
            ctx.lineTo(80 + (points[i] - left) * scale, 80 + (top - points[i + 1]) * scale);
        }
        ctx.stroke();
    }
    return canvas.transferToImageBitmap();
}

self.onmessage = async ({ data: url }) => {
    try {
        const response = await fetch(url, { mode: "same-origin", redirect: "error" });
        if (!response.ok || Number(response.headers.get("content-length")) > maxBytes) {
            throw new Error("DXF unavailable.");
        }
        const file = await response.blob();
        if (file.size > maxBytes) throw new Error("DXF too large.");
        const text = await file.text();
        if (text.startsWith("AutoCAD Binary DXF")) throw new Error("Binary DXF.");
        const image = render(text);
        self.postMessage(image, [image]);
    } catch {
        self.postMessage(null);
    }
};
