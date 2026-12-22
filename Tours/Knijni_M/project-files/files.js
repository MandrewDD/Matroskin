import { readIndex, encodePath, fileBrowser, kind, showOriginal } from "./catalog.js?v=37ee5cc07f211b0f";

const paths = {
    "sort": "M4 5h11 M4 10h8 M4 15h5 M18 6v14m-4-4 4 4 4-4",
    "search": "M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0 M16 16l5 5",
    "link": "M9 15l6-6M7.5 10.5l-3 3a4.25 4.25 0 0 0 6 6l3-3M10.5 7.5l3-3a4.25 4.25 0 1 1 6 6l-3 3",
    "download": "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
    "x": "M5 5l14 14m0-14L5 19",
    "full": "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5",
    "reduce": "M3 8h5V3m8 0v5h5M3 16h5v5m8 0v-5h5",
    "left": "m15 6-6 6 6 6",
    "right": "m9 6 6 6-6 6",
    "reset": "M4 10a8 8 0 1 1 2 8M4 4v6h6",
    "folder": "M1 3Q1 2 2 2h5l2 2h9q1 0 1 1v10q0 1-1 1H2q-1 0-1-1Z"
};

function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const line = document.createElementNS(svg.namespaceURI, "path");
    svg.setAttribute("class", name === "folder" ? "folder" : "ico");
    svg.setAttribute("viewBox", name === "folder" ? "0 0 20 18" : "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    line.setAttribute("d", paths[name]);
    svg.append(line);
    return svg;
}

const get = id => document.getElementById(id);
const panel = get("panel");
const rows = get("rows");
const query = get("query");
const narrow = matchMedia("(max-width: 700px)");
const collator = new Intl.Collator("ru", { numeric: true, sensitivity: "base" });
const frame = window.frameElement;
const dialog = frame?.closest("#project-dialog");
let directory = "";
let selected;
let preview;
let selection = 0;
let order = 1;
let results = [];
let messageTimeout;

function notify(message) {
    clearTimeout(messageTimeout);
    get("message").textContent = message;
    get("message").hidden = false;
    messageTimeout = setTimeout(() => { get("message").hidden = true; }, 2500);
}

function linkTo(path) {
    const url = new URL("index.html", location.href);
    if (path) url.hash = "/" + encodePath(path);
    return url.href;
}

async function share(path) {
    const url = linkTo(path);
    try {
        await navigator.clipboard.writeText(url);
        notify("Ссылка скопирована");
    } catch {
        window.prompt("Скопируйте ссылку", url);
    }
}

async function showFile(file) {
    const request = ++selection;
    showOriginal(file);
    if (!file && !preview) return;

    // Keep originals and navigation usable even if an optional viewer fails to load.
    const active = () => selection === request;
    try {
        preview ??= (await import("./preview.js?v=37ee5cc07f211b0f")).preview;
        if (active()) await preview(file, active);
    } catch (error) {
        console.warn("Could not open file preview.", error);
        if (active() && file) {
            get("notice").textContent = "Предпросмотр недоступен. Скачайте файл, чтобы его открыть.";
        }
    }
}

function select(file, explicit) {
    if (selected !== file) {
        selected = file;
        showFile(file);
    }
    panel.classList.toggle("compact", Boolean(file && explicit));
    if (!dialog) history.replaceState(null, "", linkTo(explicit && file ? file.path : directory));
    for (const row of rows.querySelectorAll(".file")) {
        const active = row.dataset.path === file?.path;
        row.classList.toggle("current", active);
        if (active) row.setAttribute("aria-current", "true");
        else row.removeAttribute("aria-current");
    }
}

function listEntry(item) {
    const button = document.createElement("button");
    button.className = item.directory ? "row dir" : "row file";
    button.title = button.dataset.path = item.path;
    button.setAttribute("aria-label", item.name);
    const label = document.createElement("span");
    if (item.directory) {
        label.textContent = item.name;
        button.append(icon("folder"), label);
        button.onclick = () => openFolder(item.path);
    } else {
        const name = query.value.trim() ? item.path : item.name;
        const split = name.lastIndexOf(".");
        const suffix = document.createElement("span");
        suffix.className = "suffix";
        label.textContent = split > name.lastIndexOf("/") ? name.slice(0, split) : name;
        suffix.textContent = name.slice(label.textContent.length);
        button.append(label, suffix);
        button.onclick = () => select(item, true);
    }
    return button;
}

let catalog;
function listFiles(file) {
    const search = query.value.trim().toLocaleLowerCase();
    const items = search
        ? [...catalog.files.values()].filter(item => item.path.toLocaleLowerCase().includes(search))
        : [...catalog.folders.get(directory)];
    items.sort((a, b) => Number(Boolean(b.directory)) - Number(Boolean(a.directory))
        || order * collator.compare(a.name, b.name));
    results = items.filter(item => !item.directory);
    rows.replaceChildren(...items.map(listEntry));
    if (!items.length) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.textContent = search ? "Ничего не найдено" : "В этой папке нет файлов";
        rows.append(empty);
    }
    const first = results.find(item => kind(item.preview) === "image") ?? results[0];
    const automatic = narrow.matches || search ? null : first;
    select(file ?? automatic, Boolean(file));
}

function setSearch(active) {
    get("find").hidden = !active;
    get("search").setAttribute("aria-expanded", String(active));
    query.value = "";
    if (active) query.focus();
}

function openFolder(path, file) {
    directory = path;
    setSearch(false);
    get("up").hidden = !path;
    get("crumb").textContent = path.split("/").pop() || "Файлы проекта";
    get("crumb").title = path;
    listFiles(file);
    rows.scrollTop = 0;
    rows.querySelector(".current")?.scrollIntoView({ block: "nearest" });
}

function openLink() {
    let path;
    try {
        path = decodeURIComponent(location.hash.slice(2));
    } catch {
        path = null;
    }
    const file = catalog.files.get(path);
    if (file) openFolder(file.parent, file);
    else if (catalog.folders.has(path)) openFolder(path);
    else {
        openFolder("");
        notify("Файл или папка больше недоступны.");
    }
}

function expand(active) {
    panel.classList.toggle("focus", active);
    get("enlarge").setAttribute("aria-pressed", String(active));
    get("enlarge").title = active ? "Показать файлы" : "Развернуть просмотр";
    get("enlarge").setAttribute("aria-label", get("enlarge").title);
    get("enlarge").replaceChildren(icon(active ? "reduce" : "full"));
}

function closeSearch() {
    if (selected && panel.classList.contains("compact")) openFolder(selected.parent, selected);
    else openFolder(directory);
}

function back() {
    if (panel.classList.contains("focus")) expand(false);
    else if (narrow.matches && panel.classList.contains("compact")) select(null, true);
    else if (!get("find").hidden) closeSearch();
    else if (dialog) dialog.close();
    else if (directory) get("up").click();
}

function keydown(event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape") {
        event.preventDefault();
        back();
        return;
    }
    if (event.target.closest("model-viewer, .sheet-scroll, input, select, [role=slider], #formats")) return;
    if (event.key === "/") {
        event.preventDefault();
        expand(false);
        if (narrow.matches) select(null, true);
        if (get("find").hidden) setSearch(true);
        query.focus();
        return;
    }
    const actions = { "+": "plus", "=": "plus", "-": "minus", "0": "level" };
    if (Object.hasOwn(actions, event.key) && !get("dock").hidden) {
        event.preventDefault();
        get(actions[event.key]).click();
    }
    if (results.length && ["ArrowRight", "ArrowLeft"].includes(event.key)) {
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        const index = results.indexOf(selected);
        select(results[(index + step + results.length) % results.length], true);
        rows.querySelector(".current")?.scrollIntoView({ block: "nearest" });
    }
}

async function start() {
    for (const element of document.querySelectorAll("[data-icon]")) {
        element.prepend(icon(element.dataset.icon));
        if (element.title) element.setAttribute("aria-label", element.title);
    }
    if (dialog) {
        document.documentElement.classList.add("overlay");
        dialog.querySelector("form").hidden = true;
        get("close").onclick = document.querySelector(".mobileClose").onclick = () => dialog.close();
        window.focus();
    }
    catalog = fileBrowser(dialog ? frame.projectFiles : await readIndex());
    get("sort").onclick = () => {
        order *= -1;
        get("sort").setAttribute("aria-pressed", String(order < 0));
        listFiles(panel.classList.contains("compact") ? selected : undefined);
    };
    get("search").onclick = () => {
        if (get("find").hidden) setSearch(true);
        else closeSearch();
    };
    query.oninput = () => listFiles();
    get("up").onclick = () => openFolder(directory.split("/").slice(0, -1).join("/"));
    get("sidebar").onclick = () => select(null, true);
    get("share").onclick = () => share(directory);
    get("link").onclick = () => share(selected.path);
    get("enlarge").onclick = () => expand(!panel.classList.contains("focus"));
    narrow.addEventListener("change", () => {
        expand(false);
        if (!panel.classList.contains("compact")) listFiles();
    });
    document.addEventListener("keydown", keydown);
    window.addEventListener("hashchange", openLink);
    openLink();
}

start().catch(error => {
    console.warn("Could not load Project Files.", error);
    const status = rows.querySelector("#startup p");
    if (status) status.textContent = "Не удалось загрузить список файлов.";
    else notify("Не удалось открыть папку. Обновите страницу.");
});
