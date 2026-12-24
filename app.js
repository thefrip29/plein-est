var Hc=0,V1=1,Wc=2;var Wi=1,Xc=2,Rs=3,Ri=0,Wt=1,_n=2,Xi=0,Cs=1,H1=2,W1=3,X1=4,qc=5;var qi=100,Yc=101,Zc=102,Jc=103,$c=104,Kc=200,jc=201,Qc=202,eh=203,q1=204,Y1=205,th=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,lh=213,ch=214,Aa=0,Ra=1,Ca=2,ys=3,Ia=4,Pa=5,La=6,Da=7,br=0,hh=1,uh=2,qn=0,Z1=1,J1=2,$1=3,K1=4,j1=5,Q1=6,el=7;var tl=300,hi=301,Ci=302,Er=303,wr=304,Na=1e3,zn=1001,Ua=1002,ut=1003,so=1004;var nl=1005;var Ht=1006,dh=1007;var Yi=1008;var Zt=1009,il=1010,sl=1011,Is=1012,ro=1013,Cn=1014,xn=1015,In=1016,ao=1017,oo=1018,Zi=1020,rl=35902,al=35899,ol=1021,ll=1022,Pn=1023,Gn=1026,Yn=1027,cl=1028,lo=1029,Ii=1030,co=1031;var ho=1033,Tr=33776,Ar=33777,Rr=33778,Cr=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,xo=37496,vo=37488,yo=37489,Ir=37490,So=37491,Mo=37808,bo=37809,Eo=37810,wo=37811,To=37812,Ao=37813,Ro=37814,Co=37815,Io=37816,Po=37817,Lo=37818,Do=37819,No=37820,Uo=37821,Fo=36492,Oo=36494,Bo=36495,zo=36283,ko=36284,Pr=36285,Go=36286;var Js=2300,Fa=2301,wa=2302,N1=2303,U1=2400,F1=2401,O1=2402;var fh=3200;var Lr=0,ph=1,ui="",Rt="srgb",$s="srgb-linear",Ks="linear",je="srgb";var Ta=7680;var mh=519,gh=512,_h=513,xh=514,hl=515,vh=516,yh=517,ul=518,dl=519,fl=35044,Vo=35048;var pl="300 es",dn=2e3,Ss=2001;function Uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Fu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fu.Float16Array=Float16Array);function Ou(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=js("canvas");return i.style.display="block",i}var uc={},Ms=null;function Qs(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Mh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=Mh(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ae(...i){i=Mh(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kn(...i){let e=i.join(" ");e in uc||(uc[e]=!0,Pe(...i))}function bh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Eh={[Aa]:Aa,[Ca]:La,[Ia]:Ia,[ys]:Pa,[Ra]:Ra,[La]:Ca,[Da]:Da,[Pa]:ys},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dc=1234567,Ys=Math.PI/180,bs=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Oe(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function Bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zu(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function ku(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function Gu(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xu(i,e){return i+Math.random()*(e-i)}function qu(i){return i*(.5-Math.random())}function Yu(i){i!==void 0&&(dc=i);let e=dc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zu(i){return i*Ys}function Ju(i){return i*bs}function $u(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ku(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Dr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ju(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),g=r((n-e)/2),_=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*g,o*c);break;case"YXY":i.set(l*g,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*g,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ho(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gl(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _l(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ho(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xl={DEG2RAD:Ys,RAD2DEG:bs,generateUUID:Pi,clamp:Oe,euclideanModulo:ml,mapLinear:Bu,inverseLerp:zu,lerp:Zs,damp:ku,pingpong:Gu,smoothstep:Vu,smootherstep:Hu,randInt:Wu,randFloat:Xu,randFloatSpread:qu,seededRandom:Yu,degToRad:Zu,radToDeg:Ju,isPowerOfTwo:$u,ceilPowerOfTwo:Ku,floorPowerOfTwo:Dr,setQuaternionFromProperEuler:ju,normalize:_l,denormalize:gl},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],g=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==g||h!==_){let m=l*d+c*g+h*_+f*M;m<0&&(d=-d,g=-g,_=-_,M=-M,m=-m);let p=1-o;if(m<.9995){let E=Math.acos(m),C=Math.sin(E);p=Math.sin(p*E)/C,o=Math.sin(o*E)/C,l=l*p+d*o,c=c*p+g*o,h=h*p+_*o,f=f*p+M*o}else{l=l*p+d*o,c=c*p+g*o,h=h*p+_*o,f=f*p+M*o;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+h*f+l*g-c*d,e[t+1]=l*_+h*d+c*f-o*g,e[t+2]=c*_+h*g+o*d-l*f,e[t+3]=h*_-o*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*g*_,this._y=c*g*f-d*h*_,this._z=c*h*_+d*g*f,this._w=c*h*f-d*g*_;break;case"YXZ":this._x=d*h*f+c*g*_,this._y=c*g*f-d*h*_,this._z=c*h*_-d*g*f,this._w=c*h*f+d*g*_;break;case"ZXY":this._x=d*h*f-c*g*_,this._y=c*g*f+d*h*_,this._z=c*h*_+d*g*f,this._w=c*h*f-d*g*_;break;case"ZYX":this._x=d*h*f-c*g*_,this._y=c*g*f+d*h*_,this._z=c*h*_-d*g*f,this._w=c*h*f+d*g*_;break;case"YZX":this._x=d*h*f+c*g*_,this._y=c*g*f+d*h*_,this._z=c*h*_-d*g*f,this._w=c*h*f-d*g*_;break;case"XZY":this._x=d*h*f-c*g*_,this._y=c*g*f-d*h*_,this._z=c*h*_+d*g*f,this._w=c*h*f+d*g*_;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return u1.copy(this).projectOnVector(e),this.sub(u1)}reflect(e){return this.sub(u1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Oe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},u1=new U,fc=new Hn,De=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],g=n[5],_=n[8],M=s[0],m=s[3],p=s[6],E=s[1],C=s[4],T=s[7],b=s[2],y=s[5],u=s[8];return r[0]=a*M+o*E+l*b,r[3]=a*m+o*C+l*y,r[6]=a*p+o*T+l*u,r[1]=c*M+h*E+f*b,r[4]=c*m+h*C+f*y,r[7]=c*p+h*T+f*u,r[2]=d*M+g*E+_*b,r[5]=d*m+g*C+_*y,r[8]=d*p+g*T+_*u,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,g=c*r-a*l,_=t*f+n*d+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=f*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(d1.makeScale(e,t)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(d1.makeRotation(-e)),this}translate(e,t){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(d1.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},d1=new De,pc=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===je&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===je&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$s]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:je,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var Ze=Qu();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=js("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(f1(s[a].image)):r.push(f1(s[a]))}else r=f1(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function f1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var td=0,p1=new U,Ct=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Ht,a=Yi,o=Pn,l=Zt,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Pi(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(p1).x}get height(){return this.source.getSize(p1).y}get depth(){return this.source.getSize(p1).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=tl;Ct.DEFAULT_ANISOTROPY=1;var $e=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Oe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],_=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,T=(g+1)/2,b=(p+1)/2,y=(h+d)/4,u=(f+M)/4,S=(_+m)/4;return C>T&&C>b?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=y/n,r=u/n):T>b?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=u/r,s=S/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-_)/E,this.y=(f-M)/E,this.z=(d-h)/E,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,d,g,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,g,_,M,m)}set(e,t,n,s,r,a,o,l,c,h,f,d,g,_,M,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=g,p[7]=_,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,g=a*f,_=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=g+_*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,g=l*f,_=c*h,M=c*f;t[0]=d+M*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=g*o-_,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,g=l*f,_=c*h,M=c*f;t[0]=d-M*o,t[4]=-a*f,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,g=a*f,_=o*h,M=o*f;t[0]=l*h,t[4]=_*c-g,t[8]=d*c+M,t[1]=l*f,t[5]=M*c+d,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-d*f,t[8]=_*f+g,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*f+_,t[10]=d-M*f}else if(e.order==="XZY"){let d=a*l,g=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+M,t[5]=a*h,t[9]=g*f-_,t[2]=_*f-g,t[6]=o*h,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),_i.crossVectors(n,Kt),_i.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),_i.crossVectors(n,Kt)),_i.normalize(),Qr.crossVectors(Kt,_i),s[0]=_i.x,s[4]=Qr.x,s[8]=Kt.x,s[1]=_i.y,s[5]=Qr.y,s[9]=Kt.y,s[2]=_i.z,s[6]=Qr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],g=n[13],_=n[2],M=n[6],m=n[10],p=n[14],E=n[3],C=n[7],T=n[11],b=n[15],y=s[0],u=s[4],S=s[8],L=s[12],A=s[1],N=s[5],F=s[9],I=s[13],O=s[2],G=s[6],X=s[10],V=s[14],j=s[3],W=s[7],K=s[11],pe=s[15];return r[0]=a*y+o*A+l*O+c*j,r[4]=a*u+o*N+l*G+c*W,r[8]=a*S+o*F+l*X+c*K,r[12]=a*L+o*I+l*V+c*pe,r[1]=h*y+f*A+d*O+g*j,r[5]=h*u+f*N+d*G+g*W,r[9]=h*S+f*F+d*X+g*K,r[13]=h*L+f*I+d*V+g*pe,r[2]=_*y+M*A+m*O+p*j,r[6]=_*u+M*N+m*G+p*W,r[10]=_*S+M*F+m*X+p*K,r[14]=_*L+M*I+m*V+p*pe,r[3]=E*y+C*A+T*O+b*j,r[7]=E*u+C*N+T*G+b*W,r[11]=E*S+C*F+T*X+b*K,r[15]=E*L+C*I+T*V+b*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],g=e[14],_=e[3],M=e[7],m=e[11],p=e[15],E=l*g-c*d,C=o*g-c*f,T=o*d-l*f,b=a*g-c*h,y=a*d-l*h,u=a*f-o*h;return t*(M*E-m*C+p*T)-n*(_*E-m*b+p*y)+s*(_*C-M*b+p*u)-r*(_*T-M*y+m*u)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],g=e[11],_=e[12],M=e[13],m=e[14],p=e[15],E=t*o-n*a,C=t*l-s*a,T=t*c-r*a,b=n*l-s*o,y=n*c-r*o,u=s*c-r*l,S=h*M-f*_,L=h*m-d*_,A=h*p-g*_,N=f*m-d*M,F=f*p-g*M,I=d*p-g*m,O=E*I-C*F+T*N+b*A-y*L+u*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*I-l*F+c*N)*G,e[1]=(s*F-n*I-r*N)*G,e[2]=(M*u-m*y+p*b)*G,e[3]=(d*y-f*u-g*b)*G,e[4]=(l*A-a*I-c*L)*G,e[5]=(t*I-s*A+r*L)*G,e[6]=(m*T-_*u-p*C)*G,e[7]=(h*u-d*T+g*C)*G,e[8]=(a*F-o*A+c*S)*G,e[9]=(n*A-t*F-r*S)*G,e[10]=(_*y-M*T+p*E)*G,e[11]=(f*T-h*y-g*E)*G,e[12]=(o*L-a*N-l*S)*G,e[13]=(t*N-n*L+s*S)*G,e[14]=(M*C-_*b-m*E)*G,e[15]=(h*b-f*C+d*E)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,g=r*h,_=r*f,M=a*h,m=a*f,p=o*f,E=l*c,C=l*h,T=l*f,b=n.x,y=n.y,u=n.z;return s[0]=(1-(M+p))*b,s[1]=(g+T)*b,s[2]=(_-C)*b,s[3]=0,s[4]=(g-T)*y,s[5]=(1-(d+p))*y,s[6]=(m+E)*y,s[7]=0,s[8]=(_+C)*u,s[9]=(m-E)*u,s[10]=(1-(d+M))*u,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,f=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=dn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),g=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===dn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ss)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=dn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),g=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===dn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ss)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new U,En=new nt,nd=new U(0,0,0),id=new U(1,1,1),_i=new U,Qr=new U,Kt=new U,gc=new nt,_c=new Hn,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _c.setFromEuler(this),this.setFromQuaternion(_c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sd=0,xc=new U,as=new Hn,ti=new nt,ea=new U,Hs=new U,rd=new U,ad=new Hn,vc=new U(1,0,0),yc=new U(0,1,0),Sc=new U(0,0,1),Mc={type:"added"},od={type:"removed"},os={type:"childadded",child:null},m1={type:"childremoved",child:null},g1=!0,_1=!0,tn=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new Hn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new nt},normalMatrix:{value:new De}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=g1,this.matrixWorldAutoUpdate=_1,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(vc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Hs,ea,this.up):ti.lookAt(ea,Hs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),as.setFromRotationMatrix(ti),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ae("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mc),os.child=e,this.dispatchEvent(os),os.child=null):Ae("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(od),m1.child=e,this.dispatchEvent(m1),m1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mc),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),g1}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),g1=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_1}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_1=e}};tn.DEFAULT_UP=new U(0,1,0);var fn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ld={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,n),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},zi={h:0,s:0,l:0};function x1(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=ml(e,1),t=Oe(t,0,1),n=Oe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=x1(a,r,e+1/3),this.g=x1(a,r,e),this.b=x1(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Ze.workingToColorSpace(Ot.copy(this),e),Math.round(Oe(Ot.r*255,0,255))*65536+Math.round(Oe(Ot.g*255,0,255))*256+Math.round(Oe(Ot.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Rt){Ze.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(zi),wn.s===0&&(wn.h=zi.h),zi.s===0&&(zi.h=wn.h);let n=Zs(wn.h,zi.h,t),s=Zs(wn.s,zi.s,t),r=Zs(wn.l,zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Be;Be.NAMES=wh;var tr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tn=new U,ni=new U,v1=new U,ii=new U,ls=new U,cs=new U,bc=new U,y1=new U,S1=new U,M1=new U,b1=new $e,E1=new $e,w1=new $e,nr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),ni.subVectors(n,t),v1.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(ni),l=Tn.dot(v1),c=ni.dot(ni),h=ni.dot(v1),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return b1.setScalar(0),E1.setScalar(0),w1.setScalar(0),b1.fromBufferAttribute(e,t),E1.fromBufferAttribute(e,n),w1.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(b1,r.x),a.addScaledVector(E1,r.y),a.addScaledVector(w1,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),ni.subVectors(e,t),Tn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Tn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),y1.subVectors(e,n);let l=ls.dot(y1),c=cs.dot(y1);if(l<=0&&c<=0)return t.copy(n);S1.subVectors(e,s);let h=ls.dot(S1),f=cs.dot(S1);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ls,a);M1.subVectors(e,r);let g=ls.dot(M1),_=cs.dot(M1);if(_>=0&&g<=_)return t.copy(r);let M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(cs,o);let m=h*_-g*f;if(m<=0&&f-h>=0&&g-_>=0)return bc.subVectors(r,s),o=(f-h)/(f-h+(g-_)),t.copy(s).addScaledVector(bc,o);let p=1/(m+M+d);return a=M*p,o=d*p,t.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ws),na.subVectors(this.max,Ws),hs.subVectors(e.a,Ws),us.subVectors(e.b,Ws),ds.subVectors(e.c,Ws),!T1(cd,hs,us,ds,na)))return!1;xi.subVectors(us,hs),vi.subVectors(ds,us),ki.subVectors(hs,ds);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-ki.z,ki.y,xi.z,0,-xi.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return T1(t,hs,us,ds,na)?(ia.crossVectors(xi,vi),t=[ia.x,ia.y,ia.z],T1(t,hs,us,ds,na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new U,new U,new U,new U,new U,new U,new U,new U],An=new U,ta=new nn,hs=new U,us=new U,ds=new U,xi=new U,vi=new U,ki=new U,Ws=new U,na=new U,ia=new U,Gi=new U,cd=[1,0,0,0,1,0,0,0,1];function T1(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xt=new U,sa=new Ue,hd=0,Vt=class extends Vn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Ho(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_l(e,this.array)}};var ir=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ud=new nn,Xs=new U,A1=new U,pn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(A1.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(A1)),this.expandByPoint(Xs.copy(e.center).sub(A1))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dd=0,un=new nt,R1=new tn,fs=new U,jt=new nn,qs=new nn,On=new U,ra=new U,aa=new U,Yt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return R1.lookAt(e),R1.updateMatrix(),this.applyMatrix4(R1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,jt.min),aa.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(ra.addVectors(jt.min,qs.min),aa.addVectors(jt.max,qs.max),jt.expandByPoint(ra),jt.expandByPoint(aa)):(jt.expandByPoint(qs.min),jt.expandByPoint(qs.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),On.add(fs)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,l[L]=new U;let h=new U,f=new U,d=new U,g=new Ue,_=new Ue,M=new Ue,m=new U,p=new U;function E(L,A,N){c[L]=c[A]=c[N]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,A),M.fromBufferAttribute(r,N),f.sub(h),d.sub(h),_.sub(g),M.sub(g);let F=1/(_.x*M.y-M.x*_.y);isFinite(F)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(F),p.copy(d).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(F),o[L].add(m),o[A].add(m),o[N].add(m),l[L].add(p),l[A].add(p),l[N].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,A=C.length;L<A;++L){let N=C[L],F=N.start,I=N.count;for(let O=F,G=Math.min(e.count,F+I);O<G;O+=3)E(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new U,b=new U,y=new U,u=new U;function S(L){y.fromBufferAttribute(s,L),u.copy(y);let A=o[L];T.copy(A),T.sub(y.multiplyScalar(y.dot(A))).normalize(),T.lengthSq()===0&&(Math.abs(u.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(u,T).normalize()),b.crossVectors(u,A);let F=b.dot(l[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,F)}for(let L=0,A=n.count;L<A;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,g=n.count;d<g;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let d=0,g=e.count;d<g;d+=3){let _=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),g=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let p=0;p<h;p++)d[_++]=c[g++]}return new Vt(d,h,f)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=e(d,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ec(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ec(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ec(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kt=new U,Rn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ho(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_l(e,this.data.array)}},C1=new U,fd=new U,pd=new De,Qt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=C1.subVectors(n,t).cross(fd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(C1),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),s=this.coplanarPoint(C1).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},md=0,Xn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Cs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=q1,this.blendDst=Y1,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new U,I1=new U,oa=new U,la=new U,rr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){I1.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(I1);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oa),o=la.dot(this.direction),l=-la.dot(oa),c=la.lengthSq(),h=Math.abs(1-a*a),f,d,g,_;if(h>0)if(f=a*l-o,d=a*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let M=1/h;f*=M,d*=M,g=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),g=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(I1).addScaledVector(oa,d),g}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,g=e.z-a.z,_=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=n.x-a.x,E=n.y-a.y,C=n.z-a.z,T=Math.abs(l),b=Math.abs(c),y=Math.abs(h),u,S,L,A,N,F,I,O,G,X,V,j;if(T>=b&&T>=y?(L=l,F=f,G=_,j=p,l>=0?(u=c,S=h,A=d,N=g,I=M,O=m,X=E,V=C):(u=h,S=c,A=g,N=d,I=m,O=M,X=C,V=E)):b>=y?(L=c,F=d,G=M,j=E,c>=0?(u=h,S=l,A=g,N=f,I=m,O=_,X=C,V=p):(u=l,S=h,A=f,N=g,I=_,O=m,X=p,V=C)):(L=h,F=g,G=m,j=C,h>=0?(u=l,S=c,A=f,N=d,I=_,O=M,X=p,V=E):(u=c,S=l,A=d,N=f,I=M,O=_,X=E,V=p)),L===0)return null;let W=u/L,K=S/L,pe=1/L,xe=A-W*F,Xe=N-K*F,J=I-W*G,me=O-K*G,ye=X-W*j,Te=V-K*j,ge=ye*me-Te*J,Fe=xe*Te-Xe*ye,gt=J*Xe-me*xe;if(s){if(ge<0||Fe<0||gt<0)return null}else if((ge<0||Fe<0||gt<0)&&(ge>0||Fe>0||gt>0))return null;let Re=ge+Fe+gt;if(Re===0)return null;let Qe=pe*(ge*F+Fe*G+gt*j);return(Re>0?Qe<0:Qe>0)?null:this.at(Qe/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=br,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wc=new nt,Vi=new rr,ca=new pn,Tc=new U,ha=new U,ua=new U,da=new U,Ac=new U,Rc=new U,Cc=new U,fa=new Ue,pa=new Ue,ma=new Ue,P1=new $e,ga=new $e,Ic=new U,_a=new U,ht=class extends tn{constructor(e=new Yt,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ga.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(P1.fromBufferAttribute(a[c],t),o?ga.addScaledVector(P1,f):ga.addScaledVector(P1.sub(n),f))}n.add(ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(ca.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ca,Tc)===null||Vi.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(wc.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let m=d[_],p=a[m.materialIndex],E=Math.max(m.start,g.start),C=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let T=E,b=C;T<b;T+=3){let y=o.getX(T),u=o.getX(T+1),S=o.getX(T+2);s=xa(this,p,e,n,c,h,f,y,u,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let m=_,p=M;m<p;m+=3){let E=o.getX(m),C=o.getX(m+1),T=o.getX(m+2);s=xa(this,a,e,n,c,h,f,E,C,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let m=d[_],p=a[m.materialIndex],E=Math.max(m.start,g.start),C=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let T=E,b=C;T<b;T+=3){let y=T,u=T+1,S=T+2;s=xa(this,p,e,n,c,h,f,y,u,S),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let m=_,p=M;m<p;m+=3){let E=m,C=m+1,T=m+2;s=xa(this,a,e,n,c,h,f,E,C,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gd(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ri,o),l===null)return null;_a.copy(o),_a.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_a);return c<t.near||c>t.far?null:{distance:c,point:_a.clone(),object:i}}function xa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ha),i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,da);let h=gd(i,e,t,n,ha,ua,da,Ic);if(h){let f=new U;nr.getBarycoord(Ic,ha,ua,da,f),s&&(i.getVertexAttribute("uv",o,fa),i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),h.uv=new Ue().addScaledVector(fa,f.x).addScaledVector(pa,f.y).addScaledVector(ma,f.z)),r&&(i.getVertexAttribute("uv1",o,fa),i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),h.uv1=new Ue().addScaledVector(fa,f.x).addScaledVector(pa,f.y).addScaledVector(ma,f.z)),a&&(i.getVertexAttribute("normal",o,Ac),i.getVertexAttribute("normal",l,Rc),i.getVertexAttribute("normal",c,Cc),h.normal=new U().addScaledVector(Ac,f.x).addScaledVector(Rc,f.y).addScaledVector(Cc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};nr.getNormal(ha,ua,da,d.normal),h.face=d,h.barycoord=f}return h}var Ga=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ut,h=ut,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=new pn,_d=new Ue(.5,.5),va=new U,Si=class{constructor(e=new Qt,t=new Qt,n=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],g=r[7],_=r[8],M=r[9],m=r[10],p=r[11],E=r[12],C=r[13],T=r[14],b=r[15];if(s[0].setComponents(c-a,g-h,p-_,b-E).normalize(),s[1].setComponents(c+a,g+h,p+_,b+E).normalize(),s[2].setComponents(c+o,g+f,p+M,b+C).normalize(),s[3].setComponents(c-o,g-f,p-M,b-C).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,g-d,p-m,b-T).normalize();else if(s[4].setComponents(c-l,g-d,p-m,b-T).normalize(),t===dn)s[5].setComponents(c+l,g+d,p+m,b+T).normalize();else if(t===Ss)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=_d.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pc=new nt,Va=class i{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(Pc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ar=class extends Ct{constructor(e=[],t=hi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},or=class extends Ct{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Ct{constructor(e,t,n=Cn,s,r,a,o=ut,l=ut,c,h=Gn,f=1){if(h!==Gn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lr=class extends oi{constructor(e,t=Cn,n=hi,s,r,a=ut,o=ut,l,c=Gn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cr=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},li=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,g=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(f,2));function _(M,m,p,E,C,T,b,y,u,S,L){let A=T/u,N=b/S,F=T/2,I=b/2,O=y/2,G=u+1,X=S+1,V=0,j=0,W=new U;for(let K=0;K<X;K++){let pe=K*N-I;for(let xe=0;xe<G;xe++){let Xe=xe*A-F;W[M]=Xe*E,W[m]=pe*C,W[p]=O,c.push(W.x,W.y,W.z),W[M]=0,W[m]=0,W[p]=y>0?1:-1,h.push(W.x,W.y,W.z),f.push(xe/u),f.push(1-K/S),V+=1}}for(let K=0;K<S;K++)for(let pe=0;pe<u;pe++){let xe=d+pe+G*K,Xe=d+pe+G*(K+1),J=d+(pe+1)+G*(K+1),me=d+(pe+1)+G*K;l.push(xe,Xe,me),l.push(Xe,J,me),j+=6}o.addGroup(g,j,L),g+=j,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],g=[],_=0,M=[],m=n/2,p=0;E(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new pt(f,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(g,2));function E(){let T=new U,b=new U,y=0,u=(t-e)/n;for(let S=0;S<=r;S++){let L=[],A=S/r,N=A*(t-e)+e;for(let F=0;F<=s;F++){let I=F/s,O=I*l+o,G=Math.sin(O),X=Math.cos(O);b.x=N*G,b.y=-A*n+m,b.z=N*X,f.push(b.x,b.y,b.z),T.set(G,u,X).normalize(),d.push(T.x,T.y,T.z),g.push(I,1-A),L.push(_++)}M.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let A=M[L][S],N=M[L+1][S],F=M[L+1][S+1],I=M[L][S+1];(e>0||L!==0)&&(h.push(A,N,I),y+=3),(t>0||L!==r-1)&&(h.push(N,F,I),y+=3)}c.addGroup(p,y,0),p+=y}function C(T){let b=_,y=new Ue,u=new U,S=0,L=T===!0?e:t,A=T===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*A,0),d.push(0,A,0),g.push(.5,.5),_++;let N=_;for(let F=0;F<=s;F++){let O=F/s*l+o,G=Math.cos(O),X=Math.sin(O);u.x=L*X,u.y=m*A,u.z=L*G,f.push(u.x,u.y,u.z),d.push(0,A,0),y.x=G*.5+.5,y.y=X*.5*A+.5,g.push(y.x,y.y),_++}for(let F=0;F<s;F++){let I=b+F,O=N+F;T===!0?h.push(O,O+1,I):h.push(O+1,O,I),S+=3}c.addGroup(p,S,T===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bi=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,g=[],_=[],M=[],m=[];for(let p=0;p<h;p++){let E=p*d-a;for(let C=0;C<c;C++){let T=C*f-r;_.push(T,-E,0),M.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let C=E+c*p,T=E+c*(p+1),b=E+1+c*(p+1),y=E+1+c*p;g.push(C,T,y),g.push(T,b,y)}this.setIndex(g),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hr=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,d=new U,g=[],_=[],M=[],m=[];for(let p=0;p<=n;p++){let E=[],C=p/n,T=a+C*o,b=e*Math.cos(T),y=Math.sqrt(e*e-b*b),u=0;p===0&&a===0?u=.5/t:p===n&&l===Math.PI&&(u=-.5/t);for(let S=0;S<=t;S++){let L=S/t,A=s+L*r;f.x=-y*Math.cos(A),f.y=b,f.z=y*Math.sin(A),_.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),m.push(L+u,1-C),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let C=h[p][E+1],T=h[p][E],b=h[p+1][E],y=h[p+1][E+1];(p!==0||a>0)&&g.push(C,T,y),(p!==n-1||l<Math.PI)&&g.push(T,b,y)}this.setIndex(g),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ur=class extends Yt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new U,r=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],d=f.start,g=f.count;for(let _=d,M=Math.min(o.count,d+g);_<M;_+=3)for(let m=0;m<3;m++){let p=o.getX(_+m),E=o.getX(_+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,E),Lc(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),Lc(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new pt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Lc(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var dr=class extends Xn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Be(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dc(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function Dc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var Nr={clone:Ji,merge:Bt},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new De().fromArray(s.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fr=class extends Xn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=br,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ci=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lr,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=br,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wa=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xa=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:U1,endingEnd:U1}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case F1:r=e,o=2*t-n;break;case O1:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case F1:a=e,l=2*n-t;break;case O1:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(n-t)/(s-t),M=_*_,m=M*_,p=-d*m+2*d*M-d*_,E=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*_+1,C=(-1-g)*m+(1.5+g)*M+.5*_,T=g*m-g*M;for(let b=0;b!==o;++b)r[b]=p*a[h+b]+E*a[c+b]+C*a[l+b]+T*a[f+b];return r}},Ya=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Za=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Ei{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-t)/(s-t),M=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*_;return r}let d=o*2,g=e-1;for(let _=0;_!==o;++_){let M=a[c+_],m=a[l+_],p=g*d+_*2,E=f[p],C=f[p+1],T=e*d+_*2,b=h[T],y=h[T+1],u=Md(n,t,E,b,s);r[_]=Th(u,M,C,y,m)}return r}};function Th(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Md(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Th(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ya(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Fa:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case N1:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return N1}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ya(this.settings)&&(Nc(this.settings.inTangents,e),Nc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ya(this.settings)&&(Uc(this.settings.inTangents,e),Uc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ae("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ae("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ae("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ae("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ou(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ae("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,g=f+n;for(let _=0;_!==n;++_){let M=t[f+_];if(M!==t[d+_]||M!==t[g+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let g=0;g!==n;++g)t[d+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Fa;var wi=class extends sn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Js;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var Ka=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var ja=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends sn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Js;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],_=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new eo,to=class{constructor(e){this.manager=e!==void 0?e:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var L1=new nt,Fc=new U,Oc=new U,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fc),Oc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){L1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(L1,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(L1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new U,Ma=new Hn,Bn=new U,gr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,Ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ma,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sa,Ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ma,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yi=new U,Bc=new Ue,zc=new Ue,Gt=class extends gr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,zc),t.subVectors(zc,Bc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var _r=class extends gr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},B1=class extends no{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new B1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vr=class extends mr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var yr=class extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ai=class extends ka{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var ms=-90,gs=1,As=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Gt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Gt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Gt(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Gt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Gt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},io=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yl="\\[\\]\\.:\\/",bd=new RegExp("["+yl+"]","g"),Sl="[^"+yl+"]",Ed="[^"+yl.replace("\\.","")+"]",wd=/((?:WC+[\/:])*)/.source.replace("WC",Sl),Td=/(WCOD+)?/.source.replace("WCOD",Ed),Ad=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Cd=new RegExp("^"+wd+Td+Ad+Rd+"$"),Id=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],z1=class{constructor(e,t,n){let s=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Cd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Id.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(t.objectIndex)||ba.includes(s)||ba.includes(r)){Ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ae("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=z1;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Om=new Float32Array(1);var kc=new nt,Sr=class{constructor(e,t,n=0,s=1/0){this.ray=new rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ae("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(e,t=!0,n=[]){return k1(e,this,n,t),n.sort(Gc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)k1(e[s],this,n,t);return n.sort(Gc),n}};function Gc(i,e){return i.distance-e.distance}function k1(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)k1(r[a],e,t,!0)}}var G1=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Vc=new U,Ea=new U,_s=new U,xs=new U,D1=new U,Pd=new U,Ld=new U,Mr=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Vc.subVectors(e,this.start),Ea.subVectors(this.end,this.start);let n=Ea.dot(Ea);if(n===0)return 0;let r=Ea.dot(Vc)/n;return t&&(r=Oe(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Pd,n=Ld){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;_s.subVectors(c,o),xs.subVectors(h,l),D1.subVectors(o,l);let f=_s.dot(_s),d=xs.dot(xs),g=xs.dot(D1);if(f<=s&&d<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,a=g/d,a=Oe(a,0,1);else{let _=_s.dot(D1);if(d<=s)a=0,r=Oe(-_/f,0,1);else{let M=_s.dot(xs),m=f*d-M*M;m!==0?r=Oe((M*g-_*d)/m,0,1):r=0,a=(M*r+g)/d,a<0?(a=0,r=Oe(-_/f,0,1)):a>1&&(a=1,r=Oe((M-_)/f,0,1))}}return t.copy(o).addScaledVector(_s,r),n.copy(l).addScaledVector(xs,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ml(i,e,t,n){let s=Dd(n);switch(t){case ol:return i*e;case cl:return i*e/s.components*s.byteLength;case lo:return i*e/s.components*s.byteLength;case Ii:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case ll:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case _o:case vo:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case Ir:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fo:case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pr:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dd(i){switch(i){case Zt:case il:return{byteLength:1,components:1};case Is:case sl:case In:return{byteLength:2,components:1};case ao:case oo:return{byteLength:2,components:4};case Cn:case ro:case xn:return{byteLength:4,components:1};case rl:case al:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ud(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let g=0;for(let _=1;_<d.length;_++){let M=d[g],m=d[_];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++g,d[g]=m)}d.length=g+1;for(let _=0,M=d.length;_<M;_++){let m=d[_];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,n2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,i2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,s2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r2=`#define PI 3.141592653589793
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
} // validated`,a2=`vec3 transformedNormal = objectNormal;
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
#endif`,o2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u2="gl_FragColor = linearToOutputTexel( gl_FragColor );",d2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f2=`#ifdef USE_ENVMAP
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
#endif`,p2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,m2=`#ifdef USE_ENVMAP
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
#endif`,g2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_2=`#ifdef USE_ENVMAP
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
#endif`,x2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,A2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,R2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L2=`PhysicalMaterial material;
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
#endif`,D2=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,N2=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,F2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,B2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X2=`#if defined( USE_POINTS_UV )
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
#endif`,q2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J2=`#if defined( USE_MORPHCOLORS )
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
#endif`,$2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K2=`#ifdef USE_MORPHTARGETS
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
#endif`,j2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rf=`#ifdef USE_NORMALMAP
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
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sf=`float getShadowMask() {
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
}`,Mf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bf=`#ifdef USE_SKINNING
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
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wf=`#ifdef USE_SKINNING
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
#endif`,Tf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Af=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,If=`#ifdef USE_TRANSMISSION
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
#endif`,Pf=`#ifdef USE_TRANSMISSION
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
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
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
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`#include <common>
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
}`,Hf=`#if DEPTH_PACKING == 3200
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
}`,Wf=`#define DISTANCE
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
}`,Xf=`#define DISTANCE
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`uniform float scale;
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
}`,Jf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,Kf=`uniform vec3 diffuse;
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
}`,jf=`#define LAMBERT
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
}`,Qf=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,c0=`#define TOON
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
}`,h0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:zd,alphatest_fragment:kd,alphatest_pars_fragment:Gd,aomap_fragment:Vd,aomap_pars_fragment:Hd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:e2,color_fragment:t2,color_pars_fragment:n2,color_pars_vertex:i2,color_vertex:s2,common:r2,defaultnormal_vertex:a2,displacementmap_pars_vertex:o2,displacementmap_vertex:l2,emissivemap_fragment:c2,emissivemap_pars_fragment:h2,colorspace_fragment:u2,colorspace_pars_fragment:d2,envmap_fragment:f2,envmap_common_pars_fragment:p2,envmap_pars_fragment:m2,envmap_pars_vertex:g2,envmap_physical_pars_fragment:A2,envmap_vertex:_2,fog_vertex:x2,fog_pars_vertex:v2,fog_fragment:y2,fog_pars_fragment:S2,gradientmap_pars_fragment:M2,lightmap_pars_fragment:b2,lights_lambert_fragment:E2,lights_lambert_pars_fragment:w2,lights_pars_begin:T2,lights_toon_fragment:R2,lights_toon_pars_fragment:C2,lights_phong_fragment:I2,lights_phong_pars_fragment:P2,lights_physical_fragment:L2,lights_physical_pars_fragment:D2,lights_fragment_begin:N2,lights_fragment_maps:U2,lights_fragment_end:F2,lightprobes_pars_fragment:O2,logdepthbuf_fragment:B2,logdepthbuf_pars_fragment:z2,logdepthbuf_pars_vertex:k2,logdepthbuf_vertex:G2,map_fragment:V2,map_pars_fragment:H2,map_particle_fragment:W2,map_particle_pars_fragment:X2,metalnessmap_fragment:q2,metalnessmap_pars_fragment:Y2,morphinstance_vertex:Z2,morphcolor_vertex:J2,morphnormal_vertex:$2,morphtarget_pars_vertex:K2,morphtarget_vertex:j2,normal_fragment_begin:Q2,normal_fragment_maps:ef,normal_pars_fragment:tf,normal_pars_vertex:nf,normal_vertex:sf,normalmap_pars_fragment:rf,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:of,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:df,project_vertex:ff,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:_f,shadowmap_pars_fragment:xf,shadowmap_pars_vertex:vf,shadowmap_vertex:yf,shadowmask_pars_fragment:Sf,skinbase_vertex:Mf,skinning_pars_vertex:bf,skinning_vertex:Ef,skinnormal_vertex:wf,specularmap_fragment:Tf,specularmap_pars_fragment:Af,tonemapping_fragment:Rf,tonemapping_pars_fragment:Cf,transmission_fragment:If,transmission_pars_fragment:Pf,uv_pars_fragment:Lf,uv_pars_vertex:Df,uv_vertex:Nf,worldpos_vertex:Uf,background_vert:Ff,background_frag:Of,backgroundCube_vert:Bf,backgroundCube_frag:zf,cube_vert:kf,cube_frag:Gf,depth_vert:Vf,depth_frag:Hf,distance_vert:Wf,distance_frag:Xf,equirect_vert:qf,equirect_frag:Yf,linedashed_vert:Zf,linedashed_frag:Jf,meshbasic_vert:$f,meshbasic_frag:Kf,meshlambert_vert:jf,meshlambert_frag:Qf,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:a0,meshphysical_frag:o0,meshtoon_vert:l0,meshtoon_frag:c0,points_vert:h0,points_frag:u0,shadow_vert:d0,shadow_frag:f0,sprite_vert:p0,sprite_frag:m0},Or=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Xi});r.uniforms.tEquirect.value=t;let a=new ht(s,r),o=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Ht),new As(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new As(1,10,null),this._boxMesh=new ht(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hi||e.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yo(i,e,t){return new Or(i,{minFilter:Yi,generateMipmaps:e,type:In,colorSpace:$s,depthBuffer:t})}function Ls(i,e,t){return new gn({name:i,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:Wt,blending:Xi,depthTest:!1,depthWrite:!1})}function Rh(i){return Ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ch(i){return Ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g0=256,Ih=256,_0=512,wl=class{constructor(e){this._cubeMapGenerator=new qo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Dr(6/r),16),g0),o=Math.min(2*a,Ih),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yo(a,!1,!1),n.texture.minFilter=Ht);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=x0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hi||e.mapping===Ci?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Dr(s),Ih),_0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function x0(){return Ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var he={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Xt={basic:{uniforms:Bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Bt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Bt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Bt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Be(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Bt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Bt([he.points,he.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Bt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Bt([he.common,he.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Bt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Bt([he.sprite,he.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Bt([he.common,he.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Bt([he.lights,he.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};Xt.physical={uniforms:Bt([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var Wo={r:0,b:0,g:0},v0=new nt,$h=new De;$h.set(-1,0,0,0,1,0,0,0,1);function y0(i,e,t,n,s,r){let a=new Be(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,g=new WeakMap,_=null;function M(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let u=y.mapping;(u===hi||u===Ci||u===Er||u===wr)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=e.get(y)}return y}function m(b){let y=b.background,u=g.get(b);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},g.set(b,u));let S=b.backgroundBlurriness;if(u.texture!==y||u.version!==y.pmremVersion||u.blurriness!==S){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new wl(i)),u.renderTarget=_.fromTexture(y,S,u.renderTarget),u.texture!==y&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),y.addEventListener("dispose",u.onTextureDispose),u.texture=y),u.version=y.pmremVersion,u.blurriness=S}return u.renderTarget.texture}function p(b){let y=!1,u=M(b);u===null?C(a,o):u&&u.isColor&&(C(u,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(b,y){let u=M(y);u&&u.isCubeTexture?(c===void 0&&(c=new ht(new li(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Ji(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(y.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($h),c.material.toneMapped=Ze.getTransfer(u.colorSpace)!==je,(h!==u||f!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new ht(new bi(2,2),new gn({name:"BackgroundMaterial",uniforms:Ji(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(u.colorSpace)!==je,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||f!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function C(b,y){b.getRGB(Wo,vl(i)),t.buffers.color.setClear(Wo.r,Wo.g,Wo.b,y,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,C(a,o)},render:p,addToRenderList:E,dispose:T}}function S0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,F,I,O,G){let X=!1,V=f(N,O,I,F);r!==V&&(r=V,c(r.object)),X=g(N,O,I,G),X&&_(N,O,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,T(N,F,I,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,F,I,O){let G=O.wireframe===!0,X=n[F.id];X===void 0&&(X={},n[F.id]=X);let V=N.isInstancedMesh===!0?N.id:0,j=X[V];j===void 0&&(j={},X[V]=j);let W=j[I.id];W===void 0&&(W={},j[I.id]=W);let K=W[G];return K===void 0&&(K=d(l()),W[G]=K),K}function d(N){let F=[],I=[],O=[];for(let G=0;G<t;G++)F[G]=0,I[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:I,attributeDivisors:O,object:N,attributes:{},index:null}}function g(N,F,I,O){let G=r.attributes,X=F.attributes,V=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let pe=G[W],xe=X[W];if(xe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor)),pe===void 0||pe.attribute!==xe||xe&&pe.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function _(N,F,I,O){let G={},X=F.attributes,V=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let pe=X[W];pe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let xe={};xe.attribute=pe,pe&&pe.data&&(xe.data=pe.data),G[W]=xe,V++}r.attributes=G,r.attributesNum=V,r.index=O}function M(){let N=r.newAttributes;for(let F=0,I=N.length;F<I;F++)N[F]=0}function m(N){p(N,0)}function p(N,F){let I=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;I[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),G[N]!==F&&(i.vertexAttribDivisor(N,F),G[N]=F)}function E(){let N=r.newAttributes,F=r.enabledAttributes;for(let I=0,O=F.length;I<O;I++)F[I]!==N[I]&&(i.disableVertexAttribArray(I),F[I]=0)}function C(N,F,I,O,G,X,V){V===!0?i.vertexAttribIPointer(N,F,I,G,X):i.vertexAttribPointer(N,F,I,O,G,X)}function T(N,F,I,O){M();let G=O.attributes,X=I.getAttributes(),V=F.defaultAttributeValues;for(let j in X){let W=X[j];if(W.location>=0){let K=G[j];if(K===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(K=N.instanceColor)),K!==void 0){let pe=K.normalized,xe=K.itemSize,Xe=e.get(K);if(Xe===void 0)continue;let J=Xe.buffer,me=Xe.type,ye=Xe.bytesPerElement,Te=me===i.INT||me===i.UNSIGNED_INT||K.gpuType===ro;if(K.isInterleavedBufferAttribute){let ge=K.data,Fe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,gt=K.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Re=0;Re<W.locationSize;Re++)p(W.location+Re,ge.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Re=0;Re<W.locationSize;Re++)m(W.location+Re);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Re=0;Re<W.locationSize;Re++)C(W.location+Re,xe/W.locationSize,me,pe,Fe*ye,(gt+xe/W.locationSize*Re)*ye,Te)}else{if(K.isInstancedBufferAttribute){for(let ge=0;ge<W.locationSize;ge++)p(W.location+ge,K.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<W.locationSize;ge++)m(W.location+ge);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ge=0;ge<W.locationSize;ge++)C(W.location+ge,xe/W.locationSize,me,pe,xe*ye,xe/W.locationSize*ge*ye,Te)}}else if(V!==void 0){let pe=V[j];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(W.location,pe);break;case 3:i.vertexAttrib3fv(W.location,pe);break;case 4:i.vertexAttrib4fv(W.location,pe);break;default:i.vertexAttrib1fv(W.location,pe)}}}}E()}function b(){L();for(let N in n){let F=n[N];for(let I in F){let O=F[I];for(let G in O){let X=O[G];for(let V in X)h(X[V].object),delete X[V];delete O[G]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let I in F){let O=F[I];for(let G in O){let X=O[G];for(let V in X)h(X[V].object),delete X[V];delete O[G]}}delete n[N.id]}function u(N){for(let F in n){let I=n[F];for(let O in I){let G=I[O];if(G[N.id]===void 0)continue;let X=G[N.id];for(let V in X)h(X[V].object),delete X[V];delete G[N.id]}}}function S(N){for(let F in n){let I=n[F],O=N.isInstancedMesh===!0?N.id:0,G=I[O];if(G!==void 0){for(let X in G){let V=G[X];for(let j in V)h(V[j].object),delete V[j];delete G[X]}delete I[O],Object.keys(I).length===0&&delete n[F]}}}function L(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:u,initAttributes:M,enableAttribute:m,disableUnusedAttributes:E}}function M0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Pn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let S=u===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Zt&&u!==xn&&!S&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:T,maxSamples:b,samples:y}}function E0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qt,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||n!==0||s;return s=d,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,g){let _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,C=E*4,T=p.clippingState||null;l.value=T,T=h(_,d,C,g);for(let b=0;b!==C;++b)T[b]=t[b];p.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,g,_){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let p=g+M*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,T=g;C!==M;++C,T+=4)a.copy(f[C]).applyMatrix4(E,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}var Ph=256,w0=3,T0=20,Kh=256,jh=16,A0=3,R0=new U,C0=new Be,Zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=R0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(C0));let m=new As(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=_,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ph,Dr(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Ci?this._setSize(e.image.length===0?Ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yo(e,!1,!1),n=Math.log2(e)-w0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I0(),this._integrationMaterial=P0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-A0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Kh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=L0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function I0(){return Ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kh}u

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
	`)}function P0(){return Ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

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
	`)}function L0(){return Ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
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
	`)}function D0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Er||g===wr)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new Or(_.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,_=g===Er||g===wr,M=g===hi||g===Ci;if(_||M){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Zo(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let E=d.image;return _&&E&&E.height>0||M&&E&&l(E)?(n===null&&(n=new Zo(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,g){return g===Er?d.mapping=hi:g===wr&&(d.mapping=Ci),d}function l(d){let g=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&g++;return g===_}function c(d){let g=d.target;g.removeEventListener("dispose",c);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(d){let g=d.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function N0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function U0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(_){let M=_.attributes;for(let m in M)e.update(M[m],i.ARRAY_BUFFER)}function f(_){let M=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let E=M!==null?M.count:m.count-1,C=m.count>=65535?sr:ir,T=new C(Math.ceil(E/3)*6,1),b=T.array;if(M!==null){let u=M.array;p=M.version;for(let S=0,L=0;S<E;S+=3){let A=u[S+0],N=u[S+1],F=u[S+2];b[L++]=A,b[L++]=N,b[L++]=N,b[L++]=F,b[L++]=F,b[L++]=A}}else{p=m.version;for(let u=0,S=0;u<E;u+=3){let L=u+0,A=u+1,N=u+2;b[S++]=L,b[S++]=A,b[S++]=A,b[S++]=N,b[S++]=N,b[S++]=L}}T.version=p;let y=r.get(_);y&&e.remove(y),r.set(_,T)}function d(_){let M=r.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&f(_)}else f(_);return r.get(_)}function g(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function F0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let M=0;for(let m=0;m<g;m++)M+=d[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function O0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function B0(i,e,t){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let L=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],C=0;g===!0&&(C=1),_===!0&&(C=2),M===!0&&(C=3);let T=o.attributes.position.count*C,b=1;T>e.maxTextureSize&&(b=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let y=new Float32Array(T*b*4*f),u=new er(y,T,b,f);u.type=xn,u.needsUpdate=!0;let S=C*4;for(let A=0;A<f;A++){let N=m[A],F=p[A],I=E[A],O=T*b*4*A;for(let G=0;G<N.count;G++){let X=G*S;g===!0&&(s.fromBufferAttribute(N,G),y[O+X+0]=s.x,y[O+X+1]=s.y,y[O+X+2]=s.z,y[O+X+3]=0),_===!0&&(s.fromBufferAttribute(F,G),y[O+X+4]=s.x,y[O+X+5]=s.y,y[O+X+6]=s.z,y[O+X+7]=0),M===!0&&(s.fromBufferAttribute(I,G),y[O+X+8]=s.x,y[O+X+9]=s.y,y[O+X+10]=s.z,y[O+X+11]=I.itemSize===4?s.w:1)}}d={count:f,texture:u,size:new Ue(T,b)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function z0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var k0={[Z1]:"LINEAR_TONE_MAPPING",[J1]:"REINHARD_TONE_MAPPING",[$1]:"CINEON_TONE_MAPPING",[K1]:"ACES_FILMIC_TONE_MAPPING",[Q1]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[j1]:"CUSTOM_TONE_MAPPING"};function G0(i,e,t,n,s,r){let a=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Yt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let f=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ht(h,f),g=new _r(-1,1,1,-1,0,1),_=null,M=null,m=!1,p,E=null,C=[],T=!1,b=performance.now();this.setSize=function(y,u){a.setSize(y,u),o!==null&&o.setSize(y,u),l!==null&&l.setSize(y,u);for(let S=0;S<C.length;S++){let L=C[S];L.setSize&&L.setSize(y,u)}},this.setEffects=function(y){C=y,T=C.length>0&&C[0].isRenderPass===!0;let u=a.width,S=a.height;C.length>0&&o===null&&(o=new en(u,S,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new en(u,S,{type:In,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&C.some(A=>A.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new oi(u,S),r===!0&&(c.format=Yn,c.type=Zi)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let A=0;A<C.length;A++){let N=C[A];N.setSize&&N.setSize(u,S),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,u){if(m||y.toneMapping===qn&&C.length===0)return!1;if(E=u,u!==null){let S=u.width,L=u.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return T===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=qn,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=p,m=!0;let u=performance.now(),S=(u-b)/1e3;b=u;let L=a,A=o;for(let N=0;N<C.length;N++){let F=C[N];F.enabled!==!1&&(F.render(y,A,L,S),F.needsSwap!==!1&&(L=A,A=A===o?l:o))}if(_!==y.outputColorSpace||M!==y.toneMapping){_=y.outputColorSpace,M=y.toneMapping,f.defines={},Ze.getTransfer(_)===je&&(f.defines.SRGB_TRANSFER="");let N=k0[M];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(E),y.render(d,g),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Qh=new Ct,eu=new oi(1,1),tu=new lr(1),nu=new er,iu=new za,su=new ar,Lh=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $o(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function V0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Mt(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Mt(t,n)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(St(t,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Mt(t,n)}}function J0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function Q0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ep(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function tp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function Ko(i){return i.version===0&&(i.compareFunction=dl,i.needsUpdate=!0),i}function ip(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(eu):r=Qh,t.setTexture2D(e||r,s)}function sp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||iu,s)}function rp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(tu):r=su,t.setTextureCube(e||r,s)}function ap(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nu,s)}function op(i){switch(i){case 5126:return V0;case 35664:return H0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return K0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return ep;case 36295:return tp;case 36296:return np;case 35678:case 36198:case 36298:case 36306:case 35682:return ip;case 35679:case 36299:case 36307:return sp;case 35680:case 36300:case 36308:case 36293:return rp;case 36289:case 36303:case 36311:case 36292:return ap}}function lp(i,e){i.uniform1fv(this.addr,e)}function cp(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function hp(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function up(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function dp(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fp(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pp(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mp(i,e){i.uniform1iv(this.addr,e)}function gp(i,e){i.uniform2iv(this.addr,e)}function _p(i,e){i.uniform3iv(this.addr,e)}function xp(i,e){i.uniform4iv(this.addr,e)}function vp(i,e){i.uniform1uiv(this.addr,e)}function yp(i,e){i.uniform2uiv(this.addr,e)}function Sp(i,e){i.uniform3uiv(this.addr,e)}function Mp(i,e){i.uniform4uiv(this.addr,e)}function bp(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(eu):a=Qh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ep(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||iu,r[a])}function wp(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(tu):a=su;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Tp(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nu,r[a])}function Ap(i){switch(i){case 5126:return lp;case 35664:return cp;case 35665:return hp;case 35666:return up;case 35674:return dp;case 35675:return fp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return _p;case 35669:case 35673:return xp;case 5125:return vp;case 36294:return yp;case 36295:return Sp;case 36296:return Mp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}var Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=op(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ap(t.type)}},Rl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function Oh(i,e){i.seq.push(e),i.map[e.id]=e}function Rp(i,e,t){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),a=bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Oh(t,c===void 0?new Tl(o,i,e):new Al(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Rl(o),Oh(t,f)),t=f}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Rp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cp=37297,Ip=0;function Pp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zh=new De;function Lp(i){Ze._getMatrix(zh,Ze.workingColorSpace,i);let e=`mat3( ${zh.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pp(i.getShaderSource(e),o)}else return r}function Dp(i,e){let t=Lp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Np={[Z1]:"Linear",[J1]:"Reinhard",[$1]:"Cineon",[K1]:"ACESFilmic",[Q1]:"AgX",[el]:"Neutral",[j1]:"Custom"};function Up(i,e){let t=Np[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new U;function Fp(){Ze.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Op(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Bp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fr(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(kp,Gp)}function Gp(i,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cl(t)}var Vp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(Vp,Hp)}function Hp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Wp={[Wi]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Xp(i){return Wp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qp={[Ci]:"ENVMAP_MODE_REFRACTION"};function Yp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zp={[br]:"ENVMAP_BLENDING_MULTIPLY",[hh]:"ENVMAP_BLENDING_MIX",[uh]:"ENVMAP_BLENDING_ADD"};function Jp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zp[i.combine]||"ENVMAP_BLENDING_NONE"}function $p(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xp(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yp(t),f=Jp(t),d=Op(t),g=Bp(r),_=s.createProgram(),M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Fr).join(`
`),m.length>0&&(m+=`
`)):(M=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),m=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ge.tonemapping_pars_fragment:"",t.toneMapping!==qn?Up("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Dp("linearToOutputTexel",t.outputColorSpace),Fp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=Cl(a),a=Gh(a,t),a=Vh(a,t),o=Cl(o),o=Gh(o,t),o=Vh(o,t),a=Hh(a),o=Hh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+M+a,C=p+m+o,T=Bh(s,s.VERTEX_SHADER,E),b=Bh(s,s.FRAGMENT_SHADER,C);s.attachShader(_,T),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function y(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(b)||"",O=N.trim(),G=F.trim(),X=I.trim(),V=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,b);else{let W=kh(s,T,"vertex"),K=kh(s,b,"fragment");Ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+K)}else O!==""?Pe("WebGLProgram: Program Info Log:",O):(G===""||X==="")&&(j=!1);j&&(A.diagnostics={runnable:V,programLog:O,vertexShader:{log:G,prefix:M},fragmentShader:{log:X,prefix:m}})}s.deleteShader(T),s.deleteShader(b),u=new Ps(s,_),S=zp(s,_)}let u;this.getUniforms=function(){return u===void 0&&y(this),u};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Cp)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ip++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}var Kp=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pl(e),t.set(e,n)),n}},Pl=class{constructor(e){this.id=Kp++,this.code=e,this.usedTimes=0}};function jp(i){return i===Ii||i===Ir||i===Pr}function Qp(i,e,t,n,s,r){let a=new ws,o=new Il,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(u){return l.add(u),u===0?"uv":`uv${u}`}function _(u,S,L,A,N,F){let I=A.fog,O=N.geometry,G=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?A.environment:null,X=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,V=e.get(u.envMap||G,X),j=d[u.type],W=n.precision;u.precision!==null&&(W=n.getMaxPrecision(u.precision),W!==u.precision&&Pe("WebGLProgram.getParameters:",u.precision,"not supported, using",W,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=K!==void 0?K.length:0,xe=0;O.morphAttributes.position!==void 0&&(xe=1),O.morphAttributes.normal!==void 0&&(xe=2),O.morphAttributes.color!==void 0&&(xe=3);let Xe,J,me,ye;if(j){let fe=Xt[j];Xe=fe.vertexShader,J=fe.fragmentShader}else{Xe=u.vertexShader,J=u.fragmentShader;let fe=o.getVertexShaderStage(u),ke=o.getFragmentShaderStage(u);o.update(u,fe,ke),me=fe.id,ye=ke.id}let Te=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Fe=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,Re=!!u.map,Qe=!!u.matcap,at=!!V,qe=at&&V.isPMREMTexture===!0,Tt=!!u.aoMap,dt=!!u.lightMap,on=!!u.bumpMap&&u.wireframe===!1,ot=!!u.normalMap,Sn=!!u.displacementMap,At=!!u.emissiveMap,$t=!!u.metalnessMap,ln=!!u.roughnessMap,cn=u.anisotropy>0,D=u.clearcoat>0,hn=u.diffuseRoughness>0,lt=u.dispersion>0,ct=u.retroreflectivity>0,ae=u.iridescence>0,vt=u.sheen>0,Ce=u.transmission>0,Ne=cn&&!!u.anisotropyMap,w=D&&!!u.clearcoatMap,x=D&&!!u.clearcoatNormalMap,B=D&&!!u.clearcoatRoughnessMap,Q=hn&&!!u.diffuseRoughnessMap,$=ae&&!!u.iridescenceMap,se=ae&&!!u.iridescenceThicknessMap,oe=vt&&!!u.sheenColorMap,Y=vt&&!!u.sheenRoughnessMap,Z=!!u.specularMap,re=!!u.specularColorMap,ve=!!u.specularIntensityMap,R=Ce&&!!u.transmissionMap,q=Ce&&!!u.thicknessMap,ee=!!u.gradientMap,ie=!!u.alphaMap,ue=u.alphaTest>0,de=!!u.alphaHash,Ie=!!u.extensions,te=qn;u.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=i.toneMapping);let ze=qe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ee={shaderID:j,shaderType:u.type,shaderName:u.name,vertexShader:Xe,fragmentShader:J,defines:u.defines,customVertexShaderID:me,customFragmentShaderID:ye,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:W,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&N.instanceColor!==null,instancingMorph:Fe&&N.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Re,matcap:Qe,envMap:at,envMapMode:at&&V.mapping,envMapPMREM:qe,envMapMaxLod:qe?ze.length-1:null,envMapSize:qe?ze[0].width:null,aoMap:Tt,lightMap:dt,bumpMap:on,normalMap:ot,displacementMap:Sn,emissiveMap:At,normalMapObjectSpace:ot&&u.normalMapType===ph,normalMapTangentSpace:ot&&u.normalMapType===Lr,packedNormalMap:ot&&u.normalMapType===Lr&&jp(u.normalMap.format),metalnessMap:$t,roughnessMap:ln,anisotropy:cn,anisotropyMap:Ne,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:B,diffuseRoughness:hn,diffuseRoughnessMap:Q,dispersion:lt,retroreflection:ct,iridescence:ae,iridescenceMap:$,iridescenceThicknessMap:se,sheen:vt,sheenColorMap:oe,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:re,specularIntensityMap:ve,transmission:Ce,transmissionMap:R,thicknessMap:q,gradientMap:ee,opaque:u.transparent===!1&&u.blending===Cs&&u.alphaToCoverage===!1,alphaMap:ie,alphaTest:ue,alphaHash:de,combine:u.combine,mapUv:Re&&g(u.map.channel),aoMapUv:Tt&&g(u.aoMap.channel),lightMapUv:dt&&g(u.lightMap.channel),bumpMapUv:on&&g(u.bumpMap.channel),normalMapUv:ot&&g(u.normalMap.channel),displacementMapUv:Sn&&g(u.displacementMap.channel),emissiveMapUv:At&&g(u.emissiveMap.channel),metalnessMapUv:$t&&g(u.metalnessMap.channel),roughnessMapUv:ln&&g(u.roughnessMap.channel),anisotropyMapUv:Ne&&g(u.anisotropyMap.channel),clearcoatMapUv:w&&g(u.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&g(u.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(u.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(u.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(u.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(u.sheenRoughnessMap.channel),specularMapUv:Z&&g(u.specularMap.channel),specularColorMapUv:re&&g(u.specularColorMap.channel),specularIntensityMapUv:ve&&g(u.specularIntensityMap.channel),transmissionMapUv:R&&g(u.transmissionMap.channel),thicknessMapUv:q&&g(u.thicknessMap.channel),alphaMapUv:ie&&g(u.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ot||cn),vertexNormals:!!O.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Re||ie),fog:!!I,useFog:u.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||O.attributes.normal===void 0&&ot===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Re&&u.map.isVideoTexture===!0&&Ze.getTransfer(u.map.colorSpace)===je,decodeVideoTextureEmissive:At&&u.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(u.emissiveMap.colorSpace)===je,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===_n,flipSided:u.side===Wt,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ie&&u.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&u.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function M(u){let S=[];if(u.shaderID?S.push(u.shaderID):(S.push(u.customVertexShaderID),S.push(u.customFragmentShaderID)),u.defines!==void 0)for(let L in u.defines)S.push(L),S.push(u.defines[L]);return u.isRawShaderMaterial===!1&&(m(S,u),p(S,u)),S.push(u.customProgramCacheKey),S.join()}function m(u,S){u.push(S.precision),u.push(S.outputColorSpace),u.push(S.envMapMode),u.push(S.envMapPMREM),u.push(S.envMapMaxLod),u.push(S.envMapSize),u.push(S.mapUv),u.push(S.alphaMapUv),u.push(S.lightMapUv),u.push(S.aoMapUv),u.push(S.bumpMapUv),u.push(S.normalMapUv),u.push(S.displacementMapUv),u.push(S.emissiveMapUv),u.push(S.metalnessMapUv),u.push(S.roughnessMapUv),u.push(S.anisotropyMapUv),u.push(S.clearcoatMapUv),u.push(S.clearcoatNormalMapUv),u.push(S.clearcoatRoughnessMapUv),u.push(S.diffuseRoughnessMapUv),u.push(S.iridescenceMapUv),u.push(S.iridescenceThicknessMapUv),u.push(S.sheenColorMapUv),u.push(S.sheenRoughnessMapUv),u.push(S.specularMapUv),u.push(S.specularColorMapUv),u.push(S.specularIntensityMapUv),u.push(S.transmissionMapUv),u.push(S.thicknessMapUv),u.push(S.combine),u.push(S.fogExp2),u.push(S.sizeAttenuation),u.push(S.morphTargetsCount),u.push(S.numSunLights),u.push(S.numDirLights),u.push(S.numPointLights),u.push(S.numSpotLights),u.push(S.numSpotLightMaps),u.push(S.numHemiLights),u.push(S.numRectAreaLights),u.push(S.numSunLightShadows),u.push(S.numDirLightShadows),u.push(S.numPointLightShadows),u.push(S.numSpotLightShadows),u.push(S.numSpotLightShadowsWithMaps),u.push(S.numLightProbeGrids),u.push(S.shadowMapType),u.push(S.toneMapping),u.push(S.numClippingPlanes),u.push(S.numClipIntersection),u.push(S.depthPacking)}function p(u,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function E(u){let S=d[u.type],L;if(S){let A=Xt[S];L=Nr.clone(A.uniforms)}else L=u.uniforms;return L}function C(u,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new $p(i,S,u,s),c.push(L),h.set(S,L)),L}function T(u){if(--u.usedTimes===0){let S=c.indexOf(u);c[S]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function b(u){o.remove(u)}function y(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:E,acquireProgram:C,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:y}}function em(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,_,M,m,p){let E=i[e];return E===void 0?(E={id:d.id,object:d,geometry:g,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:p},i[e]=E):(E.id=d.id,E.object=d,E.geometry=g,E.material=_,E.materialVariant=a(d),E.groupOrder=M,E.renderOrder=d.renderOrder,E.z=m,E.group=p),e++,E}function l(d,g,_,M,m,p,E){E.reversedDepth===!0&&(m=-m);let C=o(d,g,_,M,m,p);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):t.push(C)}function c(d,g,_,M,m,p){let E=o(d,g,_,M,m,p);_.transmission>0?n.unshift(E):_.transparent===!0?s.unshift(E):t.unshift(E)}function h(d,g){t.length>1&&t.sort(d||tm),n.length>1&&n.sort(g||Xh),s.length>1&&s.sort(g||Xh)}function f(){for(let d=e,g=i.length;d<g;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function nm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function im(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function sm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rm=0;function am(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function om(i){let e=new im,t=sm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new nt,a=new nt;function o(c){let h=0,f=0,d=0,g=0,_=0,M=0,m=0,p=0,E=0,C=0,T=0,b=0,y=0,u=0,S=0,L=0;c.sort(am);for(let N=0,F=c.length;N<F;N++){let I=c[N],O=I.color,G=I.intensity,X=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ii?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*G,f+=O.g*G,d+=O.b*G;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=V;let pe=W.getViewportCount();for(let xe=0;xe<pe;xe++)n.sunShadowMatrix[M+xe]=W.getMatrix(xe),n.sunShadowCascade[M+xe]=W._cascadeData[xe];M+=pe,_++}n.sun[g]=j,g++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=j,m++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(O).multiplyScalar(G),j.distance=X,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[E]=j;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[E]=W.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[E]=K,n.spotShadowMap[E]=V,u++}E++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(O).multiplyScalar(G),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[C]=j,C++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=I.shadow.matrix,y++}n.point[p]=j,p++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(G),j.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[T]=j,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.sunLength!==g||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==E||A.rectAreaLength!==C||A.hemiLength!==T||A.numSunShadows!==_||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==u||A.numSpotMaps!==S)&&(n.sun.length=g,n.directional.length=m,n.spot.length=E,n.rectArea.length=C,n.point.length=p,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,A.sunLength=g,A.directionalLength=m,A.pointLength=p,A.spotLength=E,A.rectAreaLength=C,A.hemiLength=T,A.numSunShadows=_,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=u,A.numSpotMaps=S,n.version=rm++)}function l(c,h){let f=0,d=0,g=0,_=0,M=0,m=0,p=h.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let T=c[E];if(T.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(p),f++}else if(T.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(T.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),_++}else if(T.isRectAreaLight){let b=n.rectArea[M];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),M++}else if(T.isPointLight){let b=n.point[g];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(p),g++}else if(T.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Yh(i){let e=new om(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yh(i),e.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var cm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hm=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,um=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],dm=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Zh=new nt,Ur=new U,El=new U;function fm(i,e,t){let n=new Si,s=new Ue,r=new Ue,a=new $e,o=new Wa,l=new Xa,c={},h=t.maxTextureSize,f={[Ri]:Wt,[Wt]:Ri,[_n]:_n},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:cm,fragmentShader:hm}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new Yt;_.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ht(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wi;let p=this.type;this.render=function(y,u,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Xc&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wi);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Xi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let I=p!==this.type;I&&u.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=y.length;O<G;O++){let X=y[O],V=X.shadow;if(V===void 0){Pe("WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Rs){if(X.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new en(s.x,s.y,{format:Ii,type:In,minFilter:Ht,magFilter:Ht,generateMipmaps:!1}),V.map.texture.name=X.name+".shadowMap",V.map.depthTexture=new oi(s.x,s.y,xn),V.map.depthTexture.name=X.name+".shadowMapDepth",V.map.depthTexture.format=Gn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut}else X.isPointLight?(V.map=new Or(s.x),V.map.depthTexture=new lr(s.x,Cn)):(V.map=new en(s.x,s.y),V.map.depthTexture=new oi(s.x,s.y,Cn)),V.map.depthTexture.name=X.name+".shadowMap",V.map.depthTexture.format=Gn,this.type===Wi?(V.map.depthTexture.compareFunction=W?ul:hl,V.map.depthTexture.minFilter=Ht,V.map.depthTexture.magFilter=Ht):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ut,V.map.depthTexture.magFilter=ut);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let K=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();X.isPointLight!==!0&&V.updateMatrices(X,S);let pe=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let xe=0;xe<K;xe++){let Xe=V.getCamera(xe);if(X.isPointLight){let J=V.camera,me=V.matrix,ye=X.distance||J.far;ye!==J.far&&(J.far=ye,J.updateProjectionMatrix()),Ur.setFromMatrixPosition(X.matrixWorld),J.position.copy(Ur),El.copy(J.position),El.add(um[xe]),J.up.copy(dm[xe]),J.lookAt(El),J.updateMatrixWorld(),me.makeTranslation(-Ur.x,-Ur.y,-Ur.z),Zh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Zh,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(V.map),i.clear());let J=V.getViewport(xe);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),F.viewport(a)}n=V.getFrustum(xe),T(u,S,Xe,X,pe,this.type)}V.isPointLightShadow!==!0&&this.type===Rs&&E(V,S),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,A,N)};function E(y,u){let S=e.update(M);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new en(s.x,s.y,{format:Ii,type:In}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(u,null,S,d,M,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(u,null,S,g,M,null)}function C(y,u,S,L){let A=null,N=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let F=A.uuid,I=u.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[I];G===void 0&&(G=A.clone(),O[I]=G,u.addEventListener("dispose",b)),A=G}if(A.visible=u.visible,A.wireframe=u.wireframe,L===Rs?A.side=u.shadowSide!==null?u.shadowSide:u.side:A.side=u.shadowSide!==null?u.shadowSide:f[u.side],A.alphaMap=u.alphaMap,A.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,A.map=u.map,A.clipShadows=u.clipShadows,A.clippingPlanes=u.clippingPlanes,A.clipIntersection=u.clipIntersection,A.displacementMap=u.displacementMap,A.displacementScale=u.displacementScale,A.displacementBias=u.displacementBias,A.wireframeLinewidth=u.wireframeLinewidth,A.linewidth=u.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=i.properties.get(A);F.light=S}return A}function T(y,u,S,L,A,N){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Rs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let O=e.update(y),G=y.material;if(Array.isArray(G)){let X=O.groups;for(let V=0,j=X.length;V<j;V++){let W=X[V],K=G[W.materialIndex];if(K&&K.visible){let pe=C(y,K,L,N);y.onBeforeShadow(i,y,u,S,O,pe,W),i.renderBufferDirect(S,null,O,pe,y,W),y.onAfterShadow(i,y,u,S,O,pe,W)}}}else if(G.visible){let X=C(y,G,L,N);y.onBeforeShadow(i,y,u,S,O,X,null),i.renderBufferDirect(S,null,O,X,y,null),y.onAfterShadow(i,y,u,S,O,X,null)}}let I=y.children;for(let O=0,G=I.length;O<G;O++)T(I[O],u,S,L,A,N)}function b(y){y.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],A=y.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function pm(i,e){function t(){let R=!1,q=new $e,ee=null,ie=new $e(0,0,0,0);return{setMask:function(ue){ee!==ue&&!R&&(i.colorMask(ue,ue,ue,ue),ee=ue)},setLocked:function(ue){R=ue},setClear:function(ue,de,Ie,te,ze){ze===!0&&(ue*=te,de*=te,Ie*=te),q.set(ue,de,Ie,te),ie.equals(q)===!1&&(i.clearColor(ue,de,Ie,te),ie.copy(q))},reset:function(){R=!1,ee=null,ie.set(-1,0,0,0)}}}function n(){let R=!1,q=!1,ee=null,ie=null,ue=null;return{setReversed:function(de){if(q!==de){let Ie=e.get("EXT_clip_control");de?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),q=de;let te=ue;ue=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(de){de?ge(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(de){ee!==de&&!R&&(i.depthMask(de),ee=de)},setFunc:function(de){if(q&&(de=Eh[de]),ie!==de){switch(de){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=de}},setLocked:function(de){R=de},setClear:function(de){ue!==de&&(ue=de,q&&(de=1-de),i.clearDepth(de))},reset:function(){R=!1,ee=null,ie=null,ue=null,q=!1}}}function s(){let R=!1,q=null,ee=null,ie=null,ue=null,de=null,Ie=null,te=null,ze=null;return{setTest:function(Ee){R||(Ee?ge(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ee){q!==Ee&&!R&&(i.stencilMask(Ee),q=Ee)},setFunc:function(Ee,fe,ke){(ee!==Ee||ie!==fe||ue!==ke)&&(i.stencilFunc(Ee,fe,ke),ee=Ee,ie=fe,ue=ke)},setOp:function(Ee,fe,ke){(de!==Ee||Ie!==fe||te!==ke)&&(i.stencilOp(Ee,fe,ke),de=Ee,Ie=fe,te=ke)},setLocked:function(Ee){R=Ee},setClear:function(Ee){ze!==Ee&&(i.clearStencil(Ee),ze=Ee)},reset:function(){R=!1,q=null,ee=null,ie=null,ue=null,de=null,Ie=null,te=null,ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},g=new WeakMap,_=[],M=null,m=!1,p=null,E=null,C=null,T=null,b=null,y=null,u=null,S=new Be(0,0,0),L=0,A=!1,N=null,F=null,I=null,O=null,G=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=j>=2);let K=null,pe={},xe=i.getParameter(i.SCISSOR_BOX),Xe=i.getParameter(i.VIEWPORT),J=new $e().fromArray(xe),me=new $e().fromArray(Xe);function ye(R,q,ee,ie){let ue=new Uint8Array(4),de=i.createTexture();i.bindTexture(R,de),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ee;Ie++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(q+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return de}let Te={};Te[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(ys),ot(!1),Sn(V1),ge(i.CULL_FACE),dt(Xi);function ge(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Fe(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function gt(R,q){return R===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===q&&d[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),d[i.DRAW_FRAMEBUFFER]=q,d[i.READ_FRAMEBUFFER]=q,!0):d[R]===q?!1:(i.bindFramebuffer(R,q),d[R]=q,!0)}function Re(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),d[R]||null}function Qe(R,q){let ee=_,ie=!1;if(R){ee=g.get(q),ee===void 0&&(ee=[],g.set(q,ee));let ue=R.textures;if(ee.length!==ue.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ie=ue.length;de<Ie;de++)ee[de]=i.COLOR_ATTACHMENT0+de;ee.length=ue.length,ie=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ie=!0);ie&&i.drawBuffers(ee)}function at(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let qe={[qi]:i.FUNC_ADD,[Yc]:i.FUNC_SUBTRACT,[Zc]:i.FUNC_REVERSE_SUBTRACT};qe[Jc]=i.MIN,qe[$c]=i.MAX;let Tt={[Kc]:i.ZERO,[jc]:i.ONE,[Qc]:i.SRC_COLOR,[q1]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[Y1]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(R,q,ee,ie,ue,de,Ie,te,ze,Ee){if(R===Xi){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),R!==qc){if(R!==p||Ee!==A){if((E!==qi||b!==qi)&&(i.blendEquation(i.FUNC_ADD),E=qi,b=qi),Ee)switch(R){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case H1:i.blendFunc(i.ONE,i.ONE);break;case W1:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case X1:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ae("WebGLState: Invalid blending: ",R);break}else switch(R){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case H1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case W1:Ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case X1:Ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ae("WebGLState: Invalid blending: ",R);break}C=null,T=null,y=null,u=null,S.set(0,0,0),L=0,p=R,A=Ee}return}ue=ue||q,de=de||ee,Ie=Ie||ie,(q!==E||ue!==b)&&(i.blendEquationSeparate(qe[q],qe[ue]),E=q,b=ue),(ee!==C||ie!==T||de!==y||Ie!==u)&&(i.blendFuncSeparate(Tt[ee],Tt[ie],Tt[de],Tt[Ie]),C=ee,T=ie,y=de,u=Ie),(te.equals(S)===!1||ze!==L)&&(i.blendColor(te.r,te.g,te.b,ze),S.copy(te),L=ze),p=R,A=!1}function on(R,q){R.side===_n?Fe(i.CULL_FACE):ge(i.CULL_FACE);let ee=R.side===Wt;q&&(ee=!ee),ot(ee),R.blending===Cs&&R.transparent===!1?dt(Xi):dt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ie=R.stencilWrite;o.setTest(ie),ie&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),$t(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function Sn(R){R!==Hc?(ge(i.CULL_FACE),R!==F&&(R===V1?i.cullFace(i.BACK):R===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),F=R}function At(R){R!==I&&(V&&i.lineWidth(R),I=R)}function $t(R,q,ee){R?(ge(i.POLYGON_OFFSET_FILL),(O!==q||G!==ee)&&(O=q,G=ee,a.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):Fe(i.POLYGON_OFFSET_FILL)}function ln(R){R?ge(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function cn(R){R===void 0&&(R=i.TEXTURE0+X-1),K!==R&&(i.activeTexture(R),K=R)}function D(R,q,ee){ee===void 0&&(K===null?ee=i.TEXTURE0+X-1:ee=K);let ie=pe[ee];ie===void 0&&(ie={type:void 0,texture:void 0},pe[ee]=ie),(ie.type!==R||ie.texture!==q)&&(K!==ee&&(i.activeTexture(ee),K=ee),i.bindTexture(R,q||Te[R]),ie.type=R,ie.texture=q)}function hn(){let R=pe[K];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(R){Ae("WebGLState:",R)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(R){Ae("WebGLState:",R)}}function ae(){try{i.texSubImage2D(...arguments)}catch(R){Ae("WebGLState:",R)}}function vt(){try{i.texSubImage3D(...arguments)}catch(R){Ae("WebGLState:",R)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ae("WebGLState:",R)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ae("WebGLState:",R)}}function w(){try{i.texStorage2D(...arguments)}catch(R){Ae("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){Ae("WebGLState:",R)}}function B(){try{i.texImage2D(...arguments)}catch(R){Ae("WebGLState:",R)}}function Q(){try{i.texImage3D(...arguments)}catch(R){Ae("WebGLState:",R)}}function $(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function se(R,q){f[R]!==q&&(i.pixelStorei(R,q),f[R]=q)}function oe(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function Y(R){me.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),me.copy(R))}function Z(R,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ie=ee.get(R);ie===void 0&&(ie=i.getUniformBlockIndex(q,R.name),i.uniformBlockBinding(q,ie,ie),ee.set(R,ie))}function re(R,q,ee){let ue=c.get(q).get(R);l[ue]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,ee),l[ue]=ee)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,pe={},d={},l={},g=new WeakMap,_=[],M=null,m=!1,p=null,E=null,C=null,T=null,b=null,y=null,u=null,S=new Be(0,0,0),L=0,A=!1,N=null,F=null,I=null,O=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Fe,bindFramebuffer:gt,getBoundFramebuffer:Re,drawBuffers:Qe,useProgram:at,setBlending:dt,setMaterial:on,setFlipSided:ot,setCullFace:Sn,setLineWidth:At,setPolygonOffset:$t,setScissorTest:ln,activeTexture:cn,bindTexture:D,unbindTexture:hn,compressedTexImage2D:lt,compressedTexImage3D:ct,texImage2D:B,texImage3D:Q,pixelStorei:se,getParameter:$,updateUBOMapping:Z,uniformBlockBinding:re,texStorage2D:w,texStorage3D:x,texSubImage2D:ae,texSubImage3D:vt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ne,scissor:oe,viewport:Y,reset:ve}}function mm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,h=new WeakMap,f=new Set,d,g=new WeakMap,_=new Set,M=new FinalizationRegistry(w=>_.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):js("canvas")}function E(w,x,B){let Q=1,$=Ne(w);if(($.width>B||$.height>B)&&(Q=B/Math.max($.width,$.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let se=Math.floor(Q*$.width),oe=Math.floor(Q*$.height);d===void 0&&(d=p(se,oe));let Y=x?p(se,oe):d;return Y.width=se,Y.height=oe,Y.getContext("2d").drawImage(w,0,0,se,oe),Pe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+se+"x"+oe+")."),Y}else return"data"in w&&Pe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function C(w){return w.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){i.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,x,B,Q,$,se=!1){if(w!==null){if(i[w]!==void 0)return i[w];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let oe;Q&&(oe=e.get("EXT_texture_norm16"),oe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&oe&&(Y=oe.R16_EXT),B===i.SHORT&&oe&&(Y=oe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&oe&&(Y=oe.RG16_EXT),B===i.SHORT&&oe&&(Y=oe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&(B===i.UNSIGNED_SHORT&&oe&&(Y=oe.RGB16_EXT),B===i.SHORT&&oe&&(Y=oe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),x===i.RGBA){let Z=se?Ks:Ze.getTransfer($);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Z===je?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&oe&&(Y=oe.RGBA16_EXT),B===i.SHORT&&oe&&(Y=oe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function u(w,x){let B;return w?x===null||x===Cn||x===Zi?B=i.DEPTH24_STENCIL8:x===xn?B=i.DEPTH32F_STENCIL8:x===Is&&(B=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Cn||x===Zi?B=i.DEPTH_COMPONENT24:x===xn?B=i.DEPTH_COMPONENT32F:x===Is&&(B=i.DEPTH_COMPONENT16),B}function S(w,x){return C(w)===!0||w.isFramebufferTexture&&w.minFilter!==ut&&w.minFilter!==Ht?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function L(w){let x=new WeakRef(w);n.get(w).__ref=x,_.add(x),M.register(w,x,x)}function A(w){let x=n.get(w).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function N(w){I(w.target)}function F(w){O(w.target)}function I(w){w.removeEventListener("dispose",N),A(w),X(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&f.delete(w)}function O(w){w.removeEventListener("dispose",F),A(w),j(w)}function G(){for(let w of _){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):I(x))}_.clear(),f.clear()}function X(w){let x=n.get(w);if(x.__webglInit===void 0)return;let B=w.source,Q=g.get(B);if(Q){let $=Q[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(w),Object.keys(Q).length===0&&g.delete(B)}n.remove(w)}function V(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let B=w.source,Q=g.get(B);delete Q[x.__cacheKey],a.memory.textures--}function j(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&I(B),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let se=0;se<x.__webglFramebuffer[$].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[$][se]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Q=w.textures;for(let $=0,se=Q.length;$<se;$++){let oe=n.get(Q[$]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(Q[$])}n.remove(w)}let W=0;function K(){W=0}function pe(){return W}function xe(w){W=w}function Xe(){let w=W;return w>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function J(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function me(w,x){let B=n.get(w);if(w.isVideoTexture&&vt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let Q=w.image;if(Q===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(B,w,x);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function ye(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){dt(B,w,x);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function Te(w,x){let B=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){dt(B,w,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function ge(w,x){let B=n.get(w);if(w.version>0&&B.__version!==w.version){on(B,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let Fe={[Na]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},gt={[ut]:i.NEAREST,[so]:i.NEAREST_MIPMAP_NEAREST,[nl]:i.NEAREST_MIPMAP_LINEAR,[Ht]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Re={[gh]:i.NEVER,[dl]:i.ALWAYS,[_h]:i.LESS,[hl]:i.LEQUAL,[xh]:i.EQUAL,[ul]:i.GEQUAL,[vh]:i.GREATER,[yh]:i.NOTEQUAL};function Qe(w,x){let B=x.magFilter,Q=x.minFilter;if(x.type===xn&&x.format!==Gn&&x.format!==Yn&&e.has("OES_texture_float_linear")===!1&&((B!==ut||Q!==ut&&Q!==so)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ut,Q=Q!==ut&&Q!==Ht&&x.mipmaps.length>0?so:ut),i.texParameteri(w,i.TEXTURE_WRAP_S,Fe[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Fe[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Fe[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,gt[B]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,gt[Q]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Re[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ut||x.minFilter!==nl&&x.minFilter!==Yi||x.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function at(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",N),L(x));let Q=x.source,$=g.get(Q);$===void 0&&($={},g.set(Q,$));let se=J(x);if(se!==w.__cacheKey){$[se]===void 0&&($[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),$[se].usedTimes++;let oe=$[w.__cacheKey];oe!==void 0&&($[w.__cacheKey].usedTimes--,oe.usedTimes===0&&V(x)),w.__cacheKey=se,w.__webglTexture=$[se].texture}return B}function qe(w,x,B){return Math.floor(Math.floor(w/B)/x)}function Tt(w,x,B,Q){let se=w.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,Q,x.data);else{se.sort((ve,R)=>ve.start-R.start);let oe=0;for(let ve=1;ve<se.length;ve++){let R=se[oe],q=se[ve],ee=R.start+R.count,ie=qe(q.start,x.width,4),ue=qe(R.start,x.width,4);q.start<=ee+1&&ie===ue&&qe(q.start+q.count-1,x.width,4)===ie?R.count=Math.max(R.count,q.start+q.count-R.start):(++oe,se[oe]=q)}se.length=oe+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ve=0,R=se.length;ve<R;ve++){let q=se[ve],ee=Math.floor(q.start/4),ie=Math.ceil(q.count/4),ue=ee%x.width,de=Math.floor(ee/x.width),Ie=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,ue,de,Ie,te,B,Q,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function dt(w,x,B){let Q=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=i.TEXTURE_3D);let $=at(w,x),se=x.source;t.bindTexture(Q,w.__webglTexture,i.TEXTURE0+B);let oe=n.get(se);if(se.version!==oe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let te=Ze.getPrimaries(Ze.workingColorSpace),ze=x.colorSpace===ui?null:Ze.getPrimaries(x.colorSpace),Ee=x.colorSpace===ui||te===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=E(x.image,!1,s.maxTextureSize);Z=Ce(x,Z);let re=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),R=y(x.internalFormat,re,ve,x.normalized,x.colorSpace,x.isVideoTexture);Qe(Q,x);let q,ee=x.mipmaps,ie=x.isVideoTexture!==!0,ue=oe.__version===void 0||$===!0,de=se.dataReady,Ie=S(x,Z);if(x.isDepthTexture)R=u(x.format===Yn,x.type),ue&&(ie?t.texStorage2D(i.TEXTURE_2D,1,R,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,R,Z.width,Z.height,0,re,ve,null));else if(x.isDataTexture)if(ee.length>0){ie&&ue&&t.texStorage2D(i.TEXTURE_2D,Ie,R,ee[0].width,ee[0].height);for(let te=0,ze=ee.length;te<ze;te++)q=ee[te],ie?de&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,ve,q.data):t.texImage2D(i.TEXTURE_2D,te,R,q.width,q.height,0,re,ve,q.data);x.generateMipmaps=!1}else ie?(ue&&t.texStorage2D(i.TEXTURE_2D,Ie,R,Z.width,Z.height),de&&Tt(x,Z,re,ve)):t.texImage2D(i.TEXTURE_2D,0,R,Z.width,Z.height,0,re,ve,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,R,ee[0].width,ee[0].height,Z.depth);for(let te=0,ze=ee.length;te<ze;te++)if(q=ee[te],x.format!==Pn)if(re!==null)if(ie){if(de)if(x.layerUpdates.size>0){let Ee=Ml(q.width,q.height,x.format,x.type);for(let fe of x.layerUpdates){let ke=q.data.subarray(fe*Ee/q.data.BYTES_PER_ELEMENT,(fe+1)*Ee/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,fe,q.width,q.height,1,re,ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,re,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,R,q.width,q.height,Z.depth,0,q.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,Z.depth,re,ve,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,R,q.width,q.height,Z.depth,0,re,ve,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&ue&&t.texStorage2D(i.TEXTURE_2D,Ie,R,ee[0].width,ee[0].height);for(let te=0,ze=ee.length;te<ze;te++)q=ee[te],x.format!==Pn?re!==null?ie?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,R,q.width,q.height,0,q.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?de&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,ve,q.data):t.texImage2D(i.TEXTURE_2D,te,R,q.width,q.height,0,re,ve,q.data)}else if(x.isDataArrayTexture)if(ie){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,R,Z.width,Z.height,Z.depth),de)if(x.layerUpdates.size>0){let te=Ml(Z.width,Z.height,x.format,x.type);for(let ze of x.layerUpdates){let Ee=Z.data.subarray(ze*te/Z.data.BYTES_PER_ELEMENT,(ze+1)*te/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,Z.width,Z.height,1,re,ve,Ee)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,re,ve,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,Z.width,Z.height,Z.depth,0,re,ve,Z.data);else if(x.isData3DTexture)ie?(ue&&t.texStorage3D(i.TEXTURE_3D,Ie,R,Z.width,Z.height,Z.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,re,ve,Z.data)):t.texImage3D(i.TEXTURE_3D,0,R,Z.width,Z.height,Z.depth,0,re,ve,Z.data);else if(x.isFramebufferTexture){if(ue)if(ie)t.texStorage2D(i.TEXTURE_2D,Ie,R,Z.width,Z.height);else{let te=Z.width,ze=Z.height;for(let Ee=0;Ee<Ie;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,R,te,ze,0,re,ve,null),te>>=1,ze>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==te){te.appendChild(Z),f.add(x),te.onpaint=ke=>{let _t=ke.changedElements;for(let Mn of f)_t.includes(Mn.image)&&(Mn.needsUpdate=!0)},te.requestPaint();return}let ze;try{ze=te.getElementImageDefaultSize(Z)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;te.requestPaint();return}let Ee=Math.ceil(ze.width),fe=Math.ceil(ze.height);if(Ee===0||fe===0)return;(ue||w.__width!==Ee||w.__height!==fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,fe,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Ee,w.__height=fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Ee,height:fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ie&&ue){let te=Ne(ee[0]);t.texStorage2D(i.TEXTURE_2D,Ie,R,te.width,te.height)}for(let te=0,ze=ee.length;te<ze;te++)q=ee[te],ie?de&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,ve,q):t.texImage2D(i.TEXTURE_2D,te,R,re,ve,q);x.generateMipmaps=!1}else if(ie){if(ue){let te=Ne(Z);t.texStorage2D(i.TEXTURE_2D,Ie,R,te.width,te.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ve,Z)}else t.texImage2D(i.TEXTURE_2D,0,R,re,ve,Z);C(x)&&x.mipmapsAutoUpdate===!0&&T(Q),oe.__version=se.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function on(w,x,B){if(x.image.length!==6)return;let Q=at(w,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+B);let se=n.get($);if($.version!==se.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let oe=Ze.getPrimaries(Ze.workingColorSpace),Y=x.colorSpace===ui?null:Ze.getPrimaries(x.colorSpace),Z=x.colorSpace===ui||oe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let re=x.isCompressedTexture||x.image[0].isCompressedTexture,ve=x.image[0]&&x.image[0].isDataTexture,R=[];for(let fe=0;fe<6;fe++)!re&&!ve?R[fe]=E(x.image[fe],!0,s.maxCubemapSize):R[fe]=ve?x.image[fe].image:x.image[fe],R[fe]=Ce(x,R[fe]);let q=R[0],ee=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),ue=y(x.internalFormat,ee,ie,x.normalized,x.colorSpace),de=x.isVideoTexture!==!0,Ie=se.__version===void 0||Q===!0,te=$.dataReady,ze=S(x,q);Qe(i.TEXTURE_CUBE_MAP,x);let Ee;if(x.isDepthTexture){if(ue=u(x.format===Yn,x.type),Ie)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,q.width,q.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,q.width,q.height,0,ee,ie,null)}else if(re){de&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ue,q.width,q.height);for(let fe=0;fe<6;fe++){Ee=R[fe].mipmaps;for(let ke=0;ke<Ee.length;ke++){let _t=Ee[ke];x.format!==Pn?ee!==null?de?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,_t.width,_t.height,ee,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,ue,_t.width,_t.height,0,_t.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,_t.width,_t.height,ee,ie,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,ue,_t.width,_t.height,0,ee,ie,_t.data)}}}else{if(Ee=x.mipmaps,de&&Ie){Ee.length>0&&ze++;let fe=Ne(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ue,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ve){de?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,R[fe].width,R[fe].height,ee,ie,R[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,R[fe].width,R[fe].height,0,ee,ie,R[fe].data);for(let ke=0;ke<Ee.length;ke++){let Mn=Ee[ke].image[fe].image;de?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,Mn.width,Mn.height,ee,ie,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,ue,Mn.width,Mn.height,0,ee,ie,Mn.data)}}else{de?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ee,ie,R[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ue,ee,ie,R[fe]);for(let ke=0;ke<Ee.length;ke++){let _t=Ee[ke];de?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,ee,ie,_t.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,ue,ee,ie,_t.image[fe])}}}C(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),se.__version=$.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ot(w,x,B,Q,$,se){let oe=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),Z=y(B.internalFormat,oe,Y,B.normalized,B.colorSpace),re=n.get(x),ve=n.get(B);if(ve.__renderTarget=x,!re.__hasExternalTextures){let R=Math.max(1,x.width>>se),q=Math.max(1,x.height>>se);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,se,Z,R,q,x.depth,0,oe,Y,null):t.texImage2D($,se,Z,R,q,0,oe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,$,ve.__webglTexture,0,ct(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,$,ve.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(w,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let Q=x.depthTexture,$=Q&&Q.isDepthTexture?Q.type:null,se=u(x.stencilBuffer,$),oe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),se,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),se,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,se,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,w)}else{let Q=x.textures;for(let $=0;$<Q.length;$++){let se=Q[$],oe=r.convert(se.format,se.colorSpace),Y=r.convert(se.type),Z=y(se.internalFormat,oe,Y,se.normalized,se.colorSpace);ae(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct(x),Z,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(w,x,B){let Q=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let se=Q?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||se.width!==x.width||se.height!==x.height)&&(se.width=x.width,se.height=x.height,x.depthTexture.needsUpdate=!0),Q?ge(x.depthTexture,0):me(x.depthTexture,0);let oe=$.__webglTexture,Y=ct(x),Z=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,re=x.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Gn)ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Z,oe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,Z,oe,0);else if(x.depthTexture.format===Yn)ae(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,Z,oe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,re,Z,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(w){let x=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let Q=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",$)};Q.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=Q}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let Q=0;Q<6;Q++)At(x.__webglFramebuffer[Q],w,Q);else w.texture.mipmaps.length>0?At(x.__webglFramebuffer[0],w,0):At(x.__webglFramebuffer,w,0);else if(B){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=i.createRenderbuffer(),Sn(x.__webglDepthbuffer[Q],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Sn(x.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(w,x,B){let Q=n.get(w);x!==void 0&&ot(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&$t(w)}function cn(w){let x=w.texture,B=n.get(w),Q=n.get(x);w.addEventListener("dispose",F),L(w);let $=w.textures,se=w.isWebGLCubeRenderTarget===!0,oe=$.length>1;if(oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=x.version,a.memory.textures++),se){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<x.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Y=0,Z=$.length;Y<Z;Y++){let re=n.get($[Y]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ae(w)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let Z=$[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let re=r.convert(Z.format,Z.colorSpace),ve=r.convert(Z.type),R=y(Z.internalFormat,re,ve,Z.normalized,Z.colorSpace,w.isXRRenderTarget===!0),q=ct(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Sn(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)ot(B.__webglFramebuffer[Y][Z],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ot(B.__webglFramebuffer[Y],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);C(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let Y=0,Z=$.length;Y<Z;Y++){let re=$[Y],ve=n.get(re),R=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,ve.__webglTexture),Qe(R,re),ot(B.__webglFramebuffer,w,re,i.COLOR_ATTACHMENT0+Y,R,0),C(re)&&T(R)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,Q.__webglTexture),Qe(Y,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)ot(B.__webglFramebuffer[Z],w,x,i.COLOR_ATTACHMENT0,Y,Z);else ot(B.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,Y,0);C(x)?T(Y):x.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&$t(w)}function D(w){let x=w.textures;for(let B=0,Q=x.length;B<Q;B++){let $=x[B];if(C($)&&$.mipmapsAutoUpdate===!0){let se=b(w),oe=n.get($).__webglTexture;t.bindTexture(se,oe),T(se),t.unbindTexture()}}}let hn=[];function lt(w){if(w.samples>0){if(ae(w)===!1){let x=w.textures,B=w.width,Q=w.height,$=i.COLOR_BUFFER_BIT,se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(w),Y=x.length>1;if(Y)for(let re=0;re<x.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<x.length;re++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(x[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,B,Q,0,0,B,Q,$,i.NEAREST),l===!0&&(hn.length=0,hn.push(i.COLOR_ATTACHMENT0+re),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&hn.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let re=0;re<x.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(x[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ct(w){return Math.min(s.maxSamples,w.samples)}function ae(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Ce(w,x){let B=w.colorSpace,Q=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==$s&&B!==ui&&(Ze.getTransfer(B)===je?(Q!==Pn||$!==Zt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ae("WebGLTextures: Unsupported texture color space:",B)),x}function Ne(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=K,this.getTextureUnits=pe,this.setTextureUnits=xe,this.setTexture2D=me,this.setTexture2DArray=ye,this.setTexture3D=Te,this.setTextureCube=ge,this.rebindTextures=ln,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ae,this.dispose=G}function gm(i,e){function t(n,s=ui){let r,a=Ze.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===al)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===il)return i.BYTE;if(n===sl)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===ro)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===ol)return i.ALPHA;if(n===ll)return i.RGB;if(n===Pn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===lo)return i.RED_INTEGER;if(n===Ii)return i.RG;if(n===co)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Tr||n===Ar||n===Rr||n===Cr)if(a===je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===xo||n===vo||n===yo||n===Ir||n===So)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===_o)return a===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vo)return r.COMPRESSED_R11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mo||n===bo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ao)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ro)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===No)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fo||n===Oo||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fo)return a===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===ko||n===Pr||n===Go)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _m=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xm=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:_m,fragmentShader:xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,_=null,M=typeof XRWebGLBinding<"u",m=new Ll,p={},E=t.getContextAttributes(),C=null,T=null,b=[],y=[],u=new Ue,S=null,L=null,A=new Gt;A.viewport=new $e;let N=new Gt;N.viewport=new $e;let F=[A,N],I=new io,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let me=b[J];return me===void 0&&(me=new Ts,b[J]=me),me.getTargetRaySpace()},this.getControllerGrip=function(J){let me=b[J];return me===void 0&&(me=new Ts,b[J]=me),me.getGripSpace()},this.getHand=function(J){let me=b[J];return me===void 0&&(me=new Ts,b[J]=me),me.getHandSpace()};function X(J){let me=y.indexOf(J.inputSource);if(me===-1)return;let ye=b[me];ye!==void 0&&(ye.update(J.inputSource,J.frame,c||a),ye.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let me=y[J];me!==null&&(y[J]=null,b[J].disconnect(me))}O=null,G=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(C),g=null,d=null,f=null,s=null,T=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(u.width,u.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(u),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Te=null,ge=null;E.depth&&(ge=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=E.stencil?Yn:Gn,Te=E.stencil?Zi:Cn);let Fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new en(d.textureWidth,d.textureHeight,{format:Pn,type:Zt,depthTexture:new oi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ye={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new en(g.framebufferWidth,g.framebufferHeight,{format:Pn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(J){for(let me=0;me<J.removed.length;me++){let ye=J.removed[me],Te=y.indexOf(ye);Te>=0&&(y[Te]=null,b[Te].disconnect(ye))}for(let me=0;me<J.added.length;me++){let ye=J.added[me],Te=y.indexOf(ye);if(Te===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=y.length){y.push(ye),Te=Fe;break}else if(y[Fe]===null){y[Fe]=ye,Te=Fe;break}if(Te===-1)break}let ge=b[Te];ge&&ge.connect(ye)}}function W(J,me){me===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(me.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let me=J.near,ye=J.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),I.near=N.near=A.near=me,I.far=N.far=A.far=ye,(O!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,G=I.far),I.layers.mask=J.layers.mask|6,A.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let Te=J.parent,ge=I.cameras;W(I,Te);for(let Fe=0;Fe<ge.length;Fe++)W(ge[Fe],Te);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),K(J,I,Te)};function K(J,me,ye){ye===null?J.matrix.copy(me.matrixWorld):(J.matrix.copy(ye.matrixWorld),J.matrix.invert(),J.matrix.multiply(me.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(me.projectionMatrix),J.projectionMatrixInverse.copy(me.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(J){return p[J]};let pe=null;function xe(J,me){if(h=me.getViewerPose(c||a),_=me,h!==null){let ye=h.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let Te=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,Te=!0);for(let Re=0;Re<ye.length;Re++){let Qe=ye[Re],at=null;if(g!==null)at=g.getViewport(Qe);else{let Tt=f.getViewSubImage(d,Qe);at=Tt.viewport,Re===0&&(e.setRenderTargetTextures(T,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(T))}let qe=F[Re];qe===void 0&&(qe=new Gt,qe.layers.enable(Re),qe.viewport=new $e,F[Re]=qe),qe.matrix.fromArray(Qe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Qe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(at.x,at.y,at.width,at.height),Re===0&&(I.matrix.copy(qe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Te===!0&&I.cameras.push(qe)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Re=f.getDepthInformation(ye[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Re=0;Re<ye.length;Re++){let Qe=ye[Re].camera;if(Qe){let at=p[Qe];at||(at=new cr,p[Qe]=at);let qe=f.getCameraImage(Qe);at.sourceTexture=qe}}}}for(let ye=0;ye<b.length;ye++){let Te=y[ye],ge=b[ye];Te!==null&&ge!==void 0&&ge.update(Te,me,c||a)}pe&&pe(J,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),_=null}let Xe=new Jh;Xe.setAnimationLoop(xe),this.setAnimationLoop=function(J){pe=J},this.dispose=function(){}}},vm=new nt,ru=new De;ru.set(-1,0,0,0,1,0,0,0,1);function ym(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,vl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,C,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&g(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),C=E.envMap,T=E.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(vm.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ru),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=C*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sm(i,e,t,n){let s={},r={};function a(E,C){let T=C.program;n.uniformBlockBinding(E,T,s[E.id])}function o(E,C){let T=s[E.id];T===void 0&&(_(E),T=l(E),s[E.id]=T,E.addEventListener("dispose",m));let b=C.program;n.updateUBOMapping(E,b);let y=e.render.frame;r[E.id]!==y&&(c(E),r[E.id]=y)}function l(E){let C=i.createBuffer(),T=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(E){let C=s[E.id],T=E.uniforms,b=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let y=0,u=T.length;y<u;y++){let S=T[y];if(Array.isArray(S))for(let L=0,A=S.length;L<A;L++)h(S[L],y,L,b);else h(S,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,C,T,b){if(d(E,C,T,b)===!0){let y=E.__offset,u=E.value;if(Array.isArray(u)){let S=0;for(let L=0;L<u.length;L++){let A=u[L],N=M(A,!0);f(A,E.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,E.__data)}}function f(E,C,T){typeof E=="number"||typeof E=="boolean"?C[T]=E:E.isMatrix3?(C[T]=E.elements[0],C[T+1]=E.elements[1],C[T+2]=E.elements[2],C[T+3]=0,C[T+4]=E.elements[3],C[T+5]=E.elements[4],C[T+6]=E.elements[5],C[T+7]=0,C[T+8]=E.elements[6],C[T+9]=E.elements[7],C[T+10]=E.elements[8],C[T+11]=0):ArrayBuffer.isView(E)?C.set(E.subarray(0,C.length-T),T):E.toArray(C,T)}function d(E,C,T,b){let y=E.value,u=C+"_"+T;if(Array.isArray(y)){b[u]===void 0&&(b[u]=[]);let S=b[u],L=!1;for(let A=0;A<y.length;A++)g(y[A],S,A)===!0&&(L=!0);return L}return g(y,b,u)}function g(E,C,T){if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:ArrayBuffer.isView(E)?C[T]=E.slice():C[T]=E.clone(),!0;{let b=C[T];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return C[T]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function _(E){let C=E.uniforms,T=0,b=16;for(let u=0,S=C.length;u<S;u++){let L=Array.isArray(C[u])?C[u]:[C[u]];for(let A=0,N=L.length;A<N;A++){let F=L[A],I=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(C[u])||Array.isArray(F.value),G=T;for(let V=0,j=I.length;V<j;V++){let W=I[V],K=M(W,O),pe=T%b,xe=pe%K.boundary,Xe=pe+xe;T+=xe,Xe!==0&&b-Xe<K.storage&&(T+=b-Xe),V===0&&(G=T),T+=K.storage}let X=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new X((T-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let y=T%b;return y>0&&(T+=b-y),E.__size=T,E.__cache={},this}function M(E,C){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=16,T.storage=48):E.isMatrix4?(T.boundary=16,T.storage=64):E.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",E),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(E){let C=E.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:p}}var Mm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function bm(){return Zn===null&&(Zn=new Ga(Mm,16,16,Ii,In),Zn.name="DFG_LUT",Zn.minFilter=Ht,Zn.magFilter=Ht,Zn.wrapS=zn,Zn.wrapT=zn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Jo=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=Zt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=g,m=new Set([ho,co,lo]),p=new Set([Zt,Cn,Is,Zi,ao,oo]),E=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,u=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,F=null,I=null,O=null,G=null;this._outputColorSpace=Rt;let X=0,V=0,j=null,W=-1,K=null,pe=new $e,xe=new $e,Xe=null,J=new Be(0),me=0,ye=t.width,Te=t.height,ge=1,Fe=null,gt=null,Re=new $e(0,0,ye,Te),Qe=new $e(0,0,ye,Te),at=!1,qe=new Si,Tt=new Va,dt=!1,on=!1,ot=new nt,Sn=new U,At=new $e,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function cn(){return j===null?ge:1}let D=n;function hn(v,P){return t.getContext(v,P)}let lt,ct,ae,vt,Ce,Ne,w,x,B,Q,$,se,oe,Y,Z,re,ve,R,q,ee,ie,ue,de;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),D===null){let P="webgl2";if(D=hn(P,v),D===null)throw hn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(v){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ae("WebGLRenderer: "+v.message),v}function Ie(){lt=new N0(D),lt.init(),ie=new gm(D,lt),ct=new b0(D,lt,e,ie),ae=new pm(D,lt),ct.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),I=D.createFramebuffer(),O=D.createFramebuffer(),G=D.createFramebuffer(),vt=new O0(D),Ce=new em,Ne=new mm(D,lt,ae,Ce,ct,ie,vt),w=new D0(A),x=new Ud(D),ue=new S0(D,x),B=new U0(D,x,vt,ue),Q=new z0(D,B,x,ue,vt),R=new B0(D,ct,Ne),Z=new E0(Ce),$=new Qp(A,w,lt,ct,ue,Z),se=new ym(A,Ce),oe=new nm,Y=new lm(lt),ve=new y0(A,w,ae,Q,_,l),re=new fm(A,Q,ct),de=new Sm(D,vt,ct,ae),q=new M0(D,lt,vt),ee=new F0(D,lt,vt),vt.programs=$.programs,A.capabilities=ct,A.extensions=lt,A.properties=Ce,A.renderLists=oe,A.shadowMap=re,A.state=ae,A.info=vt}M!==Zt&&(L=new G0(M,t.width,t.height,o,s,r));let te=new Dl(A,D);this.xr=te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=lt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=lt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(v){v===void 0||v===ge||(ge=v,this.setSize(ye,Te,!1))},this.getSize=function(v){return v.set(ye,Te)},this.setSize=function(v,P,H=!0){if(te.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=v,Te=P,t.width=Math.floor(v*ge),t.height=Math.floor(P*ge),H===!0&&(t.style.width=v+"px",t.style.height=P+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(ye*ge,Te*ge).floor()},this.setDrawingBufferSize=function(v,P,H){ye=v,Te=P,ge=H,t.width=Math.floor(v*H),t.height=Math.floor(P*H),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(M===Zt){Ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pe)},this.getViewport=function(v){return v.copy(Re)},this.setViewport=function(v,P,H,z){v.isVector4?Re.set(v.x,v.y,v.z,v.w):Re.set(v,P,H,z),ae.viewport(pe.copy(Re).multiplyScalar(cn()).round())},this.getScissor=function(v){return v.copy(Qe)},this.setScissor=function(v,P,H,z){v.isVector4?Qe.set(v.x,v.y,v.z,v.w):Qe.set(v,P,H,z),ae.scissor(xe.copy(Qe).multiplyScalar(cn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(v){ae.setScissorTest(at=v)},this.setOpaqueSort=function(v){Fe=v},this.setTransparentSort=function(v){gt=v},this.getClearColor=function(v){return v.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,H=!0){let z=0;if(v){let k=!1;if(j!==null){let le=j.texture.format;k=m.has(le)}if(k){let le=j.texture.type,Se=p.has(le),ce=ve.getClearColor(),_e=ve.getClearAlpha(),we=ce.r,Le=ce.g,Ye=ce.b;Se?(E[0]=we,E[1]=Le,E[2]=Ye,E[3]=_e,D.clearBufferuiv(D.COLOR,0,E)):(C[0]=we,C[1]=Le,C[2]=Ye,C[3]=_e,D.clearBufferiv(D.COLOR,0,C))}else z|=D.COLOR_BUFFER_BIT}P&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),L!==null&&L.dispose(),ve.dispose(),oe.dispose(),Y.dispose(),Ne.dispose(),Ce.dispose(),w.dispose(),Q.dispose(),B.dispose(),ue.dispose(),de.dispose(),$.dispose(),te.dispose(),te.removeEventListener("sessionstart",tc),te.removeEventListener("sessionend",nc),Fi.stop()};function ze(v){v.preventDefault(),Qs("WebGLRenderer: Context Lost."),N=!0}function Ee(){Qs("WebGLRenderer: Context Restored."),N=!1;let v=vt.autoReset,P=re.enabled,H=re.autoUpdate,z=re.needsUpdate,k=re.type;Ie(),vt.autoReset=v,re.enabled=P,re.autoUpdate=H,re.needsUpdate=z,re.type=k}function fe(v){Ae("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ke(v){let P=v.target;P.removeEventListener("dispose",ke),_t(P)}function _t(v){Mn(v),Ce.remove(v)}function Mn(v){let P=Ce.get(v).programs;P!==void 0&&(P.forEach(function(H){$.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&$.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,H,z,k,le){P===null&&(P=$t);let Se=k.isMesh&&k.matrixWorld.determinantAffine()<0,ce=Lu(v,P,H,z,k);ae.setMaterial(z,Se);let _e=H.index,we=1;if(z.wireframe===!0){if(_e=B.getWireframeAttribute(H),_e===void 0)return;we=2}let Le=H.drawRange,Ye=H.attributes.position,be=Le.start*we,Ve=(Le.start+Le.count)*we;le!==null&&(be=Math.max(be,le.start*we),Ve=Math.min(Ve,(le.start+le.count)*we)),_e!==null?(be=Math.max(be,0),Ve=Math.min(Ve,_e.count)):Ye!=null&&(be=Math.max(be,0),Ve=Math.min(Ve,Ye.count));let ft=Ve-be;if(ft<0||ft===1/0)return;ue.setup(k,z,ce,H,_e);let it,tt=q;if(_e!==null&&(it=x.get(_e),tt=ee,tt.setIndex(it)),k.isMesh)z.wireframe===!0?(ae.setLineWidth(z.wireframeLinewidth*cn()),tt.setMode(D.LINES)):tt.setMode(D.TRIANGLES);else if(k.isLine){let Nt=z.linewidth;Nt===void 0&&(Nt=1),ae.setLineWidth(Nt*cn()),k.isLineSegments?tt.setMode(D.LINES):k.isLineLoop?tt.setMode(D.LINE_LOOP):tt.setMode(D.LINE_STRIP)}else k.isPoints?tt.setMode(D.POINTS):k.isSprite&&tt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))tt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,Me=k._multiDrawCounts,zt=k._multiDrawCount,Ke=_e?x.get(_e).bytesPerElement:1,Oi=Ce.get(z).currentProgram.getUniforms();for(let Ut=0;Ut<zt;Ut++)Oi.setValue(D,"_gl_DrawID",Ut),tt.render(Nt[Ut]/Ke,Me[Ut])}else if(k.isInstancedMesh)tt.renderInstances(be,ft,k.count);else if(H.isInstancedBufferGeometry){let Nt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,Nt);tt.renderInstances(be,ft,Me)}else tt.render(be,ft)};function ec(v,P,H,z){F!==null&&v.isNodeMaterial&&F.setObject(z,v),dt===!0&&Z.setState(v,H,!1),v.transparent===!0&&v.side===_n&&v.forceSinglePass===!1?(v.side=Wt,v.needsUpdate=!0,Vs(v,P,z),v.side=Ri,v.needsUpdate=!0,Vs(v,P,z),v.side=_n):Vs(v,P,z)}this.compile=function(v,P,H=null){H===null&&(H=v),F!==null&&F.renderStart(v,P,H),y=Y.get(H),y.init(P),S.push(y),H.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),v!==H&&v.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(y.pushLight(k),k.castShadow&&y.pushShadow(k))}),y.setupLights(),F!==null&&F.updateLights(y.state.lightsArray),on=this.localClippingEnabled,dt=Z.init(this.clippingPlanes,on),dt===!0&&Z.setGlobalState(this.clippingPlanes,P),F!==null&&re.render(y.state.shadowsArray,H,P);let z=new Set;return v.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let Se=0;Se<le.length;Se++){let ce=le[Se];ec(ce,H,P,k),z.add(ce)}else ec(le,H,P,k),z.add(le)}),y=S.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(v,P,H=null){let z=this.compile(v,P,H);return new Promise(k=>{function le(){if(z.forEach(function(Se){let _e=Ce.get(Se).currentProgram;(_e===void 0||_e.isReady())&&z.delete(Se)}),z.size===0){k(v);return}setTimeout(le,10)}lt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let c1=null;function Iu(v){c1&&c1(v)}function tc(){Fi.stop()}function nc(){Fi.start()}let Fi=new Jh;Fi.setAnimationLoop(Iu),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(v){c1=v,te.setAnimationLoop(v),v===null?Fi.stop():Fi.start()},te.addEventListener("sessionstart",tc),te.addEventListener("sessionend",nc),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(v,P);let H=te.enabled===!0&&te.isPresenting===!0,z=L!==null&&(j===null||H)&&L.begin(A,j);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),v.isScene===!0&&v.onBeforeRender(A,v,P,j),y=Y.get(v,S.length),y.init(P),y.state.textureUnits=Ne.getTextureUnits(),S.push(y),ot.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Tt.setFromArrayCamera(P):qe.setFromProjectionMatrix(ot,dn,P.reversedDepth),on=this.localClippingEnabled,dt=Z.init(this.clippingPlanes,on),b=oe.get(v,u.length),b.init(),u.push(b),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Se=A.xr.getDepthSensingMesh();Se!==null&&h1(Se,P,-1/0,A.sortObjects)}h1(v,P,0,A.sortObjects),b.finish(),F!==null&&F.updateLights(y.state.lightsArray),A.sortObjects===!0&&b.sort(Fe,gt),ln=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ln&&ve.addToRenderList(b,v),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Z.beginShadows();let k=y.state.shadowsArray;if(re.render(k,v,P),dt===!0&&Z.endShadows(),(z&&L.hasRenderPass())===!1){let Se=b.opaque,ce=b.transmissive;if(y.setupLights(),P.isArrayCamera){let _e=P.cameras;if(ce.length>0)for(let we=0,Le=_e.length;we<Le;we++){let Ye=_e[we];sc(Se,ce,v,Ye)}ln&&ve.render(v);for(let we=0,Le=_e.length;we<Le;we++){let Ye=_e[we];ic(b,v,Ye,Ye.viewport)}}else ce.length>0&&sc(Se,ce,v,P),ln&&ve.render(v),ic(b,v,P)}j!==null&&V===0&&(Ne.updateMultisampleRenderTarget(j),Ne.updateRenderTargetMipmap(j)),z&&L.end(A),v.isScene===!0&&v.onAfterRender(A,v,P),ue.resetDefaultState(),W=-1,K=null,S.pop(),S.length>0?(y=S[S.length-1],Ne.setTextureUnits(y.state.textureUnits),dt===!0&&Z.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,u.pop(),u.length>0?b=u[u.length-1]:b=null,F!==null&&F.renderEnd()};function h1(v,P,H,z){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)y.pushLight(v),v.castShadow&&y.pushShadow(v);else if(v.isSprite){let Se=P.isArrayCamera?Tt:qe;if(!v.frustumCulled||v.intersectsFrustum(Se)){z&&At.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ot);let ce=Q.update(v),_e=v.material;_e.visible&&b.push(v,ce,_e,H,At.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let Se=P.isArrayCamera?Tt:qe;if(!v.frustumCulled||v.intersectsFrustum(Se)){let ce=Q.update(v),_e=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),At.copy(v.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),At.copy(ce.boundingSphere.center)),At.applyMatrix4(v.matrixWorld).applyMatrix4(ot)),Array.isArray(_e)){let we=ce.groups;for(let Le=0,Ye=we.length;Le<Ye;Le++){let be=we[Le],Ve=_e[be.materialIndex];Ve&&Ve.visible&&b.push(v,ce,Ve,H,At.z,be,P)}}else _e.visible&&b.push(v,ce,_e,H,At.z,null,P)}}}let le=v.children;for(let Se=0,ce=le.length;Se<ce;Se++)h1(le[Se],P,H,z)}function ic(v,P,H,z){let{opaque:k,transmissive:le,transparent:Se}=v;y.setupLightsView(H),dt===!0&&Z.setGlobalState(A.clippingPlanes,H),z&&ae.viewport(pe.copy(z)),k.length>0&&Kr(k,P,H),le.length>0&&Kr(le,P,H),Se.length>0&&Kr(Se,P,H),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function sc(v,P,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[z.id]===void 0){let be=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[z.id]=new en(1,1,{generateMipmaps:!0,type:be?In:Zt,minFilter:Yi,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let le=y.state.transmissionRenderTarget[z.id],Se=z.viewport||pe;le.setSize(Se.z*A.transmissionResolutionScale,Se.w*A.transmissionResolutionScale);let ce=A.getRenderTarget(),_e=A.getActiveCubeFace(),we=A.getActiveMipmapLevel();A.setRenderTarget(le),A.getClearColor(J),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),ln&&ve.render(H);let Le=A.toneMapping;A.toneMapping=qn;let Ye=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),y.setupLightsView(z),dt===!0&&Z.setGlobalState(A.clippingPlanes,z),Kr(v,H,z),Ne.updateMultisampleRenderTarget(le),Ne.updateRenderTargetMipmap(le),lt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Ve=0,ft=P.length;Ve<ft;Ve++){let it=P[Ve],{object:tt,geometry:Nt,material:Me,group:zt}=it;if(Me.side===_n&&tt.layers.test(z.layers)){let Ke=Me.side;Me.side=Wt,Me.needsUpdate=!0,rc(tt,H,z,Nt,Me,zt),Me.side=Ke,Me.needsUpdate=!0,be=!0}}be===!0&&(Ne.updateMultisampleRenderTarget(le),Ne.updateRenderTargetMipmap(le))}A.setRenderTarget(ce,_e,we),A.setClearColor(J,me),Ye!==void 0&&(z.viewport=Ye),A.toneMapping=Le}function Kr(v,P,H){let z=P.isScene===!0?P.overrideMaterial:null;for(let k=0,le=v.length;k<le;k++){let Se=v[k],{object:ce,geometry:_e,group:we}=Se,Le=Se.material;Le.allowOverride===!0&&z!==null&&(Le=z),ce.layers.test(H.layers)&&rc(ce,P,H,_e,Le,we)}}function rc(v,P,H,z,k,le){F!==null&&k.isNodeMaterial&&F.setObject(v,k),v.onBeforeRender(A,P,H,z,k,le),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),k.onBeforeRender(A,P,H,z,v,le),k.transparent===!0&&k.side===_n&&k.forceSinglePass===!1?(k.side=Wt,k.needsUpdate=!0,A.renderBufferDirect(H,P,z,k,v,le),k.side=Ri,k.needsUpdate=!0,A.renderBufferDirect(H,P,z,k,v,le),k.side=_n):A.renderBufferDirect(H,P,z,k,v,le),v.onAfterRender(A,P,H,z,k,le)}function ac(v){let P=0;for(let H of v)H.texture!==null&&P++;return P}function Vs(v,P,H){P.isScene!==!0&&(P=$t);let z=Ce.get(v),k=y.state.lights,le=y.state.shadowsArray,Se=k.state.version,ce=$.getParameters(v,k.state,le,P,H,y.state.lightProbeGridArray),_e=$.getProgramCacheKey(ce),we=z.programs;z.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Le=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;z.envMap=w.get(v.envMap||z.environment,Le),z.envMapRotation=z.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,we===void 0&&(v.addEventListener("dispose",ke),we=new Map,z.programs=we,z.programVariants=new Map);let Ye=we.get(_e);if(Ye!==void 0){if(z.currentProgram===Ye&&z.lightsStateVersion===Se)return lc(v,ce),Ye}else ce.uniforms=$.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,H,ce),v.onBeforeCompile(ce,A),Ye=$.acquireProgram(ce,_e),we.set(_e,Ye),z.uniforms=ce.uniforms;let be=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(be.clippingPlanes=Z.uniform),lc(v,ce),z.needsLights=Nu(v),z.lightsStateVersion=Se,z.needsLights&&(be.ambientLightColor.value=k.state.ambient,be.sunLights.value=k.state.sun,be.sunLightShadows.value=k.state.sunShadow,be.directionalLights.value=k.state.directional,be.directionalLightShadows.value=k.state.directionalShadow,be.spotLights.value=k.state.spot,be.spotLightShadows.value=k.state.spotShadow,be.rectAreaLights.value=k.state.rectArea,be.ltc_1.value=k.state.rectAreaLTC1,be.ltc_2.value=k.state.rectAreaLTC2,be.pointLights.value=k.state.point,be.pointLightShadows.value=k.state.pointShadow,be.hemisphereLights.value=k.state.hemi,be.sunShadowMatrix.value=k.state.sunShadowMatrix,be.sunShadowCascade.value=k.state.sunShadowCascade,be.directionalShadowMatrix.value=k.state.directionalShadowMatrix,be.spotLightMatrix.value=k.state.spotLightMatrix,be.spotLightMap.value=k.state.spotLightMap,be.pointShadowMatrix.value=k.state.pointShadowMatrix),z.numLightProbeGrids=ac(y.state.lightProbeGridArray),z.currentProgram=Ye,z.uniformsList=null,Ye}function Pu(v,P,H,z,k){let le=Ce.get(v),Se=le.currentProgram.id+","+z+","+k,ce=le.programVariants.get(Se);return ce===void 0?(ce=Vs(v,P,H),le.programVariants.set(Se,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=z,le.toneMapping=k),ce}function oc(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Ps.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function lc(v,P){let H=Ce.get(v);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function Lu(v,P,H,z,k){P.isScene!==!0&&(P=$t),Ne.resetTextureUnits();let le=P.fog,Se=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ce=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ze.workingColorSpace,_e=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,we=w.get(z.envMap||Se,_e),Le=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ye=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!H.morphAttributes.position,Ve=!!H.morphAttributes.normal,ft=!!H.morphAttributes.color,it=qn;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(it=A.toneMapping);let tt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Nt=tt!==void 0?tt.length:0,Me=Ce.get(z),zt=y.state.lights;if(dt===!0&&(on===!0||v!==K)){let st=v===K&&z.id===W;Z.setState(z,v,st)}let Ke=!1,Oi=!1;z.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==zt.state.version||k.isBatchedMesh&&Me.batching===!1||!k.isBatchedMesh&&Me.batching===!0||k.isBatchedMesh&&Me.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Me.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Me.instancing===!1||!k.isInstancedMesh&&Me.instancing===!0||k.isSkinnedMesh&&Me.skinning===!1||!k.isSkinnedMesh&&Me.skinning===!0||k.isInstancedMesh&&Me.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Me.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Me.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Me.instancingMorph===!1&&k.morphTexture!==null||Me.envMap!==we||z.fog===!0&&Me.fog!==le||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Z.numPlanes||Me.numIntersection!==Z.numIntersection)||Me.vertexAlphas!==Le||Me.vertexTangents!==Ye||Me.morphTargets!==be||Me.morphNormals!==Ve||Me.morphColors!==ft||Me.morphTargetsCount!==Nt||Me.numLightProbeGrids!==ac(y.state.lightProbeGridArray)?Ke=!0:(Me.outputColorSpace!==ce||Me.toneMapping!==it)&&(Oi=!0):(Ke=!0,Me.__version=z.version);let Ut=Me.currentProgram;(Ke===!0||Oi===!0)&&(Ut=Oi===!0?Pu(z,P,k,ce,it):Vs(z,P,k),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Ut,Me));let jr=!1,gi=!1,Bi=!1,Je=Ut.getUniforms(),bt=Me.uniforms;if(ae.useProgram(Ut.program)&&(jr=!0,gi=!0,Bi=!0),z.id!==W&&(W=z.id,gi=!0),jr||K!==v){ae.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Je.setValue(D,"projectionMatrix",v.projectionMatrix),Je.setValue(D,"viewMatrix",v.matrixWorldInverse);let yt=Je.map.cameraPosition;yt!==void 0&&yt.setValue(D,Sn.setFromMatrixPosition(v.matrixWorld)),ct.logarithmicDepthBuffer&&Je.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Je.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),K!==v&&(K=v,gi=!0,Bi=!0)}if(Me.needsLights&&(zt.state.sunShadowMap.length>0&&Je.setValue(D,"sunShadowMap",zt.state.sunShadowMap,Ne),zt.state.directionalShadowMap.length>0&&Je.setValue(D,"directionalShadowMap",zt.state.directionalShadowMap,Ne),zt.state.spotShadowMap.length>0&&Je.setValue(D,"spotShadowMap",zt.state.spotShadowMap,Ne),zt.state.pointShadowMap.length>0&&Je.setValue(D,"pointShadowMap",zt.state.pointShadowMap,Ne)),k.isSkinnedMesh){Je.setOptional(D,k,"bindMatrix"),Je.setOptional(D,k,"bindMatrixInverse");let st=k.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Je.setValue(D,"boneTexture",st.boneTexture,Ne))}k.isBatchedMesh&&(Je.setOptional(D,k,"batchingTexture"),Je.setValue(D,"batchingTexture",k._matricesTexture,Ne),Je.setOptional(D,k,"batchingIdTexture"),Je.setValue(D,"batchingIdTexture",k._indirectTexture,Ne),Je.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&Je.setValue(D,"batchingColorTexture",k._colorsTexture,Ne));let bn=H.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&R.update(k,H,Ut),(gi||Me.receiveShadow!==k.receiveShadow)&&(Me.receiveShadow=k.receiveShadow,Je.setValue(D,"receiveShadow",k.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(bt.envMapIntensity.value=P.environmentIntensity),bt.dfgLUT!==void 0&&(bt.dfgLUT.value=bm()),gi){if(Je.setValue(D,"toneMappingExposure",A.toneMappingExposure),Me.needsLights&&Du(bt,Bi),le&&z.fog===!0&&se.refreshFogUniforms(bt,le),se.refreshMaterialUniforms(bt,z,ge,Te,y.state.transmissionRenderTarget[v.id]),Me.needsLights&&Me.numLightProbeGrids>0){let st=T,yt=0;for(let Fn of y.state.lightProbeGridArray)Fn.texture!==null&&(st.textures[yt]=Fn.texture,st.min[yt]=Fn.boundingBox.min,st.max[yt]=Fn.boundingBox.max,st.resolution[yt]=Fn.resolution,st.intensity[yt]=Fn.intensity,yt++);for(let Fn in st)st[Fn].length=yt;bt.probesSH.value=st.textures,bt.probesMin.value=st.min,bt.probesMax.value=st.max,bt.probesResolution.value=st.resolution,bt.probesIntensity.value=st.intensity}Ps.upload(D,oc(Me),bt,Ne)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ps.upload(D,oc(Me),bt,Ne),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Je.setValue(D,"center",k.center),Je.setValue(D,"modelViewMatrix",k.modelViewMatrix),Je.setValue(D,"normalMatrix",k.normalMatrix),Je.setValue(D,"modelMatrix",k.matrixWorld),z.uniformsGroups!==void 0){let st=z.uniformsGroups;for(let yt=0,Fn=st.length;yt<Fn;yt++){let hc=st[yt];de.update(hc,Ut),de.bind(hc,Ut)}}return Ut}function Du(v,P){v.ambientLightColor.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function Nu(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(v,P,H){let z=Ce.get(v);z.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ce.get(v.texture).__webglTexture=P,Ce.get(v.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let H=Ce.get(v);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,H=0){j=v,X=P,V=H;let z=null,k=!1,le=!1;if(v){let ce=Ce.get(v);if(ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(D.FRAMEBUFFER,ce.__webglFramebuffer),pe.copy(v.viewport),xe.copy(v.scissor),Xe=v.scissorTest,ae.viewport(pe),ae.scissor(xe),ae.setScissorTest(Xe),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ne.setupRenderTarget(v);else if(ce.__hasExternalTextures)Ne.rebindTextures(v,Ce.get(v.texture).__webglTexture,Ce.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Le=v.depthTexture;if(ce.__boundDepthTexture!==Le){if(Le!==null&&Ce.has(Le)&&(v.width!==Le.image.width||v.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(v)}}let _e=v.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(le=!0);let we=Ce.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(we[P])?z=we[P][H]:z=we[P],k=!0):v.samples>0&&Ne.useMultisampledRTT(v)===!1?z=Ce.get(v).__webglMultisampledFramebuffer:Array.isArray(we)?z=we[H]:z=we,pe.copy(v.viewport),xe.copy(v.scissor),Xe=v.scissorTest}else pe.copy(Re).multiplyScalar(ge).round(),xe.copy(Qe).multiplyScalar(ge).round(),Xe=at;if(H!==0&&(z=I),ae.bindFramebuffer(D.FRAMEBUFFER,z)&&ae.drawBuffers(v,z),ae.viewport(pe),ae.scissor(xe),ae.setScissorTest(Xe),k){let ce=Ce.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,ce.__webglTexture,H)}else if(le){let ce=P;for(let _e=0;_e<v.textures.length;_e++){let we=Ce.get(v.textures[_e]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+_e,we.__webglTexture,H,ce)}}else if(v!==null&&H!==0){let ce=Ce.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ce.__webglTexture,H)}W=-1};function cc(v){let P=Ce.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ct.textureFormatReadable(v.format),P.__typeReadable=ct.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,H,z,k,le,Se,ce=0){if(!(v&&v.isWebGLRenderTarget)){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e){let we=ae.getBoundFramebuffer(D.READ_FRAMEBUFFER);ae.bindFramebuffer(D.READ_FRAMEBUFFER,_e);try{let Le=v.textures[ce],Ye=Le.format,be=Le.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ce);let Ve=cc(Le);if(Ve.__formatReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-z&&H>=0&&H<=v.height-k&&D.readPixels(P,H,z,k,ie.convert(Ye),ie.convert(be),le)}finally{ae.bindFramebuffer(D.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(v,P,H,z,k,le,Se,ce=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ce.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e)if(P>=0&&P<=v.width-z&&H>=0&&H<=v.height-k){let we=ae.getBoundFramebuffer(D.READ_FRAMEBUFFER);ae.bindFramebuffer(D.READ_FRAMEBUFFER,_e);let Le=v.textures[ce],Ye=Le.format,be=Le.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ce);let Ve=cc(Le);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),D.readPixels(P,H,z,k,ie.convert(Ye),ie.convert(be),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(D.READ_FRAMEBUFFER,we);let it=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await bh(D,it,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ft),D.deleteSync(it),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,H=0){let z=Math.pow(2,-H),k=Math.floor(v.image.width*z),le=Math.floor(v.image.height*z),Se=P!==null?P.x:0,ce=P!==null?P.y:0;Ne.setTexture2D(v,0),ae.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,Se,ce,k,le),ae.unbindTexture()},this.copyTextureToTexture=function(v,P,H=null,z=null,k=0,le=0){let Se,ce,_e,we,Le,Ye,be,Ve,ft,it=v.isCompressedTexture?v.mipmaps[le]:v.image;if(H!==null)Se=H.max.x-H.min.x,ce=H.max.y-H.min.y,_e=H.isBox3?H.max.z-H.min.z:1,we=H.min.x,Le=H.min.y,Ye=H.isBox3?H.min.z:0;else{let Je=Math.pow(2,-k);Se=Math.floor(v.width*Je),ce=Math.floor(v.height*Je),v.isDataArrayTexture?_e=it.depth:v.isData3DTexture?_e=Math.floor(it.depth*Je):_e=1,we=0,Le=0,Ye=0}z!==null?(be=z.x,Ve=z.y,ft=z.z):(be=0,Ve=0,ft=0);let tt=ie.convert(P.format),Nt=ie.convert(P.type),Me;P.isData3DTexture?(Ne.setTexture3D(P,0),Me=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ne.setTexture2DArray(P,0),Me=D.TEXTURE_2D_ARRAY):(Ne.setTexture2D(P,0),Me=D.TEXTURE_2D),ae.activeTexture(D.TEXTURE0),ae.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),ae.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ae.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let zt=ae.getParameter(D.UNPACK_ROW_LENGTH),Ke=ae.getParameter(D.UNPACK_IMAGE_HEIGHT),Oi=ae.getParameter(D.UNPACK_SKIP_PIXELS),Ut=ae.getParameter(D.UNPACK_SKIP_ROWS),jr=ae.getParameter(D.UNPACK_SKIP_IMAGES);ae.pixelStorei(D.UNPACK_ROW_LENGTH,it.width),ae.pixelStorei(D.UNPACK_IMAGE_HEIGHT,it.height),ae.pixelStorei(D.UNPACK_SKIP_PIXELS,we),ae.pixelStorei(D.UNPACK_SKIP_ROWS,Le),ae.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye);let gi=v.isDataArrayTexture||v.isData3DTexture,Bi=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Je=Ce.get(v),bt=Ce.get(P),bn=Ce.get(Je.__renderTarget),st=Ce.get(bt.__renderTarget);ae.bindFramebuffer(D.READ_FRAMEBUFFER,bn.__webglFramebuffer),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let yt=0;yt<_e;yt++)gi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(v).__webglTexture,k,Ye+yt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,le,ft+yt)),D.blitFramebuffer(we,Le,we+Se,Le+ce,be,Ve,be+Se,Ve+ce,D.DEPTH_BUFFER_BIT,D.NEAREST);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||v.isRenderTargetTexture||Ce.has(v)){let Je=Ce.get(v),bt=Ce.get(P);ae.bindFramebuffer(D.READ_FRAMEBUFFER,O),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let bn=0;bn<_e;bn++)gi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Je.__webglTexture,k,Ye+bn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Je.__webglTexture,k),Bi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,le,ft+bn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,le),k!==0?D.blitFramebuffer(we,Le,we+Se,Le+ce,be,Ve,be+Se,Ve+ce,D.COLOR_BUFFER_BIT,D.NEAREST):Bi?D.copyTexSubImage3D(Me,le,be,Ve,ft+bn,we,Le,Se,ce):D.copyTexSubImage2D(Me,le,be,Ve,we,Le,Se,ce);ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Bi?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(Me,le,be,Ve,ft,Se,ce,_e,tt,Nt,it.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,le,be,Ve,ft,it.width,it.height,_e,tt,it.data):D.texSubImage3D(Me,le,be,Ve,ft,Se,ce,_e,tt,Nt,it):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,le,be,Ve,Se,ce,tt,Nt,it.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,le,be,Ve,it.width,it.height,tt,it.data):D.texSubImage2D(D.TEXTURE_2D,le,be,Ve,Se,ce,tt,Nt,it);ae.pixelStorei(D.UNPACK_ROW_LENGTH,zt),ae.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ke),ae.pixelStorei(D.UNPACK_SKIP_PIXELS,Oi),ae.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),ae.pixelStorei(D.UNPACK_SKIP_IMAGES,jr),le===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Me),ae.unbindTexture()},this.initRenderTarget=function(v){Ce.get(v).__webglFramebuffer===void 0&&Ne.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ne.setTextureCube(v,0):v.isData3DTexture?Ne.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ne.setTexture2DArray(v,0):Ne.setTexture2D(v,0),ae.unbindTexture()},this.resetState=function(){X=0,V=0,j=null,ae.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var Ul={photos:[{i:2,p:2,r:[38.73,12.9,146.38,260],c:"#76853d",l:"P\xF9 Lu\xF4ng",d:"07.04.2026",e:["50 mm","f/2,8","1/80 s","ISO 100"],s:[1350,2400]},{i:50,p:2,r:[190.11,12.9,173.16,260],c:"#3d5111",l:"Singapour",d:"01.06.2026",e:["48 mm","f/2,8","1/250 s","ISO 100"],s:[1600,2400]},{i:3,p:3,r:[32.42,12.9,173.16,260],c:"#ada488",l:"Hang M\xFAa, Ninh B\xECnh",d:"08.04.2026",e:["50 mm","f/8","1/160 s","ISO 100"],s:[1600,2400]},{i:4,p:3,r:[210.58,12.9,195,260],c:"#646348",l:"Hang M\xFAa, Ninh B\xECnh",d:"08.04.2026",e:["50 mm","f/2,8","1/1250 s","ISO 100"],s:[1800,2400]},{i:0,p:4,r:[25.34,12.9,173.16,260],c:"#4f523a",l:"P\xF9 Lu\xF4ng",d:"07.04.2026",e:["50 mm","f/2,8","1/4000 s","ISO 6400"],s:[1600,2400]},{i:1,p:4,r:[203.5,12.9,173.16,260],c:"#7f7e5a",l:"P\xF9 Lu\xF4ng",d:"07.04.2026",e:["50 mm","f/2,8","1/2500 s","ISO 1600"],s:[1600,2400]},{i:45,p:5,r:[45.71,12.9,346.58,260],c:"#5c6349",l:"Grande Muraille, P\xE9kin",d:"15.05.2026",e:["25 mm","f/2,8","1/500 s","ISO 100"],s:[2400,1800]},{i:6,p:6,r:[28.98,12.9,165.88,260],c:"#7a7c73",l:"Hang M\xFAa, Ninh B\xECnh",d:"08.04.2026",e:["24 mm","f/2,8","1/640 s","ISO 100"],s:[1532,2400]},{i:10,p:6,r:[199.86,12.9,173.16,260],c:"#4d5f61",l:"Tr\xE0ng An, Ninh B\xECnh",d:"09.04.2026",e:["50 mm","f/2,8","1/13 s","ISO 100"],s:[1600,2400]},{i:11,p:7,r:[30,16.98,378,251.83],c:"#3f4e4e",l:"Tr\xE0ng An, Ninh B\xECnh",d:"09.04.2026",e:["19 mm","f/2,8","1/13 s","ISO 100"],s:[2400,1600]},{i:7,p:8,r:[21.57,12.9,173.16,260],c:"#6d6d59",l:"Tr\xE0ng An, Ninh B\xECnh",d:"09.04.2026",e:["26 mm","f/2,8","1/800 s","ISO 100"],s:[1600,2400]},{i:9,p:8,r:[199.73,12.9,180.7,260],c:"#515546",l:"Tr\xE0ng An, Ninh B\xECnh",d:"09.04.2026",e:["50 mm","f/2,8","1/125 s","ISO 100"],s:[1668,2400]},{i:12,p:9,r:[30,16.98,378,251.83],c:"#4f5857",l:"Baie d\u2019H\u1EA1 Long",d:"10.04.2026",e:["25 mm","f/2,8","1/2000 s","ISO 100"],s:[2400,1600]},{i:16,p:10,r:[12,16.98,378,251.83],c:"#2e4b41",l:"Baie d\u2019H\u1EA1 Long",d:"10.04.2026",e:["43 mm","f/2,8","1/800 s","ISO 100"],s:[2400,1600]},{i:15,p:11,r:[43.34,12.9,173.16,260],c:"#74756b",l:"Baie d\u2019H\u1EA1 Long",d:"10.04.2026",e:["50 mm","f/2,8","1/500 s","ISO 100"],s:[1600,2400]},{i:17,p:11,r:[221.5,12.9,173.16,260],c:"#4e483f",l:"Baie d\u2019H\u1EA1 Long",d:"10.04.2026",e:["27 mm","f/2,8","1/800 s","ISO 100"],s:[1600,2400]},{i:57,p:12,r:[12,36.54,378,212.72],c:"#4f625d",l:"\xCEles Perhentian",d:"22.07.2026",e:["38 mm","f/2,8","1/400 s","ISO 400"],s:[2400,1350]},{i:18,p:13,r:[30,16.98,378,251.83],c:"#57625c",l:"H\u1ED9i An",d:"12.04.2026",e:["20 mm","f/2,8","1/320 s","ISO 100"],s:[2400,1600]},{i:38,p:14,r:[12,36.54,378,212.72],c:"#6b8a91",l:"Mont Fuji, lac Yamanaka",d:"05.05.2026",e:["26 mm","f/2,8","1/640 s","ISO 100"],s:[2400,1350]},{i:37,p:15,r:[30,16.98,378,251.83],c:"#578a7e",l:"Mont Fuji, vu d\u2019Obuchi",d:"04.05.2026",e:["36 mm","f/2,8","1/2500 s","ISO 100"],s:[2400,1600]},{i:39,p:16,r:[12,16.98,378,251.83],c:"#698081",l:"Pagode Chureito, Fujiyoshida",d:"05.05.2026",e:["19 mm","f/16","1/200 s","ISO 100"],s:[2400,1600]},{i:34,p:17,r:[43.6,12.9,173.16,260],c:"#8d888a",l:"Ch\xE2teau de Himeji",d:"27.04.2026",e:["50 mm","f/2,8","1/2000 s","ISO 100"],s:[1600,2400]},{i:42,p:17,r:[221.76,12.9,172.64,260],c:"#91a4b5",l:"Tokyo Skytree",d:"07.05.2026",e:["35 mm","f/7,1","1/400 s","ISO 100"],s:[1594,2400]},{i:35,p:18,r:[12,16.98,378,251.83],c:"#68735e",l:"Kinkaku-ji, Kyoto",d:"28.04.2026",e:["50 mm","f/5,6","1/500 s","ISO 100"],s:[2400,1600]},{i:48,p:19,r:[30,16.98,378,251.83],c:"#7b8079",l:"Marina Bay Sands, Singapour",d:"30.05.2026",e:["18 mm","f/2,8","1/500 s","ISO 100"],s:[2400,1600]},{i:49,p:20,r:[35.87,12.9,162.76,260],c:"#999282",l:"Marina Bay Sands, Singapour",d:"30.05.2026",e:["43 mm","f/2,8","1/320 s","ISO 100"],s:[1503,2400]},{i:47,p:20,r:[203.63,12.9,162.5,260],c:"#8c8b86",l:"En vol",d:"29.05.2026",e:["36 mm","f/2,8","1/2500 s","ISO 640"],s:[1499,2400]},{i:51,p:21,r:[30,16.98,378,251.83],c:"#69797c",l:"Marina Bay, Singapour",d:"01.06.2026",e:["23 mm","f/5","1/100 s","ISO 500"],s:[2400,1600]},{i:58,p:22,r:[12,36.54,378,212.72],c:"#99948f",l:"Mont Bromo, Java",d:"31.07.2026",e:["27 mm","f/2,8","1/2000 s","ISO 100"],s:[2400,1350]},{i:54,p:23,r:[42.95,12.9,173.16,260],c:"#898e88",l:"Grand Bouddha, Phuket",d:"10.07.2026",e:["50 mm","f/2,8","1/500 s","ISO 100"],s:[1600,2400]},{i:59,p:23,r:[221.11,12.9,173.94,260],c:"#516068",l:"Mont Bromo, Java",d:"31.07.2026",e:["42 mm","f/2,8","1/2500 s","ISO 100"],s:[1605,2400]},{i:43,p:24,r:[25.34,12.9,173.16,260],c:"#baa9a9",l:"Sens\u014D-ji, Tokyo",d:"07.05.2026",e:["50 mm","f/6,3","1/500 s","ISO 100"],s:[1600,2400]},{i:61,p:24,r:[203.5,12.9,173.16,260],c:"#ad887d",l:"Kawah Ijen, Java",d:"03.08.2026",e:["43 mm","f/2,8","1/200 s","ISO 100"],s:[1600,2400]},{i:23,p:25,r:[30,16.98,378,251.83],c:"#afb1a9",l:"Poste centrale, H\xF4-Chi-Minh-Ville",d:"15.04.2026",e:["47 mm","f/2,8","1/1000 s","ISO 100"],s:[2400,1600]},{i:24,p:26,r:[15.98,12.9,173.16,260],c:"#5f5c51",l:"H\xF4-Chi-Minh-Ville",d:"16.04.2026",e:["19 mm","f/2,8","1/800 s","ISO 1000"],s:[1600,2400]},{i:22,p:26,r:[194.14,12.9,191.88,260],c:"#433e35",l:"H\xF4-Chi-Minh-Ville",d:"15.04.2026",e:["50 mm","f/2,8","1/1000 s","ISO 100"],s:[1771,2400]},{i:52,p:27,r:[30,18.57,186.5,248.67],c:"#63675b",l:"Hano\xEF",d:"03.07.2026",e:["18 mm","f/2,8","1/125 s","ISO 2000"],s:[1800,2400]},{i:53,p:27,r:[221.5,18.57,186.5,248.67],c:"#786455",l:"Mai Ch\xE2u",d:"04.07.2026",e:["50 mm","f/2,8","1/125 s","ISO 100"],s:[1800,2400]},{i:31,p:28,r:[12,31,378,223.8],c:"#5c604f",l:"Beppu",d:"24.04.2026",e:["29 mm","f/2,8","1/800 s","ISO 100"],s:[2400,1421]},{i:30,p:29,r:[30.47,12.9,168.22,260],c:"#6a6b61",l:"Arita",d:"24.04.2026",e:["50 mm","f/2,8","1/400 s","ISO 100"],s:[1554,2400]},{i:32,p:29,r:[203.69,12.9,203.84,260],c:"#565043",l:"Kitakyushu",d:"25.04.2026",e:["50 mm","f/2,8","1/800 s","ISO 100"],s:[1882,2400]},{i:33,p:30,r:[12,51.9,378,181.99],c:"#6b6757",l:"Himeji",d:"27.04.2026",e:["46 mm","f/5","1/800 s","ISO 100"],s:[2400,1156]},{i:25,p:31,r:[56.73,12.9,173.16,260],c:"#8c928e",l:"Fukuoka",d:"21.04.2026",e:["29 mm","f/2,8","1/1250 s","ISO 100"],s:[1600,2400]},{i:41,p:31,r:[234.89,12.9,146.38,260],c:"#5c5c58",l:"Oshiage, Tokyo",d:"07.05.2026",e:["50 mm","f/6,3","1/800 s","ISO 100"],s:[1350,2400]},{i:29,p:32,r:[12,36.54,378,212.72],c:"#6d7068",l:"Okawachiyama, Imari",d:"23.04.2026",e:["27 mm","f/4","1/320 s","ISO 100"],s:[2400,1350]},{i:27,p:33,r:[30,26.81,378,232.19],c:"#606357",l:"\xCEle d\u2019Iki",d:"22.04.2026",e:["18 mm","f/5","1/320 s","ISO 100"],s:[2400,1475]},{i:36,p:34,r:[12,30.06,378,225.67],c:"#4e514b",l:"Kyoto",d:"28.04.2026",e:["18 mm","f/2,8","1/80 s","ISO 100"],s:[2400,1433]},{i:28,p:35,r:[30,15.46,378,254.89],c:"#2e3539",l:"Fukuoka",d:"22.04.2026",e:["35 mm","f/2,8","1/160 s","ISO 640"],s:[2400,1618]},{i:20,p:36,r:[12,36.54,378,212.72],c:"#524433",l:"H\u1ED9i An",d:"12.04.2026",e:["50 mm","f/2,8","0,5 s","ISO 100"],s:[2400,1350]},{i:21,p:37,r:[132.42,12.9,173.16,260],c:"#332a23",l:"H\u1ED9i An",d:"12.04.2026",e:["50 mm","f/2,8","1/60 s","ISO 6400"],s:[1600,2400]},{i:19,p:38,r:[12,36.54,378,212.72],c:"#433e33",l:"H\u1ED9i An",d:"12.04.2026",e:["39 mm","f/2,8","1/6 s","ISO 100"],s:[2400,1350]},{i:5,p:39,r:[43.34,12.9,173.16,260],c:"#483b25",l:"Hang M\xFAa, Ninh B\xECnh",d:"08.04.2026",e:["37 mm","f/2,8","1/1250 s","ISO 100"],s:[1600,2400]},{i:8,p:39,r:[221.5,12.9,173.16,260],c:"#4f340e",l:"Ninh B\xECnh",d:"09.04.2026",e:["48 mm","f/2,8","1/40 s","ISO 500"],s:[1600,2400]},{i:56,p:40,r:[12,15.68,203.55,254.43],c:"#7b776e",l:"\xCEles Perhentian",d:"22.07.2026",e:["29 mm","f/2,8","1/640 s","ISO 400"],s:[1920,2400]},{i:14,p:40,r:[220.55,15.68,169.45,254.43],c:"#573617",l:"Baie d\u2019H\u1EA1 Long",d:"10.04.2026",e:["50 mm","f/2,8","1/2000 s","ISO 100"],s:[1600,2400]},{i:13,p:41,r:[30,31,378,223.8],c:"#937f6c",l:"Baie d\u2019H\u1EA1 Long",d:"10.04.2026",e:["50 mm","f/2,8","1/2000 s","ISO 100"],s:[2400,1421]},{i:63,p:42,r:[12,62.44,378,160.92],c:"#928a73",l:"Parangtritis, Java",d:"05.08.2026",e:["29 mm","f/3,2","1/250 s","ISO 100"],s:[2400,1021]},{i:62,p:43,r:[30,16.98,378,251.83],c:"#898b78",l:"Parangtritis, Java",d:"05.08.2026",e:["18 mm","f/10","1/160 s","ISO 100"],s:[2400,1600]},{i:26,p:44,r:[12,21.28,378,243.24],c:"#898271",l:"Nanzo-in, Sasaguri",d:"21.04.2026",e:["18 mm","f/2,8","1/500 s","ISO 100"],s:[2400,1544]},{i:46,p:45,r:[30,15.97,378,253.86],c:"#99521f",l:"Kuala Lumpur",d:"17.05.2026",e:["212 mm","f/5,6","1/1000 s","ISO 500"],s:[2400,1612]},{i:40,p:46,r:[12,15.88,378,254.03],c:"#4b4a49",l:"Shibuya, Tokyo",d:"05.05.2026",e:["19 mm","f/5,6","1/30 s","ISO 800"],s:[2400,1613]},{i:60,p:47,r:[30,16.37,170.56,253.05],c:"#282626",l:"Kawah Ijen, Java",d:"03.08.2026",e:["18 mm","f/2,8","1/8 s","ISO 6400"],s:[1616,2400]},{i:55,p:47,r:[205.56,16.37,202.44,253.05],c:"#7b7b7b",l:"Jewel Changi, Singapour",d:"16.07.2026",e:["25 mm","f/2,8","1/250 s","ISO 100"],s:[1920,2400]}],etapes:[{n:"Langkawi",d:"16.03",x:165.22,y:129.51,k:"lgk"},{n:"Kuala Lumpur",d:"29.03",x:170.57,y:138.34,k:"kl"},{n:"P\xF9 Lu\xF4ng",d:"06.04",x:180.19,y:89.22,k:"pl"},{n:"Ninh B\xECnh",d:"08.04",x:182.26,y:90.02,k:"nb"},{n:"Baie d\u2019H\u1EA1 Long",d:"10.04",x:185.49,y:88.04,k:"hl"},{n:"H\u1ED9i An",d:"12.04",x:188.88,y:102.64,k:"ha"},{n:"H\xF4-Chi-Minh-Ville",d:"14.04",x:184.36,y:117.1,k:"hcm"},{n:"Kuala Lumpur",d:"17.04",x:170.57,y:138.34,k:"kl"},{n:"Fukuoka",d:"21.04",x:249.8,y:48.56,k:"fuk"},{n:null,d:"",x:247.78,y:47.9,k:"iki"},{n:null,d:"",x:248.31,y:49.85,k:"ima"},{n:"Beppu",d:"24.04",x:252.75,y:49.58,k:"bep"},{n:null,d:"",x:251.06,y:47.6,k:"kok"},{n:"Himeji",d:"27.04",x:261.57,y:44.42,k:"him"},{n:"Kyoto",d:"28.04",x:264.55,y:43.82,k:"kyo"},{n:null,d:"",x:267.72,y:42.16,k:"seki"},{n:"Mont Fuji",d:"03.05",x:272.77,y:42.5,k:"fuj"},{n:"Tokyo",d:"05.05",x:275.39,y:41.55,k:"tok"},{n:"P\xE9kin",d:"10.05",x:211.13,y:26.82,k:"pek"},{n:"Kuala Lumpur",d:"16.05",x:170.57,y:138.34,k:"kl"},{n:"Penang",d:"26.05",x:166.74,y:132.06,k:"pen"},{n:"Singapour",d:"29.05",x:176.53,y:143.44,k:"sin"},{n:"Kuala Lumpur",d:"02.06",x:170.57,y:138.34,k:"kl"},{n:"Hano\xEF",d:"02.07",x:182.04,y:87.66,k:"han"},{n:"Mai Ch\xE2u",d:"04.07",x:180.19,y:89.22,k:"pl"},{n:"Bangkok",d:"07.07",x:167.34,y:108.74,k:"bkk"},{n:"Phuket",d:"09.07",x:161.36,y:125.28,k:"phu"},{n:"Singapour",d:"15.07",x:176.53,y:143.44,k:"sin"},{n:"\xCEles Perhentian",d:"22.07",x:173.44,y:130.65,k:"per"},{n:"Yogyakarta",d:"30.07",x:194.51,y:168.72,k:"yog"},{n:"Mont Bromo",d:"31.07",x:201.62,y:168.97,k:"bro"},{n:"Kawah Ijen",d:"02.08",x:205.18,y:169.3,k:"ije"},{n:"Parangtritis",d:"05.08",x:194.51,y:168.72,k:"yog"},{n:"Kuala Lumpur",d:"06.08",x:170.57,y:138.34,k:"kl"},{n:"Penang",d:"11.08",x:166.74,y:132.06,k:"pen"}],carte:{coast:[[38.4,111.9,39.6,111.8,40.5,112.1,39.4,112.6,38.3,112.8,38,112.7,37.2,112.2,37.5,111.8,38.1,111.7,38.4,111.9],[177.1,118.2,177.1,118.7,177,119.2,176.8,118.6,176.5,118.2,176.9,118.1,177.1,118.2],[289.3,110.1,289,109.9,289,109.6,289.4,109.3,289.6,109.1,289.8,109.2,289.4,109.7,289.3,110.1],[161.5,125.1,161.2,125.5,161.1,125.1,161.2,124.5,161.6,124.6,161.5,125.1],[223.8,82.9,223.5,83.7,223.4,85,223,84.7,222.9,84.3,222.7,83.7,222,83.2,221.7,82.6,221.3,81.3,221.5,80.6,221.4,79.8,222.8,77.3,223.5,76.3,223.9,75.7,224.8,75.3,225.1,75,225.5,74.9,225.7,75.2,226.2,75.4,226.4,75.8,226.1,76.5,226.1,77.2,225.9,77.9,225.6,78.4,225.1,80.5,224.9,81.3,224.3,82.5,223.8,82.9],[110.7,119.8,111.5,119.9,111.8,120.3,112.7,121.1,114.1,123,114.1,123.5,114.5,123.7,114.7,124.5,115.3,125.5,115.4,125.7,115.8,126.5,115.9,126.8,115.9,127.9,115.6,128.7,115.3,129.2,114.6,129.8,112.8,130.5,112.1,130.6,111.5,130.4,111,130,110.8,129.4,110.4,128.1,110.2,126,109.9,124.7,110.1,124,110.1,124.7,110.2,124.7,110.3,123.7,110.6,122.9,110.6,122.4,110.9,121.8,111.1,121.2,111,120.5,111.6,120.8,111.9,120.7,111.5,120.4,110.9,120.3,110.6,120,110.7,119.8],[245.2,44.5,244.9,44.7,244.5,44.3,245.1,43.8,245.2,44.5],[243.3,44.5,243.3,44.8,242.8,44.7,242.7,44.3,242.9,44.1,243.3,44.5],[238.3,46,237.9,45.7,238.3,45.3,238.7,45.5,238.3,46],[239,34.5,239,34.9,238.8,34.9,238.6,34.4,238.7,34.2,239,34.5],[238.1,44.8,237.9,44.8,237.6,44.3,237.8,44.1,238.1,44.4,238.1,44.8],[238.5,49.8,238.3,49.8,238.1,49.5,238.5,49,239.5,48.7,240.1,48.8,240,49.4,239.2,49.7,238.5,49.8],[325.2,169.8,325.6,170.5,325.4,170.8,325.2,170.6,324.7,170.4,324.6,169.9,323.7,170,323.7,169.7,324,169.6,324.3,169.1,324.7,169.1,324.8,169.6,325.2,169.8],[330.7,172.7,331.3,173.1,332.3,173.1,333.1,173.6,333.6,174.1,333.6,174.3,333.2,174.5,332.3,174.2,331,174.1,330.7,174,330.3,173.4,330.3,172.9,330.7,172.7],[331,170.6,330.4,170.2,329.6,169.9,328.5,169.2,327.5,168.5,327.4,168.2,327.1,167.9,327.9,168,328.9,168.9,329.2,168.9,329.8,169.2,330.9,170,330.8,170.3,331,170.6],[324.4,167.3,324.3,167.5,324,167.3,323.4,167.3,322.8,166.9,322.3,166.1,321.6,165.6,321.7,165.3,322,165.4,322.4,165.7,323.2,166,323.4,166.2,323.5,166.7,324,167.1,324.4,167.3],[333.4,170,334.1,170.8,334,171.4,334.6,171.8,334.8,172.5,334.8,172.8,335.1,173.3,335,173.6,334.6,173,333.8,172.4,333.5,171.8,333.2,170.9,333.3,170.6,333,170,333.4,170],[176.9,143.3,176.4,143.5,176,143.3,176.1,143.1,176.4,143,176.9,143.3],[283.8,-2,284.1,-1.8,284.5,-1.1,284.7,-.2,285.1,.6,285.7,.6,285.8,.8,286.1,2.4,285.7,3.7,285.6,2.9,285.5,1.9,285.3,1.6,284,1.4,283.6,1,283.3,1,282.8,1.6,282.3,3.5,281.9,4.1,281.6,3.8,281.3,2,281.4,1,281.8,-.8,281.7,-1.6,281.7,-2],[309.3,.2,308.8,.7,308.5,.4,308.9,.3,309.8,-.6,310.1,-.8,309.3,.2],[302.9,5.2,302.3,5.4,302.9,4.4,303.2,4.3,303.7,3.7,304.6,3,305.3,3,304.4,3.8,304.3,4.1,303.5,4.7,302.9,5.2],[299.9,6.5,299,6.9,298,7.8,297.3,7.8,297.1,8.4,296.4,9,296.1,9.5,295.8,9.6,295.2,10.1,295.4,9.4,295.9,9.1,295.9,8.7,296.7,8,297.1,7.5,298,6.9,298.2,6.3,298.4,6.7,299.2,6.6,300,5.8,300.4,5.7,300.6,5.8,300.5,6.5,299.9,6.5],[294.7,12.6,294.5,12.3,295,12.1,295.2,12.4,294.7,12.6],[293.3,9.7,293.7,10,294.3,9.9,293.6,10.5,293.1,10.7,292.5,11.2,292.1,11.8,291.6,12.2,291.5,12.9,291.2,12.6,291.3,12.1,291.8,11.6,292.6,10.6,293.1,9.7,293.3,9.7],[224.1,94.7,224.5,94.9,225.5,95.4,226.1,95.7,226.7,95.6,227,95.1,227.2,95.1,227.4,95.4,227.4,95.8,227.1,96.3,227,97.5,227.2,98.2,227.6,98.5,227.7,98.9,228,99.1,227.7,99.9,227.2,101,227,101.8,226,102.1,225.5,102.5,225.4,102.8,225.5,103.2,224.9,104.2,225.3,105.2,225.7,105.9,225.5,106.1,225.6,106.6,225.9,107.5,226.2,107.8,226.8,108.2,227.2,108.2,227.4,108,227.1,107.6,227.9,107.1,228.9,107.3,229.2,107.5,229.5,108.1,229.5,108.6,230,108.7,230.1,108.5,230.1,108.1,230.2,107.8,230.5,108.1,231.3,108.3,231.7,108.6,231.6,108.8,231,108.8,230.8,109,231,109.3,231.6,110.1,231.5,110.5,232,110.6,232.5,110.7,232.5,111.4,232.3,112.1,231.8,111.7,231.9,111,231.1,111.1,230.4,110.7,230.2,110.7,230.1,110.2,229.8,109.6,229,109.2,228.2,108.3,227.9,108.3,228,109,228.2,109.2,228.4,109.7,228.4,110.1,228.2,110.3,228,110.1,227.7,109.4,226.8,108.6,226,108.2,225.6,108.2,225.1,108.6,224.8,109,224.4,109,223.8,108.7,223.6,108.7,223.4,108.3,223.1,108.3,222.8,108.6,222.8,107.5,223,107.2,223.6,106.6,223.7,106.2,223.5,106,223,105.8,222.7,105.5,222.6,105.8,222.7,106.6,222.3,106.7,221.8,105.7,221.3,105.6,221.2,104.8,220.9,103.9,220.8,102.8,220.4,102.3,220.4,101.6,220.6,101.4,221.2,101.8,221.5,102.2,222,102.1,222.1,101.7,221.9,100.8,221.9,100.1,222.2,99.5,222.2,98.2,222,97.6,222.5,96.1,222.7,95.5,222.7,95.1,223.3,94.8,224.1,94.7],[213.7,123.6,213.4,123.8,213.5,123.4,213.7,122.9,215.2,121.4,215.6,121.3,217,119.9,217.6,119.2,217.9,118.9,218.4,118.3,218.9,117.9,219.2,117.4,219,116.9,219.7,115.5,219.8,115.7,219.8,116.6,220.2,117.7,219.9,118.1,219.3,118.4,219.1,118.6,218.8,119.1,217.7,119.5,217.7,119.9,217.1,120.9,216.7,121.4,215.9,121.8,215.5,122.4,214.7,123,214.4,123.1,214.2,123.4,213.7,123.6],[227.9,114.8,228.3,114.9,228.6,114.8,229.1,115,229,115.2,229.8,115,229.7,115.5,229.5,115.9,229.2,116.3,228.8,116.5,228.7,117,228,117.3,227.1,117.5,226.5,118,226.4,117.9,226.5,117.5,226.5,116.8,226.7,116.2,226.9,114.7,226.8,114.4,226.3,114.3,226.5,114,227.4,114.3,227.9,114.8],[229.7,121.9,229.3,121.9,229,121.2,228.1,120.7,227.7,120.1,227.7,119.8,227.9,119.4,228.5,119.3,228.9,119,229,118.5,228.8,117.9,229.2,117.3,229.3,116.8,230,116.5,230.7,116.7,230.9,117.1,230.7,117.7,230.3,118.4,230.1,118.9,229.8,119.7,229.7,120.4,230.2,121.1,230.2,121.3,230,121.7,229.7,121.9],[233.7,115.5,234.1,115.6,234.4,115.4,234.7,115.4,235,116.1,234.9,117.1,235.4,117.6,235.6,118.5,235.3,118.5,235.2,118.8,234.8,118.3,234.9,119.2,234.2,118.8,234.3,118.4,234.1,118.1,234.3,117.4,234.1,116.8,233.9,116.6,233.3,116.7,233,115,233.7,115.5],[235.5,112.2,235.7,112.4,235.7,112.8,236.3,113.1,236.1,113.8,236.2,114.8,236.5,115.6,236.4,115.8,236.8,116,236.9,116.3,236.6,116.1,236,116.2,235.5,116.1,235.3,115.7,234.9,115.5,234.6,114.9,234.8,114.3,234.5,114.3,234,113.6,233.3,113.2,233,112.5,232.9,112.1,233.7,112.2,235.3,112,235.5,112.2],[223,109.5,223.6,109.4,224.2,109.8,224.4,109.6,225.3,110.5,225.1,111.3,225.3,111.9,225,112.5,224.9,112.8,224.5,113,223.7,112.4,223.5,111.8,223.2,111.4,223.2,110.9,222.9,110.4,222.5,110.1,222.3,109.7,222,109.7,222.2,109.4,223,109.5],[237.6,121.2,238.1,121.3,238.1,121.7,238.4,122.2,238.5,122.5,238,123.1,238.1,123.3,238.6,123.5,238.7,124,238.9,124.3,238.8,125.3,239.2,125.8,239.2,127,238.8,127.6,238.4,128,238.1,128.1,238.3,128.4,238.1,129.6,237.9,129.1,237.8,128.4,237.1,126.7,236.8,126.9,236.6,127.4,236.3,127.6,236,128.2,235.9,128.5,236.5,129.1,236.7,129.8,236.7,130.5,236.1,131.4,235.6,131.4,235.5,131,235.6,130.3,235.4,130.2,234.9,130.8,234.6,130.8,233.8,130.4,232.7,129.8,232.3,129.3,232.2,128.6,232.1,128,232.2,127.3,232.5,127,232.7,126.5,232,125.8,231.2,125.4,230.7,125.4,230.4,126.5,229.8,126.2,229.6,125.7,229.3,126.1,228.9,126.2,228.8,125.6,228.3,125.5,227.9,125.8,227.5,126.7,227,127.8,226.5,127.7,226.3,127.4,226.4,127.1,226.7,126.6,226.9,125.4,227.5,124.8,228.4,124.5,229.1,124.4,229.3,124.3,229.3,123.9,229.7,123.4,230.3,123.3,230.5,122.9,231.2,123.1,231.7,123.7,231.8,124.3,231.4,124.7,232.6,124.2,233,123.4,233.3,123.2,233.8,123.4,234.1,123.3,234.3,122.4,234.5,122.2,235.2,122.4,235.4,122,235.9,122.1,236.2,122,236.3,121.7,236,120.2,236.3,120,237.3,120.6,237.6,121.2],[230.4,120.8,230.2,120.5,230.4,119.6,230.4,119.4,230.8,118.9,231.3,118,231.9,116.6,232,116,232.2,115.7,232.2,116.7,232.2,117.1,232.2,117.6,232,118.4,231.3,118.9,230.7,120.4,230.4,120.8],[224.3,130.2,224.4,130.4,224.9,130.4,224.9,130.6,224.6,130.8,224.4,130.6,224,130.7,223.6,130.7,223.5,130.4,223.9,130.2,224.3,130.2],[213,125.2,212.9,125.4,212.7,125.2,212.8,124.7,213,124.7,213,125.2],[220.8,117.9,220.5,118,220.4,117.7,220.6,117.5,221.1,117.7,220.8,117.9],[221.3,113.2,221.7,113,222,113.4,221.9,113.6,221.1,113.6,220.7,113.1,220.8,112.8,221.3,113.2],[221.2,114.5,221,114.6,220.7,113.8,221.2,113.9,221.2,114.5],[228.4,118,228.1,118.1,228.1,117.6,228.4,117.2,228.6,117.4,228.4,118],[233.7,119.9,233.4,120,233.1,120.3,232.4,120.4,231.9,120.3,231.6,119.8,231.8,119.5,232.3,119.3,232.6,118.9,233,118.8,233.7,119.2,233.7,119.9],[221.8,132.5,221.6,132.7,221.4,132.6,220.9,133,220.6,133,220.6,132.8,221.6,132.3,221.8,132.5],[226.8,129.2,226.5,129.3,226,128.7,226.1,128.6,226.7,128.4,227.4,128.7,227.1,129.1,226.8,129.2],[237.8,119.9,237.6,119.7,237.8,119.1,238.1,119.8,237.8,119.9],[236.8,119.5,236.2,119,236.3,118.4,236.7,118,236.6,118.6,236.8,119.1,236.8,119.5],[226.3,109.3,226.9,109.5,226.9,109.8,226.6,110.3,226.1,109.9,226.2,109.2,226.3,109.3],[226.8,112.7,226.6,113.4,226.5,113.1,226.4,112.6,226.6,112,227,111.8,226.8,112.7],[228.4,112.8,228.2,112.9,227.7,112.4,228.2,112.3,228.4,112.5,228.4,112.8],[230.1,111.3,230.3,111.7,229.5,110.9,229.2,110.7,229.5,110.5,230.1,111.3],[231.3,112.9,231.8,113.2,232.2,113.8,232.2,114.4,231.4,113.7,230.8,113.1,230.5,113.1,229.8,113.9,230.1,112.5,230,112,230.6,112.2,231.3,112.9],[233.1,109,232.6,109.3,232.2,109,232.4,108.6,232.4,108.1,232.7,107.8,233.2,108.4,233.2,108.9,233.1,109],[226.7,105.1,226.5,105.5,226.6,105.8,226.3,106.1,226.4,105.7,226.1,105.3,226.1,105,226.7,105.1],[237,127.8,236.7,127.4,236.8,127.1,237,127.3,237,127.8],[233.8,115.1,233.4,115.1,233.1,114.6,233.5,114.5,233.8,115.1],[231.3,121.4,231.3,121.7,231,121.8,230.7,121.5,231.1,121.3,231.3,121.4],[312,160.1,311.8,160.3,311.3,159.8,311.2,159.4,311.2,158.8,311,158,310.3,157.1,309.8,156.7,309.2,156.5,308.1,155.7,306.5,154.7,305.8,154.6,306.1,154.5,306.1,154.1,307,154.7,307.2,154.9,307.9,155.1,308.8,155.8,309.4,156,309.8,156.4,312.1,158.3,312.4,158.7,312.4,159,312.2,159.4,312.1,159.9,312,160.1],[309.1,158.9,309.2,158.9,309.6,158.6,309.8,158.8,310.4,159,310.3,159.4,310.4,160.1,310,160.7,309.3,160.8,309.3,161.2,309.7,161.8,309.5,162.1,308.9,162.4,308,162.3,307.7,162.9,307.2,163.4,306.7,163.6,306.3,163.7,305,164.3,302.8,164.4,302.4,163.9,301.8,163.8,301.4,163.9,300.5,163.3,299.4,162.9,299.2,162.7,299.2,162.3,299.5,162.1,299.8,162.2,301,162.1,301.7,162.4,302.3,162.4,302.8,162.2,303.3,162.3,303.7,162,303.9,160.9,304.3,161,304,161.3,304.1,162,304.3,162.3,304.6,162.3,305.2,162.1,305.5,162.3,306.4,162,306.9,161.1,307.4,160.7,308.1,160.6,308.4,160.5,308.4,159.8,308.1,159,308.2,158.6,308.8,158.6,309.1,158.9],[298.3,163.1,297.9,162.9,297.7,162.5,297.7,162.2,298.4,162.5,298.3,163.1],[286.1,170.5,285.5,170.3,285.4,170.2,286.1,170.2,286.1,170.5],[296,162,295.5,161.7,295.9,161.3,296.1,161.5,296,162],[295.7,152.4,296.6,152.6,296.1,153,295.3,153,294.8,152.9,294.3,153.1,294.6,152.4,295.7,152.4],[286.1,170.9,285.8,170.9,285.1,170.3,285.7,170.6,286.1,170.9],[320.2,165.5,319.6,166,319,165.9,318.5,165.6,318.2,165,318.1,164.4,317.6,164.2,317,163.5,316.8,162.9,316.8,162,317.6,162.3,317.8,162.5,318.2,163.2,318.6,163.5,318.9,164,319.3,164.2,319.8,164.6,320.2,165.5],[261.3,126.6,261.1,126.6,261.1,126.2,261.5,125.8,261.3,126.6],[165.5,129.1,165.7,129.4,165.2,129.7,164.9,129.3,165.5,129.1],[197.3,140.3,197.1,140.3,197.1,139.4,197.3,139.5,197.3,140.3],[257.9,39.8,257.6,39.9,257.5,39.5,257.7,39.3,257.9,39.8],[271.6,34.2,271.5,34.1,271.6,33.6,271.4,33.6,271.5,33,272.1,32.4,271.9,33.3,272.3,33.3,272.1,33.9,271.6,34.2],[262.2,46.2,261.9,46.5,261.5,46.2,262,45.6,262.4,45.4,262.2,45.9,262.2,46.2],[250.4,59.4,249.9,59.4,249.7,59,250,58.7,250.5,59,250.4,59.4],[251.3,58.9,251,59,251.2,58.1,251.4,57.7,251.6,57.7,251.6,58.2,251.3,58.9],[248.9,53,248.6,53.1,248.6,52.6,248.7,52.1,249.1,52,249.2,52.7,248.9,53],[246.6,46.8,246.4,46.7,246.5,46.1,246.8,46.2,246.6,46.8],[246.9,46,246.6,46,246.8,45.2,247.1,44.9,247.2,45.4,246.9,46],[245,51.2,245.4,51.3,245.6,51.6,245.2,51.9,244.9,51.7,245,51.2],[279.2,6.4,279.1,6.7,278.9,5.9,279.1,6,279.2,6.4],[246.1,51,245.9,50.7,246.2,50.1,246.3,50.5,246.1,51],[247.2,49.8,246.9,49.9,247.2,49.4,247.5,49.3,247.2,49.8],[254.9,47.4,255.4,47.5,255.1,47.7,254.7,47.6,254.9,47.4],[286.8,11.2,287.5,11.2,288.6,11.8,289.4,11.8,290.9,10.3,291,10.7,290.4,12.1,290.3,12.5,290.9,14.3,291.3,14.4,291.9,13.9,292.3,14,291.7,14.3,291.4,14.8,291,14.7,290.1,15.3,289,15.6,287.8,15.5,287.2,15.9,286.1,16.9,285.5,17.9,285.3,18.8,285.1,19.2,283.1,18.2,281.3,17,280.1,17.1,278.9,17.9,278.2,17.1,277.5,17.1,277.3,17.3,277.1,17.9,277.4,18.4,277.8,18.7,278.2,18.7,279.4,19.9,279,20.1,278,19.8,277.6,20.4,277.3,20.9,276.6,21.3,276.3,21.1,276.2,20.7,276.5,19.5,276.4,18.9,275.9,18.4,275.7,17.7,275.9,16.7,276.5,16.4,277.4,15.6,277.6,15.2,277.3,14.8,277.3,14.3,277.6,14.1,278.4,14.6,279.4,14.7,279.8,14.7,280.1,14,280.1,13,280.6,11.9,280.8,11.5,280.8,10.6,281.1,9.8,281.1,8.8,281,8,280.6,7.1,280.8,6.2,281.6,5.7,282.9,7.3,283.7,8.4,284.2,9,285.3,10.1,286.3,10.8,286.8,11.2],[251.9,48.5,252.5,48.6,253,48.3,253.3,48.5,253.4,48.8,252.9,49.6,253.9,49.7,253.7,50.1,254,50.3,253.9,50.6,254.2,50.8,254.1,51,253.4,51.8,253,53.1,252.7,54.2,252.7,54.8,252.3,55.7,251.6,55.6,251.7,56.2,251.1,56.7,250.5,57,250.8,56.1,250.6,55.1,250.8,54.7,250.4,54.7,250.1,55.5,250.4,56.1,250.3,56.4,249.2,56.1,249,55.7,249.4,55.6,249.5,55.1,249.2,54.5,249.2,53.5,249.5,53.3,249.9,52.8,250.4,51.8,250,51.6,250.2,51.4,250.1,51.1,249.7,50.2,249.3,49.9,249,50.2,249.1,51,249.5,51,249.6,51.5,249.3,51.6,248.8,51.3,248,51.9,248.2,51.4,247.8,50.9,247.8,50.3,248.2,50.9,248.6,51,248.4,50.4,247.5,49.7,247.7,49.3,248.2,49.4,248.2,49.1,248.8,48.8,249.1,48.5,249.6,48.4,250,47.7,250.6,47.4,251.3,47.6,251.6,48.3,251.9,48.5],[260.7,46.3,261.4,46.4,261.4,47.1,261.7,47.8,260.7,48.5,260.3,49.1,260.2,49.7,259.6,49,259.3,48.9,258.7,48.8,257.7,49.3,257.2,50.4,257,50.6,256.8,51,256.5,51.3,255.9,51.3,256.1,50.8,255.5,50.8,255.3,50.3,255.6,49.5,255.3,49.4,255.3,49.1,254.4,49.4,255.9,48.2,256.3,47.2,256.9,46.9,257.3,47.4,258.5,47.1,258.7,46.8,258.6,46.4,258.9,46.4,259.5,46,259.9,46,260.7,46.3],[279.6,21.5,280.2,21.4,280.1,22.5,280.2,23.8,280.2,24.3,280.8,24.7,281.2,25.4,281.7,27.2,281.7,28.5,281.5,29.6,280.8,30.1,280.5,30.9,280.3,32.1,279.3,32.4,278.9,33,278.8,33.7,279,34.6,279.1,35.4,278.9,37,278.4,37.6,277.9,38.7,277.8,39.7,277.9,40.3,278.6,41.4,278,41.6,277.5,42.1,277.4,42.9,277.2,43.2,276.4,43.7,276,44.2,275.7,44,275.8,43.8,275.7,42.9,276.5,42,276.2,41.6,275.8,41.6,275.6,42.2,275.3,42.5,275.5,43,275.2,43.4,274.8,42.8,274.1,42.9,273.8,43.5,273.8,44,273.5,44.7,273.2,45.1,272.8,44.9,272.9,43.9,273.2,43.8,272.7,43.4,272.3,43.6,271.7,44.4,271.2,45.2,270.6,45.1,269.4,45,268.1,45.3,268.7,44.8,268.7,44.6,268,44.6,267.6,44.5,267.5,43.7,267.1,43.9,266.7,44.9,266.9,45.2,267.6,45.7,267.5,46.1,266.7,46.3,266.1,46.6,265,48.7,264.3,48.9,263.7,48.7,263.4,48.1,262.9,47.5,262.8,47.2,262.7,46.2,263.2,45.9,263.5,45.5,263.6,45.1,263.4,45,262.5,45.1,261.7,44.6,261.3,44.6,260.2,44.9,259.6,45.4,258.1,45.8,257.3,46.2,257,46.1,256,46.4,255.3,46,255,46.1,254.8,46.4,254.6,47.7,253.4,47,252.7,47.1,252,47.4,251.6,47.1,251.2,47.3,251.1,46.3,251.4,45.9,252.4,45.8,253.1,45.1,253.8,44.8,254.3,44.2,254.9,43.8,255.9,42.8,256.1,42.4,256.7,42.1,257.6,42,257.9,42.3,258.6,42.1,259.3,42.2,260.3,42,260.9,41.7,262.1,41.6,262.9,41.3,263.2,41.4,263.1,41.9,263.3,42.1,264.3,42.2,264.9,41.8,265.4,41.3,265.2,40.5,265.6,39.7,266.2,39.2,267.1,37.9,267.2,37.2,267.2,36.3,267.5,35.7,268.8,35.2,268.9,35.5,268.4,36.1,267.7,36.4,267.9,36.9,268,37.6,268.3,37.8,268.9,37.8,269.4,37.2,270.5,36.8,271.6,36.3,272.2,35.7,272.6,35.1,273.1,34.1,274.1,33.5,274.6,33.1,274.8,32.2,275.1,31.5,275.7,30.5,276,29.2,276.3,28.6,276.4,27.4,276.1,26.9,275.5,26.7,276,26.4,276.3,25.3,276,24.3,276.3,23.8,276.6,23.7,277,23.4,277.2,22.8,277.1,22.2,277.3,22,277.9,22.1,278.1,23.2,278.4,23.4,278.8,23,279.3,23.3,279.5,23.1,279.7,22.5,279.5,21.9,278.4,22.3,278.6,21.3,278.8,21,279.3,21.2,279.6,21.5],[231.8,77.9,231.2,77.9,231.5,77.5,231.9,77.7,231.8,77.9],[243.8,70.7,243.5,71,242.8,71.3,242.9,71.7,242.5,71.9,242.6,72.2,242.2,72.4,242.4,71.8,242.4,71.4,243,70.9,242.9,70.6,243.3,70.7,243.7,70.3,243.8,70,244,70.2,243.8,70.7],[245.9,67.4,245.6,67.4,245.6,67,245.7,66.8,245.9,67.4],[247.1,65.9,246.9,66.1,246.3,65.7,246.8,65.4,247.3,65.3,247.8,64.9,247.7,65.2,247.1,65.7,247.1,65.9],[45.1,69.9,44.4,70.6,44.2,70.5,43,70.9,42.8,70.7,43.9,70.2,43.9,69.8,44.3,69.9,45.2,69.6,45.1,69.9],[159,143,159.6,143.7,159.8,143.8,160.2,144.3,160.1,145.3,159.9,145.4,159.5,145.4,159.3,144.7,158.8,144.4,158.5,143.7,157.9,143.1,158.3,143.1,158.6,142.8,159,143],[163.6,151.9,163.3,151.9,162.8,151.6,162.1,150.3,162.3,149.7,162.8,149.5,163.3,150.4,163.5,151,163.9,151.5,163.9,151.8,163.6,151.9],[211.8,170.8,211.4,171.4,211.6,171.6,211.1,171.7,210.1,171.6,209.7,171.4,209.7,171.2,210.2,171.2,210.2,170.4,210.6,170,211.1,169.7,211.8,169.9,212.1,170.2,211.8,170.8],[208.5,169.6,208.8,169.7,209.2,170.3,208.8,170.6,208.2,170.8,207.9,171.4,207.5,171.4,207.7,171.1,207.4,170.7,206.8,170.3,206.2,170.2,205.9,169.9,205.8,169.5,206.8,169.6,207.3,169.6,207.7,169.3,208.5,169.6],[182.6,151.6,182.9,152.2,183,153,183.5,153.8,184.7,154.1,184.3,154.5,184.1,155,184.3,155.5,183.8,155.4,183.1,155,182.4,154.8,182.2,154.3,182.3,153.9,181.9,153.4,181.9,153,181.2,152.7,180.6,152.9,180.1,152.6,180.2,152.3,180.7,152,180.7,151.6,181.3,151.2,181.6,151.8,181.8,151.6,181.7,151.2,182.2,151.1,182.6,151.6],[229.8,159.6,229.9,160.3,229.5,160.1,229.3,160.7,229.3,161.3,229.5,161.2,229.9,161.6,229.5,162,229.3,161.9,228.8,162.7,228.4,162.6,228.2,162.3,228.4,161.7,228.7,161.4,228.9,160.3,228.9,159.8,229.2,159.3,229.5,159.2,229.8,159.6],[228.4,161.6,228.1,161.9,227.4,161.7,227.5,161.2,227.7,161,227.5,160.4,227.6,160.2,228.5,159.8,228.6,159.9,228.7,160.6,228.3,161.2,228.4,161.6],[188.8,136.8,188.5,136.9,188.2,136.8,188.6,136.5,188.2,136.4,188,135.8,188.5,135.4,189,136,189.1,136.4,188.8,136.8],[188.5,155.3,188.4,155.7,187.9,155.9,187.6,155.5,187.5,155.7,186.9,155.9,186.9,154.7,187.1,154.1,187.5,154,188.2,154.2,188.6,154.4,188.8,154.8,188.5,155.3],[263.5,148.8,264.9,149,265.6,149.7,266.2,150,266,150.2,265.5,150.4,264.9,150.2,264.7,150.1,264.5,149.3,264.2,149.4,263.8,149.2,263.5,148.8],[263.7,151.4,264.8,151.5,265.7,151.6,266.3,151.7,267.2,151.8,267.6,152,266.5,152.2,265.7,152.1,264.8,151.8,263.8,151.6,263.7,151.4],[250.9,147,251.5,147.1,252.2,147.4,252.3,147.8,252,148,251.4,148,250.9,147.6,250.5,147.2,250.4,147.2,250.7,147.8,251.1,148,251.1,148.1,250.7,148.2,250.5,147.8,250.2,148,250,147.7,249.3,147.6,249.4,147.3,250.9,147],[244.4,141.3,243.9,141.4,243.7,140.7,244,140.2,244.4,139.9,244.8,139.8,245,140.2,244.8,140.9,244.6,141.2,244.4,141.3],[243.5,151.6,243.3,151.7,242.4,151.7,241.9,151.8,241.4,151.5,241.6,151,242.2,150.7,242.9,151,243.5,151.4,243.5,151.6],[237.8,153.8,237.5,153.7,237.2,152.7,237.4,152.4,237.6,152.5,237.5,153,237.8,153.5,237.8,153.8],[237.7,151.9,238.5,152,238.4,152.1,237.5,152.3,237.2,152.3,236,152.3,235.9,152.1,236.3,152,236.8,152,237.7,151.9],[234.8,151.7,235.7,152,235.7,152.2,235.2,152.2,234.9,152.4,234.4,152.2,233.9,152.5,233.2,152.5,233,152.1,233.1,151.7,233.9,151.5,234.8,151.7],[252.3,169.1,251.7,169.1,251.6,168.8,251.8,168.3,251.9,168.2,252.1,167.7,252.4,167.5,252.9,166.8,253.2,166.7,253.4,166.9,253.2,167.1,253.3,167.6,253.1,168.1,252.4,168.8,252.3,169.1],[239.8,168.2,239.8,168.4,239.2,168.6,238.9,169,237.9,168.8,237,169.1,237.1,168.8,237.5,168.2,238.2,168.3,239.3,167.9,239.8,168.2],[233.7,169.5,234.6,169.6,235.2,169.7,235.1,170.1,233.3,170.4,233.1,170.2,233.3,169.6,233.7,169.5],[251.4,150.6,251,150.6,250.8,150.5,250.5,149.6,251.1,149.5,251.6,149.7,251.4,150.6],[156.2,132.6,156.6,132.6,157.2,132.4,158.2,132.6,158.9,132.5,159.3,132.7,160.1,133.5,160.4,134.1,161.1,134.8,161.1,135.4,161.2,135.7,162.2,136.2,162.5,136.6,163.6,137.1,164.6,137.9,165.2,138.2,165.7,138.8,166.3,139.7,166.9,140.3,167.2,140.8,167.8,141.2,168.4,141.6,168.2,141.1,168.2,140.8,168.5,140.7,168.8,140.8,169.5,141.4,169.8,142.2,170,142.3,170.8,142.5,171.5,143,171.9,143.5,172.1,144.3,172.7,144.8,173.8,145,174,145.2,174.4,145.6,174.2,145.9,173.6,146.2,172.9,146.4,173.6,146.3,174.2,146.1,175.1,145.6,175.5,145.7,176,146.2,176.4,146.9,175.4,147.5,175.3,148,175.6,148.3,175.4,148.5,175.6,149.1,176.2,149.4,177.5,149.9,177.9,149.9,178.2,150.8,178.4,152,178.5,152.3,179.3,152.8,179.2,153.2,178.8,153.6,178.7,154,179,154.1,179.4,153.7,179.8,153.5,180.8,153.6,181.3,153.9,182.2,155,182.6,155.6,182.6,155.9,182.2,156.4,182,157,182,157.3,182.3,157.7,182,158.5,182.1,159.6,182.1,160.8,182,162.7,181.8,163.1,181.4,163,181.1,162.7,180.7,162.3,179.9,162.9,178.7,162.2,178.6,162.6,178.8,163.3,178.6,163.3,177.1,161.9,176.5,161,175.3,160.3,174.6,159.7,174,159.3,172.9,158.5,172.5,158,171.8,156.9,170.9,156.3,170.3,155.7,169.5,154.5,169,154.1,168.5,153.5,168.3,152.9,168.3,152.3,167.2,150.6,167,150,166.8,149.3,166,148.3,165.5,147.9,165.1,147.1,164.8,146.7,164.1,146.4,163.6,146,163.3,145.1,163,144.2,162.6,142.9,162.3,142.3,161.9,141.8,160.4,140.8,159.8,140.7,159.6,140.5,159.3,139.1,158.7,138.8,157.5,137.1,157.1,136.8,156.3,136.6,156.1,136.5,155.5,135.8,154.8,135.2,153.5,133.9,152.7,132.4,152.8,132.1,152.7,131.6,153.2,131.5,153.9,131.5,154.4,131.8,155.2,132.4,156.2,132.6],[228.7,170.8,227.9,171.2,226.8,171.2,226.1,171.5,225.6,171.6,225.4,171.4,225,171.4,224.7,171.7,224.3,171.6,223.9,171.7,222.6,171.4,221.9,171.4,221.4,171.3,220.8,171.5,220.5,171.1,220.7,170.3,220.8,170.4,221.7,169.9,222.7,169.8,223.1,170,223.5,170,224.6,170.5,225.2,170.8,225.7,170.5,226.5,170.4,227.3,170.9,227.8,170.8,228.1,170.3,228.9,170,229.1,169.7,228.7,169.7,228.9,169.4,229.3,169.6,229.3,170,228.8,170.5,228.7,170.8],[221.1,173,221.7,173.3,221.9,173.7,222.3,173.7,222.6,173.9,223.4,174.8,223,175.3,222.3,175.5,221.5,175.3,220.9,174.6,220,174.1,219.3,174.1,218.5,173.9,218.2,173.4,218.4,173.1,218.8,173,220,172.9,220.5,173,220.9,172.8,221.1,173],[216.2,170,216.5,170.1,216.9,169.9,217.2,169.9,217.5,170.3,217.9,169.9,218.3,170.1,218.4,170.7,218.7,171,218.3,171.2,218,171.1,217.6,171.2,217.6,171.4,216.9,171.5,216.6,171.4,216.6,171,216.1,171.5,215.2,171.7,214.8,171.7,214.2,171.9,213.4,172,213,172.2,212.2,171.9,212.3,171.4,212.2,171,212.3,170.6,212.7,170.5,213.2,170.2,213.8,170.3,214.4,170.3,215,171.1,215.5,171.2,216.2,170.8,215.8,170.5,215.5,170.4,215,170.1,214.9,169.6,215.3,169.4,215.9,169.5,216.2,170],[234.5,144.3,234,144.7,233.3,145.7,232.9,145.9,231.4,146.2,230.1,146.1,229.6,145.7,227.4,145.7,226.1,145.8,225,145.6,223.9,145.8,223,145.6,222.3,145.6,222,145.8,221.6,146.3,221.3,146.9,221.1,147.5,221.1,148.2,221.3,148.8,221.8,149.5,222.5,149.9,222.9,150.8,223.9,150.9,224.2,150.7,224.6,150.1,225.3,149.4,225.6,149.3,225.9,149.6,226.5,149.6,227.4,149.1,228.4,149.1,229,149.1,228.9,148.8,229.8,148.6,230.4,148.8,230.5,149.1,230.4,149.8,230,149.8,229.5,149.4,228.8,149.7,228,150.7,227.5,151.1,227,151.4,226.2,151.7,225.8,152.1,225.4,152.3,224.9,152.1,224.8,152.4,225.2,152.6,225.4,152.9,225.8,153.1,226.2,153.4,226.8,154.6,227.4,155,227.4,155.4,227.7,155.8,227.4,156,227.3,157,227.8,157.3,228.3,157.8,228.5,158.3,228.8,158.2,229,158.3,229,159,228.6,159.2,227.9,159.2,227.2,159.4,226.7,159.8,226.8,160.2,226.3,160.4,225.4,160.1,225.2,159.6,225.3,158.8,225.5,158.3,225.3,158.1,224.7,157.8,223.6,156.8,223.6,156.4,223.9,155.8,224,155.3,224,154.6,223.8,154.4,223.2,154.3,222.9,154.4,222,154.9,221.8,155.4,222.1,156.2,222.3,157.2,222.1,157.6,222.1,158.3,222.2,160,221.9,160.7,221.8,161.2,222.1,161.9,222.2,162.4,221.9,162.3,220.9,162.4,220.3,162.7,219.8,162.5,219.3,162,219.3,161.7,219.7,160.5,219.7,160.1,220,159.2,220,158.1,219.7,157.4,219.7,156.8,219.5,156.6,219,156.6,218.3,156.8,217.9,156.4,217.8,155.7,217.9,155.1,217.7,154.6,217.9,154.3,218.6,153.9,218.8,152.9,219.2,152.3,219.3,152,219.1,151.6,219.2,150.9,219.3,150.4,219.7,149.5,220.3,148.9,220.6,149.4,220.4,148.3,220.3,147.2,220.7,146.9,220.5,146.3,220.8,145.8,221.2,145.4,221.2,145.1,221.9,144.3,222.1,144.6,222.5,144.7,222.7,144.6,223.1,144.1,223.6,143.4,224,143.3,224.4,143.5,224.9,143.6,225.5,144.1,226.2,144,226.9,144.2,227.8,144.2,229,144.7,229.2,144.5,230.1,144.4,231.7,144.7,231.9,144.7,232.8,144.2,233.2,143.7,233.6,143.6,233.7,143.2,234.3,143,234.8,142.3,235.3,142.5,235.5,142.9,235.2,143.2,234.9,143.7,234.5,144.3],[186.2,163.6,186.5,163.9,187.1,164.2,187.6,164.2,188.3,164.4,188.8,164.3,189.4,164.9,189.6,165.6,189.8,165.8,190.8,165.8,191.5,166,192.1,165.8,193,166.1,194,166.1,194.7,166.2,195.1,165.8,195.5,164.9,196.2,164.8,196.7,165.4,197.2,165.5,197.7,165.4,198.3,165.7,199,165.8,199.2,166.1,200.5,166.1,200.8,167,201.2,167.2,201.2,167.9,201.8,168.2,202.4,168.3,203.8,168.3,204.7,168.1,205.6,168.5,205.7,168.8,205.6,169.9,205.6,170.3,205.8,170.8,206.2,171,206.1,171.3,205.6,171.1,205.3,170.8,205,170.9,203.7,170.5,202.5,169.9,201.8,170,200.9,170.3,199.3,170,197.6,170,197.2,169.9,196.4,169.8,195.2,169.6,193.6,168.8,193.1,168.7,191.5,168.3,190.7,168.3,190,168.2,189.5,168.3,189.2,168.6,188.6,168.5,187.7,168.4,186.7,167.9,186,167.7,184.2,167.5,183.7,167.4,183.6,167,183.9,166.5,183,166.2,182.3,166,180.4,165.9,180.4,165.7,180.7,165.4,181,165.7,181.3,165.4,181.5,164.9,181.9,164.8,182.1,163.9,182.7,163.3,182.9,163.5,184.3,163.7,184.7,163.8,185.2,163.6,185.3,163.3,186.2,163.6],[242.4,144.7,242.8,144.7,243,144.1,243.6,143.8,243.6,143.4,243.7,143.1,244.6,142.7,245,142.7,245.1,143.2,245.1,143.9,244.5,144.3,243.9,144.6,243.8,145,244.9,145.6,245,146,245.6,146.4,244.4,145.9,243.1,145.7,242.8,146.2,242.8,146.9,243.1,147.7,243.4,148.3,243.8,149,244.3,149.5,243.9,149.4,243.8,149.2,243.3,148.9,242.8,148.2,242.3,147.7,242.3,146.6,242.3,146.2,241.9,145.6,241.9,145.1,242,144.7,241.8,144.5,241.5,143.9,241.5,143.5,241.8,143,241.8,142.7,242.1,141.9,242.8,141.1,243.2,140.9,243.2,141.2,242.9,141.6,242.8,141.9,243.2,142.3,243.2,143.3,242.8,143.8,242.2,144.2,242.1,144.4,242.4,144.7],[248,154.9,248.6,155.2,249.7,155.2,250.2,155.6,250.5,156.4,250.8,156.4,251,156.9,250.9,157.6,249.4,156.9,248.7,156.6,248.2,156.2,247.3,156.2,247.2,156.5,245.8,156.2,245.8,155.9,245.2,156.1,244.9,156.5,244.3,156.4,243.6,155.7,243.4,155.8,242.9,156.7,242.9,156.2,242.8,155.9,243.4,155.1,243.7,154.9,244.7,154.8,246,154.8,246.2,155.1,246.6,155,247.1,154.7,248,154.9],[240,155.5,240.4,155.7,241,156.4,241,157,240.2,157.4,239.5,157.6,238.2,156.9,237.8,156.4,237.7,155.7,237.9,155.6,238.2,155.7,239.1,155.5,240,155.5],[234.6,171.8,234.9,171.5,235.3,170.9,235.9,170.7,237.1,170.5,238.1,170.5,239.3,170.4,240.3,170,241,170.2,241.2,170.3,240.7,170.8,240.1,171.1,239.4,171.3,238.7,171.8,238.1,171.9,237.5,172.3,236.9,172.4,236,172.7,235,173.4,234.7,173.8,234,174.5,233.3,175.1,232.6,175.2,231.7,175.7,231.1,175.6,231,175.3,231.3,174.9,231,174.6,231.3,173.6,232.2,172.9,232.6,172.6,233.3,172.5,233.7,172.4,234.6,171.8],[261.7,162.8,261.7,163.3,261.6,163.4,261.7,164,261.4,164.6,260.9,164.5,260.1,163.8,260.5,163.6,260.6,163.1,260.3,162.9,260.6,162.8,261,162.3,261.1,162,261.4,162,261.7,162.8],[261.1,164.8,261.1,165.2,260.6,165.8,260.2,166.1,259.8,165.7,260,164.8,260,164.1,260.1,164.1,260.5,164.5,261.1,164.8],[272.2,169.9,271.5,170.3,270.3,170.2,269.8,170.3,269.8,169.9,270.2,168.9,270.7,168.1,271.5,167.6,272.2,167.4,272.8,167.4,273.4,168,273.4,168.3,272.9,169.3,272.2,169.9],[278.9,154.2,279.5,154.2,280.9,154.8,281.4,155.1,281.7,155.2,282.3,155.5,284.2,156.2,285.9,156.5,287.3,157.4,287.6,157.5,288.3,157.5,288.7,157.6,289,158,289.3,158.1,289.8,158.6,290.2,159,290.9,159.1,292.1,160.3,292.2,161.3,292.1,161.9,292.4,162.1,293.3,162.3,293.9,162.5,295.6,163.4,296.6,163.4,297.1,163.7,297.7,164.4,297.9,165.1,297.8,165.5,296.5,165.6,295.9,165.6,295.4,165.9,295.4,166.2,295.8,166.8,296,167.4,297.5,168.8,298.6,169.4,298.8,170.1,299,170.7,299.5,171.1,299.9,172.1,300.5,172.2,301.3,172,301.7,172.1,301.8,172.4,301.6,173.1,301.8,173.3,302.3,173.6,303.1,173.6,303.7,173.8,303.7,174,303.1,174.2,303.4,174.8,304.8,175.2,305.6,175.4,306.1,175.4,305.5,175.7,305,175.6,305.1,175.9,305.6,176.2,305.1,176.5,304.7,176.6,303.8,176.3,303.7,176.2,303.1,175.7,302,175.5,300.9,175.4,300.2,175.2,299.3,175.2,298.7,175,298.4,175.1,297.6,174.9,297,174.5,296.6,173.8,295.6,173,295.3,172.6,295.4,172.1,295.1,172.2,294.7,172,294,170.9,293.6,170.4,293.3,169.8,292.9,169.3,292,169,291.3,168.9,290.8,168.7,289.9,168.6,289.6,168.1,289.4,168.1,288.7,167.9,288.4,168.2,288.2,168.2,287.9,168.5,287,168.2,286.5,167.7,287.1,169,286.9,169.2,286,169.1,286.2,169.7,284.8,170,284.2,170,283.7,169.9,283,170,282.7,169.6,282.8,170,283,170.2,283.3,170.1,283.9,170.1,284.8,170.5,285.3,171,285.6,171.4,285.5,171.8,284.1,172.5,283.5,172.8,282.4,172.4,280.7,172.5,280.1,172.3,279.3,172.5,278.9,172.3,278.4,171.9,277.6,170.9,276.5,170,276.2,169.6,276.5,168.9,276,169.4,275.3,169.5,274.5,169.7,274.2,169.4,274.1,169.1,274,169.4,273.3,169.9,273.1,169.5,273.3,168.9,273.5,168.7,273.7,168,273.3,167.7,272.8,167,273.6,166.9,272.7,166.5,272.4,166.2,273.1,166,272.7,165.6,272.6,165.3,271.9,164.5,271.5,163.4,271.7,163.1,271.2,163,271.4,162.8,270.9,162.7,270.9,162.1,270,161.5,268.8,160.8,268.2,160.6,267.5,160.5,266.9,160.3,266.3,160,265.8,159.8,265.1,159.5,263.7,159.3,263,159.3,261.7,158.6,261.5,158.3,261.6,157.9,261.2,158,260.7,157.8,260.4,157.9,260.1,157.5,259.6,157.5,259.4,157.3,258.9,156.9,258.8,156.6,258.8,156,259.2,155.4,258.8,155.5,258.7,156.3,258.3,156.4,258.4,156.7,258.1,157.3,258,157.8,257.6,158.2,256.8,158.3,256.5,158.1,256.2,157.2,256.5,156.8,256.2,156.1,255.1,155.2,254.3,155,254.1,154.7,254.8,154.4,255.7,154.5,256.1,154.7,256.6,154.3,257,153.9,257.4,153.7,258.6,154,258.8,154.2,259,153.8,259.4,153.6,259.4,153.4,259.1,153.3,259.5,152.8,258.9,153,258.3,153.1,257.5,153.1,256.8,153.3,255.5,153.1,255,153.2,254.2,152.5,254,151.7,254,151.3,253.4,151.2,252.2,150.8,251.7,151,251.4,150.9,251.5,150.5,251.9,150.2,252.1,149.8,252.1,149.4,252.7,149.2,253.6,148.9,254.5,148.3,255.2,148,255.9,148,256.5,148.2,257.1,148.4,257.6,148.8,258.2,149,259.6,149.1,260,149.3,259.9,149.8,260.4,150.8,260.3,151.2,260,151.7,260.1,153.1,260.2,153.4,260.9,154.8,261,154.1,261.4,154,261.6,155.1,262,155,262,155.6,262.2,156,262.5,156.2,263.4,156.3,263.8,156.2,264.2,155.8,264.8,155.3,265.2,154.5,265.8,154.1,266.3,153.3,267.5,153.1,268.1,152.8,268.4,152.6,268.3,152.1,269,151.6,270.2,151.1,270.5,151.1,271,151.5,272.5,151.9,272.9,152.3,273.6,152.5,275.6,153.5,276.6,153.5,276.9,153.7,277.9,153.7,278.3,154.2,278.9,154.2],[273.2,170.2,272.3,170.2,272.3,170,272.6,169.7,272.9,169.6,273.2,170.2],[170.6,141.3,170.8,141.6,170.7,142.1,170.3,142.3,170,142.1,169.8,141.8,169.9,141.3,170.4,141.1,170.6,141.3],[172.6,144.3,172.5,144.4,172.2,144,172.1,143.3,172.4,143.3,172.6,143.6,172.6,144.3],[172.8,143,172.8,143.3,172.2,143,171.6,142.9,171.5,142.5,172.7,142.8,172.8,143],[174.3,144.9,174.1,145,172.9,144.7,172.7,144.5,172.9,143.9,173.6,144.4,174.2,144.6,174.3,144.9],[174.6,144.6,174.4,144.7,173.9,144.3,173.4,144.1,173.6,143.8,174.2,144.1,174.6,144.6],[177,143.7,177.3,143.8,177.1,144.3,176.7,144,177,143.7],[178.6,143.6,178.7,144,178.7,144.4,178.5,144.7,178.3,144.6,178.1,144.1,177.6,144.2,177.6,144,177.9,143.7,178.6,143.6],[179.1,147.5,179.3,147.4,179.6,147.7,179.5,147.9,178.9,147.6,178.5,147.7,178.2,147.5,178.4,147,179.1,147.5],[178.2,147.9,178.6,148.3,178.3,148.7,177.9,148.8,177.7,148.3,178.2,147.9],[176.2,148,175.9,148.1,175.4,148,175.7,147.6,176.3,147.9,176.2,148],[192.7,150.3,192.1,150.5,191.9,150.4,192,149.7,192.4,149.7,192.8,149.9,192.7,150.3],[204.1,166.6,203.6,166.7,203.1,167,201.9,166.9,201.1,166.7,201,166.6,201.4,166.1,201.9,166,204.4,166,204.7,166.3,204.2,166.5,204.1,166.6],[241.9,147.9,242.2,148.3,242,148.7,242.2,148.9,242.6,148.9,242.8,149.2,242.5,149.4,242.1,149.1,241.6,149.2,241.7,148.8,241.2,148.4,241.3,147.9,241.6,148.1,241.9,147.9],[256.7,163.3,256.5,163.5,256.7,162.7,256.9,162.5,257.2,161.7,257.4,161.8,257.2,162.4,256.8,162.8,256.7,163.3],[256.4,163.2,256.2,163.4,256,163.3,256,162.9,255.9,162.5,256.1,162.5,256.4,163.2],[243.9,157.1,243.5,157.1,243.1,157.4,242.9,157.2,243.2,156.9,244,156.7,243.9,157.1],[239.9,135.9,239.6,135.8,239.8,135.2,239.6,135,239.7,134.4,240,134.6,240.1,135.2,239.9,135.9],[236.7,137.5,236.3,137.5,236.1,136.8,236.3,136.9,236.7,137.5],[251,170,250.8,170.1,251.5,169.4,251.9,169.5,251.1,169.8,251,170],[248.2,169,247.9,169.2,247.5,168.9,247.6,168.6,248.1,168.6,248.2,169],[242.6,169.4,243.5,169.6,243.2,169.8,242.6,169.7,242.6,169.4],[249.6,151.7,249.8,152,249.8,152.4,249.3,152.6,248.3,152.5,247.9,152.2,248.6,151.9,249.6,151.7],[172.4,162.1,172.2,162.1,171.7,161.7,172,161.6,172.5,161.8,172.4,162.1],[167.1,155.8,167.2,156.2,166.9,155.9,166.8,155.6,166.5,155.2,166.4,154.8,166.6,154.7,167.2,155.3,167.1,155.8],[166.5,154.6,166.3,154.8,165.9,154.8,165.8,154.2,165.9,153.9,166.5,154.4,166.5,154.6],[165.5,153.5,164.8,153.2,164.6,153,164.7,152.6,165,152.7,165.5,153.5],[161.7,148.5,161.2,148.5,161.6,147.6,161.3,147,161.5,147,161.9,147.7,161.7,148.5],[156.2,140.5,155.7,140.3,154.9,139.8,154.4,139.7,154.1,139.2,154.3,139,156,140.1,156.2,140.5],[226.7,162,226.5,162.1,226,161.5,226.2,161.1,226.5,161,226.7,161.4,226.7,162],[229.9,150.2,230,150.8,230.3,150.5,230.5,150.4,230.8,150.7,230.7,151,230.3,151.2,230.1,151,230,151.4,229.7,151.3,229.8,151.1,229.8,150.6,229,151.4,228.8,150.9,228.9,150.5,229.1,150.3,229.9,150.2],[222.5,164.4,222.4,164.9,222.3,164.1,222.4,163,222.6,163.5,222.5,164.4],[208.3,166.3,207.9,166.2,207.9,166,208.4,165.9,208.8,166.2,208.3,166.3],[210.9,157.7,210.3,158.2,210.2,157.5,210.1,157.2,210.4,156.2,210.8,156,210.8,156.4,210.9,157.4,210.9,157.7],[232.9,170,232.6,170.5,232.3,170.7,232,170.1,232.4,170.1,232.8,169.7,232.9,170],[231.9,169.9,231.5,170,231.3,170.3,231.1,170.3,230.9,170.7,230.5,170.8,230,170.6,230.6,170,231.5,169.7,231.9,169.9],[230.2,170.1,230.1,170.2,229.4,170.2,229.4,170.1,229.9,169.8,230.3,169.9,230.2,170.1],[158.6,141.3,157.9,140.9,158.4,140.9,158.6,141.3],[230,158.4,229.7,158.7,229.3,158.4,229.2,158.1,229.4,158,229.9,158,230,158.4],[219.6,171.2,219.4,171.2,219.3,170.8,219.5,170.3,219.8,170.5,219.8,170.8,219.5,171,219.6,171.2],[214.6,135.5,214.6,135.3,215.2,135.4,215.3,135.8,214.8,135.9,214.6,135.5],[214.3,170.2,214.1,170.1,214.1,169.6,214.6,169.5,214.3,170.2],[258.5,158.7,258.6,158.9,257.8,158.5,257.8,158.3,258.5,158.7],[251.1,149.1,250.9,149.4,249.7,149.5,249.9,149.3,251.1,149.1],[247.4,147.5,246.9,147.2,246.7,146.9,247.4,147.4,247.4,147.5],[229.3,170.7,229.1,170.5,229.6,170.4,229.8,170.5,229.3,170.7],[145.8,115,145.7,115,145.3,114,145.5,113.8,145.8,113.1,146,113,145.8,112.7,145.9,111.5,146.1,111.2,146.2,109.8,146.4,109.5,146.8,109.3,146.8,109.7,146.6,109.9,146.8,110.1,146.6,110.6,146.3,111,146.5,111.3,146.6,112.1,146.2,112.4,146.2,113.2,145.9,113.7,146,113.9,145.8,115],[226.2,55.4,226,55.5,225.3,55.2,224.7,54.9,224.4,54.4,225.1,54.6,225.4,55,226,55.2,226.2,55.4],[227.4,60.3,226.6,60.2,226.5,59.8,226.9,59.8,227.5,60.1,227.4,60.3],[220.6,74.4,220.2,74.4,220.3,73.8,220.6,74,220.6,74.4],[195.9,90.7,196.2,91,196.3,91.7,195.8,92,195.1,93.1,194.7,94.4,194.2,94.6,193.6,95.1,193.7,95.2,193,95.4,192.7,95.8,192.2,95.9,191.7,95.7,190.8,95.5,189.9,95,189.7,94,189.8,92.8,189.9,92.6,191.5,91.4,191.2,91.4,191.6,91,192.1,91,192.5,90.7,193.2,90.8,193.7,90.7,194,90.5,194.6,90.5,195.1,90.8,195.1,90.5,195.4,90.3,195.9,90.7],[161,116.6,161.2,117.1,161.1,117.2,160.8,116.8,161,116.6],[161,115.1,160.9,114.9,161.2,114.3,161.2,114.4,161,115.1],[161.9,114.4,161.8,115,161.6,114.9,161.4,114.3,161.8,114.2,161.9,114.4],[161.5,112,161.7,112.3,161.3,112.7,161.3,111.7,161.5,112],[150.7,102.4,150.5,102.7,150.4,102.3,151,101.7,150.9,102.2,150.7,102.4],[161.3,110.6,161.2,111,161.1,110.8,161.1,110.3,161.3,110.6],[207.3,133.5,207.7,133.5,208.3,133.4,208.8,132.9,208.9,132.7,208.6,132.5,208.4,132,208.9,131.5,209,131.7,209.5,131.7,210.2,130.8,210.4,130.1,211.4,129,212.1,127.7,212.3,127.8,212.3,128.3,212.2,128.7,212.5,128.6,213.1,127.7,213.5,127.9,213.6,128.5,214.6,129.1,214.7,129.7,214.5,129.9,214.6,130.2,214.5,130.6,214.2,130.7,215,130.6,215.6,130.3,215.9,130.8,215.4,131,215.5,131.2,216.2,130.9,216.8,131.1,217.2,131.6,218.2,132,218.9,132,219,132.6,218.7,132.9,217.4,133.3,216.6,133.1,216.3,133.2,216.1,133.7,216.4,134.1,217.2,134.7,217.1,134.9,215.6,135.3,214.8,135,214.6,135.1,214.4,135.5,214.1,135.7,214.3,136.2,214.8,136.5,214.9,136.8,214.5,137,214.2,136.7,214,137,213.3,137,213.2,137.1,213.8,137.7,213.8,138.2,214.5,138.5,214.7,139,214.6,139.2,215,139.4,215.2,140,215.7,140.6,215.7,140.9,215.2,141.3,215,141.4,215.8,142.3,216.8,143.1,217.3,143.4,218.3,144.3,218,144.6,217,144.8,216.1,144.6,215.3,144,215.5,144.3,215.3,144.7,214.8,145,214.2,146.3,214.1,147.9,214.3,148.5,214.4,149,214.2,149.2,213.5,149.6,212.8,150.3,212.2,150.3,212.1,149.9,212.2,150.5,212,150.8,211.6,151.1,211.3,151.5,210.8,151.9,211.2,151.9,211.2,152.7,210.9,152.9,211.5,153.1,211.6,153.3,211.5,153.9,211,154,211,154.8,210.8,155.2,210.5,155.1,210.7,155.6,210.5,155.8,210.2,156.2,209.9,156.9,206.4,158.5,206.2,158.3,206.2,157.2,206,156.3,205.7,156.6,205.4,156.4,205.5,155.9,205.2,156.3,204.7,156,204.4,156.4,204,156.5,203.5,156.4,203.5,156,203.3,155.8,202.7,156,201.9,155.1,201.7,155.8,200.7,156.4,199.8,156.2,199.3,156.3,198.9,156.7,198.5,156.7,198.5,155.4,198.2,155,198,155.2,197.3,155.1,196.4,155.4,196,155.5,195.8,155.3,196,155,195.4,155.3,195.1,155,194.3,155.2,194.1,155.1,194.1,154.4,193.7,152.4,193.4,152.1,193.5,151.5,193.5,150.9,193.3,150.3,192.9,149.8,192,149.4,191.7,149.4,191.5,149,191.8,148.8,191.4,148.6,191.1,148.2,191.1,147.7,191.3,147,191.4,146.9,190.9,146.3,190.6,146,190.5,144.8,190.6,143.9,191.1,143.5,190.8,143.6,190.9,142.9,191.5,142.3,191.8,141.7,192.5,141.4,192.7,141.9,193.4,142.3,194.2,142.3,194.5,142.3,195.3,142.7,196.1,142.8,196.5,143.1,196.9,143.1,196.4,142.9,196.4,142.5,196.7,142.2,196.7,141.8,197,141.1,196.8,140.9,196.9,140.3,197.2,140.5,197.5,140.4,197.5,139.7,197.7,139.4,198.3,139.1,199.3,139,201,138.5,201.9,138.2,203,136.7,203.7,136,204.3,135.3,204.5,134.8,204.5,134.5,204.7,134.3,205.3,134.3,206,134,206.8,133.3,207.4,133.2,207.3,133.5],[140.5,84.5,139.7,84.6,140.2,83.8,140.1,83.2,139.9,82.9,139.7,82.3,140.2,82.4,140.4,82.9,140.7,83.3,140.6,84.3,140.5,84.5],[24.9,32,25,33.1,25.2,33.9,25.5,34.7,25.7,35,26.6,35.3,27.3,35.4,28.4,35.6,28.6,35.9,29,36.5,29.5,37,30.6,37.7,31.1,37.9,32.9,38.4,34.1,38.3,37.3,37.5,38.4,37.3,38.8,37.3,38.2,37.5,39,37.7,39.1,37.2,38.8,35.8,38.6,34.7,38.6,33.8,38.7,32.6,38.6,31.7,38.7,30.5,38.7,30.2,38.3,29.7,38.2,29.3,37.2,28.8,36.7,29.1,36.6,28.5,36.9,27.9,37.4,28.1,38,28.1,37.6,27.7,37.6,26.8,37.4,26.6,36.3,26.5,36,26.8,35.6,25.7,35.6,25,35.9,24,36.1,22.7,36.7,23.5,37.2,23.6,38,23.5,38.4,24,38.7,24.1,39.6,23.9,40.1,24,39.9,23.4,40.1,23.3,40.6,23.4,41,23.2,41,22.6,40.7,22.1,39.8,21.5,39.3,20.9,38.6,18.8,38,18.6,37.1,18.8,36.8,18.8,36.2,19.2,35.8,20.2,36,20.4,35.8,21.6,35.9,22.1,35.2,20.9,34.9,20,34.8,18.8,35.3,17.6,35.3,17.1,35.2,16.3,34.7,16.1,34.3,16.2,34.1,15.9,33.4,16,33.1,15.7,32.7,15,32.5,14.8,31.6,14.8,31.6,13.6,31.2,13,30.6,11.8,30.3,10.9,29.9,10.6,28.9,10.4,28.7,10,28.8,9.4,29.2,9.2,30.4,9.2,31.3,9.7,31.8,9.5,32.3,9.6,31.6,9.2,30.9,8.5,30.9,7.8,31.5,7.3,31.9,6.3,32.3,6.4,32.8,6.2,33.7,6.2,35,6.2,36.1,6.5,36.9,6.4,36.5,6.1,35.8,5.8,35.7,5.5,36,4.7,36.4,3.9,36.7,3,36.5,1.6,36.8,1.1,36.5,.4,36.1,0,34.9,-.2,34.5,.2,33.8,.4,33.6,.2,32.8,.1,32.6,-.3,31.3,-.6,30.6,-.4,29.6,.3,29.2,.3,28,1.3,27.4,1.5,26.2,1.7,25.9,2.5,25.5,3.1,24.4,3.5,24.6,4.1,24.4,4.3,23.9,4.1,23.2,4.7,22,5.1,21.7,5,21.5,5.5,21.2,5.4,21.1,6,20.9,6.1,20.8,6.6,20,8.5,19.8,8.2,19.6,8.6,19.1,9.1,19,9.5,19.1,10,19.8,10.3,20.4,10.9,20.7,11.6,20.9,12.5,21,13.3,21.3,12.2,21.5,12,21.2,13.5,21.2,14.6,21,15.3,21.7,16.1,21.8,16.6,22,16.9,23.1,18.5,23.6,19.3,24.1,19.7,24.8,20.5,25.6,21.7,25.9,22.7,26.8,23.9,27.4,24.4,28,24.4,28.5,24.6,28.9,25,29,25.5,28.4,25.3,27.8,25.3,26.8,25.8,26.6,26.1,26.2,27.9,26.3,28.8,26,29,25.8,29.8,25.3,29.6,24.9,30.7,24.9,32],[273.6,-2,273.5,-1.8,272.3,-.4,271.8,.8,271.6,1.6,271.3,2,271,2.8,270.1,4.1,269.8,4.5,269.1,5.2,268.4,6.2,267.4,7.1,266.5,8.4,265.9,9,265.6,9.7,264.8,10.2,263.9,11.7,263.8,12.2,263.1,12.8,262.8,13.4,261.6,14.3,260.1,15.3,259.7,15.6,258.9,16.1,258.5,16.1,257.4,16.5,256.9,16.1,256.5,16.2,256.1,15.9,255.5,15.8,255,15.9,255.1,14.5,255,14.2,254.2,15,253.8,15.1,254.2,14.4,253.6,14.4,252.8,15.4,252.5,16.1,251.8,16.8,250.6,16.7,250.9,17.2,250.5,18,249.9,18,249.3,18.5,248.8,19,248.3,19.9,248,20.2,247.8,21,248,21.7,247.8,22.4,247.9,23.1,247.8,23.4,246.8,23.8,246.2,24.7,245.1,25.3,244.8,25.7,244,26.3,243,26.5,242.8,26.8,241.9,27.2,241.8,27.6,241.9,28.4,241.4,29,241.5,29.3,242.5,29.7,243,30.4,243.8,30.9,244.2,31.4,244.8,32.9,245.5,34,246,34.7,246.8,36.1,247,36.8,247.2,37.9,247.1,38.9,247,39.4,247,40.3,247.5,40.3,247.4,40.6,247,42.2,246.5,43.2,245.8,43.5,244.9,43.4,244.5,43.5,244.3,43.8,244.3,44.3,243.4,44.1,243.2,43.8,242.3,44,242.1,44.2,242.4,44.6,242.1,44.9,241.8,44.4,241.5,44.4,241.4,44.7,241.7,45.1,241.3,45.7,240.8,45.4,241.1,45,241.1,44.7,240.4,45.2,240.1,45.7,239.7,45.5,239,46,238.9,45.6,238.3,44.9,238.4,44.8,239.1,44.9,238.9,44.7,239.2,44.4,238.8,44.4,238.4,43.3,238.6,43.1,239,42.2,239.3,41.9,239,41.7,239.6,41.2,239.7,40.9,239.4,40.7,239.5,40.4,239.1,39.9,239.1,38.8,239,38.1,238.7,38.2,238.1,38.1,238.2,37.5,238.6,37.2,239.2,37,239.8,37.2,239.9,37.6,240.2,37.4,240,37.1,239.7,36.4,239.8,36,239.4,35.5,239.4,35.1,239.2,34.5,239.4,34.3,238.6,34,238.2,34.2,237.9,34.5,237.7,34,237.4,34,237,33.6,236.8,33.7,236.5,34.2,235.8,34.5,235.7,34.1,234.8,33.8,235.5,33.4,234,33.1,234.5,32.7,234.5,32.4,235,31.6,235.7,31.2,236.4,31.1,236,30.9,235.7,30.9,235.3,30.5,236,29,235.8,28.2,235.1,27.9,234.2,27.3,234.1,27.7,233.9,27.8,233.6,27.2,233,26.8,233.1,26.4,232.4,27,231.4,27.1,231.1,26.9,230.9,27.2,230.3,27.3,230,27.6,229.4,27.6,228.9,27.9,227.5,28.7,226.9,29.5,226.2,30,225.7,30,225.6,30.5,224.7,30.7,224.3,31,224.1,30.3,225.7,29.6,225.6,29.3,226.1,28.7,224.6,28.7,224.6,28.1,225.2,27.8,225.1,27.3,225.2,27,226,26.6,227.1,25.2,227.3,24.5,227,24,226.2,23.4,226.1,22.9,225.8,23.4,224.3,23.2,223.6,24,223.2,24.3,222.4,25.6,222.1,25.7,220.6,26.5,219.9,26.8,219.4,27.4,219,28,218.9,28.6,218.4,29.2,218.1,29.4,217.3,29.4,216.4,29.8,216,29.3,215.7,29.2,215,29.6,214.5,30.6,214.3,31.4,214.6,32.1,214.9,32.5,215.6,32.9,217,33.2,217.8,33.1,218.1,33.4,218.4,33.9,218.5,34.6,218.3,34.8,218.2,35.9,218.6,36.3,219.5,36.6,220.4,36.5,220.7,36.2,220.7,35.8,221.5,35.3,221.9,34.9,221.8,34.7,223.1,34.1,224,34.5,224.4,35,224.9,35,225.6,35.4,226.5,35.5,226.7,35.2,227.5,35.6,228.2,35.6,228.2,36.4,227.8,36.8,228,37.2,227.5,37.6,227.2,37.6,227,37.2,226.4,37.2,225,37.9,223.8,38.4,223.3,38.4,223.5,38.9,223.2,38.9,222.9,39.3,222.9,39.9,222.1,40.3,222,39.7,221.6,39.8,221.3,40.1,221.9,40.5,221.2,40.9,220.7,41.7,220.3,41.9,219.8,42.6,219.5,42.8,219.3,43.5,218.9,43.8,218.8,44.4,218.9,44.7,219.3,44.7,219.9,45.3,221,45.7,221.8,46.3,221.9,46.6,222.5,48.4,222.8,48.9,223.5,50.5,223.5,51,223.4,51.6,223.8,51.9,224.6,52.3,224.9,52.6,224.9,53.1,225.2,53.4,225.7,53.6,226.1,54.1,226.2,54.7,225.7,54.7,224.8,54.2,224.2,54.3,223.7,54.2,223.2,53.7,222.5,53.4,221.6,53.9,221.2,54,221.6,54.1,222.4,53.7,223,53.8,223.2,54.4,224,54.7,224.8,55.4,225.6,56,226,56.5,226.2,57.3,225.9,57.4,225.3,57.5,224.7,58,223.8,58.4,223.5,59,223.3,59.1,222.3,59,221.7,59.3,222,59.4,222.4,59.2,222.8,59.8,223.6,59.7,224.3,59.2,224.8,59.3,225,59.5,225.7,60.3,226.8,60.6,226.3,60.9,225.7,61.5,225.2,61.8,225.7,61.8,226.1,61.5,226.4,61.5,226.5,61.8,226.3,63,226.2,63,225.8,62.6,225.3,62.6,225.1,63,225.7,63.3,225.6,64.1,225.1,64.5,225.5,65.4,224.6,65.8,224.4,65.4,224.1,65.6,223.7,66.4,223.1,66.5,223.4,66.9,223,67.3,222.7,67.8,222.8,68.1,222.5,68.6,222.1,69.1,221.8,69.3,221.4,70,221.3,70.6,221,70.9,220.7,70.8,220.5,70.1,220.3,70.5,219.9,70.3,220.1,70.8,220.5,71,220.7,71.7,220.2,72,219.6,72.5,218.7,72.3,219,72.8,219.5,72.8,220,72.7,220.1,73,219.8,73.6,219.8,74,220,74.4,219.9,74.6,219.5,74.4,219,74.3,218.7,74.5,219.1,75.1,218.4,75.1,218.1,75.4,218.2,75.7,218,76,217.3,76.3,217.5,76.5,217.4,76.9,217.1,77,216.4,77.1,215.8,76.9,215.6,77.3,215.1,77.4,215.2,77.6,215.6,77.6,215.7,78.1,215.1,78.8,214.8,78.7,214.5,79.3,214.1,79.3,214.1,79.6,213.8,80,213.7,79.7,213,80.1,212.5,79.9,212.4,80.4,211.8,80.7,212,81,211.5,81.3,211.3,82,210.7,81.9,210.5,82.1,209.6,82.4,209,82.2,208.6,82.6,208.3,82.6,207.8,82.3,206.9,82.9,206.6,82.9,206.3,82.5,206,82.9,206,83.2,205.4,83,205.3,83.2,205.4,83.6,205.3,83.9,204.2,83.5,204.6,83.3,204,83,203.8,82.6,203.5,82.2,203.4,81.7,203.5,81.4,203,81.6,203,82,202.7,82.1,203.3,83,203.2,84.1,203.1,84.2,202.5,84.5,202.2,84.6,202,84.2,201.8,84.4,201.7,85,201.5,85.1,201.2,84.9,200.6,85.4,200.2,85.1,199.8,85.5,198.8,85.2,198.6,85.6,198.4,85.6,197.9,86.1,197.3,86.2,197.1,86.3,196.3,86.2,196.2,86.5,195.6,86.6,195,87.1,194.7,87.1,194.6,86.7,194.5,87.2,194,87.6,194,88.2,194.5,88.2,194.4,88.7,194.9,89.2,194.7,89.6,194.4,89.8,193.8,89.9,193.3,89.8,193.2,89.5,193.4,89.5,192.9,88.9,193,88.6,192.6,88,192.6,87.4,192.9,86.7,193.3,86.6,193.3,86.3,192.8,86.1,192.6,86.2,192.4,85.8,192.2,85.7,192.2,86.2,191.7,86.4,191,86.4,191.1,86.1,190.8,85.9,190.1,85.9,189.7,85.5,189.6,85.1,189.3,85.1,189.4,85.8,189.2,86,188.9,85.7,188.7,86.1,187.9,86.2,187.4,86.3,187.2,86.5,186.3,86.9,186.2,87.6,185.7,87.9,185.4,87.8,184.9,87.9,184.3,87.7,184.5,88.5,184,89.1,184,89.5,183.9,89.8,182.9,90.7,182.4,90.9,181.9,91.9,181.9,92.8,181.4,93.7,182.1,95.1,182.6,95.6,183.1,95.9,183.8,96.7,183.8,97.3,184.5,98.4,185.5,99.3,185.7,99.7,186.7,100.4,187.2,100.9,187.5,101.4,188,101.3,189.2,103,189.8,103.8,190.2,104.1,190.6,105.2,191,106,191,106.4,191.3,107.2,191.6,108.4,191.4,108.4,191.4,109.2,191.5,109.6,191.5,110,191.9,111,192,112,191.7,111.5,191.3,111.8,191.6,112.6,191.3,112.5,191.3,113.6,191.2,114.1,191.3,114.4,191.1,114.8,190.8,114.8,190.7,115.5,190.2,115.6,189.9,115.9,189.5,116,188.7,116.7,188.2,116.8,188,117.3,187.5,117.3,186.5,117.9,185.9,118.2,185.5,117.9,185.2,117.4,185.1,118,184.9,118.2,184.5,117.8,184.1,118,184.5,118,184.5,118.5,183.7,118.4,184.5,118.7,184.6,119,184.3,119.3,184.1,119.7,183.7,119.5,182.8,118.7,183,118.9,183.9,119.8,184,120.3,183.8,120.5,183.5,120.5,183,120.2,182.2,119.4,182,119.3,182.8,120.2,183,120.7,182.9,121,181.1,121.8,180.6,122.6,180,123.1,179.4,123.2,179.1,123.2,179.4,122.8,179.2,122.6,179.2,121.6,179.3,120.4,179.4,119.8,180,119.6,179.8,119.1,179.4,119,179.2,118.7,178.8,118.8,178.1,118.1,177.7,117.8,176.8,117.6,176,117.9,175.6,117.6,175.7,117.4,176.1,117.2,176.2,116.8,176,116.3,175.6,116.1,175.2,116.7,174.6,116.7,174.4,115.9,174.5,115.2,174.2,114.8,174.2,114.5,174,114.5,173.6,114,173.5,113.6,173.1,113.1,172.9,113.4,172.4,112.9,172.1,112.6,172.1,112.7,171.5,112.2,170.7,111.7,169.9,111.9,168.9,111.8,168.5,111.9,168.3,111.6,168.5,110.3,168.6,109.6,167.7,109.4,166.6,109.5,166,109.8,165.9,110.2,166.2,110.7,165.8,111.7,165.9,112.7,165.9,113.2,165.5,113.8,165.4,114.4,164.9,115.2,164.6,116.2,164.5,116.8,163.9,117.7,163.8,118.2,163.6,118.4,163.7,118.8,163.6,120,163.9,120.9,163.9,121.3,164.2,121.5,165.1,121.2,165.5,121.3,165.7,121.8,165.8,123,166.3,123.7,166.4,123.4,166.7,124.1,167.2,126.4,167.4,127,167.1,126.9,167,126.1,166.7,126.1,166.8,125.7,166.6,125.5,166.3,125.6,166.5,126.3,167.1,127.1,167.5,127.2,168.1,127.7,168.7,128,169.5,127.9,170,128,170.4,128.3,170.9,129.1,171.7,129.8,172.4,129.9,172.9,130.8,173.6,131.4,174.1,131.7,174.7,132.5,175.3,133.6,175.5,134.9,175.3,136,175.2,136.6,175.4,137.3,175.4,138.9,175.7,139.3,176.4,139.9,177.5,142.2,177.7,143.1,177.4,143.2,176.9,142.5,176.9,143,176.1,143,175.5,143.3,175.2,142.7,173.9,142.1,173.4,141.9,172.9,141.4,171.8,140.8,171.1,140.2,170.8,139.9,170.1,139.6,169.5,139,169.6,138.7,169.5,138,169,137.4,168.7,137,168.3,136.6,167.9,136.1,168.1,135.9,167.7,135.3,167.6,134.9,167.6,134.2,167.2,133.1,166.9,131.6,166.9,131,166.9,130.5,166.6,129.9,166.2,129.2,165.6,128.3,165.1,128,165.1,127.4,164.7,127,164.8,126.7,164.1,126.6,164,126.1,163.7,125.6,163.4,125.6,163.3,125.2,162.6,124.7,162.3,124.2,162,123.9,161.8,124,161.6,124.4,161.2,124.2,161,123.4,161.1,122.7,161.3,122.2,161.4,121.3,161.7,120.5,161.9,119.7,162.3,118.7,161.9,119.2,161.8,118.8,161.8,118.3,161.7,117.4,162.3,116.5,162.3,116.1,162.4,115.8,162.4,114.8,162.8,114.5,162.6,114.3,162.1,114.4,162.3,113.8,162.2,113.3,162.3,113,162,113,162.3,112.7,162.1,112.4,162.2,111.8,162,110.4,161.6,109.5,161.1,108.8,160.9,108.1,160.8,109,160.7,108.8,160.6,108,160.7,107.5,160.4,107.1,160.1,106.1,160.4,106.1,160.2,105.8,160,105.9,159.9,105.6,159.8,104.6,159.7,104.3,159.8,103.9,159.6,102.6,159.2,102.2,159.4,101.6,159.4,101,159.6,100.7,158.7,100.8,158.4,100.2,158.1,99.2,157.5,98.5,157.2,98.8,157.4,99.3,157.1,100.1,156.6,100.7,156.3,100.8,155.9,100.8,155.7,100.6,155.6,100.1,155.4,100.1,155.5,100.7,155.8,101,154.9,101.6,154.2,101.8,154,102.4,153.6,102.8,153.2,103.1,153,103,153,102.2,152.6,102.8,152,102.8,151.8,102.4,151.8,101.8,151.7,102.2,151.2,102.6,151.2,102.1,151.3,101.1,151,101.5,150.6,102,150,102.2,150,101.9,150.1,100.8,150.3,100.5,150.7,99,150.9,98.5,151,97.8,150.7,97,150.6,95.9,150.1,95.1,149.8,94.4,150,94.4,149.6,94.1,149.5,93.2,149.5,92.8,149.2,93.2,149.2,93.9,148.6,93.5,148,92.5,148.2,92.4,148.6,92.8,148.9,92.9,149.3,92.7,149.4,92.3,148.9,92.1,148.6,91.6,148.3,91.4,148.6,90.9,148.2,91,147.6,90.5,147,90.6,147.2,91,147,91.1,146.6,90.5,146.9,90.2,146.6,90.1,146.8,89.6,146.3,90.2,146,90.1,146.3,89.7,145.8,89,145.8,89.8,145.5,89.3,144.7,88.4,144,87.2,143.9,85.7,143.6,85.1,143.4,84.1,143,83.3,142.5,82.7,142.4,82.1,141.7,82.9,140.9,83,140.6,82.6,140.1,81.5,140.1,81,140,80,139.9,80.5,139.1,80.4,139.4,80.7,139.8,80.8,140,81,140,81.4,139.6,81.6,139.9,82.1,139.6,82.2,139.5,82.5,139.7,83,140,83.5,140,84,139.3,84.6,139,85.3,138.5,85.1,138.6,84.7,138.9,84.3,138.2,84.7,138,83.9,138.3,83.4,138,83.6,138,84.3,137.8,84.8,137.1,85.5,137.1,84.8,136.9,84,137,85,136.6,85.6,136.2,85.6,135.8,85.2,135.7,84.5,135.6,85,135.4,85,135.6,85.3,135.7,85.8,135.3,85.8,135.2,85.5,134.9,86,134.7,85.6,134.9,84.8,134.6,84.4,134.4,85.3,134.4,85.8,134.1,85.9,133.6,85.5,133.5,85.9,133,85.7,133.3,84.7,133.4,84.4,132.7,84,133.3,84.4,132.7,85.3,131.9,85.8,130.6,86.1,130.3,86.3,129.7,87,129.6,87.4,129.9,88.5,130,88.6,129.4,89.5,129.4,89.8,128.7,90.2,128.1,90.9,126.1,91.6,126.1,91.1,125.8,91,125.2,91.4,125,91.8,125.6,91.6,125.8,91.8,125.2,92.1,123.9,93.2,123.9,93.5,123.1,94.5,122.3,95.4,122.1,95.7,120.8,96.3,119.6,97.7,119,98.1,117.9,98.6,117.3,99.1,117,99.6,117.3,100,117,100.7,116.7,100.9,115.6,101.3,114.6,101.2,114.3,101.3,113.9,102.4,113.6,102.6,113.5,103,113,103,112.9,102.7,112.5,102.6,111.8,102.9,111.6,103.1,111,104.2,110.9,104.9,111.2,106.4,111.2,107,111.1,107.4,111.4,108.4,111.6,109.5,111.2,108.8,110.9,109.1,111.1,109.3,111.6,109.6,111.7,109.8,111.4,111.7,111.1,112.4,110.7,113,110.4,113.7,110.1,114.9,110.2,115.2,109.9,115.6,110.2,115.5,110.3,115.9,110.3,118.4,109.1,118.4,108.7,118.8,108.7,119.2,108,120.2,107.8,120.8,108.1,121.1,108.8,121.3,109.1,121.5,108.6,121.4,107.9,121.3,106.4,121.8,105.8,122.4,105.6,123.4,105.4,123.8,104.6,124.3,103.9,124.6,103.3,124.5,102.4,123.7,101.4,122.5,101.3,122.3,101,121.6,100.8,121.4,100.6,120.8,100.4,119.5,100.7,119.8,100.8,120.6,101,120.6,100.7,119.5,100.3,119,100.3,118.7,99.5,117.1,99.3,116.3,99,115.5,98.4,114.5,97.8,113.8,97.5,113.5,96.8,112.1,96.6,111.3,96.3,110.6,95.9,108.4,95.6,107.9,95.3,106.6,94.1,104.9,93.9,104.3,93.7,104,94,104,93.6,103.5,93.7,103.3,93.5,103.3,92.8,102.1,92.4,101,92.1,98.8,91.9,97.9,91.9,97.6,91.4,96.2,91.2,94.9,91.1,94.5,91.5,93.6,91.4,93.2,91,93.7,90.9,93.4,90.9,92.7,91.4,92.8,90.9,92.6,90.9,92.1,90.7,91.9,90.5,91.2,90.6,90.5,91.1,89,91.1,88.3,90.9,87.4,90.6,87.2,90.4,86.6,90.7,86.4,90.4,86.4,90.9,85.9,91.5,85.7,90.2,85.7,90.3,85.1,90.6,84.9,90.1,84.9,90.2,84.3,90.9,84.1,90.3,84,90,84,89.2,84,89.5,84.2,89.4,84.7,89.1,84.8,88.8,85.3,89.2,85.5,89.4,85.8,89.4,86.2,88.7,87.3,87.5,87.8,87,88.1,86,88.5,85.2,88.5,84.5,88.2,83.3,87.2,82.5,86.3,81.5,85.3,80.9,84.8,80.4,84.2,80.4,83.6,80.8,83.5,81.2,83.9,81.9,83.6,82.7,83.4,83.2,83.2,83.7,83.1,84.4,81.9,84.4,81.6,84.1,82,83.9,81.9,82.8,82.2,82.3,82.5,81.1,82.3,79.9,81.6,79.4,81.2,78.8,80.1,78.9,79.9,79.8,79.2,79,79.6,78.6,79.9,78.3,80,78.1,79.2,78,79.5,77.8,79.3,77.3,79.1,77.2,79.3,76.7,79.4,76.7,79,76.5,79.2,76.2,78.7,75.8,78.3,75.7,77.7,75.4,76.5,75.2,76.4,74.1,76.2,74.1,75.1,73.3,74,72.7,74,72.5,74.3,73.1,74.2,73.4,74.4,72.8,74.3,71.8,74.5,71.3,74.7,70.5,74.6,69.6,74.8,68.8,74.8,68.4,75.2,68.1,75,67.1,74.7,66.8,74.5,66.5,74.7,65.9,74.6,65.4,74.7,65.2,75.1,64.3,75,63.9,75.1,62.7,75,62,75.4,61.7,75.1,61.4,75.3,60.4,75.3,60,75.1,59.5,75.5,57.4,74.9,57.2,74.5,57,74.4,56.7,74.8,55.7,74.6,54.5,74.5,54.1,74.3,53,74.5,52.3,74.1,51.6,74,50.6,74,49.9,73.7,49.5,73.8,49.3,73.5,48.3,73.3,47.9,72.6,47.9,72.2,47.6,71.6,47.5,70.6,47.3,69.9,46.8,69.3,45.6,69,44.9,69.2,44.4,69.5,43.6,69.7,43,70.3,42.6,70.3,41.5,71,40.8,71.1,40.5,70.9,39.7,70.6,39.3,70.5,38.3,70.5,37.7,70.1,37.6,69.8,36.3,69.2,35.5,68.6,35.2,68.1,34.9,67.7,34.1,67.4,33.6,67.1,32.6,67,32.2,66.8,31.5,66.1,31.5,65.8,31,64.9,31,64.2,30.4,63.8,30.4,63.2,29.9,62.9,29.8,62,28.5,60.5,28.2,59.6,28,59.5,26.8,60.1,26.5,59.8,25.4,59.2,25.3,59,25.8,59,25.9,58.7,25.3,58.6,25.4,58.8,25,58.9,25,59.8,24.8,60.1,24.4,60.1,24,60.3,23.5,60.3,22.9,60.1,22.5,60.3,22.5,60.7,22.9,61.6,22.4,61.4,21.8,62.1,22.1,62.2,22.7,62.3,23,63.4,23.4,64.1,23.7,64.8,24.2,66.1,24.6,66.6,24.8,67.1,24.7,67.4,25,67.7,25.9,68.1,25.8,68.3,26.4,69.1,26.8,69.2,27.3,69.8,28,70.2,28.4,70.7,28.1,70.6,28.1,71.1,28.5,71.5,28.6,71.8,28.5,72.4,28.1,72.4,28.4,73.2,28.8,74,29.3,74.5,29.6,75.5,30.2,76.4,30.4,76.1,30.2,75.2,30.1,74.4,30.4,73.9,30.8,72.8,31.5,72.2,31.9,72.7,32.3,73,32.4,73.4,32.1,74.2,32.4,75.3,32.4,75.9,32,76.8,31.5,77,31.9,77.1,31.6,77.8,32.4,77.9,32.9,78,33,78.6,33.3,78.8,34.2,78.8,35.3,78.3,36.4,78.3,37.2,78.5,38.8,78.6,40.2,78,40.5,77.2,41.1,76.3,42.1,75.6,42.6,75,42.7,74.8,43.3,74.2,44.4,73.3,44.8,72.5,45,72.1,45.4,72,45.6,71.6,45.8,71.7,45.6,73.3,45.4,73.8,45.6,74,45.6,75.7,45.6,75.8,45.9,76.6,46.3,77.4,47.1,78.3,47.9,79,49,79.4,50.4,79.6,51,79.9,51.7,79.9,52.2,80.2,52.9,81.4,53.4,81.9,53.7,82.4,54.3,83.1,55.1,83.3,55,84.1,54.6,84.9,54.3,85.4,53.9,86.3,53,86.9,52.6,87.4,52,88.3,51.4,89.5,50.7,89.4,50.8,88.9,50.4,89,49.7,90,49.3,91.8,49.4,92.4,49.6,93.6,49.2,93.7,47.8,93.9,46.8,94.3,46.4,94.8,46.1,96,45.6,96.6,45.3,96.7,43.5,96.9,43.1,97,42.5,97.7,42.6,98.3,42.3,99,42,99.3,41.2,99.5,40.6,99.3,39.2,99.4,38.9,99.7,38,100.1,37.1,100.2,36.5,100.4,35.1,100.9,34.4,101.5,34.2,101.8,34,102.4,34.1,103.3,32.5,104.2,31.7,104.5,30.8,104.8,29.5,105,28.5,105.6,27.8,105.6,26.8,105.9,26.2,106.2,25.4,106.7,25.3,107,24.7,107.7,24.4,107.9,23.3,108,22.5,107.9,21.5,108.4,20.9,109,19.7,109.3,19.2,109.5,18.4,109.7,17.6,109.6,16.8,109.7,16.1,109.9,15.3,110.6,14.7,110.8,14.3,111.4,13.6,111.5,13.2,111.4,12.5,111.8,11.3,111.9,10.5,111.6,10.1,111.7,10,111.3,9.4,110.1,9.5,109,9.4,108.4,9,108,9,107.4,8.7,106.6,8.8,106.4,8.5,105.5,8.5,105.3,8.3,104.8,7.8,104.5,7.9,104.2,8.1,104.4,8.2,104.1,7.9,103.3,8.3,102.2,8.2,101.2,7.9,100.2,7.5,99.8,7.5,99.5,7,99.1,6.8,98.2,6.1,97.5,5.3,96.9,4.6,95.8,4.4,95.2,3.8,94.6,3.5,93.4,3,92.2,2.6,91.7,2.5,91.4,2.2,91.2,1.8,90.7,.7,89.9,.1,89.8,-.3,89.5,-.6,89.2,-1,88.5,-1.5,87.8,-2,86.9],[-2,99.9,-1.9,100.2,-1.7,101.7,-1.5,102.5,-1.1,102.9,-.9,103.6,-.6,103.9,-.1,104.8,-.1,104.2,.1,103.8,.6,104.2,.7,104.7,1,105.1,1.7,105.3,2.2,105.5,2.7,105.9,3.7,106.2,4.5,107.3,5,108.1,6.6,109.2,6.9,109.7,7.1,110.2,7.4,110.2,8,110.8,8.2,111.2,8.6,111.4,8.7,111.1,9,111.7,9.5,112.4,9.9,113.1,9.5,113.7,8.9,114.1,8.2,114.4,7.7,114.9,7.5,115.1,8.1,114.9,8.8,114.8,9.4,115.1,9.9,115.5,10.5,116.4,11.1,117.1,11.9,117.7,12.5,118.1,14.1,118.1,15.2,117.5,16.5,116.9,18.6,117.2,19.7,116.7,20.4,116.2,20.9,116,21.7,116.2,22.6,116.1,23.7,115.7,24.4,115.6,25.1,115.8,26.3,115.5,27,115.2,28.3,115,29.3,114.4,29.8,113.8,30.2,113.7,31.5,114.1,31.4,114.6,31,115.5,31.1,116.3,31.2,117.4,31,118.1,31.3,117.9,31.3,117.7,31.8,117.9,31.8,118.2,31.4,118.1,30.6,118.3,30.5,118.6,30.3,120.1,30.3,120.9,29.9,121.4,29.8,121.8,29.2,122.5,28.8,123.4,28.3,124.3,27.6,125,27.4,125.8,26.8,126.8,26.2,127.7,25.9,128.3,25.5,129.3,25.4,129.9,24.3,131.8,23.2,133.3,22.4,134.6,21.2,136.1,19.4,137.9,17.1,140.2,16.5,140.6,14,142,12.4,143.2,11.6,143.9,10.7,144.6,10,145.3,7.9,147.5,7.5,147.9,6.6,149,5.9,149.7,5.2,150.9,4.7,151.7,4.3,152.2,4,152.4,3.5,152.5,3.2,152.4,2.9,152.6,3,153.1,2.7,153.6,2.2,154,1.6,154.1,1.1,154.4,.9,154.8,1,155.3,.8,156,.4,156.2,.1,156.9,0,157.4,-1,159.4,-1.3,159.8,-1.5,159.7,-1.7,160,-2,161],[-2,22.6,-1.1,22.4,-.1,22.9,.8,23,1.2,23,2.3,22.4,2.7,22.1,3.1,22.1,4.3,21.3,4.6,20.9,5.1,20.2,5.3,19.8,5.3,19.3,5,18.6,4.6,16.7,4.4,16.4,3.6,16.1,3.4,15.7,2.8,15.2,1.9,15,.4,13.8,-.9,12.7,-1.4,12,-2,11.5]],border:[[8.2,101.2,8.7,100.8,9.2,100.3,9.2,100,9,99.6,9.2,98.8,9.4,98.6,9.3,98.4,9.9,97.9,10.4,98.1,10.7,98.4,11.3,98.5,11.9,98.3,13,98.3,13.5,98.2,14.6,98.2,15.4,98.5,17.8,98.8,18.9,98.6,19.1,98.8,19.7,99.6,20.2,99.6,21,99.1,21.4,98.1,23,96.1,25.4,94.8,25.8,94.7,33.5,93.6,35.6,98.6,35.7,98.6,36.5,100.4],[178.1,118.1,178.5,117.8,179.3,117.8,179.9,117.2,179.8,116.8,180.1,116.8,180.6,116.9,180.8,116.6,181.8,116.5,182.1,116.9,182.3,116.8,182.9,117.1,182.9,116.4,182.1,115.6,182,114.7,182.5,114.3,183.4,114.6,183.6,114.5,183.6,113.8,184.4,113.7,184.6,113.5,185,113.4,185.7,112.9,186.1,112.8,186.3,112.9,186.6,112.6,186.7,112.1,186.5,110.8,186.9,109.6,186.1,107.6,186.2,107,186.4,106.7,186.6,106,186.5,105.2,187,104.4,186.8,104,186.2,103.6,185.7,103,185.7,102.8,186.2,102.5,186.3,102.2,185.8,101.9,185.4,101.5,185,101.3,184.8,100.8,184.5,101,184.3,100.9,184,100.4,183.8,99.5,183.6,99.4,183.2,98.8,182.5,98.2,181.6,97.3,181.3,96.6,181,96.1,180.6,96,180.1,95.5,179.9,95.2,180.1,94.6,179.7,94.4,178.9,94.2,177.2,93,176.7,92.8,176.7,92.6,177.1,92.2,177,91.6,177.7,91.6,178.4,91.8,179,91.4,179.3,90.8,179.5,90.6,179.4,90.2,178.9,90.1,178.6,89.6,178,89.4,178.4,89.1,178.5,88.8,177.5,88,177.1,87.9,176.4,88.3,175.9,88.6,175.5,88.4,174.5,88.1,173.8,87,174,86.1,174,85.7,173.7,85.4,173.3,85.8,173,85.1,171.9,83.9,171.8,83.7,172.1,83.4,172.6,82.6,172.8,82.6,173.7,83,174.2,83.4,175,82.5,175.5,83,175.9,82.5,176.7,83.2,176.9,83.1,177.1,82.5,177.5,82.4,178,82.7,178.4,82.4,178.8,82.3,179.1,82.1,179.3,81.4,180.2,81,180.5,80.8,181.1,81.3,181.2,81.6,181.6,81.7,182,82,182.5,81.9,183,81.9,183.1,82.2,183.9,82.1,184.6,82.5,184.4,82.9,184.1,83.1,183.9,83.6,184.3,84.1,184.3,84.8,184.5,84.8,185.2,85.1,185.7,85.6,186,85.6,186.2,85.9,186.5,86,187.4,85.8,187.9,86.2],[85,23.1,85,23.1],[86.5,26.8,86,26.8,86.1,26.5,85.9,26,86.6,26.3,86.5,26.8],[88.1,26.6,88.1,26.6],[45.6,75.8,44.8,76.6,44.5,76.2,44.6,75.9,44.2,75.9,44,76.2,44,76.7,43.9,77.3,44,77.7,43.9,78.1,44.4,78.1,44.5,78.6,43.3,78.8,43.1,79,43.3,79.3,43.2,79.6,42.4,81.7,42.3,82.7,42.1,82.9,41.8,82.9,35.1,82,32.8,79.1,32.4,78.4,32.4,77.9],[44.8,72.5,45,72.6,45,73.7,45.4,73.8],[45.3,75,45.3,75],[73.6,35.8,72.5,35.6,71.5,35.1,71.2,35.4,70.9,36.2,69.6,36.2,68.9,36.6,68,39.3,67.6,39.7,66.9,40.1,66.7,40.4,66.3,40.4,64.2,41.1,64.3,41.6,64,42.3,63,43,62.4,43,62,43.3,61.4,42.6,60.9,42.3,60.3,42.4,59.9,42.3,59.3,41.7,59.1,41.8,59.1,40.9,58.8,40.5,58.9,40.1,58.8,39.5,58.8,38.5,58.7,38.3,56.5,38.3,55.8,37.2,55.5,36.9,54.4,36.4,53.9,35.9,53.7,35.3,52.3,34.7,51.9,34.8,51.6,34.6,51.3,34.8,50.8,34.7,50.4,34.3,49.3,33.9,48.5,33.7,48.3,33.6,48.2,33.2,47.9,32.8,47.1,32.8,46.7,32.7,45.8,32.7,45.2,33.3,43.4,33.2,42.9,33.4,42,33.9,41.4,34.5,41.1,35.3,39.6,35.9,38.8,35.8],[34.9,20,35.9,18.9,37,18.4,38.2,18,39.4,17.9,40.9,18.9,41.5,19.4,41.7,19.9,42.5,21.2,43,21.7,43.3,21.9,44.5,21.7],[4.6,20.9,5.5,21.2,5.8,21,6.6,21.1,7.3,21.2,7.5,20.8,8.1,20.8,9.2,21.8,9.3,22.1,9.7,22.1,9.9,22.4,10.5,23.1,10.7,23.9,10.6,24.4,10.3,24.7,10.7,25.9,10.6,26,11.5,26.4,12.3,26.3,13,26.9,13.6,27.5,13.7,27.7,13.1,27.3,12.7,27.7,12.6,28.5,11.5,28.7,11.7,29.3,12,29.5,11.9,30.1,12.2,30.6,12.2,31.1,12.4,32.2,12.7,32.3,12.4,33,12.1,33.9,13,34.4,13.1,35.5,13.7,36,13.6,36.5,13.2,36.4,12.3,37.1,12,36.9,11.9,36.1,11.5,35.9,11,36.3,10.1,36.2,9,35.8,8.5,35.9,8.1,35.7,7.2,36.6,7,36.7,6.7,36.1,6.4,36,6.1,36.3,4.6,36.7,3.9,36.8,3.1,36.7,2.4,36.7,1.7,37,.5,37.6,-.4,37.9,-1.3,38.1,-2,38.1],[235,173.4,234.8,172.7,234.8,172.5,235.3,172.3,235.1,171.9,234.8,172.1,234.6,171.8],[233.3,172.5,233.2,172.8,232.9,173.1,232.3,173.1,232.2,172.9],[162.3,118.7,162.5,118.1,162.5,117.4,163.7,116.2,164.5,114.8,164.8,114.3,164.6,113.4,164.4,113.1,164.2,112.3,164.3,112.1,163.8,111.6,163.4,110.5,163.6,110.2,163.6,109.4,163.5,108.8,163,107.9,162,107,161.1,105.7,160.9,104.7,160.9,104.6,161.9,104,161.9,103,162,102.1,162.7,101.8,162.8,101.3,162.7,101.1,162.3,101.4,161.7,100.2,161.6,99.5,161.1,99,159.8,97.4,159.6,97,159.7,96.7,159.4,95.7,158.9,95.5,158.7,95,159,95.1,159.6,94.9,159.7,94.7,159.6,93.8,159.9,93.2,159.9,92.3,160.4,91.7,160.4,91.4,160.7,91.4,161.1,91.6,161.8,91.6,162.5,91.4,162.9,91.4,163.1,91.1,163.2,90.6,163.7,90.4,164.1,90.5,164.5,90.1,164.4,89.6,164.9,89.8,165.3,89.7,165.6,89.4,166.2,89.8,166.3,90,166.6,89.6,166.9,89.7,167.3,90.2,167.4,90.4,167,91.4,167.1,91.7,167.6,92.2,168.6,91.8,169.3,92,169.2,92.7,169.4,93.4,169.5,93.7,169.1,94.7,168.8,95.3,169,95.7,169,96.4,168.4,97.7,169,98,169.1,98,169.8,97.3,170.6,96.8,170.8,96.4,171.3,96.3,171.8,95.9,172.4,96.4,173.1,96.7,173.2,97.1,173.4,96.8,174.3,96.4,174.6,95.9,175,95.6,175,95.3,175.5,95.3,176.7,95.7,177.1,95.9,177.8,97.1,178.1,97.4,179,98.1,179.2,98.6,179,99.2,179,100.4,179.2,101,179.6,101.3,179.8,101.8,180.8,102.3,180.8,102.8,181.4,103.2,181.4,103.8,181.1,104.1,181,104.8,181.2,105.3,181,106.5,180.6,106.8,180.2,107,179.9,107.4,179.6,107,179.1,106.8,178.1,107,177.6,106.9,176.4,107,175.8,106.8,174.7,107.1,174.3,107.3,173.9,107.6,173.4,108.5,172.9,109,172.9,109.2,172.3,109.3,172.3,110,172.7,110.8,172.8,111.8,173.5,112.5,173.4,112.9,173.5,113.4,174,114.5],[171.7,129.8,171.6,130.2,171.2,130.5,171.1,130.9,170.5,131,170.2,130.7,169.4,131,169,131.4,168.6,131.1,168.9,130.5,168.8,129.7,168.3,129.7,168.1,129.2,167.6,129.2,166.9,128.9,166.6,128.5,166.4,128.6,166.2,129.2],[-2,159.8,-1.8,159.9,-1.7,160],[85.8,25.6,85.8,25.8,85,26.2,84.9,26.5,84.6,26.6,84.4,26.3,83.1,25.7,81.9,26.1,81.6,26.8,81.3,26.6,81.1,27.3,81.2,28.2,82.1,28,83.9,28.1,84.3,28,84.9,28,85.2,28.6,86,28.6,86.1,28.3,87.2,27.9,87.4,28.4,88,28.5,87.9,28.9,88.2,29.1,88.8,28.8,89.3,29.3,89.7,28.8,90.5,28.7,91.1,28.7,92.1,28.7,92.8,28.4,93.2,28.4,93.1,29.2,93.6,30,93.4,30.6,93.7,31.4,94.3,31.7,94.6,31.2,95,31.2,96.3,31.8,96.5,32.1,96.3,32.6,96.8,34.4,96.7,35,97.2,35.5,97.3,35.7,96.7,36.2,96,35.7,94.9,35.6,94.7,35.9,93.5,36.2,93.2,36.1,93.4,35.6,92.8,35.4,92,35.6,91.2,36.1,90.8,36.4,90.5,36.9,89.7,37.1,89.1,37.4,88.1,38.1,87.6,38,87.1,36.6,87.3,34.9,87.5,34,87.5,33.8,86.8,33.9,86.7,33.5,86.9,33,86.6,32.5,86.1,32.1,85.6,32,85.2,32.1,84.9,32.4,84.3,33.3,83.8,33.8,83.9,34.7,83.7,35,83.3,35.1,83,35,82.1,35,81.8,35.1,81.5,35.7,81.6,36.3,81.2,36.7,80.3,35.9,79.5,36.1,78.5,36.7,77.9,37.2,77.6,37.1,77,36.4],[85.1,27.1,84.7,27.2,84.5,26.9,85.1,27.1],[7,36.7,6.9,36.8,6.2,37.6,5.4,38.4,4.4,38.7,4,39.2,3.9,40.2,4.2,41.1,4.2,41.7,3.9,42.4,3.8,42.9,3.7,44.6,3.2,45.8,2.4,46.1,-2,48.7],[239.4,34.3,239.4,33.8,240.4,32.7,241.2,32.5,243.2,32.5,243.6,32.3,244.2,31.4],[4.7,151.7,4.6,151.3,3.1,149.4,3.1,147.8,3.1,139.2,4.1,138.2,5.6,136,6,135.6,6.6,135.4,8.2,135.2,8.4,135,8.8,134.4,9.1,134.2,10.2,133.6,11.6,133.3,14,133.5,14.1,133.4,16.8,130.4,18.2,129,22.5,124.9,25.1,120.8,25.1,115.8],[22.5,124.9,19.7,124.9,19.5,124.8,15.8,123.5,11.5,122.1,10.4,121.1,10.1,121,9.6,120.4,9.2,119.6,8.9,119.5,8.3,118.7,7.8,117.5,8.5,116.5,9.4,115.1],[-2,53.5,-1.9,53.4,1.5,54,1.8,54.1,6.2,56.8,8.3,58.6,13.4,62.7,13.5,62.8,18,63.2,18.5,63.1,20.9,63.4,21.2,63.9,21.4,64.6,21.6,64.8,23.7,64.8],[30.2,76.4,30.7,77.1,31.5,77],[42.3,82.7,43.6,84.8,41.8,90.7,33.5,93.6],[250.5,18,250.1,17.2,250.3,17,249.8,16.4,250.2,16.1,251.6,15.8,251.6,15.3,251.9,14.9,252.1,14,251.9,13.5,251.9,12.7,252,11.6,252.1,11.3,251.6,9.1,251.3,8.5,251.6,8.1,252.6,7.8,253,7.4,253.2,6.9,253.7,6.5,254.1,6.8,256.7,7.6,257.2,7.2,257.2,6.5,257.4,5.8,258.1,5.4,258.3,4.3,258.7,4,258.8,3.3,259.3,2.8,259.4,2.3,259.3,1.8,259.7,1,259.8,.4,260,-.5,260.2,-.7,260.1,-1.4,260.5,-1.9,260.9,-2],[23.7,-2,24,-1.5,25.2,.7,25.1,.9,24.6,1,24.1,.8,23.9,1,24.2,1.5,25.9,2.5],[24.1,19.7,23.6,20.6,22.7,21.2,22.1,22.1,21.2,22,20.5,21.7,20.3,21.2,19.8,20.7,19.1,19.8,18.6,19.9,18.2,19.6,17.6,19.2,16.9,19,16,18.4,16.2,17.4,15.8,17.2,15.2,17.2,14.8,16.7,13.9,16.3,13.6,16.9,13.3,16.4,12.9,16.4,11.4,17,10.8,16.8,10.9,16.4,10.3,16,9,15.5,8.7,15.1,8.1,14.8,7.5,14.8,7.1,14.6,6.1,14.7,4.8,14.6,4.2,14.2,3.4,14,2.2,13.4,1.9,13.5,.9,13.3,.4,13.8],[278.9,172.3,278.9,166.1,278.6,165.6,278.6,165.3,278.9,164.5,278.9,156.4,278.9,154.2],[60,75.1,60.1,74.9,60.2,73.4,60.4,73.2,60.6,72.2,60.8,72,61.8,71.6,62,71.2,62.3,71,63.3,70.7,64.1,70.8,64.3,70.7,64.4,70.1,64.6,70,64.5,69.4,64.7,69.2,64.3,68.8,63.6,69,63.2,68.8,63.4,68.1,63.2,66.5,63.2,65.7,62.7,65.8,62.1,65.2,60.8,64.8,60.1,64,59.3,62.5,59.2,62.2,57.9,60.7,62.1,62,62.4,62.1,65.4,61.8,66.9,62.1,67.4,61.8,68.1,61.6,69.2,61.6,69.9,61.6,72.6,60.7,73,60.3,72.8,60.1,73,59.2,72.9,58.3,73.2,57.3,73.9,56.9,74.2,56.4,74.7,56,75.7,56.3,76.2,56.3,76.9,55.9,76.5,55.4,76.9,55.2,77.7,54.8,78.1,54.4,78.9,54.6,79.3,54.4,79.8,54.9,80.1,55,80.7,54.6,81.2,54,81.1,52.4,81.5,51.5,81.8,50.4,82,50.3,83,50.1,83.9,49.6,84,49.3,83.5,48.5,82.8,47.5,82.9,47.2,83.2,47,84.3,47.4,85.5,47.3,86.1,47,86.2,46.8,86.2,46,85.8,45.4,86.7,44.3,87.2,44,87.6,43.2,87.4,42.9,87.6,42.5,87.5,42,86.9,40.7,86.4,40.3,86.6,40,87.6,39,88.1,39,89,38.3,89.1,38.1,90.4,37.6,91.8,37.5,93.6,37.4,94.2,37.6,95.7,37,96.1,36.9,96.7,37.2,97.1,37.1,97.9,37.3,98.1,37.9,98.8,37.9,99.3,38.2,99.7,39.2,99.6,39.9,99.5,40.2,99.9,40.5,100.1,41,100.4,41.1,101.3,40.8,101.3,41.2,101.8,41.6,102.6,43.5,102.5,43.9,101.9,44.2,101.4,44.7,101,44.7,100.2,45,99.8,45,98.9,45.5,98.2,45.4,97.5,45.1,96.8,45,95,44.6,94.1,45,93.7,45.8,93.7,46.1,94,46.2,94.2,46.6,93.9,46.8,94.1,47.1,94.9,47.2,94.8,47.6,94.2,47.9,94.2,48.4,94.6,48.8,94.5,49.2,94.2,49.7,94.6,50.3,95,50.5,95.2,51.3,96,51.3,96,52.1,96.4,52.3,96.9,52.3,97.6,52.6,97.9,52.9,97.7,53.3,97.2,53.5,96.2,53.9,95.7,54.4,95.6,54.7,95.8,55.5,95.6,56.4,96,56.9,95.1,57.4,94.2,58.6,93.9,58.8,94,59.5,93.7,59.9,92.5,60.4,92.2,61.4,91.8,62.2,91.2,63.3,89.6,64.2,89.2,65.2,88.6,66,88.3,66.6,87.4,66.9,86.4,67,85.6,67.4,85.1,67.2,84.9,66.7,84.3,66.4,83.6,67,82.9,68.2,82,69.1,81.7,70.2,81.8,70.4,82.4,70.8,83.3,70.9,83.6,71.3,83.5,72,83.4,72.5,83.5,73,83.9,73.6,85,73.7,85,74.5,85.6,75.6,86.1,76.7,85.9,76.9,85.9,77.3,86.1,77.6,85.2,78.1,84.8,78,84.7,77.5,83.5,77.9,83.2,78.2,82.4,78.3,82,78,80.8,78,79.9,77.9,79.7,78,79.7,78.9,79,78.9,78.4,79,78.1,79.2],[233.1,26.4,233.2,26.1,234.5,24.8,235.7,24.1,236,24.1,236.9,23.3,237.6,23.2,238,22.5,238.3,22.3,238.7,21.7,239,21.5,239.3,20.5,240.1,20,240.4,20.1,240.9,20.9,242.3,21.2,242.9,21.1,243.5,21.4,243.9,20.8,243.2,19.5,243.2,19.2,244,19.1,244.3,19.1,245.7,19,246.4,18.3,246.7,17.6,247.3,17.7,247.9,17.4,248,16.3,248.4,15.4,248.9,15.5,249.3,15.8,249.3,16.4,249.6,16.8,250.1,17.2],[219.1,-2,219.8,-1.2,220.3,-.8,220.5,-.1,220.8,.4,220.7,1.1,220.3,1.4,218.8,1.3,217.9,.8,217.5,1,216.4,.9,215.3,1.3,215,1.7,214.6,1.7,214.3,1.5,213.9,1.5,213.7,2.4,212.7,2.4,212.4,2.3,211.6,2.7,211,3.4,210.6,4.3,210.7,4.6,210.3,5,209.8,5.3,209.2,6,207.7,6.2,207,6.3,206.6,6.1,205.9,6.3,205.7,7,204.6,8,204.2,8.2,203.4,8.7,201.9,8.5,200.6,8.1,200.1,7.5,198.7,7.5,198.3,7.9,198,8.4,197.6,9.6,197.3,10.2,197.7,10.9,198.6,11.9,198.8,12.3,198.8,12.7,198.4,12.9,197.8,13.5,196.3,14.1,194.6,16.3,192.7,17.1,191.9,17.5,189.9,17.6,188.4,17.5,184.6,18.1,182.1,19.2,180.2,20.1,179.6,20.6,179.3,20.5,178.3,20.4,178.3,19.6,176.1,20.1,174.4,19.1,171.9,18.6,171.3,18.4,170.6,17.4,170,17.1,168.9,17.1,165.9,16.6,164.4,17,159.6,16.4,158.2,16.2,155.9,16.5,155.7,15.7,154.6,14.6,154.4,14,153.6,11.8,153.1,11.6,153.1,10.5,152.3,10.6,151.3,10.3,150.4,9.6,149.9,9.1,149.3,9,148.4,8.1,147.4,7.8,146,7.6,145,7.7,143.9,7.5,142.7,7.4,142,7.3,141.2,6.9,140.8,7,140.2,5.7,140.3,4.9,140.5,4.4,141.1,3.7,140.8,2.7,141.2,1.7,141.1,.8,140.7,0,140.3,-.2,139.7,-1.4,139.6,-2],[214.4,135.5,214,135.4,213.6,135.1,213.1,135,211.4,134.9,211.2,135.1,210.9,135,210.4,135,210.1,135.2,209.7,135,209.1,135.4,208.8,136.1,208.8,137,208.8,137.5,208.7,137.8,208.5,138.6,208,138.7,207.5,139.2,207.5,139.7,207.8,139.9,207.7,140.1,206.7,140.8,206.6,141,206.8,141.5,206.5,141.9,206.3,142.3,206,143,205.6,142.9,204.2,143,203.5,143.6,203.2,143.4,202.7,143.3,201.8,143,201.6,142.7,200.3,142.7,199.5,143,199.2,143.8,198.8,143.9,198.4,144.2,197.6,144.3,197,144.1,196.1,144.2,195.2,144.6,194.9,144.6,194.4,144.3,193.8,143.7,193,143,192.5,142.5,192.5,142.1,192.2,141.8,192.5,141.4],[204.7,134.3,205.1,134.6,205.4,135.2,205.7,135.3,206.2,135.9,206.5,135.7,206.8,134.9,206.7,134.7,206.6,134,207.3,133.5,207.3,134,207.6,134.9,208,135,208.2,134.9,208,134.2,207.7,133.5],[215.2,135.4,214.6,135.5],[186.6,106,186.4,106.4,186,106.3,185.5,106.8,185.3,106.8,185,107.1,184.7,107.1,183.8,106.4,183.4,106.7,183.1,106.7,182.9,106.9,182.4,107,182.8,107.9,182.6,108.2,182.2,108.2,181.7,107.8,181.2,107.6,180.7,107.7,180.4,107.4,180.2,107],[166.2,89.8,166.4,89,166.6,88.5,167,88.3,167.5,88.3,167.3,88,168,86.8,168.5,86.7,168.9,86.4,169,86.1,169.3,87.1,169.4,87.2,170.2,87.1,170.7,87.3,170.9,87.1,170.7,86.8,170.7,85.3,170.3,84.8,170.1,84,170.4,83.8,170.5,83.4,170.8,83.3,171,83.6,171.5,83.5,171.8,83.7],[85.8,18.2,86,18.1,86.6,18.5,85.5,19.1,85.4,19.4,84.9,19.6,84.4,20.2,83.7,20.7,83.7,20.9,84.5,21.3,85,21.1,85.2,21.4,85.3,21.9,86.2,22.3,87.1,22.3,87.1,21.6,87.4,21.7,87.6,21.5,87.6,21,87.8,20.8,88.1,21.3,88.4,22.1,89.1,22.2,89.2,22.7,89.7,22.7,90.5,23.3,91.4,23.3,91.8,23.6,90.8,24.1,90.3,24.6,89.8,24.4,89.7,25,89.1,24.9,88.6,25.5,87.8,25.9,87,25.5,86.2,25.5,85.8,25.6,85,25.7,84.7,25.3,84.3,25.2,84.2,24.8,85.1,24.1,85.2,23.8,84.4,22.7,84.2,22.7,84,23.2,82.4,24.1,81.6,23.6,81.3,23.8,81.3,24.2,81,24.4,81.3,25.3,81,25.4,81.2,25.7,80.3,25.7,79.5,25.8,79.4,26,80.2,26,80.3,26.2,79.9,26.3,80.1,26.8,79.4,27,79.3,27.8,78.9,28.1,77.9,28,76.9,27.8,76.4,28,76.1,28.4,75.9,29.2,76.6,29.5,76.8,30,78,30.2,78.1,30.4,77.8,31.2,78.1,32.2,78.6,32.7,78.5,33.4,78.1,33.8,77.2,35.3,77.1,36.2,77,36.4,76.3,36.1,75.8,36.3,75.4,36.2,75.1,35.9,74.4,35.7,73.6,35.8,73.6,34.3,73.9,33.8,73.7,33.5,73.2,33.4,72.6,33,71.8,32.6,71.1,32.7,69.6,31.7,68.4,31,67.5,30.1,67.1,30.2,65.9,29.4,65.3,28.7,62.9,27,62.3,26.3,62.2,25.3,61.9,24.8,61.6,24.5,61.4,24,61,22.7,60.9,22.5,60.1,22,59.7,21.8,59.3,22.1,57.7,21.9,56.9,22,55.9,21.4,56,20.7,55.8,20.3,56.1,19.8,55.5,19.3,55.6,18.4,55.2,18.1,54.1,18,53.6,17.8,53.2,17.2,52.5,17.1,51.7,16.2,51.4,16.7,50.8,16.6,50.5,16.8,51.2,17.6,51.4,18,51.2,18.1,51,17.7,50.2,17.3,49.6,18.4,48.4,18.6,48,18.8,47.2,19.7,47.4,21.2,47.7,21.5,47.4,21.9,46.7,21.8,44.5,21.7,44.5,18.3,44.5,7.8,48.6,6.4,51.3,5.6,51.9,5.8,58.4,10.1,58.8,11,59.4,11.6,61.1,13.5,61.3,13.6,64.4,13,67.9,13.3,69.1,12.7,70.1,13.8,70.8,14.2,71.6,15.9,72.4,15.4,72.3,17.4,72.2,18,72.2,19.1,73.5,19.2,73.6,20.1,74,21.8,74.1,22.2,74.4,22.3,77.5,22.1,78,22.7,77.8,23.5,78.5,24.1,79,24.3,79.3,24.1,79.3,23.3,79.7,22.7,80.4,22.1,80.6,21.5,81.4,21,81.5,20.8,82.2,20.4,83.1,20.1,83.4,19.8,84.3,18.9,84.9,18.9,85.1,18.5,85.8,18.2,85.6,17.9,86,17.2,86.6,16.4,88.2,16.1,89.5,16.3,90.8,16.8,91.1,17.1,92.2,17.3,92.8,17.6,92.6,16.9,93,15.4,93.9,14.9,94.1,14.7,94.7,14.6,94.8,14.5,96.5,15.5,97.1,15.8,98,16,98.7,16.1,99.1,15.7,101.1,15.7,102.3,15.5,103.1,15.7,104.7,15.8,105.3,15.9,106.7,15.9,107.9,16.3,108.3,16.3,108.6,16.7,109.4,17.4,110.5,17.6,111.3,18.4,111.4,19,110.3,19.2,110.1,19.5,108.8,20,107.3,20.8,106.2,21.5,106.2,21.8,105.6,22.6,104.7,22.6,104.1,22.9,103,22.8,102.4,22.7,102,22.9,101.5,23.8,101.3,24.4,101.1,24.8,100.6,25.2,100.4,24.9,99.4,25.4,98.8,25.4,98.6,24.3,98.4,24.2,97.6,24.7,97,24.8,96.6,24.7,96.4,24.9,96.5,25.2,96.1,25.3,95.3,26,94.2,26.3,93.8,27.3,94,27.9,93.7,28.3,93.2,28.4],[18.5,63.1,19.1,62.3,19.5,61.7,20.2,60.2,20.7,60,21.6,59.9,22.5,60.3],[-2,137.3,-1.7,137.4,-.9,137.5,-.5,137.1,0,136.4,.5,136.1,2.6,135.2,3.4,136,3.8,136.1,5.6,136],[126.2,-2,126.4,-1.6,126.4,-1.2,125.9,-.5,125.2,-.3,124.6,.2,124,.5,123.6,-.1,122.7,-.2,121.8,-.1,121,-.3,119.6,-1,119.1,-.9,119,-.3,118.2,2.3,117.8,3.2,117.7,3.8,117.1,5.4,117.2,5.7,117.9,6,118,6.3,117.9,6.9,117.6,7.3,117,6.9,116.2,7.1,115.7,6.9,115.4,6.4,115.2,6.5,113.1,7.2,112.5,7.2,110.9,7.7,110.4,8.2,110.8,8.5,111.5,8.5,112,8.7,111.9,9,111.7,9.9,111.7,11.2,112.1,12,112.7,13.8,112.6,14.2,112.9,14.8,112.8,15,112.5,14.9,111.8,15.2,111.8,15.5,112.2,15.9,111.4,16.2,111.2,16.7,111.5,18.3,111.3,18.4],[-2,52.7,-1.6,52.6,-1.5,53,-1.9,53.4],[13.6,36.5,13.9,37.7,14.3,38.2,14.3,38.7,14.6,39.1,14.9,39.2,15.2,40.4,15.6,40.4,16,40.7,16.2,41,17.5,41.1,17.7,41.3,17.1,41.6,16.9,42.2,17.3,42.8,17.4,43.4,16.8,43.8,16.1,44.5,16,45.3,15.6,45.3,15.4,45.8,15.7,46.2,15.7,46.7,15.3,47.3,15.5,47.4,16.3,48.5,16.7,48.5,16.6,48.9,16.9,49,17.4,49.7,17.2,50.2,17.3,50.6,18,50.7,18.6,51.1,20.1,52.3,20.5,52.2,20.8,52.4,21.2,53.3,22,54.4,21.6,55.7,21.6,57,22.5,57,22.6,58.7,23.6,59.5,23.7,60.1,24,60.3],[59.1,41.8,59.1,42.1,58.9,42.8,58.6,42.9,58.8,43.5,58.6,44.3,58.2,45,57.6,45.6,58.1,46.1,57.4,46.2,56.9,46.9,57.1,47.7,57,48.4,57.4,48.7,58.1,48.7,58.1,48.8,57.6,49.4,57.2,50.1,57.2,50.5,57.9,53,57.8,53.8,57.8,54.9,58,55.5,60.2,55.8,60.4,56.1,60.6,56.8,60.5,57.5,57.9,60.7],[13.7,27.7,14.8,29.3,15.6,30,15.8,30.1,17.3,30.5,18.3,30.4,18.5,30.4,19.3,29.5,19.7,29.4,20.3,28.8,21.9,27.7,22.5,27.6,23.4,28.6,22.9,28.9,22.9,29.4,23.3,29.7,23.2,30.1,22.7,30.3,22.6,30.7,23.1,31,23.2,31.3,23.7,31.5,24.1,32.1,24.9,32],[102.6,43.5,104.7,42.2,105.4,42.3,105.3,43,106,45,106.1,45.2,107.1,45.5,107.8,46,107.9,46.4,107.3,46.9,107.2,47.2,107.4,47.8,107.5,48.9,107.9,49.4,108.3,49.8,108.3,50.4,108.6,50.7,108.6,51.5,108.6,52.1,108.2,52.5,107.8,52.6,107.4,52.3,107.2,51.8,106.4,52,106.3,52.1,106.6,53.1,107.3,53.9,107.2,54.6,107.5,55,107.2,55.5,107.3,56,107.9,56,108,55.7,108.3,55.7,108.9,56.7,109.6,57.2,110.2,57.1,111,57.7,111.3,57.8,111.3,58.4,112.6,58.9,113.5,59.5,113.5,59.7],[133.1,66.9,133.2,67.3,132.9,68.4,132.8,69.2,133.1,69.8,133.3,70.5,133,71.4,132.8,71.5,132.4,71.4,131.8,71.5,131.2,71.4,130.9,71.6,130.3,71.4,130.1,71,129.2,71.4,128.3,70.9,127.3,70.7,126.9,70.9,126.6,70.7,126.5,70.3,126.1,70.1,125.4,70.4,125,70.1,124.6,70,123.7,69.5,123.5,68.7,122,68.1,121.3,68.5,120.3,68.2,119.8,68.5,119.2,68.2,118.3,68,118.1,67.5,117.5,67.5,116.2,66.8,115.9,66.9,114.9,66.3,114.4,66,114,65.5,112.2,64.4,111.9,64.6,110.9,63.9,111.1,63.1,111.4,62.8,111.5,62,111.9,61.1,112.3,60.5,113.3,59.7,113.5,59.7,113.8,60.1,114.2,59.9,114.7,59.1,115.3,59,116.4,59.2,116.7,59.8,117.6,60.4,118.6,61.2,119.1,61.4,119.5,61.4,120,62,120.6,62.8,121.6,62.5,122.1,62.7,122.4,63.7,123.8,64.6,124.1,64.8,124.7,64.6,125,64.7,124.8,65.4,124.9,65.5,125.7,65.7,126.4,65.7,126.9,66.1,127.2,66.7,127.5,66.7,127.5,66.3,128.4,66.7,128.7,66.6,128.8,66.2,129.2,66.2,129.4,66.4,130.1,66.7,130.4,67,131.9,67.1,132.4,66.9,133.1,66.9,133.1,66.7,134.2,66.4,134.5,66.2,135,66.5,135.2,66.9,134.9,68,134.9,68.3,135.3,68.6,134.9,69.1,135.2,69.7,136,70.2,136.5,70.1,137.7,70.5,138.7,70.4,138.9,70.1,139.3,70,139.9,70.3,140.4,70.3,141.5,70.2,141.9,70.3,142.3,70,142.5,70.2,142.9,70.2,144,70,144,69.7,143.8,69.4,144.1,68.7,143.8,68.2,143.1,68.3,142.7,67.9,142.8,67.3,143.8,67.4,144.5,67,145,67.1,145.7,66.7,145.6,66.3,145.8,66.1,146.3,65.8,146.9,65.3,147.2,64.7,147.6,64.5,148.4,64.4,149.1,64,150.2,62.9,151.1,62.4,151.5,62.8,152.1,62.9,152.9,63.2,153.3,63.2,153.5,62.7,154.1,62.4,155,62,155.5,62.6,155.8,62.7,155.2,63.1,155.3,63.7,156.1,63.2,156.5,64.1,156,64.6,155.7,65.2,155.9,65.4,156.5,65.1,157,65.4,157.6,65.5,157.8,65.4,158.5,65.8,158.6,66.7,158.3,66.9,157.5,67.5,157.3,67.8,157.4,68.3,157.9,69.1,157.7,69.3,157.3,69.1,157.1,68.7,156.7,68.6,155.6,68.8,155,69,154.6,69.5,153.4,70.4,152.5,70.9,152.3,71.2,152.3,72.1,152.5,72.6,152.2,73,152.1,73.4,151.5,74.2,151.1,74.5,150.9,75,151.3,75.6,151,76.5,150.5,77.2,150.2,77.8,149.7,79.2,148.5,78.8,148,78.9,147.6,78.6,147.5,78.7,147.8,79.8,147.6,81.4,147.5,81.7,147.1,81.7,147.1,82.1,146.8,82.6,147.1,83.7,147,84.1,146.8,84.2,146.5,84.8,146.2,84.8,145.7,84.4,145.4,84.8,145.2,82.7,144.8,82,144.8,80.8,144.5,79.7,144.3,79.6,143.7,79.7,143.7,80.3,143.2,80.9,143.2,81.5,142.8,81.9,142.5,81.7,142.3,81.2,142,81.5,141.8,80.7,141.5,80.1,141.7,79,142.1,78.5,142.5,78.5,142.9,78.2,143.5,78.2,143.7,77.7,144,77.7,144.5,76.4,144.5,76.1,145.1,76.2,145.2,76.1,144.9,75.7,144,75.2,142.4,75.3,141.9,75.2,139.5,75.3,139,75.2,137.9,74.9,137.8,74.6,137.9,74.1,137.8,73.2,137.8,72.9,137.5,72.2,137.3,72,137.1,72.7,136.9,72.8,136.4,72.6,135.9,72.1,135.9,71.8,135.6,71.4,135.4,71.6,135.5,71.9,134.7,71.8,134.7,71.6,134.2,71.1,133.8,71,133.8,71.2,134,71.6,133.2,72.4,133,73.1,133.5,73.4,134.1,74,134.5,74.3,134.9,74.3,135.1,74.6,135.4,74.9,135.3,75.2,134.9,75.2,134.1,75.2,133.7,76.1,133.2,76,132.9,76.9,133.2,77.3,133.6,77.3,133.9,77.6,134.8,78,134.7,78.8,134.4,79.8,134.9,80.5,134.8,81,135.4,81.2,135.2,81.7,135.4,82.9,135.7,84,135.7,84.5],[18.2,19.6,17.8,20.1,17.6,20.1,17.5,20.5,17.8,21,18.7,21.6,18.9,21.8,18.7,22.3,18.3,22.6,17.5,22.1,17.1,22.2,16.4,22,16.2,21.6,15,21.2,14.2,21.8,13.7,21.9,13.8,22.1,12.8,22.1,12.1,22.1,10.9,22.4,9.9,22.4],[-2,106.3,-1.8,106.6,-.8,106.5,-.2,106.6,.2,106.7,.6,106.7,1.1,106.8,1.9,107.4,2.6,107.6,3,108.1,3.5,108.8,4.2,109.4,4.9,109.9,5.3,110.3,5.8,111.2,6.3,111.5,7,112.3,6,113.9,5.5,114.4,5.3,114.8,5.4,116.5,5.8,116.6,6.8,116.5,7.5,116.2,8.1,116.5,8.5,116.5],[9,111.7,8.4,111.9,8.1,112.5,7.8,112.6,7.3,112.2,7,112.3],[169,86.1,169,85.6,168.9,85.5,168.2,85.8,167.8,86.3,167.4,86.4,166.9,86.3,166.5,86.4,166.2,86.1,166.2,85.8,165.8,85.7,165.7,85.3,165.7,84.7,164.8,84.5,163.7,84.4,163.6,84.2,164.1,83.3,164.1,82.7,164.2,82.3,164.5,81.9,164.4,81.7,164.1,81.5,163.3,81.4,162.8,81.2,162.8,80.7,162.6,80.2,162.7,79.9,162.3,79.3,162.3,78.9,162.7,78.5,162,78.6,161.8,78.4,161,78.5,160.4,78.6,159.4,79.1,159.2,78.8,159.5,78.4,159.5,77.6,159.1,77.3,159.2,76.4,159.7,76.2,159.6,75.7,159.9,75,160.2,75,160.7,74.5,160.9,73.9,161.3,74,161.7,73.4,162.1,73.2,162.2,73,161.9,72.5,162.2,72.3,162.4,71.4,162.4,70.3,162.3,69,162.2,67.9,161.8,67.6,161.2,67.9,160.8,66.6,160.7,66.1,160,65.4,159.8,65.4,159.5,64.9,159.1,64.9,158.5,65.8],[142.8,67.3,142.8,66.7,141.7,66.3,141.3,66.6,140.3,66.3,139.3,66.3,139.3,65.8,138.3,65.5,137.1,66.2,136,67.4,135.9,67.8,135.4,68.2,135.3,68.6],[104.7,42.2,103.7,42.2,102.7,42,101.8,41.6],[95.7,37,95.2,36.5,96.2,36,96.7,36.2],[205.3,83.2,204.9,83.1,204.6,83.3],[203.2,84.1,203.1,84.2],[144.7,88.4,144.6,87.6,144.3,86.9,144.8,86.4,145.6,86.8,145.5,85.9,145.4,84.8],[13.6,27.5,14.3,27.3,14.7,27.7,15.5,28.3,16.3,28,16.4,28.7,16.9,29.2,16.9,29.4,17.3,30.5],[18.3,30.4,18.3,29.8,18.2,29.3,18.6,29.2,18,28.7,18.3,28.1,17.9,27.8,17.6,27.9,16.4,26.9,15.8,26.5,16,26.4,16.6,26.4,16.9,25.6,15.8,25,15.3,24.2,15.3,23.9,15.9,23.4,15.3,22.8,15,22.8,14.4,22.5,14.8,22.4,14.2,21.8],[15.8,24.2,15.8,24.2],[14.3,22.7,14.3,22.7]],hi:[[177.1,118.2,177.1,118.7,177,119.2,176.8,118.6,176.5,118.2,176.9,118.1,177.1,118.2],[161.5,125.1,161.2,125.5,161.1,125.1,161.2,124.5,161.6,124.6,161.5,125.1],[245.2,44.5,244.9,44.7,244.5,44.3,245.1,43.8,245.2,44.5],[176.9,143.3,176.4,143.5,176,143.3,176.1,143.1,176.4,143,176.9,143.3],[197.3,140.3,197.1,140.3,197.1,139.4,197.3,139.5,197.3,140.3],[271.6,34.2,271.5,34.1,271.6,33.6,271.4,33.6,271.5,33,272.1,32.4,271.9,33.3,272.3,33.3,272.1,33.9,271.6,34.2],[262.2,46.2,261.9,46.5,261.5,46.2,262,45.6,262.4,45.4,262.2,45.9,262.2,46.2],[250.4,59.4,249.9,59.4,249.7,59,250,58.7,250.5,59,250.4,59.4],[251.3,58.9,251,59,251.2,58.1,251.4,57.7,251.6,57.7,251.6,58.2,251.3,58.9],[248.9,53,248.6,53.1,248.6,52.6,248.7,52.1,249.1,52,249.2,52.7,248.9,53],[246.9,46,246.6,46,246.8,45.2,247.1,44.9,247.2,45.4,246.9,46],[246.1,51,245.9,50.7,246.2,50.1,246.3,50.5,246.1,51],[286.8,11.2,287.5,11.2,288.6,11.8,289.4,11.8,290.9,10.3,291,10.7,290.4,12.1,290.3,12.5,290.9,14.3,291.3,14.4,291.9,13.9,292.3,14,291.7,14.3,291.4,14.8,291,14.7,290.1,15.3,289,15.6,287.8,15.5,287.2,15.9,286.1,16.9,285.5,17.9,285.3,18.8,285.1,19.2,283.1,18.2,281.3,17,280.1,17.1,278.9,17.9,278.2,17.1,277.5,17.1,277.3,17.3,277.1,17.9,277.4,18.4,277.8,18.7,278.2,18.7,279.4,19.9,279,20.1,278,19.8,277.6,20.4,277.3,20.9,276.6,21.3,276.3,21.1,276.2,20.7,276.5,19.5,276.4,18.9,275.9,18.4,275.7,17.7,275.9,16.7,276.5,16.4,277.4,15.6,277.6,15.2,277.3,14.8,277.3,14.3,277.6,14.1,278.4,14.6,279.4,14.7,279.8,14.7,280.1,14,280.1,13,280.6,11.9,280.8,11.5,280.8,10.6,281.1,9.8,281.1,8.8,281,8,280.6,7.1,280.8,6.2,281.6,5.7,282.9,7.3,283.7,8.4,284.2,9,285.3,10.1,286.3,10.8,286.8,11.2],[251.9,48.5,252.5,48.6,253,48.3,253.3,48.5,253.4,48.8,252.9,49.6,253.9,49.7,253.7,50.1,254,50.3,253.9,50.6,254.2,50.8,254.1,51,253.4,51.8,253,53.1,252.7,54.2,252.7,54.8,252.3,55.7,251.6,55.6,251.7,56.2,251.1,56.7,250.5,57,250.8,56.1,250.6,55.1,250.8,54.7,250.4,54.7,250.1,55.5,250.4,56.1,250.3,56.4,249.2,56.1,249,55.7,249.4,55.6,249.5,55.1,249.2,54.5,249.2,53.5,249.5,53.3,249.9,52.8,250.4,51.8,250,51.6,250.2,51.4,250.1,51.1,249.7,50.2,249.3,49.9,249,50.2,249.1,51,249.5,51,249.6,51.5,249.3,51.6,248.8,51.3,248,51.9,248.2,51.4,247.8,50.9,247.8,50.3,248.2,50.9,248.6,51,248.4,50.4,247.5,49.7,247.7,49.3,248.2,49.4,248.2,49.1,248.8,48.8,249.1,48.5,249.6,48.4,250,47.7,250.6,47.4,251.3,47.6,251.6,48.3,251.9,48.5],[260.7,46.3,261.4,46.4,261.4,47.1,261.7,47.8,260.7,48.5,260.3,49.1,260.2,49.7,259.6,49,259.3,48.9,258.7,48.8,257.7,49.3,257.2,50.4,257,50.6,256.8,51,256.5,51.3,255.9,51.3,256.1,50.8,255.5,50.8,255.3,50.3,255.6,49.5,255.3,49.4,255.3,49.1,254.4,49.4,255.9,48.2,256.3,47.2,256.9,46.9,257.3,47.4,258.5,47.1,258.7,46.8,258.6,46.4,258.9,46.4,259.5,46,259.9,46,260.7,46.3],[279.6,21.5,280.2,21.4,280.1,22.5,280.2,23.8,280.2,24.3,280.8,24.7,281.2,25.4,281.7,27.2,281.7,28.5,281.5,29.6,280.8,30.1,280.5,30.9,280.3,32.1,279.3,32.4,278.9,33,278.8,33.7,279,34.6,279.1,35.4,278.9,37,278.4,37.6,277.9,38.7,277.8,39.7,277.9,40.3,278.6,41.4,278,41.6,277.5,42.1,277.4,42.9,277.2,43.2,276.4,43.7,276,44.2,275.7,44,275.8,43.8,275.7,42.9,276.5,42,276.2,41.6,275.8,41.6,275.6,42.2,275.3,42.5,275.5,43,275.2,43.4,274.8,42.8,274.1,42.9,273.8,43.5,273.8,44,273.5,44.7,273.2,45.1,272.8,44.9,272.9,43.9,273.2,43.8,272.7,43.4,272.3,43.6,271.7,44.4,271.2,45.2,270.6,45.1,269.4,45,268.1,45.3,268.7,44.8,268.7,44.6,268,44.6,267.6,44.5,267.5,43.7,267.1,43.9,266.7,44.9,266.9,45.2,267.6,45.7,267.5,46.1,266.7,46.3,266.1,46.6,265,48.7,264.3,48.9,263.7,48.7,263.4,48.1,262.9,47.5,262.8,47.2,262.7,46.2,263.2,45.9,263.5,45.5,263.6,45.1,263.4,45,262.5,45.1,261.7,44.6,261.3,44.6,260.2,44.9,259.6,45.4,258.1,45.8,257.3,46.2,257,46.1,256,46.4,255.3,46,255,46.1,254.8,46.4,254.6,47.7,253.4,47,252.7,47.1,252,47.4,251.6,47.1,251.2,47.3,251.1,46.3,251.4,45.9,252.4,45.8,253.1,45.1,253.8,44.8,254.3,44.2,254.9,43.8,255.9,42.8,256.1,42.4,256.7,42.1,257.6,42,257.9,42.3,258.6,42.1,259.3,42.2,260.3,42,260.9,41.7,262.1,41.6,262.9,41.3,263.2,41.4,263.1,41.9,263.3,42.1,264.3,42.2,264.9,41.8,265.4,41.3,265.2,40.5,265.6,39.7,266.2,39.2,267.1,37.9,267.2,37.2,267.2,36.3,267.5,35.7,268.8,35.2,268.9,35.5,268.4,36.1,267.7,36.4,267.9,36.9,268,37.6,268.3,37.8,268.9,37.8,269.4,37.2,270.5,36.8,271.6,36.3,272.2,35.7,272.6,35.1,273.1,34.1,274.1,33.5,274.6,33.1,274.8,32.2,275.1,31.5,275.7,30.5,276,29.2,276.3,28.6,276.4,27.4,276.1,26.9,275.5,26.7,276,26.4,276.3,25.3,276,24.3,276.3,23.8,276.6,23.7,277,23.4,277.2,22.8,277.1,22.2,277.3,22,277.9,22.1,278.1,23.2,278.4,23.4,278.8,23,279.3,23.3,279.5,23.1,279.7,22.5,279.5,21.9,278.4,22.3,278.6,21.3,278.8,21,279.3,21.2,279.6,21.5],[243.8,70.7,243.5,71,242.8,71.3,242.9,71.7,242.5,71.9,242.6,72.2,242.2,72.4,242.4,71.8,242.4,71.4,243,70.9,242.9,70.6,243.3,70.7,243.7,70.3,243.8,70,244,70.2,243.8,70.7],[247.1,65.9,246.9,66.1,246.3,65.7,246.8,65.4,247.3,65.3,247.8,64.9,247.7,65.2,247.1,65.7,247.1,65.9],[159,143,159.6,143.7,159.8,143.8,160.2,144.3,160.1,145.3,159.9,145.4,159.5,145.4,159.3,144.7,158.8,144.4,158.5,143.7,157.9,143.1,158.3,143.1,158.6,142.8,159,143],[163.6,151.9,163.3,151.9,162.8,151.6,162.1,150.3,162.3,149.7,162.8,149.5,163.3,150.4,163.5,151,163.9,151.5,163.9,151.8,163.6,151.9],[211.8,170.8,211.4,171.4,211.6,171.6,211.1,171.7,210.1,171.6,209.7,171.4,209.7,171.2,210.2,171.2,210.2,170.4,210.6,170,211.1,169.7,211.8,169.9,212.1,170.2,211.8,170.8],[208.5,169.6,208.8,169.7,209.2,170.3,208.8,170.6,208.2,170.8,207.9,171.4,207.5,171.4,207.7,171.1,207.4,170.7,206.8,170.3,206.2,170.2,205.9,169.9,205.8,169.5,206.8,169.6,207.3,169.6,207.7,169.3,208.5,169.6],[182.6,151.6,182.9,152.2,183,153,183.5,153.8,184.7,154.1,184.3,154.5,184.1,155,184.3,155.5,183.8,155.4,183.1,155,182.4,154.8,182.2,154.3,182.3,153.9,181.9,153.4,181.9,153,181.2,152.7,180.6,152.9,180.1,152.6,180.2,152.3,180.7,152,180.7,151.6,181.3,151.2,181.6,151.8,181.8,151.6,181.7,151.2,182.2,151.1,182.6,151.6],[229.8,159.6,229.9,160.3,229.5,160.1,229.3,160.7,229.3,161.3,229.5,161.2,229.9,161.6,229.5,162,229.3,161.9,228.8,162.7,228.4,162.6,228.2,162.3,228.4,161.7,228.7,161.4,228.9,160.3,228.9,159.8,229.2,159.3,229.5,159.2,229.8,159.6],[228.4,161.6,228.1,161.9,227.4,161.7,227.5,161.2,227.7,161,227.5,160.4,227.6,160.2,228.5,159.8,228.6,159.9,228.7,160.6,228.3,161.2,228.4,161.6],[188.8,136.8,188.5,136.9,188.2,136.8,188.6,136.5,188.2,136.4,188,135.8,188.5,135.4,189,136,189.1,136.4,188.8,136.8],[188.5,155.3,188.4,155.7,187.9,155.9,187.6,155.5,187.5,155.7,186.9,155.9,186.9,154.7,187.1,154.1,187.5,154,188.2,154.2,188.6,154.4,188.8,154.8,188.5,155.3],[263.5,148.8,264.9,149,265.6,149.7,266.2,150,266,150.2,265.5,150.4,264.9,150.2,264.7,150.1,264.5,149.3,264.2,149.4,263.8,149.2,263.5,148.8],[263.7,151.4,264.8,151.5,265.7,151.6,266.3,151.7,267.2,151.8,267.6,152,266.5,152.2,265.7,152.1,264.8,151.8,263.8,151.6,263.7,151.4],[250.9,147,251.5,147.1,252.2,147.4,252.3,147.8,252,148,251.4,148,250.9,147.6,250.5,147.2,250.4,147.2,250.7,147.8,251.1,148,251.1,148.1,250.7,148.2,250.5,147.8,250.2,148,250,147.7,249.3,147.6,249.4,147.3,250.9,147],[244.4,141.3,243.9,141.4,243.7,140.7,244,140.2,244.4,139.9,244.8,139.8,245,140.2,244.8,140.9,244.6,141.2,244.4,141.3],[243.5,151.6,243.3,151.7,242.4,151.7,241.9,151.8,241.4,151.5,241.6,151,242.2,150.7,242.9,151,243.5,151.4,243.5,151.6],[237.8,153.8,237.5,153.7,237.2,152.7,237.4,152.4,237.6,152.5,237.5,153,237.8,153.5,237.8,153.8],[237.7,151.9,238.5,152,238.4,152.1,237.5,152.3,237.2,152.3,236,152.3,235.9,152.1,236.3,152,236.8,152,237.7,151.9],[234.8,151.7,235.7,152,235.7,152.2,235.2,152.2,234.9,152.4,234.4,152.2,233.9,152.5,233.2,152.5,233,152.1,233.1,151.7,233.9,151.5,234.8,151.7],[252.3,169.1,251.7,169.1,251.6,168.8,251.8,168.3,251.9,168.2,252.1,167.7,252.4,167.5,252.9,166.8,253.2,166.7,253.4,166.9,253.2,167.1,253.3,167.6,253.1,168.1,252.4,168.8,252.3,169.1],[239.8,168.2,239.8,168.4,239.2,168.6,238.9,169,237.9,168.8,237,169.1,237.1,168.8,237.5,168.2,238.2,168.3,239.3,167.9,239.8,168.2],[233.7,169.5,234.6,169.6,235.2,169.7,235.1,170.1,233.3,170.4,233.1,170.2,233.3,169.6,233.7,169.5],[251.4,150.6,251,150.6,250.8,150.5,250.5,149.6,251.1,149.5,251.6,149.7,251.4,150.6],[156.2,132.6,156.6,132.6,157.2,132.4,158.2,132.6,158.9,132.5,159.3,132.7,160.1,133.5,160.4,134.1,161.1,134.8,161.1,135.4,161.2,135.7,162.2,136.2,162.5,136.6,163.6,137.1,164.6,137.9,165.2,138.2,165.7,138.8,166.3,139.7,166.9,140.3,167.2,140.8,167.8,141.2,168.4,141.6,168.2,141.1,168.2,140.8,168.5,140.7,168.8,140.8,169.5,141.4,169.8,142.2,170,142.3,170.8,142.5,171.5,143,171.9,143.5,172.1,144.3,172.7,144.8,173.8,145,174,145.2,174.4,145.6,174.2,145.9,173.6,146.2,172.9,146.4,173.6,146.3,174.2,146.1,175.1,145.6,175.5,145.7,176,146.2,176.4,146.9,175.4,147.5,175.3,148,175.6,148.3,175.4,148.5,175.6,149.1,176.2,149.4,177.5,149.9,177.9,149.9,178.2,150.8,178.4,152,178.5,152.3,179.3,152.8,179.2,153.2,178.8,153.6,178.7,154,179,154.1,179.4,153.7,179.8,153.5,180.8,153.6,181.3,153.9,182.2,155,182.6,155.6,182.6,155.9,182.2,156.4,182,157,182,157.3,182.3,157.7,182,158.5,182.1,159.6,182.1,160.8,182,162.7,181.8,163.1,181.4,163,181.1,162.7,180.7,162.3,179.9,162.9,178.7,162.2,178.6,162.6,178.8,163.3,178.6,163.3,177.1,161.9,176.5,161,175.3,160.3,174.6,159.7,174,159.3,172.9,158.5,172.5,158,171.8,156.9,170.9,156.3,170.3,155.7,169.5,154.5,169,154.1,168.5,153.5,168.3,152.9,168.3,152.3,167.2,150.6,167,150,166.8,149.3,166,148.3,165.5,147.9,165.1,147.1,164.8,146.7,164.1,146.4,163.6,146,163.3,145.1,163,144.2,162.6,142.9,162.3,142.3,161.9,141.8,160.4,140.8,159.8,140.7,159.6,140.5,159.3,139.1,158.7,138.8,157.5,137.1,157.1,136.8,156.3,136.6,156.1,136.5,155.5,135.8,154.8,135.2,153.5,133.9,152.7,132.4,152.8,132.1,152.7,131.6,153.2,131.5,153.9,131.5,154.4,131.8,155.2,132.4,156.2,132.6],[228.7,170.8,227.9,171.2,226.8,171.2,226.1,171.5,225.6,171.6,225.4,171.4,225,171.4,224.7,171.7,224.3,171.6,223.9,171.7,222.6,171.4,221.9,171.4,221.4,171.3,220.8,171.5,220.5,171.1,220.7,170.3,220.8,170.4,221.7,169.9,222.7,169.8,223.1,170,223.5,170,224.6,170.5,225.2,170.8,225.7,170.5,226.5,170.4,227.3,170.9,227.8,170.8,228.1,170.3,228.9,170,229.1,169.7,228.7,169.7,228.9,169.4,229.3,169.6,229.3,170,228.8,170.5,228.7,170.8],[221.1,173,221.7,173.3,221.9,173.7,222.3,173.7,222.6,173.9,223.4,174.8,223,175.3,222.3,175.5,221.5,175.3,220.9,174.6,220,174.1,219.3,174.1,218.5,173.9,218.2,173.4,218.4,173.1,218.8,173,220,172.9,220.5,173,220.9,172.8,221.1,173],[216.2,170,216.5,170.1,216.9,169.9,217.2,169.9,217.5,170.3,217.9,169.9,218.3,170.1,218.4,170.7,218.7,171,218.3,171.2,218,171.1,217.6,171.2,217.6,171.4,216.9,171.5,216.6,171.4,216.6,171,216.1,171.5,215.2,171.7,214.8,171.7,214.2,171.9,213.4,172,213,172.2,212.2,171.9,212.3,171.4,212.2,171,212.3,170.6,212.7,170.5,213.2,170.2,213.8,170.3,214.4,170.3,215,171.1,215.5,171.2,216.2,170.8,215.8,170.5,215.5,170.4,215,170.1,214.9,169.6,215.3,169.4,215.9,169.5,216.2,170],[234.5,144.3,234,144.7,233.3,145.7,232.9,145.9,231.4,146.2,230.1,146.1,229.6,145.7,227.4,145.7,226.1,145.8,225,145.6,223.9,145.8,223,145.6,222.3,145.6,222,145.8,221.6,146.3,221.3,146.9,221.1,147.5,221.1,148.2,221.3,148.8,221.8,149.5,222.5,149.9,222.9,150.8,223.9,150.9,224.2,150.7,224.6,150.1,225.3,149.4,225.6,149.3,225.9,149.6,226.5,149.6,227.4,149.1,228.4,149.1,229,149.1,228.9,148.8,229.8,148.6,230.4,148.8,230.5,149.1,230.4,149.8,230,149.8,229.5,149.4,228.8,149.7,228,150.7,227.5,151.1,227,151.4,226.2,151.7,225.8,152.1,225.4,152.3,224.9,152.1,224.8,152.4,225.2,152.6,225.4,152.9,225.8,153.1,226.2,153.4,226.8,154.6,227.4,155,227.4,155.4,227.7,155.8,227.4,156,227.3,157,227.8,157.3,228.3,157.8,228.5,158.3,228.8,158.2,229,158.3,229,159,228.6,159.2,227.9,159.2,227.2,159.4,226.7,159.8,226.8,160.2,226.3,160.4,225.4,160.1,225.2,159.6,225.3,158.8,225.5,158.3,225.3,158.1,224.7,157.8,223.6,156.8,223.6,156.4,223.9,155.8,224,155.3,224,154.6,223.8,154.4,223.2,154.3,222.9,154.4,222,154.9,221.8,155.4,222.1,156.2,222.3,157.2,222.1,157.6,222.1,158.3,222.2,160,221.9,160.7,221.8,161.2,222.1,161.9,222.2,162.4,221.9,162.3,220.9,162.4,220.3,162.7,219.8,162.5,219.3,162,219.3,161.7,219.7,160.5,219.7,160.1,220,159.2,220,158.1,219.7,157.4,219.7,156.8,219.5,156.6,219,156.6,218.3,156.8,217.9,156.4,217.8,155.7,217.9,155.1,217.7,154.6,217.9,154.3,218.6,153.9,218.8,152.9,219.2,152.3,219.3,152,219.1,151.6,219.2,150.9,219.3,150.4,219.7,149.5,220.3,148.9,220.6,149.4,220.4,148.3,220.3,147.2,220.7,146.9,220.5,146.3,220.8,145.8,221.2,145.4,221.2,145.1,221.9,144.3,222.1,144.6,222.5,144.7,222.7,144.6,223.1,144.1,223.6,143.4,224,143.3,224.4,143.5,224.9,143.6,225.5,144.1,226.2,144,226.9,144.2,227.8,144.2,229,144.7,229.2,144.5,230.1,144.4,231.7,144.7,231.9,144.7,232.8,144.2,233.2,143.7,233.6,143.6,233.7,143.2,234.3,143,234.8,142.3,235.3,142.5,235.5,142.9,235.2,143.2,234.9,143.7,234.5,144.3],[186.2,163.6,186.5,163.9,187.1,164.2,187.6,164.2,188.3,164.4,188.8,164.3,189.4,164.9,189.6,165.6,189.8,165.8,190.8,165.8,191.5,166,192.1,165.8,193,166.1,194,166.1,194.7,166.2,195.1,165.8,195.5,164.9,196.2,164.8,196.7,165.4,197.2,165.5,197.7,165.4,198.3,165.7,199,165.8,199.2,166.1,200.5,166.1,200.8,167,201.2,167.2,201.2,167.9,201.8,168.2,202.4,168.3,203.8,168.3,204.7,168.1,205.6,168.5,205.7,168.8,205.6,169.9,205.6,170.3,205.8,170.8,206.2,171,206.1,171.3,205.6,171.1,205.3,170.8,205,170.9,203.7,170.5,202.5,169.9,201.8,170,200.9,170.3,199.3,170,197.6,170,197.2,169.9,196.4,169.8,195.2,169.6,193.6,168.8,193.1,168.7,191.5,168.3,190.7,168.3,190,168.2,189.5,168.3,189.2,168.6,188.6,168.5,187.7,168.4,186.7,167.9,186,167.7,184.2,167.5,183.7,167.4,183.6,167,183.9,166.5,183,166.2,182.3,166,180.4,165.9,180.4,165.7,180.7,165.4,181,165.7,181.3,165.4,181.5,164.9,181.9,164.8,182.1,163.9,182.7,163.3,182.9,163.5,184.3,163.7,184.7,163.8,185.2,163.6,185.3,163.3,186.2,163.6],[242.4,144.7,242.8,144.7,243,144.1,243.6,143.8,243.6,143.4,243.7,143.1,244.6,142.7,245,142.7,245.1,143.2,245.1,143.9,244.5,144.3,243.9,144.6,243.8,145,244.9,145.6,245,146,245.6,146.4,244.4,145.9,243.1,145.7,242.8,146.2,242.8,146.9,243.1,147.7,243.4,148.3,243.8,149,244.3,149.5,243.9,149.4,243.8,149.2,243.3,148.9,242.8,148.2,242.3,147.7,242.3,146.6,242.3,146.2,241.9,145.6,241.9,145.1,242,144.7,241.8,144.5,241.5,143.9,241.5,143.5,241.8,143,241.8,142.7,242.1,141.9,242.8,141.1,243.2,140.9,243.2,141.2,242.9,141.6,242.8,141.9,243.2,142.3,243.2,143.3,242.8,143.8,242.2,144.2,242.1,144.4,242.4,144.7],[248,154.9,248.6,155.2,249.7,155.2,250.2,155.6,250.5,156.4,250.8,156.4,251,156.9,250.9,157.6,249.4,156.9,248.7,156.6,248.2,156.2,247.3,156.2,247.2,156.5,245.8,156.2,245.8,155.9,245.2,156.1,244.9,156.5,244.3,156.4,243.6,155.7,243.4,155.8,242.9,156.7,242.9,156.2,242.8,155.9,243.4,155.1,243.7,154.9,244.7,154.8,246,154.8,246.2,155.1,246.6,155,247.1,154.7,248,154.9],[240,155.5,240.4,155.7,241,156.4,241,157,240.2,157.4,239.5,157.6,238.2,156.9,237.8,156.4,237.7,155.7,237.9,155.6,238.2,155.7,239.1,155.5,240,155.5],[234.6,171.8,234.8,172.1,235.1,171.9,235.3,172.3,234.8,172.5,234.8,172.7,235,173.4,234.7,173.8,234,174.5,233.3,175.1,232.6,175.2,231.7,175.7,231.1,175.6,231,175.3,231.3,174.9,231,174.6,231.3,173.6,232.2,172.9,232.3,173.1,232.9,173.1,233.2,172.8,233.3,172.5,233.7,172.4,234.6,171.8],[232.2,172.9,232.6,172.6,233.3,172.5,233.2,172.8,232.9,173.1,232.3,173.1,232.2,172.9],[261.7,162.8,261.7,163.3,261.6,163.4,261.7,164,261.4,164.6,260.9,164.5,260.1,163.8,260.5,163.6,260.6,163.1,260.3,162.9,260.6,162.8,261,162.3,261.1,162,261.4,162,261.7,162.8],[261.1,164.8,261.1,165.2,260.6,165.8,260.2,166.1,259.8,165.7,260,164.8,260,164.1,260.1,164.1,260.5,164.5,261.1,164.8],[272.2,169.9,271.5,170.3,270.3,170.2,269.8,170.3,269.8,169.9,270.2,168.9,270.7,168.1,271.5,167.6,272.2,167.4,272.8,167.4,273.4,168,273.4,168.3,272.9,169.3,272.2,169.9],[278.9,154.2,278.9,156.4,278.9,164.5,278.6,165.3,278.6,165.6,278.9,166.1,278.9,172.3,278.4,171.9,277.6,170.9,276.5,170,276.2,169.6,276.5,168.9,276,169.4,275.3,169.5,274.5,169.7,274.2,169.4,274.1,169.1,274,169.4,273.3,169.9,273.1,169.5,273.3,168.9,273.5,168.7,273.7,168,273.3,167.7,272.8,167,273.6,166.9,272.7,166.5,272.4,166.2,273.1,166,272.7,165.6,272.6,165.3,271.9,164.5,271.5,163.4,271.7,163.1,271.2,163,271.4,162.8,270.9,162.7,270.9,162.1,270,161.5,268.8,160.8,268.2,160.6,267.5,160.5,266.9,160.3,266.3,160,265.8,159.8,265.1,159.5,263.7,159.3,263,159.3,261.7,158.6,261.5,158.3,261.6,157.9,261.2,158,260.7,157.8,260.4,157.9,260.1,157.5,259.6,157.5,259.4,157.3,258.9,156.9,258.8,156.6,258.8,156,259.2,155.4,258.8,155.5,258.7,156.3,258.3,156.4,258.4,156.7,258.1,157.3,258,157.8,257.6,158.2,256.8,158.3,256.5,158.1,256.2,157.2,256.5,156.8,256.2,156.1,255.1,155.2,254.3,155,254.1,154.7,254.8,154.4,255.7,154.5,256.1,154.7,256.6,154.3,257,153.9,257.4,153.7,258.6,154,258.8,154.2,259,153.8,259.4,153.6,259.4,153.4,259.1,153.3,259.5,152.8,258.9,153,258.3,153.1,257.5,153.1,256.8,153.3,255.5,153.1,255,153.2,254.2,152.5,254,151.7,254,151.3,253.4,151.2,252.2,150.8,251.7,151,251.4,150.9,251.5,150.5,251.9,150.2,252.1,149.8,252.1,149.4,252.7,149.2,253.6,148.9,254.5,148.3,255.2,148,255.9,148,256.5,148.2,257.1,148.4,257.6,148.8,258.2,149,259.6,149.1,260,149.3,259.9,149.8,260.4,150.8,260.3,151.2,260,151.7,260.1,153.1,260.2,153.4,260.9,154.8,261,154.1,261.4,154,261.6,155.1,262,155,262,155.6,262.2,156,262.5,156.2,263.4,156.3,263.8,156.2,264.2,155.8,264.8,155.3,265.2,154.5,265.8,154.1,266.3,153.3,267.5,153.1,268.1,152.8,268.4,152.6,268.3,152.1,269,151.6,270.2,151.1,270.5,151.1,271,151.5,272.5,151.9,272.9,152.3,273.6,152.5,275.6,153.5,276.6,153.5,276.9,153.7,277.9,153.7,278.3,154.2,278.9,154.2],[273.2,170.2,272.3,170.2,272.3,170,272.6,169.7,272.9,169.6,273.2,170.2],[170.6,141.3,170.8,141.6,170.7,142.1,170.3,142.3,170,142.1,169.8,141.8,169.9,141.3,170.4,141.1,170.6,141.3],[172.6,144.3,172.5,144.4,172.2,144,172.1,143.3,172.4,143.3,172.6,143.6,172.6,144.3],[172.8,143,172.8,143.3,172.2,143,171.6,142.9,171.5,142.5,172.7,142.8,172.8,143],[174.3,144.9,174.1,145,172.9,144.7,172.7,144.5,172.9,143.9,173.6,144.4,174.2,144.6,174.3,144.9],[174.6,144.6,174.4,144.7,173.9,144.3,173.4,144.1,173.6,143.8,174.2,144.1,174.6,144.6],[178.6,143.6,178.7,144,178.7,144.4,178.5,144.7,178.3,144.6,178.1,144.1,177.6,144.2,177.6,144,177.9,143.7,178.6,143.6],[179.1,147.5,179.3,147.4,179.6,147.7,179.5,147.9,178.9,147.6,178.5,147.7,178.2,147.5,178.4,147,179.1,147.5],[178.2,147.9,178.6,148.3,178.3,148.7,177.9,148.8,177.7,148.3,178.2,147.9],[176.2,148,175.9,148.1,175.4,148,175.7,147.6,176.3,147.9,176.2,148],[192.7,150.3,192.1,150.5,191.9,150.4,192,149.7,192.4,149.7,192.8,149.9,192.7,150.3],[204.1,166.6,203.6,166.7,203.1,167,201.9,166.9,201.1,166.7,201,166.6,201.4,166.1,201.9,166,204.4,166,204.7,166.3,204.2,166.5,204.1,166.6],[241.9,147.9,242.2,148.3,242,148.7,242.2,148.9,242.6,148.9,242.8,149.2,242.5,149.4,242.1,149.1,241.6,149.2,241.7,148.8,241.2,148.4,241.3,147.9,241.6,148.1,241.9,147.9],[256.7,163.3,256.5,163.5,256.7,162.7,256.9,162.5,257.2,161.7,257.4,161.8,257.2,162.4,256.8,162.8,256.7,163.3],[256.4,163.2,256.2,163.4,256,163.3,256,162.9,255.9,162.5,256.1,162.5,256.4,163.2],[243.9,157.1,243.5,157.1,243.1,157.4,242.9,157.2,243.2,156.9,244,156.7,243.9,157.1],[239.9,135.9,239.6,135.8,239.8,135.2,239.6,135,239.7,134.4,240,134.6,240.1,135.2,239.9,135.9],[251,170,250.8,170.1,251.5,169.4,251.9,169.5,251.1,169.8,251,170],[242.6,169.4,243.5,169.6,243.2,169.8,242.6,169.7,242.6,169.4],[249.6,151.7,249.8,152,249.8,152.4,249.3,152.6,248.3,152.5,247.9,152.2,248.6,151.9,249.6,151.7],[172.4,162.1,172.2,162.1,171.7,161.7,172,161.6,172.5,161.8,172.4,162.1],[167.1,155.8,167.2,156.2,166.9,155.9,166.8,155.6,166.5,155.2,166.4,154.8,166.6,154.7,167.2,155.3,167.1,155.8],[166.5,154.6,166.3,154.8,165.9,154.8,165.8,154.2,165.9,153.9,166.5,154.4,166.5,154.6],[165.5,153.5,164.8,153.2,164.6,153,164.7,152.6,165,152.7,165.5,153.5],[161.7,148.5,161.2,148.5,161.6,147.6,161.3,147,161.5,147,161.9,147.7,161.7,148.5],[156.2,140.5,155.7,140.3,154.9,139.8,154.4,139.7,154.1,139.2,154.3,139,156,140.1,156.2,140.5],[226.7,162,226.5,162.1,226,161.5,226.2,161.1,226.5,161,226.7,161.4,226.7,162],[229.9,150.2,230,150.8,230.3,150.5,230.5,150.4,230.8,150.7,230.7,151,230.3,151.2,230.1,151,230,151.4,229.7,151.3,229.8,151.1,229.8,150.6,229,151.4,228.8,150.9,228.9,150.5,229.1,150.3,229.9,150.2],[222.5,164.4,222.4,164.9,222.3,164.1,222.4,163,222.6,163.5,222.5,164.4],[208.3,166.3,207.9,166.2,207.9,166,208.4,165.9,208.8,166.2,208.3,166.3],[210.9,157.7,210.3,158.2,210.2,157.5,210.1,157.2,210.4,156.2,210.8,156,210.8,156.4,210.9,157.4,210.9,157.7],[232.9,170,232.6,170.5,232.3,170.7,232,170.1,232.4,170.1,232.8,169.7,232.9,170],[231.9,169.9,231.5,170,231.3,170.3,231.1,170.3,230.9,170.7,230.5,170.8,230,170.6,230.6,170,231.5,169.7,231.9,169.9],[230.2,170.1,230.1,170.2,229.4,170.2,229.4,170.1,229.9,169.8,230.3,169.9,230.2,170.1],[230,158.4,229.7,158.7,229.3,158.4,229.2,158.1,229.4,158,229.9,158,230,158.4],[219.6,171.2,219.4,171.2,219.3,170.8,219.5,170.3,219.8,170.5,219.8,170.8,219.5,171,219.6,171.2],[258.5,158.7,258.6,158.9,257.8,158.5,257.8,158.3,258.5,158.7],[251.1,149.1,250.9,149.4,249.7,149.5,249.9,149.3,251.1,149.1],[226.2,55.4,226,55.5,225.3,55.2,224.7,54.9,224.4,54.4,225.1,54.6,225.4,55,226,55.2,226.2,55.4],[227.4,60.3,226.6,60.2,226.5,59.8,226.9,59.8,227.5,60.1,227.4,60.3],[195.9,90.7,196.2,91,196.3,91.7,195.8,92,195.1,93.1,194.7,94.4,194.2,94.6,193.6,95.1,193.7,95.2,193,95.4,192.7,95.8,192.2,95.9,191.7,95.7,190.8,95.5,189.9,95,189.7,94,189.8,92.8,189.9,92.6,191.5,91.4,191.2,91.4,191.6,91,192.1,91,192.5,90.7,193.2,90.8,193.7,90.7,194,90.5,194.6,90.5,195.1,90.8,195.1,90.5,195.4,90.3,195.9,90.7],[207.3,133.5,207.7,133.5,208,134.2,208.2,134.9,208,135,207.6,134.9,207.3,134,207.3,133.5],[207.3,133.5,207.3,134,207.6,134.9,208,135,208.2,134.9,208,134.2,207.7,133.5,208.3,133.4,208.8,132.9,208.9,132.7,208.6,132.5,208.4,132,208.9,131.5,209,131.7,209.5,131.7,210.2,130.8,210.4,130.1,211.4,129,212.1,127.7,212.3,127.8,212.3,128.3,212.2,128.7,212.5,128.6,213.1,127.7,213.5,127.9,213.6,128.5,214.6,129.1,214.7,129.7,214.5,129.9,214.6,130.2,214.5,130.6,214.2,130.7,215,130.6,215.6,130.3,215.9,130.8,215.4,131,215.5,131.2,216.2,130.9,216.8,131.1,217.2,131.6,218.2,132,218.9,132,219,132.6,218.7,132.9,217.4,133.3,216.6,133.1,216.3,133.2,216.1,133.7,216.4,134.1,217.2,134.7,217.1,134.9,215.6,135.3,214.8,135,214.6,135.1,214.4,135.5,214,135.4,213.6,135.1,213.1,135,211.4,134.9,211.2,135.1,210.9,135,210.4,135,210.1,135.2,209.7,135,209.1,135.4,208.8,136.1,208.8,137,208.8,137.5,208.7,137.8,208.5,138.6,208,138.7,207.5,139.2,207.5,139.7,207.8,139.9,207.7,140.1,206.7,140.8,206.6,141,206.8,141.5,206.5,141.9,206.3,142.3,206,143,205.6,142.9,204.2,143,203.5,143.6,203.2,143.4,202.7,143.3,201.8,143,201.6,142.7,200.3,142.7,199.5,143,199.2,143.8,198.8,143.9,198.4,144.2,197.6,144.3,197,144.1,196.1,144.2,195.2,144.6,194.9,144.6,194.4,144.3,193.8,143.7,193,143,192.5,142.5,192.5,142.1,192.2,141.8,192.5,141.4,192.7,141.9,193.4,142.3,194.2,142.3,194.5,142.3,195.3,142.7,196.1,142.8,196.5,143.1,196.9,143.1,196.4,142.9,196.4,142.5,196.7,142.2,196.7,141.8,197,141.1,196.8,140.9,196.9,140.3,197.2,140.5,197.5,140.4,197.5,139.7,197.7,139.4,198.3,139.1,199.3,139,201,138.5,201.9,138.2,203,136.7,203.7,136,204.3,135.3,204.5,134.8,204.5,134.5,204.7,134.3,205.1,134.6,205.4,135.2,205.7,135.3,206.2,135.9,206.5,135.7,206.8,134.9,206.7,134.7,206.6,134,207.3,133.5],[214.4,135.5,214.1,135.7,214.3,136.2,214.8,136.5,214.9,136.8,214.5,137,214.2,136.7,214,137,213.3,137,213.2,137.1,213.8,137.7,213.8,138.2,214.5,138.5,214.7,139,214.6,139.2,215,139.4,215.2,140,215.7,140.6,215.7,140.9,215.2,141.3,215,141.4,215.8,142.3,216.8,143.1,217.3,143.4,218.3,144.3,218,144.6,217,144.8,216.1,144.6,215.3,144,215.5,144.3,215.3,144.7,214.8,145,214.2,146.3,214.1,147.9,214.3,148.5,214.4,149,214.2,149.2,213.5,149.6,212.8,150.3,212.2,150.3,212.1,149.9,212.2,150.5,212,150.8,211.6,151.1,211.3,151.5,210.8,151.9,211.2,151.9,211.2,152.7,210.9,152.9,211.5,153.1,211.6,153.3,211.5,153.9,211,154,211,154.8,210.8,155.2,210.5,155.1,210.7,155.6,210.5,155.8,210.2,156.2,209.9,156.9,206.4,158.5,206.2,158.3,206.2,157.2,206,156.3,205.7,156.6,205.4,156.4,205.5,155.9,205.2,156.3,204.7,156,204.4,156.4,204,156.5,203.5,156.4,203.5,156,203.3,155.8,202.7,156,201.9,155.1,201.7,155.8,200.7,156.4,199.8,156.2,199.3,156.3,198.9,156.7,198.5,156.7,198.5,155.4,198.2,155,198,155.2,197.3,155.1,196.4,155.4,196,155.5,195.8,155.3,196,155,195.4,155.3,195.1,155,194.3,155.2,194.1,155.1,194.1,154.4,193.7,152.4,193.4,152.1,193.5,151.5,193.5,150.9,193.3,150.3,192.9,149.8,192,149.4,191.7,149.4,191.5,149,191.8,148.8,191.4,148.6,191.1,148.2,191.1,147.7,191.3,147,191.4,146.9,190.9,146.3,190.6,146,190.5,144.8,190.6,143.9,191.1,143.5,190.8,143.6,190.9,142.9,191.5,142.3,191.8,141.7,192.5,141.4,192.2,141.8,192.5,142.1,192.5,142.5,193,143,193.8,143.7,194.4,144.3,194.9,144.6,195.2,144.6,196.1,144.2,197,144.1,197.6,144.3,198.4,144.2,198.8,143.9,199.2,143.8,199.5,143,200.3,142.7,201.6,142.7,201.8,143,202.7,143.3,203.2,143.4,203.5,143.6,204.2,143,205.6,142.9,206,143,206.3,142.3,206.5,141.9,206.8,141.5,206.6,141,206.7,140.8,207.7,140.1,207.8,139.9,207.5,139.7,207.5,139.2,208,138.7,208.5,138.6,208.7,137.8,208.8,137.5,208.8,137,208.8,136.1,209.1,135.4,209.7,135,210.1,135.2,210.4,135,210.9,135,211.2,135.1,211.4,134.9,213.1,135,213.6,135.1,214,135.4,214.4,135.5],[233.1,26.4,232.4,27,231.4,27.1,231.1,26.9,230.9,27.2,230.3,27.3,230,27.6,229.4,27.6,228.9,27.9,227.5,28.7,226.9,29.5,226.2,30,225.7,30,225.6,30.5,224.7,30.7,224.3,31,224.1,30.3,225.7,29.6,225.6,29.3,226.1,28.7,224.6,28.7,224.6,28.1,225.2,27.8,225.1,27.3,225.2,27,226,26.6,227.1,25.2,227.3,24.5,227,24,226.2,23.4,226.1,22.9,225.8,23.4,224.3,23.2,223.6,24,223.2,24.3,222.4,25.6,222.1,25.7,220.6,26.5,219.9,26.8,219.4,27.4,219,28,218.9,28.6,218.4,29.2,218.1,29.4,217.3,29.4,216.4,29.8,216,29.3,215.7,29.2,215,29.6,214.5,30.6,214.3,31.4,214.6,32.1,214.9,32.5,215.6,32.9,217,33.2,217.8,33.1,218.1,33.4,218.4,33.9,218.5,34.6,218.3,34.8,218.2,35.9,218.6,36.3,219.5,36.6,220.4,36.5,220.7,36.2,220.7,35.8,221.5,35.3,221.9,34.9,221.8,34.7,223.1,34.1,224,34.5,224.4,35,224.9,35,225.6,35.4,226.5,35.5,226.7,35.2,227.5,35.6,228.2,35.6,228.2,36.4,227.8,36.8,228,37.2,227.5,37.6,227.2,37.6,227,37.2,226.4,37.2,225,37.9,223.8,38.4,223.3,38.4,223.5,38.9,223.2,38.9,222.9,39.3,222.9,39.9,222.1,40.3,222,39.7,221.6,39.8,221.3,40.1,221.9,40.5,221.2,40.9,220.7,41.7,220.3,41.9,219.8,42.6,219.5,42.8,219.3,43.5,218.9,43.8,218.8,44.4,218.9,44.7,219.3,44.7,219.9,45.3,221,45.7,221.8,46.3,221.9,46.6,222.5,48.4,222.8,48.9,223.5,50.5,223.5,51,223.4,51.6,223.8,51.9,224.6,52.3,224.9,52.6,224.9,53.1,225.2,53.4,225.7,53.6,226.1,54.1,226.2,54.7,225.7,54.7,224.8,54.2,224.2,54.3,223.7,54.2,223.2,53.7,222.5,53.4,221.6,53.9,221.2,54,221.6,54.1,222.4,53.7,223,53.8,223.2,54.4,224,54.7,224.8,55.4,225.6,56,226,56.5,226.2,57.3,225.9,57.4,225.3,57.5,224.7,58,223.8,58.4,223.5,59,223.3,59.1,222.3,59,221.7,59.3,222,59.4,222.4,59.2,222.8,59.8,223.6,59.7,224.3,59.2,224.8,59.3,225,59.5,225.7,60.3,226.8,60.6,226.3,60.9,225.7,61.5,225.2,61.8,225.7,61.8,226.1,61.5,226.4,61.5,226.5,61.8,226.3,63,226.2,63,225.8,62.6,225.3,62.6,225.1,63,225.7,63.3,225.6,64.1,225.1,64.5,225.5,65.4,224.6,65.8,224.4,65.4,224.1,65.6,223.7,66.4,223.1,66.5,223.4,66.9,223,67.3,222.7,67.8,222.8,68.1,222.5,68.6,222.1,69.1,221.8,69.3,221.4,70,221.3,70.6,221,70.9,220.7,70.8,220.5,70.1,220.3,70.5,219.9,70.3,220.1,70.8,220.5,71,220.7,71.7,220.2,72,219.6,72.5,218.7,72.3,219,72.8,219.5,72.8,220,72.7,220.1,73,219.8,73.6,219.8,74,220,74.4,219.9,74.6,219.5,74.4,219,74.3,218.7,74.5,219.1,75.1,218.4,75.1,218.1,75.4,218.2,75.7,218,76,217.3,76.3,217.5,76.5,217.4,76.9,217.1,77,216.4,77.1,215.8,76.9,215.6,77.3,215.1,77.4,215.2,77.6,215.6,77.6,215.7,78.1,215.1,78.8,214.8,78.7,214.5,79.3,214.1,79.3,214.1,79.6,213.8,80,213.7,79.7,213,80.1,212.5,79.9,212.4,80.4,211.8,80.7,212,81,211.5,81.3,211.3,82,210.7,81.9,210.5,82.1,209.6,82.4,209,82.2,208.6,82.6,208.3,82.6,207.8,82.3,206.9,82.9,206.6,82.9,206.3,82.5,206,82.9,206,83.2,205.4,83,205.3,83.2,204.9,83.1,204.6,83.3,204,83,203.8,82.6,203.5,82.2,203.4,81.7,203.5,81.4,203,81.6,203,82,202.7,82.1,203.3,83,203.2,84.1,203.1,84.2,202.5,84.5,202.2,84.6,202,84.2,201.8,84.4,201.7,85,201.5,85.1,201.2,84.9,200.6,85.4,200.2,85.1,199.8,85.5,198.8,85.2,198.6,85.6,198.4,85.6,197.9,86.1,197.3,86.2,197.1,86.3,196.3,86.2,196.2,86.5,195.6,86.6,195,87.1,194.7,87.1,194.6,86.7,194.5,87.2,194,87.6,194,88.2,194.5,88.2,194.4,88.7,194.9,89.2,194.7,89.6,194.4,89.8,193.8,89.9,193.3,89.8,193.2,89.5,193.4,89.5,192.9,88.9,193,88.6,192.6,88,192.6,87.4,192.9,86.7,193.3,86.6,193.3,86.3,192.8,86.1,192.6,86.2,192.4,85.8,192.2,85.7,192.2,86.2,191.7,86.4,191,86.4,191.1,86.1,190.8,85.9,190.1,85.9,189.7,85.5,189.6,85.1,189.3,85.1,189.4,85.8,189.2,86,188.9,85.7,188.7,86.1,187.9,86.2,187.4,85.8,186.5,86,186.2,85.9,186,85.6,185.7,85.6,185.2,85.1,184.5,84.8,184.3,84.8,184.3,84.1,183.9,83.6,184.1,83.1,184.4,82.9,184.6,82.5,183.9,82.1,183.1,82.2,183,81.9,182.5,81.9,182,82,181.6,81.7,181.2,81.6,181.1,81.3,180.5,80.8,180.2,81,179.3,81.4,179.1,82.1,178.8,82.3,178.4,82.4,178,82.7,177.5,82.4,177.1,82.5,176.9,83.1,176.7,83.2,175.9,82.5,175.5,83,175,82.5,174.2,83.4,173.7,83,172.8,82.6,172.6,82.6,172.1,83.4,171.8,83.7,171.5,83.5,171,83.6,170.8,83.3,170.5,83.4,170.4,83.8,170.1,84,170.3,84.8,170.7,85.3,170.7,86.8,170.9,87.1,170.7,87.3,170.2,87.1,169.4,87.2,169.3,87.1,169,86.1,169,85.6,168.9,85.5,168.2,85.8,167.8,86.3,167.4,86.4,166.9,86.3,166.5,86.4,166.2,86.1,166.2,85.8,165.8,85.7,165.7,85.3,165.7,84.7,164.8,84.5,163.7,84.4,163.6,84.2,164.1,83.3,164.1,82.7,164.2,82.3,164.5,81.9,164.4,81.7,164.1,81.5,163.3,81.4,162.8,81.2,162.8,80.7,162.6,80.2,162.7,79.9,162.3,79.3,162.3,78.9,162.7,78.5,162,78.6,161.8,78.4,161,78.5,160.4,78.6,159.4,79.1,159.2,78.8,159.5,78.4,159.5,77.6,159.1,77.3,159.2,76.4,159.7,76.2,159.6,75.7,159.9,75,160.2,75,160.7,74.5,160.9,73.9,161.3,74,161.7,73.4,162.1,73.2,162.2,73,161.9,72.5,162.2,72.3,162.4,71.4,162.4,70.3,162.3,69,162.2,67.9,161.8,67.6,161.2,67.9,160.8,66.6,160.7,66.1,160,65.4,159.8,65.4,159.5,64.9,159.1,64.9,158.5,65.8,157.8,65.4,157.6,65.5,157,65.4,156.5,65.1,155.9,65.4,155.7,65.2,156,64.6,156.5,64.1,156.1,63.2,155.3,63.7,155.2,63.1,155.8,62.7,155.5,62.6,155,62,154.1,62.4,153.5,62.7,153.3,63.2,152.9,63.2,152.1,62.9,151.5,62.8,151.1,62.4,150.2,62.9,149.1,64,148.4,64.4,147.6,64.5,147.2,64.7,146.9,65.3,146.3,65.8,145.8,66.1,145.6,66.3,145.7,66.7,145,67.1,144.5,67,143.8,67.4,142.8,67.3,142.8,66.7,141.7,66.3,141.3,66.6,140.3,66.3,139.3,66.3,139.3,65.8,138.3,65.5,137.1,66.2,136,67.4,135.9,67.8,135.4,68.2,135.3,68.6,134.9,68.3,134.9,68,135.2,66.9,135,66.5,134.5,66.2,134.2,66.4,133.1,66.7,133.1,66.9,132.4,66.9,131.9,67.1,130.4,67,130.1,66.7,129.4,66.4,129.2,66.2,128.8,66.2,128.7,66.6,128.4,66.7,127.5,66.3,127.5,66.7,127.2,66.7,126.9,66.1,126.4,65.7,125.7,65.7,124.9,65.5,124.8,65.4,125,64.7,124.7,64.6,124.1,64.8,123.8,64.6,122.4,63.7,122.1,62.7,121.6,62.5,120.6,62.8,120,62,119.5,61.4,119.1,61.4,118.6,61.2,117.6,60.4,116.7,59.8,116.4,59.2,115.3,59,114.7,59.1,114.2,59.9,113.8,60.1,113.5,59.7,113.5,59.5,112.6,58.9,111.3,58.4,111.3,57.8,111,57.7,110.2,57.1,109.6,57.2,108.9,56.7,108.3,55.7,108,55.7,107.9,56,107.3,56,107.2,55.5,107.5,55,107.2,54.6,107.3,53.9,106.6,53.1,106.3,52.1,106.4,52,107.2,51.8,107.4,52.3,107.8,52.6,108.2,52.5,108.6,52.1,108.6,51.5,108.6,50.7,108.3,50.4,108.3,49.8,107.9,49.4,107.5,48.9,107.4,47.8,107.2,47.2,107.3,46.9,107.9,46.4,107.8,46,107.1,45.5,106.1,45.2,106,45,105.3,43,105.4,42.3,104.7,42.2,103.7,42.2,102.7,42,101.8,41.6,101.3,41.2,101.3,40.8,100.4,41.1,100.1,41,99.9,40.5,99.5,40.2,99.6,39.9,99.7,39.2,99.3,38.2,98.8,37.9,98.1,37.9,97.9,37.3,97.1,37.1,96.7,37.2,96.1,36.9,95.7,37,95.2,36.5,96.2,36,96.7,36.2,97.3,35.7,97.2,35.5,96.7,35,96.8,34.4,96.3,32.6,96.5,32.1,96.3,31.8,95,31.2,94.6,31.2,94.3,31.7,93.7,31.4,93.4,30.6,93.6,30,93.1,29.2,93.2,28.4,93.7,28.3,94,27.9,93.8,27.3,94.2,26.3,95.3,26,96.1,25.3,96.5,25.2,96.4,24.9,96.6,24.7,97,24.8,97.6,24.7,98.4,24.2,98.6,24.3,98.8,25.4,99.4,25.4,100.4,24.9,100.6,25.2,101.1,24.8,101.3,24.4,101.5,23.8,102,22.9,102.4,22.7,103,22.8,104.1,22.9,104.7,22.6,105.6,22.6,106.2,21.8,106.2,21.5,107.3,20.8,108.8,20,110.1,19.5,110.3,19.2,111.4,19,111.3,18.4,111.5,18.3,111.2,16.7,111.4,16.2,112.2,15.9,111.8,15.5,111.8,15.2,112.5,14.9,112.8,15,112.9,14.8,112.6,14.2,112.7,13.8,112.1,12,111.7,11.2,111.7,9.9,111.9,9,112,8.7,111.5,8.5,110.8,8.5,110.4,8.2,110.9,7.7,112.5,7.2,113.1,7.2,115.2,6.5,115.4,6.4,115.7,6.9,116.2,7.1,117,6.9,117.6,7.3,117.9,6.9,118,6.3,117.9,6,117.2,5.7,117.1,5.4,117.7,3.8,117.8,3.2,118.2,2.3,119,-.3,119.1,-.9,119.6,-1,121,-.3,121.8,-.1,122.7,-.2,123.6,-.1,124,.5,124.6,.2,125.2,-.3,125.9,-.5,126.4,-1.2,126.4,-1.6,126.2,-2,139.6,-2,139.7,-1.4,140.3,-.2,140.7,0,141.1,.8,141.2,1.7,140.8,2.7,141.1,3.7,140.5,4.4,140.3,4.9,140.2,5.7,140.8,7,141.2,6.9,142,7.3,142.7,7.4,143.9,7.5,145,7.7,146,7.6,147.4,7.8,148.4,8.1,149.3,9,149.9,9.1,150.4,9.6,151.3,10.3,152.3,10.6,153.1,10.5,153.1,11.6,153.6,11.8,154.4,14,154.6,14.6,155.7,15.7,155.9,16.5,158.2,16.2,159.6,16.4,164.4,17,165.9,16.6,168.9,17.1,170,17.1,170.6,17.4,171.3,18.4,171.9,18.6,174.4,19.1,176.1,20.1,178.3,19.6,178.3,20.4,179.3,20.5,179.6,20.6,180.2,20.1,182.1,19.2,184.6,18.1,188.4,17.5,189.9,17.6,191.9,17.5,192.7,17.1,194.6,16.3,196.3,14.1,197.8,13.5,198.4,12.9,198.8,12.7,198.8,12.3,198.6,11.9,197.7,10.9,197.3,10.2,197.6,9.6,198,8.4,198.3,7.9,198.7,7.5,200.1,7.5,200.6,8.1,201.9,8.5,203.4,8.7,204.2,8.2,204.6,8,205.7,7,205.9,6.3,206.6,6.1,207,6.3,207.7,6.2,209.2,6,209.8,5.3,210.3,5,210.7,4.6,210.6,4.3,211,3.4,211.6,2.7,212.4,2.3,212.7,2.4,213.7,2.4,213.9,1.5,214.3,1.5,214.6,1.7,215,1.7,215.3,1.3,216.4,.9,217.5,1,217.9,.8,218.8,1.3,220.3,1.4,220.7,1.1,220.8,.4,220.5,-.1,220.3,-.8,219.8,-1.2,219.1,-2,260.9,-2,260.5,-1.9,260.1,-1.4,260.2,-.7,260,-.5,259.8,.4,259.7,1,259.3,1.8,259.4,2.3,259.3,2.8,258.8,3.3,258.7,4,258.3,4.3,258.1,5.4,257.4,5.8,257.2,6.5,257.2,7.2,256.7,7.6,254.1,6.8,253.7,6.5,253.2,6.9,253,7.4,252.6,7.8,251.6,8.1,251.3,8.5,251.6,9.1,252.1,11.3,252,11.6,251.9,12.7,251.9,13.5,252.1,14,251.9,14.9,251.6,15.3,251.6,15.8,250.2,16.1,249.8,16.4,250.3,17,250.1,17.2,249.6,16.8,249.3,16.4,249.3,15.8,248.9,15.5,248.4,15.4,248,16.3,247.9,17.4,247.3,17.7,246.7,17.6,246.4,18.3,245.7,19,244.3,19.1,244,19.1,243.2,19.2,243.2,19.5,243.9,20.8,243.5,21.4,242.9,21.1,242.3,21.2,240.9,20.9,240.4,20.1,240.1,20,239.3,20.5,239,21.5,238.7,21.7,238.3,22.3,238,22.5,237.6,23.2,236.9,23.3,236,24.1,235.7,24.1,234.5,24.8,233.2,26.1,233.1,26.4],[205.3,83.2,205.4,83.6,205.3,83.9,204.2,83.5,204.6,83.3,204.9,83.1,205.3,83.2],[187.9,86.2,187.4,86.3,187.2,86.5,186.3,86.9,186.2,87.6,185.7,87.9,185.4,87.8,184.9,87.9,184.3,87.7,184.5,88.5,184,89.1,184,89.5,183.9,89.8,182.9,90.7,182.4,90.9,181.9,91.9,181.9,92.8,181.4,93.7,182.1,95.1,182.6,95.6,183.1,95.9,183.8,96.7,183.8,97.3,184.5,98.4,185.5,99.3,185.7,99.7,186.7,100.4,187.2,100.9,187.5,101.4,188,101.3,189.2,103,189.8,103.8,190.2,104.1,190.6,105.2,191,106,191,106.4,191.3,107.2,191.6,108.4,191.4,108.4,191.4,109.2,191.5,109.6,191.5,110,191.9,111,192,112,191.7,111.5,191.3,111.8,191.6,112.6,191.3,112.5,191.3,113.6,191.2,114.1,191.3,114.4,191.1,114.8,190.8,114.8,190.7,115.5,190.2,115.6,189.9,115.9,189.5,116,188.7,116.7,188.2,116.8,188,117.3,187.5,117.3,186.5,117.9,185.9,118.2,185.5,117.9,185.2,117.4,185.1,118,184.9,118.2,184.5,117.8,184.1,118,184.5,118,184.5,118.5,183.7,118.4,184.5,118.7,184.6,119,184.3,119.3,184.1,119.7,183.7,119.5,182.8,118.7,183,118.9,183.9,119.8,184,120.3,183.8,120.5,183.5,120.5,183,120.2,182.2,119.4,182,119.3,182.8,120.2,183,120.7,182.9,121,181.1,121.8,180.6,122.6,180,123.1,179.4,123.2,179.1,123.2,179.4,122.8,179.2,122.6,179.2,121.6,179.3,120.4,179.4,119.8,180,119.6,179.8,119.1,179.4,119,179.2,118.7,178.8,118.8,178.1,118.1,178.5,117.8,179.3,117.8,179.9,117.2,179.8,116.8,180.1,116.8,180.6,116.9,180.8,116.6,181.8,116.5,182.1,116.9,182.3,116.8,182.9,117.1,182.9,116.4,182.1,115.6,182,114.7,182.5,114.3,183.4,114.6,183.6,114.5,183.6,113.8,184.4,113.7,184.6,113.5,185,113.4,185.7,112.9,186.1,112.8,186.3,112.9,186.6,112.6,186.7,112.1,186.5,110.8,186.9,109.6,186.1,107.6,186.2,107,186.4,106.7,186.6,106,186.5,105.2,187,104.4,186.8,104,186.2,103.6,185.7,103,185.7,102.8,186.2,102.5,186.3,102.2,185.8,101.9,185.4,101.5,185,101.3,184.8,100.8,184.5,101,184.3,100.9,184,100.4,183.8,99.5,183.6,99.4,183.2,98.8,182.5,98.2,181.6,97.3,181.3,96.6,181,96.1,180.6,96,180.1,95.5,179.9,95.2,180.1,94.6,179.7,94.4,178.9,94.2,177.2,93,176.7,92.8,176.7,92.6,177.1,92.2,177,91.6,177.7,91.6,178.4,91.8,179,91.4,179.3,90.8,179.5,90.6,179.4,90.2,178.9,90.1,178.6,89.6,178,89.4,178.4,89.1,178.5,88.8,177.5,88,177.1,87.9,176.4,88.3,175.9,88.6,175.5,88.4,174.5,88.1,173.8,87,174,86.1,174,85.7,173.7,85.4,173.3,85.8,173,85.1,171.9,83.9,171.8,83.7,172.1,83.4,172.6,82.6,172.8,82.6,173.7,83,174.2,83.4,175,82.5,175.5,83,175.9,82.5,176.7,83.2,176.9,83.1,177.1,82.5,177.5,82.4,178,82.7,178.4,82.4,178.8,82.3,179.1,82.1,179.3,81.4,180.2,81,180.5,80.8,181.1,81.3,181.2,81.6,181.6,81.7,182,82,182.5,81.9,183,81.9,183.1,82.2,183.9,82.1,184.6,82.5,184.4,82.9,184.1,83.1,183.9,83.6,184.3,84.1,184.3,84.8,184.5,84.8,185.2,85.1,185.7,85.6,186,85.6,186.2,85.9,186.5,86,187.4,85.8,187.9,86.2],[174,114.5,173.6,114,173.5,113.6,173.1,113.1,172.9,113.4,172.4,112.9,172.1,112.6,172.1,112.7,171.5,112.2,170.7,111.7,169.9,111.9,168.9,111.8,168.5,111.9,168.3,111.6,168.5,110.3,168.6,109.6,167.7,109.4,166.6,109.5,166,109.8,165.9,110.2,166.2,110.7,165.8,111.7,165.9,112.7,165.9,113.2,165.5,113.8,165.4,114.4,164.9,115.2,164.6,116.2,164.5,116.8,163.9,117.7,163.8,118.2,163.6,118.4,163.7,118.8,163.6,120,163.9,120.9,163.9,121.3,164.2,121.5,165.1,121.2,165.5,121.3,165.7,121.8,165.8,123,166.3,123.7,166.4,123.4,166.7,124.1,167.2,126.4,167.4,127,167.1,126.9,167,126.1,166.7,126.1,166.8,125.7,166.6,125.5,166.3,125.6,166.5,126.3,167.1,127.1,167.5,127.2,168.1,127.7,168.7,128,169.5,127.9,170,128,170.4,128.3,170.9,129.1,171.7,129.8,171.6,130.2,171.2,130.5,171.1,130.9,170.5,131,170.2,130.7,169.4,131,169,131.4,168.6,131.1,168.9,130.5,168.8,129.7,168.3,129.7,168.1,129.2,167.6,129.2,166.9,128.9,166.6,128.5,166.4,128.6,166.2,129.2,165.6,128.3,165.1,128,165.1,127.4,164.7,127,164.8,126.7,164.1,126.6,164,126.1,163.7,125.6,163.4,125.6,163.3,125.2,162.6,124.7,162.3,124.2,162,123.9,161.8,124,161.6,124.4,161.2,124.2,161,123.4,161.1,122.7,161.3,122.2,161.4,121.3,161.7,120.5,161.9,119.7,162.3,118.7,162.5,118.1,162.5,117.4,163.7,116.2,164.5,114.8,164.8,114.3,164.6,113.4,164.4,113.1,164.2,112.3,164.3,112.1,163.8,111.6,163.4,110.5,163.6,110.2,163.6,109.4,163.5,108.8,163,107.9,162,107,161.1,105.7,160.9,104.7,160.9,104.6,161.9,104,161.9,103,162,102.1,162.7,101.8,162.8,101.3,162.7,101.1,162.3,101.4,161.7,100.2,161.6,99.5,161.1,99,159.8,97.4,159.6,97,159.7,96.7,159.4,95.7,158.9,95.5,158.7,95,159,95.1,159.6,94.9,159.7,94.7,159.6,93.8,159.9,93.2,159.9,92.3,160.4,91.7,160.4,91.4,160.7,91.4,161.1,91.6,161.8,91.6,162.5,91.4,162.9,91.4,163.1,91.1,163.2,90.6,163.7,90.4,164.1,90.5,164.5,90.1,164.4,89.6,164.9,89.8,165.3,89.7,165.6,89.4,166.2,89.8,166.3,90,166.6,89.6,166.9,89.7,167.3,90.2,167.4,90.4,167,91.4,167.1,91.7,167.6,92.2,168.6,91.8,169.3,92,169.2,92.7,169.4,93.4,169.5,93.7,169.1,94.7,168.8,95.3,169,95.7,169,96.4,168.4,97.7,169,98,169.1,98,169.8,97.3,170.6,96.8,170.8,96.4,171.3,96.3,171.8,95.9,172.4,96.4,173.1,96.7,173.2,97.1,173.4,96.8,174.3,96.4,174.6,95.9,175,95.6,175,95.3,175.5,95.3,176.7,95.7,177.1,95.9,177.8,97.1,178.1,97.4,179,98.1,179.2,98.6,179,99.2,179,100.4,179.2,101,179.6,101.3,179.8,101.8,180.8,102.3,180.8,102.8,181.4,103.2,181.4,103.8,181.1,104.1,181,104.8,181.2,105.3,181,106.5,180.6,106.8,180.2,107,179.9,107.4,179.6,107,179.1,106.8,178.1,107,177.6,106.9,176.4,107,175.8,106.8,174.7,107.1,174.3,107.3,173.9,107.6,173.4,108.5,172.9,109,172.9,109.2,172.3,109.3,172.3,110,172.7,110.8,172.8,111.8,173.5,112.5,173.4,112.9,173.5,113.4,174,114.5],[171.7,129.8,172.4,129.9,172.9,130.8,173.6,131.4,174.1,131.7,174.7,132.5,175.3,133.6,175.5,134.9,175.3,136,175.2,136.6,175.4,137.3,175.4,138.9,175.7,139.3,176.4,139.9,177.5,142.2,177.7,143.1,177.4,143.2,176.9,142.5,176.9,143,176.1,143,175.5,143.3,175.2,142.7,173.9,142.1,173.4,141.9,172.9,141.4,171.8,140.8,171.1,140.2,170.8,139.9,170.1,139.6,169.5,139,169.6,138.7,169.5,138,169,137.4,168.7,137,168.3,136.6,167.9,136.1,168.1,135.9,167.7,135.3,167.6,134.9,167.6,134.2,167.2,133.1,166.9,131.6,166.9,131,166.9,130.5,166.6,129.9,166.2,129.2,166.4,128.6,166.6,128.5,166.9,128.9,167.6,129.2,168.1,129.2,168.3,129.7,168.8,129.7,168.9,130.5,168.6,131.1,169,131.4,169.4,131,170.2,130.7,170.5,131,171.1,130.9,171.2,130.5,171.6,130.2,171.7,129.8]]},decal:{lgk:[-2.5,-.8,"end"],kl:[-3,1.2,"end"],pl:[-2.6,2.4,"end"],nb:[1.8,4.6,"start"],hl:[2.6,1.2,"start"],ha:[2.8,1.2,"start"],hcm:[2.8,2.6,"start"],fuk:[-3.6,-2.6,"end"],bep:[1.2,5.2,"start"],him:[-.6,5.6,"middle"],kyo:[.6,-3.2,"middle"],fuj:[.2,5.6,"middle"],tok:[3,1.2,"start"],pek:[0,-3.4,"middle"],pen:[-2.6,2.2,"end"],sin:[2.8,3.4,"start"],han:[-1.4,-3,"end"],bkk:[-2.8,-.4,"end"],phu:[-2.6,2.2,"end"],per:[2.8,-.2,"start"],yog:[-1.4,5.6,"middle"],bro:[0,-3,"middle"],ije:[2.6,4,"start"]},courbe:{"kl-han":.3,"kl-pl":.1,"hcm-kl":-.2,"kl-fuk":-.14,"tok-pek":-.14,"pek-kl":.12,"kl-pen":.3,"pen-sin":.38,"phu-sin":.5,"sin-kl":.3,"sin-per":-.3,"lgk-kl":.25,"kok-him":.1,"bep-him":-.12,"ije-yog":.2},seul:["iki","ima","kok","seki"]};var Jt=24,qt=398,Di=22,fi=297,zr=.42,di=40,Li=12,$i=Jt*zr,Fl=1.4,Br=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),wm=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
  diffuseColor *= texture2D(map, vMapUv, -0.7);
#endif`)},jo=class{jeu="m";constructor(e,t){this.rendu=t,this.groupe=new fn,e.add(this.groupe),this.feuilles=[],this.petites=new Array(49),this.grandes=new Map;let n=new ci({color:14606042});for(let s=0;s<Jt;s++)this.feuilles.push(this.feuille(s,n));this.reliure()}reliure(){let e=new ci({color:16777215}),t=new ci({color:14606042}),n=new ht(new li(Di,$i,fi),[t,t,e,t,t,t]);n.position.set(-Di/2,$i/2,0);let s=new fr({color:12171960,specular:16777215,shininess:60}),r=new mn({color:4868937}),a=new Mi(4.4,4.9,1.3,40),o=new li(6.6,.2,1);[48.5,148.5,248.5].forEach((l,c)=>{let h=new ht(a,s),f=new ht(o,r);h.position.set(-10,$i+.65,l-fi/2),f.position.set(-10,$i+1.32,l-fi/2),f.rotation.y=.5+c*.9,h.castShadow=!0,this.groupe.add(h,f)}),n.castShadow=n.receiveShadow=!0,this.groupe.add(n)}feuille(e,t){let n=di+1,s=Li+1,r=n*s,a=2*(s+2*n),o=2*r+a,l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Float32Array(o*2),f=[];for(let b=0;b<2;b++)for(let y=0;y<s;y++)for(let u=0;u<n;u++){let S=b*r+y*n+u,L=u/di;if(h[S*2]=b?(qt-qt*L)/420:(Di+qt*L)/420,h[S*2+1]=1-y/Li,y<Li&&u<di){let A=S+1,N=S+n,F=N+1;b?f.push(S,A,N,A,F,N):f.push(S,N,A,A,N,F)}}let d=[];for(let b=0;b<s;b++)d.push([di,b]);for(let b=0;b<n;b++)d.push([b,0]);for(let b=0;b<n;b++)d.push([b,Li]);let g=f.length;d.forEach((b,y)=>{if(y===s-1||y===s+n-1||y===d.length-1)return;let u=2*r+y*2;f.push(u,u+1,u+2,u+1,u+3,u+2)});let _=new Yt;_.setAttribute("position",new Vt(l,3).setUsage(Vo)),_.setAttribute("normal",new Vt(c,3).setUsage(Vo)),_.setAttribute("uv",new Vt(h,2)),_.setIndex(f);let M=di*Li*6;_.addGroup(0,M,0),_.addGroup(M,M,1),_.addGroup(g,f.length-g,2),_.boundingSphere=new pn(new U,600);let m=new ci({color:16777215}),p=new ci({color:16777215});m.onBeforeCompile=p.onBeforeCompile=wm;let E=t.clone();E.side=_n;let C=new ht(_,[m,p,E]);C.castShadow=C.receiveShadow=!0,C.customDepthMaterial=void 0,this.groupe.add(C);let T={i:e,mesh:C,g:_,pos:l,nor:c,suite:d,face:r,t:0,but:0,de:0,t0:0,duree:0,leve:0,leveBut:0,coin:0,vu:-1};return this.pose(T),T}pose(e){let{i:t,pos:n,nor:s,suite:r,face:a}=e,o=di+1,l=Math.min(1,Math.max(0,e.t+e.leve)),c=.62,h=(Jt-t)*zr,f=$i+Fl+(t+1)*zr,d=qt/di,g=Math.sin(Math.PI*l);for(let M=0;M<=Li;M++){let m=M/Li,p=Math.min(1,Math.max(0,l+e.coin*(m-.5)*g)),E=Br(.05,.95,p),C=Br(.55,1,p),T=h+(f-h)*E,b=0,y=0;for(let u=0;u<=di;u++){let S=u/di,L=Math.min(1,Math.max(0,p*(1+c)-c*(1-S))),A=Math.PI*(L*L*(3-2*L)),N=Math.cos(A),F=Math.sin(A);u&&(b+=N*d,y+=F*d);let I=b<0?($i+Fl)*Br(20,190,-b)*C:0,O=(M*o+u)*3,G=O+a*3,X=T+y-I,V=(m-.5)*fi,j=b<0&&C>0?(Br(20,190,-b+4)-Br(20,190,-b-4))/8*($i+Fl)*C:0,W=-F-j*N*.8,K=N,pe=Math.hypot(W,K)||1;W/=pe,K/=pe,n[O]=b,n[O+1]=X,n[O+2]=V,n[G]=b-W*zr*.8,n[G+1]=X-K*zr*.8,n[G+2]=V,s[O]=W,s[O+1]=K,s[O+2]=0,s[G]=-W,s[G+1]=-K,s[G+2]=0}}let _=Li+1;r.forEach(([M,m],p)=>{let E=(m*o+M)*3,C=E+a*3,T=(2*a+p*2)*3;for(let u=0;u<3;u++)n[T+u]=n[E+u],n[T+3+u]=n[C+u];let b=p<_?0:m?1:-1,y=p<_?e.t>.5?-1:1:0;s[T]=s[T+3]=y,s[T+1]=s[T+4]=.4,s[T+2]=s[T+5]=b}),e.g.attributes.position.needsUpdate=e.g.attributes.normal.needsUpdate=!0}tourner(e,t){let n=performance.now(),s=this.feuilles.filter(l=>l.but!==(l.i<e?1:0));if(!s.length)return 0;s[0].i<e||s.reverse();let r=s.length,a=r>1?Math.min(75,900/r):0,o=r>1?820:1050;return s.forEach((l,c)=>{l.but=l.i<e?1:0,l.de=l.t,l.t0=n+c*a,l.duree=t?0:Math.max(320,o*Math.abs(l.but-l.t)),l.vif=l.t>.02&&l.t<.98,l.sens=r>2?.1:.22}),r*a+o}saisir(e,t,n){let s=this.feuilles[e];s.duree=0,s.t=t,s.but=t,s.coin=n,s.leve=s.leveBut=0,s.main=!0}lacher(e){this.feuilles[e].main=!1,this.feuilles[e].but=-1}avancer(e,t){let n=!1;for(let s of this.feuilles){if(!s.main&&s.t!==s.but){let a=s.duree?(e-s.t0)/s.duree:1;if(a>=1)s.t=s.but,s.coin=0;else if(a>0){let o=s.vif?1-(1-a)**3:a<.5?4*a**3:1-(-2*a+2)**3/2;s.t=s.de+(s.but-s.de)*o;let l=s.sens*(s.but?1:-1);s.coin+=(l-s.coin)*Math.min(1,t*6)}n=!0}Math.abs(s.leveBut-s.leve)>4e-4&&(s.leve+=(s.leveBut-s.leve)*Math.min(1,t*9),n=!0);let r=s.t*1e3+s.leve*1e4+s.coin;r!==s.vu&&(this.pose(s),s.vu=r,n=!0)}return n}soulever(e,t,n){for(let s of this.feuilles){let r=s.i===e&&s.t===s.but&&!s.main?t:0;s.leveBut=r,r&&(s.coin=n)}}materiau(e){return this.feuilles[e-1>>1].mesh.material[e-1&1]}async image(e){let t;for(let r=0;r<3&&!t?.ok;r++)r&&await new Promise(a=>setTimeout(a,400*r)),t=await fetch(e).catch(()=>null);if(!t?.ok)throw new Error(e);let n=await createImageBitmap(await t.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new Ct(n);return s.flipY=!1,s.colorSpace=Rt,s.anisotropy=Math.min(16,this.rendu.capabilities.getMaxAnisotropy()),s.needsUpdate=!0,s}async petite(e){let t=await this.image(`img/s/${String(e).padStart(2,"0")}.webp`);this.petites[e]=t;let n=this.materiau(e);n.map||(n.map=t,n.needsUpdate=!0)}async grande(e){let t=this.jeu,n=this.grandes.get(e);if(!(e<1||e>48||n===null||n?.jeu===t)){n?n.jeu=t:this.grandes.set(e,null);try{let s=await this.image(`img/${t}/${String(e).padStart(2,"0")}.webp`);if(!this.grandes.has(e)){s.image.close?.(),s.dispose();return}this.rendu.initTexture(s),s.jeu=t;let r=this.grandes.get(e);r&&(r.image.close?.(),r.dispose()),this.grandes.set(e,s),this.materiau(e).map=s,this.materiau(e).needsUpdate=!0,this.neuf=!0}catch{n||this.grandes.delete(e)}}}async autour(e,t=2){let[n,s]=[2*(e-t),2*(e+t)+1];for(let[r,a]of this.grandes)(r<n-2||r>s+2)&&(a&&(this.materiau(r).map=this.petites[r]||null,this.materiau(r).needsUpdate=!0,a.image.close?.(),a.dispose()),this.grandes.delete(r));await Promise.all([this.grande(2*e),this.grande(2*e+1)]);for(let r=1;r<=t;r++)await Promise.all([2*e+2*r,2*e+2*r+1,2*e-2*r,2*e-2*r+1].map(a=>this.grande(a)))}};var au=new nn,Qo=new U,Ni=class extends yr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new pt(e,3)),this.setAttribute("uv",new pt(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let s=new Ai(t,6,1);this.setAttribute("instanceStart",new Rn(s,3,0)),this.setAttribute("instanceEnd",new Rn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let s=new Ai(t,6,1);this.setAttribute("instanceColorStart",new Rn(s,3,0)),this.setAttribute("instanceColorEnd",new Rn(s,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ur(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),au.setFromBufferAttribute(t),this.boundingBox.union(au))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qo.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qo)),Qo.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qo));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};he.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ue},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Xt.line={uniforms:Nr.merge([he.common,he.fog,he.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Jn=class extends gn{constructor(e){super({type:"LineMaterial",uniforms:Nr.clone(Xt.line.uniforms),vertexShader:Xt.line.vertexShader,fragmentShader:Xt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Ol=new $e,ou=new U,lu=new U,It=new $e,Pt=new $e,$n=new $e,Bl=new U,zl=new nt,Lt=new Mr,cu=new U,e1=new nn,t1=new pn,Kn=new $e,jn,Ki;function hu(i,e,t){return Kn.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),Kn.multiplyScalar(1/Kn.w),Kn.x=Ki/t.width,Kn.y=Ki/t.height,Kn.applyMatrix4(i.projectionMatrixInverse),Kn.multiplyScalar(1/Kn.w),Math.abs(Math.max(Kn.x,Kn.y))}function Tm(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){Lt.start.fromBufferAttribute(s,o),Lt.end.fromBufferAttribute(r,o),Lt.applyMatrix4(t);let c=new U,h=new U;jn.distanceSqToSegment(Lt.start,Lt.end,h,c),h.distanceTo(c)<Ki*.5&&e.push({point:h,pointOnLine:c,distance:jn.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function Am(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),f=-e.near;jn.at(1,$n),$n.w=1,$n.applyMatrix4(e.matrixWorldInverse),$n.applyMatrix4(n),$n.multiplyScalar(1/$n.w),$n.x*=r.x/2,$n.y*=r.y/2,$n.z=0,Bl.copy($n),zl.multiplyMatrices(e.matrixWorldInverse,a);for(let d=0,g=h;d<g;d++){if(It.fromBufferAttribute(l,d),Pt.fromBufferAttribute(c,d),It.w=1,Pt.w=1,It.applyMatrix4(zl),Pt.applyMatrix4(zl),It.z>f&&Pt.z>f)continue;if(It.z>f){let C=It.z-Pt.z,T=(It.z-f)/C;It.lerp(Pt,T)}else if(Pt.z>f){let C=Pt.z-It.z,T=(Pt.z-f)/C;Pt.lerp(It,T)}It.applyMatrix4(n),Pt.applyMatrix4(n),It.multiplyScalar(1/It.w),Pt.multiplyScalar(1/Pt.w),It.x*=r.x/2,It.y*=r.y/2,Pt.x*=r.x/2,Pt.y*=r.y/2,Lt.start.copy(It),Lt.start.z=0,Lt.end.copy(Pt),Lt.end.z=0;let M=Lt.closestPointToPointParameter(Bl,!0);Lt.at(M,cu);let m=xl.lerp(It.z,Pt.z,M),p=m>=-1&&m<=1,E=Bl.distanceTo(cu)<Ki*.5;if(p&&E){Lt.start.fromBufferAttribute(l,d),Lt.end.fromBufferAttribute(c,d),Lt.start.applyMatrix4(a),Lt.end.applyMatrix4(a);let C=new U,T=new U;jn.distanceSqToSegment(Lt.start,Lt.end,T,C),t.push({point:T,pointOnLine:C,distance:jn.origin.distanceTo(T),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var Ns=class extends ht{constructor(e=new Ni,t=new Jn({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,o=0,l=t.count;a<l;a++,o+=2)ou.fromBufferAttribute(t,a),lu.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+ou.distanceTo(lu);let r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Ai(s,2,1);e.setAttribute("instanceDistanceStart",new Rn(a,1,0)),e.setAttribute("instanceDistanceEnd",new Rn(a,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;jn=e.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Ki=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),t1.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Ki*.5;else{let f=Math.max(s.near,t1.distanceToPoint(jn.origin));c=hu(s,f,l.resolution)}if(t1.radius+=c,jn.intersectsSphere(t1)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),e1.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Ki*.5;else{let f=Math.max(s.near,e1.distanceToPoint(jn.origin));h=hu(s,f,l.resolution)}e1.expandByScalar(h),jn.intersectsBox(e1)!==!1&&(n?Tm(this,t):Am(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Ol),this.material.uniforms.resolution.value.set(Ol.z,Ol.w))}};var ji=class extends Ni{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let s=0;s<t;s+=3)n[2*s]=e[s],n[2*s+1]=e[s+1],n[2*s+2]=e[s+2],n[2*s+3]=e[s+3],n[2*s+4]=e[s+4],n[2*s+5]=e[s+5];return super.setColors(n),this}setFromPoints(e){let t=e.length-1,n=new Float32Array(6*t);for(let s=0;s<t;s++)n[6*s]=e[s].x,n[6*s+1]=e[s].y,n[6*s+2]=e[s].z||0,n[6*s+3]=e[s+1].x,n[6*s+4]=e[s+1].y,n[6*s+5]=e[s+1].z||0;return super.setPositions(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var kr=class extends Ns{constructor(e=new ji,t=new Jn({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var uu=7,Us=i=>700+(i-160)*uu,Gr=i=>(i-98)*uu,n1=14239772,i1=class{constructor(e,t){this.groupe=new fn,e.add(this.groupe),this.traits=[];let n=Object.values(t.carte).flat(),s=b=>n.reduce((y,u)=>{for(let S=0;S<u.length;S+=2)y[0]=Math.min(y[0],u[S]),y[1]=Math.max(y[1],u[S]),y[2]=Math.min(y[2],u[S+1]),y[3]=Math.max(y[3],u[S+1]);return y},[1e9,-1e9,1e9,-1e9]),[r,a,o,l]=s(),c=(b,y,u)=>Math.abs(b-u)<.06&&Math.abs(y-u)<.06,h=(b,y,u,S)=>c(b,u,r)||c(b,u,a)||c(y,S,o)||c(y,S,l),f=(b,y,u)=>{let S=[];for(let F of b)for(let I=0;I+3<F.length;I+=2)h(F[I],F[I+1],F[I+2],F[I+3])||S.push(Us(F[I]),u,Gr(F[I+1]),Us(F[I+2]),u,Gr(F[I+3]));let L=new Ni().setPositions(S),A=new Jn({color:0,linewidth:y,transparent:!0,depthWrite:!1}),N=new Ns(L,A);N.frustumCulled=!1,N.renderOrder=1,A.userData.ep=y,this.traits.push(A),this.groupe.add(N)};f(t.carte.border,.8,.2),f(t.carte.coast,1,.2),f(t.carte.hi,2.4,.3);let d=new Set(t.seul),g=b=>new U(Us(b.x),.6,Gr(b.y));this.etapes=t.etapes.filter(b=>!d.has(b.k)).map((b,y)=>({...b,no:y+1,v:g(b),photos:[]}));let _=b=>{let[y,u]=b.split(".").map(Number);return u*40+y};for(let b of t.photos){let y=this.etapes[0];for(let u of this.etapes)_(u.d)<=_(b.d)&&(y=u);y.photos.push(b)}this.etapes.forEach(b=>b.photos.sort((y,u)=>_(y.d)-_(u.d)));let M=[],m=[];this.etapes.forEach((b,y)=>{if(!y){M.push(b.v.x,b.v.y,b.v.z),m.push(0);return}let u=this.etapes[y-1],S=u.v.distanceTo(b.v);if(S>1){let L=t.courbe[u.k+"-"+b.k]??(S>110?.16:.1),A=Math.max(10,Math.round(S/9)),N=(u.v.x+b.v.x)/2+(b.v.z-u.v.z)*L,F=(u.v.z+b.v.z)/2-(b.v.x-u.v.x)*L,I=S*.16;for(let O=1;O<=A;O++){let G=O/A,X=1-G;M.push(X*X*u.v.x+2*X*G*N+G*G*b.v.x,.6+4*I*G*X,X*X*u.v.z+2*X*G*F+G*G*b.v.z)}}m.push(M.length/3-1)}),this.fin=m,this.pts=M,this.total=M.length/3-1;let p=new Jn({color:n1,linewidth:3,transparent:!0});this.route=new kr(new ji().setPositions(M),p),this.route.frustumCulled=!1,this.route.renderOrder=4;let E=M.map((b,y)=>y%3===1?.4:b);this.ombre=new kr(new ji().setPositions(E),new Jn({color:0,linewidth:2,transparent:!0,opacity:.12,depthWrite:!1})),this.ombre.frustumCulled=!1,this.ombre.renderOrder=2,this.groupe.add(this.ombre,this.route),this.lignes=[p,this.ombre.material],this.lieux=new Map;let C=new Mi(9,9,1.4,40),T=new Mi(5.4,5.4,1.6,40);for(let b of this.etapes){if(!this.lieux.has(b.k)){let y=new fn,u=new ht(C,new mn({color:n1})),S=new ht(T,new mn({color:16777215}));S.position.y=.3,y.add(u,S),y.position.copy(b.v),y.scale.setScalar(.001),this.groupe.add(y),this.lieux.set(b.k,{k:b.k,g:y,etapes:[],decal:t.decal[b.k],s:0,coeur:S.material})}this.lieux.get(b.k).etapes.push(b)}this.mobile=new ht(new hr(9,24,16),new mn({color:n1})),this.groupe.add(this.mobile),this.montrer(0)}montrer(e){this.u=e;let t=e*this.total,n=Math.floor(t),s=t-n,r=this.pts,a=Math.min(n,this.total)*3,o=Math.min(n+1,this.total)*3;this.route.visible=this.ombre.visible=n>0,this.route.geometry.instanceCount=this.ombre.geometry.instanceCount=n,this.mobile.position.set(r[a]+(r[o]-r[a])*s,r[a+1]+(r[o+1]-r[a+1])*s,r[a+2]+(r[o+2]-r[a+2])*s),this.mobile.visible=e>0&&e<1;let l=-1;if(e>0)for(;l+1<this.fin.length&&this.fin[l+1]<=t;)l++;this.atteinte=l}avancer(e,t){let n=!1;return this.lieux.forEach(s=>{let r=s.etapes[0].no-1<=this.atteinte?t&&t.k===s.k?1.55:1:.001;Math.abs(r-s.s)>.002&&(s.s+=(r-s.s)*Math.min(1,e*10),s.g.scale.set(s.s,1,s.s),s.g.visible=s.s>.01,n=!0),s.coeur.color.set(t&&t.k===s.k?n1:16777215)}),n}taille(e,t){for(let n of[...this.traits,...this.lignes])n.resolution.set(e,t)}encre(e,t){for(let n of this.traits)n.color.copy(e),n.opacity=t}};var We=i=>document.querySelector(i),ei=document.body,Dt=matchMedia("(prefers-reduced-motion: reduce)").matches,Dn=Ul.photos,is=i=>String(i).padStart(2,"0"),Bs=i=>Dn.filter(e=>e.p===i),Un=(i,e,t)=>Math.min(t,Math.max(e,i)),du=i=>{let e=Kl(i),t=Math.max(e.w,e.h)*(devicePixelRatio||1);return`img/${t<=1600?"f1":t<=2500?"f":"f3"}/${is(i.i)}.webp`},ne={page:1,k:0,mode:"livre",seul:!1,loupe:null,pret:!1},Su=48,wt=We("#bande");wt.innerHTML=Dn.map(i=>`<b style="--k:${i.c}"></b>`).join("");var Hl=[...wt.children],Mu=i=>{let e=t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4;return .2126*e(i.r)+.7152*e(i.g)+.0722*e(i.b)},Wl=i=>{let e=parseInt(i.slice(1),16);return{r:(e>>16)/255,g:(e>>8&255)/255,b:(e&255)/255}};function Rm(){if(ne.mode==="carte")return{r:1,g:1,b:1};let i=Gs().flatMap(Bs);if(!i.length)return Wl("#d9d9d5");let e=0,t=0,n=0,s=0;for(let o of i){let l=Wl(o.c),c=o.r[2]*o.r[3]*(.35+Math.max(l.r,l.g,l.b)-Math.min(l.r,l.g,l.b));e+=c,t+=l.r*c,n+=l.g*c,s+=l.b*c}t/=e,n/=e,s/=e;let r=(t+n+s)/3,a=o=>Un(r+(o-r)*1.3,.04,.96);return{r:a(t),g:a(n),b:a(s)}}function Gs(){return ne.seul?[ne.page]:[2*ne.k,2*ne.k+1].filter(i=>i>=1&&i<=Su)}var Ln,Qi,an,mt,He,Fs,ts,Nn=!0,zs=!1,es={...Wl("#d9d9d5")},a1={...es},fu=new Be(723723),Et={x:199,z:0,d:2600,inc:.02,az:0,ox:0,oy:0},ks={...Et},pi={x:0,y:0,dx:0,dy:0},Yr=3.4,ns=()=>Math.min(devicePixelRatio||1,3),Xr=1,Hr=3,Vr=0,s1=0,Xl=i=>{i!==Xr&&Ln.setPixelRatio(Xr=i)};function Cm(){Ln=new Jo({canvas:We("#scene"),antialias:!0,powerPreference:"high-performance"}),Ln.setPixelRatio(Xr=ns()),Ln.shadowMap.enabled=!0,Ln.shadowMap.type=Wi,Qi=new tr,an=new Gt(26,1,60,9e3);let i=new xr(16777215,1);i.position.set(-420,900,-420);let e=900/Math.hypot(420,900,420);i.intensity=.4*Math.PI/e,i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.radius=5,Object.assign(i.shadow.camera,{left:-640,right:640,top:520,bottom:-520,near:200,far:2200}),i.shadow.bias=-6e-4,i.shadow.normalBias=1.2,Qi.add(i,new vr(16777215,.6*Math.PI)),Fs=new ht(new bi(2400,2e3),new dr({opacity:.3,depthWrite:!1})),Fs.rotation.x=-Math.PI/2,Fs.receiveShadow=!0,Fs.position.y=.4,Fs.renderOrder=2,Qi.add(Fs);let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d");n.filter="blur(12px)",n.fillStyle="#000",n.fillRect(34,28,188,72),ts=new ht(new bi(1,1),new mn({map:new or(t),transparent:!0,opacity:.34,depthWrite:!1})),ts.rotation.x=-Math.PI/2,ts.position.y=.3,ts.renderOrder=1.5,Qi.add(ts),mt=new jo(Qi,Ln),He=new i1(Qi,Ul),addEventListener("resize",ql),ql()}function ql(){let i=innerWidth,e=innerHeight;if(ne.seul=i/e<1.12,Ln){let t=Math.min(i*(ne.seul?.97:.47),e*1.3)*ns(),n=t>1400?"p":"m";n!==mt.jeu&&(mt.jeu=n,ne.pret&&mt.autour(ne.k)),Xl(ns()),Ln.setSize(i,e,!1),an.aspect=i/e,He.taille(i,e)}ne.seul&&(ne.k=Math.floor(ne.page/2)),l1(),Yl(),Nn=!0,ei.classList.contains("charge")&&Cu()}function l1(){let i=innerWidth,e=innerHeight,t=e<480,n,s=0,r,a,o,l=0,c=t?40:64,h=t?60:100,f=0;if(ne.mode==="carte"){let m=!(i<=820||i/e<=1);n=Us(219),s=Gr(97),r=(m?135:153)*7,a=1225,o=.42,m||(n=Us(208)),f=m?350:0,h=m?16:e*.4,c=52}else ne.k===0?(n=188,r=ne.seul?470:560,a=ne.seul?350:425,o=ne.seul?.34:.62,l=ne.seul?-.12:-.3,h+=t?20:16):ne.k===Jt?(n=-188,r=440,a=330,o=.24,l=.1):ne.seul?(n=ne.page%2?qt/2:-qt/2,r=412,a=312,o=.12):(n=0,r=822,a=312,o=.12);let d=i-f,g=e-c-h,_=Math.tan(an?an.fov*Math.PI/360:.23),M=Math.max(a*Math.cos(o*.9)/(2*_)*(e/g),r/(2*_*(i/e))*(i/d))*1.03;Object.assign(ks,{x:n,z:s,d:M,inc:o,az:l,ox:f/2,oy:(h-c)/2})}function Im(){let i=Dt||ne.loupe?0:pi.dx,e=Dt||ne.loupe?0:pi.dy,t=Math.max(.015,Et.inc+e*.035),n=Et.az+i*.05;an.position.set(Et.x+Et.d*Math.sin(t)*Math.sin(n),Et.d*Math.cos(t),Et.z+Et.d*Math.sin(t)*Math.cos(n)),an.lookAt(Et.x,0,Et.z),an.setViewOffset(innerWidth,innerHeight,Et.ox,Et.oy,innerWidth,innerHeight),an.updateMatrixWorld()}var pu;function yn(i,e){i=Un(Math.round(i),1,Su),ne.mode==="carte"&&qr();let t=Math.floor(i/2),n=ne.k;if(ne.page=ne.seul?i:t===0?1:2*t,ne.k=t,!zs){Yr=n===0||n===Jt||t===0||t===Jt?2.6:3.6;let s=mt.tourner(t,e||Dt);clearTimeout(pu),pu=setTimeout(()=>mt.autour(t),Math.abs(t-n)>3?Math.min(s*.5,500):0),mt.soulever(-1)}l1(),Zr(),Yl(),history.replaceState(null,"",ne.k?"#p"+ne.page:location.pathname),Nn=!0}function Qn(i){if(ne.mode!=="carte"){if(i>0&&ne.k===Jt)return Jr();yn(ne.seul?ne.page+i:2*Un(ne.k+i,0,Jt)+(ne.k+i<=0?1:0))}}function Zr(){Object.assign(a1,Rm());let i=Mu(a1)>.179;ei.style.setProperty("--encre",i?"#0b0b0b":"#ffffff"),We("meta[name=theme-color]").content="#"+["r","g","b"].map(e=>Math.round(a1[e]*255).toString(16).padStart(2,"0")).join(""),zs&&(ei.style.background=We("meta[name=theme-color]").content),Nn=!0}var kl=i=>{let e=[];for(let t of i){let n=e.at(-1);n&&n.l===t.l&&n.d===t.d||e.push(t)}return e.map(t=>`${t.l} <i>${t.d}</i>`).join(" / ")},mu="";function Yl(){let i=Gs(),e=ne.mode+i+ne.seul;wt.setAttribute("aria-valuenow",ne.page),wt.setAttribute("aria-valuetext","Page "+ne.page);let t=-1,n=0;if(Dn.forEach((o,l)=>{let c=ne.k>0&&i.includes(o.p);Hl[l].classList.toggle("ici",c),c&&(t<0&&(t=l),n++)}),wt.style.setProperty("--x",t<0?"0":t*100+"%"),wt.style.setProperty("--n",n),e===mu)return;mu=e;let[s,r,a]=We("#legende").children;ei.classList.add("change"),setTimeout(()=>{ne.k===0?(s.textContent=innerWidth<600?"63 photos, 6 mois":"63 photos prises en Asie, mars \u2013 ao\xFBt 2026",r.textContent="",a.innerHTML='<button type="button">Ouvrir le livre</button>',a.firstChild.onclick=()=>Qn(1)):ne.k===Jt?(s.textContent="Le trajet, en 31 \xE9tapes",r.textContent="",a.innerHTML='<button type="button">Explorer la carte</button>',a.firstChild.onclick=Jr):ne.seul?(s.innerHTML=kl(Bs(i[0])),r.textContent="",a.textContent=i[0]):(s.innerHTML=kl(Bs(i[0])),r.textContent=i.join("\u2013"),a.innerHTML=kl(Bs(i[1]))),ei.classList.remove("change")},Dt?0:220)}var Ui=null,Zl=null;function Jr(){zs||ne.mode==="carte"||(ne.mode="carte",ei.classList.add("carte"),We("#trajet").inert=!1,We("#b-carte").setAttribute("aria-pressed","true"),We("#b-carte").textContent="Livre",Yr=2,$l(null),He.montrer(Dt?1:0),Ui=Dt?null:{t:-1.3},l1(),Zr(),Os(),Jl())}function qr(){ne.mode="livre",ei.classList.remove("carte"),We("#trajet").inert=!0,We("#b-carte").setAttribute("aria-pressed","false"),We("#b-carte").textContent="Carte",Ui=null,Yr=2.2,l1(),Zr()}function Pm(){We("#etapes").innerHTML=He.etapes.map(i=>`<li><button type="button"${i.photos.length?"":" disabled"}><span>${is(i.no)}</span><span>${i.n}</span><span>${i.d}</span></button></li>`).join(""),document.querySelectorAll("#etapes button").forEach((i,e)=>{He.etapes[e].b=i,i.onclick=()=>$l(He.etapes[e])}),He.lieux.forEach(i=>{let e=i.el=document.createElement("span");e.textContent=i.etapes.map(t=>is(t.no)).join("\xB7"),We("#reperes").append(e)})}function Jl(){for(let i of He.etapes)i.b.classList.toggle("fait",i.no-1<=He.atteinte)}function $l(i){Zl=i,Nn=!0;for(let t of He.etapes)t.b.classList.toggle("ici",t===i);He.lieux.forEach(t=>t.el.classList.toggle("ici",!!i&&t.k===i.k));let e=We("#planche");e.innerHTML="",We("#trajet").classList.toggle("choix",!!i),i&&(Ui&&(Ui=null,He.montrer(1),Jl()),i.b.scrollIntoView({block:"nearest",behavior:Dt?"auto":"smooth"}),i.photos.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.style.animationDelay=n*40+"ms",s.style.aspectRatio=t.s[0]/t.s[1],s.style.background=t.c,s.setAttribute("aria-label",`${t.l}, page ${t.p}`),s.innerHTML=`<img alt="" src="img/v/${is(t.i)}.webp">`,s.onclick=()=>yn(t.p),e.append(s)}))}var mi=new U;function Lm(){let i=innerWidth<=820?2.6:3.8;He.lieux.forEach(e=>{mi.copy(e.g.position).project(an);let t=(mi.x+1)/2*innerWidth+e.decal[0]*i,n=(1-mi.y)/2*innerHeight+e.decal[1]*i;e.el.style.transform=`translate(${t.toFixed(1)}px,${n.toFixed(1)}px) translate(${{start:0,middle:-50,end:-100}[e.decal[2]]}%,-75%)`,e.el.classList.toggle("vu",e.s>.5)})}var vn=We("#loupe"),rn=We(".cadre"),Wr=We(".cadre img"),gu=We(".donnees");function bu(i){let[e,t,n,s]=i.r,r=i.p%2?-Di:-qt,a=[[e,t],[e+n,t],[e,t+s],[e+n,t+s]].map(([f,d])=>(mi.set(f+r,(i.p%2,6),d-fi/2).project(an),[(mi.x+1)/2*innerWidth,(1-mi.y)/2*innerHeight])),o=a.map(f=>f[0]),l=a.map(f=>f[1]),c=Math.min(...o),h=Math.min(...l);return{x:c,y:h,w:Math.max(...o)-c,h:Math.max(...l)-h}}function Kl(i){let e=innerWidth<=820?0:24,t=innerWidth<=820?128:96,n=(innerWidth<=820,24),s=innerWidth-2*e,r=innerHeight-n-t,a=i.s[0]/i.s[1],o=Math.min(s,r*a),l=o/a;return{x:(innerWidth-o)/2,y:n+(r-l)/2,w:o,h:l}}var Eu=(i,e)=>{rn.style.transform=`translate(${i.x}px,${i.y}px) scale(${i.w/e.w},${i.h/e.h})`};function wu(i){let e=Kl(i),[t,n,s]=gu.children;rn.style.width=e.w+"px",rn.style.height=e.h+"px",rn.style.background=`center / cover url(img/v/${is(i.i)}.webp) ${i.c}`,t.textContent=i.e.join(" ").replaceAll(" mm","mm").replaceAll(" s ","s "),n.textContent=i.d,s.textContent=i.l;let r=innerWidth<=820?innerWidth-32:Math.max(e.w,560);Object.assign(gu.style,{left:(innerWidth-r)/2+"px",top:e.y+e.h+10+"px",width:r+"px"}),Wr.classList.remove("la"),Wr.alt=`${i.l}, ${i.d}`;let a=new Image;a.src=du(i),a.decode().catch(()=>{}).then(()=>{ne.loupe===i&&(Wr.src=a.src,Wr.classList.add("la"))});let o=Dn.indexOf(i);for(let l of[o+1,o-1])Dn[l]&&(new Image().src=du(Dn[l]));return We("#l-avant").style.visibility=o?"":"hidden",We("#l-apres").style.visibility=o<Dn.length-1?"":"hidden",e}var Tu="cubic-bezier(.5,0,.15,1)",o1;function jl(i){o1=document.activeElement,ne.loupe=i,Os();let e=wu(i),t=bu(i);vn.classList.add("vu"),vn.inert=!1,Eu(e,e),rn.animate([{transform:`translate(${t.x}px,${t.y}px) scale(${t.w/e.w},${t.h/e.h})`},{transform:rn.style.transform}],{duration:Dt?1:620,easing:Tu}).finished.then(()=>{ne.loupe&&vn.classList.add("pose")}).catch(()=>{}),We("#l-ferme").focus({preventScroll:!0})}function Ql(){let i=ne.loupe;if(!i)return;let e=Kl(i),t=bu(i);vn.classList.remove("pose");let n=rn.animate([{transform:rn.style.transform},{transform:`translate(${t.x}px,${t.y}px) scale(${t.w/e.w},${t.h/e.h})`}],{duration:Dt?1:480,easing:Tu,fill:"forwards"});vn.classList.remove("vu"),vn.style.visibility="visible",vn.inert=!0,n.finished.then(()=>{vn.style.visibility="",n.cancel(),Wr.classList.remove("la")}).catch(()=>{}),ne.loupe=null,Nn=!0,(o1&&o1!==ei?o1:We("#scene")).focus({preventScroll:!0})}function $r(i){let e=Dn[Dn.indexOf(ne.loupe)+i];if(!e)return;ne.loupe=e,vn.classList.remove("pose");let t=rn.animate([{opacity:1},{opacity:0,transform:`${rn.style.transform} translateX(${-i*24}px)`}],{duration:Dt?1:160,easing:"ease-in",fill:"forwards"});t.finished.then(()=>{let n=wu(e);Eu(n,n),t.cancel(),rn.animate([{opacity:0,transform:`${rn.style.transform} translateX(${i*24}px)`},{opacity:1,transform:rn.style.transform}],{duration:Dt?1:320,easing:"cubic-bezier(.2,.8,.2,1)"}),vn.classList.add("pose")}).catch(()=>{}),Gs().includes(e.p)||yn(e.p)}We("#l-ferme").onclick=Ql;We("#l-avant").onclick=()=>$r(-1);We("#l-apres").onclick=()=>$r(1);{let i=null;vn.addEventListener("pointerdown",e=>{i=e.target.closest("button")?null:e.clientX}),vn.addEventListener("pointerup",e=>{if(i===null)return;let t=e.clientX-i;i=null,Math.abs(t)>40?$r(t<0?1:-1):Ql()})}var _u=new Sr,Dm=new Qt(new U(0,1,0),-7),Gl=new U,xu=new Ue;function Vl(i){if(xu.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),_u.setFromCamera(xu,an),!_u.ray.intersectPlane(Dm,Gl))return null;let e=Gl.x,t=Gl.z,n=Math.abs(t)<fi/2&&(e>=0?e<qt&&ne.k<Jt:e>-qt&&ne.k>0),s=n?2*ne.k+(e>=0?1:0):0,r=e>=0?e+Di:e+qt,a=t+fi/2,o=Math.abs(e)>qt-34,l=s&&!o?Bs(s).find(({r:c})=>r>c[0]&&r<c[0]+c[2]&&a>c[1]&&a<c[1]+c[3]):null;return{x:e,z:t,dedans:n,p:s,f:l,sens:e>=0?1:-1}}function vu(i){let e=null,t=26;return He.lieux.forEach(n=>{mi.copy(n.g.position).project(an);let s=Math.hypot((mi.x+1)/2*innerWidth-i.clientX,(1-mi.y)/2*innerHeight-i.clientY);s<t&&n.s>.5&&(t=s,e=n)}),e}var r1=We("#etiquette");function Os(i,e){if(r1.classList.toggle("vu",!!i),!i)return;r1.textContent=i;let t=r1.offsetWidth,n=e.clientX+18+t>innerWidth?e.clientX-t-14:e.clientX+18;r1.style.transform=`translate(${n}px,${e.clientY+18}px)`}var et=null;function Nm(){let i=We("#scene");i.addEventListener("pointerdown",s=>{if(s.button||!ne.pret)return;i.setPointerCapture(s.pointerId);let r=Vl(s);et={x:s.clientX,y:s.clientY,v:r,i:null,der:s.clientX,quand:performance.now(),vit:0}}),i.addEventListener("pointermove",s=>{if(pi.x=s.clientX/innerWidth*2-1,pi.y=s.clientY/innerHeight*2-1,!ne.pret||ne.loupe)return;if(ne.mode==="carte"){let l=vu(s),c=!l&&Vl(s)?.dedans;return i.style.cursor=l||c?"pointer":"",Os(s.pointerType!=="mouse"?"":l?l.etapes[0].n:c?"Retour au livre":"",s)}let r=Vl(s);if(!r)return;if(et){let l=s.clientX-et.x,c=performance.now(),h=Math.max(1,c-et.quand);if(et.vit=et.vit*.5+(s.clientX-et.der)/h*.5,et.der=s.clientX,et.quand=c,et.i===null&&Math.abs(l)>8&&Math.abs(l)>Math.abs(s.clientY-et.y)){et.sens=l<0?1:-1;let f=et.sens>0?ne.k:ne.k-1;ne.seul&&et.sens>0==(ne.page%2===0)||f<0||f>=Jt?et.i=-1:(et.i=f,et.x0=s.clientX,Os(),i.style.cursor="grabbing")}if(et.i>=0&&et.i!==null){let f=Math.min(innerWidth*.75,900),d=Un((et.x0-s.clientX)*et.sens/f,0,1);mt.saisir(et.i,et.sens>0?d:1-d,Un((et.v?.z??0)/148,-1,1)*.32*et.sens)}return}if(s.pointerType!=="mouse")return;let a=r.dedans&&!r.f&&(r.sens>0?ne.k<Jt:ne.k>0),o=ne.seul?-1:r.sens>0?ne.k:ne.k-1;r.dedans&&Math.abs(r.x)>qt-90&&!Dt?mt.soulever(o,r.sens*.035,Un(r.z/148,-1,1)*1.6*r.sens):mt.soulever(-1),i.style.cursor=r.f?"zoom-in":r.dedans||ne.k?"pointer":"",Os(r.f&&ne.k?"Agrandir":ne.k===0?r.dedans?"Ouvrir":"":r.sens>0?ne.k===Jt?"Carte":"Page suivante":"Page pr\xE9c\xE9dente",s),Nn=!0});let e=s=>{if(!et)return;let r=et;et=null,i.style.cursor="";let a=s.clientX-r.x,o=s.clientY-r.y;if(r.i!==null){let c=performance.now()-r.quand>90?0:-r.vit*r.sens;if(r.i<0){Math.abs(a)>40&&Qn(r.sens);return}let h=mt.feuilles[r.i],f=r.sens>0?h.t:1-h.t;mt.lacher(r.i),s.type!=="pointercancel"&&(f>.32||c>.6)?Qn(r.sens):(mt.tourner(ne.k),Nn=!0);return}if(s.type==="pointercancel"||Math.hypot(a,o)>10)return;if(ne.mode==="carte"){let c=vu(s);if(c){let h=c.etapes.filter(d=>d.photos.length),f=h.indexOf(Zl);$l(h[(f+1)%h.length]||null)}else r.v?.dedans&&qr();return}let l=r.v;if(l){if(ne.k===0){l.dedans&&Qn(1);return}if(l.f&&Gs().includes(l.p))return jl(l.f);Qn(ne.seul?s.clientX>innerWidth/2?1:-1:l.sens)}};i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",()=>{Os(),mt.soulever(-1),pi.x=pi.y=0});let t=0,n=0;addEventListener("wheel",s=>{if(s.target.closest("#trajet")||s.ctrlKey||!ne.pret)return;let r=performance.now();if(!(r<n)&&(t+=Math.abs(s.deltaY)>Math.abs(s.deltaX)?s.deltaY:s.deltaX,clearTimeout(i.r),i.r=setTimeout(()=>{t=0},160),Math.abs(t)>50)){let a=Math.sign(t);t=0,n=r+520,ne.loupe?$r(a):Qn(a)}},{passive:!0})}{let i=We("#apercu"),e=r=>{let a=wt.getBoundingClientRect();return Dn[Un(Math.floor((r.clientX-a.left)/a.width*63),0,62)]},t=!1,n=r=>{let a=e(r);return i.classList.add("vu"),i.firstChild.src=`img/s/${is(a.p)}.webp`,i.lastChild.textContent=`Page ${a.p}, ${a.l}`,i.style.transform=`translateX(${Un(r.clientX-84,8,innerWidth-176)}px)`,a};wt.addEventListener("pointerdown",r=>{ne.pret&&(t=!0,wt.setPointerCapture(r.pointerId),yn(n(r).p))}),wt.addEventListener("pointermove",r=>{if(ne.pret&&(t||r.pointerType==="mouse")){let a=n(r);t&&!Gs().includes(a.p)&&yn(a.p)}});let s=()=>{t=!1,i.classList.remove("vu")};wt.addEventListener("pointerup",s),wt.addEventListener("pointercancel",s),wt.addEventListener("pointerleave",()=>{t||s()})}addEventListener("keydown",i=>{if(!ne.pret||i.altKey||i.ctrlKey||i.metaKey)return;let e={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[i.key];if(ne.loupe){e?$r(e):i.key==="Escape"&&Ql();return}if(i.key==="Escape"&&ne.mode==="carte")return qr();if(e)i.preventDefault(),Qn(e);else if(i.key==="Home")yn(1);else if(i.key==="End")yn(48);else if(i.key.toLowerCase()==="c")ne.mode==="carte"?qr():Jr();else if(i.key.toLowerCase()==="f")Au();else if((i.key==="Enter"||i.key===" ")&&i.target.id==="scene"){let t=Gs().flatMap(Bs)[0];t&&ne.k&&!zs?jl(t):Qn(1)}});var Au=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});We("#b-plein").onclick=Au;document.addEventListener("fullscreenchange",()=>{We("#b-plein").textContent=document.fullscreenElement?"Quitter":"Plein \xE9cran"});We("#b-carte").onclick=()=>ne.mode==="carte"?qr():Jr();We("#accueil").onclick=()=>yn(1);addEventListener("hashchange",()=>{let i=location.hash.match(/^#p(\d+)$/);i&&yn(+i[1])});var yu=performance.now();function Ru(i){requestAnimationFrame(Ru);let e=Math.min(.1,(i-yu)/1e3);yu=i;let t=mt.avancer(i,e);mt.neuf&&(mt.neuf=!1,t=!0);let n=Dt?1:1-Math.exp(-Yr*e);for(let g in Et){let _=ks[g]-Et[g];Math.abs(_)>(g==="inc"||g==="az"?1e-4:.02)?(Et[g]+=_*n,t=!0):Et[g]=ks[g]}let s=1-Math.exp(-5*e);for(let[g,_]of[["x","dx"],["y","dy"]]){let M=pi[g]-pi[_];Math.abs(M)>.002&&(pi[_]+=M*s,t=!0)}for(let g of"rgb"){let _=a1[g]-es[g];Math.abs(_)>.0015&&(es[g]+=_*(Dt?1:1-Math.exp(-3.2*e)),t=!0)}if(ne.mode==="carte"){if(Ui){Ui.t+=e;let g=Un(Ui.t/9,0,1);He.montrer(g<1?g:1),Jl(),t=!0,g===1&&(Ui=null)}He.avancer(e,Zl)&&(t=!0)}if(t?(i-s1<200&&(Vr=i-s1>26?Vr+1:Math.max(0,Vr-1)),Vr>10&&Hr>1&&(Hr=Math.max(1,Math.min(Hr,ns())*.75),Vr=0),s1=i,Xl(Math.min(ns(),Hr))):Xr<ns()&&i-s1>160&&(Xl(ns()),Nn=!0),!t&&!Nn)return;Nn=!1,Im(),Ln.setClearColor(new Be().setRGB(es.r,es.g,es.b,Rt));let r=Mu(es)>.179,a=ne.mode==="carte"?1:0;He.op=(He.op??0)+(a-(He.op??0))*(Dt?1:1-Math.exp(-2.6*e)),Math.abs(a-He.op)>.004&&(Nn=!0),fu.set(r?0:16777215),He.encre(fu,.17+.83*He.op),He.route.material.opacity=Math.min(1,He.op*1.6),He.ombre.material.opacity=.14*He.op;let o=He.op>.03&&He.u>0;He.route.visible=He.ombre.visible=o&&He.route.geometry.instanceCount>0,He.lieux.forEach(g=>{g.g.visible=He.op>.5&&g.s>.01}),He.mobile.visible=He.op>.4&&He.u>0&&He.u<1;let l=0,c=0;for(let g of mt.feuilles)l=Math.max(l,g.t),c=Math.max(c,1-g.t);let h=-Di-(qt-Di)*l,f=qt*c,d=f-h;ts.position.set((h+f)/2+4,.3,6),ts.scale.set(d*256/188,fi*128/72,1),Ln.render(Qi,an),ne.mode==="carte"&&Lm()}function Cu(){let i=wt.offsetHeight,e=wt.offsetTop+We("footer").offsetTop,t=innerHeight/2+innerWidth*.12,n=Un(innerWidth*.075/i,1,8);wt.style.setProperty("--gros",n),wt.style.setProperty("--haut",t+i*n-(e+i)+"px")}async function Um(){Cu();try{Cm()}catch(a){console.warn("3D indisponible",a),zs=!0}let i=+(location.hash.match(/^#p(\d+)$/)?.[1]||1),e=0,t=()=>{e++;let a=Math.round(e/48*63);Hl.forEach((o,l)=>o.classList.toggle("la",l<a))};if(zs)return Fm(t);Pm(),Nm();let n=Array.from({length:48},(a,o)=>o+1),s=performance.now(),r=async()=>{for(let a;a=n.shift();)await mt.petite(a).catch(()=>{}),t()};await Promise.all([document.fonts.ready,mt.autour(Math.floor(Un(i,1,48)/2),0),...Array.from({length:6},r)]),await new Promise(a=>setTimeout(a,Dt?0:Math.max(300,1300-(performance.now()-s)))),ql(),Zr(),Object.assign(Et,ks,{d:ks.d*1.5,inc:.05,az:0}),Yr=2,requestAnimationFrame(Ru),requestAnimationFrame(()=>requestAnimationFrame(()=>{ei.classList.remove("charge"),Hl.forEach(a=>a.classList.remove("la")),ne.pret=!0,setTimeout(()=>i>1?yn(i):mt.autour(0),Dt?0:900)}))}function Fm(i){ne.seul=!0,We("#plat").hidden=!1,We("#b-carte").hidden=!0;let e=We("#plat img"),t=yn,n=()=>{e.src=`img/p/${is(ne.page)}.webp`,e.alt="Page "+ne.page};new MutationObserver(n).observe(wt,{attributes:!0,attributeFilter:["aria-valuenow"]}),We("#plat").onclick=s=>Qn(s.clientX>innerWidth/2?1:-1);for(let s=0;s<48;s++)i();ei.classList.remove("charge"),ne.pret=!0,n(),Zr(),Yl()}new URLSearchParams(location.search).has("essai")&&(window.__livre={etat:ne,vue:Et,vueBut:ks,aller:yn,suivant:Qn,ouvrirCarte:Jr,agrandir:jl,photos:Dn,get livre(){return mt},get carte(){return He},get rendu(){return Ln},get ratio(){return[Xr,Hr]}});Um();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
