// All distances in this stage are model-space millimetres.
const weld = 0.015;
const layers = ["SECTION", "OUTLINE", "VISIBLE"];

// Group nearly coincident lines using direction and signed distance to the
// origin. The longest segment anchors each group so short fragments cannot
// gradually move a straight edge away from its original endpoints.
function groupLines(segments) {
    const input = [];
    let reach = 0;
    for (const { layer, a, b } of segments) {
        const rank = layers.indexOf(layer);
        const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (rank < 0 || !Number.isFinite(length) || length < 1e-8) continue;
        reach = Math.max(reach, Math.abs(a[0]) + Math.abs(a[1]));
        input.push({ rank, a, b, length });
    }
    input.sort((a, b) => b.length - a.length);
    const groups = [], bins = new Map();
    const slices = 4096, step = Math.PI / slices;
    const stride = reach * step + 2 * weld;
    for (const { rank, a, b, length } of input) {
        const dx = (b[0] - a[0]) / length, dy = (b[1] - a[1]) / length;
        const h = dx * a[1] - dy * a[0];
        const angle = Math.round(Math.atan2(dy, dx) / step);
        const offset = Math.round(h / stride);
        let line, best = weld;
        for (let i = angle - 1; i <= angle + 1; i++) {
            for (let j = offset - 1; j <= offset + 1; j++) {
                const bucket = bins.get(i + ":" + j);
                if (!bucket) continue;
                for (const candidate of bucket) {
                    const { x, y, d } = candidate;
                    if (Math.abs(dx * y - dy * x) > step) continue;
                    const error = Math.max(Math.abs(x*a[1] - y*a[0] - d), Math.abs(x*b[1] - y*b[0] - d));
                    if (error <= best) {
                        line = candidate;
                        best = error;
                    }
                }
            }
        }
        if (!line) {
            line = { x: dx, y: dy, d: h, events: [] };
            groups.push(line);
            // Register both directions, including the wrap at +/- pi.
            for (let k = -2; k <= 2; k++) {
                const theta = angle + k * slices;
                if (Math.abs(theta) > slices + 1) continue;
                const key = theta + ":" + (k % 2 ? -offset : offset);
                if (!bins.has(key)) bins.set(key, []);
                bins.get(key).push(line);
            }
        }
        const t = line.x*a[0] + line.y*a[1], u = line.x*b[0] + line.y*b[1];
        line.events.push([Math.min(t, u), rank, 1], [Math.max(t, u), rank, -1]);
    }
    return groups;
}

// A sweep selects one layer per covered interval, including partial overlaps.
function sweep({ x, y, d, events }, emit) {
    events.sort((a, b) => a[0] - b[0]);
    const coverage = [0, 0, 0];
    const point = t => [x*t - y*d, y*t + x*d];
    let last = -1, start = 0;
    for (let i = 0; i < events.length;) {
        const t = events[i][0];
        do {
            const [, rank, change] = events[i++];
            coverage[rank] += change;
        } while (i < events.length && events[i][0] <= t + weld);
        const active = coverage[0] ? 0 : coverage[1] ? 1 : coverage[2] ? 2 : -1;
        if (active === last) continue;
        // Preserve the outer extents when many sub-tolerance strips meet
        // at the last corner of a long wall.
        const end = active < 0 ? events[i - 1][0] : t;
        if (last >= 0 && end - start > weld) emit(last, point(start), point(end));
        start = t;
        last = active;
    }
}

function circle(points) {
    if (points.length < 16) return;
    // Least-squares centre in local coordinates avoids subtracting large
    // squared world coordinates. Check vertices AND entire intervening chords.
    let x = 0, y = 0;
    for (const [u, v] of points) { x += u; y += v; }
    x /= points.length;
    y /= points.length;
    let xx = 0, xy = 0, yy = 0, xr = 0, yr = 0;
    for (const [u, v] of points) {
        const a = u - x, b = v - y, r = (a*a + b*b) / 2;
        xx += a*a; xy += a*b; yy += b*b;
        xr += a*r; yr += b*r;
    }
    const det = xx*yy - xy*xy;
    if (det <= 1e-10) return;
    x += (yy*xr - xy*yr) / det;
    y += (xx*yr - xy*xr) / det;
    let r = 0;
    for (const [u, v] of points) r += Math.hypot(u-x, v-y);
    r /= points.length;
    let [a, b] = points.at(-1), turn = 0;
    for (const [u, v] of points) {
        if (Math.abs(Math.hypot(u-x, v-y) - r) > 0.01) return;
        const dx = u-a, dy = v-b, length2 = dx*dx + dy*dy;
        const t = Math.max(0, Math.min(1, ((x-a)*dx + (y-b)*dy) / length2));
        if (r - Math.hypot(a + t*dx - x, b + t*dy - y) > 0.1) return;
        const angle = Math.atan2((a-x)*(v-y) - (b-y)*(u-x), (a-x)*(u-x) + (b-y)*(v-y));
        if (turn * angle < 0 || Math.abs(angle) > 0.5) return;
        turn += angle;
        a = u; b = v;
    }
    if (Math.abs(Math.abs(turn) - 2*Math.PI) < 1e-6) return { center: [x, y], radius: r };
}

export function cleanDrawing(segments) {
    const cells = new Map(), nodes = [], edges = new Map(), lines = [];
    function node(p) {
        const ix = Math.floor(p[0] / weld), iy = Math.floor(p[1] / weld);
        let match, best = weld;
        for (let x = ix - 1; x <= ix + 1; x++) {
            for (let y = iy - 1; y <= iy + 1; y++) {
                const cell = cells.get(x + ":" + y);
                if (!cell) continue;
                for (const n of cell) {
                    const dist = Math.hypot(n.p[0] - p[0], n.p[1] - p[1]);
                    if (dist <= best) { best = dist; match = n; }
                }
            }
        }
        if (match) return match;
        const key = ix + ":" + iy, n = { id: nodes.length, p, rank: 3, edges: [] };
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(n);
        nodes.push(n);
        return n;
    }
    function collect(rank, a, b) {
        const u = node(a), v = node(b);
        if (u === v) return;
        u.rank = Math.min(rank, u.rank);
        v.rank = Math.min(rank, v.rank);
        lines.push({ rank, u, v });
    }
    function add(rank, u, v) {
        const key = Math.min(u.id, v.id) + ":" + Math.max(u.id, v.id);
        const prev = edges.get(key);
        if (prev) { prev.rank = Math.min(rank, prev.rank); return; }
        const edge = { rank, u, v };
        edges.set(key, edge);
        u.edges.push(edge);
        v.edges.push(edge);
    }
    for (const group of groupLines(segments)) sweep(group, collect);

    // A union of collinear intervals can erase the middle node of a T.
    // Reinsert touching endpoints from the same or a stronger layer. Search
    // the less populated axis interval to avoid checking every endpoint.
    const sorted = [0, 1].map(axis => nodes.slice().sort((a, b) => a.p[axis] - b.p[axis]));
    function lower(axis, value) {
        let lo = 0, hi = nodes.length;
        while (lo < hi) {
            const mid = (lo + hi) >>> 1;
            if (sorted[axis][mid].p[axis] < value) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
    for (const { rank, u, v } of lines) {
        const [x0, y0] = u.p, [x1, y1] = v.p;
        const ix = lower(0, Math.min(x0, x1) - weld), ex = lower(0, Math.max(x0, x1) + weld);
        const iy = lower(1, Math.min(y0, y1) - weld), ey = lower(1, Math.max(y0, y1) + weld);
        const axis = ex - ix < ey - iy ? 0 : 1;
        const dx = x1 - x0, dy = y1 - y0, length = Math.hypot(dx, dy);
        const hits = [];
        for (let i = axis ? iy : ix, end = axis ? ey : ex; i < end; i++) {
            const n = sorted[axis][i];
            if (n === u || n === v || n.rank > rank) continue;
            const x = n.p[0] - x0, y = n.p[1] - y0;
            if (Math.abs(dx*y - dy*x) > weld * length) continue;
            const t = (x*dx + y*dy) / length;
            if (t > weld && t < length - weld) hits.push({ t, n });
        }
        hits.sort((a, b) => a.t - b.t);
        let start = u;
        for (const { n } of hits) {
            add(rank, start, n);
            start = n;
        }
        add(rank, start, v);
    }

    // At a shallow angle, welding X and Y independently can leave two
    // ends just outside the radial weld tolerance. Only bridge mutually
    // unique dangling section ends within the diagonal of that tolerance.
    const loose = sorted[0].filter(n => n.rank === 0 && n.edges.filter(e => !e.rank).length === 1);
    const gap = Math.SQRT2 * weld;
    const pairs = new Map();
    const match = (a,b) => pairs.set(a,pairs.has(a) ? null : b);
    for (let i=0; i<loose.length; i++) {
        const a = loose[i];
        for (let j=i+1; j<loose.length && loose[j].p[0]-a.p[0] <= gap; j++) {
            const b = loose[j];
            if (Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1]) > gap) continue;
            match(a,b);
            match(b,a);
        }
    }
    for (const [a,b] of pairs) {
        if (b && a.id < b.id && pairs.get(b) === a) add(0,a,b);
    }

    const result = [];
    // At a junction, lower-priority lines may end on a section contour
    // without breaking the wall into separate editable fragments.
    function continuation(n, incoming) {
        let next;
        for (const e of n.edges) {
            if (e === incoming || e.rank > incoming.rank) continue;
            if (e.rank < incoming.rank || next) return;
            next = e;
        }
        return next;
    }
    function trace(start, edge) {
        const layer = layers[edge.rank], points = [start.p];
        let n = start;
        while (!edge.used) {
            edge.used = true;
            n = n === edge.u ? edge.v : edge.u;
            if (n === start) break;
            points.push(n.p);
            edge = continuation(n, edge);
            if (!edge) break;
        }
        const closed = n === start;
        const round = closed && circle(points);
        result.push(round ? { layer, ...round } : { layer, points, closed });
    }
    for (const n of nodes) {
        for (const e of n.edges) if (!e.used && !continuation(n, e)) trace(n, e);
    }
    for (const e of edges.values()) if (!e.used) trace(e.u, e);
    return result;
}
