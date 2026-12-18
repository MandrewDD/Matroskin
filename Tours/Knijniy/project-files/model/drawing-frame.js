// Screen right, up, and the direction toward the camera, in Blender axes.
export const axes = {
    top: [1,2,3], bottom: [1,-2,-3], front: [1,3,-2],
    back: [-1,3,2], left: [-2,3,-1], right: [2,3,1],
};

export function basisFor(view) {
    if (typeof view !== "string") return view;
    return axes[view].map(axis => [1,2,3].map(i => i===Math.abs(axis) ? Math.sign(axis) : 0));
}

export function projectPoint(basis, point) {
    return basis.map(row => row[0]*point[0]+row[1]*point[1]+row[2]*point[2]);
}

export function frameSize(width,height,w,h) {
    const ratio = Math.min(width/w,height/h);
    return [w*ratio,h*ratio];
}

export function regionOf({x,y,scale,width,height},[w,h]) {
    const u = width/2-x, v = y-height/2;
    return [(u-w/2)/scale,(u+w/2)/scale,(v-h/2)/scale,(v+h/2)/scale];
}

export function poseFor(view,center,scale,width,height) {
    const [u,v] = projectPoint(basisFor(view),center);
    return {x:width/2-u*scale,y:height/2+v*scale,scale,width,height};
}

export function centerFor(view,center,pose) {
    const basis = basisFor(view);
    const depth = projectPoint(basis,center)[2];
    const u = (pose.width/2-pose.x)/pose.scale, v = (pose.y-pose.height/2)/pose.scale;
    return [0,1,2].map(i => basis[0][i]*u+basis[1][i]*v+basis[2][i]*depth);
}

export function readFrame(model,lighting) {
    const {target} = lighting.scene;
    const camera = lighting.displayCamera();
    const width = model.clientWidth, height = model.clientHeight;
    camera.updateWorldMatrix(true,false);
    target.updateWorldMatrix(true,false);
    const m = camera.matrixWorldInverse.clone().multiply(target.matrixWorld).elements;
    const basis = [0,1,2].map(i => [m[i],-m[i+8],m[i+4]]);
    // The tiny tilt at an orbit pole is for the 3D controller only.
    const view = Object.keys(axes).find(name => basisFor(name).every((row,i) =>
        row.every((v,k) => Math.abs(v-basis[i][k])<.00001))) ?? basis;
    const focus = lighting.scene.getDynamicTarget();
    const center = [1000*focus.x,-1000*focus.z,1000*focus.y];
    const radius = camera.position.length();
    const half = camera.projectionMatrixInverse.elements[5]*(camera.isOrthographicCamera ? 1 : radius);
    const scale = height/(2000*half);
    const pose = {x:width/2+1000*scale*m[12],y:height/2-1000*scale*m[13],scale,width,height};
    return {view,center,pose,radius,perspective:!camera.isOrthographicCamera};
}

// Preserve the depth of the orbit target rather than moving it to the
// projection plane. A pan in the drawing therefore stays a pan in 3D.
export function applyFrame(model,lighting,source,view,pose,setView) {
    const {scene} = lighting;
    const center = centerFor(view,source.center,pose);
    if (view!==source.view) setView(view);
    scene.setTarget(center[0]/1000,center[2]/1000,-center[1]/1000);
    const half = pose.height/(2000*pose.scale*source.radius);
    const degrees = 360/Math.PI*Math.atan(half);
    const current = model.getFieldOfView();
    if (Math.abs(current-degrees)>1e-6) {
        const adjust = Math.max(1,scene.idealAspect/scene.aspect);
        const fov = 360/Math.PI*Math.atan(half/adjust);
        if (degrees < model.getMinimumFieldOfView()) model.minFieldOfView = Math.max(.001,degrees*.99)+"deg";
        if (degrees > model.getMaximumFieldOfView()) model.maxFieldOfView = Math.min(179,fov*1.01)+"deg";
        model.fieldOfView = fov+"deg";
        model.requestUpdate("fieldOfView");
    }
    model.jumpCameraToGoal();
}
