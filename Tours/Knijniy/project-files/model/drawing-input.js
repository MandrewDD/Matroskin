// Snapshot only the source model. Section caps, shadows and the camera's
// pan transform are outside scene.model or cancelled by the inverse below.
export function drawingInput({ scene }) {
    scene.target.updateWorldMatrix(true, true);
    const inverse = scene.target.matrixWorld.clone().invert();
    const point = scene.target.position.clone();
    const meshes = [];
    scene.model.traverseVisible(mesh => {
        if (!mesh.isMesh || mesh.material?.visible === false) return;
        const { attributes, index, drawRange } = mesh.geometry;
        const count = index?.count ?? attributes.position.count;
        const start = drawRange.start, end = Math.min(count, start + drawRange.count);
        if (end - start < 3) return;
        const base = inverse.clone().multiply(mesh.matrixWorld);
        const matrix = base.clone();
        const instance = base.clone();
        for (let k = 0; k < (mesh.isInstancedMesh ? mesh.count : 1); k++) {
            if (mesh.isInstancedMesh) {
                mesh.getMatrixAt(k, instance);
                matrix.multiplyMatrices(base, instance);
            }
            const det = matrix.determinant();
            if (!det) continue;
            const size = 3 * attributes.position.count;
            const positions = new Float64Array(size);
            // Deformed meshes lack rigid vertex normals. Let the drawing
            // kernel use geometric normals in that case.
            const rigid = !mesh.isSkinnedMesh && !mesh.morphTargetInfluences?.some(Boolean);
            const normals = rigid && attributes.normal ? new Float32Array(size) : null;
            const normalMatrix = normals && matrix.clone().invert().transpose();
            for (let i = 0, j = 0; i < size; i += 3, j++) {
                mesh.getVertexPosition(j, point).applyMatrix4(matrix);
                // glTF metres -> Blender millimetres, as in the section sliders.
                positions[i] = point.x * 1000;
                positions[i + 1] = -point.z * 1000;
                positions[i + 2] = point.y * 1000;
                if (normals) {
                    point.fromBufferAttribute(attributes.normal, j).transformDirection(normalMatrix);
                    normals[i] = point.x;
                    normals[i + 1] = -point.z;
                    normals[i + 2] = point.y;
                }
            }
            // Transfer independent buffers to the worker. A mirrored instance
            // must keep its original outward orientation after transformation.
            const indices = new Uint32Array(3 * Math.floor((end - start) / 3));
            for (let i = 0; i < indices.length; i++) {
                indices[i] = index ? index.getX(start + i) : start + i;
            }
            if (det < 0) {
                for (let i = 0; i < indices.length; i += 3) {
                    const b = indices[i + 1];
                    indices[i + 1] = indices[i + 2];
                    indices[i + 2] = b;
                }
            }
            meshes.push({ positions, indices, normals });
        }
    });
    return meshes;
}
