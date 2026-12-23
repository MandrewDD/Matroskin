var Fa=1;var Ua=3,or=0,Na=1;var Oa=1;var Ba=100;var za=204,ka=205;var Os=0,Bs=1,zs=2,Bi=3,ks=4,Vs=5,Gs=6,Hs=7,ri=0,Va=1,Ga=2;var lr=1,cr=2,hr=3,ur=4,fr=5,dr=6,pr=7,Ws="attached",Ha="detached",mr=300;var Wa=302,gr=303;var me=1e3,ie=1001,zn=1002,Xs=1003;var Xa=1006;var qa=1008;var _r=1009;var xr=1015;var yr=1023;var kn=2300,zi=2301,Ui=2302,qs=2303,Ys=2400,Zs=2401,Js=2402,Ya=2500;var is=0;var Kt="",G="srgb",Ct="srgb-linear",Ks="linear",Ni="srgb";var Oi=7680;var Za=519;var Ja=35044;var Ie=2e3,Vn=2001;function Io(u){for(let t=u.length-1;t>=0;--t)if(u[t]>=65535)return!0;return!1}function Lo(u){return ArrayBuffer.isView(u)&&!(u instanceof DataView)}function ki(u){return document.createElementNS("http://www.w3.org/1999/xhtml",u)}var Jr={},Vi=null;function Ka(u){let t=u[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=u[1];e&&e.isStackTrace?u[0]+=" "+e.getLocation():u[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return u}function nt(...u){u=Ka(u);let t="THREE."+u.shift();if(Vi)Vi("warn",t,...u);else{let e=u[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...u)}}function lt(...u){u=Ka(u);let t="THREE."+u.shift();if(Vi)Vi("error",t,...u);else{let e=u[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...u)}}function pn(...u){let t=u.join(" ");t in Jr||(Jr[t]=!0,nt(...u))}var Do={[Os]:Os,[zs]:Gs,[ks]:ks,[Bi]:Vs,[Bs]:Bs,[Gs]:zs,[Hs]:Hs,[Vs]:Bi},Le=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kr=1234567,On=Math.PI/180,_n=180/Math.PI;function ke(){let u=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[u&255]+Tt[u>>8&255]+Tt[u>>16&255]+Tt[u>>24&255]+"-"+Tt[t&255]+Tt[t>>8&255]+"-"+Tt[t>>16&15|64]+Tt[t>>24&255]+"-"+Tt[e&63|128]+Tt[e>>8&255]+"-"+Tt[e>>16&255]+Tt[e>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function V(u,t,e){return Math.max(t,Math.min(e,u))}function vr(u,t){return(u%t+t)%t}function Fo(u,t,e,n,i){return n+(u-t)*(i-n)/(e-t)}function Uo(u,t,e){return u!==t?(e-u)/(t-u):0}function Bn(u,t,e){return(1-e)*u+e*t}function No(u,t,e,n){return Bn(u,t,1-Math.exp(-e*n))}function Oo(u,t=1){return t-Math.abs(vr(u,t*2)-t)}function Bo(u,t,e){return u<=t?0:u>=e?1:(u=(u-t)/(e-t),u*u*(3-2*u))}function zo(u,t,e){return u<=t?0:u>=e?1:(u=(u-t)/(e-t),u*u*u*(u*(u*6-15)+10))}function ko(u,t){return u+Math.floor(Math.random()*(t-u+1))}function Vo(u,t){return u+Math.random()*(t-u)}function Go(u){return u*(.5-Math.random())}function Ho(u){u!==void 0&&(Kr=u);let t=Kr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wo(u){return u*On}function Xo(u){return u*_n}function qo(u){return u>0&&Number.isInteger(u)&&2**Math.round(Math.log2(u))===u}function Yo(u){return Math.pow(2,Math.ceil(Math.log(u)/Math.LN2))}function $a(u){return Math.pow(2,Math.floor(Math.log(u)/Math.LN2))}function Zo(u,t,e,n,i){let s=Math.cos,r=Math.sin,a=s(e/2),o=r(e/2),c=s((t+n)/2),h=r((t+n)/2),l=s((t-n)/2),d=r((t-n)/2),f=s((n-t)/2),p=r((n-t)/2);switch(i){case"XYX":u.set(a*h,o*l,o*d,a*c);break;case"YZY":u.set(o*d,a*h,o*l,a*c);break;case"ZXZ":u.set(o*l,o*d,a*h,a*c);break;case"XZX":u.set(a*h,o*p,o*f,a*c);break;case"YXY":u.set(o*f,a*h,o*p,a*c);break;case"ZYZ":u.set(o*p,o*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sr(u){switch(u.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ja(u,t){if(t.constructor===Float32Array)return u;let e=Sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(u/e,-1)}function Qa(u,t){if(t.constructor===Float32Array)return u;let e=Sr(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(u*e)}var At={DEG2RAD:On,RAD2DEG:_n,generateUUID:ke,clamp:V,euclideanModulo:vr,mapLinear:Fo,inverseLerp:Uo,lerp:Bn,damp:No,pingpong:Oo,smoothstep:Bo,smootherstep:zo,randInt:ko,randFloat:Vo,randFloatSpread:Go,seededRandom:Ho,degToRad:Wo,radToDeg:Xo,isPowerOfTwo:qo,ceilPowerOfTwo:Yo,floorPowerOfTwo:$a,setQuaternionFromProperEuler:Zo,normalize:Qa,denormalize:ja},H=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=V(this.x,t.x,e.x),this.y=V(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=V(this.x,t,e),this.y=V(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(V(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],c=n[i+1],h=n[i+2],l=n[i+3],d=s[r+0],f=s[r+1],p=s[r+2],m=s[r+3];if(l!==m||o!==d||c!==f||h!==p){let _=o*d+c*f+h*p+l*m;_<0&&(d=-d,f=-f,p=-p,m=-m,_=-_);let y=1-a;if(_<.9995){let S=Math.acos(_),g=Math.sin(S);y=Math.sin(y*S)/g,a=Math.sin(a*S)/g,o=o*y+d*a,c=c*y+f*a,h=h*y+p*a,l=l*y+m*a}else{o=o*y+d*a,c=c*y+f*a,h=h*y+p*a,l=l*y+m*a;let S=1/Math.sqrt(o*o+c*c+h*h+l*l);o*=S,c*=S,h*=S,l*=S}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],h=n[i+3],l=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+h*l+o*f-c*d,t[e+1]=o*p+h*d+c*l-a*f,t[e+2]=c*p+h*f+a*d-o*l,t[e+3]=h*p-a*l-o*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,o=Math.sin,c=a(n/2),h=a(i/2),l=a(s/2),d=o(n/2),f=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=d*h*l+c*f*p,this._y=c*f*l-d*h*p,this._z=c*h*p+d*f*l,this._w=c*h*l-d*f*p;break;case"YXZ":this._x=d*h*l+c*f*p,this._y=c*f*l-d*h*p,this._z=c*h*p-d*f*l,this._w=c*h*l+d*f*p;break;case"ZXY":this._x=d*h*l-c*f*p,this._y=c*f*l+d*h*p,this._z=c*h*p+d*f*l,this._w=c*h*l-d*f*p;break;case"ZYX":this._x=d*h*l-c*f*p,this._y=c*f*l+d*h*p,this._z=c*h*p-d*f*l,this._w=c*h*l+d*f*p;break;case"YZX":this._x=d*h*l+c*f*p,this._y=c*f*l+d*h*p,this._z=c*h*p-d*f*l,this._w=c*h*l-d*f*p;break;case"XZY":this._x=d*h*l-c*f*p,this._y=c*f*l-d*h*p,this._z=c*h*p+d*f*l,this._w=c*h*l+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],l=e[10],d=n+a+l;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>l){let f=2*Math.sqrt(1+n-a-l);this._w=(h-o)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>l){let f=2*Math.sqrt(1+a-n-l);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+l-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(V(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-s*o,this._y=i*h+r*o+s*a-n*c,this._z=s*h+r*c+n*o-i*a,this._w=r*h-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let o=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($r.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($r.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,o=t.w,c=2*(r*i-a*n),h=2*(a*e-s*i),l=2*(s*n-r*e);return this.x=e+o*c+r*l-a*h,this.y=n+o*h+a*c-s*l,this.z=i+o*l+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=V(this.x,t.x,e.x),this.y=V(this.y,t.y,e.y),this.z=V(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=V(this.x,t,e),this.y=V(this.y,t,e),this.z=V(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ps.copy(this).projectOnVector(t),this.sub(ps)}reflect(t){return this.sub(ps.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(V(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ps=new T,$r=new ot,z=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,o,c)}set(t,e,n,i,s,r,a,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],h=n[4],l=n[7],d=n[2],f=n[5],p=n[8],m=i[0],_=i[3],y=i[6],S=i[1],g=i[4],x=i[7],v=i[2],M=i[5],b=i[8];return s[0]=r*m+a*S+o*v,s[3]=r*_+a*g+o*M,s[6]=r*y+a*x+o*b,s[1]=c*m+h*S+l*v,s[4]=c*_+h*g+l*M,s[7]=c*y+h*x+l*b,s[2]=d*m+f*S+p*v,s[5]=d*_+f*g+p*M,s[8]=d*y+f*x+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*o+i*s*c-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],h=t[8],l=h*r-a*c,d=a*o-h*s,f=c*s-r*o,p=e*l+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=l*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*r)*m,t[3]=d*m,t[4]=(h*e-i*o)*m,t[5]=(i*s-a*e)*m,t[6]=f*m,t[7]=(n*o-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+t,-i*c,i*o,-i*(-c*r+o*a)+a+e,0,0,1),this}scale(t,e){return pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ms.makeScale(t,e)),this}rotate(t){return pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ms.makeRotation(-t)),this}translate(t,e){return pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ms.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ms=new z,jr=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qr=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jo(){let u={enabled:!0,workingColorSpace:Ct,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ni&&(i.r=pe(i.r),i.g=pe(i.g),i.b=pe(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ni&&(i.r=mn(i.r),i.g=mn(i.g),i.b=mn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kt?Ks:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return u.define({[Ct]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:jr,fromXYZ:Qr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:G},outputColorSpaceConfig:{drawingBufferColorSpace:G}},[G]:{primaries:t,whitePoint:n,transfer:Ni,toXYZ:jr,fromXYZ:Qr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:G}}}),u}var ht=Jo();function pe(u){return u<.04045?u*.0773993808:Math.pow(u*.9478672986+.0521327014,2.4)}function mn(u){return u<.0031308?u*12.92:1.055*Math.pow(u,.41666)-.055}var nn,Gi=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nn===void 0&&(nn=ki("canvas")),nn.width=t.width,nn.height=t.height;let i=nn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=nn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ki("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=pe(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pe(e[n]/255)*255):e[n]=pe(e[n]);return{data:e,width:t.width,height:t.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ko=0,Hi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ko++}),this.uuid=ke(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(gs(i[r].image)):s.push(gs(i[r]))}else s=gs(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function gs(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap?Gi.getDataURL(u):u.data?{data:Array.from(u.data),width:u.width,height:u.height,type:u.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var $o=0,_s=new T,Nt=class u extends Le{constructor(t=u.DEFAULT_IMAGE,e=u.DEFAULT_MAPPING,n=ie,i=ie,s=Xa,r=qa,a=yr,o=_r,c=u.DEFAULT_ANISOTROPY,h=Kt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$o++}),this.uuid=ke(),this.name="",this.source=new Hi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_s).x}get height(){return this.source.getSize(_s).y}get depth(){return this.source.getSize(_s).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case me:t.x=t.x-Math.floor(t.x);break;case ie:t.x=t.x<0?0:1;break;case zn:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case me:t.y=t.y-Math.floor(t.y);break;case ie:t.y=t.y<0?0:1;break;case zn:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=mr;Nt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,o=t.elements,c=o[0],h=o[4],l=o[8],d=o[1],f=o[5],p=o[9],m=o[2],_=o[6],y=o[10];if(Math.abs(h-d)<.01&&Math.abs(l-m)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(l+m)<.1&&Math.abs(p+_)<.1&&Math.abs(c+f+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(c+1)/2,x=(f+1)/2,v=(y+1)/2,M=(h+d)/4,b=(l+m)/4,w=(p+_)/4;return g>x&&g>v?g<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(g),i=M/n,s=b/n):x>v?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=M/i,s=w/i):v<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(v),n=b/s,i=w/s),this.set(n,i,s,e),this}let S=Math.sqrt((_-p)*(_-p)+(l-m)*(l-m)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(_-p)/S,this.y=(l-m)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=V(this.x,t.x,e.x),this.y=V(this.y,t.y,e.y),this.z=V(this.z,t.z,e.z),this.w=V(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=V(this.x,t,e),this.y=V(this.y,t,e),this.z=V(this.z,t,e),this.w=V(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var U=class u{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,c,h,l,d,f,p,m,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,o,c,h,l,d,f,p,m,_)}set(t,e,n,i,s,r,a,o,c,h,l,d,f,p,m,_){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=i,y[1]=s,y[5]=r,y[9]=a,y[13]=o,y[2]=c,y[6]=h,y[10]=l,y[14]=d,y[3]=f,y[7]=p,y[11]=m,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new u().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/sn.setFromMatrixColumn(t,0).length(),s=1/sn.setFromMatrixColumn(t,1).length(),r=1/sn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){let d=r*h,f=r*l,p=a*h,m=a*l;e[0]=o*h,e[4]=-o*l,e[8]=c,e[1]=f+p*c,e[5]=d-m*c,e[9]=-a*o,e[2]=m-d*c,e[6]=p+f*c,e[10]=r*o}else if(t.order==="YXZ"){let d=o*h,f=o*l,p=c*h,m=c*l;e[0]=d+m*a,e[4]=p*a-f,e[8]=r*c,e[1]=r*l,e[5]=r*h,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=r*o}else if(t.order==="ZXY"){let d=o*h,f=o*l,p=c*h,m=c*l;e[0]=d-m*a,e[4]=-r*l,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*h,e[9]=m-d*a,e[2]=-r*c,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let d=r*h,f=r*l,p=a*h,m=a*l;e[0]=o*h,e[4]=p*c-f,e[8]=d*c+m,e[1]=o*l,e[5]=m*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let d=r*o,f=r*c,p=a*o,m=a*c;e[0]=o*h,e[4]=m-d*l,e[8]=p*l+f,e[1]=l,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*l+p,e[10]=d-m*l}else if(t.order==="XZY"){let d=r*o,f=r*c,p=a*o,m=a*c;e[0]=o*h,e[4]=-l,e[8]=c*h,e[1]=d*l+m,e[5]=r*h,e[9]=f*l-p,e[2]=p*l-f,e[6]=a*h,e[10]=m*l+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jo,t,Qo)}lookAt(t,e,n){let i=this.elements;return Ft.subVectors(t,e),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),we.crossVectors(n,Ft),we.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),we.crossVectors(n,Ft)),we.normalize(),ci.crossVectors(Ft,we),i[0]=we.x,i[4]=ci.x,i[8]=Ft.x,i[1]=we.y,i[5]=ci.y,i[9]=Ft.y,i[2]=we.z,i[6]=ci.z,i[10]=Ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],h=n[1],l=n[5],d=n[9],f=n[13],p=n[2],m=n[6],_=n[10],y=n[14],S=n[3],g=n[7],x=n[11],v=n[15],M=i[0],b=i[4],w=i[8],A=i[12],E=i[1],C=i[5],R=i[9],P=i[13],I=i[2],L=i[6],O=i[10],$=i[14],q=i[3],Y=i[7],J=i[11],j=i[15];return s[0]=r*M+a*E+o*I+c*q,s[4]=r*b+a*C+o*L+c*Y,s[8]=r*w+a*R+o*O+c*J,s[12]=r*A+a*P+o*$+c*j,s[1]=h*M+l*E+d*I+f*q,s[5]=h*b+l*C+d*L+f*Y,s[9]=h*w+l*R+d*O+f*J,s[13]=h*A+l*P+d*$+f*j,s[2]=p*M+m*E+_*I+y*q,s[6]=p*b+m*C+_*L+y*Y,s[10]=p*w+m*R+_*O+y*J,s[14]=p*A+m*P+_*$+y*j,s[3]=S*M+g*E+x*I+v*q,s[7]=S*b+g*C+x*L+v*Y,s[11]=S*w+g*R+x*O+v*J,s[15]=S*A+g*P+x*$+v*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],c=t[13],h=t[2],l=t[6],d=t[10],f=t[14],p=t[3],m=t[7],_=t[11],y=t[15],S=o*f-c*d,g=a*f-c*l,x=a*d-o*l,v=r*f-c*h,M=r*d-o*h,b=r*l-a*h;return e*(m*S-_*g+y*x)-n*(p*S-_*v+y*M)+i*(p*g-m*v+y*b)-s*(p*x-m*M+_*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-n*(s*h-a*o)+i*(s*c-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],h=t[8],l=t[9],d=t[10],f=t[11],p=t[12],m=t[13],_=t[14],y=t[15],S=e*a-n*r,g=e*o-i*r,x=e*c-s*r,v=n*o-i*a,M=n*c-s*a,b=i*c-s*o,w=h*m-l*p,A=h*_-d*p,E=h*y-f*p,C=l*_-d*m,R=l*y-f*m,P=d*y-f*_,I=S*P-g*R+x*C+v*E-M*A+b*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return t[0]=(a*P-o*R+c*C)*L,t[1]=(i*R-n*P-s*C)*L,t[2]=(m*b-_*M+y*v)*L,t[3]=(d*M-l*b-f*v)*L,t[4]=(o*E-r*P-c*A)*L,t[5]=(e*P-i*E+s*A)*L,t[6]=(_*x-p*b-y*g)*L,t[7]=(h*b-d*x+f*g)*L,t[8]=(r*R-a*E+c*w)*L,t[9]=(n*E-e*R-s*w)*L,t[10]=(p*M-m*x+y*S)*L,t[11]=(l*x-h*M-f*S)*L,t[12]=(a*A-r*C-o*w)*L,t[13]=(e*C-n*A+i*w)*L,t[14]=(m*g-p*v-_*S)*L,t[15]=(h*v-l*g+d*S)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,o=t.z,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,h*a+n,h*o-i*r,0,c*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,c=s+s,h=r+r,l=a+a,d=s*c,f=s*h,p=s*l,m=r*h,_=r*l,y=a*l,S=o*c,g=o*h,x=o*l,v=n.x,M=n.y,b=n.z;return i[0]=(1-(m+y))*v,i[1]=(f+x)*v,i[2]=(p-g)*v,i[3]=0,i[4]=(f-x)*M,i[5]=(1-(d+y))*M,i[6]=(_+S)*M,i[7]=0,i[8]=(p+g)*b,i[9]=(_-S)*b,i[10]=(1-(d+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=sn.set(i[0],i[1],i[2]).length(),a=sn.set(i[4],i[5],i[6]).length(),o=sn.set(i[8],i[9],i[10]).length();s<0&&(r=-r),qt.copy(this);let c=1/r,h=1/a,l=1/o;return qt.elements[0]*=c,qt.elements[1]*=c,qt.elements[2]*=c,qt.elements[4]*=h,qt.elements[5]*=h,qt.elements[6]*=h,qt.elements[8]*=l,qt.elements[9]*=l,qt.elements[10]*=l,e.setFromRotationMatrix(qt),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=Ie,o=!1){let c=this.elements,h=2*s/(e-t),l=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(o)p=s/(r-s),m=r*s/(r-s);else if(a===Ie)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Vn)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Ie,o=!1){let c=this.elements,h=2/(e-t),l=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(o)p=1/(r-s),m=r/(r-s);else if(a===Ie)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===Vn)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=l,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},sn=new T,qt=new U,jo=new T(0,0,0),Qo=new T(1,1,1),we=new T,ci=new T,Ft=new T,ta=new U,ea=new ot,ut=class u{constructor(t=0,e=0,n=0,i=u.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],h=i[9],l=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-V(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-l,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-V(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ta.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ta,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ea.setFromEuler(this),this.setFromQuaternion(ea,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ut.DEFAULT_ORDER="XYZ";var Wi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tl=0,na=new T,rn=new ot,le=new U,hi=new T,Rn=new T,el=new T,nl=new ot,ia=new T(1,0,0),sa=new T(0,1,0),ra=new T(0,0,1),aa={type:"added"},il={type:"removed"},an={type:"childadded",child:null},xs={type:"childremoved",child:null},st=class u extends Le{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tl++}),this.uuid=ke(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=u.DEFAULT_UP.clone();let t=new T,e=new ut,n=new ot,i=new T(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new z}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=u.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=u.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rn.setFromAxisAngle(t,e),this.quaternion.multiply(rn),this}rotateOnWorldAxis(t,e){return rn.setFromAxisAngle(t,e),this.quaternion.premultiply(rn),this}rotateX(t){return this.rotateOnAxis(ia,t)}rotateY(t){return this.rotateOnAxis(sa,t)}rotateZ(t){return this.rotateOnAxis(ra,t)}translateOnAxis(t,e){return na.copy(t).applyQuaternion(this.quaternion),this.position.add(na.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ia,t)}translateY(t){return this.translateOnAxis(sa,t)}translateZ(t){return this.translateOnAxis(ra,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(le.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hi.copy(t):hi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?le.lookAt(Rn,hi,this.up):le.lookAt(hi,Rn,this.up),this.quaternion.setFromRotationMatrix(le),i&&(le.extractRotation(i.matrixWorld),rn.setFromRotationMatrix(le),this.quaternion.premultiply(rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(aa),an.child=t,this.dispatchEvent(an),an.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(il),xs.child=t,this.dispatchEvent(xs),xs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),le.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),le.multiply(t.parent.matrixWorld)),t.applyMatrix4(le),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(aa),an.child=t,this.dispatchEvent(an),an.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,t,el),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,nl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let l=o[c];s(t.shapes,l)}else s(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),c=r(t.textures),h=r(t.images),l=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let o=[];for(let c in a){let h=a[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};st.DEFAULT_UP=new T(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=class extends st{constructor(){super(),this.isGroup=!0,this.type="Group"}};var to={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ae={h:0,s:0,l:0},ui={h:0,s:0,l:0};function ys(u,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?u+(t-u)*6*e:e<1/2?t:e<2/3?u+(t-u)*6*(2/3-e):u}var N=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=G){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ht.workingColorSpace){if(t=vr(t,1),e=V(e,0,1),n=V(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ys(r,s,t+1/3),this.g=ys(r,s,t),this.b=ys(r,s,t-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(t,e=G){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=G){let n=to[t.toLowerCase()];return n!==void 0?this.setHex(n,e):nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pe(t.r),this.g=pe(t.g),this.b=pe(t.b),this}copyLinearToSRGB(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=G){return ht.workingToColorSpace(Et.copy(this),t),Math.round(V(Et.r*255,0,255))*65536+Math.round(V(Et.g*255,0,255))*256+Math.round(V(Et.b*255,0,255))}getHexString(t=G){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ht.workingColorSpace){ht.workingToColorSpace(Et.copy(this),e);let n=Et.r,i=Et.g,s=Et.b,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,h=(a+r)/2;if(a===r)o=0,c=0;else{let l=r-a;switch(c=h<=.5?l/(r+a):l/(2-r-a),r){case n:o=(i-s)/l+(i<s?6:0);break;case i:o=(s-n)/l+2;break;case s:o=(n-i)/l+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ht.workingColorSpace){return ht.workingToColorSpace(Et.copy(this),e),t.r=Et.r,t.g=Et.g,t.b=Et.b,t}getStyle(t=G){ht.workingToColorSpace(Et.copy(this),t);let e=Et.r,n=Et.g,i=Et.b;return t!==G?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ae),this.setHSL(Ae.h+t,Ae.s+e,Ae.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ae),t.getHSL(ui);let n=Bn(Ae.h,ui.h,e),i=Bn(Ae.s,ui.s,e),s=Bn(Ae.l,ui.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new N;N.NAMES=to;var Yt=new T,ce=new T,vs=new T,he=new T,on=new T,ln=new T,oa=new T,Ss=new T,Ms=new T,bs=new T,ws=new mt,As=new mt,Ts=new mt,Pe=class u{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Yt.subVectors(t,e),i.cross(Yt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Yt.subVectors(i,e),ce.subVectors(n,e),vs.subVectors(t,e);let r=Yt.dot(Yt),a=Yt.dot(ce),o=Yt.dot(vs),c=ce.dot(ce),h=ce.dot(vs),l=r*c-a*a;if(l===0)return s.set(0,0,0),null;let d=1/l,f=(c*o-a*h)*d,p=(r*h-a*o)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,he)===null?!1:he.x>=0&&he.y>=0&&he.x+he.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){return this.getBarycoord(t,e,n,i,he)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,he.x),o.addScaledVector(r,he.y),o.addScaledVector(a,he.z),o)}static getInterpolatedAttribute(t,e,n,i,s,r){return ws.setScalar(0),As.setScalar(0),Ts.setScalar(0),ws.fromBufferAttribute(t,e),As.fromBufferAttribute(t,n),Ts.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ws,s.x),r.addScaledVector(As,s.y),r.addScaledVector(Ts,s.z),r}static isFrontFacing(t,e,n,i){return Yt.subVectors(n,e),ce.subVectors(t,e),Yt.cross(ce).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yt.subVectors(this.c,this.b),ce.subVectors(this.a,this.b),Yt.cross(ce).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return u.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return u.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return u.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return u.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return u.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;on.subVectors(i,n),ln.subVectors(s,n),Ss.subVectors(t,n);let o=on.dot(Ss),c=ln.dot(Ss);if(o<=0&&c<=0)return e.copy(n);Ms.subVectors(t,i);let h=on.dot(Ms),l=ln.dot(Ms);if(h>=0&&l<=h)return e.copy(i);let d=o*l-h*c;if(d<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),e.copy(n).addScaledVector(on,r);bs.subVectors(t,s);let f=on.dot(bs),p=ln.dot(bs);if(p>=0&&f<=p)return e.copy(s);let m=f*c-o*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ln,a);let _=h*p-f*l;if(_<=0&&l-h>=0&&f-p>=0)return oa.subVectors(s,i),a=(l-h)/(l-h+(f-p)),e.copy(i).addScaledVector(oa,a);let y=1/(_+m+d);return r=m*y,a=d*y,e.copy(n).addScaledVector(on,r).addScaledVector(ln,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ge=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Zt):Zt.fromBufferAttribute(s,r),Zt.applyMatrix4(t.matrixWorld),this.expandByPoint(Zt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fi.copy(n.boundingBox)),fi.applyMatrix4(t.matrixWorld),this.union(fi)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zt),Zt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pn),di.subVectors(this.max,Pn),cn.subVectors(t.a,Pn),hn.subVectors(t.b,Pn),un.subVectors(t.c,Pn),Te.subVectors(hn,cn),Ee.subVectors(un,hn),Ve.subVectors(cn,un);let e=[0,-Te.z,Te.y,0,-Ee.z,Ee.y,0,-Ve.z,Ve.y,Te.z,0,-Te.x,Ee.z,0,-Ee.x,Ve.z,0,-Ve.x,-Te.y,Te.x,0,-Ee.y,Ee.x,0,-Ve.y,Ve.x,0];return!Es(e,cn,hn,un,di)||(e=[1,0,0,0,1,0,0,0,1],!Es(e,cn,hn,un,di))?!1:(pi.crossVectors(Te,Ee),e=[pi.x,pi.y,pi.z],Es(e,cn,hn,un,di))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ue[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ue[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ue[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ue[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ue[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ue[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ue[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ue[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ue),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ue=[new T,new T,new T,new T,new T,new T,new T,new T],Zt=new T,fi=new ge,cn=new T,hn=new T,un=new T,Te=new T,Ee=new T,Ve=new T,Pn=new T,di=new T,pi=new T,Ge=new T;function Es(u,t,e,n,i){for(let s=0,r=u.length-3;s<=r;s+=3){Ge.fromArray(u,s);let a=i.x*Math.abs(Ge.x)+i.y*Math.abs(Ge.y)+i.z*Math.abs(Ge.z),o=t.dot(Ge),c=e.dot(Ge),h=n.dot(Ge);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>a)return!1}return!0}var pt=new T,mi=new H,sl=0,Z=class extends Le{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sl++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ja,this.updateRanges=[],this.gpuType=xr,this.version=0,this._normalizationScale=t!==void 0?Sr(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mi.fromBufferAttribute(this,e),mi.applyMatrix3(t),this.setXY(e,mi.x,mi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.applyMatrix3(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.applyMatrix4(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.applyNormalMatrix(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pt.fromBufferAttribute(this,e),pt.transformDirection(t),this.setXYZ(e,pt.x,pt.y,pt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ja(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qa(t,this.array)}},Gn=class extends Z{constructor(t,e,n){super(new Int8Array(t),e,n)}},Hn=class extends Z{constructor(t,e,n){super(new Uint8Array(t),e,n)}};var Wn=class extends Z{constructor(t,e,n){super(new Int16Array(t),e,n)}},De=class extends Z{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Xn=class extends Z{constructor(t,e,n){super(new Int32Array(t),e,n)}},xn=class extends Z{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var W=class extends Z{constructor(t,e,n){super(new Float32Array(t),e,n)}},rl=new ge,In=new T,Cs=new T,se=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rl.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;In.subVectors(t,this.center);let e=In.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(In,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(In.copy(t.center).add(Cs)),this.expandByPoint(In.copy(t.center).sub(Cs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},al=0,kt=new U,Rs=new st,fn=new T,Ut=new ge,Ln=new ge,Mt=new T,at=class u extends Le{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=ke(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Io(t)?xn:De)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new z().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kt.makeRotationFromQuaternion(t),this.applyMatrix4(kt),this}rotateX(t){return kt.makeRotationX(t),this.applyMatrix4(kt),this}rotateY(t){return kt.makeRotationY(t),this.applyMatrix4(kt),this}rotateZ(t){return kt.makeRotationZ(t),this.applyMatrix4(kt),this}translate(t,e,n){return kt.makeTranslation(t,e,n),this.applyMatrix4(kt),this}scale(t,e,n){return kt.makeScale(t,e,n),this.applyMatrix4(kt),this}lookAt(t){return Rs.lookAt(t),Rs.updateMatrix(),this.applyMatrix4(Rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fn).negate(),this.translate(fn.x,fn.y,fn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new W(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ut.setFromBufferAttribute(s),this.morphTargetsRelative?(Mt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(Mt),Mt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(Mt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new se);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(Mt.addVectors(Ut.min,Ln.min),Ut.expandByPoint(Mt),Mt.addVectors(Ut.max,Ln.max),Ut.expandByPoint(Mt)):(Ut.expandByPoint(Ln.min),Ut.expandByPoint(Ln.max))}Ut.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Mt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Mt));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mt.fromBufferAttribute(a,c),o&&(fn.fromBufferAttribute(t,c),Mt.add(fn)),i=Math.max(i,n.distanceToSquared(Mt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Z(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],o=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new T,o[A]=new T;let h=new T,l=new T,d=new T,f=new H,p=new H,m=new H,_=new T,y=new T;function S(A,E,C){c[A]=c[E]=c[C]=1,h.fromBufferAttribute(n,A),l.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,E),m.fromBufferAttribute(s,C),l.sub(h),d.sub(h),p.sub(f),m.sub(f);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(_.copy(l).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),y.copy(d).multiplyScalar(p.x).addScaledVector(l,-m.x).multiplyScalar(R),a[A].add(_),a[E].add(_),a[C].add(_),o[A].add(y),o[E].add(y),o[C].add(y))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let A=0,E=g.length;A<E;++A){let C=g[A],R=C.start,P=C.count;for(let I=R,L=R+P;I<L;I+=3)S(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new T,v=new T,M=new T,b=new T;function w(A){M.fromBufferAttribute(i,A),b.copy(M);let E=a[A];x.copy(E),x.sub(M.multiplyScalar(M.dot(E))).normalize(),v.crossVectors(b,E);let R=v.dot(o[A])<0?-1:1;r.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,E=n.count;A<E;++A)c[A]&&w(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Z(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new T,s=new T,r=new T,a=new T,o=new T,c=new T,h=new T,l=new T;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),h.subVectors(r,s),l.subVectors(i,s),h.cross(l),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),a.add(h),o.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,s),l.subVectors(i,s),h.cross(l),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mt.fromBufferAttribute(t,e),Mt.normalize(),t.setXYZ(e,Mt.x,Mt.y,Mt.z)}toNonIndexed(){function t(a,o){let c=a.array,h=a.itemSize,l=a.normalized,d=new c.constructor(o.length*h),f=0,p=0;for(let m=0,_=o.length;m<_;m++){a.isInterleavedBufferAttribute?f=o[m]*a.data.stride+a.offset:f=o[m]*h;for(let y=0;y<h;y++)d[p++]=c[f++]}return new Z(d,h,l)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new u,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=t(o,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let h=0,l=c.length;h<l;h++){let d=c[h],f=t(d,n);o.push(f)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let l=0,d=c.length;l<d;l++){let f=c[l];h.push(f.toJSON(t.data))}h.length>0&&(i[o]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],l=s[c];for(let d=0,f=l.length;d<f;d++)h.push(l[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let l=r[c];this.addGroup(l.start,l.count,l.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ps=new T,ol=new T,ll=new z,ne=class{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ps.subVectors(n,e).cross(ol.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ps),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ll.getNormalMatrix(t),i=this.coplanarPoint(Ps).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},cl=0,Vt=class extends Le{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cl++}),this.uuid=ke(),this.name="",this.type="Material",this.blending=Oa,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Ba,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new N(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Za,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new N().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ne().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new H().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fe=new T,Is=new T,gi=new T,_i=new T,Xe=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fe.copy(this.origin).addScaledVector(this.direction,e),fe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Is.copy(t).add(e).multiplyScalar(.5),gi.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Is);let s=t.distanceTo(e)*.5,r=-this.direction.dot(gi),a=_i.dot(this.direction),o=-_i.dot(gi),c=_i.lengthSq(),h=Math.abs(1-r*r),l,d,f,p;if(h>0)if(l=r*o-a,d=r*a-o,p=s*h,l>=0)if(d>=-p)if(d<=p){let m=1/h;l*=m,d*=m,f=l*(l+r*d+2*a)+d*(r*l+d+2*o)+c}else d=s,l=Math.max(0,-(r*d+a)),f=-l*l+d*(d+2*o)+c;else d=-s,l=Math.max(0,-(r*d+a)),f=-l*l+d*(d+2*o)+c;else d<=-p?(l=Math.max(0,-(-r*s+a)),d=l>0?-s:Math.min(Math.max(-s,-o),s),f=-l*l+d*(d+2*o)+c):d<=p?(l=0,d=Math.min(Math.max(-s,-o),s),f=d*(d+2*o)+c):(l=Math.max(0,-(r*s+a)),d=l>0?s:Math.min(Math.max(-s,-o),s),f=-l*l+d*(d+2*o)+c);else d=r>0?-s:s,l=Math.max(0,-(r*d+a)),f=-l*l+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(Is).addScaledVector(gi,d),f}intersectSphere(t,e){if(t.radius<0)return null;fe.subVectors(t.center,this.origin);let n=fe.dot(this.direction),i=fe.dot(fe)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,o,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),l>=0?(a=(t.min.z-d.z)*l,o=(t.max.z-d.z)*l):(a=(t.max.z-d.z)*l,o=(t.min.z-d.z)*l),n>o||a>i)||((a>n||n!==n)&&(n=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fe)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,o=a.x,c=a.y,h=a.z,l=t.x-r.x,d=t.y-r.y,f=t.z-r.z,p=e.x-r.x,m=e.y-r.y,_=e.z-r.z,y=n.x-r.x,S=n.y-r.y,g=n.z-r.z,x=Math.abs(o),v=Math.abs(c),M=Math.abs(h),b,w,A,E,C,R,P,I,L,O,$,q;if(x>=v&&x>=M?(A=o,R=l,L=p,q=y,o>=0?(b=c,w=h,E=d,C=f,P=m,I=_,O=S,$=g):(b=h,w=c,E=f,C=d,P=_,I=m,O=g,$=S)):v>=M?(A=c,R=d,L=m,q=S,c>=0?(b=h,w=o,E=f,C=l,P=_,I=p,O=g,$=y):(b=o,w=h,E=l,C=f,P=p,I=_,O=y,$=g)):(A=h,R=f,L=_,q=g,h>=0?(b=o,w=c,E=l,C=d,P=p,I=m,O=y,$=S):(b=c,w=o,E=d,C=l,P=m,I=p,O=S,$=y)),A===0)return null;let Y=b/A,J=w/A,j=1/A,rt=E-Y*R,tt=C-J*R,bt=P-Y*L,gt=I-J*L,vt=O-Y*q,Xt=$-J*q,Dt=vt*gt-Xt*bt,B=rt*Xt-tt*vt,it=bt*tt-gt*rt;if(i){if(Dt<0||B<0||it<0)return null}else if((Dt<0||B<0||it<0)&&(Dt>0||B>0||it>0))return null;let _t=Dt+B+it;if(_t===0)return null;let St=j*(Dt*R+B*L+it*q);return(_t>0?St<0:St>0)?null:this.at(St/_t,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends Vt{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new N(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=ri,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},la=new U,He=new Xe,xi=new se,ca=new T,yi=new T,vi=new T,Si=new T,Ls=new T,Mi=new T,ha=new T,bi=new T,Gt=class extends st{constructor(t=new at,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Mi.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let h=a[o],l=s[o];h!==0&&(Ls.fromBufferAttribute(l,t),r?Mi.addScaledVector(Ls,h):Mi.addScaledVector(Ls.sub(e),h))}e.add(Mi)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xi.copy(n.boundingSphere),xi.applyMatrix4(s),He.copy(t.ray).recast(t.near),!(xi.containsPoint(He.origin)===!1&&(He.intersectSphere(xi,ca)===null||He.origin.distanceToSquared(ca)>(t.far-t.near)**2))&&(la.copy(s).invert(),He.copy(t.ray).applyMatrix4(la),!(n.boundingBox!==null&&He.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,He)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,l=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let _=d[p],y=r[_.materialIndex],S=Math.max(_.start,f.start),g=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let x=S,v=g;x<v;x+=3){let M=a.getX(x),b=a.getX(x+1),w=a.getX(x+2);i=wi(this,y,t,n,c,h,l,M,b,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let _=p,y=m;_<y;_+=3){let S=a.getX(_),g=a.getX(_+1),x=a.getX(_+2);i=wi(this,r,t,n,c,h,l,S,g,x),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let _=d[p],y=r[_.materialIndex],S=Math.max(_.start,f.start),g=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let x=S,v=g;x<v;x+=3){let M=x,b=x+1,w=x+2;i=wi(this,y,t,n,c,h,l,M,b,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let _=p,y=m;_<y;_+=3){let S=_,g=_+1,x=_+2;i=wi(this,r,t,n,c,h,l,S,g,x),i&&(i.faceIndex=Math.floor(_/3),e.push(i))}}}};function hl(u,t,e,n,i,s,r,a){let o;if(t.side===Na?o=n.intersectTriangle(r,s,i,!0,a):o=n.intersectTriangle(i,s,r,t.side===or,a),o===null)return null;bi.copy(a),bi.applyMatrix4(u.matrixWorld);let c=e.ray.origin.distanceTo(bi);return c<e.near||c>e.far?null:{distance:c,point:bi.clone(),object:u}}function wi(u,t,e,n,i,s,r,a,o,c){u.getVertexPosition(a,yi),u.getVertexPosition(o,vi),u.getVertexPosition(c,Si);let h=hl(u,t,e,n,yi,vi,Si,ha);if(h){let l=new T;Pe.getBarycoord(ha,yi,vi,Si,l),i&&(h.uv=Pe.getInterpolatedAttribute(i,a,o,c,l,new H)),s&&(h.uv1=Pe.getInterpolatedAttribute(s,a,o,c,l,new H)),r&&(h.normal=Pe.getInterpolatedAttribute(r,a,o,c,l,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:o,c,normal:new T,materialIndex:0};Pe.getNormal(yi,vi,Si,d.normal),h.face=d,h.barycoord=l}return h}var Dn=new mt,ua=new mt,fa=new mt,ul=new mt,da=new U,Ai=new T,Ds=new se,pa=new U,Fs=new Xe,qe=class extends Gt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ws,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ge),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ai),this.boundingBox.expandByPoint(Ai)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new se),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ai),this.boundingSphere.expandByPoint(Ai)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(i),t.ray.intersectsSphere(Ds)!==!1&&(pa.copy(i).invert(),Fs.copy(t.ray).applyMatrix4(pa),!(this.boundingBox!==null&&Fs.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new mt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ws?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ha?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ua.fromBufferAttribute(i.attributes.skinIndex,t),fa.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Dn.copy(e),e.set(0,0,0,0)):(Dn.set(e.x,e.y,e.z,1),e.set(0,0,0)),Dn.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=fa.getComponent(s);if(r!==0){let a=ua.getComponent(s);da.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ul.copy(Dn).applyMatrix4(da),r)}}return e.isVector4&&(e.w=Dn.w),e.applyMatrix4(this.bindMatrixInverse)}},_e=class extends st{constructor(){super(),this.isBone=!0,this.type="Bone"}},qi=class extends Nt{constructor(t=null,e=1,n=1,i,s,r,a,o,c=Xs,h=Xs,l,d){super(null,r,a,o,c,h,i,s,l,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ma=new U,fl=new U,Ye=class u{constructor(t=[],e=[]){this.uuid=ke(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new U;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=t.length;s<r;s++){let a=t[s]?t[s].matrixWorld:fl;ma.multiplyMatrices(a,e[s]),ma.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new u(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new qi(e,t,t,yr,xr);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],r=e[s];r===void 0&&(nt("Skeleton: No bone found with UUID:",s),r=new _e),this.bones.push(r),this.boneInverses.push(new U().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let r=e[i];t.bones.push(r.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}};var We=new se,dl=new H(.5,.5),Ti=new T,Yi=class{constructor(t=new ne,e=new ne,n=new ne,i=new ne,s=new ne,r=new ne){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ie,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],l=s[5],d=s[6],f=s[7],p=s[8],m=s[9],_=s[10],y=s[11],S=s[12],g=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-r,f-h,y-p,v-S).normalize(),i[1].setComponents(c+r,f+h,y+p,v+S).normalize(),i[2].setComponents(c+a,f+l,y+m,v+g).normalize(),i[3].setComponents(c-a,f-l,y-m,v-g).normalize(),n)i[4].setComponents(o,d,_,x).normalize(),i[5].setComponents(c-o,f-d,y-_,v-x).normalize();else if(i[4].setComponents(c-o,f-d,y-_,v-x).normalize(),e===Ie)i[5].setComponents(c+o,f+d,y+_,v+x).normalize();else if(e===Vn)i[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),We.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),We.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(We)}intersectsSprite(t){We.center.set(0,0,0);let e=dl.distanceTo(t.center);return We.radius=.7071067811865476+e,We.applyMatrix4(t.matrixWorld),this.intersectsSphere(We)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ti.x=i.normal.x>0?t.max.x:t.min.x,Ti.y=i.normal.y>0?t.max.y:t.min.y,Ti.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ti)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var re=class extends Vt{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new N(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zi=new T,Ji=new T,ga=new U,Fn=new Xe,Ei=new se,Us=new T,_a=new T,yn=class extends st{constructor(t=new at,e=new re){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Zi.fromBufferAttribute(e,i-1),Ji.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Zi.distanceTo(Ji);t.setAttribute("lineDistance",new W(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(i),Ei.radius+=s,t.ray.intersectsSphere(Ei)===!1)return;ga.copy(i).invert(),Fn.copy(t.ray).applyMatrix4(ga);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let m=f,_=p-1;m<_;m+=c){let y=h.getX(m),S=h.getX(m+1),g=Ci(this,t,Fn,o,y,S,m);g&&e.push(g)}if(this.isLineLoop){let m=h.getX(p-1),_=h.getX(f),y=Ci(this,t,Fn,o,m,_,p-1);y&&e.push(y)}}else{let f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let m=f,_=p-1;m<_;m+=c){let y=Ci(this,t,Fn,o,m,m+1,m);y&&e.push(y)}if(this.isLineLoop){let m=Ci(this,t,Fn,o,p-1,f,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ci(u,t,e,n,i,s,r){let a=u.geometry.attributes.position;if(Zi.fromBufferAttribute(a,i),Ji.fromBufferAttribute(a,s),e.distanceSqToSegment(Zi,Ji,Us,_a)>n)return;Us.applyMatrix4(u.matrixWorld);let c=t.ray.origin.distanceTo(Us);if(!(c<t.near||c>t.far))return{distance:c,point:_a.clone().applyMatrix4(u.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:u}}var xa=new T,ya=new T,vn=class extends yn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)xa.fromBufferAttribute(e,i),ya.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+xa.distanceTo(ya);t.setAttribute("lineDistance",new W(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xe=class extends Vt{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new N(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},va=new U,$s=new Xe,Ri=new se,Pi=new T,Ze=class extends st{constructor(t=new at,e=new xe){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ri.copy(n.boundingSphere),Ri.applyMatrix4(i),Ri.radius+=s,t.ray.intersectsSphere(Ri)===!1)return;va.copy(i).invert(),$s.copy(t.ray).applyMatrix4(va);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,c=n.index,l=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,m=f;p<m;p++){let _=c.getX(p);Pi.fromBufferAttribute(l,_),Sa(Pi,_,o,i,t,e,this)}}else{let d=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let p=d,m=f;p<m;p++)Pi.fromBufferAttribute(l,p),Sa(Pi,p,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Sa(u,t,e,n,i,s,r){let a=$s.distanceSqToPoint(u);if(a<e){let o=new T;$s.closestPointToPoint(u,o),o.applyMatrix4(n);let c=i.ray.origin.distanceTo(o);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var qn=class u extends at{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],h=[],l=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new W(c,3)),this.setAttribute("normal",new W(h,3)),this.setAttribute("uv",new W(l,2));function p(m,_,y,S,g,x,v,M,b,w,A){let E=x/b,C=v/w,R=x/2,P=v/2,I=M/2,L=b+1,O=w+1,$=0,q=0,Y=new T;for(let J=0;J<O;J++){let j=J*C-P;for(let rt=0;rt<L;rt++){let tt=rt*E-R;Y[m]=tt*S,Y[_]=j*g,Y[y]=I,c.push(Y.x,Y.y,Y.z),Y[m]=0,Y[_]=0,Y[y]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),l.push(rt/b),l.push(1-J/w),$+=1}}for(let J=0;J<w;J++)for(let j=0;j<b;j++){let rt=d+j+L*J,tt=d+j+L*(J+1),bt=d+(j+1)+L*(J+1),gt=d+(j+1)+L*J;o.push(rt,tt,gt),o.push(tt,bt,gt),q+=6}a.addGroup(f,q,A),f+=q,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yn=class u extends at{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],c=[],h=e/2,l=Math.PI/2*t,d=e,f=2*l+d,p=n*2+s,m=i+1,_=new T,y=new T;for(let S=0;S<=p;S++){let g=0,x=0,v=0,M=0;if(S<=n){let A=S/n,E=A*Math.PI/2;x=-h-t*Math.cos(E),v=t*Math.sin(E),M=-t*Math.cos(E),g=A*l}else if(S<=n+s){let A=(S-n)/s;x=-h+A*e,v=t,M=0,g=l+A*d}else{let A=(S-n-s)/n,E=A*Math.PI/2;x=h+t*Math.sin(E),v=t*Math.cos(E),M=t*Math.sin(E),g=l+d+A*l}let b=Math.max(0,Math.min(1,g/f)),w=0;S===0?w=.5/i:S===p&&(w=-.5/i);for(let A=0;A<=i;A++){let E=A/i,C=E*Math.PI*2,R=Math.sin(C),P=Math.cos(C);y.x=-v*P,y.y=x,y.z=v*R,a.push(y.x,y.y,y.z),_.set(-v*P,M,v*R),_.normalize(),o.push(_.x,_.y,_.z),c.push(E+w,b)}if(S>0){let A=(S-1)*m;for(let E=0;E<i;E++){let C=A+E,R=A+E+1,P=S*m+E,I=S*m+E+1;r.push(C,R,P),r.push(R,I,P)}}}this.setIndex(r),this.setAttribute("position",new W(a,3)),this.setAttribute("normal",new W(o,3)),this.setAttribute("uv",new W(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Sn=class u extends at{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],l=[],d=[],f=[],p=0,m=[],_=n/2,y=0;S(),r===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new W(l,3)),this.setAttribute("normal",new W(d,3)),this.setAttribute("uv",new W(f,2));function S(){let x=new T,v=new T,M=0,b=(e-t)/n;for(let w=0;w<=s;w++){let A=[],E=w/s,C=E*(e-t)+t;for(let R=0;R<=i;R++){let P=R/i,I=P*o+a,L=Math.sin(I),O=Math.cos(I);v.x=C*L,v.y=-E*n+_,v.z=C*O,l.push(v.x,v.y,v.z),x.set(L,b,O).normalize(),d.push(x.x,x.y,x.z),f.push(P,1-E),A.push(p++)}m.push(A)}for(let w=0;w<i;w++)for(let A=0;A<s;A++){let E=m[A][w],C=m[A+1][w],R=m[A+1][w+1],P=m[A][w+1];(t>0||A!==0)&&(h.push(E,C,P),M+=3),(e>0||A!==s-1)&&(h.push(C,R,P),M+=3)}c.addGroup(y,M,0),y+=M}function g(x){let v=p,M=new H,b=new T,w=0,A=x===!0?t:e,E=x===!0?1:-1;for(let R=1;R<=i;R++)l.push(0,_*E,0),d.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let R=0;R<=i;R++){let I=R/i*o+a,L=Math.cos(I),O=Math.sin(I);b.x=A*O,b.y=_*E,b.z=A*L,l.push(b.x,b.y,b.z),d.push(0,E,0),M.x=L*.5+.5,M.y=O*.5*E+.5,f.push(M.x,M.y),p++}for(let R=0;R<i;R++){let P=v+R,I=C+R;x===!0?h.push(I,I+1,P):h.push(I+1,I,P),w+=3}c.addGroup(y,w,x===!0?1:2),y+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zn=class u extends Sn{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new u(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,o=s-1,c;for(;a<=o;)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(r-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new H:new T);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new T,i=[],s=[],r=[],a=new T,o=new U;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new T)}s[0]=new T,r[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),l=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(V(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(V(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(o.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function pl(u,t,e=2){let n=t&&t.length,i=n?t[0]*e:u.length,s=eo(u,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,o,c;if(n&&(s=yl(u,t,s,e)),u.length>80*e){a=u[0],o=u[1];let h=a,l=o;for(let d=e;d<i;d+=e){let f=u[d],p=u[d+1];f<a&&(a=f),p<o&&(o=p),f>h&&(h=f),p>l&&(l=p)}c=Math.max(h-a,l-o),c=c!==0?32767/c:0}return Kn(s,r,e,a,o,c,0),r}function eo(u,t,e,n,i){let s;if(i===Pl(u,t,e,n)>0)for(let r=t;r<e;r+=n)s=Ma(r/n|0,u[r],u[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Ma(r/n|0,u[r],u[r+1],s);return s&&Mn(s,s.next)&&(jn(s),s=s.next),s}function Je(u,t){if(!u)return u;t||(t=u);let e=u,n;do if(n=!1,!e.steiner&&(Mn(e,e.next)||ct(e.prev,e,e.next)===0)){if(jn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kn(u,t,e,n,i,s,r){if(!u)return;!r&&s&&wl(u,n,i,s);let a=u;for(;u.prev!==u.next;){let o=u.prev,c=u.next;if(s?gl(u,n,i,s):ml(u)){t.push(o.i,u.i,c.i),jn(u),u=c.next,a=c.next;continue}if(u=c,u===a){r?r===1?(u=_l(Je(u),t),Kn(u,t,e,n,i,s,2)):r===2&&xl(u,t,e,n,i,s):Kn(Je(u),t,e,n,i,s,1);break}}}function ml(u){let t=u.prev,e=u,n=u.next;if(ct(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,o=e.y,c=n.y,h=Math.min(i,s,r),l=Math.min(a,o,c),d=Math.max(i,s,r),f=Math.max(a,o,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=l&&p.y<=f&&Un(i,a,s,o,r,c,p.x,p.y)&&ct(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gl(u,t,e,n){let i=u.prev,s=u,r=u.next;if(ct(i,s,r)>=0)return!1;let a=i.x,o=s.x,c=r.x,h=i.y,l=s.y,d=r.y,f=Math.min(a,o,c),p=Math.min(h,l,d),m=Math.max(a,o,c),_=Math.max(h,l,d),y=js(f,p,t,e,n),S=js(m,_,t,e,n),g=u.prevZ,x=u.nextZ;for(;g&&g.z>=y&&x&&x.z<=S;){if(g.x>=f&&g.x<=m&&g.y>=p&&g.y<=_&&g!==i&&g!==r&&Un(a,h,o,l,c,d,g.x,g.y)&&ct(g.prev,g,g.next)>=0||(g=g.prevZ,x.x>=f&&x.x<=m&&x.y>=p&&x.y<=_&&x!==i&&x!==r&&Un(a,h,o,l,c,d,x.x,x.y)&&ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;g&&g.z>=y;){if(g.x>=f&&g.x<=m&&g.y>=p&&g.y<=_&&g!==i&&g!==r&&Un(a,h,o,l,c,d,g.x,g.y)&&ct(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=m&&x.y>=p&&x.y<=_&&x!==i&&x!==r&&Un(a,h,o,l,c,d,x.x,x.y)&&ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function _l(u,t){let e=u;do{let n=e.prev,i=e.next.next;!Mn(n,i)&&io(n,e,e.next,i)&&$n(n,i)&&$n(i,n)&&(t.push(n.i,e.i,i.i),jn(e),jn(e.next),e=u=i),e=e.next}while(e!==u);return Je(e)}function xl(u,t,e,n,i,s){let r=u;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&El(r,a)){let o=so(r,a);r=Je(r,r.next),o=Je(o,o.next),Kn(r,t,e,n,i,s,0),Kn(o,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==u)}function yl(u,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,o=s<r-1?t[s+1]*n:u.length,c=eo(u,a,o,n,!1);c===c.next&&(c.steiner=!0),i.push(Tl(c))}i.sort(vl);for(let s=0;s<i.length;s++)e=Sl(i[s],e);return e}function vl(u,t){let e=u.x-t.x;if(e===0&&(e=u.y-t.y,e===0)){let n=(u.next.y-u.y)/(u.next.x-u.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Sl(u,t){let e=Ml(u,t);if(!e)return t;let n=so(e,u);return Je(n,n.next),Je(e,e.next)}function Ml(u,t){let e=t,n=u.x,i=u.y,s=-1/0,r;if(Mn(u,e))return e;do{if(Mn(u,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let l=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(l<=n&&l>s&&(s=l,r=e.x<e.next.x?e:e.next,l===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,o=r.x,c=r.y,h=1/0;e=r;do{if(n>=e.x&&e.x>=o&&n!==e.x&&no(i<c?n:s,i,o,c,i<c?s:n,i,e.x,e.y)){let l=Math.abs(i-e.y)/(n-e.x);$n(e,u)&&(l<h||l===h&&(e.x>r.x||e.x===r.x&&bl(r,e)))&&(r=e,h=l)}e=e.next}while(e!==a);return r}function bl(u,t){return ct(u.prev,u,t.prev)<0&&ct(t.next,u,u.next)<0}function wl(u,t,e,n){let i=u;do i.z===0&&(i.z=js(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==u);i.prevZ.nextZ=null,i.prevZ=null,Al(i)}function Al(u){let t,e=1;do{let n=u,i;u=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let c=0;c<e&&(a++,r=r.nextZ,!!r);c++);let o=e;for(;a>0||o>0&&r;)a!==0&&(o===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,o--),s?s.nextZ=i:u=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return u}function js(u,t,e,n,i){return u=(u-e)*i|0,t=(t-n)*i|0,u=(u|u<<8)&16711935,u=(u|u<<4)&252645135,u=(u|u<<2)&858993459,u=(u|u<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,u|t<<1}function Tl(u){let t=u,e=u;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==u);return e}function no(u,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(u-r)*(s-a)&&(u-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Un(u,t,e,n,i,s,r,a){return!(u===r&&t===a)&&no(u,t,e,n,i,s,r,a)}function El(u,t){return u.next.i!==t.i&&u.prev.i!==t.i&&!Cl(u,t)&&($n(u,t)&&$n(t,u)&&Rl(u,t)&&(ct(u.prev,u,t.prev)||ct(u,t.prev,t))||Mn(u,t)&&ct(u.prev,u,u.next)>0&&ct(t.prev,t,t.next)>0)}function ct(u,t,e){return(t.y-u.y)*(e.x-t.x)-(t.x-u.x)*(e.y-t.y)}function Mn(u,t){return u.x===t.x&&u.y===t.y}function io(u,t,e,n){let i=Li(ct(u,t,e)),s=Li(ct(u,t,n)),r=Li(ct(e,n,u)),a=Li(ct(e,n,t));return!!(i!==s&&r!==a||i===0&&Ii(u,e,t)||s===0&&Ii(u,n,t)||r===0&&Ii(e,u,n)||a===0&&Ii(e,t,n))}function Ii(u,t,e){return t.x<=Math.max(u.x,e.x)&&t.x>=Math.min(u.x,e.x)&&t.y<=Math.max(u.y,e.y)&&t.y>=Math.min(u.y,e.y)}function Li(u){return u>0?1:u<0?-1:0}function Cl(u,t){let e=u;do{if(e.i!==u.i&&e.next.i!==u.i&&e.i!==t.i&&e.next.i!==t.i&&io(e,e.next,u,t))return!0;e=e.next}while(e!==u);return!1}function $n(u,t){return ct(u.prev,u,u.next)<0?ct(u,t,u.next)>=0&&ct(u,u.prev,t)>=0:ct(u,t,u.prev)<0||ct(u,u.next,t)<0}function Rl(u,t){let e=u,n=!1,i=(u.x+t.x)/2,s=(u.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==u);return n}function so(u,t){let e=Qs(u.i,u.x,u.y),n=Qs(t.i,t.x,t.y),i=u.next,s=t.prev;return u.next=t,t.prev=u,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Ma(u,t,e,n){let i=Qs(u,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function jn(u){u.next.prev=u.prev,u.prev.next=u.next,u.prevZ&&(u.prevZ.nextZ=u.nextZ),u.nextZ&&(u.nextZ.prevZ=u.prevZ)}function Qs(u,t,e){return{i:u,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pl(u,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(u[r]-u[s])*(u[s+1]+u[r+1]),r=s;return i}var tr=class{static triangulate(t,e,n=2){return pl(t,e,n)}},Fe=class u{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return u.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];ba(t),wa(n,t);let r=t.length;e.forEach(ba);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,wa(n,e[o]);let a=tr.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}};function ba(u){let t=u.length;t>2&&u[t-1].equals(u[0])&&u.pop()}function wa(u,t){for(let e=0;e<t.length;e++)u.push(t[e].x),u.push(t[e].y)}var Qn=class u extends at{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,h=[],l=new T,d=new T,f=[],p=[],m=[],_=[];for(let y=0;y<=n;y++){let S=[],g=y/n,x=r+g*a,v=t*Math.cos(x),M=Math.sqrt(t*t-v*v),b=0;y===0&&r===0?b=.5/e:y===n&&o===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let A=w/e,E=i+A*s;l.x=-M*Math.cos(E),l.y=v,l.z=M*Math.sin(E),p.push(l.x,l.y,l.z),d.copy(l).normalize(),m.push(d.x,d.y,d.z),_.push(A+b,1-g),S.push(c++)}h.push(S)}for(let y=0;y<n;y++)for(let S=0;S<e;S++){let g=h[y][S+1],x=h[y][S],v=h[y+1][S],M=h[y+1][S+1];(y!==0||r>0)&&f.push(g,x,M),(y!==n-1||o<Math.PI)&&f.push(x,v,M)}this.setIndex(f),this.setAttribute("position",new W(p,3)),this.setAttribute("normal",new W(m,3)),this.setAttribute("uv",new W(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new u(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ro(u){let t={};for(let e in u){t[e]={};for(let n in u[e]){let i=u[e][n];if(Aa(i))i.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Aa(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Rt(u){let t={};for(let e=0;e<u.length;e++){let n=ro(u[e]);for(let i in n)t[i]=n[i]}return t}function Aa(u){return u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)}var Ki=class extends Vt{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new N(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ke=class extends Ki{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new N(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new N(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new N(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ae=class extends Vt{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new N(16777215),this.specular=new N(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=ri,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ti=class extends Vt{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new N(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new N(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=is,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ut,this.combine=ri,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Re(u,t){return!u||u.constructor===t?u:typeof t.BYTES_PER_ELEMENT=="number"?new t(u):Array.prototype.slice.call(u)}function Nn(u){return u!==void 0&&u.inTangents!==void 0&&u.outTangents!==void 0}function Il(u){function t(i,s){return u[i]-u[s]}let e=u.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ta(u,t,e){let n=u.length,i=new u.constructor(n);for(let s=0,r=0;r!==n;++s){let a=e[s]*t;for(let o=0;o!==t;++o)i[r++]=u[a+o]}return i}function Ll(u,t,e,n){let i=1,s=u[0];for(;s!==void 0&&s[n]===void 0;)s=u[i++];if(s===void 0)return;let r=s[n];if(r!==void 0)if(Array.isArray(r))do r=s[n],r!==void 0&&(t.push(s.time),e.push(...r)),s=u[i++];while(s!==void 0);else if(r.toArray!==void 0)do r=s[n],r!==void 0&&(t.push(s.time),r.toArray(e,e.length)),s=u[i++];while(s!==void 0);else do r=s[n],r!==void 0&&(t.push(s.time),e.push(r)),s=u[i++];while(s!==void 0)}var Ue=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let r;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}r=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break e}r=n,n=0;break n}break t}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$i=class extends Ue{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ys,endingEnd:Ys}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Zs:s=t,a=2*e-n;break;case Js:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Zs:r=t,o=2*n-e;break;case Js:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,h=this._offsetPrev,l=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,_=m*p,y=-d*_+2*d*m-d*p,S=(1+d)*_+(-1.5-2*d)*m+(-.5+d)*p+1,g=(-1-f)*_+(1.5+f)*m+.5*p,x=f*_-f*m;for(let v=0;v!==a;++v)s[v]=y*r[h+v]+S*r[c+v]+g*r[o+v]+x*r[l+v];return s}},ji=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,h=(n-e)/(i-e),l=1-h;for(let d=0;d!==a;++d)s[d]=r[c+d]*l+r[o+d]*h;return s}},Qi=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ts=class extends Ue{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,h=this.inTangents,l=this.outTangents;if(!h||!l){let p=(n-e)/(i-e),m=1-p;for(let _=0;_!==a;++_)s[_]=r[c+_]*m+r[o+_]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let m=r[c+p],_=r[o+p],y=f*d+p*2,S=l[y],g=l[y+1],x=t*d+p*2,v=h[x],M=h[x+1],b=Fl(n,e,S,v,i);s[p]=ao(b,m,g,M,_)}return s}};function ao(u,t,e,n,i){let s=1-u;return s*s*s*t+3*s*s*u*e+3*s*u*u*n+u*u*u*i}function Dl(u,t,e,n,i){let s=1-u;return 3*s*s*(e-t)+6*s*u*(n-e)+3*u*u*(i-n)}function Fl(u,t,e,n,i){let s=(u-t)/(i-t);for(let r=0;r<8;r++){let a=ao(s,t,e,n,i)-u;if(Math.abs(a)<1e-10)break;let o=Dl(s,t,e,n,i);if(Math.abs(o)<1e-10)break;s=Math.max(0,Math.min(1,s-a/o))}return s}var It=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Re(e,this.TimeBufferType),this.values=Re(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Re(t.times,Array),values:Re(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Nn(t.settings)&&(n.settings={inTangents:Re(t.settings.inTangents,Array),outTangents:Re(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ji(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $i(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ts(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kn:e=this.InterpolantFactoryMethodDiscrete;break;case zi:e=this.InterpolantFactoryMethodLinear;break;case Ui:e=this.InterpolantFactoryMethodSmooth;break;case qs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kn;case this.InterpolantFactoryMethodLinear:return zi;case this.InterpolantFactoryMethodSmooth:return Ui;case this.InterpolantFactoryMethodBezier:return qs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Nn(this.settings)&&(Ea(this.settings.inTangents,t),Ea(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Nn(this.settings)&&(Ca(this.settings.inTangents,t),Ca(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(lt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o=="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){lt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0&&Lo(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ui,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)o=!0;else{let l=a*n,d=l-n,f=l+n;for(let p=0;p!==n;++p){let m=e[l+p];if(m!==e[d+p]||m!==e[f+p]){o=!0;break}}}if(o){if(a!==r){t[r]=t[a];let l=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[l+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)e[o+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Nn(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Ea(u,t){for(let e=0,n=u.length;e!==n;e+=2)u[e]+=t}function Ca(u,t){for(let e=0,n=u.length;e!==n;e+=2)u[e]*=t}It.prototype.ValueTypeName="";It.prototype.TimeBufferType=Float32Array;It.prototype.ValueBufferType=Float32Array;It.prototype.DefaultInterpolation=zi;var ye=class extends It{constructor(t,e,n){super(t,e,n)}};ye.prototype.ValueTypeName="bool";ye.prototype.ValueBufferType=Array;ye.prototype.DefaultInterpolation=kn;ye.prototype.InterpolantFactoryMethodLinear=void 0;ye.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends It{constructor(t,e,n,i){super(t,e,n,i)}};ei.prototype.ValueTypeName="color";var Ne=class extends It{constructor(t,e,n,i){super(t,e,n,i)}};Ne.prototype.ValueTypeName="number";var es=class extends Ue{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)ot.slerpFlat(s,0,r,c-a,r,c,o);return s}},Ot=class extends It{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new es(this.times,this.values,this.getValueSize(),t)}};Ot.prototype.ValueTypeName="quaternion";Ot.prototype.InterpolantFactoryMethodSmooth=void 0;var ve=class extends It{constructor(t,e,n){super(t,e,n)}};ve.prototype.ValueTypeName="string";ve.prototype.ValueBufferType=Array;ve.prototype.DefaultInterpolation=kn;ve.prototype.InterpolantFactoryMethodLinear=void 0;ve.prototype.InterpolantFactoryMethodSmooth=void 0;var Lt=class extends It{constructor(t,e,n,i){super(t,e,n,i)}};Lt.prototype.ValueTypeName="vector";var Oe=class{constructor(t="",e=-1,n=[],i=Ya){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=ke(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(Nl(n[r]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,r=n.length;s!==r;++s)e.push(It.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,r=[];for(let a=0;a<s;a++){let o=[],c=[];o.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Il(o);o=Ta(o,1,h),c=Ta(c,1,h),!i&&o[0]===0&&(o.push(s),c.push(c[0])),r.push(new Ne(".morphTargetInfluences["+e[a].name+"]",o,c).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=t.length;a<o;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let l=h[1],d=i[l];d||(i[l]=d=[]),d.push(c)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return r}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Ul(u){switch(u.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ne;case"vector":case"vector2":case"vector3":case"vector4":return Lt;case"color":return ei;case"quaternion":return Ot;case"bool":case"boolean":return ye;case"string":return ve}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+u)}function Nl(u){if(u.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Ul(u.type);if(u.times===void 0){let n=[],i=[];Ll(u.keys,n,i,"value"),u.times=n,u.values=i}let e;return t.parse!==void 0?e=t.parse(u):e=new t(u.name,u.times,u.values,u.interpolation),Nn(u.settings)&&(e.settings={inTangents:Re(u.settings.inTangents,Float32Array),outTangents:Re(u.settings.outTangents,Float32Array)}),e}var gn={enabled:!1,files:{},add:function(u,t){this.enabled!==!1&&(Ra(u)||(this.files[u]=t))},get:function(u){if(this.enabled!==!1&&!Ra(u))return this.files[u]},remove:function(u){delete this.files[u]},clear:function(){this.files={}}};function Ra(u){try{let t=u.slice(u.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ns=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,r,a),s=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);return l!==-1&&c.splice(l,2),this},this.getHandler=function(h){for(let l=0,d=c.length;l<d;l+=2){let f=c[l],p=c[l+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},oo=new ns,xt=class{constructor(t){this.manager=t!==void 0?t:oo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xt.DEFAULT_MATERIAL_NAME="__DEFAULT";var de={},er=class extends Error{constructor(t,e){super(t),this.response=e}},Bt=class extends xt{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=gn.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(de[t]!==void 0){de[t].push({onLoad:e,onProgress:n,onError:i});return}de[t]=[],de[t].push({onLoad:e,onProgress:n,onError:i});let r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&nt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=de[t],l=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,m=0,_=new ReadableStream({start(y){S();function S(){l.read().then(({done:g,value:x})=>{if(g)y.close();else{m+=x.byteLength;let v=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let M=0,b=h.length;M<b;M++){let w=h[M];w.onProgress&&w.onProgress(v)}y.enqueue(x),S()}},g=>{y.error(g)})}}});return new Response(_)}else throw new er(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(o){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let l=/charset="?([^;"\s]*)"?/i.exec(a),d=l&&l[1]?l[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{gn.add(`file:${t}`,c);let h=de[t];delete de[t];for(let l=0,d=h.length;l<d;l++){let f=h[l];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=de[t];if(h===void 0)throw this.manager.itemError(t),c;delete de[t];for(let l=0,d=h.length;l<d;l++){let f=h[l];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var dn=new WeakMap,bn=class extends xt{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,r=gn.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let l=dn.get(r);l===void 0&&(l=[],dn.set(r,l)),l.push({onLoad:e,onError:i})}return r}let a=ki("img");function o(){h(),e&&e(this);let l=dn.get(this)||[];for(let d=0;d<l.length;d++){let f=l[d];f.onLoad&&f.onLoad(this)}dn.delete(this),s.manager.itemEnd(t)}function c(l){h(),i&&i(l),gn.remove(`image:${t}`);let d=dn.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(l)}dn.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",o,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gn.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ni=class extends xt{constructor(t){super(t)}load(t,e,n,i){let s=new Nt,r=new bn(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Be=class extends st{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new N(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ns=new U,Pa=new T,Ia=new T,wn=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=_r,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pa.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pa),Ia.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ia),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ns.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ns,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===Vn||t.reversedDepth?e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ns)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Di=new T,Fi=new ot,ee=new T,ii=class extends st{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=Ie,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Di,Fi,ee),ee.x===1&&ee.y===1&&ee.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Di,Fi,ee.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Di,Fi,ee),ee.x===1&&ee.y===1&&ee.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Di,Fi,ee.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ce=new T,La=new H,Da=new H,Se=class extends ii{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_n*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(On*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _n*2*Math.atan(Math.tan(On*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ce.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ce.x,Ce.y).multiplyScalar(-t/Ce.z),Ce.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ce.x,Ce.y).multiplyScalar(-t/Ce.z)}getViewSize(t,e){return this.getViewBounds(t,La,Da),e.subVectors(Da,La)}setViewOffset(t,e,n,i,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(On*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/o,e-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=class extends wn{constructor(){super(new Se(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=_n*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},$e=class extends Be{constructor(t,e,n=0,i=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new nr}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ir=class extends wn{constructor(){super(new Se(90,1,.5,500)),this.isPointLightShadow=!0}},ze=class extends Be{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ir}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},An=class extends ii{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sr=class extends wn{constructor(){super(new An(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},je=class extends Be{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new sr}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},si=class extends Be{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Tn=class extends Be{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}};var Me=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Mr="\\[\\]\\.:\\/",Ol=new RegExp("["+Mr+"]","g"),br="[^"+Mr+"]",Bl="[^"+Mr.replace("\\.","")+"]",zl=/((?:WC+[\/:])*)/.source.replace("WC",br),kl=/(WCOD+)?/.source.replace("WCOD",Bl),Vl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",br),Gl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",br),Hl=new RegExp("^"+zl+kl+Vl+Gl+"$"),Wl=["material","materials","bones","map"],rr=class{constructor(t,e,n){let i=n||Q.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Q=class u{constructor(t,e,n){this.path=e,this.parsedPath=n||u.parseTrackName(e),this.node=u.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new u.Composite(t,e,n):new u(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ol,"")}static parseTrackName(t){let e=Hl.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Wl.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=u.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Q.Composite=rr;Q.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Q.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Q.prototype.GetterByBindingType=[Q.prototype._getValue_direct,Q.prototype._getValue_array,Q.prototype._getValue_arrayElement,Q.prototype._getValue_toArray];Q.prototype.SetterByBindingTypeAndVersioning=[[Q.prototype._setValue_direct,Q.prototype._setValue_direct_setNeedsUpdate,Q.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Q.prototype._setValue_array,Q.prototype._setValue_array_setNeedsUpdate,Q.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Q.prototype._setValue_arrayElement,Q.prototype._setValue_arrayElement_setNeedsUpdate,Q.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Q.prototype._setValue_fromArray,Q.prototype._setValue_fromArray_setNeedsUpdate,Q.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mf=new Float32Array(1);var ar=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Xl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ql=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$l=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ql=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ec=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ic=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sc=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rc=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ac=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,oc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dc=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pc=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mc=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_c=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wc=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ac=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tc=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ec=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ic=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fc=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uc=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Nc=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Oc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bc=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kc=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vc=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hc=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qc=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Yc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$c=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,th=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ih=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sh=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ah=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ch=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ph=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_h=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yh=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,vh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ah=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Th=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Eh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ch=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ph=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ih=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zh=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xh=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yh=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$h=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qh=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nu=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iu=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,su=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ru=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,au=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ou=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lu=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cu=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hu=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uu=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fu=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,du=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pu=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mu=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gu=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_u=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xu=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vu=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Su=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mu=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bu=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X={alphahash_fragment:Xl,alphahash_pars_fragment:ql,alphamap_fragment:Yl,alphamap_pars_fragment:Zl,alphatest_fragment:Jl,alphatest_pars_fragment:Kl,aomap_fragment:$l,aomap_pars_fragment:jl,batching_pars_vertex:Ql,batching_vertex:tc,begin_vertex:ec,beginnormal_vertex:nc,bsdfs:ic,iridescence_fragment:sc,bumpmap_pars_fragment:rc,clipping_planes_fragment:ac,clipping_planes_pars_fragment:oc,clipping_planes_pars_vertex:lc,clipping_planes_vertex:cc,color_fragment:hc,color_pars_fragment:uc,color_pars_vertex:fc,color_vertex:dc,common:pc,defaultnormal_vertex:mc,displacementmap_pars_vertex:gc,displacementmap_vertex:_c,emissivemap_fragment:xc,emissivemap_pars_fragment:yc,colorspace_fragment:vc,colorspace_pars_fragment:Sc,envmap_fragment:Mc,envmap_common_pars_fragment:bc,envmap_pars_fragment:wc,envmap_pars_vertex:Ac,envmap_physical_pars_fragment:Nc,envmap_vertex:Tc,fog_vertex:Ec,fog_pars_vertex:Cc,fog_fragment:Rc,fog_pars_fragment:Pc,gradientmap_pars_fragment:Ic,lightmap_pars_fragment:Lc,lights_lambert_fragment:Dc,lights_lambert_pars_fragment:Fc,lights_pars_begin:Uc,lights_toon_fragment:Oc,lights_toon_pars_fragment:Bc,lights_phong_fragment:zc,lights_phong_pars_fragment:kc,lights_physical_fragment:Vc,lights_physical_pars_fragment:Gc,lights_fragment_begin:Hc,lights_fragment_maps:Wc,lights_fragment_end:Xc,lightprobes_pars_fragment:qc,logdepthbuf_fragment:Yc,logdepthbuf_pars_fragment:Zc,logdepthbuf_pars_vertex:Jc,logdepthbuf_vertex:Kc,map_fragment:$c,map_pars_fragment:jc,map_particle_fragment:Qc,map_particle_pars_fragment:th,metalnessmap_fragment:eh,metalnessmap_pars_fragment:nh,morphinstance_vertex:ih,morphcolor_vertex:sh,morphnormal_vertex:rh,morphtarget_pars_vertex:ah,morphtarget_vertex:oh,normal_fragment_begin:lh,normal_fragment_maps:ch,normal_pars_fragment:hh,normal_pars_vertex:uh,normal_vertex:fh,normalmap_pars_fragment:dh,clearcoat_normal_fragment_begin:ph,clearcoat_normal_fragment_maps:mh,clearcoat_pars_fragment:gh,iridescence_pars_fragment:_h,opaque_fragment:xh,packing:yh,premultiplied_alpha_fragment:vh,project_vertex:Sh,dithering_fragment:Mh,dithering_pars_fragment:bh,roughnessmap_fragment:wh,roughnessmap_pars_fragment:Ah,shadowmap_pars_fragment:Th,shadowmap_pars_vertex:Eh,shadowmap_vertex:Ch,shadowmask_pars_fragment:Rh,skinbase_vertex:Ph,skinning_pars_vertex:Ih,skinning_vertex:Lh,skinnormal_vertex:Dh,specularmap_fragment:Fh,specularmap_pars_fragment:Uh,tonemapping_fragment:Nh,tonemapping_pars_fragment:Oh,transmission_fragment:Bh,transmission_pars_fragment:zh,uv_pars_fragment:kh,uv_pars_vertex:Vh,uv_vertex:Gh,worldpos_vertex:Hh,background_vert:Wh,background_frag:Xh,backgroundCube_vert:qh,backgroundCube_frag:Yh,cube_vert:Zh,cube_frag:Jh,depth_vert:Kh,depth_frag:$h,distance_vert:jh,distance_frag:Qh,equirect_vert:tu,equirect_frag:eu,linedashed_vert:nu,linedashed_frag:iu,meshbasic_vert:su,meshbasic_frag:ru,meshlambert_vert:au,meshlambert_frag:ou,meshmatcap_vert:lu,meshmatcap_frag:cu,meshnormal_vert:hu,meshnormal_frag:uu,meshphong_vert:fu,meshphong_frag:du,meshphysical_vert:pu,meshphysical_frag:mu,meshtoon_vert:gu,meshtoon_frag:_u,points_vert:xu,points_frag:yu,shadow_vert:vu,shadow_frag:Su,sprite_vert:Mu,sprite_frag:bu},F={common:{diffuse:{value:new N(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new N(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new N(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new N(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},lo={basic:{uniforms:Rt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:Rt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new N(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:Rt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new N(0)},specular:{value:new N(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:Rt([F.common,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.roughnessmap,F.metalnessmap,F.fog,F.lights,{emissive:{value:new N(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:Rt([F.common,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.gradientmap,F.fog,F.lights,{emissive:{value:new N(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:Rt([F.common,F.bumpmap,F.normalmap,F.displacementmap,F.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:Rt([F.points,F.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:Rt([F.common,F.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:Rt([F.common,F.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:Rt([F.common,F.bumpmap,F.normalmap,F.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:Rt([F.sprite,F.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:Rt([F.common,F.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:Rt([F.lights,F.fog,{color:{value:new N(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};lo.physical={uniforms:Rt([lo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new N(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new N(0)},specularColor:{value:new N(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var wu=new z;wu.set(-1,0,0,0,1,0,0,0,1);var N0={[lr]:"LINEAR_TONE_MAPPING",[cr]:"REINHARD_TONE_MAPPING",[hr]:"CINEON_TONE_MAPPING",[ur]:"ACES_FILMIC_TONE_MAPPING",[dr]:"AGX_TONE_MAPPING",[pr]:"NEUTRAL_TONE_MAPPING",[fr]:"CUSTOM_TONE_MAPPING"};var O0=new Float32Array(16),B0=new Float32Array(9),z0=new Float32Array(4);var k0={[lr]:"Linear",[cr]:"Reinhard",[hr]:"Cineon",[ur]:"ACESFilmic",[dr]:"AgX",[pr]:"Neutral",[fr]:"Custom"};var V0={[Fa]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};var G0={[Wa]:"ENVMAP_MODE_REFRACTION"};var H0={[ri]:"ENVMAP_BLENDING_MULTIPLY",[Va]:"ENVMAP_BLENDING_MIX",[Ga]:"ENVMAP_BLENDING_ADD"};var Au=new z;Au.set(-1,0,0,0,1,0,0,0,1);var W0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Tu=/^[og]\s*(.+)?/,Eu=/^mtllib /,Cu=/^usemtl /,Ru=/^usemap /,ss=/\s+/,co=new T,wr=new T,ho=new T,uo=new T,Ht=new T,rs=new N;function Pu(){let u={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(t,e){if(this.object&&this.object.fromDeclaration===!1){this.object.name=t,this.object.fromDeclaration=e!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:t||"",fromDeclaration:e!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(i,s){let r=this._finalize(!1);r&&(r.inherited||r.groupCount<=0)&&this.materials.splice(r.index,1);let a={index:this.materials.length,name:i||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:r!==void 0?r.smooth:this.smooth,groupStart:r!==void 0?r.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(o){let c={index:typeof o=="number"?o:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(i){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),i&&this.materials.length>1)for(let r=this.materials.length-1;r>=0;r--)this.materials[r].groupCount<=0&&this.materials.splice(r,1);return i&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},n&&n.name&&typeof n.clone=="function"){let i=n.clone(0);i.inherited=!0,this.object.materials.push(i)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/3)*3},parseNormalIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/3)*3},parseUVIndex:function(t,e){let n=parseInt(t,10);return(n>=0?n-1:n+e/2)*2},addVertex:function(t,e,n){let i=this.vertices,s=this.object.geometry.vertices;s.push(i[t+0],i[t+1],i[t+2]),s.push(i[e+0],i[e+1],i[e+2]),s.push(i[n+0],i[n+1],i[n+2])},addVertexPoint:function(t){let e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addVertexLine:function(t){let e=this.vertices;this.object.geometry.vertices.push(e[t+0],e[t+1],e[t+2])},addNormal:function(t,e,n){let i=this.normals,s=this.object.geometry.normals;s.push(i[t+0],i[t+1],i[t+2]),s.push(i[e+0],i[e+1],i[e+2]),s.push(i[n+0],i[n+1],i[n+2])},addFaceNormal:function(t,e,n){let i=this.vertices,s=this.object.geometry.normals;co.fromArray(i,t),wr.fromArray(i,e),ho.fromArray(i,n),Ht.subVectors(ho,wr),uo.subVectors(co,wr),Ht.cross(uo),Ht.normalize(),s.push(Ht.x,Ht.y,Ht.z),s.push(Ht.x,Ht.y,Ht.z),s.push(Ht.x,Ht.y,Ht.z)},addColor:function(t,e,n){let i=this.colors,s=this.object.geometry.colors;i[t]!==void 0&&s.push(i[t+0],i[t+1],i[t+2]),i[e]!==void 0&&s.push(i[e+0],i[e+1],i[e+2]),i[n]!==void 0&&s.push(i[n+0],i[n+1],i[n+2])},addUV:function(t,e,n){let i=this.uvs,s=this.object.geometry.uvs;s.push(i[t+0],i[t+1]),s.push(i[e+0],i[e+1]),s.push(i[n+0],i[n+1])},addDefaultUV:function(){let t=this.object.geometry.uvs;t.push(0,0),t.push(0,0),t.push(0,0)},addUVLine:function(t){let e=this.uvs;this.object.geometry.uvs.push(e[t+0],e[t+1])},addFace:function(t,e,n,i,s,r,a,o,c){let h=this.vertices.length,l=this.parseVertexIndex(t,h),d=this.parseVertexIndex(e,h),f=this.parseVertexIndex(n,h);if(this.addVertex(l,d,f),this.addColor(l,d,f),a!==void 0&&a!==""){let p=this.normals.length;l=this.parseNormalIndex(a,p),d=this.parseNormalIndex(o,p),f=this.parseNormalIndex(c,p),this.addNormal(l,d,f)}else this.addFaceNormal(l,d,f);if(i!==void 0&&i!==""){let p=this.uvs.length;l=this.parseUVIndex(i,p),d=this.parseUVIndex(s,p),f=this.parseUVIndex(r,p),this.addUV(l,d,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(t){this.object.geometry.type="Points";let e=this.vertices.length;for(let n=0,i=t.length;n<i;n++){let s=this.parseVertexIndex(t[n],e);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(t,e){this.object.geometry.type="Line";let n=this.vertices.length,i=this.uvs.length;for(let s=0,r=t.length-1;s<r;s++)this.addVertexLine(this.parseVertexIndex(t[s],n)),this.addVertexLine(this.parseVertexIndex(t[s+1],n));for(let s=0,r=e.length-1;s<r;s++)this.addUVLine(this.parseUVIndex(e[s],i)),this.addUVLine(this.parseUVIndex(e[s+1],i))}};return u.startObject("",!1),u}var Ar=class extends xt{constructor(t){super(t),this.materials=null}load(t,e,n,i){let s=this,r=new Bt(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(a){try{e(s.parse(a))}catch(o){i?i(o):console.error(o),s.manager.itemError(t)}},n,i)}setMaterials(t){return this.materials=t,this}parse(t){let e=new Pu;t.indexOf(`\r
`)!==-1&&(t=t.replace(/\r\n/g,`
`)),t.indexOf(`\\
`)!==-1&&(t=t.replace(/\\\n/g,""));let n=t.split(`
`),i=[];for(let a=0,o=n.length;a<o;a++){let c=n[a].trimStart();if(c.length===0)continue;let h=c.charAt(0);if(h!=="#")if(h==="v"){let l=c.split(ss);switch(l[0]){case"v":e.vertices.push(parseFloat(l[1]),parseFloat(l[2]),parseFloat(l[3])),l.length>=7?(rs.setRGB(parseFloat(l[4]),parseFloat(l[5]),parseFloat(l[6]),G),e.colors.push(rs.r,rs.g,rs.b)):e.colors.push(void 0,void 0,void 0);break;case"vn":e.normals.push(parseFloat(l[1]),parseFloat(l[2]),parseFloat(l[3]));break;case"vt":e.uvs.push(parseFloat(l[1]),parseFloat(l[2]));break}}else if(h==="f"){let d=c.slice(1).trim().split(ss),f=[];for(let m=0,_=d.length;m<_;m++){let y=d[m];if(y.length>0){let S=y.split("/");f.push(S)}}if(f.length>3&&this.triangulate){let m=f.map(y=>e.parseVertexIndex(y[0],e.vertices.length)/3),_=this.triangulate(e.vertices,m);for(let y=0;y<_.length;y+=3){let S=f[_[y]],g=f[_[y+1]],x=f[_[y+2]];e.addFace(S[0],g[0],x[0],S[1],g[1],x[1],S[2],g[2],x[2])}continue}let p=f[0];for(let m=1,_=f.length-1;m<_;m++){let y=f[m],S=f[m+1];e.addFace(p[0],y[0],S[0],p[1],y[1],S[1],p[2],y[2],S[2])}}else if(h==="l"){let l=c.substring(1).trim().split(ss),d=[],f=[];if(c.indexOf("/")===-1)d=l;else for(let p=0,m=l.length;p<m;p++){let _=l[p].split("/");_[0]!==""&&d.push(_[0]),_[1]!==""&&f.push(_[1])}e.addLineGeometry(d,f)}else if(h==="p"){let d=c.slice(1).trim().split(ss);e.addPointGeometry(d)}else if((i=Tu.exec(c))!==null){let l=(" "+i[0].slice(1).trim()).slice(1);e.startObject(l)}else if(Cu.test(c))e.object.startMaterial(c.substring(7).trim(),e.materialLibraries);else if(Eu.test(c))e.materialLibraries.push(c.substring(7).trim());else if(Ru.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(i=c.split(" "),i.length>1){let d=i[1].trim().toLowerCase();e.object.smooth=d!=="0"&&d!=="off"}else e.object.smooth=!0;let l=e.object.currentMaterial();l&&(l.smooth=e.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}e.finalize();let s=new Jt;if(s.materialLibraries=[].concat(e.materialLibraries),!(e.objects.length===1&&e.objects[0].geometry.vertices.length===0)===!0)for(let a=0,o=e.objects.length;a<o;a++){let c=e.objects[a],h=c.geometry,l=c.materials,d=h.type==="Line",f=h.type==="Points",p=!1;if(h.vertices.length===0)continue;let m=new at;m.setAttribute("position",new W(h.vertices,3)),h.normals.length>0&&m.setAttribute("normal",new W(h.normals,3)),h.colors.length>0&&(p=!0,m.setAttribute("color",new W(h.colors,3))),h.hasUVIndices===!0&&m.setAttribute("uv",new W(h.uvs,2));let _=[];for(let S=0,g=l.length;S<g;S++){let x=l[S],v=x.name+"_"+x.smooth+"_"+p,M=e.materials[v];if(this.materials!==null){if(M=this.materials.create(x.name),d&&M&&!(M instanceof re)){let b=new re;Vt.prototype.copy.call(b,M),b.color.copy(M.color),M=b}else if(f&&M&&!(M instanceof xe)){let b=new xe({size:10,sizeAttenuation:!1});Vt.prototype.copy.call(b,M),b.color.copy(M.color),b.map=M.map,M=b}}M===void 0&&(d?M=new re:f?M=new xe({size:1,sizeAttenuation:!1}):M=new ae,M.name=x.name,M.flatShading=!x.smooth,M.vertexColors=p,e.materials[v]=M),_.push(M)}let y;if(_.length>1){for(let S=0,g=l.length;S<g;S++){let x=l[S];m.addGroup(x.groupStart,x.groupCount,S)}d?y=new vn(m,_):f?y=new Ze(m,_):y=new Gt(m,_)}else d?y=new vn(m,_[0]):f?y=new Ze(m,_[0]):y=new Gt(m,_[0]);y.name=c.name,s.add(y)}else if(e.vertices.length>0){let a=new xe({size:1,sizeAttenuation:!1}),o=new at;o.setAttribute("position",new W(e.vertices,3)),e.colors.length>0&&e.colors[0]!==void 0&&(o.setAttribute("color",new W(e.colors,3)),a.vertexColors=!0);let c=new Ze(o,a);s.add(c)}return s}};var Tr=class extends xt{constructor(t){super(t)}load(t,e,n,i){let s=this,r=new Bt(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(a){try{e(s.parse(a))}catch(o){i?i(o):console.error(o),s.manager.itemError(t)}},n,i)}parse(t){function e(c){let h=new DataView(c),l=32/8*3+32/8*3*3+16/8,d=h.getUint32(80,!0);if(80+32/8+d*l===h.byteLength)return!0;let p=[115,111,108,105,100];for(let m=0;m<5;m++)if(n(p,h,m))return!1;return!0}function n(c,h,l){for(let d=0,f=c.length;d<f;d++)if(c[d]!==h.getUint8(l+d))return!1;return!0}function i(c){let h=new DataView(c),l=h.getUint32(80,!0),d,f,p,m=!1,_,y,S,g,x;for(let C=0;C<=70;C++)h.getUint32(C,!1)==1129270351&&h.getUint8(C+4)==82&&h.getUint8(C+5)==61&&(m=!0,_=new Float32Array(l*3*3),y=h.getUint8(C+6)/255,S=h.getUint8(C+7)/255,g=h.getUint8(C+8)/255,x=h.getUint8(C+9)/255);let v=84,M=50,b=new at,w=new Float32Array(l*3*3),A=new Float32Array(l*3*3),E=new N;for(let C=0;C<l;C++){let R=v+C*M,P=h.getFloat32(R,!0),I=h.getFloat32(R+4,!0),L=h.getFloat32(R+8,!0);if(m){let O=h.getUint16(R+48,!0);(O&32768)===0?(d=(O&31)/31,f=(O>>5&31)/31,p=(O>>10&31)/31):(d=y,f=S,p=g)}for(let O=1;O<=3;O++){let $=R+O*12,q=C*3*3+(O-1)*3;w[q]=h.getFloat32($,!0),w[q+1]=h.getFloat32($+4,!0),w[q+2]=h.getFloat32($+8,!0),A[q]=P,A[q+1]=I,A[q+2]=L,m&&(E.setRGB(d,f,p,G),_[q]=E.r,_[q+1]=E.g,_[q+2]=E.b)}}return b.setAttribute("position",new Z(w,3)),b.setAttribute("normal",new Z(A,3)),m&&(b.setAttribute("color",new Z(_,3)),b.hasColors=!0,b.alpha=x),b}function s(c){let h=new at,l=/solid([\s\S]*?)endsolid/g,d=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/,p=0,m=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,_=new RegExp("vertex"+m+m+m,"g"),y=new RegExp("normal"+m+m+m,"g"),S=[],g=[],x=[],v=new T,M,b=0,w=0,A=0;for(;(M=l.exec(c))!==null;){w=A;let E=M[0],C=(M=f.exec(E))!==null?M[1]:"";for(x.push(C);(M=d.exec(E))!==null;){let I=0,L=0,O=M[0];for(;(M=y.exec(O))!==null;)v.x=parseFloat(M[1]),v.y=parseFloat(M[2]),v.z=parseFloat(M[3]),L++;for(;(M=_.exec(O))!==null;)S.push(parseFloat(M[1]),parseFloat(M[2]),parseFloat(M[3])),g.push(v.x,v.y,v.z),I++,A++;L!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+p),I!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+p),p++}let R=w,P=A-w;h.userData.groupNames=x,h.addGroup(R,P,b),b++}return h.setAttribute("position",new W(S,3)),h.setAttribute("normal",new W(g,3)),h}function r(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let h=new Uint8Array(c.length);for(let l=0;l<c.length;l++)h[l]=c.charCodeAt(l)&255;return h.buffer||h}else return c}let o=a(t);return e(o)?i(o):s(r(t))}};var $t=new N,Er=class extends xt{constructor(t){super(t),this.propertyNameMapping={},this.customPropertyMapping={}}load(t,e,n,i){let s=this,r=new Bt(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(t,function(a){try{e(s.parse(a))}catch(o){i?i(o):console.error(o),s.manager.itemError(t)}},n,i)}setPropertyNameMapping(t){this.propertyNameMapping=t}setCustomPropertyNameMapping(t){this.customPropertyMapping=t}parse(t){function e(g,x=0){let v=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,M="",b=v.exec(g);b!==null&&(M=b[1]);let w={comments:[],elements:[],headerLength:x,objInfo:""},A=M.split(/\r\n|\r|\n/),E;function C(R,P){let I={type:R[0]};return I.type==="list"?(I.name=R[3],I.countType=R[1],I.itemType=R[2]):I.name=R[1],I.name in P&&(I.name=P[I.name]),I}for(let R=0;R<A.length;R++){let P=A[R];if(P=P.trim(),P==="")continue;let I=P.split(/\s+/),L=I.shift();switch(P=I.join(" "),L){case"format":w.format=I[0],w.version=I[1];break;case"comment":w.comments.push(P);break;case"element":E!==void 0&&w.elements.push(E),E={},E.name=I[0],E.count=parseInt(I[1]),E.properties=[];break;case"property":E.properties.push(C(I,S.propertyNameMapping));break;case"obj_info":w.objInfo=P;break;default:console.log("unhandled",L,I)}}return E!==void 0&&w.elements.push(E),w}function n(g,x){switch(x){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(g);case"float":case"double":case"float32":case"float64":return parseFloat(g)}}function i(g,x){let v={};for(let M=0;M<g.length;M++){if(x.empty())return null;if(g[M].type==="list"){let b=[],w=n(x.next(),g[M].countType);for(let A=0;A<w;A++){if(x.empty())return null;b.push(n(x.next(),g[M].itemType))}v[g[M].name]=b}else v[g[M].name]=n(x.next(),g[M].type)}return v}function s(){let g={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[],descriptors:{}};for(let x of Object.keys(S.customPropertyMapping))g[x]=[];return g}function r(g){switch(g){case"int8":case"char":return Gn;case"uint8":case"uchar":return Hn;case"int16":case"short":return Wn;case"uint16":case"ushort":return De;case"int32":case"int":return Xn;case"uint32":case"uint":return xn;case"float32":case"float":return W;case"float64":case"double":return Cr}}function a(g){switch(g){case"uchar":case"uint8":return 1/255;case"ushort":case"uint16":return 1/65535;case"float":case"float32":case"double":case"float64":return 1;default:return 1/255}}function o(g){return g==="float"||g==="float32"||g==="double"||g==="float64"}function c(g){function x(q){for(let Y of q){let J=g.find(j=>j.name===Y);if(J)return J}return null}let v=x(["x","px","posx"]),M=x(["y","py","posy"]),b=x(["z","pz","posz"]),w=x(["nx","normalx"]),A=x(["ny","normaly"]),E=x(["nz","normalz"]),C=x(["s","u","texture_u","tx"]),R=x(["t","v","texture_v","ty"]),P=x(["red","diffuse_red","r","diffuse_r"]),I=x(["green","diffuse_green","g","diffuse_g"]),L=x(["blue","diffuse_blue","b","diffuse_b"]),O=x(["texcoord"]),$={};for(let q of Object.keys(S.customPropertyMapping)){let J=S.customPropertyMapping[q].map(tt=>g.find(bt=>bt.name===tt)),j=J.filter(tt=>tt).map(tt=>tt.type),rt=j.length>0&&j.every(tt=>tt===j[0]);$[q]={type:rt?j[0]:"float32",usage:J.every(tt=>tt!==void 0)}}return{position:{names:[v?v.name:"x",M?M.name:"y",b?b.name:"z"],type:v?v.type:"float32",usage:!!(v&&M&&b)},normal:{names:[w?w.name:"nx",A?A.name:"ny",E?E.name:"nz"],type:w?w.type:"float32",usage:!!(w&&A&&E)},uv:{names:[C?C.name:"s",R?R.name:"t"],type:C?C.type:"float32",usage:!!(C&&R)},texcoord:{type:O?O.itemType:"float32",usage:!!O},color:{names:[P?P.name:"red",I?I.name:"green",L?L.name:"blue"],type:P?P.type:"uchar",usage:!!(P&&I&&L)},custom:$}}function h(g,x){let v=s(),M=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,b,w;(w=M.exec(g))!==null?b=w[1].split(/\s+/):b=[];let A=new Rr(b);t:for(let E=0;E<x.elements.length;E++){let C=x.elements[E],R=c(C.properties);v.descriptors[C.name]=R;for(let P=0;P<C.count;P++){let I=i(C.properties,A);if(!I)break t;d(v,C.name,I,R)}}return l(v)}function l(g){let x=new at,v=g.descriptors.vertex;g.indices.length>0&&x.setIndex(g.indices);let M=r(v?v.position.type:"float32");if(x.setAttribute("position",new M(g.vertices,3)),g.normals.length>0){let b=r(v.normal.type);x.setAttribute("normal",new b(g.normals,3))}if(g.uvs.length>0){let b=r(v.uv.type);x.setAttribute("uv",new b(g.uvs,2))}if(g.colors.length>0){let b=v.color.type,w=!o(b),A=r(b);x.setAttribute("color",new A(g.colors,3,w))}for(let b of Object.keys(S.customPropertyMapping))if(g[b].length>0){let w=r(v.custom[b].type);x.setAttribute(b,new w(g[b],S.customPropertyMapping[b].length))}if(g.faceVertexUvs.length>0||g.faceVertexColors.length>0){if(x=x.toNonIndexed(),g.faceVertexUvs.length>0){let b=r(g.descriptors.face.texcoord.type);x.setAttribute("uv",new b(g.faceVertexUvs,2))}if(g.faceVertexColors.length>0){let b=g.descriptors.face.color.type,w=!o(b),A=r(b);x.setAttribute("color",new A(g.faceVertexColors,3,w))}}return x.computeBoundingSphere(),x}function d(g,x,v,M){if(x==="vertex"){let{position:b,normal:w,uv:A,color:E}=M;if(b.usage&&g.vertices.push(v[b.names[0]],v[b.names[1]],v[b.names[2]]),w.usage&&g.normals.push(v[w.names[0]],v[w.names[1]],v[w.names[2]]),A.usage&&g.uvs.push(v[A.names[0]],v[A.names[1]]),E.usage){let C=a(E.type),R=o(E.type);$t.setRGB(v[E.names[0]]*C,v[E.names[1]]*C,v[E.names[2]]*C,G);let P=1/C;g.colors.push(R?$t.r:Math.round($t.r*P),R?$t.g:Math.round($t.g*P),R?$t.b:Math.round($t.b*P))}for(let C of Object.keys(S.customPropertyMapping))for(let R of S.customPropertyMapping[C])g[C].push(v[R])}else if(x==="face"){let b=v.vertex_indices||v.vertex_index,w=v.texcoord;if(b.length>4&&S.triangulate){let E=S.triangulate(g.vertices,b);for(let C=0;C<E.length;C+=3){let R=E.slice(C,C+3).map(P=>b[P]);d(g,x,{...v,vertex_indices:R,texcoord:null},M)}return}b.length===3?(g.indices.push(b[0],b[1],b[2]),w&&w.length===6&&(g.faceVertexUvs.push(w[0],w[1]),g.faceVertexUvs.push(w[2],w[3]),g.faceVertexUvs.push(w[4],w[5]))):b.length===4&&(g.indices.push(b[0],b[1],b[2]),g.indices.push(b[0],b[2],b[3]),w&&w.length===8&&(g.faceVertexUvs.push(w[0],w[1]),g.faceVertexUvs.push(w[2],w[3]),g.faceVertexUvs.push(w[4],w[5]),g.faceVertexUvs.push(w[0],w[1]),g.faceVertexUvs.push(w[4],w[5]),g.faceVertexUvs.push(w[6],w[7])));let{color:A}=M;if(A.usage){let E=a(A.type);$t.setRGB(v[A.names[0]]*E,v[A.names[1]]*E,v[A.names[2]]*E,G);let C=1/E,R=$t.r*C,P=$t.g*C,I=$t.b*C;g.faceVertexColors.push(R,P,I),g.faceVertexColors.push(R,P,I),g.faceVertexColors.push(R,P,I),b.length===4&&(g.faceVertexColors.push(R,P,I),g.faceVertexColors.push(R,P,I),g.faceVertexColors.push(R,P,I))}}}function f(g,x){let v={},M=0;for(let b=0;b<x.length;b++){let w=x[b],A=w.valueReader;if(w.type==="list"){let E=[],C=w.countReader.read(g+M);M+=w.countReader.size;for(let R=0;R<C;R++)E.push(A.read(g+M)),M+=A.size;v[w.name]=E}else v[w.name]=A.read(g+M),M+=A.size}return[v,M]}function p(g,x,v){function M(b,w,A){switch(w){case"int8":case"char":return{read:E=>b.getInt8(E),size:1};case"uint8":case"uchar":return{read:E=>b.getUint8(E),size:1};case"int16":case"short":return{read:E=>b.getInt16(E,A),size:2};case"uint16":case"ushort":return{read:E=>b.getUint16(E,A),size:2};case"int32":case"int":return{read:E=>b.getInt32(E,A),size:4};case"uint32":case"uint":return{read:E=>b.getUint32(E,A),size:4};case"float32":case"float":return{read:E=>b.getFloat32(E,A),size:4};case"float64":case"double":return{read:E=>b.getFloat64(E,A),size:8}}}for(let b=0,w=g.length;b<w;b++){let A=g[b];A.type==="list"?(A.countReader=M(x,A.countType,v),A.valueReader=M(x,A.itemType,v)):A.valueReader=M(x,A.type,v)}}function m(g,x){let v=s(),M=x.format==="binary_little_endian",b=new DataView(g,x.headerLength),w,A=0;for(let E=0;E<x.elements.length;E++){let C=x.elements[E],R=C.properties,P=c(R);v.descriptors[C.name]=P,p(R,b,M);for(let I=0;I<C.count;I++){w=f(A,R),A+=w[1];let L=w[0];d(v,C.name,L,P)}}return l(v)}function _(g){let x=0,v=!0,M="",b=[],w=new TextDecoder().decode(g.subarray(0,5)),A=/^ply\r\n/.test(w);do{let E=String.fromCharCode(g[x++]);E!==`
`&&E!=="\r"?M+=E:(M==="end_header"&&(v=!1),M!==""&&(b.push(M),M=""))}while(v&&x<g.length);return A===!0&&x++,{headerText:b.join("\r")+"\r",headerLength:x}}let y,S=this;if(t instanceof ArrayBuffer){let g=new Uint8Array(t),{headerText:x,headerLength:v}=_(g),M=e(x,v);if(M.format==="ascii"){let b=new TextDecoder().decode(g);y=h(b,M)}else y=m(t,M)}else y=h(t,e(t));return y}},Cr=class extends Z{constructor(t,e,n){super(new Float64Array(t),e,n)}},Rr=class{constructor(t){this.arr=t,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}};var zt=Uint8Array,En=Uint16Array,Iu=Int32Array,fo=new zt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),po=new zt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Lu=new zt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mo=function(u,t){for(var e=new En(31),n=0;n<31;++n)e[n]=t+=1<<u[n-1];for(var i=new Iu(e[30]),n=1;n<30;++n)for(var s=e[n];s<e[n+1];++s)i[s]=s-e[n]<<5|n;return{b:e,r:i}},go=mo(fo,2),_o=go.b,Du=go.r;_o[28]=258,Du[258]=28;var xo=mo(po,0),Fu=xo.b,Q0=xo.r,Dr=new En(32768);for(K=0;K<32768;++K)be=(K&43690)>>1|(K&21845)<<1,be=(be&52428)>>2|(be&13107)<<2,be=(be&61680)>>4|(be&3855)<<4,Dr[K]=((be&65280)>>8|(be&255)<<8)>>1;var be,K,ai=(function(u,t,e){for(var n=u.length,i=0,s=new En(t);i<n;++i)u[i]&&++s[u[i]-1];var r=new En(t);for(i=1;i<t;++i)r[i]=r[i-1]+s[i-1]<<1;var a;if(e){a=new En(1<<t);var o=15-t;for(i=0;i<n;++i)if(u[i])for(var c=i<<4|u[i],h=t-u[i],l=r[u[i]-1]++<<h,d=l|(1<<h)-1;l<=d;++l)a[Dr[l]>>o]=c}else for(a=new En(n),i=0;i<n;++i)u[i]&&(a[i]=Dr[r[u[i]-1]++]>>15-u[i]);return a}),oi=new zt(288);for(K=0;K<144;++K)oi[K]=8;var K;for(K=144;K<256;++K)oi[K]=9;var K;for(K=256;K<280;++K)oi[K]=7;var K;for(K=280;K<288;++K)oi[K]=8;var K,yo=new zt(32);for(K=0;K<32;++K)yo[K]=5;var K;var Uu=ai(oi,9,1);var Nu=ai(yo,5,1),Pr=function(u){for(var t=u[0],e=1;e<u.length;++e)u[e]>t&&(t=u[e]);return t},jt=function(u,t,e){var n=t/8|0;return(u[n]|u[n+1]<<8)>>(t&7)&e},Ir=function(u,t){var e=t/8|0;return(u[e]|u[e+1]<<8|u[e+2]<<16)>>(t&7)},Ou=function(u){return(u+7)/8|0},Ur=function(u,t,e){return(t==null||t<0)&&(t=0),(e==null||e>u.length)&&(e=u.length),new zt(u.subarray(t,e))};var Bu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Pt=function(u,t,e){var n=new Error(t||Bu[u]);if(n.code=u,Error.captureStackTrace&&Error.captureStackTrace(n,Pt),!e)throw n;return n},vo=function(u,t,e,n){var i=u.length,s=n?n.length:0;if(!i||t.f&&!t.l)return e||new zt(0);var r=!e,a=r||t.i!=2,o=t.i;r&&(e=new zt(i*3));var c=function(_t){var St=e.length;if(_t>St){var et=new zt(Math.max(St*2,_t));et.set(e),e=et}},h=t.f||0,l=t.p||0,d=t.b||0,f=t.l,p=t.d,m=t.m,_=t.n,y=i*8;do{if(!f){h=jt(u,l,1);var S=jt(u,l+1,3);if(l+=3,S)if(S==1)f=Uu,p=Nu,m=9,_=5;else if(S==2){var M=jt(u,l,31)+257,b=jt(u,l+10,15)+4,w=M+jt(u,l+5,31)+1;l+=14;for(var A=new zt(w),E=new zt(19),C=0;C<b;++C)E[Lu[C]]=jt(u,l+C*3,7);l+=b*3;for(var R=Pr(E),P=(1<<R)-1,I=ai(E,R,1),C=0;C<w;){var L=I[jt(u,l,P)];l+=L&15;var g=L>>4;if(g<16)A[C++]=g;else{var O=0,$=0;for(g==16?($=3+jt(u,l,3),l+=2,O=A[C-1]):g==17?($=3+jt(u,l,7),l+=3):g==18&&($=11+jt(u,l,127),l+=7);$--;)A[C++]=O}}var q=A.subarray(0,M),Y=A.subarray(M);m=Pr(q),_=Pr(Y),f=ai(q,m,1),p=ai(Y,_,1)}else Pt(1);else{var g=Ou(l)+4,x=u[g-4]|u[g-3]<<8,v=g+x;if(v>i){o&&Pt(0);break}a&&c(d+x),e.set(u.subarray(g,v),d),t.b=d+=x,t.p=l=v*8,t.f=h;continue}if(l>y){o&&Pt(0);break}}a&&c(d+131072);for(var J=(1<<m)-1,j=(1<<_)-1,rt=l;;rt=l){var O=f[Ir(u,l)&J],tt=O>>4;if(l+=O&15,l>y){o&&Pt(0);break}if(O||Pt(2),tt<256)e[d++]=tt;else if(tt==256){rt=l,f=null;break}else{var bt=tt-254;if(tt>264){var C=tt-257,gt=fo[C];bt=jt(u,l,(1<<gt)-1)+_o[C],l+=gt}var vt=p[Ir(u,l)&j],Xt=vt>>4;vt||Pt(3),l+=vt&15;var Y=Fu[Xt];if(Xt>3){var gt=po[Xt];Y+=Ir(u,l)&(1<<gt)-1,l+=gt}if(l>y){o&&Pt(0);break}a&&c(d+131072);var Dt=d+bt;if(d<Y){var B=s-Y,it=Math.min(Y,Dt);for(B+d<0&&Pt(3);d<it;++d)e[d]=n[B+d]}for(;d<Dt;++d)e[d]=e[d-Y]}}t.l=f,t.p=rt,t.b=d,t.f=h,f&&(h=1,t.m=m,t.d=p,t.n=_)}while(!h);return d!=e.length&&r?Ur(e,0,d):e.subarray(0,d)};var zu=new zt(0);var oe=function(u,t){return u[t]|u[t+1]<<8},Wt=function(u,t){return(u[t]|u[t+1]<<8|u[t+2]<<16|u[t+3]<<24)>>>0},Lr=function(u,t){return Wt(u,t)+Wt(u,t+4)*4294967296};var ku=function(u,t){return((u[0]&15)!=8||u[0]>>4>7||(u[0]<<8|u[1])%31)&&Pt(6,"invalid zlib data"),(u[1]>>5&1)==+!t&&Pt(6,"invalid zlib data: "+(u[1]&32?"need":"unexpected")+" dictionary"),(u[1]>>3&4)+2};function Vu(u,t){return vo(u,{i:2},t&&t.out,t&&t.dictionary)}function So(u,t){return vo(u.subarray(ku(u,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}var Fr=typeof TextDecoder<"u"&&new TextDecoder,Gu=0;try{Fr.decode(zu,{stream:!0}),Gu=1}catch{}var Hu=function(u){for(var t="",e=0;;){var n=u[e++],i=(n>127)+(n>223)+(n>239);if(e+i>u.length)return{s:t,r:Ur(u,e-1)};i?i==3?(n=((n&15)<<18|(u[e++]&63)<<12|(u[e++]&63)<<6|u[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|u[e++]&63):t+=String.fromCharCode((n&15)<<12|(u[e++]&63)<<6|u[e++]&63):t+=String.fromCharCode(n)}};function Wu(u,t){if(t){for(var e="",n=0;n<u.length;n+=16384)e+=String.fromCharCode.apply(null,u.subarray(n,n+16384));return e}else{if(Fr)return Fr.decode(u);var i=Hu(u),s=i.s,e=i.r;return e.length&&Pt(8),s}}var Xu=function(u,t){return t+30+oe(u,t+26)+oe(u,t+28)},qu=function(u,t,e){var n=oe(u,t+28),i=oe(u,t+30),s=Wu(u.subarray(t+46,t+46+n),!(oe(u,t+8)&2048)),r=t+46+n,a=Yu(u,r,i,e,Wt(u,t+20),Wt(u,t+24),Wt(u,t+42)),o=a[0],c=a[1],h=a[2];return[oe(u,t+10),o,c,s,r+i+oe(u,t+32),h]},Yu=function(u,t,e,n,i,s,r){var a=i==4294967295,o=s==4294967295,c=r==4294967295,h=t+e,l=a+o+c;if(n&&l){for(;t+4<h;t+=4+oe(u,t+2))if(oe(u,t)==1)return[a?Lr(u,t+4+8*o):i,o?Lr(u,t+4):s,c?Lr(u,t+4+8*(o+a)):r,1];n<2&&Pt(13)}return[i,s,r,0]};function Mo(u,t){for(var e={},n=u.length-22;Wt(u,n)!=101010256;--n)(!n||u.length-n>65558)&&Pt(13);var i=oe(u,n+8);if(!i)return{};var s=Wt(u,n+16),r=Wt(u,n-20)==117853008;if(r){var a=Wt(u,n-12);r=Wt(u,a)==101075792,r&&(i=Wt(u,a+32),s=Wt(u,a+48))}for(var o=t&&t.filter,c=0;c<i;++c){var h=qu(u,s,r),l=h[0],d=h[1],f=h[2],p=h[3],m=h[4],_=h[5],y=Xu(u,_);s=m,(!o||o({name:p,size:d,originalSize:f,compression:l}))&&(l?l==8?e[p]=Vu(u.subarray(y,y+d),{out:new zt(f)}):Pt(14,"unknown compression type "+l):e[p]=Ur(u,y,y+d))}return e}var Zu=/^def\s+(?:(\w+)\s+)?"?([^"]+)"?$/,Ju=/^string\s+(\w+)$/,Ku=/^(?:uniform\s+)?(\w+(?:\[\])?)\s+(.+)$/,as=Symbol("valueMetadata"),os={Attribute:1,Prim:6,Relationship:8},ls=class{parseText(t){t=this._preprocess(t);let e={},n=t.split(`
`),i=null,s=e,r=[e];for(let a of n)if(a.includes("=")){let o=this._findAssignmentOperator(a);if(o===-1){i=a.trim();continue}let c=a.slice(0,o).trim(),h=a.slice(o+1).trim();if(h.endsWith("{")){let l={};r.push(l),s[c]=l,s=l}else if(h.endsWith("(")){let l=h.slice(0,-1).trim();s[c]=l;let d={};s[as]===void 0&&(s[as]={}),s[as][c]=d,r.push(d),s=d}else s[c]=h}else if(a.includes(":")&&!a.includes("=")){let o=a.indexOf(":"),c=a.slice(0,o).trim(),h=a.slice(o+1).trim();/^-?[\d.]+$/.test(c)&&(s[c]=h)}else if(a.endsWith("{")){i=a.slice(0,-1).trim()||i;let o=s[i]||{};r.push(o),s[i]=o,s=o}else if(a.endsWith("}")){if(r.pop(),r.length===0)continue;s=r[r.length-1]}else if(a.endsWith("(")){let o={};r.push(o),i=a.split("(")[0].trim()||i,s[i]=o,s=o}else a.endsWith(")")?(r.pop(),s=r[r.length-1]):a.trim()&&(i=a.trim());return e}_preprocess(t){t=this._stripBlockComments(t),t=this._collapseTripleQuotedStrings(t);let e=t.split(`
`),n=[],i=!1,s=0,r=0,a="";for(let o=0;o<e.length;o++){let c=e[o];c=this._stripInlineComment(c);let h=c.trim();if(i){a+=" "+h;for(let l of h)l==="["?s++:l==="]"?s--:l==="("&&s>0?r++:l===")"&&s>0&&r--;s===0&&r===0&&(n.push(a),a="",i=!1)}else{if(h.includes("=")){let l=this._findAssignmentOperator(h);if(l!==-1){let d=h.slice(l+1).trim(),f=0,p=0;for(let m of d)m==="["?f++:m==="]"&&p++;if(f>p){i=!0,s=f-p,r=0,a=h;continue}}}n.push(h)}}return n.join(`
`)}_stripBlockComments(t){let e=/\/\*|"""|'''|["']/g,n="",i=0;for(;i<t.length;){e.lastIndex=i;let s=e.exec(t);if(s===null){n+=t.slice(i);break}let r=s.index,a=s[0];if(a==="/*"){n+=t.slice(i,r);let o=t.indexOf("*/",r+2);i=o===-1?t.length:o+2}else{let o=this._findStringEnd(t,r,a);n+=t.slice(i,o),i=o}}return n}_findStringEnd(t,e,n){if(n.length===3){let i=t.indexOf(n,e+3);return i===-1?t.length:i+3}for(let i=e+1;i<t.length;i++){let s=t[i];if(s==="\\")i++;else{if(s===n)return i+1;if(s===`
`)return i}}return t.length}_collapseTripleQuotedStrings(t){let e=/'''|"""/g,n="",i=0;for(;i<t.length;){e.lastIndex=i;let s=e.exec(t);if(s===null){n+=t.slice(i);break}let r=s.index,a=s[0];n+=t.slice(i,r);let o=t.indexOf(a,r+3),c=t.slice(r+3,o===-1?t.length:o);if(n+=a+c.replace(/\r/g,"").replace(/\n/g,"\\n"),o===-1)break;n+=a,i=o+3}return n}_stripInlineComment(t){if(t.trim().startsWith("#usda"))return t;let e=!1,n=null,i=!1;for(let s=0;s<t.length;s++){let r=t[s];if(i){i=!1;continue}if(r==="\\"){i=!0;continue}if(!e&&(r==='"'||r==="'"))e=!0,n=r;else if(e&&r===n)e=!1,n=null;else if(!e&&r==="#")return t.slice(0,s).trimEnd()}return t}_findAssignmentOperator(t){let e=!1,n=null,i=!1;for(let s=0;s<t.length;s++){let r=t[s];if(i){i=!1;continue}if(r==="\\"){i=!0;continue}if(!e&&(r==='"'||r==="'"))e=!0,n=r;else if(e&&r===n)e=!1,n=null;else if(!e&&r==="=")return s}return-1}parseData(t){let e=this.parseText(t),n={},i={};if("#usda 1.0"in e){let r=e["#usda 1.0"];r.upAxis&&(i.upAxis=r.upAxis.replace(/"/g,"")),r.defaultPrim&&(i.defaultPrim=r.defaultPrim.replace(/"/g,"")),r.metersPerUnit!==void 0&&(i.metersPerUnit=parseFloat(r.metersPerUnit)),r.framesPerSecond!==void 0&&(i.framesPerSecond=parseFloat(r.framesPerSecond)),r.timeCodesPerSecond!==void 0&&(i.timeCodesPerSecond=parseFloat(r.timeCodesPerSecond))}n["/"]={specType:os.Prim,fields:i};let s=(r,a)=>{let o=[];for(let c in r){if(c==="#usda 1.0"||c==="variants")continue;let h=c.match(Zu);if(h){let l=h[1]||"",d=h[2],f=a==="/"?"/"+d:a+"/"+d;o.push(d);let p={typeName:l},m=r[c];this._extractPrimData(m,f,p,n,os),n[f]={specType:os.Prim,fields:p},s(m,f)}}o.length>0&&n[a]&&(n[a].fields.primChildren=o)};return s(e,"/"),this._inferSkelElementSize(n),{specsByPath:n}}_inferSkelElementSize(t){for(let e in t){let n=t[e];if(n.specType!==os.Prim||n.fields.typeName!=="Mesh")continue;let i=t[e+".points"];if(!i||!i.fields.default)continue;let s=i.fields.default.length/3;s!==0&&(this._inferElementSize(t[e+".primvars:skel:jointIndices"],s),this._inferElementSize(t[e+".primvars:skel:jointWeights"],s))}}_inferElementSize(t,e){if(!t||t.fields.elementSize!==void 0||!t.fields.default)return;let n=t.fields.default.length;n>0&&n%e===0&&(t.fields.elementSize=n/e)}_extractPrimData(t,e,n,i,s){if(!(!t||typeof t!="object"))for(let r in t){if(r.startsWith("def "))continue;if(r==="prepend references"){n.references=[t[r]];continue}if(r==="payload"){n.payload=t[r];continue}if(r==="variants"){let o={},c=t[r];for(let h in c){let l=h.match(Ju);if(l){let d=l[1],f=c[h].replace(/"/g,"");o[d]=f}}Object.keys(o).length>0&&(n.variantSelection=o);continue}if(r.startsWith("rel ")){let o=r.slice(4),c=e+"."+o,h=t[r].replace(/[<>]/g,""),l=t[as]?.[r],d={targetPaths:[h]};l?.bindMaterialAs!==void 0&&(d.bindMaterialAs=this._parseString(String(l.bindMaterialAs).trim())),i[c]={specType:s.Relationship,fields:d};continue}if(r.includes("xformOpOrder")){let o=t[r].replace(/[\[\]]/g,"").split(",").map(c=>c.trim().replace(/"/g,""));n.xformOpOrder=o;continue}let a=r.match(Ku);if(a){let o=a[1],c=a[2],h=t[r];if(c.endsWith(".connect")){let l=c.slice(0,-8),d=e+"."+l,f=String(h).trim();f.startsWith("<")&&(f=f.slice(1)),f.endsWith(">")&&(f=f.slice(0,-1)),i[d]||(i[d]={specType:s.Attribute,fields:{typeName:o}}),i[d].fields.connectionPaths=[f];continue}if(c.endsWith(".timeSamples")&&typeof h=="object"){let l=c.slice(0,-12),d=e+"."+l,f=[],p=[];for(let _ in h){let y=parseFloat(_);isNaN(y)||(f.push(y),p.push(this._parseAttributeValue(o,h[_])))}let m=f.map((_,y)=>({t:_,v:p[y]})).sort((_,y)=>_.t-y.t);i[d]={specType:s.Attribute,fields:{timeSamples:{times:m.map(_=>_.t),values:m.map(_=>_.v)},typeName:o}}}else{let l=this._parseAttributeValue(o,h),d=e+"."+c;i[d]?(i[d].fields.default=l,i[d].fields.typeName=o):i[d]={specType:s.Attribute,fields:{default:l,typeName:o}}}}}}_parseAttributeValue(t,e){if(e==null)return;let n=String(e).trim();if(t.endsWith("[]")){let i;try{let s=n.replace(/\(/g,"[").replace(/\)/g,"]");s.endsWith(",")&&(s=s.slice(0,-1));let r=JSON.parse(s);i=Array.isArray(r)&&Array.isArray(r[0])?r.flat():r}catch{i=n.replace(/[\[\]]/g,"").split(",").map(a=>{let o=a.trim(),c=parseFloat(o);return isNaN(c)?o.replace(/"/g,""):c})}if(t.startsWith("quat"))for(let s=0;s<i.length;s+=4){let r=i[s];i[s]=i[s+1],i[s+1]=i[s+2],i[s+2]=i[s+3],i[s+3]=r}return i}if(t.includes("3")||t.includes("2")||t.includes("4"))return n.replace(/[()]/g,"").split(",").map(r=>parseFloat(r.trim()));if(t.startsWith("quat")){let s=n.replace(/[()]/g,"").split(",").map(r=>parseFloat(r.trim()));return[s[1],s[2],s[3],s[0]]}return t.includes("matrix")?n.replace(/[()]/g,"").split(",").map(r=>parseFloat(r.trim())):t==="float"||t==="double"||t==="int"?parseFloat(n):t==="string"||t==="token"?this._parseString(n):t==="asset"?n.replace(/@/g,"").replace(/"/g,""):this._parseString(n)}_parseString(t){(t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'"))&&(t=t.slice(1,-1));let e="",n=0;for(;n<t.length;)if(t[n]==="\\"&&n+1<t.length){let i=t[n+1];switch(i){case"n":e+=`
`;break;case"t":e+="	";break;case"r":e+="\r";break;case"\\":e+="\\";break;case'"':e+='"';break;case"'":e+="'";break;default:e+=i;break}n+=2}else e+=t[n],n++;return e}};var Nr=new TextDecoder,wo=new Float32Array(32);for(let u=0;u<32;u++)wo[u]=Math.pow(2,u-15);var $u=Math.pow(2,-14),D={Invalid:0,Bool:1,UChar:2,Int:3,UInt:4,Int64:5,UInt64:6,Half:7,Float:8,Double:9,String:10,Token:11,AssetPath:12,Matrix2d:13,Matrix3d:14,Matrix4d:15,Quatd:16,Quatf:17,Quath:18,Vec2d:19,Vec2f:20,Vec2h:21,Vec2i:22,Vec3d:23,Vec3f:24,Vec3h:25,Vec3i:26,Vec4d:27,Vec4f:28,Vec4h:29,Vec4i:30,Dictionary:31,TokenListOp:32,StringListOp:33,PathListOp:34,ReferenceListOp:35,IntListOp:36,Int64ListOp:37,UIntListOp:38,UInt64ListOp:39,PathVector:40,TokenVector:41,Specifier:42,Permission:43,Variability:44,VariantSelectionMap:45,TimeSamples:46,Payload:47,DoubleVector:48,LayerOffsetVector:49,StringVector:50,ValueBlock:51,Value:52,UnregisteredValue:53,UnregisteredValueListOp:54,PayloadListOp:55,TimeCode:56,PathExpression:57,Relocates:58,Spline:59,AnimationBlock:60},ju=4294967295,Qu=105,tf=116;function bo(u,t,e,n,i,s){for(;t<e;){let r=u[t++];if(t>e)break;let a=r>>4;if(a===15){let l;do{if(t>=e)break;l=u[t++],a+=l}while(l===255&&t<e)}if(a>0){t+a>e&&(a=e-t);for(let l=0;l<a&&!(i>=s);l++)n[i++]=u[t++]}if(t>=e||t+2>e)break;let o=u[t++]|u[t++]<<8;if(o===0)break;let c=(r&15)+4;if(c===19){let l;do{if(t>=e)break;l=u[t++],c+=l}while(l===255&&t<e)}let h=i-o;if(h<0)break;for(let l=0;l<c&&!(i>=s);l++)n[i++]=n[h+l]}return i}function Or(u,t){let e=new Uint8Array(t),n=u[0];if(n===0)return bo(u,1,u.length,e,0,t),e;{let s=1,r=[];for(let c=0;c<n;c++){let h=(u[s]|u[s+1]<<8|u[s+2]<<16|u[s+3]<<24)>>>0;r.push(h),s+=4}let a=s,o=0;for(let c=0;c<n;c++){let h=r[c],l=Math.min(65536,t-o);bo(u,a,a+h,e,o,o+l),a+=h,o+=l}return e}}function Qt(u,t){let e=t*4+(t*2+7>>3)+4,n=Or(new Uint8Array(u),e);return ef(n,t)}function ef(u,t){let e=new DataView(u.buffer,u.byteOffset,u.byteLength),n=0,i=e.getInt32(n,!0);n+=4;let s=t*2+7>>3,r=n,a=n+s,o=new Int32Array(t),c=0,h=r,l=a;for(let d=0;d<t;){let f=u[h++];for(let p=0;p<4&&d<t;p++,d++){let m=f>>p*2&3,_=0;switch(m){case 0:_=i;break;case 1:_=e.getInt8(l),l+=1;break;case 2:_=e.getInt16(l,!0),l+=2;break;case 3:_=e.getInt32(l,!0),l+=4;break}c+=_,o[d]=c}}return o}var Br=class{constructor(t){this.buffer=t,this.view=new DataView(t),this.offset=0}seek(t){this.offset=t}tell(){return this.offset}readUint8(){let t=this.view.getUint8(this.offset);return this.offset+=1,t}readInt8(){let t=this.view.getInt8(this.offset);return this.offset+=1,t}readUint16(){let t=this.view.getUint16(this.offset,!0);return this.offset+=2,t}readInt16(){let t=this.view.getInt16(this.offset,!0);return this.offset+=2,t}readUint32(){let t=this.view.getUint32(this.offset,!0);return this.offset+=4,t}readInt32(){let t=this.view.getInt32(this.offset,!0);return this.offset+=4,t}readUint64(){let t=this.view.getUint32(this.offset,!0),e=this.view.getUint32(this.offset+4,!0);return this.offset+=8,e*4294967296+t}readInt64(){let t=this.view.getUint32(this.offset,!0),e=this.view.getInt32(this.offset+4,!0);return this.offset+=8,e*4294967296+t}readFloat32(){let t=this.view.getFloat32(this.offset,!0);return this.offset+=4,t}readFloat64(){let t=this.view.getFloat64(this.offset,!0);return this.offset+=8,t}readBytes(t){let e=new Uint8Array(this.buffer,this.offset,t);return this.offset+=t,e}readString(t){let e=this.readBytes(t),n=0;for(;n<t&&e[n]!==0;)n++;return Nr.decode(e.subarray(0,n))}},Qe=class{constructor(t,e){this.lo=t,this.hi=e}get isArray(){return(this.hi&2147483648)!==0}get isInlined(){return(this.hi&1073741824)!==0}get isCompressed(){return(this.hi&536870912)!==0}get typeEnum(){return this.hi>>16&255}get payload(){return this.lo+(this.hi&65535)*4294967296}getInlinedValue(){return this.lo}},cs=class{parseData(t){this.buffer=t instanceof ArrayBuffer?t:t.buffer,this.reader=new Br(this.buffer),this.version={major:0,minor:0,patch:0},this._conversionBuffer=new ArrayBuffer(4),this._conversionView=new DataView(this._conversionBuffer),this._readBootstrap(),this._readTOC(),this._readTokens(),this._readStrings(),this._readFields(),this._readFieldSets(),this._readPaths(),this._readSpecs(),this.specsByPath={};for(let e of this.specs){let n=this.paths[e.pathIndex];if(!n)continue;let i=this._getFieldsForSpec(e);this.specsByPath[n]={specType:e.specType,fields:i}}return{specsByPath:this.specsByPath}}_readBootstrap(){let t=this.reader;if(t.seek(0),t.readString(8)!=="PXR-USDC")throw new Error("THREE.USDCParser: Not a valid USDC file.");this.version.major=t.readUint8(),this.version.minor=t.readUint8(),this.version.patch=t.readUint8(),t.readBytes(5),this.tocOffset=t.readUint64()}_readTOC(){let t=this.reader;t.seek(this.tocOffset);let e=t.readUint64();this.sections={};for(let n=0;n<e;n++){let i=t.readString(16),s=t.readUint64(),r=t.readUint64();this.sections[i]={start:s,size:r}}}_readTokens(){let t=this.sections.TOKENS;if(!t)return;let e=this.reader;e.seek(t.start);let n=e.readUint64();if(this.tokens=[],this.version.major===0&&this.version.minor<4){let i=e.readUint64(),s=e.readBytes(i),r=0;for(let a=0;a<n;a++){let o=r;for(;o<s.length&&s[o]!==0;)o++;this.tokens.push(Nr.decode(s.subarray(r,o))),r=o+1}}else{let i=e.readUint64(),s=e.readUint64(),r=e.readBytes(s),a=Or(r,i),o=0;for(let c=0;c<n;c++){let h=o;for(;h<a.length&&a[h]!==0;)h++;this.tokens.push(Nr.decode(a.subarray(o,h))),o=h+1}}}_readStrings(){let t=this.sections.STRINGS;if(!t){this.strings=[];return}let e=this.reader;e.seek(t.start);let n=e.readUint64();this.strings=[];for(let i=0;i<n;i++)this.strings.push(e.readUint32())}_readFields(){let t=this.sections.FIELDS;if(!t)return;let e=this.reader;if(e.seek(t.start),this.fields=[],this.version.major===0&&this.version.minor<4){let n=Math.floor(t.size/12);for(let i=0;i<n;i++){let s=e.readUint32(),r=e.readUint32(),a=e.readUint32();this.fields.push({tokenIndex:s,valueRep:new Qe(r,a)})}}else{let n=e.readUint64(),i=e.readUint64(),s=e.readBytes(i),r=Qt(s.buffer.slice(s.byteOffset,s.byteOffset+i),n),a=e.readUint64(),o=e.readBytes(a),c=Or(o,n*8),h=new DataView(c.buffer,c.byteOffset,c.byteLength);for(let l=0;l<n;l++){let d=h.getUint32(l*8,!0),f=h.getUint32(l*8+4,!0);this.fields.push({tokenIndex:r[l],valueRep:new Qe(d,f)})}}}_readFieldSets(){let t=this.sections.FIELDSETS;if(!t)return;let e=this.reader;if(e.seek(t.start),this.fieldSets=[],this.version.major===0&&this.version.minor<4){let n=Math.floor(t.size/4);for(let i=0;i<n;i++)this.fieldSets.push(e.readUint32())}else{let n=e.readUint64(),i=e.readUint64(),s=e.readBytes(i),r=Qt(s.buffer.slice(s.byteOffset,s.byteOffset+i),n);for(let a=0;a<n;a++)this.fieldSets.push(r[a])}}_readPaths(){let t=this.sections.PATHS;if(!t)return;let e=this.reader;e.seek(t.start);let n=e.readUint64();if(this.paths=new Array(n).fill(""),this.version.major===0&&this.version.minor<4)this._readPathsRecursive("");else{e.readUint64();let i=e.readUint64(),s=e.readBytes(i),r=Qt(s.buffer.slice(s.byteOffset,s.byteOffset+i),n),a=e.readUint64(),o=e.readBytes(a),c=Qt(o.buffer.slice(o.byteOffset,o.byteOffset+a),n),h=e.readUint64(),l=e.readBytes(h),d=Qt(l.buffer.slice(l.byteOffset,l.byteOffset+h),n);this._buildPathsFromCompressed(r,c,d)}}_readPathsRecursive(t,e=0){let n=this.reader;if(e>1e3)return;let i=n.readUint32(),s=n.readUint32(),r=n.readUint8(),a=(r&1)!==0,o=(r&2)!==0,c=(r&4)!==0,h;if(t==="")h="/";else{let l=this.tokens[s]||"";c?h=t+"."+l:h=t==="/"?"/"+l:t+"/"+l}if(this.paths[i]=h,a&&o){let l=n.readUint64();this._readPathsRecursive(h,e+1),n.seek(l),this._readPathsRecursive(t,e+1)}else a?this._readPathsRecursive(h,e+1):o&&this._readPathsRecursive(t,e+1)}_buildPathsFromCompressed(t,e,n){let i=(s,r)=>{let a=s;for(;a<t.length;){let o=a++,c=t[o],h=e[o],l=n[o],d;if(r==="")d="/",r=d;else{let m=this.tokens[Math.abs(h)]||"";h<0?d=r+"."+m:d=r==="/"?"/"+m:r+"/"+m}this.paths[c]=d;let f=l>0||l===-1,p=l>=0;if(f){if(p){let m=o+l;i(m,r)}r=d}else if(!p)break}};i(0,"")}_readSpecs(){let t=this.sections.SPECS;if(!t)return;let e=this.reader;if(e.seek(t.start),this.specs=[],this.version.major===0&&this.version.minor<4){let n=this.version.minor===0&&this.version.patch===1?16:12,i=Math.floor(t.size/n);for(let s=0;s<i;s++){let r=e.readUint32(),a=e.readUint32(),o=e.readUint32();n===16&&e.readUint32(),this.specs.push({pathIndex:r,fieldSetIndex:a,specType:o})}}else{let n=e.readUint64(),i=e.readUint64(),s=e.readBytes(i),r=Qt(s.buffer.slice(s.byteOffset,s.byteOffset+i),n),a=e.readUint64(),o=e.readBytes(a),c=Qt(o.buffer.slice(o.byteOffset,o.byteOffset+a),n),h=e.readUint64(),l=e.readBytes(h),d=Qt(l.buffer.slice(l.byteOffset,l.byteOffset+h),n);for(let f=0;f<n;f++)this.specs.push({pathIndex:r[f],fieldSetIndex:c[f],specType:d[f]})}}_readValue(t){let e=t.typeEnum,n=t.isArray,i=t.isInlined;if(e===D.TimeSamples)return this._readTimeSamples(t);if(i)return this._readInlinedValue(t);let s=t.payload;if(s===0&&n)return[];if(s<0||s>=this.buffer.byteLength)throw new RangeError("USDCParser: Invalid payload offset "+s+" for type "+e+".");let r=this.reader.tell();this.reader.seek(s);let a;return n?a=this._readArrayValue(t):a=this._readScalarValue(e),this.reader.seek(r),a}_readInlinedValue(t){let e=t.typeEnum,n=t.getInlinedValue(),i=this._conversionView;switch(e){case D.Bool:return n!==0;case D.UChar:return n&255;case D.Int:case D.UInt:return n;case D.Float:return i.setUint32(0,n,!0),i.getFloat32(0,!0);case D.Double:return i.setUint32(0,n,!0),i.getFloat32(0,!0);case D.Token:return this.tokens[n]||"";case D.String:return this.tokens[this.strings[n]]||"";case D.AssetPath:return this.tokens[n]||"";case D.Specifier:return n;case D.Permission:case D.Variability:return n;case D.Vec2h:return i.setUint32(0,n,!0),[this._halfToFloat(i.getUint16(0,!0)),this._halfToFloat(i.getUint16(2,!0))];case D.Vec2f:case D.Vec2i:return i.setUint32(0,n,!0),[i.getInt8(0),i.getInt8(1)];case D.Vec3f:case D.Vec3i:return i.setUint32(0,n,!0),[i.getInt8(0),i.getInt8(1),i.getInt8(2)];case D.Vec4f:case D.Vec4i:return i.setUint32(0,n,!0),[i.getInt8(0),i.getInt8(1),i.getInt8(2),i.getInt8(3)];case D.Matrix2d:{i.setUint32(0,n,!0);let s=i.getInt8(0),r=i.getInt8(1);return[s,0,0,r]}case D.Matrix3d:{i.setUint32(0,n,!0);let s=i.getInt8(0),r=i.getInt8(1),a=i.getInt8(2);return[s,0,0,0,r,0,0,0,a]}case D.Matrix4d:{i.setUint32(0,n,!0);let s=i.getInt8(0),r=i.getInt8(1),a=i.getInt8(2),o=i.getInt8(3);return[s,0,0,0,0,r,0,0,0,0,a,0,0,0,0,o]}default:return n}}_readTimeSamples(t){let e=this.reader,n=t.payload,i=e.tell();e.seek(n);let s=e.tell(),r=e.readInt64();e.seek(s+r);let a=e.readUint32(),o=e.readUint32(),c=new Qe(a,o),h=this._readValue(c),l=s+r+8;e.seek(l);let d=e.tell(),f=e.readInt64();e.seek(d+f);let p=e.readUint64(),m=[];for(let S=0;S<p;S++){let g=e.readUint32(),x=e.readUint32();m.push(new Qe(g,x))}let _=[];for(let S=0;S<p;S++)_.push(this._readValue(m[S]));return e.seek(i),{times:h instanceof Float64Array?Array.from(h):Array.isArray(h)?h:[h],values:_}}_readScalarValue(t){let e=this.reader;switch(t){case D.Invalid:return null;case D.Bool:return e.readUint8()!==0;case D.UChar:return e.readUint8();case D.Int:return e.readInt32();case D.UInt:return e.readUint32();case D.Int64:return e.readInt64();case D.UInt64:return e.readUint64();case D.Half:return this._readHalf();case D.Float:return e.readFloat32();case D.Double:return e.readFloat64();case D.String:case D.Token:{let n=e.readUint32();return this.tokens[n]||""}case D.AssetPath:{let n=e.readUint32();return this.tokens[n]||""}case D.Vec2f:return[e.readFloat32(),e.readFloat32()];case D.Vec2d:return[e.readFloat64(),e.readFloat64()];case D.Vec2i:return[e.readInt32(),e.readInt32()];case D.Vec3f:return[e.readFloat32(),e.readFloat32(),e.readFloat32()];case D.Vec3d:return[e.readFloat64(),e.readFloat64(),e.readFloat64()];case D.Vec3i:return[e.readInt32(),e.readInt32(),e.readInt32()];case D.Vec4f:return[e.readFloat32(),e.readFloat32(),e.readFloat32(),e.readFloat32()];case D.Vec4d:return[e.readFloat64(),e.readFloat64(),e.readFloat64(),e.readFloat64()];case D.Quatf:return[e.readFloat32(),e.readFloat32(),e.readFloat32(),e.readFloat32()];case D.Quatd:return[e.readFloat64(),e.readFloat64(),e.readFloat64(),e.readFloat64()];case D.Matrix4d:{let n=[];for(let i=0;i<16;i++)n.push(e.readFloat64());return n}case D.TokenVector:{let n=e.readUint64(),i=[];for(let s=0;s<n;s++){let r=e.readUint32();i.push(this.tokens[r]||"")}return i}case D.PathVector:{let n=e.readUint64(),i=[];for(let s=0;s<n;s++){let r=e.readUint32();i.push(this.paths[r]||"")}return i}case D.DoubleVector:{let n=e.readUint64(),i=new Float64Array(n);for(let s=0;s<n;s++)i[s]=e.readFloat64();return i}case D.Dictionary:{let n=e.readUint64(),i={};for(let s=0;s<n;s++){let r=e.readUint32(),a=this.tokens[r],o=e.position,c=e.readInt64(),h=o+c,l=e.position;e.position=h;let d=e.readUint64(),f=new Qe(d),p=null;f.isInlined?p=this._readInlinedValue(f):f.isArray?(e.position=f.payload,p=this._readArrayValue(f)):(e.position=f.payload,p=this._readScalarValue(f.typeEnum)),e.position=l,a!==void 0&&p!==null&&(i[a]=p)}return i}case D.TokenListOp:case D.StringListOp:case D.IntListOp:case D.Int64ListOp:case D.UIntListOp:case D.UInt64ListOp:return null;case D.PathListOp:{let n=e.readUint8(),i=(n&2)!==0,s=(n&4)!==0,r=(n&8)!==0,a=(n&16)!==0,o=(n&32)!==0,c=(n&64)!==0,h=()=>{let m=e.readUint64(),_=[];for(let y=0;y<m;y++){let S=e.readUint32();_.push(this.paths[S])}return _},l=null,d=null,f=null,p=null;return i&&(l=h()),s&&(d=h()),o&&(f=h()),c&&(p=h()),r&&h(),a&&h(),f&&f.length>0?f:l&&l.length>0?l:p&&p.length>0?p:d&&d.length>0?d:null}case D.VariantSelectionMap:{let n=e.readUint64(),i={};for(let s=0;s<n;s++){let r=e.readUint32(),a=e.readUint32(),o=this.tokens[this.strings[r]],c=this.tokens[this.strings[a]];o&&c&&(i[o]=c)}return i}default:return console.warn("USDCParser: Unsupported scalar type",t),null}}_readArrayValue(t){let e=this.reader,n=t.typeEnum,i=t.isCompressed,s;if(this.version.major===0&&this.version.minor<7?s=e.readUint32():s=e.readUint64(),!Number.isSafeInteger(s)||s<0)throw new RangeError("USDCParser: Invalid array size "+s+" for type "+n+".");if(s>2147483647)throw new RangeError("USDCParser: Array size "+s+" exceeds implementation limits.");if(s===0)return[];if(i)return this._readCompressedArray(n,s);switch(n){case D.Int:{let r=new Int32Array(s);for(let a=0;a<s;a++)r[a]=e.readInt32();return r}case D.UInt:{let r=new Uint32Array(s);for(let a=0;a<s;a++)r[a]=e.readUint32();return r}case D.Float:{let r=new Float32Array(s);for(let a=0;a<s;a++)r[a]=e.readFloat32();return r}case D.Double:{let r=new Float64Array(s);for(let a=0;a<s;a++)r[a]=e.readFloat64();return r}case D.Vec2f:{let r=new Float32Array(s*2);for(let a=0;a<s*2;a++)r[a]=e.readFloat32();return r}case D.Vec3f:{let r=new Float32Array(s*3);for(let a=0;a<s*3;a++)r[a]=e.readFloat32();return r}case D.Vec4f:{let r=new Float32Array(s*4);for(let a=0;a<s*4;a++)r[a]=e.readFloat32();return r}case D.Vec3h:{let r=new Float32Array(s*3);for(let a=0;a<s*3;a++)r[a]=this._readHalf();return r}case D.Quatf:{let r=new Float32Array(s*4);for(let a=0;a<s*4;a++)r[a]=e.readFloat32();return r}case D.Quath:{let r=new Float32Array(s*4);for(let a=0;a<s*4;a++)r[a]=this._readHalf();return r}case D.Matrix4d:{let r=new Float64Array(s*16);for(let a=0;a<s*16;a++)r[a]=e.readFloat64();return r}case D.Token:{let r=[];for(let a=0;a<s;a++){let o=e.readUint32();r.push(this.tokens[o]||"")}return r}case D.Half:{let r=new Float32Array(s);for(let a=0;a<s;a++)r[a]=this._readHalf();return r}default:return console.warn("USDCParser: Unsupported array type",n),[]}}_readCompressedArray(t,e){let n=this.reader;switch(t){case D.Int:case D.UInt:{let i=n.readUint64(),s=n.readBytes(i);return Qt(s.buffer.slice(s.byteOffset,s.byteOffset+i),e)}case D.Float:{let i=n.readInt8();if(i===Qu){let s=n.readUint64(),r=n.readBytes(s),a=Qt(r.buffer.slice(r.byteOffset,r.byteOffset+s),e),o=new Float32Array(e);for(let c=0;c<e;c++)o[c]=a[c];return o}else if(i===tf){let s=n.readUint32(),r=new Float32Array(s);for(let l=0;l<s;l++)r[l]=n.readFloat32();let a=n.readUint64(),o=n.readBytes(a),c=Qt(o.buffer.slice(o.byteOffset,o.byteOffset+a),e),h=new Float32Array(e);for(let l=0;l<e;l++)h[l]=r[c[l]];return h}return console.warn("USDCParser: Unknown float compression code",i),new Float32Array(e)}default:return console.warn("USDCParser: Unsupported compressed array type",t),[]}}_readHalf(){return this._halfToFloat(this.reader.readUint16())}_halfToFloat(t){let e=(t&32768)>>15,n=(t&31744)>>10,i=t&1023;return n===0?i===0?e?-0:0:(e?-1:1)*$u*(i/1024):n===31?i?NaN:e?-1/0:1/0:(e?-1:1)*wo[n]*(1+i/1024)}_getFieldsForSpec(t){let e={},n=t.fieldSetIndex,i=1e4,s=0;for(;n<this.fieldSets.length&&s<i;){let r=this.fieldSets[n];if(r===ju||r===-1)break;let a=this.fields[r];if(a){let o=this.tokens[a.tokenIndex],c=this._readValue(a.valueRep);e[o]=c}n++,s++}return e}};var nf=/^(.+?)\/\{(\w+)=(\w+)\}\/(.+)$/,tn={Unknown:0,Attribute:1,Connection:2,Expression:3,Mapper:4,MapperArg:5,Prim:6,PseudoRoot:7,Relationship:8,RelationshipTarget:9,Variant:10,VariantSet:11},te={projection:"perspective",clippingRange:[1,1e6],horizontalAperture:20.955,verticalAperture:15.2908,horizontalApertureOffset:0,verticalApertureOffset:0,focalLength:50,focusDistance:0,fStop:0},en=class u{constructor(t){this.textureCache={},this.skinnedMeshes=[],this.manager=t,this.imageLoader=new bn(t),this.texturePromises=[]}compose(t,e={},n={},i=""){this.specsByPath=t.specsByPath,this.assets=e,this.externalVariantSelections=n,this.basePath=i,this.skinnedMeshes=[],this.skeletons={},this.texturePromises=[],this._buildIndexes();let s=this.specsByPath["/"],r=s?s.fields:{};this.fps=r.timeCodesPerSecond||r.framesPerSecond||24;let a=new Jt;this._buildHierarchy(a,"/"),this._bindSkeletons();let o=Object.keys(this.skeletons);o.length===1&&(a.skeleton=this.skeletons[o[0]].skeleton),a.animations=this._buildAnimations();let c=r.metersPerUnit??.01;return c!==void 0&&c!==1&&a.scale.setScalar(c),s&&s.fields&&s.fields.upAxis==="Z"&&(a.rotation.x=-Math.PI/2),a}applyTransform(t,e,n={}){let i={...e,...n},s=i.xformOpOrder;if(s&&s.length>0){let r=new U,a=new U,o=null;for(let c=0;c<s.length;c++){let h=s[c],l=h.startsWith("!invert!"),d=l?h.slice(8):h;if(d==="xformOp:transform"){let f=i["xformOp:transform"];f&&f.length===16&&(a.set(f[0],f[4],f[8],f[12],f[1],f[5],f[9],f[13],f[2],f[6],f[10],f[14],f[3],f[7],f[11],f[15]),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:translate"){let f=i["xformOp:translate"];f&&(a.makeTranslation(f[0],f[1],f[2]),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:translate:pivot"){let f=i["xformOp:translate:pivot"];f&&(a.makeTranslation(f[0],f[1],f[2]),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:scale"){let f=i["xformOp:scale"];f&&(Array.isArray(f)?(a.makeScale(f[0],f[1],f[2]),o=[f[0],f[1],f[2]]):(a.makeScale(f,f,f),o=[f,f,f]),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:rotateXYZ"){let f=i["xformOp:rotateXYZ"];if(f){let p=new ut(f[0]*Math.PI/180,f[1]*Math.PI/180,f[2]*Math.PI/180,"ZYX");a.makeRotationFromEuler(p),l&&a.invert(),r.multiply(a)}}else if(d==="xformOp:rotateX"){let f=i["xformOp:rotateX"];f!==void 0&&(a.makeRotationX(f*Math.PI/180),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:rotateY"){let f=i["xformOp:rotateY"];f!==void 0&&(a.makeRotationY(f*Math.PI/180),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:rotateZ"){let f=i["xformOp:rotateZ"];f!==void 0&&(a.makeRotationZ(f*Math.PI/180),l&&a.invert(),r.multiply(a))}else if(d==="xformOp:orient"){let f=i["xformOp:orient"];if(f&&f.length===4){let p=new ot(f[0],f[1],f[2],f[3]);a.makeRotationFromQuaternion(p),l&&a.invert(),r.multiply(a)}}}if(t.matrix.copy(r),t.matrix.decompose(t.position,t.quaternion,t.scale),o){let c=o[0]<0,h=o[1]<0,l=o[2]<0;(c?1:0)+(h?1:0)+(l?1:0)===3&&(t.scale.set(o[0],o[1],o[2]),t.quaternion.set(t.quaternion.x,-t.quaternion.y,t.quaternion.z,-t.quaternion.w))}return}if(i["xformOp:translate"]){let r=i["xformOp:translate"];t.position.set(r[0],r[1],r[2])}if(i["xformOp:translate:pivot"]){let r=i["xformOp:translate:pivot"];t.pivot=new T(r[0],r[1],r[2])}if(i["xformOp:scale"]){let r=i["xformOp:scale"];Array.isArray(r)?t.scale.set(r[0],r[1],r[2]):t.scale.set(r,r,r)}if(i["xformOp:rotateXYZ"]){let r=i["xformOp:rotateXYZ"];t.rotation.set(r[0]*Math.PI/180,r[1]*Math.PI/180,r[2]*Math.PI/180)}if(i["xformOp:orient"]){let r=i["xformOp:orient"];r.length===4&&t.quaternion.set(r[0],r[1],r[2],r[3])}}_buildIndexes(){this.childrenByPath=new Map,this.attributesByPrimPath=new Map,this.materialsByRoot=new Map,this.shadersByMaterialPath=new Map,this.geomSubsetsByMeshPath=new Map;for(let t in this.specsByPath){let e=this.specsByPath[t];if(e.specType===tn.Prim){let n=t.lastIndexOf("/");if(n>0){let s=t.slice(0,n),r=t.slice(n+1);this.childrenByPath.has(s)||this.childrenByPath.set(s,[]),this.childrenByPath.get(s).push({name:r,path:t})}else if(n===0&&t.length>1){let s=t.slice(1);this.childrenByPath.has("/")||this.childrenByPath.set("/",[]),this.childrenByPath.get("/").push({name:s,path:t})}let i=e.fields.typeName;if(i==="Material"){let s=t.split("/"),r=s.length>1?"/"+s[1]:"/";this.materialsByRoot.has(r)||this.materialsByRoot.set(r,[]),this.materialsByRoot.get(r).push(t)}if(i==="Shader"&&n>0){let s=t.slice(0,n);for(;s.length>0;){let r=this.specsByPath[s];if(r&&r.specType===tn.Prim&&r.fields.typeName==="Material"){this.shadersByMaterialPath.has(s)||this.shadersByMaterialPath.set(s,[]),this.shadersByMaterialPath.get(s).push(t);break}let a=s.lastIndexOf("/");if(a<=0)break;s=s.slice(0,a)}}if(i==="GeomSubset"&&n>0){let s=t.slice(0,n);this.geomSubsetsByMeshPath.has(s)||this.geomSubsetsByMeshPath.set(s,[]),this.geomSubsetsByMeshPath.get(s).push(t)}}else if(e.specType===tn.Attribute||e.specType===tn.Relationship){let n=t.lastIndexOf(".");if(n>0){let i=t.slice(0,n),s=t.slice(n+1);this.attributesByPrimPath.has(i)||this.attributesByPrimPath.set(i,new Map),this.attributesByPrimPath.get(i).set(s,e)}}}}_isDirectChild(t,e,n){if(!e.startsWith(n))return!1;let i=e.slice(n.length);return i.length===0||i.startsWith("{")?!1:!i.includes("/")}_buildHierarchy(t,e){let n=[],i=new Set,s=this.childrenByPath.get(e);if(s)for(let a of s)i.has(a.path)||(i.add(a.path),n.push(a));let r=this._getVariantPaths(e);for(let a of r){let o=this.childrenByPath.get(a);if(o)for(let c of o)i.has(c.path)||(i.add(c.path),n.push(c))}for(let{name:a,path:o}of n){let c=this.specsByPath[o];if(!c||c.specType!==tn.Prim)continue;let h=c.fields.typeName,l=this._getReferences(c);if(l.length>0){let d=this._getLocalVariantSelections(c.fields),f=[];for(let p of l){let m=this._resolveReference(p,d);m&&f.push(m)}if(f.length>0){let p=this._getAttributes(o);if(f.length===1){let _=this._findSingleMesh(f[0]);if(_&&(h==="Xform"||!h)){_.name=a,this.applyTransform(_,c.fields,p),this._applyMaterialBinding(_,o),t.add(_),this._buildHierarchy(_,o);continue}}let m=new st;m.name=a,this.applyTransform(m,c.fields,p);for(let _ of f)for(;_.children.length>0;)m.add(_.children[0]);t.add(m),this._buildHierarchy(m,o);continue}}if(h==="SkelRoot"){let d=new st;d.name=a,d.userData.isSkelRoot=!0;let f=this._getAttributes(o);this.applyTransform(d,c.fields,f),t.add(d),this._buildHierarchy(d,o)}else if(h==="Skeleton"){let d=this._buildSkeleton(o);d&&(this.skeletons[o]=d),this._buildHierarchy(t,o)}else if(h!=="SkelAnimation"){if(h==="Mesh"){let d=this._buildMesh(o,c);d&&(t.add(d),this._buildHierarchy(d,o))}else if(h==="Camera"){let d=this._buildCamera(o);d.name=a;let f=this._getAttributes(o);this.applyTransform(d,c.fields,f),t.add(d),this._buildHierarchy(d,o)}else if(h==="DistantLight"||h==="SphereLight"||h==="RectLight"||h==="DiskLight"){let d=this._buildLight(o,h);d.name=a;let f=this._getAttributes(o);this.applyTransform(d,c.fields,f),t.add(d),this._buildHierarchy(d,o)}else if(h==="Cube"||h==="Sphere"||h==="Cylinder"||h==="Cone"||h==="Capsule"){let d=this._buildGeomPrimitive(o,c,h);d&&(t.add(d),this._buildHierarchy(d,o))}else if(!(h==="Material"||h==="Shader"||h==="GeomSubset")){let d=new st;d.name=a;let f=this._getAttributes(o);this.applyTransform(d,c.fields,f),t.add(d),this._buildHierarchy(d,o)}}}}_getVariantPaths(t){let e=this.specsByPath[t],n=e?.fields?.variantSetChildren,i=[];if(!n||n.length===0)return i;for(let s of n){let r=this.externalVariantSelections[s]||null;if(!r){let a=e.fields.variantSelection;r=a?a[s]:null}if(!r){let a=t+"/{"+s+"=}",o=this.specsByPath[a];o?.fields?.variantChildren&&(r=o.fields.variantChildren[0])}if(r){let a=t+"/{"+s+"="+r+"}";i.push(a)}}return i}_resolveFilePath(t){let e=t;if(e.startsWith("./")&&(e=e.slice(2)),!this.basePath)return e;let n=this.basePath.endsWith("/")?this.basePath:this.basePath+"/";return Me.resolveURL(e,n)}_resolveReference(t,e={}){if(!t)return null;let n=t.match(/@([^@]+)@(?:<([^>]+)>)?/);if(!n)return null;let i=n[1],s=n[2],r=this._resolveFilePath(i),a={...e,...this.externalVariantSelections},o=this.assets[r];if(!o)return null;if(o.specsByPath){let c=new u(this.manager);c.imageLoader.setCrossOrigin(this.imageLoader.crossOrigin),c.imageLoader.setPriority(this.imageLoader.priority),c.imageLoader.setCache(this.imageLoader.cache);let h=this._getBasePath(r),l=c.compose(o,this.assets,a,h);if(s){let d=s.split("/").pop(),f=null;for(let p of l.children)if(p.name===d){f=p;break}if(f){l.remove(f);let p=new Jt;return p.add(f),p}}return l}return o.isGroup||o.isObject3D?o.clone():null}_findSingleMesh(t){for(let e of t.children)if(e.isMesh)return t.remove(e),e;if(t.children.length===1){let e=t.children[0];if(e.children&&e.children.length===1){let n=e.children[0];if(n.isMesh&&!this._hasNonIdentityTransform(e))return e.remove(n),n}}return null}_hasNonIdentityTransform(t){let e=t.position,n=t.rotation,i=t.scale,s=e.x!==0||e.y!==0||e.z!==0,r=n.x!==0||n.y!==0||n.z!==0,a=i.x!==1||i.y!==1||i.z!==1;return s||r||a}_getBasePath(t){let e=t.lastIndexOf("/");return e>=0?t.slice(0,e):""}_getLocalVariantSelections(t){let e={};if(t.variantSelection)for(let n in t.variantSelection)e[n]=t.variantSelection[n];return e}_getReferences(t){let e=[];if(t.fields.references&&t.fields.references.length>0){let n=t.fields.references[0];if(typeof n=="string"){let i=n.matchAll(/@([^@]+)@(?:<([^>]+)>)?/g);for(let s of i)e.push(s[0])}else n.assetPath&&e.push("@"+n.assetPath+"@")}if(e.length===0&&t.fields.payload){let n=t.fields.payload;typeof n=="string"?e.push(n):n.assetPath&&e.push("@"+n.assetPath+"@")}return e}_resolveAttributeValue(t,e=new Set){let n=String(t).replace(/<|>/g,"");if(e.has(n))return;let i=this.specsByPath[n]?.fields;if(!i)return;let s=new Set(e);if(s.add(n),i.connectionPaths)for(let o of i.connectionPaths){let c=this._resolveAttributeValue(o,s);if(c!==void 0)return c}if(i.default!==void 0)return i.default;let{times:r,values:a}=i.timeSamples||{};if(r&&a&&r.length>0){let o=r.indexOf(0);return a[o>=0?o:0]}}_getAttributes(t){let e={};this._collectAttributesFromPath(t,e);let n=t.match(nf);if(n){let i=n[1],s=n[4],r=this._getVariantPaths(i);for(let a of r){if(t.startsWith(a))continue;let o=a+"/"+s;this._collectAttributesFromPath(o,e)}}else{let i=t.split("/");for(let s=1;s<i.length-1;s++){let r=i.slice(0,s+1).join("/"),a=i.slice(s+1).join("/"),o=this._getVariantPaths(r);for(let c of o){let h=c+"/"+a;this._collectAttributesFromPath(h,e)}}}return e}_collectAttributesFromPath(t,e){let n=this.attributesByPrimPath.get(t);if(n)for(let[i,s]of n){let r=this._resolveAttributeValue(t+"."+i);r!==void 0&&(e[i]=r),s.fields?.elementSize!==void 0&&(e[i+":elementSize"]=s.fields.elementSize),i.startsWith("primvars:")&&s.fields?.typeName!==void 0&&(e[i+":typeName"]=s.fields.typeName)}}_buildGeomPrimitive(t,e,n){let i=this._getAttributes(t),s=t.split("/").pop(),r;switch(n){case"Cube":{let h=i.size||2;r=new qn(h,h,h);break}case"Sphere":{let h=i.radius||1;r=new Qn(h,32,16);break}case"Cylinder":{let h=i.height||2,l=i.radius||1;r=new Sn(l,l,h,32);break}case"Cone":{let h=i.height||2,l=i.radius||1;r=new Zn(l,h,32);break}case"Capsule":{let h=i.height||1,l=i.radius||.5;r=new Yn(l,h,16,32);break}}let a=i.axis||"Z";a==="X"?r.rotateZ(-Math.PI/2):a==="Z"&&r.rotateX(Math.PI/2);let o=this._buildMaterial(t,e.fields),c=new Gt(r,o);return c.name=s,this.applyTransform(c,e.fields,i),c}_buildMesh(t,e){let n=this._getAttributes(t),i=n["primvars:skel:jointIndices"],s=n["primvars:skel:jointWeights"],r=i&&s&&i.length>0&&s.length>0,a=this._getGeomSubsets(t),o,c;if(a.length>0){o=this._buildGeometryWithSubsets(n,a,r);let f=this._getMaterialPath(t,e.fields);c=a.map(p=>{let m=p.materialPath||f;return this._buildMaterialForPath(m)})}else o=this._buildGeometry(t,n,r),c=this._buildMaterial(t,e.fields);let h=n["primvars:displayColor"];if(h&&h.length>=3){let f=p=>{p.color&&p.color.r===1&&p.color.g===1&&p.color.b===1&&!p.map&&p.color.setRGB(h[0],h[1],h[2],Ct)};Array.isArray(c)?c.forEach(f):f(c)}let l=n["primvars:displayOpacity"];if(l&&l.length===1&&a.length===0){let f=l[0],p=m=>{f<1&&m.opacity===1&&m.transparent===!1&&(m.opacity=f,m.transparent=!0)};Array.isArray(c)?c.forEach(p):p(c)}let d;if(r){d=new qe(o,c);let f=this.specsByPath[t+".skel:skeleton"];f||(f=this.specsByPath[t+".rel skel:skeleton"]);let p=null;f&&(f.fields.targetPaths&&f.fields.targetPaths.length>0?p=f.fields.targetPaths[0]:f.fields.default&&(p=f.fields.default.replace(/<|>/g,"")));let m=n["skel:joints"],_=n["primvars:skel:geomBindTransform"];this.skinnedMeshes.push({mesh:d,skeletonPath:p,path:t,localJoints:m,geomBindTransform:_})}else d=new Gt(o,c);return d.name=t.split("/").pop(),this.applyTransform(d,e.fields,n),d}_buildCamera(t){let e=this._getAttributes(t),n=e.projection,i=typeof n=="string"?n.toLowerCase():te.projection,s=e.clippingRange||te.clippingRange,r=Math.max(Number.EPSILON,this._parseNumber(s[0],te.clippingRange[0])),a=Math.max(r+Number.EPSILON,this._parseNumber(s[1],te.clippingRange[1])),o=this._parseNumber(e.horizontalAperture,te.horizontalAperture),c=this._parseNumber(e.verticalAperture,te.verticalAperture),h=this._parseNumber(e.horizontalApertureOffset,te.horizontalApertureOffset),l=this._parseNumber(e.verticalApertureOffset,te.verticalApertureOffset),d=this._parseNumber(e.focalLength,te.focalLength),f=this._parseNumber(e.focusDistance,te.focusDistance),p=this._parseNumber(e.fStop,te.fStop),m;if(i==="orthographic"){let _=o/10,y=c/10,S=h/10,g=l/10;m=new An(S-_*.5,S+_*.5,g+y*.5,g-y*.5,r,a)}else{let _=Math.max(Number.EPSILON,c),y=Math.max(Number.EPSILON,d),S=o/_,g=2*Math.atan(_/(2*y))*180/Math.PI;m=new Se(g,S,r,a),m.filmGauge=Math.max(o,c),m.filmOffset=h,m.focus=f,m.setFocalLength(y),l!==0&&(m.userData.verticalApertureOffset=l)}return m.userData.fStop=p,m.userData.usdProjection=i,m}_buildLight(t,e){let n=this._getAttributes(t),i=this._parseNumber(n["inputs:intensity"],1),s=n["inputs:color"]||[1,1,1],r=n["inputs:enableColorTemperature"]===!0,a=this._parseNumber(n["inputs:colorTemperature"],6500),o=new N(s[0],s[1],s[2]);if(r){let h=this._colorTemperature(a);o.multiply(h)}let c;switch(e){case"DistantLight":c=new je(o,i);break;case"SphereLight":{let h=this._parseNumber(n["shaping:cone:angle"],0);if(h>0){let l=h*Math.PI/180,d=this._parseNumber(n["shaping:cone:softness"],0);c=new $e(o,i,0,l,d)}else c=new ze(o,i);break}case"RectLight":{let h=this._parseNumber(n["inputs:width"],1),l=this._parseNumber(n["inputs:height"],1);c=new Tn(o,i,h,l);break}case"DiskLight":{let l=this._parseNumber(n["inputs:radius"],.5)*2;c=new Tn(o,i,l,l);break}}return c}_colorTemperature(t){let e=t/100,n,i,s;return e<=66?(n=1,i=.3900815787690196*Math.log(e)-.6318414437886275):(n=1.292936186062745*Math.pow(e-60,-.1332047592),i=1.1298908608952942*Math.pow(e-60,-.0755148492)),e>=66?s=1:e<=19?s=0:s=.543206789110196*Math.log(e-10)-1.19625408914,new N(Math.min(Math.max(n,0),1),Math.min(Math.max(i,0),1),Math.min(Math.max(s,0),1))}_parseNumber(t,e){let n=Number(t);return Number.isFinite(n)?n:e}_getGeomSubsets(t){let e=[],n=this.geomSubsetsByMeshPath.get(t);if(!n)return e;for(let i of n){let r=this._getAttributes(i).indices;if(!r||r.length===0)continue;let a=this._getMaterialBindingTarget(i);e.push({name:i.split("/").pop(),indices:r,materialPath:a})}return e}_getMaterialBindingSpec(t){let e="material:binding",n=t+"."+e,i=this.specsByPath[n]||null,s=t.split("/");for(let r=1;r<s.length;r++){let a=s.slice(0,r+1).join("/"),o=s.slice(r+1).join("/"),c=this._getVariantPaths(a);for(let h of c){let l=o?h+"/"+o+"."+e:h+"."+e,d=this.specsByPath[l];d?.fields?.targetPaths?.length>0&&(i=d)}}return i}_getMaterialBindingTarget(t){let e=t.split("/").filter(Boolean),n=null;for(let i=0;i<e.length;i++){let s="/"+e.slice(0,i+1).join("/"),r=this._getMaterialBindingSpec(s);r?.fields?.targetPaths?.length&&(!n||n.fields?.bindMaterialAs!=="strongerThanDescendants")&&(n=r)}return n?.fields.targetPaths[0]||null}_buildGeometry(t,e,n=!1){let i=new at,s=e.points;if(!s||s.length===0)return i;let r=e.faceVertexIndices,a=e.faceVertexCounts,o=e["primvars:arnold:polygon_holes"],c=this._buildHoleMap(o),h=r,l=null;if(a&&a.length>0){let x=this._triangulateIndicesWithPattern(r,a,s,c);h=x.indices,l=x.pattern}let d=s;h&&h.length>0&&(d=this._expandAttribute(s,h,3)),i.setAttribute("position",new Z(new Float32Array(d),3));let f=e.normals||e["primvars:normals"],p=e["normals:indices"]||e["primvars:normals:indices"];if(f&&f.length>0){let x=f;if(p&&p.length>0&&l){let v=this._applyTriangulationPattern(p,l);x=this._expandAttribute(f,v,3)}else if(f.length===s.length)h&&h.length>0&&(x=this._expandAttribute(f,h,3));else if(l){let v=this._applyTriangulationPattern(Array.from({length:f.length/3},(M,b)=>b),l);x=this._expandAttribute(f,v,3)}i.setAttribute("normal",new Z(new Float32Array(x),3))}else{let x=this._computeVertexNormals(s,h);i.setAttribute("normal",new Z(new Float32Array(this._expandAttribute(x,h,3)),3))}let{uvs:m,uvIndices:_}=this._findUVPrimvar(e),y=r?r.length:0;if(m&&m.length>0){let x=m;if(_&&_.length>0&&l){let v=this._applyTriangulationPattern(_,l);x=this._expandAttribute(m,v,2)}else if(h&&m.length/2===s.length/3)x=this._expandAttribute(m,h,2);else if(l&&m.length/2===y){let v=this._applyTriangulationPattern(Array.from({length:y},(M,b)=>b),l);x=this._expandAttribute(m,v,2)}i.setAttribute("uv",new Z(new Float32Array(x),2))}let{uvs2:S,uv2Indices:g}=this._findUV2Primvar(e);if(S&&S.length>0){let x=S;if(g&&g.length>0&&l){let v=this._applyTriangulationPattern(g,l);x=this._expandAttribute(S,v,2)}else if(h&&S.length/2===s.length/3)x=this._expandAttribute(S,h,2);else if(l&&S.length/2===y){let v=this._applyTriangulationPattern(Array.from({length:y},(M,b)=>b),l);x=this._expandAttribute(S,v,2)}i.setAttribute("uv1",new Z(new Float32Array(x),2))}if(n){let x=e["primvars:skel:jointIndices"],v=e["primvars:skel:jointWeights"],M=e["primvars:skel:jointIndices:elementSize"]||4;if(x&&v){let b=d.length/3,w,A;h&&h.length>0?(w=this._expandAttribute(x,h,M),A=this._expandAttribute(v,h,M)):(w=x,A=v);let E=new Uint16Array(b*4),C=new Float32Array(b*4);this._selectTopWeights(w,A,M,b,E,C),i.setAttribute("skinIndex",new Z(E,4)),i.setAttribute("skinWeight",new Z(C,4))}}return i}_buildGeometryWithSubsets(t,e,n=!1){let i=new at,s=t.points;if(!s||s.length===0)return i;let r=t.faceVertexIndices,a=t.faceVertexCounts;if(!a||a.length===0)return i;let o=t["primvars:arnold:polygon_holes"],c=this._buildHoleMap(o),h=c.holeFaces,l=c.parentToHoles,{uvs:d,uvIndices:f}=this._findUVPrimvar(t),{uvs2:p,uv2Indices:m}=this._findUV2Primvar(t),_=t.normals||t["primvars:normals"],y=t["normals:indices"]||t["primvars:normals:indices"],S=n?t["primvars:skel:jointIndices"]:null,g=n?t["primvars:skel:jointWeights"]:null,x=t["primvars:skel:jointIndices:elementSize"]||4,v=[],M=0;for(let B=0;B<a.length;B++){if(v.push(M),h.has(B))continue;let it=a[B],_t=l.get(B);if(_t&&_t.length>0){let St=it;for(let et of _t)St+=a[et];M+=St-2}else it>=3&&(M+=it-2)}let b=new Int32Array(M).fill(-1);for(let B=0;B<e.length;B++){let it=e[B];for(let _t=0;_t<it.indices.length;_t++){let St=it.indices[_t];if(St>=a.length)continue;let et=v[St],wt=a[St]-2;for(let dt=0;dt<wt;dt++)b[et+dt]=B}}let w=[];for(let B=0;B<M;B++)w.push({original:B,subset:b[B]});w.sort((B,it)=>B.subset-it.subset);let A=[],E=w.length>0?w[0].subset:-1,C=0;for(let B=0;B<w.length;B++)w[B].subset!==E&&(E>=0&&A.push({start:C*3,count:(B-C)*3,materialIndex:E}),E=w[B].subset,C=B);E>=0&&w.length>C&&A.push({start:C*3,count:(w.length-C)*3,materialIndex:E});for(let B of A)i.addGroup(B.start,B.count,B.materialIndex);let{indices:R,pattern:P}=this._triangulateIndicesWithPattern(r,a,s,c),I=a.reduce((B,it)=>B+it,0),L=d&&!f&&d.length/2===I||p&&!m&&p.length/2===I?this._applyTriangulationPattern(Array.from({length:I},(B,it)=>it),P):null,O=f?this._applyTriangulationPattern(f,P):d&&d.length/2===I?L:null,$=m?this._applyTriangulationPattern(m,P):p&&p.length/2===I?L:null,q=_&&y&&y.length>0,Y=_&&_.length/3===I,J=q?this._applyTriangulationPattern(y,P):Y?this._applyTriangulationPattern(Array.from({length:I},(B,it)=>it),P):null,j=!_&&R.length>0?this._computeVertexNormals(s,R):null,rt=M*3,tt=new Float32Array(rt*3),bt=d?new Float32Array(rt*2):null,gt=p?new Float32Array(rt*2):null,vt=_||j?new Float32Array(rt*3):null,Xt=S?new Uint16Array(rt*x):null,Dt=g?new Float32Array(rt*x):null;for(let B=0;B<w.length;B++){let it=w[B].original;for(let _t=0;_t<3;_t++){let St=it*3+_t,et=B*3+_t,wt=R[St];if(tt[et*3]=s[wt*3],tt[et*3+1]=s[wt*3+1],tt[et*3+2]=s[wt*3+2],bt&&d)if(O){let dt=O[St];bt[et*2]=d[dt*2],bt[et*2+1]=d[dt*2+1]}else d.length/2===s.length/3&&(bt[et*2]=d[wt*2],bt[et*2+1]=d[wt*2+1]);if(gt&&p)if($){let dt=$[St];gt[et*2]=p[dt*2],gt[et*2+1]=p[dt*2+1]}else p.length/2===s.length/3&&(gt[et*2]=p[wt*2],gt[et*2+1]=p[wt*2+1]);if(vt)if(_&&J){let dt=J[St];vt[et*3]=_[dt*3],vt[et*3+1]=_[dt*3+1],vt[et*3+2]=_[dt*3+2]}else _&&_.length===s.length?(vt[et*3]=_[wt*3],vt[et*3+1]=_[wt*3+1],vt[et*3+2]=_[wt*3+2]):j&&(vt[et*3]=j[wt*3],vt[et*3+1]=j[wt*3+1],vt[et*3+2]=j[wt*3+2]);if(Xt&&Dt&&S&&g)for(let dt=0;dt<x;dt++)Xt[et*x+dt]=S[wt*x+dt]||0,Dt[et*x+dt]=g[wt*x+dt]||0}}if(i.setAttribute("position",new Z(tt,3)),bt&&i.setAttribute("uv",new Z(bt,2)),gt&&i.setAttribute("uv1",new Z(gt,2)),i.setAttribute("normal",new Z(vt,3)),Xt&&Dt){let B=new Uint16Array(rt*4),it=new Float32Array(rt*4);this._selectTopWeights(Xt,Dt,x,rt,B,it),i.setAttribute("skinIndex",new Z(B,4)),i.setAttribute("skinWeight",new Z(it,4))}return i}_selectTopWeights(t,e,n,i,s,r){if(n<=4){for(let o=0;o<i;o++)for(let c=0;c<4;c++)c<n?(s[o*4+c]=t[o*n+c]||0,r[o*4+c]=e[o*n+c]||0):(s[o*4+c]=0,r[o*4+c]=0);return}let a=new Uint32Array(n);for(let o=0;o<i;o++){let c=o*n;for(let l=0;l<n;l++)a[l]=l;for(let l=0;l<4;l++){let d=l,f=e[c+a[l]]||0;for(let p=l+1;p<n;p++){let m=e[c+a[p]]||0;m>f&&(f=m,d=p)}if(d!==l){let p=a[l];a[l]=a[d],a[d]=p}}let h=0;for(let l=0;l<4;l++)h+=e[c+a[l]]||0;for(let l=0;l<4;l++){let d=a[l];h>0?(s[o*4+l]=t[c+d]||0,r[o*4+l]=(e[c+d]||0)/h):(s[o*4+l]=0,r[o*4+l]=0)}}}_findUVPrimvar(t){for(let i in t){if(!i.startsWith("primvars:")||i.endsWith(":typeName")||i.endsWith(":elementSize")||i.endsWith(":indices")||i.includes("skel:"))continue;let s=t[i+":typeName"];if(s&&s.includes("texCoord"))return{uvs:t[i],uvIndices:t[i+":indices"]}}let e=t["primvars:st"]||t["primvars:UVMap"],n=t["primvars:st:indices"];return{uvs:e,uvIndices:n}}_findUV2Primvar(t){let e=t["primvars:st1"],n=t["primvars:st1:indices"];return{uvs2:e,uv2Indices:n}}_buildHoleMap(t){if(!t||t.length===0)return{parentToHoles:new Map,holeFaces:new Set};let e=new Map,n=new Set;for(let i=0;i<t.length;i+=2){let s=t[i],r=t[i+1];n.add(s),e.has(r)||e.set(r,[]),e.get(r).push(s)}return{parentToHoles:e,holeFaces:n}}_triangulateIndicesWithPattern(t,e,n=null,i=null){let s=[],r=[],a=[],o=0;for(let d=0;d<e.length;d++)a.push(o),o+=e[d];let c=i?.parentToHoles||new Map,h=i?.holeFaces||new Set,l=0;for(let d=0;d<e.length;d++){let f=e[d];if(h.has(d)){l+=f;continue}let p=c.get(d);if(p&&p.length>0&&n&&n.length>0){let m=new Map,_=[];for(let g=0;g<f;g++){let x=t[l+g];_.push(x),m.set(x,l+g)}let y=[];for(let g of p){let x=a[g],v=e[g],M=[];for(let b=0;b<v;b++){let w=t[x+b];M.push(w),m.set(w,x+b)}y.push(M)}let S=this._triangulateNGonWithHoles(_,y,n);for(let g of S)s.push(g[0],g[1],g[2]),r.push(m.get(g[0]),m.get(g[1]),m.get(g[2]))}else if(f===3)s.push(t[l],t[l+1],t[l+2]),r.push(l,l+1,l+2);else if(f===4)s.push(t[l],t[l+1],t[l+2],t[l],t[l+2],t[l+3]),r.push(l,l+1,l+2,l,l+2,l+3);else if(f>4)if(n&&n.length>0){let m=[];for(let y=0;y<f;y++)m.push(t[l+y]);let _=this._triangulateNGon(m,n);for(let y of _)s.push(y[0],y[1],y[2]),r.push(l+m.indexOf(y[0]),l+m.indexOf(y[1]),l+m.indexOf(y[2]))}else for(let m=1;m<f-1;m++)s.push(t[l],t[l+m],t[l+m+1]),r.push(l,l+m,l+m+1);l+=f}return{indices:s,pattern:r}}_applyTriangulationPattern(t,e){let n=[];for(let i=0;i<e.length;i++)n.push(t[e[i]]);return n}_triangulateNGon(t,e){let n=[],i=[];for(let h of t)i.push(new T(e[h*3],e[h*3+1],e[h*3+2]));let s=new T;for(let h=0;h<i.length;h++){let l=i[h],d=i[(h+1)%i.length];s.x+=(l.y-d.y)*(l.z+d.z),s.y+=(l.z-d.z)*(l.x+d.x),s.z+=(l.x-d.x)*(l.y+d.y)}s.normalize();let r=new T,a=new T;Math.abs(s.y)>.9?r.set(1,0,0):r.set(0,1,0),a.crossVectors(s,r).normalize(),r.crossVectors(a,s).normalize();for(let h of i)n.push(new H(h.dot(r),h.dot(a)));let o=Fe.triangulateShape(n,[]),c=[];for(let h of o)c.push([t[h[0]],t[h[1]],t[h[2]]]);return c}_triangulateNGonWithHoles(t,e,n){let i=[];for(let f of t)i.push(new T(n[f*3],n[f*3+1],n[f*3+2]));let s=new T;for(let f=0;f<i.length;f++){let p=i[f],m=i[(f+1)%i.length];s.x+=(p.y-m.y)*(p.z+m.z),s.y+=(p.z-m.z)*(p.x+m.x),s.z+=(p.x-m.x)*(p.y+m.y)}s.normalize();let r=new T,a=new T;Math.abs(s.y)>.9?r.set(1,0,0):r.set(0,1,0),a.crossVectors(s,r).normalize(),r.crossVectors(a,s).normalize();let o=[];for(let f of i)o.push(new H(f.dot(r),f.dot(a)));let c=[];for(let f of e){let p=[];for(let m of f){let _=new T(n[m*3],n[m*3+1],n[m*3+2]);p.push(new H(_.dot(r),_.dot(a)))}c.push(p)}let h=[...t];for(let f of e)h.push(...f);let l=Fe.triangulateShape(o,c),d=[];for(let f of l)d.push([h[f[0]],h[f[1]],h[f[2]]]);return d}_triangulateIndices(t,e){let n=[],i=0;for(let s=0;s<e.length;s++){let r=e[s];if(r===3)n.push(t[i],t[i+1],t[i+2]);else if(r===4)n.push(t[i],t[i+1],t[i+2],t[i],t[i+2],t[i+3]);else if(r>4)for(let a=1;a<r-1;a++)n.push(t[i],t[i+a],t[i+a+1]);i+=r}return n}_expandAttribute(t,e,n){let i=new Array(e.length*n);for(let s=0;s<e.length;s++){let r=e[s];for(let a=0;a<n;a++)i[s*n+a]=t[r*n+a]}return i}_computeVertexNormals(t,e){let n=t.length/3,i=new Float32Array(n*3);for(let s=0;s<e.length;s+=3){let r=e[s],a=e[s+1],o=e[s+2],c=t[r*3],h=t[r*3+1],l=t[r*3+2],d=t[a*3],f=t[a*3+1],p=t[a*3+2],m=t[o*3],_=t[o*3+1],y=t[o*3+2],S=d-c,g=f-h,x=p-l,v=m-c,M=_-h,b=y-l,w=g*b-x*M,A=x*v-S*b,E=S*M-g*v;i[r*3]+=w,i[r*3+1]+=A,i[r*3+2]+=E,i[a*3]+=w,i[a*3+1]+=A,i[a*3+2]+=E,i[o*3]+=w,i[o*3+1]+=A,i[o*3+2]+=E}for(let s=0;s<n;s++){let r=i[s*3],a=i[s*3+1],o=i[s*3+2],c=Math.sqrt(r*r+a*a+o*o);c>0&&(i[s*3]/=c,i[s*3+1]/=c,i[s*3+2]/=c)}return i}_getMaterialPath(t,e){let n=null,i=e["material:binding"];return i&&(n=Array.isArray(i)?i[0]:i),n||(n=this._getMaterialBindingTarget(t)),n}_buildMaterial(t,e){let n=new Ke,i=null,s=e["material:binding"];if(s&&(i=Array.isArray(s)?s[0]:s),i||(i=this._getMaterialBindingTarget(t)),!i){let r=[],a=t+"/";for(let o in this.specsByPath){if(!o.startsWith(a)||!o.endsWith(".material:binding"))continue;let c=this.specsByPath[o];if(!c)continue;let h=c.fields.targetPaths;h&&h.length>0&&r.push(h[0])}r.length>0&&(i=this._pickBestMaterial(r))}if(!i){let a="/"+t.split("/")[1],o=this.materialsByRoot.get(a);if(o){for(let c of o)if(c.startsWith(a+"/Looks/")||c.startsWith(a+"/Materials/")){i=c;break}}}return i&&this._applyMaterial(n,i),n}_buildMaterialForPath(t){let e=new Ke;return t&&this._applyMaterial(e,t),e}_applyMaterialBinding(t,e){let n=this._getMaterialBindingTarget(e);if(!n)return;n=String(n).replace(/^<|>$/g,"");let i=new Ke;this._applyMaterial(i,n),t.material=i}_pickBestMaterial(t){for(let e of t){let n=this.shadersByMaterialPath.get(e);if(n)for(let i of n){let s=this._getAttributes(i);if(s["info:id"]==="UsdUVTexture"&&s["inputs:file"])return e}}return t[0]}_applyMaterial(t,e){if(!this.specsByPath[e])return;let i=this.shadersByMaterialPath.get(e);if(i)for(let s of i){let r=this.specsByPath[s];if(!r)continue;let o=this._getAttributes(s)["info:id"]||r.fields["info:id"];o==="UsdPreviewSurface"||o==="ND_UsdPreviewSurface_surfaceshader"?this._applyPreviewSurface(t,s):o==="arnold:openpbr_surface"&&this._applyOpenPBRSurface(t,s)}}_applyTextureOrValue(t,e,n,i,s,r,a,o){let c=e+"."+i,h=this.specsByPath[c];if(h&&h.fields.connectionPaths&&h.fields.connectionPaths.length>0){let l=o===this._getTextureFromOpenPBRConnection?h.fields.connectionPaths:[h.fields.connectionPaths[0]];for(let d of l){let f=o.call(this,d);if(f)return f.colorSpace=r,t[s]=f,!0}}return n[i]!==void 0&&a&&a(n[i]),!1}_applyPreviewSurface(t,e){let n=this._getAttributes(e),i=(l,d,f,p)=>this._applyTextureOrValue(t,e,n,l,d,f,p,this._getTextureFromConnection),s=l=>{let d=e+"."+l;return this.specsByPath[d]};if(i("inputs:diffuseColor","map",G,l=>{Array.isArray(l)&&l.length>=3&&t.color.setRGB(l[0],l[1],l[2],Ct)}),t.map&&t.map.userData.scale){let l=t.map.userData.scale;Array.isArray(l)&&l.length>=3&&t.color.setRGB(l[0],l[1],l[2],Ct)}if(i("inputs:emissiveColor","emissiveMap",G,l=>{Array.isArray(l)&&l.length>=3&&t.emissive.setRGB(l[0],l[1],l[2],Ct)}),t.emissiveMap)if(t.emissiveMap.userData.scale){let l=t.emissiveMap.userData.scale;Array.isArray(l)&&l.length>=3&&t.emissive.setRGB(l[0],l[1],l[2],Ct)}else t.emissive.set(16777215);if(i("inputs:normal","normalMap",Kt,null),t.normalMap&&t.normalMap.userData.scale){let l=t.normalMap.userData.scale;t.normalScale=new H(l[0],l[1])}if(i("inputs:roughness","roughnessMap",Kt,l=>{t.roughness=l})&&(t.roughness=1),i("inputs:metallic","metalnessMap",Kt,l=>{t.metalness=l})&&(t.metalness=1),i("inputs:occlusion","aoMap",Kt,null),n["inputs:ior"]!==void 0&&(t.ior=n["inputs:ior"]),i("inputs:specularColor","specularColorMap",G,l=>{Array.isArray(l)&&l.length>=3&&t.specularColor.setRGB(l[0],l[1],l[2],Ct)}),t.specularColorMap&&t.specularColorMap.userData.scale){let l=t.specularColorMap.userData.scale;Array.isArray(l)&&l.length>=3&&t.specularColor.setRGB(l[0],l[1],l[2],Ct)}n["inputs:clearcoat"]!==void 0&&(t.clearcoat=n["inputs:clearcoat"]),n["inputs:clearcoatRoughness"]!==void 0&&(t.clearcoatRoughness=n["inputs:clearcoatRoughness"]);let o=n["inputs:opacityThreshold"]!==void 0?n["inputs:opacityThreshold"]:0;if(s("inputs:opacity")?.fields?.connectionPaths?.length>0)o>0?(t.alphaTest=o,t.transparent=!1):t.transparent=!0;else{let l=n["inputs:opacity"]!==void 0?n["inputs:opacity"]:1;l<1&&(t.transparent=!0,t.opacity=l)}}_applyOpenPBRSurface(t,e){let n=this._getAttributes(e),i=(m,_,y,S)=>this._applyTextureOrValue(t,e,n,m,_,y,S,this._getTextureFromOpenPBRConnection);if(i("inputs:base_color","map",G,m=>{Array.isArray(m)&&m.length>=3&&t.color.setRGB(m[0],m[1],m[2],Ct)}),t.map&&t.map.userData.scale){let m=t.map.userData.scale;Array.isArray(m)&&m.length>=3&&t.color.setRGB(m[0],m[1],m[2],Ct)}i("inputs:base_metalness","metalnessMap",Kt,m=>{typeof m=="number"&&(t.metalness=m)}),i("inputs:specular_roughness","roughnessMap",Kt,m=>{typeof m=="number"&&(t.roughness=m)});let s=i("inputs:emission_color","emissiveMap",G,m=>{Array.isArray(m)&&m.length>=3&&t.emissive.setRGB(m[0],m[1],m[2],Ct)}),r=n["inputs:emission_luminance"];r!==void 0&&r>0&&(s?t.emissiveIntensity=r:t.emissive.multiplyScalar(r));let a=n["inputs:transmission_weight"];if(a!==void 0&&a>0){t.transmission=a;let m=n["inputs:transmission_depth"];m!==void 0&&(t.thickness=m);let _=n["inputs:transmission_color"];_!==void 0&&Array.isArray(_)&&(t.attenuationColor.setRGB(_[0],_[1],_[2],Ct),t.attenuationDistance=m||1)}let o=n["inputs:geometry_opacity"];o!==void 0&&o<1&&(t.opacity=o,t.transparent=!0);let c=n["inputs:specular_ior"];c!==void 0&&(t.ior=c);let h=n["inputs:coat_weight"];if(h!==void 0&&h>0){t.clearcoat=h;let m=n["inputs:coat_roughness"];m!==void 0&&(t.clearcoatRoughness=m)}let l=n["inputs:thin_film_weight"];if(l!==void 0&&l>0){t.iridescence=l;let m=n["inputs:thin_film_ior"];m!==void 0&&(t.iridescenceIOR=m);let _=n["inputs:thin_film_thickness"];if(_!==void 0){let y=_*1e3;t.iridescenceThicknessMinimum=y,t.iridescenceThicknessMaximum=y}}let d=n["inputs:specular_weight"];d!==void 0&&(t.specularIntensity=d);let f=n["inputs:specular_color"];f!==void 0&&Array.isArray(f)&&t.specularColor.setRGB(f[0],f[1],f[2],Ct);let p=n["inputs:specular_roughness_anisotropy"];p!==void 0&&p>0&&(t.anisotropy=p),i("inputs:geometry_normal","normalMap",Kt,null)}_getTextureFromOpenPBRConnection(t){let e=t.replace(/<|>/g,""),n=e.split(".")[0],i=this.specsByPath[n];if(!i)return null;let s=this._getAttributes(n),r=s["info:id"]||i.fields["info:id"];if(i.fields.typeName==="NodeGraph"){let c=e.split(".")[1],h=n+"."+c,l=this.specsByPath[h];return l?.fields?.connectionPaths?.length>0?this._getTextureFromOpenPBRConnection(l.fields.connectionPaths[0]):null}if(r==="arnold:image"){let c=s["inputs:filename"];return c?this._loadTextureFromPath(c):null}if(r&&r.startsWith("ND_image_")){let c=s["inputs:file"];return c?this._loadTextureFromPath(c):null}if(r==="MayaND_fileTexture_color4"){let c=n+".inputs:inColor",h=this.specsByPath[c];return h?.fields?.connectionPaths?.length>0?this._getTextureFromOpenPBRConnection(h.fields.connectionPaths[0]):null}if(r&&r.startsWith("ND_convert_")){let c=n+".inputs:in",h=this.specsByPath[c];return h?.fields?.connectionPaths?.length>0?this._getTextureFromOpenPBRConnection(h.fields.connectionPaths[0]):null}if(r==="arnold:bump2d"){let c=n+".inputs:bump_map",h=this.specsByPath[c];return h?.fields?.connectionPaths?.length>0?this._getTextureFromOpenPBRConnection(h.fields.connectionPaths[0]):null}if(r==="arnold:color_correct"){let c=n+".inputs:input",h=this.specsByPath[c];return h?.fields?.connectionPaths?.length>0?this._getTextureFromOpenPBRConnection(h.fields.connectionPaths[0]):null}let o=n.substring(0,n.lastIndexOf("/"));if(o){let c=this.specsByPath[o];if(c){let h=this._getAttributes(o);if((h["info:id"]||c.fields["info:id"])==="arnold:image"){let d=h["inputs:filename"];if(d)return this._loadTextureFromPath(d)}}}return null}_loadTextureFromPath(t){if(!t)return null;if(this.textureCache[t])return this.textureCache[t];let e=this._loadTexture(t,null,null);return e&&(this.textureCache[t]=e),e}_getTextureFromConnection(t){let e=t.split(".")[0],n=this.specsByPath[e];if(!n)return null;let i=this._getAttributes(e);if((i["info:id"]||n.fields["info:id"])!=="UsdUVTexture")return null;let r=i["inputs:file"];if(!r)return null;let a=null,o=0,c=e+".inputs:st",h=this.specsByPath[c];if(h?.fields?.connectionPaths?.length>0){let _=h.fields.connectionPaths[0].replace(/<|>/g,"").split(".")[0],y=this.specsByPath[_];if(y){let S=this._getAttributes(_),g=S["info:id"]||y.fields["info:id"];if(g==="UsdTransform2d"){a=S;let x=_+".inputs:in",v=this.specsByPath[x];if(v?.fields?.connectionPaths?.length>0){let b=v.fields.connectionPaths[0].replace(/<|>/g,"").split(".")[0],A=this._getAttributes(b)["inputs:varname"];A==="st1"?o=1:A==="st2"&&(o=2)}}else if(g==="UsdPrimvarReader_float2"){let x=S["inputs:varname"];x==="st1"?o=1:x==="st2"&&(o=2)}}}let l=i["inputs:scale"],d=i["inputs:bias"],f=r;if(l&&(f+=":s"+l.join(",")),d&&(f+=":b"+d.join(",")),this.textureCache[f])return this.textureCache[f];let p=this._loadTexture(r,i,a);return p&&(l&&(p.userData.scale=l),d&&(p.userData.bias=d),o!==0&&(p.channel=o),this.textureCache[f]=p),p}_applyTextureTransforms(t,e){if(!e)return;let n=e["inputs:scale"];n&&Array.isArray(n)&&n.length>=2&&t.repeat.set(n[0],n[1]);let i=e["inputs:translation"];i&&Array.isArray(i)&&i.length>=2&&t.offset.set(i[0],i[1]);let s=e["inputs:rotation"];typeof s=="number"&&(t.rotation=s*Math.PI/180)}_loadTexture(t,e,n){let i=t;i.startsWith("@")&&(i=i.slice(1)),i.endsWith("@")&&(i=i.slice(0,-1));let s=this._resolveFilePath(i),r=this.assets[s];if(r||(r=this.assets[i]),!r){let a=i.split("/").pop();for(let o in this.assets)if(o.endsWith(a)||o.endsWith("/"+a))return this._createTextureFromData(this.assets[o],e,n);return this.basePath?this._createTextureFromData(s,e,n):this.manager?this._createTextureFromData(a,e,n):(console.warn("USDLoader: Texture not found:",i),null)}return this._createTextureFromData(r,e,n)}_createTextureFromData(t,e,n){return null}_getWrapMode(t){return t==="repeat"?me:t==="mirror"?zn:t==="clamp"?ie:me}_buildSkeleton(t){let e=this._getAttributes(t),n=e.joints;if(!n||n.length===0)return null;let i=e.bindTransforms,s=e.restTransforms,r=this._flattenMatrixArray(i,n.length),a=this._flattenMatrixArray(s,n.length),o=[],c={},h=[];for(let p=0;p<n.length;p++){let m=n[p],_=m.split("/").pop(),y=new _e;if(y.name=_,o.push(y),c[m]={bone:y,index:p},r&&r.length>=(p+1)*16){let S=new U,g=r.slice(p*16,(p+1)*16);S.set(g[0],g[4],g[8],g[12],g[1],g[5],g[9],g[13],g[2],g[6],g[10],g[14],g[3],g[7],g[11],g[15]);let x=S.clone().invert();h.push(x)}else h.push(new U)}for(let p=0;p<n.length;p++){let _=n[p].split("/");if(_.length>1){let y=_.slice(0,-1).join("/"),S=c[y];S&&S.bone.add(o[p])}}if(a&&a.length>=n.length*16)for(let p=0;p<n.length;p++){let m=new U,_=a.slice(p*16,(p+1)*16);m.set(_[0],_[4],_[8],_[12],_[1],_[5],_[9],_[13],_[2],_[6],_[10],_[14],_[3],_[7],_[11],_[15]),m.decompose(o[p].position,o[p].quaternion,o[p].scale)}let l=o.filter(p=>!p.parent||!p.parent.isBone),d=this.specsByPath[t+".skel:animationSource"],f=null;return d&&d.fields.targetPaths&&d.fields.targetPaths.length>0&&(f=d.fields.targetPaths[0]),{skeleton:new Ye(o,h),joints:n,rootBones:l,animationPath:f,path:t}}_bindSkeletons(){for(let t of this.skinnedMeshes){let{mesh:e,skeletonPath:n,localJoints:i,geomBindTransform:s}=t,r=null;if(n&&this.skeletons[n]&&(r=this.skeletons[n]),!r){for(let l in this.skeletons)if(n&&(n.includes(l)||l.includes(n))){r=this.skeletons[l];break}}if(!r){let l=Object.keys(this.skeletons);l.length>0&&(r=this.skeletons[l[0]])}if(!r){console.warn("USDComposer: No skeleton found for skinned mesh",e.name);continue}let{skeleton:a,rootBones:o,joints:c}=r;if(i&&i.length>0){let l=e.geometry.attributes.skinIndex;if(l){let d=[];for(let p=0;p<i.length;p++){let m=i[p],_=c.indexOf(m);d[p]=_>=0?_:0}let f=l.array;for(let p=0;p<f.length;p++){let m=f[p];m<d.length&&(f[p]=d[m])}}}for(let l of o)e.add(l);let h=new U;if(s&&s.length===16){let l=s;h.set(l[0],l[4],l[8],l[12],l[1],l[5],l[9],l[13],l[2],l[6],l[10],l[14],l[3],l[7],l[11],l[15])}e.bind(a,h)}}_buildAnimations(){let t=[];for(let n in this.specsByPath){let i=this.specsByPath[n];if(i.specType!==tn.Prim||i.fields.typeName!=="SkelAnimation")continue;let s=this._buildAnimationClip(n);s&&t.push(s)}let e=this._buildTransformAnimations();return e.length>0&&t.push(new Oe("TransformAnimation",-1,e)),t}_buildTransformAnimations(){let t=[];for(let e in this.specsByPath){let n=this.specsByPath[e];if(n.specType!==tn.Prim)continue;let i=n.fields?.typeName;if(i!=="Xform"&&i!=="Scope"&&i!=="Mesh")continue;let s=e.split("/").pop(),r=e+".xformOp:orient",a=this.specsByPath[r];if(a?.fields?.timeSamples){let{times:m,values:_}=a.fields.timeSamples,y=[],S=[];for(let g=0;g<m.length;g++){y.push(m[g]/this.fps);let x=_[g];S.push(x[0],x[1],x[2],x[3])}y.length>0&&t.push(new Ot(s+".quaternion",new Float32Array(y),new Float32Array(S)))}let o=e+".xformOp:rotateXYZ",c=this.specsByPath[o];if(c?.fields?.timeSamples){let{times:m,values:_}=c.fields.timeSamples,y=[],S=[],g=new ut,x=new ot;for(let v=0;v<m.length;v++){y.push(m[v]/this.fps);let M=_[v];g.set(M[0]*Math.PI/180,M[1]*Math.PI/180,M[2]*Math.PI/180,"ZYX"),x.setFromEuler(g),S.push(x.x,x.y,x.z,x.w)}y.length>0&&t.push(new Ot(s+".quaternion",new Float32Array(y),new Float32Array(S)))}let h=e+".xformOp:translate",l=this.specsByPath[h];if(l?.fields?.timeSamples){let{times:m,values:_}=l.fields.timeSamples,y=[],S=[];for(let g=0;g<m.length;g++){y.push(m[g]/this.fps);let x=_[g];S.push(x[0],x[1],x[2])}y.length>0&&t.push(new Lt(s+".position",new Float32Array(y),new Float32Array(S)))}let d=e+".xformOp:scale",f=this.specsByPath[d];if(f?.fields?.timeSamples){let{times:m,values:_}=f.fields.timeSamples,y=[],S=[];for(let g=0;g<m.length;g++){y.push(m[g]/this.fps);let x=_[g];S.push(x[0],x[1],x[2])}y.length>0&&t.push(new Lt(s+".scale",new Float32Array(y),new Float32Array(S)))}let p=n.fields?.properties||[];for(let m of p){if(!m.startsWith("xformOp:transform"))continue;let _=e+"."+m,y=this.specsByPath[_];if(!y?.fields?.timeSamples)continue;let{times:S,values:g}=y.fields.timeSamples,x=[],v=[],M=[],b=[],w=[],A=[],E=new U,C=new T,R=new ot,P=new T;for(let I=0;I<S.length;I++){let L=g[I];if(!L||L.length<16)continue;let O=S[I]/this.fps;E.set(L[0],L[4],L[8],L[12],L[1],L[5],L[9],L[13],L[2],L[6],L[10],L[14],L[3],L[7],L[11],L[15]),E.decompose(C,R,P),x.push(O),v.push(C.x,C.y,C.z),M.push(O),b.push(R.x,R.y,R.z,R.w),w.push(O),A.push(P.x,P.y,P.z)}x.length>0&&(t.push(new Lt(s+".position",new Float32Array(x),new Float32Array(v))),t.push(new Ot(s+".quaternion",new Float32Array(M),new Float32Array(b))),t.push(new Lt(s+".scale",new Float32Array(w),new Float32Array(A))));break}}return t}_buildAnimationClip(t){let n=this._getAttributes(t).joints;if(!n||n.length===0)return null;let i=[],s=this._getTimeSampledAttribute(t,"rotations");if(s&&s.times&&s.values){let{times:c,values:h}=s;for(let l=0;l<n.length;l++){let d=n[l].split("/").pop(),f=[],p=[];for(let m=0;m<c.length;m++){let _=h[m];if(!_||_.length<(l+1)*4)continue;f.push(c[m]/this.fps);let y=_[l*4+0],S=_[l*4+1],g=_[l*4+2],x=_[l*4+3];p.push(y,S,g,x)}f.length>0&&i.push(new Ot(d+".quaternion",new Float32Array(f),new Float32Array(p)))}}let r=this._getTimeSampledAttribute(t,"translations");if(r&&r.times&&r.values){let{times:c,values:h}=r;for(let l=0;l<n.length;l++){let d=n[l].split("/").pop(),f=[],p=[];for(let m=0;m<c.length;m++){let _=h[m];!_||_.length<(l+1)*3||(f.push(c[m]/this.fps),p.push(_[l*3+0],_[l*3+1],_[l*3+2]))}f.length>0&&i.push(new Lt(d+".position",new Float32Array(f),new Float32Array(p)))}}let a=this._getTimeSampledAttribute(t,"scales");if(a&&a.times&&a.values){let{times:c,values:h}=a;for(let l=0;l<n.length;l++){let d=n[l].split("/").pop(),f=[],p=[];for(let m=0;m<c.length;m++){let _=h[m];!_||_.length<(l+1)*3||(f.push(c[m]/this.fps),p.push(_[l*3+0],_[l*3+1],_[l*3+2]))}f.length>0&&i.push(new Lt(d+".scale",new Float32Array(f),new Float32Array(p)))}}if(i.length===0)return null;let o=t.split("/").pop();return new Oe(o,-1,i)}_getTimeSampledAttribute(t,e){let n=t+"."+e,i=this.specsByPath[n];if(i&&i.fields.timeSamples){let s=i.fields.timeSamples;if(s.times&&s.values)return s}return null}_flattenMatrixArray(t,e){if(!t||t.length===0)return null;if(typeof t[0]=="number")return t;let n=[];for(let i=0;i<e;i++)for(let s=0;s<4;s++){let r=t[i*4+s];r&&r.length===4?n.push(r[0],r[1],r[2],r[3]):n.push(s===0?1:0,s===1?1:0,s===2?1:0,s===3?1:0)}return n}};var zr=class extends xt{constructor(t){super(t)}load(t,e,n,i){let s=this,r=s.path===""?Me.extractUrlBase(t):s.path,a=new Bt(s.manager);a.setPriority(s.priority),a.setCache(s.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(t,function(o){try{s.parse(o,r,e,i)}catch(c){i?i(c):console.error(c),s.manager.itemError(t)}},n,i)}parse(t,e="",n,i){let s=new ls,r=new cs,a=new TextDecoder;function o(g){return g instanceof ArrayBuffer?g:g.byteOffset===0&&g.byteLength===g.buffer.byteLength?g.buffer:g.buffer.slice(g.byteOffset,g.byteOffset+g.byteLength)}function c(g){let x=g.lastIndexOf(".");return x<0||g.lastIndexOf("/")>x?"":g.slice(x+1).toLowerCase()}function h(g){let x={};for(let v in g){let M=g[v],b=c(v);if(b==="png"||b==="jpg"||b==="jpeg"||b==="avif"){x[v]=M;continue}b!=="usd"&&b!=="usda"&&b!=="usdc"||(l(M)?x[v]=r.parseData(o(M)):x[v]=s.parseData(a.decode(M)))}return x}function l(g){let x=new Uint8Array([80,88,82,45,85,83,68,67]),v=g instanceof Uint8Array?g:new Uint8Array(g);if(v.byteLength<x.length)return!1;for(let M=0;M<x.length;M++)if(v[M]!==x[M])return!1;return!0}function d(g){let x=Object.keys(g);if(x.length<1)return{file:void 0,filename:"",basePath:""};let v=x[0],M=c(v),b=!1,w=v.lastIndexOf("/"),A=w>=0?v.slice(0,w):"";if(M==="usda")return{file:g[v],filename:v,basePath:A};if(M==="usdc")b=!0;else if(M==="usd")if(l(g[v]))b=!0;else return{file:g[v],filename:v,basePath:A};return b?{file:g[v],filename:v,basePath:A}:{file:void 0,filename:"",basePath:""}}let f=this,p=(g,x)=>(n&&Promise.all(g.texturePromises).then(()=>n(x)).catch(v=>i?i(v):console.error(v)),x);if(typeof t=="string"){let g=new en(f.manager);g.imageLoader.setCrossOrigin(f.crossOrigin),g.imageLoader.setPriority(f.priority),g.imageLoader.setCache(f.cache);let x=s.parseData(t);return p(g,g.compose(x,{},{},e))}if(l(t)){let g=new en(f.manager);g.imageLoader.setCrossOrigin(f.crossOrigin),g.imageLoader.setPriority(f.priority),g.imageLoader.setCache(f.cache);let x=r.parseData(o(t));return p(g,g.compose(x,{},{},e))}let m=new Uint8Array(t);if(m[0]===80&&m[1]===75){let g=0,x=Mo(m,{filter({originalSize:C}){if(g+=C,g>256*1024*1024)throw Error("USDZ too large");return!0}}),v=h(x),{file:M,filename:b,basePath:w}=d(x);if(!M)throw new Error("THREE.USDLoader: Invalid USDZ package. The first ZIP entry must be a USD layer (.usd/.usda/.usdc).");let A=new en(f.manager);A.imageLoader.setCrossOrigin(f.crossOrigin),A.imageLoader.setPriority(f.priority),A.imageLoader.setCache(f.cache);let E=v[b];if(!E)throw new Error('THREE.USDLoader: Failed to parse root layer "'+b+'".');return p(A,A.compose(E,v,{},w))}let _=new en(f.manager);_.imageLoader.setCrossOrigin(f.crossOrigin),_.imageLoader.setPriority(f.priority),_.imageLoader.setCache(f.cache);let y=a.decode(m),S=s.parseData(y);return p(_,_.compose(S,{},{},e))}};function Ao(u,t,e){let n=e.length-u-1;if(t>=e[n])return n-1;if(t<=e[u])return u;let i=u,s=n,r=Math.floor((i+s)/2);for(;t<e[r]||t>=e[r+1];)t<e[r]?s=r:i=r,r=Math.floor((i+s)/2);return r}function sf(u,t,e,n){let i=[],s=[],r=[];i[0]=1;for(let a=1;a<=e;++a){s[a]=t-n[u+1-a],r[a]=n[u+a]-t;let o=0;for(let c=0;c<a;++c){let h=r[c+1],l=s[a-c],d=i[c]/(h+l);i[c]=o+h*d,o=l*d}i[a]=o}return i}function To(u,t,e,n){let i=Ao(u,n,t),s=sf(i,n,u,t),r=new mt(0,0,0,0);for(let a=0;a<=u;++a){let o=e[i-u+a],c=s[a],h=o.w*c;r.x+=o.x*h,r.y+=o.y*h,r.z+=o.z*h,r.w+=o.w*c}return r}function rf(u,t,e,n,i){let s=[];for(let l=0;l<=e;++l)s[l]=0;let r=[];for(let l=0;l<=n;++l)r[l]=s.slice(0);let a=[];for(let l=0;l<=e;++l)a[l]=s.slice(0);a[0][0]=1;let o=s.slice(0),c=s.slice(0);for(let l=1;l<=e;++l){o[l]=t-i[u+1-l],c[l]=i[u+l]-t;let d=0;for(let f=0;f<l;++f){let p=c[f+1],m=o[l-f];a[l][f]=p+m;let _=a[f][l-1]/a[l][f];a[f][l]=d+p*_,d=m*_}a[l][l]=d}for(let l=0;l<=e;++l)r[0][l]=a[l][e];for(let l=0;l<=e;++l){let d=0,f=1,p=[];for(let m=0;m<=e;++m)p[m]=s.slice(0);p[0][0]=1;for(let m=1;m<=n;++m){let _=0,y=l-m,S=e-m;l>=m&&(p[f][0]=p[d][0]/a[S+1][y],_=p[f][0]*a[y][S]);let g=y>=-1?1:-y,x=l-1<=S?m-1:e-l;for(let M=g;M<=x;++M)p[f][M]=(p[d][M]-p[d][M-1])/a[S+1][y+M],_+=p[f][M]*a[y+M][S];l<=S&&(p[f][m]=-p[d][m-1]/a[S+1][l],_+=p[f][m]*a[l][S]),r[m][l]=_;let v=d;d=f,f=v}}let h=e;for(let l=1;l<=n;++l){for(let d=0;d<=e;++d)r[l][d]*=h;h*=e-l}return r}function af(u,t,e,n,i){let s=i<u?i:u,r=[],a=Ao(u,n,t),o=rf(a,n,u,s,t),c=[];for(let h=0;h<e.length;++h){let l=e[h].clone(),d=l.w;l.x*=d,l.y*=d,l.z*=d,c[h]=l}for(let h=0;h<=s;++h){let l=c[a-u].clone().multiplyScalar(o[h][0]);for(let d=1;d<=u;++d)l.add(c[a-u+d].clone().multiplyScalar(o[h][d]));r[h]=l}for(let h=s+1;h<=i+1;++h)r[h]=new mt(0,0,0);return r}function of(u,t){let e=1;for(let i=2;i<=u;++i)e*=i;let n=1;for(let i=2;i<=t;++i)n*=i;for(let i=2;i<=u-t;++i)n*=i;return e/n}function lf(u){let t=u.length,e=[],n=[];for(let s=0;s<t;++s){let r=u[s];e[s]=new T(r.x,r.y,r.z),n[s]=r.w}let i=[];for(let s=0;s<t;++s){let r=e[s].clone();for(let a=1;a<=s;++a)r.sub(i[s-a].clone().multiplyScalar(of(s,a)*n[a]));i[s]=r.divideScalar(n[0])}return i}function Eo(u,t,e,n,i){let s=af(u,t,e,n,i);return lf(s)}var hs=class extends Jn{constructor(t,e,n,i,s){super();let r=e?e.length-1:0,a=n?n.length:0;this.degree=t,this.knots=e,this.controlPoints=[],this.startKnot=i||0,this.endKnot=s||r;for(let o=0;o<a;++o){let c=n[o];this.controlPoints[o]=new mt(c.x,c.y,c.z,c.w)}}getPoint(t,e=new T){let n=e,i=this.knots[this.startKnot]+t*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=To(this.degree,this.knots,this.controlPoints,i);return s.w!==1&&s.divideScalar(s.w),n.set(s.x,s.y,s.z)}getTangent(t,e=new T){let n=e,i=this.knots[0]+t*(this.knots[this.knots.length-1]-this.knots[0]),s=Eo(this.degree,this.knots,this.controlPoints,i,1);return n.copy(s[1]).normalize(),n}copy(t){return super.copy(t),this.degree=t.degree,this.knots=[...t.knots],this.controlPoints=t.controlPoints.map(e=>e.clone()),this.startKnot=t.startKnot,this.endKnot=t.endKnot,this}toJSON(){let t=super.toJSON();return t.degree=this.degree,t.knots=[...this.knots],t.controlPoints=this.controlPoints.map(e=>e.toArray()),t.startKnot=this.startKnot,t.endKnot=this.endKnot,t}fromJSON(t){return super.fromJSON(t),this.degree=t.degree,this.knots=[...t.knots],this.controlPoints=t.controlPoints.map(e=>new mt(e[0],e[1],e[2],e[3])),this.startKnot=t.startKnot,this.endKnot=t.endKnot,this}};var k,ft,yt,Hr=class extends xt{constructor(t){super(t),this.trimAnimationClips=!1}load(t,e,n,i){let s=this,r=s.path===""?Me.extractUrlBase(t):s.path,a=new Bt(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(t,function(o){try{e(s.parse(o,r))}catch(c){i?i(c):console.error(c),s.manager.itemError(t)}},n,i)}parse(t,e){if(hf(t))k=new Zr().parse(t);else{let i=Po(t);if(!uf(i))throw new Error("THREE.FBXLoader: Unknown format.");if(Co(i)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Co(i));k=new Yr().parse(i)}let n=new ni(this.manager).setPath(this.resourcePath||e).setCrossOrigin(this.crossOrigin);return n.setPriority(this.priority),n.setCache(this.cache),new Wr(n,this.manager,this.trimAnimationClips).parse(k)}},Wr=class{constructor(t,e,n){this.textureLoader=t,this.manager=e,this.trimAnimationClips=n}parse(){ft=this.parseConnections();let t=this.parseImages(),e=this.parseTextures(t),n=this.parseMaterials(e),i=this.parseDeformers(),s=new Xr().parse(i);return this.parseScene(i,s,n),yt}parseConnections(){let t=new Map;return"Connections"in k&&k.Connections.connections.forEach(function(n){let i=n[0],s=n[1],r=n[2];t.has(i)||t.set(i,{parents:[],children:[]});let a={ID:s,relationship:r};t.get(i).parents.push(a),t.has(s)||t.set(s,{parents:[],children:[]});let o={ID:i,relationship:r};t.get(s).children.push(o)}),t}parseImages(){let t={},e={};if("Video"in k.Objects){let n=k.Objects.Video;for(let i in n){let s=n[i],r=parseInt(i);if(t[r]=s.RelativeFilename||s.Filename,"Content"in s){let a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,o=typeof s.Content=="string"&&s.Content!=="";if(a||o){let c=this.parseImage(n[i]);e[s.RelativeFilename||s.Filename]=c}}}}for(let n in t){let i=t[n];e[i]!==void 0?t[n]=e[i]:t[n]=t[n].split("\\").pop()}return t}parseImage(t){let e=t.Content,n=t.RelativeFilename||t.Filename,i=n.slice(n.lastIndexOf(".")+1).toLowerCase(),s;switch(i){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+i+'" is not supported.');return}if(typeof e=="string")return"data:"+s+";base64,"+e;{let r=new Uint8Array(e);return URL.createObjectURL(new Blob([r],{type:s}))}}parseTextures(t){let e=new Map;if("Texture"in k.Objects){let n=k.Objects.Texture;for(let i in n){let s=this.parseTexture(n[i],t);e.set(parseInt(i),s)}}return e}parseTexture(t,e){let n=this.loadTexture(t,e);n.ID=t.id,n.name=t.attrName;let i=t.WrapModeU,s=t.WrapModeV,r=i!==void 0?i.value:0,a=s!==void 0?s.value:0;if(n.wrapS=r===0?me:ie,n.wrapT=a===0?me:ie,"Scaling"in t){let o=t.Scaling.value;n.repeat.x=o[0],n.repeat.y=o[1]}if("Translation"in t){let o=t.Translation.value;n.offset.x=o[0],n.offset.y=o[1]}return n}loadTexture(t,e){let n=t.FileName.split(".").pop().toLowerCase(),i=this.manager.getHandler(`.${n}`);i===null&&(i=this.textureLoader);let s=i.path;s||i.setPath(this.textureLoader.path);let r=ft.get(t.id).children,a;if(r!==void 0&&r.length>0&&e[r[0].ID]!==void 0&&(a=e[r[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&i.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Nt;let o=new Nt;return i.setPath(s),o}parseMaterials(t){let e=new Map;if("Material"in k.Objects){let n=k.Objects.Material;for(let i in n){let s=this.parseMaterial(n[i],t);s!==null&&e.set(parseInt(i),s)}}return e}parseMaterial(t,e){let n=t.id,i=t.attrName,s=t.ShadingModel;if(typeof s=="object"&&(s=s.value),!ft.has(n))return null;let r=this.parseParameters(t,e,n),a;switch(s.toLowerCase()){case"phong":a=new ae;break;case"lambert":a=new ti;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new ae;break}return a.setValues(r),a.name=i,a}parseParameters(t,e,n){let i={};t.BumpFactor&&(i.bumpScale=t.BumpFactor.value),t.Diffuse?i.color=ht.colorSpaceToWorking(new N().fromArray(t.Diffuse.value),G):t.DiffuseColor&&(t.DiffuseColor.type==="Color"||t.DiffuseColor.type==="ColorRGB")&&(i.color=ht.colorSpaceToWorking(new N().fromArray(t.DiffuseColor.value),G)),t.DisplacementFactor&&(i.displacementScale=t.DisplacementFactor.value),t.Emissive?i.emissive=ht.colorSpaceToWorking(new N().fromArray(t.Emissive.value),G):t.EmissiveColor&&(t.EmissiveColor.type==="Color"||t.EmissiveColor.type==="ColorRGB")&&(i.emissive=ht.colorSpaceToWorking(new N().fromArray(t.EmissiveColor.value),G)),t.EmissiveFactor&&(i.emissiveIntensity=parseFloat(t.EmissiveFactor.value)),i.opacity=1-(t.TransparencyFactor?parseFloat(t.TransparencyFactor.value):0),(i.opacity===1||i.opacity===0)&&(i.opacity=t.Opacity?parseFloat(t.Opacity.value):null,i.opacity===null&&(i.opacity=1)),i.opacity<1&&(i.transparent=!0),t.ReflectionFactor&&(i.reflectivity=t.ReflectionFactor.value),t.Shininess&&(i.shininess=t.Shininess.value),t.Specular?i.specular=ht.colorSpaceToWorking(new N().fromArray(t.Specular.value),G):t.SpecularColor&&t.SpecularColor.type==="Color"&&(i.specular=ht.colorSpaceToWorking(new N().fromArray(t.SpecularColor.value),G));let s=this;return ft.get(n).children.forEach(function(r){let a=r.relationship;switch(a){case"Bump":i.bumpMap=s.getTexture(e,r.ID);break;case"Maya|TEX_ao_map":i.aoMap=s.getTexture(e,r.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":i.map=s.getTexture(e,r.ID),i.map!==void 0&&(i.map.colorSpace=G);break;case"DisplacementColor":i.displacementMap=s.getTexture(e,r.ID);break;case"EmissiveColor":i.emissiveMap=s.getTexture(e,r.ID),i.emissiveMap!==void 0&&(i.emissiveMap.colorSpace=G);break;case"NormalMap":case"Maya|TEX_normal_map":i.normalMap=s.getTexture(e,r.ID);break;case"ReflectionColor":i.envMap=s.getTexture(e,r.ID),i.envMap!==void 0&&(i.envMap.mapping=gr,i.envMap.colorSpace=G);break;case"SpecularColor":i.specularMap=s.getTexture(e,r.ID),i.specularMap!==void 0&&(i.specularMap.colorSpace=G);break;case"TransparentColor":case"TransparencyFactor":i.alphaMap=s.getTexture(e,r.ID),i.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),i}getTexture(t,e){return"LayeredTexture"in k.Objects&&e in k.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),e=ft.get(e).children[0].ID),t.get(e)}parseDeformers(){let t={},e={};if("Deformer"in k.Objects){let n=k.Objects.Deformer;for(let i in n){let s=n[i],r=ft.get(parseInt(i));if(s.attrType==="Skin"){let a=this.parseSkeleton(r,n);a.ID=i,r.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=r.parents[0].ID,t[i]=a}else if(s.attrType==="BlendShape"){let a={id:i};a.rawTargets=this.parseMorphTargets(r,n),a.id=i,r.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),e[i]=a}}}return{skeletons:t,morphTargets:e}}parseSkeleton(t,e){let n=[];return t.children.forEach(function(i){let s=e[i.ID];if(s.attrType!=="Cluster")return;let r={ID:i.ID,indices:[],weights:[],transformLink:new U().fromArray(s.TransformLink.a)};"Indexes"in s&&(r.indices=s.Indexes.a,r.weights=s.Weights.a),n.push(r)}),{rawBones:n,bones:[]}}parseMorphTargets(t,e){let n=[];for(let i=0;i<t.children.length;i++){let s=t.children[i],r=e[s.ID],a={name:r.attrName,initialWeight:r.DeformPercent,id:r.id,fullWeights:r.FullWeights.a};if(r.attrType!=="BlendShapeChannel")return;a.geoID=ft.get(parseInt(s.ID)).children.filter(function(o){return o.relationship===void 0})[0].ID,n.push(a)}return n}parseScene(t,e,n){yt=new Jt;let i=this.parseModels(t.skeletons,e,n),s=k.Objects.Model,r=this;i.forEach(function(l){let d=s[l.ID];r.setLookAtProperties(l,d),ft.get(l.ID).parents.forEach(function(p){let m=i.get(p.ID);m!==void 0&&m.add(l)}),l.parent===null&&yt.add(l)}),this.addGlobalSceneSettings(),yt.traverse(function(l){if(l.userData.transformData){l.parent&&(l.userData.transformData.parentMatrix=l.parent.matrix,l.userData.transformData.parentMatrixWorld=l.parent.matrixWorld);let d=Ro(l.userData.transformData);l.applyMatrix4(d),l.updateWorldMatrix()}});let a=this.parsePoseNodes(),o=new Set;for(let l in t.skeletons)t.skeletons[l].rawBones.forEach(function(d,f){let p=t.skeletons[l].bones[f];p&&o.add(p.ID)});let c=new U;yt.traverse(function(l){if(l.isBone&&l.ID!==void 0&&!o.has(l.ID)){let d=a[l.ID];d!==void 0&&(l.parent?(c.copy(l.parent.matrixWorld).invert(),c.multiply(d)):c.copy(d),c.decompose(l.position,l.quaternion,l.scale),l.updateMatrix(),l.matrixWorld.copy(d))}}),this.bindSkeleton(t.skeletons,e,i);let h=new qr(this.trimAnimationClips).parse();yt.children.length===1&&yt.children[0].isGroup&&(yt.children[0].animations=h,Object.assign(yt.children[0].userData,yt.userData),yt=yt.children[0]),yt.animations=h,"GlobalSettings"in k&&"UpAxis"in k.GlobalSettings&&k.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),yt.rotation.set(-Math.PI/2,0,0))}parseModels(t,e,n){let i=new Map,s=k.Objects.Model;for(let r in s){let a=parseInt(r),o=s[r],c=ft.get(a),h=this.buildSkeleton(c,t,a,o.attrName);if(!h){switch(o.attrType){case"Camera":h=this.createCamera(c);break;case"Light":h=this.createLight(c);break;case"Mesh":h=this.createMesh(c,e,n);break;case"NurbsCurve":h=this.createCurve(c,e);break;case"LimbNode":case"Root":h=new _e;break;default:h=new Jt;break}h.name=o.attrName?Q.sanitizeNodeName(o.attrName):"",h.userData.originalName=o.attrName,h.ID=a}this.getTransformData(h,o),i.set(a,h)}return i}buildSkeleton(t,e,n,i){let s=null;return t.parents.forEach(function(r){for(let a in e){let o=e[a];o.rawBones.forEach(function(c,h){if(c.ID===r.ID){let l=s;s=new _e,s.matrixWorld.copy(c.transformLink),s.name=i?Q.sanitizeNodeName(i):"",s.userData.originalName=i,s.ID=n,o.bones[h]=s,l!==null&&s.add(l)}})}}),s}createCamera(t){let e,n;if(t.children.forEach(function(i){let s=k.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)e=new st;else{let i=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(i=1);let s=1;n.NearPlane!==void 0&&(s=n.NearPlane.value/1e3);let r=1e3;n.FarPlane!==void 0&&(r=n.FarPlane.value/1e3);let a=1,o=1;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(a=n.AspectWidth.value,o=n.AspectHeight.value);let c=a/o,h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);let l=n.FocalLength?n.FocalLength.value:null;switch(i){case 0:e=new Se(h,c,s,r),l!==null&&e.setFocalLength(l);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),e=new st;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+i+"."),e=new st;break}}return e}createLight(t){let e,n;if(t.children.forEach(function(i){let s=k.Objects.NodeAttribute[i.ID];s!==void 0&&(n=s)}),n===void 0)e=new st;else{let i;n.LightType===void 0?i=0:i=n.LightType.value;let s=16777215;n.Color!==void 0&&(s=ht.colorSpaceToWorking(new N().fromArray(n.Color.value),G));let r=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(r=0);let a=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?a=0:a=n.FarAttenuationEnd.value);let o=1;switch(i){case 0:e=new ze(s,r,a,o);break;case 1:e=new je(s,r);break;case 2:let c=Math.PI/3,h=0;n.OuterAngle!==void 0?(c=At.degToRad(n.OuterAngle.value),n.InnerAngle!==void 0&&(h=1-n.InnerAngle.value/n.OuterAngle.value,h=Math.max(0,h))):n.InnerAngle!==void 0&&(c=At.degToRad(n.InnerAngle.value)),e=new $e(s,r,a,c,h,o);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),e=new ze(s,r);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(e.castShadow=!0)}return e}createMesh(t,e,n){let i,s=null,r=null,a=[];if(t.children.forEach(function(o){e.has(o.ID)&&(s=e.get(o.ID)),n.has(o.ID)&&a.push(n.get(o.ID))}),a.length>1?r=a:a.length>0?r=a[0]:(r=new ae({name:xt.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(r)),"color"in s.attributes&&a.forEach(function(o){o.vertexColors=!0}),s.groups.length>0){let o=!1;for(let c=0,h=s.groups.length;c<h;c++){let l=s.groups[c];(l.materialIndex<0||l.materialIndex>=a.length)&&(l.materialIndex=a.length,o=!0)}if(o){let c=new ae;a.push(c)}}return s.FBX_Deformer?(i=new qe(s,r),i.normalizeSkinWeights()):i=new Gt(s,r),i}createCurve(t,e){let n=t.children.reduce(function(s,r){return e.has(r.ID)&&(s=e.get(r.ID)),s},null),i=new re({name:xt.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new yn(n,i)}getTransformData(t,e){let n={};"InheritType"in e&&(n.inheritType=parseInt(e.InheritType.value)),"RotationOrder"in e?n.eulerOrder=li(e.RotationOrder.value):n.eulerOrder=li(0),"Lcl_Translation"in e&&(n.translation=e.Lcl_Translation.value),"PreRotation"in e&&(n.preRotation=e.PreRotation.value),"Lcl_Rotation"in e&&(n.rotation=e.Lcl_Rotation.value),"PostRotation"in e&&(n.postRotation=e.PostRotation.value),"Lcl_Scaling"in e&&(n.scale=e.Lcl_Scaling.value),"ScalingOffset"in e&&(n.scalingOffset=e.ScalingOffset.value),"ScalingPivot"in e&&(n.scalingPivot=e.ScalingPivot.value),"RotationOffset"in e&&(n.rotationOffset=e.RotationOffset.value),"RotationPivot"in e&&(n.rotationPivot=e.RotationPivot.value),t.userData.transformData=n}setLookAtProperties(t,e){"LookAtProperty"in e&&ft.get(t.ID).children.forEach(function(i){if(i.relationship==="LookAtProperty"){let s=k.Objects.Model[i.ID];if("Lcl_Translation"in s){let r=s.Lcl_Translation.value;t.target!==void 0?(t.target.position.fromArray(r),yt.add(t.target)):t.lookAt(new T().fromArray(r))}}})}bindSkeleton(t,e,n){for(let i in t){let s=t[i],r=[];for(let o=0,c=s.bones.length;o<c;o++){let h=new U;s.bones[o]&&s.rawBones[o]&&h.copy(s.rawBones[o].transformLink).invert(),r.push(h)}ft.get(parseInt(s.ID)).parents.forEach(function(o){if(e.has(o.ID)){let c=o.ID;ft.get(c).parents.forEach(function(l){if(n.has(l.ID)){let d=n.get(l.ID);d.updateMatrixWorld(!0),d.bind(new Ye(s.bones,r),d.matrixWorld)}})}})}}parsePoseNodes(){let t={};if("Pose"in k.Objects){let e=k.Objects.Pose;for(let n in e)if(e[n].attrType==="BindPose"&&e[n].NbPoseNodes>0){let i=e[n].PoseNode;Array.isArray(i)?i.forEach(function(s){t[s.Node]=new U().fromArray(s.Matrix.a)}):t[i.Node]=new U().fromArray(i.Matrix.a)}}return t}addGlobalSceneSettings(){if("GlobalSettings"in k){if("AmbientColor"in k.GlobalSettings){let t=k.GlobalSettings.AmbientColor.value,e=t[0],n=t[1],i=t[2];if(e!==0||n!==0||i!==0){let s=new N().setRGB(e,n,i,G);yt.add(new si(s,1))}}"UnitScaleFactor"in k.GlobalSettings&&(yt.userData.unitScaleFactor=k.GlobalSettings.UnitScaleFactor.value)}}},Xr=class{constructor(){this.negativeMaterialIndices=!1}parse(t){let e=new Map;if("Geometry"in k.Objects){let n=k.Objects.Geometry;for(let i in n){let s=ft.get(parseInt(i)),r=this.parseGeometry(s,n[i],t);e.set(parseInt(i),r)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),e}parseGeometry(t,e,n){switch(e.attrType){case"Mesh":return this.parseMeshGeometry(t,e,n);case"NurbsCurve":return this.parseNurbsGeometry(e)}}parseMeshGeometry(t,e,n){let i=n.skeletons,s=[],r=t.parents.map(function(l){return k.Objects.Model[l.ID]});if(r.length===0)return;let a=t.children.reduce(function(l,d){return i[d.ID]!==void 0&&(l=i[d.ID]),l},null);t.children.forEach(function(l){n.morphTargets[l.ID]!==void 0&&s.push(n.morphTargets[l.ID])});let o=r[0],c={};"RotationOrder"in o&&(c.eulerOrder=li(o.RotationOrder.value)),"InheritType"in o&&(c.inheritType=parseInt(o.InheritType.value)),"GeometricTranslation"in o&&(c.translation=o.GeometricTranslation.value),"GeometricRotation"in o&&(c.rotation=o.GeometricRotation.value),"GeometricScaling"in o&&(c.scale=o.GeometricScaling.value);let h=Ro(c);return this.genGeometry(e,a,s,h)}genGeometry(t,e,n,i){let s=new at;t.attrName&&(s.name=t.attrName);let r=this.parseGeoNode(t,e),a=this.genBuffers(r),o=new W(a.vertex,3);if(o.applyMatrix4(i),s.setAttribute("position",o),a.colors.length>0&&s.setAttribute("color",new W(a.colors,3)),e&&(s.setAttribute("skinIndex",new De(a.weightsIndices,4)),s.setAttribute("skinWeight",new W(a.vertexWeights,4)),s.FBX_Deformer=e),a.normal.length>0){let c=new z().getNormalMatrix(i),h=new W(a.normal,3);h.applyNormalMatrix(c),s.setAttribute("normal",h)}if(a.uvs.forEach(function(c,h){let l=h===0?"uv":`uv${h}`;s.setAttribute(l,new W(a.uvs[h],2))}),r.material&&r.material.mappingType!=="AllSame"){let c=a.materialIndex[0],h=0;if(a.materialIndex.forEach(function(l,d){l!==c&&(s.addGroup(h,d-h,c),c=l,h=d)}),s.groups.length>0){let l=s.groups[s.groups.length-1],d=l.start+l.count;d!==a.materialIndex.length&&s.addGroup(d,a.materialIndex.length-d,c)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,t,n,i),s}parseGeoNode(t,e){let n={};if(n.vertexPositions=t.Vertices!==void 0?t.Vertices.a:[],n.vertexIndices=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],t.LayerElementColor&&t.LayerElementColor[0].Colors&&(n.color=this.parseVertexColors(t.LayerElementColor[0])),t.LayerElementMaterial&&(n.material=this.parseMaterialIndices(t.LayerElementMaterial[0])),t.LayerElementNormal&&(n.normal=this.parseNormals(t.LayerElementNormal[0])),t.LayerElementUV){n.uv=[];let i=0;for(;t.LayerElementUV[i];)t.LayerElementUV[i].UV&&n.uv.push(this.parseUVs(t.LayerElementUV[i])),i++}return n.weightTable={},e!==null&&(n.skeleton=e,e.rawBones.forEach(function(i,s){i.indices.forEach(function(r,a){n.weightTable[r]===void 0&&(n.weightTable[r]=[]),n.weightTable[r].push({id:s,weight:i.weights[a]})})})),n}genBuffers(t){let e={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},n=0,i=0,s=!1,r=[],a=[],o=[],c=[],h=[],l=[],d=this;return t.vertexIndices.forEach(function(f,p){let m,_=!1;f<0&&(f=f^-1,_=!0);let y=[],S=[];if(r.push(f*3,f*3+1,f*3+2),t.color){let g=us(p,n,f,t.color);o.push(g[0],g[1],g[2])}if(t.skeleton){if(t.weightTable[f]!==void 0&&t.weightTable[f].forEach(function(g){S.push(g.weight),y.push(g.id)}),S.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let g=[0,0,0,0],x=[0,0,0,0];S.forEach(function(v,M){let b=v,w=y[M];x.forEach(function(A,E,C){if(b>A){C[E]=b,b=A;let R=g[E];g[E]=w,w=R}})}),y=g,S=x}for(;S.length<4;)S.push(0),y.push(0);for(let g=0;g<4;++g)h.push(S[g]),l.push(y[g])}if(t.normal){let g=us(p,n,f,t.normal);a.push(g[0],g[1],g[2])}t.material&&t.material.mappingType!=="AllSame"&&(m=us(p,n,f,t.material)[0],m<0&&(d.negativeMaterialIndices=!0,m=0)),t.uv&&t.uv.forEach(function(g,x){let v=us(p,n,f,g);c[x]===void 0&&(c[x]=[]),c[x].push(v[0]),c[x].push(v[1])}),i++,_&&(d.genFace(e,t,r,m,a,o,c,h,l,i),n++,i=0,r=[],a=[],o=[],c=[],h=[],l=[])}),e}getNormalNewell(t){let e=new T(0,0,0);for(let n=0;n<t.length;n++){let i=t[n],s=t[(n+1)%t.length];e.x+=(i.y-s.y)*(i.z+s.z),e.y+=(i.z-s.z)*(i.x+s.x),e.z+=(i.x-s.x)*(i.y+s.y)}return e.normalize(),e}getNormalTangentAndBitangent(t){let e=this.getNormalNewell(t),i=(Math.abs(e.z)>.5?new T(0,1,0):new T(0,0,1)).cross(e).normalize(),s=e.clone().cross(i).normalize();return{normal:e,tangent:i,bitangent:s}}flattenVertex(t,e,n){return new H(t.dot(e),t.dot(n))}genFace(t,e,n,i,s,r,a,o,c,h){let l;if(h>3){let d=[],f=e.baseVertexPositions||e.vertexPositions;for(let y=0;y<n.length;y+=3)d.push(new T(f[n[y]],f[n[y+1]],f[n[y+2]]));let{tangent:p,bitangent:m}=this.getNormalTangentAndBitangent(d),_=[];for(let y of d)_.push(this.flattenVertex(y,p,m));l=Fe.triangulateShape(_,[])}else l=[[0,1,2]];for(let[d,f,p]of l)t.vertex.push(e.vertexPositions[n[d*3]]),t.vertex.push(e.vertexPositions[n[d*3+1]]),t.vertex.push(e.vertexPositions[n[d*3+2]]),t.vertex.push(e.vertexPositions[n[f*3]]),t.vertex.push(e.vertexPositions[n[f*3+1]]),t.vertex.push(e.vertexPositions[n[f*3+2]]),t.vertex.push(e.vertexPositions[n[p*3]]),t.vertex.push(e.vertexPositions[n[p*3+1]]),t.vertex.push(e.vertexPositions[n[p*3+2]]),e.skeleton&&(t.vertexWeights.push(o[d*4]),t.vertexWeights.push(o[d*4+1]),t.vertexWeights.push(o[d*4+2]),t.vertexWeights.push(o[d*4+3]),t.vertexWeights.push(o[f*4]),t.vertexWeights.push(o[f*4+1]),t.vertexWeights.push(o[f*4+2]),t.vertexWeights.push(o[f*4+3]),t.vertexWeights.push(o[p*4]),t.vertexWeights.push(o[p*4+1]),t.vertexWeights.push(o[p*4+2]),t.vertexWeights.push(o[p*4+3]),t.weightsIndices.push(c[d*4]),t.weightsIndices.push(c[d*4+1]),t.weightsIndices.push(c[d*4+2]),t.weightsIndices.push(c[d*4+3]),t.weightsIndices.push(c[f*4]),t.weightsIndices.push(c[f*4+1]),t.weightsIndices.push(c[f*4+2]),t.weightsIndices.push(c[f*4+3]),t.weightsIndices.push(c[p*4]),t.weightsIndices.push(c[p*4+1]),t.weightsIndices.push(c[p*4+2]),t.weightsIndices.push(c[p*4+3])),e.color&&(t.colors.push(r[d*3]),t.colors.push(r[d*3+1]),t.colors.push(r[d*3+2]),t.colors.push(r[f*3]),t.colors.push(r[f*3+1]),t.colors.push(r[f*3+2]),t.colors.push(r[p*3]),t.colors.push(r[p*3+1]),t.colors.push(r[p*3+2])),e.material&&e.material.mappingType!=="AllSame"&&(t.materialIndex.push(i),t.materialIndex.push(i),t.materialIndex.push(i)),e.normal&&(t.normal.push(s[d*3]),t.normal.push(s[d*3+1]),t.normal.push(s[d*3+2]),t.normal.push(s[f*3]),t.normal.push(s[f*3+1]),t.normal.push(s[f*3+2]),t.normal.push(s[p*3]),t.normal.push(s[p*3+1]),t.normal.push(s[p*3+2])),e.uv&&e.uv.forEach(function(m,_){t.uvs[_]===void 0&&(t.uvs[_]=[]),t.uvs[_].push(a[_][d*2]),t.uvs[_].push(a[_][d*2+1]),t.uvs[_].push(a[_][f*2]),t.uvs[_].push(a[_][f*2+1]),t.uvs[_].push(a[_][p*2]),t.uvs[_].push(a[_][p*2+1])})}addMorphTargets(t,e,n,i){if(n.length===0)return;t.morphTargetsRelative=!0,t.morphAttributes.position=[];let s=i.clone().setPosition(0,0,0),r=this;n.forEach(function(a){a.rawTargets.forEach(function(o){let c=k.Objects.Geometry[o.geoID];c!==void 0&&r.genMorphGeometry(t,e,c,s,o.name)})})}genMorphGeometry(t,e,n,i,s){let r=e.Vertices!==void 0?e.Vertices.a:[],a=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],o=n.Vertices!==void 0?n.Vertices.a:[],c=n.Indexes!==void 0?n.Indexes.a:[],h=t.attributes.position.count*3,l=new Float32Array(h);for(let m=0;m<c.length;m++){let _=c[m]*3;l[_]=o[m*3],l[_+1]=o[m*3+1],l[_+2]=o[m*3+2]}let d={vertexIndices:a,vertexPositions:l,baseVertexPositions:r},f=this.genBuffers(d),p=new W(f.vertex,3);p.name=s||n.attrName,p.applyMatrix4(i),t.morphAttributes.position.push(p)}parseNormals(t){let e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.Normals.a,s=[];return n==="IndexToDirect"&&("NormalIndex"in t?s=t.NormalIndex.a:"NormalsIndex"in t&&(s=t.NormalsIndex.a)),{dataSize:3,buffer:i,indices:s,mappingType:e,referenceType:n}}parseUVs(t){let e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.UV.a,s=[];return n==="IndexToDirect"&&(s=t.UVIndex.a),{dataSize:2,buffer:i,indices:s,mappingType:e,referenceType:n}}parseVertexColors(t){let e=t.MappingInformationType,n=t.ReferenceInformationType,i=t.Colors.a,s=[];n==="IndexToDirect"&&(s=t.ColorIndex.a);for(let r=0,a=new N;r<i.length;r+=4)a.fromArray(i,r),ht.colorSpaceToWorking(a,G),a.toArray(i,r);return{dataSize:4,buffer:i,indices:s,mappingType:e,referenceType:n}}parseMaterialIndices(t){let e=t.MappingInformationType,n=t.ReferenceInformationType;if(e==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};let i=t.Materials.a,s=[];for(let r=0;r<i.length;++r)s.push(r);return{dataSize:1,buffer:i,indices:s,mappingType:e,referenceType:n}}parseNurbsGeometry(t){let e=parseInt(t.Order);if(isNaN(e))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",t.Order,t.id),new at;let n=e-1,i=t.KnotVector.a,s=[],r=t.Points.a;for(let l=0,d=r.length;l<d;l+=4)s.push(new mt().fromArray(r,l));let a,o;if(t.Form==="Closed")s.push(s[0]);else if(t.Form==="Periodic"){a=n,o=i.length-1-a;for(let l=0;l<n;++l)s.push(s[l])}let h=new hs(n,i,s,a,o).getPoints(s.length*12);return new at().setFromPoints(h)}},qr=class{constructor(t){this.trimAnimationClips=t}parse(){let t=[],e=this.parseClips();if(e!==void 0)for(let n in e){let i=e[n],s=this.addClip(i);t.push(s)}return t}parseClips(){if(k.Objects.AnimationCurve===void 0)return;let t=this.parseAnimationCurveNodes();this.parseAnimationCurves(t);let e=this.parseAnimationLayers(t);return this.parseAnimStacks(e)}parseAnimationCurveNodes(){let t=k.Objects.AnimationCurveNode,e=new Map;for(let n in t){let i=t[n];if(i.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:i.id,attr:i.attrName,curves:{}};e.set(s.id,s)}}return e}parseAnimationCurves(t){let e=k.Objects.AnimationCurve;for(let n in e){let i={id:e[n].id,times:e[n].KeyTime.a.map(kr),values:e[n].KeyValueFloat.a},s=ft.get(i.id);if(s!==void 0){let r=s.parents[0].ID,a=s.parents[0].relationship;a.match(/X/)?t.get(r).curves.x=i:a.match(/Y/)?t.get(r).curves.y=i:a.match(/Z/)?t.get(r).curves.z=i:a.match(/DeformPercent/)&&t.has(r)&&(t.get(r).curves.morph=i)}}}parseAnimationLayers(t){let e=k.Objects.AnimationLayer,n=new Map;for(let i in e){let s=[],r=ft.get(parseInt(i));r!==void 0&&(r.children.forEach(function(o,c){if(t.has(o.ID)){let h=t.get(o.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(s[c]===void 0){let l=ft.get(o.ID).parents.filter(function(f){return f.relationship!==void 0});if(l.length===0)return;let d=l[0].ID;if(d!==void 0){let f=k.Objects.Model[d.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",o);return}let p={modelName:f.attrName?Q.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};yt.traverse(function(m){m.ID===f.id&&(p.transform=m.matrix,m.userData.transformData&&(p.eulerOrder=m.userData.transformData.eulerOrder,m.userData.transformData.rotation&&(p.initialRotation=m.userData.transformData.rotation)))}),p.transform||(p.transform=new U),"PreRotation"in f&&(p.preRotation=f.PreRotation.value),"PostRotation"in f&&(p.postRotation=f.PostRotation.value),s[c]=p}}s[c]&&(s[c][h.attr]=h)}else if(h.curves.morph!==void 0){if(s[c]===void 0){let l=ft.get(o.ID).parents.filter(function(S){return S.relationship!==void 0});if(l.length===0)return;let d=l[0].ID,f=ft.get(d).parents[0].ID,p=ft.get(f).parents[0].ID,m=ft.get(p).parents[0].ID,_=k.Objects.Model[m],y={modelName:_.attrName?Q.sanitizeNodeName(_.attrName):"",morphName:k.Objects.Deformer[d].attrName};s[c]=y}s[c][h.attr]=h}}}),n.set(parseInt(i),s))}return n}parseAnimStacks(t){let e=k.Objects.AnimationStack,n={};for(let i in e){let s=ft.get(parseInt(i)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let r=t.get(s[0].ID),a=e[i];n[i]={name:a.attrName,layer:r,localStart:a.LocalStart!==void 0?kr(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?kr(Number(a.LocalStop.value)):0}}return n}addClip(t){let e=[],n=this;return t.layer.forEach(function(i){e=e.concat(n.generateTracks(i))}),this.trimAnimationClips===!0&&t.localStop>t.localStart&&(e=this.trimTracks(e,t.localStart,t.localStop)),new Oe(t.name,-1,e)}trimTracks(t,e,n){let i=Math.fround(e),s=Math.fround(n),r=[];for(let a=0;a<t.length;a++){let o=t[a],c=o.getValueSize(),h=[],l=[];for(let d=0;d<o.times.length;d++){let f=o.times[d];if(!(f<i||f>s)){h.push(f-i);for(let p=0;p<c;p++)l.push(o.values[d*c+p])}}h.length!==0&&(o.times=new Float32Array(h),o.values=new Float32Array(l),r.push(o))}return r}generateTracks(t){let e=[],n=new T,i=new T;if(t.transform&&t.transform.decompose(n,new ot,i),n=n.toArray(),i=i.toArray(),t.T!==void 0&&Object.keys(t.T.curves).length>0){let s=this.generateVectorTrack(t.modelName,t.T.curves,n,"position");s!==void 0&&e.push(s)}if(t.R!==void 0&&Object.keys(t.R.curves).length>0){let s=this.generateRotationTrack(t.modelName,t.R.curves,t.preRotation,t.postRotation,t.eulerOrder,t.initialRotation);s!==void 0&&e.push(s)}if(t.S!==void 0&&Object.keys(t.S.curves).length>0){let s=this.generateVectorTrack(t.modelName,t.S.curves,i,"scale");s!==void 0&&e.push(s)}if(t.DeformPercent!==void 0){let s=this.generateMorphTrack(t);s!==void 0&&e.push(s)}return e}generateVectorTrack(t,e,n,i){let s=this.getTimesForAllAxes(e),r=this.getKeyframeTrackValues(s,e,n);return new Lt(t+"."+i,s,r)}generateRotationTrack(t,e,n,i,s,r){let a,o;if(e.x!==void 0||e.y!==void 0||e.z!==void 0){let f=this.getTimesForAllAxes(e);if(f.length>0){let p=r||[0,0,0],m=this.synchronizeCurve(e.x,f,p[0]),_=this.synchronizeCurve(e.y,f,p[1]),y=this.synchronizeCurve(e.z,f,p[2]),S=this.interpolateRotations(m,_,y,s);a=S[0],o=S[1]}}let c=li(0);n!==void 0&&(n=n.map(At.degToRad),n.push(c),n=new ut().fromArray(n),n=new ot().setFromEuler(n)),i!==void 0&&(i=i.map(At.degToRad),i.push(c),i=new ut().fromArray(i),i=new ot().setFromEuler(i).invert());let h=new ot,l=new ut,d=[];if(!(!o||!a)){for(let f=0;f<o.length;f+=3)l.set(o[f],o[f+1],o[f+2],s),h.setFromEuler(l),n!==void 0&&h.premultiply(n),i!==void 0&&h.multiply(i),f>2&&new ot().fromArray(d,(f-3)/3*4).dot(h)<0&&h.set(-h.x,-h.y,-h.z,-h.w),h.toArray(d,f/3*4);return new Ot(t+".quaternion",a,d)}}generateMorphTrack(t){let e=t.DeformPercent.curves.morph,n=e.values.map(function(s){return s/100}),i=yt.getObjectByName(t.modelName).morphTargetDictionary[t.morphName];return new Ne(t.modelName+".morphTargetInfluences["+i+"]",e.times,n)}getTimesForAllAxes(t){let e=[];if(t.x!==void 0&&(e=e.concat(t.x.times)),t.y!==void 0&&(e=e.concat(t.y.times)),t.z!==void 0&&(e=e.concat(t.z.times)),e=e.sort(function(n,i){return n-i}),e.length>1){let n=1,i=e[0];for(let s=1;s<e.length;s++){let r=e[s];r!==i&&(e[n]=r,i=r,n++)}e=e.slice(0,n)}return e}getKeyframeTrackValues(t,e,n){let i=n,s=[],r=-1,a=-1,o=-1;return t.forEach(function(c){if(e.x&&(r=e.x.times.indexOf(c)),e.y&&(a=e.y.times.indexOf(c)),e.z&&(o=e.z.times.indexOf(c)),r!==-1){let h=e.x.values[r];s.push(h),i[0]=h}else s.push(i[0]);if(a!==-1){let h=e.y.values[a];s.push(h),i[1]=h}else s.push(i[1]);if(o!==-1){let h=e.z.values[o];s.push(h),i[2]=h}else s.push(i[2])}),s}synchronizeCurve(t,e,n){if(t===void 0)return{times:e,values:e.map(()=>n)};if(t.times.length===e.length)return t;let i=[];for(let s=0;s<e.length;s++)i.push(this.sampleCurveValue(t,e[s],n));return{times:e,values:i}}sampleCurveValue(t,e,n){let i=t.times,s=t.values;if(e<=i[0])return s[0];if(e>=i[i.length-1])return s[s.length-1];for(let r=0;r<i.length-1;r++)if(e>=i[r]&&e<=i[r+1]){if(i[r]===e)return s[r];let a=(e-i[r])/(i[r+1]-i[r]);return s[r]*(1-a)+s[r+1]*a}return n}interpolateRotations(t,e,n,i){let s=[],r=[];s.push(t.times[0]),r.push(At.degToRad(t.values[0])),r.push(At.degToRad(e.values[0])),r.push(At.degToRad(n.values[0]));for(let a=1;a<t.values.length;a++){let o=[t.values[a-1],e.values[a-1],n.values[a-1]];if(isNaN(o[0])||isNaN(o[1])||isNaN(o[2]))continue;let c=o.map(At.degToRad),h=[t.values[a],e.values[a],n.values[a]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;let l=h.map(At.degToRad),d=[h[0]-o[0],h[1]-o[1],h[2]-o[2]],f=[Math.abs(d[0]),Math.abs(d[1]),Math.abs(d[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let m=Math.max(...f)/180,_=new ut(...c,i),y=new ut(...l,i),S=new ot().setFromEuler(_),g=new ot().setFromEuler(y);S.dot(g)<0&&g.set(-g.x,-g.y,-g.z,-g.w);let x=t.times[a-1],v=t.times[a]-x,M=new ot,b=new ut;for(let w=0;w<1;w+=1/m)M.copy(S.clone().slerp(g.clone(),w)),s.push(x+w*v),b.setFromQuaternion(M,i),r.push(b.x),r.push(b.y),r.push(b.z)}else s.push(t.times[a]),r.push(At.degToRad(t.values[a])),r.push(At.degToRad(e.values[a])),r.push(At.degToRad(n.values[a]))}return[s,r]}},Yr=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(t){this.nodeStack.push(t),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(t,e){this.currentProp=t,this.currentPropName=e}parse(t){this.currentIndent=0,this.allNodes=new ds,this.nodeStack=[],this.currentProp=[],this.currentPropName="";let e=this,n=t.split(/[\r\n]+/);return n.forEach(function(i,s){let r=i.match(/^[\s\t]*;/),a=i.match(/^[\s\t]*$/);if(r||a)return;let o=i.match("^\\t{"+e.currentIndent+"}(\\w+):(.*){",""),c=i.match("^\\t{"+e.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=i.match("^\\t{"+(e.currentIndent-1)+"}}");o?e.parseNodeBegin(i,o):c?e.parseNodeProperty(i,c,n[++s]):h?e.popStack():i.match(/^[^\s\t}]/)&&e.parseNodePropertyContinued(i)}),this.allNodes}parseNodeBegin(t,e){let n=e[1].trim().replace(/^"/,"").replace(/"$/,""),i=e[2].split(",").map(function(o){return o.trim().replace(/^"/,"").replace(/"$/,"")}),s={name:n},r=this.parseNodeAttr(i),a=this.getCurrentNode();this.currentIndent===0?this.allNodes.add(n,s):n in a?(n==="PoseNode"?a.PoseNode.push(s):a[n].id!==void 0&&(a[n]={},a[n][a[n].id]=a[n]),r.id!==""&&(a[n][r.id]=s)):typeof r.id=="number"?(a[n]={},a[n][r.id]=s):n!=="Properties70"&&(n==="PoseNode"?a[n]=[s]:a[n]=s),typeof r.id=="number"&&(s.id=r.id),r.name!==""&&(s.attrName=r.name),r.type!==""&&(s.attrType=r.type),this.pushStack(s)}parseNodeAttr(t){let e=t[0];t[0]!==""&&(e=parseInt(t[0]),isNaN(e)&&(e=t[0]));let n="",i="";return t.length>1&&(n=t[1].replace(/^(\w+)::/,""),i=t[2]),{id:e,name:n,type:i}}parseNodeProperty(t,e,n){let i=e[1].replace(/^"/,"").replace(/"$/,"").trim(),s=e[2].replace(/^"/,"").replace(/"$/,"").trim();i==="Content"&&s===","&&(s=n.replace(/"/g,"").replace(/,$/,"").trim());let r=this.getCurrentNode();if(r.name==="Properties70"){this.parseNodeSpecialProperty(t,i,s);return}if(i==="C"){let o=s.split(",").slice(1),c=parseInt(o[0]),h=parseInt(o[1]),l=s.split(",").slice(3);l=l.map(function(d){return d.trim().replace(/^"/,"")}),i="connections",s=[c,h],df(s,l),r[i]===void 0&&(r[i]=[])}i==="Node"&&(r.id=s),i in r&&Array.isArray(r[i])?r[i].push(s):i!=="a"?r[i]=s:r.a=s,this.setCurrentProp(r,i),i==="a"&&s.slice(-1)!==","&&(r.a=Gr(s))}parseNodePropertyContinued(t){let e=this.getCurrentNode();e.a+=t,t.slice(-1)!==","&&(e.a=Gr(e.a))}parseNodeSpecialProperty(t,e,n){let i=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=i[0],r=i[1],a=i[2],o=i[3],c=i[4];switch(r){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":c=parseFloat(c);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":c=Gr(c);break}this.getPrevNode()[s]={type:r,type2:a,flag:o,value:c},this.setCurrentProp(this.getPrevNode(),s)}},Zr=class{parse(t){let e=new fs(t);e.skip(23);let n=e.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);let i=new ds;for(;!this.endOfContent(e);){let s=this.parseNode(e,n);s!==null&&i.add(s.name,s)}return i}endOfContent(t){return t.size()%16===0?(t.getOffset()+160+16&-16)>=t.size():t.getOffset()+160+16>=t.size()}parseNode(t,e){let n={},i=e>=7500?t.getUint64():t.getUint32(),s=e>=7500?t.getUint64():t.getUint32();e>=7500?t.getUint64():t.getUint32();let r=t.getUint8(),a=t.getString(r);if(i===0)return null;let o=[];for(let d=0;d<s;d++)o.push(this.parseProperty(t));let c=o.length>0?o[0]:"",h=o.length>1?o[1]:"",l=o.length>2?o[2]:"";for(n.singleProperty=s===1&&t.getOffset()===i;i>t.getOffset();){let d=this.parseNode(t,e);d!==null&&this.parseSubNode(a,n,d)}return n.propertyList=o,typeof c=="number"&&(n.id=c),h!==""&&(n.attrName=h),l!==""&&(n.attrType=l),a!==""&&(n.name=a),n}parseSubNode(t,e,n){if(n.singleProperty===!0){let i=n.propertyList[0];Array.isArray(i)?(e[n.name]=n,n.a=i):e[n.name]=i}else if(t==="Connections"&&n.name==="C"){let i=[];n.propertyList.forEach(function(s,r){r!==0&&i.push(s)}),e.connections===void 0&&(e.connections=[]),e.connections.push(i)}else if(n.name==="Properties70")Object.keys(n).forEach(function(s){e[s]=n[s]});else if(t==="Properties70"&&n.name==="P"){let i=n.propertyList[0],s=n.propertyList[1],r=n.propertyList[2],a=n.propertyList[3],o;i.indexOf("Lcl ")===0&&(i=i.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?o=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:o=n.propertyList[4],e[i]={type:s,type2:r,flag:a,value:o}}else e[n.name]===void 0?typeof n.id=="number"?(e[n.name]={},e[n.name][n.id]=n):e[n.name]=n:n.name==="PoseNode"?(Array.isArray(e[n.name])||(e[n.name]=[e[n.name]]),e[n.name].push(n)):e[n.name][n.id]===void 0&&(e[n.name][n.id]=n)}parseProperty(t){let e=t.getString(1),n;switch(e){case"C":return t.getBoolean();case"D":return t.getFloat64();case"F":return t.getFloat32();case"I":return t.getInt32();case"L":return t.getInt64();case"R":return n=t.getUint32(),t.getArrayBuffer(n);case"S":return n=t.getUint32(),t.getString(n);case"Y":return t.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let i=t.getUint32(),s=t.getUint32(),r=t.getUint32();if(s===0)switch(e){case"b":case"c":return t.getBooleanArray(i);case"d":return t.getFloat64Array(i);case"f":return t.getFloat32Array(i);case"i":return t.getInt32Array(i);case"l":return t.getInt64Array(i)}let a=So(new Uint8Array(t.getArrayBuffer(r))),o=new fs(a.buffer);switch(e){case"b":case"c":return o.getBooleanArray(i);case"d":return o.getFloat64Array(i);case"f":return o.getFloat32Array(i);case"i":return o.getInt32Array(i);case"l":return o.getInt64Array(i)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+e)}}},fs=class{constructor(t,e){this.dv=new DataView(t),this.offset=0,this.littleEndian=e!==void 0?e:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(t){this.offset+=t}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(t){let e=[];for(let n=0;n<t;n++)e.push(this.getBoolean());return e}getUint8(){let t=this.dv.getUint8(this.offset);return this.offset+=1,t}getInt16(){let t=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,t}getInt32(){let t=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,t}getInt32Array(t){let e=[];for(let n=0;n<t;n++)e.push(this.getInt32());return e}getUint32(){let t=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,t}getInt64(){let t,e;return this.littleEndian?(t=this.getUint32(),e=this.getUint32()):(e=this.getUint32(),t=this.getUint32()),e&2147483648?(e=~e&4294967295,t=~t&4294967295,t===4294967295&&(e=e+1&4294967295),t=t+1&4294967295,-(e*4294967296+t)):e*4294967296+t}getInt64Array(t){let e=[];for(let n=0;n<t;n++)e.push(this.getInt64());return e}getUint64(){let t,e;return this.littleEndian?(t=this.getUint32(),e=this.getUint32()):(e=this.getUint32(),t=this.getUint32()),e*4294967296+t}getFloat32(){let t=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,t}getFloat32Array(t){let e=[];for(let n=0;n<t;n++)e.push(this.getFloat32());return e}getFloat64(){let t=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,t}getFloat64Array(t){let e=[];for(let n=0;n<t;n++)e.push(this.getFloat64());return e}getArrayBuffer(t){let e=this.dv.buffer.slice(this.offset,this.offset+t);return this.offset+=t,e}getString(t){let e=this.offset,n=new Uint8Array(this.dv.buffer,e,t);this.skip(t);let i=n.indexOf(0);return i>=0&&(n=new Uint8Array(this.dv.buffer,e,i)),this._textDecoder.decode(n)}},ds=class{add(t,e){this[t]=e}};function hf(u){let t="Kaydara FBX Binary  \0";return u.byteLength>=t.length&&t===Po(u,0,t.length)}function uf(u){let t=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],e=0;function n(i){let s=u[i-1];return u=u.slice(e+i),e++,s}for(let i=0;i<t.length;++i)if(n(1)===t[i])return!1;return!0}function Co(u){let t=/FBXVersion: (\d+)/,e=u.match(t);if(e)return parseInt(e[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function kr(u){return u/46186158e3}var ff=[];function us(u,t,e,n){let i;switch(n.mappingType){case"ByPolygonVertex":i=u;break;case"ByPolygon":i=t;break;case"ByVertice":i=e;break;case"AllSame":i=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(i=n.indices[i]);let s=i*n.dataSize,r=s+n.dataSize;return pf(ff,n.buffer,s,r)}var Vr=new ut,Cn=new T;function Ro(u){let t=new U,e=new U,n=new U,i=new U,s=new U,r=new U,a=new U,o=new U,c=new U,h=new U,l=new U,d=new U,f=u.inheritType?u.inheritType:0;u.translation&&t.setPosition(Cn.fromArray(u.translation));let p=li(0);if(u.preRotation){let C=u.preRotation.map(At.degToRad);C.push(p),e.makeRotationFromEuler(Vr.fromArray(C))}if(u.rotation){let C=u.rotation.map(At.degToRad);C.push(u.eulerOrder||p),n.makeRotationFromEuler(Vr.fromArray(C))}if(u.postRotation){let C=u.postRotation.map(At.degToRad);C.push(p),i.makeRotationFromEuler(Vr.fromArray(C)),i.invert()}u.scale&&s.scale(Cn.fromArray(u.scale)),u.scalingOffset&&a.setPosition(Cn.fromArray(u.scalingOffset)),u.scalingPivot&&r.setPosition(Cn.fromArray(u.scalingPivot)),u.rotationOffset&&o.setPosition(Cn.fromArray(u.rotationOffset)),u.rotationPivot&&c.setPosition(Cn.fromArray(u.rotationPivot)),u.parentMatrixWorld&&(l.copy(u.parentMatrix),h.copy(u.parentMatrixWorld));let m=e.clone().multiply(n).multiply(i),_=new U;_.extractRotation(h);let y=new U;y.copyPosition(h);let S=y.clone().invert().multiply(h),g=_.clone().invert().multiply(S),x=s,v=new U;if(f===0)v.copy(_).multiply(m).multiply(g).multiply(x);else if(f===1)v.copy(_).multiply(g).multiply(m).multiply(x);else{let R=new U().scale(new T().setFromMatrixScale(l)).clone().invert(),P=g.clone().multiply(R);v.copy(_).multiply(m).multiply(P).multiply(x)}let M=c.clone().invert(),b=r.clone().invert(),w=t.clone().multiply(o).multiply(c).multiply(e).multiply(n).multiply(i).multiply(M).multiply(a).multiply(r).multiply(s).multiply(b),A=new U().copyPosition(w),E=h.clone().multiply(A);return d.copyPosition(E),w=d.clone().multiply(v),w.premultiply(h.invert()),w}function li(u){u=u||0;let t=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return u===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),t[0]):t[u]}function Gr(u){return u.split(",").map(function(e){return parseFloat(e)})}function Po(u,t,e){return t===void 0&&(t=0),e===void 0&&(e=u.byteLength),new TextDecoder().decode(new Uint8Array(u,t,e))}function df(u,t){for(let e=0,n=u.length,i=t.length;e<i;e++,n++)u[n]=t[e]}function pf(u,t,e,n){for(let i=e,s=0;i<n;i++,s++)u[s]=t[i];return u}export{ut as Euler,Hr as FBXLoader,U as Matrix4,Ar as OBJLoader,Er as PLYLoader,ot as Quaternion,Tr as STLLoader,zr as USDLoader,T as Vector3};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
