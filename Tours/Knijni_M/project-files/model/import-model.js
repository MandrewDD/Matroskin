import { openModel } from "../media.js?v=37ee5cc07f211b0f";
import { setupModelTools } from "./model-tools.js?v=37ee5cc07f211b0f";

function unitPicker(facts, change) {
    const select = document.createElement("select");
    select.id = "model-unit";
    select.setAttribute("aria-label", "Единица длины в файле");
    select.title = "Единица длины в файле. Смена единицы сбросит вид и замеры.";
    for (const [label, scale] of [["м", 1], ["см", .01], ["мм", .001], ["дюйм", .0254], ["фут", .3048]]) {
        select.add(new Option(label, scale));
    }
    select.onchange = () => change(Number(select.value));
    facts.replaceChildren("Единица ", select);
}

export function previewModel(content, url, extension, ruler, facts, unavailable) {
    let viewer, worker, timer;
    function stopWorker() {
        clearTimeout(timer);
        if (!worker) return;
        worker.onmessage = worker.onerror = worker.onmessageerror = null;
        worker.terminate();
        worker = undefined;
    }
    function destroy() {
        stopWorker();
        viewer?.destroy();
        viewer = undefined;
    }
    function fail(message) {
        destroy();
        facts.replaceChildren();
        const hint = {
            gltf: "Проверьте версию glTF 2.0, наличие буферов и текстур в папке проекта.",
            blend: "Не удалось прочитать исходные меши Blender. Для итоговой геометрии используйте GLB.",
        }[extension];
        unavailable(typeof message === "string" ? message : hint);
    }
    function show(source, unit = 1) {
        ruler.bind(null);
        viewer?.destroy();
        viewer = openModel(content, source, fail, (model, lighting) =>
            setupModelTools(model, lighting, viewer, ruler), unit);
    }
    if (extension === "glb") {
        show(url);
    } else {
        worker = new Worker(new URL("./import-worker.js?v=37ee5cc07f211b0f", import.meta.url), { type: "module" });
        worker.onerror = worker.onmessageerror = fail;
        timer = setTimeout(() => fail("Модель не загрузилась за две минуты. Скачайте оригинал."), 120000);
        worker.onmessage = ({ data }) => {
            stopWorker();
            if (!data.file) {
                console.warn("Model import failed.", data.error);
                return fail(data.error === "Input too large" ?
                    "Общий размер файлов превышает 256 МиБ. Скачайте оригинал." : undefined);
            }
            if (["obj", "ply", "stl"].includes(extension)) {
                unitPicker(facts, scale => show(data.file, scale));
            } else if (extension === "blend") {
                const warning = document.createElement("span");
                warning.className = "blend-warning";
                warning.textContent = "Экспериментально · без модификаторов и Geometry Nodes";
                facts.replaceChildren(warning);
            }
            show(data.file);
        };
        worker.postMessage({ url, extension });
    }
    return { destroy };
}
