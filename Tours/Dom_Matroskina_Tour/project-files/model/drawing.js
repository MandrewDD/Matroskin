import { sectionSurface } from "./drawing-section.js?v=6ed21fe57cb3714b";
import { triangleIndex } from "./drawing-visibility.js?v=6ed21fe57cb3714b";
import { cleanDrawing } from "./drawing-clean.js?v=6ed21fe57cb3714b";
import { axes as frames } from "./drawing-frame.js?v=6ed21fe57cb3714b";

function lerp(a,b,t) {
    return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
}

export function clipped(lines, box, a, b, layer) {
    let low = 0, high = 1;
    for (let k=0; k<3; k++) {
        const d = b[k]-a[k], from = box[2*k], to = box[2*k+1];
        if (!d) {
            if (a[k] < from-1e-7 || a[k] > to+1e-7) return;
        } else {
            const m = (from-a[k])/d, n = (to-a[k])/d;
            low = Math.max(low,Math.min(m,n));
            high = Math.min(high,Math.max(m,n));
            if (low >= high) return;
        }
    }
    if (Math.hypot(a[0]-b[0],a[1]-b[1])*(high-low) < 1e-8) return;
    lines.push({layer,a:low===0 ? a : lerp(a,b,low),b:high===1 ? b : lerp(a,b,high)});
}

export function slice(a,b,c,k,h) {
    // The odd vertex comes first, without changing winding.
    const A = a[k]>h, B = b[k]>h, C = c[k]>h;
    if (A===B && A===C) return null;
    if (A===B) [a,b,c]=[c,a,b];
    else if (A===C) [a,b,c]=[b,c,a];
    const p = lerp(a,b,(h-a[k])/(b[k]-a[k]));
    const q = lerp(a,c,(h-a[k])/(c[k]-a[k]));
    p[k] = q[k] = h;
    return a[k]>h ? [p,q] : [q,p];
}

function normal(a,b,c) {
    const x = b[0]-a[0], y = b[1]-a[1], z = b[2]-a[2];
    const u = c[0]-a[0], v = c[1]-a[1], w = c[2]-a[2];
    const i = y*w-z*v, j = z*u-x*w, k = x*v-y*u;
    const size = Math.hypot(i,j,k);
    if (size < 1e-9) return null;
    return [i/size,j/size,k/size];
}

export function collect(mesh, frame, box, planes, triangles, lines, cut) {
    const {positions,indices,normals} = mesh;
    const vertices = [], byPosition = new Map(), id = new Uint32Array(positions.length/3);
    const axes = frame.map(n => Math.abs(n)-1), signs = frame.map(Math.sign);
    for (let k=0; k<positions.length; k+=3) {
        const x = positions[k+axes[0]]*signs[0], y = positions[k+axes[1]]*signs[1];
        const z = positions[k+axes[2]]*signs[2];
        // Join copies along hard edges and UV seams for adjacency only.
        const key = Math.round(x*1000)+","+Math.round(y*1000)+","+Math.round(z*1000);
        let index = byPosition.get(key);
        if (index === undefined) {
            index = vertices.length;
            vertices.push([x,y,z]);
            byPosition.set(key,index);
        }
        id[k/3] = index;
    }

    const edges = new Map();
    function sameNormal(u,v) {
        return normals && (u===v || normals[3*u]*normals[3*v]+normals[3*u+1]*normals[3*v+1]+
            normals[3*u+2]*normals[3*v+2] > .99999);
    }
    function visit(i,j,n) {
        if (id[i]>id[j]) [i,j] = [j,i];
        const key = id[i]*vertices.length+id[j];
        const e = edges.get(key);
        if (!e) {
            edges.set(key,{i,j,n,shared:false,outline:false,crease:false});
            return;
        }
        e.shared = true;
        const dot = e.n[0]*n[0]+e.n[1]*n[1]+e.n[2]*n[2];
        if (Math.abs(dot) > .9999995) return;
        const side = z => Math.abs(z)<1e-5 ? 0 : Math.sign(z);
        if (side(e.n[2]) !== side(n[2])) e.outline = true;
        // Keep a deliberate angular break, but discard tessellation across
        // smooth normals, including low-sided curved objects.
        else if (dot < .8660254 && !(sameNormal(e.i,i) && sameNormal(e.j,j))) e.crease = true;
    }

    for (let k=0; k<indices.length; k+=3) {
        const i = indices[k], j = indices[k+1], l = indices[k+2];
        const a = vertices[id[i]], b = vertices[id[j]], c = vertices[id[l]];
        if (Math.min(a[2],b[2],c[2])>box[5] || Math.max(a[2],b[2],c[2])<box[4]) continue;
        const n = normal(a,b,c);
        if (!n) continue;
        if (Math.abs(n[2]) > 1e-7) triangles.add(a,b,c);
        visit(i,j,n); visit(j,l,n); visit(l,i,n);
        for (const plane of planes) {
            const pair = slice(a,b,c,plane>>1,box[plane]);
            if (!pair) continue;
            if (plane===5) cut.push(pair);
            else clipped(lines,box,pair[0],pair[1],"OUTLINE");
        }
    }
    for (const e of edges.values()) {
        if (!e.shared || e.outline || e.crease) {
            clipped(lines,box,vertices[id[e.i]],vertices[id[e.j]],e.shared && !e.outline ? "VISIBLE":"OUTLINE");
        }
    }
}

export function projectDrawing(meshes, view, limits, progress = () => {}) {
    const frame = frames[view];
    if (!frame) throw new Error("Выберите ортографический вид модели.");
    const box = frame.flatMap(axis => {
        const k = 2*(Math.abs(axis)-1);
        const lo = limits[k] ?? -Infinity, hi = limits[k+1] ?? Infinity;
        return axis>0 ? [lo,hi] : [-hi,-lo];
    });
    const planes = [0,1,2,3,4,5].filter(i => Number.isFinite(box[i]));
    const lines = [], cuts = [], triangles = triangleIndex(box);
    for (const mesh of meshes) {
        const cut = [];
        collect(mesh, frame, box, planes, triangles, lines, cut);
        if (cut.length) cuts.push(cut);
    }
    const section = [];
    if (cuts.length) {
        const line = (x,y,u,v) => clipped(section,box,[x,y,box[5]],[u,v,box[5]],"SECTION");
        sectionSurface(cuts,box,line,triangles.add);
    }
    progress("visibility",lines.length,section.length);
    const visible = triangles.resolve(lines);
    progress("clean",visible.length);
    return cleanDrawing(section.concat(visible));
}
