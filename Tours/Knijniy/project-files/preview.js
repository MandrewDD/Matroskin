import { kind, sourceURL, showOriginal } from "./catalog.js?v=6ed21fe57cb3714b";
import { setupZoom } from "./zoom.js?v=6ed21fe57cb3714b";
import { setupRuler } from "./ruler.js?v=6ed21fe57cb3714b";

// Unversioned files.js from earlier tours still imports both names.
export { kind };

const get = id => document.getElementById(id);
const content = get("content");
const notice = get("notice");
const zoom = setupZoom(content, get("level"));
let current;
let controls;
let legacySelection = 0;
const gridButton = get("grid");
const ruler = setupRuler(content);

gridButton.onclick = () => {
    const visible = gridButton.getAttribute("aria-pressed") !== "true";
    gridButton.setAttribute("aria-pressed", String(visible));
    gridButton.title = visible ? "Скрыть метровую сетку" : "Показать метровую сетку";
    current?.setGridVisible?.(visible);
};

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

export async function preview(file, active) {
    // Older cached entry scripts also delegate the original link to this module.
    if (!active) {
        const request = ++legacySelection;
        active = () => legacySelection === request;
        showOriginal(file);
    }
    ruler.bind(null);
    current?.destroy();
    current = null;
    controls = null;
    content.replaceChildren();
    zoom.reset();
    get("controls").hidden = !file;
    gridButton.hidden = true;
    get("pages").hidden = get("dock").hidden = true;
    get("view").dataset.kind = "";
    if (!file) return;

    const type = kind(file.preview);
    const url = sourceURL(file.preview);
    get("facts").textContent = file.preview === file.path
        ? (type === "dxf" ? "Чертёж 2D" : "")
        : "Предпросмотр · " + file.preview.split("/").pop();

    function unavailable() {
        if (!active()) return;
        ruler.bind(null);
        controls = null;
        gridButton.hidden = true;
        get("dock").hidden = get("pages").hidden = true;
        content.replaceChildren();
        notice.textContent = "Предпросмотр недоступен. Скачайте файл, чтобы его открыть.";
    }

    if (type === "image") {
        current = showImage(url, file, unavailable);
    } else if (type === "model") {
        const [{ openModel }, { setupModelTools }] = await Promise.all([
            import("./media.js?v=6ed21fe57cb3714b"), import("./model/model-tools.js?v=6ed21fe57cb3714b"),
        ]);
        if (!active()) return;
        const viewer = openModel(content, url, unavailable, (model, lighting) =>
            setupModelTools(model, lighting, viewer, ruler));
        current = viewer;
    } else if (type === "pdf") {
        const { openPDF } = await import("./media.js?v=6ed21fe57cb3714b");
        if (!active()) return;
        current = openPDF(content, url, unavailable, showPages);
    } else if (type === "dxf") {
        const { openDXF } = await import("./dxf.js?v=6ed21fe57cb3714b");
        if (!active()) return;
        current = openDXF(content, url, unavailable, adapter => {
            ruler.bind(() => adapter);
            gridButton.hidden = false;
            current.setGridVisible(gridButton.getAttribute("aria-pressed") === "true");
        });
    } else if (type === "table") {
        const { openTable } = await import("./table.js?v=6ed21fe57cb3714b");
        if (!active()) return;
        current = openTable(content, url, unavailable);
    } else return unavailable();
    get("view").dataset.kind = type;
    if (["image", "pdf", "dxf"].includes(type)) {
        controls = zoom;
        get("dock").hidden = false;
    }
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
