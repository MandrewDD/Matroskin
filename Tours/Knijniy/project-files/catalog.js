function visible(path) {
    return typeof path === "string" && !/[\\:\x00-\x1f]/.test(path) && path.split("/").every(
        part => part && !/^(?:\.|~\$|desktop\.ini$|thumbs\.db$)/i.test(part),
    );
}

export async function readIndex(snapshot) {
    // A raw Liquid template on a plain HTTP server is expected. Only a built
    // Pages array supersedes the export, including when that array is empty.
    let paths = snapshot;
    try {
        const response = await fetch(new URL("pages.json", import.meta.url), { cache: "no-cache" });
        if (response.ok) {
            const published = await response.json();
            if (Array.isArray(published)) paths = published;
        }
    } catch {
        // Non-Jekyll host or offline copy.
    }
    if (paths === undefined) {
        const response = await fetch(new URL("../tour.json", import.meta.url));
        if (!response.ok) throw new Error("Missing tour index.");
        paths = (await response.json()).projectFiles;
    }
    return Array.isArray(paths) ? [...new Set(paths.filter(visible))] : [];
}

export function encodePath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
}

export function sourceURL(path) {
    if (!visible(path)) throw new Error("Invalid project file path.");
    return new URL("../ProjectFiles/" + encodePath(path), import.meta.url).href;
}

export function fileBrowser(paths) {
    const previews = new Map();
    for (const path of paths) {
        const match = /^(.*)\.preview\.(pdf|svg|png|jpe?g|webp)$/i.exec(path);
        if (match) previews.set(match[1], path);
    }
    const files = new Map();
    const folders = new Map([["", []]]);
    const hidden = new Set();
    for (const path of paths) {
        const name = path.split("/").pop();
        const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
        const companion = previews.get(path.replace(/\.[^./]+$/, ""));
        const preview = companion && !/^(png|jpe?g|webp|gif|avif|bmp|svg|pdf|glb|xlsx?|ods|csv|tsv)$/.test(ext)
            ? companion : path;
        if (preview !== path) hidden.add(preview);
        files.set(path, { name, path, preview });
    }
    for (const item of files.values()) {
        if (hidden.has(item.path)) {
            files.delete(item.path);
            continue;
        }
        let parent = "";
        for (const name of item.path.split("/").slice(0, -1)) {
            const path = parent ? parent + "/" + name : name;
            if (!folders.has(path)) {
                folders.get(parent).push({ name, path, directory: true });
                folders.set(path, []);
            }
            parent = path;
        }
        item.parent = parent;
        folders.get(parent).push(item);
    }
    return { files, folders };
}
