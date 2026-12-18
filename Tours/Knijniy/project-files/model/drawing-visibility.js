// Vector hidden-line removal. For every candidate compute intervals hidden
// inside projected triangles AND behind their plane, independent of pixels.
const depthEpsilon = .002; // millimetres
const lengthEpsilon = .005;
const cross = (x,y,u,v) => x*v-y*u;

function partition(items, depth = 0) {
    if (!items.length) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, z = -Infinity;
    // Large, thin triangles skew spatial bounds far outside the cluster
    // of triangle centres. Split by the widest range of projected box
    // centres or front depths. The centre sums u and v are doubled.
    let u0 = Infinity, v0 = Infinity, u1 = -Infinity, v1 = -Infinity, z0 = Infinity;
    for (const t of items) {
        const u = t.x0 + t.x1, v = t.y0 + t.y1;
        u0 = Math.min(u0,u); v0 = Math.min(v0,v);
        u1 = Math.max(u1,u); v1 = Math.max(v1,v);
        x0 = Math.min(x0,t.x0); y0 = Math.min(y0,t.y0);
        x1 = Math.max(x1,t.x1); y1 = Math.max(y1,t.y1);
        z = Math.max(z,t.z); z0 = Math.min(z0,t.z);
    }
    const node = {x0,y0,x1,y1,z,items,first:null,second:null};
    if (items.length <= 8 || depth >= 28) return node;
    const horizontal = u1-u0 >= v1-v0;
    const useDepth = 2 * (z-z0) > Math.max(u1-u0, v1-v0);
    const mid = (useDepth ? z+z0 : horizontal ? u1+u0 : v1+v0) / 2;
    const first = [], second = [];
    for (const item of items) {
        const pos = useDepth ? item.z : horizontal ? item.x0+item.x1 : item.y0+item.y1;
        (pos < mid ? first : second).push(item);
    }
    if (!first.length || !second.length) return node;
    node.items = null;
    node.first = partition(first,depth+1);
    node.second = partition(second,depth+1);
    if (node.first.z < node.second.z) [node.first, node.second] = [node.second, node.first];
    return node;
}

export function triangleIndex(box) {
    const triangles = [];
    function add(a,b,c,cap=false) {
        const x0 = Math.min(a[0],b[0],c[0]), x1 = Math.max(a[0],b[0],c[0]);
        const y0 = Math.min(a[1],b[1],c[1]), y1 = Math.max(a[1],b[1],c[1]);
        if (x1 < box[0] || x0 > box[1] || y1 < box[2] || y0 > box[3]) return;
        const u = b[0]-a[0], v = b[1]-a[1], s = c[0]-a[0], t = c[1]-a[1];
        const area = cross(u,v,s,t);
        if (Math.abs(area) < 1e-9) return;
        const dz1 = b[2]-a[2], dz2 = c[2]-a[2];
        const dx = (t*dz1 - v*dz2)/area;
        const dy = (u*dz2 - s*dz1)/area;
        // CCW makes the three half-space tests independent of face winding.
        const points = area < 0 ? [a,c,b] : [a,b,c];
        const z = Math.min(box[5],Math.max(a[2],b[2],c[2])) + (cap ? 2*depthEpsilon : 0);
        triangles.push({x0,x1,y0,y1,z,points,dx,dy,cap});
    }

    function resolve(lines) {
        const tree = partition(triangles);
        const result = [];
        const hidden = [];
        let x0, y0, x1, y1, minZ, a, b, all, low, high, left, right;
        function restrict(start, end) {
            if (start < 0) {
                if (end < 0) return false;
                low = Math.max(low,start/(start-end));
            } else if (end < 0) high = Math.min(high,start/(start-end));
            return low < high;
        }
        function misses(n) {
            return n.z <= minZ || n.x1 < x0 || n.y1 < y0 || n.x0 > x1 || n.y0 > y1;
        }
        function test(t) {
            const p = t.points, o = p[0];
            low = 0; high = 1;
            for (let i=0; i<3; i++) {
                const f = p[i], g = p[(i+1)%3];
                const u = g[0]-f[0], v = g[1]-f[1];
                const m = cross(u,v,a[0]-f[0],a[1]-f[1]);
                const n = cross(u,v,b[0]-f[0],b[1]-f[1]);
                if (!restrict(m+1e-8,n+1e-8)) return;
            }
            const za = o[2]+t.dx*(a[0]-o[0])+t.dy*(a[1]-o[1]);
            const zb = o[2]+t.dx*(b[0]-o[0])+t.dy*(b[1]-o[1]);
            // Merged sections supply their own outlines. They hide even
            // coplanar edges introduced when clipping adjacent solids.
            const bias = t.cap ? -depthEpsilon : depthEpsilon;
            if (!restrict(za-a[2]-bias,zb-b[2]-bias)) return;
            // Parts above the section plane were removed. The far plane is
            // implied by the depth test since both endpoints lie in the box.
            if (!restrict(box[5]-za+1e-7,box[5]-zb+1e-7)) return;
            // Adjacent occluders often hide a line together. Stop only
            // when the proven prefix and suffix cover the whole segment.
            if (low <= left) left = Math.max(left, high);
            if (high >= right) right = Math.min(right, low);
            if (left >= right) all = true;
            else hidden.push([low,high]);
        }
        function visit(node) {
            if (all || !node || misses(node)) return;
            if (node.items) {
                for (const t of node.items) {
                    if (!misses(t)) test(t);
                    if (all) break;
                }
            } else {
                visit(node.first);
                visit(node.second);
            }
        }
        function point(f) {
            return [a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])];
        }
        for (const line of lines) {
            ({a,b} = line);
            x0 = Math.min(a[0],b[0]); x1 = Math.max(a[0],b[0]);
            y0 = Math.min(a[1],b[1]); y1 = Math.max(a[1],b[1]);
            minZ = Math.min(a[2],b[2])+depthEpsilon;
            all = false; left = 0; right = 1;
            hidden.length = 0;
            visit(tree);
            if (all) continue;
            const size = Math.hypot(x1-x0,y1-y0);
            let f = 0;
            hidden.sort((p,q) => p[0]-q[0]);
            for (const [start,end] of hidden) {
                if ((start-f)*size > lengthEpsilon) result.push({layer:line.layer,a:point(f),b:point(start)});
                f = Math.max(f,end);
            }
            if ((1-f)*size > lengthEpsilon) result.push({layer:line.layer,a:point(f),b:point(1)});
        }
        return result;
    }
    return {add,resolve};
}
