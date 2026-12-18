export function fileStem() {
    return document.getElementById("filename").textContent.replace(/\.[^.]+$/, "");
}

export function saveFile(blob, name) {
    // Inside a tour the dialog belongs to the top-level page. Keep the
    // download there so closing the file browser cannot revoke it early.
    const host = window.frameElement?.closest("#project-dialog") ?? document.body;
    const owner = host.ownerDocument.defaultView;
    const link = host.ownerDocument.createElement("a");
    const url = owner.URL.createObjectURL(blob);
    link.href = url;
    link.download = name;
    link.hidden = true;
    host.append(link);
    link.click();
    link.remove();
    owner.setTimeout(() => owner.URL.revokeObjectURL(url), 60000);
}
