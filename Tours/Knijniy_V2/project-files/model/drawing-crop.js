// Clip strokes in drawing millimetres. The crop boundary itself is never
// part of an outline, even where an associated hatch must close on it.
const inside = ([x, y], r) => x >= r[0] && x <= r[1] && y >= r[2] && y <= r[3];
const bounded = (x, y, r) => [
    Math.max(r[0], Math.min(r[1], x)),
    Math.max(r[2], Math.min(r[3], y)),
];

function clipPath(entity, rect, output) {
    const { points, closed, layer } = entity;
    const count = points.length;
    if (count < 2) return;
    const outside = points.findIndex(p => !inside(p, rect));
    if (outside === -1) {
        output.push(entity);
        return;
    }
    // Start partial rings outside the crop so an uninterrupted stroke
    // through the original first vertex remains a single open polyline.
    const start = closed ? outside : 0;
    let path;
    for (let i = 0; i < (closed ? count : count - 1); i++) {
        const a = points[(start + i) % count], b = points[(start + i + 1) % count];
        let enter = 0, leave = 1;
        for (let axis = 0; axis < 2; axis++) {
            const delta = b[axis] - a[axis];
            const lo = rect[2 * axis] - a[axis], hi = rect[2 * axis + 1] - a[axis];
            if (delta === 0) {
                if (lo > 0 || hi < 0) leave = 0;
            } else {
                enter = Math.max(enter, (delta > 0 ? lo : hi) / delta);
                leave = Math.min(leave, (delta > 0 ? hi : lo) / delta);
            }
        }
        if (enter >= leave) continue;
        const at = t => bounded(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), rect);
        const first = enter === 0 ? a : at(enter), last = leave === 1 ? b : at(leave);
        if (Math.hypot(last[0] - first[0], last[1] - first[1]) < 1e-8) continue;
        if (!path || enter > 0 || path.at(-1) !== first) {
            path = [first];
            output.push({ layer, points: path, closed: false });
        }
        path.push(last);
        if (leave < 1) path = null;
    }
}

function clipCircle(entity, rect, output) {
    const { center: [x, y], radius: r, layer } = entity;
    if (x + r <= rect[0] || x - r >= rect[1] || y + r <= rect[2] || y - r >= rect[3]) return;
    if (x - r >= rect[0] && x + r <= rect[1] && y - r >= rect[2] && y + r <= rect[3]) {
        output.push(entity);
        return;
    }
    // Intersect the actual circle with the four supporting lines first,
    // preserving exact endpoints even for very short visible arcs.
    const tau = 2 * Math.PI, angles = [];
    for (let k = 0; k < 4; k++) {
        const d = (rect[k] - (k < 2 ? x : y)) / r;
        if (Math.abs(d) >= 1) continue;
        const angle = Math.acos(d), base = k < 2 ? 0 : Math.PI / 2;
        angles.push((base + angle) % tau, (base - angle + tau) % tau);
    }
    angles.sort((a, b) => a - b);
    // Sagitta = 2r sin²(step/4), at most 0.01 mm per chord.
    const step = Math.min(Math.PI / 2, 4 * Math.asin(Math.sqrt(Math.min(1, .005 / r))));
    for (let i = 0; i < angles.length; i++) {
        const start = angles[i], end = angles[i + 1] ?? angles[0] + tau;
        const span = end - start, mid = (start + end) / 2;
        if (span * r < 1e-8 || !inside([x + r * Math.cos(mid), y + r * Math.sin(mid)], rect)) continue;
        // A single chord for a shallow cap would trace the crop edge.
        const n = Math.max(2, Math.ceil(span / step)), points = [];
        for (let j = 0; j <= n; j++) {
            const a = start + span * j / n;
            points.push(bounded(x + r * Math.cos(a), y + r * Math.sin(a), rect));
        }
        output.push({ layer, points, closed: false });
    }
}

export function cropLines(entities, rect) {
    const output = [];
    if (!(rect[0] < rect[1] && rect[2] < rect[3])) return output;
    for (const entity of entities) {
        if (entity.center) clipCircle(entity, rect, output);
        else clipPath(entity, rect, output);
    }
    return output;
}
