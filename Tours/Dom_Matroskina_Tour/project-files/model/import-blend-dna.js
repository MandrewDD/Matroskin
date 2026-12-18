// Blender serializes each file's C structure layout in its SDNA block.
// Pointers are opaque 64-bit keys. DATA block keys are local to the owning ID
// and can recur even on the next mesh in the same file.
const decoder = new TextDecoder();
const maxBytes = 512 * 1024 * 1024;

function check(valid) {
    if (!valid) throw new Error("Invalid or unsupported Blender file.");
}

async function unpack(input) {
    const bytes = new Uint8Array(input);
    check(bytes.length <= maxBytes);
    if (new DataView(input).getUint32(0, true) !== 0xfd2fb528) return input;
    const { Decompress } = await import("../lib/blend/fzstd.js?v=37ee5cc07f211b0f");
    let size = 0;
    const chunks = [];
    const stream = new Decompress(chunk => {
        size += chunk.length;
        check(size <= maxBytes && chunks.length < 65536);
        chunks.push(chunk);
    });
    stream.push(bytes, true);
    const result = new Uint8Array(size);
    let at = 0;
    for (const chunk of chunks) {
        result.set(chunk, at);
        at += chunk.length;
    }
    return result.buffer;
}

function readSchema(view) {
    check(view.byteLength <= 4 * 1024 * 1024);
    const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
    let pos = 0;
    function marker(name) {
        pos = (pos + 3) & ~3;
        check(decoder.decode(bytes.subarray(pos, pos + name.length)) === name);
        pos += name.length;
    }
    function count() {
        const n = view.getUint32(pos, true);
        pos += 4;
        check(n <= 65536);
        return n;
    }
    function short() {
        pos += 2;
        return view.getUint16(pos - 2, true);
    }
    function string() {
        const end = bytes.indexOf(0, pos);
        check(end >= pos && end - pos <= 1024);
        const text = decoder.decode(bytes.subarray(pos, end));
        pos = end + 1;
        return text;
    }

    marker("SDNANAME");
    const names = Array.from({ length: count() }, string);
    marker("TYPE");
    const types = Array.from({ length: count() }, () => ({ name: string() }));
    marker("TLEN");
    for (const type of types) type.size = short();
    marker("STRC");
    const structs = [];
    let remainingFields = 65536;
    for (let n = count(); n > 0; --n) {
        const type = types[short()];
        check(type && !type.fields);
        type.fields = new Map();
        let offset = 0;
        for (let k = short(); k > 0; --k) {
            const field = types[short()], name = names[short()];
            check(field && name && --remainingFields >= 0);
            const pointer = name.includes("*");
            let size = pointer ? 8 : field.size;
            for (const match of name.matchAll(/\[(\d+)\]/g)) size *= Number(match[1]);
            check(offset + size <= type.size);
            type.fields.set(name.split("[", 1)[0].replace(/^\*+/, ""), { field, offset, size, pointer });
            offset += size;
        }
        structs.push(type);
    }
    return structs;
}

class Record {
    constructor(view, type, ids, local) {
        Object.assign(this, { view, type, ids, local });
    }

    field(name) {
        const descriptor = this.type.fields?.get(name);
        if (!descriptor) return;
        const { field, offset, size } = descriptor;
        check(offset + size <= this.view.byteLength);
        const view = new DataView(this.view.buffer, this.view.byteOffset + offset, size);
        return new Record(view, field, this.ids, this.local);
    }

    link(name, owner = this) {
        const descriptor = this.type.fields?.get(name);
        if (!descriptor?.pointer) return;
        const key = this.view.getBigUint64(descriptor.offset, true);
        if (key) return owner.local.get(key) ?? this.ids.get(key);
    }

    int(name) {
        const value = this.field(name)?.view;
        if (!value) return 0;
        if (value.byteLength === 1) return value.getUint8(0);
        if (value.byteLength === 2) return value.getInt16(0, true);
        return value.getInt32(0, true);
    }

    floats(name, count) {
        const { view } = this.field(name);
        return Array.from({ length: count }, (_, i) => view.getFloat32(i * 4, true));
    }

    text() {
        const { buffer, byteOffset, byteLength } = this.view;
        const bytes = new Uint8Array(buffer, byteOffset, Math.min(256, byteLength));
        const end = bytes.indexOf(0);
        return decoder.decode(end < 0 ? bytes : bytes.subarray(0, end));
    }

    *items(count) {
        const { size } = this.type;
        check(size && count >= 0 && count <= 65536 && count * size <= this.view.byteLength);
        for (let i = 0; i < count; ++i) {
            const view = new DataView(this.view.buffer, this.view.byteOffset + i * size, size);
            yield new Record(view, this.type, this.ids, this.local);
        }
    }
}

export async function readBlocks(input) {
    const buffer = await unpack(input);
    const header = decoder.decode(new Uint8Array(buffer, 0, 17));
    const current = /^BLENDER17-01v\d{4}$/.test(header);
    check(current || /^BLENDER-v\d{3}/.test(header));
    const view = new DataView(buffer);
    const blocks = [], ids = new Map();
    let pos = current ? 17 : 12;
    let local, schema;
    while (pos < buffer.byteLength) {
        const code = decoder.decode(new Uint8Array(buffer, pos, 4));
        if (code === "ENDB") break;
        const key = view.getBigUint64(pos + 8, true);
        const dna = view.getUint32(pos + (current ? 4 : 16), true);
        const size = current ? Number(view.getBigUint64(pos + 16, true)) : view.getUint32(pos + 4, true);
        pos += current ? 32 : 24;
        const payload = new DataView(buffer, pos, size);
        pos += size;
        if (code === "DNA1") {
            schema = readSchema(payload);
            break;
        }
        check(blocks.length < 1000000);
        if (code !== "DATA") local = new Map();
        check(local);
        const record = new Record(payload, dna, ids, local);
        blocks.push(record);
        (code === "DATA" ? local : ids).set(key, record);
    }
    check(schema);
    for (const block of blocks) {
        block.type = schema[block.type];
        check(block.type);
    }
    return blocks;
}
