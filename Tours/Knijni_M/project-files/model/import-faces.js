import earcut from "../lib/blend/earcut.js?v=37ee5cc07f211b0f";

export function triangulateFace(positions, corners, start = 0, end = corners.length) {
    if (end - start > 65536) throw Error("Oversized polygon");
    // Project on the plane with the greatest signed area so walls, floors and
    // oblique concave faces all retain their original winding.
    let x = 0, y = 0, z = 0;
    for (let i = start, j = end - 1; i < end; j = i++) {
        const a = 3 * corners[j], b = 3 * corners[i];
        x += (positions[a + 1] - positions[b + 1]) * (positions[a + 2] + positions[b + 2]);
        y += (positions[a + 2] - positions[b + 2]) * (positions[a] + positions[b]);
        z += (positions[a] - positions[b]) * (positions[a + 1] + positions[b + 1]);
    }
    const axis = Math.abs(x) > Math.abs(y) ? (Math.abs(x) > Math.abs(z) ? 0 : 2)
        : (Math.abs(y) > Math.abs(z) ? 1 : 2);
    const reverse = [x, y, z][axis] < 0;
    const u = (axis + 1) % 3, v = (axis + 2) % 3;
    const xy = [];
    for (let i = start; i < end; ++i) {
        xy.push(positions[3 * corners[i] + u], positions[3 * corners[i] + v]);
    }
    const triangles = earcut(xy);
    return reverse ? triangles.reverse() : triangles;
}
