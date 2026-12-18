// The same module runs in a dedicated worker so closing a file can stop parsing it.
const MAX_BYTES = 16 * 1024 * 1024;
const MAX_ROWS = 3000;
const MAX_COLUMNS = 128;
const MAX_CELLS = 30000;

async function download(url, signal) {
    const response = await fetch(url, { signal, mode: "same-origin", redirect: "error" });
    if (!response.ok || !response.body || Number(response.headers.get("content-length")) > MAX_BYTES) {
        throw new Error("Cannot load this spreadsheet.");
    }
    const chunks = [];
    const reader = response.body.getReader();
    let size = 0;
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BYTES) throw new Error("Spreadsheet exceeds the preview limit.");
        chunks.push(value);
    }
    return new Blob(chunks).arrayBuffer();
}

// XLSX and ODS are ZIP archives. Bound the declared expansion before SheetJS inflates them.
function checkArchive(buffer) {
    const view = new DataView(buffer);
    const u32 = offset => view.getUint32(offset, true);
    let tail = buffer.byteLength - 22;
    const floor = Math.max(0, tail - 65535);
    while (tail >= floor && u32(tail) !== 0x06054b50) tail--;
    if (tail < floor) throw new Error("Missing ZIP directory.");
    let offset = u32(tail + 16);
    const count = view.getUint16(tail + 10, true);
    let bytes = 0;
    for (let i = 0; i < count; i++) {
        bytes += u32(offset + 24);
        if (u32(offset) !== 0x02014b50 || bytes > 64 * 1024 * 1024) {
            throw new Error("Unsupported archive.");
        }
        offset += 46 + view.getUint16(offset + 28, true) + view.getUint16(offset + 30, true)
            + view.getUint16(offset + 32, true);
    }
}

async function parseWorkbook(buffer, extension) {
    const { read } = await import("./lib/sheetjs/xlsx.js?v=37ee5cc07f211b0f");
    const options = { dense: true, sheetRows: MAX_ROWS + 1, cellHTML: false, raw: true };
    if (extension === "csv" || extension === "tsv") {
        const bytes = new Uint8Array(buffer);
        let text;
        try {
            const encoding = bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : "utf-8";
            text = new TextDecoder(encoding, { fatal: true }).decode(bytes);
        } catch {
            text = new TextDecoder("windows-1251").decode(bytes);
        }
        // Force delimited text, even when the first cell looks like HTML or XML.
        if (!/^sep=.\r?\n/.test(text)) {
            const first = text.split(/[\r\n]/, 1)[0].replace(/"[^"]*"/g, "");
            const separator = extension === "tsv" ? "\t" : (first.includes(";") ? ";" : ",");
            text = "sep=" + separator + "\n" + text;
        }
        return read(text, { ...options, type: "string" });
    }
    const magic = new DataView(buffer).getUint32(0);
    if (magic === 0x504b0304) {
        checkArchive(buffer);
    } else if (extension !== "xls" || magic !== 0xd0cf11e0) {
        throw new Error("Expected an Excel or OpenDocument workbook.");
    }
    return read(buffer, options);
}

function previewSheet(sheet) {
    // Use real cells, not Excel's "used range", which can include millions of styled blanks.
    const data = sheet["!data"] || [];
    const rows = [];
    let left = MAX_COLUMNS;
    let right = 0;
    let limited = data.length > MAX_ROWS || Boolean(sheet["!fullref"]);
    let characters = 0;
    for (let i = 0; i < Math.min(MAX_ROWS, data.length); i++) {
        const source = data[i];
        if (!source) continue;
        if (source.length > MAX_COLUMNS) limited = true;
        const row = [];
        for (let j = 0; j < Math.min(source.length, MAX_COLUMNS); j++) {
            const cell = source[j];
            if (!cell) continue;
            const value = cell.w ?? cell.v ?? (cell.f ? "=" + cell.f : "");
            if (value === "") continue;
            const text = String(value);
            characters += text.length;
            if (characters > 2000000) throw new Error("Too much spreadsheet text.");
            row[j] = { text, numeric: cell.t === "n" };
            left = Math.min(left, j);
            right = Math.max(right, j);
        }
        if (row.length) rows.push(row);
    }
    const width = Math.max(0, right - left + 1);
    const count = Math.floor(MAX_CELLS / Math.max(1, width));
    return { rows: rows.slice(0, count), left, width, limited: limited || rows.length > count };
}

if (typeof window === "undefined") {
    let book;
    let names;
    self.onmessage = async ({ data }) => {
        try {
            if (data.buffer) {
                book = await parseWorkbook(data.buffer, data.extension);
                names = book.SheetNames.filter((name, i) => !book.Workbook?.Sheets?.[i]?.Hidden);
                if (!names.length) throw new Error("No visible sheets.");
            }
            const sheet = book.Sheets[names[data.index]];
            self.postMessage({ names, index: data.index, ...previewSheet(sheet) });
        } catch {
            self.postMessage(null);
        }
    };
}

function drawSheet(view, { names, index, rows, width, left, limited }) {
    const table = document.createElement("table");
    table.setAttribute("aria-label", names[index]);
    const header = rows.findIndex(row => row.filter(Boolean).length > 1);
    const numbers = new Set();
    for (const row of rows) {
        row.forEach((cell, j) => {
            if (cell.numeric) numbers.add(j);
        });
    }
    // On phones, a short specification with one quantity fits as a vertical list.
    const headings = rows[header];
    const asList = width <= 6 && numbers.size === 1 && !numbers.has(left)
        && headings?.filter(Boolean).length === width
        && headings.every(cell => !cell.numeric && cell.text.length < 80);
    if (asList) table.className = "sheet-list";
    for (const [i, row] of rows.entries()) {
        const tr = table.insertRow();
        if (i < header && row[left]) {
            const title = tr.insertCell();
            title.colSpan = width;
            title.className = "sheet-caption";
            title.textContent = row[left].text;
            continue;
        }
        if (asList && i === header) tr.className = "sheet-head";
        for (let j = left; j < left + width; j++) {
            const cell = row[j];
            const element = document.createElement(i === header ? "th" : "td");
            if (i === header) element.scope = "col";
            if (cell?.numeric || (i === header && numbers.has(j))) element.className = "sheet-number";
            if (asList && cell && i > header && j !== left) {
                element.dataset.label = headings[j].text;
            }
            element.textContent = cell?.text || "";
            tr.append(element);
        }
    }
    view.replaceChildren(table);
    if (limited || !rows.length) {
        const note = document.createElement("p");
        note.textContent = limited ? "Показана часть таблицы. Скачайте файл, чтобы увидеть все данные." : "Пустой лист";
        view.prepend(note);
    }
    view.scrollTo(0, 0);
}

export function openTable(container, url, fail) {
    const host = document.createElement("div");
    host.className = "sheet-preview";
    const view = document.createElement("div");
    view.className = "sheet-scroll";
    view.tabIndex = 0;
    const tabs = document.createElement("div");
    tabs.className = "sheet-tabs";
    host.append(view, tabs);
    container.replaceChildren(host);

    const controller = new AbortController();
    const { signal } = controller;
    let worker;
    let timeout;
    function destroy() {
        controller.abort();
        clearTimeout(timeout);
        worker?.terminate();
        host.remove();
    }
    function failed() {
        if (signal.aborted) return;
        destroy();
        fail();
    }

    download(url, signal).then(buffer => {
        if (signal.aborted) return;
        worker = new Worker(import.meta.url, { type: "module" });
        worker.onerror = worker.onmessageerror = failed;
        worker.onmessage = ({ data }) => {
            if (signal.aborted) return;
            clearTimeout(timeout);
            if (!data) return failed();
            if (data.names.length > 1 && !tabs.childElementCount) {
                data.names.forEach((name, index) => {
                    const button = document.createElement("button");
                    button.type = "button";
                    button.textContent = name;
                    button.onclick = () => worker.postMessage({ index });
                    tabs.append(button);
                });
            }
            Array.from(tabs.children).forEach((tab, i) => {
                tab.setAttribute("aria-pressed", String(data.index === i));
            });
            drawSheet(view, data);
        };
        timeout = setTimeout(failed, 15000);
        const extension = new URL(url).pathname.split(".").pop().toLowerCase();
        worker.postMessage({ buffer, extension, index: 0 }, [buffer]);
    }).catch(failed);
    return { destroy };
}
