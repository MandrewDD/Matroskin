import { DrawingBounds, sectionFill, sectionRGB } from "./drawing-dxf.js?v=37ee5cc07f211b0f";

const encoder = new TextEncoder();

// PDF real numbers cannot use exponential notation. Keep all coordinates
// local to the selected frame, including for large survey coordinates.
function decimal(value) {
    if (!Number.isFinite(value) || Math.abs(value) >= 1e21) {
        throw new Error("Некорректная координата чертежа.");
    }
    return value.toFixed(8).replace(/\.?0+$/, "");
}

function sheet(snapshot, color, sectionColor, region) {
    // Match the preview's paint order and colours, with CAD weights in mm.
    const layers = {
        VISIBLE: {rgb: 0x62686b, width: 0.18, strokes: []},
        OUTLINE: {rgb: 0x353a3d, width: 0.35, strokes: []},
        SECTION: {rgb: sectionRGB(sectionColor) ?? 0x15191b, width: 0.5, strokes: []},
    };
    const fill = sectionFill(region?.fills ?? snapshot, color);
    const bounds = new DrawingBounds(fill);
    for (const entity of snapshot) {
        const {layer, center, radius, points} = entity;
        if (!Object.hasOwn(layers, layer)) throw new Error("Неизвестный слой чертежа.");
        if (center) {
            if (!(radius > 0) || !Number.isFinite(radius)) throw new Error("Некорректный радиус.");
            bounds.include(center[0], center[1], radius);
        } else {
            if (points.length < 2) continue;
            for (const [x, y] of points) bounds.include(x, y);
        }
        layers[layer].strokes.push(entity);
    }
    const {left, right, bottom, top} = bounds.view(region?.rect);
    return {left, top, bottom, width: right - left, height: top - bottom, fill, layers};
}

const hex = rgb => "#" + rgb.toString(16).padStart(6, "0");

export function writeSVG(snapshot, color, sectionColor, region) {
    const {left, top, width, height, fill, layers} = sheet(snapshot, color, sectionColor, region);
    const w = decimal(width), h = decimal(height);
    const svg = [
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}"`,
        ' fill="none" stroke-linecap="round" stroke-linejoin="round" overflow="hidden">',
    ];
    const x = u => decimal(u - left);
    const y = v => decimal(top - v);
    function path({points, center, radius, closed}) {
        if (center) {
            const [u,v] = center, r = decimal(radius);
            const arc = `A${r} ${r} 0 0 1 `;
            return `M${x(u+radius)} ${y(v)}${arc}${x(u-radius)} ${y(v)}${arc}${x(u+radius)} ${y(v)}Z`;
        }
        return "M" + points.map(([u,v]) => x(u) + " " + y(v)).join("L") + (closed ? "Z" : "");
    }
    if (fill) {
        svg.push(`<g id="FILL" fill="${hex(fill.rgb)}" fill-rule="evenodd">`);
        for (const group of fill.groups) svg.push(`<path d="${group.map(path).join("")}"/>`);
        svg.push("</g>");
    }
    for (const [name, layer] of Object.entries(layers)) {
        if (!layer.strokes.length) continue;
        svg.push(`<g id="${name}" stroke="${hex(layer.rgb)}" stroke-width="${layer.width}">`);
        for (const stroke of layer.strokes) {
            if (stroke.center) {
                const [u, v] = stroke.center;
                svg.push(`<circle cx="${x(u)}" cy="${y(v)}" r="${decimal(stroke.radius)}"/>`);
            } else {
                svg.push(`<path d="${path(stroke)}"/>`);
            }
        }
        svg.push("</g>");
    }
    svg.push("</svg>");
    return encoder.encode(svg.join("\n"));
}

function pdfColor(rgb) {
    return [16,8,0].map(shift => decimal(((rgb >> shift) & 255) / 255)).join(" ");
}

function pdfPage(width, height, unit, content) {
    // All PDF syntax and stream operands below are ASCII, so string lengths
    // are byte counts for both the content stream and cross-reference table.
    const objects = [
        "<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>",
        "<< /Type /Pages /Count 1 /Kids [3 0 R] >>",
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${decimal(width)} ${decimal(height)}] ` +
            `/UserUnit ${unit} /Resources << >> /Contents 4 0 R >>`,
        `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    ];
    let pdf = "%PDF-1.6\n";
    const offsets = ["0000000000 65535 f "];
    for (const object of objects) {
        offsets.push(String(pdf.length).padStart(10, "0") + " 00000 n ");
        pdf += `${offsets.length - 1} 0 obj\n${object}\nendobj\n`;
    }
    const start = pdf.length;
    pdf += `xref\n0 ${offsets.length}\n${offsets.join("\n")}\n` +
        `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
    return encoder.encode(pdf);
}

export function writePDF(snapshot, color, sectionColor, region) {
    const {left, bottom, width, height, fill, layers} = sheet(snapshot, color, sectionColor, region);
    // PDF 1.6 UserUnit preserves 1:1 paper size past Acrobat's 14,400-unit
    // page limit. One 1/72-inch unit fits up to 5080 mm on either axis.
    const unit = Math.ceil(Math.max(width, height) / 5080);
    if (unit > 75000) throw new Error("Область чертежа слишком велика для PDF.");
    const scale = 72 / (25.4 * unit);
    const point = (x,y) => decimal((x-left)*scale) + " " + decimal((y-bottom)*scale);
    const output = ["1 J 1 j"];
    function path({points, center, radius, closed}) {
        if (center) {
            // PDF has no circle primitive. Sixteen tangent cubic arcs limit
            // the radial deviation to less than 0.001 mm at a 10 m radius.
            const [x,y] = center, step = Math.PI / 8;
            const k = 4/3 * Math.tan(step/4);
            let a = radius, b = 0;
            output.push(point(x+a,y+b) + " m");
            for (let i=1; i<=16; i++) {
                const angle = (i%16) * step;
                const c = radius*Math.cos(angle), d = radius*Math.sin(angle);
                output.push(point(x+a-k*b,y+b+k*a) + " " + point(x+c+k*d,y+d-k*c) +
                    " " + point(x+c,y+d) + " c");
                a = c;
                b = d;
            }
            output.push("h");
        } else {
            for (let i=0; i<points.length; i++) output.push(point(...points[i]) + (i ? " l" : " m"));
            if (closed) output.push("h");
        }
    }
    if (fill) {
        output.push(pdfColor(fill.rgb) + " rg");
        for (const group of fill.groups) {
            for (const entity of group) path(entity);
            output.push("f*");
        }
    }
    for (const {rgb, width: weight, strokes} of Object.values(layers)) {
        if (!strokes.length) continue;
        output.push(pdfColor(rgb) + " RG", decimal(weight*scale) + " w");
        for (const entity of strokes) {
            path(entity);
            output.push("S");
        }
    }
    return pdfPage(width*scale, height*scale, unit, output.join("\n"));
}
