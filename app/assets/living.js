(()=>{/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vc="160";var wd=0,$c=1,Td=2;var Ru=1,Mc=2,gi=3,si=0,qe=1,Mn=2;var zi=0,Qs=1,ri=2,Kc=3,Qc=4,Ed=5,ss=100,Ad=101,Cd=102,jc=103,th=104,Rd=200,Pd=201,Fd=202,Id=203,Il=204,Ll=205,Ld=206,Dd=207,Ud=208,Nd=209,Bd=210,Od=211,zd=212,kd=213,Vd=214,Gd=0,Hd=1,Wd=2,Qo=3,Xd=4,qd=5,Yd=6,Zd=7,Fa=0,Jd=1,$d=2,ki=0,Kd=1,Qd=2,jd=3,tf=4,ef=5,nf=6;var Pu=300,er=301,nr=302,Dl=303,Ul=304,Ia=306,Hi=1e3,Zn=1001,Nl=1002,$e=1003,eh=1004;var Ka=1005;var On=1006,sf=1007;var Wr=1008;var Vi=1009,rf=1010,of=1011,bc=1012,Fu=1013,Bi=1014,Oi=1015,Xr=1016,Iu=1017,Lu=1018,as=1020,af=1021,Jn=1023,lf=1024,cf=1025,ls=1026,ir=1027,Sc=1028,Du=1029,hf=1030,Uu=1031,Nu=1033,Qa=33776,ja=33777,tl=33778,el=33779,nh=35840,ih=35841,sh=35842,rh=35843,Bu=36196,oh=37492,ah=37496,lh=37808,ch=37809,hh=37810,uh=37811,dh=37812,fh=37813,ph=37814,mh=37815,gh=37816,_h=37817,yh=37818,xh=37819,vh=37820,Mh=37821,nl=36492,bh=36494,Sh=36495,uf=36283,wh=36284,Th=36285,Eh=36286;var jo=2300,ta=2301,il=2302,Ah=2400,Ch=2401,Rh=2402;var Ou=3e3,cs=3001,df=3200,ff=3201,co=0,pf=1,zn="",ke="srgb",xi="srgb-linear",wc="display-p3",La="display-p3-linear",ea="linear",Fe="srgb",na="rec709",ia="p3";var Cs=7680;var Ph=519,mf=512,gf=513,_f=514,zu=515,yf=516,xf=517,vf=518,Mf=519,Bl=35044;var Fh="300 es",Ol=1035,yi=2e3,sa=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,Or=Math.PI/180,qr=180/Math.PI;function ii(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function nn(n,t,e){return Math.max(t,Math.min(e,n))}function Tc(n,t){return(n%t+t)%t}function bf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Sf(n,t,e){return n!==t?(e-n)/(t-n):0}function zr(n,t,e){return(1-e)*n+e*t}function wf(n,t,e,i){return zr(n,t,1-Math.exp(-e*i))}function Tf(n,t=1){return t-Math.abs(Tc(n,t*2)-t)}function Ef(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Af(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Cf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Rf(n,t){return n+Math.random()*(t-n)}function Pf(n){return n*(.5-Math.random())}function Ff(n){n!==void 0&&(Ih=n);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function If(n){return n*Or}function Lf(n){return n*qr}function zl(n){return(n&n-1)===0&&n!==0}function Df(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ra(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uf(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Te(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ec={DEG2RAD:Or,RAD2DEG:qr,generateUUID:ii,clamp:nn,euclideanModulo:Tc,mapLinear:bf,inverseLerp:Sf,lerp:zr,damp:wf,pingpong:Tf,smoothstep:Ef,smootherstep:Af,randInt:Cf,randFloat:Rf,randFloatSpread:Pf,seededRandom:Ff,degToRad:If,radToDeg:Lf,isPowerOfTwo:zl,ceilPowerOfTwo:Df,floorPowerOfTwo:ra,setQuaternionFromProperEuler:Uf,normalize:Te,denormalize:ni},ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},de=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],b=s[7],I=s[2],P=s[5],F=s[8];return r[0]=a*x+o*y+l*I,r[3]=a*m+o*_+l*P,r[6]=a*p+o*b+l*F,r[1]=c*x+h*y+u*I,r[4]=c*m+h*_+u*P,r[7]=c*p+h*b+u*F,r[2]=d*x+f*y+g*I,r[5]=d*m+f*_+g*P,r[8]=d*p+f*b+g*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sl=new de;function ku(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Nf(){let n=oa("canvas");return n.style.display="block",n}var Lh={};function kr(n){n in Lh||(Lh[n]=!0,console.warn(n))}var Dh=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Uh=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),vo={[xi]:{transfer:ea,primaries:na,toReference:n=>n,fromReference:n=>n},[ke]:{transfer:Fe,primaries:na,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[La]:{transfer:ea,primaries:ia,toReference:n=>n.applyMatrix3(Uh),fromReference:n=>n.applyMatrix3(Dh)},[wc]:{transfer:Fe,primaries:ia,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Uh),fromReference:n=>n.applyMatrix3(Dh).convertLinearToSRGB()}},Bf=new Set([xi,La]),Ee={enabled:!0,_workingColorSpace:xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Bf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=vo[t].toReference,s=vo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return vo[n].primaries},getTransfer:function(n){return n===zn?ea:vo[n].transfer}};function js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,aa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rs===void 0&&(Rs=oa("canvas")),Rs.width=t.width,Rs.height=t.height;let i=Rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=js(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(js(e[i]/255)*255):e[i]=js(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=ii(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ol(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zf=0,Fn=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zn,s=Zn,r=On,a=Wr,o=Jn,l=Vi,c=n.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=ii(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===cs?ke:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hi:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hi:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ke?cs:Ou}set encoding(t){kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===cs?ke:zn}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Pu;Fn.DEFAULT_ANISOTROPY=1;var Ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(f+1)/2,I=(p+1)/2,P=(h+d)/4,F=(u+x)/4,q=(g+m)/4;return _>b&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=P/i,r=F/i):b>I?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=P/s,r=q/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=F/r,s=q/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Wi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===cs?ke:zn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends kl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vl=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),P=Math.atan2(I,p*y);m=Math.sin(m*P)/I,o=Math.sin(o*P)/I}let b=o*y;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+x*b,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(nn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new R,Nh=new un,Mi=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mo.copy(i.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),bo.subVectors(this.max,Cr),Ps.subVectors(t.a,Cr),Fs.subVectors(t.b,Cr),Is.subVectors(t.c,Cr),Ii.subVectors(Fs,Ps),Li.subVectors(Is,Fs),ji.subVectors(Ps,Is);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return!ll(e,Ps,Fs,Is,bo)||(e=[1,0,0,0,1,0,0,0,1],!ll(e,Ps,Fs,Is,bo))?!1:(So.crossVectors(Ii,Li),e=[So.x,So.y,So.z],ll(e,Ps,Fs,Is,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new R,new R,new R,new R,new R,new R,new R,new R],Xn=new R,Mo=new Mi,Ps=new R,Fs=new R,Is=new R,Ii=new R,Li=new R,ji=new R,Cr=new R,bo=new R,So=new R,ts=new R;function ll(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ts.fromArray(n,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kf=new Mi,Rr=new R,cl=new R,Xi=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(cl)),this.expandByPoint(Rr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},di=new R,hl=new R,wo=new R,Di=new R,ul=new R,To=new R,dl=new R,ha=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hl.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(hl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wo),o=Di.dot(this.direction),l=-Di.dot(wo),c=Di.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hl).addScaledVector(wo,d),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){ul.subVectors(e,t),To.subVectors(i,t),dl.crossVectors(ul,To);let a=this.direction.dot(dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);let l=o*this.direction.dot(To.crossVectors(Di,To));if(l<0)return null;let c=o*this.direction.dot(ul.cross(Di));if(c<0||l+c>a)return null;let h=-o*Di.dot(dl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),a=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Gf)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ui.crossVectors(i,Rn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ui.crossVectors(i,Rn)),Ui.normalize(),Eo.crossVectors(Rn,Ui),s[0]=Ui.x,s[4]=Eo.x,s[8]=Rn.x,s[1]=Ui.y,s[5]=Eo.y,s[9]=Rn.y,s[2]=Ui.z,s[6]=Eo.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],_=i[7],b=i[11],I=i[15],P=s[0],F=s[4],q=s[8],S=s[12],C=s[1],Y=s[5],it=s[9],ct=s[13],U=s[2],X=s[6],$=s[10],ut=s[14],ot=s[3],st=s[7],at=s[11],gt=s[15];return r[0]=a*P+o*C+l*U+c*ot,r[4]=a*F+o*Y+l*X+c*st,r[8]=a*q+o*it+l*$+c*at,r[12]=a*S+o*ct+l*ut+c*gt,r[1]=h*P+u*C+d*U+f*ot,r[5]=h*F+u*Y+d*X+f*st,r[9]=h*q+u*it+d*$+f*at,r[13]=h*S+u*ct+d*ut+f*gt,r[2]=g*P+x*C+m*U+p*ot,r[6]=g*F+x*Y+m*X+p*st,r[10]=g*q+x*it+m*$+p*at,r[14]=g*S+x*ct+m*ut+p*gt,r[3]=y*P+_*C+b*U+I*ot,r[7]=y*F+_*Y+b*X+I*st,r[11]=y*q+_*it+b*$+I*at,r[15]=y*S+_*ct+b*ut+I*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,b=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,I=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,P=e*y+i*_+s*b+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=y*F,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*F,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*F,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*F,t[4]=_*F,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*F,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*F,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*F,t[8]=b*F,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*F,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*F,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*F,t[12]=I*F,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*F,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*F,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,_=l*h,b=l*u,I=i.x,P=i.y,F=i.z;return s[0]=(1-(x+p))*I,s[1]=(f+b)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(f-b)*P,s[5]=(1-(d+p))*P,s[6]=(m+y)*P,s[7]=0,s[8]=(g+_)*F,s[9]=(m-y)*F,s[10]=(1-(d+x))*F,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ls.set(s[0],s[1],s[2]).length(),a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let c=1/r,h=1/a,u=1/o;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,e.setFromRotationMatrix(qn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=yi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===yi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===sa)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=yi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===yi)g=(a+r)*u,x=-2*u;else if(o===sa)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ls=new R,qn=new xe,Vf=new R(0,0,0),Gf=new R(1,1,1),Ui=new R,Eo=new R,Rn=new R,Bh=new xe,Oh=new un,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oh.setFromEuler(this),this.setFromQuaternion(Oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,zh=new R,Ds=new un,fi=new xe,Ao=new R,Pr=new R,Wf=new R,Xf=new un,kh=new R(1,0,0),Vh=new R(0,1,0),Gh=new R(0,0,1),qf={type:"added"},Yf={type:"removed"},ln=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new Kn,i=new un,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new de}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Vh,t)}rotateZ(t){return this.rotateOnAxis(Gh,t)}translateOnAxis(t,e){return zh.copy(t).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Vh,t)}translateZ(t){return this.translateOnAxis(Gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Pr,Ao,this.up):fi.lookAt(Ao,Pr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(fi),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(qf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ln.DEFAULT_UP=new R(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new R,pi=new R,fl=new R,mi=new R,Us=new R,Ns=new R,Hh=new R,pl=new R,ml=new R,gl=new R,Co=!1,os=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yn.subVectors(s,e),pi.subVectors(i,e),fl.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(pi),l=Yn.dot(fl),c=pi.dot(pi),h=pi.dot(fl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getUV(t,e,i,s,r,a,o,l){return Co===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Co=!0),this.getInterpolation(t,e,i,s,r,a,o,l)}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static isFrontFacing(t,e,i,s){return Yn.subVectors(i,e),pi.subVectors(t,e),Yn.cross(pi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Co===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Co=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,i),Ns.subVectors(r,i),pl.subVectors(t,i);let l=Us.dot(pl),c=Ns.dot(pl);if(l<=0&&c<=0)return e.copy(i);ml.subVectors(t,s);let h=Us.dot(ml),u=Ns.dot(ml);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Us,a);gl.subVectors(t,r);let f=Us.dot(gl),g=Ns.dot(gl);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ns,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Hh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Hh,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Us,a).addScaledVector(Ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function _l(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Tc(t,1),e=nn(e,0,1),i=nn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=rl(t.r),this.g=rl(t.g),this.b=rl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Ee.fromWorkingColorSpace(hn.copy(this),t),Math.round(nn(hn.r*255,0,255))*65536+Math.round(nn(hn.g*255,0,255))*256+Math.round(nn(hn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=ke){Ee.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Ro);let i=zr(Ni.h,Ro.h,e),s=zr(Ni.s,Ro.s,e),r=zr(Ni.l,Ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new qt;qt.NAMES=Vu;var Zf=0,kn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=Qs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Ll,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Il&&(i.blendSrc=this.blendSrc),this.blendDst!==Ll&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ae=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new R,Po=new ft,Re=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bl&&(t.usage=this.usage),t}};var da=class extends Re{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var fa=class extends Re{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends Re{constructor(t,e,i){super(new Float32Array(t),e,i)}};var Jf=0,Bn=new xe,yl=new ln,Bs=new R,Pn=new Mi,Fr=new Mi,en=new R,Be=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ku(t)?fa:da)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new de().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new he(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Pn.min,Fr.min),Pn.expandByPoint(en),en.addVectors(Pn.max,Fr.max),Pn.expandByPoint(en)):(Pn.expandByPoint(Fr.min),Pn.expandByPoint(Fr.max))}Pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)en.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(t,c),en.add(Bs)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let C=0;C<o;C++)c[C]=new R,h[C]=new R;let u=new R,d=new R,f=new R,g=new ft,x=new ft,m=new ft,p=new R,y=new R;function _(C,Y,it){u.fromArray(s,C*3),d.fromArray(s,Y*3),f.fromArray(s,it*3),g.fromArray(a,C*2),x.fromArray(a,Y*2),m.fromArray(a,it*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let ct=1/(x.x*m.y-m.x*x.y);isFinite(ct)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(ct),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(ct),c[C].add(p),c[Y].add(p),c[it].add(p),h[C].add(y),h[Y].add(y),h[it].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let C=0,Y=b.length;C<Y;++C){let it=b[C],ct=it.start,U=it.count;for(let X=ct,$=ct+U;X<$;X+=3)_(i[X+0],i[X+1],i[X+2])}let I=new R,P=new R,F=new R,q=new R;function S(C){F.fromArray(r,C*3),q.copy(F);let Y=c[C];I.copy(Y),I.sub(F.multiplyScalar(F.dot(Y))).normalize(),P.crossVectors(q,Y);let ct=P.dot(h[C])<0?-1:1;l[C*4]=I.x,l[C*4+1]=I.y,l[C*4+2]=I.z,l[C*4+3]=ct}for(let C=0,Y=b.length;C<Y;++C){let it=b[C],ct=it.start,U=it.count;for(let X=ct,$=ct+U;X<$;X+=3)S(i[X+0]),S(i[X+1]),S(i[X+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wh=new xe,es=new ha,Fo=new Xi,Xh=new R,Os=new R,zs=new R,ks=new R,xl=new R,Io=new R,Lo=new ft,Do=new ft,Uo=new ft,qh=new R,Yh=new R,Zh=new R,No=new R,Bo=new R,fe=class extends ln{constructor(t=new Be,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(xl.fromBufferAttribute(u,t),a?Io.addScaledVector(xl,h):Io.addScaledVector(xl.sub(e),h))}e.add(Io)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Fo.containsPoint(es.origin)===!1&&(es.intersectSphere(Fo,Xh)===null||es.origin.distanceToSquared(Xh)>(t.far-t.near)**2))&&(Wh.copy(r).invert(),es.copy(t.ray).applyMatrix4(Wh),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,I=_;b<I;b+=3){let P=o.getX(b),F=o.getX(b+1),q=o.getX(b+2);s=Oo(this,p,t,i,c,h,u,P,F,q),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);s=Oo(this,a,t,i,c,h,u,y,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,I=_;b<I;b+=3){let P=b,F=b+1,q=b+2;s=Oo(this,p,t,i,c,h,u,P,F,q),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,b=m+2;s=Oo(this,a,t,i,c,h,u,y,_,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function $f(n,t,e,i,s,r,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===si,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:n}}function Oo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Os),n.getVertexPosition(l,zs),n.getVertexPosition(c,ks);let h=$f(n,t,e,i,Os,zs,ks,No);if(h){s&&(Lo.fromBufferAttribute(s,o),Do.fromBufferAttribute(s,l),Uo.fromBufferAttribute(s,c),h.uv=os.getInterpolation(No,Os,zs,ks,Lo,Do,Uo,new ft)),r&&(Lo.fromBufferAttribute(r,o),Do.fromBufferAttribute(r,l),Uo.fromBufferAttribute(r,c),h.uv1=os.getInterpolation(No,Os,zs,ks,Lo,Do,Uo,new ft),h.uv2=h.uv1),a&&(qh.fromBufferAttribute(a,o),Yh.fromBufferAttribute(a,l),Zh.fromBufferAttribute(a,c),h.normal=os.getInterpolation(No,Os,zs,ks,qh,Yh,Zh,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};os.getNormal(Os,zs,ks,u.normal),h.face=u}return h}var Ke=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(x,m,p,y,_,b,I,P,F,q,S){let C=b/F,Y=I/q,it=b/2,ct=I/2,U=P/2,X=F+1,$=q+1,ut=0,ot=0,st=new R;for(let at=0;at<$;at++){let gt=at*Y-ct;for(let Rt=0;Rt<X;Rt++){let et=Rt*C-it;st[x]=et*y,st[m]=gt*_,st[p]=U,c.push(st.x,st.y,st.z),st[x]=0,st[m]=0,st[p]=P>0?1:-1,h.push(st.x,st.y,st.z),u.push(Rt/F),u.push(1-at/q),ut+=1}}for(let at=0;at<q;at++)for(let gt=0;gt<F;gt++){let Rt=d+gt+X*at,et=d+gt+X*(at+1),mt=d+(gt+1)+X*(at+1),Dt=d+(gt+1)+X*at;l.push(Rt,et,Dt),l.push(et,mt,Dt),ot+=6}o.addGroup(f,ot,S),f+=ot,d+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function gn(n){let t={};for(let e=0;e<n.length;e++){let i=sr(n[e]);for(let s in i)t[s]=i[s]}return t}function Kf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Gu(n){return n.getRenderTarget()===null?n.outputColorSpace:Ee.workingColorSpace}var Qf={clone:sr,merge:gn},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},an=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vs=-90,Gs=1,Gl=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Vs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new an(Vs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new an(Vs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new an(Vs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new an(Vs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new an(Vs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ma=class extends Fn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===cs?ke:zn),this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ke(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:zi});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===Wr&&(e.minFilter=On),new Gl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},vl=new R,ep=new R,np=new de,_i=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=vl.subVectors(i,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(vl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||np.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Xi,zo=new R,Yr=class{constructor(t=new _i,e=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],_=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,m-f,b-p).normalize(),i[1].setComponents(l+r,d+c,m+f,b+p).normalize(),i[2].setComponents(l+a,d+h,m+g,b+y).normalize(),i[3].setComponents(l-a,d-h,m-g,b-y).normalize(),i[4].setComponents(l-o,d-u,m-x,b-_).normalize(),e===yi)i[5].setComponents(l+o,d+u,m+x,b+_).normalize();else if(e===sa)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ip(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var _n=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let _=0;_<c;_++){let b=_*u-r;g.push(b,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let _=y+c*p,b=y+c*(p+1),I=y+1+c*(p+1),P=y+1+c*p;f.push(_,b,P),f.push(b,I,P)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ap=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Np=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,sm=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,xm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,g0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,x0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,M0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,S0=`#define NORMAL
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
}`,w0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T0=`#define PHONG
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
}`,E0=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,A0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,R0=`#define TOON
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
}`,P0=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,F0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,L0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,N0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,le={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:dp,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:_p,bumpmap_pars_fragment:yp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:bp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:Ep,common:Ap,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Fp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Lp,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Np,envmap_common_pars_fragment:Bp,envmap_pars_fragment:Op,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Kp,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Hp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:$p,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphcolor_vertex:_m,morphnormal_vertex:ym,morphtarget_pars_vertex:xm,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Pm,opaque_fragment:Fm,packing:Im,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Nm,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Vm,shadowmask_pars_fragment:Gm,skinbase_vertex:Hm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:$m,transmission_fragment:Km,transmission_pars_fragment:Qm,uv_pars_fragment:jm,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:_0,meshbasic_frag:y0,meshlambert_vert:x0,meshlambert_frag:v0,meshmatcap_vert:M0,meshmatcap_frag:b0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:T0,meshphong_frag:E0,meshphysical_vert:A0,meshphysical_frag:C0,meshtoon_vert:R0,meshtoon_frag:P0,points_vert:F0,points_frag:I0,shadow_vert:L0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},Ct={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ei={basic:{uniforms:gn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:gn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:gn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:gn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:gn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:gn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:gn([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:gn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:gn([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:gn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:gn([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:gn([Ct.common,Ct.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:gn([Ct.lights,Ct.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ei.physical={uniforms:gn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ko={r:0,b:0,g:0};function B0(n,t,e,i,s,r,a){let o=new qt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let y=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ia)?(h===void 0&&(h=new fe(new Ke(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:sr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Fe,(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new fe(new _n(2,2),new bi({name:"BackgroundMaterial",uniforms:sr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(ko,Gu(n)),i.buffers.color.setClear(ko.r,ko.g,ko.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function O0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(U,X,$,ut,ot){let st=!1;if(a){let at=x(ut,$,X);c!==at&&(c=at,f(c.object)),st=p(U,ut,$,ot),st&&y(U,ut,$,ot)}else{let at=X.wireframe===!0;(c.geometry!==ut.id||c.program!==$.id||c.wireframe!==at)&&(c.geometry=ut.id,c.program=$.id,c.wireframe=at,st=!0)}ot!==null&&e.update(ot,n.ELEMENT_ARRAY_BUFFER),(st||h)&&(h=!1,q(U,X,$,ut),ot!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ot).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,X,$){let ut=$.wireframe===!0,ot=o[U.id];ot===void 0&&(ot={},o[U.id]=ot);let st=ot[X.id];st===void 0&&(st={},ot[X.id]=st);let at=st[ut];return at===void 0&&(at=m(d()),st[ut]=at),at}function m(U){let X=[],$=[],ut=[];for(let ot=0;ot<s;ot++)X[ot]=0,$[ot]=0,ut[ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:ut,object:U,attributes:{},index:null}}function p(U,X,$,ut){let ot=c.attributes,st=X.attributes,at=0,gt=$.getAttributes();for(let Rt in gt)if(gt[Rt].location>=0){let mt=ot[Rt],Dt=st[Rt];if(Dt===void 0&&(Rt==="instanceMatrix"&&U.instanceMatrix&&(Dt=U.instanceMatrix),Rt==="instanceColor"&&U.instanceColor&&(Dt=U.instanceColor)),mt===void 0||mt.attribute!==Dt||Dt&&mt.data!==Dt.data)return!0;at++}return c.attributesNum!==at||c.index!==ut}function y(U,X,$,ut){let ot={},st=X.attributes,at=0,gt=$.getAttributes();for(let Rt in gt)if(gt[Rt].location>=0){let mt=st[Rt];mt===void 0&&(Rt==="instanceMatrix"&&U.instanceMatrix&&(mt=U.instanceMatrix),Rt==="instanceColor"&&U.instanceColor&&(mt=U.instanceColor));let Dt={};Dt.attribute=mt,mt&&mt.data&&(Dt.data=mt.data),ot[Rt]=Dt,at++}c.attributes=ot,c.attributesNum=at,c.index=ut}function _(){let U=c.newAttributes;for(let X=0,$=U.length;X<$;X++)U[X]=0}function b(U){I(U,0)}function I(U,X){let $=c.newAttributes,ut=c.enabledAttributes,ot=c.attributeDivisors;$[U]=1,ut[U]===0&&(n.enableVertexAttribArray(U),ut[U]=1),ot[U]!==X&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,X),ot[U]=X)}function P(){let U=c.newAttributes,X=c.enabledAttributes;for(let $=0,ut=X.length;$<ut;$++)X[$]!==U[$]&&(n.disableVertexAttribArray($),X[$]=0)}function F(U,X,$,ut,ot,st,at){at===!0?n.vertexAttribIPointer(U,X,$,ot,st):n.vertexAttribPointer(U,X,$,ut,ot,st)}function q(U,X,$,ut){if(i.isWebGL2===!1&&(U.isInstancedMesh||ut.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let ot=ut.attributes,st=$.getAttributes(),at=X.defaultAttributeValues;for(let gt in st){let Rt=st[gt];if(Rt.location>=0){let et=ot[gt];if(et===void 0&&(gt==="instanceMatrix"&&U.instanceMatrix&&(et=U.instanceMatrix),gt==="instanceColor"&&U.instanceColor&&(et=U.instanceColor)),et!==void 0){let mt=et.normalized,Dt=et.itemSize,Ot=e.get(et);if(Ot===void 0)continue;let Nt=Ot.buffer,E=Ot.type,N=Ot.bytesPerElement,O=i.isWebGL2===!0&&(E===n.INT||E===n.UNSIGNED_INT||et.gpuType===Fu);if(et.isInterleavedBufferAttribute){let k=et.data,v=k.stride,B=et.offset;if(k.isInstancedInterleavedBuffer){for(let L=0;L<Rt.locationSize;L++)I(Rt.location+L,k.meshPerAttribute);U.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let L=0;L<Rt.locationSize;L++)b(Rt.location+L);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let L=0;L<Rt.locationSize;L++)F(Rt.location+L,Dt/Rt.locationSize,E,mt,v*N,(B+Dt/Rt.locationSize*L)*N,O)}else{if(et.isInstancedBufferAttribute){for(let k=0;k<Rt.locationSize;k++)I(Rt.location+k,et.meshPerAttribute);U.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let k=0;k<Rt.locationSize;k++)b(Rt.location+k);n.bindBuffer(n.ARRAY_BUFFER,Nt);for(let k=0;k<Rt.locationSize;k++)F(Rt.location+k,Dt/Rt.locationSize,E,mt,Dt*N,Dt/Rt.locationSize*k*N,O)}}else if(at!==void 0){let mt=at[gt];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(Rt.location,mt);break;case 3:n.vertexAttrib3fv(Rt.location,mt);break;case 4:n.vertexAttrib4fv(Rt.location,mt);break;default:n.vertexAttrib1fv(Rt.location,mt)}}}}P()}function S(){it();for(let U in o){let X=o[U];for(let $ in X){let ut=X[$];for(let ot in ut)g(ut[ot].object),delete ut[ot];delete X[$]}delete o[U]}}function C(U){if(o[U.id]===void 0)return;let X=o[U.id];for(let $ in X){let ut=X[$];for(let ot in ut)g(ut[ot].object),delete ut[ot];delete X[$]}delete o[U.id]}function Y(U){for(let X in o){let $=o[X];if($[U.id]===void 0)continue;let ut=$[U.id];for(let ot in ut)g(ut[ot].object),delete ut[ot];delete $[U.id]}}function it(){ct(),h=!0,c!==l&&(c=l,f(c.object))}function ct(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:it,resetDefaultState:ct,dispose:S,releaseStatesOfGeometry:C,releaseStatesOfProgram:Y,initAttributes:_,enableAttribute:b,disableUnusedAttributes:P}}function z0(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function k0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let F=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(F){if(F==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,b=a||t.has("OES_texture_float"),I=_&&b,P=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:I,maxSamples:P}}function V0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new _i,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,_=y*4,b=p.clippingState||null;l.value=b,b=h(g,d,_,f);for(let I=0;I!==_;++I)b[I]=e[I];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==x;++_,b+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function G0(n){let t=new WeakMap;function e(a,o){return o===Dl?a.mapping=er:o===Ul&&(a.mapping=nr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Dl||o===Ul)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Hl(l.height/2);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ga=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Js=4,Jh=[.125,.215,.35,.446,.526,.582],rs=20,Ml=new ga,$h=new qt,bl=null,Sl=0,wl=0,is=(1+Math.sqrt(5))/2,Hs=1/is,Kh=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,is,Hs),new R(0,is,-Hs),new R(Hs,0,is),new R(-Hs,0,is),new R(is,Hs,0),new R(-is,Hs,0)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bl,Sl,wl),t.scissorTest=!1,Vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),wl=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:On,minFilter:On,generateMipmaps:!1,type:Xr,format:Jn,colorSpace:xi,depthBuffer:!1},s=Qh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H0(r)),this._blurMaterial=W0(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,i,s){let o=new an(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($h),h.toneMapping=ki,h.autoClear=!1;let f=new Ae({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new fe(new Ke,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy($h),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Vo(s,y*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Vo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ml)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kh[(s-1)%Kh.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*rs-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):rs;m>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let p=[],y=0;for(let F=0;F<rs;++F){let q=F/x,S=Math.exp(-q*q/2);p.push(S),F===0?y+=S:F<m&&(y+=2*S)}for(let F=0;F<p.length;F++)p[F]=p[F]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let b=this._sizeLods[s],I=3*b*(s>_-Js?s-_+Js:0),P=4*(this._cubeSize-b);Vo(e,I,P,3*b,2*b),l.setRenderTarget(e),l.render(u,Ml)}};function H0(n){let t=[],e=[],i=[],s=n,r=n-Js+1+Jh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Js?l=Jh[a-n+Js-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let P=0;P<f;P++){let F=P%3*2/3-1,q=P>2?0:-1,S=[F,q,0,F+2/3,q,0,F+2/3,q+1,0,F,q,0,F+2/3,q+1,0,F,q+1,0];y.set(S,x*g*P),_.set(d,m*g*P);let C=[P,P,P,P,P,P];b.set(C,p*g*P)}let I=new Be;I.setAttribute("position",new Re(y,x)),I.setAttribute("uv",new Re(_,m)),I.setAttribute("faceIndex",new Re(b,p)),t.push(I),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qh(n,t,e){let i=new vi(n,t,e);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function W0(n,t,e){let i=new Float32Array(rs),s=new R(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function jh(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ac(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function tu(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Ac(){return`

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
	`}function X0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Dl||l===Ul,h=l===er||l===nr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new rr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new rr(n));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Y0(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,b=y.length;_<b;_+=3){let I=y[_+0],P=y[_+1],F=y[_+2];d.push(I,P,P,F,F,I)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,b=y.length/3-1;_<b;_+=3){let I=_+0,P=_+1,F=_+2;d.push(I,P,P,F,F,I)}}else return;let m=new(ku(d)?fa:da)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Z0(n,t,e,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,o,f*l),e.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,x),e.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function J0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function $0(n,t){return n[0]-t[0]}function K0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Q0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new Ue,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let U=function(){it.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],F=h.morphAttributes.color||[],q=0;y===!0&&(q=1),_===!0&&(q=2),b===!0&&(q=3);let S=h.attributes.position.count*q,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let Y=new Float32Array(S*C*4*g),it=new ca(Y,S,C,g);it.type=Oi,it.needsUpdate=!0;let ct=q*4;for(let X=0;X<g;X++){let $=I[X],ut=P[X],ot=F[X],st=S*C*4*X;for(let at=0;at<$.count;at++){let gt=at*ct;y===!0&&(a.fromBufferAttribute($,at),Y[st+gt+0]=a.x,Y[st+gt+1]=a.y,Y[st+gt+2]=a.z,Y[st+gt+3]=0),_===!0&&(a.fromBufferAttribute(ut,at),Y[st+gt+4]=a.x,Y[st+gt+5]=a.y,Y[st+gt+6]=a.z,Y[st+gt+7]=0),b===!0&&(a.fromBufferAttribute(ot,at),Y[st+gt+8]=a.x,Y[st+gt+9]=a.y,Y[st+gt+10]=a.z,Y[st+gt+11]=ot.itemSize===4?a.w:1)}}x={count:g,texture:it,size:new ft(S,C)},r.set(h,x),h.addEventListener("dispose",U)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<f;_++){let b=g[_];b[0]=_,b[1]=d[_]}g.sort(K0);for(let _=0;_<8;_++)_<f&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort($0);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let b=o[_],I=b[0],P=b[1];I!==Number.MAX_SAFE_INTEGER&&P?(x&&h.getAttribute("morphTarget"+_)!==x[I]&&h.setAttribute("morphTarget"+_,x[I]),m&&h.getAttribute("morphNormal"+_)!==m[I]&&h.setAttribute("morphNormal"+_,m[I]),s[_]=P,p+=P):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function j0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var _a=class extends Fn{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:ls,h!==ls&&h!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ls&&(i=Bi),i===void 0&&h===ir&&(i=as),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=l!==void 0?l:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wu=new Fn,Xu=new _a(1,1);Xu.compareFunction=zu;var qu=new ca,Yu=new Vl,Zu=new ma,eu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function fr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Da(n,t){let e=nu[t];e===void 0&&(e=new Int32Array(t),nu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function sg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;ru.set(i),n.uniformMatrix2fv(this.addr,!1,ru),je(e,i)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;su.set(i),n.uniformMatrix3fv(this.addr,!1,su),je(e,i)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,i))return;iu.set(i),n.uniformMatrix4fv(this.addr,!1,iu),je(e,i)}}function ag(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Xu:Wu;e.setTexture2D(t||r,s)}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yu,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Zu,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||qu,s)}function xg(n){switch(n){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return og;case 5124:case 35670:return ag;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function vg(n,t){n.uniform1fv(this.addr,t)}function Mg(n,t){let e=fr(t,this.size,2);n.uniform2fv(this.addr,e)}function bg(n,t){let e=fr(t,this.size,3);n.uniform3fv(this.addr,e)}function Sg(n,t){let e=fr(t,this.size,4);n.uniform4fv(this.addr,e)}function wg(n,t){let e=fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tg(n,t){let e=fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Eg(n,t){let e=fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ag(n,t){n.uniform1iv(this.addr,t)}function Cg(n,t){n.uniform2iv(this.addr,t)}function Rg(n,t){n.uniform3iv(this.addr,t)}function Pg(n,t){n.uniform4iv(this.addr,t)}function Fg(n,t){n.uniform1uiv(this.addr,t)}function Ig(n,t){n.uniform2uiv(this.addr,t)}function Lg(n,t){n.uniform3uiv(this.addr,t)}function Dg(n,t){n.uniform4uiv(this.addr,t)}function Ug(n,t,e){let i=this.cache,s=t.length,r=Da(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Wu,r[a])}function Ng(n,t,e){let i=this.cache,s=t.length,r=Da(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function Bg(n,t,e){let i=this.cache,s=t.length,r=Da(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Zu,r[a])}function Og(n,t,e){let i=this.cache,s=t.length,r=Da(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qu,r[a])}function zg(n){switch(n){case 5126:return vg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Cg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Fg;case 36294:return Ig;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Ng;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}var Wl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xg(e.type)}},Xl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Tl=/(\w+)(\])?(\[|\.)?/g;function ou(n,t){n.seq.push(t),n.map[t.id]=t}function kg(n,t,e){let i=n.name,s=i.length;for(Tl.lastIndex=0;;){let r=Tl.exec(i),a=Tl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ou(e,c===void 0?new Wl(o,n,t):new Xl(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ql(o),ou(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);kg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function au(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Vg=37297,Gg=0;function Hg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Wg(n){let t=Ee.getPrimaries(Ee.workingColorSpace),e=Ee.getPrimaries(n),i;switch(t===e?i="":t===ia&&e===na?i="LinearDisplayP3ToLinearSRGB":t===na&&e===ia&&(i="LinearSRGBToLinearDisplayP3"),n){case xi:case La:return[i,"LinearTransferOETF"];case ke:case wc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function lu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hg(n.getShaderSource(t),a)}else return s}function Xg(n,t){let e=Wg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function qg(n,t){let e;switch(t){case Kd:e="Linear";break;case Qd:e="Reinhard";break;case jd:e="OptimizedCineon";break;case tf:e="ACESFilmic";break;case nf:e="AgX";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Yg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function Zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($s).join(`
`)}function Jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $g(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function $s(n){return n!==""}function cu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(n){return n.replace(Kg,jg)}var Qg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function jg(n,t){let e=le[t];if(e===void 0){let i=Qg.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yl(e)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(n){return n.replace(t1,e1)}function e1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function du(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function i1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case Ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function r1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fa:t="ENVMAP_BLENDING_MULTIPLY";break;case Jd:t="ENVMAP_BLENDING_MIX";break;case $d:t="ENVMAP_BLENDING_ADD";break}return t}function o1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function a1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=n1(e),c=i1(e),h=s1(e),u=r1(e),d=o1(e),f=e.isWebGL2?"":Yg(e),g=Zg(e),x=Jg(r),m=s.createProgram(),p,y,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($s).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($s).join(`
`),y.length>0&&(y+=`
`)):(p=[du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),y=[f,du(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?le.tonemapping_pars_fragment:"",e.toneMapping!==ki?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($s).join(`
`)),a=Yl(a),a=cu(a,e),a=hu(a,e),o=Yl(o),o=cu(o,e),o=hu(o,e),a=uu(a),o=uu(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=_+p+a,I=_+y+o,P=au(s,s.VERTEX_SHADER,b),F=au(s,s.FRAGMENT_SHADER,I);s.attachShader(m,P),s.attachShader(m,F),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function q(it){if(n.debug.checkShaderErrors){let ct=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(F).trim(),$=!0,ut=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,P,F);else{let ot=lu(s,P,"vertex"),st=lu(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+ct+`
`+ot+`
`+st)}else ct!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ct):(U===""||X==="")&&(ut=!1);ut&&(it.diagnostics={runnable:$,programLog:ct,vertexShader:{log:U,prefix:p},fragmentShader:{log:X,prefix:y}})}s.deleteShader(P),s.deleteShader(F),S=new tr(s,m),C=$g(s,m)}let S;this.getUniforms=function(){return S===void 0&&q(this),S};let C;this.getAttributes=function(){return C===void 0&&q(this),C};let Y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=s.getProgramParameter(m,Vg)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=F,this}var l1=0,Zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jl(t),e.set(t,i)),i}},Jl=class{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}};function c1(n,t,e,i,s,r,a){let o=new ua,l=new Zl,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return S===0?"uv":`uv${S}`}function m(S,C,Y,it,ct){let U=it.fog,X=ct.geometry,$=S.isMeshStandardMaterial?it.environment:null,ut=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),ot=ut&&ut.mapping===Ia?ut.image.height:null,st=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=at!==void 0?at.length:0,Rt=0;X.morphAttributes.position!==void 0&&(Rt=1),X.morphAttributes.normal!==void 0&&(Rt=2),X.morphAttributes.color!==void 0&&(Rt=3);let et,mt,Dt,Ot;if(st){let Ve=ei[st];et=Ve.vertexShader,mt=Ve.fragmentShader}else et=S.vertexShader,mt=S.fragmentShader,l.update(S),Dt=l.getVertexShaderID(S),Ot=l.getFragmentShaderID(S);let Nt=n.getRenderTarget(),E=ct.isInstancedMesh===!0,N=ct.isBatchedMesh===!0,O=!!S.map,k=!!S.matcap,v=!!ut,B=!!S.aoMap,L=!!S.lightMap,nt=!!S.bumpMap,G=!!S.normalMap,Mt=!!S.displacementMap,yt=!!S.emissiveMap,T=!!S.metalnessMap,M=!!S.roughnessMap,H=S.anisotropy>0,K=S.clearcoat>0,dt=S.iridescence>0,pt=S.sheen>0,Ut=S.transmission>0,bt=H&&!!S.anisotropyMap,Pt=K&&!!S.clearcoatMap,Xt=K&&!!S.clearcoatNormalMap,ne=K&&!!S.clearcoatRoughnessMap,ht=dt&&!!S.iridescenceMap,pe=dt&&!!S.iridescenceThicknessMap,Zt=pt&&!!S.sheenColorMap,te=pt&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Bt=!!S.specularColorMap,ie=!!S.specularIntensityMap,ue=Ut&&!!S.transmissionMap,Me=Ut&&!!S.thicknessMap,Jt=!!S.gradientMap,St=!!S.alphaMap,z=S.alphaTest>0,Ft=!!S.alphaHash,It=!!S.extensions,Yt=!!X.attributes.uv1,Ht=!!X.attributes.uv2,ce=!!X.attributes.uv3,be=ki;return S.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(be=n.toneMapping),{isWebGL2:h,shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:mt,defines:S.defines,customVertexShaderID:Dt,customFragmentShaderID:Ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:N,instancing:E,instancingColor:E&&ct.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:xi,map:O,matcap:k,envMap:v,envMapMode:v&&ut.mapping,envMapCubeUVHeight:ot,aoMap:B,lightMap:L,bumpMap:nt,normalMap:G,displacementMap:d&&Mt,emissiveMap:yt,normalMapObjectSpace:G&&S.normalMapType===pf,normalMapTangentSpace:G&&S.normalMapType===co,metalnessMap:T,roughnessMap:M,anisotropy:H,anisotropyMap:bt,clearcoat:K,clearcoatMap:Pt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ne,iridescence:dt,iridescenceMap:ht,iridescenceThicknessMap:pe,sheen:pt,sheenColorMap:Zt,sheenRoughnessMap:te,specularMap:Gt,specularColorMap:Bt,specularIntensityMap:ie,transmission:Ut,transmissionMap:ue,thicknessMap:Me,gradientMap:Jt,opaque:S.transparent===!1&&S.blending===Qs,alphaMap:St,alphaTest:z,alphaHash:Ft,combine:S.combine,mapUv:O&&x(S.map.channel),aoMapUv:B&&x(S.aoMap.channel),lightMapUv:L&&x(S.lightMap.channel),bumpMapUv:nt&&x(S.bumpMap.channel),normalMapUv:G&&x(S.normalMap.channel),displacementMapUv:Mt&&x(S.displacementMap.channel),emissiveMapUv:yt&&x(S.emissiveMap.channel),metalnessMapUv:T&&x(S.metalnessMap.channel),roughnessMapUv:M&&x(S.roughnessMap.channel),anisotropyMapUv:bt&&x(S.anisotropyMap.channel),clearcoatMapUv:Pt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(S.sheenRoughnessMap.channel),specularMapUv:Gt&&x(S.specularMap.channel),specularColorMapUv:Bt&&x(S.specularColorMap.channel),specularIntensityMapUv:ie&&x(S.specularIntensityMap.channel),transmissionMapUv:ue&&x(S.transmissionMap.channel),thicknessMapUv:Me&&x(S.thicknessMap.channel),alphaMapUv:St&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(G||H),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,vertexUv1s:Yt,vertexUv2s:Ht,vertexUv3s:ce,pointsUvs:ct.isPoints===!0&&!!X.attributes.uv&&(O||St),fog:!!U,useFog:S.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ct.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Rt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&Y.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,useLegacyLights:n._useLegacyLights,decodeVideoTexture:O&&S.map.isVideoTexture===!0&&Ee.getTransfer(S.map.colorSpace)===Fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===qe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:It&&S.extensions.derivatives===!0,extensionFragDepth:It&&S.extensions.fragDepth===!0,extensionDrawBuffers:It&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:It&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:It&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(let Y in S.defines)C.push(Y),C.push(S.defines[Y]);return S.isRawShaderMaterial===!1&&(y(C,S),_(C,S),C.push(n.outputColorSpace)),C.push(S.customProgramCacheKey),C.join()}function y(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapCubeUVHeight),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.morphAttributeCount),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbes),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function _(S,C){o.disableAll(),C.isWebGL2&&o.enable(0),C.supportsVertexTextures&&o.enable(1),C.instancing&&o.enable(2),C.instancingColor&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),S.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.skinning&&o.enable(4),C.morphTargets&&o.enable(5),C.morphNormals&&o.enable(6),C.morphColors&&o.enable(7),C.premultipliedAlpha&&o.enable(8),C.shadowMapEnabled&&o.enable(9),C.useLegacyLights&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function b(S){let C=g[S.type],Y;if(C){let it=ei[C];Y=Qf.clone(it.uniforms)}else Y=S.uniforms;return Y}function I(S,C){let Y;for(let it=0,ct=c.length;it<ct;it++){let U=c[it];if(U.cacheKey===C){Y=U,++Y.usedTimes;break}}return Y===void 0&&(Y=new a1(n,C,S,r),c.push(Y)),Y}function P(S){if(--S.usedTimes===0){let C=c.indexOf(S);c[C]=c[c.length-1],c.pop(),S.destroy()}}function F(S){l.remove(S)}function q(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:I,releaseProgram:P,releaseShaderCache:F,programs:c,dispose:q}}function h1(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function u1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||u1),i.length>1&&i.sort(d||fu),s.length>1&&s.sort(d||fu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function d1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new pu,n.set(i,[a])):s>=r.length?(a=new pu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function f1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new qt};break;case"SpotLight":e={position:new R,direction:new R,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function p1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var m1=0;function g1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _1(n,t){let e=new f1,i=p1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,a=new xe,o=new xe;function l(h,u){let d=0,f=0,g=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let x=0,m=0,p=0,y=0,_=0,b=0,I=0,P=0,F=0,q=0,S=0;h.sort(g1);let C=u===!0?Math.PI:1;for(let it=0,ct=h.length;it<ct;it++){let U=h[it],X=U.color,$=U.intensity,ut=U.distance,ot=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=X.r*$*C,f+=X.g*$*C,g+=X.b*$*C;else if(U.isLightProbe){for(let st=0;st<9;st++)s.probe[st].addScaledVector(U.sh.coefficients[st],$);S++}else if(U.isDirectionalLight){let st=e.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity*C),U.castShadow){let at=U.shadow,gt=i.get(U);gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize=at.mapSize,s.directionalShadow[x]=gt,s.directionalShadowMap[x]=ot,s.directionalShadowMatrix[x]=U.shadow.matrix,b++}s.directional[x]=st,x++}else if(U.isSpotLight){let st=e.get(U);st.position.setFromMatrixPosition(U.matrixWorld),st.color.copy(X).multiplyScalar($*C),st.distance=ut,st.coneCos=Math.cos(U.angle),st.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),st.decay=U.decay,s.spot[p]=st;let at=U.shadow;if(U.map&&(s.spotLightMap[F]=U.map,F++,at.updateMatrices(U),U.castShadow&&q++),s.spotLightMatrix[p]=at.matrix,U.castShadow){let gt=i.get(U);gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize=at.mapSize,s.spotShadow[p]=gt,s.spotShadowMap[p]=ot,P++}p++}else if(U.isRectAreaLight){let st=e.get(U);st.color.copy(X).multiplyScalar($),st.halfWidth.set(U.width*.5,0,0),st.halfHeight.set(0,U.height*.5,0),s.rectArea[y]=st,y++}else if(U.isPointLight){let st=e.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity*C),st.distance=U.distance,st.decay=U.decay,U.castShadow){let at=U.shadow,gt=i.get(U);gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize=at.mapSize,gt.shadowCameraNear=at.camera.near,gt.shadowCameraFar=at.camera.far,s.pointShadow[m]=gt,s.pointShadowMap[m]=ot,s.pointShadowMatrix[m]=U.shadow.matrix,I++}s.point[m]=st,m++}else if(U.isHemisphereLight){let st=e.get(U);st.skyColor.copy(U.color).multiplyScalar($*C),st.groundColor.copy(U.groundColor).multiplyScalar($*C),s.hemi[_]=st,_++}}y>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_FLOAT_1,s.rectAreaLTC2=Ct.LTC_FLOAT_2):(s.rectAreaLTC1=Ct.LTC_HALF_1,s.rectAreaLTC2=Ct.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_FLOAT_1,s.rectAreaLTC2=Ct.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ct.LTC_HALF_1,s.rectAreaLTC2=Ct.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let Y=s.hash;(Y.directionalLength!==x||Y.pointLength!==m||Y.spotLength!==p||Y.rectAreaLength!==y||Y.hemiLength!==_||Y.numDirectionalShadows!==b||Y.numPointShadows!==I||Y.numSpotShadows!==P||Y.numSpotMaps!==F||Y.numLightProbes!==S)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=P+F-q,s.spotLightMap.length=F,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=S,Y.directionalLength=x,Y.pointLength=m,Y.spotLength=p,Y.rectAreaLength=y,Y.hemiLength=_,Y.numDirectionalShadows=b,Y.numPointShadows=I,Y.numSpotShadows=P,Y.numSpotMaps=F,Y.numLightProbes=S,s.version=m1++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,_=h.length;y<_;y++){let b=h[y];if(b.isDirectionalLight){let I=s.directional[d];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),d++}else if(b.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let I=s.rectArea[x];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let I=s.point[f];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let I=s.hemi[m];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function mu(n,t){let e=new _1(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function y1(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new mu(n,t),e.set(r,[l])):a>=o.length?(l=new mu(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var $l=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`;function M1(n,t,e){let i=new Yr,s=new ft,r=new ft,a=new Ue,o=new $l({depthPacking:ff}),l=new Kl,c={},h=e.maxTextureSize,u={[si]:qe,[qe]:si,[Mn]:Mn},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(P,F,q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let S=n.getRenderTarget(),C=n.getActiveCubeFace(),Y=n.getActiveMipmapLevel(),it=n.state;it.setBlending(zi),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let ct=p!==gi&&this.type===gi,U=p===gi&&this.type!==gi;for(let X=0,$=P.length;X<$;X++){let ut=P[X],ot=ut.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let st=ot.getFrameExtents();if(s.multiply(st),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,ot.mapSize.y=r.y)),ot.map===null||ct===!0||U===!0){let gt=this.type!==gi?{minFilter:$e,magFilter:$e}:{};ot.map!==null&&ot.map.dispose(),ot.map=new vi(s.x,s.y,gt),ot.map.texture.name=ut.name+".shadowMap",ot.camera.updateProjectionMatrix()}n.setRenderTarget(ot.map),n.clear();let at=ot.getViewportCount();for(let gt=0;gt<at;gt++){let Rt=ot.getViewport(gt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),it.viewport(a),ot.updateMatrices(ut,gt),i=ot.getFrustum(),b(F,q,ot.camera,ut,this.type)}ot.isPointLightShadow!==!0&&this.type===gi&&y(ot,q),ot.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,C,Y)};function y(P,F){let q=t.update(x);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new vi(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(F,null,q,d,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(F,null,q,f,x,null)}function _(P,F,q,S){let C=null,Y=q.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(Y!==void 0)C=Y;else if(C=q.isPointLight===!0?l:o,n.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let it=C.uuid,ct=F.uuid,U=c[it];U===void 0&&(U={},c[it]=U);let X=U[ct];X===void 0&&(X=C.clone(),U[ct]=X,F.addEventListener("dispose",I)),C=X}if(C.visible=F.visible,C.wireframe=F.wireframe,S===gi?C.side=F.shadowSide!==null?F.shadowSide:F.side:C.side=F.shadowSide!==null?F.shadowSide:u[F.side],C.alphaMap=F.alphaMap,C.alphaTest=F.alphaTest,C.map=F.map,C.clipShadows=F.clipShadows,C.clippingPlanes=F.clippingPlanes,C.clipIntersection=F.clipIntersection,C.displacementMap=F.displacementMap,C.displacementScale=F.displacementScale,C.displacementBias=F.displacementBias,C.wireframeLinewidth=F.wireframeLinewidth,C.linewidth=F.linewidth,q.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let it=n.properties.get(C);it.light=q}return C}function b(P,F,q,S,C){if(P.visible===!1)return;if(P.layers.test(F.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&C===gi)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld);let ct=t.update(P),U=P.material;if(Array.isArray(U)){let X=ct.groups;for(let $=0,ut=X.length;$<ut;$++){let ot=X[$],st=U[ot.materialIndex];if(st&&st.visible){let at=_(P,st,S,C);P.onBeforeShadow(n,P,F,q,ct,at,ot),n.renderBufferDirect(q,null,ct,at,P,ot),P.onAfterShadow(n,P,F,q,ct,at,ot)}}}else if(U.visible){let X=_(P,U,S,C);P.onBeforeShadow(n,P,F,q,ct,X,null),n.renderBufferDirect(q,null,ct,X,P,null),P.onAfterShadow(n,P,F,q,ct,X,null)}}let it=P.children;for(let ct=0,U=it.length;ct<U;ct++)b(it[ct],F,q,S,C)}function I(P){P.target.removeEventListener("dispose",I);for(let q in c){let S=c[q],C=P.target.uuid;C in S&&(S[C].dispose(),delete S[C])}}}function b1(n,t,e){let i=e.isWebGL2;function s(){let z=!1,Ft=new Ue,It=null,Yt=new Ue(0,0,0,0);return{setMask:function(Ht){It!==Ht&&!z&&(n.colorMask(Ht,Ht,Ht,Ht),It=Ht)},setLocked:function(Ht){z=Ht},setClear:function(Ht,ce,be,$t,Ve){Ve===!0&&(Ht*=$t,ce*=$t,be*=$t),Ft.set(Ht,ce,be,$t),Yt.equals(Ft)===!1&&(n.clearColor(Ht,ce,be,$t),Yt.copy(Ft))},reset:function(){z=!1,It=null,Yt.set(-1,0,0,0)}}}function r(){let z=!1,Ft=null,It=null,Yt=null;return{setTest:function(Ht){Ht?N(n.DEPTH_TEST):O(n.DEPTH_TEST)},setMask:function(Ht){Ft!==Ht&&!z&&(n.depthMask(Ht),Ft=Ht)},setFunc:function(Ht){if(It!==Ht){switch(Ht){case Gd:n.depthFunc(n.NEVER);break;case Hd:n.depthFunc(n.ALWAYS);break;case Wd:n.depthFunc(n.LESS);break;case Qo:n.depthFunc(n.LEQUAL);break;case Xd:n.depthFunc(n.EQUAL);break;case qd:n.depthFunc(n.GEQUAL);break;case Yd:n.depthFunc(n.GREATER);break;case Zd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=Ht}},setLocked:function(Ht){z=Ht},setClear:function(Ht){Yt!==Ht&&(n.clearDepth(Ht),Yt=Ht)},reset:function(){z=!1,Ft=null,It=null,Yt=null}}}function a(){let z=!1,Ft=null,It=null,Yt=null,Ht=null,ce=null,be=null,$t=null,Ve=null;return{setTest:function(re){z||(re?N(n.STENCIL_TEST):O(n.STENCIL_TEST))},setMask:function(re){Ft!==re&&!z&&(n.stencilMask(re),Ft=re)},setFunc:function(re,ze,Dn){(It!==re||Yt!==ze||Ht!==Dn)&&(n.stencilFunc(re,ze,Dn),It=re,Yt=ze,Ht=Dn)},setOp:function(re,ze,Dn){(ce!==re||be!==ze||$t!==Dn)&&(n.stencilOp(re,ze,Dn),ce=re,be=ze,$t=Dn)},setLocked:function(re){z=re},setClear:function(re){Ve!==re&&(n.clearStencil(re),Ve=re)},reset:function(){z=!1,Ft=null,It=null,Yt=null,Ht=null,ce=null,be=null,$t=null,Ve=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,_=null,b=null,I=null,P=null,F=null,q=null,S=new qt(0,0,0),C=0,Y=!1,it=null,ct=null,U=null,X=null,$=null,ut=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ot=!1,st=0,at=n.getParameter(n.VERSION);at.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(at)[1]),ot=st>=1):at.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),ot=st>=2);let gt=null,Rt={},et=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),Dt=new Ue().fromArray(et),Ot=new Ue().fromArray(mt);function Nt(z,Ft,It,Yt){let Ht=new Uint8Array(4),ce=n.createTexture();n.bindTexture(z,ce),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<It;be++)i&&(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)?n.texImage3D(Ft,0,n.RGBA,1,1,Yt,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(Ft+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return ce}let E={};E[n.TEXTURE_2D]=Nt(n.TEXTURE_2D,n.TEXTURE_2D,1),E[n.TEXTURE_CUBE_MAP]=Nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(E[n.TEXTURE_2D_ARRAY]=Nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),E[n.TEXTURE_3D]=Nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),N(n.DEPTH_TEST),l.setFunc(Qo),yt(!1),T($c),N(n.CULL_FACE),G(zi);function N(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function O(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function k(z,Ft){return f[z]!==Ft?(n.bindFramebuffer(z,Ft),f[z]=Ft,i&&(z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ft),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ft)),!0):!1}function v(z,Ft){let It=x,Yt=!1;if(z)if(It=g.get(Ft),It===void 0&&(It=[],g.set(Ft,It)),z.isWebGLMultipleRenderTargets){let Ht=z.texture;if(It.length!==Ht.length||It[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,be=Ht.length;ce<be;ce++)It[ce]=n.COLOR_ATTACHMENT0+ce;It.length=Ht.length,Yt=!0}}else It[0]!==n.COLOR_ATTACHMENT0&&(It[0]=n.COLOR_ATTACHMENT0,Yt=!0);else It[0]!==n.BACK&&(It[0]=n.BACK,Yt=!0);Yt&&(e.isWebGL2?n.drawBuffers(It):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(It))}function B(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let L={[ss]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Cd]:n.FUNC_REVERSE_SUBTRACT};if(i)L[jc]=n.MIN,L[th]=n.MAX;else{let z=t.get("EXT_blend_minmax");z!==null&&(L[jc]=z.MIN_EXT,L[th]=z.MAX_EXT)}let nt={[Rd]:n.ZERO,[Pd]:n.ONE,[Fd]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[Bd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[Id]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Dd]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[zd]:n.ONE_MINUS_CONSTANT_COLOR,[kd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function G(z,Ft,It,Yt,Ht,ce,be,$t,Ve,re){if(z===zi){p===!0&&(O(n.BLEND),p=!1);return}if(p===!1&&(N(n.BLEND),p=!0),z!==Ed){if(z!==y||re!==Y){if((_!==ss||P!==ss)&&(n.blendEquation(n.FUNC_ADD),_=ss,P=ss),re)switch(z){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ri:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,I=null,F=null,q=null,S.set(0,0,0),C=0,y=z,Y=re}return}Ht=Ht||Ft,ce=ce||It,be=be||Yt,(Ft!==_||Ht!==P)&&(n.blendEquationSeparate(L[Ft],L[Ht]),_=Ft,P=Ht),(It!==b||Yt!==I||ce!==F||be!==q)&&(n.blendFuncSeparate(nt[It],nt[Yt],nt[ce],nt[be]),b=It,I=Yt,F=ce,q=be),($t.equals(S)===!1||Ve!==C)&&(n.blendColor($t.r,$t.g,$t.b,Ve),S.copy($t),C=Ve),y=z,Y=!1}function Mt(z,Ft){z.side===Mn?O(n.CULL_FACE):N(n.CULL_FACE);let It=z.side===qe;Ft&&(It=!It),yt(It),z.blending===Qs&&z.transparent===!1?G(zi):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);let Yt=z.stencilWrite;c.setTest(Yt),Yt&&(c.setMask(z.stencilWriteMask),c.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),c.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),H(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):O(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(z){it!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),it=z)}function T(z){z!==wd?(N(n.CULL_FACE),z!==ct&&(z===$c?n.cullFace(n.BACK):z===Td?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):O(n.CULL_FACE),ct=z}function M(z){z!==U&&(ot&&n.lineWidth(z),U=z)}function H(z,Ft,It){z?(N(n.POLYGON_OFFSET_FILL),(X!==Ft||$!==It)&&(n.polygonOffset(Ft,It),X=Ft,$=It)):O(n.POLYGON_OFFSET_FILL)}function K(z){z?N(n.SCISSOR_TEST):O(n.SCISSOR_TEST)}function dt(z){z===void 0&&(z=n.TEXTURE0+ut-1),gt!==z&&(n.activeTexture(z),gt=z)}function pt(z,Ft,It){It===void 0&&(gt===null?It=n.TEXTURE0+ut-1:It=gt);let Yt=Rt[It];Yt===void 0&&(Yt={type:void 0,texture:void 0},Rt[It]=Yt),(Yt.type!==z||Yt.texture!==Ft)&&(gt!==It&&(n.activeTexture(It),gt=It),n.bindTexture(z,Ft||E[z]),Yt.type=z,Yt.texture=Ft)}function Ut(){let z=Rt[gt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function bt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Gt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(z){Dt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Dt.copy(z))}function ue(z){Ot.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Ot.copy(z))}function Me(z,Ft){let It=u.get(Ft);It===void 0&&(It=new WeakMap,u.set(Ft,It));let Yt=It.get(z);Yt===void 0&&(Yt=n.getUniformBlockIndex(Ft,z.name),It.set(z,Yt))}function Jt(z,Ft){let Yt=u.get(Ft).get(z);h.get(Ft)!==Yt&&(n.uniformBlockBinding(Ft,Yt,z.__bindingPointIndex),h.set(Ft,Yt))}function St(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},gt=null,Rt={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,_=null,b=null,I=null,P=null,F=null,q=null,S=new qt(0,0,0),C=0,Y=!1,it=null,ct=null,U=null,X=null,$=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Ot.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:N,disable:O,bindFramebuffer:k,drawBuffers:v,useProgram:B,setBlending:G,setMaterial:Mt,setFlipSided:yt,setCullFace:T,setLineWidth:M,setPolygonOffset:H,setScissorTest:K,activeTexture:dt,bindTexture:pt,unbindTexture:Ut,compressedTexImage2D:bt,compressedTexImage3D:Pt,texImage2D:Gt,texImage3D:Bt,updateUBOMapping:Me,uniformBlockBinding:Jt,texStorage2D:Zt,texStorage3D:te,texSubImage2D:Xt,texSubImage3D:ne,compressedTexSubImage2D:ht,compressedTexSubImage3D:pe,scissor:ie,viewport:ue,reset:St}}function S1(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return f?new OffscreenCanvas(T,M):oa("canvas")}function x(T,M,H,K){let dt=1;if((T.width>K||T.height>K)&&(dt=K/Math.max(T.width,T.height)),dt<1||M===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let pt=M?ra:Math.floor,Ut=pt(dt*T.width),bt=pt(dt*T.height);u===void 0&&(u=g(Ut,bt));let Pt=H?g(Ut,bt):u;return Pt.width=Ut,Pt.height=bt,Pt.getContext("2d").drawImage(T,0,0,Ut,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ut+"x"+bt+")."),Pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return zl(T.width)&&zl(T.height)}function p(T){return o?!1:T.wrapS!==Zn||T.wrapT!==Zn||T.minFilter!==$e&&T.minFilter!==On}function y(T,M){return T.generateMipmaps&&M&&T.minFilter!==$e&&T.minFilter!==On}function _(T){n.generateMipmap(T)}function b(T,M,H,K,dt=!1){if(o===!1)return M;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt=M;if(M===n.RED&&(H===n.FLOAT&&(pt=n.R32F),H===n.HALF_FLOAT&&(pt=n.R16F),H===n.UNSIGNED_BYTE&&(pt=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(pt=n.R8UI),H===n.UNSIGNED_SHORT&&(pt=n.R16UI),H===n.UNSIGNED_INT&&(pt=n.R32UI),H===n.BYTE&&(pt=n.R8I),H===n.SHORT&&(pt=n.R16I),H===n.INT&&(pt=n.R32I)),M===n.RG&&(H===n.FLOAT&&(pt=n.RG32F),H===n.HALF_FLOAT&&(pt=n.RG16F),H===n.UNSIGNED_BYTE&&(pt=n.RG8)),M===n.RGBA){let Ut=dt?ea:Ee.getTransfer(K);H===n.FLOAT&&(pt=n.RGBA32F),H===n.HALF_FLOAT&&(pt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(pt=Ut===Fe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function I(T,M,H){return y(T,H)===!0||T.isFramebufferTexture&&T.minFilter!==$e&&T.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){return T===$e||T===eh||T===Ka?n.NEAREST:n.LINEAR}function F(T){let M=T.target;M.removeEventListener("dispose",F),S(M),M.isVideoTexture&&h.delete(M)}function q(T){let M=T.target;M.removeEventListener("dispose",q),Y(M)}function S(T){let M=i.get(T);if(M.__webglInit===void 0)return;let H=T.source,K=d.get(H);if(K){let dt=K[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&C(T),Object.keys(K).length===0&&d.delete(H)}i.remove(T)}function C(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let H=T.source,K=d.get(H);delete K[M.__cacheKey],a.memory.textures--}function Y(T){let M=T.texture,H=i.get(T),K=i.get(M);if(K.__webglTexture!==void 0&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(H.__webglFramebuffer[dt]))for(let pt=0;pt<H.__webglFramebuffer[dt].length;pt++)n.deleteFramebuffer(H.__webglFramebuffer[dt][pt]);else n.deleteFramebuffer(H.__webglFramebuffer[dt]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[dt])}else{if(Array.isArray(H.__webglFramebuffer))for(let dt=0;dt<H.__webglFramebuffer.length;dt++)n.deleteFramebuffer(H.__webglFramebuffer[dt]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let dt=0;dt<H.__webglColorRenderbuffer.length;dt++)H.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[dt]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let dt=0,pt=M.length;dt<pt;dt++){let Ut=i.get(M[dt]);Ut.__webglTexture&&(n.deleteTexture(Ut.__webglTexture),a.memory.textures--),i.remove(M[dt])}i.remove(M),i.remove(T)}let it=0;function ct(){it=0}function U(){let T=it;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),it+=1,T}function X(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function $(T,M){let H=i.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(H,T,M);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function ut(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Dt(H,T,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function ot(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Dt(H,T,M);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function st(T,M){let H=i.get(T);if(T.version>0&&H.__version!==T.version){Ot(H,T,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let at={[Hi]:n.REPEAT,[Zn]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},gt={[$e]:n.NEAREST,[eh]:n.NEAREST_MIPMAP_NEAREST,[Ka]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[sf]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},Rt={[mf]:n.NEVER,[Mf]:n.ALWAYS,[gf]:n.LESS,[zu]:n.LEQUAL,[_f]:n.EQUAL,[vf]:n.GEQUAL,[yf]:n.GREATER,[xf]:n.NOTEQUAL};function et(T,M,H){if(H?(n.texParameteri(T,n.TEXTURE_WRAP_S,at[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,at[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,at[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,gt[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,gt[M.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==Zn||M.wrapT!==Zn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,P(M.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,P(M.minFilter)),M.minFilter!==$e&&M.minFilter!==On&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let K=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===$e||M.minFilter!==Ka&&M.minFilter!==Wr||M.type===Oi&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===Xr&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(T,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function mt(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",F));let K=M.source,dt=d.get(K);dt===void 0&&(dt={},d.set(K,dt));let pt=X(M);if(pt!==T.__cacheKey){dt[pt]===void 0&&(dt[pt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),dt[pt].usedTimes++;let Ut=dt[T.__cacheKey];Ut!==void 0&&(dt[T.__cacheKey].usedTimes--,Ut.usedTimes===0&&C(M)),T.__cacheKey=pt,T.__webglTexture=dt[pt].texture}return H}function Dt(T,M,H){let K=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=n.TEXTURE_3D);let dt=mt(T,M),pt=M.source;e.bindTexture(K,T.__webglTexture,n.TEXTURE0+H);let Ut=i.get(pt);if(pt.version!==Ut.__version||dt===!0){e.activeTexture(n.TEXTURE0+H);let bt=Ee.getPrimaries(Ee.workingColorSpace),Pt=M.colorSpace===zn?null:Ee.getPrimaries(M.colorSpace),Xt=M.colorSpace===zn||bt===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ne=p(M)&&m(M.image)===!1,ht=x(M.image,ne,!1,s.maxTextureSize);ht=yt(M,ht);let pe=m(ht)||o,Zt=r.convert(M.format,M.colorSpace),te=r.convert(M.type),Gt=b(M.internalFormat,Zt,te,M.colorSpace,M.isVideoTexture);et(K,M,pe);let Bt,ie=M.mipmaps,ue=o&&M.isVideoTexture!==!0&&Gt!==Bu,Me=Ut.__version===void 0||dt===!0,Jt=I(M,ht,pe);if(M.isDepthTexture)Gt=n.DEPTH_COMPONENT,o?M.type===Oi?Gt=n.DEPTH_COMPONENT32F:M.type===Bi?Gt=n.DEPTH_COMPONENT24:M.type===as?Gt=n.DEPTH24_STENCIL8:Gt=n.DEPTH_COMPONENT16:M.type===Oi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===ls&&Gt===n.DEPTH_COMPONENT&&M.type!==bc&&M.type!==Bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Bi,te=r.convert(M.type)),M.format===ir&&Gt===n.DEPTH_COMPONENT&&(Gt=n.DEPTH_STENCIL,M.type!==as&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=as,te=r.convert(M.type))),Me&&(ue?e.texStorage2D(n.TEXTURE_2D,1,Gt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Zt,te,null));else if(M.isDataTexture)if(ie.length>0&&pe){ue&&Me&&e.texStorage2D(n.TEXTURE_2D,Jt,Gt,ie[0].width,ie[0].height);for(let St=0,z=ie.length;St<z;St++)Bt=ie[St],ue?e.texSubImage2D(n.TEXTURE_2D,St,0,0,Bt.width,Bt.height,Zt,te,Bt.data):e.texImage2D(n.TEXTURE_2D,St,Gt,Bt.width,Bt.height,0,Zt,te,Bt.data);M.generateMipmaps=!1}else ue?(Me&&e.texStorage2D(n.TEXTURE_2D,Jt,Gt,ht.width,ht.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,Zt,te,ht.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Zt,te,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ue&&Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,Gt,ie[0].width,ie[0].height,ht.depth);for(let St=0,z=ie.length;St<z;St++)Bt=ie[St],M.format!==Jn?Zt!==null?ue?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,Bt.width,Bt.height,ht.depth,Zt,Bt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,Gt,Bt.width,Bt.height,ht.depth,0,Bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,Bt.width,Bt.height,ht.depth,Zt,te,Bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,Gt,Bt.width,Bt.height,ht.depth,0,Zt,te,Bt.data)}else{ue&&Me&&e.texStorage2D(n.TEXTURE_2D,Jt,Gt,ie[0].width,ie[0].height);for(let St=0,z=ie.length;St<z;St++)Bt=ie[St],M.format!==Jn?Zt!==null?ue?e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,Bt.width,Bt.height,Zt,Bt.data):e.compressedTexImage2D(n.TEXTURE_2D,St,Gt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?e.texSubImage2D(n.TEXTURE_2D,St,0,0,Bt.width,Bt.height,Zt,te,Bt.data):e.texImage2D(n.TEXTURE_2D,St,Gt,Bt.width,Bt.height,0,Zt,te,Bt.data)}else if(M.isDataArrayTexture)ue?(Me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,Gt,ht.width,ht.height,ht.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Zt,te,ht.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,ht.width,ht.height,ht.depth,0,Zt,te,ht.data);else if(M.isData3DTexture)ue?(Me&&e.texStorage3D(n.TEXTURE_3D,Jt,Gt,ht.width,ht.height,ht.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Zt,te,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,ht.width,ht.height,ht.depth,0,Zt,te,ht.data);else if(M.isFramebufferTexture){if(Me)if(ue)e.texStorage2D(n.TEXTURE_2D,Jt,Gt,ht.width,ht.height);else{let St=ht.width,z=ht.height;for(let Ft=0;Ft<Jt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,Gt,St,z,0,Zt,te,null),St>>=1,z>>=1}}else if(ie.length>0&&pe){ue&&Me&&e.texStorage2D(n.TEXTURE_2D,Jt,Gt,ie[0].width,ie[0].height);for(let St=0,z=ie.length;St<z;St++)Bt=ie[St],ue?e.texSubImage2D(n.TEXTURE_2D,St,0,0,Zt,te,Bt):e.texImage2D(n.TEXTURE_2D,St,Gt,Zt,te,Bt);M.generateMipmaps=!1}else ue?(Me&&e.texStorage2D(n.TEXTURE_2D,Jt,Gt,ht.width,ht.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Zt,te,ht)):e.texImage2D(n.TEXTURE_2D,0,Gt,Zt,te,ht);y(M,pe)&&_(K),Ut.__version=pt.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ot(T,M,H){if(M.image.length!==6)return;let K=mt(T,M),dt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);let pt=i.get(dt);if(dt.version!==pt.__version||K===!0){e.activeTexture(n.TEXTURE0+H);let Ut=Ee.getPrimaries(Ee.workingColorSpace),bt=M.colorSpace===zn?null:Ee.getPrimaries(M.colorSpace),Pt=M.colorSpace===zn||Ut===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Xt=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,ht=[];for(let St=0;St<6;St++)!Xt&&!ne?ht[St]=x(M.image[St],!1,!0,s.maxCubemapSize):ht[St]=ne?M.image[St].image:M.image[St],ht[St]=yt(M,ht[St]);let pe=ht[0],Zt=m(pe)||o,te=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),Bt=b(M.internalFormat,te,Gt,M.colorSpace),ie=o&&M.isVideoTexture!==!0,ue=pt.__version===void 0||K===!0,Me=I(M,pe,Zt);et(n.TEXTURE_CUBE_MAP,M,Zt);let Jt;if(Xt){ie&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Bt,pe.width,pe.height);for(let St=0;St<6;St++){Jt=ht[St].mipmaps;for(let z=0;z<Jt.length;z++){let Ft=Jt[z];M.format!==Jn?te!==null?ie?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z,0,0,Ft.width,Ft.height,te,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z,Bt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z,0,0,Ft.width,Ft.height,te,Gt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z,Bt,Ft.width,Ft.height,0,te,Gt,Ft.data)}}}else{Jt=M.mipmaps,ie&&ue&&(Jt.length>0&&Me++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Bt,ht[0].width,ht[0].height));for(let St=0;St<6;St++)if(ne){ie?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ht[St].width,ht[St].height,te,Gt,ht[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Bt,ht[St].width,ht[St].height,0,te,Gt,ht[St].data);for(let z=0;z<Jt.length;z++){let It=Jt[z].image[St].image;ie?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z+1,0,0,It.width,It.height,te,Gt,It.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z+1,Bt,It.width,It.height,0,te,Gt,It.data)}}else{ie?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,te,Gt,ht[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Bt,te,Gt,ht[St]);for(let z=0;z<Jt.length;z++){let Ft=Jt[z];ie?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z+1,0,0,te,Gt,Ft.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,z+1,Bt,te,Gt,Ft.image[St])}}}y(M,Zt)&&_(n.TEXTURE_CUBE_MAP),pt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Nt(T,M,H,K,dt,pt){let Ut=r.convert(H.format,H.colorSpace),bt=r.convert(H.type),Pt=b(H.internalFormat,Ut,bt,H.colorSpace);if(!i.get(M).__hasExternalTextures){let ne=Math.max(1,M.width>>pt),ht=Math.max(1,M.height>>pt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,pt,Pt,ne,ht,M.depth,0,Ut,bt,null):e.texImage2D(dt,pt,Pt,ne,ht,0,Ut,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),G(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,dt,i.get(H).__webglTexture,0,nt(M)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,dt,i.get(H).__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function E(T,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let K=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||G(M)){let dt=M.depthTexture;dt&&dt.isDepthTexture&&(dt.type===Oi?K=n.DEPTH_COMPONENT32F:dt.type===Bi&&(K=n.DEPTH_COMPONENT24));let pt=nt(M);G(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,K,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,K,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let K=nt(M);H&&G(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,K,n.DEPTH24_STENCIL8,M.width,M.height):G(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let K=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let dt=0;dt<K.length;dt++){let pt=K[dt],Ut=r.convert(pt.format,pt.colorSpace),bt=r.convert(pt.type),Pt=b(pt.internalFormat,Ut,bt,pt.colorSpace),Xt=nt(M);H&&G(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Pt,M.width,M.height):G(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt,Pt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function N(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);let K=i.get(M.depthTexture).__webglTexture,dt=nt(M);if(M.depthTexture.format===ls)G(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(M.depthTexture.format===ir)G(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function O(T){let M=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");N(M.__webglFramebuffer,T)}else if(H){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]=n.createRenderbuffer(),E(M.__webglDepthbuffer[K],T,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),E(M.__webglDepthbuffer,T,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function k(T,M,H){let K=i.get(T);M!==void 0&&Nt(K.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&O(T)}function v(T){let M=T.texture,H=i.get(T),K=i.get(M);T.addEventListener("dispose",q),T.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=M.version,a.memory.textures++);let dt=T.isWebGLCubeRenderTarget===!0,pt=T.isWebGLMultipleRenderTargets===!0,Ut=m(T)||o;if(dt){H.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(o&&M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[bt]=[];for(let Pt=0;Pt<M.mipmaps.length;Pt++)H.__webglFramebuffer[bt][Pt]=n.createFramebuffer()}else H.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let bt=0;bt<M.mipmaps.length;bt++)H.__webglFramebuffer[bt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(pt)if(s.drawBuffers){let bt=T.texture;for(let Pt=0,Xt=bt.length;Pt<Xt;Pt++){let ne=i.get(bt[Pt]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&G(T)===!1){let bt=pt?M:[M];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Pt=0;Pt<bt.length;Pt++){let Xt=bt[Pt];H.__webglColorRenderbuffer[Pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Pt]);let ne=r.convert(Xt.format,Xt.colorSpace),ht=r.convert(Xt.type),pe=b(Xt.internalFormat,ne,ht,Xt.colorSpace,T.isXRRenderTarget===!0),Zt=nt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,pe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,H.__webglColorRenderbuffer[Pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),E(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),et(n.TEXTURE_CUBE_MAP,M,Ut);for(let bt=0;bt<6;bt++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Nt(H.__webglFramebuffer[bt][Pt],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Pt);else Nt(H.__webglFramebuffer[bt],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);y(M,Ut)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){let bt=T.texture;for(let Pt=0,Xt=bt.length;Pt<Xt;Pt++){let ne=bt[Pt],ht=i.get(ne);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),et(n.TEXTURE_2D,ne,Ut),Nt(H.__webglFramebuffer,T,ne,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,0),y(ne,Ut)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?bt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(bt,K.__webglTexture),et(bt,M,Ut),o&&M.mipmaps&&M.mipmaps.length>0)for(let Pt=0;Pt<M.mipmaps.length;Pt++)Nt(H.__webglFramebuffer[Pt],T,M,n.COLOR_ATTACHMENT0,bt,Pt);else Nt(H.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,bt,0);y(M,Ut)&&_(bt),e.unbindTexture()}T.depthBuffer&&O(T)}function B(T){let M=m(T)||o,H=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let K=0,dt=H.length;K<dt;K++){let pt=H[K];if(y(pt,M)){let Ut=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,bt=i.get(pt).__webglTexture;e.bindTexture(Ut,bt),_(Ut),e.unbindTexture()}}}function L(T){if(o&&T.samples>0&&G(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],H=T.width,K=T.height,dt=n.COLOR_BUFFER_BIT,pt=[],Ut=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(T),Pt=T.isWebGLMultipleRenderTargets===!0;if(Pt)for(let Xt=0;Xt<M.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Xt=0;Xt<M.length;Xt++){pt.push(n.COLOR_ATTACHMENT0+Xt),T.depthBuffer&&pt.push(Ut);let ne=bt.__ignoreDepthValues!==void 0?bt.__ignoreDepthValues:!1;if(ne===!1&&(T.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),Pt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Xt]),ne===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ut]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ut])),Pt){let ht=i.get(M[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,H,K,0,0,H,K,dt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,pt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pt)for(let Xt=0;Xt<M.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[Xt]);let ne=i.get(M[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}}function nt(T){return Math.min(s.maxSamples,T.samples)}function G(T){let M=i.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Mt(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function yt(T,M){let H=T.colorSpace,K=T.format,dt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ol||H!==xi&&H!==zn&&(Ee.getTransfer(H)===Fe?o===!1?t.has("EXT_sRGB")===!0&&K===Jn?(T.format=Ol,T.minFilter=On,T.generateMipmaps=!1):M=aa.sRGBToLinear(M):(K!==Jn||dt!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}this.allocateTextureUnit=U,this.resetTextureUnits=ct,this.setTexture2D=$,this.setTexture2DArray=ut,this.setTexture3D=ot,this.setTextureCube=st,this.rebindTextures=k,this.setupRenderTarget=v,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=G}function w1(n,t,e){let i=e.isWebGL2;function s(r,a=zn){let o,l=Ee.getTransfer(a);if(r===Vi)return n.UNSIGNED_BYTE;if(r===Iu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Lu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===rf)return n.BYTE;if(r===of)return n.SHORT;if(r===bc)return n.UNSIGNED_SHORT;if(r===Fu)return n.INT;if(r===Bi)return n.UNSIGNED_INT;if(r===Oi)return n.FLOAT;if(r===Xr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===af)return n.ALPHA;if(r===Jn)return n.RGBA;if(r===lf)return n.LUMINANCE;if(r===cf)return n.LUMINANCE_ALPHA;if(r===ls)return n.DEPTH_COMPONENT;if(r===ir)return n.DEPTH_STENCIL;if(r===Ol)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Sc)return n.RED;if(r===Du)return n.RED_INTEGER;if(r===hf)return n.RG;if(r===Uu)return n.RG_INTEGER;if(r===Nu)return n.RGBA_INTEGER;if(r===Qa||r===ja||r===tl||r===el)if(l===Fe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Qa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===el)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Qa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ja)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===el)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nh||r===ih||r===sh||r===rh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===nh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ih)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Bu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===oh||r===ah)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===oh)return l===Fe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ah)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lh||r===ch||r===hh||r===uh||r===dh||r===fh||r===ph||r===mh||r===gh||r===_h||r===yh||r===xh||r===vh||r===Mh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===lh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ch)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===fh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ph)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_h)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===yh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mh)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nl||r===bh||r===Sh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===nl)return l===Fe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===bh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uf||r===wh||r===Th||r===Eh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===nl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Th)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Eh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===as?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ql=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$n=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},T1={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new $n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},jl=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=e.getContextAttributes(),m=null,p=null,y=[],_=[],b=new ft,I=null,P=new an;P.layers.enable(1),P.viewport=new Ue;let F=new an;F.layers.enable(2),F.viewport=new Ue;let q=[P,F],S=new Ql;S.layers.enable(1),S.layers.enable(2);let C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let mt=y[et];return mt===void 0&&(mt=new Vr,y[et]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(et){let mt=y[et];return mt===void 0&&(mt=new Vr,y[et]=mt),mt.getGripSpace()},this.getHand=function(et){let mt=y[et];return mt===void 0&&(mt=new Vr,y[et]=mt),mt.getHandSpace()};function it(et){let mt=_.indexOf(et.inputSource);if(mt===-1)return;let Dt=y[mt];Dt!==void 0&&(Dt.update(et.inputSource,et.frame,c||a),Dt.dispatchEvent({type:et.type,data:et.inputSource}))}function ct(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",U);for(let et=0;et<y.length;et++){let mt=_[et];mt!==null&&(_[et]=null,y[et].disconnect(mt))}C=null,Y=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let mt={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new vi(f.framebufferWidth,f.framebufferHeight,{format:Jn,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let mt=null,Dt=null,Ot=null;x.depth&&(Ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=x.stencil?ir:ls,Dt=x.stencil?as:Bi);let Nt={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new vi(d.textureWidth,d.textureHeight,{format:Jn,type:Vi,depthTexture:new _a(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let E=t.properties.get(p);E.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(et){for(let mt=0;mt<et.removed.length;mt++){let Dt=et.removed[mt],Ot=_.indexOf(Dt);Ot>=0&&(_[Ot]=null,y[Ot].disconnect(Dt))}for(let mt=0;mt<et.added.length;mt++){let Dt=et.added[mt],Ot=_.indexOf(Dt);if(Ot===-1){for(let E=0;E<y.length;E++)if(E>=_.length){_.push(Dt),Ot=E;break}else if(_[E]===null){_[E]=Dt,Ot=E;break}if(Ot===-1)break}let Nt=y[Ot];Nt&&Nt.connect(Dt)}}let X=new R,$=new R;function ut(et,mt,Dt){X.setFromMatrixPosition(mt.matrixWorld),$.setFromMatrixPosition(Dt.matrixWorld);let Ot=X.distanceTo($),Nt=mt.projectionMatrix.elements,E=Dt.projectionMatrix.elements,N=Nt[14]/(Nt[10]-1),O=Nt[14]/(Nt[10]+1),k=(Nt[9]+1)/Nt[5],v=(Nt[9]-1)/Nt[5],B=(Nt[8]-1)/Nt[0],L=(E[8]+1)/E[0],nt=N*B,G=N*L,Mt=Ot/(-B+L),yt=Mt*-B;mt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(yt),et.translateZ(Mt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert();let T=N+Mt,M=O+Mt,H=nt-yt,K=G+(Ot-yt),dt=k*O/M*T,pt=v*O/M*T;et.projectionMatrix.makePerspective(H,K,dt,pt,T,M),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}function ot(et,mt){mt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(mt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;S.near=F.near=P.near=et.near,S.far=F.far=P.far=et.far,(C!==S.near||Y!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,Y=S.far);let mt=et.parent,Dt=S.cameras;ot(S,mt);for(let Ot=0;Ot<Dt.length;Ot++)ot(Dt[Ot],mt);Dt.length===2?ut(S,P,F):S.projectionMatrix.copy(P.projectionMatrix),st(et,S,mt)};function st(et,mt,Dt){Dt===null?et.matrix.copy(mt.matrixWorld):(et.matrix.copy(Dt.matrixWorld),et.matrix.invert(),et.matrix.multiply(mt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(mt.projectionMatrix),et.projectionMatrixInverse.copy(mt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=qr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)};let at=null;function gt(et,mt){if(h=mt.getViewerPose(c||a),g=mt,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let Ot=!1;Dt.length!==S.cameras.length&&(S.cameras.length=0,Ot=!0);for(let Nt=0;Nt<Dt.length;Nt++){let E=Dt[Nt],N=null;if(f!==null)N=f.getViewport(E);else{let k=u.getViewSubImage(d,E);N=k.viewport,Nt===0&&(t.setRenderTargetTextures(p,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),t.setRenderTarget(p))}let O=q[Nt];O===void 0&&(O=new an,O.layers.enable(Nt),O.viewport=new Ue,q[Nt]=O),O.matrix.fromArray(E.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(E.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(N.x,N.y,N.width,N.height),Nt===0&&(S.matrix.copy(O.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ot===!0&&S.cameras.push(O)}}for(let Dt=0;Dt<y.length;Dt++){let Ot=_[Dt],Nt=y[Dt];Ot!==null&&Nt!==void 0&&Nt.update(Ot,mt,c||a)}at&&at(et,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let Rt=new Hu;Rt.setAnimationLoop(gt),this.setAnimationLoop=function(et){at=et},this.dispose=function(){}}};function E1(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function A1(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,_){let b=_.program;i.uniformBlockBinding(y,b)}function c(y,_){let b=s[y.id];b===void 0&&(g(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",m));let I=_.program;i.updateUBOMapping(y,I);let P=t.render.frame;r[y.id]!==P&&(d(y),r[y.id]=P)}function h(y){let _=u();y.__bindingPointIndex=_;let b=n.createBuffer(),I=y.__size,P=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,I,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],b=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let P=0,F=b.length;P<F;P++){let q=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,C=q.length;S<C;S++){let Y=q[S];if(f(Y,P,S,I)===!0){let it=Y.__offset,ct=Array.isArray(Y.value)?Y.value:[Y.value],U=0;for(let X=0;X<ct.length;X++){let $=ct[X],ut=x($);typeof $=="number"||typeof $=="boolean"?(Y.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,it+U,Y.__data)):$.isMatrix3?(Y.__data[0]=$.elements[0],Y.__data[1]=$.elements[1],Y.__data[2]=$.elements[2],Y.__data[3]=0,Y.__data[4]=$.elements[3],Y.__data[5]=$.elements[4],Y.__data[6]=$.elements[5],Y.__data[7]=0,Y.__data[8]=$.elements[6],Y.__data[9]=$.elements[7],Y.__data[10]=$.elements[8],Y.__data[11]=0):($.toArray(Y.__data,U),U+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,it,Y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,_,b,I){let P=y.value,F=_+"_"+b;if(I[F]===void 0)return typeof P=="number"||typeof P=="boolean"?I[F]=P:I[F]=P.clone(),!0;{let q=I[F];if(typeof P=="number"||typeof P=="boolean"){if(q!==P)return I[F]=P,!0}else if(q.equals(P)===!1)return q.copy(P),!0}return!1}function g(y){let _=y.uniforms,b=0,I=16;for(let F=0,q=_.length;F<q;F++){let S=Array.isArray(_[F])?_[F]:[_[F]];for(let C=0,Y=S.length;C<Y;C++){let it=S[C],ct=Array.isArray(it.value)?it.value:[it.value];for(let U=0,X=ct.length;U<X;U++){let $=ct[U],ut=x($),ot=b%I;ot!==0&&I-ot<ut.boundary&&(b+=I-ot),it.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=b,b+=ut.storage}}}let P=b%I;return P>0&&(b+=I-P),y.__size=b,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var or=class{constructor(t={}){let{canvas:e=Nf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this._useLegacyLights=!1,this.toneMapping=ki,this.toneMappingExposure=1;let _=this,b=!1,I=0,P=0,F=null,q=-1,S=null,C=new Ue,Y=new Ue,it=null,ct=new qt(0),U=0,X=e.width,$=e.height,ut=1,ot=null,st=null,at=new Ue(0,0,X,$),gt=new Ue(0,0,X,$),Rt=!1,et=new Yr,mt=!1,Dt=!1,Ot=null,Nt=new xe,E=new ft,N=new R,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function k(){return F===null?ut:1}let v=i;function B(A,Z){for(let j=0;j<A.length;j++){let tt=A[j],Q=e.getContext(tt,Z);if(Q!==null)return Q}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${vc}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",z,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),v===null){let Z=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&Z.shift(),v=B(Z,A),v===null)throw B(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&v instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),v.getShaderPrecisionFormat===void 0&&(v.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let L,nt,G,Mt,yt,T,M,H,K,dt,pt,Ut,bt,Pt,Xt,ne,ht,pe,Zt,te,Gt,Bt,ie,ue;function Me(){L=new q0(v),nt=new k0(v,L,t),L.init(nt),Bt=new w1(v,L,nt),G=new b1(v,L,nt),Mt=new J0(v),yt=new h1,T=new S1(v,L,G,yt,nt,Bt,Mt),M=new G0(_),H=new X0(_),K=new ip(v,nt),ie=new O0(v,L,K,nt),dt=new Y0(v,K,Mt,ie),pt=new j0(v,dt,K,Mt),Zt=new Q0(v,nt,T),ne=new V0(yt),Ut=new c1(_,M,H,L,nt,ie,ne),bt=new E1(_,yt),Pt=new d1,Xt=new y1(L,nt),pe=new B0(_,M,H,G,pt,d,l),ht=new M1(_,pt,nt),ue=new A1(v,Mt,nt,G),te=new z0(v,L,Mt,nt),Gt=new Z0(v,L,Mt,nt),Mt.programs=Ut.programs,_.capabilities=nt,_.extensions=L,_.properties=yt,_.renderLists=Pt,_.shadowMap=ht,_.state=G,_.info=Mt}Me();let Jt=new jl(_,v);this.xr=Jt,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let A=L.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=L.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(A){A!==void 0&&(ut=A,this.setSize(X,$,!1))},this.getSize=function(A){return A.set(X,$)},this.setSize=function(A,Z,j=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,$=Z,e.width=Math.floor(A*ut),e.height=Math.floor(Z*ut),j===!0&&(e.style.width=A+"px",e.style.height=Z+"px"),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(X*ut,$*ut).floor()},this.setDrawingBufferSize=function(A,Z,j){X=A,$=Z,ut=j,e.width=Math.floor(A*j),e.height=Math.floor(Z*j),this.setViewport(0,0,A,Z)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(at)},this.setViewport=function(A,Z,j,tt){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,Z,j,tt),G.viewport(C.copy(at).multiplyScalar(ut).floor())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,Z,j,tt){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,Z,j,tt),G.scissor(Y.copy(gt).multiplyScalar(ut).floor())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(A){G.setScissorTest(Rt=A)},this.setOpaqueSort=function(A){ot=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor.apply(pe,arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha.apply(pe,arguments)},this.clear=function(A=!0,Z=!0,j=!0){let tt=0;if(A){let Q=!1;if(F!==null){let Lt=F.texture.format;Q=Lt===Nu||Lt===Uu||Lt===Du}if(Q){let Lt=F.texture.type,zt=Lt===Vi||Lt===Bi||Lt===bc||Lt===as||Lt===Iu||Lt===Lu,Wt=pe.getClearColor(),ee=pe.getClearAlpha(),oe=Wt.r,Kt=Wt.g,Qt=Wt.b;zt?(f[0]=oe,f[1]=Kt,f[2]=Qt,f[3]=ee,v.clearBufferuiv(v.COLOR,0,f)):(g[0]=oe,g[1]=Kt,g[2]=Qt,g[3]=ee,v.clearBufferiv(v.COLOR,0,g))}else tt|=v.COLOR_BUFFER_BIT}Z&&(tt|=v.DEPTH_BUFFER_BIT),j&&(tt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",z,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Pt.dispose(),Xt.dispose(),yt.dispose(),M.dispose(),H.dispose(),pt.dispose(),ie.dispose(),ue.dispose(),Ut.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",Ve),Jt.removeEventListener("sessionend",re),Ot&&(Ot.dispose(),Ot=null),ze.stop()};function St(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=Mt.autoReset,Z=ht.enabled,j=ht.autoUpdate,tt=ht.needsUpdate,Q=ht.type;Me(),Mt.autoReset=A,ht.enabled=Z,ht.autoUpdate=j,ht.needsUpdate=tt,ht.type=Q}function Ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function It(A){let Z=A.target;Z.removeEventListener("dispose",It),Yt(Z)}function Yt(A){Ht(A),yt.remove(A)}function Ht(A){let Z=yt.get(A).programs;Z!==void 0&&(Z.forEach(function(j){Ut.releaseProgram(j)}),A.isShaderMaterial&&Ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,j,tt,Q,Lt){Z===null&&(Z=O);let zt=Q.isMesh&&Q.matrixWorld.determinant()<0,Wt=qa(A,Z,j,tt,Q);G.setMaterial(tt,zt);let ee=j.index,oe=1;if(tt.wireframe===!0){if(ee=dt.getWireframeAttribute(j),ee===void 0)return;oe=2}let Kt=j.drawRange,Qt=j.attributes.position,Ce=Kt.start*oe,Ze=(Kt.start+Kt.count)*oe;Lt!==null&&(Ce=Math.max(Ce,Lt.start*oe),Ze=Math.min(Ze,(Lt.start+Lt.count)*oe)),ee!==null?(Ce=Math.max(Ce,0),Ze=Math.min(Ze,ee.count)):Qt!=null&&(Ce=Math.max(Ce,0),Ze=Math.min(Ze,Qt.count));let Ge=Ze-Ce;if(Ge<0||Ge===1/0)return;ie.setup(Q,tt,Wt,j,ee);let Nn,Pe=te;if(ee!==null&&(Nn=K.get(ee),Pe=Gt,Pe.setIndex(Nn)),Q.isMesh)tt.wireframe===!0?(G.setLineWidth(tt.wireframeLinewidth*k()),Pe.setMode(v.LINES)):Pe.setMode(v.TRIANGLES);else if(Q.isLine){let ae=tt.linewidth;ae===void 0&&(ae=1),G.setLineWidth(ae*k()),Q.isLineSegments?Pe.setMode(v.LINES):Q.isLineLoop?Pe.setMode(v.LINE_LOOP):Pe.setMode(v.LINE_STRIP)}else Q.isPoints?Pe.setMode(v.POINTS):Q.isSprite&&Pe.setMode(v.TRIANGLES);if(Q.isBatchedMesh)Pe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else if(Q.isInstancedMesh)Pe.renderInstances(Ce,Ge,Q.count);else if(j.isInstancedBufferGeometry){let ae=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ss=Math.min(j.instanceCount,ae);Pe.renderInstances(Ce,Ge,Ss)}else Pe.render(Ce,Ge)};function ce(A,Z,j){A.transparent===!0&&A.side===Mn&&A.forceSinglePass===!1?(A.side=qe,A.needsUpdate=!0,Ki(A,Z,j),A.side=si,A.needsUpdate=!0,Ki(A,Z,j),A.side=Mn):Ki(A,Z,j)}this.compile=function(A,Z,j=null){j===null&&(j=A),m=Xt.get(j),m.init(),y.push(m),j.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),A!==j&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(m.pushLight(Q),Q.castShadow&&m.pushShadow(Q))}),m.setupLights(_._useLegacyLights);let tt=new Set;return A.traverse(function(Q){let Lt=Q.material;if(Lt)if(Array.isArray(Lt))for(let zt=0;zt<Lt.length;zt++){let Wt=Lt[zt];ce(Wt,j,Q),tt.add(Wt)}else ce(Lt,j,Q),tt.add(Lt)}),y.pop(),m=null,tt},this.compileAsync=function(A,Z,j=null){let tt=this.compile(A,Z,j);return new Promise(Q=>{function Lt(){if(tt.forEach(function(zt){yt.get(zt).currentProgram.isReady()&&tt.delete(zt)}),tt.size===0){Q(A);return}setTimeout(Lt,10)}L.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let be=null;function $t(A){be&&be(A)}function Ve(){ze.stop()}function re(){ze.start()}let ze=new Hu;ze.setAnimationLoop($t),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(A){be=A,Jt.setAnimationLoop(A),A===null?ze.stop():ze.start()},Jt.addEventListener("sessionstart",Ve),Jt.addEventListener("sessionend",re),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(Z),Z=Jt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,Z,F),m=Xt.get(A,y.length),m.init(),y.push(m),Nt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),et.setFromProjectionMatrix(Nt),Dt=this.localClippingEnabled,mt=ne.init(this.clippingPlanes,Dt),x=Pt.get(A,p.length),x.init(),p.push(x),Dn(A,Z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(ot,st),this.info.render.frame++,mt===!0&&ne.beginShadows();let j=m.state.shadowsArray;if(ht.render(j,A,Z),mt===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),pe.render(x,A),m.setupLights(_._useLegacyLights),Z.isArrayCamera){let tt=Z.cameras;for(let Q=0,Lt=tt.length;Q<Lt;Q++){let zt=tt[Q];Un(x,A,zt,zt.viewport)}}else Un(x,A,Z);F!==null&&(T.updateMultisampleRenderTarget(F),T.updateRenderTargetMipmap(F)),A.isScene===!0&&A.onAfterRender(_,A,Z),ie.resetDefaultState(),q=-1,S=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Dn(A,Z,j,tt){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||et.intersectsSprite(A)){tt&&N.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);let zt=pt.update(A),Wt=A.material;Wt.visible&&x.push(A,zt,Wt,j,N.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||et.intersectsObject(A))){let zt=pt.update(A),Wt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),N.copy(A.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),N.copy(zt.boundingSphere.center)),N.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(Wt)){let ee=zt.groups;for(let oe=0,Kt=ee.length;oe<Kt;oe++){let Qt=ee[oe],Ce=Wt[Qt.materialIndex];Ce&&Ce.visible&&x.push(A,zt,Ce,j,N.z,Qt)}}else Wt.visible&&x.push(A,zt,Wt,j,N.z,null)}}let Lt=A.children;for(let zt=0,Wt=Lt.length;zt<Wt;zt++)Dn(Lt[zt],Z,j,tt)}function Un(A,Z,j,tt){let Q=A.opaque,Lt=A.transmissive,zt=A.transparent;m.setupLightsView(j),mt===!0&&ne.setGlobalState(_.clippingPlanes,j),Lt.length>0&&_o(Q,Lt,Z,j),tt&&G.viewport(C.copy(tt)),Q.length>0&&Ji(Q,Z,j),Lt.length>0&&Ji(Lt,Z,j),zt.length>0&&Ji(zt,Z,j),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function _o(A,Z,j,tt){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let Lt=nt.isWebGL2;Ot===null&&(Ot=new vi(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")?Xr:Vi,minFilter:Wr,samples:Lt?4:0})),_.getDrawingBufferSize(E),Lt?Ot.setSize(E.x,E.y):Ot.setSize(ra(E.x),ra(E.y));let zt=_.getRenderTarget();_.setRenderTarget(Ot),_.getClearColor(ct),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let Wt=_.toneMapping;_.toneMapping=ki,Ji(A,j,tt),T.updateMultisampleRenderTarget(Ot),T.updateRenderTargetMipmap(Ot);let ee=!1;for(let oe=0,Kt=Z.length;oe<Kt;oe++){let Qt=Z[oe],Ce=Qt.object,Ze=Qt.geometry,Ge=Qt.material,Nn=Qt.group;if(Ge.side===Mn&&Ce.layers.test(tt.layers)){let Pe=Ge.side;Ge.side=qe,Ge.needsUpdate=!0,$i(Ce,j,tt,Ze,Ge,Nn),Ge.side=Pe,Ge.needsUpdate=!0,ee=!0}}ee===!0&&(T.updateMultisampleRenderTarget(Ot),T.updateRenderTargetMipmap(Ot)),_.setRenderTarget(zt),_.setClearColor(ct,U),_.toneMapping=Wt}function Ji(A,Z,j){let tt=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,Lt=A.length;Q<Lt;Q++){let zt=A[Q],Wt=zt.object,ee=zt.geometry,oe=tt===null?zt.material:tt,Kt=zt.group;Wt.layers.test(j.layers)&&$i(Wt,Z,j,ee,oe,Kt)}}function $i(A,Z,j,tt,Q,Lt){A.onBeforeRender(_,Z,j,tt,Q,Lt),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(_,Z,j,tt,A,Lt),Q.transparent===!0&&Q.side===Mn&&Q.forceSinglePass===!1?(Q.side=qe,Q.needsUpdate=!0,_.renderBufferDirect(j,Z,tt,Q,A,Lt),Q.side=si,Q.needsUpdate=!0,_.renderBufferDirect(j,Z,tt,Q,A,Lt),Q.side=Mn):_.renderBufferDirect(j,Z,tt,Q,A,Lt),A.onAfterRender(_,Z,j,tt,Q,Lt)}function Ki(A,Z,j){Z.isScene!==!0&&(Z=O);let tt=yt.get(A),Q=m.state.lights,Lt=m.state.shadowsArray,zt=Q.state.version,Wt=Ut.getParameters(A,Q.state,Lt,Z,j),ee=Ut.getProgramCacheKey(Wt),oe=tt.programs;tt.environment=A.isMeshStandardMaterial?Z.environment:null,tt.fog=Z.fog,tt.envMap=(A.isMeshStandardMaterial?H:M).get(A.envMap||tt.environment),oe===void 0&&(A.addEventListener("dispose",It),oe=new Map,tt.programs=oe);let Kt=oe.get(ee);if(Kt!==void 0){if(tt.currentProgram===Kt&&tt.lightsStateVersion===zt)return yo(A,Wt),Kt}else Wt.uniforms=Ut.getUniforms(A),A.onBuild(j,Wt,_),A.onBeforeCompile(Wt,_),Kt=Ut.acquireProgram(Wt,ee),oe.set(ee,Kt),tt.uniforms=Wt.uniforms;let Qt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=ne.uniform),yo(A,Wt),tt.needsLights=Za(A),tt.lightsStateVersion=zt,tt.needsLights&&(Qt.ambientLightColor.value=Q.state.ambient,Qt.lightProbe.value=Q.state.probe,Qt.directionalLights.value=Q.state.directional,Qt.directionalLightShadows.value=Q.state.directionalShadow,Qt.spotLights.value=Q.state.spot,Qt.spotLightShadows.value=Q.state.spotShadow,Qt.rectAreaLights.value=Q.state.rectArea,Qt.ltc_1.value=Q.state.rectAreaLTC1,Qt.ltc_2.value=Q.state.rectAreaLTC2,Qt.pointLights.value=Q.state.point,Qt.pointLightShadows.value=Q.state.pointShadow,Qt.hemisphereLights.value=Q.state.hemi,Qt.directionalShadowMap.value=Q.state.directionalShadowMap,Qt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Qt.spotShadowMap.value=Q.state.spotShadowMap,Qt.spotLightMatrix.value=Q.state.spotLightMatrix,Qt.spotLightMap.value=Q.state.spotLightMap,Qt.pointShadowMap.value=Q.state.pointShadowMap,Qt.pointShadowMatrix.value=Q.state.pointShadowMatrix),tt.currentProgram=Kt,tt.uniformsList=null,Kt}function Er(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=tr.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function yo(A,Z){let j=yt.get(A);j.outputColorSpace=Z.outputColorSpace,j.batching=Z.batching,j.instancing=Z.instancing,j.instancingColor=Z.instancingColor,j.skinning=Z.skinning,j.morphTargets=Z.morphTargets,j.morphNormals=Z.morphNormals,j.morphColors=Z.morphColors,j.morphTargetsCount=Z.morphTargetsCount,j.numClippingPlanes=Z.numClippingPlanes,j.numIntersection=Z.numClipIntersection,j.vertexAlphas=Z.vertexAlphas,j.vertexTangents=Z.vertexTangents,j.toneMapping=Z.toneMapping}function qa(A,Z,j,tt,Q){Z.isScene!==!0&&(Z=O),T.resetTextureUnits();let Lt=Z.fog,zt=tt.isMeshStandardMaterial?Z.environment:null,Wt=F===null?_.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xi,ee=(tt.isMeshStandardMaterial?H:M).get(tt.envMap||zt),oe=tt.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Kt=!!j.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Qt=!!j.morphAttributes.position,Ce=!!j.morphAttributes.normal,Ze=!!j.morphAttributes.color,Ge=ki;tt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ge=_.toneMapping);let Nn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pe=Nn!==void 0?Nn.length:0,ae=yt.get(tt),Ss=m.state.lights;if(mt===!0&&(Dt===!0||A!==S)){let V=A===S&&tt.id===q;ne.setState(tt,A,V)}let Le=!1;tt.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Ss.state.version||ae.outputColorSpace!==Wt||Q.isBatchedMesh&&ae.batching===!1||!Q.isBatchedMesh&&ae.batching===!0||Q.isInstancedMesh&&ae.instancing===!1||!Q.isInstancedMesh&&ae.instancing===!0||Q.isSkinnedMesh&&ae.skinning===!1||!Q.isSkinnedMesh&&ae.skinning===!0||Q.isInstancedMesh&&ae.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ae.instancingColor===!1&&Q.instanceColor!==null||ae.envMap!==ee||tt.fog===!0&&ae.fog!==Lt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==ne.numPlanes||ae.numIntersection!==ne.numIntersection)||ae.vertexAlphas!==oe||ae.vertexTangents!==Kt||ae.morphTargets!==Qt||ae.morphNormals!==Ce||ae.morphColors!==Ze||ae.toneMapping!==Ge||nt.isWebGL2===!0&&ae.morphTargetsCount!==Pe)&&(Le=!0):(Le=!0,ae.__version=tt.version);let Wn=ae.currentProgram;Le===!0&&(Wn=Ki(tt,Z,Q));let ws=!1,Pi=!1,Ts=!1,Je=Wn.getUniforms(),D=ae.uniforms;if(G.useProgram(Wn.program)&&(ws=!0,Pi=!0,Ts=!0),tt.id!==q&&(q=tt.id,Pi=!0),ws||S!==A){Je.setValue(v,"projectionMatrix",A.projectionMatrix),Je.setValue(v,"viewMatrix",A.matrixWorldInverse);let V=Je.map.cameraPosition;V!==void 0&&V.setValue(v,N.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&Je.setValue(v,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Je.setValue(v,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Pi=!0,Ts=!0)}if(Q.isSkinnedMesh){Je.setOptional(v,Q,"bindMatrix"),Je.setOptional(v,Q,"bindMatrixInverse");let V=Q.skeleton;V&&(nt.floatVertexTextures?(V.boneTexture===null&&V.computeBoneTexture(),Je.setValue(v,"boneTexture",V.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Q.isBatchedMesh&&(Je.setOptional(v,Q,"batchingTexture"),Je.setValue(v,"batchingTexture",Q._matricesTexture,T));let W=j.morphAttributes;if((W.position!==void 0||W.normal!==void 0||W.color!==void 0&&nt.isWebGL2===!0)&&Zt.update(Q,j,Wn),(Pi||ae.receiveShadow!==Q.receiveShadow)&&(ae.receiveShadow=Q.receiveShadow,Je.setValue(v,"receiveShadow",Q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(D.envMap.value=ee,D.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),Pi&&(Je.setValue(v,"toneMappingExposure",_.toneMappingExposure),ae.needsLights&&Ya(D,Ts),Lt&&tt.fog===!0&&bt.refreshFogUniforms(D,Lt),bt.refreshMaterialUniforms(D,tt,ut,$,Ot),tr.upload(v,Er(ae),D,T)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(tr.upload(v,Er(ae),D,T),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Je.setValue(v,"center",Q.center),Je.setValue(v,"modelViewMatrix",Q.modelViewMatrix),Je.setValue(v,"normalMatrix",Q.normalMatrix),Je.setValue(v,"modelMatrix",Q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let V=tt.uniformsGroups;for(let rt=0,_t=V.length;rt<_t;rt++)if(nt.isWebGL2){let vt=V[rt];ue.update(vt,Wn),ue.bind(vt,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn}function Ya(A,Z){A.ambientLightColor.needsUpdate=Z,A.lightProbe.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function Za(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,Z,j){yt.get(A.texture).__webglTexture=Z,yt.get(A.depthTexture).__webglTexture=j;let tt=yt.get(A);tt.__hasExternalTextures=!0,tt.__hasExternalTextures&&(tt.__autoAllocateDepthBuffer=j===void 0,tt.__autoAllocateDepthBuffer||L.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,Z){let j=yt.get(A);j.__webglFramebuffer=Z,j.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,j=0){F=A,I=Z,P=j;let tt=!0,Q=null,Lt=!1,zt=!1;if(A){let ee=yt.get(A);ee.__useDefaultFramebuffer!==void 0?(G.bindFramebuffer(v.FRAMEBUFFER,null),tt=!1):ee.__webglFramebuffer===void 0?T.setupRenderTarget(A):ee.__hasExternalTextures&&T.rebindTextures(A,yt.get(A.texture).__webglTexture,yt.get(A.depthTexture).__webglTexture);let oe=A.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(zt=!0);let Kt=yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[Z])?Q=Kt[Z][j]:Q=Kt[Z],Lt=!0):nt.isWebGL2&&A.samples>0&&T.useMultisampledRTT(A)===!1?Q=yt.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?Q=Kt[j]:Q=Kt,C.copy(A.viewport),Y.copy(A.scissor),it=A.scissorTest}else C.copy(at).multiplyScalar(ut).floor(),Y.copy(gt).multiplyScalar(ut).floor(),it=Rt;if(G.bindFramebuffer(v.FRAMEBUFFER,Q)&&nt.drawBuffers&&tt&&G.drawBuffers(A,Q),G.viewport(C),G.scissor(Y),G.setScissorTest(it),Lt){let ee=yt.get(A.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee.__webglTexture,j)}else if(zt){let ee=yt.get(A.texture),oe=Z||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,ee.__webglTexture,j||0,oe)}q=-1},this.readRenderTargetPixels=function(A,Z,j,tt,Q,Lt,zt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Wt=Wt[zt]),Wt){G.bindFramebuffer(v.FRAMEBUFFER,Wt);try{let ee=A.texture,oe=ee.format,Kt=ee.type;if(oe!==Jn&&Bt.convert(oe)!==v.getParameter(v.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=Kt===Xr&&(L.has("EXT_color_buffer_half_float")||nt.isWebGL2&&L.has("EXT_color_buffer_float"));if(Kt!==Vi&&Bt.convert(Kt)!==v.getParameter(v.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Kt===Oi&&(nt.isWebGL2||L.has("OES_texture_float")||L.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-tt&&j>=0&&j<=A.height-Q&&v.readPixels(Z,j,tt,Q,Bt.convert(oe),Bt.convert(Kt),Lt)}finally{let ee=F!==null?yt.get(F).__webglFramebuffer:null;G.bindFramebuffer(v.FRAMEBUFFER,ee)}}},this.copyFramebufferToTexture=function(A,Z,j=0){let tt=Math.pow(2,-j),Q=Math.floor(Z.image.width*tt),Lt=Math.floor(Z.image.height*tt);T.setTexture2D(Z,0),v.copyTexSubImage2D(v.TEXTURE_2D,j,0,0,A.x,A.y,Q,Lt),G.unbindTexture()},this.copyTextureToTexture=function(A,Z,j,tt=0){let Q=Z.image.width,Lt=Z.image.height,zt=Bt.convert(j.format),Wt=Bt.convert(j.type);T.setTexture2D(j,0),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,j.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,j.unpackAlignment),Z.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,tt,A.x,A.y,Q,Lt,zt,Wt,Z.image.data):Z.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,tt,A.x,A.y,Z.mipmaps[0].width,Z.mipmaps[0].height,zt,Z.mipmaps[0].data):v.texSubImage2D(v.TEXTURE_2D,tt,A.x,A.y,zt,Wt,Z.image),tt===0&&j.generateMipmaps&&v.generateMipmap(v.TEXTURE_2D),G.unbindTexture()},this.copyTextureToTexture3D=function(A,Z,j,tt,Q=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Lt=A.max.x-A.min.x+1,zt=A.max.y-A.min.y+1,Wt=A.max.z-A.min.z+1,ee=Bt.convert(tt.format),oe=Bt.convert(tt.type),Kt;if(tt.isData3DTexture)T.setTexture3D(tt,0),Kt=v.TEXTURE_3D;else if(tt.isDataArrayTexture||tt.isCompressedArrayTexture)T.setTexture2DArray(tt,0),Kt=v.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,tt.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,tt.unpackAlignment);let Qt=v.getParameter(v.UNPACK_ROW_LENGTH),Ce=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Ze=v.getParameter(v.UNPACK_SKIP_PIXELS),Ge=v.getParameter(v.UNPACK_SKIP_ROWS),Nn=v.getParameter(v.UNPACK_SKIP_IMAGES),Pe=j.isCompressedTexture?j.mipmaps[Q]:j.image;v.pixelStorei(v.UNPACK_ROW_LENGTH,Pe.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Pe.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,A.min.x),v.pixelStorei(v.UNPACK_SKIP_ROWS,A.min.y),v.pixelStorei(v.UNPACK_SKIP_IMAGES,A.min.z),j.isDataTexture||j.isData3DTexture?v.texSubImage3D(Kt,Q,Z.x,Z.y,Z.z,Lt,zt,Wt,ee,oe,Pe.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),v.compressedTexSubImage3D(Kt,Q,Z.x,Z.y,Z.z,Lt,zt,Wt,ee,Pe.data)):v.texSubImage3D(Kt,Q,Z.x,Z.y,Z.z,Lt,zt,Wt,ee,oe,Pe),v.pixelStorei(v.UNPACK_ROW_LENGTH,Qt),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Ce),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ze),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ge),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Nn),Q===0&&tt.generateMipmaps&&v.generateMipmap(Kt),G.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),G.unbindTexture()},this.resetState=function(){I=0,P=0,F=null,G.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===wc?"display-p3":"srgb",e.unpackColorSpace=Ee.workingColorSpace===La?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ke?cs:Ou}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===cs?ke:xi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},tc=class extends or{};tc.prototype.isWebGL1Renderer=!0;var ya=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},xa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Bl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new R,Zr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),s=Te(s,this.array),r=Te(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jr=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ws,Ir=new R,Xs=new R,qs=new R,Ys=new ft,Lr=new ft,Ju=new xe,Go=new R,Dr=new R,Ho=new R,gu=new ft,El=new ft,_u=new ft,va=class extends ln{constructor(t=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xa(e,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new Zr(i,3,0,!1)),Ws.setAttribute("uv",new Zr(i,2,3,!1))}this.geometry=Ws,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Wo(Go.set(-.5,-.5,0),qs,a,Xs,s,r),Wo(Dr.set(.5,-.5,0),qs,a,Xs,s,r),Wo(Ho.set(.5,.5,0),qs,a,Xs,s,r),gu.set(0,0),El.set(1,0),_u.set(1,1);let o=t.ray.intersectTriangle(Go,Dr,Ho,!1,Ir);if(o===null&&(Wo(Dr.set(-.5,.5,0),qs,a,Xs,s,r),El.set(0,1),o=t.ray.intersectTriangle(Go,Ho,Dr,!1,Ir),o===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:os.getInterpolation(Ir,Go,Dr,Ho,gu,El,_u,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wo(n,t,e,i,s,r){Ys.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Lr.x=r*Ys.x-s*Ys.y,Lr.y=s*Ys.x+r*Ys.y):Lr.copy(Ys),n.copy(t),n.x+=Lr.x,n.y+=Lr.y,n.applyMatrix4(Ju)}var Ma=class extends Fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=$e,h=$e,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Re{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new xe,yu=new xe,Xo=[],xu=new Mi,C1=new xe,Ur=new fe,Nr=new Xi,ar=class extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,C1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),xu.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Zs),Nr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(i),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),yu.multiplyMatrices(i,Zs),Ur.matrixWorld=yu,Ur.raycast(t,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,e.push(l)}Xo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Kr=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new xe,ec=new ha,qo=new Xi,Yo=new R,ba=class extends ln{constructor(t=new Be,e=new Kr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qo.copy(i.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;vu.copy(s).invert(),ec.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Yo.fromBufferAttribute(u,m),Mu(Yo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Yo.fromBufferAttribute(u,g),Mu(Yo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(n,t,e,i,s,r,a){let o=ec.distanceSqToPoint(n);if(o<e){let l=new R;ec.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Si=class extends Fn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new R,s=[],r=[],a=[],o=new R,l=new xe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(nn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qr=class extends Vn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let i=e||new ft,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nc=class extends Qr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Zo=new R,Al=new Cc,Cl=new Cc,Rl=new Cc,us=class extends Vn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),c=Zo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Al.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Cl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Rl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Cl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Rl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Al.calc(l),Cl.calc(l),Rl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function R1(n,t){let e=1-n;return e*e*t}function P1(n,t){return 2*(1-n)*n*t}function F1(n,t){return n*n*t}function Gr(n,t,e,i){return R1(n,t)+P1(n,e)+F1(n,i)}function I1(n,t){let e=1-n;return e*e*e*t}function L1(n,t){let e=1-n;return 3*e*e*n*t}function D1(n,t){return 3*(1-n)*n*n*t}function U1(n,t){return n*n*n*t}function Hr(n,t,e,i,s){return I1(n,t)+L1(n,e)+D1(n,i)+U1(n,s)}var Sa=class extends Vn{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Hr(t,s.x,r.x,a.x,o.x),Hr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends Vn{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Hr(t,s.x,r.x,a.x,o.x),Hr(t,s.y,r.y,a.y,o.y),Hr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Vn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends Vn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Vn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends Vn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cr=class extends Vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(bu(o,l.x,c.x,h.x,u.x),bu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:us,CubicBezierCurve:Sa,CubicBezierCurve3:ic,EllipseCurve:Qr,LineCurve:wa,LineCurve3:sc,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:lr,SplineCurve:cr}),rc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ea[s.type]().fromJSON(s))}return this}},jr=class extends rc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wa(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ta(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Sa(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new cr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Qr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oi=class n extends Be{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=nn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,d=new ft,f=new R,g=new R,x=new R,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let _=i+y*h*s,b=Math.sin(_),I=Math.cos(_);for(let P=0;P<=t.length-1;P++){u.x=t[P].x*b,u.y=t[P].y,u.z=t[P].x*I,a.push(u.x,u.y,u.z),d.x=y/e,d.y=P/(t.length-1),o.push(d.x,d.y);let F=l[3*P+0]*b,q=l[3*P+1],S=l[3*P+0]*I;c.push(F,q,S)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let b=_+y*t.length,I=b,P=b+t.length,F=b+t.length+1,q=b+1;r.push(I,P,q),r.push(F,q,P)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Aa=class n extends oi{constructor(t=1,e=1,i=4,s=8){let r=new jr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},qi=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new R,h=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function y(){let b=new R,I=new R,P=0,F=(e-t)/i;for(let q=0;q<=r;q++){let S=[],C=q/r,Y=C*(e-t)+t;for(let it=0;it<=s;it++){let ct=it/s,U=ct*l+o,X=Math.sin(U),$=Math.cos(U);I.x=Y*X,I.y=-C*i+m,I.z=Y*$,u.push(I.x,I.y,I.z),b.set(X,F,$).normalize(),d.push(b.x,b.y,b.z),f.push(ct,1-C),S.push(g++)}x.push(S)}for(let q=0;q<s;q++)for(let S=0;S<r;S++){let C=x[S][q],Y=x[S+1][q],it=x[S+1][q+1],ct=x[S][q+1];h.push(C,Y,ct),h.push(Y,it,ct),P+=6}c.addGroup(p,P,0),p+=P}function _(b){let I=g,P=new ft,F=new R,q=0,S=b===!0?t:e,C=b===!0?1:-1;for(let it=1;it<=s;it++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),g++;let Y=g;for(let it=0;it<=s;it++){let U=it/s*l+o,X=Math.cos(U),$=Math.sin(U);F.x=S*$,F.y=m*C,F.z=S*X,u.push(F.x,F.y,F.z),d.push(0,C,0),P.x=X*.5+.5,P.y=$*.5*C+.5,f.push(P.x,P.y),g++}for(let it=0;it<s;it++){let ct=I+it,U=Y+it;b===!0?h.push(U,U+1,ct):h.push(U+1,U,ct),q+=3}c.addGroup(p,q,b===!0?1:2),p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wi=class n extends He{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new R,b=new R,I=new R;for(let P=0;P<e.length;P+=3)f(e[P+0],_),f(e[P+1],b),f(e[P+2],I),l(_,b,I,y)}function l(y,_,b,I){let P=I+1,F=[];for(let q=0;q<=P;q++){F[q]=[];let S=y.clone().lerp(b,q/P),C=_.clone().lerp(b,q/P),Y=P-q;for(let it=0;it<=Y;it++)it===0&&q===P?F[q][it]=S:F[q][it]=S.clone().lerp(C,it/Y)}for(let q=0;q<P;q++)for(let S=0;S<2*(P-q)-1;S++){let C=Math.floor(S/2);S%2===0?(d(F[q][C+1]),d(F[q+1][C]),d(F[q][C])):(d(F[q][C+1]),d(F[q+1][C+1]),d(F[q+1][C]))}}function c(y){let _=new R;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(y),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function h(){let y=new R;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let b=m(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;a.push(b,1-I)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],b=a[y+2],I=a[y+4],P=Math.max(_,b,I),F=Math.min(_,b,I);P>.9&&F<.1&&(_<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,_){let b=y*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function g(){let y=new R,_=new R,b=new R,I=new R,P=new ft,F=new ft,q=new ft;for(let S=0,C=0;S<r.length;S+=9,C+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),b.set(r[S+6],r[S+7],r[S+8]),P.set(a[C+0],a[C+1]),F.set(a[C+2],a[C+3]),q.set(a[C+4],a[C+5]),I.copy(y).add(_).add(b).divideScalar(3);let Y=m(I);x(P,C+0,y,Y),x(F,C+2,_,Y),x(q,C+4,b,Y)}}function x(y,_,b,I){I<0&&y.x===1&&(a[_]=y.x-1),b.x===0&&b.z===0&&(a[_]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var sn=class extends jr{constructor(t){super(t),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new jr().fromJSON(s))}return this}},N1={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=$u(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=V1(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return eo(r,a,e,o,l,f,0),a}};function $u(n,t,e,i,s){let r,a;if(s===Q1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Su(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Su(r,n[r],n[r+1],a);return a&&Ua(a,a.next)&&(io(a),a=a.next),a}function ds(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ua(e,e.next)||Ne(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function eo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&q1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?O1(n,i,s,r):B1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),io(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=z1(ds(n),t,e),eo(n,t,e,i,s,r,2)):a===2&&k1(n,t,e,i,s,r):eo(ds(n),t,e,i,s,r,1);break}}}function B1(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ks(s,o,r,l,a,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function O1(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=oc(f,g,t,e,i),y=oc(x,m,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=p&&b&&b.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ks(o,h,l,u,c,d,_.x,_.y)&&Ne(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,l,u,c,d,b.x,b.y)&&Ne(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Ks(o,h,l,u,c,d,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ks(o,h,l,u,c,d,b.x,b.y)&&Ne(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function z1(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ua(s,r)&&Ku(s,i,i.next,r)&&no(s,r)&&no(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),io(i),io(i.next),i=n=r),i=i.next}while(i!==n);return ds(i)}function k1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J1(a,o)){let l=Qu(a,o);a=ds(a,a.next),l=ds(l,l.next),eo(a,t,e,i,s,r,0),eo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function V1(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=$u(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Z1(c));for(s.sort(G1),r=0;r<s.length;r++)e=H1(s[r],e);return e}function G1(n,t){return n.x-t.x}function H1(n,t){let e=W1(n,t);if(!e)return t;let i=Qu(e,n);return ds(i,i.next),ds(e,e.next)}function W1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ks(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),no(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&X1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function X1(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function q1(n,t,e,i){let s=n;do s.z===0&&(s.z=oc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y1(s)}function Y1(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function oc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Z1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ks(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function J1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!$1(n,t)&&(no(n,t)&&no(t,n)&&K1(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||Ua(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ua(n,t){return n.x===t.x&&n.y===t.y}function Ku(n,t,e,i){let s=$o(Ne(n,t,e)),r=$o(Ne(n,t,i)),a=$o(Ne(e,i,n)),o=$o(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Jo(n,e,t)||r===0&&Jo(n,i,t)||a===0&&Jo(e,n,i)||o===0&&Jo(e,t,i))}function Jo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $o(n){return n>0?1:n<0?-1:0}function $1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ku(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function no(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function K1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qu(n,t){let e=new ac(n.i,n.x,n.y),i=new ac(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Su(n,t,e,i){let s=new ac(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ac(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wu(t),Tu(i,t);let a=t.length;e.forEach(wu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Tu(i,e[l]);let o=N1.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var In=class n extends Be{constructor(t=new sn([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:j1,_,b=!1,I,P,F,q;p&&(_=p.getSpacedPoints(h),b=!0,d=!1,I=p.computeFrenetFrames(h,!1),P=new R,F=new R,q=new R),d||(m=0,f=0,g=0,x=0);let S=o.extractPoints(c),C=S.shape,Y=S.holes;if(!Gi.isClockWise(C)){C=C.reverse();for(let v=0,B=Y.length;v<B;v++){let L=Y[v];Gi.isClockWise(L)&&(Y[v]=L.reverse())}}let ct=Gi.triangulateShape(C,Y),U=C;for(let v=0,B=Y.length;v<B;v++){let L=Y[v];C=C.concat(L)}function X(v,B,L){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),v.clone().addScaledVector(B,L)}let $=C.length,ut=ct.length;function ot(v,B,L){let nt,G,Mt,yt=v.x-B.x,T=v.y-B.y,M=L.x-v.x,H=L.y-v.y,K=yt*yt+T*T,dt=yt*H-T*M;if(Math.abs(dt)>Number.EPSILON){let pt=Math.sqrt(K),Ut=Math.sqrt(M*M+H*H),bt=B.x-T/pt,Pt=B.y+yt/pt,Xt=L.x-H/Ut,ne=L.y+M/Ut,ht=((Xt-bt)*H-(ne-Pt)*M)/(yt*H-T*M);nt=bt+yt*ht-v.x,G=Pt+T*ht-v.y;let pe=nt*nt+G*G;if(pe<=2)return new ft(nt,G);Mt=Math.sqrt(pe/2)}else{let pt=!1;yt>Number.EPSILON?M>Number.EPSILON&&(pt=!0):yt<-Number.EPSILON?M<-Number.EPSILON&&(pt=!0):Math.sign(T)===Math.sign(H)&&(pt=!0),pt?(nt=-T,G=yt,Mt=Math.sqrt(K)):(nt=yt,G=T,Mt=Math.sqrt(K/2))}return new ft(nt/Mt,G/Mt)}let st=[];for(let v=0,B=U.length,L=B-1,nt=v+1;v<B;v++,L++,nt++)L===B&&(L=0),nt===B&&(nt=0),st[v]=ot(U[v],U[L],U[nt]);let at=[],gt,Rt=st.concat();for(let v=0,B=Y.length;v<B;v++){let L=Y[v];gt=[];for(let nt=0,G=L.length,Mt=G-1,yt=nt+1;nt<G;nt++,Mt++,yt++)Mt===G&&(Mt=0),yt===G&&(yt=0),gt[nt]=ot(L[nt],L[Mt],L[yt]);at.push(gt),Rt=Rt.concat(gt)}for(let v=0;v<m;v++){let B=v/m,L=f*Math.cos(B*Math.PI/2),nt=g*Math.sin(B*Math.PI/2)+x;for(let G=0,Mt=U.length;G<Mt;G++){let yt=X(U[G],st[G],nt);Nt(yt.x,yt.y,-L)}for(let G=0,Mt=Y.length;G<Mt;G++){let yt=Y[G];gt=at[G];for(let T=0,M=yt.length;T<M;T++){let H=X(yt[T],gt[T],nt);Nt(H.x,H.y,-L)}}}let et=g+x;for(let v=0;v<$;v++){let B=d?X(C[v],Rt[v],et):C[v];b?(F.copy(I.normals[0]).multiplyScalar(B.x),P.copy(I.binormals[0]).multiplyScalar(B.y),q.copy(_[0]).add(F).add(P),Nt(q.x,q.y,q.z)):Nt(B.x,B.y,0)}for(let v=1;v<=h;v++)for(let B=0;B<$;B++){let L=d?X(C[B],Rt[B],et):C[B];b?(F.copy(I.normals[v]).multiplyScalar(L.x),P.copy(I.binormals[v]).multiplyScalar(L.y),q.copy(_[v]).add(F).add(P),Nt(q.x,q.y,q.z)):Nt(L.x,L.y,u/h*v)}for(let v=m-1;v>=0;v--){let B=v/m,L=f*Math.cos(B*Math.PI/2),nt=g*Math.sin(B*Math.PI/2)+x;for(let G=0,Mt=U.length;G<Mt;G++){let yt=X(U[G],st[G],nt);Nt(yt.x,yt.y,u+L)}for(let G=0,Mt=Y.length;G<Mt;G++){let yt=Y[G];gt=at[G];for(let T=0,M=yt.length;T<M;T++){let H=X(yt[T],gt[T],nt);b?Nt(H.x,H.y+_[h-1].y,_[h-1].x+L):Nt(H.x,H.y,u+L)}}}mt(),Dt();function mt(){let v=s.length/3;if(d){let B=0,L=$*B;for(let nt=0;nt<ut;nt++){let G=ct[nt];E(G[2]+L,G[1]+L,G[0]+L)}B=h+m*2,L=$*B;for(let nt=0;nt<ut;nt++){let G=ct[nt];E(G[0]+L,G[1]+L,G[2]+L)}}else{for(let B=0;B<ut;B++){let L=ct[B];E(L[2],L[1],L[0])}for(let B=0;B<ut;B++){let L=ct[B];E(L[0]+$*h,L[1]+$*h,L[2]+$*h)}}i.addGroup(v,s.length/3-v,0)}function Dt(){let v=s.length/3,B=0;Ot(U,B),B+=U.length;for(let L=0,nt=Y.length;L<nt;L++){let G=Y[L];Ot(G,B),B+=G.length}i.addGroup(v,s.length/3-v,1)}function Ot(v,B){let L=v.length;for(;--L>=0;){let nt=L,G=L-1;G<0&&(G=v.length-1);for(let Mt=0,yt=h+m*2;Mt<yt;Mt++){let T=$*Mt,M=$*(Mt+1),H=B+nt+T,K=B+G+T,dt=B+G+M,pt=B+nt+M;N(H,K,dt,pt)}}}function Nt(v,B,L){l.push(v),l.push(B),l.push(L)}function E(v,B,L){O(v),O(B),O(L);let nt=s.length/3,G=y.generateTopUV(i,s,nt-3,nt-2,nt-1);k(G[0]),k(G[1]),k(G[2])}function N(v,B,L,nt){O(v),O(B),O(nt),O(B),O(L),O(nt);let G=s.length/3,Mt=y.generateSideWallUV(i,s,G-6,G-3,G-2,G-1);k(Mt[0]),k(Mt[1]),k(Mt[3]),k(Mt[1]),k(Mt[2]),k(Mt[3])}function O(v){s.push(l[v*3+0]),s.push(l[v*3+1]),s.push(l[v*3+2])}function k(v){r.push(v.x),r.push(v.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return t_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ea[s.type]().fromJSON(s)),new n(i,t.options)}},j1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-u),new ft(d,1-g),new ft(x,1-p)]:[new ft(o,1-l),new ft(h,1-u),new ft(f,1-g),new ft(m,1-p)]}};function t_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ti=class n extends to{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ei=class n extends to{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ca=class n extends Be{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new R,g=new ft;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let y=p+m,_=y,b=y+i+1,I=y+i+2,P=y+1;o.push(_,b,P),o.push(b,I,P)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},fs=class n extends Be{constructor(t=new sn([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Gi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Gi.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Gi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],_=y[0]+u,b=y[1]+u,I=y[2]+u;i.push(_,b,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return e_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function e_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ai=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],_=p/i,b=0;p===0&&a===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){let P=I/e;u.x=-t*Math.cos(s+P*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+P*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+b,1-_),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let _=h[p][y+1],b=h[p][y],I=h[p+1][y],P=h[p+1][y+1];(p!==0||a>0)&&f.push(_,b,P),(p!==i-1||l<Math.PI)&&f.push(b,I,P)}this.setIndex(f),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(x,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ra=class n extends to{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},We=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ps=class n extends Be{constructor(t=new lr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new ft,h=new R,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(d,3)),this.setAttribute("uv",new he(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),p()}function m(_){h=t.getPointAt(_/e,h);let b=a.normals[_],I=a.binormals[_];for(let P=0;P<=s;P++){let F=P/s*Math.PI*2,q=Math.sin(F),S=-Math.cos(F);l.x=S*b.x+q*I.x,l.y=S*b.y+q*I.y,l.z=S*b.z+q*I.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let b=1;b<=s;b++){let I=(s+1)*(_-1)+(b-1),P=(s+1)*_+(b-1),F=(s+1)*_+b,q=(s+1)*(_-1)+b;g.push(I,P,q),g.push(P,F,q)}}function y(){for(let _=0;_<=e;_++)for(let b=0;b<=s;b++)c.x=_/e,c.y=b/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var dn=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hr=class extends kn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new qt(16777215),this.specular=new qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ms=class extends kn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new qt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var so=class extends kn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ko(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function n_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lc=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,o=2*e-i;break;case Rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=t,l=2*i-e;break;case Rh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+y*a[c+I]+_*a[l+I]+b*a[u+I];return r}},cc=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hc=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case ta:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&n_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ta;var gs=class extends Qn{};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=jo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Qn{};uc.prototype.ValueTypeName="color";var dc=class extends Qn{};dc.prototype.ValueTypeName="number";var fc=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends Qn{InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.DefaultInterpolation=ta;ro.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Qn{};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=jo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Qn{};pc.prototype.ValueTypeName="vector";var mc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},i_=new mc,gc=class{constructor(t){this.manager=t!==void 0?t:i_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ao=class extends oo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pl=new xe,Eu=new R,Au=new R,Pa=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Au.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Au),e.updateMatrixWorld(),Pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cu=new xe,Br=new R,Fl=new R,_c=class extends Pa{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Br.setFromMatrixPosition(t.matrixWorld),i.position.copy(Br),Fl.copy(i.position),Fl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Fl),i.updateMatrixWorld(),s.makeTranslation(-Br.x,-Br.y,-Br.z),Cu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu)}},dr=class extends oo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends Pa{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends oo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Rc="\\[\\]\\.:\\/",s_=new RegExp("["+Rc+"]","g"),Pc="[^"+Rc+"]",r_="[^"+Rc.replace("\\.","")+"]",o_=/((?:WC+[\/:])*)/.source.replace("WC",Pc),a_=/(WCOD+)?/.source.replace("WCOD",r_),l_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),c_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),h_=new RegExp("^"+o_+a_+l_+c_+"$"),u_=["material","materials","bones","map"],xc=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s_,"")}static parseTrackName(t){let e=h_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=xc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vc);function Ai(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Be,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=ju(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ju(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new Re(a,e,i);return s!==void 0&&(l.gpuType=s),l}function td(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,_=o.length;y<_;y++){let b=o[y],I=n.attributes[b];l[b]=new Re(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);let P=n.morphAttributes[b];P&&(c[b]=new Re(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized))}let f=t*.5,g=Math.log10(1/t),x=Math.pow(10,g),m=f*x;for(let y=0;y<r;y++){let _=i?i.getX(y):y,b="";for(let I=0,P=o.length;I<P;I++){let F=o[I],q=n.getAttribute(F),S=q.itemSize;for(let C=0;C<S;C++)b+=`${~~(q[u[C]](_)*x+m)},`}if(b in e)h.push(e[b]);else{for(let I=0,P=o.length;I<P;I++){let F=o[I],q=n.getAttribute(F),S=n.morphAttributes[F],C=q.itemSize,Y=l[F],it=c[F];for(let ct=0;ct<C;ct++){let U=u[ct],X=d[ct];if(Y[X](a,q[U](_)),S)for(let $=0,ut=S.length;$<ut;$++)it[$][X](a,S[$][U](_))}}e[b]=a,h.push(a),a++}}let p=n.clone();for(let y in n.attributes){let _=l[y];if(p.setAttribute(y,new Re(_.array.slice(0,a*_.itemSize),_.itemSize,_.normalized)),y in c)for(let b=0;b<c[y].length;b++){let I=c[y][b];p.morphAttributes[y][b]=new Re(I.array.slice(0,a*I.itemSize),I.itemSize,I.normalized)}}return p.setIndex(h),p}var Tt=(n=1,t=0)=>t+Math.random()*n,Ba=new xe,d_=new un,f_=new Kn,nd=new R,ed=new qt,rn=Math.PI,yn=n=>n*n*(3-2*n),jn=n=>1-Math.pow(1-n,3),id=(n,t=0,e=1)=>Math.max(t,Math.min(e,n));function fn(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Si(i);return s.colorSpace=ke,s.anisotropy=4,s}function tn(n,t,e,i,s=8,r=.765,a=0){n.beginPath();for(let o=0;o<s*2;o++){let l=rn*o/s+a,c=o%2?i*r:i;n[o?"lineTo":"moveTo"](t+c*Math.sin(l),e-c*Math.cos(l))}n.closePath()}var ys=class{constructor(t,e,i,s){this.m=new ar(e,s||new Ae({side:Mn}),i),this.m.frustumCulled=!1,this.n=i,this.i=0,this.a=Array.from({length:i},()=>({l:0,p:new R,v:new R,r:[0,0,0],w:[0,0,0]}));for(let r=0;r<i;r++)this.m.setMatrixAt(r,Ba.makeScale(0,0,0)),this.m.setColorAt(r,ed.set("#fff"));t.add(this.m),this.m.visible=!1}add(t,e,i){let s=this.a[this.i=(this.i+1)%this.n];s.p.copy(t),s.v.copy(e),s.l=s.L=i.life,s.s=i.size,s.g=i.g||0,s.d=i.drag||0,s.wait=i.wait||0,s.sw=i.swirl||0,s.c=i.center,s.floor=i.floor,s.sh=i.shape||[1,1,1];let r=i.spin==null?8:i.spin;return s.r=i.rot?i.rot.slice():[Tt(6),Tt(6),Tt(6)],s.w=[Tt(r)-r/2,Tt(r)-r/2,Tt(r)-r/2],s.keep=i.keep,this.m.setColorAt(this.i,ed.set(i.color)),this.m.instanceColor.needsUpdate=!0,this.m.visible=!0,s}update(t){if(!this.m.visible)return;let e=!1;this.a.forEach((i,s)=>{if(i.l>0){if(e=!0,i.wait>0)i.wait-=t;else{i.l-=t,i.v.y-=i.g*t;let a=Math.exp(-i.d*t);if(i.v.multiplyScalar(a),i.sw){let o=i.p.x-i.c.x,l=i.p.z-i.c.z;i.p.x+=-l*i.sw*t,i.p.z+=o*i.sw*t}i.p.addScaledVector(i.v,t);for(let o=0;o<3;o++)i.r[o]+=i.w[o]*t;i.floor&&i.p.y<.06&&(i.p.y=.06,i.v.y*=-.32,i.v.x*=.55,i.v.z*=.55,i.w=i.w.map(o=>o*.4))}let r=i.s*(i.keep?Math.min(1,i.l/(i.L*.3)):Math.min(1,(i.L-i.l)/.08+.2)*Math.min(1,i.l/(i.L*.6)));Ba.compose(i.p,d_.setFromEuler(f_.set(...i.r)),nd.set(r*i.sh[0],r*i.sh[1],r*i.sh[2]))}else Ba.makeScale(0,0,0);this.m.setMatrixAt(s,Ba)}),this.m.instanceMatrix.needsUpdate=!0,e||(this.m.visible=!1)}clear(){this.a.forEach(t=>{t.l=0}),this.update(0),this.m.visible=!1}};function p_(n){let t=new sn;return n.forEach((e,i)=>t[i?"lineTo":"moveTo"](e[0],e[1])),new fs(t)}function sd(n,t,e){let i=p_([[0,1],[.16,.16],[1,0],[.16,-.16],[0,-1],[-.16,-.16],[-1,0],[-.16,.16]]),s=new qi(1,7);s.scale(.5,1,1);{let E=s.attributes.position;for(let N=0;N<E.count;N++)E.setZ(N,E.getY(N)*E.getY(N)*.35)}let r={star:new ys(n,i,70),petal:new ys(n,s,150),shard:new ys(n,new Ra(1),90,new ms),brick:new ys(n,new Ke(1,1,1),90,new ms),puff:new ys(n,new Ti(1,1),60,new Ae)},a=(E,N)=>{let O=new fe(E,new Ae(Object.assign({transparent:!0,depthWrite:!1,side:Mn},N)));return O.visible=!1,O.renderOrder=5,n.add(O),O},o=Array.from({length:5},()=>{let E=a(new Ca(.86,1,48),{});return E.rotation.x=-rn/2,E}),l=(()=>{let E=new sn,N=24;for(let O=0;O<=N;O++){let k=-1.25+2.5*O/N;E[O?"lineTo":"moveTo"](Math.sin(k)*1.5,Math.cos(k)*1.5)}for(let O=N;O>=0;O--){let k=-1.25+2.5*O/N,v=1.5-.3*Math.cos(k/1.25*rn/2);E.lineTo(Math.sin(k)*v,Math.cos(k)*v)}return new fs(E)})(),c=Array.from({length:8},()=>a(l,{depthTest:!1})),h=a(new _n(1,1),{depthTest:!1,color:"#fff"}),u=fn(4,128,(E,N,O)=>{let k=E.createLinearGradient(0,0,0,O);k.addColorStop(0,"rgba(255,255,255,0)"),k.addColorStop(1,"rgba(255,255,255,.95)"),E.fillStyle=k,E.fillRect(0,0,N,O)}),d=a(new He(1,1,7,28,1,!0),{map:u,blending:ri}),f=fn(512,512,E=>{E.strokeStyle="#fff",E.lineWidth=7;for(let N of[246,226,120])E.beginPath(),E.arc(256,256,N,0,7),E.stroke();E.lineWidth=5,tn(E,256,256,222),E.stroke(),tn(E,256,256,222,8,.55,rn/8),E.stroke(),tn(E,256,256,112,8,.7),E.stroke();for(let N=0;N<16;N++){let O=N*rn/8;E.save(),E.translate(256+Math.sin(O)*172,256-Math.cos(O)*172),E.rotate(O),E.fillStyle="#fff",E.beginPath(),E.moveTo(0,-13),E.lineTo(8,0),E.lineTo(0,13),E.lineTo(-8,0),E.fill(),E.restore()}}),g=[0,1].map(()=>a(new _n(2,2),{map:f,blending:ri}));g.forEach(E=>{E.rotation.x=-rn/2});let x=fn(256,256,E=>{E.strokeStyle="#fff",E.lineCap="round";for(let N=0;N<11;N++){let O=N*rn*2/11+Tt(.3),k=128,v=128;for(let B=0;B<5;B++)E.lineWidth=9-B*1.8,E.beginPath(),E.moveTo(k,v),O+=Tt(.9)-.45,k+=Math.cos(O)*23,v+=Math.sin(O)*23,E.lineTo(k,v),E.stroke()}}),m=a(new _n(1,1),{map:x});m.rotation.x=-rn/2;let p=Array.from({length:6},()=>a(i,{}));p.forEach(E=>{E.material.side=si});let y=document.createElement("canvas"),_=document.createElement("div"),b=document.createElement("div"),I=document.createElement("div");y.className="fxo",_.className="fxw",b.className="cut",I.className="fxf",_.hidden=b.hidden=!0,t.append(y,I,_,b);let P=y.getContext("2d"),F=null,q=0;function S(E,N,O,k){F=E?{k:E,col:N,x:O,y:k}:null,E||P.clearRect(0,0,y.width,y.height)}function C(E){if(!F||(q-=E)>0)return;q=.045;let N=y.width=t.clientWidth,O=y.height=t.clientHeight,k=F.x*N,v=F.y*O,B=Math.hypot(N,O);P.fillStyle=F.col;for(let L=0;L<64;L++){let nt=Tt(6.283),G=B*(.26+Tt(.2))/(.6+F.k*.5),Mt=.004+Tt(.016);P.beginPath(),P.moveTo(k+Math.cos(nt)*G,v+Math.sin(nt)*G),P.lineTo(k+Math.cos(nt-Mt)*B,v+Math.sin(nt-Mt)*B),P.lineTo(k+Math.cos(nt+Mt)*B,v+Math.sin(nt+Mt)*B),P.fill()}}function Y(E,N){I.style.transition="none",I.style.background=E,I.style.opacity=1,I.offsetWidth,I.style.transition="opacity "+N+"ms ease-out",I.style.opacity=0}function it(E,N){_.innerHTML="",[...E].forEach((O,k)=>{let v=document.createElement("span");v.textContent=O,v.style.animationDelay=k*28+"ms",v.style.setProperty("--r",Tt(14)-7+"deg"),_.append(v)}),_.style.color=N,_.hidden=!0,_.offsetWidth,_.hidden=!1}function ct(E,N,O,k){b.innerHTML='<div class="ca" style="--c:'+E.c.trim+'"><img alt=""><b></b></div><div class="cb" style="--c:'+N.c.trim+'"><img alt=""><b></b></div>',[[E,O],[N,k]].forEach((v,B)=>{let L=b.children[B];L.firstChild.src=e.face(v[0].type,v[0].col),L.lastChild.textContent=v[1]}),b.hidden=!1}let U=null;function X(E){let N=e.audio();if(!N)return;let O=N.currentTime;if(!U){U=N.createBuffer(1,N.sampleRate,N.sampleRate);let B=U.getChannelData(0);for(let L=0;L<B.length;L++)B[L]=Math.random()*2-1}let k=(B,L,nt,G,Mt,yt=0)=>{let T=N.createBufferSource(),M=N.createBiquadFilter(),H=N.createGain();T.buffer=U,M.type=B,M.Q.value=1.2,M.frequency.setValueAtTime(L,O+yt),M.frequency.exponentialRampToValueAtTime(nt,O+yt+G),H.gain.setValueAtTime(1e-4,O+yt),H.gain.linearRampToValueAtTime(Mt,O+yt+G*.12),H.gain.exponentialRampToValueAtTime(.001,O+yt+G),T.connect(M),M.connect(H),H.connect(N.destination),T.start(O+yt),T.stop(O+yt+G)},v=(B,L,nt,G,Mt,yt=0)=>{let T=N.createOscillator(),M=N.createGain();T.type=B,T.frequency.setValueAtTime(L,O+yt),T.frequency.exponentialRampToValueAtTime(nt,O+yt+G),M.gain.setValueAtTime(Mt,O+yt),M.gain.exponentialRampToValueAtTime(.001,O+yt+G),T.connect(M),M.connect(N.destination),T.start(O+yt),T.stop(O+yt+G)};({cut(){k("bandpass",500,4200,.3,.35),v("sine",90,60,.4,.3)},dash(){k("bandpass",700,5200,.24,.5)},hit(){k("lowpass",5200,200,.32,.9),v("sine",170,38,.4,.8)},fly(){v("sine",420,2400,.8,.2),k("bandpass",900,5e3,.8,.25)},ding(){[1568,2093,3136].forEach((B,L)=>v("sine",B,B,.7,.16,L*.06))},wind(){k("bandpass",300,1800,.6,.5),k("bandpass",1800,400,.7,.4,.5)},quake(){v("sine",75,26,.9,1),k("lowpass",420,60,.9,1)},glass(){for(let B=0;B<7;B++)v("triangle",Tt(2600,1700),Tt(900,900),.22,.1,B*.035);k("highpass",3e3,7e3,.35,.35)},bricks(){for(let B=0;B<8;B++)k("lowpass",Tt(900,300),90,.16,.7,B*.075);v("sine",80,30,.7,.7)},magic(){[392,494,587,784,988,1175].forEach((B,L)=>v("sine",B,B*1.01,.9,.11,L*.13))},stop(){v("sine",620,55,.5,.5)},crown(){[2637,2349,2794].forEach((B,L)=>v("triangle",B,B*.98,.35,.2/(L+1),[0,.3,.47][L]))}})[E]()}let $=(E,N,O)=>e.run(N,k=>{E.visible=k<1,O(k,E)}),ut=0;function ot(E,N,O,k,v=.05){let B=o[ut=(ut+1)%5];B.material.color.set(k),B.position.copy(E).setY(E.y+v),$(B,O,L=>{B.scale.setScalar(.1+N*jn(L)),B.material.opacity=1-L})}function st(E,N,O,k=1){for(let v=0;v<N;v++){let B=Tt(6.283),L=Tt(2.2,.8)*k;r.puff.add(nd.copy(E).setY(E.y+.1).clone(),new R(Math.cos(B)*L,Tt(1.6,.3)*k,Math.sin(B)*L),{life:Tt(.4,.5),size:Tt(.13,.1)*k,g:-.3,drag:3,color:O,spin:2})}}let at=0;function gt(E,N,O,k,v=1){at=(at+2)%8,[c[at],c[at+1]].forEach((B,L)=>{B.material.color.set(L?"#FFFFFF":k),B.position.copy(E).setY(.6),B.rotation.set(0,N,O,"YXZ"),$(B,.26,nt=>{B.scale.setScalar(((L?.72:.85)+nt*.35)*v),B.material.opacity=1-nt*nt,B.rotation.z=O+(nt-.5)*1.3})})}function Rt(E,N,O,k){let v=p[N%6];return v.geometry=E.m.main,v.material.color.set(O),v.material.opacity=k,v.visible=!0,v.position.copy(E.root.position),v.rotation.set(0,E.yaw,0),v.scale.setScalar(E.size),v}let et={1:{d:1.5,word:"VUUUSH!",name:"Yulduzga aylanish",go(E){let{v:N,p:O,dir:k}=E,v=O.clone().addScaledVector(k,1.1).setY(4.1);E.at(0,()=>{X("fly"),st(O,10,"#FFF3D6"),ot(O,1.5,.5,"#FFFFFF")});let B=0;E.run(0,.85,L=>{let nt=L*L*(1.6-.6*L);N.root.position.lerpVectors(O,v,nt),N.root.rotation.set(0,N.yaw,0),N.tz=L*19,N.size=E.S*(1-.9*L*L),E.look.copy(N.root.position).multiplyScalar(.75),E.look.x+=O.x*.25,E.look.z+=O.z*.25,(B+=1)%2===0&&r.star.add(N.root.position,new R(Tt(.8)-.4,-Tt(.8),Tt(.8)-.4),{life:.6,size:Tt(.09,.05),color:Tt()<.5?"#FFE27A":"#FFFFFF",spin:5,rot:[-.5,E.az,Tt(3)]})}),E.at(.85,()=>{N.root.visible=!1,X("ding"),Y("rgba(255,255,255,.55)",260);let L=r.star.add(v,new R,{life:.62,size:.95,color:"#FFF6C9",spin:0,rot:[-.45,E.az,0],keep:1});L.w=[0,0,5];for(let nt=0;nt<14;nt++){let G=nt*.449;r.star.add(v,new R(Math.cos(G)*2.6,Math.sin(G)*2.6,0).applyAxisAngle(new R(0,1,0),E.az),{life:.6,size:Tt(.14,.06),drag:2.5,color:nt%2?"#FFD35A":"#FFFFFF",rot:[-.45,E.az,0]})}})}},2:{d:1.65,word:"SHUVVV!",name:"Shamolga aylanish",go(E){let{v:N,p:O}=E,k=N.c;E.at(0,()=>X("wind")),E.run(0,.5,v=>{N.tx=-.85*Math.sin(Math.min(1,v*1.3)*rn/2),N.root.position.y=.35*yn(v)}),E.run(.05,1.15,()=>{for(let v=0;v<2;v++){let B=Tt(6.283),L=Tt(.5,.55);r.petal.add(new R(O.x+Math.cos(B)*L,Tt(.3),O.z+Math.sin(B)*L),new R(0,Tt(1.6,1.2),0),{life:Tt(.5,.7),size:Tt(.06,.07),color:[k.trim,k.gold,"#FFFFFF",k.iris2][Math.floor(Tt(4))],swirl:Tt(4,6),center:O})}});for(let v=0;v<3;v++)E.at(.1+v*.22,()=>ot(O.clone().setY(.2+v*.45),1.15,.6,v%2?k.gold:"#FFFFFF"));E.run(.5,1,v=>{N.root.visible=v<.55,N.yaw+=.5,N.root.rotation.y=N.yaw,N.sq=1+v*1.1,N.size=E.S*(1-v);for(let B=0;B<5;B++){let L=E.az+(B-2)*.75+v*2.4,nt=jn(v)*2.7,G=Rt(N,B,B%2?k.trim:k.iris2,.62*(1-v));G.position.set(O.x+Math.sin(L)*nt,.25+Math.abs(Math.sin(v*9+B))*.35+v*1.2,O.z+Math.cos(L)*nt),G.rotation.y=L+1,G.scale.setScalar(E.S*.72),G.visible=v<1}})}},3:{d:1.95,word:"GUMBUR!",name:"Zilzila va billur",go(E){let{v:N,p:O}=E,k=N.c;E.run(0,.3,v=>{N.tx=-.4*yn(v),N.root.position.y=.3*yn(v)}),E.run(.3,.28,v=>{N.tz=1.42*v*v,N.tx=-.4*(1-v),N.root.position.y=.3*(1-v*v)}),E.at(.58,()=>{X("quake"),e.shake(.2),Y("rgba(255,240,200,.6)",220),st(O,20,"#E7D2AA",1.35),m.position.copy(O).setY(.014),m.material.color.set("#FFC24A"),$(m,1.3,v=>{m.scale.setScalar(3.4*jn(Math.min(1,v*5))),m.material.opacity=1-v*v});for(let v=0;v<22;v++){let B=Tt(6.283),L=Tt(1.3,.5);r.shard.add(new R(O.x+Math.cos(B)*L,.05,O.z+Math.sin(B)*L),new R(0,Tt(3,1.6),0),{life:1,size:Tt(.09,.05),g:5,color:v%2?"#C9A878":"#8B6B4A"})}}),[.58,.72,.88].forEach((v,B)=>E.at(v,()=>ot(O,2.2+B*.7,.65,B%2?"#FFFFFF":"#FFC24A"))),E.at(1.1,()=>{N.glow(!0)}),E.run(1.1,.26,v=>{N.size=E.S*(1+.1*Math.sin(v*30))}),E.at(1.36,()=>{N.root.visible=!1,X("glass"),Y("rgba(255,255,255,.85)",280);for(let v=0;v<60;v++){let B=Tt(6.283),L=Tt(3.2,.8);r.shard.add(new R(O.x+Tt(.7)-.35,Tt(.5,.1),O.z+Tt(.7)-.35),new R(Math.cos(B)*L,Tt(3.6,.8),Math.sin(B)*L),{life:Tt(.5,.6),size:Tt(.12,.05),g:6.5,floor:1,color:[k.robe,k.trim,"#FFFFFF",k.gold][v%4]})}})}},4:{d:2.05,word:"QARSSS!",name:"Bir zarbda qulash",go(E){let{v:N,p:O,az:k}=E,v=N.c,B=Math.cos(k),L=-Math.sin(k);E.at(0,()=>{h.position.copy(O).setY(.68),h.rotation.set(0,k,.5,"YXZ"),X("dash"),$(h,.42,G=>{h.scale.set(5*jn(Math.min(1,G*3)),.07*(1-G),1),h.material.opacity=1})});let nt=[];E.at(.5,()=>{X("bricks"),N.root.visible=!1;for(let G=0;G<9;G++)for(let Mt=0;Mt<9;Mt++){let yt=Mt*.698+G%2*.35,T=G>7?.31:.27,M=Math.sin(yt)*T,H=Math.cos(yt)*T,K=M*B+H*L,dt=.1+G*.128,pt=dt>.62+K*.55,Ut=r.brick.add(new R(O.x+M,dt,O.z+H),new R,{life:1.5,size:1,shape:[.19,.115,.1],color:G===7||G===1?v.trim:G===8&&Mt%2?v.gold:Mt%3?v.robe:v.soft,spin:0,rot:[0,yt,0],keep:1});nt.push([Ut,pt,dt])}}),E.run(.5,.34,(G,Mt)=>nt.forEach(([yt,T])=>{if(T){let M=Mt*1.5*G;yt.p.x+=B*M,yt.p.z+=L*M,yt.p.y-=M*.55}})),E.at(.84,()=>{e.shake(.16),st(O,24,"#D9CDB6",1.3),ot(O,2.1,.6,"#FFFFFF"),nt.forEach(([G,Mt,yt])=>{G.g=9,G.floor=1;let T=G.p.clone().sub(O);G.v.set(T.x*Tt(5,1)+(Mt?B*1.6:0),Tt(Mt?1.4:.8),T.z*Tt(5,1)+(Mt?L*1.6:0)),G.w=[Tt(14)-7,Tt(14)-7,Tt(14)-7]})})}},5:{d:2.1,word:"SIRRR\u2026",name:"Girih sehri",go(E){let{v:N,p:O}=E,k=N.c;E.at(0,()=>{X("magic"),g.forEach((v,B)=>{v.material.color.set(B?k.gold:k.iris2),$(v,1.95,L=>{let nt=jn(Math.min(1,L*4))*(L>.85?(1-L)/.15:1);v.position.copy(O).setY(B?.1+1.9*yn(Math.min(1,L*1.8)):.03),v.scale.setScalar((B?.8:1.45)*nt+.001),v.rotation.z=(B?-1:1)*L*4,v.material.opacity=.95})}),d.material.color.set(k.gold),$(d,1.95,v=>{d.position.copy(O).setY(3.5);let B=v<.25?jn(v*4):v>.8?(1-v)*5:1;d.scale.set(.75*B+.001,1,.75*B+.001),d.material.opacity=.42*B})}),E.run(.1,1.4,(v,B)=>{N.root.position.y=1.05*yn(Math.min(1,v*1.4)),N.yaw+=B*(1.5+v*13),N.root.rotation.y=N.yaw,E.look.y=.5+.5*yn(v)}),E.run(.7,.85,v=>{N.size=E.S*(1-v*v),N.sq=1+v*.8;for(let B=0;B<2;B++){let L=Tt(6.283);r.petal.add(new R(O.x+Math.cos(L)*.3,.7+Tt(1.3),O.z+Math.sin(L)*.3),new R(Math.cos(L)*.5,Tt(1.2,.8),Math.sin(L)*.5),{life:Tt(.6,.8),size:Tt(.06,.06),swirl:3.4,center:O,color:["#FFD766","#FFF3C4",k.trim,k.gold][B+(Tt()<.5?2:0)]})}}),E.at(1.55,()=>{N.root.visible=!1,Y("rgba(255,226,140,.6)",380),ot(O.clone().setY(1.2),2,.5,k.gold,0);for(let v=0;v<26;v++){let B=v*.2417;r.petal.add(new R(O.x,1.35,O.z),new R(Math.cos(B)*Tt(2,1.4),Tt(1.4),Math.sin(B)*Tt(2,1.4)),{life:Tt(.4,.7),size:Tt(.07,.06),drag:1.8,g:1.5,color:v%2?"#FFD766":"#FFFFFF"})}})}},6:{d:2.9,word:"MOT!",name:"Tojning qulashi",go(E){let{v:N,p:O}=E,k=N.c,v=new R(...N.m.crown[1]),B=N.crown;E.at(0,()=>{X("stop"),e.filter("grayscale(1) contrast(1.25)")}),E.at(.55,()=>{N.root.add(B),B.scale.setScalar(E.S),X("hit"),e.shake(.12),ot(O,2.4,.7,"#FFFFFF")});let L=[[0,.62,.5],[.62,.3,.16],[.92,.17,.06]];E.run(.55,1.1,(nt,G)=>{let Mt=nt*1.09,yt=0;L.forEach(([H,K,dt])=>{Mt>=H&&Mt<H+K&&(yt=Math.sin((Mt-H)/K*rn)*dt)});let T=Math.min(1,Mt/.62),M=T*T;B.position.set(.62*T,v.y*(1-M)+.2*M+yt,v.z+.6*T).multiplyScalar(E.S),B.rotation.z=-Math.min(1.9,Mt*3.2),B.rotation.y=Math.min(1,nt*1.2)*5}),[1.17,1.47,1.64].forEach((nt,G)=>E.at(nt,()=>{G||X("crown")})),E.run(.7,.8,nt=>{N.kneel=yn(nt),N.tx=.38*yn(nt)}),E.at(1.65,()=>{N.fall=!0,e.filter(""),Y("rgba(255,255,255,.75)",420)}),E.at(1.65,()=>d.material.color.set("#FFF0C0")),E.at(1.65,()=>$(d,1.25,nt=>{d.position.copy(O).setY(3.5);let G=Math.sin(Math.min(1,nt*1.1)*rn);d.scale.set(.9*G+.001,1,.9*G+.001),d.material.opacity=.4*G})),E.run(1.65,1.1,()=>{r.petal.add(new R(O.x+Tt(4)-2,Tt(1,2.2),O.z+Tt(4)-2),new R(Tt(.5)-.25,-.9,Tt(.5)-.25),{life:1.8,size:Tt(.05,.07),color:[k.trim,"#FFD766","#FFFFFF"][Math.floor(Tt(3))],spin:5})})}}},mt=(E,N,O)=>{for(let k=0;k<N;k++){let v=Rt(E.a,k,k%2?E.c.trim:E.c.gold,O-k*.07),B=E.a.trail=E.a.trail||[];k||(B.unshift(E.a.root.position.clone()),B.length=Math.min(B.length,12)),v.position.copy(B[Math.min(B.length-1,(k+1)*2)])}},Dt={1:{d:.72,far:.86,name:"Uch zarba",go(E){let{a:N}=E;E.run(0,.28,O=>{N.root.position.lerpVectors(E.f,E.near,O*O),N.root.position.y=Math.abs(Math.sin(O*rn*2))*.22,N.tx=.4,mt(E,3,.3)}),[.3,.43,.56].forEach((O,k)=>{E.at(O,()=>{X("dash"),gt(E.sp,E.az,k%2?-.9:.9,k%2?"#FFFFFF":E.c.iris2,.62),Ot(.05)}),E.run(O,.12,v=>{N.tz=Math.sin(v*rn)*(k%2?.5:-.5),N.root.position.y=Math.sin(v*rn)*.18})})}},2:{d:.82,far:.98,name:"Osmondan sakrash",go(E){let{a:N}=E,O=E.sp.clone().addScaledVector(E.dir,-.5).setY(3.9);E.at(.02,()=>{st(E.f,8,"#EADFC6"),X("fly")}),E.run(0,.4,k=>{N.root.position.lerpVectors(E.f,O,jn(k)),N.tx=-.6*jn(k),mt(E,4,.3)}),E.at(.3,()=>ot(E.sp,1,.5,E.c.gold)),E.run(.4,.24,k=>{N.root.position.copy(O),N.root.position.y+=Math.sin(k*rn)*.15,N.tx=-.6+k*.9}),E.run(.64,.18,k=>{N.root.position.lerpVectors(O,E.near,k*k),N.tx=.3,mt(E,4,.45)}),E.at(.82,()=>{ot(E.near,2,.5,"#FFFFFF"),st(E.near,14,"#EADFC6"),Ot(.16)})}},3:{d:.88,far:.98,name:"Bo\u2018ron hamlasi",go(E){let{a:N}=E,O=E.f.clone().addScaledVector(E.dir,-.3);E.run(0,.3,k=>{N.root.position.lerpVectors(E.f,O,yn(k)),N.tx=-.34*yn(k)}),E.at(.05,()=>X("wind")),E.run(.3,.58,k=>{N.root.position.lerpVectors(O,E.near,k*k*k*.5+k*.5*k),N.tx=.22,N.tz=Math.sin(k*22)*.13,N.root.position.y=Math.abs(Math.sin(k*11))*.09,mt(E,3,.25)}),[.38,.52,.64,.76].forEach(k=>E.at(k,()=>{st(N.root.position,5,"#E7D2AA",.8),ot(N.root.position,.8,.35,"#FFE9B0"),Ot(.07)})),E.at(.88,()=>ot(E.sp,2.6,.5,E.c.gold))}},4:{d:.98,far:2.5,slash:!1,name:"Nur to\u2018plari",go(E){let{a:N}=E;E.run(0,.26,k=>{N.root.position.lerpVectors(E.f,E.near,yn(k)),Tt()<.5&&st(N.root.position,1,"#EADFC6",.5)});let O=()=>N.root.position.clone().addScaledVector(E.dir,.35).setY(.42);E.run(.24,.24,k=>{N.sq=1-.16*yn(k);let v=O(),B=Tt(6.283),L=.7*(1-k*.5);r.star.add(new R(v.x+Math.sin(B)*L,v.y+Math.cos(B)*L,v.z),new R(-Math.sin(B)*3,-Math.cos(B)*3,0),{life:.2,size:.09,color:E.c.iris2,rot:[-.5,E.az,0]})}),[.5,.65,.8].forEach((k,v)=>{E.at(k,()=>{let B=O(),L=E.sp.clone().setY(.55+v*.12).sub(B).divideScalar(.17);X("cut"),N.sq=1.12;let nt=r.star.add(B,L,{life:.18,size:.34,color:v===1?"#FFFFFF":E.c.gold,spin:0,rot:[-.4,E.az,0],keep:1});nt.w=[0,0,20];for(let G=0;G<5;G++)r.puff.add(B.clone().addScaledVector(L,G*.008),L.clone().multiplyScalar(.6-G*.1),{life:.2,size:.1-G*.012,color:E.c.iris2})}),E.at(k+.17,()=>{ot(E.sp.clone().setY(.5),.9,.25,E.c.gold),Ot(.07),X("dash")}),E.run(k,.13,B=>{N.root.position.copy(E.near).addScaledVector(E.dir,-.16*Math.sin(B*rn))})})}},5:{d:1.05,far:1.25,slash:!1,name:"Oltin yomg\u2018ir",go(E){let{a:N}=E,O=k=>{for(let v=0;v<16;v++){let B=v*.393;r.petal.add(k.clone().setY(.3+Tt(1)),new R(Math.cos(B)*Tt(1.6,.8),Tt(1.6,.3),Math.sin(B)*Tt(1.6,.8)),{life:Tt(.3,.35),size:Tt(.06,.06),drag:2,color:[E.c.gold,E.c.trim,"#FFFFFF"][v%3]})}};E.at(0,()=>{X("magic"),O(E.f)}),E.run(0,.2,k=>{N.root.position.copy(E.f),N.size=E.S*(1-k)+.001,N.sq=1+k}),E.at(.2,()=>{N.root.visible=!1,g[1].material.color.set(E.c.gold),$(g[1],.8,k=>{g[1].position.copy(E.sp).setY(2.5),g[1].scale.setScalar(1.25*jn(Math.min(1,k*4))*(k>.85?(1-k)/.15:1)+.001),g[1].rotation.z=k*5,g[1].material.opacity=1})});for(let k=0;k<9;k++)E.at(.42+k*.055,()=>{let v=Tt(6.283),B=Tt(.42);r.shard.add(new R(E.sp.x+Math.cos(v)*B,2.4,E.sp.z+Math.sin(v)*B),new R(0,-15,0),{life:.16,size:.13,shape:[.5,4.5,.5],color:k%2?"#FFFFFF":E.c.gold,spin:0,rot:[0,v,0],keep:1}),k%3===0&&X("dash"),k>2&&Ot(.05)});E.at(.82,()=>{N.root.visible=!0,N.root.position.copy(E.near),O(E.near)}),E.run(.82,.2,k=>{N.root.position.copy(E.near),N.size=E.S*jn(k),N.sq=2-k})}},6:{d:1,far:1,big:1,name:"Hukmdor zarbasi",go(E){let{a:N}=E;E.at(0,()=>{d.material.color.set(E.c.gold),$(d,.9,O=>{d.position.copy(N.root.position).setY(3.5);let k=Math.sin(O*rn);d.scale.set(.5*k+.001,1,.5*k+.001),d.material.opacity=.4*k})}),E.run(0,.5,O=>{N.root.position.lerpVectors(E.f,E.near,yn(O)),N.root.position.y=Math.abs(Math.sin(O*rn*2))*.05}),E.at(.55,()=>{X("stop"),Nt("brightness(.55) saturate(.5)"),ot(E.near,1.4,.4,E.c.gold)}),E.run(.55,.32,O=>{N.root.position.copy(E.near),N.root.position.y=.22*yn(O),N.tx=-.2*yn(O)}),E.at(.88,()=>{Nt(""),X("dash"),h.position.copy(E.sp).setY(.7),h.rotation.set(0,E.az,-.35,"YXZ"),$(h,.3,O=>{h.scale.set(7*jn(Math.min(1,O*3)),.1*(1-O),1),h.material.opacity=1})}),E.run(.88,.12,O=>{N.tx=-.2+.5*O,N.root.position.y=.22*(1-O)})}}};function Ot(E){e.shake(E)}function Nt(E){e.filter(E)}return{P:r,DEATH:et,ATTACK:Dt,lines:S,flash:Y,word:it,cutin:ct,snd:X,ring:ot,puffs:st,slash:gt,ghost:Rt,hideCut(){b.hidden=!0},update(E,N){for(let O in r)r[O].update(E);C(N)},clear(){for(let E in r)r[E].clear();[...o,...c,...g,...p,h,d,m].forEach(E=>{E.visible=!1}),S(0),_.hidden=b.hidden=!0}}}var Et=Math.PI,me=[Et/2,0,0],Uc=new xe,hd=new Kn,ud=new un,m_=new R(0,1,0),dd=1.4,Nc=.86;function w(n,t,e=[0,0,0],i=[1,1,1],s=[0,0,0],r={}){typeof i=="number"&&(i=[i,i,i]);let a=n.index?n.toNonIndexed():n.clone();a.applyMatrix4(Uc.compose(new R(...e),ud.setFromEuler(hd.set(...s)),new R(...i))),r.flat&&a.computeVertexNormals();let o=a.attributes.position.count,l=a.attributes.position,c=new qt(t),h=new Float32Array(o*3),u=new Float32Array(o*2);for(let d=0;d<o;d++)h[d*3]=c.r,h[d*3+1]=c.g,h[d*3+2]=c.b,u[d*2]=.5,u[d*2+1]=.94;if(r.tex)for(let d=0;d<o;d+=3){let f=[0,1,2].map(p=>Math.hypot(l.getX(d+p),l.getZ(d+p))<1e-4?null:Math.atan2(l.getX(d+p),l.getZ(d+p))/Et/2+.5),g=f.filter(p=>p!==null),x=Math.max(...g),m=Math.min(...g);f.forEach((p,y)=>{p===null?p=(x+m)/2:x-m>.5&&p<.5&&(p+=1),u[(d+y)*2]=p,u[(d+y)*2+1]=Math.max(0,l.getY(d+y))/dd*Nc})}a.setAttribute("color",new Re(h,3)),a.setAttribute("uv",new Re(u,2));for(let d of Object.keys(a.attributes))["position","normal","color","uv"].includes(d)||a.deleteAttribute(d);return a}var wt=(n,t=16)=>(t=Math.min(t,Math.round(5+n*95)),new ai(n,t,Math.max(4,Math.round(t*.7)))),we=(n,t,e,i=20)=>new He(n,t,e,i),Ye=(n,t,e=14)=>new wi(n,t,e),Vt=(n,t,e=28)=>new We(n,t,t<.015?4:t<.03?6:8,Math.min(e,Math.round(9+n*90))),ye=(n,t,e)=>new Ke(n,t,e),xn=n=>new Ei(n);function se(n,t=32,e=.007){let i=[];return n.forEach((s,r)=>{let a=n[r-1],o=n[r+1];if(!a||!o)return i.push(s);let l=[s[0]-a[0],s[1]-a[1]],c=[o[0]-s[0],o[1]-s[1]],h=Math.hypot(...l),u=Math.hypot(...c);if((l[0]*c[0]+l[1]*c[1])/(h*u||1)>.8||h<e*2.2||u<e*2.2)return i.push(s);i.push([s[0]-l[0]/h*e,s[1]-l[1]/h*e],[s[0]+c[0]/u*e,s[1]+c[1]/u*e])}),new oi(i.map(s=>new ft(Math.max(0,s[0]),s[1])),t)}function g_(n,t,e,i,s){let r=new sn;r.absarc(0,0,t,e,i,!1),r.absarc(0,0,n,i,e,!0);let a=new In(r,{depth:s,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1,curveSegments:5});return a.rotateX(-Et/2),a}var Bc=(n,t,e,i,s,r,a,o=.6,l)=>{for(let c=0;c<t;c++){let h=c*Et*2/t;n.push(w(g_(e,i,h,h+Et*2/t*o,r),a,[0,s,0],[1,1,1],[0,0,0],l))}};function Se(n,t,e,i,s,r,a=10,o){let l=new R(...t),c=new R(...e),h=c.clone().sub(l),u=new He(s,i,h.length(),a,1,!0);u.applyQuaternion(new un().setFromUnitVectors(m_,h.clone().normalize()));let d=l.add(c).multiplyScalar(.5);n.push(w(u,r,[d.x,d.y,d.z],1,[0,0,0],o),w(wt(i,a),r,t,1,[0,0,0],o),w(wt(s,a),r,e,1,[0,0,0],o))}function bn(n,t,e,i){return w(new ps(new us(n.map(s=>new R(...s))),n.length*6,t,9),e,[0,0,0],1,[0,0,0],i)}var ci=(n,t=1,e=[0,0,0],i=0)=>{Uc.compose(new R(...e),ud.setFromEuler(hd.set(0,i,0)),new R(t,t,t));let s=Uc.clone();return n.forEach(r=>r.applyMatrix4(s)),n};function Oc(n,t,e,i){let s=new sn;if(i){let a=new cr(n.concat([n[0]]).map(o=>new ft(...o)));s.setFromPoints(a.getPoints(n.length*4))}else s.setFromPoints(n.map(a=>new ft(...a)));let r=new In(s,{depth:t,bevelEnabled:e>0,bevelSize:e*.6,bevelThickness:e,bevelSegments:i?5:1,curveSegments:1});return r.translate(0,0,-t/2),r.rotateY(-Et/2),i&&(r.deleteAttribute("uv"),r.deleteAttribute("normal"),r=td(r,5e-4)),r}var __=[[.17,.19],[.205,.3],[.19,.42],[.125,.52],[.11,.585],[.16,.6],[.235,.565],[.315,.535],[.36,.56],[.365,.625],[.32,.71],[.255,.81],[.2,.9],[.165,.975],[.12,1],[.05,.985],[-.04,.945],[-.125,.86],[-.185,.73],[-.21,.57],[-.205,.4],[-.18,.19]];function y_(n,t,e,i,s){let r=Oc(__,.1,.075,!0),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o),c=a.getZ(o),h=Ec.smoothstep(.56-l,0,.34),u=Ec.smoothstep(c,.16,.36);a.setX(o,a.getX(o)*(1+h*.5-u*.34)*(l>.88?.74:1))}r.computeVertexNormals(),n.push(w(r,t,[0,0,0],1,[0,0,0],s));for(let o of[-1,1])n.push(w(wt(.105),t,[o*.058,.68,.13],[.52,1.05,1],[0,0,0],s),w(wt(.1),t,[o*.075,.42,.03],[.65,1.7,1.2],[.15,0,0],s),w(wt(.024,10),e,[o*.098,.765,.185],[.6,.8,1.15],[.5,0,0]),w(Vt(.034,.009,14),t,[o*.094,.768,.185],[1,.8,1],[0,Et/2,.3]),w(wt(.014,8),e,[o*.056,.61,.352],[1,.8,1]),w(Ye(.036,.14,9),t,[o*.052,1.03,.11],[.8,1,1],[-.22,0,-o*.1],s),w(ye(.012,.012,.1),e,[o*.066,.566,.31],1,[.18,o*.28,0]));for(let o=0;o<8;o++){let l=o/7,c=.97-l*.58,h=-.03-Math.sin(l*1.9)*.165;n.push(w(wt(.05,10),i,[0,c,h-.018],[1.05,1.25,.75],[.6+l*.75,0,0]))}}var wr=(n,t)=>[Ai(n),[0,t,0]],pr=(n=1)=>[[0,0],[.3*n,0],[.315*n,.025],[.315*n,.075],[.295*n,.095],[.268*n,.105],[.272*n,.13],[.235*n,.16],[.18*n,.2]],mr=(n,t,e=1)=>n.push(w(we(.302*e,.302*e,.02,32),t.dark,[0,-.002,0]),w(Vt(.317*e,.0075,36),t.trim,[0,.05,0],1,me)),x_={1(n){let t=[w(se([...pr(.92),[.125,.3],[.095,.44],[.1,.46],[.172,.472],[.178,.49],[.15,.512],[.1,.525],[.085,.545]]),n.robe),w(wt(.148,26),n.robe,[0,.665,0])];return mr(t,n,.92),{g:t,h:.82}},2(n){let t=[w(se([...pr(),[.2,.215],[0,.22]]),n.robe)];return mr(t,n),y_(t,n.robe,n.dark,n.soft),{g:t,h:1.1}},3(n){let t=[w(se([...pr(),[.13,.3],[.1,.5],[.105,.53],[.185,.545],[.19,.565],[.155,.585],[.12,.6],[.15,.615],[.12,.635],[.095,.65]]),n.robe),w(se([[.09,.645],[.14,.7],[.158,.77],[.145,.85],[.095,.94],[.045,.995],[0,1.01]]),n.robe),w(wt(.04,14),n.robe,[0,1.03,0]),w(we(.088,.088,.013,28),n.dark,[0,.885,.052],1,[-.75,0,0])];return mr(t,n),{g:t,h:1.08}},4(n){let t=[w(se([...pr(1.03),[.19,.23],[.165,.36],[.155,.55],[.165,.575],[.215,.59],[.22,.612],[.18,.632],[.185,.66],[.232,.7],[.238,.84],[.17,.84],[.165,.79],[0,.79]]),n.robe)];return mr(t,n,1.03),Bc(t,6,.166,.238,.836,.085,n.robe,.62),t.push(w(Vt(.24,.007,36),n.trim,[0,.725,0],1,me)),{g:t,h:.95}},5(n){let t=[w(se([...pr(1.06),[.15,.32],[.11,.58],[.102,.74],[.108,.76],[.195,.775],[.2,.797],[.16,.818],[.12,.83],[.155,.845],[.12,.865],[.1,.885],[.118,.96],[.172,1.075],[.182,1.1],[.16,1.1],[.135,1.07],[0,1.085]]),n.robe),w(se([[.125,1.06],[.1,1.11],[.05,1.135],[0,1.14]]),n.robe),w(wt(.042,14),n.robe,[0,1.165,0])];mr(t,n,1.06);for(let e=0;e<10;e++){let i=e*Et/5;t.push(w(wt(.031,10),n.robe,[Math.sin(i)*.17,1.106,Math.cos(i)*.17]))}return t.push(w(Vt(.126,.007),n.trim,[0,.965,0],1,me)),{g:t,h:1.24}},6(n){let t=[w(se([...pr(1.1),[.16,.32],[.12,.6],[.11,.82],[.116,.84],[.21,.857],[.215,.88],[.17,.902],[.13,.915],[.165,.93],[.13,.952],[.108,.975],[.125,1.05],[.17,1.16],[.178,1.185],[.12,1.19],[0,1.19]]),n.robe)];mr(t,n,1.1),t.push(w(Vt(.133,.007),n.trim,[0,1.06,0],1,me));let e=[w(se([[.17,-.02],[.176,0],[.165,.03],[.12,.07],[.06,.095],[.035,.11],[.03,.125],[.058,.14],[.03,.158],[0,.16]]),n.robe),w(wt(.05,14),n.robe,[0,.2,0],[1,1.5,1]),w(Ye(.02,.07,10),n.robe,[0,.29,0])];for(let i=0;i<6;i++)e.push(w(ye(.012,.1,.02),n.trim,[Math.sin(i*Et/3)*.108,.055,Math.cos(i*Et/3)*.108],1,[-.95,i*Et/3,0].map((s,r)=>r===0?0:s)));return{g:t,h:1.52,crown:wr(e,1.2)}}};function gr(n,t,e){let i=[];i.push(w(se([[0,0],[.17,0],[.175,.05],[.135,.19],[.15,.32],[.115,.39],[.06,.42],[0,.42]],20),t.robe),w(Vt(.14,.018,20),t.soft,[0,.19,0],1,me),w(ye(.022,.2,.02),t.soft,[-.035,.32,.135],1,[-.18,0,-.32]),w(ye(.022,.2,.02),t.soft,[.035,.32,.135],1,[-.18,0,.32]));for(let s=0;s<9;s++){let r=-1.3+s*.325;i.push(w(ye(.012,.13,.014),t.soft,[Math.sin(r)*.163,.09,Math.cos(r)*.163],1,[-.18,r,0]))}i.push(w(wt(.108,18),t.robe,[0,.52,.01],[.92,1.12,1]),w(Ye(.024,.07,6),t.robe,[0,.525,.118],[1,1,.9],[-.25,0,0]),w(ye(.13,.014,.02),t.soft,[0,.562,.1],1,[.2,0,0]),w(ye(.075,.013,.018),t.soft,[0,.478,.108]));for(let s of[-1,1])i.push(w(wt(.017,8),t.dark,[s*.038,.54,.101],[1.25,.7,.5]),w(wt(.026,8),t.robe,[s*.1,.525,.01],[.5,1,.8]));e.beard&&i.push(w(Ye(.065,.15,10),t.soft,[0,.43,.085],[1,1,.6],[Et-.15,0,0])),e.cap==="helm"&&i.push(w(se([[.118,.57],[.122,.585],[.11,.64],[.065,.72],[.02,.78],[0,.8]],18),t.robe),w(Vt(.12,.013,20),t.soft,[0,.58,0],1,me)),e.cap==="cap"&&i.push(w(se([[.115,.57],[.13,.59],[.12,.66],[.085,.78],[.075,.86],[.05,.88],[0,.885]],18),t.robe),w(Vt(.127,.016,20),t.soft,[0,.6,0],1,me),w(Vt(.085,.01,18),t.soft,[0,.78,0],1,me)),(e.arms||[]).forEach(s=>{let r=s[0];Se(i,[r*.135,.35,.01],s[1],.047,.038,t.robe,9),Se(i,s[1],s[2],.037,.03,t.robe,9)}),(e.more||[]).forEach(s=>i.push(s)),n.push(...ci(i,e.k||1,e.at||[0,0,0],e.ry||0))}var rd=(n,t,e,i,s=n.robe)=>[w(wt(e,20),s,t,[1,1,.32],[0,i,0]),w(Vt(e*.95,e*.1,24),n.soft,[t[0]+Math.sin(i)*.01,t[1],t[2]+Math.cos(i)*.01],1,[0,i,0]),w(wt(e*.26,10),n.soft,[t[0]+Math.sin(i)*e*.32,t[1],t[2]+Math.cos(i)*e*.32],[1,1,.7],[0,i,0])];function _r(n,t,e,i,s=18){let r=se([[0,0],[1,0],[1.04,.02],[1.02,.075],[.95,.095],[0,.095]],32,.004);n.push(w(r,t.robe,[0,0,0],[e,1,i]));for(let a=0;a<s;a++){let o=a*Et*2/s;n.push(w(wt(.017,7),t.soft,[Math.sin(o)*e*1.02,.048,Math.cos(o)*i*1.02]))}}function od(n,t,e={}){let i=[],s=t.robe;i.push(w(wt(.17,18),s,[0,.43,-.03],[.88,.9,1.75]),w(wt(.155,16),s,[0,.46,.17],[.92,1.05,1]),w(wt(.165,16),s,[0,.45,-.21],[.95,1,1]));for(let r of[-1,1])Se(i,[r*.085,.38,.18],[r*.09,.2,.2],.058,.04,s,9),Se(i,[r*.09,.2,.2],[r*.09,.05,.185],.038,.04,s,9),Se(i,[r*.09,.38,-.23],[r*.095,.22,-.28],.068,.042,s,9),Se(i,[r*.095,.22,-.28],[r*.095,.05,-.24],.04,.042,s,9),i.push(w(Ye(.026,.09,7),s,[r*.038,.93,.28],[1,1,.7],[-.15,0,-r*.15]),w(wt(.014,7),t.dark,[r*.055,.84,.345],[.6,1,1.2]));Se(i,[0,.52,.2],[0,.8,.28],.115,.075,s,12),Se(i,[0,.85,.285],[0,.69,.42],.07,.046,s,11);for(let r=0;r<6;r++)i.push(w(wt(.036,8),t.soft,[0,.9-r*.075,.215-r*.022],[.6,1.3,.9],[-.3,0,0]));Se(i,[0,.49,-.34],[0,.22,-.4],.035,.05,t.soft,9),i.push(w(Vt(.062,.009,16),t.soft,[0,.755,.37],1,[-.65,0,0]),w(Vt(.155,.013,20),t.soft,[0,.47,.16],[.95,1.05,1],[.25,0,0]),w(se([[.155,0],[.165,.015],[.15,.1],[.1,.15],[0,.16]],18),t.soft,[0,.46,-.05],[.95,.9,1.05])),n.push(...ci(i,e.k||1,e.at||[0,0,0]))}function v_(n,t,e={}){let i=[],s=t.robe;i.push(w(wt(.25,20),s,[0,.43,-.08],[.95,.92,1.15]),w(wt(.175,18),s,[0,.56,.19],[.95,1.1,1]),w(wt(.09,12),s,[-.05,.7,.18]),w(wt(.09,12),s,[.05,.7,.18]));for(let r of[-1,1]){for(let a of[-.22,.1])Se(i,[r*.125,.34,a],[r*.13,.06,a],.088,.082,s,11),i.push(w(Vt(.088,.012,16),t.soft,[r*.13,.035,a],1,me));i.push(w(wt(.13,14),s,[r*.185,.57,.1],[.28,1.25,1],[0,r*.35,0]),w(Vt(.1,.009,18),t.soft,[r*.212,.57,.1],[1,1.25,1],[0,Et/2+r*.35,0]),w(wt(.017,8),t.dark,[r*.125,.62,.3],[.6,1,1]),w(bn([[r*.075,.47,.31],[r*.09,.4,.4],[r*.075,.43,.48]],.02,t.gold)))}i.push(bn([[0,.58,.34],[0,.44,.41],[0,.26,.4],[0,.16,.43],[0,.17,.49]],.05,s));for(let r=0;r<5;r++)i.push(w(Vt(.052,.006,14),t.soft,[0,.47-r*.06,.408-(r>2?.004:0)],1,[Et/2-.15,0,0]));i.push(w(we(.24,.285,.16,24),t.soft,[0,.565,-.1],[1,1,1.02]),w(Vt(.283,.014,26),s,[0,.495,-.1],1,me)),n.push(...ci(i,e.k||1,e.at||[0,0,0]))}var M_={1(n){let t=[];return _r(t,n,.25,.25,14),t.push(w(wt(.15,16),n.robe,[0,.17,.03],[1.25,.8,1.1])),Se(t,[.1,.2,.1],[.1,.1,.19],.062,.05,n.robe,9),Se(t,[-.1,.16,.08],[-.12,.12,-.13],.06,.048,n.robe,9),gr(t,n,{cap:"helm",at:[0,.17,0],k:.86,arms:[[-1,[-.2,.24,.08],[-.15,.22,.17]],[1,[.21,.22,.07],[.19,.3,.17]]],more:[...rd(n,[-.13,.2,.2],.135,-.25),w(ye(.03,.3,.014),n.gold,[.19,.47,.17],1,[0,.4,0]),w(ye(.085,.02,.03),n.soft,[.19,.33,.17],1,[0,.4,0])]}),{g:t,h:.88}},2(n){let t=[];_r(t,n,.235,.38,22),od(t,n,{k:.92,at:[0,.06,0]});for(let e of[-1,1])Se(t,[e*.09,.6,-.05],[e*.165,.42,.04],.055,.042,n.robe,9),Se(t,[e*.165,.42,.04],[e*.16,.29,.02],.04,.036,n.robe,9),t.push(w(wt(.034,8),n.robe,[e*.16,.27,.05],[.8,.7,1.6]));return gr(t,n,{cap:"helm",at:[0,.56,-.05],k:.7,arms:[[-1,[-.2,.24,.1],[-.13,.22,.22]],[1,[.22,.26,.04],[.23,.34,.16]]],more:[...rd(n,[-.17,.24,.19],.125,-.5),w(we(.013,.013,.82,7),n.soft,[.235,.46,.16],1,[.12,0,0]),w(Ye(.032,.11,4),n.gold,[.235,.91,.212],[1,1,.5],[.12,0,0])]}),{g:t,h:1.16}},3(n){let t=[];_r(t,n,.29,.39,24),v_(t,n,{k:.9,at:[0,.06,-.02]});let e=.64;t.push(w(ye(.3,.05,.3),n.robe,[0,e,-.11]));for(let i=0;i<4;i++){let s=i*Et/2;t.push(w(ye(.3,.1,.02),n.robe,[Math.sin(s)*.14,e+.06,Math.cos(s)*.14-.11],1,[0,s,0]));for(let r=-1;r<2;r++)t.push(w(ye(.045,.05,.026),n.soft,[Math.sin(s)*.14+Math.cos(s)*r*.1,e+.125,Math.cos(s)*.14-Math.sin(s)*r*.1-.11],1,[0,s,0]))}return gr(t,n,{cap:"helm",at:[0,.66,-.11],k:.66,arms:[[-1,[-.21,.27,.1],[-.12,.3,.2]],[1,[.21,.3,.02],[.17,.42,.1]]],more:[bn([[-.12,.08,.23],[-.13,.2,.3],[-.12,.3,.27],[-.13,.4,.3],[-.12,.52,.23]],.014,n.gold)]}),{g:t,h:1.2}},4(n){let t=[];_r(t,n,.33,.4,26);for(let e of[-1,1])od(t,n,{k:.6,at:[e*.115,.08,.16]});Se(t,[0,.3,.3],[0,.27,-.16],.02,.02,n.soft,7),t.push(w(ye(.23,.03,.03),n.soft,[0,.43,.24]),w(ye(.34,.035,.26),n.soft,[0,.25,-.2]),w(se([[.17,0],[.185,.01],[.195,.22],[.18,.235],[.165,.22],[.16,.01]],24),n.robe,[0,.26,-.2]));for(let e=0;e<9;e++){let i=-1.6+e*.4;t.push(w(ye(.02,.19,.014),n.soft,[Math.sin(i)*.192,.37,Math.cos(i)*.192-.2],1,[0,i,0]))}for(let e of[-1,1]){t.push(w(Vt(.155,.024,26),n.robe,[e*.235,.245,-.2],1,[0,Et/2,0]),w(we(.04,.04,.06,12),n.gold,[e*.245,.245,-.2],1,[0,0,Et/2]));for(let i=0;i<4;i++)t.push(w(we(.013,.013,.3,6),n.soft,[e*.235,.245,-.2],1,[i*Et/4,0,0]))}return gr(t,n,{cap:"helm",beard:1,at:[0,.36,-.21],k:.82,arms:[[-1,[-.2,.22,.12],[-.09,.24,.24]],[1,[.21,.32,.02],[.21,.46,.1]]],more:[w(we(.013,.013,.62,7),n.soft,[.21,.52,.1]),w(Ye(.036,.12,4),n.gold,[.21,.88,.1],[1,1,.5])]}),{g:t,h:1.06}},5(n){let t=[];_r(t,n,.29,.29,18),t.push(w(se([[0,.09],[.24,.09],[.25,.11],[.22,.14],[.22,.24],[.255,.27],[.255,.3],[0,.3]]),n.robe),w(wt(.23,18),n.soft,[0,.3,0],[1.02,.22,1.02]));for(let e=0;e<12;e++){let i=e*Et/6;t.push(w(Vt(.035,.009,10),n.soft,[Math.sin(i)*.222,.19,Math.cos(i)*.222],[1,1.2,1],[0,i,0]))}for(let e of[-1,1])Se(t,[e*.06,.37,.08],[e*.2,.35,.12],.07,.058,n.robe,10),Se(t,[e*.2,.35,.12],[-e*.02,.34,.21],.05,.04,n.robe,9);return gr(t,n,{cap:"cap",beard:1,at:[0,.33,0],k:1,arms:[[-1,[-.22,.2,.08],[-.1,.17,.2]],[1,[.22,.23,.08],[.15,.3,.2]]],more:[w(we(.03,.03,.22,10),n.gold,[.13,.36,.21],1,[0,0,.35]),w(Vt(.032,.008,12),n.soft,[.13,.36,.21],1,[Et/2,.35,0])]}),{g:t,h:1.24}},6(n){let t=[];_r(t,n,.33,.34,22),t.push(w(ye(.5,.24,.42),n.robe,[0,.21,-.03]),w(ye(.54,.035,.47),n.soft,[0,.335,-.02]),w(se([[0,0],[.27,0],[.27,.03],[0,.03]],24),n.soft,[0,.095,.06]));for(let r of[-1,1])b_(t,n,r),t.push(w(we(.032,.038,.86,10),n.robe,[r*.22,.78,-.21]),w(wt(.05,12),n.gold,[r*.22,1.24,-.21]));let e=[[-.2,.35],[.2,.35],[.2,.95],[.15,1.08],[0,1.17],[-.15,1.08],[-.2,.95]],i=new sn(e.map(r=>new ft(...r)));t.push(w(new In(i,{depth:.035,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:2}),n.robe,[0,0,-.245]));for(let r=0;r<11;r++){let a=-Et*.5+r*Et/10;t.push(w(wt(.018,7),n.gold,[Math.sin(a)*.165,.93+Math.cos(a)*.165,-.195]))}for(let r of[-1,1])Se(t,[r*.08,.43,.04],[r*.11,.42,.22],.075,.058,n.robe,10),Se(t,[r*.11,.42,.22],[r*.1,.17,.25],.055,.042,n.robe,9),t.push(w(wt(.045,9),n.soft,[r*.1,.14,.28],[.85,.7,1.5]));gr(t,n,{beard:1,at:[0,.38,-.03],k:1.08,arms:[[-1,[-.23,.2,.06],[-.17,.07,.2]],[1,[.23,.22,.07],[.19,.32,.18]]],more:[w(we(.016,.016,.36,8),n.soft,[.19,.36,.19]),w(wt(.052,12),n.gold,[.19,.57,.19]),...[0,1,2,3,4,5].map(r=>w(ye(.012,.06,.03),n.soft,[.19+Math.sin(r*Et/3)*.05,.57,.19+Math.cos(r*Et/3)*.05],1,[0,r*Et/3,0]))]});let s=[w(se([[.125,-.03],[.14,-.02],[.138,.06],[.12,.07],[.1,.1],[.06,.12],[0,.125]],22),n.robe),w(Vt(.14,.014,24),n.soft,[0,-.005,0],1,me),w(wt(.055,14),n.gold,[0,.2,0]),w(new We(.075,.018,8,18,Et),n.robe,[0,.175,0],1,[0,0,Et])];for(let r of[-1,1])for(let a=0;a<4;a++)s.push(w(wt(.06,10),a%2?n.soft:n.robe,[r*(.12+a*.012),.06+a*.035,0],[.42+a*.16,.24,.2],[0,0,r*(.5+a*.14)]));return{g:t,h:1.5,crown:wr(s,1.075)}}};function b_(n,t,e){n.push(w(wt(.055,12),t.robe,[e*.245,.39,.17],[1,1,1.1]),w(Vt(.05,.02,14),t.soft,[e*.245,.39,.145]),w(wt(.026,8),t.robe,[e*.245,.375,.225]),w(ye(.075,.055,.3),t.robe,[e*.245,.375,0]))}var yr={tex:1},Fc=n=>[[0,0],[.2*n,0],[.215*n,.02],[.2*n,.05],[.185*n,.06]],S_={1(n){return{g:[w(se([...Fc(1),[.25,.14],[.272,.24],[.25,.35],[.175,.43],[.135,.455],[.14,.475],[.165,.485],[.165,.505],[.13,.51]],36),n.robe,[0,0,0],1,[0,0,0],yr),w(se([[.17,.5],[.175,.515],[.15,.58],[.09,.63],[.035,.645],[.03,.66],[.055,.69],[.05,.725],[0,.745]],30),n.trim),w(Vt(.172,.011),n.gold,[0,.512,0],1,me)],h:.8}},2(n){let t=[w(wt(.25,26),n.robe,[0,.4,-.04],[.86,.82,1.15],[0,0,0],yr)];for(let e of[-1,1]){for(let i of[-.19,.12])t.push(w(se([[0,0],[.072,0],[.082,.02],[.075,.1],[.09,.25],[0,.3]],16),n.glaze,[e*.12,0,i]),w(Vt(.079,.013,16),n.trim,[e*.12,.035,i],1,me));t.push(w(Ye(.05,.14,12),n.glaze,[e*.07,1.03,.15],[1,1,.7],[-.1,0,-e*.25]),w(wt(.026,10),n.dark,[e*.098,.885,.25],[.6,1,1]),w(Vt(.036,.008,14),n.trim,[e*.102,.885,.25],1,[0,Et/2-e*.25,0]),w(wt(.014,7),n.dark,[e*.045,.8,.42]))}t.push(bn([[0,.42,.1],[0,.6,.17],[0,.78,.18],[0,.88,.2]],.125,n.glaze),w(wt(.14,18),n.glaze,[0,.885,.19],[.85,.95,1]),w(wt(.095,16),n.glaze,[0,.82,.335],[.85,.82,1.25]));for(let e=0;e<7;e++)t.push(w(wt(.048,10),e%2?n.gold:n.trim,[0,1.01-e*.082,.1-Math.sin(e*.5)*.055],[.8,1,1]));return t.push(bn([[0,.47,-.31],[0,.5,-.4],[0,.38,-.45],[0,.3,-.42]],.038,n.trim),w(Vt(.205,.02,26),n.trim,[0,.5,.1],[.92,1,1],[1.05,0,0]),w(wt(.13,14),n.gold,[0,.575,-.08],[1.05,.32,1.1]),w(Vt(.078,.012,16),n.gold,[0,.825,.31],[1,.95,1],[.15,0,0])),{g:ci(t,.95),h:1.1}},3(n){let t=[w(wt(.28,28),n.robe,[0,.42,-.07],[.98,.92,1.08],[0,0,0],yr),w(wt(.2,20),n.glaze,[0,.62,.19])];for(let e of[-1,1]){for(let i of[-.22,.1])t.push(w(se([[0,0],[.095,0],[.105,.02],[.095,.1],[.1,.28],[0,.3]],16),n.glaze,[e*.15,0,i]),w(Vt(.103,.014,18),n.trim,[e*.15,.04,i],1,me));t.push(w(wt(.165,16),n.glaze,[e*.235,.63,.13],[.22,1.1,.95],[0,e*.5,0]),w(wt(.115,14),n.trim,[e*.262,.63,.145],[.16,1.1,.95],[0,e*.5,0]),w(wt(.024,10),n.dark,[e*.115,.68,.345],[.8,1,.6]),w(bn([[e*.085,.52,.34],[e*.11,.44,.43],[e*.09,.47,.5]],.024,"#FFFFFF")))}return t.push(bn([[0,.6,.34],[0,.45,.43],[0,.28,.42],[0,.2,.48],[0,.26,.54]],.056,n.glaze)),[.45,.37,.29].forEach(e=>t.push(w(Vt(.058,.009,16),n.trim,[0,e,.425],1,me))),t.push(w(se([[.24,0],[.25,.015],[.2,.1],[.1,.15],[.09,.17],[.12,.2],[.09,.26],[.03,.29],[.035,.31],[0,.335]],28),n.trim,[0,.6,-.09]),w(Vt(.245,.014),n.gold,[0,.612,-.09],1,me),w(xn(.06),n.gold,[0,.81,.27],[.9,1.1,.5],[-.6,0,0])),{g:ci(t,.95),h:.98}},4(n){let t=[w(se([[0,0],[.27,0],[.285,.02],[.28,.07],[.245,.1],[.215,.3],[.205,.62],[.25,.69],[.265,.72],[.265,.8],[.19,.8],[.185,.75],[0,.75]],36),n.robe,[0,0,0],1,[0,0,0],yr),w(Vt(.275,.014),n.trim,[0,.075,0],1,me),w(Vt(.262,.014),n.gold,[0,.715,0],1,me)];Bc(t,8,.188,.264,.795,.1,n.trim,.58);let e=new sn;return e.moveTo(-.065,0),e.lineTo(-.065,.13),e.quadraticCurveTo(-.06,.19,0,.23),e.quadraticCurveTo(.06,.19,.065,.13),e.lineTo(.065,0),t.push(w(new In(e,{depth:.02,bevelEnabled:!1}),n.dark,[0,.12,.222],1,[-.03,0,0]),w(se([[.15,.75],[.155,.8],[.12,.9],[.06,.96],[.02,.98],[.025,1],[0,1.03]],24),n.trim)),{g:t,h:1.04}},5(n){return{g:[w(se([...Fc(1.05),[.215,.12],[.262,.24],[.268,.34],[.23,.47],[.145,.6],[.1,.7],[.092,.8],[.115,.87],[.155,.905],[.155,.925],[.12,.93]],36),n.robe,[0,0,0],1,[0,0,0],yr),w(se([[.158,.925],[.165,.94],[.14,1],[.08,1.045],[.03,1.06],[.028,1.08],[.06,1.11],[.05,1.15],[.012,1.19],[0,1.21]],28),n.trim),w(Vt(.163,.011),n.gold,[0,.935,0],1,me),w(Vt(.1,.017),n.gold,[0,.735,0],1,me),bn([[-.09,.84,0],[-.21,.85,0],[-.27,.72,0],[-.25,.56,0],[-.21,.47,0]],.026,n.trim),bn([[.22,.4,0],[.3,.5,0],[.31,.64,0],[.27,.75,0],[.3,.8,0]],.032,n.trim)],h:1.26}},6(n){let t=[w(se([...Fc(1.25),[.24,.11],[.31,.27],[.325,.4],[.29,.55],[.2,.68],[.15,.75],[.145,.8],[.19,.86],[.235,.95],[.245,1],[.21,1.01]],38),n.robe,[0,0,0],1,[0,0,0],yr),w(Vt(.153,.02),n.gold,[0,.775,0],1,me),w(Vt(.243,.013),n.gold,[0,1,0],1,me)];for(let i of[-1,1])t.push(bn([[i*.17,.84,0],[i*.31,.84,0],[i*.37,.7,0],[i*.35,.54,0],[i*.29,.5,0]],.03,n.trim));let e=[w(se([[.2,-.03],[.225,0],[.235,.06],[.2,.17],[.12,.26],[.05,.3],[.035,.32],[.06,.345],[.035,.37],[.02,.42],[0,.47]],32),n.trim)];for(let i=0;i<12;i++){let s=i*Et/6;e.push(w(wt(.034,9),i%2?n.robe:n.gold,[Math.sin(s)*.226,.035,Math.cos(s)*.226],[1,1.5,.6],[0,s,0]))}return{g:t,h:1.52,crown:wr(e,1.03)}}},vs=(n,t,e,i=.018)=>{let s=new sn,r=n/2-i,a=e/2-i;s.moveTo(-r,-a),s.lineTo(r,-a),s.lineTo(r,a),s.lineTo(-r,a);let o=new In(s,{depth:t-i*2,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3});return o.rotateX(-Et/2),o.translate(0,i,0),o},w_={1:n=>({g:[w(se([[0,0],[.19,0],[.2,.012],[.2,.3],[.188,.312],[0,.312]],40),n.robe),w(we(.12,.12,.03,32),n.trim,[0,.325,0]),w(wt(.172,32),n.robe,[0,.5,0])],h:.7}),2:n=>({g:[w(se([[0,0],[.24,0],[.252,.012],[.252,.11],[.24,.122],[0,.122]],40),n.robe),w(we(.2,.2,.025,32),n.trim,[0,.13,0]),w(Oc([[-.19,.15],[.17,.15],[.09,.5],[.3,.5],[.3,.66],[.06,.93],[-.19,.93]],.2,.018,!1),n.robe),w(we(.036,.036,.262,20),n.trim,[0,.73,.06],1,[0,0,Et/2])],h:1}),3:n=>({g:[w(se([[0,0],[.24,0],[.25,.014],[.052,.87],[.035,.89],[0,.895]],44),n.robe),w(we(.158,.176,.035,36),n.trim,[0,.36,0],1.02),w(wt(.072,24),n.trim,[0,.955,0])],h:1.04}),4:n=>{let t=[w(vs(.42,.64,.42),n.robe),w(ye(.36,.03,.36),n.trim,[0,.652,0])];for(let e of[-1,1])for(let i of[-1,1])t.push(w(vs(.155,.17,.155),n.robe,[e*.1325,.665,i*.1325]));return{g:t,h:.86}},5:n=>({g:[w(se([[0,0],[.26,0],[.27,.012],[.27,.05],[.2,.2],[.135,.42],[.1,.66],[.115,.84],[.205,1],[.2,1.015],[0,1]],44),n.robe),w(Vt(.188,.02,40),n.trim,[0,1.02,0],1,me),w(wt(.115,28),n.robe,[0,1.09,0])],h:1.23}),6:n=>({g:[w(vs(.5,.12,.5),n.robe),w(ye(.36,.025,.36),n.trim,[0,.13,0]),w(new He(.17,.285,.93,4),n.robe,[0,.605,0],1,[0,Et/4,0],{flat:1}),w(ye(.2,.025,.2),n.trim,[0,1.08,0]),w(vs(.33,.1,.33),n.robe,[0,1.09,0])],h:1.5,crown:wr([w(vs(.19,.19,.19,.014),n.trim,[0,-.1,0],1,[0,0,0]),w(ye(.02,.02,.02),n.trim)].map((t,e)=>(e||t.rotateZ(Et/4),t)),1.35)})};function ho(n,t,e){let i=[],s=t.head,r=e.w||1;i.push(w(se([[0,0],[.2*r,0],[.205*r,.03],[.16*r,.22],[.125*r,.36],[0,.37]],24),t.trim),w(Vt(.2*r,.014),t.gold,[0,.025,0],1,me),w(se([[.13,.33],[.15,.35],[.165,.5],[.15,.6],[.085,.66],[0,.665]],22),s),w(Vt(.142,.022,24),t.gold,[0,.35,0],1,me),w(xn(.035),t.iris2,[0,.35,.15],[1,1,.6]),w(wt(.062,14),t.gold,[0,.52,.145],[1,1,.35]),w(Vt(.075,.008,20),t.soft,[0,.52,.15]));for(let a=0;a<11;a++){let o=-1.25+a*.25;i.push(w(ye(.036,.12,.014),a%2?s:t.soft,[Math.sin(o)*.172*r,.245,Math.cos(o)*.172*r],1,[-.32,o,0]))}for(let a of[-1,1])i.push(w(wt(.082,14),s,[a*.165,.6,0],[1,.72,1.05]),w(Vt(.075,.011,18),t.gold,[a*.172,.58,0],[1,1.05,1],[Et/2,a*.3,0]),w(wt(.085,10),t.dark,[a*.08,.015,.1],[.75,.5,1.45]));i.push(w(we(.1,.15,.13,20),t.soft,[0,.69,-.005]),w(wt(.1,18),t.gold2||s,[0,.79,.012],[.88,1.08,.95]),w(Ye(.018,.07,5),t.gold2||s,[0,.785,.115],1,[-.2,0,0]),w(ye(.075,.01,.014),t.dark,[0,.742,.098]));for(let a of[-1,1])i.push(w(wt(.019,8),t.dark,[a*.037,.807,.096],[1.35,.6,.5],[0,0,-a*.15]),w(ye(.05,.01,.016),t.gold,[a*.038,.832,.1],1,[0,a*.3,-a*.2]));if(e.helm!==0){i.push(w(se([[.12,.83],[.127,.845],[.124,.9],[.095,.97],[.05,1.03],[.02,1.07],[.014,1.13],[0,1.16]],24),s),w(Vt(.124,.013,24),t.gold,[0,.85,0],1,me));for(let a=0;a<8;a++){let o=a*Et/4;i.push(w(ye(.007,.15,.01),t.gold,[Math.sin(o)*.095,.945,Math.cos(o)*.095],1,[0,o,0].map((l,c)=>l)))}e.plume&&i.push(w(Ye(.03,.14,8),t.trim,[0,1.2,-.01],[1,1,.7]),w(wt(.02,8),t.gold,[0,1.13,0]))}(e.arms||[]).forEach(a=>{Se(i,[a[0]*.165,.57,.01],a[1],.05,.043,t.soft,10),Se(i,a[1],a[2],.046,.036,s,10),i.push(w(wt(.042,10),t.dark,a[2]))}),(e.more||[]).forEach(a=>i.push(a)),n.push(...ci(i,e.k||1,e.at||[0,0,0]))}var Ic=(n,t,e,i)=>[w(wt(e,24),n.trim,t,[1,1,.3],[0,i,0]),w(Vt(e*.97,e*.09,28),n.head,t,1,[0,i,0]),w(Vt(e*.55,e*.05,22),n.gold,[t[0]+Math.sin(i)*e*.25,t[1],t[2]+Math.cos(i)*e*.25],1,[0,i,0]),w(xn(e*.26),n.gold,[t[0]+Math.sin(i)*e*.32,t[1],t[2]+Math.cos(i)*e*.32],[1,1,.6],[0,i,0])],ad=(n,t,e,i)=>{let s=[w(we(.013,.013,e,8),"#6B4326",[t[0],e/2+t[1],t[2]]),w(Ye(.032,.13,4),n.head,[t[0],e+t[1]+.05,t[2]],[1,1,.5]),w(wt(.022,8),n.gold,[t[0],e+t[1]-.015,t[2]])];if(i){let r=new sn([[0,0],[.2,-.035],[.12,-.07],[.2,-.115],[0,-.13]].map(a=>new ft(...a)));s.push(w(new In(r,{depth:.01,bevelEnabled:!1}),n.trim,[t[0],e+t[1]-.04,t[2]],1,[0,i,0]))}return s},T_=(n,t,e)=>{let i=ci([w(new We(.32,.017,6,18,.95),n.head,[-.32,0,0],[1,1,.4]),w(ye(.1,.018,.03),n.gold,[0,0,0]),w(we(.016,.016,.09,8),n.dark,[0,-.05,0]),w(wt(.022,8),n.gold,[0,-.1,0])]);return i.forEach(s=>{s.applyMatrix4(new xe().compose(new R(...t),new un().setFromEuler(new Kn(...e)),new R(1,1,1)))}),i},xr=(n,t,e=1)=>n.push(w(se([[0,0],[.3*e,0],[.315*e,.015],[.31*e,.05],[.285*e,.065],[0,.065]],36),t.dark),w(Vt(.31*e,.011,40),t.gold,[0,.045,0],1,me));function E_(n,t,e){let i=[],s=t.hide;i.push(w(wt(.165,18),s,[0,.43,-.03],[.88,.88,1.75]));for(let r of[-1,1]){Se(i,[r*.085,.36,.18],[r*.088,.2,.21],.055,.037,s,9),Se(i,[r*.088,.2,.21],[r*.088,.05,.19],.034,.034,s,9),Se(i,[r*.09,.37,-.22],[r*.095,.22,-.28],.064,.04,s,9),Se(i,[r*.095,.22,-.28],[r*.095,.05,-.24],.036,.034,s,9);for(let a of[.19,-.24])i.push(w(we(.04,.05,.05,10),t.dark,[r*.09,.025,a]),w(we(.043,.045,.07,10),t.head,[r*.09,.12,a]));i.push(w(Ye(.024,.1,7),s,[r*.036,.945,.275],[1,1,.7],[-.1,0,-r*.12]),w(wt(.013,8),t.iris2,[r*.056,.835,.35]))}Se(i,[0,.52,.19],[0,.8,.275],.112,.075,s,12),Se(i,[0,.85,.28],[0,.69,.42],.07,.047,s,11),i.push(w(se([[.2,.27],[.215,.285],[.195,.42],[.13,.55],[0,.6]],24),t.trim,[0,0,-.13],[.92,1,1.12]),w(Vt(.212,.013,28),t.gold,[0,.287,-.13],[.92,1.12,1],me),w(wt(.165,18),t.head,[0,.455,.155],[.98,1.1,1.08]),w(Vt(.16,.012,24),t.gold,[0,.45,.19],[1,1.1,1],[.2,0,0]),w(wt(.05,12),t.gold,[0,.45,.325],[1,1,.4]));for(let r=0;r<4;r++)i.push(w(we(.098-r*.008,.113-r*.008,.075,16),r%2?t.soft:t.head,[0,.6+r*.062,.213+r*.02],1,[.28,0,0]));i.push(w(ye(.075,.2,.02),t.head,[0,.81,.405],1,[-.7,0,0]),w(xn(.03),t.gold,[0,.86,.375],[1,1,.6],[-.7,0,0]),w(Ye(.022,.15,8),t.trim,[0,.99,.29]),w(Vt(.055,.009,16),t.gold,[0,.74,.38],1,[-.65,0,0]));for(let r=0;r<6;r++)i.push(w(wt(.032,8),t.dark,[0,.9-r*.066,.19-r*.02],[.55,1.3,.9],[-.3,0,0]));Se(i,[0,.48,-.34],[0,.2,-.41],.032,.052,t.dark,9),n.push(...ci(i,e.k,e.at))}var A_={1(n){let t=[];return xr(t,n,.88),ho(t,n,{plume:1,k:.74,at:[0,.06,0],arms:[[-1,[-.24,.42,.1],[-.16,.4,.22]],[1,[.25,.44,.06],[.23,.5,.17]]],more:[...Ic(n,[-.13,.38,.25],.155,-.2),...ad(n,[.235,.04,.18],1.02)]}),{g:t,h:.98}},2(n){let t=[];xr(t,n,1.12),E_(t,n,{k:.9,at:[0,.06,-.01]});for(let e of[-1,1])Se(t,[e*.08,.58,-.09],[e*.17,.43,.02],.052,.042,n.soft,9),Se(t,[e*.17,.43,.02],[e*.165,.28,-.01],.044,.036,n.head,9),t.push(w(wt(.034,9),n.dark,[e*.165,.26,.02],[.8,.7,1.6]));return ho(t,n,{plume:1,k:.58,at:[0,.42,-.1],w:.75,arms:[[-1,[-.25,.44,.1],[-.13,.4,.24]],[1,[.25,.5,.06],[.26,.56,.2]]],more:[...Ic(n,[-.22,.46,.17],.15,-.75),...ad(n,[.265,.1,.21],1.22,-Et/2-.5)]}),{g:t,h:1.2}},3(n){let t=[],e=[],i=n.hide;xr(t,n,1.16),e.push(w(wt(.245,20),i,[0,.42,-.08],[.95,.9,1.15]),w(wt(.17,18),i,[0,.56,.19],[.95,1.1,1]));for(let r of[-1,1]){for(let a of[-.22,.1])Se(e,[r*.125,.33,a],[r*.13,.06,a],.086,.08,i,11),e.push(w(we(.09,.094,.1,14),n.head,[r*.13,.12,a]),w(Vt(.092,.011,18),n.gold,[r*.13,.17,a],1,me));e.push(w(wt(.135,16),i,[r*.19,.58,.1],[.24,1.25,1],[0,r*.4,0]),w(Vt(.115,.009,20),n.gold,[r*.215,.58,.11],[1,1.25,1],[0,Et/2+r*.4,0]),w(wt(.016,8),n.iris2,[r*.118,.63,.31]),C_(n,r))}e.push(bn([[0,.58,.33],[0,.44,.41],[0,.26,.4],[0,.15,.45],[0,.19,.52]],.047,i));for(let r=0;r<6;r++)e.push(w(we(.054-r*.001,.057,.036,14),r%2?n.soft:n.head,[0,.5-r*.047,.385+Math.sin(r*.5)*.024],1,[-.25+r*.06,0,0]));e.push(w(wt(.13,16),n.head,[0,.69,.235],[1.15,.75,.85]),w(xn(.045),n.gold,[0,.7,.345],[1,1.2,.5],[-.4,0,0]),w(we(.235,.295,.27,28),n.trim,[0,.49,-.1],[1,1,1.05]),w(Vt(.297,.015,32),n.gold,[0,.36,-.1],[1,1.05,1],me));for(let r=0;r<14;r++){let a=r*Et/7;e.push(w(wt(.02,7),n.gold,[Math.sin(a)*.295,.33,Math.cos(a)*.31-.1]))}t.push(...ci(e,.92,[0,.055,-.02]));let s=.63;t.push(w(vs(.31,.15,.31,.012),"#6B4326",[0,s,-.11]),w(ye(.33,.025,.33),n.gold,[0,s+.15,-.11]));for(let r of[-1,1])for(let a of[-1,1])t.push(w(vs(.07,.07,.07,.008),n.head,[r*.125,s+.16,a*.125-.11]));for(let r=0;r<4;r++)t.push(...Ic(n,[Math.sin(r*Et/2)*.165,s+.08,Math.cos(r*Et/2)*.165-.11],.055,r*Et/2));return ho(t,n,{k:.46,at:[0,.66,-.11],w:.7,plume:1,arms:[[-1,[-.22,.5,.12],[-.1,.56,.24]],[1,[.25,.55,0],[.18,.6,.14]]],more:[bn([[-.1,.3,.26],[-.1,.42,.34],[-.1,.56,.31],[-.1,.7,.34],[-.1,.82,.26]],.015,n.gold)]}),{g:t,h:1.2}},4(n){let t=[];xr(t,n,1.06),t.push(w(se([[0,.06],[.27,.06],[.275,.09],[.235,.16],[.215,.3],[.21,.58],[.262,.65],[.268,.74],[.19,.74],[.19,.7],[0,.7]],36),n.brick),w(we(.219,.223,.07,32),n.trim,[0,.5,0]),w(Vt(.224,.009,34),n.gold,[0,.54,0],1,me),w(Vt(.226,.009,34),n.gold,[0,.462,0],1,me),w(Vt(.266,.01,34),n.gold,[0,.665,0],1,me)),Bc(t,8,.19,.267,.735,.085,n.brick,.58);for(let i=0;i<8;i++){let s=i*Et/4;t.push(w(xn(.03),n.gold,[Math.sin(s)*.222,.5,Math.cos(s)*.222],[.8,1,.5],[0,s,0]))}t.push(w(we(.15,.15,.08,28),n.brick,[0,.73,0]),w(Vt(.152,.01,28),n.gold,[0,.765,0],1,me));for(let i=0;i<16;i++){let s=i*Et/8,r=[[.148,.77],[.166,.83],[.15,.91],[.095,.985],[.03,1.03]].map(a=>[Math.sin(s)*a[0],a[1],Math.cos(s)*a[0]]);t.push(bn(r,.026,n.dome))}t.push(w(se([[.14,.77],[.155,.83],[.14,.91],[.085,.985],[0,1.03]],24),n.dome),w(we(.01,.012,.16,8),n.gold,[0,1.1,0]),w(wt(.028,10),n.gold,[0,1.06,0]),w(wt(.018,8),n.gold,[0,1.13,0]));let e=(i,s)=>{let r=new sn;return r.moveTo(-i,0),r.lineTo(-i,s*.55),r.quadraticCurveTo(-i*.9,s*.85,0,s),r.quadraticCurveTo(i*.9,s*.85,i,s*.55),r.lineTo(i,0),r};t.push(w(new In(e(.1,.3),{depth:.03,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}),n.trim,[0,.07,.222],1,[-.05,0,0]),w(new In(e(.066,.235),{depth:.012,bevelEnabled:!1}),n.dark,[0,.07,.259],1,[-.05,0,0]));for(let i of[-1,1])t.push(w(ye(.034,.1,.03),n.dark,[i*.13,.35,.175],1,[0,i*.65,0]));return{g:t,h:1.18}},5(n){let t=[];return xr(t,n),ho(t,n,{helm:0,k:.98,at:[0,.06,0],w:1.18,arms:[[-1,[-.25,.42,.1],[-.13,.4,.22]],[1,[.26,.43,.06],[.24,.36,.19]]],more:[w(Vt(.115,.046,24),n.cloth,[0,.885,-.01],1,[1.42,.1,0]),w(Vt(.098,.044,24),n.cloth,[0,.935,-.015],1,[1.55,-.12,0]),w(se([[.1,.92],[.09,1],[.05,1.06],[.015,1.09],[0,1.12]],20),n.head),w(xn(.036),n.gold,[0,.91,.15],[1,1.35,.6]),w(Ye(.026,.2,8),n.trim,[0,1.05,.125],[1,1,.35],[-.12,0,0]),w(Ye(.05,.17,10),n.dark,[0,.66,.1],[1,1,.5],[Et-.15,0,0]),w(we(.03,.03,.24,12),"#F1E3BC",[-.12,.43,.24],1,[0,0,1.1]),w(Vt(.032,.009,14),n.trim,[-.12,.43,.24],1,[Et/2,1.1,0]),...T_(n,[.24,.36,.2],[.25,-.5,-.5]),w(se([[.21,.02],[.255,.02],[.25,.06],[.19,.34],[.165,.56],[.15,.56],[.18,.3]].map(e=>e),22),n.cloth,[0,0,-.025],[1,1,1.02])].filter((e,i)=>i!==11)}),ld(t,n,.98,.06),{g:t,h:1.24}},6(n){let t=[];xr(t,n,1.1),ho(t,n,{helm:0,k:1.14,at:[0,.06,0],w:1.2,arms:[[-1,[-.26,.43,.06],[-.2,.32,.16]],[1,[.26,.45,.08],[.23,.47,.22]]],more:[w(Ye(.055,.2,12),n.dark,[0,.65,.1],[1,1,.5],[Et-.15,0,0]),w(Vt(.13,.045,24),"#F3EBDD",[0,.655,0],[1.15,1,.8],me),w(we(.017,.017,.5,9),n.dark,[.23,.5,.23]),w(wt(.06,14),n.gold,[.23,.78,.23]),...[0,1,2,3,4,5,6,7].map(i=>w(ye(.014,.1,.04),n.head,[.23+Math.sin(i*Et/4)*.058,.78,.23+Math.cos(i*Et/4)*.058],1,[0,i*Et/4,0])),w(se([[.115,.84],[.11,.9],[.08,.95],[0,.97]],20),n.dark)]}),ld(t,n,1.14,.06,1);let e=[w(se([[.13,-.04],[.143,-.03],[.14,.03],[.115,.1],[.065,.165],[.025,.2],[.018,.25],[0,.27]],28),n.head),w(Vt(.143,.02,28),n.gold,[0,-.02,0],1,me)];for(let i=0;i<8;i++){let s=i*Et/4;e.push(w(Ye(.04,.13,4),n.gold,[Math.sin(s)*.148,.055,Math.cos(s)*.148],[1,1,.4],[0,s,0]),w(wt(.016,8),i%2?n.iris2:n.trim,[Math.sin(s)*.16,.02,Math.cos(s)*.16]))}return e.push(w(xn(.045),n.gold,[0,.3,0],[.8,1.5,.8]),w(xn(.035),n.iris2,[0,.06,.17],[1,1.4,.5])),{g:t,h:1.54,crown:wr(e,1.075)}}};function C_(n,t){return bn([[t*.075,.47,.31],[t*.1,.39,.42],[t*.08,.43,.52]],.023,n.gold)}function ld(n,t,e,i,s){let r=new oi([[.335,.02],[.31,.1],[.25,.32],[.2,.52],[.165,.62],[.15,.62],[.185,.5],[.235,.3],[.3,.06]].map(o=>new ft(...o)),24,1.25,Et*2-2.5),a=[w(r,t.trim,[0,0,-.03])];for(let o=0;o<17;o++){let l=1.25+o*(Et*2-2.5)/16;a.push(w(wt(s?.034:.017,8),s?"#F3EBDD":t.gold,[Math.sin(l)*.325,.03,Math.cos(l)*.325-.03]))}n.push(...ci(a,e,[0,i,0]))}var Ie={flat:1},Yi=(n,t=6)=>new oi(n.map(e=>new ft(...e)),t);function vr(n,t,e=1){n.push(w(Yi([[0,0],[.28*e,0],[.3*e,.03],[.27*e,.075],[0,.075]]),t.robe,[0,0,0],1,[0,0,0],Ie),w(new We(.262*e,.016,4,6),t.trim,[0,.085,0],1,[Et/2,0,Et/6*0+Et/2],Ie))}var R_={1(n){let t=[];return vr(t,n,.86),t.push(w(Yi([[0,.13],[.13,.17],[.17,.3],[.07,.47],[0,.48]]),n.robe,[0,0,0],1,[0,0,0],Ie),w(new We(.1,.013,4,6),n.trim,[0,.5,0],1,[Et/2,0,Et/2],Ie),w(new Ti(.125,0),n.robe,[0,.66,0],1,[0,0,0],Ie),w(xn(.05),n.gold,[0,.66,0])),{g:t,h:.82}},2(n){let t=[];vr(t,n),t.push(w(Oc([[-.2,.14],[.16,.14],[.13,.36],[.03,.52],[.2,.5],[.33,.55],[.35,.66],[.2,.86],[.14,1.04],[.07,.9],[-.1,.84],[-.22,.6],[-.24,.36]],.12,.05,!1),n.robe,[0,0,0],1,[0,0,0],Ie));for(let e of[-1,1])t.push(w(xn(.036),n.gold,[e*.118,.73,.15],[.5,.7,1.4]));for(let e=0;e<5;e++)t.push(w(ye(.03,.13,.03),n.trim,[0,.86-e*.14,-.15-Math.sin(e*.6+.3)*.115],1,[.5+e*.16,0,0]));return{g:t,h:1.08}},3(n){let t=[];vr(t,n,1.05),t.push(w(new Ti(.25,1),n.robe,[0,.43,-.08],[.92,.85,1.1],[0,0,0],Ie),w(new Ti(.17,0),n.robe,[0,.64,.17],1,[.3,0,0],Ie));for(let e of[-1,1]){for(let i of[-.2,.1])t.push(w(we(.075,.095,.24,5),n.robe,[e*.14,.2,i],1,[0,0,0],Ie));t.push(w(Ye(.16,.05,5),n.robe,[e*.23,.63,.1],[1,1,1.15],[0,0,-e*1.35],Ie),w(new We(.13,.011,4,5),n.trim,[e*.25,.63,.1],[1,1.15,1],[0,Et/2,0],Ie),w(xn(.03),n.gold,[e*.085,.69,.32],[1,.7,.7]),w(Ye(.026,.2,4),n.trim,[e*.08,.49,.38],1,[2.1,0,0],Ie))}return[[.54,.33,.062],[.42,.38,.055],[.3,.39,.048],[.2,.43,.04]].forEach(e=>t.push(w(we(e[2],e[2]*1.12,.1,5),n.robe,[0,e[0],e[1]],1,[-.2,0,0],Ie))),t.push(w(Yi([[.17,0],[.18,.03],[.08,.16],[0,.2]]),n.trim,[0,.63,-.1],1,[0,0,0],Ie)),{g:t,h:.94}},4(n){let t=[];vr(t,n,1.04),t.push(w(Yi([[0,.13],[.23,.13],[.2,.3],[.19,.56],[.245,.66],[.245,.74],[0,.74]]),n.robe,[0,0,0],1,[0,0,0],Ie));for(let e of[.24,.43])t.push(w(new We(.212-(e-.24)*.06,.013,4,6),n.trim,[0,e,0],1,[Et/2,0,Et/2],Ie));for(let e=0;e<6;e++){let i=e*Et/3;t.push(w(ye(.11,.13,.055),n.robe,[Math.sin(i+Et/6)*.185,.81,Math.cos(i+Et/6)*.185],1,[0,i+Et/6,0],Ie),w(ye(.09,.014,.06),n.trim,[Math.sin(i+Et/6)*.185,.882,Math.cos(i+Et/6)*.185],1,[0,i+Et/6,0]))}return t.push(w(xn(.09),n.gold,[0,.88,0],[1,1.4,1])),{g:t,h:1.02}},5(n){let t=[];vr(t,n,1.08),t.push(w(Yi([[0,.13],[.18,.15],[.21,.24],[.09,.62],[.08,.72],[0,.73]],8),n.robe,[0,0,0],1,[0,0,0],Ie),w(Yi([[0,.78],[.08,.8],[.16,.98],[0,.93]],8),n.robe,[0,0,0],1,[0,0,0],Ie));for(let[e,i]of[[.38,.172],[.55,.125],[.755,.105]])t.push(w(new We(i,.012,4,8),n.trim,[0,e,0],1,me,Ie));for(let e=0;e<8;e++){let i=e*Et/4;t.push(w(xn(.042),n.trim,[Math.sin(i)*.17,1.04,Math.cos(i)*.17],[.6,1.7,.6],[0,i,0]))}return t.push(w(new Ti(.08,0),n.gold,[0,1.09,0])),{g:t,h:1.22}},6(n){let t=[];vr(t,n,1.14),t.push(w(Yi([[0,.13],[.2,.15],[.24,.26],[.12,.7],[.11,.84],[0,.85]]),n.robe,[0,0,0],1,[0,0,0],Ie),w(Yi([[0,.9],[.1,.92],[.17,1.06],[.15,1.12],[0,1.13]]),n.robe,[0,0,0],1,[0,0,0],Ie));for(let[i,s]of[[.4,.21],[.6,.155],[.875,.13]])t.push(w(new We(s,.014,4,6),n.trim,[0,i,0],1,[Et/2,0,Et/2],Ie));let e=[w(new We(.16,.017,4,6),n.trim,[0,0,0],1,[Et/2,0,Et/2],Ie),w(xn(.1),n.gold,[0,.16,0],[.75,1.5,.75])];for(let i=0;i<6;i++){let s=i*Et/3;e.push(w(Ye(.035,.19,4),n.trim,[Math.sin(s)*.16,.1,Math.cos(s)*.16],[1,1,.6],[0,s,0],Ie))}return{g:t,h:1.48,crown:wr(e,1.17)}}},P_=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;function ka(n,t,e){return n.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vOb;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vOb = position;
#ifdef USE_INSTANCING
vOb = (instanceMatrix * vec4(position, 1.)).xyz * 1.7;
#endif`),i.fragmentShader=`varying vec3 vOb;
`+P_+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+t).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(e||""))},n.customProgramCacheKey=()=>t+(e||""),n}var cd="vec3 q = vOb; float w = n3(vec3(q.x * 3.2, q.y * .8, q.z * 3.2)); float g = fract(w * 5.5 + q.x * 1.8 + q.z * .9); g = smoothstep(0., .75, g) * (1. - smoothstep(.86, 1., g)); float fb = n3(vec3(q.x * 90., q.y * 5., q.z * 90.)); diffuseColor.rgb *= mix(.66, 1.12, g) * mix(.88, 1.06, fb); diffuseColor.r *= 1. + .05 * g;",Va=n=>ka(new dn({vertexColors:n!=="tile",roughness:.42,envMapIntensity:.75}),n==="tile"?cd.replace("vec3(q.x * 90., q.y * 5., q.z * 90.)","vec3(q.x * 60., q.y, q.z * 5.)").replace("vec3(q.x * 3.2, q.y * .8, q.z * 3.2)","vec3(q.x * 2.6, floor(q.x / 1.7) * 3.7 + floor(q.z / 1.7) * 5.3, q.z * .5)"):cd),Ga=()=>ka(new dn({roughness:.5,envMapIntensity:.5}),"float v = n3(vOb * 1.3) + .5 * n3(vOb * 3.1); float k = abs(fract(v * 1.6) - .5); diffuseColor.rgb *= mix(.91, 1.03, smoothstep(.0, .16, k)) * (.94 + .1 * n3(vOb * 26.));");function F_(n){let t=document.createElement("canvas"),e=1024,i=1024;t.width=e,t.height=i;let s=t.getContext("2d"),r=p=>i-p/dd*Nc*i,a="#FFFFFF",o=n?"#FFFFFF":"#1B3FA0",l=n?"#8FE3E8":"#1E9DB0",c=n?"#F0B65A":"#8A5A2B",h=n?"#1D3C96":"#FFFFFF";s.fillStyle=h,s.fillRect(0,0,e,i),s.fillStyle=a,s.fillRect(0,0,e,i*(1-Nc));let u=(p,y,_)=>{s.fillStyle=_,s.fillRect(0,r(p+y),e,r(p)-r(p+y))},d=(p,y)=>{for(let _=-1;_<=p;_++)s.save(),s.translate((_+.5)*e/p,0),y(_),s.restore()},f=(p,y,_,b,I,P)=>{s.save(),s.translate(p,y),s.rotate(_),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(I,-b*.5,0,-b),s.quadraticCurveTo(-I,-b*.5,0,0),s.fillStyle=P,s.fill(),s.restore()},g=(p,y)=>{for(let _=0;_<8;_++)f(0,p,_*Et/4,y,y*.42,_%2?l:o);s.fillStyle=c,s.beginPath(),s.arc(0,p,y*.22,0,7),s.fill()},x=p=>{u(p-.012,.012,o),u(p-.03,.008,l)};x(.1),d(16,()=>{f(0,r(.1),0,58,24,o),f(0,r(.1),0,34,12,l)}),x(.19),d(6,p=>{g(r(.3),62),s.strokeStyle=o,s.lineWidth=7,s.beginPath(),s.moveTo(-e/12,r(.23)),s.bezierCurveTo(-e/24,r(.4),e/24,r(.4),e/12,r(.23)),s.stroke(),f(e/12,r(.23),.5,48,18,l),f(e/12,r(.23),-.5,48,18,l),f(e/12,r(.37),0,50,22,o),s.fillStyle=c,s.beginPath(),s.arc(e/12,r(.35),8,0,7),s.fill()}),x(.445),d(28,p=>{s.fillStyle=p%2?o:c,s.beginPath(),s.arc(0,r(.47),9,0,7),s.fill()}),x(.52),d(12,p=>{f(0,r(.53),0,82,30,o),f(0,r(.545),0,50,15,h),f(0,r(.55),0,34,9,l),f(e/24,r(.63),Et,60,20,l)}),x(.675);for(let p=0;p<4;p++)d(14,y=>{s.strokeStyle=p%2?l:o,s.lineWidth=6,s.beginPath(),s.arc(p%2*e/28,r(.69+p*.035),33,0,Et,!0),s.stroke()});x(.86),d(10,()=>{f(0,r(.87),0,66,34,o),f(0,r(.875),0,36,13,c),f(e/20,r(.9),0,44,16,l)}),u(.985,.014,o);let m=new Si(t);return m.colorSpace=ke,m.wrapS=Hi,m.anisotropy=4,m}var Oa=n=>new dn(Object.assign({vertexColors:!0},n)),xs=n=>{let t={};return e=>t[e]||(t[e]=n(e))},I_=(n,t)=>{let e=new Ae({color:n,side:qe});return e.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normalize(normal) * ${t};`)},e.customProgramCacheKey=()=>"h"+t,e},Gn={dark:"#12143A",iris:"#FFFFFF"},Sn={yogoch:{build:x_,tilt:.1,turn:.85,mat:xs(()=>Va()),c:{1:{...Gn,robe:"#E9BE82",head:"#F6DDB0",trim:"#6B3A1E",gold:"#F2C879",dark:"#2A1A12",iris2:"#FFE2AC",soft:"#D3A266"},"-1":{...Gn,robe:"#6E3A22",head:"#96573A",trim:"#D9A766",gold:"#C98A4B",dark:"#1A0E09",iris2:"#F0B074",soft:"#502817"}}},afrosiyob:{build:M_,tilt:.12,turn:.45,mat:xs(()=>ka(Oa({roughness:.5,envMapIntensity:.7}),"float pt = n3(vOb * 5.) * .6 + n3(vOb * 13.) * .4; float cr = smoothstep(.0, .035, abs(n3(vec3(vOb.x * 9., vOb.y * 1.6, vOb.z * 9.)) - .5)); diffuseColor.rgb *= mix(vec3(.74, .62, .46), vec3(1.05), smoothstep(.22, .62, pt)) * mix(.8, 1., cr); diffuseColor.rgb *= mix(.72, 1., smoothstep(-.02, .22, vOb.y));")),c:{1:{...Gn,robe:"#F4E6C6",head:"#FFF6DF",trim:"#C89B52",gold:"#EBCB82",dark:"#4A3520",iris2:"#FFE9B4",soft:"#CFB27C"},"-1":{...Gn,robe:"#7E3425",head:"#A9523B",trim:"#E0A35A",gold:"#E3B067",dark:"#260D09",iris2:"#FFB98A",soft:"#5A2016"}}},rishton:{build:S_,tilt:.1,turn:.5,mat:xs(n=>Oa({roughness:.13,envMapIntensity:1.05,map:F_(+n<0)})),c:{1:{...Gn,robe:"#FFFFFF",glaze:"#FFFFFF",head:"#FFFFFF",trim:"#1E93A8",gold:"#2348B0",dark:"#122a66",iris2:"#9BE8EF",soft:"#CFE6F2"},"-1":{...Gn,robe:"#FFFFFF",glaze:"#2A4DB0",head:"#3A5CC0",trim:"#122665",gold:"#F0B65A",dark:"#0A1540",iris2:"#8FE3E8",soft:"#1D3C96"}}},minimal:{build:w_,tilt:.06,turn:1.05,mat:xs(()=>Oa({roughness:.55,envMapIntensity:.75})),c:{1:{...Gn,robe:"#EFEAE0",head:"#FFFFFF",trim:"#E8512F",gold:"#FFB199",dark:"#33363F",iris2:"#FFB199",soft:"#E3DED3"},"-1":{...Gn,robe:"#2B2F3A",head:"#4A5060",trim:"#F5B63D",gold:"#FFD98A",dark:"#14161C",iris2:"#FFE0A0",soft:"#1D2028"}}},temur:{build:A_,tilt:.16,turn:.5,mat:xs(()=>ka(Oa({metalness:.55,roughness:.4,envMapIntensity:1.25}),"float lum = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), sat = (lum - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))) / max(lum, .001);","float gold = step(.55, sat) * step(.45, diffuseColor.r) * step(diffuseColor.b * 1.8, diffuseColor.g); float steel = (1. - step(.3, sat)) * step(.12, lum); roughnessFactor = mix(.72, .3, max(gold, steel)) + .06 * n3(vOb * 30.); metalK = max(gold, steel);")),c:{1:{...Gn,robe:"#D7DEE8",head:"#D7DEE8",trim:"#1597A5",gold:"#F0B93C",dark:"#2A2430",iris2:"#8FF0F2",soft:"#A7B0BF",hide:"#E6CDA6",brick:"#E6CFA0",dome:"#19A8BE",cloth:"#F3D79C"},"-1":{...Gn,robe:"#4C5262",head:"#5E6577",trim:"#B3202F",gold:"#E2A132",dark:"#17131A",iris2:"#FF9A6A",soft:"#3A3F4D",hide:"#3B2A26",brick:"#6E4438",dome:"#8E1C2B",cloth:"#7D1521"}}},neon:{build:R_,tilt:.08,turn:.85,float:1,mat:xs(n=>{let t=new hr({vertexColors:!0,shininess:90,specular:8952251,flatShading:!1}),e=new qt(+n>0?"#2FE6FF":"#FF2F93");return t.onBeforeCompile=i=>{i.uniforms.nc={value:e},i.fragmentShader=`uniform vec3 nc;
`+i.fragmentShader.replace("#include <opaque_fragment>",`float rim = pow(1. - max(0., dot(normalize(vViewPosition), normal)), 2.); float gl = step(.9, max(vColor.r, max(vColor.g, vColor.b))) * step(.3, max(vColor.r, max(vColor.g, vColor.b)) - min(vColor.r, min(vColor.g, vColor.b))); outgoingLight = mix(outgoingLight * .8 + nc * rim * .95 + nc * .05, vColor.rgb * 1.25, gl);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"neon"+n,t}),line:xs(n=>I_(+n>0?"#5CF0FF":"#FF4BA5",".0095")),halo:{1:"#22DDF5","-1":"#FF2F93"},c:{1:{...Gn,robe:"#2F7C98",head:"#C8F8FF",trim:"#3DF0FF",gold:"#F4FF7A",dark:"#06202B",iris2:"#A8FBFF",soft:"#4E8CA6"},"-1":{...Gn,robe:"#2B1140",head:"#8A2A78",trim:"#FF3F9E",gold:"#FFC23D",dark:"#12041C",iris2:"#FF9AD0",soft:"#45175E"}}}};{let n=Sn.temur.mat,t=n(1),e=t.onBeforeCompile;t.onBeforeCompile=(i,s)=>{e(i,s),i.fragmentShader=i.fragmentShader.replace("void main() {",`float metalK = 0.;
void main() {`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = metalK * .88;`)},Sn.temur.mat=()=>t}var Lc={};function fd(n,t,e){let i=e+n*t;if(Lc[i])return Lc[i];let s=Sn[e],r=s.build[n](s.c[t]);return Lc[i]={h:r.h,main:Ai(r.g),crown:r.crown,eye:[.08,r.h*.75,.15,.05],mouth:[0,r.h*.6,.15]}}var Dc={};function zc(n){if(Dc[n])return Dc[n];let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i={fear:"#FF5A3C",panic:"#FF2E2E",eager:"#FFC23D",sad:"#58A8FF",sleep:"#9AA6E8"}[n];e.beginPath(),e.arc(64,60,50,0,7),e.fillStyle="#141331",e.fill(),e.beginPath(),e.arc(64,60,43,0,7),e.fillStyle=i,e.fill(),e.fillStyle=e.strokeStyle="#FFFFFF",e.lineWidth=11,e.lineCap=e.lineJoin="round";let s=a=>{e.beginPath(),e.moveTo(a,34),e.lineTo(a,62),e.stroke(),e.beginPath(),e.arc(a,82,6.5,0,7),e.fill()};if(n==="fear"&&s(64),n==="panic"&&(s(50),s(78)),n==="eager"){e.beginPath();for(let a=0;a<16;a++){let o=a*Et/8,l=a%2?15:30;e[a?"lineTo":"moveTo"](64+Math.sin(o)*l,60-Math.cos(o)*l)}e.fill()}n==="sad"&&(e.beginPath(),e.moveTo(64,30),e.quadraticCurveTo(88,62,64,86),e.quadraticCurveTo(40,62,64,30),e.fill()),n==="sleep"&&(e.beginPath(),e.moveTo(48,42),e.lineTo(80,42),e.lineTo(48,80),e.lineTo(80,80),e.stroke());let r=new Si(t);return r.colorSpace=ke,Dc[n]=new Jr({map:r,transparent:!0,depthWrite:!1})}var Mr=(n,t,e=t)=>(n.wrapS=n.wrapT=Hi,n.repeat.set(t,e),n),br=n=>()=>(n=n*16807%2147483647)/2147483647,li=(n,t,e)=>fn(n,t,(i,s,r)=>e(i,s,r,(a,o)=>{i.fillStyle=o,i.fillRect(a,a,s-2*a,r-2*a)},(a,o,l)=>{for(let h=0;h<a;h++){let u=o+(h+.5)*(s-2*o)/a;l(u,o,h),l(u,r-o,h)}let c=Math.round(a*r/s);for(let h=0;h<c;h++){let u=o+(h+.5)*(r-2*o)/c;l(o,u,h),l(s-o,u,h)}})),za=(n,t,e,i,s,r,a)=>{for(let o=0;o<s;o++)n.fillStyle=a[o%a.length],n.globalAlpha=r*i(),n.beginPath(),n.ellipse(i()*t,i()*e,1+i()*5,1+i()*3,i()*3,0,7),n.fill();n.globalAlpha=1},Sr=(n,t,e,i,s,r)=>{for(let a=0;a<8;a++)n.save(),n.translate(t,e),n.rotate(a*Et/4),n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(i*.42,-i*.5,0,-i),n.quadraticCurveTo(-i*.42,-i*.5,0,0),n.fillStyle=a%2?r:s,n.fill(),n.restore()},pd={yogoch:{bg:["#4A3426","#1D1420"],floorMul:.95,base:"#3A2114",inlay:"#C99A5A",side:"none",lamp:1,tile:"wood",floor:()=>Mr(fn(512,512,n=>{let t=br(11);for(let e=0;e<8;e++)for(let i=-1;i<2;i++){let s=i*256+e%2*128;n.fillStyle=["#7A4C2C","#6B4024","#85553400".slice(0,7),"#73472A"][Math.floor(t()*4)],n.fillRect(s,e*64,256,64),n.strokeStyle="rgba(40,20,8,.28)";for(let r=0;r<7;r++){n.lineWidth=1+t()*2;let a=e*64+t()*60;n.beginPath(),n.moveTo(s,a),n.bezierCurveTo(s+80,a+t()*10-5,s+170,a+t()*10-5,s+256,a),n.stroke()}n.strokeStyle="#2A160B",n.lineWidth=3,n.strokeRect(s,e*64,256,64)}}),11),mat:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#1F3B33"),i(14,"#2B5145"),i(26,"#C9A15C"),i(31,"#234339"),s(26,62,(r,a)=>{Sr(n,r,a,17,"#C9A15C","#8FB39B")}),i(96,"#C9A15C"),i(101,"#234339")}),rim:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#5A3320");let r=br(5);n.strokeStyle="rgba(30,12,4,.35)";for(let a=0;a<90;a++){let o=r()*e;n.lineWidth=1+r()*2,n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(t*.3,o+r()*14-7,t*.7,o+r()*14-7,t,o),n.stroke()}n.strokeStyle="#D9AE6C",n.lineWidth=4,n.strokeRect(14,14,t-28,e-28)})},afrosiyob:{bg:["#A98A5E","#3A2A3C"],floorMul:.82,base:"#8A6A42",inlay:"#E8C98C",side:"column",lamp:1,tile:"stone",floor:()=>Mr(fn(512,512,n=>{let t=br(23);n.fillStyle="#C9A877",n.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let i=-1;i<3;i++){let s=i*256+e%2*128;n.fillStyle=["#CDAE7F","#C2A06F","#D3B688","#BC9A69"][Math.floor(t()*4)],n.fillRect(s+4,e*128+4,248,120)}za(n,512,512,t,900,.16,["#7A5A34","#F0DDB4"])}),13),mat:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#E6CF9E"),i(12,"#23406E"),i(28,"#E0B45C"),i(34,"#2B4E84"),s(13,72,(a,o)=>{n.fillStyle="#A8432F",n.beginPath(),n.arc(a,o,31,0,7),n.fill(),n.fillStyle="#F3E6C6";for(let l=0;l<14;l++)n.beginPath(),n.arc(a+Math.sin(l*Et/7)*25,o+Math.cos(l*Et/7)*25,4.2,0,7),n.fill();n.fillStyle="#E0B45C",n.beginPath(),n.arc(a,o,14,0,7),n.fill(),Sr(n,a,o,13,"#23406E","#A8432F")}),i(110,"#E0B45C"),i(116,"#23406E");let r=br(3);za(n,t,e,r,1200,.2,["#16294A","#E6CF9E"])}),rim:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#B08E5C"),s(40,26,(r,a)=>{n.fillStyle="#E8D3A2",n.beginPath(),n.arc(r,a,7,0,7),n.fill(),n.strokeStyle="#7A5A34",n.lineWidth=2,n.stroke()}),n.strokeStyle="#7A5A34",n.lineWidth=4,n.strokeRect(44,44,t-88,e-88),za(n,t,e,br(8),1e3,.22,["#6B4C2A","#E8D3A2"])})},rishton:{bg:["#6FA6BC","#1B2A5C"],floorMul:.78,base:"#1B3F9A",inlay:"#F4FAFF",side:"pots",lamp:1,tile:"glaze",floor:()=>Mr(fn(512,512,n=>{n.fillStyle="#EAF3F5",n.fillRect(0,0,512,512);for(let[t,e]of[[0,0],[512,0],[0,512],[512,512],[256,256]])tn(n,t,e,150,8,.72),n.fillStyle="#2A6FB0",n.fill(),tn(n,t,e,118,8,.72),n.fillStyle="#EAF3F5",n.fill(),Sr(n,t,e,100,"#1B3FA0","#2AA5B8");for(let[t,e]of[[256,0],[0,256],[512,256],[256,512]])Sr(n,t,e,62,"#2AA5B8","#1B3FA0"),n.fillStyle="#C98A3B",n.beginPath(),n.arc(t,e,13,0,7),n.fill();n.strokeStyle="#A9C6D2",n.lineWidth=3,n.strokeRect(0,0,256,256),n.strokeRect(256,256,256,256),n.strokeRect(0,0,512,512)}),15),mat:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#1B3FA0"),i(16,"#FFFFFF"),i(24,"#F7F3E8"),s(12,72,(r,a,o)=>{Sr(n,r,a,34,o%2?"#C0392F":"#1B3FA0",o%2?"#8E2038":"#2AA5B8"),n.fillStyle="#F0B65A",n.beginPath(),n.arc(r,a,9,0,7),n.fill()}),i(112,"#1B3FA0"),i(120,"#F7F3E8")}),rim:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#1B3F9A"),s(24,30,(r,a)=>{Sr(n,r,a,20,"#FFFFFF","#8FE3E8")}),n.strokeStyle="#FFFFFF",n.lineWidth=4,n.strokeRect(54,54,t-108,e-108)})},minimal:{bg:["#C9CBD0","#3A3E4C"],floorMul:1,base:"#23262E",inlay:"#23262E",side:"none",lamp:0,tile:"matte",soft:1,floor:()=>Mr(fn(64,64,n=>{n.fillStyle="#D9D9DC",n.fillRect(0,0,64,64)}),1),mat:null,rim:()=>li(1024,1144,(n,t,e,i)=>{i(0,"#23262E"),i(t*.39,"#23262E"),n.fillStyle="#E8512F",n.fillRect(t/2-60,e-34,120,7),n.fillRect(t/2-60,27,120,7)})},temur:{bg:["#4B3440","#150F22"],floorMul:.62,base:"#2A1820",inlay:"#E2A83A",side:"banner",lamp:1,tile:"stone",floor:()=>Mr(fn(512,512,n=>{n.fillStyle="#3F434F",n.fillRect(0,0,512,512);let t=br(31);for(let e=0;e<4;e++)for(let i=0;i<4;i++)n.fillStyle=["#565B69","#4C505D","#5E6372"][Math.floor(t()*3)],n.fillRect(i*128+3,e*128+3,122,122);for(let[e,i]of[[128,128],[384,384],[128,384],[384,128]])tn(n,e,i,58),n.fillStyle="#17707C",n.fill(),n.strokeStyle="#C9983E",n.lineWidth=5,n.stroke(),tn(n,e,i,24),n.fillStyle="#C9983E",n.fill();za(n,512,512,t,700,.16,["#1E2028","#8A90A0"])}),13),mat:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#E2A83A"),i(9,"#17131A"),i(26,"#8E1626"),i(34,"#A81D2E"),s(12,74,(r,a)=>{tn(n,r,a,34),n.fillStyle="#E2A83A",n.fill(),tn(n,r,a,26),n.fillStyle="#17131A",n.fill(),tn(n,r,a,14),n.fillStyle="#19A8BE",n.fill()}),s(24,116,(r,a)=>{n.save(),n.translate(r,a),n.rotate(Et/4),n.fillStyle="#E2A83A",n.fillRect(-5,-5,10,10),n.restore()}),i(130,"#E2A83A"),i(135,"#17131A")}),rim:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#1C1620"),n.strokeStyle="#E2A83A",n.lineWidth=6,n.strokeRect(10,10,t-20,e-20),n.lineWidth=2,n.strokeRect(50,50,t-100,e-100),s(26,30,(r,a,o)=>{o%2?(tn(n,r,a,13),n.strokeStyle="#E2A83A",n.lineWidth=2.5,n.stroke()):(n.fillStyle="#19A8BE",n.beginPath(),n.arc(r,a,5,0,7),n.fill())})})},neon:{bg:["#120A2C","#0A0620"],floorMul:1.5,base:"#0B0820",inlay:"#5B4BFF",side:"pylon",lamp:0,tile:"neon",phase:1,glow:1,floor:()=>Mr(fn(256,256,n=>{n.fillStyle="#0D0824",n.fillRect(0,0,256,256);for(let[t,e]of[[14,.12],[7,.3],[2.5,1]])n.strokeStyle="#8A3BFF",n.globalAlpha=e,n.lineWidth=t,n.strokeRect(0,0,256,256);n.globalAlpha=1}),26),mat:null,rim:()=>li(1024,1144,(n,t,e,i,s)=>{i(0,"#120C2E");for(let[r,a]of[[18,.15],[9,.35],[3.5,1]])n.strokeStyle="#2FE6FF",n.globalAlpha=a,n.lineWidth=r,n.strokeRect(24,24,t-48,e-48);n.globalAlpha=1})}};var L_={1:{robe:"#FBF0DA",head:"#FFF9EE",trim:"#12908F",gold:"#E2A02C",dark:"#24304F",iris:"#12A39C",iris2:"#7DE8D8",soft:"#E6D3B0"},"-1":{robe:"#2A2F78",head:"#A5AEF7",trim:"#EE5A3A",gold:"#FFC04D",dark:"#12143A",iris:"#E4442C",iris2:"#FFC36B",soft:"#3D45A0"}},fo={firuza:{},anor:{1:{trim:"#B3203F",gold:"#E9A93A",iris:"#C2274A",iris2:"#FF9AA8",robe:"#FFF0E2"},"-1":{robe:"#4A1030",head:"#F0A9B4",trim:"#E8B23C",gold:"#FFD87A",iris:"#D9304F",iris2:"#FFB38A",soft:"#7A2347"},acc:"scarf"},muz:{1:{robe:"#E8F6FF",head:"#F6FCFF",trim:"#3E7BE0",gold:"#A9C8E8",iris:"#2F6FE0",iris2:"#9BE4FF",soft:"#BFDDF2"},"-1":{robe:"#1F4C7A",head:"#BFE6FF",trim:"#7FE0F2",gold:"#DDF6FF",iris:"#1E9BD0",iris2:"#C8FAFF",soft:"#3A78A8"},acc:"crystal"},nilufar:{1:{robe:"#FFEAF3",head:"#FFF7F4",trim:"#D8508E",gold:"#F0B65A",iris:"#C23C93",iris2:"#FFB0DC",soft:"#F3BFD4"},"-1":{robe:"#4B2472",head:"#DDB8F7",trim:"#FF7FB4",gold:"#FFD08A",iris:"#C840B0",iris2:"#FFB6E6",soft:"#74419E"},acc:"wings"},tun:{1:{robe:"#D9DBEA",head:"#F4F4FF",trim:"#4B3FA8",gold:"#C9B8FF",iris:"#5B46D8",iris2:"#C3B4FF",soft:"#AEB0D0"},"-1":{robe:"#15132B",head:"#8D83C9",trim:"#8B5CF6",gold:"#D8C6FF",iris:"#A23BF0",iris2:"#F0B8FF",soft:"#2F2A58"},acc:"wings2"},quyosh:{1:{robe:"#FFF3C9",head:"#FFFBEA",trim:"#D98A14",gold:"#FFC928",iris:"#C9720C",iris2:"#FFE27A",soft:"#F0D48A"},"-1":{robe:"#5A2A0E",head:"#F5C48A",trim:"#FFB31F",gold:"#FFE27A",iris:"#E07A10",iris2:"#FFF0A0",soft:"#8A4A1C"},acc:"halo"}},gd=(n,t)=>Sn[t]?Sn[t].c[n]:Object.assign({},L_[n],(fo[t]||{})[n]),Wa=new Ma(new Uint8Array([120,176,255,255]),4,1,Sc);Wa.minFilter=Wa.magFilter=$e;Wa.needsUpdate=!0;var _d=new ms({vertexColors:!0,gradientMap:Wa});_d.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float rim = 1. - max(0., dot(normalize(vViewPosition), normal)); outgoingLight += diffuseColor.rgb * smoothstep(.62, .7, rim) * .32;
#include <opaque_fragment>`)};var Hc=new Ae({color:"#141331",side:qe});Hc.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normalize(normal) * .0135;")};Hc.defines={USE_LINE_NORMAL:""};var kc=new Ae({vertexColors:!0}),D_=new Ae({color:"#ffffff"}),U_=new xe,N_=new Kn,B_=new un;function lt(n,t,e=[0,0,0],i=[1,1,1],s=[0,0,0]){let r=n.index?n.toNonIndexed():n;r.deleteAttribute("uv"),r.applyMatrix4(U_.compose(new R(...e),B_.setFromEuler(N_.set(...s)),new R(...i)));let a=new qt(t),o=r.attributes.position.count,l=new Float32Array(o*3);for(let c=0;c<o;c++)l[c*3]=a.r,l[c*3+1]=a.g,l[c*3+2]=a.b;return r.setAttribute("color",new Re(l,3)),r}var ve=(n,t=16)=>new ai(n,t,Math.round(t*.75)),wn=(n,t,e,i=18)=>new He(n,t,e,i),pn=(n,t,e=12)=>new wi(n,t,e),Oe=(n,t)=>new We(n,t,8,26),uo=n=>new oi(n.map(t=>new ft(t[0],t[1])),28),Tn=[Math.PI/2,0,0],Hn=n=>new Ei(n),Ci=(n,t,e)=>new Ke(n,t,e);function md(n,t,e,i,s,r=1){for(let a=0;a<i;a++){let o=a*Math.PI*2/i;n.push(lt(Hn(.028*r),s,[Math.sin(o)*t,e,Math.cos(o)*t],[1,1.3,.7],[0,o,0]))}}function Ha(n,t,e,i,s=1){for(let r of[-1,1])n.push(lt(pn(.1*s,.34*s,12),t.robe,[r*i,e,.05],[1,1,1],[-.3,0,r*.5]),lt(Oe(.082*s,.018*s),t.trim,[r*(i+.06*s),e-.13*s,.1],[1,1,1],[1.25,r*.3,0]),lt(ve(.06*s,10),t.head,[r*(i+.075*s),e-.165*s,.115]))}var O_={1(n){let t=[lt(uo([[0,0],[.27,.01],[.285,.05],[.235,.2],[.17,.34],[.13,.45],[0,.47]]),n.robe),lt(Oe(.27,.024),n.trim,[0,.05,0],[1,1,1],Tn),lt(Oe(.195,.032),n.trim,[0,.275,0],[1,.92,1],Tn),lt(Ci(.075,.16,.03),n.trim,[.05,.2,.215],[1,1,1],[-.25,0,.15]),lt(Ci(.035,.2,.02),n.gold,[-.045,.385,.155],[1,1,1],[-.35,0,-.35]),lt(Ci(.035,.2,.02),n.gold,[.045,.385,.155],[1,1,1],[-.35,0,.35]),lt(ve(.215,20),n.head,[0,.62,0],[1,.95,.98]),lt(ve(.21,20),n.dark,[0,.655,-.03],[1.03,.92,1.02]),lt(wn(.15,.208,.12,20),n.trim,[0,.79,-.01]),lt(Oe(.205,.017),n.gold,[0,.735,-.01],[1,1,1],Tn)];for(let e of[-1,1])t.push(lt(ve(.08,10),n.dark,[e*.1,.03,.18],[1,.6,1.35]));for(let e=0;e<4;e++){let i=e*1.571;t.push(lt(Hn(.042),n.head,[Math.sin(i)*.178,.795,Math.cos(i)*.178-.01],[.8,1.1,.5],[-.4*Math.cos(i),i,0]))}return Ha(t,n,.36,.19,.9),{g:t,eye:[.085,.615,.168,.058,.34],mouth:[0,.525,.195],h:.9}},2(n){let t=[lt(ve(.25,20),n.robe,[0,.44,-.08],[.88,.86,1.2]),lt(ve(.2),n.robe,[0,.5,.12],[.92,1.05,.9])];[[.62,.15,.165],[.72,.185,.145],[.81,.21,.132],[.89,.225,.128]].forEach(e=>t.push(lt(ve(e[2]),n.robe,[0,e[0],e[1]],[.86,1,1]))),t.push(lt(ve(.148,18),n.robe,[0,.94,.26],[.9,.95,1]),lt(ve(.105,16),n.head,[0,.845,.39],[.86,.8,1.15]),lt(wn(.236,.25,.15,22),n.trim,[0,.53,-.1],[.92,1,1.05]),lt(Oe(.248,.018),n.gold,[0,.455,-.1],[.92,1.05,1],Tn),lt(ve(.12),n.dark,[0,.645,-.1],[1.1,.45,1.1]),lt(Oe(.118,.015),n.gold,[0,.855,.325],[.92,1,1],[.45,0,0]),lt(Oe(.185,.022),n.gold,[0,.6,.14],[.93,1.05,1],[1.05,0,0]),lt(Hn(.045),n.trim,[0,.52,.315]));for(let e of[-1,1]){t.push(lt(pn(.048,.17,8),n.robe,[e*.08,1.1,.2],[1,1,.65],[-.1,0,-e*.16]),lt(pn(.026,.11,6),n.trim,[e*.081,1.09,.222],[1,1,.4],[-.1,0,-e*.16]),lt(ve(.016,6),n.dark,[e*.042,.865,.505]));for(let i of[-.24,.13])t.push(lt(wn(.066,.05,.26,10),n.robe,[e*.125,.21,i]),lt(wn(.058,.072,.1,10),n.trim,[e*.125,.1,i]),lt(wn(.074,.08,.06,10),n.dark,[e*.125,.03,i]))}return[[1.09,.17,.1],[1,.08,.12],[.89,.05,.12],[.78,.02,.11],[.68,-.02,.09]].forEach((e,i)=>t.push(lt(pn(e[2]*.72,.24,7),i%2?n.gold:n.trim,[0,e[0],e[1]],[.6,1,1],[-1.05-i*.16,0,0]))),t.push(lt(pn(.05,.16,7),n.trim,[0,1.06,.345],[.8,1,.7],[2.5,0,0]),lt(ve(.075),n.trim,[0,.5,-.4],[.7,1,.9]),lt(ve(.08),n.trim,[0,.37,-.45],[.65,1.5,.8]),lt(pn(.06,.18,8),n.gold,[0,.22,-.45],[.8,1,.8],[Math.PI,0,0])),{g:t,eye:[.1,.96,.352,.052,.5],mouth:[0,.79,.475],h:1.15}},3(n){let t=[lt(ve(.3,20),n.robe,[0,.43,-.08],[1,.93,1.08]),lt(ve(.235,20),n.robe,[0,.68,.15]),lt(wn(.265,.315,.2,24),n.trim,[0,.55,-.12]),lt(Oe(.314,.021),n.gold,[0,.455,-.12],[1,1,1],Tn),lt(wn(.13,.17,.1,8),n.gold,[0,.7,-.17]),lt(ve(.135,14),n.trim,[0,.77,-.17],[1,.85,1]),lt(Hn(.05),n.gold,[0,.92,-.17],[.7,1.4,.7]),lt(Ci(.18,.15,.03),n.trim,[0,.84,.32],[1,1,1],[-.75,0,0]),lt(Hn(.055),n.gold,[0,.83,.35],[.9,1.2,.5],[-.7,0,0])];for(let i=0;i<10;i++){let s=i*.628;t.push(lt(ve(.022,7),n.gold,[Math.sin(s)*.318,.42,Math.cos(s)*.318-.12]))}for(let i of[-1,1]){t.push(lt(new ps(new lr(new R(i*.1,.56,.33),new R(i*.13,.46,.46),new R(i*.1,.53,.55)),8,.026,7),"#FFFFFF"));for(let s of[-.24,.1])t.push(lt(wn(.095,.11,.26,12),n.robe,[i*.155,.13,s]),lt(Oe(.108,.018),n.gold,[i*.155,.07,s],[1,1,1],Tn))}let e=new ps(new us([[0,.04,0],[0,-.12,.1],[0,-.27,.1],[0,-.33,.2],[0,-.27,.27]].map(i=>new R(...i))),20,.056,10);return{g:t,eye:[.112,.705,.345,.054,.42],mouth:[0,.53,.34],h:1.02,trunk:[Ai([lt(e,n.robe),lt(ve(.056,10),n.robe,[0,-.27,.27]),lt(Oe(.06,.014),n.gold,[0,-.06,.075],[1,1,1],[.9,0,0])]),[0,.64,.35]],ear:[i=>Ai([lt(ve(.185,14),n.robe,[i*.15,-.02,0],[1,1.18,.2]),lt(ve(.13,12),n.soft,[i*.155,-.03,.024],[1,1.18,.2])]),[.17,.72,.1]]}},4(n){let t=[lt(uo([[0,.07],[.28,.07],[.29,.12],[.24,.19],[.215,.74],[.265,.82],[.27,.93],[0,.93]]),n.robe),lt(Oe(.268,.028),n.trim,[0,.14,0],[1,1,1],Tn),lt(wn(.226,.229,.085,26),n.trim,[0,.735,0]),lt(Oe(.268,.018),n.gold,[0,.83,0],[1,1,1],Tn),lt(wn(.19,.2,.06),n.dark,[0,.94,0]),lt(wn(.012,.012,.34,6),n.gold,[0,1.12,0]),lt(pn(.085,.22,3),n.trim,[.1,1.21,0],[1,1,.15],[0,0,-1.57]),lt(wn(.085,.085,.03,18),n.dark,[0,.27,.225],[1,1,1],[1.5,0,0]),lt(Ci(.17,.13,.03),n.dark,[0,.2,.235],[1,1,1],[-.1,0,0]),lt(Oe(.092,.017),n.gold,[0,.275,.23],[1,1,.6],[-.05,0,0])];for(let e=0;e<8;e++){let i=e*Math.PI/4+.39;t.push(lt(Ci(.115,.12,.07),n.robe,[Math.sin(i)*.228,.97,Math.cos(i)*.228],[1,1,1],[0,i,0]),lt(Hn(.034),n.gold,[Math.sin(i-.39)*.228,.735,Math.cos(i-.39)*.228],[.8,1.1,.5],[0,i-.39,0]))}for(let e of[-1,1])t.push(lt(ve(.1,12),n.dark,[e*.14,.045,.13],[1,.62,1.35]));return Ha(t,n,.46,.255,.8),{g:t,eye:[.092,.565,.2,.062,.4],mouth:[0,.45,.232],h:1.12}},5(n){let t=[lt(uo([[0,0],[.3,.01],[.315,.06],[.25,.24],[.175,.46],[.15,.62],[.13,.76],[0,.78]]),n.robe),lt(Oe(.3,.026),n.trim,[0,.06,0],[1,1,1],Tn),lt(Oe(.18,.034),n.gold,[0,.46,0],[1,1,1],Tn),lt(Hn(.055),n.trim,[0,.46,.21],[1,1.2,.5]),lt(uo([[.2,.62],[.215,.6],[.15,.76],[.12,.78]]),n.trim),lt(Ci(.07,.4,.02),n.trim,[0,.24,.25],[1,1,1],[-.32,0,0]),lt(ve(.195,20),n.head,[0,.9,0],[1,.96,.97]),lt(ve(.19,18),n.dark,[0,.92,-.04],[1.03,.95,1])];t.push(lt(Oe(.17,.062),n.head,[0,1.055,-.03],[1,1,1],[1.38,.1,0]),lt(Oe(.135,.062),n.soft,[0,1.125,-.045],[1,1,1],[1.5,-.1,0]),lt(ve(.13),n.trim,[0,1.17,-.05],[1,.8,1]),lt(Hn(.055),n.gold,[0,1.08,.175],[.9,1.3,.6]),lt(ve(.026,8),n.trim,[0,1.08,.205]),lt(pn(.05,.28,8),n.trim,[0,1.3,.1],[1,1,.35],[-.2,0,0]),lt(pn(.022,.2,6),n.gold,[0,1.28,.118],[1,1,.35],[-.2,0,0]),lt(pn(.075,.22,10),n.dark,[0,.735,.15],[1,1,.55],[Math.PI-.2,0,0]));for(let e of[-1,1])t.push(lt(pn(.032,.15,7),n.dark,[e*.05,.815,.185],[1,1,.5],[0,0,e*1.9]));return md(t,.262,.2,10,n.gold),Ha(t,n,.56,.2,1.02),t.push(lt(wn(.032,.032,.2,10),"#F4E3B8",[.29,.4,.17],[1,1,1],[.3,0,.5]),lt(Oe(.034,.01),n.trim,[.29,.4,.17],[1,1,1],[1.8,.5,0])),{g:t,eye:[.08,.915,.158,.054,.36],mouth:[0,.815,.19],h:1.4}},6(n){let t=[lt(uo([[0,0],[.33,.01],[.345,.07],[.28,.26],[.21,.48],[.185,.66],[.16,.8],[0,.82]]),n.robe),lt(Oe(.33,.036),n.head,[0,.06,0],[1,1,1],Tn),lt(Oe(.215,.036),n.gold,[0,.48,0],[1,1,1],Tn),lt(Hn(.065),n.trim,[0,.48,.25],[1,1.2,.5]),lt(Oe(.17,.068),n.head,[0,.77,0],[1.12,1.05,.9],Tn),lt(new oi([[.18,.74],[.25,.62],[.33,.3],[.372,.09],[.35,.09],[.3,.3],[.2,.66]].reverse().map(i=>new ft(...i)),24,1.15,Math.PI*2-2.3),n.trim,[0,0,-.035]),lt(Ci(.09,.5,.02),n.gold,[0,.27,.29],[1,1,1],[-.3,0,0]),lt(ve(.21,20),n.head,[0,.975,0],[1,.96,.97]),lt(ve(.205,18),"#E9EDF9",[0,.99,-.045],[1.04,.95,1]),lt(ve(.14,14),"#E9EDF9",[0,.82,.125],[1,1.1,.62]),lt(pn(.09,.2,10),"#E9EDF9",[0,.68,.165],[1,1,.55],[Math.PI-.12,0,0])];for(let i of[-1,1])t.push(lt(pn(.036,.15,7),"#FFFFFF",[i*.055,.89,.205],[1,1,.55],[0,0,i*1.95]));md(t,.3,.21,12,n.gold),Ha(t,n,.58,.23,1.1);let e=[lt(wn(.208,.185,.1,24),n.gold),lt(ve(.165,16),n.trim,[0,.05,0],[1,.8,1]),lt(Oe(.196,.016),n.dark,[0,-.035,0],[1,1,1],Tn),lt(Hn(.055),"#FFFFFF",[0,.24,0],[.8,1.2,.8])];for(let i=0;i<8;i++){let s=i*Math.PI/4;e.push(lt(pn(.052,.17,5),n.gold,[Math.sin(s)*.188,.115,Math.cos(s)*.188]),lt(Hn(i%2?.024:.034),i%2?n.head:n.trim,[Math.sin(s)*.205,0,Math.cos(s)*.205]))}return{g:t,eye:[.086,.995,.17,.056,.36],mouth:[0,.885,.213],h:1.5,crown:[Ai(e),[0,1.175,-.01]]}}};function z_(n,t,e,i,s){let r=s[1],a=s[2];if(e==="halo"){n.push(lt(Oe(.25,.02),t.gold,[0,r+.06,a-.36]));for(let o=0;o<8;o++){let l=o*Math.PI/4;n.push(lt(pn(.035,.13,4),t.gold,[Math.sin(l)*.32,r+.06+Math.cos(l)*.32,a-.36],[1,1,.4],[0,0,-l]))}}if(e==="wings"||e==="wings2"){let o=e==="wings"?3:4;for(let l of[-1,1])for(let c=0;c<o;c++)n.push(lt(e==="wings"?ve(.13,10):pn(.07,.42,4),c%2?t.gold:t.trim,[l*(.27+c*.02),r-.02-c*.115,a-.36],e==="wings"?[1.25-c*.2,.5,.16]:[1,1-c*.14,.3],[0,0,e==="wings"?l*(.75-c*.45):-l*(.7+c*.38)]))}if(e==="scarf")for(let o of[-1,1])n.push(lt(Ci(.075,.36,.025),t.trim,[o*.06,r-.3,a-.4],[1,1,1],[.35,0,o*.22]),lt(ve(.05,8),t.gold,[o*.03,r-.12,a-.36]));e==="crystal"&&[[-.13,.22],[0,.32],[.13,.22]].forEach(o=>n.push(lt(Hn(.07),t.iris2,[o[0],r+o[1]*.5-.02,a-.37],[.7,o[1]*9,.7],[-.2,0,-o[0]*3])))}var Vc={};function k_(n,t,e="firuza"){if(Sn[e])return fd(n,t,e);let i=n*t+e;if(Vc[i])return Vc[i];let s=gd(t,e),r=O_[n](s),a=r.eye;(fo[e]||{}).acc&&z_(r.g,s,fo[e].acc,r.h,a);let o=a[3],l={h:r.h,eye:a,mouth:r.mouth,main:Ai(r.g)},c=u=>Ai([-1,1].flatMap(d=>u(d).map(f=>(f.rotateY(d*a[4]),f.translate(d*a[0],0,0),f)))),h=(u,d,f,g,x)=>lt(new qi(u,20),d,[f,g,x],[1,1.22,1]);return l.eyes=c(()=>[lt(ve(o,16),"#FFFFFF",[0,0,0],[1,1.24,.42]),lt(new We(o*1.01,o*.15,6,16,Math.PI),s.dark,[0,o*.06,o*.1],[1,1.24,1])]),l.pup=c(()=>[h(o*.74,s.dark,0,0,o*.44),h(o*.62,s.iris,0,0,o*.48),h(o*.42,s.iris2,0,-o*.3,o*.5),h(o*.33,s.dark,0,o*.04,o*.54),h(o*.22,"#FFFFFF",-o*.26,o*.4,o*.6),h(o*.1,"#FFFFFF",o*.28,-o*.3,o*.6)]),l.brow=lt(new Aa(o*.17,o*1.1,3,7),n===6?"#FFFFFF":s.dark,[0,0,0],[1,1,.7],[0,0,Math.PI/2]),r.trunk&&(l.trunk=r.trunk),r.crown&&(l.crown=r.crown),r.ear&&(l.ear=[r.ear[0](-1),r.ear[0](1),r.ear[1]]),Vc[i]=l}var Gc={};function V_(n){if(Gc[n])return Gc[n];let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),i=e.createRadialGradient(32,32,3,32,32,32);return i.addColorStop(0,"rgba(255,255,255,.9)"),i.addColorStop(.45,"rgba(255,255,255,.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),Gc[n]=new Ae({map:new Si(t),color:n,transparent:!0,opacity:.75,blending:ri,depthWrite:!1})}var G_=lt(ve(.042,12),"#7A1F33"),H_=new Ae({vertexColors:!0}),po=class{constructor(t,e,i,s,r){this.skin=r,this.c=gd(i,r),this.id=t,this.col=i,this.name=s,this.root=new $n,this.body=new $n,this.root.add(this.body),this.ph=t*2.399%6.283,this.blink=1+t*.77%4,this.yaw=this.ty=0,this.mood="calm",this.look=null,this.talk=0,this.joy=0,this.anim=null,this.seat=!1,this.cam=0,this.size=1,this.tx=this.tz=0,this.sq=1,this.kneel=0,this.set(e)}set(t){if(this.type===t)return;this.type=t,this.body.clear(),this.solid=[];let e=this.m=k_(t,this.col,this.skin),i=(c,h,u)=>{let d=new fe(c,h);return(u||this.body).add(d),d},s=this.Z=Sn[this.skin],r=s?s.mat(this.col):_d,a=s?s.line&&s.line(this.col):Hc,o=c=>{let h=i(c,r);return h.castShadow=!0,h.userData.mt=r,this.solid.push(h),a&&i(c,a,h),h};this.main=o(e.main);let l=e.eye;if(s){if(this.turn=t===2&&s.turn||0,this.eyes=this.pup=this.mo=null,this.br=[],this.trunk=this.ears=null,this.crown=e.crown&&o(e.crown[0]),this.crown&&this.crown.position.set(...e.crown[1]),!this.em&&(this.em=new va(zc("fear")),this.em.visible=!1,this.em.renderOrder=6,this.root.add(this.em),s.halo)){let c=this.halo=new fe(new _n(1.25,1.25),V_(s.halo[this.col]));c.rotation.x=-Math.PI/2,c.position.y=.018,this.root.add(c)}return}this.eyes=i(e.eyes,kc),this.pup=i(e.pup,kc),this.eyes.position.set(0,l[1],l[2]),this.br=[-1,1].map(c=>{let h=i(e.brow,kc);return h.position.set(c*l[0],l[1]+l[3]*1.8,l[2]+l[3]*.3),h}),this.mo=i(G_,H_),this.mo.position.set(...e.mouth),this.trunk=e.trunk&&o(e.trunk[0]),this.trunk&&this.trunk.position.set(...e.trunk[1]),this.crown=e.crown&&o(e.crown[0]),this.crown&&this.crown.position.set(...e.crown[1]),this.ears=e.ear&&[-1,1].map((c,h)=>{let u=o(e.ear[h]);return u.position.set(c*e.ear[2][0],e.ear[2][1],e.ear[2][2]),u})}rest(){this.tx=this.tz=this.kneel=0,this.sq=1,this.fall=!1,this.root.visible=!0,this.root.rotation.set(0,this.yaw,0),this.glow(!1),this.crown&&(this.body.add(this.crown),this.crown.scale.setScalar(1),this.crown.position.set(...this.m.crown[1]),this.crown.rotation.set(0,0,0))}glow(t){this.solid.forEach(e=>{e.material=t?D_:e.userData.mt}),[this.eyes,this.pup,this.mo,...this.br].forEach(e=>{e&&(e.visible=!t)})}update(t,e){let i=this.body,s=this.mood,r=this.m.eye,a=this.ph,o=s==="fear"||s==="panic",l=s==="sleep",c=s==="sad",h=this.ty-this.yaw;h=Math.atan2(Math.sin(h),Math.cos(h)),this.yaw+=h*Math.min(1,e*6),this.root.rotation.y=this.yaw;let u=Math.sin(t*(l?1.1:2)+a)*(l?.03:.014),d=0,f=(1+u)*this.sq,g=0,x=Math.sin(t*.9+a)*.02,m=0;o&&(g=Math.sin(t*48+a)*(s==="panic"?.02:.012),f*=.93,m=-.07),s==="eager"&&(d=Math.abs(Math.sin(t*4.5+a))*.045,m=.09),l&&(m=.16+Math.sin(t*1.1+a)*.03),c&&(m=.13),this.picked&&(d+=Math.abs(Math.sin(t*6))*.1,f*=1+Math.sin(t*12)*.02),this.joy>0&&(this.joy-=e,d+=Math.abs(Math.sin(t*9+a))*.2,x+=Math.sin(t*9+a)*.12),this.nope>0&&(this.nope-=e,this.root.rotation.y+=Math.sin(t*16)*.3),m+=this.fall?.5:-(this.Z?this.Z.tilt:.36)*Math.max(0,Math.cos(this.yaw-this.cam))*(this.stage?.25:1);let p=this.size*Math.pow(1/Math.max(.2,f),.6);if(i.position.set(g,d,0),i.scale.set(p,this.size*f*(1-this.kneel*.22),p),i.rotation.set(m+this.tx,0,x+this.tz),this.Z){this.turn&&(i.rotation.y=this.stage&&!this.pose?0:-this.turn*Math.max(0,Math.cos(this.yaw-this.cam))),this.talk>0&&(this.talk-=e,i.scale.y*=1+Math.sin(t*22)*.03),this.Z.float&&(i.position.y+=.05+Math.sin(t*1.7+a)*.022);let ct=s!=="calm"&&(s!=="sad"&&s!=="sleep"||this.id%5===2)&&!this.seat&&!this.stage&&!this.fall&&this.root.visible&&this.size>.9;if(ct){this.em.material=zc(s);let U=.27+Math.sin(t*4+a)*.012;this.em.scale.set(U,U,U),this.em.position.set(.16,this.m.h*this.size+.1+Math.sin(t*2.4+a)*.025,0)}this.em.visible=ct,this.halo&&this.halo.scale.setScalar(this.size);return}this.blink-=e,this.blink<-.13&&(this.blink=1.8+Math.random()*4);let y=this.fall||l||this.blink<0?.08:o?1.16:c?.7:this.joy>0?.5:1;this.eyes.scale.y+=(y-this.eyes.scale.y)*Math.min(1,e*26);let _=this.eyes.scale.y,b=0,I=0;if(this.look){let ct=Math.atan2(this.look.x-this.root.position.x,this.look.z-this.root.position.z)-this.yaw;b=Math.cos(ct)<0?Math.sign(Math.sin(ct)):Math.sin(ct),I=Math.cos(ct)>0?-.35:0}let P=r[3]*.22,F=Math.min(1,e*9),q=this.pup.position;q.x+=(b*P-q.x)*F,q.y+=(r[1]+I*P-q.y)*F,q.z=r[2];let S=o?.7:1;this.pup.scale.set(S,Math.min(S,_),1),this.pup.visible=this.eyes.visible&&_>.25;let C=o||c?.42:s==="eager"?-.42:this.joy>0?.25:-.1,Y=o||this.joy>0?.4:0;this.br.forEach((ct,U)=>{let X=U?1:-1;ct.rotation.z+=(-X*C-ct.rotation.z)*F,ct.position.y=r[1]+r[3]*(1.72+Y)}),this.talk=Math.max(0,this.talk-e);let it=this.talk>0?.4+Math.abs(Math.sin(t*17+a))*.8:o?.6:this.joy>0?.9:.16;this.mo.scale.set(o?.5:this.joy>0?1:.62,it,.3),this.trunk&&this.trunk.rotation.set(this.joy>0||this.talk>0?-.9+Math.sin(t*8)*.2:Math.sin(t*1.4+a)*.13,0,Math.sin(t*1.1+a)*.16),this.ears&&this.ears.forEach((ct,U)=>{ct.rotation.y=(U?-1:1)*(.35+Math.sin(t*(o?14:2.2)+a)*.28)})}};var Xa=class extends hs{constructor(t=null){super();let e=new Ke;e.deleteAttribute("uv");let i=new dn({side:qe}),s=new dn,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let a=new dr(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new fe(e,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new fe(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new fe(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new fe(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new fe(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new fe(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new fe(e,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new fe(e,Tr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new fe(e,Tr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new fe(e,Tr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new fe(e,Tr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new fe(e,Tr(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new fe(e,Tr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Tr(n){let t=new Ae;return t.color.setScalar(n),t}var Ms=[0,1,3,3,5,9,100],En=["","piyoda","ot","fil","rux","farzin","shoh"],W_={w:["Qo\u2018rg\u2018on","To\u2018lpor","Momiq","Donish","Shohruh","Toshqadam","Bo\u2018ron","Minora","Anvar","Botir","Sardor","Jasur","Temur","Nodir","Dilshod","Umid"],b:["Qal\u2019a","Yashin","Bulut","Zukko","Iskandar","Tog\u2018jon","Qoraqosh","Burj","Rustam","Elyor","Farhod","Murod","Behzod","Zafar","Olim","Laziz"]},X_={w:[[],[],["To\u2018lpor","Bo\u2018ron"],["Momiq","Toshqadam"],["Qo\u2018rg\u2018on","Minora"],["Donish"],["Shohruh"]],b:[[],[],["Yashin","Qoraqosh","Chaqmoq","Dovul"],["Bulut","Tog\u2018jon","Qorbo\u2018ron","Tumanbek","Haybat","Salobat"],["Qal\u2019a","Burj","Sadd","Devor"],["Zukko"],["Iskandar"]]};function Xc(n,t,e){n.load(t.start);let i=[],s={},r=n.board,a={};for(let l=0;l<8;l++)for(let c=0;c<8;c++){let h=l*16+c,u=r[h];if(!u)continue;let d=u>0,f=(d?l===0?0:8:l===7?0:8)+c;s[h]={id:i.length,col:d?1:-1,type:Math.abs(u),born:Math.abs(u),name:t.start===n.START||Math.abs(u)===1?W_[d?"w":"b"][t.start===n.START?f:8+c]:X_[d?"w":"b"][Math.abs(u)][(a[u]=(a[u]||0)+1)-1]||(d?"Oq ":"Qora ")+En[Math.abs(u)],sq:h,moves:0,caps:0,last:0,dead:0,by:null},i.push(s[h])}let o=null;for(let l=0;l<e;l++){let c=n.parse(t.moves[l]);if(c===-1){n.make(c),o=null;continue}let h=c&127,u=c>>7&127,d=c>>17,f=s[h],g=d&2?u-16*f.col:u,x=s[g];if(o={a:f,v:null,m:c,castle:0,promo:c>>14&7},x&&(x.dead=l+1,x.by=f,f.caps++,delete s[g],o.v=x),delete s[h],s[u]=f,f.sq=u,f.moves++,f.last=l+1,o.promo&&(f.type=o.promo),d&4){let m=u>h?u+1:u-2,p=u>h?u-1:u+1,y=s[m];delete s[m],s[p]=y,y.sq=p,y.last=l+1,o.castle=y}n.make(c)}return q_(i,s,n.turn,e),{L:i,at:s,ev:o,turn:n.turn,status:n.status(),check:n.inCheck(),n:e}}function Wc(n,t,e){let i=[],s=[33,31,18,14,-33,-31,-18,-14],r=[17,15,-17,-15,16,1,-16,-1],a,o;for(let l of[15,17]){o=t-e*l;let c=!(o&136)&&n[o];c&&c.col===e&&c.type===1&&i.push(c)}for(a of s){o=t+a;let l=!(o&136)&&n[o];l&&l.col===e&&l.type===2&&i.push(l)}return r.forEach((l,c)=>{let h=0;for(o=t+l;!(o&136);o+=l){h++;let u=n[o];if(u){u.col===e&&(u.type===5||u.type===(c<4?3:4)||h===1&&u.type===6)&&i.push(u);break}}}),i}function q_(n,t,e,i){for(let s of n){if(s.dead){s.mood="calm";continue}let r=Wc(t,s.sq,-s.col).sort((o,l)=>Ms[o.type]-Ms[l.type]),a=Wc(t,s.sq,s.col).filter(o=>o!==s);s.foe=r[0]||null,s.guard=a[0]||null,s.mood=s.type===6?r.length?"panic":"calm":r.length&&(Ms[r[0].type]<Ms[s.type]||!a.length)?"fear":"calm"}for(let s of n)!s.dead&&s.mood==="calm"&&(n.some(r=>r.foe&&r.col!==s.col&&r.mood==="fear"&&Wc(t,r.sq,s.col).includes(s))?s.mood="eager":n.some(r=>r.dead&&r.col===s.col&&i-r.dead<3&&r.type===s.type)?s.mood="sad":i-s.last>22&&s.type!==6&&(s.mood="sleep"))}var Y_={calm:"xotirjam",fear:"qo\u2018rqyapti",panic:"vahimada",eager:"jangga shay",sad:"qayg\u2018uda",sleep:"mudrayapti"};function yd(n){if(n.dead)return`${n.name}, ${En[n.type]}. O\u2018yindan chiqqan, chetdan tomosha qilyapti.`;let t=`${n.name}, ${En[n.type]}: ${Y_[n.mood]}.`;return n.mood==="fear"?t+=` Raqib ${En[n.foe.type]}i tahdid solyapti${n.guard?"":", himoyachisi yo\u2018q"}.`:n.guard&&n.type!==6&&(t+=` Himoyachisi: ${n.guard.name}.`),t+(n.caps?` ${n.caps} ta dona olgan.`:"")}function qc(n,t,e){n.load(t.start),t.moves.forEach(o=>n.make(n.parse(o)));let i=e>>14&7||Math.abs(n.board[e&127]),s=e>>7&127,r=Ms[Math.abs(n.board[s])]||0;if(i===6||(n.make(e),!n.legal().length))return 0;let a=0;for(let o of n.legal())if((o>>7&127)===s){let l=Math.abs(n.board[o&127]);n.make(o);let c=n.legal().some(u=>(u>>7&127)===s);n.undo();let h=Ms[i]-r-(c?Ms[l]:0);if(h>1||h===1&&i===1&&!c&&!r){a=l;break}}return a}var Z_={move:{1:["Bir qadam ham qadam!","Oldinga!","Men kichikman, lekin orzuyim katta.","Bir kun farzin bo\u2018laman!"],2:["Hop! Sakradim!","Ustingizdan o\u2018tdim, uzr.","Shamoldek uchdim!"],3:["Yo\u2018l bering, fil kelyapti!","Yer titradimi? Bu menman.","Qiyalab yurish \u2014 san\u2019at."],4:["Minora yo\u2018lga chiqdi!","To\u2018g\u2018ri yo\u2018l \u2014 eng yaxshi yo\u2018l.","Og\u2018irman, lekin tezman."],5:["Rejam tayyor.","Hammasi hisob-kitob ichida.","Diqqat, vazir ishga kirishdi."],6:["Shoshilmang, shoh yuryapti.","O\u2018zim ko\u2018rib chiqaman."]},cap:["Joyingiz endi meniki!","Uzr, shaxsiy narsa emas.","Marhamat, tomoshabinlar tomonga!","Yaxshi o\u2018ynadingiz!"],vet:["Yana bittasi! Meni to\u2018xtatib bo\u2018lmaydi.","Hisobni yo\u2018qotib qo\u2018ydim!"],out:["Eh, sezmay qolibman!","Mayli, chetdan qo\u2018llab turaman.","Men uchun ham o\u2018ynanglar!","Voy! Shuncha yo\u2018l yurgan edim\u2026"],check:["Shoh! Menga hujum bo\u2018lyapti!","Yordam beringlar!","Soqchilar! Tez bu yoqqa!"],fear:["{f} menga yomon qarayapti\u2026","Meni himoya qiling, {f} yaqin!","Bu yerda xavfli, {f} poylab turibdi."],promo:["Orzuyim ushaldi! Endi men \u2014 {r}!"],castle:["Yaxshi, endi xavfsizroq joydaman.","Uy almashdik, rahmat!"],sleep:["Xrr\u2026 navbatim keldimi?","Men ham o\u2018yindamanmi?","Zerikdim. Meni ham yurgizing."],eager:["Ruxsat bering, {t}ni olaman!","Ko\u2018ryapsizmi? {t} himoyasiz!"],calm:["Bugun havo ajoyib.","Sizga ishonamiz!","Oshiqmang, o\u2018ylab ko\u2018ring."],nope:["U yerda meni {r} oladi. Baribir boraymi?","Rostdanmi? {r} meni kutib turibdi!","Qo\u2018rqyapman, u yerni {r} poylayapti. Boraymi?"],brave:["Men qo\u2018rqmayman. Ketdik!"],hint:["Meni yuring! Rejam bor.","Navbat menga, ishoning!"],win:["G\u2018alaba! Yashasin!"],lose:["Taslimman. Munosib jang bo\u2018ldi."],draw:["Durang. Choy ichamizmi?"]};function An(n,t={}){let e=Z_[n];return t.type&&!Array.isArray(e)&&(e=e[t.type]),e[Math.floor(Math.random()*e.length)].replace(/\{(\w)\}/g,(s,r)=>t[r]).replace(/(^|[!?.…] )(\S)/g,(s,r,a)=>r+a.toUpperCase())}function xd(n,t){let e=n.filter(o=>!t||o.col===t),i=(o,l)=>e.slice().sort((c,h)=>h[o]-c[o])[0],s=i("caps"),r=i("moves"),a=[];return s&&s.caps&&a.push(["Eng jasur",`${s.name}, ${En[s.type]}`,`${s.caps} ta dona oldi`]),r&&r.moves&&a.push(["Eng ko\u2018p yurgan",`${r.name}, ${En[r.type]}`,`${r.moves} marta yurdi`]),{top:a,rows:e.map(o=>({name:o.name,role:o.born!==o.type?`piyoda, keyin ${En[o.type]}`:En[o.type],col:o.col,type:o.type,text:o.dead?`${Math.ceil(o.dead/2)}-yurishda ${o.by.name} (${En[o.by.type]}) oldi`:o.moves?"Oxirigacha omon qoldi":"Joyidan qo\u2018zg\u2018almadi",nums:`${o.moves} yurish${o.caps?`, ${o.caps} dona`:""}`}))}}var Ri=1.24,Ln=n=>new R((n&7)-3.5,0,3.5-(n>>4)),Zi=n=>new qt(n),mo=(n,t,e)=>n+(t-n)*e,go=n=>n*n*(3-2*n),Yc=[[0,"#FFE3C2",2.7,"#C9D4FF",1.5,"#C8B7D6",[-6,8,5]],[.3,"#FFF7E8",2.9,"#DDE8FF",1.6,"#D9E4F2",[-4,11,5]],[.65,"#FFAF78",2.8,"#E3B8DC",1.5,"#E0A48C",[7,7,4]],[1,"#9FB2FF",1.9,"#7580E0",1.7,"#5C68B8",[5,9,5]]],vd=(n,t,e,i,s,r,a)=>{n.beginPath();for(let o=0;o<s;o++)n[o?"lineTo":"moveTo"](t+Math.sin(o*6.2832/s+r)*i,e-Math.cos(o*6.2832/s+r)*i);n.closePath(),n.fillStyle=a,n.fill()},J_=()=>{let n=fn(512,512,t=>{t.fillStyle="#24406B",t.fillRect(0,0,512,512);let e=(i,s)=>{tn(t,i,s,168),t.fillStyle="#1F6E86",t.fill(),t.lineWidth=9,t.strokeStyle="#D9BE86",t.stroke(),tn(t,i,s,96),t.fillStyle="#24406B",t.fill(),t.lineWidth=6,t.stroke(),tn(t,i,s,44),t.fillStyle="#D9BE86",t.fill()};for(let i of[0,512])for(let s of[0,512])e(i,s);e(256,256);for(let[i,s]of[[256,0],[0,256],[512,256],[256,512]])t.save(),t.translate(i,s),t.rotate(Math.PI/4),t.strokeStyle="#D9BE86",t.lineWidth=7,t.fillStyle="#17325A",t.fillRect(-46,-46,92,92),t.strokeRect(-46,-46,92,92),t.fillStyle="#C4533F",t.fillRect(-16,-16,32,32),t.restore()});return n.wrapS=n.wrapT=Hi,n.repeat.set(17,17),n},$_=()=>fn(1024,1144,(n,t,e)=>{let i=(l,c)=>{n.fillStyle=c,n.fillRect(l,l,t-2*l,e-2*l)};i(0,"#F2E2C0"),i(10,"#6E1730"),i(26,"#D9A441"),i(32,"#8E2038");let s=66,r=(l,c,h)=>{for(let u=0;u<l;u++)h((u+.5)*c/l)},a=(l,c)=>{tn(n,l,c,25,8,.7),n.fillStyle="#F2E2C0",n.fill(),tn(n,l,c,14),n.fillStyle="#1C6A7C",n.fill()},o=(l,c)=>vd(n,l,c,11,4,0,"#D9A441");r(15,t-64,l=>{a(32+l,s),a(32+l,e-s)}),r(17,e-64,l=>{a(s,32+l),a(t-s,32+l)}),r(15,t-64,l=>{o(32+l+32,s),o(32+l+32,e-s)}),r(17,e-64,l=>{o(s,32+l+31),o(t-s,32+l+31)}),i(100,"#D9A441"),i(106,"#241D4F"),i(124,"#D9A441"),i(129,"#7A1A33")}),K_=()=>fn(1024,1144,(n,t,e)=>{n.fillStyle="#2B1A22",n.fillRect(0,0,t,e),n.strokeStyle="#D3A044",n.lineWidth=5,n.strokeRect(12,12,t-24,e-24);for(let i of[60,e-60])for(let s=0;s<19;s++){let r=44+s*52;tn(n,r,i,24,8,.72),n.lineWidth=2.5,n.strokeStyle="#8D6A33",n.stroke(),vd(n,r,i,7,4,0,"#D3A044")}}),Md=n=>{let t=new rr(n),e=t.fromScene(new Xa,.04).texture;return t.dispose(),e};function bs(n,t){let e=ChessCore(),i=new or({antialias:!0,powerPreference:"high-performance"}),s=new hs,r=new an(32,1,.5,90),a=getComputedStyle(document.documentElement);i.shadowMap.enabled=!0,i.shadowMap.type=Mc;let o=Math.min(window.devicePixelRatio||1,2);i.setPixelRatio(o),n.classList.add("live"),n.appendChild(i.domElement);let l=document.createElement("div"),c=document.createElement("div");l.className="bub",l.hidden=!0,c.className="inf",n.append(l,c);let h=new lo,u=new ao("#fff","#8a7a55",1.5),d=new dr("#FFB45A",0,14,1.4);d.position.set(0,3.2,0),h.castShadow=!0,h.shadow.mapSize.set(1024,1024),Object.assign(h.shadow.camera,{left:-6.5,right:6.5,top:6.5,bottom:-6.5,near:1,far:30}),h.shadow.bias=-.002,h.shadow.normalBias=.03,s.add(h,u,d);let f=D=>new so({color:D}),g=(D,W,V=0,rt=0,_t=0)=>{let vt=new fe(D,W);return vt.position.set(V,rt,_t),s.add(vt),vt},x=[],m=!1,p=t.skin?t.skin(1):"",y=pd[p]||{};Sn[p]&&(s.environment=Md(i));let _=fn(128,128,D=>{let W=D.createRadialGradient(64,64,4,64,64,64);W.addColorStop(0,"rgba(255,255,255,1)"),W.addColorStop(.5,"rgba(255,255,255,.5)"),W.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=W,D.fillRect(0,0,128,128)}),b=new qt("#1B2A52");s.background=b,s.fog=new ya(b,20,44);let I=(D,W,V,rt)=>{let _t=g(new _n(D,W),new so({map:V}),0,rt);return _t.rotation.x=-Math.PI/2,_t.receiveShadow=!0,_t},P=I(68,68,y.floor?y.floor():J_(),-.52).material;y.mat!==null&&I(12.4,13.85,y.mat?y.mat():$_(),-.5),g(new Ke(9,.5,10.06),f(y.base||"#3A2530"),0,-.27),I(8.96,10.02,y.rim?y.rim():K_(),-.012),g(new Ke(8.2,.1,8.2),y.glow?new Ae({color:y.inlay}):f(y.inlay||"#D9A441"),0,-.052).receiveShadow=!0;let F=new ar(new Ke(.978,.1,.978),{wood:()=>Va("tile"),stone:Ga,glaze:()=>new dn({roughness:.16,envMapIntensity:.8}),matte:()=>new dn({roughness:.7,envMapIntensity:.4}),neon:()=>new dn({roughness:.22,metalness:.3,envMapIntensity:.55})}[y.tile]?{wood:()=>Va("tile"),stone:Ga,glaze:()=>new dn({roughness:.16,envMapIntensity:.8}),matte:()=>new dn({roughness:.7,envMapIntensity:.4}),neon:()=>new dn({roughness:.22,metalness:.3,envMapIntensity:.55})}[y.tile]():new hr({shininess:60,specular:2763315}),64),q=new xe,S=Zi(a.getPropertyValue("--sl").trim()).multiplyScalar(.82),C=Zi(a.getPropertyValue("--sd").trim()).multiplyScalar(.86);F.receiveShadow=!0,s.add(F);for(let D=0;D<64;D++){let W=Ln((D>>3)*16+(D&7));F.setMatrixAt(D,q.makeTranslation(W.x,-.045,W.z)),F.setColorAt(D,(D>>3)+D&1?S:C)}let Y=new Ae({color:"#6B4A2A"}),it=new Ae({map:_,color:"#FFB45A",transparent:!0,blending:ri,depthWrite:!1}),ct=f("#C8923A");if(y.lamp!==0)for(let D of[-4.3,4.3])for(let W of[-4.86,4.86]){g(new He(.13,.17,.08,8),ct,D,.03,W),g(new He(.12,.1,.24,8),Y,D,.19,W),g(new wi(.16,.16,8),ct,D,.39,W),g(new ai(.035,8,6),ct,D,.49,W);let V=g(new _n(3.4,3.4),it,D,.01,W);V.rotation.x=-Math.PI/2}if(!y.side||y.side==="pots"){let D=f("#1C7F8C"),W=f("#3F8F4C"),V=["#E8483B","#F6C64F","#FFF4E0"].map(f);for(let rt of[-5.35,5.35])for(let _t of[-6.2,-2.2,2.2,6.2]){g(new He(.42,.28,.5,8),D,rt,-.25,_t),g(new We(.42,.05,6,18),ct,rt,.01,_t).rotation.x=Math.PI/2;for(let vt=0;vt<6;vt++){let J=vt*1.047,kt=vt?.24:0,jt=rt+Math.sin(J)*kt,At=_t+Math.cos(J)*kt;g(new wi(.09,.5,5),W,jt,.2,At);let xt=g(new ai(.095,8,6),V[(vt+(_t>0?1:0))%3],jt,.5,At);xt.scale.y=1.3}}}if(y.side==="column"){let D=Ga();D.color.set("#D6BC8C");for(let W of[-5.5,5.5])for(let V of[-6.4,6.4])g(new Ke(1,.3,1),D,W,-.35,V).castShadow=!0,g(new He(.33,.38,1.1,14),D,W,.3,V).castShadow=!0,g(new We(.36,.07,7,18),D,W,-.16,V).rotation.x=Math.PI/2,g(new He(.42,.3,.2,14),D,W,.92,V)}if(y.side==="banner"){let D=f("#5A3420"),W=f("#E2A83A"),V=f("#17808E"),rt=f("#A81D2E");V.side=rt.side=Mn;for(let _t of[-5.2,5.2])for(let vt of[-6.3,6.3]){g(new He(.045,.055,3,8),D,_t,1,vt).castShadow=!0,g(new Ei(.13),W,_t,2.6,vt).scale.y=1.6;let J=new sn;J.moveTo(-.42,0),J.lineTo(.42,0),J.lineTo(.42,-1.25),J.lineTo(0,-1.6),J.lineTo(-.42,-1.25);let kt=g(new fs(J),vt>0==!m?V:rt,_t*.97,2.3,vt);kt.castShadow=!0,g(new Ke(.98,.06,.06),W,_t*.97,2.31,vt);let jt=new fe(new qi(.24,8),W);jt.position.set(0,-.62,.012),kt.add(jt),x.push(kt)}}if(y.side==="pylon"){let D=f("#1A1240");for(let W of[-4.95,4.95])for(let V of[-5.5,5.5]){let rt=new Ae({color:V>0?"#2FE6FF":"#FF2F93"});g(new He(.22,.3,.5,6),D,W,-.27,V),g(new He(.05,.05,1.5,6),rt,W,.6,V),g(new We(.2,.025,5,6),rt,W,.9,V).rotation.x=Math.PI/2,g(new Ei(.14),rt,W,1.5,V).scale.y=1.5;let _t=g(new _n(4.6,4.6),new Ae({map:_,color:rt.color,transparent:!0,opacity:.5,blending:ri,depthWrite:!1}),W,-.5,V);_t.rotation.x=-Math.PI/2}}let U=new Ae({map:_,color:"#0B1433",transparent:!0,opacity:.2,depthWrite:!1}),X=[0,1].map(D=>{let W=g(new _n(8+D*2,5),U,D*11-9,.012+D*.002,D*4-3);return W.rotation.x=-Math.PI/2,W}),$=26,ut=new Float32Array($*3),ot=new Be;ot.setAttribute("position",new Re(ut,3));let st=new ba(ot,new Kr({color:"#FFE58A",size:.2,map:_,depthWrite:!1,transparent:!0}));st.frustumCulled=!1,s.add(st);let at=null,gt=new ai(.13,9,7);gt.scale(1,1.25,1),gt.translate(0,.34,0);let Rt=new He(.02,.03,.3,5);Rt.translate(0,.15,0);let et=[],mt=f("#E5392F"),Dt=f("#3F9A4A"),Ot=new Ae({color:"#FFC23D"}),Nt=new Ae({color:"#FF4B33"}),E=[0,1,2].map(D=>{let W=g(new _n(.98,.98),new Ae({color:D<2?"#F4B23E":"#FF4B33",transparent:!0,opacity:.5,depthWrite:!1}),0,.006);return W.rotation.x=-Math.PI/2,W.visible=!1,W});function N(D){et.forEach(W=>s.remove(W)),et.length=0,D.forEach(([W,V,rt])=>{let _t=new $n;if(V||rt){let vt=new fe(new We(.42,.045,6,26),rt?Ot:Nt);vt.rotation.x=Math.PI/2,vt.position.y=.04,_t.add(vt)}else _t.add(new fe(gt,mt),new fe(Rt,Dt));_t.position.copy(Ln(W)),_t.scale.setScalar(.01),_t.userData.t=0,s.add(_t),et.push(_t)})}let O=i.domElement,k=null,v=0,B=0,L={w:0,tw:0,look:new R,d:7,a:0,e:.5},G=sd(s,n,{audio:()=>{if(!t.sound())return null;try{return at=at||new(window.AudioContext||window.webkitAudioContext),at.state==="suspended"&&at.resume(),at}catch{return null}},face:t.face||(()=>""),run:(D,W)=>{k?k.up.push({a:k.t,d:D,f:W}):W(1)},shake:D=>{ue=Math.max(ue,D)},filter:D=>{O.style.filter=D}}),Mt=(D,W)=>G.puffs(D,W,"#EADFC6",.6),yt=[0,520,340,150,115,300,190];function T(D,W){if(t.sound())try{at=at||new(window.AudioContext||window.webkitAudioContext),at.state==="suspended"&&at.resume();let V=yt[D.type]*(D.col>0?1.06:.94)*(.94+D.id%8*.017);for(let rt=0;rt<Math.min(9,W/4);rt++){let _t=at.currentTime+rt*.105,vt=at.createOscillator(),J=at.createBiquadFilter(),kt=at.createGain(),jt=V*(.88+Math.random()*.3);vt.type="sawtooth",vt.frequency.setValueAtTime(jt,_t),vt.frequency.linearRampToValueAtTime(jt*(.9+Math.random()*.25),_t+.08),J.type="bandpass",J.frequency.value=500+Math.random()*1100,J.Q.value=2.5,kt.gain.setValueAtTime(1e-4,_t),kt.gain.linearRampToValueAtTime(.16,_t+.015),kt.gain.exponentialRampToValueAtTime(.001,_t+.095),vt.connect(J),J.connect(kt),kt.connect(at.destination),vt.start(_t),vt.stop(_t+.1)}}catch{}}let M=0,H=[],K=null,dt=null,pt=-1,Ut=!1,bt=0,Pt=0,Xt=.98,ne=1,ht=0,pe=null,Zt=null,te=[],Gt=0,Bt=[],ie=[],ue=0,Me=0,Jt=!1,St=6,z=null,Ft=0,It=-1,Yt=new R,Ht=!0,ce=(D,W)=>Bt.push([ht+D,W]),be=(D,W,V,rt)=>{D.anim&&D.anim.kill();let _t={a:D,t:0,dur:W,f:V,end:rt,kill(){this.dead=!0}};D.anim=_t,ie.push(_t)},$t=D=>H[D.id],Ve=D=>D===(Ut?-1:1);function re(D,W,V){!t.talk()&&!V||(z=D,Ft=Math.max(2.1,W.length*.068),D.talk=Math.min(1.3,W.length*.04),l.textContent=W,l.hidden=!1,T(D,W.length),St=11)}function ze(){z=null,l.hidden=!0}function Dn(D){let W=K.L.filter(rt=>rt.dead&&rt.col===D.col).sort((rt,_t)=>rt.dead-_t.dead),V=W.indexOf(D);return new R((-3.7+V*.5)*(Ut?-1:1),-.05,(Ve(D.col)?-4.62:4.62)*(Ut?-1:1))}function Un(D,W){let V=D.dead?Dn(D):Ln(D.sq);return W.seat=!!D.dead,W.goal=V,V}function _o(){for(let D of K.L){let W=$t(D),V=Ut?Math.PI:0;W.ty=D.dead?V+(Ve(D.col)?0:Math.PI):Ve(D.col)?K.turn===D.col&&!Jt||Jt?V:V+Math.PI:V,W.mood=Jt?"calm":D.mood,W.b=D}}this.sync=function(D,W,V,rt){It=-1,B=0,rt=rt||{};let _t=dt===D&&W===pt+1,vt=!H.length||dt!==D;V!==Ut&&(Ut=V,vt&&(Pt=Ut?Math.PI:0)),K=Xc(e,D,W),t.lesson&&K.status!=="mate"&&(K.status=null),dt=D,pt=W,Zt=null,Gt=0,Bt=[],N([]),c.textContent="",Jt=!!D.res&&W===D.moves.length,te=t.legal?t.legal():[],vt&&(H.forEach(At=>s.remove(At.root)),H=K.L.map(At=>{let xt=new po(At.id,At.type,At.col,At.name,t.skin?t.skin(At.col):"firuza");return xt.root.position.copy(Un(At,xt)),xt.size=At.dead?.6:Ri,xt.yaw=Ve(At.col)?Math.PI:0,s.add(xt.root),xt}),H.forEach(At=>{At.picked=!1}),ze()),H.forEach(At=>{At.picked=!1,At.fall=!1});let J=K.ev;E[0].visible=E[1].visible=!!J,J&&(E[0].position.copy(Ln(J.m&127)).y=.006,E[1].position.copy(Ln(J.m>>7&127)).y=.006);let kt=K.L.find(At=>At.type===6&&At.col===K.turn);E[2].visible=K.check,K.check&&(E[2].position.copy(Ln(kt.sq)).y=.008),$i();let jt=t.fx?t.fx():2;M=0,H.forEach(At=>{At.crown&&At.rest()}),_t&&J?J.v&&jt?(K.L.forEach(At=>{let xt=$t(At);At!==J.a&&At!==J.v&&xt.anim&&(xt.anim.kill(),xt.anim=null,xt.root.position.copy(Un(At,xt)),xt.size=At.dead?.6:Ri)}),M=qa(J,jt)):Ya(J):K.L.forEach(At=>{let xt=$t(At),ge=Un(At,xt),on=xt.root.position.clone(),vn=xt.size,hi=At.dead?.6:Ri;xt.type!==At.type&&xt.set(At.type),(on.distanceTo(ge)>.01||vn!==hi||xt.anim)&&be(xt,.38,ti=>{xt.root.position.lerpVectors(on,ge,go(ti)),xt.root.position.y+=Math.sin(ti*Math.PI)*.4,xt.size=mo(vn,hi,ti)})}),k||_o(),J&&(pe=Ln(J.m>>7&127)),_t&&J&&Za(J,kt),!_t&&!vt&&ze(),vt&&!W&&!Jt&&!t.lesson&&ce(.9,()=>re($t(K.L.find(At=>At.type===6&&Ve(At.col))),"Hammamiz tayyormiz. Buyruq bering!")),Jt&&vt&&A()};function Ji(D,W,V){D.sort((rt,_t)=>rt[0]-_t[0]),k={t:0,ev:D,up:W,end:V}}function $i(){if(!k)return;let D=k.end;k=null,v=0,L.tw=0,O.style.filter="",G.clear(),H.forEach(W=>{W.stage=!1,W.root.visible=!0}),D&&D()}let Ki=(D,W,V)=>H.forEach(rt=>{if(V.includes(rt))return;let _t=rt.root.position.clone().sub(D).setY(0),vt=_t.x*Math.sin(W)+_t.z*Math.cos(W),J=Math.abs(_t.x*Math.cos(W)-_t.z*Math.sin(W));vt>.3&&J<1.15+vt*.1&&(rt.root.visible=!1)}),Er=()=>H.forEach(D=>{D.root.visible=!0});function yo(D){let W=0,V=9;for(let rt of[D+1.57,D-1.57,D]){let _t=Math.atan2(Math.sin(rt-Pt-bt),Math.cos(rt-Pt-bt));Math.abs(_t)<Math.abs(V)&&(V=_t,W=_t)}return Pt+bt+id(W,-.75,.75)}function qa(D,W){let V=$t(D.a),rt=$t(D.v),_t=V.root.position.clone(),vt=rt.root.position.clone().setY(0),J=Un(D.a,V),kt=Un(D.v,rt),jt=W>1,At=vt.clone().sub(_t).setY(0);At.lengthSq()<.01&&At.set(0,0,1),At.normalize(),[V,rt].forEach(_e=>{_e.anim&&_e.anim.kill(),_e.anim=null,_e.rest(),_e.stage=jt});let xt=Ri,ge=Math.atan2(At.x,At.z),on=G.DEATH[rt.type],vn=jt?.95:.1,hi=G.ATTACK[V.type],ti=vn+hi.d,Ar=ti+.1,Ja=Ar+on.d,Es=yo(ge),Fi=[],Qi=[],xo=V.c,Zc=Math.min(Math.max(hi.far,rt.type>1&&rt.type<4?.98:.86),Math.max(1,vt.distanceTo(_t))),$a=vt.clone().addScaledVector(At,-Zc),Jc=vt.clone().addScaledVector(At,-Math.max(Zc,1.35));if(V.yaw=V.ty=ge,rt.ty=ge+Math.PI,rt.mood="panic",V.mood="eager",V.size=rt.size=xt,jt&&(G.cutin(V,rt,V.name,rt.name),G.snd("cut"),L.look.copy(vt).setY(.5),L.a=Es,L.e=.52,L.d=7.4,Fi.push([.5,()=>{L.tw=1,Ki(vt,Es,[V,rt])}],[.92,()=>{G.hideCut()}])),V.trail=null,hi.go({a:V,f:_t,near:$a,sp:vt,dir:At,az:Es,S:xt,c:xo,at:(_e,Cn)=>Fi.push([vn+_e,Cn]),run:(_e,Cn,As)=>Qi.push({a:vn+_e,d:Cn,f:As})}),jt){let _e=new R;Qi.push({a:.4,d:ti-.4,f:Cn=>{let As=1-Cn*Cn*Cn*Cn,bd=V.root.visible?V.root.position:$a;_e.copy(bd).sub(vt).multiplyScalar(.5*As);let Sd=_e.length();L.look.copy(vt).setY(.5).add(_e),L.look.y=Math.min(2.2,L.look.y),L.d=7.4+Math.max(Sd*1.55,hi.slash===!1&&V.type===5?1.8*As:0),Cn>=1&&(L.look.copy(vt).setY(.5),L.d=7.4)}})}return Fi.push([ti-.2,()=>{G.lines(1,jt?"rgba(255,255,255,.85)":"rgba(255,255,255,.45)",.5,.5)}]),Fi.push([ti,()=>{for(let _e=0;_e<4;_e++)G.ghost(V,_e,"#fff",0).visible=!1;v=jt?.13:.07,ue=.15,G.snd("hit"),hi.slash!==!1?G.slash(vt,Es,V.id%2?.7:-.7,xo.gold,hi.big?1.6:1):(G.ring(vt.clone().setY(.4),1.7,.35,"#FFFFFF"),G.puffs(vt,8,xo.iris2,.8)),jt&&(O.style.filter="grayscale(1) contrast(4) invert(1)",G.lines(1.2,"rgba(10,10,30,.9)",.5,.5));for(let _e=0;_e<12;_e++)G.P.star.add(vt.clone().setY(.6),new R(Math.random()*6-3,Math.random()*3.4,Math.random()*6-3),{life:.4,size:.06+Math.random()*.1,drag:3,color:_e%2?"#FFFFFF":xo.gold,rot:[-.5,Es,Math.random()*6]})}]),Qi.push({a:Ar,d:.35,f:_e=>{V.root.position.lerpVectors($a,Jc,go(_e))}}),Qi.push({a:ti,d:.1,f:_e=>{rt.tx=-.3*_e,V.tx*=1-_e,V.tz*=1-_e,V.sq+=(1-V.sq)*_e}}),Fi.push([ti+.045,()=>{O.style.filter=""}],[Ar,()=>{G.lines(0),G.flash("rgba(255,255,255,.5)",160),rt.tx=0,t.talk()&&T(rt,14),jt&&G.word(on.word,rt.c.iris2)}]),on.go({v:rt,p:vt,dir:At,az:Es,S:xt,look:L.look,at:(_e,Cn)=>Fi.push([Ar+_e,Cn]),run:(_e,Cn,As)=>Qi.push({a:Ar+_e,d:Cn,f:As})}),D.castle,Qi.push({a:Ja-.55,d:.4,f:_e=>{V.root.position.lerpVectors(Jc,J,_e),V.root.position.y=Math.sin(_e*Math.PI)*.3}}),Fi.push([Ja-.3,()=>{L.tw=0,Er()}]),Ji(Fi,Qi,()=>{V.rest(),rt.rest(),V.root.position.copy(J),V.size=xt,V.joy=.9,D.promo&&(V.set(D.promo),V.rest(),G.puffs(J,16,"#FFE9A8"),V.joy=1.6),rt.root.position.copy(kt),rt.size=.6,rt.mood="calm",G.ring(kt,.5,.4,"#FFFFFF",.12),_o()}),Ja}this.busy=()=>Ht&&!document.hidden&&(!!k||ht<B),this.skip=$i;function Ya(D){let W=$t(D.a),V=Un(D.a,W),rt=W.root.position.clone(),_t=Math.max(Math.abs(V.x-rt.x),Math.abs(V.z-rt.z)),vt=D.v?"cap":"",J=D.promo?1:W.type,kt=J===2?.52:J===4?.3+_t*.06:J===3?.4+_t*.11:J===5?.34+_t*.07:.26+_t*.17,jt=Math.atan2(V.x-rt.x,V.z-rt.z),At=W.ty;if(W.yaw=jt,W.look=V.clone().add(V.clone().sub(rt)),K.L.forEach(xt=>{let ge=$t(xt);ge!==W&&ge.anim&&xt!==D.v&&(ge.anim.kill(),ge.anim=null,ge.root.position.copy(Un(xt,ge)),ge.size=xt.dead?.6:Ri)}),be(W,kt,xt=>{let ge=J===4?xt*xt*(2.2-1.2*xt):go(xt);W.root.position.lerpVectors(rt,V,ge),W.yaw=jt+(J===5?go(xt)*Math.PI*2:0),W.root.position.y=J===2?Math.sin(xt*Math.PI)*1.25:J===4?0:J===3?Math.abs(Math.sin(xt*_t*Math.PI))*.06:J===5?Math.sin(xt*Math.PI)*.22:Math.abs(Math.sin(xt*_t*Math.PI))*.26,W.root.rotation.z=J===3?Math.sin(xt*_t*Math.PI)*.13:0,J===4&&Math.random()<.5&&Mt(W.root.position,1)},()=>{W.root.rotation.z=0,Mt(V,J>1&&J<5?7:3),ue=J===3||J===4?.07:.02,D.v&&(W.joy=1.1),D.promo&&(W.set(D.promo),Mt(V,16),W.joy=1.6)}),D.v){let xt=$t(D.v),ge=xt.root.position.clone(),on=Un(D.v,xt);xt.anim&&xt.anim.kill(),xt.anim=null,xt.mood="panic",ce(kt*.82,()=>{Mt(ge,10),ue=.09,be(xt,.85,vn=>{xt.root.position.lerpVectors(ge,on,vn),xt.root.position.y=Math.sin(vn*Math.PI)*2.3,xt.root.rotation.x=vn*Math.PI*4,xt.size=mo(Ri,.6,vn)},()=>{xt.root.rotation.x=0,xt.mood="calm",Mt(on,4)})})}if(D.castle){let xt=$t(D.castle),ge=xt.root.position.clone(),on=Un(D.castle,xt);ce(.15,()=>be(xt,.5,vn=>{xt.root.position.lerpVectors(ge,on,go(vn)),xt.root.position.y=Math.sin(vn*Math.PI)*.7},()=>{Mt(on,6)}))}}function Za(D,W){let V=$t(D.a),rt=1+M,_t=M?M-.9:0;if(Jt||K.status)return B=ht+1.4+M,ce(M?M+.5:1.1,()=>{(Jt||K.status)&&A()});if(D.promo)return ce(rt,()=>re(V,An("promo",{r:En[D.promo]})));if(D.v){let J=D.v;if(ce(1.5+_t,()=>re($t(J),An("out"))),!K.check){ce(4.2+_t,()=>{Zt||re(V,An(D.a.caps>2?"vet":"cap"))});return}}if(K.check)return ce(D.v?3.6+_t:.8,()=>re($t(W),An("check")));if(D.castle)return ce(rt,()=>re(V,An("castle")));let vt=K.L.filter(J=>!J.dead&&J.mood==="fear"&&J.col===K.turn&&J.type!==6).sort((J,kt)=>kt.type-J.type)[0];if(vt&&vt.foe===D.a)return ce(.9,()=>re($t(vt),An("fear",{f:D.a.name})));Math.random()<.4&&ce(.5,()=>re(V,An("move",{type:V.type})))}function A(){if(k)return ce(.2,A);if(It===pt)return;It=pt;let D=K.status==="mate",W=dt.res?dt.res.win:D?-K.turn:0,V=()=>{K.L.forEach(ge=>{let on=$t(ge);on.mood=W&&ge.col===-W?"sad":"calm",W&&ge.col===W&&(on.joy=5)});let xt=K.L.find(ge=>ge.type===6&&ge.col===(W||1));re($t(xt),An(W?"win":"draw")),B=ht+2.2};ze();let rt=W&&K.L.find(xt=>xt.type===6&&xt.col===-W),_t=t.fx?t.fx():2;if(!W)return V();let vt=$t(rt),J=G.DEATH[6];if(!_t||!D)return vt.fall=!0,vt.kneel=1,V();let kt=Ln(rt.sq),jt=[],At=[];vt.rest(),vt.stage=!0,vt.mood="panic",vt.ty=Pt+bt,L.look.copy(kt).setY(.62),L.a=Pt+bt+.35,L.e=.5,L.d=6.6,L.tw=1,Ki(kt,L.a,[vt]);for(let xt of H)xt!==vt&&(xt.mood="calm");J.go({v:vt,p:kt,dir:new R(0,0,1),az:L.a,S:Ri,look:L.look,at:(xt,ge)=>jt.push([xt+.35,ge]),run:(xt,ge,on)=>At.push({a:xt+.35,d:ge,f:on})}),jt.push([.9,()=>G.word(J.word,"#FFFFFF")],[J.d+.2,()=>{L.tw=0,Er()}]),At.push({a:J.d,d:.6,f(){}}),Ji(jt,At,()=>{let xt=new R(...vt.m.crown[1]);vt.fall=!0,vt.kneel=1,vt.tx=.38,vt.root.add(vt.crown),vt.crown.scale.setScalar(Ri),vt.crown.position.set(.62,.2,xt.z+.6).multiplyScalar(Ri),vt.crown.rotation.z=-1.9,V()})}let Z=(D,W)=>(W.copy(D).project(r),[(W.x+1)/2*n.clientWidth,(1-W.y)/2*n.clientHeight]);function j(D,W){if(k)return $i();if(!K)return;let V=null,rt=1e9,_t=new R,vt=(()=>{let At=Z(_t.set(-.5,0,0),new R),xt=Z(_t.set(.5,0,0),new R);return Math.hypot(At[0]-xt[0],At[1]-xt[1])})(),J=Zt?te.filter(At=>(At&127)===Zt.sq):[],kt=K.L.map(At=>({b:At,s:At.dead?-1:At.sq,v:$t(At).goal.clone().setY(At.dead?.2:.42)}));if(J.forEach(At=>{let xt=At>>7&127;K.at[xt]||kt.push({s:xt,v:Ln(xt).setY(.08)})}),kt.forEach(At=>{let xt=Z(At.v,_t),ge=Math.hypot(xt[0]-D,xt[1]-W)*(At.s<0?1.6:1);ge<rt&&(rt=ge,V=At)}),!V||rt>vt*.8)return tt(null);let jt=J.filter(At=>(At>>7&127)===V.s);if(jt.length)return Q(jt,V.s);if(V.b===Zt)return tt(null);V.b&&tt(V.b)}function tt(D){if(Zt&&($t(Zt).picked=!1),Zt=null,Gt=0,N([]),c.textContent=D?yd(D):"",!D)return;pe=$t(D).goal,St=9;let W=te.filter(V=>(V&127)===D.sq);if(D.dead||!W.length){$t(D).ty=Ut?Math.PI:0,$t(D).nope=.5;return}if(Zt=D,$t(D).picked=!0,N(t.dots()?[...new Set(W.map(V=>V>>7&127))].map(V=>[V,!!K.at[V]]):[]),Math.random()<.3&&D.mood==="eager"){let V=K.L.find(rt=>rt.mood==="fear"&&W.some(_t=>(_t>>7&127)===rt.sq));V&&re($t(D),An("eager",{t:En[V.type]}))}}function Q(D,W){let V=$t(Zt),rt=_t=>{V.picked=!1,N([]),ze(),t.onMove(_t)};if(t.talk()&&Gt!==W){let _t=qc(e,dt,D[0]);if(_t)if(Zt.caps>1)re(V,An("brave"));else return Gt=W,V.nope=.6,pe=Ln(W),N([[W,!0]]),c.textContent="Baribir yurish uchun o\u2018sha katakni yana bosing.",re(V,An("nope",{r:En[_t]}),!0)}if(D.length>1){let _t=Zt.col;t.promo(_t,vt=>rt(D.find(J=>(J>>14&7)===vt)),()=>tt(null))}else rt(D[0])}let Lt=new Map,zt=0,Wt=0;O.addEventListener("pointerdown",D=>{Lt.set(D.pointerId,[D.clientX,D.clientY]),Lt.size===1?zt=0:(zt=99,Wt=0);try{O.setPointerCapture(D.pointerId)}catch{}}),O.addEventListener("pointermove",D=>{let W=Lt.get(D.pointerId);if(!W)return;let V=D.clientX-W[0],rt=D.clientY-W[1];if(Lt.size===1&&(zt+=Math.hypot(V,rt),zt>9&&(bt=Math.max(-.9,Math.min(.9,bt-V*.006)),Xt=Math.max(.5,Math.min(1.5,Xt+rt*.005)))),W[0]=D.clientX,W[1]=D.clientY,Lt.size===2){let _t=[...Lt.values()],vt=Math.hypot(_t[0][0]-_t[1][0],_t[0][1]-_t[1][1]);Wt&&(ne=Math.max(1,Math.min(2.2,ne*vt/Wt))),Wt=vt}}),O.addEventListener("pointerup",D=>{let W=Lt.size===1;if(Lt.delete(D.pointerId),Wt=0,W&&zt<=9){let V=O.getBoundingClientRect();j(D.clientX-V.left,D.clientY-V.top)}}),O.addEventListener("pointercancel",D=>{Lt.delete(D.pointerId),Wt=0}),O.addEventListener("webglcontextlost",D=>{D.preventDefault(),Ht&&n.isConnected&&(Ht=!1,t.lost())}),this.arrow=function(D){if(!D||!K)return;let W=e.sq(D.slice(0,2)),V=e.sq(D.slice(2,4)),rt=K.at[W];tt(null),N([[W,0,1],[V,0,1]]),rt&&(Zt=rt,$t(rt).picked=!0,re($t(rt),An("hint"),!0),c.textContent=`${rt.name} (${En[rt.type]}) ${D.slice(2,4)} katagiga yurmoqchi.`)};let ee=(()=>{let D=new sn;for(let V=0;V<16;V++){let rt=V*Math.PI/8,_t=V%2?.19:.3;D[V?"lineTo":"moveTo"](Math.sin(rt)*_t,Math.cos(rt)*_t)}let W=new In(D,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:1});return W.translate(0,0,-.035),W})(),oe=f("#FFC531");oe.emissive.set("#7A4A00");let Kt=[];this.stars=D=>{let W=Kt.filter(V=>D.includes(V.userData.s));Kt.filter(V=>!W.includes(V)).forEach(V=>{G.ring(V.position,.8,.4,"#FFD75A",0);for(let rt=0;rt<10;rt++)G.P.star.add(V.position,new R(Math.random()*4-2,Math.random()*3,Math.random()*4-2),{life:.5,size:.12,drag:2,color:rt%2?"#FFE27A":"#FFFFFF",rot:[-.5,Pt,0]});G.snd("ding"),s.remove(V)}),Kt=W,D.forEach(V=>{if(!Kt.some(rt=>rt.userData.s===V)){let rt=new fe(ee,oe);rt.position.copy(Ln(V)).setY(.5),rt.userData.s=V,rt.castShadow=!0,s.add(rt),Kt.push(rt)}})},this.tell=(D,W)=>{let V=K&&K.at[D];V&&re($t(V),W,!0)},this.hush=ze,this.back=()=>tt(null),this.pickAt=j,this.where=D=>Z(K.at[D]?Ln(D).setY(.42):Ln(D).setY(.08),new R);let Qt=0,Ce=0,Ze=18;function Ge(D,W,V){r.position.set(Math.sin(W)*Math.cos(V)*D,Math.sin(V)*D,Math.cos(W)*Math.cos(V)*D),r.lookAt(0,.1,0),r.updateMatrixWorld()}let Nn=new R,Pe=new R;function ae(D){if(L.w+=(L.tw-L.w)*Math.min(1,D*7),L.w<.004&&(L.w=L.tw?L.w:0,!L.w))return;let W=L.w;Nn.set(Math.sin(L.a)*Math.cos(L.e),Math.sin(L.e),Math.cos(L.a)*Math.cos(L.e)).multiplyScalar(L.d).add(L.look),r.position.lerp(Nn,W),r.lookAt(Pe.set(0,.1,0).lerp(L.look,W)),r.updateMatrixWorld()}function Ss(){if(Qt=n.clientWidth,Ce=n.clientHeight,!Qt||!Ce)return;i.setSize(Qt,Ce),r.aspect=Qt/Ce,r.updateProjectionMatrix();let D=[[-4.1,0,4.1],[4.1,0,4.1],[-4.1,0,4.9],[-4,1.3,-4],[0,.4,-4.9]];for(Ze=9;Ze<45&&(Ge(Ze,0,Xt),!D.every(W=>(Yt.set(...W).project(r),Math.abs(Yt.x)<.995&&Math.abs(Yt.y)<.96)));Ze+=.25);}function Le(){let D=y.phase!=null?y.phase:t.phase!=null?t.phase:Jt?Me:Math.min(1,pt/90);(t.phase!=null||y.phase!=null)&&(Me=D),Me+=(D-Me)*.02;let W=0;for(;W<2&&Me>Yc[W+1][0];)W++;let V=Yc[W],rt=Yc[W+1],_t=Math.max(0,Math.min(1,(Me-V[0])/(rt[0]-V[0])));h.color.set(V[1]).lerp(Zi(rt[1]),_t),h.intensity=mo(V[2],rt[2],_t),u.color.set(V[3]).lerp(Zi(rt[3]),_t),u.intensity=mo(V[4],rt[4],_t),b.set(y.bg?y.bg[0]:"#2E4468").lerp(Zi(y.bg?y.bg[1]:"#161B45"),Me),y.floor&&(h.intensity*=.64,u.intensity*=.46),P.color.set(V[5]).lerp(Zi(rt[5]),_t).multiplyScalar(y.floorMul||.62),y.glow&&P.color.set("#FFFFFF").multiplyScalar(1.6),h.position.set(...V[6].map((J,kt)=>mo(J,rt[6][kt],_t)));let vt=Math.max(0,(Me-.6)/.4);d.intensity=y.lamp===0?0:vt*14,it.opacity=vt*.8,Y.color.set("#8A5E32").lerp(Zi("#FFC76B"),vt),st.material.color.set("#FFFDF0").lerp(Zi("#FFE066"),vt),U.opacity=.2*(1-vt)}let Wn=0,ws=0,Pi=performance.now();function Ts(D){if(!Ht||!n.isConnected){Ht=!1,Je.disconnect(),i.dispose(),i.forceContextLoss(),at&&at.close();return}requestAnimationFrame(Ts);let W=(D-Pi)/1e3,V=Math.min(.05,Math.max(0,W));if(Pi=D,!K||!Qt)return;ht+=V;let rt=V;if(v>0&&(v-=V,rt=0),k){let J=k,kt=J.t+=rt;for(;k===J&&J.ev.length&&J.ev[0][0]<=kt;)J.ev.shift()[1]();k===J&&(J.up=J.up.filter(jt=>{if(kt<jt.a)return!0;let At=Math.min(1,(kt-jt.a)/jt.d);return jt.f(At,rt),At<1}),!J.up.length&&!J.ev.length&&$i())}G.update(rt,V),W<.5&&++ws>40&&(Wn+=W,ws===100&&(Wn/60>.034&&(o>1?(o=Math.max(1,o*.75),i.setPixelRatio(o),i.setSize(Qt,Ce)):i.shadowMap.enabled&&(i.shadowMap.enabled=!1,h.castShadow=!1)),ws=0,Wn=0));let _t=Bt.filter(J=>J[0]<=ht);Bt=Bt.filter(J=>J[0]>ht),_t.forEach(J=>J[1]()),ie=ie.filter(J=>J.dead?!1:(J.t=Math.min(1,J.t+V/J.dur),J.f(J.t),J.t>=1?(J.a.anim=null,J.dead=!0,J.end&&J.end(),!1):!0)),H.forEach(J=>{J.look=J.anim?J.look:J.mood==="fear"&&J.b.foe&&Math.sin(ht*1.3+J.ph)>-.2?$t(J.b.foe).root.position:z&&z!==J?z.root.position:pe&&Math.sin(ht*.5+J.ph)>-.55?pe:null,J.cam=Pt+bt,J.update(ht,J.stage&&v>0?0:V)}),et.forEach((J,kt)=>{J.userData.t+=V;let jt=Math.min(1,Math.max(0,J.userData.t-kt*.012)/.28);J.scale.setScalar(Math.max(.01,jt*(1+Math.sin(jt*Math.PI)*.35))),J.rotation.z=Math.sin(ht*2.2+kt)*.09}),X.forEach((J,kt)=>{J.position.x+=V*(.35+kt*.1),J.position.x>14&&(J.position.x=-14)});for(let J=0;J<$;J++){let kt=ht*(.16+J%5*.04)+J*2.4,jt=4.8+J%7*.6;ut[J*3]=Math.cos(kt)*jt,ut[J*3+1]=.7+Math.sin(ht*1.6+J)*.4,ut[J*3+2]=Math.sin(kt*1.1)*jt}if(ot.attributes.position.needsUpdate=!0,x.forEach((J,kt)=>{J.rotation.y=Math.sin(ht*1.1+kt)*.22}),Kt.forEach((J,kt)=>{J.rotation.set(-.8,Pt+bt,ht*.9+kt,"YXZ"),J.position.y=.5+Math.sin(ht*2.4+kt)*.06}),Le(),Pt+=((Ut?Math.PI:0)-Pt)*Math.min(1,V*5),ue=Math.max(0,ue-V*.25),Ge(Ze/ne,Pt+bt,Xt),ae(V),r.position.y+=Math.sin(ht*60)*ue,z)if(Ft-=V,Ft<=0)ze();else{let J=Z(Yt.copy(z.root.position).setY(z.root.position.y+z.m.h*z.size+.12),Yt),kt=l.offsetWidth,jt=l.offsetHeight,At=Math.max(8,Math.min(Qt-kt-8,J[0]-kt/2)),xt=Math.max(6,J[1]-jt-10);l.style.transform=`translate(${At}px,${xt}px)`,l.style.setProperty("--tx",Math.max(14,Math.min(kt-14,J[0]-At))+"px")}else if(!Jt&&!k&&!document.hidden&&(St-=V)<0){St=13;let J=K.L.filter(jt=>!jt.dead&&jt.col===K.turn&&["sleep","fear","calm"].includes(jt.mood)&&jt.type!==6),kt=J[Math.floor(Math.random()*J.length)];kt&&re($t(kt),An(kt.mood==="calm"?"calm":kt.mood,{f:kt.foe&&kt.foe.name}))}i.render(s,r)}let Je=new ResizeObserver(Ss);Je.observe(n),Ss(),requestAnimationFrame(Ts),this.where2=()=>k&&k.t,this.debug={get acts(){return H},get seq(){return k},get cine(){return L},get st(){return K},get calls(){return i.info.render},get pr(){return o},set phase(D){Me=D}}}bs.ok=()=>{try{let n=document.createElement("canvas"),t=n.getContext("webgl2")||n.getContext("webgl");if(!t)return!1;let e=t.getExtension("WEBGL_lose_context");return e&&e.loseContext(),!0}catch{return!1}};bs.danger=qc;bs.skins=Object.keys(fo);bs.sets=Object.keys(Sn);bs.portrait=(n,t,e,i,s,r)=>{let a=new or({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),o=new hs,l=new an(24,e/i,.1,50),c=new lo("#FFF3E0",2.35);a.setSize(e,i),Sn[r]&&(o.environment=Md(a),c.intensity=1.7),c.position.set(-3,5,5),o.add(c,new ao("#DDE6FF","#8A7A9A",Sn[r]?.65:1.7));let h=(d,f,g,x,m,p)=>{let y=new po(3,d,f,"",r||"firuza");y.root.position.set(g,0,x),y.yaw=y.ty=m,y.stage=y.pose=!0,y.mood=p||"calm",y.blink=9;for(let _=0;_<30;_++)y.update(.4,.05);return o.add(y.root),y};if(s==="set")[[2,1,-.72,.1,.1],[5,1,.02,-.3,.1],[4,-1,.8,-.05,-.25]].forEach(d=>h(...d)),l.position.set(0,1.35,4.7),l.lookAt(0,.6,0);else if(s==="six")[1,4,2,3,5,6].forEach((d,f)=>h(d,t,-2.35+f*.94,0,f<3?.25:-.25)),l.position.set(0,1.4,4.4),l.lookAt(0,.62,0);else if(s==="trio")[[5,t,-.02,-.1,.1],[1,t,-.62,.35,.3],[2,t,.68,.2,-.4]].forEach(d=>h(...d)),l.position.set(0,1.25,4.6),l.lookAt(0,.66,0);else if(s)[[6,1,-.42,0,.12],[5,-1,.48,-.05,-.15],[3,1,-1.22,.2,.3],[2,-1,1.22,.25,-.45],[4,-1,1.95,-.25,-.4],[4,1,-1.98,-.3,.4],[1,1,-.62,.85,.15],[1,-1,.62,.85,-.2]].forEach(d=>h(...d,d[0]===1?"eager":"calm")),l.position.set(0,1.3,5.55),l.lookAt(0,.7,0);else if(Sn[r]){let d=h(n,t,0,0,n===2?0:t>0?.3:-.3),f=d.m.h;l.position.set(0,f*.5+.34,.95+f*1.95),l.lookAt(0,f*.5+.01,0)}else{let d=h(n,t,0,0,t>0?.38:-.38,"calm"),f=n===6?1.02:d.m.eye[1]-.02,g=n===4?2.9:n===3?2.6:2.25;l.position.set(0,f+.16,g),l.lookAt(0,f,0)}a.render(o,l);let u=a.domElement.toDataURL("image/webp",.9);return a.dispose(),a.forceContextLoss(),u};bs.chronicle=(n,t)=>xd(Xc(ChessCore(),n,n.moves.length).L,t);window.Living=bs;})();
