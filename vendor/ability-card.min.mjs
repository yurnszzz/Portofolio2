var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=1021,C=1022,w=1023,T=1024,E=1025,D=1026,ee=1027,O=1028,k=1029,A=1030,te=1031,j=1033,M=33776,N=33777,ne=33778,re=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,P=37815,ve=37816,ye=37817,be=37818,F=37819,xe=37820,I=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,De=36285,Oe=36286,ke=2300,Ae=2301,je=2302,Me=2400,Ne=2401,Pe=2402,Fe=2500,Ie=3200,Le=3201,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=7681,We=35044,Ge=2e3,Ke=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},qe=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Je=1234567,Ye=Math.PI/180,Xe=180/Math.PI;function Ze(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(qe[e&255]+qe[e>>8&255]+qe[e>>16&255]+qe[e>>24&255]+`-`+qe[t&255]+qe[t>>8&255]+`-`+qe[t>>16&15|64]+qe[t>>24&255]+`-`+qe[n&63|128]+qe[n>>8&255]+`-`+qe[n>>16&255]+qe[n>>24&255]+qe[r&255]+qe[r>>8&255]+qe[r>>16&255]+qe[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function Qe(e,t){return(e%t+t)%t}function $e(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function et(e,t,n){return e===t?0:(n-e)/(t-e)}function tt(e,t,n){return(1-n)*e+n*t}function nt(e,t,n,r){return tt(e,t,1-Math.exp(-n*r))}function rt(e,t=1){return t-Math.abs(Qe(e,t*2)-t)}function it(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function at(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ot(e,t){return e+Math.floor(Math.random()*(t-e+1))}function st(e,t){return e+Math.random()*(t-e)}function ct(e){return e*(.5-Math.random())}function lt(e){e!==void 0&&(Je=e);let t=Je+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ut(e){return e*Ye}function dt(e){return e*Xe}function ft(e){return(e&e-1)==0&&e!==0}function pt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function mt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ht(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function gt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function _t(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var vt={DEG2RAD:Ye,RAD2DEG:Xe,generateUUID:Ze,clamp:L,euclideanModulo:Qe,mapLinear:$e,inverseLerp:et,lerp:tt,damp:nt,pingpong:rt,smoothstep:it,smootherstep:at,randInt:ot,randFloat:st,randFloatSpread:ct,seededRandom:lt,degToRad:ut,radToDeg:dt,isPowerOfTwo:ft,ceilPowerOfTwo:pt,floorPowerOfTwo:mt,setQuaternionFromProperEuler:ht,normalize:_t,denormalize:gt},R=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(yt.makeScale(e,t)),this}rotate(e){return this.premultiply(yt.makeRotation(-e)),this}translate(e,t){return this.premultiply(yt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yt=new z;function bt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(e){e in Ct||(Ct[e]=!0,console.warn(e))}function Tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function Et(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Dt(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ot=new z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kt=new z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function At(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Mt(e.r),e.g=Mt(e.g),e.b=Mt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Nt(e.r),e.g=Nt(e.g),e.b=Nt(e.b)),e)},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Ot,fromXYZ:kt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Ot,fromXYZ:kt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var jt=At();function Mt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Nt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Pt,Ft=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pt===void 0&&(Pt=xt(`canvas`)),Pt.width=e.width,Pt.height=e.height;let n=Pt.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pt}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Mt(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Mt(t[e]/255)*255):t[e]=Mt(t[e]);return{data:t,width:e.width,height:e.height}}else return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},It=0,Lt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:It++}),this.uuid=Ze(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Rt(r[t].image)):e.push(Rt(r[t]))}else e=Rt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ft.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var zt=0,Bt=class e extends Ke{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=w,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zt++}),this.uuid=Ze(),this.name=``,this.source=new Lt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null,Bt.DEFAULT_MAPPING=300,Bt.DEFAULT_ANISOTROPY=1;var B=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vt=class extends Ke{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new B(0,0,e,t),this.scissorTest=!1,this.viewport=new B(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new Bt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new Lt(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ht=class extends Vt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ut=class extends Bt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wt=class extends Bt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0){e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kt.copy(this).projectOnVector(e),this.sub(Kt)}reflect(e){return this.sub(Kt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kt=new V,qt=new Gt,Jt=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Xt):Xt.fromBufferAttribute(r,t),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Zt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Zt.copy(e.boundingBox)),Zt.applyMatrix4(e.matrixWorld),this.union(Zt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(an),on.subVectors(this.max,an),Qt.subVectors(e.a,an),$t.subVectors(e.b,an),en.subVectors(e.c,an),tn.subVectors($t,Qt),nn.subVectors(en,$t),rn.subVectors(Qt,en);let t=[0,-tn.z,tn.y,0,-nn.z,nn.y,0,-rn.z,rn.y,tn.z,0,-tn.x,nn.z,0,-nn.x,rn.z,0,-rn.x,-tn.y,tn.x,0,-nn.y,nn.x,0,-rn.y,rn.x,0];return!ln(t,Qt,$t,en,on)||(t=[1,0,0,0,1,0,0,0,1],!ln(t,Qt,$t,en,on))?!1:(sn.crossVectors(tn,nn),t=[sn.x,sn.y,sn.z],ln(t,Qt,$t,en,on))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yt=[new V,new V,new V,new V,new V,new V,new V,new V],Xt=new V,Zt=new Jt,Qt=new V,$t=new V,en=new V,tn=new V,nn=new V,rn=new V,an=new V,on=new V,sn=new V,cn=new V;function ln(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cn.fromArray(e,a);let o=i.x*Math.abs(cn.x)+i.y*Math.abs(cn.y)+i.z*Math.abs(cn.z),s=t.dot(cn),c=n.dot(cn),l=r.dot(cn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var un=new Jt,dn=new V,fn=new V,pn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?un.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dn.subVectors(e,this.center);let t=dn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(dn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dn.copy(e.center).add(fn)),this.expandByPoint(dn.copy(e.center).sub(fn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mn=new V,hn=new V,gn=new V,_n=new V,vn=new V,yn=new V,bn=new V,xn=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hn.copy(e).add(t).multiplyScalar(.5),gn.copy(t).sub(e).normalize(),_n.copy(this.origin).sub(hn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gn),o=_n.dot(this.direction),s=-_n.dot(gn),c=_n.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hn).addScaledVector(gn,d),f}intersectSphere(e,t){mn.subVectors(e.center,this.origin);let n=mn.dot(this.direction),r=mn.dot(mn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,n,r,i){vn.subVectors(t,e),yn.subVectors(n,e),bn.crossVectors(vn,yn);let a=this.direction.dot(bn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_n.subVectors(this.origin,e);let s=o*this.direction.dot(yn.crossVectors(_n,yn));if(s<0)return null;let c=o*this.direction.dot(vn.cross(_n));if(c<0||s+c>a)return null;let l=-o*_n.dot(bn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},H=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Sn.setFromMatrixColumn(e,0).length(),i=1/Sn.setFromMatrixColumn(e,1).length(),a=1/Sn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wn,e,Tn)}lookAt(e,t,n){let r=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),En.crossVectors(n,On),En.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),En.crossVectors(n,On)),En.normalize(),Dn.crossVectors(On,En),r[0]=En.x,r[4]=Dn.x,r[8]=On.x,r[1]=En.y,r[5]=Dn.y,r[9]=On.y,r[2]=En.z,r[6]=Dn.z,r[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*ee+s*te+c*ne,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*ee+d*te+f*ne,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*ee+h*te+g*ne,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*ee+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=Sn.set(r[0],r[1],r[2]).length(),a=Sn.set(r[4],r[5],r[6]).length(),o=Sn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Cn.copy(this);let s=1/i,c=1/a,l=1/o;return Cn.elements[0]*=s,Cn.elements[1]*=s,Cn.elements[2]*=s,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=l,Cn.elements[9]*=l,Cn.elements[10]*=l,t.setFromRotationMatrix(Cn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Ge){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sn=new V,Cn=new H,wn=new V(0,0,0),Tn=new V(1,1,1),En=new V,Dn=new V,On=new V,kn=new H,An=new Gt,jn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return An.setFromEuler(this),this.setFromQuaternion(An,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER=`XYZ`;var Mn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Nn=0,Pn=new V,Fn=new Gt,In=new H,Ln=new V,Rn=new V,zn=new V,Bn=new Gt,Vn=new V(1,0,0),Hn=new V(0,1,0),Un=new V(0,0,1),Wn={type:`added`},Gn={type:`removed`},Kn={type:`childadded`,child:null},qn={type:`childremoved`,child:null},Jn=class e extends Ke{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nn++}),this.uuid=Ze(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new jn,r=new Gt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new z}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.multiply(Fn),this}rotateOnWorldAxis(e,t){return Fn.setFromAxisAngle(e,t),this.quaternion.premultiply(Fn),this}rotateX(e){return this.rotateOnAxis(Vn,e)}rotateY(e){return this.rotateOnAxis(Hn,e)}rotateZ(e){return this.rotateOnAxis(Un,e)}translateOnAxis(e,t){return Pn.copy(e).applyQuaternion(this.quaternion),this.position.add(Pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vn,e)}translateY(e){return this.translateOnAxis(Hn,e)}translateZ(e){return this.translateOnAxis(Un,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ln.copy(e):Ln.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Rn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Rn,Ln,this.up):In.lookAt(Ln,Rn,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Fn.setFromRotationMatrix(In),this.quaternion.premultiply(Fn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wn),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gn),qn.child=e,this.dispatchEvent(qn),qn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wn),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,e,zn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rn,Bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Jn.DEFAULT_UP=new V(0,1,0),Jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new V,Xn=new V,Zn=new V,Qn=new V,$n=new V,er=new V,tr=new V,nr=new V,rr=new V,ir=new V,ar=new B,or=new B,sr=new B,cr=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Yn.subVectors(e,t),r.cross(Yn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Yn.subVectors(r,t),Xn.subVectors(n,t),Zn.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Xn),s=Yn.dot(Zn),c=Xn.dot(Xn),l=Xn.dot(Zn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qn)!==null&&Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Qn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Qn.x),s.addScaledVector(a,Qn.y),s.addScaledVector(o,Qn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ar.setScalar(0),or.setScalar(0),sr.setScalar(0),ar.fromBufferAttribute(e,t),or.fromBufferAttribute(e,n),sr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ar,i.x),a.addScaledVector(or,i.y),a.addScaledVector(sr,i.z),a}static isFrontFacing(e,t,n,r){return Yn.subVectors(n,t),Xn.subVectors(e,t),Yn.cross(Xn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Yn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;$n.subVectors(r,n),er.subVectors(i,n),nr.subVectors(e,n);let s=$n.dot(nr),c=er.dot(nr);if(s<=0&&c<=0)return t.copy(n);rr.subVectors(e,r);let l=$n.dot(rr),u=er.dot(rr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector($n,a);ir.subVectors(e,i);let f=$n.dot(ir),p=er.dot(ir);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(er,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return tr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(tr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector($n,a).addScaledVector(er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},dr={h:0,s:0,l:0};function fr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=jt.workingColorSpace){if(e=Qe(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fr(i,r,e+1/3),this.g=fr(i,r,e),this.b=fr(i,r,e-1/3)}return jt.toWorkingColorSpace(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=lr[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mt(e.r),this.g=Mt(e.g),this.b=Mt(e.b),this}copyLinearToSRGB(e){return this.r=Nt(e.r),this.g=Nt(e.g),this.b=Nt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return jt.fromWorkingColorSpace(pr.copy(this),e),Math.round(L(pr.r*255,0,255))*65536+Math.round(L(pr.g*255,0,255))*256+Math.round(L(pr.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.fromWorkingColorSpace(pr.copy(this),t);let n=pr.r,r=pr.g,i=pr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=jt.workingColorSpace){return jt.fromWorkingColorSpace(pr.copy(this),t),e.r=pr.r,e.g=pr.g,e.b=pr.b,e}getStyle(e=Re){jt.fromWorkingColorSpace(pr.copy(this),e);let t=pr.r,n=pr.g,r=pr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(dr);let n=tt(ur.h,dr.h,t),r=tt(ur.s,dr.s,t),i=tt(ur.l,dr.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pr=new U;U.NAMES=lr;var mr=0,hr=class extends Ke{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=Ze(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},gr=class extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_r=vr();function vr(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=1199570944,o[32]=2147483648;for(let e=33;e<63;++e)o[e]=2147483648+(e-32<<23);o[63]=3347054592;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function yr(e){Math.abs(e)>65504&&console.warn(`THREE.DataUtils.toHalfFloat(): Value out of range.`),e=L(e,-65504,65504),_r.floatView[0]=e;let t=_r.uint32View[0],n=t>>23&511;return _r.baseTable[n]+((t&8388607)>>_r.shiftTable[n])}function br(e){let t=e>>10;return _r.uint32View[0]=_r.mantissaTable[_r.offsetTable[t]+(e&1023)]+_r.exponentTable[t],_r.floatView[0]}var xr={toHalfFloat:yr,fromHalfFloat:br},Sr=new V,Cr=new R,wr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix4(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyNormalMatrix(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.transformDirection(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gt(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gt(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gt(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},Tr=class extends wr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Er=class extends wr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends wr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dr=0,Or=new H,kr=new Jn,Ar=new V,jr=new Jt,Mr=new Jt,Nr=new V,Pr=class e extends Ke{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=Ze(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bt(e)?Er:Tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Or.makeRotationFromQuaternion(e),this.applyMatrix4(Or),this}rotateX(e){return Or.makeRotationX(e),this.applyMatrix4(Or),this}rotateY(e){return Or.makeRotationY(e),this.applyMatrix4(Or),this}rotateZ(e){return Or.makeRotationZ(e),this.applyMatrix4(Or),this}translate(e,t,n){return Or.makeTranslation(e,t,n),this.applyMatrix4(Or),this}scale(e,t,n){return Or.makeScale(e,t,n),this.applyMatrix4(Or),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,jr.min),this.boundingBox.expandByPoint(Nr),Nr.addVectors(this.boundingBox.max,jr.max),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(jr.min),this.boundingBox.expandByPoint(jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(jr.min,Mr.min),jr.expandByPoint(Nr),Nr.addVectors(jr.max,Mr.max),jr.expandByPoint(Nr)):(jr.expandByPoint(Mr.min),jr.expandByPoint(Mr.max))}jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nr.fromBufferAttribute(a,t),o&&(Ar.fromBufferAttribute(e,t),Nr.add(Ar)),r=Math.max(r,n.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new wr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let c=new V,l=new V,u=new V,d=new R,f=new R,p=new R,m=new V,h=new V;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new V,y=new V,b=new V,x=new V;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new wr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Fr=new H,Ir=new xn,Lr=new pn,Rr=new V,zr=new V,Br=new V,Vr=new V,Hr=new V,Ur=new V,Wr=new V,Gr=new V,G=class extends Jn{constructor(e=new Pr,t=new gr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ur.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Hr.fromBufferAttribute(s,e),a?Ur.addScaledVector(Hr,r):Ur.addScaledVector(Hr.sub(t),r))}t.add(Ur)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Ir.copy(e.ray).recast(e.near),!(Lr.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(Lr,Rr)===null||Ir.origin.distanceToSquared(Rr)>(e.far-e.near)**2))&&(Fr.copy(i).invert(),Ir.copy(e.ray).applyMatrix4(Fr),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=qr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=qr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=qr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=qr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function Kr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Gr.copy(s),Gr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Gr);return l<n.near||l>n.far?null:{distance:l,point:Gr.clone(),object:e}}function qr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,zr),e.getVertexPosition(c,Br),e.getVertexPosition(l,Vr);let u=Kr(e,t,n,r,zr,Br,Vr,Wr);if(u){let e=new V;cr.getBarycoord(Wr,zr,Br,Vr,e),i&&(u.uv=cr.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=cr.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=cr.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};cr.getNormal(zr,Br,Vr,t.normal),u.face=t,u.barycoord=e}return u}var Jr=class e extends Pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Yr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Xr(e){let t={};for(let n=0;n<e.length;n++){let r=Yr(e[n]);for(let e in r)t[e]=r[e]}return t}function Zr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Qr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var $r={clone:Yr,merge:Xr},ei=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ti=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ei,this.fragmentShader=ti,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=Zr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ri=class extends Jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=Ge}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new V,ai=new R,oi=new R,si=class extends ri{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xe*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ye*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xe*2*Math.atan(Math.tan(Ye*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ii.x,ii.y).multiplyScalar(-e/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-e/ii.z)}getViewSize(e,t){return this.getViewBounds(e,ai,oi),t.subVectors(oi,ai)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ye*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ci=-90,li=1,ui=class extends Jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new si(ci,li,e,t);r.layers=this.layers,this.add(r);let i=new si(ci,li,e,t);i.layers=this.layers,this.add(i);let a=new si(ci,li,e,t);a.layers=this.layers,this.add(a);let o=new si(ci,li,e,t);o.layers=this.layers,this.add(o);let s=new si(ci,li,e,t);s.layers=this.layers,this.add(s);let c=new si(ci,li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},di=class extends Bt{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fi=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new di(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?s:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Jr(5,5,5),i=new ni({name:`CubemapFromEquirect`,uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ui(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pi=class extends Jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=Ze()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ze()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ze()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hi=new V,gi=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyMatrix4(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.applyNormalMatrix(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hi.fromBufferAttribute(this,t),hi.transformDirection(e),this.setXYZ(t,hi.x,hi.y,hi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),r=_t(r,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wr(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_i=new V,vi=new B,yi=new B,bi=new V,xi=new H,Si=new V,Ci=new pn,wi=new H,Ti=new xn,Ei=class extends G{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jt),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Si),this.boundingBox.expandByPoint(Si)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Si),this.boundingSphere.expandByPoint(Si)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ci.copy(this.boundingSphere),Ci.applyMatrix4(r),e.ray.intersectsSphere(Ci)!==!1&&(wi.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(wi),!(this.boundingBox!==null&&Ti.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new B,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn(`THREE.SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;vi.fromBufferAttribute(r.attributes.skinIndex,e),yi.fromBufferAttribute(r.attributes.skinWeight,e),_i.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let r=yi.getComponent(e);if(r!==0){let i=vi.getComponent(e);xi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(bi.copy(_i).applyMatrix4(xi),r)}}return t.applyMatrix4(this.bindMatrixInverse)}},Di=class extends Jn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Oi=class extends Bt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ki=new H,Ai=new H,ji=class e{constructor(e=[],t=[]){this.uuid=Ze(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn(`THREE.Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ai;ki.multiplyMatrices(i,t[r]),ki.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Oi(t,e,e,w,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(console.warn(`THREE.Skeleton: No bone found with UUID:`,r),i=new Di),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Mi=class extends wr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ni=new H,Pi=new H,Fi=[],Ii=new Jt,Li=new H,Ri=new G,zi=new pn,Bi=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Li)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),Ii.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(Ii)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),zi.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(zi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ri.geometry=this.geometry,Ri.material=this.material,Ri.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zi.copy(this.boundingSphere),zi.applyMatrix4(n),e.ray.intersectsSphere(zi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ni),Pi.multiplyMatrices(n,Ni),Ri.matrixWorld=Pi,Ri.raycast(e,Fi);for(let e=0,n=Fi.length;e<n;e++){let n=Fi[e];n.instanceId=i,n.object=this,t.push(n)}Fi.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Vi=new V,Hi=new V,Ui=new z,Wi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vi.subVectors(n,t).cross(Hi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vi),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ui.getNormalMatrix(e),r=this.coplanarPoint(Vi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new pn,Ki=new V,qi=class{constructor(e=new Wi,t=new Wi,n=new Wi,r=new Wi,i=new Wi,a=new Wi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ki.x=r.normal.x>0?e.max.x:e.min.x,Ki.y=r.normal.y>0?e.max.y:e.min.y,Ki.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ki)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ji=class extends hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yi=new V,Xi=new V,Zi=new H,Qi=new xn,$i=new pn,ea=new V,ta=new V,na=class extends Jn{constructor(e=new Pr,t=new Ji){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Yi.fromBufferAttribute(t,e-1),Xi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Yi.distanceTo(Xi);e.setAttribute(`lineDistance`,new W(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$i.copy(n.boundingSphere),$i.applyMatrix4(r),$i.radius+=i,e.ray.intersectsSphere($i)===!1)return;Zi.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Zi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ra(this,e,Qi,s,n,r);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ra(this,e,Qi,s,i,a);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ra(this,e,Qi,s,i,i+1);n&&t.push(n)}if(this.isLineLoop){let i=ra(this,e,Qi,s,r-1,n);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ra(e,t,n,r,i,a){let o=e.geometry.attributes.position;if(Yi.fromBufferAttribute(o,i),Xi.fromBufferAttribute(o,a),n.distanceSqToSegment(Yi,Xi,ea,ta)>r)return;ea.applyMatrix4(e.matrixWorld);let s=t.ray.origin.distanceTo(ea);if(!(s<t.near||s>t.far))return{distance:s,point:ta.clone().applyMatrix4(e.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:e}}var ia=new V,aa=new V,oa=class extends na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ia.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ia.distanceTo(aa);e.setAttribute(`lineDistance`,new W(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},sa=class extends na{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ca=class extends hr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},la=new H,ua=new xn,da=new pn,fa=new V,pa=class extends Jn{constructor(e=new Pr,t=new ca){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),da.radius+=i,e.ray.intersectsSphere(da)===!1)return;la.copy(r).invert(),ua.copy(e.ray).applyMatrix4(la);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fa.fromBufferAttribute(l,n),ma(fa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fa.fromBufferAttribute(l,a),ma(fa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ma(e,t,n,r,i,a,o){let s=ua.distanceSqToPoint(e);if(s<n){let n=new V;ua.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends Jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ga=class extends Bt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_a=class extends Bt{constructor(e,t,n,r,a,o,s,c,l,u=D){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&u===1026&&(n=h),n===void 0&&u===1027&&(n=b),super(null,r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s===void 0?i:s,this.minFilter=c===void 0?i:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},va=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,r=[],i=[],a=[],o=new V,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(L(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(L(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ya=class extends va{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ba=class extends ya{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Sa=new V,Ca=new xa,wa=new xa,Ta=new xa,Ea=class extends va{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Sa.subVectors(r[0],r[1]).add(r[0]),c=Sa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Sa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Sa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ca.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),wa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ta.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ca.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),wa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ta.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ca.calc(s),wa.calc(s),Ta.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Da(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Oa(e,t){let n=1-e;return n*n*t}function ka(e,t){return 2*(1-e)*e*t}function Aa(e,t){return e*e*t}function ja(e,t,n,r){return Oa(e,t)+ka(e,n)+Aa(e,r)}function Ma(e,t){let n=1-e;return n*n*n*t}function Na(e,t){let n=1-e;return 3*n*n*e*t}function Pa(e,t){return 3*(1-e)*e*e*t}function Fa(e,t){return e*e*e*t}function Ia(e,t,n,r,i){return Ma(e,t)+Na(e,n)+Pa(e,r)+Fa(e,i)}var La=class extends va{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,r.x,i.x,a.x,o.x),Ia(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends va{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ia(e,r.x,i.x,a.x,o.x),Ia(e,r.y,i.y,a.y,o.y),Ia(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},za=class extends va{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends va{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends va{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ja(e,r.x,i.x,a.x),ja(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends va{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ja(e,r.x,i.x,a.x),ja(e,r.y,i.y,a.y),ja(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends va{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Da(o,s.x,c.x,l.x,u.x),Da(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Ea,CubicBezierCurve:La,CubicBezierCurve3:Ra,EllipseCurve:ya,LineCurve:za,LineCurve3:Ba,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ha,SplineCurve:Ua}),Ga=class extends va{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Wa[n.type]().fromJSON(n))}return this}},Ka=class extends Ga{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new za(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Va(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new La(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ua([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ya(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qa=class e extends Pr{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=L(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new R,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ja=class e extends qa{constructor(e=1,t=1,n=4,r=8){let i=new Ka;i.absarc(0,-t/2,e,Math.PI*1.5,0),i.absarc(0,t/2,e,0,Math.PI*.5),super(i.getPoints(n),r),this.type=`CapsuleGeometry`,this.parameters={radius:e,length:t,capSegments:n,radialSegments:r}}static fromJSON(t){return new e(t.radius,t.length,t.capSegments,t.radialSegments)}},Ya=class e extends Pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xa=class e extends Pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Za=class e extends Xa{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class e extends Pr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},$a=class extends Ka{constructor(e){super(e),this.uuid=Ze(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ka().fromJSON(n))}return this}},eo={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=to(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=co(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return ro(a,o,n,s,c,p,0),o}};function to(e,t,n,r,i){let a,o;if(i===Mo(e,t,n,r)>0)for(a=t;a<n;a+=r)o=ko(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=ko(a,e[a],e[a+1],o);return o&&xo(o,o.next)&&(Ao(o),o=o.next),o}function no(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(xo(n,n.next)||bo(n.prev,n,n.next)===0)){if(Ao(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ro(e,t,n,r,i,a,o){if(!e)return;!o&&a&&mo(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;){if(c=e.prev,l=e.next,a?ao(e,r,i,a):io(e)){t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),Ao(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=oo(no(e),t,n),ro(e,t,n,r,i,a,2)):o===2&&so(e,t,n,r,i,a):ro(no(e),t,n,r,i,a,1);break}}}function io(e){let t=e.prev,n=e,r=e.next;if(bo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&vo(i,s,a,c,o,l,m.x,m.y)&&bo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ao(e,t,n,r){let i=e.prev,a=e,o=e.next;if(bo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=go(p,m,t,n,r),v=go(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vo(s,u,c,d,l,f,y.x,y.y)&&bo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vo(s,u,c,d,l,f,b.x,b.y)&&bo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&vo(s,u,c,d,l,f,y.x,y.y)&&bo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&vo(s,u,c,d,l,f,b.x,b.y)&&bo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function oo(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!xo(i,a)&&So(i,r,r.next,a)&&Eo(i,a)&&Eo(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),Ao(r),Ao(r.next),r=e=a),r=r.next}while(r!==e);return no(r)}function so(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&yo(o,e)){let s=Oo(o,e);o=no(o,o.next),s=no(s,s.next),ro(o,t,n,r,i,a,0),ro(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function co(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=to(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(_o(l));for(i.sort(lo),a=0;a<i.length;a++)n=uo(i[a],n);return n}function lo(e,t){return e.x-t.x}function uo(e,t){let n=fo(e,t);if(!n)return t;let r=Oo(n,e);return no(r,r.next),no(n,n.next)}function fo(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&vo(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),Eo(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&po(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function po(e,t){return bo(e.prev,e,t.prev)<0&&bo(t.next,e,e.next)<0}function mo(e,t,n,r){let i=e;do i.z===0&&(i.z=go(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ho(i)}function ho(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function go(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function _o(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!To(e,t)&&(Eo(e,t)&&Eo(t,e)&&Do(e,t)&&(bo(e.prev,e,t.prev)||bo(e,t.prev,t))||xo(e,t)&&bo(e.prev,e,e.next)>0&&bo(t.prev,t,t.next)>0)}function bo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function xo(e,t){return e.x===t.x&&e.y===t.y}function So(e,t,n,r){let i=wo(bo(e,t,n)),a=wo(bo(e,t,r)),o=wo(bo(n,r,e)),s=wo(bo(n,r,t));return!!(i!==a&&o!==s||i===0&&Co(e,n,t)||a===0&&Co(e,r,t)||o===0&&Co(n,e,r)||s===0&&Co(n,t,r))}function Co(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function wo(e){return e>0?1:e<0?-1:0}function To(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&So(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Eo(e,t){return bo(e.prev,e,e.next)<0?bo(e,t,e.next)>=0&&bo(e,e.prev,t)>=0:bo(e,t,e.prev)<0||bo(e,e.next,t)<0}function Do(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Oo(e,t){let n=new jo(e.i,e.x,e.y),r=new jo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ko(e,t,n,r){let i=new jo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ao(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function jo(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var No=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Po(e),Fo(n,e);let a=e.length;t.forEach(Po);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Fo(n,t[e]);let o=eo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Po(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Fo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Io=class e extends Pr{constructor(e=new $a([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Lo:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new V,b=new V,x=new V),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!No.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];No.isClockWise(t)&&(w[e]=t.reverse())}}let T=No.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length,O=T.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let A=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(E[e],E[n],E[r]);let te=[],j,M=A.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=k(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],A[e],r);ae(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],j[e],r);ae(i.x,i.y,-n)}}}let N=d+f;for(let e=0;e<ee;e++){let t=l?D(C[e],M[e],N):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?D(C[t],M[t],N):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],A[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<O;e++){let n=T[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<O;e++){let n=T[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<O;e++){let t=T[e];oe(t[2],t[1],t[0])}for(let e=0;e<O;e++){let t=T[e];oe(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ro(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Wa[i.type]().fromJSON(i)),new e(r,t.options)}},Lo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}};function Ro(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var zo=class e extends Qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Bo=class e extends Pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Vo=class e extends Pr{constructor(e=new $a([new R(0,.5),new R(-.5,-.5),new R(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new W(r,3)),this.setAttribute(`normal`,new W(i,3)),this.setAttribute(`uv`,new W(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;No.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];No.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=No.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ho(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Ho(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Uo=class e extends Pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Wo=class e extends Pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new V,u=new V,d=new V;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Go=class e extends Pr{constructor(e=new Ha(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new R,l=new V,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},K=class extends hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ko=class extends K{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return L(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qo=class extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ie,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Xo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Zo(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Qo(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function $o(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0)if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push.apply(n,o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}var es=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ts=class extends es{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case Pe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case Pe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ns=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rs=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},is=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ts(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ke:t=this.InterpolantFactoryMethodDiscrete;break;case Ae:t=this.InterpolantFactoryMethodLinear;break;case je:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ke;case this.InterpolantFactoryMethodLinear:return Ae;case this.InterpolantFactoryMethodSmooth:return je}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Xo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===je,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};is.prototype.TimeBufferType=Float32Array,is.prototype.ValueBufferType=Float32Array,is.prototype.DefaultInterpolation=Ae;var as=class extends is{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName=`bool`,as.prototype.ValueBufferType=Array,as.prototype.DefaultInterpolation=ke,as.prototype.InterpolantFactoryMethodLinear=void 0,as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends is{};os.prototype.ValueTypeName=`color`;var ss=class extends is{};ss.prototype.ValueTypeName=`number`;var cs=class extends es{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Gt.slerpFlat(i,0,a,c-o,a,c,s);return i}},ls=class extends is{InterpolantFactoryMethodLinear(e){return new cs(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName=`quaternion`,ls.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends is{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName=`string`,us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=ke,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends is{};ds.prototype.ValueTypeName=`vector`;var fs=class{constructor(e=``,t=-1,n=[],r=Fe){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ze(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(ms(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let e=0,r=n.length;e!==r;++e)t.push(is.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Zo(o);o=Qo(o,1,c),s=Qo(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ss(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}static parseAnimation(e,t){if(!e)return console.error(`THREE.AnimationClip: No animation in JSONLoader data.`),null;let n=function(e,t,n,r,i){if(n.length!==0){let a=[],o=[];$o(n,a,o,r),a.length!==0&&i.push(new e(t,a,o))}},r=[],i=e.name||`default`,a=e.fps||30,o=e.blendMode,s=e.length||-1,c=e.hierarchy||[];for(let e=0;e<c.length;e++){let i=c[e].keys;if(!(!i||i.length===0))if(i[0].morphTargets){let e={},t;for(t=0;t<i.length;t++)if(i[t].morphTargets)for(let n=0;n<i[t].morphTargets.length;n++)e[i[t].morphTargets[n]]=-1;for(let n in e){let e=[],a=[];for(let r=0;r!==i[t].morphTargets.length;++r){let r=i[t];e.push(r.time),a.push(+(r.morphTarget===n))}r.push(new ss(`.morphTargetInfluence[`+n+`]`,e,a))}s=e.length*a}else{let a=`.bones[`+t[e].name+`]`;n(ds,a+`.position`,i,`pos`,r),n(ls,a+`.quaternion`,i,`rot`,r),n(ds,a+`.scale`,i,`scl`,r)}}return r.length===0?null:new this(i,s,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function ps(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ss;case`vector`:case`vector2`:case`vector3`:case`vector4`:return ds;case`color`:return os;case`quaternion`:return ls;case`bool`:case`boolean`:return as;case`string`:return us}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function ms(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ps(e.type);if(e.times===void 0){let t=[],n=[];$o(e.keys,t,n,`value`),e.times=t,e.values=n}return t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e)}var hs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},gs=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},_s=class{constructor(e){this.manager=e===void 0?gs:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_s.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var vs={},ys=class extends Error{constructor(e,t){super(e),this.response=t}},bs=class extends _s{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=hs.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0),i;if(vs[e]!==void 0){vs[e].push({onLoad:t,onProgress:n,onError:r});return}vs[e]=[],vs[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&console.warn(`THREE.FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=vs[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}else throw new ys(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===void 0)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{hs.add(e,t);let n=vs[e];delete vs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=vs[e];if(n===void 0)throw this.manager.itemError(e),t;delete vs[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},xs=class extends _s{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hs.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=xt(`img`);function s(){l(),hs.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},Ss=class extends _s{constructor(e){super(e)}load(e,t,n,r){let i=new Bt,a=new xs(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Cs=class extends Jn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ws=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ts=new H,Es=new V,Ds=new V,Os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new B(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Es.setFromMatrixPosition(e.matrixWorld),t.position.copy(Es),Ds.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ds),t.updateMatrixWorld(),Ts.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ts),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ts)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ks=class extends Os{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Xe*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},As=class extends Cs{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Jn.DEFAULT_UP),this.updateMatrix(),this.target=new Jn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ks}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},js=new H,Ms=new V,Ns=new V,Ps=class extends Os{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new R(4,2),this._viewportCount=6,this._viewports=[new B(2,1,1,1),new B(0,1,1,1),new B(3,1,1,1),new B(1,1,1,1),new B(3,0,1,1),new B(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ms),Ns.copy(n.position),Ns.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ns),n.updateMatrixWorld(),r.makeTranslation(-Ms.x,-Ms.y,-Ms.z),js.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(js)}},Fs=class extends Cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ps}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Is=class extends ri{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ls=class extends Os{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Jn.DEFAULT_UP),this.updateMatrix(),this.target=new Jn,this.shadow=new Ls}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zs=class{static decodeText(e){if(console.warn(`THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead.`),typeof TextDecoder<`u`)return new TextDecoder().decode(e);let t=``;for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Bs=class extends Pr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Vs=class extends _s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&console.warn(`THREE.ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&console.warn(`THREE.ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=hs.get(e);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{t&&t(n),i.manager.itemEnd(e)}).catch(e=>{r&&r(e)});return}return setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(i.options,{colorSpaceConversion:`none`}))}).then(function(n){return hs.add(e,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),hs.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)});hs.add(e,s),i.manager.itemStart(e)}},Hs=class extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Us=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ws(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ws();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ws(){return performance.now()}var Gs=`\\[\\]\\.:\\/`,Ks=RegExp(`[\\[\\]\\.:\\/]`,`g`),qs=`[^\\[\\]\\.:\\/]`,Js=`[^`+Gs.replace(`\\.`,``)+`]`,Ys=`((?:WC+[\\/:])*)`.replace(`WC`,qs),Xs=`(WCOD+)?`.replace(`WCOD`,Js),Zs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,qs),Qs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,qs),$s=RegExp(`^`+Ys+Xs+Zs+Qs+`$`),ec=[`material`,`materials`,`bones`,`map`],tc=class{constructor(e,t,n){let r=n||nc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ks,``)}static parseTrackName(e){let t=$s.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ec.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nc.Composite=tc,nc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nc.prototype.GetterByBindingType=[nc.prototype._getValue_direct,nc.prototype._getValue_array,nc.prototype._getValue_arrayElement,nc.prototype._getValue_toArray],nc.prototype.SetterByBindingTypeAndVersioning=[[nc.prototype._setValue_direct,nc.prototype._setValue_direct_setNeedsUpdate,nc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_array,nc.prototype._setValue_array_setNeedsUpdate,nc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_arrayElement,nc.prototype._setValue_arrayElement_setNeedsUpdate,nc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nc.prototype._setValue_fromArray,nc.prototype._setValue_fromArray_setNeedsUpdate,nc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rc=new H,ic=class{constructor(e,t,n=0,r=1/0){this.ray=new xn(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Mn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error(`THREE.Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rc),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(ac),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)oc(e[r],this,n,t);return n.sort(ac),n}};function ac(e,t){return e.distance-t.distance}function oc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)oc(r[e],t,n,!0)}}var sc=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=L(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(L(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};function cc(e,t,n,r){let i=lc(r);switch(n){case S:return e*t;case T:return e*t;case E:return e*t*2;case O:return e*t/i.components*i.byteLength;case k:return e*t/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case P:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case I:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`172`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`172`);function uc(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z}},envmap:{envMap:{value:null},envMapRotation:{value:new z},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0},uvTransform:{value:new z}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z},alphaMap:{value:null},alphaMapTransform:{value:new z},alphaTest:{value:0}}},fc={basic:{uniforms:Xr([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:Xr([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new U(0)}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:Xr([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:Xr([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:Xr([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new U(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:Xr([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:Xr([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:Xr([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:Xr([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:Xr([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:Xr([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distanceRGBA:{uniforms:Xr([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distanceRGBA_vert,fragmentShader:q.distanceRGBA_frag},shadow:{uniforms:Xr([J.lights,J.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};fc.physical={uniforms:Xr([fc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var pc={r:0,b:0,g:0},mc=new jn,hc=new H;function gc(e,t,n,r,i,a,o){let s=new U(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new G(new Jr(1,1,1),new ni({name:`BackgroundCubeMaterial`,uniforms:Yr(fc.backgroundCube.uniforms),vertexShader:fc.backgroundCube.vertexShader,fragmentShader:fc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),mc.copy(n.backgroundRotation),mc.x*=-1,mc.y*=-1,mc.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(mc.y*=-1,mc.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hc.makeRotationFromEuler(mc)),u.material.toneMapped=jt.getTransfer(r.colorSpace)!==Ve,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new G(new Bo(2,2),new ni({name:`BackgroundMaterial`,uniforms:Yr(fc.background.uniforms),vertexShader:fc.background.vertexShader,fragmentShader:fc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=jt.getTransfer(r.colorSpace)!==Ve,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(pc,Qr(e)),r.buffers.color.setClear(pc.r,pc.g,pc.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function _c(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function vc(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function yc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function bc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Wi,s=new z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function xc(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304)if(t.has(r)){let e=t.get(r).texture;return n(e,r.mapping)}else{let a=r.image;if(a&&a.height>0){let o=new fi(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}else return null}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Sc=4,Cc=[.125,.215,.35,.446,.526,.582],wc=20,Tc=new Is,Ec=new U,Dc=null,Oc=0,kc=0,Ac=!1,jc=(1+Math.sqrt(5))/2,Mc=1/jc,Nc=[new V(-jc,Mc,0),new V(jc,Mc,0),new V(-Mc,0,jc),new V(Mc,0,jc),new V(0,jc,-Mc),new V(0,jc,Mc),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Pc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Dc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dc,Oc,kc),this._renderer.xr.enabled=Ac,e.scissorTest=!1,Lc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),kc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:w,colorSpace:ze,depthBuffer:!1},r=Ic(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fc(r)),this._blurMaterial=Rc(r,e,t)}return r}_compileMaterial(e){let t=new G(this._lodPlanes[0],e);this._renderer.compile(t,Tc)}_sceneToCubeUV(e,t,n,r){let i=new si(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(Ec),s.toneMapping=0,s.autoClear=!1;let u=new gr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new G(new Jr,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Ec),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;Lc(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new G(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Lc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Tc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Nc[(r-t-1)%Nc.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new G(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*wc-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):wc;m>wc&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wc}`);let h=[],g=0;for(let e=0;e<wc;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Lc(t,3*v*(r>_-Sc?r-_+Sc:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Tc)}};function Fc(e){let t=[],n=[],r=[],i=e,a=e-Sc+1+Cc.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Sc?s=Cc[o-e+Sc-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Pr;h.setAttribute(`position`,new wr(f,3)),h.setAttribute(`uv`,new wr(p,2)),h.setAttribute(`faceIndex`,new wr(m,1)),t.push(h),i>Sc&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Ic(e,t,n){let r=new Ht(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Lc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Rc(e,t,n){let r=new Float32Array(wc),i=new V(0,1,0);return new ni({name:`SphericalGaussianBlur`,defines:{n:wc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function zc(){return new ni({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bc(){return new ni({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hc(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Pc(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Pc(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Uc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Wc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(bt(n)?Er:Tr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Gc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Kc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function qc(e,t,n){let r=new WeakMap,i=new B;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Ut(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Jc(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Yc=new Bt,Xc=new _a(1,1),Zc=new Ut,Qc=new Wt,$c=new di,el=[],tl=[],nl=new Float32Array(16),rl=new Float32Array(9),il=new Float32Array(4);function al(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=el[i];if(a===void 0&&(a=new Float32Array(i),el[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ol(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cl(e,t){let n=tl[t];n===void 0&&(n=new Int32Array(t),tl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2fv(this.addr,t),sl(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ol(n,t))return;e.uniform3fv(this.addr,t),sl(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4fv(this.addr,t),sl(n,t)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;il.set(r),e.uniformMatrix2fv(this.addr,!1,il),sl(n,r)}}function ml(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;rl.set(r),e.uniformMatrix3fv(this.addr,!1,rl),sl(n,r)}}function hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;nl.set(r),e.uniformMatrix4fv(this.addr,!1,nl),sl(n,r)}}function gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2iv(this.addr,t),sl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ol(n,t))return;e.uniform3iv(this.addr,t),sl(n,t)}}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4iv(this.addr,t),sl(n,t)}}function bl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2uiv(this.addr,t),sl(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ol(n,t))return;e.uniform3uiv(this.addr,t),sl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4uiv(this.addr,t),sl(n,t)}}function wl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Xc.compareFunction=515,a=Xc):a=Yc,n.setTexture2D(t||a,i)}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qc,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||$c,i)}function Dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zc,i)}function Ol(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return wl;case 35679:case 36299:case 36307:return Tl;case 35680:case 36300:case 36308:case 36293:return El;case 36289:case 36303:case 36311:case 36292:return Dl}}function kl(e,t){e.uniform1fv(this.addr,t)}function Al(e,t){let n=al(t,this.size,2);e.uniform2fv(this.addr,n)}function jl(e,t){let n=al(t,this.size,3);e.uniform3fv(this.addr,n)}function Ml(e,t){let n=al(t,this.size,4);e.uniform4fv(this.addr,n)}function Nl(e,t){let n=al(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Pl(e,t){let n=al(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Fl(e,t){let n=al(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Il(e,t){e.uniform1iv(this.addr,t)}function Ll(e,t){e.uniform2iv(this.addr,t)}function Rl(e,t){e.uniform3iv(this.addr,t)}function zl(e,t){e.uniform4iv(this.addr,t)}function Bl(e,t){e.uniform1uiv(this.addr,t)}function Vl(e,t){e.uniform2uiv(this.addr,t)}function Hl(e,t){e.uniform3uiv(this.addr,t)}function Ul(e,t){e.uniform4uiv(this.addr,t)}function Wl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Yc,a[e])}function Gl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qc,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||$c,a[e])}function ql(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zc,a[e])}function Jl(e){switch(e){case 5126:return kl;case 35664:return Al;case 35665:return jl;case 35666:return Ml;case 35674:return Nl;case 35675:return Pl;case 35676:return Fl;case 5124:case 35670:return Il;case 35667:case 35671:return Ll;case 35668:case 35672:return Rl;case 35669:case 35673:return zl;case 5125:return Bl;case 36294:return Vl;case 36295:return Hl;case 36296:return Ul;case 35678:case 36198:case 36298:case 36306:case 35682:return Wl;case 35679:case 36299:case 36307:return Gl;case 35680:case 36300:case 36308:case 36293:return Kl;case 36289:case 36303:case 36311:case 36292:return ql}}var Yl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ol(t.type)}},Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jl(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function $l(e,t){e.seq.push(t),e.map[t.id]=t}function eu(e,t,n){let r=e.name,i=r.length;for(Ql.lastIndex=0;;){let a=Ql.exec(r),o=Ql.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){$l(n,l===void 0?new Yl(s,e,t):new Xl(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Zl(s),$l(n,e)),n=e}}}var tu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);eu(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ru=37297,iu=0;function au(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ou=new z;function su(e){jt._getMatrix(ou,jt.workingColorSpace,e);let t=`mat3( ${ou.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+au(e.getShaderSource(t),r)}else return i}function lu(e,t){let n=su(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function uu(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var du=new V;function fu(){return jt.getLuminanceCoefficients(du),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${du.x.toFixed(4)}, ${du.y.toFixed(4)}, ${du.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gu).join(`
`)}function mu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gu(e){return e!==``}function _u(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yu=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(e){return e.replace(yu,Su)}var xu=new Map;function Su(e,t){let n=q[t];if(n===void 0){let e=xu.get(t);if(e!==void 0)n=q[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return bu(n)}var Cu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wu(e){return e.replace(Cu,Tu)}function Tu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Eu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Du(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Ou(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`;break}return t}function ku(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`;break}return t}function Au(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`;break}return t}function ju(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Mu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Du(n),l=Ou(n),u=ku(n),d=Au(n),f=ju(n),p=pu(n),m=mu(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(gu).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(gu).join(`
`),_.length>0&&(_+=`
`)):(g=[Eu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gu).join(`
`),_=[Eu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:uu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,lu(`linearToOutputTexel`,n.outputColorSpace),fu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gu).join(`
`)),o=bu(o),o=_u(o,n),o=vu(o,n),s=bu(s),s=_u(s,n),s=vu(s,n),o=wu(o),s=wu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=nu(i,i.VERTEX_SHADER,y),S=nu(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=cu(i,x,`vertex`),r=cu(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new tu(i,h),T=hu(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,ru)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iu++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Nu=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=Nu++,this.code=e,this.usedTimes=0}};function Iu(e,t,n,r,i,a,o){let s=new Mn,c=new Pu,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,ee,O,k;if(C){let e=fc[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),O=c.getVertexShaderID(a),k=c.getFragmentShaderID(a);let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,M=_.isBatchedMesh===!0,N=!!a.map,ne=!!a.matcap,re=!!x,ie=!!a.aoMap,ae=!!a.lightMap,oe=!!a.bumpMap,se=!!a.normalMap,ce=!!a.displacementMap,le=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,pe=a.clearcoat>0,me=a.dispersion>0,he=a.iridescence>0,ge=a.sheen>0,_e=a.transmission>0,P=fe&&!!a.anisotropyMap,ve=pe&&!!a.clearcoatMap,ye=pe&&!!a.clearcoatNormalMap,be=pe&&!!a.clearcoatRoughnessMap,F=he&&!!a.iridescenceMap,xe=he&&!!a.iridescenceThicknessMap,I=ge&&!!a.sheenColorMap,Se=ge&&!!a.sheenRoughnessMap,Ce=!!a.specularMap,we=!!a.specularColorMap,Te=!!a.specularIntensityMap,Ee=_e&&!!a.transmissionMap,De=_e&&!!a.thicknessMap,Oe=!!a.gradientMap,ke=!!a.alphaMap,Ae=a.alphaTest>0,je=!!a.alphaHash,Me=!!a.extensions,Ne=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:M,batchingColor:M&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ze,alphaToCoverage:!!a.alphaToCoverage,map:N,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapCubeUVHeight:S,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:f&&ce,emissiveMap:le,normalMapObjectSpace:se&&a.normalMapType===1,normalMapTangentSpace:se&&a.normalMapType===0,metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:P,clearcoat:pe,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:me,iridescence:he,iridescenceMap:F,iridescenceThicknessMap:xe,sheen:ge,sheenColorMap:I,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:we,specularIntensityMap:Te,transmission:_e,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:a.combine,mapUv:N&&h(a.map.channel),aoMapUv:ie&&h(a.aoMap.channel),lightMapUv:ae&&h(a.lightMap.channel),bumpMapUv:oe&&h(a.bumpMap.channel),normalMapUv:se&&h(a.normalMap.channel),displacementMapUv:ce&&h(a.displacementMap.channel),emissiveMapUv:le&&h(a.emissiveMap.channel),metalnessMapUv:ue&&h(a.metalnessMap.channel),roughnessMapUv:de&&h(a.roughnessMap.channel),anisotropyMapUv:P&&h(a.anisotropyMap.channel),clearcoatMapUv:ve&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ye&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:F&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:I&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Se&&h(a.sheenRoughnessMap.channel),specularMapUv:Ce&&h(a.specularMap.channel),specularColorMapUv:we&&h(a.specularColorMap.channel),specularIntensityMapUv:Te&&h(a.specularIntensityMap.channel),transmissionMapUv:Ee&&h(a.transmissionMap.channel),thicknessMapUv:De&&h(a.thicknessMap.channel),alphaMapUv:ke&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(se||fe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(N||ke),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:N&&a.map.isVideoTexture===!0&&jt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&a.emissiveMap.isVideoTexture===!0&&jt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Me&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&a.extensions.multiDraw===!0||M)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=fc[t];n=$r.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Mu(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Lu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ru(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Ru),r.length>1&&r.sort(t||zu),i.length>1&&i.sort(t||zu)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Vu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Bu,e.set(t,[i])):n>=r.length?(i=new Bu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function Uu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Wu=0;function Gu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ku(e){let t=new Hu,n=Uu(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Gu);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Wu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function qu(e){let t=new Ku(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Ju(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new qu(e),t.set(n,[a])):r>=i.length?(a=new qu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Zu(e,t,n){let r=new qi,a=new R,o=new R,s=new B,c=new qo({depthPacking:Le}),l=new Jo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:Yu,fragmentShader:Xu}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Pr;h.setAttribute(`position`,new wr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new G(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:i,magFilter:i};f.map!==null&&f.map.dispose(),f.map=new Ht(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Ht(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Qu={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function $u(e,t){function n(){let t=!1,n=new B,r=null,i=new B(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Qu[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new U(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),te=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),te=j>=1);let N=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new B().fromArray(re),oe=new B().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),P(!1),ve(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return d[t]===n?!1:(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return m===t?!1:(e.useProgram(t),m=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(ue(e.BLEND),h=!1);return}if(h===!1&&(le(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t);break}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(me[n],me[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),P(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function P(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ye(t){t!==ee&&(te&&e.lineWidth(t),ee=t)}function be(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(e.polygonOffset(n,r),O=n,k=r)):ue(e.POLYGON_OFFSET_FILL)}function F(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)}function I(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Se(){let t=ne[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function je(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Me(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ne(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Pe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ie(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},N=null,ne={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new U(0,0,0),w=0,T=!1,E=null,D=null,ee=null,O=null,k=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:P,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:F,activeTexture:xe,bindTexture:I,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:Me,updateUBOMapping:Fe,uniformBlockBinding:Ie,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Ne,viewport:Pe,reset:Le}}function ed(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):xt(`canvas`)}function w(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(t,n,r,i,a=!1){if(t!==null){if(e[t]!==void 0)return e[t];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let o=n;if(n===e.RED&&(r===e.FLOAT&&(o=e.R32F),r===e.HALF_FLOAT&&(o=e.R16F),r===e.UNSIGNED_BYTE&&(o=e.R8)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.R8UI),r===e.UNSIGNED_SHORT&&(o=e.R16UI),r===e.UNSIGNED_INT&&(o=e.R32UI),r===e.BYTE&&(o=e.R8I),r===e.SHORT&&(o=e.R16I),r===e.INT&&(o=e.R32I)),n===e.RG&&(r===e.FLOAT&&(o=e.RG32F),r===e.HALF_FLOAT&&(o=e.RG16F),r===e.UNSIGNED_BYTE&&(o=e.RG8)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RG8UI),r===e.UNSIGNED_SHORT&&(o=e.RG16UI),r===e.UNSIGNED_INT&&(o=e.RG32UI),r===e.BYTE&&(o=e.RG8I),r===e.SHORT&&(o=e.RG16I),r===e.INT&&(o=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGB8UI),r===e.UNSIGNED_SHORT&&(o=e.RGB16UI),r===e.UNSIGNED_INT&&(o=e.RGB32UI),r===e.BYTE&&(o=e.RGB8I),r===e.SHORT&&(o=e.RGB16I),r===e.INT&&(o=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(o=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(o=e.RGBA16UI),r===e.UNSIGNED_INT&&(o=e.RGBA32UI),r===e.BYTE&&(o=e.RGBA8I),r===e.SHORT&&(o=e.RGBA16I),r===e.INT&&(o=e.RGBA32I)),n===e.RGB&&r===e.UNSIGNED_INT_5_9_9_9_REV&&(o=e.RGB9_E5),n===e.RGBA){let t=a?Be:jt.getTransfer(i);r===e.FLOAT&&(o=e.RGBA32F),r===e.HALF_FLOAT&&(o=e.RGBA16F),r===e.UNSIGNED_BYTE&&(o=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT_4_4_4_4&&(o=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(o=e.RGB5_A1)}return(o===e.R16F||o===e.R32F||o===e.RG16F||o===e.RG32F||o===e.RGBA16F||o===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),o}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),M(t),t.isVideoTexture&&y.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),ne(t)}function M(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function N(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function ne(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let re=0;function ie(){re=0}function ae(){let e=re;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),re+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,n){let r=f.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(r,t,n);return}}d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ce(t,n){let r=f.get(t);if(t.version>0&&r.__version!==t.version){ge(r,t,n);return}d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)}function le(t,n){let r=f.get(t);if(t.version>0&&r.__version!==t.version){ge(r,t,n);return}d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);if(t.version>0&&r.__version!==t.version){_e(r,t,n);return}d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let de={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},fe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,de[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,de[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,de[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,fe[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,fe[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,pe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=he(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){d.activeTexture(e.TEXTURE0+r);let t=jt.getPrimaries(jt.workingColorSpace),c=n.colorSpace===``?null:jt.getPrimaries(n.colorSpace),l=n.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=w(n.image,!1,p.maxTextureSize);u=Oe(n,u);let f=m.convert(n.format,n.colorSpace),h=m.convert(n.type),g=O(n.internalFormat,f,h,n.colorSpace,n.isVideoTexture);me(i,n);let _,v=n.mipmaps,y=n.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=A(n,u);if(n.isDepthTexture)g=k(n.format===ee,n.type),b&&(y?d.texStorage2D(e.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(n.isDataTexture)if(v.length>0){y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);n.generateMipmaps=!1}else y?(b&&d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height),x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,u.width,u.height,f,h,u.data)):d.texImage2D(e.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data);else if(n.isCompressedTexture)if(n.isCompressedArrayTexture){y&&b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let t=0,r=v.length;t<r;t++)if(_=v[t],n.format!==1023)if(f!==null)if(y){if(x)if(n.layerUpdates.size>0){let r=cc(_.width,_.height,n.format,n.type);for(let i of n.layerUpdates){let n=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,f,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,_.data)}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,_.data,0,0);else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else y?x&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):d.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}else if(n.isDataArrayTexture)if(y){if(b&&d.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x)if(n.layerUpdates.size>0){let t=cc(u.width,u.height,n.format,n.type);for(let r of n.layerUpdates){let n=u.data.subarray(r*t/u.data.BYTES_PER_ELEMENT,(r+1)*t/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,u.width,u.height,1,f,h,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isData3DTexture)y?(b&&d.texStorage3D(e.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(e.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(n.isFramebufferTexture){if(b)if(y)d.texStorage2D(e.TEXTURE_2D,S,g,u.width,u.height);else{let t=u.width,n=u.height;for(let r=0;r<S;r++)d.texImage2D(e.TEXTURE_2D,r,g,t,n,0,f,h,null),t>>=1,n>>=1}}else if(v.length>0){if(y&&b){let t=ke(v[0]);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,n=v.length;t<n;t++)_=v[t],y?x&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):d.texImage2D(e.TEXTURE_2D,t,g,f,h,_);n.generateMipmaps=!1}else if(y){if(b){let t=ke(u);d.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(e.TEXTURE_2D,0,g,f,h,u);T(n)&&E(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r){if(n.image.length!==6)return;let i=he(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=jt.getPrimaries(jt.workingColorSpace),s=n.colorSpace===``?null:jt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=w(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Oe(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=O(n.internalFormat,g,_,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h);me(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=ke(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}T(n)&&E(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function P(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=O(r.internalFormat,s,c,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Te(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=Te(n);Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=O(a.internalFormat,o,s,a.colorSpace),l=Te(n);r&&Ee(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n){if(n&&n.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let r=f.get(n.depthTexture);r.__renderTarget=n,(!r.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),se(n.depthTexture,0);let i=r.__webglTexture,a=Te(n);if(n.depthTexture.format===1026)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,i,0);else if(n.depthTexture.format===1027)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0,a):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,i,0);else throw Error(`Unknown depthTexture format`)}function be(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)throw Error(`target.depthTexture not supported in Cube render targets`);ye(n.__webglFramebuffer,t)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}function F(t,n,r){let i=f.get(t);n!==void 0&&P(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)}function xe(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,j);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ee(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=O(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)P(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else P(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);T(n)&&E(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i);d.bindTexture(e.TEXTURE_2D,o.__webglTexture),me(e.TEXTURE_2D,i),P(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,e.TEXTURE_2D,0),T(i)&&E(e.TEXTURE_2D)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),me(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)P(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else P(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);T(n)&&E(a),d.unbindTexture()}t.depthBuffer&&be(t)}function I(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=D(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}}let Se=[],Ce=[];function we(t){if(t.samples>0){if(Ee(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Se.length=0,Ce.length=0,Se.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Se.push(o),Ce.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function De(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(jt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ae,this.resetTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=F,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=P,this.useMultisampledRTT=Ee}function td(e,t){function n(n,r=``){let i,a=jt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var nd={type:`move`},rd=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nd)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ha;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},id=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ad=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Bt,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:id,fragmentShader:ad,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new Bo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends Ke{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=new od,_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new R,T=null,E=new si;E.viewport=new B;let O=new si;O.viewport=new B;let k=[E,O],A=new Hs,te=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new rd,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new rd,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new rd,x[e]=t),t.getHandSpace()};function M(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}te=null,j=null,g.reset(),e.setRenderTarget(v),p=null,f=null,d=null,r=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),r.enabledFeatures!==void 0&&r.enabledFeatures.includes(`layers`)){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:D,a=_.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ht(f.textureWidth,f.textureHeight,{format:w,type:u,depthTexture:new _a(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ht(p.framebufferWidth,p.framebufferHeight,{format:w,type:u,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let re=new V,ie=new V;function ae(e,t,n){re.setFromMatrixPosition(t.matrixWorld),ie.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(ie),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=E.near=t,A.far=O.far=E.far=n,(te!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,j=A.far),E.layers.mask=e.layers.mask|2,O.layers.mask=e.layers.mask|4,A.layers.mask=E.layers.mask|O.layers.mask;let i=e.parent,a=A.cameras;oe(A,i);for(let e=0;e<a.length;e++)oe(a[e],i);a.length===2?ae(A,E,O):A.projectionMatrix.copy(E.projectionMatrix),se(e,A,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Xe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&p===null))return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)};let ce=null;function le(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let n=!1;t.length!==A.cameras.length&&(A.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(p!==null)a=p.getViewport(i);else{let t=d.getViewSubImage(f,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(y,t.colorTexture,f.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(y))}let o=k[r];o===void 0&&(o=new si,o.layers.enable(r),o.viewport=new B,k[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),n===!0&&A.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=d.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&g.init(e,n,r.renderState)}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ue=new uc;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},cd=new jn,ld=new H;function ud(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Qr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,cd.copy(o),cd.x*=-1,cd.y*=-1,cd.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(cd.y*=-1,cd.z*=-1),e.envMapRotation.value.setFromMatrix4(ld.makeRotationFromEuler(cd)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function dd(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var fd=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),v=null,y=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=0,this.toneMappingExposure=1;let S=this,C=!1,w=0,T=0,E=null,D=-1,ee=null,O=new B,k=new B,A=null,te=new U(0),j=0,M=t.width,N=t.height,ne=1,re=null,ie=null,ae=new B(0,0,M,N),oe=new B(0,0,M,N),se=!1,ce=new qi,le=!1,ue=!1;this.transmissionResolutionScale=1;let de=new H,fe=new H,pe=new V,me=new B,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return E===null?ne:1}let P=n;function ve(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r172`),t.addEventListener(`webglcontextlost`,Ge,!1),t.addEventListener(`webglcontextrestored`,Ke,!1),t.addEventListener(`webglcontextcreationerror`,qe,!1),P===null){let t=`webgl2`;if(P=ve(t,e),P===null)throw ve(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ye,be,F,xe,I,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Be,Ve,He;function Ue(){ye=new Uc(P),ye.init(),Be=new td(P,ye),be=new yc(P,ye,e,Be),F=new $u(P,ye),be.reverseDepthBuffer&&p&&F.buffers.depth.setReversed(!0),xe=new Kc(P),I=new Lu,Se=new ed(P,ye,F,I,be,Be,xe),Ce=new xc(S),we=new Hc(S),Te=new dc(P),Ve=new _c(P,Te),Ee=new Wc(P,Te,xe,Ve),De=new Jc(P,Ee,Te,xe),Fe=new qc(P,be,Se),Me=new bc(I),Oe=new Iu(S,Ce,we,ye,be,Ve,Me),ke=new ud(S,I),Ae=new Vu,je=new Ju(ye),Pe=new gc(S,Ce,we,F,De,m,s),Ne=new Zu(S,De,be),He=new dd(P,xe,be,F),Ie=new vc(P,ye,xe),Le=new Gc(P,ye,xe),xe.programs=Oe.programs,S.capabilities=be,S.extensions=ye,S.properties=I,S.renderLists=Ae,S.shadowMap=Ne,S.state=F,S.info=xe}Ue();let We=new sd(S,P);this.xr=We,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(e){e!==void 0&&(ne=e,this.setSize(M,N,!1))},this.getSize=function(e){return e.set(M,N)},this.setSize=function(e,n,r=!0){if(We.isPresenting){console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`);return}M=e,N=n,t.width=Math.floor(e*ne),t.height=Math.floor(n*ne),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(M*ne,N*ne).floor()},this.setDrawingBufferSize=function(e,n,r){M=e,N=n,ne=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(O)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),F.viewport(O.copy(ae).multiplyScalar(ne).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),F.scissor(k.copy(oe).multiplyScalar(ne).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){F.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Pe.getClearColor(),r=Pe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,P.clearBufferuiv(P.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,P.clearBufferiv(P.COLOR,0,g))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),Pe.dispose(),Ae.dispose(),je.dispose(),I.dispose(),Ce.dispose(),we.dispose(),De.dispose(),Ve.dispose(),He.dispose(),Oe.dispose(),We.dispose(),We.removeEventListener(`sessionstart`,$e),We.removeEventListener(`sessionend`,et),tt.stop()};function Ge(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Ke(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=xe.autoReset,t=Ne.enabled,n=Ne.autoUpdate,r=Ne.needsUpdate,i=Ne.type;Ue(),xe.autoReset=e,Ne.enabled=t,Ne.autoUpdate=n,Ne.needsUpdate=r,Ne.type=i}function qe(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Je(e){let t=e.target;t.removeEventListener(`dispose`,Je),Ye(t)}function Ye(e){Xe(e),I.remove(e)}function Xe(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){Oe.releaseProgram(e)}),e.isShaderMaterial&&Oe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=ut(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ee.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Ie;if(c!==null&&(h=Te.get(c),g=Le,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*_e()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Te.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ze(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,st(e,t,n),e.side=0,e.needsUpdate=!0,st(e,t,n),e.side=2):st(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),y=je.get(n),y.init(t),x.push(y),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(y.pushLight(e),e.castShadow&&y.pushShadow(e))}),y.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ze(a,n,e),r.add(a)}else Ze(t,n,e),r.add(t)}),x.pop(),y=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){I.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let L=null;function Qe(e){L&&L(e)}function $e(){tt.stop()}function et(){tt.start()}let tt=new uc;tt.setAnimationLoop(Qe),typeof self<`u`&&tt.setContext(self),this.setAnimationLoop=function(e){L=e,We.setAnimationLoop(e),e===null?tt.stop():tt.start()},We.addEventListener(`sessionstart`,$e),We.addEventListener(`sessionend`,et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(t),t=We.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),y=je.get(e,x.length),y.init(t),x.push(y),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ce.setFromProjectionMatrix(fe),ue=this.localClippingEnabled,le=Me.init(this.clippingPlanes,ue),v=Ae.get(e,b.length),v.init(),b.push(v),We.enabled===!0&&We.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&nt(e,t,-1/0,S.sortObjects)}nt(e,t,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort(re,ie),ge=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,ge&&Pe.addToRenderList(v,e),this.info.render.frame++,le===!0&&Me.beginShadows();let n=y.state.shadowsArray;Ne.render(n,e,t),le===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=v.opaque,i=v.transmissive;if(y.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++){let a=n[t];it(r,i,e,a)}ge&&Pe.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];rt(v,e,r,r.viewport)}}else i.length>0&&it(r,i,e,t),ge&&Pe.render(e),rt(v,e,t);E!==null&&T===0&&(Se.updateMultisampleRenderTarget(E),Se.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),Ve.resetDefaultState(),D=-1,ee=null,x.pop(),x.length>0?(y=x[x.length-1],le===!0&&Me.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,b.pop(),v=b.length>0?b[b.length-1]:null};function nt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)y.pushLight(e),e.castShadow&&y.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ce.intersectsSprite(e)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let t=De.update(e),i=e.material;i.visible&&v.push(e,t,i,n,me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ce.intersectsObject(e))){let t=De.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&v.push(e,t,s,n,me.z,o)}}else i.visible&&v.push(e,t,i,n,me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)nt(i[e],t,n,r)}function rt(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;y.setupLightsView(n),le===!0&&Me.setGlobalState(S.clippingPlanes,n),r&&F.viewport(O.copy(r)),i.length>0&&at(i,t,n),a.length>0&&at(a,t,n),o.length>0&&at(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function it(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[r.id]===void 0&&(y.state.transmissionRenderTarget[r.id]=new Ht(1,1,{generateMipmaps:!0,type:ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`)?_:u,minFilter:l,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let a=y.state.transmissionRenderTarget[r.id],o=r.viewport||O;a.setSize(o.z*S.transmissionResolutionScale,o.w*S.transmissionResolutionScale);let s=S.getRenderTarget();S.setRenderTarget(a),S.getClearColor(te),j=S.getClearAlpha(),j<1&&S.setClearColor(16777215,.5),S.clear(),ge&&Pe.render(n);let c=S.toneMapping;S.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),y.setupLightsView(r),le===!0&&Me.setGlobalState(S.clippingPlanes,r),at(e,n,r),Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,ot(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a))}S.setRenderTarget(s),S.setClearColor(te,j),d!==void 0&&(r.viewport=d),S.toneMapping=c}function at(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&ot(o,t,n,s,c,l)}}function ot(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function st(e,t,n){t.isScene!==!0&&(t=he);let r=I.get(e),i=y.state.lights,a=y.state.shadowsArray,o=i.state.version,s=Oe.getParameters(e,i.state,a,t,n),c=Oe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?we:Ce).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Je),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return lt(e,s),u}else s.uniforms=Oe.getUniforms(e),e.onBeforeCompile(s,S),u=Oe.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Me.uniform),lt(e,s),r.needsLights=ft(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function ct(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=tu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function lt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ut(e,t,n,r,i){t.isScene!==!0&&(t=he),Se.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ze,c=(r.isMeshStandardMaterial?we:Ce).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=I.get(r),v=y.state.lights;if(le===!0&&(ue===!0||e!==ee)){let t=e===ee&&r.id===D;Me.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Me.numPlanes||_.numIntersection!==Me.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=st(r,t,i));let C=!1,w=!1,T=!1,O=x.getUniforms(),k=_.uniforms;if(F.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||ee!==e){F.buffers.depth.getReversed()?(de.copy(e.projectionMatrix),Et(de),Dt(de),O.setValue(P,`projectionMatrix`,de)):O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,w=!0,T=!0)}if(i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,Se))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,Se),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,Se),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,Se));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Fe.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(k.envMap.value=c,k.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),w&&(O.setValue(P,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&dt(k,T),a&&r.fog===!0&&ke.refreshFogUniforms(k,a),ke.refreshMaterialUniforms(k,r,ne,N,y.state.transmissionRenderTarget[e.id]),tu.upload(P,ct(_),k,Se)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(tu.upload(P,ct(_),k,Se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,x),He.bind(n,x)}}return x}function dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=n;let r=I.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||ye.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let pt=P.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=I.get(e);if(s.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(P.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Se.setupRenderTarget(e);else if(s.__hasExternalTextures)Se.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Se.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Se.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,O.copy(e.viewport),k.copy(e.scissor),A=e.scissorTest}else O.copy(ae).multiplyScalar(ne).floor(),k.copy(oe).multiplyScalar(ne).floor(),A=se;if(n!==0&&(i=pt),F.bindFramebuffer(P.FRAMEBUFFER,i)&&r&&F.drawBuffers(e,i),F.viewport(O),F.scissor(k),F.setScissorTest(A),a){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=I.get(e.texture),i=t;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,n,i)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){F.bindFramebuffer(P.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!be.textureFormatReadable(s)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!be.textureTypeReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,Be.convert(s),Be.convert(c),a)}finally{let e=E===null?null:I.get(E).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!be.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!be.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,s);let e=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,e),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),0);let o=E===null?null:I.get(E).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,o);let u=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Tt(P,u,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,e),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.deleteBuffer(e),P.deleteSync(u),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){e.isTexture!==!0&&(wt(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Se.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()};let mt=P.createFramebuffer(),ht=P.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){e.isTexture!==!0&&(wt(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],a=arguments[3]||0,n=null),a===null&&(i===0?a=0:(wt(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(Se.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Se.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Se.setTexture2D(t,0),v=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(P.UNPACK_ROW_LENGTH),b=P.getParameter(P.UNPACK_IMAGE_HEIGHT),x=P.getParameter(P.UNPACK_SKIP_PIXELS),S=P.getParameter(P.UNPACK_SKIP_ROWS),C=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,l),P.pixelStorei(P.UNPACK_SKIP_ROWS,u),P.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,mt),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ht);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(P.UNPACK_ROW_LENGTH,y),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(P.UNPACK_SKIP_PIXELS,x),P.pixelStorei(P.UNPACK_SKIP_ROWS,S),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return e.isTexture!==!0&&(wt(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),wt(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Se.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Se.setTextureCube(e,0):e.isData3DTexture?Se.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Se.setTexture2DArray(e,0):Se.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,F.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}};function pd(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function md(e,t=Math.PI/3){let n=Math.cos(t),r=1.0000000001*100,i=[new V,new V,new V],a=new V,o=new V,s=new V,c=new V;function l(e){return`${~~(e.x*r)},${~~(e.y*r)},${~~(e.z*r)}`}let u=e.index?e.toNonIndexed():e,d=u.attributes.position,f={};for(let e=0,t=d.count/3;e<t;e++){let t=3*e,n=i[0].fromBufferAttribute(d,t+0),r=i[1].fromBufferAttribute(d,t+1),s=i[2].fromBufferAttribute(d,t+2);a.subVectors(s,r),o.subVectors(n,r);let c=new V().crossVectors(a,o).normalize();for(let e=0;e<3;e++){let t=i[e],n=l(t);n in f||(f[n]=[]),f[n].push(c)}}let p=new wr(new Float32Array(d.count*3),3,!1);for(let e=0,t=d.count/3;e<t;e++){let t=3*e,r=i[0].fromBufferAttribute(d,t+0),u=i[1].fromBufferAttribute(d,t+1),m=i[2].fromBufferAttribute(d,t+2);a.subVectors(m,u),o.subVectors(r,u),s.crossVectors(a,o).normalize();for(let e=0;e<3;e++){let r=i[e],a=f[l(r)];c.set(0,0,0);for(let e=0,t=a.length;e<t;e++){let t=a[e];s.dot(t)>n&&c.add(t)}c.normalize(),p.setXYZ(t+e,c.x,c.y,c.z)}}return u.setAttribute(`normal`,p),u}var hd=class extends _s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new xd(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new jd(e)}),this.register(function(e){return new Md(e)}),this.register(function(e){return new Nd(e)}),this.register(function(e){return new wd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Ed(e)}),this.register(function(e){return new Dd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new Od(e)}),this.register(function(e){return new Cd(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new kd(e)}),this.register(function(e){return new vd(e)}),this.register(function(e){return new Pd(e)}),this.register(function(e){return new Fd(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=zs.extractUrlBase(e);a=zs.resolveURL(t,this.path)}else a=zs.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new bs(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer)if(s.decode(new Uint8Array(e,0,4))===Id){try{a[_d.KHR_BINARY_GLTF]=new zd(e)}catch(e){r&&r(e);return}i=JSON.parse(a[_d.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e));else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ff(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case _d.KHR_MATERIALS_UNLIT:a[t]=new yd;break;case _d.KHR_DRACO_MESH_COMPRESSION:a[t]=new Bd(i,this.dracoLoader);break;case _d.KHR_TEXTURE_TRANSFORM:a[t]=new Vd;break;case _d.KHR_MESH_QUANTIZATION:a[t]=new Hd;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function gd(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var _d={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},vd=class{constructor(e){this.parser=e,this.name=_d.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new U(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ze);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Rs(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Fs(s),o.distance=c;break;case`spot`:o=new As(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o.decay=2,rf(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},yd=class{constructor(){this.name=_d.KHR_MATERIALS_UNLIT}getMaterialType(){return gr}extendParams(e,t,n){let r=[];e.color=new U(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ze),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Re))}return Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(i)}},Sd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},wd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new U(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ze)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,Re)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},Td=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},Ed=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new U().setRGB(o[0],o[1],o[2],ze),Promise.all(i)}},Dd=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new U().setRGB(o[0],o[1],o[2],ze),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,Re)),Promise.all(i)}},kd=class{constructor(e){this.parser=e,this.name=_d.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},Ad=class{constructor(e){this.parser=e,this.name=_d.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ko}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},jd=class{constructor(e){this.parser=e,this.name=_d.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Md=class{constructor(e){this.parser=e,this.name=_d.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: WebP required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||=new Promise(function(e){let t=new Image;t.src=`data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA`,t.onload=t.onerror=function(){e(t.height===1)}}),this.isSupported}},Nd=class{constructor(e){this.parser=e,this.name=_d.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return this.detectSupport().then(function(i){if(i)return n.loadTextureImage(e,a.source,s);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw Error(`THREE.GLTFLoader: AVIF required by asset but unsupported.`);return n.loadTexture(e)})}detectSupport(){return this.isSupported||=new Promise(function(e){let t=new Image;t.src=`data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=`,t.onload=t.onerror=function(){e(t.height===1)}}),this.isSupported}},Pd=class{constructor(e){this.name=_d.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}else return null}},Fd=class{constructor(e){this.name=_d.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Kd.TRIANGLES&&e.mode!==Kd.TRIANGLE_STRIP&&e.mode!==Kd.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new H,n=new V,a=new Gt,s=new V(1,1,1),c=new Bi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new Mi(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);Jn.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Id=`glTF`,Ld=12,Rd={JSON:1313821514,BIN:5130562},zd=class{constructor(e){this.name=_d.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ld),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Id)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Ld,i=new DataView(e,Ld),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Rd.JSON){let r=new Uint8Array(e,Ld+a,t);this.content=n.decode(r)}else if(r===Rd.BIN){let n=Ld+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Bd=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=_d.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Zd[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Zd[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=qd[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ze,n)})})}},Vd=class{constructor(){this.name=_d.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0?e:(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0,e)}},Hd=class{constructor(){this.name=_d.KHR_MESH_QUANTIZATION}},Ud=class extends es{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Wd=new Gt,Gd=class extends Ud{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Wd.fromArray(i).normalize().toArray(i),i}},Kd={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},qd={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jd={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},Yd={33071:n,33648:r,10497:t},Xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zd={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Qd={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},$d={CUBICSPLINE:void 0,LINEAR:Ae,STEP:ke},ef={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function tf(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new K({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nf(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rf(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function af(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function of(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function sf(e){let t,n=e.extensions&&e.extensions[_d.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+cf(n.attributes):e.indices+`:`+cf(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+cf(e.targets[n]);return t}function cf(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function lf(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function uf(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var df=new H,ff=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gd,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?this.textureLoader=new Ss(this.options.manager):this.textureLoader=new Vs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new bs(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nf(i,a,r),rf(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_d.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(zs.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Xd[r.type],t=qd[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new wr(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Xd[r.type],o=qd[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new mi(f,u/s),t.cache.add(n,c)),p=new gi(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new wr(f,a,d);if(r.sparse!==void 0){let t=Xd.SCALAR,n=qd[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new wr(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Jd[n.magFilter]||1006,t.minFilter=Jd[n.minFilter]||1008,t.wrapS=Yd[n.wrapS]||1e3,t.wrapT=Yd[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Bt(e);t.needsUpdate=!0,n(t)}),t.load(zs.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),rf(e,a),e.userData.mimeType=a.mimeType||uf(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[_d.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[_d.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[_d.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ca,hr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Ji,hr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return K}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[_d.KHR_MATERIALS_UNLIT]){let e=r[_d.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new U(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ze),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Re)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||ef.OPAQUE;if(l===ef.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===ef.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==gr&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==gr&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==gr){let e=i.emissiveFactor;o.emissive=new U().setRGB(e[0],e[1],e[2],ze)}return i.emissiveTexture!==void 0&&a!==gr&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Re)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rf(n,i),t.associations.set(n,{materials:e}),i.extensions&&nf(r,n,i),n})}createUniqueName(e){let t=nc.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[_d.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return mf(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=sf(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[_d.KHR_DRACO_MESH_COMPRESSION]?i(o):mf(new Pr,o,t),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?tf(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===Kd.TRIANGLES||u.mode===Kd.TRIANGLE_STRIP||u.mode===Kd.TRIANGLE_FAN||u.mode===void 0)d=i.isSkinnedMesh===!0?new Ei(l,f):new G(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),u.mode===Kd.TRIANGLE_STRIP?d.geometry=pd(d.geometry,1):u.mode===Kd.TRIANGLE_FAN&&(d.geometry=pd(d.geometry,2));else if(u.mode===Kd.LINES)d=new oa(l,f);else if(u.mode===Kd.LINE_STRIP)d=new na(l,f);else if(u.mode===Kd.LINE_LOOP)d=new sa(l,f);else if(u.mode===Kd.POINTS)d=new pa(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&of(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rf(d,i),u.extensions&&nf(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nf(r,c[0],i),c[0];let l=new ha;i.extensions&&nf(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new si(vt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Is(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rf(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new H;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ji(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],r=e[1],a=e[2],o=e[3],s=e[4],c=[];for(let e=0,i=t.length;e<i;e++){let i=t[e],l=r[e],u=a[e],d=o[e],f=s[e];if(i===void 0)continue;i.updateMatrix&&i.updateMatrix();let p=n._createAnimationTracks(i,l,u,d,f);if(p)for(let e=0;e<p.length;e++)c.push(p[e])}return new fs(i,void 0,c)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,df)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new Di:t.length>1?new ha:t.length===1?t[0]:new Jn,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),rf(o,i),i.extensions&&nf(n,o,i),i.matrix!==void 0){let e=new H;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);return r.associations.has(o)||r.associations.set(o,{}),r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ha;n.name&&(i.name=r.createUniqueName(n.name)),rf(i,n),n.extensions&&nf(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof hr||e instanceof Bt)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];Qd[i.path]===Qd.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(Qd[i.path]){case Qd.weights:c=ss;break;case Qd.rotation:c=ls;break;case Qd.position:case Qd.scale:c=ds;break;default:switch(n.itemSize){case 1:c=ss;break;default:c=ds;break}break}let l=r.interpolation===void 0?Ae:$d[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Qd[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=lf(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ls?Gd:Ud)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function pf(e,t,n){let r=t.attributes,i=new Jt;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=lf(qd[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=lf(qd[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function mf(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Zd[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return jt.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${jt.workingColorSpace}" not supported.`),rf(e,t),pf(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:af(e,t.targets,n)})}var hf=(function(){var e=`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb`,t=`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb`,n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var i=WebAssembly.validate(n)?t:e,a,o=WebAssembly.instantiate(s(i),{}).then(function(e){a=e.instance,a.exports.__wasm_call_ctors()});function s(e){for(var t=new Uint8Array(e.length),n=0;n<e.length;++n){var i=e.charCodeAt(n);t[n]=i>96?i-97:i>64?i-39:i+4}for(var a=0,n=0;n<e.length;++n)t[a++]=t[n]<60?r[t[n]]:(t[n]-60)*64+t[++n];return t.buffer.slice(0,a)}function c(e,t,n,r,i,o){var s=a.exports.sbrk,c=n+3&-4,l=s(c*r),u=s(i.length),d=new Uint8Array(a.exports.memory.buffer);d.set(i,u);var f=e(l,n,r,u,i.length);if(f==0&&o&&o(l,c,r),t.set(d.subarray(l,l+n*r)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var l={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`},u={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},d=[],f=0;function p(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function m(e){for(var t=`var instance; var ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(s(i))+`]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;`+c.toString()+g.toString(),n=new Blob([t],{type:`text/javascript`}),r=URL.createObjectURL(n),a=0;a<e;++a)d[a]=p(r);URL.revokeObjectURL(r)}function h(e,t,n,r,i){for(var a=d[0],o=1;o<d.length;++o)d[o].pending<a.pending&&(a=d[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=f++;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function g(e){o.then(function(){var t=e.data;try{var n=new Uint8Array(t.count*t.size);c(a.exports[t.mode],n,t.count,t.size,t.source,a.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:o,supported:!0,useWorkers:function(e){m(e)},decodeVertexBuffer:function(e,t,n,r,i){c(a.exports.meshopt_decodeVertexBuffer,e,t,n,r,a.exports[l[i]])},decodeIndexBuffer:function(e,t,n,r){c(a.exports.meshopt_decodeIndexBuffer,e,t,n,r)},decodeIndexSequence:function(e,t,n,r){c(a.exports.meshopt_decodeIndexSequence,e,t,n,r)},decodeGltfBuffer:function(e,t,n,r,i,o){c(a.exports[u[i]],e,t,n,r,a.exports[l[o]])},decodeGltfBufferAsync:function(e,t,n,r,i){return d.length>0?h(e,t,n,u[r],l[i]):o.then(function(){var o=new Uint8Array(e*t);return c(a.exports[u[r]],o,e,t,n,a.exports[l[i]]),o})}}})(),gf={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},_f=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},vf=new Is(-1,1,1,-1,0,1),yf=new class extends Pr{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},bf=class{constructor(e){this._mesh=new G(yf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,vf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},xf=class extends _f{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof ni?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$r.clone(e.uniforms),this.material=new ni({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Sf=class extends _f{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Cf=class extends _f{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},wf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xf(gf),this.copyPass.material.blending=0,this.clock=new Us}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Sf!==void 0&&(r instanceof Sf?n=!0:r instanceof Cf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Tf=class extends _f{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Ef={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Df=class e extends _f{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new U(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(i,a,{type:_}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ht(i,a,{type:_});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ht(i,a,{type:_});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ef;this.highPassUniforms=$r.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ni({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=gf;this.copyUniforms=$r.clone(l.uniforms),this.blendMaterial=new ni({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new U,this.oldClearAlpha=1,this.basic=new gr,this.fsQuad=new bf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ni({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new ni({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Df.BlurDirectionX=new R(1,0),Df.BlurDirectionY=new R(0,1);var Of=Object.defineProperty,kf=Object.getOwnPropertyNames,Af=(e,t,n)=>function(){if(n)throw n[0];try{return e&&(t=(0,e[kf(e)[0]])(e=0)),t}catch(e){throw n=[e],e}},jf=(e,t)=>{for(var n in t)Of(e,n,{get:t[n],enumerable:!0})};function Mf(e){return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Nf(e){let t=Mf(e.seed*7919),n=[[],[]];for(let r of[0,1])for(let i=0;i<4;i++)n[r].push({y:e.tipY+.35+t()*(e.guardY-e.tipY-.9),d:.002+t()*.007,w:.03+t()*.05});let r=(t,r)=>{let i=0;for(let e of n[t]){let t=(r-e.y)/e.w;Math.abs(t)<1&&(i=Math.max(i,e.d*(1-t*t)*(1-t*t)))}return(i+.0012*Math.sin(r*23+t*3))*e.nicks},i=[],a=[],o=[],s=e.guardY-e.tipY,c=[],l=e.tipY-e.point,u=e.guardY-l,d=260+Math.round(260*e.point/s);for(let t=0;t<=d;t++){let n=l+t/d*u,i=Math.max((n-e.tipY)/s,0),a=1-(1-(e.point>0?vt.clamp((n-l)/(e.point*1.9),0,1):1))**2.2,o=(e.wLow+(e.wHigh-e.wLow)*i**.8)/2*Math.max(a,.004),f=1-i,p=vt.smoothstep(f,e.fullerTop*.6,e.fullerTop)*(1-vt.smoothstep(f,e.fullerBot-.08,e.fullerBot)),m=e.point>0?Math.max(a,.004):1,h=e.fullerD*p*m,g=Math.min(e.fullerW*(.35+.65*p),o*.4)*(e.point>0?Math.min(1,m*1.4):1),_=e.thick/2*(.82+.18*i)*(.35+.65*a),v=o-r(0,n)*m,y=o-r(1,n)*m,b=Math.min(e.bevel,o*.62),x=.014*m,S=[[y,0,1],[y-b,_*.86,.72],[g+x,_,.3],[g,_-h*.55,.12],[g*.5,_-h,.04],[0,_-h,0],[-g*.5,_-h,.04],[-g,_-h*.55,.12],[-g-x,_,.3],[-(v-b),_*.86,.72],[-v,0,1],[-(v-b),-_*.86,.72],[-g-x,-_,.3],[-g,-(_-h*.55),.12],[-g*.5,-(_-h),.04],[0,-(_-h),0],[g*.5,-(_-h),.04],[g,-(_-h*.55),.12],[g+x,-_,.3],[y-b,-_*.86,.72]];c.push({y:n,v:(n-l)/u,S})}let f=c[0].S.length,p=c.length,m=[];for(let e=0;e<f;e++){let t=(e+1)%f,n=i.length/3;for(let n of c)for(let r of[e,t]){let e=n.S[r];i.push(e[0],n.y,e[1]),a.push(r/f,n.v),o.push(e[2],Math.sign(e[1])||0)}for(let e=0;e<p-1;e++){let t=n+e*2,r=t+2;m.push(t,t+1,r,t+1,r+1,r)}}let h=new Pr;return h.setAttribute(`position`,new W(i,3)),h.setAttribute(`uv`,new W(a,2)),h.setAttribute(`aSec`,new W(o,2)),h.setIndex(m),h.computeVertexNormals(),h}function Pf(){let e=document.createElement(`canvas`);e.width=64,e.height=2048;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,64,2048);let n=Mf(4231);t.strokeStyle=`#fff`,t.lineCap=`round`,t.lineJoin=`round`;for(let e=60;e<2e3;e+=96+Math.floor(n()*60)){t.lineWidth=3.4,t.beginPath(),t.moveTo(32,e),t.lineTo(32,e+34);let r=Math.floor(n()*7);r===0&&(t.moveTo(32,e+6),t.lineTo(44,e),t.moveTo(32,e+16),t.lineTo(44,e+10)),r===1&&(t.moveTo(20,e+4),t.lineTo(44,e+28)),r===2&&(t.moveTo(32,e+14),t.lineTo(44,e+7),t.lineTo(44,e+23),t.lineTo(32,e+30)),r===3&&(t.moveTo(20,e),t.lineTo(32,e+12),t.lineTo(44,e)),r===4&&(t.moveTo(21,e+34),t.lineTo(32,e+20),t.lineTo(43,e+34)),r===5&&(t.moveTo(20,e+10),t.lineTo(32,e+17),t.lineTo(20,e+24)),r===6&&t.arc(32,e+17,8,0,Math.PI*2),t.stroke()}let r=new ga(e);return r.colorSpace=``,r.anisotropy=8,r}function Ff(e,t,n){let r=new K({color:9211797,metalness:1,roughness:.3,envMap:e,envMapIntensity:.85});return r.defines={USE_UV:``},r.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{tRune:{value:Pf()},uTip:{value:t.tipY},uGuard:{value:t.guardY}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec2 aSec; varying vec2 vSec; varying vec3 vWP; varying float vLX;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSec = aSec; vLX = transformed.x; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vSec; varying vec3 vWP; varying float vLX; uniform sampler2D tRune; uniform float uTip, uGuard, uTime, uGrace;
`+qf+`
float gsPolish=0., gsStreak=.5, gsRune=0., gsFuller=0.;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { float v=vUv.y, edge=vSec.x;
          gsPolish=smoothstep(.6,.86,edge);
          gsFuller=smoothstep(.17,.06,edge);
          gsStreak=gsN(vec2(vSec.x*3.+vSec.y*7.,vWP.y*1.1))*.55+gsN(vec2(vSec.x*8.+vSec.y*13.,vWP.y*.33))*.45;
          vec3 steel=vec3(.5,.51,.54)*(.93+.1*gsStreak);
          steel=mix(steel,vec3(.20,.23,.30),gsFuller*.7);          // heat-blued fuller
          steel+=vec3(.10)*gsPolish;
          vec2 ruv=vec2(.5+vLX/.06,(vWP.y-uTip)/(uGuard-uTip));
          gsRune=texture2D(tRune,ruv).r*gsFuller*smoothstep(.34,.42,v)*(1.-smoothstep(.9,.95,v));
          diffuseColor.rgb=mix(steel,vec3(1.,.74,.36),gsRune); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor=mix(mix(.12+.06*gsStreak,.2,gsFuller),.045,gsPolish);
        // geometric specular AA: the thin polished bevels zippered into steps at 1:1
        { vec3 gN=normalize(vNormal); roughnessFactor=max(roughnessFactor,min(length(fwidth(gN))*1.4,.5)); }
        roughnessFactor=mix(roughnessFactor,.22,gsRune);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal=gsBump(normal,-vViewPosition,-gsRune*.0007);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { float breathe=.82+.18*sin(uTime*1.3)+.06*sin(uTime*4.1);
          totalEmissiveRadiance+=vec3(1.,.5,.16)*gsRune*.35*breathe*uGrace*(.35+.65*smoothstep(2.6,1.2,vWP.y));
          // the steel near the font carries the grace's warmth up the blade
          totalEmissiveRadiance+=vec3(1.,.62,.3)*.05*uGrace*smoothstep(1.8,.9,vWP.y)*(.4+.6*gsPolish); }`)},r.customProgramCacheKey=()=>`gs-blade2`,r}function If(e){let t=e.guardSpan/2,n=e.guardH,r=e.droop;if(e.crisp){let e=new $a,i=[[.09,n*1.1],[.17,n*.72],[.3,n*.48],[t*.55,n*.14-r*.18],[t*.82,-r*.55],[t*.95,-r*.92],[t,-r*1.16]],a=[[t*.95,-r*1.34],[t*.8,-r*.98-n*.3],[t*.5,-n*.34-r*.18],[.22,-n*.5],[.16,-n*.85]],o=e=>{let t=(t,n)=>new R(e*t,n);return{top:i.map(([e,n])=>t(e,n)),bot:a.map(([e,n])=>t(e,n)),V:t}},s=o(1),c=o(-1);return e.moveTo(0,n*1.25),e.lineTo(.07,n*1.2),e.splineThru([...s.top,...s.bot]),e.lineTo(.12,-n*1.9),e.lineTo(.05,-n*2.2),e.lineTo(-.05,-n*2.2),e.lineTo(-.12,-n*1.9),e.lineTo(c.bot[4].x,c.bot[4].y),e.splineThru([...c.bot.slice(0,4).reverse(),...c.top.slice().reverse()]),e.lineTo(-.07,n*1.2),e.lineTo(0,n*1.25),{shape:e,half:null}}let i=[[0,n*1.25],[.07,n*1.18],[.12,n*.62],[.28,n*.5],[t*.55,n*.18-r*.18],[t*.82,-r*.55],[t*.95,-r*.95],[t,-r*1.15],[t*.97,-r*1.34],[t*.9,-r*1.3],[t*.86,-r*1.08],[t*.74,-r*.62-n*.2],[t*.5,-n*.35-r*.18],[.25,-n*.55],[.16,-n*.72],[.12,-n*1.9],[.05,-n*2.2],[0,-n*2.2]],a=new $a,o=[...i.map(([e,t])=>new R(e,t)),...i.slice(1,-1).reverse().map(([e,t])=>new R(-e,t))];return a.moveTo(o[0].x,o[0].y),a.splineThru(o.slice(1).concat([o[0]])),{shape:a,half:i}}function Lf(e){let t=e.crisp?2.6:1,n=4096,r=Math.round(n*(Jf.y1-Jf.y0)/(Jf.x1-Jf.x0)),i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.fillStyle=`#000`,a.fillRect(0,0,n,r);let o=e=>(e-Jf.x0)/(Jf.x1-Jf.x0)*n,s=e=>(Jf.y1-e)/(Jf.y1-Jf.y0)*r,c=e.guardSpan/2,l=e.droop,u=new Ea([[.13,.015],[.3,-.005],[c*.54,-l*.14],[c*.76,-l*.44],[c*.9,-l*.8]].map(([e,t])=>new V(e,t,0)));a.strokeStyle=`#fff`,a.lineCap=`round`,a.lineJoin=`round`;for(let e of[1,-1]){let n=u.getSpacedPoints(160);a.lineWidth=5*t,a.beginPath(),n.forEach((t,n)=>{let r=o(t.x*e),i=s(t.y);n?a.lineTo(r,i):a.moveTo(r,i)}),a.stroke();for(let n=1;n<=7;n++){let r=n/8.2,i=u.getPointAt(r),c=u.getTangentAt(r),l=n%2?1:-1,d=new R(-c.y,c.x).multiplyScalar(l),f=.05*(1-r*.55);a.lineWidth=3.6*t*(1-r*.4),a.beginPath();for(let t=0;t<=60;t++){let n=t/60,r=n*Math.PI*2.2,l=f*(1-n*.82),u=i.x+d.x*f*.9+c.x*f*.4,p=i.y+d.y*f*.9+c.y*f*.4,m=new R(Math.cos(r),Math.sin(r)).multiplyScalar(l),h=u-d.x*l*.9*(1-n)+(c.x*m.x-d.x*m.y)*n,g=p-d.y*l*.9*(1-n)+(c.y*m.x-d.y*m.y)*n;t?a.lineTo(o(h*e),s(g)):a.moveTo(o(i.x*e),s(i.y))}a.stroke();let p=r+.055;if(p<.95){let n=u.getPointAt(p),r=d.clone().multiplyScalar(-1);a.lineWidth=2.6*t,a.beginPath(),a.moveTo(o(n.x*e),s(n.y)),a.quadraticCurveTo(o((n.x+r.x*f*.5+c.x*f*.4)*e),s(n.y+r.y*f*.5+c.y*f*.4),o((n.x+r.x*f*.7+c.x*f)*e),s(n.y+r.y*f*.7+c.y*f)),a.stroke()}}}a.lineWidth=3*t,a.beginPath(),a.arc(o(0),s(e.guardH*.1-e.guardH*.55+e.guardH*.55),.105/(Jf.x1-Jf.x0)*n,0,Math.PI*2),a.stroke();let d=new ga(i);return d.colorSpace=``,d.anisotropy=16,d.generateMipmaps=!0,d}function Rf(e,t,n){let r=new K({color:2762532,metalness:1,roughness:.34,envMap:e,envMapIntensity:1.3}),i=Lf(n);return r.userData.fil=i,r.userData.FIL=Jf,r.onBeforeCompile=e=>{Object.assign(e.uniforms,t,{tFil:{value:i},uFil:{value:new B(Jf.x0,Jf.y0,Jf.x1-Jf.x0,Jf.y1-Jf.y0)}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vON; varying vec2 vShape;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vON = objectNormal; vShape = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vON; varying vec2 vShape; uniform sampler2D tFil; uniform vec4 uFil; uniform float uTime, uGrace;
`+qf+`
float ggGold=0., ggBev=0.;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { float face=smoothstep(.75,.95,abs(normalize(vON).z));
          float side=1.-abs(normalize(vON).z);
          ggBev=smoothstep(.1,.4,side)*smoothstep(.98,.72,side);
          vec2 fuv=(vShape-uFil.xy)/uFil.zw;
          ggGold=texture2D(tFil,fuv).r*face;
          vec3 iron=vec3(.045,.043,.041)*(.9+.2*gsF(vWP.xy*4.));
          vec3 worn=vec3(.36,.34,.32);
          diffuseColor.rgb=mix(mix(iron,worn,ggBev*.6),vec3(1.,.74,.38),ggGold); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor=mix(mix(.2,.3,ggBev),.13,ggGold);   // (the bevel a touch rougher: only a pixel wide, it broke into a dotted glint)
        // geometric specular AA: where the normal turns faster than a pixel (the thin
        // bevel along the arms) widen the lobe, or each facet flashes and the edge
        // reads as a dotted row of glitter
        { vec3 gN=normalize(vNormal); roughnessFactor=max(roughnessFactor,min(length(fwidth(gN))*1.6,.75)); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal=gsBump(normal,-vViewPosition,-ggGold*.0012+gsF(vWP.xy*3.)*.0012);`)},r.customProgramCacheKey=()=>`gs-guard2`,r}function zf(e){return new K({color:13213786,metalness:1,roughness:.3,envMap:e,envMapIntensity:1.2})}function Bf(e){let t=new Xa(1,1,e.gripLen,64,140,!0),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=n.getX(t),i=n.getY(t),a=n.getZ(t),o=Math.atan2(a,r),s=i/e.gripLen+.5,c=Math.abs(Math.sin(o*2+s*34)),l=Math.abs(Math.sin(o*2-s*34)),u=.5+.5*Math.cos(o+s*Math.PI*2*11),d=e.wrap===`spiral`?.09*u**.35-.03*(1-u)**12:Math.max(c,l)**6*.1+.04*Math.min(c,l)**2,f=1+.12*Math.sin(s*Math.PI),p=e.gripR*f*(1+d);n.setXYZ(t,r*p,i,a*p)}return t.computeVertexNormals(),t}function Vf(){let e=new K({color:3810840,roughness:.42,metalness:0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP;
`+qf).replace(`#include <map_fragment>`,`#include <map_fragment>
        { float g=gsF(vWP.xy*vec2(90.,40.)+vWP.z*60.); diffuseColor.rgb*=.65+.6*g; }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal=gsBump(normal,-vViewPosition,gsN(vWP.xy*420.+vWP.z*300.)*.0006);`)},e.customProgramCacheKey=()=>`gs-leather`,e}function Hf(e){let t=e.pommelR,n=e.pommelT/2,r=new qa([[.001,-n*1.1],[t*.32,-n*1.05],[t*.4,-n*.7],[t*.72,-n*.72],[t*.86,-n*1],[t*.98,-n*.8],[t,0],[t*.98,n*.8],[t*.86,n*1],[t*.72,n*.72],[t*.4,n*.7],[t*.32,n*1.05],[.001,n*1.1]].map(([e,t])=>new R(e,t)),72);return r.rotateX(Math.PI/2),r}function Uf(e,t,n=1,r=96,i=28){let a=new Go(e,r,1,i,!1),o=a.attributes.position,s=new V,c=new V;for(let a=0;a<=r;a++){let l=a/r,u=t(l);e.getPointAt(l,s);for(let e=0;e<=i;e++){let t=a*(i+1)+e;c.fromBufferAttribute(o,t).sub(s).multiplyScalar(u),c.z*=n,o.setXYZ(t,s.x+c.x,s.y+c.y,s.z+c.z)}}return a.computeVertexNormals(),a}function Wf(e,t,n,r,i,a){let o=t.guardY+.03,s=t.guardSpan/2,c=t.wHigh/2,l=(e,t=72)=>new qa(e.map(([e,t])=>new R(e,t)),t),u=(e,t)=>{let n=[[.001,-t/2]];for(let r=0;r<=16;r++){let i=-Math.PI/2+r/16*Math.PI;n.push([e+Math.cos(i)*t*.5,Math.sin(i)*t/2])}return n.push([.001,t/2]),l(n)},d=new $a,f=[[0,.06],[c*.92,.06],[c*1.02,.045],[c*1.02,-.02],[c*.9,-.035],[0,-.13]];d.moveTo(f[0][0],f[0][1]);for(let[e,t]of f.slice(1))d.lineTo(e,t);for(let[e,t]of f.slice(1,-1).reverse())d.lineTo(-e,t);d.lineTo(0,.06);let p=new Io(d,{depth:.07,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:10,curveSegments:64,steps:1});p.translate(0,0,-.07/2);let m=new G(p,r);m.position.y=o,e.add(m);for(let t of[1,-1]){let n=new Ea([[c*.8,0],[.2,.002],[s*.62,-.008],[s*.86,-.03],[s*.965,-.056]].map(([e,n])=>new V(t*e,o+n,0)));e.add(new G(Uf(n,e=>.036-.016*vt.smoothstep(e,.05,.85),.85),r));let a=new G(u(.034,.016),i);a.rotation.z=Math.PI/2,a.position.set(t*(c*1.08+.01),o,0),e.add(a);let d=n.getPointAt(1),f=n.getTangentAt(1),p=new G(l([[.001,-.03],[.02,-.024],[.03,-.004],[.028,.016],[.016,.034],[.004,.046],[.001,.048]]),r);p.position.copy(d).addScaledVector(f,.004),p.quaternion.setFromUnitVectors(new V(0,1,0),f),e.add(p)}for(let t of[1,-1]){let n=t*.057,r=o+.006,s=new G(new Xa(.036,.038,.008,48),i);s.rotation.x=Math.PI/2,s.position.set(0,r,n),e.add(s);for(let a=0;a<12;a++){let o=a/12*Math.PI*2,s=a%2?.014:.022,c=new G(new Za(.0055,s,4),i);c.position.set(Math.sin(o)*(.038+s/2),r+Math.cos(o)*(.038+s/2),n-t*.002),c.rotation.z=-o,e.add(c)}let c=new G(new zo(.02,1),a);c.scale.set(1,1,.5),c.position.set(0,r,n+t*.008),e.add(c)}let h=o+.062+.012,g=new G(u(.05,.026),r);g.position.y=h+.004,e.add(g);let _=new G(Bf(t),Vf());_.position.y=h+.017+t.gripLen/2,e.add(_);let v=h+.017+t.gripLen,y=new G(u(.046,.022),r);y.position.y=v+.006,e.add(y);let b=new G(Hf(t),r),x=v+.017+t.pommelR*.96;b.position.y=x,e.add(b);for(let n of[1,-1]){let r=new G(new zo(t.pommelR*.3,1),a);r.scale.set(1,1,.5),r.position.set(0,x,n*t.pommelT*.5),e.add(r)}let S=new G(l([[.001,0],[.018,0],[.02,.012],[.012,.026],[.001,.03]],32),r);return S.position.y=x+t.pommelR*.96,e.add(S),{guardY:o,top:x+t.pommelR*.96+.03}}function Gf(e,t,n={}){let r={...Kf,...n},i={uTime:{value:0},uGrace:{value:1}},a=new ha,o=new G(Nf(r),Ff(e,r,i));if(a.add(o),r.hilt===`forged`){let n=new Ko({color:5901827,emissive:new U(1,.34,.07),emissiveIntensity:1.6,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:e,envMapIntensity:2,flatShading:!0}),o=Wf(a,r,e,new K({color:2762532,metalness:1,roughness:.3,envMap:e}),zf(e),n);return a.position.set(t.x,0,t.z),a.userData={U:i,P:r,top:o.top,guardY:o.guardY,bottom:r.tipY-r.point},a.userData.update=(e,t=1)=>{i.uTime.value=e,i.uGrace.value=t},a}let s=Rf(e,i,r),{shape:c,half:l}=If(r),u=new Io(c,{depth:r.guardT,bevelEnabled:!0,bevelThickness:.02,bevelSize:.016,bevelSegments:8,curveSegments:64,steps:1});u.translate(0,0,-r.guardT/2),u=md(u,Math.PI/20);let d=new G(u,s);d.position.y=r.guardY+r.guardH*.55,d.castShadow=d.receiveShadow=!0,d.userData.isGuard=!0,a.add(d);let f=zf(e);for(let e of[1,-1])for(let t of[1,-1]){let n=new G(new Go(new Ea([[.1,.02],[.3,0],[r.guardSpan*.27,-r.droop*.12],[r.guardSpan*.38,-r.droop*.42],[r.guardSpan*.455,-r.droop*.8]].map(([n,i])=>new V(n*t,i,e*(r.guardT/2+(r.crisp?.03:.019))))),48,r.crisp?.011:.0065,8,!1),f);n.position.y=d.position.y,a.add(n)}let p=new Ko({color:5901827,emissive:new U(1,.34,.07),emissiveIntensity:1.6,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,envMap:e,envMapIntensity:2,flatShading:!0}),m=(e,t)=>new Io(new $a([new R(-t,0),new R(t,0),new R(0,e)]),{depth:.006,bevelEnabled:!0,bevelThickness:.003,bevelSize:.002,bevelSegments:2,curveSegments:1}),h=m(.05,.009),g=m(.032,.007);for(let e of[1,-1]){let t=d.position.y+r.guardH*.1,n=e*(r.guardT/2+.02),i=new G(new Uo(.06,64,24,0,Math.PI*2,0,Math.PI*.32),f);i.rotation.x=e*Math.PI/2,i.position.set(0,t,n-e*.05),i.scale.set(1,.55,1),a.add(i);let o=new G(new Wo(.062,.006,12,64),f);o.position.set(0,t,n),a.add(o);for(let r=0;r<16;r++){let i=r/16*Math.PI*2,o=new G(r%2?g:h,f);o.position.set(Math.sin(i)*.066,t+Math.cos(i)*.066,n-e*.004),o.rotation.z=-i,e<0&&(o.rotation.y=Math.PI),a.add(o)}let s=new G(new zo(.03,r.crisp?4:1),p);s.scale.set(1,1,.55),s.position.set(0,t,n+e*.012),a.add(s)}let _=d.position.y+r.guardH*1.25,v=new G(Bf(r),Vf());v.position.y=_+r.gripLen/2,v.castShadow=!0,a.add(v);let y=new K({color:7170920,metalness:1,roughness:.2,envMap:e,envMapIntensity:1.1});for(let[e,t]of[[_+.012,r.gripR*1.35],[_+r.gripLen-.01,r.gripR*1.3]]){let n=new G(new Xa(t,t*1.04,.045,48),y);n.position.y=e,a.add(n);let r=new G(new Wo(t*1.02,.006,8,48),f);r.rotation.x=Math.PI/2,r.position.y=e+.022,a.add(r)}let b=new G(Hf(r),s);b.position.y=_+r.gripLen+r.pommelR*.92,b.castShadow=!0,a.add(b);for(let e of[1,-1]){let t=new G(new Wo(r.pommelR*.3,.006,12,48),f);if(t.position.set(0,b.position.y,e*r.pommelT*.5),a.add(t),r.crisp){let t=new G(new Wo(r.pommelR*.84,r.pommelR*.09,12,64),f);t.position.set(0,b.position.y,e*r.pommelT*.5),a.add(t)}let n=new G(new zo(r.pommelR*.27,r.crisp?4:1),p);n.scale.set(1,1,.5),n.position.set(0,b.position.y,e*r.pommelT*.5),n.userData.pommelGem=!0,a.add(n)}return a.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),o.receiveShadow=!1,a.position.set(t.x,0,t.z),a.userData={U:i,P:r,top:b.position.y+r.pommelR,guardY:d.position.y,bottom:r.tipY-r.point},a.userData.update=(e,t=1)=>{i.uTime.value=e,i.uGrace.value=t},a}var Kf,qf,Jf,Yf=Af({"shrine/src/greatsword.js"(){Kf={tipY:.45,guardY:3.52,wLow:.25,wHigh:.31,thick:.052,bevel:.05,fullerW:.036,fullerD:.014,fullerTop:.12,fullerBot:.62,guardSpan:1.24,guardH:.11,guardT:.12,droop:.08,gripLen:.84,gripR:.05,pommelR:.11,pommelT:.095,point:0,nicks:1,wrap:`cross`,hilt:`shrine`,seed:7},qf=`
float gsH(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float gsN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(gsH(i),gsH(i+vec2(1,0)),f.x),mix(gsH(i+vec2(0,1)),gsH(i+vec2(1,1)),f.x),f.y); }
float gsF(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*gsN(p); p=p*2.07+vec2(9.1,3.7); a*=.5; } return s; }
// bump from a procedural height via screen derivatives (perturbNormalArb)
vec3 gsBump(vec3 N, vec3 pos, float h){
  vec3 dpx=dFdx(pos), dpy=dFdy(pos); float dhx=dFdx(h), dhy=dFdy(h);
  vec3 r1=cross(dpy,N), r2=cross(N,dpx); float det=dot(dpx,r1);
  vec3 g=sign(det)*(dhx*r1+dhy*r2);
  return normalize(abs(det)*N-g);
}`,Jf={x0:-1,x1:1,y0:-.34,y1:.24}}});function Y(e,t,n=0){let r=op.z-n;return new V(op.x+(e-ap.cx)/ap.f*r,op.y-(t-ap.cy)/ap.f*r,n)}function Xf(e){let t=globalThis.__SHRINE_ASSETS;return t&&t[e]?t[e]:globalThis.__SHRINE_DIST&&/^sword-shrine-assets\/(models|tex)\//.test(e)?e.replace(`sword-shrine-assets/`,`sword-shrine-assets/dist/`):e}function Zf(e,{srgb:n=!0,repeat:r=1,aniso:i=8}={}){return new Promise(a=>{cp.load(Xf(e),e=>{let o=new Bt(e);o.flipY=!1,o.needsUpdate=!0,o.wrapS=o.wrapT=t,o.repeat.set(r,r),o.anisotropy=i,n&&(o.colorSpace=Re),a(o)},void 0,()=>{console.warn(`texture failed`,e),a(null)})})}function Qf(e,t=1,n=[0,0,0]){let r=e.attributes.position,i=e.attributes.normal,a=new Float32Array(r.count*2);for(let e=0;e<r.count;e++){let o=r.getX(e)+n[0],s=r.getY(e)+n[1],c=r.getZ(e)+n[2],l=Math.abs(i.getX(e)),u=Math.abs(i.getY(e)),d=Math.abs(i.getZ(e)),f,p;u>=l&&u>=d?(f=o,p=c):l>=d?(f=c,p=s):(f=o,p=s),a[e*2]=f/t,a[e*2+1]=p/t}return e.setAttribute(`uv`,new wr(a,2)),e}async function $f(e){let t=gs;t.itemStart(e);let n;try{let t=await fetch(Xf(e));if(!t.ok)throw Error(`asset `+e+` `+t.status);n=await t.arrayBuffer()}finally{t.itemEnd(e)}let r=new DataView(n),i=12,a=null,o=null;for(;i<n.byteLength;){let e=r.getUint32(i,!0),t=r.getUint32(i+4,!0),s=n.slice(i+8,i+8+e);t===1313821514?a=JSON.parse(new TextDecoder().decode(s)):t===5130562&&(o=s),i+=8+e}let s=await Promise.all((a.images||[]).map(async e=>{let t=a.bufferViews[e.bufferView],n=new Uint8Array(o,t.byteOffset||0,t.byteLength);return createImageBitmap(new Blob([n],{type:e.mimeType}),{imageOrientation:`none`})})),c=e=>{let t=a.textures[e];return t.source??t.extensions?.EXT_texture_webp?.source??t.extensions?.EXT_texture_avif?.source},l=(a.materials||[]).map(e=>{let t=e.pbrMetallicRoughness||{},n={base:t.baseColorTexture?s[c(t.baseColorTexture.index)]:null,orm:t.metallicRoughnessTexture?s[c(t.metallicRoughnessTexture.index)]:null,normal:e.normalTexture?s[c(e.normalTexture.index)]:null};return delete t.baseColorTexture,delete t.metallicRoughnessTexture,delete e.normalTexture,delete e.occlusionTexture,delete e.emissiveTexture,n});delete a.images,delete a.textures,delete a.samplers,a.extensionsUsed&&=a.extensionsUsed.filter(e=>!e.startsWith(`EXT_texture`)),a.extensionsRequired&&=a.extensionsRequired.filter(e=>!e.startsWith(`EXT_texture`));let u=new TextEncoder().encode(JSON.stringify(a)),d=(4-u.length%4)%4,f=new Uint8Array(u.length+d);f.set(u),f.fill(32,u.length);let p=o?o.byteLength:0,m=20+f.length+(o?8+p:0),h=new ArrayBuffer(m),g=new DataView(h),_=new Uint8Array(h);if(g.setUint32(0,1179937895,!0),g.setUint32(4,2,!0),g.setUint32(8,m,!0),g.setUint32(12,f.length,!0),g.setUint32(16,1313821514,!0),_.set(f,20),o){let e=20+f.length;g.setUint32(e,p,!0),g.setUint32(e+4,5130562,!0),_.set(new Uint8Array(o),e+8)}let v=await new hd().setMeshoptDecoder(hf).parseAsync(h,``),y=(e,t)=>{if(!e)return null;let n=new Bt(e);return n.flipY=!1,n.colorSpace=t?Re:``,n.anisotropy=8,n.needsUpdate=!0,n};v.scene.traverse(e=>{if(!e.isMesh)return;let t=e.geometry;for(let e of Object.keys(t.attributes)){let n=t.attributes[e];if(!n.normalized&&n.array instanceof Float32Array)continue;let r=new Float32Array(n.count*n.itemSize);for(let e=0;e<n.count;e++)for(let t=0;t<n.itemSize;t++)r[e*n.itemSize+t]=n.getComponent(e,t);t.setAttribute(e,new wr(r,n.itemSize))}});let b=0,x=new Map;return v.scene.traverse(e=>{if(!e.isMesh)return;let t=e.material;if(x.has(t))return;let n=(v.parser.json.materials||[]).findIndex((e,n)=>v.parser.associations.get(t)?.materials===n),r=l[n>=0?n:b++]||{};x.set(t,!0),t.map=y(r.base,!0);let i=y(r.orm,!1);t.roughnessMap=i,t.metalnessMap=i,t.normalMap=y(r.normal,!1),t.needsUpdate=!0}),v.scene}function ep(e,{k:t=1,scale:n=5.5,albedo:r=.55,far:i=.35,bump:a=1.4}={}){let o=e.onBeforeCompile,s=e.customProgramCacheKey();return e.onBeforeCompile=(s,c)=>{o&&o.call(e,s,c),Object.assign(s.uniforms,{tDetN:{value:X.bark_n},tDetC:{value:X.bark_c},uDetK:{value:t},uDetS:{value:n},uDetA:{value:r},uDetFar:{value:i},uDetB:{value:a},uDet2:lp}),s.vertexShader=s.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vDW; varying vec3 vDN;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vDW = (modelMatrix * vec4(transformed, 1.0)).xyz; vDN = normalize(mat3(modelMatrix) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vDW; varying vec3 vDN; uniform sampler2D tDetN, tDetC; uniform float uDetK, uDetS, uDetA, uDetFar, uDetB, uDet2;
      vec3 detW(){ vec3 an = pow(abs(normalize(vDN)), vec3(4.0)); return an / (an.x + an.y + an.z); }
      // (the camera sits ~9.5 m out: the detail holds there, it only thins far beyond)
      float detFade(){ return uDetK * mix(1.0, max(uDetFar, 0.85), smoothstep(12.0, 30.0, length(vDW - cameraPosition))); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
      { vec3 w = detW(); vec2 sx = vDW.zy * vec2(uDetS, uDetS * 0.45), sy = vDW.xz * uDetS, sz = vDW.xy * vec2(uDetS, uDetS * 0.45);
        float g = dot(vec3(dot(texture2D(tDetC, sx).rgb, vec3(0.333)), dot(texture2D(tDetC, sy).rgb, vec3(0.333)), dot(texture2D(tDetC, sz).rgb, vec3(0.333))), w);
        // and a finer octave (2.9x), rotated, so the surface has grain down to the pixel
        float g2 = 0.5;
        // (the fine octave reads one projection, the dominant one: a third of the taps)
        if (uDet2 > 0.5) { mat2 rr = mat2(0.8, -0.6, 0.6, 0.8);
          vec2 sd = w.x > w.y && w.x > w.z ? sx + 0.37 : w.y > w.z ? sy + 0.61 : sz + 0.13;
          g2 = dot(texture2D(tDetC, rr * sd * 2.9).rgb, vec3(0.333)); }
        diffuseColor.rgb *= mix(1.0, (0.45 + 0.85 * g) * (0.72 + 0.56 * g2), uDetA * detFade()); }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      { vec3 w = detW(); vec2 sx = vDW.zy * vec2(uDetS, uDetS * 0.45), sy = vDW.xz * uDetS, sz = vDW.xy * vec2(uDetS, uDetS * 0.45);
        vec2 nx = texture2D(tDetN, sx).xy * 2.0 - 1.0, ny = texture2D(tDetN, sy).xy * 2.0 - 1.0, nz = texture2D(tDetN, sz).xy * 2.0 - 1.0;
        vec3 dW = w.x * vec3(0.0, nx.y, nx.x) + w.y * vec3(ny.x, 0.0, ny.y) + w.z * vec3(nz.x, nz.y, 0.0);
        if (uDet2 > 0.5) { mat2 rr = mat2(0.8, -0.6, 0.6, 0.8);
          bool ax = w.x > w.y && w.x > w.z, ay = !ax && w.y > w.z;
          vec2 m2 = texture2D(tDetN, rr * (ax ? sx + 0.37 : ay ? sy + 0.61 : sz + 0.13) * 2.9).xy * 2.0 - 1.0;
          dW += (ax ? vec3(0.0, m2.y, m2.x) : ay ? vec3(m2.x, 0.0, m2.y) : vec3(m2.x, m2.y, 0.0)) * 0.6; }
        normal = normalize(normal + (viewMatrix * vec4(dW, 0.0)).xyz * uDetB * detFade()); }`)},e.customProgramCacheKey=()=>s+`|det2`+t+n+r+i+a,e.needsUpdate=!0,e}function tp(e=1){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function np(e,t,n,r){let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)}function rp(e,t,n){let r=Math.floor(e)&255,i=Math.floor(t)&255,a=Math.floor(n)&255;e-=Math.floor(e),t-=Math.floor(t),n-=Math.floor(n);let o=dp(e),s=dp(t),c=dp(n),l=up[r]+i,u=up[l]+a,d=up[l+1]+a,f=up[r+1]+i,p=up[f]+a,m=up[f+1]+a;return fp(fp(fp(np(up[u]&15,e,t,n),np(up[p]&15,e-1,t,n),o),fp(np(up[d]&15,e,t-1,n),np(up[m]&15,e-1,t-1,n),o),s),fp(fp(np(up[u+1]&15,e,t,n-1),np(up[p+1]&15,e-1,t,n-1),o),fp(np(up[d+1]&15,e,t-1,n-1),np(up[m+1]&15,e-1,t-1,n-1),o),s),c)}function ip(e,t,n,r=4){let i=0,a=1,o=.5;for(let s=0;s<r;s++)i+=o*rp(e*a,t*a,n*a),a*=2.03,o*=.5;return i}var ap,op,sp,X,cp,lp,up,dp,fp;function pp(e){let t=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,n=new G(new Bo(2,2));n.frustumCulled=!1;let r=new pi;r.add(n);let a=new Is(-1,1,1,-1,0,1),o=(e,n)=>new ni({vertexShader:t,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,toneMapped:!1}),s=(e,t)=>new Ht(Math.max(2,e),Math.max(2,t),{type:_,depthBuffer:!1,samples:0}),c={bright:o(`varying vec2 vUv; uniform sampler2D tC; uniform float uTh, uKnee;
      void main(){ vec3 c = texture2D(tC, vUv).rgb; if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0); c = min(c, vec3(80.0)); float l = max(c.r, max(c.g, c.b));
        float s = clamp(l - uTh + uKnee, 0.0, 2.0*uKnee); s = s*s/(4.0*uKnee + 1e-4);
        float w = max(s, l - uTh) / max(l, 1e-4); gl_FragColor = vec4(min(c*w, vec3(64.0)), 1.0); }`,{tC:{value:null},uTh:{value:1},uKnee:{value:.5}}),down:o(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uTx;
      vec3 f(vec2 uv){ vec3 c = texture2D(tC, uv).rgb; return (any(isnan(c)) || any(isinf(c))) ? vec3(0.0) : min(c, vec3(200.0)); }
      void main(){ vec3 s = f(vUv)*4.0;
        s += f(vUv + uTx*vec2(-1,-1)) + f(vUv + uTx*vec2(1,-1)) + f(vUv + uTx*vec2(-1,1)) + f(vUv + uTx*vec2(1,1));
        gl_FragColor = vec4(s/8.0, 1.0); }`,{tC:{value:null},uTx:{value:new R}}),up:o(`varying vec2 vUv; uniform sampler2D tC, tAdd; uniform vec2 uTx; uniform float uAddK;
      void main(){ vec3 s = vec3(0.0);
        s += texture2D(tC, vUv + uTx*vec2(-2,0)).rgb + texture2D(tC, vUv + uTx*vec2(2,0)).rgb + texture2D(tC, vUv + uTx*vec2(0,-2)).rgb + texture2D(tC, vUv + uTx*vec2(0,2)).rgb;
        s += (texture2D(tC, vUv + uTx*vec2(-1,-1)).rgb + texture2D(tC, vUv + uTx*vec2(1,-1)).rgb + texture2D(tC, vUv + uTx*vec2(-1,1)).rgb + texture2D(tC, vUv + uTx*vec2(1,1)).rgb)*2.0;
        gl_FragColor = vec4(s/12.0 + texture2D(tAdd, vUv).rgb*uAddK, 1.0); }`,{tC:{value:null},tAdd:{value:null},uTx:{value:new R},uAddK:{value:1}}),ao:o(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 uInvProj, uProj; uniform float uRadius, uIntensity, uBias; uniform vec2 uRes;
      vec3 vpos(vec2 uv){ float d = texture2D(tD, uv).x; vec4 p = uInvProj * vec4(uv*2.0-1.0, d*2.0-1.0, 1.0); return p.xyz/p.w; }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        float d0 = texture2D(tD, vUv).x; if (d0 > 0.99995 || d0 <= 0.0) { gl_FragColor = vec4(1.0); return; }   // (sky, or under the card)
        vec3 P = vpos(vUv);
        vec3 N = normalize(cross(dFdx(P), dFdy(P)));
        float sr = uRadius * uProj[1][1] / max(-P.z, 0.1) * 0.5;
        sr = min(sr, 0.1);
        float occ = 0.0, ang = h(vUv * uRes) * 6.2832;
        for (int i = 0; i < 16; i++) {
          float t = (float(i) + 0.5) / 16.0;
          float a = ang + t * 37.7;
          vec2 o = vec2(cos(a), sin(a)) * sr * t;
          vec3 Q = vpos(vUv + o) - P;
          float vv = dot(Q, Q), vn = dot(Q, N);
          occ += max(0.0, vn - uBias * (-P.z) * 0.01) / (vv + 0.02) * smoothstep(uRadius * 3.0, uRadius, sqrt(vv));
        }
        float ao = clamp(1.0 - uIntensity * occ / 16.0, 0.0, 1.0);
        gl_FragColor = vec4(vec3(ao), 1.0);
      }`,{tD:{value:null},uInvProj:{value:new H},uProj:{value:new H},uRadius:{value:.5},uIntensity:{value:1.2},uBias:{value:.6},uRes:{value:new R}}),aoBlur:o(`varying vec2 vUv; uniform sampler2D tA, tD; uniform vec2 uTx, uDir; uniform float uNear, uFar;
      float lz(float d){ float z = d*2.0-1.0; return 2.0*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
      void main(){ float z0 = lz(texture2D(tD, vUv).x); float s = 0.0, w = 0.0;
        for (int i = -3; i <= 3; i++) { vec2 uv = vUv + uDir * uTx * float(i) * 1.5; float z = lz(texture2D(tD, uv).x);
          float k = exp(-float(i*i) / 8.0) * exp(-abs(z - z0) / (0.05 * z0 + 0.02)); s += texture2D(tA, uv).r * k; w += k; }
        gl_FragColor = vec4(vec3(s / max(w, 1e-4)), 1.0); }`,{tA:{value:null},tD:{value:null},uTx:{value:new R},uDir:{value:new R(1,0)},uNear:{value:.1},uFar:{value:100}}),vol:o(`varying vec2 vUv; uniform sampler2D tD; uniform mat4 uInvProj, uCamWorld; uniform vec3 uCamPos; uniform float uTime;
      uniform vec4 uVol; uniform vec3 uVolY; uniform vec2 uFog; uniform vec4 uFogC; uniform vec3 uFogCol;
      float h13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h13(i), h13(i + vec3(1,0,0)), f.x), mix(h13(i + vec3(0,1,0)), h13(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h13(i + vec3(0,0,1)), h13(i + vec3(1,0,1)), f.x), mix(h13(i + vec3(0,1,1)), h13(i + vec3(1,1,1)), f.x), f.y), f.z); }
      void main(){
        float d = texture2D(tD, vUv).x;
        vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); float tmax = d > 0.99995 ? 1e4 : length(vp.xyz / vp.w);
        vec4 fp = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
        vec3 rd = normalize((uCamWorld * vec4(normalize(fp.xyz / fp.w), 0.0)).xyz), ro = uCamPos;
        // low blue-grey ground fog pooled round the shrine: 8 jittered samples through the slab below 0.55 m
        vec3 fogL = vec3(0.0); float Tf = 1.0;
        if (uFog.x > 0.0 && rd.y < -1e-3) {
          float fa = max((0.55 - ro.y) / rd.y, 0.0), fb = min(tmax, 40.0);
          if (fb > fa) { float fdt = (fb - fa) / 8.0, fj = h13(vec3(gl_FragCoord.yx, uTime * 37.0));
            for (int i = 0; i < 8; i++) { vec3 p = ro + rd * (fa + (float(i) + fj) * fdt);
              vec2 q = (p.xz - uFogC.xy) / uFogC.zw; float d = uFog.x * exp(-max(p.y, 0.0) / uFog.y) * exp(-dot(q, q)) * (0.6 + 0.8 * vn(p * vec3(2.2, 5.0, 2.2) + vec3(uTime * 0.05, 0.0, 0.0)));
              fogL += Tf * d * fdt * uFogCol; Tf *= exp(-d * fdt); } } }
        vec2 o = ro.xz - uVol.xy, dd = rd.xz; float a = dot(dd, dd), b = 2.0 * dot(o, dd), c = dot(o, o) - uVol.z * uVol.z, disc = b * b - 4.0 * a * c;
        if (disc <= 0.0 || a < 1e-6) { gl_FragColor = vec4(fogL, Tf); return; }
        float sq = sqrt(disc), t0 = max((-b - sq) / (2.0 * a), 0.0), t1 = min((-b + sq) / (2.0 * a), tmax);
        if (abs(rd.y) > 1e-4) { float ta = (uVolY.x - ro.y) / rd.y, tb = (uVolY.y - ro.y) / rd.y; t0 = max(t0, min(ta, tb)); t1 = min(t1, max(ta, tb)); }
        if (t1 <= t0) { gl_FragColor = vec4(fogL, Tf); return; }
        const int N = 22; float dt = (t1 - t0) / float(N), jit = h13(vec3(gl_FragCoord.xy, uTime * 60.0)), T = 1.0, L = 0.0;
        for (int i = 0; i < N; i++) {
          vec3 p = ro + rd * (t0 + (float(i) + jit) * dt);
          float h = p.y - uVolY.x; vec2 q = p.xz - uVol.xy + vec2(0.07 * sin(h * 5.0 + uTime * 0.4) + 0.06 * (vn(p * 3.0 + uTime * 0.1) - 0.5), -0.34 * smoothstep(0.9, 1.5, h)); float r2 = dot(q, q);
          float sig = mix(0.3, 0.2, smoothstep(0.3, 1.3, h));                               // a tall column
          // thin over the basin, thickest halfway up the column (reference: brightest y 380-480 px)
          float prof = (0.18 + 0.82 * smoothstep(0.25, 0.7, h)) * smoothstep(0.0, 0.07, h) * (1.0 - smoothstep(1.45, 1.85, h));
          float n = vn(p * vec3(15.0, 1.1, 15.0) + vec3(0.0, uTime * 0.35, 0.0)) * 0.65 + vn(p * vec3(34.0, 3.0, 34.0) + vec3(0.0, uTime * 0.8, 0.0)) * 0.35;
          float bill = vn(p * 2.4 - vec3(0.0, uTime * 0.07, 0.0));
          float dens = exp(-r2 / (sig * sig)) * prof * (0.06 + 1.9 * n * n * n) * (0.5 + 0.9 * bill);
          dens += exp(-pow(h / 0.05, 2.0)) * exp(-r2 / 0.1) * 0.15;                        // a little glow pooling where the blade enters
          L += T * dens * dt; T *= exp(-dens * dt * uVolY.z);
        }
        gl_FragColor = vec4(L * uVol.w * vec3(1.0, 0.8, 0.56) * Tf + fogL, T * Tf);
      }`,{tD:{value:null},uInvProj:{value:new H},uCamWorld:{value:new H},uCamPos:{value:new V},uTime:{value:0},uVol:{value:new B},uVolY:{value:new V},uFog:{value:new R(0,.2)},uFogC:{value:new B(0,0,1,1)},uFogCol:{value:new V(.05,.055,.068)}}),dofPre:o(`varying vec2 vUv; uniform sampler2D tC, tD; uniform float uNear, uFar, uFD, uFB, uFF;
      float lz(float d){ float z = d*2.0-1.0; return 2.0*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
      void main(){ float d = texture2D(tD, vUv).x; float z = lz(d);
        float k = d > 0.99995 ? 1.0 : max(smoothstep(uFD + 0.35, uFD + uFB, z), 0.75 * smoothstep(uFD - 0.9, uFD - 0.9 - uFF, z));
        vec3 c = texture2D(tC, vUv).rgb; if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0); c = min(c, vec3(24.0));
        gl_FragColor = vec4(c * k, k); }`,{tC:{value:null},tD:{value:null},uNear:{value:.1},uFar:{value:100},uFD:{value:8},uFB:{value:3},uFF:{value:3}}),bokPre:o(`varying vec2 vUv; uniform sampler2D tC, tD; uniform vec2 uTx; uniform float uNear, uFar, uFD, uFR, uK, uMaxR;
      float lz(float d){ float z = d*2.0-1.0; return 2.0*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
      float coc(vec2 uv){ float d = texture2D(tD, uv).x; if (d > 0.99995) return 1.0; float z = lz(d);
        return clamp(max(abs(z - uFD) - uFR, 0.0) / z * uK, 0.0, 1.0); }
      // (clamped low: a lone HDR spike, like a highlight on the guard's edge, would
      // otherwise be scattered by the spiral into a spray of dots)
      vec3 col(vec2 uv){ vec3 c = texture2D(tC, uv).rgb; if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0); float l = max(c.r, max(c.g, c.b)); return c * min(1.0, 1.3 / max(l, 1e-4)); }
      void main(){
        vec3 acc = vec3(0.0); float cs = 0.0, w = 0.0;
        // four texel centres of the 4x4 block on a rotated grid, colour and depth from the
        // same texel (a tap between texels blended the sculpture's colour into the blur)
        const vec2 G0 = vec2(-1.5, -0.5), G1 = vec2(0.5, -1.5), G2 = vec2(1.5, 0.5), G3 = vec2(-0.5, 1.5);
        for (int i = 0; i < 4; i++) {
          vec2 uv = vUv + (i == 0 ? G0 : i == 1 ? G1 : i == 2 ? G2 : G3) * uTx;
          float c = coc(uv) * uMaxR, k = smoothstep(0.6, 1.6, c) * step(1e-7, texture2D(tD, uv).x);   // (not where the card hides it)
          acc += col(uv) * k; cs += c * k; w += k;
        }
        gl_FragColor = w > 1e-3 ? vec4(acc / w, cs / w) : vec4(0.0); }`,{tC:{value:null},tD:{value:null},uTx:{value:new R},uNear:{value:.1},uFar:{value:100},uFD:{value:9},uFR:{value:1.2},uK:{value:1.6},uMaxR:{value:30}}),bokeh:o(`varying vec2 vUv; uniform sampler2D tP, tC; uniform vec2 uTx; uniform float uMaxR;
      vec3 col(vec2 uv){ vec3 c = texture2D(tC, uv).rgb; if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0); float l = max(c.r, max(c.g, c.b)); return c * min(1.0, 1.3 / max(l, 1e-4)); }
      void main(){
        // a gather of the out-of-focus background only: anything in focus (the sculpture)
        // is left out, so it never smears a halo into the blur round its silhouette
        vec3 acc = vec3(0.0); float tot = 0.0;
        const int N = 40; const float GA = 2.39996323;
        for (int i = 0; i < N; i++) {
          float t = (float(i) + 0.5) / float(N);
          float r = sqrt(t) * uMaxR;                    // uniform over the disc, in full-res px
          vec4 s = texture2D(tP, vUv + vec2(cos(float(i) * GA), sin(float(i) * GA)) * uTx * r);
          float m = smoothstep(r - 1.5, r + 1.5, s.a) * smoothstep(0.6, 1.6, s.a);   // (sharp samples excluded)
          acc += s.rgb * m; tot += m;
        }
        gl_FragColor = vec4(tot > 1e-3 ? acc / tot : col(vUv), 1.0); }`,{tP:{value:null},tC:{value:null},uTx:{value:new R},uMaxR:{value:30}}),dofDown:o(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uTx;
      void main(){ vec4 s = texture2D(tC, vUv)*4.0;
        s += texture2D(tC, vUv + uTx*vec2(-1,-1)) + texture2D(tC, vUv + uTx*vec2(1,-1)) + texture2D(tC, vUv + uTx*vec2(-1,1)) + texture2D(tC, vUv + uTx*vec2(1,1));
        gl_FragColor = s/8.0; }`,{tC:{value:null},uTx:{value:new R}}),dofUp:o(`varying vec2 vUv; uniform sampler2D tC; uniform vec2 uTx;
      void main(){ vec4 s = texture2D(tC, vUv + uTx*vec2(-2,0)) + texture2D(tC, vUv + uTx*vec2(2,0)) + texture2D(tC, vUv + uTx*vec2(0,-2)) + texture2D(tC, vUv + uTx*vec2(0,2));
        s += (texture2D(tC, vUv + uTx*vec2(-1,-1)) + texture2D(tC, vUv + uTx*vec2(1,-1)) + texture2D(tC, vUv + uTx*vec2(-1,1)) + texture2D(tC, vUv + uTx*vec2(1,1)))*2.0;
        gl_FragColor = s/12.0; }`,{tC:{value:null},uTx:{value:new R}}),comp:o(`varying vec2 vUv;
      uniform sampler2D tC, tD, tBloom, tBlur, tAO, tVol, tDof; uniform float uAOK, uVolOn, uDofBg, uFD, uFB, uFF, uFR, uCK;
      uniform vec2 uTx; uniform float uNear, uFar;
      uniform vec3 uHaze;
      uniform float uHazeK, uHazeStart, uBloomK, uExposure, uFocus, uFocusRange, uDof, uVig, uGrain, uTime, uSat, uContrast, uWarm, uLift, uFxaa;
      uniform vec3 uShadowTint, uHighTint; uniform float uTM, uShoulder;
      vec3 soft(vec3 c){ // linear toe, soft shoulder from uShoulder up
        float p = max(c.r, max(c.g, c.b)); if (p <= uShoulder) return c;
        float d = 1.0 - uShoulder; float np = 1.0 - d * d / (p + d - uShoulder);
        vec3 o = c * (np / p); float g = 1.0 - 1.0 / (0.15 * (p - np) + 1.0); return mix(o, vec3(np), g); }
      vec3 RRT(vec3 v){ vec3 a = v*(v+0.0245786)-0.000090537; vec3 b = v*(0.983729*v+0.4329510)+0.238081; return a/b; }
      vec3 aces(vec3 c){ const mat3 i = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777);
        const mat3 o = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
        c *= 1.0/0.6; c = i*c; c = RRT(c); c = o*c; return clamp(c,0.0,1.0); }
      vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(max(c, vec3(0.0)), vec3(1.0/2.4))-0.055, step(0.0031308, c)); }
      float lz(float d){ float z = d*2.0-1.0; return 2.0*uNear*uFar/(uFar+uNear - z*(uFar-uNear)); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      float luma(vec3 c){ return dot(c/(1.0+c), vec3(.299,.587,.114)); }
      vec3 fetch(vec2 uv){ vec3 c = texture2D(tC, uv).rgb; return (any(isnan(c)) || any(isinf(c))) ? vec3(0.0) : min(c, vec3(200.0)); }
      // ---- the scan: a Death Stranding pulse in fire. A sphere grows from the
      // grace in the font (R = K t^e); the world is dark ahead of it and fades
      // up behind it; on the sculpture, a wire of world-space contours and
      // meridians round the blade plus the silhouettes, one device pixel wide,
      // glows white-gold at the front and cools to embers as the pulse moves on.
      uniform mat4 uInvProjS, uCamWorldS; uniform vec4 uScanO, uScanP, uScanK, uSculpt, uLensP; uniform vec2 uLensUV;
      uniform sampler2D tWire; uniform float uWireOn;
      vec3 wpos(vec2 uv, float d){ vec4 v = uInvProjS * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w; return (uCamWorldS * vec4(v.xyz, 1.0)).xyz; }
      float h13s(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float vn3s(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(h13s(i), h13s(i + vec3(1,0,0)), f.x), mix(h13s(i + vec3(0,1,0)), h13s(i + vec3(1,1,0)), f.x), f.y),
                   mix(mix(h13s(i + vec3(0,0,1)), h13s(i + vec3(1,0,1)), f.x), mix(h13s(i + vec3(0,1,1)), h13s(i + vec3(1,1,1)), f.x), f.y), f.z); }
      // lines at the integers of x, antialiased across one device pixel; faded
      // out where they would crowd closer than ~4 px (grazing angles, far away)
      // (a triangle filter one pixel either side: a 1 px line, antialiased; a flat
      // plateau, where the level never changes, is never a line)
      float hair(float x){ float w = fwidth(x); float f = abs(fract(x + 0.5) - 0.5);
        return (1.0 - clamp(f / max(w, 1e-6), 0.0, 1.0)) * (1.0 - smoothstep(0.09, 0.2, w)) * step(1e-5, w); }
      vec3 fireC(float k){ return mix(mix(vec3(0.30, 0.025, 0.004), vec3(1.0, 0.30, 0.035), smoothstep(0.0, 0.45, k)), vec3(1.0, 0.86, 0.56), smoothstep(0.55, 1.0, k)); }
      // the front: a line ~1.5 px wide wherever the sphere cuts a surface, white-hot
      // at its core with an orange edge; behind it a low red glow
      vec3 frontLine(float dd, float k, float px){ float q = dd / px;   // (px: fwidth(dd), taken outside any branch)
        k *= step(abs(dd), 0.06);            // (at a depth step fwidth spikes: only near the real front)
        float hot = uScanP.x > 0.5 ? 1.0 : 0.72;          // (a hover pulse runs cinder orange, not white)
        return (fireC(hot) * exp(-q * q * 1.6) + fireC(0.62) * exp(-q * q * 0.35) * 0.55) * k
             + fireC(0.32) * exp(-max(-dd, 0.0) * 9.0) * step(dd, 0.0) * 0.16 * k; }
      // the front's radius: a steady walk out of the font (v m/s until t1), then
      // an accelerating run out into the plaza (+ K2 (t - t1)^e2); and its inverse
      float scanR(float t){ return t < uScanK.y ? uScanK.x * t : uScanK.x * uScanK.y + uScanK.z * pow(t - uScanK.y, uScanK.w); }
      float scanT(float D){ float D1 = uScanK.x * uScanK.y; return D < D1 ? D / uScanK.x : uScanK.y + pow((D - D1) / uScanK.z, 1.0 / uScanK.w); }
      vec4 scan(vec3 c, float d, bool sky){
        vec3 P = wpos(vUv, d);
        // the sky has no depth: put it on a dome 26 m out, so the front sweeps across it too
        if (sky) { vec3 cp = uCamWorldS[3].xyz; P = cp + normalize(P - cp) * 26.0; }
        float t = uScanP.w;
        vec2 ax = P.xz - uSculpt.xy; float rr = length(ax);
        float m = sky ? 0.0 : (1.0 - smoothstep(uSculpt.z * 0.9, uSculpt.z, rr)) * smoothstep(0.1, 0.16, P.y) * (1.0 - smoothstep(uSculpt.w, uSculpt.w + 0.15, P.y));
        // (the wire itself is the sculpture's own mesh, drawn by wire.js into tWire)
        vec3 o = c; float boost = 0.0;
        if (uScanP.y > 0.5) {
          float D = length(P - uScanO.xyz);
          // a living front, not a torn one (only the sculpture reads it: everything that
          // uses the displaced distance is weighted by m, so the rest skips the noise)
          if (m > 0.0) D += (vn3s(P * 2.6 + vec3(0.0, -t * 0.7, 0.0)) - 0.5) * 0.1 + (vn3s(P * 9.0 + t * 1.3) - 0.5) * 0.025;
          float R = scanR(max(t, 0.0)), dd = D - R;                    // > 0 ahead of the front
          float age = t - scanT(D);                                   // seconds since the front passed here
          // the sculpture is revealed crisply behind its burning front; the plaza fades up
          // softly (feathered and dithered, with a faint trace ahead), so no stair or ledge
          // pops out of the black as a hard silhouette
          float dz = h13s(vec3(gl_FragCoord.xy, 3.0)) - 0.5;
          float litS = smoothstep(0.1, 0.95, age);
          // the plaza's reveal is timed by where the pixel's ray meets the ground (a dome
          // above the horizon), not by its own depth: smooth on screen, so a near step
          // can never stand out black against the wall behind it
          vec3 cp = uCamWorldS[3].xyz, rd = normalize(P - cp), o_bg = vec3(0.0);
          float tg = rd.y < -1e-3 ? (0.0 - cp.y) / rd.y : 1e4;
          float Dg = min(length(cp + rd * min(tg, 200.0) - uScanO.xyz), 40.0), Dd = length(cp + rd * 26.0 - uScanO.xyz);
          float Db = mix(Dg, Dd, smoothstep(-0.06, 0.03, rd.y));
          float ageB = t - scanT(Db);
          float litB = mix(0.06, 1.0, smoothstep(-0.2, 1.0, ageB + dz * 0.1));
          // the plaza gets no wire, only a faint ember ellipse where the front crosses the
          // ground (drawn on the smooth ground distance, so it never breaks into fragments)
          // (no line on the floor: wire and fire lines stay on the card and the sculpture)
          float lit = mix(1.0, max(mix(litB, litS, m), smoothstep(0.5, 0.12, length(P - uScanO.xyz)) * 0.9), uScanP.x);   // (the grace glows from the first frame)
          o = c * lit + o_bg;
          // the front: a thin burning line where the sphere cuts every surface
          // (a ring across the ground near the altar, a band up the steel)
          float near = (sky ? 0.0 : 1.0) * (1.0 - smoothstep(2.0, 3.2, length(P - uScanO.xyz)));
          float px = max(fwidth(dd), 1e-5);
          // (everything below is weighted by m: the plaza, most of the frame, skips it)
          if (m > 0.0) {
            o += frontLine(dd, near * m * (uScanP.x > 0.5 ? 1.0 : 1.0 - smoothstep(0.6, 1.05, D)), px);   // the sculpture burns at the front
            // the front glows: a soft band on the sculpture, white-hot at the line and
            // cooling through orange to red over ~0.15 s behind it (min(), not max():
            // exp(dd*14) overflows ahead of the front and 0*inf is NaN, which rendered black)
            float ab = max(age, 0.0);
            o += fireC(1.0 - ab * 5.0) * exp(min(dd, 0.0) * 7.0) * step(dd, 0.0) * exp(-ab * 7.0) * m * 0.28;
          }
          float band = 0.0;
          // the wire on the sculpture, lit by the front and cooling behind it
          // cinders crawling up the surfaces just behind the front
          float sp = 0.0;
          if (m > 0.0 && age > 0.0 && age < 3.5) {
            vec3 q = P * 30.0 + vec3(0.0, -t * 3.0, 0.0); vec3 id = floor(q); float h1 = h13s(id);
            sp = step(0.955, h1) * smoothstep(0.34, 0.06, length(fract(q) - 0.5 - (vec3(h13s(id + 1.7), h13s(id + 2.3), h13s(id + 3.1)) - 0.5) * 0.4));
            o += fireC(0.7 + 0.3 * h1) * sp * m * exp(-age * 2.2) * (0.55 + 0.45 * sin(t * 23.0 + h1 * 60.0)) * 1.4;
          }
          boost = band * 0.45 + sp * m * step(0.0, age) * exp(-age * 2.2) * 0.6;   // the wire stays a clean hairline: no bloom
        }
        if (uLensP.y > 0.001 && m > 0.001) {
          // the pointer over the sculpture: a sphere of wire round the point under it
          float dl = texture2D(tD, uLensUV).x;
          vec3 L = wpos(uLensUV, dl);
          float lr = length(P - L);
          float lens = (1.0 - smoothstep(uLensP.x * 0.3, uLensP.x, lr)) * uLensP.y * m * step(dl, 0.99995);   // (a soft falloff, no hard edge)
          o = mix(o, o * 0.35, lens * 0.7);                                     // the steel and wood dim under it (the wire burns in, from tWire)
          vec3 q = P * 34.0 + vec3(0.0, -t * 2.2, 0.0); vec3 id = floor(q); float h1 = h13s(id);
          float sp = step(0.965, h1) * smoothstep(0.3, 0.06, length(fract(q) - 0.5));
          o += fireC(0.85) * sp * lens * (0.5 + 0.5 * sin(t * 19.0 + h1 * 40.0));
          boost += sp * lens * 0.6;
        }
        // the sculpture's mesh as wire (wire.js): one device pixel, lit, over the reveal
        if (uWireOn > 0.5) { vec3 wc = texture2D(tWire, vUv).rgb; o += wc * 1.35; boost += max(wc.r, max(wc.g, wc.b)) * 0.12; }
        return vec4(o, boost);
      }
      void main(){
        float d = texture2D(tD, vUv).x;
        if (d <= 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); return; }   // under the card (stamped at the near plane): never seen
        vec3 c = fetch(vUv);
        if (uFxaa > 0.5) {
          float lC = luma(c), lN = luma(fetch(vUv + vec2(0.0, uTx.y))), lS = luma(fetch(vUv - vec2(0.0, uTx.y)));
          float lE = luma(fetch(vUv + vec2(uTx.x, 0.0))), lW = luma(fetch(vUv - vec2(uTx.x, 0.0)));
          float rng = max(max(lN,lS),max(max(lE,lW),lC)) - min(min(lN,lS),min(min(lE,lW),lC));
          if (rng > 0.05) { vec2 dir = normalize(vec2(-(lN-lS), (lE-lW)) + 1e-5);
            vec3 a = fetch(vUv + dir*uTx*0.75) + fetch(vUv - dir*uTx*0.75);
            c = mix(c, a*0.5, clamp(rng*3.0, 0.0, 0.6)); }
        }
        float z = lz(d); bool sky = d > 0.99995;
        if (!sky && uAOK > 0.0) { float ao = texture2D(tAO, vUv).r; c *= mix(1.0, ao, uAOK); }
        if (uDofBg > 0.5) {
          // portrait lens: the blur grows with distance from the focal plane
          float k = sky ? 1.0 : clamp(max(abs(z - uFD) - uFR, 0.0) / z * uCK, 0.0, 1.0);
          vec2 bt = uTx * 2.0;                       // a tent over the quarter-res bokeh
          vec3 bk = (texture2D(tDof, vUv + vec2(-bt.x, -bt.y)).rgb + texture2D(tDof, vUv + vec2(bt.x, -bt.y)).rgb
                   + texture2D(tDof, vUv + vec2(-bt.x, bt.y)).rgb + texture2D(tDof, vUv + vec2(bt.x, bt.y)).rgb) * 0.25;
          c = mix(c, bk, smoothstep(0.03, 0.22, k));
        } else {
        float coc = sky ? 1.0 : smoothstep(0.0, 1.0, max(z - uFocus, 0.0)/uFocusRange);
        c = mix(c, texture2D(tBlur, vUv).rgb, clamp(coc*uDof, 0.0, 1.0));
        }
        if (uVolOn > 0.5) { vec4 V = texture2D(tVol, vUv); c = c * V.a + V.rgb; }
        if (!sky) { float f = 1.0 - exp(-uHazeK * max(z - uHazeStart, 0.0)); c = mix(c, uHaze, f); }
        else c = mix(c, uHaze, 0.6);
        c += texture2D(tBloom, vUv).rgb * uBloomK;
        c *= uExposure;
        c = uTM > 0.5 ? soft(c) : aces(c);
        float L = dot(c, vec3(.2126,.7152,.0722));
        c *= mix(uShadowTint, vec3(1.0), smoothstep(0.0, 0.35, L));
        c *= mix(vec3(1.0), uHighTint, smoothstep(0.3, 0.9, L));
        c += uLift * vec3(0.30, 0.34, 0.42) * (1.0 - smoothstep(0.0, 0.25, L)) * 0.05;
        c = mix(vec3(L), c, uSat);
        c = clamp((c - 0.5) * uContrast + 0.5, 0.0, 1.0);
        vec2 q = vUv - 0.5; c *= 1.0 - uVig * smoothstep(0.2, 0.9, dot(q, q) * 2.0);
        float boost = 0.0;
        #ifdef SCAN
        if (uScanP.y > 0.5 || uLensP.y > 0.001) { vec4 s = scan(c, d, sky); c = clamp(s.rgb, 0.0, 1.0); boost = clamp(s.a, 0.0, 1.0); }
        #endif
        c = toSRGB(c);
        if (uGrain > 0.0) c += (h(vUv*1731.0 + fract(uTime)*17.0) - 0.5) * uGrain;
        c += (h(vUv.yx*997.0 + 3.1) - 0.5) / 255.0;
        // alpha carries the fire's glow to the card (backdrop): 1 is none
        gl_FragColor = vec4(c, 1.0 - boost * 0.75);
      }`,{tC:{value:null},tD:{value:null},tBloom:{value:null},tBlur:{value:null},tAO:{value:null},uAOK:{value:0},tVol:{value:null},uVolOn:{value:0},tDof:{value:null},uDofBg:{value:0},uFD:{value:8},uFB:{value:3},uFF:{value:3},uFR:{value:1.2},uCK:{value:1.6},uTx:{value:new R},uNear:{value:.1},uFar:{value:100},uHaze:{value:new U(.05,.06,.08)},uHazeK:{value:0},uHazeStart:{value:0},uBloomK:{value:.06},uExposure:{value:1},uFocus:{value:10},uFocusRange:{value:10},uDof:{value:0},uVig:{value:.3},uGrain:{value:.03},uTime:{value:0},uSat:{value:1},uContrast:{value:1},uWarm:{value:0},uLift:{value:.5},uFxaa:{value:1},uShadowTint:{value:new V(.94,.98,1.08)},uTM:{value:1},uShoulder:{value:.6},uHighTint:{value:new V(1.04,1,.95)},uInvProjS:{value:new H},uCamWorldS:{value:new H},uScanO:{value:new B},uScanP:{value:new B},uScanK:{value:new B(1,1e3,1,1)},uSculpt:{value:new B(0,0,1.9,4.45)},uLensP:{value:new B(.36,0,0,0)},uLensUV:{value:new R(.5,.5)},tWire:{value:null},uWireOn:{value:0}})};c.compScan=new ni({vertexShader:t,fragmentShader:c.comp.fragmentShader,uniforms:c.comp.uniforms,defines:{SCAN:1},depthTest:!1,depthWrite:!1,toneMapped:!1});let l=null,u=1;function d(e,t){if(u=e*t>25e5?2:1,l&&l.w===e&&l.h===t)return l;l&&f(l);let n=new Ht(e,t,{type:_,samples:globalThis.__SHRINE_MSAA??4});return n.depthTexture=new _a(e,t,h),l={w:e,h:t,scene:n,bloomD:[1,2,3,4,5,6].map(n=>s(e>>n,t>>n)),bloomU:[1,2,3,4,5].map(n=>s(e>>n,t>>n)),blurA:s(e>>2,t>>2),blurB:s(e>>2,t>>2),aoA:s(e>>u,t>>u),aoB:s(e>>u,t>>u),vol:s(e>>u,t>>u),dofD:[1,2,3,4,5,6].map(n=>s(e>>n,t>>n)),dofU:[1,2,3,4,5].map(n=>s(e>>n,t>>n)),bok:s(e>>2,t>>2),bokP:new Ht(Math.max(2,e>>2),Math.max(2,t>>2),{type:_,depthBuffer:!1,minFilter:i,magFilter:i}),wire:new Ht(e,t,{samples:4,depthBuffer:!1})},l}function f(e){e.scene.depthTexture.dispose(),e.scene.dispose(),[...e.bloomD,...e.bloomU,...e.dofD,...e.dofU,e.bok,e.bokP,e.blurA,e.blurB,e.aoA,e.aoB,e.vol,e.wire].forEach(e=>e.dispose())}function p(t,i){n.material=t,e.setRenderTarget(i),e.render(r,a)}function m(t,i,o={},s=0,l=null,u=null){let f=u||e.getDrawingBufferSize(new R),m=d(f.x,f.y);e.setRenderTarget(m.scene),e.setClearColor(0,1),e.clear();let h=e.autoClear;e.autoClear=!1,o.occlude&&o.occlude(),e.render(t,i),e.autoClear=h,c.bright.uniforms.tC.value=m.scene.texture,c.bright.uniforms.uTh.value=o.bloomTh??1,c.bright.uniforms.uKnee.value=o.bloomKnee??.6,p(c.bright,m.bloomD[0]);let g=m.bloomD.length;for(let e=1;e<g;e++)c.down.uniforms.tC.value=m.bloomD[e-1].texture,c.down.uniforms.uTx.value.set(1/m.bloomD[e-1].width,1/m.bloomD[e-1].height),p(c.down,m.bloomD[e]);let _=m.bloomD[g-1];for(let e=g-2;e>=0;e--)c.up.uniforms.tC.value=_.texture,c.up.uniforms.tAdd.value=m.bloomD[e].texture,c.up.uniforms.uAddK.value=1,c.up.uniforms.uTx.value.set(.5/_.width,.5/_.height),p(c.up,m.bloomU[e]),_=m.bloomU[e];let v=!1;if(o.wire&&o.scan&&(o.scan.on||o.scan.lens>.001)){let t=o.wire.uniforms,n=o.scan;t.tD.value=m.scene.depthTexture,t.uRes.value.set(m.w,m.h),t.uNear.value=i.near,t.uFar.value=i.far,t.uInvProj.value.copy(i.projectionMatrixInverse),t.uCamWorld.value.copy(i.matrixWorld),t.uTime.value=s,t.uOn.value=+!!n.on,t.uT.value=n.t,t.uHide.value=n.hide,t.uCool.value=n.cool??1.5,t.uK.value.set(n.v,n.t1,n.K2,n.e2),t.uO.value.copy(n.o),t.uLens.value.set(n.lensUV.x,n.lensUV.y,n.lens>.001?n.lens:0,n.lensR??.58),e.setRenderTarget(m.wire),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(o.wire.scene,i),e.setClearColor(0,1),v=!0}let y=!!o.dofBg;if(y){let e=c.bokPre.uniforms;e.tC.value=m.scene.texture,e.tD.value=m.scene.depthTexture,e.uNear.value=i.near,e.uFar.value=i.far,e.uFD.value=o.focus,e.uFR.value=o.focusRange??1.2,e.uK.value=o.cocK??1.6,e.uMaxR.value=(o.bokehR??.018)*m.h,e.uTx.value.set(1/m.w,1/m.h),p(c.bokPre,m.bokP);let t=c.bokeh.uniforms;t.tP.value=m.bokP.texture,t.tC.value=m.scene.texture,t.uMaxR.value=e.uMaxR.value,t.uTx.value.copy(e.uTx.value),p(c.bokeh,m.bok),m.dofOut=m.bok}let b=y?0:o.dof??0;b>0&&(c.down.uniforms.tC.value=m.scene.texture,c.down.uniforms.uTx.value.set(2/m.w,2/m.h),p(c.down,m.blurA),c.down.uniforms.tC.value=m.blurA.texture,c.down.uniforms.uTx.value.set(1/m.blurA.width,1/m.blurA.height),p(c.down,m.blurB),c.down.uniforms.tC.value=m.blurB.texture,p(c.down,m.blurA),c.down.uniforms.tC.value=m.blurA.texture,p(c.down,m.blurB),c.down.uniforms.tC.value=m.blurB.texture,p(c.down,m.blurA));let x=o.ao??0;if(x>0){let e=c.ao.uniforms;e.tD.value=m.scene.depthTexture,e.uInvProj.value.copy(i.projectionMatrixInverse),e.uProj.value.copy(i.projectionMatrix),e.uRadius.value=o.aoRadius??.5,e.uIntensity.value=o.aoIntensity??1.2,e.uRes.value.set(m.aoA.width,m.aoA.height),p(c.ao,m.aoA);let t=c.aoBlur.uniforms;t.tD.value=m.scene.depthTexture,t.uNear.value=i.near,t.uFar.value=i.far,t.uTx.value.set(1/m.aoA.width,1/m.aoA.height),t.tA.value=m.aoA.texture,t.uDir.value.set(1,0),p(c.aoBlur,m.aoB),t.tA.value=m.aoB.texture,t.uDir.value.set(0,1),p(c.aoBlur,m.aoA)}let S=o.vol;if(S){let e=c.vol.uniforms;e.tD.value=m.scene.depthTexture,e.uInvProj.value.copy(i.projectionMatrixInverse),e.uCamWorld.value.copy(i.matrixWorld),e.uCamPos.value.setFromMatrixPosition(i.matrixWorld),e.uTime.value=s,e.uVol.value.set(S.x,S.z,S.r,S.k),e.uVolY.value.set(S.y0,S.y1,S.ext),S.fog?(e.uFog.value.set(S.fog.k,S.fog.h),e.uFogC.value.set(S.fog.x,S.fog.z,S.fog.rx,S.fog.rz),e.uFogCol.value.set(...S.fog.col)):e.uFog.value.x=0,p(c.vol,m.vol)}e.setRenderTarget(l);let C=c.comp.uniforms;C.tVol.value=m.vol.texture,C.uVolOn.value=+!!S,C.uDofBg.value=+!!y,y&&(C.tDof.value=m.dofOut.texture,C.uFD.value=o.focus,C.uFR.value=o.focusRange??1.2,C.uCK.value=o.cocK??1.6),C.tC.value=m.scene.texture,C.tD.value=m.scene.depthTexture,C.tBloom.value=m.bloomU[0].texture,C.tBlur.value=m.blurA.texture,C.tAO.value=m.aoA.texture,C.uAOK.value=x,C.uTx.value.set(1/m.w,1/m.h),C.uNear.value=i.near,C.uFar.value=i.far,C.uHaze.value.set(o.haze??921878).convertSRGBToLinear(),C.uHazeK.value=o.hazeK??0,C.uHazeStart.value=o.hazeStart??0,C.uBloomK.value=o.bloom??.08,C.uExposure.value=o.exposure??1,C.uFocus.value=o.focus??10,C.uFocusRange.value=o.focusRange??10,C.uDof.value=b,C.uVig.value=o.vignette??.35,C.uGrain.value=o.grain??.025,C.uTime.value=s,C.uSat.value=o.sat??1,C.uContrast.value=o.contrast??1,C.uLift.value=o.lift??.5,o.shadowTint&&C.uShadowTint.value.set(...o.shadowTint),o.highTint&&C.uHighTint.value.set(...o.highTint),C.uFxaa.value=o.fxaa===!1?0:1,C.uTM.value=o.tm??1,C.uShoulder.value=o.shoulder??.6;let w=o.scan;C.uScanP.value.y=0,C.uLensP.value.y=0,C.uWireOn.value=+!!v,C.tWire.value=m.wire.texture,w&&(C.uInvProjS.value.copy(i.projectionMatrixInverse),C.uCamWorldS.value.copy(i.matrixWorld),w.on&&(C.uScanO.value.set(w.o.x,w.o.y,w.o.z,0),C.uScanK.value.set(w.v,w.t1,w.K2,w.e2),C.uScanP.value.set(w.hide,1,w.cool??1.6,w.t)),w.lens>.001&&(C.uLensP.value.set(w.lensR??.36,w.lens,0,0),C.uLensUV.value.set(w.lensUV.x,w.lensUV.y),C.uScanP.value.w=w.t),w.sculpt&&C.uSculpt.value.copy(w.sculpt)),n.material=w&&(w.on||w.lens>.001)?c.compScan:c.comp,e.render(r,a)}function g(t=4){if(!l)return null;let n=l.w,r=l.h,i=new Uint16Array(n*r*4);e.readRenderTargetPixels(l.scene,0,0,n,r,i);let a=xr.fromHalfFloat,o=[];for(let e=0;e<t;e++){let s=[];for(let o=Math.floor(r*(t-1-e)/t);o<Math.floor(r*(t-e)/t);o+=3)for(let e=0;e<n;e+=3){let t=(o*n+e)*4;s.push(.2126*a(i[t])+.7152*a(i[t+1])+.0722*a(i[t+2]))}s.sort((e,t)=>e-t),o.push([.1,.5,.9,.99].map(e=>+s[Math.floor(e*(s.length-1))].toFixed(3)))}return o}return{render:m,stats:g,reset:()=>{l&&f(l),l=null},materials:Object.values(c)}}function mp(e,t,{len:n,wid:r,pitch:i,arch:a,fold:o,twist:s=0,segs:c=12,cols:l=4,taperBase:u=.15}){let d=e.pos.length/3,f=[],p=[],m=i,h=new V,g=n/c;for(let e=0;e<=c;e++)f.push(h.clone()),p.push(new V(0,Math.cos(m),Math.sin(m))),h.addScaledVector(p[e],g),m+=a/c;let _=new V;for(let i=0;i<=c;i++){let a=i/c,u=p[i],d=new V(0,-u.z,u.y),m=s*a;for(let s=0;s<=l;s++){let c=s/l,u=(c-.5)*r,p=o*Math.abs(c-.5)*2;_.set(u*Math.cos(m),0,0).addScaledVector(d,p*r*.5+u*Math.sin(m)).add(f[i]),_.applyMatrix4(t),e.pos.push(_.x,_.y,_.z),e.uv.push(c,a),e.sway.push(a*n)}}for(let t=0;t<c;t++)for(let n=0;n<l;n++){let r=d+t*(l+1)+n,i=r+1,a=r+l+1,o=a+1;e.idx.push(r,i,a,i,o,a)}}function hp(e,t,n,{color:r=16777215,rough:i=.55,sway:a=.03,name:o=`leaves`}={}){let s=new Pr;s.setAttribute(`position`,new W(e.pos,3)),s.setAttribute(`uv`,new W(e.uv,2)),s.setAttribute(`aSway`,new W(e.sway,1)),s.setIndex(e.idx),s.computeVertexNormals();let c={value:0},l=new K({map:t,normalMap:n,normalScale:new R(.8,.8),alphaTest:.45,side:2,roughness:i,color:r,envMapIntensity:.35});l.onBeforeCompile=e=>{e.uniforms.uTime=c,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aSway; uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        { vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz; float s = aSway * aSway;
          transformed.x += (sin(uTime * 1.3 + wp.x * 1.7 + wp.z) * 0.6 + sin(uTime * 2.9 + wp.y * 3.0) * 0.4) * ${a.toFixed(3)} * s;
          transformed.z += cos(uTime * 1.1 + wp.x * 2.3) * ${(a*.7).toFixed(3)} * s; }`),e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ float tip = smoothstep(0.72, 1.0, vMapUv.y); diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.92, 1.02, 0.86), diffuseColor.rgb * vec3(1.18, 1.04, 0.55), tip * 0.55); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float fr = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0);
  totalEmissiveRadiance += diffuseColor.rgb * vec3(0.55, 0.8, 0.32) * (0.04 + 0.16 * fr + (gl_FrontFacing ? 0.0 : 0.06)); }`)},l.customProgramCacheKey=()=>`leaf`+a;let u=new G(s,l);return u.castShadow=!0,u.receiveShadow=!0,u.name=o,u.customDepthMaterial=new qo({depthPacking:Le,map:t,alphaTest:.45}),u.userData.time=c,u}function gp(e,{x:t,y:n,z:r,height:i=1.5,crown:a=16,seed:o=3,reach:s=1,skew:c=.3,pot:l=!0,bush:u=!0,trunkDX:d=-.15,widK:f=1}){let p=tp(o),m=new ha,h=.6,g=n+(l?h:.3);if(l){let e=new K({color:7233622,roughness:.92,map:X.plaster_c,normalMap:X.plaster_n,normalScale:new R(.6,.6)}),i=new Xa(.28,.21,h-.06,28,4);i.translate(0,(h-.06)/2,0);let a=new G(i,e);a.position.set(t,n,r),m.add(a);let o=new G(new Xa(.3,.29,.07,28),e);o.position.set(t,n+h-.035,r),m.add(o);let s=new G(new Ya(.27,24),new K({color:1972242,roughness:1}));s.rotation.x=-Math.PI/2,s.position.set(t,n+h-.05,r),m.add(s);for(let e of[a,o,s])e.castShadow=!0,e.receiveShadow=!0}let _=t+d,v=[],y=new V(-.08+(p()-.5)*.08,0,(p()-.5)*.1);for(let e=0;e<=8;e++){let t=e/8;v.push(new V(_+y.x*t*t,g-.05+t*i,r+y.z*t*t))}let b=new Ea(v),x=new Go(b,48,1,10,!1),S=x.attributes.position,C=new V;for(let e=0;e<S.count;e++){let t=Math.floor(e/11)/48;b.getPointAt(t,C);let n=1+.14*Math.abs(Math.sin(t*i*24))**6,r=(.068-.018*t)*n,a=new V(S.getX(e),S.getY(e),S.getZ(e)).sub(C).normalize().multiplyScalar(r).add(C);S.setXYZ(e,a.x,a.y,a.z)}x.computeVertexNormals();let w=new G(x,new K({color:6969414,roughness:.85,map:X.bark_c,normalMap:X.bark_n}));w.castShadow=w.receiveShadow=!0,m.add(w);let T=b.getPointAt(1),E=vp();for(let e=0;e<a;e++){let t=e/a*Math.PI*2+p()*.35,n=e%5==0,r=s*(1+c*Math.sin(t)),i=(n?.8+p()*.2:1+p()*.35)*r;mp(E,yp(T.x,T.y-.04,T.z,t),{len:i,wid:(.44+p()*.1)*f,pitch:n?.2+p()*.2:.55+p()*.5,arch:n?.8:1.4+p()*.5,fold:-.34-p()*.2,twist:(p()-.5)*.5,segs:14,cols:4})}if(l)for(let e=0;e<Math.round(a*.3);e++){let e=Math.PI*(.7+p()*.6)+(p()-.5)*.4,t=(.55+p()*.2)*s;mp(E,yp(T.x,T.y-.12,T.z,e),{len:t,wid:.4+p()*.1,pitch:1+p()*.4,arch:1.2+p()*.5,fold:-.35,twist:(p()-.5)*.5,segs:12,cols:4})}let D=hp(E,X.frond_c,X.frond_n,{color:13811852,rough:.5,sway:.04,name:`palm`});m.add(D);let ee=[D];if(u){let e=vp();for(let n=0;n<15;n++){let i=n/15*Math.PI*2+p()*.5;mp(e,yp(t+(p()-.5)*.14,g-.04,r+(p()-.5)*.14,i),{len:.78+p()*.25,wid:.5+p()*.16,pitch:.35+p()*.55,arch:.9+p()*.6,fold:.14,twist:(p()-.5)*.5,segs:8,cols:6})}let n=hp(e,X.leafm_c,X.leafm_n,{color:8229992,rough:.45,sway:.02,name:`palmUnder`});m.add(n),ee.push(n)}return e.add(m),{group:m,meshes:ee,crownAt:T}}function _p(e,{x:t,y:n,z:r,w:i=1.1,seed:a=1,broad:o=22,split:s=5,tint:c=9411718,size:l=1}){let u=tp(a),d=new ha,f=vp(),p=vp();for(let e=0;e<o;e++){let e=u()*Math.PI*2,a=(u()-.5)*i*.55,o=(u()-.5)*i*.25;mp(f,yp(t+a,n,r+o,e),{len:(.5+u()*.35)*l,wid:(.13+u()*.05)*l,pitch:.1+u()*.55,arch:.8+u()*.9,fold:.18,twist:(u()-.5)*.8,segs:10,cols:2})}for(let e=0;e<s;e++){let e=u()*Math.PI*2,a=(u()-.5)*i*.5,o=(u()-.5)*i*.2;mp(p,yp(t+a,n,r+o,e),{len:(.55+u()*.2)*l,wid:(.55+u()*.15)*l,pitch:.35+u()*.4,arch:.9+u()*.5,fold:.12,twist:(u()-.5)*.4,segs:8,cols:6})}let m=hp(f,X.leafb_c,X.leafb_n,{color:c,rough:.45,sway:.02,name:`aspidistra`}),h=hp(p,X.leafm_c,X.leafm_n,{color:c,rough:.45,sway:.02,name:`philodendron`});return d.add(m,h),e.add(d),{group:d,meshes:[m,h]}}var vp,yp;function bp(e,{color:t=16777215,rough:n=1,normalScale:r=1,envK:i=.25}={}){return new K({color:t,map:X[e+`_c`],normalMap:X[e+`_n`],roughnessMap:X[e+`_r`],roughness:n,normalScale:new R(r,r),envMapIntensity:i})}function xp(e,t,n=wp,r=12){let i=.025,a=[],o=n.z0,s=0;a.push([o+.001,-.5],[o,0]);let c=(e,t)=>{a.length>2&&a.push([o,s]),a.push([o,s+e-i]),a.push([o-i*.35,s+e-i*.3]),a.push([o-i,s+e]),s+=e,o-=t};for(let e=0;e<n.n;e++)c(n.r,n.t);for(let e=0;e<(n.n2||0);e++)c(n.r2,n.t2);a.push([o-r,s]),a.push([o-r,-.5]);let l=new Io(new $a(a.map(([e,t])=>new R(-e,t))),{depth:t-e,bevelEnabled:!1,steps:1,curveSegments:1});return l.rotateY(Math.PI/2),l.translate(e,0,0),l.computeVertexNormals(),Qf(l,2.2),{geo:l,topY:s,topZ:o}}function Sp(e,{moss:t=1}={}){let n=e.onBeforeCompile,r=e.customProgramCacheKey();return e.onBeforeCompile=(r,i)=>{n&&n.call(e,r,i),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWW; varying vec3 vWN2;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
{ vec4 wwp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wwp = instanceMatrix * wwp;
#endif
vWW = (modelMatrix * wwp).xyz; vWN2 = normalize(mat3(modelMatrix) * objectNormal); }`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vWW; varying vec3 vWN2;
      float wH(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
      float wN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(wH(i),wH(i+vec2(1,0)),f.x),mix(wH(i+vec2(0,1)),wH(i+vec2(1,1)),f.x),f.y); }
      float wF(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*wN(p); p=p*2.03+7.1; a*=.5; } return s; }`).replace(`#include <map_fragment>`,`#include <map_fragment>
      { float up = clamp(vWN2.y, 0.0, 1.0);
        vec2 pl = up > 0.5 ? vWW.xz : vec2(vWW.x + vWW.z, vWW.y);
        // each block of stone has its own tone
        float blk = wH(floor(vec2(vWW.x * 0.9, vWW.y * 3.3 + vWW.z * 2.25)));
        diffuseColor.rgb *= 0.86 + 0.26 * blk;
        // treads worn pale and smooth down the middle of the flight
        float wear = up * smoothstep(3.2, 0.4, abs(vWW.x - 0.9)) * (0.6 + 0.4 * wF(pl * 1.3));
        diffuseColor.rgb *= 1.0 + 0.16 * wear;
        // grime collects where tread meets riser, and moss where it stays damp
        float corner = up * (1.0 - smoothstep(0.0, 0.11, fract((vWW.z + 5.608) / 0.444) * 0.444));
        float g = wF(pl * 3.1);
        diffuseColor.rgb *= 1.0 - 0.45 * corner * (0.55 + 0.45 * g);
        float moss = ${t.toFixed(2)} * corner * smoothstep(0.52, 0.72, g) * smoothstep(6.5, 1.5, vWW.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.08, 0.035), moss * 0.75);
        // hairline cracks
        float ck = 1.0 - smoothstep(0.0, 0.035, abs(wF(pl * 1.7 + 3.3) - 0.5));
        diffuseColor.rgb *= 1.0 - 0.35 * ck * smoothstep(0.35, 0.65, wN(pl * 0.8)); }`)},e.customProgramCacheKey=()=>r+`|weathered`+t,e.needsUpdate=!0,e}async function Cp(e,{anisotropy:t=8,card:n=!1}={}){let r=new ha;e.add(r);let i=wp,a=bp(`concrete`,{color:9409432,rough:1,normalScale:.5,envK:.2});a.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGW;
float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec2 sl = vec2(1.6, 1.1); vec2 cell = floor(vGW.xz / sl); vec2 f = fract(vGW.xz / sl);
        float jw = 0.012 / sl.x; float joint = 1.0 - smoothstep(0.0, jw, min(min(f.x, 1.0 - f.x) * sl.x / sl.y * 0.9, min(f.y, 1.0 - f.y)));
        diffuseColor.rgb *= 0.94 + 0.12 * hh(cell) * 0.0 + 0.1 * (hh(floor(vGW.xz / 5.0)) - 0.5);
        float mark = step(abs(vGW.z - (${(i.z0+.35).toFixed(2)})), 0.05) * (step(abs(vGW.x - 1.35), 0.14) + step(abs(vGW.x - 2.6), 0.12));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2), clamp(mark, 0.0, 1.0) * 0.35);`)};{let e=n?new Bo(80,30,1,1):new Bo(80,10,1,1);e.rotateX(-Math.PI/2),e.translate(0,0,n?-1.0199999999999996:-3.02),e.computeVertexNormals(),Qf(e,3.2);let t=new G(e,a);if(t.receiveShadow=!0,r.add(t),!n){let e=new Bo(80,12,1,1);e.rotateX(-Math.PI/2),e.translate(0,-.012,8.26),e.computeVertexNormals(),Qf(e,3.2,[1.3,0,.7]);let t=new G(e,bp(`steps2`,{color:7106166,rough:1,normalScale:.4,envK:.2}));t.receiveShadow=!0,r.add(t);let n=bp(`steps2`,{color:7105908,rough:1,normalScale:.3});for(let[e,t]of[[1.98,2.26]]){let i=new Jr(80,.014,t-e);i.translate(0,-.006,(e+t)/2),Qf(i,1.5);let a=new G(i,n);a.receiveShadow=!0,r.add(a)}}}let o=bp(`steps2`,{color:5066838,rough:1,normalScale:.4,envK:.25});o.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSW; varying vec3 vSN;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
{ vec4 swp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
swp = instanceMatrix * swp;
#endif
vSW = (modelMatrix * swp).xyz; vSN = mat3(modelMatrix) * objectNormal; }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSW; varying vec3 vSN; float stRiser = 0.0;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { // late sun through a gap on the left: a crisp-edged patch on the top treads of the upper flight,
          // its right edge a diagonal shadow line (x 2.2 at the landing, 1.45 five steps down)
          float tz = smoothstep(-17.6, -21.7, vSW.z);
          float xr = mix(1.55, 2.35, tz), xl = mix(0.8, 0.1, smoothstep(-20.5, -21.0, vSW.z));
          float sun = (1.0 - 0.35 * smoothstep(xl + 0.5, xr, vSW.x)) * smoothstep(xr + 0.09, xr - 0.09, vSW.x) * smoothstep(xl - 0.09, xl + 0.09, vSW.x) * smoothstep(-18.2, -18.45, vSW.z) * smoothstep(-24.2, -23.6, vSW.z);
          sun *= (0.5 + 0.15 * sin(vSW.x * 23.0) * sin(vSW.x * 7.0 + 1.3)) + 1.6 * exp(-pow((vSW.x - 0.86) / 0.28, 2.0) - pow((vSW.z + 18.9) / 0.7, 2.0)) + 0.9 * exp(-pow((vSW.x - 1.95) / 0.3, 2.0) - pow((vSW.z + 21.0) / 0.8, 2.0));
          // dappled by foliage above, plus one narrow shaft reaching further down the flight
          vec2 dp = vSW.xz * vec2(1.7, 1.2); float dap = sin(dp.x * 2.3 + sin(dp.y * 1.7) * 1.4) * sin(dp.y * 2.9 + sin(dp.x * 1.3) * 1.2) + 0.5 * sin(dp.x * 5.1 - dp.y * 3.7);
          sun *= 0.8 + 0.2 * smoothstep(-0.6, 0.6, dap);
          float shaft = smoothstep(0.85, 1.0, vSW.x) * smoothstep(1.55, 1.4, vSW.x) * smoothstep(-16.8, -17.4, vSW.z) * smoothstep(-19.6, -19.2, vSW.z);
          float tread = smoothstep(0.5, 0.9, normalize(vSN).y);
          totalEmissiveRadiance += vec3(0.52, 0.43, 0.32) * max(sun, shaft * 0.0) * (0.75 + 0.25 * tread) * (0.75 + 0.35 * texture2D(map, vMapUv).r);
          totalEmissiveRadiance += diffuseColor.rgb * vec3(0.9, 0.95, 1.08) * stRiser;   // risers face the city glow
          // the broad top tread of the lower flight catches the open sky
          float farR = smoothstep(3.8, 5.2, vSW.x); float band = smoothstep(-13.35 + 0.35 * farR, -13.55 + 0.35 * farR, vSW.z) * smoothstep(-14.47, -14.43, vSW.z) * smoothstep(0.5, 0.9, vSW.x) * (0.17 + 1.15 * farR);
          totalEmissiveRadiance += vec3(0.06, 0.06, 0.062) * smoothstep(-14.44, -14.47, vSW.z) * smoothstep(-14.56, -14.53, vSW.z) * smoothstep(6.15, 6.09, vSW.y) * smoothstep(0.5, 0.9, vSW.x);   // the landing lip
          totalEmissiveRadiance += vec3(0.072, 0.07, 0.068) * band * (0.8 + 0.3 * texture2D(map, vMapUv).r);
          diffuseColor.rgb *= 1.0 - 0.85 * smoothstep(-14.44, -14.48, vSW.z) * smoothstep(-15.9, -15.7, vSW.z) * smoothstep(0.2, 0.6, vSW.x);
          totalEmissiveRadiance += vec3(0.01, 0.0105, 0.012) * smoothstep(-11.3, -11.6, vSW.z) * smoothstep(-13.4, -13.2, vSW.z) * smoothstep(0.6, 1.2, vSW.x); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
{ float riser = smoothstep(0.5, 0.9, normalize(vSN).z); float up = step(vSW.z, -14.49); float ph = fract((vSW.y - 6.016 * up) / mix(0.3008, 0.333, up)); diffuseColor.rgb *= mix(1.0, mix(0.88, 1.04, smoothstep(0.2, 0.8, ph)), riser) * mix(0.62, 1.0, smoothstep(0.4, 1.3, vSW.y)); stRiser = riser * mix(0.28, 0.3, up); }
diffuseColor.rgb *= 0.85 * mix(1.0, 0.75, smoothstep(-11.0, -12.8, vSW.z)) * mix(1.0, 0.55, smoothstep(-14.6, -15.6, vSW.z)) * mix(1.0, 0.85, smoothstep(1.2, 2.6, vSW.x) * smoothstep(-12.5, -14.5, vSW.z)) * mix(1.0, 0.5, smoothstep(1.6, 3.0, vSW.x) * smoothstep(-15.0, -16.5, vSW.z)) * mix(vec3(1.0), vec3(0.8, 0.88, 1.08), smoothstep(-15.0, -16.5, vSW.z)) * mix(vec3(1.0), vec3(0.26, 0.42, 0.88), smoothstep(2.1, 3.0, vSW.x) * smoothstep(-15.2, -16.4, vSW.z));`)};let s=bp(`steps2`,{color:8225160,rough:1,normalScale:.3,envK:.3});s.onBeforeCompile=o.onBeforeCompile;let c=xp(-.65,24);n&&(Sp(o),Sp(s,{moss:.4}));let l=new G(c.geo,o);l.receiveShadow=!0,l.castShadow=!0,r.add(l);let u=xp(-24,-.65,Tp,4),d=bp(`steps2`,{color:7172473,rough:1,normalScale:.4,envK:.25});d.emissive=new U(.016,.018,.022),n&&Sp(d);let f=new G(u.geo,d);f.receiveShadow=!0,f.castShadow=!0,r.add(f);{let e=.042,t=(t,n,i)=>{let a=new Xa(e,e,n-t,12,1,!0);a.rotateZ(Math.PI/2),a.translate((t+n)/2,0,0),a.computeVertexNormals(),Qf(a,2.2);let o=[],c=0,l=i.z0;for(let t=0;t<i.n;t++)c+=i.r,o.push([l+.028-e,c-e]),l-=i.t;for(let t=0;t<(i.n2||0);t++)c+=i.r2,o.push([l+.028-e,c-e]),l-=i.t2;let u=new Bi(a,s,o.length);o.forEach(([e,t],n)=>u.setMatrixAt(n,new H().makeTranslation(0,t,e))),u.receiveShadow=!0,u.castShadow=!0,r.add(u)};t(-.65,24,i),t(-24,-.65,Tp)}{let e=document.createElement(`canvas`);e.width=4,e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,64);n.addColorStop(0,`rgba(0,0,0,0.75)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,4,64);let a=new Bo(48,.9);a.rotateX(-Math.PI/2),a.translate(11.7,.004,i.z0+.45);let o=new G(a,new gr({map:new ga(e),transparent:!0,depthWrite:!1,color:0}));o.material.map.flipY=!0,r.add(o)}let p=i.z0-8*i.t,m=Tp.z0-(Tp.n-1)*Tp.t,h=Tp.n*Tp.r,g=Y(0,400,m).y,_=bp(`wall`,{color:11119533,rough:1,normalScale:.5,envK:.2});_.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vEN; varying vec3 vEW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vEN = mat3(modelMatrix) * objectNormal; vEW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vEN; varying vec3 vEW;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= 1.0 - 0.6 * smoothstep(0.5, 0.9, normalize(vEN).x) * step(vEW.x, 0.0);`)},_.customProgramCacheKey=()=>`plinthwall`;let v=new ha;r.add(v);let y=-.65,b=(e,t,n,r,i,a,o,s=2.5)=>{let c=new Jr(t-e,r-n,a-i);c.translate((e+t)/2,(n+r)/2,(i+a)/2),Qf(c,s);let l=new G(c,o);return l.castShadow=l.receiveShadow=!0,v.add(l),l},x=e=>Y(0,e,p).y,S=x(103),C=x(97),w=x(55),T=x(25);b(-16,y,g,S,p-7,p,_),b(-16,-.6,h-.02,g,p-7,m-.05,bp(`wall`,{color:7632506,rough:1,normalScale:.5}));let E=new K({color:1710878,roughness:1});b(-16,y-.05,S,C,p-7,p+.02,E);let D=bp(`wall`,{color:14146270,rough:1,normalScale:.4});b(-16,-.5700000000000001,C,w,p-7,p+.12,D);let ee=new K({color:5930096,roughness:.7,metalness:.15,normalMap:X.wall_n,envMapIntensity:.4});b(-16,y-.12,w,T,p-7+.4,p-.2,ee);{let e=tp(11),t=new ha,n=bp(`wall`,{color:10330534,rough:1,normalScale:.6}),r=Y(60,0,p-1).x,i=Y(245,0,p-1).x,a=new G(new Ja(.4,i-r-.9,6,16),n);a.rotation.z=Math.PI/2,a.position.set((r+i)/2,T+.3,p-2.4),t.add(a);for(let e of[80,205])for(let r=0;r<4;r++){let i=new G(new Uo(.09,10,8),n);i.scale.set(.8,.6,1.4),i.position.set(Y(e,0,p-1).x-.15+r*.1,T+.06,p-.45),t.add(i)}for(let a=0;a<34;a++){let o=a/33,s=new G(new Za(.09+e()*.04,.4+e()*.3,5),n);s.position.set(r+.2+o*(i-r-.4),T+.22+e()*.12,p-.9-e()*.3),s.rotation.set(.25+e()*.4,0,(e()-.5)*.6),t.add(s)}t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),v.add(t)}{let e=Y(66,0,p).x,n=Y(200,0,p).x,r=x(128),i=x(322),a=bp(`wall`,{color:10264226,rough:1,normalScale:.4}),o=new G(new Jr(n-e+.32,r-i+.32,.05),a);o.position.set((e+n)/2,(r+i)/2,p+.02),o.receiveShadow=!0,v.add(o);let s=document.createElement(`canvas`);s.width=1024,s.height=1490;let c=s.getContext(`2d`);c.fillStyle=`#0d0e10`,c.fillRect(0,0,s.width,s.height);let l=tp(5);for(let e=0;e<1400;e++){c.fillStyle=`rgba(${40+l()*30},${42+l()*30},${46+l()*30},${l()*.05})`;let e=10+l()*90;c.fillRect(l()*1024,l()*1490,e,e*.4)}c.fillStyle=`rgba(236,232,222,0.62)`,c.textAlign=`center`,c.font=`600 46px "Cormorant Garamond", "Times New Roman", serif`,c.fillText(`The Blade of the Oath`,512,150),c.textAlign=`left`,c.font=`36px "Cormorant Garamond", "Times New Roman", serif`,[`When the old kings fell, one blade was driven`,`into this font and left to hold the oath of the`,`city. The roots of the ashen tree grew around`,`it, and its light has not gone out since.`].forEach((e,t)=>c.fillText(e,80,250+t*52)),[`Those who kneel here are asked to leave a`,`candle burning, so that the vigil is never`,`kept alone. Do not draw the sword.`,`        — erected in the year of the long night`].forEach((e,t)=>c.fillText(e,80,490+t*52));let u=new ga(s);u.colorSpace=Re,u.anisotropy=t;let d=document.createElement(`canvas`);d.width=256,d.height=372;let f=d.getContext(`2d`);f.fillStyle=`#000`,f.fillRect(0,0,256,372),f.save(),f.translate(256*.5,372*.76),f.scale(1.75,2.2);let m=f.createRadialGradient(0,0,0,0,0,120);m.addColorStop(0,`rgba(255,228,200,1)`),m.addColorStop(.18,`rgba(220,190,160,0.7)`),m.addColorStop(.45,`rgba(150,130,112,0.32)`),m.addColorStop(.8,`rgba(60,52,46,0.08)`),m.addColorStop(1,`rgba(0,0,0,0)`),f.fillStyle=m,f.fillRect(-256,-372,512,744),f.restore();let h=new ga(d);h.colorSpace=Re;let g=new K({map:u,roughness:.85,metalness:0,envMapIntensity:.15,emissiveMap:h,emissive:new U(.5,.44,.4)}),_=new G(new Bo(n-e,r-i),g);_.position.set((e+n)/2,(r+i)/2,p+.052),_.receiveShadow=!0,v.add(_);let y=Y(131,0,p).x,b=new K({color:1710877,roughness:.35,metalness:.8}),S=new G(new Xa(.065,.075,.16,16),b);S.position.set(y,x(334)+.02,p+.2),S.rotation.x=-.35,v.add(S);let C=new G(new Ya(.055,20),new gr({color:new U(6,5,3.6)}));C.position.copy(S.position).add(new V(0,.081,-.028)),C.rotation.x=-Math.PI/2-.35,v.add(C);let w=new G(new Jr(.04,.04,.2),b);w.position.set(y,x(334)-.05,p+.1),v.add(w);let T=new As(16769727,12,2.6,.8,1,2);T.position.set(y,x(334)+.1,p+.24),T.target.position.set(y,x(250),p),v.add(T,T.target)}let O=[];{let e=(p+m)/2;bp(`wall`,{color:5592923,rough:1,normalScale:.5});for(let[t,n,r]of[[-8,30,0],[35,132,1],[138,240,2],[-150,-40,3],[-300,-170,4]]){let i=Y(t,0,e).x,a=Y(n,0,e).x,o=a-i,s=new Jr(o*.8,.22,.6);s.translate((i+a)/2,g+.11,e),Qf(s,1.5);let c=_p(v,{x:(i+a)/2,y:g+.02,z:e,w:o*.55,seed:11+r*7,broad:Math.round(10+o*12),split:Math.round(1+o*2),size:1.25,tint:10792600});O.push(...c.meshes)}}{let e=new Jr(16.8,S-g,7);e.translate(31.2/2,(g+S)/2,p-7/2),Qf(e,2.5);let t=new G(e,_);t.castShadow=t.receiveShadow=!0,r.add(t);let n=new Jr(17,w-C,7.3);n.translate(31.2/2,(C+w)/2,p-7/2),Qf(n,2.5);let i=new G(n,_);i.castShadow=i.receiveShadow=!0,r.add(i)}let k=c.topY,A=c.topZ,te=A-7.5,j=bp(`wall`,{color:6053219,rough:1,normalScale:.6});j.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vFW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vFW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vFW;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.55, 0.62, 0.85), smoothstep(2.2, 4.0, vFW.x));`)},j.customProgramCacheKey=()=>`facadeshade`;{let e=new Jr(60,30,1);e.translate(0,k+15,te-.5),Qf(e,3);let t=new G(e,j);t.receiveShadow=!0,r.add(t),tp(9);for(let e=-6;e<=6;e++){let t=new Jr(1.2,30,.6);t.translate(e*4.2+1.5,k+15,te+.3),Qf(t,3);let n=new G(t,j);n.castShadow=n.receiveShadow=!0,r.add(n)}}{let e=A-.6,t=Y(284,0,e).x,i=Y(423,0,e).x,a=bp(`plaster`,{color:n?7235176:15920878,rough:1,normalScale:.5}),o=new Jr(i-t,4.2,3);o.translate((t+i)/2,k+2.1,e-1.5),Qf(o,2.5);let s=new G(o,a);s.castShadow=!1,s.receiveShadow=!0,r.add(s),r.userData.pierZ=e}{let e=Y(441,0,A-1.2).x,t=Y(529,0,A-1.2).x,i=bp(`wall`,{color:n?4869200:12830411,rough:1,normalScale:.4});i.onBeforeCompile=n=>{n.uniforms.uPX={value:new R(e+(t-e)*.1,e+(t-e)*.3)},n.uniforms.uPY={value:new R(k+.5,k+1.3)},n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPN; varying vec3 vPW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vPN = mat3(modelMatrix) * objectNormal; vPW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPN; varying vec3 vPW; uniform vec2 uPX; uniform vec2 uPY;`).replace(`#include <map_fragment>`,`#include <map_fragment>
{ vec3 n = normalize(vPN); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.2, 0.25, 0.34), smoothstep(0.5, 0.9, n.z) * smoothstep(uPX.x - 0.2 * smoothstep(uPY.y, uPY.x, vPW.y), uPX.y - 0.2 * smoothstep(uPY.y, uPY.x, vPW.y), vPW.x)); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ vec3 n = normalize(vPN); totalEmissiveRadiance += diffuseColor.rgb * vec3(0.95, 0.9, 0.84) * max(smoothstep(0.5, 0.9, -n.x), smoothstep(0.5, 0.9, n.z) * (1.0 - smoothstep(uPX.x - 0.2 * smoothstep(uPY.y, uPY.x, vPW.y), uPX.y - 0.2 * smoothstep(uPY.y, uPY.x, vPW.y), vPW.x))) * 1.25; }`)},i.customProgramCacheKey=()=>`plinthsun`;let a=new Jr(t-e,1.715,1.6);a.translate((e+t)/2,k+.8575,A-2),Qf(a,2);let o=new G(a,i);o.castShadow=o.receiveShadow=!0,r.add(o);let s=new K({color:5134420,roughness:.8,normalMap:X.wall_n});s.onBeforeCompile=t=>{t.uniforms.uCX={value:e},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCP;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vCP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCP; uniform float uCX;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.85, 0.8, 0.74) * (1.0 - smoothstep(uCX + 0.15, uCX + 0.5, vCP.x));`)},s.customProgramCacheKey=()=>`plinthcap`;let c=new Jr(t-e+.24,.395,1.84);c.translate((e+t)/2,k+1.9125,A-2),Qf(c,2);let l=new G(c,s);l.castShadow=l.receiveShadow=!0,r.add(l);let u=new Jr(t-e+.34,.06,1.94);u.translate((e+t)/2,k+2.14,A-2),Qf(u,2);let d=new G(u,bp(`wall`,{color:14212312,rough:1,normalScale:.3}));d.castShadow=d.receiveShadow=!0,r.add(d),r.userData.pedTop=new V((e+t)/2,k+2.17,A-2)}if(!n){let e=i.z0-19*i.t-.25,t=Y(356,0,e).x,n=gp(r,{x:t,y:i.n*i.r,z:e,height:1.3,crown:24,seed:5,reach:1.15,skew:-.12});n.meshes[0].castShadow=!1,O.push(...n.meshes);{let e=i.z0-19*i.t-.22,t=Y(297,0,e).x,n=Y(323,0,e).x,a=new Jr(n-t,.72,.36);a.translate((t+n)/2,i.n*i.r+.36,e),Qf(a,1.5);let o=new G(a,bp(`wall`,{color:16053488,rough:1,normalScale:.4}));o.material.emissive=new U(.05,.05,.05),o.castShadow=o.receiveShadow=!0,r.add(o)}gp(r,{x:t-1.95,y:k+.05,z:A+.95,height:1.25,crown:7,seed:9,reach:.95,skew:.2,pot:!1,bush:!1,widK:.55}).group.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.colorWrite=!1,e.material.depthWrite=!1,e.receiveShadow=!1)})}if(!n)try{let e=await $f(`sword-shrine-assets/models/soldier.glb`),t=new Jt().setFromObject(e),n=1.96/t.getSize(new V).y;e.scale.setScalar(n),e.position.y-=t.min.y*n;let a=new ha;a.add(e);let o=i.z0-19*i.t-.2;a.position.set(Y(497,0,o).x,i.n*i.r,o),a.rotation.y=-Math.PI/2-.1,e.traverse(e=>{e.isMesh&&(e.castShadow=!1,e.receiveShadow=!0,e.material.envMapIntensity=.3,e.material.color=new U(5006216),e.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15)); diffuseColor.rgb = mix(vec3(l) * vec3(0.78, 0.95, 1.3), diffuseColor.rgb, 0.2); }`)})}),r.add(a),r.userData.soldier=a;let s=new K({color:1843756,metalness:.6,roughness:.6,envMapIntensity:.25}),c=(t,n,i)=>{let a=e.clone(!0);a.traverse(e=>{e.isMesh&&(e.material=s,e.castShadow=!1)});let o=new ha;o.add(a),o.scale.setScalar(n),o.position.copy(t),o.rotation.y=i,r.add(o)};c(new V(Y(635,0,A-3).x,k+.5,A-3),1.15,-Math.PI/2+.3),r.userData.pedTop&&c(r.userData.pedTop,1.25,-Math.PI/2)}catch(e){console.warn(`soldier`,e)}return{group:r,faceZ:p,baseY:g,topY:k,topZ:A,facadeZ:te,stairs:l,plants:O}}var wp,Tp;function Ep(e){return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function Dp(e,t,n,r,i){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+Np+`
varying vec3 vWP, vWN;
`+(n.head||``)).replace(`#include <beginnormal_vertex>`,n.normal||`#include <beginnormal_vertex>`).replace(`#include <begin_vertex>`,n.begin||`#include <begin_vertex>`).replace(`#include <project_vertex>`,Pp).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
{ mat3 nm=mat3(modelMatrix);
#ifdef USE_INSTANCING
nm=nm*mat3(instanceMatrix);
#endif
vWN=normalize(nm*objectNormal); }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+Fp+`
`+(r.head||``)).replace(`#include <map_fragment>`,`#include <map_fragment>
`+(r.map||``)).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
`+(r.rough||``)).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
`+(r.emit||``))},e.customProgramCacheKey=()=>t,e}function Op(e,t){let n=new Ea(e.map(e=>e.p),!1,`centripetal`,.5),r=n.getLength(),i=Math.max(8,Math.ceil(r/.006)),a=n.computeFrenetFrames(i,!1),o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=[0];for(let t=1;t<e.length;t++)p.push(p[t-1]+e[t].p.distanceTo(e[t-1].p));let m=(t,n)=>{let r=n*p[p.length-1];for(let n=1;n<p.length;n++)if(r<=p[n]||n===p.length-1){let i=vt.clamp((r-p[n-1])/Math.max(p[n]-p[n-1],1e-6),0,1);return e[n-1][t]+(e[n][t]-e[n-1][t])*i}return 0};for(let e=0;e<=i;e++){let f=e/i,p=n.getPointAt(f),h=t.r0*vt.lerp(1,t.tip??.45,f)*(1+.14*Math.sin(f*r*90+t.seed))*Math.min(1,(1-f)*12+.25),g=m(`free`,f),_=t.born0+f*t.dur;for(let t=0;t<=7;t++){let n=t/7*Math.PI*2,i=a.normals[e],m=a.binormals[e],v=Mp(i.x*Math.cos(n)+m.x*Math.sin(n),i.y*Math.cos(n)+m.y*Math.sin(n),i.z*Math.cos(n)+m.z*Math.sin(n));o.push(p.x+v.x*h,p.y+v.y*h,p.z+v.z*h),s.push(v.x,v.y,v.z),c.push(f*r*30,t/7),l.push(p.x,p.y,p.z),u.push(g),d.push(_)}}for(let e=0;e<i;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+7+1;f.push(n,r,n+1,r,r+1,n+1)}let h=new Pr;return h.setAttribute(`position`,new W(o,3)),h.setAttribute(`normal`,new W(s,3)),h.setAttribute(`uv`,new W(c,2)),h.setAttribute(`aCtr`,new W(l,3)),h.setAttribute(`aFree`,new W(u,1)),h.setAttribute(`aBorn`,new W(d,1)),h.setIndex(f),{g:h,curve:n,len:r,at:m}}function kp(){let e=[-1,-.5,0,.5,1],t=[],n=[],r=[];for(let r=0;r<=10;r++){let i=r/10,a=.36*Math.sin(Math.PI*i**.72)**.85*(1-.12*i)+.012;for(let r of e){let e=r*a,o=Math.abs(r)*a*.42-.16*i*i+.05*Math.sin(i*3.1);t.push(e,i,o),n.push((r+1)/2,i)}}let i=e.length;for(let e=0;e<10;e++)for(let t=0;t<i-1;t++){let n=e*i+t,a=n+i;r.push(n,n+1,a,a,n+1,a+1)}let a=new Pr;return a.setAttribute(`position`,new W(t,3)),a.setAttribute(`uv`,new W(n,2)),a.setIndex(r),a.computeVertexNormals(),a}function Ap(){let e=[],t=[],n=[],r=[],i=0;for(let a=0;a<5;a++){let o=a/5*Math.PI*2+a%2*.04;for(let r=0;r<=7;r++){let i=r/7,a=.5*Math.sin(Math.PI*Math.min(i*.88+.07,1))**.55*(.55+.45*i);for(let r=0;r<=5;r++){let s=r/5*2-1,c=i*.87,l=s*a,u=.16*s*s*(i+.2)+.1*i*i-.05*i**4*(1-s*s);e.push(c,u,l),t.push(0,1,0),n.push(i,s,o,0)}}for(let e=0;e<7;e++)for(let t=0;t<5;t++){let n=i+e*6+t,a=n+5+1;r.push(n,a,n+1,a,a+1,n+1)}i+=48}let a=(i,a,o,s,c,l)=>{let u=e.length/3;for(let r=0;r<=l;r++)for(let u=0;u<=l*2;u++){let d=r/l*Math.PI*.5,f=u/(l*2)*Math.PI*2,p=Math.sin(d)*Math.cos(f),m=Math.cos(d),h=Math.sin(d)*Math.sin(f);e.push(i+p*s,a+m*c,o+h*s),t.push(p,m,h),n.push(0,0,0,1)}for(let e=0;e<l;e++)for(let t=0;t<l*2;t++){let n=u+e*(l*2+1)+t,i=n+l*2+1;r.push(n,i,n+1,i,i+1,n+1)}};a(0,.02,0,.15,.1,5);for(let e=0;e<7;e++){let t=e/7*Math.PI*2;a(Math.cos(t)*.13,.09,Math.sin(t)*.13,.035,.035,3)}let o=new Pr;return o.setAttribute(`position`,new W(e,3)),o.setAttribute(`normal`,new W(t,3)),o.setAttribute(`aPet`,new W(n,4)),o.setIndex(r),o}function jp({sword:e,axis:t,wind:n,baseTop:r}){let i=e.userData.P,a=e.userData.guardY,o=Ep(9137),s=t.x,c=t.z,l=i.guardY-i.tipY,u=i.guardSpan/2,d=i.droop,f=e=>vt.clamp((e-i.tipY)/l,0,1),p=e=>(i.wLow+(i.wHigh-i.wLow)*f(e)**.8)/2,m=e=>i.thick/2*(.82+.18*f(e)),h=(e,t,n)=>{let r=Math.cos(t),i=Math.sin(t),a=2/7;return Mp(s+Math.sign(r)*Math.abs(r)**a*(p(e)+n),e,c+Math.sign(i)*Math.abs(i)**a*(m(e)+n))},g=e=>{let t=e.y,n=(e.x-s)/p(t),r=(e.z-c)/m(t),i=Mp(Math.sign(n)*Math.abs(n)**6/p(t),0,Math.sign(r)*Math.abs(r)**6/m(t));return i.lengthSq()>1e-9?i.normalize():Mp(0,0,1)},_={uWind:n,uGrow:{value:1.4},uLoop:{value:0},uLoopT:{value:0},uGraceA:{value:Mp(s,1.15,c)},uGraceB:{value:Mp(s,2.9,c)},uGraceK:{value:1}},v=[],y=(e,t,n,r,i,a)=>{let o=[];for(let s=0;s<=a;s++){let c=s/a,l=e+(t-e)*c**.92,u=h(l,n+(r-n)*c,i);o.push({p:u,out:g(u),free:0})}return o},b=c+i.guardT/2+.02,x=i.guardH,S=[[.12,x*.62],[.28,x*.5],[u*.55,x*.18-d*.18],[u*.82,-d*.55],[u*.95,-d*.95]],C=[[.16,-x*.72],[.25,-x*.55],[u*.5,-x*.35-d*.18],[u*.74,-d*.62-x*.2],[u*.86,-d*1.08]],w=(e,t)=>{if(t<=e[0][0])return e[0][1];for(let n=0;n<e.length-1;n++)if(t<=e[n+1][0])return e[n][1]+(e[n+1][1]-e[n][1])*(t-e[n][0])/(e[n+1][0]-e[n][0]);return e[e.length-1][1]},T=(e,t,n,r)=>{let i=[];for(let o=0;o<=12;o++){let c=o/12,l=t+(n-t)*c,u=a+vt.lerp(w(C,l),w(S,l),.6+.2*Math.sin(c*8.5+e));i.push({p:Mp(s+e*l,u,b+r+.003*Math.sin(c*13)),out:Mp(e*.12,.3,1).normalize(),free:.04*c})}return i},E=e=>[{p:Mp(s+e*.19,3.34,c+.03),out:Mp(e,0,.6).normalize(),free:0},{p:Mp(s+e*.22,a+w(C,.22)+.02,b+.012),out:Mp(e*.3,0,1).normalize(),free:0}],D=(e,t,n,r,i=9)=>{let a=[],s=o()*6.28,c=.045+o()*.04;for(let o=1;o<=i;o++){let l=o/i,u=e.clone().add(Mp(n*(c*Math.sin(l*Math.PI*1.15)+.02*Math.sin(l*5.3+s)+r*l**3),-t*l*(1-.07*Math.sin(l*Math.PI))+.05*l**6,.05*Math.sin(l*2.6+s)+.03*l));a.push({p:u,out:Mp(n*.3,0,1).normalize(),free:l**1.1})}return a};{let e=y(2.45,3.27,Math.PI+.9,.08,.012,40),t=T(1,.25,u*.8,.012),n=t[t.length-1].p;v.push({pts:[...e,...E(1),...t,...D(n,.62,1,-.06)],r0:.0105,born0:.08,dur:.62,seed:1});let r=t[5].p;v.push({pts:[{p:r,out:Mp(0,0,1),free:.05},...D(r,.34,1,.04,6)],r0:.0065,born0:.62,dur:.22,seed:2})}{let e=y(2.15,3.27,-.75,Math.PI-.08,.012,40),t=T(-1,.25,u*.74,.012),n=t[t.length-1].p;v.push({pts:[...e,...E(-1),...t,...D(n,.88,-1,.07)],r0:.0105,born0:.14,dur:.6,seed:3});let r=t[4].p;v.push({pts:[{p:r,out:Mp(0,0,1),free:.05},...D(r,.26,-1,-.03,5)],r0:.006,born0:.64,dur:.2,seed:4})}{let e=(r?r.y:1)+.1;v.push({pts:y(e,2.2,Math.PI*.95,-Math.PI*.7,.011,34),r0:.0095,born0:0,dur:.45,seed:5})}if(r){let e=[];for(let t=0;t<=26;t++){let n=-.35+t/26*(Math.PI+.7),i=Math.max(0,Math.sin(n*3.2+.6))*.045,a=Mp(r.x+Math.cos(n)*r.rx*1.01,r.y+.015-i+.008*Math.sin(n*11),r.z+Math.sin(n)*(r.rz??r.rx)*1.01);e.push({p:a,out:Mp(Math.cos(n),.45,Math.sin(n)).normalize(),free:i*4})}v.push({pts:e,r0:.0095,born0:.02,dur:.5,seed:6,tip:.7})}let ee=new ha;ee.name=`vines`;let O=Dp(Object.assign(new K({color:16777215,roughness:.9,metalness:0,envMapIntensity:.2}),{defines:{USE_UV:``}}),`vine-stem`,{head:`attribute vec3 aCtr; varying float vAge;`,begin:`vec3 transformed = mix(aCtr, position, smoothstep(aBorn, aBorn + .035, uGrow)); vAge = aBorn;`},{head:`varying float vAge;`,map:`{ float st=.5+.5*sin(vUv.x*1.7+sin(vUv.x*.31)*3.)*sin(vUv.y*6.283*3.+vUv.x*.2);
        vec3 bark=mix(vec3(.035,.028,.018),vec3(.07,.058,.034),st);
        diffuseColor.rgb=mix(bark,vec3(.05,.075,.03),smoothstep(.3,.8,vAge)*.6); }`,emit:`totalEmissiveRadiance+=graceThrough(diffuseColor.rgb,.2);`},_),k=[];for(let e of v){let t=Op(e.pts,e),n=new G(t.g,O);n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,ee.add(n),k.push({...t,path:e})}let A=[],te=[],j=[],M=[],N=new H,ne=new Gt,re=new V,ie=Mp(0,1,0);for(let e of k){let{curve:t,len:n,path:r}=e,i=e=>{let t=e*(r.pts.length-1),n=Math.min(Math.floor(t),r.pts.length-2),i=t-n;return r.pts[n].out.clone().lerp(r.pts[n+1].out,i).normalize()},a=1;for(let s=.02+o()*.02;s<n-.015;s+=.022+o()*.016){let c=s/n,l=t.getPointAt(c),u=t.getTangentAt(c),d=i(c),f=e.at(`free`,c),p=r.born0+c*r.dur;a=-a;let m=Mp().crossVectors(u,d).normalize().clone().multiplyScalar(a*.85).addScaledVector(u,.35+o()*.3).addScaledVector(d,.5+o()*.3).addScaledVector(ie,f>.3?-.35:.1).add(Mp(o()-.5,o()-.5,o()-.5).multiplyScalar(.35)).normalize(),h=d.clone().addScaledVector(m,-d.dot(m)).normalize(),g=Mp().crossVectors(m,h).normalize();N.makeBasis(g,m,h);let _=(.055+o()*.04)*(1-.35*c)*(r.r0>.008?1:.8)*(1-.55*f**1.3);N.scale(re.set(_,_,_)).setPosition(l.clone().addScaledVector(d,r.r0*.6)),A.push(N.clone()),te.push([f,p+.02,o(),o()])}for(let a=.1+o()*.1;a<n-.02;a+=.13+o()*.12){let s=a/n,c=t.getPointAt(s),l=i(s),u=t.getTangentAt(s),d=e.at(`free`,s),f=r.born0+s*r.dur,p=1+Math.floor(o()*2.6);for(let e=0;e<p;e++){let t=Mp().crossVectors(u,l).normalize().clone().multiplyScalar((o()-.5)*.05).addScaledVector(u,(o()-.5)*.04).addScaledVector(l,.012+o()*.012),n=l.clone().addScaledVector(ie,.25-(d>.3?.45:0)).add(Mp(o()-.5,o()-.5,o()-.5).multiplyScalar(.5)).normalize();ne.setFromUnitVectors(ie,n);let r=+(o()<.34),i=(r?.014+o()*.01:.024+o()*.036)*(1-.2*s)*(1-.45*d**1.3);N.compose(c.clone().add(t),ne.multiply(new Gt().setFromAxisAngle(ie,o()*6.28)),re.set(i,i,i)),j.push(N.clone()),M.push([d,f+.05+e*.02,o(),r])}}{let n=t.getPointAt(1),a=i(1),s=t.getTangentAt(1);ne.setFromUnitVectors(ie,s.clone().addScaledVector(a,.5).normalize()),N.compose(n,ne,re.set(.016,.016,.016)),j.push(N.clone()),M.push([e.at(`free`,1),r.born0+r.dur,o(),1])}}let ae=(e,t,n,r)=>{let i=new Bi(e,r,t.length);t.forEach((e,t)=>i.setMatrixAt(t,e));let a=new Float32Array(n.length),o=new Float32Array(n.length),s=new Float32Array(n.length),c=new Float32Array(n.length);return n.forEach(([e,t,n,r],i)=>{a[i]=e,o[i]=t,s[i]=n,c[i]=r}),e.setAttribute(`aFree`,new Mi(a,1)),e.setAttribute(`aBorn`,new Mi(o,1)),e.setAttribute(`aSeed`,new Mi(s,1)),e.setAttribute(`aKind`,new Mi(c,1)),i.frustumCulled=!1,i.receiveShadow=!0,i},oe=Dp(Object.assign(new K({color:16777215,roughness:.5,metalness:0,side:2}),{defines:{USE_UV:``}}),`vine-leaf`,{head:`attribute float aSeed, aKind; varying float vSeed, vKind;`,begin:`vec3 transformed = position;
        // flutter on the stalk, more toward the tip
        transformed.z += (sin(uWind*(4.3+aSeed*2.)+aSeed*40.+position.y*3.)*.06+sin(uWind*9.1+aSeed*17.)*.025)*position.y*(1.+aFree*2.);
        transformed.x += sin(uWind*3.1+aSeed*23.)*.04*position.y;
        { float lw=loopWave(aBorn,aSeed);
          // unfurling: the blade curls in about its rib and shrinks a little, then opens
          transformed.x *= 1.-.3*lw; transformed.z += lw*.14*abs(position.x)*position.y;
          transformed *= 1.-.1*lw; }
        transformed *= smoothstep(aBorn, aBorn+.06, uGrow);
        vSeed = aSeed; vKind = aKind;`},{head:`varying float vSeed, vKind;`,map:`{ float mid=abs(vUv.x-.5)*2., al=vUv.y;
        // deep green to sage, a few turned gold with the season
        vec3 g0=mix(vec3(.022,.042,.016),vec3(.05,.072,.03),vSeed);
        vec3 g1=mix(vec3(.06,.088,.035),vec3(.1,.12,.05),vSeed);
        vec3 col=mix(g0,g1,al*.6+mid*.3);
        float autumn=smoothstep(.9,.97,vKind);
        col=mix(col,mix(vec3(.2,.1,.025),vec3(.3,.2,.05),vSeed),autumn);
        float rib=smoothstep(.07,.0,mid)*smoothstep(1.,.2,al);
        float side=smoothstep(.09,.0,abs(fract(al*6.5-mid*2.3)-.5)-.41)*smoothstep(.95,.3,mid)*(1.-rib);
        col=mix(col,col*1.9+vec3(.03,.035,.01),rib*.7+side*.35);
        col*=.85+.3*smoothstep(.7,1.,mid);                        // a paler rim
        col=mix(col,vec3(.12,.075,.03),smoothstep(.85,1.,al)*vSeed*.4);   // dry at the tip
        diffuseColor.rgb=col; }`,rough:`roughnessFactor=.5+.25*vSeed;`,emit:`totalEmissiveRadiance+=graceThrough(diffuseColor.rgb*1.6,1.);`},_),se=ae(kp(),A,te,oe);se.castShadow=!0,ee.add(se);let ce=Dp(new K({color:16777215,roughness:.55,metalness:0,side:2}),`vine-flower`,{head:`attribute vec4 aPet; attribute float aSeed, aKind; varying vec4 vPet; varying float vSeed, vKind;
        float fOpen(){ float o=smoothstep(aBorn+.04,aBorn+.3,uGrow)*(.88+.12*sin(uWind*.5+aSeed*9.))*(1.-.38*loopWave(aBorn,aSeed));
          return aKind>.5 ? o*.12 : o; }
        vec3 petalTurn(vec3 v, bool isPos){
          if(aPet.w>.5) return v;
          float lift=mix(1.38,.22+.1*aSeed,fOpen())+.06*sin(uWind*1.3+aSeed*7.+aPet.z*2.);
          float c=cos(lift), s=sin(lift);
          v=vec3(v.x*c-v.y*s, v.x*s+v.y*c, v.z);
          float cp=cos(aPet.z), sp=sin(aPet.z);
          v=vec3(v.x*cp+v.z*sp, v.y, -v.x*sp+v.z*cp);
          if(isPos) v+=vec3(cp,0.,-sp)*${Ip.toFixed(3)};
          return v; }`,normal:`vec3 objectNormal = petalTurn(normal, false);`,begin:`vec3 transformed = petalTurn(position, true);
        // nodding on the stem
        transformed.x += sin(uWind*1.7+aSeed*31.)*.06*(1.+aFree*3.);
        transformed *= smoothstep(aBorn, aBorn+.08, uGrow)*(1.-.05*loopWave(aBorn,aSeed));
        vPet = aPet; vSeed = aSeed; vKind = aKind;`},{head:`varying vec4 vPet; varying float vSeed, vKind;`,map:`{ vec3 ivory=vec3(.66,.62,.54);
        vec3 tint=vSeed<.62 ? ivory : vSeed<.86 ? vec3(.78,.7,.86) : vec3(.9,.78,.5);
        float r=vPet.x, w=vPet.y;
        vec3 col=mix(vec3(.95,.72,.34),tint,smoothstep(.0,.45,r));              // warm at the throat
        col*=1.-.12*smoothstep(.1,.0,abs(fract(w*2.5+.5)-.5))*smoothstep(.1,.5,r);   // faint veins
        col*=.9+.1*smoothstep(.95,.7,r);
        if(vPet.w>.5) col=vec3(.9,.62,.22);                                    // the heart
        if(vKind>.5) col=mix(col,vec3(.5,.55,.3),.5);                          // buds are still green-tipped
        diffuseColor.rgb=col; }`,rough:`roughnessFactor=vPet.w>.5 ? .4 : .6;`,emit:`totalEmissiveRadiance+=graceThrough(diffuseColor.rgb*.45,.5);
        if(vPet.w>.5) totalEmissiveRadiance+=vec3(1.,.6,.2)*.06*uGraceK;`},_),le=ae(Ap(),j,M,ce);return ee.add(le),{group:ee,uniforms:_,counts:{stems:k.length,leaves:A.length,flowers:j.length},setGrow(e){_.uGrow.value=e},setLoop(e,t){_.uLoop.value=e,_.uLoopT.value=t}}}var Mp,Np,Pp,Fp,Ip;function Lp(e){let t=e.length,n=[],r=[],i=[];for(let r=0;r<t;r++){let i=e[Math.max(0,r-1)],a=e[Math.min(t-1,r+1)];n.push(new V().subVectors(a,i).normalize())}let a=new V(0,0,1);Math.abs(n[0].dot(a))>.9&&a.set(1,0,0),a.sub(n[0].clone().multiplyScalar(n[0].dot(a))).normalize(),r.push(a),i.push(new V().crossVectors(n[0],a));for(let e=1;e<t;e++){let t=new V().crossVectors(n[e-1],n[e]),a=t.length(),o=r[e-1].clone();a>1e-6&&(t.divideScalar(a),o.applyAxisAngle(t,Math.asin(Math.min(1,a)))),o.sub(n[e].clone().multiplyScalar(n[e].dot(o))).normalize(),r.push(o),i.push(new V().crossVectors(n[e],o))}return{T:n,N:r,B:i}}function Rp(e,t=1){let n=tp(t),r=[];return e.forEach((e,t)=>{let i=new Ea(e.pts,!1,`centripetal`),a=i.getLength(),o=Math.max(6,Math.ceil(a/.01)),s=t=>{let n=t*(e.rad.length-1),r=Math.min(e.rad.length-2,Math.floor(n)),i=n-r,a=i*i*(3-2*i);return e.rad[r]*(1-a)+e.rad[r+1]*a},c=[],l=[];for(let e=0;e<=o;e++){let t=e/o;c.push(i.getPointAt(t)),l.push(s(t))}let u=Lp(c),d=Math.max(...e.rad),f=e.braid??(d>.055?3:d>.028?2:1),p=(.55+n()*.5)*(n()>.5?1:-1),m=n()*Vp;for(let i=0;i<f;i++){let s=m+i/f*Vp+(n()-.5)*.6,d=f===3?.62:f===2?.7:1,h=f===1?0:f===3?.46:.38,g=f===1?1:1-n()*.12,_=f===1?0:n()*.04,v=[],y=[];for(let e=0;e<=o;e++){let n=e/o;if(n<_||n>g)continue;let r=n*a,m=s+r/p*Vp,b=l[e]*h*(1+.25*rp(r*2.1,t*3.7,i*5.3)),x=c[e].clone().addScaledVector(u.N[e],Math.cos(m)*b).addScaledVector(u.B[e],Math.sin(m)*b),S=1+.22*rp(r*3.3+i*11,t*1.7,.5),C=l[e]*d*S,w=Math.min((n-_)/.05,(g-n)/.07);f>1&&w<1&&(C*=.35+.65*Math.max(0,w)),v.push(x),y.push(Math.max(.0015,C))}v.length>3&&r.push({C:v,rad:y,kind:e.kind||0,red:e.red||null,id:r.length,pid:t,grain:p})}}),r}function zp(e,t,n,r,i,a,o,s=-1,c=.36){let l=+(Math.abs(i)<.9),u=+!l,d=a*0-o*u,f=o*l-i*0,p=i*u-a*l,m=Math.hypot(d,f,p);d/=m,f/=m,p/=m;let h=f*o-p*a,g=p*i-d*o,_=d*a-f*i,v=e.cell*1.1,y=e.cell*1.6,b=0,x=0;for(let[l,u,m]of Up){let S=d*l+h*u+i*m,C=f*l+g*u+a*m,w=p*l+_*u+o*m,T=0;for(let i=y;i<c;i+=v*(1+i*3))if(e.solid(t+S*i,n+C*i,r+w*i,s)){T=1-(i/c)**1.4*.8;break}let E=m;b+=(1-T)*E,x+=E}return b/x}function Bp(e){let t=e.C,n=t.length-1,r=Lp(t),i=Math.max(...e.rad),a=Math.max(7,Math.min(26,Math.round(i*Vp/.009))),o=new Float32Array((n+1)*(a+1)*3),s=new Float32Array((n+1)*(a+1)*2),c=new Float32Array((n+1)*(a+1)),l=Math.max(1,Math.round(i*Vp/.16)),u=e.id*13.7,d=Math.max(4,Math.round(i*Vp/.022)),f=0;for(let i=0;i<=n;i++){i>0&&(f+=t[i].distanceTo(t[i-1]));let n=e.rad[i],p=f/e.grain*Vp*.7,m=.14*rp(f*1.3,u,2);for(let e=0;e<=a;e++){let h=e/a*Vp,g=h+p,_=Math.abs(Math.sin(g*d*.5+1.6*rp(Math.cos(h)*1.4+u,Math.sin(h)*1.4,f*4)))**.6,v=.14*rp(Math.cos(h)*1.2+u,Math.sin(h)*1.2,f*1.8),y=.05*rp(Math.cos(g)*7+u,Math.sin(g)*7,f*5),b=1+v+y+(_-.6)*.3+m*Math.cos(2*h),x=n*Math.max(.5,b),S=Math.cos(h),C=Math.sin(h),w=i*(a+1)+e;o[w*3]=t[i].x+(r.N[i].x*S+r.B[i].x*C)*x,o[w*3+1]=t[i].y+(r.N[i].y*S+r.B[i].y*C)*x,o[w*3+2]=t[i].z+(r.N[i].z*S+r.B[i].z*C)*x,c[w]=_,s[w*2]=e/a*l,s[w*2+1]=f/.24}}let p=new Float32Array(o.length),m=(e,t)=>(t=(t%a+a)%a,(e*(a+1)+t)*3);for(let e=0;e<=n;e++)for(let r=0;r<=a;r++){let i=m(e,r+1),s=m(e,r-1),c=m(Math.min(n,e+1),r),l=m(Math.max(0,e-1),r),u=o[i]-o[s],d=o[i+1]-o[s+1],f=o[i+2]-o[s+2],h=o[c]-o[l],g=o[c+1]-o[l+1],_=o[c+2]-o[l+2],v=g*f-_*d,y=_*u-h*f,b=h*d-g*u,x=Math.hypot(v,y,b)||1;v/=x,y/=x,b/=x;let S=(e*(a+1)+r)*3;(o[S]-t[e].x)*v+(o[S+1]-t[e].y)*y+(o[S+2]-t[e].z)*b<0&&(v=-v,y=-y,b=-b),p[S]=v,p[S+1]=y,p[S+2]=b}let h=[];for(let e=0;e<n;e++)for(let t=0;t<a;t++){let n=e*(a+1)+t,r=n+1,i=n+a+1,o=i+1;h.push(n,i,r,r,i,o)}return{pos:o,nor:p,uv:s,ridge:c,index:h,count:(n+1)*(a+1),M:a,n}}var Vp,Hp,Up;function Wp(e,t,n){let r=1/(Cm&&Cm.gFontZ||1),i=new V((e-ap.cx)/ap.f,-(t-ap.cy)/ap.f,-1*r),a=new V(op.x-Z.x-(Cm.x||0),op.y,(op.z-Z.z)*r),o=i.x*i.x+i.z*i.z,s=2*(a.x*i.x+a.z*i.z),c=a.x*a.x+a.z*a.z-n*n,l=s*s-4*o*c;if(l<0)return null;let u=(-s-Math.sqrt(l))/(2*o);return new V(op.x+i.x*u,op.y+i.y*u,op.z-u)}function Gp(e){return e>Z.top?0:e>.84?Z.rim:e>.74?.58:e>.3?.5:e>.16?.57:.66}function Kp([e,t,n,r]){if(n===`g`){let n=Y(e,t,hm(t,r*.6));return n.y=Math.max(n.y,r*.35),n}if(typeof n==`string`&&n[0]===`f`){let i=parseFloat(n.slice(1)||`0`),a=Y(e,t,Z.z).y;return Wp(e,t,Gp(a)+r+i+.01)||Y(e,t,Z.z+.4)}return Y(e,t,n)}function qp(){let e=new K({map:X.bark_c,normalMap:X.bark_n,roughnessMap:X.bark_r,roughness:1,vertexColors:!0,normalScale:new R(1.6,1.6),color:13222066,envMapIntensity:.35});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aRed; varying float vRed; varying float vChar; varying vec3 vWP;`).replace(`#include <color_vertex>`,`#include <color_vertex>
vRed = aRed; vChar = color.a; vColor = vec4(color.rgb, 1.0);`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.vertexShader=e.vertexShader.replace(`#include <color_pars_vertex>`,`varying vec4 vColor;`).replace(/#if defined\( USE_COLOR_ALPHA \)[\s\S]*?#endif\n/,``),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vRed; varying float vChar; varying vec3 vWP; varying vec4 vColor;
`+_m).replace(`#include <color_pars_fragment>`,``).replace(`#include <color_fragment>`,`
        vec3 wood = diffuseColor.rgb;
        float lum = dot(wood, vec3(0.333));
        // charred roots: near-black with a faint grey sheen on the fibres
        wood = mix(wood, vec3(0.045, 0.043, 0.042) + wood * 0.1, vChar);
        // ember crust: crimson crystal flakes seated in the grooves of the upper trunk
        float n1 = vnoise(vWP * 38.0), n2 = vnoise(vWP * 11.0 + 7.0);
        float crust = smoothstep(0.62, 0.8, n2 * 0.75 + (0.55 - lum) * 0.5 + n1 * 0.2) * vRed;
        vec3 redc = mix(vec3(0.16, 0.03, 0.02), vec3(0.62, 0.34, 0.24), smoothstep(0.3, 0.75, n1));
        wood = mix(wood, redc, crust);
        diffuseColor.rgb = wood * vColor.rgb;
      `).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.45, crust * 0.8);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.9, 0.12, 0.05) * crust * smoothstep(0.7, 0.95, n1) * 0.25;`)},e}function Jp(e,t,n,r,i=0,a=.001){e.uniforms.uWind=ym.t,e.uniforms.uWindAxis=ym.axis,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWind; uniform vec3 uWindAxis;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+bm(t,n,r,i,a))}function Yp(e){let t=new ha,{tip:n,guard:r,top:i}=Q,a=new K({color:1908257,metalness:.85,roughness:.62,envMap:e,envMapIntensity:.18}),o=document.createElement(`canvas`);o.width=64,o.height=1024;let s=o.getContext(`2d`);s.fillStyle=`#000`,s.fillRect(0,0,64,1024);let c=tp(21);s.strokeStyle=`#fff`,s.lineWidth=3,s.lineCap=`round`;for(let e=60;e<900;e+=44){s.beginPath();let t=Math.floor(c()*5);s.moveTo(32,e),s.lineTo(32,e+30),t===0&&(s.moveTo(32,e+8),s.lineTo(42,e),s.moveTo(32,e+18),s.lineTo(22,e+10)),t===1&&(s.moveTo(22,e+6),s.lineTo(42,e+24)),t===2&&(s.moveTo(32,e+15),s.lineTo(43,e+8),s.lineTo(43,e+22)),t===3&&(s.moveTo(22,e),s.lineTo(32,e+12),s.lineTo(42,e)),t===4&&(s.moveTo(23,e+30),s.lineTo(32,e+18),s.lineTo(41,e+30)),s.stroke()}let l=new ga(o),u=r-n,d=(e,t,n)=>[[-e,0],[-e*.62,t*.42],[-e*.3,t*.5],[-e*.16,t*(.5-.3*n)],[0,t*(.5-.42*n)],[e*.16,t*(.5-.3*n)],[e*.3,t*.5],[e*.62,t*.42],[e,0],[e*.62,-t*.42],[e*.3,-t*.5],[e*.16,-t*(.5-.3*n)],[0,-t*(.5-.42*n)],[-e*.16,-t*(.5-.3*n)],[-e*.3,-t*.5],[-e*.62,-t*.42]],f=[],p=[],m=[];for(let e=0;e<=60;e++){let t=e/60,r=n+t*u,i=Math.min(1,t/(Q.tipLen??.13)),a=Q.leaf?1+Q.leaf*Math.exp(-(((t-.2)/.12)**2)):1,o=Q.coreY?1-vt.smoothstep(r,Q.coreY,Q.coreY+.2):1,s=d(((Q.w0??.085)*(1-(Q.taper??.26)*(1-t))*a*i**.8+.0015)*o,.036*(.6+.4*i)*(.5+.5*o),vt.smoothstep(t,.2,.3)*(1-vt.smoothstep(t,.96,1)));for(let e=0;e<16;e++)f.push(s[e][0],r,s[e][1]),p.push(e/16,t)}for(let e=0;e<60;e++)for(let t=0;t<16;t++){let n=e*16+t,r=e*16+(t+1)%16,i=n+16,a=r+16;m.push(n,r,i,r,a,i)}let h=new Pr;h.setAttribute(`position`,new W(f,3)),h.setAttribute(`uv`,new W(p,2)),h.setIndex(m),h=h.toNonIndexed(),h.computeVertexNormals();let g=a.clone();g.onBeforeCompile=e=>{e.uniforms.tRune={value:l},e.uniforms.tBark={value:X.bark_c},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tRune, tBark;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { float fu = abs(vUv.x - 0.25) < 0.09 || abs(vUv.x - 0.75) < 0.09 ? 1.0 : 0.0;
          vec2 ruv = vec2((fract(vUv.x * 2.0 + 0.5) - 0.5) / 0.18 + 0.5, vUv.y);
          float rn = texture2D(tRune, ruv).r * fu * smoothstep(0.25, 0.35, vUv.y) * (1.0 - smoothstep(0.88, 0.95, vUv.y));
          totalEmissiveRadiance += vec3(1.0, 0.62, 0.25) * rn * 0.0;
          diffuseColor.rgb *= 1.0 - rn * 0.6;
          // light pours up out of the font along the steel: the reference's bright streak above the blade
          float veil = smoothstep(0.31, 0.36, vUv.y) * (1.0 - smoothstep(0.4, 0.5, vUv.y));
          totalEmissiveRadiance += vec3(1.0, 0.86, 0.66) * veil * 0.55; }
      `),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
float wrapMetal = 0.0; float edgeK = 0.0; float grind = 0.5;
float bh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float bn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1, 0)), f.x), mix(bh(i + vec2(0, 1)), bh(i + vec2(1, 1)), f.x), f.y); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { // forged steel: bright bevelled edges, grinding streaks along the length, pitting and rust toward the point
          float d = min(min(abs(vUv.x), abs(vUv.x - 0.5)), abs(vUv.x - 1.0));
          edgeK = smoothstep(0.1, 0.0, d);
          grind = bn(vec2(vUv.x * 60.0, vUv.y * 5.0)) * 0.6 + bn(vec2(vUv.x * 160.0, vUv.y * 14.0)) * 0.4;
          float pit = smoothstep(0.72, 0.9, bn(vUv * vec2(90.0, 700.0)));
          float rust = smoothstep(0.2, 0.05, vUv.y) * smoothstep(0.5, 0.75, bn(vUv * vec2(9.0, 60.0)));
          diffuseColor.rgb *= 0.8 + 0.35 * grind + 0.55 * edgeK;
          diffuseColor.rgb *= 1.0 - 0.5 * pit;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.1, 0.07, 0.05), rust * 0.3);
          edgeK *= 1.0 - rust;
        }`).replace(`#include <map_fragment>`,`#include <map_fragment>
{ float wrapK = smoothstep(0.58, 0.64, vUv.y); float fib = texture2D(tBark, vec2(vUv.x * 1.5, vUv.y * 9.0)).r;
  float vein = smoothstep(0.62, 0.7, fract(sin(floor(vUv.y * 60.0) * 12.9) * 43758.5)) * smoothstep(0.3, 0.1, abs(vUv.x - 0.5));
  vec3 core = mix(vec3(0.66, 0.6, 0.5) * (0.55 + 0.6 * fib), vec3(0.36, 0.07, 0.06), vein * 0.8);
  diffuseColor.rgb = mix(diffuseColor.rgb, core, wrapK); wrapMetal = wrapK; }`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor *= 1.0 - wrapMetal;`),e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + (fract(sin(dot(floor(vUv * vec2(40.0, 900.0)), vec2(12.9898, 78.233))) * 43758.5) - 0.5) * 0.12, 0.08, 1.0);
roughnessFactor = mix(roughnessFactor, 0.85, wrapMetal);
roughnessFactor = clamp(roughnessFactor * (0.75 + 0.5 * grind) - 0.3 * edgeK, 0.12, 1.0);`)},g.defines={USE_UV:``};let _=new G(h,g);_.castShadow=!0,t.add(_);let v=new K({color:3814962,metalness:1,roughness:.42,envMap:e,envMapIntensity:.9}),y=new K({color:14076082,emissive:1840914,roughness:.85,metalness:0,map:X.bark_c,normalMap:X.bark_n,normalScale:new R(1,1)});y.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vGW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vGW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vGW;
`+_m).replace(`#include <map_fragment>`,`#include <map_fragment>
{ float n = vnoise(vGW * 70.0), m2 = vnoise(vGW * 18.0 + 4.0); float fl = smoothstep(0.72, 0.86, n * 0.6 + m2 * 0.5) * (0.4 + 0.6 * smoothstep(2.2, 2.8, vGW.y)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.12, 0.035, 0.015), fl * 0.8); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.8, 0.58) * (0.45 + 0.55 * smoothstep(3.0, 1.5, vGW.y)) * smoothstep(1.3, 1.5, vGW.y);`)},y.customProgramCacheKey=()=>`boneguard`;let b=Q.bare?y:v,x=(e,n,r,i,a=1,o=9,s=40)=>{let c=new Ea(e.map(e=>new V(...e))),l=new Go(c,s,1,o,!1),u=l.attributes.position,d=new V,f=new V;for(let e=0;e<u.count;e++){let t=Math.floor(e/(o+1))/s,i=e%(o+1);c.getPointAt(Math.min(1,t),d);let l=1+.22*Math.sin(t*31+a+i*2.1)*Math.sin(t*11+i*.7+a*3)+.12*Math.sin(i*4.2+t*60);f.set(u.getX(e),u.getY(e),u.getZ(e)).sub(d).normalize().multiplyScalar((n+(r-n)*t)*l).add(d),u.setXYZ(e,f.x,f.y,f.z)}l.computeVertexNormals();let p=new G(l,i);return t.add(p),p};if(Q.bare){let e=y.clone();e.color=new U(13812653);{let n=new G(new Xa(.034,.03,.09,14,3),e);n.position.y=1.41,n.scale.z=.7,t.add(n)}e.onBeforeCompile=y.onBeforeCompile,e.customProgramCacheKey=y.customProgramCacheKey;let n=1.42,r=e=>-.12*Math.exp(-(((e-2.2)/.35)**2));for(let t=0;t<5;t++){let i=[],a=t/5*Math.PI*2;for(let e=0;e<=16;e++){let o=e/16,s=n+(2.72-n)*o,c=a+o*Math.PI*(1.6+t%3*.3),l=.03+.055*(1-o)**4+.03*Math.exp(-(((s-2.2)/.3)**2))+.006*Math.sin(o*17+t);i.push([r(s)+Math.cos(c)*l*1.2,s,Math.sin(c)*l*.85])}x(i,.026-t%2*.004,.03,e,11+t*5,10,64)}x([[-.04,2.48,0],[-.12,2.36,.02],[-.22,2.22,.03],[-.3,2.1,.02],[-.36,1.98,0]],.034,.02,e,71,10,40),x([[-.02,2.55,-.02],[-.1,2.4,-.03],[-.2,2.22,-.02],[-.27,2.08,-.03]],.026,.016,e,73,10,40);{let n=2.4,r=new Xa(1,1,3.27-n,16,64);r.translate(0,5.67/2,0);let i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getY(e),r=Math.atan2(i.getZ(e),i.getX(e)),a=.05*(1+.16*Math.abs(Math.sin(t*70))**3+.05*Math.sin(r*3+t*9))*(1+.25*Math.exp(-(((t-n)/.08)**2)));i.setX(e,i.getX(e)*a),i.setZ(e,i.getZ(e)*a*.9)}r.computeVertexNormals();let a=e.clone();a.color=new U(15655631),a.emissive=new U(.22,.19,.15),a.onBeforeCompile=e.onBeforeCompile,a.customProgramCacheKey=e.customProgramCacheKey;let o=new G(r,a);o.position.set(0,0,.04),o.scale.set(1.15,1,1.1),t.add(o)}{let e=new Xa(.03,.036,.2,14,20),n=e.attributes.position;for(let e=0;e<n.count;e++){let t=n.getY(e),r=1+.14*Math.abs(Math.sin(t*95))**4;n.setX(e,n.getX(e)*r),n.setZ(e,n.getZ(e)*r)}e.computeVertexNormals();let r=new G(e,new K({color:2827296,roughness:.7,metalness:.2,map:X.bark_c}));r.position.set(-.035-(Q.x+(Q.dx||0)),3.47,.01),t.add(r)}let i=Q.x+(Q.dx||0),a=e=>e.map(([e,t,n])=>[e-i,t,n]),o=tp(61),s=new K({color:11049354,roughness:.9,map:X.bark_c,normalMap:X.bark_n,normalScale:new R(1.6,1.6)});s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vCW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCW;
`+_m+vm).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = crustOver(diffuseColor.rgb * 0.85, vCW, 0.45 + 0.35 * smoothstep(-0.25, 0.2, vCW.x));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.8, 0.58) * 0.2;`)},s.customProgramCacheKey=()=>`guardcrust2`;let c=new G(new zo(1,4),s);{let e=c.geometry.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t),i=e.getZ(t),a=1+.22*rp(n*3.1,r*3.1,i*3.1)+.1*rp(n*9,r*9,i*9);e.setXYZ(t,n*a,r*a,i*a)}c.geometry.computeVertexNormals()}c.scale.set(.115,.085,.09),c.position.set(-.03-i,3.31,.01),t.add(c),x(a([[-.03,3.25,0],[-.12,3.255,.01],[-.21,3.24,.02],[-.29,3.21,.02],[-.352,3.175,.015]]),.062,.012,s,21,12,40),x(a([[0,3.25,0],[.09,3.26,.01],[.18,3.255,.015],[.245,3.235,.015],[.275,3.205,.01],[.262,3.175,.005],[.24,3.165,0]]),.06,.01,s,23,12,48);for(let e=0;e<12;e++){let t=e/11,n=-.33+t*.58,r=(o()-.5)*2.2;x(a([[n,3.245,.02],[n+Math.sin(r)*.035,3.245+Math.cos(r)*.045,.03+o()*.02]]),.016*(1-.5*Math.abs(t-.5)),.001,s,40+e,6,6)}let l=s.clone();l.color=new U(4864563),l.onBeforeCompile=s.onBeforeCompile,l.customProgramCacheKey=()=>`guardcrust2`;let u=tp(57);for(let e=0;e<7;e++){let t=2.8+u()*.3,n=.06+u()*.08,r=Math.PI*(.8+u()*.4),i=(u()-.5)*.8,o=-.06-u()*.04,s=(u()-.3)*.06,c=[[o,t,s]];for(let e=1;e<=3;e++){let a=e/3;c.push([o+Math.cos(r)*n*a,t+i*n*a,s+.02*a])}x(a(c),.04+u()*.015,.012,l,31+e,8,10)}for(let e=0;e<5;e++){let t=2.8+u()*.3,n=-.14-u()*.08,r=Math.PI*(.7+u()*.6);x(a([[n,t,.02],[n+Math.cos(r)*.08,t+Math.sin(r)*.06,.03]]),.012,.001,l,51+e,6,8)}}for(let e of Q.bare?[]:[-1,1]){let n=new Ea([new V(.08*e,r+.02,0),new V(.16*e,r+.03,.005),new V(.24*e,r+0,.01),new V(.29*e,r-.05,.015),new V(.3*e,r-.1,.02)]),i=new G(new Go(n,24,1,10,!1),b),a=i.geometry.attributes.position,o=new V;for(let e=0;e<a.count;e++){let t=Math.floor(e/11)/24;n.getPointAt(Math.min(1,t),o);let r=(Q.bare?.036:.028)*(1-t*.7),i=new V(a.getX(e),a.getY(e),a.getZ(e)).sub(o).normalize().multiplyScalar(r).add(o);a.setXYZ(e,i.x,i.y,i.z)}i.geometry.computeVertexNormals(),t.add(i)}let S=new G(new Jr(.06,.16,.05),v);S.position.y=r-.07,Q.bare||t.add(S);let C=new G(new Xa(Q.bare?.024:.03,Q.bare?.03:.034,i-r-.12,14),new K({color:Q.bare?3023900:4863270,roughness:.8,metalness:0,map:X.bark_c}));if(C.position.y=r+.06+(i-r-.12)/2,Q.bare||t.add(C),!Q.bare)for(let e=0;e<9;e++){let n=new G(new Wo(.036,.006,6,16),v);n.rotation.x=Math.PI/2,n.rotation.z=e*.4,n.position.y=r+.09+e*.022,t.add(n)}let w=new G(new Za(.05,.14,8),v);w.position.y=i-.07,Q.bare||t.add(w);let T=new G(new Uo(.052,12,8),v);return T.scale.y=.6,T.position.y=i-.13,Q.bare||t.add(T),t.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),t.position.set(Q.x+(Q.dx||0),0,Q.z),t.rotation.y=Q.bare?0:.35,t}function Xp(e,t){let n=(e,t=1,n=2.2)=>new ni({uniforms:{uTopY:{value:e},uLit:{value:t},uBodyK:{value:n}},vertexShader:`varying float vWY; varying vec3 vN; varying vec3 vV; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWY = wp.y; vN = normalize(normalMatrix * normal); vec4 mv = viewMatrix * wp; vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vWY; varying vec3 vN; varying vec3 vV; uniform float uTopY; uniform float uLit; uniform float uBodyK;
        void main(){ float d = max(uTopY - vWY, 0.0);
          float glow = exp(-d * 30.0), body = exp(-d * uBodyK);
          float rim = pow(clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), 0.6);
          vec3 c = vec3(0.2, 0.075, 0.02) * (0.35 + 0.65 * body) + vec3(1.0, 0.52, 0.15) * (0.26 * body + 0.8 * glow);
          gl_FragColor = vec4(c * (0.45 + 0.55 * rim) * mix(0.32, 1.0, uLit), 1.0);
          #include <colorspace_fragment>
        }`}),r=[[200,705,770,.022],[222,731,788,.022],[178,737,786,.021],[168,753,794,.019],[190,780,800,.02],[212,786,804,.02],[217,777,796,.017],[228,781,800,.017],[203,791,806,.018],[444,726,800,.022],[451,748,808,.017],[460,781,832,.023],[434,795,832,.022],[457,822,840,.02]],i=[],a=tp(4),o=e.getObjectByName(`mound`),s=new ic;for(let[t,c,l,u]of r){let r=t===200,d=hm(r?790:l),f=Y(t,r?790:l,d);if(f.y=r?Y(t,l,d).y:0,o&&!r){s.set(new V(f.x,2,d),new V(0,-1,0));let e=s.intersectObject(o,!1)[0];e&&(f.y=Math.max(0,e.point.y-.01))}let p=Math.max(.012,Y(t,c+3,d).y-f.y),m=new Xa(u*.97,u,p,18,6,!1);m.translate(0,p/2,0);let h=m.attributes.position;for(let e=0;e<h.count;e++){let n=h.getY(e),r=h.getX(e),i=h.getZ(e);n>p-.002&&(Math.hypot(r,i)<u*.9?h.setY(e,n-.006):h.setY(e,n+(a()-.5)*.004));let o=Math.max(0,Math.sin(Math.atan2(i,r)*3+t)-.7)*.012*(n/p);h.setX(e,r*(1+o/u)),h.setZ(e,i*(1+o/u))}m.computeVertexNormals();let g=n(f.y+p,t===451?0:1,t===444?6:2.2),_=new G(m,g);_.position.copy(f),_.receiveShadow=!0,e.add(_);for(let t=0;t<(p>.08?3:+(p>.04));t++){let t=a()*6.283,n=p*(.2+a()*.4),r=new G(new Ja(u*.14,n,3,6),g);r.position.set(f.x+Math.cos(t)*u*.97,f.y+p-n/2-.004,f.z+Math.sin(t)*u*.97),e.add(r)}let v=new G(new Xa(.0015,.0015,.014,4),new gr({color:1182728}));v.position.set(f.x,f.y+p+.004,f.z),e.add(v),i.push({pos:new V(f.x,f.y+p+.02,f.z),h:.035+u*.5,seed:a()*100,s:{444:1.8,434:1.35,460:1.3,451:0,457:.25,168:.5,203:.5,190:1.4,217:.7,228:.5,222:1.3,200:1.25}[t]??(p<.03?.95:1)})}{let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,170,90,1)`),r.addColorStop(.45,`rgba(255,140,60,0.35)`),r.addColorStop(1,`rgba(255,120,40,0)`),n.fillStyle=r,n.fillRect(0,0,128,128);let i=new gr({map:new ga(t),transparent:!0,depthWrite:!1,blending:2,color:new U(.32,.14,.03),polygonOffset:!0,polygonOffsetFactor:-2});for(let[t,n,r,a]of[[190,790,1.35,1],[452,822,.78,2.9]]){let o=hm(n),s=a===1?i:i.clone();a!==1&&s.color.multiplyScalar(a);let c=new G(new Bo(r,r*.8),s);c.rotation.x=-Math.PI/2,c.position.set(Y(t,n,o).x,.012,o),c.renderOrder=4,e.add(c)}}{let t=hm(790),n=Y(201,770,t),r=new K({color:11569738,metalness:.6,roughness:.4,side:2,emissive:new U(.28,.17,.07)}),i=new G(new Xa(.05,.03,.04,20,1,!0),r);i.position.set(n.x,n.y-.01,t),e.add(i);let a=new G(new Xa(.012,.016,n.y-.03,10),r);a.position.set(n.x,(n.y-.03)/2,t),e.add(a);let o=new G(new Xa(.025,.07,.05,16),r);o.position.set(n.x,.025,t),e.add(o)}let c=new Bo(1,1),l=new ni({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:`attribute vec4 aF; attribute float aS; uniform float uTime; varying vec2 vUv; varying float vSeed;
      void main(){ vUv = uv; vSeed = aF.w;
        float fl = 1.0 + 0.12 * sin(uTime * 13.0 + aF.w) + 0.08 * sin(uTime * 23.0 + aF.w * 2.1);
        vec3 c = aF.xyz; vec4 mv = modelViewMatrix * vec4(c, 1.0);
        float h = 0.088 * fl * aS; mv.xy += vec2(position.x * h * 0.55, (position.y + 0.32) * h);
        mv.x += sin(uTime * 7.0 + aF.w) * 0.0015 * (position.y + 0.5);
        gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vUv; varying float vSeed; uniform float uTime;
      void main(){ vec2 p = vUv - vec2(0.5, 0.3);
        // teardrop: round bottom, pointed top
        float w = mix(0.22, 0.02, clamp(p.y / 0.62, 0.0, 1.0));
        if (p.y < 0.0) w = 0.22 * sqrt(max(0.0, 1.0 - pow(p.y / 0.22, 2.0)));
        float d = abs(p.x) / max(w, 1e-3);
        float body = smoothstep(1.0, 0.55, d) * smoothstep(-0.24, -0.12, p.y) * smoothstep(0.66, 0.2, p.y);
        float core = smoothstep(0.7, 0.0, d) * smoothstep(-0.2, -0.05, p.y) * smoothstep(0.35, 0.02, p.y);
        float blue = smoothstep(0.9, 0.3, d) * smoothstep(-0.24, -0.16, p.y) * smoothstep(-0.02, -0.12, p.y);
        vec3 col = vec3(1.0, 0.45, 0.1) * body * 6.5 + vec3(1.0, 0.78, 0.42) * core * 14.0 + vec3(0.1, 0.18, 0.6) * blue * 1.2;
        float halo = exp(-dot(p * vec2(1.3, 1.0), p * vec2(1.3, 1.0)) * 7.0) * 0.32;
        col += vec3(1.0, 0.45, 0.12) * halo;
        gl_FragColor = vec4(col, 1.0); }`}),u=new Bi(c,l,i.length),d=new Float32Array(i.length*4),f=new Float32Array(i.length);i.forEach((e,t)=>{d.set([e.pos.x,e.pos.y,e.pos.z,e.seed],t*4),f[t]=e.s,u.setMatrixAt(t,new H)}),c.setAttribute(`aS`,new Mi(f,1)),c.setAttribute(`aF`,new Mi(d,4)),u.frustumCulled=!1,u.renderOrder=10,e.add(u);let p=new Fs(16742952,.65,1.4,2);p.position.set(Y(200,0,hm(785)).x-.12,.34,hm(785)-.05),e.add(p);let m=new Fs(16742952,1,.72,2);return m.position.set(.24,.32,.92),e.add(m),t.push({l:p,base:.65,seed:1,amp:.1},{l:m,base:1,seed:2,amp:.1}),xm[0].set(Y(200,0,hm(785)).x-.05,.3,hm(785)-.2,2.1),xm[1].set(Y(446,0,hm(815)).x,.18,hm(815)-.05,.6),xm[2].set(.42,.3,1.1,2.6),l}function Zp(e){let t=new ni({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,side:2,uniforms:{uTime:{value:0},uK:{value:1}},vertexShader:`varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv; varying vec3 vP; uniform float uTime, uK; uniform vec2 uSize; uniform float uCoreX;
      ${_m}
      void main(){
        vec2 q = vec2((vUv.x - 0.5) * uSize.x, vUv.y * uSize.y);     // metres from the bottom centre
        float y = q.y;
        // billowing, grainy dust lit from inside: a broad soft body broken up by slow fbm,
        // vertical falling streaks and fine grain; brightest a third of the way up
        float t = uTime;
        float f1 = vnoise(vec3(q.x * 3.0, y * 2.2 - t * 0.06, 1.7)), f2 = vnoise(vec3(q.x * 6.5 + 3.0, y * 4.5 - t * 0.1, 5.2));
        float f3 = vnoise(vec3(q.x * 13.0 + 7.0, y * 9.0 - t * 0.16, 2.9));
        float fb = f1 * 0.5 + f2 * 0.32 + f3 * 0.18;
        float bill = 0.15 + 1.6 * smoothstep(0.28, 0.78, fb);
        float xs = q.x + (f1 - 0.5) * 0.12;
        float sig = 0.22 + 0.12 * (1.0 - smoothstep(0.0, 1.2, y));
        float lobe = 0.2 + 0.8 * exp(-pow((y - 0.72) / 0.32, 2.0));
        float body = exp(-xs * xs / (sig * sig)) * smoothstep(0.0, 0.06, y) * (1.0 - smoothstep(0.95, 1.45, y)) * lobe;
        float s1 = vnoise(vec3(q.x * 28.0, y * 1.6 + t * 0.22, 1.3)), s2 = vnoise(vec3(q.x * 80.0, y * 3.0 + t * 0.4, 4.1));
        float streak = 0.45 + 0.8 * s1 * s1 * s1 + 0.35 * s2 * s2;
        float grain = 0.85 + 0.3 * vnoise(vec3(q * 260.0, t * 2.0));
        float cx = q.x - uCoreX;
        float core = 0.0;
        float beam = exp(-pow(q.x - uCoreX * 0.6, 2.0) / 0.0012) * smoothstep(0.9, 1.3, y) * (1.0 - smoothstep(1.4, 1.9, y)) * 0.12;
        float basin = exp(-pow((y - 0.012) / 0.03, 2.0)) * exp(-q.x * q.x / 0.09) * 0.4;
        float a = (body * bill * streak * grain + core + beam + basin) * uK;
        gl_FragColor = vec4(vec3(1.0, 0.84, 0.64) * a * 0.36, 1.0);
      }`}),n=Q.x,r=Q.z,i=2.1,a=1.4,o=Y(322,0,r).x,s=[];for(let[c,l]of[]){let u=new G(new Bo(a,i),t.clone());u.material.uniforms={uTime:t.uniforms.uTime,uK:{value:l},uSize:{value:new R(a,i)},uCoreX:{value:(n-o)*.55}},u.position.set(o,Z.top-.02+i/2,r+c),u.renderOrder=5,e.add(u),s.push({q:u,ox:o-n,dz:c})}let c=t.fragmentShader.replace(`uniform float uCoreX;`,`uniform float uCoreX; uniform float uVeil;`).replace(`float sig = 0.22 + 0.12 * (1.0 - smoothstep(0.0, 1.2, y));`,`float sig = 0.16 + 0.1 * (1.0 - smoothstep(0.0, 1.2, y));`).replace(`uniform float uVeil;`,`uniform float uVeil; uniform float uBladeX;`).replace(/gl_FragColor = vec4\(vec3\(1.0, 0.84, 0.64\) \* a \* [0-9.]+, 1.0\);/,`a *= mix(0.25, 1.0, smoothstep(uBladeX + 0.12, uBladeX - 0.2, q.x)); float av = clamp(a * uVeil, 0.0, 0.55); gl_FragColor = vec4(vec3(1.0, 0.8, 0.56) * a * 0.46, av);`);for(let[o,l,u]of[]){let d=a*u,f=new ni({transparent:!0,depthWrite:!1,side:2,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,uniforms:{uTime:t.uniforms.uTime,uK:{value:l},uSize:{value:new R(d,i)},uCoreX:{value:0},uVeil:{value:.9},uBladeX:{value:0}},vertexShader:t.vertexShader,fragmentShader:c}),p=new G(new Bo(d,i),f);p.position.set(Y(326,0,r+o).x,Z.top-.02+i/2,r+o),p.renderOrder=6,e.add(p),s.push({q:p,ox:p.position.x-n,dz:o,veil:f})}let l=tp(8),u=new Float32Array(30),d=new Float32Array(10);for(let e=0;e<10;e++){let t=l()*Math.PI*2,i=l()**1.5*.45;u.set([n+Math.cos(t)*i,Q.tip+l()*2.2,r+Math.sin(t)*i],e*3),d[e]=l()}let f=new Pr;f.setAttribute(`position`,new wr(u,3)),f.setAttribute(`aSeed`,new wr(d,1));let p=new ni({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:{uTime:t.uniforms.uTime,uPx:{value:1}},vertexShader:`attribute float aSeed; uniform float uTime, uPx; varying float vA;
      void main(){ vec3 p = position; float t = uTime * (0.05 + aSeed * 0.08) + aSeed * 10.0;
        p.y = ${Q.tip.toFixed(3)} + mod(p.y - ${Q.tip.toFixed(3)} - t, 2.2);
        p.x += sin(t * 3.0 + aSeed * 30.0) * 0.03; p.z += cos(t * 2.3 + aSeed * 17.0) * 0.03;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        vA = (0.4 + 0.6 * fract(aSeed * 7.13)) * smoothstep(0.0, 0.3, p.y - ${Q.tip.toFixed(3)}) * (1.0 - smoothstep(1.4, 2.2, p.y - ${Q.tip.toFixed(3)}));
        gl_PointSize = uPx * (1.2 + 2.0 * fract(aSeed * 3.7)) * 6.0 / -mv.z; }`,fragmentShader:`varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float a = exp(-dot(d, d) * 18.0) * vA; gl_FragColor = vec4(vec3(1.0, 0.75, 0.4) * a * 0.9, 1.0); }`}),m=new pa(f,p);m.frustumCulled=!1,m.renderOrder=6,e.add(m);let h=new V,g=new V,_=new V,v=new V,y=new V;function b(e){h.set(e.position.x-n,0,e.position.z-r).normalize(),g.set(h.z,0,-h.x);let t=Math.atan2(h.x,h.z);for(let i of s)if(i.q.position.set(n+g.x*i.ox+h.x*i.dz,i.q.position.y,r+g.z*i.ox+h.z*i.dz),i.q.rotation.y=t,i.veil){y.set(n,1.5,r),_.subVectors(y,e.position).normalize();let t=_.dot(h)===0?0:h.dot(v.subVectors(i.q.position,e.position))/_.dot(h);v.copy(e.position).addScaledVector(_,t).sub(i.q.position),i.veil.uniforms.uBladeX.value=v.dot(g)-.03}}return{m:t,pm:p,aim:b}}function Qp(e,t){let n=[[291,460,.25,.12,.44,.05],[367,428,.2,.13,.4,-.08],[340,370,.12,.05,.17,.2]],r=[];for(let[i,a,o,s,c,l]of n){let n=new Xa(1,1,1,10,40),u=n.attributes.position;for(let e=0;e<u.count;e++){let t=u.getY(e)+.5,n=Math.sin(Math.PI*t**.8)**.7,r=Math.atan2(u.getZ(e),u.getX(e)),a=.78+.22*Math.abs(Math.sin(t*31+r*2+i))*(.6+.4*Math.sin(t*71+i));u.setX(e,u.getX(e)*s*.42*n*a),u.setZ(e,u.getZ(e)*.012*n),u.setY(e,(t-.5)*c)}n.computeVertexNormals();let d=n.attributes.uv;for(let e=0;e<d.count;e++)d.setXY(e,d.getX(e)*.6,d.getY(e)*c/.32);let f=new Float32Array(u.count*4).fill(1);for(let e=0;e<u.count;e++)f[e*4+3]=0;n.setAttribute(`color`,new wr(f,4)),n.setAttribute(`aRed`,new wr(new Float32Array(u.count).fill(.45),1));let p=new G(n,t);p.position.copy(Y(i,a,o)),p.rotation.set(.2,l*2,l),p.castShadow=!0,e.add(p),r.push({m:p,y0:p.position.y,seed:i})}return r}async function $p(e,t={}){let n=await $f(`sword-shrine-assets/models/font.glb`),r=null;n.traverse(e=>{e.isMesh&&!r&&(r=e)}),n.updateMatrixWorld(!0);let i=r.geometry.attributes.position,a=new V,o=[],s=1e9,c=-1e9;for(let e=0;e<i.count;e+=2)a.fromBufferAttribute(i,e).applyMatrix4(r.matrixWorld),o.push(a.x,a.y,a.z),s=Math.min(s,a.y),c=Math.max(c,a.y);let l=c-s,u=0,d=0,f=0,p=[];for(let e=0;e<o.length;e+=3)o[e+1]>c-l*.12&&(p.push(e),u+=o[e],d+=o[e+2],f++);u/=f,d/=f;let m=0;for(let e of p)m=Math.max(m,Math.hypot(o[e]-u,o[e+2]-d));let h=0,g=1,_=0;for(let e=0;e<o.length;e+=3)if(o[e+1]<s+l*.35){let t=o[e]-u,n=o[e+2]-d,r=Math.hypot(t,n);r>h&&(h=r,g=t,_=n)}let v=Math.atan2(_,g),y=new ha;y.add(n),n.position.set(-u,-s,-d);let b=new ha;b.add(y);let x=Z.rim/m,S=(t.top||Z.top)/l;return y.scale.set(x,S,x),y.rotation.y=v-(t.stepAng??-.55),b.position.set(Z.x+(t.x||0),0,Z.z),b.scale.z=t.kz||1,n.traverse(e=>{if(e.isMesh){e.castShadow=!0,e.receiveShadow=!0;let n=e.material;n.envMapIntensity=.2,n.color=new U(t.color??6972767);let r=t.top||Z.top;n.onBeforeCompile=e=>{e.uniforms.uEntry={value:new V(Q.x,r,Q.z)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPW; varying vec3 vPN;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vPW = (modelMatrix * vec4(transformed, 1.0)).xyz; vPN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPW; varying vec3 vPN; uniform vec3 uEntry;`).replace(`#include <map_fragment>`,`#include <map_fragment>
          { float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15)); diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, 0.55) * vec3(0.97, 0.98, 1.02);
            float topK = smoothstep(${(r-.2).toFixed(3)}, ${(r-.15).toFixed(3)}, vPW.y) * smoothstep(0.35, 0.75, normalize(vPN).y);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.55, 0.47, 0.37) * (0.6 + 0.8 * l), topK); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          { float d = length((vPW - uEntry) * vec3(1.0, 1.0, 0.7)); float up = smoothstep(${(r-.24).toFixed(3)}, ${(r-.12).toFixed(3)}, vPW.y);
            totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.72, 0.42) * up * (1.4 / (1.0 + d * d / 0.05) + 0.9 * exp(-d * d / 0.5)); }`)},n.customProgramCacheKey=()=>`pedestal`+r.toFixed(3)}}),b.userData={rim:m,Hm:l,stepAng:v,kx:x,ky:S},e.add(b),b}async function em(e,t){let n=await $f(`sword-shrine-assets/models/${t.model}.glb`),r;n.traverse(e=>{e.isMesh&&(r=e)}),n.updateMatrixWorld(!0);let i=r.geometry.clone();i.applyMatrix4(r.matrixWorld),i.computeBoundingBox();let a=i.boundingBox,o=a.max.y-a.min.y,s=(a.min.x+a.max.x)/2,c=(a.min.z+a.max.z)/2,l=i.attributes.position,u=i.attributes.normal;Math.cos(t.yaw*Math.PI/180),Math.sin(t.yaw*Math.PI/180);let d=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},f=0,p=0;for(let e=0;e<l.count;e++)(l.getY(e)-a.min.y)/o>.985&&(f+=(l.getX(e)-s)/o,p++);f/=Math.max(1,p);let m=e=>t.bladeZ0-t.lean*(e-.45);m(t.hr);let h=new Float32Array(l.count);for(let e=0;e<l.count;e++){let n=(l.getX(e)-s)/o,r=(l.getY(e)-a.min.y)/o,i=(l.getZ(e)-c)/o,p=u.getX(e),g=u.getY(e),_=u.getZ(e),v=r>.12?d(.04,.022,Math.abs(n-f))*d(.06,.03,Math.abs(i-m(r))):0;h[e]=r>t.hr-.02&&r<.99?d(.03,.018,Math.abs(n-f))*d(.045,.025,Math.abs(i-m(r))):0;let y=Math.max(0,r-t.hr);i+=t.lean*y,g-=t.lean*_;let b,x;r<t.hr?(x=t.rimY/t.hr,b=r*x):r<t.hg?(x=(t.guardY-t.rimY)/(t.hg-t.hr),b=t.rimY+(r-t.hr)*x):(x=(t.top-t.guardY)/(1-t.hg),b=t.guardY+(r-t.hg)*x);let S=Math.max(d(t.hr-t.blend*.3,t.hr+t.blend,r),v),C=t.gFont+(t.gTree-t.gFont)*S,w=(n-t.fx)*C+t.x+(t.xTop-t.x)*S,T=(i-t.fz)*C*(1+(t.gFontZ-1)*(1-S))+t.z;if(b>.1&&b<t.rimY-.06&&T>0&&w>-.5&&w<.55){let e=Math.hypot(w,T),n=.52*t.gFontZ,r=d(.1,.2,b)*d(t.rimY-.06,t.rimY-.2,b)*d(-.5,-.3,w)*d(.55,.4,w);if(e>n&&r>0){let t=1+(n/e-1)*r;w*=t,T*=t}}if(w<t.pullL&&(w=t.pullL+(w-t.pullL)*t.pullK),b<.45){let e=Math.hypot(w,T),n=t.sprawl;if(e>n){let r=(n+(e-n)*(t.sprawlK+(1-t.sprawlK)*d(.45,.2,.45-b)*0))/e;w*=r,T*=r}}l.setXYZ(e,Z.x+w,b,Z.z+T),p/=C,g/=x,_/=C;let E=Math.hypot(p,g,_)||1;u.setXYZ(e,p/E,g/E,_/E)}i.computeBoundingBox(),i.computeBoundingSphere();{let e=0,n=0,r=0;for(let i=0;i<l.count;i++)l.getY(i)>t.top-.06&&(e+=l.getX(i),n+=l.getZ(i),r++);r&&(Q.x=e/r,Q.z=n/r)}let g=r.material,_=new K({map:g.map,normalMap:g.normalMap,roughnessMap:g.roughnessMap,metalnessMap:g.metalnessMap,roughness:g.roughness,metalness:g.metalness,envMapIntensity:.3,color:new U(...t.tint),side:0});_.onBeforeCompile=e=>{e.uniforms.uAxis={value:new V(Q.x,0,Q.z)},e.uniforms.uNoTop={value:+!!t.noTop},e.uniforms.uCutY={value:t.cutY??3.02},t.noTop&&Jp(e,.08,1.1,3.3,.24,.95),e.uniforms.uFontZ={value:Z.z},e.uniforms.uClipY={value:t.clipY??t.rimY-.07},e.uniforms.uBowl={value:t.bowl||new B(0,0,.001,.001)},e.uniforms.tCrack={value:X.bark_c},e.uniforms.uGlow={value:new V(1,.82,.62).multiplyScalar(1.15)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vWN;
attribute float aAO; varying float vAO;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal); vAO = aAO;`),e.uniforms.uCand={value:xm},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP; varying vec3 vWN; varying float vAO; uniform vec3 uAxis; uniform float uNoTop; uniform float uCutY; uniform float uFontZ; uniform vec3 uGlow; uniform float uClipY; uniform vec4 uBowl; uniform sampler2D tCrack;
`+_m+Sm).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
{ float brk = uNoTop > 0.5 ? (vnoise(vWP * 34.0) * 0.07 + vnoise(vWP * 9.0) * 0.05) : 0.0;   // splintered, not sawn
if (uNoTop > 0.5 && vWP.y > uCutY + brk && length(vWP.xz - uAxis.xz) < 0.75) discard;
if (uNoTop > 0.5 && vWP.y > 2.96 + brk && abs(vWP.x - uAxis.x) > mix(0.165, 0.12, smoothstep(3.18, 3.26, vWP.y)) && length(vWP.xz - uAxis.xz) < 0.75) discard; }
if (vWP.y < uClipY) discard;
if (vWP.y < uClipY + 0.16 && length((vWP.xz - uBowl.xy) / uBowl.zw) < 0.93) discard;
if (vWP.x > -0.33 && vWP.x < -0.15 && vWP.y > 2.95 && vWP.y < 3.2 && abs(vWP.z - uAxis.z) < 0.4) discard;
if (vWP.x > 0.28 && vWP.y > 3.1 && vWP.y < 3.5 && abs(vWP.z - uAxis.z) < 0.4) discard;
if (vWP.x > -0.01 && vWP.x < 0.09 && vWP.y > 1.05 && vWP.y < 1.75 && vWP.z > 0.25) discard;
if (vWP.x > 0.38 && vWP.y < 0.45 && vWP.z > 0.35) discard;
if (abs(vWP.x - uAxis.x) < 0.1 && vWP.z - uAxis.z > 0.03 && vWP.y > 0.95 && vWP.y < 1.8) discard;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { // the scan's texture is striped like planed timber: keep only a softened version of its light and dark,
          // on a grey-tan driftwood base; the triplanar bark detail (withDetail) supplies the grooves
          float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          diffuseColor.rgb = ${mm?`mix(vec3(l), diffuseColor.rgb, 0.42) * vec3(1.02, 0.95, 0.86) * 1.12`:`vec3(0.5, 0.44, 0.37) * clamp(pow(dot(texture2D(map, vMapUv, 2.5).rgb, vec3(0.3, 0.55, 0.15)) / 0.38, 1.25), 0.12, 1.8) * (0.8 + 0.4 * l / max(0.05, dot(texture2D(map, vMapUv, 2.5).rgb, vec3(0.3, 0.55, 0.15))) * 0.5)`}; }
        diffuseColor.rgb *= mix(0.12, 1.0, pow(clamp(vAO, 0.0, 1.0), 1.6));   // deep gaps between the strands
        diffuseColor.rgb *= 1.0 - 0.65 * smoothstep(-0.74, -0.68, vWP.x) * smoothstep(-0.46, -0.52, vWP.x) * smoothstep(0.82, 0.9, vWP.y) * smoothstep(1.25, 1.15, vWP.y) * smoothstep(0.2, 0.3, vWP.z);
        float crLine = 2.67 + 0.57 * vWP.x + 0.35 * max(vWP.x - 0.25, 0.0), crD = vWP.y - crLine; float crR = smoothstep(-0.02, 0.06, vWP.x) * smoothstep(0.72, 0.62, vWP.x) * smoothstep(-0.13, -0.07, crD) * smoothstep(0.1, 0.04, crD);
        { // left of the grip, under the guard: dark crust, not pale wood (reference x 290-320 px, y 226-340)
          float cb = smoothstep(-0.36, -0.32, vWP.x) * smoothstep(-0.1, -0.14, vWP.x) * smoothstep(2.38, 2.48, vWP.y) * smoothstep(3.2, 3.1, vWP.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.05, 0.018, 0.01), vec3(0.18, 0.06, 0.03), smoothstep(0.4, 0.8, vnoise(vWP * 30.0))), cb * 0.9); }
        { // deep dry cracks: the bark texture's dark grooves, triplanar in world space
          vec3 an = abs(normalize(vWN)); an /= (an.x + an.y + an.z);
          float cx = texture2D(tCrack, vWP.zy * vec2(1.7, 0.8)).r, cy = texture2D(tCrack, vWP.xz * 1.7).r, cz = texture2D(tCrack, vWP.xy * vec2(1.7, 0.8)).r;
          float cr = cx * an.x + cy * an.y + cz * an.z;
          diffuseColor.rgb *= mix(0.36, 1.12, smoothstep(0.2, 0.62, cr)); }
        // the outer left of the trunk sits away from the light: dusty grey-brown
        diffuseColor.rgb *= mix(1.0, 0.5, smoothstep(-0.45, -0.85, vWP.x - uAxis.x));
        float lowK = smoothstep(0.7, 0.02, vWP.y);
        diffuseColor.rgb *= mix(1.0, 0.42, lowK);
        // roots reaching toward the camera sit in the altar's own shadow: ashen, dark
        float frontK = smoothstep(0.35, 0.75, vWP.z - uFontZ) * smoothstep(0.75, 0.1, vWP.y) * smoothstep(-0.55, -0.25, vWP.x - uAxis.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.3, 0.32, 0.36), frontK);
        // the carved font itself is near-black iron-stone below its rim
        float fontK = smoothstep(0.8, 0.7, vWP.y) * smoothstep(0.1, 0.2, vWP.y) * smoothstep(0.62 * 1.5, 0.45, length((vWP.xz - vec2(uAxis.x + ${(Cm.x-Cm.xTop).toFixed(3)}, uFontZ)) * vec2(1.0, 0.67)));
        diffuseColor.rgb *= mix(1.0, 0.55, fontK);
        // everything low on the centre and right is ashen and in shadow; the left flare stays pale
        float ashK = smoothstep(-0.4, -0.12, vWP.x - uAxis.x) * smoothstep(0.62, 0.18, vWP.y) * (1.0 - frontK);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.34, 0.35, 0.38), ashK);
        float charK = smoothstep(0.12, 0.38, vWP.x - uAxis.x) * smoothstep(1.25, 0.5, vWP.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.028, 0.03), charK);
        float ax = length(vWP.xz - uAxis.xz);
        float guardK = smoothstep(3.08, 3.15, vWP.y) * (1.0 - smoothstep(3.4, 3.46, vWP.y)) * smoothstep(0.55, 0.4, ax);
        { float gl = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.55, 0.45) * (0.55 + 0.9 * gl), guardK); }
        // sparse dark-maroon flecks on the upper column and the crown, clustered in the grooves
        float band = smoothstep(2.2, 2.6, vWP.y) * (1.0 - smoothstep(3.35, 3.45, vWP.y)) * smoothstep(0.42, 0.16, ax);
        float n1 = vnoise(vWP * 48.0), n2 = vnoise(vWP * 11.0 + 3.0);
        float lumA = dot(diffuseColor.rgb, vec3(0.333));
        float crust = smoothstep(0.66, 0.78, n1 * 0.55 + n2 * 0.45 + (0.3 - lumA) * 0.5) * max(band, guardK * 1.2);
        vec3 redc = mix(vec3(0.075, 0.02, 0.008), vec3(0.21, 0.075, 0.035), smoothstep(0.55, 0.9, n1));
        diffuseColor.rgb = mix(diffuseColor.rgb, redc, crust * 0.9);
        if (uNoTop > 0.5) { // ancient roots: lichen and moss settle in the grooves that face the sky, low down
          float up = clamp(normalize(vWN).y, 0.0, 1.0);
          float grv = 1.0 - smoothstep(0.22, 0.55, dot(texture2D(tCrack, vWP.xz * 1.9).rgb, vec3(0.333)));
          float moss = smoothstep(0.15, 0.7, up) * smoothstep(2.1, 0.9, vWP.y) * smoothstep(0.42, 0.68, vnoise(vWP * 5.5)) * (0.45 + 0.55 * grv);
          vec3 mc = mix(vec3(0.10, 0.13, 0.06), vec3(0.28, 0.30, 0.17), vnoise(vWP * 38.0));
          diffuseColor.rgb = mix(diffuseColor.rgb, mc, moss * 0.7);
          float lich = smoothstep(0.7, 0.86, vnoise(vWP * 17.0 + 7.0)) * smoothstep(0.1, 0.5, up) * smoothstep(3.0, 1.6, vWP.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.55), lich * 0.35);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.82, mix(0.4, 0.62, clamp(roughnessFactor, 0.0, 1.0)), smoothstep(0.35, 0.8, vAO));`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = 0.0;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(0.8, 0.12, 0.05) * crust * smoothstep(0.75, 0.95, n1) * 0.12;
        { // the blade's light: a line source along the sword from the basin to mid-height
          vec3 ap = vec3(uAxis.x, clamp(vWP.y, 1.0, 3.1), uAxis.z - 0.12);
          vec3 L = ap - vWP; float d = length(L); L /= max(d, 1e-3);
          float wrap = clamp(dot(normalize(vWN), L) * 0.6 + 0.4, 0.0, 1.0);
          float fall = 1.0 / (1.0 + d * d / 0.07) * smoothstep(3.4, 2.9, vWP.y) * smoothstep(0.8, 1.0, vWP.y);
          totalEmissiveRadiance += diffuseColor.rgb * uGlow * wrap * fall;
          totalEmissiveRadiance += candleBounce(vWP, vWN, diffuseColor.rgb);
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.8, 0.55) * crR * 1.0;
        }`)};let v=i.index.array,y=[],b=[];for(let e=0;e<v.length;e+=3){let t=v[e],n=v[e+1],r=v[e+2];(h[t]+h[n]+h[r]>1.8?b:y).push(t,n,r)}let x=i.clone();x.setIndex(b),i.setIndex(y);let S=new K({color:5593182,metalness:1,roughness:.34,envMap:t.envMap||null,envMapIntensity:.75});S.onBeforeCompile=e=>{e.uniforms.uGuard={value:t.guardY},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP2;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWP2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWP2; uniform float uGuard;
`+_m).replace(`#include <map_fragment>`,`#include <map_fragment>
        float gripK = smoothstep(uGuard + 0.02, uGuard + 0.06, vWP2.y);
        float n = vnoise(vWP2 * 60.0), wrap = sin(vWP2.y * 180.0 + atan(vWP2.z, vWP2.x) * 2.0) * 0.5 + 0.5;
        diffuseColor.rgb = mix(diffuseColor.rgb * (0.85 + 0.3 * n), vec3(0.035, 0.027, 0.022) * (0.75 + 0.5 * wrap), gripK);
        // a little rust creeping up from the point
        float rust = smoothstep(1.45, 1.0, vWP2.y) * smoothstep(0.35, 0.7, vnoise(vWP2 * 22.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.07, 0.035), rust * 0.7);`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.38 + 0.16 * vnoise(vWP2 * vec3(90.0, 6.0, 90.0)), 0.85, max(gripK, rust * 0.8));`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = mix(1.0, 0.0, max(gripK, rust * 0.8));`)};let C=new G(x,S);C.castShadow=!0,C.receiveShadow=!0,e.add(C),e.userData.scanSword=C,ep(_,mm?{k:1,scale:5.5,albedo:.5}:t.noTop?{k:1.5,scale:6.2,albedo:.95,far:.9,bump:2.3}:{k:1.3,scale:4.6,albedo:.75});let w=new G(i,_);w.castShadow=!0,w.receiveShadow=!0;let T=e=>(e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vCY;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCY = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vCY;`).replace(`void main() {`,`void main() {
if (vCY < `+(t.clipY??t.rimY-.07).toFixed(3)+`) discard;`)},e);return w.customDepthMaterial=T(new qo({depthPacking:Le})),w.customDistanceMaterial=T(new Jo),e.add(w),w}function tm(e,t,n){let r=new ic,i=[];for(let e=0;e<12;e++){let t=e/12*6.283;r.set(new V(Z.x+Math.cos(t)*.36,3,Z.z+Math.sin(t)*.36),new V(0,-1,0));let a=r.intersectObject(n,!0).find(e=>e.point.y<1.12&&e.point.y>.6);a&&i.push(a.point.y)}i.sort((e,t)=>e-t);let a=e.userData.baseTop,o=a?a.y:i.length?i[i.length>>1]:Z.top;e.userData.capY=o;let s=document.createElement(`canvas`);s.width=s.height=1024;let c=s.getContext(`2d`),l=tp(31);c.fillStyle=`#b09878`,c.fillRect(0,0,1024,1024);for(let e=0;e<900;e++){let e=110+l()*70;c.fillStyle=`rgba(${e|0},${e*.88|0},${e*.72|0},${.08+l()*.12})`,c.beginPath(),c.arc(l()*1024,l()*1024,8+l()*60,0,7),c.fill()}for(let e=0;e<4e3;e++){let e=60+l()*150;c.fillStyle=`rgba(${e|0},${e*.9|0},${e*.78|0},${.3+l()*.5})`,c.save(),c.translate(l()*1024,l()*1024),c.rotate(l()*6.3),c.fillRect(0,0,2+l()*9,2+l()*6),c.restore()}let u=(e,t,n,r,i,a)=>{c.save(),c.translate(e,t),c.rotate(i);let o=c.createLinearGradient(-n/2,0,n/2,0);o.addColorStop(0,`rgb(${a[0]-30},${a[1]-30},${a[2]-30})`),o.addColorStop(.5,`rgb(${a[0]},${a[1]},${a[2]})`),o.addColorStop(1,`rgb(${a[0]-20},${a[1]-25},${a[2]-30})`),c.fillStyle=o,c.fillRect(-n/2,-r/2,n,r),c.strokeStyle=`rgba(70,50,30,0.35)`,c.lineWidth=1.5;for(let e=-r/2+14;e<r/2-10;e+=11)c.beginPath(),c.moveTo(-n/2+12,e),c.lineTo(-n/2+12+(n-24)*(.6+l()*.4),e),c.stroke();c.strokeStyle=`rgba(40,25,15,0.5)`,c.lineWidth=2,c.strokeRect(-n/2,-r/2,n,r),c.restore()};for(let e=0;e<9;e++){let e=l()*6.283,t=120+l()*300;u(512+Math.cos(e)*t,512+Math.sin(e)*t,110+l()*90,150+l()*90,e+(l()-.5)*1.2,[222-l()*30|0,196-l()*30|0,150-l()*30|0])}for(let e=0;e<1;e++)c.save(),c.translate(512+(l()-.5)*600,512+(l()-.5)*600),c.rotate(l()*6.283),c.fillStyle=[`#4a2418`,`#2d2a24`,`#5a3a1e`,`#3a1d14`][e],c.fillRect(-90,-120,180,240),c.strokeStyle=`rgba(200,160,90,0.4)`,c.lineWidth=4,c.strokeRect(-75,-105,150,210),c.restore();for(let e=0;e<14;e++)c.fillStyle=`rgba(235,220,190,${.5+l()*.4})`,c.beginPath(),c.ellipse(l()*1024,l()*1024,8+l()*26,6+l()*16,l()*3,0,7),c.fill();let d=c.createRadialGradient(512,512,430,512,512,512);d.addColorStop(0,`rgba(0,0,0,0)`),d.addColorStop(.55,`rgba(60,52,44,0.9)`),d.addColorStop(1,`rgba(40,34,28,1)`),c.fillStyle=d,c.fillRect(0,0,1024,1024);let f=new ga(s);f.colorSpace=Re,f.anisotropy=t;let p=(e,t)=>{e.onBeforeCompile=e=>{e.uniforms.uEntry={value:new V(Q.x,o,Q.z)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vBW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBW; uniform vec3 uEntry;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float d = length((vBW - uEntry) * vec3(1.0, 1.0, 0.75)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.7, 0.4) * `+t.toFixed(2)+` * (0.25 / (1.0 + d * d / 0.03) + 0.9 * exp(-d * d / 0.7)); }`)},e.customProgramCacheKey=()=>`bladeLit`+t},m=new K({map:f,roughness:.9,envMapIntensity:.2});p(m,4.2);let h=new G(new Ya(Z.rim*.97,64),m);h.rotation.x=-Math.PI/2,h.position.set(Z.x,o+.006,Z.z),a&&(h.position.set(a.x,o+.012,a.z),h.rotation.x=-Math.PI/2+a.tilt,h.scale.set(a.rx*.93/(Z.rim*.97),a.rz*.93/(Z.rim*.97),1)),h.receiveShadow=!0,e.add(h);let g=new K({color:12887412,roughness:.8,side:2,envMapIntensity:.2});p(g,1.3);for(let t=0;t<4;t++){let n=t/4*6.283+l()*.5,r=Z.rim*(.55+l()*.4),i=new Bo(.16+l()*.08,.2+l()*.1,6,1),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e);a.setZ(e,(Math.abs(t)*5)**2*.02*(l()>.5?1:-1))}i.computeVertexNormals();let s=new G(i,g);s.rotation.set(-Math.PI/2+(l()-.5)*.3,0,n),s.position.set(Z.x+Math.cos(n)*r,o+.014+l()*.02,Z.z+Math.sin(n)*r),s.castShadow=s.receiveShadow=!0,e.add(s)}if(!a){let t=new G(new Xa(Z.rim+.014,Z.rim+.008,.055,64,1,!0),new K({color:2762532,metalness:.8,roughness:.55,side:2}));t.scale.z=Cm.gFontZ,t.position.set(Z.x+Cm.x,Cm.rimY-.07,Z.z),t.castShadow=t.receiveShadow=!0,e.add(t);let n=new Uo(.009,8,6),r=new K({color:4866104,metalness:.9,roughness:.4});for(let t=0;t<28;t++){let i=t/28*6.283,a=new G(n,r);a.position.set(Z.x+Cm.x+Math.cos(i)*(Z.rim+.018),Cm.rimY-.07,Z.z+Math.sin(i)*(Z.rim+.018)*Cm.gFontZ),e.add(a)}}let _=new ha;for(let e=0;e<3;e++){let t=new G(new Jr(.2,.012,.15),g);t.position.set((l()-.5)*.02,e*.013,(l()-.5)*.02),t.rotation.y=(l()-.5)*.3,t.castShadow=t.receiveShadow=!0,_.add(t)}_.position.copy(Y(398,600,Z.z+.18)),_.position.y=o+.01,_.rotation.y=.5,e.add(_);let v=new G(new Jr(.2,.05,.26),new K({color:3940374,roughness:.7}));v.position.copy(Y(272,600,Z.z+.2)),v.position.y=o+.03,v.rotation.set(.1,.8,.05),v.castShadow=v.receiveShadow=!0,e.add(v)}function nm(e,t){let n=Rp(wm.map(e=>({pts:e.map(Kp),rad:e.map(e=>e[3]),kind:1,braid:1})),17),r=n.map(Bp),i=0;r.forEach(e=>i+=e.count);let a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2),c=new Float32Array(i*4),l=new Float32Array(i),u=[],d=0;r.forEach((e,t)=>{let i=t>=r.length-n.filter(e=>e.id===n[n.length-1].id).length?.18:.8;a.set(e.pos,d*3),o.set(e.nor,d*3),s.set(e.uv,d*2);for(let t=0;t<e.count;t++)c.set([i,i,i,1],(d+t)*4);for(let t of e.index)u.push(t+d);d+=e.count});let f=new Pr;f.setAttribute(`position`,new wr(a,3)),f.setAttribute(`normal`,new wr(o,3)),f.setAttribute(`uv`,new wr(s,2)),f.setAttribute(`color`,new wr(c,4)),f.setAttribute(`aRed`,new wr(l,1)),f.setIndex(u);let p=t;if(Cm.noTop){p=t.clone();let e=t.onBeforeCompile;p.onBeforeCompile=(t,n)=>{e(t,n),Jp(t,.035,.35,1.5)},p.customProgramCacheKey=()=>`bark-wind`}let m=new G(f,p);m.castShadow=!0,e.add(m)}async function rm(e,t=()=>!0){let n=await $f(`sword-shrine-assets/models/flare.glb`),r;n.traverse(e=>{e.isMesh&&(r=e)}),n.updateMatrixWorld(!0);let i=r.geometry.clone();i.applyMatrix4(r.matrixWorld),i.computeBoundingBox();let a=i.boundingBox,o=a.max.y-a.min.y,s=(a.min.x+a.max.x)/2,c=(a.min.z+a.max.z)/2;i.translate(-s,-a.min.y,-c),i.scale(1/o,1/o,1/o);for(let n of Tm){if(!t(n))continue;let a=i.clone();if(n.flip&&a.rotateZ(Math.PI),a.rotateY(n.yaw*Math.PI/180),a.scale(n.h*(n.sx||1),n.h,n.h*(n.sz||1)),n.x===`sword`){a.translate(Q.x,n.y,Q.z);let e=a.attributes.position;for(let t=0;t<e.count;t++){let n=e.getY(t),r=Math.min(1,Math.max(0,(3.05-n)/.45)),i=1+1.3*r*r*(3-2*r);e.setX(t,Q.x+(e.getX(t)-Q.x)*i),e.setZ(t,Q.z+(e.getZ(t)-Q.z)*i)}a.computeVertexNormals()}else a.translate(Z.x+Cm.x+n.x,-.02,Z.z+n.z);let o=r.material.clone();o.envMapIntensity=.25;let s=n.char;o.onBeforeCompile=e=>{e.uniforms.uAx={value:new V(Q.x,0,Q.z)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vRW; varying vec3 vRN;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vRW = (modelMatrix * vec4(transformed, 1.0)).xyz; vRN = normalize(mat3(modelMatrix) * objectNormal);`),e.uniforms.uCand={value:xm},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vRW; varying vec3 vRN; uniform vec3 uAx;
`+Sm).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
          { vec3 ap = vec3(uAx.x, clamp(vRW.y, 1.0, 3.1), uAx.z); vec3 L = ap - vRW; float d = length(L); L /= max(d, 1e-3);
            float wrap = clamp(dot(normalize(vRN), L) * 0.5 + 0.5, 0.0, 1.0);
            totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.8, 0.58) * ${n.crust?`2.4`:`0.25`} * wrap / (1.0 + d * d / 0.08);
            totalEmissiveRadiance += candleBounce(vRW, vRN, diffuseColor.rgb); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
          { float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
            diffuseColor.rgb = mix(vec3(l), diffuseColor.rgb, 0.4) * vec3(1.0, 0.94, 0.86) * ${n.crust?`1.05`:`0.95`};
            diffuseColor.rgb *= mix(1.0, 0.6, smoothstep(0.25, 0.0, vRW.y));
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.055, 0.055, 0.062) * (0.5 + 1.2 * l), ${s.toFixed(2)});
            ${n.crust?`{ float n1 = 0.5 + 0.5 * sin(vRW.x * 83.0 + sin(vRW.y * 71.0) * 2.0) * sin(vRW.z * 67.0 + vRW.y * 53.0 + sin(vRW.x * 41.0));
              float n2 = sin(vRW.x * 31.0 + sin(vRW.y * 23.0) * 2.0) * sin(vRW.y * 27.0 + vRW.z * 19.0);
              float crust = smoothstep(0.7, 0.9, n2 * 0.6 + (0.36 - l) * 1.0) * smoothstep(2.3, 2.7, vRW.y) * step(0.62, n1);
              diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.15, 0.022, 0.02), vec3(0.38, 0.08, 0.065), n1), crust * 0.85); }`:``} }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.48, 0.68, clamp(roughnessFactor, 0.0, 1.0));`)},o.customProgramCacheKey=()=>`rootmass`+s.toFixed(2)+(n.crust?`c`:``),ep(o,{k:.9,scale:6.5,albedo:s>.5?.25:.5});let c=new G(a,o);c.castShadow=!0,c.receiveShadow=!0,e.add(c)}}async function im(e,t){let n=await $f(`sword-shrine-assets/models/${t.model}.glb`),r;n.traverse(e=>{e.isMesh&&(r=e)}),n.updateMatrixWorld(!0);let i=r.geometry.clone();i.applyMatrix4(r.matrixWorld),i.computeBoundingBox();let a=i.boundingBox,o=a.max.y-a.min.y;i.translate(-(a.min.x+a.max.x)/2,-a.min.y,-(a.min.z+a.max.z)/2),i.rotateY(t.yaw*Math.PI/180);let s=t.h/o;i.scale(s*t.s,s,s*t.s*t.sz),t.tilt&&i.rotateX(t.tilt),i.translate(Z.x+Cm.x+t.x,t.dy,Z.z+t.z),i.computeBoundingBox(),i.computeBoundingSphere();{let n=i.attributes.position,r=i.attributes.normal,a=new Map;for(let e=0;e<n.count;e++){let t=n.getY(e);if(r.getY(e)>.8&&t>.55&&t<1.3){let e=Math.round(t*100);a.set(e,(a.get(e)||0)+1)}}let o=0,s=0;for(let[e,t]of a)t>o&&(o=t,s=e/100);let c=1e9,l=-1e9,u=1e9,d=-1e9;for(let e=0;e<n.count;e++)Math.abs(n.getY(e)-s)<.05&&r.getY(e)>.7&&(c=Math.min(c,n.getX(e)),l=Math.max(l,n.getX(e)),u=Math.min(u,n.getZ(e)),d=Math.max(d,n.getZ(e)));e.userData.baseTop={y:s,x:(c+l)/2,z:(u+d)/2,rx:(l-c)/2,rz:(d-u)/2,tilt:t.tilt||0}}let c=r.material;c.envMapIntensity=.25;let l=e.userData.baseTop.y+.04;c.onBeforeCompile=t=>{t.uniforms.uEntry={value:new V(Q.x,l,Q.z)},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBW; varying vec3 vBN;
attribute float aAO; varying float vAO;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vBW = (modelMatrix * vec4(transformed, 1.0)).xyz; vBN = normalize(mat3(modelMatrix) * objectNormal); vAO = aAO;`),t.uniforms.uCand={value:xm};let n=e.userData.baseTop;t.uniforms.uBT={value:new B(n.x,n.z,n.rx*1.04,n.rx*1.14)},t.uniforms.uLid={value:new V(n.y-.035,Math.tan(n.tilt||0),n.z)},t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBW; varying vec3 vBN; varying float vAO; uniform vec3 uEntry; uniform vec4 uBT; uniform vec3 uLid;
`+Sm).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (vBW.y > uLid.x - uLid.y * (vBW.z - uLid.z) && length((vBW.xz - uBT.xy) / uBT.zw) < 1.0) discard;
if (vBW.x > 1.3) discard;`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { float l = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          // pale roots toward bleached bone; everything low and in front cools into ash
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.52, 0.48, 0.42) * pow(l / 0.4, 1.3), 0.35 * smoothstep(0.25, 0.45, l));
          float gold = smoothstep(0.12, 0.3, diffuseColor.r - diffuseColor.b);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.12, 0.08), gold * 0.7);
          diffuseColor.rgb *= mix(1.0, 0.5, smoothstep(0.3, 0.8, normalize(vBN).z) * smoothstep(0.85, 0.5, vBW.y));
          // the font is dark iron-stone: desaturate and darken everything that isn't its upward face
          float upF = smoothstep(0.55, 0.85, normalize(vBN).y);
          float l2 = dot(diffuseColor.rgb, vec3(0.3, 0.55, 0.15));
          float stepK = smoothstep(0.08, 0.2, vBW.x - uBT.x - 0.1) * smoothstep(0.1, 0.35, vBW.z) * smoothstep(0.45, 0.3, vBW.y);   // the lit stepped block, lower right
          diffuseColor.rgb = mix(mix(mix(vec3(l2), diffuseColor.rgb, 0.45) * 0.38, diffuseColor.rgb * vec3(1.1, 0.95, 0.8), stepK), diffuseColor.rgb, upF);
          diffuseColor.rgb *= mix(0.15, 1.0, pow(clamp(vAO, 0.0, 1.0), 1.5));
          diffuseColor.rgb *= 1.0 - 0.85 * smoothstep(0.45, 0.55, vBW.x) * smoothstep(0.35, 0.45, vBW.y) * smoothstep(1.0, 0.9, vBW.y);   // the curled horn on the right is near-black
          // the notched outer ring of the top (the scan's 'wheel') is dark weathered stone, not pale wood
          float ring = smoothstep(0.72, 0.8, length((vBW.xz - uBT.xy) / uBT.zw)) * smoothstep(0.55, 0.75, vBW.y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(l2) * vec3(0.5, 0.46, 0.42), ring * 0.85); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.85, mix(0.36, 0.58, clamp(roughnessFactor, 0.0, 1.0)), smoothstep(0.35, 0.8, vAO));`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        { float d = length((vBW - uEntry) * vec3(1.0, 1.0, 0.7)); float up = smoothstep(${(l-.25).toFixed(3)}, ${(l-.08).toFixed(3)}, vBW.y) * smoothstep(0.2, 0.7, normalize(vBN).y);
          totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.72, 0.42) * up * (1.2 / (1.0 + d * d / 0.06) + 1.8 * exp(-d * d / 0.6));
          totalEmissiveRadiance += candleBounce(vBW, vBN, diffuseColor.rgb); }`)},c.customProgramCacheKey=()=>`basescan`,ep(c,{k:.55,scale:6,albedo:.3});let u=new G(i,c);return u.castShadow=!0,u.receiveShadow=!0,e.add(u),u}async function am(e){let t;try{t=await $f(`sword-shrine-assets/models/heap.glb`)}catch{return}let n;t.traverse(e=>{e.isMesh&&(n=e)}),t.updateMatrixWorld(!0);let r=n.geometry.clone();r.applyMatrix4(n.matrixWorld),r.computeBoundingBox();let i=r.boundingBox;i.getSize(new V),r.translate(-(i.min.x+i.max.x)/2,-i.min.y,-(i.min.z+i.max.z)/2);for(let t of Dm){let i=r.clone();i.rotateY(t.yaw*Math.PI/180),i.computeBoundingBox();let a=i.boundingBox.getSize(new V);i.scale(t.w/a.x,t.h/a.y,t.d/a.z),i.translate(Z.x+Cm.x+t.x,-.03,Z.z+t.z),i.computeVertexNormals();let o=n.material.clone();o.envMapIntensity=.15;let s=(t.dark||1).toFixed(2);o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= vec3(0.55, 0.6, 0.72) * `+s+`;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = max(roughnessFactor, 0.9);`)},o.customProgramCacheKey=()=>`heap`+(t.dark||1),ep(o,{k:.8,scale:7,albedo:.2});let c=new G(i,o);c.castShadow=!0,c.receiveShadow=!0,e.add(c)}}function om(e){let t=new zo(1,5),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e),i=n.getZ(e),a=1+.18*rp(t*2.6,r*2.6,i*2.6)+.11*Math.abs(rp(t*6,r*6,i*6))+.05*rp(t*17,r*17,i*17);t*=a,r=Math.max(-.05,r*a),i*=a;let o=(1-.7*Math.max(0,t))*(1-.5*Math.max(0,-t-.35));n.setXYZ(e,t*.46,r*.4*o,i*.38)}t.computeVertexNormals();let r=new K({color:987413,roughness:1,map:X.ash_c,normalMap:X.ash_n,normalScale:new R(1.2,1.2),emissive:new U(.006,.009,.015)});r.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(0.33))) * vec3(0.85, 0.95, 1.2);`)},r.customProgramCacheKey=()=>`ashheap`;let i=new G(t,r);i.position.set(.98,0,.88),i.castShadow=i.receiveShadow=!0,e.add(i)}function sm(e){let t=new K({color:2762276,roughness:.95,map:X.bark_c,normalMap:X.bark_n}),n=(n,r,i,a)=>{let o=new Ea(n.map(e=>new V(...e))),s=new Go(o,40,1,8,!1),c=s.attributes.position,l=new V,u=new V;for(let e=0;e<c.count;e++){let t=Math.floor(e/9)/40,n=e%9;o.getPointAt(Math.min(1,t),l);let s=1+.2*Math.sin(t*23+a+n*2.3);u.set(c.getX(e),c.getY(e),c.getZ(e)).sub(l).normalize().multiplyScalar((r+(i-r)*t)*s).add(l),c.setXYZ(e,u.x,u.y,u.z)}s.computeVertexNormals();let d=new G(s,t);d.castShadow=d.receiveShadow=!0,e.add(d)};n([[-.25,1.32,.05],[-.36,1.2,.12],[-.5,1.06,.2],[-.62,.95,.25],[-.72,.85,.26]],.03,.006,1),n([[-.5,1.06,.2],[-.58,1.1,.26],[-.66,1.08,.3]],.012,.002,4);let r=tp(19);for(let e=0;e<6;e++){let t=.66+r()*.12,i=.85+r()*.15,a=.22+r()*.18,o=(r()-.5)*.18;n([[t,.12,i],[t+o*.4,.12+a*.5,i+.02],[t+o,.12+a,i+.03]],.014,.001,7+e)}}function cm(e,t=.015){let n=performance.now(),r=new Jt;for(let t of e)t.computeBoundingBox(),r.union(t.boundingBox);r.expandByScalar(.1);let i=new Hp(r.min,r.max,t),a=new V,o=new V,s=new V,c=new V;for(let n of e){let e=n.attributes.position,r=n.index?n.index.array:null,l=r?r.length/3:e.count/3;for(let n=0;n<l;n++){let l=r?r[n*3]:n*3,u=r?r[n*3+1]:n*3+1,d=r?r[n*3+2]:n*3+2;a.fromBufferAttribute(e,l),o.fromBufferAttribute(e,u),s.fromBufferAttribute(e,d);let f=Math.max(1,Math.ceil(Math.max(a.distanceTo(o),o.distanceTo(s),s.distanceTo(a))/(t*.7)));for(let e=0;e<=f;e++)for(let t=0;e+t<=f;t++){c.copy(a).addScaledVector(o.clone().sub(a),e/f).addScaledVector(s.clone().sub(a),t/f);let n=i.idx(c.x,c.y,c.z);n>=0&&(i.g[n]=1)}}}for(let t of e){let e=t.attributes.position,n=t.attributes.normal,r=new Float32Array(e.count);for(let t=0;t<e.count;t++)r[t]=zp(i,e.getX(t),e.getY(t),e.getZ(t),n.getX(t),n.getY(t),n.getZ(t),-1,.3);t.setAttribute(`aAO`,new wr(r,1))}console.log(`scan AO baked in`,Math.round(performance.now()-n),`ms`,e.map(e=>e.attributes.position.count))}function lm(){if(Om)return Om.clone();let e=1024,t=document.createElement(`canvas`);t.width=256,t.height=e;let n=t.getContext(`2d`),r=tp(303);n.fillStyle=`#8a8378`,n.fillRect(0,0,256,e);for(let t=0;t<900;t++){let t=r()*256,i=.6+r()*3.5,a=r()*e,o=120+r()*700,s=r()<.45,c=s?20+r()*45:150+r()*90;n.fillStyle=`rgba(${c},${c*.95},${c*.88},${s?.55:.35})`;for(let e of[0,-1024]){n.beginPath();let s=t;n.moveTo(s,a+e);for(let t=a;t<a+o;t+=24)s+=(r()-.5)*1.6,n.lineTo(s,t+e);n.lineWidth=i,n.strokeStyle=n.fillStyle,n.stroke()}}let i=new ga(t);return i.colorSpace=Re,i.anisotropy=8,Om=i,i.clone()}function um(e){let n=new Ea([[-.95,.8,-.22],[-.8,.6,.05],[-.6,.38,.45],[-.4,.17,1],[-.22,.04,1.6],[-.06,-.06,2.5]].map(e=>new V(...e))),r=lm(),i=X.bark_n.clone();for(let e of[r,i])e.wrapS=e.wrapT=t,e.repeat.set(1,1),e.needsUpdate=!0;i.repeat.set(.35,1);let a=new K({color:12622452,roughness:.95,map:r,normalMap:i,normalScale:new R(1.5,1.5)});a.onBeforeCompile=e=>{e.uniforms.uCand={value:xm},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vTW; varying vec3 vTN;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vTW = (modelMatrix * vec4(transformed, 1.0)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTW; varying vec3 vTN;
`+Sm).replace(`#include <map_fragment>`,`#include <map_fragment>
{ float l = dot(diffuseColor.rgb, vec3(0.33)); diffuseColor.rgb = vec3(l) * vec3(0.95, 0.95, 1.0) * mix(0.2, 1.0, smoothstep(0.04, 0.55, vTW.y)) * mix(1.0, 0.45, smoothstep(0.7, 1.6, vTW.z)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.06, 0.08), smoothstep(0.35, 0.05, vTW.y) * smoothstep(0.6, 1.2, vTW.z) * 0.8); }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += candleBounce(vTW, vTN, diffuseColor.rgb) * 3.2;`)},a.customProgramCacheKey=()=>`fronttrunk2`;let o=a.clone();o.color=new U(2762018),o.onBeforeCompile=e=>{a.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace(`candleBounce(vTW, vTN, diffuseColor.rgb) * 3.2`,`candleBounce(vTW, vTN, diffuseColor.rgb * mix(1.0, 1.8, smoothstep(0.3, 0.6, vTW.y))) * mix(0.25, 4.5, smoothstep(0.22, 0.55, vTW.y))`)},o.customProgramCacheKey=()=>`fronttrunkF`,dm(e,n,o,{seed:91,NS:7,r0:.09,r1:.02,spread:[.07,-.02]});{let t=tp(95),r=new V,i=new V;for(let a=0;a<64;a++){let a=.4+t()*.4,s=n.getPointAt(a),c=-.55+t()*.85,l=1.8+t()*.75,u=[s.clone()];for(let e=1;e<6;e++){let n=e/6;u.push(new V(s.x+(c-s.x)*n+(t()-.5)*.12,Math.max(.015,s.y*(1-n)*(1-n)+(t()-.5)*.02),s.z+(l-s.z)*n+(t()-.5)*.1))}u.push(new V(c,-.02,l));let d=new Ea(u),f=new Go(d,36,1,6,!1),p=f.attributes.position,m=.01+t()*.026;for(let e=0;e<p.count;e++){let t=Math.floor(e/7)/36;d.getPointAt(Math.min(1,t),r),i.set(p.getX(e),p.getY(e),p.getZ(e)).sub(r).normalize().multiplyScalar(m*(1-.96*t)).add(r),p.setXYZ(e,i.x,i.y,i.z)}f.computeVertexNormals();let h=new G(f,o);h.castShadow=h.receiveShadow=!0,e.add(h)}}dm(e,new Ea([[-.72,1.25,-.05],[-.8,.95,.08],[-.85,.62,.22],[-.9,.32,.38],[-.95,.08,.52],[-.98,-.04,.6]].map(e=>new V(...e))),a,{seed:93,NS:6,r0:.07,r1:.045,spread:[.06,.05],turns:.8})}function dm(e,t,n,{seed:r,NS:i,r0:a,r1:o,spread:s,turns:c=.25}){let l=tp(r),u=new V,d=new V,f=new V,p=new V(0,1,0);for(let r=0;r<i;r++){let m=[],h=r/i*Math.PI*2+l()*.4,g=c+l()*.25;for(let e=0;e<=24;e++){let n=e/24,r=t.getPointAt(n);t.getTangentAt(n,u),d.crossVectors(u,Math.abs(u.y)>.9?new V(0,0,1):p).normalize(),f.crossVectors(d,u).normalize();let i=s[0]+s[1]*n**2,a=h+n*Math.PI*2*g,o=d.clone().multiplyScalar(Math.cos(a)*i*1.2).addScaledVector(f,Math.sin(a)*i*(1-.6*n)),c=r.clone().add(o);r.y>0&&(c.y=Math.max(.025,c.y)),m.push([c.x,c.y,c.z])}let _=new Ea(m.map(e=>new V(...e))),v=new Go(_,72,1,9,!1),y=v.attributes.position,b=new V,x=new V,S=a+l()*.035,C=o+l()*.02,w=l()*10;for(let e=0;e<y.count;e++){let t=Math.floor(e/10)/72,n=e%10;_.getPointAt(Math.min(1,t),b);let r=1+.18*Math.sin(t*29+w+n*1.9)*Math.sin(t*9+n*.8)+.1*Math.sin(n*3.7+t*70+w),i=(S+(C-S)*t)*r*(t>.96?(1-t)/.04*.8+.2:1);x.set(y.getX(e),y.getY(e),y.getZ(e)).sub(b).normalize().multiplyScalar(i).add(b),x.y=Math.max(-.01,x.y),y.setXYZ(e,x.x,x.y,x.z)}v.computeVertexNormals();{let e=v.attributes.uv;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getY(t);e.setXY(t,r*1.5,n*9)}}let T=new G(v,n);T.castShadow=!0,T.receiveShadow=!0,e.add(T)}}function fm(e){let t=Z.x+Cm.x,n=Z.z,r=e=>{let t=Math.cos(e),n=Math.sin(e);return .45+.9*Math.max(0,n)+.55*Math.max(0,-t)+.75*Math.max(0,t)*(.6+.4*Math.max(0,n))},i=[],a=[],o=[],s=[],c=Cm.gFontZ||1,l=.5,u=e=>1/Math.sqrt((Math.cos(e)/l)**2+(Math.sin(e)/(l*c))**2);for(let e=0;e<=44;e++)for(let s=0;s<=96;s++){let c=s/96*Math.PI*2,l=e/44,d=u(c)-.05,f=d+(d+r(c)*(1+.38*rp(Math.cos(c)*1.7,Math.sin(c)*1.7,5.3))-d)*l,p=t+Math.cos(c)*f,m=n+Math.sin(c)*f,h=(.03+.08*Math.max(0,Math.sin(c)))*(1-l)**1.5+.07*Math.max(0,ip(p*3.2,m*3.2,3.1))*(1-l)**.8+.02*rp(p*9,m*9,1.7)*(1-l),g=Y(490,0,1).x;h+=.25*(.2+.09*rp(p*9,m*9,4.4)+.04*rp(p*23,m*23,1.9))*Math.exp(-((p-g)**2/.16+(m-.95)**2/.12))*(1+.8*Math.max(0,g-p)-.35*Math.max(0,p-g))+.1*Math.exp(-((p-Y(360,0,1.3).x)**2/.08+(m-1.25)**2/.08));let _=Math.hypot(p-Y(195,0,1).x,m-1);h*=.15+.85*Math.min(1,_/.55),h+=(.03+.02*rp(p*7,m*7,2.2)+.012*rp(p*19,m*19,5.5))*Math.exp(-((p-Y(175,0,1).x)**2/.22+(m-1)**2/.12)),h=Math.max(.002,h*(l<.02?1.4:1)),i.push(p,h,m),a.push(p/.7,m/.7);let v=Math.max(0,1-Math.hypot(p-Y(165,0,1.05).x,(m-1.05)*1.3)/.85),y=[.16,.18,.21],b=[1.05,.72,.4],x=Math.min(1,Math.max(0,(l-.45)/.55)),S=x*x*(3-2*x),C=Math.exp(-((p-Y(515,0,1).x)**2/.2+(m-.95)**2/.2));o.push(...y.map((e,t)=>(e+(b[t]-e)*v)*(1-C)+[.07,.085,.115][t]*C),S)}for(let e=0;e<44;e++)for(let t=0;t<96;t++){let n=e*97+t,r=n+1,i=n+96+1,a=i+1;s.push(n,r,i,r,a,i)}let d=new Pr;d.setAttribute(`position`,new W(i,3)),d.setAttribute(`uv`,new W(a,2)),d.setAttribute(`color`,new W(o,4)),d.setIndex(s),d.computeVertexNormals();let f=new K({map:X.ash_c,normalMap:X.ash_n,normalScale:new R(.5,.5),vertexColors:!0,roughness:1,metalness:0,color:10264228,envMapIntensity:.05});f.onBeforeCompile=e=>{e.uniforms.uCand={value:xm},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMW;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vMW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMW;
`+Sm).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += candleBounce(vMW, vec3(0.0, 1.0, 0.0), diffuseColor.rgb) * 1.4;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`
      vec3 ashc = diffuseColor.rgb * vColor.rgb;
      diffuseColor.rgb = mix(ashc, vec3(0.034, 0.036, 0.04), vColor.a);
      diffuseColor.a = 1.0;`)};let p=new G(d,f);p.receiveShadow=!0,p.name=`mound`,e.add(p);let m=tp(77),h=new Xa(.004,.007,1,5);h.rotateZ(Math.PI/2);let g=new Bi(h,new K({color:1841950,roughness:.9}),0),_=new H,v=new Gt,y=new jn,b=new V;for(let e=0;e<0;e++){let r=m()*Math.PI*2,i=.6+m()*1.1,a=t+Math.cos(r)*i,o=n+Math.abs(Math.sin(r))*i*1.2;v.setFromEuler(y.set((m()-.5)*.4,m()*Math.PI,(m()-.5)*.4)),_.compose(b.set(a,.02+.12*Math.max(0,1-i/1.6),o),v,new V(.05+m()*.12,.8,.8)),g.setMatrixAt(e,_)}g.castShadow=!0,g.receiveShadow=!0,e.add(g)}async function pm(e,t,n={}){let r=new ha;e.add(r);let i=[],a=n.mode&&n.mode!==`proc`;a&&Object.assign(Cm,n.fit||{},{model:`altar_`+n.mode,envMap:t,noTop:!!n.greatsword});let o=a&&n.base!==`old`;o&&Object.assign(Em,n.basefit||{});let s=o?await im(r,Em):null;if(o&&r.userData.baseTop){let e=r.userData.baseTop;Cm.rimY=e.y+.03,Cm.clipY=Cm.rimY+.01,Cm.bowl=new B(e.x,e.z,e.rx*1.04,e.rx*1.14)}let c=a?await em(r,Cm):await $p(r);if(a&&s&&cm([c.geometry,s.geometry]),a&&!o&&(s=await $p(r,{x:Cm.x,kz:Cm.gFontZ,top:Cm.rimY,stepAng:.5,color:5327943})),!a){let e=tp(12),t=new K({color:9076336,map:X.steps_c,normalMap:X.steps_n,roughness:.9}),n=new G(new Xa(Z.rim-.08,Z.rim-.08,.04,40),t);n.position.set(Z.x,Z.top-.05,Z.z),n.receiveShadow=!0,r.add(n);for(let n=0;n<9;n++){let i=n/9*Math.PI*2+e()*.3,a=.2+e()*.3,o=new G(new Jr(.16+e()*.14,.025,.07+e()*.05),t);o.position.set(Z.x+Math.cos(i)*a,Z.top-.02+e()*.012,Z.z+Math.sin(i)*a),o.rotation.set((e()-.5)*.12,-i+(e()-.5)*.4,(e()-.5)*.1),o.castShadow=o.receiveShadow=!0,r.add(o)}}a&&Object.assign(Q,{tip:.78,guard:3.2,top:3.58,w0:.042,taper:.05,tipLen:.14,leaf:.15,bare:!0,coreY:1.5,dx:-.035});let l=n.greatsword?Gf(t,{x:Q.x,z:Q.z},n.greatsword===!0?{}:n.greatsword):Yp(t);r.add(l);let u=n.greatsword?jp({sword:l,axis:{x:Q.x,z:Q.z},wind:ym.t,baseTop:r.userData.baseTop}):null;u&&r.add(u.group),a&&r.userData.scanSword&&(r.userData.scanSword.visible=!1);let d=qp(),f=null;if(!a){let e=Rp(gm.map(e=>({pts:e.pts.map(Kp),rad:e.pts.map(e=>e[3]),kind:e.kind||0,red:e.red||null,braid:e.braid})),5),t=new Hp(new V(-1.6,-.1,-1),new V(1.4,3.8,2.4),.02);for(let n of e)for(let e=0;e<n.C.length;e+=2)t.sphere(n.C[e].x,n.C[e].y,n.C[e].z,n.rad[e]*.95,n.id);for(let e=.01;e<Z.top;e+=.02){let n=Gp(e)-.01;for(let r=0;r<64;r++)for(let i=.2;i<=1;i+=.2)t.sphere(Z.x+Math.cos(r/64*6.283)*n*i,e,Z.z+Math.sin(r/64*6.283)*n*i,.03)}for(let e=Q.tip;e<Q.guard;e+=.02)t.sphere(Q.x,e,Q.z,.03);let n=e.map(Bp),i=0;n.forEach(e=>i+=e.count);let a=new Float32Array(i*3),o=new Float32Array(i*3),s=new Float32Array(i*2),c=new Float32Array(i*4),l=new Float32Array(i),u=[],p=0;n.forEach((n,r)=>{let i=e[r];a.set(n.pos,p*3),o.set(n.nor,p*3),s.set(n.uv,p*2);for(let e=0;e<n.count;e++){let r=n.pos[e*3],a=n.pos[e*3+1],o=n.pos[e*3+2],s=zp(t,r,a,o,n.nor[e*3],n.nor[e*3+1],n.nor[e*3+2],i.id),u=.62+.38*n.ridge[e],d=s**1.3*u,f=(p+e)*4;if(c[f]=d,c[f+1]=d,c[f+2]=d,c[f+3]=+(i.kind===1),i.red){let t=Math.floor(e/(n.M+1))/n.n;l[p+e]=t>=i.red[0]&&t<=i.red[1]?Math.min(1,(t-i.red[0])/.1):0}}for(let e of n.index)u.push(e+p);p+=n.count});let m=new Pr;m.setAttribute(`position`,new wr(a,3)),m.setAttribute(`normal`,new wr(o,3)),m.setAttribute(`uv`,new wr(s,2)),m.setAttribute(`color`,new wr(c,4)),m.setAttribute(`aRed`,new wr(l,1)),m.setIndex(u),r.userData.vox=t,f=new G(m,d),f.castShadow=!0,f.receiveShadow=!0,r.add(f)}let p=n.greatsword?[]:Qp(r,d);if(a){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.strokeStyle=`#d9b06a`,t.lineWidth=9,t.lineCap=`round`,t.translate(128,128);for(let e=0;e<4;e++)t.save(),t.rotate(e*Math.PI/2),t.beginPath(),t.ellipse(0,-42,26,44,0,0,7),t.stroke(),t.restore();t.beginPath(),t.arc(0,0,70,0,7),t.lineWidth=6,t.stroke();let n=new ga(e);n.colorSpace=Re,new G(new Bo(.36,.44),new K({color:789001,roughness:1}));let i=new G(new Bo(.24,.24),new K({map:n,transparent:!0,alphaTest:.2,metalness:.85,roughness:.45,color:6179376,bumpMap:n,bumpScale:2})),a=Z.z+.47*Cm.gFontZ+.02;if(i.position.set(Y(340,0,a).x,.42,a+.012),s.updateMatrixWorld(!0),o?r.userData.capY=r.userData.baseTop.y:tm(r,8,s),o){let e=r.userData.baseTop;new ic;let t=tp(41);new V(0,1,0);let n=new K({color:12034691,roughness:1,map:X.wall_c,normalMap:X.wall_n,normalScale:new R(1.5,1.5),flatShading:!0,envMapIntensity:.05});n.onBeforeCompile=t=>{t.uniforms.uEntry={value:new V(Q.x,e.y,Q.z)},t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSW2;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vSW2 = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSW2; uniform vec3 uEntry;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{ float d = length(vSW2 - uEntry); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.7, 0.4) * (0.35 / (1.0 + d * d / 0.05) + 0.22 * exp(-d * d / 0.5)); }`)},n.customProgramCacheKey=()=>`slab`;let i=e.tilt||0,a=e.y-.035,o=(t,n)=>a-Math.tan(i)*(n-e.z),s=e.rx*1.04,c=e.rx*1.1;{let t=new K({color:3025189,roughness:1,map:X.wall_c,normalMap:X.wall_n,normalScale:new R(1.2,1.2)}),o=new Xa(1,.985,.075,72,1);Qf(o,2);let l=new G(o,[t,n,t]);l.scale.set(s,1,c),l.rotation.x=i,l.position.set(e.x,a-.0375,e.z),l.castShadow=l.receiveShadow=!0,r.add(l)}for(let a=0;a<52;a++){let a=t()*6.283,l=.1+Math.sqrt(t())*.82,u=e.x+Math.cos(a)*s*l,d=e.z+Math.sin(a)*c*l,f=.14+t()*.16,p=.1+t()*.12,m=.025+t()*.025,h=new Jr(f,m,p,6,2,5),g=h.attributes.position,_=t()*100;for(let e=0;e<g.count;e++){let t=g.getX(e),n=g.getY(e),r=g.getZ(e),i=.72+.56*(rp(t*16+_,r*16,1.3)*.5+.5);g.setXYZ(e,t*i,n+rp(t*30+_,r*30,4.1)*.006+(n>0?0:-.004),r*(.75+.5*(rp(r*14+_,t*14,2.7)*.5+.5)))}h=h.toNonIndexed(),h.computeVertexNormals();let v=new G(h,n);v.rotation.set(i+(t()-.5)*.2,t()*6.283,(t()-.5)*.2,`XYZ`),v.position.set(u,o(u,d)+m*.4+t()*.03*(1-l*.6),d),v.castShadow=v.receiveShadow=!0,r.add(v)}let l=new G(new Ya(.14,24),new gr({color:new U(.9,.62,.3),transparent:!0,opacity:.35,depthWrite:!1,blending:2}));l.rotation.x=-Math.PI/2+e.tilt,l.position.set(Q.x,e.y+.03,Q.z),l.renderOrder=7}o?(await rm(r,e=>e.base),await am(r),fm(r),nm(r,d),um(r),sm(r),om(r)):(nm(r,d),await rm(r),fm(r))}let m=new Fs(16763024,1.25,2.6,1.8);m.position.set(Q.x-.32,(r.userData.capY||Z.top)+.36,Q.z+.5),r.add(m),i.push({l:m,base:1.25,seed:6,amp:.05});let h=Xp(r,i),g=Zp(r);try{let e=await $f(`sword-shrine-assets/models/flowers.glb`),t=new Jt().setFromObject(e),n=t.getSize(new V),i=.62/Math.max(n.x,n.z);e.scale.setScalar(i),e.position.y-=t.min.y*i;let a=new ha;a.add(e),hm(748)-.25,a.position.set(Y(514,0,1).x,.42,1),a.rotation.set(.95,-.4,.1),a.scale.setScalar(1.2),e.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,e.material.envMapIntensity=.2,e.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
{ float red = smoothstep(1.3, 2.2, diffuseColor.r / max(0.02, max(diffuseColor.g, diffuseColor.b))); if (red < 0.85 && vRoseY > 0.43) discard; diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.18, 0.2, 0.25), diffuseColor.rgb * vec3(3.0, 0.45, 0.62), red); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = 0.45;`).replace(`#include <common>`,`#include <common>
varying float vRoseY;`),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vRoseY;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vRoseY = (modelMatrix * vec4(transformed, 1.0)).y;`)})}),r.add(a)}catch{}return{group:r,font:c,sword:l,roots:f,vines:u,update(e,t){g.m.uniforms.uTime.value=e,h.uniforms.uTime.value=e,n.greatsword&&(g.m.uniforms.uK.value=.45),l.userData.update?.(e),ym.t.value=e,ym.axis.value.set(Q.x,0,Q.z),t&&g.aim(t);for(let t of i){let n=t.amp??.18;t.l.intensity=t.base*(1+n*Math.sin(e*11+t.seed*3)*.6+n*Math.sin(e*17.3+t.seed)*.4)}for(let t of p)t.m.position.y=t.y0+Math.sin(e*.6+t.seed)*.012,t.m.rotation.y+=8e-4},setPx(e){g.pm.uniforms.uPx.value=e},vol:{fog:{k:2,h:.14,x:-.25,z:1.45,rx:1.8,rz:.9,col:[.007,.009,.014]},x:Q.x-.14,z:Q.z-.22,r:.85,k:3.3,y0:(r.userData.capY||Z.top)-.02,y1:(r.userData.capY||Z.top)+2.15,ext:1.4}}}var mm,Z,Q,hm,gm,_m,vm,ym,bm,xm,Sm,Cm,wm,Tm,Em,Dm,Om;function km(e){let t=new ni({side:1,depthWrite:!1,depthFunc:3,toneMapped:!1,uniforms:{uTime:{value:0}},vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vD; uniform float uTime; ${Pm}
      void main(){
        vec3 d = normalize(vD); float e = d.y;
        vec3 zen = vec3(0.006, 0.009, 0.02), mid = vec3(0.018, 0.024, 0.042), hz = vec3(0.05, 0.052, 0.062);
        vec3 c = mix(hz, mid, smoothstep(0.0, 0.25, e)); c = mix(c, zen, smoothstep(0.2, 0.9, e));
        // sodium glow of the city low on the horizon, strongest toward the old town (left)
        float az = atan(d.x, -d.z);
        c += vec3(0.09, 0.055, 0.03) * exp(-max(e, 0.0) * 9.0) * (0.55 + 0.45 * sin(az * 1.3 + 0.8));
        // thin cloud lit from below by the city
        vec2 uv = d.xz / (e + 0.18) * 1.6 + vec2(uTime * 0.004, 0.0);
        float cl = smoothstep(0.45, 0.8, wf(uv)) * smoothstep(0.02, 0.2, e);
        c = mix(c, vec3(0.055, 0.05, 0.052) + vec3(0.03, 0.018, 0.01) * exp(-e * 4.0), cl * 0.8);
        // a few stars where the cloud is thin
        vec2 sg = floor(d.xz / (e + 1.0) * 420.0); float st = step(0.9985, wh(sg)) * smoothstep(0.25, 0.6, e) * (1.0 - cl);
        c += vec3(0.6, 0.65, 0.8) * st * (0.4 + 0.6 * wh(sg + 3.1));
        c = mix(c, vec3(0.012, 0.013, 0.016), smoothstep(0.0, -0.05, e));
        gl_FragColor = vec4(c, 1.0);
      }`}),n=new G(new Uo(140,48,24),t);return n.frustumCulled=!1,n.renderOrder=1e3,e.add(n),t}function Am(e,{x0:t,x1:n,z0:r,z1:i,h:a,face:o,seed:s,tone:c=8157816,floors:l=6,bays:u=10,lit:d=.12}){let f=n-t,p=i-r,m=new Jr(f,a,p);m.translate((t+n)/2,a/2,(r+i)/2),Qf(m,3);let h=new K({color:c,map:X.wall_c,normalMap:X.wall_n,roughness:.95,envMapIntensity:.2}),g=tp(s);h.onBeforeCompile=e=>{e.uniforms.uWin={value:new B(l,u,a,d)},e.uniforms.uSeed={value:g()*100},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBP; varying vec3 vBN;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vBP = (modelMatrix * vec4(transformed, 1.0)).xyz; vBN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBP; varying vec3 vBN; uniform vec4 uWin; uniform float uSeed; float winK = 0.0, winLit = 0.0;
${Pm}`).replace(`#include <map_fragment>`,`#include <map_fragment>
        { vec3 an = abs(vBN); float side = step(an.y, 0.5);
          float u = an.x > an.z ? vBP.z : vBP.x;
          float fl = vBP.y / (uWin.z / uWin.x), bay = u / 3.4;
          vec2 cell = vec2(floor(bay), floor(fl)), f = vec2(fract(bay), fract(fl));
          float inWin = step(0.3, f.x) * step(f.x, 0.72) * step(0.22, f.y) * step(f.y, 0.78) * step(1.0, cell.y) * side;
          // cornice every floor, a heavier one at the top
          float band = smoothstep(0.04, 0.0, abs(f.y - 0.05)) * side;
          diffuseColor.rgb *= 1.0 - 0.25 * band;
          winK = inWin; winLit = step(1.0 - uWin.w, wh(cell + uSeed)) * inWin;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.02, 0.022, 0.028), inWin); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.12, winK);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        totalEmissiveRadiance += vec3(1.0, 0.68, 0.38) * winLit * (0.35 + 0.5 * wh(floor(vBP.xy * 0.3) + uSeed));`)},h.customProgramCacheKey=()=>`bld`;let _=new G(m,h);_.receiveShadow=!0,e.add(_);let v=new Jr(f+.8,.9,p+.8);v.translate((t+n)/2,a+.45,(r+i)/2),Qf(v,3),e.add(new G(v,new K({color:c,map:X.wall_c,roughness:.95})))}function jm(){if(Fm)return Fm;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);for(let e=0;e<=8;e++){let t=e/8,r=(1-t)**2.2/(1+12*t*t);n.addColorStop(t,`rgba(255,255,255,${r.toFixed(3)})`)}return t.fillStyle=n,t.fillRect(0,0,128,128),Fm=new ga(e)}function Mm(e,t,n,r=4.2,i=6,a=14){let o=new K({color:1381911,metalness:.7,roughness:.5}),s=new G(new Xa(.06,.1,r,12),o);s.position.set(t,r/2,n),e.add(s);let c=new G(new Xa(.2,.26,.5,12),o);c.position.set(t,.25,n),e.add(c);let l=new G(new Za(.28,.3,8),o);l.position.set(t,r+.62,n),e.add(l);let u=new G(new Xa(.2,.14,.5,8),new gr({color:new U(3.2,2.1,1.2)}));u.position.set(t,r+.25,n),e.add(u),s.castShadow=!0;let d=new G(new Ya(4.2,40),new gr({map:jm(),color:new U(.2,.13,.07),transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));if(d.rotation.x=-Math.PI/2,d.position.set(t,.006,n),d.renderOrder=2,e.add(d),!i)return null;let f=new Fs(16763274,i,a,2);return f.position.set(t,r+.2,n),e.add(f),f}function Nm(e,t){let n=new ha;e.add(n);let r=km(e);Am(n,{x0:-52,x1:-17,z0:-46,z1:-10,h:24,seed:3,tone:9077368,floors:6,bays:10,lit:.1}),Am(n,{x0:-60,x1:-30,z0:-10,z1:18,h:18,seed:5,tone:7828334,floors:5,lit:.14}),Am(n,{x0:26,x1:60,z0:-48,z1:-12,h:26,seed:7,tone:8617332,floors:7,lit:.08}),Am(n,{x0:30,x1:62,z0:-12,z1:18,h:17,seed:11,tone:7302249,floors:5,lit:.16});let i=new K({color:7171955,map:X.wall_c,normalMap:X.wall_n,roughness:1});for(let e of[-24.6,24.6]){let r=new G(new Jr(1.2,1,1),i),a=-5.3,o=t.topZ-6;r.scale.set(1,t.topY+1.2,a-o),r.position.set(e,(t.topY+1.2)/2,(a+o)/2),r.receiveShadow=!0,n.add(r)}return{group:n,skyMat:r,lights:[Mm(n,-7.5,1.4,4.2,0),Mm(n,7.5,1.4,4.2,0),Mm(n,-16,-3.8,4.8,0),Mm(n,16,-3.8,4.8,0)]}}var Pm,Fm;function Im(e,{cell:t=.05,skip:n=()=>!1,maxEdge:r=2.6}={}){e.updateMatrixWorld(!0);let i=[],a=[],o=[],s=new V,c=new V,l=new z,u=91,d=()=>(u=u*16807%2147483647)/2147483647,f=e=>{for(let t=e;t;t=t.parent)if(n(t))return!0;return!1};e.traverse(e=>{if(!e.isMesh||e.isInstancedMesh||!e.visible||f(e)||[].concat(e.material).some(e=>e.transparent||e.colorWrite===!1||e.depthWrite===!1))return;let n=e.geometry,u=n.attributes.position,p=n.attributes.normal;if(!u||!p)return;l.getNormalMatrix(e.matrixWorld);let m=u.count,h=new Int32Array(m),g=new Map,_=[];for(let n=0;n<m;n++){s.fromBufferAttribute(u,n).applyMatrix4(e.matrixWorld);let r=((Math.floor(s.x/t)+2048)*4096+(Math.floor(s.y/t)+2048))*4096+(Math.floor(s.z/t)+2048),i=g.get(r);i===void 0&&(i=_.length/7,g.set(r,i),_.push(0,0,0,0,0,0,0)),c.fromBufferAttribute(p,n).applyMatrix3(l).normalize();let a=i*7;_[a]+=s.x,_[a+1]+=s.y,_[a+2]+=s.z,_[a+3]+=c.x,_[a+4]+=c.y,_[a+5]+=c.z,_[a+6]++,h[n]=i}let v=_.length/7,y=new Float32Array(v*6);for(let e=0;e<v;e++){let t=e*7,n=_[t+6],r=Math.hypot(_[t+3],_[t+4],_[t+5])||1;y.set([_[t]/n,_[t+1]/n,_[t+2]/n,_[t+3]/r,_[t+4]/r,_[t+5]/r],e*6)}let b=n.index?n.index.array:null,x=(b?b.length:m)/3,S=new Set,C=(e,n)=>{if(e===n)return;let s=e<n?e:n,c=e<n?n:e,l=s*v+c;if(S.has(l))return;S.add(l);let u=y[s*6],f=y[s*6+1],p=y[s*6+2],m=y[c*6],h=y[c*6+1],g=y[c*6+2];if(Math.hypot(m-u,h-f,g-p)>t*r)return;let _=d();i.push(u,f,p,m,h,g),a.push(y[s*6+3],y[s*6+4],y[s*6+5],y[c*6+3],y[c*6+4],y[c*6+5]),o.push(_,0,_,1)};for(let e=0;e<x;e++){let t=h[b?b[e*3]:e*3],n=h[b?b[e*3+1]:e*3+1],r=h[b?b[e*3+2]:e*3+2];C(t,n),C(n,r),C(r,t)}});let p=new Pr;p.setAttribute(`position`,new W(i,3)),p.setAttribute(`aN`,new W(a,3)),p.setAttribute(`aSE`,new W(o,2));let m={tD:{value:null},uRes:{value:new R(1,1)},uNear:{value:.1},uFar:{value:160},uInvProj:{value:new H},uCamWorld:{value:new H},uTime:{value:0},uT:{value:0},uOn:{value:0},uHide:{value:1},uCool:{value:1.5},uK:{value:new B(1,1e3,1,1)},uO:{value:new V},uGrace:{value:new V},uKey:{value:new V(-.5,.45,.75).normalize()},uBreath:{value:1},uLens:{value:new B(.5,.5,0,.36)}},h=new oa(p,new ni({uniforms:m,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,toneMapped:!1,vertexShader:`attribute vec3 aN; attribute vec2 aSE; varying vec3 vP, vN; varying float vEnd, vSeed, vZ;
      void main(){ vP = position; vN = aN; vSeed = aSE.x; vEnd = aSE.y;
        vec4 mv = viewMatrix * vec4(position, 1.0); vZ = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`precision highp float;
      uniform sampler2D tD; uniform vec2 uRes; uniform float uNear, uFar, uTime, uT, uOn, uHide, uCool, uBreath;
      uniform mat4 uInvProj, uCamWorld; uniform vec4 uK, uLens; uniform vec3 uO, uGrace, uKey;
      varying vec3 vP, vN; varying float vEnd, vSeed, vZ;
      float lz(float d){ float z = d * 2.0 - 1.0; return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear)); }
      float scanT(float D){ float D1 = uK.x * uK.y; return D < D1 ? D / uK.x : uK.y + pow((D - D1) / uK.z, 1.0 / uK.w); }
      vec3 fireC(float k){ return mix(mix(vec3(0.30, 0.025, 0.004), vec3(1.0, 0.30, 0.035), smoothstep(0.0, 0.45, k)), vec3(1.0, 0.86, 0.56), smoothstep(0.55, 1.0, k)); }
      vec3 wpos(vec2 uv, float d){ vec4 v = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w; return (uCamWorld * vec4(v.xyz, 1.0)).xyz; }
      void main(){
        // hidden-line removal against the solid sculpture (the net sits within a
        // few cm of the true surface, so the test has that much slack)
        float zs = lz(texture2D(tD, gl_FragCoord.xy / uRes).x);
        float slack = 0.022 + zs * 0.0025;
        if (vZ > zs + slack) discard;
        // fade what lies a little behind the visible surface (inner shells of the scans,
        // two scans overlapping at the base), so only the skin reads, not a tangle
        float skin = 1.0 - smoothstep(0.0, slack, vZ - zs + 0.004);
        vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
        float ndv = dot(N, V);
        if (ndv < -0.08) discard;                                 // the far side of a thin blade or root, and inner shells
        // light: the grace from low in the font, the key, and the silhouette
        vec3 Lg = uGrace - vP; float dg = length(Lg); Lg /= dg;
        float lit = (max(dot(N, Lg), 0.0) * 0.8 + 0.2) * (1.6 / (1.0 + dg * dg * 0.3)) * uBreath
                  + max(dot(N, uKey), 0.0) * 0.45 + pow(1.0 - abs(ndv), 2.2) * 0.9;
        float shim = 0.72 + 0.28 * sin(vP.y * 15.0 - uTime * 2.4 + sin(vP.x * 11.0 + vP.z * 9.0) * 1.8);
        float run = pow(fract(vEnd * 0.999 + vSeed * 7.0 - uTime * (0.5 + vSeed)), 22.0) * 1.8;   // a spark running along the edge
        float I = lit * (shim + run) * skin;
        vec3 col = vec3(0.0);
        if (uOn > 0.5) {
          float D = length(vP - uO), age = uT - scanT(D);
          float wv = step(0.0, age) * exp(-age * uCool) * (1.0 - smoothstep(0.7, 1.5, age * uCool / 1.6));
          wv *= uHide > 0.5 ? 1.0 : 1.0 - smoothstep(0.6, 1.05, D);                   // a hover pulse stays local
          col += fireC(clamp(1.0 - pow(max(age, 0.0), 0.6) * 1.15, 0.0, 1.0)) * I * wv;  // white-hot, orange, ember, gone
        }
        if (uLens.z > 0.001) {
          float dl = texture2D(tD, uLens.xy).x;
          vec3 L = wpos(uLens.xy, dl);
          float lr = length(vP - L), lens = (1.0 - smoothstep(uLens.w * 0.3, uLens.w, lr)) * uLens.z * step(dl, 0.99995);
          col += fireC(0.6 + 0.32 * exp(-lr * 5.0)) * I * lens;
        }
        if (max(col.r, max(col.g, col.b)) < 1e-4) discard;
        gl_FragColor = vec4(col, 1.0);
      }`}));h.frustumCulled=!1;let g=new pi;return g.add(h),{scene:g,uniforms:m,edges:i.length/6}}jf({},{createShrine:()=>Bm});function Lm(e){let t=new pi,n=new G(new Uo(50,48,24),new ni({side:1,toneMapped:!1,vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; void main(){ float e = vD.y;
      vec3 c = mix(vec3(0.030, 0.034, 0.045), vec3(0.075, 0.085, 0.11), smoothstep(-0.1, 0.25, e));
      c = mix(c, vec3(0.05, 0.06, 0.085), smoothstep(0.3, 1.0, e));
      c += vec3(0.25, 0.16, 0.08) * exp(-pow(length(vD.xz - normalize(vec2(-0.7, 0.4)) * 0.9), 2.0) * 6.0) * smoothstep(-0.1, 0.4, e) * 0.5;
      gl_FragColor = vec4(c, 1.0); }`}));t.add(n);let r=new Pc(e),i=r.fromScene(t,.02,.1,100).texture,a=new G(new Uo(4,16,8),new gr({color:new U(2.4,1.5,.8)}));a.position.set(-6,1,12),t.add(a);let o=new G(new Uo(3,16,8),new gr({color:new U(1.6,.9,.4)}));o.position.set(8,-6,10),t.add(o);let s=(e,n,r,i)=>{let a=new G(new Bo(e,n),new gr({color:new U(...i),side:2}));a.position.set(...r),a.lookAt(0,0,0),t.add(a)};s(2.2,22,[-11,3,9],[2.1,1.85,1.55]),s(1.4,18,[12,4,-6],[1.3,1.7,2.6]),s(20,1.6,[0,16,3],[1.8,1.7,1.6]);let c=r.fromScene(t,.01,.1,100).texture;return r.dispose(),{world:i,blade:c}}function Rm(e){let t=new ws(9278886,2762790,.5);e.add(t);let n=new Rs(12633550,1.45);n.position.set(-4,20,-6),n.target.position.set(0,0,-2),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);let r=n.shadow.camera;r.left=-14,r.right=14,r.top=14,r.bottom=-14,r.near=1,r.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n,n.target);let i=new Rs(10265523,.36);i.position.set(2,4,12),e.add(i);let a=new As(16766636,4.5,16,.3,.7,1.2);a.position.set(-3.8,5.2,6.2),a.target.position.set(-.1,1.7,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.bias=-3e-4,a.shadow.normalBias=.015,a.shadow.camera.near=3,a.shadow.camera.far=14,e.add(a,a.target);let o=new As(15918806,70,40,.22,.9,1.6);o.position.set(-9,7,4),o.target.position.set(-3.5,4.2,-9.2),e.add(o,o.target);let s=new As(16770248,330,60,.5,.4,1.6);return s.position.set(-8,18,-6),s.target.position.set(.6,9.8,-21.5),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.bias=-5e-4,s.shadow.normalBias=.04,s.shadow.radius=1.5,e.add(s,s.target),{hemi:t,moon:n,lamp:s,fill:i,key:a,wash:o}}function zm(e,t=2600){let n=[],r=[],i=new V,a=new V,o=new z,s=[];e.updateMatrixWorld(!0);let c=e=>{for(let t=e;t;t=t.parent)if(t.name===`vines`)return!0;return!1};e.traverse(e=>{e.isMesh&&!e.isInstancedMesh&&e.geometry.attributes.position&&e.geometry.attributes.normal&&e.visible&&!c(e)&&s.push(e)});let l=s.map(e=>e.geometry.attributes.position.count),u=l.reduce((e,t)=>e+t,0),d=7,f=()=>(d=d*16807%2147483647)/2147483647;for(let e=0;e<t;e++){let t=f()*u,c=0;for(;t>l[c];)t-=l[c],c++;let d=s[c],p=d.geometry,m=Math.floor(f()*p.attributes.position.count);if(i.fromBufferAttribute(p.attributes.position,m).applyMatrix4(d.matrixWorld),a.fromBufferAttribute(p.attributes.normal,m).applyMatrix3(o.getNormalMatrix(d.matrixWorld)).normalize(),i.y<.04){e--;continue}n.push(i.x,i.y,i.z),r.push(a.x,a.y,a.z)}let p=new Pr;p.setAttribute(`position`,new W(n,3)),p.setAttribute(`aN`,new W(r,3)),p.setAttribute(`aSeed`,new W(Array.from({length:t*2},f),2));let m={uO:{value:new V},uK:{value:new B(1,1e3,1,1)},uT:{value:0},uOn:{value:0},uPx:{value:1}},h=new pa(p,new ni({uniforms:m,transparent:!0,depthWrite:!0,blending:2,toneMapped:!1,vertexShader:`attribute vec3 aN; attribute vec2 aSeed; uniform vec3 uO; uniform vec4 uK; uniform float uT, uOn, uPx; varying float vAge, vA;
      float scanT(float D){ float D1 = uK.x * uK.y; return D < D1 ? D / uK.x : uK.y + pow((D - D1) / uK.z, 1.0 / uK.w); }
      void main(){
        float D = length(position - uO);
        float life = mix(0.3, 0.85, aSeed.x), age = uT - scanT(D) - aSeed.y * 0.12;   // short-lived: they die in the band behind the front
        vAge = age / life; vA = uOn * step(0.0, age) * step(age, life) * step(0.62, fract(aSeed.x * 7.31 + aSeed.y * 3.7));
        vec3 p = position + aN * (0.012 + 0.09 * age * (0.6 + aSeed.y)) + vec3(0.0, 0.34 * age + 0.22 * age * age, 0.0);
        p.x += sin(age * 5.0 + aSeed.x * 40.0) * 0.03 * age; p.z += cos(age * 4.1 + aSeed.y * 30.0) * 0.03 * age;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = vA > 0.0 ? uPx * mix(2.4, 1.2, vAge) * (0.7 + 0.6 * aSeed.y) * 7.0 / -mv.z : 0.0; }`,fragmentShader:`varying float vAge, vA;
      vec3 fire(float k){ return mix(mix(vec3(0.3, 0.025, 0.004), vec3(1.0, 0.30, 0.035), smoothstep(0.0, 0.45, k)), vec3(1.0, 0.86, 0.56), smoothstep(0.55, 1.0, k)); }
      void main(){ if (vA <= 0.0) discard; vec2 d = gl_PointCoord - 0.5; float a = exp(-dot(d, d) * 16.0); if (a < 0.3) discard;
        gl_FragColor = vec4(fire(0.8 - 0.6 * vAge) * a * (1.0 - vAge) * 6.0, 1.0); }`}));return h.frustumCulled=!1,h.renderOrder=7,{pts:h,U:m}}async function Bm(e,t={}){e.shadowMap.enabled=!0,e.shadowMap.type=2,e.shadowMap.autoUpdate=!1;let r=pp(e),i=new pi,a=new si(sp,ap.w/ap.h,.1,160),o=[[`bark_c`,!0],[`bark_n`,!1],[`bark_r`,!1],[`wall_c`,!0],[`wall_n`,!1],[`wall_r`,!1],[`frond_c`,!0],[`frond_n`,!1],[`leafb_c`,!0],[`leafb_n`,!1],[`leafm_c`,!0],[`leafm_n`,!1],[`plaster_c`,!0],[`plaster_n`,!1],[`plaster_r`,!1],[`steps2_c`,!0],[`steps2_n`,!1],[`steps2_r`,!1],[`concrete_c`,!0],[`concrete_n`,!1],[`concrete_r`,!1],[`ash_c`,!0],[`ash_n`,!1],[`ash_r`,!1]],s=e.capabilities.getMaxAnisotropy();await Promise.all(o.map(async([e,t])=>{X[e]=await Zf(`sword-shrine-assets/tex/`+e+`.webp`,{srgb:t,aniso:s})}));for(let e of[`frond_c`,`frond_n`,`leafb_c`,`leafb_n`,`leafm_c`,`leafm_n`])X[e]&&(X[e].wrapS=X[e].wrapT=n);let c=Lm(e);i.environment=c.world,i.background=new U(329482);let l=Rm(i),d=await Cp(i,{anisotropy:s,card:!0}),f=Nm(i,d),p=await pm(i,c.blade,{mode:`ehy`,base:`hy`,greatsword:t.greatsword??!0}),m=p.sword.position.x,h=p.sword.position.z,g=p.sword.userData.guardY??3.4,_=new Fs(16760690,5.5,7.5,1.5);_.position.set(m,1.02,h+.28),i.add(_);let v=new Fs(16766106,1.6,5,1.7);v.position.set(m-.55,2.3,h+.75),i.add(v);let y=new As(12175871,30,22,.32,.65,1.4);y.position.set(m+1.6,g+3.6,h-4.8),y.target.position.set(m,g+.1,h),i.add(y,y.target);let b=new As(16766632,42,14,.24,.75,1.3);b.position.set(m-2.6,g+2.2,h+4.4),b.target.position.set(m,g+.05,h),i.add(b,b.target);let x=new Fs(16758886,3,16,.85);x.position.set(m,.85,h+2.6),i.add(x),l.lamp.intensity=110,l.wash.intensity=22,l.moon.intensity=2.3,l.moon.color.set(11846364),Object.assign(l,{grace:_,graceHi:v,rim:y,gkey:b,spill:x}),Object.assign(p.vol,{k:1.1,r:.6}),e.shadowMap.needsUpdate=!0;let S={exposure:1.3,tm:1,shoulder:.6,bloom:.07,bloomTh:.8,bloomKnee:.4,ao:.7,aoRadius:.35,aoIntensity:1.1,haze:1842981,hazeK:.012,hazeStart:9,vignette:0,grain:0,sat:.95,contrast:1,lift:0,dof:.45,focus:10,shadowTint:[.93,.99,1.1],highTint:[1.04,1,.95],dofBg:!0,focusRange:2.3,cocK:1.7,bokehR:.02,fxaa:(e.getPixelRatio()||1)<1.5},C={side:{tx:op.x-.1,ty:2.06,tz:0,dist:9.5,az:0,pol:90.5,fovK:1,ox:-.2,oy:0},behind:{tx:op.x,ty:2.72,tz:0,dist:6.7,az:0,pol:91,fovK:1,ox:0,oy:0}},w={...C.side};function T(e,t){Object.assign(w,C[e]),t!==void 0&&e===`side`&&(w.ox=t)}let E=new sc,D=new V;function ee(e,t={x:0,y:0}){D.set(w.tx,w.ty,w.tz),E.set(w.dist,vt.degToRad(w.pol+t.y),w.az+t.x),a.position.setFromSpherical(E).add(D),a.lookAt(D),a.aspect=e,a.fov=sp*w.fovK,w.ox||w.oy?a.setViewOffset(e*1e3,1e3,-w.ox*e*1e3,w.oy*1e3,e*1e3,1e3):a.clearViewOffset(),a.updateProjectionMatrix()}let O=null,k=new R;function A(e,t){e=Math.max(2,Math.round(e)),t=Math.max(2,Math.round(t)),!(O&&O.width===e&&O.height===t)&&(O?.dispose(),O=new Ht(e,t,{type:u,depthBuffer:!1}),O.texture.colorSpace=``,k.set(e,t),p.setPx(t/ap.h*2.2))}function te(t,n,o){ee(n,o),S.focus=w.dist,p.update(t,a);let s=1+.12*Math.sin(t*1.3)+.04*Math.sin(t*4.1);M.uniforms.uBreath.value=s,l.grace.intensity=5.5*s,l.graceHi.intensity=1.6*s,S.vol=p.vol;{let e=S.scan,t=j.U;t.uOn.value=e.on&&e.hide>.5?1:0,t.uO.value.copy(e.o),t.uK.value.set(e.v,e.t1,e.K2,e.e2),t.uT.value=e.t,t.uPx.value=k.y/900*1.6}for(let e of d.plants||[])e.userData.time.value=t;f.skyMat.uniforms.uTime.value=t,r.render(i,a,S,t,O,k),e.setRenderTarget(null)}let j=zm(p.group);i.add(j.pts);let M=Im(p.group,{cell:.075,skip:e=>e.name===`vines`||e.name===`mound`||e.isPoints});M.uniforms.uGrace.value.set(m,1.02,h+.28),S.wire=M,console.debug(`scan wire:`,M.edges,`edges`);let N=e=>p.vines?.setGrow(e*1.4),ne=(e,t)=>p.vines?.setLoop?.(e,t),re=new V(m,1.02,h+.28);return S.scan={on:!1,o:re.clone(),v:1,t1:1e3,K2:1,e2:1,t:0,hide:0,cool:1.6,lens:0,lensR:.58,lensUV:new R,sculpt:new B(m,h,1.9,(p.sword.userData.top??4.45)+.1)},{scene:i,camera:a,view:w,frame:T,FRAMES:C,LOOK:S,lights:l,altar:p,env:d,world:f,resize:A,render:te,setGrow:N,setLoop:ne,post:r,grace:re,scanFrom:new V(m,.42,h+.28),axisPoint:(e,t=new V)=>{let n=new ic;n.setFromCamera(e,a);let r=n.ray.origin,i=n.ray.direction,o=new V(m,0,h),s=new V(0,1,0),c=r.clone().sub(o),l=i.dot(s),u=i.dot(c),d=s.dot(c),f=1-l*l,p=f>1e-6?(d-l*u)/f:0;return t.set(m,vt.clamp(p,.6,4.2),h)},DET2:lp,get scan(){return S.scan},get texture(){return O?.texture},get size(){return k}}}Yf();var Vm=e=>document.getElementById(e);globalThis.__SHRINE_ASSETS||=new Proxy({},{get:(e,t)=>typeof t==`string`&&t.startsWith(`sword-shrine-assets/`)?`./shrine/`+t.slice(20):void 0});var Hm=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Um=6.3,Wm=8.8,Gm=32,Km=.78,qm={u0:.0841,u1:.9159,v0:.148,v1:.512},Jm={C:[.5,.33],K:.95,O:[.5,.5]},Ym=[.7,.6],Xm=[.73,.352],Zm={s:1,ay:0,zHelm:.34,zFeet:-.12,helmV:.1193,feetV:.5166};Zm.ax=.5-Zm.s/2;var Qm={bgNear:-.42,bgFar:-1.42,fogFar:-1,fogNear:-.3,rim:-.05,laminate:.003,shadow:.006,type:.012,mask:.001},$m=([e,t])=>[(e-Jm.O[0])/Jm.K+Jm.C[0],(t-Jm.O[1])/Jm.K+Jm.C[1]],eh=([e,t])=>[(e-.5)*Um,(.5-t)*Wm],th=e=>(Gm-e)/Gm,nh=$m(Ym);$m(Xm);var rh=`
uniform float uTime, uFire, uGlare, uFoil, uHover;
uniform vec3 uLightDir;          // world space, towards the glare light
uniform mat3 uRootRot;           // card orientation
float hash12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 hash22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vnoise(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
// Simplex noise (Ashima / McEwan): no value-noise grid, so smoke and flame
// read as wisps rather than blobs.
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
float snoise(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy)); vec2 x0=v-i+dot(i,C.xx);
  vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1;
  i=mod289(i);
  vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);
  m=m*m; m=m*m;
  vec3 x=2.*fract(p*C.www)-1.; vec3 h=abs(x)-.5; vec3 ox=floor(x+.5); vec3 a0=x-ox;
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw;
  return 130.*dot(m,g);
}
float sfbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*snoise(p);p=p*2.02+vec2(13.1,7.7);a*=.5;}return s;}
vec2 warp(vec2 p,float t){return p+.6*vec2(sfbm(p*.9+vec2(0.,t)),sfbm(p*.9+vec2(5.2,1.3-t)));}
// ---- a realistic flame: a turbulent column of rising gas, torn into licks, in
// blackbody colours. uv.x across (1 = half the width at the base), uv.y up from
// the fuel (0) to the tips (1).
float flameField(vec2 uv,float t,float seed){
  float y=uv.y;
  // turbulence, stretched upward the way flames streak, at three scales, all rising
  float n=sfbm(vec2(uv.x*1.5+seed,y*.95-t*1.5));
  float n2=sfbm(vec2(uv.x*3.6-seed*1.3,y*2.1-t*2.8));
  float n3=sfbm(vec2(uv.x*8.5+seed*2.1,y*4.6-t*4.6));
  float x=uv.x-n*.2*(.2+y)-n2*.06*y;                                // the column sways as it rises
  // temperature: hottest on the axis at the fuel, cooling with height and outward;
  // the turbulence tears the cool edges into licks that break away near the top
  float w=.98*pow(max(1.-y,0.),.62)+.08;                            // a rounded, convex flame, not a cone
  float T=1.-pow(abs(x)/w,1.35)-y*.74;
  T+=n2*.32*(.25+y)+n3*.11*(.4+y);
  float y0=-.03+.2*uv.x*uv.x;                                       // it sits in a mound of ash, curved
  T*=smoothstep(y0-.08,y0+.12,y+n3*.06);
  return max(T,0.)*1.2;
}
float flameMulti(vec2 uv,float t){
  float f=flameField(uv,t,0.);
  f=max(f,flameField(vec2((uv.x-.38)/.72,uv.y/.78),t*1.07,3.7)*.92);
  f=max(f,flameField(vec2((uv.x+.42)/.68,uv.y/.7),t*.93,7.3)*.88);
  f=max(f,flameField(vec2((uv.x-.08)/.45,(uv.y-.05)/1.08),t*1.21,11.9)*.8);   // a tall lick from the heart
  return f;
}
vec3 flameColor(float T){                                            // blackbody: ember red, orange, yellow, near white
  vec3 c=vec3(.32,.015,0.)*smoothstep(0.,.18,T);
  c=mix(c,vec3(.95,.2,.015),smoothstep(.1,.42,T));
  c=mix(c,vec3(1.,.52,.07),smoothstep(.38,.68,T));
  c=mix(c,vec3(1.,.8,.32),smoothstep(.64,.9,T));
  c=mix(c,vec3(1.,.95,.8),smoothstep(.9,1.18,T));
  return c;
}
vec3 hue(float t){return clamp(abs(fract(t+vec3(0.,2./3.,1./3.))*6.-3.)-1.,0.,1.);}
vec3 holo(float t){return mix(hue(t),vec3(1.),.22);}
vec3 axisT(){return normalize(uRootRot*vec3(1.,0.,0.));}
vec3 axisB(){return normalize(uRootRot*vec3(0.,-1.,0.));}
vec3 axisN(){return normalize(uRootRot*vec3(0.,0.,1.));}
// A small studio: dark floor, a warm bounce from the bonfire low on the left,
// a cool rim on the right and the glare softbox that follows the pointer.
vec3 studio(vec3 R){
  vec3 c=mix(vec3(.012,.010,.009),vec3(.075,.062,.05),smoothstep(-.4,.7,R.y));
  c+=vec3(1.,.42,.12)*.30*uFire*pow(max(dot(R,normalize(vec3(-.45,-.65,.6))),0.),4.);
  c+=vec3(.55,.62,.78)*.22*pow(max(dot(R,normalize(vec3(.85,.35,.35))),0.),6.);
  float l=max(dot(R,uLightDir),0.);
  c+=vec3(1.,.94,.84)*(2.4*pow(l,48.)+.16*pow(l,8.))*uGlare;
  return c;
}
// The sweep: one prismatic band that crosses the whole card as it turns. Every
// layer evaluates it in card uv, so it reads as a single light moving over the
// etching, the film, the gilding and the foil letters together.
float sweepX(vec2 cardUv,vec3 V){
  vec2 v2=vec2(dot(V,axisT()),dot(V,axisB()));
  vec2 l2=vec2(dot(uLightDir,axisT()),dot(uLightDir,axisB()));
  return dot(cardUv-.5,vec2(.85,-.53))-(v2.x*1.35-v2.y*.9+l2.x*.45);
}
float sweepBand(float x,float w){ return exp(-x*x/(w*w)); }
// Metal flakes: each cell may hold one flake tilted at random; it flashes only
// when its own normal lines up with the light.
vec3 glitter(vec2 p,vec3 N,vec3 V,vec3 T,vec3 B,float density,float power){
  vec2 id=floor(p),f=fract(p);
  float on=step(1.-density,hash12(id+7.7));
  float d=length(f-(.25+.5*hash22(id)));
  float flake=smoothstep(.32,.0,d);
  vec2 tilt=(hash22(id+3.3)-.5)*.9;
  vec3 fn=normalize(N+T*tilt.x+B*tilt.y);
  float s=pow(max(dot(fn,normalize(uLightDir+V)),0.),power);
  return holo(hash12(id+1.9))*mix(.5,1.,hash12(id))*s*flake*on;
}
`,ih=`
// ---- the scan, on the card: the same pulse as the shrine's, in this scene's
// units. A sphere grows from behind the card where the grace shows on screen
// (R = K t^e); ahead of it the card is dark, behind it the card fades up, and
// each layer's own line work (its "wire") burns white-gold at the front and
// cools to embers. Every wire is a level set drawn one device pixel wide.
uniform vec4 uScanC;             // xyz origin (world), w K
uniform vec4 uScanQ;             // x e, y seconds since the pulse began, z hide ahead, w on
uniform vec3 uCardO;             // the card's centre (world)
// The card's layers sit up to 1.5 units apart in depth; for the pulse's timing
// that depth is mostly flattened onto the card, so the knight (in front) is not
// left a black cut-out while the ruin behind him is already lit. The sphere
// still cuts the tilted, turning card in 3-D.
vec3 scanP(vec3 wp){ vec3 N=normalize(uRootRot*vec3(0.,0.,1.)); return wp-N*dot(wp-uCardO,N); }
float iso(float v,float k){ float w=fwidth(v); return (1.-clamp(abs(v-k)/max(w,1e-6),0.,1.))*(1.-smoothstep(.12,.3,w))*step(1e-5,w); }
float hairC(float x){ float w=fwidth(x); float f=abs(fract(x+.5)-.5); return (1.-clamp(f/max(w,1e-6),0.,1.))*(1.-smoothstep(.09,.2,w))*step(1e-5,w); }
vec3 fireC(float k){ return mix(mix(vec3(.30,.025,.004),vec3(1.,.30,.035),smoothstep(0.,.45,k)),vec3(1.,.86,.56),smoothstep(.55,1.,k)); }
float scanAge(vec3 wp){
  float D=length(scanP(wp)-uScanC.xyz);
  D+=(vnoise(wp.xy*1.6+vec2(0.,-uTime*.8))-.5)*.12+(vnoise(wp.xy*6.+uTime*1.3)-.5)*.03;   // alive, not torn
  return uScanQ.y-pow(max(D,0.)/uScanC.w,1./uScanQ.x);
}
float scanLit(vec3 wp){ return uScanQ.w<.5 ? 1. : mix(1.,smoothstep(.1,.95,scanAge(wp)),uScanQ.z); }
vec3 scanCard(vec3 c,vec3 wp,float wire){
  if(uScanQ.w<.5) return c;
  float age=scanAge(wp);
  float D=length(scanP(wp)-uScanC.xyz), R=uScanC.w*pow(max(uScanQ.y,0.),uScanQ.x);
  D+=(vnoise(wp.xy*1.6+vec2(0.,-uTime*.8))-.5)*.12;
  float dd=D-R;                                                              // > 0 ahead
  vec3 o=c*mix(1.,smoothstep(.1,.95,age),uScanQ.z);
  float px=max(fwidth(dd),1e-5), q=dd/px, near=step(abs(dd),.12);          // the front: ~1.5 px, white-hot core, orange edge
  o+=(fireC(1.)*exp(-q*q*1.6)*1.1+fireC(.62)*exp(-q*q*.35)*.5)*near+fireC(.32)*exp(-max(-dd,0.)*4.)*step(dd,0.)*.12;
  o+=fireC(.72)*exp(-max(-dd,0.)*14.)*step(dd,0.)*.22;                    // the band just behind it, still hot
  float wv=step(0.,age)*exp(-age*1.8);
  o+=fireC(clamp(1.-pow(max(age,0.),.6)*1.15,0.,1.))*wire*wv*1.1;            // the wire: white-hot, orange, ember red, gone
  vec2 cq=wp.xy*9.+vec2(0.,-uTime*1.2); vec2 id=floor(cq); float h1=hash12(id+3.);
  float sp=step(.975,h1)*smoothstep(.3,.05,length(fract(cq)-.5-(hash22(id)-.5)*.4));
  o+=fireC(.5+.25*h1)*sp*step(0.,age)*exp(-age*2.5)*(.55+.45*sin(uTime*23.+h1*60.))*1.6;   // embers on the surface
  return o;
}
`,ah=`
varying vec2 vUv; varying vec3 vWPos;
void main(){
  #ifdef GLB_UV
  vUv=uv;
  #else
  vUv=vec2(uv.x,1.-uv.y);
  #endif
  vec4 w=modelMatrix*vec4(position,1.);
  vWPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,oh=`
uniform sampler2D tFrame; varying vec2 vUv;
void main(){ if(texture2D(tFrame,vUv).a>.5) discard; gl_FragColor=vec4(0.); }`,sh=`
uniform sampler2D tFx; uniform float uZNear, uZFar, uCamD;
uniform vec4 uBgMap;             // plane uv -> painting uv: offset.xy, scale.xy
varying vec2 vUv; varying vec3 vWPos; varying float vDepth;
void main(){
  vUv=uBgMap.xy+vec2(uv.x,1.-uv.y)*uBgMap.zw;
  float d=texture2D(tFx,vUv).a;
  vDepth=d;
  vec3 p=position;
  p.z=mix(uZNear,uZFar,d);
  p.xy*=(uCamD-p.z)/uCamD;       // keep the composition registered face-on
  vec4 w=modelMatrix*vec4(p,1.);
  vWPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,ch=`
uniform sampler2D tBg, tFx, tSubject; uniform vec2 uFireBg, uKilnBg, uBgC, uBgO;
uniform float uBgK, uGround; uniform vec3 uSubRect;
varying vec2 vUv; varying float vDepth; varying vec3 vWPos;
float knightAt(vec2 cardUv,float spread){
  // the knight's matte at a card-uv position, softened sideways by spread
  vec2 su=(cardUv-uSubRect.xy)/uSubRect.z;
  if(su.x<0.||su.x>1.||su.y<0.||su.y>1.) return 0.;
  float a=0.;
  for(int i=-2;i<=2;i++) a+=texture2D(tSubject,su+vec2(float(i)*spread,0.)).a;
  return a/5.;
}
void main(){
  vec2 uv=vUv;
  // Heat shimmer: the air over the fire bends the stones behind it.
  float up=uFireBg.y-uv.y, dx=uv.x-uFireBg.x;
  float haze=exp(-dx*dx*160.)*smoothstep(0.,.05,up)*smoothstep(.34,.08,up);
  vec2 kd=(uv-uKilnBg)*vec2(1.,1.397);
  haze+=exp(-dot(kd,kd)*300.)*.35;
  vec2 hq=uv*vec2(34.,22.)+vec2(0.,uTime*2.1);
  uv+=vec2(snoise(hq),snoise(hq+vec2(7.1,3.7)))*.0042*haze*(.6+.6*uFire);
  vec3 col=texture2D(tBg,uv).rgb;
  vec4 fx=texture2D(tFx,uv);
  vec3 fireCol=vec3(1.,.36,.07);
  vec2 df=(vUv-uFireBg)*vec2(1.,1.397);
  float fl=exp(-dot(df,df)*38.);
  col+=col*fireCol*fl*.9*uFire;                          // firelight on stone
  col+=col*fireCol*fx.r*(.25+.35*uFire);                 // the painted flames glow (the live fire over them burns)
  col*=1.-fx.r*.35;                                      // (and sit back, so the live flames read as the fire)
  vec2 dk=(vUv-uKilnBg)*vec2(1.,1.397);
  float kiln=.5+.5*sin(uTime*.9)+.2*vnoise(vec2(uTime*.7,3.));
  col+=vec3(1.,.36,.08)*exp(-dot(dk,dk)*260.)*(.35+.4*kiln);
  col*=mix(1.,.82,vDepth);                               // distance haze sinks a touch

  // The bonfire throws the knight's shadow long across the floor, away from
  // the fire: a sheared, foreshortened copy of his matte anchored at the
  // ground line, softening with height and breathing with the flames.
  vec2 cuv=(vUv-uBgO)/uBgK+uBgC;
  float shy=.27, shx=.62*(.93+.12*uFire);
  float dh=(uGround-cuv.y)/shy;                           // height on the knight that lands here
  vec2 k=vec2(cuv.x-shx*dh*1.5,uGround-dh);
  float sh=dh>0. ? knightAt(k,.004+dh*.030)*exp(-dh*2.4) : 0.;
  float onFloor=1.-smoothstep(.30,.62,vDepth);
  col*=1.-sh*.66*(.72+.28*uFire)*onFloor;
  // contact shadows where the boots and the sword tip meet the stone
  vec2 c1=(cuv-vec2(0.2764,0.5126))/vec2(0.0972,.007), c2=(cuv-vec2(0.4678,0.5126))/vec2(0.0698,.007), c3=(cuv-vec2(0.7331,0.5126))/vec2(0.0713,.007);
  col*=1.-clamp(exp(-dot(c1,c1))+exp(-dot(c2,c2))*.6+exp(-dot(c3,c3)),0.,1.)*.62;
  // the ruin's wire: its relief, as contour lines of its own depth
  col=scanCard(col,vWPos,hairC(vDepth*22.+.37)*.9);
  gl_FragColor=vec4(col,1.);
}`,lh=`
varying vec2 vUv;
void main(){
  vec2 p=vUv*vec2(1.6,2.4);
  float t=uTime;
  vec2 q=warp(p+vec2(t*.028,-t*.009),t*.045);
  float f=sfbm(q)*.5+.5;
  float wisp=1.-abs(sfbm(q*1.8+vec2(3.3,t*.02)));   // ridged tendrils in the bank
  gl_FragColor=vec4(mix(f,wisp,.38),0.,0.,1.);
}`,uh=`
uniform float uNear; uniform vec2 uFireCard; uniform sampler2D tFogF;
varying vec2 vUv; varying vec3 vWPos;
void main(){
  float band=uNear>.5 ? smoothstep(.52,.80,vUv.y)*smoothstep(1.02,.84,vUv.y)
                      : smoothstep(.05,.35,vUv.y)*smoothstep(.95,.55,vUv.y);
  if(band<=0.) discard;
  float f=texture2D(tFogF,vUv).r;
  float a=smoothstep(.42,.85,f)*band*(uNear>.5?.55:.30);
  vec2 d=(vUv-uFireCard)*vec2(1.,1.397);
  vec3 col=mix(vec3(.30,.28,.27),vec3(.95,.45,.16),exp(-dot(d,d)*22.)*uFire);
  gl_FragColor=vec4(col,a*scanLit(vWPos));
}`,dh=`
uniform sampler2D tAux; varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec2 l2=vec2(dot(uLightDir,axisT()),dot(uLightDir,axisB()));
  float s=texture2D(tAux,vUv+l2*.02).a;              // falls away from the light
  gl_FragColor=vec4(0.,0.,0.,pow(s,1.4)*.80*scanLit(vWPos));
}`,fh=`
varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec2 p=vec2(vUv.x-.5,1.-vUv.y);                 // x centred, y up from the ash
  float t=uTime;
  float T=flameMulti(vec2(p.x/.17,(p.y-.03)/.78),t)*(.8+.2*uFire);
  vec3 c=flameColor(T)*smoothstep(.03,.5,T)*(.8+.5*uFire);
  vec2 g=(p-vec2(0.,.1))*vec2(2.6,4.2);
  vec3 glow=vec3(1.,.3,.05)*exp(-dot(g,g))*.16*uFire;          // the air it lights
  gl_FragColor=vec4((c+glow)*scanLit(vWPos),1.);
}`,ph=`
varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec2 p=vec2(vUv.x-.5,1.-vUv.y);                 // y up from the flame tips
  float t=uTime;
  float lean=p.y*.12+sfbm(vec2(p.y*1.3-t*.12,3.1))*.10*p.y;
  vec2 q=warp(vec2((p.x-lean)*3.,p.y*2.1-t*.30),t*.10);
  float d=sfbm(q)*.5+.5;
  float w=.08+p.y*.36;
  float plume=smoothstep(w,w*.15,abs(p.x-lean));
  float a=smoothstep(.42,.86,d)*plume*smoothstep(0.,.12,p.y)*smoothstep(1.,.45,p.y);
  vec3 col=mix(vec3(.55,.22,.07)*(.45+.6*uFire),vec3(.17,.16,.15),smoothstep(.0,.32,p.y));
  gl_FragColor=vec4(col,a*.40*scanLit(vWPos));
}`,mh=`
attribute vec4 aSeed, aSeed2;
uniform float uMode, uPx, uCamD, uLifeA, uLifeB, uSize, uStreak;
uniform vec2 uRes;
uniform vec3 uOrigin;
varying vec2 vC; varying float vFade, vHeat, vBokeh, vAsh; varying vec3 vWPos;
vec3 firePath(float age,float kick){
  float ang=aSeed.x*6.2832;
  float sp=mix(.55,1.5,aSeed.z)*kick;
  vec3 dir=normalize(vec3(cos(ang)*.6,1.15+aSeed.w*.5,sin(ang)*.3));
  float thrown=(1.-exp(-age*2.6))/2.6*sp;          // thrown hard, slowed by the air
  vec3 p=uOrigin+vec3((aSeed2.x-.5)*.34,0.,(aSeed2.y-.5)*.14)+dir*thrown;
  p.y+=age*age*mix(.30,.75,aSeed2.z);              // then carried up by the heat
  p.x+=sin(age*3.7+aSeed.y*20.)*.11*age+sin(age*9.3+aSeed.y*7.)*.035*age;   // in a lazy curl
  p.z+=cos(age*2.7+aSeed.y*13.)*.05*age;
  return p;
}
vec3 sandPath(float tt,float period){
  float ph=fract(tt/period+aSeed2.w);
  float r=mix(.45,2.95,aSeed.x)*(1.-.5*ph);          // spiralling in
  float ang=aSeed.y*6.2832+tt*.1+ph*period*.5/(.3+r*.6);   // a vortex: the inside turns faster
  return uOrigin+vec3(cos(ang)*r, sin(ang)*r*.96-ph*.7, -(.02+aSeed.w*.13));   // (behind the sword: specks on the blade read as dust)
}
vec3 roomPath(float tt,float period){
  float ph=fract(tt/period+aSeed2.w);
  float y=uMode>1.5 ? mix(11.,-11.,ph) : mix(-12.,12.,ph);   // ash settles, cinders rise
  vec3 p=vec3((aSeed.x-.5)*30.,y,(aSeed.z-.5)*20.-1.5);
  p.x+=sin(tt*.35+aSeed.y*30.)*.9+sin(ph*12.+aSeed.x*9.)*.35;
  p.z+=cos(tt*.28+aSeed.y*17.)*.6;
  return p;
}
void main(){
  vFade=0.; vHeat=0.; vBokeh=0.; vAsh=0.; vC=position.xy*2.;
  bool sand=uMode>3.5;
  bool room=(uMode>.5&&uMode<2.5)||sand;
  float life=mix(uLifeA,uLifeB,aSeed2.z);
  float period=room ? life : life*1.35;
  float age=mod(uTime+aSeed2.w*period*3.17,period);
  if(!room&&age>life){ gl_Position=vec4(2.,2.,2.,1.); return; }
  float phase=room ? fract(uTime/period+aSeed2.w) : age/life;
  float kick=uMode>2.5 ? 2.6 : 1.;
  vec3 p0,p1;
  if(sand){ p0=sandPath(uTime,period); p1=sandPath(uTime-.035,period); }
  else if(room){ p0=roomPath(uTime,period); p1=phase<.004 ? p0 : roomPath(uTime-.035,period); }
  else { p0=firePath(age,kick); p1=firePath(max(age-.035,0.),kick); }
  vec4 c0=projectionMatrix*modelViewMatrix*vec4(p0,1.);
  vec4 c1=projectionMatrix*modelViewMatrix*vec4(p1,1.);
  vec2 v=(c0.xy/c0.w-c1.xy/c1.w)*.5*uRes;          // screen velocity, px per 35 ms
  float dist=c0.w;
  float blur=room&&!sand ? clamp(abs(dist-uCamD)/9.,0.,1.6) : 0.;
  vec2 tng=length(v)>.01 ? normalize(v) : vec2(0.,1.);
  bool ash=uMode>1.5&&uMode<2.5;
  if(ash) tng=vec2(cos(aSeed.y*6.28+uTime*1.7),sin(aSeed.y*6.28+uTime*1.7));   // tumbling
  vec2 nrm=vec2(-tng.y,tng.x);
  float w=uSize*uPx*mix(.6,1.25,aSeed.w)*(uCamD/dist)*(room ? 1. : mix(1.,.45,phase));
  w+=min(blur*blur,1.)*16.*uPx;
  float len=w+min(42.*uPx,length(v)*uStreak)*(1.-min(blur,1.));
  gl_Position=c0;
  gl_Position.xy+=(tng*position.x*len+nrm*position.y*w)/(.5*uRes)*c0.w;
  vWPos=(modelMatrix*vec4(p0,1.)).xyz;
  vBokeh=clamp(blur,0.,1.);
  vAsh=sand ? 2. : ash ? 1. : 0.;
  vHeat=room ? mix(.30,.80,aSeed.y) : 1.-phase;
  float env=room ? smoothstep(0.,.08,phase)*smoothstep(1.,.85,phase) : smoothstep(0.,.05,phase)*pow(1.-phase,1.4);
  vFade=env*(.45+.9*fract(aSeed.y*31.7))/(1.+blur*blur*7.);
  if(ash) vFade*=.25+.75*abs(sin(uTime*2.3+aSeed.x*20.));   // a turning flake catches the light
  else if(sand) vFade*=(.35+.65*pow(abs(sin(uTime*1.7+aSeed.x*40.)),3.))*smoothstep(.36,.62,length(p0.xy-uOrigin.xy));
  else if(!room) vFade*=.8+.2*sin(uTime*23.+aSeed.x*60.);   // burning cinders shimmer
}`,hh=`
uniform float uGain; uniform float uHideRoom;
varying vec2 vC; varying float vFade, vHeat, vBokeh, vAsh; varying vec3 vWPos;
void main(){
  float edge=1.-smoothstep(.16,1.,abs(vC.y));
  float tip=1.-smoothstep(.25,1.,abs(vC.x));
  float r=length(vC);
  float disc=smoothstep(1.,.80,r)*.55+smoothstep(1.,0.,r)*.35;
  float cov=mix(edge*edge*tip,disc,vBokeh);
  // cools from white-yellow through orange to a dull red as it rises
  vec3 col=mix(vec3(.42,.036,.003),vec3(1.,.27,.025),smoothstep(0.,.75,vHeat));
  col=mix(col,vec3(1.,.84,.51),pow(vHeat,5.));
  col=mix(col,vec3(.34,.31,.28),clamp(vAsh,0.,1.));
  if(vAsh>1.5) col=mix(vec3(1.,.62,.3),vec3(1.,.86,.6),vHeat)*1.3;   // grains of gold sand
  gl_FragColor=vec4(col*cov*vFade*uGain*mix(1.,scanLit(vWPos),uHideRoom),1.);
}`,gh=`
uniform sampler2D tRays, tFrame; uniform vec2 uLight;
varying vec2 vUv; varying vec3 vWPos;
void main(){
  float win=1.-texture2D(tFrame,vUv).a;
  if(win<.01) discard;
  vec3 V=normalize(cameraPosition-vWPos);
  vec2 v2=vec2(dot(V,axisT()),dot(V,axisB()));
  vec2 L=uLight-v2*vec2(.32,.26);
  vec2 d=L-vUv;
  const int N=44;
  vec2 st=d/float(N);
  vec2 p=vUv+st*hash12(gl_FragCoord.xy+fract(uTime)*37.);
  float acc=0., w=1.;
  for(int i=0;i<N;i++){ acc+=texture2D(tRays,p).r*w; w*=.965; p+=st; }
  acc/=float(N)*.45;
  // shafts breathe and the air in them is full of drifting dust
  vec2 q=(vUv-L)*vec2(1.,1.397);
  float ang=atan(q.y,q.x), rad=length(q);
  float breathe=.78+.22*sfbm(vec2(ang*3.,uTime*.12));
  float streak=.55+.45*sfbm(vec2(ang*26.,rad*1.5-uTime*.05));
  acc=pow(acc,1.5);                                  // shafts, not a veil
  float dust=smoothstep(.72,.98,snoise(vUv*vec2(220.,330.)+vec2(uTime*.35,-uTime*.6)))*.9;
  float fall=smoothstep(.02,.1,rad);
  vec3 col=vec3(1.,.86,.62)*acc*breathe*streak*(1.+dust*1.6)*fall;
  gl_FragColor=vec4(col*win*.62*scanLit(vWPos),1.);
}`,_h=`
uniform sampler2D tFrame; varying vec2 vUv; varying vec3 vWPos;
void main(){
  float win=1.-texture2D(tFrame,vUv).a;
  if(win<.01) discard;
  vec3 T=axisT(),B=axisB(),N=axisN();
  vec3 V=normalize(cameraPosition-vWPos);
  vec2 v2=vec2(dot(V,T),dot(V,B)), l2=vec2(dot(uLightDir,T),dot(uLightDir,B));
  // Sunburst grating radiating from the arch keystone.
  vec2 d=(vUv-vec2(.5,0.330))*vec2(1.,1.397);
  float ang=atan(d.y,d.x), rad=length(d);
  vec2 g=vec2(cos(ang),sin(ang));
  vec2 h=v2+l2;                                   // zero at the mirror angle
  float mirror=exp(-dot(h,h)*7.);
  float rays=pow(.5+.5*cos(ang*90.),2.);
  float grain=vnoise(vUv*vec2(360.,540.));
  float dust=pow(vnoise(vUv*vec2(1100.,1650.)),4.)*3.;      // embossed foil tooth
  vec3 c=mix(hue(dot(h,g)*2.4+rad*1.6+grain*.06),vec3(1.),.38);
  float amt=uFoil*(.004+.24*mirror)*(.30+.70*rays)*(.25+.75*dust+.2*grain);
  vec3 col=c*amt;
  col+=vec3(1.,.95,.88)*pow(mirror,6.)*.035*uGlare;
  float sx=sweepX(vUv,V);
  col+=hue(sx*4.2+.1)*sweepBand(sx,.11)*uFoil*.20*(.35+.65*dust+.25*rays);
  col+=glitter(vUv*vec2(150.,225.),N,V,T,B,.30,420.)*2.2*uFoil;
  gl_FragColor=vec4(col*win*scanLit(vWPos)*.52,1.);                    // (the painting stays the subject)
}`,vh=`
uniform sampler2D tFrame, tAux, tFx; varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec4 fr=texture2D(tFrame,vUv);
  if(fr.a<.02) discard;
  vec4 ax=texture2D(tAux,vUv);
  vec2 nxy=ax.rg*2.-1.;
  vec3 nT=vec3(nxy,sqrt(max(1.-dot(nxy,nxy),0.)));
  vec3 T=axisT(),B=axisB(),Nf=axisN();
  vec3 N=normalize(T*nT.x+B*nT.y+Nf*nT.z);
  vec3 V=normalize(cameraPosition-vWPos);
  float gold=ax.b;
  vec3 alb=fr.rgb;
  float ndl=max(dot(N,uLightDir),0.);
  vec3 R=reflect(-V,N);
  float fres=pow(1.-max(dot(N,V),0.),5.);
  vec3 goldF0=min(clamp(alb*1.7,0.,1.)*vec3(1.,.80,.50),vec3(.85,.62,.34));
  vec3 col=alb*(.50+.40*ndl);
  col+=studio(R)*mix(vec3(.03),goldF0,gold)*(.55+.8*fres);
  vec3 H=normalize(uLightDir+V);
  float nh=max(dot(N,H),0.);
  col+=vec3(1.,.84,.56)*pow(nh,120.)*mix(.12,2.4,gold)*uGlare;
  col+=glitter(vUv*vec2(120.,180.),N,V,T,B,.40,300.)*gold*2.4;
  col+=holo(dot(V,T)*1.4+dot(V,B)*.9+vUv.y*1.6)*vec3(1.,.9,.7)*gold*pow(nh,14.)*.16*uFoil;
  float sx=sweepX(vUv,V);
  col+=mix(vec3(1.,.82,.52),hue(sx*4.2+.1),.55)*sweepBand(sx,.09)*gold*.55*uFoil;
  float gem=texture2D(tFx,vUv).b;
  col+=vec3(1.,.36,.06)*gem*(.5+2.2*uFire);
  // the frame's wire: the outline of its gilding and of the frame itself
  col=scanCard(col,vWPos,max(iso(gold,.5),iso(fr.a,.5)));
  gl_FragColor=vec4(col,smoothstep(.02,.55,fr.a));
}`,yh=`
uniform sampler2D tSubject, tFrame; uniform vec3 uSubRect; varying vec2 vUv; varying vec3 vWPos;
void main(){
  float fa=texture2D(tFrame,vUv).a;
  if(fa<.05) discard;
  vec3 T=axisT(),B=axisB();
  vec2 l2=vec2(dot(uLightDir,T),dot(uLightDir,B));
  vec2 off=-l2*.022+vec2(.004,.010);
  vec2 su=(vUv-off-uSubRect.xy)/uSubRect.z;
  float a=0.;
  for(int i=0;i<9;i++){ vec2 o=vec2(float(i%3)-1.,float(i/3)-1.)*.006; a+=texture2D(tSubject,su+o).a; }
  a/=9.;
  a*=step(0.,su.x)*step(su.x,1.)*step(0.,su.y)*step(su.y,1.);
  gl_FragColor=vec4(0.,0.,0.,a*.62*fa*scanLit(vWPos));
}`,bh=`
uniform sampler2D tSubject, tLine, tLineDF, tFx; uniform vec2 uFireSub, uTexel; uniform vec3 uSubRect;
varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec4 s=texture2D(tSubject,vUv);
  if(s.a<.004) discard;
  vec3 col=s.rgb;
  vec3 T=axisT(),B=axisB();
  // Outward edge direction from the matte, for rim light.
  vec2 e=uTexel*3.;
  float aL=texture2D(tSubject,vUv-vec2(e.x,0.)).a, aR=texture2D(tSubject,vUv+vec2(e.x,0.)).a;
  float aU=texture2D(tSubject,vUv-vec2(0.,e.y)).a, aD=texture2D(tSubject,vUv+vec2(0.,e.y)).a;
  vec2 grad=vec2(aR-aL,aD-aU);
  float edge=clamp(length(grad)*1.4,0.,1.);
  vec2 n2=-grad/(length(grad)+1e-4);
  vec2 tf=(uFireSub-vUv)*vec2(1.,1.397); float fd=length(tf); tf/=fd+1e-4;
  vec3 fireCol=vec3(1.,.44,.13);
  col+=fireCol*max(dot(n2,tf),0.)*edge*uFire*1.9*exp(-fd*.9);     // firelit edge
  col*=1.+fireCol*.24*uFire*exp(-fd*2.);                          // warm spill
  vec2 l2=vec2(dot(uLightDir,T),dot(uLightDir,B));
  col+=vec3(.78,.84,1.)*max(dot(n2,normalize(l2+1e-4)),0.)*edge*.55*uGlare*min(length(l2)*1.6,1.);
  // What is actually alight: visor slit, sword fuller, sparks.
  float em=texture2D(tFx,vUv).g;
  col+=vec3(1.,.48,.14)*em*(1.+2.6*uFire)*(.8+.2*sin(uTime*3.1+vUv.y*24.));
  // Laser-etched contour that flashes as the light rakes across: a hairline,
  // one device pixel wide at any zoom, from the line art's centre lines
  // (prep_hairlines.py) rather than its 2-3 texel strokes.
  vec3 V=normalize(cameraPosition-vWPos);
  vec2 v2=vec2(dot(V,T),dot(V,B));
  float dl=texture2D(tLineDF,vUv).r*6.;                             // art texels to the nearest contour
  float tpp=max(length(fwidth(vUv*vec2(1536.,2145.)))*.7071,1e-3);  // art texels per device pixel
  float ln=(1.-clamp(dl/tpp-.05,0.,1.))*(1.-smoothstep(1.6,3.2,tpp));
  float sx=sweepX(uSubRect.xy+vUv*uSubRect.z,V);
  float band=sweepBand(sx,.10);
  col+=vec3(1.,.8,.5)*ln*sweepBand(sx,.16)*uFoil*1.35*(.12+.88*uHover);   // (gold only; at rest almost nothing, or it reads as traced)
  col+=hue(sx*4.2+.1)*band*.03*uFoil;                               // the film's colour on the armour
  // the knight's wire: his engraved contours and his silhouette
  col=scanCard(col,vWPos,max(ln*.9,iso(s.a,.5)));
  gl_FragColor=vec4(col,s.a);
}`,xh=`
uniform sampler2D tType; uniform vec2 uTexel; varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec4 t=texture2D(tType,vUv);
  float cover=max(t.r,t.g), sh=t.a*(1.-cover)*.7;
  if(cover+sh<.003) discard;
  vec2 e=uTexel*1.5;
  float hL=texture2D(tType,vUv-vec2(e.x,0.)).b, hR=texture2D(tType,vUv+vec2(e.x,0.)).b;
  float hU=texture2D(tType,vUv-vec2(0.,e.y)).b, hD=texture2D(tType,vUv+vec2(0.,e.y)).b;
  vec3 nT=normalize(vec3((hL-hR)*7.,(hU-hD)*7.,1.));
  vec3 T=axisT(),B=axisB(),Nf=axisN();
  vec3 N=normalize(T*nT.x+B*nT.y+Nf*nT.z);
  vec3 V=normalize(cameraPosition-vWPos);
  vec3 H=normalize(uLightDir+V);
  float nh=max(dot(N,H),0.);
  vec3 goldF0=vec3(1.,.76,.40);
  vec3 foil=goldF0*.30+studio(reflect(-V,N))*goldF0*1.1;
  foil+=vec3(1.,.9,.7)*pow(nh,170.)*3.5*uGlare;
  foil+=holo(dot(V,T)*2.2+vUv.x*3.)*pow(nh,12.)*.28*uFoil;
  float sx=sweepX(vUv,V);
  foil+=mix(vec3(1.,.85,.55),hue(sx*4.2+.1),.4)*sweepBand(sx,.08)*.9*uFoil;
  vec3 ink=vec3(.035,.030,.028)*(.8+.2*max(dot(N,uLightDir),0.))+studio(reflect(-V,N))*.05*(1.+2.*pow(nh,60.))+vec3(1.,.9,.75)*pow(nh,90.)*.35*uGlare;
  vec3 col=foil*t.r+ink*t.g*(1.-t.r);
  float a=clamp(cover+sh,0.,1.);
  gl_FragColor=vec4(scanCard(col/max(a,1e-3),vWPos,iso(cover,.5)),a);
}`,Sh=`
varying vec3 vWPos, vWN;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vWPos=w.xyz; vWN=normalize(mat3(modelMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w; }`,Ch=`
uniform float uDark; varying vec3 vWPos, vWN;
void main(){
  vec3 N=normalize(vWN), V=normalize(cameraPosition-vWPos);
  vec3 gold=vec3(1.,.74,.36)*mix(1.,.45,uDark);
  float fres=pow(1.-abs(dot(N,V)),4.);
  vec3 col=studio(reflect(-V,N))*gold*.9+gold*.025;
  col+=holo(dot(V,N)*3.+vWPos.y*.25)*vec3(1.,.85,.6)*(.04+.18*fres)*uFoil;
  gl_FragColor=vec4(scanCard(col,vWPos,iso(abs(dot(N,V)),.35)),1.);   // the card's outline
}`,wh=`
vec3 backGold(vec3 alb, vec2 nxy, float gold, vec2 uv, vec3 V){
  vec3 T=-axisT(),B=axisB(),Nb=-axisN();
  vec3 N=normalize(T*nxy.x+B*nxy.y+Nb*sqrt(max(1.-dot(nxy,nxy),0.)));
  float ndl=max(dot(N,uLightDir),0.);
  vec3 H=normalize(uLightDir+V); float nh=max(dot(N,H),0.);
  vec3 goldF0=clamp(alb*1.8,0.,1.)*vec3(1.,.82,.54);
  vec3 col=alb*(.55+.45*ndl);
  col+=studio(reflect(-V,N))*mix(vec3(.03),goldF0,gold)*.9;
  col+=vec3(1.,.86,.6)*pow(nh,120.)*gold*2.4*uGlare;
  col+=holo(dot(V,T)*1.8+length(uv-.5)*3.)*vec3(1.,.86,.62)*gold*(.03+.22*pow(nh,8.))*uFoil;
  col+=glitter(uv*vec2(130.,195.),N,V,T,B,.35,300.)*gold*2.4;
  float sx=sweepX(uv,V);
  col+=mix(vec3(1.,.82,.52),hue(sx*4.2+.1),.5)*sweepBand(sx,.09)*gold*.6*uFoil;
  return col;
}
// the rose window, in back-art uv; radii in card widths
const vec2 ROSE_C=vec2(.499,.5);          // centred on the border (the painted rose sat .004 left, .009 high)
float roseR(vec2 buv){ return length((buv-ROSE_C)*vec2(1.,1.397)); }
`,Th=`
uniform sampler2D tBack, tBackAux; varying vec2 vUv; varying vec3 vWPos;
void main(){
  vec2 uv=vec2(1.-vUv.x,vUv.y);                  // seen from behind
  // the base is the art with its rose painted out (prep_rose.py): the rose is
  // one plate of its own, lifted off it
  vec3 alb=texture2D(tBack,uv).rgb;
  vec4 ax=texture2D(tBackAux,uv);
  float gold=ax.b;
  float rose=smoothstep(.43,.40,roseR(uv));
  vec3 V=normalize(cameraPosition-vWPos);
  vec3 col=backGold(alb,ax.rg*2.-1.,gold,uv,V);
  vec3 Nb=-axisN(); float fres=pow(1.-max(dot(Nb,V),0.),5.);
  col+=studio(reflect(-V,Nb))*(.025+.3*fres);    // lacquer clear-coat
  // a warm glow in the lacquer under the fire
  vec2 c=(uv-ROSE_C-vec2(0.,.045))*vec2(1.,1.397);
  col+=vec3(1.,.4,.1)*exp(-dot(c,c)*55.)*0.*uFire*rose;
  gl_FragColor=vec4(scanCard(col,vWPos,iso(gold,.5)),1.);
}`,Eh=`
varying vec2 vBuv; varying vec3 vWPos;
uniform vec2 uCardWH;
void main(){
  vBuv=vec2(.5-position.x/uCardWH.x,.5-position.y/uCardWH.y);
  vec4 w=modelMatrix*vec4(position,1.); vWPos=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Dh=`
uniform sampler2D tRose, tRoseAux; uniform float uPetalAng, uBeadAng;
varying vec2 vBuv; varying vec3 vWPos;
const float EXT=.49;                               // plate half-size, card widths
void main(){
  vec2 d=(vBuv-ROSE_C)*vec2(1.,1.397); float r=length(d);
  if(r>.4135) discard;
  float a=r<.3897 ? uPetalAng : (r>.3965&&r<.4043 ? uBeadAng : 0.);
  float c=cos(a), s=sin(a);
  vec2 dr=mat2(c,-s,s,c)*d;
  vec2 puv=dr/(2.*EXT)+.5;
  vec4 ax=texture2D(tRoseAux,puv);
  float gold=ax.b;
  if(gold<.01) discard;
  vec3 alb=texture2D(tRose,puv).rgb;
  vec2 nxy=mat2(c,s,-s,c)*(ax.rg*2.-1.);           // the relief turns with it
  vec3 col=backGold(alb,nxy,1.,vBuv,normalize(cameraPosition-vWPos));
  gl_FragColor=vec4(scanCard(col,vWPos,iso(gold,.5)),smoothstep(.02,.35,gold));
}`,Oh=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,kh=`
uniform vec2 uRes, uCardPx; uniform float uCardH, uShrineOn; uniform sampler2D tShrine; varying vec2 vUv;
vec3 lin(vec3 c){ return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c)); }
void main(){
  vec2 p=(vUv*uRes-uCardPx)/uCardH;
  if(uShrineOn>.5){
    vec4 sw=texture2D(tShrine,vUv);
    vec3 w=lin(sw.rgb);
    w*=1.+(1.-sw.a)*4.;                            // the scan's fire, lifted into HDR so it blooms
    // the card floats a little way in front: its soft shadow on the world behind
    vec2 bq=abs(p-vec2(.035,-.05))-vec2(.30,.47); float bd=length(max(bq,0.))+min(max(bq.x,bq.y),0.);
    w*=1.-.28*exp(-max(bd,0.)*9.)*smoothstep(.25,-.05,bd);
    // the blurred kerb in front and the sky above fall away into the dark
    w*=mix(.3,1.,smoothstep(.0,.2,vUv.y))*mix(.62,1.,smoothstep(1.,.8,vUv.y));
    gl_FragColor=vec4(w,1.);
    return;
  }
  float r=length(p*vec2(.85,1.));
  vec3 col=mix(vec3(.0070,.0051,.0040),vec3(.0010,.0009,.0009),smoothstep(.1,1.0,r));
  vec2 q=(p-vec2(0.,-.56))*vec2(1.5,5.);
  col+=vec3(.50,.15,.03)*exp(-dot(q,q)*1.1)*.05*uFire;
  vec2 bq=abs(p)-vec2(.31,.48); float bd=length(max(bq,0.))+min(max(bq.x,bq.y),0.);
  col+=vec3(.45,.20,.07)*exp(-max(bd,0.)*7.)*.030*(.8+.2*uFire);
  float sm=fbm(p*1.5+vec2(0.,-uTime*.03))*fbm(p*2.9-vec2(uTime*.02,0.));
  col+=vec3(.012,.010,.009)*sm*smoothstep(1.4,.2,r);
  gl_FragColor=vec4(col,1.);
}`,Ah={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:.92},uIntro:{value:1},uAspect:{value:1.6},uTexel:{value:new R(.001,.001)},uScanP:{value:0},uScanA:{value:0},uScanX:{value:new R(0,.4)},uLens:{value:new R(.3,.5)},uLensA:{value:0},uPR:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`
uniform sampler2D tDiffuse; uniform float uTime, uExposure; varying vec2 vUv;
uniform float uIntro, uAspect, uScanP, uScanA, uLensA, uPR; uniform vec2 uTexel, uScanX, uLens;
vec3 neutral(vec3 c){                         // Khronos PBR Neutral
  float x=min(c.r,min(c.g,c.b)); float off=x<.08?x-6.25*x*x:.04; c-=off;
  float peak=max(c.r,max(c.g,c.b)); const float sc=.76, dd=.24;
  if(peak<sc) return c;
  float np=1.-dd*dd/(peak+dd-sc); c*=np/peak;
  float g=1.-1./(.15*(peak-np)+1.); return mix(c,vec3(np),g);
}
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c)); }
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float nz(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }
float fb(vec2 p){ return nz(p)*.5+nz(p*2.03+7.1)*.25+nz(p*4.07+3.3)*.125+nz(p*8.3+1.7)*.0625; }

void main(){
  vec2 d=vUv-.5; float r=dot(d,d);
  vec2 ca=d*r*.0035/uPR;                          // a breath of fringing, the same in device pixels at any density
  vec3 c=vec3(texture2D(tDiffuse,vUv-ca).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv+ca).b);
  c=neutral(max(c*uExposure,0.));
  c*=1.-smoothstep(.14,.66,r)*.36;
  // (the scan is 3-D now: the shrine's post and every card layer draw it)
  c=srgb(clamp(c,0.,1.));
  vec2 gp=floor(gl_FragCoord.xy/1.5)+floor(uTime*24.)*vec2(17.,31.);
  float grain=h(gp)+h(gp+vec2(3.1,7.7))-1.;                        // triangular, like film
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c+=grain*.034*(.30+.70*smoothstep(0.,.30,lum)*(1.-smoothstep(.65,1.,lum)));
  gl_FragColor=vec4(c,1.);
}`},jh=new pi,Mh=new si(20,1,1,120);Mh.position.set(0,0,Gm);var Nh=new ha;jh.add(Nh);var Ph={uTime:{value:0},uFire:{value:1},uGlare:{value:1},uFoil:{value:.68},uHover:{value:0},uLightDir:{value:new V(.3,.4,1).normalize()},uRootRot:{value:new z},uScanC:{value:new B(0,0,0,1)},uScanQ:{value:new B(1,0,0,0)},uCardO:{value:new V}},Fh={stencilWrite:!0,stencilRef:1,stencilFunc:514,stencilFail:He,stencilZFail:He,stencilZPass:He};function Ih(e,t={},n={},r=ah){return new ni({uniforms:{...Ph,...t},vertexShader:r,fragmentShader:rh+ih+e,...n})}function Lh(e,t,n,r,i,a=1){let o=new G(new Bo(e,t,a,a),n);return o.position.z=r,o.renderOrder=i,o.frustumCulled=!1,Nh.add(o),o}var Rh={rt:new Ht(512,768,{type:_,depthBuffer:!1}),scene:new pi,cam:new Is(-1,1,1,-1,0,1),mat:null,init(){if(this.mat)return;this.mat=Ih(lh,{},{depthTest:!1,depthWrite:!1},Oh);let e=new G(new Bo(2,2),this.mat);e.frustumCulled=!1,this.scene.add(e)},draw(){this.init();let e=zh.getRenderTarget();zh.setRenderTarget(this.rt),zh.render(this.scene,this.cam),zh.setRenderTarget(e)}},zh,Bh,Vh,Hh,Uh,$={rot:new R(0,Math.PI+1.1),vel:new R,target:new R,face:0,hover:0,drag:!1,inertia:!1,last:{x:0,y:0,t:0},ptr:{x:0,y:0,t:-1e9,inside:!1},zoom:1,time:0,introT:0,frozen:!1,scanT:-1,raw:{x:-1,y:-1},sculpt:null,hs:{t:-1,over:!1,lens:0},lastInput:0,spin:-1},Wh=()=>{$.lastInput=$.time};async function Gh(e,t,n){let r=new Bt(await e.loadAsync(t));return r.flipY=!1,r.colorSpace=n?Re:``,r.anisotropy=zh.capabilities.getMaxAnisotropy(),r.needsUpdate=!0,r}async function Kh(e,t,n){let r=await new Promise((t,n)=>{let r=new __threeuiStorageImage;r.onload=()=>t(r),r.onerror=n,r.src=e}),i=document.createElement(`canvas`);i.width=r.width,i.height=r.height;let a=i.getContext(`2d`,{willReadFrequently:!0});return a.drawImage(r,0,0),a.getImageData(Math.round(t*r.width),Math.round(n*r.height),1,1).data[3]/255}var qh=e=>new Promise(t=>setTimeout(t,e)),Jh={p:0,from:0,to:1,l0:0,loaded:0,total:0};function Yh(e,t){e=Math.min(Math.max(e,Jh.p),1),Jh.p=e;let n=Vm(`ld-fill`),r=Vm(`ld-pct`),i=Vm(`ld-stage`),a=Vm(`loading`);n&&(n.style.transform=`scaleX(${e.toFixed(4)})`),a?.style.setProperty(`--p`,e.toFixed(4)),r&&(r.textContent=Math.round(e*100)+`%`),t&&i&&(i.textContent=t),a?.setAttribute(`aria-valuenow`,Math.round(e*100))}function Xh(e,t,n){Object.assign(Jh,{from:t,to:n,l0:Jh.loaded}),Yh(t,e)}Jh.creep=setInterval(()=>{let e=Jh.from+(Jh.to-Jh.from)*.9;Jh.p<e&&Yh(Jh.p+(e-Jh.p)*.05)},160),gs.onProgress=(e,t,n)=>{Jh.loaded=t,Jh.total=n;let r=(t-Jh.l0)/Math.max(1,n-Jh.l0);Yh(Jh.from+(Jh.to-Jh.from)*r)};async function Zh(){if(!dg||document.hidden)return;let e=zh.getContext(),t=new Uint8Array(4),n=[],r=dg.scan,i=r.on;r.on=!0,r.t=1.2,r.hide=1,_g(),e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t);for(let r=0;r<6;r++){await new Promise(e=>setTimeout(e,24));let r=performance.now();for(let e=0;e<3;e++)_g();e.readPixels(0,0,1,1,e.RGBA,e.UNSIGNED_BYTE,t),n.push((performance.now()-r)/3)}r.on=i,n.sort((e,t)=>e-t);let a=(n[2]+n[3])/2e3;a>.013&&(fg.deep=a>.024,fg.k=Math.max(fg.deep?.6:.8,Math.sqrt(Math.max(.3,.012/a))),a>.02&&(fg.c=.9),vg()),window.__holo&&(window.__holo.calib={ms:+(a*1e3).toFixed(1),k:+fg.k.toFixed(2),c:fg.c})}async function Qh(e,t,n=[],r=[]){let i=[];e.traverse(e=>{i.push([e,e.visible]),e.visible=!0});let a=new pi,o=new Bo(1,1),s=[...r];for(let e of n)for(let t of Object.keys(e)){let n=e[t];n?.isMaterial?s.push(n):Array.isArray(n)&&n.forEach(e=>e?.isMaterial&&s.push(e))}for(let e of s){let t=new G(o,e);t.frustumCulled=!1,a.add(t)}try{await Promise.race([Promise.all([zh.compileAsync(e,t),zh.compileAsync(a,t)]),qh(2e4)])}catch(e){console.warn(`async compile unavailable`,e)}i.forEach(([e,t])=>{e.visible=t});let c=new Set,l=e=>{e?.isTexture&&!c.has(e)&&e.image&&(c.add(e),zh.initTexture(e))};e.traverse(e=>{for(let t of[].concat(e.material||[])){for(let e of Object.values(t))l(e);if(t.uniforms)for(let e of Object.values(t.uniforms))l(e?.value)}}),l(e.environment)}async function $h(){zh=new fd({antialias:!1,stencil:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!0}),zh.setPixelRatio(mg()),zh.outputColorSpace=ze,zh.toneMapping=0,Vm(`scene`).append(zh.domElement),Xh(`Charging up`,.02,.3);let e=new Vs().setOptions({imageOrientation:`from-image`,premultiplyAlpha:`none`,colorSpaceConversion:`none`}),t=e=>window.__CARD_ASSETS&&window.__CARD_ASSETS[`assets/`+e]||`/ability-card/assets/`+e,[n,i,a,o,s,c,l,u,d,f,p,m,h]=await Promise.all([Gh(e,t(`background.webp`),!0),Gh(e,t(`subject.webp`),!0),Gh(e,t(`lineart.webp`),!1),Gh(e,t(`frame.webp`),!0),Gh(e,t(`frame_aux.webp`),!1),Gh(e,t(`fx.webp`),!1),Gh(e,t(`type.webp`),!1),Gh(e,t(`back_clean.webp`),!0),Gh(e,t(`back_clean_aux.webp`),!1),Gh(e,t(`rays.webp`),!1),Gh(e,t(`rose.webp`),!0),Gh(e,t(`rose_aux.webp`),!1),Gh(e,t(`lineart_df.webp`),!1)]);for(let e of[n,c])e.wrapS=e.wrapT=r,e.needsUpdate=!0;try{await document.fonts.ready}catch{}let g=await Kh(t(`fx.webp`),Ym[0],Ym[1]),v={defines:{GLB_UV:``}};tg(Ih(vh,{tFrame:{value:o},tAux:{value:s},tFx:{value:c}},{...v,transparent:!0,depthWrite:!0}),Ih(wh+Th,{tBack:{value:u},tBackAux:{value:d}},v),Ih(Ch,{uDark:{value:.12}},{},Sh)),ng=ig(p,m),Lh(Um,Wm,Ih(oh,{tFrame:{value:o}},{colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:519,stencilZPass:Ue}),Qm.mask,-50);let y=-.3,b=1.3,x=-.25,S=1.25,[C,w]=eh($m([y,x])),[T,E]=eh($m([b,S])),D=new V(Zm.ax,Zm.ay,Zm.s),ee=Ih(ch,{tBg:{value:n},tFx:{value:c},tSubject:{value:i},uSubRect:{value:D},uBgC:{value:new R(...Jm.C)},uBgO:{value:new R(...Jm.O)},uBgK:{value:Jm.K},uGround:{value:.5166},uFireBg:{value:new R(...Ym)},uKilnBg:{value:new R(...Xm)},uZNear:{value:Qm.bgNear},uZFar:{value:Qm.bgFar},uCamD:{value:Gm},uBgMap:{value:new B(y,x,b-y,S-x)}},{...Fh},sh),O=Lh(T-C,w-E,ee,0,-40,1);O.geometry=new Bo(T-C,w-E,180,260),O.position.set((C+T)/2,(w+E)/2,0),Lh(Um*1.25*th(Qm.fogFar),Wm*1.1*th(Qm.fogFar),Ih(uh,{uNear:{value:0},uFireCard:{value:new R(...nh)},tFogF:{value:Rh.rt.texture}},{...Fh,transparent:!0,depthWrite:!1}),Qm.fogFar,2);let k=vt.lerp(Qm.bgNear,Qm.bgFar,g)+.02,[A,te]=eh(nh),j={w:.95,h:1.05,base:te-.12},M=Lh(j.w*th(k),j.h*th(k),Ih(fh,{},{...Fh,transparent:!0,depthWrite:!1,blending:2}),k,3);M.position.set((A-.1)*th(k),(j.base+j.h/2)*th(k),k);let N={w:1.9,h:3.4,base:j.base+.55},ne=Lh(N.w*th(k-.06),N.h*th(k-.06),Ih(ph,{},{...Fh,transparent:!0,depthWrite:!1}),k-.06,2.5);M.visible=!1,ne.position.set((A+.12)*th(k-.06),(N.base+N.h/2)*th(k-.06),k-.06),ne.visible=!1,new V(A*th(k),j.base*th(k)+.06,k),Lh(Um*1.2*th(Qm.fogNear),Wm*th(Qm.fogNear),Ih(uh,{uNear:{value:1},uFireCard:{value:new R(...nh)},tFogF:{value:Rh.rt.texture}},{...Fh,transparent:!0,depthWrite:!1}),Qm.fogNear,5),Lh(Um*th(-.14),Wm*th(-.14),Ih(gh,{tRays:{value:f},tFrame:{value:o},uLight:{value:new R(.3,.185)}},{...Fh,transparent:!0,depthWrite:!1,blending:2}),-.14,5.5),Lh(Um*th(Qm.rim),Wm*th(Qm.rim),Ih(dh,{tAux:{value:s}},{...Fh,transparent:!0,depthWrite:!1}),Qm.rim,6),Lh(Um,Wm,Ih(_h,{tFrame:{value:o}},{...Fh,transparent:!0,depthWrite:!1,blending:2}),Qm.laminate,8),Lh(Um,Wm,Ih(yh,{tSubject:{value:i},tFrame:{value:o},uSubRect:{value:D}},{transparent:!0,depthWrite:!1}),Qm.shadow,22);let re=(.5-(Zm.ay+Zm.helmV*Zm.s))*Wm,ie=(.5-(Zm.ay+Zm.feetV*Zm.s))*Wm,ae=(Zm.zHelm-Zm.zFeet)/(re-ie),oe=(.5-(Zm.ay+Zm.s/2))*Wm,se=Zm.zFeet+ae*(oe-ie),ce=new R((nh[0]-Zm.ax)/Zm.s,(nh[1]-Zm.ay)/Zm.s),le=Lh(Zm.s*Um*th(se),Zm.s*Wm*th(se),Ih(bh,{tSubject:{value:i},tLine:{value:a},tLineDF:{value:h},tFx:{value:c},uFireSub:{value:ce},uTexel:{value:new R(1/1536,1/2145)},uSubRect:{value:D}},{transparent:!0,depthWrite:!0}),se,24);le.position.y=oe*th(se),le.rotation.x=Math.atan(ae),Lh(Um,Wm,Ih(xh,{tType:{value:l},uTexel:{value:new R(1/2048,1/2860)}},{transparent:!0,depthWrite:!1}),Qm.type,26),og(),ug(130,{mode:1,life:[9,18],size:1.7,streak:1.1,gain:2.6,order:40},jh),ug(70,{mode:2,life:[14,26],size:2.3,streak:0,gain:.9,order:40},jh),Uh=new G(new Bo(2,2),new ni({uniforms:{...Ph,uRes:{value:new R(1,1)},uCardPx:{value:new R},uCardH:{value:1},tShrine:{value:null},uShrineOn:{value:0}},vertexShader:Oh,fragmentShader:rh+kh,depthTest:!1,depthWrite:!1})),Uh.frustumCulled=!1,Uh.renderOrder=-100,jh.add(Uh);let ue=new Ht(4,4,{type:_,depthBuffer:!0,stencilBuffer:!0});Bh=new wf(zh,ue),Bh.addPass(new Tf(jh,Mh)),Vh=new Df(new R(512,512),.42,.38,1.15),Bh.addPass(Vh),Hh=new xf(Ah),Bh.addPass(Hh),yg(),addEventListener(`resize`,vg),vg(),window.__holo={ready:!1,renderer:zh,composer:Bh,root:Nh,uniforms:Ph,state:$,camera:Mh,back:()=>ng,finish:()=>Hh,pose:Wg,resume:()=>{$.frozen=!1},shot:()=>(_g(),zh.domElement.toDataURL(`image/png`)),scan(e){Hh.uniforms.uIntro.value=e},restart(){$.frozen=!0,$.introT=0,$.scanT=-1,$.time=0,$.face=0,$.spin=-1,$.rot.set(0,Math.PI+1.1),$.vel.set(0,0),$.hover=0,$.ptr.inside=!1,Wh()},advance(e,t=null){t?($.ptr={x:t[0],y:t[1],t:$.time,inside:!0},Wh()):$.ptr.inside=!1,Pg(e,$.time+e),_g()}};let de=performance.now();Xh(`Printing the card`,.3,.38),Rh.init(),await Qh(jh,Mh,[Vh,Hh],[Rh.mat]),await Promise.race([gg(),qh(4e4)]),Xh(`Ready`,.95,1),await Zh(),window.__holo.boot=Math.round(performance.now()-de),window.__holo.__relayout=vg,Hm||document.hidden?($.rot.set(.02,0),$.introT=99,$.scanT=99):(Pg(0,0),_g()),clearInterval(Jh.creep),Yh(1,`Ready`),document.hidden||await qh(320),Vm(`loading`).classList.add(`gone`),document.body.classList.add(`ready`),window.__holo.ready=!0,kg=0,Ag=2,zh.setAnimationLoop(Ug),document.hidden&&(Pg(0,1.4),_g());let fe=performance.now();setInterval(()=>{let e=performance.now(),t=Math.min((e-fe)/1e3,1.5);if(fe=e,!(e-Og<700||$.frozen)){for(let e=0,n=Math.max(1,Math.round(t*30));e<n;e++)Pg(1/30,$.time+1/30);_g()}},250)}var eg={t:.16,rim:.045,corner:.26};function tg(e,t,n){let r=Um,i=Wm,a=eg.corner,o=[];for(let[e,t,n]of[[r/2-a,i/2-a,0],[-r/2+a,i/2-a,90],[-r/2+a,-i/2+a,180],[r/2-a,-i/2+a,270]])for(let r=0;r<=14;r++){let i=vt.degToRad(n+r*90/14);o.push([e+a*Math.cos(i),t+a*Math.sin(i),Math.cos(i),Math.sin(i)])}let s=new $a(o.map(([e,t])=>new R(e,t))),c=(e,t)=>{let n=new Vo(s),a=n.attributes.position,o=n.attributes.uv;for(let t=0;t<a.count;t++)o.setXY(t,a.getX(t)/r+.5,.5-a.getY(t)/i),a.setZ(t,e);if(t){let e=n.index.array;for(let t=0;t<e.length;t+=3)[e[t+1],e[t+2]]=[e[t+2],e[t+1]]}return n.computeVertexNormals(),n},l=eg.t,u=eg.rim,d=[];for(let e=0;e<=8;e++){let t=e/8*Math.PI/2;d.push([u*Math.sin(t),-u+u*Math.cos(t),Math.sin(t),Math.cos(t)])}for(let e=1;e<=8;e++){let t=e/8*Math.PI/2;d.push([u*Math.cos(t),-l+u-u*Math.sin(t),Math.cos(t),-Math.sin(t)])}let f=[],p=[],m=[],h=o.length,g=d.length;for(let[e,t,n,r]of o)for(let[i,a,o,s]of d)f.push(e+n*i,t+r*i,a),p.push(n*o,r*o,s);for(let e=0;e<h;e++)for(let t=0;t<g-1;t++){let n=e*g+t,r=(e+1)%h*g+t;m.push(n,n+1,r,r,n+1,r+1)}let _=new Pr;_.setAttribute(`position`,new W(f,3)),_.setAttribute(`normal`,new W(p,3)),_.setIndex(m);let v=(e,t,n)=>{let r=new G(e,t);return r.renderOrder=n,r.frustumCulled=!1,Nh.add(r),r};return{front:v(c(0,!1),e,20),back:v(c(-l,!0),t,0),edge:v(_,n,0)}}var ng=null,rg={x:.0010000000000000009*Um,y:0*Wm};function ig(e,t){let n=new ha;Nh.add(n);let r=Gm-eg.t;return{G:n,rose:((e,t,i,a)=>{let o=new ni({uniforms:{...Ph,uCardWH:{value:new R(Um,Wm)},...t},vertexShader:Eh,fragmentShader:rh+ih+wh+e,side:1,transparent:!0,depthWrite:!1}),s=(r-i)/r,c=new G(new Bo(Um,Wm),o);return c.scale.setScalar(s),c.position.set(rg.x*(1-s),rg.y*(1-s),-eg.t-i),c.renderOrder=a,c.frustumCulled=!1,n.add(c),o})(Dh,{tRose:{value:e},tRoseAux:{value:t},uPetalAng:{value:0},uBeadAng:{value:0}},.03,30)}}function ag(e){if(!ng)return;let t=new V(0,0,1).applyMatrix3(Ph.uRootRot.value),n=Mh.position.clone().sub(Nh.position).normalize();ng.G.visible=t.dot(n)<.08}function og(e=900){let t=3,n=()=>(t=t*16807%2147483647)/2147483647,r=[],i=[];for(let t=0;t<e;t++){let e=n()<.35,[t,a]=eh([e?qm.u0+n()*(qm.u1-qm.u0):n(),e?qm.v0+n()*(qm.v1-qm.v0):n()]);r.push(t,a,e?-.3-n()*.6:.03),i.push(n(),n())}let a=new Pr;a.setAttribute(`position`,new W(r,3)),a.setAttribute(`aSeed`,new W(i,2));let o=new pa(a,new ni({uniforms:{...Ph,uPx:cg},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexShader:`attribute vec2 aSeed; uniform vec4 uScanC, uScanQ; uniform vec3 uCardO; uniform float uPx, uTime; uniform mat3 uRootRot; varying float vAge, vA;
      void main(){
        vec3 w = (modelMatrix * vec4(position, 1.)).xyz;
        vec3 Nc = normalize(uRootRot * vec3(0., 0., 1.)), wf = w - Nc * dot(w - uCardO, Nc);
        float D = length(wf - uScanC.xyz), life = mix(.6, 1.6, aSeed.x);
        float age = uScanQ.y - pow(D / uScanC.w, 1. / uScanQ.x) - aSeed.y * .2;
        vAge = age / life; vA = uScanQ.w * step(0., age) * step(age, life) * step(.45, fract(aSeed.x * 5.3 + aSeed.y * 2.1));
        vec3 N = normalize(uRootRot * vec3(0., 0., 1.));
        vec3 p = w + N * (.05 + .5 * age * (.5 + aSeed.y)) + vec3(0., 1.2 * age + .9 * age * age, 0.);
        p.x += sin(age * 5. + aSeed.x * 40.) * .12 * age;
        vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = vA > 0. ? uPx * mix(3., 1.4, vAge) * (.7 + .6 * aSeed.y) : 0.; }`,fragmentShader:`varying float vAge, vA;
      vec3 fire(float k){ return mix(mix(vec3(.3,.025,.004),vec3(1.,.3,.035),smoothstep(0.,.45,k)),vec3(1.,.86,.56),smoothstep(.55,1.,k)); }
      void main(){ if (vA <= 0.) discard; vec2 d = gl_PointCoord - .5; float a = exp(-dot(d, d) * 16.);
        gl_FragColor = vec4(fire(.78 - .6 * vAge) * a * (1. - vAge) * 3.2, 1.); }`}));o.frustumCulled=!1,o.renderOrder=27,Nh.add(o)}var sg={value:new R(1,1)},cg={value:1},lg=(e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296})(24301);function ug(e,t,n,r={}){let i=new Bo(1,1),a=new Bs;a.index=i.index,a.setAttribute(`position`,i.getAttribute(`position`));let o=new Float32Array(e*4),s=new Float32Array(e*4);for(let e=0;e<o.length;e++)o[e]=lg(),s[e]=lg();a.setAttribute(`aSeed`,new Mi(o,4)),a.setAttribute(`aSeed2`,new Mi(s,4)),a.instanceCount=e;let c=new G(a,new ni({uniforms:{...Ph,uRes:sg,uPx:cg,uCamD:{value:Gm},uMode:{value:t.mode},uLifeA:{value:t.life[0]},uLifeB:{value:t.life[1]},uSize:{value:t.size},uStreak:{value:t.streak},uGain:{value:t.gain},uOrigin:{value:t.origin||new V},uHideRoom:{value:t.mode===1||t.mode===2?0:1}},vertexShader:rh+mh,fragmentShader:rh+ih+hh,transparent:!0,depthWrite:!1,blending:2,...r}));return c.frustumCulled=!1,c.renderOrder=t.order,n.add(c),c}var dg=null,fg={k:1,c:1,calm:0,every:1,n:0,acc:0,miss:0,frame:0,force:!0,hold:40,deep:!1,stuck:0,trial:null},pg=16e6,mg=()=>Math.max(1,Math.min(devicePixelRatio||1,3,Math.max(1.5,Math.sqrt(pg/(innerWidth*innerHeight))))*fg.c),hg=e=>Math.min(1,Math.sqrt(pg/(innerWidth*innerHeight*e*e)))*fg.k;async function gg(){Xh(`Charging up`,.38,.95)}function _g(e=!0){fg.frame++,Rh.draw(),Bh.render()}function vg(){zh.getPixelRatio()!==mg()&&zh.setPixelRatio(mg());let e=innerWidth,t=innerHeight,n=zh.getPixelRatio();zh.setSize(e,t),Bh.setPixelRatio(n),Bh.setSize(e,t);let r=e/t,i=Km;$.cardCx=.5,$.cardCy=.5,$.sculpt=null,Hh.uniforms.uAspect.value=r,Hh.uniforms.uPR.value=n,Hh.uniforms.uTexel.value.set(1/(e*n),1/(t*n));let a=Math.max(Wm/i,Um/(.84*r))/$.zoom;Mh.fov=vt.radToDeg(2*Math.atan(a/2/Gm)),Mh.aspect=r,Mh.clearViewOffset(),dg?.frame(`behind`,0),Mh.updateProjectionMatrix(),cg.value=n*Math.max(t,600)/900,sg.value.set(e*n,t*n),Vh.radius=vt.clamp(.38*Math.min(e,t)/900,.16,.38);let o=Uh.material.uniforms;o.uRes.value.set(e*n,t*n),o.uCardPx.value.set(e*n*.5,t*n*.5),o.uCardH.value=t*n*Wm/a,dg?.resize(e*n*hg(n),t*n*hg(n)),fg.force=!0}function yg(){let e=zh.domElement,t=e=>({x:vt.clamp((e.clientX/innerWidth-($.cardCx??.5))/.45,-1.3,1.3),y:vt.clamp(-(e.clientY/innerHeight-($.cardCy??.5))/.5,-1.3,1.3)});addEventListener(`pointermove`,e=>{let n=t(e);if($.drag){let t=e.clientX-$.last.x,n=e.clientY-$.last.y,r=performance.now(),i=Math.max((r-$.last.t)/1e3,1/120);$.rot.y+=t*.0085,$.rot.x=vt.clamp($.rot.x+n*.0065,-.95,.95),$.vel.x=vt.clamp($.vel.x*.55+n*.0065/i*.45,-3,3),$.vel.y=vt.clamp($.vel.y*.55+t*.0085/i*.45,-7.5,7.5),$.last={x:e.clientX,y:e.clientY,t:r},wg()}$.ptr={x:n.x,y:n.y,t:$.time,inside:!0},$.raw={x:e.clientX/innerWidth,y:1-e.clientY/innerHeight},$.spin>=0&&($.face=bg($.rot.y),$.spin=-1),Wh()}),addEventListener(`pointerleave`,()=>{$.ptr.inside=!1,$.raw.x=-1}),document.addEventListener(`mouseleave`,()=>{$.ptr.inside=!1,$.raw.x=-1}),e.addEventListener(`pointerdown`,t=>{t.button===0&&($.drag=!0,$.inertia=!1,$.spin=-1,Wh(),$.last={x:t.clientX,y:t.clientY,t:performance.now()},$.vel.set(0,0),e.setPointerCapture(t.pointerId),document.body.classList.add(`dragging`))});let n=()=>{$.drag&&($.drag=!1,$.inertia=!0,performance.now()-$.last.t>90&&$.vel.set(0,0),document.body.classList.remove(`dragging`),Wh())};e.addEventListener(`pointerup`,n),e.addEventListener(`pointercancel`,n),e.addEventListener(`lostpointercapture`,n),e.addEventListener(`dblclick`,Cg),e.addEventListener(`wheel`,e=>{e.preventDefault(),$.zoom=vt.clamp($.zoom*Math.exp(-e.deltaY*.0012),.8,1.35),vg(),Wh()},{passive:!1}),addEventListener(`keydown`,e=>{let t=e.key.toLowerCase();if(Wh(),t===`f`){Cg();return}if(t===`r`){$.face=xg($.rot.y),$.inertia=!1,$.zoom=1,vg(),wg();return}if(t===`arrowleft`)$.vel.y-=2.2;else if(t===`arrowright`)$.vel.y+=2.2;else if(t===`arrowup`)$.vel.x-=1.6;else if(t===`arrowdown`)$.vel.x+=1.6;else return;$.inertia=!0,wg()})}function bg(e){return Math.round(e/Math.PI)*Math.PI}function xg(e){return Math.round(e/(2*Math.PI))*2*Math.PI}var Sg=e=>Math.abs(Math.round(e/Math.PI))%2==0;function Cg(){$.face=bg($.rot.y)+Math.PI,$.inertia=!1,$.spin=-1,Wh(),wg()}function wg(){Vm(`hint`)?.classList.add(`gone`)}var Tg=(()=>{let e=Array.from({length:256},()=>Math.random()),t=t=>{let n=Math.floor(t),r=t-n,i=r*r*(3-2*r);return e[n&255]*(1-i)+e[n+1&255]*i};return e=>.82+.2*t(e*2.3)+.12*t(e*7.9+11)+.06*t(e*17.3+5)})(),Eg=e=>1-(1-Math.min(Math.max(e,0),1))**3,Dg=e=>(e=Math.min(Math.max(e,0),1),e<.5?4*e*e*e:1-(-2*e+2)**3/2),Og=0,kg=0,Ag=0,jg=0,Mg=0,Ng=1e3/60;function Pg(e,t){$.time=t;let n=t,r=$.time-$.ptr.t,i=$.ptr.inside&&r<2.6&&!$.drag;$.hover+=(+!!i-$.hover)*(1-Math.exp(-e*(i?5:1.4)));let a=+!Hm,o=new R(.1*Math.sin(n*.53+.6)*a,.36*Math.sin(n*.37)*a),s=new R(-$.ptr.y*.36,$.ptr.x*.52),c=$.time-$.lastInput,l=$.drag||$.inertia;!l&&!Hm&&c>6&&!Sg($.face)&&$.spin<0&&($.face+=Math.PI),!l&&!Hm&&c>15&&Sg($.face)&&$.spin<0&&$.introT>3&&($.spin=0);let u=0;$.spin>=0&&($.spin+=e/6,u=Dg($.spin)*Math.PI*2,$.spin>=1&&($.face+=Math.PI*2,u=0,$.spin=-1,Wh()));let d=$.face+u,f=vt.lerp(o.x,s.x,$.hover),p=d+vt.lerp(o.y,s.y,$.hover);if(!$.drag)if($.inertia)$.rot.x+=$.vel.x*e,$.rot.y+=$.vel.y*e,$.rot.x=vt.clamp($.rot.x,-.95,.95),$.vel.multiplyScalar(Math.exp(-e*2.6)),$.vel.length()<.9&&($.inertia=!1,$.face=bg($.rot.y));else{let t=$.introT<2.2?16:34,n=2*Math.sqrt(t)*.72,r=t*(f-$.rot.x)-n*$.vel.x,i=t*(p-$.rot.y)-n*$.vel.y;$.vel.x+=r*e,$.vel.y+=i*e,$.rot.x+=$.vel.x*e,$.rot.y+=$.vel.y*e}$.introT+=e;let m=Eg($.introT/1.9);Nh.position.y=vt.lerp(-3.2,0,m)+(Hm?0:Math.sin(n*.8)*.07),Nh.scale.setScalar(vt.lerp(.86,1,m)),Nh.rotation.set($.rot.x,$.rot.y,Hm?0:Math.sin(n*.31)*.012),Nh.updateMatrixWorld(!0),Ph.uRootRot.value.setFromMatrix4(Nh.matrixWorld),Ph.uCardO.value.setFromMatrixPosition(Nh.matrixWorld);let h=new V(Math.sin(n*.29)*.75,.42+.3*Math.sin(n*.21+1.2),1),g=new V($.ptr.x*1.15,.48+$.ptr.y*.85,.9);Ph.uLightDir.value.copy(h.lerp(g,$.hover)).normalize(),Ph.uTime.value=n,Ph.uFire.value=Hm?1:Tg(n),Ph.uGlare.value=1,Ph.uHover.value=$.hover,Hh.uniforms.uTime.value=n,ag(n),Hg(e)}var Fg={v:2.2,t1:1.9,K2:10,e2:2.2,len:4.4},Ig={v:2.4,t1:1e3,K2:1,e2:1,len:2.6},Lg={K:1,e:1},Rg=new V,zg=new V;function Bg(e){Rg.set(-.7,-.6,0);let t=new V(Rg.x,Rg.y,.5).unproject(Mh).sub(Mh.position).normalize();return e.copy(Mh.position).addScaledVector(t,(-7-Mh.position.z)/t.z)}function Vg(e,t){let n=Bg(zg),r=1e9,i=0,a=new H().makeRotationY(xg($.face));for(let e=0;e<=6;e++)for(let t=0;t<=6;t++){Rg.set((e/6-.5)*Um,(t/6-.5)*Wm,0).applyMatrix4(a);let o=Rg.distanceTo(n);r=Math.min(r,o),i=Math.max(i,o)}let o=Math.max(r-.6,.5),s=i+.8;Lg.e=Math.log(s/o)/Math.log(t/e),Lg.K=o/e**+Lg.e,Ph.uScanC.value.set(n.x,n.y,n.z,Lg.K)}function Hg(e){let t=Hh.uniforms,n=dg?.scan,r=!!window.__holo?.__noScan;$.scanT<0&&$.introT>.05&&($.scanT=0,Vg(1.35,2.3)),$.scanT>=0&&$.scanT<99&&($.scanT+=e);let i=$.scanT,a=!r&&i<Fg.len;t.uIntro.value=r?1:i<0?0:Math.min(i/Fg.len,1),Ph.uScanQ.value.set(Lg.e,Math.max(i,0),1,+!!a),dg?.setGrow?.(r?1:vt.clamp((i-1.5)/2.6,0,1)),dg?.setLoop?.(Hm?0:vt.clamp((i-4.2)/2,0,1),$.time);let o=$.sculpt,s=$.raw,c=$.hs,l=!!o&&t.uIntro.value>=1&&!$.drag&&s.x>=o[0]&&s.x<=o[1]&&s.y>.06&&s.y<.96;l&&!c.over&&(c.t<0||c.t>1.6)&&!Hm&&(c.t=0),c.over=l,c.t>=0&&(c.t+=e,c.t>Ig.len&&(c.t=-1)),c.lens+=(+!!l-c.lens)*(1-Math.exp(-e*(l?6:3))),n&&(a?(Object.assign(n,{on:!0,t:Math.max(i,0),v:Fg.v,t1:Fg.t1,K2:Fg.K2,e2:Fg.e2,hide:1,cool:1.5}),n.o.copy(dg.scanFrom)):c.t>=0&&c.o?(Object.assign(n,{on:!0,t:c.t,v:Ig.v,t1:Ig.t1,K2:Ig.K2,e2:Ig.e2,hide:0,cool:2.6}),n.o.copy(c.o)):n.on=!1,n.lens=c.lens>.002?c.lens:0,n.lensUV.set(s.x,s.y),n.on||(n.t=$.time))}function Ug(e){Og=performance.now();let t=e-(Mg||e);if(Mg=e,t>0&&t<40&&(Ng+=(t-Ng)*.1),kg&&e-kg<1e3/60-Math.min(Ng,1e3/60)/2)return;let n=Math.min((e-kg)/1e3,1/20)||0;Ag>0&&(Ag--,n=0),kg=e,!$.frozen&&(Pg(n,$.time+n),_g(!1),jg&&(Og-jg)/1e3,jg=Og)}function Wg(e,t,n=1.5,r=null,i=0){$.frozen=!0,$.introT=99,$.hover=i,$.scanT=99,$.rot.set(e,t),$.vel.set(0,0),$.inertia=!1,$.drag=!1,$.face=bg(t),Pg(0,n),Nh.position.y=0,Nh.scale.setScalar(1),Nh.rotation.set(e,t,0),Nh.updateMatrixWorld(!0),Ph.uRootRot.value.setFromMatrix4(Nh.matrixWorld),r&&Ph.uLightDir.value.set(...r).normalize(),ag(n),_g()}$h().catch(e=>{console.error(e);let t=Vm(`loading`),n=Vm(`ld-stage`);n?(n.textContent=`The card could not be loaded`,n.title=e.message):t&&(t.textContent=`The card could not be loaded — `+e.message),t?.classList.remove(`gone`),t?.setAttribute(`role`,`alert`),window.__holo={ready:!1,error:e.message}});