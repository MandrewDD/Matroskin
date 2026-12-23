// ASCII DXF R2000, or R2004 for true colour. All coordinates and radii are in mm.
const weights = {SECTION: 50, OUTLINE: 35, VISIBLE: 18};
const handle = value => value.toString(16).toUpperCase();

function mm(value) {
    if (!Number.isFinite(value)) throw new Error("Некорректная координата чертежа.");
    return Number(value.toFixed(8));
}

function contour(entity) {
    if (entity.center) {
        const {center: [x, y], radius: r} = entity;
        if (!(r > 0) || !Number.isFinite(r)) throw new Error("Некорректный радиус окружности.");
        return {entity, area: Math.PI * r * r, xmin: x-r, xmax: x+r, ymin: y-r, ymax: y+r};
    }
    if (!entity.closed || entity.points.length < 3) return null;
    let xmin = Infinity, xmax = -Infinity, ymin = Infinity, ymax = -Infinity, area = 0;
    let [a, b] = entity.points.at(-1);
    for (const [x, y] of entity.points) {
        xmin = Math.min(xmin, x);
        xmax = Math.max(xmax, x);
        ymin = Math.min(ymin, y);
        ymax = Math.max(ymax, y);
        area += a * y - b * x;
        a = x;
        b = y;
    }
    return area ? {entity, area: Math.abs(area) / 2, xmin, xmax, ymin, ymax} : null;
}

function encloses(outer, inner) {
    if (outer.xmin > inner.xmin || outer.xmax < inner.xmax ||
        outer.ymin > inner.ymin || outer.ymax < inner.ymax || outer.area <= inner.area) return false;
    const {points, center, radius} = outer.entity;
    const [x, y] = inner.entity.center ?? inner.entity.points[0];
    if (center) return Math.hypot(x - center[0], y - center[1]) < radius;
    let inside = false;
    let [a, b] = points.at(-1);
    for (const [u, v] of points) {
        if ((b > y) !== (v > y) && x < u + (a - u) * (y - v) / (b - v)) inside = !inside;
        a = u;
        b = v;
    }
    return inside;
}

export function sectionRGB(color) {
    if (color == null) return null;
    if (!/^#[0-9a-f]{6}$/i.test(color)) throw new Error("Некорректный цвет среза.");
    return parseInt(color.slice(1), 16);
}

// The section solver supplies disjoint or nested rings. Group each shell with
// its immediate holes so islands are individually editable SOLID hatches.
export function sectionFill(entities, color) {
    const rgb = sectionRGB(color);
    if (rgb == null) return null;
    const rings = entities.filter(e => e.layer === "SECTION").map(contour).filter(Boolean);
    if (!rings.length) return null;
    rings.sort((a, b) => b.area - a.area);
    const groups = [];
    for (let i = 0; i < rings.length; i++) {
        const ring = rings[i];
        let parent;
        for (let j = i - 1; j >= 0; j--) {
            if (encloses(rings[j], ring)) {
                parent = rings[j];
                break;
            }
        }
        if (parent?.shell) parent.shell.push(ring.entity);
        else {
            ring.shell = [ring.entity];
            groups.push(ring.shell);
        }
    }
    return {rgb, groups};
}

// A crop may contain just a hatch, with all original edges out of view.
// Keep real object extents distinct from the user-selected sheet limits.
export class DrawingBounds {
    xmin = Infinity;
    xmax = -Infinity;
    ymin = Infinity;
    ymax = -Infinity;

    constructor(fill) {
        for (const [shell] of fill?.groups ?? []) {
            if (shell.center) this.include(shell.center[0], shell.center[1], shell.radius);
            else for (const [x, y] of shell.points) this.include(x, y);
        }
    }

    include(x, y, radius = 0) {
        if (!Number.isFinite(x) || !Number.isFinite(y)) throw new Error("Некорректная точка чертежа.");
        this.xmin = Math.min(this.xmin, x - radius);
        this.ymin = Math.min(this.ymin, y - radius);
        this.xmax = Math.max(this.xmax, x + radius);
        this.ymax = Math.max(this.ymax, y + radius);
    }

    view(rect) {
        if (!Number.isFinite(this.xmin)) throw new Error("В этой области нет объектов для сохранения.");
        const [left, right, bottom, top] = rect ?? [this.xmin, this.xmax, this.ymin, this.ymax];
        const width = right - left, height = top - bottom;
        if (rect && !(width > 0 && height > 0 && Number.isFinite(width) && Number.isFinite(height))) {
            throw new Error("Некорректные границы области чертежа.");
        }
        return {
            left, right, bottom, top, cx: (left + right) / 2, cy: (bottom + top) / 2,
            aspect: rect ? width / height : 4 / 3,
            height: rect ? height : 1.1 * Math.max(height, width * 0.75, 1)
        };
    }
}

export function writeDXF(entities, fillColor, sectionColor, region) {
    const fill = sectionFill(region?.fills ?? entities, fillColor);
    const rgb = sectionRGB(sectionColor);
    const bounds = new DrawingBounds(fill);
    let next = 0x100;

    const body = [];
    function entity(type, layer, subclass, ...fields) {
        body.push([0, type, 5, handle(next++), 330, "10", 100, "AcDbEntity", 8, layer,
            100, subclass, ...fields].join("\r\n"));
    }
    // Earlier entities are drawn beneath the editable outlines.
    for (const group of fill?.groups ?? []) {
        entity("HATCH", "FILL", "AcDbHatch", 10, 0, 20, 0, 30, 0, 210, 0, 220, 0, 230, 1,
            2, "SOLID", 70, 1, 71, 0, 91, group.length);
        group.forEach(({points, center, radius}, i) => {
            const flags = i === 0 ? 1 : 16;
            if (center) {
                body.push([92, flags, 93, 1, 72, 2, 10, mm(center[0]), 20, mm(center[1]),
                    40, mm(radius), 50, 0, 51, 360, 73, 1].join("\r\n"));
            } else {
                body.push([92, flags | 2, 72, 0, 73, 1, 93, points.length].join("\r\n"));
                for (const [x, y] of points) body.push(`10\r\n${mm(x)}\r\n20\r\n${mm(y)}`);
            }
            body.push("97\r\n0");
        });
        body.push("75\r\n0\r\n76\r\n1\r\n98\r\n0");
    }
    for (const {layer, points, closed, center, radius} of entities) {
        if (!Object.hasOwn(weights, layer)) throw new Error("Неизвестный слой чертежа.");
        if (center) {
            const x = mm(center[0]), y = mm(center[1]), r = mm(radius);
            if (r <= 0) throw new Error("Некорректный радиус окружности.");
            bounds.include(x, y, r);
            entity("CIRCLE", layer, "AcDbCircle", 10, x, 20, y, 30, 0, 40, r);
            continue;
        }
        const path = [];
        for (const point of points) {
            const x = mm(point[0]), y = mm(point[1]);
            if (path.at(-1)?.[0] !== x || path.at(-1)[1] !== y) path.push([x, y]);
        }
        if (closed && path.length > 2 && path[0][0] === path.at(-1)[0] &&
            path[0][1] === path.at(-1)[1]) path.pop();
        if (path.length < 2) continue;
        for (const [x, y] of path) bounds.include(x, y);
        if (path.length === 2) {
            entity("LINE", layer, "AcDbLine", 10, path[0][0], 20, path[0][1], 30, 0,
                11, path[1][0], 21, path[1][1], 31, 0);
        } else {
            entity("LWPOLYLINE", layer, "AcDbPolyline", 90, path.length, 70, closed ? 1 : 0);
            for (const [x, y] of path) body.push(`10\r\n${x}\r\n20\r\n${y}`);
        }
    }
    const view = bounds.view(region?.rect);

    const tags = [];
    const put = (...pairs) => tags.push(...pairs);
    const section = name => put(0, "SECTION", 2, name);
    const end = () => put(0, "ENDSEC");
    section("HEADER");
    put(9, "$ACADVER", 1, fill || rgb != null ? "AC1018" : "AC1015", 9, "$HANDSEED", 5, handle(next),
        9, "$INSBASE", 10, 0, 20, 0, 30, 0, 9, "$INSUNITS", 70, 4,
        9, "$MEASUREMENT", 70, 1, 9, "$LUNITS", 70, 2, 9, "$LUPREC", 70, 3,
        9, "$EXTMIN", 10, mm(bounds.xmin), 20, mm(bounds.ymin), 30, 0,
        9, "$EXTMAX", 10, mm(bounds.xmax), 20, mm(bounds.ymax), 30, 0);
    if (region?.rect) {
        put(9, "$LIMMIN", 10, mm(view.left), 20, mm(view.bottom),
            9, "$LIMMAX", 10, mm(view.right), 20, mm(view.top));
    }
    end();

    // Keep ownership handles explicit so CAD readers can edit all entities in model space.
    section("TABLES");
    function table(type, id, subclass, records) {
        put(0, "TABLE", 2, type, 5, id, 330, 0, 100, "AcDbSymbolTable", 70, records.length);
        for (const [key, name, ...fields] of records) {
            put(0, type, 5, key, 330, id, 100, "AcDbSymbolTableRecord",
                100, subclass, 2, name, 70, 0, ...fields);
        }
        put(0, "ENDTAB");
    }
    table("VPORT", "1", "AcDbViewportTableRecord", [
        ["2", "*Active", 10, 0, 20, 0, 11, 1, 21, 1, 12, mm(view.cx),
            22, mm(view.cy), 16, 0, 26, 0, 36, 1, 17, 0, 27, 0, 37, 0,
            40, mm(view.height), 41, view.aspect, 42, 50, 72, 100, 75, 0, 76, 0, 77, 0],
    ]);
    table("LTYPE", "3", "AcDbLinetypeTableRecord",
        ["ByBlock", "ByLayer", "Continuous"].map((name, i) =>
            [handle(4 + i), name, 3, "", 72, 65, 73, 0, 40, 0]));
    const layers = ["0", ...Object.keys(weights)].map((name, i) =>
        [handle(8 + i), name, 62, 7, ...(name === "SECTION" && rgb != null ? [420, rgb] : []),
            6, "Continuous", 370, weights[name] ?? -3, 390, "0"]);
    if (fill) layers.push(["F", "FILL", 62, 7, 420, fill.rgb, 6, "Continuous", 370, 0, 390, "0"]);
    table("LAYER", "7", "AcDbLayerTableRecord", layers);
    // AutoCAD requires the R2000 symbol tables, even for an all-geometry drawing.
    table("STYLE", "16", "AcDbTextStyleTableRecord", []);
    table("VIEW", "17", "AcDbViewTableRecord", []);
    table("UCS", "18", "AcDbUCSTableRecord", []);
    table("APPID", "D", "AcDbRegAppTableRecord", [["E", "ACAD"]]);
    put(0, "TABLE", 2, "DIMSTYLE", 5, "19", 330, 0, 100, "AcDbSymbolTable",
        70, 0, 100, "AcDbDimStyleTable", 71, 0, 0, "ENDTAB");
    const spaces = [["10", "*Model_Space"], ["11", "*Paper_Space"]];
    table("BLOCK_RECORD", "C", "AcDbBlockTableRecord", spaces);
    end();

    section("BLOCKS");
    for (let i = 0; i < spaces.length; i++) {
        const [owner, name] = spaces[i];
        const id = 0x12 + i * 2;
        put(0, "BLOCK", 5, handle(id), 330, owner, 100, "AcDbEntity", 8, 0,
            100, "AcDbBlockBegin", 2, name, 70, 0, 10, 0, 20, 0, 30, 0, 3, name, 1, "",
            0, "ENDBLK", 5, handle(id + 1), 330, owner, 100, "AcDbEntity", 8, 0,
            100, "AcDbBlockEnd");
    }
    end();
    section("ENTITIES");
    put(body.join("\r\n"));
    end();
    section("OBJECTS");
    // The named-object dictionary must own the ACAD_GROUP dictionary.
    put(0, "DICTIONARY", 5, "1A", 330, 0, 100, "AcDbDictionary",
        281, 1, 3, "ACAD_GROUP", 350, "1B",
        0, "DICTIONARY", 5, "1B", 330, "1A", 100, "AcDbDictionary", 281, 1);
    end();
    put(0, "EOF", "");
    return tags.join("\r\n");
}
