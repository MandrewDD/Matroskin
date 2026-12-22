import { parseToRaw, buildInstancedSceneFromParsed, toInstancedGLB } from "../lib/skp/openskp.js?v=37ee5cc07f211b0f";

export async function readSKP(buffer) {
    const data = parseToRaw(buffer);
    if (data.unreadRootEntities) throw new Error("Не удалось прочитать все объекты SketchUp.");

    // Hidden tags can affect individual faces in the same component. Once
    // triangulated, those faces would be merged with other, visible geometry.
    const visible = item => !item.hidden && !data.layerHidden.get(data.layerIdToName.get(item.layerId));
    for (const { builder } of data.defsDict.values()) {
        builder.instances = builder.instances.filter(visible);
        for (const [id, face] of builder.faces) {
            if (!visible(face)) builder.faces.delete(id);
        }
    }

    const scene = buildInstancedSceneFromParsed(data, {
        includeCurveSets: false,
        // Keep one double-sided surface per face for cuts and measurements.
        frontSideOnly: true,
        onProgress({ stage, current }) {
            if (stage === "build_scene" && current > 150000) {
                throw new Error("Слишком много компонентов SketchUp для предпросмотра.");
            }
        },
    });
    if (!scene.bounds || !scene.bounds.size.every(Number.isFinite)) {
        throw new Error("В модели SketchUp нет доступных для просмотра поверхностей.");
    }
    // Each placement gets a regular glTF node sharing its component's mesh.
    return toInstancedGLB(scene, { textures: true }).buffer;
}
