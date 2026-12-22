import { sectionFill } from "./drawing-dxf.js?v=37ee5cc07f211b0f";
import { frameSize, regionOf } from "./drawing-frame.js?v=37ee5cc07f211b0f";

const inks = {
    VISIBLE: ["#62686b", .80],
    OUTLINE: ["#353a3d", 1.08],
    SECTION: ["#15191b", 1.85]
};

// Reuse paths at any zoom. Distances and snapping use the unscaled CAD
// coordinates directly, even on displays with fractional pixel ratios.
export function viewport(canvas, entities, fillColor, sectionColor, pose, format, rings, onMove) {
    const paths = {}, points = [], edges = [], circles = [];
    let left = Infinity, bottom = Infinity, right = -Infinity, top = -Infinity;
    function include(x,y) {
        left = Math.min(left,x); right = Math.max(right,x);
        bottom = Math.min(bottom,y); top = Math.max(top,y);
    }
    for (const entity of entities) {
        const path = paths[entity.layer] ??= new Path2D();
        if (entity.center) {
            const [x,y] = entity.center, r = entity.radius;
            path.moveTo(x+r,y);
            path.arc(x,y,r,0,Math.PI*2);
            include(x-r,y-r); include(x+r,y+r);
            circles.push(entity);
            points.push([x,y],[x-r,y],[x+r,y],[x,y-r],[x,y+r]);
            continue;
        }
        const list = entity.points;
        path.moveTo(...list[0]);
        for (let i=0; i<list.length; i++) {
            include(...list[i]);
            points.push(list[i]);
            if (i) {
                edges.push([list[i-1],list[i]]);
                path.lineTo(...list[i]);
            }
        }
        if (entity.closed) {
            path.closePath();
            edges.push([list.at(-1),list[0]]);
        }
    }

    // Use the same shells and holes as the exported solid hatches.
    const fills = (sectionFill(rings ?? entities,"#000000")?.groups ?? []).map(group => {
        const path = new Path2D();
        for (const {points,center,radius} of group) {
            if (center) {
                path.moveTo(center[0]+radius,center[1]);
                path.arc(...center,radius,0,Math.PI*2);
            } else {
                path.moveTo(...points[0]);
                for (let i=1;i<points.length;i++) path.lineTo(...points[i]);
            }
            path.closePath();
        }
        return path;
    });
    let x,y,scale,base,width,height,raf,notify,moved = false;
    const ctx = canvas.getContext("2d",{alpha:false});
    function render() {
        raf = null;
        const ratio = Math.min(window.devicePixelRatio || 1,3);
        const w = Math.round(width*ratio), h = Math.round(height*ratio);
        if (canvas.width!==w || canvas.height!==h) {
            canvas.width = w; canvas.height = h;
        }
        ctx.setTransform(1,0,0,1,0,0);
        ctx.fillStyle = "white";
        ctx.fillRect(0,0,w,h);
        ctx.setTransform(scale*ratio,0,0,-scale*ratio,x*ratio,y*ratio);
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (fillColor) {
            ctx.fillStyle = fillColor;
            for (const path of fills) ctx.fill(path,"evenodd");
        }
        for (const [layer,[color,weight]] of Object.entries(inks)) {
            if (!paths[layer]) continue;
            ctx.lineWidth = weight/scale;
            ctx.strokeStyle = layer === "SECTION" && sectionColor ? sectionColor : color;
            ctx.stroke(paths[layer]);
        }
        notify?.();
    }
    function invalidate() { raf ??= requestAnimationFrame(render); }
    const size = () => frameSize(width,height,...format);
    const state = () => ({x,y,scale,width,height,moved});
    function resize() {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        if (width && height) {
            const factor = frameSize(w,h,...format)[1]/size()[1];
            x = w/2+(x-width/2)*factor;
            y = h/2+(y-height/2)*factor;
            scale *= factor;
        }
        width = w;
        height = h;
        const [fw,fh] = size();
        base = .92*Math.min(fw/Math.max(1,right-left),fh/Math.max(1,top-bottom));
        invalidate();
    }
    function fit() {
        moved = true;
        scale = base;
        x = (width-scale*(left+right))/2;
        y = (height+scale*(top+bottom))/2;
        onMove();
        invalidate();
    }
    function zoom(factor,u,v) {
        moved = true;
        const next = Math.max(Math.min(.1*base,scale),Math.min(Math.max(800*base,scale),scale*factor));
        x = u - (u-x)*next/scale;
        y = v - (v-y)*next/scale;
        scale = next;
        onMove();
        invalidate();
    }
    canvas.onwheel = e => {
        e.preventDefault();
        const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? height : 1;
        const d = Math.max(-350, Math.min(350, e.deltaY*unit));
        zoom(Math.exp(-d*.0017),e.offsetX,e.offsetY);
    };
    canvas.oncontextmenu = e => e.preventDefault();
    canvas.ondblclick = () => {
        if (!notify) fit();
    };
    const pointers = new Map();
    canvas.onpointerdown = e => {
        e.preventDefault();
        canvas.focus({preventScroll:true});
        canvas.setPointerCapture(e.pointerId);
        pointers.set(e.pointerId,[e.offsetX,e.offsetY]);
    };
    canvas.onpointermove = e => {
        const p = pointers.get(e.pointerId);
        if (!p) return;
        const u = e.offsetX, v = e.offsetY;
        moved = true;
        if (pointers.size===2) {
            const other = [...pointers.values()].find(q=>q!==p);
            const d = Math.hypot(p[0]-other[0],p[1]-other[1]);
            if (d>1) zoom(Math.hypot(u-other[0],v-other[1])/d,other[0],other[1]);
        } else {
            x += u-p[0]; y += v-p[1];
            onMove();
            invalidate();
        }
        pointers.set(e.pointerId,[u,v]);
    };
    canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture =
        e => pointers.delete(e.pointerId);
    canvas.onkeydown = e => {
        if (e.key==="0" || e.key==="Home") fit();
        else if (e.key==="+" || e.key==="=") zoom(1.25,width/2,height/2);
        else if (e.key==="-") zoom(.8,width/2,height/2);
        else return;
        e.preventDefault();
    };

    function pick(clientX,clientY,px) {
        const rect = canvas.getBoundingClientRect();
        const u = (clientX-rect.left-x)/scale;
        const v = (y-clientY+rect.top)/scale;
        const limit = px/scale;
        let best = limit*limit, hit = null;
        function consider(a,b,kind) {
            const d = (a-u)**2 + (b-v)**2;
            if (d < best) {
                best = d;
                hit = {kind,point:[a/1000,b/1000]};
            }
        }
        for (const [a,b] of points) consider(a,b,"vertex");
        if (hit) return hit;
        for (const [[a,b],[c,d]] of edges) {
            if (u+limit < Math.min(a,c) || u-limit > Math.max(a,c) ||
                v+limit < Math.min(b,d) || v-limit > Math.max(b,d)) continue;
            const dx=c-a, dy=d-b;
            const t = Math.max(0, Math.min(1, ((u-a)*dx+(v-b)*dy)/(dx*dx+dy*dy)));
            consider(a+t*dx,b+t*dy,"edge");
        }
        for (const {center:[a,b],radius} of circles) {
            const angle = Math.atan2(v-b,u-a);
            consider(a+radius*Math.cos(angle),b+radius*Math.sin(angle),"edge");
        }
        return hit || {kind:"plane",point:[u/1000,v/1000]};
    }

    const observer = new ResizeObserver(() => {
        if (canvas.clientWidth!==width || canvas.clientHeight!==height) resize();
    });
    observer.observe(canvas);
    ({x,y,scale,width,height,moved=false}=pose);
    resize();
    return {
        fit,
        pose: state,
        region: () => regionOf(state(),size()),
        setColors(color, ink) {
            fillColor = color;
            sectionColor = ink;
            invalidate();
        },
        ruler: () => ({
            project: ([a,b]) => ({x:x+1000*scale*a,y:y-1000*scale*b}),
            pick,
            onViewChange(handler) {
                notify = handler;
                return () => { notify = null; };
            }
        }),
        destroy() {
            observer.disconnect();
            cancelAnimationFrame(raf);
        },
    };
}
