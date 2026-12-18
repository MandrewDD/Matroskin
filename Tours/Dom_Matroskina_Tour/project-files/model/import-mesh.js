import { FBXLoader, OBJLoader, PLYLoader, STLLoader, USDLoader } from "../lib/mesh/loaders.js?v=37ee5cc07f211b0f";
import { resourceURL } from "./import-gltf.js?v=37ee5cc07f211b0f";
import { triangulateFace } from "./import-faces.js?v=37ee5cc07f211b0f";

function triples(attribute) {
    if (!attribute) return;
    if (attribute.itemSize === 3 && attribute.array instanceof Float32Array && !attribute.normalized) {
        return attribute.array;
    }
    const result = new Float32Array(attribute.count * 3);
    for (let i = 0; i < attribute.count; i++) {
        result[i * 3] = attribute.getX(i);
        result[i * 3 + 1] = attribute.getY(i);
        result[i * 3 + 2] = attribute.getZ(i);
    }
    return result;
}

// Material libraries are optional. Read diffuse colours only and never resolve
// the arbitrary texture paths that desktop OBJ exporters often leave in them.
async function diffuseColors(libraries, url, download) {
    const colors = new Map();
    for (const name of libraries.slice(0, 8)) {
        try {
            if (!/\.mtl$/i.test(name)) continue;
            const data = await download(resourceURL(name, url));
            let material;
            for (const line of new TextDecoder().decode(data).split(/\r?\n/)) {
                if (/^newmtl\s/.test(line)) material = line.slice(6).trim();
                if (material && /^Kd\s/.test(line)) {
                    const rgb = line.slice(2).trim().split(/\s+/).slice(0, 3).map(Number);
                    if (rgb.length === 3 && rgb.every(Number.isFinite)) colors.set(material, rgb);
                }
            }
        } catch {
            // Missing MTL files do not prevent viewing or measuring geometry.
        }
    }
    return colors;
}

function readGeometry(geometry) {
    const { position, normal, color } = geometry.attributes;
    const normals = triples(normal);
    return {
        positions: triples(position), indices: geometry.index?.array,
        // USD uniform normals can be per polygon instead of per vertex.
        // Omit an incomplete stream so the renderer uses triangle normals.
        normals: normals?.every(Number.isFinite) ? normals : undefined, colors: triples(color),
    };
}

export async function readMesh(buffer, extension, url, download) {
    if (extension === "stl" || extension === "ply") {
        const ply = extension === "ply";
        const loader = ply ? new PLYLoader() : new STLLoader();
        if (ply) loader.triangulate = triangulateFace;
        const geometry = loader.parse(buffer);
        // Blender's STL and PLY exporters default to Z up.
        geometry.rotateX(-Math.PI / 2);
        const header = ply && new TextDecoder().decode(buffer.slice(0, 65536)).split("end_header", 1)[0];
        const points = ply && !geometry.index && !/^element\s+face\s+[1-9]/m.test(header);
        return [{ ...readGeometry(geometry), points }];
    }
    let root;
    let unit = 1;
    let colors;
    if (extension === "obj") {
        const loader = new OBJLoader();
        loader.triangulate = triangulateFace;
        root = loader.parse(new TextDecoder().decode(buffer));
        colors = await diffuseColors(root.materialLibraries, url, download);
    } else if (extension === "fbx") {
        root = new FBXLoader().parse(buffer, "");
        // FBX records the number of centimetres per file unit.
        unit = (root.userData.unitScaleFactor ?? 1) / 100;
    } else {
        root = new USDLoader().parse(buffer);
    }
    root.updateMatrixWorld(true);
    const meshes = [];
    root.traverseVisible(object => {
        if (!object.isMesh || !object.geometry.attributes.position?.count) return;
        const geometry = object.geometry;
        const data = readGeometry(geometry);
        const matrix = object.matrixWorld.toArray();
        for (let i = 0; i < 15; i++) if (i % 4 !== 3) matrix[i] *= unit;
        const materials = [object.material].flat();
        const color = material => colors?.get(material?.name) ?? material?.color?.toArray();
        if (materials.length > 1 && geometry.groups.length) {
            for (const { start, count, materialIndex } of geometry.groups) {
                if (!count) continue;
                const group = data.indices ? {
                    ...data, indices: data.indices.subarray(start, start + count),
                } : {
                    positions: data.positions.subarray(3 * start, 3 * (start + count)),
                    normals: data.normals?.subarray(3 * start, 3 * (start + count)),
                    colors: data.colors?.subarray(3 * start, 3 * (start + count)),
                };
                meshes.push({ ...group, matrix, color: color(materials[materialIndex]) });
            }
        } else {
            meshes.push({ ...data, matrix, color: color(materials[0]) });
        }
    });
    return meshes;
}
