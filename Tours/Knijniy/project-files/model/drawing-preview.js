import { fileStem, saveFile } from "./save-file.js?v=6ed21fe57cb3714b";
import { drawingInput } from "./drawing-input.js?v=6ed21fe57cb3714b";
import { viewport } from "./drawing-viewport.js?v=6ed21fe57cb3714b";
import { readFrame, applyFrame, centerFor, poseFor } from "./drawing-frame.js?v=6ed21fe57cb3714b";

const get = id => document.getElementById(id);
const names = {top:"Сверху",bottom:"Снизу",front:"Спереди",back:"Сзади",left:"Слева",right:"Справа"};
function bounds(levels) {
    const [x0,x1,y0,y1,z0,z1] = levels;
    const neg = a => a == null ? null : -a;
    return [x0,x1,neg(z1),neg(z0),y0,y1].map(a=>a == null ? null : Math.round(a*1000));
}
function label(view,limits) {
    const text = [names[view] ?? "Параллельная проекция"];
    for (let i=0; i<3; i++) {
        const a = limits[2*i], b = limits[2*i+1];
        if (a == null && b == null) continue;
        const axis = "XYZ"[i];
        const from = a == null ? "" : a.toLocaleString("ru")+" ≤ ";
        const to = b == null ? "" : " ≤ "+b.toLocaleString("ru");
        text.push(from+axis+to+" мм");
    }
    return text.join(" · ");
}
const mime = {
    dwg: "application/acad",
    dxf: "application/dxf",
    pdf: "application/pdf",
    svg: "image/svg+xml",
};

export function setupDrawing(model, lighting, ruler, modelSnap, setView) {
    const download = get("save-drawing"), formatChoice = get("drawing-format");
    const fill = get("drawing-fill"), color = get("drawing-color"), ink = get("drawing-ink");
    const message = get("drawing-message"), title = get("drawing-title");
    const root = get("view"), reset = get("reset");
    const getColor = () => fill.checked ? color.value : null;
    const lineColor = () => ink.checked ? color.value : null;
    const dragging = () => Boolean(get("ranges").querySelector("[data-drag]"));
    let worker, canvas, preview, timer, wanted, active, rendered, saving;
    let originalColor, originalFill, lastView;
    let source, pose, format, emptyRegion = false;
    function moved() {
        if (emptyRegion) {
            emptyRegion = false;
            report("");
        }
    }
    function report(text) {
        message.textContent = text;
        message.toggleAttribute("data-overlay",Boolean(preview));
        message.hidden = !text;
    }
    function sync() {
        const ready = preview && !active && rendered === wanted?.key && !saving;
        download.disabled = !ready;
        formatChoice.disabled = Boolean(saving);
        if (canvas) canvas.setAttribute("aria-busy", String(Boolean(active || rendered!==wanted?.key)));
        get("ruler").disabled = !preview || Boolean(active || rendered!==wanted?.key);
    }
    function save(type) {
        if (!worker || !preview || download.disabled || dragging()) return;
        saving = fileStem()+" — "+title.textContent;
        report("Сохраняю "+type.toUpperCase()+"…");
        sync();
        worker.postMessage({type,key:rendered,color:getColor(),sectionColor:lineColor(),rect:preview.region()});
    }
    download.onclick = () => save(formatChoice.value);
    function paint() {
        preview?.setColors(getColor(),lineColor());
    }
    color.oninput = color.onchange = () => {
        if (!ink.checked && !fill.checked) fill.checked = true;
        paint();
    };
    fill.onchange = ink.onchange = paint;

    function resetPreview() {
        ruler.bind(null);
        preview?.destroy();
        preview = null;
    }
    function fail(error) {
        console.error(error);
        active = rendered = saving = null;
        worker?.terminate();
        worker = null;
        report("Не удалось построить чертёж. Измените срез или выберите другой вид.");
        sync();
    }
    function start() {
        timer = null;
        if (!canvas || active || rendered === wanted.key || dragging()) return;
        const {key,view,limits} = wanted;
        active = key;
        sync();
        report(preview ? "Обновляю чертёж…" : "Строю чертёж…");
        try {
            if (worker) return worker.postMessage({type:"project",key,view,limits});
            worker = new Worker(new URL("./drawing-worker.js?v=6ed21fe57cb3714b",import.meta.url),{type:"module"});
            worker.onmessage = receive;
            worker.onerror = event => fail(event.message);
            const meshes = drawingInput(lighting);
            const buffers = meshes.flatMap(m => [m.positions.buffer,m.indices.buffer,...(m.normals?[m.normals.buffer]:[])]);
            worker.postMessage({type:"project",key,meshes,view,limits},buffers);
        } catch (error) {
            fail(error);
        }
    }

    function receive({data}) {
        if (!canvas) return;
        if (Object.hasOwn(mime,data.type) || data.type === "empty" || (data.type==="error" && data.operation!=="project")) {
            if (Object.hasOwn(mime,data.type)) {
                saveFile(new Blob([data.bytes], {type:mime[data.type]}), saving+"."+data.type);
            }
            if (data.type==="error") console.error(data.message);
            saving = null;
            if (rendered===wanted.key && !active) {
                emptyRegion = data.type==="empty";
                report(emptyRegion ? "В рамке нет объектов. Переместите чертёж." :
                    data.type==="error" ? "Не удалось записать файл." : "");
            }
            sync();
            return;
        }
        active = null;
        // A newer cut may have superseded the one the worker just finished.
        // Never preview or export a stale result under the latest cut label.
        rendered = null;
        if (data.key !== wanted.key) {
            if (!timer) start();
            return;
        }
        if (data.type === "error") return fail(data.message);
        pose = preview?.pose() ?? pose;
        if (wanted.view !== lastView) {
            const center = centerFor(lastView,source.center,pose);
            pose = poseFor(wanted.view,center,pose.scale,pose.width,pose.height);
            pose.moved = true;
            source.center = center;
        }
        const measuring = get("ruler").getAttribute("aria-pressed") === "true";
        resetPreview();
        rendered = data.key;
        lastView = wanted.view;
        if (data.drawing.length) {
            preview = viewport(canvas,data.drawing,getColor(),lineColor(),pose,format,data.rings,moved);
            ruler.bind(preview.ruler);
            report("");
        } else {
            const ctx = canvas.getContext("2d");
            ctx.resetTransform();
            ctx.fillStyle = "white";
            ctx.fillRect(0,0,canvas.width,canvas.height);
            report("В этом срезе нет видимых линий. Измените границы среза.");
        }
        sync();
        if (measuring && preview) get("ruler").click();
    }
    function update() {
        if (!canvas) return;
        const view = lighting.drawingView;
        const limits = bounds(lighting.section.levels);
        const key = JSON.stringify([view,...limits]);
        const wasDragging = root.hasAttribute("data-sliding");
        const sliding = dragging();
        root.toggleAttribute("data-sliding",sliding);
        if (key===wanted?.key && wasDragging===sliding && worker) return;
        const immediate = !wanted || view!==wanted.view || wasDragging;
        wanted = {view,limits,key};
        title.textContent = label(view,limits);
        if (source.perspective && names[view]) title.textContent += " · Орто";
        clearTimeout(timer);
        timer = null;
        sync();
        if (key===rendered && !active) return report("");
        if (sliding) return report("Отпустите ползунок для обновления");
        if (immediate) start();
        else {
            report("Обновляю чертёж…");
            timer = setTimeout(start,120);
        }
    }
    model.addEventListener("drawing-view",update,{signal:lighting.signal});
    model.addEventListener("section-change",update,{signal:lighting.signal});
    function show(w,h) {
        if (canvas) return;
        // Follow the 3D defaults until the user chooses an independent colour.
        if (originalColor!==get("color").value) color.value = originalColor = get("color").value;
        if (originalFill!==get("fill").checked) fill.checked = originalFill = get("fill").checked;
        format = [w,h];
        source = readFrame(model,lighting);
        pose = source.pose;
        lastView = lighting.drawingView = source.view;
        emptyRegion = false;
        ruler.bind(null);
        root.classList.add("drawing");
        reset.title = "Вписать чертёж";
        reset.setAttribute("aria-label",reset.title);
        title.hidden = false;
        model.inert = true;
        canvas = document.createElement("canvas");
        canvas.id = "drawing-canvas";
        canvas.tabIndex = 0;
        canvas.setAttribute("aria-label","Чертёж. Колесо — масштаб, перетаскивание — перемещение. Двойной щелчок — весь чертёж.");
        get("content").append(canvas);
        model.dispatchEvent(new Event("drawing-view"));
    }
    function hide() {
        if (!canvas) return;
        pose = preview?.pose() ?? pose;
        clearTimeout(timer);
        worker?.terminate();
        worker = wanted = rendered = active = saving = timer = null;
        resetPreview();
        canvas.remove();
        canvas = null;
        report("");
        get("ruler").disabled = false;
        if (!lighting.signal.aborted) ruler.bind(modelSnap);
        title.hidden = true;
        reset.title = "Исходный ракурс";
        reset.setAttribute("aria-label",reset.title);
        model.inert = false;
        root.classList.remove("drawing");
        root.removeAttribute("data-sliding");
        lighting.drawingView = null;
        if (lighting.signal.aborted) return;
        if (pose.moved || lastView!==source.view) applyFrame(model,lighting,source,lastView,pose,setView);
        model.dispatchEvent(new Event("drawing-view"));
    }
    return {show,hide,fit:() => preview?.fit()};
}
