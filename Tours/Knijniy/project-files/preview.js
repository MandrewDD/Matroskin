import { sourceURL } from "./catalog.js";
import { openModel, openPDF } from "./media.js";
import { openDXF } from "./dxf.js";
import { openTable } from "./table.js";
import { setupZoom } from "./zoom.js";
import { setupRuler } from "./ruler.js";

const get = id => document.getElementById(id);
const content = get("content");
const notice = get("notice");
const zoom = setupZoom(content, get("level"));
let current;
let controls;
const gridButton = get("grid");
const ruler = setupRuler(content);

gridButton.onclick = () => {
    const visible = gridButton.getAttribute("aria-pressed") !== "true";
    gridButton.setAttribute("aria-pressed", String(visible));
    gridButton.title = visible ? "Скрыть метровую сетку" : "Показать метровую сетку";
    current?.setGridVisible?.(visible);
};

export function kind(path) {
    const extension = path.split(".").pop().toLowerCase();
    if (/^(jpe?g|png|gif|webp|avif|bmp|svg)$/.test(extension)) return "image";
    if (/^(xlsx?|ods|csv|tsv)$/.test(extension)) return "table";
    if (extension === "glb") return "model";
    if (extension === "dxf" || extension === "pdf") return extension;
    return "download";
}

function showPages(page, count) {
    zoom.reset();
    get("pages").hidden = count < 2;
    get("paging").textContent = page + " / " + count;
    get("backpage").disabled = page <= 1;
    get("forepage").disabled = page >= count;
    get("backpage").onclick = () => current.goTo(page - 1);
    get("forepage").onclick = () => current.goTo(page + 1);
}

function showImage(url, file, fail) {
    const image = new Image();
    image.alt = file.name;
    image.draggable = false;
    image.onload = () => {
        if (file.path === file.preview) {
            get("facts").textContent = image.naturalWidth + " × " + image.naturalHeight;
        }
        notice.textContent = "";
        zoom.reset();
    };
    image.onerror = fail;
    image.src = url;
    content.append(image);
    return {
        destroy() {
            image.onload = image.onerror = null;
            image.removeAttribute("src");
            image.remove();
        },
    };
}

export function preview(file) {
    ruler.bind(null);
    current?.destroy();
    current = null;
    controls = null;
    content.replaceChildren();
    zoom.reset();
    get("controls").hidden = !file;
    gridButton.hidden = true;
    get("pages").hidden = get("dock").hidden = true;
    get("link").hidden = get("download").hidden = !file;
    get("filename").textContent = file?.name ?? "";
    get("facts").textContent = "";
    get("view").dataset.kind = "";
    notice.textContent = "";
    if (!file) return;

    const type = kind(file.preview);
    const url = sourceURL(file.preview);
    const download = get("download");
    download.href = sourceURL(file.path);
    download.download = file.name;
    get("view").dataset.kind = type;
    get("facts").textContent = file.preview === file.path
        ? (type === "dxf" ? "Чертёж 2D" : "")
        : "Предпросмотр · " + file.preview.split("/").pop();
    get("dock").hidden = ["table","download","model"].includes(type);
    notice.textContent = "Загрузка…";

    function unavailable() {
        ruler.bind(null);
        controls = null;
        gridButton.hidden = true;
        get("dock").hidden = get("pages").hidden = true;
        content.replaceChildren();
        notice.textContent = "Предпросмотр недоступен. Скачайте файл, чтобы его открыть.";
    }

    controls = zoom;
    if (type === "image") current = showImage(url, file, unavailable);
    else if (type === "model") {
        controls = null;
        let viewer;
        let cancelled = false;
        current = { destroy() {
            cancelled = true;
            viewer?.destroy();
        }};
        import("./model/model-tools.js").then(({setupModelTools}) => {
            if (cancelled) return;
            viewer = openModel(content, url, unavailable, (model, lighting) =>
                setupModelTools(model, lighting, viewer, ruler));
        }).catch(error => {
            console.error(error);
            if (!cancelled) unavailable();
        });
    } else if (type === "pdf") current = openPDF(content, url, unavailable, showPages);
    else if (type === "dxf") {
        current = openDXF(content, url, unavailable, adapter => {
            ruler.bind(() => adapter);
            gridButton.hidden = false;
            current.setGridVisible(gridButton.getAttribute("aria-pressed") === "true");
        });
    } else if (type === "table") current = openTable(content, url, unavailable);
    else unavailable();
}

get("minus").onclick = () => controls?.zoom(1 / 1.25);
get("plus").onclick = () => controls?.zoom(1.25);
get("level").onclick = () => controls?.reset();
window.addEventListener("pagehide", event => {
    if (!event.persisted) {
        ruler.bind(null);
        current?.destroy();
    }
});
