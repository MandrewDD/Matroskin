// Merge the cut solids across all meshes. Sweep in drawing coordinates,
// retaining openings by winding number within each mesh. The trapezoids
// serve only as occluders. Only the boundary goes into the drawing.
const round = v => Math.round(v * 1000) / 1000;
const at = (e, y) => e.x + (y - e.low) * e.slope;

function horizontal(old, next, y, line) {
    // At a step, only the symmetric difference is a horizontal boundary.
    const xs = old.concat(next).sort((a,b) => a - b);
    for (let i = 0; i < xs.length; i += 2) {
        if (xs[i+1] - xs[i] > .002) line(xs[i], y, xs[i+1], y);
    }
}

export function sectionSurface(groups, box, line, cover) {
    const [left, right, bottom, top, , depth] = box;
    const edges = [], events = new Set();
    // Float32 coordinates from separate meshes can differ by a few microns.
    // Align shared levels before sweeping to avoid thin slits between walls.
    const levels = new Map();
    const raw = groups.flatMap(paths => paths.flatMap(([a,b]) => [a[1],b[1]]));
    let level = -Infinity;
    for (const y of raw.sort((a,b) => a-b)) {
        if (y-level > .005) level = round(y);
        levels.set(y,level);
    }
    for (let id = 0; id < groups.length; id++) {
        const paths = groups[id];
        const local = [];
        const balance = new Map();
        for (const [a,b] of paths) {
            const x0 = round(a[0]), y0 = levels.get(a[1]), x1 = round(b[0]), y1 = levels.get(b[1]);
            if (y0 === y1) continue;
            const sign = y1 > y0 ? 1 : -1;
            const low = Math.min(y0,y1), high = Math.max(y0,y1);
            const slope = (x1 - x0) / (y1 - y0);
            local.push({id, x:sign > 0 ? x0 : x1, low, high, slope, sign, mid:0});
            balance.set(y0, (balance.get(y0) || 0) + 1);
            balance.set(y1, (balance.get(y1) || 0) - 1);
        }
        // Open shells have no well-defined interior. Preserve their cut lines.
        if ([...balance.values()].some(n => n !== 0)) {
            for (const [a,b] of paths) line(a[0], a[1], b[0], b[1]);
            continue;
        }
        for (const e of local) {
            if (e.low >= top || e.high <= bottom) continue;
            events.add(Math.max(bottom, e.low));
            events.add(Math.min(top, e.high));
            if (e.slope) for (const x of [left,right]) {
                const y = e.low + (x - e.x) / e.slope;
                if (y > e.low && y < e.high && y > bottom && y < top) events.add(y);
            }
            edges.push(e);
        }
    }
    const ys = [...events].sort((a,b) => a-b);
    edges.sort((a,b) => a.low - b.low);
    const active = [], winding = new Int32Array(groups.length);
    let cursor = 0, previous = [];
    const clamp = x => Math.max(left, Math.min(right, x));
    for (let i = 1; i < ys.length; i++) {
        let y = ys[i-1];
        const end = ys[i];
        let n = 0;
        for (const e of active) if (e.high > y) active[n++] = e;
        active.length = n;
        while (edges[cursor]?.low <= y) {
            if (edges[cursor].high > y) active.push(edges[cursor]);
            cursor++;
        }
        // Split a band wherever overlapping solids exchange order.
        while (y < end) {
            let stop = end;
            for (const e of active) e.mid = at(e, y + Math.min(.000001, (end-y)/2));
            active.sort((a,b) => a.mid - b.mid || a.slope - b.slope);
            for (let j = 1; j < active.length; j++) {
                const a = active[j-1], b = active[j];
                if (a.slope <= b.slope) continue;
                const hit = y + (at(b,y) - at(a,y)) / (a.slope - b.slope);
                if (hit > y + .000001 && hit < stop - .000001) stop = hit;
            }
            const below = [], above = [];
            let filled = 0, start;
            winding.fill(0);
            for (const e of active) {
                if (!filled) start = e;
                if (!winding[e.id]) filled++;
                winding[e.id] += e.sign;
                if (winding[e.id]) continue;
                if (--filled) continue;
                const l0 = clamp(at(start,y)), r0 = clamp(at(e,y));
                const l1 = clamp(at(start,stop)), r1 = clamp(at(e,stop));
                if (Math.max(r0-l0, r1-l1) < .001) continue;
                if (below.length && l0-below.at(-1) < .015 && l1-above.at(-1) < .015) {
                    below[below.length-1] = r0;
                    above[above.length-1] = r1;
                } else {
                    below.push(l0,r0);
                    above.push(l1,r1);
                }
            }
            for (let j = 0; j < below.length; j += 2) {
                const l0 = below[j], r0 = below[j+1], l1 = above[j], r1 = above[j+1];
                line(l0,y,l1,stop);
                line(r0,y,r1,stop);
                const a = [l0,y,depth], b = [r0,y,depth];
                const c = [r1,stop,depth], d = [l1,stop,depth];
                cover(a,b,c);
                cover(a,c,d);
            }
            horizontal(previous,below,y,line);
            previous = above;
            y = stop;
        }
    }
    if (ys.length) horizontal(previous,[],ys.at(-1),line);
}
