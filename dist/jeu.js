(()=>{var ym=Object.defineProperty;var bn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var du=(i,e)=>{for(var t in e)ym(i,t,{get:e[t],enumerable:!0})};function po(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function _m(i,e){return(i%e+e)%e}function pu(i,e,t){return(1-t)*i+t*e}function Na(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function On(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function lh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=qa("canvas");return i.style.display="block",i}function xs(i){i in hd||(hd[i]=!0,console.warn(i))}function _f(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Mf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Mm(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=Js(r.r),r.g=Js(r.g),r.b=Js(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===or?Ga:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}function er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function xu(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ts.fromArray(i,s);let o=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Iu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Nm(i,e,t,n,r,s,a,o){let l;if(e.side===Ln?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===gi,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jo);return c<t.near||c>t.far?null:{distance:c,point:Jo.clone(),object:i}}function Ko(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Xo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,$o);let u=Nm(i,e,t,n,Xo,Yo,$o,Ed);if(u){let h=new N;Pr.getBarycoord(Ed,Xo,Yo,$o,h),r&&(u.uv=Pr.getInterpolatedAttribute(r,o,l,c,h,new Je)),s&&(u.uv1=Pr.getInterpolatedAttribute(s,o,l,c,h,new Je)),a&&(u.normal=Pr.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Pr.getNormal(Xo,Yo,$o,d.normal),u.face=d,u.barycoord=h}return u}function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let r in n)e[r]=n[r]}return e}function Um(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}function el(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dh(i,e,t,n){let r=Jm(n);switch(t){case Qu:return i*e;case th:return i*e;case nh:return i*e*2;case ia:return i*e/r.components*r.byteLength;case zl:return i*e/r.components*r.byteLength;case ih:return i*e*2/r.components*r.byteLength;case Bl:return i*e*2/r.components*r.byteLength;case eh:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case Hl:return i*e*4/r.components*r.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case Xl:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fo:case cc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rh:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jm(i){switch(i){case Ni:case Ju:return{byteLength:1,components:1};case na:case Ku:case zr:return{byteLength:2,components:1};case kl:case Ol:return{byteLength:2,components:4};case Ui:case Fl:case xi:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Dd,qu,Nd,ao,Ud,Di,gi,Ln,Xt,sr,as,Xu,Yu,$u,Fd,Lr,kd,Od,zd,Bd,Hd,Vd,Gd,Wd,nl,il,qd,Xd,Yd,$d,Zd,Jd,Kd,jd,Qd,El,Tl,Al,os,Rl,Cl,Pl,Il,Ll,ef,tf,ar,nf,rf,sf,af,of,lf,cf,Zu,ps,ms,Dl,Nl,oo,ls,Ir,rl,an,uf,gs,In,Ul,Or,Ni,Ju,Ku,na,Fl,Ui,xi,zr,kl,Ol,vs,ju,Qu,eh,zn,th,nh,ss,cs,ia,zl,ih,Bl,Hl,lo,co,uo,ho,Vl,Gl,Wl,ql,Xl,Yl,$l,Zl,Jl,Kl,jl,Ql,ec,tc,nc,ic,rc,sc,ac,oc,lc,fo,cc,uc,rh,hc,dc,fc,Va,sl,tl,ku,Ou,zu,hf,pc,sh,df,or,wn,tr,Ga,_t,rs,Bu,ff,pf,mf,ah,gf,vf,xf,bf,Hu,oh,Pi,Wa,nr,_n,fu,al,Je,qe,mu,hd,dd,fd,ht,ks,ol,wm,Xa,Sm,Sn,dt,ll,Yn,us,cl,ir,N,vu,pd,Ii,Zi,fi,Fo,Os,zs,Bs,Sr,Er,es,Ua,ko,Oo,ts,Em,Fa,bu,Dr,Ji,yu,zo,Tr,_u,Bo,Mu,ul,Ct,Hs,pi,Tm,Am,Ar,Ho,qn,md,gd,vi,Ya,Rm,vd,Vs,Ki,Vo,ka,Cm,Pm,xd,bd,yd,_d,Im,Gs,wu,pn,mi,ji,Su,Qi,Ws,qs,Md,Eu,Tu,Au,Ru,Cu,Pu,Pr,Sf,Rr,Go,ye,Mn,Lm,Nr,$n,Kt,Wo,Ht,$a,Za,mt,Dm,ri,Lu,Xs,Xn,Oa,fn,on,wd,ns,qo,Sd,Xo,Yo,$o,Du,Zo,Ed,Jo,et,Ks,Ef,Fm,km,qt,Ja,Cr,Td,Ad,sn,Ys,$s,hl,Ka,dl,ja,rr,js,Ur,Zs,Rd,jo,Cd,Om,za,Ba,Qa,Nu,zm,Bm,Ci,is,Qo,Qs,jt,hs,eo,mn,to,no,Zn,ea,fl,ds,pl,ml,gl,si,Fr,vl,xl,bl,io,kr,yl,_l,Tf,Ml,ta,ro,Uu,Pd,Id,wl,Ld,Ha,Fu,Vu,Li,fs,Gu,so,Sl,uh,Vm,hh,Gm,Wm,qm,Xm,Ym,$m,Zm,Wu,Lt,I1,fh=bn(()=>{Dd=0,qu=1,Nd=2,ao=1,Ud=2,Di=3,gi=0,Ln=1,Xt=2,sr=0,as=1,Xu=2,Yu=3,$u=4,Fd=5,Lr=100,kd=101,Od=102,zd=103,Bd=104,Hd=200,Vd=201,Gd=202,Wd=203,nl=204,il=205,qd=206,Xd=207,Yd=208,$d=209,Zd=210,Jd=211,Kd=212,jd=213,Qd=214,El=0,Tl=1,Al=2,os=3,Rl=4,Cl=5,Pl=6,Il=7,Ll=0,ef=1,tf=2,ar=0,nf=1,rf=2,sf=3,af=4,of=5,lf=6,cf=7,Zu=300,ps=301,ms=302,Dl=303,Nl=304,oo=306,ls=1e3,Ir=1001,rl=1002,an=1003,uf=1004,gs=1005,In=1006,Ul=1007,Or=1008,Ni=1009,Ju=1010,Ku=1011,na=1012,Fl=1013,Ui=1014,xi=1015,zr=1016,kl=1017,Ol=1018,vs=1020,ju=35902,Qu=1021,eh=1022,zn=1023,th=1024,nh=1025,ss=1026,cs=1027,ia=1028,zl=1029,ih=1030,Bl=1031,Hl=1033,lo=33776,co=33777,uo=33778,ho=33779,Vl=35840,Gl=35841,Wl=35842,ql=35843,Xl=36196,Yl=37492,$l=37496,Zl=37808,Jl=37809,Kl=37810,jl=37811,Ql=37812,ec=37813,tc=37814,nc=37815,ic=37816,rc=37817,sc=37818,ac=37819,oc=37820,lc=37821,fo=36492,cc=36494,uc=36495,rh=36283,hc=36284,dc=36285,fc=36286,Va=2300,sl=2301,tl=2302,ku=2400,Ou=2401,zu=2402,hf=3200,pc=3201,sh=0,df=1,or="",wn="srgb",tr="srgb-linear",Ga="linear",_t="srgb",rs=7680,Bu=519,ff=512,pf=513,mf=514,ah=515,gf=516,vf=517,xf=518,bf=519,Hu=35044,oh="300 es",Pi=2e3,Wa=2001,nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=Math.PI/180,al=180/Math.PI;Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=r[0],g=r[3],p=r[6],S=r[1],b=r[4],M=r[7],R=r[2],C=r[5],P=r[8];return s[0]=a*v+o*S+l*R,s[3]=a*g+o*b+l*C,s[6]=a*p+o*M+l*P,s[1]=c*v+u*S+h*R,s[4]=c*g+u*b+h*C,s[7]=c*p+u*M+h*P,s[2]=d*v+f*S+m*R,s[5]=d*g+f*b+m*C,s[8]=d*p+f*M+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,m=t*h+n*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mu.makeScale(e,t)),this}rotate(e){return this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mu=new qe;hd={};dd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht=Mm();ol=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ks===void 0&&(ks=qa("canvas")),ks.width=e.width,ks.height=e.height;let n=ks.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=er(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(er(t[n]/255)*255):t[n]=er(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,Xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(gu(r[a].image)):s.push(gu(r[a]))}else s=gu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Sm=0,Sn=class i extends nr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ir,r=Ir,s=In,a=Or,o=zn,l=Ni,c=i.DEFAULT_ANISOTROPY,u=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=po(),this.name="",this.source=new Xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Zu;Sn.DEFAULT_ANISOTROPY=1;dt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,R=(p+1)/2,C=(u+d)/4,P=(h+v)/4,T=(m+g)/4;return b>M&&b>R?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=P/n):M>R?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=C/r,s=T/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=P/s,r=T/s),this.set(n,r,s,t),this}let S=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Sn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Xa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},us=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cl=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==m){let g=1-o,p=l*d+c*f+u*m+h*v,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),C=Math.atan2(R,p*S);g=Math.sin(g*C)/R,o=Math.sin(o*C)/R}let M=o*S;if(l=l*g+d*M,c=c*g+f*M,u=u*g+m*M,h=h*g+v*M,g===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-o*f,e[t+2]=c*m+u*f+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vu.copy(this).projectOnVector(e),this.sub(vu)}reflect(e){return this.sub(vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new N,pd=new ir,Ii=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),ko.subVectors(this.max,Ua),Os.subVectors(e.a,Ua),zs.subVectors(e.b,Ua),Bs.subVectors(e.c,Ua),Sr.subVectors(zs,Os),Er.subVectors(Bs,zs),es.subVectors(Os,Bs);let t=[0,-Sr.z,Sr.y,0,-Er.z,Er.y,0,-es.z,es.y,Sr.z,0,-Sr.x,Er.z,0,-Er.x,es.z,0,-es.x,-Sr.y,Sr.x,0,-Er.y,Er.x,0,-es.y,es.x,0];return!xu(t,Os,zs,Bs,ko)||(t=[1,0,0,0,1,0,0,0,1],!xu(t,Os,zs,Bs,ko))?!1:(Oo.crossVectors(Sr,Er),t=[Oo.x,Oo.y,Oo.z],xu(t,Os,zs,Bs,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,Fo=new Ii,Os=new N,zs=new N,Bs=new N,Sr=new N,Er=new N,es=new N,Ua=new N,ko=new N,Oo=new N,ts=new N;Em=new Ii,Fa=new N,bu=new N,Dr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Fa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(bu)),this.expandByPoint(Fa.copy(e.center).sub(bu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ji=new N,yu=new N,zo=new N,Tr=new N,_u=new N,Bo=new N,Mu=new N,ul=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yu.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(yu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(zo),o=Tr.dot(this.direction),l=-Tr.dot(zo),c=Tr.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(yu).addScaledVector(zo,d),f}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),r=Ji.dot(Ji)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,r,s){_u.subVectors(t,e),Bo.subVectors(n,e),Mu.crossVectors(_u,Bo);let a=this.direction.dot(Mu),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tr.subVectors(this.origin,e);let l=o*this.direction.dot(Bo.crossVectors(Tr,Bo));if(l<0)return null;let c=o*this.direction.dot(_u.cross(Tr));if(c<0||l+c>a)return null;let u=-o*Tr.dot(Mu);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class i{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,m,v,g)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tm,e,Am)}lookAt(e,t,n){let r=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ar.crossVectors(n,qn),Ar.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ar.crossVectors(n,qn)),Ar.normalize(),Ho.crossVectors(qn,Ar),r[0]=Ar.x,r[4]=Ho.x,r[8]=qn.x,r[1]=Ar.y,r[5]=Ho.y,r[9]=qn.y,r[2]=Ar.z,r[6]=Ho.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],b=n[7],M=n[11],R=n[15],C=r[0],P=r[4],T=r[8],x=r[12],_=r[1],I=r[5],U=r[9],B=r[13],q=r[2],$=r[6],k=r[10],K=r[14],H=r[3],ne=r[7],j=r[11],Z=r[15];return s[0]=a*C+o*_+l*q+c*H,s[4]=a*P+o*I+l*$+c*ne,s[8]=a*T+o*U+l*k+c*j,s[12]=a*x+o*B+l*K+c*Z,s[1]=u*C+h*_+d*q+f*H,s[5]=u*P+h*I+d*$+f*ne,s[9]=u*T+h*U+d*k+f*j,s[13]=u*x+h*B+d*K+f*Z,s[2]=m*C+v*_+g*q+p*H,s[6]=m*P+v*I+g*$+p*ne,s[10]=m*T+v*U+g*k+p*j,s[14]=m*x+v*B+g*K+p*Z,s[3]=S*C+b*_+M*q+R*H,s[7]=S*P+b*I+M*$+R*ne,s[11]=S*T+b*U+M*k+R*j,s[15]=S*x+b*B+M*K+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*h-r*c*h-s*o*d+n*c*d+r*o*f-n*l*f)+v*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*u-s*l*u)+g*(+t*c*h-t*o*f-s*a*h+n*a*f+s*o*u-n*c*u)+p*(-r*o*u-t*l*h+t*o*d+r*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],S=h*g*c-v*d*c+v*l*f-o*g*f-h*l*p+o*d*p,b=m*d*c-u*g*c-m*l*f+a*g*f+u*l*p-a*d*p,M=u*v*c-m*h*c+m*o*f-a*v*f-u*o*p+a*h*p,R=m*h*l-u*v*l-m*o*d+a*v*d+u*o*g-a*h*g,C=t*S+n*b+r*M+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=S*P,e[1]=(v*d*s-h*g*s-v*r*f+n*g*f+h*r*p-n*d*p)*P,e[2]=(o*g*s-v*l*s+v*r*c-n*g*c-o*r*p+n*l*p)*P,e[3]=(h*l*s-o*d*s-h*r*c+n*d*c+o*r*f-n*l*f)*P,e[4]=b*P,e[5]=(u*g*s-m*d*s+m*r*f-t*g*f-u*r*p+t*d*p)*P,e[6]=(m*l*s-a*g*s-m*r*c+t*g*c+a*r*p-t*l*p)*P,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*f+t*l*f)*P,e[8]=M*P,e[9]=(m*h*s-u*v*s-m*n*f+t*v*f+u*n*p-t*h*p)*P,e[10]=(a*v*s-m*o*s+m*n*c-t*v*c-a*n*p+t*o*p)*P,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*f-t*o*f)*P,e[12]=R*P,e[13]=(u*v*r-m*h*r+m*n*d-t*v*d-u*n*g+t*h*g)*P,e[14]=(m*o*r-a*v*r-m*n*l+t*v*l+a*n*g-t*o*g)*P,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,m=s*h,v=a*u,g=a*h,p=o*h,S=l*c,b=l*u,M=l*h,R=n.x,C=n.y,P=n.z;return r[0]=(1-(v+p))*R,r[1]=(f+M)*R,r[2]=(m-b)*R,r[3]=0,r[4]=(f-M)*C,r[5]=(1-(d+p))*C,r[6]=(g+S)*C,r[7]=0,r[8]=(m+b)*P,r[9]=(g-S)*P,r[10]=(1-(d+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Hs.set(r[0],r[1],r[2]).length(),a=Hs.set(r[4],r[5],r[6]).length(),o=Hs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pi.copy(this);let c=1/s,u=1/a,h=1/o;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Pi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),f,m;if(o===Pi)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Wa)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Pi){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(a-s),d=(t+e)*c,f=(n+r)*u,m,v;if(o===Pi)m=(a+s)*h,v=-2*h;else if(o===Wa)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new N,pi=new Ct,Tm=new N(0,0,0),Am=new N(1,1,1),Ar=new N,Ho=new N,qn=new N,md=new Ct,gd=new ir,vi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";Ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,vd=new N,Vs=new ir,Ki=new Ct,Vo=new N,ka=new N,Cm=new N,Pm=new ir,xd=new N(1,0,0),bd=new N(0,1,0),yd=new N(0,0,1),_d={type:"added"},Im={type:"removed"},Gs={type:"childadded",child:null},wu={type:"childremoved",child:null},pn=class i extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new vi,n=new ir,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new qe}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ka,Vo,this.up):Ki.lookAt(Vo,ka,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(Ki),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ka,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new N(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;mi=new N,ji=new N,Su=new N,Qi=new N,Ws=new N,qs=new N,Md=new N,Eu=new N,Tu=new N,Au=new N,Ru=new dt,Cu=new dt,Pu=new dt,Pr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){mi.subVectors(r,t),ji.subVectors(n,t),Su.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(ji),l=mi.dot(Su),c=ji.dot(ji),u=ji.dot(Su),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ru.setScalar(0),Cu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,n),Pu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ru,s.x),a.addScaledVector(Cu,s.y),a.addScaledVector(Pu,s.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),ji.subVectors(e,t),mi.cross(ji).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),mi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ws.subVectors(r,n),qs.subVectors(s,n),Eu.subVectors(e,n);let l=Ws.dot(Eu),c=qs.dot(Eu);if(l<=0&&c<=0)return t.copy(n);Tu.subVectors(e,r);let u=Ws.dot(Tu),h=qs.dot(Tu);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ws,a);Au.subVectors(e,s);let f=Ws.dot(Au),m=qs.dot(Au);if(m>=0&&f<=m)return t.copy(s);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(qs,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Md.subVectors(s,r),o=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(Md,o);let p=1/(g+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(Ws,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Go={h:0,s:0,l:0};ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=_m(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Iu(a,s,e+1/3),this.g=Iu(a,s,e),this.b=Iu(a,s,e-1/3)}return ht.toWorkingColorSpace(this,r),this}setStyle(e,t=wn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=Sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return ht.fromWorkingColorSpace(Mn.copy(this),e),Math.round(tt(Mn.r*255,0,255))*65536+Math.round(tt(Mn.g*255,0,255))*256+Math.round(tt(Mn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,s=Mn.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=wn){ht.fromWorkingColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Go);let n=pu(Rr.h,Go.h,t),r=pu(Rr.s,Go.s,t),s=pu(Rr.l,Go.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ye;ye.NAMES=Sf;Lm=0,Nr=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=po(),this.name="",this.type="Material",this.blending=as,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nl&&(n.blendSrc=this.blendSrc),this.blendDst!==il&&(n.blendDst=this.blendDst),this.blendEquation!==Lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$n=class extends Nr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kt=new N,Wo=new Je,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Na(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=On(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Na(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Na(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Na(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Na(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),n=On(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),n=On(n,this.array),r=On(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),n=On(n,this.array),r=On(r,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hu&&(e.usage=this.usage),e}},$a=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Za=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mt=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,ri=new Ct,Lu=new pn,Xs=new N,Xn=new Ii,Oa=new Ii,fn=new N,on=class i extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?Za:$a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Xn.min,Oa.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,Oa.max),Xn.expandByPoint(fn)):(Xn.expandByPoint(Oa.min),Xn.expandByPoint(Oa.max))}Xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(fn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),fn.add(Xs)),r=Math.max(r,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new N,l[T]=new N;let c=new N,u=new N,h=new N,d=new Je,f=new Je,m=new Je,v=new N,g=new N;function p(T,x,_){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,x),m.fromBufferAttribute(s,_),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(I),o[T].add(v),o[x].add(v),o[_].add(v),l[T].add(g),l[x].add(g),l[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,x=S.length;T<x;++T){let _=S[T],I=_.start,U=_.count;for(let B=I,q=I+U;B<q;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new N,M=new N,R=new N,C=new N;function P(T){R.fromBufferAttribute(r,T),C.copy(R);let x=o[T];b.copy(x),b.sub(R.multiplyScalar(R.dot(x))).normalize(),M.crossVectors(C,x);let I=M.dot(l[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,I)}for(let T=0,x=S.length;T<x;++T){let _=S[T],I=_.start,U=_.count;for(let B=I,q=I+U;B<q;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Ht(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wd=new Ct,ns=new ul,qo=new Dr,Sd=new N,Xo=new N,Yo=new N,$o=new N,Du=new N,Zo=new N,Ed=new N,Jo=new N,et=class extends pn{constructor(e=new on,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Zo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Du.fromBufferAttribute(h,e),a?Zo.addScaledVector(Du,u):Zo.addScaledVector(Du.sub(t),u))}t.add(Zo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(qo.containsPoint(ns.origin)===!1&&(ns.intersectSphere(qo,Sd)===null||ns.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(wd.copy(s).invert(),ns.copy(e.ray).applyMatrix4(wd),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,R=b;M<R;M+=3){let C=o.getX(M),P=o.getX(M+1),T=o.getX(M+2);r=Ko(this,p,e,n,c,u,h,C,P,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let S=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);r=Ko(this,a,e,n,c,u,h,S,b,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,R=b;M<R;M+=3){let C=M,P=M+1,T=M+2;r=Ko(this,p,e,n,c,u,h,C,P,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let S=g,b=g+1,M=g+2;r=Ko(this,a,e,n,c,u,h,S,b,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Ks=class i extends on{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function m(v,g,p,S,b,M,R,C,P,T,x){let _=M/P,I=R/T,U=M/2,B=R/2,q=C/2,$=P+1,k=T+1,K=0,H=0,ne=new N;for(let j=0;j<k;j++){let Z=j*I-B;for(let se=0;se<$;se++){let ae=se*_-U;ne[v]=ae*S,ne[g]=Z*b,ne[p]=q,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[g]=0,ne[p]=C>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(se/P),h.push(1-j/T),K+=1}}for(let j=0;j<T;j++)for(let Z=0;Z<P;Z++){let se=d+Z+$*j,ae=d+Z+$*(j+1),Y=d+(Z+1)+$*(j+1),oe=d+(Z+1)+$*j;l.push(se,ae,oe),l.push(ae,Y,oe),H+=6}o.addGroup(f,H,x),f+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ef={clone:bs,merge:En},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Nr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ja=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cr=new N,Td=new Je,Ad=new Je,sn=class extends Ja{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=al*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return al*2*Math.atan(Math.tan(fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ad),t.subVectors(Ad,Td)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,$s=1,hl=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sn(Ys,$s,e,t);r.layers=this.layers,this.add(r);let s=new sn(Ys,$s,e,t);s.layers=this.layers,this.add(s);let a=new sn(Ys,$s,e,t);a.layers=this.layers,this.add(a);let o=new sn(Ys,$s,e,t);o.layers=this.layers,this.add(o);let l=new sn(Ys,$s,e,t);l.layers=this.layers,this.add(l);let c=new sn(Ys,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ka=class extends Sn{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ka(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ks(5,5,5),s=new qt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:sr});s.uniforms.tEquirect.value=t;let a=new et(r,s),o=t.minFilter;return t.minFilter===Or&&(t.minFilter=In),new hl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ja=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},js=class extends Sn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=an,u=an,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ur=class extends Ht{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Ct,Rd=new Ct,jo=[],Cd=new Ii,Om=new Ct,za=new et,Ba=new Dr,Qa=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Cd.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Ba.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),e.ray.intersectsSphere(Ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zs),Rd.multiplyMatrices(n,Zs),za.matrixWorld=Rd,za.raycast(e,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=s,l.object=this,t.push(l)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(r*this.count),r,this.count,ia,xi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Nu=new N,zm=new N,Bm=new qe,Ci=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nu.subVectors(n,t).cross(zm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bm.getNormalMatrix(e),r=this.coplanarPoint(Nu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new Dr,Qo=new N,Qs=class{constructor(e=new Ci,t=new Ci,n=new Ci,r=new Ci,s=new Ci,a=new Ci){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pi){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],m=r[9],v=r[10],g=r[11],p=r[12],S=r[13],b=r[14],M=r[15];if(n[0].setComponents(l-s,d-c,g-f,M-p).normalize(),n[1].setComponents(l+s,d+c,g+f,M+p).normalize(),n[2].setComponents(l+a,d+u,g+m,M+S).normalize(),n[3].setComponents(l-a,d-u,g-m,M-S).normalize(),n[4].setComponents(l-o,d-h,g-v,M-b).normalize(),t===Pi)n[5].setComponents(l+o,d+h,g+v,M+b).normalize();else if(t===Wa)n[5].setComponents(o,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Qo.x=r.normal.x>0?e.max.x:e.min.x,Qo.y=r.normal.y>0?e.max.y:e.min.y,Qo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hs=class extends Sn{constructor(e,t,n,r,s,a,o,l,c,u=ss){if(u!==ss&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ss&&(n=Ui),n===void 0&&u===cs&&(n=vs),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:an,this.minFilter=l!==void 0?l:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eo=class i extends on{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new N,u=new Je;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mn=class i extends on{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let S=p*d-a;for(let b=0;b<c;b++){let M=b*h-s;m.push(M,-S,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let b=S+c*p,M=S+c*(p+1),R=S+1+c*(p+1),C=S+1+c*p;f.push(b,M,C),f.push(M,R,C)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},to=class i extends on{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new N,m=new Je;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let p=s+g/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let v=0;v<r;v++){let g=v*(n+1);for(let p=0;p<n;p++){let S=p+g,b=S,M=S+n+1,R=S+n+2,C=S+1;o.push(b,M,C),o.push(M,R,C)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},no=class i extends on{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new N,h=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=r;m++){let v=m/r*s,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,S=(r+1)*f+m;a.push(v,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Zn=class extends Nr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ea=class extends Nr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends Nr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ds=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends ds{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:s=e,o=2*t-n;break;case zu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:a=e,l=2*n-t;break;case zu:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,S=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*v+.5*m,M=f*g-f*v;for(let R=0;R!==o;++R)s[R]=p*a[u+R]+S*a[c+R]+b*a[l+R]+M*a[h+R];return s}},ml=class extends ds{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},gl=class extends ds{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=el(t,this.TimeBufferType),this.values=el(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:el(e.times,Array),values:el(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Hm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=sl;Fr=class extends si{constructor(e,t,n){super(e,t,n)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Va;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;vl=class extends si{};vl.prototype.ValueTypeName="color";xl=class extends si{};xl.prototype.ValueTypeName="number";bl=class extends ds{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)ir.slerpFlat(s,0,a,c-o,a,c,l);return s}},io=class extends si{InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;kr=class extends si{constructor(e,t,n){super(e,t,n)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Va;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;yl=class extends si{};yl.prototype.ValueTypeName="vector";_l=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Tf=new _l,Ml=class{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";ta=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uu=new Ct,Pd=new N,Id=new N,wl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),Uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ld=new Ct,Ha=new N,Fu=new N,Vu=class extends wl{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ha.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ha),Fu.copy(n.position),Fu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fu),n.updateMatrixWorld(),r.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},Li=class extends ta{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Vu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fs=class extends Ja{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gu=class extends wl{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},uh="\\[\\]\\.:\\/",Vm=new RegExp("["+uh+"]","g"),hh="[^"+uh+"]",Gm="[^"+uh.replace("\\.","")+"]",Wm=/((?:WC+[\/:])*)/.source.replace("WC",hh),qm=/(WCOD+)?/.source.replace("WCOD",Gm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Ym=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),$m=new RegExp("^"+Wm+qm+Xm+Ym+"$"),Zm=["material","materials","bones","map"],Wu=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vm,"")}static parseTrackName(e){let t=$m.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Zm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Wu;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];I1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171")});function Jf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function jm(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}function Dv(i,e,t,n,r,s,a){let o=new ye(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function v(b){let M=!1,R=m(b);R===null?p(o,l):R&&R.isColor&&(p(R,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let R=m(M);R&&(R.isCubeTexture||R.mapping===oo)?(u===void 0&&(u=new et(new Ks(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:bs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ys.copy(M.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(ys)),u.material.toneMapped=ht.getTransfer(R.colorSpace)!==_t,(h!==R||d!==R.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new et(new mn(2,2),new qt({name:"BackgroundMaterial",uniforms:bs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ht.getTransfer(R.colorSpace)!==_t,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(mc,ch(i)),n.buffers.color.setClear(mc.r,mc.g,mc.b,M,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:g,dispose:S}}function Nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(_,I,U,B,q){let $=!1,k=h(B,U,I);s!==k&&(s=k,c(s.object)),$=f(_,B,U,q),$&&m(_,B,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(_,I,U,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,U){let B=U.wireframe===!0,q=n[_.id];q===void 0&&(q={},n[_.id]=q);let $=q[I.id];$===void 0&&($={},q[I.id]=$);let k=$[B];return k===void 0&&(k=d(l()),$[B]=k),k}function d(_){let I=[],U=[],B=[];for(let q=0;q<t;q++)I[q]=0,U[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,I,U,B){let q=s.attributes,$=I.attributes,k=0,K=U.getAttributes();for(let H in K)if(K[H].location>=0){let j=q[H],Z=$[H];if(Z===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),j===void 0||j.attribute!==Z||Z&&j.data!==Z.data)return!0;k++}return s.attributesNum!==k||s.index!==B}function m(_,I,U,B){let q={},$=I.attributes,k=0,K=U.getAttributes();for(let H in K)if(K[H].location>=0){let j=$[H];j===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(j=_.instanceColor));let Z={};Z.attribute=j,j&&j.data&&(Z.data=j.data),q[H]=Z,k++}s.attributes=q,s.attributesNum=k,s.index=B}function v(){let _=s.newAttributes;for(let I=0,U=_.length;I<U;I++)_[I]=0}function g(_){p(_,0)}function p(_,I){let U=s.newAttributes,B=s.enabledAttributes,q=s.attributeDivisors;U[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),q[_]!==I&&(i.vertexAttribDivisor(_,I),q[_]=I)}function S(){let _=s.newAttributes,I=s.enabledAttributes;for(let U=0,B=I.length;U<B;U++)I[U]!==_[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function b(_,I,U,B,q,$,k){k===!0?i.vertexAttribIPointer(_,I,U,q,$):i.vertexAttribPointer(_,I,U,B,q,$)}function M(_,I,U,B){v();let q=B.attributes,$=U.getAttributes(),k=I.defaultAttributeValues;for(let K in $){let H=$[K];if(H.location>=0){let ne=q[K];if(ne===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){let j=ne.normalized,Z=ne.itemSize,se=e.get(ne);if(se===void 0)continue;let ae=se.buffer,Y=se.type,oe=se.bytesPerElement,_e=Y===i.INT||Y===i.UNSIGNED_INT||ne.gpuType===Fl;if(ne.isInterleavedBufferAttribute){let he=ne.data,Ne=he.stride,Fe=ne.offset;if(he.isInstancedInterleavedBuffer){for(let He=0;He<H.locationSize;He++)p(H.location+He,he.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let He=0;He<H.locationSize;He++)g(H.location+He);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let He=0;He<H.locationSize;He++)b(H.location+He,Z/H.locationSize,Y,j,Ne*oe,(Fe+Z/H.locationSize*He)*oe,_e)}else{if(ne.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)p(H.location+he,ne.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let he=0;he<H.locationSize;he++)g(H.location+he);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let he=0;he<H.locationSize;he++)b(H.location+he,Z/H.locationSize,Y,j,Z*oe,Z/H.locationSize*he*oe,_e)}}else if(k!==void 0){let j=k[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(H.location,j);break;case 3:i.vertexAttrib3fv(H.location,j);break;case 4:i.vertexAttrib4fv(H.location,j);break;default:i.vertexAttrib1fv(H.location,j)}}}}S()}function R(){T();for(let _ in n){let I=n[_];for(let U in I){let B=I[U];for(let q in B)u(B[q].object),delete B[q];delete I[U]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let U in I){let B=I[U];for(let q in B)u(B[q].object),delete B[q];delete I[U]}delete n[_.id]}function P(_){for(let I in n){let U=n[I];if(U[_.id]===void 0)continue;let B=U[_.id];for(let q in B)u(B[q].object),delete B[q];delete U[_.id]}}function T(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function Uv(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*d[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Fv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let T=P===zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ni&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==xi&&!T)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function kv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ci,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let S=s?0:n,b=S*4,M=p.clippingState||null;l.value=M,M=u(m,d,b,f);for(let R=0;R!==b;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=f;b!==v;++b,M+=4)a.copy(h[b]).applyMatrix4(S,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Ov(i){let e=new WeakMap;function t(a,o){return o===Dl?a.mapping=ps:o===Nl&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Dl||o===Nl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new dl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function zv(i){let e=[],t=[],n=[],r=i,s=i-sa+1+Af.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-sa?l=Af[a-i+sa-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*f),b=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,T=C>2?0:-1,x=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];S.set(x,v*m*C),b.set(d,g*m*C);let _=[C,C,C,C,C,C];M.set(_,p*m*C)}let R=new on;R.setAttribute("position",new Ht(S,v)),R.setAttribute("uv",new Ht(b,g)),R.setAttribute("faceIndex",new Ht(M,p)),e.push(R),r>sa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(i,e,t){let n=new Yn(i,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Bv(i,e,t){let n=new Float32Array(ws),r=new N(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function If(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Lf(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function Hv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Dl||l===Nl,u=l===ps||l===ms;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new xc(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new xc(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Vv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Gv(i,e,t,n){let r={},s=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,v=0;if(f!==null){let S=f.array;v=f.version;for(let b=0,M=S.length;b<M;b+=3){let R=S[b+0],C=S[b+1],P=S[b+2];d.push(R,C,C,P,P,R)}}else if(m!==void 0){let S=m.array;v=m.version;for(let b=0,M=S.length/3-1;b<M;b+=3){let R=b+0,C=b+1,P=b+2;d.push(R,C,C,P,P,R)}}else return;let g=new(lh(d)?Za:$a)(d,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Wv(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*v[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function qv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Xv(i,e,t){let n=new WeakMap,r=new dt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*R*4*h),P=new us(C,M,R,h);P.type=xi,P.needsUpdate=!0;let T=b*4;for(let _=0;_<h;_++){let I=g[_],U=p[_],B=S[_],q=M*R*4*_;for(let $=0;$<I.count;$++){let k=$*T;f===!0&&(r.fromBufferAttribute(I,$),C[q+k+0]=r.x,C[q+k+1]=r.y,C[q+k+2]=r.z,C[q+k+3]=0),m===!0&&(r.fromBufferAttribute(U,$),C[q+k+4]=r.x,C[q+k+5]=r.y,C[q+k+6]=r.z,C[q+k+7]=0),v===!0&&(r.fromBufferAttribute(B,$),C[q+k+8]=r.x,C[q+k+9]=r.y,C[q+k+10]=r.z,C[q+k+11]=B.itemSize===4?r.w:1)}}d={count:h,texture:P,size:new Je(M,R)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Yv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}function oa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Nf[r];if(s===void 0&&(s=new Float32Array(r),Nf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yc(i,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function jv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),cn(t,n)}}function Qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),cn(t,n)}}function ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),cn(t,n)}}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function cx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Df.compareFunction=ah,s=Df):s=Kf,t.setTexture2D(e||s,r)}function ux(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qf,r)}function hx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ep,r)}function dx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||jf,r)}function fx(i){switch(i){case 5126:return $v;case 35664:return Zv;case 35665:return Jv;case 35666:return Kv;case 35674:return jv;case 35675:return Qv;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return rx;case 5125:return sx;case 36294:return ax;case 36295:return ox;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return dx}}function px(i,e){i.uniform1fv(this.addr,e)}function mx(i,e){let t=oa(e,this.size,2);i.uniform2fv(this.addr,t)}function gx(i,e){let t=oa(e,this.size,3);i.uniform3fv(this.addr,t)}function vx(i,e){let t=oa(e,this.size,4);i.uniform4fv(this.addr,t)}function xx(i,e){let t=oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bx(i,e){let t=oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yx(i,e){let t=oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _x(i,e){i.uniform1iv(this.addr,e)}function Mx(i,e){i.uniform2iv(this.addr,e)}function wx(i,e){i.uniform3iv(this.addr,e)}function Sx(i,e){i.uniform4iv(this.addr,e)}function Ex(i,e){i.uniform1uiv(this.addr,e)}function Tx(i,e){i.uniform2uiv(this.addr,e)}function Ax(i,e){i.uniform3uiv(this.addr,e)}function Rx(i,e){i.uniform4uiv(this.addr,e)}function Cx(i,e,t){let n=this.cache,r=e.length,s=yc(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Kf,s[a])}function Px(i,e,t){let n=this.cache,r=e.length,s=yc(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qf,s[a])}function Ix(i,e,t){let n=this.cache,r=e.length,s=yc(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ep,s[a])}function Lx(i,e,t){let n=this.cache,r=e.length,s=yc(t,r);ln(n,s)||(i.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||jf,s[a])}function Dx(i){switch(i){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return vx;case 35674:return xx;case 35675:return bx;case 35676:return yx;case 5124:case 35670:return _x;case 35667:case 35671:return Mx;case 35668:case 35672:return wx;case 35669:case 35673:return Sx;case 5125:return Ex;case 36294:return Tx;case 36295:return Ax;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Lx}}function zf(i,e){i.seq.push(e),i.map[e.id]=e}function Nx(i,e,t){let n=i.name,r=n.length;for(bh.lastIndex=0;;){let s=bh.exec(n),a=bh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zf(t,c===void 0?new yh(o,i,e):new _h(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Mh(o),zf(t,h)),t=h}}}function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function kx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Ox(i){ht._getMatrix(Hf,ht.workingColorSpace,i);let e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kx(i.getShaderSource(e),a)}else return r}function zx(i,e){let t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bx(i,e){let t;switch(e){case nf:t="Linear";break;case rf:t="Reinhard";break;case sf:t="Cineon";break;case af:t="ACESFilmic";break;case lf:t="AgX";break;case cf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Hx(){ht.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function Gx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mo(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function wh(i){return i.replace(qx,Yx)}function Yx(i,e){let t=Ze[e];if(t===void 0){let n=Xx.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wh(t)}function qf(i){return i.replace($x,Zx)}function Zx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ao?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function Kx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function Qx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ll:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function eb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jx(t),c=Kx(t),u=jx(t),h=Qx(t),d=eb(t),f=Vx(t),m=Gx(s),v=r.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(g=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ar?"#define TONE_MAPPING":"",t.toneMapping!==ar?Ze.tonemapping_pars_fragment:"",t.toneMapping!==ar?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,zx("linearToOutputTexel",t.outputColorSpace),Hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=wh(a),a=Gf(a,t),a=Wf(a,t),o=wh(o),o=Gf(o,t),o=Wf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+g+a,M=S+p+o,R=Bf(r,r.VERTEX_SHADER,b),C=Bf(r,r.FRAGMENT_SHADER,M);r.attachShader(v,R),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(I){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(v).trim(),B=r.getShaderInfoLog(R).trim(),q=r.getShaderInfoLog(C).trim(),$=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,C);else{let K=Vf(r,R,"vertex"),H=Vf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+K+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(k=!1);k&&(I.diagnostics={runnable:$,programLog:U,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:p}})}r.deleteShader(R),r.deleteShader(C),T=new aa(r,v),x=Wx(r,v)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Ux)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}function ib(i,e,t,n,r,s,a){let o=new Ya,l=new Sh,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,_,I,U,B){let q=U.fog,$=B.geometry,k=x.isMeshStandardMaterial?U.environment:null,K=(x.isMeshStandardMaterial?t:e).get(x.envMap||k),H=K&&K.mapping===oo?K.image.height:null,ne=m[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let j=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Z=j!==void 0?j.length:0,se=0;$.morphAttributes.position!==void 0&&(se=1),$.morphAttributes.normal!==void 0&&(se=2),$.morphAttributes.color!==void 0&&(se=3);let ae,Y,oe,_e;if(ne){let yt=Fi[ne];ae=yt.vertexShader,Y=yt.fragmentShader}else ae=x.vertexShader,Y=x.fragmentShader,l.update(x),oe=l.getVertexShaderID(x),_e=l.getFragmentShaderID(x);let he=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),Fe=B.isInstancedMesh===!0,He=B.isBatchedMesh===!0,pt=!!x.map,Xe=!!x.matcap,Wt=!!K,L=!!x.aoMap,ti=!!x.lightMap,at=!!x.bumpMap,ot=!!x.normalMap,Pe=!!x.displacementMap,It=!!x.emissiveMap,Ie=!!x.metalnessMap,A=!!x.roughnessMap,w=x.anisotropy>0,V=x.clearcoat>0,ee=x.dispersion>0,re=x.iridescence>0,J=x.sheen>0,Re=x.transmission>0,ve=w&&!!x.anisotropyMap,we=V&&!!x.clearcoatMap,ct=V&&!!x.clearcoatNormalMap,ce=V&&!!x.clearcoatRoughnessMap,Se=re&&!!x.iridescenceMap,Ue=re&&!!x.iridescenceThicknessMap,Oe=J&&!!x.sheenColorMap,Ee=J&&!!x.sheenRoughnessMap,lt=!!x.specularMap,$e=!!x.specularColorMap,Rt=!!x.specularIntensityMap,D=Re&&!!x.transmissionMap,me=Re&&!!x.thicknessMap,X=!!x.gradientMap,te=!!x.alphaMap,be=x.alphaTest>0,xe=!!x.alphaHash,Ye=!!x.extensions,zt=ar;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(zt=i.toneMapping);let yn={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:ae,fragmentShader:Y,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:He,batchingColor:He&&B._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&B.instanceColor!==null,instancingMorph:Fe&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:tr,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Xe,envMap:Wt,envMapMode:Wt&&K.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:ti,bumpMap:at,normalMap:ot,displacementMap:d&&Pe,emissiveMap:It,normalMapObjectSpace:ot&&x.normalMapType===df,normalMapTangentSpace:ot&&x.normalMapType===sh,metalnessMap:Ie,roughnessMap:A,anisotropy:w,anisotropyMap:ve,clearcoat:V,clearcoatMap:we,clearcoatNormalMap:ct,clearcoatRoughnessMap:ce,dispersion:ee,iridescence:re,iridescenceMap:Se,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Oe,sheenRoughnessMap:Ee,specularMap:lt,specularColorMap:$e,specularIntensityMap:Rt,transmission:Re,transmissionMap:D,thicknessMap:me,gradientMap:X,opaque:x.transparent===!1&&x.blending===as&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:be,alphaHash:xe,combine:x.combine,mapUv:pt&&v(x.map.channel),aoMapUv:L&&v(x.aoMap.channel),lightMapUv:ti&&v(x.lightMap.channel),bumpMapUv:at&&v(x.bumpMap.channel),normalMapUv:ot&&v(x.normalMap.channel),displacementMapUv:Pe&&v(x.displacementMap.channel),emissiveMapUv:It&&v(x.emissiveMap.channel),metalnessMapUv:Ie&&v(x.metalnessMap.channel),roughnessMapUv:A&&v(x.roughnessMap.channel),anisotropyMapUv:ve&&v(x.anisotropyMap.channel),clearcoatMapUv:we&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(x.sheenRoughnessMap.channel),specularMapUv:lt&&v(x.specularMap.channel),specularColorMapUv:$e&&v(x.specularColorMap.channel),specularIntensityMapUv:Rt&&v(x.specularIntensityMap.channel),transmissionMapUv:D&&v(x.transmissionMap.channel),thicknessMapUv:me&&v(x.thicknessMap.channel),alphaMapUv:te&&v(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ot||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(pt||te),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:se,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xt,flipSided:x.side===Ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yn.vertexUv1s=c.has(1),yn.vertexUv2s=c.has(2),yn.vertexUv3s=c.has(3),c.clear(),yn}function p(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)_.push(I),_.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(S(_,x),b(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function S(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function b(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let _=m[x.type],I;if(_){let U=Fi[_];I=Ef.clone(U.uniforms)}else I=x.uniforms;return I}function R(x,_){let I;for(let U=0,B=u.length;U<B;U++){let q=u[U];if(q.cacheKey===_){I=q,++I.usedTimes;break}}return I===void 0&&(I=new tb(i,_,x,s),u.push(I)),I}function C(x){if(--x.usedTimes===0){let _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function P(x){l.remove(x)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:T}}function rb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function sb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $f(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,d,f,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,d,f,m,v,g){let p=a(h,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,d,f,m,v,g){let p=a(h,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||sb),n.length>1&&n.sort(d||Yf),r.length>1&&r.sort(d||Yf)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function ab(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new $f,i.set(n,[a])):r>=s.length?(a=new $f,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ye};break;case"SpotLight":t={position:new N,direction:new N,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function lb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function ub(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hb(i){let e=new ob,t=lb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let r=new N,s=new Ct,a=new Ct;function o(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,S=0,b=0,M=0,R=0,C=0,P=0;c.sort(ub);for(let x=0,_=c.length;x<_;x++){let I=c[x],U=I.color,B=I.intensity,q=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],B);P++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let K=I.shadow,H=t.get(I);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=k,f++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(U).multiplyScalar(B),k.distance=q,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[v]=k;let K=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,K.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=K.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=$,M++}v++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(U).multiplyScalar(B),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=k,g++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let K=I.shadow,H=t.get(I);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=k,m++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(B),k.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=k,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==R||T.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,T.directionalLength=f,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=R,T.numLightProbes=P,n.version=cb++)}function l(c,u){let h=0,d=0,f=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let b=c[p];if(b.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(b.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Zf(i){let e=new hb(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function db(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Zf(i),e.set(r,[o])):s>=a.length?(o=new Zf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function mb(i,e,t){let n=new Qs,r=new Je,s=new Je,a=new dt,o=new ea({depthPacking:pc}),l=new fl,c={},u=t.maxTextureSize,h={[gi]:Ln,[Ln]:gi,[Xt]:Xt},d=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:fb,fragmentShader:pb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new on;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let p=this.type;this.render=function(C,P,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(sr),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==Di&&this.type===Di,q=p===Di&&this.type!==Di;for(let $=0,k=C.length;$<k;$++){let K=C[$],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ne=H.getFrameExtents();if(r.multiply(ne),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,H.mapSize.y=s.y)),H.map===null||B===!0||q===!0){let Z=this.type!==Di?{minFilter:an,magFilter:an}:{};H.map!==null&&H.map.dispose(),H.map=new Yn(r.x,r.y,Z),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let j=H.getViewportCount();for(let Z=0;Z<j;Z++){let se=H.getViewport(Z);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),U.viewport(a),H.updateMatrices(K,Z),n=H.getFrustum(),M(P,T,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Di&&S(H,T),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,_,I)};function S(C,P){let T=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Yn(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,T,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,T,f,v,null)}function b(C,P,T,x){let _=null,I=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)_=I;else if(_=T.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let U=_.uuid,B=P.uuid,q=c[U];q===void 0&&(q={},c[U]=q);let $=q[B];$===void 0&&($=_.clone(),q[B]=$,P.addEventListener("dispose",R)),_=$}if(_.visible=P.visible,_.wireframe=P.wireframe,x===Di?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=i.properties.get(_);U.light=T}return _}function M(C,P,T,x,_){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Di)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let B=e.update(C),q=C.material;if(Array.isArray(q)){let $=B.groups;for(let k=0,K=$.length;k<K;k++){let H=$[k],ne=q[H.materialIndex];if(ne&&ne.visible){let j=b(C,ne,x,_);C.onBeforeShadow(i,C,P,T,B,j,H),i.renderBufferDirect(T,null,B,j,C,H),C.onAfterShadow(i,C,P,T,B,j,H)}}}else if(q.visible){let $=b(C,q,x,_);C.onBeforeShadow(i,C,P,T,B,$,null),i.renderBufferDirect(T,null,B,$,C,null),C.onAfterShadow(i,C,P,T,B,$,null)}}let U=C.children;for(let B=0,q=U.length;B<q;B++)M(U[B],P,T,x,_)}function R(C){C.target.removeEventListener("dispose",R);for(let T in c){let x=c[T],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}function vb(i,e){function t(){let D=!1,me=new dt,X=null,te=new dt(0,0,0,0);return{setMask:function(be){X!==be&&!D&&(i.colorMask(be,be,be,be),X=be)},setLocked:function(be){D=be},setClear:function(be,xe,Ye,zt,yn){yn===!0&&(be*=zt,xe*=zt,Ye*=zt),me.set(be,xe,Ye,zt),te.equals(me)===!1&&(i.clearColor(be,xe,Ye,zt),te.copy(me))},reset:function(){D=!1,X=null,te.set(-1,0,0,0)}}}function n(){let D=!1,me=!1,X=null,te=null,be=null;return{setReversed:function(xe){if(me!==xe){let Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let zt=be;be=null,this.setClear(zt)}me=xe},getReversed:function(){return me},setTest:function(xe){xe?he(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(xe){X!==xe&&!D&&(i.depthMask(xe),X=xe)},setFunc:function(xe){if(me&&(xe=gb[xe]),te!==xe){switch(xe){case El:i.depthFunc(i.NEVER);break;case Tl:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Rl:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=xe}},setLocked:function(xe){D=xe},setClear:function(xe){be!==xe&&(me&&(xe=1-xe),i.clearDepth(xe),be=xe)},reset:function(){D=!1,X=null,te=null,be=null,me=!1}}}function r(){let D=!1,me=null,X=null,te=null,be=null,xe=null,Ye=null,zt=null,yn=null;return{setTest:function(yt){D||(yt?he(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(yt){me!==yt&&!D&&(i.stencilMask(yt),me=yt)},setFunc:function(yt,hi,$i){(X!==yt||te!==hi||be!==$i)&&(i.stencilFunc(yt,hi,$i),X=yt,te=hi,be=$i)},setOp:function(yt,hi,$i){(xe!==yt||Ye!==hi||zt!==$i)&&(i.stencilOp(yt,hi,$i),xe=yt,Ye=hi,zt=$i)},setLocked:function(yt){D=yt},setClear:function(yt){yn!==yt&&(i.clearStencil(yt),yn=yt)},reset:function(){D=!1,me=null,X=null,te=null,be=null,xe=null,Ye=null,zt=null,yn=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,S=null,b=null,M=null,R=null,C=null,P=new ye(0,0,0),T=0,x=!1,_=null,I=null,U=null,B=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=K>=2);let ne=null,j={},Z=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),ae=new dt().fromArray(Z),Y=new dt().fromArray(se);function oe(D,me,X,te){let be=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<X;Ye++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(me+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return xe}let _e={};_e[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(os),at(!1),ot(qu),he(i.CULL_FACE),L(sr);function he(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ne(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Fe(D,me){return h[D]!==me?(i.bindFramebuffer(D,me),h[D]=me,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function He(D,me){let X=f,te=!1;if(D){X=d.get(me),X===void 0&&(X=[],d.set(me,X));let be=D.textures;if(X.length!==be.length||X[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ye=be.length;xe<Ye;xe++)X[xe]=i.COLOR_ATTACHMENT0+xe;X.length=be.length,te=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,te=!0);te&&i.drawBuffers(X)}function pt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Xe={[Lr]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};Xe[zd]=i.MIN,Xe[Bd]=i.MAX;let Wt={[Hd]:i.ZERO,[Vd]:i.ONE,[Gd]:i.SRC_COLOR,[nl]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[il]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[Kd]:i.ONE_MINUS_CONSTANT_COLOR,[jd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,me,X,te,be,xe,Ye,zt,yn,yt){if(D===sr){v===!0&&(Ne(i.BLEND),v=!1);return}if(v===!1&&(he(i.BLEND),v=!0),D!==Fd){if(D!==g||yt!==x){if((p!==Lr||M!==Lr)&&(i.blendEquation(i.FUNC_ADD),p=Lr,M=Lr),yt)switch(D){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xu:i.blendFunc(i.ONE,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $u:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,b=null,R=null,C=null,P.set(0,0,0),T=0,g=D,x=yt}return}be=be||me,xe=xe||X,Ye=Ye||te,(me!==p||be!==M)&&(i.blendEquationSeparate(Xe[me],Xe[be]),p=me,M=be),(X!==S||te!==b||xe!==R||Ye!==C)&&(i.blendFuncSeparate(Wt[X],Wt[te],Wt[xe],Wt[Ye]),S=X,b=te,R=xe,C=Ye),(zt.equals(P)===!1||yn!==T)&&(i.blendColor(zt.r,zt.g,zt.b,yn),P.copy(zt),T=yn),g=D,x=!1}function ti(D,me){D.side===Xt?Ne(i.CULL_FACE):he(i.CULL_FACE);let X=D.side===Ln;me&&(X=!X),at(X),D.blending===as&&D.transparent===!1?L(sr):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let te=D.stencilWrite;o.setTest(te),te&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),It(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function ot(D){D!==Dd?(he(i.CULL_FACE),D!==I&&(D===qu?i.cullFace(i.BACK):D===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),I=D}function Pe(D){D!==U&&(k&&i.lineWidth(D),U=D)}function It(D,me,X){D?(he(i.POLYGON_OFFSET_FILL),(B!==me||q!==X)&&(i.polygonOffset(me,X),B=me,q=X)):Ne(i.POLYGON_OFFSET_FILL)}function Ie(D){D?he(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function A(D){D===void 0&&(D=i.TEXTURE0+$-1),ne!==D&&(i.activeTexture(D),ne=D)}function w(D,me,X){X===void 0&&(ne===null?X=i.TEXTURE0+$-1:X=ne);let te=j[X];te===void 0&&(te={type:void 0,texture:void 0},j[X]=te),(te.type!==D||te.texture!==me)&&(ne!==X&&(i.activeTexture(X),ne=X),i.bindTexture(D,me||_e[D]),te.type=D,te.texture=me)}function V(){let D=j[ne];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(D){ae.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),ae.copy(D))}function Ee(D){Y.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function lt(D,me){let X=c.get(me);X===void 0&&(X=new WeakMap,c.set(me,X));let te=X.get(D);te===void 0&&(te=i.getUniformBlockIndex(me,D.name),X.set(D,te))}function $e(D,me){let te=c.get(me).get(D);l.get(me)!==te&&(i.uniformBlockBinding(me,te,D.__bindingPointIndex),l.set(me,te))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,j={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,S=null,b=null,M=null,R=null,C=null,P=new ye(0,0,0),T=0,x=!1,_=null,I=null,U=null,B=null,q=null,ae.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:Fe,drawBuffers:He,useProgram:pt,setBlending:L,setMaterial:ti,setFlipSided:at,setCullFace:ot,setLineWidth:Pe,setPolygonOffset:It,setScissorTest:Ie,activeTexture:A,bindTexture:w,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:re,texImage2D:Se,texImage3D:Ue,updateUBOMapping:lt,uniformBlockBinding:$e,texStorage2D:ct,texStorage3D:ce,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:ve,compressedTexSubImage3D:we,scissor:Oe,viewport:Ee,reset:Rt}}function xb(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return f?new OffscreenCanvas(A,w):qa("canvas")}function v(A,w,V){let ee=1,re=Ie(A);if((re.width>V||re.height>V)&&(ee=V/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(ee*re.width),Re=Math.floor(ee*re.height);h===void 0&&(h=m(J,Re));let ve=w?m(J,Re):h;return ve.width=J,ve.height=Re,ve.getContext("2d").drawImage(A,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+Re+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,w,V,ee,re=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=w;if(w===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),w===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){let Re=re?Ga:ht.getTransfer(ee);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Re===_t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(A,w){let V;return A?w===null||w===Ui||w===vs?V=i.DEPTH24_STENCIL8:w===xi?V=i.DEPTH32F_STENCIL8:w===na&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===vs?V=i.DEPTH_COMPONENT24:w===xi?V=i.DEPTH_COMPONENT32F:w===na&&(V=i.DEPTH_COMPONENT16),V}function R(A,w){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==an&&A.minFilter!==In?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function C(A){let w=A.target;w.removeEventListener("dispose",C),T(w),w.isVideoTexture&&u.delete(w)}function P(A){let w=A.target;w.removeEventListener("dispose",P),_(w)}function T(A){let w=n.get(A);if(w.__webglInit===void 0)return;let V=A.source,ee=d.get(V);if(ee){let re=ee[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&x(A),Object.keys(ee).length===0&&d.delete(V)}n.remove(A)}function x(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let V=A.source,ee=d.get(V);delete ee[w.__cacheKey],a.memory.textures--}function _(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let re=0;re<w.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(w.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=A.textures;for(let ee=0,re=V.length;ee<re;ee++){let J=n.get(V[ee]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[ee])}n.remove(A)}let I=0;function U(){I=0}function B(){let A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function q(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function $(A,w){let V=n.get(A);if(A.isVideoTexture&&Pe(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,A,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function k(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Y(V,A,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function K(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Y(V,A,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function H(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){oe(V,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let ne={[ls]:i.REPEAT,[Ir]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},j={[an]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Ul]:i.LINEAR_MIPMAP_NEAREST,[Or]:i.LINEAR_MIPMAP_LINEAR},Z={[ff]:i.NEVER,[bf]:i.ALWAYS,[pf]:i.LESS,[ah]:i.LEQUAL,[mf]:i.EQUAL,[xf]:i.GEQUAL,[gf]:i.GREATER,[vf]:i.NOTEQUAL};function se(A,w){if(w.type===xi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===In||w.magFilter===Ul||w.magFilter===gs||w.magFilter===Or||w.minFilter===In||w.minFilter===Ul||w.minFilter===gs||w.minFilter===Or)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ne[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ne[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ne[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,j[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,j[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Z[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==gs&&w.minFilter!==Or||w.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ae(A,w){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",C));let ee=w.source,re=d.get(ee);re===void 0&&(re={},d.set(ee,re));let J=q(w);if(J!==A.__cacheKey){re[J]===void 0&&(re[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[J].usedTimes++;let Re=re[A.__cacheKey];Re!==void 0&&(re[A.__cacheKey].usedTimes--,Re.usedTimes===0&&x(w)),A.__cacheKey=J,A.__webglTexture=re[J].texture}return V}function Y(A,w,V){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);let re=ae(A,w),J=w.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+V);let Re=n.get(J);if(J.version!==Re.__version||re===!0){t.activeTexture(i.TEXTURE0+V);let ve=ht.getPrimaries(ht.workingColorSpace),we=w.colorSpace===or?null:ht.getPrimaries(w.colorSpace),ct=w.colorSpace===or||ve===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let ce=v(w.image,!1,r.maxTextureSize);ce=It(w,ce);let Se=s.convert(w.format,w.colorSpace),Ue=s.convert(w.type),Oe=b(w.internalFormat,Se,Ue,w.colorSpace,w.isVideoTexture);se(ee,w);let Ee,lt=w.mipmaps,$e=w.isVideoTexture!==!0,Rt=Re.__version===void 0||re===!0,D=J.dataReady,me=R(w,ce);if(w.isDepthTexture)Oe=M(w.format===cs,w.type),Rt&&($e?t.texStorage2D(i.TEXTURE_2D,1,Oe,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Se,Ue,null));else if(w.isDataTexture)if(lt.length>0){$e&&Rt&&t.texStorage2D(i.TEXTURE_2D,me,Oe,lt[0].width,lt[0].height);for(let X=0,te=lt.length;X<te;X++)Ee=lt[X],$e?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Ue,Ee.data):t.texImage2D(i.TEXTURE_2D,X,Oe,Ee.width,Ee.height,0,Se,Ue,Ee.data);w.generateMipmaps=!1}else $e?(Rt&&t.texStorage2D(i.TEXTURE_2D,me,Oe,ce.width,ce.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,Se,Ue,ce.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,ce.width,ce.height,0,Se,Ue,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$e&&Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Oe,lt[0].width,lt[0].height,ce.depth);for(let X=0,te=lt.length;X<te;X++)if(Ee=lt[X],w.format!==zn)if(Se!==null)if($e){if(D)if(w.layerUpdates.size>0){let be=dh(Ee.width,Ee.height,w.format,w.type);for(let xe of w.layerUpdates){let Ye=Ee.data.subarray(xe*be/Ee.data.BYTES_PER_ELEMENT,(xe+1)*be/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,xe,Ee.width,Ee.height,1,Se,Ye)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,ce.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Oe,Ee.width,Ee.height,ce.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,ce.depth,Se,Ue,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,Oe,Ee.width,Ee.height,ce.depth,0,Se,Ue,Ee.data)}else{$e&&Rt&&t.texStorage2D(i.TEXTURE_2D,me,Oe,lt[0].width,lt[0].height);for(let X=0,te=lt.length;X<te;X++)Ee=lt[X],w.format!==zn?Se!==null?$e?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,X,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Ue,Ee.data):t.texImage2D(i.TEXTURE_2D,X,Oe,Ee.width,Ee.height,0,Se,Ue,Ee.data)}else if(w.isDataArrayTexture)if($e){if(Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Oe,ce.width,ce.height,ce.depth),D)if(w.layerUpdates.size>0){let X=dh(ce.width,ce.height,w.format,w.type);for(let te of w.layerUpdates){let be=ce.data.subarray(te*X/ce.data.BYTES_PER_ELEMENT,(te+1)*X/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,Se,Ue,be)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Se,Ue,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ce.width,ce.height,ce.depth,0,Se,Ue,ce.data);else if(w.isData3DTexture)$e?(Rt&&t.texStorage3D(i.TEXTURE_3D,me,Oe,ce.width,ce.height,ce.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Se,Ue,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ce.width,ce.height,ce.depth,0,Se,Ue,ce.data);else if(w.isFramebufferTexture){if(Rt)if($e)t.texStorage2D(i.TEXTURE_2D,me,Oe,ce.width,ce.height);else{let X=ce.width,te=ce.height;for(let be=0;be<me;be++)t.texImage2D(i.TEXTURE_2D,be,Oe,X,te,0,Se,Ue,null),X>>=1,te>>=1}}else if(lt.length>0){if($e&&Rt){let X=Ie(lt[0]);t.texStorage2D(i.TEXTURE_2D,me,Oe,X.width,X.height)}for(let X=0,te=lt.length;X<te;X++)Ee=lt[X],$e?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Se,Ue,Ee):t.texImage2D(i.TEXTURE_2D,X,Oe,Se,Ue,Ee);w.generateMipmaps=!1}else if($e){if(Rt){let X=Ie(ce);t.texStorage2D(i.TEXTURE_2D,me,Oe,X.width,X.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ue,ce)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Se,Ue,ce);g(w)&&p(ee),Re.__version=J.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function oe(A,w,V){if(w.image.length!==6)return;let ee=ae(A,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let J=n.get(re);if(re.version!==J.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let Re=ht.getPrimaries(ht.workingColorSpace),ve=w.colorSpace===or?null:ht.getPrimaries(w.colorSpace),we=w.colorSpace===or||Re===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ct=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!ct&&!ce?Se[te]=v(w.image[te],!0,r.maxCubemapSize):Se[te]=ce?w.image[te].image:w.image[te],Se[te]=It(w,Se[te]);let Ue=Se[0],Oe=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type),lt=b(w.internalFormat,Oe,Ee,w.colorSpace),$e=w.isVideoTexture!==!0,Rt=J.__version===void 0||ee===!0,D=re.dataReady,me=R(w,Ue);se(i.TEXTURE_CUBE_MAP,w);let X;if(ct){$e&&Rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,lt,Ue.width,Ue.height);for(let te=0;te<6;te++){X=Se[te].mipmaps;for(let be=0;be<X.length;be++){let xe=X[be];w.format!==zn?Oe!==null?$e?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,xe.width,xe.height,Oe,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,lt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,xe.width,xe.height,Oe,Ee,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,lt,xe.width,xe.height,0,Oe,Ee,xe.data)}}}else{if(X=w.mipmaps,$e&&Rt){X.length>0&&me++;let te=Ie(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,lt,te.width,te.height)}for(let te=0;te<6;te++)if(ce){$e?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,Oe,Ee,Se[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,lt,Se[te].width,Se[te].height,0,Oe,Ee,Se[te].data);for(let be=0;be<X.length;be++){let Ye=X[be].image[te].image;$e?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,Ye.width,Ye.height,Oe,Ee,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,lt,Ye.width,Ye.height,0,Oe,Ee,Ye.data)}}else{$e?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Oe,Ee,Se[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,lt,Oe,Ee,Se[te]);for(let be=0;be<X.length;be++){let xe=X[be];$e?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,Oe,Ee,xe.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,lt,Oe,Ee,xe.image[te])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=re.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function _e(A,w,V,ee,re,J){let Re=s.convert(V.format,V.colorSpace),ve=s.convert(V.type),we=b(V.internalFormat,Re,ve,V.colorSpace),ct=n.get(w),ce=n.get(V);if(ce.__renderTarget=w,!ct.__hasExternalTextures){let Se=Math.max(1,w.width>>J),Ue=Math.max(1,w.height>>J);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,J,we,Se,Ue,w.depth,0,Re,ve,null):t.texImage2D(re,J,we,Se,Ue,0,Re,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,re,ce.__webglTexture,0,at(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,re,ce.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(A,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let ee=w.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,J=M(w.stencilBuffer,re),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=at(w);ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,J,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,A)}else{let ee=w.textures;for(let re=0;re<ee.length;re++){let J=ee[re],Re=s.convert(J.format,J.colorSpace),ve=s.convert(J.type),we=b(J.internalFormat,Re,ve,J.colorSpace),ct=at(w);V&&ot(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,we,w.width,w.height):ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),$(w.depthTexture,0);let re=ee.__webglTexture,J=at(w);if(w.depthTexture.format===ss)ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(w.depthTexture.format===cs)ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Fe(A){let w=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=ee}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ne(w.__webglFramebuffer,A)}else if(V){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),he(w.__webglDepthbuffer[ee],A,!1);else{let re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),he(w.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(A,w,V){let ee=n.get(A);w!==void 0&&_e(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Fe(A)}function pt(A){let w=A.texture,V=n.get(A),ee=n.get(w);A.addEventListener("dispose",P);let re=A.textures,J=A.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ve]=[];for(let we=0;we<w.mipmaps.length;we++)V.__webglFramebuffer[ve][we]=i.createFramebuffer()}else V.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)V.__webglFramebuffer[ve]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ve=0,we=re.length;ve<we;ve++){let ct=n.get(re[ve]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ve=0;ve<re.length;ve++){let we=re[ve];V.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ve]);let ct=s.convert(we.format,we.colorSpace),ce=s.convert(we.type),Se=b(we.internalFormat,ct,ce,we.colorSpace,A.isXRRenderTarget===!0),Ue=at(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,Se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,V.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),he(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),se(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)_e(V.__webglFramebuffer[ve][we],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we);else _e(V.__webglFramebuffer[ve],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ve=0,we=re.length;ve<we;ve++){let ct=re[ve],ce=n.get(ct);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),se(i.TEXTURE_2D,ct),_e(V.__webglFramebuffer,A,ct,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),g(ct)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,ee.__webglTexture),se(ve,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)_e(V.__webglFramebuffer[we],A,w,i.COLOR_ATTACHMENT0,ve,we);else _e(V.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,ve,0);g(w)&&p(ve),t.unbindTexture()}A.depthBuffer&&Fe(A)}function Xe(A){let w=A.textures;for(let V=0,ee=w.length;V<ee;V++){let re=w[V];if(g(re)){let J=S(A),Re=n.get(re).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}let Wt=[],L=[];function ti(A){if(A.samples>0){if(ot(A)===!1){let w=A.textures,V=A.width,ee=A.height,re=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),ve=w.length>1;if(ve)for(let we=0;we<w.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let we=0;we<w.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let ct=n.get(w[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,re,i.NEAREST),l===!0&&(Wt.length=0,L.length=0,Wt.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Wt.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let we=0;we<w.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Re.__webglColorRenderbuffer[we]);let ct=n.get(w[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ct,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function at(A){return Math.min(r.maxSamples,A.samples)}function ot(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(A){let w=a.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function It(A,w){let V=A.colorSpace,ee=A.format,re=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==tr&&V!==or&&(ht.getTransfer(V)===_t?(ee!==zn||re!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=He,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=ti,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ot}function bb(i,e){function t(n,r=or){let s,a=ht.getTransfer(r);if(n===Ni)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===na)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===zr)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===eh)return i.RGB;if(n===zn)return i.RGBA;if(n===th)return i.LUMINANCE;if(n===nh)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===ia)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===lo||n===co||n===uo||n===ho)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Gl||n===Wl||n===ql)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xl||n===Yl||n===$l)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xl||n===Yl)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$l)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fo||n===cc||n===uc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===fo)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rh||n===hc||n===dc||n===fc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function Sb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ch(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ln&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ln&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,M=S.envMapRotation;b&&(g.envMap.value=b,_s.copy(M),_s.x*=-1,_s.y*=-1,_s.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler(_s)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Eb(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){let M=b.program;n.uniformBlockBinding(S,M)}function c(S,b){let M=r[S.id];M===void 0&&(m(S),M=u(S),r[S.id]=M,S.addEventListener("dispose",g));let R=b.program;n.updateUBOMapping(S,R);let C=e.render.frame;s[S.id]!==C&&(d(S),s[S.id]=C)}function u(S){let b=h();S.__bindingPointIndex=b;let M=i.createBuffer(),R=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=r[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,P=M.length;C<P;C++){let T=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,_=T.length;x<_;x++){let I=T[x];if(f(I,C,x,R)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],q=0;for(let $=0;$<B.length;$++){let k=B[$],K=v(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+q,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,M,R){let C=S.value,P=b+"_"+M;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{let T=R[P];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return R[P]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function m(S){let b=S.uniforms,M=0,R=16;for(let P=0,T=b.length;P<T;P++){let x=Array.isArray(b[P])?b[P]:[b[P]];for(let _=0,I=x.length;_<I;_++){let U=x[_],B=Array.isArray(U.value)?U.value:[U.value];for(let q=0,$=B.length;q<$;q++){let k=B[q],K=v(k),H=M%R,ne=H%K.boundary,j=H+ne;M+=ne,j!==0&&R-j<K.storage&&(M+=R-j),U.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=K.storage}}}let C=M%R;return C>0&&(M+=R-C),S.__size=M,S.__cache={},this}function v(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function g(S){let b=S.target;b.removeEventListener("dispose",g);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Qm,eg,tg,ng,ig,rg,sg,ag,og,lg,cg,ug,hg,dg,fg,pg,mg,gg,vg,xg,bg,yg,_g,Mg,wg,Sg,Eg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,kg,Og,zg,Bg,Hg,Vg,Gg,Wg,qg,Xg,Yg,$g,Zg,Jg,Kg,jg,Qg,e0,t0,n0,i0,r0,s0,a0,o0,l0,c0,u0,h0,d0,f0,p0,m0,g0,v0,x0,b0,y0,_0,M0,w0,S0,E0,T0,A0,R0,C0,P0,I0,L0,D0,N0,U0,F0,k0,O0,z0,B0,H0,V0,G0,W0,q0,X0,Y0,$0,Z0,J0,K0,j0,Q0,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,gv,vv,xv,bv,yv,_v,Mv,wv,Sv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Ze,fe,Fi,mc,ys,Lv,sa,Af,ws,ph,Rf,mh,gh,vh,xh,Ms,ra,Cf,xc,Kf,Df,jf,Qf,ep,Nf,Uf,Ff,kf,Of,yh,_h,Mh,bh,aa,Ux,Fx,Hf,vc,qx,Xx,$x,nb,Sh,Eh,cb,fb,pb,gb,yb,go,_b,Mb,Th,Ah,_s,wb,bc,Tn=bn(()=>{fh();fh();Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,wg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`struct PhysicalMaterial {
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,vv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,yv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,wv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Qm,alphahash_pars_fragment:eg,alphamap_fragment:tg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:rg,aomap_fragment:sg,aomap_pars_fragment:ag,batching_pars_vertex:og,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:ug,bsdfs:hg,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:vg,color_fragment:xg,color_pars_fragment:bg,color_pars_vertex:yg,color_vertex:_g,common:Mg,cube_uv_reflection_fragment:wg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Tg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Pg,envmap_fragment:Ig,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:qg,envmap_vertex:Ug,fog_vertex:Fg,fog_pars_vertex:kg,fog_fragment:Og,fog_pars_fragment:zg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Wg,lights_toon_fragment:Xg,lights_toon_pars_fragment:Yg,lights_phong_fragment:$g,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:e0,logdepthbuf_fragment:t0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:r0,map_fragment:s0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:u0,morphinstance_vertex:h0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:v0,normal_pars_fragment:x0,normal_pars_vertex:b0,normal_vertex:y0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:E0,opaque_fragment:T0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:P0,dithering_pars_fragment:I0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:k0,skinbase_vertex:O0,skinning_pars_vertex:z0,skinning_vertex:B0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:q0,transmission_fragment:X0,transmission_pars_fragment:Y0,uv_pars_fragment:$0,uv_pars_vertex:Z0,uv_vertex:J0,worldpos_vertex:K0,background_vert:j0,background_frag:Q0,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:rv,depth_frag:sv,distanceRGBA_vert:av,distanceRGBA_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:uv,linedashed_frag:hv,meshbasic_vert:dv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:vv,meshnormal_vert:xv,meshnormal_frag:bv,meshphong_vert:yv,meshphong_frag:_v,meshphysical_vert:Mv,meshphysical_frag:wv,meshtoon_vert:Sv,meshtoon_frag:Ev,points_vert:Tv,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Pv,sprite_frag:Iv},fe={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Fi={basic:{uniforms:En([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:En([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:En([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:En([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:En([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:En([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:En([fe.points,fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:En([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:En([fe.common,fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:En([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:En([fe.sprite,fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:En([fe.common,fe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:En([fe.lights,fe.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};mc={r:0,b:0,g:0},ys=new vi,Lv=new Ct;sa=4,Af=[.125,.215,.35,.446,.526,.582],ws=20,ph=new fs,Rf=new ye,mh=null,gh=0,vh=0,xh=!1,Ms=(1+Math.sqrt(5))/2,ra=1/Ms,Cf=[new N(-Ms,ra,0),new N(Ms,ra,0),new N(-ra,0,Ms),new N(ra,0,Ms),new N(0,Ms,-ra),new N(0,Ms,ra),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mh,gh,vh),this._renderer.xr.enabled=xh,e.scissorTest=!1,gc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mh=this._renderer.getRenderTarget(),gh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:zr,format:zn,colorSpace:tr,depthBuffer:!1},r=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(s)),this._blurMaterial=Bv(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,ph)}_sceneToCubeUV(e,t,n,r){let o=new sn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Rf),u.toneMapping=ar,u.autoClear=!1;let f=new $n({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),m=new et(new Ks,f),v=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Rf),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;gc(r,S*b,p>2?b:0,b,b),u.setRenderTarget(r),v&&u.render(m,o),u.render(e,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ps||e.mapping===ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;gc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cf[(r-s-1)%Cf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ws-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):ws;g>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ws}`);let p=[],S=0;for(let P=0;P<ws;++P){let T=P/v,x=Math.exp(-T*T/2);p.push(x),P===0?S+=x:P<g&&(S+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let M=this._sizeLods[r],R=3*M*(r>b-sa?r-b+sa:0),C=4*(this._cubeSize-M);gc(t,R,C,3*M,2*M),l.setRenderTarget(t),l.render(h,ph)}};Kf=new Sn,Df=new hs(1,1),jf=new us,Qf=new cl,ep=new Ka,Nf=[],Uf=[],Ff=new Float32Array(16),kf=new Float32Array(9),Of=new Float32Array(4);yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fx(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dx(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Nx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};Ux=37297,Fx=0;Hf=new qe;vc=new N;qx=/^[ \t]*#include +<([\w\d./]+)>/gm;Xx=new Map;$x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;nb=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Eh(e),t.set(e,n)),n}},Eh=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};cb=0;fb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`;gb={[El]:Tl,[Al]:Pl,[Rl]:Il,[os]:Cl,[Tl]:El,[Pl]:Al,[Il]:Rl,[Cl]:os};yb={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Sn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:_b,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends nr{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,v=new Th,g=t.getContextAttributes(),p=null,S=null,b=[],M=[],R=new Je,C=null,P=new sn;P.viewport=new dt;let T=new sn;T.viewport=new dt;let x=[P,T],_=new Sl,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=b[Y];return oe===void 0&&(oe=new go,b[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=b[Y];return oe===void 0&&(oe=new go,b[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=b[Y];return oe===void 0&&(oe=new go,b[Y]=oe),oe.getHandSpace()};function B(Y){let oe=M.indexOf(Y.inputSource);if(oe===-1)return;let _e=b[oe];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,c||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<b.length;Y++){let oe=M[Y];oe!==null&&(M[Y]=null,b[Y].disconnect(oe))}I=null,U=null,v.reset(),e.setRenderTarget(p),f=null,d=null,h=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",q),r.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Yn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,_e=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?cs:ss,_e=g.stencil?vs:Ui);let Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Yn(d.textureWidth,d.textureHeight,{format:zn,type:Ni,depthTexture:new hs(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Y){for(let oe=0;oe<Y.removed.length;oe++){let _e=Y.removed[oe],he=M.indexOf(_e);he>=0&&(M[he]=null,b[he].disconnect(_e))}for(let oe=0;oe<Y.added.length;oe++){let _e=Y.added[oe],he=M.indexOf(_e);if(he===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=M.length){M.push(_e),he=Fe;break}else if(M[Fe]===null){M[Fe]=_e,he=Fe;break}if(he===-1)break}let Ne=b[he];Ne&&Ne.connect(_e)}}let k=new N,K=new N;function H(Y,oe,_e){k.setFromMatrixPosition(oe.matrixWorld),K.setFromMatrixPosition(_e.matrixWorld);let he=k.distanceTo(K),Ne=oe.projectionMatrix.elements,Fe=_e.projectionMatrix.elements,He=Ne[14]/(Ne[10]-1),pt=Ne[14]/(Ne[10]+1),Xe=(Ne[9]+1)/Ne[5],Wt=(Ne[9]-1)/Ne[5],L=(Ne[8]-1)/Ne[0],ti=(Fe[8]+1)/Fe[0],at=He*L,ot=He*ti,Pe=he/(-L+ti),It=Pe*-L;if(oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ne[10]===-1)Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ie=He+Pe,A=pt+Pe,w=at-It,V=ot+(he-It),ee=Xe*pt/A*Ie,re=Wt*pt/A*Ie;Y.projectionMatrix.makePerspective(w,V,ee,re,Ie,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let oe=Y.near,_e=Y.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),_.near=T.near=P.near=oe,_.far=T.far=P.far=_e,(I!==_.near||U!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,U=_.far),P.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,_.layers.mask=P.layers.mask|T.layers.mask;let he=Y.parent,Ne=_.cameras;ne(_,he);for(let Fe=0;Fe<Ne.length;Fe++)ne(Ne[Fe],he);Ne.length===2?H(_,P,T):_.projectionMatrix.copy(P.projectionMatrix),j(Y,_,he)};function j(Y,oe,_e){_e===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=al*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Z=null;function se(Y,oe){if(u=oe.getViewerPose(c||a),m=oe,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let he=!1;_e.length!==_.cameras.length&&(_.cameras.length=0,he=!0);for(let Fe=0;Fe<_e.length;Fe++){let He=_e[Fe],pt=null;if(f!==null)pt=f.getViewport(He);else{let Wt=h.getViewSubImage(d,He);pt=Wt.viewport,Fe===0&&(e.setRenderTargetTextures(S,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),e.setRenderTarget(S))}let Xe=x[Fe];Xe===void 0&&(Xe=new sn,Xe.layers.enable(Fe),Xe.viewport=new dt,x[Fe]=Xe),Xe.matrix.fromArray(He.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(He.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(pt.x,pt.y,pt.width,pt.height),Fe===0&&(_.matrix.copy(Xe.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),he===!0&&_.cameras.push(Xe)}let Ne=r.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Fe=h.getDepthInformation(_e[0]);Fe&&Fe.isValid&&Fe.texture&&v.init(e,Fe,r.renderState)}}for(let _e=0;_e<b.length;_e++){let he=M[_e],Ne=b[_e];he!==null&&Ne!==void 0&&Ne.update(he,oe,c||a)}Z&&Z(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let ae=new Jf;ae.setAnimationLoop(se),this.setAnimationLoop=function(Y){Z=Y},this.dispose=function(){}}},_s=new vi,wb=new Ct;bc=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=ar,this.toneMappingExposure=1;let M=this,R=!1,C=0,P=0,T=null,x=-1,_=null,I=new dt,U=new dt,B=null,q=new ye(0),$=0,k=t.width,K=t.height,H=1,ne=null,j=null,Z=new dt(0,0,k,K),se=new dt(0,0,k,K),ae=!1,Y=new Qs,oe=!1,_e=!1,he=new Ct,Ne=new Ct,Fe=new N,He=new dt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Wt(){return T===null?H:1}let L=n;function ti(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",xe,!1),L===null){let F="webgl2";if(L=ti(F,E),L===null)throw ti(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,ot,Pe,It,Ie,A,w,V,ee,re,J,Re,ve,we,ct,ce,Se,Ue,Oe,Ee,lt,$e,Rt,D;function me(){at=new Vv(L),at.init(),$e=new bb(L,at),ot=new Fv(L,at,e,$e),Pe=new vb(L,at),ot.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),It=new qv(L),Ie=new rb,A=new xb(L,at,Pe,Ie,ot,$e,It),w=new Ov(M),V=new Hv(M),ee=new jm(L),Rt=new Nv(L,ee),re=new Gv(L,ee,It,Rt),J=new Yv(L,re,ee,It),Oe=new Xv(L,ot,A),ce=new kv(Ie),Re=new ib(M,w,V,at,ot,Rt,ce),ve=new Sb(M,Ie),we=new ab,ct=new db(at),Ue=new Dv(M,w,V,Pe,J,f,l),Se=new mb(M,J,ot),D=new Eb(L,It,ot,Pe),Ee=new Uv(L,at,It),lt=new Wv(L,at,It),It.programs=Re.programs,M.capabilities=ot,M.extensions=at,M.properties=Ie,M.renderLists=we,M.shadowMap=Se,M.state=Pe,M.info=It}me();let X=new Ah(M,L);this.xr=X,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(k,K,!1))},this.getSize=function(E){return E.set(k,K)},this.setSize=function(E,F,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,K=F,t.width=Math.floor(E*H),t.height=Math.floor(F*H),G===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(k*H,K*H).floor()},this.setDrawingBufferSize=function(E,F,G){k=E,K=F,H=G,t.width=Math.floor(E*G),t.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,F,G,W){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,F,G,W),Pe.viewport(I.copy(Z).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(se)},this.setScissor=function(E,F,G,W){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,F,G,W),Pe.scissor(U.copy(se).multiplyScalar(H).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){Pe.setScissorTest(ae=E)},this.setOpaqueSort=function(E){ne=E},this.setTransparentSort=function(E){j=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let O=!1;if(T!==null){let le=T.texture.format;O=le===Hl||le===Bl||le===zl}if(O){let le=T.texture.type,ge=le===Ni||le===Ui||le===na||le===vs||le===kl||le===Ol,Me=Ue.getClearColor(),Te=Ue.getClearAlpha(),ze=Me.r,Ve=Me.g,Le=Me.b;ge?(m[0]=ze,m[1]=Ve,m[2]=Le,m[3]=Te,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=ze,v[1]=Ve,v[2]=Le,v[3]=Te,L.clearBufferiv(L.COLOR,0,v))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue.dispose(),we.dispose(),ct.dispose(),Ie.dispose(),w.dispose(),V.dispose(),J.dispose(),Rt.dispose(),D.dispose(),Re.dispose(),X.dispose(),X.removeEventListener("sessionstart",rd),X.removeEventListener("sessionend",sd),jr.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=It.autoReset,F=Se.enabled,G=Se.autoUpdate,W=Se.needsUpdate,O=Se.type;me(),It.autoReset=E,Se.enabled=F,Se.autoUpdate=G,Se.needsUpdate=W,Se.type=O}function xe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){let F=E.target;F.removeEventListener("dispose",Ye),zt(F)}function zt(E){yn(E),Ie.remove(E)}function yn(E){let F=Ie.get(E).programs;F!==void 0&&(F.forEach(function(G){Re.releaseProgram(G)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,O,le){F===null&&(F=pt);let ge=O.isMesh&&O.matrixWorld.determinant()<0,Me=mm(E,F,G,W,O);Pe.setMaterial(W,ge);let Te=G.index,ze=1;if(W.wireframe===!0){if(Te=re.getWireframeAttribute(G),Te===void 0)return;ze=2}let Ve=G.drawRange,Le=G.attributes.position,ut=Ve.start*ze,gt=(Ve.start+Ve.count)*ze;le!==null&&(ut=Math.max(ut,le.start*ze),gt=Math.min(gt,(le.start+le.count)*ze)),Te!==null?(ut=Math.max(ut,0),gt=Math.min(gt,Te.count)):Le!=null&&(ut=Math.max(ut,0),gt=Math.min(gt,Le.count));let Jt=gt-ut;if(Jt<0||Jt===1/0)return;Rt.setup(O,W,Me,G,Te);let Bt,ft=Ee;if(Te!==null&&(Bt=ee.get(Te),ft=lt,ft.setIndex(Bt)),O.isMesh)W.wireframe===!0?(Pe.setLineWidth(W.wireframeLinewidth*Wt()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(O.isLine){let De=W.linewidth;De===void 0&&(De=1),Pe.setLineWidth(De*Wt()),O.isLineSegments?ft.setMode(L.LINES):O.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else O.isPoints?ft.setMode(L.POINTS):O.isSprite&&ft.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ft.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ft.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let De=O._multiDrawStarts,xn=O._multiDrawCounts,vt=O._multiDrawCount,di=Te?ee.get(Te).bytesPerElement:1,Fs=Ie.get(W).currentProgram.getUniforms();for(let Wn=0;Wn<vt;Wn++)Fs.setValue(L,"_gl_DrawID",Wn),ft.render(De[Wn]/di,xn[Wn])}else if(O.isInstancedMesh)ft.renderInstances(ut,Jt,O.count);else if(G.isInstancedBufferGeometry){let De=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xn=Math.min(G.instanceCount,De);ft.renderInstances(ut,Jt,xn)}else ft.render(ut,Jt)};function yt(E,F,G){E.transparent===!0&&E.side===Xt&&E.forceSinglePass===!1?(E.side=Ln,E.needsUpdate=!0,Uo(E,F,G),E.side=gi,E.needsUpdate=!0,Uo(E,F,G),E.side=Xt):Uo(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=ct.get(G),p.init(F),b.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let le=O.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){let Me=le[ge];yt(Me,G,O),W.add(Me)}else yt(le,G,O),W.add(le)}),b.pop(),p=null,W},this.compileAsync=function(E,F,G=null){let W=this.compile(E,F,G);return new Promise(O=>{function le(){if(W.forEach(function(ge){Ie.get(ge).currentProgram.isReady()&&W.delete(ge)}),W.size===0){O(E);return}setTimeout(le,10)}at.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let hi=null;function $i(E){hi&&hi(E)}function rd(){jr.stop()}function sd(){jr.start()}let jr=new Jf;jr.setAnimationLoop($i),typeof self<"u"&&jr.setContext(self),this.setAnimationLoop=function(E){hi=E,X.setAnimationLoop(E),E===null?jr.stop():jr.start()},X.addEventListener("sessionstart",rd),X.addEventListener("sessionend",sd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,T),p=ct.get(E,b.length),p.init(F),b.push(p),Ne.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Ne),_e=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,_e),g=we.get(E,S.length),g.init(),S.push(g),X.enabled===!0&&X.isPresenting===!0){let le=M.xr.getDepthSensingMesh();le!==null&&uu(le,F,-1/0,M.sortObjects)}uu(E,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ne,j),Xe=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Xe&&Ue.addToRenderList(g,E),this.info.render.frame++,oe===!0&&ce.beginShadows();let G=p.state.shadowsArray;Se.render(G,E,F),oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let le=F.cameras;if(O.length>0)for(let ge=0,Me=le.length;ge<Me;ge++){let Te=le[ge];od(W,O,E,Te)}Xe&&Ue.render(E);for(let ge=0,Me=le.length;ge<Me;ge++){let Te=le[ge];ad(g,E,Te,Te.viewport)}}else O.length>0&&od(W,O,E,F),Xe&&Ue.render(E),ad(g,E,F);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(M,E,F),Rt.resetDefaultState(),x=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],oe===!0&&ce.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function uu(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){W&&He.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);let ge=J.update(E),Me=E.material;Me.visible&&g.push(E,ge,Me,G,He.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let ge=J.update(E),Me=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),He.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),He.copy(ge.boundingSphere.center)),He.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(Me)){let Te=ge.groups;for(let ze=0,Ve=Te.length;ze<Ve;ze++){let Le=Te[ze],ut=Me[Le.materialIndex];ut&&ut.visible&&g.push(E,ge,ut,G,He.z,Le)}}else Me.visible&&g.push(E,ge,Me,G,He.z,null)}}let le=E.children;for(let ge=0,Me=le.length;ge<Me;ge++)uu(le[ge],F,G,W)}function ad(E,F,G,W){let O=E.opaque,le=E.transmissive,ge=E.transparent;p.setupLightsView(G),oe===!0&&ce.setGlobalState(M.clippingPlanes,G),W&&Pe.viewport(I.copy(W)),O.length>0&&No(O,F,G),le.length>0&&No(le,F,G),ge.length>0&&No(ge,F,G),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function od(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Yn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?zr:Ni,minFilter:Or,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let le=p.state.transmissionRenderTarget[W.id],ge=W.viewport||I;le.setSize(ge.z,ge.w);let Me=M.getRenderTarget();M.setRenderTarget(le),M.getClearColor(q),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Xe&&Ue.render(G);let Te=M.toneMapping;M.toneMapping=ar;let ze=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),oe===!0&&ce.setGlobalState(M.clippingPlanes,W),No(E,G,W),A.updateMultisampleRenderTarget(le),A.updateRenderTargetMipmap(le),at.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Le=0,ut=F.length;Le<ut;Le++){let gt=F[Le],Jt=gt.object,Bt=gt.geometry,ft=gt.material,De=gt.group;if(ft.side===Xt&&Jt.layers.test(W.layers)){let xn=ft.side;ft.side=Ln,ft.needsUpdate=!0,ld(Jt,G,W,Bt,ft,De),ft.side=xn,ft.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(le),A.updateRenderTargetMipmap(le))}M.setRenderTarget(Me),M.setClearColor(q,$),ze!==void 0&&(W.viewport=ze),M.toneMapping=Te}function No(E,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,le=E.length;O<le;O++){let ge=E[O],Me=ge.object,Te=ge.geometry,ze=W===null?ge.material:W,Ve=ge.group;Me.layers.test(G.layers)&&ld(Me,F,G,Te,ze,Ve)}}function ld(E,F,G,W,O,le){E.onBeforeRender(M,F,G,W,O,le),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(M,F,G,W,E,le),O.transparent===!0&&O.side===Xt&&O.forceSinglePass===!1?(O.side=Ln,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,E,le),O.side=gi,O.needsUpdate=!0,M.renderBufferDirect(G,F,W,O,E,le),O.side=Xt):M.renderBufferDirect(G,F,W,O,E,le),E.onAfterRender(M,F,G,W,O,le)}function Uo(E,F,G){F.isScene!==!0&&(F=pt);let W=Ie.get(E),O=p.state.lights,le=p.state.shadowsArray,ge=O.state.version,Me=Re.getParameters(E,O.state,le,F,G),Te=Re.getProgramCacheKey(Me),ze=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?V:w).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",Ye),ze=new Map,W.programs=ze);let Ve=ze.get(Te);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===ge)return ud(E,Me),Ve}else Me.uniforms=Re.getUniforms(E),E.onBeforeCompile(Me,M),Ve=Re.acquireProgram(Me,Te),ze.set(Te,Ve),W.uniforms=Me.uniforms;let Le=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Le.clippingPlanes=ce.uniform),ud(E,Me),W.needsLights=vm(E),W.lightsStateVersion=ge,W.needsLights&&(Le.ambientLightColor.value=O.state.ambient,Le.lightProbe.value=O.state.probe,Le.directionalLights.value=O.state.directional,Le.directionalLightShadows.value=O.state.directionalShadow,Le.spotLights.value=O.state.spot,Le.spotLightShadows.value=O.state.spotShadow,Le.rectAreaLights.value=O.state.rectArea,Le.ltc_1.value=O.state.rectAreaLTC1,Le.ltc_2.value=O.state.rectAreaLTC2,Le.pointLights.value=O.state.point,Le.pointLightShadows.value=O.state.pointShadow,Le.hemisphereLights.value=O.state.hemi,Le.directionalShadowMap.value=O.state.directionalShadowMap,Le.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Le.spotShadowMap.value=O.state.spotShadowMap,Le.spotLightMatrix.value=O.state.spotLightMatrix,Le.spotLightMap.value=O.state.spotLightMap,Le.pointShadowMap.value=O.state.pointShadowMap,Le.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Ve,W.uniformsList=null,Ve}function cd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=aa.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ud(E,F){let G=Ie.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function mm(E,F,G,W,O){F.isScene!==!0&&(F=pt),A.resetTextureUnits();let le=F.fog,ge=W.isMeshStandardMaterial?F.environment:null,Me=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:tr,Te=(W.isMeshStandardMaterial?V:w).get(W.envMap||ge),ze=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Le=!!G.morphAttributes.position,ut=!!G.morphAttributes.normal,gt=!!G.morphAttributes.color,Jt=ar;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Jt=M.toneMapping);let Bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=Bt!==void 0?Bt.length:0,De=Ie.get(W),xn=p.state.lights;if(oe===!0&&(_e===!0||E!==_)){let Pn=E===_&&W.id===x;ce.setState(W,E,Pn)}let vt=!1;W.version===De.__version?(De.needsLights&&De.lightsStateVersion!==xn.state.version||De.outputColorSpace!==Me||O.isBatchedMesh&&De.batching===!1||!O.isBatchedMesh&&De.batching===!0||O.isBatchedMesh&&De.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&De.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&De.instancing===!1||!O.isInstancedMesh&&De.instancing===!0||O.isSkinnedMesh&&De.skinning===!1||!O.isSkinnedMesh&&De.skinning===!0||O.isInstancedMesh&&De.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&De.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&De.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&De.instancingMorph===!1&&O.morphTexture!==null||De.envMap!==Te||W.fog===!0&&De.fog!==le||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ce.numPlanes||De.numIntersection!==ce.numIntersection)||De.vertexAlphas!==ze||De.vertexTangents!==Ve||De.morphTargets!==Le||De.morphNormals!==ut||De.morphColors!==gt||De.toneMapping!==Jt||De.morphTargetsCount!==ft)&&(vt=!0):(vt=!0,De.__version=W.version);let di=De.currentProgram;vt===!0&&(di=Uo(W,F,O));let Fs=!1,Wn=!1,Da=!1,Ut=di.getUniforms(),ni=De.uniforms;if(Pe.useProgram(di.program)&&(Fs=!0,Wn=!0,Da=!0),W.id!==x&&(x=W.id,Wn=!0),Fs||_!==E){Pe.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),Mf(he),wf(he),Ut.setValue(L,"projectionMatrix",he)):Ut.setValue(L,"projectionMatrix",E.projectionMatrix),Ut.setValue(L,"viewMatrix",E.matrixWorldInverse);let kn=Ut.map.cameraPosition;kn!==void 0&&kn.setValue(L,Fe.setFromMatrixPosition(E.matrixWorld)),ot.logarithmicDepthBuffer&&Ut.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ut.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,Wn=!0,Da=!0)}if(O.isSkinnedMesh){Ut.setOptional(L,O,"bindMatrix"),Ut.setOptional(L,O,"bindMatrixInverse");let Pn=O.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ut.setValue(L,"boneTexture",Pn.boneTexture,A))}O.isBatchedMesh&&(Ut.setOptional(L,O,"batchingTexture"),Ut.setValue(L,"batchingTexture",O._matricesTexture,A),Ut.setOptional(L,O,"batchingIdTexture"),Ut.setValue(L,"batchingIdTexture",O._indirectTexture,A),Ut.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ut.setValue(L,"batchingColorTexture",O._colorsTexture,A));let ii=G.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&Oe.update(O,G,di),(Wn||De.receiveShadow!==O.receiveShadow)&&(De.receiveShadow=O.receiveShadow,Ut.setValue(L,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ni.envMap.value=Te,ni.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(ni.envMapIntensity.value=F.environmentIntensity),Wn&&(Ut.setValue(L,"toneMappingExposure",M.toneMappingExposure),De.needsLights&&gm(ni,Da),le&&W.fog===!0&&ve.refreshFogUniforms(ni,le),ve.refreshMaterialUniforms(ni,W,H,K,p.state.transmissionRenderTarget[E.id]),aa.upload(L,cd(De),ni,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(aa.upload(L,cd(De),ni,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ut.setValue(L,"center",O.center),Ut.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ut.setValue(L,"normalMatrix",O.normalMatrix),Ut.setValue(L,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Pn=W.uniformsGroups;for(let kn=0,hu=Pn.length;kn<hu;kn++){let Qr=Pn[kn];D.update(Qr,di),D.bind(Qr,di)}}return di}function gm(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function vm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,F,G){Ie.get(E.texture).__webglTexture=F,Ie.get(E.depthTexture).__webglTexture=G;let W=Ie.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let G=Ie.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){T=E,C=F,P=G;let W=!0,O=null,le=!1,ge=!1;if(E){let Te=Ie.get(E);if(Te.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Te.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Te.__hasExternalTextures)A.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Le=E.depthTexture;if(Te.__boundDepthTexture!==Le){if(Le!==null&&Ie.has(Le)&&(E.width!==Le.image.width||E.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ge=!0);let Ve=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[F])?O=Ve[F][G]:O=Ve[F],le=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?O=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?O=Ve[G]:O=Ve,I.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else I.copy(Z).multiplyScalar(H).floor(),U.copy(se).multiplyScalar(H).floor(),B=ae;if(Pe.bindFramebuffer(L.FRAMEBUFFER,O)&&W&&Pe.drawBuffers(E,O),Pe.viewport(I),Pe.scissor(U),Pe.setScissorTest(B),le){let Te=Ie.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,G)}else if(ge){let Te=Ie.get(E.texture),ze=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.__webglTexture,G||0,ze)}x=-1},this.readRenderTargetPixels=function(E,F,G,W,O,le,ge){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){Pe.bindFramebuffer(L.FRAMEBUFFER,Me);try{let Te=E.texture,ze=Te.format,Ve=Te.type;if(!ot.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-O&&L.readPixels(F,G,W,O,$e.convert(ze),$e.convert(Ve),le)}finally{let Te=T!==null?Ie.get(T).__webglFramebuffer:null;Pe.bindFramebuffer(L.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,O,le,ge){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){let Te=E.texture,ze=Te.format,Ve=Te.type;if(!ot.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-O){Pe.bindFramebuffer(L.FRAMEBUFFER,Me);let Le=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Le),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),L.readPixels(F,G,W,O,$e.convert(ze),$e.convert(Ve),0);let ut=T!==null?Ie.get(T).__webglFramebuffer:null;Pe.bindFramebuffer(L.FRAMEBUFFER,ut);let gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _f(L,gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Le),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.deleteBuffer(Le),L.deleteSync(gt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let W=Math.pow(2,-G),O=Math.floor(E.image.width*W),le=Math.floor(E.image.height*W),ge=F!==null?F.x:0,Me=F!==null?F.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ge,Me,O,le),Pe.unbindTexture()};let xm=L.createFramebuffer(),bm=L.createFramebuffer();this.copyTextureToTexture=function(E,F,G=null,W=null,O=0,le=null){E.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],F=arguments[2],le=arguments[3]||0,G=null),le===null&&(O!==0?(xs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=O,O=0):le=0);let ge,Me,Te,ze,Ve,Le,ut,gt,Jt,Bt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(G!==null)ge=G.max.x-G.min.x,Me=G.max.y-G.min.y,Te=G.isBox3?G.max.z-G.min.z:1,ze=G.min.x,Ve=G.min.y,Le=G.isBox3?G.min.z:0;else{let ii=Math.pow(2,-O);ge=Math.floor(Bt.width*ii),Me=Math.floor(Bt.height*ii),E.isDataArrayTexture?Te=Bt.depth:E.isData3DTexture?Te=Math.floor(Bt.depth*ii):Te=1,ze=0,Ve=0,Le=0}W!==null?(ut=W.x,gt=W.y,Jt=W.z):(ut=0,gt=0,Jt=0);let ft=$e.convert(F.format),De=$e.convert(F.type),xn;F.isData3DTexture?(A.setTexture3D(F,0),xn=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),xn=L.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),xn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let vt=L.getParameter(L.UNPACK_ROW_LENGTH),di=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Fs=L.getParameter(L.UNPACK_SKIP_PIXELS),Wn=L.getParameter(L.UNPACK_SKIP_ROWS),Da=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Bt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Bt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ve),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Le);let Ut=E.isDataArrayTexture||E.isData3DTexture,ni=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ii=Ie.get(E),Pn=Ie.get(F),kn=Ie.get(ii.__renderTarget),hu=Ie.get(Pn.__renderTarget);Pe.bindFramebuffer(L.READ_FRAMEBUFFER,kn.__webglFramebuffer),Pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,hu.__webglFramebuffer);for(let Qr=0;Qr<Te;Qr++)Ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,O,Le+Qr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,le,Jt+Qr)),L.blitFramebuffer(ze,Ve,ge,Me,ut,gt,ge,Me,L.DEPTH_BUFFER_BIT,L.NEAREST);Pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||Ie.has(E)){let ii=Ie.get(E),Pn=Ie.get(F);Pe.bindFramebuffer(L.READ_FRAMEBUFFER,xm),Pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,bm);for(let kn=0;kn<Te;kn++)Ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ii.__webglTexture,O,Le+kn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ii.__webglTexture,O),ni?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,le,Jt+kn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,le),O!==0?L.blitFramebuffer(ze,Ve,ge,Me,ut,gt,ge,Me,L.COLOR_BUFFER_BIT,L.NEAREST):ni?L.copyTexSubImage3D(xn,le,ut,gt,Jt+kn,ze,Ve,ge,Me):L.copyTexSubImage2D(xn,le,ut,gt,ze,Ve,ge,Me);Pe.bindFramebuffer(L.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ni?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(xn,le,ut,gt,Jt,ge,Me,Te,ft,De,Bt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(xn,le,ut,gt,Jt,ge,Me,Te,ft,Bt.data):L.texSubImage3D(xn,le,ut,gt,Jt,ge,Me,Te,ft,De,Bt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,ut,gt,ge,Me,ft,De,Bt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,ut,gt,Bt.width,Bt.height,ft,Bt.data):L.texSubImage2D(L.TEXTURE_2D,le,ut,gt,ge,Me,ft,De,Bt);L.pixelStorei(L.UNPACK_ROW_LENGTH,vt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,di),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fs),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Da),le===0&&F.generateMipmaps&&L.generateMipmap(xn),Pe.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,W=null,O=0){return E.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,W,O)},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Pe.unbindTexture()},this.resetState=function(){C=0,P=0,T=null,Pe.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}});var Ch,_c,tp=bn(()=>{Tn();Ch="varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",_c=class{constructor(e){this.r=e;this.s=new rr;this.cam=new fs(-1,1,1,-1,0,1);this.tint=new N(1,1,1);this.bright=new qt({vertexShader:Ch,uniforms:{t:{value:null},k:{value:.92}},fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float k; void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(k,k+.6,l),1.);}"});this.blur=new qt({vertexShader:Ch,uniforms:{t:{value:null},d:{value:new Je}},fragmentShader:"varying vec2 v; uniform sampler2D t; uniform vec2 d; void main(){vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.);}"});this.final=new qt({vertexShader:Ch,uniforms:{t:{value:null},tb:{value:null},tl:{value:null},td:{value:null},tint:{value:this.tint},sat:{value:1},bloom:{value:.55},dof:{value:1},near:{value:.5},far:{value:120},focus:{value:17},rng:{value:9},wipe:{value:0},wc:{value:new Je(.5,.5)},wcol:{value:new ye("#0d0a1c")},kind:{value:0},asp:{value:1.77},vig:{value:.32},time:{value:0},flash:{value:new dt(1,1,1,0)},bri:{value:1},heat:{value:0}},fragmentShader:`varying vec2 v; uniform sampler2D t,tb,tl,td; uniform vec3 tint,wcol; uniform vec4 flash; uniform vec2 wc; uniform float sat,bloom,dof,near,far,focus,rng,wipe,kind,asp,vig,time,bri,heat;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 u=v; if(heat>0.) u.x+=sin(v.y*90.+time*5.)*.0009*heat; float z=texture2D(td,u).r; float dist=near*far/(far-z*(far-near)); vec3 c=texture2D(t,u).rgb; float k=smoothstep(.0,1.,clamp((abs(dist-focus)-rng*.45)/rng,0.,1.))*dof; c=mix(c,texture2D(tl,u).rgb,k); c+=texture2D(tb,u).rgb*bloom; c*=tint*bri; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=c*(1.+c*.12)/(1.+c*.3)*1.12; c=pow(max(c,0.),vec3(1.04));
 vec2 q=(v-.5)*vec2(1.,.9); c*=1.-vig*smoothstep(.12,.62,dot(q,q)*2.); c=mix(c,flash.rgb,flash.a);
 if(wipe>0.){ float m=0.; if(kind<.5){ float r=length((v-wc)*vec2(asp,1.)); m=step((1.-wipe)*1.25*max(asp,1.)*.8,r); } else if(kind<1.5){ vec2 g=floor(v*vec2(asp,1.)*14.); float a=atan(v.y-.5,(v.x-.5)*asp)/6.2832+.5; float r=length((v-.5)*vec2(asp,1.)); m=step(fract(a*3.+r*1.2)*.72+h(g)*.28,wipe*1.02); } else m=wipe; c=mix(c,wcol,m); }
 c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c+(h(v*917.+time)-.5)*.008,1.); }`});this.quality={bloom:!0,dof:!0};this.q=new et(new mn(2,2),this.bright),this.q.frustumCulled=!1,this.s.add(this.q),this.size(16,16)}size(e,t){for(let s of[this.rt,this.a,this.b,this.c,this.d])s?.dispose();let n={type:zr,minFilter:In,magFilter:In,depthBuffer:!1};this.rt=new Yn(e,t,{...n,depthBuffer:!0,magFilter:In}),this.rt.depthTexture=new hs(e,t,Ui);let r=s=>new Yn(Math.max(1,e/s|0),Math.max(1,t/s|0),n);this.a=r(4),this.b=r(4),this.c=r(3),this.d=r(3)}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.cam)}render(e,t,n){let r=this.r,s=this.blur.uniforms,a=this.final.uniforms;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let o=this.a.width,l=this.a.height;if(this.quality.bloom){this.bright.uniforms.t.value=this.rt.texture,this.pass(this.bright,this.a);for(let c of[1,2.2])s.t.value=this.a.texture,s.d.value.set(c/o,0),this.pass(this.blur,this.b),s.t.value=this.b.texture,s.d.value.set(0,c/l),this.pass(this.blur,this.a)}this.quality.dof&&(s.t.value=this.rt.texture,s.d.value.set(1/this.c.width,0),this.pass(this.blur,this.d),s.t.value=this.d.texture,s.d.value.set(0,1/this.c.height),this.pass(this.blur,this.c)),a.t.value=this.rt.texture,a.tb.value=this.a.texture,a.tl.value=this.c.texture,a.td.value=this.rt.depthTexture,a.near.value=t.near,a.far.value=t.far,a.sat.value=n,a.dof.value=this.quality.dof?1:0,a.bloom.value=this.quality.bloom?.55:0,a.asp.value=t.aspect,a.time.value=performance.now()/1e3%100,this.pass(this.final,null)}}});function Oi(i){for(let e in Vt)i.uniforms[e]=Vt[e]}var Vt,Tb,Ab,Rb,ki,zi=bn(()=>{Tn();Vt={uTime:{value:0},uPlayer:{value:new N},uPScr:{value:new N(0,0,0)},uGlow:{value:1.6},uCloud:{value:.25},uWind:{value:1},uAspect:{value:1.77},uFade:{value:1}},Tb=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vno(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`,Ab=`
float cloudShade(vec3 w){ if(uCloud<=0.)return 1.; vec2 p=w.xz*.085+vec2(uTime*.022,uTime*.012); float n=vno(p)*.65+vno(p*2.3+7.)*.35; return 1.-uCloud*smoothstep(.5,.66,n);}
`,Rb=`
void seeThrough(vec3 base, vec2 scr){ if(uFade>.5 && base.z>uPlayer.z+.45 && base.z<uPlayer.z+7.){ vec2 d=(scr-uPScr.xy)*vec2(uAspect,1.); float r=length(d*vec2(1.,.8)); if(r<.17){ vec2 q=mod(floor(gl_FragCoord.xy/2.),2.); float t=(q.x+q.y*2.+.5)/4.; if(t<1.25-r*5.6)discard; } } }
`,ki=`uniform float uTime,uGlow,uCloud,uAspect,uFade; uniform vec3 uPlayer,uPScr;
`+Tb+Ab+Rb});function Ib(i,e){let t=[],n=i[1]??"fauve";np[i[0]].forEach((s,a)=>t.push([Cb[a],s])),np[n].forEach((s,a)=>{(i[1]||a<4)&&t.push([a===0?i[1]?4:1:Pb[a],s])});for(let s of e.split(" ").filter(Boolean)){let[a,o]=s.split(":");t.push([+a,o])}let r=new Set;return t.sort((s,a)=>s[0]-a[0]).filter(s=>!r.has(s[1])&&r.add(s[1]))}var Ss,nt,np,Cb,Pb,ie,ip,Lb,Ph,vo,Bi,lr,bi=bn(()=>{Ss=[],nt={},np={fauve:["charge","griffe","hurlement","feinte","lechouille","ruee"],seve:["feuillard","graines","racinage","rosee","photosynthese","canopee"],braise:["flammeche","cendres","tison","trempe","fournaise","eruption"],onde:["giclee","ecume","ressac","brume","maree","maelstrom"],roche:["caillou","carapace","sables","fissure","eboulis","meteore"],rafale:["brise","pique","girouette","danse","cisaille","cyclone"],foudre:["etincelle","survolt","morsurevolt","statique","arc","orage"],givre:["frimas","verglas","gelure","manteau","stalactite","blizzard"],venin:["crachat","miasmes","crochets","spores","acide","fleau"],songe:["reverie","berceuse","presage","miroir","devoreve","cauchemar"],ombre:["griffombre","embuscade","eclipse","vorace","noirceur","neant"],lueur:["lueurette","eblouir","halo","prisme","aurore","couronne"],rouage:["engrenage","remontage","contretemps","foret","balancier","marteau"]},Cb=[1,7,13,20,28,38],Pb=[1,10,17,24,33,43];ie=(i,e,t,n,r,s,a,o,l,c,u,h={})=>{let d=n.split(" ").map(Number),f=d.reduce((p,S)=>p+S,0),m=t.split("/"),v={commun:190,"peu commun":120,rare:70,\u00E9pique:40,l\u00E9gendaire:9}[r],g={id:i,nom:e,types:m,base:d,rar:r,comp:s,nimbe:a,capt:Math.max(6,Math.round(v*Math.min(1.15,330/f)*(f>330?330/f:1))),taille:o,poids:l,hab:c,desc:u,evo:(h.evo??[]).map(([p,S])=>({to:p,c:S})),learn:Ib(m,h.own??""),heures:h.heures,stade:h.st??1,xp:Math.round(f*.34*(f>400?1.35:f>330?1.15:1)),anim:h.anim??"marche"};Ss.push(g),nt[e]=g},ip=["aube"],Lb=["zenith"],Ph=["crepuscule"],vo=["nuit"],Bi=["aube","zenith"],lr=["crepuscule","nuit"];ie(1,"Mousselin","seve","50 48 48 56 52 56","rare","timide",3,.6,7,"Offert par l\u2019Archiviste","La mousse de son dos boit la ros\xE9e. Quand il a peur, il s\u2019allonge et devient un talus.",{evo:[["Sylvandre",{lv:16}]]});ie(2,"Sylvandre","seve","66 62 62 76 68 71","rare","gardien",4,1.3,38,"Offert par l\u2019Archiviste","Ses bois bourgeonnent au printemps et perdent leurs feuilles \xE0 l\u2019automne. On y lit la saison.",{evo:[["Cervor\xEAt",{lv:34}]],st:2,own:"18:rosee"});ie(3,"Cervor\xEAt","seve/lueur","86 78 82 102 88 84","\xE9pique","gardien",5,2.4,160,"Offert par l\u2019Archiviste","L\xE0 o\xF9 il se couche, une for\xEAt se l\xE8ve. Les plus vieux bois de Cadrane sont ses anciens lits.",{st:3,own:"34:verdoiement"});ie(4,"Tisonnet","braise","52 58 56 48 46 50","rare","curieux",3,.5,9,"Offert par l\u2019Archiviste","Ses \xE9cailles gardent la chaleur du jour. Roul\xE9 en boule, il remplace une bouillotte.",{evo:[["Forgolin",{lv:16}]]});ie(5,"Forgolin","braise","68 78 74 58 60 66","rare","joueur",4,1.2,52,"Offert par l\u2019Archiviste","Il mart\xE8le le minerai de ses griffes et go\xFBte chaque alliage. Il est tr\xE8s difficile.",{evo:[["Pangoforge",{lv:34}]],st:2,own:"18:trempe"});ie(6,"Pangoforge","braise/rouage","88 104 104 68 76 80","\xE9pique","gardien",6,2.2,240,"Offert par l\u2019Archiviste","Un haut-fourneau vivant. Les Aiguilles du Grand Cadran furent forg\xE9es sur son dos.",{st:3,own:"34:forgeage"});ie(7,"Lotlune","onde","54 44 48 58 54 52","rare","joueur",3,.6,6,"Offert par l\u2019Archiviste","Le croissant de son front suit la vraie lune, celle d\u2019avant. Il est toujours en avance d\u2019un jour.",{evo:[["Nagelune",{lv:16}]],anim:"rampe"});ie(8,"Nagelune","onde","70 56 62 80 72 66","rare","curieux",4,1.4,35,"Offert par l\u2019Archiviste","Ses branchies tracent des arcs argent\xE9s dans l\u2019eau noire. Les p\xEAcheurs s\u2019y rep\xE8rent.",{evo:[["S\xE9l\xE9nageoire",{lv:34}]],st:2,own:"18:brume",anim:"rampe"});ie(9,"S\xE9l\xE9nageoire","onde/songe","94 70 78 106 96 76","\xE9pique","gardien",5,3.1,180,"Offert par l\u2019Archiviste","Il porte un \xE9clat de la lune perdue. Les mar\xE9es lui ob\xE9issent par politesse.",{st:3,own:"34:lunaison",anim:"flotte"});ie(10,"Grignotin","fauve","45 48 42 34 40 58","commun","curieux",2,.3,2,"Plaine des Ros\xE9es","Il porte la m\xEAme noisette sur la t\xEAte toute sa vie. La perdre est une affaire d\u2019honneur.",{evo:[["Loirgueil",{lv:14}]],heures:Bi});ie(11,"Loirgueil","fauve","78 86 66 50 62 84","peu commun","gardien",4,1.3,40,"Plaine des Ros\xE9es","Sa queue annel\xE9e fait office d\u2019\xE9tendard. Il accueille les orphelins de toutes les esp\xE8ces.",{st:2});ie(12,"Plumiau","rafale","42 46 38 42 38 62","commun","fuyard",2,.3,1,"Plaine des Ros\xE9es","Sa houppe indique le vent avec une pr\xE9cision vexante pour les vraies girouettes.",{evo:[["Girouaile",{lv:13}]],heures:Bi,anim:"vol"});ie(13,"Girouaile","rafale","58 62 52 58 52 82","peu commun","curieux",3,.9,12,"Plaine des Ros\xE9es","Quand il se perche sur un toit, le temps change dans l\u2019heure.",{evo:[["Z\xE9phalcon",{lv:30}]],st:2,anim:"vol"});ie(14,"Z\xE9phalcon","rafale","76 94 68 78 68 112","rare","gardien",4,1.7,30,"Cr\xEAtes d\u2019Ardoise","Ses rubans de plumes sifflent un accord diff\xE9rent pour chaque vent.",{st:3,anim:"vol",own:"30:cisaille"});ie(15,"Chenillume","lueur","44 34 42 46 44 34","commun","paisible",2,.3,2,"Plaine des Ros\xE9es, Sylvombre","Chaque anneau s\u2019allume au rythme de sa digestion. Tr\xE8s lumineuse apr\xE8s le d\xEEner.",{evo:[["Cocolampe",{lv:9}]],anim:"rampe"});ie(16,"Cocolampe","lueur","56 30 78 50 66 20","peu commun","dormeur",4,.7,9,"Sylvombre","Une lanterne qui r\xEAve. L\u2019heure \xE0 laquelle elle s\u2019ouvre d\xE9cide de ce qu\u2019elle devient.",{evo:[["Solombelle",{lv:18,phase:"zenith"}],["Lunombelle",{lv:18,phase:"nuit"}],["Solombelle",{lv:18,phase:"aube"}],["Lunombelle",{lv:18,phase:"crepuscule"}]],st:2,anim:"flotte"});ie(17,"Solombelle","lueur/braise","70 56 62 98 74 92","rare","joueur",3,1.3,11,"Sylvombre, le jour","N\xE9e en plein jour. Ses ailes concentrent le soleil : ne jamais la poser sur du papier.",{st:3,heures:Bi,anim:"vol"});ie(18,"Lunombelle","songe/lueur","74 48 64 100 86 80","rare","paisible",3,1.3,11,"Sylvombre, la nuit","N\xE9e dans le noir. La poussi\xE8re de ses ailes donne des r\xEAves dont on se souvient.",{st:3,heures:lr,anim:"vol"});ie(19,"T\xEAtarseau","onde","52 44 50 42 46 40","commun","curieux",2,.4,6,"Mares de la plaine","Il a trouv\xE9 ce seau et refuse d\u2019en sortir. Personne n\u2019ose lui dire qu\u2019il fuit.",{evo:[["Crapuisard",{lv:20}]],anim:"bond"});ie(20,"Crapuisard","onde/roche","98 78 92 62 74 38","peu commun","paisible",5,1.8,210,"Vieux puits","Le seau est devenu puits. On y jette des pi\xE8ces ; il les rend, avec des v\u0153ux de son choix.",{st:2,anim:"bond"});ie(21,"Champidou","seve/venin","56 40 48 48 48 36","commun","paisible",2,.4,5,"Sylvombre","Il \xE9ternue des spores et s\u2019excuse aussit\xF4t. Les spores, elles, ne s\u2019excusent pas.",{evo:[["Myc\xE9lion",{lv:24}]]});ie(22,"Myc\xE9lion","venin/seve","92 94 76 74 72 70","rare","agressif",4,1.9,130,"C\u0153ur de Sylvombre","Sa crini\xE8re est un champignon unique. Son rugissement s\xE8me la for\xEAt de demain.",{st:2});ie(23,"Louvio","ombre","48 56 42 46 42 62","peu commun","r\xF4deur",3,.6,10,"Lisi\xE8res, la nuit","La pointe de sa queue brille pour que sa m\xE8re le retrouve. Elle le retrouve toujours.",{evo:[["Vesperoup",{lv:26,phase:"nuit"}]],heures:lr});ie(24,"Vesperoup","ombre","78 104 68 78 68 104","rare","r\xF4deur",4,1.9,70,"Hautes lisi\xE8res, la nuit","Un morceau de ciel nocturne en forme de loup. Les constellations de sa crini\xE8re n\u2019existent plus ailleurs.",{st:2,heures:vo});ie(25,"Hiboulette","songe","50 32 46 58 56 42","commun","dormeur",2,.4,3,"Sylvombre, la nuit","Parfaitement ronde. Elle roule de sa branche en dormant et ne se r\xE9veille pas.",{evo:[["Cadranuit",{lv:25}]],heures:lr,anim:"vol"});ie(26,"Cadranuit","songe/rouage","84 58 78 104 90 66","rare","gardien",4,1.5,45,"Clochers et ruines","Son ventre donne l\u2019heure exacte d\u2019un pays qu\u2019on n\u2019a pas encore trouv\xE9.",{st:2,heures:lr,anim:"vol"});ie(27,"Coquiluit","lueur/onde","46 30 64 48 50 22","commun","paisible",3,.3,4,"Rivages et sous-bois humides","Sa coquille luit quand il pleut. Les enfants en font des processions.",{evo:[["Limaphare",{lv:22}]],anim:"rampe"});ie(28,"Limaphare","lueur/onde","88 50 104 88 86 30","rare","gardien",6,2.6,320,"C\xF4te de Nacre","Un phare qui avance d\u2019un m\xE8tre par nuit. Aucun navire n\u2019a jamais coul\xE9 sous sa garde.",{st:2,anim:"rampe"});ie(29,"Marcaillou","roche","50 54 58 28 38 44","commun","joueur",3,.5,18,"Collines, grottes","Il se roule dans le gravier jusqu\u2019\xE0 ce que le gravier reste.",{evo:[["Sangliroc",{lv:22}],["Sanglacial",{item:"coeur_givre"}]]});ie(30,"Sangliroc","roche","92 104 98 44 62 58","peu commun","agressif",5,1.8,280,"Cr\xEAtes d\u2019Ardoise","Il ouvre les tunnels que les mineurs croient avoir creus\xE9s.",{st:2,own:"22:ruee"});ie(31,"Sanglacial","givre/roche","88 96 92 66 76 64","rare","agressif",5,1.9,260,"N\xE9v\xE9 d\u2019Aubegivre","Ses d\xE9fenses de glace ne fondent pas : elles se souviennent d\u2019un hiver plus ancien.",{st:2});ie(32,"Abeillon","rafale/venin","40 54 40 42 38 66","commun","agressif",2,.3,1,"Plaine des Ros\xE9es, le jour","Ray\xE9 d\u2019or, il bourdonne en do. Un essaim fait un accord parfait.",{evo:[["Ruchelle",{lv:21}]],heures:Bi,anim:"vol"});ie(33,"Ruchelle","venin/lueur","78 64 84 88 82 60","peu commun","gardien",4,1.2,28,"Vergers","Sa robe est une ruche. Elle offre son miel aux polis et le reste aux autres.",{st:2,heures:Bi,anim:"vol"});ie(34,"Suiechat","braise/ombre","44 52 40 50 42 66","peu commun","joueur",2,.4,4,"Chemin\xE9es, cendres","N\xE9 d\u2019un conduit mal ramon\xE9. Il laisse des empreintes, jamais de traces d\u2019effraction.",{evo:[["Fumatou",{lv:25}]],heures:lr});ie(35,"Fumatou","braise/ombre","72 78 62 94 70 104","rare","r\xF4deur",3,1.3,14,"Mont Fournaise","Fait de fum\xE9e d\xE8s qu\u2019on l\u2019ignore, de chat d\xE8s qu\u2019on ouvre une bo\xEEte.",{st:2});ie(36,"Cabrioche","roche/rafale","50 56 52 32 42 58","commun","joueur",3,.7,20,"Cr\xEAtes d\u2019Ardoise","Elle saute d\u2019abord et regarde ensuite. Statistiquement, \xE7a marche.",{evo:[["Spiroc",{lv:26}]],anim:"bond"});ie(37,"Spiroc","roche/rafale","82 102 88 52 66 86","rare","gardien",5,1.9,140,"Hautes cr\xEAtes","Le vent souffle dans ses cornes en spirale : on dit que la montagne chante.",{st:2,anim:"bond"});ie(38,"Chuchauve","ombre/rafale","42 46 38 48 42 64","commun","fuyard",2,.4,2,"Grotte des \xC9chos","Elle r\xE9p\xE8te tout ce qu\u2019elle entend, avec trois jours de retard.",{evo:[["Murmurion",{lv:23}]],heures:void 0,anim:"vol"});ie(39,"Murmurion","ombre/rafale","74 74 64 92 72 102","peu commun","r\xF4deur",3,1.6,22,"Grotte des \xC9chos","Ses ailes gardent les secrets de la grotte. Il les \xE9change contre des fruits.",{st:2,anim:"vol"});ie(40,"Taupignon","rouage/roche","48 56 60 30 40 38","commun","curieux",3,.5,24,"Mines de Haut\xE9caille","Ses pattes sont des pignons. Personne ne sait qui les a pos\xE9s, lui non plus.",{evo:[["Foretaupe",{lv:25}]]});ie(41,"Foretaupe","rouage/roche","84 110 96 48 60 62","rare","agressif",5,1.7,190,"Mines profondes","Il fore droit devant. Les cartes des mines sont, en fait, sa biographie.",{st:2,own:"25:foret"});ie(42,"Quartzille","lueur/roche","44 38 58 56 56 46","peu commun","timide",3,.5,12,"Grotte des \xC9chos","Un l\xE9zard dont les cristaux poussent \xE0 la lumi\xE8re. Il collectionne les couchers de soleil.",{evo:[["Prismosaure",{item:"prisme_pur"}]]});ie(43,"Prismosaure","lueur/roche","80 66 98 108 94 56","\xE9pique","gardien",6,2.7,300,"Salles de cristal","La lumi\xE8re entre blanche et sort en arc-en-ciel, un peu flatt\xE9e.",{st:2});ie(44,"Scaraboule","roche","46 58 62 34 44 38","commun","paisible",3,.4,9,"D\xE9sert d\u2019Ambrelune","Il pousse une bille de sable depuis l\u2019enfance. Il l\u2019appelle Petit Soleil.",{evo:[["Scarasol",{lv:27,phase:"zenith"}]],heures:Bi});ie(45,"Scarasol","roche/braise","80 98 102 74 76 52","rare","gardien",6,1.7,170,"Temple des Sables","Petit Soleil a grandi. Le d\xE9sert lui doit la moiti\xE9 de sa chaleur.",{st:2,heures:Bi});ie(46,"Gerboisable","fauve/rafale","56 74 54 48 56 112","peu commun","fuyard",2,.5,3,"D\xE9sert d\u2019Ambrelune","Ses oreilles sont des voiles. Par bon vent, il ne touche plus le sol.",{anim:"bond"});ie(47,"Chacirage","songe/braise","68 72 60 94 74 96","rare","r\xF4deur",3,1.4,20,"Dunes, au cr\xE9puscule","On le voit l\xE0 o\xF9 il n\u2019est pas. L\xE0 o\xF9 il est, on ne voit rien.",{heures:lr});ie(48,"Cactipic","seve","52 56 56 40 46 32","commun","timide",3,.5,11,"D\xE9sert d\u2019Ambrelune","Il adore les c\xE2lins. C\u2019est tout le drame de sa vie.",{evo:[["Saguerrier",{lv:28}]]});ie(49,"Saguerrier","seve/roche","90 106 88 58 72 56","rare","gardien",5,2.5,180,"D\xE9sert profond","Il monte la garde devant les oasis. Il fleurit une nuit par an, et pleure un peu.",{st:2});ie(50,"Sabrelin","venin","44 58 42 46 42 62","commun","agressif",2,.8,5,"D\xE9sert d\u2019Ambrelune","Il nage sous le sable. Seule la pointe de sa queue d\xE9passe, et ce n\u2019est pas un hasard.",{evo:[["Cobrazier",{lv:27}]],anim:"rampe"});ie(51,"Cobrazier","venin/braise","78 88 70 98 74 80","rare","agressif",4,3.2,90,"Ruines ensabl\xE9es","Sa coiffe est un brasier. Les caravanes s\u2019y r\xE9chauffent, \xE0 distance raisonnable.",{st:2,anim:"rampe"});ie(52,"Pincoffre","onde/rouage","46 58 66 30 46 34","commun","timide",3,.4,12,"Plages de Nacre","Il a choisi un coffre au tr\xE9sor pour coquille. Le tr\xE9sor \xE9tait d\xE9j\xE0 parti. Il insiste.",{evo:[["Crabastion",{lv:26}]]});ie(53,"Crabastion","onde/rouage","82 100 116 48 78 40","rare","gardien",6,2.3,350,"Hauts-fonds","Il transporte un ch\xE2teau fort. Le pont-levis fonctionne ; le propri\xE9taire est absent.",{st:2});ie(54,"M\xE9dusine","onde/foudre","48 32 42 58 58 50","commun","paisible",2,.5,2,"Lagune, la nuit","Elle danse sur les vagues. Applaudir la fait rougir, puis gr\xE9siller.",{evo:[["M\xE9dorage",{lv:28}]],heures:lr,anim:"flotte"});ie(55,"M\xE9dorage","foudre/onde","84 50 72 110 96 74","rare","agressif",4,2.4,40,"Haute mer, par temps d\u2019orage","Un nuage tomb\xE9 \xE0 l\u2019eau qui n\u2019a jamais pardonn\xE9.",{st:2,heures:lr,anim:"flotte"});ie(56,"Hippocorail","onde","48 50 52 48 50 56","peu commun","fuyard",3,.5,4,"R\xE9cifs de Nacre","Une petite branche de corail qui a voulu voyager.",{evo:[["Chevalgue",{lv:27}]],anim:"flotte"});ie(57,"Chevalgue","onde/seve","82 90 78 78 80 92","rare","gardien",4,2,110,"R\xE9cifs de Nacre","Monture des chevaliers engloutis. Il attend encore les siens devant leurs heaumes vides.",{st:2,anim:"flotte"});ie(58,"Lanterlotte","ombre/onde","50 56 46 54 46 48","peu commun","r\xF4deur",3,.5,8,"Grotte abyssale","Son leurre est si joli qu\u2019elle s\u2019y laisse prendre elle-m\xEAme.",{evo:[["Abyssaire",{lv:30}]],anim:"flotte"});ie(59,"Abyssaire","ombre/onde","98 104 80 90 72 58","\xE9pique","agressif",4,3.6,260,"Grotte abyssale","La derni\xE8re lumi\xE8re que voient les imprudents. Elle est magnifique.",{st:2,anim:"flotte"});ie(60,"Tort\xEElot","onde/seve","54 40 66 44 56 24","peu commun","paisible",4,.6,22,"Lagune de Nacre","Un palmier a pris racine sur son dos. Ils n\xE9gocient les siestes \xE0 l\u2019ombre.",{evo:[["Archipelte",{lv:30}]]});ie(61,"Archipelte","onde/seve","118 72 114 76 92 28","\xE9pique","paisible",6,4.8,900,"Large de Port-Nacre","Figure sur certaines cartes. Les cartographes pr\xE9f\xE8rent ne plus en parler.",{st:2});ie(62,"Roselane","seve/rafale","72 68 60 84 76 88","peu commun","timide",3,1.7,16,"Marais de Fangeline","Immobile entre les roseaux, elle en compte un de plus chaque matin.",{heures:Bi});ie(63,"Vasouille","venin/roche","58 58 56 40 44 30","commun","dormeur",3,.7,30,"Marais de Fangeline","Prend des bains de boue de six jours. Le septi\xE8me, il se lave.",{evo:[["Alligorge",{lv:28}]]});ie(64,"Alligorge","venin/roche","102 110 94 60 68 48","rare","agressif",5,3.8,420,"Marais de Fangeline","Ce que vous preniez pour une \xEEle vous regarde.",{st:2});ie(65,"Libellame","rafale/rouage","62 98 62 62 58 110","rare","agressif",3,1.1,8,"Marais, \xE0 l\u2019aube","Quatre ailes, quatre lames. Tond la brume chaque matin avec un soin maniaque.",{heures:Bi,anim:"vol"});ie(66,"Follette","ombre/braise","40 30 40 62 54 64","commun","curieux",2,.3,.1,"Marais, la nuit","Une petite flamme perdue qui propose toujours de montrer le chemin.",{evo:[["Feufollaire",{lv:26}]],heures:vo,anim:"flotte"});ie(67,"Feufollaire","ombre/braise","70 50 72 112 88 78","rare","r\xF4deur",4,1.7,9,"Marais, la nuit","Porte la lanterne de quelqu\u2019un qui n\u2019est jamais rentr\xE9. Le cherche encore.",{st:2,heures:vo,anim:"flotte"});ie(68,"N\xE9nuf\xE9e","seve/songe","50 32 48 60 60 46","peu commun","joueur",3,.3,1,"Mares du marais","Dort dans une fleur ferm\xE9e. R\xE9veill\xE9e trop t\xF4t, elle boude jusqu\u2019au soir.",{evo:[["Lotusine",{lien:120}]],heures:Bi,anim:"flotte"});ie(69,"Lotusine","seve/songe","82 54 76 108 104 72","\xE9pique","paisible",4,1.4,12,"Jardins secrets","Elle n\u2019\xE9clot que pour quelqu\u2019un qui a su attendre avec elle.",{st:2,anim:"flotte"});ie(70,"Veaulcan","braise/roche","58 58 58 40 44 34","commun","paisible",3,.8,60,"Mont Fournaise","Broute de la braise et rumine du basalte. Le lait est servi tr\xE8s chaud.",{evo:[["Taurogne",{lv:30}]]});ie(71,"Taurogne","braise/roche","106 112 98 66 68 52","rare","agressif",6,2.6,640,"Mont Fournaise","La bosse de son dos est un volcan en activit\xE9. Son humeur aussi.",{st:2});ie(72,"Fourmilave","braise/rouage","84 88 82 72 66 62","peu commun","paisible",4,1.6,95,"Mont Fournaise","Aspire la lave par une trompe de cuivre et recrache des lingots.");ie(73,"Flambrose","braise/rafale","70 56 58 98 76 94","rare","paisible",3,1.8,14,"Lacs de lave","Dort debout sur une patte dans la lave. L\u2019autre a froid.",{anim:"marche"});ie(74,"Manchotte","givre","54 46 52 48 50 42","commun","joueur",3,.5,9,"N\xE9v\xE9 d\u2019Aubegivre","Glisse sur le ventre pour aller plus vite, et sur le reste par accident.",{evo:[["Empergel",{lv:29}]]});ie(75,"Empergel","givre","92 78 96 88 92 52","rare","gardien",5,1.8,120,"N\xE9v\xE9 d\u2019Aubegivre","Son manteau est tiss\xE9 d\u2019aurores gel\xE9es. Il ne le pr\xEAte qu\u2019aux petits.",{st:2});ie(76,"Lapivre","givre","44 46 42 50 46 68","commun","fuyard",2,.4,3,"N\xE9v\xE9 d\u2019Aubegivre","Ses bonds ne laissent pas d\u2019empreintes : elles s\u2019excusent et rebouchent la neige.",{evo:[["Li\xE8vrost",{lv:28,phase:"aube"}]],anim:"bond"});ie(77,"Li\xE8vrost","givre/songe","74 72 64 100 80 106","rare","gardien",3,1.4,25,"N\xE9v\xE9, \xE0 l\u2019aube","Ses bois sont du givre de fen\xEAtre. On y devine des paysages.",{st:2,anim:"bond",heures:ip});ie(78,"Mammouflon","givre/fauve","66 60 56 36 48 34","commun","paisible",3,.9,70,"N\xE9v\xE9 d\u2019Aubegivre","Une boule de laine avec une trompe. La trompe est en option par grand froid.",{evo:[["Mastoneige",{lv:31}]]});ie(79,"Mastoneige","givre/fauve","122 108 96 56 74 46","\xE9pique","gardien",6,3.9,1100,"Hauts n\xE9v\xE9s","Marche en t\xEAte des temp\xEAtes, pour les pr\xE9venir de ralentir.",{st:2});ie(80,"Renardore","givre/lueur","76 64 68 106 90 108","\xE9pique","fuyard",4,1.5,18,"N\xE9v\xE9, la nuit","Sa queue peint l\u2019aurore. Si vous voyez le ciel onduler, il vient de passer.",{heures:vo});ie(81,"Fur\xE9clair","foudre","42 54 38 54 42 72","peu commun","joueur",2,.4,2,"Cr\xEAtes, au cr\xE9puscule","Tellement rapide que son ombre a demand\xE9 \xE0 \xEAtre pay\xE9e en heures.",{evo:[["Tonnermine",{lv:27}]],heures:Ph});ie(82,"Tonnermine","foudre","72 88 62 96 70 118","rare","agressif",3,1.6,17,"Cr\xEAtes, au cr\xE9puscule","Porte l\u2019orage en \xE9charpe. Pr\xE9vient d\u2019un seul claquement.",{st:2,heures:Ph});ie(83,"Cervolant","foudre/rafale","66 58 54 96 72 102","rare","joueur",3,1.5,1,"Cr\xEAtes d\u2019Ardoise","Un cerf-volant dont l\u2019enfant a grandi. Il n\u2019a pas coup\xE9 la ficelle.",{anim:"vol"});ie(84,"Gravelin","roche/rouage","50 52 70 34 46 26","commun","gardien",4,.6,48,"Ruines du Cadran","Une statue si petite qu\u2019on oublie qu\u2019elle est cens\xE9e monter la garde. Pas elle.",{evo:[["M\xE9galourd",{lv:32}]]});ie(85,"M\xE9galourd","roche/rouage","100 114 128 62 76 28","\xE9pique","gardien",6,3.4,1400,"Ruines du Cadran","Ob\xE9it \xE0 un ordre donn\xE9 il y a mille ans. Il aimerait bien une mise \xE0 jour.",{st:2});ie(86,"Tictaquin","rouage","44 46 54 48 48 56","peu commun","joueur",3,.4,7,"Ruines du Cadran","Avance de sept secondes chaque jour. Il vit d\xE9j\xE0 la semaine prochaine.",{evo:[["Horlogarde",{bris:12}]]});ie(87,"Horlogarde","rouage/lueur","82 94 100 90 84 68","\xE9pique","gardien",6,2.2,230,"Ruines du Cadran","Chevalier du temps juste. Il s\u2019\xE9veille en brisant les faux Nimbes.",{st:2});ie(88,"Encrelet","ombre/onde","46 42 44 60 50 58","peu commun","timide",2,.4,3,"Biblioth\xE8ques noy\xE9es","\xC9crit sans arr\xEAt, \xE0 huit mains. Le d\xE9but est tr\xE8s bon.",{evo:[["Calligrieuvre",{lv:30}]],anim:"flotte"});ie(89,"Calligrieuvre","ombre/songe","80 58 72 114 92 74","\xE9pique","gardien",4,2.1,60,"Biblioth\xE8ques noy\xE9es","Archive tout ce qui sera oubli\xE9. Votre nom y est, avec une jolie majuscule.",{st:2,anim:"flotte"});ie(90,"Somnours","songe","66 44 52 54 56 26","peu commun","dormeur",3,.7,25,"Jardin des Songes","Dort sur un nuage tir\xE9 de ses propres r\xEAves. Le nuage ronfle.",{evo:[["N\xE9bulours",{lv:32,phase:"nuit"}]],anim:"flotte"});ie(91,"N\xE9bulours","songe/ombre","116 92 84 104 88 48","\xE9pique","paisible",5,3.2,200,"Jardin des Songes","Une galaxie roul\xE9e en boule. Ses c\xE2lins ont une gravit\xE9 certaine.",{st:2});ie(92,"Masquerin","ombre/songe","68 90 62 88 68 106","rare","r\xF4deur",3,1.2,12,"Jardin des Songes, ruines","Porte le masque de la derni\xE8re personne qui a eu peur de lui.",{heures:lr});ie(93,"Vouivreau","rafale","50 56 50 54 50 52","rare","curieux",3,.7,14,"Nids des hautes cr\xEAtes","Garde sa coquille sur la t\xEAte : c\u2019est la seule chose qui lui aille encore.",{evo:[["Vouivrage",{lv:28}]],anim:"marche"});ie(94,"Vouivrage","rafale/foudre","70 78 68 78 68 76","\xE9pique","agressif",4,2,80,"Hautes cr\xEAtes","Apprend \xE0 voler dans les orages, parce que \xAB le calme, c\u2019est tricher \xBB.",{evo:[["Tempestriel",{lv:44}]],st:2,anim:"vol"});ie(95,"Tempestriel","rafale/foudre","98 108 88 112 88 104","\xE9pique","gardien",6,4.2,310,"Au-dessus des nuages","Quand il d\xE9ploie ses ailes, le jour h\xE9site.",{st:3,anim:"vol",own:"44:orage"});ie(96,"Aubelyre","seve/givre","100 82 90 118 108 112","l\xE9gendaire","gardien",6,2.8,95,"Au premier rayon","Premi\xE8re Heure. Elle marche devant le matin et accorde les oiseaux.",{st:3,own:"1:heureaube",heures:ip});ie(97,"Z\xE9nithar","braise/lueur","104 114 96 116 90 100","l\xE9gendaire","gardien",6,3.1,260,"Au plus haut du jour","Deuxi\xE8me Heure. Il ne projette aucune ombre et n\u2019en tol\xE8re aucune.",{st:3,own:"1:heurezenith",heures:Lb});ie(98,"Vesprelle","foudre/venin","98 96 88 120 100 114","l\xE9gendaire","gardien",6,5.4,150,"Quand le ciel saigne","Troisi\xE8me Heure. Ce long soupir pourpre est ce qui s\xE9pare hier de demain.",{st:3,own:"1:heuresoir",heures:Ph,anim:"flotte"});ie(99,"Minuitaure","ombre/onde","116 122 104 86 92 92","l\xE9gendaire","gardien",6,3.3,480,"\xC0 minuit juste","Quatri\xE8me Heure. Il garde le labyrinthe o\xF9 dorment les jours pass\xE9s.",{st:3,own:"1:heurenuit",heures:vo});ie(100,"Chronimbe","rouage/lueur","112 100 112 124 112 104","l\xE9gendaire","gardien",6,4,0,"C\u0153ur du Grand Cadran","Le Nimbe du monde. Il ne mesure pas le temps : il l\u2019\xE9coute.",{st:3,own:"1:horsdutemps",anim:"flotte"})});var Tt,ue,Qt,cr,Bn,ur,Br=bn(()=>{Tt={},ue=(i,e,t,n,r,s,a,o,l,c=[],u={})=>{Tt[i]={id:i,nom:e,type:t,cat:n,pow:r,acc:s,cost:a,desc:o,fx:l,eff:c,...u}},Qt=(i,e)=>({k:"st",s:i,p:e}),cr=(i,e,t)=>({k:"mod",qui:"foe",st:i,n:e,p:t}),Bn=(i,e,t)=>({k:"mod",qui:"soi",st:i,n:e,p:t});ue("charge","Charge","fauve","phy",40,100,0,"Percute la cible de tout son poids.","choc");ue("griffe","Griffes vives","fauve","phy",55,100,2,"Lac\xE8re la cible. Coup critique fr\xE9quent.","griffe",[],{crit:2});ue("hurlement","Hurlement","fauve","sta",0,100,1,"Un cri de meute qui augmente l\u2019Attaque de deux crans.","aura",[Bn("atk",2)]);ue("ruee","Ru\xE9e sauvage","fauve","phy",95,90,5,"Charge furieuse qui blesse un peu l\u2019attaquant.","choc",[{k:"recul",v:.2}]);ue("feinte","Feinte","fauve","phy",40,100,1,"Frappe avant tout le monde.","griffe",[],{prio:1});ue("lechouille","Pansement","fauve","sta",0,100,3,"L\xE8che ses plaies : rend 40 % des PV.","soin",[{k:"soin",v:.4}]);ue("feuillard","Feuillard","seve","phy",40,100,0,"Gifle la cible d\u2019une feuille souple.","feuille");ue("graines","Vol\xE9e de graines","seve","phy",22,95,2,"Tire de 2 \xE0 5 graines dures.","feuille",[{k:"multi",a:2,b:5}]);ue("photosynthese","Photosynth\xE8se","seve","sta",0,100,3,"Rend 35 % des PV, bien plus \xE0 l\u2019Aube et au Z\xE9nith.","soin",[{k:"soin",v:.35},{k:"phasebonus"}]);ue("racinage","Racinage","seve","sta",0,90,2,"Des racines immobilisent la cible et la drainent.","racine",[Qt("racines",1)]);ue("rosee","Lame de ros\xE9e","seve","spe",70,100,3,"Une goutte d\u2019aube tranchante. Rend un peu de PV.","feuille",[{k:"drain",v:.3}]);ue("canopee","Chute de canop\xE9e","seve","phy",100,90,6,"Abat une for\xEAt enti\xE8re sur la cible.","racine",[{k:"nimbe",n:1}]);ue("flammeche","Flamm\xE8che","braise","spe",40,100,0,"Projette une petite flamme.","feu",[Qt("brulure",.1)]);ue("tison","Croc-tison","braise","phy",65,95,2,"Une morsure port\xE9e au rouge. Br\xFBle parfois.","feu",[Qt("brulure",.25)]);ue("fournaise","Fournaise","braise","spe",80,100,4,"Un souffle de haut-fourneau.","feu",[Qt("brulure",.2)]);ue("trempe","Trempe","braise","sta",0,100,2,"Chauffe puis durcit son corps : Attaque et D\xE9fense +1.","aura",[Bn("atk",1),Bn("def",1)]);ue("eruption","\xC9ruption","braise","spe",115,85,7,"Lib\xE8re un torrent de lave. Baisse sa propre \xC2me.","eruption",[Bn("esp",-1)]);ue("cendres","Voile de cendres","braise","sta",0,95,1,"Aveugle la cible : Pr\xE9cision \u22122.","fumee",[cr("pre",-2)]);ue("giclee","Gicl\xE9e","onde","spe",40,100,0,"Un jet d\u2019eau bien vis\xE9.","eau");ue("ressac","Ressac","onde","phy",65,100,2,"Frappe comme une vague. Ralentit parfois.","eau",[cr("vit",-1,.3)]);ue("maree","Grande mar\xE9e","onde","spe",85,100,4,"Une vague que la lune gonfle.","eau");ue("brume","Bain de brume","onde","sta",0,100,2,"Soigne les alt\xE9rations et rend 25 % des PV.","soin",[{k:"purge"},{k:"soin",v:.25}]);ue("maelstrom","Maelstr\xF6m","onde","spe",110,85,6,"Un tourbillon qui brise les Nimbes.","eau",[{k:"nimbe",n:1}]);ue("ecume","Bouclier d\u2019\xE9cume","onde","sta",0,100,1,"Se prot\xE8ge ce tour-ci et regagne 1 point de Nimbe.","garde",[{k:"garde"},{k:"nimbesoi",n:1}],{prio:3});ue("caillou","Jet de caillou","roche","phy",40,100,0,"Lance une pierre.","roche");ue("eboulis","\xC9boulis","roche","phy",75,90,3,"Des rochers d\xE9valent sur la cible.","roche",[cr("vit",-1,.3)]);ue("carapace","Carapace","roche","sta",0,100,1,"Durcit sa peau : D\xE9fense +2.","garde",[Bn("def",2)]);ue("fissure","Fissure","roche","phy",55,100,3,"\xC9br\xE8che le Nimbe adverse (\u22122).","roche",[{k:"nimbe",n:2}]);ue("meteore","M\xE9t\xE9ore","roche","phy",115,80,6,"Arrache une \xE9toile au ciel.","roche",[Qt("engourdi",.2)]);ue("sables","Sables mouvants","roche","spe",60,100,2,"Englue la cible dans le sable.","roche",[cr("vit",-1,.6)]);ue("brise","Brise","rafale","spe",40,100,0,"Un souffle cinglant.","vent");ue("pique","Piqu\xE9","rafale","phy",60,100,2,"Fond sur la cible avant qu\u2019elle ne r\xE9agisse.","vent",[],{prio:1});ue("cisaille","Vent cisaille","rafale","spe",75,95,3,"Des lames d\u2019air. Coup critique fr\xE9quent.","vent",[],{crit:2});ue("danse","Danse du vent","rafale","sta",0,100,2,"Vitesse +2 et Attaque +1.","aura",[Bn("vit",2),Bn("atk",1)]);ue("cyclone","Cyclone","rafale","spe",105,85,6,"Une temp\xEAte qui chasse aussi l\u2019\xC9clat adverse.","vent",[{k:"eclat",qui:"foe",n:-2}]);ue("girouette","Girouette","rafale","sta",0,100,2,"Le vent tourne : avance le Cadran d\u2019une phase.","cadran",[{k:"cadran",n:1}]);ue("etincelle","\xC9tincelle","foudre","spe",40,100,0,"Une d\xE9charge l\xE9g\xE8re.","foudre",[Qt("engourdi",.1)]);ue("morsurevolt","Croc galvanique","foudre","phy",65,95,2,"Mord avec des crocs charg\xE9s.","foudre",[Qt("engourdi",.25)]);ue("arc","Arc volta\xEFque","foudre","spe",85,100,4,"Un \xE9clair bondissant.","foudre",[Qt("engourdi",.1)]);ue("survolt","Survoltage","foudre","sta",0,100,0,"Convertit la tension de l\u2019air en 4 points d\u2019\xC9clat.","aura",[{k:"eclat",qui:"soi",n:4}]);ue("orage","Col\xE8re d\u2019orage","foudre","spe",115,80,7,"La foudre s\u2019abat. Engourdit souvent.","foudre",[Qt("engourdi",.35)]);ue("statique","Champ statique","foudre","sta",0,95,2,"Engourdit la cible \xE0 coup s\xFBr.","foudre",[Qt("engourdi",1)]);ue("frimas","Frimas","givre","spe",40,100,0,"Une haleine glac\xE9e.","glace");ue("stalactite","Stalactite","givre","phy",70,95,3,"Plante un pic de glace.","glace",[{k:"nimbe",n:1}]);ue("blizzard","Blizzard","givre","spe",105,80,6,"Un mur de neige. Engourdit parfois.","glace",[Qt("engourdi",.3)]);ue("gelure","Gelure","givre","spe",65,100,2,"Le froid ralentit la cible.","glace",[cr("vit",-1,1)]);ue("manteau","Manteau de neige","givre","sta",0,100,2,"D\xE9fense et R\xE9sistance +1.","garde",[Bn("def",1),Bn("res",1)]);ue("verglas","Verglas","givre","phy",45,100,1,"Glisse et frappe la premi\xE8re.","glace",[],{prio:1});ue("crachat","Crachat","venin","spe",40,100,0,"Un jet corrosif.","poison",[Qt("venin",.15)]);ue("crochets","Crochets","venin","phy",65,100,2,"Une morsure venimeuse.","poison",[Qt("venin",.35)]);ue("spores","Nu\xE9e de spores","venin","sta",0,80,2,"Plonge la cible dans la torpeur.","poison",[Qt("torpeur",1)]);ue("miasmes","Miasmes","venin","sta",0,95,1,"Empoisonne la cible. Le mal s\u2019aggrave \xE0 chaque tour.","poison",[Qt("venin",1)]);ue("acide","Bain d\u2019acide","venin","spe",85,100,4,"Ronge la R\xE9sistance.","poison",[cr("res",-1,.4)]);ue("fleau","Fl\xE9au pourpre","venin","phy",105,90,6,"Un assaut toxique d\xE9vastateur.","poison",[Qt("venin",.4)]);ue("berceuse","Berceuse","songe","sta",0,75,2,"Un chant qui plonge dans la torpeur.","reve",[Qt("torpeur",1)]);ue("reverie","R\xEAverie","songe","spe",45,100,0,"Une pens\xE9e \xE9trange heurte la cible.","reve");ue("miroir","Miroir d\u2019\xE2me","songe","spe",75,100,3,"Trouble l\u2019esprit : \xC2me adverse \u22121 parfois.","reve",[cr("esp",-1,.4)]);ue("devoreve","D\xE9vore-r\xEAve","songe","spe",80,100,4,"Absorbe l\u2019\xE9nergie : rend la moiti\xE9 des d\xE9g\xE2ts.","reve",[{k:"drain",v:.5}]);ue("presage","Pr\xE9sage","songe","sta",0,100,2,"\xC2me +1, R\xE9sistance +1.","aura",[Bn("esp",1),Bn("res",1)]);ue("cauchemar","Grand cauchemar","songe","spe",110,85,6,"L\u2019effroi pur. Brise les Nimbes.","reve",[{k:"nimbe",n:1}]);ue("griffombre","Griffombre","ombre","phy",45,100,0,"Une griffe surgie du noir.","ombre");ue("embuscade","Embuscade","ombre","phy",60,100,2,"Frappe la premi\xE8re depuis l\u2019ombre.","ombre",[],{prio:1});ue("eclipse","\xC9clipse","ombre","sta",0,100,2,"Appelle la nuit : r\xE8gle le Cadran sur Nuit.","cadran",[{k:"cadran",n:9}]);ue("noirceur","Rayon noir","ombre","spe",85,100,4,"Un trait de t\xE9n\xE8bres.","ombre",[cr("res",-1,.2)]);ue("vorace","Voracit\xE9","ombre","phy",75,100,3,"D\xE9vore 2 points d\u2019\xC9clat adverse.","ombre",[{k:"eclat",qui:"foe",n:-2}]);ue("neant","Morsure du n\xE9ant","ombre","phy",110,85,6,"Efface un pan de lumi\xE8re.","ombre",[{k:"nimbe",n:1}]);ue("lueurette","Rai de lumi\xE8re","lueur","spe",40,100,0,"Un fin rayon dor\xE9.","lumiere");ue("eblouir","\xC9blouir","lueur","sta",0,95,1,"La cible, \xE9blouie, rate souvent ses attaques.","lumiere",[Qt("ebloui",1)]);ue("prisme","Prisme","lueur","spe",75,100,3,"D\xE9compose la lumi\xE8re. \xC9blouit parfois.","lumiere",[Qt("ebloui",.25)]);ue("aurore","Aurore","lueur","sta",0,100,2,"R\xE8gle le Cadran sur Z\xE9nith et rend 15 % des PV.","cadran",[{k:"cadran",n:8},{k:"soin",v:.15}]);ue("couronne","Couronne solaire","lueur","spe",110,90,6,"Un halo de soleil pur.","lumiere",[{k:"nimbe",n:1}]);ue("halo","Halo protecteur","lueur","sta",0,100,2,"Regagne 2 points de Nimbe et R\xE9sistance +1.","garde",[{k:"nimbesoi",n:2},Bn("res",1)]);ue("engrenage","Engrenage","rouage","phy",25,100,0,"Deux roues dent\xE9es frappent tour \xE0 tour.","metal",[{k:"multi",a:2,b:2}]);ue("foret","Foret","rouage","phy",75,95,3,"Perce les d\xE9fenses. Nimbe \u22121.","metal",[{k:"nimbe",n:1}]);ue("remontage","Remontage","rouage","sta",0,100,1,"Remonte son ressort : Vitesse +2.","aura",[Bn("vit",2)]);ue("balancier","Balancier","rouage","phy",85,100,4,"Un pendule massif. Recule le Cadran d\u2019une phase.","metal",[{k:"cadran",n:-1}]);ue("marteau","Marteau-pilon","rouage","phy",115,80,6,"Un coup de forge d\xE9mesur\xE9.","metal",[cr("def",-1,.3)]);ue("contretemps","Contretemps","rouage","spe",65,100,3,"D\xE9saccorde l\u2019adversaire : \xC9clat \u22121.","cadran",[{k:"eclat",qui:"foe",n:-1}]);ue("verdoiement","Verdoiement","seve","spe",90,100,5,"Fait \xE9clore un printemps. Rend 30 % des d\xE9g\xE2ts.","feuille",[{k:"drain",v:.3},Qt("racines",.2)]);ue("forgeage","Forgeage \xE9ternel","braise","phy",90,100,5,"Un poing de magma. D\xE9fense +1.","eruption",[Bn("def",1)]);ue("lunaison","Lunaison","onde","spe",90,100,5,"La lune se brise en pluie. Avance le Cadran.","eau",[{k:"cadran",n:1}]);ue("heureaube","Premi\xE8re Heure","seve","spe",100,100,5,"R\xE8gle le Cadran sur Aube apr\xE8s avoir frapp\xE9.","lumiere",[{k:"cadran",n:7}]);ue("heurezenith","Heure Haute","braise","spe",105,95,5,"R\xE8gle le Cadran sur Z\xE9nith apr\xE8s avoir frapp\xE9.","eruption",[{k:"cadran",n:8}]);ue("heuresoir","Heure Pourpre","foudre","spe",100,100,5,"R\xE8gle le Cadran sur Cr\xE9puscule apr\xE8s avoir frapp\xE9.","foudre",[{k:"cadran",n:10}]);ue("heurenuit","Derni\xE8re Heure","ombre","phy",110,95,5,"R\xE8gle le Cadran sur Nuit apr\xE8s avoir frapp\xE9.","ombre",[{k:"cadran",n:9}]);ue("horsdutemps","Hors du temps","rouage","spe",120,90,6,"Une seconde qui n\u2019existe pas. Vide l\u2019\xC9clat adverse.","cadran",[{k:"eclat",qui:"foe",n:-4}]);ur={brulure:{nom:"Br\xFBlure",col:"#f0703a",ab:"BR\xDB",desc:"Perd 1/14 des PV par tour, Attaque r\xE9duite d\u2019un tiers."},venin:{nom:"Venin",col:"#a05ac0",ab:"VEN",desc:"D\xE9g\xE2ts croissants \xE0 chaque tour."},torpeur:{nom:"Torpeur",col:"#8a90c8",ab:"TOR",desc:"Ne peut pas agir pendant 1 \xE0 3 tours."},engourdi:{nom:"Engourdi",col:"#e8c83a",ab:"ENG",desc:"Vitesse divis\xE9e par deux, 25 % de risque de ne pas agir."},ebloui:{nom:"\xC9bloui",col:"#f8e8a0",ab:"\xC9BL",desc:"Rate souvent ses attaques pendant 3 tours."},racines:{nom:"Enracin\xE9",col:"#5fb04e",ab:"RAC",desc:"Ne peut \xEAtre rappel\xE9 et perd 1/12 des PV par tour."}}});var hr,Hi,rp,la,Es=bn(()=>{hr=(i,e,t=0)=>{let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},Hi=class{constructor(e=Math.random()*1e9){this.next=()=>{this.s=this.s+1831565813|0;let e=Math.imul(this.s^this.s>>>15,1|this.s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};this.s=e>>>0||1}int(e,t){return e+Math.floor(this.next()*(t-e+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}weighted(e){let t=this.next()*e.reduce((n,r)=>n+r.w,0);for(let n of e)if((t-=n.w)<=0)return n;return e[e.length-1]}},rp=i=>i*i*(3-2*i),la=(i,e,t=0)=>{let n=Math.floor(i),r=Math.floor(e),s=rp(i-n),a=rp(e-r);return(hr(n,r,t)*(1-s)+hr(n+1,r,t)*s)*(1-a)+(hr(n,r+1,t)*(1-s)+hr(n+1,r+1,t)*s)*a}});var op={};du(op,{LVMAX:()=>dr,SIGNES:()=>ca,STATN:()=>Ts,condOk:()=>ap,ensureFree:()=>Ih,evolution:()=>ua,evolve:()=>Lh,gainXp:()=>xo,heal:()=>bo,make:()=>fr,movesAt:()=>sp,nomDe:()=>je,pvMax:()=>Ft,spOf:()=>en,stats:()=>ai,xpFor:()=>yi});function ai(i){let e=nt[i.sp].base,[,t,n]=ca[i.tp];return e.map((r,s)=>{let a=Math.floor((2*r+i.iv[s])*i.lv/100)+(s?5:i.lv+10);return s&&s===t&&t!==n&&(a=Math.floor(a*1.1)),s&&s===n&&t!==n&&(a=Math.floor(a*.9)),a})}function fr(i,e,t={}){let n=t.rng??new Hi;if(!nt[i])throw new Error("Esp\xE8ce inconnue "+i);let s={uid:Date.now().toString(36)+(Db++).toString(36)+n.int(0,1e6).toString(36),sp:i,lv:e,xp:yi(e),pv:1,iv:Array.from({length:6},()=>n.int(0,31)),tp:n.int(0,ca.length-1),moves:sp(i,e),st:null,stN:0,lien:40,bris:0,lieu:"",lanterne:"verre",prisme:n.chance(1/160)},{rng:a,...o}=t;return Object.assign(s,o),s.pv=Ft(s),s}function sp(i,e){return nt[i].learn.filter(t=>t[0]<=e).slice(-4).map(t=>t[1]).concat().sort((t,n)=>Tt[t].cost-Tt[n].cost)}function Ih(i){if(!i.moves.some(e=>Tt[e].cost===0&&Tt[e].pow>0)){let e=nt[i.sp].learn.find(t=>Tt[t[1]].cost===0&&Tt[t[1]].pow>0);i.moves.length>=4?i.moves[0]=e[1]:i.moves.unshift(e[1])}return i}function xo(i,e){let t=[];if(i.lv>=dr)return t;for(i.xp+=e;i.lv<dr&&i.xp>=yi(i.lv+1);){let n=ai(i);i.lv++;let r=ai(i);i.pv>0&&(i.pv+=r[0]-n[0]),i.lien=Math.min(255,i.lien+4),t.push({lv:i.lv,learn:nt[i.sp].learn.filter(s=>s[0]===i.lv&&!i.moves.includes(s[1])).map(s=>s[1]),gains:r.map((s,a)=>s-n[a])})}return t}function ap(i,e,t){return(!e.lv||i.lv>=e.lv)&&(!e.phase||t.phase===e.phase)&&(!e.lien||i.lien>=e.lien)&&(!e.bris||i.bris>=e.bris)&&(!e.lieu||t.lieu===e.lieu)&&(e.item?t.item===e.item:!t.item)}function ua(i,e){for(let t of nt[i.sp].evo)if(ap(i,t.c,e))return t.to;return null}function Lh(i,e){let t=Ft(i),n=i.pv/t;return i.surnom===i.sp&&(i.surnom=void 0),i.sp=e,i.pv=Math.max(1,Math.round(Ft(i)*n)),nt[e].learn.filter(s=>s[0]<=i.lv&&!i.moves.includes(s[1])).slice(-1).map(s=>s[1])}function bo(i){i.pv=Ft(i),i.st=null,i.stN=0}var ca,Ts,yi,dr,en,je,Ft,Db,oi=bn(()=>{bi();Br();Es();ca=[["du Cadran",0,0],["du Marteau",1,3],["de la Fl\xE8che",1,2],["du Rempart",2,1],["de la Tour",2,5],["de la Plume",3,1],["du Puits",3,5],["du Voile",4,1],["de la Cloche",4,5],["du Li\xE8vre",5,2],["de la Com\xE8te",5,4]],Ts=["PV","Attaque","D\xE9fense","\xC2me","R\xE9sistance","Vitesse"],yi=i=>i<=1?0:Math.floor(.8*i**3+4*i),dr=60,en=i=>nt[i.sp],je=i=>i.surnom||i.sp;Ft=i=>ai(i)[0],Db=0});function Vr(i){return i?i.split("&").every(e=>{e=e.trim();let t=e[0]==="!";t&&(e=e.slice(1));let n,r=e.match(/^q:(\w+)([><=]+)(\d+)$/);if(r){let s=z.g.quests[r[1]]??0,a=+r[3];n=r[2]===">="?s>=a:r[2]==="<"?s<a:r[2]==="=="?s===a:s>a}else e.startsWith("i:")?n=Yt(e.slice(2)):n=!!z.g.flags[e];return t?!n:n}):!0}function lp(i){return(z.g.dex[i.sp]??={vu:1,pris:0}).pris++,z.g.team.length<yo?(z.g.team.push(i),!0):(z.g.box.push(i),!1)}function Vi(i){z.g.date=Date.now();let e=JSON.stringify(z.g),t=pr.get(As+i);return t&&pr.set(As+i+".bak",t),pr.set(As+i,Uh(e)+"|"+e)}function Dh(i){if(!i)return null;let e=i.indexOf("|"),t=i.slice(e+1);if(Uh(t)!==i.slice(0,e))return null;try{return Nb(JSON.parse(t))}catch{return null}}function Fh(i){let e=Mc(i);return e?(z.g=e,!0):!1}function Nb(i){let e=Hr();for(let t in e)i[t]===void 0&&(i[t]=e[t]);for(let t of["team","box"])i[t]=i[t].filter(n=>nt[n.sp]);return i.v=1,i}var yo,Hr,z,Yt,ha,mr,tn,da,fa,As,pr,Nh,Uh,Mc,cp,up,hp,_o,pe,Mo,Hn=bn(()=>{oi();bi();yo=5,Hr=(i="Alba",e="heros_b")=>({v:1,nom:i,look:e,map:"maison",x:6,z:5,dir:"s",hour:7.2,day:1,team:[],box:[],bag:{},or:300,flags:{},dex:{},quests:{},time:0,beacon:{map:"maison",x:6,z:5},vus:{},stats:{combats:0,captures:0,pas:0,bris:0}}),z={g:Hr()},Yt=(i,e=1)=>(z.g.bag[i]??0)>=e,ha=(i,e=1)=>{z.g.bag[i]=(z.g.bag[i]??0)+e},mr=(i,e=1)=>{z.g.bag[i]=Math.max(0,(z.g.bag[i]??0)-e),z.g.bag[i]||delete z.g.bag[i]},tn=i=>z.g.flags[i];da=i=>{(z.g.dex[i]??={vu:0,pris:0}).vu++};fa=()=>z.g.team.forEach(bo),As="nimbes.save.",pr={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,e)=>{try{return localStorage.setItem(i,e),!0}catch{return!1}},del:i=>{try{localStorage.removeItem(i)}catch{}}},Nh=["auto","1","2","3"],Uh=i=>{let e=5381;for(let t=0;t<i.length;t++)e=e*33^i.charCodeAt(t);return(e>>>0).toString(36)};Mc=i=>Dh(pr.get(As+i))??Dh(pr.get(As+i+".bak"));cp=i=>{pr.del(As+i),pr.del(As+i+".bak")},up=()=>{let i=JSON.stringify(z.g);return Uh(i)+"|"+i},hp=i=>{let e=Dh(i.trim());return e&&(z.g=e),!!e};_o={haut:["ArrowUp","KeyW"],bas:["ArrowDown","KeyS"],gauche:["ArrowLeft","KeyA"],droite:["ArrowRight","KeyD"],ok:["Enter","KeyE"],annuler:["Escape","Backspace"],courir:["ShiftLeft","ShiftRight"],furtif:["ControlLeft","KeyC"],menu:["Tab","KeyI"],carte:["KeyM"]},pe=Object.assign({musique:.6,effets:.8,bloom:!0,flou:!0,ombres:2048,resolution:1,texte:2,secousses:!0,course:!1,keys:JSON.parse(JSON.stringify(_o))},JSON.parse(pr.get("nimbes.cfg")??"{}")),Mo=()=>pr.set("nimbes.cfg",JSON.stringify(pe))});var fp,dp=bn(()=>{fp=`#ui{position:fixed;left:0;top:0;transform-origin:0 0;font:10px/13px Cadran,monospace;color:#f6ecd4;pointer-events:none;overflow:hidden;user-select:none;-webkit-font-smoothing:none;letter-spacing:.2px}
#ui *{box-sizing:border-box}#ui img,#ui .px{image-rendering:pixelated}
canvas.jeu{position:fixed;inset:0;width:100%;height:100%;display:block;image-rendering:pixelated}
.lay{position:absolute;inset:0;pointer-events:none}.ui-hit{pointer-events:auto}
.fr{border:10px solid transparent;border-image:var(--f0) 10 fill/10px;image-rendering:pixelated}.fr1{border:10px solid transparent;border-image:var(--f1) 10 fill/10px;color:#4a2e2c;image-rendering:pixelated}
.bt{border:5px solid transparent;border-image:var(--f2) 5 fill/5px;padding:1px 4px;cursor:pointer;image-rendering:pixelated;position:relative;color:#d8d0f0;white-space:nowrap}
.bt.sel,.bt:focus{border-image-source:var(--f3);color:#fff6d8;outline:0}.bt.off{opacity:.45}.pl{border:5px solid transparent;border-image:var(--f4) 5 fill/5px;image-rendering:pixelated}.cr{border:4px solid transparent;border-image:var(--f5) 4 fill/4px;image-rendering:pixelated}
.sel::before{content:'';position:absolute;left:-13px;top:50%;width:8px;height:9px;margin-top:-5px;background:linear-gradient(#ffe28a,#ffe28a) 0 0/2px 9px no-repeat,linear-gradient(#ffe28a,#ffe28a) 2px 1px/2px 7px no-repeat,linear-gradient(#ffe28a,#ffe28a) 4px 2px/2px 5px no-repeat,linear-gradient(#ffe28a,#ffe28a) 6px 3px/2px 3px no-repeat;animation:nudge .6s steps(3) infinite alternate;z-index:3}
.nocur.sel::before{display:none}@keyframes nudge{to{transform:translateX(2px)}}
.serre .bt{padding-top:0;padding-bottom:0}
.row{display:flex;align-items:center;gap:4px}.col{display:flex;flex-direction:column;gap:3px}.g1{flex:1;min-width:0}.r{text-align:right}.c{text-align:center}.dim{opacity:.62}.gold{color:#ffd97a}.big{font-size:20px;line-height:22px}.sm{font-size:10px;line-height:11px}
.ty{display:inline-block;padding:0 4px;height:11px;line-height:11px;color:#fff;text-shadow:0 1px #0006;box-shadow:inset 0 -2px #0003,inset 0 1px #fff4}
.bar{height:5px;background:#17122e;box-shadow:0 0 0 1px #0b0820;position:relative;overflow:hidden}.bar i{position:absolute;left:0;top:0;bottom:0;background:#6fd06a;box-shadow:inset 0 1px #fff7,inset 0 -1px #0004;transition:width .45s steps(24)}.bar i.g{background:#f0c040}.bar i.b{background:#e8503a}.bar.x{height:3px}.bar.x i{background:#6ac0f0}
.scr{overflow-y:auto;scrollbar-width:none}.scr::-webkit-scrollbar{display:none}
.dlg{position:absolute;left:50%;bottom:8px;width:460px;margin-left:-230px;height:76px;pointer-events:auto}.dlg .nm{position:absolute;top:-19px;left:4px;padding:0 5px;color:#ffe08a}.dlg .tx{position:absolute;inset:-1px 6px 0 4px;color:#fff4dc;white-space:pre-wrap}.dlg.por .tx{left:84px}.dlg .po{position:absolute;left:-8px;bottom:-8px;width:84px;height:92px;overflow:hidden}.dlg .po>*{position:absolute;bottom:2px;left:2px}.dlg .nx{position:absolute;right:0;bottom:-3px;width:7px;height:5px;background:#ffe28a;clip-path:polygon(0 0,100% 0,50% 100%);animation:bob .5s steps(2) infinite alternate}@keyframes bob{to{transform:translateY(2px)}}
.cho{position:absolute;right:calc(50% - 230px);bottom:92px;min-width:90px;padding:0 2px 0 14px;pointer-events:auto}
.toast{position:absolute;left:50%;top:26px;transform:translateX(-50%);padding:0 8px;animation:tin .25s steps(6);display:flex;gap:6px;align-items:center;white-space:nowrap}@keyframes tin{from{transform:translate(-50%,-30px);opacity:0}}
.lieu{position:absolute;left:0;right:0;top:64px;text-align:center;animation:lieu 3.6s forwards;text-shadow:0 2px #0d0a1c,0 0 6px #0d0a1c}.lieu b{font:20px/24px Cadran;color:#ffe9b0;letter-spacing:2px;display:block}.lieu i{font-style:normal;color:#e6dcff}.lieu hr{width:190px;border:0;height:3px;margin:3px auto;background:linear-gradient(90deg,transparent,#e8b85a 20%,#fff0b0 50%,#e8b85a 80%,transparent)}@keyframes lieu{0%{opacity:0;transform:translateY(-8px)}12%,75%{opacity:1;transform:none}100%{opacity:0}}
.hud{position:absolute;inset:0;transition:opacity .25s}.hud.hid{opacity:0}.clk{position:absolute;right:6px;top:5px;display:flex;gap:4px;align-items:center;text-shadow:0 1px #0d0a1c,1px 0 #0d0a1c,-1px 0 #0d0a1c,0 -1px #0d0a1c}.obj{position:absolute;left:6px;top:6px;max-width:210px;padding:0 4px 1px;color:#efe6ff;border-left:2px solid #e8b85a;background:linear-gradient(90deg,#120e26cc,#120e2600);text-shadow:0 1px #0d0a1c}.obj b{color:#ffd97a;font-weight:400;display:block}.tm{position:absolute;left:6px;bottom:6px;display:flex;gap:3px}.tm>div{width:27px;position:relative}.tm .ic{margin:0 0 -3px -3px}.tip{position:absolute;padding:0 5px;transform:translate(-50%,-100%);white-space:nowrap;color:#fff0c8;background:#1d1838e8;box-shadow:0 0 0 1px #e8b85a}.tip kbd{font:inherit;color:#ffd97a}
.ic{width:32px;height:32px;background-repeat:no-repeat;image-rendering:pixelated;flex:none}.it{width:24px;height:24px;background-image:var(--icons);image-rendering:pixelated;flex:none}
.full{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,#362b66 0,#1d1740 55%,#110d28 100%);pointer-events:auto;animation:fin .18s}@keyframes fin{from{opacity:0}}.full::before{content:'';position:absolute;inset:0;background:var(--stars);image-rendering:pixelated;opacity:.8}
.ttl{position:absolute;left:14px;top:8px;font-size:20px;line-height:22px;color:#ffe9b0;text-shadow:0 2px #0d0a1c}.hint{position:absolute;right:12px;bottom:5px;color:#a79fd0;text-shadow:0 1px #0d0a1c}.hint kbd{font:inherit;color:#ffd97a}
.card{position:relative;padding:0 2px;cursor:pointer}.sil{filter:brightness(0) opacity(.55)}.kv{display:grid;grid-template-columns:auto 1fr;gap:0 8px}.wh{color:#fff}
.cbt{position:absolute;inset:0;transition:opacity .2s}.inf{position:absolute;width:186px;height:46px;padding:0 1px}.inf.foe{left:10px;top:10px}.inf.me{right:10px;bottom:141px}.inf .nim{display:flex;gap:3px;position:absolute;right:2px;bottom:-13px}.inf .nim i{width:9px;height:9px;transform:rotate(45deg);background:#ffe08a;box-shadow:0 0 0 1px #2a1838,inset 1px 1px #fff8;transition:all .2s}.inf .nim i.off{background:#3a3060;box-shadow:0 0 0 1px #17122e}.inf .nim.brk i{background:#e0506a;animation:blk .25s steps(2) infinite}@keyframes blk{50%{opacity:.3}}.ecl{display:flex;gap:1px}.ecl i{width:6px;height:5px;background:#2a2450;box-shadow:inset 0 0 0 1px #17122e}.ecl i.on{background:#7ae0ff;box-shadow:inset 0 1px #e8ffff}.ecl i.use{background:#ff9a6a;animation:blk .4s steps(2) infinite}
.stt{padding:0 3px;height:10px;line-height:10px;color:#fff;font-size:10px;text-shadow:0 1px #0005}
.cad{position:absolute;left:50%;top:4px;margin-left:-84px;width:168px;height:62px;pointer-events:none}.cmd{position:absolute;right:8px;bottom:6px;width:250px;pointer-events:auto}.bmsg{position:absolute;left:8px;bottom:8px;width:360px;height:44px;color:#fff4dc}.dmg{position:absolute;font:20px/20px Cadran;color:#fff;text-shadow:0 2px #1a1030,1px 0 #1a1030,-1px 0 #1a1030,0 -1px #1a1030;animation:dmg .95s forwards;transform:translate(-50%,-50%);white-space:nowrap}.dmg.crit{color:#ffd050;font-size:30px}.dmg.heal{color:#8af09a}.dmg.lbl{font-size:10px;color:#ffe9b0;animation-duration:1.2s}@keyframes dmg{0%{transform:translate(-50%,-20%) scale(.5)}15%{transform:translate(-50%,-110%) scale(1.25)}30%{transform:translate(-50%,-90%) scale(1)}75%{opacity:1;transform:translate(-50%,-120%)}100%{opacity:0;transform:translate(-50%,-160%)}}
.shake{animation:shk .25s steps(5)}@keyframes shk{20%{transform:translate(3px,-1px)}40%{transform:translate(-3px,1px)}60%{transform:translate(2px,1px)}80%{transform:translate(-1px,-1px)}}
#ui input{font:inherit;background:#120e26;color:#ffe9b0;border:0;box-shadow:0 0 0 1px #e8b85a;padding:2px 5px;outline:0;width:110px;pointer-events:auto}
`});function wc(i){let e=wo.get(i);return e||(e=new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=pa(i)}),wo.set(i,e),wo.size>160&&wo.delete(wo.keys().next().value)),e}function kh(i,e=!1){let t=new Sn(i);return t.magFilter=an,t.minFilter=an,t.generateMipmaps=!1,t.colorSpace=wn,t.premultiplyAlpha=!1,e&&(t.wrapS=t.wrapT=ls),t.needsUpdate=!0,t}function Gr(i,e=!1){let t=(e?"r":"")+i.slice(-60)+i.length,n=pp.get(t);return n||(n=wc(i).then(r=>kh(r,e)),pp.set(t,n)),n}function mp(i){let e=Ke.meta.props[i];if(!e)throw new Error("D\xE9cor inconnu : "+i);return{x:e[0],y:e[1],w:e[2],h:e[3],pad:e[4]}}async function Sc(i,e,t=!0){let n=await wc(i),r=document.createElement("canvas");r.width=64,r.height=64*e;let s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);let a=new us(new Uint8Array(s.getImageData(0,0,64,64*e).data.buffer),64,64,e);return a.format=zn,a.colorSpace=wn,a.wrapS=a.wrapT=ls,a.magFilter=an,a.minFilter=t?gs:an,a.generateMipmaps=t,a.anisotropy=4,a.needsUpdate=!0,a}var Ke,pa,wo,pp,Nn,_i=bn(()=>{Tn();Ke=globalThis.NIMBES_ASSETS,pa=i=>"data:image/png;base64,"+i,wo=new Map;pp=new Map;Nn=i=>{let e=Ke.meta.ground.indexOf(i);if(e<0)throw new Error("Sol inconnu : "+i);return e}});function ma(i,e){let t=1;for(let n of e)t*=$t[i].fort.includes(n)?1.6:$t[i].faible.includes(n)?.625:1;return t}var $t,d2,Rs=bn(()=>{$t={fauve:{nom:"Fauve",col:"#c49a6c",fort:[],faible:["roche","rouage"]},seve:{nom:"S\xE8ve",col:"#5fb04e",phase:"aube",fort:["onde","roche"],faible:["seve","braise","rafale","venin"]},rafale:{nom:"Rafale",col:"#7fc8c0",phase:"aube",fort:["seve","venin"],faible:["roche","foudre","rouage"]},givre:{nom:"Givre",col:"#8ad0f0",phase:"aube",fort:["seve","rafale","roche"],faible:["givre","braise","onde","rouage"]},braise:{nom:"Braise",col:"#f0703a",phase:"zenith",fort:["seve","givre","rouage"],faible:["braise","onde","roche"]},lueur:{nom:"Lueur",col:"#f4cf5a",phase:"zenith",fort:["ombre","songe"],faible:["lueur","braise","rouage"]},roche:{nom:"Roche",col:"#a08a78",phase:"zenith",fort:["braise","rafale","foudre"],faible:["seve","roche"]},foudre:{nom:"Foudre",col:"#f8e04a",phase:"crepuscule",fort:["onde","rafale","rouage"],faible:["foudre","seve","roche"]},venin:{nom:"Venin",col:"#a05ac0",phase:"crepuscule",fort:["seve","fauve","onde"],faible:["venin","roche","rouage"]},rouage:{nom:"Rouage",col:"#b0885a",phase:"crepuscule",fort:["givre","roche","lueur"],faible:["rouage","braise","onde"]},ombre:{nom:"Ombre",col:"#5a4a8a",phase:"nuit",fort:["songe","lueur"],faible:["ombre","fauve"]},songe:{nom:"Songe",col:"#d07ad8",phase:"nuit",fort:["fauve","venin"],faible:["songe","rouage","ombre"]},onde:{nom:"Onde",col:"#4a90e0",phase:"nuit",fort:["braise","roche"],faible:["onde","seve","givre"]}},d2=Object.keys($t)});var gp,vp=bn(()=>{gp={titre:{bpm:76,key:57,mode:"dor",bar:6,ch:"1 1 4 4 1 7 5 5 6 6 4 4 1 5 1 1",lead:"voix",arp:"boite",arpS:[0,1,2,3,2,1],bass:"long",pad:.5,mel:"1' - - - 7 5 | 5 - - - - . | 6 - - 1' - 2' | 1' - - - - . | 3' - - - 2' 1' | 2' - - 7 - - | 5 - - 7 - 1' | 2' - - - - . | 3' - - - 4' 3' | 1' - - - - 7 | 6 - - 1' - 6 | 5 - - 4 - - | 3 - 5 1' - - | 7 - 5 2' - - | 1' - - - - - | - - - . . ."},village:{bpm:104,key:62,mode:"maj",bar:6,ch:"1 4 1 5 6 4 2 5 1 4 1 5 6 4 5 1",lead:"flute",arp:"pince",arpS:[0,2,1,3,1,2],bass:"pas",pad:.22,dr:"k..h.h",mel:"5 - 3 5 - 6 | 1' - 6 5 - . | 3 - 5 3 2 1 | 2 - - - . 5 | 6 - 1' 7 - 6 | 5 - 4 3 - 4 | 4 - 6 5 4 3 | 2 - - - - . | 5 - 3 5 - 6 | 1' - 2' 1' - 6 | 5 - 1' 7 6 5 | 7 - - - . 5 | 3' - 2' 1' - 6 | 4 - 6 1' - 6 | 7 - 6 5 - 7 | 1' - - - - ."},plaine:{bpm:122,key:55,mode:"maj",bar:8,ch:"1 5 6 4 1 5 4 5 6 3 4 1 2 5 1 1",lead:"flute",arp:"pince",arpS:[0,2,1,2,3,2,1,2],bass:"pas",pad:.25,dr:"k.hhs.h.",mel:"5 - 1' - 2' - 3' - | 2' - - 1' 7 - 5 - | 6 - 1' - 3' - 2' 1' | 6 - - - - . 5 6 | 1' - 2' - 3' - 5' - | 4' - 3' 2' 7 - 2' - | 1' - 6 - 4 - 6 - | 5 - - - - - . . | 6 - 3' - 3' 2' 1' - | 7 - 5 - 3 - 5 - | 6 - 1' 6 4 - 6 - | 5 - - 3 1 - . . | 2 - 4 - 6 - 1' - | 7 - 1' 2' 4' - 2' - | 1' - - - - - - - | . . . . . . . ."},foret:{bpm:88,key:52,mode:"dor",bar:8,ch:"1 1 4 4 1 7 4 1 3 7 4 4 6 5 1 1",lead:"boite",arp:"harpe",arpS:[0,1,2,3,2,3,1,2],bass:"long",pad:.4,mel:"5 - - 1' - - 7 - | 5 - - - . . . . | 6 - - 1' - - 2' - | 1' - - - . . . . | 3' - - 2' - - 1' - | 7 - - 5 - - 2 - | 4 - 6 - 1' - 6 - | 5 - - - - . . . | 3 - 5 - 7 - 2' - | 2' - 1' - 7 - 5 - | 6 - - 1' - - 4 - | 6 - - - - . . . | 1' - - 6 - - 4 - | 5 - - 7 - - 2 - | 1 - - 3 - - 5 - | 1' - - - - - . ."},grotte:{bpm:66,key:45,mode:"phr",bar:8,ch:"1 1 2 1 6 6 2 1",lead:"cloche",arp:"harpe",arpS:[0,-1,-1,2,-1,-1,1,-1],bass:"long",pad:.55,mel:"5' - - - - - - . | . . 1' - 2' - 1' - | 6 - - - - - - . | 5 - - - . . . . | 3' - - - - - 1' - | 6 - - - - . . . | 2' - - 1' - - 6 - | 5 - - - - - . ."},montagne:{bpm:96,key:50,mode:"mix",bar:8,ch:"1 7 4 1 1 7 4 5 6 4 1 7 6 7 1 1",lead:"cuivre",arp:"corde",arpS:[0,0,2,0,1,0,2,0],bass:"galop",pad:.32,dr:"k..kk.s.",mel:"1 - - 5 - - 6 - | 7 - - - 5 - - . | 6 - - 5 - 4 - 2 | 3 - - - 1 - - . | 1' - - 5 - - 1' - | 2' - - - 7 - - . | 6 - 7 - 1' - 2' - | 7 - - - - - . . | 3' - - 1' - - 6 - | 1' - - 6 - 4 - . | 5 - 6 - 5 - 3 - | 2 - - - - . . . | 6 - 1' - 3' - - - | 2' - 7 - 2' - - - | 1' - - - - - - - | - - . . . . . ."},desert:{bpm:92,key:50,mode:"phr",bar:8,ch:"1 1 2 1 1 7 2 1 4 4 1 1 2 7 1 1",lead:"pince",arp:"harpe",arpS:[0,-1,2,3,-1,2,1,-1],bass:"galop",pad:.3,dr:"k.hks.hh",mel:"1' - 2' 1' 7 - 5 - | 5 6 5 4 5 - - . | 6 - 7 6 5 - 4 - | 5 - - - - . . . | 1' - 2' 1' 3' - 2' - | 1' 7 - 5 7 - - . | 6 5 4 - 2 - 4 - | 1 - - - - . . . | 4' - 3' 2' 1' - 6 - | 4 - 6 - 1' - - . | 5' - 4' 3' 2' - 1' - | 5 - - - - . . . | 6 - 7 1' 2' - 1' - | 7 - 5 - 4 - 2 - | 1 - - - - - - - | . . . . . . . ."},lagune:{bpm:84,key:53,mode:"lyd",bar:6,ch:"1 2 1 5 6 2 4 5 3 6 2 5 1 2 1 1",lead:"flute",arp:"harpe",arpS:[0,1,2,3,2,1],bass:"long",pad:.4,dr:"..h..h",mel:"3 - 5 - 7 - | 6 - - - 4 - | 5 - - 3 - 5 | 2 - - - - . | 3' - 1' - 6 - | 4' - 3' - 2' - | 1' - - 6 - 4 | 5 - - - - . | 7 - 5 - 3 - | 1' - 6 - 3 - | 2' - 1' - 6 - | 7 - - - 5 - | 3' - - 5' - - | 4' - - 2' - - | 1' - - - - - | - - - . . ."},marais:{bpm:72,key:48,mode:"min",bar:8,ch:"1 6 1 5 4 1 2 5",lead:"corde",arp:"cloche",arpS:[0,-1,2,-1,-1,1,-1,-1],bass:"pas",pad:.4,dr:"k..h..h.",mel:"3' - 2' 1' 5 - - - | 6 - - 5 4 - 3 - | 5 - 4 3 1 - - - | 2 - - - 5, - . . | 4 - 6 - 1' - 7 6 | 5 - 3 - 1 - - . | 2 - 4 - 6 - 4 - | 5 - - - 7 - . ."},volcan:{bpm:112,key:47,mode:"phr",bar:8,ch:"1 1 2 2 1 1 7 1 4 4 2 2 1 7 1 1",lead:"cuivre",arp:"corde",arpS:[0,0,1,0,2,0,1,0],bass:"galop",pad:.35,dr:"k.kks.kh",mel:"1 - - 2 - - 1 - | 5 - - - - . . . | 6 - - 5 - - 4 - | 2 - - - - . . . | 1' - - 7 - - 5 - | 1' - - 2' - - 3' - | 2' - 7 - 5 - 4 - | 1 - - - - . . . | 4 - 6 - 1' - - - | 3' - 2' - 1' - 6 - | 2' - - 1' - 6 - 4 | 2 - - - - . . . | 5 - 1' - 5 - 1' - | 7 - 2' - 7 - 4 - | 1' - - - - - - - | . . . . . . . ."},neige:{bpm:80,key:59,mode:"maj",bar:6,ch:"1 3 4 1 6 3 4 5 1 3 4 4 2 5 1 1",lead:"boite",arp:"cloche",arpS:[0,-1,1,-1,2,-1],bass:"long",pad:.45,mel:"5 - - 1' - 2' | 3' - - 2' - 7 | 1' - 6 - 4 - | 5 - - - - . | 6 - - 1' - 3' | 2' - - 7 - 5 | 6 - 4 - 1' - | 7 - - - - . | 5 - 3' - 2' 1' | 7 - 5 - 3 - | 4 - 6 - 1' - | 3' - 2' 1' 6 - | 4 - 6 - 2' - | 1' - 7 - 5 - | 1' - - - - - | . . . . . ."},reve:{bpm:60,key:54,mode:"lyd",bar:8,ch:"1 1 2 2 6 6 5 5",lead:"voix",arp:"harpe",arpS:[0,1,2,3,4,3,2,1],bass:"long",pad:.55,mel:"7 - - - - - 5 - | 3' - - - - - . . | 2' - - 1' - - 6 - | 4 - - - - - . . | 1' - - 3' - - 5' - | 4' - - 3' - - 1' - | 2' - - - 7 - - - | 5 - - - - - . ."},ruines:{bpm:70,key:50,mode:"dor",bar:8,ch:"1 7 6 7 1 3 4 5",lead:"cloche",arp:"boite",arpS:[0,2,1,2,0,2,1,2],bass:"long",pad:.5,dr:"t...t...",mel:"1' - - 5 - - 7 - | 2' - - - 7 - 5 - | 6 - - 1' - - 3' - | 2' - - - - - . . | 3' - - 5' - - 1' - | 7 - - 5 - - 3 - | 4 - 6 - 1' - 6 - | 5 - - - 7 - . ."},combat:{bpm:152,key:52,mode:"min",bar:8,ch:"1 1 6 7 1 1 6 5 4 1 6 7 4 5 1 5",lead:"pulse",arp:"corde",arpS:[0,2,0,1,0,2,0,1],bass:"galop",pad:.2,dr:"k.hks.kh",mel:"1' - 7 1' 5 - 3 - | 5 - 1' - 2' 3' 2' - | 1' - 6 1' 3' - 1' - | 2' - 7 - 5 - 7 - | 1' - 7 1' 5 - 3 - | 5 - 1' - 3' 5' 4' 3' | 4' - 3' 1' 6 - 1' - | 7 - - - 5 - - . | 6 - 4 - 6 1' - 6 | 5 - 3 - 5 1' - . | 1' - 6 - 1' 3' - 1' | 2' - - 7 - - 2' - | 4' - 3' 2' 1' - 6 - | 7 - 1' 2' 5' - 4' - | 3' - - 1' - - 5 - | 1' - - - 7 - . ."},rival:{bpm:160,key:50,mode:"dor",bar:8,ch:"1 4 1 7 1 4 6 5 3 7 4 1 6 7 1 1",lead:"cuivre",arp:"pulse",arpS:[0,1,2,0,1,2,0,2],bass:"galop",pad:.2,dr:"k.khs.kh",mel:"1 - 1 3 5 - 1' - | 6 - - 4 - - 6 - | 5 - 5 6 7 - 5 - | 4 - 2 - 4 - - . | 1' - 1' 7 1' - 3' - | 4' - - 3' - 1' - - | 6 - 1' - 6 - 4 - | 5 - - - 7 - - . | 3' - - 2' 1' - 7 - | 2' - - 7 5 - 2 - | 4 - 6 - 1' - 2' - | 3' - - - - - . . | 1' - 6 - 1' 3' - - | 2' - 7 - 2' 4' - - | 3' - 1' - 5 - 7 - | 1' - - - - - . ."},gardien:{bpm:144,key:48,mode:"min",bar:8,ch:"1 1 7 7 6 6 5 5 4 4 1 1 2 2 5 5",lead:"cuivre",arp:"corde",arpS:[0,0,2,0,3,0,2,0],bass:"galop",pad:.32,dr:"k.kksskh",mel:"1' - - 5 1' - 2' - | 3' - - 2' 1' - 5 - | 2' - - 7 2' - 3' - | 4' - - 3' 2' - 7 - | 1' - - 6 1' - 3' - | 6' - 5' - 3' - 1' - | 2' - - - 7 - - - | 5 - 7 - 2' - 4' - | 4' - - 1' 4' - 6' - | 5' - 4' - 3' - 1' - | 3' - - 1' 5 - 1' - | 3' - 4' - 5' - - - | 4' - 2' - 6 - 2' - | 4' - 3' - 2' - 1' - | 7 - - 2' - - 5' - | 5' - - - 4' - 2' -"},legende:{bpm:132,key:45,mode:"phr",bar:8,ch:"1 1 2 2 1 1 7 7 6 6 2 2 4 5 1 1",lead:"voix",arp:"cloche",arpS:[0,2,3,2,1,2,3,2],bass:"galop",pad:.5,dr:"k..ks.k.",mel:"1' - - - 2' - 1' - | 5 - - - - - . . | 6 - - - 1' - 2' - | 4' - - 3' 2' - - - | 5' - - - 4' 3' 2' - | 1' - 2' - 3' - 1' - | 7 - - 5 - - 4 - | 5 - - - - - . . | 3' - - 1' - - 6 - | 1' - 3' - 6' - 5' - | 4' - - 2' - - 6 - | 2' - 1' - 6 - 4 - | 4' - 3' - 1' - 6 - | 5 - 7 - 2' - 4' - | 1' - - - - - - - | . . . . . . . ."},victoire:{bpm:126,key:57,mode:"maj",bar:8,ch:"1 4 5 1 6 4 5 1",lead:"flute",arp:"boite",arpS:[0,1,2,3,2,1,2,1],bass:"pas",pad:.25,dr:"k.h.s.h.",mel:"1' - 5 1' 3' - - - | 4' - 3' 2' 1' - 6 - | 7 - 1' 2' 5 - 7 - | 1' - - - 5 - - . | 6 - 1' - 3' - 2' 1' | 6 - 4 - 6 - 1' - | 2' - 7 - 5 - 7 - | 1' - - - - - . ."},evolution:{bpm:96,key:50,mode:"lyd",bar:8,ch:"1 2 1 2 6 2 4 5",lead:"boite",arp:"harpe",arpS:[0,1,2,3,4,3,2,1],bass:"long",pad:.5,mel:"1 - 3 - 5 - 7 - | 2 - 4 - 6 - 1' - | 3 - 5 - 7 - 3' - | 4 - 6 - 1' - 4' - | 1' - 3' - 6' - - - | 2' - 4' - 6' - - - | 5' - 4' - 3' - 1' - | 2' - - - 5' - - -"}}});function Lc(){if(rt){rt.state==="suspended"&&rt.resume();return}try{rt=new AudioContext}catch{return}let i=rt.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=4,i.connect(rt.destination);let e=o=>{let l=rt.createGain();return l.gain.value=o,l.connect(i),l};Rc=e(pe.musique*.5),Ps=e(pe.effets*.6),zh=e(pe.effets*.35);let t=rt.sampleRate*2.2|0,n=rt.createBuffer(2,t,rt.sampleRate);for(let o=0;o<2;o++){let l=n.getChannelData(o),c=0;for(let u=0;u<t;u++)c+=(Math.random()*2-1-c)*.45,l[u]=c*(1-u/t)**3}Cs=rt.createConvolver(),Cs.buffer=n,Ec=rt.createGain(),Ec.gain.value=.5,Cs.connect(Ec),Ec.connect(Rc),Cc=rt.createBuffer(1,rt.sampleRate*2,rt.sampleRate);let r=Cc.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;let s=ga;ga="",s&&vn(s);let a=Ic;Ic="",a&&Eo(a)}function Bh(){rt&&(Rc.gain.setTargetAtTime(pe.musique*.5,rt.currentTime,.05),Ps.gain.setTargetAtTime(pe.effets*.6,rt.currentTime,.05),zh.gain.setTargetAtTime(pe.effets*.35,rt.currentTime,.05))}function gn(i,e,t,n,r,s,a,o){let l=i.gain;return l.setValueAtTime(1e-4,e),l.linearRampToValueAtTime(t,e+n),l.linearRampToValueAtTime(t*s,e+n+r),l.setValueAtTime(t*s,Math.max(e+n+r,e+a)),l.exponentialRampToValueAtTime(1e-4,Math.max(e+n+r,e+a)+o),Math.max(e+n+r,e+a)+o}function Pt(i,e,t,n,r,s=0){let a=rt.createOscillator();return a.type=i,a.frequency.value=e,a.detune.value=s,a.connect(r),a.start(t),a.stop(n+.02),a}function So(i,e,t,n,r,s,a=.3){let o=rt,l=o.createGain(),c=Ac(e);if(l.connect(s),a){let h=o.createGain();h.gain.value=a,l.connect(h),h.connect(Cs)}let u;switch(i){case"flute":{u=gn(l,t,r*.5,.04,.1,.75,n,.16);let h=Pt("triangle",c,t,u,l),d=o.createOscillator(),f=o.createGain();Pt("sine",c*2,t,u,l).detune.value=4,d.frequency.value=5.2,f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(c*.009,t+.35),d.connect(f),f.connect(h.frequency),d.start(t),d.stop(u);break}case"boite":{u=gn(l,t,r*.55,.003,.5,.12,.1,.9),Pt("sine",c,t,u,l);let h=o.createGain();h.connect(l),gn(h,t,.35,.002,.18,.02,.1,.2),Pt("sine",c*4.01,t,t+.5,h);break}case"cloche":{u=gn(l,t,r*.42,.004,1.1,.15,.2,1.4),Pt("sine",c,t,u,l);let h=o.createOscillator(),d=o.createGain();h.frequency.value=c*2.76,d.gain.setValueAtTime(c*1.4,t),d.gain.exponentialRampToValueAtTime(1,t+1);let f=Pt("sine",c*1,t,u,l,5);h.connect(d),d.connect(f.frequency),h.start(t),h.stop(u);break}case"harpe":case"pince":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(Math.min(9e3,c*7),t),h.frequency.exponentialRampToValueAtTime(Math.max(200,c*1.2),t+.4),h.connect(l),u=gn(l,t,r*(i==="harpe"?.4:.34),.003,.35,.2,.05,i==="harpe"?.7:.25),Pt(i==="harpe"?"triangle":"sawtooth",c,t,u,h);break}case"corde":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=Math.min(3200,c*4),h.connect(l),u=gn(l,t,r*.2,.05,.1,.8,n,.15),Pt("sawtooth",c,t,u,h,-7),Pt("sawtooth",c,t,u,h,7);break}case"cuivre":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(c*1.5,t),h.frequency.linearRampToValueAtTime(c*6,t+.07),h.frequency.linearRampToValueAtTime(c*3,t+.3),h.connect(l),u=gn(l,t,r*.27,.03,.12,.75,n,.12),Pt("sawtooth",c,t,u,h,-5),Pt("square",c,t,u,h,5);break}case"pulse":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=3600,h.connect(l),u=gn(l,t,r*.19,.005,.08,.7,n,.06),Pt("square",c,t,u,h),Pt("square",c,t,u,h,9);break}default:{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=c*3,h.connect(l),u=gn(l,t,r*.36,.12,.2,.85,n,.45),Pt("triangle",c,t,u,h,-6),Pt("sine",c,t,u,h,6),Pt("sawtooth",c,t,u,h).detune.value=2}}}function Pc(i,e,t,n,r,s="bandpass",a=1,o=t){let l=rt,c=l.createBufferSource(),u=l.createBiquadFilter(),h=l.createGain();c.buffer=Cc,c.loop=!0,u.type=s,u.Q.value=a,u.frequency.setValueAtTime(t,i),u.frequency.exponentialRampToValueAtTime(Math.max(20,o),i+e),h.gain.setValueAtTime(n,i),h.gain.exponentialRampToValueAtTime(1e-4,i+e),c.connect(u),u.connect(h),h.connect(r),c.start(i,Math.random()),c.stop(i+e+.02)}function kb(i,e,t){let n=rt;if(i==="k"||i==="t"){let r=n.createOscillator(),s=n.createGain();r.frequency.setValueAtTime(i==="k"?130:190,e),r.frequency.exponentialRampToValueAtTime(i==="k"?42:80,e+.13),s.gain.setValueAtTime(i==="k"?.5:.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(s),s.connect(t),r.start(e),r.stop(e+.22)}else i==="s"?Pc(e,.13,1900,.24,t,"bandpass",.7):i==="h"&&Pc(e,.04,7500,.09,t,"highpass")}function vn(i){if(i===ga||(ga=i,!rt))return;clearTimeout(xp);let e=rt;if(Tc){let m=Tc;m.gain.setTargetAtTime(0,e.currentTime,.22),setTimeout(()=>m.disconnect(),1800),Tc=null}let t=gp[i];if(!t)return;let n=e.createGain();n.gain.value=t.vol??1,n.connect(Rc),Tc=n;let r=60/t.bpm/2,s=Fb[t.mode],a=t.ch.split(" ").map(Number),o=t.mel.split(/[\s|]+/).filter(Boolean),l=Math.max(o.length,a.length*t.bar),c=(m,v=0)=>t.key+s[((m-1)%7+7)%7]+12*Math.floor((m-1)/7)+12*v,u=0,h=e.currentTime+.12,d=0,f=()=>{if(!(ga!==i||!rt)){for(;h<e.currentTime+.28;){let m=u%l,v=Math.floor(m/t.bar)%a.length,g=m%t.bar,p=a[v],S=o[m%o.length];if(S&&/^\d/.test(S)){let M=1;for(;o[(m+M)%o.length]==="-"&&M<12;)M++;let R=+S[0],C=(S.match(/'/g)?.length??0)-(S.match(/,/g)?.length??0);So(t.lead,c(R,C),h,M*r*.94,.62,n,.4),d%2&&t.lead!=="pulse"&&So("boite",c(R,C+1),h,r,.13,n,.5)}if(t.arp){let M=t.arpS[g%t.arpS.length];M>=0&&So(t.arp,c(p+[0,2,4,7,9][M]),h,r*.9,.34,n,.3)}let b=c(p,-1);if(t.bass==="long"?g===0:t.bass==="pas"?g===0||g===(t.bar===6?3:4):t.bass==="galop"&&(g%2===0||g===3)){let M=e.createGain();M.connect(n);let R=t.bass==="long"?r*t.bar*.9:t.bass==="pas"?r*2.4:r*.8,C=gn(M,h,.3,.012,.1,.7,R,.08);Pt("triangle",Ac(t.bass==="pas"&&g?b+7:b),h,C,M)}if(t.pad&&g===0)for(let M of[0,2,4]){let R=e.createGain(),C=e.createBiquadFilter();C.type="lowpass",C.frequency.value=900,C.connect(R),R.connect(n),R.connect(Cs);let P=gn(R,h,t.pad*.085,r*2,r,.9,r*t.bar*.85,r*2);Pt("sawtooth",Ac(c(p+M)),h,P,C,-8),Pt("sawtooth",Ac(c(p+M)),h,P,C,8)}t.dr&&kb(t.dr[g%t.dr.length],h,n),h+=r,u++,u%l===0&&d++}xp=setTimeout(f,90)}};f()}function Eo(i){if(i===Ic||(Ic=i,!rt)||(Oh?.stop(),Oh=null,!i))return;let e=rt,t=e.createGain();t.gain.value=0,t.gain.linearRampToValueAtTime(1,e.currentTime+2),t.connect(zh);let n=!0,r=(l,c,u,h,d,f="bandpass")=>{let m=e.createBufferSource(),v=e.createBiquadFilter(),g=e.createGain(),p=e.createOscillator(),S=e.createGain();return m.buffer=Cc,m.loop=!0,v.type=f,v.frequency.value=l,v.Q.value=c,g.gain.value=u,p.frequency.value=h,S.gain.value=u*d,p.connect(S),S.connect(g.gain),m.connect(v),v.connect(g),g.connect(t),m.start(),p.start(),()=>{m.stop(),p.stop()}},s=[],a=(l,c,u)=>{let h=()=>{n&&(u(),setTimeout(h,(l+Math.random()*(c-l))*1e3))};setTimeout(h,Math.random()*c*1e3)},o=(l,c)=>{for(let u=0;u<c;u++){let h=e.currentTime+u*.11,d=e.createOscillator(),f=e.createGain();d.frequency.setValueAtTime(l*(1+Math.random()*.2),h),d.frequency.exponentialRampToValueAtTime(l*(1.3+Math.random()*.3),h+.06),f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(.1,h+.02),f.gain.exponentialRampToValueAtTime(1e-4,h+.09),d.connect(f),f.connect(t),d.start(h),d.stop(h+.1)}};switch(i){case"oiseaux":s.push(r(500,.4,.05,.11,.6)),a(1.5,5,()=>o(2200+Math.random()*1600,2+Math.random()*4|0));break;case"foret":s.push(r(700,.5,.09,.13,.7)),a(2,7,()=>o(1500+Math.random()*1500,1+Math.random()*3|0));break;case"nuit":s.push(r(400,.4,.04,.08,.5)),a(.5,1.6,()=>o(4300,3)),a(7,16,()=>{let l=e.currentTime;for(let c of[0,.35]){let u=e.createGain();u.connect(t),Pt("sine",360,l+c,gn(u,l+c,.1,.05,.1,.6,.2,.15),u)}});break;case"vent":s.push(r(420,.8,.3,.09,.8),r(900,2,.07,.17,.9));break;case"desert":s.push(r(600,.7,.2,.07,.8),r(2600,1.5,.03,.2,.9));break;case"mer":s.push(r(380,.4,.34,.12,.85,"lowpass"),r(2400,.6,.05,.12,.9)),a(6,15,()=>{let l=e.currentTime,c=e.createGain();c.connect(t),Pt("triangle",1100,l,gn(c,l,.05,.05,.1,.7,.25,.2),c).frequency.linearRampToValueAtTime(760,l+.45)});break;case"marais":s.push(r(260,.6,.14,.1,.5,"lowpass")),a(.8,3,()=>{let l=e.currentTime,c=e.createGain(),u=130+Math.random()*90;c.connect(t),Pt("square",u,l,gn(c,l,.035,.02,.05,.5,.12,.06),c)}),a(1,4,()=>o(3600,2));break;case"lave":s.push(r(110,.7,.7,.21,.6,"lowpass")),a(.4,2.2,()=>{let l=e.currentTime,c=e.createGain();c.connect(t),Pt("sine",90+Math.random()*60,l,gn(c,l,.22,.01,.05,.4,.05,.08),c).frequency.exponentialRampToValueAtTime(240,l+.1)});break;case"neige":s.push(r(800,1.2,.16,.06,.9),r(300,.5,.13,.1,.7));break;case"grotte":s.push(r(120,.8,.2,.05,.5,"lowpass")),a(1,5,()=>{let l=e.currentTime,c=e.createGain(),u=e.createGain();u.gain.value=.9,c.connect(t),c.connect(u),u.connect(Cs),Pt("sine",900+Math.random()*900,l,gn(c,l,.14,.002,.03,.3,.02,.1),c).frequency.exponentialRampToValueAtTime(2200,l+.05)});break;case"reve":s.push(r(1200,6,.1,.07,.9),r(700,8,.12,.11,.9)),a(2,6,()=>So("cloche",78+[0,2,4,7,9][Math.random()*5|0],e.currentTime,.4,.1,t,.6));break}Oh={stop(){n=!1,t.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>{s.forEach(l=>l()),t.disconnect()},1500)}}}function de(i){if(!(!rt||pe.effets<=0))try{Ob[i]?.()}catch{}}function hn(i,e=1){if(!rt)return;let t=nt[i],n=rt;if(!t)return;let r=t.id*2654435761>>>0,s=()=>(r=Math.imul(r^r>>>15,2246822507)+2654435769>>>0)/4294967296,a=Math.max(75,880/(.6+t.taille*1.15))*(.85+s()*.4)*e,o=1+Math.floor(s()*3.2),l={lueur:"triangle",songe:"sine",onde:"sine",rouage:"square",foudre:"sawtooth",ombre:"sawtooth",givre:"triangle"}[t.types[0]]??(s()>.5?"square":"sawtooth"),c=n.currentTime+.01;for(let u=0;u<o;u++){let h=(.09+s()*.22)*(1+t.taille*.12),d=a*(.8+s()*.7),f=n.createGain(),m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=d*(3+s()*4),m.Q.value=3,m.connect(f),f.connect(Ps);let v=n.createGain();v.gain.value=.25,f.connect(v),v.connect(Cs);let g=gn(f,c,l==="sine"?.34:.17,.01,.04,.7,h,.07),p=Pt(l,d,c,g,m);p.frequency.setValueAtTime(d*(.8+s()*.5),c),p.frequency.linearRampToValueAtTime(d*(1+s()*.6),c+h*.35),p.frequency.exponentialRampToValueAtTime(d*(.45+s()*.6),c+h+.05);let S=n.createOscillator(),b=n.createGain();S.frequency.value=12+s()*34,b.gain.value=d*s()*.16,S.connect(b),b.connect(p.frequency),S.start(c),S.stop(g),s()>.5&&Pc(c,h,d*3,.07,Ps,"bandpass",2),c+=h*(.8+s()*.5)}}var Fb,Ac,rt,Rc,Ps,zh,Cs,Ec,Cc,ga,xp,Tc,va,Ic,Oh,Be,it,un,Ob,Mi=bn(()=>{vp();Hn();bi();Fb={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],lyd:[0,2,4,6,7,9,11],phr:[0,1,3,5,7,8,10],mix:[0,2,4,5,7,9,10]},Ac=i=>440*2**((i-69)/12),rt=null,ga="",xp=0,Tc=null;va=()=>ga,Ic="",Oh=null;Be=(i,e,t,n,r,s=0)=>{let a=rt.currentTime+s,o=rt.createGain();o.connect(Ps);let l=Pt(i,e,a,gn(o,a,r,.005,n*.3,.6,n*.6,n*.4),o);l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n)},it=(i,e,t,n,r=0,s=1,a="bandpass")=>Pc(rt.currentTime+r,i,e,n,Ps,a,s,t),un=(i,e,t,n=.5,r=.2)=>e.forEach((s,a)=>s&&So(i,s,rt.currentTime+a*t,r,n,Ps,.3)),Ob={curseur:()=>Be("square",880,990,.04,.06),ok:()=>{Be("square",660,700,.05,.08),Be("square",990,1050,.08,.08,.05)},annuler:()=>Be("square",520,340,.09,.07),refus:()=>{Be("square",180,160,.08,.1),Be("square",150,130,.1,.1,.09)},texte:()=>Be("triangle",420+Math.random()*60,380,.025,.05),menu:()=>{it(.1,1200,3200,.1),Be("triangle",500,800,.08,.1)},porte:()=>{Be("square",120,80,.12,.12),it(.18,600,200,.25)},pas_herbe:()=>it(.05,1800,900,.05),pas_pierre:()=>it(.035,900,500,.07,0,2),pas_bois:()=>Be("sine",170,110,.05,.1),pas_eau:()=>it(.12,700,1600,.1,0,2),pas_neige:()=>it(.07,2600,1400,.06),pas_sable:()=>it(.06,3e3,1500,.035),coffre:()=>un("boite",[67,71,74,79,83],.08,.6),objet:()=>un("boite",[72,76,79,84],.09,.55),objet_rare:()=>un("cloche",[67,71,74,78,83,86],.11,.5),quete:()=>un("flute",[69,0,74,78,81],.1,.6,.25),soin:()=>un("harpe",[60,64,67,71,72,76,79,83],.07,.6),sauve:()=>un("boite",[76,83,88],.11,.5),niveau:()=>un("pulse",[67,71,74,79,0,79,83],.07,.6,.12),sceau:()=>un("cuivre",[60,60,64,67,0,72,71,72],.13,.7,.24),rencontre:()=>{for(let i=0;i<5;i++)Be("sawtooth",300+i*160,700+i*220,.1,.1,i*.07);it(.6,300,6e3,.16)},surprise:()=>{Be("square",900,1400,.08,.12),Be("square",1400,1400,.12,.1,.08)},fuite:()=>{it(.3,3e3,600,.15),Be("triangle",900,300,.25,.1)},choc:()=>{Be("sine",190,50,.16,.6),it(.12,900,200,.5)},griffe:()=>{for(let i=0;i<3;i++)it(.07,5200,1500,.35,i*.055,2)},feuille:()=>{for(let i=0;i<5;i++)it(.06,3600+i*300,1700,.2,i*.05,3)},racine:()=>{Be("sawtooth",70,45,.4,.2),it(.4,300,700,.35)},feu:()=>{it(.5,400,1900,.5,0,.6),it(.35,2600,700,.16,.1)},eruption:()=>{Be("sine",90,30,.7,.7),it(.8,200,1700,.6,0,.5)},fumee:()=>it(.7,900,250,.3,0,.6),eau:()=>{it(.4,500,2100,.4,0,1.6),Be("sine",380,850,.18,.16,.05)},roche:()=>{Be("triangle",130,38,.3,.65),it(.3,420,120,.6,0,.8)},vent:()=>{it(.5,700,3400,.36,0,2.2),it(.35,3400,900,.18,.22,2)},foudre:()=>{for(let i=0;i<4;i++)it(.05,6500,2200,.5,i*.05),Be("sawtooth",1900-i*260,160,.05,.16,i*.05);Be("sine",110,34,.4,.4,.15)},glace:()=>{un("boite",[91,95,98,103],.04,.4),it(.25,7e3,4200,.18,.05,3)},poison:()=>{for(let i=0;i<5;i++)Be("sine",170+Math.random()*130,420,.08,.22,i*.07)},reve:()=>{Be("sine",420,960,.5,.16),Be("sine",636,1400,.5,.1,.06),un("cloche",[79,86],.15,.25)},ombre:()=>{Be("sawtooth",200,52,.45,.24),it(.45,1300,160,.3)},lumiere:()=>{un("cloche",[84,88,91,96],.06,.4),Be("sine",900,2e3,.3,.09)},metal:()=>{for(let i of[620,947,1430])Be("square",i,i*.98,.22,.07);it(.06,4200,2200,.45)},cadran:()=>{for(let i=0;i<4;i++)Be("square",i%2?1150:1500,900,.03,.14,i*.12);un("cloche",[62,69],.1,.5)},aura:()=>{Be("triangle",330,990,.4,.17),un("boite",[76,81,88],.09,.3)},garde:()=>{Be("triangle",600,600,.2,.2),un("boite",[72,79],.06,.35)},coup:()=>{Be("square",210,60,.11,.28),it(.09,1700,400,.45)},coup_fort:()=>{Be("square",270,42,.2,.36),it(.17,2700,320,.65),un("boite",[88],.1,.25)},coup_faible:()=>{Be("triangle",170,90,.09,.25),it(.05,700,400,.18)},brise:()=>{it(.55,8e3,1500,.5,0,1.4),un("boite",[103,98,95,91,86,83],.035,.5),Be("sine",160,40,.5,.5)},ko:()=>{Be("triangle",620,70,.7,.28)},xp:()=>Be("triangle",600,760,.05,.05),baisse:()=>Be("sawtooth",700,260,.3,.1),hausse:()=>Be("sawtooth",360,860,.3,.1),lance:()=>{it(.35,900,2600,.16,0,2),Be("triangle",420,980,.3,.12)},aspire:()=>{Be("sine",1700,320,.5,.2),un("harpe",[88,83,79,74,71],.06,.4)},bat:()=>{Be("sine",210,120,.12,.4),Be("triangle",840,620,.07,.1)},capture:()=>un("boite",[71,76,79,83,88,91,95],.085,.7),echappe:()=>{it(.35,6e3,900,.4),Be("square",300,900,.16,.12)},ronces:()=>{for(let i=0;i<4;i++)it(.08,3200,900,.3,i*.07,2)},explose:()=>{Be("sine",120,28,.6,.7),it(.6,900,100,.7,0,.5)},eteint:()=>it(.7,3500,700,.3,0,.7),tic:()=>Be("square",1500,1100,.025,.05),evolue:()=>{un("harpe",[55,62,67,71,74,79,83,86,91],.055,.7),it(1,500,7e3,.16)}}});function _p(){addEventListener("keydown",i=>{if(Lc(),Nc){i.preventDefault();let e=Nc;Nc=null,e(i.code);return}i.target?.tagName==="INPUT"&&i.code!=="Enter"&&i.code!=="Escape"||(["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Backspace"].includes(i.code)&&i.preventDefault(),i.code!=="F11"&&(i.repeat||(Dc.add(i.code),zb(i.code).forEach(e=>Is.set(e,performance.now())),i.code==="Space"&&Is.set("ok",performance.now()))))}),addEventListener("keyup",i=>Dc.delete(i.code)),addEventListener("blur",()=>{Dc.clear(),Ot.down=!1}),addEventListener("mousemove",i=>{Ot.x=i.clientX,Ot.y=i.clientY,Ot.moved=performance.now()}),addEventListener("mousedown",i=>{Lc(),Ot.onUI=!!i.target.closest?.(".ui-hit"),i.button===0&&(Ot.down=!Ot.onUI,Ot.clicked=!Ot.onUI),i.button===2&&Is.set("annuler",performance.now())}),addEventListener("mouseup",()=>{Ot.down=!1}),addEventListener("contextmenu",i=>i.preventDefault())}function Mp(){let i=navigator.getGamepads?.()[0];if(!i)return;Gi.x=Math.abs(i.axes[0])>.25?i.axes[0]:0,Gi.y=Math.abs(i.axes[1])>.25?i.axes[1]:0;let e={};for(let t in bp)i.buttons[t]?.pressed&&(e[bp[t]]=!0);Gi.x<-.6&&(e.gauche=!0),Gi.x>.6&&(e.droite=!0),Gi.y<-.6&&(e.haut=!0),Gi.y>.6&&(e.bas=!0);for(let t in e)Hh[t]||(Is.set(t,performance.now()),Lc());Hh=e}var Dc,Is,Ot,Nc,Hh,Gi,yp,zb,bp,Jn,An,Uc,wp,Sp,gr,vr=bn(()=>{Hn();Mi();Dc=new Set,Is=new Map,Ot={x:0,y:0,down:!1,moved:0,onUI:!1,clicked:!1,right:!1},Nc=null,Hh={},Gi={x:0,y:0},yp=i=>{Nc=i},zb=i=>Object.keys(pe.keys).filter(e=>pe.keys[e].includes(i));bp={0:"ok",1:"annuler",2:"courir",3:"menu",9:"menu",8:"carte",12:"haut",13:"bas",14:"gauche",15:"droite",5:"courir",4:"furtif"};Jn=i=>pe.keys[i].some(e=>Dc.has(e))||!!Hh[i],An=i=>{let e=Is.get(i);return e===void 0?!1:(Is.delete(i),performance.now()-e<250)},Uc=()=>{Is.clear(),Ot.clicked=!1},wp=()=>{let i=(Jn("droite")?1:0)-(Jn("gauche")?1:0),e=(Jn("bas")?1:0)-(Jn("haut")?1:0);return(Gi.x||Gi.y)&&(i=Gi.x,e=Gi.y),{x:i,y:e}},Sp=null;navigator.keyboard?.getLayoutMap?.().then(i=>Sp=i).catch(()=>{});gr=i=>({ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"Entr\xE9e",Escape:"\xC9chap",Backspace:"Retour",ShiftLeft:"Maj",ShiftRight:"Maj dr.",ControlLeft:"Ctrl",Tab:"Tab",Space:"Espace"})[i]?.replace(/[↑↓←→]/,e=>({"\u2191":"Haut","\u2193":"Bas","\u2190":"Gauche","\u2192":"Droite"})[e])??(Sp?.get(i)?.toUpperCase()||i.replace(/^(Key|Digit)/,""))});function y(i,e="",...t){let[n,r]=i.split("#"),s=document.createElement(n||"div");return r&&(s.id=r),e&&(s.className=e),Vh(s,...t),s}function Vh(i,...e){for(let t of e)Array.isArray(t)?Vh(i,...t):t!=null&&t!==!1&&i.appendChild(t instanceof Node?t:document.createTextNode(String(t)));return i}async function Rp(){let i=new FontFace("Cadran",`url(data:font/ttf;base64,${Ke.font})`);await i.load(),document.fonts.add(i),document.head.append(Object.assign(document.createElement("style"),{textContent:fp})),Dt=y("div#ui"),document.body.append(Dt);let e=new Image;e.src=pa(Ke.ui),await e.decode();for(let r=0;r<6;r++){let s=document.createElement("canvas");s.width=s.height=32,s.getContext("2d").drawImage(e,-r*32,0),Dt.style.setProperty("--f"+r,`url(${s.toDataURL()})`)}Dt.style.setProperty("--icons",`url(${pa(Ke.icons)})`);let t=document.createElement("canvas");t.width=320,t.height=180;let n=t.getContext("2d");for(let r=0;r<90;r++){n.fillStyle=["#8a7ad8","#fff0b0","#ffffff"][r%3],n.globalAlpha=.2+Math.random()*.6;let s=Math.random()*320|0,a=Math.random()*180|0;n.fillRect(s,a,1,1),r%11===0&&(n.fillRect(s-1,a,3,1),n.fillRect(s,a-1,1,3))}Dt.style.setProperty("--stars",`url(${t.toDataURL()})`),addEventListener("resize",kc),kc()}function kc(){let i=innerWidth,e=innerHeight;Kn=Math.max(.75,Math.min(i/640,e/360)),Kn=Kn>=1?Math.floor(Kn*2)/2:Kn,Ep=i/Kn,Tp=e/Kn,Q(Dt,{width:Ep+"px",height:Tp+"px",transform:`scale(${Kn})`})}function Mt(i,e={}){let t={el:i,cancel:e.cancel,block:e.block??!0,key:e.key,tick:e.tick,free:e.free};return t.block&&!t.free&&xa()?.sel?.classList.remove("sel"),Dt.append(i),wi.push(t),nn(t,e.first),t}function st(i){let e=wi.indexOf(i);e>=0&&wi.splice(e,1),i.el.remove();let t=xa();t&&nn(t,t.sel?.isConnected?t.sel:void 0,!0)}function nn(i,e,t=!0){let n=Pp(i);if(!n.length)return;let r=e&&n.includes(e)?e:i.sel&&n.includes(i.sel)?i.sel:n[0];To(i,r,t)}function To(i,e,t=!1){i.sel!==e&&(i.sel?.classList.remove("sel"),t||de("curseur")),i.sel=e,e.classList.add("sel"),e.scrollIntoView({block:"nearest"}),e._f?.()}function Vn(i,e,t){return i.classList.add("nav","ui-hit"),i._f=t,i._c=e,i.addEventListener("mousemove",()=>{let n=wi.find(r=>r.el.contains(i));n&&n===xa()&&n.sel!==i&&performance.now()-Ot.moved<60&&To(n,i)}),i.addEventListener("click",n=>{n.stopPropagation();let r=wi.find(s=>s.el.contains(i));r&&r===xa()&&(To(r,i,!0),i.classList.contains("off")?de("refus"):de("ok"),e())}),i}function Bb(i,e,t){let n=Pp(i);if(!n.length)return;let r=i.sel??n[0],s=r.getBoundingClientRect(),a=s.left+s.width/2,o=s.top+s.height/2,l=null,c=1e9,u=null,h=-1e9;for(let f of n){if(f===r)continue;let m=f.getBoundingClientRect(),v=m.left+m.width/2-a,g=m.top+m.height/2-o,p=e?Math.min(s.bottom,m.bottom)-Math.max(s.top,m.top):Math.min(s.right,m.right)-Math.max(s.left,m.left),S=e?v*e:g*t,b=Math.abs(e?g:v);if(S>3){let M=S+(p>2?0:b*2.6+20);M<c&&(c=M,l=f)}else S<-3&&p>2&&-S>h&&(h=-S,u=f)}let d=l??(t?u:null);d&&To(i,d)}function Ip(){let i=xa();if(!i||i.free||(i.tick?.(),wi[wi.length-1]!==i))return;let e=performance.now();for(let[t,n,r]of[["haut",0,-1],["bas",0,1],["gauche",-1,0],["droite",1,0]]){let s=An(t);if(s?Fc={a:t,t:e+320}:Fc.a===t&&Jn(t)&&e>Fc.t&&(s=!0,Fc.t=e+85),s){i.key?.(t)||Bb(i,n,r);return}}if(An("ok")){!i.key?.("ok")&&i.sel&&(de(i.sel.classList.contains("off")?"refus":"ok"),i.sel._c?.());return}for(let t of["menu","carte"])if(i.key&&An(t)&&i.key(t))return;if(An("annuler")){if(i.key?.("annuler"))return;i.cancel&&(de("annuler"),i.cancel())}}function Ro(i,e){let t=i+e,n=Ap.get(t);if(!n){let r=atob(Ke[i][e]),s=new Uint8Array(r.length);for(let a=0;a<r.length;a++)s[a]=r.charCodeAt(a);n=URL.createObjectURL(new Blob([s],{type:"image/png"})),Ap.set(t,n)}return n}function Un(i,e=1,t={}){let n=Q(y("div","px"+(t.sil?" sil":"")),{width:128*e+"px",height:128*e+"px",backgroundImage:`url(${Ro("creature",i)})`,backgroundSize:`${1152*e}px ${320*e}px`,imageRendering:"pixelated",filter:t.prisme&&!t.sil?"hue-rotate(150deg) saturate(1.2)":""});if(t.anim!==!1&&!t.sil){let r=0,s=setInterval(()=>{if(!n.isConnected&&r>3){clearInterval(s);return}r++,n.style.backgroundPosition=`${-(r%6)*128*e}px 0`},150)}return n}function At(...i){Dt.querySelectorAll(".toast").forEach((t,n)=>t.style.top=26+(n+1)*28+"px");let e=y("div","toast pl",...i);Dt.append(e),setTimeout(()=>e.remove(),2600)}function kt(i,...e){i.replaceChildren(),Vh(i,...e)}var Dt,Kn,Ep,Tp,Q,wi,Cp,xa,Pp,Fc,xt,jn,Ao,Wi,Ap,qi,Gh,li,Nt,ci=bn(()=>{dp();_i();Rs();Br();vr();Mi();vr();Kn=1,Ep=640,Tp=360;Q=(i,e)=>(Object.assign(i.style,e),i);wi=[],Cp=()=>wi.some(i=>i.block),xa=()=>wi[wi.length-1];Pp=i=>[...i.el.querySelectorAll(".nav")].filter(e=>e.offsetParent!==null);Fc={a:"",t:0};xt=(i,e,t={})=>{let n=y("div","bt "+(t.cls??"")+(t.off?" off":""),i);return Vn(n,t.off?()=>{}:e,t.focus)},jn=i=>Q(y("span","ty",$t[i].nom),{background:$t[i].col}),Ao=i=>i?Q(y("span","stt",ur[i].ab),{background:ur[i].col}):null,Wi=(i,e=!1)=>{let t=Math.max(0,Math.min(1,i));return y("div","bar"+(e?" x":""),Q(y("i",e?"":t<.22?"b":t<.5?"g":""),{width:(t>0?Math.max(1.5,t*100):0)+"%"}))},Ap=new Map;qi=(i,e=.5,t={})=>Q(y("div","ic"+(t.sil?" sil":"")),Ke.creature[i]?{backgroundImage:`url(${Ro("creature",i)})`,width:64*e+"px",height:64*e+"px",backgroundSize:`${1152*e}px ${320*e}px`,backgroundPosition:`0 ${-256*e}px`,filter:t.prisme&&!t.sil?"hue-rotate(150deg) saturate(1.2)":""}:{});Gh=(i,e=1)=>Q(y("div","px"),{width:80*e+"px",height:80*e+"px",backgroundImage:`url(${Ro("human",i)})`,backgroundPosition:`0 ${-60*e}px`,backgroundSize:`${720*e}px ${140*e}px`}),li=(i,e=1)=>Q(y("div","it"),{backgroundPosition:`${-24*e*Ke.meta.icons.indexOf(i)}px 0`,width:24*e+"px",height:24*e+"px",backgroundSize:`auto ${24*e}px`}),Nt=i=>new Promise(e=>setTimeout(e,i))});var Dp={};du(Dp,{anim:()=>wt,app:()=>Ge,ease:()=>Xi,initApp:()=>Wh,out3:()=>qr,project:()=>Xr,resize:()=>Co,screenFlash:()=>Fn,setScene:()=>Wr,tick:()=>Lp,wipeIn:()=>Rn,wipeOut:()=>Gn});function Wh(){let i=Ge.r=new bc({antialias:!1,powerPreference:"high-performance"});i.domElement.className="jeu",document.body.prepend(i.domElement),i.shadowMap.enabled=!0,i.shadowMap.type=ao,i.outputColorSpace=tr,Ge.post=new _c(i),Co(),addEventListener("resize",Co);let e=performance.now(),t=n=>{requestAnimationFrame(t);let r=Math.min(.05,(n-e)/1e3);e=n;try{Lp(r)}catch(s){Ge.err++<5&&console.error(s)}};requestAnimationFrame(t)}function Co(){let i=innerWidth,e=innerHeight,t=Math.min(1,1920/i)*pe.resolution;Ge.r.setPixelRatio(1),Ge.r.setSize(Math.round(i*t),Math.round(e*t),!1),Ge.post.size(Math.round(i*t),Math.round(e*t)),Vt.uAspect.value=i/e,Ge.cur&&(Ge.cur.cam.aspect=i/e,Ge.cur.cam.updateProjectionMatrix()),kc()}function Lp(i){Mp(),i*=Ge.slow,Ge.t+=i,Vt.uTime.value=Ge.t%3600,Ip();let e=Ge.cur;if(!e)return;e.update(i);let t=Ge.post.final.uniforms;Ge.post.quality.bloom=pe.bloom,Ge.post.quality.dof=pe.flou&&e.dof!==0,Ge.post.tint.copy(e.env.tint),t.focus.value=e.focus,t.rng.value=e.range,t.heat.value=e.heat??0,Ge.post.render(e.scene,e.cam,e.env.sat)}function Wr(i){Ge.cur=i,i.cam.aspect=innerWidth/innerHeight,i.cam.updateProjectionMatrix()}function wt(i,e){return new Promise(t=>{let n=performance.now(),r=()=>{let s=Math.min(1,(performance.now()-n)/i);e(s),s<1?requestAnimationFrame(r):t()};r()})}async function Gn(i=0,e=450,t="#0d0a1c"){let n=Ge.post.final.uniforms;n.kind.value=i,n.wcol.value.set(t),await wt(e,r=>{n.wipe.value=i===0?qr(r):r}),n.wipe.value=1}async function Rn(i=0,e=450){let t=Ge.post.final.uniforms;t.kind.value=i,await wt(e,n=>{t.wipe.value=Math.max(1e-4,1-(i===0?Xi(n):n))}),t.wipe.value=0}function Xr(i,e){let t=i.clone().project(Ge.cur.cam);return{x:(t.x+1)/2*innerWidth/e,y:(1-t.y)/2*innerHeight/e,z:t.z}}var Ge,Xi,qr,Fn,xr=bn(()=>{Tn();tp();zi();Hn();ci();vr();Ge={r:null,post:null,cur:null,t:0,wipe:0,slow:1,err:0};Xi=i=>i*i*(3-2*i),qr=i=>1-(1-i)**3;Fn=(i,e=.8,t=300)=>{let n=Ge.post.final.uniforms.flash.value,r=new ye(i);return wt(t,s=>n.set(r.r,r.g,r.b,e*(1-s)))}});xr();vr();ci();Tn();xr();Hn();vr();Mi();function rn(i,e,t){let n=Math.max(0,Math.min(i.w-1,Math.floor(e))),r=Math.max(0,Math.min(i.h-1,Math.floor(t))),s=r*i.w+n,a=i.height[s],o=i.ramp[s],l=e-n,c=t-r;return o?(a+Math.max(0,Math.min(1,o===1?1-c:o===2?l:o===3?c:1-l)))*1:a*1-(i.water[s]?.28:0)}var Ls={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0]},Yi=(i,e)=>Math.abs(i)>Math.abs(e)*1.05?i>0?"e":"o":e>0?"s":"n",Oc={n:"s",s:"n",e:"o",o:"e"};Es();_i();var St=(i,e,t,n)=>(r,s)=>r>=i&&r<i+t&&s>=e&&s<e+n,Ae=(i,e,t,n,r=.25,s=0)=>(a,o)=>Math.hypot((a+.5-i)/t,(o+.5-e)/n)<1-r*.5+(la(a*.35,o*.35,s+i)-.5)*r*2,Gt=(...i)=>(e,t)=>i.some(n=>n(e,t)),Yr=i=>(e,t)=>!i(e,t),br=(...i)=>(e,t)=>i.every(n=>n(e,t)),Hb=()=>!0,Np={chene:.34,chene2:.34,automne:.34,bouleau:.26,cerisier:.34,pin:.3,pin_neige:.3,ancien:.95,saule:.4,mort:.28,charbon:.3,palmier:.28,cactus:.4,cactus2:.32,champignon:.36,champi_bleu:.36,onirique:.34,buisson:.36,buisson_baies:.36,buisson_sec:.25,rocher:.62,rocher2:.38,rocher_gres:.62,rocher_neige:.62,rocher_lave:.62,stalagmite:.4,cristaux:.42,cristaux_r:.42,corail:.4,ossements:.6,souche:.36,tonneau:.34,caisse:.42,jarre:.26,panneau:.3,lanterne:.16,veilleuse:.75,puits:.8,banc:.45,etal:1.1,colonne:.4,colonne_brisee:.6,engrenage:.7,statue:.55,barque:.95,cloture:.5,brasero:.3,meule:.65,sac:.28,tente:1.15,obelisque:.55,lit:.62,table:.72,chaise:.2,etagere:.7,armoire:.6,cheminee:.85,plante:.26,comptoir:1.1,rayon:.75,horloge:.32,telescope:.5,globe:.4,marmite:.36,ruche:.42,menhir:.5,lampe:.2},Vb={lanterne:[16761968,9,6.5,1.5],veilleuse:[10481919,11,8,1.8],brasero:[16751178,12,7,1.1],cristaux:[8052991,5,5,.7],cristaux_r:[14715647,5,5,.7],statue:[16769674,5,5,2.2],obelisque:[9105663,6,6,1.8],rocher_lave:[16742954,4,4,.5],charbon:[16742954,3,3.5,1],onirique:[16773280,4,5,1.6],ancien:[16769674,8,7,1.4],champi_bleu:[8046847,3,4,1.4],cheminee:[16751178,14,8,.8],lampe:[16769184,9,7,1.3],table:[16765066,4,5,1.4],fenetre:[12577023,5,5,1],menhir:[9105663,3,4,1.2],marmite:[12120186,3,4,1]},Si=class{constructor(e,t,n,r,s,a){let o=r*s,l=(c=0)=>new Uint8Array(o).fill(c);this.W=r,this.H=s,this.r=new Hi(a.seed??7+e.length*131+e.charCodeAt(0)*17),this.m={id:e,name:t,sub:a.sub,biome:n,w:r,h:s,indoor:a.indoor,dark:a.dark,music:a.music,amb:a.amb,height:l(a.base??1),ground:l(Nn(a.ground)),side:l(Nn(a.side)),water:l(),ramp:l(),solid:l(),zone:l(),path:l(),props:[],buildings:[],warps:[],npcs:[],chests:[],obstacles:[],signs:[],lights:[],beacons:[],spawn:{x:r/2,z:s/2},zones:{},triggers:[]}}i(e,t){return t*this.W+e}in(e,t){return e>=0&&t>=0&&e<this.W&&t<this.H}each(e,t){for(let n=0;n<this.H;n++)for(let r=0;r<this.W;r++)e(r,n)&&t(this.i(r,n),r,n);return this}level(e,t){return this.each(e,n=>{this.m.height[n]=t})}paint(e,t){let n=Nn(t);return this.each(e,r=>{this.m.ground[r]=n})}side(e,t){let n=Nn(t);return this.each(e,r=>{this.m.side[r]=n})}lake(e,t="galets",n){if(n){let r=(s,a)=>{for(let o=-1;o<2;o++)for(let l=-1;l<2;l++)if(e(s+l,a+o))return!0;return!1};this.paint(r,n)}return this.each(e,r=>{this.m.water[r]=1,this.m.ground[r]=Nn(t),this.m.path[r]=0})}path(e,t=2,n="terre"){let r=Nn(n);for(let s=0;s<e.length-1;s++){let[a,o]=e[s],[l,c]=e[s+1],u=Math.ceil(Math.hypot(l-a,c-o)*2);for(let h=0;h<=u;h++){let d=a+(l-a)*h/u,f=o+(c-o)*h/u;for(let m=0;m<t;m++)for(let v=0;v<t;v++){let g=Math.round(d-t/2+v+.01),p=Math.round(f-t/2+m+.01);if(this.in(g,p)){let S=this.i(g,p);this.m.path[S]=1,this.m.water[S]||(this.m.ground[S]=r)}}}}return this}bridge(e,t,n,r){return this.each(St(e,t,n,r),s=>{this.m.water[s]=0,this.m.ground[s]=Nn("plancher"),this.m.side[s]=Nn("plancher"),this.m.path[s]=1})}stairs(e,t,n,r=2){let s=this.m,a={n:1,e:2,s:3,o:4}[n],[o,l]={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0]}[n],c=Math.floor((r-1)/2),u=e+(o?0:c),h=t+(l?0:c),d=p=>s.height[this.i(u+o*p,h+l*p)],f=99;for(let p of[0,1,-1,2,-2,3,-3,4,-4,5,-5])if(this.in(u+o*(p+1),h+l*(p+1))&&this.in(u+o*p,h+l*p)&&d(p+1)>d(p)){f=p;break}if(f===99)throw new Error(`${s.id}: escalier sans d\xE9nivel\xE9 en ${e},${t}`);let m=d(f),v=d(f+1),g=v-m;for(let p=0;p<r;p++)for(let S=-g-1;S<=2;S++){let b=e+(o?0:p)+o*(f+S),M=t+(l?0:p)+l*(f+S);if(!this.in(b,M))continue;let R=this.i(b,M);s.path[R]=1,s.water[R]=0,s.solid[R]=0,S>0?s.height[R]=Math.max(v,S>1?s.height[R]:v):S>-g?(s.height[R]=v-1+S,s.ramp[R]=a):s.height[R]=m}return this}prop(e,t,n,r={}){let s={id:e,x:t,z:n,r:Np[e]??0,...r};r.s&&r.r===void 0&&(s.r*=r.s),this.m.props.push(s);let a=Vb[e];return a&&this.m.lights.push({x:t,z:n+.35,y:a[3],c:a[0],i:a[1],r:a[2],night:e==="lanterne"}),this}props(e,t,n={}){return t.forEach(([r,s])=>this.prop(e,r+.5,s+.5,n)),this}fence(e,t,n,r,s="cloture"){let a=Math.max(Math.abs(n-e),Math.abs(r-t));for(let o=0;o<=a;o++){let l=e+Math.sign(n-e)*o,c=t+Math.sign(r-t)*o;this.m.path[this.i(l,c)]||this.prop(s,l+.5,c+.5)}return this}free(e,t,n=0){let r=this.m;for(let s=-n;s<=n;s++)for(let a=-n;a<=n;a++){if(!this.in(e+a,t+s))continue;let o=this.i(e+a,t+s);if(r.path[o]||r.ramp[o]||r.solid[o]&&!a&&!s)return!1}return!0}scatter(e,t,n=Hb,r={}){let s=r.on?.map(Nn),a=e.map(([l,c])=>({id:l,w:c})),o=new Set(this.m.props.filter(l=>(l.r??0)>.2).map(l=>Math.floor(l.x)+","+Math.floor(l.z)));return this.each(n,(l,c,u)=>{if(!this.r.chance(t))return;let h=this.m;if(!!h.water[l]!=!!r.water||s&&!s.includes(h.ground[l])||!this.free(c,u,r.gap??0)||o.has(c+","+u))return;let{id:d}=this.r.weighted(a);if((Np[d]??0)>.2){let g=r.sep??1;for(let p=-g;p<=g;p++)for(let S=-g;S<=g;S++)if(o.has(c+S+","+(u+p))&&Math.hypot(S,p)<=g)return;for(let[p,S]of[[0,1],[1,0],[-1,0],[0,-1]])if(!r.edge&&this.in(c+p,u+S)&&h.height[this.i(c+p,u+S)]!==h.height[l])return;o.add(c+","+u)}let[m,v]=r.sc??[.9,1.12];this.prop(d,c+.5+(this.r.next()-.5)*.5,u+.5+(this.r.next()-.5)*.5,{s:m+this.r.next()*(v-m)})})}border(e,t=3,n={}){let r=this.m,s=(o,l)=>Math.min(o,l,this.W-1-o,this.H-1-l)<t+(la(o*.3,l*.3,5)-.4)*3;this.each(s,(o,l,c)=>{!r.path[o]&&!r.ramp[o]&&(r.solid[o]=1)});let a=e.map(([o,l])=>({id:o,w:l}));return this.each(s,(o,l,c)=>{if(!(r.path[o]||r.ramp[o]||r.water[o]||!((l+c*2)%2===0||this.r.chance(n.dens??.25)))){for(let[u,h]of[[0,1],[1,0],[-1,0],[0,-1]])if(this.in(l+u,c+h)&&r.path[this.i(l+u,c+h)]&&this.r.chance(.6))return;this.prop(this.r.weighted(a).id,l+.5+(this.r.next()-.5)*.6,c+.5+(this.r.next()-.5)*.6,{s:.92+this.r.next()*.25})}})}house(e,t,n=0,r=0){this.m.buildings.push({round:!0,...e}),this.each(St(e.x,e.z,e.w,e.d),a=>{this.m.solid[a]=1,this.m.path[a]=0});let s=e.door??Math.floor(e.w/2);if(s>=0){let a=this.i(e.x+s,e.z+e.d);this.m.path[a]=1,t&&this.warp(e.x+s+.1,e.z+e.d-.05,.8,.42,t,n,r,"n",{sound:"porte"})}return this}warp(e,t,n,r,s,a,o,l,c={}){return this.m.warps.push({x:e,z:t,w:n,d:r,to:s,tx:a,tz:o,dir:l,...c}),this}npc(e){return this.m.npcs.push({dir:"s",move:"fixe",...e,x:e.x+.5,z:e.z+.5}),this.m.path[this.i(Math.floor(e.x),Math.floor(e.z))]||=2,this}chest(e,t,n,r,s=1,a=!1){return this.m.chests.push({id:e,x:t+.5,z:n+.5,item:r,n:s,hidden:a}),this.m.path[this.i(t,n)]||=2,this}sign(e,t,n){return this.prop("panneau",e+.5,t+.5),this.m.signs.push({x:e+.5,z:t+.5,text:n}),this.m.path[this.i(e,t)]||=2,this}beacon(e,t,n){return this.prop("veilleuse",t+.5,n+.5),this.m.beacons.push({id:e,x:t+.5,z:n+.5}),this}block(e,t,n){return n.forEach(([r,s],a)=>{this.m.obstacles.push({id:e+(a?"_"+a:""),kind:t,x:r+.5,z:s+.5}),this.m.path[this.i(r,s)]=1}),this}zone(e,t,n,r,s=.85){this.m.zones[e]=t;let a=r?Array.isArray(r)?r:[r]:[];return this.each(n,(o,l,c)=>{let u=this.m;if(!(u.path[o]===1||u.solid[o]||u.ramp[o])&&(u.zone[o]=e,a.length&&!u.water[o]&&this.r.chance(s)))for(let h=0;h<2;h++)this.prop(a[(l*3+c*5+h)%a.length],l+.25+h*.5+(this.r.next()-.5)*.2,c+.3+h*.45,{s:.9+this.r.next()*.3})})}trigger(e,t,n,r,s,a={}){return this.m.triggers.push({x:e,z:t,w:n,d:r,run:s,...a}),this}light(e,t,n,r,s,a){return this.m.lights.push({x:e,z:t,y:n,c:r,i:s,r:a}),this}spawn(e,t){return this.m.spawn={x:e+.5,z:t+.5},this}done(){let e=this.m,t=new Set;return e.npcs.forEach(n=>t.add(Math.floor(n.x)+","+Math.floor(n.z))),e.chests.forEach(n=>t.add(Math.floor(n.x)+","+Math.floor(n.z))),e.props=e.props.filter(n=>!((n.r??0)>0&&n.id!=="panneau"&&t.has(Math.floor(n.x)+","+Math.floor(n.z)))),e}};function Ds(i,e,t,n,r){let s=new Si(i,e,r.biome??"interieur",t+2,n+5,{ground:r.floor??"plancher",side:r.wall??"f_mur",music:r.music??"village",sub:r.sub,indoor:!0,dark:r.dark,amb:r.amb??""}),a=Nn("f_basalte"),o=r.ex??Math.floor(t/2)+1;return s.m.void=a,s.each((l,c)=>l<1||l>t||c<3||c>=n+3,(l,c,u)=>{s.m.solid[l]=1,s.m.ground[l]=a,s.m.height[l]=u>=n+3?0:4}),s.each(St(o,n+3,1,1),l=>{s.m.solid[l]=0,s.m.height[l]=1,s.m.ground[l]=Nn("tapis")}),s.warp(o+.05,n+3.45,.9,.6,r.exit[0],r.exit[1],r.exit[2],"s",{sound:"porte"}),s.spawn(o,n+2)}function Up(i,e,t,n={}){let r=i.w,s=i.h,a=new Uint8Array(i.solid);i.props.forEach(c=>{if((c.r??0)>.22){let u=c.r+.1;for(let h=Math.floor(c.z-u);h<=c.z+u;h++)for(let d=Math.floor(c.x-u);d<=c.x+u;d++)d>=0&&h>=0&&d<r&&h<s&&Math.hypot(d+.5-c.x,h+.5-c.z)<u+.12&&(a[h*r+d]=1)}}),i.chests.forEach(c=>{c.hidden||(a[Math.floor(c.z)*r+Math.floor(c.x)]=1)}),n.open||i.obstacles.forEach(c=>a[Math.floor(c.z)*r+Math.floor(c.x)]=1);let o=new Uint8Array(r*s),l=[Math.floor(t)*r+Math.floor(e)];for(o[l[0]]=1;l.length;){let c=l.pop(),u=c%r,h=c/r|0;for(let[d,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=u+d,v=h+f,g=v*r+m;if(m<0||v<0||m>=r||v>=s||o[g]||a[g]||i.water[g]&&!n.water)continue;let p=rn(i,u+.5+d*.49,h+.5+f*.49),S=rn(i,m+.5-d*.49,v+.5-f*.49);Math.abs(p-S)>.4||(o[g]=1,l.push(g))}}return o}var Gb=[["chene",4],["chene2",3],["bouleau",2],["buisson",1]],Fp=()=>{let i=new Si("clairval","Clairval","plaine",58,50,{ground:"herbe",side:"f_terre",music:"village",sub:"Le village des Veilleurs",seed:21,amb:"oiseaux"});i.level(Ae(29,10,19,9,.22),2).level(Ae(31,7,10,5.6,.15),3),i.lake(Ae(13,33,6.5,4.6,.3),"galets","sable").lake(St(0,31,9,3)),i.path([[29,49],[29,30],[29,22]],3).path([[29,25],[43,25],[57,25]],3).path([[29,24],[18,24],[14,21]],2).path([[29,31],[40,34],[45,34]],2).path([[29,22],[29,14],[31,10]],2).path([[22,24],[22,29],[18,31]],2),i.paint(Ae(29,26,6.4,5,.12),"paves").each(Ae(29,26,6.4,5,.12),e=>{i.m.path[e]=1}),i.stairs(28,19,"n",3).stairs(30,13,"n",2),i.house({x:27,z:5,w:8,d:4,h:3.6,wall:"pierre",roof:"t_violet",door:4,doorK:1},"observatoire",7.5,9.6),i.house({x:17,z:18,w:5,d:4,h:2.3,wall:"colombage",roof:"t_rouge",door:2,chimney:!0},"maison",6.5,8.6),i.house({x:35,z:17,w:6,d:4,h:2.4,wall:"colombage",roof:"t_bleu",door:2},"echoppe",5.5,7.6),i.house({x:42,z:28,w:5,d:5,h:2.4,wall:"chaux",roof:"t_chaume",style:"pignon",door:2},"chaumiere",4.5,7.6),i.house({x:10,z:24,w:4,d:4,h:2.2,wall:"planches",roof:"t_vert",style:"pignon",door:1,doorK:1},"moulin",4.5,7.6),i.paint(St(41,37,9,6),"labour");for(let e=37;e<43;e++)for(let t=41;t<50;t++)(e-37)%3!==2&&i.prop("ble",t+.5,e+.5,{s:1.05});return i.fence(40,36,50,36).fence(40,43,50,43).fence(50,37,50,42),i.prop("puits",29.5,26.2).prop("etal",34.6,23.2).prop("banc",25,23.4).prop("banc",33.3,28.6).prop("meule",39,38.5).prop("meule",38.2,41),i.props("lanterne",[[26,21],[32,21],[24,28],[34,27],[27,33],[31,38],[42,23],[50,23],[21,22]]),i.props("tonneau",[[41,20],[41,21],[15,27]]).props("caisse",[[36,22],[47,31]]).props("sac",[[33,21],[40,39]]).props("jarre",[[23,19],[22,20]]).prop("barque",16.6,36.4).prop("statue",24.6,13.5),i.props("cerisier",[[24,30],[35,31],[20,14],[38,12],[47,26]]).prop("fleurs_r",17.5,22.5).prop("fleurs",21.4,22.6).prop("fleurs_b",36.5,21.6).prop("fleurs_r",39.6,21.6),i.beacon("clairval",24,25),i.border(Gb,3).scatter([["chene",3],["bouleau",2],["chene2",2]],.05,Gt(St(0,34,58,16),St(0,0,18,24),St(42,0,16,22)),{gap:1,sep:2}),i.scatter([["fleurs",4],["fleurs_b",2],["fleurs_r",1],["herbe2",5]],.13,void 0,{on:["herbe"]}).scatter([["buisson",3],["buisson_baies",1],["rocher2",1]],.018,void 0,{on:["herbe"],gap:1}).scatter([["roseaux",3]],.3,br(Ae(13,33,8.5,6.4),Yr(Ae(13,33,5,3))),{water:!1}).scatter([["nenuphar",1]],.14,Ae(13,33,5,3.4),{water:!0}),i.sign(32,34,`CLAIRVAL \u2014 \xAB Ici, l\u2019heure est toujours belle. \xBB
Sud : Plaine des Ros\xE9es.`).sign(47,23,"Est : Vergers de Ros\xE9pine. Prenez un Nimbe avec vous !"),i.warp(27,49,5,1,"plaine",40,2.2,"s").warp(57,23,1,4,"verger",2.2,30.5,"e"),i.npc({id:"ancien",look:"ancien",x:27,z:22,talk:"ancien"}).npc({id:"gamin",look:"enfant_a",x:32,z:30,move:"flane",talk:"gamin"}).npc({id:"fermier",look:"fermier",x:39,z:36,dir:"e",talk:"fermier"}).npc({id:"pecheur",look:"pecheur",x:19,z:32,dir:"o",talk:"pecheur"}).npc({id:"fillette",look:"enfant_b",x:44,z:34,talk:"fillette"}).npc({id:"cherche",look:"mere",x:20,z:27,talk:"cherche",move:"flane"}),i.chest("clv1",38,6,"argent",2).chest("clv2",9,41,"nectar",1,!1).chest("clvh",47,40,"poussiere",1,!0),i.trigger(26,44,7,1,"sortie_sans_nimbe",{cond:"!starter"}).trigger(52,22,1,6,"sortie_sans_nimbe",{cond:"!starter"}),i.spawn(19,23).done()};var kp=()=>{let i=new Si("plaine","Plaine des Ros\xE9es","plaine",84,66,{ground:"herbe",side:"f_terre",music:"plaine",sub:"O\xF9 l\u2019herbe garde l\u2019aube",seed:77,amb:"oiseaux"});i.level(Gt(Ae(17,12,15,10,.3),Ae(66,14,16,11,.3)),2).level(Gt(Ae(14,9,9,6,.25),Ae(70,10,9,6,.25)),3).level(Ae(62,46,9,7,.3),2);let e=Gt(Ae(20,41,9,5.5,.35),Ae(27,45,5,3.6,.35)),t=Ae(70,33,5,3.4,.35);return i.lake(e,"galets","sable").lake(t,"galets","sable"),i.lake(Gt(br(St(26,24,39,6),Ae(48,27,17,3,.3)),St(29,26,14,3),Ae(30,28,5,3,.3)),"galets","sable"),i.path([[40,0],[40,12],[37,22],[41,34],[41,48],[40,65]],3).path([[40,14],[28,17],[22,21]],2).path([[41,34],[30,35],[14,32],[0,32]],3).path([[41,36],[54,38],[62,37],[66,28],[64,24]],2).path([[41,50],[52,54],[60,55]],2).path([[30,35],[31,50],[22,53],[12,50]],2),i.bridge(37,25,4,5),i.stairs(21,20,"n",2).stairs(63,24,"n",2).stairs(60,53,"n",2).stairs(15,14,"n",2).stairs(69,15,"n",2),i.border([["chene",4],["chene2",3],["bouleau",2]],3),i.zone(1,"plaine",br(Gt(Ae(30,9,7,6,.4),Ae(52,16,7,7,.4),Ae(52,44,7,5,.4),Ae(48,60,6,3.6,.3),Ae(12,23,7,4,.4),Ae(17,58,10,4.5,.4),Ae(74,48,6,9,.4),Ae(32,41,4,4,.4),Ae(20,9,7,5,.3),Ae(66,11,8,5,.4)),Yr(Gt(e,t))),["herbe","herbe2"]),i.zone(2,"mare",Gt(e,t)),i.prop("menhir",8.5,40.6,{s:1.15}).prop("menhir",10.6,39.6,{s:1.3}).prop("menhir",12.4,41,{s:1.05}).prop("ancien",70,8.2).prop("tente",27,31.6).prop("brasero",29.6,32.6).prop("barque",24.4,49.6).prop("ossements",77,58),i.props("lanterne",[[37,6],[43,14],[43,31],[38,40],[44,52],[27,33],[10,30]]).props("cerisier",[[44,9],[34,15],[47,34],[36,47],[58,35]]).props("meule",[[47,7],[49,8]]).props("souche",[[25,13],[57,41]]),i.scatter([["chene",3],["bouleau",3],["chene2",2]],.035,void 0,{gap:1,sep:2}).scatter([["fleurs",5],["fleurs_b",3],["fleurs_r",2],["herbe2",5]],.12,void 0,{on:["herbe"]}).scatter([["buisson",4],["buisson_baies",2],["rocher2",2],["rocher",1]],.02,void 0,{gap:1,on:["herbe"]}).scatter([["roseaux",1]],.35,br(Gt(Ae(20,41,11,7.4),Ae(27,45,7,5.4),Ae(70,33,7,5)),Yr(Gt(e,t)))).scatter([["nenuphar",1]],.13,Gt(e,t),{water:!0}),i.beacon("plaine",45,36).sign(43,4,"Nord : Clairval. Sud : C\xF4te de Nacre. Ouest : D\xE9sert d\u2019Ambrelune.").sign(36,33,`Ouest : route du d\xE9sert, coup\xE9e par un \xE9boulement.
Est : \xE9tang des Lotus.`).sign(38,58,"Sud : C\xF4te de Nacre. Route coup\xE9e par un \xE9boulement."),i.block("pl_o","rocher_fele",[[4,31],[4,32],[4,33],[4,30]]).block("pl_s","rocher_fele",[[39,61],[40,61],[41,61],[38,61]]),i.warp(38,0,5,.8,"clairval",29.5,47.6,"n"),i.npc({id:"pl1",look:"enfant_a",x:38,z:17,dir:"e",trainer:"pl1",sight:4}).npc({id:"pl2",look:"enfant_b",x:23,z:33,dir:"s",trainer:"pl2",sight:4}).npc({id:"pl3",look:"fermier",x:55,z:36,dir:"s",trainer:"pl3",sight:4}).npc({id:"campeur",look:"nomade",x:28,z:33,talk:"campeur"}).npc({id:"panier_pt",look:"enfant_a",x:10,z:43,talk:"panier",show:"jamais"}),i.chest("pla1",14,7,"argent",2).chest("pla2",71,12,"nectar",2).chest("pla3",63,45,"miel").chest("pla4",9,50,"verre",5).chest("plah1",77,56,"perle",1,!0).chest("plah2",48,9,"poussiere",1,!0).chest("plah3",11,38,"eclat_sagesse",1,!0),i.trigger(8.4,41.6,4,3,"panier",{cond:"q:panier==1"}),i.spawn(40,3).done()};var Op=()=>{let i=new Si("verger","Vergers de Ros\xE9pine","plaine",78,58,{ground:"herbe",side:"f_terre",music:"plaine",sub:"P\xE9tales, miel et bourdons",seed:131,amb:"oiseaux"});i.level(Ae(40,9,26,9,.3),2).level(Ae(47,6,12,5,.25),3).level(Ae(62,46,11,8,.3),2);let e=Ae(18,45,7,4.4,.35);i.lake(e,"galets","sable"),i.path([[0,31],[14,31],[27,27],[42,30],[58,29],[77,29]],3).path([[27,27],[27,20]],2).path([[42,30],[42,20],[41,13]],2).path([[42,31],[46,43],[56,48]],2).path([[14,32],[22,38],[30,43],[46,43]],2),i.stairs(41,18,"n",2).stairs(53,47,"e",2).stairs(46,11,"n",2),i.house({x:24,z:14,w:6,d:5,h:2.4,wall:"colombage",roof:"t_chaume",style:"pignon",door:2,chimney:!0},"ferme_ruchelle",5.5,7.6),i.border([["chene",3],["chene2",3],["cerisier",2]],3);for(let t=35;t<41;t+=3)for(let n=31;n<42;n+=3)i.free(n,t,0)&&i.prop("cerisier",n+.5,t+.5);for(let t=20;t<27;t+=3)for(let n=48;n<66;n+=3)i.free(n,t,0)&&i.prop("cerisier",n+.5,t+.5,{s:1+n%2*.08});for(let t=18;t<27;t+=3)for(let n=7;n<20;n+=3)i.free(n,t,0)&&i.prop("cerisier",n+.5,t+.5);return i.zone(1,"verger",br(Gt(Ae(13,22,8,5,.3),Ae(57,23,11,5,.3),Ae(35,38,7,4,.3),Ae(64,37,8,4,.4),Ae(28,50,9,4,.4),Ae(63,46,8,5,.3),Ae(28,9,8,5,.4),Ae(56,9,7,5,.4)),Yr(e)),["herbe","herbe2"]).zone(2,"mare",e),i.props("ruche",[[37,7],[39,6],[44,9],[36,10],[32,17],[33,19],[31,20]]).prop("ruche",47,6.6,{s:1.7,r:.8}).prop("barque",25,46.4).prop("puits",21,28.2-2).prop("etal",33.5,24.4),i.props("lanterne",[[9,29],[24,24],[36,27],[45,33],[57,27],[69,27]]).props("caisse",[[36,24],[30,22]]).props("tonneau",[[31,14],[37,25]]),i.scatter([["fleurs_r",5],["fleurs",3],["fleurs_b",1],["herbe2",4]],.2,void 0,{on:["herbe"]}).scatter([["chene",2],["bouleau",2],["cerisier",3]],.03,void 0,{gap:1,sep:2}).scatter([["buisson",3],["buisson_baies",3],["souche",1]],.02,void 0,{gap:1,on:["herbe"]}).scatter([["roseaux",1]],.35,br(Ae(18,45,9,6.2),Yr(e))).scatter([["nenuphar",1]],.15,e,{water:!0}),i.beacon("verger",38,32).sign(10,33,`Ouest : Clairval. Est : Sylvombre.
Miel de Ruchelle \xE0 la ferme !`).sign(70,32,"Sylvombre. Ne quittez pas le sentier."),i.warp(0,29,.8,5,"clairval",55.6,24.5,"o"),i.npc({id:"ruchelle",look:"mere",x:30,z:24,talk:"apicultrice"}).npc({id:"ve1",look:"enfant_b",x:20,z:31,dir:"n",trainer:"ve1",sight:4}).npc({id:"ve2",look:"fermier",x:51,z:31,dir:"n",trainer:"ve2",sight:4}).npc({id:"et1",look:"eteigneur",x:40,z:9,dir:"s",trainer:"et1",sight:3,show:"!t_et1 & q:ruches>=1"}).npc({id:"et2",look:"eteigneur",x:46,z:8,dir:"s",trainer:"et2",sight:3,show:"!t_et2 & q:ruches>=1"}).npc({id:"garde",look:"montagnard",x:72,z:27,dir:"s",talk:"garde_foret"}),i.chest("ver1",56,5,"miel",2).chest("ver2",65,45,"heures",2).chest("ver3",24,52,"infusion",2).chest("verh1",48,5,"plume_or",1,!0).chest("verh2",8,47,"baie",5,!0),i.trigger(73,27,1,5,"barrage_foret",{cond:"q:cadran<4"}),i.spawn(3,30).done()};var qh={};du(qh,{chaumiere:()=>Yb,echoppe:()=>Xb,ferme_ruchelle:()=>Zb,maison:()=>Wb,moulin:()=>$b,observatoire:()=>qb});var $r=(i,e,t,n=1.5)=>i.prop(e,t,3.04,{y:1+n,r:0}),Wb=()=>{let i=Ds("maison","Ta maison",11,6,{exit:["clairval",19.5,23.2],ex:6,wall:"f_mur"});return i.paint(Ae(6.5,6.6,2.7,1.8,0),"tapis"),i.prop("lit",2,4.4).prop("armoire",3.9,3.5).prop("cheminee",6.5,3.5).prop("etagere",9,3.45).prop("table",9.6,6.4).prop("chaise",8.4,6.6).prop("chaise",10.8,6.8,{flip:!0}).prop("plante",1.5,8.2).prop("lampe",11.4,3.7).prop("tonneau",11.4,8.3),$r(i,"fenetre",2.2),$r(i,"tableau",5,1.7),i.npc({id:"mere",look:"mere",x:8,z:4,talk:"mere"}).done()},qb=()=>{let i=Ds("observatoire","L\u2019Observatoire",14,7,{exit:["clairval",31.5,9.9],ex:7,wall:"f_brique",floor:"ruine",music:"ruines",sub:"L\xE0 o\xF9 l\u2019on \xE9coute le temps"});return i.paint(Ae(8,6.6,3.4,2.3,0),"laiton").paint(St(7,8,1,3),"tapis"),i.prop("telescope",11.6,5.2,{s:1.25}).prop("etagere",2,3.45).prop("etagere",3.8,3.45).prop("etagere",13.8,3.45).prop("horloge",5.4,3.4).prop("globe",2,6.2).prop("table",3,8.4).prop("lanterne",10,3.6).prop("engrenage",13.8,8.6).prop("plante",1.6,9.6).prop("cristaux",14,6.2,{s:.8}),$r(i,"fenetre",7.6),$r(i,"tableau",11.8,1.8),i.npc({id:"archiviste",look:"archiviste",x:7,z:5,talk:"archiviste"}).done()},Xb=()=>{let i=Ds("echoppe","L\u2019\xC9choppe de Margaux",10,5,{exit:["clairval",37.5,22.2],ex:5});return i.paint(St(4,6,3,2),"tapis"),i.prop("comptoir",5.5,5.3).prop("rayon",2,3.5).prop("rayon",4.1,3.5).prop("rayon",9,3.5).prop("caisse",1.6,7.2).prop("sac",2.6,7.4).prop("plante",10.4,7.4).prop("tonneau",10.3,5.2).prop("lampe",10.4,3.7),$r(i,"fenetre",6.6),i.npc({id:"marchande",look:"marchand",x:5,z:4,talk:"marchande"}),i.done()},Yb=()=>{let i=Ds("chaumiere","La chaumi\xE8re",8,5,{exit:["clairval",44.5,34.2],ex:4,wall:"f_mur"});return i.paint(Ae(5,6.4,2.2,1.4,0),"tapis"),i.prop("cheminee",5,3.5).prop("marmite",6.7,4).prop("lit",1.9,4.4).prop("table",7,6.7).prop("chaise",5.7,6.5).prop("etagere",7.9,3.45).prop("plante",1.5,7.4),$r(i,"fenetre",3.3),i.npc({id:"jeanne",look:"ancien",x:4,z:5,talk:"chaumiere"}).chest("chm",8,5,"miel").done()},$b=()=>{let i=Ds("moulin","Le moulin",8,5,{exit:["clairval",11.5,29.2],ex:4,wall:"f_brique"});return i.prop("engrenage",5,4.1,{s:1.25}).prop("engrenage",7,3.9).prop("sac",1.7,4).prop("sac",2.3,4.2).prop("sac",1.6,5).prop("caisse",8.2,6.8).prop("tonneau",8.3,5.6).prop("lampe",1.6,7.3).prop("meule",2.2,6.4,{s:.7}),$r(i,"fenetre",3.2),i.npc({id:"meunier",look:"fermier",x:5,z:5,talk:"meunier"}).done()},Zb=()=>{let i=Ds("ferme_ruchelle","La ferme Ruchelle",9,5,{exit:["verger",26.5,19.9],ex:5});return i.paint(Ae(5.4,6.4,2.4,1.4,0),"tapis"),i.prop("ruche",1.8,4).prop("ruche",3,3.9).prop("rayon",5,3.5).prop("cheminee",7.6,3.5).prop("table",7.6,6.7).prop("chaise",6.3,6.6).prop("lit",9.2,5).prop("plante",1.6,7.4),$r(i,"fenetre",3),i.npc({id:"marchand_miel",look:"mere",x:3,z:5,talk:"vend_miel"}).done()};var Ns=[{id:"clairval",nom:"Clairval",x:142,y:78,r:17,c:"#8fc46a",niv:"",liens:["plaine","verger","ruines"]},{id:"plaine",nom:"Plaine des Ros\xE9es",x:134,y:114,r:22,c:"#a8d070",niv:"3-6",liens:["lagune","desert"]},{id:"verger",nom:"Vergers de Ros\xE9pine",x:182,y:88,r:18,c:"#c4d870",niv:"6-9",liens:["foret"]},{id:"foret",nom:"Sylvombre",x:224,y:100,r:23,c:"#4f8f5a",niv:"8-16",liens:["grotte","marais"]},{id:"grotte",nom:"Grotte des \xC9chos",x:232,y:66,r:11,c:"#8a80a8",niv:"12-17",liens:["cretes"]},{id:"cretes",nom:"Cr\xEAtes d\u2019Ardoise",x:212,y:38,r:21,c:"#a49a98",niv:"15-22",liens:["neige"]},{id:"desert",nom:"D\xE9sert d\u2019Ambrelune",x:72,y:104,r:27,c:"#ecc880",niv:"20-29",liens:[]},{id:"lagune",nom:"C\xF4te de Nacre",x:128,y:158,r:24,c:"#8ad8d8",niv:"19-30",liens:[]},{id:"marais",nom:"Marais de Fangeline",x:212,y:142,r:21,c:"#8a9a5a",niv:"25-31",liens:["volcan"]},{id:"volcan",nom:"Mont Fournaise",x:266,y:138,r:22,c:"#b05a4a",niv:"32-38",liens:[]},{id:"neige",nom:"N\xE9v\xE9 d\u2019Aubegivre",x:268,y:32,r:22,c:"#dcecfa",niv:"36-42",liens:[]},{id:"ruines",nom:"Le Grand Cadran",x:136,y:36,r:18,c:"#b09ad0",niv:"42-48",liens:[]}],yr={};var zc={clairval:Fp,plaine:kp,verger:Op,...qh};Object.assign(yr,{maison:"clairval",observatoire:"clairval",echoppe:"clairval",chaumiere:"clairval",moulin:"clairval",ferme_ruchelle:"verger"});var zp=new Map;function ba(i){let e=zp.get(i);if(!e){let t=zc[i];if(!t)throw new Error("Carte inconnue : "+i);e=t(),zp.set(i,e)}return e}Tn();_i();zi();var Jb,Kb={galets:0,lave:0,terre:1,boue:2,paves:3,sable:2,pierre:3,grotte:2,cendre:4,glace:1,labour:1,ruine:3,plancher:1,tapis:2,laiton:2,neige:6,herbe:5,foret:6,savane:4,reve:5};async function Bc(i){let e=Ke.meta.ground,t=e.length,n=await(Jb??=Sc(Ke.ground,t)),r=i.w,s=i.h,a=(v,g,p,S=0)=>g<0||p<0||g>=r||p>=s?S:v[p*r+g],o=(v,g)=>a(i.height,Math.max(0,Math.min(r-1,v)),Math.max(0,Math.min(s-1,g))),l=new js(new Uint8Array(i.ground),r,s,ia);l.needsUpdate=!0;let c=new Float32Array(40);e.forEach((v,g)=>c[g]=Kb[v]??0);let u=new Zn({side:gi});u.defines={NIM:1},u.onBeforeCompile=v=>{Oi(v),v.uniforms.uG={value:n},v.uniforms.uId={value:l},v.uniforms.uSz={value:new Je(r,s)},v.uniforms.uPr={value:c},v.uniforms.uIn={value:i.indoor?1:0},v.uniforms.uPl={value:f},v.uniforms.uLava={value:e.indexOf("lave")},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT; varying vec4 vT; varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT; vW=position; vN2=normal;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; varying vec4 vT; varying vec3 vW; varying vec3 vN2; uniform sampler2DArray uG; uniform sampler2D uId; uniform vec2 uSz; uniform float uPr[40]; uniform float uIn,uLava,uPl;
`+ki+`
float tid(vec2 q){ return floor(texelFetch(uId,ivec2(clamp(floor(q),vec2(0),uSz-1.)),0).r*255.+.5); }
vec2 wob(vec2 p){ return uIn>.5?vec2(0):(vec2(vno(p*1.7),vno(p*1.7+31.))-.5)*.75+(vec2(vno(p*6.),vno(p*6.+13.))-.5)*.32; }`).replace("#include <map_fragment>",`
  seeThrough(vec3(vW.x,vW.y,vT.x>.5?vW.z:-99.),gl_FragCoord.xy/vec2(textureSize(uId,0))*0.+vT.zz*0.+uPScr.xy*0.+9.);
  vec4 tc; float lit=0.;
  if(vT.x<.5){ vec2 p=(floor(vW.xz*32.)+.5)/32.; vec2 q=p+wob(p); float i0=tid(q); if(i0==uPl||tid(p)==uPl){q=p;i0=tid(p);} vec2 uvp=p; if(i0==uLava){uvp+=vec2(sin(uTime*.25+p.y)*.12,uTime*.035);uvp=floor(uvp*32.)/32.;}
    tc=texture(uG,vec3(uvp*.5,i0)); float pa=uPr[int(i0)];
    float n1=uPr[int(tid(q+vec2(0.,-.07)))], n2=uPr[int(tid(q+vec2(-.05,0.)))], n3=uPr[int(tid(q+vec2(0.,.05)))];
    if(uIn<.5){ if(max(n1,n2)>pa) tc.rgb*=.66; else if(n3<pa) tc.rgb*=1.1; tc.rgb*=.9+.2*vno(p*.23); }
    if(i0==uLava) lit=1.; }
  else { bool xs=abs(vN2.x)>.5; float along=xs?vW.z:vW.x; vec2 p=(floor(vec2(along,vW.y)*32.)+.5)/32.; float d=vT.z-p.y; tc=texture(uG,vec3(p.x*.5,-p.y*.5,vT.y));
    if(uIn<.5){ float lip=.09+.2*vno(vec2(along*5.,vT.z*3.))+.12*vno(vec2(along*17.,1.)); lip=floor(lip*32.)/32.; vec2 b=vW.xz-vN2.xz*.2; if(d<lip) tc=texture(uG,vec3(p*.5,tid(b))); else if(d<lip+.07) tc.rgb*=.5; else tc.rgb*=.86+.2*vno(vec2(along*.4,p.y*.5)); } }
  diffuseColor.rgb*=tc.rgb*vT.w*cloudShade(vW); float emi=step(.9,tc.a)*step(tc.a,.992);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=tc.rgb*emi*1.5;"),v.fragmentShader=v.fragmentShader.replace(/\n\s*seeThrough\(vec3\(vW\.x[^\n]*/,"")};let h=new jt,d=16,f=Nn("plancher");for(let v=0;v<s;v+=d)for(let g=0;g<r;g+=d){let p=[],S=[],b=[],M=[],R=(T,x,_,I,U,B,q,$)=>{let k=p.length/3;T.forEach((K,H)=>{p.push(...K),S.push(x,_,I),b.push(U,B,q,$[H])}),Math.abs($[0]+$[2]-$[1]-$[3])>0&&$[0]+$[2]<$[1]+$[3]?M.push(k+1,k+2,k+3,k+1,k+3,k):M.push(k,k+1,k+2,k,k+2,k+3)};for(let T=v;T<Math.min(s,v+d);T++)for(let x=g;x<Math.min(r,g+d);x++){let _=T*r+x,I=i.height[_],U=i.water[_],B=i.ramp[_],q=I*1-(U?.7:0),$=i.side[_],k=(ne,j)=>{let Z=0;for(let[se,ae]of[[ne-1,j-1],[ne,j-1],[ne-1,j],[ne,j]])o(se,ae)>I&&!a(i.ramp,se,ae)&&Z++;return U?.8:1-Z*.13};if(B)for(let j=0;j<4;j++){let Z=j/4,se=(j+1)/4,ae=(I+(j+1)/4)*1,Y=(I+j/4)*1,oe,_e,he,Ne=Nn(i.indoor?"plancher":"paves");B===1?(oe=[[x,ae,T+1-se],[x,ae,T+1-Z],[x+1,ae,T+1-Z],[x+1,ae,T+1-se]],_e=[[x,ae,T+1-Z],[x,Y,T+1-Z],[x+1,Y,T+1-Z],[x+1,ae,T+1-Z]],he=[0,0,1]):B===3?(oe=[[x,ae,T+Z],[x,ae,T+se],[x+1,ae,T+se],[x+1,ae,T+Z]],_e=[[x+1,ae,T+Z],[x+1,Y,T+Z],[x,Y,T+Z],[x,ae,T+Z]],he=[0,0,-1]):B===2?(oe=[[x+Z,ae,T],[x+Z,ae,T+1],[x+se,ae,T+1],[x+se,ae,T]],_e=[[x+Z,ae,T],[x+Z,Y,T],[x+Z,Y,T+1],[x+Z,ae,T+1]],he=[-1,0,0]):(oe=[[x+1-se,ae,T],[x+1-se,ae,T+1],[x+1-Z,ae,T+1],[x+1-Z,ae,T]],_e=[[x+1-Z,ae,T+1],[x+1-Z,Y,T+1],[x+1-Z,Y,T],[x+1-Z,ae,T]],he=[1,0,0]);let Fe=j%2?1.04:.94;R(oe,0,1,0,0,Ne,ae,[Fe,Fe,Fe,Fe]),R(_e,he[0],0,he[2],1,$,ae+9,[.62,.5,.5,.62]);let He=I*1;if(B===1||B===3){let pt=B===1?T+1-se:T+Z,Xe=B===1?T+1-Z:T+se;R([[x+1,ae,Xe],[x+1,He,Xe],[x+1,He,pt],[x+1,ae,pt]],1,0,0,1,$,ae+9,[.8,.6,.6,.8]),R([[x,ae,pt],[x,He,pt],[x,He,Xe],[x,ae,Xe]],-1,0,0,1,$,ae+9,[.8,.6,.6,.8])}else{let pt=B===2?x+Z:x+1-se,Xe=B===2?x+se:x+1-Z;R([[pt,ae,T+1],[pt,He,T+1],[Xe,He,T+1],[Xe,ae,T+1]],0,0,1,1,$,ae+9,[.9,.7,.7,.9])}}else if(!(i.indoor&&i.void!==void 0&&i.ground[T*r+x]===i.void)){let ne=(j,Z)=>{if(!U)return q;for(let[se,ae]of[[j-1,Z-1],[j,Z-1],[j-1,Z],[j,Z]])if(se>=0&&ae>=0&&se<r&&ae<s&&!i.water[ae*r+se]&&i.ground[ae*r+se]!==f)return I*1-.02;return q};R([[x,ne(x,T),T],[x,ne(x,T+1),T+1],[x+1,ne(x+1,T+1),T+1],[x+1,ne(x+1,T),T]],0,1,0,0,0,q,[k(x,T),k(x,T+1),k(x+1,T+1),k(x+1,T)])}let K=(ne,j)=>{let Z=x+ne,se=T+j;return Z<0||se<0||Z>=r||se>=s?i.indoor?q:Math.min(q,-1):i.height[se*r+Z]*1-(i.water[se*r+Z]?.7:0)},H=B?I*1:q;for(let[ne,j]of[[0,1],[0,-1],[1,0],[-1,0]]){let Z=K(ne,j);if(!(Z>=H-.001))for(let se=H;se>Z+.001;){let ae=Math.max(Z,Math.ceil(se-1.001)),Y=.62+.38*Math.min(1,se-Z),oe=ae<=Z+.001?.52:.62+.38*Math.min(1,ae-Z),_e=j===1?[[x,se,T+1],[x,ae,T+1],[x+1,ae,T+1],[x+1,se,T+1]]:j===-1?[[x+1,se,T],[x+1,ae,T],[x,ae,T],[x,se,T]]:ne===1?[[x+1,se,T+1],[x+1,ae,T+1],[x+1,ae,T],[x+1,se,T]]:[[x,se,T],[x,ae,T],[x,ae,T+1],[x,se,T+1]];R(_e,ne,0,j,1,$,U?99:H,[Y,oe,oe,Y]),se=ae}}}if(!p.length)continue;let C=new on;C.setAttribute("position",new mt(p,3)),C.setAttribute("normal",new mt(S,3)),C.setAttribute("aT",new mt(b,4)),C.setIndex(M);let P=new et(C,u);P.receiveShadow=!0,P.castShadow=!0,h.add(P)}let m=jb(i);return m&&h.add(m),h}var Bp={defaut:["#2f7fc0","#58c0d8","#f0fbff"],marais:["#3f6a50","#6f9a5c","#c8dc9a"],lagune:["#1f86b8","#5fe0d4","#ffffff"],reve:["#5a4ac0","#b48cf0","#fff0ff"],grotte:["#22407a","#3f7ab8","#b0e8ff"],neige:["#4a86b8","#9ad4ec","#ffffff"],desert:["#2a90a8","#6fd8c8","#ffffff"]};function jb(i){let e=i.w,t=i.h,n=[],r=[],s=[],a=!1,o=new Float32Array((e+1)*(t+1)),l=(m,v)=>m<0||v<0||m>=e||v>=t?!1:!i.water[v*e+m];for(let m=0;m<=t;m++)for(let v=0;v<=e;v++){let g=3;for(let p=-3;p<3;p++)for(let S=-3;S<3;S++)l(v+S,m+p)&&(g=Math.min(g,Math.hypot(S<0?S+1:S,p<0?p+1:p)));o[m*(e+1)+v]=g}for(let m=0;m<t;m++)for(let v=0;v<e;v++)if(i.water[m*e+v]){a=!0;let g=i.height[m*e+v]*1-.2,p=n.length/3;for(let[S,b]of[[0,0],[0,1],[1,1],[1,0]])n.push(v+S,g,m+b),r.push(o[(m+b)*(e+1)+v+S]);s.push(p,p+1,p+2,p,p+2,p+3)}if(!a)return null;let c=new on;c.setAttribute("position",new mt(n,3)),c.setAttribute("aS",new mt(r,1));let u=new Float32Array(n.length);for(let m=1;m<u.length;m+=3)u[m]=1;c.setAttribute("normal",new Ht(u,3)),c.setIndex(s);let h=(Bp[i.biome]??Bp.defaut).map(m=>new ye(m)),d=new Zn({transparent:!0});d.onBeforeCompile=m=>{Oi(m),m.uniforms.uA={value:h[0]},m.uniforms.uB={value:h[1]},m.uniforms.uC={value:h[2]},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute float aS; varying float vS; varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vW=position;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vS; varying vec3 vW; uniform vec3 uA,uB,uC;
`+ki+`
float ca(vec2 p,float t){ vec2 q=p+vec2(sin(p.y*1.3+t),cos(p.x*1.1-t*.8))*.35; return abs(vno(q*1.6+t*.25)-.5)+abs(vno(q*2.7-t*.2+9.)-.5); }`).replace("#include <map_fragment>",`vec2 p=(floor(vW.xz*24.)+.5)/24.; float t=floor(uTime*8.)/8.; float s=vS+(vno(p*1.7)-.5)*.62+(vno(p*4.+t*.3)-.5)*.2; float dp=smoothstep(0.,2.6,s);
  vec3 wc=mix(uB,uA,floor(dp*5.+vno(p*9.)*.6)/5.); float l=ca(p*vec2(.8,1.5),t*.8); if(l<.085) wc=mix(wc,uB*1.15,.75); if(l<.03) wc=mix(wc,uC,.6);
  float r1=vno(vec2(p.x*2.2-t*.35,p.y*7.+t*.4)); if(r1>.83) wc=mix(wc,uC,.35);
  float f=s-.3-.09*sin(t*1.4+vno(p*1.5)*7.); float foam=0.; if(f<-.05) foam=-1.; else if(f<.05) foam=1.; else if(abs(f-.24)<.035&&vno(p*4.+t*.2)>.42) foam=.7; wc=mix(wc,uC,max(foam,0.)*.8);
  float gl2=step(.9965,h21(p+floor(t*2.)*.13))*step(.55,vno(p*.8+t*.2)); diffuseColor.rgb=wc*cloudShade(vW); diffuseColor.a=foam<0.?.26:mix(.62,.93,dp)+foam*.2;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=uC*gl2*.8*(1.-max(foam,0.));")};let f=new et(c,d);return f.receiveShadow=!0,f.renderOrder=1,f}Tn();_i();Es();zi();var Hc=1.22,Qb={chene:.05,chene2:.05,automne:.05,bouleau:.07,cerisier:.06,pin:.035,pin_neige:.03,ancien:.03,saule:.09,palmier:.08,onirique:.06,buisson:.03,buisson_baies:.03,herbe:.13,herbe2:.13,herbe_seche:.14,herbe_marais:.12,herbe_neige:.1,herbe_cendre:.1,herbe_reve:.14,roseaux:.13,ble:.13,fleurs:.08,fleurs_b:.08,fleurs_r:.08,fougere:.07,algues:.1},e1=new Set(["herbe","herbe2","herbe_seche","herbe_marais","herbe_neige","herbe_cendre","herbe_reve","ble","fleurs","fleurs_b","fleurs_r","roseaux","fougere","petits_champi","nenuphar","coquillage","algues"]),Xh=null,t1="attribute vec4 aB; attribute float aW; varying vec3 vB; varying vec4 vC;",n1=`
  float w_=aW*uWind_; vec3 b_=aB.xyz; float g_=sin(uTime*1.7+b_.x*.55+b_.z*.35)+.5*sin(uTime*3.1+b_.x*1.3); transformed.x+=g_*w_*.6;
  if(aB.w>.5){ vec3 dp=b_-uPlayer; float q=length(dp.xz); if(q<.95&&abs(dp.y)<.8){ float k=(1.-q/.95)*step(.01,aW); transformed.x+=sign(dp.x+.001)*k*.32; transformed.y-=k*.16; } }`;async function i1(){if(Xh)return Xh;let i=await Gr(Ke.props),e=new Zn({map:i,alphaTest:.5,side:Xt}),t=new ea({depthPacking:pc,map:i,alphaTest:.5,side:Xt}),n=r=>{Oi(r),r.uniforms.uWind_=r.uniforms.uWind,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind_; uniform vec3 uPlayer;
`+t1).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n1)};return e.onBeforeCompile=r=>{n(r),r.vertexShader=r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vB=aB.xyz; vC=gl_Position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; varying vec4 vC;
`+ki).replace("#include <map_fragment>",`#include <map_fragment>
seeThrough(vB,vC.xy/vC.w); float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); diffuseColor.rgb*=cloudShade(vB);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*e_*uGlow;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},t.onBeforeCompile=n,Xh={m:e,d:t}}async function ya(i,e,t=14){let{m:n,d:r}=await i1(),[s,a]=Ke.meta.props._,o=new jt,l=new Map;for(let c of e){let u=Math.floor(c.x/t)+","+Math.floor(c.z/t);(l.get(u)??l.set(u,[]).get(u)).push(c)}for(let c of l.values()){let u=c.length,h=new Float32Array(u*12),d=new Float32Array(u*12),f=new Float32Array(u*8),m=new Float32Array(u*16),v=new Float32Array(u*4),g=[];c.forEach((b,M)=>{let R=mp(b.id),C=b.s??1,P=R.w/32*C,T=R.h/32*C*Hc,x=(b.y??rn(i,b.x,b.z))-R.pad/32*C*Hc*.8,_=b.x-P/2,I=(Qb[b.id]??0)*T*.8,U=e1.has(b.id)?1:0,B=b.z+R.pad/32*.3,q=b.flip??hr(b.x*97,b.z*89)>.5,$=R.x/s,k=(R.x+R.w)/s,K=1-R.y/a,H=1-(R.y+R.h)/a,ne=[[_,x,0],[_+P,x,0],[_+P,x+T,I],[_,x+T,I]],j=[[0,H],[1,H],[1,K],[0,K]];ne.forEach((Z,se)=>{let ae=M*4+se;h.set([Z[0],Z[1],B],ae*3),d.set([0,.72,.69],ae*3),f.set([(j[se][0]?1:0)!=(q?1:0)?k:$,j[se][1]],ae*2),m.set([b.x,x,b.z,U],ae*4),v[ae]=Z[2]}),g.push(M*4,M*4+1,M*4+2,M*4,M*4+2,M*4+3)});let p=new on;p.setAttribute("position",new Ht(h,3)),p.setAttribute("normal",new Ht(d,3)),p.setAttribute("uv",new Ht(f,2)),p.setAttribute("aB",new Ht(m,4)),p.setAttribute("aW",new Ht(v,1)),p.setIndex(g);let S=new et(p,n);S.customDepthMaterial=r,S.castShadow=!0,S.receiveShadow=!1,o.add(S)}return o}Tn();_i();Es();zi();var Yh=null,Vc={value:0};async function r1(){if(Yh)return Yh;let i=await Sc(Ke.build,Ke.meta.build.length),e=await Gr(Ke.details),t=new Zn({side:Xt});t.onBeforeCompile=r=>{Oi(r),r.uniforms.uG={value:i},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT; varying vec4 vT; varying vec3 vW; varying vec4 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT; vW=position;`).replace("#include <project_vertex>",`#include <project_vertex>
vC=gl_Position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray uG; varying vec4 vT; varying vec3 vW; varying vec4 vC;
`+ki).replace("#include <map_fragment>","seeThrough(vec3(vW.x,vW.y,vW.z),vC.xy/vC.w); diffuseColor.rgb*=texture(uG,vec3((floor(vT.xy*32.)+.5)/64.,vT.z)).rgb*vT.w*cloudShade(vW);")};let n=new Zn({map:e,alphaTest:.5});return n.onBeforeCompile=r=>{Oi(r),r.uniforms.uNight=Vc,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aL; varying float vL; varying vec3 vW; varying vec4 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=aL; vW=position;`).replace("#include <project_vertex>",`#include <project_vertex>
vC=gl_Position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vL; varying vec3 vW; varying vec4 vC; uniform float uNight;
`+ki).replace("#include <map_fragment>","seeThrough(vW,vC.xy/vC.w); vec4 tx=texture2D(map,vMapUv+vec2(vL>0.&&uNight>vL?32./192.:0.,0.)); diffuseColor*=tx;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=tx.rgb*step(.9,tx.a)*step(tx.a,.992)*(vL>0.?1.5:.5+uNight);")},Yh={wall:t,dm:n}}var _a=i=>{let e=Ke.meta.build.indexOf(i);if(e<0)throw new Error("Texture b\xE2timent ? "+i);return e};async function Hp(i,e){if(!e.length)return new jt;let t=await r1(),n=[],r=[],s=[],a=[],o=[],l=[],c=[],u=(b,M,R,C=1)=>{let P=n.length/3;b.forEach((T,x)=>{n.push(...T),r.push(M[x][0],M[x][1],R,Array.isArray(C)?C[x]:C)});for(let T=1;T<b.length-1;T++)s.push(P,P+T,P+T+1)},h=(b,M,R,C,P,T,x,_,I=0)=>{let U=a.length/3;a.push(b,M,R,b+C,M,R,b+C,M+P,R,b,M+P,R);let B=T/192,q=(T+x)/192,$=1-_/48;o.push(B,$,q,$,q,1,B,1),l.push(I,I,I,I),c.push(U,U+1,U+2,U,U+2,U+3)},d=(b,M,R,C,P,T,x,_=x,I=1)=>{let U=P-M;u([[b,M,T],[C,M,T],[C,P,T],[b,P,T]],[[0,U],[C-b,U],[C-b,0],[0,0]],x,[.72,.72,1,1].map(B=>B*I)),u([[C,M,T],[C,M,R],[C,P,R],[C,P,T]],[[0,U],[T-R,U],[T-R,0],[0,0]],x,.85*I),u([[b,M,R],[b,M,T],[b,P,T],[b,P,R]],[[0,U],[T-R,U],[T-R,0],[0,0]],x,.85*I),u([[C,M,R],[b,M,R],[b,P,R],[C,P,R]],[[0,U],[C-b,U],[C-b,0],[0,0]],x,.8*I),u([[b,P,T],[C,P,T],[C,P,R],[b,P,R]],[[0,T-R],[C-b,T-R],[C-b,0],[0,0]],_,I)};for(let b of e){let M=rn(i,b.x+b.w/2,b.z+b.d/2),R=_a(b.wall),C=_a(b.roof),P=b.x+.1,T=b.x+b.w-.1,x=b.z+.1,_=b.z+b.d-.1,I=M+b.h,U=.32,B=_a("planches"),q=b.x*13+b.z*7;if(b.stone!==!1&&d(P-.06,M,x-.06,T+.06,M+.28,_+.06,_a("pierre")),d(P,M,x,T,I,_,R,R),b.style==="plat"){d(P-.1,I-.12,x-.1,T+.1,I+.22,_+.1,R,C);for(let k=.5;k<b.w-.3;k+=.9)d(b.x+k,I-.42,_,b.x+k+.14,I-.28,_+.22,B)}else if(b.style==="pignon"){let k=(P+T)/2,K=(T-P)*.55,H=I+K,ne=Math.hypot(k-P+U,K),j=I-U*K/(k-P);u([[P,I,_],[T,I,_],[k,H,_]],[[0,0],[T-P,0],[(T-P)/2,-K]],R,.95),u([[T,I,x],[P,I,x],[k,H,x]],[[0,0],[T-P,0],[(T-P)/2,-K]],R,.8);for(let Z of[-1,1]){let se=Z<0?P-U:T+U,ae=_-x+2*U;u([[se,j+.1,_+U],[se,j+.1,x-U],[k,H+.12,x-U],[k,H+.12,_+U]],[[0,ne],[ae,ne],[ae,0],[0,0]],C,Z<0?1.04:.9),u([[se,j-.08,_+U],[se,j+.1,_+U],[k,H+.12,_+U],[k,H-.08,_+U]],[[0,.2],[0,0],[ne,0],[ne,.2]],B,1)}h(k-.4,I+.12,_+.02,.8,.8,b.round===!1?64:128,32,32,.3+hr(q,9)*.3)}else{let k=(x+_)/2,K=(_-x)*.5,H=I+K,ne=Math.hypot(k-x+U,K),j=I-U*K/(k-x),Z=T-P+2*U;for(let se of[P,T])u([[se,I,x],[se,I,_],[se,H,k]],[[0,0],[_-x,0],[(_-x)/2,-K]],R,.85);u([[P-U,j+.1,_+U],[T+U,j+.1,_+U],[T+U,H+.12,k],[P-U,H+.12,k]],[[0,ne],[Z,ne],[Z,0],[0,0]],C,[.92,.92,1.06,1.06]),u([[T+U,j+.1,x-U],[P-U,j+.1,x-U],[P-U,H+.12,k],[T+U,H+.12,k]],[[0,ne],[Z,ne],[Z,0],[0,0]],C,.8),u([[P-U,j-.06,_+U],[T+U,j-.06,_+U],[T+U,j+.1,_+U],[P-U,j+.1,_+U]],[[0,.2],[Z,.2],[Z,0],[0,0]],B,.9);for(let se of[P-U,T+U])u([[se,j-.06,_+U],[se,j+.1,_+U],[se,H+.12,k],[se,H-.08,k]],[[0,.2],[0,0],[ne,0],[ne,.2]],B,1);d(P-U,H+.04,k-.09,T+U,H+.2,k+.09,B)}if(b.chimney){let k=T-.9,K=(x+_)/2-.2;d(k,I,K-.25,k+.5,I+(_-x)*.5+.75,K+.25,_a("pierre"))}let $=b.door??Math.floor(b.w/2);$>=0&&(h(b.x+$,M,_+.085,1,1.5,(b.doorK??0)*32,32,48),d(b.x+$-.1,M,_,b.x+$+1.1,M+.07,_+.5,_a("pierre")));for(let k=0;k<b.w-.5;k++){let K=b.x+k+.1;if($>=0&&Math.abs(k-$)<1||b.w>4&&(k+($&1))%2&&b.w%2)continue;let H=.25+hr(q,k)*.35;K+.8<T&&h(K,M+.75,_+.06,.8,.8,64,32,32,H),b.h>3.2&&h(K,M+2.35,_+.06,.8,.8,64,32,32,H+.1)}}let f=new on;f.setAttribute("position",new mt(n,3)),f.setAttribute("aT",new mt(r,4)),f.setIndex(s);let m=f.toNonIndexed();m.computeVertexNormals();let v=new et(m,t.wall);v.castShadow=v.receiveShadow=!0;let g=new on;g.setAttribute("position",new mt(a,3)),g.setAttribute("uv",new mt(o,2)),g.setAttribute("aL",new mt(l,1)),g.setIndex(c),g.computeVertexNormals();let p=new et(g,t.dm);p.receiveShadow=!0;let S=new jt;return S.add(v,p),S}Tn();zi();var Gc=[{h:0,sun:"#7f9cf0",si:1.05,sky:"#5a6cc4",gr:"#2c2a5c",hi:1.25,fog:"#18204a",tint:[.86,.92,1.14],sat:.92,el:.95,az:-.55},{h:4.6,sun:"#8ea0ee",si:1,sky:"#6470c4",gr:"#352e62",hi:1.25,fog:"#2a2c5a",tint:[.9,.93,1.12],sat:.93,el:.8,az:-.8},{h:6.2,sun:"#ffc09a",si:3,sky:"#ccb8ec",gr:"#806478",hi:1.8,fog:"#e8b4b8",tint:[1.06,.98,1.02],sat:1.04,el:.42,az:.95},{h:8.5,sun:"#ffe6bc",si:3,sky:"#bcd8f8",gr:"#7a7868",hi:1.55,fog:"#c8dcf0",tint:[1.02,1,.99],sat:1.06,el:.75,az:.65},{h:13,sun:"#fff4dc",si:3.35,sky:"#c4e0ff",gr:"#82805e",hi:1.6,fog:"#bcd8f4",tint:[1.01,1.01,.98],sat:1.08,el:1.1,az:-.15},{h:16.6,sun:"#ffe2a8",si:3.1,sky:"#c4d4f0",gr:"#807050",hi:1.5,fog:"#d8d4dc",tint:[1.04,1,.96],sat:1.08,el:.75,az:-.7},{h:18.8,sun:"#ff9a5a",si:2.7,sky:"#b08ccc",gr:"#6a4660",hi:1.4,fog:"#e89a80",tint:[1.1,.96,.95],sat:1.1,el:.4,az:-1},{h:20.6,sun:"#a884d8",si:1.4,sky:"#7a70c4",gr:"#403464",hi:1.3,fog:"#54407a",tint:[.98,.92,1.08],sat:1,el:.5,az:-.9},{h:22,sun:"#7f9cf0",si:1.05,sky:"#5a6cc4",gr:"#2c2a5c",hi:1.25,fog:"#18204a",tint:[.86,.92,1.14],sat:.92,el:.9,az:-.5}],Ei=["aube","zenith","crepuscule","nuit"],Cn=i=>i>=5&&i<9?"aube":i>=9&&i<17?"zenith":i>=17&&i<21?"crepuscule":"nuit",Wp={aube:6.4,zenith:12.5,crepuscule:18.9,nuit:23.5},Vp={foret:{tint:[.98,1.03,.98],cloud:.38},marais:{fog:"#8aa080",fk:.6,near:14,far:44,tint:[.97,1.03,.92]},volcan:{fog:"#7a3a34",fk:.6,near:16,far:50,tint:[1.08,.96,.92],cloud:.4},neige:{fog:"#dcecfa",fk:.4,near:16,far:56,tint:[.97,1,1.06]},desert:{fog:"#f0d4a0",fk:.5,tint:[1.05,1.01,.93],cloud:.1},reve:{fog:"#9a78e0",fk:.7,near:14,far:48,tint:[1.02,.95,1.1]},montagne:{tint:[.99,1,1.03]}},Gp=new ye,s1=new ye,Ma=class{constructor(e,t=2048,n=17){this.scene=e;this.sun=new so("#fff",3);this.hemi=new ro("#fff","#888",1.5);this.fog=new ja("#bcd",20,70);this.tint=new N(1,1,1);this.sat=1;this.dark=0;let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(t,t);let s=r.shadow.camera;s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.near=1,s.far=70,r.shadow.bias=-6e-4,r.shadow.normalBias=.035,r.shadow.radius=2,e.add(r,r.target,this.hemi),e.fog=this.fog}set(e,t,n,r={}){let s=Gc.findIndex(S=>S.h>e),a=Gc[s<=0?Gc.length-1:s-1],o=Gc[s<0?0:s],l=a.h,c=o.h<=l?o.h+24:o.h,u=Math.max(0,Math.min(1,((e<l?e+24:e)-l)/(c-l))),h=(S,b)=>S+(b-S)*u,d=(S,b,M)=>S.copy(Gp.set(b)).lerp(s1.set(M),u);d(this.sun.color,a.sun,o.sun),this.sun.intensity=h(a.si,o.si),d(this.hemi.color,a.sky,o.sky),d(this.hemi.groundColor,a.gr,o.gr),this.hemi.intensity=h(a.hi,o.hi),d(this.fog.color,a.fog,o.fog),this.tint.set(h(a.tint[0],o.tint[0]),h(a.tint[1],o.tint[1]),h(a.tint[2],o.tint[2])),this.sat=h(a.sat,o.sat);let f=h(a.el,o.el),m=h(a.az,o.az),v=Math.max(0,Math.min(1,e<12?(6.4-e)/1.6:(e-18.2)/2));Vc.value=v,Vt.uGlow.value=.75+v*.9,Vt.uCloud.value=(Vp[t]?.cloud??.26)*(1-v*.6);let g=Vp[t];this.fog.near=(g?.near??22)+11,this.fog.far=(g?.far??68)+12,g&&(g.fog&&this.fog.color.lerp(Gp.set(g.fog).multiplyScalar(1-v*.72),g.fk??.5),g.tint&&this.tint.multiply(new N(...g.tint))),r.indoor&&(Vt.uCloud.value=0,r.dark?(this.sun.intensity=.5*(1-r.dark*.75),this.sun.color.set("#8a90e0"),this.hemi.color.set("#6a70c0"),this.hemi.groundColor.set("#2a2448"),this.hemi.intensity=1.25*(1-r.dark*.62),this.fog.color.set("#0c0a1e"),this.fog.near=24,this.fog.far=40,this.tint.set(.96,.97,1.08),this.sat=1,f=1.1,m=.2,Vt.uGlow.value=1.6,Vc.value=1):(this.sun.intensity=1.3+(1-v)*.7,this.hemi.intensity=1.35,this.hemi.color.set("#ffe8cc"),this.hemi.groundColor.set("#7a5a50"),this.sun.color.set("#ffd8a4"),this.fog.color.set("#150f22"),this.fog.near=40,this.fog.far=80,this.tint.set(1.05,1,.95),f=1,m=-.5));let p=32;this.sun.position.set(n.x+Math.sin(m)*Math.cos(f)*p,n.y+Math.sin(f)*p,n.z+Math.cos(m)*Math.cos(f)*p),this.sun.target.position.copy(n),this.dark=v}};Tn();var wa=class{constructor(e,t=900,n=-.45){this.tilt=n;this.list=[];this.o=new pn;this.N=t;let r=new mn(1,1),s=new qt({transparent:!0,depthWrite:!1,vertexShader:"attribute float aA; varying vec4 c; varying vec2 u; void main(){u=uv; c=vec4(instanceColor,aA); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 c; varying vec2 u; void main(){ vec2 q=abs(floor(u*5.)-2.); if(q.x+q.y>3.5)discard; gl_FragColor=c; }"});this.mesh=new Qa(r,s,t),this.mesh.instanceColor=new Ur(new Float32Array(t*3),3),this.al=new Ur(new Float32Array(t),1),r.setAttribute("aA",this.al),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.count=0,e.add(this.mesh)}add(e){return this.list.length<this.N&&(e.t=0,this.list.push(e)),e}update(e,t=0){let n=this.list,r=this.o,s=0;for(let l=0;l<n.length;l++){let c=n[l];if(c.t+=e,!(c.t>=c.life)){if(c.orbit){let u=c.orbit;u.a+=u.w*e,c.x=u.x+Math.cos(u.a)*u.r,c.z=u.z+Math.sin(u.a)*u.r,c.y+=c.vy*e}else{c.vy-=(c.g??0)*e;let u=1-(c.drag??0)*e;c.vx*=u,c.vy*=u,c.vz*=u,c.x+=(c.vx+(c.sway?Math.sin(c.t*2+c.z*3)*c.sway+t*c.sway:0))*e,c.y+=c.vy*e,c.z+=c.vz*e,c.floor!==void 0&&c.y<c.floor&&(c.y=c.floor,c.vy*=-.3,c.vx*=.5)}n[s++]=c}}n.length=s;let a=this.mesh.instanceColor.array,o=this.al.array;for(let l=0;l<s;l++){let c=n[l],u=c.t/c.life,h=c.size*(1+(c.grow??0)*u);r.position.set(c.x,c.y,c.z),r.rotation.set(this.tilt,0,0),r.scale.set(h,h*(c.stretch??1),1),r.updateMatrix(),this.mesh.setMatrixAt(l,r.matrix);let d=c.c,f=c.c2??d,m=1+(c.glow??0);a[l*3]=(d.r+(f.r-d.r)*u)*m,a[l*3+1]=(d.g+(f.g-d.g)*u)*m,a[l*3+2]=(d.b+(f.b-d.b)*u)*m,o[l]=Math.min(1,Math.min(u*8,(1-u)*3))}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.al.needsUpdate=!0}},ui=i=>new ye(i),Qe=(i,e)=>i+Math.random()*(e-i),qp=["#8fd060","#c4e070","#5fae52"].map(ui),$h=ui("#ffffff"),a1=ui("#f6e0ac"),o1=ui("#8a7a80"),l1=ui("#ff8a3a"),c1=ui("#c8302a"),u1=ui("#e8ff7a"),h1=["#ffc8dc","#f6a8c8"].map(ui),d1=["#ffe8ff","#c8a8ff","#8ae8ff"].map(ui),f1=ui("#b8e07a"),p1=ui("#a8a0d0"),Zh=ui("#ffe6a0");function Wc(i,e,t,n,r,s=1){let a=(h,d)=>{let f=h*s*r;for(;f>0;)Math.random()<f&&i.add(d()),f--},o=()=>t.x+Qe(-13,13),l=()=>t.z+Qe(-10,7),c=t.y,u=()=>a(5*n,()=>({x:o(),y:c+Qe(.3,1.8),z:l(),vx:Qe(-.2,.2),vy:Qe(-.1,.15),vz:0,sway:.5,life:Qe(2,5),size:.075,c:u1,glow:1.6}));switch(e){case"plaine":a(2.2*(1-n),()=>({x:o()-4,y:c+Qe(2,6),z:l(),vx:Qe(.6,1.3),vy:-.35,vz:.1,sway:.5,life:6,size:.1,c:qp[Math.random()*3|0]})),a(5*(1-n),()=>({x:o(),y:c+Qe(.2,3),z:l(),vx:.2,vy:.06,vz:0,sway:.25,life:5,size:.045,c:Zh,glow:.3})),u();break;case"foret":a(3,()=>({x:o(),y:c+Qe(3,7),z:l(),vx:Qe(-.1,.5),vy:-.5,vz:0,sway:.7,life:7,size:.1,c:qp[Math.random()*3|0]})),a(9*(1-n),()=>({x:o(),y:c+Qe(.2,4),z:l(),vx:.1,vy:.08,vz:0,sway:.2,life:5,size:.05,c:Zh,glow:.5})),u(),u();break;case"verger":a(7,()=>({x:o()-3,y:c+Qe(2,6),z:l(),vx:Qe(.4,1),vy:-.45,vz:.1,sway:.6,life:7,size:.09,c:h1[Math.random()*2|0]})),u();break;case"neige":a(46,()=>({x:o()-3,y:c+Qe(4,8),z:l(),vx:Qe(.2,.8),vy:Qe(-1.4,-.8),vz:.1,sway:.5,life:6,size:Qe(.05,.1),c:$h,glow:.15}));break;case"desert":a(16,()=>({x:o()-8,y:c+Qe(.05,1.6),z:l(),vx:Qe(2.5,5),vy:Qe(-.05,.1),vz:0,life:4,size:.05,stretch:.6,c:a1}));break;case"volcan":a(12,()=>({x:o(),y:c+Qe(0,1),z:l(),vx:Qe(-.2,.5),vy:Qe(.5,1.4),vz:0,sway:.5,life:4,size:.07,c:l1,c2:c1,glow:1.5})),a(14,()=>({x:o(),y:c+Qe(4,7),z:l(),vx:.3,vy:-.7,vz:0,sway:.4,life:7,size:.08,c:o1}));break;case"marais":a(9,()=>({x:o(),y:c+Qe(0,1.4),z:l(),vx:.05,vy:Qe(.1,.3),vz:0,sway:.3,life:5,size:.06,c:f1,glow:.4+n})),u();break;case"reve":a(18,()=>({x:o(),y:c+Qe(-.5,3),z:l(),vx:0,vy:Qe(.15,.5),vz:0,sway:.3,life:6,size:Qe(.05,.11),c:d1[Math.random()*3|0],glow:1.2}));break;case"lagune":a(4,()=>({x:o()-3,y:c+Qe(.4,4),z:l(),vx:Qe(.4,1),vy:.05,vz:0,sway:.3,life:5,size:.045,c:$h,glow:.3}));break;case"grotte":a(6,()=>({x:o(),y:c+Qe(.3,4),z:l(),vx:.05,vy:-.08,vz:0,sway:.1,life:6,size:.045,c:p1,glow:.6}));break;case"montagne":a(6,()=>({x:o()-4,y:c+Qe(.5,5),z:l(),vx:Qe(1,2.4),vy:-.1,vz:0,sway:.3,life:5,size:.05,c:$h}));break;case"ruines":a(9,()=>({x:o(),y:c+Qe(0,3),z:l(),vx:0,vy:Qe(.1,.35),vz:0,sway:.2,life:6,size:.06,c:Zh,glow:1}));break}}zi();Tn();_i();zi();var Po=class{constructor(e,t,n,r={}){this.tex=e;this.w=t;this.h=n;this.group=new jt;this.u={uFlash:{value:new dt(1,1,1,0)},uDis:{value:0},uSink:{value:-99},uHue:{value:0},uLit:{value:0}};this.tw=1;this.th=1;this.flip=!1;this.f=[-1,0,0,0,0];let s=e.image;this.tw=s.width,this.th=s.height;let a=r.stretch??Hc;this.mat=new Zn({map:e,alphaTest:.5,side:Xt});let o=this.u;this.mat.onBeforeCompile=u=>{Oi(u),Object.assign(u.uniforms,o),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform vec4 uFlash; uniform float uDis,uSink,uHue,uLit;
`+ki+"vec3 hue(vec3 c,float a){vec3 k=vec3(.57735);float q=cos(a);return c*q+cross(k,c)*sin(a)+k*dot(k,c)*(1.-q);}").replace("#include <map_fragment>",`#include <map_fragment>
if(vW.y<uSink)discard; float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); if(uDis>0.){ float n=h21(floor(vMapUv*vec2(textureSize(map,0)))); if(n<uDis)discard; if(n<uDis+.12)e_=2.; } if(uHue!=0.)diffuseColor.rgb=max(vec3(0),hue(diffuseColor.rgb,uHue)); diffuseColor.rgb*=cloudShade(vW);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*(e_*uGlow+uLit); ").replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);
#include <opaque_fragment>`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},this.geo=new mn(t/32,n/32*a),this.geo.translate(0,n/64*a-(r.pad??4)/32*a,0);let l=this.geo.attributes.normal;for(let u=0;u<l.count;u++)l.setXYZ(u,0,.72,.69);this.mesh=new et(this.geo,this.mat),this.mesh.castShadow=!0,this.group.add(this.mesh);let c=r.shadow??t/32*.3;this.shadow=new et(new eo(1,18),new $n({color:1313832,transparent:!0,opacity:.32,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(c,c*.6,1),this.shadow.position.y=.03,this.shadow.renderOrder=2,this.group.add(this.shadow),this.frame(0,0)}frame(e,t,n=this.w,r=this.h,s=this.flip){let a=this.f;if(a[0]===e&&a[1]===t&&a[2]===s&&a[3]===n)return;this.f=[e,t,s,n];let o=this.geo.attributes.uv,l=.01,c=(e+l)/this.tw,u=(e+n-l)/this.tw,h=1-(t+l)/this.th,d=1-(t+r-l)/this.th,[f,m]=s?[u,c]:[c,u];o.setXY(0,f,h),o.setXY(1,m,h),o.setXY(2,f,d),o.setXY(3,m,d),o.needsUpdate=!0}flash(e,t){let n=new ye(e);this.u.uFlash.value.set(n.r,n.g,n.b,t)}dispose(){this.geo.dispose(),this.mat.dispose(),this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.group.removeFromParent()}};async function Sa(i){return new Po(await Gr(Ke.human[i]??Ke.human.fermier),48,60,{pad:5,shadow:.34})}function Ea(i,e,t,n){let r=e==="s"?0:e==="n"?1:2;i.flip=e==="o",i.frame((r*5+(t?1+(Math.floor(n*8)&3):0))*48,0)}async function qc(i){return new Po(await Gr(Ke.creature[i]),64,64,{pad:3,shadow:.5})}function Xc(i,e,t,n,r=7){let s=e==="s"?0:e==="n"?1:2;i.flip=e==="o",i.frame((s*4+(t?Math.floor(n*r)&3:(Math.floor(n*2.2)&1)*2))*64,256)}async function Xp(i,e){let t=new Po(await Gr(Ke.creature[i]),128,128,{pad:6,stretch:1.06,shadow:1});return t.row=e?128:0,t.frame(0,e?128:0),t}bi();bi();_i();var Yp=["crepuscule","nuit"],dn=(i,e,t={})=>e.split(" ").map(n=>{let[r,s]=n.split(":");return{sp:r,w:+s,lv:i,h:nt[r]?.heures,...t[r]}});var Jh={plaine:dn([3,6],"Grignotin:28 Plumiau:26 Chenillume:18 Abeillon:16 T\xEAtarseau:8 Louvio:10 Hiboulette:12 Marcaillou:6 Suiechat:3",{Louvio:{h:Yp}}),mare:dn([4,8],"T\xEAtarseau:40 Coquiluit:20 Lotlune:1",{T\u00EAtarseau:{eau:!0}}),verger:dn([6,9],"Abeillon:26 Grignotin:20 Chenillume:18 Plumiau:18 Champidou:8 Louvio:12 Hiboulette:14 Suiechat:8 Loirgueil:3"),foret:dn([8,13],"Champidou:28 Chenillume:18 Cocolampe:8 Hiboulette:22 Louvio:14 Coquiluit:12 Plumiau:10 T\xEAtarseau:8 Mousselin:1"),coeur:dn([12,16],"Champidou:20 Cocolampe:18 Louvio:18 Hiboulette:18 Coquiluit:14 Myc\xE9lion:2 Lunombelle:4 Solombelle:4 N\xE9nuf\xE9e:5 Masquerin:1"),grotte:dn([12,17],"Chuchauve:34 Marcaillou:26 Taupignon:18 Quartzille:9 Coquiluit:10 Tisonnet:1"),mines:dn([17,22],"Taupignon:28 Chuchauve:22 Marcaillou:16 Quartzille:12 Sangliroc:6 Murmurion:6 Foretaupe:2 Gravelin:6"),crete:dn([15,21],"Cabrioche:30 Marcaillou:20 Girouaile:16 Fur\xE9clair:14 Cervolant:5 Sangliroc:5 Plumiau:8 Vouivreau:2"),sommet:dn([28,34],"Spiroc:22 Z\xE9phalcon:12 Tonnermine:12 Cervolant:14 Sangliroc:14 Vouivreau:8 Vouivrage:2"),desert:dn([20,26],"Scaraboule:26 Cactipic:24 Sabrelin:22 Gerboisable:14 Chacirage:6 Cobrazier:3 Saguerrier:3"),temple:dn([24,29],"Sabrelin:22 Scaraboule:22 Gravelin:16 Scarasol:5 Cobrazier:8 Chacirage:10 Tictaquin:6"),plage:dn([19,25],"Pincoffre:28 Coquiluit:18 Tort\xEElot:10 T\xEAtarseau:8 Hippocorail:14 M\xE9dusine:18 Girouaile:8",{Hippocorail:{eau:!0},M\u00E9dusine:{eau:!0,h:Yp},Tort\u00EElot:{}}),recif:dn([24,30],"Hippocorail:26 M\xE9dusine:22 Pincoffre:18 Tort\xEElot:14 Chevalgue:4 Limaphare:5 Crabastion:4 M\xE9dorage:3",Object.fromEntries("Hippocorail M\xE9dusine Tort\xEElot Chevalgue M\xE9dorage".split(" ").map(i=>[i,{eau:!0}]))),abysse:dn([27,33],"Lanterlotte:32 Chuchauve:12 M\xE9dusine:14 Encrelet:18 Abyssaire:3 Murmurion:8 Calligrieuvre:1",{M\u00E9dusine:{h:void 0}}),marais:dn([25,31],"Vasouille:26 Follette:20 Roselane:14 Libellame:10 N\xE9nuf\xE9e:10 Champidou:10 Myc\xE9lion:5 Crapuisard:6 Alligorge:3 Feufollaire:3"),volcan:dn([32,38],"Veaulcan:28 Suiechat:16 Fourmilave:18 Flambrose:8 Fumatou:6 Taurogne:4 Cobrazier:6 Scarasol:5"),neige:dn([36,42],"Manchotte:24 Lapivre:22 Mammouflon:20 Sanglacial:6 Empergel:5 Renardore:3 Li\xE8vrost:4 Mastoneige:3"),ruines:dn([42,48],"Gravelin:20 Tictaquin:20 Cadranuit:12 Encrelet:12 M\xE9galourd:5 Horlogarde:3 Masquerin:9 Calligrieuvre:4 Vesperoup:6"),songes:dn([34,42],"Somnours:24 N\xE9nuf\xE9e:18 Masquerin:14 Lunombelle:12 Hiboulette:8 N\xE9bulours:3 Lotusine:3 Li\xE8vrost:6 Encrelet:8")},$p=(i,e,t)=>(Jh[i]??[]).filter(n=>Ke.creature[n.sp]&&(!n.h||n.h.includes(e))&&!!n.eau===t);oi();Es();_i();ci();ci();Hn();oi();Hn();var Yc=[],$c={},Zc=(i,e,t,n,r=!1)=>{let s={id:i,nom:e,gain:t,pas:n,main:r};Yc.push(s),$c[i]=s};Zc("cadran","Le Cadran bris\xE9","L\u2019aube de Cadrane",["Rejoins l\u2019Archiviste Ma\xEBlle Orso \xE0 l\u2019Observatoire, au nord de Clairval.","Accueille ton premier Nimbe sauvage dans la Plaine des Ros\xE9es, au sud.","Retourne montrer ton Nimbe \xE0 l\u2019Archiviste.","Traverse les Vergers de Ros\xE9pine, \xE0 l\u2019est de Clairval.","Trouve Ysaure, Gardienne de S\xE8ve, au c\u0153ur de Sylvombre.","Tranche les ronces au nord de Sylvombre et traverse la Grotte des \xC9chos.","Affronte Bastan, Gardien de Roche, \xE0 Haut\xE9caille.","Deux Heures appellent : la c\xF4te de Nacre au sud de la Plaine, le d\xE9sert d\u2019Ambrelune \xE0 l\u2019ouest.","Marche sur l\u2019eau au sud de Sylvombre jusqu\u2019au marais de Fangeline.","Traverse les brumes, \xE0 l\u2019est du marais, vers le Mont Fournaise.","\xC9teins les feux du col, \xE0 l\u2019est des Cr\xEAtes, et rejoins le N\xE9v\xE9 d\u2019Aubegivre.","Les sept Heures sont r\xE9unies. Le Grand Cadran t\u2019attend, au nord de Clairval.","Arr\xEAte Noctar au sommet du Grand Cadran."],!0);Zc("panier","Le panier de Lise","3 lanternes d\u2019argent",["Lise a perdu son panier dans la Plaine des Ros\xE9es, pr\xE8s des trois pierres.","Rapporte le panier \xE0 Lise, \xE0 Clairval."]);Zc("nuit_hibou","Celui qui veille","Lanterne-\xE9cho \xD73",["L\u2019ancien de Clairval veut voir un Hiboulette. Ils ne sortent que la nuit, dans les Vergers.","Montre le Hiboulette \xE0 l\u2019ancien (il doit \xEAtre dans ton \xE9quipe)."]);Zc("ruches","Le bourdon de Ros\xE9pine","2 miels de Ruchelle et 400 \xE9clats",["Des \xC9teigneurs r\xF4dent autour des ruches de Ros\xE9pine. Chasse-les.","Annonce la nouvelle \xE0 l\u2019apicultrice."]);function Zp(){let i=z.g.suivi?$c[z.g.suivi]:null;for(let e of[i,...Yc.filter(t=>t.main)])if(e){let t=z.g.quests[e.id]??0;if(t>0&&t<=e.pas.length)return{nom:e.nom,txt:e.pas[t-1]}}return null}var Ta=i=>{let e=z.g.quests[i.id]??0;return e===0?"inconnue":e>i.pas.length?"finie":"en cours"};var Ti={aube:"Aube",zenith:"Z\xE9nith",crepuscule:"Cr\xE9puscule",nuit:"Nuit"},_r={aube:"#f8a8b8",zenith:"#ffe07a",crepuscule:"#e07a5a",nuit:"#7a8af0"};function Jc(i,e){let t=e??document.createElement("canvas");t.width=t.height=26,t.className="px";let n=t.getContext("2d"),r=(o,l,c)=>{n.fillStyle=c,n.fillRect(o,l,1,1)},s=Cn(i);for(let o=0;o<26;o++)for(let l=0;l<26;l++){let c=Math.hypot(l-12.5,o-12.5);if(!(c>12.6))if(c>11.4)r(l,o,"#5a3f2c");else if(c>9.8)r(l,o,o<12?"#fff0b0":"#e8b85a");else if(c>8.9)r(l,o,"#5a3f2c");else{let u=((Math.atan2(l-12.5,-(o-12.5))/6.2832+1)%1*24+12)%24,h=Cn(u);r(l,o,h===s?_r[h]:{aube:"#6a4a68",zenith:"#6a6048",crepuscule:"#5c3a4a",nuit:"#2c3064"}[h])}}let a=(i+12)%24/24*6.2832;for(let o=-2;o<8;o++){let l=Math.round(12.5+Math.sin(a)*o-.5),c=Math.round(12.5-Math.cos(a)*o-.5);r(l,c,"#fff"),r(l+1,c,o<5?"#d8d0f0":"#fff")}return r(12,12,"#5a3f2c"),r(13,13,"#5a3f2c"),t}var Kc=class{constructor(){this.el=y("div","lay hud");this.clk=y("div","clk");this.obj=y("div","obj");this.tm=y("div","tm");this.cv=Jc(8);this.tx=y("div","r");this.k="";this.t=0;this.off=!1;this.clk.append(this.tx,Q(this.cv,{width:"26px",height:"26px"})),this.obj.style.display="none",this.el.append(this.clk,this.obj,this.tm),Dt.prepend(this.el)}show(e){this.off=!e,this.el.classList.toggle("hid",!e)}place(e){document.querySelectorAll(".lieu").forEach(n=>n.remove());let t=y("div","lieu",y("b","",e.name),y("hr"),e.sub?y("i","",e.sub):null);Dt.append(t),setTimeout(()=>t.remove(),3700)}update(e,t){if(this.el.classList.toggle("hid",this.off||!t&&!!document.querySelector(".full,.cbt")),(this.t+=1)%12)return;let n=z.g,r=Zp(),s=[Math.floor(n.hour*6),n.or,r?.txt,n.team.map(l=>l.uid+l.pv+l.sp+l.lv).join()].join("|");if(s===this.k)return;this.k=s,Jc(n.hour,this.cv);let a=Math.floor(n.hour),o=Math.floor(n.hour%1*6)*10;this.tx.replaceChildren(y("div","",`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")} \xB7 ${Ti[Cn(n.hour)]}`),y("div","gold",n.or+" \u25E6".replace("\u25E6","\xE9c."))),this.obj.replaceChildren(...r?[y("b","",r.nom),r.txt]:[]),this.obj.style.display=r?"":"none",this.tm.replaceChildren(...n.team.map(l=>y("div",l.pv<=0?"dim":"",Q(qi(l.sp,.5,l),{}),Wi(l.pv/Ft(l)))))}};var ke={},bt=(i,e,t,n,r,s,a,o={})=>{ke[i]={id:i,nom:e,cat:t,prix:n,icon:r,col:s,desc:a,...o}};bt("verre","Lanterne de verre","lanternes",60,"lanterne","#a8d8e8","La lanterne du Veilleur d\xE9butant. Accueille un Nimbe qui y consent.",{bonus:()=>1});bt("argent","Lanterne d\u2019argent","lanternes",180,"lanterne","#d0d4e4","Sa flamme est plus douce. Accueil \xD71,6.",{bonus:()=>1.6});bt("or","Lanterne d\u2019or","lanternes",420,"lanterne","#f4c84a","Une flamme qu\u2019on ne quitte pas. Accueil \xD72,3.",{bonus:()=>2.3});bt("heures","Lanterne des heures","lanternes",240,"lanterne","#f09a6a","\xD73,2 si le Cadran est sur l\u2019heure du Nimbe, \xD71 sinon.",{bonus:i=>i.typePhase?3.2:1});bt("eveil","Lanterne d\u2019\xE9veil","lanternes",220,"lanterne","#f8a8c8","\xD73,5 au premier tour, \xD70,9 ensuite.",{bonus:i=>i.tour<=1?3.5:.9});bt("echo","Lanterne-\xE9cho","lanternes",220,"lanterne","#a88af0","\xD72,8 si l\u2019esp\xE8ce figure d\xE9j\xE0 au Luminaire.",{bonus:i=>i.connu?2.8:1});bt("abysse","Lanterne des profondeurs","lanternes",220,"lanterne","#3a8ad0","\xD72,8 sur les Nimbes d\u2019Onde, ou dans les grottes.",{bonus:i=>i.types.includes("onde")||i.dark?2.8:1});bt("felure","Lanterne f\xEAl\xE9e","lanternes",260,"lanterne","#e05a6a","\xD72 de plus sur un Nimbe bris\xE9, \xD70,7 sinon.",{bonus:i=>i.brise?2:.7});bt("astrale","Lanterne astrale","lanternes",0,"lanterne","#ffffff","Contient un \xE9clat du Cadran. Aucun Nimbe n\u2019y r\xE9siste.",{bonus:()=>999});bt("baie","Baie douce","soins",40,"baie","#e85a6a","Rend 30 PV.",{soin:30});bt("nectar","Nectar de ros\xE9e","soins",120,"fiole","#6ad0a0","Rend 80 PV.",{soin:80});bt("elixir","\xC9lixir d\u2019aurore","soins",320,"fiole","#f0a0e0","Rend tous les PV.",{full:!0});bt("infusion","Infusion claire","soins",90,"fiole","#f0d86a","Soigne toutes les alt\xE9rations.",{cure:"tout"});bt("braisette","Braise de vie","soins",260,"gemme","#ff9a4a","Ranime un Nimbe \xE9vanoui avec la moiti\xE9 de ses PV.",{revive:.5});bt("miel","Miel de Ruchelle","soins",150,"baie","#f4b83a","Un d\xE9lice qui renforce le lien.",{lien:25});bt("eclat_sagesse","\xC9clat de sagesse","soins",600,"gemme","#8af0ff","Fait gagner un niveau.",{xp:1});bt("coeur_givre","C\u0153ur de givre","tresors",900,"gemme","#a8ecff","Un froid tr\xE8s ancien. Certains Nimbes de pierre y r\xE9pondent.",{evo:!0});bt("prisme_pur","Prisme pur","tresors",900,"gemme","#ffd0ff","La lumi\xE8re y tourne sans sortir. Certains Nimbes de cristal y r\xE9pondent.",{evo:!0});bt("poussiere","Poussi\xE8re d\u2019heure","tresors",300,"gemme","#f0d890","Du temps en grains. Les marchands en raffolent.");bt("perle","Perle de lune","tresors",700,"gemme","#e8ecff","Tomb\xE9e avec l\u2019ancienne lune. Se vend tr\xE8s bien.");bt("plume_or","Plume d\u2019or","tresors",1500,"plume","#ffd85a","Trop belle pour \xE9crire avec.");bt("luminaire","Le Luminaire","cles",0,"livre","#c89aff","Le registre de tous les Nimbes de Cadrane.");bt("aiguille","L\u2019Aiguille","cles",0,"aiguille","#ffd85a","Un fragment du Grand Cadran. Une fois par combat, tourne l\u2019heure d\u2019un cran.");bt("sceau_seve","Lame de s\xE8ve","cles",0,"cle","#7ad05a","Tranche les ronces qui barrent les chemins.");bt("sceau_roche","Poing de roche","cles",0,"cle","#d0a070","Brise les rochers f\xEAl\xE9s.");bt("sceau_onde","Marche-onde","cles",0,"cle","#5ab0f0","Permet de marcher sur l\u2019eau.");bt("sceau_sable","Voile des sables","cles",0,"cle","#f0c060","Prot\xE8ge des temp\xEAtes et double la course.");bt("sceau_brume","Lanterne de brume","cles",0,"cle","#b0e04a","Dissipe les brumes empoisonn\xE9es et \xE9claire les grottes.");bt("sceau_braise","C\u0153ur ignifug\xE9","cles",0,"cle","#f0603a","Permet de traverser la lave refroidie et d\u2019\xE9teindre les feux.");bt("sceau_givre","Souffle d\u2019hiver","cles",0,"cle","#a0e0ff","La derni\xE8re Heure. Le Grand Cadran s\u2019ouvre \xE0 toi.");var Kh=i=>{let e=nt[i];return .62+.42*Math.log2(1+e.taille)},m1={herbe:"pas_herbe",foret:"pas_herbe",savane:"pas_herbe",reve:"pas_herbe",labour:"pas_herbe",terre:"pas_herbe",boue:"pas_eau",sable:"pas_sable",cendre:"pas_sable",neige:"pas_neige",plancher:"pas_bois",tapis:"pas_herbe"},jc=class{constructor(e){this.hooks=e;this.scene=new rr;this.cam=new sn(22,1.77,1,130);this.focus=30;this.range=13;this.heat=0;this.grp=null;this.p={x:0,z:0,y:0,dir:"s",walk:!1,t:0,sp:null,step:0};this.fol=null;this.trail=[];this.f=new N;this.npcs=[];this.wilds=[];this.chest=new Map;this.obst=new Map;this.lights=[];this.cols=new Map;this.rng=new Hi;this.spawnT=0;this.lightT=0;this.lock=0;this.safe=1.5;this.zoom=1;this.camOff=new N;this.lookAt=null;this.noSpawn=!1;this.mapT=0;this.emotes=[];this.running=!1;this.env=new Ma(this.scene,pe.ombres||1024,18),this.env.sun.castShadow=pe.ombres>0,this.ps=new wa(this.scene,700);for(let t=0;t<6;t++){let n=new Li(16777215,0,8,1.6);this.lights.push(n),this.scene.add(n)}this.lamp=new Li(16764810,0,7.5,1.4),this.scene.add(this.lamp),this.hud=new Kc,this.tip=y("div","tip"),this.tip.style.display="none",this.hud.el.append(this.tip)}async load(e,t,n,r="s"){this.lock++;let s=ba(e);this.wilds.forEach(l=>l.s.dispose()),this.wilds=[],this.npcs.forEach(l=>l.s.dispose()),this.npcs=[],this.emotes.forEach(l=>l.e.remove()),this.emotes=[],this.grp&&(this.scene.remove(this.grp),this.grp.traverse(l=>l.geometry?.dispose())),this.ps.list.length=0,this.m=s;let a=this.grp=new jt;a.add(await Bc(s),await ya(s,s.props),await Hp(s,s.buildings)),this.scene.add(a),this.chest.clear(),this.obst.clear(),this.cols.clear();for(let l of s.props)l.r&&this.addCol(l.x,l.z,l.r);for(let l of s.chests)await this.mkChest(l.id);for(let l of s.obstacles)tn("o_"+l.id)||await this.mkObst(l.id);let o=s.npcs.filter(l=>Vr(l.show));for(let l of o)await this.addNpc(l);this.scene.background=this.env.fog.color,await this.setHero(),this.place(t,n,r),this.reachM=Up(s,t,n,{water:!0,open:!0}),z.g.map=e,z.g.vus[yr[e]??e]=1,this.noSpawn=!1,this.safe=1.2,this.spawnT=0,vn(s.music),this.setAmb(),this.lightT=0;for(let l=0;l<5;l++)this.trySpawn(!0);this.lock--}setAmb(){let e=Cn(z.g.hour),t=this.m;Eo(t.amb?e==="nuit"&&["oiseaux","foret"].includes(t.amb)?"nuit":t.amb:"")}async setHero(){(!this.p.sp||this.p.sp.look!==z.g.look)&&(this.p.sp?.dispose(),this.p.sp=await Sa(z.g.look),this.p.sp.look=z.g.look,this.scene.add(this.p.sp.group)),await this.setFollower()}async setFollower(){let e=z.g.team.find(s=>s.pv>0),t=e&&Ke.creature[e.sp]?e.sp+(e.prisme?"*":""):"";if(this.fol?.sp===t||(this.fol?.s.dispose(),this.fol=null,!e||!t))return;let n=await qc(e.sp),r=Math.min(1.35,Kh(e.sp));n.group.scale.setScalar(r),e.prisme&&(n.u.uHue.value=2.6),this.scene.add(n.group),this.fol={s:n,sp:t,x:this.p.x,z:this.p.z,dir:this.p.dir,walk:!1}}place(e,t,n){let r=this.p;if(r.x=e,r.z=t,r.dir=n,r.y=rn(this.m,e,t),this.trail=[],this.fol){let[s,a]=Ls[Oc[n]];this.fol.x=e+s*.8,this.fol.z=t+a*.8,this.free(this.fol.x,this.fol.z,r.y,.2)||(this.fol.x=e,this.fol.z=t)}this.f.set(e,r.y,t),this.camera(1)}addCol(e,t,n,r){for(let s=Math.floor(t-n-.4);s<=t+n+.4;s++)for(let a=Math.floor(e-n-.4);a<=e+n+.4;a++){let o=s*512+a,l=this.cols.get(o);l||this.cols.set(o,l=[]),l.push({x:e,z:t,r:n,k:r})}}delCol(e){this.cols.forEach((t,n)=>{let r=t.filter(s=>s.k!==e);r.length!==t.length&&this.cols.set(n,r)})}async mkChest(e){let t=this.m.chests.find(a=>a.id===e),n=this.chest.get(e);n?.removeFromParent(),this.chest.delete(e);let r=tn("c_"+e);if(t.hidden)return;let s=await ya(this.m,[{id:r?"coffre_ouvert":"coffre",x:t.x,z:t.z,flip:!1}]);this.grp.add(s),this.chest.set(e,s),n||this.addCol(t.x,t.z,.42,"c"+e)}async mkObst(e){let t=this.m.obstacles.find(r=>r.id===e),n=await ya(this.m,[{id:{ronces:"ronces",rocher_fele:"rocher_fele",feu:"brasero"}[t.kind],x:t.x,z:t.z,s:t.kind==="ronces"?1.15:1}]);this.grp.add(n),this.obst.set(e,n),this.addCol(t.x,t.z,.52,"o"+e)}async addNpc(e){let t=e.creature?await qc(e.creature):await Sa(e.look);e.creature&&t.group.scale.setScalar(e.size??Kh(e.creature)),this.scene.add(t.group);let n={d:e,s:t,x:e.x,z:e.z,hx:e.x,hz:e.z,dir:e.dir??"s",walk:!1,t:Math.random()*9,tx:e.x,tz:e.z,w:1+Math.random()*3,busy:!1};return this.npcs.push(n),this.drawNpc(n),n}async refreshNpcs(){for(let e of[...this.npcs])Vr(e.d.show)||(e.s.dispose(),this.npcs.splice(this.npcs.indexOf(e),1));for(let e of this.m.npcs)Vr(e.show)&&!this.npcs.some(t=>t.d===e)&&await this.addNpc(e)}npc(e){return this.npcs.find(t=>t.d.id===e)}tile(e,t){let n=this.m,r=Math.floor(e),s=Math.floor(t);return r<0||s<0||r>=n.w||s>=n.h?-1:s*n.w+r}free(e,t,n,r=.24,s=Yt("sceau_onde")){for(let[a,o]of[[-r,-r*.8],[r,-r*.8],[-r,r*.8],[r,r*.8]]){let l=this.tile(e+a,t+o);if(l<0||this.m.solid[l]||this.m.water[l]&&!s||Math.abs(rn(this.m,e+a,t+o)-n)>.52)return!1}return!0}hitCol(e,t,n){let r=this.cols.get(Math.floor(t)*512+Math.floor(e));if(r){for(let s of r)if(Math.hypot(e-s.x,t-s.z)<s.r+n)return s}return null}push(e,t,n,r=.24,s,a=!0){let o=e.x+t,l=e.z+n,c=(h,d)=>!this.free(h,d,e.y,r,s);c(o,e.z)&&(o=e.x),c(o,l)&&(l=e.z);for(let h=0;h<2;h++){let d=[...this.cols.get(Math.floor(l)*512+Math.floor(o))??[],...a?this.npcs.filter(f=>f!==e).map(f=>({x:f.x,z:f.z,r:.3})):[]];for(let f of d){let m=o-f.x,v=l-f.z,g=Math.hypot(m,v),p=f.r+r;if(g<p&&g>.001){let S=f.x+m/g*p,b=f.z+v/g*p;c(S,b)?(o=e.x,l=e.z):(o=S,l=b)}}}let u=Math.hypot(o-e.x,l-e.z)>5e-4;return e.x=o,e.z=l,e.y=rn(this.m,o,l),u}update(e){let t=z.g,n=!Cp()&&!this.lock&&Ge.cur===this;this.mapT+=e,n?(t.hour+=e/55,t.time+=e,t.hour>=24&&(t.hour-=24,t.day++),Math.floor(t.hour*4)!==Math.floor((t.hour-e/55)*4)&&this.setAmb(),this.control(e)):this.p.walk=!1;let r=this.p,s=r.sp;if(s){r.t+=e;let a=this.m.water[this.tile(r.x,r.z)],o=r.y+(a?.1:0);s.group.position.set(r.x,o,r.z),Ea(s,r.dir,r.walk,r.t*(this.running?1.35:1)),a&&Math.random()<e*(r.walk?14:4)&&this.ps.add({x:r.x+(Math.random()-.5)*.5,y:o+.04,z:r.z+.1,vx:(Math.random()-.5)*.6,vy:.1,vz:.2,life:.6,size:.09,c:new ye("#e8fbff"),glow:.4})}this.follower(e);for(let a of this.npcs)this.updNpc(a,e,n);z.g.x=this.p.x,z.g.z=this.p.z,z.g.dir=this.p.dir,n&&(this.spawnT-=e,this.spawnT<0&&(this.spawnT=1.1,this.trySpawn(!1)));for(let a of[...this.wilds])this.updWild(a,e,n);this.camera(1-Math.exp(-e*6)),this.lighting(e),Wc(this.ps,this.m.indoor&&!this.m.dark?"":this.m.biome,this.f,this.env.dark,e),this.ps.update(e,.6),this.updEmotes(e),this.hud.update(this,n),this.heat=this.m.biome==="volcan"||this.m.biome==="desert"?1:0}control(e){let t=this.p,{x:n,y:r}=wp();if(Ot.down&&performance.now()-Ot.moved<1e7){let h=Xr(new N(t.x,t.y+.7,t.z),1),d=Ot.x-h.x,f=Ot.y-h.y;if(Math.hypot(d,f)>38){let m=Math.hypot(d,f*1.35);n=d/m,r=f*1.35/m}}let s=Math.hypot(n,r);s>1&&(n/=s,r/=s);let a=Jn("courir")!==pe.course,o=Jn("furtif");this.running=a&&!o;let l=o?1.7:a?Yt("sceau_sable")?7.2:5.7:3.5;if(t.walk=!1,s>.1){t.dir=Yi(n,r);let h=t.x,d=t.z;t.walk=this.push(t,n*l*e,r*l*e)||!0;let f=Math.hypot(t.x-h,t.z-d);if(z.g.stats.pas+=f,t.step+=f,t.step>(a?1.25:.85)){t.step=0;let v=this.tile(t.x,t.z);if(o||de(this.m.water[v]?"pas_eau":m1[Ke.meta.ground[this.m.ground[v]]]??"pas_pierre"),a&&!this.m.indoor)for(let g=0;g<3;g++)this.ps.add({x:t.x+(Math.random()-.5)*.3,y:t.y+.06,z:t.z,vx:-n*.5,vy:.5,vz:0,g:1,life:.4,size:.09,grow:.6,c:new ye("#e8dcc0")});Math.random()<.02&&z.g.team[0]&&(z.g.team[0].lien=Math.min(255,z.g.team[0].lien+1))}let m=this.trail[this.trail.length-1];(!m||Math.hypot(m[0]-t.x,m[1]-t.z)>.12)&&this.trail.push([t.x,t.z])}if(this.safe>0&&(this.safe-=e),this.warps(),this.lock)return;let c=this.target();this.showTip(c);let u=Ot.clicked&&c&&(()=>{let h=Xr(c.p,1);return Math.hypot(Ot.x-h.x,Ot.y-h.y)<70})();Ot.clicked=!1,An("ok")||u?c&&(Ot.down=!1,this.act(c)):An("menu")||An("annuler")?this.hooks.menu():An("carte")&&this.hooks.map()}async exec(e){this.lock++,this.p.walk=!1,this.tip.style.display="none";try{await e()}catch(t){console.error(t)}finally{this.lock--,Uc(),this.safe=Math.max(this.safe,.8)}}warps(){let e=this.p;for(let t of this.m.warps)if(e.x>t.x&&e.x<t.x+t.w&&e.z>t.z&&e.z<t.z+t.d){if(!Vr(t.cond)){t.msg&&this.safe<=0&&this.exec(async()=>{await this.hooks.run("msg:"+t.msg);let[n,r]=Ls[Oc[t.dir??"s"]];this.push(this.p,n*.5,r*.5),this.push(this.p,n*.4,r*.4)});return}this.go(t.to,t.tx,t.tz,t.dir??e.dir,t.sound);return}for(let t of this.m.triggers)if(e.x>t.x&&e.x<t.x+t.w&&e.z>t.z&&e.z<t.z+t.d&&Vr(t.cond)&&!(t.once&&tn(t.once))&&this.safe<=0){this.exec(()=>this.hooks.run(t.run));return}for(let t of this.npcs)if(t.d.trainer&&t.d.sight&&!tn("t_"+t.d.trainer)&&!t.busy){let[n,r]=Ls[t.dir],s=e.x-t.x,a=e.z-t.z,o=s*n+a*r,l=Math.abs(s*r-a*n);if(o>.3&&o<t.d.sight&&l<.7&&Math.abs(e.y-t.s.group.position.y)<.6){t.busy=!0,this.exec(async()=>{this.emote(t,"!"),de("surprise"),await new Promise(c=>setTimeout(c,650)),await this.walkTo(t,e.x-n*1.1,e.z-r*1.1,4),e.dir=Oc[t.dir],await this.hooks.trainer(t),t.busy=!1});return}}}async go(e,t,n,r,s){await this.exec(async()=>{s&&de(s),await Gn(0,380);let a=this.m.name;await this.load(e,t,n,r),this.m.name!==a&&this.hud.place(this.m),this.m.indoor||Vi("auto"),await Rn(0,420)})}walkTo(e,t,n,r=3){return new Promise(s=>{let a=0;e.go=o=>{a+=o;let l=t-e.x,c=n-e.z,u=Math.hypot(l,c);if(u<.08||a>5){e.walk=!1,e.go=null,s();return}e.walk=!0,e.dir=Yi(l,c);let h=Math.min(u,r*o);e.x+=l/u*h,e.z+=c/u*h}})}target(){let e=this.p,[t,n]=Ls[e.dir],r=e.x+t*.7,s=e.z+n*.7,a=null,o=1.05,l=(u,h,d,f,m,v=1.3,g=0)=>{let p=Math.hypot(u-r,h-s)-g;p<o&&Math.abs(rn(this.m,u,h)-e.y)<1.1&&(o=p,a={p:new N(u,rn(this.m,u,h)+v,h),k:d,o:f,txt:m})};for(let u of this.npcs)(u.d.talk||u.d.trainer)&&l(u.x,u.z,"npc",u,u.d.creature?"Approcher":"Parler",1.9*u.s.group.scale.y,this.m.indoor&&e.dir==="n"?.95:0);for(let u of this.m.signs)l(u.x,u.z,"sign",u,"Lire",1.2);for(let u of this.m.chests)tn("c_"+u.id)||l(u.x,u.z,u.hidden?"cache":"chest",u,u.hidden?"?":"Ouvrir",u.hidden?.5:1.1);for(let u of this.m.obstacles)tn("o_"+u.id)||l(u.x,u.z,"obst",u,{ronces:"Trancher",rocher_fele:"Briser",feu:"\xC9teindre"}[u.kind],1.2,.2);for(let u of this.m.beacons)l(u.x,u.z,"beacon",u,"Se reposer",2.6,.5);let c=this.p;return a}showTip(e){if(!e||e.k==="cache"){this.tip.style.display="none",e&&Math.random()<.12&&this.ps.add({x:e.o.x+(Math.random()-.5)*.4,y:e.p.y-.3,z:e.o.z,vx:0,vy:.5,vz:0,life:.7,size:.09,c:new ye("#fff0a0"),glow:2});return}let t=Xr(e.p,Kn);Q(this.tip,{display:"",left:Math.round(t.x)+"px",top:Math.round(t.y)+"px"});let n=e.txt+gr(pe.keys.ok[1]??pe.keys.ok[0]);this.tip._s!==n&&(this.tip._s=n,this.tip.replaceChildren(y("kbd","",gr(pe.keys.ok[1]??pe.keys.ok[0]))," "+e.txt))}act(e){this.exec(async()=>{let t=e.o;switch(e.k){case"npc":{let n=t;n.busy=!0,n.walk=!1,n.d.creature||(n.dir=Yi(this.p.x-n.x,this.p.z-n.z)),this.p.dir=Yi(n.x-this.p.x,n.z-this.p.z),this.drawNpc(n),n.d.trainer&&!tn("t_"+n.d.trainer)?await this.hooks.trainer(n):n.d.talk&&await this.hooks.run(n.d.talk,n),n.busy=!1;break}case"sign":await this.hooks.run("msg:"+t.text);break;case"chest":case"cache":{if(z.g.flags["c_"+t.id]=1,e.k==="chest"){de("coffre"),await this.mkChest(t.id);for(let n=0;n<22;n++)this.ps.add({x:t.x+(Math.random()-.5)*.5,y:e.p.y-.6,z:t.z,vx:(Math.random()-.5)*2,vy:2+Math.random()*2,vz:Math.random(),g:4,life:.9,size:.1,c:new ye("#ffe08a"),glow:1.6})}await this.hooks.run(`objet:${t.item}:${t.n??1}`);break}case"obst":await this.hooks.run("obstacle:"+t.id+":"+t.kind);break;case"beacon":await this.hooks.run("veilleuse:"+t.id+":"+t.x+":"+(t.z+1.3));break}})}async clearObst(e){let t=this.obst.get(e),n=this.m.obstacles.find(a=>a.id===e);z.g.flags["o_"+e]=1;let r=n.kind==="ronces"?["#6a4a6a","#7cc65a","#e85a9a"]:n.kind==="feu"?["#8a7a80","#ffffff","#b0a8b0"]:["#a08a7a","#c4b0a0","#6a5a58"],s=rn(this.m,n.x,n.z);for(let a=0;a<34;a++)this.ps.add({x:n.x+(Math.random()-.5)*.8,y:s+Math.random(),z:n.z,vx:(Math.random()-.5)*5,vy:2+Math.random()*3,vz:(Math.random()-.3)*3,g:11,life:.9,size:.1+Math.random()*.12,c:new ye(r[a%3]),floor:s+.05});t?.removeFromParent(),this.obst.delete(e),this.delCol("o"+e)}drawNpc(e){let t=rn(this.m,e.x,e.z);e.s.group.position.set(e.x,t,e.z),e.d.creature?Xc(e.s,e.dir,e.walk,e.t):(Ea(e.s,e.dir,e.walk,e.t),e.d.look.startsWith("enfant")&&e.s.group.scale.setScalar(1))}updNpc(e,t,n){e.t+=t;let r=e.go;if(r)r(t);else if(e.d.move==="flane"&&n&&!e.busy){if(e.w-=t,e.w<0)if(e.walk)e.walk=!1,e.w=1+Math.random()*4;else{let s=Math.random()*6.28,a=1+Math.random()*1.8;e.tx=e.hx+Math.cos(s)*a,e.tz=e.hz+Math.sin(s)*a,e.walk=!0,e.w=2.4}if(e.walk){let s=e.tx-e.x,a=e.tz-e.z,o=Math.hypot(s,a);if(o<.1||Math.hypot(e.x-this.p.x,e.z-this.p.z)<.65)e.walk=!1,e.w=2;else{e.dir=Yi(s,a);let l={x:e.x,z:e.z,y:rn(this.m,e.x,e.z)};this.push(l,s/o*1.5*t,a/o*1.5*t,.24,!1,!1)||(e.walk=!1,e.w=1),e.x=l.x,e.z=l.z}}}this.drawNpc(e)}follower(e){let t=this.fol,n=this.p;if(!t)return;let[r,s]=this.trail[0]??[t.x,t.z],a=Math.hypot(n.x-t.x,n.z-t.z),o=.95+t.s.group.scale.x*.15;if(t.walk=!1,a>o&&this.trail.length){let h=Math.min(a>4?14:a>o+.5?7:4.5,14)*e;for(;h>0&&this.trail.length&&Math.hypot(n.x-t.x,n.z-t.z)>o;){[r,s]=this.trail[0];let d=Math.hypot(r-t.x,s-t.z);d<=h?(t.x=r,t.z=s,h-=d,this.trail.shift()):(t.dir=Yi(r-t.x,s-t.z),t.x+=(r-t.x)/d*h,t.z+=(s-t.z)/d*h,h=0)}t.walk=!0}else!n.walk&&a>.3&&this.mapT%4<.02&&(t.dir=Yi(n.x-t.x,n.z-t.z));this.trail.length>90&&this.trail.splice(0,40);let l=t.sp.replace("*",""),c=nt[l].anim,u=c==="vol"||c==="flotte"?.35+Math.sin(this.p.t*3)*.07:0;t.s.group.position.set(t.x,rn(this.m,t.x,t.z)+u,t.z),t.s.shadow.position.y=.03-u/t.s.group.scale.y,Xc(t.s,t.dir,t.walk||c==="vol",this.p.t,8)}async trySpawn(e){if(this.noSpawn||!Object.keys(this.m.zones).length||!z.g.team.length||this.wilds.length>=7)return;let t=this.m,n=this.p,r=Cn(z.g.hour);for(let s=0;s<14;s++){let a=Math.random()*6.28,o=(e?5:9)+Math.random()*8,l=Math.floor(n.x+Math.cos(a)*o)+.5,c=Math.floor(n.z+Math.sin(a)*o*.8)+.5,u=this.tile(l,c);if(u<0||!t.zone[u]||!this.reachM[u]||this.hitCol(l,c,.35))continue;let h=!!t.water[u],d=$p(t.zones[t.zone[u]],r,h);if(!d.length)continue;let f=this.rng.weighted(d),m=fr(f.sp,this.rng.int(...f.lv));m.lieu=t.name;let v=await qc(f.sp);if(this.m!==t){v.dispose();return}let g=Kh(f.sp);v.group.scale.setScalar(g),m.prisme&&(v.u.uHue.value=2.6),this.scene.add(v.group);let p=nt[f.sp].comp;v.u.uDis.value=1,this.wilds.push({c:m,s:v,x:l,z:c,y:rn(t,l,c),dir:"s",t:Math.random()*9,mode:p==="dormeur"&&Math.random()<.8?"dort":"calme",tx:l,tz:c,w:Math.random()*3,life:0,spd:1.1+nt[f.sp].base[5]/90,eau:h,hop:0,fled:0});return}}updWild(e,t,n){e.t+=t,e.life+=t;let r=e.s.u.uDis;r.value>0&&(r.value=Math.max(0,r.value-t*1.6));let s=nt[e.c.sp],a=this.p,o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l)||.01,u=Math.abs(a.y-e.y)<.8,h=!1,d=e.spd,f=Jn("furtif"),m=this.running&&a.walk;if(n){if(c>21||e.life>70&&c>11)return this.rmWild(e);let p=(f?1.6:m?6:4)*(e.mode==="dort"?.3:1);u&&this.safe<=0&&c<p&&e.mode!=="fuit"&&(s.comp==="fuyard"||s.comp==="timide"&&(m||c<2.2)?(this.emote(e,"!"),e.w=2.6,e.mode="fuit"):s.comp==="agressif"||s.comp==="r\xF4deur"&&(this.env.dark>.4||c<2.5)?(e.mode!=="chasse"&&(this.emote(e,"!"),hn(e.c.sp),e.w=5),e.mode="chasse"):(s.comp==="curieux"||s.comp==="joueur")&&e.mode==="calme"&&(this.emote(e,s.comp==="curieux"?"?":"\u2665"),e.mode="vient",e.w=4));let S=0,b=0;if(e.w-=t,e.mode==="fuit")S=-o/c,b=-l/c,d=e.spd*1.9,e.w<0&&(e.fled++,e.mode="calme",e.w=2);else if(e.mode==="chasse")S=o/c,b=l/c,d=Math.min(5.2,e.spd*1.75),(e.w<0||c>8)&&(e.mode="calme",e.w=2);else if(e.mode==="vient")c>1.7?(S=o/c,b=l/c):(S=-l/c*.8,b=o/c*.8),e.w<0&&(e.mode="calme",e.w=3);else if(e.mode==="calme"){if(e.w<0&&(e.w=1.5+Math.random()*3,s.comp!=="gardien"||Math.random()<.3)){let P=Math.random()*6.28;e.tx=e.x+Math.cos(P)*2.6,e.tz=e.z+Math.sin(P)*2.2}let M=e.tx-e.x,R=e.tz-e.z,C=Math.hypot(M,R);C>.15&&(S=M/C,b=R/C,d*=.7)}if(S||b){let M=e.x+S*d*t*3,R=e.z+b*d*t*3,C=this.tile(M,R);C>=0&&(this.m.zone[C]||e.mode==="chasse"||e.mode==="vient")&&!!this.m.water[C]===e.eau&&(h=this.push(e,S*d*t,b*d*t,.22,e.eau)),h||(e.tx=e.x,e.tz=e.z,e.mode==="fuit"&&e.w>.5&&(e.w=.5)),e.dir=Yi(S,b)}if(u&&c<.62+e.s.group.scale.x*.16&&this.safe<=0){let[M,R]=Ls[e.dir],C=-(o*M+l*R)/c>.35,[P,T]=Ls[a.dir],x=(o*P+l*T)/c>.5,_=e.mode==="dort"||C&&e.mode!=="chasse"?0:x&&e.mode==="chasse"?1:void 0;this.exec(async()=>{hn(e.c.sp),da(e.c.sp),await this.hooks.battle(e,_),this.rmWild(e)});return}}let v=s.anim,g=v==="vol"||v==="flotte"?.4+Math.sin(e.t*3)*.09:v==="bond"&&h?Math.abs(Math.sin(e.t*9))*.3:0;e.s.group.position.set(e.x,e.y+g+(e.eau?.02:0),e.z),e.s.shadow.position.y=.03-g/e.s.group.scale.y,Xc(e.s,e.dir,(h||v==="vol")&&e.mode!=="dort",e.t,h?7:5),e.mode==="dort"&&e.t%1.8<t&&this.emote(e,"z",1),e.c.prisme&&Math.random()<t*9&&this.ps.add({x:e.x+(Math.random()-.5),y:e.y+Math.random()*1.2,z:e.z+.1,vx:0,vy:.5,vz:0,life:.7,size:.11,c:new ye().setHSL(Math.random(),.9,.8),glow:2})}rmWild(e){let t=this.wilds.indexOf(e);t>=0&&this.wilds.splice(t,1),e.s.dispose()}clearWilds(){[...this.wilds].forEach(e=>this.rmWild(e))}emote(e,t,n=1){let r=y("div","pl",t);Q(r,{position:"absolute",color:t==="!"?"#ff8a6a":t==="\u2665"?"#ff9ac0":"#ffe9b0",transform:"translate(-50%,-100%)",minWidth:"14px",textAlign:"center",display:"none"}),this.hud.el.append(r),this.emotes.push({e:r,t:n,f:()=>{let s=(e.s??e.sp).group;return s.position.clone().add(new N(0,1.75*s.scale.y,0))}})}updEmotes(e){this.emotes=this.emotes.filter(t=>{if(t.t-=e,t.t<=0)return t.e.remove(),!1;let n=Xr(t.f(),Kn);return Q(t.e,{display:"",left:n.x+"px",top:n.y-(1-Math.min(1,t.t*2))*5+"px"}),!0})}camera(e){let t=this.m,n=this.lookAt??this.p,r=(t.indoor?t.dark?28:24:31)*this.zoom,s=39*Math.PI/180,a=this.cam.aspect,o=Math.tan(11*Math.PI/180)*r*a*.97,l=Math.min(o,t.w/2),c=t.indoor&&!t.dark?t.w>o*2?Math.max(l,Math.min(t.w-l,n.x)):t.w/2:Math.max(l,Math.min(t.w-l,n.x)),u=t.indoor&&!t.dark?Math.max(4.5,Math.min(t.h-3,n.z)):Math.max(11,Math.min(t.h-6.5,n.z)),h=rn(t,n.x,n.z);this.f.x+=(c-this.f.x)*e,this.f.z+=(u-this.f.z)*e,this.f.y+=(h-this.f.y)*e*.7;let d=this.f;this.cam.position.set(d.x+this.camOff.x,d.y+.7+Math.sin(s)*r,d.z+Math.cos(s)*r),this.cam.lookAt(d.x+this.camOff.x,d.y+.7,d.z),this.cam.updateMatrixWorld(),this.focus=r,Vt.uPlayer.value.set(this.p.x,this.p.y,this.p.z);let f=new N(this.p.x,this.p.y+.8,this.p.z).project(this.cam);Vt.uPScr.value.copy(f)}lighting(e){let t=this.env,n=this.m,r=this.f,s=new N(Math.round(r.x*4)/4,r.y,Math.round((r.z-1)*4)/4);t.set(z.g.hour,n.biome,s,{indoor:n.indoor,dark:n.dark?Yt("sceau_brume")?n.dark*.45:n.dark:0});let a=n.indoor?n.dark?1:.25:t.dark;if(this.lightT-=e,this.lightT<0){this.lightT=.25;let o=n.lights.map(l=>({l,d:Math.hypot(l.x-this.p.x,(l.z-this.p.z)*1.2)})).filter(l=>l.d<17).sort((l,c)=>l.d-c.d);this.lights.forEach((l,c)=>{let u=o[c]?.l;l.tg=u?u.i*(u.night?a:.35+a*.65):0,u&&(l.position.set(u.x,rn(n,u.x,u.z)+u.y,u.z),l.color.set(u.c),l.distance=u.r,l.fl=u.c===16751178||u.c===16742954)})}for(let o of this.lights)o.intensity+=(o.tg*(o.fl?.85+la(Ge.t*7,o.position.x)*.3:1)-o.intensity)*Math.min(1,e*8+.02);this.lamp.position.set(this.p.x-.2,this.p.y+1.1,this.p.z+.6),this.lamp.intensity=n.indoor&&!n.dark?0:a*(n.dark?11:6.5)*(.93+la(Ge.t*5,1)*.12),Vt.uWind.value=n.biome==="desert"||n.biome==="montagne"?1.7:n.indoor?.2:1,Vt.uFade.value=1}enter(){Wr(this),this.hud.show(!0),vn(this.m.music),this.setAmb(),this.setFollower()}};Tn();xr();Hn();Mi();oi();Br();Rs();Es();oi();Rs();function Qc(i,e,t){let n=en(i),r={...t,typePhase:n.types.some(u=>$t[u].phase===t.phase),types:n.types,lv:i.lv,stat:!!i.st},s=ke[e].bonus(r);if(s>=900)return 1;let a=i.pv/Ft(i),o=i.st==="torpeur"?1.8:i.st==="engourdi"||i.st==="racines"?1.5:i.st?1.3:1,l=t.brise?2.4:1,c=Math.max(.55,1.15-i.lv*.011);return Math.max(.003,Math.min(1,n.capt/255*(1-.72*a)*s*o*l*c*1.25))}function Jp(i,e){if(i>=1)return{ok:!0,shakes:3};let t=Math.pow(i,1/3),n=0;for(;n<3&&e()<t;)n++;return{ok:n===3,shakes:n}}var Ra=10,jh=3,Aa=i=>i>=0?(2+i)/2:2/(2-i),eu=class{constructor(e){this.o=e;this.idx=[0,0];this.left=jh;this.tour=1;this.over=null;this.ev=[];this.seen=new Set;this.caught=null;this.flees=0;this.rng=new Hi(e.seed),this.phase=Ei.indexOf(e.phase),this.idx[0]=Math.max(0,e.team.findIndex(t=>t.pv>0)),this.needle=e.hasNeedle?1:0,this.foeNeedle=e.foeNeedle?1:0,e.foes.forEach(Ih),this.b=[this.mk(e.team[this.idx[0]]),this.mk(e.foes[0])],e.first===0&&(this.b[1].nim=Math.max(1,this.b[1].nim-1),this.b[0].ecl+=2),e.first===1&&(this.b[1].ecl+=2),this.seen.add(this.b[0].c.uid)}get ph(){return Ei[this.phase]}mk(e){let t=en(e).nimbe;return{c:e,st:ai(e),mod:{atk:0,def:0,esp:0,res:0,vit:0,pre:0},ecl:4,nim:t,nimMax:t,bris:0,guard:!1,ebl:0,used:new Set}}snap(){return{b:this.b.map(e=>({uid:e.c.uid,pv:e.c.pv,max:e.st[0],ecl:e.ecl,nim:e.nim,nimMax:e.nimMax,bris:e.bris,st:e.c.st??null})),phase:this.ph,left:this.left}}e(e){this.ev.push({...e,s:this.snap()})}msg(e){this.e({t:"msg",m:e})}nm(e){return je(this.b[e].c)+(e?this.o.wild?" sauvage":" adverse":"")}exalt(e){let t=$t[e].phase;return t?t===this.ph?1:(Ei.indexOf(t)+2)%4===this.phase?-1:0:0}costOf(e){return Math.max(0,e.cost-(e.cost>1&&this.exalt(e.type)>0?1:0))}speed(e){return e.st[5]*Aa(e.mod.vit)*(e.c.st==="engourdi"?.5:1)}setPhase(e,t){if(e=(e+4)%4,e===this.phase){this.left=jh;return}this.phase=e,this.left=jh,this.e({t:"phase",to:this.ph,by:t})}turnNeedle(e){return this.ev=[],this.needle<=0?this.ev:(this.needle--,this.msg("L\u2019Aiguille vibre : l\u2019heure tourne !"),this.setPhase(this.phase+e,0),this.ev)}estimate(e,t,n=!1){let r=this.b[e],s=this.b[1-e];if(!t.pow)return 0;let a=t.cat==="phy",o=a?r.st[1]*Aa(n?Math.max(0,r.mod.atk):r.mod.atk)*(r.c.st==="brulure"?.67:1):r.st[3]*Aa(n?Math.max(0,r.mod.esp):r.mod.esp),l=a?s.st[2]*Aa(n?Math.min(0,s.mod.def):s.mod.def):s.st[4]*Aa(n?Math.min(0,s.mod.res):s.mod.res),c=((2*r.c.lv/5+2)*t.pow*o/l/50+2)*(en(r.c).types.includes(t.type)?1.25:1)*ma(t.type,en(s.c).types),u=this.exalt(t.type);return c*=u>0?1.3:u<0?.85:1,n&&(c*=1.5),s.bris&&(c*=1.5),s.guard&&(c*=.4),c}hurt(e,t){let n=this.b[e],r=Math.min(n.c.pv,Math.max(1,Math.floor(t)));return n.c.pv-=r,r}crack(e,t){let n=this.b[e];n.bris||n.c.pv<=0||t<=0||(n.nim=Math.max(0,n.nim-t),this.e({t:"nimbe",side:e,n:-t}),n.nim===0&&(n.bris=2,n.ecl=Math.max(0,n.ecl-2),this.e({t:"break",side:e}),this.msg(`Le Nimbe de ${this.nm(e)} se brise !`),e===1&&this.b[0].c.bris++))}mod(e,t,n){let r=this.b[e],s=r.mod[t];r.mod[t]=Math.max(-4,Math.min(4,s+n)),r.mod[t]!==s?this.e({t:"mod",side:e,st:t,n}):this.msg("Aucun effet suppl\xE9mentaire.")}give(e,t){let n=this.b[e];if(n.c.pv<=0)return!1;let r=en(n.c).types;return n.c.st||t==="brulure"&&r.includes("braise")||t==="venin"&&(r.includes("venin")||r.includes("rouage"))||t==="engourdi"&&r.includes("foudre")||t==="racines"&&r.includes("seve")||t==="ebloui"&&r.includes("lueur")||t==="torpeur"&&r.includes("songe")?!1:(n.c.st=t,n.c.stN=t==="torpeur"?this.rng.int(1,3):t==="ebloui"?3:0,this.e({t:"status",side:e,st:t}),this.msg({brulure:"est br\xFBl\xE9 !",venin:"est empoisonn\xE9 !",torpeur:"sombre dans la torpeur\u2026",engourdi:"est engourdi !",ebloui:"est \xE9bloui !",racines:"est pris dans les racines !"}[t].replace(/^/,this.nm(e)+" ")),!0)}cure(e){let t=this.b[e];t.c.st&&(t.c.st=null,t.c.stN=0,this.e({t:"status",side:e,st:null}))}healB(e,t){let n=this.b[e],r=Math.min(n.st[0]-n.c.pv,Math.max(1,Math.floor(t)));if(r<=0){this.msg("Les PV sont d\xE9j\xE0 au maximum.");return}n.c.pv+=r,this.e({t:"heal",side:e,n:r})}use(e,t){let n=this.b[e],r=1-e,s=this.b[r],a=Tt[t];if(n.c.pv<=0||this.over)return;if(n.bris){this.msg(`${this.nm(e)} est sonn\xE9 et ne peut agir !`);return}if(n.c.st==="torpeur")if((n.c.stN??0)<=0)this.cure(e),this.msg(`${this.nm(e)} se r\xE9veille !`);else{n.c.stN--,this.e({t:"dot",side:e,st:"torpeur",dmg:0}),this.msg(`${this.nm(e)} dort profond\xE9ment.`);return}if(n.c.st==="engourdi"&&this.rng.chance(.25)){this.e({t:"dot",side:e,st:"engourdi",dmg:0}),this.msg(`${this.nm(e)} est engourdi et ne bouge pas !`);return}if(n.ecl=Math.max(0,n.ecl-this.costOf(a)),n.used.add(t),this.e({t:"move",side:e,id:t}),!(a.cat==="sta"&&!a.eff.some(h=>h.k==="st"||h.k==="mod"&&h.qui==="foe"||h.k==="eclat"&&h.qui==="foe"))){let h=a.acc/100*Aa(n.mod.pre);if(n.c.st==="ebloui"&&(h*=.6),s.bris&&(h=1),!this.rng.chance(h)){this.e({t:"miss",side:r}),this.msg(`${this.nm(e)} rate sa cible !`);return}}let l=0,c=this.exalt(a.type),u=ma(a.type,en(s.c).types);if(a.pow){let h=a.eff.find(m=>m.k==="multi"),d=h?this.rng.int(h.a,h.b):1,f=0;for(let m=0;m<d&&s.c.pv>0;m++){let v=this.rng.chance(a.crit?.3:.06),g=this.hurt(r,this.estimate(e,a,v)*(.88+this.rng.next()*.12));l+=g,f++,this.e({t:"hit",side:r,dmg:g,eff:u,crit:v,brk:s.bris>0})}d>1&&this.msg(`Touch\xE9 ${f} fois !`),u>1.1?this.msg(u>2?"C\u2019est d\xE9vastateur !":"C\u2019est tr\xE8s efficace !"):u<.9&&this.msg("Ce n\u2019est pas tr\xE8s efficace\u2026"),s.c.st==="torpeur"&&s.c.pv>0&&this.rng.chance(.4)&&(this.cure(r),this.msg(`${this.nm(r)} est r\xE9veill\xE9 par le choc !`)),this.crack(r,u>1.1?1+(c>0?1:0):0)}for(let h of a.eff)switch(h.k){case"st":this.rng.chance(h.p)&&s.c.pv>0&&!this.give(r,h.s)&&!a.pow&&this.msg("Cela n\u2019a aucun effet.");break;case"mod":this.rng.chance(h.p??1)&&(h.qui==="soi"?this.mod(e,h.st,h.n):s.c.pv>0&&this.mod(r,h.st,h.n));break;case"soin":{let d=h.v;a.eff.some(f=>f.k==="phasebonus")&&(d*=this.ph==="aube"||this.ph==="zenith"?1.5:.7),this.healB(e,n.st[0]*d);break}case"drain":l>0&&n.c.pv<n.st[0]&&this.healB(e,l*h.v);break;case"recul":if(l>0){let d=this.hurt(e,l*h.v);this.e({t:"hit",side:e,dmg:d,eff:1,crit:!1,brk:!1}),this.msg(`${this.nm(e)} est bless\xE9 par le contrecoup.`)}break;case"cadran":this.setPhase(h.n>=7?{7:0,8:1,10:2,9:3}[h.n]:this.phase+h.n,e);break;case"nimbe":this.crack(r,h.n);break;case"nimbesoi":n.bris||(n.nim=Math.min(n.nimMax,n.nim+h.n),this.e({t:"nimbe",side:e,n:h.n}));break;case"garde":n.guard=!0,this.e({t:"guard",side:e});break;case"eclat":{let d=h.qui==="soi"?n:s;d.ecl=Math.max(0,Math.min(Ra,d.ecl+h.n)),this.msg(h.n>0?`${this.nm(e)} concentre son \xC9clat !`:`${this.nm(r)} perd de l\u2019\xC9clat !`);break}case"purge":this.cure(e);break}}faints(){for(let e of[1,0]){let t=this.b[e];t.c.pv<=0&&!t.gone&&(t.gone=!0,t.c.st=null,this.e({t:"faint",side:e}),this.msg(`${this.nm(e)} s\u2019\xE9vanouit.`),e===1?this.award():t.c.lien=Math.max(0,t.c.lien-3))}}award(){let e=this.b[1].c,t=en(e).xp*e.lv/6*(this.o.wild?1:1.4);for(let n of this.o.team)if(n.pv>0){let r=Math.max(1,Math.floor(t*(this.seen.has(n.uid)?1:.55)*Math.min(1.6,Math.max(.35,(e.lv+6)/(n.lv+6))))),s=xo(n,r);n.uid===this.b[0].c.uid&&(this.b[0].st=ai(n)),this.e({t:"xp",c:n,n:r,ups:s})}this.seen.clear(),this.b[0].c.pv>0&&this.seen.add(this.b[0].c.uid)}swap(e,t){let n=e?this.o.foes:this.o.team;this.b[e].c.pv>0&&this.e({t:"out",side:e}),this.idx[e]=t;let r=this.b[e].ecl;this.b[e]=this.mk(n[t]),this.b[e].ecl=Math.max(3,Math.min(6,r)),e===0?this.seen.add(n[t].uid):this.b[0].c.pv>0&&this.seen.add(this.b[0].c.uid),this.e({t:"in",side:e,c:n[t]})}canSwitch(){return this.b[0].c.st!=="racines"}fleeChance(){return this.o.wild&&!this.o.noflee?Math.min(1,.5+(this.speed(this.b[0])/Math.max(1,this.speed(this.b[1]))-.7)*.6+this.flees*.25):0}turn(e){if(this.ev=[],this.over)return this.ev;let t=this.b[0],n=this.b[1];if(t.guard=n.guard=!1,e.k==="flee"){if(this.rng.chance(this.fleeChance()))return this.msg("Tu t\u2019\xE9clipses sans bruit."),this.end("flee");this.flees++,this.msg("Impossible de fuir !")}if(e.k==="switch"&&this.swap(0,e.i),e.k==="item"){let c=ke[e.id],u=this.o.team[e.i],h=u===this.b[0].c;if(this.e({t:"item",id:e.id}),this.msg(`Tu utilises : ${c.nom}.`),c.revive&&u.pv<=0)u.pv=Math.floor(Ft(u)*c.revive),this.msg(`${je(u)} rouvre les yeux.`);else{if(c.soin||c.full){let d=c.full?9999:c.soin;h?this.healB(0,d):u.pv=Math.min(Ft(u),u.pv+d)}c.cure&&(h?this.cure(0):u.st=null)}}if(e.k==="catch"){let c=Qc(n.c,e.id,{phase:this.ph,tour:this.tour,connu:!!this.o.known?.(n.c.sp),brise:n.bris>0,dark:!!this.o.dark}),u=Jp(c,this.rng.next);if(this.e({t:"catch",id:e.id,ok:u.ok,shakes:u.shakes}),u.ok)return this.caught=n.c,n.c.lanterne=e.id,this.award(),this.end("caught");this.msg(["Oh non ! Il s\u2019est \xE9chapp\xE9 aussit\xF4t.","La flamme vacille\u2026 et s\u2019\xE9teint.","Il y \xE9tait presque !"][u.shakes]??"")}e.k==="focus"&&(t.guard=!0,t.ecl=Math.min(Ra,t.ecl+3),t.bris||(t.nim=Math.min(t.nimMax,t.nim+1)),this.e({t:"focus",side:0}),this.msg(`${this.nm(0)} se recueille.`));let r=this.think();r==="focus"&&(n.guard=!0);let s=e.k==="move"?e.id:null,a=s?Tt[s].prio??0:9,o=r&&r!=="focus"?Tt[r].prio??0:9,l=a!==o?a>o?0:1:this.speed(this.b[0])>=this.speed(n)*(.97+this.rng.next()*.06)?0:1;for(let c of l===0?[0,1]:[1,0])if(this.over||(c===0?s&&this.use(0,s):n.c.pv>0&&(r==="focus"?(n.ecl=Math.min(Ra,n.ecl+3),n.bris||(n.nim=Math.min(n.nimMax,n.nim+1)),this.e({t:"focus",side:1}),this.msg(`${this.nm(1)} se recueille.`)):r&&this.use(1,r)),this.faints(),this.b[0].c.pv<=0||n.c.pv<=0))break;return this.upkeep(),this.ev}upkeep(){for(let e of[0,1]){let t=this.b[e];if(t.c.pv<=0)continue;let n=t.c.st;if(n==="brulure"||n==="racines"||n==="venin"){t.c.stN=(t.c.stN??0)+1;let r=this.hurt(e,t.st[0]*(n==="brulure"?1/14:n==="racines"?1/12:Math.min(5,t.c.stN)/20));this.e({t:"dot",side:e,st:n,dmg:r})}n==="ebloui"&&--t.c.stN<=0&&this.cure(e),t.bris&&--t.bris===0&&(t.nim=t.nimMax,this.e({t:"nimbe",side:e,n:t.nimMax}),this.msg(`Le Nimbe de ${this.nm(e)} se reforme.`)),t.ecl=Math.min(Ra,t.ecl+2+(en(t.c).types.some(r=>$t[r].phase===this.ph)?1:0))}if(this.faints(),--this.left<=0&&this.setPhase(this.phase+1),this.tour++,this.b[1].c.pv<=0){let e=this.o.foes.findIndex(t=>t.pv>0);if(e<0){this.end("win");return}this.swap(1,e)}this.b[0].c.pv<=0&&!this.o.team.some(e=>e.pv>0)&&this.end("lose")}needSwitch(){return!this.over&&this.b[0].c.pv<=0}replace(e){return this.ev=[],this.swap(0,e),this.ev}end(e){return this.over=e,this.e({t:"end",r:e}),this.ev}think(){let e=this.b[1],t=this.b[0],n=this.o.ai??(this.o.wild?0:1);if(e.bris)return e.c.moves[0];if(this.foeNeedle&&n>=2){let a=l=>{let c=this.phase;this.phase=(l+4)%4;let u=Math.max(...e.c.moves.map(h=>this.estimate(1,Tt[h])))-.7*Math.max(...t.c.moves.map(h=>this.estimate(0,Tt[h])));return this.phase=c,u},o=a(this.phase);for(let l of[1,-1])if(a(this.phase+l)>o+e.st[0]*.06){this.foeNeedle--,this.msg(`${this.o.foeName??"L\u2019adversaire"} fait tourner l\u2019heure !`),this.setPhase(this.phase+l,1);break}}let r=e.c.moves.map(a=>Tt[a]).filter(a=>this.costOf(a)<=e.ecl);if(!r.length)return"focus";let s=r.map(a=>{let o=0;if(a.pow){let l=a.eff.find(u=>u.k==="multi"),c=this.estimate(1,a)*(l?(l.a+l.b)/2:1)*a.acc/100;o=Math.min(1.25,c/Math.max(1,t.c.pv))*100,ma(a.type,en(t.c).types)>1.1&&!t.bris&&(o+=t.nim===1?30:8)}for(let l of a.eff)l.k==="st"&&(o+=t.c.st?0:l.p*(e.used.has(a.id)?14:30)),l.k==="soin"&&(o+=e.c.pv<e.st[0]*.45?60:-30),l.k==="mod"&&(o+=e.used.has(a.id)?0:(l.p??1)*11*Math.abs(l.n)),l.k==="eclat"&&(o+=l.qui==="soi"?e.ecl<4?26:-20:6),l.k==="cadran"&&!a.pow&&(o+=e.used.has(a.id)?-10:12),l.k==="garde"&&(o+=e.nim<=1?22:2),l.k==="nimbe"&&(o+=5);return a.cat==="sta"&&e.used.has(a.id)&&(o-=8),o-=this.costOf(a)*1.2,{m:a,w:o}});if(n===0){let a=s.map(o=>({m:o.m,w:Math.max(6,o.w)}));return this.rng.weighted(a).m.id}return s.sort((a,o)=>o.w-a.w),n>=2&&s[0].w<25&&e.ecl<5&&t.c.pv>0&&this.rng.chance(.5)?"focus":(n===1&&s.length>1&&this.rng.chance(.25)?s[1]:s[0]).m.id}};oi();Br();Rs();bi();var Kp={plaine:{g:"herbe",alt:"terre",side:"f_terre",back:[["chene",3],["bouleau",2],["chene2",2],["cerisier",1]],low:[["herbe",6],["herbe2",5],["fleurs",2],["fleurs_b",1],["fleurs_r",1]],mid:[["buisson",3],["rocher2",1]]},foret:{g:"foret",alt:"terre",side:"f_terre",back:[["pin",4],["chene2",3],["chene",2]],low:[["fougere",5],["herbe",3],["petits_champi",2]],mid:[["souche",1],["champignon",1],["buisson",2]]},montagne:{g:"savane",alt:"pierre",side:"f_roche",back:[["pin",3],["rocher",3]],low:[["herbe_seche",5],["fleurs_b",1]],mid:[["rocher2",3],["buisson_sec",1]]},grotte:{g:"grotte",alt:"pierre",side:"f_grotte",back:[["stalagmite",5],["cristaux",1],["rocher",2]],low:[["petits_champi",2]],mid:[["rocher2",2],["cristaux",1],["stalagmite",2]]},desert:{g:"sable",alt:"savane",side:"f_gres",back:[["cactus",2],["rocher_gres",3],["palmier",1]],low:[["herbe_seche",3]],mid:[["cactus2",2],["rocher2",1],["ossements",1]]},lagune:{g:"sable",alt:"galets",side:"f_gres",back:[["palmier",3],["corail",1]],low:[["coquillage",2],["herbe",2]],mid:[["corail",2],["rocher2",1]],lake:!0},marais:{g:"boue",alt:"foret",side:"f_terre",back:[["saule",4],["mort",3]],low:[["herbe_marais",7],["roseaux",3],["petits_champi",1]],mid:[["souche",2],["champignon",1]],lake:!0},volcan:{g:"cendre",alt:"lave",side:"f_basalte",back:[["charbon",3],["rocher_lave",3]],low:[["herbe_cendre",5]],mid:[["rocher_lave",2],["ossements",1]]},neige:{g:"neige",alt:"glace",side:"f_glace",back:[["pin_neige",5],["rocher_neige",1]],low:[["herbe_neige",4]],mid:[["rocher_neige",1],["cristaux",1]]},ruines:{g:"ruine",alt:"laiton",side:"f_mur",back:[["colonne",4],["colonne_brisee",2],["engrenage",2]],low:[["herbe",2]],mid:[["colonne_brisee",1],["engrenage",1]]},reve:{g:"reve",alt:"glace",side:"f_reve",back:[["onirique",5],["cristaux_r",2]],low:[["herbe_reve",7],["fleurs_b",1]],mid:[["cristaux_r",1],["champi_bleu",1]]}},jp=new Map,Qp=i=>{let e=jp.get(i);if(e)return e;let t=Kp[i]??Kp.plaine,n=new Si("arene_"+i,"",i==="grotte"?"ruines":i,34,24,{ground:t.g,side:t.side,seed:31+i.length*7,music:""});n.paint(Gt(Ae(20.5,9.5,3.4,1.9,.3),Ae(12.5,15.6,3.8,2.1,.3)),t.alt),t.lake?n.lake(Gt(Ae(4,7,5,3,.4),Ae(30,5,6,3.4,.4),Ae(27,18,4,2.2,.3)),"galets"):n.level(Gt(St(0,0,34,3),Ae(2,6,5,4,.4),Ae(33,6,5,4,.4)),2);let r=Gt(St(8,12,9,12),St(16,7,10,9),St(11,8,13,16));return n.each(r,s=>{n.m.path[s]=1}),n.scatter(t.back,.55,Gt(St(0,0,34,5),St(0,0,5,13),St(29,0,5,13)),{sep:1,edge:!0,sc:[1,1.35]}).scatter(t.mid,.07,St(3,5,28,12),{gap:1}).scatter(t.low,.8,Gt(St(0,5,9,9),St(25,4,9,14),St(9,5,8,3))),n.each(r,s=>{n.m.path[s]=0}),n.scatter(t.low,.13,St(6,6,22,11)),n.m.props=n.m.props.filter(s=>!(s.z>15.5&&(s.r??0)>.2)),e=n.done(),jp.set(i,e),e};Tn();zi();var em={plaine:["#5c8f6a","#8fb6a0",.25],foret:["#2e5a4a","#5a8a78",.4],montagne:["#6a7290","#a4aec8",1.1],desert:["#c08a58","#e4bc8c",.3],lagune:["#3a7a9a","#7ab4c8",.08],marais:["#4a5a48","#7a8a6a",.25],volcan:["#4a2c38","#7a4448",1],neige:["#8aa4cc","#c4d8ee",.9],ruines:["#5a5272","#8a82a4",.6],reve:["#7a5ac0","#b48ae0",.7]},Io=[["#6a74c8","#f4a8b0","#ffe0b0"],["#3a86d8","#8cc8f0","#e4f4f4"],["#4a3a86","#e0705e","#ffc070"],["#0e1238","#28306e","#4a4c94"]].map(i=>i.map(e=>new ye(e))),tu=class{constructor(e){let t=em[e]??em.plaine;this.u={uTime:Vt.uTime,a:{value:Io[1][0].clone()},b:{value:Io[1][1].clone()},c:{value:Io[1][2].clone()},h1:{value:new ye(t[0])},h2:{value:new ye(t[1])},hh:{value:t[2]},night:{value:0},hour:{value:1},lit:{value:1},warm:{value:0}};let n=new qt({depthWrite:!1,fog:!1,uniforms:this.u,vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u; uniform vec3 a,b,c,h1,h2; uniform float hh,night,hour,lit,uTime,warm;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
void main(){ vec2 g=vec2(420.,150.), p=floor(u*g)/g, q=p*vec2(2.8,1.); float y=clamp((p.y-.2)/.8,0.,1.); float dt=(h(p*g)-.5)*.02; vec3 k=mix(c,b,smoothstep(0.,.32,y+dt)); k=mix(k,a,smoothstep(.22,.95,y+dt));
 float s=h(floor(p*g*.5)); if(s>.9955&&y>.12) k+=night*(.5+.5*sin(uTime*2.+s*900.))*vec3(.9,.95,1.1);
 float an=(hour-1.)*1.05; vec2 sp=vec2(1.4+sin(an)*1.05,.62+cos(an)*.2-.05); vec2 mp=vec2(1.95,.78); float d=length(q-sp); k+=(1.-night)*vec3(1.,.8,.5)*(smoothstep(.35,0.,d)*.35+step(d,.045)*1.4); float e=length(q-mp); float cr=step(e,.055)*step(.048,length(q-mp-vec2(.028,.014))); k+=night*(vec3(.8,.85,1.)*(cr*1.3+smoothstep(.32,0.,e)*.16));
 float cl=fb(vec2(q.x*2.6+uTime*.012,q.y*7.)); float cm=smoothstep(.55,.62,cl)*smoothstep(.1,.35,y)*smoothstep(1.,.6,y); vec3 cc=mix(b*1.12+.12,c*1.08+.1,smoothstep(.55,.78,cl)); k=mix(k,cc,cm*.62);
 float r2=.235+hh*.16*fb(vec2(q.x*2.2+3.,1.))+.02*n(vec2(q.x*30.,2.)); float r1=.205+hh*.09*fb(vec2(q.x*4.+9.,5.))+.018*n(vec2(q.x*46.,7.)); vec3 L=mix(vec3(1.),vec3(.34,.38,.68),night)*mix(vec3(1.),c*1.2,.35); if(p.y<r2)k=mix(h2*L,b,.32); if(p.y<r1)k=mix(h1*L,b,.12); gl_FragColor=vec4(k*lit,1.); }`});this.mesh=new et(new mn(84,30),n),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1}set(e){let t=Math.floor(e)%4,n=(t+1)%4,r=e%1;["a","b","c"].forEach((a,o)=>this.u[a].value.copy(Io[t][o]).lerp(Io[n][o],r));let s=a=>a===3?1:0;this.u.night.value=s(t)*(1-r)+s(n)*r,this.u.hour.value=e}};Tn();Mi();xr();Rs();var Qn=i=>new ye(i),Ce=(i,e)=>i+Math.random()*(e-i),Jr=N,nu=class{constructor(e,t){this.sc=e;this.ps=t;this.light=new Li(16777215,0,16,1.2),e.add(this.light)}glow(e,t,n=60,r=600){return this.light.color.set(t),this.light.position.copy(e).add(new Jr(0,.8,1.2)),wt(r,s=>{this.light.intensity=n*(1-s)*(.85+Math.random()*.3)})}burst(e,t,n,r={}){let s=t.map(Qn);for(let a=0;a<n;a++){let o=Ce(0,6.283),l=Ce(.3,1)*(r.v??5),c=r.r??.2;this.ps.add({x:e.x+Ce(-c,c),y:e.y+Ce(-c,c),z:e.z+Ce(-.1,.3),vx:Math.cos(o)*l,vy:Math.sin(o)*l+(r.up??0),vz:Ce(-1,1)*.8,g:r.g??0,drag:r.drag??1.5,life:Ce(.5,1)*(r.life??.7),size:Ce(.6,1.2)*(r.size??.16),c:s[a%s.length],glow:r.glow??1.5,floor:r.floor,grow:r.grow,stretch:r.stretch})}}stream(e,t,n,r,s={}){let a=n.map(Qn),o=.32;return wt(r,()=>{for(let l=0;l<(s.n??4);l++){let c=t.clone().sub(e),u=s.w??.35;this.ps.add({x:e.x+Ce(-.1,.1),y:e.y+Ce(-.1,.1),z:e.z+.1,vx:c.x/o+Ce(-u,u)*3,vy:c.y/o+Ce(-u,u)*3+(s.arc??0),vz:c.z/o,g:(s.arc??0)*2/o,life:o*Ce(.95,1.1),size:Ce(.6,1.2)*(s.size??.2),c:a[Math.floor(Math.random()*a.length)],glow:s.glow??1.4,grow:s.grow??.8})}})}ring(e,t,n,r,s=500,a=!0){let o=new et(new to(.86,1,28),new $n({color:Qn(t).multiplyScalar(2.2),transparent:!0,depthWrite:!1,side:Xt}));return o.position.copy(e),a&&(o.rotation.x=-Math.PI/2),this.sc.add(o),wt(s,l=>{o.scale.setScalar(n+(r-n)*qr(l)),o.material.opacity=Math.min(1,(1-l)*2)}).then(()=>{o.removeFromParent(),o.geometry.dispose()})}slash(e,t,n,r=2.6,s=220){let a=new et(new mn(1,1),new qt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{k:{value:0},c:{value:Qn(t).multiplyScalar(2.4)}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float k; uniform vec3 c; void main(){ vec2 q=floor(u*vec2(40.,12.))/vec2(40.,12.); float y=abs(q.y-.5-.18*sin(q.x*3.14)); float w=.2*sin(q.x*3.14)*(1.-k*.6); float a=step(y,w)*step(q.x,k*2.2)*step(k*2.-1.,q.x); if(a<.5)discard; gl_FragColor=vec4(mix(c,vec3(3.),step(y,w*.45)),1.); }"}));return a.position.copy(e).add(new Jr(0,0,.5)),a.rotation.z=n,a.scale.set(r,r*.42,1),a.renderOrder=9,this.sc.add(a),wt(s,o=>{a.material.uniforms.k.value=o}).then(()=>{a.removeFromParent(),a.geometry.dispose()})}bolt(e,t,n="#fff27a"){let r=new jt,s=9,a=e.clone();for(let o=1;o<=s;o++){let l=e.clone().lerp(t,o/s).add(o<s?new Jr(Ce(-.4,.4),Ce(-.25,.25),.2):new Jr);for(let[c,u,h]of[[.17,n,0],[.07,"#ffffff",.02]]){let d=l.clone().sub(a),f=new et(new mn(c,d.length()+.06),new $n({color:Qn(u).multiplyScalar(2.6),depthTest:!1}));f.position.copy(a).add(l).multiplyScalar(.5),f.position.z+=h,f.rotation.z=Math.atan2(d.y,d.x)-Math.PI/2,f.renderOrder=9,r.add(f)}a=l}this.sc.add(r),setTimeout(()=>r.removeFromParent(),90)}rise(e,t,n=34,r={}){let s=t.map(Qn);for(let a=0;a<n;a++){let o=Ce(0,6.28),l=r.R??1.1;this.ps.add({x:0,y:e.y-1+Ce(-.1,.3),z:0,vx:0,vy:Ce(1.2,2.6)*(r.v??1),vz:0,life:Ce(.5,1.2),size:Ce(.08,.16)*(r.size??1),c:s[a%s.length],glow:r.glow??1.8,orbit:{x:e.x,z:e.z,r:l*Ce(.6,1),w:4,a:o}})}}async play(e,t,n,r,s,a){let o=$t[r].col,l=s>=90,c=n.y-1.1,u=h=>new Promise(d=>setTimeout(d,h));switch(de(e),e){case"choc":a(),this.burst(n,["#ffffff","#ffe8a0",o],l?40:22,{v:l?8:6,size:.2}),this.ring(n,"#fff4c0",.2,l?2.4:1.6,280,!1),l&&this.ring(n.clone().setY(c+.1),"#ffe0b0",.4,3.4,420),await u(160);break;case"griffe":for(let h of[0,1,2])this.slash(n.clone().add(new Jr((h-1)*.35,(1-h)*.1,0)),h===1?"#ffffff":o,-.9,2.4,230),h===1&&a(),await u(60);this.burst(n,["#ffffff",o],14),await u(120);break;case"feuille":{let h=this.stream(t,n,["#8fe060","#c8f080","#4fae52"],340,{size:.26,glow:.7,w:.7});await u(300),a(),this.burst(n,["#8fe060","#d8ffa0","#5fc05a"],24,{size:.24,glow:.6,g:3}),await h;break}case"racine":for(let h=0;h<9;h++){let d=n.x+(h-4)*.3+Ce(-.1,.1);for(let f=0;f<9;f++)this.ps.add({x:d,y:c,z:n.z+.4,vx:Ce(-.3,.3),vy:3+f*.75,vz:0,g:9,life:.75,size:.24-f*.012,c:Qn(f>6?"#8fe060":["#6a4a3a","#8a6248"][h%2]),glow:0});h===4&&a(),await u(34)}l&&(this.burst(n,["#8fe060","#fff0a0","#6a4a3a"],40,{v:7,g:6,size:.26,glow:.5}),this.ring(n.clone().setY(c+.1),"#a8f070",.4,3.6)),await u(180);break;case"feu":{this.glow(n,"#ff8a3a",90,800);let h=this.stream(t,n,["#fff0a0","#ffb040","#ff6a2a","#d8402a"],l?600:400,{size:.34,n:6,w:.5,grow:1.2});await u(300),a(),this.burst(n,["#fff0a0","#ff8a3a","#ff5a2a"],l?50:26,{up:3,v:4,size:.3}),await h;break}case"eruption":this.glow(n,"#ff5a2a",160,1100);for(let h=0;h<12;h++){for(let d=0;d<8;d++)this.ps.add({x:n.x+Ce(-.7,.7),y:c,z:n.z+Ce(-.2,.5),vx:Ce(-1.4,1.4),vy:Ce(6,12),vz:0,g:14,life:Ce(.7,1.3),size:Ce(.2,.45),c:Qn(["#fff4b0","#ffa030","#ff5a20","#a82a28"][d%4]),glow:2});h===5&&(a(),Fn("#ff9a50",.5,260),this.ring(n.clone().setY(c+.1),"#ffb060",.5,4.5,600)),await u(40)}await u(260);break;case"fumee":await this.stream(t,n,["#6a6070","#8a8090","#4a4454"],420,{size:.5,glow:0,grow:1.4,w:.8}),a(),this.burst(n,["#6a6070","#a098a8","#4a4454"],26,{v:2,size:.5,glow:0,life:1.1,grow:1}),await u(200);break;case"eau":{let h=this.stream(t,n,["#e8ffff","#8ad8ff","#4a9af0","#2a6ad0"],l?650:380,{size:.3,n:7,w:.35,arc:1.6,glow:.8});await u(320),a(),this.burst(n,["#ffffff","#8ad8ff","#4a9af0"],l?56:28,{v:6,up:3,g:13,size:.22,glow:.8,floor:c}),l&&(this.ring(n.clone().setY(c+.1),"#a0e8ff",.5,4,600),this.rise(n,["#e8ffff","#6ac0ff"],40,{R:1.4,size:1.6})),await h;break}case"roche":for(let h=0;h<(l?12:6);h++){let d=n.x+Ce(-.9,.9),f=n.z+Ce(-.2,.6);for(let m=0;m<5;m++)this.ps.add({x:d+Ce(-.16,.16),y:n.y+4.5+Ce(-.16,.16),z:f,vx:0,vy:-10,vz:0,g:12,life:.5,size:Ce(.28,.5),c:Qn(["#a08a78","#c8b09a","#6e5c54"][m%3]),glow:0,floor:c+.1});h===2&&setTimeout(()=>{a(),this.ring(n.clone().setY(c+.1),"#e8d0b0",.4,l?4.4:2.4,420),this.burst(n.clone().setY(c+.2),["#c8b8a0","#a89888"],22,{v:3.5,size:.34,glow:0,grow:1})},260),await u(l?55:70)}await u(280);break;case"vent":for(let h=0;h<(l?6:3);h++)this.slash(n.clone().add(new Jr(Ce(-.3,.3),Ce(-.4,.4),0)),h%2?"#e8fffa":o,Ce(-.7,.7),Ce(2.4,3.6),260),this.burst(n,["#ffffff","#b8f0e4"],9,{v:5,stretch:.4,size:.24}),h===1&&a(),await u(75);l&&this.rise(n,["#ffffff","#a8f0e0"],60,{R:1.8,v:1.9,size:1.7}),await u(150);break;case"foudre":this.glow(n,"#ffe86a",150,700);for(let h=0;h<(l?6:3);h++)this.bolt(l?new Jr(n.x+Ce(-1.2,1.2),n.y+6,n.z):t,n),h===1&&(a(),Fn("#fff8c0",l?.6:.3,160)),this.burst(n,["#ffffff","#fff27a"],10,{v:7,size:.14,glow:2.4}),await u(75);await u(100);break;case"glace":{let h=this.stream(t,n,["#ffffff","#c8f4ff","#7ac8f4"],360,{size:.24,w:.5});await u(300),a();for(let d=0;d<(l?34:16);d++)this.ps.add({x:n.x+Ce(-1,1),y:c+Ce(0,.2),z:n.z+Ce(0,.5),vx:0,vy:Ce(1,4),vz:0,drag:5,life:Ce(.6,1),size:Ce(.16,.34),stretch:2.6,c:Qn(["#ffffff","#a8e8ff","#6ab8f0"][d%3]),glow:1.2});this.burst(n,["#ffffff","#c8f4ff"],24,{v:5,size:.15}),this.glow(n,"#a8e8ff",60,500),await h,await u(140);break}case"poison":{let h=this.stream(t,n,["#c86ae0","#8a3ab0","#b8e04a"],360,{size:.34,arc:2,glow:.7});await u(310),a();for(let d=0;d<(l?40:22);d++)this.ps.add({x:n.x+Ce(-.8,.8),y:c+Ce(0,.6),z:n.z+Ce(0,.5),vx:0,vy:Ce(.7,2),vz:0,sway:.8,life:Ce(.6,1.2),size:Ce(.14,.32),c:Qn(["#d88af0","#8a3ab0","#c0e85a"][d%3]),glow:.9});await h,await u(160);break}case"reve":this.glow(n,"#e08af0",60,900);for(let h=0;h<3;h++)this.ring(n,h%2?"#f0b8ff":"#a89aff",2.4,.3,420,!1),await u(110);a(),this.burst(n,["#ffd8ff","#e08af0","#a89aff"],34,{v:3.4,life:1,size:.2,glow:2}),await u(200);break;case"ombre":{this.glow(n,"#7a4ad0",50,700);for(let h=0;h<34;h++){let d=Ce(0,6.28);this.ps.add({x:n.x+Math.cos(d)*2.2,y:n.y+Math.sin(d)*1.7,z:n.z+.3,vx:-Math.cos(d)*6,vy:-Math.sin(d)*4.6,vz:0,life:.36,size:.32,c:Qn(["#2a1a4a","#5a3a9a","#8a5ae0"][h%3]),glow:h%3===2?1:0})}await u(320),a(),this.slash(n,"#a87aff",.6,3,240),this.slash(n,"#5a3a9a",-.7,3,240),this.burst(n,["#1a1030","#5a3a9a","#b08aff"],l?50:26,{v:6,size:.28,glow:.6}),await u(200);break}case"lumiere":this.glow(n,"#ffeeb0",l?190:100,900);for(let h=0;h<40;h++)this.ps.add({x:n.x+Ce(-.5,.5)*(l?2:1),y:n.y+5.5,z:n.z+.3,vx:0,vy:-16,vz:0,life:.42,size:.16,stretch:6,c:Qn(["#ffffff","#fff0a0","#ffd85a"][h%3]),glow:2});await u(300),a(),l&&Fn("#fff8d8",.55,300),this.burst(n,["#ffffff","#ffe88a"],34,{v:5,size:.18,glow:2.2}),this.ring(n.clone().setY(c+.1),"#fff0a0",.4,3,500),await u(180);break;case"metal":a(),this.slash(n,"#ffe8b8",.8,2.6,200),this.burst(n,["#ffffff","#ffd080","#d8a060"],l?50:26,{v:8,g:12,size:.15,glow:2.4,floor:c}),l&&(this.ring(n.clone().setY(c+.1),"#ffd080",.4,4),Fn("#fff0d0",.35,200)),await u(220);break;case"cadran":for(let h=0;h<12;h++){let d=h/12*6.28;this.burst(n.clone().add(new Jr(Math.sin(d)*1.6,Math.cos(d)*1.6,.2)),["#ffe28a","#ffffff"],5,{v:.8,size:.2,life:.8}),await u(28)}a(),this.ring(n,"#ffe28a",1.8,.1,300,!1),Fn("#e8d8ff",.4,260),await u(200);break;case"garde":this.ring(t,"#bfe8ff",.4,1.7,460,!1),this.rise(t,["#bfe8ff","#ffffff",o],30),await u(420),a();break;case"soin":this.glow(t,"#8af0a0",50,900),this.rise(t,["#a8ffb0","#ffffff","#ffe8a0"],46),await u(520),a();break;default:this.glow(t,o,50,700),this.rise(t,[o,"#ffffff","#ffe28a"],44,{v:1.5}),this.ring(t.clone().setY(t.y-1),o,.4,2.2,520),await u(460),a()}}};zi();_i();ci();ci();Hn();Mi();var Mr=null,g1=()=>{Mr&&(st(Mr.l),Mr=null)};function Et(i,e,t,n=!1){return Mr&&(st(Mr.l),Mr=null),new Promise(r=>{let s=y("div","tx"),a=y("div","nx"),o=y("div","dlg fr"+(t?" por":""),t?y("div","po",t[0]==="*"?Q(Un(t.slice(1),.68),{left:"-2px"}):Gh(t)):null,i?y("div","nm pl",i):null,s,a);a.style.display="none";let l=0,c=performance.now(),u=!1,h=[38,24,14,0][pe.texte],d=()=>{l=e.length,s.textContent=e,u=!0,a.style.display=n?"none":"",n&&f()},f=()=>{v===Mr?.l&&(n||(st(v),Mr=null),r())},m=()=>{u?n||(de("curseur"),f()):d()},v=Mt(y("div","lay",o),{key:g=>((g==="ok"||g==="annuler")&&m(),!0),tick:()=>{if(u)return;if(!h)return d();let g=Math.min(e.length,Math.floor((performance.now()-c)/h));g>l&&(g%3===0&&de("texte"),l=g,s.textContent=e.slice(0,l),l>=e.length&&d())}});Mr={l:v,box:o},o.classList.add("ui-hit"),o.addEventListener("click",m)})}async function Ca(i,e,t,n,r){await Et(i,e,n,!0);let s=await Kr(t,r);return g1(),s}function Kr(i,e){return new Promise(t=>{let n=s=>{st(r),t(s)},r=Mt(y("div","lay",y("div","cho fr col",i.map(([s,a])=>xt(s,()=>n(a))))),{cancel:e!==void 0?()=>n(e):void 0})})}var Ai=(i,e="Oui",t="Non")=>Ca(null,i,[[e,!0],[t,!1]],void 0,!1);vr();ci();Hn();oi();bi();Br();Rs();Mi();vr();_i();xr();oi();Br();Hn();ci();xr();Mi();bi();vr();var tm=i=>{let e=Tt[i];return y("div","row",jn(e.type),y("span","g1",e.nom),y("span","dim",e.pow?"P."+e.pow:"\u2014".replace("\u2014","-")),y("span","",e.cost+" \xE9."))};async function Lo(i,e){for(let t of e){let n=Tt[t];if(i.moves.includes(t))continue;if(i.moves.length<4){i.moves.push(t),de("objet"),await Et(null,`${je(i)} apprend ${n.nom} !`);continue}await Et(null,`${je(i)} pourrait apprendre ${n.nom}, mais il conna\xEEt d\xE9j\xE0 quatre capacit\xE9s.`);let r=await new Promise(s=>{let a=y("div","",""),o=u=>{st(c),s(u)},l=u=>()=>{a.textContent=Tt[u].desc},c=Mt(y("div","lay",Q(y("div","fr col",y("div","gold","Quelle capacit\xE9 remplacer ?"),Q(y("div","pl",tm(t),y("div","dim",n.desc)),{}),i.moves.map((u,h)=>xt(tm(u),()=>o(h),{focus:l(u)})),xt("Ne rien changer",()=>o(-1),{focus:()=>{a.textContent="Garder les capacit\xE9s actuelles."}}),Q(a,{height:"26px"})),{position:"absolute",left:"50%",top:"50px",width:"280px",marginLeft:"-140px",paddingLeft:"12px"})),{cancel:()=>o(-1)})});if(r>=0){let s=Tt[i.moves[r]].nom;i.moves[r]=t,de("objet"),await Et(null,`${je(i)} oublie ${s} et apprend ${n.nom} !`)}}}async function iu(i,e){let t=va(),n=je(i);vn("evolution");let r=Un(i.sp,1.5,{prisme:i.prisme,anim:!1}),s=Un(e,1.5,{prisme:i.prisme,anim:!1}),a=document.createElement("canvas");a.width=320,a.height=180,Q(a,{position:"absolute",inset:"0",width:"100%",height:"100%",imageRendering:"pixelated"});let o=y("div","pl c",""),l=y("div","full",a,r,s,Q(o,{position:"absolute",left:"50%",bottom:"22px",width:"320px",marginLeft:"-160px",padding:"3px"}));for(let b of[r,s])Q(b,{position:"absolute",left:"50%",top:"50%",marginLeft:"-96px",marginTop:"-116px"});s.style.opacity="0",Dt.append(l),Rn(2,10);let c=!0,u=0,h=0,d=a.getContext("2d"),f=[],m=()=>{if(c){h++,d.clearRect(0,0,320,180);for(let b=0;b<14;b++){let M=b/14*6.283+h*.006;d.fillStyle=b%2?"#e8b85a":"#a88af0",d.globalAlpha=.1+u*.2,d.beginPath(),d.moveTo(160,80),d.lineTo(160+Math.cos(M)*260,80+Math.sin(M)*260),d.lineTo(160+Math.cos(M+.2)*260,80+Math.sin(M+.2)*260),d.fill()}if(d.globalAlpha=1,Math.random()<.3+u){let b=Math.random()*6.283;f.push([160+Math.cos(b)*130,80+Math.sin(b)*100,b,1])}for(let b of f)b[0]+=(160-b[0])*.03*(1+u*2),b[1]+=(80-b[1])*.03*(1+u*2),b[3]-=.014,d.fillStyle=b[2]%1>.5?"#fff0b0":"#c8b0ff",d.globalAlpha=Math.max(0,b[3]),d.fillRect(b[0]|0,b[1]|0,2,2);for(d.globalAlpha=1;f.length&&f[0][3]<=0;)f.shift();requestAnimationFrame(m)}};m(),o.textContent=`Le Nimbe de ${n} se met \xE0 tourner\u2026`,hn(i.sp),await Nt(1500),An("annuler");let v=!1,g="brightness(0) invert(1) drop-shadow(0 0 5px #ffe28a)";await wt(700,b=>{r.style.filter=`brightness(${1+b*6})`}),r.style.filter=s.style.filter=g;let p=performance.now(),S=!1;for(;performance.now()-p<4200;)if(u=(performance.now()-p)/4200,S=!S,r.style.opacity=S?"0":"1",s.style.opacity=S?"1":"0",de("tic"),await Nt(420-u*370),An("annuler")){v=!0;break}if(v)r.style.opacity="1",s.style.opacity="0",r.style.filter="",o.textContent=`${n} s\u2019est interrompu. Il r\xE9essaiera plus tard.`,await Nt(1400);else{r.style.opacity="0",s.style.opacity="1",de("evolue"),s.style.filter=i.prisme?"hue-rotate(150deg) saturate(1.2)":"",s.animate([{filter:"brightness(8)",transform:"scale(1.25)"},{filter:"brightness(1)",transform:"none"}],700),Fn("#fff",1,500);let b=ai(i),M=Lh(i,e);z.g.dex[e]??={vu:1,pris:0},z.g.dex[e].pris++,u=.3;let R=ai(i);o.replaceChildren(y("div","gold",`${n} \xE9volue en ${e} !`),y("div","dim",Ts.map((P,T)=>`${P} ${R[T]-b[T]>=0?"+":""}${R[T]-b[T]}`).join("  "))),await Nt(500),hn(e);let C=Un(e,1.5,{prisme:i.prisme});Q(C,{position:"absolute",left:"50%",top:"50%",marginLeft:"-96px",marginTop:"-116px"}),s.replaceWith(C),await new Promise(P=>{let T=performance.now(),x=()=>performance.now()-T>900&&(An("ok")||performance.now()-T>6e3)?P():void requestAnimationFrame(x);x()}),await Lo(i,M)}c=!1,await Gn(2,250),l.remove(),vn(t)}var ei=(...i)=>y("div","hint",i.map(([e,t],n)=>[n?"   ":"",y("kbd","",gr(pe.keys[e]?.[0]??e))," "+t])),We=(i,e,t,n,r,s={})=>Q(i,{position:"absolute",left:typeof e=="number"?e+"px":e,top:typeof t=="number"?t+"px":t,...n===void 0?{}:{width:typeof n=="number"?n+"px":n},...r===void 0?{}:{height:typeof r=="number"?r+"px":r},...s}),Ri=(i,...e)=>{let t=We(y("div","",y("div","ttl",i),...e),"50%","50%",640,360,{marginLeft:"-320px",marginTop:"-180px"});return y("div","full",t)},im=i=>{let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i/2-2;for(let r=0;r<i;r++)for(let s=0;s<i;s++){let a=s-i/2+.5,o=r-i/2+.5,l=Math.hypot(a,o),c=Math.atan2(o,a),u="";Math.abs(l-n)<.9?u="#e8b85a":Math.abs(l-n+7)<.5?u="#6a5aa8":l<n-1&&l>n-6&&Math.abs((c/6.2832*48+48.5)%1-.5)<.09?u="#a88a5a":l<n-7&&(u=`rgba(120,100,200,${.05+.3*(1-l/n)})`),u&&(t.fillStyle=u,t.fillRect(s,r,1,1))}return e.className="px",e},rm=i=>[i.lv&&`niveau ${i.lv}`,i.phase&&`\xE0 l\u2019heure : ${Ti[i.phase]}`,i.item&&`avec : ${ke[i.item].nom}`,i.lien&&"gr\xE2ce \xE0 un lien tr\xE8s fort",i.bris&&`apr\xE8s ${i.bris} Nimbes bris\xE9s`,i.lieu&&"dans un lieu particulier"].filter(Boolean).join(", ");function Qh(i,e){return new Promise(t=>{let n=0,r=y("div",""),s=Ri("Fiche",r,ei(["gauche","/ "+gr(pe.keys.droite[0])+" Nimbe"],["haut","/ "+gr(pe.keys.bas[0])+" Page"],["annuler","Retour"])),a=()=>{let l=i[e],c=en(l),u=ai(l),h=yi(l.lv+1),d=yi(l.lv),[f,m,v]=ca[l.tp];kt(r,We(Q(im(210),{}),22,54),We(Un(l.sp,1.5,{prisme:l.prisme}),31,58),We(y("div","c",y("div","big",je(l)),y("div","row",{0:""}[0]??"",l.surnom?y("span","dim",l.sp):null)),22,268,210),We(Q(y("div","row",c.types.map(jn),y("span","gold","Niveau "+l.lv),l.prisme?y("span","gold","\u2022 Prismatique"):null,Ao(l.st)),{justifyContent:"center"}),22,292,210),We(y("div","c dim",`N\xB0${String(c.id).padStart(3,"0")} \xB7 ${c.rar} \xB7 ${e+1}/${i.length}`),22,307,210),We(y("div","fr",n===0?[y("div","gold","Caract\xE9ristiques"),y("div","col",Ts.map((g,p)=>y("div","row",Q(y("span",p&&m!==v?p===m?"gold":p===v?"dim":"":"",g),{width:"72px"}),Q(y("span","r wh",p?u[p]:`${l.pv}/${u[0]}`),{width:"48px"}),Q(y("div","g1",Wi(c.base[p]/150)),{})))),y("hr",""),y("div","row",y("span","g1","Exp\xE9rience"),l.lv>=dr?"Niveau maximal":`encore ${h-l.xp}`),Wi(l.lv>=dr?1:(l.xp-d)/(h-d),!0),y("div","row",y("span","g1","Nimbe"),y("span","gold","\u2022".repeat(c.nimbe)+` (${c.nimbe})`)),y("div","row",y("span","g1","Heure"),[...new Set(c.types.map(g=>$t[g].phase).filter(Boolean))].map(g=>Q(y("span","",Ti[g]),{color:_r[g]}))),y("div","row",y("span","g1","Signe de naissance"),f),y("div","row",y("span","g1","Lien"),Q(y("div","",Wi(l.lien/255)),{width:"80px"}),l.lien>200?"Ind\xE9fectible":l.lien>130?"Profond":l.lien>70?"Confiant":"Naissant")]:n===1?[y("div","gold","Capacit\xE9s"),l.moves.map(g=>{let p=Tt[g];return Q(y("div","pl",y("div","row",jn(p.type),y("span","g1 wh",p.nom),y("span","dim",{phy:"Phys.",spe:"Sp\xE9.",sta:"Soutien"}[p.cat]),p.pow?"P."+p.pow:"",y("span","gold",p.cost+" \xE9.")),y("div","dim",p.desc)),{marginBottom:"1px"})}),y("div","dim",(()=>{let g=c.learn.find(p=>p[0]>l.lv);return g?`Prochaine capacit\xE9 : ${Tt[g[1]].nom}, niveau ${g[0]}.`:"A tout appris."})())]:[y("div","gold","M\xE9moire"),y("div","",c.desc),y("br"),y("div","kv",y("span","dim","Habitat"),c.hab,y("span","dim","Caract\xE8re"),c.comp,y("span","dim","Taille"),`${c.taille.toString().replace(".",",")} m \xB7 ${c.poids.toString().replace(".",",")} kg`,y("span","dim","Rencontre"),l.lieu||"un matin d\u2019enfance",y("span","dim","Accueilli dans"),ke[l.lanterne]?.nom??"Lanterne",y("span","dim","Nimbes bris\xE9s"),l.bris,y("span","dim","\xC9volution"),c.evo.length?c.evo.map(g=>y("div","",(z.g.dex[g.to]?.vu?g.to:"???")+" : "+rm(g.c))):"Forme accomplie")]),254,42,370,290),We(y("div","row",["Profil","Capacit\xE9s","M\xE9moire"].map((g,p)=>y("span","bt nocur"+(p===n?" sel":""),g))),400,14))};a(),hn(i[e].sp);let o=Mt(s,{cancel:()=>{st(o),t()},key:l=>l==="gauche"||l==="droite"?(e=(e+(l==="droite"?1:i.length-1))%i.length,de("curseur"),a(),hn(i[e].sp),!0):l==="bas"||l==="haut"?(n=(n+(l==="bas"?1:2))%3,de("curseur"),a(),!0):l==="ok"?(n=(n+1)%3,de("curseur"),a(),!0):!1});r.classList.add("ui-hit"),r.addEventListener("click",l=>{l.target.textContent&&["Profil","Capacit\xE9s","M\xE9moire"].includes(l.target.textContent)&&(n=["Profil","Capacit\xE9s","M\xE9moire"].indexOf(l.target.textContent),a())})})}var su=(i,e=!1,t=280)=>Q(y("div","bt card"+(e?" off":""),y("div","row",Q(y("div","",qi(i.sp,.5,i)),{width:"34px"}),y("div","g1",y("div","row",y("span","g1 wh",je(i)),Ao(i.pv<=0?null:i.st),i.pv<=0?y("span","stt","K.O."):null,y("span","gold","N."+i.lv)),Wi(i.pv/Ft(i)),y("div","row",en(i).types.map(jn),y("span","g1"),`${i.pv}/${Ft(i)}`)))),{width:t+"px",padding:"1px 3px"});function Do(i,e,t=!1){return new Promise(n=>{let r=a=>{st(s),n(a)},s=Mt(y("div","full",We(y("div","col",y("div","big gold",i),z.g.team.map((a,o)=>Vn(su(a,!e(a),300),()=>e(a)&&r(o)))),"50%","50%",300,void 0,{transform:"translate(-50%,-50%)"}),ei(["ok","Choisir"],...t?[]:[["annuler","Retour"]])),{cancel:t?void 0:()=>r(null)})})}var v1={lanternes:"Lanternes",soins:"Rem\xE8des",tresors:"Tr\xE9sors",cles:"Objets cl\xE9s"};function sm(i,e=!1,t){return au(i,e,t)}function au(i,e,t,n){return new Promise(r=>{let s=0,a=y("div","col scr"),o=y("div",""),l=y("div","row"),c=f=>{st(d),r(f)},u=f=>e?ke[f].cat==="lanternes"||!!(ke[f].soin||ke[f].full||ke[f].cure||ke[f].revive):!0,h=()=>{kt(l,...i.map((m,v)=>{let g=y("span","bt nocur ui-hit"+(v===s?" sel":""),v1[m]);return g.onclick=()=>{s=v,h(),nn(d)},g}));let f=Object.keys(ke).filter(m=>Yt(m)&&ke[m].cat===i[s]&&u(m));kt(a,...f.map(m=>{let v=ke[m];return Vn(Q(y("div","bt",y("div","row",li(m),y("span","g1 wh",v.nom),v.cat==="cles"?null:y("span","gold","\xD7"+z.g.bag[m]))),{padding:"0 4px"}),async()=>{if(e)return c(m);n?await n(m):await x1(m),h(),nn(d)},()=>kt(o,Q(y("div","",li(m,4)),{height:"104px",paddingLeft:"52px"}),y("div","gold big",v.nom),y("div","",v.desc),y("br"),t&&v.cat==="lanternes"?y("div","gold",t(m)):null,n&&v.prix?y("div","gold",`Se vend ${Math.floor(v.prix/2)} \xE9clats.`):null))}),...f.length?[]:[y("div","dim","Rien ici pour l\u2019instant.")]),f.length||kt(o)},d=Mt(Ri(n?"Vendre":"Sac",We(l,250,14),We(y("div","fr",Q(a,{height:"270px",paddingLeft:"12px"})),14,42,340,290),We(y("div","fr",o),364,42,262,290),We(y("div","gold",z.g.or+" \xE9clats"),540,16),ei(["gauche","/ "+gr(pe.keys.droite[0])+" Rubrique"],["ok",e?"Choisir":n?"Vendre":"Utiliser"],["annuler","Retour"])),{cancel:()=>c(null),key:f=>f==="gauche"||f==="droite"?(s=(s+(f==="droite"?1:i.length-1))%i.length,de("curseur"),h(),nn(d),!0):!1});h(),nn(d)})}async function x1(i){let e=ke[i];if(e.cat==="cles"){await Et(null,e.desc);return}if(e.cat==="lanternes"){await Et(null,"Les lanternes s\u2019utilisent pendant un combat, face \xE0 un Nimbe sauvage.");return}if(e.cat==="tresors"&&!e.evo){await Et(null,"Un marchand saura l\u2019appr\xE9cier \xE0 sa juste valeur.");return}let t=s=>e.evo?!!ua(s,{phase:Cn(z.g.hour),item:i,lieu:z.g.map}):e.revive?s.pv<=0:e.xp?s.lv<dr:e.lien?s.lien<255:s.pv>0&&(e.cure?!!s.st:s.pv<Ft(s)),n=await Do(e.nom,t);if(n===null)return;let r=z.g.team[n];if(mr(i),e.evo){await iu(r,ua(r,{phase:Cn(z.g.hour),item:i,lieu:z.g.map})),Ge.post.final.uniforms.wipe.value=0;return}if(de("soin"),e.revive)r.pv=Math.floor(Ft(r)*e.revive),At(`${je(r)} rouvre les yeux.`);else if(e.xp){let s=xo(r,yi(r.lv+1)-r.xp);de("niveau"),At(`${je(r)} atteint le niveau ${r.lv} !`);for(let a of s)await Lo(r,a.learn)}else e.lien?(r.lien=Math.min(255,r.lien+e.lien),At(`${je(r)} se blottit contre toi.`)):e.cure?(r.st=null,At(`${je(r)} va mieux.`)):(r.pv=Math.min(Ft(r),r.pv+(e.full?9999:e.soin)),At(`${je(r)} reprend des forces.`))}function b1(){return new Promise(i=>{let e=-1,t=y("div","col"),n=y("div",""),r=o=>{kt(n,We(im(200),40,24),We(Un(o.sp,1.5,{prisme:o.prisme}),44,24),We(y("div","c big",je(o)),0,234,280))},s=()=>{kt(t,...z.g.team.map((o,l)=>{let c=su(o);return e===l&&(c.style.outline="1px solid #ffd97a"),Vn(c,async()=>{if(e>=0){let h=z.g.team;[h[e],h[l]]=[h[l],h[e]],e=-1,s(),nn(a);return}let u=await Kr([["Voir la fiche","f"],["D\xE9placer","d"],["Surnommer","s"],["Donner un rem\xE8de","r"],["Retour",""]],"");if(u==="f"&&await Qh(z.g.team,l),u==="d"&&(e=l),u==="s"){let h=await Pa("Nouveau surnom",je(o),12);h!==null&&(o.surnom=h.trim()&&h.trim()!==o.sp?h.trim():void 0)}if(u==="r"){let h=await au(["soins"],!0);if(h){let d=ke[h];(d.revive?o.pv<=0:o.pv>0&&(d.cure?!!o.st:o.pv<Ft(o)))?(mr(h),de("soin"),d.revive?o.pv=Math.floor(Ft(o)*d.revive):d.cure?o.st=null:o.pv=Math.min(Ft(o),o.pv+(d.full?9999:d.soin))):At("Cela n\u2019aurait aucun effet.")}}s(),nn(a)},()=>r(o))}),...Array.from({length:yo-z.g.team.length},()=>Q(y("div","cr dim c","Place libre"),{width:"280px",height:"40px",paddingTop:"10px"})))},a=Mt(Ri("\xC9quipe",We(t,34,46),We(n,340,40,280,280),ei(["ok","Actions"],["annuler","Retour"])),{cancel:()=>{if(e>=0){e=-1,s(),nn(a);return}st(a),i()}});s(),nn(a)})}function Pa(i,e,t=10){return new Promise(n=>{let r=document.createElement("input");r.maxLength=t,r.value=e;let s=o=>{r.blur(),st(a),n(o)},a=Mt(y("div","full",We(y("div","fr col",y("div","gold",i),r,y("div","row",xt("Valider",()=>s(r.value)),y("span","g1"),xt("Annuler",()=>s(null)))),"50%","40%",170,void 0,{marginLeft:"-85px",paddingLeft:"6px"})),{cancel:()=>s(null)});setTimeout(()=>{r.focus(),r.select()},30)})}function am(){return new Promise(i=>{let e=null,t=0,n=y("div","col"),r=y("div","scr"),s=y("div",""),a=c=>kt(s,y("div","row",Q(Un(c.sp,.5,{prisme:c.prisme}),{}),y("div","g1",y("div","wh",je(c)),y("div","gold","Niveau "+c.lv),y("div","row",en(c).types.map(jn)),y("div","dim",`${ca[c.tp][0]} \xB7 ${c.lieu||"\u2014".replace("\u2014","")}`)))),o=()=>{let c=z.g,u=(h,d)=>async()=>{let f=h==="t"?c.team:c.box,m=f[d];if(e){let[g,p]=e,S=g==="t"?c.team:c.box,b=S[p];if(m)S[p]=m,f[d]=b;else if(h!==g){if(g==="t"&&c.team.filter(M=>M.pv>0&&M!==b).length===0){At("Garde au moins un Nimbe valide avec toi."),e=null,o();return}S.splice(p,1),f.push(b)}if(!c.team.some(M=>M.pv>0)){let M=S[p];S[p]=f[d],f[d]=M,At("Garde au moins un Nimbe valide avec toi.")}e=null,de("ok"),o(),nn(l);return}if(!m)return;let v=await Kr([["D\xE9placer","d"],[h==="t"?"Confier au Phare":"Prendre avec toi","x"],["Voir la fiche","f"],...h==="b"?[["Rel\xE2cher","r"]]:[],["Retour",""]],"");v==="d"&&(e=[h,d]),v==="x"&&(h==="t"?c.team.filter(g=>g.pv>0&&g!==m).length===0?At("Garde au moins un Nimbe valide avec toi."):(c.team.splice(d,1),bo(m),c.box.push(m)):c.team.length>=yo?At("Ton \xE9quipe est compl\xE8te."):(c.box.splice(d,1),c.team.push(m))),v==="f"&&await Qh(f,d),v==="r"&&await Ai(`Rendre sa libert\xE9 \xE0 ${je(m)} ? Ce choix est d\xE9finitif.`)&&(c.box.splice(d,1),At(`${je(m)} s\u2019\xE9loigne en se retournant une derni\xE8re fois.`)),o(),nn(l)};kt(n,...Array.from({length:yo},(h,d)=>{let f=c.team[d],m=f?su(f,!1,210):Q(y("div","bt dim","Place libre"),{width:"210px",height:"43px"});return e?.[0]==="t"&&e[1]===d&&(m.style.outline="1px solid #ffd97a"),Vn(m,u("t",d),()=>f&&a(f))})),kt(r,Q(y("div","",Array.from({length:Math.max(40,Math.ceil((c.box.length+1)/8)*8)},(h,d)=>{let f=c.box[d],m=Q(y("div","bt nocur",f?qi(f.sp,.5,f):""),{width:"40px",height:"40px",padding:"0",overflow:"hidden"});return e?.[0]==="b"&&e[1]===d&&(m.style.outline="1px solid #ffd97a"),Vn(m,u("b",d),()=>f?a(f):kt(s))})),{display:"grid",gridTemplateColumns:"repeat(8,40px)",gap:"1px"}))},l=Mt(Ri("Le Phare",We(y("div","dim","Les Nimbes confi\xE9s au Phare y r\xEAvent en s\xE9curit\xE9."),130,14),We(y("div","",y("div","gold","Avec toi"),n),26,36),We(y("div","gold",`Au Phare (${z.g.box.length})`),268,36),We(Q(y("div","fr",r),{}),260,48,352,226),We(y("div","",s),262,274,350,64),ei(["ok","Actions"],["annuler","Quitter"])),{cancel:()=>{if(e){e=null,o(),nn(l);return}st(l),i()}});Q(r,{height:"206px"}),o(),nn(l)})}function y1(){return new Promise(i=>{let e=y("div",""),t=y("div","scr"),n=Ss.filter(o=>z.g.dex[o.nom]?.vu).length,r=Ss.filter(o=>z.g.dex[o.nom]?.pris).length,s=o=>{let l=nt[o],c=z.g.dex[o],u=!!c?.pris;if(!c?.vu){kt(e,y("div","dim",`N\xB0${String(l.id).padStart(3,"0")}`),y("div","","Une page encore blanche."));return}let h=Object.entries(Jh).filter(([,d])=>d.some(f=>f.sp===o)).map(([d])=>({plaine:"Plaine des Ros\xE9es",mare:"mares de la Plaine",verger:"Vergers de Ros\xE9pine",foret:"Sylvombre",coeur:"c\u0153ur de Sylvombre",grotte:"Grotte des \xC9chos",mines:"mines de Haut\xE9caille",crete:"Cr\xEAtes d\u2019Ardoise",sommet:"hauts sommets",desert:"Ambrelune",temple:"temple enfoui",plage:"C\xF4te de Nacre",recif:"r\xE9cif de Nacre",abysse:"grotte abyssale",marais:"Fangeline",volcan:"Mont Fournaise",neige:"N\xE9v\xE9 d\u2019Aubegivre",ruines:"Grand Cadran",songes:"Jardin des Songes"})[d]??d);kt(e,y("div","row",y("span","gold big g1",o),y("span","dim",`N\xB0${String(l.id).padStart(3,"0")}`)),Q(y("div","row",Ke.creature[o]?Un(o,.75,{sil:!1}):"",y("div","g1 col",y("div","row",l.types.map(jn)),y("div","",l.rar),u?y("div","dim",`${String(l.taille).replace(".",",")} m \xB7 ${String(l.poids).replace(".",",")} kg`):null,y("div","dim",`Vus : ${c.vu}  Accueillis : ${c.pris}`),y("div","row",(l.heures??["aube","zenith","crepuscule","nuit"]).map(d=>Q(y("span","",Ti[d].slice(0,4)),{color:_r[d]}))))),{}),y("div","",u?l.desc:"Accueille-le pour en apprendre davantage."),u?y("div","dim",`Caract\xE8re ${l.comp}. ${l.hab}.`):null,h.length?y("div","gold","Aper\xE7u : "+h.join(", ")):null,u?l.evo.map(d=>y("div","","\xC9volue "+rm(d.c)+(z.g.dex[d.to]?.vu?` (${d.to})`:""))):null),hn(o)};t.append(Q(y("div","",Ss.map(o=>{let l=z.g.dex[o.nom],c=!!Ke.creature[o.nom];return Vn(Q(y("div","bt nocur"+(l?.vu?"":" dim"),l?.vu&&c?qi(o.nom,.5,{sil:!l.pris}):y("div","c dim",String(o.id))),{width:"39px",height:"38px",padding:l?.vu?"0":"8px 0 0",overflow:"hidden"}),()=>{},()=>s(o.nom))})),{display:"grid",gridTemplateColumns:"repeat(8,39px)",gap:"1px"}));let a=Mt(Ri("Le Luminaire",We(y("div","gold",`Vus ${n} \xB7 Accueillis ${r} / ${Ss.length}`),190,16),We(y("div","fr",Q(t,{height:"270px"})),12,42,345,290),We(y("div","fr",e),362,42,268,290),ei(["annuler","Fermer"])),{cancel:()=>{st(a),i()}})})}function ou(i){return new Promise(e=>{let t=document.createElement("canvas");t.width=320,t.height=190,t.className="px";let n=t.getContext("2d"),r=(h,d)=>{let f=(S,b)=>{let M=Math.sin(S*12.98+b*78.2)*43758.5;return M-Math.floor(M)},m=Math.floor(h),v=Math.floor(d),g=h-m,p=d-v;return(f(m,v)*(1-g)+f(m+1,v)*g)*(1-p)+(f(m,v+1)*(1-g)+f(m+1,v+1)*g)*p},s=h=>!!z.g.vus[h],a=h=>[1,3,5].map(d=>parseInt(h.slice(d,d+2),16));for(let h=0;h<190;h++)for(let d=0;d<320;d++){let f=null,m=9,v=9;for(let S of Ns){let b=Math.hypot(d-S.x,(h-S.y)*1.12)/S.r+(r(d*.11,h*.11)-.5)*.75+(r(d*.3,h*.3)-.5)*.25;v=Math.min(v,b),b<m&&(m=b,f=S)}let g=[236,214,172].map(S=>S-r(d*.05,h*.05)*26-(Math.hypot(d-160,h-95)/190)**3*60),p=g;v<1.5?(p=(s(f.id)?a(f.c):[206,184,146]).map((b,M)=>b*.82+g[M]*.18-(r(d*.5,h*.5)>.68?13:0)),m>1.34&&(p=[112,76,58])):v<1.85?p=g.map((S,b)=>S*[.72,.84,.92][b]):(h+Math.floor(Math.sin(d*.2)*1.5))%9===0&&r(d*.09,h*.3)>.58&&(p=g.map(S=>S*.86)),n.fillStyle=`rgb(${p.map(S=>S|0)})`,n.fillRect(d,h,1,1)}n.fillStyle="#7a4a38";for(let h of Ns)for(let d of h.liens){let f=Ns.find(v=>v.id===d),m=Math.hypot(f.x-h.x,f.y-h.y)/4;for(let v=1;v<m;v++)n.fillRect(Math.round(h.x+(f.x-h.x)*v/m),Math.round(h.y+(f.y-h.y)*v/m),2,1)}let o=yr[z.g.map]??z.g.map,l=y("div","fr"),c=Ns.map(h=>{let d=s(h.id),f=!!tn("v_"+h.id),m=Q(y("div","nocur",o===h.id?Q(y("div","",""),{width:"12px",height:"12px",background:"#ff5a5a",boxShadow:"0 0 0 2px #fff,0 0 0 3px #4a2030",transform:"rotate(45deg)"}):Q(y("div","",""),{width:"10px",height:"10px",background:d?f?"#6af0ff":"#ffe28a":"#9a8468",boxShadow:"0 0 0 1px #4a2e2c",transform:"rotate(45deg)"})),{position:"absolute",left:h.x*1.5-7+"px",top:h.y*1.5-7+"px",padding:"2px",cursor:"pointer"});return Vn(m,async()=>{i&&f&&o!==h.id&&await Ai(`Rejoindre ${h.nom} par la lumi\xE8re des Veilleuses ?`)&&(st(u),e(),i(h.id))},()=>{c.forEach(g=>g.style.outline=""),m.style.outline="1px dashed #4a2030",kt(l,y("div","gold",d?h.nom:"Terre inconnue"),d?y("div","",h.niv?"Nimbes sauvages : niveaux "+h.niv:"Village paisible"):y("div","dim","Personne \xE0 Clairval n\u2019en parle volontiers."),o===h.id?y("div","","Tu es ici."):null,f?y("div","dim",i?"Veilleuse \xE9veill\xE9e : voyage possible.":"Veilleuse \xE9veill\xE9e."):null)})}),u=Mt(Ri(i?"Voyage par les Veilleuses":"Carte de Cadrane",We(y("div","fr1",Q(t,{width:"480px",height:"285px",display:"block"}),We(y("div","",c),0,0)),8,36,500,305),We(l,512,60,122),ei(["annuler","Fermer"])),{cancel:()=>{st(u),e()},first:c[Math.max(0,Ns.findIndex(h=>h.id===o))]})})}function _1(){return new Promise(i=>{let e=Yc.filter(s=>Ta(s)!=="inconnue").sort((s,a)=>(Ta(s)==="finie"?1:0)-(Ta(a)==="finie"?1:0)),t=y("div",""),n=y("div","col scr",e.map(s=>xt(y("div","row",y("span","g1",s.nom),s.main?y("span","gold","R\xE9cit"):null,Ta(s)==="finie"?y("span","dim","Achev\xE9e"):null),()=>{Ta(s)==="en cours"&&(z.g.suivi=s.id,At("Qu\xEAte suivie : "+s.nom))},{focus:()=>{let a=z.g.quests[s.id];kt(t,y("div","gold big",s.nom),y("br"),...s.pas.slice(0,a).map((o,l)=>Q(y("div",l<a-1?"dim":"wh",(l<a-1?"\u2022 ":"> ")+o),{marginBottom:"4px"})),y("br"),y("div","gold","R\xE9compense : "+s.gain))}})),e.length?null:y("div","dim","Aucune qu\xEAte pour l\u2019instant.")),r=Mt(Ri("Journal",We(y("div","fr",Q(n,{height:"270px",paddingLeft:"12px"})),14,42,270,290),We(y("div","fr",t),292,42,334,290),ei(["ok","Suivre"],["annuler","Fermer"])),{cancel:()=>{st(r),i()}})})}function om(){return new Promise(i=>{let e,t=h=>Math.round(h*100)+" %",n=(h,d,f)=>h[(h.indexOf(d)+f+h.length)%h.length],r=[["Musique",()=>t(pe.musique),h=>{pe.musique=Math.max(0,Math.min(1,+(pe.musique+h*.1).toFixed(1))),Bh()}],["Effets sonores",()=>t(pe.effets),h=>{pe.effets=Math.max(0,Math.min(1,+(pe.effets+h*.1).toFixed(1))),Bh()}],["Vitesse du texte",()=>["Lente","Normale","Rapide","Instantan\xE9e"][pe.texte],h=>{pe.texte=n([0,1,2,3],pe.texte,h)}],["Course automatique",()=>pe.course?"Oui":"Non",()=>{pe.course=!pe.course}],["Secousses d\u2019\xE9cran",()=>pe.secousses?"Oui":"Non",()=>{pe.secousses=!pe.secousses}],["Halo lumineux",()=>pe.bloom?"Oui":"Non",()=>{pe.bloom=!pe.bloom}],["Profondeur de champ",()=>pe.flou?"Oui":"Non",()=>{pe.flou=!pe.flou}],["Ombres (au red\xE9marrage)",()=>({0:"Sans",1024:"Douces",2048:"Fines"})[pe.ombres],h=>{pe.ombres=n([0,1024,2048],pe.ombres,h)}],["R\xE9solution",()=>t(pe.resolution),h=>{pe.resolution=n([.5,.75,1],pe.resolution,h),Co()}],["Plein \xE9cran",()=>document.fullscreenElement?"Oui":"Non",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}]],s={haut:"Haut",bas:"Bas",gauche:"Gauche",droite:"Droite",ok:"Valider / agir",annuler:"Annuler",courir:"Courir",furtif:"Pas de loup",menu:"Menu",carte:"Carte"},a=Q(y("div","col"),{gap:"1px"}),o=Q(y("div","col"),{gap:"0px"}),l=[];r.forEach((h,d)=>{let f=y("span","gold r",h[1]());l.push(f);let m=xt(y("div","row",y("span","g1",h[0]),f),()=>{h[2](1),c()});m.ad=v=>{h[2](v),c()},a.append(m)});let c=()=>{r.forEach((h,d)=>l[d].textContent=h[1]()),Mo(),setTimeout(()=>r.forEach((h,d)=>l[d].textContent=h[1]()),200)},u=()=>{kt(o,...Object.keys(s).map(h=>{let d=y("span","gold",pe.keys[h].map(gr).join(" / "));return xt(y("div","row",y("span","g1",s[h]),d),()=>{d.textContent="Appuie sur une touche\u2026",yp(f=>{for(let m in pe.keys)pe.keys[m]=pe.keys[m].filter(v=>v!==f);pe.keys[h]=[f,...pe.keys[h]].slice(0,2);for(let m in pe.keys)pe.keys[m].length||(pe.keys[m]=[_o[m].find(v=>!Object.values(pe.keys).flat().includes(v))??_o[m][0]]);Mo(),u(),nn(e,o.children[Object.keys(s).indexOf(h)])})})}),xt("Touches d\u2019origine",()=>{pe.keys=JSON.parse(JSON.stringify(_o)),Mo(),u(),nn(e,o.lastChild)}))};u(),e=Mt(Ri("R\xE9glages",We(y("div","fr",y("div","gold","Jeu et image"),Q(a,{paddingLeft:"10px"})),14,38,300,300),We(y("div","fr",Q(y("div","gold","Touches"),{marginTop:"-4px"}),(o.classList.add("serre"),Q(o,{paddingLeft:"10px"}))),322,38,304,300),ei(["ok","Modifier"],["annuler","Retour"])),{cancel:()=>{Mo(),st(e),i()},key:h=>{let d=e.sel;return d?.ad&&h==="gauche"?(d.ad(-1),de("curseur"),!0):!1}})})}var M1=(i,e)=>Q(y("div","bt",y("div","row",Q(y("span","gold",i==="auto"?"Automatique":"Emplacement "+i),{width:"82px"}),e?y("span","g1",`${e.nom} \xB7 ${lm(e.map)}`):y("span","g1 dim","Vide"),e?y("span","dim",new Date(e.date??0).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"})):null),e?y("div","row",Q(y("div","row",e.team.map(t=>qi(t.sp,.5,t))),{height:"30px",marginLeft:"82px"}),y("span","g1"),y("span","dim",`Jour ${e.day} \xB7 ${Math.floor(e.time/3600)} h ${String(Math.floor(e.time/60)%60).padStart(2,"0")}`)):null),{width:"440px"}),lm=i=>{try{return ba(i).name}catch{return i}};function ru(i){return new Promise(e=>{let t=y("div","col"),n=()=>kt(t,...Nh.filter(s=>i==="load"||s!=="auto").map(s=>{let a=Mc(s),o=M1(s,a);return i==="load"&&!a&&o.classList.add("off"),Vn(o,async()=>{if(i==="save"){if(a&&!await Ai("Remplacer cette sauvegarde ?"))return;Vi(s)?(de("sauve"),At("Partie sauvegard\xE9e."),st(r),e(!0)):At("Sauvegarde impossible : le stockage du navigateur est refus\xE9.")}else if(a){let l=await Kr([["Charger","c"],["Effacer","e"],["Retour",""]],"");l==="c"&&Fh(s)&&(st(r),e(!0)),l==="e"&&await Ai("Effacer d\xE9finitivement cette sauvegarde ?")&&(cp(s),n(),nn(r))}})}),y("div","row",i==="save"?xt("Exporter dans un fichier",()=>{let s=document.createElement("a");s.href=URL.createObjectURL(new Blob([up()],{type:"text/plain"})),s.download=`nimbes-${z.g.nom}.sav`,s.click()}):xt("Importer un fichier",()=>{let s=document.createElement("input");s.type="file",s.accept=".sav",s.onchange=async()=>{let a=await s.files?.[0]?.text();a&&hp(a)?(st(r),e(!0)):At("Ce fichier n\u2019est pas une sauvegarde valide.")},s.click()}))),r=Mt(Ri(i==="save"?"Sauvegarder":"Charger",We(t,100,52),ei(["ok","Choisir"],["annuler","Retour"])),{cancel:()=>{st(r),e(!1)}});n(),nn(r)})}function cm(i,e){return new Promise(t=>{let n=z.g,r=y("div",""),s=()=>{kt(r,y("div","row",Q(Jc(n.hour),{width:"52px",height:"52px"}),y("div","g1",y("div","big gold",n.nom),y("div","",lm(n.map)),y("div","dim",`Jour ${n.day} \xB7 ${Ti[Cn(n.hour)]} \xB7 ${Math.floor(n.time/3600)} h ${String(Math.floor(n.time/60)%60).padStart(2,"0")} de jeu`)),y("div","gold big",n.or+" \xE9clats")),Q(y("div","",n.team.map(c=>su(c,!1,200)),n.team.length?null:y("div","dim","Aucun Nimbe \xE0 tes c\xF4t\xE9s pour l\u2019instant.")),{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3px",marginTop:"8px"}),y("br"),y("div","gold","Sceaux des Heures"),y("div","row",["seve","roche","onde","sable","brume","braise","givre"].map(c=>Q(li("sceau_"+c),{filter:Yt("sceau_"+c)?"":"brightness(0) opacity(.4)"})),y("span","g1"),y("span","dim",`Luminaire : ${Ss.filter(c=>n.dex[c.nom]?.pris).length} accueillis`)))};s();let a=(c,u,h=!1)=>xt(c,async()=>{await u(),s()},{off:h}),o=()=>{st(l),t()},l=Mt(Ri("Pause",We(y("div","fr",Q(y("div","col",a("\xC9quipe",()=>b1(),!n.team.length),a("Sac",()=>au(["lanternes","soins","tresors","cles"],!1)),a("Luminaire",()=>y1(),!Yt("luminaire")),a("Carte",()=>ou()),a("Journal",()=>_1()),a("Sauvegarder",()=>ru("save")),a("Charger",async()=>{await ru("load")&&(o(),e())}),a("R\xE9glages",()=>om()),a("\xC9cran titre",async()=>{await Ai("Revenir \xE0 l\u2019\xE9cran titre ? La progression non sauvegard\xE9e sera perdue.")&&(o(),i())})),{paddingLeft:"12px",gap:"6px"})),14,42,150,290),We(y("div","fr",r),172,42,454,290),ei(["ok","Ouvrir"],["annuler","Reprendre"])),{cancel:o,key:c=>c==="menu"?(de("annuler"),o(),!0):!1});de("menu")})}async function um(i,e,t){for(;;){let n=await Ca(i,"Que puis-je pour toi ?",[["Acheter","a"],["Vendre","v"],["Au revoir",""]],e,"");if(!n)return;if(n==="v"){await au(["tresors","soins","lanternes"],!1,void 0,async r=>{let s=Math.floor(ke[r].prix/2);if(!s){At("Personne n\u2019oserait te l\u2019acheter.");return}let a=await nm(ke[r].nom,s,z.g.bag[r]);a&&(mr(r,a),z.g.or+=s*a,de("objet"),At(`Vendu pour ${s*a} \xE9clats.`))});continue}await new Promise(r=>{let s=y("div",""),a=y("div","gold big",z.g.or+" \xE9clats"),o=Mt(Ri(i,We(a,480,12),We(y("div","fr",Q(y("div","col scr",t.map(l=>xt(y("div","row",li(l),y("span","g1 wh",ke[l].nom),y("span","gold",ke[l].prix)),async()=>{let c=Math.floor(z.g.or/ke[l].prix);if(!c){de("refus"),At("Tu n\u2019as pas assez d\u2019\xE9clats.");return}let u=await nm(ke[l].nom,ke[l].prix,Math.min(99,c));u&&(z.g.or-=u*ke[l].prix,ha(l,u),de("objet"),a.textContent=z.g.or+" \xE9clats",At(li(l),`${ke[l].nom} \xD7${u}`))},{focus:()=>kt(s,Q(y("div","",li(l,4)),{height:"104px",paddingLeft:"52px"}),y("div","gold big",ke[l].nom),y("div","",ke[l].desc),y("br"),y("div","dim",`Dans ton sac : ${z.g.bag[l]??0}`))}))),{height:"270px",paddingLeft:"12px"})),14,42,340,290),We(y("div","fr",s),364,42,262,290),ei(["ok","Acheter"],["annuler","Terminer"])),{cancel:()=>{st(o),r()}})})}}function nm(i,e,t){return new Promise(n=>{let r=1,s=y("div","big gold c"),a=()=>{s.textContent=`< ${r} >   ${r*e} \xE9clats`},o=u=>{st(c),n(u)},l=u=>{r=Math.max(1,Math.min(t,r+u)),a(),de("curseur")};a();let c=Mt(y("div","lay",We(y("div","fr c col",i,s,y("div","row",xt("-",()=>l(-1)),y("span","g1"),xt("Confirmer",()=>o(r)),y("span","g1"),xt("+",()=>l(1)))),"50%","40%",200,void 0,{marginLeft:"-100px"})),{cancel:()=>o(0),key:u=>{let h={haut:1,bas:-1,droite:10,gauche:-10}[u];return h?(l(h),!0):u==="ok"?(de("ok"),o(r),!0):!1}})})}function ed(i){return new Promise(e=>{let t=Nh.map(a=>[a,Mc(a)]).filter(a=>a[1]).sort((a,o)=>(o[1].date??0)-(a[1].date??0)),n=new Image;n.src=pa(Ke.logo);let r=a=>{st(s),e(a)},s=Mt(y("div","lay",Q(y("div",""),{position:"absolute",inset:"0",background:"radial-gradient(ellipse 46% 52% at 50% 32%,#0d0a1cd0,#0d0a1c80 55%,#0d0a1c00)"}),Q(n,{position:"absolute",left:"50%",top:"14px",marginLeft:"-165px",width:"330px",imageRendering:"pixelated"}),We(y("div","c","Le Cadran Bris\xE9"),0,160,"100%",void 0,{fontSize:"20px",lineHeight:"24px",color:"#e8dcff",textShadow:"0 2px #0d0a1c,0 0 6px #0d0a1c",letterSpacing:"3px"}),We(y("div","fr",Q(y("div","col c",t.length?xt("Continuer",()=>{Fh(t[0][0]),r("load")}):null,xt("Nouvelle partie",()=>r("new")),t.length?xt("Charger",async()=>{await ru("load")&&r("load")}):xt("Importer une sauvegarde",async()=>{await ru("load")&&r("load")}),xt("R\xE9glages",()=>om())),{paddingLeft:"6px"})),"50%",210,168,void 0,{marginLeft:"-84px"}),We(y("div","dim","Version "+i),8,"auto",void 0,void 0,{bottom:"4px",textShadow:"0 1px #000"}),Q(ei(["ok","Choisir"]),{})),{});vn("titre")})}var Zt=N,wr=[new Zt(12.4,1,15.4),new Zt(19.2,1,9.6)],w1={atk:"Attaque",def:"D\xE9fense",esp:"\xC2me",res:"R\xE9sistance",vit:"Vitesse",pre:"Pr\xE9cision"};function hm(i,e,t,n){i.width=168,i.height=62;let r=i.getContext("2d"),s=84,a=4;for(let o=0;o<62;o++)for(let l=0;l<168;l++){let c=l-s+.5,u=o-a,h=Math.hypot(c,u);if(u<0||h>54)continue;let d=Math.atan2(c,u)+e,f="";if(h>52.6)f="#4a3020";else if(h>50.6)f=h>51.6?"#fff0b0":"#e8b85a";else if(h>49.6)f="#4a3020";else if(h>31){let m=((d/(Math.PI/2)+.5)%4+4)%4,v=Math.floor(m),g=m-v,p=v===n,S=_r[Ei[v]];r.globalAlpha=p?.96:.6,f=g<.025||g>.975?"#4a3020":S,p||(f=g<.025||g>.975?"#4a3020":{aube:"#7a4a68",zenith:"#7a6a3a",crepuscule:"#6a3a3e",nuit:"#2e3470"}[Ei[v]]),p&&h>46&&l+o&1&&(f="#ffffff")}else h>29.4?f="#4a3020":h>27.6?f="#e8b85a":h>26.8?f="#4a3020":(r.globalAlpha=.93,f="#1d1838");r.fillStyle=f,r.fillRect(l,o,1,1),r.globalAlpha=1}for(let o=0;o<4;o++){let l=o*Math.PI/2-e,c=Math.round(s+Math.sin(l)*40),u=Math.round(a+Math.cos(l)*40);if(u<8)continue;let h=(f,m,v,g=1,p=1)=>{r.fillStyle=v,r.fillRect(c+f,u+m,g,p)},d=o===n?"#4a3020":"#d8ccf0";if(o===0)h(-5,2,d,11),h(-3,0,d,7,2),h(-2,-1,d,5),h(0,-5,d,1,2),h(-5,-3,d),h(5,-3,d);else if(o===1){h(-2,-3,d,5,7),h(-3,-2,d,7,5);for(let[f,m]of[[0,-6],[0,6],[-6,0],[6,0],[-4,-4],[4,-4],[-4,4],[4,4]])h(f,m,d)}else o===2?(h(-5,1,d,11),h(-3,-1,d,7,2),h(-2,-2,d,5),h(-3,3,d,7),h(-1,5,d,3)):(h(-2,-4,d,4),h(-4,-2,d,3,5),h(-3,-3,d,3),h(-3,3,d,4),h(-1,4,d,4),h(3,-3,d),h(5,1,d))}r.fillStyle="#fff";for(let o=26;o<56;o++){let l=o>50?1:2;r.fillRect(s-(l>>1),a+o,l,1)}r.fillStyle="#ffd050",r.fillRect(s-2,a+55,4,2),r.fillRect(s-1,a+57,2,1),r.fillStyle="#ffe28a";for(let o=0;o<3;o++)r.fillStyle=o<t?"#ffe28a":"#4a4070",r.fillRect(s-9+o*7,a+17,4,4)}var td=class{constructor(e){this.q=e;this.scene=new rr;this.cam=new sn(27,1.77,.5,90);this.focus=17;this.range=7.5;this.dof=1;this.heat=0;this.sp=[null,null];this.hum=[null,null];this.t=0;this.phase=1;this.look=new Zt(16.3,2.15,12);this.base=new Zt(15.4,5.2,28.5);this.zoom=0;this.zt=new Zt;this.shake=0;this.sc=[1,1];this.fr=[-1,-1];this.off=[new Zt,new Zt];this.brk=[0,0];this.halo=[];this.lantern=null;this.env=new Ma(this.scene,Math.min(2048,pe.ombres||1024),15),this.env.sun.castShadow=pe.ombres>0,this.ps=new wa(this.scene,1400),this.ps.tilt=-.15,this.fx=new nu(this.scene,this.ps),this.sky=new tu(e.biome),this.sky.mesh.position.set(16.5,10.2,-12),e.dark||this.scene.add(this.sky.mesh),this.heat=e.biome==="desert"||e.biome==="volcan"?.7:0;for(let t=0;t<2;t++){let n=new et(new no(.52,.035,6,26),new $n({color:16769162,transparent:!0}));n.rotation.x=Math.PI/2-.35,this.halo.push(n),this.scene.add(n),n.visible=!1}}async build(){let e=Qp(this.q.dark?"grotte":this.q.biome);this.scene.add(await Bc(e),await ya(e,e.props));for(let t of e.lights.filter(n=>n.z<14).slice(0,3)){let n=new Li(t.c,t.i,t.r,1.6);n.position.set(t.x,t.y+1,t.z),this.scene.add(n)}this.scene.background=this.env.fog.color,this.hum[0]=await Sa(z.g.look),this.hum[0].group.position.set(9.3,1,17.2),Ea(this.hum[0],"n",!1,0),this.scene.add(this.hum[0].group),this.q.foe&&(this.hum[1]=await Sa(this.q.foe.look),this.hum[1].group.position.set(23.6,1,8.2),Ea(this.hum[1],"s",!1,0),this.scene.add(this.hum[1].group))}async put(e,t){this.sp[e]?.dispose();let n=await Xp(t.sp,e===0);return this.sc[e]=Math.min(1.14,.6+.2*Math.log2(1+nt[t.sp].taille*2.2))*(e?1:1.02),n.group.position.copy(wr[e]),n.group.scale.setScalar(this.sc[e]),t.prisme&&(n.u.uHue.value=2.6),this.scene.add(n.group),this.sp[e]=n,this.fr[e]=-1,this.off[e].set(0,0,0),n}mid(e){return wr[e].clone().add(new Zt(0,1.35*this.sc[e],.25)).add(this.off[e])}update(e){this.t+=e;let t=this.q.dark;this.env.set(S1(this.phase),t?"ruines":this.q.biome,new Zt(16.5,1,12.5),t?{indoor:!0,dark:Math.min(.55,t)}:{}),t||(this.env.fog.near=30),this.sky.set((this.phase%4+4)%4),Vt.uPlayer.value.set(-99,0,0),Vt.uPScr.value.set(9,9,9),Vt.uWind.value=.9,Vt.uFade.value=0;for(let l of[0,1]){let c=this.sp[l];if(!c)continue;let u=nt[c.name]?.anim,h=l?0:128,d=u==="vol"||u==="flotte"?.28+Math.sin(this.t*2.4+l)*.1:0,f=this.off[l];c.group.position.set(wr[l].x+f.x,wr[l].y+f.y+d,wr[l].z+f.z),c.shadow.position.y=.03-(d+f.y)/this.sc[l],c.frame((this.fr[l]>=0?6+this.fr[l]:Math.floor(this.t*6.5+l*2)%6)*128,h);let m=this.halo[l];m.visible=this.brk[l]>=0&&c.u.uDis.value<.3&&c.group.visible,m.position.copy(c.group.position).add(new Zt(0,2.95*this.sc[l]+Math.sin(this.t*2)*.05,.1)),m.rotation.z=this.t*.6,m.material.color.set(this.brk[l]?"#6a3a5a":"#ffe08a").multiplyScalar(this.brk[l]?1:1.7),this.brk[l]&&Math.random()<e*14&&this.ps.add({x:m.position.x,y:m.position.y,z:m.position.z,vx:0,vy:.2,vz:0,life:.7,size:.12,c:new ye("#ffe08a"),glow:1.5,orbit:{x:m.position.x,z:m.position.z,r:.7,w:6,a:Math.random()*6}})}Wc(this.ps,t?"grotte":this.q.biome,new Zt(16,1,13),this.env.dark,e),this.ps.update(e,.5),this.shake=Math.max(0,this.shake-e*2.4);let n=this.zoom,r=pe.secousses?this.shake*.22:0,s=Math.sin(this.t*.25)*.35,a=this.base.clone().add(new Zt(s,Math.sin(this.t*.33)*.1,0)).lerp(this.zt.clone().add(new Zt(-.4,2.2,11)),n*.42),o=this.look.clone().lerp(this.zt,n*.55);this.cam.position.copy(a).add(new Zt((Math.random()-.5)*r,(Math.random()-.5)*r,0)),this.cam.lookAt(o),this.focus=a.distanceTo(o)}cine(e,t=260){let n=this.zoom;return e&&this.zt.copy(e),wt(t,r=>{this.zoom=n+((e?1:0)-n)*Xi(r)})}dispose(){this.sp.forEach(e=>e?.dispose()),this.hum.forEach(e=>e?.dispose()),this.scene.traverse(e=>{e.isMesh&&!e.isInstancedMesh&&e.geometry.dispose()}),this.env.sun.shadow.map?.dispose()}},dm=Ei.map(i=>Wp[i]),S1=i=>{i=(i%4+4)%4;let e=Math.floor(i),t=dm[e],n=dm[(e+1)%4]+(e===3?24:0);return(t+(n-t)*(i-e))%24};async function fm(i){let e=Ge.cur,t=va();z.g.stats.combats++;let n=i.dark;vn(i.music??(i.foe?"rival":"combat")),de("rencontre"),await Promise.all([Gn(1,700),Fn("#ffffff",.6,300)]);let r=new td(i);await r.build();let s=new eu({team:z.g.team,foes:i.foes,wild:i.wild,phase:Cn(z.g.hour),dark:!!n,first:i.first,known:u=>(z.g.dex[u]?.pris??0)>0,foeName:i.foe?.nom,ai:i.foe?.ai,noflee:i.noflee,hasNeedle:Yt("aiguille"),foeNeedle:i.foe?.needle});r.phase=s.phase,Eo("");let a=new nd(s,r,i),o=await r.put(0,s.b[0].c),l=await r.put(1,s.b[1].c);for(o.name=s.b[0].c.sp,l.name=s.b[1].c.sp,o.u.uDis.value=1,i.foe&&(l.u.uDis.value=1),r.zoom=1,r.zt.copy(r.mid(1)),Wr(r),a.show(s.snap()),await Rn(0,420),i.foe?(i.foe.intro&&await Et(i.foe.nom,i.foe.intro,i.foe.look),await a.appear(1,s.b[1].c)):(hn(s.b[1].c.sp),a.msg(`Un ${je(s.b[1].c)} sauvage !`+(s.b[1].c.prisme?" Sa robe est prismatique !":"")),s.b[1].c.prisme&&r.fx.rise(r.mid(1),["#ff9ad0","#9affd0","#9ad0ff","#fff09a"],60),await a.hold(650)),da(s.b[1].c.sp),a.cap(),await r.cine(null,420),await a.appear(0,s.b[0].c),i.first===0&&(a.msg("Tu le prends par surprise ! Son Nimbe est entam\xE9."),await a.hold(900)),i.first===1&&(a.msg("Il t\u2019a pris \xE0 revers !"),await a.hold(900));!s.over;){if(s.needSwitch()){let h=await Do("Qui prend le relais ?",d=>d.pv>0,!0);await a.play(s.replace(h));continue}let u=await a.command();if(u==="needle+"||u==="needle-"){await a.play(s.turnNeedle(u==="needle+"?1:-1));continue}(u.k==="catch"||u.k==="item")&&mr(u.id),await a.play(s.turn(u))}let c=s.over;c==="win"&&(vn("victoire"),i.foe?(r.zt.copy(r.hum[1].group.position).add(new Zt(0,1.2,0)),await r.cine(r.zt.clone(),400),i.foe.fin&&await Et(i.foe.nom,i.foe.fin,i.foe.look)):await a.hold(500)),c==="lose"&&(a.msg("Tous tes Nimbes sont \xE0 bout de forces\u2026"),await a.hold(1500)),await Gn(2,420),a.el.remove(),r.dispose(),z.g.stats.bris+=a.bris;for(let u of z.g.team)(u.st==="ebloui"||u.st==="racines")&&(u.st=null,u.stN=0);if(c!=="lose"){for(let u of z.g.team)if(u.pv>0){let h=ua(u,{phase:s.ph,lieu:i.lieu});h&&Ke.creature[h]&&a.up.has(u.uid)&&await iu(u,h)}}return Wr(e),vn(t),{r:c,caught:s.caught}}var nd=class{constructor(e,t,n){this.B=e;this.sc=t;this.q=n;this.el=y("div","lay cbt");this.inf=[y("div","inf me fr"),y("div","inf foe fr")];this.m=y("div","bmsg fr");this.cv=document.createElement("canvas");this.tot=y("div","c");this.ang=0;this.up=new Set;this.bris=0;this.el2=y("div","lay");let r=y("div","cad",this.cv);this.cv.className="px",this.cv.style.width="168px",this.el.append(this.inf[1],this.inf[0],r,Q(this.tot,{position:"absolute",left:"50%",top:"66px",width:"120px",marginLeft:"-60px",textShadow:"0 1px #0d0a1c,1px 0 #0d0a1c,-1px 0 #0d0a1c,0 -1px #0d0a1c"}),this.m,this.el2),Dt.append(this.el),this.ang=e.phase*Math.PI/2,this.m.style.display="none"}cap(){}hold(e){return new Promise(t=>{let n=performance.now(),r=()=>{let s=Jn("ok")||Jn("courir")?3:1;(performance.now()-n)*s>e||An("ok")?t():requestAnimationFrame(r)};r()})}msg(e){this.m.style.display=e?"":"none",this.m.textContent=e}show(e,t){this.cur=e;for(let n of[0,1]){if(t!==void 0&&t!==n)continue;let r=e.b[n],s=this.B.b[n].c.uid===r.uid?this.B.b[n].c:[...this.B.o.team,...this.B.o.foes].find(u=>u.uid===r.uid),a=this.inf[n],o=Wi(r.pv/r.max),l=a.querySelector(".bar i"),c=l?.style.width;if(kt(a,y("div","row",y("span","g1",je(s)),z.g.dex[s.sp]?.pris&&n?y("span","gold","\u2022"):null,Ao(r.st),y("span","gold","N."+s.lv)),o,n?y("div","row",en(s).types.map(jn),y("span","g1"),this.B.o.wild?null:y("span","dim",this.B.o.foes.map(u=>u.pv>0?"\u25C6":"\u25C7").join("").replace(/◆/g,"\u2022").replace(/◇/g,"-"))):y("div","row",y("div","ecl",Array.from({length:Ra},(u,h)=>y("i",h<r.ecl?"on":""))),y("span","g1 r",`${r.pv}/${r.max}`)),n?null:Wi(s.lv>=dr?1:(s.xp-yi(s.lv))/(yi(s.lv+1)-yi(s.lv)),!0),y("div","nim"+(r.bris?" brk":""),Array.from({length:r.nimMax},(u,h)=>y("i",!r.bris&&h>=r.nim?"off":"")))),c){let u=o.firstChild,h=u.style.width;u.style.width=c,u.offsetWidth,u.style.width=h}this.sc.brk[n]=r.bris?1:0}this.dial(e)}dial(e){let t=Ei.indexOf(e.phase);hm(this.cv,this.ang,e.left,t);let n=Object.values($t).filter(r=>r.phase===e.phase).map(r=>r.nom);kt(this.tot,y("span","",Q(y("span","",Ti[e.phase]),{color:_r[e.phase]}),y("div","dim",n.join(" "))))}async phaseTo(e){let t=Ei.indexOf(e.phase),n=this.ang,r=this.sc.phase,s=t*Math.PI/2-n;s=Math.atan2(Math.sin(s),Math.cos(s))||0,Math.abs(Math.abs(s)-Math.PI)<.01&&(s=Math.PI),de("cadran"),this.msg(`Le Cadran sonne : ${Ti[e.phase]}.`),await wt(900,a=>{this.ang=n+s*Xi(a),this.sc.phase=r+s/(Math.PI/2)*Xi(a),hm(this.cv,this.ang,0,a>.5?t:(t+4-Math.sign(s))%4)}),this.ang=t*Math.PI/2,this.sc.phase=t}float(e,t,n="",r=0){let s=Xr(this.sc.mid(e).add(new Zt(0,.5+r,0)),Kn),a=y("div","dmg "+n,t);Q(a,{left:s.x+(Math.random()-.5)*16+"px",top:s.y+"px"}),this.el2.append(a),setTimeout(()=>a.remove(),1200)}async appear(e,t){this.msg(e?`${this.q.foe?.nom} appelle ${je(t)} !`:["\xC0 toi, ","En avant, ","Brille, "][Math.floor(Math.random()*3)]+je(t)+" !");let n=this.sc.mid(e),r=this.sc.sp[e];de("lance"),this.sc.fx.glow(n,"#ffe8a0",60,700),this.sc.fx.ring(n.clone().setY(1.06),"#ffe28a",2.2,.2,420),await Nt(260),de("aura"),this.sc.fx.burst(n,["#ffffff","#ffe28a",$t[nt[t.sp].types[0]].col],34,{v:4,size:.18}),await wt(420,s=>{r.u.uDis.value=1-s,r.flash("#fff6d0",1-s)}),r.u.uDis.value=0,r.flash("#fff",0),hn(t.sp),await this.hold(320)}async play(e){let t=this.sc;for(let n=0;n<e.length;n++){let r=e[n];switch(r.t){case"msg":this.msg(r.m),this.show(r.s),await this.hold(720);break;case"move":await this.move(r.side,r.id,e,n);break;case"hit":r.done||await this.hit(r);break;case"miss":{this.show(r.s),this.float(r.side,"Rat\xE9","lbl");let s=t.off[r.side];de("vent"),await wt(260,a=>{s.x=Math.sin(a*Math.PI)*(r.side?.8:-.8)});break}case"heal":this.show(r.s),this.float(r.side,"+"+r.n,"heal"),de("soin"),t.fx.rise(t.mid(r.side),["#a8ffb0","#ffffff"],30),await this.hold(420);break;case"status":this.show(r.s),r.st&&(this.float(r.side,ur[r.st].nom,"lbl"),de("baisse"),t.fx.burst(t.mid(r.side),[ur[r.st].col,"#ffffff"],24,{v:2.6}),await this.hold(260));break;case"dot":{this.show(r.s);let s=ur[r.st].col;if(t.fx.burst(t.mid(r.side),[s,"#ffffff"],18,{v:2,up:1.5}),r.dmg){this.float(r.side,""+r.dmg),de("coup_faible");let a=t.sp[r.side];await wt(240,o=>a.flash(s,.7*(1-o))),this.msg(`${ur[r.st].nom} : ${je([...this.B.o.team,...this.B.o.foes].find(o=>o.uid===r.s.b[r.side].uid))} perd ${r.dmg} PV.`),await this.hold(520)}break}case"mod":this.show(r.s),this.float(r.side,`${w1[r.st]} ${r.n>0?"+":""}${r.n}`,"lbl"),de(r.n>0?"hausse":"baisse"),t.fx.rise(t.mid(r.side),r.n>0?["#ffd86a","#ffffff"]:["#7a8af0","#4a4a8a"],24,{v:r.n>0?1.4:.5}),await this.hold(420);break;case"nimbe":this.show(r.s),r.n<0&&(de("bat"),t.fx.burst(t.halo[r.side].position,["#ffe08a","#ffffff"],12,{v:3,size:.13}),await this.hold(200));break;case"break":{t.brk[r.side]=1,this.show(r.s),de("brise"),r.side&&this.bris++,Ge.slow=.25,Fn("#ffffff",.7,380),t.shake=1;let s=t.halo[r.side].position.clone();t.fx.burst(s,["#ffffff","#ffe08a","#ff9ac0"],60,{v:9,g:5,size:.24,life:1.1,glow:2.4}),t.fx.ring(s,"#ffe08a",.4,3.4,600,!1),this.float(r.side,"NIMBE BRIS\xC9","crit",.5),await Nt(520),Ge.slow=1,await Nt(260);break}case"phase":await this.phaseTo(r.s),this.show(r.s),await this.hold(260);break;case"faint":{this.show(r.s);let s=t.sp[r.side],a=this.B.o[r.side?"foes":"team"].find(o=>o.uid===r.s.b[r.side].uid);hn(a.sp,.62),de("ko"),t.fx.rise(t.mid(r.side),["#ffe8a0","#ffffff","#c8a8ff"],44,{v:1.3}),await wt(750,o=>{s.u.uDis.value=o,s.flash("#fff0c0",o*.8),t.off[r.side].y=-o*.35}),s.group.visible=!1;break}case"out":{let s=t.sp[r.side];de("aspire"),await wt(320,a=>{s.u.uDis.value=a,s.flash("#fff6d0",a)}),s.group.visible=!1;break}case"in":{let s=await t.put(r.side,r.c);s.name=r.c.sp,s.u.uDis.value=1,r.side&&da(r.c.sp),this.show(r.s),await this.appear(r.side,r.c);break}case"guard":this.show(r.s);break;case"focus":this.show(r.s),de("garde"),t.fx.rise(t.mid(r.side),["#7ae0ff","#ffffff","#ffe08a"],46),t.fx.ring(t.mid(r.side),"#7ae0ff",1.8,.3,460,!1),this.float(r.side,"+3 \xC9clat","lbl"),await this.hold(380);break;case"item":de("objet"),await this.hold(200);break;case"catch":await this.capture(r);break;case"xp":await this.xp(r);break;case"end":this.show(r.s);break}}this.msg("")}async move(e,t,n,r){let s=this.sc,a=Tt[t],o=1-e,l=n[r],c=this.B.b[e].c;this.show(l.s,e),this.msg(`${this.B.b[e].c.uid===l.s.b[e].uid?je(c):""} : ${a.nom} !`);let u=n.slice(r+1).filter(S=>S.t==="hit"&&S.side===o),h=n[r+1],d=s.off[e],f=wr[o].clone().sub(wr[e]),m=s.sp[e],v=h?.t==="miss";a.pow>=90&&await s.cine(s.mid(e),240),s.fr[e]=0,s.fx.rise(s.mid(e),[$t[a.type].col,"#ffffff"],14),await wt(200,S=>{d.x=-f.x*.05*Xi(S)}),this.B.exalt(a.type)>0&&a.pow&&this.float(e,"Heure exalt\xE9e","lbl",.8),s.fr[e]=1;let g=a.cat==="phy"&&!["feuille","roche","racine"].includes(a.fx)&&!v,p=g?.74:.12;if(g&&de("lance"),await wt(g?190:130,S=>{d.x=f.x*(-.05+(p+.05)*qr(S)),d.z=f.z*p*qr(S),d.y=g?Math.sin(S*Math.PI)*.5:0}),s.fr[e]=2,a.pow>=90&&s.cine(s.mid(o),200),v)await Nt(160);else{let S=0,b=()=>{let R=u[S++];R&&(R.done=1,this.hit(R))},M=!a.pow;for(await s.fx.play(a.fx,s.mid(e),M&&["aura","garde","soin"].includes(a.fx)?s.mid(e):s.mid(o),a.type,a.pow,a.pow?b:()=>{});S<u.length&&a.eff.some(R=>R.k==="multi");)de("coup"),b(),s.fx.burst(s.mid(o),[$t[a.type].col,"#fff"],12),await Nt(170)}await wt(200,S=>{let b=1-Xi(S);d.x=f.x*p*b,d.z=f.z*p*b,d.y=0}),s.fr[e]=-1,a.pow>=90?await s.cine(null,260):await this.hold(140)}async hit(e){let t=this.sc,n=t.sp[e.side],r=t.off[e.side],s=e.side?1:-1;this.show(e.s),this.float(e.side,""+e.dmg,e.crit||e.eff>1.1?"crit":""),e.crit&&this.float(e.side,"Critique !","lbl",.7),de(e.eff>1.1||e.crit?"coup_fort":e.eff<.9?"coup_faible":"coup"),t.shake=Math.max(t.shake,e.eff>1.1||e.crit?.85:.4),this.inf[e.side].classList.remove("shake"),this.inf[e.side].offsetWidth,this.inf[e.side].classList.add("shake"),(e.crit||e.eff>1.1)&&(Ge.slow=.15,setTimeout(()=>{Ge.slow=1},90)),await wt(300,a=>{n.flash(a<.3?"#ffffff":"#ff6a5a",a<.3?.95:.55*(1-a)),r.x=s*Math.sin(a*Math.PI)*.45+(1-a)*Math.sin(a*60)*.1}),n.flash("#fff",0),r.x=0}async capture(e){let t=this.sc,n=t.sp[1],r=t.mid(1),s=await wc(Ke.icons),a=document.createElement("canvas");a.width=a.height=24,a.getContext("2d").drawImage(s,-24*Ke.meta.icons.indexOf(e.id),0);let o=new et(new mn(1.05,1.05),new $n({map:kh(a),alphaTest:.5,side:Xt}));t.scene.add(o);let l=t.hum[0].group.position.clone().add(new Zt(.4,1.2,0)),c=wr[1].clone().add(new Zt(-.1,.55,1));this.msg(`Tu l\xE8ves ta ${ke[e.id].nom}\u2026`),de("lance"),t.hum[0].group.position.z-=.25,await wt(560,m=>{o.position.lerpVectors(l,r.clone().add(new Zt(-1.1,.5,.6)),m),o.position.y+=Math.sin(m*Math.PI)*1.9,o.rotation.z=-m*12.56,Math.random()<.7&&t.ps.add({x:o.position.x,y:o.position.y,z:o.position.z,vx:0,vy:0,vz:0,life:.4,size:.14,c:new ye(ke[e.id].col),glow:1.6})}),o.rotation.z=0,de("aspire"),t.fx.glow(r,"#fff0b0",120,900),Fn("#fff8d8",.35,260),await t.cine(r,200);let u=o.position.clone(),h=t.sc[1];await wt(620,m=>{if(n.flash("#fff6d0",Math.min(1,m*2)),n.group.scale.setScalar(h*(1-m*.92)),t.off[1].lerpVectors(new Zt,u.clone().sub(wr[1]),Xi(m)),n.u.uDis.value=Math.max(0,m-.75)*4,Math.random()<.9){let v=Math.random()*6.28;t.ps.add({x:u.x+Math.cos(v)*1.6,y:u.y+Math.sin(v)*1.6,z:u.z,vx:-Math.cos(v)*4.5,vy:-Math.sin(v)*4.5,vz:0,life:.34,size:.13,c:new ye("#ffe8a0"),glow:2})}}),n.group.visible=!1,await wt(340,m=>{o.position.lerpVectors(u,c,m*m)}),de("bat");let d=t.fx.light;d.color.set(ke[e.id].col),d.position.copy(c).add(new Zt(0,.3,.8));let f=Math.min(3,e.ok?3:e.shakes+0);for(let m=0;m<f;m++)await Nt(380),de("bat"),d.intensity=26,await wt(420,v=>{o.rotation.z=Math.sin(v*12.56)*.38*(1-v),d.intensity=26*(1-v)}),t.fx.burst(c,["#ffe8a0",ke[e.id].col],8,{v:1.6,size:.1});if(await Nt(420),e.ok){de("capture"),vn("victoire"),t.fx.glow(c,"#fff0b0",110,1400),t.fx.ring(c,"#ffe28a",.3,2.6,700,!1);for(let m=0;m<3;m++)t.fx.burst(c,["#ffffff","#ffe28a",ke[e.id].col,"#ffb0d0"],34,{v:6,g:5,size:.18,life:1.2}),await Nt(150);this.msg(`${je(this.B.b[1].c)} a choisi ta lanterne !`),z.g.stats.captures++,await this.hold(1500)}else{de("echappe"),t.fx.burst(c,["#ffffff",ke[e.id].col,"#8ad8ff"],40,{v:7,g:8,size:.16}),n.group.visible=!0;let m=t.off[1].clone();await wt(300,v=>{n.u.uDis.value=0,n.flash("#fff6d0",1-v),n.group.scale.setScalar(h*(.1+.9*qr(v))),t.off[1].copy(m).multiplyScalar(1-v)}),n.flash("#fff",0),t.off[1].set(0,0,0),hn(this.B.b[1].c.sp),await t.cine(null,200)}e.ok&&t.cine(null,300),o.removeFromParent(),t.hum[0].group.position.z+=.25,this.show(e.s)}async xp(e){let t=e.c.uid===this.B.b[0].c.uid;t&&(this.msg(`${je(e.c)} gagne ${e.n} points d\u2019exp\xE9rience.`),de("xp"),this.show(e.s),await this.hold(600));for(let n of e.ups){this.up.add(e.c.uid),de("niveau"),t&&this.sc.fx.rise(this.sc.mid(0),["#ffe28a","#ffffff","#ffb04a"],60,{v:1.8});let r=y("div","fr",y("div","row",qi(e.c.sp,.5,e.c),y("div","",je(e.c),y("div","gold","Niveau "+n.lv))),y("div","kv",Ts.map((s,a)=>[y("span","dim",s),y("span","r wh","+"+n.gains[a])])));Q(r,{position:"absolute",left:"50%",top:"96px",marginLeft:"-64px",width:"128px"}),this.el2.append(r),this.msg(`${je(e.c)} atteint le niveau ${n.lv} !`),await this.hold(1500),r.remove(),await Lo(e.c,n.learn)}}command(){let e=this.B,t=e.b[0],n=e.b[1];this.show(e.snap());let r=(s,...a)=>{this.m.style.display="",kt(this.m,s,...a)};return new Promise(s=>{let a,o=f=>{st(a),this.show(e.snap()),this.msg(""),s(f)},l=f=>{this.inf[0].querySelectorAll(".ecl i").forEach((m,v)=>m.classList.toggle("use",v<t.ecl&&v>=t.ecl-f))},c=t.c.moves.map(f=>{let m=Tt[f],v=e.costOf(m),g=v>t.ecl,p=e.exalt(m.type),S=ma(m.type,en(n.c).types),b=z.g.dex[n.c.sp]?.vu>1||z.g.dex[n.c.sp]?.pris,M=y("div","bt",y("div","row",y("span","g1",m.nom),p>0&&m.pow?y("span","gold","+"):p<0&&m.pow?y("span","dim","-"):null),y("div","row",jn(m.type),y("span","g1"),Q(y("span","",v?v+" \xE9.":"libre"),{color:g?"#ff8a7a":p>0?"#ffe28a":"#8ae0ff"})));return Q(M,{width:"116px"}),g&&M.classList.add("off"),Vn(M,g?()=>{}:()=>o({k:"move",id:f}),()=>{l(v),r(y("div","row",y("span","gold g1",m.nom),m.pow?`Puiss. ${m.pow} \xB7 `:"",{phy:"Physique",spe:"Sp\xE9ciale",sta:"Soutien"}[m.cat],b&&m.pow&&S!==1?Q(y("span","",S>1?" \xB7 Efficace":" \xB7 R\xE9sist\xE9"),{color:S>1?"#8af09a":"#ff9a8a"}):null),y("div","",m.desc))})}),u=(f,m,v,g=!1)=>Q(xt(f,m,{off:g,focus:()=>{l(0),r(y("div","gold",f),y("div","",v))},cls:"c"}),{padding:"0 1px"}),h=y("div","cmd fr");h.append(Q(y("div","",c),{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px"}),Q(y("div","",u("Souffle",()=>o({k:"focus"}),"Se recueillir : +3 \xC9clat, +1 Nimbe, d\xE9g\xE2ts r\xE9duits ce tour."),u("Sac",async()=>{d(!0);let f=await sm(this.q.wild&&!this.q.nocatch?["lanternes","soins"]:["soins"],!0,v=>{let g=Qc(n.c,v,{phase:e.ph,tour:e.tour,connu:(z.g.dex[n.c.sp]?.pris??0)>0,brise:n.bris>0,dark:!!e.o.dark});return"Chances d\u2019accueil : "+(g>=1?"certaines":g>.6?"excellentes":g>.35?"bonnes":g>.15?"moyennes":g>.05?"faibles":"infimes")+` (${Math.round(g*100)} %)`});if(d(!1),!f)return;if(ke[f].cat==="lanternes")return o({k:"catch",id:f});d(!0);let m=await Do(ke[f].nom,v=>ke[f].revive?v.pv<=0:v.pv>0&&(ke[f].cure?!!v.st:v.pv<Ft(v)));d(!1),m!==null&&o({k:"item",id:f,i:m})},"Lanternes pour accueillir un Nimbe, rem\xE8des pour les tiens."),u("Relais",async()=>{d(!0);let f=await Do("Relayer",m=>m.pv>0&&m.uid!==t.c.uid);d(!1),f!==null&&o({k:"switch",i:f})},e.canSwitch()?"Changer de Nimbe (prend le tour).":"Impossible : les racines retiennent ton Nimbe !",!e.canSwitch()),Yt("aiguille")?u("Aiguille",async()=>{let f=document.createElement("div"),m=await this.needle();m&&o(m)},e.needle?"Tourner l\u2019heure d\u2019un cran, une fois par combat. Ne prend pas le tour.":"D\xE9j\xE0 utilis\xE9e dans ce combat.",!e.needle):null,u("Fuir",()=>o({k:"flee"}),this.q.wild&&!this.q.noflee?`S\u2019\xE9clipser (${Math.round(e.fleeChance()*100)} % de r\xE9ussite).`:"On ne fuit pas ce combat.",!this.q.wild||!!this.q.noflee)),{display:"flex",gap:"1px",justifyContent:"space-between"}));let d=f=>{h.style.visibility=f?"hidden":"",this.el.style.visibility=f?"hidden":""};a=Mt(y("div","lay",h),{first:c.find(f=>f.mv===this.last)??c[0]})})}needle(){let e=this.B;return new Promise(t=>{let n=o=>Ei[(e.phase+o+4)%4],r=o=>Object.values($t).filter(l=>l.phase===o).map(l=>l.nom).join(", "),s=o=>{st(a),t(o)},a=Mt(y("div","lay",Q(y("div","fr col",y("div","gold c","Tourner l\u2019Aiguille"),xt(["Avancer : ",Q(y("span","",Ti[n(1)]),{color:_r[n(1)]}),y("span","dim","  "+r(n(1)))],()=>s("needle+")),xt(["Reculer : ",Q(y("span","",Ti[n(-1)]),{color:_r[n(-1)]}),y("span","dim","  "+r(n(-1)))],()=>s("needle-"))),{position:"absolute",left:"50%",top:"92px",width:"236px",marginLeft:"-118px",paddingLeft:"12px"})),{cancel:()=>s(null)})})}};Hn();ci();oi();var lu={},Us=(i,e,t,n,r,s,a,o,l={})=>{lu[i]={nom:e,look:t,team:n.split(" ").map(c=>{let[u,h]=c.split(":");return[u,+h]}),ai:1,or:r,intro:s,fin:a,apres:o,...l}};Us("pl1","Tom, apprenti","enfant_a","Grignotin:4",80,"Mon Grignotin a mang\xE9 trois lanternes ce matin. Il est en pleine forme !","Il dig\xE9rait encore, \xE7a ne compte pas.","Observe le Cadran, en haut : quand l\u2019heure pla\xEEt \xE0 ton Nimbe, il frappe plus fort.");Us("pl2","Odile, promeneuse","enfant_b","Plumiau:5 Chenillume:5",120,"Le vent se l\xE8ve ! C\u2019est l\u2019heure des plumes.","Le vent est retomb\xE9\u2026","Brise le Nimbe d\u2019une cr\xE9ature, l\u2019anneau au-dessus de sa t\xEAte : elle sera sonn\xE9e et bien plus facile \xE0 accueillir.");Us("pl3","Hector, meunier","fermier","Marcaillou:6 Grignotin:6",160,"Je mouds du grain, et parfois des Veilleurs trop press\xE9s.","Bien moulu !","Si tu n\u2019as plus d\u2019\xC9clat, souffle un tour. M\xEAme le moulin s\u2019arr\xEAte entre deux vents.");Us("ve1","Aline, apicultrice en herbe","enfant_b","Abeillon:7 Abeillon:7",180,"Mes abeilles t\u2019ont rep\xE9r\xE9 !","Elles sont vex\xE9es, maintenant.","Abeillon reconna\xEEt les gens qui sentent la rose. Toi, tu sens l\u2019herbe.");Us("ve2","R\xE9mi, cueilleur","fermier","Chenillume:7 Plumiau:8 Grignotin:8",220,"Une pomme si tu gagnes. Un trognon sinon.","La voil\xE0, ta pomme\u2026 Tiens, plus que le trognon.","Les Hiboulette dorment le jour dans les vieux troncs. Reviens \xE0 la nuit.");Us("et1","\xC9teigneur Brun","eteigneur","Suiechat:7 Louvio:7",260,"Les abeilles font trop de lumi\xE8re. Ordre de Noctar : on \xE9teint les ruches.","Tch. La nuit viendra quand m\xEAme.","Laisse-moi, je r\xE9fl\xE9chis \xE0 ma vie.",{music:"rival"});Us("et2","\xC9teigneuse Vesper","eteigneur","Loirgueil:8 Suiechat:8",300,"Une lanterne ? Comme c\u2019est\u2026 vieillot.","Noctar saura ton nom.","Une nuit sans fin, tu imagines ? Plus de r\xE9veils.",{music:"rival"});Mi();xr();var Ia={},id=i=>Object.assign(Ia,i);Br();bi();Tn();var cu=class{constructor(){this.quit=()=>{};this.say=Et;this.ask=Ca;this.choose=Kr;this.confirm=Ai;this.wait=Nt;this.shop=um;this.has=Yt;this.flag=tn;this.music=vn;this.sound=de;this.cond=Vr;this.nameBox=Pa;this.w=new jc(this)}talk(e,t,...n){return n.reduce((r,s)=>r.then(()=>Et(t,s,e?.d.look)),Promise.resolve())}set(e,t=1){z.g.flags[e]=t}q(e){return z.g.quests[e]??0}async quest(e,t){let n=$c[e],r=z.g.quests[e]??0;t<=r||(z.g.quests[e]=t,de("quete"),t>n.pas.length?(At("Qu\xEAte achev\xE9e : "+n.nom),z.g.suivi===e&&(z.g.suivi=void 0)):At(r===0?"Nouvelle qu\xEAte : "+n.nom:"Journal mis \xE0 jour"),await this.w.refreshNpcs())}async give(e,t=1,n){let r=ke[e];ha(e,t),de(r.cat==="cles"?"sceau":r.prix>=300?"objet_rare":"objet"),At(li(e),`${r.nom}${t>1?" \xD7"+t:""}`),await Et(null,n??`Tu obtiens : ${r.nom}${t>1?" \xD7"+t:""}. ${r.cat==="cles"?r.desc:""}`.trim())}gold(e){z.g.or+=e,de("objet"),At(`+${e} \xE9clats`)}async seal(e){let t=va();vn("victoire");let n=y("div","full c",Q(y("div",""),{position:"absolute",left:"50%",top:"40%",width:"280px",height:"280px",margin:"-140px 0 0 -140px",background:"radial-gradient(circle,#ffe28a55,#ffe28a00 65%)"}),Q(y("div","",li(e,5)),{position:"absolute",left:"50%",top:"40%",margin:"-60px 0 0 -60px"}),Q(y("div","big gold",ke[e].nom),{position:"absolute",left:"0",right:"0",top:"66%"}),Q(y("div","",ke[e].desc),{position:"absolute",left:"0",right:"0",top:"74%"}));Dt.append(n),ha(e),de("sceau"),Fn("#fff0b0",.8,600),n.children[1].animate([{transform:"scale(.1) rotate(-180deg)"},{transform:"scale(1.15)"},{transform:"none"}],{duration:900,easing:"ease-out"}),await Nt(700),await Et(null,`Tu re\xE7ois le Sceau : ${ke[e].nom}.`),n.remove(),vn(t)}async join(e,t){let n=y("div","lay",Q(Un(e.sp,1,{prisme:e.prisme}),{position:"absolute",left:"50%",top:"70px",marginLeft:"-64px"}));Dt.append(n),hn(e.sp),de("capture"),e.lieu||(e.lieu=this.w.m.name),await Et(null,t??`${e.sp} se joint \xE0 toi !`);let r=lp(e);if(await Ai(`Donner un surnom \xE0 ${e.sp} ?`)){let s=await Pa("Surnom",e.sp,12);s&&s.trim()&&s.trim()!==e.sp&&(e.surnom=s.trim())}n.remove(),r||await Et(null,`Ton \xE9quipe est compl\xE8te : ${je(e)} rejoint le Phare.`),await this.w.setFollower()}async fade(e){await Gn(2,350),await e(),await Rn(2,350)}async heal(){fa(),de("soin");let e=this.w.p;for(let t=0;t<50;t++)this.w.ps.add({x:e.x,y:e.y+Math.random()*.4,z:e.z,vx:0,vy:1+Math.random()*2,vz:0,life:1+Math.random()*.6,size:.1,c:new ye(["#9ff0ff","#ffffff","#ffe8a0"][t%3]),glow:2,orbit:{x:e.x,z:e.z,r:.5+Math.random()*.8,w:3,a:Math.random()*6.28}});await Nt(700)}async look(e,t=0,n=700){this.w.lookAt=e===null?null:{x:e,z:t},await Nt(n)}npc(e){return this.w.npc(e)}async walk(e,t,n,r=3){let s=this.npc(e);s&&await this.w.walkTo(s,t,n,r)}face(e,t){let n=this.npc(e);n?n.dir=t:this.w.p.dir=t}async tp(e,t,n,r="s"){await this.w.load(e,t,n,r),this.w.m.indoor||Vi("auto")}async fight(e){this.w.hud.show(!1);let t=this.w.m,n=await fm({biome:t.indoor&&!t.dark?"ruines":t.biome,dark:t.dark,lieu:t.id,...e});if(n.r==="lose"&&!e.perdable)return await this.lost(),n;if(n.caught){let r=n.caught;r.lieu=t.name;let s=!z.g.dex[r.sp]?.pris;Ge.post.final.uniforms.wipe.value=0,this.w.enter(),s&&await Et(null,`${r.sp} : ${nt[r.sp].desc}`,"*"+r.sp),await this.join(r,`${r.sp} t\u2019accompagne d\xE9sormais.`)}return this.w.enter(),await Rn(0,450),n}async battle(e,t){let n="sp"in e?e:e.c,r=await this.fight({foes:[n],wild:!0,first:t});r.r!=="lose"&&this.w.wilds.filter(s=>Math.hypot(s.x-this.w.p.x,s.z-this.w.p.z)<3).forEach(s=>this.w.rmWild(s)),this.w.safe=2,r.caught&&!tn("premiere_capture")&&(this.set("premiere_capture"),this.q("cadran")===2&&await this.quest("cadran",3))}async lost(){let e=z.g.beacon,t=Math.floor(z.g.or*.1);z.g.or-=t,fa(),await this.w.load(e.map,e.x,e.z,"s"),this.w.enter(),await Rn(2,900),await Et(null,`La lumi\xE8re d\u2019une Veilleuse t\u2019a ramen\xE9 en lieu s\xFBr.${t?` Tu as perdu ${t} \xE9clats en chemin.`:""}`)}async duel(e,t){let n=lu[e];return z.g.team.some(s=>s.pv>0)?(await this.fight({foes:n.team.map(([s,a])=>fr(s,a,{prisme:!1,iv:[18,18,18,18,18,18]})),wild:!1,foe:{nom:n.nom,look:t??n.look,ai:n.ai,intro:n.intro,fin:n.fin,needle:n.needle},music:n.music??"combat",...n.biome?{biome:n.biome}:{}})).r!=="win"?!1:(z.g.flags["t_"+e]=1,this.gold(n.or),n.don&&await this.give(...n.don),await this.w.refreshNpcs(),!0):(await Et(n.nom,"Reviens quand un Nimbe pourra t\u2019accompagner.",n.look),!1)}async trainer(e){let t=e.d.trainer;if(tn("t_"+t))return this.talkAfter(e);await this.duel(t)&&e.d.talk&&Ia[e.d.talk]&&await Ia[e.d.talk](this,e)}async talkAfter(e){let t=lu[e.d.trainer];await Et(t.nom,t.apres,t.look)}async run(e,t){if(e.startsWith("msg:"))return Et(null,e.slice(4));let[n,r,s,a]=e.split(":");if(n==="objet")return this.give(r,+s,`Tu trouves : ${ke[r].nom}${+s>1?" \xD7"+s:""} !`);if(n==="obstacle")return this.obstacle(r,s);if(n==="veilleuse")return this.beacon(r,+s,+a);if(t?.d.trainer&&tn("t_"+t.d.trainer)&&!Ia[e])return this.talkAfter(t);let o=Ia[e];if(!o){console.error("Script manquant : "+e);return}await o(this,t)}async obstacle(e,t){let n={ronces:"sceau_seve",rocher_fele:"sceau_roche",feu:"sceau_braise"}[t],r={ronces:"Un mur de ronces. Les tiges se resserrent quand on approche.",rocher_fele:"Un rocher fendu de part en part. Un bon coup de poing suffirait\u2026 si l\u2019on avait un poing de pierre.",feu:"Un feu qui ne s\u2019\xE9teint pas. M\xEAme la pluie l\u2019\xE9vite."}[t];if(!Yt(n))return Et(null,r);de({ronces:"ronces",rocher_fele:"explose",feu:"eteint"}[t]),await this.w.clearObst(e),await Nt(400)}async beacon(e,t,n){!tn("v_"+e)&&(this.set("v_"+e),de("objet_rare"),await Et(null,"La Veilleuse s\u2019\xE9veille \xE0 ton approche. Sa lumi\xE8re te reconna\xEEtra partout.")),z.g.beacon={map:this.w.m.id,x:t,z:n},await this.heal();let s=await Ca(null,"Tes Nimbes ont repris des forces.",[["Continuer",""],["Ouvrir le Phare","p"],["Voyager","v"],["Attendre une autre heure","h"],["Sauvegarder","s"]],void 0,"");if(s==="p"&&(await am(),await this.w.setFollower()),s==="s"&&(Vi("1"),de("sauve"),At("Partie sauvegard\xE9e (emplacement 1).")),s==="h"){let a=await Kr([["L\u2019aube",5.5],["Le z\xE9nith",11],["Le cr\xE9puscule",17.6],["La nuit",22],["Rester",-1]],-1);a>=0&&await this.fade(async()=>{a<=z.g.hour&&z.g.day++,z.g.hour=a,this.w.clearWilds(),this.w.setAmb(),await Nt(300)})}if(s==="v"){let a="";await ou(o=>a=o),a&&await this.travel(a)}Vi("auto")}async travel(e){let t=Object.keys(z.g.flags).includes("vm_"+e)?z.g.flags["vm_"+e]:e,n=ba(t),r=n.beacons.find(s=>s.id===e);de("aura"),await Gn(1,600,"#e8fbff"),await this.tp(t,r.x,r.z+1.3,"s"),await Rn(1,600),Ge.post.final.uniforms.wcol.value.set("#0d0a1c"),this.w.hud.place(this.w.m)}menu(){tn("jeu")&&this.w.exec(async()=>{await cm(()=>this.quit(),async()=>{await this.enterLoaded()}),await this.w.setHero()})}map(){tn("jeu")&&this.w.exec(()=>ou())}async enterLoaded(){Ge.post.final.uniforms.wipe.value=1;let e=z.g;await this.w.load(e.map,e.x,e.z,e.dir),this.w.enter(),await Rn(0,500)}};Hn();oi();ci();bi();Mi();var pm="Ma\xEBlle Orso",La="Sacha";function E1(){return new Promise(i=>{let e=["Mousselin","Tisonnet","Lotlune"],t=y("div","fr c"),n=Mt(y("div","full",Q(y("div","c big gold","Lequel t\u2019a reconnu ?"),{position:"absolute",left:"0",right:"0",top:"26px"}),Q(y("div","row",e.map(r=>{let s=Un(r,1.25),a=Q(y("div","nocur",Q(y("div",""),{position:"absolute",left:"10px",right:"10px",bottom:"6px",height:"22px",borderRadius:"50%",background:"radial-gradient(#ffe28a66,#ffe28a00 70%)"}),s),{position:"relative",width:"170px",padding:"0 5px",cursor:"pointer",transition:"transform .15s"});return Vn(a,()=>{st(n),i(r)},()=>{hn(r),[...a.parentElement.children].forEach(o=>{o.style.transform=o===a?"translateY(-6px) scale(1.08)":"scale(.9)",o.style.filter=o===a?"":"brightness(.55)"}),t.replaceChildren(y("div","row",y("span","big gold g1",r),nt[r].types.map(jn)),y("div","",nt[r].desc))})})),{position:"absolute",left:"50%",top:"60px",marginLeft:"-262px",width:"524px"}),Q(t,{position:"absolute",left:"50%",bottom:"18px",width:"420px",marginLeft:"-210px",height:"78px"})),{})})}var T1=()=>({Mousselin:"Tisonnet",Tisonnet:"Lotlune",Lotlune:"Mousselin"})[z.g.flags.starter];id({async reveil(i){z.g.flags.jeu=1,await i.wait(500),await i.say(null,"\u2026"),await i.say("Une voix",`${z.g.nom} ? Debout, petite lanterne. L\u2019aube tra\xEEne, encore.`,"mere"),await i.say("Ta m\xE8re","Trois matins qu\u2019elle arrive en retard. L\u2019Archiviste dit que le Grand Cadran se fend.","mere"),await i.say("Ta m\xE8re","Elle t\u2019attend \xE0 l\u2019Observatoire, tout en haut du village. Prends l\u2019escalier au nord de la place. Et mange quelque chose !","mere"),await i.quest("cadran",1),await i.give("baie",3)},async mere(i,e){if(!z.g.flags.starter)return i.talk(e,"Ta m\xE8re","L\u2019Observatoire est au nord de la place, en haut de l\u2019escalier. On voit sa coupole violette de partout.");await i.talk(e,"Ta m\xE8re",z.g.flags.fin?"Tu as rendu le matin \xE0 tout le monde. Et tu n\u2019as toujours pas rang\xE9 ta chambre.":"Repose-toi un peu. Tes Nimbes aussi ont l\u2019air fatigu\xE9s."),fa(),await i.heal()},async archiviste(i,e){let t=i.q("cadran"),n=(...a)=>i.talk(e,pm,...a);if(!z.g.flags.starter){await n(`${z.g.nom} ! Entre, entre. Attention au t\xE9lescope.`,"Tu sais ce que tout le monde sait : le Grand Cadran r\xE8gle nos heures. L\u2019aube, le z\xE9nith, le cr\xE9puscule, la nuit.","Autour de chaque heure tournent des cr\xE9atures de lumi\xE8re. Nous les appelons les Nimbes, \xE0 cause de l\u2019anneau qui flotte au-dessus d\u2019eux.","Il y a trois nuits, le Cadran s\u2019est bris\xE9. Ses sept Sceaux se sont dispers\xE9s, et un homme nomm\xE9 Noctar les cherche. Il veut arr\xEAter le temps sur la nuit.","Il me faut un Veilleur. Quelqu\u2019un qui marche, qui \xE9coute, et \xE0 qui les Nimbes font confiance."),await n("Trois petits dorment ici, dans mes vieilles lanternes. Approche. L\u2019un d\u2019eux va te reconna\xEEtre.");let a=await E1();z.g.flags.starter=a,await i.join(fr(a,5,{lanterne:"argent",lieu:"Observatoire de Clairval",lien:90,prisme:!1,iv:[22,22,22,22,22,22]}),`${a} bondit hors de sa lanterne et se poste \xE0 tes c\xF4t\xE9s !`),await n("Je m\u2019en doutais un peu.","Prends aussi ce registre. Il se remplira de lui-m\xEAme \xE0 chaque rencontre."),await i.give("luminaire"),await n("Et ces lanternes de verre. Un Nimbe ne se capture pas de force : il choisit d\u2019entrer s\u2019il se sent accueilli.","Affaiblis-le, brise son anneau, puis l\xE8ve ta lanterne."),await i.give("verre",8),await A1(i),await n("Sacha, voyons\u2026 Va donc t\u2019exercer au sud, dans la Plaine des Ros\xE9es. Reviens me voir quand un Nimbe sauvage t\u2019aura suivi."),await i.quest("cadran",2);return}if(t===2)return n("La Plaine des Ros\xE9es est au sud du village. Accueille un Nimbe, puis reviens.");if(t===3){let a=z.g.team[z.g.team.length-1];await n(`Un ${a?.sp??"Nimbe"} ! Regarde son anneau : il brille plus fort pr\xE8s de toi.`,"Tu es pr\xEAt pour ceci."),await i.give("aiguille"),await n("C\u2019est un \xE9clat de l\u2019aiguille du Grand Cadran. Une fois par combat, elle te laisse tourner l\u2019heure d\u2019un cran.","\xC0 l\u2019aube, la S\xE8ve, la Rafale et le Givre s\u2019exaltent. Au z\xE9nith, la Braise, la Lueur et la Roche. Au cr\xE9puscule, la Foudre, le Venin et le Rouage. La nuit, l\u2019Onde, l\u2019Ombre et le Songe.","Choisir l\u2019heure, c\u2019est choisir le combat. Ne l\u2019oublie pas.","Sept Gardiens veillent sur les Sceaux. La premi\xE8re, Ysaure, vit au c\u0153ur de Sylvombre, par-del\xE0 les Vergers \xE0 l\u2019est."),await i.quest("cadran",4),await i.give("nectar",2);return}if(t>=13&&z.g.flags.fin)return n("\xC9coute. Entends-tu ? Le tic-tac est revenu. Merci, Veilleur.");await n({4:"Les Vergers de Ros\xE9pine sont \xE0 l\u2019est du village.",5:"Ysaure est au c\u0153ur de Sylvombre. Suis les champignons bleus, ils m\xE8nent toujours \xE0 elle.",6:"La Lame de s\xE8ve coupera les ronces au nord de Sylvombre.",7:"Bastan garde les mines de Haut\xE9caille. Il parle peu, mais il frappe fort.",8:"Deux Sceaux d\u2019un coup ! L\u2019un au bord de l\u2019eau, l\u2019autre sous le sable. Les rochers f\xEAl\xE9s de la Plaine ne te r\xE9sisteront plus.",9:"Le marais de Fangeline s\u2019\xE9tend au sud de Sylvombre, derri\xE8re l\u2019eau.",10:"Au-del\xE0 des brumes gronde le Mont Fournaise.",11:"Le N\xE9v\xE9 d\u2019Aubegivre est au bout des Cr\xEAtes. Couvre-toi.",12:"Les sept Sceaux\u2026 La porte du Grand Cadran s\u2019est ouverte derri\xE8re l\u2019Observatoire."}[t]??"Va, le temps nous est compt\xE9.",`Ton Luminaire compte ${Object.values(z.g.dex).filter(a=>a.pris).length} Nimbes.`);let s=Object.values(z.g.dex).filter(a=>a.pris).length;for(let[a,o,l]of[[8,"argent",5],[15,"heures",5],[30,"or",5],[50,"prisme_pur",1],[70,"eclat_sagesse",5],[90,"astrale",1]])s>=a&&!z.g.flags["lum"+a]&&(z.g.flags["lum"+a]=1,await n(`${a} Nimbes accueillis ! Voici pour t\u2019encourager.`),await i.give(o,l))},async rival_maison(i,e){await i.talk(e,La,"Le t\xE9lescope est r\xE9gl\xE9 sur le Grand Cadran. On voit la fissure \xE0 l\u2019\u0153il nu, maintenant.")},async ancien(i,e){let t=i.q("nuit_hibou"),n=(...s)=>i.talk(e,"Vieil Anselme",...s);if(t===0){await n("De mon temps, un grand hibou veillait sur la place, la nuit. Il hululait l\u2019heure mieux que la cloche.","Un Hiboulette, voil\xE0 ce que j\u2019aimerais revoir. Ils nichent dans les Vergers, mais ne sortent qu\u2019au soir."),await i.confirm("Promettre \xE0 Anselme de lui montrer un Hiboulette ?")&&await i.quest("nuit_hibou",1);return}if(t>2)return n("Chaque nuit, je l\u2019entends. Dors tranquille, Clairval.");let r=z.g.team.find(s=>["Hiboulette","Cadranuit"].includes(s.sp));if(!r)return n("Un Hiboulette\u2026 Ils ne sortent qu\u2019au cr\xE9puscule et la nuit. Je suis patient, j\u2019ai l\u2019\xE2ge pour.");await i.quest("nuit_hibou",2),await n(`Oh\u2026 Regardez-moi ces yeux. Bonsoir, ${je(r)}.`,"Il m\u2019a r\xE9pondu ! Tu as entendu ? Tiens, ces lanternes appartenaient \xE0 ma femme. Elle \xE9tait Veilleuse, elle aussi."),await i.give("echo",3),await i.quest("nuit_hibou",3)},async gamin(i,e){await i.talk(e,"Nino",z.g.flags.starter?"Si tu t\u2019approches d\u2019un Nimbe par-derri\xE8re, \xE0 pas de loup, il ne te voit pas ! Tu commences le combat avec l\u2019avantage.":"Tu vas voir l\u2019Archiviste ? Elle a trois lanternes qui BOUGENT !")},async fermier(i,e){let t=Cn(z.g.hour);await i.talk(e,"Basile",{aube:"Regarde ce bl\xE9 dans la ros\xE9e. C\u2019est l\u2019heure des Nimbes de S\xE8ve.",zenith:"Soleil haut, bl\xE9 dor\xE9. Attention \xE0 ta t\xEAte.",crepuscule:"Le soir tombe plus vite qu\u2019avant. Tu as remarqu\xE9 ?",nuit:"Je compte les \xE9toiles. Il en manque, crois-moi."}[t])},async pecheur(i,e){await i.talk(e,"Corentin","Rien ne mord. Je crois que les poissons attendent la nuit, eux aussi.","On dit qu\u2019\xE0 la Plaine, un Nimbe-lotus s\u2019ouvre sur l\u2019eau quand la lune est l\xE0.")},async fillette(i,e){if(!z.g.flags.poupee&&Yt("miel")){await i.talk(e,"Rosalie","Oh, du miel ! Tu m\u2019en donnes ? S\u2019il te pla\xEEt ?"),await i.confirm("Donner un Miel de Ruchelle \xE0 Rosalie ?")&&(mr("miel"),z.g.flags.poupee=1,await i.talk(e,"Rosalie","Merci ! Tiens, je l\u2019ai trouv\xE9e dans les roses. Elle est trop jolie pour ma poche."),await i.give("perle"));return}await i.talk(e,"Rosalie",z.g.flags.poupee?"Mon meunier pr\xE9f\xE9r\xE9, c\u2019est le miel.":"Le miel de Ros\xE9pine est le meilleur du monde. J\u2019en r\xEAve la nuit.")},async cherche(i,e){let t=i.q("panier"),n=(...r)=>i.talk(e,"Lise",...r);if(t===0){await n("Quelle \xE9tourdie ! J\u2019ai fui un Louvio en laissant mon panier dans la Plaine, pr\xE8s des trois pierres lev\xE9es."),await i.confirm("Proposer de retrouver le panier ?")&&(await i.quest("panier",1),await n("Merci ! Les trois pierres sont \xE0 l\u2019ouest de la Plaine, pr\xE8s de la mare."));return}if(t===1)return n("Trois pierres lev\xE9es, \xE0 l\u2019ouest de la Plaine. Fais attention aux Louvio, le soir.");if(t===2){await n("Mon panier ! Et la tarte est\u2026 \xE0 peu pr\xE8s enti\xE8re.","Prends ces lanternes d\u2019argent, elles ne me servent plus qu\u2019\xE0 \xE9clairer la cave."),await i.give("argent",3),await i.quest("panier",3);return}await n("La tarte \xE9tait un peu tass\xE9e, mais d\xE9licieuse.")},async panier(i){if(i.q("panier")!==1)return i.say(null,"Un panier d\u2019osier abandonn\xE9 dans l\u2019herbe. Il sent la tarte.");z.g.flags.panier_pris=1,i.sound("objet"),await i.say(null,"Tu ramasses le panier de Lise. La tarte est encore ti\xE8de, \xE9trangement."),await i.quest("panier",2)},async sortie_sans_nimbe(i){await i.say(null,"Au-del\xE0 du village, des Nimbes sauvages r\xF4dent. Mieux vaut d\u2019abord voir l\u2019Archiviste, au nord.");let e=i.w.p;for(let t=0;t<8;t++)e.z>40?i.w.push(e,0,-.2):i.w.push(e,-.2,0)},async marchande(i,e){let t=["verre","baie","infusion"];i.q("cadran")>=4&&t.splice(1,0,"argent","nectar","miel"),Yt("sceau_seve")&&t.push("eveil","braisette"),Yt("sceau_roche")&&t.push("heures","echo","felure"),(Yt("sceau_onde")||Yt("sceau_sable"))&&t.push("or","abysse","elixir"),await i.shop("\xC9choppe de Margaux",e.d.look,t)},async chaumiere(i,e){await i.talk(e,"Mamie Jeanne","Assieds-toi, petite lumi\xE8re. Tu veux conna\xEEtre mon secret ?","Un Nimbe qu\u2019on garde longtemps pr\xE8s de soi change parfois sans qu\u2019on sache pourquoi. Moi, je sais : il est heureux.")},async meunier(i,e){await i.talk(e,"P\xE8re Hector","Les engrenages du moulin tournent \xE0 l\u2019envers depuis la f\xEAlure. Je mouds de la farine en grains.")},async apicultrice(i,e){let t=i.q("ruches"),n=(...r)=>i.talk(e,"Dame Ruchelle",...r);if(t===0){await n("Ne t\u2019approche pas des ruches du haut ! Deux types en manteau noir y ont mis des \xE9touffoirs.","Mes abeilles s\u2019\xE9teignent une \xE0 une. Toi qui portes une lanterne\u2026 aide-moi."),await i.quest("ruches",1);return}if(t===1)if(z.g.flags.t_et1&&z.g.flags.t_et2)await i.quest("ruches",2);else return n("Ils sont au nord des Vergers, pr\xE8s des grandes ruches. Prends garde.");if(i.q("ruches")===2){await n("Tu les as chass\xE9s ! \xC9coute, elles bourdonnent de nouveau."),await i.give("miel",2),i.gold(400),await i.quest("ruches",3);return}await n("Le miel de cette ann\xE9e aura un go\xFBt de victoire.")},async garde_foret(i,e){if(i.q("cadran")>=4)return i.talk(e,"Garde Aubin","Sylvombre commence ici. Le chemin tourne quand on ne le regarde pas. Regarde-le bien.");await i.talk(e,"Garde Aubin","La for\xEAt est capricieuse depuis la f\xEAlure. L\u2019Archiviste ne laisse entrer que les Veilleurs confirm\xE9s.","Accueille un Nimbe et va la voir.")},async barrage_foret(i){let e=i.npc("garde");await i.talk(e??null,"Garde Aubin","Halte ! Sans l\u2019accord de l\u2019Archiviste, Sylvombre reste ferm\xE9e. Va lui montrer un Nimbe que tu as accueilli.");for(let t=0;t<8;t++)i.w.push(i.w.p,-.2,0)}});async function A1(i){await i.sound("porte"),await i.wait(300);let e=await i.w.addNpc({id:"sacha",look:"rival",x:i.w.m.spawn.x,z:i.w.m.spawn.z,dir:"n"});await i.walk("sacha",i.w.p.x+1.1,i.w.p.z+.3,3.6),e.dir="o",i.w.p.dir="e",await i.talk(e,La,"Attendez ! J\u2019\xE9tais l\xE0 hier, moi. Et avant-hier !"),await i.talk({d:{look:"archiviste"}},pm,"Et tu dormais, Sacha. Mais il reste une lanterne qui remue\u2026");let t=T1();if(await i.talk(e,La,`${t} ! Je savais qu\u2019on se comprendrait.`,`Alors, ${z.g.nom}, on compare ? Juste pour voir lequel brille le plus.`),(await i.fight({foes:[fr(t,5,{prisme:!1,iv:[4,4,4,4,4,4]})],wild:!1,foe:{nom:La,look:"rival",ai:0,intro:"Regarde bien l\u2019heure du Cadran, l\xE0-haut. Moi, je la regarde !",fin:"Bon. C\u2019\xE9tait l\u2019\xE9chauffement."},music:"rival",perdable:!0})).r==="lose"){i.w.enter();let{wipeIn:r}=await Promise.resolve().then(()=>(xr(),Dp));await r(2,400),await i.talk(e,La,"Gagn\xE9 ! Enfin\u2026 de justesse. Tu apprends vite.")}fa(),await i.talk(e,La,"Je pars devant. Si Noctar veut la nuit, il devra me r\xE9veiller d\u2019abord !"),await i.walk("sacha",i.w.m.spawn.x,i.w.m.spawn.z+1,4.5),e.s.dispose(),i.w.npcs.splice(i.w.npcs.indexOf(e),1)}id({async vend_miel(i,e){await i.shop("Miel de Ruchelle",e.d.look,["miel","baie","nectar"])},async campeur(i,e){await i.talk(e,"Nadir","Je viens d\u2019Ambrelune, au-del\xE0 des rochers. L\u2019\xE9boulement m\u2019a coup\xE9 la route du retour.","Alors je campe. Les Lotlune dansent sur l\u2019\xE9tang de l\u2019est, \xE0 la pleine nuit. Je n\u2019en ai vu qu\u2019une.")}});Hn();ci();function R1(){return new Promise(i=>{let e=n=>{let r=Q(y("div","px"),{width:"144px",height:"180px",backgroundImage:`url(${Ro("human",n)})`,backgroundSize:"2160px 420px"}),s=0,a=setInterval(()=>{if(!r.isConnected&&s>5)return clearInterval(a);s++,r.style.backgroundPosition=`${-(1+s%4)*144}px 0`},140);return r},t=Mt(y("div","full",Q(y("div","c big gold","Qui veille sur Cadrane ?"),{position:"absolute",left:"0",right:"0",top:"40px"}),Q(y("div","row",["heros_a","heros_b"].map(n=>Q(xt(e(n),()=>{st(t),i(n)}),{padding:"6px 20px"}))),{position:"absolute",left:"50%",top:"86px",width:"400px",marginLeft:"-200px",justifyContent:"center",gap:"26px"})),{})})}(async()=>{await Rp(),_p(),Wh();let i=new cu;window.G=i,window.S=z,window.app=Ge;let e=new URLSearchParams(location.search),t=async()=>{Ge.post.final.uniforms.wipe.value=1,z.g=Hr(),z.g.hour=18.4,i.w.lock=0,await i.w.load("clairval",29,30,"s"),i.w.lock=1,i.w.p.sp.group.visible=!1,i.w.hud.show(!1),i.w.lookAt={x:30,z:27},Wr(i.w),await Rn(2,900);let n=setInterval(()=>{let s=performance.now()/9e3;i.w.lookAt={x:30+Math.sin(s)*9,z:25+Math.cos(s*.7)*5}},30);window.ready=1;let r=await ed("0.1.0");if(clearInterval(n),Uc(),await Gn(0,500),i.w.lookAt=null,i.w.lock=0,r==="new"){z.g=Hr();let s=await R1(),a=await Pa("Ton nom de Veilleur",s==="heros_a"?"Th\xE9o":"Alba",10);a=(a??"").trim()||(s==="heros_a"?"Th\xE9o":"Alba"),z.g=Hr(a,s),i.w.p.sp?.dispose(),i.w.p.sp=null,await C1(),await i.w.load("maison",3.5,4.2,"s"),i.w.p.sp.group.visible=!0,i.w.enter(),await Rn(0,700),i.w.exec(()=>i.run("reveil"))}else i.w.p.sp.group.visible=!0,await i.enterLoaded()};if(i.quit=async()=>{await Gn(2,400),t()},e.has("map")){if(z.g=Hr(),z.g.hour=+(e.get("h")??10),z.g.flags.jeu=1,e.get("dev")){let{make:n}=await Promise.resolve().then(()=>(oi(),op));z.g.team=e.get("dev").split(",").map(r=>{let[s,a]=r.split(":");return n(s,+(a??10))}),z.g.flags.starter=z.g.team[0].sp,Object.assign(z.g.bag,{verre:9,or:3,nectar:3,baie:5,aiguille:1,luminaire:1});for(let r of(e.get("s")??"").split(",").filter(Boolean))z.g.bag["sceau_"+r]=1;for(let r of z.g.team)z.g.dex[r.sp]={vu:1,pris:1}}await i.w.load(e.get("map"),+(e.get("x")??20),+(e.get("z")??20),e.get("d")??"s"),i.w.enter(),e.has("hud")&&i.w.hud.place(i.w.m),window.ready=1}else t()})();async function C1(){let i=y("div","full");Dt.append(i);for(let e of[`On raconte qu\u2019avant les hommes, il n\u2019y avait pas d\u2019heures.
Seulement une lumi\xE8re, immobile.`,`Puis quatre grandes cr\xE9atures se mirent \xE0 tourner autour d\u2019elle.
L\u2019Aube, le Z\xE9nith, le Cr\xE9puscule, la Nuit.
Leur ronde devint le Cadran, et le temps se mit \xE0 couler.`,"Il y a trois nuits, le Cadran s\u2019est bris\xE9."])await Et(null,e);i.remove()}})();
