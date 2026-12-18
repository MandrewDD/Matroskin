import { projectDrawing } from "./drawing.js?v=6ed21fe57cb3714b";
import { projectOblique } from "./drawing-oblique.js?v=6ed21fe57cb3714b";
import { cropLines } from "./drawing-crop.js?v=6ed21fe57cb3714b";
import { cropFills } from "./drawing-fill-crop.js?v=6ed21fe57cb3714b";

// The GLB is static. Retain the transferred buffers across all six views
// and only receive new bounds when a section slider moves.
let meshes, drawing, current, rings;
self.onmessage = async ({data}) => {
    const {type,key,color,sectionColor} = data;
    try {
        if (type === "project") {
            if (data.meshes) meshes = data.meshes;
            current = null;
            if (typeof data.view === "string") {
                drawing = projectDrawing(meshes,data.view,data.limits);
                rings = null;
            } else {
                ({drawing,rings} = projectOblique(meshes,data.view,data.limits));
            }
            current = key;
            self.postMessage({type:"ready",key,drawing,rings});
            return;
        }
        if (key !== current || !drawing?.length) throw new Error("Срез изменился.");
        const rect = data.rect;
        const snapshot = cropLines(drawing,rect);
        const fills = color ? cropFills(rings ?? drawing,rect) : [];
        if (!snapshot.length && !fills.length) {
            self.postMessage({type:"empty",key});
            return;
        }
        const region = {rect,fills};
        let bytes;
        if (type === "dwg") {
            const {writeDWG} = await import("./dwg.js?v=6ed21fe57cb3714b");
            bytes = await writeDWG(snapshot,color,sectionColor,region);
        } else if (type === "dxf") {
            const {writeDXF} = await import("./drawing-dxf.js?v=6ed21fe57cb3714b");
            bytes = new TextEncoder().encode(writeDXF(snapshot,color,sectionColor,region));
        } else if (type === "pdf" || type === "svg") {
            const {writePDF,writeSVG} = await import("./drawing-vector.js?v=6ed21fe57cb3714b");
            const encode = type === "pdf" ? writePDF : writeSVG;
            bytes = encode(snapshot,color,sectionColor,region);
        } else {
            throw new Error("Неизвестный формат чертежа.");
        }
        self.postMessage({type,key,bytes},[bytes.buffer]);
    } catch (error) {
        self.postMessage({type:"error",key,operation:type,message:error.message});
    }
};
