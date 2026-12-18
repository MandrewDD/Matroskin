import { sectionFill } from "./drawing-dxf.js?v=37ee5cc07f211b0f";

// HATCH paths can use a full circle directly. For a partially clipped circle
// include the exact crop intersections and keep chord error below 0.001 mm.
function circlePath({center:[x,y],radius:r}, rect) {
    const n = Math.max(16, 4 * Math.ceil(Math.PI / (8 * Math.asin(Math.min(1, Math.sqrt(.0005/r))))));
    const points = [];
    for (let i=0; i<n; i++) {
        const a = i * 2 * Math.PI / n;
        points.push([x+r*Math.cos(a), y+r*Math.sin(a)]);
    }
    for (const u of rect.slice(0,2)) {
        const d = Math.sqrt(r*r-(u-x)**2);
        if (d>=0) points.push([u,y+d],[u,y-d]);
    }
    for (const v of rect.slice(2)) {
        const d = Math.sqrt(r*r-(v-y)**2);
        if (d>=0) points.push([x+d,v],[x-d,v]);
    }
    return points.sort(([a,b],[c,d]) => Math.atan2(b-y,a-x)-Math.atan2(d-y,c-x));
}

const same = (p,q) => Math.abs(p[0]-q[0])<1e-8 && Math.abs(p[1]-q[1])<1e-8;
const ring = points => ({layer:"SECTION",points,closed:true});

// Clip all rings in a shell together. The even/odd intervals between sorted
// crossings are exactly the missing hatch boundaries on the cutting line.
// This splits concave regions and opens holes onto the edge without bridges.
function halfPlane(rings, axis, sign, limit) {
    const kept = [], ends = [], cross = 1-axis;
    const inside = p => sign*(p[axis]-limit)>0;
    function intersection(a,b) {
        if (a[axis]===limit) return a;
        if (b[axis]===limit) return b;
        const t = (limit-a[axis])/(b[axis]-a[axis]);
        const v = a[cross]+t*(b[cross]-a[cross]);
        return axis ? [v,limit] : [limit,v];
    }
    function endpoint(path,i,j) {
        const a = path[i], b = path[j];
        return {path, reverse:i!==0, v:a[cross], slope:(b[cross]-a[cross])/Math.abs(b[axis]-limit)};
    }
    for (const entity of rings) {
        const p = entity.points;
        const start = p.findIndex(q=>!inside(q));
        if (start<0) {
            kept.push(entity);
            continue;
        }
        let path, a = p[start];
        for (let k=1; k<=p.length; k++) {
            const b = p[(start+k)%p.length];
            if (inside(b)) {
                if (!path) path = [intersection(a,b)];
                path.push(b);
            } else if (path) {
                path.push(intersection(a,b));
                const first = endpoint(path,0,1), last = endpoint(path,path.length-1,path.length-2);
                first.other = last;
                last.other = first;
                ends.push(first,last);
                path = null;
            }
            a = b;
        }
    }
    ends.sort((a,b)=>a.v-b.v || a.slope-b.slope);
    for (let i=0;i<ends.length;i++) ends[i].pair = ends[i^1];
    for (const start of ends) {
        if (start.used) continue;
        const points = [];
        let end = start;
        do {
            end.used = end.other.used = true;
            const path = end.reverse ? end.path.reverse() : end.path;
            for (const p of path) {
                if (!points.length || !same(p,points.at(-1))) points.push(p);
            }
            end = end.other.pair;
        } while (end!==start);
        if (points.length && same(points[0],points.at(-1))) points.pop();
        if (points.length>=3) kept.push(ring(points));
    }
    return kept;
}

// A hole touching the frame at a single vertex can leave a self-touching
// walk. Keep the two simple loops, starting the hole away from that vertex
// so the containment test does not sample the boundary.
function appendLoops(result, entity) {
    const stack = [], seen = new Map();
    for (const p of entity.points) {
        const key = p[0]+","+p[1];
        const i = seen.get(key);
        if (i===undefined) {
            seen.set(key,stack.length);
            stack.push(p);
        } else {
            const loop = stack.splice(i+1);
            for (const [x,y] of loop) seen.delete(x+","+y);
            if (loop.length>=2) result.push(ring([...loop,p]));
        }
    }
    if (stack.length>=3) result.push(stack.length===entity.points.length ? entity : ring(stack));
}

export function cropFills(entities, rect) {
    const [left,right,bottom,top] = rect;
    if (!(left<right && bottom<top)) return [];
    const result = [];
    for (const group of sectionFill(entities,"#000000")?.groups ?? []) {
        let paths = [];
        for (const e of group) {
            if (!e.center) {
                paths.push(e);
                continue;
            }
            const [x,y] = e.center, r = e.radius;
            if (x-r>=left && x+r<=right && y-r>=bottom && y+r<=top) result.push(e);
            else if (x+r>left && x-r<right && y+r>bottom && y-r<top) {
                paths.push(ring(circlePath(e,rect)));
            }
        }
        for (let i=0; i<4 && paths.length; i++) {
            paths = halfPlane(paths,i>>1,(i&1) ? -1 : 1,rect[i]);
        }
        for (const e of paths) appendLoops(result,e);
    }
    return result;
}
