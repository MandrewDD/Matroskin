import { clipped, collect, slice } from "./drawing.js?v=6ed21fe57cb3714b";
import { projectPoint } from "./drawing-frame.js?v=6ed21fe57cb3714b";
import { cleanDrawing } from "./drawing-clean.js?v=6ed21fe57cb3714b";
import { sectionSurface } from "./drawing-section.js?v=6ed21fe57cb3714b";
import { triangleIndex } from "./drawing-visibility.js?v=6ed21fe57cb3714b";

const unlimited = [-Infinity,Infinity,-Infinity,Infinity,-Infinity,Infinity];

// Clip before rotating a free view. Plane intersections stay in world
// coordinates so the section solver handles them just like the six presets.
function part(mesh, basis, planes) {
    const {indices,positions,normals} = mesh;
    const points = [], transformed = [], ids = [], directions = normals ? [] : null;
    function put(p) {
        const [x,y,z] = projectPoint(basis,p);
        transformed.push(x,y,z);
        if (normals) {
            const length = Math.hypot(p[3],p[4],p[5]) || 1;
            directions.push(p[3]/length,p[4]/length,p[5]/length);
        }
        points.push(p);
        return points.length-1;
    }
    for (let k=0;k<positions.length;k+=3) {
        const p = [positions[k],positions[k+1],positions[k+2]];
        if (normals) p.push(normals[k],normals[k+1],normals[k+2]);
        put(p);
    }
    if (!planes.length) return {positions:transformed,indices,normals:directions};
    const cuts = planes.map(()=>[]);
    for (let i=0;i<indices.length;i+=3) {
        const ia=indices[i], ib=indices[i+1], ic=indices[i+2];
        const a=points[ia], b=points[ib], c=points[ic];
        let face = [ia,ib,ic];
        for (let j=0;j<planes.length;j++) {
            const {axis,h,sign,u,v,front} = planes[j];
            if (front) {
                const edge = slice(a,b,c,axis,h);
                if (edge) cuts[j].push(edge.map(p=>[p[u],p[v]]));
            }
            if (!face.length) continue;
            const clipped = [];
            let p = points[face.at(-1)];
            let from = (p[axis]-h)*sign;
            for (const id of face) {
                const q = points[id], to = (q[axis]-h)*sign;
                if ((from<0 && to>0) || (from>0 && to<0)) {
                    const t=from/(from-to);
                    const hit=p.map((n,k)=>n+t*(q[k]-n));
                    hit[axis] = h;
                    clipped.push(put(hit));
                }
                if (to<=0) clipped.push(id);
                p=q; from=to;
            }
            face=clipped;
        }
        for (let j=2;j<face.length;j++) ids.push(face[0],face[j-1],face[j]);
    }
    for (let j=0;j<planes.length;j++) if (cuts[j].length) planes[j].groups.push(cuts[j]);
    return {positions:transformed,indices:ids,normals:directions};
}

export function projectOblique(meshes,basis,limits) {
    const box = limits.map((n,i)=>n??unlimited[i]);
    const planes = [];
    for (let i=0;i<6;i++) {
        if (limits[i]==null) continue;
        const axis=i>>1, sign=(i&1)?1:-1;
        const u=(axis+1)%3, v=(axis+2)%3;
        planes.push({axis,u,v,sign,h:limits[i],front:sign*basis[2][axis]>1e-7,groups:[]});
    }
    const triangles = triangleIndex(unlimited), edges = [], contours = [], rings = [];
    for (const mesh of meshes) collect(part(mesh,basis,planes),[1,2,3],unlimited,[],triangles,edges,[]);
    for (const {axis,u,v,h,groups} of planes) {
        if (!groups.length) continue;
        const bounds=[box[2*u],box[2*u+1],box[2*v],box[2*v+1],-Infinity,h];
        function toView(x,y) {
            const p=[0,0,0];
            p[u]=x; p[v]=y; p[axis]=h;
            return projectPoint(basis,p);
        }
        const segments=[];
        function line(x,y,r,s) {
            // Open shells can emit cut edges beyond the other clip planes.
            clipped(segments,bounds,[x,y,h],[r,s,h],"SECTION");
        }
        const cover = (a,b,c) => triangles.add(toView(...a),toView(...b),toView(...c),true);
        sectionSurface(groups,bounds,line,cover);
        const face = segments.map(({a,b,layer}) => ({layer,a:toView(...a),b:toView(...b)}));
        for (const edge of face) contours.push(edge);
        // Joining separate faces into a single graph creates T-junctions
        // at the edges of a cut box. Retain the loops of each face for fills.
        for (const ring of cleanDrawing(face)) if (ring.closed || ring.center) rings.push(ring);
    }
    return {drawing:cleanDrawing(contours.concat(triangles.resolve(edges))),rings};
}
