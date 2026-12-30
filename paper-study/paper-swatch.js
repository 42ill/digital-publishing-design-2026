(()=>{const __paperURL=(document.currentScript&&document.currentScript.src)||([...document.scripts].find(s=>/paper-swatch[^/]*\.js/.test(s.src))||{}).src||document.baseURI;
(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Oc=0,Qa=1,Dc=2;var os=1,Hc=2,Bi=3,Yn=0,Bt=1,Xt=2,dn=0,Ri=1,$a=2,eo=3,to=4,cs=5;var bn=100,Ec=101,Ic=102,Bc=103,Rc=104,Cc=200,ri=201,zc=202,kc=203,ls=204,hs=205,_c=206,jc=207,Uc=208,Gc=209,Nc=210,Vc=211,Lc=212,Fc=213,Yc=214,Zs=0,Qs=1,$s=2,wi=3,er=4,tr=5,nr=6,ir=7,no=0,qc=1,Wc=2,pn=0,io=1,so=2,ro=3,ao=4,oo=5,co=6,lo=7;var ho=300,ai=301,Ci=302,Hr=303,Er=304,sr=1e3,ln=1001,rr=1002,at=1003,Jc=1004;var us=1005;var ft=1006,Ir=1007;var Zt=1008;var Nt=1009,uo=1010,fo=1011,zi=1012,Br=1013,rn=1014,an=1015,Vt=1016,Rr=1017,Cr=1018,oi=1020,po=35902,mo=35899,go=1021,Ao=1022,Lt=1023,wn=1026,On=1027,xo=1028,zr=1029,qn=1030,kr=1031;var _r=1033,fs=33776,ds=33777,ps=33778,ms=33779,jr=35840,Ur=35841,Gr=35842,Nr=35843,Vr=36196,Lr=37492,Fr=37496,Yr=37488,qr=37489,gs=37490,Wr=37491,Jr=37808,Kr=37809,Xr=37810,Zr=37811,Qr=37812,$r=37813,ea=37814,ta=37815,na=37816,ia=37817,sa=37818,ra=37819,aa=37820,oa=37821,ca=36492,la=36494,ha=36495,ua=36283,fa=36284,As=36285,da=36286;var Yi=2300,ar=2301,Ks=2302,Ya=2303,qa=2400,Wa=2401,Ja=2402;var Kc=3200;var yo=0,Xc=1,Dn="",It="srgb",ti="srgb-linear",qi="linear",We="srgb";var Xs=7680;var Zc=519,Qc=512,$c=513,el=514,Mo=515,tl=516,nl=517,vo=518,Po=519,il=35044;var xs="300 es",Kt=2e3,Wi=2001;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ji(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sl(){let i=Ji("canvas");return i.style.display="block",i}var sc={},Ti=null;function So(...i){let e="THREE."+i.shift();Ti?Ti("log",e,...i):console.log(e,...i)}function rl(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){i=rl(i);let e="THREE."+i.shift();if(Ti)Ti("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=rl(i);let e="THREE."+i.shift();if(Ti)Ti("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fi(...i){let e=i.join(" ");e in sc||(sc[e]=!0,De(...i))}function al(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ol={[Zs]:Zs,[$s]:nr,[er]:er,[wi]:tr,[Qs]:Qs,[nr]:$s,[ir]:ir,[tr]:wi},hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,or=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function Fe(i,e,t){return Math.max(e,Math.min(t,i))}function ih(i,e){return(i%e+e)%e}function Ta(i,e,t){return(1-t)*i+t*e}function cl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sh(i,e){if(e.constructor===Float32Array)return i;let t=wo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rh(i,e){if(e.constructor===Float32Array)return i;let t=wo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],A=r[a+2],v=r[a+3];if(f!==v||c!==u||l!==m||h!==A){let p=c*u+l*m+h*A+f*v;p<0&&(u=-u,m=-m,A=-A,v=-v,p=-p);let d=1-o;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);d=Math.sin(d*M)/b,o=Math.sin(o*M)/b,c=c*d+u*o,l=l*d+m*o,h=h*d+A*o,f=f*d+v*o}else{c=c*d+u*o,l=l*d+m*o,h=h*d+A*o,f=f*d+v*o;let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],A=r[a+3];return e[t]=o*A+h*f+c*m-l*u,e[t+1]=c*A+h*u+l*f-o*m,e[t+2]=l*A+h*m+o*u-c*f,e[t+3]=h*A-o*f-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),m=c(s/2),A=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*A,this._y=l*m*f-u*h*A,this._z=l*h*A+u*m*f,this._w=l*h*f-u*m*A;break;case"YXZ":this._x=u*h*f+l*m*A,this._y=l*m*f-u*h*A,this._z=l*h*A-u*m*f,this._w=l*h*f+u*m*A;break;case"ZXY":this._x=u*h*f-l*m*A,this._y=l*m*f+u*h*A,this._z=l*h*A+u*m*f,this._w=l*h*f-u*m*A;break;case"ZYX":this._x=u*h*f-l*m*A,this._y=l*m*f+u*h*A,this._z=l*h*A-u*m*f,this._w=l*h*f+u*m*A;break;case"YZX":this._x=u*h*f+l*m*A,this._y=l*m*f+u*h*A,this._z=l*h*A-u*m*f,this._w=l*h*f-u*m*A;break;case"XZY":this._x=u*h*f-l*m*A,this._y=l*m*f-u*h*A,this._z=l*h*A+u*m*f,this._w=l*h*f+u*m*A;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ba=new j,rc=new un,Ee=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],A=n[8],v=s[0],p=s[3],d=s[6],M=s[1],b=s[4],w=s[7],O=s[2],T=s[5],g=s[8];return r[0]=a*v+o*M+c*O,r[3]=a*p+o*b+c*T,r[6]=a*d+o*w+c*g,r[1]=l*v+h*M+f*O,r[4]=l*p+h*b+f*T,r[7]=l*d+h*w+f*g,r[2]=u*v+m*M+A*O,r[5]=u*p+m*b+A*T,r[8]=u*d+m*w+A*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,A=t*f+n*u+s*m;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/A;return e[0]=f*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new Ee,ac=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ah(){let i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===We&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===We&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?qi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:e,whitePoint:n,transfer:qi,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:We,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var Ve=ah();function Sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hi,cr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hi===void 0&&(hi=Ji("canvas")),hi.width=e.width,hi.height=e.height;let s=hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ji("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Sn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Sn(t[n]/255)*255):t[n]=Sn(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oh=0,bi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Da(s[a].image)):r.push(Da(s[a]))}else r=Da(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var ch=0,Ha=new j,Dt=class i extends hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ln,s=ln,r=ft,a=Zt,o=Lt,c=Nt,l=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=ys(),this.name="",this.source=new bi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ho)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=ho;Dt.DEFAULT_ANISOTROPY=1;var rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],A=c[9],v=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(A-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(A+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(m+1)/2,O=(d+1)/2,T=(h+u)/4,g=(f+v)/4,P=(A+p)/4;return b>w&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=g/n):w>O?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=P/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=g/r,s=P/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-A)*(p-A)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-A)/M,this.y=(f-v)/M,this.z=(u-h)/M,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new bi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ki=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=at,this.minFilter=at,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hr=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=at,this.minFilter=at,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,f,u,m,A,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,m,A,v,p)}set(e,t,n,s,r,a,o,c,l,h,f,u,m,A,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=A,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ui.setFromMatrixColumn(e,0).length(),r=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,A=o*h,v=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+A*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=A+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,m=c*f,A=l*h,v=l*f;t[0]=u+v*o,t[4]=A*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-A,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,m=c*f,A=l*h,v=l*f;t[0]=u-v*o,t[4]=-a*f,t[8]=A+m*o,t[1]=m+A*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,m=a*f,A=o*h,v=o*f;t[0]=c*h,t[4]=A*l-m,t[8]=u*l+v,t[1]=c*f,t[5]=v*l+u,t[9]=m*l-A,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,A=o*c,v=o*l;t[0]=c*h,t[4]=v-u*f,t[8]=A*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*f+A,t[10]=u-v*f}else if(e.order==="XZY"){let u=a*c,m=a*l,A=o*c,v=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+v,t[5]=a*h,t[9]=m*f-A,t[2]=A*f-m,t[6]=o*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lh,e,hh)}lookAt(e,t,n){let s=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Bn.crossVectors(n,zt),Bn.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Bn.crossVectors(n,zt)),Bn.normalize(),Os.crossVectors(zt,Bn),s[0]=Bn.x,s[4]=Os.x,s[8]=zt.x,s[1]=Bn.y,s[5]=Os.y,s[9]=zt.y,s[2]=Bn.z,s[6]=Os.z,s[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],A=n[2],v=n[6],p=n[10],d=n[14],M=n[3],b=n[7],w=n[11],O=n[15],T=s[0],g=s[4],P=s[8],_=s[12],I=s[1],R=s[5],U=s[9],Y=s[13],H=s[2],V=s[6],W=s[10],N=s[14],te=s[3],F=s[7],Q=s[11],$=s[15];return r[0]=a*T+o*I+c*H+l*te,r[4]=a*g+o*R+c*V+l*F,r[8]=a*P+o*U+c*W+l*Q,r[12]=a*_+o*Y+c*N+l*$,r[1]=h*T+f*I+u*H+m*te,r[5]=h*g+f*R+u*V+m*F,r[9]=h*P+f*U+u*W+m*Q,r[13]=h*_+f*Y+u*N+m*$,r[2]=A*T+v*I+p*H+d*te,r[6]=A*g+v*R+p*V+d*F,r[10]=A*P+v*U+p*W+d*Q,r[14]=A*_+v*Y+p*N+d*$,r[3]=M*T+b*I+w*H+O*te,r[7]=M*g+b*R+w*V+O*F,r[11]=M*P+b*U+w*W+O*Q,r[15]=M*_+b*Y+w*N+O*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],m=e[14],A=e[3],v=e[7],p=e[11],d=e[15],M=c*m-l*u,b=o*m-l*f,w=o*u-c*f,O=a*m-l*h,T=a*u-c*h,g=a*f-o*h;return t*(v*M-p*b+d*w)-n*(A*M-p*O+d*T)+s*(A*b-v*O+d*g)-r*(A*w-v*T+p*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],A=e[12],v=e[13],p=e[14],d=e[15],M=t*o-n*a,b=t*c-s*a,w=t*l-r*a,O=n*c-s*o,T=n*l-r*o,g=s*l-r*c,P=h*v-f*A,_=h*p-u*A,I=h*d-m*A,R=f*p-u*v,U=f*d-m*v,Y=u*d-m*p,H=M*Y-b*U+w*R+O*I-T*_+g*P;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/H;return e[0]=(o*Y-c*U+l*R)*V,e[1]=(s*U-n*Y-r*R)*V,e[2]=(v*g-p*T+d*O)*V,e[3]=(u*T-f*g-m*O)*V,e[4]=(c*I-a*Y-l*_)*V,e[5]=(t*Y-s*I+r*_)*V,e[6]=(p*w-A*g-d*b)*V,e[7]=(h*g-u*w+m*b)*V,e[8]=(a*U-o*I+l*P)*V,e[9]=(n*I-t*U-r*P)*V,e[10]=(A*T-v*w+d*M)*V,e[11]=(f*w-h*T-m*M)*V,e[12]=(o*_-a*R-c*P)*V,e[13]=(t*R-n*_+s*P)*V,e[14]=(v*b-A*O-p*M)*V,e[15]=(h*O-f*b+u*M)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,A=r*f,v=a*h,p=a*f,d=o*f,M=c*l,b=c*h,w=c*f,O=n.x,T=n.y,g=n.z;return s[0]=(1-(v+d))*O,s[1]=(m+w)*O,s[2]=(A-b)*O,s[3]=0,s[4]=(m-w)*T,s[5]=(1-(u+d))*T,s[6]=(p+M)*T,s[7]=0,s[8]=(A+b)*g,s[9]=(p-M)*g,s[10]=(1-(u+v))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ui.set(s[0],s[1],s[2]).length(),o=ui.set(s[4],s[5],s[6]).length(),c=ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let l=1/a,h=1/o,f=1/c;return en.elements[0]*=l,en.elements[1]*=l,en.elements[2]*=l,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=f,en.elements[9]*=f,en.elements[10]*=f,t.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Kt,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),A,v;if(c)A=r/(a-r),v=a*r/(a-r);else if(o===Kt)A=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Wi)A=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=A,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kt,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),A,v;if(c)A=1/(a-r),v=a/(a-r);else if(o===Kt)A=-2/(a-r),v=-(a+r)/(a-r);else if(o===Wi)A=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=A,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ui=new j,en=new st,lh=new j(0,0,0),hh=new j(1,1,1),Bn=new j,Os=new j,zt=new j,cc=new st,lc=new un,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Xi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uh=0,hc=new j,fi=new un,xn=new st,Ds=new j,Gi=new j,fh=new j,dh=new un,uc=new j(1,0,0),fc=new j(0,1,0),dc=new j(0,0,1),pc={type:"added"},ph={type:"removed"},di={type:"childadded",child:null},Ea={type:"childremoved",child:null},Ut=class i extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new jn,n=new un,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new Ee}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(uc,e)}rotateY(e){return this.rotateOnAxis(fc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uc,e)}translateY(e){return this.translateOnAxis(fc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ds.copy(e):Ds.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Gi,Ds,this.up):xn.lookAt(Ds,Gi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(xn),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pc),di.child=e,this.dispatchEvent(di),di.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ph),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pc),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,e,fh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,dh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),A=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ut.DEFAULT_UP=new j(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},mh={type:"move"},Oi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,A=.005;l.inputState.pinching&&u>m+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=ih(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ia(a,r,e+1/3),this.g=Ia(a,r,e),this.b=Ia(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=ll[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ve.workingToColorSpace(Ot.copy(this),e),Math.round(Fe(Ot.r*255,0,255))*65536+Math.round(Fe(Ot.g*255,0,255))*256+Math.round(Fe(Ot.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=It){Ve.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(Hs);let n=Ta(Rn.h,Hs.h,t),s=Ta(Rn.s,Hs.s,t),r=Ta(Rn.l,Hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Le;Le.NAMES=ll;var Un=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tn=new j,yn=new j,Ba=new j,Mn=new j,pi=new j,mi=new j,mc=new j,Ra=new j,Ca=new j,za=new j,ka=new rt,_a=new rt,ja=new rt,_n=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),tn.subVectors(e,t),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){tn.subVectors(s,t),yn.subVectors(n,t),Ba.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(yn),c=tn.dot(Ba),l=yn.dot(yn),h=yn.dot(Ba),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,A=(a*h-o*c)*u;return r.set(1-m-A,A,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ka.setScalar(0),_a.setScalar(0),ja.setScalar(0),ka.fromBufferAttribute(e,t),_a.fromBufferAttribute(e,n),ja.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ka,r.x),a.addScaledVector(_a,r.y),a.addScaledVector(ja,r.z),a}static isFrontFacing(e,t,n,s){return tn.subVectors(n,t),yn.subVectors(e,t),tn.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),tn.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;pi.subVectors(s,n),mi.subVectors(r,n),Ra.subVectors(e,n);let c=pi.dot(Ra),l=mi.dot(Ra);if(c<=0&&l<=0)return t.copy(n);Ca.subVectors(e,s);let h=pi.dot(Ca),f=mi.dot(Ca);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(pi,a);za.subVectors(e,r);let m=pi.dot(za),A=mi.dot(za);if(A>=0&&m<=A)return t.copy(r);let v=m*l-c*A;if(v<=0&&l>=0&&A<=0)return o=l/(l-A),t.copy(n).addScaledVector(mi,o);let p=h*A-m*f;if(p<=0&&f-h>=0&&m-A>=0)return mc.subVectors(r,s),o=(f-h)/(f-h+(m-A)),t.copy(s).addScaledVector(mc,o);let d=1/(p+v+u);return a=v*d,o=u*d,t.copy(n).addScaledVector(pi,a).addScaledVector(mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(e.matrixWorld),this.union(Es)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ni),Is.subVectors(this.max,Ni),gi.subVectors(e.a,Ni),Ai.subVectors(e.b,Ni),xi.subVectors(e.c,Ni),Cn.subVectors(Ai,gi),zn.subVectors(xi,Ai),Xn.subVectors(gi,xi);let t=[0,-Cn.z,Cn.y,0,-zn.z,zn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,zn.z,0,-zn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-zn.y,zn.x,0,-Xn.y,Xn.x,0];return!Ua(t,gi,Ai,xi,Is)||(t=[1,0,0,0,1,0,0,0,1],!Ua(t,gi,Ai,xi,Is))?!1:(Bs.crossVectors(Cn,zn),t=[Bs.x,Bs.y,Bs.z],Ua(t,gi,Ai,xi,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vn=[new j,new j,new j,new j,new j,new j,new j,new j],nn=new j,Es=new Gn,gi=new j,Ai=new j,xi=new j,Cn=new j,zn=new j,Xn=new j,Ni=new j,Is=new j,Bs=new j,Zn=new j;function Ua(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zn.fromArray(i,r);let o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),c=e.dot(Zn),l=t.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var lt=new j,Rs=new _e,gh=0,jt=class extends hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?wo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix3(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyMatrix4(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.applyNormalMatrix(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lt.fromBufferAttribute(this,t),lt.transformDirection(e),this.setXYZ(t,lt.x,lt.y,lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rh(e,this.array)}};var Zi=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qi=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ah=new Gn,Vi=new j,Ga=new j,ni=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ah.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vi.subVectors(e,this.center);let t=Vi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vi.copy(e.center).add(Ga)),this.expandByPoint(Vi.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xh=0,Jt=new st,Na=new Ut,yi=new j,kt=new Gn,Li=new Gn,xt=new j,Ct=class i extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?Qi:Zi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ee().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Li.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(kt.min,Li.min),kt.expandByPoint(xt),xt.addVectors(kt.max,Li.max),kt.expandByPoint(xt)):(kt.expandByPoint(Li.min),kt.expandByPoint(Li.max))}kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xt.fromBufferAttribute(o,l),c&&(yi.fromBufferAttribute(e,l),xt.add(yi)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let _=0;_<n.count;_++)o[_]=new j,c[_]=new j;let h=new j,f=new j,u=new j,m=new _e,A=new _e,v=new _e,p=new j,d=new j;function M(_,I,R){l[_]=l[I]=l[R]=1,h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),m.fromBufferAttribute(r,_),A.fromBufferAttribute(r,I),v.fromBufferAttribute(r,R),f.sub(h),u.sub(h),A.sub(m),v.sub(m);let U=1/(A.x*v.y-v.x*A.y);isFinite(U)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-A.y).multiplyScalar(U),d.copy(u).multiplyScalar(A.x).addScaledVector(f,-v.x).multiplyScalar(U),o[_].add(p),o[I].add(p),o[R].add(p),c[_].add(d),c[I].add(d),c[R].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,I=b.length;_<I;++_){let R=b[_],U=R.start,Y=R.count;for(let H=U,V=U+Y;H<V;H+=3)M(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new j,O=new j,T=new j,g=new j;function P(_){T.fromBufferAttribute(s,_),g.copy(T);let I=o[_];w.copy(I),w.sub(T.multiplyScalar(T.dot(I))).normalize(),O.crossVectors(g,I);let U=O.dot(c[_])<0?-1:1;a.setXYZW(_,w.x,w.y,w.z,U)}for(let _=0,I=n.count;_<I;++_)l[_]&&P(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,h=new j,f=new j;if(e)for(let u=0,m=e.count;u<m;u+=3){let A=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,A),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,A=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*h;for(let d=0;d<h;d++)u[A++]=l[m++]}return new jt(u,h,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Va=new j,yh=new j,Mh=new Ee,sn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Va.subVectors(n,t).cross(yh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Va),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mh.getNormalMatrix(e),s=this.coplanarPoint(Va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vh=0,Nn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Ri,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ls,this.blendDst=hs,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pn=new j,La=new j,Cs=new j,zs=new j,$i=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){La.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),zs.copy(this.origin).sub(La);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cs),o=zs.dot(this.direction),c=-zs.dot(Cs),l=zs.lengthSq(),h=Math.abs(1-a*a),f,u,m,A;if(h>0)if(f=a*c-o,u=a*o-c,A=r*h,f>=0)if(u>=-A)if(u<=A){let v=1/h;f*=v,u*=v,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-A?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=A?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(La).addScaledVector(Cs,u),m}intersectSphere(e,t){if(e.radius<0)return null;Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,m=e.z-a.z,A=t.x-a.x,v=t.y-a.y,p=t.z-a.z,d=n.x-a.x,M=n.y-a.y,b=n.z-a.z,w=Math.abs(c),O=Math.abs(l),T=Math.abs(h),g,P,_,I,R,U,Y,H,V,W,N,te;if(w>=O&&w>=T?(_=c,U=f,V=A,te=d,c>=0?(g=l,P=h,I=u,R=m,Y=v,H=p,W=M,N=b):(g=h,P=l,I=m,R=u,Y=p,H=v,W=b,N=M)):O>=T?(_=l,U=u,V=v,te=M,l>=0?(g=h,P=c,I=m,R=f,Y=p,H=A,W=b,N=d):(g=c,P=h,I=f,R=m,Y=A,H=p,W=d,N=b)):(_=h,U=m,V=p,te=b,h>=0?(g=c,P=l,I=f,R=u,Y=A,H=v,W=d,N=M):(g=l,P=c,I=u,R=f,Y=v,H=A,W=M,N=d)),_===0)return null;let F=g/_,Q=P/_,$=1/_,ve=I-F*U,Be=R-Q*U,K=Y-F*V,pe=H-Q*V,xe=W-F*te,Te=N-Q*te,me=xe*pe-Te*K,Ce=ve*Te-Be*xe,ot=K*Be-pe*ve;if(s){if(me<0||Ce<0||ot<0)return null}else if((me<0||Ce<0||ot<0)&&(me>0||Ce>0||ot>0))return null;let Oe=me+Ce+ot;if(Oe===0)return null;let Je=$*(me*U+Ce*V+ot*te);return(Oe>0?Je<0:Je>0)?null:this.at(Je/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ur=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=no,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gc=new st,Qn=new $i,ks=new ni,Ac=new j,_s=new j,js=new j,Us=new j,Fa=new j,Gs=new j,xc=new j,Ns=new j,vt=class extends Ut{constructor(e=new Ct,t=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Gs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Fa.fromBufferAttribute(f,e),a?Gs.addScaledVector(Fa,h):Gs.addScaledVector(Fa.sub(t),h))}t.add(Gs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),Qn.copy(e.ray).recast(e.near),!(ks.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(ks,Ac)===null||Qn.origin.distanceToSquared(Ac)>(e.far-e.near)**2))&&(gc.copy(r).invert(),Qn.copy(e.ray).applyMatrix4(gc),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,v=u.length;A<v;A++){let p=u[A],d=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let w=M,O=b;w<O;w+=3){let T=o.getX(w),g=o.getX(w+1),P=o.getX(w+2);s=Vs(this,d,e,n,l,h,f,T,g,P),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let A=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=A,d=v;p<d;p+=3){let M=o.getX(p),b=o.getX(p+1),w=o.getX(p+2);s=Vs(this,a,e,n,l,h,f,M,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let A=0,v=u.length;A<v;A++){let p=u[A],d=a[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let w=M,O=b;w<O;w+=3){let T=w,g=w+1,P=w+2;s=Vs(this,d,e,n,l,h,f,T,g,P),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let A=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=A,d=v;p<d;p+=3){let M=p,b=p+1,w=p+2;s=Vs(this,a,e,n,l,h,f,M,b,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ph(i,e,t,n,s,r,a,o){let c;if(e.side===Bt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Yn,o),c===null)return null;Ns.copy(o),Ns.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:i}}function Vs(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,_s),i.getVertexPosition(c,js),i.getVertexPosition(l,Us);let h=Ph(i,e,t,n,_s,js,Us,xc);if(h){let f=new j;_n.getBarycoord(xc,_s,js,Us,f),s&&(h.uv=_n.getInterpolatedAttribute(s,o,c,l,f,new _e)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,c,l,f,new _e)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,f,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new j,materialIndex:0};_n.getNormal(_s,js,Us,u.normal),h.face=u,h.barycoord=f}return h}var fr=class extends Dt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=at,h=at,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var $n=new ni,Sh=new _e(.5,.5),Ls=new j,ii=class{constructor(e=new sn,t=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],A=r[8],v=r[9],p=r[10],d=r[11],M=r[12],b=r[13],w=r[14],O=r[15];if(s[0].setComponents(l-a,m-h,d-A,O-M).normalize(),s[1].setComponents(l+a,m+h,d+A,O+M).normalize(),s[2].setComponents(l+o,m+f,d+v,O+b).normalize(),s[3].setComponents(l-o,m-f,d-v,O-b).normalize(),n)s[4].setComponents(c,u,p,w).normalize(),s[5].setComponents(l-c,m-u,d-p,O-w).normalize();else if(s[4].setComponents(l-c,m-u,d-p,O-w).normalize(),t===Kt)s[5].setComponents(l+c,m+u,d+p,O+w).normalize();else if(t===Wi)s[5].setComponents(c,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);let t=Sh.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ls.x=s.normal.x>0?e.max.x:e.min.x,Ls.y=s.normal.y>0?e.max.y:e.min.y,Ls.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ls)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yc=new st,dr=class i{constructor(){this.coordinateSystem=Kt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ii),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pr=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mc=new st,Ka=new $i,Fs=new ni,Ys=new j,es=class extends Ut{constructor(e=new Ct,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),Fs.radius+=r,e.ray.intersectsSphere(Fs)===!1)return;Mc.copy(s).invert(),Ka.copy(e.ray).applyMatrix4(Mc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let A=u,v=m;A<v;A++){let p=l.getX(A);Ys.fromBufferAttribute(f,p),vc(Ys,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let A=u,v=m;A<v;A++)Ys.fromBufferAttribute(f,A),vc(Ys,A,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vc(i,e,t,n,s,r,a){let o=Ka.distanceSqToPoint(i);if(o<t){let c=new j;Ka.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ts=class extends Dt{constructor(e=[],t=ai,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Tn=class extends Dt{constructor(e,t,n=rn,s,r,a,o=at,c=at,l,h=wn,f=1){if(h!==wn&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ns=class extends Tn{constructor(e,t=rn,n=ai,s,r,a=at,o=at,c,l=wn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},is=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hi=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;A("z","y","x",-1,-1,n,t,e,a,r,0),A("z","y","x",1,-1,n,t,-e,a,r,1),A("x","z","y",1,1,e,n,t,s,a,2),A("x","z","y",1,-1,e,n,-t,s,a,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function A(v,p,d,M,b,w,O,T,g,P,_){let I=w/g,R=O/P,U=w/2,Y=O/2,H=T/2,V=g+1,W=P+1,N=0,te=0,F=new j;for(let Q=0;Q<W;Q++){let $=Q*R-Y;for(let ve=0;ve<V;ve++){let Be=ve*I-U;F[v]=Be*M,F[p]=$*b,F[d]=H,l.push(F.x,F.y,F.z),F[v]=0,F[p]=0,F[d]=T>0?1:-1,h.push(F.x,F.y,F.z),f.push(ve/g),f.push(1-Q/P),N+=1}}for(let Q=0;Q<P;Q++)for(let $=0;$<g;$++){let ve=u+$+V*Q,Be=u+$+V*(Q+1),K=u+($+1)+V*(Q+1),pe=u+($+1)+V*Q;c.push(ve,Be,pe),c.push(Be,K,pe),te+=6}o.addGroup(m,te,_),m+=te,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ss=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,m=[],A=[],v=[],p=[];for(let d=0;d<h;d++){let M=d*u-a;for(let b=0;b<l;b++){let w=b*f-r;A.push(w,-M,0),v.push(0,0,1),p.push(b/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){let b=M+l*d,w=M+l*(d+1),O=M+1+l*(d+1),T=M+1+l*d;m.push(b,w,T),m.push(w,O,T)}this.setIndex(m),this.setAttribute("position",new yt(A,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pc(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=ci(i[t]);for(let s in n)e[s]=n[s]}return e}function Pc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function To(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var hl={clone:ci,merge:Ht},Th=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Th,this.fragmentShader=bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ci(e.uniforms),this.uniformsGroups=wh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ei=class extends fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mr=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gr=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ar=class extends Vn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qa,endingEnd:qa}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wa:r=e,o=2*t-n;break;case Ja:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Wa:a=e,c=2*n-t;break;case Ja:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,A=(n-t)/(s-t),v=A*A,p=v*A,d=-u*p+2*u*v-u*A,M=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*A+1,b=(-1-m)*p+(1.5+m)*v+.5*A,w=m*p-m*v;for(let O=0;O!==o;++O)r[O]=d*a[h+O]+M*a[l+O]+b*a[c+O]+w*a[f+O];return r}},xr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},yr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mr=class extends Vn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let A=(n-t)/(s-t),v=1-A;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*A;return r}let u=o*2,m=e-1;for(let A=0;A!==o;++A){let v=a[l+A],p=a[c+A],d=m*u+A*2,M=f[d],b=f[d+1],w=e*u+A*2,O=h[w],T=h[w+1],g=Dh(n,t,M,O,s);r[A]=ul(g,v,b,T,p)}return r}};function ul(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Oh(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Dh(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ul(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Oh(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Gt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mi(t,this.TimeBufferType),this.values=Mi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mi(e.times,Array),values:Mi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),qs(e.settings)&&(n.settings={inTangents:Mi(e.settings.inTangents,Array),outTangents:Mi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ar(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yi:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case Ks:t=this.InterpolantFactoryMethodSmooth;break;case Ya:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yi;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return Ks;case this.InterpolantFactoryMethodBezier:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;qs(this.settings)&&(Sc(this.settings.inTangents,e),Sc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;qs(this.settings)&&(wc(this.settings.inTangents,e),wc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){He("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){He("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&nh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ks,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,m=f+n;for(let A=0;A!==n;++A){let v=t[f+A];if(v!==t[u+A]||v!==t[m+A]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,qs(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gt.prototype.ValueTypeName="";Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=ar;var Ln=class extends Gt{constructor(e,t,n){super(e,t,n)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Yi;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};vr.prototype.ValueTypeName="color";var Pr=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};Pr.prototype.ValueTypeName="number";var Sr=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)un.slerpFlat(r,0,a,l-o,a,l,c);return r}},rs=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sr(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends Gt{constructor(e,t,n){super(e,t,n)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Yi;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Gt{constructor(e,t,n,s){super(e,t,n,s)}};wr.prototype.ValueTypeName="vector";var Tr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],A=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fl=new Tr,br=class{constructor(e){this.manager=e!==void 0?e:fl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=new j,Js=new un,cn=new j,si=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Kt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ws,Js,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ws,Js,cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ws,Js,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ws,Js,cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},kn=new j,Tc=new _e,bc=new _e,_t=class extends si{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,Tc,bc),t.subVectors(bc,Tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Or=class extends si{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var as=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var vi=-90,Pi=1,Ii=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _t(vi,Pi,e,t);s.layers=this.layers,this.add(s);let r=new _t(vi,Pi,e,t);r.layers=this.layers,this.add(r);let a=new _t(vi,Pi,e,t);a.layers=this.layers,this.add(a);let o=new _t(vi,Pi,e,t);o.layers=this.layers,this.add(o);let c=new _t(vi,Pi,e,t);c.layers=this.layers,this.add(c);let l=new _t(vi,Pi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Kt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Dr=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bo="\\[\\]\\.:\\/",Hh=new RegExp("["+bo+"]","g"),Oo="[^"+bo+"]",Eh="[^"+bo.replace("\\.","")+"]",Ih=/((?:WC+[\/:])*)/.source.replace("WC",Oo),Bh=/(WCOD+)?/.source.replace("WCOD",Eh),Rh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),Ch=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),zh=new RegExp("^"+Ih+Bh+Rh+Ch+"$"),kh=["material","materials","bones","map"],Xa=class{constructor(e,t,n){let s=n||$e.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$e=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hh,"")}static parseTrackName(e){let t=zh.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Xa;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vm=new Float32Array(1);var Za=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Do(i,e,t,n){let s=_h(n);switch(t){case go:return i*e;case xo:return i*e/s.components*s.byteLength;case zr:return i*e/s.components*s.byteLength;case qn:return i*e*2/s.components*s.byteLength;case kr:return i*e*2/s.components*s.byteLength;case Ao:return i*e*3/s.components*s.byteLength;case Lt:return i*e*4/s.components*s.byteLength;case _r:return i*e*4/s.components*s.byteLength;case fs:case ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ps:case ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ur:case Nr:return Math.max(i,16)*Math.max(e,8)/4;case jr:case Gr:return Math.max(i,8)*Math.max(e,8)/2;case Vr:case Lr:case Yr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case gs:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $r:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case aa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ca:case la:case ha:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ua:case fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case As:case da:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _h(i){switch(i){case Nt:case uo:return{byteLength:1,components:1};case zi:case fo:case Vt:return{byteLength:2,components:1};case Rr:case Cr:return{byteLength:2,components:4};case rn:case Br:case an:return{byteLength:4,components:1};case po:case mo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cl(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uh(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,A)=>m.start-A.start);let u=0;for(let m=1;m<f.length;m++){let A=f[u],v=f[m];v.start<=A.start+A.count+1?A.count=Math.max(A.count,v.start+v.count-A.start):(++u,f[u]=v)}f.length=u+1;for(let m=0,A=f.length;m<A;m++){let v=f[m];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Gh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qh=`#ifdef USE_AOMAP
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
#endif`,Wh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jh=`#ifdef USE_BATCHING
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
#endif`,Kh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,eu=`#ifdef USE_BUMPMAP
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
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,su=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ou=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lu=`#define PI 3.141592653589793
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
} // validated`,hu=`vec3 transformedNormal = objectNormal;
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
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",gu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Au=`#ifdef USE_ENVMAP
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
#endif`,xu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vu=`#ifdef USE_ENVMAP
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
#endif`,Pu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bu=`#ifdef USE_GRADIENTMAP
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
}`,Ou=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Iu=`#ifdef USE_ENVMAP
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
#endif`,Bu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ku=`PhysicalMaterial material;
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
#endif`,_u=`uniform sampler2D dfgLUT;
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
}`,ju=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ju=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ku=`#if defined( USE_POINTS_UV )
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
#endif`,Xu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$u=`#if defined( USE_MORPHCOLORS )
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
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lf=`#ifdef USE_NORMALMAP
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
#endif`,hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ff=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Af=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tf=`float getShadowMask() {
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
}`,bf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Of=`#ifdef USE_SKINNING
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
#endif`,Df=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Ef=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,If=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nf=`uniform sampler2D t2D;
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
}`,Vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform float backgroundBlurriness;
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`#include <common>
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
}`,Wf=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,Kf=`#define DISTANCE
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`uniform float scale;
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
}`,$f=`uniform vec3 diffuse;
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
}`,ed=`#include <common>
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
}`,td=`uniform vec3 diffuse;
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
}`,nd=`#define LAMBERT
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
}`,id=`#define LAMBERT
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
}`,sd=`#define MATCAP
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
}`,rd=`#define MATCAP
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
}`,ad=`#define NORMAL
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
}`,od=`#define NORMAL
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
}`,cd=`#define PHONG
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
}`,ld=`#define PHONG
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
}`,hd=`#define STANDARD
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
}`,ud=`#define STANDARD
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
}`,fd=`#define TOON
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
}`,dd=`#define TOON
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
}`,pd=`uniform float size;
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
}`,md=`uniform vec3 diffuse;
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
}`,gd=`#include <common>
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
}`,Ad=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,yd=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Gh,alphahash_pars_fragment:Nh,alphamap_fragment:Vh,alphamap_pars_fragment:Lh,alphatest_fragment:Fh,alphatest_pars_fragment:Yh,aomap_fragment:qh,aomap_pars_fragment:Wh,batching_pars_vertex:Jh,batching_vertex:Kh,begin_vertex:Xh,beginnormal_vertex:Zh,bsdfs:Qh,iridescence_fragment:$h,bumpmap_pars_fragment:eu,clipping_planes_fragment:tu,clipping_planes_pars_fragment:nu,clipping_planes_pars_vertex:iu,clipping_planes_vertex:su,color_fragment:ru,color_pars_fragment:au,color_pars_vertex:ou,color_vertex:cu,common:lu,defaultnormal_vertex:hu,displacementmap_pars_vertex:uu,displacementmap_vertex:fu,emissivemap_fragment:du,emissivemap_pars_fragment:pu,colorspace_fragment:mu,colorspace_pars_fragment:gu,envmap_fragment:Au,envmap_common_pars_fragment:xu,envmap_pars_fragment:yu,envmap_pars_vertex:Mu,envmap_physical_pars_fragment:Iu,envmap_vertex:vu,fog_vertex:Pu,fog_pars_vertex:Su,fog_fragment:wu,fog_pars_fragment:Tu,gradientmap_pars_fragment:bu,lightmap_pars_fragment:Ou,lights_lambert_fragment:Du,lights_lambert_pars_fragment:Hu,lights_pars_begin:Eu,lights_toon_fragment:Bu,lights_toon_pars_fragment:Ru,lights_phong_fragment:Cu,lights_phong_pars_fragment:zu,lights_physical_fragment:ku,lights_physical_pars_fragment:_u,lights_fragment_begin:ju,lights_fragment_maps:Uu,lights_fragment_end:Gu,lightprobes_pars_fragment:Nu,logdepthbuf_fragment:Vu,logdepthbuf_pars_fragment:Lu,logdepthbuf_pars_vertex:Fu,logdepthbuf_vertex:Yu,map_fragment:qu,map_pars_fragment:Wu,map_particle_fragment:Ju,map_particle_pars_fragment:Ku,metalnessmap_fragment:Xu,metalnessmap_pars_fragment:Zu,morphinstance_vertex:Qu,morphcolor_vertex:$u,morphnormal_vertex:ef,morphtarget_pars_vertex:tf,morphtarget_vertex:nf,normal_fragment_begin:sf,normal_fragment_maps:rf,normal_pars_fragment:af,normal_pars_vertex:of,normal_vertex:cf,normalmap_pars_fragment:lf,clearcoat_normal_fragment_begin:hf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:ff,iridescence_pars_fragment:df,opaque_fragment:pf,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:Af,dithering_fragment:xf,dithering_pars_fragment:yf,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:vf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:Sf,shadowmap_vertex:wf,shadowmask_pars_fragment:Tf,skinbase_vertex:bf,skinning_pars_vertex:Of,skinning_vertex:Df,skinnormal_vertex:Hf,specularmap_fragment:Ef,specularmap_pars_fragment:If,tonemapping_fragment:Bf,tonemapping_pars_fragment:Rf,transmission_fragment:Cf,transmission_pars_fragment:zf,uv_pars_fragment:kf,uv_pars_vertex:_f,uv_vertex:jf,worldpos_vertex:Uf,background_vert:Gf,background_frag:Nf,backgroundCube_vert:Vf,backgroundCube_frag:Lf,cube_vert:Ff,cube_frag:Yf,depth_vert:qf,depth_frag:Wf,distance_vert:Jf,distance_frag:Kf,equirect_vert:Xf,equirect_frag:Zf,linedashed_vert:Qf,linedashed_frag:$f,meshbasic_vert:ed,meshbasic_frag:td,meshlambert_vert:nd,meshlambert_frag:id,meshmatcap_vert:sd,meshmatcap_frag:rd,meshnormal_vert:ad,meshnormal_frag:od,meshphong_vert:cd,meshphong_frag:ld,meshphysical_vert:hd,meshphysical_frag:ud,meshtoon_vert:fd,meshtoon_frag:dd,points_vert:pd,points_frag:md,shadow_vert:gd,shadow_frag:Ad,sprite_vert:xd,sprite_frag:yd},de={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},gn={basic:{uniforms:Ht([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Ht([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Ht([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Ht([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Ht([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Le(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Ht([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Ht([de.points,de.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Ht([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Ht([de.common,de.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Ht([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Ht([de.sprite,de.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Ht([de.common,de.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Ht([de.lights,de.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};gn.physical={uniforms:Ht([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var pa={r:0,b:0,g:0},Md=new st,zl=new Ee;zl.set(-1,0,0,0,1,0,0,0,1);function vd(i,e,t,n,s,r){let a=new Le(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function m(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let w=M.backgroundBlurriness>0;b=e.get(b,w)}return b}function A(M){let b=!1,w=m(M);w===null?p(a,o):w&&w.isColor&&(p(w,1),b=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?t.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,b){let w=m(b);w&&w.isCubeTexture?(l===void 0&&(l=new vt(new Hi(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ci(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(O,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Md.makeRotationFromEuler(b.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(zl),l.material.toneMapped=Ve.getTransfer(w.colorSpace)!==We,(h!==w||f!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new vt(new ss(2,2),new fn({name:"BackgroundMaterial",uniforms:ci(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(w.colorSpace)!==We,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(pa,To(i)),t.buffers.color.setClear(pa.r,pa.g,pa.b,b,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:A,addToRenderList:v,dispose:d}}function Pd(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(R,U,Y,H,V){let W=!1,N=f(R,H,Y,U);r!==N&&(r=N,l(r.object)),W=m(R,H,Y,V),W&&A(R,H,Y,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,w(R,U,Y,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,U,Y,H){let V=H.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let N=R.isInstancedMesh===!0?R.id:0,te=W[N];te===void 0&&(te={},W[N]=te);let F=te[Y.id];F===void 0&&(F={},te[Y.id]=F);let Q=F[V];return Q===void 0&&(Q=u(c()),F[V]=Q),Q}function u(R){let U=[],Y=[],H=[];for(let V=0;V<t;V++)U[V]=0,Y[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:Y,attributeDivisors:H,object:R,attributes:{},index:null}}function m(R,U,Y,H){let V=r.attributes,W=U.attributes,N=0,te=Y.getAttributes();for(let F in te)if(te[F].location>=0){let $=V[F],ve=W[F];if(ve===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&(ve=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&(ve=R.instanceColor)),$===void 0||$.attribute!==ve||ve&&$.data!==ve.data)return!0;N++}return r.attributesNum!==N||r.index!==H}function A(R,U,Y,H){let V={},W=U.attributes,N=0,te=Y.getAttributes();for(let F in te)if(te[F].location>=0){let $=W[F];$===void 0&&(F==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),F==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let ve={};ve.attribute=$,$&&$.data&&(ve.data=$.data),V[F]=ve,N++}r.attributes=V,r.attributesNum=N,r.index=H}function v(){let R=r.newAttributes;for(let U=0,Y=R.length;U<Y;U++)R[U]=0}function p(R){d(R,0)}function d(R,U){let Y=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;Y[R]=1,H[R]===0&&(i.enableVertexAttribArray(R),H[R]=1),V[R]!==U&&(i.vertexAttribDivisor(R,U),V[R]=U)}function M(){let R=r.newAttributes,U=r.enabledAttributes;for(let Y=0,H=U.length;Y<H;Y++)U[Y]!==R[Y]&&(i.disableVertexAttribArray(Y),U[Y]=0)}function b(R,U,Y,H,V,W,N){N===!0?i.vertexAttribIPointer(R,U,Y,V,W):i.vertexAttribPointer(R,U,Y,H,V,W)}function w(R,U,Y,H){v();let V=H.attributes,W=Y.getAttributes(),N=U.defaultAttributeValues;for(let te in W){let F=W[te];if(F.location>=0){let Q=V[te];if(Q===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let $=Q.normalized,ve=Q.itemSize,Be=e.get(Q);if(Be===void 0)continue;let K=Be.buffer,pe=Be.type,xe=Be.bytesPerElement,Te=pe===i.INT||pe===i.UNSIGNED_INT||Q.gpuType===Br;if(Q.isInterleavedBufferAttribute){let me=Q.data,Ce=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ot=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Oe=0;Oe<F.locationSize;Oe++)d(F.location+Oe,me.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Oe=0;Oe<F.locationSize;Oe++)p(F.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Oe=0;Oe<F.locationSize;Oe++)b(F.location+Oe,ve/F.locationSize,pe,$,Ce*xe,(ot+ve/F.locationSize*Oe)*xe,Te)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<F.locationSize;me++)d(F.location+me,Q.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<F.locationSize;me++)p(F.location+me);i.bindBuffer(i.ARRAY_BUFFER,K);for(let me=0;me<F.locationSize;me++)b(F.location+me,ve/F.locationSize,pe,$,ve*xe,ve/F.locationSize*me*xe,Te)}}else if(N!==void 0){let $=N[te];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}M()}function O(){_();for(let R in n){let U=n[R];for(let Y in U){let H=U[Y];for(let V in H){let W=H[V];for(let N in W)h(W[N].object),delete W[N];delete H[V]}}delete n[R]}}function T(R){if(n[R.id]===void 0)return;let U=n[R.id];for(let Y in U){let H=U[Y];for(let V in H){let W=H[V];for(let N in W)h(W[N].object),delete W[N];delete H[V]}}delete n[R.id]}function g(R){for(let U in n){let Y=n[U];for(let H in Y){let V=Y[H];if(V[R.id]===void 0)continue;let W=V[R.id];for(let N in W)h(W[N].object),delete W[N];delete V[R.id]}}}function P(R){for(let U in n){let Y=n[U],H=R.isInstancedMesh===!0?R.id:0,V=Y[H];if(V!==void 0){for(let W in V){let N=V[W];for(let te in N)h(N[te].object),delete N[te];delete V[W]}delete Y[H],Object.keys(Y).length===0&&delete n[U]}}}function _(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:_,resetDefaultState:I,dispose:O,releaseStatesOfGeometry:T,releaseStatesOfObject:P,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function Sd(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wd(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Lt&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let P=g===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Nt&&g!==an&&!P&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(De("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:A,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:w,maxSamples:O,samples:T}}function Td(i){let e=this,t=null,n=0,s=!1,r=!1,a=new sn,o=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let A=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||A===null||A.length===0||r&&!p)r?h(null):l();else{let M=r?0:n,b=M*4,w=d.clippingState||null;c.value=w,w=h(A,u,b,m);for(let O=0;O!==b;++O)w[O]=t[O];d.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,A){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,A!==!0||p===null){let d=m+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let b=0,w=m;b!==v;++b,w+=4)a.copy(f[b]).applyMatrix4(M,o),a.normal.toArray(p,w),p[w+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Ps=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ts(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hi(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:dn});r.uniforms.tEquirect.value=t;let a=new vt(s,r),o=t.minFilter;return t.minFilter===Zt&&(t.minFilter=ft),new Ii(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dl=256,bd=3,Od=20,kl=256,_l=16,Dd=3,Hd=new j,Ed=new Le,ga=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ii(1,10,null),this._boxMesh=new vt(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hd}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,A=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Ed));let p=new Ii(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=A,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dl,cl(e))}_fromTexture(e,t){e.mapping===ai||e.mapping===Ci?this._setSize(e.image.length===0?dl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pl(e,!1,!1),n=Math.log2(e)-bd;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ai||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=gl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ml()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Id(),this._integrationMaterial=Bd());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_l);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Dd)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(kl*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rd());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function pl(i,e,t){return new Ps(i,{minFilter:Zt,generateMipmaps:e,type:Vt,colorSpace:ti,depthBuffer:t})}function Ss(i,e,t){return new fn({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Bt,blending:dn,depthTest:!1,depthWrite:!1})}function Id(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Bd(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_l}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rd(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Od}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ml(){return Ss("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gl(){return Ss("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cd(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Hr||m===Er)if(e.has(u)){let A=e.get(u).texture;return o(A,u.mapping)}else{let A=u.image;if(A&&A.height>0){let v=new Ps(A.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,A=m===Hr||m===Er,v=m===ai||m===Ci;if(A||v){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new ga(i)),p=A?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return A&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new ga(i)),p=A?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Hr?u.mapping=ai:m===Er&&(u.mapping=Ci),u}function c(u){let m=0,A=6;for(let v=0;v<A;v++)u[v]!==void 0&&m++;return m===A}function l(u){let m=u.target;m.removeEventListener("dispose",l);let A=e.get(m);A!==void 0&&(e.delete(m),A.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let A=t.get(m);A!==void 0&&(t.delete(m),A.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function zd(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function kd(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){c(A.target)}function c(A){A.index!==null&&e.remove(A.index);for(let p in A.attributes)e.remove(A.attributes[p]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let v=r.get(A);v&&(e.remove(v),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function l(A,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(A){let v=A.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function f(A){let v=A.index,p=A.attributes.position,d=0;if(p===void 0)return;let M=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?Qi:Zi,w=new b(Math.ceil(M/3)*6,1),O=w.array;if(v!==null){let g=v.array;d=v.version;for(let P=0,_=0;P<M;P+=3){let I=g[P+0],R=g[P+1],U=g[P+2];O[_++]=I,O[_++]=R,O[_++]=R,O[_++]=U,O[_++]=U,O[_++]=I}}else{d=p.version;for(let g=0,P=0;g<M;g+=3){let _=g+0,I=g+1,R=g+2;O[P++]=_,O[P++]=I,O[P++]=I,O[P++]=R,O[P++]=R,O[P++]=_}}w.version=d;let T=r.get(A);T&&e.remove(T),r.set(A,w)}function u(A){let v=r.get(A);if(v){let p=A.index;p!==null&&v.version<p.version&&f(A)}else f(A);return r.get(A)}function m(){for(let A in s){let v=s[A].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function _d(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let v=0;for(let p=0;p<m;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jd(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ud(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let _=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",_)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;m===!0&&(b=1),A===!0&&(b=2),v===!0&&(b=3);let w=o.attributes.position.count*b,O=1;w>e.maxTextureSize&&(O=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*O*4*f),g=new Ki(T,w,O,f);g.type=an,g.needsUpdate=!0;let P=b*4;for(let I=0;I<f;I++){let R=p[I],U=d[I],Y=M[I],H=w*O*4*I;for(let V=0;V<R.count;V++){let W=V*P;m===!0&&(s.fromBufferAttribute(R,V),T[H+W+0]=s.x,T[H+W+1]=s.y,T[H+W+2]=s.z,T[H+W+3]=0),A===!0&&(s.fromBufferAttribute(U,V),T[H+W+4]=s.x,T[H+W+5]=s.y,T[H+W+6]=s.z,T[H+W+7]=0),v===!0&&(s.fromBufferAttribute(Y,V),T[H+W+8]=s.x,T[H+W+9]=s.y,T[H+W+10]=s.z,T[H+W+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new _e(w,O)},n.set(o,u),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let A=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gd(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Nd={[io]:"LINEAR_TONE_MAPPING",[so]:"REINHARD_TONE_MAPPING",[ro]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[co]:"AGX_TONE_MAPPING",[lo]:"NEUTRAL_TONE_MAPPING",[oo]:"CUSTOM_TONE_MAPPING"};function Vd(i,e,t,n,s,r){let a=new Mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ct;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let f=new Ei({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new vt(h,f),m=new Or(-1,1,1,-1,0,1),A=null,v=null,p=!1,d,M=null,b=[],w=!1;this.setSize=function(O,T){a.setSize(O,T),o!==null&&o.setSize(O,T),c!==null&&c.setSize(O,T);for(let g=0;g<b.length;g++){let P=b[g];P.setSize&&P.setSize(O,T)}},this.setEffects=function(O){b=O,w=b.length>0&&b[0].isRenderPass===!0;let T=a.width,g=a.height;b.length>0&&o===null&&(o=new Mt(T,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),c=new Mt(T,g,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(_=>_.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new Tn(T,g),r===!0&&(l.format=On,l.type=oi)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let _=0;_<b.length;_++){let I=b[_];I.setSize&&I.setSize(T,g),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(O,T){if(p||O.toneMapping===pn&&b.length===0)return!1;if(M=T,T!==null){let g=T.width,P=T.height;(a.width!==g||a.height!==P)&&this.setSize(g,P)}return w===!1&&O.setRenderTarget(a),d=O.toneMapping,O.toneMapping=pn,!0},this.hasRenderPass=function(){return w},this.end=function(O,T){O.toneMapping=d,p=!0;let g=a,P=o;for(let _=0;_<b.length;_++){let I=b[_];I.enabled!==!1&&(I.render(O,P,g,T),I.needsSwap!==!1&&(g=P,P=P===o?c:o))}if(A!==O.outputColorSpace||v!==O.toneMapping){A=O.outputColorSpace,v=O.toneMapping,f.defines={},Ve.getTransfer(A)===We&&(f.defines.SRGB_TRANSFER="");let _=Nd[v];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,O.setRenderTarget(M),O.render(u,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var jl=new Dt,Ul=new Tn(1,1),Gl=new ns(1),Nl=new Ki,Vl=new hr,Ll=new ts,Al=[],xl=[],yl=new Float32Array(16),Ml=new Float32Array(9),vl=new Float32Array(4);function _i(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Al[s];if(r===void 0&&(r=new Float32Array(s),Al[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=xl[e];t===void 0&&(t=new Int32Array(e),xl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ld(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function Yd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dt(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function qd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function Wd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;vl.set(n),i.uniformMatrix2fv(this.addr,!1,vl),pt(t,n)}}function Jd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;Ml.set(n),i.uniformMatrix3fv(this.addr,!1,Ml),pt(t,n)}}function Kd(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(dt(t,n))return;yl.set(n),i.uniformMatrix4fv(this.addr,!1,yl),pt(t,n)}}function Xd(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function Qd(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function $d(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function ep(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dt(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dt(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function ip(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dt(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function ya(i){return i.version===0&&(i.compareFunction=Po,i.needsUpdate=!0),i}function sp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ya(Ul):r=jl,t.setTexture2D(e||r,s)}function rp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vl,s)}function ap(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ya(Gl):r=Ll,t.setTextureCube(e||r,s)}function op(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nl,s)}function cp(i){switch(i){case 5126:return Ld;case 35664:return Fd;case 35665:return Yd;case 35666:return qd;case 35674:return Wd;case 35675:return Jd;case 35676:return Kd;case 5124:case 35670:return Xd;case 35667:case 35671:return Zd;case 35668:case 35672:return Qd;case 35669:case 35673:return $d;case 5125:return ep;case 36294:return tp;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return rp;case 35680:case 36300:case 36308:case 36293:return ap;case 36289:case 36303:case 36311:case 36292:return op}}function lp(i,e){i.uniform1fv(this.addr,e)}function hp(i,e){let t=_i(e,this.size,2);i.uniform2fv(this.addr,t)}function up(i,e){let t=_i(e,this.size,3);i.uniform3fv(this.addr,t)}function fp(i,e){let t=_i(e,this.size,4);i.uniform4fv(this.addr,t)}function dp(i,e){let t=_i(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pp(i,e){let t=_i(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mp(i,e){let t=_i(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gp(i,e){i.uniform1iv(this.addr,e)}function Ap(i,e){i.uniform2iv(this.addr,e)}function xp(i,e){i.uniform3iv(this.addr,e)}function yp(i,e){i.uniform4iv(this.addr,e)}function Mp(i,e){i.uniform1uiv(this.addr,e)}function vp(i,e){i.uniform2uiv(this.addr,e)}function Pp(i,e){i.uniform3uiv(this.addr,e)}function Sp(i,e){i.uniform4uiv(this.addr,e)}function wp(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ya(Ul):a=jl;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Tp(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vl,r[a])}function bp(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ya(Gl):a=Ll;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Op(i,e,t){let n=this.cache,s=e.length,r=xa(t,s);dt(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nl,r[a])}function Dp(i){switch(i){case 5126:return lp;case 35664:return hp;case 35665:return up;case 35666:return fp;case 35674:return dp;case 35675:return pp;case 35676:return mp;case 5124:case 35670:return gp;case 35667:case 35671:return Ap;case 35668:case 35672:return xp;case 35669:case 35673:return yp;case 5125:return Mp;case 36294:return vp;case 36295:return Pp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return wp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return Op}}var Io=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cp(t.type)}},Bo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dp(t.type)}},Ro=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ho=/(\w+)(\])?(\[|\.)?/g;function Pl(i,e){i.seq.push(e),i.map[e.id]=e}function Hp(i,e,t){let n=i.name,s=n.length;for(Ho.lastIndex=0;;){let r=Ho.exec(n),a=Ho.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pl(t,l===void 0?new Io(o,i,e):new Bo(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Ro(o),Pl(t,f)),t=f}}}var ki=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Hp(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ep=37297,Ip=0;function Bp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wl=new Ee;function Rp(i){Ve._getMatrix(wl,Ve.workingColorSpace,i);let e=`mat3( ${wl.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case qi:return[e,"LinearTransferOETF"];case We:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bp(i.getShaderSource(e),o)}else return r}function Cp(i,e){let t=Rp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zp={[io]:"Linear",[so]:"Reinhard",[ro]:"Cineon",[ao]:"ACESFilmic",[co]:"AgX",[lo]:"Neutral",[oo]:"Custom"};function kp(i,e){let t=zp[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ma=new j;function _p(){Ve.getLuminanceCoefficients(ma);let i=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function Up(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vs(i){return i!==""}function bl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ol(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Np=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(i){return i.replace(Np,Vp)}function Vp(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Co(t)}var Lp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(i){return i.replace(Lp,Fp)}function Fp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Yp={[os]:"SHADOWMAP_TYPE_PCF",[Bi]:"SHADOWMAP_TYPE_VSM"};function qp(i){return Yp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wp={[Ci]:"ENVMAP_MODE_REFRACTION"};function Jp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kp={[no]:"ENVMAP_BLENDING_MULTIPLY",[qc]:"ENVMAP_BLENDING_MIX",[Wc]:"ENVMAP_BLENDING_ADD"};function Xp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kp[i.combine]||"ENVMAP_BLENDING_NONE"}function Zp(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=qp(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jp(t),f=Xp(t),u=jp(t),m=Up(r),A=s.createProgram(),v,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(v=[Hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[Hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pn?"#define TONE_MAPPING":"",t.toneMapping!==pn?je.tonemapping_pars_fragment:"",t.toneMapping!==pn?kp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Cp("linearToOutputTexel",t.outputColorSpace),_p(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=Co(a),a=bl(a,t),a=Ol(a,t),o=Co(o),o=bl(o,t),o=Ol(o,t),a=Dl(a),o=Dl(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===xs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=d+v+a,b=d+p+o,w=Sl(s,s.VERTEX_SHADER,M),O=Sl(s,s.FRAGMENT_SHADER,b);s.attachShader(A,w),s.attachShader(A,O),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function T(I){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(A)||"",U=s.getShaderInfoLog(w)||"",Y=s.getShaderInfoLog(O)||"",H=R.trim(),V=U.trim(),W=Y.trim(),N=!0,te=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,w,O);else{let F=Tl(s,w,"vertex"),Q=Tl(s,O,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+F+`
`+Q)}else H!==""?De("WebGLProgram: Program Info Log:",H):(V===""||W==="")&&(te=!1);te&&(I.diagnostics={runnable:N,programLog:H,vertexShader:{log:V,prefix:v},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(O),g=new ki(s,A),P=Gp(s,A)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let P;this.getAttributes=function(){return P===void 0&&T(this),P};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(A,Ep)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ip++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=O,this}var Qp=0,zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ko(e),t.set(e,n)),n}},ko=class{constructor(e){this.id=Qp++,this.code=e,this.usedTimes=0}};function $p(i){return i===qn||i===gs||i===As}function em(i,e,t,n,s,r){let a=new Xi,o=new zo,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function A(g,P,_,I,R,U){let Y=I.fog,H=R.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=e.get(g.envMap||V,W),te=u[g.type],F=n.precision;g.precision!==null&&(F=n.getMaxPrecision(g.precision),F!==g.precision&&De("WebGLProgram.getParameters:",g.precision,"not supported, using",F,"instead."));let Q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$=Q!==void 0?Q.length:0,ve=0;H.morphAttributes.position!==void 0&&(ve=1),H.morphAttributes.normal!==void 0&&(ve=2),H.morphAttributes.color!==void 0&&(ve=3);let Be,K,pe,xe;if(te){let fe=gn[te];Be=fe.vertexShader,K=fe.fragmentShader}else{Be=g.vertexShader,K=g.fragmentShader;let fe=o.getVertexShaderStage(g),Ke=o.getFragmentShaderStage(g);o.update(g,fe,Ke),pe=fe.id,xe=Ke.id}let Te=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ce=R.isInstancedMesh===!0,ot=R.isBatchedMesh===!0,Oe=!!g.map,Je=!!g.matcap,Xe=!!N,Ue=Xe&&N.isPMREMTexture===!0,Pt=!!g.aoMap,ht=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,on=!!g.displacementMap,mt=!!g.emissiveMap,Ft=!!g.metalnessMap,Yt=!!g.roughnessMap,qt=g.anisotropy>0,B=g.clearcoat>0,Wt=g.diffuseRoughness>0,et=g.dispersion>0,tt=g.retroreflectivity>0,ue=g.iridescence>0,ut=g.sheen>0,be=g.transmission>0,Ie=qt&&!!g.anisotropyMap,S=B&&!!g.clearcoatMap,x=B&&!!g.clearcoatNormalMap,z=B&&!!g.clearcoatRoughnessMap,ee=Wt&&!!g.diffuseRoughnessMap,Z=ue&&!!g.iridescenceMap,se=ue&&!!g.iridescenceThicknessMap,le=ut&&!!g.sheenColorMap,q=ut&&!!g.sheenRoughnessMap,J=!!g.specularMap,ae=!!g.specularColorMap,D=!!g.specularIntensityMap,X=be&&!!g.transmissionMap,L=be&&!!g.thicknessMap,oe=!!g.gradientMap,ie=!!g.alphaMap,re=g.alphaTest>0,Se=!!g.alphaHash,ke=!!g.extensions,ne=pn;g.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ne=i.toneMapping);let we=Ue?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ze={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:Be,fragmentShader:K,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:xe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:F,batching:ot,batchingColor:ot&&R._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&R.instanceColor!==null,instancingMorph:Ce&&R.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Oe,matcap:Je,envMap:Xe,envMapMode:Xe&&N.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?we.length-1:null,envMapSize:Ue?we[0].width:null,aoMap:Pt,lightMap:ht,bumpMap:Rt,normalMap:nt,displacementMap:on,emissiveMap:mt,normalMapObjectSpace:nt&&g.normalMapType===Xc,normalMapTangentSpace:nt&&g.normalMapType===yo,packedNormalMap:nt&&g.normalMapType===yo&&$p(g.normalMap.format),metalnessMap:Ft,roughnessMap:Yt,anisotropy:qt,anisotropyMap:Ie,clearcoat:B,clearcoatMap:S,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:Wt,diffuseRoughnessMap:ee,dispersion:et,retroreflection:tt,iridescence:ue,iridescenceMap:Z,iridescenceThicknessMap:se,sheen:ut,sheenColorMap:le,sheenRoughnessMap:q,specularMap:J,specularColorMap:ae,specularIntensityMap:D,transmission:be,transmissionMap:X,thicknessMap:L,gradientMap:oe,opaque:g.transparent===!1&&g.blending===Ri&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:Se,combine:g.combine,mapUv:Oe&&m(g.map.channel),aoMapUv:Pt&&m(g.aoMap.channel),lightMapUv:ht&&m(g.lightMap.channel),bumpMapUv:Rt&&m(g.bumpMap.channel),normalMapUv:nt&&m(g.normalMap.channel),displacementMapUv:on&&m(g.displacementMap.channel),emissiveMapUv:mt&&m(g.emissiveMap.channel),metalnessMapUv:Ft&&m(g.metalnessMap.channel),roughnessMapUv:Yt&&m(g.roughnessMap.channel),anisotropyMapUv:Ie&&m(g.anisotropyMap.channel),clearcoatMapUv:S&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&m(g.sheenRoughnessMap.channel),specularMapUv:J&&m(g.specularMap.channel),specularColorMapUv:ae&&m(g.specularColorMap.channel),specularIntensityMapUv:D&&m(g.specularIntensityMap.channel),transmissionMapUv:X&&m(g.transmissionMap.channel),thicknessMapUv:L&&m(g.thicknessMap.channel),alphaMapUv:ie&&m(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(nt||qt),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!H.attributes.uv&&(Oe||ie),fog:!!Y,useFog:g.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:U.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&_.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&g.map.isVideoTexture===!0&&Ve.getTransfer(g.map.colorSpace)===We,decodeVideoTextureEmissive:mt&&g.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(g.emissiveMap.colorSpace)===We,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xt,flipSided:g.side===Bt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ke&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&g.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function v(g){let P=[];if(g.shaderID?P.push(g.shaderID):(P.push(g.customVertexShaderID),P.push(g.customFragmentShaderID)),g.defines!==void 0)for(let _ in g.defines)P.push(_),P.push(g.defines[_]);return g.isRawShaderMaterial===!1&&(p(P,g),d(P,g),P.push(i.outputColorSpace)),P.push(g.customProgramCacheKey),P.join()}function p(g,P){g.push(P.precision),g.push(P.outputColorSpace),g.push(P.envMapMode),g.push(P.envMapPMREM),g.push(P.envMapMaxLod),g.push(P.envMapSize),g.push(P.mapUv),g.push(P.alphaMapUv),g.push(P.lightMapUv),g.push(P.aoMapUv),g.push(P.bumpMapUv),g.push(P.normalMapUv),g.push(P.displacementMapUv),g.push(P.emissiveMapUv),g.push(P.metalnessMapUv),g.push(P.roughnessMapUv),g.push(P.anisotropyMapUv),g.push(P.clearcoatMapUv),g.push(P.clearcoatNormalMapUv),g.push(P.clearcoatRoughnessMapUv),g.push(P.diffuseRoughnessMapUv),g.push(P.iridescenceMapUv),g.push(P.iridescenceThicknessMapUv),g.push(P.sheenColorMapUv),g.push(P.sheenRoughnessMapUv),g.push(P.specularMapUv),g.push(P.specularColorMapUv),g.push(P.specularIntensityMapUv),g.push(P.transmissionMapUv),g.push(P.thicknessMapUv),g.push(P.combine),g.push(P.fogExp2),g.push(P.sizeAttenuation),g.push(P.morphTargetsCount),g.push(P.numSunLights),g.push(P.numDirLights),g.push(P.numPointLights),g.push(P.numSpotLights),g.push(P.numSpotLightMaps),g.push(P.numHemiLights),g.push(P.numRectAreaLights),g.push(P.numSunLightShadows),g.push(P.numDirLightShadows),g.push(P.numPointLightShadows),g.push(P.numSpotLightShadows),g.push(P.numSpotLightShadowsWithMaps),g.push(P.numLightProbes),g.push(P.numLightProbeGrids),g.push(P.shadowMapType),g.push(P.toneMapping),g.push(P.numClippingPlanes),g.push(P.numClipIntersection),g.push(P.depthPacking)}function d(g,P){a.disableAll(),P.instancing&&a.enable(0),P.instancingColor&&a.enable(1),P.instancingMorph&&a.enable(2),P.matcap&&a.enable(3),P.envMap&&a.enable(4),P.normalMapObjectSpace&&a.enable(5),P.normalMapTangentSpace&&a.enable(6),P.clearcoat&&a.enable(7),P.iridescence&&a.enable(8),P.alphaTest&&a.enable(9),P.vertexColors&&a.enable(10),P.vertexAlphas&&a.enable(11),P.vertexUv1s&&a.enable(12),P.vertexUv2s&&a.enable(13),P.vertexUv3s&&a.enable(14),P.vertexTangents&&a.enable(15),P.anisotropy&&a.enable(16),P.alphaHash&&a.enable(17),P.batching&&a.enable(18),P.dispersion&&a.enable(19),P.retroreflection&&a.enable(24),P.diffuseRoughness&&a.enable(25),P.batchingColor&&a.enable(20),P.gradientMap&&a.enable(21),P.packedNormalMap&&a.enable(22),P.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.reversedDepthBuffer&&a.enable(4),P.skinning&&a.enable(5),P.morphTargets&&a.enable(6),P.morphNormals&&a.enable(7),P.morphColors&&a.enable(8),P.premultipliedAlpha&&a.enable(9),P.shadowMapEnabled&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),P.decodeVideoTextureEmissive&&a.enable(20),P.alphaToCoverage&&a.enable(21),P.numLightProbeGrids>0&&a.enable(22),P.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let P=u[g.type],_;if(P){let I=gn[P];_=hl.clone(I.uniforms)}else _=g.uniforms;return _}function b(g,P){let _=h.get(P);return _!==void 0?++_.usedTimes:(_=new Zp(i,P,g,s),l.push(_),h.set(P,_)),_}function w(g){if(--g.usedTimes===0){let P=l.indexOf(g);l[P]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function O(g){o.remove(g)}function T(){o.dispose()}return{getParameters:A,getProgramCacheKey:v,getUniforms:M,acquireProgram:b,releaseProgram:w,releaseShaderCache:O,programs:l,dispose:T}}function tm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function El(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Il(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,A,v,p,d){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:m,material:A,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:d},i[e]=M):(M.id=u.id,M.object=u,M.geometry=m,M.material=A,M.materialVariant=a(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=p,M.group=d),e++,M}function c(u,m,A,v,p,d,M){M.reversedDepth===!0&&(p=-p);let b=o(u,m,A,v,p,d);A.transmission>0?n.push(b):A.transparent===!0?s.push(b):t.push(b)}function l(u,m,A,v,p,d){let M=o(u,m,A,v,p,d);A.transmission>0?n.unshift(M):A.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,m){t.length>1&&t.sort(u||nm),n.length>1&&n.sort(m||El),s.length>1&&s.sort(m||El)}function f(){for(let u=e,m=i.length;u<m;u++){let A=i[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function im(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Il,i.set(n,[a])):s>=r.length?(a=new Il,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new Le};break;case"SpotLight":t={position:new j,direction:new j,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function rm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var am=0;function om(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cm(i){let e=new sm,t=rm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new st,a=new st;function o(l){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let m=0,A=0,v=0,p=0,d=0,M=0,b=0,w=0,O=0,T=0,g=0,P=0,_=0,I=0;l.sort(om);for(let U=0,Y=l.length;U<Y;U++){let H=l[U],V=H.color,W=H.intensity,N=H.distance,te=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===qn?te=H.shadow.map.texture:te=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=V.r*W,f+=V.g*W,u+=V.b*W;else if(H.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(H.sh.coefficients[F],W);I++}else if(H.isSunLight){let F=e.get(H);if(F.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Q=H.shadow,$=t.get(H);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[A]=$,n.sunShadowMap[A]=te;let ve=Q.getViewportCount();for(let Be=0;Be<ve;Be++)n.sunShadowMatrix[v+Be]=Q.getMatrix(Be),n.sunShadowCascade[v+Be]=Q._cascadeData[Be];v+=ve,A++}n.sun[m]=F,m++}else if(H.isDirectionalLight){let F=e.get(H);if(F.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Q=H.shadow,$=t.get(H);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=te,n.directionalShadowMatrix[p]=H.shadow.matrix,O++}n.directional[p]=F,p++}else if(H.isSpotLight){let F=e.get(H);F.position.setFromMatrixPosition(H.matrixWorld),F.color.copy(V).multiplyScalar(W),F.distance=N,F.coneCos=Math.cos(H.angle),F.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),F.decay=H.decay,n.spot[M]=F;let Q=H.shadow;if(H.map&&(n.spotLightMap[P]=H.map,P++,Q.updateMatrices(H),H.castShadow&&_++),n.spotLightMatrix[M]=Q.matrix,H.castShadow){let $=t.get(H);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=te,g++}M++}else if(H.isRectAreaLight){let F=e.get(H);F.color.copy(V).multiplyScalar(W),F.halfWidth.set(H.width*.5,0,0),F.halfHeight.set(0,H.height*.5,0),n.rectArea[b]=F,b++}else if(H.isPointLight){let F=e.get(H);if(F.color.copy(H.color).multiplyScalar(H.intensity),F.distance=H.distance,F.decay=H.decay,H.castShadow){let Q=H.shadow,$=t.get(H);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,$.shadowCameraNear=Q.camera.near,$.shadowCameraFar=Q.camera.far,n.pointShadow[d]=$,n.pointShadowMap[d]=te,n.pointShadowMatrix[d]=H.shadow.matrix,T++}n.point[d]=F,d++}else if(H.isHemisphereLight){let F=e.get(H);F.skyColor.copy(H.color).multiplyScalar(W),F.groundColor.copy(H.groundColor).multiplyScalar(W),n.hemi[w]=F,w++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==d||R.spotLength!==M||R.rectAreaLength!==b||R.hemiLength!==w||R.numSunShadows!==A||R.numDirectionalShadows!==O||R.numPointShadows!==T||R.numSpotShadows!==g||R.numSpotMaps!==P||R.numLightProbes!==I)&&(n.sun.length=m,n.directional.length=p,n.spot.length=M,n.rectArea.length=b,n.point.length=d,n.hemi.length=w,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+P-_,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=I,R.sunLength=m,R.directionalLength=p,R.pointLength=d,R.spotLength=M,R.rectAreaLength=b,R.hemiLength=w,R.numSunShadows=A,R.numDirectionalShadows=O,R.numPointShadows=T,R.numSpotShadows=g,R.numSpotMaps=P,R.numLightProbes=I,n.version=am++)}function c(l,h){let f=0,u=0,m=0,A=0,v=0,p=0,d=h.matrixWorldInverse;for(let M=0,b=l.length;M<b;M++){let w=l[M];if(w.isSunLight){let O=n.sun[f];O.direction.setFromMatrixPosition(w.matrixWorld),O.direction.transformDirection(d),f++}else if(w.isDirectionalLight){let O=n.directional[u];O.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(d),u++}else if(w.isSpotLight){let O=n.spot[A];O.position.setFromMatrixPosition(w.matrixWorld),O.position.applyMatrix4(d),O.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(d),A++}else if(w.isRectAreaLight){let O=n.rectArea[v];O.position.setFromMatrixPosition(w.matrixWorld),O.position.applyMatrix4(d),a.identity(),r.copy(w.matrixWorld),r.premultiply(d),a.extractRotation(r),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),O.halfWidth.applyMatrix4(a),O.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let O=n.point[m];O.position.setFromMatrixPosition(w.matrixWorld),O.position.applyMatrix4(d),m++}else if(w.isHemisphereLight){let O=n.hemi[p];O.direction.setFromMatrixPosition(w.matrixWorld),O.direction.transformDirection(d),p++}}}return{setup:o,setupView:c,state:n}}function Bl(i){let e=new cm(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function lm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bl(i),e.set(s,[o])):r>=a.length?(o=new Bl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fm=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],dm=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Rl=new st,Ms=new j,Eo=new j;function pm(i,e,t){let n=new ii,s=new _e,r=new _e,a=new rt,o=new mr,c=new gr,l={},h=t.maxTextureSize,f={[Yn]:Bt,[Bt]:Yn,[Xt]:Xt},u=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:hm,fragmentShader:um}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let A=new Ct;A.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(A,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=os;let d=this.type;this.render=function(T,g,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Hc&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=os);let _=i.getRenderTarget(),I=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),U=i.state;U.setBlending(dn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let Y=d!==this.type;Y&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(V=>V.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,V=T.length;H<V;H++){let W=T[H],N=W.shadow;if(N===void 0){De("WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let te=N.getFrameExtents();s.multiply(te),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,N.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=F,N.map===null||Y===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Bi){if(W.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Mt(s.x,s.y,{format:qn,type:Vt,minFilter:ft,magFilter:ft,generateMipmaps:!1}),N.map.texture.name=W.name+".shadowMap",N.map.depthTexture=new Tn(s.x,s.y,an),N.map.depthTexture.name=W.name+".shadowMapDepth",N.map.depthTexture.format=wn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=at,N.map.depthTexture.magFilter=at}else W.isPointLight?(N.map=new Ps(s.x),N.map.depthTexture=new ns(s.x,rn)):(N.map=new Mt(s.x,s.y),N.map.depthTexture=new Tn(s.x,s.y,rn)),N.map.depthTexture.name=W.name+".shadowMap",N.map.depthTexture.format=wn,this.type===os?(N.map.depthTexture.compareFunction=F?vo:Mo,N.map.depthTexture.minFilter=ft,N.map.depthTexture.magFilter=ft):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=at,N.map.depthTexture.magFilter=at);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();W.isPointLight!==!0&&N.updateMatrices(W,P);let $=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:P.layers;for(let ve=0;ve<Q;ve++){let Be=N.getCamera(ve);if(W.isPointLight){let K=N.camera,pe=N.matrix,xe=W.distance||K.far;xe!==K.far&&(K.far=xe,K.updateProjectionMatrix()),Ms.setFromMatrixPosition(W.matrixWorld),K.position.copy(Ms),Eo.copy(K.position),Eo.add(fm[ve]),K.up.copy(dm[ve]),K.lookAt(Eo),K.updateMatrixWorld(),pe.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Rl.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Rl,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(N.map),i.clear());let K=N.getViewport(ve);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),U.viewport(a)}n=N.getFrustum(ve),w(g,P,Be,W,$,this.type)}N.isPointLightShadow!==!0&&this.type===Bi&&M(N,P),N.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(_,I,R)};function M(T,g){let P=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mt(s.x,s.y,{format:qn,type:Vt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(g,null,P,u,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(g,null,P,m,v,null)}function b(T,g,P,_){let I=null,R=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)I=R;else if(I=P.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=I.uuid,Y=g.uuid,H=l[U];H===void 0&&(H={},l[U]=H);let V=H[Y];V===void 0&&(V=I.clone(),H[Y]=V,g.addEventListener("dispose",O)),I=V}if(I.visible=g.visible,I.wireframe=g.wireframe,_===Bi?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:f[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,P.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=P}return I}function w(T,g,P,_,I,R){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&R===Bi)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let H=e.update(T),V=T.material;if(Array.isArray(V)){let W=H.groups;for(let N=0,te=W.length;N<te;N++){let F=W[N],Q=V[F.materialIndex];if(Q&&Q.visible){let $=b(T,Q,_,R);T.onBeforeShadow(i,T,g,P,H,$,F),i.renderBufferDirect(P,null,H,$,T,F),T.onAfterShadow(i,T,g,P,H,$,F)}}}else if(V.visible){let W=b(T,V,_,R);T.onBeforeShadow(i,T,g,P,H,W,null),i.renderBufferDirect(P,null,H,W,T,null),T.onAfterShadow(i,T,g,P,H,W,null)}}let Y=T.children;for(let H=0,V=Y.length;H<V;H++)w(Y[H],g,P,_,I,R)}function O(T){T.target.removeEventListener("dispose",O);for(let P in l){let _=l[P],I=T.target.uuid;I in _&&(_[I].dispose(),delete _[I])}}}function mm(i,e){function t(){let D=!1,X=new rt,L=null,oe=new rt(0,0,0,0);return{setMask:function(ie){L!==ie&&!D&&(i.colorMask(ie,ie,ie,ie),L=ie)},setLocked:function(ie){D=ie},setClear:function(ie,re,Se,ke,ne){ne===!0&&(ie*=ke,re*=ke,Se*=ke),X.set(ie,re,Se,ke),oe.equals(X)===!1&&(i.clearColor(ie,re,Se,ke),oe.copy(X))},reset:function(){D=!1,L=null,oe.set(-1,0,0,0)}}}function n(){let D=!1,X=!1,L=null,oe=null,ie=null;return{setReversed:function(re){if(X!==re){let Se=e.get("EXT_clip_control");re?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),X=re;let ke=ie;ie=null,this.setClear(ke)}},getReversed:function(){return X},setTest:function(re){re?me(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(re){L!==re&&!D&&(i.depthMask(re),L=re)},setFunc:function(re){if(X&&(re=ol[re]),oe!==re){switch(re){case Zs:i.depthFunc(i.NEVER);break;case Qs:i.depthFunc(i.ALWAYS);break;case $s:i.depthFunc(i.LESS);break;case wi:i.depthFunc(i.LEQUAL);break;case er:i.depthFunc(i.EQUAL);break;case tr:i.depthFunc(i.GEQUAL);break;case nr:i.depthFunc(i.GREATER);break;case ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=re}},setLocked:function(re){D=re},setClear:function(re){ie!==re&&(ie=re,X&&(re=1-re),i.clearDepth(re))},reset:function(){D=!1,L=null,oe=null,ie=null,X=!1}}}function s(){let D=!1,X=null,L=null,oe=null,ie=null,re=null,Se=null,ke=null,ne=null;return{setTest:function(we){D||(we?me(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(we){X!==we&&!D&&(i.stencilMask(we),X=we)},setFunc:function(we,ze,fe){(L!==we||oe!==ze||ie!==fe)&&(i.stencilFunc(we,ze,fe),L=we,oe=ze,ie=fe)},setOp:function(we,ze,fe){(re!==we||Se!==ze||ke!==fe)&&(i.stencilOp(we,ze,fe),re=we,Se=ze,ke=fe)},setLocked:function(we){D=we},setClear:function(we){ne!==we&&(i.clearStencil(we),ne=we)},reset:function(){D=!1,X=null,L=null,oe=null,ie=null,re=null,Se=null,ke=null,ne=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,A=[],v=null,p=!1,d=null,M=null,b=null,w=null,O=null,T=null,g=null,P=new Le(0,0,0),_=0,I=!1,R=null,U=null,Y=null,H=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,te=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=te>=1):F.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=te>=2);let Q=null,$={},ve=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),K=new rt().fromArray(ve),pe=new rt().fromArray(Be);function xe(D,X,L,oe){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(D,re),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<L;Se++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(X+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let Te={};Te[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(wi),Rt(!1),nt(Qa),me(i.CULL_FACE),Pt(dn);function me(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ce(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function ot(D,X){return u[D]!==X?(i.bindFramebuffer(D,X),u[D]=X,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=X),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Oe(D,X){let L=A,oe=!1;if(D){L=m.get(X),L===void 0&&(L=[],m.set(X,L));let ie=D.textures;if(L.length!==ie.length||L[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Se=ie.length;re<Se;re++)L[re]=i.COLOR_ATTACHMENT0+re;L.length=ie.length,oe=!0}}else L[0]!==i.BACK&&(L[0]=i.BACK,oe=!0);oe&&i.drawBuffers(L)}function Je(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Xe={[bn]:i.FUNC_ADD,[Ec]:i.FUNC_SUBTRACT,[Ic]:i.FUNC_REVERSE_SUBTRACT};Xe[Bc]=i.MIN,Xe[Rc]=i.MAX;let Ue={[Cc]:i.ZERO,[ri]:i.ONE,[zc]:i.SRC_COLOR,[ls]:i.SRC_ALPHA,[Nc]:i.SRC_ALPHA_SATURATE,[Uc]:i.DST_COLOR,[_c]:i.DST_ALPHA,[kc]:i.ONE_MINUS_SRC_COLOR,[hs]:i.ONE_MINUS_SRC_ALPHA,[Gc]:i.ONE_MINUS_DST_COLOR,[jc]:i.ONE_MINUS_DST_ALPHA,[Vc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Fc]:i.CONSTANT_ALPHA,[Yc]:i.ONE_MINUS_CONSTANT_ALPHA};function Pt(D,X,L,oe,ie,re,Se,ke,ne,we){if(D===dn){p===!0&&(Ce(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),D!==cs){if(D!==d||we!==I){if((M!==bn||O!==bn)&&(i.blendEquation(i.FUNC_ADD),M=bn,O=bn),we)switch(D){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFunc(i.ONE,i.ONE);break;case eo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case to:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",D);break}else switch(D){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eo:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case to:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",D);break}b=null,w=null,T=null,g=null,P.set(0,0,0),_=0,d=D,I=we}return}ie=ie||X,re=re||L,Se=Se||oe,(X!==M||ie!==O)&&(i.blendEquationSeparate(Xe[X],Xe[ie]),M=X,O=ie),(L!==b||oe!==w||re!==T||Se!==g)&&(i.blendFuncSeparate(Ue[L],Ue[oe],Ue[re],Ue[Se]),b=L,w=oe,T=re,g=Se),(ke.equals(P)===!1||ne!==_)&&(i.blendColor(ke.r,ke.g,ke.b,ne),P.copy(ke),_=ne),d=D,I=!1}function ht(D,X){D.side===Xt?Ce(i.CULL_FACE):me(i.CULL_FACE);let L=D.side===Bt;X&&(L=!L),Rt(L),D.blending===Ri&&D.transparent===!1?Pt(dn):Pt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let oe=D.stencilWrite;o.setTest(oe),oe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),mt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function nt(D){D!==Oc?(me(i.CULL_FACE),D!==U&&(D===Qa?i.cullFace(i.BACK):D===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),U=D}function on(D){D!==Y&&(N&&i.lineWidth(D),Y=D)}function mt(D,X,L){D?(me(i.POLYGON_OFFSET_FILL),(H!==X||V!==L)&&(H=X,V=L,a.getReversed()&&(X=-X,L=-L),i.polygonOffset(X,L))):Ce(i.POLYGON_OFFSET_FILL)}function Ft(D){D?me(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Yt(D){D===void 0&&(D=i.TEXTURE0+W-1),Q!==D&&(i.activeTexture(D),Q=D)}function qt(D,X,L){L===void 0&&(Q===null?L=i.TEXTURE0+W-1:L=Q);let oe=$[L];oe===void 0&&(oe={type:void 0,texture:void 0},$[L]=oe),(oe.type!==D||oe.texture!==X)&&(Q!==L&&(i.activeTexture(L),Q=L),i.bindTexture(D,X||Te[D]),oe.type=D,oe.texture=X)}function B(){let D=$[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Wt(){try{i.compressedTexImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function et(){try{i.compressedTexImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function tt(){try{i.texSubImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function ue(){try{i.texSubImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function Ie(){try{i.texStorage2D(...arguments)}catch(D){He("WebGLState:",D)}}function S(){try{i.texStorage3D(...arguments)}catch(D){He("WebGLState:",D)}}function x(){try{i.texImage2D(...arguments)}catch(D){He("WebGLState:",D)}}function z(){try{i.texImage3D(...arguments)}catch(D){He("WebGLState:",D)}}function ee(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function Z(D,X){f[D]!==X&&(i.pixelStorei(D,X),f[D]=X)}function se(D){K.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function le(D){pe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function q(D,X){let L=l.get(X);L===void 0&&(L=new WeakMap,l.set(X,L));let oe=L.get(D);oe===void 0&&(oe=i.getUniformBlockIndex(X,D.name),i.uniformBlockBinding(X,oe,oe),L.set(D,oe))}function J(D,X,L){let ie=l.get(X).get(D);c[ie]!==L&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,L),c[ie]=L)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,$={},u={},c={},m=new WeakMap,A=[],v=null,p=!1,d=null,M=null,b=null,w=null,O=null,T=null,g=null,P=new Le(0,0,0),_=0,I=!1,R=null,U=null,Y=null,H=null,V=null,K.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ce,bindFramebuffer:ot,drawBuffers:Oe,useProgram:Je,setBlending:Pt,setMaterial:ht,setFlipSided:Rt,setCullFace:nt,setLineWidth:on,setPolygonOffset:mt,setScissorTest:Ft,activeTexture:Yt,bindTexture:qt,unbindTexture:B,compressedTexImage2D:Wt,compressedTexImage3D:et,texImage2D:x,texImage3D:z,pixelStorei:Z,getParameter:ee,updateUBOMapping:q,uniformBlockBinding:J,texStorage2D:Ie,texStorage3D:S,texSubImage2D:tt,texSubImage3D:ue,compressedTexSubImage2D:ut,compressedTexSubImage3D:be,scissor:se,viewport:le,reset:ae}}function gm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,f=new Set,u,m=new WeakMap,A=new Set,v=new FinalizationRegistry(S=>A.delete(S)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(S,x){return p?new OffscreenCanvas(S,x):Ji("canvas")}function M(S,x,z){let ee=1,Z=Ie(S);if((Z.width>z||Z.height>z)&&(ee=z/Math.max(Z.width,Z.height)),ee<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let se=Math.floor(ee*Z.width),le=Math.floor(ee*Z.height);u===void 0&&(u=d(se,le));let q=x?d(se,le):u;return q.width=se,q.height=le,q.getContext("2d").drawImage(S,0,0,se,le),De("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+se+"x"+le+")."),q}else return"data"in S&&De("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),S;return S}function b(S){return S.generateMipmaps}function w(S){i.generateMipmap(S)}function O(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(S,x,z,ee,Z,se=!1){if(S!==null){if(i[S]!==void 0)return i[S];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let le;ee&&(le=e.get("EXT_texture_norm16"),le||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8),z===i.UNSIGNED_SHORT&&le&&(q=le.R16_EXT),z===i.SHORT&&le&&(q=le.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),x===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8),z===i.UNSIGNED_SHORT&&le&&(q=le.RG16_EXT),z===i.SHORT&&le&&(q=le.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&le&&(q=le.RGB16_EXT),z===i.SHORT&&le&&(q=le.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let J=se?qi:Ve.getTransfer(Z);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=J===We?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&le&&(q=le.RGBA16_EXT),z===i.SHORT&&le&&(q=le.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(S,x){let z;return S?x===null||x===rn||x===oi?z=i.DEPTH24_STENCIL8:x===an?z=i.DEPTH32F_STENCIL8:x===zi&&(z=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===rn||x===oi?z=i.DEPTH_COMPONENT24:x===an?z=i.DEPTH_COMPONENT32F:x===zi&&(z=i.DEPTH_COMPONENT16),z}function P(S,x){return b(S)===!0||S.isFramebufferTexture&&S.minFilter!==at&&S.minFilter!==ft?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function _(S){let x=new WeakRef(S);n.get(S).__ref=x,A.add(x),v.register(S,x,x)}function I(S){let x=n.get(S).__ref;x!==void 0&&(A.delete(x),v.unregister(x))}function R(S){Y(S.target)}function U(S){H(S.target)}function Y(S){S.removeEventListener("dispose",R),I(S),W(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&f.delete(S)}function H(S){S.removeEventListener("dispose",U),I(S),te(S)}function V(){for(let S of A){let x=S.deref();x!==void 0&&(x.isRenderTarget===!0?H(x):Y(x))}A.clear(),f.clear()}function W(S){let x=n.get(S);if(x.__webglInit===void 0)return;let z=S.source,ee=m.get(z);if(ee){let Z=ee[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&N(S),Object.keys(ee).length===0&&m.delete(z)}n.remove(S)}function N(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let z=S.source,ee=m.get(z);delete ee[x.__cacheKey],a.memory.textures--}function te(S){let x=n.get(S);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=S.depthTexture;if(z&&z.renderTarget===S&&Y(z),S.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let se=0;se<x.__webglFramebuffer[Z].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[Z][se]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ee=S.textures;for(let Z=0,se=ee.length;Z<se;Z++){let le=n.get(ee[Z]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(ee[Z])}n.remove(S)}let F=0;function Q(){F=0}function $(){return F}function ve(S){F=S}function Be(){let S=F;return S>=s.maxTextures&&De("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,S}function K(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.mipmapsAutoUpdate),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function pe(S,x){let z=n.get(S);if(S.isVideoTexture&&ut(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&z.__version!==S.version){let ee=S.image;if(ee===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(z,S,x);return}}else S.isExternalTexture&&(z.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function xe(S,x){let z=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){ht(z,S,x);return}else S.isExternalTexture&&(z.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Te(S,x){let z=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){ht(z,S,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function me(S,x){let z=n.get(S);if(S.version>0&&z.__version!==S.version){Rt(z,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let Ce={[sr]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[rr]:i.MIRRORED_REPEAT},ot={[at]:i.NEAREST,[Jc]:i.NEAREST_MIPMAP_NEAREST,[us]:i.NEAREST_MIPMAP_LINEAR,[ft]:i.LINEAR,[Ir]:i.LINEAR_MIPMAP_NEAREST,[Zt]:i.LINEAR_MIPMAP_LINEAR},Oe={[Qc]:i.NEVER,[Po]:i.ALWAYS,[$c]:i.LESS,[Mo]:i.LEQUAL,[el]:i.EQUAL,[vo]:i.GEQUAL,[tl]:i.GREATER,[nl]:i.NOTEQUAL};function Je(S,x){if(x.type===an&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===ft||x.magFilter===Ir||x.magFilter===us||x.magFilter===Zt||x.minFilter===ft||x.minFilter===Ir||x.minFilter===us||x.minFilter===Zt)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Ce[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ce[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ce[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ot[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ot[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Oe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===at||x.minFilter!==us&&x.minFilter!==Zt||x.type===an&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Xe(S,x){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",R),_(x));let ee=x.source,Z=m.get(ee);Z===void 0&&(Z={},m.set(ee,Z));let se=K(x);if(se!==S.__cacheKey){Z[se]===void 0&&(Z[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[se].usedTimes++;let le=Z[S.__cacheKey];le!==void 0&&(Z[S.__cacheKey].usedTimes--,le.usedTimes===0&&N(x)),S.__cacheKey=se,S.__webglTexture=Z[se].texture}return z}function Ue(S,x,z){return Math.floor(Math.floor(S/z)/x)}function Pt(S,x,z,ee){let se=S.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,ee,x.data);else{se.sort((D,X)=>D.start-X.start);let le=0;for(let D=1;D<se.length;D++){let X=se[le],L=se[D],oe=X.start+X.count,ie=Ue(L.start,x.width,4),re=Ue(X.start,x.width,4);L.start<=oe+1&&ie===re&&Ue(L.start+L.count-1,x.width,4)===ie?X.count=Math.max(X.count,L.start+L.count-X.start):(++le,se[le]=L)}se.length=le+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let D=0,X=se.length;D<X;D++){let L=se[D],oe=Math.floor(L.start/4),ie=Math.ceil(L.count/4),re=oe%x.width,Se=Math.floor(oe/x.width),ke=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(i.TEXTURE_2D,0,re,Se,ke,ne,z,ee,x.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function ht(S,x,z){let ee=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ee=i.TEXTURE_3D);let Z=Xe(S,x),se=x.source;t.bindTexture(ee,S.__webglTexture,i.TEXTURE0+z);let le=n.get(se);if(se.version!==le.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=Ve.getPrimaries(Ve.workingColorSpace),we=x.colorSpace===Dn?null:Ve.getPrimaries(x.colorSpace),ze=x.colorSpace===Dn||ne===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=M(x.image,!1,s.maxTextureSize);J=be(x,J);let ae=r.convert(x.format,x.colorSpace),D=r.convert(x.type),X=T(x.internalFormat,ae,D,x.normalized,x.colorSpace,x.isVideoTexture);Je(ee,x);let L,oe=x.mipmaps,ie=x.isVideoTexture!==!0,re=le.__version===void 0||Z===!0,Se=se.dataReady,ke=P(x,J);if(x.isDepthTexture)X=g(x.format===On,x.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,X,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,X,J.width,J.height,0,ae,D,null));else if(x.isDataTexture)if(oe.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,ke,X,oe[0].width,oe[0].height);for(let ne=0,we=oe.length;ne<we;ne++)L=oe[ne],ie?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,L.width,L.height,ae,D,L.data):t.texImage2D(i.TEXTURE_2D,ne,X,L.width,L.height,0,ae,D,L.data);x.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,ke,X,J.width,J.height),Se&&Pt(x,J,ae,D)):t.texImage2D(i.TEXTURE_2D,0,X,J.width,J.height,0,ae,D,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,X,oe[0].width,oe[0].height,J.depth);for(let ne=0,we=oe.length;ne<we;ne++)if(L=oe[ne],x.format!==Lt)if(ae!==null)if(ie){if(Se)if(x.layerUpdates.size>0){let ze=Do(L.width,L.height,x.format,x.type);for(let fe of x.layerUpdates){let Ke=L.data.subarray(fe*ze/L.data.BYTES_PER_ELEMENT,(fe+1)*ze/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,fe,L.width,L.height,1,ae,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,L.width,L.height,J.depth,ae,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,X,L.width,L.height,J.depth,0,L.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,L.width,L.height,J.depth,ae,D,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,X,L.width,L.height,J.depth,0,ae,D,L.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,ke,X,oe[0].width,oe[0].height);for(let ne=0,we=oe.length;ne<we;ne++)L=oe[ne],x.format!==Lt?ae!==null?ie?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,L.width,L.height,ae,L.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,X,L.width,L.height,0,L.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,L.width,L.height,ae,D,L.data):t.texImage2D(i.TEXTURE_2D,ne,X,L.width,L.height,0,ae,D,L.data)}else if(x.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ke,X,J.width,J.height,J.depth),Se)if(x.layerUpdates.size>0){let ne=Do(J.width,J.height,x.format,x.type);for(let we of x.layerUpdates){let ze=J.data.subarray(we*ne/J.data.BYTES_PER_ELEMENT,(we+1)*ne/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,J.width,J.height,1,ae,D,ze)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,D,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,J.width,J.height,J.depth,0,ae,D,J.data);else if(x.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,ke,X,J.width,J.height,J.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,D,J.data)):t.texImage3D(i.TEXTURE_3D,0,X,J.width,J.height,J.depth,0,ae,D,J.data);else if(x.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,ke,X,J.width,J.height);else{let ne=J.width,we=J.height;for(let ze=0;ze<ke;ze++)t.texImage2D(i.TEXTURE_2D,ze,X,ne,we,0,ae,D,null),ne>>=1,we>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),J.parentNode!==ne){ne.appendChild(J),f.add(x),ne.onpaint=we=>{let ze=we.changedElements;for(let fe of f)ze.includes(fe.image)&&(fe.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let ze=i.RGBA,fe=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ze,fe,Ke,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ie&&re){let ne=Ie(oe[0]);t.texStorage2D(i.TEXTURE_2D,ke,X,ne.width,ne.height)}for(let ne=0,we=oe.length;ne<we;ne++)L=oe[ne],ie?Se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ae,D,L):t.texImage2D(i.TEXTURE_2D,ne,X,ae,D,L);x.generateMipmaps=!1}else if(ie){if(re){let ne=Ie(J);t.texStorage2D(i.TEXTURE_2D,ke,X,ne.width,ne.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,D,J)}else t.texImage2D(i.TEXTURE_2D,0,X,ae,D,J);b(x)&&x.mipmapsAutoUpdate===!0&&w(ee),le.__version=se.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Rt(S,x,z){if(x.image.length!==6)return;let ee=Xe(S,x),Z=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+z);let se=n.get(Z);if(Z.version!==se.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);let le=Ve.getPrimaries(Ve.workingColorSpace),q=x.colorSpace===Dn?null:Ve.getPrimaries(x.colorSpace),J=x.colorSpace===Dn||le===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=x.isCompressedTexture||x.image[0].isCompressedTexture,D=x.image[0]&&x.image[0].isDataTexture,X=[];for(let fe=0;fe<6;fe++)!ae&&!D?X[fe]=M(x.image[fe],!0,s.maxCubemapSize):X[fe]=D?x.image[fe].image:x.image[fe],X[fe]=be(x,X[fe]);let L=X[0],oe=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),re=T(x.internalFormat,oe,ie,x.normalized,x.colorSpace),Se=x.isVideoTexture!==!0,ke=se.__version===void 0||ee===!0,ne=Z.dataReady,we=P(x,L);Je(i.TEXTURE_CUBE_MAP,x);let ze;if(x.isDepthTexture){if(re=g(x.format===On,x.type),ke)if(Se)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,L.width,L.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,re,L.width,L.height,0,oe,ie,null)}else if(ae){Se&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,re,L.width,L.height);for(let fe=0;fe<6;fe++){ze=X[fe].mipmaps;for(let Ke=0;Ke<ze.length;Ke++){let gt=ze[Ke];x.format!==Lt?oe!==null?Se?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,0,0,gt.width,gt.height,oe,gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,re,gt.width,gt.height,0,gt.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,0,0,gt.width,gt.height,oe,ie,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke,re,gt.width,gt.height,0,oe,ie,gt.data)}}}else{if(ze=x.mipmaps,Se&&ke){ze.length>0&&we++;let fe=Ie(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,re,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(D){Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,X[fe].width,X[fe].height,oe,ie,X[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,re,X[fe].width,X[fe].height,0,oe,ie,X[fe].data);for(let Ke=0;Ke<ze.length;Ke++){let En=ze[Ke].image[fe].image;Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,0,0,En.width,En.height,oe,ie,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,re,En.width,En.height,0,oe,ie,En.data)}}else{Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,oe,ie,X[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,re,oe,ie,X[fe]);for(let Ke=0;Ke<ze.length;Ke++){let gt=ze[Ke];Se?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,0,0,oe,ie,gt.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ke+1,re,oe,ie,gt.image[fe])}}}b(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),se.__version=Z.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function nt(S,x,z,ee,Z,se){let le=r.convert(z.format,z.colorSpace),q=r.convert(z.type),J=T(z.internalFormat,le,q,z.normalized,z.colorSpace),ae=n.get(x),D=n.get(z);if(D.__renderTarget=x,!ae.__hasExternalTextures){let X=Math.max(1,x.width>>se),L=Math.max(1,x.height>>se);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,se,J,X,L,x.depth,0,le,q,null):t.texImage2D(Z,se,J,X,L,0,le,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,Z,D.__webglTexture,0,tt(x)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,Z,D.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function on(S,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let ee=x.depthTexture,Z=ee&&ee.isDepthTexture?ee.type:null,se=g(x.stencilBuffer,Z),le=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),se,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,S)}else{let ee=x.textures;for(let Z=0;Z<ee.length;Z++){let se=ee[Z],le=r.convert(se.format,se.colorSpace),q=r.convert(se.type),J=T(se.internalFormat,le,q,se.normalized,se.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(x),J,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(S,x,z){let ee=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(x.depthTexture);Z.__renderTarget=x;let se=ee?x.depthTexture.image[0]:x.depthTexture.image;(!Z.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),ee?me(x.depthTexture,0):pe(x.depthTexture,0);let le=Z.__webglTexture,q=tt(x),J=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ae=x.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===wn)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,le,0);else if(x.depthTexture.format===On)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,le,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(S){let x=n.get(S),z=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let ee=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ee){let Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ee.removeEventListener("dispose",Z)};ee.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=ee}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let ee=0;ee<6;ee++)mt(x.__webglFramebuffer[ee],S,ee);else S.texture.mipmaps.length>0?mt(x.__webglFramebuffer[0],S,0):mt(x.__webglFramebuffer,S,0);else if(z){x.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ee]),x.__webglDepthbuffer[ee]===void 0)x.__webglDepthbuffer[ee]=i.createRenderbuffer(),on(x.__webglDepthbuffer[ee],S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),on(x.__webglDepthbuffer,S,!1);else{let Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(S,x,z){let ee=n.get(S);x!==void 0&&nt(ee.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ft(S)}function qt(S){let x=S.texture,z=n.get(S),ee=n.get(x);S.addEventListener("dispose",U),_(S);let Z=S.textures,se=S.isWebGLCubeRenderTarget===!0,le=Z.length>1;if(le||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=x.version,a.memory.textures++),se){z.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){z.__webglFramebuffer[q]=[];for(let J=0;J<x.mipmaps.length;J++)z.__webglFramebuffer[q][J]=i.createFramebuffer()}else z.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)z.__webglFramebuffer[q]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(le)for(let q=0,J=Z.length;q<J;q++){let ae=n.get(Z[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&ue(S)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let q=0;q<Z.length;q++){let J=Z[q];z.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[q]);let ae=r.convert(J.format,J.colorSpace),D=r.convert(J.type),X=T(J.internalFormat,ae,D,J.normalized,J.colorSpace,S.isXRRenderTarget===!0),L=tt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,X,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,z.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),on(z.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Je(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)nt(z.__webglFramebuffer[q][J],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else nt(z.__webglFramebuffer[q],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);b(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(le){for(let q=0,J=Z.length;q<J;q++){let ae=Z[q],D=n.get(ae),X=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(X=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,D.__webglTexture),Je(X,ae),nt(z.__webglFramebuffer,S,ae,i.COLOR_ATTACHMENT0+q,X,0),b(ae)&&w(X)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(q=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,ee.__webglTexture),Je(q,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)nt(z.__webglFramebuffer[J],S,x,i.COLOR_ATTACHMENT0,q,J);else nt(z.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,q,0);b(x)?w(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&Ft(S)}function B(S){let x=S.textures;for(let z=0,ee=x.length;z<ee;z++){let Z=x[z];if(b(Z)&&Z.mipmapsAutoUpdate===!0){let se=O(S),le=n.get(Z).__webglTexture;t.bindTexture(se,le),w(se),t.unbindTexture()}}}let Wt=[];function et(S){if(S.samples>0){if(ue(S)===!1){let x=S.textures,z=S.width,ee=S.height,Z=i.COLOR_BUFFER_BIT,se=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(S),q=x.length>1;if(q)for(let ae=0;ae<x.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<x.length;ae++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let D=n.get(x[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,z,ee,0,0,z,ee,Z,i.NEAREST),c===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+ae),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Wt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<x.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);let D=n.get(x[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&c){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function tt(S){return Math.min(s.maxSamples,S.samples)}function ue(S){let x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ut(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function be(S,x){let z=S.colorSpace,ee=S.format,Z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||z!==ti&&z!==Dn&&(Ve.getTransfer(z)===We?(ee!==Lt||Z!==Nt)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",z)),x}function Ie(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=Be,this.resetTextureUnits=Q,this.getTextureUnits=$,this.setTextureUnits=ve,this.setTexture2D=pe,this.setTexture2DArray=xe,this.setTexture3D=Te,this.setTextureCube=me,this.rebindTextures=Yt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=ue,this.dispose=V}function Am(i,e){function t(n,s=Dn){let r,a=Ve.getTransfer(s);if(n===Nt)return i.UNSIGNED_BYTE;if(n===Rr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===po)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uo)return i.BYTE;if(n===fo)return i.SHORT;if(n===zi)return i.UNSIGNED_SHORT;if(n===Br)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Vt)return i.HALF_FLOAT;if(n===go)return i.ALPHA;if(n===Ao)return i.RGB;if(n===Lt)return i.RGBA;if(n===wn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===xo)return i.RED;if(n===zr)return i.RED_INTEGER;if(n===qn)return i.RG;if(n===kr)return i.RG_INTEGER;if(n===_r)return i.RGBA_INTEGER;if(n===fs||n===ds||n===ps||n===ms)if(a===We)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ds)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ms)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===Ur||n===Gr||n===Nr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ur)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vr||n===Lr||n===Fr||n===Yr||n===qr||n===gs||n===Wr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vr||n===Lr)return a===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fr)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gs)return r.COMPRESSED_RG11_EAC;if(n===Wr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jr||n===Kr||n===Xr||n===Zr||n===Qr||n===$r||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jr)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kr)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xr)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zr)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qr)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$r)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ea)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===na)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ia)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sa)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ra)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===aa)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ca||n===la||n===ha)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ca)return a===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ua||n===fa||n===As||n===da)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===As)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ym=`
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

}`,_o=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new is(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:xm,fragmentShader:ym,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jo=class extends hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,A=null,v=typeof XRWebGLBinding<"u",p=new _o,d={},M=t.getContextAttributes(),b=null,w=null,O=[],T=[],g=new _e,P=null,_=null,I=new _t;I.viewport=new rt;let R=new _t;R.viewport=new rt;let U=[I,R],Y=new Dr,H=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pe=O[K];return pe===void 0&&(pe=new Oi,O[K]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(K){let pe=O[K];return pe===void 0&&(pe=new Oi,O[K]=pe),pe.getGripSpace()},this.getHand=function(K){let pe=O[K];return pe===void 0&&(pe=new Oi,O[K]=pe),pe.getHandSpace()};function W(K){let pe=T.indexOf(K.inputSource);if(pe===-1)return;let xe=O[pe];xe!==void 0&&(xe.update(K.inputSource,K.frame,l||a),xe.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",te);for(let K=0;K<O.length;K++){let pe=T[K];pe!==null&&(T[K]=null,O[K].disconnect(pe))}H=null,V=null,p.reset();for(let K in d)delete d[K];if(e.setRenderTarget(b),m=null,u=null,f=null,s=null,w=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(g.width,g.height,!1),_!==null){let K=_.camera;K.fov=_.fov,K.zoom=_.zoom,K.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",N),s.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Te=null,me=null;M.depth&&(me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=M.stencil?On:wn,Te=M.stencil?oi:rn);let Ce={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Mt(u.textureWidth,u.textureHeight,{format:Lt,type:Nt,depthTexture:new Tn(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Mt(m.framebufferWidth,m.framebufferHeight,{format:Lt,type:Nt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(K){for(let pe=0;pe<K.removed.length;pe++){let xe=K.removed[pe],Te=T.indexOf(xe);Te>=0&&(T[Te]=null,O[Te].disconnect(xe))}for(let pe=0;pe<K.added.length;pe++){let xe=K.added[pe],Te=T.indexOf(xe);if(Te===-1){for(let Ce=0;Ce<O.length;Ce++)if(Ce>=T.length){T.push(xe),Te=Ce;break}else if(T[Ce]===null){T[Ce]=xe,Te=Ce;break}if(Te===-1)break}let me=O[Te];me&&me.connect(xe)}}function F(K,pe){pe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pe=K.near,xe=K.far;p.texture!==null&&(p.depthNear>0&&(pe=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),Y.near=R.near=I.near=pe,Y.far=R.far=I.far=xe,(H!==Y.near||V!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),H=Y.near,V=Y.far),Y.layers.mask=K.layers.mask|6,I.layers.mask=Y.layers.mask&-5,R.layers.mask=Y.layers.mask&-3;let Te=K.parent,me=Y.cameras;F(Y,Te);for(let Ce=0;Ce<me.length;Ce++)F(me[Ce],Te);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),_===null&&K.isPerspectiveCamera&&(_={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,Y,Te)};function Q(K,pe,xe){xe===null?K.matrix.copy(pe.matrixWorld):(K.matrix.copy(xe.matrixWorld),K.matrix.invert(),K.matrix.multiply(pe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pe.projectionMatrix),K.projectionMatrixInverse.copy(pe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=or*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(K){return d[K]};let $=null;function ve(K,pe){if(h=pe.getViewerPose(l||a),A=pe,h!==null){let xe=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Te=!1;xe.length!==Y.cameras.length&&(Y.cameras.length=0,Te=!0);for(let Oe=0;Oe<xe.length;Oe++){let Je=xe[Oe],Xe=null;if(m!==null)Xe=m.getViewport(Je);else{let Pt=f.getViewSubImage(u,Je);Xe=Pt.viewport,Oe===0&&(e.setRenderTargetTextures(w,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(w))}let Ue=U[Oe];Ue===void 0&&(Ue=new _t,Ue.layers.enable(Oe),Ue.viewport=new rt,U[Oe]=Ue),Ue.matrix.fromArray(Je.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Je.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Oe===0&&(Y.matrix.copy(Ue.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Te===!0&&Y.cameras.push(Ue)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Oe=f.getDepthInformation(xe[0]);Oe&&Oe.isValid&&Oe.texture&&p.init(Oe,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Oe=0;Oe<xe.length;Oe++){let Je=xe[Oe].camera;if(Je){let Xe=d[Je];Xe||(Xe=new is,d[Je]=Xe);let Ue=f.getCameraImage(Je);Xe.sourceTexture=Ue}}}}for(let xe=0;xe<O.length;xe++){let Te=T[xe],me=O[xe];Te!==null&&me!==void 0&&me.update(Te,pe,l||a)}$&&$(K,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),A=null}let Be=new Cl;Be.setAnimationLoop(ve),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},Mm=new st,Fl=new Ee;Fl.set(-1,0,0,0,1,0,0,0,1);function vm(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,To(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,M,b,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,w)):d.isMeshMatcapMaterial?(r(p,d),A(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,M,b):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Bt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Bt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=e.get(d),b=M.envMap,w=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Fl),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,M,b){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=b*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Bt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pm(i,e,t,n){let s={},r={};function a(M,b){let w=b.program;n.uniformBlockBinding(M,w,s[M.id])}function o(M,b){let w=s[M.id];w===void 0&&(A(M),w=c(M),s[M.id]=w,M.addEventListener("dispose",p));let O=b.program;n.updateUBOMapping(M,O);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let b=i.createBuffer(),w=M.__size,O=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,O),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(M){let b=s[M.id],w=M.uniforms,O=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,g=w.length;T<g;T++){let P=w[T];if(Array.isArray(P))for(let _=0,I=P.length;_<I;_++)h(P[_],T,_,O);else h(P,T,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,w,O){if(u(M,b,w,O)===!0){let T=M.__offset,g=M.value;if(Array.isArray(g)){let P=0;for(let _=0;_<g.length;_++){let I=g[_],R=v(I,!0);f(I,M.__data,P),P+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function f(M,b,w){typeof M=="number"||typeof M=="boolean"?b[w]=M:M.isMatrix3?(b[w]=M.elements[0],b[w+1]=M.elements[1],b[w+2]=M.elements[2],b[w+3]=0,b[w+4]=M.elements[3],b[w+5]=M.elements[4],b[w+6]=M.elements[5],b[w+7]=0,b[w+8]=M.elements[6],b[w+9]=M.elements[7],b[w+10]=M.elements[8],b[w+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-w),w):M.toArray(b,w)}function u(M,b,w,O){let T=M.value,g=b+"_"+w;if(Array.isArray(T)){O[g]===void 0&&(O[g]=[]);let P=O[g],_=!1;for(let I=0;I<T.length;I++)m(T[I],P,I)===!0&&(_=!0);return _}return m(T,O,g)}function m(M,b,w){if(b[w]===void 0)return typeof M=="number"||typeof M=="boolean"?b[w]=M:ArrayBuffer.isView(M)?b[w]=M.slice():b[w]=M.clone(),!0;{let O=b[w];if(typeof M=="number"||typeof M=="boolean"){if(O!==M)return b[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(O.equals(M)===!1)return O.copy(M),!0}}return!1}function A(M){let b=M.uniforms,w=0,O=16;for(let g=0,P=b.length;g<P;g++){let _=Array.isArray(b[g])?b[g]:[b[g]];for(let I=0,R=_.length;I<R;I++){let U=_[I],Y=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(b[g])||Array.isArray(U.value),V=w;for(let N=0,te=Y.length;N<te;N++){let F=Y[N],Q=v(F,H),$=w%O,ve=$%Q.boundary,Be=$+ve;w+=ve,Be!==0&&O-Be<Q.storage&&(w+=O-Be),N===0&&(V=w),w+=Q.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((w-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let T=w%O;return T>0&&(w+=O-T),M.__size=w,M.__cache={},this}function v(M,b){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):De("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(M){let b=M.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}var Sm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function wm(){return mn===null&&(mn=new fr(Sm,16,16,qn,Vt),mn.name="DFG_LUT",mn.minFilter=ft,mn.magFilter=ft,mn.wrapS=ln,mn.wrapT=ln,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Aa=class{constructor(e={}){let{canvas:t=sl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Nt}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let v=m,p=new Set([_r,kr,zr]),d=new Set([Nt,rn,zi,oi,Rr,Cr]),M=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},O=null,T=null,g=[],P=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,R=!1,U=null,Y=null,H=null,V=null;this._outputColorSpace=It;let W=0,N=0,te=null,F=-1,Q=null,$=new rt,ve=new rt,Be=null,K=new Le(0),pe=0,xe=t.width,Te=t.height,me=1,Ce=null,ot=null,Oe=new rt(0,0,xe,Te),Je=new rt(0,0,xe,Te),Xe=!1,Ue=new ii,Pt=new dr,ht=!1,Rt=!1,nt=new st,on=new j,mt=new rt,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function qt(){return te===null?me:1}let B=n;function Wt(y,E){return t.getContext(y,E)}let et,tt,ue,ut,be,Ie,S,x,z,ee,Z,se,le,q,J,ae,D,X,L,oe,ie,re,Se;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",fe,!1),B===null){let E="webgl2";if(B=Wt(E,y),B===null)throw Wt(E)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(y){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),He("WebGLRenderer: "+y.message),y}function ke(){et=new zd(B),et.init(),ie=new Am(B,et),tt=new wd(B,et,e,ie),ue=new mm(B,et),tt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),Y=B.createFramebuffer(),H=B.createFramebuffer(),V=B.createFramebuffer(),ut=new jd(B),be=new tm,Ie=new gm(B,et,ue,be,tt,ie,ut),S=new Cd(I),x=new Uh(B),re=new Pd(B,x),z=new kd(B,x,ut,re),ee=new Gd(B,z,x,re,ut),X=new Ud(B,tt,Ie),J=new Td(be),Z=new em(I,S,et,tt,re,J),se=new vm(I,be),le=new im,q=new lm(et),D=new vd(I,S,ue,ee,A,c),ae=new pm(I,ee,tt),Se=new Pm(B,ut,tt,ue),L=new Sd(B,et,ut),oe=new _d(B,et,ut),ut.programs=Z.programs,I.capabilities=tt,I.extensions=et,I.properties=be,I.renderLists=le,I.shadowMap=ae,I.state=ue,I.info=ut}v!==Nt&&(_=new Vd(v,t.width,t.height,o,s,r));let ne=new jo(I,B);this.xr=ne,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=et.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=et.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(y){y!==void 0&&(me=y,this.setSize(xe,Te,!1))},this.getSize=function(y){return y.set(xe,Te)},this.setSize=function(y,E,G=!0){if(ne.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=y,Te=E,t.width=Math.floor(y*me),t.height=Math.floor(E*me),G===!0&&(t.style.width=y+"px",t.style.height=E+"px"),_!==null&&_.setSize(t.width,t.height),this.setViewport(0,0,y,E)},this.getDrawingBufferSize=function(y){return y.set(xe*me,Te*me).floor()},this.setDrawingBufferSize=function(y,E,G){xe=y,Te=E,me=G,t.width=Math.floor(y*G),t.height=Math.floor(E*G),this.setViewport(0,0,y,E)},this.setEffects=function(y){if(v===Nt){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let E=0;E<y.length;E++)if(y[E].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy($)},this.getViewport=function(y){return y.copy(Oe)},this.setViewport=function(y,E,G,C){y.isVector4?Oe.set(y.x,y.y,y.z,y.w):Oe.set(y,E,G,C),ue.viewport($.copy(Oe).multiplyScalar(qt()).round())},this.getScissor=function(y){return y.copy(Je)},this.setScissor=function(y,E,G,C){y.isVector4?Je.set(y.x,y.y,y.z,y.w):Je.set(y,E,G,C),ue.scissor(ve.copy(Je).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(y){ue.setScissorTest(Xe=y)},this.setOpaqueSort=function(y){Ce=y},this.setTransparentSort=function(y){ot=y},this.getClearColor=function(y){return y.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(y=!0,E=!0,G=!0){let C=0;if(y){let k=!1;if(te!==null){let he=te.texture.format;k=p.has(he)}if(k){let he=te.texture.type,Ae=d.has(he),ce=D.getClearColor(),ge=D.getClearAlpha(),Pe=ce.r,Re=ce.g,Ge=ce.b;Ae?(M[0]=Pe,M[1]=Re,M[2]=Ge,M[3]=ge,B.clearBufferuiv(B.COLOR,0,M)):(b[0]=Pe,b[1]=Re,b[2]=Ge,b[3]=ge,B.clearBufferiv(B.COLOR,0,b))}else C|=B.COLOR_BUFFER_BIT}E&&(C|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(C|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&B.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),D.dispose(),le.dispose(),q.dispose(),Ie.dispose(),be.dispose(),S.dispose(),ee.dispose(),z.dispose(),re.dispose(),Se.dispose(),Z.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Jo),ne.removeEventListener("sessionend",Ko),Wn.stop()};function we(y){y.preventDefault(),So("WebGLRenderer: Context Lost."),R=!0}function ze(){So("WebGLRenderer: Context Restored."),R=!1;let y=ut.autoReset,E=ae.enabled,G=ae.autoUpdate,C=ae.needsUpdate,k=ae.type;ke(),ut.autoReset=y,ae.enabled=E,ae.autoUpdate=G,ae.needsUpdate=C,ae.type=k}function fe(y){He("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ke(y){let E=y.target;E.removeEventListener("dispose",Ke),gt(E)}function gt(y){En(y),be.remove(y)}function En(y){let E=be.get(y).programs;E!==void 0&&(E.forEach(function(G){Z.releaseProgram(G)}),y.isShaderMaterial&&Z.releaseShaderCache(y))}this.renderBufferDirect=function(y,E,G,C,k,he){E===null&&(E=Ft);let Ae=k.isMesh&&k.matrixWorld.determinantAffine()<0,ce=Ql(y,E,G,C,k);ue.setMaterial(C,Ae);let ge=G.index,Pe=1;if(C.wireframe===!0){if(ge=z.getWireframeAttribute(G),ge===void 0)return;Pe=2}let Re=G.drawRange,Ge=G.attributes.position,ye=Re.start*Pe,Ne=(Re.start+Re.count)*Pe;he!==null&&(ye=Math.max(ye,he.start*Pe),Ne=Math.min(Ne,(he.start+he.count)*Pe)),ge!==null?(ye=Math.max(ye,0),Ne=Math.min(Ne,ge.count)):Ge!=null&&(ye=Math.max(ye,0),Ne=Math.min(Ne,Ge.count));let ct=Ne-ye;if(ct<0||ct===1/0)return;re.setup(k,C,ce,G,ge);let Qe,Ze=L;if(ge!==null&&(Qe=x.get(ge),Ze=oe,Ze.setIndex(Qe)),k.isMesh)C.wireframe===!0?(ue.setLineWidth(C.wireframeLinewidth*qt()),Ze.setMode(B.LINES)):Ze.setMode(B.TRIANGLES);else if(k.isLine){let wt=C.linewidth;wt===void 0&&(wt=1),ue.setLineWidth(wt*qt()),k.isLineSegments?Ze.setMode(B.LINES):k.isLineLoop?Ze.setMode(B.LINE_LOOP):Ze.setMode(B.LINE_STRIP)}else k.isPoints?Ze.setMode(B.POINTS):k.isSprite&&Ze.setMode(B.TRIANGLES);if(k.isBatchedMesh)if(et.get("WEBGL_multi_draw"))Ze.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let wt=k._multiDrawStarts,Me=k._multiDrawCounts,Et=k._multiDrawCount,qe=ge?x.get(ge).bytesPerElement:1,Jn=be.get(C).currentProgram.getUniforms();for(let Tt=0;Tt<Et;Tt++)Jn.setValue(B,"_gl_DrawID",Tt),Ze.render(wt[Tt]/qe,Me[Tt])}else if(k.isInstancedMesh)Ze.renderInstances(ye,ct,k.count);else if(G.isInstancedBufferGeometry){let wt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Me=Math.min(G.instanceCount,wt);Ze.renderInstances(ye,ct,Me)}else Ze.render(ye,ct)};function Wo(y,E,G,C){U!==null&&y.isNodeMaterial&&U.setObject(C,y),ht===!0&&J.setState(y,G,!1),y.transparent===!0&&y.side===Xt&&y.forceSinglePass===!1?(y.side=Bt,y.needsUpdate=!0,Ui(y,E,C),y.side=Yn,y.needsUpdate=!0,Ui(y,E,C),y.side=Xt):Ui(y,E,C)}this.compile=function(y,E,G=null){G===null&&(G=y),U!==null&&U.renderStart(y,E,G),T=q.get(G),T.init(E),P.push(T),G.traverseVisible(function(k){k.isLight&&k.layers.test(E.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),y!==G&&y.traverseVisible(function(k){k.isLight&&k.layers.test(E.layers)&&(T.pushLight(k),k.castShadow&&T.pushShadow(k))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Rt=this.localClippingEnabled,ht=J.init(this.clippingPlanes,Rt),ht===!0&&J.setGlobalState(this.clippingPlanes,E),U!==null&&ae.render(T.state.shadowsArray,G,E);let C=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let he=k.material;if(he)if(Array.isArray(he))for(let Ae=0;Ae<he.length;Ae++){let ce=he[Ae];Wo(ce,G,E,k),C.add(ce)}else Wo(he,G,E,k),C.add(he)}),T=P.pop(),U!==null&&U.renderEnd(),C},this.compileAsync=function(y,E,G=null){let C=this.compile(y,E,G);return new Promise(k=>{function he(){if(C.forEach(function(Ae){let ge=be.get(Ae).currentProgram;(ge===void 0||ge.isReady())&&C.delete(Ae)}),C.size===0){k(y);return}setTimeout(he,10)}et.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Pa=null;function Xl(y){Pa&&Pa(y)}function Jo(){Wn.stop()}function Ko(){Wn.start()}let Wn=new Cl;Wn.setAnimationLoop(Xl),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(y){Pa=y,ne.setAnimationLoop(y),y===null?Wn.stop():Wn.start()},ne.addEventListener("sessionstart",Jo),ne.addEventListener("sessionend",Ko),this.render=function(y,E){if(E!==void 0&&E.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(y,E);let G=ne.enabled===!0&&ne.isPresenting===!0,C=_!==null&&(te===null||G)&&_.begin(I,te);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),E.parent===null&&E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(_===null||_.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(E),E=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,E,te),T=q.get(y,P.length),T.init(E),T.state.textureUnits=Ie.getTextureUnits(),P.push(T),nt.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),E.isArrayCamera?Pt.setFromArrayCamera(E):Ue.setFromProjectionMatrix(nt,Kt,E.reversedDepth),Rt=this.localClippingEnabled,ht=J.init(this.clippingPlanes,Rt),O=le.get(y,g.length),O.init(),g.push(O),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ae=I.xr.getDepthSensingMesh();Ae!==null&&Sa(Ae,E,-1/0,I.sortObjects)}Sa(y,E,0,I.sortObjects),O.finish(),U!==null&&U.updateLights(T.state.lightsArray),I.sortObjects===!0&&O.sort(Ce,ot),Yt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Yt&&D.addToRenderList(O,y),this.info.autoReset===!0&&this.info.reset(),ht===!0&&J.beginShadows();let k=T.state.shadowsArray;if(ae.render(k,y,E),ht===!0&&J.endShadows(),(C&&_.hasRenderPass())===!1){let Ae=O.opaque,ce=O.transmissive;if(T.setupLights(),E.isArrayCamera){let ge=E.cameras;if(ce.length>0)for(let Pe=0,Re=ge.length;Pe<Re;Pe++){let Ge=ge[Pe];Zo(Ae,ce,y,Ge)}Yt&&D.render(y);for(let Pe=0,Re=ge.length;Pe<Re;Pe++){let Ge=ge[Pe];Xo(O,y,Ge,Ge.viewport)}}else ce.length>0&&Zo(Ae,ce,y,E),Yt&&D.render(y),Xo(O,y,E)}te!==null&&N===0&&(Ie.updateMultisampleRenderTarget(te),Ie.updateRenderTargetMipmap(te)),C&&_.end(I),y.isScene===!0&&y.onAfterRender(I,y,E),re.resetDefaultState(),F=-1,Q=null,P.pop(),P.length>0?(T=P[P.length-1],Ie.setTextureUnits(T.state.textureUnits),ht===!0&&J.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?O=g[g.length-1]:O=null,U!==null&&U.renderEnd()};function Sa(y,E,G,C){if(y.visible===!1)return;if(y.layers.test(E.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(E);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Ae=E.isArrayCamera?Pt:Ue;if(!y.frustumCulled||y.intersectsFrustum(Ae)){C&&mt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(nt);let ce=ee.update(y),ge=y.material;ge.visible&&O.push(y,ce,ge,G,mt.z,null,E)}}else if(y.isMesh||y.isLine||y.isPoints){let Ae=E.isArrayCamera?Pt:Ue;if(!y.frustumCulled||y.intersectsFrustum(Ae)){let ce=ee.update(y),ge=y.material;if(C&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),mt.copy(y.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),mt.copy(ce.boundingSphere.center)),mt.applyMatrix4(y.matrixWorld).applyMatrix4(nt)),Array.isArray(ge)){let Pe=ce.groups;for(let Re=0,Ge=Pe.length;Re<Ge;Re++){let ye=Pe[Re],Ne=ge[ye.materialIndex];Ne&&Ne.visible&&O.push(y,ce,Ne,G,mt.z,ye,E)}}else ge.visible&&O.push(y,ce,ge,G,mt.z,null,E)}}}let he=y.children;for(let Ae=0,ce=he.length;Ae<ce;Ae++)Sa(he[Ae],E,G,C)}function Xo(y,E,G,C){let{opaque:k,transmissive:he,transparent:Ae}=y;T.setupLightsView(G),ht===!0&&J.setGlobalState(I.clippingPlanes,G),C&&ue.viewport($.copy(C)),k.length>0&&Ts(k,E,G),he.length>0&&Ts(he,E,G),Ae.length>0&&Ts(Ae,E,G),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Zo(y,E,G,C){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[C.id]===void 0){let ye=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[C.id]=new Mt(1,1,{generateMipmaps:!0,type:ye?Vt:Nt,minFilter:Zt,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let he=T.state.transmissionRenderTarget[C.id],Ae=C.viewport||$;he.setSize(Ae.z*I.transmissionResolutionScale,Ae.w*I.transmissionResolutionScale);let ce=I.getRenderTarget(),ge=I.getActiveCubeFace(),Pe=I.getActiveMipmapLevel();I.setRenderTarget(he),I.getClearColor(K),pe=I.getClearAlpha(),pe<1&&I.setClearColor(16777215,.5),I.clear(),Yt&&D.render(G);let Re=I.toneMapping;I.toneMapping=pn;let Ge=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),T.setupLightsView(C),ht===!0&&J.setGlobalState(I.clippingPlanes,C),Ts(y,G,C),Ie.updateMultisampleRenderTarget(he),Ie.updateRenderTargetMipmap(he),et.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let Ne=0,ct=E.length;Ne<ct;Ne++){let Qe=E[Ne],{object:Ze,geometry:wt,material:Me,group:Et}=Qe;if(Me.side===Xt&&Ze.layers.test(C.layers)){let qe=Me.side;Me.side=Bt,Me.needsUpdate=!0,Qo(Ze,G,C,wt,Me,Et),Me.side=qe,Me.needsUpdate=!0,ye=!0}}ye===!0&&(Ie.updateMultisampleRenderTarget(he),Ie.updateRenderTargetMipmap(he))}I.setRenderTarget(ce,ge,Pe),I.setClearColor(K,pe),Ge!==void 0&&(C.viewport=Ge),I.toneMapping=Re}function Ts(y,E,G){let C=E.isScene===!0?E.overrideMaterial:null;for(let k=0,he=y.length;k<he;k++){let Ae=y[k],{object:ce,geometry:ge,group:Pe}=Ae,Re=Ae.material;Re.allowOverride===!0&&C!==null&&(Re=C),ce.layers.test(G.layers)&&Qo(ce,E,G,ge,Re,Pe)}}function Qo(y,E,G,C,k,he){U!==null&&k.isNodeMaterial&&U.setObject(y,k),y.onBeforeRender(I,E,G,C,k,he),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(I,E,G,C,y,he),k.transparent===!0&&k.side===Xt&&k.forceSinglePass===!1?(k.side=Bt,k.needsUpdate=!0,I.renderBufferDirect(G,E,C,k,y,he),k.side=Yn,k.needsUpdate=!0,I.renderBufferDirect(G,E,C,k,y,he),k.side=Xt):I.renderBufferDirect(G,E,C,k,y,he),y.onAfterRender(I,E,G,C,k,he)}function $o(y){let E=0;for(let G of y)G.texture!==null&&E++;return E}function Ui(y,E,G){E.isScene!==!0&&(E=Ft);let C=be.get(y),k=T.state.lights,he=T.state.shadowsArray,Ae=k.state.version,ce=Z.getParameters(y,k.state,he,E,G,T.state.lightProbeGridArray),ge=Z.getProgramCacheKey(ce),Pe=C.programs;C.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,C.fog=E.fog;let Re=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;C.envMap=S.get(y.envMap||C.environment,Re),C.envMapRotation=C.environment!==null&&y.envMap===null?E.environmentRotation:y.envMapRotation,Pe===void 0&&(y.addEventListener("dispose",Ke),Pe=new Map,C.programs=Pe,C.programVariants=new Map);let Ge=Pe.get(ge);if(Ge!==void 0){if(C.currentProgram===Ge&&C.lightsStateVersion===Ae)return tc(y,ce),Ge}else ce.uniforms=Z.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,G,ce),y.onBeforeCompile(ce,I),Ge=Z.acquireProgram(ce,ge),Pe.set(ge,Ge),C.uniforms=ce.uniforms;let ye=C.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ye.clippingPlanes=J.uniform),tc(y,ce),C.needsLights=eh(y),C.lightsStateVersion=Ae,C.needsLights&&(ye.ambientLightColor.value=k.state.ambient,ye.lightProbe.value=k.state.probe,ye.sunLights.value=k.state.sun,ye.sunLightShadows.value=k.state.sunShadow,ye.directionalLights.value=k.state.directional,ye.directionalLightShadows.value=k.state.directionalShadow,ye.spotLights.value=k.state.spot,ye.spotLightShadows.value=k.state.spotShadow,ye.rectAreaLights.value=k.state.rectArea,ye.ltc_1.value=k.state.rectAreaLTC1,ye.ltc_2.value=k.state.rectAreaLTC2,ye.pointLights.value=k.state.point,ye.pointLightShadows.value=k.state.pointShadow,ye.hemisphereLights.value=k.state.hemi,ye.sunShadowMatrix.value=k.state.sunShadowMatrix,ye.sunShadowCascade.value=k.state.sunShadowCascade,ye.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ye.spotLightMatrix.value=k.state.spotLightMatrix,ye.spotLightMap.value=k.state.spotLightMap,ye.pointShadowMatrix.value=k.state.pointShadowMatrix),C.numLightProbeGrids=$o(T.state.lightProbeGridArray),C.currentProgram=Ge,C.uniformsList=null,Ge}function Zl(y,E,G,C,k){let he=be.get(y),Ae=he.currentProgram.id+","+C+","+k,ce=he.programVariants.get(Ae);return ce===void 0?(ce=Ui(y,E,G),he.programVariants.set(Ae,ce)):(he.currentProgram=ce,he.uniformsList=null,he.outputColorSpace=C,he.toneMapping=k),ce}function ec(y){if(y.uniformsList===null){let E=y.currentProgram.getUniforms();y.uniformsList=ki.seqWithValue(E.seq,y.uniforms)}return y.uniformsList}function tc(y,E){let G=be.get(y);G.outputColorSpace=E.outputColorSpace,G.batching=E.batching,G.batchingColor=E.batchingColor,G.instancing=E.instancing,G.instancingColor=E.instancingColor,G.instancingMorph=E.instancingMorph,G.skinning=E.skinning,G.morphTargets=E.morphTargets,G.morphNormals=E.morphNormals,G.morphColors=E.morphColors,G.morphTargetsCount=E.morphTargetsCount,G.numClippingPlanes=E.numClippingPlanes,G.numIntersection=E.numClipIntersection,G.vertexAlphas=E.vertexAlphas,G.vertexTangents=E.vertexTangents,G.toneMapping=E.toneMapping}function Ql(y,E,G,C,k){E.isScene!==!0&&(E=Ft),Ie.resetTextureUnits();let he=E.fog,Ae=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?E.environment:null,ce=te===null?I.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ve.workingColorSpace,ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Pe=S.get(C.envMap||Ae,ge),Re=C.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ge=!!G.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ye=!!G.morphAttributes.position,Ne=!!G.morphAttributes.normal,ct=!!G.morphAttributes.color,Qe=pn;C.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Qe=I.toneMapping);let Ze=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,wt=Ze!==void 0?Ze.length:0,Me=be.get(C),Et=T.state.lights;if(ht===!0&&(Rt===!0||y!==Q)){let it=y===Q&&C.id===F;J.setState(C,y,it)}let qe=!1,Jn=!1;C.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Et.state.version||k.isBatchedMesh&&Me.batching===!1||!k.isBatchedMesh&&Me.batching===!0||k.isBatchedMesh&&Me.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Me.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Me.instancing===!1||!k.isInstancedMesh&&Me.instancing===!0||k.isSkinnedMesh&&Me.skinning===!1||!k.isSkinnedMesh&&Me.skinning===!0||k.isInstancedMesh&&Me.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Me.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Me.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Me.instancingMorph===!1&&k.morphTexture!==null||Me.envMap!==Pe||C.fog===!0&&Me.fog!==he||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==Re||Me.vertexTangents!==Ge||Me.morphTargets!==ye||Me.morphNormals!==Ne||Me.morphColors!==ct||Me.morphTargetsCount!==wt||Me.numLightProbeGrids!==$o(T.state.lightProbeGridArray)?qe=!0:(Me.outputColorSpace!==ce||Me.toneMapping!==Qe)&&(Jn=!0):(qe=!0,Me.__version=C.version);let Tt=Me.currentProgram;(qe===!0||Jn===!0)&&(Tt=Jn===!0?Zl(C,E,k,ce,Qe):Ui(C,E,k),U&&C.isNodeMaterial&&U.onUpdateProgram(C,Tt,Me));let bs=!1,In=!1,Kn=!1,Ye=Tt.getUniforms(),St=Me.uniforms;if(ue.useProgram(Tt.program)&&(bs=!0,In=!0,Kn=!0),C.id!==F&&(F=C.id,In=!0),bs||Q!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ye.setValue(B,"projectionMatrix",y.projectionMatrix),Ye.setValue(B,"viewMatrix",y.matrixWorldInverse);let At=Ye.map.cameraPosition;At!==void 0&&At.setValue(B,on.setFromMatrixPosition(y.matrixWorld)),tt.logarithmicDepthBuffer&&Ye.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ye.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,In=!0,Kn=!0)}if(Me.needsLights&&(Et.state.sunShadowMap.length>0&&Ye.setValue(B,"sunShadowMap",Et.state.sunShadowMap,Ie),Et.state.directionalShadowMap.length>0&&Ye.setValue(B,"directionalShadowMap",Et.state.directionalShadowMap,Ie),Et.state.spotShadowMap.length>0&&Ye.setValue(B,"spotShadowMap",Et.state.spotShadowMap,Ie),Et.state.pointShadowMap.length>0&&Ye.setValue(B,"pointShadowMap",Et.state.pointShadowMap,Ie)),k.isSkinnedMesh){Ye.setOptional(B,k,"bindMatrix"),Ye.setOptional(B,k,"bindMatrixInverse");let it=k.skeleton;it&&(it.boneTexture===null&&it.computeBoneTexture(),Ye.setValue(B,"boneTexture",it.boneTexture,Ie))}k.isBatchedMesh&&(Ye.setOptional(B,k,"batchingTexture"),Ye.setValue(B,"batchingTexture",k._matricesTexture,Ie),Ye.setOptional(B,k,"batchingIdTexture"),Ye.setValue(B,"batchingIdTexture",k._indirectTexture,Ie),Ye.setOptional(B,k,"batchingColorTexture"),k._colorsTexture!==null&&Ye.setValue(B,"batchingColorTexture",k._colorsTexture,Ie));let $t=G.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&X.update(k,G,Tt),(In||Me.receiveShadow!==k.receiveShadow)&&(Me.receiveShadow=k.receiveShadow,Ye.setValue(B,"receiveShadow",k.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&E.environment!==null&&(St.envMapIntensity.value=E.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=wm()),In){if(Ye.setValue(B,"toneMappingExposure",I.toneMappingExposure),Me.needsLights&&$l(St,Kn),he&&C.fog===!0&&se.refreshFogUniforms(St,he),se.refreshMaterialUniforms(St,C,me,Te,T.state.transmissionRenderTarget[y.id]),Me.needsLights&&Me.numLightProbeGrids>0){let it=w,At=0;for(let An of T.state.lightProbeGridArray)An.texture!==null&&(it.textures[At]=An.texture,it.min[At]=An.boundingBox.min,it.max[At]=An.boundingBox.max,it.resolution[At]=An.resolution,At++);for(let An in it)it[An].length=At;St.probesSH.value=it.textures,St.probesMin.value=it.min,St.probesMax.value=it.max,St.probesResolution.value=it.resolution}ki.upload(B,ec(Me),St,Ie)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ki.upload(B,ec(Me),St,Ie),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ye.setValue(B,"center",k.center),Ye.setValue(B,"modelViewMatrix",k.modelViewMatrix),Ye.setValue(B,"normalMatrix",k.normalMatrix),Ye.setValue(B,"modelMatrix",k.matrixWorld),C.uniformsGroups!==void 0){let it=C.uniformsGroups;for(let At=0,An=it.length;At<An;At++){let ic=it[At];Se.update(ic,Tt),Se.bind(ic,Tt)}}return Tt}function $l(y,E){y.ambientLightColor.needsUpdate=E,y.lightProbe.needsUpdate=E,y.sunLights.needsUpdate=E,y.sunLightShadows.needsUpdate=E,y.directionalLights.needsUpdate=E,y.directionalLightShadows.needsUpdate=E,y.pointLights.needsUpdate=E,y.pointLightShadows.needsUpdate=E,y.spotLights.needsUpdate=E,y.spotLightShadows.needsUpdate=E,y.rectAreaLights.needsUpdate=E,y.hemisphereLights.needsUpdate=E}function eh(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(y,E,G){let C=be.get(y);C.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),be.get(y.texture).__webglTexture=E,be.get(y.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:G,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,E){let G=be.get(y);G.__webglFramebuffer=E,G.__useDefaultFramebuffer=E===void 0},this.setRenderTarget=function(y,E=0,G=0){te=y,W=E,N=G;let C=null,k=!1,he=!1;if(y){let ce=be.get(y);if(ce.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,ce.__webglFramebuffer),$.copy(y.viewport),ve.copy(y.scissor),Be=y.scissorTest,ue.viewport($),ue.scissor(ve),ue.setScissorTest(Be),F=-1;return}else if(ce.__webglFramebuffer===void 0)Ie.setupRenderTarget(y);else if(ce.__hasExternalTextures)Ie.rebindTextures(y,be.get(y.texture).__webglTexture,be.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Re=y.depthTexture;if(ce.__boundDepthTexture!==Re){if(Re!==null&&be.has(Re)&&(y.width!==Re.image.width||y.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(y)}}let ge=y.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(he=!0);let Pe=be.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pe[E])?C=Pe[E][G]:C=Pe[E],k=!0):y.samples>0&&Ie.useMultisampledRTT(y)===!1?C=be.get(y).__webglMultisampledFramebuffer:Array.isArray(Pe)?C=Pe[G]:C=Pe,$.copy(y.viewport),ve.copy(y.scissor),Be=y.scissorTest}else $.copy(Oe).multiplyScalar(me).floor(),ve.copy(Je).multiplyScalar(me).floor(),Be=Xe;if(G!==0&&(C=Y),ue.bindFramebuffer(B.FRAMEBUFFER,C)&&ue.drawBuffers(y,C),ue.viewport($),ue.scissor(ve),ue.setScissorTest(Be),k){let ce=be.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+E,ce.__webglTexture,G)}else if(he){let ce=E;for(let ge=0;ge<y.textures.length;ge++){let Pe=be.get(y.textures[ge]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ge,Pe.__webglTexture,G,ce)}}else if(y!==null&&G!==0){let ce=be.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ce.__webglTexture,G)}F=-1};function nc(y){let E=be.get(y);return(E.__readFormat!==y.format||E.__readType!==y.type)&&(E.__readFormat=y.format,E.__readType=y.type,E.__formatReadable=tt.textureFormatReadable(y.format),E.__typeReadable=tt.textureTypeReadable(y.type)),E}this.readRenderTargetPixels=function(y,E,G,C,k,he,Ae,ce=0){if(!(y&&y.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(ge=ge[Ae],Array.isArray(ge)&&(ge=ge[0])),ge){ue.bindFramebuffer(B.FRAMEBUFFER,ge);try{let Pe=y.textures[ce],Re=Pe.format,Ge=Pe.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ce);let ye=nc(Pe);if(ye.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}E>=0&&E<=y.width-C&&G>=0&&G<=y.height-k&&B.readPixels(E,G,C,k,ie.convert(Re),ie.convert(Ge),he)}finally{let Pe=te!==null?be.get(te).__webglFramebuffer:null;ue.bindFramebuffer(B.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(y,E,G,C,k,he,Ae,ce=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=be.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(ge=ge[Ae],Array.isArray(ge)&&(ge=ge[0])),ge)if(E>=0&&E<=y.width-C&&G>=0&&G<=y.height-k){ue.bindFramebuffer(B.FRAMEBUFFER,ge);let Pe=y.textures[ce],Re=Pe.format,Ge=Pe.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ce);let ye=nc(Pe);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.bufferData(B.PIXEL_PACK_BUFFER,he.byteLength,B.STREAM_READ),B.readPixels(E,G,C,k,ie.convert(Re),ie.convert(Ge),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ct=te!==null?be.get(te).__webglFramebuffer:null;ue.bindFramebuffer(B.FRAMEBUFFER,ct);let Qe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await al(B,Qe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ne),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,he),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ne),B.deleteSync(Qe),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,E=null,G=0){let C=Math.pow(2,-G),k=Math.floor(y.image.width*C),he=Math.floor(y.image.height*C),Ae=E!==null?E.x:0,ce=E!==null?E.y:0;Ie.setTexture2D(y,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,Ae,ce,k,he),ue.unbindTexture()},this.copyTextureToTexture=function(y,E,G=null,C=null,k=0,he=0){let Ae,ce,ge,Pe,Re,Ge,ye,Ne,ct,Qe=y.isCompressedTexture?y.mipmaps[he]:y.image;if(G!==null)Ae=G.max.x-G.min.x,ce=G.max.y-G.min.y,ge=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,Re=G.min.y,Ge=G.isBox3?G.min.z:0;else{let Ye=Math.pow(2,-k);Ae=Math.floor(Qe.width*Ye),ce=Math.floor(Qe.height*Ye),y.isDataArrayTexture?ge=Qe.depth:y.isData3DTexture?ge=Math.floor(Qe.depth*Ye):ge=1,Pe=0,Re=0,Ge=0}C!==null?(ye=C.x,Ne=C.y,ct=C.z):(ye=0,Ne=0,ct=0);let Ze=ie.convert(E.format),wt=ie.convert(E.type),Me;E.isData3DTexture?(Ie.setTexture3D(E,0),Me=B.TEXTURE_3D):E.isDataArrayTexture||E.isCompressedArrayTexture?(Ie.setTexture2DArray(E,0),Me=B.TEXTURE_2D_ARRAY):(Ie.setTexture2D(E,0),Me=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,E.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,E.unpackAlignment);let Et=ue.getParameter(B.UNPACK_ROW_LENGTH),qe=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),Jn=ue.getParameter(B.UNPACK_SKIP_PIXELS),Tt=ue.getParameter(B.UNPACK_SKIP_ROWS),bs=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,Qe.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qe.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Pe),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Re),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let In=y.isDataArrayTexture||y.isData3DTexture,Kn=E.isDataArrayTexture||E.isData3DTexture;if(y.isDepthTexture){let Ye=be.get(y),St=be.get(E),$t=be.get(Ye.__renderTarget),it=be.get(St.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,$t.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let At=0;At<ge;At++)In&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(y).__webglTexture,k,Ge+At),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(E).__webglTexture,he,ct+At)),B.blitFramebuffer(Pe,Re,Pe+Ae,Re+ce,ye,Ne,ye+Ae,Ne+ce,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||be.has(y)){let Ye=be.get(y),St=be.get(E);ue.bindFramebuffer(B.READ_FRAMEBUFFER,H),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let $t=0;$t<ge;$t++)In?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.__webglTexture,k,Ge+$t):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ye.__webglTexture,k),Kn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,he,ct+$t):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,he),k!==0?B.blitFramebuffer(Pe,Re,Pe+Ae,Re+ce,ye,Ne,ye+Ae,Ne+ce,B.COLOR_BUFFER_BIT,B.NEAREST):Kn?B.copyTexSubImage3D(Me,he,ye,Ne,ct+$t,Pe,Re,Ae,ce):B.copyTexSubImage2D(Me,he,ye,Ne,Pe,Re,Ae,ce);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Kn?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(Me,he,ye,Ne,ct,Ae,ce,ge,Ze,wt,Qe.data):E.isCompressedArrayTexture?B.compressedTexSubImage3D(Me,he,ye,Ne,ct,Ae,ce,ge,Ze,Qe.data):B.texSubImage3D(Me,he,ye,Ne,ct,Ae,ce,ge,Ze,wt,Qe):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,he,ye,Ne,Ae,ce,Ze,wt,Qe.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,he,ye,Ne,Qe.width,Qe.height,Ze,Qe.data):B.texSubImage2D(B.TEXTURE_2D,he,ye,Ne,Ae,ce,Ze,wt,Qe);ue.pixelStorei(B.UNPACK_ROW_LENGTH,Et),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,Jn),ue.pixelStorei(B.UNPACK_SKIP_ROWS,Tt),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,bs),he===0&&E.generateMipmaps===!0&&E.mipmapsAutoUpdate===!0&&B.generateMipmap(Me),ue.unbindTexture()},this.initRenderTarget=function(y){be.get(y).__webglFramebuffer===void 0&&Ie.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ie.setTextureCube(y,0):y.isData3DTexture?Ie.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ie.setTexture2DArray(y,0):Ie.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){W=0,N=0,te=null,ue.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var bm="paper-study/",Qt=[1.2,1.6],ji=[1200,1600],Uo=Math.PI/180,Vo={board:{id:0,thickness:.075,relief:.019,range:[-.1,2],light:{az:146,el:36,daz:60,del:14,radius:.2},key:.6,exposure:.89,tilt:24,tones:{white:"#F1EEE7",grey:"#C9C6C0"}},letterpress:{id:1,thickness:.045,relief:.0078,range:[-.6,.8],light:{az:142,el:32,daz:60,del:12,radius:.18},key:.58,exposure:.98,tilt:24,tones:{white:"#EFEBE2",grey:"#CFCBC3"},numbers:{white:"58",grey:"73"}},glass:{id:2,thickness:.02,relief:0,range:[0,0],light:{az:160,el:24,daz:16,del:7,radius:.085},key:.7,exposure:.86,tilt:0,tones:{white:"#F3F3F1",grey:"#C7C9CB"}},washi:{id:3,thickness:.012,relief:.004,range:[0,1],light:{az:140,el:36,daz:55,del:12,radius:.2},key:.6,exposure:.97,tilt:20,tones:{white:"#F4F0E6",grey:"#D3CFC6"},photo:{white:!0,grey:!1}}},Om=112,Yl=matchMedia("(prefers-reduced-motion: reduce)");function va(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Dm(i){let e=va(i),t=64,n=Float32Array.from({length:t*t},e),s=(r,a)=>n[(a%t+t)%t*t+(r%t+t)%t];return(r,a)=>{let o=Math.floor(r),c=Math.floor(a),l=r-o,h=a-c,f=l*l*(3-2*l),u=h*h*(3-2*h);return(s(o,c)*(1-f)+s(o+1,c)*f)*(1-u)+(s(o,c+1)*(1-f)+s(o+1,c+1)*f)*u}}var ws=`
float hash12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 hash22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vnoise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p,int oct){ float a=.5,s=0.; for(int i=0;i<oct;i++){ s+=a*vnoise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
// cotton tooth: soft felt marks plus fine grain, roughly 0..1
float tooth(vec2 p){ return .45*fbm(p*30.,4)+.55*fbm(p*95.+3.1,3); }
`,li=`
precision highp float; precision highp int; precision highp sampler2D;
#define PI 3.14159265359
#define HSZ vec2(${Qt[0].toFixed(2)},${Qt[1].toFixed(2)})
`,Jl="in vec3 position; void main(){ gl_Position=vec4(position.xy,0.,1.); }",Hm=li+ws+`
uniform vec2 uSize; uniform int uKind; uniform float uSeed; out vec4 o;
void main(){
  vec2 p=(gl_FragCoord.xy/uSize*2.-1.)*HSZ+uSeed;
  if(uKind==0){ o=vec4(.10*fbm(p*26.,4),fbm(p*2.1+9.,4),0.,1.); }
  else if(uKind==1){ o=vec4(tooth(p)*.62,0.,0.,1.); }
  else { float c=.60*fbm(p*2.2,5)+.30*fbm(p*7.+4.,4)+.10*fbm(p*40.,3); c=clamp((c-.24)*1.35,0.,1.); o=vec4(c,.5*fbm(p*30.,4),0.,1.); }
}`,Go=`in vec3 position; in vec4 data; in vec2 uv; out vec4 vD; out vec2 vUv;
void main(){ vD=data; vUv=uv; gl_Position=vec4(position.xy/vec2(${Qt[0].toFixed(2)},${Qt[1].toFixed(2)}),0.,1.); }`,Em=li+ws+`
in vec4 vD; in vec2 vUv; out vec4 o;
void main(){
  float u=vUv.x, v=vUv.y, amp=vD.x, seed=vD.y, len=vD.z, wid=vD.w;
  float wob=(vnoise(vec2(u*len*9.,seed))-.5)*.14, a=abs(v+wob*sign(v));
  float bris=vnoise(vec2(v*wid*34.+seed*3.,u*len*.9+seed))*.62+vnoise(vec2(v*wid*88.+seed,u*len*1.7))*.38;
  float load=mix(1.,.45,smoothstep(.15,1.,u));
  float body=load*(.55+.34*(bris-.5));
  float ridge=exp(-pow((a-.86)/.085,2.))*(.10+.42*vnoise(vec2(u*len*5.,seed+sign(v)*5.)))*load;
  float lip=smoothstep(.90,.97,u)*(1.-a*a)*.22;
    float cover=smoothstep(1.,.80,a)*smoothstep(0.,.14,u+.08*(bris-.5))*smoothstep(1.,.93,u);
  cover*=smoothstep(-.12,.12,bris-mix(-.2,.40,smoothstep(.62,1.,u))+lip);
  float h=amp*(body+ridge+lip);
  o=vec4(h*cover,cover*vnoise(vec2(seed*3.,u*3.))*.65,0.,cover*.66);
}`,ql=li+`
in vec4 vD; in vec2 vUv; out vec4 o;
void main(){ float u=vUv.x,a=1.-vUv.y*vUv.y; float t=smoothstep(0.,.12,u)*smoothstep(1.,.88,u);
  float k=vD.x*a*t; o=vec4(k,k*vD.z,k*vD.w,0.); }`,Im=`in vec3 position; in vec4 dot; in vec2 tone; out vec2 vP; out vec4 vDot; out vec2 vTone;
void main(){ vP=position.xy*1.15; vDot=dot; vTone=tone;
  gl_Position=vec4((dot.xy+vP*dot.z)/vec2(${Qt[0].toFixed(2)},${Qt[1].toFixed(2)}),0.,1.); }`,Bm=li+ws+`
in vec2 vP; in vec4 vDot; in vec2 vTone; out vec4 o;
void main(){
  vec2 w=vDot.xy+vP*vDot.z; float r=length(vP)*vDot.z;
  float edge=vDot.z+(vnoise(w*150.)-.5)*.0030;
  float m=smoothstep(edge+.0035,edge-.0035,r), rim=smoothstep(.014,.0,edge-r);
  float t=tooth(w)*.62, ink=vTone.x+vDot.w*rim+(fbm(w*46.,3)-.45)*.055;
  float salt=smoothstep(.70,.86,vnoise(w*210.))*smoothstep(.40,.60,tooth(w));
  o=vec4(.02+t*.30,ink,vTone.y*(1.-.30*salt),m);
}`,qo=li+ws+`
// uFrame sets the blend weight, uPick the random sequence: it must keep advancing while uFrame is held back
uniform vec2 uRes; uniform float uFrame,uPick; uniform vec3 uCam,uRight,uUp,uFwd; uniform vec2 uTan;
uniform vec3 uL; uniform float uLr,uKey; uniform vec3 uTone; uniform float uT;
uniform float uDark;
uniform float uExp;
vec2 gPix; float gK;
// Low-discrepancy pair number k, different per pixel
vec2 rnd2(float k){ vec2 a=fract(vec2(.7548776662,.5698402910)*(2.*k*k+3.*k+1.)); return fract(hash22(gPix+k*vec2(37.7,11.3))+(uPick+1.)*a); }
vec2 rndw(){ gK+=1.; return hash22(gPix*.731+vec2(gK*19.19+uPick*7.77,gK*5.3+uPick*3.31)); }
mat3 basis(vec3 n){ vec3 a=abs(n.z)<.99?vec3(0,0,1):vec3(1,0,0); vec3 t=normalize(cross(a,n)); return mat3(t,cross(n,t),n); }
vec3 cosDir(vec3 n,vec2 u){ float r=sqrt(u.x),f=6.2831853*u.y; return basis(n)*vec3(r*cos(f),r*sin(f),sqrt(1.-u.x)); }
vec3 lightDir(vec2 u){ float r=uLr*sqrt(u.x),f=6.2831853*u.y; return normalize(uL+basis(uL)*vec3(r*cos(f),r*sin(f),0.)); }
// The lamp stands about 10 units away, so the light falls off across the sheet
float fall(vec2 p){ return pow(10./(10.-dot(p,normalize(uL.xy+1e-5))),2.); }
// Diffuse sky, cosine mean = 1
float skyD(vec3 d){ return (.62+.72*max(d.z,0.))/1.10; }
// What a shiny surface sees: a dim studio, one large softbox just off axis and a thin strip
float skyS(vec3 d,float blur){
  float z=max(d.z,.04); vec2 q=d.xy/z; float e=.10+blur*1.2;
  mat2 R=mat2(.80,-.60,.60,.80); vec2 b=R*(q-vec2(-.52,.70));
  float box=smoothstep(.17+e,.17-e,abs(b.x))*smoothstep(1.0+e,1.0-e,abs(b.y));
  vec2 s=R*(q-vec2(.70,-.60)); float strip=smoothstep(.07+e,.07-e,abs(s.x))*smoothstep(1.3+e,1.3-e,abs(s.y))*.07/(.07+e*.5);
  return (.22+.30*max(d.z,0.)+7.5*box+4.*strip)*smoothstep(-.05,.12,d.z);
}
float ggxD(float nh,float a){ float a2=a*a,d=nh*nh*(a2-1.)+1.; return a2/(PI*d*d); }
float ggxV(float nl,float nv,float a){ float k=a*.5; return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k)); }
float fres(float c,float f0){ return f0+(1.-f0)*pow(clamp(1.-c,0.,1.),5.); }
vec3 ggxH(vec3 n,float a,vec2 u){ float c=sqrt((1.-u.x)/(1.+(a*a-1.)*u.x)),s=sqrt(max(0.,1.-c*c)),f=6.2831853*u.y; return basis(n)*vec3(s*cos(f),s*sin(f),c); }
// key light, scaled so an unshadowed flat sheet always receives uKey
float keySpec(vec3 n,vec3 v,vec3 l,float a,float f0){ float nl=dot(n,l),nv=max(dot(n,v),.05); if(nl<=0.)return 0.; vec3 h=normalize(l+v);
  return min(ggxD(max(dot(n,h),0.),a)*ggxV(nl,nv,a)*fres(dot(h,v),f0)*nl*PI*uKey/max(uL.z,.25),14.); }
float sdR(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
// box [-b,b] x [z0,z1]
bool boxHit(vec3 ro,vec3 rd,vec2 b,float z0,float z1,out float t,out vec3 n){
  vec3 c=vec3(0,0,(z0+z1)*.5),h=vec3(b,(z1-z0)*.5),m=1./(rd+vec3(lessThan(abs(rd),vec3(1e-6)))*1e-6),k=m*(ro-c),e=abs(m)*h,a=-k-e,f=-k+e;
  float tn=max(max(a.x,a.y),a.z),tf=min(min(f.x,f.y),f.z); t=tn; n=-sign(rd)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz); return tn<tf&&tf>0.; }
void camera(out vec3 ro,out vec3 rd){ vec2 j=rnd2(0.); vec2 q=(gPix+vec2(j-.5)*1.25)/uRes*2.-1.;
  ro=uCam; rd=normalize(uFwd+uRight*q.x*uTan.x+uUp*q.y*uTan.y); }
// shadow-only surface under the sample, returned as premultiplied black.
// light must be exactly 1 where nothing is blocked, or the canvas edge shows on the page
vec4 tableOut(float light){ return vec4(0.,0.,0.,clamp((1.-pow(clamp(light,0.,1.),.4545))*uDark,0.,1.)); }
`,Rm=qo+`
uniform sampler2D uPrev,uMap,uPhoto; uniform float uRel,uLod; uniform vec2 uRange; uniform vec2 uTexel; uniform float uHasPhoto;
out vec4 o;
float H(vec2 p){ return textureLod(uMap,p/HSZ*.5+.5,uLod).r*uRel; }
vec3 N(vec2 p,float e){ vec2 d=vec2(e,0.); return normalize(vec3(H(p-d.xy)-H(p+d.xy),H(p-d.yx)-H(p+d.yx),2.*e)); }
float march(vec3 p,vec3 l,float j,int n){ float top=uT+uRel*uRange.y,tm=min((top-p.z)/max(l.z,.02),.55),s=1.;
  for(int i=0;i<n;i++){ float t=tm*pow((float(i)+j)/float(n),1.5); vec3 q=p+l*t; if(abs(q.x)>HSZ.x||abs(q.y)>HSZ.y)break;
    float d=uT+H(q.xy)-q.z; if(d>.0004+.012*t){ s=0.; break; } } return s; }

#if MAT==3
/* washi: a thin sheet with slow waves and one relaxed corner */
float lift(vec2 p){ float c=max(0.,dot(p-vec2(.70,-1.02),vec2(.62,-.785))); return .016+.007*sin(p.x*2.3+p.y*1.1+.6)+.005*sin(p.y*3.1-p.x*1.2)+.34*c*c; }
vec3 liftN(vec2 p){ vec2 e=vec2(.01,0.); return normalize(vec3(lift(p-e.xy)-lift(p+e.xy),lift(p-e.yx)-lift(p+e.yx),.02)); }
const vec2 PC=vec2(.60,-.66); const vec2 PS=vec2(.86,1.06);
bool onPhoto(vec2 p){ return uHasPhoto>.5&&abs(p.x-PC.x)<PS.x&&abs(p.y-PC.y)<PS.y; }
float photo(vec2 p){ vec2 q=(p-PC)/(PS-.055); if(max(abs(q.x),abs(q.y))>1.)return .90; float g=textureLod(uPhoto,q*.5+.5,uLod).r; return .055+.80*g; }
// fraction of light that reaches the point through / around the washi
float under(vec3 p,vec3 l,float j){ bool below=abs(p.x)<HSZ.x&&abs(p.y)<HSZ.y&&p.z<lift(p.xy); if(!below&&abs(p.x)<HSZ.x&&abs(p.y)<HSZ.y)return 1.;
  for(int i=0;i<16;i++){ float s=(float(i)+j)/16.,t=s*s*(.36/max(l.z,.1)); vec3 q=p+l*t; if(abs(q.x)>HSZ.x||abs(q.y)>HSZ.y){ if(below)return 1.; continue; }
    bool b=q.z<lift(q.xy); if(below&&!b)return .42; if(!below&&!b)return 1.; below=b; } return below?.42:1.; }
vec4 trace(vec3 ro,vec3 rd){
  float t=(lift(vec2(0))-ro.z)/rd.z; for(int i=0;i<4;i++){ vec2 q=(ro+rd*t).xy; t+=(lift(clamp(q,-HSZ,HSZ))-(ro.z+rd.z*t))/rd.z; }
  vec3 p=ro+rd*t; float ed=sdR(p.xy,HSZ,.004); vec3 l=lightDir(rnd2(1.));
  vec3 g=ro+rd*((.001-ro.z)/rd.z); vec2 u=rnd2(2.);
  if(ed>0.){
    vec3 a=cosDir(vec3(0,0,1),u); float k=under(g,l,u.y),open=mix(.55,1.,step(.5,under(g+vec3(0,0,.001),a,u.x))),amb=(1.-uKey)*open*skyD(a),sh=uKey*k+(1.-uKey)*open;
    if(onPhoto(g.xy)){ return vec4(vec3(photo(g.xy))*(uKey*fall(g.xy)*k+amb)+.012,1.); }
    float ps=1.; if(uHasPhoto>.5){ vec2 q=g.xy+l.xy/l.z*.012; if(onPhoto(q))ps=.2; }
    return tableOut(sh*mix(1.,ps,uKey));
  }
  vec4 m=textureLod(uMap,p.xy/HSZ*.5+.5,uLod); float dens=clamp(m.r,0.,1.6);
  vec3 n=liftN(p.xy); vec3 mn=N(p.xy,.0035); n=normalize(n+vec3(mn.xy*.35,0.));
  float nl=max(dot(n,l),0.)/max(uL.z,.25); vec3 a=cosDir(n,u);
  float E=uKey*fall(p.xy)*nl+(1.-uKey)*skyD(a);
  // two-flux layering: reflect, pass through, reflect off what is below, pass back
  float R=clamp(.26+.42*dens,0.,.86),T=clamp(.80-.50*dens,.10,.78); float z=lift(p.xy);
  vec2 b=(rnd2(3.)-.5)+(rnd2(4.)-.5); vec2 q=p.xy+b*(.010+.50*z)+rd.xy/max(-rd.z,.2)*z;
  vec3 tone=mix(uTone,vec3(.90,.89,.86),clamp(m.b*mix(1.5,.7,step(.8,uTone.r)),0.,.75))/.87*(.93+.12*clamp(m.r,0.,1.)); float k=T*T;
  vec3 top=tone*R*E; vec3 sheen=vec3(.010*skyS(reflect(rd,n),.6));
  if(onPhoto(q)){ float f=photo(q); return vec4(top+tone*(k*f/(1.-R*f))*E+sheen,1.); }
  float back=k*.80/(1.-R*.80); return vec4(top+tone*back*E*.62+sheen,1.-back*.30);
}
#else
vec3 edgeTint(){ return uTone*mix(vec3(.80,.79,.77),vec3(1.),.35); }
vec4 trace(vec3 ro,vec3 rd){
  float t; vec3 fn; vec3 l=lightDir(rnd2(1.)); vec2 u=rnd2(2.);
  if(!boxHit(ro,rd,HSZ,0.,uT,t,fn)||(fn.z>.5&&sdR((ro+rd*t).xy,HSZ,.012)>0.)){
    vec3 g=ro+rd*(-ro.z/rd.z)+vec3(0,0,.0005),nn; float tt; vec3 a=cosDir(vec3(0,0,1),u);
    float k=boxHit(g,l,HSZ,0.,uT,tt,nn)?0.:1.,s=boxHit(g,a,HSZ,0.,uT,tt,nn)?.25:1.; return tableOut(uKey*k+(1.-uKey)*s);
  }
  vec3 p=ro+rd*t;
  if(fn.z<.5){ float ply=.94+.06*vnoise(vec2(p.z*160.,(p.x+p.y)*2.)); vec3 a=cosDir(fn,u); float E=uKey*max(dot(fn,l),0.)/max(uL.z,.25)*.8+(1.-uKey)*(a.z>0.?skyD(a):.45); return vec4(edgeTint()*ply*E,1.); }
  { // relief hit
    float t0=(uT+uRel*uRange.y-ro.z)/rd.z,t1=(uT+uRel*uRange.x-ro.z)/rd.z,pd=0.; const int S=8; float dt=(t1-t0)/float(S),tt=t0;
    for(int i=0;i<=S;i++){ vec3 q=ro+rd*tt; float d=uT+H(q.xy)-q.z; if(d>0.){ tt-=dt*d/max(d-pd,1e-5); break; } pd=d; tt+=dt; } p=ro+rd*min(tt,t1); }
  vec4 m=textureLod(uMap,p.xy/HSZ*.5+.5,uLod);
  float ed=-sdR(p.xy,HSZ,.012); vec3 n=N(p.xy,uTexel.x*(MAT==0?1.8:1.25));
  { vec2 q=abs(p.xy)-HSZ+.012; vec2 dir=q.x>q.y?vec2(sign(p.x),0.):vec2(0.,sign(p.y)); n=normalize(n+vec3(dir*smoothstep(.014,0.,ed)*.9,0.)); }
  vec3 v=-rd; if(dot(n,v)<.02)n=normalize(n+v*.1);
  vec3 q=p+vec3(0,0,.0006)+n*.0008; float vis=dot(n,l)>0.?march(q,l,rnd2(5.).x,18):0.;
  float key=uKey*fall(p.xy)*max(dot(n,l),0.)/max(uL.z,.25)*vis;
  vec3 a=cosDir(n,u); float open=a.z>.03?march(q,a,rnd2(6.).x,8):0.; float amb=(1.-uKey)*mix(.55,skyD(a),open);
  vec3 alb; float rough,f0,coat;
#if MAT==0
  alb=uTone; rough=mix(.11,.24,m.g); f0=.050; coat=1.;
#else
  float cov=clamp(m.b,0.,1.); alb=mix(uTone,vec3(m.g)*mix(vec3(1.),uTone/max(max(uTone.r,uTone.g),uTone.b),.75),cov); rough=mix(.75,.42,cov); f0=.035; coat=mix(.25,.8,cov);
#endif
#if MAT==0
  vec3 cn=normalize(mix(n,N(p.xy,.0075),.8));
#else
  vec3 cn=n;
#endif
  float fv=fres(max(dot(n,v),0.),f0)*coat; vec3 c=alb*(key+amb)*(1.-fv);
  float al=rough*rough+.004; c+=keySpec(cn,v,l,max(al,.05),f0)*vis*coat*(MAT==0?1.25:1.);
  vec3 h=ggxH(cn,al,rnd2(7.)),r=reflect(rd,h);
#if MAT==0
  if(r.z>0.){ float so=march(q,r,rnd2(8.).x,8); c+=fres(max(dot(h,v),0.),f0)*mix(.35,skyS(r,.03)*.75,so)*coat; }
#else
  if(r.z>0.) c+=fres(max(dot(h,v),0.),f0)*skyS(r,.25)*coat*.5;
#endif
  return vec4(c,1.);
}
#endif
void main(){ gPix=gl_FragCoord.xy; gK=0.; vec3 ro,rd; camera(ro,rd); vec4 c=trace(ro,rd); if(any(isnan(c))||any(isinf(c)))c=vec4(0.);
  o=mix(texelFetch(uPrev,ivec2(gl_FragCoord.xy),0),c,1./(uFrame+1.)); }
`,Kl=`
#define GB vec2(.80,1.12)
#define GZ .23
#define GR .030
uniform float uRough;
vec3 gC(){ return vec3(0.,0.,uT+GZ*.5+.0015); }
float sdG(vec3 p){ vec3 q=abs(p-gC())-vec3(GB,GZ*.5)+GR; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-GR; }
vec3 nG(vec3 p){ vec3 d=p-gC(),q=abs(d)-vec3(GB,GZ*.5)+GR; vec3 m=max(q,0.); if(dot(m,m)>1e-10)return normalize(m)*sign(d);
  return (q.x>q.y&&q.x>q.z)?vec3(sign(d.x),0,0):(q.y>q.z?vec3(0,sign(d.y),0):vec3(0,0,sign(d.z))); }
bool enter(vec3 ro,vec3 rd,out float t){ vec3 n; if(!boxHit(ro,rd,GB,uT+.0015,uT+.0015+GZ,t,n))return false; t=max(t,0.);
  for(int i=0;i<24;i++){ float d=sdG(ro+rd*t); if(d<.0003)return true; t+=d; if(t>40.)break; } return false; }
float leave(vec3 ro,vec3 rd){ float t=.0008; for(int i=0;i<30;i++){ float d=-sdG(ro+rd*t); if(d<.0003)break; t+=max(d,.0004); } return t; }
float fresD(float ci,float eta){ float s2=eta*eta*(1.-ci*ci); if(s2>=1.)return 1.; float ct=sqrt(1.-s2); float a=(eta*ci-ct)/(eta*ci+ct),b=(ci-eta*ct)/(ci+eta*ct); return .5*(a*a+b*b); }
// only the upper face is sandblasted; the rim is ground smooth
float rG(vec3 n){ return n.z>.97?uRough:.10; }
const vec3 ABS=vec3(.25,.22,.23);
`,Wl=qo+Kl+`
in vec3 position; uniform vec2 uCount; uniform vec2 uMapSize; out vec3 vE;
void main(){
  float id=position.x; gPix=vec2(mod(id,911.),floor(id/911.))+.37; gK=0.;
  vec2 q=fract(vec2(.7548776662,.5698402910)*id+fract(vec2(.6180339887,.4142135624)*(uPick+1.)));
  vec3 l=lightDir(rndw()); float top=uT+GZ+.0025; vec2 sh=uL.xy/uL.z*GZ; vec2 lo=min(-GB,-GB+sh)-.03,hi=max(GB,GB+sh)+.03;
  vec3 ro=vec3(mix(lo,hi,q),top),rd=-l; float w=uKey*(hi.x-lo.x)*(hi.y-lo.y)*uMapSize.x*uMapSize.y/(uCount.x*4.*HSZ.x*HSZ.y);
  float ch=mod(id,3.),ior=1.505+.022*(ch-1.); vec3 E=ch<.5?vec3(1.44,.78,.78):ch<1.5?vec3(.78,1.44,.78):vec3(.78,.78,1.44);
  bool hit=false,ok=false; float t; vec3 T=vec3(1.);
  if(enter(ro,rd,t)){ hit=true; vec3 p=ro+rd*t,n=nG(p); w*=fall(p.xy); n=ggxH(n,rG(n),rndw()); if(dot(n,rd)>0.)n=nG(p); float F=fresD(-dot(n,rd),1./ior); vec3 r=refract(rd,n,1./ior);
    if(rndw().x>F&&dot(r,r)>.1){ rd=r; ro=p-nG(p)*.0015;
      for(int i=0;i<9;i++){ float d=leave(ro,rd); p=ro+rd*d; T*=exp(-ABS*d); vec3 g=nG(p); n=ggxH(g,rG(g),rndw()); if(dot(n,rd)<0.)n=g; float ci=dot(n,rd); F=fresD(ci,ior); r=refract(rd,-n,ior);
        if(dot(r,r)<.1||rndw().x<F){ rd=reflect(rd,-n); if(dot(rd,g)>-.001)rd=reflect(rd,g); ro=p-g*.0015; }
        else { rd=r; if(dot(rd,g)<=0.)rd=normalize(rd+g*(.02-dot(rd,g))); ro=p; ok=rd.z<-.001; break; } } } }
  vec3 g=ro+rd*((uT-ro.z)/min(rd.z,-.001)); vec2 c=g.xy/HSZ; ok=ok&&hit&&max(abs(c.x),abs(c.y))<1.;
  vE=E*T*w; gl_PointSize=1.; gl_Position=ok?vec4(c,0.,1.):vec4(5.,5.,5.,1.);
}`,Cm="precision highp float; in vec3 vE; out vec4 o; void main(){ o=vec4(vE,1.); }",zm=li+`uniform sampler2D uPrev,uNew; uniform float uFrame; out vec4 o;
void main(){ ivec2 p=ivec2(gl_FragCoord.xy); o=mix(texelFetch(uPrev,p,0),texelFetch(uNew,p,0),1./(uFrame+1.)); }`,km=qo+Kl+`
uniform sampler2D uPrev,uCaustic; out vec4 o;
bool inside(vec2 p){ return abs(p.x)<GB.x-GR*.4&&abs(p.y)<GB.y-GR*.4; }
vec3 caustic(vec2 p){ vec2 j=rndw()+rndw()-1.; return textureLod(uCaustic,(p+j*.026)/HSZ*.5+.5,0.).rgb; }
vec3 paper(vec3 p,vec3 rd){
  vec3 E=caustic(p.xy); float tt; vec3 nn;
  if(inside(p.xy)) E+=(1.-uKey)*.80;
  else { vec3 l=lightDir(rndw()),q=p+vec3(0,0,.0008); if(!enter(q,l,tt))E+=uKey*fall(p.xy); vec3 a=cosDir(vec3(0,0,1),rndw()); E+=(1.-uKey)*(boxHit(q,a,GB,uT,uT+GZ,tt,nn)?.70:1.)*skyD(a); }
  vec3 h=ggxH(vec3(0,0,1),.075,rndw()),r=reflect(rd,h); return uTone*E*.965+fres(max(-dot(h,rd),0.),.038)*(skyS(r,.05)-.45)*(r.z>0.?1.:0.);
}
float glint(vec3 d){ return 7.*smoothstep(cos(.26),cos(.08),dot(d,uL)); }
vec4 trace(vec3 ro,vec3 rd){
  vec3 T=vec3(1.),L=vec3(0.); bool in_=false; float ior=1.505;
  for(int i=0;i<9;i++){
    if(!in_){
      float t; bool g=enter(ro,rd,t); float tp; vec3 pn; bool s=boxHit(ro,rd,HSZ,0.,uT,tp,pn)&&tp>0.; if(s&&pn.z>.5&&sdR((ro+rd*tp).xy,HSZ,.006)>0.)s=false;
      if(g&&(!s||t<tp)){ vec3 p=ro+rd*t,gn=nG(p); float a=rG(gn); vec3 n=ggxH(gn,a,rndw()); if(dot(n,rd)>-.01)n=gn; vec3 l=lightDir(rndw());
        L+=T*keySpec(gn,-rd,l,max(a,.06),.041)*.8;
        float F=fresD(-dot(n,rd),1./ior); vec3 r=refract(rd,n,1./ior);
        if(gn.z>.97&&i==0){ L+=T*vec3(.905,.905,.90)*.36*(uKey*fall(p.xy)+(1.-uKey)); T*=.64; }
        if(i==0){ vec3 q=reflect(rd,n); if(q.z>0.)L+=F*skyS(q,.35); T*=1.-F; F=0.; }
        if(rndw().x<F){ rd=reflect(rd,n); if(dot(rd,gn)<0.)rd=reflect(rd,gn); ro=p+gn*.0015; } else { rd=r; ro=p-gn*.0015; in_=true; } continue; }
      if(s){ vec3 p=ro+rd*tp; if(pn.z<.5){ L+=T*uTone*(uKey*max(dot(pn,uL),0.)*1.4+.30); return vec4(L,1.); } L+=T*paper(p,rd); return vec4(L,1.); }
      if(rd.z<0.){ if(i>0){ L+=T*.45; return vec4(L,1.); } vec3 q=ro+rd*(-ro.z/rd.z)+vec3(0,0,.0005),nn; float tt; vec3 l=lightDir(rndw()),a=cosDir(vec3(0,0,1),rndw());
        bool b=boxHit(q,l,HSZ,0.,uT,tt,nn); float k=b?0.:1.; if(!b&&enter(q,l,tt))k=.45; return tableOut(uKey*k+(1.-uKey)*(boxHit(q,a,HSZ,0.,uT,tt,nn)?.25:1.)); }
      L+=T*(skyS(rd,.08)+glint(rd)); return vec4(L,1.);
    } else {
      float d=leave(ro,rd); vec3 p=ro+rd*d,gn=nG(p); T*=exp(-ABS*d); vec3 n=ggxH(gn,rG(gn),rndw()); if(dot(n,rd)<.01)n=gn; float F=fresD(dot(n,rd),ior); vec3 r=refract(rd,-n,ior);
      if(F<.35){ L+=T*F*uTone*.55; T*=1.-F; F=0.; }
      if(dot(r,r)<.1||rndw().x<F){ rd=reflect(rd,-n); if(dot(rd,gn)>-.001)rd=reflect(rd,gn); ro=p-gn*.0015; }
      else { rd=r; if(dot(rd,gn)<=0.)rd=normalize(rd+gn*(.02-dot(rd,gn))); in_=false;
        if(gn.z<-.9){ L+=T*paper(vec3(p.xy,uT),rd); return vec4(L,1.); } ro=p+gn*.0015; }
    }
  }
  return vec4(L+T*uTone*.5,1.);
}
void main(){ gPix=gl_FragCoord.xy; gK=0.; vec3 ro,rd; camera(ro,rd); vec4 c=trace(ro,rd); c.rgb=min(c.rgb,vec3(6.)); if(any(isnan(c))||any(isinf(c)))c=vec4(0.);
  o=mix(texelFetch(uPrev,ivec2(gl_FragCoord.xy),0),c,1./(uFrame+1.)); }
`,_m=li+ws+`
uniform sampler2D uImg; uniform float uExp; out vec4 o;
void main(){ vec4 c=texelFetch(uImg,ivec2(gl_FragCoord.xy),0); vec3 x=c.a>0.?c.rgb/c.a:vec3(0.); x*=uExp;
  vec3 k=vec3(.80); x=mix(x,k+(1.-k)*(1.-exp(-(x-k)/(1.-k))),step(k,x));   // linear, then a soft shoulder
  x=mix(12.92*x,1.055*pow(max(x,0.),vec3(1./2.4))-.055,step(.0031308,x));
  x+=(hash12(gl_FragCoord.xy)-.5)/255.; o=vec4(clamp(x,0.,1.)*c.a,c.a); }
`;function Ma(i){let e=[],t=[],n=[],s=[];for(let{pts:a,width:o,d:c}of i){let l=e.length/3,h=a.length;for(let f=0;f<h;f++){let u=a[Math.max(0,f-1)],m=a[Math.min(h-1,f+1)],A=m[0]-u[0],v=m[1]-u[1],p=Math.hypot(A,v)||1,d=o(f/(h-1));for(let M of[-1,1])e.push(a[f][0]-v/p*d*M,a[f][1]+A/p*d*M,0),t.push(f/(h-1),M),n.push(...c);if(f){let M=l+f*2;s.push(M-2,M-1,M,M-1,M+1,M)}}}let r=new Ct;return r.setAttribute("position",new yt(e,3)),r.setAttribute("uv",new yt(t,2)),r.setAttribute("data",new yt(n,4)),r.setIndex(s),r}function jm(i){let e=va(i),t=Dm(i+1),n=(a,o)=>(t(a*.62+11,o*.62+5)*1.35+t(a*1.5+3,o*1.5+20)*.45)*Math.PI*2,s=[],r=(a,o,c,l,h)=>{for(let f=0;f<a;f++){let u=(e()*2-1)*(Qt[0]+.15),m=(e()*2-1)*(Qt[1]+.15),A=c*(.55+e()*.9),v=o*(.6+e()*.75),p=(e()-.5)*h,d=(e()-.5)*.9,M=26,b=[];for(let O=0;O<M;O++){b.push([u,m]);let T=n(u,m)+p+d*(O/M);u+=Math.cos(T)*A/M,m+=Math.sin(T)*A/M}let w=l*(.65+e()*.7);s.push({pts:b,width:O=>v*.5*(.86+.14*Math.sin(O*3+f))*(1-.18*O),d:[w,e()*60,A,v]})}};return r(90,.86,1.7,.8,1.7),r(84,.6,1.25,1,2.1),r(34,.34,.85,1.1,2.4),s}function No(i,e,t,n,s,r,a,o){let c=va(i),l=[];for(let h=0;h<e;h++){let f=(c()*2-1)*(Qt[0]+.2),u=(c()*2-1)*(Qt[1]+.2),m=c()*Math.PI*2,A=t*(.3+c()*c()*1.4),v=22,p=(c()-.5)*r,d=(c()-.5)*r,M=[];for(let w=0;w<v;w++)M.push([f,u]),m+=(p+d*Math.sin(w*.4))/v,f+=Math.cos(m)*A/v,u+=Math.sin(m)*A/v;let b=n*(.6+c());l.push({pts:M,width:()=>b,d:[s*(.4+c()*.8),0,a,o]})}return l}var Um={5:i=>{i.moveTo(.55,0),i.lineTo(.12,0),i.lineTo(.07,.44),i.bezierCurveTo(.26,.3,.6,.36,.6,.67),i.bezierCurveTo(.6,1.02,.18,1.1,0,.88)},8:i=>{i.ellipse(.3,.235,.215,.235,0,0,7),i.moveTo(.58,.735),i.ellipse(.3,.735,.28,.265,0,0,7)},7:i=>{i.moveTo(0,0),i.lineTo(.58,0),i.bezierCurveTo(.4,.28,.24,.62,.2,1)},3:i=>{i.moveTo(.03,.11),i.bezierCurveTo(.18,-.07,.56,-.05,.54,.23),i.bezierCurveTo(.53,.42,.36,.47,.22,.47),i.bezierCurveTo(.42,.47,.6,.54,.59,.74),i.bezierCurveTo(.57,1.06,.16,1.08,0,.88)}};function Gm(i,e,t){let s=document.createElement("canvas");s.width=s.height=512;let r=s.getContext("2d",{willReadFrequently:!0}),a=1,o=.06,c=M=>(M/a*.5+.5)*512;r.lineCap=r.lineJoin="round",r.lineWidth=.215*512/2,[...i].forEach((M,b)=>{r.save(),r.translate(c(-.7+b*.86),c(-.54)),r.scale(512/2*.92,512/2*1.08),r.lineWidth=.235,r.beginPath(),Um[M](r),r.stroke(),r.restore()});let l=r.getImageData(0,0,512,512).data,h=(M,b)=>l[(Math.min(511,Math.max(0,c(-b)|0))*512+Math.min(511,Math.max(0,c(M)|0)))*4+3]>127,f=va(e),u=[],m=.16,A=new Map,v=(M,b)=>Math.floor(M/m)*1e3+Math.floor(b/m);for(let[M,b]of[[.07,700],[.057,3e3],[.046,8e3],[.036,16e3],[.027,26e3],[.019,36e3]])for(let w=0;w<b;w++){let O=f()*Math.PI*2,T=Math.sqrt(f())*a,g=Math.cos(O)*T,P=Math.sin(O)*T,_=M*(.88+f()*.24);if(T+_>a)continue;let I=h(g,P),R=!0;for(let H=0;H<10&&R;H++){let V=H*.6283;h(g+Math.cos(V)*_*.8,P+Math.sin(V)*_*.8)!==I&&(R=!1)}for(let H=-1;H<=1&&R;H++)for(let V=-1;V<=1&&R;V++)for(let W of A.get(v(g+H*m,P+V*m))||[])if(Math.hypot(W.x-g,W.y-P)<W.s+_+.008){R=!1;break}if(!R)continue;let U={x:g,y:P,s:_,f:I};u.push(U);let Y=v(g,P);A.has(Y)?A.get(Y).push(U):A.set(Y,[U])}let p=M=>((M/255+.055)/1.055)**2.4,d=t==="white"?{field:[212,221,229,236,205],figure:[150,162,174,185,140]}:{field:[176,185,193,168,199],figure:[226,233,240,246,219]};return u.map(M=>{let b=M.f?d.figure:d.field;return{x:M.x,y:M.y+o,s:M.s,ink:p(b[f()*b.length|0]+(f()-.5)*6),cover:.93+f()*.07}})}var Lo={type:Vt,format:Lt,depthBuffer:!1,stencilBuffer:!1,minFilter:at,magFilter:at,generateMipmaps:!1},Fo=class{constructor(){let e=document.createElement("canvas");if(this.gl=new Aa({canvas:e,alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"}),!this.gl.capabilities.isWebGL2||!(this.gl.extensions.has("EXT_color_buffer_float")||this.gl.extensions.has("EXT_color_buffer_half_float")))throw new Error("WebGL2 float targets unavailable");this.gl.autoClear=!1,this.gl.setPixelRatio(1),this.gl.outputColorSpace=ti,this.gl.setClearColor(0,0),this.canvas=e,this.size=[0,0],this.cam=new si,this.scene=new Un;let t=new Ct;t.setAttribute("position",new yt([-1,-1,0,3,-1,0,-1,3,0],3)),this.mesh=new vt(t),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),this.show=this.shader(_m,{uImg:{value:null},uExp:{value:1}},{blending:dn}),this.maps=new Map,this.items=new Set,this.busy=!1,this.slow=0,e.addEventListener("webglcontextlost",n=>{n.preventDefault(),Hn===this&&(Hn=null);for(let s of[...this.items])s.fail()})}shader(e,t,n={},s=Jl,r={}){let a=Object.entries(r).map(([o,c])=>`#define ${o} ${c}
`).join("");return new Ei({glslVersion:xs,vertexShader:`precision highp float;
`+s,fragmentShader:a+e,uniforms:t,depthTest:!1,depthWrite:!1,blending:dn,...n})}async compile(e){let t=new Un;t.add(new vt(this.mesh.geometry,e)),await this.gl.compileAsync(t,this.cam)}pass(e,t,n,s){this.mesh.material=e,this.gl.setRenderTarget(t),t||this.gl.setViewport(0,0,n,s),this.gl.render(this.scene,this.cam)}draw(e,t){let n=new Un;e.frustumCulled=!1,n.add(e),this.gl.setRenderTarget(t),this.gl.render(n,this.cam)}surface(e,t){let n=e==="letterpress"?e+t:e+(e==="washi"?t:"");if(this.maps.has(n))return this.maps.get(n);let s=Vo[e],r=new Mt(ji[0],ji[1],{...Lo,minFilter:Zt,magFilter:ft,generateMipmaps:!0});r.texture.anisotropy=4;let a=t==="white"?1:2,o={board:0,letterpress:1,washi:2}[e];this.pass(this.shader(Hm,{uSize:{value:new _e(...ji)},uKind:{value:o},uSeed:{value:a*13.7}}),r);let c={blending:cs,blendEquation:bn,blendSrc:ri,blendDst:hs,transparent:!0,side:Xt},l={...c,blendDst:ri};if(e==="board")this.draw(new vt(Ma(jm(1949)),this.shader(Em,{},c,Go)),r);else if(e==="letterpress"){this.draw(new vt(Ma(No(1958+a,900,.16,.0022,.085,.8,0,0)),this.shader(ql,{},l,Go)),r);let h=Gm(s.numbers[t],1958+a*7,t),f=new as;f.setAttribute("position",new yt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("dot",new Di(new Float32Array(h.flatMap(u=>[u.x,u.y,u.s,t==="white"?-.035:.03])),4)),f.setAttribute("tone",new Di(new Float32Array(h.flatMap(u=>[u.ink,u.cover])),2)),f.instanceCount=h.length,this.draw(new vt(f,this.shader(Bm,{},{...c,blendSrc:ls},Im)),r)}else{let h=this.shader(ql,{},l,Go);this.draw(new vt(Ma(No(1939+a,170,1.7,.0046,.13,1.6,.4,1)),h),r),this.draw(new vt(Ma(No(2005+a,420,.6,.0028,.08,1.2,.4,1)),h),r)}return this.gl.setRenderTarget(null),this.maps.set(n,r.texture),r.texture}photo(){return this._photo||=fetch("data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwQDAwQEBAQFBQQFBwsHBwYGBw4KCggLEA4RERAOEA8SFBoWEhMYEw8QFh8XGBsbHR0dERYgIh8cIhocHRz/wAALCASwA8ABAREA/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/9oACAEBAAA/APm1nUqCQOucccnOabg4yzqw7HjoPT/PSkLAgjdznr/T86Rm4yMMT0FDgEODj+7k8ccdM/z9aXADBlBbjBzxkY+vWjcQxAGSRkAkH2xSocgH7pzxnv3p/lg78AYQfKOgH496TG4MB82Sc/L1H+e9IVLjBLHccU3bu425HT1ye/1pWOwZJJ7emKejHgoCOqk9s/5702IDA+Xf1yBnv2/lSgjARf5f0qMthyNwZgQPwpON6jJB9Mdu+aZEcAoSBg85696Mq6HAOQCT8vTH8qbIWEXzEtznCj8frTmDEFFXDdAASaR2eNOc47DPH4/57U0ryW3d/wDP+NKijGSCAT1Bx/nntxQcEksM+vBH45pzqQQOx5B+nHNLwSpG3gdfXNPKq52fxnoalRdiYK8hRyQTk+hFXFOSo4BGcHHTmkLbcrlT9TjFTLmRV/hXHBNNOSy8nJ5ANPTaAOWBPXOf8kf4U75sq6EAe/f3p7AK3G4c84xzxT22jJCg++e/+TQo2tgDoefTH09/6UZIYHYcddo/+tTn4jOVQH1x36UYIGWOfcHPAHGOaTBRAchdxznAwOev+fWk5bbg4Ujgnv8A/WpVBduTjjAyO3X8O9MdsKSR8wBP8+M+nFBULj5uccccjvzSJlyCTzxgZwafwNpduAeh/X3oXknAPoec7frSjIK7DuOOMH3xU6kn5gxBA6g8/wAqZ5rKCiglcY6dBTlOcrxwOp6c/pREpwCxAwOe3NScdAMAjjHoKlDY2ZyvfFSOzABgdwPJ20H5kVV5ViOAeKdtP90EA/mSfzpwQMWIOeM5zu/OhVZlAzgNwOcfjQqna3zD5jwM+1Iy5J29OQCx9PemLCxBLMTnAIzn8vy/z3RjtYsCu09Oxx0wKDglsMAD6jB/z/hSE7yDu2nqN3fnFNZhvOMgEAc9Rj9KUHIbggDPUdT/AProP+sLFThj8zAcmnE/Lz3bGev+TmmuQH54GPl9ceufr2pU+QA5Iz3PP9KX7pdySAMjkYxjv/n3oGAowx+Y4B9Sf8//AK6RiWPG3IyAB/LimyMCME71x3/lTSQwA5IxnI56U0NvYheh6ZP9frUDMc8AccEA/wCf8mo1ZSN33iB1HT6mmMzfKrBjt9e1MdxGuW28cBQOKYznAQvuwvzcAD6/pSK3ys2ck9261CZOo6LnIwDx+dMZgqrg5ZR971x7UwMA2Mrgk9RxUIdeSOWPXH4f/qpDg4GcuBnjv/kmmRYVSxK4I6cc/hirDnBCdMdPaoz869uMf5/nUgXJwpyE4IB6n39P/wBVLExjB6tgZK5xjNGMKQe3X0Jpo525YBWU8EY5/wAakYOc4+8eRn0/z/WohCpYcNkAcng9s/rUsRw5VsAr1J9fWo3Ri3K9wAQe9LhgAhLIc4PB47f5+lBAIbcRj72eu40FVVwWyw5wCOPcf59aIlYoQPpxwfzP+eKagLMBty2ehb680jHkEqBgc5/nUexixKkbj149P8mkVGU9PUY6gen86j+8SjKQwHJx3/zj86D14OSMDjv/AJ/pUDBlU5LMMZAz/OmbAwyAQFyuB9PakwRwTgdMr3GaVcLuZASTwScZxj0/GlQ8A8DA65460+Rw3GM54PUHHbvQhxh2yACMduaOrbs/iD7d6uBztbcd39Ke/IbBxzxx3+lNy2flwCPbPHr/AJ9aZyCW3EAc4K4BpW4GSSwOSRnueoo3fKJCSSOc9c4oWMqdoXgDOBx9adxvUqSWHTPfmnEuqEcHgcemf8mmsQV4yMnoB3ozuO0nG4cDHX86UvlyNuF+8B0/yf8AH8ahfIU53K3qOevvUiFQfmJ9/Q496RVUkFWJ7A/5+v6UiozZJxuJ25J5FP2lTnayk8dTn/8AX0pgTJyCN/U9/wAxUb4LBVbAx29e9Pbh8scYHHOd3HWo3AGAuOpJ47Hmns4SMBR1ORjPAx/n/OKRhHKq+meSOeKifAQAgEdeOlOGSu7GAO/f1x+tJuGAQff60bsNvc9eBzgenX/PWnMuGKtgEDGOoH+NSNgMroF4IyD+Pr1qwxQKCuSeCM55/wAKnjU4yCcPzjpn/JpwTC4LjsO5zUqSFYwAG69AfakLuwbb93qMd/8APrSggY2nPc4PI9v59fSpMqwyu3Az9T3/AB60KuFVS2MHjn8RmpOWAJOOmM4NPHyncT7Ek4oKcEneQRjp2+lKrHAIJ9Rg8jkU7JKq4+7wfXBppYLlVAC+oGcj/P8AKo2fB4QDcO9OX7uEG7AwFJz0PvSPkMFXIB657/jQpABHJGM465/+tR91sE/PjI7VESCflRvYjkjjp0+v5ipBzhhgnkZYYqbLgDODznHH196cpxHleEXvn6UzeN46kE9O3bj6VKI1V22KBnAUHt/nOaVWQRlRwvGQTnHTrT1cncS5LLnIJx/PpUiuGK5+Y8cn+QpQxLBcAgA8k9/61J8uwj5Tt+Y47/5/rS528bj6AUIGZgoXcD7d6eMBhwSOjZP1zxmneWxVmJUL255IxUXBRSSpyOCen1owD0x8xxt9f50EbiSemMjIxgetNxjjgse3fFN3KysFXocqMdPXj8qRh8gAJ4+7g/5zTioJwck+nrmgjHUZCntxx/k0kbFl9Vbv7/jQUOBhirAdM0bSyBccbvunvTgpZW5wSQOe/wCI61GwG/oAAB7DP1/z+lPB7D5RyeRjJpuVKgBTuY4P6cY/OomJAIBVsH8j6frTJHKllBwxPXvUBH32Hc4AH+fSkJDg9Tx9DmomK4AwSgBxjqBiomAJ2nDL78CmqVYfKNpPU9QKdIUTAVsls8jJOP8AIqkyBsYBwew6j+hprSgfLlSx4KjjpVd5drY5AHzD1xjoaYXDDK7jt4PHHTof1qRNr7sHA6c5z2z/AFp7MMqzA54J6cdc0/cm0EHnOD2/A/nQFKk9N3Qccg05sIFZi+ffjH4f56UGPZIAGYgZAUg/571JGCCAQqjJwce3b/J6UjBtu8HoAwA59KkRQF5LEBu/Ug0+ID5tuRwTjpUPlOEygxtJoELcrj5jkZH+frSOowHB6DBJ+p/xpUYqpJY7eBxjj0PSnc3ByV244wTgdevvTcDPIzubBY/X8PSmMu4MdpJXJwvXHHv9KeWBbBPzEc7R1/zioWTcWywGTgA9BzUJwhYkkYHOBSgZY84ZueO9Rz4DIO2cbV4/l9MVG/zANkt1xnuKaE43LjA5+93/AP10xwxJXPy+g9PagqApyDgHkbeM9ev4U1CVi2cMp7nn1H+f1pjuquVHfpUkbsYhlSDk4P508z5KphT1zx/nFWcNuwM4bkgDtjtQzDbk4+XP3s4Pt+PNJuBXBGAT154Hp+tCuSuMEbh0HWgbXyGbaM5ALYpxCBgrsCwyMDuOn4UqlS6jAI9c9Kkdtrhhxjn6c80m9eiBuRkZ4J5pF2MTkc8fKGPANIuwFX5JB4waCCuc7hk9xlf1pTnrknBxjrimBSgOQBt4JPak+QjgqFUZyOmKN2FBYAkgEbSCDz7fhTApVgcAEc8t09/8+lLjIIyR/LH9aUhskr8+3jHY/hSBw/yhtvOCVHvzTCQ7yfeG3oBwQacGTazEYkPQH/P+cUwOULAYx05H5/596FwQck457+3b/PelZANxCkckkjkjnpj/AD0pGJALBlOfTp7804bXKgFTHk/Ng5JzTwo2csd/TAPcUqmMPyD0429v6cU8EEksF8wYGc/4/SrMRK7ztyoGSMjmrDbN2Q23DdR2/pSKoZhuOIwOhPIHYfXrSA7iAfun0qZcs7McsTz6elKMlj/e6kg1OyoQPlC45/X0/wA9KRRmTBIx2GcH0/wpQFVtrZKDIwe9KWBDYbGeM+9KB5vJZsdjnGPxp2CMN8nXjjAHP/1qQH8OSMdhTCoO4Z4I4Oee+aMr/Evy5wTkcHHr7U0EOnoq+/FNPzHOMfNkjJwBTseUSQM4bmhdq7gBwOCeuMU1SBtIIK/3mGOCDT1ZR8oZlII5HbnIzxSM0jbQrHgE4GKkBIcAAlhg7Tkfl+NPCMOWIYjoVP51MWKAIrEFj65B9/0pyDagB5B+UYXp/kU4ZPBAOeARz/XmpERMhmz/AIUqA8KOcnHvUhGGZD0IyecfT+VLtyvGOenPOOKk2hQAGLDpmmAMBx0HBDHjp2/T86bHuZurA9iaR1O8nLYHc9f/AK/40u0lQ5UHaMkg9aaFb1yD1yeRUQQ53qAq+4xj1604rhtuDgjJwe1IBsQbAR3yc/57UihiV6EYwFI6f5/wpxBxkjKj1OOvvj2pwJwBjjPJz6U2Q4aQcnp90dfzpXZmBYAZzgHPf/P86aM7wON7dADzwP8AP5U1ioGQflxg4BH+f/rVFnPIO4keuBTW2tt4yR82F/z7005Ykenp+f8An61G5O1QNpJ4OMevcVGzlnYBACvygAY/z1pSqDklS54z0I46d6qSYyyqmMtjjnHoKZuz82Tz3/pSFxJHxkk+56f41E7lY1OwdfTGT+fTpVS4PAUg4PbqRVORSDkHryc8enalw7FCGJRuOfSpfMcR4AOG4JHYf5FOI68MG4PA45qVcNtXOOOgp+TEw4+6OehB7fh3qZdyhQ4UkHIHoPqKVVG3JXAzzkfpxUoQYcHPryOoOaQqCfmwWJ5HqO9TfISCF3HHAIoHyA/dyfcc5p6nLYAJXHp+v0/z3qLzBg8kIR1JwcDNIDuVSpHynAAGMH60wbdr7V6e3+eKRVdhnOQSenc/5zRJjJYscYxknr9T+dRsoG4H5T0x15qTB8sMAePy/wA8VE7ZIwOnBHpUbjnjlX7Y5xjvTVB3NgYYfpULbf4lxxwOoNOxjIJ5C9CMVCyBSQVba2BgfqOKBEpUALwex5xUe9mDZLMD/L/9eKGDFS64GQTgYBxgCmyIVG8Yzt45xilQFWx8p5wMCjZv+bBOf8/zq02GC4DE9gcD/PFNz0IBx3wD0BoB7nPGMjGD+XenLgAYb3yW700gtkuSSD6+o9e9SKQqL8ze5P8An2pC3IVRhh8o4xT9o4KN24AHIPb6cUMPnUg42j1xn05pucr8pBOOQPWnADysqwA6HPcH+dL95mBbqc5pgBXBbHAxwfz+lJhihPBU9we3f+tNU7UQDaMkctjAH+fekVyWDFgCBjH9evNO6HGEPuo59/60yQ7wrDKkccDv6expep3SLyOQDjj0/wA/WlAVT8wJPuMU10HoBxyccml+8CS/HIHPT/OKZtUYKtg9AOn5UNIZmAB7jA9KSRgGXGSRnqf8/wCfrTidwYn5mGMkf1/SlQ/IB95z1YkEnj/Jp6IdoyCG7c5IoGFYBWQLnp059Rxn1/Kp1jXZkZLHHap8OSwUFiOoJ6en+fanhigClSCR0ZTx/hTwQIVVsc84zn8KQZypONx4DdhzxU6Jk8nnHT1Hv680qKMHA4HXOcY//VUikAHPr1x19qeBgb/ung89f1+lI7BWACMe2R/D6/zp5wzBTjoMDpg/5/yKa4DAqyDcTtGRnHFDgpsGWwD19TjimkDDYYL04xzmlTaFGATkHjt9KChDjnJ9xx9KQbsHrkDknimodgAXtn/IAP1oLADIbG7nA5zTOQ+QFCZ4459KUllGRgsB1HHrxn3p6KAOgEfcf5/GhQAdq4B/zn2pQoYrngk8c4/Cpiu1gCuQO5Gcj+dSJjcOOT29Pz/zzT/vKSGySSASeuO/61MnK7thB6nAFOWYsQEyW6jcP6U8A/KQSfUY/rTjln3cc8ZPrx0py8AfOMenTJ46/wCe9SMGVtrMApHUc9/6Uj8ITn8B6/Woz8xYswAB+9n1pvf5gMrjBHHHXpQznPAHy8Y445qJuXOQTnnrw2e/t0/Wnsjq2TuPbv8ASmCMFs4JYHkZ68//AF6duMkW0AYHAJ4pjFg2C53Ke1Ip+7kk5GBjkmnLn5sg5AwdvQ09lxyQADjr296idiFUZJC5wOvHrTiRjPQeoHeo5BzhhtTvx3phYg5Jwo69f8jntTHbBXaAOMgA1E/JXGDkcbRwfSogFDBgCwPYDg+/6UqRhjg8AY6jv9elRTEx78D5gABUZjJjA+bdjPzcZ9KYVynAbGME9s1FJtRSxztXqQOV/wDr1BMpcZHA5OM9faqsxBQAKpB25APA+v5VB8pVSDx69Pyz/jTWJBRVVQ+4nOT3/wAmlOMEAHaBlucZxTnZnUDg5GAOeDU6fKgDNgDk9wP84qYLhgwyApzknge341OMFQTgAHAGOR7/AId6kUeWmBnb0zj9P0pQS+1QoYHjng9RzRtYlsvu29WHHPf9c/5FPQqSR0YkA5XJx6UM21QvOTySetB3udp3Z7AnrgUgy5DA8Z5APb/Jp6KrI6AqyZwN/FMSMYbAHI6HjPP+eMetM+UxjADquM549uwpzjKkgcfy4JqMI2OVypznPPFM8w7jkkEe+OfrQxAbcAeDznv3xTGI3El85PG5Rnp7/So1Ik+YMSCflIPI4x3oY8jBAK9SOM1GGVWGBjB6+n40wJz0ZxyABnv/APrp3DMGGAdoz2/GhoyRwvfqSBn07f5zUAjYZVeV/vZ/HqPwqXywQMsMk8gdP89aYIwR8oAzyOeeR/8Ar/Kp4lIUHO7njIxzTAgYgjbgA4bOcf5xQd7j5QevXnn60gG052jjqpz/AJ9KApd9zHJJHBbrxjr2qQH5FzwecORgH/Pp/wDWpqvvblMrgA7T/L9aPUsCD2yOpz1+lCsu5Sx5HIA6gGpWXK5OMnqDyM/WmA5DliCw/v8AGDmnRquwMMNn05A/z/nrQiBBx0U8EDt34H1P6U2UmPO1RtB6nGR24pGzjLglvXPt6UMAFyGGPrTth3ckk+57f5xSbfKOGGCeeex/KkJ+YquMY545x3/z70jLj5jGMqB8uPvfn+NNLb17gjuTwM0pAGQOVxkjHH+etNUM7Y6AH1xg8eg56U1+ZAgOD36cn1oG2Mlsbge/fJpN2UIA6gDPt1H9fzoBBOAFHcE5GBjp/SiM7pCo2gfdyf8AD6ipyxYM7KSc4Kn/AOvTUCDIJB65PuT/AJ/Kp4Cyt8/zZ4yelTwDy33HOeuMdDipJP3rqVIC88kfhn/PtS7t7EttDLjrz+A/Cnx43AkYCevXjr24/wA/SpAeAGwACOO5/r609cuQeB/DgkH+dK74IKhcg4IY8eualwMAA9TgkduOmaEYMGIOFI5FObJYbmPygDPamkkqTuwo5OePyxQMYTgAjn8f8mlVc4wBhSPbHtQgBVEILY5x/wDXpu4EDAVjj0zxj/P60zHlyZxtUjpnpzxQeCBjnAHTr6CmsBhgMAdsgEdelJxhRjnPqOc0Al8sh5xgDb39/epS5ZCeRgckdf8A61Jh1ZWBXnnB6YpTIQThcNyCVPH+f8/RyKUDcDHT/P1qYvhmJbg9OO351NGSQAA2emCOvPpmnMvAXgDvg/4fiaeD0J6Y45zg04BgxJwD97OMHt6UoYqVY8MT0DY4/r6/jUrDeVYnHPHv6CkQhgD0z6f49qlZvl+XJwc9Pp3ppUgDJyo67f8APuacdiNv3EKOwOSD/nFV/LJJHIDckk96aFUknZuYk8Y/X2pWXAKMxAPBHvzz+lIzMTnb8jdcg/0+n+etBGefmAx17c0O3yDAwAevH8qM4BAHODx+nf8Az+dNJJKgYY8DjmgASk/M2Vxkfj6d+9I3denuO9NRgV6gn7vXP/6+lNZgSMLtYgE9CCen9P501mbOQxVyM89u/Tv2qN2+XaFOD+AOOv8AKoHODkdzkY6cUmwyDAGfbPanj5cEnLHkcdR0qOdGkG4kY5GT39RUbEKNhyqj+f8An/PrG65PA7j8sjJ+lQ7txZ8JgnJBz09hUE/OOQAvGd2c1XuUKFCVOSTzj9KjYcAg4VR93OAf0pHTn7gAJxtIz+NOlO47twwc98ZH5/SmDAIkBLc4OBVth5ibXwCemPX1xQGAcqp+U8jjt+NTJhT1O08nOf8A9dSqNxXLDDf5yafEAwLBuSO4yD6f0/Onyg4C4C5Axzg9+f8APpUTA7vkyc9O3bpUqoDvwwUAd+ppNh3bgTwcH0PcZp5VAzJGCAOij0FOiyYywxkNgk4xjtSno2V7cduT7VEFAiJxnJ+YA98VGBvCcYB7Hrn60SLJ1ICk55z2/T1qIFjtK7dhGeMce1IFxHg5xjsc856fzqEcbVJ4GBjk49KUjeSOT0A4zn/OaaY5GRzgnIzyMHP+RTQO/PPU9s1Io++u0Meec/5/yajePJYkHIIyfX3qREDLgg+nQ9v8mk8nAGVwAPbApjRfKc8sTyQegx7UpiOW3Dn7uccU7ygVwG6jJzxnj/PpVL5H5I5Awdxwf/rfSlAUALn5T2I6/wCc1L5uQAF3DHU9M0xHwhDYCg/xdv8AP9aXeTjDD0GeaQscEpgOx6YqUZGSxznmmDKN82OT1PGO1Olzkgng9Mjr6fyoCttZTnbjGTz2pdioQxO5j+lAkMabiQVGTuJ9uT1ppQOeAD3Hf3/pSEkBgDlTwMHJ5pVk2H5PlQnHHPtRuxwxG3r9OfbvQSCQOjdevNNLktu3HPvSnnkksMZ4PT6/jSYPOeDnOAckc0RA4HIG447jn1oVto+VCCfugioW3Bidnz4xlmzT3UgBgfmPJx2P9B/h+SFsxZfO3GMnimud2G5IBzzxn/OaUONqlWCsTjB6nkCpFPBfJxt5LdT/AJ/xp6g46YXIGehz/n/JqZSMBFHOQPmzk4+tOjHVFUrx+nt/nvU2FBONgHv8uam2EIu37+B1OP8AOSf85pseVLDjnjJqYEu+Oeev1p24lMnjnJwc/wCelSICcDkgjHydzT2lKtuG4Ljp6Dng0qEOxGwgcHPp7/zpdpCMwUYHzAnABP8AKkKAhyRvH90jk0izEDBZc/3feg5ztI+UdSDjjp+NJIcqe3QY65/z/SmbwvcseuO3+eKFAAB2gMcckdOKE+7gKAwPQcH/AD/jRggkg9TgDPcjio2XOOAwYDtu+gpu4qw6DjJyfzp2GzsDnJ6Z65//AF/ypwbB5Uc8kg5H/wBenlsDIzj15GP508FWZcbWBxxjPH41KG+UZAwBnHpUu0AFuN3LMT/OgMwOCdpC8Dtn/OPyqQMGVuCp68jkD/8AXUhcrhSucjkE8jjjqf8AOKc5CyhlwADk89vX9KkDMxIUkMefY8c5oUKrDIIKnIKjP4f59Keu5iMcEZYAd/r3pcYAwS2MMCR7f/WppwrEbgWPPJwf89aJGEYG1Qrk9h3qMjD/ADY3Ywc/596QgEjdxzgkDNCcDk5GeO+M9KjZzuA5Zc9R+Pb8qe67I9wztwQxbp+nekwDIpYkE8EZxg0mMr905I3D34//AFU0uCPmBA7dj6U8ZKYVN3X/AOt/SoC6EkY+Y855z/n60FQC5IAA78ZqPadrYHTBHy//AK6ikKhSflBJycHoew/IU0qzYKnJ6H+n8qmjXykBHzH6ZxSZV35XpkYBpq7QV2AgseTnB9fx6VA6qA5ZwWIzgdP0FV3AQHIO0DhepJz7/h+tQSABCAp9s9jmouXXaoBLdAen0zUchYncCSg4I9jikZTIQCSD1+XjHU9aYxZXKjGRjk/59cU3zc8tu45wD09elR43ICFG7vwBj/PtUijIbYo/A4x+FWFTa+wkBgCCSM/571MgCuxBwSQvAwOtSRtnJxnIAGOR6Yp+WbGMbc5zjg08vhUIOMd8/pj3pqgkHezBvvHOR6UOViGRjaw4JHX8P89KVTkY3HIwd3f86VBH5nzMSAvv/kU5QwBATAznpwPamqQqFWZtxIJ/D19u1Iq/umxnnIA70BRlgMj+Fvz71ExYqUPLLgKev1qNcRquSML1G7pTmT5iWYnbngZ4qF4yQcFflGc+vvUeSUYEblH8KnGfwP8AKpfnZSG5x2IHTPSlj2hVDZAxkDIOfWnM6hm2BiAeMDOD/nP5VGsfQ4AA4wf1H+fSnkH7yg5YZ+7x7/5zSwhnTCgnGc+9P8oovzEEH7pB47UojUfKo64479sCnmNnGSflGBgdqw1Ab7q5IPQcnkinPJllxvznp6Ui5Mh7k+opGcKT/wBNBg+uP8/zp67WABYNnjAHJ/yKVMkKC3Geg/h/DilGGUrlWPXjjtUgIDhiWJ9cdv8AIqNWZUJ5U4JUA49xUibnQErgjnLd/wD69KGZ0KEBuwz34FMVl8zyjkjHGDjsP1z/ACpd2114XAGPvc0HLjkEYGTnjPH/AOqo1GH+VuF7Z70+VgpjI27Qc8Z5/wAimqoO4kncR6dfagNlBk5ye3enNuOCQM99x4/OmqeCFcHPfHSm7gzvwPujgHOR/n+dIA3mkjhF9f8AHt9KY6lWyTweVwc7en/1/wA6eMsy8LgZ6jof/r1EAZGOW+bHDDg/j+NObasTHtjJI/Xj86UFWVhkhgcY9f8AOakDAklSMv6cDHvUykAAnAIOSM42/pUsWCN38I5wT60ZB5Uk59Vwf/rVMXKfNx0BJ5/PtUqAYBXkn07VJgknILY9D2pu07y3zAZ6EbecVLtw2Tt3Z4yOg475+tSDcsikD5RwSSevNKRwCxDP1BbnH+cH/wCvT1XsTyML8w/AfSlRFZGJ53DByOv4f560bSQcdOgB64/yacFYDJ4HGSc85qJEHcZ3HGOmAOaUgEkhTyeq+n+cUjEsMgAqOckZzx/+r86j34+XJDY455pW3L8rDpkfMM479qAp4I5Y8gg9OcVHnn+EHHpg+hz+P9KRjvweMFiOnTj/AOtSFl8zBJB45U9fcU/OVba33ck5+n/1hSKwEvJyeoOalUkbhwxPOD/j+FPSUbsjBYD5mBHX1qcNuXactuPIHTH0p2/5xhWJ6Y4z3/H04+lSB+QSfmJPt0H/AOul5YjggkDk+lPUjYQpy3X2p6lkZgWPP6H+dOBAA4yAMYC9aF3dRtIx26f/AF6d5px8rgH72MZGPr60ocjhmOTxz1NNZ9zNg4yPz/8ArUyVh/EAuTgf/q/SlB3nnpkgmlPqzDngZGP8mm7gMnAz64/GlO5MjABx83TjsaaXUEnIbccdeR+H4fpSKpBPynI65xzUbHdwcD3bjP8Akik3hhhwoRiRyc/yqN2Cx8nHbFGQSBtz344qGQbRx06AZpyQo4wM7CB7ZPP9DU8VqsZXBGRgjJ6/5/wpZCrZUAllXqRn6f1oeBWXPG/6genbNV5irSEBcIG9Pbt+VRuqgkHIBGRnvVeZfkJ9CP4e3aoXPyLyob+E9cd6ikXnC5DYPbimMuzG05J56c/Wo9jgZLEZHGQM0gjG3GMsMe/H5fypp2rISflAPJ6nPbj60YUkqoyDjv8Aqe/elwQCdoIPTByT6U4Aljhgxzg85H1qwoIdQwxkY9ef8mp1XfjBwV689vyqUxgKCWGOx4/yaTapJYc/7Xf2/KkXOM7lXoMMP5GlKkLhflYA4APTv/SmKV+XA5I5x2pEAG5Qcbh9QPep0Q5AVht6gHGBTY0/d5GSMZ2g4446flUagKSRwCefX9KHOQWUH2O7mhkC4ZkzuBOCeg6dqikzuwAM4wAevPY1A6qRhVOWGRg+/wDn86RlUtheAcDj/PvUuAC7EbQoB5I4x/8AWpv3R2PYE9MfTPbj9abtIA3qC3Y+n+c0rAH7oB7YPr6E96lUbHUsSNx6Be2O/wDOpB5e8cKNpwD3H1/T1pxwWJUAcc9/5U14CWB59B1xn/OaezhTtiXJU46Y9/5cUjpnaR1PTPYH/wDVXPBSm5S3X05OKVSBgY5OMjjFISxkLbsHHBJ6c/oKMgxgY+X1HPAz196lZVXOCGwMjJ5FKjyhsqMZ6E96cVcLnHDY5HT65oDAIFJxkgccY+v4U/BOSAMjt6D/AD/WmLz1LegOeo9qeAudqjDHsB+H9KYWftgOeMZAx/kUKf3oyxJLYyc/Tof5U7K5OF49BwB05xUR3q5LDJxzg9OMf0qZSCxw3HPJAz0pnmqg2l85x0z7c/59KX/lry5KHqvp/wDqpCDywz82evb/ADxTXUbwytnORxzj/Oaav+tO3IIGQRzn/OaDjkq2OfukY570MxPUndgN90k/TmmMxAw2dxPBH8jTmVmYvlixA6j+X4+tIoDkKM5IwARwelJIAuBydvPI7Y471KrAEliAcHqe3f8AlUgx5fOBjnnj26n/ADxT43G4rn5m/hyTn/8AXmpgeSecg5yc8/h/+vpTiFDofXBBB4xn/wCtUqyIpDA5IGRyKcFUgnJ3AdQ1SKowOcYGcDt68U9RjOM5x1PP4U4De2GJGDzgdB+NSE4DKDk8ZIPQ+9SEnPuCcA9QOO1ID1UjPY8Z/SkwQXUkBRnnsKeE+Xg7VY5JXqv4/lTflwCoz05xxTGOzgnHYN/9f0pvmlVCbCeMFh0HagHuM7s527c5/wAimIWVvmTAOM8jOf6c5phXOc9Qecnj8KDHln+XnOeDj/8AVQ7DLbuQOw/px6UFMgueg6c46D0+n86YxC8ZOEzjnt/kU8N8xCEMR6dCBUkbbm243Aj34ODyKkGHAAGT1BXnPI6etOQ7RuUrwNwUjGfrUyyYUA49c49P8/ypyupO0AH+9kc9/wD61Od8nzCGJGc59KlVhlG9eDxz7/hxT+QW5CjOcBf/AK/60iDa2APpknBHrT96gEJgjOeeDjv1/wA8Uu/zDl+Ap3cdR64pCWfkKST04wacvzZ9cduBTcq2APvHjHrSt83BXIfvnHWohnJOSuRgM3NPYrvyNvBPPfvQqbc7ix25AGMY/H6/1pAyg5PIGeSM4H+e9MGFKj7uPQZOP84ppfOCWwSMZP8AKmqWAA6DoOc5HfmmEbsZBwR1J6im7A0hyoY8nk4PT+dI8bRgHldp9OAT7/56VPEmWPOeOSOB7/nU/l5KkkgjH0+v+fWkdFLkLzjAJGcZ+vrUbhv48gAcj3qvsK43EHB5yc59/wBKiMe88gEY4b27dagdSGyd24c5x0GBn3pgVSnOCvTB4z+dRsmGYBcKhHPf8Pf/AAqFlIYuclAOccfn6n/CkKjZwRtHzAEdz/n9KYUBzlcLjvwRUckZBbjnON3OD+NOODlm/hHPTijBDZTO05zx296kAZCm4HPbjH61Ic4LK3P3ck4P+NSwkEtkc46Z71adgyqWII7e9Mw2zgknGcjp+lA+ULkFQRjBxk+1CruXOQGxnI5INNIXbnA3ggcLwoP+e1NKbXKkMAvoKeoLr8uBnjOMYo3hVfcACTyeM1HwU3YGWbAbPTvQwBbb24wMnJ/z1/GonDOxbABxj6dOf5U1fnY7SxO0g5GOKkaNiVGMZHH+fpimBfnBPJPTPSlYYB2lT6nOTSKjfeIzyec8Ht+NSFFwAACF257Y5oS380ksvzAdP61I8fJcr82ePTNDQk8Y4PRun9frStDjGGzgZAJycE1KkfOeWyMAhSM9f8f0phG1gdvcgd/8/wD16QEFmyvOOFxzXLhyueflYHkf/r4pxZSFyw/PuaTaDjcigk9TTuVU5GAegPpz3+tLnEbknGPTrjPWn42El/uDHHUj/P8AWnhg3yscHAyAPpT9oViFByOcnn6f0o3ts424L4Iwev403MjRCQ5X0JB5/X6/lTo8YJ5IJ/hOQcmmI3zYIz9TxRISANh5I6+ntQgZwdu49eh/z/kUYHuMH9Rz/n6U9mCqUHzJ2C9MccUwMJFIyxbvxz/9b0pRIP4Tkg8Y57daiV2kT5sgdBk43H/IpwcbwrAKwXHIz+FI+FkchOAOBngHsKH+V1ILAHrkCmMN/THB4JxzTht3gnO/AyRwD6/yPrTS2xQNpIAHQdfz/wA80jYU7yrBkB+UDAI/xNKdki4ZeOBnA55/nT1AJAPC855PPtxSl/mQqBtXPHGfr+dWAxEf3yhJ47fz9hinISHGGI2dyM1YkAXGFw2OcdDRAOTuHDZOCMCpVLY5UbSMj/IqS3ZVjQDB4yCckDrznv8A59aMEFN/ynBPyHFWIiQCMYwepIJIx/8AroIB3DILeuO/vUgJJBzhfYkEj/8AVScKcrwR0HqB+tSZJDBTleDwe31qBASyAMAw7+n+f8+lOYAgDgHp8vXOKRmJZhjBBx17d6QAbSCD68D29s0jgANkEYOAM9R/Xk02Ryx478t6/nTC7Lv+XGVyccE0rNtPOT22kZx7GmlicbwBn8AfwpochTtwufl568n/AB/z1qOUH7u1vUADj1qQbQQcDj0P9KdGQWXa23BAAz/n6VIThGITB5JI/wA/5zUi/Mc7f4uh4PWlGFJxyGPTuKlDAY2jHqMfjj61KjKV4YnHHNOXC9eQRnr0FSAqTsGfmyfr/hQhUTSBcHkY98U+QhQvBx6j6/nSqNm/PDHjAPb1P500/N03E9Fb3/yKMD727hx8pP8An1FHzFeDg5x19+vt9aCdqdOD/h0/nTWwQSQxzycAce1Pb7owxBHH/wCukCEqMbQCDjPQeuf8/wBajYn5jgEkkYAHsP6U1nySQR8nXPagYL/L0UYwe/8AnmoyQCu0ErgYyOKccuF45z1/z+FQpDJjMZIHoO5zz/MVbEXmKNw+YHHBHPr/AJ9qnESRsr4yRwCv6mmnasgJPy8ckYPuKciKFAX5WXPJJz/OopWwTtCog9Dx7/59qgZVZlwHYc5PH5j9KjYNknspwMnOT61CQeM43Hg46/56U54H3KvmFsdMk5Ht6dv0qBodrMGUbgCoz24pmwrHkjk4wMD6Co2jDPtydp6HH1qJhtcDjGDkHjHTt/npTOB8pIGeSGHXmj5XyGH3sHPt24pwVRjawGB09OnT/PenK3TJOQeCe1EP3sFwBvx14Pvx6ZNSBgZMY3sB+Z/T1H41aD7SMnp3zwPf9aQ7NzFCeeMnj9KVgFYkk7hnGTz1/wDrmkj3ksAdqnnp+lKzY2uFB3DPH+fpxUSSeZ83XPpwKdI7uvAXJ647c0gX5WVjhhngCo/IUlSMZBGAeo6VIxUEBssXB4HXjpUR5GQpDHk5x/n1pXKkKeM557fpTHcuCA33hnhuvP8A9emlT8xAOVOM9eOO1KSxQbiWbJypHPFPJJO4kbgM8jP4frRsBK7dxYcjHGBThlWPA6nA4Jz7VMNzBgzKW68n8s/jTWKhDjBHfJyKf9xmLfMWA4/Lp+dOZWYYAGDz09z/AId/WhCAqkMVIIAx/n0pDDhCdxYv1zzg/wCRXIsAfkIHHrn1/wDrU/OWLqQQM9T1NKVZtrM5POevX2pdo2A7Vyw+YgDB/wA9acpVmzheOBuA6cGg7eMKQgIyFpR8oTevX727/P0FPDbV24O/vxx9KeWLptweMgHHv1/nTFY7wCF29+Rz9aMLtKj8D+PpSbtpwxdepz0/rTix5HGPXPGM0iMCcHGVHHcmldNyfM2MDAOfvYzx05+tNUPgfKpzzge/bmkVAj5IKAjHA6DBzj9KVdshPXBHT/P4UHYiYUDg/Qn/ADxTGdgAwJOCeB1/zzTd29RgsWyQAMYz/nNI7lmBKHryff1/yaMZV3zjn05P+P8A9eotoI271LDnOeMdeKkLDYpI5PT1/wAKZkyAnBYH5sZ5z15/OlRiWAUZKDJKjHFTIyR5+vQHnH0/z0qRAQowSxGc564qSIZkPQDOD3Cjrx7VIu4hCcbQNuCtTBsMoBJYnkjqCPb6VIjKpC5OeDn056/pRvVgMgKc8EnnPNWVbYCcZDccZJ5pi/MBgbh0GOtTnA+fk7akRl3sgAz7H6mlUMkaMxLSHk9+PekQMSV3E4/LFLsxnLdByc/h2oAGHYKRnkD14oc9xgMTwc9f84prgnqeDnk0K5BII4P3ffH8+h/Kk+UjCgAMcA45H4U19oypLM3Xn27Uxid7BmAbOCBwR7/59aRQGROSAwAPP58en+NR4Vi7Eggng44H6/SnAqMq3G7p81Q8kqUDY569alyZcj5iTheOTTgwCY3Ekj1GDinqfmOW787uMn/Ip65IwD8/AIGelSmbC8kHAzz/APW+lCKcZJ7YwRxUwddp6qo53D0/rTyechieDnjA6/lT/MAGS2Bkj070wfOQDjBHBJwcnjtUqNGfl59yOcAUvznK8l84JI5/z/nnu1ueoOH6455xj0pzMQCF4A45wfX09qQMTu25+Yc4H+eOKVBvYHjjlRwO9OcYCjByDgfzBNMyTtwdykAjnqO9IjszAt97ONxyAB9KacMMMSdo9f8AP1pvbeCVwAAD/nrSblMgYgkkAdMY/n+dNYAMq7uemAcY470/GGIyfTp/ntmrZjLwh0znsMHHHrTYY9pDYDHd0P55FTbsRZUANnBJ/D/9VNEhIBwTxzkcf54phlBG4fOe+e47/wBKaw8wkDqMY47ZqPaCxJwTjPzDoP8AIpHgAAG0H3HBqFVJG4A+mTj/AD61HKp3qfbkenpj8/5UPEQzcErknj0/WohGVUgY5x1OeajkDYAdWMoGSPaowqxtlhtPTj6//r/Ooli2jbtJAOTntzxURKs3OWH+FORCh3lTu6DI4Prj86AVfcGIGeBinyZBXqrYyKkjBZQQSOME5/H/AAqYAkkhmzn8vepA4YbX3ZPGSep4qTaq8sAoxzxjAqMoUBIJ7ggdB705lyu3GeOOO3PT8eM1EuOT/CPTjn+tPCHeyrknHAPGP/r04ptOA3GSAenqP8ikeLBGBnHK4PXufrULBS3HUfh+f5/yqttIHy4B64HFSHJjGB14+vfH+fao3yw4IUbuhwMDmn7SFYAHcfcc9unpQV8tA20nH8TY4H+cU8Bl2g7d2Dnpz/8AWpyphSVA3Z7DqOc+3/66coDEAk7MYwf8/Sp5InJcAYUc7Q3+c0eXjcM7l3ZXP4cf59acIyehAJ5wTgEUij5WA4OcdM/54oUZymDlepA9KVI2fYApG05+buBXFSIGyQCMcZwPl+tO5P3c5X9eKcGYE7WyCDn3H5fT8qkwGAUrhc8Z6Z65H6USFACdpBz9cfSnF1kj5POc56fl/nvSOdpwSM45Oef89aUtuAAAUtjA4z6D9KkTLBg5DYHIHXJxz+dR4/eYx27Hr+FSSSgkqx2Zx2wRx/8AW/WmysQoZm5xjkc/WmFgwYEnjg0qviQ5ztA+92H+eaf6PtUEcehI9qPNRVIIUDk4x29vzprYCN90r6kZzg+lKp3SFsc9cZ6UyR1ZV5B9v1oBDhQOGBORxx/nmmyblzt3DgY56fl+NRZO3DF8rxjsaeF2JkjGcYz2/wA4p5AXb69PwpiOQw+UbvXGSO2aZuAkGRnA4I69cYpQCygA4wMYyADT0YBmLgHPX1qcN8qgcr0JJ+uRTkUscqSHHHzDn/Gre0YyFcJ2J9/f8KRnPmYUAlemPx/wpfMDKvQHoAOOh9M1NICUBBxwOc8en9akiAAVQenI46fjUgfaysp5BzgDHvTo/mGQSeuT/CPWpBtUn/axkY/pTv4AyAAgZbjqMZ606NRuA3Z53HGcYpBjazAHb3DA598GlB3bACGJx0pCxIKk/MR1H6UchiwGCvQ8de3SkIUxhWXDf3scGmjgqDwce/FMwrZAQ5X8v881GxDBgVJKsCDjj/8AVxThLgY3DHXgdRTJCc4BB4JPP+eaQLkgEeh4JIJ/Om78AAsfYgdOeKQAsVGfvdeacTvYNnAyck8/5/8A1VIhQBiRyvBY8U9ipYKCDGcYGPp3p8ZbkLgA8kDnPb8Kdlgm4jknOfu06IhH+XBAPPHJxUrMoUEgkOM8np0pzv19TwMnjjtQxLbdwJzwDgj/AD1qTdu35YcZ4PX3/pTVlBUYYElsZI5wfxpwbepQkr/EVBwP/wBdNEgJIYjleQB7+tGNhG1TxnvwKWM4QqAOBkAjrSjDZwBnpxn3/wDrUmCjDCptBPQ9ac0u4gg5TGMY+7UbqiFSuRs/ix0BHp+VAdSrDac5xwc7ai43nacAcAj9asx/IQSOT2Pc1YEe6M4IXJyAR178/TNPMjFTnv8Awg4H09ajH+r3f7R4PQ1ICCvzHIHWockYHTIyMn1pyrgA4IBPIJ4xUaxgDcvUZ6nqf6f/AF6Q7V+XccA4NIzbwNudvXj+VMC7WQZLepA/+vTHUPtcYBHynIA70hj3kDGf8c//AFzTFUFXCqoKnnvwPb/PWo2XcrAKWI/vdVOf17f5FQscnIzkn6k+lM27FPzBTycY/T+dQeXgnI4XkZyOnv8AnRGW4VSd3X73T8P1owVUqo8s429fTp+tPC5UnccE9uMVKny9MEHqccjNCHgDA4GTjqT/APqqZHXYQgXnjHX9aeG2uAMH1zimsQshY7gcct/j+FSA/L1bBx8oPU+v0phYLGGHCnkAk+v+OKeu2QMSQDz04Of8/wA6RSHGACOeMf0pWRCu7OWA5x19f8Kr3MaxMmAAW6g8AdOlV1ZGC7Rzt55xnApW44JXa3OMA/hikAy2z3wOO/HenAEhQFODz9akCk4Vmb6j/PtTo0LklyMcgtkH6/8A6qkQJyCpyOnHP+ef1qQnzGOQWz+HNKkjE+r8DceT+dSoCcZOVVdxyeBikba6LHyMnoeMf5xTvLwyjbna23p+Ipx2rgMpOBnBPf8AD3pGQSTMSDtGMHOc+3P0rh3+bOflDdFAwevFMbkgk7i3Uj0p6EgADAbPzE/kM0p3N16L3I6+o/So5OnLDaDg57+9S7irMvTPQAZOaJTg8Egdx69vwxU0TqvJIOM5A+n0qNT5suQBuHHAPPFOJVRj5umQc9/8ikVQW6fMxwO3pQ74yURkwAT159/8/wD1qVCevQ5A7il83aQSuc8HH+enB7U1vuqeoB+8evSl3Dy8g4zwPXr9aZGWCKrfdJIIb/P+eaayiNv94Enf3/z/AEqTAU8g5PZSCKiG9Zc5GSB06DmkbOMkbiACFx096VFDD5OgOenP6daJOVLbmAJ7f/W69cU0Odi5XBwBnOPT/P4UhIkI2hlAHA7+v4fSpGYCUMgAOMZzj8Qce1Rq54TaSAevrT9+4j5eTzj0GT+n+AqVWwwySpPXGB/n/wCtUqEqC2AcHGDyMDpVlJCAAwHA656fl/ninnYzqMEjIxzk9cn+dJwzIWXsRwM8dvpVyUgAMxx8uTxnn/PFI0aqylT90nvyPT/PvUpUFSzsB6eo9P5CkSQZXIzjoOh54NSq2VKtntkHA5p53qR8zAEcgehHPNKQQmCMAj9P8ijcCIwxXaevFOU5fb8uCB1P3hQV3CPy8L1yQMA8/wCfyprAqSD19c9P8mmkCRSGb+LG3pnj/E0wAqxJI3AADAHSmyEx4Ud/vAfyprMC+Se5OQemfSlIOCCCcEkY4pu8Yb/a68dfxpCAqkqNzj7oU9c1EPnTIXBxyRjBIHf8qH4X5V+U8HrnHt/kUseScMxYJ3zyaWNidp4B657jnp/KnBQoOTjK9M9PfP8AnpU6uM5yQByQSCOBn+dKCSp5JAIx2pykABCeOVGeDjnv3p6EDDEHbyQo44/OpC4ChVGExgk9z1/Ogt8uABlhgDH1o3kktyGwenT8qcjnnG1snLL/AJ608q5ysnHBODn8qSKVVJY7cng4POaGclSuMqGzn1/z/kUiBgBsOCOPbp+tDMxG7eQDgcE0CTc2Mc9uO3+RSZTcPlbC9s5BPr/OhwzffOB6jjpUbHaH+mQMdh/n61JEheQblG4jGS2BnPqasKhYgZXgdjUxIWJCp25wevv604fdPG8HsP8APNPYg5yVB3Yy3OTmot5OCSCBwAOmBgZppOGYYG7H6UuzLfNgKMAAHqOff8PwqEDDZJBxgsuef1+n61IyhiTu+bqx+tR/Mr55IXkY6fp+FISqluWyO4zT2j3kIMYbkt0qFRyPm4B+6Scf5+tRSDaFBUEkEdenrj3qLgEfMR64PH+eaiKMCozjHB9j/n+VNcAdASmfTp27/wCearSHJyWOTjntmlUBiPl+dhxnBOcjjH+elKpcn5tu4dNoycfX6fypybG5UISOQBQF3ZJ4J/CpiAXbcCNo98E/5xSsp57A547e/wCPv701133HUl+SOPWpGGRgkcg55/nj+lPzv3LkEeuOKHK5ChckdM9OtSKwwNpHzZ3cZI6Z600xMqsQAOQeMGojuwQpwckHaMc/5+tJLhjgH7rdB06VWIYsEVBggcg0YYMAG3Z5II96MkM27APT8f8AP+eaemHUDBJBx+P4fj+FSj5PlZOcg4B64qVY3B3sMr93g8ZqZFIJJHOTn+LrSRRELuwvORznB9qsZY7tuWbleQR78/lTPLKcDG0DHI+lPKfMBgHnA4yPQ5odMHcw9yMjjsDShAQw6e/cUqneCVHXOeccVwuwA4wOwORyefrUfbJ5b+LPTj60KzAMMAkjIwO340CTcNyk5B/u5J/xpysRsJwAOORnJ7UgBaPO1uDkgj3/ADoPlFMAdRnIpcqJGLH29cHrk/lUpxjbkZPUnPJ4H1zTM79rA9Txt5HfnrT0HzEPjB/yKCxAbqoJyOO1KQC33s47nv07/wCetMBcOcLjOTwKG+fARTlvQ570AbQMLx3wOnt0ppJPAc5AwCB096TpIRu+ToD70wgAfKcKBknOM8en4VNsxGCT0XkY4x9P8+tMZcnKKpXgY6H601kG7j0xjHQdP5fzoJ2kAk52/MMfqKYwGF3FQDgHv9P8/wCS90Xa275nXnntx60hAbad2SPX6Yp2GQNjg9ev5/yqKMsmehGOD3FTAhgeQBnoOcVOjKWIyOeOBU6nGxRgjd12nk569PXvUqAuAN33M85wKnQ+Wv3Twcj2/wA4qRgWXgjHTjqf8/1pywmRtrcOrAnnt/kdac2GJA6jrkY6f5FKz7ZCE5Gfvenv71LjPzN2HGO5FIrEjPHH3gT09PzqRX24HBJ6cZA45NAVnwCw2jnA65/yaUAl02gEgZz07f5/ChmBVjyCMfeOeP8AP8qN+z+LB/ujsO1REndxuIXJX8PekOQGYg9wfUjP/wCqm5G4kZywzj3pHQ9Oi5znrx2pqrgphiO+fU9KCQqhgp4bJOc+n+GfxpCTu4wS3B/T9KQqODGuRgd+w+lNIDLnfhs9Cen4fiaa7lGJUqMdef6etOVvnyVXLKPvE5HWngHByBjqakwdy/LgEcH39KUuS5BHJXoO5/P8aeFJfLOAOB12+x4pVPGc8dsfWpVYBuSQMjoRQgBGN3Izz+f9KlVmcruBJGc5zk07fhQd3ykjnPGMdKYuG7gAjg9xz1xTuRu3dMZJzg/nSByWAHDjIPUE+/8ASmbyOpDZHHPX/P8AntTiWbCbuQcAelNLM+EUeme5H+f89KNhDkAjccng9KHUqWjBO7kc8/8A66RAzHqSPU9hVmFig35AOBggdff6dadvKnczEeu0e/8An/69WkV2G0HO4ZOP5fSlQBFxhep6cD/P+FEjIZMA8Dpkc1CSXIwRzxnt0/8A1fnUhcrtIJyKaQFPAIz/AHcHBOeT/nvSIu9H6vgZznkfhS7AWywwx4wCM0gAztXOQOMcc4/OoVQ7jhewHHIP+f6Um4hmxjknJ9fxpQCoJCrknJqNgpXIKkD174pjlck9FUYzgjimlFZm4AweaicFlY46nPs1V2DYHUMehX1pDHhBtDYzj6j6/wCelQxNkFSfkBxgdfrU8kQG4KOvXPGR0oJBIHRsk9c5HQ1ISrEFTwD+Xp/OjfwMYyQMlgeoB6ULkkFUBA/vNjJqQtlgxPGOmR6UwqBuDHGcjJ6VIXYjqMHg9vw/OnHAwcYOP/1dKaX64GWOeQcYqNz8oLNnHTI6DmhirByGyB90r/jVRhtY9euMgemT/T9aVwrsNw24OQaeoz8o64zyM9akQg8tlQB25x3/AM/WpwrhumOMDvmpF9CPmznBPJwPwqROQdmNucg4z7ZPrT1XJ5B3AcDuo4z/AEpycliRu7ZUZxTlT5mzgquBx0I568fpTlUJgE5bOOo59/5UFS+3GTzkHrTm3HcxXaGOcGho8R4ZsEc5PHbr2/ziuHyAclty4/X/ACRVRnk3khQOeMZ9/wDP40A4RmwQR2A/z70oHzZJYYHbjPHT/PpTs5U8d+OaXaNrBcgcdBkmo2O1cKTu6Mc9fwpwwcAgMegUfyxT2dsBDjcD29PrSlmJB5LHrntx/npSj5yPXJGO/TvScu2ewP3QOtNJYo+08ZHQjP1/nSjHB5Y+nbHOaXdt8sYXIHI4/ShuV5zkDAy2f896idtoYjrnP0/CgfLw+1gD0Oef84/zmkKdQSxB6Ht1/wDrdvX8KVnMmM8q3U5JpWy6MAx4PGc/lxTfLyd+4EHByB/T2pdvJGTlh06fhUbELjc2eccU4H5mVcB8Z+Y4B7fWlfduUF+Rn7xz7f5+lBB8nzGwCR1LDgdf60I5JZAxIzjp+H+fxqTcN+CcHP02mpAwDnBx6E88ZqYAqAWAGD/n69KtI3yAMOBkHPGee3pT0YIFbAJ6AMMZHrUuSUAzkYxg96lx93jOR90c/wCehqSQgyDa2XZumeue/PbpSecHUvnI68+gpqMQRwcHjNSKd+7ByCBkdqRDjgq2fYZ9jUmw5wApJHAJHzccUoJGRkbyBtB9OOaZtdRwWXGOSP8AJpMOSA2B7cEfpQGcsDht2MenH17005DHglcHofb0NAA5LMDzwpI46f8A16HIVgQpUnqcdOx/lUb4xuXgNznp14NIx2gl1JxnOSSe+ff1pAVDgrnt1zx/nilGcfeAUH2GeOaiDA4XjOTkgY4z/wDX/wA9KUsUwAQBjnnvzTVUjZwAT17dqkOVCgcDGcg/y9KFYEEjcvPOSev1/GpmbcSyrjjOQMihWLt9zoOQeM1IGDAFiCCO3b2/T9KeG3rxx3Oev5/hUis3zbl46j/Pfp1pq/ICysx/3Tg9cdue9NLbsHDDJ59D7flTpT+7G0ggMOB0z3/z6Upf5QTgNnb9OO/r0pPvkgHc7c4Y8Z45/wA+nvS7iP4gCQRj6j/P5UhIfgN8w5wDzSlAxGQxz06cf40oQkO+4DHvzn/PvVqNAATjPUkAf59amG0NgNx7cev5U1XRySqjA4PI9fQVIqKyk8EZycjr+P8An9alBULw2eeMnOR1pgLOoVcHA/IUxFL9z7d6VflKnHOO4z+B5phJKD5gxz6DHp/U1IPljGOjZ/zmnE+YCig4OcAD+f60MzSEBGyoJADcjrj+VNk3nc+CpXOcnOP89KaU3OAGG3kgA5z1P+TSEHJDegxjrj8f89KZw3JGCRgHH86CA4bLck9aa0fXb8yqNuSe3+c1BtwGBydwBHp65zUUmMfMpUeg4xVYpuY5IXGeev4U1+FLMAA2O2aYOHyPlbPUdTTwxzhiuOuM8j3/AJVIOg2tkknnHQZ9qaAGIwc4znB6H/P86kBAC9hxz0OaRCiAJnkdSw+n/wBenCQKF9ec80OdzLjIKjJwPr/jTI5AMqAchu/HHX1/DNStKpU5IBbsT1NRbdyBeVOclyMECnKGROoOD7e/FMyURt2Dn0OcfT9KiWTLxqf4T74pW3bsdB1GeCaQYXHzH5jx+VTRYVmbAORnrjBqygVSQWHPqABTolC43YQsABtGP8P8iplyWbIwO4HTPpSqSUJ6EndkccY5qVVJkUbeTjcc4IHQGlKkgH7zMP8AHPH50bRn5Rgr2/z0p4Q7cj7w56Z5/wAmg5x8r/MBjGenOM05VOSQvAxg9/8APT864adzgj+H6cAVnkfvGUbQV49sZx/jSmMhPlwWI6c/jnv/APqpoDgkHhhx3P8AjUkcj/KrlRk5/n0z2p3PykZHGT09Kb5eULbcj1PQfnS7QASBjd3P6f1qQnGFLEMRt9ahMpYgbipYYGDyM1KQWcgklSD7fpTGKfxDKjjJ78/z/wAKDuLYXIXJOO1PQhRiU7tq9P8A69NbaGPUAHlR1AoLSAADd1Oef1x/nrSKuM7wcsQelNLAqwAI4/i4A6UoJAGSMtjGePpUYA3liRt6f59O9KUDM4Yds5Hfrx/KnBSQSSwwOx/GmYVyxHA9C3GPpSg/dUlS6/ifz/z0pWBBIK5YHqB3zQ53jCYwO+M5wKNpkABBcE5xnt7fhTlj8sjdwgP3skcf5/z1pDIJCdrnIGcHgE1MpCBcg7iOp6mpYssOgGQQeMip8n5hjAHQqScfj1NSBmYLnODxwf5VZA3IOQAThuPXp/WnxMQc5BYcjjNK7neG3Nnrt6A+1Isjvu27cjj9e3+f8aACwA7HgFe2f/11Iu7c3cjqQP8APtUm8MGAHGcrgd/T/PvQr7VIIJUcfT/JpUfayg9/Q/59qN7ElcEJk59fx9KYxAwFBOB39fXNDHO4KclOhABOeP8A61IxCFd4JHXrjHv/AJ/+vTcghfmKhufZvX9KRmYgBVB44J5xx/hQSAMHJJ46cU4BmI28Z5x6flUXzYVc8k8D8aeoDscNjjjvnGP8/lSOqHLqMnufXv1/CmEFevOR6d/T9KjkPzALhe/3f1qWMtjBBwD3/wA8mjkjdwDn3xThsABGARk84yP84pUkLkZOB254zT13tgAkLjBA/wAmjeZFIPUDGM9PQdPb/GngsW6A59ee9KMq5Ytg4H4DPXNK2wEd9xweOevrx6fpS5xjdgZ9DyPpSuHyXUnPTB55/wAim/KT0wx4OOg+lKyOyBgOBwSex4pYi4OVYZxzwMnrT/OdyB0Hcfjx/n61ZhZcBkGOvpmnyYSMNICN2cENwBjt+dIFBiXKBR059zx+PWnBgBgn5e5B69qkWZHdCCTHtAOTkUDBGG4PJHP6/X/CnCfy2HQH16+39f1pjMJFJ6lj1YY5FOfcckDnGCD/AD/z70A+bhQOenPf1GKkwpJR+V568Zpo2IuEUnPf0H/6v5U3cEAxg9hxmnZJJALFs7SO+T/L/wCtSKSW2qTjnkccHv8A59TSIqhSMs2TyMZ/z3/+vSlA7KxyAPTkAk1DjYNwJzzwBxnp6Um/dgqSN3A4wT/n1qL5flLA7hwTnAqvISVIAHQcEZz2/LiomRi4CkNjv03DHr6f41FKAdqvnBOAT7UeXtHRgfXPX/IzTlCFgD8xYc9+v1/xoCq3VDnoeM8jP8qaVJdtpbC5OD0FNy2SQQRg4PXPX/CnSZC8ht/pjHH+cURblG4klsdccnrinh/lT5cjuBwMelGQUJOC/PU9OM5psZGcYwBzj06VIXGVx8vrkj+dCMSmHyOMH3qJCWKruGCMZJ4HHakIDHhSBuGATwB79aQMRycbhhs9ex/KnMDvxyoJ5xgknPP8qsoqqScZQcqDn8KegO1Dk9OhUAj/ADip1BOQSCMclakQFWYkhh3Oevv2p+VI5YE5GAPSnqgMjMRuYgcj8M9qUjeV5ADDsMevP+fSnRqysNp2t0GB3/x59KCTKHf5WYjBBHTsev8AnincYHygqOMgdD9fw/Wm5PClguOMjHTmuAkbLKFHA6hs8cfX3NVUbczHdkkAHPQVKshKFEIIAA+o56D8KiVuWBwNvC/p3/SpXUk7t+MjhSePrSqMgmN+cjkjA/zxTQMsSx7kg57fn6ipF/iHGQMnjkilVdsjhiRx1IPFRZOMAqAvTA/X6U3cQckYX3z2/p0p8gGAWxtYc88/5/xprEhQFwAT0bqR/n+VG4KCFxnt9fpTi21sEqw4ycc0Bv4htDdTtHX3pAHZwMnjHOOffBxSBgpwPvLj0x+FIxXL4zjsDyBmmDIX5yA4HYZH/wCqkbczjP3e4HGRmlJ5IVV3Hp798fTNPZ2+YPkt0x09f5/pRnMjcApggjpke/8AOmswYE7lDKRgHj8/SkO0jdhQG+bkZ7elO4j5Y5bsAD/n2oj3EHcCM85Hc0iokLDBJYfLkcmnwjzDuJyCMDAxn/PFWVdQHLcEknA4wPXpU6ERnzCxI29OTj0/z7VJAN2du7Oc4TnBNWXl25TAAOMgZ61ISSuQOO/+fwqOJt7BifoMf0/CnkAkDecDoff/AD609flycjkgAH044pzExk5ABx0J5x7f570uW27j1BGcDOacr4ORlj1+X+WaRimOM5+vQ/h9aXICkbixwTjjjuecfhQQNyhsHPBNLIQuMKcnjH+FRjHXhSTwBjGcYpSwOQWO7BPP/wBb/CoiZMEYCtxwxpzL98DI5yMDP40zLFSoJxnnHXH+f5GlByu58Lt4IJOcd+1Iv+rVsnGM8emBSGRVIUoCFyOR/KmhSSxyScHJ4ODwetLuOcjBPXB4zz0pxZV9jj1601yAfRVyetHmNkkZ3hdo256UqhsDafu4xinl9rqDyrDLY/L8qeJGJG31yOPzpWcMu4LweoY/0NSq/wC5DYI4I5HI96Tft5UdsAnv9aQZHzDLADIP9P8APpSBuDja2BkNnnmjgqGbILjv6ev1qzgAqAOmPvcYP4Ui/eKDOC3OAWx/nNSR4UYONw4x/n8afG/OR98enA9en86C+4qdrDIyeOfxpwJOSSQp6kf5xSKwbtxnJGRknmnk4QsmOSRx1o3OMlgwGO3r/nj86NxUZL9cYC84/wAKe3HPy49BUyMfMwSeRn/Pv1oYBSCSu4tgKBk4Hoe//wCupDyGG/3A9vx6VCrliwXJHBwBjjqeKdJkNjcAe+fT+vSms7GDHb+I+vtjvSA7TncSoGDj17cfnSDduyGBA5yD+vpQ3mSM25iAOcYxgen9KOSy8kckgjjn/JqPd1II3fw46/SmuxQ8kZ3cZBxnP61DIG6ZyM89sD2qCQBW2k/MOR3x/hTCxChhkg5GOw/zxSHPl7jtIHIYn17/AOf1pGJGGIKhBj5Ryf8AJpijqNozk5wcZB708SKV4UZYcEgk/limFD3DbSw4FMO3aMEZOeB64pWUqr5HK/wnqOO/6/pSgjDAE8eo9v50/PyDbu2rgjn3qBVzknJ5HGePX/GrCf6xiCQ2Af8Ad9+PxpclQRwQBwAeG6+lQj927DAHYZ6A+tSMpVQuQCRgdTu/D86jiLEnjnGOvapVXj5845Byc89qsLyy5ABHof8APNOQFQCxbJz36j+lWMbvlZT14wB/n0qePaGAx97g+hNBIZcZIwehPT8aeSzfOMhVxnnj/OcU7IG4sSWOCBn/AD6U8MEBJHC85XPX608gsm/JznAPof8AOKjJCsAq5IJxz09fzprKGXAVhgnkjHavPm5zgZA4Ptxn/P1qqGHmP8wJHGQeevpS7F2lyF2jOOPQ/wCNNbKsSvB6ggZ/z+FP83OwfLuHqfX/AApCw2DBxgZPbHPP9KlVtwIJIzgk8Y/n+NNHDjksAQCMdvXH1p3IdtvJJyMdD/nH8qaR97P3jz1H+NKyFl27QQ+eWOf8+v400KNowWAPcIeOvFOBBT1Oe3P696arfOyxnKlgV474+lMk37s5PAwByMkU8oQpzjgdM5yfpQ23AwCRjuCSMf5+tJuHLFfmJx1wM+v8qYSx+U59Ac/4f560rcYAK8LxnrmkKt8u8AqR6YzkU7cEiO3BPfnt9aQyDHQ/z9fankgAtgY7KCOaaxbeVK4GeQG4H+NJJzsLDIA4BB6+/rilQuOpBIJHIyOnHSmRkPhVOcc7f8j/ADmnbFDglQM5IL/Q/l9P8am8pdm0E9u3A7/z/nU0Z+9uYnB47Y57VIkhdnjPJIBParIZA5ztye3rUobGQVwAM5z2/wD1/hTlO4Aknb93JPSlhyTtKjlfQ4B7fyqVkYqdvXnA/wA/54pu4EncQSBjO7608MGweinrkZyOf/10oURqcHjOM4HU0i8MVYluA3X6f5/GlHyN3OeBnnj0p2QzBAAQCcbvakMYYAYyc5K9OT2/ChQArEngn7p7/WkUkE7yGx0zTZGBBJI55Bx0zjpTlO4E9Xz0OPz6Ujl/MGfvE4zyP/1cUzKndvUA9QM4FOyOpIOByck8fT8KY6ov3jz6Hr06UqYw2PmBO7kZz9KVwFPy5JPX8e/+fSkUv98rliec9KAgG0E5DHGcUgyqMuwknoOemP8AGkJbdxnB4x/ntTvm4PQ4G3I/OlVQQCFGQMc9v8+lPH3ycb2/vEYzT1cFW65xkdyT6UNxjj6Hjp6f5/pTFbqN3YDBHQH/AA49elSEkxnIGBgZI6+304pQRjJXAPQ570jORI21jgdB+v5f59akjYD74Yg45zj86lDBxkgkYwOw/wA/408NGAGxyuDgHG2mIoQbSdwYYznp0oadQS2CFHGTnJH+TT0kBA6cepODx/8Arp24BScH64wB17U4E7cHjPOSc4xz7ev86Tzt2cr09fQ/jQG83b2A+bbng89qkZo8sQM9uB09efw/Wld1AUIMZwT0zj8un/1qk3ErGxAAxjJPSpixwcHcAMbemTx/nPvUbgBz0+TJ3Z9+1Pd1CD5hj1JFN2fKwbLBTn5uD05pMsqnAywHpn/9dRs6vGQNwDDg7u3f8P8AGnSdCQuepH+1wf8A63vTHzINoUngnJH5UigqoAJBHORxn0zSFQWUF/u+xOaZgyKXOCScYORn1qEjapDNnA79Rzz+tQyAFT8xChsjkdO1BjPl8Yz3XqTTVRdpLYznG3Pb/PFR8quMFexA/Dj/AD+VKfnUrkknGTxx/h1/Wo5GAbaMEDoTx2pOCeD0AAOR6f8A16YIz8zMxwfm69PXpSwZOF4wTtBJNPOOobLbj0Oc88n6UZ4ICgcHAHA//XxSBmAwM7uMk8nmrAkPXJXccAsc44qHczOcNkAfMM+3+RUjqOnRSM5BHPp6e1RqpJ3MzBuvfj/CpokTBzyMkkD19fap2ZCoZjnnPtU3Dxvnt044I9KkQh9yZLe+R3FSoAgX5lXjjPAGff1pwbGc592Pcc//AF6lAIZeFIByck+tOXjtzjAA6ilYl2Krww5O39f88UrMMOFfGRu4FI4J5IxjsabuO3nhwcHHevPHcCTG7BwcknBOfb/PWqxKOWYNjPYDjv3/AApodtrBsAHng8fl+VOG0kDOD6ev4k00JkDggdDnjGKJVYgDaeP1p6NnaC3HP+c5pyk5BUsM+h5FPf8AeFPmzngjB44poClTuHC+/I9c/mPzpFA3M2cEZOP8fWm4ztX7qDGTnv8A5/yKcqhVztLDH5dsYB+lMY4AOBt/ukdD06/5/Glyd+eCuc9Tx/n+tAZh97ceMg9cj6UrnCLkZXupPX/OajYBTlRkHgZHb/P+eKdjBVW6foeP8KRvmwPuqo4LY9afnh2OfYL29qVgF+6DxjjPH5d6Ywy3C8A9jkcc80mWBUgD5eCGI6etJGzB06GIEgDOPanEnBXDlWb6D0/KmhgW2jAbPy5xj/PFOQom4gcYzkrjNTDJBxkcZ+Ycn/P+TQo3cjGDxk9uakiBI5BYHn1/EVJGu1vkGCe4yCDVhmGASACeSx6Y9afE+5mUgAfdzng59qmQqT3zwQMfh0p5UJEvP3ffp37Uu0SMQ20nIOCenHr/AJ70uFALKgAAyc8/jxT32CPCk7275Cj1pgC7PlGXIwDkep61KCZI3+ZQMFuv9fpTN4wcFlZDnOcE9aXIKDO7af19f8aFI3Fcjk4BHAP+fahpCxKnP97AH/1s9qYCTuBQ89BjrxQ8j/KAAxzkDNSIXDLklTj8Dn/P60zDAZGBjP8AhzTWSRiMA7ecjH16/nTlYIXViRzncT/h0pM4wNp65PPSmxtsGTgIO54IFITg8Jz/AHuw9qGChwCDxyGA6inZAbgDuD1pu5llLANgDAX3o83AO37h49j/AJz+tPDEZGQT24x+GaEfYzbs7Rgn9P8A61IQGwMeuTn+dPRXYqAcBsKGz26U9d4LZBbg4A9e1R5O5MchuB6/560omKJk5A7/AF/GnRSBTuUk9+Rx9P0/SlMpdRh/mHPPHX3oVsK2VwOnJwMU/wC0DaVxn3HWnROTkt0UAjnPb9elBfYVbG09xj07e9NY7mJDEnv16+1Sblj3KDnPqRnv/n8KQFpJAPlAPBGevr9akG5WIQqCrc44z606GR9oUk4HPH/6qejL8zO2W6Z9ulSbySvzYB6hRzn1pylWYliTjt2H1/DipV2pCu0ZJ4IHT6U5guE2/MGbjuD/AJyaWNUYAEDYTjn+VIOyqSfpQWAwpACKOWx1prkc4BJ684PFMX5nYALvyQc9T3pwQqNrjpgnPHsP8aRiWDE8njocDNMjGwgBiAScjt70KBsJJ2t37jNLKrxjahByOMDGcd/0qKVGdAW3Bz1yMflTAuNuc4OSdvFMJl+UEkjnAPUf/q9/SmMzBSv3e2Sc7fxx+lQsFDd9vHfqTTpHMfAQEZI2np+vNRs+MlewJPP+cVHkbSSBjO0bh+Q6fSmMx83ayLxxyMcde1OCkRs3OQM8CleUSK4JIYdxyaQJGmcZLHnB54p427Y+x4YgdjUgcFAAeMcY549PSmxsQ7Bxu9Dj2/XmmuZXf+5nlSGpSQrMM85z8vbn1/z09qtZLdAC7DrjGaevUk465yDzx1qYMclWHJHOT7euP85p4BIABK57Dr19amjCs2V6AZwDyM+/1qVR2JBH178f/WoUlgG4U85UdP0qXG0YXOVbqOpFIAM4xuGePWl+VgAXzxz056/yxSh+2Rk8+3pUOQckHad3UY5I615y5jkkVDgMTjO3kf49f0puBwSuSTntnPp/n2qMYPG0EqOB1pyjdJwCSTx9aUNvXjALDkE/07Z6fhSiYomGxjHPA64/TvShQ2Tycnt/9f6U4rtypHVcHjgUmRKoPDk8AdO3pQq98/NjBBGRmlwqYycMvfHTP9OtJhnVlZjg8ZXqBjj/AApGUr8pwMEgn6dev1/lSAYOTg8cj1z+gpy7iNoyo56en0pg2qCc5HHAByc/r3pOZEyT154pzsfKBJwQckHufr/nrTEAIwcbj04HSkRcFjgnPQY6e34UcoWO7KqOM9vU0/BLZJAxjuBnjNITtf7xOTyCcDH+TQCRt6evuPXmkAwQQflbuB7+lKzbwpU89ABUixBwWJYDOMN/n60rBe+OSPnPrg+2O9OG0D74IJyCCPx70pGcsFPuQvvUnEfysCMcknqRj/D+lSI2UbAxjPTof5884qVGO3ksCe46/WpcDAOAMEgHODUyuFjIz8o5yecfj1p8Z3yH72Bye2OKdgk8FVJyfQ5pikupbPGevbp/+ukAztOAC2Bkewx/jTmkK/MDz1xg5HfP+cVKZE2CQqFXrx/npzmoo1BCkA4YcBh9OhpWYBMMQd2Dzjkd/wCVOGN4BBJxxntznn9KTlzgsBlfegnAXP3V4zyM/wCTTA2FDc9eCOcf5/wqWORjxj5HO4Yzx6UjSbwdwPGeR6+uPwFIWyTkbj+WaaXUD5SDu4x6H0PrTQVaTaucnvgZH+c08SdCMdDhT255/n+tRkAuwYIQMZ3DOen+eaccugG3qc9eB7H06Ug+ZRtGF9SDyc/5NObCkseOxH+f88UwnymCsQWA25IyT6cf1pQ3mMSMPgDBz1PP+IqzGQMg4BYjBz0z/k1G6sHACnPGSP1pmWbO3pnJP604SFwAQeeeR16++acCAVYkkkZA9P8A9VIGVu5bgcrzQSqBhv8AlKnnGeff9aUEYLHJGSAcf5xTjIqvgdR1GOv+TURVZHDq3OCeueamTIUMRnHPXpRuHDMQPl6qP5UocINoQAkghqQMC2QMAdNwxntjH1NKJ8sqgEEYxuHIqXzc9GIHtxxjHGPenR4bDDv7g09WyCHZcg8AHqT2/T9Knjk6tuGCeBt4Ptil2gkg4UAg5zn6CpFUrgAfMSAf1p+4DlQQB6dqd83Bznk846598+9IMbl6DPBz1NIx3E7gxLZyD275phQoFG3JH0H+e9KpIkAyMHjPUZFJ8skoZlJHT3P4fhTpOpAHXjAxjHrSRAiXeCS3GSemOx/nTWIOR0c98Yz/AI0rAtuJPznJ5YZ6elNckkRjBC5BH/66ict5m0ryR8uMZ/zjFChvMJG3J44OMfjVZ1A2hiTk56dRQ0eTngjABOBnPWkkGCTgjjJB5NVvJAIGMrjucge2KTPz4xxjGM9D9PWoSRtZl6j14xSn5VTIPphj1564/H9aGbe338qmMKTx+nUU4KwA+UhiTkkdvSndRjjLL8vbB+vbrTpCRwp9eox+n+elPtemxThsdj0/+tTCf3hGMD3BB9KfGA53Ywc9SM/pU0Y2oV2PxyTnJ/8A11IFBCs6rxx06VYQfMcd8AckY/z/AFpdxDksMn/a5qdW3KwOMKM4PQjmnLuTGex3DnmnljtfO8d/8j8aRj2ByPQDjrUmSWx8ue2TgGgEDqDuHBApA2DgjIY54600OcgcEkHOD/n0rztgzyqQAMjB6c/Xn6/nTCNxYkbSM5OR0prDdyr5PXIz/n/9dPOMMM7W9c5+vT/PpSjG4+YABnIKjqP5460hCoM8BT3z+HeldQndgD0NIF2oxC4G0A89f8807oqJuYv2A96a4HnblBAIwSehAp2GbDqVx2G7/PtSYKgnkOMAc8HtQvJxzk4/H8aQgEkYJB77ccZoZimRtz16L1/zj/PWkQjDMVC7mxyODxRkvtAJfAI3HqO9BB28j957imeTwSAuQN23H5U7G19obKg9/r1pJVBkdQe56Y4x3pGZkyvLFecE8/hn6UK26YMQSD83J6/hTSQoTrliBjPIz/OnKSSWUFyeRx2/zgUqrwGYBfQ4z9P8+2af5TSYBTbvz17deDTwmAoG3aexHXHbFSrEp2r8w9McZ/H8qDt38EKDg8c598j6UYYYx0zgH1/zg09SvUgAjr2/z/8AXqeNlH3tvA7j/P8An61KGXZ8pHUYHbH+HP8A+upMkEYZvmHQHp/nBpN+HGAMZBIyDxj9amwWGOTt4xnB+n86Qs+AWAweAQ3J7mnBzg7UGTk8djntTHQSOQp6HJGeRxUjEkhW6L1AHP8AkZpmM4zgOOBxjt60rAoN6MQw9R39PrzTcNtySc4GAenf1pQQAT0xg9enr/OgA4YlQMcYWmqyqFb7pHzKemD+f0/SlaVRn5tynpleCc5x70m8kqW3Yx06Hvnn/PSmK+CpJJUDuM1IGwxJIPA5yemOhz/n+qbDJIpBDZJwcYPTrn8abgeg5GRzxn/IpVXJbJGAufvc5P8A+rrQW3qUDYOOgz157dKRH+Xk5ZuMEf5waeMYKn5j047UqDt1I45A/wAaVMkqGIzk8e1LvYEtubaSBj+f86jyNwDdT1J7DP5f1pUTbkYPUYX8OmamBMbMRwQQeDjt/n8qJHEmMZLMSCR+h/z6VEShZgxIyecE8nr/ACpxKOQwZge2Dj6cetBm3cMBlTyAP6fjTS204529eOn5/wCf1qNnAZsKCG6dOOO9SeYoVlL5XqAR1PvSBvmyBkg4Ax1z60iMWYhnZgMflmnou9spkserE8dP8/5FLEw83POOR7fgKkDgMV3A4Y+gA9M4qZD2IJJY9+eenGKesm4bNyjvgd/85/nUgd842jcTgBTmrC4Iy2No9ev+femrgA4GAePQ/wCf8KkTIBJ9BjA5qWNwF3ZIPbJ4FBHmMR97PXPQ05iyNkjjtgiojiYsVGRxhSO9IT2PADZJBpQ+1mzllOeKUtztO057nnoaGlJQD5RzzjjFIpDOR1GCPrQVONjbSWPIPT2NPUhtvHrt2cj6VGqqcLwOrHse1Qufm4+6c8E5pjKScY+737VBJJj5cjv6ZOOg/lzSyMSecgjoOc/5/wDr1CfvZU9Rjb9MjHam7XUnBBI9BwcgVC8ZCKWCkfpmlUOwATHPBXoc1FwzknHTAB545/HH1p6tkfMTxyT3+v8AOlA8odMHaMYHf8Ke+Bjcdxx1HX8/8afECowG27RngnA560whWkw2MnHQ4/Spd2cKUBDHBxxjtUiEgcg4OMd8c5qVdjNGUwDjg45I9f8APtUw5QqG3YBIODx+PrTwSVyu44OMZ4qVXDKSdoDHt+QOO3SgSArjhjnGePwNODAHnJ6HIPHvUgcA5JzyO2elBZiAuMMM5JHb+tN+bGQwYnHUZzkfrSeaJMkAhcAYOBmlHDFvL+8CTjox9CP8nivOzJhmJ6+h+vWhyAWO35QMDnr9CKahZw3AIbIBH1/nS/KGBCqAoyRj/PrTnbemGGe49Mf5FJnqOCXGMD6Zp+d3Dkgd+eDx3ojk+c7eWxn/APWfWgfuxyTgngDpgH/9X505TkD5zz2B9v8A9VIQiEDYA3cnPAppHJVVUL1HfIpFDA7Syhcggjr/ACozkKCQMjOMZz9aX5g+CDxnH8qaHbcCu5tq9snHvQ8m6MFchscZBHNIzEN0wSOmcjvx+tNLZEgD84zz2pQvBlzyhy3HTnt+lKrKzEYxwd2Cct/nNR5Yg4yCMjB7jj0+tSS4CrhVUlcA9MnOf5YpqoAMbVB6lu/Wn8yD7xAB444PWnupbbgoAegXkU5IwqA8kj+LHXjjNCKzjCtjdnjPI/yaeu/LMUOQTwD2/wD1c1JGgU7hznnBXOaWPdnnGDjn0605nCKCv8R69BjH+Oaap5xJwg6gZ7VYBLAbVO3HU8ehqVhsUMmCwx83cmhG3qxbOffqfxp8cgzkMMEHBI/T9P1pXbJYMOPUZz0p5AIBwQ+OcdR7fpUSFdqlcjcM8jPGM/41MpUq4O0jqAM8imudxH3cAk49foP89Kb5hOBg9SckDvTVUFSp646dh+P509G3oEJLYHU8hfp/9elz82OoA4xn/PXNMUqy53fKMnI9P85pM7CuCwOT0HfPbBpwCDoc9sfU/wCH+RTPu4CoGPcY7U4MN+Gzk5wFP+e1KpZpDyDgEjLUhXaoKg5JIPPU0J83zsTuHr6Z9PxNAUYOQMfT6Y60hZUX5uADjIHvSMrD96xzGO2efzpFdVZjtx/D9KWCXanmOeCOSOPxz+dEcuwnzRkfdbtk5/8A1U9WEjMyggYzuPJp6BpQFBcHORxjOR1zSKzI210JySxOe2aYS24k5Y8Zx2GeuKccPnC4PTjJqMYlGSuFXnOeBTnV1OB0ODxTPLl5kLAYOcDt/nH8qjSUhMtyG6e4HrSMQ5yCAGIx2H057Uu8DdubOBxt9aaGYsoDdfzx9KtxkqgBKnB6g9c4H4d6ElCgHjOcZzz9aUMrAEYOTwf5f1qYfu+gJOcnIwPw/WpRhS2F56nI4qVHZgirwOfxOe1ShgrZ+Xb1689Pbp9KcXXaDySMADPYVIpKlQOe2Oppd+OdpI7Ecj/P+FS79hYBgVyACTk013y2xs7T6YyOp69c5/rSRyHgA8e2eT6YoIDE9R9ASMCmhh8u4jIA4A60n7wlcEjByNuCB7fp+lOWNeGB6kDJbqT/APWp28Ru3HfOMHj8PepUO8qzD5iOgP3Rxx6Um5sLhuc49hTd2eVxj06YAqtlVYucg47cCkZCeXBBXp8uTn6VHjfkOM56jrmo32jHX/e+n1puPm5bBJzx1FQM7DC7fnHy89uKYpbdk8nrnOcmnM5IznPYL/n61Gq4UOPlyQcY5zSBiOT+J9eepNP3EBOcBhnOOPrSAkt03MOOf88c0sZCnC8DtxkdMj69qUKVZWPTOPcjvTiqggbTggcHP0/DgVOm1cZwCQTkHH4U5Bu3AYznOEI5Hb9KnADjaDjGQQcfl1p3JbIbGDjcR/n1p4Y7sZ298DvTlfGSAc9/bkU4S5BJAyxHB6fjQsgQrkDcOG5z9fp/9ahZgXG0tyfp+VOZwHX5RheuetNdgRnK/KcZB/M0m4uOCQD0Ga4BsMVLkdOM0j/KQSBhcleOuKMPtDFcAgYDHBHb8f8A9VPbk5UDIJwAe/p+lKc/KoZt3Ud84/SljCAg4+bOc4x14/yaXAyACAq9zSqREvyyMHBye2evtThgJ3BIHLHjr/n9aiIJbqcc8qQcn/Jp+AQ2duRjO0dfQ0D5hjpkdOnTr/n3oGEQEbW3ADIH+P5VEyljlV25PQjoP8fpT3yUIBbA45HOB2piIXyzZIbB5Oac7Ku4gufmHGTz70hUMCyjac5IJ/rxTVZlAAOWI5Occ/0prnDNggBuR3OKWIDcjR/dYEk/X0p5G7POQV4FMbaM5B5GcYxnt/MU8EAfdB28jvgemKUDA38gj+EH09z+f41IpVZFJ24UjaPw/WlC85IOPUHHvUu4qGIOMZ6nv64/z0qMkBgrZYnptHP8vXmpUV2JOeOhIwQfy+lSDA5UIFByQOOnpTWCcHAY53D+n9afuzmQAnA7jOfb86crZAwQQvUZ/r1qUAAlc8Ec5HApvRSATu7gDj1p4ALcNjPcjn9OlPXKgMXBJzyeaViM/Ng5AJbB9Bz/ADpJGTa3G4E4Bz+GaVCrsSfmYcHoefSmNtUEHO3rnHH1/nSnaU/hIP8AE3cf5GfwpsWNwz8wYnknJ+vtTiREP7oHfHv1/XrTPkB3KwYcAr6dSKVJdxIIPqAT+XXpTGYLjDcjrkkY96ViCw2nDZ9OB+dKHJOckYGcfiP8KViPnyuecnJ9qcDggqcsOqg8/wD1/wCdKzbfm3YOTjHWosnBZvlUYAx06/8A1utPLbIzlOOfu9h/n+VNMiKPmyGY4GeM/wCcfrTH34IUkpHjPNOWQyDngDIwP6/4U7aiE4fG3gjkEH0wP8805Vd8MgVovU8dKY09vCp3yfMeoz0OO/60xb1GB2RyMOD16Y//AF+9Somo3catFay46ABcjn1/z/KpZrHVITjyXAJHAHIFR+TqESLJLbNtI64xgHn/ABqql0m8i5Ekeecev4fn+dSrfWbuoQtzyc9/YHvRKhfLQuGzwAfWq7F3JySRknaOoP8AjTCBIVKOMgDmpFmAITuMA9hmnlwrABt3v04/D8qc8xEXJ6Dk+p7/AOf/AK1Oi+bONxGMAjuPw/zxUiyMACcrycYOcen9KkDmTb5nXPOf0p8bghfmBycgAdu1WixycLhSPU8cn/CpA6qxbJC45JHT1qXowYhSxG085HNPB8zGMliO56HngZp4YlkHII5H17Y/CghXckc5+7j0zT3CoSmR7+hprZwclyq/e2nnnGfp2pI8hzk/MOo9PUUrMztubG0ZOWOAe9I33iASy9QCMA9sfqKUrgoSOAM5/P8AzxUgIZ2HO3Ayc+9JuIIV14BOABjPajIJAOAcdM9KcAmOwOPTnHJ/xpjQ7v3gGMngcgk8VWwEyVyWI5DdKaHVvm4AIw3HOf6VE74Y4A2EYAPUimoN4XHDKPlxnnPbPeohGZJOAxA646j25FMdfLZhtByAeBjpxSkn5hjPbPrzUbvty20njPJP+e3tTTMYx8oztHA9eKXzC+VyZGI+pIp3Axhgrd+Ogoi3GQLhhyAMYGOf/r0+dirAZwcAYIHX/INKMBjnqRgnPvz/AJ9qlf5QOAG5AJ7mpASUYdNowP69acrEqhRjtI6EdP8APpUincr7TkjngHrn0/GjcWY8ADPJHAAzUjYzggnkD6fXPf8AwpTIS3Rcn5uvQd/8+9KX3lvukZzgD3/n/hRITuHK/Kef/wBf4UhcFcgHk9up/wA5pRIGIXAJHcf5/wA/hSiRgApUcc8CuCzvIwBgHgY5PrShAGwvIySMnP8An/ChgC3QkfT685oVyFyMfQjnpwafwg5BAI4I54/xpo5ypwCOM+vWlBLDk5PLHnGP/r/59acc7MKMlDncTz/nrSFHVycMpzgKD6f/AKqQ7sqGyG24/H/PanJtRyGz1/h6k01s/eO4Dkg+vtj8aUEru+YZI6+3pQ+7khcZ5wR/T8KACQCMsV6nHP4+9OMhYdSu3JwBnj0P40wDLf3mbJ49aY6+VIWVRs5yBxTwqyIQCC7k8AdR3qIq27gHpkkn+VAYAFSN2O5Ht3/ClBxJ8y7h3z6elS7CSxYnjIAPUdO/4/pQFZQGBz2OcYwf5047UXbyFBwMY/KnxlQCDgd/qcinTE72LAlc5Cn/AD+lCDLKuCC3A54zjNJtdFzg+WWODg4znp0NSq43F+WJHIx6+hpRGUJBOF6Yxzx7U7buZQQPlOce2fanvG5G3YRkY5Oc/WkiJ5XB9u35e1Sg5B39MYIxgfnT94ZSAwDAgkcD9P8AP6UKBgnbx156j2pjjbHjLMwxzj8M0/aGXawz29zjtTGcsyBQAeCWx7ZpwAjAHBA6nH68dqCN+BtODnI4Pv2/zxTAgXj6jI59+aavyybuzdR6f5/wqQEgFvbv3pFUlmBwfT29D/n1piDyxvyG3DAwOB24xTtqlmLFemOv50vlqBySdrHkntn+VIEXcAuBnpz1A6c0Bgi+XjAHNOjbLDDBvUHnOO1KW5wSygnjb9Caiz8u45wD1Jx+WPrSuQQfmG0DIB/DtSRwglXPOR0J5HT/AD+FSHajgucDJABPJP8AXpUCKE+XcFxznseaY10sbhYV8xsgMmOP89a6Lw/8O/EXieZGgglSF+BhSR3/APrV7H4X/ZO1i/EbXayMGboFxxn/APXXtPhL9k2xslRb5FBGDnHT2/8Ar16fpvwB8LWCLmJWQc4CLx9KsX3wU8Mum1IEEmMKoQAfhWDf/AfQLq3+WJPlBUHb/n24+lec6r+yjY6jI0sSqQeuEGT6/wCf8nj9f/Y+uI4JZLSADAJGPm/z/wDXFeDeLPgp4j8FF5/Jkk2k4jCH16cD0rz/AO3SJKftqNDIeAkgziniEqPNZjzj5sY/H9KVWDAvvBPOzJJ64IPX/OKV5cucfeJHysMenp1pzZJyoBkOeeTTkLLGpVdxLcAdOT3qyruF3MzA/wAXfA/LtT0ZWbGw8jGT9KscKw3nJBycEDNOUK4BUZZfU4xz+vep4uHGMNtb7xPI4/8Ar09SFLMRjj2H4VPE5yM4zz07YPvQhZ2K7dznqexpwLKykHHHQ0BcryV3HjHJ5wPzpSMbBxtP5f5/GhcEr8mW7jP+cdf0pcLgEhsE46ccdqRflc4wRwQSPx/pTwQQUHOe5HJ9qXfIoyVPHPJzn/OKMlgBk7uuMgge/wDKlQoFJG4hRz7469qUuqEfKCRyBnOPT9KaJAQT8pU543dTioZSHK4O5s4GarSkbtnDLjI47kVDw535AHIyBj1/H/Glibe54GTzt6jk1HKzCR8EYzkE9+KQZBwWOcH+L71NKgjcQQzYyyj6ilAduigFRnn39Pz9KZIpH8ODkN65/OmLH5TbST6/WpCcupySMdP8+5p6s3mH5QQeOnQj8fakK7SCCPoRSJgDeAcdwB/nmpQ20An7oOB0x61IceYvzc449uncd6ccIdqgZYZ46Zpyv8h3dD/3z/8AXpyzYOWAJx+GPrQGJRiQAFzjnr7/AJf0p+/CruUH19x6UuVzjfxjjmg4CdjjP69aQSqQEzgY4A65xxxUbT+YoGMsSTkjNTCQOB8nCk4A6HpxgfhXDhQigkDA43A5Pb/PrQ4faWVFGCTgYGT705TvXBwevHcfrSt8uGK5Ujhc96cIzvBQj5Ry4OTn3/z0FKhOGJJIABwRzxzz6cUqso7bWOcH/H/Pems7+Y3QAjAyOhHag78/N83rz9OtK5CR7s5/kec0hjBiCk8Z6en+f6UYJzg4yO+RmkXJZSecZ56Y5/8A1U4qBIODj9Bx14/H+VABjBAAweWGev8AnihgEztwGHP4D/Pb1poQbcMu7aAB3GabkIV24ORkDpj05oxgqGBD8dDSZO1g2ML3x1pGwZM7dwAGMcEHkU8KyvjJ+g5/z+FNwQXwTkn7oHX8qmX7gUH5hy3Uk/pQFBXO4AkDHqfb/PvT4wQXPI4xx/KncbiN2SVxkAZAzUoTMgJOOM8rx603OAU+ZRju3T0p6h2GQODjJAyP89aeoEmPl4688Ec05WygIXPIPoD1pUTCnBIC/e6fzpEAbCgMArdM9R6ZNTJncu45yRnd0zQuAcKDz/Fz2poB2HJ569MkN9aRSVBwRtHJLdcfSkCMSrHHX06/j/n/AAV3VABx1IwzY5pFOWOMg/Tv/nNNZ85wAuck5PWmszKSq5GASc9+f/10HacINuScjJ69f8KdHDI6E53EHbj+XWgsEbcqkk/p6c/560BCyHAw3HXJ7009No5YknI7f5ANKY18s5+cDp6ZP1pUEYLhgMkkDnOKYrclc4UdM4JwMH+lTLt3ZLeoyfSm5Uu5kPJ5AI/X2ogUFfN3Ls69fzP070hvombAQksvVVxz2p0dheSkLBE2TjJY9PeuisPhvq2pIu7kE9CSOlaV18HdbTy4wpJPykHgj/P9K9t+En7K1xeMl3qaYj4ch88fnX194Z+Huh+F7VIbe0jMiAHOOeK6dZU3bYwoAzyB6VFJLIN7DgAdA2arTXBHzSkg84AbHasq+vSSVVm9Bg5qSGRdmDkvjI5/zxVZLy4juwhP7gfdJ6fka3bW9lYjzSmwjjHX/PFU9U0HR/EcPlXtrG+QRyPX1xXy/wDG39la1vYbnVdFhUsc/u4xgg+9fFWuaHqng2+ms9TgkCA8Ag/KPTn3/XFViqMTIko2joDzj14pdqEjZKhOCSDx+FPDwsvzzIzYGMHmnRzRohUTovbGQCT3/nTo5EMO7zEC8nA4zjn+lWVaMhpEkA7kA8f/AFqlVuAoHAGBjirC/KmDgt97nqfX8OnFEU4lYBlVCRnITg44571LG6D92xOcEg98mp1cqzBmIAPBGDjJz/jTkfcSQSCRnJXnp6elOEhIKgFec5Ucd880uQg5YFscY4xS8MMAEbl5Ax27H2pGyyYGdrYBx26f/rpWYiQ4BU8Ywec09dxJIO49MnOPw/P/ADikX7yt7nIGf1pqpuY5HyHJzgjr0/pUoGRzhT/P3pTFlRjdjkn/AD+VRSwMxzwv+c8DtTZiAwbAI7sCBn/JqJnIIO3DKCAvr7Ux0Utk+nO0D6VCV2l85x1/oKY3DgR8benufpTSN6gjGM9RxnPSiNwV3FSBnnnn8KR0aXYo5Geo+o9OfSpEw2MkfLk9R7frTJCzOqqAFbhTjPSo2ALMVPQYBI5H+TSSD5h255yefcUkK5BdgGxz9R6CpZQzMuQMYGOc49P5U3aQ+BuyR3P+fanBm3sGBDEYPH3TUu4ZP7sljyep/T8M0KVK9cnGCeuP8/1p4IBCrhc4yccjv+dKjKdvzHGMkkYJ/X/P5ZdvUKQw2uTwfWhmJMe765P60jSYzhvm7j39v/rU1pRtzzz/AHe3+eaQSFYwBkY5PPT65pBKwOWLHsQfWpCfMVeS3rkAe/8AOuQZeOAMcAD9P60qsUUqDnBAxj2pyKGUHJbGMbOmQaURqpZSAuQTj1px/dsCQzAnbgd89v0/WnnacbtjFcYGBx7fjTDvBGOVwPvdQenXr+FIU+bcVwWPc844/wDrUrMVjAC5PUFh/n1pyKGyc/L646/j+NIhEZJYEs3BGD1+tNBYtyFKkFTz+n+fSnZJIKjnnnGMcfypoJDgrtx1GD06e9K2TIrDDMcjOOaCGMg3YAPbpj60oQjCc7emT3HemqoYhQScN69f8+tISrYzn5sD29RTdq7l3bgBjG0kd+gHSnKMsQcEnng49f601FUkx8n/AHiAOnb/AApyo3JAbpnqBj29qkC4XaPv+/Of8/1pVjZUbbyRg4Y8ipnQBSyYGcEndz/n2oVVbAwCxyfQn/PP508FY0ULuxn73J+v+c/0py/OMMv8XGOMdu340qOiFUIBHQn/AD/nmpggOADk59KBHuyMg8dff/OOaWPJLADCjgk/hT2jIBIAGfUj8aVGJ2nBKD2xj/PrTXz6gg4zznkUrZJOTkjqMen+RTGdQRk5PAyMD6Uo4UYDEZB69qbtIXdu5PJ54/M9RUaqqBvvEZyCvOfSmygvhlXGBkj/AD/+unbmLFSO3P49Dn9aYImWUAl9pwefSpponBKhhjHHPWneU8P8IG0dfWmi3RCXcg57A5A/yTimiTzZDAzcjrx17Z/z600RqHOz5wpHHcimSLGzb2JB4wATz/n+lSrl8MoAjGcnpk/5FMCltxPAxyT2/CklnWCMEqSc9j93/CtDQ/Dd74jlAWNxCxwc/h2Ne1eEfguDHGpt2Y98DgHHvXrGifBaOMt/ox+Y4JAH+Fep6B8KdNiVIyi7gMZyBXV2Hw6sI7pHdVKg9CB7f55rt4EjtYY4rZNsQHC+lOJJ+XA9do4OaTeuXfkEfrVN5m3FgQQxwfUduPSsy9uCxwjYB+Y+3BqjCABllbnnnrjvirEcwcjaoB9x3ovCXj8sj5BwTj1P/wCqrGnSbRtB3Ln06/j6c1qrIHVWXg9Plbt/n19KsrMiwruZWBGME8EV4/8AGP4DaV4/0+4uLOFI9SC8AAfMa/PbxP8ACrxLoGvS2BgcKJD8pHGPT07/AKVrWHwM1m6K5R9rjcTt+mT/AJ9K3bf9nO6df3nnrg8Z7f5zn/PG3bfsxyhclJcn1JORiobz9m+7iEiRpLjpgD2rmtW+Cep2IcqshIOCCOCAR/k1ympaLq2ib/OhkCIev59fX/PpWfHcLKMxg9O/XnpmtFVRh8vEh7A4/P8AM01gi5OQW28fX696lVmw6bcnoD0P/wBb1qQFF3bQpYDg8jNSZJzn1yMjODSluSASNvy4/HqKUbQW+XBxg8k8+xprgkqmBkdKXkKcgt79+vvg+v8AnFK0uUfn58nORz1P6dacAQPmHykZOOp5/WnSZUxgknAycdKVRjLFsg84HY+lOaUsrgYyQSBmmDKouDhu/HAFRZXcTn5yCCeTnmh1VyWbAIzkgdarvnYQFJI4Jzn/AD2qrIcSbdxGefr0FLGASNwx27D/ADyP/wBdPlK5Vjg/XHemfw7WG4Hv0z1/zipPlVgVADdxxz/T/Pahv4gSGGOMHiq/A5BG4cZH6c0SkM3T0655qJ90ikt8wHY96NwC5BXfnAPHrzUjOxDbVH0YYx9KZzI+4nGCMkDH5igk4/d8sCOW5/X/AD1pyt8jEHbx0GQPp/KpVdUJ4J9M9CaEbHJfjHIHT68U5GG0gMBx2PJz/wDXpSd+QAQpOMenbOaaHIC8ISo598nr/n0p2QflZyGUcBhyQelRpIcA5PPBHGMD2pRKCoyDuznpwR/k/pQjZ6bj2PYD/PNAJOCjMF6EAZHfvXN7hsK4O0ElueR9fzpEEaruwCVGT320BSy4YEDkggYPv/Sn5yWddxJwVJ7HFIqjbkhVXoMelA/eDbz0xk8jnvUioPm3ZIfPqDTWwzZBBIPbAJ//AFVICCoGAHJI74pmNuACBxz+Xp+tOC8Mf7vQdTikVSGbdngYHb2/Oo2PoNuMYx3/AMilYKQpYDJ5+nH+fypFDK2ACCuMA+ntQSSpILcY4Jz7dvw/WkJK5DfO453YFOCg4JGScnkZFITuPZjjIBboaj5T5l6qCc8DHPvUmNpXcw5xkjg9vSgLhhx945x6cf8A1qcFB4JBJ5HqPf8Az6U+NkdAit8gycDvx061KIiAVYHK84xRGjEEg7gBhVKnC8ChULEr90dip6VIpO5gTgK3UdfpmnhWDgoAcHJB4/z2p6oSMyEb8bTx1Prn04pW4HycdgMdD3pwy6bcADp8vGM1IBvRVByMZ4HJppGFOVz75zmpXYDICqM9s8VGBJsB55PJPP4f596PKfnDLjJwfx/SlOCAeAM/Nz/So2JRguSxB/Pj3o5wAd2ScscZ/KmGWOMMzsNo4wT0P+fpTHuoCww4OMf59KZJOJpj5asR6lR+OD/WpYbLULlv9Gty45+XBJOP8eP85rah8Ca1qTnEBjLAdEIzz7datH4Xa7D8xMvIODtOMVRvPA2t6d8zRO4HX5cYx2rFa7mtpzb3NsYSRgsf8akjVOqOHPJP09frUfmwbh8+9ycEkcnPqKWKW5WMqkDFSoIXHP4CpEs9SvE2x2jLzxuBHvyP89K7Xwj8Mry9u4pLqMSIxx0PH0r6r8CfCWCOKDMQjDd9pH+fxr2/TPCdpYRqDGoIXsBxW/BHBGAViRQp5OOgHfj/ADzU8NtvdApITGc+laDKoIIwPp3/AB/OkJ25ABDZ75xj14/Oo55jG4cKCO4K9aozTs/3RxnPqOlQzthS5Oc4U54/z3/KqPPUZI5GT6UrqEI3HauevbH5e1LCFU5B6DAwePc02NzkqSOQV+mOoxUUcxikVUQ88ZFbEEuFIaQ8E/KcjOO9TQSpEAGyysNu09+e9XLZirkKBsPOFHT6/nXMeJfAmma/fpdSRRiYfeJA/Or1j4O0qzT/AFEZcDGAOARWgujaYSo+yRkDkbl5NSCz09Qw+zQrgYxt7UyTTLCQOrWsa5PJKgf54rLvfBujXQKtCgLcL04FeR+O/glaXiu8ce7OTtxx1r518V/AmaKVjFbGOHsACPxHvXlOt/DvWNFkVow7IvUFc8D/APXWA04imMdyPKdT/d57c1YiYFWUODjJ47/lVgB2J2SEE5OFyP5UgUqu3GM5IOMD8Kerg54YkAtg8YHp70q7gN2eDxkdaVSQFyMkEAbTntSrMGyMHIB6n73XPT+VJKQhIV1yvPPv0/lQjgscljkcelTlvkUEDYOSD+VR+aWIXu3HyjmkVySSGBXJU46UhcBc7cewP+earGTbtY5CAHGPr+vekEm0bsgkjO3Az7/rSeaBnllkBwfX1/zzVVcyy/eweR9akZl67Ccdx689qfn5hkE5JG0Y9f8A62abuO1ioUgDscf/AK6accDGWJ6A/p/n1pjyNjBBIBzngY5zQrcfMcgnbnsOfSo5V8zIx82COn+fpT9yggHAOd2T1qMKYyFKALnA7/p/nrTs5XHzDB3cDOP84pI3VVVd4x29uP1pC5ZUZeh5HH9P89KGk3DbkkA+v3jxTiTjOMHI4I4BzQpCrwMDHIxyfWn7ywY5IUg9eM0h2mQgk7uuCcfkaN+GHAJfnkcZ7e9NZjsXAwegIPFKuzO04DLjrnApplCKq7uc4BPYmlUuEXqdvy4x14qRJRGAh5IPI9OOK5k7ckEAqCcn/CnBRlzlgSNo9PWnqgZeTk5yCQP85pyKAC3lkuSBxzk9qcEwdo+4Tn/I/Cj7i4bjHPBxzn3pcAFcdcZHUE8k07y9qAlQ20EAdMj0oKHdwTwSAc9/85oMIbaeSrc5Bx+XrS7CiqAr7R0P6d+feosc9cjHbPGKc2E9CV6j0FGwsA2SVA6N6U3B8xfmwpweBn8PehSUBZjyvY9T/n/CkIIUgYH+yOgFOY5XjHJzgVFncwYdMgDgdaevyg5UDZx0460EblHIyTt+YjHoKABuG1ugxxnHanFC+QNw2Y4Xpz2qYsqjKHIA69MCmiRs8Ngjhe2fpUysRgjJzgfd59qXbnDBcbhx6HGc/wA6fDFExZWAwWOckcf4dDUigxgunBHelBO3cNw56n3prMjIAG56HnOe9SEFAeD1IAGQf0p4JQkAcE8BT+GR/n6UxTJLksBkdBjgehNKq4c524HY9cn3qVgWPJC9ycY9x/SkKl1O85B9M1HHJHJkuAGI+px2+namK7TFo1hLYycg9u1X7Xw9qWoN+7iwAeMjp/8AW5rq9L+El3eeUZAxyR0PXvj8ea6uz+CcKoqi3YkjDHk8evP9K7PRf2elkdV+zMOQTwfT6dOTXrfh34BW1n9ndoExj7pUg+9enaf8JdJt1VpIlO3qu0D9a1R8PdCJ5gjJGRgc49v1rPvvhFot9H8sUauR/EucfjXjHxJ/ZmtNQtXktYAGYcBVHGB618r618E9Y0K+kVg6Rg9/T0/Ef0rd0b4VR3sSM0XzDG75vvf55rtNK+GcEUaosA83ghduR1+ldjp/wxcuqNppLHoducn6n8a9f8K/CltJtmubhE2L91ScZH/6jXpNitnaWaDYCV+VSOPXmrUhku1YRxlQRgAjr/gelLYBI2VZUGFO7J6E+3+e9awChQUZioOBt5xS/KxwRkjsecmo3k24bBz0xj8M1TkkyOB8w7YPB/zioJDlSSCVGR8uOv4/jVOVC8rKqgHI2gDgfhSgBIwCQwH8XPrTW4U/L838WevWpkjIRcYyRgtnoev9KQwnsuGA9M4FQzQuoyMAHrwc0+0IK7W4cHIXGO3H61M7lSduTtHTqAP/ANdXLeUKSN2F6E/59+w9ferykFGw+QOMZ5H6/wCeKgidowPMxljkcZxxSvNsAYZDHgnGKhJL4KN17k8VXkvlBVSNrDgsDx7fWoJLwBtpJL4xgHjvz9KalzNMgL7SCOAx7VFfaTZXqO8sKbup3jrXM658KtM1O2lMMSlznkjuP/118u/Ev4HqHkeGEmQZ+6COT6mvLp/hPqkIb5XH0BJ/n6VlS+BtbscMC5Ydfc59v89fWs+XQtS08l5omO3BTjtjv/kVRNwoA+0ptbnHOB/9frSreWjxgoy5ByMn0qyMfKysWBHIP+elR4JJk2jkjPHvgUvnwbAhT5n5x68HOfyqRvLjwc5JGPmH49PpSByfujgYByeOPpSPIqgKrMqscnpnp6/nUYYqADtLZIIxyPb+ZpJXUZDAFem0/wAVRsytlx179+/NRMOvCncOD/WhUCsNqkKezd/yoyA4KggjkN6e36foaTPAw21QMAA49adGzeYT0UcAD/D06059+5hkfUc57c1B5b7gAMZAyADn1zTnBEXUHB75HXtUe0gkLkNyPvZ5HalwSoy7cjOePSkkxsDZORxgj8f61HgOvyhhj8Px6UhwXGSAOOMcDjimMwUFkAQY64/D86CGUYcHOOv+foKXzCEGWHTtjPSlUgbecjP5UF1DKDwNuGx2/wAP8+1G9WdZDgs/49j1p2SOT98jg+hzz/ShnG0YAI9On86Y0pUgFGPzfe9u9Ju3bgR8w4OeM03flcBjjuAOT9KeTuVTuAY984yKVcuVK9eOevA5rH8ohcgYPqe9Oih/ecjCHA54J55P5GnCEb+OhHf3FK0Thgw55wSOOO9TJGNpKZXJ4x68Umw+WpTIOOAe/b/P40BAJMHPDYznj8KdlWYkAYAO7H+falKPLISuCo+v+elQtxnPIAPBPP8AnGKNpkXJGBjHfAFNUsMx9u7dP5UcEruOGAz6ketI2e4zgk9T9efypD8spVVHp0pwOGACAojc+mP8mkOGQIx6dee9NKBV27VO3GOPakCjOcsDj8h+PvxSkYPJIBznA4pUTZExAJxwCeT9aWMeaTgA5PHFOwNpAYhSMc+tGwrs5PGDzx26fSpGydueFPoOvr/SpBtIBHIyOceuKUBQdmT85zjH3qlZQSu4EqCBkE8UhAbJUErjOAeBQqjcxXHPb0/zjrU4jO4FgMbu/P1oZsLhVyScjH+fWkY7Yc5J/Hkipt5KkbgVHUge9Bk3kIF78gDOPcYz0phRSzB8BB12nkDHNPhsbq6ZY7ONnToWYdevPSuq0rwHPesEdSpIwAD1571674T+ETBQPJBPUZ5PP+TXr2ifCdFRS0CJzjG3jr3/AM9q7Sx+H0FpGpeNSTgnpjpW7p/hK0jaN5IxjPfFdrBbW1sB5EceVXtyM9+gqw0zOQo4GOucD8ahdWbgvg5OaRFMRYNI2R154OP/ANf6VMhcgkOxx/Efb/PWpYJ2AMZUMR61z/iPwPpXim3aOWJY5evAxXnb/DZNHu1gSIMThQU6HHTnt2rt9I8BabYeXJchWlUcKfX/AD7Zrcvb630+ARxW8ZHCjABz/wDX61SmunW2UXB+WUkBV/kM/wCeayXmn06cXAj3WrE4yMj8q2rHX4L396hCbeoPJBrTE8dydroOflByP/10xrKNsRhirA5BBOc+lIkUsDboWL9j2xg96iuZpBtQJ/qjg8df8/0qMuCWO0Ar/CT0z/Oo5AZVVWAOc5Of1z+VEKLsQ+nzbRkEUrFW2DqRycH+X60Hcr/KgAH8QHv/AFqSOKTGSoG7g+30P0H60wRu0pGD1weeT+Pan3UYQhMEcnt+f65qrBGUyTx1OR3/AAqYZO7cPmIx6dv8cVFCR5mCwOPXjpWjDKUYdApGPmPb/OatzRGWNUDLk9Mqf51i3LvasI5SEBBPXJH596oT3LRssaMzO3GemOf1Pbn/AAqOV1ClQ4DdflPH4VIg+XnBOOpPJyff/wCtViMsjhc+nHQ59farBl+Ybty8g8dqnsLvbK24McdiMcex/Wm6potlrKl3XI7hV59M1yN18OrCaUlV+X0Hc/161iXvwttZVDRx5GcHA5z61y+pfBK5vFY2lsp643YJ4HX0rkNR/ZTvNSYyMihmJHDDj/P9K53U/wBj++gtmMbZb2/zz/8AXrzHxH8BPEXhsPII5WXPJxwD9f6e1ecyR6rpdy0V/asI424Y8455/wA/SllkgvVaQfIR0ycY/wA+1NyoPfr0P0pWba5UDpjjH9PwNNkcZV/4gOQec/56/j7UhYABkHyk7SMnA4ODSHO5CB3HI/z7imCQBlDFdpAwAPX9PamFkfEewc9iAe/WhwNwU4ABP3Wx+nbtRuxnD8DHI549f1p2ABu3YJ55PByOn6VJbrgBiRz1GOp9fbpRsHJGFZu3p/nNV3UbQwJIHGM96CgCsTzns3T2p5/eJjLbjjgH+VR4DkDaSAvQ55P51GQrL8xLMRnkcD607AdRgk8jg44796iL7QxCjJ5GDnj1/T9aQkkk5BHQjGeeP6U4904Gfb8/5UFSuAoG7kHPfnP+f8mohsBDK+Qfbp0pyrlyOS3OPy/+tQjttyGyAOuBzz6U3zjtywIwOo7+tCsxWMgk55I6nHtSLntyBx65/OmM2yNdw5xgMB396UAEcYxgA5PI56fTrT49uDt4GcdM8U7iZiNxwgxj0FUljO8sWJC8Y68j/wDXUzR9wOSc5br2xTzGS+5QQTkfMefr/nrUJXb8gITPBzxwex/OnICpyxGTjBPPf/8AVSBWUDIwWOWBGRnNOC5cfPkqd3sPyFM2KowfvHAzjpilBbYAu8dB09OaTcMjbhfUZ74puBncefUnqeRz/Wo9sm0/w8cCkZdzMxBJHJY/XmnKBkKAd3bLZ/WgHyyJB8p75GCfypBtbIYrntjgd+aQnMhV2LgPnn+KmMuARwAOR3/KnhSoILnGR16d6YuSxyMMSeSP8/5NKWwpX5c54YHiiJiiZyWyuCwON3/1qeEPdflB/Ljnr9aU5J3D5cjPXAPt/OpkTLtj3+XB470/az5BHy85bGacDvJG47cgYbjjGen5fnUi4TJIwW74wD65oVQHHQqD9cD6UckZzwcZwOvv/P8AKpBnBAHQ8NipABtVccN6Hkn/ABqMFnIJHyjnIPOcfSlkf94BtLKDxnnsf8adISoVo+Wzjjpn39q6/wAK+B7nWbiK4l3Nk5ClM475r3/wn8KF+UtalfdU9eOfT6V6ro/wvtoAreTvkJyBtHp/9avQtK8MW9jGm1QMAHGB610MCpHGAIQOeMDOR0z/ACqKQ+XtDR8kDO0YyT/9ekljYRhxlf8AYGM/55p0NxswSQVJOSe4z9fSrituUnADD2z/AJ61CsvzsSBgdcf54qZyAgyFyOQMc/5xTklDADb8uckeh+n+f1p0ZPmEkHaehU8EZ/z2pt1drbtsVGeY85HTv0/z3pbSF4neWdwzAcZ5wB/+uqlzfK7jeo2g7cdD2OfyrKvdry7t/GM4/px9BVK5uzeHknZGOPb/ADxUCTFiyTkmI8Z+ueaoiN4Z3mtxiJuCvXB/zmtGDUplQzx7sx/MPpz/AI5xW3pGv/2pbgyxKr5647mtfLQHBbKn7uGwKWNIpCZGbknJ461XuLQ8ybQQOM56/wCf8KrqoYjYwI5GcZz+ParUaYADAEAdcD064qvGwDZY4JHA9O/8qdIjSI+0Z/iAA5/HH+eKliiDqU3EMvBOeR9DmnLFEWWLzAxzndkdPyqaSGBFy8pLDnO6qJSMSt5Tjkd+SPSmhWUjKHDnHAxz71WZMMoBPy4PIyR2qRXmRlIYuvqCMYxn/IpL7U75VxbqSwPXHT/OapxWN1OwlupcMeit3OB3/Or39mxPtY/KwHr/AJ/+vSf2OY1eTO4Y5x/WqEgMMoVs+2ef6VYkDo42s2eTgDoeP1/wp7MsgMbDaV5IIz60yLaqhchj2B7duOa1LRHMbDG0E+3+e1WltlVAHck4wPYVKsYXjZ244FOWTCDaR5eOGoMjbl5OADnjj6/SkNyY2APYdKqXcNhqkRju4FZSOjgc14947+BOheIfMuLUDzHz8gHPT1/KvlP4kfA+/wDDcTzW0GEHzA7M9D79/pXjP26WwnFvcRMkgyCxXoc1MH3DKnIPOcDP0zSrIT8ueg4HXBHb9KBIWGCDgDA/rTS25C3A78gDP+c1HCZDnOcdct6fyqZGyQpYnJyOfX0/OmglWOG6jAwOv+f6UEAlgDndyc9RzmnqeOSQAec9B7f5/wD1qshDsoXgAZx3H8+9GScc8Z5A/i/+vioywHynAKjjj9P5055QSyY3cE+nbvnrTZCxQkN06bj1PpTZNicg4J5OR0HtURIKk9VznB6dO9MzuJA4J60m5OAMhsY45x7fjTBtwWIPJxgjlvWpI2BJxgHqp9KbkncCrbRxge/0+lClXYKehwCR0NRK5yDnOe38qejnnuOwPTNBYZVgSue59ee30pDIHIOFDE9uP8jrUYYO2CAVHc9F54+vWkkxsGe34ZOf8aQyOVJxwx4CnkZ7UsZ3ZI6kjjHT0/z71OQY1AA4xjBPQ+1KV2fMFUZyRxjr70gkJUKxJIOOP8/WlCsFUB+SDkHqKUKAFHynsR9f8/rScAqQpYng7unHXimmNiFVQAMDAH+HambGdvm6k8d+adld2duFxk5/lTJFMvCcc4IySDgf5/yaagb7oB54684pCAAQFGDwAOn1xQT8m3jC9iT0pAVfKsfXg+vambuB8o+8ME/ypG4j3Ny/bINKMng5IPU9P0/WlC8xljuPOcDAHrxSHp8pAbHBxz9aUrEwPy7hnhif896aQGyU4PTnIx/n+lOIDgcYyeTgY9RSqAMNu5B7t/KhgHdQdoHQZPQ55qQKd+SAQTgKBzj0qQKI/wCI7GJOBkbePrTgS7AE/r096fsxhjjdkc/0oGGX7245zkk9fY1MowBknOe3P4f59KVIvK+djlDzjGcDH+P8qZDG7v8AewvUbTwfx6CnmMopkcjKnvxx/h/jQpPlFlU5z07/AP1qesiHbkfLwAWbhR/hnNdX4I8GXOqX7PID5RwR/n8K+tPh/wCAYrdYzJFlT04/p/jXuOn6Jb2ESsIlQqeQOB+VaCiMMfKUYXgdsCrECoRyvBJ5x09atMgUbtpySeOlYdxKfPIJ+Vzjjt+H51ZSVTEd+HyeBz37VBcLsCtGrbRycnoPbvTbe6ODuJCg8jHX8P8APepoXVyGHLdWC4Iz/wDqqx95zHKSwYcMueeaYJAdzE9DgEdP8/ypZZyiqAdzY6DqP85qxBb+WwllJ3EdOeMcZ/Wq+p34WM7VO8DBHQ/5/wA+9V/3rL++Rdo6AjtWXNC8kpdfugdeeOPaq7gEls47t/n/AD0qO4iPlbyfk4GaS2KkKCo2Nx1/z6Uklr9lcEcxMdxI59z17VdtcRFJE3EHqAe/41tW98i/JK4bcMqOuKmlLgGTPDD5dpB69PrUttfJKixyABscZ/QGp3tWJUx4AByx/p7VCB5qkJ91eee2B2OOKjd0tUDH94nJ29cmqiTXN0/yEogBJJ47dPrXK6tqNzPepDY5DJhXZievX/GtHT5ZI98cr7nUZGep4+tWtLk+1SyW0zNHOSSmep4/xx+VaxsTI7QxblYH5i54x/n+dMeG5twseG2gklj0+v6VX+1xW7F5YzJnjAPb3pkmpRld8LEHk+WRz7DH5VH/AG3NkiPapxlie3+eajfUW2b3fPyjkdx/n+VZd7rdzn5TtwcZPGPb9R+dZLazq0022KV1Trljx9av2dzMNwllDvjB9zj/AOvW5aXXmfLt3HsQc8Z6VeYMqLkHB4JB469P8+lWbK2jXEjAndkk4x+Xp0q/JPHG20HHXOP88/nSGZmYHdgNzz3/AAp4IIySQehP4mmyTLGCvKnO0Hpk5P6VWkuQNwJBOO3cCqMmqCDeDh2PQg9T7Y+lZ813POPvfu85K5H8/wDPWktEETtJFl+pILdDS31hYeLbVra+jAmwRuKivDPiB+ytZXtpcXlhtMqjfsTqf09q+NvGHhPUPBuotBcRskKtxkE8CstcSwmRXU4B3ZH+fWmIXYgqcgL83HP+c0913EOCpHUflj1pFc7C2WLkY9cde1KGD4AGOM5HPSlwFfkfMOT6+nWpAxZssxx3IHXuBSZPA3AFhzz6/wD6qMiOPaAwbqTn/PNGRgqSM5A5PSkZ1BXAOFUdOff8aJCMbVIOecE9f89Ka2SCG4bb06H8vqaidmxxgn0H09qawILBT2IBxjFMJJk6ZU4PJ5z/AF7flTJDv34LA+p5+lAUKmFxgYIBxilyAMAgkccn/PtTDIcqQdoIGQf4f19aTIY/KD16d6j80gjaCcA8MMZPPFOMoXLfdCj5sc5/GgSYJDvnHJUjHUcEUh2bz8zBic9effpzUbyx4yAQBgEYJz/nJ/yKaAh+/GMHgFhzg0iPlduSc9Mdz/LP0qZUAO0tyBknOOfw71dBYnB+bBLHI5zx1+vSjcV5TO7OM/jmpE2gl2XBxwQOR6HNJMVZ8YG0DjPUe/8An1pG27tuFOT17+wOD/OmsFViwGM+mOPSjlWKDC4wMr1XH/6sU0DZu+QnPPGP/wBdNbhwHcjA+6BTmXZxtyx756CoiFi/vKQ38I6f5xSsnDA8kjaQT1prb2L7V5UYBHYYqNmZSx5VsY7HHH9OaaGAJ5IY5BB9qFXOA2cjnOMUhkLL8pz6Koxj2p+0sAVwMgLgH/PFMIdMKWw5xkevHPSnKhyQVVccAepAprfLkY+dunPSlz8jAEEDgen1xRt3Bc4HfIHX/wCvTo08wvgkFsAAdqdgLkjJKj+PIx/jT4gVBDqQ+fmC/WkhwS3DZ9NwyKtIQMAg/UDIH604KEQZ+6BkMcc1IFGNwYngk4Ax1poQyuWxz1Ge5pqL505+Y7UPOeOevJqcscdQ3GMZ7/8A66TYLdWmlYAk4A6D05q94e0W+8S6gDBbSPGG5IJPf+vrX178HfhVq0/lSXNuI4I8H5j9PWvo2x0WPRgF2AoAdvy9+vNW5IJ7kblChOvB6U1LGfcxxk5BIB5FWo52iUht25jgcDB9gKc99gEGPnGRnOFNY92VMmT78Hp/nmkilU8nBBwQex/+vStP5ec4KZJ//XWXc3AViwDKBjIyfWltbzcccqQfXk9Dj8f6VotcYK4bIOPlA/z7VM9ysw2JkOozgcjOav6fYm3jWVvmPfP8/WnXF7DFlmOWPAwOP8+1ZAhuryYyhGCZOOOM4/nTL2a48sBl4HHFR3UotbJVlxlh0zjH+f6VQt4vtS+ZyqtxkAcc9Kmdo2QIg3x5+mDn/HNQxxjeY2U85GAOhB9KslFuYJAwxtB2gHr+dVrWVreUxOD5ZOcEdv8AJq+zeUPNXO3GRn0/yauRX+Y0K5C5AbH8NPukEqCeMYHUY6H/AA6Ve0y7F1C0J5ZRjOOTSXLDT/utlm7D3P8A+qq8xS2iFxctjdyqf0rG1bVWngkt4FC7skMDXMmQ2sO1MiQDGVGefX+dXwjRWKyPKN0ZBOBzj/8AV/Wqt/e3cjJqsDlWiwM8/wBPpXW2epC8sLeUMEduHOeRxWml2RvQD92D1J/X+dPEMMy7nUcZ59f8/wBKyNU8Ni6jeexIFwOdo/8Ar/j/ADrlvPlik+y3Q2XK5IIHBHt+f6U50jHMmSx5BB61C8XmIu9SARggY44xyKrPM6jZGCVPO8/5/wDrVWEEojY72ZwM8nrx+lbfgi+S4FzBeZLD5ATyf/r116Isn7sEbhliRxmpEndFCjcG5xt7Hj1qWIKx4wTxnHr3qZZhHuxgDvu5xz/+viq017gggfKMYz3Gf/1VXmul8skN1PHOc/WqErySnaWG4HGccn3zSbPMwmBvIxlufqKQKUG0ZbAwVB9/8/jU9qVtI2dz97jb7e//ANaqpkImkm/hPzYB55xiulsrqZVDSfNG43D1HP8AKvEv2i/hBD4t0WXUbOJRMgJbaB6df8+tfnvf6fceH9Rl024Upt+UgjHApLpjEqoM7cfMT+X+NLE4KAAgK3f0pYn6Bd7Efe4zzinkDOAeRyOPT1I/OhHZiGO0rwMZ68Y/xpwdRtxnkgDnJ9aSN28zcCMsO36d+akUqCclWOCRkn/OaPl+dE6nJPfHWmsVTYo57Ee9JKQxOeC2c+n4UwgK+RwBjHOe5P8AT+VM4AyMkHnIP+f8iomkGOmGxzhug+tLzvKHIZjxxnNROoQEbn54P0/z/wDqpTiBCSACAOM8k+ufypBgljuAOcYbimNl8Z4J6ntUYKoCuTgDH3cce35CnhgM8kjJ5z1/zz+VRyzb1LAEEYyMDGe/8qQT54/i6ntimJIWVsHng9hj04NNkO0Yzkkc5xwPb0NIijJIYA/e75qxGTECGdsYIx6/nxU8fZeSB6HvUzOvy8fO2Mgt1qdF246exA9v8/lTyq8BBgEYAzimZH3QevQ8Ak96HUnO0+4+nOf84oRDtQt1Y4xgcfj+FQmMjLbWBzkgnleKaY8hl28kY9z6VJ5bsxJ6Z9B60xR8pyu7Ax64/wA4pCqRqQMgEcEdPpSPGF5BOCORwP60n3SxIztHA6/57VEwTJG1cjAzjFNc55UYQHrkcex/z2pNpRyCSQORg980gzuHIVgeW4OMUcMx5+UjJ+h/+tRszkljnnqc5px+7gfMcnj8cU0hkKqANwI5PofTNKQxDZwT05I5NP27iu8nAA/w4/KkXljnqMZ4/lU0ZJmXYnzHpgfp7091yzDOCTnI54/zinxwpgYyOeCMADPT+VLnOWI4LDnB45qzFyrHaxUMe3HtTVjcYKD5Rn/P8qAYyAdxEg7Z/wA+9NiVJCE3ESE9Bxxn/P50lw4slEUBLu3ReuD/AD//AF13XgT4DeLviJcRlLWSOyk+8xU5x6+3WvuH4Z/CbQ/hLoKwXEKXd7gH5hnH+FdQfEUtrcf6JGkFu/UHsPX61t2mpQXaCKaUEgZYZwc/T35/zir8F0Ixg4Zc4zjnrjr+NTi54BBGCMjjHGfanLPGZMOhDAjkjpx19qGigkC7sLj9f0qndaNDOrYkx/F14/z/AI1nyaVLENq/MBnI/wAj0H6ist5Z45PLkXBHG4jrmqkqmPOwllxyW59aRoN+HUfMOSop4umYbUJMg9R9a3rK4axsmlkt2eRARgnuKrR35v7bzWlaKXJwCexpNN1yGyZo76MBsgByMk/X866GLVIJQu1dsfZs8f5/xqTzYHjU7Q2c4OO/r/OmXGn28/EgPJ43fX/69Y1z4clV3ltphxlhHnGcVWhDKN0qFGLYIOP502SNZGyg5J6gZqrMhgkTnaSckgdvTmpLuNHi3hMvuJ3YwBx1z9abaSJtWNjnI6gd+f609JWtJnWTHly5CHBGParEU/kMqOdsTcnJ61OCbfUEeAEp3bHX/P4Vflmis991cyiUkZAz/njp+tc3f3kuq3JJ2sgP3ByR24/Xmq0q7VG7Hzfw5z+dVbQbrhnZTzgKGPt/+qtBY1lV1ctsIPP+f5+9QaZAJI5bAdHO7kcHApdEuRBd3FmcgoeP8/55roYJpULI67XPIAzxUsEvlF0aT5sng/59z/nrfil25IAU8k8cHv8A4flVTVdIi1q3yo2XgGPMIwf89K5K4R7Lda3CZdOjHjOOePxzVJ0ZsjnajdQcjHHpTRbkZIO4MoOCf8+gqo+Vm3nOO6k/r/n0qxZbNOvIbhBuUn5uOW6nArqrW/E92ZoSyx4UcAc9Ohq7GwVizdc9x0Hr/n3qdX8xmDZAJO5R0AzVeW6yxAJz0z/n/PFVQ7O2FYZHTB49qZHBI0gJIyfvcVdEH2dclBx6+1ReUxYF9wbHQrnNIUOMvjCjjGKgkJmb92wIIzt/r/8AWqJAZZx5gIiyDlj0x9K2LGZmDRmQeVxtHp2rYjVJo2hkVWicY2sfvCvgL9q74XNoGrtqtpGSJDkKi4JGee/+fwr53+2RSWySSH98o5x6Ac/zoe8gMRRXBA4ORwfb+f50iXMIfbubgjtj/P6VNGdzKVJCMABj1qcfumCkjDn35x2pDLvIONpI4PTr0NKVYScucYznrjj19eaEyzMFyf7p9qUuGY4DbgOfyoZSgyrHbjB9Prio8gMenPQUxQBgMPlIyAO34U5jlyqEgZ49+/Xt0qKUGN1G4bupFDgqCoK/Nzkf/qqI7I2zjOOAOhyPahdxcKNuDjGfQ96ik4PAwDgjvnpTV/eoQxwVPK4piNvcEtg5PcZ/P3ppcYwTjP4kf54/OlBGMAjuBg46e34U0LtBIYnbycDrTBGGbarHI4yeKF27iuSzEYb9e9TRqNnJPJIBB7/z9Kk3KQBzgDhR0P51YWMnndlhzn16CpdzqM5YjOfcf5xVlvmcgE4HT6f55pHIjILqu1RypHb/ADihRuHB47YPPemhSRgqCcckcg80byVHBC9j365pr4cj/ZPAJ6/5zSLyMgjA4OT/AJ9aSQNsCcnB5HrQhyACQDjPBzn8f8/0poy33uTxtyRjBz3/AFoySPlXn379KhbZ5YO4FuhAPf0puAG34JPb696bsIYBWQBfm4z/AJ6/zpq5UfMQVY9/5dqUgMQkh5AwDSbNwTGepwuB19/1p6DAxjOeckdOef5UwJnAAPAzk9qGAYYbJywx7UqkBgccgdacBkjPIXIxnr+H4frTgxQNgMCwwQfoalRWmPDYkzk5OKedkriPpwAQQMduaH2QgiU9eQrZz0/LrSi4WLYFUswz2JJ96sW8N5qBU29tINwAwQeBjNdBpPw38Q6m4IV935HH0/z2roIvgP4hmVZfLdpGXAIBI5/pVr/hQXiCJd6wyF1BxhTn3/Diu5+BP7Nmoat4lXUNfi/0K2ZSySD09q+47cWOiaeltpNtFHEnyqqjaorA1OUSXRmk5ZuB3ArEuVLgEg7cchhxj+VRR25wZbZtpHJBPJ5/xq5Za/Npzok6M+COQP8AP0rorbVo5wWi2/L2HJOKuR3SMuScE8BcZx+PenMxC72Pyt0IOce9W7aTzFydoXrgnr/nmpXk/dFk+ccZGahkgt71AjrliTk9Oe31rDv9LkiQvCx8sk8NxxWOYpLtylvHiUHBGeD1Heuks9Ht9NgBZf8AST827HGfb2/z6VW1W/YQtEmDkHLDA5/LmuZkvo5nKbdsvY9Pf+tV77a0sccqk549j3/HtVix1N7J2iu5C8En3T7+/wBcfrXQW94W5ikIiIBPFaUOpJlVGc55AOB9avx3K7Tjoc9uOP5UPFBerhkGe3Hese50qSIeZDtB56dP88VSV1mJjkAVl4AYjBPsfwp0QxI0ZJKnnPcCoLmEI+1Sc5JBP/1qFfzwIJF+dTgNjj16U82jXD/ZVB84nPofoa2Zbi30G08qYq85+6AMk46ZrmTJLfOZLgk4J2qBz+X1qeKIpmTADA4xnGeahCeaxDdQAACQDj3/ADqQL0GB8vQD/E/zp0tukkQdzx1IzyeOaZYfLK0pB3rwMHGBmoJz9jvkucZyevr3/StmKT7ewliCKAOnOD/n+tKdruJNvyE8+v8AntVu1v8A7SzLk/JjgevarltcC5cA7kK/NyOn+fwpNT0uHV7c5P75RkMO3XvXFLG1pctbyKxCkDcy8nilliO4lRnd3x696gNsrSYIBydxB6464qWOHfhQuAfTjP8AnrWh4fmjGoS2NxjyxkIegx7fhWvcRSWlyImIZmyY8DHGegqGZzFII8AsehHPSmGNyhK8OM5PYU63tWkO8plv7vBFX28lE2gYY88dP8/401UCuFUfKcnjk96JoB2ALcE4HWq0jBU2bCB/dx2/zn9arRRmJiU2gk9yeDUTM7XI3HO0Z3YJ/lVqC4ZJFxnaRjpzn/Oa3lLNJEwGAOSe5GP/AK9effHPwSPGfgudUQNcxD5fcfX64r408J/sy6lcT3Bu4XxuOV5613SfsplIw7I2088de1c5rv7Nr2m54oHXaCM7cfhj8a8k8TfCzV/D0khiUmIZO0HgH+tcjJIVlaGRGhlTj5vXNTROZSREfyGO/wDXn86IptxdJcsUOAenryKk8wEhlJJzy3b049KaxDfMScgN9B/n+tNycEYyT/Djjg/rTpGZZl2YUj6HPH/1/UUbk+782CeMHPftTC+CdyHC8njPOaa6q2GJGCeM+vpTN29COSD2xULk8YUq3Ix/9amA537CcHgArkDn278/rSsVIGck4xjPCmonjCOqlgxxn5uc+36ZpqEYLltzHOSOmR26+/8AKmbRhchRkZ2D9etLtDKeG6Y3cZ/l703Y0rgqenb8OnvRuIYtjgDcTnjP1p2CVABG7kqQcn8ulSR5OA2cEevU4/8ArVIymTlmbPHJPftVqFVfGT0y3Xoakz8pGOM4GO/Hr+tWCmOCpIHygHr+FOKkjJw2Mnr78011K7eV3EYDDgHv/n8KcFUEgFsnt6YpFQZZly3YY4o3DbycBlOM+vXFQoWIyAODggcnPXNOR8NvJOfXPGMetJOD5mVOOcAg5/L8ahkQlgScg5GPWnfvPL53dcevHr6UziRgM5Qc4PTj2qAhshgckjBx3puCoYOyjjcen509SGXduGc9c/Tt+HWlAO3krg9OtIcHC5Ve+OSSfwphk+5hflxxjn8Mj608jgDB4ONpHPNIql3BZsgHnOKYVZDkKSCMjPGKmViuCowD0PH4YqQOcqCPlzyTwev8qfDG0kh83Cx5GCO/tio5rkRMII0DvjHDDoPpXWeH/hvqXiNopJYZFJIIGOT/AJJx+de9+C/2bZX8ie5iZ+5DAYA/L/69e5aF8A9LsSjPFCGj6nHHNd9pvgDw/o7ErGDLjqe5H9a6BLTTrVSyQozHsy5ouE02KM74It5G7aeM9uKLR0hhb7PbrGoYggADJz7VTlZQ6hV2EYzg4wefzrK1BFMpMa8EEjJ/z/nvWVOPLlO5SVfn5en0qN1Z8Ss22P06Z5pQFfMLAMc5Dk9DVYwNYsZYmYNwQBxj04rRttXWXiUnzQMEe/b/AD7VppfBSN75QnORz2q8t7FK6qJsLjqPSrsSLKu5CCnHGeB2/pTCyoeQTuJAGefr7dKkFxiIoxzngZ9KbZWaQTmVRFhuCR296h1S+UTCAbWPLEt269P89qwbuTKurArxlSwxx/WslLTEvysMqfz6Z4qaKBZ2IfqOjA49f8KcLaORjDLtDbuOKr2zvZt5YP7sY+Yc4HGOfyrTJ2lXRuvb15+lWbTWHgdYpCRu6Z44z9P84rYW42hZYH3eu08DmrsN0sq/vQnOcBfr/kVWvdNhu4jMu9HTnGeP8/5+mFGxUYdMyx54I4Ix6D/PSgr9qiXB/eoSVJyKopcNFcfNxjvj+VbukEtc+Z1I6k9RUGrRW+o6ml2G4iBXB+6SKiEfmyFWULH2IGPpSuix/L0LHHvg+9V44pJCX3KFI+6Of8irEEZJPmgLngHnnn9cc0XEZWMEklW+XA4Ht9epqssRhtAAAOf4cce1TTW63OniZgWKAZ2nP8/8/WoNK823jOCDE2Oevt09qv3cWwAoAcnlPf8AyarXTPaLFLCpK/xDPP8AnitmKRZ4hPAcuRgjk5/zmpbPURJOsDEK/QDHT/OKbr2mm9jE8W0tEO/euah/0kCPcR5X94c9O9RtGBOdw44yPQjr/jTSyREEPhj059v/AK9Vb4Ik1lKxKkyDO3v9cV2uu7Y47eVAHABAYc46Y/DBrOiX7RmVznPAbGff8qmUl3BYgLjjaKmQqBtypIHXOKfsCrnk7ueR3+n5U9YlKsTyFzkDjjnApRyAWJwOnoP85qmYm3hlRsdc4x/SoxuLcJtXGOOme9QyZVjIc8YUnpx36UscjpMAQRliWZuf881s2rOxIc9QMEcH0q5Im63ZQMnaR8vP6fpWPby29jL8kK7uMk+v4VdF55jElVK5PU0MYL6IJLChUdzyVrj/ABH8OtL1qDKRoZcEYx/nnrXyn8U/gSkUtwVj2y5b5k69Pbr6/lXznqvh/VPDkzx3EBSAEAHjjn/IqhBMsokPIXODg9P1qUAOoBYlicZ9KI2UKFXGf7xpd4Qkbst0A5xk00TAMcglWIJDHkf54pm9ThhgL6gnOM8/5/8Ar0whgCDgEnnIPP8AnNI53r/dDHA4xn8aj3IO55HGR0OPSolHJCqNm7knjI+nrwKRyBtILcEYKjn3pBJksTu5IIAHbH/6/wBKYSGDDJVRjDAY/wA96aibGU5J3Dryef60E4ZgcDB6EY70jM5xu3E9NoPbignIJyNzN8wJ96arER+rgjvx9akyzOpAJPf26e1TlyQCf4RgsPTn19v5VJGMrknkc5zj6DFWYsIzYDE4zwOMUsYCk4+7059en8qv+Ux5YA4yM46+1KEZn3MQGxz3zSiPO4kHP/oPFMQc5XgYyCOn4flTApK/McNjHoPanLERgYO4deeB2/Go1JUY/DOf1piRl0bLH16cNz/9elYFiwJyD61E52gBSAf89qQjHPBBPAOeaaU8vJVcgng9s98YprffYglccbQMYHQ1AmCcEDeAeT1OKcdwLclQePlx6fy9qWLexHT3GccUrZQKSS2Dxx+v4+lAAZQApRTzngdP8igIHRjjAzwCOce1LJGQchiCy5GRjtmoyzYwcHJwM5OOeKtIpYksvUYzTlxuJIDYA5A4HbmmSwOuVDN8424HIHP/ANfpXsfwq+Fja1eQyS23mKxB+YZ9e/8ASvtXwh8NtM8O20MsoRpF+6CBj/PT/Oa7WK5hC7oo441HAwKjW5k5RZcDpz3/AB/z0pxCBkbIfJz7/jimCZQwZcNkjDCnJGl86ll2hcAgdqtXB+RQgKInBOcCqDuu1ioPIPDdRWdcRsZS7sefXoBVa7hYBSnXHI7H8P8APWm/Z9yo+Wbb0UfePJ4NQMpRjnHGMnHH8vpTtoOWKk7eQduc1Bd2aS/OhCydRgZPWorbUX09glzGSjevH4+9aaSCeITQvk4zsXv0/wD11PDdvE2xGwoGT1H61eW4EjZdVB6ZUflU0Nqbm43KSygdeM+tX9Qm+z221CWYEAKDwPb+VYbozIZSMsvBzzj+lV70PNsG3HYHHbHWogo/doI1U44YjP4ippIS6qigbuu4n/PpVWW1e4hMYwPKPBXp0/8A1ULCrxbJM7sHG3n/APVVeMz2TnJ3Fm5bJqU+XcnCYVz0FFtNNpr7XAaFR8p7e/8AnmtaC7S5uEdS3rsP+H1/lWrbZkfBkZSOOO59P/rVW1fTliDXUIGcZK4z79qzf9YnnRuPlHTGc8dxVWWNEfPIZjyQBzWhokT/AGiWM8jr9RTrqNXYxx8ISccgjPp/n3psjbLby+Wk5G7oPpgd6i8pUhxIRuzjj3/yKYpwnAXJGTkYHP8An9KcikkDcQwwcjOef6U+5hEsJHBCkA4P8zVRSqwdQSOMt97/AD2q8rFtLeM4OeMkcn1zUGi7pbb7O6/MOT3xz7/jV/yl8pkBOVOBk+n+fWqUyvCrR7HJ7k9vwqHT2kS4McZBh/vZ9/8APatT5Y5xIp+cH5Tn+frWzC4uYlJUDjDDoPSuX1eA6beifAWKQ8nHXFVvs4LBiuSxyD69Ox6VHJD8mSjsAD3xkY/+vUNwsMsYDSMXjGVyc7ePWtrTdRS60SS1mbfcAEKAe39adbxH5dwCED5h0yKszyjG0KSe5PT/AOv0pY1IG4oQM4xnp/8Aqq3wAMkH05x9KRkAZhjjsQPxFRGMZ3ZYsDuIAwKiUsoYlGI6jtn3z1//AF1G0rqV2xA46Ekn8PbrUHnAAb1KAj8hSO8ZKHGGPHHGa04W2LG7HJzwcdRWkvG0nGAOCMdDjn6YrmdUVrS7bcxw3PqKhhvFQb3OV/hGM8/5/lU8UzPGGBBHucZPery6iiM4CKT6nvVPVLew1i3dLiNMuSA23j1r5w+LPwpiBmuETdCQeQo4zXx/4q0SXQ9QkaNMwE4bYoIT0zWeZElVpY2JTOCe34fShWUoPmBX1yOufp+FJLhX5LAgjJ7D8KiZ9vIJ4GeDjJ56/nUgUMD8oHQcryeh5qEkZGH7Y5x+dByI/lYHI78En0pu47VHBI6N0/z9KhYYJdTtPJOT/WjIKDn8iCPzpilvlZeS3HH8Xp/OlYFSxySvXt7dfakC7A+3IzyBu680wMxBQJhgefUH2pp4PXkjGOPalG45GCPoB9O9IRsZXD5P4bj71JEAzbQcFj0P86enLLhTknv/AA9e35danA5ZEPLcHn0x2/GrUI2lDt4I65HOKeUZlOA20e/qOtaAABbBUqzEH2olcuSSw4yccUMmE2fw+q0jKF4zwOeexFK/LKvAGPwzSBWfaVcjbjrxUeCWBPHRcg01+QucKc/3RzxnFR7A3zHB44+X/PvSAF2IJ+73PXGPfrQD5eQuScYLHvjPr71DI4JPAU88Yxx/QcVC6mQYwuR8oPrzUcaguEBOMnI7+v8AT+VSsMnGAF9ev0/xpAFVc4yRnpwfb/OaVXlkJ6fgRkd/8/SnFAEIBy2ORt6f5/rTYvmYFwuem4n/AD+lKPuOcAKw6YyMGpHhA5OCAM85/wA5qRRt2uRhST0H3s9P5U64YIFRcEsflzwa7H4f+DJtY1CNp4y3YZ4xn+nFfb/gHwunh3SoZFiVflzgcdq7f+0suG3nGP4SSDUwvoZohznH+e/eia+WNcA4Geucfgeab9r2qzZww44AqSG7jlUKpHmE8beSDW/ZQmGNcnczc54JPaorlgCygHvnIxk/5/lVAxZlLEbQOozjtVedh5gZuChHf36065QrHGyKM5K4Pf1NQPuj5GHCjn/HmodjGQFtrRjjGcZzzStCxclRgdM9emKi2KZCASAemeR+g5qGeBZ4mDgFRzgeowenX8azopJrGQPljGQflDfyPXpV5LlGPmKx3gj5enP0pbm+AQlPlIIyAMEnj/61dtYxLDYpIF2kgs319Of/AK9UruRY0O7DOxIPTP8AnNVXRFtHC7Q7evXvx+oqrcqw8v5s55J5z/nihNyqmQODx0/lUincNsW4J3J5Ix24qKfKM2zOR2PT8jUUASZmA5zkk/5796JYzOHdeVAx6Z/zzVX7MWBZMuVP3QT1/Gje12iwTJjaMdCR/wDq5qKWF4pN0fBToAeAe1bVtO1xBHLzuRucnIPv9K3reaO7twAeSMEYwenYVg6lCtjeLtBaFucL68VQaeJ5MKPLVjhVOcfSr+i362U0qzLklThlOeM0Myt5pwcO2eeMjnj6UjyNIUU5ATqPQdOtNc7wUwwJXB5wDz/n8qbLP5LRqMDGNmTwafJuSJJD0PUYx+FAH7vzFHz8jn/Gqc0DRQNuPzdsHnGa0YGD2pC49F9P8BVKyyl7OikAkHr34q5CwhuTAxB35O7AHb+lOlLFm2FduAp/Tk/nVQeYkwEWFb3GOPrV7gyp1IAHP9T+NWtPkYPJGck54z+VS6zaC6sQrfMycjBxnH+cVzltZ3c6keUVEeQuc/iatxaBdSkGQssZO7Oefz/L61aj8MJvImPyHsPc/Tr0/OnR+G7a3v1uoNwcHjPQ9qvyWod1kDEk4wCOKrzW0hX5VBP8/wAqQFrcjem7nB9B6Cp1dbxlCNtA+8vUg1ZS1iRiGxyOQf8AP+eKeY0RsY5P608QocEoCDzz+f0o2qyngHsAOnSoZbK3lBLKN3txjtVG50SM/wCrYlscFu/PagwSWgBmJdeh5zj0/wA+1aEDh4FfDDI5Geh/rWJ4sT5IJc4AI5Bx3rAFwpUMhyxPrwD/AJ9PSpGvxJEVQMWAzg9xUJumlQKxwemV6f8A1qnSRplRZWYKrduDUOrWQ1mM2rEGIrgbutfPPxI+D73CSNHEfJOQetfKfifw3P4RvZldG+zZJxycH/Pb/CsZXDKG46HjOcdu1PdirAg5Ru56DpxRIBy43YI59fT/AA60JuLBVLEdyRznJoDYZsjJB57ZprlcHAzjjHUc1ASc8cHIOOvH4U3A/iVQO2DyP84prKm7JXJVupPGf8/ypFjRSA2FGR6/5/yaWRi3BAyBlsc/XpSAIp6bSOoI/wA9xSNs2qCRn68jt+VAUYbkbTjnpz/n3o8kcbRvbHr9M00lW5U8HqQepxmnH5Rt3E7Rgk5GPx/z1p8S/MSVBIG3Bx6+3FSxZkUlckDjPr/nBq/CCdo+U7RkbQTg1KM/KDsIB/Hj8a0MbQS2dwGOBn6UmNp28gYyWJBzxS7cSsOpJ6Y6fj/9bvTQyk5Bz9ev1pBENir1Gckdcj6/lTSMjAY7RxnHU0hQOhy+04BHOM1H91U2OCOehAwPX/69NcDYACTk4wM9Pw/+tURBCBQQT14HGP8AP9ajKskhGMDJPy45pJR82Tggcken/wBao/LK5crjByMHkUwqShy4LE9SM8k1Jy0gOAcHHXnP196GB5K8H34xUij5SdvAG7GPxJpFiIPKgHnj/wCt3oC7WByApUkHPOfyp4TO0BiEIIwOCabHKsjkBepx+P8AKp4ysa7TtIAIPy4wPf8A/VWn4U0KTX9SjDRHap5BHf8ACvtX4R/DdLC0imeHbnkZx/kV67iNlW3AwgHBXj35qhd2UUQIDNw2QO571myRmNWCv8mSRycEU37TKmVYk98d+/Iq1De7F+6Bx13ZP8v0rT8Pol1e5Ykg44PHA/pXZ3DeXEGB2t2Ge/esq8YK8eQNrdOOh9KiYHccE5Ixknp1/wDr1EIyYWbIwGxk/r+nanK8bJktnvzkGqzFEckncoB4fr16047kO2ROG7Dpn+tMZRbsFXdgn6/5/wDr0xnRQSMqQPukZx14/SkWOLq2/wBwOME4/wDrVTuLUSggqCBweBxWZIkmnzhmB8tuD8vPPHH61bgRbzU440J8skFlNd9dfu7dFGRtwD2A/WsqaLzBGqEli3fGP881DqDgSxrsXgduenX8abcAEpgjLepz16cf560K/lbzkDg49hn3qS3ELRhcFs8gE9/U/n60u7zInjCEYGN+Tg+nNUxE8QDgbo26noP88U5x5R2oTtcZck8A+/4VU1ZLm1EdxZKHU/eG0E+n9P1qTL3lus5ULcdSo6475pkmHCD7seSORzz/AJNLZwyuxBX9yo4P/wBbuKsukqszo+1MkZHJ61i3urpaht3ztg5Yg9P1/wAmsk3k8jrIrbVXqB1Hf86sf2lM5XCk9sjjAx6VftNeWNMv8qjhiO/+RWpbaray/e/1T4Gc8D8a0HgjeANbSBvXnnpVKRGO7cBu4+XHX2xUojKIXRiFXr9fw+tV2JP7wMqqDkZ9fSmXURayODtLYOTz7CptLy0TKw+6SwC1ChC3wCZBJJG0+nr+FaLlI7uOPA3MM5xnIPXp/npT5AWBXPzDgEcZ/wA/41VvNwgDKArqe/fpUkLzX0QFrHyM8k8n1/z71ft7QlxK2TN3A6Zz/j/KrCRxvM0k0p3cEqOn+f8A69WmvIY2Ybhk+w5/GqUuqW0LneeOqkHiqc/iaBGbAyAOGAyOw5rPn8TMyOYkyTwcjp/Wq4125fzGkAVeuSRnNKnitYgWwWUcf5+lC+MrWd2DDDcdOP8APfpTZ9fsZD/obYuGOdvvz+FaGn+Iri6jC3CESHI3bcZI6cVcbUXmGADx+G48U0XcW7CSvvOeDx/nvUiyORlZcls8KT6e/wCNWUmlKgxbjxgqxBA64547VYR5uGkAVR1OScj/AD/WpFk84Btm5l9elROiRsZFcrgdB0xWfrCS31g8O0CXnYB29/btXGRxmBzBKCTjO0jj6j3p8ducbiCe3Izxn/69TRRqDuIG9jkYAqWQlolC8Y7joPwFNLtuTn5iR3HJ/rW9FZ22pWb29zGGd+465xgf5718y/Gn4WK8M7smQM7Mc8n/AD+lfGd1p8ujajJZzoeScDtimvKyk5JwRxjt60hdg28Dg5HPOPamFiQdoCkjqeec9B+FI2TwDzjGAeh9f196azja2NpycnJ6fjSOCqrtUepz26/1qPc24l8E9wRwajfazEELyD2xk9v/ANVOJIfLH5tuRg0KqthcY2jqPTik2sCAGAQ9Rn+n4Uo28cLxz096jcsFChjg8AcEj/P0oUhQFPQ/qetOBDcgEnr06f54p5VSq7SwGPvdTxSQr5YPJxgjqeOnQ1bQEg5DdcDH+HTtU1vIT8+ASeSxP6VNGQ54G1VODxz9a1QvBBUc9yKQguSuecEnj8cCnuC6noRx0/xprfIQCSGztHrn2pGjZXAwcAkED0z/APXpOU+RQMk4GfWo2DHJyeOpAHGO/wBKVlDMACO/QfT3+tV1TLhOcZ544wKjkXAwfm77j2/z0pfLKDc2fmBO44/LimyLtBAOVbqcdKruSAcN0/Q+3FOZWPOMhjyAc9uuRQFVR8zAN3546ZpTgrnnA9Bn9P6UvzHAPAzg4OMUsS7EByvbGCMZ4xSuxZSB065PA+nNNA27hGT1JHNI5ZV3DGVznPalkLSBUC5JbBwMkV9KfArwOt+9ncpH1K5Zl6cZx9etfYsdkthp8VuuAUXGcdaoyxhJGJ3MwOckdT/+qocl1LPHgdeRz/n1qm0TMGYDABG7B68Y/CqctuSWypxgE5P8zStASgAx8p6Ht+VbHheNo5ll27VJyCTn9Pzrb1i6kXaC3XAKjtim3Ew+zwkbgQBgDkd+lLbyPcEwRoACvD+tXIdMdgqSOUU8/Lx+H8qlj0eCFQpGfQjj/PSrP2OFW4QEDkgc/wCe9DiGOIu8WFUdBzj1/wA/So1WzuI1ZPLZF565x9Pah7G2lBbYobORg9Oc1BLosU6/LyDg7vXvWbeaU6K2D0HUVk3VnI8JSYEoOAe4POB15rl9FmubLxxbwSqBEyjnJANevXq7ELEjGccmse2Ym4O7Pc478elRTkSah2Y+g7/5x+lMlfa5BOUzx3Heq0hZRgD7xCjFQwTNDJtbGc4x/jj2FTRzESBZFxhsnPPGatNJFKCofaEz+n8qhliEgcRhgP7x6mljGE2KwI6nPFVXDW8rt91X7DgH61YsrNgXkl2pkZ2seo47Ut1qEFsGCjaqjcqkcEen+f8AGsG5vZr0OyKUyp4xjrWYLUMjmTPOOh9ePWmvbNhAMjp6HnP69Kl8l9hwmFz0Ue3vTn01LrLJIA6nIUe3PX+tNhDLmKRdqqME/TPX860oNQn08LyTCeMk5H6+1dHZz22pQbiFV1HOOg7f1qKS3mgJJ3NEpySKgl2yA7eowME5IHt7U9hiAN26Y3f59KbYt5byfxF+MgZ/EVWmRkvByMH14wPUf59K0GPlOjZy2A2STnpxUk4XaGZm3r2B6ntn9actk1226ZvKjHYtj2rSxFbDyUXys9WAxn/PNV5bwoSpwBkHcw4I+vcd6zLzWY1ZolYMMH5gePxrEuNTcSGRTvHZO4z7VQlaaQF2UlWGcHnaOM/y/WqxkeOPG1SQ3UAdB9f880YYJtRiMnORzn2oVZHOHdtwPb+dAstkg3bmU9u3/wCvpQIIGYHYu7PGR19/8+tXrKOGLcEt/Mcd/Q1aju/OZcDL5xn1x/n9K6BLMNGk6PuXGCvr9f51DPqUOnySedahWbHJPrxVMazKZCUjyo5VhzilGsXUe1lYjJz1wD/nipk1eeTdvLNjpweKdFqsiMoTPGRz6f5FWE1dlId0G8ccf09q0rbWoZOJUVW5GBxj8PwNMv8ARYL1fOjX95jLH2rmlTyJ9rs3XB5A7fT3qRmCMqvkj3PB749KikGIy65+Y84PAPfn/PWmwbvMVgCcfoc9v8a17dPm3liGGcAjlf8AJ/lUfjHRY9d0Eh8F4x6cYGfSvzu+N/hgaVqcl0gaMJnnb79/14ry/wC0iaGN4RzzuGePel4CqDgKx6Z5/wA8UwyMsfAOewHb1FAUlN4wQfz9eahI+YscbvUc7v6/5NLt+TnnIBIxj6U0koMkc5HQjBGab90KQAWzjj64/E01XYKWB7547c9/0pqsGO/aSORjuefpQwKkKAdvPA7cdOKkB3JnDAr05+h/z/8AXpobj5Q3OM8A5/ycdaaSJGAY/KSOcD86N3lgk52jtnP+e1TRnKsAOMc7qRVA4OCpXHzD14/nUqHahVwFPoAOPxqxCeuMhScgL35PHvUkYViVOQzdj61vOrK2054zx70rL8o3NtYfMR3/AM//AF6Y0WfvcBTksx60rLt6r24NR8MGwNi9weSO1O2hju65OPy9z+FNcYwwA5ORuHT/ADmmKu0ZGdv5Y5//AFVGyAE5PGT9DxzTGXC4G05BHYD/ADzUQ5PLElSM5HbH+FI2DjauRzwRxmoGjXJ25AHYdsUbxkg7cdBx/OnMclWD57jA9xSsrrEMMEU8DA6f40qhSMgHBGDn+H296HZnQckKBnJFIjKAThSMkjI4+v8An1pRgbgEOB0yenT/AD+dO8t3YEsTkceufT/PrVjSo/tWrQWwAKFsDAzyP8/zr77+Begf2XpUcoQFVAwAvP8AX/Oa9auTG8m8vknrx1NZtzGxfC5B+vX86rqCYyCzHfzzxgVDNjBbIJyR1zg+3+e1LJAj/d+YdM+n5Hp0qCaFo48HB7+v/wCuui8N2qtBkqdx4B9/rVm7smk/17dD8rBfy/z71V2faJkiZjHHHncCSAcD0/z0rYjW2tX2xlSe+cflTXusEs3zIMAEAYx7ZqjLeylziT90eoDfypY72SZjtO3jHX8P8Kkur1lRY5MNG3GV7/55qraosUbrA+zJyVYdD/nP6daAkqKjPKrR55I4OfT+v4Un9q3NsRu5QdRmpIdYSckyALwM4wCM1NMYpQOAYRg4A6f41g6noySajFfxEKyHHB9/b8q6+4/e2YbILFVOccH1/wA+9Z8A8ppJXyCw25J+nHtVZov3ryFucnbg/wAvXrTJlVnJBz0AIHT/ADmq87Hc5BygGMk9cd/eq/S7QvnAGfu5x/n+n4VNOX8wYwckdCAKLiEFSWC5J6EZ+mR1pFMtuw+fETHlh9T/AJ/zmn7l3eYFyScEH8fx/wD1CrEcZum3Nt2oO/t04/Korq+BAVmIZMgY4Gf/ANf86wMGaUFmJO7Ax6VN5bIwCgMy8jjlun+NVZoQXHXA59D6Y/SkEbJGvUKRgZP+fepoAJEcHHzZHIx1GKgjgKyEq2cknrjP+f8APFW3tDIvbeOwJzVWMkDy2UMAMYz19+tAnms7gzRf8e4OCuevvXYWGoR6nEZIyoCLhiT/AJ71VvLbyx9ojB29wAeOB+XuKhR45IiHYhV4IHB/z+VFq5eXDAgDk4H+NRXhK3Cv/rARnBPTt/8AXq0q8jBBRjwMf59elWLW2F/MrkkrHyCR1H07j/Cpr3UI7UbWXOBnA65x0rLvNUctmUBtx6DgAdu1ZE9zdXS4JKg8YY8+n+R/hTYrA48tmC9T83bPXk01/LVmiRd75wWHTpnrUEkVzuURkgdxxn605LUwk8rnHQ+v1H1PNLJbsxOCeOgziojbOMBHHTjnH6f56Ui2kqoDIcgdPmx2/wA/lSJHG+VRfunHTHt/Wp3n+wKNud7Z9+v+f1qrH5szsyAq/c46j/P+e1dNo1+sUDqDkD5dxHXkd+//AOqti5tItRtBuVS/O3jjof1rnvsc0E7Q8YA5K8DHNSiEh8bceo4x/ninpbiRgCSM8cjgDvzU+I4QuQoI64HH1/8ArVRluobeb5gC/PTn8B+VNk1G3kC+RE5cEEsO/H0pyando4WKNgDjdxV6bT5riNZzjzCM9feqR/duwb5XbgEA/gaZMrIpw3JGeewzn+tPiBEaqrHAPVj2/wD1VbgzuBJIU9DnPYfl2/OtywTzIpFlXKsB8uepNfIX7SXhoGOeQW5If2PP418eW6NbMydoyeB056f5PvT0Zmfew2x+oHT/AD/9akeNiruwYLjGPT68fSmQLJLtZs7eMfKcYxRu24AJCE9Ccf570wn5wGPzc5IPOev9aRyRkEjqBhcgmlJB+SMhQTjJ7j+lMYgBgFGN33gePz/z1pNgkBVgTx/9ftQcgkgEqTzj+H3/AFpxACZ5x3wAP6+1NfK/dAK5646HHrSFCpPOGHIwcHPWlOQCDkgDIyOfrQFIBORluPwqX7yjCkMOd39QPzqXhck8k9VxnB9qsRurSMSG3EEAKvHNSKMBn2nzFJHBz7VuoMgJuz7HJ9KeM58wbxjuePrTQCny9QXH0ofDKu4NlhjOOM1EYyrLlVOR2PvRHGobGGbOSSD/AJxTWAJOchjxgZ6f5/z6DFU5VChIyTjp9PToOlROpPJABGTyfb9P/r0whRuAJ4AGAckVH1QnkFvQ9OMVGpDyAYBHcY59h/n/AApT94jcDuwOBzUTgr0BGeeuf88Uxtu7cXxnkE8n/PP6GlAKHpnPU5xilVggLEknptIzz/kU7IIUkg+/HP1p5ULjLfhjj6fzpyqCBgbieDjODTFaRC5X5lIzjI+Y/Wuq+HOltfa/BLuJUSDJ49OmcV+iPgOI2mg24AIYIMZHtjt/nit2a4QpgblOcbT71BMisrAHIxgkVTVGWUqR759fc0yYOwwQO3fJz9fpUAzGxPRc0ko3BlOC44OB1rsdCQLY7NwwpySDnjFV9Tu3iO3eQGPJ6ZPp7f8A1q53WjMYw0BwwGSRx0xxiuflvdQIOSxRcc9R9KsW/iK6jTZKCp2nJB4PtnP+cVJ/bSM58oneecdRmtEXizx4L7ZO/PX/AD1p63t0kLbxuUDk4JBqPz0BLSswx1Gf85p0lwIcPA5YA46kipjqSKoabJkAOFzx9OnTmmSQm8AkThl5GCB26Gm291JYt5kv3D/CQeD2q612lxCMlt69s4Hr/np0ro9Ouhf2zIpwQNpyP8+1UZJDZtskwMsR93AqtKFecMrEo3PPJp7grtC4AB+mRn2/z9Khl2lSWGOgwv8An6flVFv3jBwFDdgOO+e3tVjcuF3MAR644/xPtTJwq/O5JU87fT/PNJGoI2yEY688n04qSORn2gHK9M9+Py/+vRcXxhjAjGTjnHBx/hWO4Mn73IV+55/L61bihDrubC7uwPA7UsqxpueViQBjaB1H+f5VQm5YIOoI/KnyFVVBgkHgheh/z/hTYYmQkrz83GB1NRgNFI20HLEgZHBq9ZO0hIYfLyD/AJP1pt/bEyCOIKSOOMD/APVUJCRPh/mj4zkcj601BLYyedDKyxHlgpxj+nrXTxXAuLRZBty4IOR0PbiqX2c2c7ANtDDn1Hf+tEex3Ygbc4AGO+Kp3ErGfGAM57YOe/FX3Jd7e2jDNu5J59/51cvp1soEihwXI+XDccVh394Y4wsQaa6OMqwyPeore0lQFmwJQuST1HH4f5xTosNIQu7coz8w9f8A9XtTp4rmUOkybB0yBx9aj8ny8BY857sMHJ704W4RMIc55OQcE+//ANepfJQDDbcL6n0/+vVW628hSdxHyjP9KRIxsZihJ7jPTj3py2zBiS5Ug8AnHPYD8qTAgdy6fvRheO+P8ioJbcXIZ5GG4nrnAoit1SIlcqFOCc8f5/wq5aorwmIgAk/eHf0rd08tADFub5c4OOeM1Ld2+zbtyTkEsOcD/OKg8yKxWNgOcEkfz5/r/wDWrMa/BicwcyD+fT0/WqsNpfXOZbhdgbncKdPpMcJJLc8nAOadbyx2qk4GTgDAOBnrVtLhJcAQZYjOAOfp09quDVZFtgxBUdSNv+ferB02O9shdLhZACePpnGazYrS6uELKdxyAMrjj/JqKOwnhJ3qcnP+f8+lSIGin+ZWCkf3eD+NbGnuFkVskKeBn6GvJP2hNJ+0aVJIwULt3buMf54r87LtPI1a9DFQu4g444qu8jTZTH7oH7wHAH+TRGFgRtxyp49c/h9KaQrszRjKtk4HAHvSpHtyXODnkBfb0/z2qLKk5cc46+npmmynaAcHnJzxnpRIcIg52n88+/5U0scbyCwPXP07+3FJwTxwD+I4pcqw4YKoJ5Y8HmhRkbi2VGSMHr+FNdSAGAPPB4xz/jSOF8tyFyWHTof/ANdLuZkOAQfu8+n50IDjJ6noScY/Kgn5gCBvPTtgjnIz9KnRgFLD7pOSNvJ/znp7c1KrCJ8lvfPPPapwdvyhlZjwfQiulIw3K7VPTpz9KXqGx1AGAPc00sMZJ2qRz6frSEHjqFUnnbTSxkK4wo3E9Ov+cU2NdgYrGM43D1Hv7Coz8h5ICj0XJ/8Ardaj4JAxjZ824/Xkf59abJyACrEkDr6f5FMdS68gc/xAciq5IDADDEcZPfpUluOhYsAvGP5UeSwzjjGe3FQTKVAKuOTwQOvf86RWMcZ5GGPbv74+lOQBvu9RkAHtn3/KmjLDZnBXOW54qchNo3Hbg8nPPr/n601g54LnII47qOKQTpEAZG2KeMnvx/jRHLJc/u7SFpCPulV6mvUfgv4c1U69EZLWRIt4JIXHI7Z/KvveziMOj2wTk4HJ65A/z1rNnS9eQssLOpOMgf0/z3q7Gt4pO+Ppxkmpf3jvkxkbie2cUk5ZFKqQFxnjgn/H/wDXUEzr94tyeSSeKrybJlUkjJwc9B/n+ddLp8udPiCSDceGzjP+c03V7YQIA5VlOfmyPxH8vzrH81vMAVflBIJPOP1qnc2gMjMpLNu4Qjt+f+FVZrRCdu3Jx0ABx/nNVUVY2CvCEduN3pQtg6PtVx5jc4J6df161LHNcxuFlYsrDv1Pf8elWG2TKfmyc4YDkDjrx0pdptGLKu6N/l257/8A1h/WpIEi2NNISV7oT3/+vT7ZPNb/AFgjjGV45Pvmt1rK1EYJJcHIDZHyj+nTrV5bPTBC0qOnrgN1H0/GpPsioRJbyFMkDr0/z6VFNb/bPllIGCfmP8Q/wpkisroFYEdNxHXGKhcsJdoJK/MTn0/ziorxsIoVgVGAcdSfXnvVCYCNcnnJ+Yc8f5xRHcoQAQMk4IHX/wDXU8o3LtGdnU557fr/APWqKVfOKwD5ucjA7dDVu7Oy1SMHBXndnH61mlDIxdmBjY4IPOP8+v8A9ap7a1ViBx8p9OnqOKlCqrMQC4XOAOp47VRM5ZjtZW9iOAcfWoxsjcuw6jdye3WkuoyTGQMqQDnHqev6UqxtvYYyf7pGCDUF1CrNjcRt4zgA/jTF3RkKjHKsSee5J/xraLI0KOOW6YAzg/SqcsKQuqggdsEduh+lIkP7xyzAxk4VAeTjn8ucVYtLn7BJlzlGwdv1rQK7j8xBOM4ByAaqpuJLYXdFyRu4qkz/ANoXBJyhzznvWvppEl6p/iQEEH06Z/nVW9ZnvZBkliQAAelW7Kyis4ZJ7lVWRBvyT9eea5C/8Ty3l9I1q/7oNgHPX/PFV0vXvpmcuY9vIzx35Na1przlzDdAMpPD4+net7MU9qZEABYAkADAqvEvlBupznBI6/41Bc7QnlhUBc8ndz6f1qOOFPM3FVGR1wOvfnNToApACgjGcnjPahIDu8zOVzgYGT+J/KmOplcnaQDjJPzfSopyjbUjVRg/OV59O3+elSTxgrHGi7QpwSBiljRhIMuRgHcAOvFWoBiX7xHPBOeeegret5lnlkin+Y4wAB/L0/8ArVnTaD/pjK9xiNsE5NKsENuWjSNWIOBjoB7VHczykYT5A3GQMHn/AOtWdNas7F3IxjOMHGe38qjeUKGKqu1Rxjj9KVJPKbc68e+Se2M/571KX86DaeNwyN1bOjzlEMEjjaxIwfc8VO+6yn3Ahrc8nHPBqUXSzODsHb5cZ/z2qR4rdivygn1H9faoXtoyVaLdkdR0H/6+tYHjfwYPGOlva+dglCFwMEHnnnrXwn8UP2ZvEvha7m1C2hM0LFm+XnjPXOa8Mu/tNlcGz1FHgaMlclcfr+FNeFyoZRmFgMMTkEfn/n8aCMRfKxIyD6dTTMjlmzgdGzzSgAOFA4zngd/ekZAxA3Yz6ngjGO9NeQZKjk5yM9qZv2oy5B5yO/PHGe1IEabCkg47E47UAujKDwfcE/5/GkdmPG0BSOAMHH0o+YDLDBIHUk81I56gDJJHUdzUZGVJ2hVJGBj0HtSxsQPlXBxkHp/npS8FhyV+bAyOO/XP4VOhDopVDjBBwen1/KnhAcZzn0A68f8A6qsRApIV5LdBgdD3rpmB43Ng4wM8Cm7QQQRlD1wT19c9qA4TcxHyr04+UU0pjA6sp6r2pvmEK5zkHHP+fxphJweDgdMDqfc011UDdngjqe1LkbgTkhRnB/n9KiwrEbyTgcAHv/ntUIXcrKRz/Cc5/n/nighgi8HLndwRwfrTEXqBlecYGOuP/r09vmY9OOrDPTNRsDuUOOe5HBx7D/8AVUYRCzc5boQAOacmRIclVGMkH1z6jr/9cVKjKCwGSOqnOBn+tIrRtlTlcfNyc5/+tTrXTb7Vp0gsY3LZIBPQn1r1zwP+z1q3ibyxdxzKsjDlgcA9Tz9M19M+BP2ZNI0GOJr1I34yw/WvW7PwV4e0vCW9rGsgPVVHp/n860XtrcKFC4Rc/LjgVMCkQUAKBnnHPtx/n9KexRnKtHkOvHfn6/j+lRi1hdhuQEZ2jHTP/wBf+tMawQYKg7GY8Hvx16VRubK2mjKleQAM85rGutDuQjPCwCjPfr1rb0OENaBmLbxycdM/T15qvqMcjyeVkk4xx94e1Z/lSQgHK7RgYDDmnyJnMyYLdTlunJzn8v1qo1uwUuoYuOhPIzTZo1JVHADc4B4PFVGtGUlcYYsOvAI/z/n0QEk5mVRnheckc/qaQ2u7e0IwSc5BOe3c00XMiNtkG1l9xwfp9atS2E12iuQYkX5iSMEj1qxd+R9mSDjzM8t7CudlF/ZOpMoe3PQA9D0qZJZXIKyt8o+Ybuh9aemp31vuAYqgXGSetXovEbIA8pJj9x1PfHr1rTttcEgEhOIsY2sMcf5x1/8ArVs2t1aagqhGVGbAKk4ziqGrWstqVJG4Ek4HGB7/AJ1n6gF8kiM5B6nPX0B/z3qlAEjmAYhg3TjOK0nuVjRxLwB14+ver2j2zTxm4ycJkBm4wf8ACo7tgJirspGe3X2//VTUt9kaqcAY6AZH/wBapIohHA2FDP8A7OM1CSBGRHht/ORk4P8An8aqbUQMZD82eR3z2J9TiqajfiQMSykfd5JqxOqsAoXDrzk8U12O4Y4Y8gn3pxjUsrBf3x4ODiq5i+dQuAD0APbP/wBf1q1bPtyCdoJ9P85/PtV2PZKfnAH15qsyb3AAJYcj/Cp5LdpREf8Alopyqjt3/pU1rIBNskwSpHzBuh9P6027T7POSxLZ6HOP8/8A66yp2WO63OTuJ4CngVoWc8cGoIWAUMpxgd8c8/hV+GJRfSXLkKDz04wOc1zPizWZruf7JA48zABIY9B39+tYlpp/2fbGF6/e/wAcetT29t5k7hgSiZHAz+nbr+pqxLAkwCMSCoyccH/OaZp+pTWV15UzYhLEevr2/P8ASuuKebEsy4MXTDcDp1qnsOWclkXsAemCP6VKsYLDaDkDGOO3antFg4Vjk449KJG2Q4TI4+bpx/n+tMbCBVCDBznPJJH9abBAwcyEHbjGGbrTBCzzbg2UOcDI9T/9apHzuyhJByenSpouWVVxwR16D/P9av2bbXVCuSOh61fvITIysGwp4xnOaqyq2CGIPPGQM+341FIC0pXgEY5wAD2/z9aqyRM7+WBwgzjpjB649Kr3MSQEbgsnIIHXB+ncVBOjEqj4IB6enemSKzBY4z+8+8M8f5/+tWkkQ2xMSdxGGAroYsS26Ar8o4xg1gSXL21y0LqdpbjK4yP881Olwzg9CM8AMQB/n/GrAnkjXexBGdpPU556f57VYS4KsrRjr2Pf3P51YaSG7jeG8jRlJ+64yCK8G+MH7NWi+MbK5vtMgWK627/KXvj0/wD1V8GeLvBOs+AbueC8tnFmpI+YH25zWLb7biETRyLtxwpHP1P86riUzP5gX92uc55ye/4f4UsrqFbjKnHbt9KV4mkCshI2gZA7/kPpUTjdkjORwRyD0zUfmYGSrdOmKcUIBIwCxyMk9f8APOaQHAG4ZweCexpxfGXBORyR6fj/AJ60HeFUB0PA6DJH5ikfIILEMTwB1HqcZo24bBXBI6kdPz/zxTgDIf8AbIzvYYP8/f8ASnogwmAMjjIzj+dEcm4AsigA4AHPb0/CrkWAME4K88jv/nmlWXyfkG5nIxhhmunLDj7x9QaQFQ2GI2gZIBx/npRsIYk8c7uTjHPb8xSSgsVXaME4HOB1puzcR3YnOCaa6gNu3ZIGMKT/AJ9aaMHDZ2kYxxzUWDsUZPuMcf596RgpUFTtzgsfc01cszDGQBjJP6UjqHGTkuuMAdgP8/54qLuQMZ6gdPx/z/8ArVFw5J3jjblR+J/z70xlR9q8ENwFJPTP5ZpyscoFGOSM9N361G2d678kngEjHX2oLKjE468E+vTr+ddD4a8GXPiy8hhjjkKEjp0OSf8A9VfaXwq+A1jplhDcX8KqoXOcAH6fTrXultHa6VBDbWEKqI1wMLjNS+fJMx3uyspyCBwP8ikykaM2758ZAIwBSvKXcPt4x0PTNROuSxO0Hbg+9Rsc5yQABnJGMf5zTHuWRcRoSQNylhx+vvRDd/IoPQ9+TjPU8/Whm3/dYZA646nuagu7oLD5bEbmwMMefwzWpp0eywXIwevPQVmTs0u5zxhjw2Tn/PFV3XdHhipPBweef8/1qvGpiK/fMfRueKkTJyMkBuwHSmy2u7dKMs46DPHQ1ACZWdHHzAZIz3wOp+lV57UIxUAADgHpniq+1rRkZsbRzyM/lWlp+mRXkn2ucbYye+cHp2/z1q/q8qvJGirtixgcDJ69a5iWNVmKOfnYnHr37j8KgUNaM0cwLQsNu7B+bp3/AM5oaFrYeWGyM8EU5Yo3Ta5XdjLAgZPFILWEEAAEduM/p+NMZZFfgFQDtx2/+tT/ACpUJkEmJcZGDXU6ZryXkX2a6CtKxwSe+ff61V1DTjp9yUjOTIep+6Dnr+ePyqlNAy5MmABg8nAHNRSMZDCu7aTgEkfTnn8a7FUNnaROhbbjkY7njpWVHCr75pDnGWB9s/SnDICuTwT0IxmpD8qOgI2gcnHPPQ8/55rPlbeWO4D3GeP8/wCNVsl22uR0pgCouF9gCOf0NE2WRMEOQPmOMZP0pkIzuPcDg46084cMVQrx0Iz36U3bsK/cxz90cZ6/j3/KnNuQIwCkHIODjH41qbQHjYkAjqAe3tVYgRsTjIAzjpmrVrGs/DEFlH3Sef8APNEOY5PLZTkYBJ+8fbn6UmqsheP5hvBzjnPp/OsS7fF4skgXkBURTgg/5/nWrptk8waa4BGehJHT1qvq140KNFGV543ntWFb2OxXmVgZMht5HTn3+lWI/nXLZGCc5FNtF8sTu4HzccDr+FSIuI2cAE9On68VVmsluEEyrhuRkDJz/wDX/r9avaJqEkcrQy5MIOdxyQP1rekh8wAwqTGRk+3P/wCumFtpCAAhf4Rx706GPzA28k4GAF64zn/GgJtAbALDtnioIS1wWf5fmOOhxViUsmBgEtg9McY7/jSRxnEhOOOQMYJ/rioYVfy2y2W9M80qbguFIwWPJzleeau2U+GA9e3oP8/zrWmRfKXBPI61WZcRZXAbOBk8DigJ5ZD429DjnNVCjfKGx5gGc/Sq0qruUvtWTg8HjPf36U17YyOFQHk9uuKhuCEu0C5Y5zg8An3/AJ1qJtVkA4JHBIx+H6VtRfIiAf3c469+1YXiq3xai6UjfGMZ9uetYEN9K6RFMDPXPcVoRXD3S8qoUHoARz/kVPFdTE9OV+6B39zT4rmRgCB8xGenT2rUt7+WM5wHBxkDr+lcl8R/hjo/xI0iUNBH9tA+ViMZ+vv71+cHxT+GN98ONeljmWVLfeQTjjArjjMsqo0O3bjs36mjzB5bfJ3xn1/zxTGdmQRMM5XBI+vp/nqfTlkfmjIAyO2Oo9KAqsCnDKeBkAA++fekkHmAbQM7unYfT/PemBCIxkmP3B4bp/hSYwr9ic8HBFIWBBYZxjjApQ4GWIA+valLgyEjaBwenP5Zp4U5KsOMYIppbleV+ZvlJHSpGCg7uhGDgD35/wAachK8cYxx/h+dWV+ZnLnBI+bPcZ/+tXUFio+ZicHsevUUi5AG35uOo7fTP40o+UnJGORkj5s/1xSgjbnAJPA/z+FRklZNrHBB5xxgen+fWopACCd55P4L/nimnaW6gkHknH/6qGDPj5cn2HQ9KZnDHhRnnsRn2pJz8n8PckdvpUapnPC5/h56fl3o2/ITtznOMnGenH8qSNijj5SRnrjiovmLhRnk5XjqcDFNQBhuIxkYIzk//Wp+dzmRSR1OcdBz/n/9dT6VaHV9UjtxIRkjHA5B6c96+4Pgb8PrLQ7WK6vVVWYfdPOc4r3Rr+NkCwYWHPCgfhTEliiO9VAyPug89O9SNd+byvynOAP8/wCf6MW5Ktgd845xx/nFON3tDDA5Xgn0FKLgPHhtpYZ7ZH50wzBQuclc5AxjimmRVRDglTyAPSopOAW3KOfl+fJP/wCqqM9w8Mikluepz0PapLOb+1LqNdjNsx35/OurKL5bJwEK4IPXj/P86wHcGZlyNvLZB9P6dDRDulbYRt9AR0NN/wBSfJyCO5JPaq/lNHck5+Q9sY/pzUw3M2QSVz06ce9RupQswBLY5PHP/wBeoxtlbnIxnaCB29PxqpcxCV/KGNhA/AV0NrDHaWuCNygABW5P9M1kXTTYMwT5eyg4yKxr223tuDkA8kKen+fxqW2QXEDW8rByv8Xqf8imooWQxzcL03Efp7VBNCYnYN9xDwPf/P8ASo0zGS5yVGMDHB7f/Wqwl8XzGUUI3Ibp/n8afJGbVCY/nUdgDj8PTpULQ7ZA4LRyKSc9DW3ePLq2gPKrGO4jHDKOo7Vzsep3CIkLxGYp97Pce3+f8asW9+l/eQQFfKbcMr6c88flXoGpqohSLggjgH271lMoiRl2/f8A84pJE2wAEEt3C9jmorp1YgkjBHTH3vxrPeNVG8jCcng9TVeSQqrsOSeQSR2qJULngEg8Yyevt69vyqXJ2kA4OOO+PbP6ZpFbyzmPBGee4AFMM205ZwVYjaMcGnsVKE5OSOSCDnP+R1pSPNiiJAZFOQwbOR6VYhmVsZYD05q2zZKnqSuSV/8A1f5xTEjInjIbAzyccn/6wFXJZFkvYiuQm35jj9P89KytQu1nuZJ5CqCBtyr039P/AK9RadB9unbULldsGCFBbGSOPyzitiW6WK2kkAKbRwuev+c1zSMb2R5SxXuATjA/zxTpWJZVgZiBywA+7/nH+FObiJs8ycH5e9SW8eIRvyC3TjmiNt7sG/i+Ve49elRRwCKVkJPUnIPr6fpUM0Y8/OfmbDdOp710+kSmWB4mOdig5OOCef8AGmlA8rHd8qjuD1/rTmYIhVMEA8E4/wA//qqtOwihySGdscY/OrNhGEjLblOPfr/n39KZMVZQqgMhGOR7Ul1ttyCCDv69D/8AXpkYLK3zHJ746e3A9jUKTHzjFuPmA4Dbjkf55/yKuxFTGiqoYk5+hHXPrWzIyogLE4AXPI6/54qO2SOXe644zjA6/h3pt1uiyVBLE5wB1z+nf9aqShVPmEEsB0U+tIqicec5+YYx2pYyYZpZGA2bTyD1OMcVnRDdM0hACfeAA9T65/z+tX403SAE5XPy8dMc1tqoVVKtw2QMj9ag1KMXWnzR9VKk81wdrvjE8ZXgZ2qOO545qaC5XbtDDdnkdCKnW5UDAcEAZI9Pb27fpU5vofNBEhXB5yc+ncdamGsRxs5D7gQdwP8AjUkOvRRsHhcLITlwTnjP+fzrgfj74EsfH3hmSW2hWW7RTnCZJ44r85te8M33ha9kimjKIrkAevHr/ntWe3lugZCQ235jUcrFG3HaiNnHv/nmkE20hMkDOAT/AE/X9KRiCQDtGMktjk96fHuVs4yWHORk0wq6yKADnvtPAwen+e1Nz5gChcqeMd+nT9KaqEqVPCgjrk5pX+UcMSevHQ9O9OjIZs9zlgB3x/Pv+dIyYOcc45yCf0qRGURDPTdk8nk+/tTi2JNwZuORk89KcilplLH5m+YYHTp+f/66kHy7WyNq8jPP4f59a6kErjIHXGAc44z/AD4p46HjK4xz1pNxxk7gMZ9unFCcqwI4HH3Rj8qadyADByhxzkgDn9aa4UJnJyct/k/hTV+Rt5BBAJ4HX1pjYjYgswIPXGPw/wA+9GAwJIwMDcff/PvTH+QBQeXPHbrSMFOdy52jIJySTTMEgckgjof5UxwuDwQPy/X0poUKV+XJ5+71/P8AEUin5z0AbHUZyfamA7curAKBjAHA/l616z8GfBRvdUivZ42KMfkHXFfZkdqbXToYE3BUX7oJwf8APFV2vrq2Iy5KjoP7tJH4mmhDBgwUAkH/AOvV2DxTG+RyC3y7umTjqf8AP861otWil2/eB47/AOP+fpV2O/hljwmWbGPT8sVOSQjlWB5wcEHHv3qA3BwoI47Z79OlRtcmE5GMdOef5VXN2r4ZgCMnHbP+T/Kn5LgHIXIPPQ/T86l8M27C9kkXcWyP/rmutupOqKoOcjnuawHjEUzf89CcnORn/P8AhQpSNwD95eSTnJ5FPNuszRuATg7sY59AaLqPaDKhGzGS2O9RQO5yRkjuBnpQ4DozD59vU9qjyJXy/pkAHHbioncS3aJtzkYUH/630rQupdkSRliCeMcj69v85qqIdkSM2OcZGeDVKVIwrE4IIxyvbFZ0a/ZnL5woPUjp/j6d6sOgniGeWA6j+tR7DMvkyj548jcfp0/Sq6gq7BhleRwnaoX3Rso25TJOR3H1qxbzYcqWJjIwePypZI2V2Mi7gMAZ5H0rW0J98MluxUKV/iOcfX865iGWW01OdMNt54/w/wA9qRisV/a3MLeU3mYy2Mfqc969O1DLR27DPC5IA69OPWqEikfvGILgk8f59xUbudvy4VgOD78etZ8+SylmJVMcHj24qKP5YwN+QowP4sjk1Uk3vETlC33s7cfh1qFQEQ7iRJxgYwMevp0/lU7uEUMQAMcbjxmoZHHy7WJds4x2Hp7VI0K7S5dt2eox09P1FRwtjcGIOcEY5zU0SsGjTYoTqSvp60t1f2lrcBd6neR8wHf/AD2q00saGJwGKH7pH8I/L2qRW8+ZGjUEAfMRjA/TimazrEOnKNrJwm09eD7/AI1yulLPrNw1xN8sG4gAjHGR+ddSGMwht4wFiUg9BjPfNL4imWERW4+XfwSQc56dazQRHa4YAHoM89ulVlj8lI5A370Hjj3rSWJGAyucjBIHfk/5+tMwzj5znaBgg0ZCAKxJIwcK2M5/yacluklwqscsV+8efYf59qZGoWSRj/E3ynnj/GtDSpDA7qTkufzHf9K0L4ASboznJ5OM596rSkghxkAdQRjnH1qGbEmzPIAyMdz/AJzVmIqEwx2npn/69SNGrsQyjGMbW5qnfMfPYDDRgjBHB71Ko8yRUVlCngn09OnSmyRlLkeWhY5Hyk8n6/59avW6ASKW5OeBkHH6+/61f8k3kZhkcZPIOPcVDYlEJiUFlGcuOc06fChgOi84J/p+FVYwHHzDcSeB2HP+f8mnmNhIoC5zyy4Py8/pVS+lMgMHT2B6j/PFQeWUxHsZQP7tWrQ71AXkq3BH6VsQrv28rt6Htz6VNt3IRgNkHk/WvP7iRIr6depDHGB3qm0mS2FdNxxx1A7Z/X6037HK7Zz268/ypi2TRvy2AwzgD/Panx2ilV+b94BwSc47VaiSCOEbyWZe59a1YHj0+HgqYHzuBbpz7j868N/aE+D8eueHX1jS4VZ2GdijOPy+tfCT2cuj3DWd0Clwhyf7wH+SKfJGVY79u9cEFeMVBwEwwUsRuG3OP8KQR9cMQTzkHGeKXJjCktkL79KjlbMgyRhenqT9aYCQAu5ctyRinDeVZsBcjO3PP0pXIwoJyB29f8+lKrDhsYIz8oI5GP8AP6U7cpZVALc4HoMHqf8APanMFUhsj5uuD160O/zOM5OeuMYOakTYFG0ZGACwGMHn26cfrT2buC2FOCCea6yTDqTvAUcFuaUDnoMnPyjHHsKYFUocFlwcA/oKWPO4EE8HOCeOKQ9Hyvrx2/z/AIVGCAMhymf4h3ppjChhgA+mf50rZZzllPTPYj8KaWO7HHAz64PHFNTGTtYAdduDn9aj3bSxJ/IZx/nNHQNwQQOeopqEyMQMAE5B6nHFNlQHA5wDz3xUYAc7SvzLyBnOeRVnRbBtX1y3gjUmMvggV98/CXwLbaboUc0sYEgUEAjoa6q+jk85y0RAx0A4HFZssQkX5sZOM4/z/nFVvsKOgb5Ao6k+uP8APPXmmnTlKqYweSQATj86jMMg3KpxtxgE47dKWKS5gkBDEjHUnPNXYNWl4MgONvfnn/IzV6HWFmwwIyD97n8atxXqzlEPIYH0554qXARQispwB+B47monBGzYCSM5A4/DFbHhNgZpMnJJ5HGO9dFOrbgSxz15/WsiZx9v4BbIGSBzxTHQLLuI2EkEDscfjT9+yV1U5RVwBn60sUgeJ4HOc9S2Mdv0qlbt9nlZCFZRwBye3rzU3mGI4yGbb64P1B/z0qJZkWVyFYfj+tPsYd8plblQOucgDnH6CpNQBZ1cj5WIweueelTsyiEAhgeC27rk+vf1qq0JdZMgZB+Ut69un/1qygSJfKJA7gg5yDShHAdVbhTjJ+veopEDLu+75ePm/kPrSXEgkhztO4DjH0/z09arhAVEZwBwdvWoTDG7g+YBkcZJAPpViKV4Q42MylcZIByD3xWlpkSQxvPC+QDzjOM9axo9kc1y8mW81iVHBK5/yKzL1kVYQNxKEM237y16jo2oxa1owlgIDqoTI6g4FVZzkOJh8w75qIHncCN4zk8HH/1qzHUPKQMg5x6c/wD66jBBfcpJz9BnnmoJh5Y2k4XnH+P9KqEfKQeM5wR3OKsKzEEK4K/d+9j/ACKikZeMnOBjHr7/AOfrQJfMO8AjCjrxg/TpT0ja8kRIkOW7/wCNN13U4bC2W3gYNcE9SMc47VyYtZhGHnZt7fMuDxn8a6nSGkEXk3QJjbkEknOat3j3Wm2pFsha3f8AiI/P/PtXI3JSYhEkLqwJc9cfX2/wFdDpTTTRKFRQkOAGX0HNbVq8j3BmYkBR0I7VjajN9q1VJMlscbSM57A+lMNwJyCcjb0GKijd3kwc4HXGcdO1a9vIhtvmBGPboaiiZpnkXaARng9xnt71IQAGxgsST09/8/nUgQpMCpCtk/KQeRnjBpduZgxHU5I9O1W7eFZZgi5OTndnOefetC9XbsQnLnqSfu1nvJtiXBbdxhiDkUIhEYHfnknjPH9KmSMvGXLKEXBPfJ/H6VOIy0ZkK4xjODz/APX7VTQIZnL4KrgjA68AelSRyeWGBC5J289Rz/kUp5n3MCD/AHT2q5Avl/vG3jqA2R/npmtO0GIWc5Ytk/L2GfT/AD0qv5mxpJeCW5579sf4+1U2BZ9yrhAc4HHT/P6Vb2Lv5XqAcD/P0qteSIqHYzn39KzLKJpp2Zs7CA3I6U/apuCUQAEEkDj6cflViwI8xwV2t0IbtWtBGQQ4wVPAHrjjpVtNwYkZbqRlsVxl5CDfXDLHzzg+hPX/AD9KasJcgeWuAR7fh+tMe1LhiOcgkkjjufxqNbJGCb3II7jjmmiCKNW2D5jyAe+P/wBdJiM4DYUseA1QXJMk6Izkhhkj19q66wEM1tLp92gMEvy/Meua+Bf2rvhlH4K1w6jbKqxTfPlRjPofavnrH2q3ikZ9oAPB69fX1qbzCrrsJGDg96aQjNvPJ75zjHHX0pf9UgUAEgAYIAx/nNR4XeFOBuP3OMew/Ac02RlV887cYI7AYoK7lz8pB7cmhm2ruwQAMkD1/wAipBjaQcgHB5OBn1peQMtlByQOgPvSMwJzgY7g9+mP5ipMBtwZiQRyF7cdR60qY2nJLAHnk4pwKO75wW/LHSuuDNtyA2QRnP1o3cL1XHQE57U0qR14HYbaUttJIU5P3gOPzpgwQOvvg9Bj3pGXAxjJ9/T0x+VMZtvBO3IwQvBzjnr2ppBJ3Y68gKf8+9AwWAJDHpwKRhwxA5J5Pt/nioyoGH3YPQkg49uaYGU/J1Q9c/1pgzv5HGckBc/5/wD1UhYlSQ/PAHXkY/XtR8wDk9hyPbj0r0v4H6F/a/iCOXbvVJB0XOOD/Xj8q/QCCBNO02zjhCq4VcrjvwOf1FVryM4RvLO7oVxkfpWNKhALEkk8ZHX65NUhGF+VF4yDgen0/CgIwZs44OMmhrXf0wMZ4AzxUZt9qKVGe3J6j/8AUagmi8xnDKcHjpxj6fnVKOEoC2clOcLipYbiSB85Vm75OO//ANetG11htzGTHzD8T+v86vRXUbKxRwWyeG7cV0HhNCHeRcMpx0OQO9dLdKrR4YYbgBd3P6fT9awdQBNwshJI79qdJ8rI5HB68YFN8+TooOOemOf85pHVR/qzk55bv/8AX9KruwWFTgbu5ABycVWj3LJJvzkk9B09P5iqslz5+9UIyDjA5I5xz3NdLZRCG3jB6t1PTj/P9KhuApIwGGPmx61MXH3CRwBnHOetQt8mMgFepP8Anis6/iKAyKmFJJJ6DH4/WoHnDAQoxDfeOOxwKJEGwKGGRwQcHI9KpyBoW4zhT8wxnH+HamXETzqCuQoGOTx0qvITKimOR968MM8n8fX/AD7VOZ1lia2wQxBHHXkfnV/TYzpuntHjdv8AmAyeP8msWe5ginKsyjdyRjgfSniWzaRkG1g4GWP+H1/nW1ocq6KfLtJcxOd23PH/ANbitV7pL2Rs4HocdfT37UJIEDrwVI6j/wCtWQ+1ZwQ4Xp7cU2VgSGUYXggsOT1qN3BwQSS2evQVXlZS4IUlfcHB9f0pBKynaCcAEep4qJHIcFidpPPHb/P86QHz5hbKCPRc4OD7H+tdDNNHo9izAfvNp2jpiuJkLXl7JczK2M/Q5PtQ88QnCs/mZ9TnHFWbWZpn2FgqIc88/wCf/rV2unbb3S7i3ILSbMBev0xXm1jGNPup7GVizuxAOPft711dtIVVIt4XYBkAf59/yrYtmKmTLkEDJyOR/wDXrlklRnlkwCAdp78jjn/PpTJ5A42R8DODzk1OrkjA5kUcgf5+n/1qvRzBCIzvCvjaOfXH9KkA2MjRsck/MT1/CrJHnAbcBcEj1OKaxDbUOQzdKnIJbBXA6EnpknvV/S7QLfPIUUhyfrjHWn6hKsl6iYO1QFUY9P8AJrPZWdzjnactgZJ/wqUjzCSU/i+YH8uasofLjZCMOfY5NKV8pM8KDngHiqnlgQxFCdwOCccdenH0q4ArFQuc9fToM/hVRvmmZFBwD2HHarqyOoRQmFXq3XNbcWEQZPycc5zz/kCsy7G+5cKylV5OBQm4MwXII4/DrSQo8pPy4B9+Sc1V1F2f5QSCBypxx9c9OP0qS1HkWTKclwvZe2KpMSXaQkDORycHr/n8qnsYmJZgflB4IGa14cKoGTuOAMHrgVcc5UqPmx3J7VzLgLM6tESDk/L24/KmJyCoIyOcY69wD+dJLG753tyWBBzgjH+f1phjCrwVz6Y71RlCRnagG8LjJ6H6/l/OoUQyMxZchiev6/zpYD9onIjXOMHHI79vy/nXT6cV81N5AG4Ee/GT/SvJ/wBqjwnFr/gGe98lZHgXAO3oPX/61fmxY74mmtmQqYy2Qefzz24qUscBl6ZxnOcev0pGjO9SMBcZx07+lGBINylWC8Z9eh/wpi5JyiEDnPY/54owx64HfFD/AHHG0tjBz37d/wDP0poPyDG0rzg9jTwrLgEjORzg/wAqc2c7iAXY5+bgGngBVBx7EfWnFsjHzE+3U+1DNhlwpBPHHP0/pShSSdzEYPUemf8AP6V2GcA5PAwck4P50BlbODgngDnr6H/PamjB4C7nAxntnNI5AYMq8xjdtA5OR2NKQMY4LYznNRq23ccYPbHTHX+tDj5wVHAHYHjnj+VRqckZAX5scj+VNb7xyevTnikIQ/LgbT2K9T/hUZJPfkEA598j6Uzds5zgEYHTn/PNIU+YnbgY9fx/z/8AXpsoVeC3LNwTximTgiAsu0sAR064r6T/AGW9MR7oELk5zk9Sf8fevsW7iOUCY24z8xOar3GXXB7gdD2x3FZd1bZXOOAedrcj8KqLEmW3Kd3bsf8A9VMaAHPG5j1OMZ9v1pvlqZAFxuJP4/T8f5U6SJhwSGOe/OTxUTQmSNQ4wxPAXuPpULWsYRJMbW5wc5BHpVZ7UMwZF+b+Hsc+gqvJarCdzDByOR1PT6US27+YcbCcE/NXWfDW8aYXsUj5KdRz69K7W5+WMksBjgnjr/kViaiuAQcEZ5G3t/nP51XLBETzBkFemf0pJZPJCkZZmznjt/k0+Q4KlNys/PXoT/n9aimAD7wDg/3jmq75Yo4AbuAeV+v1qgExqUWMkbu+OnpiuoiZsJGnLKeCOSRmonyJdpDfhyB+tJKrlixYBP4Rjpz/APqqSbc69znjAHI/ziqVw28KmfkGQBjIz2/kKz+LcOsXA9SMfj+lQXUnCdcnAyKqvOgdlYnBPGecn/OKNvlqYjjaeCQeR/kYqGRVU+VBHln4bj1/CrcMdtZRM82TKxyMjGM+lRaheebFiJW3HIwvQj+n/wCqsmWxDOjS7vmPJbPH5fWjyLeDccHPYg+n+f1qOO6ESExF0XOTn1//AF1aj1th8o3dc8dK3INXhVN7bnB6cfnTwsF0N25QrE59CPoKTUIktUQYO0rjHPUn/wDV7Vnko6YB5Vs4zn8+KgeTMm3cMgFee5zSiZZFKoDkbgSf5f59KjNxuASRSFA9MAH6VtaDYh99xMvyKcjtjp37dKo6/qIubggN+7X7wxweO2fzzXK3t3PNIYkZQFwCD1I46gVDFsW6VArMcENk4x681sabP5cjxOPnYkAEYI4rsPDYMUpjfgMp5Ppj/wCtXJ61byW/iVZSACedvUg8f41qwoTJJMGAMY6N2ArVjnP2CSVvkBXHC4Y+tcpaXBVZkKYLMSPTGc8023lQSnjEb46Dt/hV0uDhY+h6n/P+etWXUO0ZdwHAGeM849KnBVDtADD1BwKmhXLYD5HXK5GKtLhZuctweAMc02RpFkEWQTKPl57dvrW6sR06wHmkF9pKqT7Z6/n+VYltBc3szykFNpPt+taLafPIm3gquM5HXn2qZdIlVMqSOxGOlNGnzsFyTtA4bp+VRy2twXXzjlAeBnjrUHySsEI2gjpk9PWrYU7FdsbgNoHXApkKu85lAbjv9O/604ncqnsx5IwR7n/69bKeUkQZuBjoT+Xb/P41jecXuDHGG5J5I4+lSJHKrgPnrwCAOOP/AK1Sxx3cLmQhceqYyRURtJpJVZ93OCRjNPuJ95WONWynVulULqRY4iUPzHpuJq5poMMfmP8AMrg4OO3PSrqBHkzjCj1P+fSr7EJktwoBJ96wH3yzTOABg4wDwB9KrjbIokGQc4I6cenP4UxhkZY98AZ4x61GMBSMEj5jzyQKrSx7lG5VweCOBkelNkQR/u025HP4n3z61LDGsKFlGcj/ACK2rNVkUoMHaM9AOPb9KoePbEav4B1OGX58xE5HXINflHrds+neLtThbG3c2AMgdcf4f5FUpDsYRjAUYJ3fw/T8qQY+YMp/3fx9aex2YVAOMY6Y/wA9PzpjsxXa3BYnnqP88VGPkYkcjtknI/8Ar9KUAOpXA652gevX9P50RMVDZ5K8DHTrTi+QRngHj39xTo1Hl4I64OTzjtjntTgNjrgBVbJxjBH+eaQSM2Bt28805sMMk5U5GPfP/wCv/PNKByCSQffgkY7V14Vl2tgEdNvr9fXrQFHJPGRndkcH86UFVyWG3nByfb8aY67VDAEE88Hrz/n+VKF3lsjhl/zmmhiVUOWUnkBgM/SmMCUPGPUgZz+P1pJFUZ+ZTzkEjvxx9aYWK/RfbGD6elNK/KQd2/qvY/T25pmQshznrgjdj/PSmKWYEgbs9889aQvkKASyccHnj/JpgDMq7SSvQdvw/nUc+5IxJtyG4AOeuPSvq79lRN4XJyvXB7f1619ZzyM8zhcjI6926f1/lVSSJVC9GKnOT6/5/nVRz1Tq3u2M/wCf6VSmgaMswQLg4B6HFQtGZIsn5QM/e6fjQ0exR8ig+nWh7WVWBYfLycgdP/rUhSA4BOQex7fhTT5MyAhiAM4zz+NQCGTGYELsq9uT+lKljfOpeaPCkYBPcZ9etNXQbtJPMYEq4yD647//AF8U7whb3Gi6yySKNt0cHGMH9PevSJELbuAWxkc8e/1rJuENxC524CghgTwaob8K+wcgfd2deeKaxD25QDJxnFMs3MqFZFBwRleM/wCf8aNjbmBBG7uvOeuKrYWKTYT8nT1wM/5P41WhYNqsIAOwjHB9+1dOEHmJnOR687vx9OO1V593mJ2yeOeg/H/PFSOxdo0Zgc5+Y9Mjrj8/1qKLgSJ8ykc49PT+VUy7RzAAk47A4zx/KqN5E4QnI4PDZ/rVBJd0m1ufpzTZYl8396cRfwn1qGSWbeigKQDnJPIHrWjHFFY2jSklpXPfsfx+n4VnLFLdOrzOdh6889f04xU52ybVAI6/T0/oKyXnnnnkV921Pu89u38jVOaNWQPGzFvulSQcc/n7VO1ujKrooCgc49R2qsQsTKrEMCccjBJ9akhu1tpBFOf3EmBuYnP6H2rS+zSGL7Tbv5sB+8uOM9q2NMv49QiaOXajDn5hg/rVa70+BMMrMByQR3OOuOlZt5DIjBmPy5H3R1/wOD/ntGkrzJIcgNjt3Prmlh3Xs0UCgb/4iPTI6H8O9dlqcw0exSGLI3L8xJyQT2rhbh2kWcvty3Qjgj/Gsjkg4blScFuppVXZOjnJDYOB0NahdUO9SQSeg5+grrdIZzDHKoBZSO5xz/8Aqz+FY3i6Zv7bt1OQcdST6f8A66LefZH5BYCJyAB06GtcNtsGUH5wOMjJGTXIx3OJ5ImDkbsYGcVajjWXLBmG30bAP+f89Ks2YwzFcjI5/wB2nuTIu0k+aST7g5/Xj+VXFYQpGGIYemen45q3HLCyIYSzZzjk/wCe9SO6KXjcfIRwcHOf6/hWnpVmR/pVwVIQkofoevHNPur43jbpSFQHgbhz9fypp1gFdqKM9M+v+eKYutPGzBtuAcjPY+5pz6+I1Us+0A8HOfxq1aa1ZzkBZBnphsjGP8/57XGuYpCRJjZ0H0/yf0qOeGCXcwVcKdwI/wDr+1R3FkjoFjYmTcevXjPXiq+2SzRg4YnoCAM/5/z61LAgjxIgyD0yMYNaATbEGlKLHjAB/T/9VIJ7aEMIQrPjB2ioJNXto93zrvByQB8tH/CRWm5Y8kyAE7atLfxSMAA6qME+hz6U7MEhJ/hbjjqTxVG50WMoDGWZsljnkH/69H7y3tvLlyw6jrnp/n8qfpci3SiOPKeWeuD29/8APStB8iF8LtJz7DisBpFTf5eDnBZSeajdDNgqCFB/hY801k3r8oLYAyB3xRKnDfNggZ9QM/8A6qjMRyvmYxznnr7mqskbyOqDPr16+3saldCgC7hk8cEnHPT9K17XKWa7eXxyNvPB/wA/lVi7jUeG7wSZIETHA5xj6fSvyj+JDNF8Q9WUBvL81sEdGGetc9MGEnDfLjnk1GzbnYg9COR35p209lGV6fQ9f8aBwCTwp54HH+elNk6AfMXBwQuM/wD16aCVUsGJIGBuHSnmIgksQePy+n+fSmdkJB6nBqQ9yCWPHfJ9/wAqNrFgCFLHAOPSgIwOG65zkGnBByCDnJIxjJ/Knsv3CQCoJ29sH/OK6zdkKFYkjncM8UNzkDrjuec9R+tPba0YUg7j14560Md2DvBP+9jJ9qahI5II39Of51GXySRtPqep4/wprMxQEMw47jOTmmlChJA+UD7x6nj+VN2qPufn/jTWzleTs64Pp6e1I/7sb1ICZ+bbwc03qRwDzwfqc4qI7gW5BOenbHT8aaDwGwVIxg4PI96bdES25JA3YzwM+hr6q/ZUlDkAcMBtJPWvrm62iVhgB+AGwef881U2gk5Hrk569yccVVeMxqCCfmPIyR1//XTQvnAo5CqOnH5/nVKSN0mKIMsQDkdMfWlLLjk4bOOoJH1pot7i4ZgEBQdfcf5/z637XwwbhxNO3yjgL1/z1raTRrSMYSNdx+XOP50LaW9u24RoxyAQBnpnrUeoW4uzw2zb1I449qrXM6QxeXuBdV4I/PrWNLeDPnyNhoT8rHrXU6VfC+sfOMu6TGcE4x/hVe5VVn8sMfLPzYzxWXPG9k5I+ZHH4D04/GnlwuzDDH3iT/n2/Wq10ShWRV2Kqnk557/yomcsI3Qk4GWB6Z/yainUDaSPzOQO/wDOoLZ8alEX5BIHBxjiuobEBDDO0c89KrXLfIk3D7uPl6D3/T8ajknOUOScnhiMY/8Ar1I/yfvDlVJBBxnP171RugWAIJC7s/LwOnT0qvLK7qu77g4GR+X4VkXQLPn1GTjGabEA6MZAdi8Lx9OM/nS2kC39wMDaijO8jBp2oTAt5CgEIcbhk8e2KfBC0PLkE8Ejkj1obaquCm1s4OOfb8elYV0hglUiQMDjhh3+lNWIg+YP4sgDBAPHP9Pyp0alR5bDDHv1+hqJ4jKGjZVUMPlIxz7Z/pVaSIbDFNtKq2Oerdh1+tJbahcaTcK7Hfb/AHdg549a35beOZ/7QspckD5kzgAYHYfh+dakcC6pau5GxgoBIyBn1rlre/n0i6kjvFE8aHAJI9eM/rUt/IoDXCfIM52qeOlbXgGw33kt1IpKbeA2CCfT/Pp3qPX9Ri+0mFnzg4Ck8EZP+Fc3eThlZVUL6Z9f84qnOxjjTOQehP09fzpIubgZY9OT1/z1FXH2LKFwHRjngnArt9CzJDFtOFGCOOPTiuW+Ikhg12BAF85wDwen1B71BDdPJskLgsp9K6mw+ezuPMYA7fu4GWH+ea423mKNMDy27hjVuEiMsM4PTLe3pV9ygt1MBDS/xsAcfWmsXbENqGllPVeuMjOR+VdFp+gusaNdH5gPnyen41bupLG0kWON0BTO4gdP881Uka2nG/f8w4IzwakmvFlGyOVREnQHjjjjHesxrd5JGja42rkbRkjPPOPTpVKVrqGcrGdqrldzDHSq4Wa6R1llC4IK44J9xj6U7+y3kDebc8r0XOP8/wBaiGlSIwMVwQnPfk8evXNOEl/blcvI4Pzep/P8/wDIrUtfEV1EcTI20DIJ4H+en+c1vWviaKSaNWVEB4JA6f5xW19st71VBYEnGScZGRz34qFkZN6qgJGSq9c888dO/vXGXvijU2vDbXUDRIe7/qc+n+NUpZrySXBchD3J/wA//WqWJJPPMjuxY8ZOM4/HrVkSeWwZVDY7EYz/AF6Vo2+sSDLSW5VMZ56H/wCv2q+uqoUU5A56A8Y9atDUZndVGDEeSc9M8itCK681MN86A469OalYIctFhWU8le/sfxqK4vA1qSwMbqMYPesmOJG5ChDk55H61YQBcuT8hxg4xz/nvTEUsxA4UnoDgYH+f1pzgKFUsCfQHNQ3EhJIX7w59ef85qqIjGQ8je4PYH/J6/5ETb3uIMLjuCRnOa3beIQsQWywH3cnnFGusy+G7xIhvlMZ4U8jnrX56fFf4fyW9/d35jJlJYjK/wD1/pXiaeYN6yfK6feBpjpGCqs+cNyB3GOPw/yacGYDOfkA7jGc/wCetRkYVWYjOME5pccdTwCBxnNRgrkDAymMnGCKereXgAYY8dQMUDAbKqSRjOOtPQFv4cKBknOAcZ9PyphVUDEkY7HH6e1PMmQVA24746cf5/OnAsmBx17YPr/SnLhQTg9NpIPb611x+YZB6njaOPWhWBIO/gnOG7UoxsJOW6gHt/np0pu3gnB2gbue9J8zkocHnqDzj/J/SmMSDjHBOTx1PpTMAE8NgY45HbgU1jsGwgk+uccf5NMIVSSzcj+6Og/+v/SkztQMu7rxjrn69+tMcjngliMZOOBnnPrRlkOAQMAHcM8/4d6Qh1J2uVz1OP596ZH1JbG1cMCW/wDr+9MlZRDKWKkBM4H1/Xv9MV9Efsrai8eoqjN95ivt6dK+2rmHG0qWYMAc56A//XqFVO8htrAcFh9PXt2qpPEysSjLhO+eP/1VE4MbIfQ5OOnr2/KlJMmPLjYHPGRx+f8AhVyy0By4mu8k9gDnv/8AWH5VsRoLVdkYAxzgdPw/Om+aoO4sA0h9D+VRO/ksSzZUjBBPXn9f/r1FPMWLs8gVTwuT6d/581jy38TEJtZiOnODn2qjJHNMRIu5+2Gzn8qpT6Nf3TBm4XOCMdsdvp/Oq2jaZ4j8Nak1yZBLp8pAMWckiu8nure5tvMUEKQMggDj0rOWFbyKUBWBzxu9Pr9azftflOLWVC0gz83bp1/lSxHERR02qx4J9OwqNbhYCysdwYcEHr9f0p10x3Bc8dDkZ3VXgwdTjij6jByc+g/+tXXyxH7Md5UgYIAPPHWqbhriBRnIU9Dnr/n+VVzGWiwPvICCR0z3xTyym1+bAZAdueDn1/zzVCJ25LFVXPA4P4frVJ5ds7g/Kg5O0Z6fzqncRmSTgYUNuA71TfKv5ZwF5HHU1sQQmxsAV2hCS23P+RVWOCPYWlIwOcEdT6+3T/OKuQhTvf5QGA4PUf4f/WqmWJDq6E5PBJ/p/ntWRcQFHGQcOOP/ANdQFJEdgdoQkNxx/n601mVmO9yHbse/1H4fpSzMrxoU5CYPXkDvVGRBJEGJY7TlePf+v9KjkG5cEZxkYwDx+FSW93NpUqGFy0DcSDP6Y/Gu60hI7z9/GD5Lj7qkdfb2rkNcY2+o/ZWbJc4XHHfH4dv1rKnuvIk+yEnLYUFTnP8An/PSvT9FhXRvC7yTfxKSoHrjivOIpRqV1NdO3RsqFP8AM9qhuWO/PzFcd1xz9PyrPuJiZFUZyOw6jH+RViCbc+W3EDgc1OsplkwMqTwDu4HXFeleFgRaRtt/eA5K46f/AKq4Px1J53i6BGcnAIx0wPp/9aoIruK1vViZcYP3ia6awvIYZnWVyA4wMYrntShbTdXww/dMc7cAj/PFSqcOSCNjHIA/z70iSSpMgjHLHack9+//ANeu20u0h8PwLK7h7pwG3t2NYmpeJbq/nlS3GzqGwO3+RWVDZ3sqhSWye/f3/nWgbJ41UTTFieNqn3psu6MRiBCqheec7uvP+fSq9zcyKY5GViT8wA7+vFSedd3DRMm1bUNkjuB3/n/+qtm7sftlqksICrEM46Hpz/8Aqqglk853Ng4OOW5/zyKk2C3m+dwUBzg859f61We5aO4BkQ7GGVBHb/8AVSfaC74YLsGPz/OmmWK5dfKUrnkAnrx69KlhuJrcqiv90nvkf5xW9Y+IFibCMPMGd307fzNX724s9esJPufagMhlIHOP51xqW14wlgdR8nIJ+vHvUjWlwF+dwWA4GcA/5xTDcSWybs59xnHbtSpqUxIV1yzAgHBzmiPUY1mKMCZD1AJ/XFXoNfaBDGw+UjoRnrWjBrBXY0bNsAyc/wCf89K17bUA+G+Xev5Duf8APtVxri21A5m+XC44+metVktlE5jJCsTjOOB0p8tpcQyMTgxg+vXj0qO2YtNjG1l5JIz7/jTb9PNJYEB1HQHj61WgXe2W+XOQOOtRzlo1y2Bnpj6d6XTTLLI0jncc5Ufj/KtiG33EHOR0PzZ/D3puq3GxBFuwSuOQOn+c8V5H8S/BEWo6RLcxrneDlRnivgfx/oQ0XVHdFABZhjd61z2Q4XsPQ554JP4UyQh5FMauMY3buo4/z+VMdNoBIJ28g+nGKcDhQnzYzwD6e9IAxO5eOOgHB+p/+vQgds7Bhf7vTnuelAxvYgjCjbjdUgDOpIPJ6e5pQfm5IX65PB4Hao8qoAA5HAx60/AVwSFJPOMnFBRhIxJGCOOO+K60M4BUBQAcc546f/Xpd4KsDxnB2n6+/WnbRh8pnBzgdv8APWomAOSGAJGByOacxJYnPHB9RTN21Op6dc9ajyN4C5YdcZ65/wAmlBGWHrgcfnUfbywy4U4bofx4pEZQMZIHBI9qYwC4Jxj0zk/TFMQggbThSMEqMZ/zxTQA/IxuU8kGkBVEOTgE5wOePT9P0ochfMVchQO/evVP2eNSax8WxxE7ctgZz8v+cV+haANbQsxYPIgxkfX8OwqGc+Ww2nkkE4H5VBdP9lOzrIxHHXP19Kng07jdcNkSDoT+X0/+vWkjQwMIwFIU7twA/nTJ7tyRscrg8nHB/WojcujhgGOD9085/wA81VmuGfbI4w44wo6+3NZeoXbaci3UrkdBtIyTWLf6hLKFn3MqnkAdzjA/nVb/AISGO3+8oGCM7uTUkXizD8bh1yCODjirDeLrp1YwwlkU4I747cU6LxpPGxSdfk4BBGTUr+I8guRjB5A4wP8A9X8qbP4ngjQyDMZzkjJycf5z+FaVrrWnalbKgAEpIyTgMTjNLe2kmcrngfLg8Cs93eIFGXE4HyMfSnoJA6rNsWQnAzzx2x+dVir6fqMbMF29SPy/rXcRRCW0Rgclufr1HWq4YqOeWGeCfYcDFUY8o8sRXhjg5HT/ADx+VDbAGCj5cnqOnv8AzrNdhCN3Kgj346n8ailVGC5TacEkev8AnpVOQZ3AnLZI56H/AOvVCx3Xt+tu38JGfft/I1uXAeWdYVY+WBggdB/n86dcIsaCKNcZ6Ad+nvVdIwriIMQ2M4/OoLkOsrRZIYnJ44GB/wDq/KqMiK3y5HHHLZHT/wDXVYuVTnoWxnjP+eBWfPkLuJ4OMAEZ6f8A1qYs68h2wM9Bjnp7VWZnZ2XdujxwecA01V3jbgKOv3abkGX7O2Cj5ycDr6e9bPg/URp+urbTSKYXIVc+pqn8Qz9j8W2+XJjk5Azg9uf8+1Z00Ym1+yVgCS6474A4/wAa9T8YyNFoUECKF+Qc57Y6f0rzVpzERFgtzkjof/r96ruZVyScjBG0kZ/z3rKeFluPNXJY8HPGKu2wjjUI7YYDgjv9fzNTvOJpETadzuFG3gnn/wCt6V6xo0a6F4fmvbglty5AY8dP/rV4rc6lLrOtTXUb7nVsDnqPX8q0ftiv+7lH79slV6YNakNjqF8sX7shFbeoz19P8+9XNW0271dYJSUM8Q4AG0Ej19P/ANVU5tK1LTLdp3TCKPfp+FdH8Pf+JoZboqNig4+Xp+NQ63qD3Ustujhtp5yDgDvWSLtbPCgBpez9f89aaddlRHjiUnPUsOvPX/PrUAvVWQs7uzZyFx1HpWlaajc3UgURcbsjuG9M/n+lbNvbpES06qWABCjpn/IqOKOa9uHh2kRqBznv+VXLS4+yvLaYUhsj0xx/+us+6YwTFAGAboOo/P3/AM+lUniEcqtK5VyMhRT1v4I8pJ90njn+X5fpUcerQJMV2ZVgBjrjP+f1qd3ghnjkUqPc8fp/npSxtDdBtjAN1474qNtLJQIsnJIzjPfOcnP+eadGk9jMAhYxngkdPy/pWldzC7VEgCiTGDg4571SKtJ+4mZlK4zjHTmlkeBQAI8xjAxjt/nn8KjMkbuUWI4yRyOvtUTwRyldpzKeyjOf8BUM1vJlVwMkcEjgiodssThZCNqDAPTJx6Uvn3CSjYwKZ6k49ParM+vSRhVIx6EAAkd+OtaNvrQufLlZmyMkE9f88CuxsNYiuIEWXJlx93Oc/X1qeeCGaIeVgNt6j/PrVCewuUG5dzMMAg8ke1RoUYjdkORwBzzjk1nTSSABHwXIJ7Vo2WEixIACxPPt/kVqWcJVizAlSc+uP/r1ia7KJZhGm3BP+cinTwDUdHmgKnhScZxnj6f5xXwr+0B4bFtJN5aiN43JyB2HX/61eBW6GW25GcY708ElMZ5GMk9qaHEiE4JX5uBnNRsAsnPIzwBzj1/z/jQGDcITgcgZ4NOJ27AucYzlvr6VHImGYAfNnn2qRWZQp8tiPY5zTwGXIJLL7KD/AJ/WmOCvBB4447inIqgKQpbgAY6n8vpT8jBDAAckDPv6H/PWuqUDcuAGJOMZ9T+f/wCqnZUAMS+326/5/wA4o2sEBJJwMYHHT60YJYAt8pPr0z701gFIIwQuAQDn6UxwMZUdOR3P8qQgu+3GT78nFMLlmBVVCdc4okCswILYJwDn/PtUbZkYHbtzjGf50EHOdxPGBnnp/wDrqKQFeWBBPTAxinMNucL1GRz1/Gojt3c4G4nv1HX+v+cUFkDgbjx0I7Cuh+HOpPpHjO1cnYXfBXtj6Yr9K/C9+2p+HrGUH5nQYOfYcf1q9fztbsu1N8hOdvcfWiwtmhzPcOrPIeFbsT/n9auyXKnqVUHOAKryzoHJ3AMffr7VSlvmHAAyeenQGopbmVuTEAc53Hrj61l3uryWib5MsGPpuPek0yGXVraS5u1/djou3K//AKqxJwPPdNoMfO0Y6de/TFUZIEmZy2CVH8Q6cdKha22s3RTnPP8AOnATxR4UkAgZJwT2/wAakkm2KN0O/HGQOf8APalUgyfwqOcgfT0/GiVowcGJmG7O3jFRxsl1OyoGgAUgE8D6/h/WtXTdXmtnKfaTKFO0N6c10cUsGrW7RLhrkfdYcHPr/OuFvNUvNBvWtr9CMHiQjr7H1qvqGtym2R/MYtuG3tkV6t4bvzqmj28oAHlqNw4GDj/P/wBeprhlZ9/J+boO/NVLzYJEdDksOgPGf61VlfoxAUHnNVrpS0YQZKnkEdD/AJ5NUzKpXb8rAHOcZ3VSmfyfMMR+6Tuwcf5/+vV/R4Nu+cD96ep75/yP0q9DDm5LuM4OSDj8qdeRhgF+VnUHGOfy/WqkiMFE3WQ5P3evp/X86yNZuXs4RcKpMg55Of8AP/66itHe4tBMwZWcZGTznvUTZFsIyfmORn1+g/WsKWSPzPK5x6joPy/z+VQGR1lICuQf7oyPrxTXkKAELtVunGM00XDGLfHhgQcDOQPy+tSELu8x2C7T1ORTRIRqNnJG3AYcDrn/AOtV74qq8l7YSFmO1AR/sgVi+G5v7U1yy4U/ZyBuwD9Dn8a9K+J1w/8AZkJiJBJGRkc9P1+leexkxRx5Yq2M/Tr/ACqus2J3V+QQcNnJB5pmftD/ACHA+9649KdF/pZePlXH8YOST/n/AD1rY8F2LeIfEMaxxkw2pHmN2HPoOK1vjD4witvK0C2lIYAB9p78cfgK4HRzLPts7GBnMi8y4wQT/wDrr0jRfDkOiRNNqBEsrDOZMZU9qbd+IMP5dsMcchB93t/j09ajt53SBpDKyTHPUDA/yamt79riC4t7nMmRtJJ7Y4+lb0Ai0Lw5MYnSHcDjGPmPOBmvMn1G6vBNGi+X8xxKWzke/tmpVjYBFMhJydzDrjr3qeXBCoEOE43bQDTYoQzbsg8j73H4c9q6LSIDIMrHk8gn1Izz9RxWpdkwwuilXYr1A4I9DUtpK0YKchj6DmmPucsEYqcfe3dM0rwreWWxs+agzuzjrXISCYs6yZZ93BJ/MY9f8arxwPdHLOyKoHOPpVqZUiG0cEZKnNWXgkmUI2djdDV6xha0TyiwUvjbjHTNWA77ljJwo43EH3NS7JPK8pAWY8556daXTf3LjZkBep6cf5x2rWzBqkewKgbGTtIH04PUVktZx2czQydD/ePGPT1xzQ8lumdo+VcnKnp1xURQRjzMHJAHHrz+tN8p1ZHchdvIyenFBtvMfbnOTyccjnv+tJJbefmM4jjHzBlHXA7+nf60xLNRy65C5AJHI46/pVhLWGyuTMiHZnGz1GelaEs6xqLgKEGeVzgduv8AOtW1vshcEAYBbOOv4VsWd62W3ZZckjHQUl3psVxukicA9cdcH/I/SuahgIvT9oQgA5AJ4I+v51tRRmdwFTbsOAD/AJ9hWrMREpd84A6E55BrjrmX7ZeSTKxKR/7Q/WtTS3+fZt+8CSqjqeev6V82/tC6Colu5igG5Tx6cZFfE0ERgluoWYhix28Yxj/P/wCupHDIQPu+uBUCjdgZO3uOc0FGLAndyOQM9f8AOKcquVYAZHUk9etDZAY56AdecD19acUDLlcYB+b3GB/jj8aRC/3dwGT0xxUmwhORjkgZHt/n86ZGGaQAI2ex6f54/wA9ad96XOMkE8njr60oUEEAkKCAMjniuqBPyhRjIBJB6Uofeg2/w9j09qUHoRjOcZJHT3oBAzz8mcAE/rTJMFGHyqAMntjjryPxpgaMg5BDZ5GM01n4PIVUGckGkkXLkjJAzlc5PX/P/wBamD5W5Qhh0f3oC/eUDAJzwfT/AD71ExYv8wO0YPrj1+vNIzgSEAkEg459q1tJ8I6prKBo0G4klSeorroPglq722/D7pe2MY9sfia5vWfhd4k0VcyQF1XB+UdT9fwrlJbmbSNRiknQwtG4/wBYMDHr1r9GfgZ4ttdW8FwZmDTRRAgjqeMcf59K6Qa3PDdGeaMuFOQpHHH6jvVl/GsMiki2chcAgrxjv9e9Rr4ytGXE9sxLYORnI/z9KSXxdp0KMxQlxwQ+Saybjx3pqqxihYehC9O38s1j3njSe6cJFGwyeeTj8/8APfmm2N7d67fxWLRlUQgk+mP59a73UmFpYpbRH5yBHkLnJ/D8TWH/AGe4gEgUjH31x1wP/wBVQTWMvkB0xxn5cZ/Oom2SpsA2Sluv+en4VEIXtxgncSM9etMQFnZcYbqePwqCVHLnazDP93imRE7mBUbQPUZ9v5U2aNRyfuZyAwx3/wD1VAkBikVYG5I+62CP880keoXuj3AmhYlh6E8/5Ndpp+p6N8Q7T7DeoseoxqAGPWud1Xwdc6bM8akeUoO1mHGP/wBdaXwr1a5hlvLC/ABydhHbFdtdJ5TmI5Ljnpx6VTiaO4tnjL4nTt2wB9KrEebiNiGC8HkHP+f6VXnOwlMlVHfbwfx/Osh5kWUSKwHOB82cd/wpLllNs7qy5wCM8Y+v+e1a3haXdD8xyR6YFaPkESgjLc/eAz9aJ4y0ZYDdjjd+H/1qpCMmOUt/eyuRjj0rHvkR7d1A3ZA9M5qijFI13gEJyAOagluQzfKArHgA8cVk3yLGySN06kDPas2SZpZVJJAXOAM5/DtSJeRtIY3wMjGOmOO1VzMYnyhIizgDFXFcRqDIQwIwDz8oNO0Gzk1LWo4olKpGM5zyf8571p/EQpfCPyyXMQx8p61zPg91tdRhlQEIrDfweQDXo3xMcS+HLW7g+VDhcnkcfjXnPnP9njkZx5jDdtHakkIeJZGXGPTgD+tNWcsuAAA5znv+P+e9Rz3P2fT2RSTdOdoVepye3tXptjd2vwu8DyXl04GoXi71UjkEjj8s15P4R8M6r4y1eTWb/f5bNubJ5P5/hXsUCaVocASxQRSqpy7AnJ65H5iuT1DxFNdzPGzkANhiO/Pt0/8Ar0tkBEnmseR14PP4D8+lIJHkGem05HfnHT371o2C+aQoBJPGTWpf2E+sWJtt52xgn0yMfnXF2nnQs9sEKrGedwOTVlh5YPG7GOcgg9qYYiXBLEAnpzzU1vAFl4OU6kGtuz1RoyUiXbuwoJHr/wDWp9i07XDebjaOVY/4dOMVpqQ0+Y+vX5lJ9M5qdVDK+FJY8ZH/ANepdOXe8iSkZJO0g8n0/nXM6pYPZ6iVU/KOcjHT3/z2qJLePcB5ZDYxkVYjtYw4R1GQeQB0/wA9KvzIOuP3YJwPXj/Peq6xmacSu22IA4UnqMcfWrbETSKdpEO3ueM881ObiOFFgjG4HscfhT7dY44ZflP7zJO3nP0z2pLECN2RRlAR8ueg/wA96luLA31uY41InPcdR1FZdjBhTDcAeauc/l6f561YSPBCbCxQ5Pen7VdQGGGwRjOc89adHAxcjbln/iHfHfP5VJJC0Py7+GAAx1J6/wD16dMES1GFySdp468/5/z1gjtGMDzMcDbkA8YArQsgtxbSmUny8HGTjB9qqWCpbqyPgKTwpPP41q2k/wArbtqqMjAPT8q2LWZlCknI4z16ccfkaZqViblBLEcPnp17dv1qTT4lKCMnDr1BPX8frVbXbuNITEvQZyD61zccMcR2J/EMnvWrYyJFLGCPmPAryf4+Wsc2nSl1QuB2H1r8+dTjZNYnAJCgk9MDknp/KonkPmPjBU8YB7f59aYVLbVVtpzhs8/560vB42sGB43HP6fhS8tkrwAcED09OlNJ+bbtGRwOKPKA+8ec88Y6emKYMnGRgHJOGJI/zxTwGlBUkZPT88n9KkdmVi6/KfQdfYe1LnGGy3uAe1AAZQVAGThiPzrpwNqk8ZX7x9e/9KV/m2jaM9AfX8KDnc2CAOhGM46USNuDbcnnr6mo0CqSABn2x+NEm5Nw3EkHuPf+XNMKhj8yggDOc/p+tBITJAHuemP8/wBKZLIDF82Bk5x2PXjmk3FAWzgcA4PQCoSWJDgYUHJP6/hWjoGltrGpKqDMancB02ivq34beGIlhinkjGUGMDnJ9fwr1pGs0yqRgFQPT+X1qO4stOu0CywpIj8dun0xXlvxK+A2i+JdPlliKpIoyNhxz2HHTn8aqfsxfDfxXokuprqJYWFs22DdwGH079a9nufExs7nyZYAxB2so4Jx7f40tp4ntLoMfIjWPJOcYq/NLZykARxKrY27e3PoOKoTaZpjybpGyQM8dAR7ZqIafpyFnAVwTngc56VGYbKM7/kAJH8I+lX/AAwEfUpSi/vMfMxFdBeWRE5dipYZPIyR/nFIqmVFAUdegP41BuWCQvj5h0Hb6VUu7JLgNKy7JEHAUkYz3xVBklTcjZMOMA47/wD6qgltlWENExxnGAORTIpCECSD58E5K4J/zn9ailtnZSU4U8Dac4FUnR3A3HlfvZ/pUMkhZwIxhgfzp4lePeNhY4ABPoP/ANVVZ7QidLqyYwzR4LBRgke3rXomh6zF4u0k/aAqahEpGzPUCua1gPo+r206ggJgyZHHT3613MtyupW8OowBmSQAY9Bx/jULwrFh4zjPB55zz/gabehcBomJc43D0Gf/AK1ZTTecBEQTjA3D/Pp61nz+WsLW5xsJ5PXvWfFtMRgUgkDox7fjz710Pgu4WS8ktZDnGcA8ZreuYQm4MGA3Yzjgc/zqB/uoChUng44zj/69U7hB824hSBjAOQehrEnYpNtxkHjGenp/Osy9f7I6sPmDcgDoD/k1TMFzMA6xAq54z2P9f1pkuj3kredgnk43GsW/0rUomMhiwoGcKOayrm/SB1NwCu3qoB59OakWVZlWYbfJ24HQE1Ckxu2WGItIX4HP3T044rttHeLw7Z7VwZ5F5Oc4Nc94olb7I0zdCSTtPA/z/jWX4YM0llcNEhLAnA616bqtvJ4g+HUUC7jdW+GYHqO+K8h0yY3ccjrJg2/B59v89u1XnnkaNTghR94k9P8AIBpn2lYI9yj5UGcA8nHf3rY8D6bFqWt/2/dEra25ZSr8bT2zVTXJpvHnilYJG3WETYRevAPf0r1GG3j0XTBaRqIkjTluvI9+lcJrWtm/k2QMogTId1PP4881nW0KzMpVyQoGBnpz3/z6Voi5llRY8fJHwDnHbA/yKtxhIoXbdyDx2xyfzq1osqtKAhHPOTg+358dq6uzmlt79Dsz5nyuCecfU1j+ObCPTrmK6twyqQCwX68VzRui6RBmXgkcnkfh+dSlGY4OV9GJx0q9ADBGQwOBhcHP4fz/AEqdpoZnBVMNwrZ7f5/z6Vo2kzRqqHIAxjPP51bjHzoM/J3OM49P61aEZbDjIVuas2aYKtwWBBPHesXxDG4vFySeQcAcA1Cq7xuBy454HQ/Wp7dERVfqzEAA8nHX+tWiguGLOcsp+7jAH4f56e9QlGvCGwwCAZAHXGODVx5VFuw24A6nHcfr/wDqNJa2wVWldhjqAc4IqWP944mJzbDg8frxUcbbmZ1JLN8oO3r+oFX7cmNdwI3A7ht/w/z0qlPEzzmYgk5JbjHbpmmSPuYeWmWxxjJA6du3b8qr3EscTAShhIevHB/zmtG2kJhUqCGYdQO2Ov8AOozvRsOCQc9jk/561ELR5ZCzjgdjzgelSXqJK8MEeeT82B1/+t/j+VyyWNNqYZQM8noc5qKSLzLld52ISCSecHA/LjNIsYyxjdvkwQCM/wCe35VZtrhnaJizehPTpx/WtOyuNlzuhkynQAkfr6VJqEBjRruFsuMFl7DrXK+c2pXDvOCGHUA8fUfpUoBRi6jCZzz2rTsfnkXIIKgH5j3/ACrzD48uf7EdzknHTrivz11pgurzBGyGJyc9e9Vfkc8EZB5ye4qKQ7g4TIAH97/PpUixkFRgYPT0yOfwpHUKrKMkg9Me/X/9dQs3mOrBueAPT/PNTY+QAMCu3A574HP9aDnc2eQc89eadGvtwBjnkcetI7hiR8wHP0IoIBJbOCOuR1qRSFJAIPc47/5966dgShO0+3XjjFIrZCndkEdR24/WjBRgVG0E9ev0pqoAFBAfPGPwpC4WT5gTnuMd6a5/eEn7ndcZzxxkH8KayncBnAOTkDt17UjfKwJ24GRkdaQFWLNwSBgEdR/nimLlS38TMDzn+X6U1gxVxk5J6nt9K9b+FnhQ3zxSkEcjGRzzz/kf/Xr6YsLAafaRsE2gDO3oD+FV7i4khZpfm8th17D/ADxUiag8HIJ2txxyeTVkagxAgKnL4IRh92vTrGaSy0+3WJcIRzg4yPpWBqumwTXLz7VZ2yCCev8AnNcnf6SmWMLGJeQQo4AqtHcXEKqgO7pyT0P9KvQ3x81uoYjPOcU9bjqEJXuM9h9akDgxszBdw4GD0963fBZQ30ucgYxuI5I/zmukv4X+0kRE7GIOBz6cc00wmBdqsuDjJxwfT6VDPGHYknIY8Acf/rqGNmjkO47V6Djg1Wng8wZVWK47cjn/APVVQwByEUggHgEcg1Xe1LEkAbuuDyVqksskDtkfLjqRxj/61PjlSRncrkKNoOOP8/57VSubSOfMkI9wf7vT/H/9dUWWeMkNhsA7T0p0VwJPnUAMCAev5VNpVzNoetx3KqyRMcEcAY7/AE616PqtjbeINPMscXzSD5iOpP1rmvC+tnw/fNpl+P8ARpDhAxzj356V1l5AYXPlHcs3zBuoUZqlHAwUjzGZAPmbHJ5zz7cVG32WKMo7EHOBnJx6/wBarqllcbv3q7ySp9jWLqGisk4ubdsorZIUdRmseXUJdOvYLpC0RV8suO2f88V6jpt9beIrWO5t2DSBcMC1VpHfTLjEuAHz7iqlyBIXfgp6nvWFcJtuXZlGwjgk8CqulQLJJPc3CLIkROxeDn0p51SNnaZISiNwFHQDpwPrTWnfyDIJSuACc+pxnmq9lqoJ3SqJEiJJU8g4+tWr+z0zWoj59siRHgdvX8/89a4TxN4EvNHiF1p8xuLZuSgGQKXw3LaxW7O8P71SR16dPWr9zqCGP51DshyGzzn61y/iu+87RWVlySflBHf/ACak8C3rRWWNoJOd2cEjtXouia2dKmxs3wTgo6noAep+nWuR8YeB5dIuDrvh1ftNq53TQIScZ54/z61yE2r3UcchntTEzD/V7eh4/wARVnQ9FutbuVM+YLcNkDHJHpzXW+MNft9A0yLSbOIJMx2sqcZz+v8Ak1seBvDzabp8N1dg+dcjgnkjNVvGGtCMDTY5sSjr0Jx+FcqhFmoU/MXBJGSe/wD9arlt+5jWQzY3AkIef/rVN9pYsWChc4yCMZ/p2q5abnQ5B8vIHX9c1f0xfs+oR45UH7vTJ56V1d0QLyGQDJP3sdv88VJ42jjfQlkZQ2AD2B/z7V5lBmWKNlOBnjI5/CtWJQVPJxnAHY8cfzH6VKpljBI+ZV4O3qTx/n86vQRx794Jz+XPrVmEhZcbgXc556n3rWkXcpOOPf1/P2qzC/y5dsN0z/L29Pwq3akeaRhQpycBv5Vla8PKvIzszuPU9Ov/ANaq8UixsB8uMY6cgY/z+VSRglgz4PAIC9KuJCZ08zB2pztHHYimBllRlTEZx0Hfmp7S381y8inA4ye1OmlFxi1GMA5LZ6j61JdusfkQopALYO7GOv6UkaIJGwPlUZBA9OafbsWudwXhe7cc/wD6uKmvIgy/u/uhPT+oFRGGNbf922ZB1Awcf561XmlidQvlZkA6/wD1vwqWKPcFkAKqvOM/lUrr9oOFby+cZzk4z0zSySGKMp3z1H5CqdtCkZI5bfyGPOfXNXEyk4GSSxHI6D6D8ah8VTvZ6b9qU7gQTwc455Oa5i28UNHbxu0XPBPv/n+tXk8QhVDgDJG3B56mrcGuRSDMcyqSN20c8/5HWum0nW7W8tZUaQEICG2gYIx1rBa6t7u+kiteTnnb/n1/lUiqZJfLIJDHBPT/AD3ragyksJQK2Tk8Eg4+teN/tB3qLpLIij7vTH8q/P6/l36jPK5+UNxjqf8AODVd8sSG6sfmNPOAoUnJGM8Dpj/P500oXCHA2k4HpS4VV3blAwOPSmOUOSM/Nzlfr0H+fSl8v5cDkjHTH5GnZYqAQCvXB6jjrSnbu24C4wMZ6e/v3pGwrfP6855oUZRsAjC5HH+fyqQurKHyASOw6GuoUgjp97uRg4/wpi/IGwAULEDOPTn9KU9vXjIHOB1PNNbKkptyGGc5/wDr0jcYyvB4Yke/FNZCXweWJxnIyaYQiybQGwBk8jJ/CmMQFdip3DuB7dhQXIIIwTjDDnA/zmmOWJ+8ATjJ/wAT36VHFua8hUfcZgpDjdx0z69K+ufg9pFutpG+GwoBG0c+vb/PFetX1ssih0B2qePUVhTwHed6568DjHsKq/ZyQBhdi5YAD065/H+VO0eF5/Elurt+7GBgV7DqagRpDGfuDqM8n6mqDCPa0UnDnv0/TvWNqOmDBY9CeOKwrmwaEswfIxwcdPpWfNEWX5FYMe/t1pkMMp5RWB9fXNTRxTuxDfLn1HWug8Gb4NUlTIRGzgsSM/n9K7xo9k+6Jflwc7u2eMVUVtrSbgSjdff9P15qKWF3jyNwbPQdM1VZwx/fElieTketVy/2X5CrbH5AJ6D1/Wo3BUjymZWI5wcfrVe4jLbdu7d1OR0NRTRkZ3sfm4wpGfrmqP2YO5RVAYjOW/z9az7iR7SUjOVPYdQQf/r1BHqByBHA7A8YUZHWll0e5lUS2yMkhPKntzj/AAqve2eoQ2ga4jd9pwMDnP8An+Vd/oeqpZafaW86MJJhwW7dgayvF2nx3FzEIx++UAq4OB79qux6hcaXpAt793aXHyknp059c1z8/iDUr1BHa/KpPLYwMZ649qge0vpkAacHJAwPvf0pqWV3EfllBBwR/jV2zvruyB3NuIPUHII/zn/IrUMdrq1o0BUedz8x49uv41ypfUfBWqBrRyIWPBJ+U+w/Wuz0z4j6Tq0a295EY7gjBZhj61rvZRXduFtr1PKHO0Aeh7enJrntTsZGjUrcBNnowwef/rVMkRh0cqMYUEl1HsfzrDRtkEoMh2ZLBSOT9PzrIl1BR5kbcqOnGen/ANcVTe98sSLGxBJBA6fU/rV2x1xEZI7k5Vm+XIzg4xn/AOvXV2lzJCDG37+zk4POf1/z/SuX8ZaAbKSG/wBPDCE/MwHp3x6d6429aRIzPHKowc5J/wA+tczqN5LNC3mzKVHRWPAOfbvWl4LuUht5pGlQFRxuPH6V2lpq0KWxklkjKsdpGeuf61rW+r3ukqz2jqbE8uGPWsrWvFXhq6DfabN5buTowXjt27VnnxRaWtk48vCAZj4x7j6CsfwlG/i/xhHe3w8y3ibAB+vf34/CvZNc1SLQrC58/AKD9wMcDGM14tFcNfO+pTKcsc/P/If41ahkW5XKkhsE/wD1+KuxuJE2uOVHBJ/z7VZUsrAfLx1GeMelXp5m8vZGMKSM98c+tbFtGEe3c/KCM4IySfwrqnB2xyYLEjaSO3P/ANeqnjaZV8PZGcbeCOn1H6153agRwRtnbv65P8xn61fQ5QOAQcBTjv8ASprWUrIi4XyycEYz6/4Va+0iVxsGFUc9K1LWFXZJd2zJ5+XIx+P0rXQf6OQikgHt24yKkWRmGQCMH1zz7GtfSIkMr+cCQcAD04zXM+JrkyaztDrjGB/n3qKAMAzFl6ZA+vOOKtRSKMlyAhOCCcADjn2p5dgmI+EIByB3x/KpLRDcOCmxQgzx3HrV6Q43oGwSc4Hfrz+lPsrRVLysBvByQxIOfp+FRQN9rluJWwsaDrg456/0pbVjJI3HyMMY6ZP1qZZFDjBzkg4z+GT/APWqzdnailhlSvAHfrWbHGd5ZTkN1LDPGKsqsIU9pD6npTSyliI2HzDnPUdv8ak8sKGwRgjnPGfxqKWPysvIzbM4x0H8+tT2y7YTMzjGNwP+f89aqQfvZ8sQTnGeOn4f5/nU/iaMtoDIxBHcNyCfpXB/ZGW3hU4KgEZz/n/JqFNkYZjHvA546c56f59KEt1Us6BwxGeuB+X51cslmtpSPMIjf15H41tW2h/2bKL+GQFnOOvtn8K2rdRcYdAVYHBKnIP4fhWvahRKOnA5xz1r54/aN1E+TOMYbaOOvHv/AJ718NEmWWdjw284PbrnmnbldTvODjqR+vHHakVdz7WyGP5CmgsNu5RuJ6twCOMHFDYKLgEFu2KahLMUA5PHUdP896Vh8owOfVuh/D/PWlHyKwyPQgil2b/mUYOOMjFIQWUFuo70Kwmfb5hYgfdB/wAP5U4fMFGQCeOByPc+1dOhHZjuC5BB9P8AIpMBSo2jOOTxjpSyABAingDt/DSByQAeXZsZ9/8AOaaTvDHaQDxtwOe/59fwzTcYYqGY/wAQGaQHrlWAXjOD+tRs2X+6FXOOBweB/wDW/KmljnjIyemBnI4HA4pu4cKTy3OOmadZkSa1bCQABnyAO3Ir7X+D8YSyVFG5Rzz6D/8AXXpl+hyyYIHOPTp+lYc1v5kZXGMcAEf0qpJajaFBO4nGeBznirPhy1B8QRsRtUDADNj/AD/9avQLzIkJU7l6kZ6n19OlVrnaCJAAXYjgjp/j+dJeQrcwFFfK9OmOay3twSY3ySG5LHp2xj6VGLOJwVQAsOo759vUf40nkgZUqqls9uD701bVQRk/N26fWn2v+j3IGMEnkgdc9q7HcFtkUBWZs7s9PpUbJujDITkckHJPpUBYo5k+7nr7fX06VBdQhNroFYHsfT1qHagibeDtJwo684/z+dVmdoYy7j923pxjNM+9G1xEFPGMFuR14qlI/m/M+WYccjBP0pUsbu6A8uIgE/M3/wBetSy8KWyRo927bwcncePrkdOo/wAirZudG0hSSFZwONoBwf8A9f8AOqE3i3T13Mi7EYY4GB+FV5vFFqNu2MPuOCOnOPw9e3pUcOtWV9NHDMyop4Ax0+n86iltng1MEszWwYFCR1z1/wA49aTU4/tN7CjcxBfv5xn9P85qKVTEriONAiDO4Hg/T/PeqZuYmXAdg/T2Hf8AWqszxhCJJiY++DjtiqhuI1kCQyBnP3snt/k0z+3J7Jwyrht3BXjBrqLZYPHWjyWrNi+GdpPXp3/KvMtb06/0S5Syv4lhAGFkUcnB4yP89azxqd9pU6tBdMzHluTgVsp4nXUYUt2mdbwkfKT+HT6V6ZewSR+By8RPmKvzkEZ6V5XY6jLNZbbg4Uk5XJPGfWrE08EcZCMrAfoe9QSOAAI3Icc5Hb8P61A97Eif6UAHccZPfFXPCniibTLw2Ur77RskEnj9Onf8/wAvU47ODVNGvY5GGxwdpHIHHr+IrxDSfBesa9rlzpUAP2OFm+fOR7105+BY1K3YfaSJVJLKWzjGPX/PFX9K+Cuk20JS41ErIvUB8gHn86jk+H9hDL5NrcOwH3cg7jXOeJbbUtNgEKEiDkN3/wA/5Fc8uoRQRAGNTIBj5lJOcflmsfV9QVIcSnHnHag6c/lXt3wc8LxWuhzTS4XzB5gc8sO/4VwPj3xNN4p177FG+LawYK55w2D6/hWTcXStJtQDYpGNv3Sf5Cr1owXlSoPrxjnk5z/+qrcb5YqGAJPIIySf8/yq/aKQCMsRjknPfH5da0UBaH5MHnOAvQf5/nWpoty11lGIbZgDjHQ/54rsVSOSGBScS/SsD4l3bJaC3AIIwQp4yOTz+Brz5LkpBDGdxY8bR2H+cVp7ZMKxywCg444/zmtCKQKV3MpZT2HT/OasLy4cPuzg+vvnFWUuLjKxxj5Wz+HY10tkgggYSBQ5+Yk1bgG5WXA3cjkVtwCHTdMup7lvlZSAcd+3NeXpfx311PK4BUMQD7fj9a1xcWdlGZpX4ZuFRvy/Spo3ur4KttGSpzjd069KtJpN7cL5U6gBjgNxnI/z+laUdncqixxZG3nIB5P5UCC4XYp5Un5jii6lDIIIwyPnaR7Z/wDrUXLrbwKu/O44fbjNOhTNsRBgKBnGeR/n1ottxlB2kqD1Ht6fpWlejNupAyGGeeaxTI52qoYZ5P196sfZvs1sG6seeFJ/zzUltgJhj1Xjn9KRnSW4dSn7of8A1/zpsrl7hIoPnQZGOOfqallB/wBWvJXg44xTbeACbcpwM9Qe35UnitFk0gKox1wSMdD6iuStrUx26mTOMemOcH/P+TSuFAI2qQRn6/5FJMq7QSSD9cn60yKVpJFTnB6kZx/n/Cuh09JLiaWFy3lqueeg/L6ir+nEJMbcMCoJ78dR+fWtq0LwsSeTyRnmvkT9pXVtk8iMRv7qB29+fcflXyLboqiRx/HxkEkfT9aeJQ2wxnIA5x/n/Oae/l7VLN0J4H19e1I2CAUAIHPy8UqtuIwfmJ5PSmAkfKFwfbpj/CpHwAcgZ7ccnr3/APrVGpJUAJwOSoHHb07U9Ad4GduRyQetPkyp5IAXuehpqqux+DuJz06+n+FSFPbKMcZyMEeldKyEOuCeDnrx7D/PpSeWB2XJXrnqaQkqcEDjkjqaGGN208tnn35pkmV6ZzjHAzULD52wMbjkD+R/SnEhsFgqktx9Pf8AWmSIysRuypPPOOP8/rUT9sqFIHft2xTcmMN93j1/xqa0KpqNuwZgMqdueDk46f1r7S+DdyrWaHHARRwOD+Vet3Ss7ZYnDH7w5HP6e9Zk0AZTtPTBwCDg9P8APSqDwh3yhJXPT+n+fUUmjMYtci2rkDrnrXdtKkh+c5L9TjHP+HOahY/vMEfJtx82euePbNQxo1uWIJDH5jxnjvUFymJFbOAw5APCj/P9KqXANrOzBRhRjdk/Ke3+f/r1Mds/zrnfjjg88f8A1/SoHTG4sxBXnoCc1WuLj7hUOACCzYyfx/Su604RajZRNGqkqu1iDyD/AJFNmtjZwB0w4IGRjjpUKx+aodSME9DUIQWxeMfPGenqP/r1lzv5cqq6grznOev8h1pwwzNuQtHtxxkjH1rKvXuLZHeAlo+pUcjFaWj2f9owiSVB8vLDHX8KvahqtvowIjIPQYJ5ya5a+1+41NdsI2nJBOMce3+e9Y4t5ZF3zOXk7c5yDzUZgyAGjAU/KCPX1H86jMX2aQyja6HoOwpRdReYGwR2BPaug8Oakt7IYZZN6/dB3cDvVi+3x3TQ4wTzwP8AP+fpWbKZAxBcqVGWwMlhWfeKyhygG3rnd7Vz9wZ2LHlgenOBj1/Kq2+bgAHcuO309KFuXLAu4yBww6D8al0jWZ9O1qO5gkaGMHlSeucZ6fT+Vem+IorXxHpsTSMDcMp2PjBBzXj+rafc6Zd+VKhZgRg9cisSPZdeIY8R+S46Ad/8P/rV794Yn/tzw5faeCPOjXH14rxe8kNlfT2MpO5CWwTyOapecr78TbHX+HuevepBeISqJIMngj+6e+ahv5UmtyrtjBBEg55/w4rn/MlIKIcMTuDE54r134X+JTrelXdjJIBLAmAxPJBH69TXdoo0TSmliXyp3yWbAyw/ya4vU9cv543S1u3WVeeCM/l16d65U+INSsZyZZHnOcMOcnn0/GtvTvGttqcqxXD/AGaYHucZPSui1LTPtOnnLb4SDhicj614p4ksG0q/2uhVHzsc9D39K5tw2tazp1iACHlRSBnOSRX0v8TtWXwF8PoNNtGMd1LGEU4/z618+2c32O0SZQfOnH71ieSSf5UscomkUb1C8EE571uQTCOIFnGck845xVq1lD/Ltxk4GT+Oa3rdWQZ2g8Z9yf8A9Wa0rTbJAWzyOwPvWn4RhDz3Mg3Y9uvf/P412tmwM6YQPhsu2fxrzv4sPLa+IraWFzLZ4ywDE4P/AOr1rkbe+e7ISCEOB93jH1GPwNbUFjqchG2JsZ/u/T+Wa0f7KvwyBoju257881fgtp0UBo+cj8sH8a0bS3ljuN0i7EP4YPuK2IyFlUEksTg8Vs6focuoXCyyExw5w2Dgk9v0rB+ImvJehNC04h2iIWR933Rjn/P1rlYbaW3ljsLCJbiZsb2HIX/OK62DwzZaSiTXkyzXBwTER09P8/Srza3ZgkRxrCVBHBwQO9Iutxorf6RlzzwPT3/GrEOuRXDBncKFwBnkt6Vdg1S3kCu0gLk42txmnqsTT+YFG5gcgEcnoTk//X6VE1suT5sOQ447HH+f51SgWSKZl2fI3JwOvH+FWI9guxCSct1GeOtXb7EUOw7QqH5ecgH6/wCetY0CfNIW64GCT+nX1q1GoDlpW2KOfmHGf8mo41a4d9pC9QWHp+dPmVIognKjOA4+vb/PpU1rKLeJpNod2HHsOaryYQGZ2JaUghTnr/n0rQ02MGNJG2Bj1J469qxfF0vl7LZWJDcggZzXO73aBUJOFyBj0+nekjOQMZYnqMc8d6UqpYuchSTgMMcdqtpEkcR2qVYA4IHFaumbkjLJuYEgfL0zWoI0iv4sAqxOen4fzrSupPsVhLIvD4Yjd97nvXxd8eNNm1ueVgrYU56ZPb8K+YZYH02V4JIysgBwSOp6CnMVViwjUbvlwOaFy4Jxjt6YoBLEckr+WMc/hTnTIZtxzuz7imcD7+C3+z+tCtu7qOnHr/n+tIY8BmYjcAAR6e1CE53lRu7N6j6fiafJngpnA6df1pdi/cYn5McE8duv+e1CJ8rfOMdcDgDr6V0wwQSOCPyBzSsmUIYgeuB0JP0pq43AActyPx7Uzjy8DAzzwPypcAOAQTnoRj1/+vUUjj5fvHdkYLDn/OacRsUsNxB6YPX0/GodpGAx4/ix9PWmSfKqqFwoOTnOOtREAKCV59en0/nSNI0dzA4c4Qg5ByBivrr4HaqWs4txyW/iI6f55r6EkRZAGCDcQBwMAVmzxHAZVbgE5AqqIcsyk4AwRnhR/n/PSq4UW90k6gGPIwR1z/k/yrtY0Wa3SeIs+4AjPJ/z9KgkkeT5eCo+8BzVC+nMTA8tk5wOT0/+tUwVZYlbA9evH+FQPKiACTDIvYc4/wAf8ioobeS6f/R0CYxyRzitEeGrtkEs7kjqVPvRcaTbQxusmckddvP+NUdM1T/hGriSGVmaxkJJJPTPFdysyT26Swus0Z4wMDFZ8ttKz5XAX7xAOMH/AD/niq7qFYqflbHuM/8A1ulVPKEbFJyGRxxgj+f+etVriB4QwVlwOh4wPX61TRJJtoQLyT268ehpb7VbiKEWtorI3Q7f8azl0tsie6ffk8hTyP8ADvULCFciJCVz93qRz6UyWVI1O8jcTzjnPPp+NU72RZlCrlCD8uen86ovK5PzZAGCTycD3P4VRmTcu5GIz1HUn2/z7Vo+CZ86s2OT0OTwfx/T8K7DWYgXM2WAHXcehrn7xADvfG05yuOPb8s1l3SSJ88f3M8EHjsf8/jWXPhyAG5zjnjj8+KzXILkOMdwcjj61BO21QSRg/iV79Kpamoe0LqRsDDkHGPw/DFeo6awm8N2NwjAiNQCR/PtnqKx9UP26Pe8YGzgN2P4VxaW0dp4gWefaXQYXGBgf5xXYeD/ABC2jeJMuQLS4OW56574+g/SqXxo8PS6PqEfiS0QPZ3GM7ATjjr+vtXljSm8Ec0Xflj3Ht+v6VGkzucAg7Mk5x17Zpz3jrEokwYSSAO3oB/9aoEdY5wuTtZc4Xnjmus+D0rtrVyLdy0YI3hWzjp/jXvPjBo08OwSIMRkcE9vT6+nrXkDTiAs7NmUkjAb1/8A1Vm3l8qkNwc5PTJ69q5bWVinckPiYjKkDvn0+tdJ4J+I8uk36adrZaS0fgM35Dmus+ImhSaraR6lEhktcBoiufTmvLPg5pz+IfiYlu42/ZWDN8vYE13H7ROvteeM9O0+MhraCL5xngn/ACcV5s92EJWIN97AIG4H8v8APNNieQyN+9BbpjPA+la0cu5eXAyBweAB1rVsJwZPLVeByMjoe/8AWt62utkmzOAo9cjn3rWinVbMyDlMkNj/AD7V1nheIIpYjhwcDnB966qO4Fna3hjOZpUIU44zxzgV53ofhvUZTdSa/KJomcsoPJI/z+FdFbroOlqPslrjbwRjryMH/Oac+txSB/IChAeNyjjuahGtXMpPmL0yOORTJNXjjdUMeT2x2/KpDf5wjgFOu1epP+RUtvqkUUyySxZA988989//ANVaeq6nqWqaVPFpcnl4XBBHP+f1rzXTFuftrWcKu99I+HfqQc/rXo8MNp4DsDGpSTVLgZ3ddoP+T6VzTXFxfTG5uXJmc5b3P+NRSxPPKXlclc9OxH9e9SRLErBGJGD3PTirosfPXCS47HJwD61cSwb7qTZkVuhPX3q6DfWzJtlVmxkgnjt3rUh1FwBK/wAxb0/zwatm5iuRllVT9MZ/LpR5MSSC4IPmduevPc1X1u9DWytEhZVG1sdqyba/F3CNqDIIC49c/wD66toGuHxKTtXtjOAaswMpjfqiKfmB/i+WlERviAMiEA85wB0xxSRqRlsFVXgLnr6e3pSNH57oEGFyCDngA/5/nWtBGIwFLKGUA8dP8/571x3iCQ3WtRgMu4HkEA44/wDrkVQCkvJgMMnoSOe/WnbVjwwUsCew4z0qeCMyRCWfDKMYORkccVLBA00iow/dH0PX1rYtStvKigtsyGAJwcf59au38ytPFIOOe3b2p9+i3MSx87gMN1/X/PavKvGvgyO6jlmVRlgeCP8APrXyl8SPh8USSZItsyZxx0/WvGkDJIYWBSVDtbfyDT41YEFwApGQSc1L5QB+TOGAJ45PemmRz05289T6+9NXbvKlyfTB+vUfSnbjuAYFRjgfy/z70nzFtxIxn/IzToyoGD65/THXNPTcepJGeRQi7g+CegAJ/wA8U7cNoPUHoRwP8iuhfkAkYQDJ9uen409SRhmbDDgEYyOvpUYzuPzbiVIXnpj0pBj5lAwAQABxkelMlHyhgQxxjgdR+Pt9elRNkKFAUsSQMcbvxpARghstkZ79Ka7Z5DAjgAjvj/61RyKqofMJBJ6dSOv59KYWKrGWPHJKj8ahmkIVSD0xgZ5HOP8AD869++BOv7XiiYkY6/N796+xrUrdWkbDbgDOF+g/z+NRSDcG5GT0B5qiU+Zwqjdnr259zTHhE9tsByx745GaueCri6iS7iuULqR8gxgYrVy5DF/9b1C+vOfpVCSZDA5diR1AHpn/AD/k1Xsbe6vbhorVC1uQNzHp+FdLp/hu3tfnYhnIBI9//r1osLeCNsAKc9B1B9R3rO1DV4VEbQyEsOgrCv8AVJbtSgChz90ehx/n9a5u+jvrqJknVVzkk5+775/z1qlpWv6r4Vu1kjBk08t+9B52j1r1jStc03xHarNYTRux98EHHP8AWm3dvEMeYcMM4KrWXcbwVVsDBwCQOOKqm53F1lxvOev17en/AOqltIlVJLhAcj5geTxVSabdvIT5h03dvzqJrd2gY72zxnJPPp+FU5GliQoU2gAc+vHX/OKqvChkIYkv14P+fSqctq0GGVhzgk8ZH+fas2abY4U7ecDIPv8A/Xqn/q3453Hr17/4VoeFpIY9WY5ZcjADdfb/AArubxRMjbE2hvvcfl/Ksi4hE0cvGwL0VR0IHT9P5Vzk2+OR1bjuCTx/h/nmsa6O5y2FAyfl54FZ9zKqh1LAjGMj734+3+NU3DJMQGJDHkZ96ztWkMkEdohbDtk88Zz1/L/Pr6Yu/T9BsIVdi/lgY9vT8vWs65u3VFhRTgDJI5zx+dc/qMayN9qjOZUxgZJ7VWa/NyluZGwwHPr+Qr1nwrrVl4n0eXw/qgUnZtiL+vPf8vzr5/8AG3hXUPh5rjWtyrHT5iTHIOm0k9/yrnp524lYgRt8y7RyfT+f+eKRr/B+Zl3Nx7GqWo6kmlwlmbMzZA4659vxr2j4baK3gfwHqPiPVMLNdx7oN5Azx2rtbrWDrfwjg1Fsi4J79cDP+FePwaiGBJcFlGDt6HHHH5D8qiur5Zg+xwPL5PT9PWuYnuvPdgSFBHHQAVQfF7AbZ8f3vMHBP0r1v4QePlv3l8LathoQNkTsOSOx5+vatX4V+FT4V+MfiCVgq2rRs0bdz+PpzXkvxB1I3XjW8mkfI81hv5z1/wA/lWDdXWPNkGQqfMBnmtnQ9Gj1HT5NQeYmPaRhScDjpUVuxk3Orqyxk5wea29P1FSg69OBjkiti2vlbC4KqwPPf0Bq+l2yxrbQ58t2BOT3+les6APOsYFj3CGP7zDj8asXt35ZBQjyFGfm/wA+tcpqGtwrKds4z/dJ/wAjvWQ+tTT5UAMM/ez39f8APpUlpfzxDbHtLY5B4z+RqZtbvGi2xKGB43AAen/1+tWbe4l+88YZzgkkdO/9atQSTFxIq5V88gdBj0rcggikhyQnmYx19aitHn06R3x+5Y46dfT+tXrJLXQDca1LErNMMLk5Oa5SK9m1GeW7nPmOxyinnj/9X+FWVXzH85scYPBx6VY86D+NyhHAOc4x7/Wnx/YFTBkAkAJA3dP8806T7GF8xZWAyCSOP17VLAbVlwZXOOOCc/5/wq01q0rhoGV1LAZYHOf85/L60wm9jYnAyTn9akS6vsEsgUL6noKmg1lov3cjE9M8575/litW11q0uVMUpGHHUj19/wAaqG1isJ3ltgGRsjb6Y7/rU6OwJZjkE7iBjH5/561MkU18AvAQnjP8XP8An9athWQKsZCoPYe1NnXzmCRH90fvtnB9qmS2MMLmL5ivce3f25qW+uxoOlPPclS8vyhW4PTH8z+tcLCkiyPLNx5h3KAen/1/env++z5mdnVdvf61Yt1WQB5ThCMj07nP50RglHZSRHnA7YHoDVrTQrmVuhXjBzxWhaRLO4bc21Tkf5/z/KruoOI0RgxOOGI4/kf84qiZ2kC4Od2OMdB9KnnT7VDtZgAVxg9PwP5V498QfB5kSRokLKMgsPy/qBXyL8SvBk2n3DXNvDu2sWOV5/AfWvP7SVrnLnOM447f5zUgHmfJHwe/Pv8A5/KlhwgdRy3Qsxyc/wBeajQtlsM288nvn/Jp6ghjkkfN1xwQOv8An3pobYWVmJzyP8+vSno2FTJzgZyMfyzxSxqJGAI+fAA9fy9aWEk7twIBGSV6j/CkzuJIIyOSBz3610uV3A4+UAdD/Kn5KiTgkZAJJ6H61CPlOwZKrwCB2oKl3UsCzEcEj9KZNkdeXIBHPT0/yaYDtJA+6OcjpTDlnLkHYOQFOKaxCx5AGCM4I/P/AD7VE/zbRuBQnrjk+3vTQd5CDgckk4OTSOV8mRcfMOT1Pr0/X/OK7f4Vam1hqybsfeHfHevunwRqh1CxQ8k4yTnp7VvuoExB+9jvxx06dh1qlOQZ9jDB9Qep+tQNGYiPmALdM8t0rS0WQIGVpFWXGFQnOf8AGrVzK1qnmHasrYXaGxnHpjtTrHQnvmEk4EcY5Hv9BXRxxwaegjhXAI24Wqk92XY7MhehY/549azbi8bzjGhLZPJz19s4B9azbne2dtsCQ23f9etUJbOT5pGYIxPRewqjNCVcMz5U5IGapzNDkxyEG3Y8gHlhWY0T2LNNpc7W4Tkqv+H4V2ugfEa3nVbTUU2FPlMrYwTj3rrJ44rm13WgEyHq4P459cVz93CYN6FNz46nqKm02IS2UoKgZycA8/05qibcNOqIvyAYZiMD/PHallmETGMRk4/i6f571E8LOm0AsOhAJIxVOaEcqMqxGCOMjsOf89KpS27RBs8qcEcdOKyHiVlZ5igx0zwRVYqEjBUYA+7t6D8Kr6NIsWsx+YQsb4UNn/Pv+ter3Ecds8KRspicckccdz7VgXMK21yVGCrnGMYJ/wA8fnWLq0JhAdUXDZwM9a5q8iLYdwEX2+nasO4DK4BzxkbsdP8AP9apBxC7tkgL0JPA/Sjwzpra54lSVt32VepYZ+v8q77VLqK4mkhgcPFbsMHPX/GsWeZpI9zKf7pJ7iseV4Vidgw6ZAIxn8+2K5J72aG4U79y5yNuQB3/AM/Sum0zVUkdJBKIZoPm6/jxXq1rrWj/ABE0o6TrcSGUDaszjnp/jXhnjr4L654WuPtGkudTtQSRGOce3WuDm0jxbJK6jQp4wWwzlfugZ9fpXofw8+FyT3SXOpT/AGmBRvYnny8dj78VpfE7xo/iK8t/DOmHNrYsE2qeGx/+qvSdHQH4cyaNtUvDEGAPXgV822ereT9vhkw0gfAySMfQfXiqtxr72+URi2/n5c46461SuNTWKMgSbXJONv8Aj9aiF2SjFWUEndj0PpV/wpeGTxTps0bFDE2XPIHX0r6g0+YwarPqLDzPNi2lj1/P0r5i+IkzW3jaRZMkSEtg+mehrnru5H7yJuUOeAc5z2Fek/CO6js1msdSQG1uRtViB8mR1xVjX/hZrfgkyXOkFtX0u4ff5iDcFGc4/X9K5W31jy2aK4U2024AKwwR7n9a24dbtrO3zbu09044i4Ofy/wr0f4efDvWfFl6l/q1vJYWEfzAn5civYbmG0tVj0+wdRCgAaQMMH0Oa8q8ZeLlkvTpFjJkRn/WA9eK5r7Q7ziMHJPGc/564q3DI0TrwTjGT05+v4VbaZk+ZD83ovOavadG92mS5Qq2eOeP/wBVdBBbRcSSuCwOMDPP1P8AnrWiJ4oQMHJPA7j61Vyyybw5JbkLngdK04yb7EbcMhPB7j0qdLT+0bU2kykrGvGR04rz2SeSxvWtX3Ha3yr049qmN1K0yq7YRecA9ev/ANarKXe6bzMEY6Edqcp3soJywGADzx/kVOuwOqqMk5GfX/GrSI6EjymIP8Qyf1z05p0d88AJSQogPQH8OMdOlbtnJ9ttmO4gZwWGR+VLDYlk/wBfl/Q9Vqtc2pUNtwznkZ4yah+xZaPOYxjGV5wP8a2dPiWFiJzvA6ZPWrlor3LfMCqr+f8Anj+dT+ZNJME8oKqfKG/vfX8qs4cTbWVs9cY49v8APvU9vbXE7cwbVPPA9fwrVb7NpNu8k0o+RSxVj1+lee6jqNzr12JpgVteiJzxgiopBJImwL8ozhun+egq1FZpDEXc5ZRnBA4/CpDtuGyqlAei98CoOBIbeMkIR6n/ABq0HTzVVQduBuPrz3rWgt8SBwxzt9OcD8qbeTf6Kxw5Ofz/AMisa3lBIAOB1LdOlakEjBuoZMZHPb1/OoNRsheWrIUGDkYAB/z2r53+I3hdIVl3oxRwccY/rXyV4i04aNrjxkhICchcHg+tZjkKDwBGB1ccdKWVVZFkcY9Awzzn9aIZCSW4JC/TtyTTkYNK2TjHUZ5A+n+elKowx446g/h/n/JqVcANkjcMjHt7cfWkyq5Oc89//r08bSGJ5P8AFxg98cfgaR4yoXIxwAc4JNdDhd3zDovQHpikU4CkgZAP8Oef8/56USOCQPmC49BnP0+tNUsFOBkA9vbqKicK4wOSPm68H/CmqQhLAkgYbntz/wDXqN/mbJI2ZOd3TH401lONvBJ6+o9/0qJ3YqNmMnoT3B//AFUyQCPByME4x0/D8s0+OJXRizYxwATjB611PgOzEd+mGDKDyenQ/wCfyr7G+H146wKscilAM8c/5/8A116Yt7DEgOBv6H5fb0qCS7SYqyx7GXGTtxnmqbXKxgu0eDn36fSmyTpbXEE65ycfKOAece1dfY2D6iwnkwq9QCK1Z5THAiJ1xjjnGf8A9VUi5KN82085Ab6VAy+YrGVwsQ+8O/P9KzbzV7OzOI1DMqjkD+n4Vky6reTxlrc7EwTz9P061mEX8jM0z8E/LzwTioHguJTtkY4HQhf8/WoZrVCMsSzAYBU9e9QtaPEjO4yCMDA/z/kVVexiuI2+0LgHkY4Io03V9Y8Oyj7PKfsCcGM54HX/AD9K73RvGOmeIlkhlQxTY289z/8AqxWraxtaO9q0hcMuQ454PTmopUEe6JlYODtBP+AqhMgwkTgnPTB4/wA8+1VsCBgE5YZOPU9P6VAblvNbdhXHUH+Loe/4VVu7mJso+AQSS3+Fc5q0wlB2kGMcDGPyGKy3DMMYBYcHP06f59apXsbzS2jQZ3xsGYqcZGele1aVqtvqeiwEfNMiBC2d2e1VNQtPtEbMDh05UflXL3zs6PHMrGRRwfeuflWSPcrsp68ZxjvzisC6BR5Dj5u556A96wdQGIotpyzPtIPYeo/Wu00q2i0TQtkOC8o3GQHofX60xZooIPLRsOSTkHk/55rKl1VCGUNsZecN+HP61iy6vDDuT7NJMzf8tFXI6f8A6+3rXN6rZasW82GxuBu+ZQEPT/IqlbX17p5L32nXIIAPCEAY7/8A163tL8XDUUBgY28iDG3OGPv+NdLpvxP1/T43tohujQHlhnPFWYvFniHVd0hnt7eAjMhdR064rmdf+Ii22nSaNoaslzI2JZR0z37+ma5PwI3na/Cyk/aw4MnQc/T/AD0r6U0edLe5njlZS1wm0BRnH+favlr4qafL4T8XPGyhUuSXBAyCPf0rj1vle9jtmYAy4CMcjb6Zra1LQZNNJadi5dfvr09f61zVxem0/cqTJO5+UKckZ7Y/CvRfBOjsZ7S5H+scAFe49fbtX0HYI8MMdvNjaxAXnpXzX8ew3h/4iWaXGIoZlyrsePYVyVsVa6Z/OBHaQcBvr+n+HSvQNKukltlhZs7c5x1969R8H+P9Q0KD7Kzo2lKQHjc9fX6V0Dap8KtcdZb3T8XOcHC4U/8A1qiOofDLQZ1urXTR9oU4U4zg9s/pXM/FH9oG+k08aJoAjWSUqg2LnjPSvUL+eXw78ILa9uWZ7+eIFnJyQSPWvCdAYT27XzvuuHOWJ4xWg2qRxFpCAJC3JYYzx79eT/Op21ITooXGHPXgH8qvWjyqQGfg4J56fhXQ2j/IHIUu3Bx+A61djkeQkFmOMfU/jWqBkBn+eRv4sdfx/OrFs7Ha8oAYD8xjjFKrvFKZNwO3GSK21dpII5Ii2XIBYEjjvk1znjXSVE0N5CyfKAME8cjj/CsCB1Yh5CzPnOTViBGdCW27cdT09h/Kp4Y1jwrqzKRyB0Ga0Yo4x0znGfWp3JuEKhcKRhue4/8A1fyqJtFkYbWcbTgkZPI/zmr+kwzw7U5Cd/Q5H+f0rU+zEyDy0wicDJwD+FOhWO1kDsSSTzkYJPt6cUy7haZwQhBLcMwPPp1qTQYBdXLwuQHj6HNOv9TbSp1s3zlhgMp7emaemredscMRkduMd+PzrQjvFljTaVWQ/N6Z6Vpxale7xuj3xHnBGTnj25rndY0vUNRuWuJpWEY5VRxgGquEZBDIVUqcZK96kUCKNdp5K+ueKSNBEC0nzDOQFxjp2/OmGQk4XI3YGcdsf/WppQQoNmN5wNwxngelXrSETFRtbduzgDrW0oW3iaRskZJIxnNY9673ivFCvznnj8eD/ntWeU8kLuTaT94j+L3x+NXVLKilehJ5x3P86uwsrxFDvK7c8HqeeprivHGkC7spMtuIBI4xz7/gK+OPil4eCiSSNMTKc8DtXj9q7OrKvygc9Mkf5xUjGONwGVySM4I7fX/PSjCfewVIA/8Ar5/z2qTYecZ9evSm+Xg7sA56H0p+CHXIIzxnbwf1px5+Y89+TgjjuaUEqcD5j055zQw8zLZw/U5HX866FsOSOme/8qGcZyOVPUn6f5NNLZfByAR2FRyHk4OflBA5/nUYYgDknAwGPQ8n2pGYKxDgjbyOPb1pGBLttOc8YPb8ahdsEEbSM8HPJ9qZu3sBz8vOCOv+RULHa44baBggEAYzz7Vd03QtW8T3UNrZQvtJwGC5z2FfSfww/Z31lBFNfDZCWySSPy96+kNN8D6d4cgi2ykSKMkk8j8P8/hUV7f2lux34yOvvWZfeJLQsYwwUKOoHOf88VRvPGWn2cAkkwyg7eD1x/XgfnXaeDdJN7GmoXuRC+PJU8E/hXYSTY/dDKIvGB7d+e3FZ+W87qTEpPyk+nfFU7u8hTOAS7Nj/wCt9OlZVxNc3JKj7zZAA6ZxVNY3jHzIsjDAJzwR1pGUudzABMkZC/8A16jlVgC5IODty3JP4/hUZ4RiRkN+YNU3zI2MnjPHcZPX9KSRjjaQxYAYAHWqxkdS0pUFBxtHXFQ7lIMj4wpBI7VSmgt7lmeN/JlizsC8E98frXW/D3V7q/kksb0/v04QkZPtknr/APWFdddq8EpV3YNjBIXrmqFyfKXIQeSBnaP/AK1ULmJipKHKDJBYc/5/zise5vBIxULiTPrjnr/n61nTok5UOzAnrn+npzWdPbG3UbG+XHpjjpVAr57puzg45Y8YPT/PvTLO3L3bopQR4GMHJyPb6fyrT8N+If8AhHfGNvaSsv8AZ79XYYAOf6V6lq9iN/2yN2eCUgqE75rmtVtEdA0gRGXBBH+f84rgtYgu7J2OCIc8HOTisy/eKMRkrlpQDjpiud1KJYgGDAHOPxqa28TNEixXLAE5Ck+n9asya/DbW7szb3zhEOMt+lbfhH4Z6j43db7UA1tp2flK8NXqE+j+F/C9utskccsgGCXYE/U/jWNc+Mnj8tksLZok4XOM9OP1xWY3juzuZhHf6VCsTnDHaOBnH51y/jT4caPr+myaz4ZkEWoKu8wrx+WDXk0PiP7OZLS5iVLuDKyE8HIPqaqS6lfeIFS3tXeONTghD1H5981aOmCxQxqpaQclyOSf8msfwJqX9l+OI4MjDuN2cc/5NfS11Nv1C1miwFTDbeox/n+tcD+0X4UbxF4NPiWzj3XNshVsDk4PP0r410rVL3XtS061to2Mqn944X7uD6fnX00/hy51TwqtqVZ7hY8hifmzjn3/AP1V5/4S8CypqE0l5ue5WTCgkHb/APWr3rwN4WlnulSGM+acDBPHbp6DvWv8Y/Eo8HaFFDpTiTxFDtcxgZHsP8/hXALb6B+0F4Hk03xK62njJFzAAccjgYP4d688sv2f/HGjyfZLgR/ZLdsCYvgsAe/5VbvWs/C6/Z0ZzegYITk//WrpPD/h/VfEEweGOXyOhHJBFdxafDLVI13i3XKt3HzD6j/PSrNt4JgcNHqqmEvwNq9D0/8ArVy2u/B3+yJVvLJWnRW8xec4A547+v8Ak17DZ6zaeN/hTqVrESbrS4SGXuCAa+btHvpJNO25KyeYRs9K0obhZBhuPr0PFXbCNWlUZUOOgUfyroobkFkVTnA64wc8fhWxFcMVI3YHB5Ga2ormPCBcg429h2PtWlAwYJk5cZIz9P8AP5VauZJJmVsAY47Zx9fxzTok/g3MXc4I/OukhhKW+1gylegxx6df89Ky/EMRudKZycle5OcHtXG2DmNVABD5yOavo5Z22rxjkLzz/XkfyqzEhyvAwMADr3/z+VakUKlQzDA7DHvVyH5FYDazYzkcEfn61Ygjk8x8ZYj5doOM1Y5wCwAI6n1/yKnl3uirHw56fp3/AM9acdPS4DMzghO2KijkMyMqxqNp+9x/nFW9KswlySOGJy5GOK53xncta6hEsAQlse3OOn6VkmaYGNuVYdQP8fxq1DqN4ZWwAT0B5GOM/wBK2bXxPc206xyRhhkHLCuhttat5XVJD84OFVgQKlm0211Byu4rgYTI5zxjp1rn5LOTS2dbjBjJG3jmkaUu4MZZlPQN/k014otysjqQBn6e9KGMk+wICmOuen+ev5VsrDGnRggJ+Xr/AJ/zxTg7DzPM+VgOO2en/wCqqWhyp9pmk2hlQknAz/nmtC9tYrli6D5ieABn/PX9aypbKSINtyB/dx9Tn+dLBcl2DM7DBwRuz7dadqUIu7V0ZMs6clgBg/rXzN8TNEUyXSBFI5wcDtXybe2x07UplYYXO4joD64/HimYydwHzYOR6dKTfmRTywbOeOT+tSHo45BxjGCSD3pR8jLggYxnHv3pAmIiduT3I5NPBBU4bjHQ88+3+elNj6DglGJwCDjPH5U9ySRggk/niug+UnKgADoS3+fSiQkMyndu68dOOP8AGmOCEIBBbPU9ai3gltwIYjO3OT1/n/n0pJGChmLHsPTFD4C43bScckYP6VFJz93gZ5APH4/jUTMx+YAYxj/CkkZBCzHCNjJ49fr/AJ/Oum+Hfge88bagBD5jRowHl46+lfb/AMPfhloPgvT4ppIUa9IDEEZI4/P867WTX5FBjDCGMc4I5/zxWJqOu+QrZfzW5AYcgk9MH8K5S7uY7iWRzIRn7vPFZklsLkuzMFRVB+bIyfT8KueEPDK+JvFEW+EtpcXDkjgn/P8AWvfJERYlt4wFt7YDAHoKybm9Vbjcp3A8Zxj/AD1qlJK7ZAk25wAVypP+cCqJljikwVyB3wcjPr6VXe/jeUkMFVsd+T/n2qCbUIwoZMyMTwfbtzVSXUp5sLHb/LycKOQDn/69VU+3SYyrKpXdjpxinf2fdzlcblz0APJH+f5U4aXI0e4uMEA5yOD7fjULWMsZZc4UnAYnNRGzkBZ3dmx29v8AJqGTTOEcMMMMBcnn/OO1QTWivIuwneOoJ/Slsbt9B1+C7R8qepByB26V7DMVu7RLmMLunGdu7POOn86zbkIQEZT64PTGOayZ7eSGIAArEe2eg+v5flWRcRRsfnXDoGIIz6Y/Xisqe3Zfu7skAVSmYurIw3Z4/wDrVRmTz/kkbbz1PQjpVCCIxzOS4YgE/r/hVHUrY6hE0YfZKPm3k16X8OvHlrqFqNI1WRUngG2Mv1eui1rSZLffKAWi6jLZxx19q5e72MNki+YCvOR0P864fX9GZJHkjYnPQE9P84/nXPmCMRYlfDk5CY/z/KsS/s/PaQZ+ccgnr9OfzzU/gHw1N408U26/NJY2bgznkgAevHuK+kPEGumyiew01ljtreIjKjIz26fWvnjUNfvdWvJ5VLKsRI+8cZBrDu9d1K2mSRbkhDzt3ZH0rQ0zxjb6lKttdxqrAYJJPTHeuz0bUTo+oJPbt+5JxgZOR7fhXG/HT4drrU1lq2kFrdZiTOwGA2cH8fXpU3w98OQXyrY2sfKLlph1yfTHfgd6n8T6YljqnlBcxn5TgDBJz2/KvGPif4Q8U+HdQtPE/h2xmuooGEkiIPugc16l8OPjbZ+M9MgstWX+zdTUBXEhCsCB6fjXrmi3MNzI2j34WXS7hSTI3Q/pivFrz4VN4H8V391Fo4fTbmQlZwAQoJPpXpmh6SyWU8kZEiMnL46fn+Fc5pWhafHfPdC+Vxv+YnAx14zXU6n41vNJ082nh7SzczyAqLlFxsz/ABZrz2y8G+INWvZLrUY5Xu2Gcvzx34+mKiufCD2d75tsUttQQ4E3TA71ynxDk8fadYNLFrMszk4RBzuH+RXS/BD4K3uu2UXibxNcN5kzBmjf2z3Ne0+IPiN4Q+GkkdnbNE1zgny8jO7nHauCn/athjklWLTwy7uFAyfWt/S/j7oWu4iv7FIpGOAxXgV3Oja1okkZlN3HN5gIEQxzntzx1/z3rOttFbwvdzSWVoTp+oMxlwOn64rwP4haSnh/xVLe2x8vTpiSoA49Pp1NZMZCAMMZkwwHr/n+laEEpHyggYP0rYtpN+EBZio5Kn36Z/pW9p8qjAZuMYwee2a07T98weLnoVwPT/I/zmtu0ZxCW2ZwfmZRVmzlaZGJwecctz1rY023N1KCi/Mp9Pr1/H+VdDKVK/O+MDjtgdv5mq97b7tFuV5bknbjPFedWTKHKgDI5IB+6ema14OJQFA5wBt69f8A69aESAgk4DKM9KuQLzwOp6ngf54qwGVZShOfcZJJ78/j/nFWvMeT5UjBPds/5/zirUMfluHfLlsdf5cfWp3kELBYiTKVzjbk/wCHpTjBLJICGI+bBX1PH+Bpt5MrhIoV5c4ZgcgZ/wD11uadaraRNIcPIq7iQe3rXmXiJ/7R1EXCS4WP+H1I61BGZElVnBKkZ+buPSp7qVpGyuFPXBH5VZgYTQhAqyM3Bbg1NHNGpYPFymNp6YPr/n1rptO1Qfuy3Kr/ABc/p+VbsawXluPNw+c/LnpxnP8An9K5zULGTRt8kQ81JDycHK//AKqrWcMtxIZQu0dTjj0/wrQhEcZJCckkFTz+vX/9fpUytl8KUI6fT3qG/kCwOoI3PxnbnAx+NU7BBbQyKWBDHOTxWrA4IwThhg84wf8A64qcJ9ojw6jPAHHJ7Vj39s0L7kJAHBKjvUSSllkXKkAEHdxj/wDVzXj3xP08tC7gfM5OD1zx/OvjrxtCsGpMdwVx9B79a5kKGc/wk9ef8jOKeuULKQAQOQD3pxwyrtP3jx0JP/1/8/VxGDkg8jpj/Pr/ACqQFtvygMD3HOPwpu0q27BxnHQnv/8AXowoDE47cAdOpxj/AD0p6oyjbhdv94jH5/T+tbyqA4HI5OdowR1pCrEMwICsOB6jqff3phCliAACD3GQP/rZpm7g7flbJxk4x+VMYFT8nbj3zTnc5ChBtzjnGT34z/nrVdlKhQu0ZH5fjTW+dlO0n8MD3/lT9Ps5dVvI7TqM8k9evSvuT4MeCbTwrogvzEiyhf4u3Heuyv8AUY/NNxvG9iSBzgEDj/Cue1HWPtPUnGeB+lYv2p34T+LH3vT600QFs7sHfySO3NLdr5UUMUas2/Cj2zXsfgbQ20Pw2UbiSVAwcDGKvXFxNI6xmTajEkt39T/nms++ure0xGHMjZ6DnaK5+TVpbtmEETfMQOR698U9NOvHj3SyjeeQR19/8/WiPSsgCSQbR3GatRabZ7U8lyXIB5/n+dLK4RmRQrPnAOP1+lKsmSMjLnHrxUm2WXcNyhRgfh+H86jkjk4aR1BB45xkfy9KJOSqk4Cjr1zVIxKFyw5+8So4z6VE9qckEAgfw4OaqTqoUKincxxxx+FVLm3AtSmQJD/D9K73wDq8eoafJatzLDxgcZx2rRnhMZMjHaWORgYwT3/lVGQvHETOQY2P459c1nXunrcxfKSxII2gDI4/+v3rBmgliGyTLqR+JPrXPSXEsl6INoD4xnbjr0qKZSJDG68AZ47ng9j7VSZFtndgCEbk8EbffFZ99CYSszMoyeFGfwH+eaw9XjbzIr6ycrfRY6cev517X8MPiNH4ptTpOpOFv4k2hpBjf/kfyrU1vQHfzDbbVUj8/pXE3YEStFKmx8HD+v49ulchq9nCf3gkJkyAK4rU5dQ1ArZ2VpJ58jY+1AcAHrX0B4A8NwfD3wlOzurajqI5bjO4jnn8f881T8SXI03wqzAsbuZjudRnnpmvHRvghkXaBcS84OBgZ/z+dctey+QzEklgxbPJJ/zxXL6nMRi4RsMh3dR0z1z2/wAa9P8ABeurrGmLIGwYn2sDwc+v/wBavRdQuPO8NPHKpaNk6tjp9a0PhZpFvb2cj2cBkkfglR93FO8X6n4Z8LCSXVCk9xnIQHcRzzmvP/8Ahc9iC9tBp6/2fL8jKy545/TGfzNVfFPgDwh470Ga+8NQm01eFPMJVsAt7H6ivENA8S+NrZrrTZb4vBbOyKynkc4BNey/Df443Wk3I0rxzD9psHIWN9u7bniup8efHfwfZeRpGg2oH2tjG7hQAARWrp/hDR7WxjkgBdbtfMZhJkDPXp710PhqJdItLg2cYbbzz1/lVGzvNXuJp+VB242rxiqMtijtN9sjzKctnPQg1y2maa/ijxEd202Ni3zKVzuwev1/wrv/ABprbaR4euH07EEflYRV7HH+f84r8+E1+51XV9Tk8QPKL/zGMTMxwBn/ADzXV6dGIUW480vkrtb1/wA/1rrLE2txGglB8w4UkV2GkT3FnIVt5XWQ5KkngH/OK9Y8KfEXUdKli03VSZ7Wb5WcY4/l/k1u+P8AwLb+LNHY2jL9nVfMj2n+LA/lXzq9ld6Vdmwu3P2hSfLY9ce9accLIHXLYCkkZzjjtxWvZWs1tEboJ+6+9tzn9Pz/AFrV0yQXmXjbAzyCOueM/pXQWU6JIkUWwDjJAAH+cVpGZ2At4yFQcMcnHQ9R+FaGl3LzXix+W3lE/MT2/wAj9K663dLZmVBu34yR0x/P1q+V8yNSdpUYbI/LgfnUfiJmt/D8oU7Zen0yP/r153pcgWIyOu1n6k8An61pwDgsrE9MAY5xjr+VWY5QpKsuc9QBznH/ANatGIYkwuSW6469OlXoPKiHIDSDrtHrzVqOREYlyu3BHp9P6ik+0yyTbIVwpwNwzhcVpQQLagNJhnbqB36jgflUqF0dsEqM9NvXgf4YqSyt/ObYU3SE8E8Ae9J4l1pPD+meVuLXEoKgA89/8K85tV+V/NQ7pG3YJ4Pr9R/ntVySMsUVWUBSNvzYxUkUqrJtZAFIyP0q4tuPmltME45zyevHanJBIqs04MhOMbegFWliYAsoYx55XrkD1/Sr9pdPEys4OAMHjPNdBDdQ3yPFlQHUEh+3vWZd6XLp82Y3BtxjgdvakEIMiTKRtK85PXj/APV09qnQoS4UgAHpxx/k1j6hKJG2A5I4Df8A6qkjR4129QB2781ciV1XIO1ByAKvIQoLr688kf8A66tXFstyqZAJPRSOen5/hXPSWhtZc5ABbOAODXC+OdL+22zhBmXoT2xivjb4qaI1rJJIsZO3LEAY47YrzG1mIgHHI46jNNy25+zD/P8An/OHEl+c4Ocn0z3pysDnoR14yc9u/wCX51Opwo2ElsfKTzzRwW5OT29KRW3bVHzd8ZHH+cinq5bgMcLgjB6DNbpUDJY8Z/AZ9/zpVGEUtncQT1/lUQy5bZjcASR6f54prEFcAK2AO/X6n8ajfom1zjGTjH5Z/wDr035Y1PJO7npnP+RUYZjJjg89z0+oqMjacsckDHPQg/Wuy+F2mf2l4njwoJBzknPH4fSvteTVZLLTYrFCfKK4bHTp/hXP3FzI2UwyoM4A5qmsDszNnnOQc9P84qxHaMHwAD1xgZxUyQMWHmA4z07jHv8AWrlnaefqVrGR9xssOM/5/wAK9X1vX7WKK3t4iwkCjnOQP19q5+eW+1LAwViJGHPX86jg0YQSFi++RfmPOauC1udxjSJBgcnHJHPP+fX3pZNIuJHLEjYSc8jn/Of1qQaJMRveRjkjA5GPb/PpTH0SONi4kP8Au5OR/nP6VJHY20OJpn3HkqTz71Nvty2/JCdenIGDVbfao4LM4wOmcn8qZItvtYI7YwfvZwO2P5UxlHzbckAD3/z3pojcrjI4JY1VdHIIzyRwM4wB/Wq8sIimGVPHXA6GqrQgqJSORgcD+n8qgtL59G1iG5jBWLI3gDKgZzivU5riLVIo7q2cG3K56c9f/r1TePeGibJkxn5fT8/85rHntzakuScA5A4x1xVNsXZKFB6Y4A78c+9c7qtgkNx5gBVz6cYGPT/P9azL+AxqGHORkjuKy7iOXOUGFA4yOlZUxt4yzSuWAOCF7kj+dYTSJLJvgDsq8hCpH4GqSWWrG6S/tVkgMI3jYME8n8/xr334f+OLfxVpn2W8DJqMA2BWH3ugyfU1salpdjfyMk6pHKh+Yof0rMh+HGmXTtPJOCgIDeY2Plxwf5/rXHeP/HXhjwZoz6RoMcM9+5H7w9U75z/nrXR6RH5/giDVHcySFN7KSCF9P8/4153q/iP+14/IdQI424GcdPr/AJ5rlNYvrf5WSVfkHbucd/SuHvrnzGzI7HP3s9fwrHXSb7XBcrZIGG3AJPJ/+vmrvwvnvtB1NtE1dWSaaQFT2x26/wCfyr3nxTqH9neHjAvJ2YyO3+T/ADrf8K+KI/h78NJNckhMjTg7VByQccV84RTXvi7Vb3WtRkYh5GdY3YnPoP8A61blnbJqMwhhtoy55K45reur5vDdo1lFujuZhh1UAZHWuHtNHFvLMq58yQl2yPUf/Xq6mlJK4i2FmxjcV5xniud8faBHoFpY3jxIGLZyByOa918B3+oSaFbXa73tFUAsf4eO34+leo+HNPN3GtxaDfI33gwxnnn+dXodHm0u5kmmUbnH3UGB0H8sZqnJowvJD5hCo4J7df6VyWh20WgXl/FuO6QkR85J4rB+IcszaKyry3BKJ2Hp718u+JvBVtq8Uk6ALcY3ZHGOvIrlLG31SwmEFwGeJT8rk4B7AfpXXaTPcDE06sqkZXAxj611mm6mys0mQwBBBznt2/KvQ9LuI9QspdwUuCOvBHuPWvVvhxNJPbSWkk5D7SApbg/T9K4HxnoNnc6pIbo7LxDkEDOcd8muZsY5DI8TL8ifLuwBkV3ugW8V9p14pRXVU3DnHbtXnml3bR3F7GCwTzT9fpjt1rqbKYKVKgtnkknFakSmUhc5HpjOa6/TYhbw/Iu6boTn2z/X9TW/bLyqsAzsMtxn8v8APrW1aQNG8QTJyRkEcCuX+IuuwW2pw2UOJGIy0aYxmsp206+tlSYlGjx90EEdf85PpUkGirBCZNLczK2Thv8AP9Kfb3LW7FJo8vjJ46Yq/FdIzqGU4zjOfy7VcilM8oSNWY8jpgCrcNmeFkJU+gPX/OK1I4zGoTauDlc46nqfpTQ6SHZ5m9+zEZzV2zs7i5jPmptHGGHp0rSmvYNCs2efBl6oB94/h26ZrzS4vG1a9e4uSXhB+UEcgcUIgmBRQu0cLjp3FIsPlj5See3BHc8fSpWjTy2DDLk4+YcY96Te9uAqnvnB5zViK5KbnYqwUjPv/wDX5q3FJHMzOjkv0Uf41ZZ2Qt5qkK2M5Occ8Vbgnt55EWGTkHHOcdSOf8+tbdtIbpTBO2SDxnnPJ796zTvEhiwEIOSRg5/PinXRa3QMHAYgZIHT0/z61zrTH7Rgli/bAxj6dqvl2cDbhSvv0P8AM1ehYoqxnYcL25NXYn3KI8gHqOOnFTICrE8kcL0Pt/n86jvot4DHqedvp+lYGr6abq1faPm6bfw//XXy98UNA2xXMRXg/Tr/AJ/nXyuY/st9dQ8AKThQM8YpU3Oc46eoxx9acsZcoCcrnkdj2p0e1SQcEk55PH+cY/WlU/eK5APLA9z3/pTmbrlTxnPPJ9eaT5XViQSccd/8anHRADtwD8uc49f5frW2QdoZRnGOT2PUcfiajKsQGUncpyKiDkKCuQOhIHJHWlKguGBwQM4B/WovM2MQpGWOMZ6jP+AppfbJJlfl6hc+/wDn8qazgup5TjqD3/8ArUxRtU/MGUEnpgZ+v4V2nwmvJYvECiMZAIIGP/r5r7FtoftFjE8i7mAH54z2+n6U94VcZKYPAJPUgD3/AM8VXjt1faAOQBkHkf5wKtR2wQAEFSOeOTjuBUggC4IJBbqoPv1xV7w9YCfVWcyqhxk5Pv712YsLe1ud7x+dGMEs2TgZzzVl0FxIpjcxKQc7SRSJGY1JQlixBDYzz/Snm3uHVmjO1cY5PfvUTSSwN8zFTyDtPUc/jTUunKtmUgfe4XH86j+0RCTcZPujOD61BNNM8oATMannJz+NPjs1kXzFk29DsB/z/n601NOiQ4x0BI7/AIc1K8EYPT1GAODmmeUqKrbsr3A4OQelVnd52PljA3d+ec08WUrLlUJbBx9f8/1pE0Js+bM/HoRkD8/f/PrUl0lZGJdlhCnGOn+elZtzoJZJIWYkHgNg5/z1/StHwRqcmjXEmm3vFr0VyBjPfOOv/wBeu1v7MLJ5gOQxLAg+wrMdDcuoOcjrz1x/k1l31gt237ljC0YyQCBu7jrWRPLIP3TKGI5Mhwax7yMBmCASs+M54I+nr/8AWqG38M6jfu4miaGNmwHI4HtWjZfD3T9PIkvrpJcnlHOT+fpzWsmn+G7eIFIkjJHXAqFtc8OxZjCKwB+bIHPb/P0qGC78Li/NzaPHbyjJ3gAfWtZ5bXU3M1vdI/fk9ef8a4rxl4P8TX5aewunhgPBRW4Of/114fr/AIVntrPF2GS88z5nPOe/4V9H/C1TqnwyuLaXLukeMgZyQMgj34FeJan/AKD51mYWSTzD7kDNcJqLvDJkM2CM9xznn/PtXOXt4SuQuwyY/l71mWHiu40G9TZNi3dhwp6jvXtWh2tn4oihuECtdHkS8cdzyPwrp23X5gtWTzUj4bHHHHNbEWtDTHNhc6f9t0+VdgjbHyds9OMc/nXO+IfgdeWynWNAuDcW8hL/AGVG4Q+mP/11o/CbwRro1V7rUtKe3ijOU8wHnHr+VN1XQ49b8eXEEiGLgrs68/5NY2oeDp9N1LyB86nOJCDjHp/n3roPB3hffqYEkAeMdXx09/avGfjZeS6/43i8M6agmELLuCgE8nnn8q990GztvBngaDTtQl8qSRQShHUgD1rnZfjfe6bbnT9P0p9g485RjA/zmtXwD+0C6an/AGd4gt3FuRn7Q2Dt9Olei6u8Gsj+0dJvBLbEZ+Qg4+teSnXofDPiuHTtSuw818+IkY9yf510HiG1fTr+SG7UyxSrlAeRg/5FeI674ZfS72S4jbfBIdzDGcdaxms4wzu8KtyRnHHvxTNS+yadpDTtGASuFyB1x0+lcx4e1HezmY4jJJxjp9K9L8LTNNNGqfLEPl3E8/54Neu/D6QtrU1vFK7jGCBniue+LurLa6qbE7TdtznPIGBXLaLfhFFvMJMsRuYgkDvnHt616FoCEaberYt5pEZchRwPavKdNuUne/bKiVXJKAYrsdMs2uo4nZfJ74I5I9/8966/TbDzDh+3GSen+ea3org7ljtoyzZwZF/hHr+ldLpVi8iZYlZCAVOcH/8AX/8AXq7qeoJptg0UKhrqRdhIbJUnNcfpPheKN5tR1K486eYlkDHJX6fn/nFbijS7eLbJZqVP8P6cD61Zju7JUVrf5Ez90dvwqx9v0ybiSBDLnDP6H1P44p+bBVVsKVK5IHHb/H/PSnRrZyMTHtQnpgDpTksfLkUGQEEeuPx/nWnFokci+ZLc7AvOVJwasQWmkWezzLmPzAMYL/nxWfq/jW0sFaC1Uu/3VK81xt7Ldau4nu5OF5EZyMioSnmx4I8uMdV54J9/896n+9Edg2t03Zx0/wA5pY4juTcQzjgY/l9MU5oGckANwvQjH8vbmmrbTddvvlif896RhOFK+SSuflU45J/yPzpwUttdG24wSB6/59u9JFfXNvKA0IePjB6g8+n4VdTVojyFaNyOo7GtTTtQSQ+V5u6QYwfX/PNbl0VmiE0SDzRgADo1cxrGoLaW7LOds0g+Xk8cd+a5S0uR5pcsN5OdxOMVq219tKjJJzwPSti3ulIQYZmC5PbH4VrCfy5OW2uw4DGrcWVB5ByeAc5x15qZEWSTbKTg45PH+fSqt1bt5DcMU29Om36V83/FlEMtyjnk8liMZH4V8ZawQuuXKouQXIyetQDKyOEHOBgY/wA+1LFtLEnGcDknjODyKVQdijJ9859e1ORgirwoOc7Qeh55H4CjlupAyB1PGPp+NP8Ak4LgthemOh/wqVZCWWTYwH8I4/r1rXZ22jjjsOn+fyphwo7A44A7/wCcU1zhw3J54PsKTL5BGct94Z+np+FRSsY0UMRtAB+g/wAKTcFOCvI5xjp7e3aoc4YbNwHJx3x+P+fyp6Mfs7jgEenT/OcV7X+znokF7qSzSoMht2NuQDnNfW17pSwoIFBAGAox/kVlPGy7UOTjAOOtMFm3JjbkHBYjP5flQY1QiNxxwMA9aVIBLLGiAbs4Bx2/zz+VbXh3TDbamZLr7w49Mn3OcV119bvaSgrg23XB6gf5FMkhZ0yrhYic8Y6Y6nmmtBM7ZifCgDBLdTVSSTUJH8lCVxj5ugGT/wDqqVLeS3UmbJY4bJ7g0pUXUm1FKIOM9Bn8ulTrpdlDICxMjHJbaff1qyBDHxGvyf3c8nP+FQbIiBjjnBAB9qj2q2GGEP06mq88kcBBbD55AP8AjU0Nk93+8VQIscBjk9elaqWUFvblo1VXHQdzWNe6/Z2KnKq205Vhz/8Ar/GuavPFcs/mNEy5YDg8ZB9/Ssma+vrjAViFwSB0H1P51EtzfRK4M2SOi5GfpR9pluImDnc8fIYHknsa7Lwj43i1EDSrzEVyBhWcjGMd66O801ljYwkNxyVHWsnz4UBSUNvJIBHUf41lz253JCV+8cjPbjp/KpLexsdLQzyNumznpjp7/iar3Gr3N25iTAiAwoUcc/56VjXcjB8yylyTwuf5VgXsfnIyiRlhAPzHH6VhNpyAMyucEjpxj6GsqeyjmYHeyyMegGD+f+etZjajrWiMDZXXyjlQW5PPf8a6TQPjVqWkuq6pmVSOfl6dc13d0vh74o6YywGOO+KFxnHXGarfBzVZdD1O80DUlMQziMycbhg1j/F7w2dH1Z9RVAsMozwMDr/+vivENZsmlTzlGAR3HpXC3yHoC2BkMCOv41x/iZDJCjqSq9QSe/b69a9y+CErpLb28zsYSAPmyAfXP6V1Pxu/tv4fajph09cQX/JIOQM+/wDn3ryvxL8QfFnhsx3B8zy58KDjkZ6f1q3YfFLxzZxIdHu12SESHd6V6n4U+N/i66sHhvZFa4CgKqjqT/Ou08Nxy3N6NY1KM/bpT839Afauw1q0i+1wSsqvBnBGOB/+rNT5t/DHhjUrwqiPIh2D+IDqOetfNXwZgXW/ilfahfMvmnJXdz3PSvY/G+iz392ZbtJHtoyQoHAI6Zrk59LLgx20QEJyAu36e1ZWoeG4Y7f/AElAGfIG0DPPr+f/ANauq+DcV9peovbXRZtNkU4yfywD/nivGfjZo+on4hLqrO6LayhrUegBz/KvV/AXxg0fxhYx6drJEepRxhRMx4Pv/wDWrev4NH/s+WJmiuI3GfNQZx6Y4rzTUrO204FzHnd8qHOcdeevHeuVvtMfW2ktyrG2TkYbvUVl4FjYiCJMDJUgA4X6H25/Kux0HwlfWTJFvXY2Mjv0r1z4f+GxoWpm5ZgXfHOQR9K8/wDjfbxSeLbafI37TjHCk9v8/WuRWCeKWNuXXPVQSAMfzrqvAniN/C3iOOO8I+wX37vHOEJ+tdL4z+C9xZ65BqOiTAWVziRmB6HH+GKhtNKv0cW0kJZ0PVRjHv8Al/KumsLC7kOxlCb/AO8Dg+35V1dppcWmrFB5Xzv3HPc8/oavax4isPCFiHvJo5J5AQqZBx04x/SvOZPGa6hM8zIwYnhqhPiAXHJyc9Bn/IqdNadyFcsQvXnANSR6lGGyBzjGRx/nFS/blMoONzcA49+/6VZW9dmypJxxnsc//qqddTbYNh5yDyf/AK/tWvb6thEyT8pAP4/5NaUN9FMmwSdsgc5x+BrP1LwwuoIZLeV1mUgEZOfzrEFnNpZUSrI23lWLZz+tWjvxvcgIOw71bjcuhQkAKemc/wD6ulLFbuJCQcIcqRz+tPRRGoJXOT0IHH+fyp6LLweAvTA7ngVbjWUb2LqTu2gg89/196jZZBIN4BGORj6HGaSVGTagwD9cYpnkyRYWMB8rk57/AI1Xaxidjn7w56Y7dadHakEtCxSU/wAfr6fpWn4e1G6tL2O3nTzVbjOeBnNcr4usp5dR864z5bNlVPABPash4pI2DcrjjA/wNLbahnIY849D1HP9BV1NUkByrEgdFz24/oPauisdYEqICDlfqfxrfjvRKi9Ouemf51egu9oUsRxzgd/89Pxq5C4YLHyY2zw3uK8I+P8A4NlSJ7+zR/JEY3EA/LxzivgPUWb+3boIdp3MGLHGSD/9eoxneMKTIeTnuPWpQWTGAcdj/wDqpUwRvwc9KcjBIRkMFzye/H+f89wOHJQE5HAX0qTyhtbaVIHfPp/+qnKxjI+bJXH1Jx7/AFrYC7cYBwBgLn/PpTThdw3EE89Oh/8A11GTkbAfmXnn/Ee1NPzANu5HAAGQKa7nJUYHOADkdP8AP86gVQxdiCFxgENxyfX8qTBZ06tjBbj7309e1NlwlpIVGD+I4r6H/ZlvVjdFf5mBI5HIP+c19bagSJYpFDKuztz9P8/pWRc2xbLAgg4JzzVZYiDuDD3OeKelv9om+Td6k+taSfZLBQX2Bzg8nGe/9K5+38Rm38QQKCTE7Y5HTmvW7hUuIoU5JbBYk1m3ELMoWE/KuCdvfH+f1pijygjFyS5GD0+v8qthg20bV2beHU4Ocnn/AD61G+S0SqST0znpnHGe1MeIMj7CFRV4OB7Y4rPRSoKsQ5OQDjPA/wD10mJdhCnGB26den+fWo/PLSlwpDE9D+Y5/Oo5bgzyGKIZmwRgLWvpujLEomu2Bk9Aeg/zz/hVm/1C3soFkLbQB93147/rXH3+qX+rTnylIQnt/IVmy6fI+1rp9xZjtXOc9+n41DLbxLjByQcAL061XlLnaQVEYYYxgj/DHrUJJAYpnJJPJ5P1qHyXTBZckZHpz9e3OKzbiNpvmUFJA25XA74/rj/PWuh8M/EubQmNrrK5s0AUS9T19K9Dg1PQNYtPtdrNG0cmSMDHbnj+lYl8qwsZIhkfw4P/ANeqQt558vNkKQeOo6/p3pl4RHb7IyVkAxkDH5Vj3Fk7QlmBKkZ29j+lY89sRvGWHPXnr1zWTNF9mBQDII5XBIP4fhWJeyMRj+L1HeuY1PduEjEj8fX+VZc43DYqBkIznnPr/PFUo7+98O38d1psziZMEopOCODz1r2Pwj43tvGy211Mix3lngvtA+Y/SvZ9V0q28eeGf3iqZwh249e1fKfiO31LwxqtxY6zAyq2QjdOM8HP1rz/AMTxjIMSMEP8QwMiuAvtLvfE1xbWVpE3yuC+1cfnx719I/DnwhJZR2aFXWZCvDdz/wDXwa7T9oyaK6sPDlq6gzRYGcjJIx/nrWFceE9M8c+EDprxqLyGPIHQ9AOnuf614oPDer+GriSyuo5Wt1YgNjn6j2q5bR3WgX9vqHlbo1AIUjHOf/r19KeFfFNprWkW94jD7TIAroM4x/nvXpemaGbmECNt8EgyxI6H6Vy3j3w1q2r2k1hmNRsIiCt96vnrRdFvvC/iqW2mIF6vO1Dxx7j6npXtFp4/06aCO31tgGQFSMc4FVf+E08J3kM76M3nTxnnaMAcH8//ANfSua0rVrfxPqpa/GyBCdoYYA612MN/ptkVuLbLeUD8pGQT2P1ry/4jSSeNb9JY12x25y5x1+nvn+deQ+J9KVdkcZa3kkIRWU4P5/j/AJxXtXw08OXHhrQ0tNcleSxu13CViSQSOOpruJvDWnyx5jxJZuvyMRuPP9M1j3PhFrVla2i3A/eb/P4/l7U5fDZtyDGPvj5vb/P+FbljoatCTn5snOTz+FdfpentBDEsYcuuARnPHevH/ixi78WwoWwyDIxjJH58VlWMs0TtEsayR/dZiANoNdYPBmmeKLIW8zGN4/nR19fauw8M6prWlWI07VAZNPThZW5yoH/1q3V1fTCUSwUs/AIP5VqR3mjWkXmamVikxlQT3HNZeueKbTTdKl1ONsqoIT0x+H868LmMniLUZ7/UbhyjnMMZBwPoKvxW8cQwoDZ54559D/nvVuONS2PlAY7sjA/z/wDrq/bwJ0GQOwb6f5/KrENm7ACMAHB4zVlbP5QGZQG4wB3zz0qe3WVDhVyDx6ev/wBc1cjhIBJGGP3cH68VMmmnryuDzjgfTPbpQYZ40/dSHj5Qo4/Wrdvqk4dUVsS4wM5P+elaJ1xJk+yXsXJGAx/n/n2rNaHZLIqO3ksem7PXuD+VSIrxmMhQCBwSuM+tXBNM64YYK45K5z+NTCASBTyu1sjJ645/WpRBHNIweUIME56Z/wA4qwLeOQnDsADwBzjikS3jJLKu49/rnihYkABJ4HGOlNP2dQfmLNnqe3v0pHMbqisp2DuT1qCZo4IAEOGxng9B7fh29qfZ3ksK7tgaMDqVycEVR8Vxh2trhzg9ge/U1kPEZGDJHwRhsDAz/n+VV3scqFKHjnLHvVQ2TR+Y20LgHIPGKiDSROGTIPbHAxWvZ64yFNzFvmxjoD2FdHY6qkwjbIATr/j/AJ9a6CK4RhtDA45HOOcdxRrdnF4i8NXdhOoMuwgAL/KvzL+MfheTwr4odDEFJdi23njnOf8A6/v0riGbKrjOzA4IwOlKZNi9MHHAPrj61LGSqMSx56E9z+NPQkht23Gcc+n+e9PdTgpg7uTzzj/OKYjHcC+STgkA/XoPxqZgrAcjd/tDrWzIvc7s5zTWYBTlV3Yx17D/APUaiLbWC8HqcDuen50x2ALFsAsehABz7UxwM9QDnHTpnJ9KQybCcghh1JxjPt6ikBy+0LxjoDjoeaaWWQSqoY4yAeDnn9f59a9O+BGvLp2vLGZG+Ztu0YPfrge9fcmx7u3gnzmLGWHYcVHcs23IYqCOh7+/48cVVP3SiLlycbM85/yf1q5AEtLZnYfvGxjI6jPt24rnNTvWkdmZtoA56Y49/wDPQ1x+uXu1o57ZW85WBIH+cV7p4R1U694biuyP30K7fqcf41rMFkhRlYF34Kjpx04qnJ5U7LBL+7QDrjA/lVcmaxkMb5eJuNxGN3Wp4rhVVsDLYwcDqT+NRGV1IUKVLDsaaoWBzvG5Sffn3NKGDgoQFTjg8H8e1V7toolLBcvJgZJ/A1o6bpkNmiyEK8h5Dk8r/nmk1XWTaL5ShWYjgKPzrmvsst6/nXDBlPVCTxTprsWcRihgBYjbn+v+f6VmEyuu6YqXPGP8MVCyE/MQxOd2Mj+vtiovLCDEgyBxxzjt/Oq86KXOABnnjoPzqnPG20qGwMYyapSCSFURRvZzkYHQf59az57MSDNwFkHcNn3rBWS78LahbzJKz2LOP3Gche1e7DZf6FbXcBycDp3HT+n6VVXcsO/cM4BAxnn9fQc1XkgknzJJHt54J4Gf8mqNzhAQCzuPfkc/59axL2Yjg9OvcYH+Sa5/UJDCDsAOTkdMdP8AP51gXFwrSbXTAPOOuP8AJrntRvQxaOIbyfpnisab99GV80K57HsKzL2YafCF3b7hzhS/bPFdZYacPCD6VK37tNRxub1OOf8APvXq+jeO/wDhCddiXUJFj0a4GIpD05xXrWs+G9G8YWCSNBHcpOu5LgYJAIz1/wA9a8V1z4IMkrxxwM8JPeq2mfCZNEnDiy2zDkAL15716R4V8ETwX/2y+jFvZxoCATjPf8K8Q+LfiG28WeMhaWw32+msQG7OM8c+nP8AKtjwLKLbWRJINqccdm/xH/167z4gS6P4e0Ztcu7FZ7wAFYNv3/Q8/wCea8x1rXrDxLoVrcHTltnmUkIVAPA5H9awfBlneaJqMV2ufsysNydQe/8AXpXpvi343X1t5NpodowQLhtgPJ4/KvHrr4i+NJdS2TXU2+bmPqMf49TW98Opze+LZo9UnWW/OANx4J611PjPwqlm7ySfeIOCB2PSuf8AglpVidX1BLuFQGOFB+leleJPDNrNPFb2lv5Kbhll4Lev1qhqugrDFHbRzbGC5Y+h4/z6VzUVkspllb9zZ2pPmOcAOM+1cZ4a8OJ8RPHEgiTGlWzZEu35SR2/Ovddb0eK+hi0/cpS3GwHtn/P/wCuqOk69baBPFo2pKEt5vlSVh93P513NxpDW8Sm2/0mxcZ8/I9u9UH0aODagdd5529fTirdvYSIjeVEXc9crkD/AD/WpNWvdO8E6dPqN9cRpcSphYjg4yOOnX86+djJN4i1CbUZJHcs+UUjBx1Fd1Y6UTbqiQncwAL46e9dFpekz26IATnHLDjj0x0/GuxMHn2BhlTzMD5u2BVS2tLOIPEtusUyZ5yeTWH4h8Iv4lWJGumjMbD23V5/8Qb4Wk9v4dBIUgEkeoPr9KyIEjgs47fO7yzjqePep4mDK394DOc5/wA9vzq7G6KDgZJH+e/NXUuCrZz0APQj8v5dK0YA0sisSQuB0NXrazeRjh8++e39KvJGkbHcpLdiD1+tWlt3YIQ2043H26VOLf5Bls9gDxipI4GjDDzDuA+UA56fhQYBKFWNcShslk4/SoZIIxkMoZl7rxj61ZtLYeU+SODxn/D6AU23dY3YsCykDHHX6VZR4SuSASvfJJHH0/zmlSZIUYOCCfu4qcSkoIyCTxnB6j3qTgc7lyOST1Pr/OnLGV2DqcZJHb2/rT3tXYbsfLjONvA/zmj7IHYNIcN057UyaCMA7WyAc/j/AIf40xoArEsmMc4JPWrem2j3UrS4KxdNv3c//WqfULOCWVRIQ20fKO35fWsPUdE8uYGMgMclQMe+KyVG12jcFVC8HoaY1uUkOD+7PT0z/kfpVRrRSi5ClenI6iopLBU2mPHIyPl/rUZSS1fKriIdlwevatjTNde3bE2cAjORzj/JrtdE1SC6usjbll5APA4zXxh+1bpEEGp3E4CAk5OBgj8v8818y2uPs5yDuyNxPIAx+gNSj5QOQNpJwRjPTr+dSByF/wBkH16nH/1qQAkbXOQDxz1zUjeXuBT5j9M01Gw3KhlcEE8dPpn6VJIndiSp4B4/GtsHcwODjODj/P0phboSjY6DHQc9c+v+FMeTGAQ2/Pb+dQNIdmW/i6BsjI96Pv8AHVc/SogRk/Kdrehx+NNLyruOQMnHJIP0oJKIEPD53HBwcVu/D55LTxOrJwocHOODz/niv0P8FX7an4aQnnbyRnvj/GtG5jPlq+UwOCMn8/51Rt7fdc7gTs53MT/PH61U1W6Rbd/mGVGADxz2/pXIz/a9RIA3AZ+bGef606LS47RHSXLl8j25roPAWuPo+qf2Y5P2WX5s4A/OvWp4t0jMgKjgKV6f5/8ArVVvrX7QhQth+NpHr78VVFy8aGG5BePjBYcsOnrTWgUbTCAq5O0d8fX8KSObejI4xk4LcZz7470pClQ2VOcjAPUVBIAw3OPlXtjHb0zTUtPNuUAbbGvALnjrjH8vzrR1jVFt4UhiLbjwD1/z3rFNsmBcTlTtGdpIJPT/ABqjcal5rsApZcYHHC9/61WiS4Lb1V1ReTu9c+nXtQ9oFI2nDHHJ5zz6UGNkdHLEgkklTg8j/wCv0qvLGpD7QDxnnHrz+v61UlVIlbJO5TzkcDnrVCSOKQOso3N6g9B/kVRmnKDKjIyASeAOtZlxeM+DtGBx1/DvWFqsr3O9QvMYyMgYzjpXp3we1U6hpU1g74dRwCwJP9PSutkt1jnZXGBHwSevb8O1VnBkY7DmPsB1/wA/hWZcQYUiJWzycjn8a5nUA0oZWyu08H3xiuZvF2SsAQxzkjOcj2/KsLUk8+YKnTaOQcfhXM6iPKk+UqrNnp+H1rJuW852dclgNzfQdeefU1pfDfw03irxyjtEH0yEZkcKSoI/Stv4iSx6pr66bEAtvaMEjccAYGc/r+WKPFUQ8ZeH7HQghzaMrblyP89P1rZ8NfEXX/h75Gn3P73TYFA8tmBYgZHevWfDfxm/4SeQJa6HeRqvLPIhxj6dq6abxJFar58kIVjkkMe+P8/rXh/xK8V/ELxPHLbaEJINK6SeWvzFe+Tx6V5vpMATKSRPDfj5XMgILHp0r0zQ0gSOza4TzDGwOVHHt/n/ACNj406PPqulW+uW0yNYWoBeFT8vH0/z1ryvUoLrxLocUulgJJbcug9qyPCfxGj0WYWGrWj71bDSMOMZ6ivafDmiaP4vtDPpl/bwu2PlYjPP8un61n+O/hrNomraLKkiywu43hAST0HHevM/iRp8vgHxtouq28bEyyqHj6FQcZyPzr6C+I1hbX2gad4m+0pBZR2w3qcDJI4/wrzf9nhLVNa1a91dljhuGP2ZpDgHn1r3W98PJqEryGWOG125RnOAP88V5p4p8XaF4MM4v50umUEIqEZI/WvD9f8AGOrfE7UlsfDmn3FhpJb96WUrvX+RHevdvhp4Wt9A0j7LZxASFeWPBz35/Ot+e3jhiltlDmR2yX/z9azvF2hWd14TuhdjN4sbeW4PevMPA3xT13wpbf2Zqjtc6ehwMDcQOgFdSv7U3gTTryOy1K0kW7c/eYZzjj0qHxD+0tY2kTQaXZyRzXJ/cyFOCD0/z/8AqrzOfU9Y8VXC3euzGXJ+RCSQewrufC2mIy4RBt9SMZ/+vxXo9oi2dg1xMUMaYyhGN30/xqzomt/28CLW3eNU4zt7461ryNMpKpIInxyHXtxSrNabt0t2gbI+9xknv79qafEei2cgM8gmHAGOg45riPid4Rj1i0XxJpbqxjUNjqe/p9K8y0yPzbfeXAkK4O7gitaEfJIOm0dDyBnPar0cKSOD/GvXgnA9MVoQoSADuI4JBPQfgavQI6OiAHLH5jj88Vrw2xbBHDk53dOfX9f0q3BAEbnG4enb1q8qbnztIAHHT/Pep/KjjYBdxzwPSpltw43ZJK4wTz2oa3LfMmQy9xgY98/rVcwmEhtvHA2nnn/OP8mtOzij+xXDyx/Ox4BYfyz9axFsxsLuHEYc9cjjpx+dWTbxrGiqMDOMY/z/AJFXRbxSKMZDds9+aetqyHejjjpnv74+g/lTvs6gfNgEjJPT/PNPW6iUMjqffg8e/wDn2qQXI27VDbc9Ow6ikdpblwmdoyNxAIx/n2pscSWys8zAyjByT3//AF00Wj3soZ2KIDj1JH+f510PmQaZb/aJAvlIuMgf/XrzGPxauo61MdjLCrfLjkGu00rUo7gKZGDqw24Hal1XQRcgPEEBI7f55rBS2ZZCJNu9ecdMnGetRPZRPyRhQO6jPT/P51HHZbjjktjHI6dvrUT2HmKeVLJx7/h61X/stWY5/hAxx0/zxV7SYJoro/ZzgAc5JHUf/X96+eP2prBfL3beXByWX175r5KtVVSQWyQfu+o9eKfJkH5eSR604liEGCc8KAvX8ac2TsVgD7kj145/z0qYlcsAc7eA3pUWRkAtkdsdeOCfWp8HyxsxkkDpyM9frWywAUgLjaM4x156VEQcgHp3VePwzUYPys3ByMkAdf8AP+elR+YT9wFW6/Kc/wCf/rVGAhwAB83bOM/4d6SUjapDKwOcc9PYUxGBlOw8DnJ6en+f6013HlyNuBbu3QEnrz/Wuu+HcXm38bFF2jqTz36/5719s/Da8W3slts4yMHkHGB6V3V5mCNgTgN2Zvpx+tR2zC1snuJA/wA2Mc8muVuI/wC1JpC/3AcgE/e+g/z0oZVUABcKoHT/AD9Kybi5j8w54TjpUVxa3V4qGLckyng46gevP4V6t4J8Rx69YLYzMVubYAZOM5FdCVcFVnA2rz9fwHWq9zAbnciLlAOOM9ifWs6YSWjlwd6cgjqfwp7eVcxkjiYckkYB7dTUBiPlscYbOSp/z/nNMed4cDaCx6ZA/WtbT2MUPzHO7GH6e/4d6y7q7Acs65lyCAOf89ayZil/IPtJKAf3RjP/AOv2qwJhCQLWJHfvuGc9f60pXUXhKTRheePk45/Co2gcx5kcAkHIwfz9qgkt8H+LZ2LHJqOaHltrFSB09TVR4Y871cbjgnI/z0qnPF5bMTgdz9PT/PrWXdzqwcquRx0HPp/Ssi6EgwwjI4J+Y49qy7i3RmLEH5uTxUOg6nP4M8RQ6jC7tZf8tAT/AE9K+iILiy8T2EV/pzK3mYLbTyKptAgYoFJboOOT7VlXNuf3h3d+O9ctqK7FcBOxyTnp61zN8N2I2GJBkY9P8+tc/qFurAFcl1bBK8/561zF8hnKR7gG688dP0rAeO71XUI9G0dWlvJTscqOADwT+te/2OiW/wAJvBf9kRlH1C9Xe7g5Yeoya8duhJdXSbgDvb529Aa9R8F6fFYJJO6Fwqj5mI9uK6Gw8G6HIZPFXiGRE023+by5SeoPUivNvH37WFroiTWPgbSra4jX5VmA644zgfhXm/gf9oPXPHV/Pb6pAkE0PO1eAeevSvUrb4geKrUfabOwSS3TCnAzkf8A6qi8WPp/ii2j1TTAIdQjXM6qenHNZmmeJUs7NzN5ZkHy57rSWXxD08RnTdbuCbOcjCr0H4V6FqUHg/wf4Rmu9PuleS9TMKK30xXD6R4LsvH2gPFqMEVvKTmN+jE9ua4UfDrVPDGsfZV1K5jugSYEV8bh1xXWax44+J+laauqahYmWx0cBg+N24Dj8qz/AAze6r8Wb218V61Bs00vt8sc9xXZ+N/Dnibx1rOneEtMlaLwo2GkcnBGOMAGrPjnwc2l2GnWFjMIY9HHMicGQDGK888VfFLxZ4l0+HQ7XzYrcExrMmdx7dfp/niotC+EctpNb6x4mu3kAXcPMbIPp1+lei3Xi5xaQw6VpkMdtGQN8Yxle/P+f616N8OvGGg6xF9gWVV1YY3KxwSfX9Ku+I1e1uCZBuYNwcduKxdT1e2uNKKPu3gFckdPzrxS+sp5ru4aOHNuhyGYZ4//AFGvD/HOj2Oragt1Eifa4pscdevWvWfE2k+f4K0i+tbRGFmoMjDOePw/yTWj4EtovFlh50ZG0Dlc9B3/AMa9T0DNtHHZeX8y99pBJFdferp1hZSNrN0sMCLnrgniuD1r426DoqPaeHVWVkBBZRwe3b864G++JviLX59zgIMbiB3OB1xT7JrzV3K3N3NEv8W1zk/5/pXQWGmI2xGn8yMc5bJ6Y9f88V6V4aR3LWE7YtWX5VzwcDj8q8u1vTxpHiK+ReYGc7McY7VNFblVWQ5LZyAOSMng4rQgAJzzgA8Y5PHt9K0IjyOOSejdKvwA5XKjBHGf8+/61qxBcAsMegz/AJ/z9KvRJyxGMHuBVsecWDMu+MnkkfiBVn7ONplySyHqB0/+txVrYpWTzDhcYHPfFNjUwD5chSeBtxx29+n86PKkkfzyoVAfunjP4dqfqtwtvbBFU75Axwox+AI5rJhd4UAIwSRg4H+f/wBVWI2Kp82du0Kp7j/61WkBYscYBPGF/wA+lLsWMlo2bcOo6YP079f5U53giYJMys+c4yPz9xU0MQ2q6ghGXr3PqTinrFEzNGo2qDmmSb5CI1TYfUDJ96ZLFHCN7MPNOdoz94+n6VoWFn9swSqqxwCCO3r/APW4rE8fa3b2OnjSID+9fkn+761wkNoscMYOA/IIQ4Pt/jWppt5cWl1lsMF7MB7HvXe6PqkdzGuGyM9MZBpNXsTuE6Ac84Hc81lo4ClVj+YdTwQfX/PSotzJLtyOfUZx/wDXpDBKyMQi+uME8cHrTEtyDkoODjpzj8amsI2jvNo3cjO3Oe/6/nXzd+1XOwgwwJyuM9Oe3+cV8d2sjtAzE/MTg7W6+/8AOp0XyyAfvYx97nPr/n1peM5UAjPIJp4clsttCN3AOTnrUiszq3zDIzkjr0//AF/nTWAQnOQRx6fWpWcuS2DtHGM8H861OF74Qr9P89KCcAueOSCc+3/66ZIQEz93np26UwsJGwMAD26+/X3pJEKtgsA3APqcj8ajDh1/i3cAZPGBimudj7mzgZ/zioio8gtgbiQOmMf5zXbfDyBvt+Qx5xkn7oGf5V9WeDZjYxo3mEKvbHOfrXpkd5JqawqhB2nBHocD8qn1I+fiBei88kHPr7GsWe+trdHjHUHjg/rWE13JfuVjUqoz83IP6/55qxHaxWzbnKu+cbc/d/zzUqT/ADb1QpIOAo5z6U0R3FpdRajbMYnhOWQHr6jr+vvXq2heII9esVcqDOF5jzjpVuWB9gaMfOOSv68/mKrNcvLmGWPEuSOn4ZxWYYTb/Pu53ZIBzk8//XpVuXX52ICYAGT0/A04TtJcwoIt2/gZPT/PFW9a1KGytltUYNOVxxyR7fnVGDTQAs1wxeR1BA/D0/A1NFbwr80kZKE4AI+8PpU1vcRyP5aRDIHOR3/zmnz37q+0qWBX/PSoZdwyxOFc8KBjjp6VAyeadgUiPIHTvUDxLHlME8de2Mf/AKqqPbIAG3gjB4/z35xVO5tA4kAk24GABznNZLadGVJLnjv69ecViXiJGoG4g8/MAOKxby+igQsu4sT3Xrj/APVVKIT6mhWS3b7OSCGK8EcVueBdWu/h5dTLJM09nNg+WSTtFe42kmn+IbZbm2nAd8FlU8g5zVG+0i6t1YopZAe3JrkdTSeN33Qu23ocE81x2p6hsd2e3GVHUg8f4VzN/qFzcyeXaWbygDrtzznpx7f0qpH4H8S+K5Utxpr2luTlp8fd469P84r1Dw74Y0P4SadKxaO/1SRTmb7xDf8A6vauD8U+JZNSkZncyO3KtuztXvXF2shXWbK2VstK3zZPIJPP8q+i/DWj2i2xF0RHHax72GMg4HP8jXzb8ZfiTd+L9dfRdMdodCgO2SMNhWI47fSvFrjT4WuGW1XyVjJwM49f/r1j6G40nxZHPBcETSnJUenfn/PT8/sb4ZXD/wBpwRzgPbSKN6/UfWue+Jlq3gK41O4gUoL8HYmM4z3/AM9K8WsptVkjM92ZAjt9wk8c/wD6q3YdFt7+yHP2hzjI6Y4z/Wu/8P8AgJ5hBcX195kMeGSBm+6eOcflXpcelSWaJJAQgiG4AD9SPwrbufB8nxE0Y3b/AOiXkAOJx1OBnGetcp8JPiNpniaPxD4D8QSIFt2aFZnGBJ2PP+f1rhfBupv8M/H2o6Paq+o6FEWkhgAyM+mPyroLjxZfeONfa6trs6LfW+SlhnaZB2/E157418d6ve+K4NOvJnt4I3AnycblJ719ARWPhbV/C9tFpfltewgOShGc4rzHxdql9eubRpN/kjHl56/59q5nTpr7TdRt4LpmjhlxmNun4/p+teiWXgmaz1ODWNMIV87pCD29O3+RWh4t+PtpplzBbzWYuTEMP3OR1BrmG+PGiTiTzrRIt547CuX1v4q6Je6e9hp9zH9rcFcAgcnI/OuR8M+GpJnlN0nmXUmWjDDJ55r2z4VWcXiPQte0S7X98yssYY9ev9f5V5r8NINS8C/Eifw/Mp+ylipBBAA+n+elej/Ef4s6f4AcaXZQpdXc+cuvLA5714pe67r3iqVpr2/kW3PzeSWJ796sW9nHGV2RsWT+Mj/Pv+VakcrfKIc5B6nkV1OiWjEDPB9+/wDU/wCfrXomiWltFCJMZkxyvTjt0+tdZokJjmLOSTjhc4xXnPxEif8AtWMogJJySMd+9VIxIsaoAxwoODjHtitC2iIIyQPbr3rZtVQnOQWHp6c/41qW8SO5UqGAHLen+elaEUWFJQ/OOPlHIq6luqEFSDkfwnDfrVwhWP3hnHQdD+FTRl1iyFIUdSeMY/l0pwVYflYswY+vbHWpCrTEAjbGP4V6ZHt9KjubWY3kcx+S3UlSvQdfT8P85qvdulxIYyRycIcZz9B3/wD108wogxkkZJ5/HnPr1oeZQuOAT0OAMew/Cl2tsQEEDDZzyeO1PgjYsiKp8tFDF+uecD+lTi2inBdlXd1GTx/njrU32ZnRMPxjsR707CRg4QKcY4P+f8mq80hiY7D5rNx68fnVnTtK3PE820y4GMcD35pvijxLD4asT5OGvZfl8sN8y574ryk20sszXVzIZJ5SWB67AfT/AD3qZ/Ncgq211x0Hv2xVuGaK7WOBzscNuBz36/4/nW1GrWrxlWKqOvqa7HSb9GhSGYBgy88c8d6rahZCKQTL93P4f4f571EYUMSkhSAT09+e1AIDALnODhc9enNN2MWXcvVvlyCCPbH+etT2ULLdBMdutfOn7XtmkVgj4G4jtgHH+SK+IrZvMDNyPm5H+A7DgflUhI3Y+VnGen6/596mHI2oTz04z/noaRAUQqduQckkdqduB5PyhSef8aVfmG48YB/h5PbkfSnqhKMDkhRkbiD7cVr52kkDBz1U8E4xTN21eP4QTnI9f8iowGaE5bGe2ScUsKqWJ3c9hnIprhvmAYnqAucioDjtyOcZ6/jn8/wqMhySOsWOM8H8qZJ8sXzHGeduehx1616Z8MLIvKjjOD3J4x+fvX1No+nBbUAqSRjkdx6V2HhaYWyymTaACQC3c+g9f/11WvdUaa5eOIZPQN171lHSJLl3aZmXd8xUnn8KlS1aA7YsBQcDjFPSzEUuWJ3+pxnNWAGYAryY85/CnlnZwGJ7cn+WO9EbXWk3SXlofnU5kUfxD0H5V6RpniK31uBXgOyRR+8RuCf8mrM7eZ/rcD5uM4IP8v8APFZTYK7iuXJwD0A54pjq4k2sd8fYDjB9qWw3vM7p8uw/KR2pPswkvGuJ2Z5iOnp17fiatMWncLs+UZBK+nNPNm8xARwoA53HGKtmz2dGwx7/AP1qHR3XrnPJyOnSoJY24RumOrDtVdvMkGA/ytgY6+1VWibYw5D+w4H+RVZipLBnU7cEMeQQD1FZFy0cbAgb/wDdP58fjUL2Ekse9AxUDrjg/n7VY0/wxb3YVbmUKVz8u7PHJ6UsugeHraUROsTunK4I54//AFUs0VjM/lwTRRKBjr/XPuKx77wnDOuFu48c4LHjP+f/ANVYUNvr3hdzLp0sjxIclVORjrx6eldNpnxgubVcalbuwXhiVwa6e0+KfhfUFQyKUJ/voDt/H61Xu/HPgNMxy+S20ZKhM9PxrGf4ufDzTv3dpAjOpPyrEBz65rG1b40PfQmPTBDHaFdpAHOMdv0rzbXvHdiquBKJJCfmUcnt/wDXrlD4xiundbXSrnawJ3BOPwrC0XxW83im3hlsZoXyAGZMY/GvqfRFk8RWV/bW03lB4CAQ3XI6A/lXyFqmlXvhfXNR0jVI2SSZ2KSvxkE9fbrXM6irwXBiRi6kn94uf84/xrA8F6IL/wAeMkqb5VOeOoPfmvt74Z6JLLfW3HEShipGK5X9pm/R/EekW0TjEZxKpHUdOfauSgt7aIxiZVMW0MwCcHvzWpd/De41KyfW/D02EjGWhLYPX/61c5H4q1DR54vtFtN58XDqvU9un0HetD/hZ2oalKfsymNsY8sjBHXn9a6XTvE3jO+h/s+2lMMEy4LHjj+tb+i/ACEp/bxvxaTQ7nuCTgPgZOf8968c+HGvtrvxq1u0s932KyVsTvyrEY7mvQ9egj8Radd61plvI3ia0cxrKi8AD2/z9a6HwPofhrxV4UuLrXNkmvQKTKufm3V57BHceG9QefSpJIrdH+aItgsoz271cvtbsvEhF5ZuIbmPCyBzjJ71BrdvLq1lHKpDXEQypU8g56dKvaN8QtX0XSWs5UZ3I2FjnjHH+FefX6w3l089ypLOSSpGcVzd/ptlIjySqUGeGPSuW+HngyDV/G8syM8kcZ+XJ4HbjNfScNtNZX9vOMbYjsIHp+Xua7u70ttE1bSNa0ZfLRiGukH8XrVrX9HtG1WTxPFEsplTBQDnP9DXgmu2FtqmovJJF/pucKr5+WqMmnzxKNoRtvLYHXr/AJ/Kn2m4hTbL5aHsB19eR9TWtBG6hAiMzsc52n8frXaaBod7qADuqqEwBnuTXpmk6MkQySCyDA2joOvQ/h+VdRbslkhubiPMSKQCF7gHk14zrWof2zr1zJbyKYI2OFBzx2H1/wA9auRqFyqghhjoMAD/ADitO2hBQmUHqCByO9a9og3AjJXHAH9a0YWWPhf4B3BOf8etaCRptLD5SOcdj+HtV1W3kDAyAe2OanAiWEbQGckDjP6VKTlguQO7c8j606GJvOOVwvPBGece341sW+m7WaeZlCRAHBB4HUf/AKq4DxP49TVr1LHTY5FjjYB2PGfatTTb621G38lJQJQud445qwNPuiPkZ5EznKjIH41Yjt/OUq5IZeQD0H+f6VaitEhIaRiwPJI5I6d/89RUjThFKLGNme/+f8n6U6PZEN7BmOTnnn/63emxzBo2eAYyevTjPr3/ABpsdrJfTsDJt44I6jmtGz0xLUsWTzJf7xHao9X1610aFsEPcsDsCcbT2+n/ANavOZoJtRuft10+ZCTwT0HpVKa2niO+PJ6kZ5HqKb5gAZSMSMOQR78Y96k8hJ4yI2KSdQc+30rR0y5Vf9HusArkAt3PY+3at6OIxEuo+RRzsPJPUfrW5b3YvbZopAVjQEY6GqSo6n5/uDp09PWneQq8lAO5JH51YdlkVcg5429MdMVb01M3SgnIVcr9K+T/ANsHWImhaEAmQBlXbzzz+XavjSzO618xxhyeB7f5xVgE7RwS5A5PQ/T8KUvuAzkDGfXNOZslgP4QCeOP509RlR8pBGM84Gf8aXaCVyPlbng45+n9akU/KVzuA5+VeRWoylsAgfLzleOODTAG24bAweTu/wA9qiRsZIxuZjtJz/nvRGzbty5AzxnmmyL7Fd3Azzgg/So9qhth3bgAfm7imZLAnJweBgc/56VDJHuiPUMf7qnnPSvavhGiGG2cEKHYcnIyPWvqzTYU+xqMZGCSwHIOOOPxFWLOwMjyIzEqwzn1qx9hhsMI4XJyMnqeo/oaa0Ib5lBIx3/+vTAkYDqMFsdSO9IiL9wMxOACex+n0oAPyEgKDxwORTtyo2SMkYPA461GzEuTgMpADj0/H8qzd13a3X2zT/8AXBssq9P/ANddvo/jK31aRYtQIivMY2qQVzgcY/z0reuTCWxKBtbkHqP8O/WqU4ZkZIiXYKcNkZ/X3pdJu5S0owuY84CnH8vw/WiKGP7Q0sh/e4xjsOf/AK9W0uIl5QfN19gf5U9tjOGeQg9VH4/p6UGSNZMliBg8kdfbnpSPI/lnJYNt/A+1RRyzSEBejHGRyBjH+NRN5zR5kABUkHHX0/kf5VUur12VnJXYPkOCOazSs17Ji3wV6YAz9f8APtVryrfTot1y+ZCv8WDz6fpVCfV5pzttU2Kn4cZ61k30l02AkjAk9vTHU/hWPPA8W9vNdZM4Y+v+cVzl2JNxRpXVRwSH5/Ssy5uLm1mVEvJdvT7wGOav6b8RNX0hxHcRCW0Pyl2BOB6kfnxXV2cuneK7My6asJuB95cc5+vesS+8M20kM6MfIdfvlBjJzniuVbwxbGJkiuGYjJOeSD781zsmjWKAzOV8tcg54z71Q0/wbqni6+8jw8shhBw5Of8AJr2/wt+zTo9iseoeIbstdkZZc9+c9a6vW7nwd4Tg+y2trayyJxyAenYn865a4Xwx4liAkitre6A4ZCPWqkMuo+HHEyyD7HHyrITzgeo+lbd3oHhf456HJa32y21+MHawOGPHBOOv9K+fvFf7P3j/AMKq1rpkK3lu+QkikH1wP5V2XwQ/Z81zw/eyatrlqy3c4OFdeAfWvoNjo3wt0a713XrmGFEGM/yA96+KNQ8c3fxF8e6nql2HGmbybQnoQM46966iC4llm2spIYYDf413fgnVdQ0a6jWAMbZmIaMjg/5/pXpmo6LoviDSptYtbVGuIFzJHjPzf59q8o1nw5HpFvH4phijVpflaFOoH+RWtYeII5bFZ44WWAKHZwP8/wCfxrGOqeIfi1qAsLK7mtdBssfaGTgsM9/bFdL47+H+ieBfBb6h4QCyX7KBPLGwZyOAT7VV+Cni200nwVqN68CSSNuEnmL1655/D/8AVXPa3oc2kag/iXw7P5kN8N1xDu+7kZ6elaVjZWPiyDz7eTbdEgPHjHOPb/P51heJ/h+0LeesmyfPKg4zXFXWr6npUoSFZCynk4yD/wDXpZ/EGu3C75rQCDoGI+6c1ialr5szuulYPglQoJ7cVySP4t8bxXUi2jwaTExHmEYyP71e1fBbw1Y+HrU3S75LiT+M8kfSvVL7R/LT7X0DEE5wM8jNdlNEk2mWeG3hVG9cf5/OuavfFSeD7hXnQPaytggjIAPU810EngXw7450tr/S5Y8yjLEMOGx3rib34H6zahmi2SWwOQ3Ge/4/lVC1+Hs9jMImiO0YHA7Htx9a6bTfCxhCRxQbiGznGPxzXU2OiT3Mfl2sYUKMNtU/57+9dDZaVFpkUbAhs9cn0ArmfF2oa1ITZW8Y/s+Xq47euK4Y+Crm3El3o/72Y4ZuM4/yfrVS2vGtT5d9C63QJGCOOv0/zzW5BukYSptHGCCeenety3tsKr5UxnpgA5FX/tEUropJ3AhSD0x9asxqQMRuCCPzHb1qzErIoDYDA9euOMVcto0hjc7iXY4xnP0rRs7JpzlkAYgkbvTnn8v61cu7ux0a3El46oyglNvJJ/D3rjb/AMYza1O0MWVt8YO0cHnv7e1RR6Po15GYSu13zvZQOp78VkXng2/sHlOlyEl/4h3PPT9KLLxnrGgqYdShJRSMMw+91457V12meLNH1xAJG8rjdgDB/wAjitVdKlnkabT5UkgbH3jxUh0zUd2HVdmc8fTv9KE06/hbaIsoOOOw9cGp4tLmmXIXHzZ7AVedLXT7TdcSKgQZOW5GOnWuU1LxrFAhj05TJI+B8w61yeyd5WuZ8u8mTyMhOnT86lMuYtvAB9Mn/PShHCghh19vX/OKZPaGUAxckj5dvfuapkyR5Rtw28Z6Y78/pV2OdJgI2KiX1HB+ma2dOvGhb7PPkxngMOn09q3YkUSl1+6fm6+1F5KwwwXHQeoPNKJMquMhj0zjBGMVMihfk29e3QfX+dXbECCKe6kGFRf19etfnV+0t4m/tzxheQg52OcAkY/z1rxlWkRcBhsIzjHP+ealGFzkjb1yRjPI/WlVRKrZ4Axz0yfSpvlUqrAHJ545PX/GlYBtpUcsOh7c/lRGdpzuznqT79ady75ycjpj6/5/+tWmvHHGTkg57Y9PwxTSdqlT9wnBIPB6UwZAJAbB/Dj1pY1Z1VkPTnaO+OMf561DM7AoTjcRgA9f84pC3zhh9wDGCM5/z/SoJMZ/hKgnr0PXn/P61HMB5cjZUhuh9K9T+EN+IpYomZc7uh9DX2XoFystkgfOCoOT7DscVqWtsZ5SF389O9V7xfLuGWTqRjI5x+n4UoIdFMYBC9QBj6/oahc4UsSBnsabD5aEZHyjiklZZA208Z4APXHf6UhjVUXP3R/d49KqyQtu3nPlDgcnn/IpGZ4lYgEbTgZwMDPT86rS2UUpWRS0c+MFjwT0x9OtXrLxVd6S6wzobs8jpnH1966ey8RWWpqs7ziFs/6vjI/Xryf8itKDfa3UE8Ss8ZILgHP1x/L/APXW5dJHN++WJUBwATgev+fxqsEif5SgBGRnHapDCiY2JudcsAeOn+f0qQsrIqsApB6jpx6/5/rUDRpCM5JyvQdDzx7VDLcSGJtqKnr9cGsu+1AlVTftlGMhj26f0rKlnuL6YW6puhyGDLwBg1qX0tv4ehRLbDSuQDjr/nmsXyJb6Y3Ey4XrswSKlks9mHBEe0cDoP0rNv5VQlRjPckHJOa5m8uJUf5nOSP09P51zlw88l1vWM4HO3H1H9Kr3ibQZCARjoTjNZk+bmKXnKAEFSOi96yLfWLvw1dm804sm04eNT+v6DrXtovIPFegQ6jaJ/pKL/pCDrkdefwrkpdJRBcXatsxliuMnjqf51leC/Atz471ZkIkj09Dh5Dx3/Wvb9V1zw98LNFNvYwxi4jTAwoy59fevn3xN8TPEHjS7ePzHtIM/KRgYrg7iK/LyG51JpGGSWLn+dZzR6jA7Mt9JtABVjJ/n3//AFVveG/itqHhm6SHVInv7OX5D5gztHHP+fwrsNUllaKPxT4ZuTG6NuZU4Kn0ro/Dn7U17aQJbaxphnmHHnDgmrfiD9rqDSrWWS30KWY7MryflPvXx58R/i74l+I/isvq99LFpTMMWW7jHp+tegaA9pBbWj+WsVuuMYXCmu+sZYZZFmhKzAYGPfv/AJ963LrV2dESH90/AIB65P4f5FdRH49TwR4Zmg8sSXF0uMcHOR6fnxXnek+IL+5dZdRDyWsjErbE8Lzx9OteweDvEugaZaNa6jZRxW80R4I6e/8ASvN9P8UW+n69rFtpcn2azvHYFV7jg9fzrUl8RpoVglpMwnhu/lIY5AOcZJP+ea6vRfh1Zy6Sbe0m8qzuss/sT/PvWbJ8PZ9BM8NtqBns2G4r2xzx+tcRrXgrWPD0h1jTWKQA7goPUj2/z3+la3hPTda8dQHUNU3WkNuCPmH3vr/n9K6jTrfQLZ5LG4RZZG+7KQMj8/5//Wrn734c6n4i1J7a2iaPTl4Sbb8ufT9f0rS0z4O6NozLLqTC+wSxQkH/ADx/nvWV4psYteuodF0KzFjZsQsrKgCr6/zrpbW+8O+A9Ht9C2Ce5h+cyY5/z/n2qGX4teG72eOzuriC3fbhVzz/APqr0rwomla/p0o0++WfcPlXd0zXn/jbSF0uG6iukE5YHy427cdMfSvGPDOqa54XuXk06+kIMjEWwbIHP1r2/wAK+ItesrePUPFuoSWMEnzRxvwCM5/lXR2/xa8MXFy8ctzCcDBYnOeamufi54Ut3L28sSEc5DDP5Vy+ofHiGwkH9n2wcMDkr0FUoPjLc3kmZrYIrHnI4x6f56V2uleLrTUXIMocN/B1x3/rWkl1Hvd4IzGFJO0AHd9amgtdK1lwtxarG4A+c8YPWsl/h7Z3EuE1YQgHgK2OKsf8K9vYyWtbkzxZOGL/AJ4q9F4UvUjjhNuSy5+fPrxWlbeG72NQM8EDK9MfnVyz8NyAnzflXdzzVqa20zSl827ukiUHoWA6dv8AGuK8R/E+2tblbfTVSUcqJE4xXB3Oqz6hcPNeTO6ONyx9Bntwav2/iS3tI2hjjA3HnA6fT8/0q1H4hht8hUUs3RuuOcVv6b4uRIwRcqMgfL3Ht6VpR6xpWqOY7y3RwcDeR+dYl54HsbqQvYyLFGw555H4Z/Sqg07xF4fJFpdu8Stz2zWjZ+O9ZtGAuYWO71Hf6f56+9X2+Id/JzHaDHU/KcfQ1Xu/G+pXEaxw27Jn+KsS4XUL93+03rOg/wCWZYZ/+tU0MccDBdhDZxnv/nitKJQVbzECsOTkd/X9Ka8CKQOmfb/PfiopLRHkHOCcnO3/AD3/AJGopNPliyqnIxxgcnvzVR/ugOpLNxuHNQ3SGAkxDLnnzBgY4/n0q/YahBKgglDeaRgEjPP5cetdJaSPb/ut5Kt8pPcitSXa1ruByWPzDnjNQxBjGMFd4O498f5+lWbYlRlh8r4+YdAevFY3xI8Sw+F/B94ZHHmMhK8gD3/rX5e+K9YbWPFNzcB9ymRmxzzz3P0rNORKByMDGM49qVgAeu3n7ueSakUKcKwyACRgcD14/CnAqfnDFCRjI4x0FDZGMnrnoO/0p0caEk4BIzhu4pytvIC8KRwTWhIRg/KCQfTHB96Y4B3BzgEfw/0pq5BbjKZ+XAx/9bvT3+71HPHIHr0/lUEp2qDuI2cUwHdtRRub7uB1xnH9ajMQySR16YGM8f8A1jSn5iqquccBsc/1rpfh5qS2Wrxo0hB3evBxX2n8PdXW4sNh+fjGP89a7/TMRTNvBBc5Gf16/wD1qvanZpdwNHty2Mbifx/xrCNs9hg/KyY6e2ap+SzEljgNjt09elWWjEZ5GfQED/PU1DtJ+dTgn17/AIf56U1ykOAcnjr7/wCfSmvKjgnBK8nnFNYGFuoC553VVCC9nEUULh0Y5cDr/nFasOllFKyRux7t156YzVHVtLtYwZ1YrPnODxz7/wCe1Y9t4p1HQdYsoJrgyWchGfmzx0x/nivb1leW2W4jYfZTyDnrnr71DLEoUOwPl9ACfU/4/wCelV3Vo496HOPvZxzSrcKI3dhh1zkZzn2pkk6OZGQlDkgDPcE8fzNVb7UGTHILsBjbyRWHOwjj3SZYnv8AePr/AJNX7AC2sWkdwOflHcnH5jqazYV+0SO8qA56ZGQv61PI7wqEXIGec8A+tJcxtNCqptV25GT+lYBidEwQSw4wMk/54rInUb/m3AEEkkcdcdf/ANVU7uCBGykZ6ZDe2Tz9KyLyJX+8Aq9MgY69KybiBYUbykI3AjI9Tx+VYXlJEkjMMnsT0H+ePyrT+HHiKbw/qUti+Cl+cYPYHtz2/wAK7G90+41fX4NJ08EyyH964HGP5V6fqVzYfDDwqljaoPtUidFxuyep/wDr14tq1pca25vdRaQ/880Lf0rmdWheRAAoC4+nSubuEURu7LiV/uhm98YFZl1bSCP5gMt35rS0OPTtZik01lEU4UgsSPmPSrOjz3fgXV5NPvEZtNfOY2Gc+47VoNpUDXc0ixGOO5yUUrz9OnrWto/w7bxDItpa2+6R+23IXPc/hzXpVp+z/wDDzwhbrqPieKC6u1GQCBx+Hf6+1Esnwz1IrDaaXttocgqqYH5VyXjPwTa6dbDWPDQ2WhP+pY9v/wBWa5OGWEJ9ruGUbV5VuMn3rAuNXn1u5kkZiEtzlVzyTW/o1otxG91Ox2qCVXrjA/lxXa+E4rPWvDN/JfRGe4RiEVOv0osfh/b6Fp0uqXllKxmBMY28jP0+teXa15l9dv5uY405CEYIwc49/wD69egab45lg8Im3haTanHB5Ixj/I96juNc1VbO3uLWUPbkZYE8n/OKqp4t1XWLmwsWYrA0gUDHIwcV694zupfD+jWdotqxikj+Z41yDx3rxXWo31G6t7PTI5ftc3/LQAgDP+RX0BpN3deF/AUNhfPvvAnzHOG9815tqXiDEslz5uVXqoPINcbZeLJrKe4wjB7glQzKeM/59e1dJN4LWfw5/bBjkknfJLdsZz1//VXhHjjwRZaqX1GBpftsXOBjIP06Z4qDwH4v8Q+DNf0pLe6ZYGdRJG7Eg8ivsfxfqVprHhY6gsZW48kEgjkn/DJ/U1418OLGy0kXnizWEX7FbFtiEZAb6d6838U+Mde+JPiCea/m8rR1fFsicDb2qomn2i/uxkgZz/EB/jWhHpNgkin5ySTke3atewht4HXy1XkYyw64rpbXaXIIAUj+IDBH+Fb1nAsbA2x+cnGB3z2+n+FdZpmuywCMX4Z4+mOmf8/411VvfJdoZ7ZxHGoyVB5qybG11lnhjLxz42qT6/WuF8Qt8R/h+0lxZ3IudMHIVjnAz/8AXpdL+N2tXFqs8ypuU4ZAMnNWh8X9YmG4KqkcYBHXA4/OqN98SfEV/ARDMiHnqcFvTn8K47T7rWfFOqSR6ldOYIhk4OP5VrmW3YsYVOxc5LDJGKmjKynEgGCPXr/nirKKgVEKjJznj71TCBBwhyg6DPK+n4VKdLiKEI/PQn+X+RUghkX5QTgADP0/xrZsL6RAyecTG3Ttz7D0rdttaurRNjrvixg5547c1cgaz1NUGESZhgYHTn/9VVrvTLqzVnTDwAZwvQ//AF6rkCWPEKgepxzjntQ9mOHJAfPQL6UxEJwoztXpu6dCfX2qdEyRxgjhu/btn8atR2yzqAHUoe/6VE1oyyl4xgAHp057/wAqaVaNz5h+Tk/Kep4H/wBaqxiV9wyAc8EA8n+VV9oizhF5xkkAgjjp+dZU1sIpjMinOThduf8APfn2ra07VhcFEkY+acde4z14/lXYRn93tXLLt9M5P+e31qKxkeOZgBzzgDoPSrgdISjSjMUZHOK+d/2jdXudSUwWsjCBQfukgE+n8/0r4Wkj+y386sC0rnPPNPZA2HIy+cgjJ578d6REYEM3J9/b/wCvUuW3KDjnkDtn9af0JGdwOSTj6f40qEM7O6jI7YPPH+TTjjGeCR0x0FOAwAuTlfvHt+dX8kjB6kcE9s0wNtZWwDj0zx/n2qHPz8uTkeh4/wA4qZjkZyQBkEg8n8PxqJ3BTBHIAxlRz9Pf/wCvUJj4wSN3rnPakERLfLjkcL06U0MVwxU7cc8DpxTWuZLK7SaHKkNlv9r8/wA/wr6i+EfjCOJbcCUFB15wBxxxX0dZXf2iCK7BUbQrfhntXTWt1Fe24fgEnBI9e/asnUbNkJlAPkqevT8z64zWXNAkqZUADGOQRn/P+eajUSRHLL8gzj6+v4/h+FOlaF2P8LY5AOR6Y/OoJbZJ3xuOT/CT+lK1hJEm50zHt5AIx68fnTYLObVZiqf6gHll/wA+9dNb6XFYw7RGqqVB+Ydv8Kw9a1xbOM21uqNMDnOP8/5NcfdPdajKFx8+ASO30P8Anms27soDC8cku+9Xgc8A56dPSvTvhV4sh1qyk0G4ZftNsp+Vjk13Rg8ppDlgkfAyM56//Xqmh3zNLGvQ8kDjp/npUUyBiHQBTnkHt+lV5Yo7nO8cjoMgDOKqGDyH2ycknILceuR/9aqxtPtDLuyB0x6+9WbqHfIkB+5kAg9+KVooggWNQVjyMZ9vT8KSUxJF+8yMA7CDx0qhcXP2jCJ90HB3dQa5fV9XvLS5jto4VfeeTtB/yfaobr/WRvIvzkk4J5xx0qrdlWg3YBb73Tn/APX9K566VDxlTtPIx93/AD1rKuY2yHYkqcAYP+fasW7iMyKxXO1uQeeaxHMi3tuYFK3MRGzH972P419NeBNPXSNDXXbmMtfSr0PUcda53Wo7rWNSOo3fzNnCI3T2+n/165+6gLSMSuMjgYGR7D8qw7/TIWDMhBYg5HrzXKX+lcllyQTkcf5/OsG9tpInAfbg8cdfwrmtduHgmtbiwLC6tWEjleDgc498/wCNey3xg8feEbXxhZxqXscI0YHUjH9a6SHw+L/w5YalIAl2RujUD8eldJq3jC0+EfgiXXrtFfWLsbUhyODjivkOP4n+INS8YSah4nuHSyupPkiZztwc46HHrXuXgjVbBdQgmCx/ZZugxz+PFeo+JfDYt9Ou9Ws3MlkYiWTqpAHbjrxXyAfFUGp3V9Gk+EicqyZ4JBPFdv8ADfwfrfjubbpNuVtoSDJIw7f4f4V3esfDHxDodu7RIrJt+cL29eKk8C+L5PBtq8S26zzFhuVhnvn29f8AOa9Vk+JK67paeXBEzuCHQ9ge3r7Zrzfx38PZdQ0mTVrEN9rY/cXgjnp/n2rx7SPEcOlySaVrUTpM3yhcdecf5/rXWWj3EMTG2SRrR1+UE8Hr0+lYTXN9qOowppsEhu4mDDYvGQcjn/PSvctI+JOsXHh82/i/TUjES7VZR82MYzn16VwkXjvThrJOlwlnU8swwVPXGTXWav4gu7vTEnkfIbAGT+n8688v7gqu8MCX/hLcVwnjbxjbeHdJeGT/AI/5/wDVKh6H2/SvYv2cPi9bazox8N+KwkMknEZfgN/nJrsvFPwOvIbye70by5oZTkRkevT+f61zPhz9m25fWYte8RyxwQ2p3mMNj5RzmovGvjWOfULm101l/suJAo2/xYzWddac+s/BHVp7IjCsS3PH4CvFtHhLWFrCQVaLglWOf84NbccZIXdnnAOSATjBq8i+Y5z0IwWyeBWlbWuGDBDkYOeOv/166O2hYRrkkx9ASP5/lWzYZG3k7ST0I4FdFp/lTKuTlGbkn07da1oLNUfdHIwjHIUnv16VtwSGdY1bKyLzuTjccf8A162tO1tpGOmXsZliY7QXzg+9eVfEPwbJ4e1AahYIptXO5kDZCCsOxkS/RJo1VFVfmUnjOf8AP51bubM3dnNPjYU5Cr1qvpUX2eN5EBEjZVs9qmSCSNjGm3a7ZJHY+tTpGY8KxwSBkdSPSryxoCJFRsZ4yTn6flVhIRIRt6dgePp06VaRJECAMQc4z3H+f61bSJWAaViAOmeAc1JHYFMsjAKCCMgdPb0q3a3TxSYYBo8cEjP+f/1VelgMjLcwlgynAXd3q/p3iFYU8i+yoPygMM8fT6CtHUtOjlBurYqCRnaBke+efes+ORjGokG0tnOOnNKkIypBJ3DPXt2PXmoo0Cl+oyPY/wCe1WIYn80hT90An0+nv0q7HblsYKnnOCMZ9P1qv5ChtuB16e9RTQKuSQD8wzj88VVa3/hUHjnHQYx61VuLTeMZwcE5z+dZE9g9sgkhDCQc8jjP8q6zR9Yje0aCc7ZBkDdzxWrpGGdw7Hae5GPX17YrM1rWEglNruyp4Jx36V5V8Q9OintJJi2TgYzxx/j1r4n8eWL2WsKdhwTjqOPrz+P4Vht+8c8bgOgP6UqqBHwqfLjp/LH0poRst1H1Gc/55qSNfQDaCTk4J/z/AFpAGbna20Enkf41LAqs+ZFbaBt469eefxpxXn7wwo7n+dTscnJClj6Hr+FOcgHj5cgYJpmBtUqMdcdfTrz9f0p23D4I5x055PNQbcMMjBAwSRj9Ka4/hHIz1xj6n+dMZzllBJBA/Tj8v6U0EmNsKBk5BHvQ5MimIBGkxkeo711PgTxHJo+pJbT42bhyW4wK+wPAPjOK9tI7bOEccZA9un5H1r0zTdTS3nW3l+WL2bJ5PUj8K6K7haLC5Jgfvwcjj+dY2o6eLZUdOEHoOMAVliUhNjsCOAMk5J7fjilKjaShB4xx3/zzTw8cqBQ+DjqOD9arHzpSltGxyTtO3nA9Sf8APWuwsrKPT44gJN4cbnwMZPrWHr2rtIVRfkA5UnjIHFcltLfvZMlTzlj1755rKuZ7lZRDbAj/AGgcFR61Sn0uSzlE7tvmfBPqDUcdvcaRew6ppcm27Rw8gHG4dxXvPhjxNY+N9NSeKTbeQffiBGc/T0q1NCUcrt2Fcllzwck44xVR3MaF9p5OMDqee9V5QX3FQFx82Aefw9KqpKXys2QAcjIwemKimL7lKttVjnPrxV6HFxHtzznaOuR19PrU8atChUDzMHk4z/8Arpt/GJYVwm0gHOOn+JxzWRLbjcEVCpA69ewqiWTcwKAvjIbjpz/n/JqvexRPaghVLHI+7z/9asGWzREIVCcgHOPXj/IrJu4BuKgdskj/AANY88bKWyCQo6A9u+ay5Ldmlx8qxgEZPYetJ4V08ar4uskaH5Efkbe46/h+lfRmrSxRollFGAoAAHfP17/hXKXdq0bMu45yflPX61j3lqSCXjyxGcN2+tYV1pO+Nnf5MDdjHHH/AOv9a5HWbpLNx5MXmM3Bwc7e5NcXfWt1NmR/lV+cDOPf+VY88UaQSp5alnG0k85z7j+ddh8Eb5/t0vhGRjHa3WZCueCev+PFe1+GraVNWuFmBex005AIPIx0rwb4s65L4s8X3KuzPp0RwiHgLjuPyrx/X7IOGLhZFUfIrjgdcf0qDwL4z1Dwz4gt7DUS3lXDL5SjovOMYr7/ANVvRoXwfvb6Rd7TWny89Mjj+tfn58L/AIMa34iu9T13UJZbRWumYQ44cFv/AK5r7T1XxRafDDwjpVh4ehVLy6RfNZRyfeud8FeKdX1DXzFrN4zRXL4COe5rP+LWgyeFPElvcIpFtMOg6HNc3b3k9qUuoZiFc7tmfx6ce1dfpvxGm0q3Y3S745RtUHBx2wAK67w58NND1Yf8JbrVmnmZ8yOJwOQPrVXxhqmkyyRWWn6ekSkY3KBxz1qHTLrR9HtiBYKlzCNwn28k9cf59KrH4jWl40j6jpSzpGyjYBjcM9ffp+H89/xL8OvDvjrwk+t6BBHZX1uhdlhAO4gZI45HFeS6HrL6ppctpcZSaJ8MoHQg1mXKs3mSBWEcffPBxXk2pWcHjjxbbbIzPBanLEDlPY102uafbTavHaabMsNxZqCHQ4AxXpHhj41+KtAtEs5rh7tYQFjZyOg4/wA4rP8AFnxe8YeLkFul1LbWp4kQfKD9R9DXDtDd2UVxsZpFK8kdf85717b8M1GvfC3VNLtnzdNljHxnntg/QV4jp1m8Wp3lnckrLbHa27vWvbpv2biBu4OONvXn9a2rbTd+znqeCRwO/eteDS5VVdqZRc5I/Pr+BrVgt5Yid6Fk7dq1re3R4xhgCemQePqTW5Z2RGCo+UngN+vX6mtizTY6uqswXI2gf4/U1p/LJILhCoK5PI4H9aubDdqxClJVXg8DHvVuJ/7U0+4s7xTtVc7jjmvFtU0yTS9QuJIcLbK/VTxyf/rVfguRL5IJHkuxHXoP8/zqO8VPtG23+43XHOPSrMcbqow4JAy2Bz1q7DHnLFA5zgHHfP8A9apYrYSsrcICeMdhV5bMspIbBYcNjjPvj8KVLeUuVwSRgjA/KrUSFmZGGQBjkc571ZWEwZHvjA9/r9amSJnVWYgLjlevTp71NErqxK5VTjp/P8qJbaK7yW+XBwJDj14FR2l5LpLhN+5QeQOmDW9hbq3FwQRkYbAznn06en+RSLB5qlUQgqDz0/z09O9KYw2CIx6fNyQf85qUROFYrkHrge3b9KWPzcqT8yDj/P8AOnsehcABhj3J9agkQkrtA46jtyen6VGRJ/HkEHgnof8AOaZ5O5TkNx82cc9ufWo5rIbPMTlj2pDoEflCSMlJVx8mfp0q9e6imnaWI2GJsEDA/h9x2/z615pcXN1PeiR9+D3Pb/OD+FQ+L3WbSSnViv8AFj1/zzXxv8SyrX5yANhySee3v9a4fKsmUDA8lexP+FOUMwwOQPYfhT1UZ+XOOP4BSNhlbJO0HqeoHT8qRVy+COQc7Tjg1LCGyoHIX1p7bi6kqRnggcZz/wDrqYDKg7cnPGfr6flTRkndlQAcA9gP60gDPGMHceMcd/WomLum5nIBPXHNTPtQK55+XcMHt/hUDc7TwGXqCO9NuMF1IJJPTOP0pgYoy4JC9Ao5+v6U9sB1MX3yOQe47fzquYpvtcSRY89nByMgV9afBTw9eNYQS3GRtC8Yr2HUw6xqEOJB04PX/OK2vDHjFISmmao24t/q3PBHpn07V3M1oPs/z/v4nHylee3BrAvdGxb/ACoBu6ZyMj6/SsGdLmwc4jLRkkZx27n881Ul1ONcBYmYnjBPf1/nXR+FrKS4JugoUsCVPbB7dPrWhqd3BZQ+WwaRiM8Z564GPT/GuYWMT+ZNOCEHIHXH+FUZ7N5cs2VgPzKvv26daZFFDY2sqgK0zngk4x3rMjTzWkllGO+30HHNUGf52SBSAfvH1Hpmsd9Wu/CeoLqGjZafJ3oDkH2xXuHgzx/pnja02TAWupRr+8DgLk+xreurCaHOC8qnJ3D/AD+NZk8rRShSm3eD14P/ANfqKry3Nv5m6XjJOMHp+Pr3qlPIrKVjXO0HAFSaUk9sX8wuN38Z5H5/Ste2dt3y7VVuueA3StAxGQ5YEqTnA/z61RntIt4AUjBHHT/P/wBeqN5ZIQx4zgA4NZk9ksSMSmAeRnkdayZYiF+VGJ4/L/OKxptuRhCHXOcjHvWRdQqjK+wqRxxWVJbjewwM/wB7HQehz9Kn+EttLJ4hmLNkBsgkE17feCGa4DPkEAYPfPPFZUlsrZE0gY8EMTxjqKwtSvLexLxFdzHo2D0rktSS4vFKk/uQc46E/jXPvo2SzADOc4/z+FYd9CTuGeW4wO/+QKwm0VpASwwvXPGc5/8A11e+HFi0fxUtlQ/PsOBnjtivdvDNzJeXfifSywSeTcFPFfNvibRr/wAOa3c6fcabcSvnO8KeR2PTHauG1OO+lm222k3cqHGQIm5J56+xr0z4Pfswat4k8Qaf4l8TfuNPt2DpC2dxxyABXo/7RPxSs9PfT/CGluhjDBZSh+VcdvwqLR5ra20yy82NGjdV3+X24Hp0HWrnxg8NXGu6dpN94Zy5t1w6rjjp/TNcr4I0DU73XLW61DNsIHBZCMFun+fxrR+N/juDxD4q03TbcEW8SFcH+I+v05Fedic2l75UrqA5+VWPb25/zmptRk8m70xZ/wDVrKpLAAgDP/6q+tdTjto/BVncID5CQA5XgdO9fPuo64sN26ryufkbOOfasa88RS3ZdXICqvDZwD0x+lZ1lrbmVo5lKoBuB2jj869Y/Zq1q51S58R2LM72anO44G0n/wDWa8l+JEU/g3xvfz2SebYsScJngZ/TpXkviL4kXmp2kkGnwvArNhiwxx+P/wCqvU/hb8L9RfSA0GYpdQyZJ3X5F3dea9Z0/S/hn8PkjtPEM8F/rmf3koIIPtn8a6bTtV+FGvyLBax28THAJYBR9M56c/rTdf8AghZX0T3WhXUUgPQIQePbHB614z4i8Gal4buDFeQs0THByD8vPFXvhXqQ8LfEa2LkHSbhTE6kjCt7/wA6qfF/wsfB/jW4v8E2GtOXhxnGD6Y7VkWumrb7UZcoOQfb1ro9PtDvVgc/3R3resoX38DrjO7HFa9tatIcygDaDkHofzrSj0mPyy6KNxXOQcd/rmtCDTJEYPwApwfy5zxz1HWtK3s5IAhJPJOVPUdv6Zq81obg5jYAE9PerkJeB1Ugqq8jHT6/59fwpXkWG4ZnU4Ydeuf8a4W5gWbXjp9z8tvNyC3Brn7nTm0vUbiBhthLfusnORz0ojia3cqQWJ68nKipoIf3mAAC+Dx0x2rTt0YyYfGSMZX9fxrSRQzD5ee2D7f/AK6sJbNjoQuR25HPepgm/CnIJOMmp/s5VQq/K/B5HH9O1WEhYxhlPLZHTg/SiO1ZlAb/AFg5OOCeuaa8RU8KfQf4UuF3rhiEAGWPOOf/ANdQXi4G4Y9xwMj/AD/Sr/h+9E0ckExxgfdboDWjbSIXcAfu1OOPw9aseWdxKqRtHGB2/D+fpSwY8sEg7DgHAxjjp7VMuXYFUCrjkA9OPbpT54Nj4AABA+o5/wD11BJbeUAVOWyOwxjHHX8KhMDMQ2VZOQw4yOO9K0eFZtw2gjvz35qGNnLCOKMjJKjbyaZfvLpxJfaWdflwepOOtYGou98++QZJ6KBwOPYVE1ihAUcEADI4z2/pXJ+N4jZaa5BYdeT1FfGvjuVXvZRIB5m4nHfrzXGxIYo/mbBI+6PToc/nTwjkErje2AMYPf8Az2pVDY3EkgZOOmfr/nrTyjkOS64IyR+PqaZtKyjbjHcDsMVMP4iG2jH3QDz9fQjOaQOSWTbngcZxgVPhSNpJJOTtHrnGKY6kqQq4AB245pgJQMOevQinKMLwW6cnGfr+lNDHaozkj7o9P84pjKemQFJ4B5yP/rUk/JJxw3fsKYcFcjoOcsc5x/kUzYkaFiASoySe3FbvgfTpNY1sFlJVSAVByAPp0r7o8H6cmnaPGyICwQHBweP/ANdXLm6Y7nOHbP5f1rmr8rKzAuVlxw3T/P8A9atPw/8AEHWfDd0ILmHfa8bTycDtzXotl8QfDmtsDPLsmK9D39ua2xqeiXsAWNkPuze3oaozR+HoLaRZpYzNINq9OPSpdOtxBakRBiuchuc/579qqNYrKHknLEnoCBx/h/8AWqtdqkpCQgmNeGbHB+tZl+wgQoxyOo54rFmjIjHnYUuchT39/wBKo3l3hGTdtXHJB/xrAmvZ5AYLOINGBtJA7duaZFZw6dakLukmfrnnB/r/ADqteWXmtHcW8xtZUO792e4rs9E+K2uaQsVnfWwkgXjz2OTj/PNd1H8SvDN1Cov5FWY/wn/PrVltY8LTxh/tQZW5AzzyO9U7rxJ4Z06Au8xY4zu/x/KuPu/ioz6zFZ28H/EtbALsvI/zz/nmvTzDHNZwTWrq+4Alhz7+tFuZbfCMcYGQp/z1qxKkc784Eg7A4+v0qrLZkRna/wAy5ABAJ4qjPY3bBS0ZQYyD6dPSsG6F1CSJIhkcYGKy723eYEtEAOOgzk/59axbmwuZIwCpwOmfT8P881ltpl6JnCglCMAnnA7Yrovg9o4tJdTnuX2zEkqc8556D/P8q9BuJ0MRmYkux65wevWsWaCe7ZiwZVxkEenp/WqT6elsdzN5jct8+SB7/nWJdWwSR2bdtbovbOKxLu0fzCVI5GDnkc/5NYl1aRq3zBsHrjkY4rOFsjtKduI4lLkk8DHbP6Zrb+BWhf2745m1xIibW0TaXI43dsc1ha78Q7fSfjHfQW7gBJ9pCnpznHX3H4161eeLI9UZJ/sNpLEPl8wgE9PWnWnxA0nR5NiaTA87HIIA49+lc54y+Murahaz2OkW62wZShcHkdRwa+VfGdgZ2e4mnMt4WLbup3fWui+GHxNksAula6B5f3Vc9weOv4g17xa+K5/CbQ3toBcW07AqpyQB65q/rN0fF6Wt5bhYJlO544zjI4zXjfxksn0vULbxDbIPKgAD44/GuK1rxdo1zZW2qM7CZOWGD2xyPWtey8R2uv6T9ojLNIq/Jnk59694+CfxNtNd0qTwZ4ikSGdwUhJOMjsMn6cVw3xF8L6t4H11/t8RbRXYC3kXnr6nmuPubqKRd0QAQLwN3HT/AOtWDq+qTzFbOz3yalIQoCYNfQ3w7gn+G/g1orS3zqmpgNMxGWU468fWub1K1uRFJHf2ony5Ls3OM/8A6689j8HQeIfE9tawW6rGZB5m0DHUZr1n4veNk8DeAR4f0LYt00Wx5M4ZDjHBHvXyLo2h3N1BJeahqcs1zI24+axLDPbn/PWtu30pY5QRePHtIbKEg8H1r0PwL8TPFXgO9VreeS608Y3K5LAj/wDVX1b4a8TaB8XdCyPLGoMmGUjlTXh/jbwZeeEtRaGFMoHyr4wAfb8q9R1nRrT4xfDiFrZgdV0lcKSejBeh/KvE9Bilkgks7qMpqML/ADK3HHfrXYW1h5MYKks+P/1VvWVizJvwxfcFIHGT06fhW7ZwKEJdcv1BPGavxWpMm5RgYxgnGB3rSiG8JwVz0xVuC2UNhgDkehp7WYk+ZBn5fu9j9aeWKIYiOpA3NyB+n+fxqE7jOIyF3j+I9F4+n61w/jOKUaxaBUVJsjBxkgf16D86sahp0HiTTPNgLG6tFzwCS2O3HrWHZRNLabpUKzK20j/P41pQaajEPuAxz6kVaSFWBIYbgc7ien+f61ZSOU7sEtuzgDqM+vPv+lWhE4UYGeenrVmL59gUsp4PJ/r/AJ6/SpUBLAEc8nIqQpG04Cls4yfoRkEf571P5KRdASO2DgUkZXJZmUoVznP4D680jwQ72ZAAc8t17VVdYiCGByTkA8DJ9f8A9Xeq62q2sqzoxIbrk9B/ntW5p8D5Uls5OCMYz/StOSIxjaqgA45459PrTY0COTMSQTwD261YUQmTzI1GOoz6ZHXvTwYVZWf6d+v+cUwzfNmMJtA5z3GKzL/XrDTMxKxNy+eCOOfbNLBFJcFJpkwjgEZ6Y/x7VrW1vsK+WBuUDcexzXMeIrxLq6SIEgeuR161mRxyufkj4HHQGr+n2zSzkS4yvv16c/zrzP4r6ktvCwb5nwRgn8a+KPF12LrWGYf6tTwD0HOM1kSpzuAOPTrQyMVCnAIPAHYD+tGzYATn5e46A8UMo+cbgORnJ4H4/wCetP2b8HrkcA8gj/IobMb7R68HH+TTpCThi27jkegxTmyZNoP4Huf8ipGbDgOpBY/T/wDVUMqLGxUcDOf/ANdIcs42k8fdz6ev+fSkRQBjBBxnnHA9cVGASHyFCnjPTtSTg4BHHOQo5GKFj6Z656r1P074qC5yoO4MAcjOOTmvdfgr4XDTrOACpwxyOSfyr6gcm1s0TBVeCygfhxz1rInlZXcgg5yApGazzEr4UsAxOAxPPP8AkflULMgLLNhx2+XI/Cs6e1injUxRhHxndkjn1x+NEWn6giqU1BlG7kH86nisb19e01prt3XcuQW6/wCNfRShUtY1jQD5c4BHJxwf/r5rMCr5Esj5UtjGD0/A1QU+XH5pGFY7iSeV4x/n/wCtWEoE91IqvvjBJBA+vUVl6pfx2rM5CtIOQpH4f1/CubEcuoS+YzNHEuflfpjt/n605ZFsyPLy5zjCDOT6D3/wpY7U3AJlBVjz1PcZxQLRYlZAq7+CMD/P+TVW4ZyFgEbXFw3GzHQf5GP1rpNK+GMG03l6hEr4IQnkelXb3RrLTYWAbDD+AHJxz/P/ABrnZbNLtnknUFMAKp4JP09aotBCFEEcRQE7vp6CvRfhx4wR0/sq/lCEHETE5P8A9eu/u7SWN8OdyAcSZzx+efSowohxjnaOWPJNWI59yBtnfIz2OajkDZLFyeMYz/j9Kz5zvhdGVTkcHv7f1rKuIl2oSoZsdCOR/n0rPmjeR2KLuY5BXr71lz28hypiKgggFjjH+eai0JJ7W9+0dLdMeYcHA/H869BMdnq0Kz6dMsgwMhT0Oapec9rLsyHP3W7c57/jUElqojdhICXOcdf89ax77TZH/wBYo55GQc5rBv7MJsWM/KO44/SsLUYLSJR58qqTx14P+eK5s6Vqni/UYNI0i2Ywu482cdAO5P8AP8a9I8Z6ppfwF+GT6ZZTK2qXKHZnGWY9Wx6dQPxr5G03R9T1y/murO3a91G7JLsoyyHn/wCtXqvh/wCHXjbT7ZXnuJTuIzEzZ/Lnr/nNegW3hW5mgAuoTDIAcEnGAcDmue1X4YXF0CbXUG8xgcgN+efWvM9b8C69pd0ZL2yeW2BwJGAIx+HQ1zeq+HINVshHbJm4X5g/cc9P8+td14A8UNqOmtoOoHFzajZEd33vxP41uwXWqabdPZ2Be4um6RLz/npXo2i/CJvE1mLnXp/s0RXd9mc9/f8AKq2o/CLwXYQzWh8pww6hQSDgiuUt/hBoemXZii1BYrORsAhuMfp/kVwfxK+FWu+AGh8WeGpX1GCJlYlMnHPPToK9u8MeP4fG/g/TotXgXUpmTEqMOYj3PTtWL4l+CGn6q0l7ZaotssiZ8tWwAen+elanw6+Fvh3wKsupajdJfajn5N2GIrrrvXLXBK26qshwhwOh6cf5/wAOZ8Salbrayb4lDSDAYAHn/PrXKfCBoG+JCWE42yyRmRCfTt1/CuF+Psn2HxdqNi+fvkYPAII7fr0/xrzixtzHAiy5VvZOorVitlnXcyjptA/p+f8AOtW3IZGhlzHFjG1u4/x4rW0S61PwnqUGo6NKyxrtLIp6gfj6V9LR63p/xO8Hm6WNV1GJcFCP4sc159pWs3vwy1mG4R2Gls2buMHgDPp+Fd14z8EWHjSxh8XeGXVp3j3FY+kg7/iOa5KxLLIkF1CYZBjL4OM49a6GO38iSOSJ/NXGCR2rVjgdjgghNuQAKuKTEwXaCRyA3GfaryQomSHGTypznjNXIkMq+aD93j0P1/X3qaK2YlixCdTxgd/8/wCeKhkeNTtEe4nnJHeqdtHsunku38tCML9e5x61wniyK+u9dW6hhEkS4P3ufX2pdI1ZbK9aGX90k/3x069T+tXdasv7OvVvACLOUjb6HI7Y9aelqTj5/kfGOh49KtR2gjR2R8YXkk9PTPb/APVVkdA2MMCDtHP6f1qdFYuFYYI4DA9/T86m8hAVCkA4yMDkHp/WppEj8rlep2jpz606KEFC7DHA46ZNWQiEbg2QBzjr+WfSlcKyhnByO/vkdvwqJIVmiLgqVBGWzzVS+Yj5Y4Cz9SPX3/lVK2srm8k/iQKQQvrW3apIkiKDtCkHJPSr+GIV94C47HqOakdftEPIyGGM/wB7v+FLHbpEAFXKnIxnt9P89qcI9wJIBbrnGf8A9X/66DlU2LGTuJ5zn/JqnH4cs4JvtU4NxIxGMc++fzrUhi+8zbeeQDxgemeKhvZksIZDIwWZgAOelcRHbPJcO8hOc5XnJ/OtO3tWUhu5PJz/AI/jVueePTo3kbHzLkcnP05/pXyn8ZfFgHnbBg5II6V80eY95LLMwxk5yen50zCupBHA5xz/AJNO2lxkMAV5yx6e2KI12xDDBgvQ+v5etOUB03n5nB5JHOOlOdWR84wF5+UnpUYAyC24t3bFP3tkbck4xu7YpVYMpUjcD1zyB2/CmlAQe+3OAmP8mmPIAAGXnIwfTnpmms4BGRhmG454/nTSTIFPOSeT+Hb1oyOwyR1Cjgf5/rScORjOF4yOQPfPrTQcsQcEKcYz3/zikCLczRR9cNnpkivrb4NafHb2EEgDn5PvE5r1S9d2cAnhQNpBwO//AOqsy7ZgWKk7RwVyBnHb27flWc3lqnCscDDEjj/9XOKgYbS3OQASSf8APWnxWoUlwwyBxjt9asx26BDlTnOQCeT+lJFbsNf084zhh1HOfwr3WRmlhjWEkYX06+vFZ91Ez4jJfAwCD3B/TrWXqVxJKos4mG0jD4/Hnp+lYGo38GnwfYLcD7QOWfH8+enFc0UM7LNKcyJwOeBz6H8Km8me7AX5VGPXGKlXTIIlyOXznPp9KRIPMVd46dO39faq+oAQbg6+ZcE4QL3zXfeAfB1vo9s2s6hEXvJf4SPu/wCea0NSnLNKWYiY8qc4AHTBrlLuKOZjLKf3oHTt/wDXrDuH86baI/3eeMj9feoGtFdC3B56HA4zjv1rJ1BGDCa3yl3Gf3bDPUds16Z8P/iX9tjGm66f9JGQr+uB616Klquxnt5VmiJyAozVcpKG+dSiE5yR+mPwprMka8dVOFbHTtVZopGDNvUnJ4Hp/nFUHulgiYyLkEYx3P8An/GqTXO5mMSkMfbn2P61APD+pagzSzOI0Jz8/wDPP5Vz3jPU47WxOj6ZIjSTnEsgHX61znhjxJJ8P42jklEqscuxPUfSvVvD3jLw14ujItJo4Zzlm3Ec9jz+lbMnhtHVnjmWR8Eg4BHesyTwveMGBkyinAz6VlXfw+1C5bCTqi5+8SMjrUcXwltpS0mp3u5AQTg9MeuaqeKfiP4V+Fti1lpkUcl4wIAhwQD/ALR/Kvmv7B4h+NvxCgW6kkeJjuU4+RE+vbj+VfSOk+FND+HlqtlpsMbal/y0mYZGc9ef/wBdcN4y+NCaBI+nhY7i9AyJUXNeO6r8RvGGuF7iG6WOI+ox/nrWAPGPi+wfzBd5kHTjjOP8f5V1Xh79om70q5htPGFqLrTZW2nan3QeM+1ekeKfAena/wCHl8Y+DJEbS2BeS3QZYHI7V4Z4vgmtrFpNLYpqjH5SpIOfcfXtX1B+z18P7nw/4RtfEPici4125TJY8hQT2q/8YPixovgWxmOofvbhslEi5P6Hn/61fM1v+0ZomoXj/abO48t8lWb6/wCFdlZ+KtF8TxqlrPtVv4N2DnI9fSu1+H/i3+ztU/4RbVikmj3Py/vME5qfxFpFr8Ltbc2ygWGok+XkjC+uPTqKydV1Sa5la3tmmKLgk56/T15FZb29xcq1ws7RyJ/DuJ/Eenf8qXTvEkxU2d4jh+Nh5+n+eB0ouIzBG95qd1H9miUuqlsHpngfnXkHg34iNZfHWz1rJj0u3fyT2Dc449uvevdP2qvAMmqWmmeLtIhaVVwZ2j6lcZDdPT+VeDwqL62S5VgwTC4+8Qcf/rrUt4wyggEZ428nbwcVs22mNdOjMxK5BUcAg102m2xhRoAq7G+/xx09+9dV4QuZPB+tLfI5NnIfmR84b2/z6V6b4q0Oy17w3ezFOL4bsBe2Dz/LmvDfhd8RtR+FfiM+H9SZ5dBkcqmf4Dkcj86+m5NK0XxbaLf2jRt5oDfu8enp61hy+E5rE4hjYo3QY/SovsMtqoWUFom6lh9e/wD9ap0hS3Uxqvznjnkf57f/AK6seXJtRCpzjjtj8qtlZ4wsaQMDyCfftUyaXceVh5SmMnJGKx9X8S6boGVnZXmGQCDnPp0ryzWfFl/rV4rRExwA5xuwW/zitjTvEk0ckUUuxkAHzHt+f1rbk07T9WhbZGEu2GA4xwev5U/TJGMDaJrI8xQSIpiMc9R+uKgttPutLvjbXMm5WyYmBxheg5rQtLeUySk4O3gkdM9aswRu75wzL/Ccdvft3qZ4nYbhldvPGef8/wBKnSAImTGw6Egknqf8/nUybSC4jZvpnkYz6Uptj5m45Cdwf51IsfyBUY4OOAeh7cd6DbqpXeUOeg/DrQkKb1it1b1IyefwrJuNY8y8FlbwFZxwWK/l1rcu0GiWZuJypmlHAHX8qZo0LvayS3G0M+NntzVuWYw4MoBVxwAOlJ5rR5xGuwDHII4zVl5UcqqhcZ7dAep4/GmMwRS4kBGPXk4//VREJLjI2kJ3O3j/AOv9PrVy3tBagmWQnPRSeSOOvf8A/XTrq6t9IhmuriTZEnOCeox6V5RP4gk1/XZJ+fsQP7te3sf0/wA8VtOOFkXOEITOcjGK2LRQIUO5ZMjHNcT8UPEyaTpbgsA7DB/LHevhzx/rsuo6mYpJXKOTwvB/l71yYV0JCsBECSxUAZ/OkGWJAAVcY4/Lj8CaercbmUYwevT8fz/zimHLL84OB7jkfjUkIKup3Hyx1DdfanOwDAhOc5xj8celIsTSKQOTn19/8/pTiDHkEZJz3+nP86i+Yct0Yndx1o2llC/Mp+6eO3AqKRQ3TBJ55OD7/wCfeh1yjMc9PvAYA/H8KacggYyev4fn9ad1jDkhSBk7uAvfp9aTLYIBPI5//XQwzImGORyTx1p2l/8AIXTcBsDA57Zr7E+FZEWnKAe6jIGcdv8AGu4uG2lndchscr0Hfj8P5+lYtzM0jFcsAO49f84qCJDKw5YKORjv+H0qzFGJIzkEgD9asrY5Gza2eMrg8D+VTLCi7tuRwTz3NOSBvt9q4BLIcZHX6+/avXLKSQacjAcuACPp0qldK0M+2JmaQ8k5xx9M/Wuf1q/XTkeGIK1xJnleSTxx/wDq9KwIbQbN0+GnYE5x04qSO0ZpBtB8tj93Oe/+RVjyGYeUoGfbp/nmmyQeXgEDOCT0AFNELkMem09D65Na3hTw9/aMzXky/JbnIPBDD2z9K7W7uT5W6EZLAL5YHAx/ntXL6qSIRJ2HUtnkZrnLiU3bCJSAVICkcD/PvUMkX2YBduWOCD+I/wA/lVC+YyYwSWPUngd/61mtAY8Z4ZTnHrVG4thIcvtidPmVh1BrW0Hx34h8MBFQ/abLgAtyev8AnFepaL8VPDuuRwpdyrDctjKE8V2UEdjexmS2kR4yONhHFNbR9xBV8Y+pH8/6Uz+yrGOQyTNGzgYwTz1rL1DW9A0eJpXZRKpwq4xz2/ya868QeMdW1rMUcfk2qr8pjyM56Y/z+dcbch49/wAxLNklm7Z/z+lcteweeki+a0hHB3E8D256VzlxprwSB7S6eEgAYQ4PXua3NC+JvinwmWjhY3KpyDISeOP6CvR9E+Ol5qMYhmXF+VIx2BNRax8SfGlvmCJEKH5gVPQZ9RXGa94k8R64nlX15cQBiAXRyCfXP+NcpdWiWVsA0hup5jtUvndntz+dfR/wb8KJ4Q8GS3ZjJ1G4ywZhhgDXEfEvxZdWiG0sH8y7u8rI5bJUmvH5dHlsJGacefOfmO/sf6f/AFqzJrcOwGzy8HOM8fy9azriAqDlc5JAIz/nvVJrNWgmDwxSGRNpOMhTz0r1n9lXWpdL1q58FXExm067RpfLYnCnnjFW/GXhmC2+LkOmW4zAJ923sARx+Rr6i1SS28N+GJxMQsMMJ2jHGcdPzr88vE+pXXj3xBfahdktBBIVAY/KRn0rJk0e3lcg2caRgkcKMk+uayLSKbwxra3cMzFHbkA8Dn+ntXr9xfSS2FvfQuRcoQxxnnnj/OK988e2cvj74QWGo2wBvbCIOcYJzjvz9Pzr5t0X4g6vY27RXkAWTOz0I5weK2H8ZXUwSSPIPUbePx6dOKsN4lu5NoW3w5BPPHOOuaydUh1HXYVS4mkSFQSQvHOB+HeuZ1vwyj6cJLMhJkbORgHH+RX1b+z743tfiD4LuPC2sfvZLeLySrjBZMcj8OoryD4ifDS8+FPiGSWCBpfDk7kxP1257e3NZVrpqTBLlAPIkwTk++MCuxsbGKIIoGVIyK6G2sVdyjckcjjnnn+Q61uQaSLy34BEicgHqP0rtvD8uLJrGfOUG0KTwT7flXzb46hRPGV3FIF80HgD5sg8Grnhfxhrfg6TdY3DyR53FHfk4zx+H9K9w8N/H3TLuBItZQQXJIBA9a6yH4keELkN/paBQcjt/nnNWj4l8JMpmN3EVPJPuazbz4meE7QeYsyED246dMVyep/HCyRSdJiWVjx0zk1xWo/FDxDqrMkYMZwMBRwf/wBVZSwy3jLNfTFpcY2nufU/5/lV63QRryny8gcDP5Vbt3Yy7owNoHBxyB3rd07UntZliYEwseX5/GuxjltdRhWNSDGq/wCs6nNX4rSDUIPs9048/gIfb8ajAvLFxb+W2w8BsDJ+tPEk8Ykj2g7hnv24FERmQeZIDggHOfT+n/1qsreTAkLGPlGB6Y/yamNzeMW2xKEPXg9zx+HWpHguCNpXaxyuM9v0p0Gn5T53wd2c469O+f8AOKVLOBI9+9mdsct0A7fTv+dSJCYnWSL5ox0YcfX9OadbWlsJTJsCyjldpH1H0/8ArVm+IGS8vVt7hx5gPCjn/wCtz0q2UmWKLYFECDgKCRj05/ziiELNuB3AqTtJ4/AUv2eRyNsYKnJLAZyRx+fSpRp0xQF3KkEgn09qsQaaQ+SxZfu9Og/z/Krg2WUWGjU5+77n/Dn9ao6tqFvo1o15fToNoIA9z7V474l8Q6j4zkRpN0Vkj/uxHxuHv69adpnlpIEXHpyPT27/AOfpXWNJ59nsUfOvzY+n+fSr8WoRWulO8rYManHP5A18q/GDxwszzxvKMZIClsj/AD/nmvnASNcz+dcOfNySBt+99fT/AOtSyRsrqpyUyGPU8nn+dKNpO3Jxk9T9OPz70BSgI5HBIGP5/wCNSAEhvmBc8HFRbSpyMZGDz2qVkON5xyTg7sHP0pyyfvCThUzwP6j8/wBaYG6E7lU4B45Gf69elQkncSGY45PGOPShzyGLAbvlG3rj/wDXSMpYhUOCxIOTz/8AqoYBOTnB5PPXj/P5VGVWSRA3BCnJAp8g3dQRnAAB689KarhiT0DcDPP40O474wBj/D/PtSRP9nuIpj1LADv3/wAc19Q/CnWg9tErHcxHbH+TXq1/IpU7SD+mc/5/zmqQs23Zxx1yO30/KpktmO4/wg/Tt0xVuKDAbJGcDg9alMYiOVO3I+U9Me3+fWpILcK3zHqMjPpUt/cxWN1aIUy8uBjd/nFenWp/0GPeD5ZGQ2Ocn+tYGtaumnWzNG5N2wyEB5bPIxXNWeky3DPd3SsXdiQpwcc8VoNYo6Lu+VicEEZHb8f88U54BDjbySPrTGHmAMBwee/P+eKQwnc7Z+YYzkVVuCzHykIXJ5r0rQ7eHSdHjHLCQBSx9x6VUuVVnYg7FGQR0yMf4e9chqs4ubloYDuUEZwMEYNVrjbGojRCc9Gx93v/APWrJujJ5oRAMIMhl9v/ANYqOSNjGS3DZHOOtUZISGVg27cev+NVbmEKOgOeiqBwOvrVGVZMMGBWMDGG6D8KptpdtLl0j2zKdyuOf/1U2P8AtqxjT7JqzrgZYZ+7/n+tPttY8b6/qA0jTNSlKuwJlUkn3/mf8816cnhvVvDenwx3mpNcXDAEkuSd3Oef89azrrTYgpkuCZHbsTnH+cmoLlCilIi21hwFGcY5/wA/WuW1HM+8IygoeV9awjbZO5DsQfwge3SqksBkYqq7cEgkev8AKql1Cbc4J3LnBbPTPesW6sn87fEzRyLnDjJwcj+vatzwr4l1GHVo9NvWacSYCuRkD/PWuh8RWrG7UJL95xwO3HIrBi05tW8Q6fYKg8xJhkkce1fVOtEaLoVvIhGxYgp/75/z0r56XTvt+oajfTk7nyUx0/z/AJ9KzZtNaVGMmA47561z15phZ9uEDZ5O0f5/H61mTaK8Lr824dAD6iqUuntE6RhCXPyZ75rsPgnaPZfGGwxhDJESQQeRXfePmRfjNZGPAkMignjrxx+tenfHB2XwXMqOVLZBx3HfNfF+n6Yq21wAu1XPI68Cnf2c33MjaevTn8KwtU0l5WWNkxsOQSuc8VeutafTPCX2PYZJD0c/h/n86+q/gtbXD/CO+Nw5Z5YSQrHgZH+NfO2saRFbHYYySXJBKgEdf8asWWkLJElztCkd2Awf881q21klx5Yt1EkhG/Z0wfXj0+ldPYeD7/7Ik8kJaPP3PTn/AOt+lVrzwuFU3Dx/KAfl28kelcYg1D4feIrfX9Glk8uN90sa9DX1v4Y8QaD8ZvB8P2yCF5JUzJbk5aNvUGvKPEHwdvPB15JeWDG6tmO7yxk4HpVezjQlRMkcT5A8rHI4/wA/nXR2tvGyqUCZb349f5GtSG3QHchCrgYJHJHt/n+dbehyLLepleV+UMcjPv7184fFKKS1+I107EvA4C7yOPwrMj3+UojJ8onLEZOcf/qrRiit7iSNfIOc8e5/yKseI/DoNnHJbyGNzgEf57f/AF6yxpV4VEf2ohFwOH7Yq9b6MsCHz28wMc8fpWjFZ29sFKqqlxg4HB/x6/yrQhi8tC+MAcbsdOKsxjHJy69j3znnj06Vci+QcktG2cqcnGf/ANXSr9vHyTuIY9RnO6raF3PlSAZYHafStnTLpNPnELS/Mx4I7+vSurgfynjDEBzhlYnHUcVvWmsW9wgsdSXyS3ypI2O/vRc+H57dy0MrSW/LBiRnJ7ColdvlVhtCdsce9WVEDMHyiHPUdT6/1p+YhuVHBIX1+nP+famvcMMx4G3OfU9f/wBVOzMAMJuU8Zz0p7Wpmi5JDng4HT2q3Z2LyJk/6voef5YrE8R+KdN8NQSQW0iy3z8BQdxH+ea86h1K5nkM1zuErHAI7f4//XrprHW7222vkyxg/dGOtdLZ6haav8sxWCVegz/XPNaqWMin92dyDgEGnQpOh2y5dwOM+vQe9SmOc53rhO/PPArE1XxLZaTETLL5sqDAXdkj3zXkHiXXb7xNqAmuC6WSY2x8kGhJTtVIBiJR/e/z6frVtLdCsbqeCRkf0z+ddZp6mb5N3KjLITj/ADj+teZfF3xovh2ExAlcjaQWwBxzXx14l1eXXdVlYs/khtwBO6sgbTJFJ0UY4wRzj+WKc7ByW2hienbj/P4U2IOTuwQehGf0/l+tTIAw3bCc8dMe1MUHeQG5OeADgD1pCyHAwOenGO/Wh2BbcuQvfIpwXaQdoPAHJ4GaXOSwUjHYdO/aoGYqzMwLADnI9f8A9VRrIdvQdeccfhTipwPmOenH6d/0FKwZlwwwc5OKrY9AxZR8wIHy8enWrC/vGzuOGI6frRtABwAQOQc8D/PFRkfKzgKM856H8/zqGfDRQqQGIO5XBr274VaiSUVcgg4znOP/ANef85r6Rt4PNs0lkGeAT83B56e//wBantH1KBigByfy/SpY1ADYABClgTnk+/6VMkbISrIV46Y/z60jQPI4w3y5GBg5/wA8VdvBHaxgg7S3c461yWuTi4ubRyTmEjHPYV69balGfDEchClkQBT6nNYWm2B1a6+3yxkNHwocdMZ/PqK28L87bcKF5Cj0/n0rLmlj2GQRnI4GR939KqCUMGLN8hOSPTnHFRNeIhKgHPQE8Y/wqFZypdyo3DLMcZ9jz+NWtDsf7Q1RJGYbAc8dO1ejuEjQR8lUGBt6ew5rltau5WXZbsSc49vr+VZNvZm3PnAbc8tz16/lVO7nWUiONRk/eZeR9c1GIRFHtXke4wQP8iqsttvQ+YpwMZB7d+Kh8oTvsKFSq8HoSfy+nFUZIMO3yHJzwffjP+fWqEsZmlEb5K8g4zxzn+tRS2gXAC5wefb/ADis+9IieNIAWnuTs49/8/pXsvgbwjH4K0IzTKpv513Bj/CSPzFVbl2upZ55nbfuz+PtzWc8QwZSBtIwB1x9O3/66xr1fI3IoDK5xkfTGawrm0DsxXHHBPr7cfSs+XTWmkfb8iYznnn/AAqO5sooozjD7RzjPv8An1rGngEiMNp2MTg5rOksFfbv+52C9uvOaPDiMfH9mjbdgU43dAP8/wA67/xjZDT9VS4x+6Y5GOq/h/T3p3wt0b+1vHE1ywzEo3kMeM16v4+m+22Lxo3zL8oXv27V5tLpqxQorhz24z1+npWJf2JmiUqcbv4cZJrLvLPymVCmR1yOn+f896qT6a6ogVSd/oevPt71BHo7qrSbeF7Hv9ea6/4LeH3uPiK+p4JhgiYBscE+/pXJ+PvEEM3x+gCPmOKdUZt2QPXivoX4yWjaj4KlMQ3LkH6gjP8ASvmLSdGM1rJujGV4JzjJqd9GS3YADG48cY/X/Pas+80WOV2ypK5zj05rK1zRoBook2ZYMBgjkc/p/wDXr6f8F2Z0D4aWyTLtN2nygHFeB+M7b7NeSLwxZ+EBzu7f4V0PhrwBd6jYR3l5MlnaIu4pMMM30FWLz4o+Afh7dPbyWDT32T8yjcR/nmstP2lNOa5YCwZYAeV28+v8/wCtdNofxx8D6zKkFzYvGHODlSBn/P8AKunvPh/o3jXTJJNBuoVDjmMEbvoAO9eERapr/wAD/GbTtHLHZOdrAghSPp9P6V9UeCPi7oXjewiCukE7ICwk4GfbP1rVvvBWiauGltPKEjdXj55Peudl+Gt7Bt8q4ynpk5A/P2/WrKeDPs7D7VfxRkHcfm9xWdfeJtF8PebYLcRSXEmUVtw4zjvXmuqeAp9Umlu57j7S0gOwLzjrXmV3HeeFdSfTL+JxHIQFlP3ee/8AL86vQeYsylCWRxwwOF//AFV0WpW0smlxtlmHf2rMjSNwPkBwcBhnjn0/+vVq0gWQ7SQFC5PJq4Ijny2XKj8PrVyKEuABnngKDVmKNU4Bxn3qcW+JMPnI67TwT+H860IWCuApPpjpz0OP0q/bxkOxD5BACgf45q5HHlxvPzH5lycY7/5NalnK6ZSUky5O3AwDjpXRmwt/FGly2kuY73GInGc9ODmuEsPijffDXWP+Ee8Uh5bYEiKY8kDPr3Fev6Zq+i+JbZLq0uEKPxgtgkfSrbaLaortGCSw4571CNM8vaAjkt1BNSJpKkq25hjHbrVlLTZkliMAEnAwMf8A6qoahrOmaFbma7uUO0Z+XBP5fhXl/if4p3uokwaIDFGTjcy4Yj+tcLHYu1013NI5v2OSW+6PpXRafqIuZhDcENLkDIPU46+4rRS5uNLmIAZlYnjHHvWuWgvg0kWFnHPA68fT2/StKz8R3tjZncrSAc7fb/OKoP8AFT7QJI4oWjuBjhhjd1rLvPGOv6qjpC/lAA5BHJH0rnXt5ZmaW8O64AGQe3rUyrHKGSQZ2sQeKoOj2uzZ8secke3vWtYyBo8kEDsM/rXV6DKIrsBtuRkgngivmj9qISxTnYxRScY/Hr+ZFfN8CxtY87jJnjnBx3+tPWPKsCoB9T1+tMO5ogA3B545NOGVB4PTGSO3fikbLDy0IZcng9ef/wBVOXhwoGJGyQG6fjUrIiyE89gc+lR/Nzs6AHH+fShhk4IGFGc+nufb/CkAIzjbhehXuPTpVUr5YCqGK5wMjjPr9OKYVO4k8kZIyP8AP9KkWPkAA7RjkevT8OtGUyQDnuBwMetRldikqo5Ixg8HrTgQjNjndweM4PrUuUOGYAsfxzgelNO1inOcjjH15NMeIuFxk56AdhmvRfhLdD7aoMhH3QSf8Pxr7E0BHuNNiBYHaByR/n3qZrAEuQx4GRjv/nnjFOhjBXpnBzk/596naL90uT1Jxz147fTFMjADtJlSM8LjAP8A+vNYutXKvKU+Xb7k8cf41z13unt51AAY/dIPTr0/M13nw/uItY0mPTHZhJFkncf09vwrtpY4rACNQq7evdc4/D6fnWdcX2wMvmfKR9awbu6mMZEaAgngHGT06f571mxxzygsTwwzjnjmpkiuZNqqFYgZB9uP8/jVxYZIkw4+Ygd/yxz6V1HhOzW3sZJyrB9xA4xmtSa/eKCeRjukz8oHOSB/jXPMfMJkcDLcZPPH+cVVuBJdSeQrOU+8G3H/AD+VNlgjtW8kEb88MTg/55qI2zFh5g2kn7p4xUF3FIg/efMcDA6/QVUkty6gYVIyABgYNQSWwQbVHQZ5FVDbxJvcn5zwFXgCqbQxw7iSwUHuOoqXwNof9veKpHkXMUBDc9iPavXtfZ7lo4kb5Yjt+UgYPH+fxrDuI1kC/Ko2jnaCd3TrWXeHguAAGIxuXpWTcR4fyyCX5BzjI7VSvNLkuJNkBwMnLN9B6VHNEscHljgKPvZ5z/h1rDkthFG25SUPAPpn/wDV+lZz2yqxbaVVsgZxxWXJbGafGcAHjHU/T9KpaZts/FltKCOuFYngf4V6p47TzRpueUIDHOM9/wAal+Hkk2n+I2jgj+Qr24GO+fXr/niu38S2/mzMsJxuGWUH9P8A61c5LafK3DFF+VlzwfpWJcWRlYseV5H6k9qyDpRkc74+SeM9s4/OnLovkKCQcNyM/wBfb/CorjT2VZN68yAqv1/Guw0Ij4dfC/UtavAqXrhtuTz7D+fSvmC3nluNb/4SGUOzyyFt3J68j/8AXX2jo88fin4dQtneXgxjvkGvI7Lw9P8A6WpjVQjYHPBGOnNT2+ipeJIkygSIcfTNc3J4cmjnMjJ+5PH0HrUOk+HW8ReI4dNhjVo/MDOSOMe9ew/EDUodG0a0063Zf9EXbIF56DH+eK808K+E1vr6/wDEfiIhNHtY99vk43sOcV5vqvxTvPHOs3Ulyv2KwsmMUMcTY3oMgEj3riLyyjuL2W4EfmoxzucdP88VFDaxvJiOBQRnPGM8/wD1qn/smC6YNsERB47HHtXS+GNV1nwleJdaZcyOEwDGT15/w/nX0XZSaB8c/DD2OqxRxaxHFxwAc9Afz/nXhMvw91Pwnrkul6m7W1sX/dyocDAPA9/rW9qHxJ1HwwItM0KYzJGOZG9Prio5/jH4wVAgUZzjjPA9uvrXLap428Qa1KyT3EsLMCCFY8Z/nWY1mSVeW+kMxPO5jnPTp2/+vXa+C/iBqPhvUBHfN5ti3GZBuwPX+v4V7ZfaZoHxJ0Vrd1jR3UESfxA//rNeG+JfDGqeCL9bTUY3+wF8QTbc7hXX6TZ/2hpjcB1CZDE9+3+feuas7Z4Hni+bCvkHOBj8vatPyjuQqMOeWYk9cVZitsOHI57jOSB6VPEu5iU5GN2Tx3/z+VWIdg5PXsRxt/zirn2MTbVRR8vqOR9avQWqmYEMTxgnPPHNRRw3EV8FkQlHIwB37VrqweRU5Tb75A+lWYYlfld2/kA4PJrUt5zDIlzGzB4/vNnv/nHFQ/ErQIPE/h+LUBCjXacu+OccD8v8a8psNPkRY3tr2VGQbfLj6Ejk9K6G08ceK9BCiLdOMcBuh4961bf4y+KI1JudLj6cfLz+NQyfGDxVdSMILEKo9Bj8aoX3jvxTqKvHc7olAxtU1SFqZx5sl7LPKxyFJ4/Kr8cMJjGIwnIIKDGeO/uKjxIzKOiD+6evantAjxo0eRKoPK/j+VbdncieAG42mSMbQT29v171NEr2rB1zj3fP8jwP8K6rTbuNIywQNI+NytyAOv8AWs3XtAjl3anY2yeYhyVUf0Fc+snmZJQxyjlgDihozKVLIffrk1G9h5jltoXuRn+lQmIsMAHdyCccdeppGtXjXcDx97pXTeGJUuNTR2yfl5+bIx1P+NfNX7U2oxSaibeNhndg4J5/D8OlfPUYYwIW2kk5bJPNDOVPGfwHBNIQx4BJIHQjFOADZLBSO3r7H9KhiQ5cZy/QfTtTkjLMSc5yTuJAyM/5/wA8VJ8wABHOfTr/AJ60PgbWV9ytweOeB+lOSI+bzkADoDnP04pnkht2H6EHC+pqvtGMDaMZ6DINNjwzNgnLfxdfr75z/nijYA7EE5I4wBjNMZgr5IJK/d5/yaSQNgAHCrkNkdT/AF71IFCoBtGR69z79fWgEqGJJf29D/k01yDkr15ypbGe1PjI5BVQB0z3rf8AAmpLYa2ADtVmySD+PHp+tfbngHVUvtN4OWABAAz+ldMIGlG0YGVPf/PTpVFo/JLsMcHgY/GnQKC5LbQQcZbgnnqfTis7Vb9LMYTczjGK5i7le4lDn5FwSR6GqhbedqcFwDnHX09sV1Hw4uoI9cmtJZPImAOJM9T7+td9dRTROwXMoDZHuM8/pVCZHk3RyJ+7b+ID196oG3a3AP3tufl5JoSUSZDKV57jAzSi4lLAIhADYBA5GQO1JNNKhAlU727t0/D8c9673QLfFk/QKRnGeOf8/pWZqUpluCibSGI4XoeD/wDXrMnYzYgEWQQc8cc96sCAW8Qt49rPJg7hyQP/ANdQyWxtSqbvNYjBOc7ePfvTXiZgflw5GOnBPPP64qIRMhZJFLqc8n1PTjvVcwy4Vdu1STgjrn/GoLqPyixwQi85zxWOw3AknCjnr3+n+etYmsaoYopgkeW6YAJ2j/OK9I+FWnC2sX1GRCHccccH/wCvity+YzGZwflkY5H61QjilVZnYBl54HGf8j6f0qqkS3ILuuxVG3dz09apTWollIQHJ5+uOetJPblI9qqy7R838qxb6P7SAQCYycFz2/yP51TmsEgiJ4cEc5PH6VmXEQZGdUO1eACfXoKxL5f3a+X8kpBO3HJrJks2TUIJJFBbIOSff1/A16n4nw+i6bI6DcFBBxzmui+HUVuomuQg3gZGSCR746//AK60pUZ72Z5WYYcjI9Op5/Gs+4TYxGwsHzyPX8aybmyWR/LAbb159OetVntgXHAwnBxgVZi0xZCZHYeXHkAH+L/P9asaV4ffxPqMJKmOztju3YxnB4/lXC/H3xOuo6vZaFZuGsokPnqnT/P0rz9daso7NdP+wewkUA817h8EfEOny2c2krdpvj+VYm/l78Vv6tpLWmoSZGwucrjuP8ev+c1j3Wm+WGfaqSEcjGOOP0+vtWddWL3Nu4jQl5VxsAHHoa1vCOjJ4Q0ie+jj83WJDhUzzjP8uv8AnmuM8RQRa34i0+yiujcXepsFmRW/1RH/AOque+OuuGysLTwBp8hDW22SUodu4EZ6/nXj76bFFFFFBhVjX5sDAz3/AM96BHOWEcUG5NvLAZ9s/wCf0ontWhOWAEgwTheDj3/OpEhChSPlY/w55I9vz9K6PRLCSCIzSLhj1U4B59R9c10vhNrrRtZTVYgU3kDZjpk17d4r0CL4k+GEttwXUdobzBx07E/56ivmhtGm0vUJNMmVlnhJQv6+nX/PNSG2uEYo+TvxkHufT/PpWVqKtbXSRuF3Nzk9c0Lak42H5snkHpz05/z/AE03jUwm3kQsGHGRjB6ZrqfBniKbwpqcUMwH2Z2w2ffp39TXu2o2Nj490Qw3iKDcJ/o8n90HnivLPDmmXHhnWL3w5eH/AEZFJWbr9AP/AK9c/dWsun3lzatjDMSr+oz2qxHGLZljjRWL9dxPp16e4rTitTGgRgpOR8uen5fjVpY1U4jQ7s7fp36VKIUdgSCMdyDxntV6CMqC2MhhgHHTnpU4iMUgXdhduR6D29ParzwvKpTByO4PU8859qZL5iqCkeT93dx296mgYiJsoBJ1AB5Fa1oqzQcnBK+mfx9auabiRZrGRlVSrKob1rzHV9Pk0i/ktlgKmZ8qce/+f1oEzkAFnKqOmMDr/wDXqTy22je4KqMfN2pgjeYkR/KOT6D/AD1oMUzDZknIzxwB+PT8OnNMjheIsdo5Pr09f1rRgVZhlh869u3fvUjRGTgMcEdAeCajgiZZTkHnnOMZq7YybSNwyRnAzn/ParM4aCYNGrMjcgE9vetSwuUj34yzKeVz1x1H+fWukt7rMGMbY26jHHp+HNczrGhzRTCaE7kk5IHH+PNVE2KhJ6DgsTxn1/UVJlCBjJBIAAPH/wCqmPbq6bl+bPBJP/1/f/Pd8NuHiVZGJP1yD+WKnt1bSbeW6y+Qp9+Mf1r4h+MXiKXxJ4nuFB3FGJUjk1wEa+XCEcBWBBwB0/zxUxyTwSTgKc84P+f89KfsPnE45Xv7/U9aYZlXrtO7PHTBzTQx8zBHJP8AC3FWJNq/eyxbkDnrg+tQoMyZ5G44A4/z2oLPuIVjnGWyenv0/wA80oIzkq2SRwDjA9qXO4Bj1JHfp+FUhu2nbkjP19s+1Cq2TggFgSV6Zz/+uglld/7uOg/mf8/4UoIEjMEOQwHXr068007ZCCxyM9QOB+GaXnqGLHrgdxjjnpQMls4HHYD2/WkK4wQDz6+v+fWhjggdMDk5PI//AF0pb7LdxXatgDlge/Hc19NfBnxusrQhpOQAH5A//XX01HNHcW6TWx3KyhQAKz9QQWsWWyDwA39DxWVeXK21qXbjIyD/AJ7Vyd1IZncli/zEsRx24FV3k8xHDEAkZyB6fWolnwcJgnkDj/63WmeQVuba6XcJI3DttHJA7da+gdB1Ky8WaTBPbEq0QAMZxknvTbnTkmO4IN54OSTnn/P51lXFj5eEKlWyMjPH+f8ACqF1a/NuHAZeOe/HFVpZ0jVo2Ri3QY7n+v6UXMZVYmZ2IY4yBnPt/Su6Egs9Fz/y0Kg4Hb06e39a52W6WxhIVh5knpz/AEpsVuSpbbmUryfTt2q9BaiGMsCrXB56/wCTTRBGm/GNxzle3PrWfzM7gEBMYBwcEVJLFJGHJbkHHB6e36CqLTOFJB3Bff1/z/nFZk6S4ErfKmMGqancpWMbQOeOAf8APtWNeLGrmJ1PmngHOea9d8MRtZeGI4mVPMPVVGPciomQQkIgwCe56U27kZHji54OD6dahmijSPylOX4yqfhUX2V7dB5hHz8D6dutUbpVkhyBtAycA84/zismeyeSNgqAJ+J7/wD1vWqs1k0caKXLdst+v61l3SyRqRH84Hy56D2x+FZk1kFcySqSOu1T0BxWfNbM98r7ejBiM4GK7nxIdml2cTe3HQj04rW+GN1H9suLNiMAcID39a6SWJluJVxwGJPGcCopEEqSLjaeqj8KzZYGSONWTaH9c4/zxSG2CfKQDuGeOvb8+9XLTRZNRdISoVCMHHQADv3p3jLxJY+BfD721uVN3OpQBTyD6n8+K+eYNM3rNPqbM9zcHerMxO3vWHcwC3nkVj8zc9B0/wD1Vi+be+GLuLWNLmdJovnbacj1I6e1fUPw5+Jth8TtKQMixarAu0q3JJ9f8+tbU9ufPljlH7wHHbA9uKikax0qFp5544mUb9rN1GOleSeP/jLZ2xkg0df+JjtKq55AP1/z1rL/AGWrK71/WPEPiTVn33FrJ+7BPHSsTxW7eIPiDf6tjLE4AK9cHjFZ1tpCP5gEXysc9eTk1r2tgCjCMDcuD9Tn/P60ajoYuomJQMyY5xxgYrO0vSIRl5I98o4zg+mK3LfTvJ3B0GG+7np15/n+ldHZWrlowx3BeQcV6LoVy1km8hiW7qe/qa5z4v8Agp5YrbWLEhDjdMB64yc1weixI1tcXt4MKqkqTzkivPpjLd3lxekl1ikO09MirdtH5aCREYb/AJgd3+fSta2t/l2gL83q36VfFhDeQmGVSVGXBHJ6etd58M/Fclu7aPqRYuh/0fnGM9M13/ijRUv7OLyY86gDuyo/h9vyryLxFZ3KazA0gLRL94AYz6VPDaqGZlYMo+Uev+eK0rRV3biNw4985qxFasWZUZgDnOf51ZFmsj7uQAcHa2M/0FStD5RIU5QgAe3p/nvU8IjDFXcZ4wO1WEjkjYF24bgDPAH1PtVhlQHkKVbjH4cg0r24WYSQgIcHJYHP+enFOUBbtGjyB/EpPXp2/wA9a0rgKssEkI2YP15qh46sBqWnJfxKNwGMjH+fWuGSPFuGcA7hy/rmpFVT03L6ZParMcLyptReOOvapBbGP5D8wONzHnntUjQyPGQASCBwSTx1FJDbsspBU4JGCB0q3sUKdrLsOCRn8evehIwgIYNyDznntj69KT7OHbK/LjlQB3q2HMg2SZ29l549xz+NMCvBIH5+YbcADjv/AJxWvp1yJ13A9PXrj/Oa3Q3n28sXzEN0A5YVzq6XJE7ROeC2cY6e/wDWoZNNkinAVtwPv0/pUyWZt2KsNxPPHU+1TC1kztBCgj0xn8a5v4ra0fC3hKbftDuny8Z5r4F1C+bVNVuL3arB2JJzxmkzudSy8f7I/wA96geRzKDgqoA5xxVny13gEblznk0ySGNQ656c/wD1v8+opyqQoyDkc5PYdvrTXQNt6nHb0/zj9KFGWAZlBZQDkDFIBubBBBxj6HpzTshosfLjpnP5Ui42HnBYYB3E8ke9Ud+1um4+nTNOwHCllAkXjqfSlwdpKsOegzn/ADz/AJ5pAThTkAe5xxn3pNoQkAKq4IBP+frT1RDkABsnO36UrYVSSDuP93r9aaSVGdoIBwCMkZ9KV0URFwzAD0OMZpxdriPycAs5zxg/TNXtA1ibw1dx/vMoxz16cjnP419VfDX4sw3EUVrcTD6E9+SPxr1WTWV1RRKnCL3ziucvLp7g7DkIMgIe2DWcHZPlCgndkkfj7UyK3LNtbIUnr0I/+vSrZiMglzuJwPw7frWhsijjJC5LAA5HvU2kXl54ZvVurZ2WEn5oyOmf8/57+r6Tr1l4gt1kglIuWXLqW6GrN7ab0ZGOJ+gXHU8f1IrMnt5IgFlThR2H9azp5kkVTEMIvO4qc8f/AFsUkcsZvIoR9wng9vx/SuvuUMFmqn94cEYwPl4/H/Irmn8y8ueE3ID+f4exFaiqwZFxwAMHrkVY6INgGcYJH8/5VC9vyS7cY4bvniqzyiOHbHjb1ye/t+FZ8r27qS8mH7ndzz/+r2qk0RVflH7tc9RzVeQPGWZsEf3Tnj/OP51XljAcyKuGII6VUuIA99aFAQQcHgD1x/SvXIkVNMih2jA4wOT7/wA8VnW2795vOCAQuc4HpVeOMNvYqC5JIU4/WnwWohBnlyzM2QAaZeRGQZkwGJ4HUVT8o8+YFUdRxxioWgLlkXoByeMVg3hJYqrEEjjBGD/niqYtHlJJUcHkCqsyGRdhJwnUEjHr/XFLo+km58QosgUoqnp0PFVPE10p19bcYMMRPy9Md+n1/pWXbaxN4U8Qx6lCzeVI22QY6DvXsST22t2sOqaUwkt8bpCvY46GmMbi6ZZz8gT7i+vsf1pRpt7qko38HJzjj9c1rweHI4B5l3Ivlrycnp+NYWt/Erw5pXm2lreRveP93ZyAT3zXm00eh63PJeXV4JLyQ8I5yADn1plx4aSYFIpUZ2Bxz1+lcvqvgprbJnmj3kZOW6E44/8A1V514hljgulsoMuxbBOc5Gfapvhzey+GPHtpdW7eXbHCsinvxjH+e1fQ/jvXdS0p4LqCFg97jYMEjJ/+vXz3478Q6prt+ILyaSF15I6fjWDJa+TbR+YBKxG0uxBPuK+kv2aNMFr4V1YBcG6bPT2P9CK4y50VtK8QXm9DiRjgjPzVPDYvHIxMPJYEnGD+Bq7BpZDDd8pY5x0zx/8AWFav9lbOAgYvyKwTosdpfbGGFY56Yq/FpTNON6k4PB/Hmr9haiOQeZyj8cHoecfzrsdNjYQhFU7Djk9Sa3JtO/4SPQbyzJX5RjBPXjrz/n9K+fvFmoiCzHhmyIE0bHOOv0Ncva6fFax/ZzxnO4Zzg981dihKkFMhABj0NXlgbPmLg8ZHc8d/51oWu10ZimGHRgR+lTmCKNoLyHKywfPxzXtPhfWvtmnw3MpJkbIdWOeO/wCH+fWsDxroifa0uY1UWrjlduRzXJ3Oly26rJBkxN0ABOe9OhuPs5zcHCdBj0x0xW1bB7gG6j2qAc9Rn2/T27+wqYQu4OQM8Bj7e/51MkfzNH6dsdTU8dujoWIwUOMZx/8ArpyxPITlCFXsencipxjI3nlRhVJ4qREjiZWljKqTgZGMCnxwbiZQMRkkAY6j1/z6VKWWSFkEbKPpjHB9aIkNzYS25O75e/8AUfnXGw22LiaJyAIugKkgc+tMNjLgv8xUdR0yKdtA3ZcFsA84I/zgCpFcK4y2ARwV6t61N8p5APzDnjGP8/1qWJftDfd+YdCT79qmFmY2zgMhOQfSlZGD/LjGBnBz+lPMQCE7NvHGfTI/OmqnmYLfLnIPHI9vfrUkUgG4Md24YIxzj/8AXSr5lnL58PEecEg8Djpzx9a3rOZpiCueefQHnjOe9V5bvydS2yMVjxxn/wCvVh4jHKm77vUEMOB2/wA+9KtsTNmTlc4BJ469f5fnWhY2RmulVRkxtkkDHFfN/wC1j4wXzBpcJyD8rKO/b/P1r5JtYz5SjYRtz65J9f1pYVKqRtA6Y5xinAMxUKu7kbv5fzpZJQgzgDjj8/Slwu1jnkDJ4yfTt+P50m11O7ACtz6fhQEOCQuG3DIx0GP5cU1V5UgHHOQRwfX8KeV3EngAnB/z6f54pMEH5gSVPIYdD/nNOwzZYldmRjH45/yPSqBb7meG4wDyePQ/56UqA4UDbn1xj/8AVT8bhlehPCkc80chSw25Ax+XNMJU4C46kcdPT/OPypdwUbV59vSlQgEZI54YMefw9+KYwWRznjJ47/j+tIpzIA/QnO3B4/Kp9vlD73znPB4HNOQrIhZyBJngf1rpvBsk/wBrhEbuNpzngAc/nmvr3QdYs18LqyurTY6g96qGYzr3OTkgnPI7/wCfalhttqDcpLHrkcH396sbWADAfNnjrkfX8qZHDKxZ8EKPvEHv71Zjt5izZJK45JHtV2CzUIwl2gA9DznB+v8An9KdbQyW0n2mxm8ls8gDAb1/nXYaT49yFgvYDG5wvm45roUurS/X91KJPMzgf5/zzVaSxJ2l0EaNkEgccf8A1qxJ4kSbenQZLZGcdeBXRzX8Fzp0ZilMhA2kVSsI3OSIyRjHTke3Xrwfyq/LBuQqpYuuMgt+ZpVuGkjYLHkDGWx0NQSxrbkkOTnkdfzP+e1U5GNyqkKBGeAR/Lj/ADzVOSBY0dnA5GeB1/TmqC3TTTlTFtTOM+vPb/PepXimWQBhmIjjA5Heo7jbKgwDgDsenTv/APW9aosVj1W0GMIWHA/w/wAa9ZnZDaAxEEFMDPpjr+n61hIwKyM4UzbsjHfjr/n1q3YwZQyOpG48du5qaeQL8z7sdMAAfjWfLD9ocTsGHl8Dtu/z2pyxi4ILKoGeGA9/1qjdjymbYvDZAxk49fwrNjsTCHkmACkk8jHHf+dUm43RorFSMjBwPaqslsArE4EgGec5P5Va0SMRW8mpkEOnGfXP+TXL6lapcam9yvzKx9eBzXA+NdfhP+gQHe7japHvUHgT4j6v8OZTZRwyagLhs/ZmPJJ/X/8AVXsOk+K9a1mZ729sDaQyfdiYfdHUj+VHiP41HQ4vIs7Tz5wDjAzzzXkPiTx54u8WT71uJbW1b/llniuWOgyzNJPNMyTsd2ScknjB/wA+tQGwu4huiuW38kOMkjj60S3WuW27GqFWHTHHTk8f561FcSazIzNLqTvu9Twc8/hTbe0kmkbzDlic7v6VavbB7J7a6XOUlUcDkknHr/nivqHxVapeeAtFu5Tnyo1yf+A+/wBK+W9dZdX8QSuoA4HXkn/A1De2v7r5eWX5SBg/UD8/1r6Q/Z2uo7jwtdhV2Sx4BPr15qXxNpK3EX2pVUyh/mIXB/GstLcM0PQqCA5YnB46Hp61ZWx89Q33Qo7dj6fhVuGzDMN6/KD1cdPequr6WZbRphzIp4JGB/np61DZLvt1AUoyAd6tzaeTEkuPmB+71xgelbmmnz4Y2TOFXjGTXTeH2J0q9cDA2kZ/CvlzVbR4/Hd7cqplklbnnI9jj9PSrh0tZsMGIbq359/896twWZaPy2UHZ6jk1dgjMYOCr5GCCPpx7U62tNhOFwxJ6/r/AI1aWLJ8vhkfjIPXj/HNdR4Uufs14YMHy1AIDDP1NegCOHWNPmtZAAzDIyvGRXNLprWLtBICUXIX5T69hUbaXFdM+YcoehI4P+eaxLjwjdW10LiC9ZIx0g749K14plRAsqru7HGAf8/0q1DESgxlgccikkjznJJKnkevH9ak/eRxgRo21SDgHp+vvU0y5IK5R1PPPPUd/wBKkkbzSEliJHOSeo/zzTlJheMRnKLzhee3/wBamqT5UjABM/w+nfvUdhP5F1yoCEHj0/Gsa7gzfO0aFRJkn0psttI2EGSgHJHHHX19zUcWnOpDMSwB5yOAOualkhiKgEDceg9KcbVVdQvzDqVxk5/D/PNRNCZWwRjHv06/pViEeXGANzb1HJ79OtW/JUP8mAucbSPf/GlWBH+8MHgKMcHr37VC8JSMOQoHXJHX3FRoMsVkCqAeCT29qbZXSxFopjmM98fyq9ZMYZCFPyfw+me9WdTgikgjYttlGDkHj8KuxQnyk3HoOMcEj8qmB3MFG3cB94HqR1Jo8W+JLXwB4cuNQunCzFeFzxmvzo+Ifiubxb4jnuDKGtt+dwPXP+etcu5ZgBGFxGcA88/403JjbJIfOQMkk4/zipEfcSoIIAzknPOOg/WlZtrIgB6fdppkCsFLDgd+3Qf405ycbdpwTkNx/nr/ADqIYbqcZ6gfX/61TGRn5JyM449PX9KYRkgrn8Mn2zSyMNrMAST3HfJ60pypPUDsMjHfpVMDYR1z/Lj/AOvSn5XRidwzyM8jjjP5UuGCYyOuTzz+VPxkgLtYDnjtTQ6P3XnOOev41GCJBnkbxkbT34/z/nmRlLbgDlQMEqO/t+VO+VkJbIcnt+v8qDC3mJ8p57g0x4x5u4klTxtxjjpUvyENuHzjufTua2vBtwI71o+jN14/+v6fWvfPBsjybY/MZoyCQM+1eh2tu5YqU28Zz0zx25rQjtXI3EdehH19unWp4rVdoZRgAkEHrz/k1MkLAlHxyQcA/L/n/GrItkCjHQEAZ49un+elKyMgU9SQeR0HFLJGsTK4XoflA9eelR/Jcn9/HwSB8hHHSmg3Om4msWPqT1GPf/PerMfxIGnkf2kvm9mAGc/mP1rat/iBoGo2UknliMEEKGwGI4q54Qtf7QhuJ4nH2Xd054A/lW7bxrHMw/dhQckHPOP8/rUxkWRy0Q5xhlPcUg2ySbEICkZC56/1/wD1/nVmVY58OuGA5AXPA/yKXy2J2lVAyMYBBI96ryW6lPmBJYAjHc9P6elVjZqqlkAHcllHT/P8hULxSOrLJhUHTJ6DPf8AWqJQYZTzk4zzisy8Lz6lZsQWQFQduen/ANfFeqBsaTEE5AHIA447cVnwYZ9py0h9Bnn6VoyyrFbuHBBHRQOuf89KhhiWU/aJm4bsx/z9abIgkk3l8JnoSO5qrK6uzADATkBjx+dUYmEjsCTj1bp+f51Vu1kNy6lgVJ6Dge1V7gRwsq7GLnueR06ZqjPbTzXUccZ43YJX0qxr/k28SWNmcIVDO5HB+v415F428XCwi/s7TyzXP8ZU56g89+3864OSyks4I7u4YtPP8qHb1P8AkV9A/C34dW/h7R/7a1uANqLDcm5c8deh61oeItamvFHkxqgAwQv+fTNeX3+nxtO8zL8+D83bH41Sa2ZZl2ouCMHPb/6/SqlxYs4xITgHgDj8Kg+wiSMFYxuBx0/LjvxVCfTPMmUyA7wckHkg/h7/AMqY+mB3AWM7UGBx17+nrWpaWASNWaMkHAOR2/8A11JfaYLgQRhDtMgyA3I/n3/lXvXjCNbb4YwNJgGGJSMDHavl2ygFwst7NyxYgr6+mPepUtftFywwzDBwQBz/AJ/xr1b9nTXILTUdU025dUnmbEefbt717HrFlDbO0UqBxLnaTn2rk3sGsnaB+Y35BI9e3+fWrDWqIRtPvk45FO+yeWse4YXoCvQU9IfMjKN/q+MAjI6+5/z+dY3ktbzhVUBSfTue2KteSrxMm1sEZAxkZ9Ku6Kpa2dGGFznv+Rx/niuosWMHhzUGKjgOcevHtXzZBF/aGr3coJbLNzj/AD/Kr0EUenzOxUshPIHT8MVoJZbiJYwQuR3Gf/r09LXb5ciDAz14GP8AP9BVk2O+IShAXJwOMc8e1TiFVVXAUHoxzwP89atWu+KeOYZ+Zhjnn/61dm8kklrHdWgzJHkMF9Sa01AltoBcIPP+7kDA65/z/wDWqH7K8s+yKQ4J5JHA/DFQtDHDKsZTcxGAwPAPFOfSo5Q8jLyMAAYxVcWs0HmMCHB4AB5A6fjTF8hZN8ifN94rtyeep6fX86lUhmzESVfvk/r+NPVAFO07mPTAPXn0qJZJZp8SjEYGRz/hU5hQOyQsCo/HA7fz/nVYmRWYnfhRn5SDz9elUpZcNvTIiyDlf89akgtluAxLMXYdM4AqnJplxHPlBkZwT0GP8irkcZcCMD5zj6fTjp/n8XLaJFHhuSeRyetAtWG0ktjoAcYAzQLZ2Xc4XaOcn6+9Ne1YYPy+YR0HXj1/z61JHG8XygqPU4ySBQkG5suAS38XQH/P+NOJHXYVUkAkEc/rUbwhXZy4cOc/J1BrMubUSO29cqewH+fSpbS92yrvYGJSNvc1Lq1lLM0V15vlpnp6j05/zxXVQ24NtFI4G08ZB/z6mnX+q2HhHT5dRviCyAmMdz/kV8NfHL4z33jXU5bKFmSzDlVVTn6f5NeLKjxWqxgld/J568f561KqyrAv8Kk+v49aC4G0EkYOeO4/+tUqkI2CuxgPQc/jml3rxkjjuD2/z/OmFFVWDhtx5PbPSnKpIIxhfXGfWovJJYMchcY2/j0pwLRynhDtwOxzj8KVlULwTtZepHHOaQMARjDDH8JzgD+VKwVQGJ46ZJwQf61BGmzABxk9+ffNIpVMjOcdWz1yP/r0ucKWC7O/qKc4YbmZeRznH86ZGpYBcAEnIAPNOwEDEDP07imAlt+R0/LH5VLGNozgDAHGKTO5tyn93jCj1/DnB4o27Vbrk5zkc/5xmhUxnduG7+H06/rVnT7xbW8yCC/b0GPf/PSvqP4J2cWtzp8yl8cL7c17BdaGiXcwjByvGfw6cdetVWsvK/d5wDkk5Gc5/WkEcoGDyRjjHX2HFOjjDH5h8xOCucZ/H+lTEMwAKjLDkjHH1PFOWJmQEISW6Mec8U0xF1GeAMDHXk//AK6syQPCpkkXEBzlmGMD/wDVn/Cub1HXI1/c6cQ0eNzHPOT7/wCetYr227zHuFB3DB/T2qpPp0VykmzKsvIweM4x2+lepfCvWrFdOk0MToNWbJjVs8j/AArsGtZWcxTHE0f3s9On+fap90UaMx+Z8d+vTn9f5UjPYTNy4MmcgEde3So5pot+GJIzySen4/geac91bJENj5DDkg/0qmLpt/7vDHnI68HsPXrUJaV2O/am70NVrmEEDY2Sfw5zVNDIkeNgwQeAcVBMsZjWZsK0ZHOMA9Ov5dK6/TZhc6SDGxL9+eevX0qayaNHBbhjzyMgf56VPPEZ5lbcChJzjj+falaEHbkjag4JPSobjfOGZQBjoAOv4fSomgS4YlzgA4ye/wCNIYHmzJhEXjHGP0x6ZzWZJJY2iYmc+YV4ye//AOuqyymVDuXcW4XA6DPSr9z5HhfTZNQvyuGOPmOG+nrXz74t+I0l3PLp2jDcJesuDwDj/CsnS9BFli5vXaWeXncT3/z6+ldX8OfCg8Y+KT9q8wWVkN65Pp7fWvc/FN/tVbSJAFi+XA/Lp+f61xd1GsVu7j5pHUsRjOM56/jXJXVmQu0fKcgkD1/zim/YCsZLBmJ7Z4GPUflVF7N3wEUhegzz/wDr/P8AlR/ZzAEEkYH3uox7fyqrLZt5m4YJ/L+VMWxEALsvYd+D7fTvV2CyeQCRk2J02lcBcVd0zSWvfElvEy5RWBwBkf55Fdf8c9Vjs9DstJjb/XAIyp2GMCvFU0lbO1jh+9G3zD/P+HtV7TrMwtmADBzntx+Psaou3/CLeIrPXbJnxbOGlwcfhx/9evqiw1W38W6BbaxZ7WkZAQh/hNU7m1GpWoMh/eqAQMcj8/Ss5LURNsk3dSMjr/8AX7VPjcSoGFUdSO3bNIkZRyo6/wCeapXNpv3DkYHRT0wOtV7cebG2TiQc9OuKtaeCzhNmwbvm4OenH+farfjzUh4e8MyW6sBJcLtx05PuK8U0iHdbs2MuxJHJB69c1tRWqySrCUA3cbvbipY7eSKcpkeWPuYwP8/Sra25IJYAqPcADPP9asRWvnqTkMc4J6kdP/r06CMpMUZW3Eg5POPxp8tk8o8uIH5TkgHBbv8A0re0KYPA4XBI5Iz+Q/nW9HdCGMedgRjG4gDjpyKu3FvFJZLdWzh7YgsSnb69fWltgLmEGVVwf4yRuP40CwBXzA5I6jJFQ/YZVUFQzHoffPen/ZJUDLJEAPvYzn/9VQy6NbTh2EpTAPCnGPwzVAafJAuIVJ4+UZwD0pixzm2aOVAGz97bRa2a2+TuZiMd+v40j20tyyxRrz93HYjv/T/PSjfx/Z3Fidxkfq2O+cUsWnXGnxxM5GHHyAZH4+3GKtm4lhwrxr5i85I4I9h+VSI8cwBbAPpT/KjkjUxAlyQA2Ont/Kg2UiqPMPP93qB0py2rxlm5bOCRjnPrSfZ90m4hj7E+/wCtQ/Zd07HBZjz9eP8AP50LbyhjtBIPA7f0+tIbf5MOhIHQd8+/+e9QSwyQBWQb16nBz3PH9ah3SzSAKvcFgR/nuf0FU5tHfzBNHnBILD/6xqppcUviTXXs55THDbDdg5AwOfyrpta8SWn7q1tXXMQCkdyfr/8AXry74uXk97pIBkZgB052kfSvivW7dINand2AkY5wpyR/n+nWqYk84BgCNhAxjkj/ACaj2mRwvJAz1Xt/nmlA2qQFJOeDn69qcik8Hd025HH6/wCe9KSS4LcscnBJzSEDJPG7PHp/9ahpArqFyDk8e+P060rHjdgsAOp/LnFMV/3YYffB6c4pVQZbBJXo3uP8j9KQoCBltx7HHT/P9aYTtXnGSxB9R/n+lNB46Ajrlefp3pWU5k2Z4Gcjp+H/ANencLGfmJ+buMDOD+FJkIhBXtgjPAFCn58gNnPGDgDmkA/efMSMjge3elVFYEry3HuMdabHIMY3YHUeo+tBkOC5OVA4Pr9KUBmGDuw2ckj8+Pr2pzyKwOCBgDsTn/OKiELPEzK53p6eufQdq9d+CPxDbw54kt0uD+5ICkE/pivtq48vV7WHUrRiY3UFwCPasa5tQ6+aMsobGR9386phWVSrgM3bd+X+fpUax7JSWIyOmOKf5sZCIx+7nJJGCfQ/pUsRRCPKZcnkZGc96mSBxtdz8gBJ55/zyawtVkuL+dUiP7rB49T/AE7/AONZi2cdmjNHGPckd6oiNpZXKgInX1H5Umo3MNtENn+sJ7sBnp2zXO2k9zpviK28TxM0Lx4DIOhxjsK+m9I1S18V6bFe2RBuMKZMN09qlFuAFbG9lHzA8ev+NIEtzGWEZVwcYI4P+evvUYs47hWWT5HJxz/WqKae1qMMpdck8DP+eKVlK4WNCPXb3AqtOz/MGCscHPtgdPzqB7d/LDfMBnGM1HNAzKzFgNvUEcY9/wAqoyoka+UuJN397HHpn9a1dAu2s2dWGIiBjGOO/StbiWXeqnZjGMYq15rrJsKFeoz07f1wKbOjoBxuVv4SOvPvU2VYAkDcf4Vzn6U2aJmtmYtiQDCg568fjmse0kuJpHEzeUmDySOR6daY6edJ5VtbC5JbBI5wPUenSjWtY0j4eaVNf3siyXaoWW3L85r5k8bePNa8a3ElzLNJbWbnC2xBwMH0/KpfC2iLptp5jxMJ5BkEnOR/nNdFJZCHSpppcGUfNsH+fpXsfwi0oWegvqPlhHm68HkDvWleqbi/mcqpBPUfXPSsnUYDjKx5LYGQP1rHu7AbVKIc5OF6jr/KovsPyNvB5+6CMg1SktQrhSuMZCgD/PrST2W2EK7deCM/rVSSwEeBt+frkjkj6/gaJbBXEQZST1OB7enpV42QVMhtobnH611ngPSAbttRIxHGuAx6AdePyFeaePtRHiTxbPCpd1t2yoByOPf6YqnNZwMYlDAs+AR6D/Iqp4gspdMjRrBN6sAWCZ5J9P8APasmE3cNswu7FjHMB8zYwD/k103w0+IkPgnVZLK+ug+lXBCx4b7jfSvf57WO+tlvNOlDpKfMDDGAPas9lRziZQWB/u/hzTzAwP7vgep5/wD11DJztfAQAccf41A6BeoAGcc/e9u9VFgWOSRw3GNwTuKvaBAZI5biRdiA/wAQ6iuN+IAl8QzqIG3JEehyc/T/AOt6VhWloGgMagKccgL+fB/z7VaitVVThl3/AHfk/wA89etWbeJQrHd1zjjkn15+tW44UZQpG0jPJFOjgaBxIVOF4IHpzU9xCrSrIw+c9DgDk0iO5ACHDHgkDBP402zibT9VVSWEcgLcDqecn+ddXp0cN7b3VhOSGu8hJCfu59Pz/nXk/h34l3Hw68f3nhTXEeTS5XxHck8LkmvdIYYJ4VudMdJ7WZs5RsgfSmMmMFnYYyCp42/jQ85VdqnJB/8A10CGVULM+75cAE+//wCqlAL87Apz09ef1/SmqhlIYoAN2cnrnv2pTAtx8xUuRnIHb/PFQyWcO/O3k/3ePXrUcih3UWfMi9wO3r61518Rdct0uYrSOXy7ggFmzznjv9a6rwnr9j4v0qK0nuUGoWwATJAZzirDW89nMUu/lcHGQeSP/wBWKlW1iYseJM5+mMD0pRbbnAUbM85I/Sl+zuwUicOW/hB6H+tSOZYgx4KgclvQenHtSRtvBdojjGQcZyOv1zSxHJLbMN0/z/nvUnynIK4BHof89aimb5iCoBIJ9zUKk4BxnscfQevSlnVSrSpABgZIAx/WmzRKtmbiYeX5YBIK4HXmvM9U8TC4maPT0MKNlXl9cVHo8Egu/mYsW5ZuorB+L+pR2umbEGWAKjHbt/n618c6rObjVJlUAgNye/tn8PpUFuypDjbhjzwe3+c0v7tBuXhiO46f5/rTeiMzAliOTz1FNVlDgMwBHcYOakUIwBwCw6HjHTI/z7UxkyWwCTgYHTn/ACKTZ8pJGSe+TkY//XTXCDcqsG56KucnJpu7jyw205GB1wOmfagYDDkADjg44+lIreh3cdD170roSqZAxwf8+1RnazFgxO04OMEfn/nr705Sx+UAkZ7DH+e1I244Qdzj5e1NELB+GI6fh+vNKd25jncw9sCnDcEHzYPUn2//AFU7CM3yKOnTp2z/AFqEKSXyWx2wOn+fepYyfLww+8cHjPvim4OWAbA4znsPr+dDIGJYc5+X0/I0Q5csAPm7k0sk0lq0dzbj94hySOOQen+fSvqX9n344IkA0fVZVMTABVLYx17/ANfevpJoYbi3jlspUkt3AK4Ocg5/XFZs1uW5wFAPp/U/hVaWIjcgT5gCenP+cVmXckNs+wr+8B25HOPr6d+tXNKgia5T5Rgjkjp/h61dvQYtysDsxzz/AE/pWHcoI4mZRg9Mn/GsW4zcSliBwP4vzH5ZpJlWNCFwAnByMYPcfoay7m0864QoCpHQfj0qMx/NtZQYcYbaOnpxU+i6zfeELv7bpsp+wqwMsJHJGeRj8q9u8K+MtK8aWwktHWGVPvRtjJ9/zrcmMEDYWFlIx82Dz9Kha0ZFDAAqw+XHPbvVd7SUOV8zCnjgjOarPbXCjiTp6Hr/AJ/pVV4LhjhfvE8c8dKiNvOMiVhj0/8Ar1C9rKrEyyDbnPTH1qFlt7dyx6KMdj1zn8etOS2kmLXMp+z2453sRg+361vaYbTUrYy2V7HJ5XBVeRmnu08CkGJipB5x1pn2l3BDRuwPrnI6frz/AJ7tDSSEsqseMnnoD1/nSqL26kGFdUyApx9efbjn8auy6eqxb7+6QRqM9MH/AD1rz7xT8XNO0SB7LRod16BhZCMrj614HrN7qfiLV3vdWmaUgllXOR/niqcFu2saolukYVYX3Nt7AV6Z9lHkpMiquxcbc4x2Gf8AJoawmuopZjufHPH+emM17T4PjP8AwiEMUGUIHOBilkU52AjPQ8/d/H9Kq6jERGoZPkIxt6+x/wA+tVZLLeuT9SCTg/WqdzZMEG4bgMgjHc96rNaKvzAbc9QB34xVO6tHdgcZRjx6D/P9PzjW3diJQ2e2zJPFPWNSFAU/d6A8n8f89anNp9qmSGJMOedrH1/rj3710HiK/Twf4UeKI/6ZMuMY5Bx0rw+2vYtGkWe6UzXV2c7UwT9ePqK6zRfCbXanVLqQW0YxlJDjgf5FZXiL4haJYRi0trcSyR8FwMg/T+f4VwGo+MtQ11Ht7WMpAq4IIwfwrnJtFWdCrg7s56dD3ruPh98W9Y8C30Wn3++fRWPAbkj6GvpXSdZ0vxnardWMqJu+8jdST2/z61NNHdWrMoRnQjG71FQpKY2Z5oz5bYyoPIqCaaNA/RUxlVz0PTH51nyk3NxDBHEyHIO4DIXmqWseMLOw8T2XhKBg890uS6c4+uPbFNvrBtOuZUkbLE4Yk5z61kT6U8CmcAnIGVz1P+NR2dp++3HBJXJB9Pp/np+NXF8vzQjDEjcqGOMVJNbSOy7GAZeeTwf8/wBauRuDGFKjI6gHj6n9aR4i2CCcA8nHXjn+lOYRKrFUG8HBbqMf5z+Qqs8RZRgneD1B7Y6f/XrW06fN3aFHAI4bJB3fp6V5L8ddGgm1dZZFb95gAg8j3J+tZHg/4g678OTDEzfadEPJjY5I47en1r3vwp8SvDfjdP8ARpRDcYGUmwuPoe9dZ/Z6sCRIShBIXqfzprWxjXDdegx3/wA/1prLKXwIMrn06f5/rTjbFiERguOSgOD6/wCeapy3Qil8jy8OTgkduOf8+1Z9zDNCTK1woBIwC2No/P8AWsXVPEJW3ns9LOL4rgP1Geg5/wA9a8Bnv5dK1eW38Rwym+ZiEuG4UDPrQdbk0q+i1HTHdLiIbgd+dx9q9q+HPxZ0j4iI2lagot9ZiAVgwA3n/ZJ6H+dda9hcaVIY9pkiJJVwDwM9/wBKct1DH5iOhL+vTH9D1q4ptdoBIyRn0PTvU7RRxJ1QoR+B4+n0pZIB5alZAI+pBP1/xqukod2jDKrKeScY7H/CmvBErI3mjGMHJ4781XNwhZE8tlx14P6H8KFSWSYrGCoA43HHHXvVyCxmjZUYc45YnI/Hj+frXK/EDWYILT+z423ecNrt3/lXnEek/Z7fYg4Jznuf8Kn0uU2rSyNlUUdOOPf8q8Y+LnieOX7SoY4AOBxXzrHMZyZnYEk81IzCRjtG5emO/wD+v+tMI+dSM/KQQQO+fWnyf6sEr1ADEHGOvHH1pGGc5UHA6g8k/h9alEYkDBfu8cZ6D/PHFR7zuLYyxAOScj6UxHEWVzz3B7/54ppYAMhB2nH45/pnFNUEDBAEg6Y5603Aw4HHuOjenNLhiTgAqwznjp/WlBIO3oCehORTY225Ygb1wCCOlPCEEENhVB9/elJyWUhs9Dg9uKaT8+FXJxweec9v50pXduIUKSDwQAM0wqWJjH3B1B4/zwTUi5Vt2GCkdR06/wAqHA+Un5ix6+/+cUbNgK9iSfpTHJbnbsHoBznv7fzpEGVBBbt2xkn8aciJgmNsSDkEDj/OKeFGcuFx3B4H4/nVvwtEy6tFNBMFcH+Ekcjmvs34feJ7y0sUjeTJVR948fT9K9GttftL4hJGRWydueMf5/rWlLExhR42VkJGCRk49KjOjWr+ZNKApAI5XGcH1qCxgVjLKBtKsev+P0xUF05vXA2govHOf/19v1rntUkae4eBPvKRkYGVP4f5/KqjoqKUGSQPnGeT7/8A6qheIT7xySRhhzj/ADzUL2wiYDIXsSB0/wA+9QGHbtOFbr+FQiFxIwGHQAhlYZH+etVDC9rc/bLGRoZ0IYRqcAnvXp/hb4rxOi2niGNbeRRhWK53H3r0a1EGoxrNZTRvCTn1x/nFJNavGjBlXHXIyag8oZwd4x69v88VXljmZnURuIi3Jzn6fz/SqL2bK7gF2bnLbeVp9vodzdAs8mCDnnjkg/5/KluNMtNJtzc6vNGlunU569q8K+JfxQu/HV3/AMIp4aBjsFIElwvcDg1S0WG88HWy2unXslxM2C+85wa9N0D4l6pHbRxalbDAAUkr83/666i2+IWmEmKVVGMAZGRUF78SdIsYXkVc/N2H1/z+JrDPxfk1GOVLCBQ6jjHUe9cJrmsax4glCXkskW7lkH4ZFc/q1stkyRogZmGTnlj689PSsqSwNhZTT73aXqAWHHPpW74I0Vo7JtUuF2tICCCfxxgV21loV1f3JuAoS0TLMW+XArL8U/EDw54b025t9NbzL9DtILcbuB+HOa9H+DXiKTxV4OWWVRHIDgkHPFdE6ASvGdpYHjvj3zUdypZVBDZyDz61CtszTHnCMcEkcHFQ3WxQuUH4jIB4qs9tlccrwDz1xkZ7VWv1SxtFmcEs3I+X8Py5qnCitBvCg57Z7dhinCBYwCFVpCSAM8E9a3vD2lP50l9e7Vgj+cMe/c/yryPx941TXdXeW0YPbWzCLA6Z9fz9Kk8N+E7TQ7GbxL4ifbI/zWsfUA49zxmuL8VeMdZ8b3Oxw1lpYxtCfLkdv51mrpNvaQKsZ85gMEnB4z1P5U37GIdpSPaw4HGAT/n+dTfZnYrJJHtwOgPOO1N+wrPsSWJWBI+8O/8AnvWhp5vfDcvm2EsmB95ATn34r1XRPjPNDZQrqlqpAwrMQa6iP4maDf2wkDYkx069+35/pVeTxZoMqed5gD8AAfX19KZF4tgvRNa2ihpZSdhYcqeleI6da3/hP4v2z6yXeWZt0TMeVBwQAfzr6K16ATypcY+WU/Lk9cHsfzrJkh+fynXODnO4AdAcVWnspd3nuMShs7RwDz1qKERX0mJV23I5ABxk1O1vKgCSD5T2X6ev4U8ReXhTyT0IPXqetTNmIopDAHPzH09aY6GBoyMMpIINNuLZkgx1cjI6456fnTrXMRQA84ycdB+tcP8AGi1eTTra4RC+TwSuOa86hVUtEaWPzBtHyMQe2P61SOixXUi3UM72s4wwVflz9PyrpdM8XeJPD7AWc8twV4G85yMZ/nXT2fx18SQyiO90uMgcFgOSfw/GtpfjzOSg/spG5wRzkVkXnxZ1O5vBdwIRtIPl5O1fUe3/AOqtZvipqeoxxFLZEuOOmP5VENVvtaSU3EhjlxgYOAPTnPFMsrh7CRPOB88HAOfy4/lW1rXhyy8f6PJaXMMcGoqCyS45H+cV4SLaXRtRuNLvlKS2pIjyMB+nt6VBe6RDO8d1byPaXkBBDRDHI5HTrXq/gX433NqY9M8WRBLdf3S3RHLDGATXs0Kadr9qtxpk0LxN825eefp271HLoKoRukc+hXrTFsbgMcO4jHUnjnPc1J9hMjITIwz78Dqcfjz/APWp39nuG2gsOfvA9eaS30pfL3z5PQkZ/wA+gq59ltxj5SAnAI447/060rsYEeSRUEQBO4Y/rXDaj8QHltri1skzckld3XA//VmuUtbBpMz3TM07n+I9Dnr+lTXESxQtEykso+mBj+lcZ4m1OPSdNmUEiRSQeOcV8t+OtbbUbhkV87s7/rnrXHhAoXywSSf0J7UFWBBHLH1Oe3c/1p6Judwcf8Cx19TxS8KwJC5zkdCf/wBdLIVKAkEDdjnp6UxnXywAo5Uru6A+w/OoIwdpw3zEcMDgUu5iEHzfMR25qSHaiqedp4HPAqJcN8xwQRnPp07CpQSoUYB3cjJ+ucfT+tRh8OMoDkYOO3+TSMUY5Ocbc5PQ80RxjcSFO0jnb379qklYxMcDqOg6fWmIC5aQvzu55poA+VSOvrz2pJVfcHjRc54OeTSxndhgg7jnv05qVEO7JYZBHTr/AJ4prEAjccKcc9h70MAzbgQc8ccA0OgZlIPbnd2/Okb5s4BySfm25wKUZxuXO7gE54P0700TtCW+VWCqOG7g/wD6/wBaueHH8jVFdv4zgc/5/wAivrDwLdeZYquMBvfGOv6dq0tX3wTEwSFWGM4b16frj1pmn+MdSsZER3Yovbn/AD6/l71u23xBvby7htRAwLkHgEAj1r1GUfZrGNFjx5igkdMn/PSsm9aOwt2w+ZGH+f61zNtvIMrfM5BHTp/WqyoXnYAYyDz6f41OYkQHylHJ5xjj9f8AOKj8ls5Mm72PO3iop4liJIK5756GqvlSyMcABGPUn9f1qI26wbgOWYnGOoNU3tlu5W+0wkv/AAsT3+tWbK71vQX8yy1JlhTkQg8+v+P+TXaab8Zp7ZVjvLNpW6kg4/EV01t8W9InTMkbxn0J7Yq1/wALQ0NBnzGbHGMj8z+dZ178YtHtR8kRdhzjdn19K4/WfjLqGozC3sLBolzgsOua8+8W6vquqAR3OqMTIceQWxjP/wCr9a1fDnhe4srdpreyaCaU8uFz+J/IV0Ft4b0zTwZ7rVFWV+q5Hb+Q5pl3rfh+yXAv45wPlYA/d5P+elMg8V+F8oWlSMdSAef146/55p2p+L/CMtsluvkvITtABwee34ZqebRbWyht7q2iYC4GQM8fp70ya3SSRvO4IXJI78CuR1KRXlYZGOo+b3+tYeoyZ1C1skLfOQBGVIx/9evZ9F8ORWGlxPqD+RbxrkAgAMee1eWeOfiDfa3K2kaKxtLRDseUcbh61wTaXGEaOQGe4OQ0ueT2z/n1r2L9nDxL5Gs33h9wFRU+Q+pGf8K92vIPsd1LKygl3JBHHB7f5/wqNcJHyDtY8kDJHXpn6daWJPmKrz6+/bpVO6j868EZPzYAwMf/AKv8KS6hXnPJyOT+oqndBZmaOfDL2J/l9aY6rbx5VBvB4B5zz6fnzVrSdLa6IZkVlcf6zGAtcJ8ZviLFoek/2BpFyWvCoWVlbovfkVxvwZ8Mpr0jyXAJtz88hPQmpviDqFx4q1hNOQAWGncKnOGArKe1XYAFZUwAIwACM0x7TDlQgG489+vemixdhvfDPnA3LViSwdUjJO5ev+f0p0VqDIqcjAPIHH6VZt7UY2qCWK/eIwBn8fWmPp0QkbzEDZByG9Pp29aiFpahNkcZBH3iBycdvy/kK14LG3nijYQ5ZRyo/wA+laMGFnikhhaNo3GTzgkf/q/ziqvxc0x59LtPGCEtLbMq/KCe/X/PpXqeh6l/wk/gvSLuAhmZFMpH8OP/ANVShY2byHJBjb5XOBk+tCEi4EUgO0n7x/p7f/WqrLpi3Tu0OFYd+hPX/wCtVeLfG/l3ZBA4D44+uelW5rMRjKbnAyQfrTYg0mY5FJJ4B7jPuefWobi3MduqmXJHPBBPP9KEQtFvkbMn9KrkeWTMUwCT6fn+tYPxMj83w5C6qSuANp4x/n+teUR2hWMSM5Jxjaf5Y/GmW1qDcnAyBwOR/ntWo0DMxkWTaw5yO/tQYJJCpkJO3P4H1pIrWBtuIyAwySeR6H+lXDbpIAo3KOnT88frTyHRgY1JYDlvzNdHZSvcMrnlkO4gDP6Vp3MMWoQeYigSoMcYzn/9X+FXNEuZTdLasBHOpyGbuMe/eqvxY8F23ifS49Ys0Ed3p43SFAP3mP8A9VePxMLqzS7Mf7zcFPr06/pT3hhmUJexmVWGABjgn+dW9Ol13w3KlzpepOlsOkCkgZ/mB/jXougfHyZMW+r6ZISvBm6Zr0rSviH4d1mMeVfJG78FZDj/AD3reheyuBvS4jdeMYcGjzbQqwN1G38JzJjFVpdS0qxYLNdxqDyBuz079KwtV+IGn2KmK2KzMDjBOfrXEaprOp60VdJXiiJOY/XA6Y/CrOn6THBCsjIBMeDxyT6VZW13HeSTs45Xmq96ixW0s8uV2ADP+TXzd8TvFa26TsXGVypGenb/ABr5984SyzyuWIlORk5wOwphAyyK3C5GCPYUm45VsbNvTPbtgChX2Y2jgdAT19KlUjDZ2hicj06f5FNkkUAkLjHOePQ/5/Got3A7k8cnrSjkEDOO3emgspYoxyhJz6c05VBLDZlyMcHFMjzwDnGeOOcU4kgZJOcYpjkLjYcMvUjjnP8AOpY8soJZiMc/h/n9Kj8sq2AGy2W2nvQyhSdqgnHBPGPX+ZpcqF+Y88DnqPek6/xdD0X3pBnPX5+/GOKkClyScc9Pf3pGyA20nA7A/wBfwpWLsyjGQDgfU0inGAOX649aRXPJDAjrwTxxzUj42qMkYB6A9f8AOKjRCCSxADYP40pZnGefL4wduQTjr6elOt5wbu3kdcKBkMeDn/Ir37wDr+IYtkuAAMgfT/Jr0e6nN3kx5yPl469/yqOFWMoyRnIHHJB/ya0/DFuLjxHGsyKEQ5U+mfpXst5OZhGWC7Yx97GAeK5S/H2y4ULu8tDyMZ/z0qpfp5eEVgNx7847c1HbQeRE2UDyvz9Rj+n9acsZhBQcyEcn3/yfzpfKaNj5argnGeemf/rimNp6K53gdjgd/wDP+TVa6ZGVlK7nUH8ef/r1nvA3GT97jHfOKgeCQsdm0c8HPaleLy3xEeRz078nj+dKbdphiRAxPBO3PrUL6ZaSOznfz3Yjpz/jUf8AZ1jyqhxgYbuCPXPTpTDp1oHyCFTocgbT/n/Ck0sXt1qAisbceSeC4xwp7j6V0tr4JsNMmk1TXZEmmPzpGMY9c/y/+tWD4g8bX97K9noWIYhwGIIwP8a4m+s7q4KNeTNK5HJJ4JP0+v8A9as/+w7KLzGRXLsMEZPP+c1XXRbI53LL5o689OetU9S0uwghjuIw6uHUbjzX0ZcRIvhbw+8IdWZF3/TjvVK+QGORGZSGBAOcc/8A1/auIv7RLaKe8kYhAduSRgE5xWv8J/A8muXdxruqp5drb5eEucHrx/Kn/E7xTda9MNL09zHDGSrMM4x0+lcC1klhbiJACmADkAk8f/Wqn9m8mTK5wSSN/PPuaZaX134O1211a235d/3pRccZ5zX2VpOo23ijRrTULaVXDJuO0A4bHIqks8tuJF42E4AOCR75qZZBHA2CdvXcagkAVN/LODzxwOeBTYd7lt4O5ucf5+hqnKy5CuAZVztwOP8AP41bsNKZ5PNuDgA7g7dAB65471yHxS+J8HhGwfTtOXN3Ou0SLyF7f0r5pu0kEf2u6laW8uT0f3P196+k/hzojeE/hhMzri4nUtuxzg4/SuNgtXeRrhwMSZwxx83XPNPNgXYSeWe+AO2B/KkurNN4HJY4PH+feoJtMeONo3X5iCAuO/8An+dWZLNWtkjdiTkErtGQeP8AP+HSpDpyIY8Rg8cj2pILPG5owc9x/WqtxbGEyyum5sDAU9P84/nWd4ctWumluJ0cojcZP4cV0lqhfeYl2gNwAeDzVxIJJomyVGBjOMH6+vSug1HT49U+Hl3BOmYOSMnP8uvrXnvwO8YnwzqF14d1BZTHM+ICAOMfzH+Ne36jprWw/dYMZ+YOc8HHHI98UxAs8ADnDY28Dr7fpTGhMW6L5W9NvPTjrUFxahgDIGwTgYPI/wAKZOktggkZPMjABA7n/wCvTo57fU1CwEIeMhupH0pzxr5ZSTJOM+uf89qznjfOSpHPAPH40s5+0xkD7oznnGf84rkvG8/k6eqNnyhnjGOteeyxRiKPvIQOB6/59Kt2tl5UOSg6DgDOPX+tWPs7KmXH7tv4Seg/n/n8pBZmNdyjCnpnt7fnQ1uWbcq4U9c9v0qf7MJI5A4OdvJB+nr1qWC3JRk4DdMkev8A9en2DSQSFXGzHUE4GK6S3hPlIYiQO+TgH/JpZ4GwL3PzL129zwcn34/Suv0h0vdOktZmJF0uGA46/wCOK8O13R/7I8VXFkFItySVI+6Of/rVRlgy6+Yc5PGeAQaljVkbdn90Pmx1x3qS4iN2AzKTFxkqKpf2NYeYDF5qO3BCnH6A/j/k1s266tbxeTZ3TKi4Jyc9fr/nmkhXXIn2NdOV924Pr0qzbwSz/NdzSbs9c81pQ2MSQ+ZBkuBld2evbn866XSYxcwt/wA9lHXuCOvP61rLGsswcrhojjnn0/PtTGtjIQo2jJI64zzXHfEPxFDpunPCZCzopJzjHP418X+PdaGt6hIol3rnnZzj/wCtxXLLGE+XaBn8wf6f/Xp25gqEgDPGQaiUbVdQwyOSF/ln/wCvTtyoVKgZzgn3o5WP5R1UY4xQYlcEADHTGeetEnyblGBg889qiAAyMehB6/X6U+MlEbco3dMj3x+Ipm1lBLDkjgnp1P8AjTwVBDYIJ5HY/wCTQ4G3APzc9u/Pr+NRbSi9yPugFsf571LEQsX8Qycgnr7U2JlchTkA5wcc1M0gjiJUE4zyfT0H+HNNLLIm4blI5PT8qjT5l3EZBO7CnIP4UB8Z3c4I+8PSnFizrh8tncfXGOtIMlgc9OPf/wDX/hSLJkgjAIOe/r600N5jAZ9TgjpweKdu2q2R37nI60qyAuOWwOe+TxQ5XaPlGRx+NLMzmHZj5G4zgj8eaQFQuPmyvTjA6evTviuu8BajLbXuxWJUgE4Bz14/lX0j4f23FpvcErnnPXAFankP5gAznIJyOn+eaueFozDr0khJGWBJxkdK9P1i4ZYFVPmCjb68/WsyFDGjyMOOcnr1HrWRtNzOZHIK5ypz1I/+tU8MaqSxOccYPBzj/GorqZY2O3Jx0Azn/PFFpdNOxV1yg7kdRj249aS6hbzdobBbPI6d+DUbxFpSu05OeO2KGgJVVyTkZwe/+c9abNa5IUDKtzkVGbTgZIYAZJPr36f55qMGOHOOcnoR9Khkt1lxkkk9jzgZqtK9vaKxHO3lj2yDj6U7TNCufFdwCQ0WnRt989T2z0ru0Np4btBZ2saGMAIzk/MD9e9cdqKzXHnz3UrEHJRDzXLXEbRxloV2yE9V9PWs7ydqFpxmQHHAwR/j3qtJFvIIGG6gZ4H/ANaoWgL72ZduO+fc+n+fyqrrEG7StuNqqwLkV7p4S/4nHgeNl2ubSPAPTB78f0Nc1e6q09uCOPnIyox0PI/z6VzUtjN4r1y10K3VmjZgxYZwP8817X4vni8N+F4NGs2WKaONR8vc4/lXiD2h2szuTNndxwfpVGS22kAfOxwTnnH1/OozbmBfNZTu3YBH5UjW++JzIpcP8q7xkjPeup+F3jGfwJrDaXeyn+yblshmOdpHp789s9+lfRFxFFqVmLmyMbJIN+en/wCqsqVprMbHyY1JAIPb/Jqut8iEMQfL6Nkck00ST6ntFmjEKADleB+NaiadBYRNe6jLGqD72T146c15x43+JEt439meHxviY8uB0H+Fef3OmCS0l+2YmvmBGX5wT/8Arrz6e0lGr2NnPIN3nL34GT6V9c65aJb+FbGDZlAg4Hrgf41xa2iskLvuAGc5JA9qb5I84nB2sPl5xgfhTxYCI73A29Rx079O9Vri1kLsSTjCkZHbHT680W1gkgcnAx2yck/5xTzCFiZgV4JUkjP0/wA+9M+zyiIttYM2TjGSfpx9aie1+0ROrjEgwCQMZNQ2MKQRSQRoOT82Pp/gav29vtRtvO4c8d60I7EvHuPH+1z/ADrfubYL4FufMXChTxivnsTXNql5eTxiKSAt5TY+Y46cf56V6X8Kfjpp/iSAaTrzpBeglEd+j84r1qfSSjMyYaBycDrtFVFtmiLqm5iOgI6j/ODRtnRfMID+Z7Y9Oe/5Uq/aF3CRFaJugJyQOwqC4063ZhJb/u5Qfuhu47enNRhZhEdyLgdM/qKi3jlgm7jkf5PPUCqlsFn1BIz0k656GuH+IGZdT+wsR5cYypVv8jtXPadp6vdLKQdi9snB6f4frW0bNQ7sdpR+eecdvwxVWWzZA20ZToc9hxRHZmAEkMNvzYxnFXBapIhIQjauRznIpVt92W2kYyBkY5PHSlkg2q7D5GXPOcdB1/Soxbi7ik+6JUH/AH1+Z71paTIWjKOASnUk8nj0rWsEHNqxYRv3OPX3rSsxJYXJODtTgc8c9+f51ynxQsd8EOpKm12IGT978PeuPfL28DZ5wMZPT86SG25LuNw4HfAojQbCR90gDjgdM/1qM221C4xzjBI5H+fSn2kkqNtbIjJHQ8fj/ntUt2siZKlkHQHB4NTL+8IUlix4x6Hr/hWzpy5jcbRx9PX9K19Kdra9abP+sJ3KTW3MiuQEYAt29a5zxP4vttEt2iZwsoU457dv8K+VviJ8Qp9RupI1lxIx7H/Pr1rx4F3y77hnk5z26mpMENG/z9vut0+hprsSHyoAIIOM4/KkbEnG4EDB4HTgf5/CjIRwSAM+lJIW2hl+XI5XHv0qLA+UEHP1AH9KUKc5dO+MdcjJ4ppOWRiFwDjGMZ9v60uODyV/Hr9KlVAVzgnJ4J6Ux1wwAZee5PFNIKDI4xgZI4PqajjHlknLED0IGTTGXGcZfBBG4Y/z/wDXqRSmS2QABnC4x/n/ABNKRlgBnGfzJo+ZVbIG3sBwf8/4UKd+45XGM8nPX+dCjcWzyWA5OQfxpqbvOJIBz69Mc9f0pysGfAChc88cHmm5HBxgZIBHehn37iQwDcnj9ak3EsOoJO3byfypNpHIPCkggDjFG0bcFyQBk8dfrQMF353Z646Dn/8AVTY+hI2gZycr/nmtHRb/AOw6ijsQQT6Yxz/n86+ofh/qS3NtChZOVJxn27+9eiy2CLGJAG554H646VVSB7W5ikUtv3YJUH+Vd4sqm3RTncB2Gfx+n+FZmrysFWKNgVYYJH6UW1ssUQLuBz0JwB06fnUiWG6IsxBLD5QaYlkmN0nIyevHem+So4jHUAA/5/CmLbOFJLZcDqBwcdakNu0jHylPmnGMjrQbQui5AV+646Djp1qukBLHKjcT27VEYSOuCp5z+P8A9aq9woBVkxkL06/5+vtVco9xhkQRoeGI/L+gpLTTDqeowwRhjDn94VPbuf1r0g21rolr5UBCrxkp0Jz0/wA/1rlo/MvJTNKowP4TxmsfUYg0mNoJU4ADdawZ4zKpwMMOnfH+f61UkgUn5x85XnuB+FVJLT7oAwAMc9Bj9PfrUbxCMf6sE52jAqGayN4nkZwrKSSueuOPevQ/g3qmzQNesWyzIpAJODnpiuLuZJnF0mSASSpNeh/BfQlSyn1i5Q+ZHkCQnJ464/Ko/Ft0+palLJv345DYIArk5bdXYvgHtuz0/GqqaeC+11DJ0wc9ahFr50hEvygHbtPFMNi0LABeBjA/xz7VVuLWKeIBhgAqwHTFdB4W8Y6z4WnETzNPaHomeVH8q9KHxDjniWS4gVQ6/dOcdffn0/OqV/8AEXRNOxJOIhF0xkgn8Pw/SsW8/aD09o5INKsxuXqQP0wK4y78S+IPHd8YZLmW2t+yE/e+tbWm6dD4at18zDXHYdQSRTLhZ/O897dXjlY/Mx5Ue3+e1ee+KraGDXNKlhmJlMy5U5Hf0/Kvq28UXfh3Tpx86rEpIxk9Bn+Vc+9vHcQcJhl+8DkkioxaBLf7uOeBgnp6/wCe1RFZLhmVl2spHHt9KaMNJskXgE4+Uj8qiEZjYKVwc4PONv8AnmnmFGjyqkHPzAjn2NRCPA2byATyGzzT1tvLV8Au7Lgk9Tz/AJ7VQi08RJJLs+cno3GR6elaEduNgKoNxByB/n61q2do3lhz8q5IIB9ee/8AnmtrUY4k8MXRYBIFUtkgY/z2r5J8UanLr2rPDbZW0tyysAeo5rFuNMieOOa3DQ3KfddSRzj/ABr0TwL8dNX8E+XpeupJfWhbCzd0FfQGhfEHwz4pt45bfUoY52UZRpMbT6eldEttBIfMt5RMvOQHDDsP6UvlGYBtqk45Tmmy2bylWEezqevXp1qNNPmklYyLtU8Z3ZzVKay0+1kkWO5X7YV+WJmBz7Vx2sazOl2UELQOc4JByfxrjNQ8OX97qP2uSdnP8Xz8c4/p/OtiysIVgJQZdhtZRjmrCQmNXDx7gTyMc5pj2oNuGA3MTnGM7feq/wBkkB5IPt02jr+HWlxkqyn5c/MuBx9KuQ2/2g4J2kAH0H/6/alWFmlHmIF2k5BGCc85wf8AOaZJZ+VIWj5TPIPTt/n/APVUCq8cgmRSEzyPTPWtndukSXjAG4nAB/8Ar1qTv5iKyDIYYycf59qj8ZW0d/4W8t0OYxk4xjjr/n2ryrT0cxOGJwhO1ieoqaPhAoUBAfpnk1LJbEwqV5VepA4HPT1/Gq3l8cK59DkdPpUMgkZ2IUhvvEADv2/z61ZhTzY3UEluANvNWILdi+d6rxnoOtadm4jOBuJz/EMd/wD6/wDnrWjIhjZNq/uyRkjjg561meL/ABxbeHbVjbury7Sc7skf5z/nNfKXxB+JFzfzy7C0hfOefu+x/L9K8xlllvZhLKxZuCfQfh/npT7gCRgVUg+jcj/PNKZH+bcuSeeuP89uahdeF4XAOQeQcYpjHO1ipXnPJJ/Mf560M+N2Ds9wOfzpzYIyAAOvzdfpn/PSoH2u33goAB655/CnswWIpj5jgdc4OaeIydpbpj7o9aaykHJwCpxjbSs+FRvmw3QHp/nilk2gE/wDt1/z+NRKxUggAgDOCfve3tTFJ4IIUcsoB7cf/rpQ2/eADngYx1HQ/pS7OCpUM3r19e1OLAJtyqkdcDJGe/ekEgZSo556HI49c/h+lKHZQNv3WGCc89e/rSuSQSxBfGSR3zxSJynzHOMbff8A/XxQXO7jJx3PH+evvTVbAbc5x16Zx/nmnBi7k4Y4yST0J/yKTLBeGOWbjHQD0wKepC7FwApwCDTQpXKt2bpnOfpRKVZVGSB1JAz2I/r/APrpWlEYOz58YyPf+lKTsjQrgkDIwOg/xr1z4beKfLZN7ASKcZ/lX01o+ox6vZIEbdKODnnnHUfy4qy6bJmU53chexz0wK0rPVYLSHy7gbpcEgHp9P1p0Fs97JvY4JJZSwxk+/p1/Wr0tkoCq6spUjGMfz/r9ak2bNnmbSQAfUZ9P0qGSUSvhgM4yPf3FPhjTcVZQB160ACJirK2M8jvSOkUbKQCGxjGKMoWYsfmXJOPp1/KoHnJfdGOuV9enB/rUBtmUhiCPm5Xbn14NMaEJzgAt3xnPTmo5iYVMu0c54zj+n1rpfDGmf2VC80yR77kZBXAAPQYqPVo/tSCIufl7Dt/n+tUNpfO2Pk9ABjNYt3bBnZ8YYDrk9qz5YSQXGOT025xWf8AZ3LFudy+3SrElptBdsljjAHT/P8AhVGS2ZFYvxhs8Akgk+lFlb7JXXAxtJ5961/hrYObTxAUBXYGOc/rzXJaj5qNbjdvMsu1l7jnmvfLO0/4R7wnDbrjEyBj+PvXFX0IKTMoIVhl1HU/X2rLFoBCdoZc54PTH+cVWitZEiPygt0PHPWohZK7lmGGA4z3/OmGxYEk7MgfdbpnioprNDHk5LE424OcfSpPJdGQBOemAPSt6/06KXS45WwETk5HX/PFeHfEG6g1O/jSCWT7MpzkD6ck/wCfyq/4W0W3S0iERwhG7cw9MV6XpFpFc2628ULO3GJo16ioNc1zTPCN2ZNWnS+YZAWM7tp+ledeIvideapuTS4hDE3TcOpP19P8muInub1Lu2v55C8ysGYDkY6kYr7W+H2u2fizwPb3FuxIRdrAdc45/rToookBjJG4YwW/z1NJGqkbCPnB42j/AD6/pUEcUoU78eaD8vHQfp7/AOTTbm13JCzbtx6c4z7/AKUkdup/1jAY9ev/ANao2tyF+VCBxyc89e+fb9KqyxFtrIpIH59uPzp+oI9la7xIAxGOTz/+v/63WodPhLWhJzvI+U4znn/P6+taVquxNqgh3PIx+ntWrp0Tq6RycmTnGOma5T43a+NC8Gy6NZyMt3doVQ91X/P8q+d9MtPs2kxB9ounyC5XGalNo0YUNx/Fj/6/+e9Mn0/zo/JmjAhJ5xjp1ptl4ZgtmD2Luk+ScZx+FdN4e8R+LNAlSeO6Z4CcMpPQf5zXrmm+KtW1u3/tHTrhF2jLp1Jz9K5fxj8WvE/h+PdGoGOpIGPT+tcbH8fvFurRbFVYWbjdjaBWVpHi7XIPHtjq2qXha2ZgGUkYOcf4V9N6/BbX1jaX8e0LOoZSB0zzXNypLbbixUhjjoPXAwahNn5cRlt8biSSMZ6f/qqzbW4kTaxVWYc5bk/SgW5EgLHj2yf5/wBKJLYNhwPmA6jGP8/4VEbcIwLYJ7c5B7ev1p5iYYf5s4J/D/69SSQGRllG3I5xu5z/AJNRiE7wpViD1GMZqCS3CYVgNgHHFLA3lqIC2EY9D90H+ta1s+xRt6Hpxx+XtV2a3aS2n84ErsIUde1eXJAIvOVgCScHBPHP/wBekFuihlxkZ2grUi5DkDlfTJx/9ehkWX5Ywc4xn0/wqvLatFHyoIYHHrj8PSqkjtDuPBwfmH9f84q1BcFwNilg35n3rYgg2v5ysM8LuJB781palNE2jXc4U740J3dzXxH4u8b399qF9bxSOQrngnO3HWuLG93BVvmbqc801sD3HB44A/EfX9KUDazY6fTtSOyzozMDuA+h7n/6/NIG+Q5UAt19sVCrl1yp2jHp39af5ezbvzg8jjqcdf8APrSkhPk+XaMZULyD2/SmiMzKMAA54IPB/wDrUioynGSHzjgcH+VOAGMPncARg9T/AJ5p7yMP9WQMkcjp+P41WIEiMoYhAcAtz+NOjdj8pIfjkYGP8famOQrfKBycngev/wCqlK/JjoCTzmhh5YYE7VBBBwOlOGVYDcDk/Pz/AC9O1I2ZEBO0hucnnP8A9ehFZIgAMhu5HBP1pmQhI5A6YAwffv7U4SkjjBGOPfPalXDMST8owfX86XcAAxwAenPX2FMwASQQCPbr/ninu/mHnncM8duPb8aYJP3gQHHH3RnIyO/qcU8suMnI+XOFxye+PypwOOg53Dp27UxmDBScE54B6flT8LgADHTKnP8AOmjzGfaq/KOPrk81a0/VpNI1BTG21Bgngj8fpX0L8M/iDHHFEkjACQDgkgcV73a3y6jbRSRkOTz6ZFM1G3D+XI4YHIUEciurtvs8tjbmIruCjzMd+PX8arX8xllVlXC57+o7ep/KpFtIriPczHheQOCfx/GkkuLK0Ee0FmxjCjnoOn4+lPjuonHmRjg8dcY+n50hnEmOhzwMjBPvUcltwjYAXvnrjuPalSzRn3DAkY4+foPTn8KGt2OCiEc5XtUHlMzkMwB9D3qJlVJU3riAccnr+X+elVrlzcX8cEeChw3X8j9a7S2iH2La27KDIxxj/PNYc8f70sGUKRzyOgxzUUrGSZWCsFAwx5/KsZ4zLcFtpCAkEN2H4VXkt1mnUgZB987c96RbX5g/Ygc44AqM2gkfc2WC+o647iq01qxLEEjtnP8An9fWo5bfyUWRVLFuCw/hz7dv/riu08DaQNN8N6xcOmwSI2QeOx9q8f02M3/iiNWlZrdZsgZzzn9Pwr6F8TPu+xwjICx9P0rkNShLMm5sBGwQD1H/AOuqnkPIzblBVhx7etQi3O/aR1Gfxxjj8f1qGSDLgAkb+Oef881VkhJAQE4j5JA55602O382QbcEr1BXjpzVh4Jp7hYI0KsOeOn07+tSfFTVYdC8LQW0bBZ5eHGcEGvnvUrIptTO9pQHG8YGeec16h4E8M3PiqC2SFSmmxYFzKemB1ArV8ZeOrLw9G/h3wlEt24wskpx8vrz+FeSPoj4a4nuHnnkIZxId22opLVZotskIV0HBXjNV49OASUSAMWTaASep9/qa9b/AGbPEs2kavceFbh90cxLqG6Djt9T/SvfNUtpbe9d4kYJjIwOM9xzVXa5T7Rt3L0A7nj/ACfSnyW6SqGJAGOcDk9/rUclt/rHY7gnQd8VD5TqpkKEIfVh+X0ppQTAFQNw7Y9/8/nUE6pCNrldzDg5AH1+mcGqEumyai6hziJTnGTxV9yLeWG2iUiALgKK0Le38pkAOc8Z9Of8/nWtp0SI09w3zeUDjcOPX9K+cPibqUniTxWLhm/d2uVCgcYrDlthcoXJCrwDg/5/yaY9rOrAqmAeOuP8nrUxtnKAkj5xgkLz9KkW2VXLKpU9M56cVYtITHIWIJUjlN2P/wBVamlzPod6LuKVvsmcOpHB5r0zxDoNr8R/DkxiiT7YifuQuBu4/wAa+ZvJvNN1OXw7qVv5V5C5wx4OP6+tVtRtZJ9OaGNmaeJtwz7e/UV9G/Aj4gx+NtCl0bUAv2vTjsVX43AHHbr2rvp9MYvtlUEk7dvY81lyWXkPtJxnIOR3/pUb6eZXxGcL1BOOvp/n0qJldCp2sW55H07/AIf56VMsbSbiyj1wRx9cfh+lPa2HGcEg5z0pktk9rmQKGZiQRgYA9OlOFp5iK55fcTsbGD7/AF70saCWJUdSHGSD0JFV3tg6OFAyOeT+lVPs4kTKnbKncdff8etTWMqNI0bAZU8Z7da2VuS0ToQcqu4Hpnj061xVxZA3TlQPvZGT09Pzqq1oPmDAAAAYxgHuMcVUaHaoXJJx2qRYsbTjnrxxz+P41JLatPw2QAcEvnkZ64rPubJozuwME5wfrUVvELW8YkBt+PTpxW8kJEbFyNhJ25Of8n/PpSeN5odI8CXN0Qo3oRk9c46e3/1/xr8/Ztp1C+n3BzJJnjpyTTERg6yEcZPPHrTVVdu/cWODuwecZzTGbI35Gc9vT1/z6e9Pzsy28dc9c596YGyQSvzd+P6Ug+UDK5GeCB1o3suQpPQDI6dOtNBKZBIGQOD27/0/lU2A2RgcjIOOOCKRyMhvk2gZ4OR04qBBwC+Qzfw9/wAf5Ypsv3lHzHBIAx0OabGxCgFR069MjIqRE2hijgjhQDnjp6e9I2XYsQeQMAHnp1pYyoGCr7gOQf6/jTmGC3JHqOf89BURf5txXgDIDGkLBgxQBcj0z0+v1pFYYHOFIPfH6UjKQvy4C44XJGOPzoACoCSVx2A9v8afs+YYxleoZjwP8iljwxG7JPTApoXaSQxyWznj/PYUmCzOrMxAGDz+f4dP89VyQyq3HHAx1qVAZH+UE9yP5Ux3DOQByev9aRHwRwTk57enrSqvllg5DA4G7oOuev0ohbYxDDrwG9+vQ+9MA8xTFIikscgk9fStLQ9Ym0i4+8QVICtyT1/wr3XwN8UREUiM3ytgHkgg/wBK9ysfE9lrNmFMimRhnGa3fDd60Fy1uxBi/hPbFdlNZQONu0YUDofemNpS/LtUFR7cH0/GkaysuTIFLHPy47fj/n8qR7aLgoowBwpbApy20Jjbnr07c/5NQyBRtGeMcknOAPU0jSwLtUhBtwSwwSO/X8aq+csUjNuYFRj6Z7n/AD/OqFxOZTgEnBz7GoH8652L5eVUcHuKu6daqt8jlDgdSx/X1ro5VaRnDuURV/XHr+FYt0/kOU3H94TjaOg9f/rUl1bC0gC4AkfDYHPB5zWe0OIlVBtJHTHP096ZHCf9WqkkHPTjHepNgkIRPlHHI9eajlLxDYBlgecd8VWEHkgblLA8kAZAOPX8abY6ebnUFhG5o8/eII4z712PiW5Tw/4dl08533CYjzxk/wCfavB/Cl3CPEsen7wb5JdxTjOCevHuK+hNcP8Apllt/ehV5GR6Vz+o25lnDg4C4yOOD6Co2CoPugZPUD39aryW/wC8yCducAk89uBUMtq752AkgZJ/rn05qtFayPKxVB8vJYd+P51OLXygCitv3H5UPIq3otn9q1ayAYqFOXOOP8/4V5x8XpxqXjN9PXLpGMDHQNn19uTXnF/ZXGu65Z6BZhfthcc55Ufy/wAmve/Gl8vw98GWXh3Rwkeo3ChZynBGRgmvH7TRltImUoRcOcmVvfj/AD9KgMDBSCgZc4bjPtUb2e9Fdew5UioJLEzsjINkaneSDjOD0pl5NqFhe22p6YjRXUEijKnGQP8AP619aeEvEVt448M28sc6m7jVfOGQcOB3+vtUnlzQ3UkbgGHB2kD09vxNSxw7lkVclehXrn2xSy5UKpiGMjBznt/n86YU87CdCOTnOBULJ5I+Ug84PFVrsMWR5c7M8g+nv+tNZRI7tGTs9gcfjUluB5Zmb7+eBwa1bC33qC5b1CjqOv8A9ek1PU4dMsp4V4mKnCjvXz7fWnm3F3cKm4s5+UHB47e3eoUsVMO4ja390nGTxQbTzECsQCwwO4A5/wAKkFgyBcnOTyPr/wDWqVrEeUWCZI6DGTUdtbFp3VlVjjHPT2q/FarOWhkGYz/ABjGRjk10Pg+/udJ1BQ3EceRGuOOar/HjwEda0y38SaVHt1FSDKQMZX3rxaK5N7brNEm2WH5JODgHvn+XNR2Oo3PgzXbXxFprMFtnUyQpx5nc59c8/ma+t/C3iew+IWg22sae6rc+X80O4Exn0P8AMVf8pbkMrr+8QfMCP8+lVprNUPyklh1H+fyqNCrHy5YysvbcB7+hpDpskWGQgxnnHUjqf5U3JcNHgIw/HmlKtEmM+YB0B6ike3VMzRksDgkD1/8A11LvjaPDYV/QDpWfNA8JZypwW4K9T+X1zUEkBQtIAp/vEHJx/hWY2I71W5G9uQxzx/n+VdJLKkEBkBJkZc4YcdOv5Vx6pI8jSdQT1wOOP8/56ogJK7uM9gePw6dqlFtHOoUnJbOT0qBtMKujbTg9gTwOcn/PpTXt3j3A8n8PwFKLZTCN/brjnHqKzbuyaMltrFR0+la2i2x1Bl2k7EzuJOOv+HNeJftHfEKKHTv7BsJAMAgsjZzx3/OvluNCsMkrpy3PJ/8Arc0guGeMAxlVbsR09v8AOaCVBXccocHLHp+NRthFbBIGMj1zTTJs2hwcg9jx16UolRyCAR2IyASKe6rjap4x2A/Ae3/6qgOEycEtj+Ln69KDIVA5BXsO/wCVOY5xgjoMjGcc5pQmRl1OCB7f5/z609gGB2kkZzg44/z+VRKjHCF9wXB688/1ojQLHwQeRknOO/P+fWlBYdQck4zgdfT9KVwCcqDxjocfWkAByGOTn6dhgUxnJQEAHHc/5/ziq5dUbc4yyjr3Hb0/GnAmRxjHPUHPH+H/ANekIf7pHQdMYP8AOk80Py2AoYnPUCnrwAW/iPXbjA980fOdpAOA2cA9f0/z+FOLMFCgAnjPGQeeM0kbc8EbTyQQOAf/ANfvTCqMQ/y5UjjPc8UpfoccgDJBwAfrSxM2AwwQSRjOBnv9KRnbBVc5GTz0+v5U+POwfKWIPXsPXNAh3tyBuUY569KepVioZQcHp0FMfsxzuycAD9f5U5WGQz53N1A45/P6/lUiTXNq4uIZtu3t29BXb+GPiNeWE8KTTfNI4Gc456Y9q+v/AA1qDarodrdxZ8zAYsCOK7HQtbjvz5E52P0Jzzgc8/59K6NjsAEeDGTkN19s5/GmtaxyK0wbIOBhT/k9ahe3dGHl4IOAARnP1/T9aimtZH/1JKjg9Pr/APXqrJZ3a/KTx6k0NpT7WYuCTycHP1pi6YJZPm428EZOOnSj7Ad425YjocnnqP61MtoUyQQWxkY7H/P8qj+zmO6yoKvj6n/DrW1dgJaxqRucjggkknNYYhLOV4AXD8d8/Q+9ST4lXzSV+QEYH+fWq0URm3MEGcdT3/TilMbIoUAb/foBzULiO1i3HDHPUjn0qJIwyvI6jAAHPHPb9aHh3YfcCDgcnr/jW1omnmNDgcr82Bxnv+XavLfjB4+hub+1062cSXNsfm2nv7jP/wBevMPhSzTfF9728YkyZwc9f8a+ttdVzeQCMnbgEe3T/wCtWJqCLJIjoVycluev/wBfmmsg+zBmAG7AzzjA7/pTFhaV0fO0L0GOaZPaiTKrhQcAn19qa0IjO4KFTGB0wfpTI4djmRcK3AGDjP6+taujxRaVo+q6pICkiq2N307f57V89XV89zd3uu3LZLglMdSe3867/wCBXhJLWK98Y6kh+1jIQE87cVT1onX9b1DUJcvlvkXqB+H9ax4bJmkk3jnk/X/IqisG5nQBQoJBLD6f41BLaC3AAYEEnjv25/nSFN0XloPnGDyM46flUtthkZTGRg8krnAqXwxrd/4J1T7ZpjldOcgzxEdRnnj6V9G6drFn4z0eK9sZBv28pnnPHH0pyho1IcYmAPDcEnH/ANerRbzUBGM8BgDnrTYxGG5x0+U457+n+eO9VWUpnnOeMtx7VFc/PATK2AvA2/y6c1TicRHIJw3AweBz0Nalta+QpEmTu9wTn2q6jx6ZZz6jfN5UNuGfk9FrzHwH4hb4keJ9Zudx/s5FKpg4Gen5Vzk0Js9QvCR+6DkZBz3/AE61G8CyFZgfl3HgnP0/nT3slZxKyFVY8cdvalW288nA2t2J4x7f/XqwbNosDGT3OOP89KSOwKyFwQHbGSp7c9f8mpEtljnVQFyozkj269KtCIyXcTKuwjGARyeOetd7od39ttrixu23ecm0Z7HGPyr5m8QaLN4Z8WXOk7SIrht6j8feqtxbxw3DxkhkGAeMg8HtUmi63q/w31j+2NGcvaTnFxATkEd/b0/Svqvwf4x0fx3p8d9p0ypcD/WR4w6nGDxWy1qBIzbSrjoT1I9jVOS1F2Cqqwk6nI6/j+H6VEsU9um08rzkfnTzEkpOVAIwSWBAPtSNb+a5GQAeMnA4qNoRZlSU3ZA6nrz6/wCetLJZJcjcrLHJ0wDyKhmE0IRJo1lbI6f5/Ws29tJxKjRk+Uclh0PX0/H9KzNQgyomVWwgyyrwf0FW9Su459GjeJyXyFPPJ56fmB9KIYo3t9mFGOG4Oc9Ov4frSpZxPGQV+VeAT/Tt2qMaZvfdGRt6bRxjn+dNfTbiBQxA5PUe/amm3mMYBjAYjnbzg+ufbNNW2kiQrICw6kHA7n9OtN/sltRgdcGNsYyx6j+Xb9a8q+J/xJtvh1pk1nZzLJeupXjGf6+lfG+r6xe69qM1/esfMZtyhh2/z/WoCAV2FflzjB7jrmo5HYkBmG1T3oQ7Ax+XC+nTH0pCzBRjGOvHcZpjthQpIDdSM5wOpPP1oAOw7MZwQfX6/pSq5AbIwV6Dg4zTt+wCQ9c59efx4/8A1VAGUsCNwA55PSlKOQrHJOOxwVHv+dMfhcYG4cg4DAdqfuYnLZ+boRn8qeyEL8uMnnJ/zzQ4ID4IAHU7fbB/QUgdo1VkXc/909v84pT0B25YA5yf5fnUe4M4AAPGD3P1/OgLjdnZzkjA+7+P41E2AG+Uc46/UU0vtHB6HgA57DvTHlDEgs3Pzbh69PzqTKlWONyn5eAOeaAQhX5uCvUfrUbM6nb0x2x1/wA5pSwJwV68EZ/EUrPuwqnkZyemMUm8lRjkgn/P8qeCUA2OTgkD/wDV6UoJ2tyfl/hPf/OKYMBCWI45yPanYDEFTwD0HbB4OP8AP6U+TIQEZJBIAHJFMh+WMN025zkjPX6+1KWDAt0Cgcgc0pkG3djgg+/+e1OdwVTZIAOoXdnp79qjvkWJ4ZIgTKvJHY9O34/rX1p8B/HNrfafFpt1KPNcADLDJIxx716XrVm1s+bdio+8D/nvU2i/EefRpRa6on+jY27h7/5/Wu70fVtP1dTc6XOTvOdrc4raEV38xIDgej81BtZfMZ8Bs8ED0/r/AJ70LcxPGQQVY4J459zmoo1iMgYs3f73Pt/SiS9Ev7tV+ZR0/SnfYJ5Nju6hTycsOmR/jXP6z4s0jw/9o824Rr1BkIOeAOMisL4c+KpvG81xLdJsMbnYy4zjtj68V387eUbgM3yn1P6+npVGJvL3yRsW3cEnr+VKIA8ZVeAeQSTxVW4mj89YYx86t2Pf/P8AKo2SRMOynbIeCBnGacbdYwJJAAuckcfl/n3pwtVmTf8A8smAx2HB4qKxtI9avBCAzLHjYexI/n2rQ+IXiW2+Hvgy7v22fbxHtiQfeY55wPpXyFYRy315J4gu2LyXmS0eMYz2Fanhe7Wx8XW1yGAdnHfPOfftX2HfTA21lKG3Oygn0A7VjXKK0qsr56HAzzxxTzbm5WMEfdwQD6Z/yKY94ktwkRUjZxu6hvT+tZ8m2R3XJXZyO/4VMQ0sCYzjoOevv6UtnpbanfJaBtuwb2YDgjoa5b4ieL7PU7g+G9JkDG3O26YDgc9PTtXl97p0V7qtjplgcxq/7xR0/wD1V9Ba1apoPh20sYcRo6DcPfAzXn0dksY2hVBcZ6YAz0/l/OqBtAJ3Qn5iAR3P+c1QuLE+YVCEMSOoqOazk3LvUYAxkHtTUgRywjBYd+O3/wCupBEBA6OmQwOeBnOOmahTTkOcY2DAK5xn6j/Iq14d1O98F3A1CyYyQS/ejboo/r1r3HQdYsfFtr9sj2pcgYKk9KmnR9OYBuc4yQOhqNirODGcqf4m/p69alkCyso3Kh6ZHoOOKz9RJhXCPuIGOuT061Na2rRw+YysUI/d4TOOla0EKWcEtzfSItuMsN3QCvAvil44v/FEk2kWZaDTUz80f8Y9Cc1o/s9XMFjqmo6WgAJTOT1Y9TXXa1pcSarPayKAJHLLnpXO3OmyWcjRt8i4wgP6D+v5U1lkTbHIqg8ZIGP5/wCeasWsIlj8vGWOOR6/WpYLViWhIBkzhR04J61Jb2rxZjlwT1U4xgHrUhjHlByzZPQkds+tDQkOkmcZHbv7j1rViL2slrdw5Bd13c87fSuH+O2lCfUbLWo1CmMBWPT65/KvPGgW7t47kfM8gye+PX2qJkCKSxaQ4OFznHt/L8qjsEvfDuojV9HuGS7U7vIXO1sc17p4G+NVhrkCWXiMx2OpjAA7OfUV6pg3ESvA6eW3Qg5BpjuhYF2xICQAvJB//VQ0aXykyIY8Do3FR/YQQFLMAM4bd/ntVfyWBwVyAB34P4fnTJbF3QlnKt/snn6Z/GgPcRoYyinnaSw5xnr9aghZIZC4UFipY+x+tZz2IZ285QVl4OQMf0rHtdKaG/aI5NkMbSe/v+laZs2ikZ4iTADjOcDpxU0MJMeyENkDpn/P+TUa2k8JBVR5mcEgfhzV75ih87CsOCc56U4Dbt24J7EcZOcdao3eqWOlQs93IqlPu59a+dPin8bL22keDTQSgyuU6rz1r5X8Q6xceIdWe4vZmkZvmIY5qk0aJhQBjGMjv9f896a21QQCMdtvPQc8+lRpu2dxjgkL61KzLtAXbzwcqfTt6/8A16NvRtz7s/4cU0rG7gD5mJxTbhgEUOMg9jnsOlN3bgMcO2CNoyT+HpS44UFgAMng8HpTQSCuOOeoPXqKkIxLhcehx29s4qOQ8gkgZO7pjjp/n2pVdUk2n5g3Gc4wcelOL4b5eg4Bx6UmAdoC88demPrTnJALgAgDGetMDHdzkcZC55H+SP0phV8kDrzkHpwafgBWG0Eg8ZH8+1UNuc46ggkg0oYghlIfd0I9TSHBbGBknoP5e9PLluMkMvUnt71Gu44JLFmHBH+fekYASDYcAfMvP+exFSxFdrOxAGMgelGHVxxjH3sHimsxyc4JwDjpnBpBmVgcHOM4B+XjnOKcFwPmPzdzn37U47RGhVlyflB6/j+lKFRchjknqMDB57flQzNuJyNpPzE96UnccnbuHUev+eaeMcFCEH/16apLAFfmGc4GRnjp70u0qxHcf3v8+tSuwK5c57jAPI+nbpV3w3rF14f16zlSRhCrDI3flx2r7i0W+/4SbwpBMjBpwoycZ44rmr9lO6KQeawJ4HNQQ2N/bfvLO7kt84+QE4/xrUh8a65pqr5l087DJ27t2BnIxitWD4xalDOv2jT3dTwepA7dPxretPjBbTlY7iwEbHjpxj1q+3xT04ExLark9wOpznArHl+MQVSsGnlmY4B29Pf2/OuX1HxnrmuPKI5pLRcYxnpzWNFp7XXnyX07XEuwDJPv7/Su2+ElxHZXzW6oN7ZIXHTPPt6V6zcJIWdnLZAyQf5f56VWtYBKGMnyqONwI4/zz+VTxAQqSMAYIHpjt/n2qnFYxLN5xZSSeA3J/rStIA+dmRt4wM8Djv8ATt61ABiQrISY2/hXuf6UxrKa/l2p+7g64A9sZrpo49O8MaY9/eSRQW0C7vMJxx/ia+Q/HXja5+K/ipb9Q0GjWDbVi7SAZyeev/66zblIraJ5wCtuqjanoB2/Wun8IeEZbpU129RobVfmVicHjsf8/hX0L4S1mPXtL+0QlZEthtTDdBV26t1jeOZCxZsnCk8c1Bc3zQFVijDOWGODkGo1jeYqFi5bkjH3f/r1LIscPyRAO552gdKWG3mjKpCnnO/BXIyoPWue+JnjKz+HfhuazsbgTa/Ou2NC/wA4B+n0r518J3FxpGtjVLxy09++ZgzZKjP/ANevYPhl4aF144udXH7yxcEqSuQD3616L4ozqF4JASFjPC9QcHH9P1rmREJJNuCWHrwBzVK4gL3mdpBbHTgGqV/YhLwOQBuGM4zjp1xUE9t5hA6buP164H+eajjhWJdqgFsg7u2e38/1qRbcBtpB2d2qGe1W3dAg+SQkcDv6n3xSS2g3Rrn5F/hB+9Vi3W9ttSjmsJzbKvzGFOCf/wBf9a9E0zxwpKwahAAwGAzdWOK10vrPUGbyZFj4DBQcAcZqJEZ1IfKMSCuD15AHPamW2mNeXRe8lMMS9iwG49aZ4j8f+HfBNnLLNdrK6DiJWyR9K+W/HPxW8Q/EW6drSaXTtOU4Ea8ZHHfoam8JeJorRorDURhGOGmJ+7+Ndl4NlTw544TULSYSWdyQpcZ5B/yc/SvfvEtoJBBPHFu39WxnHvXOXelm/iMqYSaMbgB/PGfT+RrCS1eRBE3NwP7xJwM/5/Koo7No5cxDPPODn8PzrQFszyRSB1D53HacZ/xPap7lF3ZcYbABI5P+NOuLXegZGxIMdeSOcfhVZg427icEjn1HTFXkYtHEx+4rZG0dPY9qzviZaDUPCBYJuKD0x+teSWSCPTYoCpLkdf8AP41Dd2hQ4KfOT2yDj1qNImhYMMhsZHGf89ajfTYL4+cyb7kY2S8/L6mt3w/r3iTwud8epSXKJyI92RjHTH4V6d4f+ONrqD+RqOnyW0g4LHv+Fdjp3jXQNaQhL+OF1I43hTxW1az2kwKwXkLqOMI4OParDRCMbgSfQ7sCoi0xIBgbGMDkGmFmhTeVJDcEHn8MVRn1WwskaQqGdgc+3+cVjpcHUXdidiseh4yD6U6O3heLDOPXjk+uR071OhWPCGTIyO3fNGxOBHJ05YcAf56077RKibgpAGcEDp/Ws291aztQZJrkh8fdyBjnuDXLan4vaRhHbx4DD5Twef8AIFeaeOPEM5tWRn/ebccdDwTn+n5V80+NdZYy+VGcljy3pz6/5/SuNhI+fLcFeSR9O1OaQIpAy4Hzbj1P+cUw4VRuYsvGVXj0/wA/jTkBK7gSNxzkf5/zmpA67RwrPjn8M9OP84pjsCSMtuBJPt/n+tRqpDA5wQT+foaWWNvvEncvQY9elQ7WCbdxI4yc8inkgRqMZ5Ax16jj/JpEGSC4zk/XFIsu2JlAYSckDH58UK4YDY/AzkgcH/ORSB+WXGRjkdvp+ePypfMG0jIQ8A/Nx9P5Uj5yGXPJztH6/wBeKmIygB4xkZDce30qLYdwVyAOckHjjj9cU5v3uMAlgOQvemowwQOH9+h9efy/Os9cko/AU/3R16HpTgyu5AzuJ5I9fqOnWnNtKBhneDjrimGRWGM5PfPPX1qTG5FXjJPPP+fWmsYyu3gZOT6/hSEoFyAeeuScA0sbCRiQSWHqMGlZ1YkHBHQ46k/WmoWKk5O5eRx+X5U5IiAzENgYxkU8hV4I2j24P16elMVlOAuNxPftxgmpg6+YofGO4Xp3qHOX+8fwU4P0qaP7mCDj1UdOf0pxdYuEU57knp6f5FMQ75Mpw5PY9Sev86DhnXGNucY/OllO+4jEjggYAVug/wA+9fbXwhaFvA0TwSoXCZYf5/Oo7a0Z7+WUbiCcH+vFFykryk44z24A7cD/AD1pBG053gMd/OAuAP8AP9KVoptyqVTaDnHX8qSa0t5EXcuGHoBgjj3qOG1iR12qx/Ic05AIkl2ooBzgnn+VOIzIrbAc8fh1NOiSKBclcKeP5960fBJew8TR3xYeSPlHBwR/KvarydTM0wbaJyCvIwPf8adp5GwpIMDH3m/lROVn/dLuA46nj/P+NVpwQAm75ycBlOR7etSraNDDmcEswyM8c9+PT60140jwXG+VhkIo6cZq9E9roOnSanqsogghUnY/fAzwP6V81/Efx7e/FjUjpmntJB4btmz8p2mQj1/Kuaa1tgscECKkMS4Y8jdj+v8AhWv4K8Jy+OtUeZ126bZt845+YDnAz/niu08X36C3j0az+TTEwAB2OPyqr4R8RTeCLiNohnS2OHTvz6Dv/wDrr27T9YsPE9q93pkqEAcpuGSep+gp9ni43ubc719f88ZzUMF3cXE7RWVu6A7s5HPQ5x+lalvpAYs2WhlGfnbt+fWuY8c/EnRvh1projJcao6YVYxnk9z/ADxXzJN9v1rUptb1Wd5b2Qkxhudq+n4U6eNp7G5ndcyDGD2/zmvfPgVm68KhpD+9HDEjknrjJrrNSjKs4GGJPQEYGPp/jWOluUuVCLtLMD6f/q5qneoLe8BK7WY8DPoO/vmquo2zW2JJiAhHHt3xmqcqJOscijK+gH/1vp+tSvaRNHujxx07gcfhTFtmYEj7jc4wRg9eKqyo7XESEAZOBk9aeLaI3DcZIAJ/LpVuytVaYTsmdoGDgHP0H5VFfx/bp0kbGVOCVODjt/k+ntUOvx3ljZQ3Nk7LICDnPT6nsOtUNU8cajpml+ddSia8VONhHJ/yP1rzm98X+MtVYk3XlxSH5QrcgcVhXWjveyGTU5ZZrpOSS/Qjn644okjUIY1zjHYYyDUDWST7VkJwORjrj609JNS02OOS1kYWtod5Uc9Pevq/4Z+MYfiJ4OWZflni/cuD1GBw1XZLOTT5kySQD86jn/P/ANesrW9OeVFvNPXa3VhkZ9+PTmqjKLq2EtowXZguh5JP0/OnwqMxphWkYdOuB/nFWnt1lbyioJDYHOKViI/nchmB6H0qCdCeTggjdn/Emn2apcW6xYJ2g8Dr0+tVPFTyv4aktmIx0GGJ+vP4/wA68ugtS0Kg43RnG7OR9eKbLbLcQtjLNg8njHuaprakrukUlwflJPXipBEuMKGA6Ek1Zsl2tmMjqPvc8/0qW7s47tt0gI4/h4bHpVf/AIR6zGXieRGHHBIxzU1pHqmlv5lncN2xuYkD8fTiuji8UeKhCGF0MD3yOP071fsfGHiYgRvMu316j6UmrePtU0by/tLExvgsccDPapU8WWlwAZTgnB7YPvWqniC0l2w+Yi7xj73T/P6Ve/tK3TmS6QbMcgjn9aqT+KLGEbjhscYGDjj/AOvWXc/ESxjh2wIWcjg4z/nt+Rrnbvxhql4zCKR0VujY6f5/rWRIbq8kJnkZnfkgE8d66LRrIuyhQd6gfe559K8T+MeqjT7+RFba+BwCOP8AIr51ub2W7lLvlmbGMA/nUILMNucAnA69P8aGGyMgYz3A9ev4/lTgN2Cyk5PI6g0EsdyszZ67ex/DNDKxycAg9sY7UbTwcljnJ7YH+NK0n3tow3TjGM+gpi4+VWPA7A5Ao2O2RwB2xjPaoyNmc5BPBU9etNIZ3DkFsDOMUvygFjwByP5flQJFXOMEHruHUc/4VKgOeBkHqF4zxTUiU7MjqCfoB3/KlRiST+jAdPX/AD6U1zjcMnjkAD60bVbC4wc9h604KpPOc55HXnr0prFnlZuinpgdqoxnGDggZ6evtUaAoRl/u8g4wD/+vGakZmGWYYU+rfrTAwzwAVPIOOMdf8/WgMWYFchjg4YdeKTBHLE7cEcH24pyhMlAu7dyCDgfnS7/AJVJI5xkAY/z2p2FiYc87eARwMCmIEVvlJyRgZb+tOEhjwxUep9CKWNnBDDqGGMjp/nmlxnBIbe34Dj60BQhyO/Q8mnKryEAoS3bn8cU4E46jpzTg6A8gHPfJ4NNUbssMMMc5680qD7u84weh4/z6UyRRIV4IwByeTwf8/lXtHwb8dyabcjT3nwJeqvkdPSvomGF54fPgGVkJbOMY5z+FUzFJJIrohypHze3r7dKlbeZQGjO7nqO9KbV3TCDBHJHb6Uh07ys7yQAQcDHf0qGWDyAPUfN1/So3Q7wACOPXGPf+dLFE4y2BnPVTzxQiSSk7WwFO3GPz/kK1dJsleHyd218cNnOP88V1nh3XreaZLLVpiixN8hBxn0rvmtp7m3SSxKm05IPfHY/lTDZ3O1kVdzn+Lnj/P09KmitLe1XLYeXpk9zSRQ3NwjtAVJbjLHGffj8qwNb8beH/BkLTzzrJqGOI88A9BXgnizxXrHxHv0fUHktNNj/ANXEpwH+vtxWbPCkKrDbIqL0JHAPPeql/bvcNFp0JC3krDGznIr3+HRYvCXhC0EeIrmVQJCRyenX/PevPJ4BPMxCngnBxjHPrTktS8R8xQYzwwHJP+cVV09r7wzcG80l2YKc+XuyDXff8Ljn+xp5tqguxwwHf6VGfjY1nbhvsilsbhx6/wD1q5bXfiv4l8QKYIrb7PbSDaXjGcDHJ9q4ZtMW3zezSNdySHP7z5sHr07VT+wuZ97swVjvCjHH/wBbmr9ymzSbtUXg5BJXIz35r3L4Mhf+EO8uEDc2Rle9dm8HlzGRm3Anpkdvf8KzJLcSSNP3Jz1xiqOsQBreFtuZMj5Tjmqt9aPewQJIwPG8Hv0x+XWom0yKCBV+6xyBnGBUS20SRDaTnHOfXPQ0sUR2Ehcgde1V/LQXDFiA5B5I6n8v880R2w8zcw+Vup9R/TrV6O3+z2xQAkkkkk5wKZLCIoWbO5j04zg/T9Ks6lZP/wAIxLIoJkVCT2PQ18+2ayXy3c1w26VXO1GJYZ/WpJbZkjRpuA2doGMD/P61EbZldgxPB7nniqskBAXA/EDn8MU1bXLgONykc84x06VJDGod4yBhxhueo/yf1ro/AHiWT4beJ0lDEeH7ltsu3kZOBn+tfUVytte26ahCxeOVAylRkFSOtUCGtXdfLDxyZBB59OB+fvWVqmkmzuRqNpGDBnLqBk4/nmqbRpNGLu35cgFo85wfbrVuL/SIA8ZYvjsOn1FKEWYrn5cAcAZOew/nUcdtHFG21i27gjg/h1+lU7RBbzSB2PPIGOhqp4mml/4R+dQNwOCCe3+fWuDtY2+yQjYEB67T1980ptmchVJA6gZ6jn/Cqstv5Tg7Mhu/pz/n/Cmx2wjDMygZHQY4OT/hTrW2bls7jnIPrVpYvNTaXBV84zx9al8jYSAW3HI2k/4UNG64JIAI5UDH+f8A61Swo+3GSvqfQ1o6YPmCtwW/x5qv47s0k0uAquQpz8oHXj/631rl47KKaFDuAC4xg8Ej/wCtUotcqrLKx2nIPb8Kqm2nk/d+czjod38J96bHZOGMTSsVXkZ/P/P41GlsILvAQgEcZGCK3IkDAS4C+gAPIxyKux2xEu90I2jqP88//XrY0GAbLl2JXAONvGBjH+fxr5Q+OGqC512SNXG4MBweteSMpVVVWypIJ4HNSq+FUjjPfr+HtUe5Qpyo4IJbuPw/T8aasgIRhnkcAfzp/mc5BYgjntg0wOQ2AGO3kBe/0/A0rFvNwBjAJ4/wo3BkLFflPv14/wA/pSA8hRuwwz8p7dD0/Cl8wbRtDHHB/wDrZpkr5dQRhCeM9qawwBjcWySMgnrzQxUKQV+UepwPY0inaTtDHPXmnKQGG8Hb125P+e1McsPlwcMM47DjpTo5nUZXknA7A457ev8AjSliwYEYbPbt9aAMOw3gYyTt9/6U4Z3RjnGOmPr0p8h2gbDxnH19KyWZiFKnK4HftQWwFJDA5wdvFNMzqQi7WAODkdffAppJwTgqD2z1ojm2ksASM8jHBHenF12kluTwee/b8OBQZj5fJzgdyTx+vekLDAU8Y9s5J6f5FKTmVsE5z0H0/wAinq+4nLDBIxjsM+h/OmkcFWJC889v04p2MgEjknnPFAHy7U3ZA24A4I/D8afGd4Ctx/vYPanMHZDnjjhsgHn/ACaTczeh5ABBzxjpUhHAzt69P5f0pUfLt0APHPUdvamsCZeOCuPqeOn8qkj3AkYUN0w2cN2qaxu20i7iu4g2QckE5zznGfrX0d8OfjlBcGCzuwADx8w4PH/1692jtobyFLm0ZHjkHBB3Yz9KbJp8ZfdtLADnnIx/n/CqrQNGB5aDbxjIz/8Aq/8Ar1Vmid2I4G7AG0Yqs0TsMFcY5Pv9KiKk4DZUqMA4xnjmk5jyu0bjj3/ClwQhKD5mGM7eevpWvoW23U715YnDDge5/wA+tM1G0S7kmlMYDjJXJ4H0qlbeLda0omJLiV7ZT90Z4Hr6V1ll8Y5IYkjmsfLbAGcc5yfX60Xfxnht4iyWIlZQwODgn6+neuB1v4k6/wCJlMdj5tgpOGYccetc8NHKvu1CcX1wW6knj0qxO52iFQML2zxVa3txKCZJcCPP3jxxXQfDPSk13xvHqMw3xwDqVIBGfyr1HxpL5+oyoJS1uuCqgHr+IrkoLeNJd5jwmOBgkflTYbJ4nZhh/XAzmqd2hid2UModsY64B6YqubeDGHi+fON45AqnJBbplDGwGcj+vH5UlvF5UTCKNmiPTrznPNULy0leIBUKt/u4xVKC2DOrBt5XPGeR1/KrgthfW7xIBu4BwetehfBPVV/tC40ZmwIlJ9/evV2UCWVDztYg4PIrMkgLSsckKp+n9Kq6ghmCBM44Ix6/lTI90iZQYK9SPpn8OvpUE1r8m0soYn3A+vPbrxUEGlnTmM7Hr/C306fkKUxARlujHnOO/b9apS2e8ISu3CnnGAR6/wA6traeXGpbO9uM+gz/AC/z9LQiVG2S5x068Hiq3kbppAxOw5I7j8Ks+MGOk+E87yvmAja3OOvSvDrGySG0lkzlpGyBjGfp+QqFl89dzRng/L6Dn0pEiUIAxC5PX1OPSq09qqFsDAOM47+/6UyK0YqSQQMDBPAHNPjtyZlSNSD0J6/5+taL6dDdwC0nIaNRv+h7Yr0f4XeO5dMkHh/W2HlucW0h6KPQ5/CvW7m0CFVVV8g8lyeev61W3iyOxhvtn42nnGf61j6lpT2cxu7L51ckPGMnHc9OtVbeKOXMyZDkfdz1NTrMzbiYju5AGMEAVI9tkiQHj1PHHXNZcis1w20s+CQe3/1//wBVYmtX7xq1kUO+TLAE4HH+f0rHNuw/cqB8oAz0yOnNNa2JO1G+6eVxz/n/ABpn2VZojvLbgMZ285/pVKWDdtdEYIOe3NTR2ylB/Eu0jPt6/wBakt4kwQPXKjPPsanFuWZsNkghjjBPNI1uVUN8wIGRk++OKfFDtcMgIyMfTHatPSbYtKcqNp9BwTR43jjh06PEW5sg5P8An6VyP2RGjQMCpbA9x0qb7KEVNoJ6bs84560jIEYrt5BznbnH1qjNB5bnoN2MN+PQ1FImJVbPHUk45/P/ADxWvawq7DAzn/8AVWy0AyBgndxluMf/AFqt6zdQ6B4eml4BkQnOT6V8JfEPU1vtelkEjsofGQcgf5zXNnBVGcnIwR82TmkcfvMZOFwcgdfoe1RMDvyBwR8xDc9KY+TgqQSOvOAaeGC5KnqevIGP8/ypdu5s4Byc8fjTJDtkVg52oR3wP/rU6MjGOgGQFz+ef1oVgGDYO0DOAvU0iOUbKnHGAc0TKFYgAHJ7Y579Ka+QVHAPowyQMEUAMgHUcgbm6n9KQg5Ix0AzT48soZiR6L2Bx7+5/SkLEjaTncM8+3v+NLk7doHHTnv9KVQoUK/pg479f8/hQ2JC4TcGOCBxz/n+lNAABUklSTlSOefepNxb1yTz9MnFYoYg7RzwMH8KTqd+chj17U2QqeqnZtA6Yx3/AKUPIMrgA88/X6U6PaSHAySSB7D0pJCTxnAA5PUEVIjZLoeF6Dp/n0ppViwUEH1545/z+lPkcghkTJ6Agf574pYpATtTgnuvrx/n/wCtTsEKuPlUnkjkcUuBJjfyGHTHT/GlOFIx16/T04H0oDMwUr145PA6+31NS4AA5/A9qIc8tjqSM+g7H+lDsDJ0wM8Y7Y4PFTbFbLKclOqgf59RTVySfmyMYG4fzpXUtkg9T97r/n/PrUjTADbgs7DgY7/5/pUlrM9nPFLFkYO4kD6HP1r6l+DfxKtprePTruUkNt2hycj2P517TMDgNEfMjPPy9MdqqB5JlwItrZ4z6+lILUMojcNnGCeSD9fTtQbERuRleMfMRnPH05qE2gRwxU7znvj9aaLLcwXazHpx3qLyFSQ5Tg85PQ1dsFMR5I2Bs7WH3gT/APq/Oi7RDEWhdlBzuJPX06f/AKqxAFhOemBnJJ7VnXzebMoZACBjC8H25FVGtRDyqKQcZ/ljH0H6011aQtuBKZyRniqyQbWJUHkjIySPwp/ksdpILDrwff8Az+dNe02pOxHBUgA+nvXp3wT0hbbQ7y5lRupIGME1f8RRmS4D78EA8ZPJ6/41mx2fnZOMjsMcc/jTBDiXYFUjAxuX9f6VUntXkJZup9D/AJ/yKpy2zdMEIANpOTn2zWdeWj+YqhSI84GD3pz24SLOce5I5P8Akiq5x5bKF+VuOD/nvWRc6TKsjT2jER/xY9D+PWrNrtEZKbfMxlj1BPt+VWtCvh4U1pNQUYFy21yvO3nrj8q+hIJo3t4JY2DiYZYgZx0/z/WkmiMzl4wDgfMfUD+f/wBaq8UIuFlQLk4yW9/asq03RTSwMG3k4UA/nx60lzbsC7qQW6njGP8AGlcgqHfd8vQY6f5NNli8vbnlWODx3/zmormAh4toGD16DHp+lWba2+1y84QRjoT1I7U+dRdy7IwuI+wH5f1qxZae89xGedgxnB+9zXD/ABS1dru5j0e3PyQscj0I61x7WsSQKEAyqYJ59fSqyRiJZPkVd2Sc4Oec1VNkGKqVAHoCflqMwAuAobfjnPTr606K03BQqkMeCT25pRZ4lyoXHPbgn/P9a0YrQQxhicuxxz/LmrNzp/8AaEESzhRcLjy26YrtfB/xAk0mODR9dDSY+VJgP5/5/KvVYzFKglidZYHA24wRk/8A66gjgMRfYxRMEnIx+lYuqeH2ci6spNpHVen+etUrXUlvovJaPbNGduGPJI6fh/hWrp8MR8xJzuPoeCfesGGWP+02IDIiDofXr0/nXN6lIl9qQIA3Bvv46de3fj+VOa3BaQqw3EdiBUQHlR5H3j2zTWtQXDAgKeeOmfSq/wBjkWQgAGI8jk+/egWyI3lr93kAqD/L86bbwoszBgOe2f1zUyxP5jhOhHJB9O31qVLR2fO4EHsD/nin28G672jhVIySCO/FatjaYmZl3bmPAxVLxhH5kEcJO9y2Tke3H8qwWtQvlMVJKgHA79O1RExqoCqxJ4Yeg9c446VJHCFfAwcdwcEe36U6703zQW5YngHpkcev4VmyWoy+QNp4GM4q9pCq4VQCHPc5GP8AOK6S2smlk8oklt24H1P0/wA968s+O3iqHStPawjmCyYIyvJB/D/PSvjO7L3GpyM7rljvyenB9Mf5/OiQDcVQnjFMCsRtBPJzn/CmZODuKsB/+r/P1pTIAcnA7g5z/n2puVwwDZxyRnr26f56VIcAbcAEDO3vj/P86iLAMpYkfT/61EbgsSMFcf8A1qRTuf5mPOCOe30qZ8K25OM/d9f06VG0ijeWUYI+8vU9uMUrHdtGRtJ+Vj94UjAqDkfKccEZ564+vP6UmMqQCobHcYzSA7wGPIz2b3/ClD4CL1L8YHXn/wCvilXKldy7gD3HU1KFClRt+YjAz1FNUEFtwcEDjrjn1qTCfKOx7dM/5/pUeGU/MWAycgngHt/OsAMu5VOOmOW4696WT94w+703YGfXnrUm9VLABQOuD3P+e9QOpTn1wSD2/wA5/Wl3bhyNwPBx1qYMuCWdT06cDP0/yaiHJBAUnnd/9f8AwqUtuIAU5Y8kDpxUiMNrAttB4JxyRTUcbmPIA7E4zmnBm8pguQRjtUm87B8uTznPfr0pVYSHILbwOfc/XH+c/ShQA/AYL1JOeP8AOac+RuCkld3fn3qXZtBO4AZIOAcf5606NSjHIKOe5ByPzp2QH45GOq9f0HFKSykcbSM9T2z6Ugxvzg8jkHtU6glEAG4sMYI7Z/z+dTqoMeFXAA6bjjrzRZXNzpU63FpI3y8sB29T+WK958B/tAy21pFZ3+HHQliSB+te96J460TxBAvlzorsMg9x7Gtwr5sYbagUD1685705RtddpOecA84P9ab5fmjay4B6+nH+RSNHCpJ7KBkbuP8AP+cVCfLG0DnPPTt1NQOieaixEmI4/HBqxPhYXKL8jcfXt078CsGa0KoHHDfTjn1NZN0oeUEZyCM9qrBAwYNypwMf40TKysoJG0jB68f55pPs6FOBuZvmByeuaU2+BweCOcDOaka2/wBFk/uqp4wR+HvXqPwt/wCRbuYQuEBJOOBxTtQRnd4xnJzz78jrVaCANvTncoLEHHT/AD/kVBHar5jsQPqee/v6elV51HCbcqB1Ue//ANYVSktEYgElfcnGf85qs1qZZRtI44z1Jpl0rSKADnHA5yKoSQKVHy7s85x1pYbbfAVCnP8AeAzzSW+hsGZOityGPf8AwptlpKzX0FpKwdmcLH6dfp/nNdt/wl6eFfGen+GNYkRIrhQY3bgdMfz/AJ16M0S28+JW3QTnERHI+lLPaGPDRouFHPYf55rCvuJFvIcfIQrd/wBfwokhM0Syox+YglfSo3+UBQMhOuO/+NRu2Gw3DY6imeUcFX3E4+XJxg/XNXLe3Ntb7kx5i7hnJx/nj+dWYrVdm/IKg8jr3qTV72PQNGmuJiBNIP3YBHXFeOIH1DffSZMr54zxj/OKjiszCdp5D9vXp/Wi4gGRIOFHYrwPeoDaEyKwOVyMN/8Ar/D8qjmgzICByO3HP+efzpI7cspKEFg3fjH4fSiK2Z5l3g4Y5x6j/OPzrSuYPLIAIxxtz24FaM1rsjiL4R2AIwcEcf8A6/zqC5tPPiIlxv4GcHcP/r1o6HqWq+G4mW1ma4gzkh2ztAPv2rutF8fabqse26YQXCYyGGK6O3ngmfzYZ1ZDnqeo46/nUN3p0ExNwqoJQvO0Dk1kXNyqQOXYKYxkAHkke3euLGr3mp3Db02W/wDeHBI575pm1VZhFnfnr65qSK3c4Yk54bbn2xwMe1OlgJJZVJIONq8cj6j6VJbRs4MXfPTHXv8A5/pU8UO7ERz8vHPQ+9Vrm1IYEHIf16kVVuYE8wAgbgRx0B/p6U6JGUNszjI259RV+3tZEiJIC7gcEcfX+dGmxHe25WIHYjn6c/54rftLZ1kZxxtz8x6Ef5zXJ69H9tvsc8dcAkZ/D/P9KwhfcAxPGQR/nr1pfsYJkHVm5BUYwPT3/GkjtDHHtGQOuevNTxRFSdzflx16Cobmx3JkEE5xk8mqGmARXaxqjlslcjnqK0/EXiC28JaW80rqbkj5Qc5r4k+Kni+bXtWlKS/LK5znJ/T8q4EwiHK4Jxxnbyf8800uFViW4PAx1B4/zmkaNWXBYEZwCTnil4RyuN2D1JP9Kjd2GCy5AwPpSFW4yTgnOe4GP8/lThINihiAAMY4x1Pr7UyQqwxwydiOPft9aXJOSEw44GT96gZGBlVBHXGDingD5yT15GBxn/61DllGMAg4HfOf84qIMQxzx2A44/zzT1VgGIIO0c849OKkYYwVyQM89AKjBy2FBYtzzjj0OcUDbgAFe2O3f/P5VKEJ2gNyfX9aUtjG1PzPNChVycZHdiecn/JoWNcdMZ4z17/5/OnsPmbPAHdfbnt9a53OZMbtq9eDxnn0prMS20P3ywzn05/nTl3Ak8dOAOcCmyoSccY5AB5/z3pCx2gJycdByDzTo3Djd8vBPpmhZCmfmJIGAOOf84oEuDgE8HqOh/zzT1dgxY44GCx7fX8zTg3QADgggjp19qfGcHGeoxtYc+nvTixYlflUdx0Bz9aepPzkMGAHb1p0gWLngOR64zx/+r8qZLJsCrgjg9Rwe/P+e1WYfu5wM9c9Ogz1poRCxXo3Jxgf/rqYZV2UtjaMemDTA7SAZP3e6N14x/jUyEj7xLjJIGcEZPH8qlMgBVW4B4GD1/z/AIU/DCQHy8IuSWPT3qzbr5RcMQ27HDHAyetPFlHPM/SMYyMHn/63ArW0PV9Q0O7UR3DpFkAYP+FfQXg7xpdXEELPcb+gwDyfT+v516JF4okLqzABSPu4q+/i62ts7wGPTB4z+fNVT41tEySx2A4B3D1yKzbr4jWagoka7zxyCe/+fyrP8NePGv8AXTZyBwCSOR2zXod1GG3KAE4GNpwPrWbfIwi8puR93A6e1YEzHy9wfawweD27AU7yiyKxJwACQe3TPH+elIYSWwCcHoMHLf4/40zyw29VbDY7Zq8loVwWXbkEYxwB6UhgEsUirtyV+v48967j4W3CQafcWas3nM2ADWvqcXl3hDgA5yA1U4Lc/bHB6YwMj7wyPy+tRDeJHRSpzwRtzz/SqiDc0hwCU5bng49aYtqrKxDEt0C/SoPs/lbgWztJyR3zk5/z71UeEAlnGATjg5Pbj1qJoVBAKkIT0xxih7U7VQAKTjBHT1NSSwGGHaGw/Y44B703S9Pke5sZX3CVZAwz1JzXA/tSWzav4k0e2tZ/s17HGGW46H1Fd18EvjBH4gsl8Oa+QLuyURLcyHAkxwCc/SvZ5ZJbNACvmQyMP3oPGDVa5t1ysKANG/LHquayXgeF2CvlF427uhGOtL5YlkJdcIo5yOB/9apZArIzkABOFzyfx/z3qK0SS5k8wINqfw7cdK1FtXZfNkIAPVDzjj0pPNh06CTULttiKCAp6Mf/ANfpXn+r383ie5M8u5bdP9Wv8JHsKzI4h9oYN8mT07detIsGzLyjDZwD6D06U25ti6nK8k4+hqk9s67fm2gt1xjj8PSmXNjudSVyc5CjpT1tGjb7ucDnPHb9aQ2WSnIDDnA6H/Oa0ZrVY8K25n+9tI6j1q2kTTIfNHl7D1xn8PyFQtC+X3qFODk4+lX7C2mjtmWMZBBBG3jPTH/6qyI9OgSWRo1Ys2cgMeDn2+tadql5GpSO5McYGMkn9auxvfR8STlgc5y3H5UjwSSDd5jSFhk9cD9OlNa0MqlQwUAZxzyPQU+Fo5pip+VhnnGQTTzEVk25zu5Hv71MqhThiPmHLH+VRGKaCVegHqf/AK/rzV8Rlh05J5IPBP1P41V1GFjsYAKCP4hySOfwHWqDQnkkbpFGCScduDSKpYgKwC4+7jn6fp61rRwmS1Vlxg89Pm/zgVYs4XikYADc3YjGfxq5PObeBmbaGIPY/nzXKCNpLlm4Kngnr/n61cjt4yMkHIH8X/1v/rUotlXGMZ9PfrzRHYOo3sPlA/g7Z45/Cg2rDcqA8gDJzn8qkFsZSqEIxPp0zj2ri/FXiG08JxyzXAAmHb0/ya+UfiT8WbzxDPcKjkqpOBk9O1eVw+YrPcSguzjOev6VIzF1++pcnkk4I/zzUQwp454+Y+v/ANb8P6UYIYfMAe4zyaVgVkDA5P5cf5zUZykgUlsHO4D60BdxII6D7pPX2FCDgZPP9PX60CMrHhRjHAyOn+NOUgqN/wB3pyPfrTQpAGASR0wfz5qRcuhPBHYgjpS7GUkj5hyMZ6g9v8+lNUMgAQYQH3/zzQJC5AI+fHYgDt/npTydqjj8P8/SkG5FJYnn1P6cU7Dhm+7sY5Ix90cd6TK8nEhz6dhTxycHovqf85oAHPX5sDrgnPf/AD60oXJG7BBGTjsB/wDq9KcDgE5wT6ep/wD11zLDhnHMY6j37f5+lIzDjIzxnrnt/SgFRkMMdxjvihvl5OAVOcEdPX+VBlQJhvnA4z68fp0pVI8nJGQex6AjrzTV2qSACB7DoMdqexAdWIGD93vkY5/pQDhgM/Ofm6+uKeOSMuAR94ds/wCf8inb+CAygj3/AMKkjL5yVOTk528ZqRMFgw688c8np/LH5U4EFcAAKRyPx/KpEPA5woGORjvToiQMqwB7MG96VFVlfkggkbT0xTi2cBlLevv/AJ9Kc2VA3gLkk5Y/lU8SFAgYAZ+uKeVJCliwVSMkgjPbvVhTwy5BBPUKT+v5VZA5XJ+7yCBwP51NCEJIDEn2+nH+f/11O0ZcbeQvds5JGMcflXU+EtWk06VIgQQxHBPPufyr2TStYhubdQyuzkY9AO5/z7Uuo2gkw5Y4OGH07VnGy85GOcbuoPbrnmqos4VLdfNHU47fWprSTyNQivouCnJx1Ix1/T/OK90sLganpUE/WQjn3HHX/Cq98nmx7gQCp6D29fz/AErEMYkZ9gJfknPQ1O0TFUVQQVHOf8KcLfd8hGM9+ntkVJb2UcLZkAPA6HOeRVkRB3YlSyjpnGemR/WmGAI7bc73zkA4PT1+vrWz4LkjtfEEcZPMv1xxz1+ldveo7Xpd1G04JIOefXp0rK8rGosFHGeTjOOf0qtJ+6mKkE4HBzx0qLy0ZJZEGHbg+gHTrUEcLPF8ud5Y5BA49fp1xRNAqRNvxvPJAb7uahW03oCc49AP8+1QLaqCBj5cEevNWFi2YGMkHrjiqotBcTBpHbI5XB5A/wDr1u6PYNf6kqkDZEwbIGAF6/418/8A7QmpLefEaxtoiXaABRgcH0GQa09P8NWtloZucbL+TBjlUAAH/P8AKui8BfGO98NONL8Ulp7Nvljlxkj/AD0/CvfrS5tdcgS60y8jaN8HGf6VXlsmg3sZAzg42r3NVQkkLCQ20jLx8hGe3X86Qw3F6wRYZfL64wPX07dfpWrb2iwwMDKIOMZbjn8azr/XILDzFLifK/fXopxx/MVxV/c3OqEvcuDb54UHvnA/lTYAjxImwoFXKDH19afdaYcLJkFl56EZ+o+tQ5W4RRMv3eG7mmvCUK4QEMOAT29TUawJsZWyxwMjPIqN7Zix/u+4z+X6002x3cAk54HBp0cO/JbGByvHNW4rctdqxXgYGDwM96sXEWPmJwAOMHvSy27SRxgZ3HgHBPt+dbenWwjtX5UblJ4Yg/j3Jz/KuXhTzL2eMjGxjgfmTj8a0mtpZIlXccL97A5PtU5tywKDJQDJwf8APpUsVosRzEN3lno3cDr/ADpxsvtIyxUbRg5OM1A9jJIpUE7wN2AMZ/z1p9nMuRDPGFLEbTjjnofpirU1htQbCGzjDdfy4/GpEtCsG6SRHYLnAPv0piQeXGxAyrdNx9v/AK9PEW+MqflwT8x9ccZrKnK2wZOjHpuyfb+lU7di9whAIHXn/PNdEkZ2ALjHTAP+easxogZY2YbwMhmc8e361nXlx5rmBShjB5H6D9P5UxII4B5RBIIwAVx1p0UacojMqg84Pb/PFWUCn5McHkkE9am2Kud+Njeh5J6c0yNWkfZHGVXH9K5L4geMrDwbabjKGuCOmBkDjrXxj8Qvibc+J72UGYHrg55H9K8ybKBmmIJA4bOc/hSAlwzYwvYA45ojZZUHygA8HJ+U8+v+etNJXaSpyxwDkcDoah+YEkEgdscfhT0V2ynTJz05zxRGrF2O7CnjHTNNAYq/JLMM/r0zT1GI87sE+vT2zSIrozYbAx0I4HWgBXDEq+GyMnp9f0pU5QMM8AcEc570RMVbI34PB96myBH8uDnkDPTNRMT/AKsqeD6/kKkZMP3UgkNxn/P/ANaggFn3nBHJB7Z7frTiPvKfvdcds464o+6d67CASBzjn/JpcMGPIGSRgA9MfzpCmW3YBZzt4peAdysGAPOcEj8Kk2q2WUcAcY5Pr1pEYhT93YRx9K5VJGfIyxYDkEcnH+fwodg2WLdTwRnnge3TjimZ4PzEAHBPXP5mnDBVmIPJwB+HNNZypAXBPT1/z0/lTy6iJcYIIyCozxSxglArYAxwaQMCcsRuXjB5zn0NPEaMAx2gMTkA9fw/GnrGrY+cscdAeR6Cmr8rhS2A3Ug8f/XP/wBerG/5woX5gOAe5pQzZwOrYxnqD9alDLtwSevA+voafjY20n7xHQdf8+9ChmTc23dnjGOf84/lUiZIOQxGcFu5/wA5qQL8x3NxjIHp15xUiKysSFyenHO3g/54qzEAzAAnnso4wehqSVVIPyAKevzZAP8A+up4IiQSzMQG47dMVajXapPy5POCMY4Pep4AxYt15wO3+eamV8DksDnoBgD+tOYyRtmPIIIwQOh78fjXZeGvEzQERSHaxOeRj26/0r0Cz18XkI8xvl4GTx69vSteLbcxoVPHUjoAMUn2E9FGRjlwP5/rU32EIm0AFT6YBFdR4U1h7aQ2sqFYchRz2/yK63UGRLY4KDcNy8/pn/PWsLTt07PwQByB0xzzmtK5tQCspYAx9yOOmKlihW4LNyGx/dxx/kVbi06VHboQ2W570i6eUDOvOe2P0zTRCyOrvhSW/ADH+FNgH2C/S8JI4CgEe/8AhXpSXMN3bLOWyzAEAD2//XWTcQLHMHAxvxgjgHiqzb/OVGVRu6Z5/wA96dNGVlAVyEc8j3pk1sqN8h7AsMYz0qtIu6QF1I2nPLc/QevNHllFXIByOR68daIow+R0jyOB16c+1Qxo13cGKFCYhklgOh9RntVlYTZOIlOXdiSfz/8ArV0WgRrpllqFy3yiNM5YcDgnrj3r5AsyPiB8Tru+lZvIs5iCxOO/Nena/EpjkggwI4/lJ/u5/L3rm/syzQmG4hQof4z/AD/P+VQ2E+q+FZi2mXkku49M9MH17Vup8SPE8N1HcbNxQgkHpj/69dJb/HXXIZ5XurFPKZdseAOvr/n1rLtvjj4tHnH7AhRmJTIycVzvin4jeLfE0XmyKbeGPg7crxk5/GvU/AjRah4VgndzPdnAYdxW35TyHYqjAOME4H1pn2Z2cEqUVD1Bwc+/5fjV6FY7gHBHP1x+tU7myNtcrlSIyPmIH8qJ7MPyhI5yPMINVCjwpsYYYHJI/Cnm33xlgPnx06Z6GoVhKrwoBQ8HtTbiR8bcu31P9fzrTsbYCEvKeGxkEfjnNWEjWRR1wc4PXkf1/wAPemW8Zk4wTg5zjp36de1XPFVyug+D7nVZM+fEpIQnkn3rzL4WeKE8UretenyZ5B+5DHAPTpXolqFdPs9yQs65AB6Y54J6ZqdLbYHh3Ac8beP8/lUscLKWQKGjx8uf60jWrInmA4k7gf5+tTtGkiB2xvUZ5PX8Peq4FvqzJE2FkjxgkY9afbR3Nt50cql4nUojFeRn0A/zxWVoeizWtzNPNJmJ2Pynp/8ArrVuVMbmRcMo4OORj3/P9alVZMhpVOADuwKpX1pFcMHUlnxgE9jzWTBFLbXbIyEgnGR757+1dIibFDgfeXIyCBnFVdVuYLG1e6mYiLvkY/H+dZdtqNhOvnRSgxn7vPf3/wA/1rQRHMnVdxJI5Hy9uv4frV230+eU4DqF6kZ7Z71J9haHKs0ZLjAIOP1/GoJdQ0awDtqNzEoxkAN2/GvG/iJ+0Hp2gQyW+msjx4PzHGf8/wCNfJHjn4map4tumxIXRmICgZAH0/z3rihbbWLM3+kHr7Z+tT8MTG2AG6/3qYV2LtOfXJJo3H+Efd7jpj/69D5jxvBbBwOeOPfvTdglcZfC5zgnkHP1pGHz+WVznoD2H49utABQDCdWIPOOKF/d7iCAC2B6j/I/nSEDJ2ng8fKOR/n/AD0pUyTlUyRgDIAxTlQE5+UcZyOlP/hVVUbAQQfb2puCNy4+QHOD0/zx+lATjDHGBwPb/OKfgMud249CDgf5/wDrUjcglidvbHFO/hDKMgZBx3/A00gBwGJAJznOef8APFI6bVJLYOcbeuexqRc78HIHH3h0/ClPGN+ME8cdev8A9c/5xS9QANoIHTI+tPMROP4sc4J6c/ypVXB2kjPU5/8ArfWuPOUYNgHaMbe3X/OaDKAFIY8EkDPp3/Dimb2YA44A6BgM/n9aEZmBB+YEAZJ6e/5f0pEYblBfAPPP+eeuKd8wBCnPcD8f/rUfLuyMFgD75H0/GlSQAglSq5GRjr/nFK2Mlnxgc5B6d+lT+WVBG4kr7/59qNgYHLfKMHr179/rUrEBlfCgcZOQMg9/5VKHLfL/AAgZ4B98daSP7wJPXnANS5zuypYZ4A6fTFPUqAW5HYf/AK6lib7o5XHCkAY/Gl788Kp6HoPerCKFZc8YAG0d/wDPrVmNSx+7jHOSMEdP/r1Oqjy1yyHJxkYJ96mTKlu6g/eBz064+lTxcE/MBg5B7A/5/pVgFSi8kjAOBzjmpAjqQUOV3EfgR/n/AOvVmEbUbcCQBnkcinx/K2cqD1wBg5HrWtY65JblQSSuRye/fr+FdxoniIOIwGznjIG3qK7rT9QgkiUPJhSB82e2f8/nVtbbcjSLKGJ53E9CMn9aXyP3eFIjb+HjnOauK9zJafKSzrzx3rS07WjGI4rtGt3xgMTyR7Z9vWu0tbEXMccmQ6tjGa0VtIsER7dpJI7YxVOeaUOiYLKBwPp1/wA/WmRJNuLMSTg8fQc/jUhgWV3JwiA7hkZx71BLBFPG0Jl+cHGF5PtW94Y1Dcslq2G8s4TH6d/rWreossI2MRMvzEen+fxqhI7TuhP3k6nJqU7JhyNoHTk5x/k1CwdAADwOoB9fpSGPcjAnDH0/T+lJ5YZeWIXqAD06f41USGbUpTBB8scefnBwCK1JYxaQtbRpib7uc8+tJBp7gom7MzH5Rg55HSuV+OXjYeDfBa2FrJ5mqXAEbRIRuCkckj8a8X+Fmkx6dd+aykS3REj4wMMev9a73XrMvd5jJWNidx/u+/HSsG4TyZlh6nkk4z9Rim3SvbosUZ2sDjcBx05JqrKrhgDtkXjdkgnI/wA/kaeYtwLYMiHBwD0IpRFkc7sdMDPHvUTWrThrcsyxynDZGP8APWul+FurxeH9bfSb191u+fLOe/8AnNey/YmsWPnAgyjK45xmoZrJ8lwMALnaeAf8/wBKlt4htEgPlseqdAakvEW5tQgTnpyPX/P6VnRW5aL5P9WnVagkiEpY7fnHQnvTEiBTd8pOOMjOO+aaFaLIOMHoRwcVXNuJ5owqsW3Zxzx+ddCLcRQoknYDH6dP89qgELZ4H7t/U8H/ADmtKxtIpJCkY2rHgv7DvXjPxg8WPrGsRaJprNLpoGJmUZCkY9P88VxTWUmnmCWwby5bbBCqNpPJ7V694O8Z2fiS3W01SZbO8XkSE4Jx26cV2mXt2MMq5t2/5bZ6j2/z2q7GgZMKytzkMcVObT5CWyNp69eQf8KaI1iYN5e0E+/P8vSmtZRv+8RSrDr2/H8qcyYjCP8AMrHHPIOf/rGq8thIn7yNgVHJXNMV1QOkq4OMZIwAOlNhjf5huBVjj3/HHvQkQe4ZIwPUFvr6/WsfUZVTUIVcAke3Tp+Nad5i1UXF2RBbx/MMt1/OvIfHXi+XxRefYrKPZYR8M69CR9evbisyJJdPtYwbgCOMcDdwePpXG+Jfize6I7iG4yqjs2etec3f7T2vJMyJIyqBt4P3frVG8/aU8TzR4RpSqnJ+bg84/PNclqXxQ8Ua5E5ubhmD9VLHnv3/AA/KuaMN7qbObqZgTlguT0oFuLVBHHjIx8yjP86FQJE7ZJkP/wBb/CovL8yQs2SuOpB6VI2eGyOTkHIP+f8A9dIm9DwSQeg61EydTgED5QMjg5pyNv2ZOCD1IFEqAy/KD27YzTdzKfRgOwPpQ7sR2KsMcdc/0/8ArU+NRtBZiGJIyCck9sfpSDb3HC8Z9OP8/lSuCpwhyOoJIP0/lRExYAgkg9PX6fTNPCFmJPzduR17nNG3H3VU54JPQikI80AYGOw9v6fSmmIEJglsYIGR096esj7QSx3E8Nn/AD7UhDOCm7jG7njk0bA6D7o7dMY+tKV2/MqjAzgD/CpNgXOcE+lOC4OB94NjrjBpdmzkKdpHTr+FBK55IJU84/z71xe3JAOCMY5HTNCnA+YZ9M/5/wA80m4gBP4QvOBgZoQE8nnPPGc5HT6UqyCTaFGNvYHJpBg8kgqecGgkAHqxPGO4pwbOcPgjksTk1Im1wcEsB0waapAAA6d8GrEewxncTwR1b/OacNzM24Zf69TTlYlgN+CMk81Miv8A6zbgAABR6fQml8zy5MDp23cA809XJBLcDn5efT/9dTR8sAACMAbfUZ4H6Gnebggdc8ZzwOlWUUoOQSD8xwOlTiSMgKQNxGev8/z/AErRUomVUEZJ4Pf6VJGu0YzgZxyOvTiplVMnAyx5OBjAqZV3A/eG08A/1qePOFBI2feIHGKeucEjccjI496UICAxZVDEdeM/jTmIJPCoO3B/lVu3nkt8CNs5PRjzXQad4imgAViSDxyPeu20zxRFFHgSMDwST9fQV0lrrcFz87EZxwDwfY/5zWzp2oRq+5SCSc7ce3510F7ZJPG0sx+dhxt6e/8AT9ah0/WLqzZFlf8AcL93Ix7dK6W21tbqUSs4WI9wevua0La7jckiWMDGSSeOn+GafJIo3BriLao7npn0+tZ0+rWkRYSzDYoI6gnP+elY0vizS4JDIQWK8lc/jWFqPxGjtL2O+sIi0MJzIAvv/wDr7+nSvY/D2r2vijSY9ZtWDSy8mMHkc9cfnRcRMtyZI/kRzlgTzU/lkK0/JRR93HP6denX3ppMDW/nEZ9FT2+tQFkWPzJckkDgj0qC3s5NR2gIRCTuPPt29e9bcFqmlWxChcsM5PrnrUS6d5J+2StvD8Bc8nHtj+XpTdc1qx8E6HPrOpNH5yKWgQ8EnHQfnXybdavqHjLX77xPqefIfcIoSPuj6fQ/pXWfDqJZLyVcEknKsAeAf1rvdWt2iMjbS2G/zmsSSxWSJHBGd2PmHP8A9aoJoNrKobOFwcD7vrWbJZtGWRDzzjPb86tW1sY0dBnkfdB4+tKtkgU4DAseT1NRtao6AqyhVJ4X/P0qtNZJOYZI98c8R3qyj7xHOf0r1/wD40XxDbCx1ImLV4hhHYdRwa7aNPOkPm4DKTuY96pTWYhczBvlB6kjANWhHHNF5qncFA4BHFYd7az6ftlCFophzj+H6/lmllgXZ5yYKsckccflUMCK4Hl56cgHODjp7U1xtR3z93nBAJ+lT6PbiV2uXXK9ht4z7+1a8iGUqJA+BwAWP6+tC25dVVRwwyXB4H41x3j/AMYJoNg9jpGG1CZSski84XFeRWNjJBG0yDfLM3mOSOSfTr/n8amKchSvznlhnOc8fjRLZx3z7mLfax90qcfT9a7Hw74+vPDSxWWugz2pPysi52j6/T0r1Wxu7S/hW5tZkEcgyse4bgKvIxtsM6l2PGeODn61YLfaE3HHXJx3pSmUZiwIGThhx/P9Ka8PCgryexI5/KkEAWTMZAwScnqeP/rCkube3mLBsM4G4855/CqU1jJFGHjwy4+6B0qtbbkuDdvLtQLwpGM/h/nvXFax4603TtRnkeMyOhP3RnB98f56VwWveMtU8XT7AzLYkkbcYZvwqrY2kdlayBmIjPDFv1NcV4y8YxxQG2icgYI347D/ACa+fvE2tTX1w0ayZU8kE9FrnjbxsDuGGOCM8Y/z/jVoJ5UK7wPoRnp2/wDrU7y5Su1FK5GABgZ5H59DST+dgAAZyPlyaUoAgcg/KP4jyeKjKIQrLg5Ocdcce/XpTWDjC4wRn0+n19abkEhiRkAcH3z/APX/AEpgBx0+UnJPrx06U149wdwGJ7kjrSrGWAOMEY4A/wA+1NUlyfMUA4446UqrkZzycgZOeOvWneUvCAZdeSWOe/f8aAP3wR8kgfLg/wBKaRvG0HaOQTjp1oLbVGBgjpk/qaaCxRCeCRwG/rUqv5SMdxEfbnoScdP8/rSSkgsWLdOT/jSHLHex+QfNyKeF2Nt3YUcKRSOpPC54OSB2PX1/zihQeWKjGcH65p4DlegwM7j6e/NPi5A2kl8cjuT1PfI60MFbBxz6nGaRwB8zDrn6Yp7IwIYhVY8deT/n+lS/dX5Bgg55zgfnXCf7JX5QPuenWgEqcAMF+7zyDzn/AOtQUCgkqCwGDjtkY6/nRnZgyHj7wwMnH4UcnauMAA8jJFJwxJzhSMcjmkXCkBQcA9STTwx4+bqORkjJ54qSLG7CL+IHX8aj3YcAjAJPOOp/yanj/eB8FQgGPl9u1SRAfKwzgdeep7fz/TpT2YghePlPKAf54qbBIAOMtxx19f8A69PGM5BIOSPm9T0oxswBypG4mrCME6MPXII/P9KkYA4YHBA6e9WY034ZsjcRnPHpip9oicYHzZwT2q5GRJtzzjPqasxbY1yOe5x2/wA9afEgLHDgqcfdNWcKpI27sZx09qkU/KhJ79Mf49KkILbSSRkcYPf6U4REjDH5eynnH+FTMquQyqN2TnmnIpQqWIA6YCjpSMn8ZY89f51NBdyRlQrAfMMflWhZ65c2pJZgcHkc4+n5n8a3rDxVKJEJlOPbg46/yr2jwfr0Ou2aRtJkr1B78fWtO7iSNzG+Mc49/wDPFV1UxhthIx7dffrWPeSXEJ8wSSbwcDHc+lUDcajKq/v3w6/wtjNQPFLJGfMmcyZyTkntiozpy4L7t4PJ3D/6/wDnBq5b2iJwIQYyMMCOT7n8K2PCevXngrVBNFuawmO2SMdh75zXrdzqFhrlut7o9yDIeXRj0Pp+tbelsL2BU6SY3N/Wqt9FFZSR+Xw55x2HrwKsRaTNcyrK4KpkD64Oe/4VriPyIxgbUXlvpxnFQKsly+IvvsRyw7f5FYvi/wAWaB4FsS2q3SnUGUlIVyQW7cCvmbxP4j1n4g6sNQ1QtHp8DbrdDwrjJxx9MU2EN5p8yIJGwwIwcA9v61v/AA8nGn6/5TFMPnOMV6qbZZp5wcbTzweR74H4VRFkGtnjRTxk55IJxwP5VlQwbzLHKAWUnGVx7f0qlNZyxTNkbh0zj3pWXYV2kkDgcdf85p+wsAG24A79uf8A6/61EYTscgYQjIxj/Pr+lVbSF2UFwcL/ABA/59qlW0klkF1bAxXURyFA64+nQdvxr0Hwx8RI72JdP15PJaIAKwBycDqfc8fnXeJuurUkSA6ew4Oefbj9KW1hitA32WRmh6nn7uOox+FPc7ouQcZyRjOP85qibKOCd5kJETDG08g8VXhECK0UD5nYkkdePf3qhMYfNxJI/mDg7elblsU+ziJRgqB0Az16fy/WrC6fcMSzyItuByxOCK5HxN4nVUk0uwySykNIO3bg1wzaK1jAdzNM7ncS/UZ+v1rLntZoyZYcswx8p6noc5qUw/bI1KgKerDAGOPeoZ7bygp2nhs7hke3X0qysa+W6ELIT03DJpbS3uLKRp7O5k3A/wCrU4H+ev5V1WleP76FVjvIsrwCSAMd/wDDmuitvG+kOm2WQrIT90D8f8/hXQ22rWF7HutpkJQgY3fp+VXFuomyAyFgOTjtUTMVV2DJtHcH+lVJtWtbeNij5cD7ueKxbvxSYmYn5gBwrD36j6c/pXn+s+KNavLlhl1gPBZQCcHrx3/+vXNPbMokuJSXZicqec+9UJ9St7AElERuuFOeK4zxD40MqSLFKu3uB1/LvXkOu6m2pyGNd5bncec4/EdKw/7LlXYxLSMTwxPPb/H9BUv2JW2kKSMkdMHH0/KpH0/YiMqgDrn09qkjttzFwwAHH49/wqubQCSP+En14NQzWvmKRgkMT970/wDrelVTbOj7QvzdePT/AApBGXIO0cfMCBnn8fwqJ42YZVQAOnpn/Ipj5AbnnOAMdPrTACNu4bSx4GB/nNCoAEKADjoOMHt/So5oGZuF+U5yCMY46/X2pyqCDldu09RgAijG3JJAbjrg+lGxZArD5eQe/PtTvLJzlPlfPQ/5xSMFdjhQAX6DJx2ppB858fMB/CByTRt8z5VLEgfxHofb/P8A9dViI+brnlff9Kch2AHJx/ex/n3p5ULgdB15654pq8DGFGByPXmkZWOSCGzwBnAOD/8Aqp52yMAc5XuOB+nvTljXAZgNrYP/ANb/AD6UiJ8oKgISOSTjJz/9en4wPvfLnt0z/kikwONuCfXBI6cU75HAUsTkEcAjI55rhyx3KcDjOTjpSZJ3dcdBj8cYpBICASeDyOMH/PSl5XsQx+6cYwf896R+AMjgZ5I70uVHzAkYPOQenpn8O1IgGdv3hnOF7Yp3ClehHQH+n9aPlyDjK56k9P8APNSJ/CR1Izyff/8AVSW5wGBxgDPc1OihSqr90jOce9BlKuQ2G6k8HP8AnFSgb9rMcr7kgg1Jl3PDcY64GDmnq+Iwg3YHQZx356VYRjuDcHJ79KkRhvUt0PAJ7/jV4gFSFYDP8Wf8/wCRT2YKwO3Kk885BGKtxlMDLfNkZyegz2qZMKAGJ6EZPJBP86licF8cEdSPTn/61WUO4ZOW77QeT/8AX5qXjAcgZ7DPXFWUcAjIGDye1IJDvCjO3Bxgjj6VKflYIhJK89etKHWXIxhTxtA/SlYbBsVhyPmJ6Y9KATgYVumMD39qVQucHnjJA7GkdTEhWNtwBzjOPr+ddL4S8TS6FfJ5kjCHdzzj+nfFfQ+kazB4gtIpYiM4AYg5Of580+UADyiBtOR83THT+v61kanAcYAxnsB0rOSN1hxyq9PXFMkjBUYfLMeuP6VLBaqrbck8dfTp7VcjjaHcoO5eQD9O+OuactsVxwZEIGeO3pVmCC50q8jms5cW2eY1Y4zjmvSNF+IsC2pt3hxJIoBbrtyP8/jW5pmo6W7GWWRTIB2OCP8AHtVl/FFh5/lC4EYHQjnByP8AEVDd+LdL05CXvvOGM7QRnOPSvOfFnxruJ45bDR7MwbxtEg4KmvILy0u9Qvjd67cNfzMTgs2Qg6VLukBRQhMWThRzj6fp+tWBAzSgu5K49egx1pY55NPv476IH5SAT2weOcdq9ytL1dQ0qC4hG4OBvPQr/hVqK3CYuY4wIzwfcg81j6np4jkWaI9OuOn+cUy9tFu7JJVRhKBk469f/r1hWyhpGVxtf/63arCjCFVwMcF+gGOvX86JYm/1QDNnjGOlQxQN5hG47xyRj2/wqZ7cSblVwJCeo6n/AB71Uu7eG+KQMP3sfVu+P8a0NI1bVtCkLNcy3FoMfuX5AH+e1dxpPj+HUcKYjCAcdO9a6+KNMdWU3CeWT8x5GD+nFNi1fT3HmG4BhbKgHjH1riPElw1hqkV3pl0WQEkr7H198Vm6d8XrG0knS7gzPyWPcN9PxrRuvjvpun6dmC1E9wegXkd+f8+teY698VfFHipmist9jAcNg5AI47/0rqfB3iCxvIFs7ljHdx43ySEZbP8AhXV3EMisokKmLgiTsf8APFRyaaPKaYN+8/u9c/hVJ9LMUiupIJOSucZP+RTjZKSQ2WOB2qpNpMiytJldvPGQfr/n2qKOF5WlG3aQep+vIxVqGPLMs0QYHrzzwafc6XbtKZI4+cZIOOuKpnT7sPMY70wYHCg9/Ud+1SaeuqGTy2vT93hy3B6VvbL1FC/a2dvTIx19vxp1vYuyOGk37hkg9vzrPu51L+Xgnaeayp5I7dAzSL5YOSN2PWuG8Q+JEjaQQMMYPOeteW61rzNIWExct6+ufr7frXK3LXFw2XkbBBymex//AF1R+yHfuQ7ix9OB/SlNkWyq/eBznGcZqdbThg2VPp70q2TlmXHAB5UYwDTxbnZnqAPwP/1uKgFiDkIufw7VHJAUU4B+hGB19PrVB7beDJkY5+XI59/0qFoSOmFJycY6c/lVOSPA3c88n8uKrSIScfdA4A6YqHGH46Ecf5/KgqSzEldx6LnH4UobiMknk4x6ZpHGVI3Eg4zx6UxQrdWTbzxjkHnue/8AjUjMHwyj5GAyT17f/qpVYBtvQdMcZ/Km87d+FGevP+fakj/eOAfm57nk/wBKcjZBypUL3wPTrTWfhQACOw44zipdnlptXByCRxx/nio5eABk4znGPT37UpTcuSDntz+dKI+AV2YGR1/z6U8qGOQeOucf0/Kl+YAAjJHYHnFISVfazEZ7dcU7GQcZPYn/AD3owOjMCAecjHP+c0iFnYnA2vg9fyyOx/OuGHzb1Y8Nj5TwPf8AnTlcdy4PbPUD/JoDfdAUBwPQ8d6YHHzEpjOc8HnjrUmQoYNggEEY5Jpm4hcbuM98YH40p+dgvzHDDHtilDBc7myRjoOvr0p6sM/Lweuen6/560RK7RkADA7g4/D86cqOuACc9z6ds05V2LtAX04PPPP/AOunosrZbOCT8oPQ+/8An1qR3HJ4PPXuDUnmGTd7cYP+eKlj2u2D8xzkqAT/AJ6VYB7PwFxxgHFSom5SjZUA8fNxVoAFOnGPl4xT1kZjnAJY9+T61biKFfmXeRwpHb6VLGQZiGYFfzqxJhGVeuSVOPT6fWpxJ8wQDOOc564/yKn3MqhiwyD26Zp+0gL8jDcB1xyf84qRRgBcKqnng9KmQ9Bjn2/nQBn1zjt+lOPLcDd7ng/gKUHZgueVGM8cUm5d/ViAe/AHr70pfaoAzkEEqTyR7fnSyfI6kng9cDJ/z1rvPAfjW40qVIiwMAIzk8kdT/n2r3iyvbfU7UTQuCTx25P4VlX8GJDGyNlRkE/xdKptAIVxJhm/hGT36fhxRbQo4Lt3zgEcj/63NWktQWIGADg9+OParcNkG2q569yMcgVYjhWMEY5Xo2cE5pVtxxwRjPJHfFM+zqflbcmckYAx/KpkjRB+6LB2yDlu2ajksgIxtdiMYIVsc+v6df8A69Zr6ZasXkdpDIGyeehNU7q3+yw/uPu9Mkcj6Vz2wCZwoIz6kkenanhFi3hwcMw6elL5RVtxO5W+XtkelaCRo8Ijkz5fDc85NbfhPWJ/Dt59kupC1jc92Odgr1iKMSR4ifNrtyGByfp+v60wwi6HkDluucZ9+v4dKywj20gibbt6A9c+tZOpWJgk3qu53698/T8zRDCgbcWPIOe9MnTers69MnI9unp/OoooTJg5O5xg5PBxVi3gVP8ASHJKZAxnv6VUt7Tz3aXbkHJ644x61d+zoI22xgNyGye/tUMlvCy+XGoWXBG7HHI474//AFVXGixwqyb3beMEY7f0qZtIaOJY1LeUT0U9/wDJrE8U3UHh+zWGD5ruUADPIwfx9jXDLYQ3Aaa5x50n3s9+maRdOtYgxhHytnhu3cdfrU6s/wAxAAPTPFRPYlZ1lhZ0lTBVvU+/f0rvPDnjUyqLHUOqgYLHp/nFd3ZTRX0Ykt5ByM9c56c9ae0KbQhUlhxuI5/rxQtjuCBQxAH4/THf/wDVSG3eNzu6dmz1NUp9OLBmTOSM89/f2qo9qYDskGSCOep+gq7AikNkliDg5qC9sF4mQqeeMdAKr2FuzXDEswQZzkcg1uQQvNJ5YRsZxuHbHrWD408X6f4Sg8kzCa7deNvXNeUy/EQ3A37jvPY46euK5rUfGM0+5hIME4PXj/PNcze6nLOXVQWVh0B6Z/lWStkiNvOGY/Nn1560rW5Y5ztHbnn2/LGKZFa7Fbnrz7n25qUW4BUxqxlPXtjH8jSm22ADHzjJGcUptnAB2njOCR1z6Uptt4dyoAznHOQf8mmtbbMrEo6Ac9vb9arTW25QApDHrt5/CqMtquQQoxuzg9apzQIVChcP14PYDqazrm3IhPBPBIGO/sKzWt32gADngjpxiq7Q5ZvmyvTg8dKUIc98dcZxQ0aDIwM88n0/yKZGUAJAx6M3OP8AP9Ka5BjYZYAdccD/AD/jTgAq8A7Qc8ntTNilEPOehIPH5f1prEx9QV7HuP5/WpmBQluCzc5J5yf896YXyx3LtCnqBgjvg/lRgBNxZQDjPHT1oZGZSp4U4OR1Bp2xc54BPUHPelI5AAxleoHanD5scKSAe+TmhgTt+bAz82PT/wDVT1KqF/n19qGyQDnDH164pOFLgBTz16gn0oyW+Y/NgZ+vvRkljyd3YZycY/8ArE1wqk7uDyDnpSkH5dxYgc9Sf8//AFqAWGcbfm4GOuM9P0/z1pCDjYcnH+cUEfOe7BsAAD88+lGcgnbu5HUc/wA6UZYkYGF645FJuUKcufVuMkH2pdvysSc9+g4/+v8A/Xp6lgdqbSAOmQDzzzQ2SPukA9jyP89fyp68KVwd3HUfqaed2NoBGCencdsj+lJkliCck8knJ5qdAzMr9jn7p4NTJtMiE7ck5HHX3/zmrIYdNp56gj/69TK42orDIUZz6D1P1qeEkrngE9vfpj3zU0eDwSMdfr1/Mf8A1qkhYKSCpznkc5//AF1aR+CwwApweOvp71OGUMACSevTpx+nWnqp3AKOSehBHGR/SrhYEjCYJznd/T8Ov1pwLHZ8oCHJ471OhBGSRkgcbv8AP+RT17AYPOOeh+tP+RTnoSMDHGfb+X+eakDDYgY5Vh1IzUe/lwNpTpndnNKz7yXAGDk7fQcevWn+YQo2ZBXv1zUcg38lsgYGM9qQoYGMkXLZBC+mK7Dwt4/n0OWNJZtyg/d7H8a9Y0vxvaa3DudgJSByOrV0ENvK6pIFDLwc9SB7VbgsGP710O3g8AjnPBq7b2K8bduAMc/Xp79asfZE3FASCcEkjrk//qNMMI2sDhMZzngAf14xS+UsRBdmZl5xj8Oar3DiUEDaFPGev/66ozz29kVjMgG9+o6f59qvNuREmi+dO+OQabJHFtUgncR1br7d/asq4tizsroRjsfx9K5m7tF84csuT1XIzUEMDhwSp2jnJPP0FaC23mBSh+ToPp+HerC2plXyyBkZI6jHvV02ymHymAZiAAx6jpgVveGfEs1hILK9b9wB8rHGT+P+etehRGO7gL5yc7uOe3f/AD3qWdY72IDBEkfcd6y5bRbq0IcL5vp2z261j2sc1vM1sSAWOfu44yf896uNZKyvu+XaMZxk54/rmqcdrvOyMHGQOeabqFozSpZRgYbk4H5/5/wrStdPitrdIiCzD7xIPt3/AA/zmhbdWlI29Twc4/OmnT03Bn5k3fLgdP8AJNTx2ZRQ0gPmryBng8cfqPesbXtYi0e2MhG6ZxjaD3NeWTtc6hdNcXGcOdwyOn5/jTRGYm3Z3qckDoQc1I0QyRkAY6Hj2pREUdv73GevP+eKmWLJyGwF4IHf/PNWEsbeTO9QMgEFRjntVvS9Qv8AR5cRszRZGAG9PWu40rxda3q7JDtnxzg4Gfp2rfh1NLkkiT5m457jvVokKoaUD5eoHI7/AOfwoSfzWzt2jGT7/wCcCnSCCVG3j5M5OAQapPFEZNm1s4478fWp0sZpY5FXHOSN3Qdf/rVz99r2laBubVrhY2zlvm5/zwa4Lxr8ftK02xez0AiRmXG9ecf5/rXz5c63qOtXb3U0zvufOCeF9sfjVgI0rAsQGccj8quC1iZQARlsk7s+n+FWEt8KW4DbcdfwpfsinBUFR1/z+tM+zEhWKj8+o9TUi23O47S+O57/AF71IlsykjaoZc4Pt/k08W4flgMYPHcClWNSGDcg8DHWnra7fk5AYjqePxqNrUcA4wDnr1qrPZclVTjp69u3H+RVE2oYbcfKDk445rOubMgkELtHHynv/nv7Vl3EDFmABz+ZP+NY9xa/MBvOBzz2P4VTuAUJ4JJ5BYD/AD1qqykhlIzzkHpj60pYvkDJfPTPX8+lRYy2CccZz75oUsq4IYtz16d/X37VKi7YQ4wyg9zyMH/DFRlcFQPutn5DjkegprAucsAcegx7/wBTUuDtxu4PTjtSbVz8z5APAI6f4UbCG3OAVJBG4fT1pNjbCCCR2z/j60Kg2DnAPHrg08BAcklR1OenXpTgu1W6Ekc54z09Pw/KkJAA2gAtz9DQ/wA21STkYz+fvSgeWzbgPQrn/P8ASnHJBwS2MZGADSEc5UA5+8CPxpcqAFAIZRjgciuByHUMQu8dc+tI2V+YZ56cinIOAqZJznCnp70isFwI2Y4x27+5pRx/Ec5zzzu4/nTZAQQB8xXpn9T/AJ9adtYsCPmGSPYDp/n6UEgkAbtzDrxSMwyMk4AI44P6U+MhWJHy8k8HnGP50HYVVVG2Refrxn/GpUKOodskk+vf+nSl3vEwK9B13DNS7TIUIAGD09fek2eXlcYODuXoQf0/z61PG+SckjGOv0/+tU4YAc7un0qaNsgkE9M/5/I1YBJXOCHYAkHkk5/z3qSKTaQxkIyOnX+dSowVMhsrnPJ6+tW4mUKvB4/WpxhQTnHpjp/nipVby135BYenf8KtO/ONpDD07n8vU1IhYYAJyM8Z4/ziniUMuCc5B7HpU0LbhwwHJ+7jHtSqAig4yvAPYYx1NOecRArtyMZ4HWlVicDbkt936Y604uSWyCp6jJ6d6VkUhWOeMd+/4e1GRyxODycYx+X5U3GQCpwRjp6UnlqxJIAYDPcj260+y1GXT7oSo42g884Ar1jwt8VEtmRbogpkLuzwR34r13TPFumapaiRZQu4ZKkqOO/8q0op7aRsRzIdxDfeB4Hp+f8AnFPL2qgS/aQB1bLZJ98dagn1HTYcSG+Rdqn5Qf5Y/wA/rWZc+NdHs0Z5LhGYDO3PIPbAz/WuM1f4r2FxK0UAUEZ5H+Hc1iJrw1N97ycH5gwb3/8ArV1/hzxP5MptbtgY+249f/r/AIV1xiSf99aNvjI5wRkDrjnrz3qnLi4ypA8wfMVz+lYd1Y4mIjdcdMjqOaha32NsIbBPUjqP8/0qa3tcEDdn+tasVlsXCjAJ45wM/wCf89KUoEUg4JxjcDyD9RUDWpuGVrhixJzkj8a07DW7rRbmNhmWHGAOuD/nH+RXcWGrW1+gkiYb26qT7H/CrssIbLM3zDG5cde/A/Os+7iMUxdVy2ehHP5VHPbS3KLJESB/EAM5zS2cBhaSSf5xtODtBHNWLOCR5nmbBU52k/Sr5sw87mVcqSQRn8OlNeFYycqoZuhNRMhyFaPap6NgdR0/z2rC13xDDpyG3gcSjj5gOnt/LmuDuUmu8T3Hzdcqe3XBFZ80B4Xb2J4/z15qBYVdVXOMtjGev0p8cW9htTg5PHenvZgvkYBwAf0qysIZc4JPXGM5A/yfyqWWDcAUfJBwD/n6mpBbSocE8sAcjOasfZl3ZChXYjJJ4/Lv0qK6vLrTxuSbGzGeen8u4qex+MEOlstte2/mIerY6Cuqg+Kfha4VvNu44GHzHa2O3p29qgn+K3gy3QMNUgJTkAPzjt/KuW8Q/tK+GNHgk+yiO4kHGQc8f/r/AJV5TqP7Wlzch44LNkXBCkcD/OK8o8QeMtZ8YX/nzyyCJsZy2O/9KLO2SBYwqGTrkknA681v24yxx05ycf41r26KVVmGAB0457cH6fzq5DbIozjaRgYxg/5/xqeO35CqvfIAOc/WnxxYVQMHC/dx0/z9Kb9nfd8uSRxx2FPW2xsIQ9cdfTPH+f8ACrEVs+PMK9cHAHH+f8ae0JZQRhuPzqRLYbeqsze2P50C1KgdMA9exBqAW4/2m569SKimg3b9pJBPfk/WqlxbDJYPnceAOcZ+n41j3MGzaw+vXFYt1GJM/JwDg4Pt2rOng5YlSfXjrx/+qsm7hKMy4xk9MdKy32lsFwccEk8H9KbtZgMkYIyPbr/n8af5RIx1z3Hc01VU56nnjnOOxoC7cZbLDgDGfbvTlXOQPvDPPbHfIpECsSozknp6VIQHbgKoHOOuMdf8/WmDapAbgj5h6/l+FPIIHL4GaTACL8wHPfjB/wA/1o67QODgnp0OfUd6cF2kkADaM8c/WnGHod2dxHPAz/8AXpqBSckDaemeMUqjJ5IDA4GOvt/T86UKSu772Qep6dqTOcEkAEBuDzQEGV4GSuFBOM89/wDPehF2sVIUHO3g9P6ZrgGySAV3EcdPSlA25wMDPfrj/I/WkIKuwHBHXK9PalYfLvxjqBnkA0jkOQdqnnvxj/JpDyVzwzMMDOMe1GMhgeOQSDzwO9P7Ke49MChWUHOQCCMMvIz3p2wBSCcj0A4/SlWMMdz4z2xzjv8A1o4EoYDlhx8vGR6U878BScHIyAMU4EthsMADxzn/ADn+tP2tIowcnuR3NSwA5ZnACkd8A9Dx+lTqAFCsQWwOM8DnilVvLJO3gD0Jx/n/ABq2r72BX5R/Ee3J6+9SqxUYOVHHQdeP89Kfkquw/wAODjv+nT8asxtg/KuUyMHqQasQuGPB+VuOuQasR8ZK5575HHfvUqHcXUvgjng54x3qwHBZdwyV9ecDn/69SZJG7kEjJ9SeuacsoVdowCB65J9efwp/nkjjhscEduP/AK9OMoLcgFuueOOfboaaGc5UNgZGMHnvUvG1SOOckZyR/h2p6ggEAgAHGGOetOaXIPygEjr1zz9faolIWRsL+TZI/wAaaxVzuBKtwSWFOK7xtOMA55PU/wCRUbRgP8rHHYgDI74/OpbTWdS07ctvOVAHBatq3+IOtxkK0zAZwSD1Hei4+IWvu6bZ2Zsev8z/APWrE1HxTq1xNu8+UE8jB6fn+FZF7d38+C80m9DncG7mq8F5PbSMZHZhwD04Pr/npntXU6X4mCIib856/n/9auu0/wATs7b2Yhh1xjNdTovxJk06VQ5k8gdQf4ema9K0Lx1oOtRHY4S628sSNue//wCv3q8YYQWfz4pGIztBz/Ks2+gSNgxmCs3zKQelaOmQMsQzGzO3fHAP+TVnzsgs6ghc5A6/56flUAKt8zKURuwHIFWIbQyKdw3J1U5xioTEFJD4CKMhSRyfx71Rk1uLQZC1vIWUHpnr9M10Oj/EPTbyHZKuJMYznOP8/wBK6WPVrS9LeXcom0kAH0x/9apIVt4kkUToyNwcdaWztzfEhZUSAE8k8e341r+VHb27R+eny4PPcVUkv4SxLTKpBKrn61l3fiC2jARtxYH7yjPWsC91a91EFI3KxZOBj9P1/SshLdN7u+5pB3bP49al8nYuT3JxjjmqstjmRvlAyMkkYz/n+tZM2llJHOc85wcAip4IJEQbslh/dH+fU/l7VK+HQADDZ6eh/wAmp4bbMfAwzfxdh71YS2S3UO4DHqD2z2/nTktWvHJRApyD9BVPVdRt9N2h5N8jcEnHHt61w2q+KAyv8xCLzt6Z6np3ry7xT4rjVJEjYkkYznkf5+leZ3lw95MZFuJgCeBk8df1qg1iomYtJK2echzx9PzpFs4In3LuL9cnk/5zmpQEOduCem49629NkVVIGOuSQQe+MVt2O6NiVK5z905+b/Of0roLQYUAYz0yW6/5z+takAEoIwu7B4XpjPrWnFbhQsnJHQY/z9fyqxEjZUAY7Hp0pxhk3ZJBxgEA/WpFjU4MiKcHJJPI9/apVgJKsibiBgcjnrirUUTiNOnIxkHofepFh5DADnOGPBH+HFI0OAwyck4PbFI0Q8tQwOTkEEdff9RUfkhSxwVwT0Heq7w7XOAVycDnp1/x/wA9KrTxq7/Lna3PzdR6/wBKyb6NXwOMY5GawbhSmducnJBBzkZ7/rWTcowDFkXI+72wR2rEvlOApAY8KT/+usdjnep5wcjPFOLMQTkDpkcdaUKNrZKnqBuIOPfJpEjOzoGyOR6D/IpQgDfxEnHT2xSKqqvzAcc7hxz6+tO6R4Tvkj1/z3/CmlQijdtIHAznnt7elOVguUCHcPfIx0/z/nAvsc8/ePH/ANb/AD+FDK33xuDk/Nk57elIASRngv27d+1LkYIz8ueD3PPrSqu1fu4PQnPzf5/wob5Q2MY7AHkcfpg0vzNnfnrkbeP0pJPlbdgZBHJA5x6/qKIvlUAKeOOOM0jEDDgBTwOVJH6flQyMWOBgEfw8Dpj/AD9K4E9WUDBA69s+lOYkjB5AOB83T/P9KaV4JyB25GaTflAuAAOMn29/wAp3OM4Kxk8dDjr2/wA96bxuOPnII4AA+tBAdshCcHnPU03HAJUsM5wecc09/k6FiSMgegOaEUHhBgk5xj60KxUEAqARnnofpjtTgQsSqT0JPB707YCB8w69M8g+/wCNOViPmBA4/i9B+FPWQtj5SeePpQOOCcA8Enn/AD0FWVmBVRkgtgA4xkgmpYCo+VlUMD03cD2qwubeRlTOOANvBU+1ODgnJJHGCD0HvUsf3STu+UdACf8APSp4yAgJ29M5wOmP1qeKTAYKc8kZPr/9apRM0j9cLnp09ashmLruYZx/e7Hj/OKnWUE/KAPfvUwmDHHyEkg+3WlyGY5BJz8vHP8A+rApxfcPlOVI5bp3xUgOemVUDbuHPH+R+VN3bM4UADn68f571YQgFXXkjvxSkFUUE5APpz+VPQEAFhk56dB0PWjJT5hxx0x19hQcFWA+9z07/nSEbBg4OQc//qqJ13ZZjwfTAPbqaaWfOBgseoJzzTUO4gcEA845/wA9qR2G5jtwOW46Z7dPeq8jFCQcFQBxjAHP/wBf9aqTPgA7+T0PXANUpmYkI7dv88/56VEzCM787R65/P8AnWja39xCiBCSiHAx149q0hqdxJEcgdOhPNILq8SUTLM6N6AkHHX+talh421zTwvkSSOF7sTjGOvrWonxQ1Vpg9yxGOvvzXpHhb45QRQi3vACU4ZWGCfpXa2HxI0DVTlZlBAxtPJ9uK2INchZJHg2MOcEZxx1xVd9auNz+SBu7rtxxWXd393Mjb2IPbI6j/PrWE0EhmJZ2boxGaQ2ce5mRtjMeo785/yaljspo94S6f5TgbSBg+v41p217qNpFt89mJyMscg+1WV8Ra4YljjyI1PBB4b6+vSpJfEGrTjEsoRQOOucj/IqGfVrsMDPIVIJKgcjj3q9pvi2yeURzurEEfNkDFdKiwyIXtmTaRj72RU6rn5Rkk/wgUmwjCsoHfKg80gVSm7G0Y/M1BJZiQAgFt2T2Hbpz/KooLZX+XAKY4A/LtSG3bzh5XODkdye9XY7V1ULwM8ZI4H+f896dcTWdmm+5mVQo3c9Cf8AP1rznxP8ToNJEsdl5eSSM8knj6/p9K8a1n4jwXFz5nm7pcnap5x6dPwrk9U8W3F5K3ze3rxyP6e1YLyGUl5AS3XBH9aTBGRzz1z0/wA/hTTgsd2SvUccD8f1pCokfrnGTt7fjUW1lYqVGemQMZ5/n0rQ058OMkMGGe/+e/tXTWbElBldrNkkGuis1DAq5HAx93qOoraiAc/KCpHTgfX/ADir+zBVWOcDByP8+9Wlw6DGC/TOCaljjcoFKg5PXp16de3+NWIwNo+X14Pr/wDr/rU6QbvmIA298VZjtnGP3eXwRke3t2qxFbjCsDv4zu9v5d6d5RG0nIJ9TjPTFQ+TjLMd2SBnoB2qB49nVRkHOB/9amtD8oUbsjOQR+Xv/wDrrLmiywACkNzk/wD1+Kz7yMMo4BCgZDc474x6da567RiWTKAkdc5xWNcqUDBVOG9Rg+ufTtXOanAx3hSTgE8nqaygpALEH5QcHpz6ZxT8MQSzc+/T8Kd5eASpXJOdoBznnP8AWkDb1DNljnnJ/h/OkDkL8ysF47dPxo4MjfKNvXr04/8A1/lSqTldpzj05zx3oA4Cpy3bI6/55/P60bMfKDuyRgbRxikPPO44PUj/AD7Uh3ByVXOOQOvpTnwi8MMdgzcfWnEjO05ZSPugjHr/APXpn3iCqnGc4HGetKPu7duF7888CmmMJgMu3/dHH8uO9OJYY6YJHQ5z7U0fOuT93gkkd/8APpQvyjBbrzx8uPb9KTLs+5AcYyQK4EqAuCVGSCQDj1/z2prSBeqrhT2pzKW7k8ELnPPpRGMLgc4HLHP9aFCnjJGeQx7UBWbJLHbu5/rQrnB4Bx1bdkdPb86MEkgYxnHzdPyoIILkn5T3I4NIM4AzljwB0Gf8ihZGVAFOQcDpjtTwFThdue49DxUiuxdvLxsHHGeP8mheGG47uOCBT2Q5Vh9OQB7f4/lTslWOD077uAf8e340kWY8kgYUDAHHT1/WrKNGUByWcYGD3/Cp42ABDcHPOf1P+f60KxUnAG4jjBOTzVsPkBgRgjcece2KckgOQTnuQKXcQu7jpg4GauLKQGbjAPXrn2qTzDkZbKnI6/41ZjkXaPvEAZHTn6mniXAUZDLwRnkNUonVFALIFxkE+nTFPSV0K7TtAA9931P+NOI3vuXaELYB7ipg+4sSBgj5scHP+R+lWEHylgVPvg/5/L+tOwGycbeePbP/AOr9Kcqg5HOSeRuwKVVXzHJCkjPJ9fb/AD/9YcCNvLIxn0HFMAKD5mDAjGRSrGVP3iwOR6H6YqLPBUdATx1zj/IqNlyhckDHTPX/AD/hULls5Xr16HJ/z1qtMykKCucAgYH+fQ1Vm3BTvIGOOuR6/wCNU5VdmDKpYtxzzxx/hUiYlJJwN3JAPT2x2qaLCjZlR2OTmrccY3lc7gMqQefw/wA+lOhBBJYkox7881YVmViEBEbdOmKQjMpBwYzxjvUc1mWJ2Iwz1x+lWYCYLgeVKQo+8c/h/OvQdB8aG3dEklBCHgMRx/n/AD1r0zTfFdrdRh96Kdo575x/n9K20aG6Ak8xMJjGWwCPbvnP8qzLuzJUuDyDnLH/AD64qBGiXJJBbgAgdR64/OpAwRuGBBYcY5xn3/Krq3MCqD5oAx0OOQfzxVaXWoYEzvxg4G09fXP51gah4whj3b5DwAQ2evtnFcNq/wAQ2VynDDHy88fj6f8A6q4i68V6jPcebHI0fGeG610Wi/FTWNFIVpGZAAoxzgeleh6L8d4WjV7pdrn1xz+dd5pnxZ0i7Rd5RWOf8OK6m18UaLfpmOaMfj+dWDqumiJWa4TJ4wWzjGf6VkXfiXSLV2ZryPIPQvk1yGs/FrSrO4AgljdT8oz1xXO6p8e7ZEwh+Y5Iwa8y8RfGG/1aYiE5jPcceo/LFcJNcXuoO9xPO3zZIUnnj+lV0RVOTGCVz1HfuKdmNGJC7Qeoz+FOPyllHB4GB/L3prOMMWQ5Bznp/nvQxTb8u4Ej7uMg/wCeKjdWUbh94nHI6f5z+lM2jGMnJycqcn8u/wD9atTT/lUbwCueh6CujtCN4ICrnqecn6/nW9aBxs4OAMc9c/5/zxWzanAi5+bPbH4j9a1UKSNtJIUt2/zxVqNI8Z3MW54/p/KponcnLY2HBAJP+f0q3HGrjCsFJ7Dqfwq2Bv2FR9znaMHj/Iq2ibI0HzcdO+P84NSpkZC9QMkdvpUjnEhOM4xwev51C64O4Fd/BGP61FIi7dzAHk7Wzx3qpLng4Hzf4H/GqUyKM7jlm9+BjpWbcqCrEAdOT3HPauevFMYyxGc+vX/PNYtysYDFgFxnnHPuf1rA1C3LbuAynj3B56e2KwmQBiu0Y6gHHrj/ABpCjZIAUg4/p/8AXp+0YwuduCG4x+NKTySgyMfKF6/r+dAwTuAJK8hScDA+ppMfKW+XcP4SOn+FI2N7HC8nsf8ACnEDJZT7bdv6/wA6OF6BueM9etI+7IGBtUcegHfj6fzoZVAUFRx0HYihFZVBZh07dMZ9aUDK7dvTqcd+v+f8mkKsh8zdkEYyR9M/hxSjg7SudwB560wKNr7tqsfQ8n/69IdvI2FnB49ePrTfl2lQhyMc54FBX5MAjCjkN3pxILBMfeA4B4PNefZXy2yM474+lOVcqowrEnGD2PHT8qMsqk43Y4FISQQORz97pSNl2yTyBweo6/5/SkDH5sA+YQM9wPzpyjGQM5IwR6UKu7cCxIHQ9/8APNKcMQxTDD34/UfWkTgHJHORwMkD/IpAMqy9yOSDgkY/Wnj5SAxbbnGcZwfUikbruORtOSMngVMhVRzjv1Ht/n8qh3bRjO4nP4H/ACKft24BbjHQc/Q96lByu0fe4zk9Oe9TqwBU5wSO69afvLYyRkdcfxD0qVSzH5gSc54H+eKnRhu5GCo5PXA55P6UoYABuAQM+uR+FSLjIKqB/Dzzk/5BqxHLsBX73YY9zT1ZhyRyQMkDOfw/CpoiWB6A54HH6+1SxuH4cnKHnpzx0qaN12sPm5OBx0H61Mz7oy3BxkAg+nX2qWLCk4HA/wBnGP61YHIbBU7TnAUDNWI1DDDbSR2JBqwFO1ckFSOw46UIGHCAc88jg9/rQfnBwSRjg80dWcsPujAzRKFL44PODxjg9+tNaMuWGOOp3GoiAEI4zyeR75yabym/cobkjjjNVXGCTtAI4yP5+9V5YxtB2qxP3jjpz3+lVZB5gUsGOPm545/CqsiSLgJggepxU0car95RnqeDwfb86sRxrvwSNx6knP8AnnNTlR5aZJDYPbqKfgMojIOD0yOBxVlUb5dxJAHPGf8A9VNI+o643cA0RpIvJ4bnPt9faiNEDY2gggk9yT7/AI0GMAnymADdQR2rSsddubV1iGecAY475NdZY+OJYlRWchT0AwMcc1sf8J4/lOnmZVuGPHHf/P8AnGVc+MA8gwSD6g8Ckj8XSKmXbCdyBxVefxnJjcHO0AH5unt0rFu/Ed7cBh5hVRjljjknmsW9vpZ2dJZPlB4Ck/1rKmYyBiegwOecVLkbSONp6FuT0qXerIzqq7WG7kdQfTNVpFR13dfoOfalTzUZikpReg6+nWrMOr6taKUhuXVSAdrEntVhvFWuyIFN223O1vm7+34/zqhNqup3BLzXMhI4yBj/AD/9aqUokmx5srYHQN35/wDrCmhIo0CFQyIQ2PTP4+lG0BQEXr1I5NKXLDYTvIxuxxSRFwoIwD04zj6fzoBKqcZP8OO+fb9adgn5iQOuf8P89qjP7s/L25yPw/8Ar0mAFByH554609CWwxbdnptH6dahLoFByPfOOPz9/wCRq5ZFfNGB0zg4/r3zXTWAClFVjzyDnngVv25ZVPPJ6FVxzjvW1bhmYMzDGM44571qw7ugxjrgYGPSraJhj8rbeM8cD/P9KniYq3y4yMnP0q7HllOF3A8Y659atwS4AZm3NjowPPp/KrYYbwQOCcgdKlMvl7MHr2zycc4p3yjDbtpz1zgfl+dRzYIOTj3I6D/JpjKTndnI696pOpyQC3cliOtUbluS7MDn05Ht/Ss64HWNDyzfdHQ47cf54rFuU3BgAO4Az0/w4P8AnFYV7GDCeDvbJ64yc1lXUQeHBXp6jJrm7llEhZVwpOeTwPxqExcYYZ/H/Jo3GZ2BJB68dv8AP+NOADEqyDaPQ9O/9P5UNJtQngBT1656UGMbhgLu5AXGen+RSHdubjkcNn1+n4/pQ5ZwN3b0HX3psahdgJ5HbJ4we1KqBOEyVIGD0GaUqMY79CR1/wA/hxRubIy2CuOTSAKpKnJHXPWmNhuC3GDhT3HX+tO3bR0XPUg9fpTeSsYUfKP4vb0p4Ysh3H5gM/LUSjoqqV2gY3Y5/H8KdGQNwzgjkDFRnhM8gn+Edx+dcG2TjadzEYGPWkwfL28rsHG48Y59evNLxjAyCDzzwOPSm7yMBjgDJIzyP5Uu8jAJ3d8nvn/9VNPJAK7GPTP+P4in5+Zc47f4f0/WkH3Q2AT/AHj14x1FBIJBwB0HQevekztdSWbG7AweT36U7czBCDwO3tSLja2Rnd90Z5NKG4AXoclc9+OfwpcyM6qrHHOc8A8H19frSjdkKWO44yxGcdv5inLtZgqIW64/p/hSgqoX1bjHP+elSIASBjBbA9jyc5/z61If9Yo4JOOnQjOal3AI3QdQCB14H5U5H+UcEL2PXFWFcZXK9ORngenT86cjbGBJJB4IAzxjnr/nipRJhgrjLegP+FPDg4PIGQehNWFf5RtXOTzx61IrFyWfDEjkZ5z3qdcYByuV5x6/5x0qTcoDDnGMc4x/nmrETsQrAcY4B79O35VdiUkAqGz1OF9B71ZjUso+UEAdeeg/+tUoO4MDkFcYyOvNSZG05XJPO1V4PvTwMAtlW5wOcmkYZLMAeuOPvY/yaaU3EJhdo9skjPP+femONiY3bQBznqP8/SjHpwuMn/P4frUB5XgHpj5vT3/lUMrbojt6445AFUXkkCEKeDkYJzx1z/n0qkRtOGXA6kD19f1qJlKjJ4A49M1ZiHmR5DDd0Cn/AD7frVhIwq5HX0AwOuP8asrEH5K8ZGcce/8An6VKkYjHLEP6EYI+lSqhY4MbA49OnPFPwoCr827AGDgY9/zqNFXZsYbm68cEjtz+H+c0uwng4yOoYnrQVLKWycA9iME/X86mSNpDuKjPUf4fXn+dOSEsww2ccgmmeQ8ijG3njjgCnrBtO5hgg54Oc/UUKgbndtPGPUio5YlTG59xXJ6Yx9f1qA5bOeOPTt/jVKY7pMKM+45I/T/OKgXJfIPzHJ5/wFOOwEkHAXHB/DtS+YxYgrhcEkjHU0hAYqxUHbkHqO1PcPuHzKQcnnjHHH9aYHkYA7sMAeeM9/X8ajbepPbI45HP+efypjBsLudiFx2HUe/bpTAu7JYnJOemB0o2DIzz6Y7VGDkAAgYHHY/yoGASTkBecY46fnS7FVs4JGM8cZ96PlAZSdyj/POaV3bPQEt1GMEdjTRwecrv7Z79+PwpMIGJTccdSe554oYsQm/PGcnIOenf8aaw6YUAEf8A1+mf85qazlxNlVOzA5/rXSWMi794GAe2Mda3rdgoQkHKADIHr/nv6+1blrLtVxzk/Nlf0/WteFvmHynnnJ49P/rfnVhGOO524OcDn6VaTJbqBlsEZ/zj6VciY8ckkcY71bjYggDOR0Y8Z/zxUyPxy4JIH0qysyEHep6cAYA6Z7/Snc4DYGc/eAzj8/rSFiQoTGc9BgZH+TTGfDgHlPpnPvmqczBwArZPQAemO1U55MBgoXLAn3/D/IqhdDaDvPQYIbrj61jXWC7/AC5B747cViXqFAwCksRkY9c/5FZE6g25HcfxZ/z7fnXP3ULIS2w7tvcfnVYncCQeG75BH0zTWj3Yxh+BlcUxVxgknI4wDzxTmClSCDtzkg8HI4x+tLnkAEk99o/kfpQw5yFJC+vfvil3DH3uB1wM/wCfwppfG7GM+p5B9e3Wl2nKnGFB+YZPH40jDcOI8gDGNvP1z/SkOMkkgtnPrmm7cEhcg55yef8AD0pcgk7jt3feB7GjnoD83XjoaFUk4JGAef8AD3oUKcH5SFHU9B/kUnmbvmcnkcZ7dBzmmuSJCXK57gf56cUmAGQZPXgt2rz7bltwB3L0GAaFG0FeAwGTz3z/AI07GQGCnB9Ogpq42qyjOeef5d6UqQdyqdwOcjrn1pWVW5x8vXnnH+eelIoZlHy4fntwaVZDtHzsGXt1H+f8abu+YK2BnsBwDQwbAds/Nkc/hQ+B1IAb0Pv0+v8An1oZ9ygsARnrnIHp9adgMdxPA5K56n+uKQIqtk55Xvz/AJ/+tSMw+8MjnHJ6U9SAWJ5wce/t/KnFmJORkhehBIz+NDS5wM8knIzz068f55p7MDjOwdyO+eKkE5YkZIxwR9O36VPFLH8jFhnGBk9Mfr6dqWNwGzHgLkj0H4/lU4mIfBByDg+2PanKcs7ce+cDJ9asgAMQxILDntn8ackyMqhWXPceg+tWlKrgZ5xn1zzj+YqeLcSM4+UbssQfrg1Lk4wRu98flVqNGYArgqeAMVch+SIAjgY4x3z6fp+VXNwJVs5BHPFOj5XIwW4HPGf61ICGHqCfu8ADIx+XHSnl8hCSNpPOR19v8+9KXIHRQfQjnOMZ96SSLbgN16ZA696Rl+XDhST096RI0I/2RgjHH6VXHylgAAzn+73/AM/5zVYyN8xx8xz+I5qnKw+QBs54/nzVG4CghQThhkf5/KmRrvY7gSMEHcMdyOePpVmEKURFA/n+FXRH8oGFK9Pf+dTIjySbcNuxjJ4qeKP5s7Wxxjv17YzTmUBiQMEkHkD2oVSJCWUZwBjbyP8ACnYyFBA7Y2nGB06d6R4yrjduA6ZOT/WmLHyDhSG7YwOmM/pVny8EKWO1Tk4/x9O9SOPKGAFI47f4e1IdyrkMAV54GcfnSmIBdxO3g5zxwDnr27VUMxVXKjBGB8vHUf8A16bw23dgBxnK5zjv/n3FV5JdkZVW5b8D+X41nNhzuVjyfXrTkYKg/u5Bx1xweKNpRgDyOnA6n60sbh03Ffu+hznnrSj58cocnpxgc8/jSllHygZYDHPvUYC4PfjBGM+tMlBOTnYuC3UcUhZm+ZTkk4xkfz/SmFVBAYAdBxxk46/nmm/M2QCdzcE4/EGj5jnBbg54Gc/hTHwuMMeOvp/nmhdpCjbgHAJ9T2NL1IfqT2A/UU1cBDnO3qe/r+tO5G44bPRiFxyecfofyNMUHcpHIPIww49P50jJhgflwO+e1MbKjzMkA5H+RT7QMtwuSduOrc8ZFdFbSHcgeMDaMAnkA+3sa6GzYsULPhcZOR/n/OK2LWXenO3OBj0HNa8DhSQFGMcnGPqMfnVhJMkkJhgOvrVqKbcMDJ7EgHgVeiYgEMQWYgA46nPP+fpVkMxGcc9xnoPerMLlihwApG0cdutOjkznDEZJyRx+dTAqMofm3cYHH6/j70PIxX52LAYz7HHPGKa3+r9STkEjNV5TuYH73U5z0NVGKYQ8qepXHJrNunRZFBIJ67eMH8KzLpSAfmxjk5GB+H6dqyL6EOhYjIJyCx61j3EY24DYA5IzjNZNzabixKgMMcDqR9KzjEQwTPA657e1QmMFtvQYIB6ZH0/KnMnYHKjAHufpTMnI4YtwSRz+P14P/wBakERwW3AqcjI/+t9KRjwx+UFeBj+lGSpzhdoPpz9f1o5K8DcSByGzQzEszY245/CkKrgZVQxGO/P+efamMcbsrgAfxfSnlW/vYIPpx/n6UZZGGFHAwC3JH+eabjjLAHnPJz/nimqNxOCCT0O0gfp+NBCHA+RcnoB60fNkLjtjAFC4YANjae3vTcK/QgqMjGcE8Z/rXn6sRjGR7mgq3PChV9e5NB278hSAPmGDkkf5x+tBO47sZHQe1GGABJ+XPQnOKR1yueVyCc5xSMR8xAz3zngDH+NODMSwySPu8tnP5UIRhCO/AKdf8/40i457tx0ODTtpIYbsZxnqf5UmVC7z8xPOOmP85ow0e0sRgc8D/wCvQFI2gAYx1546Yx+NIGG0AZK4xzznp0pWLD5FI3HPGM/5/wDrUgVUD8jceMjuf609yMkBSV9D6HFLFKuWZuRxwRwf89M1Ij4wPmwcMMHNPV134DkH1xjn/wCtUvzHZkYweAPf9alXAJIdhvPzDuc9akLlWHyjI6EZ4P8AL1/+tUiGNyG52dO+Md+lWY3CYYDGep7j9KuRMxKs4yCMnjt7/lVuNSibmQc4471NFDvxuPc/d5xg1ZUnopLDBGc/h0q1HhXAO/sOP881ZXnOW5YVKv7tSV+VRkAdf8T61Im4rhhk9TheuOKcoyw45449aFAxtUk8kcEYHtQxYIygAsPlz60m5WUEhh/tZ96YwZPmQjI55555qB2ONm4k+o6H/OKozMAxOw5U8YGOee9UJEVsOOPQEEZ/z+tRyGTacHcF6HsP880yMNt2nG7qR3B5/wDr1cgUu+HUqDzg+vpV4b2QhFxjGcnqfY1Oi8g7eDngenYE1PuPQjrnJA4FPCMqKDjHUKffqaV8oMMSozwCf8imbRj5QFUcgdcD+XpRxglATnoecf5zTuSx+VSoA75A7fWpeI+ACxB4ZeOf8j/69LwxHygHGevP+etDKFAbCjJPf9aikKMDnIIHB461TJA5YYLdAR6f/WpjswA6EZJOKzpWR5WG4gAdMce386jDbdy5PYYXn8aNmEBHzZ455wKcCz5XcoKjn1/KhnEhBIwP4eSP/r0kZLkq2Dxuycc/WhSM7cYbn5e3TJPtRuGwg8BeenX/AOvTWUFs7izMe3Tr69aRnYuAeWPt0/z/AFpm5nBywBUZ9fwpjScfxYHYcdBSkbuoO4nsPw7UxcjsSpAJAHPt/nFDryQUJH0yePp/Sl2qTjaAg7DrSBt+SN3XkZ6D0pQASAWHYA9Rzxiom/dlkI3ccA9vrSth+QDuJwfm6n/IqIYwVG3ODxk8/SnRO6OCuAWIOTzkVtWbbWGSo65IPp+ldJavsCMhKvjGccmtW0m6HgMR1xWrC4Cbc8JkDI71aSYHKnaB6jr+VWllw2V4Jxnvir0UikfM4wh561YimGERmJz0OcEirAbIU7wG+nUY/wD19KnkYFzuJyOgPb6GpUwBwcD8D/TpQJFCHAP1B/X86Y5YsQzdR0z05qBmZjlmG1v8/wCfxqHeAw3ckjBB7fSs64QO2ANuPy/Osy4OVIyWT0Pt35+tULhP3WCCuDxgdPpn+VZUtum4AoRn04/z0FU2t8khwSp9sYrIurPNxuQZU9AD1P5VTIKysdxLAkdcH/61NbeV27j5fXA+lMK7MhQoYnOCOD+vFIpP8IwvUgf5+lNwFBGRk85H5f16U0cP9ABwM/SnyIc4XIwOcn36U1eAPukcHn/PSkLAKD1Yc8DHFMBwchep7evFBzzgDDYGOmP8mjJbjB+YDOB1H40m4HCbs5PHqPTmnbgPmJAz7Z4psgJJKknng/j0/l/nmnElV9EJxx1FNdhtYZ6gAmo2GcFl5PHLZP0rgFEZG51JGSOQMj8KRvvLk7skg5PX/IpwOGXgA5IAHH5fh+tNfBXgKD1DADp/k0jAEngsg64Xr/nFOYgDnljxknJ6f/WoU8kAEN0yuCCfT0oypHOC3Yk4z/8AWpCokYHGR7n/AD2FJt25yAARhSP6/lSptQdT9Sehx9aATkYGM8kZ6/59KMggkbmOcdMYHoDQpUsGYnG772Oh+n40rcEFm+UHsc0RY6IS3PQf59MUEgAqf4ueTyT/APrpUPyqwHP90+vIo3fKeP4cg/jSbWbqfmzySMZxTkLLgHh89cdf/wBfFSu7BCAQFZsYI59j+tSxuyhR8pUgkbef8/59amZhtTcRyOc+lW449wCnGRgMw49asw/wkZwSVOQMDPbNXYt5JZwSueOOD7cVZtwW2nblT8x71cijKkMeCO4PT/PFWlAEI2kA4xgkZ+tSA5wMEpjkqOn+c1LGoQ8xnAXhs9fc1INrEZU7yeQOn+f8KlaRs4dcKWIy4/8Ar8U/aWOVI9hjp+FA+ZQShz7jPOKXaUQlupPGO/NNcgFV/pnJ9+KZN/vc4xxz3/nVUykqy8/U/jjmqsgDc4zyO/Xp+VVZGGdqjK5wPTk/yqEhlJJXHOQfw/8A10RjfncqsfQjvV2EMQZF2kep7nv3q6gO1iCAW5IPJHtUq4KLtBwevarR2tEAxKnjvgH8RSA5Ziq9OOmfypWjyeAFUjk5/wA+9NJ2NwfunqaVVDHcSODkLxjpUxRt2NnzjPfr170BUkYlhjOR1z0/rTwuCAAARgAd6iZCWwCAnIwcc+lV3J3ncAVIOM+v5emapSkoBtyMg8c/57VWubpWONwIJx8o5zz6VSyxVlyTxjGO545pygZBKkHIAYDAo3sT3xjJwPb6f5xTSM9ck8g9wP8APvR5nysu4/hxk8UHg7ck45z3H+cU7cxxnK5HAII9v8fwoL7W3ENlcj1z79etDIT1OTjgkc8YoQkqMOM9eOCAf5VABgYHUHn3pzbhtLlRgcc/5/yaa5OwAHIGDyOB6/57UmWChiNrtzjJ6+tDFiu0YZlxkDvz1/8ArUN8hxtAOR3xmnyoRkjCjleuMf55+tR+WJCSgCjk9cdu9RyFUIAyvX6n6/pSOyIfTnJBOc/5/pTXzGoLA5yCBjt9KHfKseNxHTpgdf6VoadKGYI4BXBHHT9f88V0cMjKwVcj5eBn8vzzWnbyFsZYYHqcc/Tt1/zitdGBRcBsnOM9/wD61TxyFm2q2D3z9f5VcjZpAMMAOdoA6cVdjkU7AOF6rnjpViFwCM4JJP15P+fyq3DMsrHIGDnoePxq1HcqQoPOzkkj1/pUqyGMdThufu4GaaZQApX5T1xg85x/n8famtJnnOP5e9RE7kYjkkHg8cc96gkY8Ng5PGep+lUpxkkZUsvVhzj3FUp0VwCwB7gY69v61WwGZ0DAAf7P61n3sXlkEHBxwD3qoc7XHTK85PX/ADxVC4jVVIULuwMkjABzz+lZM9oudwVg+T04z09fpVFlCPgZweox19KdtCqwAIJzgjnHP6VBIQmeTt9hyaHKkF/l+XnOMY7Z/WmBfvAA8/nmm5AVmOctyP8AP+etKy/LkggA8Go2AYZyQBjGBj/PNSH5hkFDgZ45I/OmHeVG1s8dx97vz/KnYBLYwDjp159/8/lTVba5YnBAHzH+tADMM/Nt65xwe1KWIIBOQvK98/T/AAFN28jcWwP88/5/plGZMY5XPQZ/oPoaYwG05yAvTIB7fT61wW1WJGVxnHFNYEkjja3Jz3/GgDkknhf0FNx8uQdzEZUnrT2yozg9eoI9f/rUKgPzfMSwzg4GDTUIYdCdpOTnp2oJIODk5659Ov8Ah+dIxCqOMY9Rxn8KeQBk5CjOCccdvTHrSEl1IznGTzTTgHOcD7ue9PWPJQngnOTu49KPvbicgnjkHNNVSzDa20Hr75pwb5twJUAHjv14/rSKBtJzkDkjOM8f/WprMFcHbnOcc/59KUAcHv2OOnFOUgt1GwKSCO/+c0hIMYOflJxnsacq4UAHBznIxjvVhV8xsDgZJx7fSrMWSAh+V164HrVyIblJJxn+InnmrsfzhRnODjjqKtKQFIyDkA7hjB9qtI42iME9fTr+nvVgOCFZcEE8EN1x/wDWqwpZwfUDGN3+fSrMbDZsBJzlcZ6n3/GpUTgFT8o457f55pxPyEIoIY+nTNOGRtJwRjGAMY/yKVJCBtLDjjn0pVcB2Xcy5HGDwP8ACk38jgDjGQMcH1o3AbR/sjBx2/yahkdhLydq4zg+lVpckNu27DlTngdarkhwp5bPfOePx/CqzouHJYluuAOR6c1C+CvbHfIH8qlUF0IH3+uKuQEqNqjOAe3rxVoAouQTg9uuKtxkFMAAAcAgcmn7NwQ5B/HPvxTznyw2MNngf57f/Xo/1mNijIyMcdPx+tOiQBgSSpPQg/zoTHVuCOcZxinYIJJYkscg4zkU9lIXJOCepPAzTFbg43KDwCT2/CmyzLjqTtA+91qnI5xyPXk49f1qhdHaCCeW+U4/zzVBvmJwATjHzL19qdIAy4bD55xjPPrSK5ciNfmLnGeuT+HakJL5I5LHk+hz/nr6UrSKzrtAOeAecY96btBHLEfpzxTmUgAHOSOR36mmlwUGFXqQQT070jYHzMVx6+/+RQ3yEF/m3DAwM8Ugzn5VYDHXpn/P+NNk+YEMQSPcdfY0gIGTjGCdoxjn6f8A1qTYHG1iMYwARwKGi3kEEkngYP8AKmGYRnbFy3YJye1WY9K1a9wsFpJsOQPl7f5/nXW6f8JtX1C3ErllznA9sfof84qPVPhVrOkRM+x3OP7uf8965GeK5s3aKWN1Zc7vlJ/z0qFSJuTtBHJJH4YqJTuba2QnPfH5elNYAYQ5+U4OPoPSrVpKwkXA6/ewevv/AFroLWRwwz6Zxngjmte3PmEfKdgHPXp/WtcSFRu28nqBjB9xz04q1FI+w7iF59efb6VaWVsbeSRnnGSRVlJeQwyfU44Hp/n2qzBINoGQAOo64/GrodlGFYgseo5/Sp0bB/eEHk9uRzUvmLjDdzxn+n50hPC5+YY+XJzigMF4znJznbgHNNMjFinO0k5Yev8A+uoZiRvwBn1/QmoXjPmMcjGO+AR/gaheJiN3UbuR6/8A66bLFn5mBHUZ6/qapTR5jeQoOM846j8KoOgzGM85+XDde34f/WrPuos+YzBQMYYZ7/1H/wBas14WyREnTJAC5/D8/wDPNZ09tuLBUHUjGMZPr1qsw8wBQBtA6kZ3D/JqvIBgYGc9wOD9BTCQPvFhjt6ev9aHG5Dktk9OPxNQhQiltrKd3fj+XfP8valO0DoAW9BjuM0jZJ4AD9Sc8H/P9aAODg89eSSSM0jt1zgBccYpY14Kkk54wO/sTS7uoAAPXjoT64qMMHfIClhkg+h7/T/PpT1JVtuOpGW9KazgcnBP8Kg9DxzTchsknvgEjv7VGQXOd2M4znv+X4VwoKuRgDaTuyBj/PNMABJyAO2M/wCfSlJCAsrEHAG09x9R+H+eKbvLjkqMdenJ6Y+tKVAQ88H26D6UhUNwQ23pgj8s/rSu+xSSC6qM479KdkycZ3PjpimjBAPU9sd6VQfkxsx/LNNOQFJIyORkYNKRxhMqQPrk01kBHyhvmI4BzmnbQSgxwO55578Um3bvAIwB8pHHT39aVjzknA+uT1/nQAfTkn+HP4/h1pSXBBODnJJOPr0prDy8ruOOnv8Aj+QoDqQB6YGOpxR1LBgAOmPxqWNcOdwyp55/x7VYhwzfMvH9/AqyuRyAdxO0nOMA981cRFVhl15w20jvj/65q1DGuVU4BP5fWrULEupbKhOu3vz/AJ/OrkRBO0v8uScgd6mRhtHBQjBwO+PpUwwDv3cew/pVqKVVO3ODuySeMn3qZnJYFT90kE47HjH6/pTiQ6AZIb1HXHvTsYOSBtGencetKuFG0jnsp7Dikzk7V+bjtx9eKaykDbu2gHoT79+KJJPMdFySNvTg1A7bnw2crxn/ADzUD8AHcOvX/wCv+PSq745GAwGMnGD/AJ6VBITnljgD8qhxtBUYXHZRz+tWAOcjDY4+tXIIzwc447dOOf8AP4VYVHJwWHByABV2OPOV2nJ4HJ5/w69KftVlLMApx19ucf59qkJbYcDORgjt0pAvzrwpYjn1NAAc7WGAM8g8fWn4yQc/xdDkGl+/tY5JXgdMgjPNORiUGOg6jGablxjfnjjJ/hqpdMgG4Dk9eev1zVSV8Rh1OAeT7fX/AOtWVIxbcz7eDjn09aQFSDlhwPwH6VGXXdjAHcg9aFlj2khT15yfakwzgg7c4/XvThgPggE47cH8qZuG4EBig9D0pwJ2543DjOM0AfvFJRTjGCfpRxuJ3ZU9wecf57U5gpH3xjPbIxTGkLDGfujv3/xppKg8EZBOM/Xt+RpNh2gkcHPJOD9Mj/GiMjhTnAPQdhSQ209/ex2NijyPLgEqOAPyr6H+HXwFjjijutaDSKwAOF5PfPHp7V7Evg3SrGMQ29iuwcAbM49+ea0rbSIgFEcSDnGMcDI64/z3/B99osbxsrxhl/iz159/89a8n8d/DCyv/NnhgBZhggKev+f5V85eJfBN/wCHp3ZlLQjkpjnH8s1zYkaYgNuXAAOf8T+VKXUSOuB2JAH6+lPgYozMGJAxx1FdBbLkD5VLFfun/PrzWnCZA3DEckk4yTWtbfKiq5VmzuOBjNXY1VUHmZ2juc9hznPpxVpcJj5s5b7q5wauwp5mG+4gGQOmPrTlfc5Cnlie/wBf8/8A66uxFwyEMBx6nirbMq5zlsc9/rUgljEYbzABnHXg8jINKb2IODkELgBh93n60CdHwyKoJ5Knr0PWm+eDLklQx7jj070s+DF8pU9jtA6U4oqRsNpYdfl/PFReSUb5iDu+7njB5oeHCA9B3HoP85/Oqs5VU2qpwCAxI/rVGayMX7wdFzyO/wDnFUbgeYCSGO3J+Y8D/PFY1wvlcxFcjsR2/lWY8UckgUyoGzzkg8ciqksIbJDKSM9+VzVExkEjcO4PPQ+n0pkigRLtwS2O3X1Gabt45+8DwcdAPT8aQFvmCquDg8nPvTCMADeRggFsdPTtQy5QFckDGCOo/P8Az70hO1gQVJJwMgcigsyqAcccnHIz9KVVCsY+rHnJHAqNtpYHBwfwyBwOvNPHyyDaxwMEj3z0pCcAs5OSMn/DikxxkE7hyB6AfXNMYDcApVBnnaen+c0kmNvTk8ZIBya4BxtwBxuAxznI9KCCGI7ZOD6en+P40J8oYHduHcrjPH1pNx2qSSV/p/k0Y3fKTjjGc4/z/wDqoUggBR9M9CPb/PShflQNjGTkkY6n/wDXSDYMHaA+cEZyRz6/5FKPlBO/G0dfpRwFCoThvlxQDtfIbL555J4/yKGJPfIIwe2Mf/X/AM+inar4dhtx0Y44puOoBbOeDnPpk09gy8BuvPTr/nNRjJbcrkc+uOaVQAx3JuIH40oJPTAIHfIx04/OkwF5JYFAOB/njmnc7duBx8wyOM/5FBUljtDAA84PT35/GpI8NjcxyuCMd+OlWYwEO7DMvoB+efwqeJmVeCCoHUnvjgmrsWPLCk84J4647VZgJXHUAkg+/ParcP8Aq8YPlsR2z1qxGV3rzzj069P5c1JuEbAcepGOo9qsbsA4bJ4AJ69+O9SxnD4yAe+RjirJm4wq5yf504MVDKSDxxnv2qUTMqncMEj1/T/PpTlfCAcDHGOQMVGxAGDyTgD6U5sNkBeDzz3qGTDJvVugwoPGD9ag3MQGGT/EfWoXKspBP3c+vT8uagkYlvl24xwQQDj/AD/SomJz6kkHJ/z9aXG98EkE9TnFTWygE/MrBM5Yn8v6VeijbICocgYBzgcVcBLHqWJ55b6f4VOd20Doe4BGf8//AFqmfBDDjeW45HHPXn/PFMUGTqBtByec8+n6fpSruQqygt1OCP8AI9/woZwke0Dpxg8Zp8X3dxAAB4zzn2/z9KFbjrnnuBj8vanFtkjEk7emW6A4x+lQySAHy1x06Y9RVRuGPyrt+nTnPFZ10/zAZKkfeA4qlkLGcHI9P6fT/wCvSA5LA429+/r/AIilMYyc4y2foTjvSMeMgEr6Z68+n0NNGzaQynk9ev5UjGQtwMqO2cjr/OmsxU7vlPXjHUU/CqFIyB9OcdPzpofCfeLHB5ORxn0pFYBCORtGdoOQf8/1pSozuDcDg/1Ip3mFSdp5x2IOPYUzDupIAwBnr05//VSKQ4XYoBPZf8/5zTGaadoYIFaSWbjK885HH8q+qfgd8JYtGs49R1SDfeS8ru6+o4Pp6V9A29q6xD5GVc/KAOnFVr2dYlaNgNqH2zj/ACP0rJjePzAXGMHPpWlBMqBS3J6ZyBTb2wMkfmRIx3Hpnrnn09q8x8YeCYtQilMke9jnIJznPUfjXzV45+H8tlI00MRCqThV47+351520z/KkygyA4JIwOO9WbVvLJLKSAcZH/6q3oWBijYBQ5w3HNasGWUknkjIGecVp2pO/Jzgn8vw/KrsaGFwOhA5OMfjVpB82TkEd+Dx6VaWNAQzkDI5YVaj5AKEbPqTiopLyGI+WDmdQffn6/5/rWvo+geIdZUC1tW2N3HAHfP+f6V3ujfBi9n2PeOyPk7hjjPBx9f8+tdgvwZsYoY95BIPOBn0HX8DSj4R2CKQshAPBxg/mevrWZrHwpEVvutGIY/dGP5j/P8Ah5ze+HL7Q5T8jvGpxnB/+v8A5NUoZRMuCh3LyBkevH6/yqUxbdpIyR2yOR/kgfjT1JZT5vCNnGM8+h/z61TnKAEDrzwfasuWeYOQkTnjnGCc/wCHWmP4f1fUTuih+X3JyeORVofDHWbyIllY56kH2/8A1fSq9z8GL4qGlMgY/Mec5Gf/AK1ZF38Mr/TV3ndIBwPmBNcfe6BeWbNvU9Tk4z39azBgOY5EZT0II4x7VH9wd8E45FB2kfK3HbbwDxQCwfdtVgeQCcf5/wDrU0uSyhj24B6fSmR/Kp5JIzg/h6fjSyK5YfwBu/pTQuwgDBJGSMcn/OetBVkY4+Xngegx0NK5AwQAgX+90Of/ANVAVUJO3BzzTWcuoHHXGDwOnTPTtilZi3Ofu9zSD5ic/KR2Hb/PFefEvxnqmflHp3FBGRyxyeMj3znrSKpml5OXznBAz09Ka2SOB8jd+nFLkPlRkA5OccjmlU8nPOAcE+3vSBlUk9z0Gc8c96acYVhnOOT6D/PvUpXhSR1J5xnP+FM3hlAIypOCehHH/wBajsQxywzx7U7JLfLzuYYHp+NMVAgIIGDzgqeP8/5FAyGwpOSc8Hp7e3alOFLYJJ6gClLfP8+7bn5gM/Q0m1Tz8ucbWXn/AD39aUEAMOg9AcDJ/D1poPI2nKjsQPXApxHJJ5yMDpx/9ekxtYZZWIwcA5qRQOuByxBwOKnRXVvmKgqRwf8AD0q5DjzN2Cf9o8/1qzGQQGPJPrjj1z+GasoVAwGJfHoPr1q7C6mMA/MORkjH4/8A66fF8owwBAAy2O35e9WWO1sjBIwcnoRzUqBgx28nJOBx2/lT43JbduyGJ5Hb6VOkoIBAJ29xzx/n+RqZXfep3Hj5QCOw5/CnJMNjD+70BHT/AAp28oecErznH8vUUzdtBfcpC5HTrn/Ip/mKoABP4dPxyfeoWLnJy/T7wPOahkwOVwAW7nkf49qidiNwTkLwARnPPrUK5X5CTv4wPUf41EzF1GcKCc4FEaktuPO7JPPSrcOMAhuh4IHfNXodpHXIbvnFTxMfNClc9fw/zj+VWlGGLHqMgY7epzipQoIIJB7ZB5oZSr8dT0AORjFAyybSMnPOT/nvTFLFuRwDkn/PWpBjAVQNzDOAO9IuIwCTnB56etKSr7ZlbBPJ29cY44qGUsBjcu5cDeAMYxzVKWQ5yyHB56ZANULxklwMLkE/XH+P+FV1by2JBACnOM/rTX+Zdynk4wPUY7fhS52qvJBBH3c5H0NRrhs4YgY6n0+tB+XCsCVHPXtn/wCvTSnyhwMYGASevtSAgNweRyAD0qNhwOFGOMn6/wCfyqQEYHUtjJABxj8fwoZuMqoPOD6fQ/gKQyhgAR/s55PNEQwgEiKR9OOev407zE2NwAxPBPH51BcSrFFtUtk8bge/QjNe/wDwJ+GEEzJrGoIJuMoGHQ5z0r6q06CBGCyIURM7OMVbu9WiiDQRlWDd9vTNUEtDcybyMg98cn8RTo9EWSQ72HoCecd6dJpTQgFSemeB1pskckXRTtPfjk1VnslnQyNj0x146VwHivwnFfREOinJIAxnnJ7f56185eOfh48DSzWsRBPP3a8xigubCRluUKiPkhh055rVtZHwCpO3jvya17dyeCuGzjgc59R+X+eK17dDw2cg8jr04/z+NXo+SzZwvpjirCIkrrkgNj5h7fQVYJitBunche3Ocfl2rQ0LRNX8V3qW9jAUhZvv4OB25r33wT8DtP02COa8bzpNoJyg6+1ep2Gh2enw7ba3SMLnnYMDp+VXVT90MkK/X02/5xVG6mUqFXYxXqQP8/nVIDBYsMKT+f4/561ct5DLw+CuSAf8/wCeaztT8M22qo+9UZ8E4wOT/nNeM+LvAM+mSPLGvyNkDK4xgn2/zmuFZ/JkRWZgwwuACfXHP41Yt9MvdRmAgj3pn5s8/jXWaZ8NZ7plklLI3XpnI9f8/wBK7PS/htbW2wNEHcdQe3P0rsrfwpZ2qqFhVCMcbeQOKutosSAFVGAcH5QMj+vX/OKWXSVKMJI+Rncdo+tYGo+GbeaKWPywvqABgf5/xrzTxL4CgaKUrAGBOePXPX9K8G8T+DGs3uH2kMp4wOBj0/z3rz1llify5InJBPO3pj/9VCOjIAGYY44yCf8A69IwYSMA/wAqnBB52/5z096TGGyMHI56/wCetNO0njIB5/Wk4LLk8n26UEZ3AHPr1HP9f/r0hUyRjcytknqufWnqGC4YZxkAjqx9/SowrD5dufQgduO/40MfK28HnqSen9Ov86XcGc+wB54qOMmNurbyMY6HH/6q4LbtUDIcnnk/54pvHy4yFyOcd/8AP86SQ7wSpwewP9fpTgwjUhmKjv29e/brSktjduYZ7Y6cf/Xpq9hn5hztwM/Sl/gUjO0HAI5wfrTSSflOdqnuMcfSl5y2AGC5GBj6/wCNC/Ju244+Y47n3FIxyoLYXJPpnP8AjxShQRtIYE9c9qbuV+Rj8+v/ANanbSAN4yDzkDGf8/0oG4fKT6dDSlQu5g+VHBBJ/GmsMA5AfBzkeuP/AK1PONwyfmJA5pjAqGG3PP3QOcEdf50qJwBxjGSzfSjJXb/eHf8ApSow35OBu6Ed+f8AJq1EGdgEYdOBgZ7flzVqEDcoAw7EHAPqP/11YJADHltuTnJwO1WSQu7k4U8gDHH/AOs/rU8Euep64yAcYxjn9KtBirA5JwOxxUySApyTkds/rUqNIzg5J+tSMxcrxwFPGPb3pyFRjd9/qRn1/SpogfL544ztHQ9utPAERAUAEjOOg/z0pysVUnoB69wPT/Pel3BlxwMHJXgDr0qIHay92zgccenFIzFwoGQ4ySOnbk/rVd9u/nOQOmO/09KjGSnzAkFTyO/1/wA/lTTk9Ock5yOAeOaRI95ZCxAJ79KWNVcDqV/L8at25JZSuTgYyeef8aupnGCDyMHjpVhRtkwoJGO/YdKtJhWzhQFGc9cH8f8APWpNyoQ43Z9cHI+uPxpADtAAwRyGzmnctk5OCM4zx+GaHXBxuIXtx1FIdzfMSSxx7ZprOoxszj35wKaGMAcYIyOMiq8su8Bd2G4Uk8A1mXTSYO08d/8AP5VQGAdx3nB6Mfw/z/nC5QpgY/3fb/OKDIXUKR2JwBn/ACf8KMhmI3Df0yOf8/8A6qYPlG07s+n4+/07elG5VXaEZuBgj60nDKFDHnjrj+tBXqDwQcHn29PWgkBWw2ScYx360Z9wTjJLEDPemANIQI8ZY53Dj9PyrQstEuL9isSspB5O2ujX4bahPEhAO8YyAMfXinN8OrtDsY5XoQO1Vz4Emm1C1WfIiVstwcY/p1xX178PbNLXQre0iVQ0YAJHHT/9delCzZ0C7goAzx3/AC71mNZIsxHBXOCM8N9K17YJBgLwR3H9KuIBtDLhnJzhh3Pb+VPCJOoUAAA5Hf3PNMlt4iCM4A6nOP8A9fFULjT2KkLwMfKcdqx7mw35Tpvx05/WuW1Xw3bT8SRqSTycZwa8Z8c/DSCXzZI4PlPLFV6f4f4V4vf6bNosrIIsxKT93jNWLULMh2Y3pzjAGM89wa2Fby4l3Btu05xz/wDr/WtBE2Lzw8g5I/zxxSXt0tmBCv766cA4jOck89Pzr0P4f/CDV/F7x3eoho7EHO1hgkdfxr6a8KeD9O8N2YgsIYyM8nHXFdLFCkAHDBzjgnio3VvnQLkEZ5zjNVLyWOFBtJ3nIJB49Px4rJWRzlSDjODnp/n29qQIN24YC57D/PepopCzBmyMdiQM/h+XeteNgMBgUBByAOP89ai1HTYdRtnSRA2B1UYwPr+deM6p8PYHv5JCvAYkY/DP9a63w/4Sg09FCKm4dAw4/rXVxadHAyhkUAjkDv8A5xV5YkhPCgOCSDjv/nNO2hpBkEsB1xwV/wAigyhFwzDPQ46VA7gvmSQY46dAMdTVGa8RmZVLhTn1/lWJqib43AAKjOePvc8/TvXnes+Gre/djKhw3J7YridZ+GdrM0vlwjjJLAdsduK8Z8U+EJdMLvAhBU88fqOK5KEGRSrkhgScjrShVUsA3zDrnA4x1qNmZUI5OMde1JnCBVJHqc8HjinMWwMEnDbvQHtz/kUisOqtx655oAUk5K8ZHXH5VGcAkDICnkjmnN3Y8Menr+tNO1E2oh5GT+tPyMZCkdufU9v1rzxck4ZCWJ9Puj/P86QqVYArvB4Hc/jSkbcfKSODknOPemldjkBhzycc8Hjn0pTkL0XBwewOfSkIVeDg7uoA6CkVdhXHBxnGcg04Es235Vz3NNIBU7Rgnrn+I+tKBtTgHcDkcf596UFfmLADsD2oYnd0AwNuT8v+TmkGVIG4kkcDt/nqKCiFtpYEjAzjj680pCrkFc8898cj/CggIgAGDjHI6+/Tj/69IAqklwY9vGDnuelGM7CAxJ7YzilJDYJPGPpTgHkUr5nI5IGOR6U0N/fHJIIzjnJ4/nSrnHPY9Mgjp+Xep7dmXccsACMEHvgD8elWVY7tyncc9Ov4+9W0cDK/xZ6k/X9atDkIAMsPu9+etSKGHyrxwc9+tPVs8MQT0x0xVkSuqOzcYznGf89P61LG4f5iSMnB9h2//XUygADJxk5+UHj6/nTm+blslDnPGc5BzU+8bwuRtHYelSCUlVIbk9ScYJ+v6U15N2MMCMY4/WkaVto2ocDsBg+vpUZlJB3ZVhwc9/wpHk4J3kn1PH+eB+lRliCFBBLHgY7evtTDKrNhdwUkgk8c9OveoGkZXwMEA+v5896flXkyVPHr/n1qYybCQSeeM57CrkBVwwOcLjrjv/n9atwqw7cdC3bvViJ8vkjOODx/jVkAqykhsdOehqUEMMgZHucc+3tRtO4jJPHUUDfuOz5T3IP3vy/CgguBtJwRjB6g0RYRSVBzkcdz6VEp+c4yMnOOtRyShjtyDg9xj/P/AOuq9wdpCliOO44rGnZmlO08Nkd8D/OaroQqbSxww7c8U9VyOoO5sAA5x7/zpxbIAHLE9DTeNm9iFHHPGevegbeMA85+8cf5NIWIfPygAE4A7Z/L/wDVSfOVBHX0JOM46fypAvG8HHzemD7fqaayIxbJC+rE/wD1qWYoseVOCDycdfTP4V1HhXQX1Bw7qAGIKHHX3/zivaNG8M28McbIArNjGT79f5flXVQaSUcllIx0B7H2ph0KJzISoUNkjHQ/hUcuiwxFWbIdQDwB0r1v4faMwhSY8jPy5JOPc13k0eFwpO08Ac/5/GuXldkkIAY/3cY7D/PFSQ3wXaoHK8++etaEM7ORnB7knGR/nNXixIwhxjjcM8nPYVNHIuzZIcYBPzDjOKkcIEJ657E8H8fxqpLZIVD42n1z27cVi31qIUJ2n0yev/165XVNOjuleKQkDH3T25/lXlfirwNG6FvLU8HPQE+teSar4fOnSs0aYbHIHT/P+NU7UebB5h+YjI59KstJLdFLOxBkupDtBUcjP0H+c19B/Cj4IRaRbw6nq4L3chD+U3QZxXv1rYRQqscCCGMnIRcAZ4H+TVmWURqFUHJ4BJ68UrMGO7bjjoB1qs5ILHI24yB6fWsvUCDKQhyGGM4FQbdqcDDL9Oe/WkXaACAAv8R4BH/66QDLfKMjtu45rStcSfeI3HI5549K0ocoHTB+YYye/wDkVTu7RDJuwD7AcD3FVkfccDG4ZJx37H/P1pWu2IK8YPQ4PNMR2WbG5tnHPf34z9PyqR7hBvEb846g8/5warTXKx7iMnkY578/l0rJuNWIwoxzgFjwenp+NZ8l0QcE/PxkDoenWo0maVOeQRk5PQU+K3DnOw7gOSp5A6fzpt1pii3LbR8xOMcHvXlXjXw4pWRliUhuTjkZ4NfNfirRjpF+XVWKOTk4xwOaw8eXuAGTnlj05pCvKkqMHAxx9P8APWm9SSNobr8w9P8AJpXfdtRi7DuW6nFITvy7Nncxxz7d6QqQw+VjyDg4Bz1/z9KXI3jah4zwRx07/wCFJvA3AjaR164I/wAOKJI0xkjHHf2601sHkADJzn8/6VwJOQ75yVGAe59P5UyQ4YN945IJ60mQ0kgwQMkZI+v69KUhsMpGCOwHTNIOuACQ34UBSjYVWyCe+acSHIYNkkcH1NIF28bRzwcHv6ZpdpVtuW5AxgZpJBlyuW2jpk8Yx25oBYk7icHByPWkOFOTjPcr0Bz7f55p753FmJB6fSmhSSMkAcfj9QPxoCjrkk+o7n6HnPSkYDhsnjrx1pSjP8zrg54wf/r+/wClIxLjLjGcckY5/H2xRtcMh6449iKRvlKN8rbjxt5H5U75NzYwB16cGhWVWYncFPTAz0//AFVJuG76nrjk461ZUligbdkcgYGT+P51ZSQBsk8g9CO3sKuxv+8cqPfpnP8AjUyldg5O7BBA/wA8UkTbjjPykdQePerO5XJzuKqcYz706J1QnI4PPByTUqSliWDkjtj19Kmd12YHLHrnsM//AK/zqRGzztJGMEU8SbpRxlc888YpfOO1xkEEdfT3/Om7ww+VmT6euf8AP5UI+5h1+f1H8qZIcMSrnI6Z4xTASuMkcHjjj/Peo2fZIsZAGD0BwD/iKjZ9zEr8x9d/Gef8/jT0IBGQD0/z/OrMIDAFx0HAPb0/GrURLgYHGOe2AO9X4nyE3Hdk5DD39vzqzCrCQ9QQeOOTVhUOdvAUjjjGOv8A+qhShOHYqW4HOM+nH4fpSq3G1jkg8D8PWh3bYFwDtPUDkmo1HAdk25wRjj6/SguGDLvJC54bt61FLyAF+UjnOeOlQuOvI9Rjt7+uKqSy4G5s/KMdOCfpWVPL0ZeSxPBzSAbQCDnHb0/xpQys2F+9zjODgf09KcqtjAAOeVBPWjbHJgMDhTn8f896assStgFQTggk/wD16V5lfIHfr8uePWolkRjlW+YKeCBSrLER95gBx3OTjqfXtSbo+Dv4bsf8mnhYPMCZJyRlTyT/AI969p8FabugTgYIOc4Of8ivVtHtNjIRGvTOcDNbTTBmUGEng8dMf5/rRJtdkGSCRg45OPT9BSizS9vYoyB8+Bj+99f8/wBa9n0S2/s7SlgAVSVGCOMH/Iout8MTtlW4zgkVzFxF9odmCcK3GOtWYLFljB3MWAzgcccZz+VW4pCr5UcYwMjr+lX4WVWO0/LnjA6+g/PNOZ/Lc4UM4HYe3/16sxyDALAEnkgnpxnNTREHGSMMuevamXMEVypKjPuo/wA/5Fc9qGjvIfkxu4wM4475/GuU1WxVUZGUM2eOhxXlfjTw3G0RmhXJbkbFGCK8Z1VG0iQFFDTyEjaeSP09a+hfgH8JUtLceINVi3zTgPGGH+fWvouKIfKxVV2gjaO+DxT3CoAU+U5Azn/P+TTDKmCSMgjI6ZxgjP6U0KCyyZ2jAxn9e9VZ3cEfLhehyfr/AJ/CqUqHLHdkE465/wD1ClRMoCcqACMnoR+f1qs3Ej/N8uc8D/PFJtAVC/ADfxdvU+tWbdSHY5/dg8g9Qf8A9daUM6nAY8tjH4gf41a+zM8BC4ySBwCQO/51iXTPAd6tlxxt6fjVdJlfcX+9ngE8Dr0ppuMoqYOQCCMfl09sVVubhISzHkjA47daxri7eWQoWDZGQM4PXrUMiFgrg5ccDAz6df0qRYDMAWyvQjPOM8dKnjh/dqpyecj5gTwRirNsNpAJLDqRjrzVoAHKHhcenB46Vzeuaek1rJuVd7DoT17/AJ184fEbwx9shuf3ZXy8sBt6D+leJDKP5bspcHnt+OPx/Sja2whicnoKQ5aJiHHB5XA568HH1okXksMLu4yR056+3Sh5FUZyB6U1h0XoAefWl3MVUk4znj3H8utNYqGIBCkDnoB9M/59qc20NluBt9KZgHI6MOoH4/5/AV5/gnPBBBwfoaUOVOR04GcdvXP+e1I4Ds/GFOPYY579qNwVyQOFz1Hpxjv6Um4lsAjH9004Rgjd15xz+HHFJkE8uNw5wVOen+FATldoIBPGevHpTt3OMEY5OTk5zUascFRgqOPl9M0rBgNwVgwHQnryf8acoycjDDPJHINNCMcHJyRnOc55pW4B3KQvcE5/OkVdyqo3YHGR2FOH3gd25gMdfrzSMpBzwMjjjPajd8oDYAHIz/n3pSNpbcADnGM85HFINsaMCTxjkr3pFJXK8AtyGP8AnijdjBAIYfkMf4U/o2dufpxVqORs5JJxgd+PQip0bIXaCrjGR6fT8TVpSuVKg84AJ/i7f41OhMiDcAD1IzmpgQADtDN09MUFgVGwgsMgnoT61JEysRuYnawBwRz/AIU6ByOEORzz656/59/apAGUNkknkrkY74pyMSoA3ccZzgVMsrMxOdrZ+6f859aCTklXyjYyM8H/ABppk5JwAuPqD+H+etI0jpFjlQvOAevNG4sCc/MvAyOf8+tRlzu5xjtxyKTPyk5zhs9OgoVhsyGGT0OeF5qZAsjLsJyD68mpYxHsJ+8R3I65PpWijCPAUBSD09KuQKXK9eehGcfnjp9Ksqc7gpwcZBHt3qXcPmIGPQ5/TFB2nAcL0yPfn/8AVUe4+Wcc89z/AJ9Kdv342qcqO/Q9ajZndsE4VcZx1oD5jA37eed2e3XJ+p/pUT8lsknJz6CoZXfYDncNwOQOSf8AOKzr6eNF2YOG/DjHcVRV13Dd06hen6VICqr1AOM5zwac0gg3IF3sSPlX7x/x6f41saJ4P1nxDMvkQsqtxkg4A9f1ruNO+AmtXLq1xKvl4zhRjt/Suntf2flR0Mqkq/VCfxrprH4C6MAWmiG4YJxzng496kvfgBpDndDGF3HjAP8An/8AXXP3P7OkcspWFsYGBGSDn/P4VkXf7OV7vzHNhcdye/f61iXH7P8ArKzARnKp0x3IJ6/lmu28LeENW0CMJPllA5K59fT+td7YSNC6h8KAMt36/wBOtaImBYDHzY6j2OKlBBBOBlfQEc1q+FIPtmqCVlyEOfm6jp+Hp+deu7EUI2zAA578/wBKytUYMm7JOepB759Kx1DO3yLwW4HXH+f61f8AK2Agt79OOvampyvyr35J9KuxR4G0ZwOcgd/8atSgbTltpJ+pJpIlJJyMFhwMk/1/pUgcEsMdRyDkk/41ISFi9CT680jOJo2jCks2FGORisW+0yKaFmK4+XPUfQ1514j0l4rS4mZt+3LKCe/XAx+deUeAvAUvjHxil/cwY0+FyTEeQSP8K+vrHT4La3htrdFSCFQEA9PSrrEM77VHYtgjH+fxqN28ssBnoNwOPp/n8KpO7YJJKgDAwOBkUsj7VCkYB7HH+FU3kR3CjJwDjP8An1qGXiQKynjrxx05H+e1LMwZS20AN3Bxn8qqzk+ZuwBz36HPuPrTioKoCp4Gc55z1yalWRVHIOPX0HNW1ISRW+XOfoQc4rThkBQqTkdhj/PtVXUId6OxGA2eWOea5ht6kqfuLnPp1+vSopHManrwSPmOM/4Vnyym4mKAjIxkk9vrSLbI4GMduPX1/GpQ0IUbUwQf4ec+gqcI8m6Rc5I6nPXFJGSGYOnB44PH+TVpYwejY56ZwfoPyp0blWI5wMZHqP8A9VMvIFlt3+XjGScGvJPGmkjEisN0ZzgDivlXxhpq2GuHagEbDke+P8/lWQ4UOBxs6lTimuWVX64I698Zp24gnLnC+nUd6YSSQSCDnrjr2ximlSXLZzlc7R/PFCfu1LKOSOf64/WgkgZyCRx93oOnX/6wpAQPlySeBk9P88daR0JK7TkLk885HWvP+WxhcgdAR+ApVORj+LIBz1/OkVjGxTjgemATS5BIXJ3McBuuOaRckYKguMcZ/SlfL5bIIOcYHv3o6jlhgdvamgEncxAz6d/wpw/vAk4OfbiiT95gAHuCR8vPfHSj7zNhvl5z70MOAcbWwe/b/IpCG3lR8p9hwfzpFYr32s2Oe/1/lQzAAg89sH0z/hSs2w4Y4G3qDjHFOIUHJ4HVsdKao6MCCeuQRSxLk4C9j908mmLwnUE7cD1/LtSkE5ZhuXsAKcBgDkgkAZIGc0IcKSFI2jAUDmpFIRiGzjt378CrKyAuE/MBc9P/ANVW0bgbjuA9zxViJjtLMCr579fpUjSkEnaMdSW6/nmnKQzFuCWOcAcHsaHOwgoCEXgLk9qfJMMBuwHfj/GpWkO1NpBwCMkY65/z+tPWbYueqkZ3EZBpPM3jJbdnjnihWypHG8cfLyfw/Onh8EhnYsAM4Pp1pu/HBOSTgHGfSkzlB3bHJJ49qYrCRyMgDB5yMj35p5fnkkEDIJ9M9/0pFYeWpA+bgtjqtTxFRvBKg9Du5z/n/GrMGWUAEADoD2+v6VpRgAhWJwOFKjnP0q3Edkr7SDhRnAHHtj9KuK+wkjABJGMZ5odT8ykDPHX8KjkG1ANuDxjPb/PpQyKWyxIIPbIx0qNwMkcKSRyeDTTKS6nA9KjclSVwBjnuSfYUySZuQTnAABzVS4lJj2nnv3OT6VmyThpCeqg9AOvHfpQ7AgcMOBkhsDrV3TdOutZn8m2iYk/dYA8HHb/Pavdvh98FYVMVzqA3ccqwzk8H86900vwva2KrDawBQMKCF5+me9dDFpKQttUkAZ4A6mphZJ5gfknOSSPyq0tnHGo/dc8/Lj9KHiVVUBlJK4xgHgHr+tRfY4jt+cDIOSOBxTHsA8uVLBdvy+n6+9RfYtihAflPBKjB/LHrVa40GKRyNq7iASMjkdQP6Vh3Xh5RMQyBCM8DoQf/ANdY1/p4sBmI7gTtyB3qkZWjhMnGW6A++cV3/wAObJSryqoBJz8uCF/H/PevQ5FCDIYMygY9B/npWFqg3jHVSMEf57c1TtlR3XoehGOc85rRlXIyrDGMAgfWooYm37c4LDH489DVpBuKBSVH+10q0uTHnOR1AHv/AJ/lUToykKFUDGRjvx+tMSUg/O2VOOPU+lTM4PAzsxwO54qpf3dxaTReUuAcAKccj2/IUz7RLcxIjfIzn7ozjpWPr+ltc2pgICl8g5/z/Wr3gvwvDoEDxW0alj8xTjOa7Efu13qCOmRjngc0p8va8gC4GSecjIxnr9KqXBYSjA4znBPTtUD48ssc4cZwPpUJkHLbTzzg+/PWqjTc59Bzzkj/AANOjYF0xzuBA/pQ5LAKORz14zVNyVk4GY89AD0/ClOZQvJCjkD2/wA5p0MgzuYY47dR3/D/APXVoE7c9O3HTP1/EVetnyVYL1zwO/41c+9uzH0wcgkD/wCtXMapEI8sCSM5PUkVhzOzsFUqQCRtB7/nxUSAoqEfNKwx269P510el+HZpwxuV2xnsR/WtWHR7ONghXaVyV5Axjv/ACrB1a+js7ho1GfXByev/wBeq0Z8/awZcdj1HFWCi8qSQB6/lTkVUUMByBkkn26/yNTohMBUA9x6YPYfXrXDeK7JZYWIXJPQgZ5/D65r5c+KOigRtcKAQMluBXmEflkHAA5z9aG+QBmO3OOowelIRkBcFccgAnvTAVUgnaQccZ68c/zpQMspcnAUsRnjHfA/KnDAywZhgZOe34/5/rTWYMgxyxwT7H8PwppG7PGFBx1pylgMHCgADIPH/wCqvPs5YIQCwGR604HGcrzgngZwP/1j9ajznAAGAMDvj607LFh2Uevr9e1BjO9TsGT8oIUdBQVCR9Op565A/wA/ypEBYjls8Hk4P40q7jg5565J4JpFwGySeP4fX/P+NClt24fMM/eOOP8AOKAMMcnC9Rt7UfK3UfPnHXn1/wAaQ8oAByMEZ5IP/wCuhfkfaMAnnbnP6UpQ7tvI28+x/ClyNpB24GeCefpSeYJTls5J5OPlx/k/ypMZUMxG4HJyef8A9dIhGMck8YOOnHUUqkYUuz5U8E9RTlH3i2C3ZiePXjP40MPnZNgbcDwp5znrQOCFCktncPzo3FgMI5YHbjPXjHrUpkyRk4KjgdasLKyg8En0zVkEsg4wRycfrz/nrUwJbhgCvU49P84p3mkEvuPXPPY1Ikg2rgZPHX86TeZR8oIc8e3epBKXUYGACMqvp6+/OKRZQQNgGwngHjH9KcJh5i43ZPUk8k/5zT1b7xLNkcZ/CneYyMAOSeDkc45qPzDvPAAPRiAcnJ7/AEzUgYrjcdmPm+UUAODHhTz1J4waex8l1UOMkdcZFKJELkKWyODnpkVNGxLFVPK9Tt45zV2zKeXxgHjH+fwrQTCbBtUE8j07DIq6hOF3EFsYPGM8VKJF5yWx29qmYDeuCQoz9Tx+tRyh13KAQ5Hpkjjjj/P61C27cwDsc8bs8H8RUYYbgdwynfvTZGTjacE8Aj/69QlmQFvU8/T+tQzPtDZzxkcnof8A9dVLliYfk5Y8gHqKp8CMlwNx7etWdMspNWu0ggwdzADA9/8A64r6X+HHgqHToEMluRK3qDj9a9utrdUSIbNqqBtBGO39K2I5Il2gAq3Xrjn8fWh7snCiLLepFTgu2fLBOD1xxmnG1uW3HYMDjPTNKlhKy5Y7SBxyfx/lThp8oAYHvwPaomhlgY7k3IBgH6VD58iMBNHtTHDHJxnufzFMd1kYMkgIzhuef85pJo8qGKKcjggYJ/z/AI1mXGmpMpEg+U8dMYrj9a01orZmwWPqR+WK9N+Hdr9k0sFyC0ijgDBPHv8AhzXUXHAZjjk9B29ePxrn7xjlQCVwMklhgVViUpKoKgZKg5x2961FBIXLcYGCOv0ppUq+wuMkZ+n+f6VOFDHcj8J68DOOalhcSIoGM9M9+n+f0p77ouc8dQcdqqSMM5Cgg4PX6/40QsZJY1zkA5x/SsDxdcSSa3biK42p3A6H8K2rcgWwO7efu89u+OtJE5dAkgy44IIHFaFjcGzn+fd5ZGNwxgHv+NbRmDMdnIYYU8bvwqGT5AYxnGepPNVpXCrvXA9Wx+f9fyqu5YDg4I96zp5tmMDgEep69/0z+NGctgE4Hp6+lOBKncMDBzz/AI0bsZOACBn8O56VWn3PIqglQDgBTzmoirJgBeMADJqeNQiA9Tx2xzj0/wA96mDMu9TyT8qkdh/kVYjcllK/Kc8Zxn/CtFZPLXqBuGTnj/61YWrW3mBmwq4HJx9a56CCSWUxqgLdMqnHfB46V2OjaLHbgSTrmRiMAfzz1rZKlE2FtpyDg9R/k1l6rq0VhZSbdnnsvy9DgevNecIHurpnlkc7SGB7V0NlHuizGwkA9Cd2celW+4PQZxg4x+lNV/MOzI3Dt69/SpRtHfaCc49D6Via7amSB064HYEc/lXzx8RNPFxDPGygsFJAxyD7D6V86bSryoeNsnfqe2KeOWYAZI9s9f8AIpA2ABtwdmcZ7Z6HpQw3bEyw/hz6e1RthflAO45HPT2p2MfMCTtHJJHX/CgnJOM44GcU0qw4z1Jx3yf88fjTmX94Cv3gOCD34rz/AOQsQDhRjDYzn/63+FKB8wLoNp45HJGM/wBKCAshC8qT2J7dv1pI4wWKhQxbg4/z1pBxK21mOOxHH/6+TTyhkADNjd64/n2pmSh+YgjsODz1oyoBIwew5pVUKvPOCMgDA69RSYK4HB3dwOPz/ClhY9FwWHQE5z3pq4ypIxwcFe2P6cU77pKlflI3cdx6/oaQHkAMCRzkDqcfTpxTVZyCfvbuOnSlAAA3NjA3ZoRlIYMWbPXjJHNKNx3KpznjcRnP1pmNhUHOfcY9up96XCqSdxIznk/40pUFQ5HzKfmzgj1oHyg8fMOOec88HpUg8sId3U+nOfpSMAG8tsqueeM/pTlDCMf3sZAHBHfFOUtGhUn5W/u85qWGZR977oycevb+lWBKThVGRk5XuOvH+fXtT96u3D8ewOT/APX5p4fbyPvf7Xr1FIXYsSp4HtnH+fWk8x2Jceo9+OaenyoxBA7ncM0iShhwqgnnOcn8/wA/0qxEwTDFs4Pqc9KkBWMjJUbhyep/z2/CkTAJ3YAHUke/X/63vSkb8BsBAMEnP+f8/k59wGGGAR19P8ipdh5KqSCQQBx6cfrRuCAfLz12kdffjv0/Kp7ZvnOQQ3Xaf8/WtGEkEJliMkHPb/P61oRrjacAYOQNuMHvVuIBx8xO3Pbvn/PWpgoM+9RtJ4G3+L6/nT0kUE7yMjggen5e/wCZqGRskuowFwCTnt+NRy7gBk4OCcAn3qItjC4wpXoQcntUJIZt3AA4PQbePb/PtUMLYDsVwxIPp+HWoryVQo2gEDoA2cetUGw6H5gADuLE4z7Ve8PeHrnxVqKWlvGZIycdOMYr6f8AA3wdtdLtvNuEUXeMghuTxyeue1eo2VkLFUXaFKYAwMZGf8+lbC7ETc3BwQeOT/nn8qkgtZLuRmIfHXPrz/LFdJbaJGiqZMDCgqByDV828duQYx8p756/5/pTxdohAK5Y5Xr0x9eaQSCTLAAJ6n8O9M83YVTop6Y6+/T6ZpxnhMQ4BI/u4xn+tNnhguIdoUDjGR7D1/GsWbQRHjyhg4PyjIOM+v4VVnt5Yyd4JAPOOtVmmDBo2ABDYJxn8efr+lZmqwJMoKng++CM5x/n2rr/AA7AYtKh28bB0PP+fetO4kYoS5IKDHX8z/n0rn5yA27k55z255/rT4hvTPGzGeOKtxK24ruY7B2OOcd6eqDzAeoByTwMY44pFc42tt3gZ4HGf69KdGxRyVGX6lg2ccZH6f1qZwzxFdwDA8f4/wAqguNwRwACx+bAOMnFUfM+zFQT97ABHPJ/+tWfqGiTpB9vnbcVPBPXHYe/aptFl86LOSoXoOmK0xbEzeaTyCQc/wCfxq0yeZhT91ic4Pvx6VPb3TWrruIAAxt9e/8An6VeFytypKNl+4PzY/CoXyG2kjkYIzxj+lVb2RBFyVDDhRn/AD/n6VnvEpK5ODnH4fn9KXABwgyuAQB04+lOZfvMMFiBnAyT9adJsdWIJyemTVKVSUUMQcjPQnr/APWp65WMFslT7/lTo3DxgH5CpBwae23ep3HAwOnHbrT43K4CrgZ4x/WtGObMI+YYyPl6kcen+etQ3YEkSpkAt0wfvcf/AK6k0jRVtHWeUZOc9OP58VsNKu4lipIHHrn2FZ91cm3Xe5wVHAUZ/wA9q4HVr06ndFB9wE4GMjHHSo442OCBzjkelb9lD5cTEcE5bI7n6fT+VTvGDubIBIzk5/z3qqN24gvnd3bkdenNSb1iZTzuPcn8aq6lg27MB8mCCc4zXh3jlci6KDYSuME4wcHvmvlnUWaPUrlSBtYkbcYz3545qJ0IkY8lWxwBnI9RTVbJG3BY9cdj3z/nuaFHysSOAMZ/z703BbeiZy2Nw5JPX/69KjZwD0U4II/x7e1NZQu3cpKNjoen+RUm04GMZHOMYx6VGpwCp+/yeSBj/P8AnFcCI3Cnps6nP09acsgRvlJ46HjGOaY2S7fLkjGf8/nSxpk5VdmD7ZApuC23ac54znFAVgeScE4Y55Hp/n/GnHJBwB9MdP8AIoVhtBHBYdM8dfX86GbaM7iQOmR0HNIQI8IBwny8fX1/CpASY9w+96A5/L/PpUX35WfOQGxgenWnMmSW2gY4xg8nPNBzGBkOCO+Mjn0x7fzppkIB2ndtPY56U7eScBcjtg9/Sk3lXHJUnoNucDj/AAprDK7gcsP89+/6UqgryFVu3TpTgAXAPBLHG3vihSzEjdkgZI74pDGXwMnGec859MGkzkgMBkHuac+AR0AOSBSldzBuApwM8/z9PahMtv3AEg8e2KASybtwIPUZOCakicsM7iq9cA5yQOtPDhmXcQMZ4z3pwcKRlgc8AluTT/O2o2Tg+h5HX1pSxDnHBA3YJ4H4fXFKZN/O5jhfugZx/nmnJtTBzhc8Ak/1/wA8VOkwzgnluhbmn+aEkYOSQo6Dv3/xqSGQHAU/eHGPrSbh0wvTG0Hp6VODkKSSq46EHn2qQSBShHHqDyCPepYguw+ZjLJ39B/+unxkGVVH3S2fX+lalo5VRznPOB3xV4AqQen6ZGP8ashtuAQDjByPXP6VOjKxKfe56EdP85/CnyDPALDA6AY4qA+WzEEnJ6DpiojkAnIHJ4B/WoHY5IZgCAD1GOlQzybDtUgZONxOOKrSZVgCT0+oqjM7K8hc9eAV7VJpei3eu3Qt7VGZH/iXsK+tvhP8No/DtrHcSIxlZQ3PU9O/px1r2BbZoiGYYO0YAPT/AD/nrVd8GcxlSB2yf51LEpuACigEcEk9eOn8q6vTJEgiACjI7gfX9a0ZHVgrAAFT1Y9KjadVBU8g+uMD/wCtVeSRZGc4OMY9MGqcitHJsAwByP0/+tVf7fImPM6E+vfrVqLUIydqkhzkY3cj3qdZwuwbRnB6HJ5+tTJMsqHnB+mccd6JYgQPUDn/ACev+fxwb+2ETMV27c845x/n+n5YkjgSBXIbnOMYJrutDVTaRAnG0Y4HOP69c/hUd7tXJ7ZIBxnJzWNcICpBc8j1OMY7f59alts8l+XHA+b/ADmtAShcbScjB44H6f55p5RuwIBPpmqudkhxkHjrjPt/PNKWDFJM9Bz83IBpEvCqEjPGPlpxmD7Sedw9c4qi0f2iVICSm09B0BJ9f89a1NYtiunC3T50284Gcj3/AArm7cMrqseEBAJYc/lW9G8kMYU42YwCB7VOsueMMp7dTUkI34LrjOBgcn8fpQEeKYeWx8sdz2+n+e1WlPU7TzyC3rj/AOvVO5iEkmSM9vm/i9qgmXnepB4AyaiBwcdh+ZHH/wCun5MW3Zls8E9gfamOcksNp5yADzULMApGM8kYHT0zTHKqASCAR1x/n/Ip8UkYCksxIOOn1/8A1fjUsseHXcBnI4xjB/wpEmyx4KsMYz2H5+1SpdnYQCcgcdOOMYrVsbZpwLmRf3inOCf88/4VovP85ReFOQOf6fQVUknC55wF5ABNcfqt81zJtjwVHUk8fl6VSgjWOQsM8+/Wrkcasd2B5bDIweew/wA+9a1uMRDcEPGMjgY9R/8AWqwI8kK7YPbjpis51MUx2FcEkYxx+vaoJmV+VxkkDj69RUN3H5kChhngnI4rxrxrBueYkBwVI46dq+V/EqeXq8wx3GF3f4/SqEoaT5n4weo7/SkR0z82cg9f4hTRksApzkYwW/z3oAIjGQMc8AdB7UrYBUDHT0zn/P8AjSDIVQxDD7uCcgHFNxGBls7gMAKAO3HrRwVOQVGAcn+X5Vwcijd8pAKnHB68ZpVULJncccZGOfWmJuJBAO0HIbg5P+cdKXcBtOeccHkfypc7ASOxyAR/L9aTLK5UJgdSp780jE9MD6GnMrBVGSMZPHfHHFA6EgMAe+OP89KbhWYvtbavdSOevapSnykkZzyVHPeo8HzCQPu5Of64/GkUDbiMKME/N1oA3qpXAGMEA/5+n5UbyEPyK2Mclc4/pSbxzhQCe2MCgs212wVH/wBbuKkPzKNynr0b/CkfAJ6AjkrjgZzTPyKsuRvH6/l+FOLfNnOeuff605s/K3JZV5PXPbNRsCHY7gNozk+v405mdnPC9c8A/wA+9KoYjcd2Acnjp/nNIVaNUJXBPYdqdgt0UY4wB+tRuu04Gfm6HFOBZQSfL29CT6/SpQ24Hcecdcdacr7h97rlhtOeP8mgOdxJLEgDqSev4UofKg5PmDkZ7nrToj5YLcZxgccjtU0LK7qEbpwMHAH0x7VKvLFmY7P4gR1FSqcopwTzgADr+lKGDOUJy3c9c1KoZsAZ64OBgZIqYHy2VVx9COPxqWEEEY/hGfm9D1znt1qe3PmMACGbGQSM/StWHhScDn0/T/PtVtHUOCXw2c98Hp61ZjfIGSCOuB6fWpyM5yVGBgEnJz+P+eajd2dmySBnAPX+VRkc7i3PXPGc/wD6qY6uVwgDL6A1Vd3TLbirEbcr1/nVWUrnPIXv164x+NVmuRsyX3dOPx9Ko3DNMSBgEkHA5wc9fyxX0N8FPCkXlwzSRgkj+LtxX1JptsbRIS6BRkBTjt7Crd2m7qxAx0yPesi9PlNsXiVhtCgYyDirthZyQFXlj+VunHBraVzhcA7Ty2B059z60y4il8zcjMjN1OOn1+vPalhuJIgVkO8Dt6cVMbhJjuUg44BJ6+3v1oLHaDk547ck5qndWvmfeODkHgflVV7ZVZyGHHA6/wCeKVJSu1WI2Z9eKuCTIG0qoAxtXg1aimDpscqQTjIH86SRd0Xz5wcHjp+Nc/rtoVh+0chQc5HTvW/4cnR9OQgj5gPlOOnfin3F18pRASzcHGD/AJ6c1kNb3hcDyiwz0UYBB+tWIJJom/eKeSBgg4/KrcTlxjO0n5uTwPr/ACq0rl+Tn5hyeoP0OPSq0wDAEHA7Z798ZqKM7k4cEseM/mfbFMRFACk7d2O+eaAQh+QgHHcf59qjsxJJeEltyrg544+n5Vu3SyPGFbLDy+SOo4rlIF8u8lVlJUHG7uf/AK9aio0mARnOACB/n8qmhIjAAAyuQSD+fNWIkZyCSMdPXv6VbCsFVQhAzjgAkf8A1+tSSRDaECMT0x6+/sf8+9VsmNGQNlWxgc+3tVF3b5gOqjI9hjtUSoEf5MEnk4Hf+fanyMVKMSQOoXA/z6UjMwJwAA2Dt79KrXDKg3bc5PPPWoVG0Z3kdgPw+tSwbS4JOSwB2g5+lSS7XkXIOe5OSTxQ2NuducLjAOCcZpdJtXu7rtsA4G3qK6rK28BVcgADj8e9QearxMZdwQAquc/hXPazqMpDquN23Gc9vr+FYNswaNgXJl68jt9PxNWreLPyMRnjIPP5VdjQKQytwuOoxz6Vei3shUAMCOB69PfnpU45chl+6OSf5fzqHUITtBI4A4IbFZJIDggBhx0HPsPSnXxItWKjBwTgHt614543GxXO0DvleOf5V8peKJ9+vOGIDfXPf2/E1luMzlOM5PG7OfxpDIrMGIOGORkj8qTPdjyoypA9uuKViHyM9OjDn8f/ANVLwCpUHkYOfX/P+elKeeDwPb0/wo3HvnKnrjjr/wDr605UYMXLEhhjkdf84rgsBWVmXapxx1qFMyjbkEHjp15P/wBepCVRiT0GcFeo5/8A11Ed529N3XkEZqR97A7nHLdTzTgjNyq5VjyQM4/X/PFR71CEKxxn17D0/SldeQOSO2eM/wCcUrg/cJ5PGCvf6Um3lhzuzkN0x/nNLy3KhQz9sf4e+aQxOH3DAOPm49qad42gcjOSec0vmMuVY5XuuR0HX/P0oB3B1BK8Ebse3HtQSVbAABxwCcgfhUg3FCzBSvTHQU1kIUJleMLwCM9xRHGVI3ZY+mc4zjr7dfzpPvEluVzg45Az/wDrpWDA5UFk6nOOR/h1prFV3odp+YgFevtTgMRlchc9GIzzTQSrGRN3OfmB607dsVlA4wcjNSFm29QAoz0zkH/9dQocO/zE4HQ/56f40rb2O4DAIwQTkHJ5/nTkMi5G4juSMnA/H2x+tIzBQ3zfKOd3Un9ak37mVuSCOfcUYEirmMFT2xwM0u0JhlGB3PA+tKGSXdtGT3x0I9frUyYzgMQ3H3epz1qwzqAeQCD0UA4x9aRSckhj1AJHv69h1q5gRoGGGGMdMjn8acoJjy2S2On+TVhFwis5A45I6AkUi/LtGAcEn/P51etVC9Bk45G3jBNXQHY7oyAxXgDge9WoSGQM3BAxwen51PGWGTuJJ9DjH/6vb1p4YZXAAbGAevA71I+SuNuTjO30qMSqCvIBXj0PY0zdwSH6dQOuOPyqpc5AJckDvj69qoSOJm2uuY09O/Sq7orqQv3sEDg020Um/tkC/KSBw2Ae9fZnwh0tf7MhKqQMDqevQ17ZCqxArJ8ynlW6D/P+NVrnf5j8ABeP8iq9hB9svlllQlQeFPTiui1fatuoKEYACkDp/j161k2+8R/OxGMj8atxSkOAuP7pAHqfXp61IAsxIkUBVzyOe1RC1MbF04IJPTnn/P61JH5bDIHUD8acMuuCVBHGDUD4wm/opyAao3BKx+YDkdx3/H9agUfMrDcVI/z/AJ+lWPtIfAUAY4JB/DH6VbOoCDCsgYD1zn/PFSvZyaoFVgPIyFOCOx9K0bXQGtNpV8LjnI5xVxbJOSMDHbHT86sooWNcqD047UgtoHOXVTkYJPXpUAsraIg5yeuzsPpUTWsTqfJOMdMnjrVO5spI1JJ4zkkcen+GazpAyYBzk9+D/nr/APqqB5iACxAY9FPAGT0p21kj2u2c5wMg596s6TEDcGSTJYjG3HTpWu7Syu68kE53H0/+vXLO2y7lQgAnseo9v51ft9ylQOhGTk9KlVi8hycBsHFW48AgArkt1Pf2q5CrGQqM9ufb1+n+eKmALn+FTwMnIxTLi1MseflDfXqT79//AK1YFzG6MUfO7sevt/n6U5GZ1JICkDqR0GOvNSqB5YLHkdvXrUTsVC7M46YB/wA+9VZFwy4yeMcZ5/z+H1pgAkXDD5mHIAxg1IgZBGAc9855yeg+lSXCksCgyScHB4x6ehPFMcZRAnLMDgjr1/Ouk0u1a1t1dyueuf8A631qS7cGTG5Tk4Bx/ntWRqV75ahNwBH949a56di7lmc+Y3p349aWygDBjt4Hdv51ahTzFwc7j05z1q1FjcqqRn72CeN3r+pq7Hu64OSOQfXp/Mip4QqsoHA6fn2/z7U+YGUsoGEJ4GQc45/z9Kw5FIBJGDnpk89OKr6iQ1srKuc9CVGcf/rrxjxozN55kwFxkZHWvlLXG83WpGLknp6kHI/WqmWJKKeCQCw4wf8A9VRAgsuQ2WHI6f8A6jT2KjIHz5OTn+fv/wDWpoK9OSc4ye3r/n2pfvYUrjpgEAU8cjAUHg7c/rz/AFpjE45YbevUAHA/+tSFiuBjKZ9OpxXBn94cAKFznH+e9IMfKw4YHO0jilOFAJ3ZJB68H3pAT3Usc4GD0HfPanH5pdu3GTyvc/nSbiAOpUcHHX/P+e1JBsXlsL7AY9qkfODg5+XqDximsdvUFhjGB6D/AD+lDkAEbuvQDv8AXpShTuJKgDPrkY/p0pGclwAz7Qpx9enp6ZoIJIOfmB7ZFKSX+UowJz6Y59yKbGSM7gCSM/Nxz6Z+ooGH5I4Ixxk/WnjJbgDOB2+7/n0powHXPIJAHf3pJCPlLNyBxznH+eaRSRhSMZ4+XoaV2zHgYAB6dMDP8+1Ea9T90D15B9uP88UiPtG1mB54JH8val+YjB3Z5JJHI/z/AEok4JBBDcD/AD+VKF2gkAEngcAHH+RQT3B4Pv8ATn8aUFgWTHHpg4/zxTn35zzk8kDqD1pAMFeGPbnPQe9KjA/Ltw+fmGM/XmnArkKTuz1GelKox8o5AHORxT95O1uR14IpyDcwcHvnJOMf5zU+TgjJBH07Hr/KpoUZRnBI64P6Yp5BLgPxu+nFWI8LtBJqbcu8ZYAE8D3609eXyM4Xp2575+tWom3EMRkD+Jh09f6VcQOwUBsYPTGMY9utWkbkLnouTx/n2py5XABJxjsAfz/GnqzIWOORydzdRSlwGOPlI9+g+lMIC9RgjqTyRTRIXDbVAIxntx/kVSeU5fIBHQD0z1/z71VLbn+bODgnA+nNMAKsQflU8cnIA7fzpkWz+2bRm5w4GOoI9AK+3vhdcLLpUGHG/jdt/lx0/wDr16m8ytIoLYPrgkelU55w8qoQMsMk9celdJo9h5cW/kqo5OM5OKtanHHJagqcHngVz6o9uwTO4MDwP5exqeTCqrjk+uOBU0WZo9nTjrnvnv781JESRsYZYjbg9Pc02SIAswA3HGOOtKCwbBOAfXH61FIrOxGckkH5RjrVSaMpkSD5R2I/H/69UVQDJBORxgd/8/0ppL27mLqJeFIzk/T9a6bRdFaCMvcRqeNwGeSMVtkopbCBUAznGB+H50jffLKc4XJwfekfLLvRjs6DPGPbNQNebAMheBjnv/nIoNyuAA2xjnOeOM+3vUcsinKgn5jyD/LFQtFIoUk5Yc4/z0qJLvbJiYtkDO3Pp3pskqSZGAygYOe/44rNurHz281MeWvbqP8AP61mi6bzAjsoIAIOeOn+FbVqd208jPBYHGOtbNw4RkwAcY5Pf/INc7eoY7ksqkc8jPGR/OnQsxJbsOuf0q6qIxKjgg5+n0/Wp1TYQ5DfNyd3HHtV2HBjDAAlvmGMEHj/AOtUgcOQ+M9856//AFqlgOByOQMAY4A9P0rN1S0JR5htLE9uwNZUS7AyLyx7ZzntzUsm0q68c8Y5596gYhowFJ6gZPGeegqB2BHPfA55zxx39v8AOaizzg/XA6CrUYATdgEKPfmm+YWbcSS4wPqe2fyqTTY2u7wEBhsJAIHB/wA8frXVTEgFcnGMkemO1Y8twuDvJBHTt/kViySNdO77vkXuM5zWbMJDLjcfQEHP+fxrQhjwsYztx1Pr6VbOUwOCzcEk/wCeOtSxxfLvXjrjHOfrVyIEtgYz78E/n061KiEggAgbTnB/rUzLlfvE5yRkZrJv4vmYqzDufm5Hv71Q1FPLtwegwSS3T/8AXXhfjyfi5cOM47dMelfKeqkHV5GGcA/xDI7VBvWGUK3y9iO/t7dqc5GCobIyB9Rmm43EEYK9fm7+1LtAY7MYXjkcEf16frTQQeVPA+62M46UM4x1VQFHuf8APFOYHIHHzEADPT1pqOVHLHP98cZ/ycVwfHzc8jAzjp/9ejh87BgDjPUH/PrSjJByuDjIA79qVgFUgAkAc9MU0kcspJHOPf6n/GpVc7drAgjOd3QH14pjY388AAnnjGeck0gZkYjk4GQSPyH+TS7RIrNg4GQVY84pAm35t2BjIz6etIzhwvz54GPenjCgZ7jsvam5LsFA+Yn72Ofw/KgRHPsRnqTmgElhhuhJyeopMEHhfpz1p24D3Pv7Uqn59wboe3+etM5YqSGZgAA4Gcnt/SgDaASx/ukjuf8AGnbFC9SMjjJ6+3/66GLRsTkbsg8Eev1pNmCd3LZ27sfr+Yp+Nv8AASTwRjPHX/D86YiIwJ4yPb0qTI2ZAAOOSOTSjahOACvqM0yNWHVSwI6j8ulKv3SGC7sU3YVjXceM8ZGMZ6c0/bv6v16fTp/Slx8xBCjFOUjAUIRu4H5df0o+TZn5sj+uP8O1PRDEwO3CMOMnj/P+FTBQx+6OfxPQ8c1ZXKquOWH+f61OpHRlHPfHXj0+lPVAoGCTj+8vXGD1qXAIChVwvY96fHiRgvY9ux/P8auxBVRRx1OVHY5q1C5Rd2cenTgCpgGLLjOeqkcE+pH6n/JpykrlQVKAcccD0qRt2doGWx68k0yN/MYksGPPA5H/AOunSsSBnbuznIPBqFJCSQ2O4zjsfU/gKrSOpILDaAQTnBz7mq8pyc8qRz1zn/P65qIyY3kn8QT+maMFbqOQOTs4XPpn/Gvqf4N6/wCZaRxvKMEnnceSD19PT3r3bEtxF5gYBMZxtyPw/P8AWjSG+1X4wS2Dtxwevf8AWu+jQ+V8o+XHr/nn/Cq95G4UgEE85/z/AJ/nXPu29mD9FyCT1Hpz+VaEZ3w4IAcj5cnqR/n+VNWMociPKkjODyc8/wCTU5hDRlsDd244qJHZXzvIyBggU5nDIc53ZBxx17mq5dyASCcAYOP6ikkAkbcGwCOFxx+X51SMYWUHaMAde2fpTbMzXl+POjKRqTjgc12kco3BC2VQDqOv6+lNmlaOUhVYDgM23p/9b1//AF1EbmOE7XOSeAAew57mmCbJAAwi8dMjPtStMHkJK4I6BiDj3/nULxxT4BYfJ1b+n9KrSxlkbZIzr2bGfxqH7VMNvmjnpwOv+HWi6XzgGWTLY6rVeO4aMhADtHQ9MD/I6VIZNzDaeCfmINZmo6axnDp1VsEqcZ9/fPv61rK6/ZYDHzhgSA2OOmK1JzlEOPl2+vH+R/WsS9iZ3U5yw5IxVFbpd5h3fvMYIAHHt/PrWvE6+XuPGOOvX/PNXY0G1QBgDPPvUsZPmbASDjA9/wAakVjtJP8ACSMgcf8A66sqS8ZQoCcYJBOPr0p8sRmgYbBs7YPQ1y9zA0EhJ455+npSO288Ak85BPv60gYBCUGd3P3eKglm3sq8n2zkVCWJZMsy9e/LZ/yPzq1CcEJgncPXjP8Ak1FcuYY2zwvUt15/z/n02/D9usdu0pxl89OvufUdamv5dsQVEBweo7D0rn7x3mcqGyR8uR/n6ioyhWHCghmIBIGB/wDr6VWisnTJYjd1+UcjtV6LGThcjp6n/OKljUvwmVQEYI7fn0q6g+VQAcgjH8x/X8qsRKgLBmP88/5/pT0lVVA5AHToAOKlQjzME/M2c88Diq93AWYN1JPQZ9RWDrL7YJc5GVAxjI+h718+fEK+HlXQb5nIJ4Pt6frXy5PLm/mwCDuOMNz19e3eowWD7iDwc/ewD+OKEUbix+YDjkdD/kfzpxUL8q42459c0Z6jaGJU5ZgeablQuAcMRgZH6+nTFKTtXkqSRuJGTn9KcgChQcEg9Cc0h5wMYI5yRz9OK4QKy4OAVGSVB64xShWLbQCM+h/D/GhjlNuMMORjIH+fxowjJwCQpw2Md89P500gl+OA2QD6n/IqRgAFAZcnpx19en+eKj2qCzKOMgcnkZpw25wQ2CRz+f8A9ahvkBIHVuS2TxSLJ5nO75uvTr/nikA4AThgM/jj6/1oRGbZhmU8jDfz/KnqioQSeRzjP1/+tTCxKj5xgg4z9P8AP6UbShYk444x936fpThtYDOdy8+oHv8A59KMlcjJBA6YJx1/WlTbIo+UE+h69/8ACmhQ2eoHGCaIhubGQMdh/n2pxIUGQk59v8/SkZmLAOTkjtwPrQVGOSSR13DnPFIg8wkFycnBUYyPfnrTjEisdh+aTnH0FKQzqd2QpGcj+vFBC5CEDGPwx0x0o8rqMDPU9fypu3IztAIHTB4x7d6e+AWycICCcc5o5VuATjkg+/8ASlYbVHyn69PypwfAZQQJAMnJ5H0x1pQjvyQNueo4GKkjSRyu7GCc89qlRl3BUAJz15649atKxLLxn19PXn8v51Iu/wBQQflB6Z4PepEX5eWBX1wealUsCpdgEH61KqoGVlJXaPXj681bVmVcDueSeSasIwXJUjDDPUfSpM+bvEmeffr34/z3pUdlkPKjPJLDqaez72G7KlgMrnH/AOvt3ppm+XK4xjoBz+X41EXbauc59hj8x+VKJiuAAAcg5PH49f5e1VmkILsUUlTyR09/x4pnmBlAyeOvuPf86jIRhlsgEbsg/wD6+4pZcupZeB1GB19v8+tdt8M/Fz6XeJBO/wC7DEdcDr0+lfYXhTxbaarbpGZFBKnqc5P+cV1miRE3zToxMSHBOMY5/Wu7cgxkqcgjJyc/U1VuTvU/LzgfxZ9awLgMZssCDnkdv5VPG65Gz5jt3H5enP8A9c1ay08YP8ffgcDPelxtjx7H5s9P89aZKgVT0GM47Z5qvu2hsEL2A4/z2pCCE8w5KY9f8+1V5pAm5mBxjIB7d/8AP1p9hayX03GDGAcrjr/XNb92iQiJUC7iQp+mKAqrHsG1pl4PP5fzrIn1jAKTZ3D7oByB/njtT4bqO5G0bhITwcEA8/ocZpLS/kt52imU+VnGP6VfEKTKDHgHJ4/WoXCiRhu3DGB1BUnqahcy2oVl5D4OD6U8yxTsgUA/7I7n/PFUWHl7EIZs9wOT7ccdxTZSqIeCpznA/wADTdyyA8DBJ4xgU/aWAGWMbZAGeD70okSNkiJ9v8/pWyUfyI25DEAD5e2OtZ19xHGSBkjDHisqWyWO+E4LLxkr1B9MVqqqMoXOcDPHQnmtK1ZPs5+8M98nv7+n+NCE5YjsemMfnT95fluEB7kEf571Nav5bYzjcPUZq0kmHK7lVsEkHGR2/KsvU7QmMSICTkgHGcd/8msWNgiYdmbI9Tkdv50jSxsGDDhTggn/AD+lVu5+bA68jj8/8mmNulYN91s9uv1q2zmJUOMMx4wOfy/z3qqkLTXmxkbYxBAGOB/kD/PNdjHHstgI+IwMZ/z1rFu7rY2zkFeOgrKRfObeMAjkgdsdat+Sm0kDDqecdPoP1prL8xZSSRx6Z9c/jU4iRIlKFueo9B659P8APtRHEPMLMpGM5I5/z0qZpgSqhF75OPzzUzMIo+M4YgD068/5+tTtbPs+Xh+vByMdMCobNGMiiQblBABYfzNXLiHdubJx15ye/wDkVx3il/s0D8FkC57Y+v8A9evm34hXyJHdtsKoM8c4P+PrXzbvZpZnGDliwPtzT3ZmOVOG68jpTo0ZxuyPl/Xt/KljhZt2TuVscFf8+tIFZdhJcA46D8sUmRt+YZZv89B0H+e9SSMhVhuIPTII6fX1psfEQU5BJ/z9O1PAxgKTg8jAzj/P61wZYuRxwRn5RjH+NRlt/AGT6kdP505CGZSASxGevX/A9KeYyV5wMnIz/nj/APXTYX3RtyQB04/E/wBKeQGG4qFGMD6/z/8A10xlJ3BtzYORjn8qQMU+UfNjkDGMf5xSyHahyrEg9uxoki3gZ4OAPvY9f8KjiIJ2jPAzgEelSqcsfm4H40w53Eqp39Rj1pRufHmZJHHP+ff/ADzS+Yd4yuGPbP45pC+8g4AyM4B4zj9acrb3CkHhsdf8/wCc04qxYkMSSc5B/KmjCEZUr64PT603JKDPIPP0/ClLBlJyDkY+7xn/AOvQjbMKD14IA+v5U0oVJzyAQQSAccUAGRyQBwOnQf8A16fKAqgkryeMH9KTdlCdwUscn0JwKQKWwyqSu4j2+uO1LjcM4DAkEYPHPX6U5pAUI6YOMAZppLF1Kn5ieT0xShWCNgbiOB6YpSMEADOTyM4z6CgqFXLYDA55OKk8zLYxz7dcdP8AGpYR5kSgA85GO4qdTtO3LEsMn5TwfrU0TFc8HPqVxjsamRAQRtygwCOnGOn0qQcADA3c9uh65p+Rv2s4zknHc8VMMsyk5aT1A6f5GKtIwx67e2cev409JCFK55AA9O/T/PpUjMyKqggAZGcHrjOP17+tOkYq4brggZI6j0qOaXJ27skY+hxzQvJG3qM9+g6dMUoYgKHyFGBu7e3FRlwGxwSeDkdhz/jUe5d4GBjjGc5z6ijIGRt+8euOOvAphUBSACzYwPSom4AAz8/XbmlClphLuCSZzuzjOPeu58EePL3T7tbeRyg3dua+s/gd4wk8TzNDKznZj8cDpXvfkG3BgDArjg46c+lZ8pbfIrAnjAOcf1rMvV/fEjHGDyPU/wD6/wAqrjeWYhc9x6mpIL0M4XH3f72cY+oq49yr7E5xno2Oe3X8/wA6azxuu0Elhk554qvMAxyMDnkkdcfT2qmXbdgNkKOduOp5/Ht+VCR/apFjOCoB5AOT0Hfk1vWcPkRlWGCeMrznnvVmaNmKB0ycZTcOvA/+tVTUGFtIr8KGyDgfezWVPCGuhK27a/zMO1JLFxmIjeQD8g/L+RqWIbeZWO4+vSpY1k09i+4GMtnbjp/nmryypLHvHzMRkc8jt/n0/nGzHliAwAPJ7Y9apFAHHlsGAPGP8/WmtKXZWJ3HOADxj6VDcBWiBJbYVI5z/wDrpgKoTjuR1Gal3NsyQdhxz04HFRybZEB5B5BXj+ftmtpHZ7XhmUY4I44/z/WoL1hthJY7FXnPY+9ZNxId6ep4znPXn/GtCF/3QOGIByD0H6VfClFU85Jwe/8An/PvTlZsAAlVUZKgnk+lPhUnOTtPBGTjP1/T86M7XBXOD7//AKqtEMgHTaGyAB9Ovr/hTZ5Cbd8qQT1Hvz2rlZZCZggbavfv75qFphESAPlPOdvbPWowWjdQCOOpDdf84H+TT90e4tu3EZwTkAVOE88NknaBkA8n/wCt1pNFlF/qGdoIUHPftxkV0eoM0CugX5T19hiuZb5m3k5Oc9MHH+TUiIY5ATjcxycmrLRnpwQw5yMYpI0cSKoJK56d+ParDSIEO5iAo/gzgHsabCmeQDg8AKO/+SKkiGcBl5PqM8e9XhEh2/NhmJySOvXH06f5xVj7OrJgk9Bkjt/n+lPhh8rhiWx7/lnFSyIJIxsxn7uCf6+tef8AjW4kjtpY1Ll8Fcgf0/GvlT4jza3cRS21tbMVZuOM/WvJ7D4eeKr5P3Fi+Mn+HB/zmtRPg/43ZAwsXjDH3yD9AOlMn+F/iu2YrJYMGUjAyQM/zrIvfC2s2SES2k2ABjK8nrWayT2jbJYGQ4A+7j+faoxeAPypUdB16dfwqV3DBtjHIPP+f8/SnY4BGfkP8R4POfxpPnwmwg5IIJ/+tXBsSCQGGD90njt0GaN+/hQCw6nof88UrnLZxgjjgY/GlOBjA+U8HAwCO4xj/OaF+YgBBlgcA0jbUJzj+XamKSehHbj8/wAuM0uNxY88nLDOCacQFJBA2Hk4wPx/z70hY5xk789B/jTuA23IzngE/pTVG1yDlcgdD27f5/nSMeVB6Elsev8AnipMZkDIgHbIOfx/QUiEKzc/gR/nFRqWBdjnpglec/h609l3EKuGzwPr0/CnB2IJccjJPNRuxcHBIGeNvrSk7Scn5hxwetC/M+AQsZIIIPB7f54ofIZSCNwPIXt+NJu4ALJyM/Jz+tKeCpfbk4zkj+dKCS2Np+ZscjGBSbQoz3xgYOM47c9aT5slSdpPJI44pS5CgAsee/4+lKCS24bgxA49eaXdt3BlAZcDPPOeaCS6n5eRx0Iz04496XIC+oIB/wAg/wCeKG+Y84ycZ44IqaMhM/Mp9Aff6/y96eGYOrYIHU4OeTU2wM5d2HPXPQ1YRRhlQEOM8dwen9alUn5yBzjI3d/r6danzyBtw/J6evH/ANakKiNgMAqOOnb0NSo5D4xwe5446VKHztYdwcg9+n/16eJ1ViN3BJ/Ae5+lKHwiDhdp5yMAcUMc/wCqZhkkYK/kMUwu3lZLKAvOOpI7U/cVz65yMcjGPYe1K52kZBJ24z1/MgU7aCMZI3DkjjFMwrOPlxj+Ef0FNKB2JyOmVb/D0p+zcpYAfNyTjkH86hPzPkMFz6DA9PSo1Zfld2yzHkDoPxPsf881PHILR1mVj5rZ68/TP+RX0P8AsyeKhZ+I47Y4Mlw4+UNz/nmvt+53Lc5I5Kj6A9KzJGZZGUbWxzg8EjPbFZUxRpGyRs6ZPt0pIZA8WAgYbsZycfyqtJbjcpOctzuz0PWob/eke9Mt247e1ZFrqrQzhpNyqT04OB06AVsNOThsMSw4OOD/AJ/rTZbpVVY2yCfmznr7Vt6LbiKNzIC4PQ4x+v5/rWjIrocKByvXGe3X/PpUG8yOu9m5HXk4/wA4/Sk1u1NzaI6SkFD0B6+/v/8AXNUVRZrJeAdhwd2fTH+fpUJg2qyKcYHXOajWSSLh1AQtwT2NXPPLR7H+aM8A4x+A9aiaN7QxtGA6NkDnp+NWw/2iPGQT/Fj1PcHjNUZy8RKpycdG/rVZJ8Bg2Qw4+pzSLIUYbyOcZyeKVwjqGReuRkDpwO/5VFBK8TEOSQRgnp6VO0YMRYhcA5J79efxrX0Wf7XYMBsOOFyOoPeo7hAUzt4Tjhc4rLuF5wfuk8FhkEc+nUf4VatU/ckDg8cZzk/n6VorIGT5ucAgipOVi24PI5GMDP8Ak02WQPKuV5YE9MjGKc/Crzlj0GMgfl0qxAyqMnlRgg/h0pzxB4eCCRjp/n+tc7qdmIiXUZYc7ex/+tWbJIudrcEAHaexxjr/AJ6UgmWOIkjLDPH4f5/OljjDhWLYRjkkHGBWfrGrmCGWKBiVcFflPP4e/St/wVYG00+WeUHzMnGcdzzj9a0NSlDgsCxYds8j/ODWUVZnAbOB6EDHNWUUgAAH3IPP+cfzqfBGMA4I4B6j/P8AWmwxkH94BkcYxjvRM3mMo45/2e3+cf5xUsULYbaeWyV46/5+n8qnXd5pXZw3C4HXgf41ZXcBlip/2c8/zoN0Q2OMcE56ZPA7/T1qxHJvCkBgducH/P0qcYjXdyVBzjjjFYOsabHfkh1PI7/5/DFY8PhrS5XCy2SseDyv88/zq/BommQOEisY1xgj5RzWj9ktzESsakcAjZnr3qrPo1m2Ee1VzjJyvQdP61nXXhXRrwuJNLjZeeqDjr0OK5XWPg1oWq/JDaIhOTgIK861z9m+xuGItyqZGFwuCfc8cHr3ryLxP+z7qujRM1sXeIc4C/dHbn0rzDUtB1XR5THdWbhQxBJUkHr+dZ4dWcx4xgYK88/h+H+c1wxXdkufk7D14wKTCgZJUMOTn06UrHI5bLcYHp/np+NBVPM2qwQD9eKQhkA2g/KOCMDHvRL88SvtBB+UY7c0MQzgjbyBwefqeKUlsZJJGMfhSsCeWPJJ5Pp6UxVZuMYJ42qewpOGXPLN2x3Pt78UrDAyrKFI+8Pf6/hTpFGdxG75cMTwM0u75hg9Gz+OeuKYUIf5SoUkDOep9KXewZPlAAycE/zojOWLDlSTnvnHWlZg2cdOmV7/AOSf84pvLo2c4xwAOTSxkOGGz5gD8wPJ/D8KYIyxJ3HjoM9Tz+tPUsiMxOSePm6de1MZc4wOcfkB/OnF9p7bj2zn9fpTl3BlUbMNkYPGM0octJleRjHBP+f8ilYDcvGADw2fy/GmKQAFVsZyoJ7j6D/PFN+VAhyfmGOpyO/enOibfukY46/h/n6U8rsTknO0Ywenr1pshAbcPlAHbt7inIq5yDzzkhsfXipAzGQAbhtP3e5Pr9KmgDqoA4Ht1/H8qkUHzWznPfB5PXk5qxD1KqDgHjn16/596n+YbnA+TuM4P4fhmlIZx/ex2z1ojYqvGTuPIA/XvmnhiAGUArjrjjnof0pQVQgDJ3ElSRwOvapRIDtkbOBwMdqSJypPbOcBT16U1X3SMDgHqQenvTomw+SpIHU546VKjANgnaV647UvncZypA+U4zyevX8ak81FwHyccquP1pvmK5UHCjGASfvU8ZLgMDkcFuh9aawdguVBOME5xgcVCo2Etn7vPPSmthlIBGB94jnv/Kh1J3EY6fT8/wAxW/4A8SzeEvHuizx825lXKjuc/l/kfj+oNlrEOuaLa6pbFQJkBGe2RUV18v8ACQ55PTOfp/jWU6/IRgDnrjrx61UD+T0Hyg9AOMdP61PIisPl2hscDHT/ADxTJTlcBAo/iI5/OuU1DTpDdAxOFKng4/w61PZC6t3jWSUsAc8qMj/P+fWrF3A095bAOBnk4P6V3kMEVvAFOecMMHkf54qUHLKxBI7gDpVLyozLKuQCeMds/wD1s1MrgQeWQzDoGPPTP/681n2yqm5QM5P8PT/P40/b5W0tjII5xTbiHceGwD25qsqbNpDHac8YGWNTJcOFEZGR6HqB09/0qHdLG+5WBUEsVwTj1qQTxSQnOTIBtx361mzTxq4KffHzDg8cf4monn8xMuAJGx8wwDmpoZdq87ioBGefftSPkqe69Cc9R9aG8yVCuBgjJ/z6Ve8NutrK0LDIyQM5z0q9doY5CVJKZ24zgflVS6UNHleduMc/41DYuN7R7Rv/ALw6+/0q4jZdlbgk5x2qV7lPunII6HqP89KQuAD82R6Z/wA9qlRjs4PHI4+uKmifEZOCzEZY4qRcNkj2P6VT1eD/AEc5BHfnIzj1rjhIedx+hJwM/j9KkjfODKSy4PX9Ovaq2pXwIKx8RjO71HfFZlvbtczojkMBjAz93jP9K9H09UgsAcDIHAHPUe/1rPuGM85wQRnJGeo9OaRVPmAj5SByQBxVrywEiIIAYZPucfn1zSSI7AKWCt1wR+NLnCKh2Edznv7VDtZ5TzyeSec/X6da0FQLkKOnJA6fp9Kkhj+fBBCjn15/+txTnyqMT8x6nA6ccj/PpWVPI7sMgFW6nHT6Vs2BdwN54bgA54471obcLjgknA6nFUbojZt5JHy4K/lz6VWgdogmMYHJGOf/AK1SrISGZiu7PJz1/lxR5q9QSc8jA6fX8amhbPzKuWODjqR/hQZiq4wu0HIBPSmGOJyMqASTkd/THvTVs0k6qCT0aSqUukxyOUIwrcbQTk/n+NcZ4s+Gmja5GQ0Kh2zk45brn868C8a/s2+RN5tjOyI54AH9OK//2Q==").then(e=>e.blob()).then(e=>createImageBitmap(e,{imageOrientation:"flipY"})).then(e=>{let t=new Dt(e);return t.flipY=!1,t.colorSpace=It,t.generateMipmaps=!0,t.minFilter=Zt,t.needsUpdate=!0,t}).catch(()=>null)}wake(){this.busy||(this.busy=!0,requestAnimationFrame(e=>this.tick(e)))}tick(e){let t=e-(this.last||e);this.last=e,this.slow+=((t>40?1:0)-this.slow)*.1;let n=[...this.items].filter(s=>s.visible&&s.ready&&(s.frame<s.limit||s.moving()));this.slow>.4&&n.length>1&&(n=n.sort((s,r)=>s.frame-r.frame).slice(0,1));for(let s of n)s.step(e);n.length?requestAnimationFrame(s=>this.tick(s)):(this.busy=!1,this.last=0)}},Hn,Nm=()=>Hn??=new Fo,Yo=class extends HTMLElement{static observedAttributes=["material","tone"];connectedCallback(){this.shadowRoot||(this.attachShadow({mode:"open"}).innerHTML=`<style>
        :host{display:block;aspect-ratio:4/5;position:relative;contain:content;touch-action:pan-y;-webkit-user-select:none;user-select:none}
        canvas,img{position:absolute;inset:0;width:100%;height:100%;display:block}
        canvas{opacity:0;transition:opacity .5s}:host([live]) canvas{opacity:1}:host([live]) img{opacity:0;transition:opacity .4s .3s}
      </style><img alt="" loading="lazy" decoding="async"><canvas></canvas>`,this.canvas=this.shadowRoot.querySelector("canvas"),this.img=this.shadowRoot.querySelector("img"),this.ctx=this.canvas.getContext("2d"),this.img.onerror=()=>this.img.remove(),this.events()),this.limit=+this.getAttribute("samples")||Om,this.setup(),this.io=new IntersectionObserver(e=>{this.visible=e[e.length-1].isIntersecting,this.visible&&this.start()},{rootMargin:"15%"}),this.io.observe(this),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this),this.onscroll=()=>{this.visible&&!Yl.matches&&this.getAttribute("light")!=="fixed"&&(this.aim(),Hn?.wake())},addEventListener("scroll",this.onscroll,{passive:!0,capture:!0})}disconnectedCallback(){this.io?.disconnect(),this.ro?.disconnect(),removeEventListener("scroll",this.onscroll,{capture:!0}),Hn?.items.delete(this),this.free(),this.ready=!1,this.starting=null}attributeChangedCallback(){this.isConnected&&this.canvas&&(this.free(),this.ready=!1,this.starting=null,this.setup(),this.visible&&this.start())}setup(){this.material=this.getAttribute("material")in Vo?this.getAttribute("material"):"board",this.tone=this.getAttribute("tone")==="grey"?"grey":"white",this.spec=Vo[this.material],this.frame=0,this.pointer=null,this.drag=null,this.removeAttribute("live"),this.getAttribute("poster")!=="none"&&this.img&&(this.img.src=`${bm}posters/${this.material}-${this.tone}.webp`),this.now={px:0,py:0,rx:0,ry:0},this.goal={px:0,py:0,rx:0,ry:0}}events(){let e=n=>{let s=this.getBoundingClientRect();return[(n.clientX-s.left)/s.width*2-1,1-(n.clientY-s.top)/s.height*2]};this.addEventListener("pointermove",n=>{if(this.getAttribute("light")==="fixed")return;let[s,r]=e(n);if(this.drag&&this.spec.tilt){let a=this.spec.tilt*Uo;this.goal.ry=Math.max(-a,Math.min(a,(s-this.drag[0])*.55)),this.goal.rx=Math.max(-a,Math.min(a,(r-this.drag[1])*.55))}else this.pointer=[s,r];this.aim(),Hn?.wake()}),this.addEventListener("pointerdown",n=>{if(n.pointerType!=="touch"||this.spec.tilt){this.drag=e(n);try{this.setPointerCapture(n.pointerId)}catch{}}});let t=()=>{this.drag=null,this.goal.rx=this.goal.ry=0,Hn?.wake()};this.addEventListener("pointerup",t),this.addEventListener("pointercancel",t),this.addEventListener("pointerleave",()=>{this.drag||(this.pointer=null,this.aim(),Hn?.wake())})}aim(){if(this.getAttribute("light")!=="fixed")if(this.pointer)[this.goal.px,this.goal.py]=this.pointer;else if(Yl.matches)this.goal.px=this.goal.py=0;else{let e=this.getBoundingClientRect(),t=(e.top+e.height/2)/innerHeight*2-1;this.goal.px=Math.max(-1,Math.min(1,t))*.55,this.goal.py=0}}moving(){let e=this.now,t=this.goal;return Math.abs(e.px-t.px)+Math.abs(e.py-t.py)+Math.abs(e.rx-t.rx)+Math.abs(e.ry-t.ry)>.002}start(){if(this.ready||this.starting){Hn?.wake();return}this.starting=(async()=>{try{let e=Nm();if(this.photo=this.spec.photo?.[this.tone]?await e.photo():null,!this.isConnected||(this.build(e),await e.compile(this.mat),!this.isConnected||!this.mat))return;e.items.add(this),this.ready=!0,this.resize(),this.aim(),Object.assign(this.now,this.goal),e.wake()}catch(e){this.fail(e)}})()}fail(e){e&&console.warn("paper-swatch: showing the still image instead.",e),this.ready=!1,this.starting=null,this.removeAttribute("live"),this.setAttribute("failed","")}build(e){let t=this.spec,n=new Le(t.tones[this.tone]),s=r=>({value:r});if(this.u={uRes:s(new _e(1,1)),uFrame:s(0),uPick:s(0),uCam:s(new j),uRight:s(new j),uUp:s(new j),uFwd:s(new j),uTan:s(new _e),uL:s(new j(0,0,1)),uLr:s(t.light.radius),uKey:s(t.key),uTone:s(new j(n.r,n.g,n.b)),uT:s(t.thickness),uDark:s(.92),uExp:s(t.exposure),uPrev:s(null)},t.id===2){Object.assign(this.u,{uCaustic:s(null),uRough:s(.34)}),this.mat=e.shader(km,this.u);let r=innerWidth<700?9e4:2e5,a=new Ct,o=new Float32Array(r*3);for(let h=0;h<r;h++)o[h*3]=h;a.setAttribute("position",new jt(o,3));let c=e.shader(Cm,{...this.u,uCount:s(new _e(r,0)),uMapSize:s(new _e(360,480))},{blending:cs,blendSrc:ri,blendDst:ri,transparent:!0},Wl);c.vertexShader=Wl,this.photons=new es(a,c),this.photons.frustumCulled=!1,this.pscene=new Un,this.pscene.add(this.photons);let l={...Lo,minFilter:ft,magFilter:ft};this.shot=new Mt(360,480,l),this.cau=[0,1].map(()=>new Mt(360,480,l)),this.mix=e.shader(zm,{uPrev:s(null),uNew:s(this.shot.texture),uFrame:this.u.uFrame})}else Object.assign(this.u,{uMap:s(e.surface(this.material,this.tone)),uPhoto:s(this.photo),uHasPhoto:s(this.photo?1:0),uRel:s(t.relief),uLod:s(0),uRange:s(new _e(...t.range)),uTexel:s(new _e(2*Qt[0]/ji[0],2*Qt[1]/ji[1]))}),this.mat=e.shader(Rm,this.u,{},Jl,{MAT:t.id})}free(){for(let e of[...this.acc||[],...this.cau||[],this.shot])e?.dispose();this.mat?.dispose(),this.mix?.dispose(),this.photons?.geometry.dispose(),this.photons?.material.dispose(),this.acc=this.cau=this.shot=this.photons=null,this.w=0}resize(){let e=this.getBoundingClientRect();if(!this.ready||!e.width)return;let t=+this.getAttribute("dpr")||Math.min(devicePixelRatio||1,innerWidth<700?1.75:2),n=Math.round(e.width*t),s=Math.round(e.height*t);n===this.w&&s===this.h||(this.w=n,this.h=s,this.u.uLod&&(this.u.uLod.value=Math.max(0,Math.log2(ji[1]/(s*.79))-.4)),this.acc?.forEach(r=>r.dispose()),this.acc=[0,1].map(()=>new Mt(n,s,Lo)),this.frame=0,Hn.wake())}step(){let e=Hn,t=this.now,n=this.goal,s=this.spec,r=this.u;if(this.moving()){for(let A in t)t[A]+=(n[A]-t[A])*.13;let m=Math.abs(t.rx-n.rx)+Math.abs(t.ry-n.ry)>.002;this.frame=Math.min(this.frame,m?5:15)}let a=(s.light.az+t.px*-s.light.daz)*Uo,o=(s.light.el+t.py*s.light.del)*Uo;r.uL.value.set(Math.cos(a)*Math.cos(o),Math.sin(a)*Math.cos(o),Math.sin(o));let c=11.5,l=r.uCam.value.set(Math.sin(-t.ry)*Math.cos(t.rx),Math.sin(-t.rx),Math.cos(t.ry)*Math.cos(t.rx)).multiplyScalar(c),h=r.uFwd.value.copy(l).normalize().negate();r.uRight.value.set(0,1,0).cross(h).normalize().negate(),r.uUp.value.copy(r.uRight.value).cross(h);let f=2.02/c;r.uTan.value.set(f*this.w/this.h,f),r.uRes.value.set(this.w,this.h),r.uFrame.value=this.frame,r.uPick.value=this.pick=((this.pick??-1)+1)%2048,this.photons&&(e.gl.setRenderTarget(this.shot),e.gl.clear(),e.gl.render(this.pscene,e.cam),this.mix.uniforms.uPrev.value=this.cau[0].texture,e.pass(this.mix,this.cau[1]),this.cau.reverse(),r.uCaustic.value=this.cau[0].texture),r.uPrev.value=this.acc[0].texture,e.pass(this.mat,this.acc[1]),this.acc.reverse(),this.frame++,(e.size[0]<this.w||e.size[1]<this.h)&&(e.size=[Math.max(e.size[0],this.w),Math.max(e.size[1],this.h)],e.gl.setSize(...e.size,!1)),e.show.uniforms.uImg.value=this.acc[0].texture,e.show.uniforms.uExp.value=s.exposure,e.gl.setRenderTarget(null),e.gl.setViewport(0,0,this.w,this.h),e.gl.clear(),e.pass(e.show,null,this.w,this.h),(this.canvas.width!==this.w||this.canvas.height!==this.h)&&(this.canvas.width=this.w,this.canvas.height=this.h),this.ctx.globalCompositeOperation="copy",this.ctx.drawImage(e.canvas,0,e.size[1]-this.h,this.w,this.h,0,0,this.w,this.h),this.frame===Math.min(this.photons?28:20,this.limit)&&this.setAttribute("live",""),this.frame===this.limit&&this.dispatchEvent(new CustomEvent("refined"))}};customElements.get("paper-swatch")||customElements.define("paper-swatch",Yo);})();
})();
