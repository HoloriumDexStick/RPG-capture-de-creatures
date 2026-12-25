(()=>{var wm=Object.defineProperty;var yn=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var pu=(i,e)=>{for(var t in e)wm(i,t,{get:e[t],enumerable:!0})};function go(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Sm(i,e){return(i%e+e)%e}function gu(i,e,t){return(1-t)*i+t*e}function Fa(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function uh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Ya("canvas");return i.style.display="block",i}function ys(i){i in hd||(hd[i]=!0,console.warn(i))}function _f(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Mf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Em(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?qa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:qa,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ul.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function yu(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){is.fromArray(i,s);let o=r.x*Math.abs(is.x)+r.y*Math.abs(is.y)+r.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Du(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function km(i,e,t,n,r,s,a,o){let l;if(e.side===Un?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===_i,o),l===null)return null;Qo.copy(o),Qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qo);return c<t.near||c>t.far?null:{distance:c,point:Qo.clone(),object:i}}function el(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Zo),i.getVertexPosition(l,Jo),i.getVertexPosition(c,jo);let u=km(i,e,t,n,Zo,Jo,jo,Ed);if(u){let h=new N;Nr.getBarycoord(Ed,Zo,Jo,jo,h),r&&(u.uv=Nr.getInterpolatedAttribute(r,o,l,c,h,new je)),s&&(u.uv1=Nr.getInterpolatedAttribute(s,o,l,c,h,new je)),a&&(u.normal=Nr.getInterpolatedAttribute(a,o,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Nr.getNormal(Zo,Jo,jo,d.normal),u.face=d,u.barycoord=h}return u}function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let r in n)e[r]=n[r]}return e}function Om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}function il(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ph(i,e,t,n){let r=Qm(n);switch(t){case th:return i*e;case ih:return i*e;case rh:return i*e*2;case ra:return i*e/r.components*r.byteLength;case Vl:return i*e/r.components*r.byteLength;case sh:return i*e*2/r.components*r.byteLength;case Gl:return i*e*2/r.components*r.byteLength;case nh:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Wl:return i*e*4/r.components*r.byteLength;case uo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case ql:case Yl:return Math.max(i,8)*Math.max(e,8)/2;case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mo:case dc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ah:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qm(i){switch(i){case Oi:case Ku:return{byteLength:1,components:1};case ia:case Qu:case Gr:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case zi:case zl:case wi:return{byteLength:4,components:1};case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Dd,Yu,Nd,lo,Ud,ki,_i,Un,Yt,ur,ls,$u,Zu,Ju,Fd,Fr,kd,Od,zd,Bd,Hd,Vd,Gd,Wd,sl,al,qd,Xd,Yd,$d,Zd,Jd,jd,Kd,Qd,Rl,Cl,Pl,cs,Il,Ll,Dl,Nl,Ul,ef,tf,hr,nf,rf,sf,af,of,lf,cf,ju,gs,vs,Fl,kl,co,us,Ur,ol,on,uf,xs,Nn,Ol,Vr,Oi,Ku,Qu,ia,zl,zi,wi,Gr,Bl,Hl,bs,eh,th,nh,Wn,ih,rh,os,hs,ra,Vl,sh,Gl,Wl,uo,ho,fo,po,ql,Xl,Yl,$l,Zl,Jl,jl,Kl,Ql,ec,tc,nc,ic,rc,sc,ac,oc,lc,cc,uc,hc,mo,dc,fc,ah,pc,mc,gc,Wa,ll,rl,zu,Bu,Hu,hf,vc,oh,df,dr,Tn,ar,qa,wt,as,Vu,ff,pf,mf,lh,gf,vf,xf,bf,Gu,ch,Ni,Xa,or,Sn,mu,cl,je,Xe,vu,hd,dd,fd,dt,Os,ul,Tm,$a,Am,An,ft,hl,jn,ds,dl,lr,N,bu,pd,Ui,er,xi,zo,zs,Bs,Hs,Rr,Cr,ns,ka,Bo,Ho,is,Rm,Oa,_u,kr,tr,Mu,Vo,Pr,wu,Go,Su,fl,Pt,Vs,bi,Cm,Pm,Ir,Wo,Zn,md,gd,Mi,Za,Im,vd,Gs,nr,qo,za,Lm,Dm,xd,bd,yd,_d,Nm,Ws,Eu,pn,yi,ir,Tu,rr,qs,Xs,Md,Au,Ru,Cu,Pu,Iu,Lu,Nr,Sf,Lr,Xo,_e,En,Um,Or,Kn,Kt,Yo,Vt,Ja,ja,vt,Fm,ci,Nu,Ys,Jn,Ba,fn,ln,wd,rs,$o,Sd,Zo,Jo,jo,Uu,Ko,Ed,Qo,tt,Ks,Ef,zm,Bm,Xt,Ka,Dr,Td,Ad,an,$s,Zs,pl,Qa,ml,eo,cr,Qs,zr,Js,Rd,tl,Cd,Hm,Ha,Va,to,Fu,Vm,Gm,Di,ss,nl,ea,Qt,fs,no,mn,io,ro,Qn,ta,gl,ps,vl,xl,bl,ui,Br,yl,_l,Ml,so,Hr,wl,Sl,Tf,El,na,ao,ku,Pd,Id,Tl,Ld,Ga,Ou,Wu,Fi,ms,qu,oo,Al,dh,qm,fh,Xm,Ym,$m,Zm,Jm,jm,Km,Xu,Dt,Ob,mh=yn(()=>{Dd=0,Yu=1,Nd=2,lo=1,Ud=2,ki=3,_i=0,Un=1,Yt=2,ur=0,ls=1,$u=2,Zu=3,Ju=4,Fd=5,Fr=100,kd=101,Od=102,zd=103,Bd=104,Hd=200,Vd=201,Gd=202,Wd=203,sl=204,al=205,qd=206,Xd=207,Yd=208,$d=209,Zd=210,Jd=211,jd=212,Kd=213,Qd=214,Rl=0,Cl=1,Pl=2,cs=3,Il=4,Ll=5,Dl=6,Nl=7,Ul=0,ef=1,tf=2,hr=0,nf=1,rf=2,sf=3,af=4,of=5,lf=6,cf=7,ju=300,gs=301,vs=302,Fl=303,kl=304,co=306,us=1e3,Ur=1001,ol=1002,on=1003,uf=1004,xs=1005,Nn=1006,Ol=1007,Vr=1008,Oi=1009,Ku=1010,Qu=1011,ia=1012,zl=1013,zi=1014,wi=1015,Gr=1016,Bl=1017,Hl=1018,bs=1020,eh=35902,th=1021,nh=1022,Wn=1023,ih=1024,rh=1025,os=1026,hs=1027,ra=1028,Vl=1029,sh=1030,Gl=1031,Wl=1033,uo=33776,ho=33777,fo=33778,po=33779,ql=35840,Xl=35841,Yl=35842,$l=35843,Zl=36196,Jl=37492,jl=37496,Kl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,rc=37814,sc=37815,ac=37816,oc=37817,lc=37818,cc=37819,uc=37820,hc=37821,mo=36492,dc=36494,fc=36495,ah=36283,pc=36284,mc=36285,gc=36286,Wa=2300,ll=2301,rl=2302,zu=2400,Bu=2401,Hu=2402,hf=3200,vc=3201,oh=0,df=1,dr="",Tn="srgb",ar="srgb-linear",qa="linear",wt="srgb",as=7680,Vu=519,ff=512,pf=513,mf=514,lh=515,gf=516,vf=517,xf=518,bf=519,Gu=35044,ch="300 es",Ni=2e3,Xa=2001,or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=Math.PI/180,cl=180/Math.PI;je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=r[0],g=r[3],p=r[6],S=r[1],b=r[4],M=r[7],R=r[2],C=r[5],P=r[8];return s[0]=a*v+o*S+l*R,s[3]=a*g+o*b+l*C,s[6]=a*p+o*M+l*P,s[1]=c*v+u*S+h*R,s[4]=c*g+u*b+h*C,s[7]=c*p+u*M+h*P,s[2]=d*v+f*S+m*R,s[5]=d*g+f*b+m*C,s[8]=d*p+f*M+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,f=c*s-a*l,m=t*h+n*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(o*n-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new Xe;hd={};dd=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt=Em();ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Os===void 0&&(Os=Ya("canvas")),Os.width=e.width,Os.height=e.height;let n=Os.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=sr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tm=0,$a=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(xu(r[a].image)):s.push(xu(r[a]))}else s=xu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};Am=0,An=class i extends or{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ur,r=Ur,s=Nn,a=Vr,o=Wn,l=Oi,c=i.DEFAULT_ANISOTROPY,u=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=go(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case Ur:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case Ur:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=ju;An.DEFAULT_ANISOTROPY=1;ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,R=(p+1)/2,C=(u+d)/4,P=(h+v)/4,T=(m+g)/4;return b>M&&b>R?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=P/n):M>R?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=C/r,s=T/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=P/s,r=T/s),this.set(n,r,s,t),this}let S=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(h-v)/S,this.z=(d-u)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends or{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new An(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new $a(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ds=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dl=class extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=Ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[a+0],f=s[a+1],m=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==m){let g=1-o,p=l*d+c*f+u*m+h*v,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),C=Math.atan2(R,p*S);g=Math.sin(g*C)/R,o=Math.sin(o*C)/R}let M=o*S;if(l=l*g+d*M,c=c*g+f*M,u=u*g+m*M,h=h*g+v*M,g===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-o*f,e[t+2]=c*m+u*f+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),d=l(n/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bu.copy(this).projectOnVector(e),this.sub(bu)}reflect(e){return this.sub(bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bu=new N,pd=new lr,Ui=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),Bo.subVectors(this.max,ka),zs.subVectors(e.a,ka),Bs.subVectors(e.b,ka),Hs.subVectors(e.c,ka),Rr.subVectors(Bs,zs),Cr.subVectors(Hs,Bs),ns.subVectors(zs,Hs);let t=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-ns.z,ns.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,ns.z,0,-ns.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-ns.y,ns.x,0];return!yu(t,zs,Bs,Hs,Bo)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,zs,Bs,Hs,Bo))?!1:(Ho.crossVectors(Rr,Cr),t=[Ho.x,Ho.y,Ho.z],yu(t,zs,Bs,Hs,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},er=[new N,new N,new N,new N,new N,new N,new N,new N],xi=new N,zo=new Ui,zs=new N,Bs=new N,Hs=new N,Rr=new N,Cr=new N,ns=new N,ka=new N,Bo=new N,Ho=new N,is=new N;Rm=new Ui,Oa=new N,_u=new N,kr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Oa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(_u)),this.expandByPoint(Oa.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},tr=new N,Mu=new N,Vo=new N,Pr=new N,wu=new N,Go=new N,Su=new N,fl=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mu.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Mu);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Vo),o=Pr.dot(this.direction),l=-Pr.dot(Vo),c=Pr.lengthSq(),u=Math.abs(1-a*a),h,d,f,m;if(u>0)if(h=a*l-o,d=a*o-l,m=s*u,h>=0)if(d>=-m)if(d<=m){let v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Mu).addScaledVector(Vo,d),f}intersectSphere(e,t){tr.subVectors(e.center,this.origin);let n=tr.dot(this.direction),r=tr.dot(tr)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,n,r,s){wu.subVectors(t,e),Go.subVectors(n,e),Su.crossVectors(wu,Go);let a=this.direction.dot(Su),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pr.subVectors(this.origin,e);let l=o*this.direction.dot(Go.crossVectors(Pr,Go));if(l<0)return null;let c=o*this.direction.dot(wu.cross(Pr));if(c<0||l+c>a)return null;let u=-o*Pr.dot(Su);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class i{constructor(e,t,n,r,s,a,o,l,c,u,h,d,f,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,d,f,m,v,g)}set(e,t,n,r,s,a,o,l,c,u,h,d,f,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,f=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,m=o*u,v=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Pm)}lookAt(e,t,n){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ir.crossVectors(n,Zn),Ir.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ir.crossVectors(n,Zn)),Ir.normalize(),Wo.crossVectors(Zn,Ir),r[0]=Ir.x,r[4]=Wo.x,r[8]=Zn.x,r[1]=Ir.y,r[5]=Wo.y,r[9]=Zn.y,r[2]=Ir.z,r[6]=Wo.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],b=n[7],M=n[11],R=n[15],C=r[0],P=r[4],T=r[8],x=r[12],_=r[1],I=r[5],U=r[9],B=r[13],q=r[2],$=r[6],O=r[10],j=r[14],H=r[3],ie=r[7],K=r[11],Z=r[15];return s[0]=a*C+o*_+l*q+c*H,s[4]=a*P+o*I+l*$+c*ie,s[8]=a*T+o*U+l*O+c*K,s[12]=a*x+o*B+l*j+c*Z,s[1]=u*C+h*_+d*q+f*H,s[5]=u*P+h*I+d*$+f*ie,s[9]=u*T+h*U+d*O+f*K,s[13]=u*x+h*B+d*j+f*Z,s[2]=m*C+v*_+g*q+p*H,s[6]=m*P+v*I+g*$+p*ie,s[10]=m*T+v*U+g*O+p*K,s[14]=m*x+v*B+g*j+p*Z,s[3]=S*C+b*_+M*q+R*H,s[7]=S*P+b*I+M*$+R*ie,s[11]=S*T+b*U+M*O+R*K,s[15]=S*x+b*B+M*j+R*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*l*h-r*c*h-s*o*d+n*c*d+r*o*f-n*l*f)+v*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*u-s*l*u)+g*(+t*c*h-t*o*f-s*a*h+n*a*f+s*o*u-n*c*u)+p*(-r*o*u-t*l*h+t*o*d+r*a*h-n*a*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],v=e[13],g=e[14],p=e[15],S=h*g*c-v*d*c+v*l*f-o*g*f-h*l*p+o*d*p,b=m*d*c-u*g*c-m*l*f+a*g*f+u*l*p-a*d*p,M=u*v*c-m*h*c+m*o*f-a*v*f-u*o*p+a*h*p,R=m*h*l-u*v*l-m*o*d+a*v*d+u*o*g-a*h*g,C=t*S+n*b+r*M+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=S*P,e[1]=(v*d*s-h*g*s-v*r*f+n*g*f+h*r*p-n*d*p)*P,e[2]=(o*g*s-v*l*s+v*r*c-n*g*c-o*r*p+n*l*p)*P,e[3]=(h*l*s-o*d*s-h*r*c+n*d*c+o*r*f-n*l*f)*P,e[4]=b*P,e[5]=(u*g*s-m*d*s+m*r*f-t*g*f-u*r*p+t*d*p)*P,e[6]=(m*l*s-a*g*s-m*r*c+t*g*c+a*r*p-t*l*p)*P,e[7]=(a*d*s-u*l*s+u*r*c-t*d*c-a*r*f+t*l*f)*P,e[8]=M*P,e[9]=(m*h*s-u*v*s-m*n*f+t*v*f+u*n*p-t*h*p)*P,e[10]=(a*v*s-m*o*s+m*n*c-t*v*c-a*n*p+t*o*p)*P,e[11]=(u*o*s-a*h*s-u*n*c+t*h*c+a*n*f-t*o*f)*P,e[12]=R*P,e[13]=(u*v*r-m*h*r+m*n*d-t*v*d-u*n*g+t*h*g)*P,e[14]=(m*o*r-a*v*r-m*n*l+t*v*l+a*n*g-t*o*g)*P,e[15]=(a*h*r-u*o*r+u*n*l-t*h*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,d=s*c,f=s*u,m=s*h,v=a*u,g=a*h,p=o*h,S=l*c,b=l*u,M=l*h,R=n.x,C=n.y,P=n.z;return r[0]=(1-(v+p))*R,r[1]=(f+M)*R,r[2]=(m-b)*R,r[3]=0,r[4]=(f-M)*C,r[5]=(1-(d+p))*C,r[6]=(g+S)*C,r[7]=0,r[8]=(m+b)*P,r[9]=(g-S)*P,r[10]=(1-(d+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vs.set(r[0],r[1],r[2]).length(),a=Vs.set(r[4],r[5],r[6]).length(),o=Vs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bi.copy(this);let c=1/s,u=1/a,h=1/o;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Ni){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),f,m;if(o===Ni)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Xa)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Ni){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(a-s),d=(t+e)*c,f=(n+r)*u,m,v;if(o===Ni)m=(a+s)*h,v=-2*h;else if(o===Xa)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new N,bi=new Pt,Cm=new N(0,0,0),Pm=new N(1,1,1),Ir=new N,Wo=new N,Zn=new N,md=new Pt,gd=new lr,Mi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gd.setFromEuler(this),this.setFromQuaternion(gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";Za=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Im=0,vd=new N,Gs=new lr,nr=new Pt,qo=new N,za=new N,Lm=new N,Dm=new lr,xd=new N(1,0,0),bd=new N(0,1,0),yd=new N(0,0,1),_d={type:"added"},Nm={type:"removed"},Ws={type:"childadded",child:null},Eu={type:"childremoved",child:null},pn=class i extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Mi,n=new lr,r=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new Xe}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(za,qo,this.up):nr.lookAt(qo,za,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),Gs.setFromRotationMatrix(nr),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nm),Eu.child=e,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,Lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};pn.DEFAULT_UP=new N(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;yi=new N,ir=new N,Tu=new N,rr=new N,qs=new N,Xs=new N,Md=new N,Au=new N,Ru=new N,Cu=new N,Pu=new ft,Iu=new ft,Lu=new ft,Nr=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){yi.subVectors(r,t),ir.subVectors(n,t),Tu.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(ir),l=yi.dot(Tu),c=ir.dot(ir),u=ir.dot(Tu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,m=(a*u-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(a,rr.y),l.addScaledVector(o,rr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Pu.setScalar(0),Iu.setScalar(0),Lu.setScalar(0),Pu.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,n),Lu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Pu,s.x),a.addScaledVector(Iu,s.y),a.addScaledVector(Lu,s.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),ir.subVectors(e,t),yi.cross(ir).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),yi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;qs.subVectors(r,n),Xs.subVectors(s,n),Au.subVectors(e,n);let l=qs.dot(Au),c=Xs.dot(Au);if(l<=0&&c<=0)return t.copy(n);Ru.subVectors(e,r);let u=qs.dot(Ru),h=Xs.dot(Ru);if(u>=0&&h<=u)return t.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(qs,a);Cu.subVectors(e,s);let f=qs.dot(Cu),m=Xs.dot(Cu);if(m>=0&&f<=m)return t.copy(s);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Xs,o);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Md.subVectors(s,r),o=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(Md,o);let p=1/(g+v+d);return a=v*p,o=d*p,t.copy(n).addScaledVector(qs,a).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},Xo={h:0,s:0,l:0};_e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Sm(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Du(a,s,e+1/3),this.g=Du(a,s,e),this.b=Du(a,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return dt.fromWorkingColorSpace(En.copy(this),e),Math.round(it(En.r*255,0,255))*65536+Math.round(it(En.g*255,0,255))*256+Math.round(it(En.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(En.copy(this),t);let n=En.r,r=En.g,s=En.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Tn){dt.fromWorkingColorSpace(En.copy(this),e);let t=En.r,n=En.g,r=En.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(Xo);let n=gu(Lr.h,Xo.h,t),r=gu(Lr.s,Xo.s,t),s=gu(Lr.l,Xo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new _e;_e.NAMES=Sf;Um=0,Or=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=go(),this.name="",this.type="Material",this.blending=ls,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sl,this.blendDst=al,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sl&&(n.blendSrc=this.blendSrc),this.blendDst!==al&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Kn=class extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kt=new N,Yo=new je,Vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fa(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fa(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fa(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),n=Gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),n=Gn(n,this.array),r=Gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),n=Gn(n,this.array),r=Gn(r,this.array),s=Gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gu&&(e.usage=this.usage),e}},Ja=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ja=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vt=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fm=0,ci=new Pt,Nu=new pn,Ys=new N,Jn=new Ui,Ba=new Ui,fn=new N,ln=class i extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uh(e)?ja:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Nu.lookAt(e),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(Jn.min,Ba.min),Jn.expandByPoint(fn),fn.addVectors(Jn.max,Ba.max),Jn.expandByPoint(fn)):(Jn.expandByPoint(Ba.min),Jn.expandByPoint(Ba.max))}Jn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(fn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)fn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),fn.add(Ys)),r=Math.max(r,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new N,l[T]=new N;let c=new N,u=new N,h=new N,d=new je,f=new je,m=new je,v=new N,g=new N;function p(T,x,_){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),d.fromBufferAttribute(s,T),f.fromBufferAttribute(s,x),m.fromBufferAttribute(s,_),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(I),o[T].add(v),o[x].add(v),o[_].add(v),l[T].add(g),l[x].add(g),l[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,x=S.length;T<x;++T){let _=S[T],I=_.start,U=_.count;for(let B=I,q=I+U;B<q;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new N,M=new N,R=new N,C=new N;function P(T){R.fromBufferAttribute(r,T),C.copy(R);let x=o[T];b.copy(x),b.sub(R.multiplyScalar(R.dot(x))).normalize(),M.crossVectors(C,x);let I=M.dot(l[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,I)}for(let T=0,x=S.length;T<x;++T){let _=S[T],I=_.start,U=_.count;for(let B=I,q=I+U;B<q;B+=3)P(e.getX(B+0)),P(e.getX(B+1)),P(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wd=new Pt,rs=new fl,$o=new kr,Sd=new N,Zo=new N,Jo=new N,jo=new N,Uu=new N,Ko=new N,Ed=new N,Qo=new N,tt=class extends pn{constructor(e=new ln,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(Uu.fromBufferAttribute(h,e),a?Ko.addScaledVector(Uu,u):Ko.addScaledVector(Uu.sub(t),u))}t.add(Ko)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!($o.containsPoint(rs.origin)===!1&&(rs.intersectSphere($o,Sd)===null||rs.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(wd.copy(s).invert(),rs.copy(e.ray).applyMatrix4(wd),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,R=b;M<R;M+=3){let C=o.getX(M),P=o.getX(M+1),T=o.getX(M+2);r=el(this,p,e,n,c,u,h,C,P,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let S=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);r=el(this,a,e,n,c,u,h,S,b,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=S,R=b;M<R;M+=3){let C=M,P=M+1,T=M+2;r=el(this,p,e,n,c,u,h,C,P,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let S=g,b=g+1,M=g+2;r=el(this,a,e,n,c,u,h,S,b,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};Ks=class i extends ln{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2));function m(v,g,p,S,b,M,R,C,P,T,x){let _=M/P,I=R/T,U=M/2,B=R/2,q=C/2,$=P+1,O=T+1,j=0,H=0,ie=new N;for(let K=0;K<O;K++){let Z=K*I-B;for(let ae=0;ae<$;ae++){let oe=ae*_-U;ie[v]=oe*S,ie[g]=Z*b,ie[p]=q,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[g]=0,ie[p]=C>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(ae/P),h.push(1-K/T),j+=1}}for(let K=0;K<T;K++)for(let Z=0;Z<P;Z++){let ae=d+Z+$*K,oe=d+Z+$*(K+1),Y=d+(Z+1)+$*(K+1),le=d+(Z+1)+$*K;l.push(ae,oe,le),l.push(oe,Y,le),H+=6}o.addGroup(f,H,x),f+=H,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ef={clone:_s,merge:Rn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ka=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dr=new N,Td=new je,Ad=new je,an=class extends Ka{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ad),t.subVectors(Ad,Td)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Zs=1,pl=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new an($s,Zs,e,t);r.layers=this.layers,this.add(r);let s=new an($s,Zs,e,t);s.layers=this.layers,this.add(s);let a=new an($s,Zs,e,t);a.layers=this.layers,this.add(a);let o=new an($s,Zs,e,t);o.layers=this.layers,this.add(o);let l=new an($s,Zs,e,t);l.layers=this.layers,this.add(l);let c=new an($s,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qa=class extends An{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ks(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:ur});s.uniforms.tEquirect.value=t;let a=new tt(r,s),o=t.minFilter;return t.minFilter===Vr&&(t.minFilter=Nn),new pl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},eo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qs=class extends An{constructor(e=null,t=1,n=1,r,s,a,o,l,c=on,u=on,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zr=class extends Vt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new Pt,Rd=new Pt,tl=[],Cd=new Ui,Hm=new Pt,Ha=new tt,Va=new kr,to=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Cd.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Va.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(n),e.ray.intersectsSphere(Va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Js),Rd.multiplyMatrices(n,Js),Ha.matrixWorld=Rd,Ha.raycast(e,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=s,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(r*this.count),r,this.count,ra,wi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Fu=new N,Vm=new N,Gm=new Xe,Di=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Fu.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gm.getNormalMatrix(e),r=this.coplanarPoint(Fu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new kr,nl=new N,ea=class{constructor(e=new Di,t=new Di,n=new Di,r=new Di,s=new Di,a=new Di){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],d=r[7],f=r[8],m=r[9],v=r[10],g=r[11],p=r[12],S=r[13],b=r[14],M=r[15];if(n[0].setComponents(l-s,d-c,g-f,M-p).normalize(),n[1].setComponents(l+s,d+c,g+f,M+p).normalize(),n[2].setComponents(l+a,d+u,g+m,M+S).normalize(),n[3].setComponents(l-a,d-u,g-m,M-S).normalize(),n[4].setComponents(l-o,d-h,g-v,M-b).normalize(),t===Ni)n[5].setComponents(l+o,d+h,g+v,M+b).normalize();else if(t===Xa)n[5].setComponents(o,h,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fs=class extends An{constructor(e,t,n,r,s,a,o,l,c,u=os){if(u!==os&&u!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===os&&(n=zi),n===void 0&&u===hs&&(n=bs),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},no=class i extends ln{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new N,u=new je;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},mn=class i extends ln{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=t/l,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){let S=p*d-a;for(let b=0;b<c;b++){let M=b*h-s;m.push(M,-S,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let b=S+c*p,M=S+c*(p+1),R=S+1+c*(p+1),C=S+1+c*p;f.push(b,M,C),f.push(M,R,C)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class i extends ln{constructor(e=.5,t=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],c=[],u=[],h=e,d=(t-e)/r,f=new N,m=new je;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let p=s+g/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let v=0;v<r;v++){let g=v*(n+1);for(let p=0;p<n;p++){let S=p+g,b=S,M=S+n+1,R=S+n+2,C=S+1;o.push(b,M,C),o.push(M,R,C)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ro=class i extends ln{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new N,h=new N,d=new N;for(let f=0;f<=n;f++)for(let m=0;m<=r;m++){let v=m/r*s,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),o.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=r;m++){let v=(r+1)*f+m-1,g=(r+1)*(f-1)+m-1,p=(r+1)*(f-1)+m,S=(r+1)*f+m;a.push(v,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Qn=class extends Or{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oh,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ta=class extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bu:s=e,o=2*t-n;break;case Hu:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:a=e,l=2*n-t;break;case Hu:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,S=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*v+.5*m,M=f*g-f*v;for(let R=0;R!==o;++R)s[R]=p*a[u+R]+S*a[c+R]+b*a[l+R]+M*a[h+R];return s}},xl=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},bl=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wa:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wa;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Wm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let v=t[h+m];if(v!==t[d+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=ll;Br=class extends ui{constructor(e,t,n){super(e,t,n)}};Br.prototype.ValueTypeName="bool";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Wa;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;yl=class extends ui{};yl.prototype.ValueTypeName="color";_l=class extends ui{};_l.prototype.ValueTypeName="number";Ml=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)lr.slerpFlat(s,0,a,c-o,a,c,l);return s}},so=class extends ui{InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;Hr=class extends ui{constructor(e,t,n){super(e,t,n)}};Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=Wa;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;wl=class extends ui{};wl.prototype.ValueTypeName="vector";Sl=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}},Tf=new Sl,El=class{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";na=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ao=class extends na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ku=new Pt,Pd=new N,Id=new N,Tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ku),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ld=new Pt,Ga=new N,Ou=new N,Wu=class extends Tl{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new je(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ga.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ga),Ou.copy(n.position),Ou.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ou),n.updateMatrixWorld(),r.makeTranslation(-Ga.x,-Ga.y,-Ga.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}},Fi=class extends na{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ms=class extends Ka{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends Tl{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Al=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},dh="\\[\\]\\.:\\/",qm=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",Xm="[^"+dh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",fh),$m=/(WCOD+)?/.source.replace("WCOD",Xm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),jm=new RegExp("^"+Ym+$m+Zm+Jm+"$"),Km=["material","materials","bones","map"],Xu=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=jm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Km.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Xu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ob=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171")});function Jf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function tg(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}function Fv(i,e,t,n,r,s,a){let o=new _e(0),l=s===!0?0:1,c,u,h=null,d=0,f=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function v(b){let M=!1,R=m(b);R===null?p(o,l):R&&R.isColor&&(p(R,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let R=m(M);R&&(R.isCubeTexture||R.mapping===co)?(u===void 0&&(u=new tt(new Ks(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:_s(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ms.copy(M.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Ms)),u.material.toneMapped=dt.getTransfer(R.colorSpace)!==wt,(h!==R||d!==R.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new tt(new mn(2,2),new Xt({name:"BackgroundMaterial",uniforms:_s(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(R.colorSpace)!==wt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,M){b.getRGB(xc,hh(i)),n.buffers.color.setClear(xc.r,xc.g,xc.b,M,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:v,addToRenderList:g,dispose:S}}function kv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(_,I,U,B,q){let $=!1,O=h(B,U,I);s!==O&&(s=O,c(s.object)),$=f(_,B,U,q),$&&m(_,B,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(_,I,U,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,I,U){let B=U.wireframe===!0,q=n[_.id];q===void 0&&(q={},n[_.id]=q);let $=q[I.id];$===void 0&&($={},q[I.id]=$);let O=$[B];return O===void 0&&(O=d(l()),$[B]=O),O}function d(_){let I=[],U=[],B=[];for(let q=0;q<t;q++)I[q]=0,U[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:B,object:_,attributes:{},index:null}}function f(_,I,U,B){let q=s.attributes,$=I.attributes,O=0,j=U.getAttributes();for(let H in j)if(j[H].location>=0){let K=q[H],Z=$[H];if(Z===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;O++}return s.attributesNum!==O||s.index!==B}function m(_,I,U,B){let q={},$=I.attributes,O=0,j=U.getAttributes();for(let H in j)if(j[H].location>=0){let K=$[H];K===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),q[H]=Z,O++}s.attributes=q,s.attributesNum=O,s.index=B}function v(){let _=s.newAttributes;for(let I=0,U=_.length;I<U;I++)_[I]=0}function g(_){p(_,0)}function p(_,I){let U=s.newAttributes,B=s.enabledAttributes,q=s.attributeDivisors;U[_]=1,B[_]===0&&(i.enableVertexAttribArray(_),B[_]=1),q[_]!==I&&(i.vertexAttribDivisor(_,I),q[_]=I)}function S(){let _=s.newAttributes,I=s.enabledAttributes;for(let U=0,B=I.length;U<B;U++)I[U]!==_[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function b(_,I,U,B,q,$,O){O===!0?i.vertexAttribIPointer(_,I,U,q,$):i.vertexAttribPointer(_,I,U,B,q,$)}function M(_,I,U,B){v();let q=B.attributes,$=U.getAttributes(),O=I.defaultAttributeValues;for(let j in $){let H=$[j];if(H.location>=0){let ie=q[j];if(ie===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ie=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ie=_.instanceColor)),ie!==void 0){let K=ie.normalized,Z=ie.itemSize,ae=e.get(ie);if(ae===void 0)continue;let oe=ae.buffer,Y=ae.type,le=ae.bytesPerElement,Me=Y===i.INT||Y===i.UNSIGNED_INT||ie.gpuType===zl;if(ie.isInterleavedBufferAttribute){let de=ie.data,Ue=de.stride,ke=ie.offset;if(de.isInstancedInterleavedBuffer){for(let Ve=0;Ve<H.locationSize;Ve++)p(H.location+Ve,de.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ve=0;Ve<H.locationSize;Ve++)g(H.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Ve=0;Ve<H.locationSize;Ve++)b(H.location+Ve,Z/H.locationSize,Y,K,Ue*le,(ke+Z/H.locationSize*Ve)*le,Me)}else{if(ie.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)p(H.location+de,ie.meshPerAttribute);_.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let de=0;de<H.locationSize;de++)g(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let de=0;de<H.locationSize;de++)b(H.location+de,Z/H.locationSize,Y,K,Z*le,Z/H.locationSize*de*le,Me)}}else if(O!==void 0){let K=O[j];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(H.location,K);break;case 3:i.vertexAttrib3fv(H.location,K);break;case 4:i.vertexAttrib4fv(H.location,K);break;default:i.vertexAttrib1fv(H.location,K)}}}}S()}function R(){T();for(let _ in n){let I=n[_];for(let U in I){let B=I[U];for(let q in B)u(B[q].object),delete B[q];delete I[U]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let I=n[_.id];for(let U in I){let B=I[U];for(let q in B)u(B[q].object),delete B[q];delete I[U]}delete n[_.id]}function P(_){for(let I in n){let U=n[I];if(U[_.id]===void 0)continue;let B=U[_.id];for(let q in B)u(B[q].object),delete B[q];delete U[_.id]}}function T(){x(),a=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function Ov(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*d[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==Wn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let T=P===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Oi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wi&&!T)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:R,maxSamples:C}}function Bv(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Di,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let S=s?0:n,b=S*4,M=p.clippingState||null;l.value=M,M=u(m,d,b,f);for(let R=0;R!==b;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=f;b!==v;++b,M+=4)a.copy(h[b]).applyMatrix4(S,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Hv(i){let e=new WeakMap;function t(a,o){return o===Fl?a.mapping=gs:o===kl&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fl||o===kl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ml(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function Vv(i){let e=[],t=[],n=[],r=i,s=i-aa+1+Af.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-aa?l=Af[a-i+aa-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*f),b=new Float32Array(g*m*f),M=new Float32Array(p*m*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,T=C>2?0:-1,x=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];S.set(x,v*m*C),b.set(d,g*m*C);let _=[C,C,C,C,C,C];M.set(_,p*m*C)}let R=new ln;R.setAttribute("position",new Vt(S,v)),R.setAttribute("uv",new Vt(b,g)),R.setAttribute("faceIndex",new Vt(M,p)),e.push(R),r>aa&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pf(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Gv(i,e,t){let n=new Float32Array(Es),r=new N(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function If(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Lf(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ur,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Wv(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fl||l===kl,u=l===gs||l===vs;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new _c(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new _c(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function qv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Xv(i,e,t,n){let r={},s=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,v=0;if(f!==null){let S=f.array;v=f.version;for(let b=0,M=S.length;b<M;b+=3){let R=S[b+0],C=S[b+1],P=S[b+2];d.push(R,C,C,P,P,R)}}else if(m!==void 0){let S=m.array;v=m.version;for(let b=0,M=S.length/3-1;b<M;b+=3){let R=b+0,C=b+1,P=b+2;d.push(R,C,C,P,P,R)}}else return;let g=new(uh(d)?ja:Ja)(d,1);g.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let d=s.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Yv(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,d*a,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*v[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $v(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Zv(i,e,t){let n=new WeakMap,r=new ft;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let C=new Float32Array(M*R*4*h),P=new ds(C,M,R,h);P.type=wi,P.needsUpdate=!0;let T=b*4;for(let _=0;_<h;_++){let I=g[_],U=p[_],B=S[_],q=M*R*4*_;for(let $=0;$<I.count;$++){let O=$*T;f===!0&&(r.fromBufferAttribute(I,$),C[q+O+0]=r.x,C[q+O+1]=r.y,C[q+O+2]=r.z,C[q+O+3]=0),m===!0&&(r.fromBufferAttribute(U,$),C[q+O+4]=r.x,C[q+O+5]=r.y,C[q+O+6]=r.z,C[q+O+7]=0),v===!0&&(r.fromBufferAttribute(B,$),C[q+O+8]=r.x,C[q+O+9]=r.y,C[q+O+10]=r.z,C[q+O+11]=B.itemSize===4?r.w:1)}}d={count:h,texture:P,size:new je(M,R)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Jv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}function la(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Nf[r];if(s===void 0&&(s=new Float32Array(r),Nf[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wc(i,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),un(t,n)}}function nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),un(t,n)}}function ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),un(t,n)}}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function dx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Df.compareFunction=lh,s=Df):s=jf,t.setTexture2D(e||s,r)}function fx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Qf,r)}function px(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ep,r)}function mx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Kf,r)}function gx(i){switch(i){case 5126:return jv;case 35664:return Kv;case 35665:return Qv;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return ux;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function vx(i,e){i.uniform1fv(this.addr,e)}function xx(i,e){let t=la(e,this.size,2);i.uniform2fv(this.addr,t)}function bx(i,e){let t=la(e,this.size,3);i.uniform3fv(this.addr,t)}function yx(i,e){let t=la(e,this.size,4);i.uniform4fv(this.addr,t)}function _x(i,e){let t=la(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mx(i,e){let t=la(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wx(i,e){let t=la(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sx(i,e){i.uniform1iv(this.addr,e)}function Ex(i,e){i.uniform2iv(this.addr,e)}function Tx(i,e){i.uniform3iv(this.addr,e)}function Ax(i,e){i.uniform4iv(this.addr,e)}function Rx(i,e){i.uniform1uiv(this.addr,e)}function Cx(i,e){i.uniform2uiv(this.addr,e)}function Px(i,e){i.uniform3uiv(this.addr,e)}function Ix(i,e){i.uniform4uiv(this.addr,e)}function Lx(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||jf,s[a])}function Dx(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qf,s[a])}function Nx(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ep,s[a])}function Ux(i,e,t){let n=this.cache,r=e.length,s=wc(t,r);cn(n,s)||(i.uniform1iv(this.addr,s),un(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Kf,s[a])}function Fx(i){switch(i){case 5126:return vx;case 35664:return xx;case 35665:return bx;case 35666:return yx;case 35674:return _x;case 35675:return Mx;case 35676:return wx;case 5124:case 35670:return Sx;case 35667:case 35671:return Ex;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Ux}}function zf(i,e){i.seq.push(e),i.map[e.id]=e}function kx(i,e,t){let n=i.name,r=n.length;for(_h.lastIndex=0;;){let s=_h.exec(n),a=_h.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zf(t,c===void 0?new Mh(o,i,e):new wh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Sh(o),zf(t,h)),t=h}}}function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Bx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Hx(i){dt._getMatrix(Hf,dt.workingColorSpace,i);let e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case qa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Bx(i.getShaderSource(e),a)}else return r}function Vx(i,e){let t=Hx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gx(i,e){let t;switch(e){case nf:t="Linear";break;case rf:t="Reinhard";break;case sf:t="Cineon";break;case af:t="ACESFilmic";break;case lf:t="AgX";break;case cf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Wx(){dt.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function Xx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function vo(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Eh(i){return i.replace($x,Jx)}function Jx(i,e){let t=Je[e];if(t===void 0){let n=Zx.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}function qf(i){return i.replace(jx,Kx)}function Kx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Qx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ud?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ki&&(e="SHADOWMAP_TYPE_VSM"),e}function e1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case vs:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===vs&&(e="ENVMAP_MODE_REFRACTION"),e}function n1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ul:e="ENVMAP_BLENDING_MULTIPLY";break;case ef:e="ENVMAP_BLENDING_MIX";break;case tf:e="ENVMAP_BLENDING_ADD";break}return e}function i1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function r1(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Qx(t),c=e1(t),u=t1(t),h=n1(t),d=i1(t),f=qx(t),m=Xx(s),v=r.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(vo).join(`
`),p.length>0&&(p+=`
`)):(g=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),p=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?Je.tonemapping_pars_fragment:"",t.toneMapping!==hr?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Vx("linearToOutputTexel",t.outputColorSpace),Wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),a=Eh(a),a=Gf(a,t),a=Wf(a,t),o=Eh(o),o=Gf(o,t),o=Wf(o,t),a=qf(a),o=qf(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+g+a,M=S+p+o,R=Bf(r,r.VERTEX_SHADER,b),C=Bf(r,r.FRAGMENT_SHADER,M);r.attachShader(v,R),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(I){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(v).trim(),B=r.getShaderInfoLog(R).trim(),q=r.getShaderInfoLog(C).trim(),$=!0,O=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,C);else{let j=Vf(r,R,"vertex"),H=Vf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+j+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||q==="")&&(O=!1);O&&(I.diagnostics={runnable:$,programLog:U,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:p}})}r.deleteShader(R),r.deleteShader(C),T=new oa(r,v),x=Yx(r,v)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,Ox)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}function a1(i,e,t,n,r,s,a){let o=new Za,l=new Th,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,_,I,U,B){let q=U.fog,$=B.geometry,O=x.isMeshStandardMaterial?U.environment:null,j=(x.isMeshStandardMaterial?t:e).get(x.envMap||O),H=j&&j.mapping===co?j.image.height:null,ie=m[x.type];x.precision!==null&&(f=r.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let K=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Z=K!==void 0?K.length:0,ae=0;$.morphAttributes.position!==void 0&&(ae=1),$.morphAttributes.normal!==void 0&&(ae=2),$.morphAttributes.color!==void 0&&(ae=3);let oe,Y,le,Me;if(ie){let Mt=Bi[ie];oe=Mt.vertexShader,Y=Mt.fragmentShader}else oe=x.vertexShader,Y=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),Me=l.getFragmentShaderID(x);let de=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),ke=B.isInstancedMesh===!0,Ve=B.isBatchedMesh===!0,gt=!!x.map,Ye=!!x.matcap,qt=!!j,L=!!x.aoMap,ai=!!x.lightMap,ot=!!x.bumpMap,lt=!!x.normalMap,Ie=!!x.displacementMap,Lt=!!x.emissiveMap,Le=!!x.metalnessMap,A=!!x.roughnessMap,w=x.anisotropy>0,V=x.clearcoat>0,ee=x.dispersion>0,se=x.iridescence>0,J=x.sheen>0,Re=x.transmission>0,xe=w&&!!x.anisotropyMap,Se=V&&!!x.clearcoatMap,ut=V&&!!x.clearcoatNormalMap,ue=V&&!!x.clearcoatRoughnessMap,Ee=se&&!!x.iridescenceMap,Fe=se&&!!x.iridescenceThicknessMap,ze=J&&!!x.sheenColorMap,Te=J&&!!x.sheenRoughnessMap,ct=!!x.specularMap,Ze=!!x.specularColorMap,Ct=!!x.specularIntensityMap,D=Re&&!!x.transmissionMap,ge=Re&&!!x.thicknessMap,X=!!x.gradientMap,te=!!x.alphaMap,ye=x.alphaTest>0,be=!!x.alphaHash,$e=!!x.extensions,Bt=hr;x.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let wn={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:Y,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&B._colorsTexture!==null,instancing:ke,instancingColor:ke&&B.instanceColor!==null,instancingMorph:ke&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ar,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:Ye,envMap:qt,envMapMode:qt&&j.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:ai,bumpMap:ot,normalMap:lt,displacementMap:d&&Ie,emissiveMap:Lt,normalMapObjectSpace:lt&&x.normalMapType===df,normalMapTangentSpace:lt&&x.normalMapType===oh,metalnessMap:Le,roughnessMap:A,anisotropy:w,anisotropyMap:xe,clearcoat:V,clearcoatMap:Se,clearcoatNormalMap:ut,clearcoatRoughnessMap:ue,dispersion:ee,iridescence:se,iridescenceMap:Ee,iridescenceThicknessMap:Fe,sheen:J,sheenColorMap:ze,sheenRoughnessMap:Te,specularMap:ct,specularColorMap:Ze,specularIntensityMap:Ct,transmission:Re,transmissionMap:D,thicknessMap:ge,gradientMap:X,opaque:x.transparent===!1&&x.blending===ls&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:ye,alphaHash:be,combine:x.combine,mapUv:gt&&v(x.map.channel),aoMapUv:L&&v(x.aoMap.channel),lightMapUv:ai&&v(x.lightMap.channel),bumpMapUv:ot&&v(x.bumpMap.channel),normalMapUv:lt&&v(x.normalMap.channel),displacementMapUv:Ie&&v(x.displacementMap.channel),emissiveMapUv:Lt&&v(x.emissiveMap.channel),metalnessMapUv:Le&&v(x.metalnessMap.channel),roughnessMapUv:A&&v(x.roughnessMap.channel),anisotropyMapUv:xe&&v(x.anisotropyMap.channel),clearcoatMapUv:Se&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:ut&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(x.sheenRoughnessMap.channel),specularMapUv:ct&&v(x.specularMap.channel),specularColorMapUv:Ze&&v(x.specularColorMap.channel),specularIntensityMapUv:Ct&&v(x.specularIntensityMap.channel),transmissionMapUv:D&&v(x.transmissionMap.channel),thicknessMapUv:ge&&v(x.thicknessMap.channel),alphaMapUv:te&&v(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(lt||w),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!$.attributes.uv&&(gt||te),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ue,skinning:B.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ae,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===Un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wn.vertexUv1s=c.has(1),wn.vertexUv2s=c.has(2),wn.vertexUv3s=c.has(3),c.clear(),wn}function p(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)_.push(I),_.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(S(_,x),b(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function S(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function b(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){let _=m[x.type],I;if(_){let U=Bi[_];I=Ef.clone(U.uniforms)}else I=x.uniforms;return I}function R(x,_){let I;for(let U=0,B=u.length;U<B;U++){let q=u[U];if(q.cacheKey===_){I=q,++I.usedTimes;break}}return I===void 0&&(I=new r1(i,_,x,s),u.push(I)),I}function C(x){if(--x.usedTimes===0){let _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function P(x){l.remove(x)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:T}}function o1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function l1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $f(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h,d,f,m,v,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,d,f,m,v,g){let p=a(h,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(h,d,f,m,v,g){let p=a(h,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||l1),n.length>1&&n.sort(d||Yf),r.length>1&&r.sort(d||Yf)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function c1(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new $f,i.set(n,[a])):r>=s.length?(a=new $f,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function u1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new _e};break;case"SpotLight":t={position:new N,direction:new N,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function h1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function f1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function p1(i){let e=new u1,t=h1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let r=new N,s=new Pt,a=new Pt;function o(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,S=0,b=0,M=0,R=0,C=0,P=0;c.sort(f1);for(let x=0,_=c.length;x<_;x++){let I=c[x],U=I.color,B=I.intensity,q=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],B);P++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,H=t.get(I);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=O,f++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(U).multiplyScalar(B),O.distance=q,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[v]=O;let j=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,j.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[v]=j.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=$,M++}v++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(U).multiplyScalar(B),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=O,g++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let j=I.shadow,H=t.get(I);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=O,m++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(B),O.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==v||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==R||T.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,T.directionalLength=f,T.pointLength=m,T.spotLength=v,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=R,T.numLightProbes=P,n.version=d1++)}function l(c,u){let h=0,d=0,f=0,m=0,v=0,g=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let b=c[p];if(b.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),h++}else if(b.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),s.copy(b.matrixWorld),s.premultiply(g),a.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:n}}function Zf(i){let e=new p1(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function m1(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Zf(i),e.set(r,[o])):s>=a.length?(o=new Zf(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function x1(i,e,t){let n=new ea,r=new je,s=new je,a=new ft,o=new ta({depthPacking:vc}),l=new gl,c={},u=t.maxTextureSize,h={[_i]:Un,[Un]:_i,[Yt]:Yt},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:g1,fragmentShader:v1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ln;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let p=this.type;this.render=function(C,P,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ur),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=p!==ki&&this.type===ki,q=p===ki&&this.type!==ki;for(let $=0,O=C.length;$<O;$++){let j=C[$],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ie=H.getFrameExtents();if(r.multiply(ie),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ie.x),r.x=s.x*ie.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ie.y),r.y=s.y*ie.y,H.mapSize.y=s.y)),H.map===null||B===!0||q===!0){let Z=this.type!==ki?{minFilter:on,magFilter:on}:{};H.map!==null&&H.map.dispose(),H.map=new jn(r.x,r.y,Z),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let K=H.getViewportCount();for(let Z=0;Z<K;Z++){let ae=H.getViewport(Z);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),U.viewport(a),H.updateMatrices(j,Z),n=H.getFrustum(),M(P,T,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===ki&&S(H,T),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,_,I)};function S(C,P){let T=e.update(v);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new jn(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,T,d,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,T,f,v,null)}function b(C,P,T,x){let _=null,I=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)_=I;else if(_=T.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let U=_.uuid,B=P.uuid,q=c[U];q===void 0&&(q={},c[U]=q);let $=q[B];$===void 0&&($=_.clone(),q[B]=$,P.addEventListener("dispose",R)),_=$}if(_.visible=P.visible,_.wireframe=P.wireframe,x===ki?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let U=i.properties.get(_);U.light=T}return _}function M(C,P,T,x,_){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===ki)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let B=e.update(C),q=C.material;if(Array.isArray(q)){let $=B.groups;for(let O=0,j=$.length;O<j;O++){let H=$[O],ie=q[H.materialIndex];if(ie&&ie.visible){let K=b(C,ie,x,_);C.onBeforeShadow(i,C,P,T,B,K,H),i.renderBufferDirect(T,null,B,K,C,H),C.onAfterShadow(i,C,P,T,B,K,H)}}}else if(q.visible){let $=b(C,q,x,_);C.onBeforeShadow(i,C,P,T,B,$,null),i.renderBufferDirect(T,null,B,$,C,null),C.onAfterShadow(i,C,P,T,B,$,null)}}let U=C.children;for(let B=0,q=U.length;B<q;B++)M(U[B],P,T,x,_)}function R(C){C.target.removeEventListener("dispose",R);for(let T in c){let x=c[T],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}function y1(i,e){function t(){let D=!1,ge=new ft,X=null,te=new ft(0,0,0,0);return{setMask:function(ye){X!==ye&&!D&&(i.colorMask(ye,ye,ye,ye),X=ye)},setLocked:function(ye){D=ye},setClear:function(ye,be,$e,Bt,wn){wn===!0&&(ye*=Bt,be*=Bt,$e*=Bt),ge.set(ye,be,$e,Bt),te.equals(ge)===!1&&(i.clearColor(ye,be,$e,Bt),te.copy(ge))},reset:function(){D=!1,X=null,te.set(-1,0,0,0)}}}function n(){let D=!1,ge=!1,X=null,te=null,ye=null;return{setReversed:function(be){if(ge!==be){let $e=e.get("EXT_clip_control");ge?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let Bt=ye;ye=null,this.setClear(Bt)}ge=be},getReversed:function(){return ge},setTest:function(be){be?de(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(be){X!==be&&!D&&(i.depthMask(be),X=be)},setFunc:function(be){if(ge&&(be=b1[be]),te!==be){switch(be){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=be}},setLocked:function(be){D=be},setClear:function(be){ye!==be&&(ge&&(be=1-be),i.clearDepth(be),ye=be)},reset:function(){D=!1,X=null,te=null,ye=null,ge=!1}}}function r(){let D=!1,ge=null,X=null,te=null,ye=null,be=null,$e=null,Bt=null,wn=null;return{setTest:function(Mt){D||(Mt?de(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(Mt){ge!==Mt&&!D&&(i.stencilMask(Mt),ge=Mt)},setFunc:function(Mt,gi,Qi){(X!==Mt||te!==gi||ye!==Qi)&&(i.stencilFunc(Mt,gi,Qi),X=Mt,te=gi,ye=Qi)},setOp:function(Mt,gi,Qi){(be!==Mt||$e!==gi||Bt!==Qi)&&(i.stencilOp(Mt,gi,Qi),be=Mt,$e=gi,Bt=Qi)},setLocked:function(Mt){D=Mt},setClear:function(Mt){wn!==Mt&&(i.clearStencil(Mt),wn=Mt)},reset:function(){D=!1,ge=null,X=null,te=null,ye=null,be=null,$e=null,Bt=null,wn=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,S=null,b=null,M=null,R=null,C=null,P=new _e(0,0,0),T=0,x=!1,_=null,I=null,U=null,B=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=j>=2);let ie=null,K={},Z=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),oe=new ft().fromArray(Z),Y=new ft().fromArray(ae);function le(D,ge,X,te){let ye=new Uint8Array(4),be=i.createTexture();i.bindTexture(D,be),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<X;$e++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ge+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return be}let Me={};Me[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(cs),ot(!1),lt(Yu),de(i.CULL_FACE),L(ur);function de(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ue(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ke(D,ge){return h[D]!==ge?(i.bindFramebuffer(D,ge),h[D]=ge,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ve(D,ge){let X=f,te=!1;if(D){X=d.get(ge),X===void 0&&(X=[],d.set(ge,X));let ye=D.textures;if(X.length!==ye.length||X[0]!==i.COLOR_ATTACHMENT0){for(let be=0,$e=ye.length;be<$e;be++)X[be]=i.COLOR_ATTACHMENT0+be;X.length=ye.length,te=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,te=!0);te&&i.drawBuffers(X)}function gt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Ye={[Fr]:i.FUNC_ADD,[kd]:i.FUNC_SUBTRACT,[Od]:i.FUNC_REVERSE_SUBTRACT};Ye[zd]=i.MIN,Ye[Bd]=i.MAX;let qt={[Hd]:i.ZERO,[Vd]:i.ONE,[Gd]:i.SRC_COLOR,[sl]:i.SRC_ALPHA,[Zd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Wd]:i.ONE_MINUS_SRC_COLOR,[al]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Jd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Qd]:i.ONE_MINUS_CONSTANT_ALPHA};function L(D,ge,X,te,ye,be,$e,Bt,wn,Mt){if(D===ur){v===!0&&(Ue(i.BLEND),v=!1);return}if(v===!1&&(de(i.BLEND),v=!0),D!==Fd){if(D!==g||Mt!==x){if((p!==Fr||M!==Fr)&&(i.blendEquation(i.FUNC_ADD),p=Fr,M=Fr),Mt)switch(D){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.ONE,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ju:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,b=null,R=null,C=null,P.set(0,0,0),T=0,g=D,x=Mt}return}ye=ye||ge,be=be||X,$e=$e||te,(ge!==p||ye!==M)&&(i.blendEquationSeparate(Ye[ge],Ye[ye]),p=ge,M=ye),(X!==S||te!==b||be!==R||$e!==C)&&(i.blendFuncSeparate(qt[X],qt[te],qt[be],qt[$e]),S=X,b=te,R=be,C=$e),(Bt.equals(P)===!1||wn!==T)&&(i.blendColor(Bt.r,Bt.g,Bt.b,wn),P.copy(Bt),T=wn),g=D,x=!1}function ai(D,ge){D.side===Yt?Ue(i.CULL_FACE):de(i.CULL_FACE);let X=D.side===Un;ge&&(X=!X),ot(X),D.blending===ls&&D.transparent===!1?L(ur):L(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let te=D.stencilWrite;o.setTest(te),te&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Lt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(D){_!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),_=D)}function lt(D){D!==Dd?(de(i.CULL_FACE),D!==I&&(D===Yu?i.cullFace(i.BACK):D===Nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),I=D}function Ie(D){D!==U&&(O&&i.lineWidth(D),U=D)}function Lt(D,ge,X){D?(de(i.POLYGON_OFFSET_FILL),(B!==ge||q!==X)&&(i.polygonOffset(ge,X),B=ge,q=X)):Ue(i.POLYGON_OFFSET_FILL)}function Le(D){D?de(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function A(D){D===void 0&&(D=i.TEXTURE0+$-1),ie!==D&&(i.activeTexture(D),ie=D)}function w(D,ge,X){X===void 0&&(ie===null?X=i.TEXTURE0+$-1:X=ie);let te=K[X];te===void 0&&(te={type:void 0,texture:void 0},K[X]=te),(te.type!==D||te.texture!==ge)&&(ie!==X&&(i.activeTexture(X),ie=X),i.bindTexture(D,ge||Me[D]),te.type=D,te.texture=ge)}function V(){let D=K[ie];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(D){oe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function Te(D){Y.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function ct(D,ge){let X=c.get(ge);X===void 0&&(X=new WeakMap,c.set(ge,X));let te=X.get(D);te===void 0&&(te=i.getUniformBlockIndex(ge,D.name),X.set(D,te))}function Ze(D,ge){let te=c.get(ge).get(D);l.get(ge)!==te&&(i.uniformBlockBinding(ge,te,D.__bindingPointIndex),l.set(ge,te))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ie=null,K={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,S=null,b=null,M=null,R=null,C=null,P=new _e(0,0,0),T=0,x=!1,_=null,I=null,U=null,B=null,q=null,oe.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:Ue,bindFramebuffer:ke,drawBuffers:Ve,useProgram:gt,setBlending:L,setMaterial:ai,setFlipSided:ot,setCullFace:lt,setLineWidth:Ie,setPolygonOffset:Lt,setScissorTest:Le,activeTexture:A,bindTexture:w,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:Ee,texImage3D:Fe,updateUBOMapping:ct,uniformBlockBinding:Ze,texStorage2D:ut,texStorage3D:ue,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:xe,compressedTexSubImage3D:Se,scissor:ze,viewport:Te,reset:Ct}}function _1(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return f?new OffscreenCanvas(A,w):Ya("canvas")}function v(A,w,V){let ee=1,se=Le(A);if((se.width>V||se.height>V)&&(ee=V/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(ee*se.width),Re=Math.floor(ee*se.height);h===void 0&&(h=m(J,Re));let xe=w?m(J,Re):h;return xe.width=J,xe.height=Re,xe.getContext("2d").drawImage(A,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+Re+")."),xe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,w,V,ee,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=w;if(w===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),w===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),w===i.RGBA){let Re=se?qa:dt.getTransfer(ee);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Re===wt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(A,w){let V;return A?w===null||w===zi||w===bs?V=i.DEPTH24_STENCIL8:w===wi?V=i.DEPTH32F_STENCIL8:w===ia&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===bs?V=i.DEPTH_COMPONENT24:w===wi?V=i.DEPTH_COMPONENT32F:w===ia&&(V=i.DEPTH_COMPONENT16),V}function R(A,w){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==Nn?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function C(A){let w=A.target;w.removeEventListener("dispose",C),T(w),w.isVideoTexture&&u.delete(w)}function P(A){let w=A.target;w.removeEventListener("dispose",P),_(w)}function T(A){let w=n.get(A);if(w.__webglInit===void 0)return;let V=A.source,ee=d.get(V);if(ee){let se=ee[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&x(A),Object.keys(ee).length===0&&d.delete(V)}n.remove(A)}function x(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let V=A.source,ee=d.get(V);delete ee[w.__cacheKey],a.memory.textures--}function _(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(w.__webglFramebuffer[ee]))for(let se=0;se<w.__webglFramebuffer[ee].length;se++)i.deleteFramebuffer(w.__webglFramebuffer[ee][se]);else i.deleteFramebuffer(w.__webglFramebuffer[ee]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ee])}else{if(Array.isArray(w.__webglFramebuffer))for(let ee=0;ee<w.__webglFramebuffer.length;ee++)i.deleteFramebuffer(w.__webglFramebuffer[ee]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ee=0;ee<w.__webglColorRenderbuffer.length;ee++)w.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ee]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=A.textures;for(let ee=0,se=V.length;ee<se;ee++){let J=n.get(V[ee]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[ee])}n.remove(A)}let I=0;function U(){I=0}function B(){let A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function q(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function $(A,w){let V=n.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,A,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function O(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Y(V,A,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function j(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Y(V,A,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function H(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){le(V,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let ie={[us]:i.REPEAT,[Ur]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},K={[on]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[Vr]:i.LINEAR_MIPMAP_LINEAR},Z={[ff]:i.NEVER,[bf]:i.ALWAYS,[pf]:i.LESS,[lh]:i.LEQUAL,[mf]:i.EQUAL,[xf]:i.GEQUAL,[gf]:i.GREATER,[vf]:i.NOTEQUAL};function ae(A,w){if(w.type===wi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Nn||w.magFilter===Ol||w.magFilter===xs||w.magFilter===Vr||w.minFilter===Nn||w.minFilter===Ol||w.minFilter===xs||w.minFilter===Vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ie[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ie[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ie[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,K[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,K[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Z[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==xs&&w.minFilter!==Vr||w.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(A,w){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",C));let ee=w.source,se=d.get(ee);se===void 0&&(se={},d.set(ee,se));let J=q(w);if(J!==A.__cacheKey){se[J]===void 0&&(se[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),se[J].usedTimes++;let Re=se[A.__cacheKey];Re!==void 0&&(se[A.__cacheKey].usedTimes--,Re.usedTimes===0&&x(w)),A.__cacheKey=J,A.__webglTexture=se[J].texture}return V}function Y(A,w,V){let ee=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ee=i.TEXTURE_3D);let se=oe(A,w),J=w.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+V);let Re=n.get(J);if(J.version!==Re.__version||se===!0){t.activeTexture(i.TEXTURE0+V);let xe=dt.getPrimaries(dt.workingColorSpace),Se=w.colorSpace===dr?null:dt.getPrimaries(w.colorSpace),ut=w.colorSpace===dr||xe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let ue=v(w.image,!1,r.maxTextureSize);ue=Lt(w,ue);let Ee=s.convert(w.format,w.colorSpace),Fe=s.convert(w.type),ze=b(w.internalFormat,Ee,Fe,w.colorSpace,w.isVideoTexture);ae(ee,w);let Te,ct=w.mipmaps,Ze=w.isVideoTexture!==!0,Ct=Re.__version===void 0||se===!0,D=J.dataReady,ge=R(w,ue);if(w.isDepthTexture)ze=M(w.format===hs,w.type),Ct&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,ze,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ze,ue.width,ue.height,0,Ee,Fe,null));else if(w.isDataTexture)if(ct.length>0){Ze&&Ct&&t.texStorage2D(i.TEXTURE_2D,ge,ze,ct[0].width,ct[0].height);for(let X=0,te=ct.length;X<te;X++)Te=ct[X],Ze?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Te.width,Te.height,Ee,Fe,Te.data):t.texImage2D(i.TEXTURE_2D,X,ze,Te.width,Te.height,0,Ee,Fe,Te.data);w.generateMipmaps=!1}else Ze?(Ct&&t.texStorage2D(i.TEXTURE_2D,ge,ze,ue.width,ue.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Ee,Fe,ue.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ue.width,ue.height,0,Ee,Fe,ue.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ze&&Ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ze,ct[0].width,ct[0].height,ue.depth);for(let X=0,te=ct.length;X<te;X++)if(Te=ct[X],w.format!==Wn)if(Ee!==null)if(Ze){if(D)if(w.layerUpdates.size>0){let ye=ph(Te.width,Te.height,w.format,w.type);for(let be of w.layerUpdates){let $e=Te.data.subarray(be*ye/Te.data.BYTES_PER_ELEMENT,(be+1)*ye/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,be,Te.width,Te.height,1,Ee,$e)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Te.width,Te.height,ue.depth,Ee,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ze,Te.width,Te.height,ue.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Te.width,Te.height,ue.depth,Ee,Fe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ze,Te.width,Te.height,ue.depth,0,Ee,Fe,Te.data)}else{Ze&&Ct&&t.texStorage2D(i.TEXTURE_2D,ge,ze,ct[0].width,ct[0].height);for(let X=0,te=ct.length;X<te;X++)Te=ct[X],w.format!==Wn?Ee!==null?Ze?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Te.width,Te.height,Ee,Fe,Te.data):t.texImage2D(i.TEXTURE_2D,X,ze,Te.width,Te.height,0,Ee,Fe,Te.data)}else if(w.isDataArrayTexture)if(Ze){if(Ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ze,ue.width,ue.height,ue.depth),D)if(w.layerUpdates.size>0){let X=ph(ue.width,ue.height,w.format,w.type);for(let te of w.layerUpdates){let ye=ue.data.subarray(te*X/ue.data.BYTES_PER_ELEMENT,(te+1)*X/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ue.width,ue.height,1,Ee,Fe,ye)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Fe,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ue.width,ue.height,ue.depth,0,Ee,Fe,ue.data);else if(w.isData3DTexture)Ze?(Ct&&t.texStorage3D(i.TEXTURE_3D,ge,ze,ue.width,ue.height,ue.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,Fe,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ue.width,ue.height,ue.depth,0,Ee,Fe,ue.data);else if(w.isFramebufferTexture){if(Ct)if(Ze)t.texStorage2D(i.TEXTURE_2D,ge,ze,ue.width,ue.height);else{let X=ue.width,te=ue.height;for(let ye=0;ye<ge;ye++)t.texImage2D(i.TEXTURE_2D,ye,ze,X,te,0,Ee,Fe,null),X>>=1,te>>=1}}else if(ct.length>0){if(Ze&&Ct){let X=Le(ct[0]);t.texStorage2D(i.TEXTURE_2D,ge,ze,X.width,X.height)}for(let X=0,te=ct.length;X<te;X++)Te=ct[X],Ze?D&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee,Fe,Te):t.texImage2D(i.TEXTURE_2D,X,ze,Ee,Fe,Te);w.generateMipmaps=!1}else if(Ze){if(Ct){let X=Le(ue);t.texStorage2D(i.TEXTURE_2D,ge,ze,X.width,X.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Fe,ue)}else t.texImage2D(i.TEXTURE_2D,0,ze,Ee,Fe,ue);g(w)&&p(ee),Re.__version=J.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function le(A,w,V){if(w.image.length!==6)return;let ee=oe(A,w),se=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let J=n.get(se);if(se.version!==J.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let Re=dt.getPrimaries(dt.workingColorSpace),xe=w.colorSpace===dr?null:dt.getPrimaries(w.colorSpace),Se=w.colorSpace===dr||Re===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ut=w.isCompressedTexture||w.image[0].isCompressedTexture,ue=w.image[0]&&w.image[0].isDataTexture,Ee=[];for(let te=0;te<6;te++)!ut&&!ue?Ee[te]=v(w.image[te],!0,r.maxCubemapSize):Ee[te]=ue?w.image[te].image:w.image[te],Ee[te]=Lt(w,Ee[te]);let Fe=Ee[0],ze=s.convert(w.format,w.colorSpace),Te=s.convert(w.type),ct=b(w.internalFormat,ze,Te,w.colorSpace),Ze=w.isVideoTexture!==!0,Ct=J.__version===void 0||ee===!0,D=se.dataReady,ge=R(w,Fe);ae(i.TEXTURE_CUBE_MAP,w);let X;if(ut){Ze&&Ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,ct,Fe.width,Fe.height);for(let te=0;te<6;te++){X=Ee[te].mipmaps;for(let ye=0;ye<X.length;ye++){let be=X[ye];w.format!==Wn?ze!==null?Ze?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,be.width,be.height,ze,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,ct,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,be.width,be.height,ze,Te,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,ct,be.width,be.height,0,ze,Te,be.data)}}}else{if(X=w.mipmaps,Ze&&Ct){X.length>0&&ge++;let te=Le(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,ct,te.width,te.height)}for(let te=0;te<6;te++)if(ue){Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ee[te].width,Ee[te].height,ze,Te,Ee[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ct,Ee[te].width,Ee[te].height,0,ze,Te,Ee[te].data);for(let ye=0;ye<X.length;ye++){let $e=X[ye].image[te].image;Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,$e.width,$e.height,ze,Te,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,ct,$e.width,$e.height,0,ze,Te,$e.data)}}else{Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ze,Te,Ee[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ct,ze,Te,Ee[te]);for(let ye=0;ye<X.length;ye++){let be=X[ye];Ze?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,ze,Te,be.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,ct,ze,Te,be.image[te])}}}g(w)&&p(i.TEXTURE_CUBE_MAP),J.__version=se.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Me(A,w,V,ee,se,J){let Re=s.convert(V.format,V.colorSpace),xe=s.convert(V.type),Se=b(V.internalFormat,Re,xe,V.colorSpace),ut=n.get(w),ue=n.get(V);if(ue.__renderTarget=w,!ut.__hasExternalTextures){let Ee=Math.max(1,w.width>>J),Fe=Math.max(1,w.height>>J);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,J,Se,Ee,Fe,w.depth,0,Re,xe,null):t.texImage2D(se,J,Se,Ee,Fe,0,Re,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,se,ue.__webglTexture,0,ot(w)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,se,ue.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let ee=w.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,J=M(w.stencilBuffer,se),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=ot(w);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,J,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,A)}else{let ee=w.textures;for(let se=0;se<ee.length;se++){let J=ee[se],Re=s.convert(J.format,J.colorSpace),xe=s.convert(J.type),Se=b(J.internalFormat,Re,xe,J.colorSpace),ut=ot(w);V&&lt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Se,w.width,w.height):lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(w.depthTexture);ee.__renderTarget=w,(!ee.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),$(w.depthTexture,0);let se=ee.__webglTexture,J=ot(w);if(w.depthTexture.format===os)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(w.depthTexture.format===hs)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ke(A){let w=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let ee=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ee){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=ee}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ue(w.__webglFramebuffer,A)}else if(V){w.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ee]),w.__webglDepthbuffer[ee]===void 0)w.__webglDepthbuffer[ee]=i.createRenderbuffer(),de(w.__webglDepthbuffer[ee],A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,w,V){let ee=n.get(A);w!==void 0&&Me(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ke(A)}function gt(A){let w=A.texture,V=n.get(A),ee=n.get(w);A.addEventListener("dispose",P);let se=A.textures,J=A.isWebGLCubeRenderTarget===!0,Re=se.length>1;if(Re||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=w.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[xe]=[];for(let Se=0;Se<w.mipmaps.length;Se++)V.__webglFramebuffer[xe][Se]=i.createFramebuffer()}else V.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let xe=0;xe<w.mipmaps.length;xe++)V.__webglFramebuffer[xe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let xe=0,Se=se.length;xe<Se;xe++){let ut=n.get(se[xe]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xe=0;xe<se.length;xe++){let Se=se[xe];V.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[xe]);let ut=s.convert(Se.format,Se.colorSpace),ue=s.convert(Se.type),Ee=b(Se.internalFormat,ut,ue,Se.colorSpace,A.isXRRenderTarget===!0),Fe=ot(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ee,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,V.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),de(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let xe=0;xe<6;xe++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)Me(V.__webglFramebuffer[xe][Se],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Se);else Me(V.__webglFramebuffer[xe],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let xe=0,Se=se.length;xe<Se;xe++){let ut=se[xe],ue=n.get(ut);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),ae(i.TEXTURE_2D,ut),Me(V.__webglFramebuffer,A,ut,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),g(ut)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(xe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),ae(xe,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)Me(V.__webglFramebuffer[Se],A,w,i.COLOR_ATTACHMENT0,xe,Se);else Me(V.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,xe,0);g(w)&&p(xe),t.unbindTexture()}A.depthBuffer&&ke(A)}function Ye(A){let w=A.textures;for(let V=0,ee=w.length;V<ee;V++){let se=w[V];if(g(se)){let J=S(A),Re=n.get(se).__webglTexture;t.bindTexture(J,Re),p(J),t.unbindTexture()}}}let qt=[],L=[];function ai(A){if(A.samples>0){if(lt(A)===!1){let w=A.textures,V=A.width,ee=A.height,se=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(A),xe=w.length>1;if(xe)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Se]);let ut=n.get(w[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,V,ee,0,0,V,ee,se,i.NEAREST),l===!0&&(qt.length=0,L.length=0,qt.push(i.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(qt.push(J),L.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Se]);let ut=n.get(w[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ut,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ot(A){return Math.min(r.maxSamples,A.samples)}function lt(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ie(A){let w=a.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function Lt(A,w){let V=A.colorSpace,ee=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==ar&&V!==dr&&(dt.getTransfer(V)===wt?(ee!==Wn||se!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Le(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Ve,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=ai,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=lt}function M1(i,e){function t(n,r=dr){let s,a=dt.getTransfer(r);if(n===Oi)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.BYTE;if(n===Qu)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===zl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===Wn)return i.RGBA;if(n===ih)return i.LUMINANCE;if(n===rh)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===uo||n===ho||n===fo||n===po)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Xl||n===Yl||n===$l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===jl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===Jl)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Kl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===dc||n===fc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===mo)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ah||n===pc||n===mc||n===gc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===mo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function A1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,hh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,M=S.envMapRotation;b&&(g.envMap.value=b,ws.copy(M),ws.x*=-1,ws.y*=-1,ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),g.envMapRotation.value.setFromMatrix4(T1.makeRotationFromEuler(ws)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function R1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,b){let M=b.program;n.uniformBlockBinding(S,M)}function c(S,b){let M=r[S.id];M===void 0&&(m(S),M=u(S),r[S.id]=M,S.addEventListener("dispose",g));let R=b.program;n.updateUBOMapping(S,R);let C=e.render.frame;s[S.id]!==C&&(d(S),s[S.id]=C)}function u(S){let b=h();S.__bindingPointIndex=b;let M=i.createBuffer(),R=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let b=r[S.id],M=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,P=M.length;C<P;C++){let T=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,_=T.length;x<_;x++){let I=T[x];if(f(I,C,x,R)===!0){let U=I.__offset,B=Array.isArray(I.value)?I.value:[I.value],q=0;for(let $=0;$<B.length;$++){let O=B[$],j=v(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,U+q,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,q),q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,b,M,R){let C=S.value,P=b+"_"+M;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{let T=R[P];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return R[P]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function m(S){let b=S.uniforms,M=0,R=16;for(let P=0,T=b.length;P<T;P++){let x=Array.isArray(b[P])?b[P]:[b[P]];for(let _=0,I=x.length;_<I;_++){let U=x[_],B=Array.isArray(U.value)?U.value:[U.value];for(let q=0,$=B.length;q<$;q++){let O=B[q],j=v(O),H=M%R,ie=H%j.boundary,K=H+ie;M+=ie,K!==0&&R-K<j.storage&&(M+=R-K),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=j.storage}}}let C=M%R;return C>0&&(M+=R-C),S.__size=M,S.__cache={},this}function v(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function g(S){let b=S.target;b.removeEventListener("dispose",g);let M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ng,ig,rg,sg,ag,og,lg,cg,ug,hg,dg,fg,pg,mg,gg,vg,xg,bg,yg,_g,Mg,wg,Sg,Eg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,kg,Og,zg,Bg,Hg,Vg,Gg,Wg,qg,Xg,Yg,$g,Zg,Jg,jg,Kg,Qg,e0,t0,n0,i0,r0,s0,a0,o0,l0,c0,u0,h0,d0,f0,p0,m0,g0,v0,x0,b0,y0,_0,M0,w0,S0,E0,T0,A0,R0,C0,P0,I0,L0,D0,N0,U0,F0,k0,O0,z0,B0,H0,V0,G0,W0,q0,X0,Y0,$0,Z0,J0,j0,K0,Q0,ev,tv,nv,iv,rv,sv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,gv,vv,xv,bv,yv,_v,Mv,wv,Sv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Je,pe,Bi,xc,Ms,Uv,aa,Af,Es,gh,Rf,vh,xh,bh,yh,Ss,sa,Cf,_c,jf,Df,Kf,Qf,ep,Nf,Uf,Ff,kf,Of,Mh,wh,Sh,_h,oa,Ox,zx,Hf,yc,$x,Zx,jx,s1,Th,Ah,d1,g1,v1,b1,w1,xo,S1,E1,Rh,Ch,ws,T1,Mc,Cn=yn(()=>{mh();mh();ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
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
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,og=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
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
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mg=`#ifdef USE_IRIDESCENCE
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
#endif`,gg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Tg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ag=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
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
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,e0=`struct PhysicalMaterial {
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
}`,t0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,x0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`uniform float scale;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,Mv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Sv=`#define PHONG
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
}`,Ev=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Dv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:rg,alphamap_pars_fragment:sg,alphatest_fragment:ag,alphatest_pars_fragment:og,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:ug,batching_vertex:hg,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:yg,color_fragment:_g,color_pars_fragment:Mg,color_pars_vertex:wg,color_vertex:Sg,common:Eg,cube_uv_reflection_fragment:Tg,defaultnormal_vertex:Ag,displacementmap_pars_vertex:Rg,displacementmap_vertex:Cg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Ig,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ng,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Fg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:$g,envmap_vertex:Og,fog_vertex:zg,fog_pars_vertex:Bg,fog_fragment:Hg,fog_pars_fragment:Vg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Wg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Xg,lights_pars_begin:Yg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Jg,lights_phong_fragment:jg,lights_phong_pars_fragment:Kg,lights_physical_fragment:Qg,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:u0,map_particle_pars_fragment:h0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:v0,morphtarget_vertex:x0,normal_fragment_begin:b0,normal_fragment_maps:y0,normal_pars_fragment:_0,normal_pars_vertex:M0,normal_vertex:w0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:N0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:O0,shadowmap_vertex:z0,shadowmask_pars_fragment:B0,skinbase_vertex:H0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:q0,specularmap_pars_fragment:X0,tonemapping_fragment:Y0,tonemapping_pars_fragment:$0,transmission_fragment:Z0,transmission_pars_fragment:J0,uv_pars_fragment:j0,uv_pars_vertex:K0,uv_vertex:Q0,worldpos_vertex:ev,background_vert:tv,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:rv,cube_vert:sv,cube_frag:av,depth_vert:ov,depth_frag:lv,distanceRGBA_vert:cv,distanceRGBA_frag:uv,equirect_vert:hv,equirect_frag:dv,linedashed_vert:fv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:vv,meshlambert_frag:xv,meshmatcap_vert:bv,meshmatcap_frag:yv,meshnormal_vert:_v,meshnormal_frag:Mv,meshphong_vert:wv,meshphong_frag:Sv,meshphysical_vert:Ev,meshphysical_frag:Tv,meshtoon_vert:Av,meshtoon_frag:Rv,points_vert:Cv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Lv,sprite_vert:Dv,sprite_frag:Nv},pe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Bi={basic:{uniforms:Rn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Rn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Rn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Rn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Rn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new _e(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Rn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Rn([pe.points,pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Rn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Rn([pe.common,pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Rn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Rn([pe.sprite,pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Rn([pe.common,pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Rn([pe.lights,pe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Bi.physical={uniforms:Rn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};xc={r:0,b:0,g:0},Ms=new Mi,Uv=new Pt;aa=4,Af=[.125,.215,.35,.446,.526,.582],Es=20,gh=new ms,Rf=new _e,vh=null,xh=0,bh=0,yh=!1,Ss=(1+Math.sqrt(5))/2,sa=1/Ss,Cf=[new N(-Ss,sa,0),new N(Ss,sa,0),new N(-sa,0,Ss),new N(sa,0,Ss),new N(0,Ss,-sa),new N(0,Ss,sa),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],_c=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){vh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=If(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,xh,bh),this._renderer.xr.enabled=yh,e.scissorTest=!1,bc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Gr,format:Wn,colorSpace:ar,depthBuffer:!1},r=Pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vv(s)),this._blurMaterial=Gv(s,e,t)}return r}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,gh)}_sceneToCubeUV(e,t,n,r){let o=new an(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Rf),u.toneMapping=hr,u.autoClear=!1;let f=new Kn({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),m=new tt(new Ks,f),v=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,v=!0):(f.color.copy(Rf),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):S===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;bc(r,S*b,p>2?b:0,b,b),u.setRenderTarget(r),v&&u.render(m,o),u.render(e,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===gs||e.mapping===vs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=If());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;bc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,gh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cf[(r-s-1)%Cf.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new tt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Es-1),v=s/m,g=isFinite(s)?1+Math.floor(u*v):Es;g>Es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let p=[],S=0;for(let P=0;P<Es;++P){let T=P/v,x=Math.exp(-T*T/2);p.push(x),P===0?S+=x:P<g&&(S+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let M=this._sizeLods[r],R=3*M*(r>b-aa?r-b+aa:0),C=4*(this._cubeSize-M);bc(t,R,C,3*M,2*M),l.setRenderTarget(t),l.render(h,gh)}};jf=new An,Df=new fs(1,1),Kf=new ds,Qf=new dl,ep=new Qa,Nf=[],Uf=[],Ff=new Float32Array(16),kf=new Float32Array(9),Of=new Float32Array(4);Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gx(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fx(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);kx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};Ox=37297,zx=0;Hf=new Xe;yc=new N;$x=/^[ \t]*#include +<([\w\d./]+)>/gm;Zx=new Map;jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;s1=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ah(e),t.set(e,n)),n}},Ah=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};d1=0;g1=`void main() {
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
}`;b1={[Rl]:Cl,[Pl]:Dl,[Il]:Nl,[cs]:Ll,[Cl]:Rl,[Dl]:Pl,[Nl]:Il,[Ll]:cs};w1={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new An,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:S1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends or{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,v=new Rh,g=t.getContextAttributes(),p=null,S=null,b=[],M=[],R=new je,C=null,P=new an;P.viewport=new ft;let T=new an;T.viewport=new ft;let x=[P,T],_=new Al,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=b[Y];return le===void 0&&(le=new xo,b[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=b[Y];return le===void 0&&(le=new xo,b[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=b[Y];return le===void 0&&(le=new xo,b[Y]=le),le.getHandSpace()};function B(Y){let le=M.indexOf(Y.inputSource);if(le===-1)return;let Me=b[le];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<b.length;Y++){let le=M[Y];le!==null&&(M[Y]=null,b[Y].disconnect(le))}I=null,U=null,v.reset(),e.setRenderTarget(p),f=null,d=null,h=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",q),r.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new jn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,Me=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?hs:os,Me=g.stencil?bs:zi);let Ue={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ue),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new jn(d.textureWidth,d.textureHeight,{format:Wn,type:Oi,depthTexture:new fs(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(Y){for(let le=0;le<Y.removed.length;le++){let Me=Y.removed[le],de=M.indexOf(Me);de>=0&&(M[de]=null,b[de].disconnect(Me))}for(let le=0;le<Y.added.length;le++){let Me=Y.added[le],de=M.indexOf(Me);if(de===-1){for(let ke=0;ke<b.length;ke++)if(ke>=M.length){M.push(Me),de=ke;break}else if(M[ke]===null){M[ke]=Me,de=ke;break}if(de===-1)break}let Ue=b[de];Ue&&Ue.connect(Me)}}let O=new N,j=new N;function H(Y,le,Me){O.setFromMatrixPosition(le.matrixWorld),j.setFromMatrixPosition(Me.matrixWorld);let de=O.distanceTo(j),Ue=le.projectionMatrix.elements,ke=Me.projectionMatrix.elements,Ve=Ue[14]/(Ue[10]-1),gt=Ue[14]/(Ue[10]+1),Ye=(Ue[9]+1)/Ue[5],qt=(Ue[9]-1)/Ue[5],L=(Ue[8]-1)/Ue[0],ai=(ke[8]+1)/ke[0],ot=Ve*L,lt=Ve*ai,Ie=de/(-L+ai),Lt=Ie*-L;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Lt),Y.translateZ(Ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ue[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Le=Ve+Ie,A=gt+Ie,w=ot-Lt,V=lt+(de-Lt),ee=Ye*gt/A*Le,se=qt*gt/A*Le;Y.projectionMatrix.makePerspective(w,V,ee,se,Le,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ie(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let le=Y.near,Me=Y.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(Me=v.depthFar)),_.near=T.near=P.near=le,_.far=T.far=P.far=Me,(I!==_.near||U!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),I=_.near,U=_.far),P.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,_.layers.mask=P.layers.mask|T.layers.mask;let de=Y.parent,Ue=_.cameras;ie(_,de);for(let ke=0;ke<Ue.length;ke++)ie(Ue[ke],de);Ue.length===2?H(_,P,T):_.projectionMatrix.copy(P.projectionMatrix),K(Y,_,de)};function K(Y,le,Me){Me===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=cl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Z=null;function ae(Y,le){if(u=le.getViewerPose(c||a),m=le,u!==null){let Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let de=!1;Me.length!==_.cameras.length&&(_.cameras.length=0,de=!0);for(let ke=0;ke<Me.length;ke++){let Ve=Me[ke],gt=null;if(f!==null)gt=f.getViewport(Ve);else{let qt=h.getViewSubImage(d,Ve);gt=qt.viewport,ke===0&&(e.setRenderTargetTextures(S,qt.colorTexture,d.ignoreDepthValues?void 0:qt.depthStencilTexture),e.setRenderTarget(S))}let Ye=x[ke];Ye===void 0&&(Ye=new an,Ye.layers.enable(ke),Ye.viewport=new ft,x[ke]=Ye),Ye.matrix.fromArray(Ve.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ve.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(gt.x,gt.y,gt.width,gt.height),ke===0&&(_.matrix.copy(Ye.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),de===!0&&_.cameras.push(Ye)}let Ue=r.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){let ke=h.getDepthInformation(Me[0]);ke&&ke.isValid&&ke.texture&&v.init(e,ke,r.renderState)}}for(let Me=0;Me<b.length;Me++){let de=M[Me],Ue=b[Me];de!==null&&Ue!==void 0&&Ue.update(de,le,c||a)}Z&&Z(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let oe=new Jf;oe.setAnimationLoop(ae),this.setAnimationLoop=function(Y){Z=Y},this.dispose=function(){}}},ws=new Mi,T1=new Pt;Mc=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tn,this.toneMapping=hr,this.toneMappingExposure=1;let M=this,R=!1,C=0,P=0,T=null,x=-1,_=null,I=new ft,U=new ft,B=null,q=new _e(0),$=0,O=t.width,j=t.height,H=1,ie=null,K=null,Z=new ft(0,0,O,j),ae=new ft(0,0,O,j),oe=!1,Y=new ea,le=!1,Me=!1,de=new Pt,Ue=new Pt,ke=new N,Ve=new ft,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function qt(){return T===null?H:1}let L=n;function ai(E,F){return t.getContext(E,F)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"171"}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){let F="webgl2";if(L=ai(F,E),L===null)throw ai(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ot,lt,Ie,Lt,Le,A,w,V,ee,se,J,Re,xe,Se,ut,ue,Ee,Fe,ze,Te,ct,Ze,Ct,D;function ge(){ot=new qv(L),ot.init(),Ze=new M1(L,ot),lt=new zv(L,ot,e,Ze),Ie=new y1(L,ot),lt.reverseDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),Lt=new $v(L),Le=new o1,A=new _1(L,ot,Ie,Le,lt,Ze,Lt),w=new Hv(M),V=new Wv(M),ee=new tg(L),Ct=new kv(L,ee),se=new Xv(L,ee,Lt,Ct),J=new Jv(L,se,ee,Lt),ze=new Zv(L,lt,A),ue=new Bv(Le),Re=new a1(M,w,V,ot,lt,Ct,ue),xe=new A1(M,Le),Se=new c1,ut=new m1(ot),Fe=new Fv(M,w,V,Ie,J,f,l),Ee=new x1(M,J,lt),D=new R1(L,Lt,lt,Ie),Te=new Ov(L,ot,Lt),ct=new Yv(L,ot,Lt),Lt.programs=Re.programs,M.capabilities=lt,M.extensions=ot,M.properties=Le,M.renderLists=Se,M.shadowMap=Ee,M.state=Ie,M.info=Lt}ge();let X=new Ch(M,L);this.xr=X,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(O,j,!1))},this.getSize=function(E){return E.set(O,j)},this.setSize=function(E,F,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,j=F,t.width=Math.floor(E*H),t.height=Math.floor(F*H),G===!0&&(t.style.width=E+"px",t.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(O*H,j*H).floor()},this.setDrawingBufferSize=function(E,F,G){O=E,j=F,H=G,t.width=Math.floor(E*G),t.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(Z)},this.setViewport=function(E,F,G,W){E.isVector4?Z.set(E.x,E.y,E.z,E.w):Z.set(E,F,G,W),Ie.viewport(I.copy(Z).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(ae)},this.setScissor=function(E,F,G,W){E.isVector4?ae.set(E.x,E.y,E.z,E.w):ae.set(E,F,G,W),Ie.scissor(U.copy(ae).multiplyScalar(H).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(E){Ie.setScissorTest(oe=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,F=!0,G=!0){let W=0;if(E){let z=!1;if(T!==null){let ce=T.texture.format;z=ce===Wl||ce===Gl||ce===Vl}if(z){let ce=T.texture.type,ve=ce===Oi||ce===zi||ce===ia||ce===bs||ce===Bl||ce===Hl,we=Fe.getClearColor(),Ae=Fe.getClearAlpha(),Be=we.r,Ge=we.g,De=we.b;ve?(m[0]=Be,m[1]=Ge,m[2]=De,m[3]=Ae,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=Be,v[1]=Ge,v[2]=De,v[3]=Ae,L.clearBufferiv(L.COLOR,0,v))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Fe.dispose(),Se.dispose(),ut.dispose(),Le.dispose(),w.dispose(),V.dispose(),J.dispose(),Ct.dispose(),D.dispose(),Re.dispose(),X.dispose(),X.removeEventListener("sessionstart",rd),X.removeEventListener("sessionend",sd),es.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Lt.autoReset,F=Ee.enabled,G=Ee.autoUpdate,W=Ee.needsUpdate,z=Ee.type;ge(),Lt.autoReset=E,Ee.enabled=F,Ee.autoUpdate=G,Ee.needsUpdate=W,Ee.type=z}function be(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $e(E){let F=E.target;F.removeEventListener("dispose",$e),Bt(F)}function Bt(E){wn(E),Le.remove(E)}function wn(E){let F=Le.get(E).programs;F!==void 0&&(F.forEach(function(G){Re.releaseProgram(G)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,W,z,ce){F===null&&(F=gt);let ve=z.isMesh&&z.matrixWorld.determinant()<0,we=xm(E,F,G,W,z);Ie.setMaterial(W,ve);let Ae=G.index,Be=1;if(W.wireframe===!0){if(Ae=se.getWireframeAttribute(G),Ae===void 0)return;Be=2}let Ge=G.drawRange,De=G.attributes.position,ht=Ge.start*Be,xt=(Ge.start+Ge.count)*Be;ce!==null&&(ht=Math.max(ht,ce.start*Be),xt=Math.min(xt,(ce.start+ce.count)*Be)),Ae!==null?(ht=Math.max(ht,0),xt=Math.min(xt,Ae.count)):De!=null&&(ht=Math.max(ht,0),xt=Math.min(xt,De.count));let jt=xt-ht;if(jt<0||jt===1/0)return;Ct.setup(z,W,we,G,Ae);let Ht,mt=Te;if(Ae!==null&&(Ht=ee.get(Ae),mt=ct,mt.setIndex(Ht)),z.isMesh)W.wireframe===!0?(Ie.setLineWidth(W.wireframeLinewidth*qt()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(z.isLine){let Ne=W.linewidth;Ne===void 0&&(Ne=1),Ie.setLineWidth(Ne*qt()),z.isLineSegments?mt.setMode(L.LINES):z.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else z.isPoints?mt.setMode(L.POINTS):z.isSprite&&mt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)mt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ne=z._multiDrawStarts,bn=z._multiDrawCounts,bt=z._multiDrawCount,vi=Ae?ee.get(Ae).bytesPerElement:1,ks=Le.get(W).currentProgram.getUniforms();for(let $n=0;$n<bt;$n++)ks.setValue(L,"_gl_DrawID",$n),mt.render(Ne[$n]/vi,bn[$n])}else if(z.isInstancedMesh)mt.renderInstances(ht,jt,z.count);else if(G.isInstancedBufferGeometry){let Ne=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,bn=Math.min(G.instanceCount,Ne);mt.renderInstances(ht,jt,bn)}else mt.render(ht,jt)};function Mt(E,F,G){E.transparent===!0&&E.side===Yt&&E.forceSinglePass===!1?(E.side=Un,E.needsUpdate=!0,Oo(E,F,G),E.side=_i,E.needsUpdate=!0,Oo(E,F,G),E.side=Yt):Oo(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),p=ut.get(G),p.init(F),b.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let W=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ce=z.material;if(ce)if(Array.isArray(ce))for(let ve=0;ve<ce.length;ve++){let we=ce[ve];Mt(we,G,z),W.add(we)}else Mt(ce,G,z),W.add(ce)}),b.pop(),p=null,W},this.compileAsync=function(E,F,G=null){let W=this.compile(E,F,G);return new Promise(z=>{function ce(){if(W.forEach(function(ve){Le.get(ve).currentProgram.isReady()&&W.delete(ve)}),W.size===0){z(E);return}setTimeout(ce,10)}ot.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let gi=null;function Qi(E){gi&&gi(E)}function rd(){es.stop()}function sd(){es.start()}let es=new Jf;es.setAnimationLoop(Qi),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(E){gi=E,X.setAnimationLoop(E),E===null?es.stop():es.start()},X.addEventListener("sessionstart",rd),X.addEventListener("sessionend",sd),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,T),p=ut.get(E,b.length),p.init(F),b.push(p),Ue.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Ue),Me=this.localClippingEnabled,le=ue.init(this.clippingPlanes,Me),g=Se.get(E,S.length),g.init(),S.push(g),X.enabled===!0&&X.isPresenting===!0){let ce=M.xr.getDepthSensingMesh();ce!==null&&du(ce,F,-1/0,M.sortObjects)}du(E,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(ie,K),Ye=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ye&&Fe.addToRenderList(g,E),this.info.render.frame++,le===!0&&ue.beginShadows();let G=p.state.shadowsArray;Ee.render(G,E,F),le===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,z=g.transmissive;if(p.setupLights(),F.isArrayCamera){let ce=F.cameras;if(z.length>0)for(let ve=0,we=ce.length;ve<we;ve++){let Ae=ce[ve];od(W,z,E,Ae)}Ye&&Fe.render(E);for(let ve=0,we=ce.length;ve<we;ve++){let Ae=ce[ve];ad(g,E,Ae,Ae.viewport)}}else z.length>0&&od(W,z,E,F),Ye&&Fe.render(E),ad(g,E,F);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(M,E,F),Ct.resetDefaultState(),x=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],le===!0&&ue.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function du(E,F,G,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){W&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ue);let ve=J.update(E),we=E.material;we.visible&&g.push(E,ve,we,G,Ve.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let ve=J.update(E),we=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ve.copy(ve.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(Ue)),Array.isArray(we)){let Ae=ve.groups;for(let Be=0,Ge=Ae.length;Be<Ge;Be++){let De=Ae[Be],ht=we[De.materialIndex];ht&&ht.visible&&g.push(E,ve,ht,G,Ve.z,De)}}else we.visible&&g.push(E,ve,we,G,Ve.z,null)}}let ce=E.children;for(let ve=0,we=ce.length;ve<we;ve++)du(ce[ve],F,G,W)}function ad(E,F,G,W){let z=E.opaque,ce=E.transmissive,ve=E.transparent;p.setupLightsView(G),le===!0&&ue.setGlobalState(M.clippingPlanes,G),W&&Ie.viewport(I.copy(W)),z.length>0&&ko(z,F,G),ce.length>0&&ko(ce,F,G),ve.length>0&&ko(ve,F,G),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function od(E,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new jn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Gr:Oi,minFilter:Vr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ce=p.state.transmissionRenderTarget[W.id],ve=W.viewport||I;ce.setSize(ve.z,ve.w);let we=M.getRenderTarget();M.setRenderTarget(ce),M.getClearColor(q),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Ye&&Fe.render(G);let Ae=M.toneMapping;M.toneMapping=hr;let Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),le===!0&&ue.setGlobalState(M.clippingPlanes,W),ko(E,G,W),A.updateMultisampleRenderTarget(ce),A.updateRenderTargetMipmap(ce),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let De=0,ht=F.length;De<ht;De++){let xt=F[De],jt=xt.object,Ht=xt.geometry,mt=xt.material,Ne=xt.group;if(mt.side===Yt&&jt.layers.test(W.layers)){let bn=mt.side;mt.side=Un,mt.needsUpdate=!0,ld(jt,G,W,Ht,mt,Ne),mt.side=bn,mt.needsUpdate=!0,Ge=!0}}Ge===!0&&(A.updateMultisampleRenderTarget(ce),A.updateRenderTargetMipmap(ce))}M.setRenderTarget(we),M.setClearColor(q,$),Be!==void 0&&(W.viewport=Be),M.toneMapping=Ae}function ko(E,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ce=E.length;z<ce;z++){let ve=E[z],we=ve.object,Ae=ve.geometry,Be=W===null?ve.material:W,Ge=ve.group;we.layers.test(G.layers)&&ld(we,F,G,Ae,Be,Ge)}}function ld(E,F,G,W,z,ce){E.onBeforeRender(M,F,G,W,z,ce),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(M,F,G,W,E,ce),z.transparent===!0&&z.side===Yt&&z.forceSinglePass===!1?(z.side=Un,z.needsUpdate=!0,M.renderBufferDirect(G,F,W,z,E,ce),z.side=_i,z.needsUpdate=!0,M.renderBufferDirect(G,F,W,z,E,ce),z.side=Yt):M.renderBufferDirect(G,F,W,z,E,ce),E.onAfterRender(M,F,G,W,z,ce)}function Oo(E,F,G){F.isScene!==!0&&(F=gt);let W=Le.get(E),z=p.state.lights,ce=p.state.shadowsArray,ve=z.state.version,we=Re.getParameters(E,z.state,ce,F,G),Ae=Re.getProgramCacheKey(we),Be=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?V:w).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",$e),Be=new Map,W.programs=Be);let Ge=Be.get(Ae);if(Ge!==void 0){if(W.currentProgram===Ge&&W.lightsStateVersion===ve)return ud(E,we),Ge}else we.uniforms=Re.getUniforms(E),E.onBeforeCompile(we,M),Ge=Re.acquireProgram(we,Ae),Be.set(Ae,Ge),W.uniforms=we.uniforms;let De=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(De.clippingPlanes=ue.uniform),ud(E,we),W.needsLights=ym(E),W.lightsStateVersion=ve,W.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.directionalShadowMap.value=z.state.directionalShadowMap,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotShadowMap.value=z.state.spotShadowMap,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMap.value=z.state.pointShadowMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=Ge,W.uniformsList=null,Ge}function cd(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=oa.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ud(E,F){let G=Le.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function xm(E,F,G,W,z){F.isScene!==!0&&(F=gt),A.resetTextureUnits();let ce=F.fog,ve=W.isMeshStandardMaterial?F.environment:null,we=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ar,Ae=(W.isMeshStandardMaterial?V:w).get(W.envMap||ve),Be=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ge=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),De=!!G.morphAttributes.position,ht=!!G.morphAttributes.normal,xt=!!G.morphAttributes.color,jt=hr;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(jt=M.toneMapping);let Ht=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mt=Ht!==void 0?Ht.length:0,Ne=Le.get(W),bn=p.state.lights;if(le===!0&&(Me===!0||E!==_)){let Dn=E===_&&W.id===x;ue.setState(W,E,Dn)}let bt=!1;W.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==bn.state.version||Ne.outputColorSpace!==we||z.isBatchedMesh&&Ne.batching===!1||!z.isBatchedMesh&&Ne.batching===!0||z.isBatchedMesh&&Ne.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ne.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ne.instancing===!1||!z.isInstancedMesh&&Ne.instancing===!0||z.isSkinnedMesh&&Ne.skinning===!1||!z.isSkinnedMesh&&Ne.skinning===!0||z.isInstancedMesh&&Ne.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ne.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ne.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ne.instancingMorph===!1&&z.morphTexture!==null||Ne.envMap!==Ae||W.fog===!0&&Ne.fog!==ce||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==Be||Ne.vertexTangents!==Ge||Ne.morphTargets!==De||Ne.morphNormals!==ht||Ne.morphColors!==xt||Ne.toneMapping!==jt||Ne.morphTargetsCount!==mt)&&(bt=!0):(bt=!0,Ne.__version=W.version);let vi=Ne.currentProgram;bt===!0&&(vi=Oo(W,F,z));let ks=!1,$n=!1,Ua=!1,Ft=vi.getUniforms(),oi=Ne.uniforms;if(Ie.useProgram(vi.program)&&(ks=!0,$n=!0,Ua=!0),W.id!==x&&(x=W.id,$n=!0),ks||_!==E){Ie.buffers.depth.getReversed()?(de.copy(E.projectionMatrix),Mf(de),wf(de),Ft.setValue(L,"projectionMatrix",de)):Ft.setValue(L,"projectionMatrix",E.projectionMatrix),Ft.setValue(L,"viewMatrix",E.matrixWorldInverse);let Vn=Ft.map.cameraPosition;Vn!==void 0&&Vn.setValue(L,ke.setFromMatrixPosition(E.matrixWorld)),lt.logarithmicDepthBuffer&&Ft.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ft.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,$n=!0,Ua=!0)}if(z.isSkinnedMesh){Ft.setOptional(L,z,"bindMatrix"),Ft.setOptional(L,z,"bindMatrixInverse");let Dn=z.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Ft.setValue(L,"boneTexture",Dn.boneTexture,A))}z.isBatchedMesh&&(Ft.setOptional(L,z,"batchingTexture"),Ft.setValue(L,"batchingTexture",z._matricesTexture,A),Ft.setOptional(L,z,"batchingIdTexture"),Ft.setValue(L,"batchingIdTexture",z._indirectTexture,A),Ft.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Ft.setValue(L,"batchingColorTexture",z._colorsTexture,A));let li=G.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&ze.update(z,G,vi),($n||Ne.receiveShadow!==z.receiveShadow)&&(Ne.receiveShadow=z.receiveShadow,Ft.setValue(L,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(oi.envMap.value=Ae,oi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(oi.envMapIntensity.value=F.environmentIntensity),$n&&(Ft.setValue(L,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&bm(oi,Ua),ce&&W.fog===!0&&xe.refreshFogUniforms(oi,ce),xe.refreshMaterialUniforms(oi,W,H,j,p.state.transmissionRenderTarget[E.id]),oa.upload(L,cd(Ne),oi,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(oa.upload(L,cd(Ne),oi,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ft.setValue(L,"center",z.center),Ft.setValue(L,"modelViewMatrix",z.modelViewMatrix),Ft.setValue(L,"normalMatrix",z.normalMatrix),Ft.setValue(L,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Dn=W.uniformsGroups;for(let Vn=0,fu=Dn.length;Vn<fu;Vn++){let ts=Dn[Vn];D.update(ts,vi),D.bind(ts,vi)}}return vi}function bm(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ym(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,F,G){Le.get(E.texture).__webglTexture=F,Le.get(E.depthTexture).__webglTexture=G;let W=Le.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let G=Le.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){T=E,C=F,P=G;let W=!0,z=null,ce=!1,ve=!1;if(E){let Ae=Le.get(E);if(Ae.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Ae.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Ae.__hasExternalTextures)A.rebindTextures(E,Le.get(E.texture).__webglTexture,Le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let De=E.depthTexture;if(Ae.__boundDepthTexture!==De){if(De!==null&&Le.has(De)&&(E.width!==De.image.width||E.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);let Ge=Le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[F])?z=Ge[F][G]:z=Ge[F],ce=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?z=Le.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?z=Ge[G]:z=Ge,I.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else I.copy(Z).multiplyScalar(H).floor(),U.copy(ae).multiplyScalar(H).floor(),B=oe;if(Ie.bindFramebuffer(L.FRAMEBUFFER,z)&&W&&Ie.drawBuffers(E,z),Ie.viewport(I),Ie.scissor(U),Ie.setScissorTest(B),ce){let Ae=Le.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ae.__webglTexture,G)}else if(ve){let Ae=Le.get(E.texture),Be=F||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,G||0,Be)}x=-1},this.readRenderTargetPixels=function(E,F,G,W,z,ce,ve){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){Ie.bindFramebuffer(L.FRAMEBUFFER,we);try{let Ae=E.texture,Be=Ae.format,Ge=Ae.type;if(!lt.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&G>=0&&G<=E.height-z&&L.readPixels(F,G,W,z,Ze.convert(Be),Ze.convert(Ge),ce)}finally{let Ae=T!==null?Le.get(T).__webglFramebuffer:null;Ie.bindFramebuffer(L.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,W,z,ce,ve){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){let Ae=E.texture,Be=Ae.format,Ge=Ae.type;if(!lt.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-W&&G>=0&&G<=E.height-z){Ie.bindFramebuffer(L.FRAMEBUFFER,we);let De=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,De),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(F,G,W,z,Ze.convert(Be),Ze.convert(Ge),0);let ht=T!==null?Le.get(T).__webglFramebuffer:null;Ie.bindFramebuffer(L.FRAMEBUFFER,ht);let xt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _f(L,xt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,De),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(De),L.deleteSync(xt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let W=Math.pow(2,-G),z=Math.floor(E.image.width*W),ce=Math.floor(E.image.height*W),ve=F!==null?F.x:0,we=F!==null?F.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ve,we,z,ce),Ie.unbindTexture()};let _m=L.createFramebuffer(),Mm=L.createFramebuffer();this.copyTextureToTexture=function(E,F,G=null,W=null,z=0,ce=null){E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],F=arguments[2],ce=arguments[3]||0,G=null),ce===null&&(z!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=z,z=0):ce=0);let ve,we,Ae,Be,Ge,De,ht,xt,jt,Ht=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(G!==null)ve=G.max.x-G.min.x,we=G.max.y-G.min.y,Ae=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,Ge=G.min.y,De=G.isBox3?G.min.z:0;else{let li=Math.pow(2,-z);ve=Math.floor(Ht.width*li),we=Math.floor(Ht.height*li),E.isDataArrayTexture?Ae=Ht.depth:E.isData3DTexture?Ae=Math.floor(Ht.depth*li):Ae=1,Be=0,Ge=0,De=0}W!==null?(ht=W.x,xt=W.y,jt=W.z):(ht=0,xt=0,jt=0);let mt=Ze.convert(F.format),Ne=Ze.convert(F.type),bn;F.isData3DTexture?(A.setTexture3D(F,0),bn=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),bn=L.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),bn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let bt=L.getParameter(L.UNPACK_ROW_LENGTH),vi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ks=L.getParameter(L.UNPACK_SKIP_PIXELS),$n=L.getParameter(L.UNPACK_SKIP_ROWS),Ua=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Be),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,De);let Ft=E.isDataArrayTexture||E.isData3DTexture,oi=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let li=Le.get(E),Dn=Le.get(F),Vn=Le.get(li.__renderTarget),fu=Le.get(Dn.__renderTarget);Ie.bindFramebuffer(L.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,fu.__webglFramebuffer);for(let ts=0;ts<Ae;ts++)Ft&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(E).__webglTexture,z,De+ts),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(F).__webglTexture,ce,jt+ts)),L.blitFramebuffer(Be,Ge,ve,we,ht,xt,ve,we,L.DEPTH_BUFFER_BIT,L.NEAREST);Ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||Le.has(E)){let li=Le.get(E),Dn=Le.get(F);Ie.bindFramebuffer(L.READ_FRAMEBUFFER,_m),Ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,Mm);for(let Vn=0;Vn<Ae;Vn++)Ft?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,li.__webglTexture,z,De+Vn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,li.__webglTexture,z),oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,ce,jt+Vn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,ce),z!==0?L.blitFramebuffer(Be,Ge,ve,we,ht,xt,ve,we,L.COLOR_BUFFER_BIT,L.NEAREST):oi?L.copyTexSubImage3D(bn,ce,ht,xt,jt+Vn,Be,Ge,ve,we):L.copyTexSubImage2D(bn,ce,ht,xt,Be,Ge,ve,we);Ie.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else oi?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(bn,ce,ht,xt,jt,ve,we,Ae,mt,Ne,Ht.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(bn,ce,ht,xt,jt,ve,we,Ae,mt,Ht.data):L.texSubImage3D(bn,ce,ht,xt,jt,ve,we,Ae,mt,Ne,Ht):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,ht,xt,ve,we,mt,Ne,Ht.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,ht,xt,Ht.width,Ht.height,mt,Ht.data):L.texSubImage2D(L.TEXTURE_2D,ce,ht,xt,ve,we,mt,Ne,Ht);L.pixelStorei(L.UNPACK_ROW_LENGTH,bt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ks),L.pixelStorei(L.UNPACK_SKIP_ROWS,$n),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ua),ce===0&&F.generateMipmaps&&L.generateMipmap(bn),Ie.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,W=null,z=0){return E.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],F=arguments[3],z=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,W,z)},this.initRenderTarget=function(E){Le.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Ie.unbindTexture()},this.resetState=function(){C=0,P=0,T=null,Ie.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}});var Ih,Sc,tp=yn(()=>{Cn();Ih="varying vec2 v; void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}",Sc=class{constructor(e){this.r=e;this.s=new cr;this.cam=new ms(-1,1,1,-1,0,1);this.tint=new N(1,1,1);this.bright=new Xt({vertexShader:Ih,uniforms:{t:{value:null},k:{value:.92}},fragmentShader:"varying vec2 v; uniform sampler2D t; uniform float k; void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.)); float l=max(c.r,max(c.g,c.b)); gl_FragColor=vec4(c*smoothstep(k,k+.6,l),1.);}"});this.blur=new Xt({vertexShader:Ih,uniforms:{t:{value:null},d:{value:new je}},fragmentShader:"varying vec2 v; uniform sampler2D t; uniform vec2 d; void main(){vec3 c=texture2D(t,v).rgb*.227; c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.0703; gl_FragColor=vec4(c,1.);}"});this.final=new Xt({vertexShader:Ih,uniforms:{t:{value:null},tb:{value:null},tl:{value:null},td:{value:null},tint:{value:this.tint},sat:{value:1},bloom:{value:.55},dof:{value:1},near:{value:.5},far:{value:120},focus:{value:17},rng:{value:9},wipe:{value:0},wc:{value:new je(.5,.5)},wcol:{value:new _e("#0d0a1c")},kind:{value:0},asp:{value:1.77},vig:{value:.32},time:{value:0},flash:{value:new ft(1,1,1,0)},bri:{value:1},heat:{value:0}},fragmentShader:`varying vec2 v; uniform sampler2D t,tb,tl,td; uniform vec3 tint,wcol; uniform vec4 flash; uniform vec2 wc; uniform float sat,bloom,dof,near,far,focus,rng,wipe,kind,asp,vig,time,bri,heat;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){ vec2 u=v; if(heat>0.) u.x+=sin(v.y*90.+time*5.)*.0009*heat; float z=texture2D(td,u).r; float dist=near*far/(far-z*(far-near)); vec3 c=texture2D(t,u).rgb; float k=smoothstep(.0,1.,clamp((abs(dist-focus)-rng*.45)/rng,0.,1.))*dof; c=mix(c,texture2D(tl,u).rgb,k); c+=texture2D(tb,u).rgb*bloom; c*=tint*bri; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,sat); c=c*(1.+c*.12)/(1.+c*.3)*1.12; c=pow(max(c,0.),vec3(1.04));
 vec2 q=(v-.5)*vec2(1.,.9); c*=1.-vig*smoothstep(.12,.62,dot(q,q)*2.); c=mix(c,flash.rgb,flash.a);
 if(wipe>0.){ float m=0.; if(kind<.5){ float r=length((v-wc)*vec2(asp,1.)); m=step((1.-wipe)*1.25*max(asp,1.)*.8,r); } else if(kind<1.5){ vec2 g=floor(v*vec2(asp,1.)*14.); float a=atan(v.y-.5,(v.x-.5)*asp)/6.2832+.5; float r=length((v-.5)*vec2(asp,1.)); m=step(fract(a*3.+r*1.2)*.72+h(g)*.28,wipe*1.02); } else m=wipe; c=mix(c,wcol,m); }
 c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c)); gl_FragColor=vec4(c+(h(v*917.+time)-.5)*.008,1.); }`});this.quality={bloom:!0,dof:!0};this.q=new tt(new mn(2,2),this.bright),this.q.frustumCulled=!1,this.s.add(this.q),this.size(16,16)}size(e,t){for(let s of[this.rt,this.a,this.b,this.c,this.d])s?.dispose();let n={type:Gr,minFilter:Nn,magFilter:Nn,depthBuffer:!1};this.rt=new jn(e,t,{...n,depthBuffer:!0,magFilter:Nn}),this.rt.depthTexture=new fs(e,t,zi);let r=s=>new jn(Math.max(1,e/s|0),Math.max(1,t/s|0),n);this.a=r(4),this.b=r(4),this.c=r(3),this.d=r(3)}pass(e,t){this.q.material=e,this.r.setRenderTarget(t),this.r.render(this.s,this.cam)}render(e,t,n){let r=this.r,s=this.blur.uniforms,a=this.final.uniforms;r.setRenderTarget(this.rt),r.clear(),r.render(e,t);let o=this.a.width,l=this.a.height;if(this.quality.bloom){this.bright.uniforms.t.value=this.rt.texture,this.pass(this.bright,this.a);for(let c of[1,2.2])s.t.value=this.a.texture,s.d.value.set(c/o,0),this.pass(this.blur,this.b),s.t.value=this.b.texture,s.d.value.set(0,c/l),this.pass(this.blur,this.a)}this.quality.dof&&(s.t.value=this.rt.texture,s.d.value.set(1/this.c.width,0),this.pass(this.blur,this.d),s.t.value=this.d.texture,s.d.value.set(0,1/this.c.height),this.pass(this.blur,this.c)),a.t.value=this.rt.texture,a.tb.value=this.a.texture,a.tl.value=this.c.texture,a.td.value=this.rt.depthTexture,a.near.value=t.near,a.far.value=t.far,a.sat.value=n,a.dof.value=this.quality.dof?1:0,a.bloom.value=this.quality.bloom?.55:0,a.asp.value=t.aspect,a.time.value=performance.now()/1e3%100,this.pass(this.final,null)}}});function Vi(i){for(let e in Gt)i.uniforms[e]=Gt[e]}var Gt,C1,P1,I1,Hi,Gi=yn(()=>{Cn();Gt={uTime:{value:0},uPlayer:{value:new N},uPScr:{value:new N(0,0,0)},uGlow:{value:1.6},uCloud:{value:.25},uWind:{value:1},uAspect:{value:1.77},uFade:{value:1}},C1=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vno(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`,P1=`
float cloudShade(vec3 w){ if(uCloud<=0.)return 1.; vec2 p=w.xz*.085+vec2(uTime*.022,uTime*.012); float n=vno(p)*.65+vno(p*2.3+7.)*.35; return 1.-uCloud*smoothstep(.5,.66,n);}
`,I1=`
void seeThrough(vec3 base, vec2 scr){ if(uFade>.5 && base.z>uPlayer.z+.45 && base.z<uPlayer.z+7.){ vec2 d=(scr-uPScr.xy)*vec2(uAspect,1.); float r=length(d*vec2(1.,.8)); if(r<.17){ vec2 q=mod(floor(gl_FragCoord.xy/2.),2.); float t=(q.x+q.y*2.+.5)/4.; if(t<1.25-r*5.6)discard; } } }
`,Hi=`uniform float uTime,uGlow,uCloud,uAspect,uFade; uniform vec3 uPlayer,uPScr;
`+C1+P1+I1});function N1(i,e){let t=[],n=i[1]??"fauve";np[i[0]].forEach((s,a)=>t.push([L1[a],s])),np[n].forEach((s,a)=>{(i[1]||a<4)&&t.push([a===0?i[1]?4:1:D1[a],s])});for(let s of e.split(" ").filter(Boolean)){let[a,o]=s.split(":");t.push([+a,o])}let r=new Set;return t.sort((s,a)=>s[0]-a[0]).filter(s=>!r.has(s[1])&&r.add(s[1]))}var Ts,nt,np,L1,D1,re,ip,U1,Lh,bo,Wi,fr,Si=yn(()=>{Ts=[],nt={},np={fauve:["charge","griffe","hurlement","feinte","lechouille","ruee"],seve:["feuillard","graines","racinage","rosee","photosynthese","canopee"],braise:["flammeche","cendres","tison","trempe","fournaise","eruption"],onde:["giclee","ecume","ressac","brume","maree","maelstrom"],roche:["caillou","carapace","sables","fissure","eboulis","meteore"],rafale:["brise","pique","girouette","danse","cisaille","cyclone"],foudre:["etincelle","survolt","morsurevolt","statique","arc","orage"],givre:["frimas","verglas","gelure","manteau","stalactite","blizzard"],venin:["crachat","miasmes","crochets","spores","acide","fleau"],songe:["reverie","berceuse","presage","miroir","devoreve","cauchemar"],ombre:["griffombre","embuscade","eclipse","vorace","noirceur","neant"],lueur:["lueurette","eblouir","halo","prisme","aurore","couronne"],rouage:["engrenage","remontage","contretemps","foret","balancier","marteau"]},L1=[1,7,13,20,28,38],D1=[1,10,17,24,33,43];re=(i,e,t,n,r,s,a,o,l,c,u,h={})=>{let d=n.split(" ").map(Number),f=d.reduce((p,S)=>p+S,0),m=t.split("/"),v={commun:190,"peu commun":120,rare:70,\u00E9pique:40,l\u00E9gendaire:9}[r],g={id:i,nom:e,types:m,base:d,rar:r,comp:s,nimbe:a,capt:Math.max(6,Math.round(v*Math.min(1.15,330/f)*(f>330?330/f:1))),taille:o,poids:l,hab:c,desc:u,evo:(h.evo??[]).map(([p,S])=>({to:p,c:S})),learn:N1(m,h.own??""),heures:h.heures,stade:h.st??1,xp:Math.round(f*.34*(f>400?1.35:f>330?1.15:1)),anim:h.anim??"marche"};Ts.push(g),nt[e]=g},ip=["aube"],U1=["zenith"],Lh=["crepuscule"],bo=["nuit"],Wi=["aube","zenith"],fr=["crepuscule","nuit"];re(1,"Mousselin","seve","50 48 48 56 52 56","rare","timide",3,.6,7,"Offert par l\u2019Archiviste","La mousse de son dos boit la ros\xE9e. Quand il a peur, il s\u2019allonge et devient un talus.",{evo:[["Sylvandre",{lv:16}]]});re(2,"Sylvandre","seve","66 62 62 76 68 71","rare","gardien",4,1.3,38,"Offert par l\u2019Archiviste","Ses bois bourgeonnent au printemps et perdent leurs feuilles \xE0 l\u2019automne. On y lit la saison.",{evo:[["Cervor\xEAt",{lv:34}]],st:2,own:"18:rosee"});re(3,"Cervor\xEAt","seve/lueur","86 78 82 102 88 84","\xE9pique","gardien",5,2.4,160,"Offert par l\u2019Archiviste","L\xE0 o\xF9 il se couche, une for\xEAt se l\xE8ve. Les plus vieux bois de Cadrane sont ses anciens lits.",{st:3,own:"34:verdoiement"});re(4,"Tisonnet","braise","52 58 56 48 46 50","rare","curieux",3,.5,9,"Offert par l\u2019Archiviste","Ses \xE9cailles gardent la chaleur du jour. Roul\xE9 en boule, il remplace une bouillotte.",{evo:[["Forgolin",{lv:16}]]});re(5,"Forgolin","braise","68 78 74 58 60 66","rare","joueur",4,1.2,52,"Offert par l\u2019Archiviste","Il mart\xE8le le minerai de ses griffes et go\xFBte chaque alliage. Il est tr\xE8s difficile.",{evo:[["Pangoforge",{lv:34}]],st:2,own:"18:trempe"});re(6,"Pangoforge","braise/rouage","88 104 104 68 76 80","\xE9pique","gardien",6,2.2,240,"Offert par l\u2019Archiviste","Un haut-fourneau vivant. Les Aiguilles du Grand Cadran furent forg\xE9es sur son dos.",{st:3,own:"34:forgeage"});re(7,"Lotlune","onde","54 44 48 58 54 52","rare","joueur",3,.6,6,"Offert par l\u2019Archiviste","Le croissant de son front suit la vraie lune, celle d\u2019avant. Il est toujours en avance d\u2019un jour.",{evo:[["Nagelune",{lv:16}]],anim:"rampe"});re(8,"Nagelune","onde","70 56 62 80 72 66","rare","curieux",4,1.4,35,"Offert par l\u2019Archiviste","Ses branchies tracent des arcs argent\xE9s dans l\u2019eau noire. Les p\xEAcheurs s\u2019y rep\xE8rent.",{evo:[["S\xE9l\xE9nageoire",{lv:34}]],st:2,own:"18:brume",anim:"rampe"});re(9,"S\xE9l\xE9nageoire","onde/songe","94 70 78 106 96 76","\xE9pique","gardien",5,3.1,180,"Offert par l\u2019Archiviste","Il porte un \xE9clat de la lune perdue. Les mar\xE9es lui ob\xE9issent par politesse.",{st:3,own:"34:lunaison",anim:"flotte"});re(10,"Grignotin","fauve","45 48 42 34 40 58","commun","curieux",2,.3,2,"Plaine des Ros\xE9es","Il porte la m\xEAme noisette sur la t\xEAte toute sa vie. La perdre est une affaire d\u2019honneur.",{evo:[["Loirgueil",{lv:14}]],heures:Wi});re(11,"Loirgueil","fauve","78 86 66 50 62 84","peu commun","gardien",4,1.3,40,"Plaine des Ros\xE9es","Sa queue annel\xE9e fait office d\u2019\xE9tendard. Il accueille les orphelins de toutes les esp\xE8ces.",{st:2});re(12,"Plumiau","rafale","42 46 38 42 38 62","commun","fuyard",2,.3,1,"Plaine des Ros\xE9es","Sa houppe indique le vent avec une pr\xE9cision vexante pour les vraies girouettes.",{evo:[["Girouaile",{lv:13}]],heures:Wi,anim:"vol"});re(13,"Girouaile","rafale","58 62 52 58 52 82","peu commun","curieux",3,.9,12,"Plaine des Ros\xE9es","Quand il se perche sur un toit, le temps change dans l\u2019heure.",{evo:[["Z\xE9phalcon",{lv:30}]],st:2,anim:"vol"});re(14,"Z\xE9phalcon","rafale","76 94 68 78 68 112","rare","gardien",4,1.7,30,"Cr\xEAtes d\u2019Ardoise","Ses rubans de plumes sifflent un accord diff\xE9rent pour chaque vent.",{st:3,anim:"vol",own:"30:cisaille"});re(15,"Chenillume","lueur","44 34 42 46 44 34","commun","paisible",2,.3,2,"Plaine des Ros\xE9es, Sylvombre","Chaque anneau s\u2019allume au rythme de sa digestion. Tr\xE8s lumineuse apr\xE8s le d\xEEner.",{evo:[["Cocolampe",{lv:9}]],anim:"rampe"});re(16,"Cocolampe","lueur","56 30 78 50 66 20","peu commun","dormeur",4,.7,9,"Sylvombre","Une lanterne qui r\xEAve. L\u2019heure \xE0 laquelle elle s\u2019ouvre d\xE9cide de ce qu\u2019elle devient.",{evo:[["Solombelle",{lv:18,phase:"zenith"}],["Lunombelle",{lv:18,phase:"nuit"}],["Solombelle",{lv:18,phase:"aube"}],["Lunombelle",{lv:18,phase:"crepuscule"}]],st:2,anim:"flotte"});re(17,"Solombelle","lueur/braise","70 56 62 98 74 92","rare","joueur",3,1.3,11,"Sylvombre, le jour","N\xE9e en plein jour. Ses ailes concentrent le soleil : ne jamais la poser sur du papier.",{st:3,heures:Wi,anim:"vol"});re(18,"Lunombelle","songe/lueur","74 48 64 100 86 80","rare","paisible",3,1.3,11,"Sylvombre, la nuit","N\xE9e dans le noir. La poussi\xE8re de ses ailes donne des r\xEAves dont on se souvient.",{st:3,heures:fr,anim:"vol"});re(19,"T\xEAtarseau","onde","52 44 50 42 46 40","commun","curieux",2,.4,6,"Mares de la plaine","Il a trouv\xE9 ce seau et refuse d\u2019en sortir. Personne n\u2019ose lui dire qu\u2019il fuit.",{evo:[["Crapuisard",{lv:20}]],anim:"bond"});re(20,"Crapuisard","onde/roche","98 78 92 62 74 38","peu commun","paisible",5,1.8,210,"Vieux puits","Le seau est devenu puits. On y jette des pi\xE8ces ; il les rend, avec des v\u0153ux de son choix.",{st:2,anim:"bond"});re(21,"Champidou","seve/venin","56 40 48 48 48 36","commun","paisible",2,.4,5,"Sylvombre","Il \xE9ternue des spores et s\u2019excuse aussit\xF4t. Les spores, elles, ne s\u2019excusent pas.",{evo:[["Myc\xE9lion",{lv:24}]]});re(22,"Myc\xE9lion","venin/seve","92 94 76 74 72 70","rare","agressif",4,1.9,130,"C\u0153ur de Sylvombre","Sa crini\xE8re est un champignon unique. Son rugissement s\xE8me la for\xEAt de demain.",{st:2});re(23,"Louvio","ombre","48 56 42 46 42 62","peu commun","r\xF4deur",3,.6,10,"Lisi\xE8res, la nuit","La pointe de sa queue brille pour que sa m\xE8re le retrouve. Elle le retrouve toujours.",{evo:[["Vesperoup",{lv:26,phase:"nuit"}]],heures:fr});re(24,"Vesperoup","ombre","78 104 68 78 68 104","rare","r\xF4deur",4,1.9,70,"Hautes lisi\xE8res, la nuit","Un morceau de ciel nocturne en forme de loup. Les constellations de sa crini\xE8re n\u2019existent plus ailleurs.",{st:2,heures:bo});re(25,"Hiboulette","songe","50 32 46 58 56 42","commun","dormeur",2,.4,3,"Sylvombre, la nuit","Parfaitement ronde. Elle roule de sa branche en dormant et ne se r\xE9veille pas.",{evo:[["Cadranuit",{lv:25}]],heures:fr,anim:"vol"});re(26,"Cadranuit","songe/rouage","84 58 78 104 90 66","rare","gardien",4,1.5,45,"Clochers et ruines","Son ventre donne l\u2019heure exacte d\u2019un pays qu\u2019on n\u2019a pas encore trouv\xE9.",{st:2,heures:fr,anim:"vol"});re(27,"Coquiluit","lueur/onde","46 30 64 48 50 22","commun","paisible",3,.3,4,"Rivages et sous-bois humides","Sa coquille luit quand il pleut. Les enfants en font des processions.",{evo:[["Limaphare",{lv:22}]],anim:"rampe"});re(28,"Limaphare","lueur/onde","88 50 104 88 86 30","rare","gardien",6,2.6,320,"C\xF4te de Nacre","Un phare qui avance d\u2019un m\xE8tre par nuit. Aucun navire n\u2019a jamais coul\xE9 sous sa garde.",{st:2,anim:"rampe"});re(29,"Marcaillou","roche","50 54 58 28 38 44","commun","joueur",3,.5,18,"Collines, grottes","Il se roule dans le gravier jusqu\u2019\xE0 ce que le gravier reste.",{evo:[["Sangliroc",{lv:22}],["Sanglacial",{item:"coeur_givre"}]]});re(30,"Sangliroc","roche","92 104 98 44 62 58","peu commun","agressif",5,1.8,280,"Cr\xEAtes d\u2019Ardoise","Il ouvre les tunnels que les mineurs croient avoir creus\xE9s.",{st:2,own:"22:ruee"});re(31,"Sanglacial","givre/roche","88 96 92 66 76 64","rare","agressif",5,1.9,260,"N\xE9v\xE9 d\u2019Aubegivre","Ses d\xE9fenses de glace ne fondent pas : elles se souviennent d\u2019un hiver plus ancien.",{st:2});re(32,"Abeillon","rafale/venin","40 54 40 42 38 66","commun","agressif",2,.3,1,"Plaine des Ros\xE9es, le jour","Ray\xE9 d\u2019or, il bourdonne en do. Un essaim fait un accord parfait.",{evo:[["Ruchelle",{lv:21}]],heures:Wi,anim:"vol"});re(33,"Ruchelle","venin/lueur","78 64 84 88 82 60","peu commun","gardien",4,1.2,28,"Vergers","Sa robe est une ruche. Elle offre son miel aux polis et le reste aux autres.",{st:2,heures:Wi,anim:"vol"});re(34,"Suiechat","braise/ombre","44 52 40 50 42 66","peu commun","joueur",2,.4,4,"Chemin\xE9es, cendres","N\xE9 d\u2019un conduit mal ramon\xE9. Il laisse des empreintes, jamais de traces d\u2019effraction.",{evo:[["Fumatou",{lv:25}]],heures:fr});re(35,"Fumatou","braise/ombre","72 78 62 94 70 104","rare","r\xF4deur",3,1.3,14,"Mont Fournaise","Fait de fum\xE9e d\xE8s qu\u2019on l\u2019ignore, de chat d\xE8s qu\u2019on ouvre une bo\xEEte.",{st:2});re(36,"Cabrioche","roche/rafale","50 56 52 32 42 58","commun","joueur",3,.7,20,"Cr\xEAtes d\u2019Ardoise","Elle saute d\u2019abord et regarde ensuite. Statistiquement, \xE7a marche.",{evo:[["Spiroc",{lv:26}]],anim:"bond"});re(37,"Spiroc","roche/rafale","82 102 88 52 66 86","rare","gardien",5,1.9,140,"Hautes cr\xEAtes","Le vent souffle dans ses cornes en spirale : on dit que la montagne chante.",{st:2,anim:"bond"});re(38,"Chuchauve","ombre/rafale","42 46 38 48 42 64","commun","fuyard",2,.4,2,"Grotte des \xC9chos","Elle r\xE9p\xE8te tout ce qu\u2019elle entend, avec trois jours de retard.",{evo:[["Murmurion",{lv:23}]],heures:void 0,anim:"vol"});re(39,"Murmurion","ombre/rafale","74 74 64 92 72 102","peu commun","r\xF4deur",3,1.6,22,"Grotte des \xC9chos","Ses ailes gardent les secrets de la grotte. Il les \xE9change contre des fruits.",{st:2,anim:"vol"});re(40,"Taupignon","rouage/roche","48 56 60 30 40 38","commun","curieux",3,.5,24,"Mines de Haut\xE9caille","Ses pattes sont des pignons. Personne ne sait qui les a pos\xE9s, lui non plus.",{evo:[["Foretaupe",{lv:25}]]});re(41,"Foretaupe","rouage/roche","84 110 96 48 60 62","rare","agressif",5,1.7,190,"Mines profondes","Il fore droit devant. Les cartes des mines sont, en fait, sa biographie.",{st:2,own:"25:foret"});re(42,"Quartzille","lueur/roche","44 38 58 56 56 46","peu commun","timide",3,.5,12,"Grotte des \xC9chos","Un l\xE9zard dont les cristaux poussent \xE0 la lumi\xE8re. Il collectionne les couchers de soleil.",{evo:[["Prismosaure",{item:"prisme_pur"}]]});re(43,"Prismosaure","lueur/roche","80 66 98 108 94 56","\xE9pique","gardien",6,2.7,300,"Salles de cristal","La lumi\xE8re entre blanche et sort en arc-en-ciel, un peu flatt\xE9e.",{st:2});re(44,"Scaraboule","roche","46 58 62 34 44 38","commun","paisible",3,.4,9,"D\xE9sert d\u2019Ambrelune","Il pousse une bille de sable depuis l\u2019enfance. Il l\u2019appelle Petit Soleil.",{evo:[["Scarasol",{lv:27,phase:"zenith"}]],heures:Wi});re(45,"Scarasol","roche/braise","80 98 102 74 76 52","rare","gardien",6,1.7,170,"Temple des Sables","Petit Soleil a grandi. Le d\xE9sert lui doit la moiti\xE9 de sa chaleur.",{st:2,heures:Wi});re(46,"Gerboisable","fauve/rafale","56 74 54 48 56 112","peu commun","fuyard",2,.5,3,"D\xE9sert d\u2019Ambrelune","Ses oreilles sont des voiles. Par bon vent, il ne touche plus le sol.",{anim:"bond"});re(47,"Chacirage","songe/braise","68 72 60 94 74 96","rare","r\xF4deur",3,1.4,20,"Dunes, au cr\xE9puscule","On le voit l\xE0 o\xF9 il n\u2019est pas. L\xE0 o\xF9 il est, on ne voit rien.",{heures:fr});re(48,"Cactipic","seve","52 56 56 40 46 32","commun","timide",3,.5,11,"D\xE9sert d\u2019Ambrelune","Il adore les c\xE2lins. C\u2019est tout le drame de sa vie.",{evo:[["Saguerrier",{lv:28}]]});re(49,"Saguerrier","seve/roche","90 106 88 58 72 56","rare","gardien",5,2.5,180,"D\xE9sert profond","Il monte la garde devant les oasis. Il fleurit une nuit par an, et pleure un peu.",{st:2});re(50,"Sabrelin","venin","44 58 42 46 42 62","commun","agressif",2,.8,5,"D\xE9sert d\u2019Ambrelune","Il nage sous le sable. Seule la pointe de sa queue d\xE9passe, et ce n\u2019est pas un hasard.",{evo:[["Cobrazier",{lv:27}]],anim:"rampe"});re(51,"Cobrazier","venin/braise","78 88 70 98 74 80","rare","agressif",4,3.2,90,"Ruines ensabl\xE9es","Sa coiffe est un brasier. Les caravanes s\u2019y r\xE9chauffent, \xE0 distance raisonnable.",{st:2,anim:"rampe"});re(52,"Pincoffre","onde/rouage","46 58 66 30 46 34","commun","timide",3,.4,12,"Plages de Nacre","Il a choisi un coffre au tr\xE9sor pour coquille. Le tr\xE9sor \xE9tait d\xE9j\xE0 parti. Il insiste.",{evo:[["Crabastion",{lv:26}]]});re(53,"Crabastion","onde/rouage","82 100 116 48 78 40","rare","gardien",6,2.3,350,"Hauts-fonds","Il transporte un ch\xE2teau fort. Le pont-levis fonctionne ; le propri\xE9taire est absent.",{st:2});re(54,"M\xE9dusine","onde/foudre","48 32 42 58 58 50","commun","paisible",2,.5,2,"Lagune, la nuit","Elle danse sur les vagues. Applaudir la fait rougir, puis gr\xE9siller.",{evo:[["M\xE9dorage",{lv:28}]],heures:fr,anim:"flotte"});re(55,"M\xE9dorage","foudre/onde","84 50 72 110 96 74","rare","agressif",4,2.4,40,"Haute mer, par temps d\u2019orage","Un nuage tomb\xE9 \xE0 l\u2019eau qui n\u2019a jamais pardonn\xE9.",{st:2,heures:fr,anim:"flotte"});re(56,"Hippocorail","onde","48 50 52 48 50 56","peu commun","fuyard",3,.5,4,"R\xE9cifs de Nacre","Une petite branche de corail qui a voulu voyager.",{evo:[["Chevalgue",{lv:27}]],anim:"flotte"});re(57,"Chevalgue","onde/seve","82 90 78 78 80 92","rare","gardien",4,2,110,"R\xE9cifs de Nacre","Monture des chevaliers engloutis. Il attend encore les siens devant leurs heaumes vides.",{st:2,anim:"flotte"});re(58,"Lanterlotte","ombre/onde","50 56 46 54 46 48","peu commun","r\xF4deur",3,.5,8,"Grotte abyssale","Son leurre est si joli qu\u2019elle s\u2019y laisse prendre elle-m\xEAme.",{evo:[["Abyssaire",{lv:30}]],anim:"flotte"});re(59,"Abyssaire","ombre/onde","98 104 80 90 72 58","\xE9pique","agressif",4,3.6,260,"Grotte abyssale","La derni\xE8re lumi\xE8re que voient les imprudents. Elle est magnifique.",{st:2,anim:"flotte"});re(60,"Tort\xEElot","onde/seve","54 40 66 44 56 24","peu commun","paisible",4,.6,22,"Lagune de Nacre","Un palmier a pris racine sur son dos. Ils n\xE9gocient les siestes \xE0 l\u2019ombre.",{evo:[["Archipelte",{lv:30}]]});re(61,"Archipelte","onde/seve","118 72 114 76 92 28","\xE9pique","paisible",6,4.8,900,"Large de Port-Nacre","Figure sur certaines cartes. Les cartographes pr\xE9f\xE8rent ne plus en parler.",{st:2});re(62,"Roselane","seve/rafale","72 68 60 84 76 88","peu commun","timide",3,1.7,16,"Marais de Fangeline","Immobile entre les roseaux, elle en compte un de plus chaque matin.",{heures:Wi});re(63,"Vasouille","venin/roche","58 58 56 40 44 30","commun","dormeur",3,.7,30,"Marais de Fangeline","Prend des bains de boue de six jours. Le septi\xE8me, il se lave.",{evo:[["Alligorge",{lv:28}]]});re(64,"Alligorge","venin/roche","102 110 94 60 68 48","rare","agressif",5,3.8,420,"Marais de Fangeline","Ce que vous preniez pour une \xEEle vous regarde.",{st:2});re(65,"Libellame","rafale/rouage","62 98 62 62 58 110","rare","agressif",3,1.1,8,"Marais, \xE0 l\u2019aube","Quatre ailes, quatre lames. Tond la brume chaque matin avec un soin maniaque.",{heures:Wi,anim:"vol"});re(66,"Follette","ombre/braise","40 30 40 62 54 64","commun","curieux",2,.3,.1,"Marais, la nuit","Une petite flamme perdue qui propose toujours de montrer le chemin.",{evo:[["Feufollaire",{lv:26}]],heures:bo,anim:"flotte"});re(67,"Feufollaire","ombre/braise","70 50 72 112 88 78","rare","r\xF4deur",4,1.7,9,"Marais, la nuit","Porte la lanterne de quelqu\u2019un qui n\u2019est jamais rentr\xE9. Le cherche encore.",{st:2,heures:bo,anim:"flotte"});re(68,"N\xE9nuf\xE9e","seve/songe","50 32 48 60 60 46","peu commun","joueur",3,.3,1,"Mares du marais","Dort dans une fleur ferm\xE9e. R\xE9veill\xE9e trop t\xF4t, elle boude jusqu\u2019au soir.",{evo:[["Lotusine",{lien:120}]],heures:Wi,anim:"flotte"});re(69,"Lotusine","seve/songe","82 54 76 108 104 72","\xE9pique","paisible",4,1.4,12,"Jardins secrets","Elle n\u2019\xE9clot que pour quelqu\u2019un qui a su attendre avec elle.",{st:2,anim:"flotte"});re(70,"Veaulcan","braise/roche","58 58 58 40 44 34","commun","paisible",3,.8,60,"Mont Fournaise","Broute de la braise et rumine du basalte. Le lait est servi tr\xE8s chaud.",{evo:[["Taurogne",{lv:30}]]});re(71,"Taurogne","braise/roche","106 112 98 66 68 52","rare","agressif",6,2.6,640,"Mont Fournaise","La bosse de son dos est un volcan en activit\xE9. Son humeur aussi.",{st:2});re(72,"Fourmilave","braise/rouage","84 88 82 72 66 62","peu commun","paisible",4,1.6,95,"Mont Fournaise","Aspire la lave par une trompe de cuivre et recrache des lingots.");re(73,"Flambrose","braise/rafale","70 56 58 98 76 94","rare","paisible",3,1.8,14,"Lacs de lave","Dort debout sur une patte dans la lave. L\u2019autre a froid.",{anim:"marche"});re(74,"Manchotte","givre","54 46 52 48 50 42","commun","joueur",3,.5,9,"N\xE9v\xE9 d\u2019Aubegivre","Glisse sur le ventre pour aller plus vite, et sur le reste par accident.",{evo:[["Empergel",{lv:29}]]});re(75,"Empergel","givre","92 78 96 88 92 52","rare","gardien",5,1.8,120,"N\xE9v\xE9 d\u2019Aubegivre","Son manteau est tiss\xE9 d\u2019aurores gel\xE9es. Il ne le pr\xEAte qu\u2019aux petits.",{st:2});re(76,"Lapivre","givre","44 46 42 50 46 68","commun","fuyard",2,.4,3,"N\xE9v\xE9 d\u2019Aubegivre","Ses bonds ne laissent pas d\u2019empreintes : elles s\u2019excusent et rebouchent la neige.",{evo:[["Li\xE8vrost",{lv:28,phase:"aube"}]],anim:"bond"});re(77,"Li\xE8vrost","givre/songe","74 72 64 100 80 106","rare","gardien",3,1.4,25,"N\xE9v\xE9, \xE0 l\u2019aube","Ses bois sont du givre de fen\xEAtre. On y devine des paysages.",{st:2,anim:"bond",heures:ip});re(78,"Mammouflon","givre/fauve","66 60 56 36 48 34","commun","paisible",3,.9,70,"N\xE9v\xE9 d\u2019Aubegivre","Une boule de laine avec une trompe. La trompe est en option par grand froid.",{evo:[["Mastoneige",{lv:31}]]});re(79,"Mastoneige","givre/fauve","122 108 96 56 74 46","\xE9pique","gardien",6,3.9,1100,"Hauts n\xE9v\xE9s","Marche en t\xEAte des temp\xEAtes, pour les pr\xE9venir de ralentir.",{st:2});re(80,"Renardore","givre/lueur","76 64 68 106 90 108","\xE9pique","fuyard",4,1.5,18,"N\xE9v\xE9, la nuit","Sa queue peint l\u2019aurore. Si vous voyez le ciel onduler, il vient de passer.",{heures:bo});re(81,"Fur\xE9clair","foudre","42 54 38 54 42 72","peu commun","joueur",2,.4,2,"Cr\xEAtes, au cr\xE9puscule","Tellement rapide que son ombre a demand\xE9 \xE0 \xEAtre pay\xE9e en heures.",{evo:[["Tonnermine",{lv:27}]],heures:Lh});re(82,"Tonnermine","foudre","72 88 62 96 70 118","rare","agressif",3,1.6,17,"Cr\xEAtes, au cr\xE9puscule","Porte l\u2019orage en \xE9charpe. Pr\xE9vient d\u2019un seul claquement.",{st:2,heures:Lh});re(83,"Cervolant","foudre/rafale","66 58 54 96 72 102","rare","joueur",3,1.5,1,"Cr\xEAtes d\u2019Ardoise","Un cerf-volant dont l\u2019enfant a grandi. Il n\u2019a pas coup\xE9 la ficelle.",{anim:"vol"});re(84,"Gravelin","roche/rouage","50 52 70 34 46 26","commun","gardien",4,.6,48,"Ruines du Cadran","Une statue si petite qu\u2019on oublie qu\u2019elle est cens\xE9e monter la garde. Pas elle.",{evo:[["M\xE9galourd",{lv:32}]]});re(85,"M\xE9galourd","roche/rouage","100 114 128 62 76 28","\xE9pique","gardien",6,3.4,1400,"Ruines du Cadran","Ob\xE9it \xE0 un ordre donn\xE9 il y a mille ans. Il aimerait bien une mise \xE0 jour.",{st:2});re(86,"Tictaquin","rouage","44 46 54 48 48 56","peu commun","joueur",3,.4,7,"Ruines du Cadran","Avance de sept secondes chaque jour. Il vit d\xE9j\xE0 la semaine prochaine.",{evo:[["Horlogarde",{bris:12}]]});re(87,"Horlogarde","rouage/lueur","82 94 100 90 84 68","\xE9pique","gardien",6,2.2,230,"Ruines du Cadran","Chevalier du temps juste. Il s\u2019\xE9veille en brisant les faux Nimbes.",{st:2});re(88,"Encrelet","ombre/onde","46 42 44 60 50 58","peu commun","timide",2,.4,3,"Biblioth\xE8ques noy\xE9es","\xC9crit sans arr\xEAt, \xE0 huit mains. Le d\xE9but est tr\xE8s bon.",{evo:[["Calligrieuvre",{lv:30}]],anim:"flotte"});re(89,"Calligrieuvre","ombre/songe","80 58 72 114 92 74","\xE9pique","gardien",4,2.1,60,"Biblioth\xE8ques noy\xE9es","Archive tout ce qui sera oubli\xE9. Votre nom y est, avec une jolie majuscule.",{st:2,anim:"flotte"});re(90,"Somnours","songe","66 44 52 54 56 26","peu commun","dormeur",3,.7,25,"Jardin des Songes","Dort sur un nuage tir\xE9 de ses propres r\xEAves. Le nuage ronfle.",{evo:[["N\xE9bulours",{lv:32,phase:"nuit"}]],anim:"flotte"});re(91,"N\xE9bulours","songe/ombre","116 92 84 104 88 48","\xE9pique","paisible",5,3.2,200,"Jardin des Songes","Une galaxie roul\xE9e en boule. Ses c\xE2lins ont une gravit\xE9 certaine.",{st:2});re(92,"Masquerin","ombre/songe","68 90 62 88 68 106","rare","r\xF4deur",3,1.2,12,"Jardin des Songes, ruines","Porte le masque de la derni\xE8re personne qui a eu peur de lui.",{heures:fr});re(93,"Vouivreau","rafale","50 56 50 54 50 52","rare","curieux",3,.7,14,"Nids des hautes cr\xEAtes","Garde sa coquille sur la t\xEAte : c\u2019est la seule chose qui lui aille encore.",{evo:[["Vouivrage",{lv:28}]],anim:"marche"});re(94,"Vouivrage","rafale/foudre","70 78 68 78 68 76","\xE9pique","agressif",4,2,80,"Hautes cr\xEAtes","Apprend \xE0 voler dans les orages, parce que \xAB le calme, c\u2019est tricher \xBB.",{evo:[["Tempestriel",{lv:44}]],st:2,anim:"vol"});re(95,"Tempestriel","rafale/foudre","98 108 88 112 88 104","\xE9pique","gardien",6,4.2,310,"Au-dessus des nuages","Quand il d\xE9ploie ses ailes, le jour h\xE9site.",{st:3,anim:"vol",own:"44:orage"});re(96,"Aubelyre","seve/givre","100 82 90 118 108 112","l\xE9gendaire","gardien",6,2.8,95,"Au premier rayon","Premi\xE8re Heure. Elle marche devant le matin et accorde les oiseaux.",{st:3,own:"1:heureaube",heures:ip});re(97,"Z\xE9nithar","braise/lueur","104 114 96 116 90 100","l\xE9gendaire","gardien",6,3.1,260,"Au plus haut du jour","Deuxi\xE8me Heure. Il ne projette aucune ombre et n\u2019en tol\xE8re aucune.",{st:3,own:"1:heurezenith",heures:U1});re(98,"Vesprelle","foudre/venin","98 96 88 120 100 114","l\xE9gendaire","gardien",6,5.4,150,"Quand le ciel saigne","Troisi\xE8me Heure. Ce long soupir pourpre est ce qui s\xE9pare hier de demain.",{st:3,own:"1:heuresoir",heures:Lh,anim:"flotte"});re(99,"Minuitaure","ombre/onde","116 122 104 86 92 92","l\xE9gendaire","gardien",6,3.3,480,"\xC0 minuit juste","Quatri\xE8me Heure. Il garde le labyrinthe o\xF9 dorment les jours pass\xE9s.",{st:3,own:"1:heurenuit",heures:bo});re(100,"Chronimbe","rouage/lueur","112 100 112 124 112 104","l\xE9gendaire","gardien",6,4,0,"C\u0153ur du Grand Cadran","Le Nimbe du monde. Il ne mesure pas le temps : il l\u2019\xE9coute.",{st:3,own:"1:horsdutemps",anim:"flotte"})});var At,he,en,pr,qn,mr,Wr=yn(()=>{At={},he=(i,e,t,n,r,s,a,o,l,c=[],u={})=>{At[i]={id:i,nom:e,type:t,cat:n,pow:r,acc:s,cost:a,desc:o,fx:l,eff:c,...u}},en=(i,e)=>({k:"st",s:i,p:e}),pr=(i,e,t)=>({k:"mod",qui:"foe",st:i,n:e,p:t}),qn=(i,e,t)=>({k:"mod",qui:"soi",st:i,n:e,p:t});he("charge","Charge","fauve","phy",40,100,0,"Percute la cible de tout son poids.","choc");he("griffe","Griffes vives","fauve","phy",55,100,2,"Lac\xE8re la cible. Coup critique fr\xE9quent.","griffe",[],{crit:2});he("hurlement","Hurlement","fauve","sta",0,100,1,"Un cri de meute qui augmente l\u2019Attaque de deux crans.","aura",[qn("atk",2)]);he("ruee","Ru\xE9e sauvage","fauve","phy",95,90,5,"Charge furieuse qui blesse un peu l\u2019attaquant.","choc",[{k:"recul",v:.2}]);he("feinte","Feinte","fauve","phy",40,100,1,"Frappe avant tout le monde.","griffe",[],{prio:1});he("lechouille","Pansement","fauve","sta",0,100,3,"L\xE8che ses plaies : rend 40 % des PV.","soin",[{k:"soin",v:.4}]);he("feuillard","Feuillard","seve","phy",40,100,0,"Gifle la cible d\u2019une feuille souple.","feuille");he("graines","Vol\xE9e de graines","seve","phy",22,95,2,"Tire de 2 \xE0 5 graines dures.","feuille",[{k:"multi",a:2,b:5}]);he("photosynthese","Photosynth\xE8se","seve","sta",0,100,3,"Rend 35 % des PV, bien plus \xE0 l\u2019Aube et au Z\xE9nith.","soin",[{k:"soin",v:.35},{k:"phasebonus"}]);he("racinage","Racinage","seve","sta",0,90,2,"Des racines immobilisent la cible et la drainent.","racine",[en("racines",1)]);he("rosee","Lame de ros\xE9e","seve","spe",70,100,3,"Une goutte d\u2019aube tranchante. Rend un peu de PV.","feuille",[{k:"drain",v:.3}]);he("canopee","Chute de canop\xE9e","seve","phy",100,90,6,"Abat une for\xEAt enti\xE8re sur la cible.","racine",[{k:"nimbe",n:1}]);he("flammeche","Flamm\xE8che","braise","spe",40,100,0,"Projette une petite flamme.","feu",[en("brulure",.1)]);he("tison","Croc-tison","braise","phy",65,95,2,"Une morsure port\xE9e au rouge. Br\xFBle parfois.","feu",[en("brulure",.25)]);he("fournaise","Fournaise","braise","spe",80,100,4,"Un souffle de haut-fourneau.","feu",[en("brulure",.2)]);he("trempe","Trempe","braise","sta",0,100,2,"Chauffe puis durcit son corps : Attaque et D\xE9fense +1.","aura",[qn("atk",1),qn("def",1)]);he("eruption","\xC9ruption","braise","spe",115,85,7,"Lib\xE8re un torrent de lave. Baisse sa propre \xC2me.","eruption",[qn("esp",-1)]);he("cendres","Voile de cendres","braise","sta",0,95,1,"Aveugle la cible : Pr\xE9cision \u22122.","fumee",[pr("pre",-2)]);he("giclee","Gicl\xE9e","onde","spe",40,100,0,"Un jet d\u2019eau bien vis\xE9.","eau");he("ressac","Ressac","onde","phy",65,100,2,"Frappe comme une vague. Ralentit parfois.","eau",[pr("vit",-1,.3)]);he("maree","Grande mar\xE9e","onde","spe",85,100,4,"Une vague que la lune gonfle.","eau");he("brume","Bain de brume","onde","sta",0,100,2,"Soigne les alt\xE9rations et rend 25 % des PV.","soin",[{k:"purge"},{k:"soin",v:.25}]);he("maelstrom","Maelstr\xF6m","onde","spe",110,85,6,"Un tourbillon qui brise les Nimbes.","eau",[{k:"nimbe",n:1}]);he("ecume","Bouclier d\u2019\xE9cume","onde","sta",0,100,1,"Se prot\xE8ge ce tour-ci et regagne 1 point de Nimbe.","garde",[{k:"garde"},{k:"nimbesoi",n:1}],{prio:3});he("caillou","Jet de caillou","roche","phy",40,100,0,"Lance une pierre.","roche");he("eboulis","\xC9boulis","roche","phy",75,90,3,"Des rochers d\xE9valent sur la cible.","roche",[pr("vit",-1,.3)]);he("carapace","Carapace","roche","sta",0,100,1,"Durcit sa peau : D\xE9fense +2.","garde",[qn("def",2)]);he("fissure","Fissure","roche","phy",55,100,3,"\xC9br\xE8che le Nimbe adverse (\u22122).","roche",[{k:"nimbe",n:2}]);he("meteore","M\xE9t\xE9ore","roche","phy",115,80,6,"Arrache une \xE9toile au ciel.","roche",[en("engourdi",.2)]);he("sables","Sables mouvants","roche","spe",60,100,2,"Englue la cible dans le sable.","roche",[pr("vit",-1,.6)]);he("brise","Brise","rafale","spe",40,100,0,"Un souffle cinglant.","vent");he("pique","Piqu\xE9","rafale","phy",60,100,2,"Fond sur la cible avant qu\u2019elle ne r\xE9agisse.","vent",[],{prio:1});he("cisaille","Vent cisaille","rafale","spe",75,95,3,"Des lames d\u2019air. Coup critique fr\xE9quent.","vent",[],{crit:2});he("danse","Danse du vent","rafale","sta",0,100,2,"Vitesse +2 et Attaque +1.","aura",[qn("vit",2),qn("atk",1)]);he("cyclone","Cyclone","rafale","spe",105,85,6,"Une temp\xEAte qui chasse aussi l\u2019\xC9clat adverse.","vent",[{k:"eclat",qui:"foe",n:-2}]);he("girouette","Girouette","rafale","sta",0,100,2,"Le vent tourne : avance le Cadran d\u2019une phase.","cadran",[{k:"cadran",n:1}]);he("etincelle","\xC9tincelle","foudre","spe",40,100,0,"Une d\xE9charge l\xE9g\xE8re.","foudre",[en("engourdi",.1)]);he("morsurevolt","Croc galvanique","foudre","phy",65,95,2,"Mord avec des crocs charg\xE9s.","foudre",[en("engourdi",.25)]);he("arc","Arc volta\xEFque","foudre","spe",85,100,4,"Un \xE9clair bondissant.","foudre",[en("engourdi",.1)]);he("survolt","Survoltage","foudre","sta",0,100,0,"Convertit la tension de l\u2019air en 4 points d\u2019\xC9clat.","aura",[{k:"eclat",qui:"soi",n:4}]);he("orage","Col\xE8re d\u2019orage","foudre","spe",115,80,7,"La foudre s\u2019abat. Engourdit souvent.","foudre",[en("engourdi",.35)]);he("statique","Champ statique","foudre","sta",0,95,2,"Engourdit la cible \xE0 coup s\xFBr.","foudre",[en("engourdi",1)]);he("frimas","Frimas","givre","spe",40,100,0,"Une haleine glac\xE9e.","glace");he("stalactite","Stalactite","givre","phy",70,95,3,"Plante un pic de glace.","glace",[{k:"nimbe",n:1}]);he("blizzard","Blizzard","givre","spe",105,80,6,"Un mur de neige. Engourdit parfois.","glace",[en("engourdi",.3)]);he("gelure","Gelure","givre","spe",65,100,2,"Le froid ralentit la cible.","glace",[pr("vit",-1,1)]);he("manteau","Manteau de neige","givre","sta",0,100,2,"D\xE9fense et R\xE9sistance +1.","garde",[qn("def",1),qn("res",1)]);he("verglas","Verglas","givre","phy",45,100,1,"Glisse et frappe la premi\xE8re.","glace",[],{prio:1});he("crachat","Crachat","venin","spe",40,100,0,"Un jet corrosif.","poison",[en("venin",.15)]);he("crochets","Crochets","venin","phy",65,100,2,"Une morsure venimeuse.","poison",[en("venin",.35)]);he("spores","Nu\xE9e de spores","venin","sta",0,80,2,"Plonge la cible dans la torpeur.","poison",[en("torpeur",1)]);he("miasmes","Miasmes","venin","sta",0,95,1,"Empoisonne la cible. Le mal s\u2019aggrave \xE0 chaque tour.","poison",[en("venin",1)]);he("acide","Bain d\u2019acide","venin","spe",85,100,4,"Ronge la R\xE9sistance.","poison",[pr("res",-1,.4)]);he("fleau","Fl\xE9au pourpre","venin","phy",105,90,6,"Un assaut toxique d\xE9vastateur.","poison",[en("venin",.4)]);he("berceuse","Berceuse","songe","sta",0,75,2,"Un chant qui plonge dans la torpeur.","reve",[en("torpeur",1)]);he("reverie","R\xEAverie","songe","spe",45,100,0,"Une pens\xE9e \xE9trange heurte la cible.","reve");he("miroir","Miroir d\u2019\xE2me","songe","spe",75,100,3,"Trouble l\u2019esprit : \xC2me adverse \u22121 parfois.","reve",[pr("esp",-1,.4)]);he("devoreve","D\xE9vore-r\xEAve","songe","spe",80,100,4,"Absorbe l\u2019\xE9nergie : rend la moiti\xE9 des d\xE9g\xE2ts.","reve",[{k:"drain",v:.5}]);he("presage","Pr\xE9sage","songe","sta",0,100,2,"\xC2me +1, R\xE9sistance +1.","aura",[qn("esp",1),qn("res",1)]);he("cauchemar","Grand cauchemar","songe","spe",110,85,6,"L\u2019effroi pur. Brise les Nimbes.","reve",[{k:"nimbe",n:1}]);he("griffombre","Griffombre","ombre","phy",45,100,0,"Une griffe surgie du noir.","ombre");he("embuscade","Embuscade","ombre","phy",60,100,2,"Frappe la premi\xE8re depuis l\u2019ombre.","ombre",[],{prio:1});he("eclipse","\xC9clipse","ombre","sta",0,100,2,"Appelle la nuit : r\xE8gle le Cadran sur Nuit.","cadran",[{k:"cadran",n:9}]);he("noirceur","Rayon noir","ombre","spe",85,100,4,"Un trait de t\xE9n\xE8bres.","ombre",[pr("res",-1,.2)]);he("vorace","Voracit\xE9","ombre","phy",75,100,3,"D\xE9vore 2 points d\u2019\xC9clat adverse.","ombre",[{k:"eclat",qui:"foe",n:-2}]);he("neant","Morsure du n\xE9ant","ombre","phy",110,85,6,"Efface un pan de lumi\xE8re.","ombre",[{k:"nimbe",n:1}]);he("lueurette","Rai de lumi\xE8re","lueur","spe",40,100,0,"Un fin rayon dor\xE9.","lumiere");he("eblouir","\xC9blouir","lueur","sta",0,95,1,"La cible, \xE9blouie, rate souvent ses attaques.","lumiere",[en("ebloui",1)]);he("prisme","Prisme","lueur","spe",75,100,3,"D\xE9compose la lumi\xE8re. \xC9blouit parfois.","lumiere",[en("ebloui",.25)]);he("aurore","Aurore","lueur","sta",0,100,2,"R\xE8gle le Cadran sur Z\xE9nith et rend 15 % des PV.","cadran",[{k:"cadran",n:8},{k:"soin",v:.15}]);he("couronne","Couronne solaire","lueur","spe",110,90,6,"Un halo de soleil pur.","lumiere",[{k:"nimbe",n:1}]);he("halo","Halo protecteur","lueur","sta",0,100,2,"Regagne 2 points de Nimbe et R\xE9sistance +1.","garde",[{k:"nimbesoi",n:2},qn("res",1)]);he("engrenage","Engrenage","rouage","phy",25,100,0,"Deux roues dent\xE9es frappent tour \xE0 tour.","metal",[{k:"multi",a:2,b:2}]);he("foret","Foret","rouage","phy",75,95,3,"Perce les d\xE9fenses. Nimbe \u22121.","metal",[{k:"nimbe",n:1}]);he("remontage","Remontage","rouage","sta",0,100,1,"Remonte son ressort : Vitesse +2.","aura",[qn("vit",2)]);he("balancier","Balancier","rouage","phy",85,100,4,"Un pendule massif. Recule le Cadran d\u2019une phase.","metal",[{k:"cadran",n:-1}]);he("marteau","Marteau-pilon","rouage","phy",115,80,6,"Un coup de forge d\xE9mesur\xE9.","metal",[pr("def",-1,.3)]);he("contretemps","Contretemps","rouage","spe",65,100,3,"D\xE9saccorde l\u2019adversaire : \xC9clat \u22121.","cadran",[{k:"eclat",qui:"foe",n:-1}]);he("verdoiement","Verdoiement","seve","spe",90,100,5,"Fait \xE9clore un printemps. Rend 30 % des d\xE9g\xE2ts.","feuille",[{k:"drain",v:.3},en("racines",.2)]);he("forgeage","Forgeage \xE9ternel","braise","phy",90,100,5,"Un poing de magma. D\xE9fense +1.","eruption",[qn("def",1)]);he("lunaison","Lunaison","onde","spe",90,100,5,"La lune se brise en pluie. Avance le Cadran.","eau",[{k:"cadran",n:1}]);he("heureaube","Premi\xE8re Heure","seve","spe",100,100,5,"R\xE8gle le Cadran sur Aube apr\xE8s avoir frapp\xE9.","lumiere",[{k:"cadran",n:7}]);he("heurezenith","Heure Haute","braise","spe",105,95,5,"R\xE8gle le Cadran sur Z\xE9nith apr\xE8s avoir frapp\xE9.","eruption",[{k:"cadran",n:8}]);he("heuresoir","Heure Pourpre","foudre","spe",100,100,5,"R\xE8gle le Cadran sur Cr\xE9puscule apr\xE8s avoir frapp\xE9.","foudre",[{k:"cadran",n:10}]);he("heurenuit","Derni\xE8re Heure","ombre","phy",110,95,5,"R\xE8gle le Cadran sur Nuit apr\xE8s avoir frapp\xE9.","ombre",[{k:"cadran",n:9}]);he("horsdutemps","Hors du temps","rouage","spe",120,90,6,"Une seconde qui n\u2019existe pas. Vide l\u2019\xC9clat adverse.","cadran",[{k:"eclat",qui:"foe",n:-4}]);mr={brulure:{nom:"Br\xFBlure",col:"#f0703a",ab:"BR\xDB",desc:"Perd 1/14 des PV par tour, Attaque r\xE9duite d\u2019un tiers."},venin:{nom:"Venin",col:"#a05ac0",ab:"VEN",desc:"D\xE9g\xE2ts croissants \xE0 chaque tour."},torpeur:{nom:"Torpeur",col:"#8a90c8",ab:"TOR",desc:"Ne peut pas agir pendant 1 \xE0 3 tours."},engourdi:{nom:"Engourdi",col:"#e8c83a",ab:"ENG",desc:"Vitesse divis\xE9e par deux, 25 % de risque de ne pas agir."},ebloui:{nom:"\xC9bloui",col:"#f8e8a0",ab:"\xC9BL",desc:"Rate souvent ses attaques pendant 3 tours."},racines:{nom:"Enracin\xE9",col:"#5fb04e",ab:"RAC",desc:"Ne peut \xEAtre rappel\xE9 et perd 1/12 des PV par tour."}}});var gr,qi,rp,ca,As=yn(()=>{gr=(i,e,t=0)=>{let n=Math.imul(i|0,374761393)+Math.imul(e|0,668265263)+Math.imul(t|0,1274126177)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},qi=class{constructor(e=Math.random()*1e9){this.next=()=>{this.s=this.s+1831565813|0;let e=Math.imul(this.s^this.s>>>15,1|this.s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};this.s=e>>>0||1}int(e,t){return e+Math.floor(this.next()*(t-e+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}weighted(e){let t=this.next()*e.reduce((n,r)=>n+r.w,0);for(let n of e)if((t-=n.w)<=0)return n;return e[e.length-1]}},rp=i=>i*i*(3-2*i),ca=(i,e,t=0)=>{let n=Math.floor(i),r=Math.floor(e),s=rp(i-n),a=rp(e-r);return(gr(n,r,t)*(1-s)+gr(n+1,r,t)*s)*(1-a)+(gr(n,r+1,t)*(1-s)+gr(n+1,r+1,t)*s)*a}});var op={};pu(op,{LVMAX:()=>vr,SIGNES:()=>ua,STATN:()=>Rs,condOk:()=>ap,ensureFree:()=>Ec,evolution:()=>ha,evolve:()=>Dh,gainXp:()=>yo,heal:()=>_o,make:()=>xr,movesAt:()=>sp,nomDe:()=>Ke,pvMax:()=>kt,spOf:()=>tn,stats:()=>hi,xpFor:()=>Ei});function hi(i){let e=nt[i.sp].base,[,t,n]=ua[i.tp];return e.map((r,s)=>{let a=Math.floor((2*r+i.iv[s])*i.lv/100)+(s?5:i.lv+10);return s&&s===t&&t!==n&&(a=Math.floor(a*1.1)),s&&s===n&&t!==n&&(a=Math.floor(a*.9)),a})}function xr(i,e,t={}){let n=t.rng??new qi;if(!nt[i])throw new Error("Esp\xE8ce inconnue "+i);let s={uid:Date.now().toString(36)+(F1++).toString(36)+n.int(0,1e6).toString(36),sp:i,lv:e,xp:Ei(e),pv:1,iv:Array.from({length:6},()=>n.int(0,31)),tp:n.int(0,ua.length-1),moves:sp(i,e),st:null,stN:0,lien:40,bris:0,lieu:"",lanterne:"verre",prisme:n.chance(1/160)},{rng:a,...o}=t;return Object.assign(s,o),Ec(s),s.pv=kt(s),s}function sp(i,e){return nt[i].learn.filter(t=>t[0]<=e).slice(-4).map(t=>t[1]).concat().sort((t,n)=>At[t].cost-At[n].cost)}function Ec(i){if(!i.moves.some(e=>At[e].cost===0&&At[e].pow>0)){let e=nt[i.sp].learn.find(t=>At[t[1]].cost===0&&At[t[1]].pow>0);i.moves.length>=4?i.moves[0]=e[1]:i.moves.unshift(e[1])}return i}function yo(i,e){let t=[];if(i.lv>=vr)return t;for(i.xp+=e;i.lv<vr&&i.xp>=Ei(i.lv+1);){let n=hi(i);i.lv++;let r=hi(i);i.pv>0&&(i.pv+=r[0]-n[0]),i.lien=Math.min(255,i.lien+4),t.push({lv:i.lv,learn:nt[i.sp].learn.filter(s=>s[0]===i.lv&&!i.moves.includes(s[1])).map(s=>s[1]),gains:r.map((s,a)=>s-n[a])})}return t}function ap(i,e,t){return(!e.lv||i.lv>=e.lv)&&(!e.phase||t.phase===e.phase)&&(!e.lien||i.lien>=e.lien)&&(!e.bris||i.bris>=e.bris)&&(!e.lieu||t.lieu===e.lieu)&&(e.item?t.item===e.item:!t.item)}function ha(i,e){for(let t of nt[i.sp].evo)if(ap(i,t.c,e))return t.to;return null}function Dh(i,e){let t=kt(i),n=i.pv/t;return i.surnom===i.sp&&(i.surnom=void 0),i.sp=e,i.pv=Math.max(1,Math.round(kt(i)*n)),nt[e].learn.filter(s=>s[0]<=i.lv&&!i.moves.includes(s[1])).slice(-1).map(s=>s[1])}function _o(i){i.pv=kt(i),i.st=null,i.stN=0}var ua,Rs,Ei,vr,tn,Ke,kt,F1,ei=yn(()=>{Si();Wr();As();ua=[["du Cadran",0,0],["du Marteau",1,3],["de la Fl\xE8che",1,2],["du Rempart",2,1],["de la Tour",2,5],["de la Plume",3,1],["du Puits",3,5],["du Voile",4,1],["de la Cloche",4,5],["du Li\xE8vre",5,2],["de la Com\xE8te",5,4]],Rs=["PV","Attaque","D\xE9fense","\xC2me","R\xE9sistance","Vitesse"],Ei=i=>i<=1?0:Math.floor(.8*i**3+4*i),vr=60,tn=i=>nt[i.sp],Ke=i=>i.surnom||i.sp;kt=i=>hi(i)[0],F1=0});function Xr(i){return i?i.split("&").every(e=>{e=e.trim();let t=e[0]==="!";t&&(e=e.slice(1));let n,r=e.match(/^q:(\w+)([><=]+)(\d+)$/);if(r){let s=k.g.quests[r[1]]??0,a=+r[3];n=r[2]===">="?s>=a:r[2]==="<"?s<a:r[2]==="=="?s===a:s>a}else e.startsWith("i:")?n=Wt(e.slice(2)):n=!!k.g.flags[e];return t?!n:n}):!0}function lp(i){return(k.g.dex[i.sp]??={vu:1,pris:0}).pris++,k.g.team.length<Mo?(k.g.team.push(i),!0):(k.g.box.push(i),!1)}function Yi(i){k.g.date=Date.now();let e=JSON.stringify(k.g),t=br.get(Cs+i);return t&&br.set(Cs+i+".bak",t),br.set(Cs+i,Fh(e)+"|"+e)}function Nh(i){if(!i)return null;let e=i.indexOf("|"),t=i.slice(e+1);if(Fh(t)!==i.slice(0,e))return null;try{return k1(JSON.parse(t))}catch{return null}}function kh(i){let e=Tc(i);return e?(k.g=e,!0):!1}function k1(i){let e=qr();for(let t in e)i[t]===void 0&&(i[t]=e[t]);for(let t of["team","box"])i[t]=i[t].filter(n=>nt[n.sp]);return i.v=1,i}var Mo,qr,k,Wt,da,Xi,nn,fa,pa,Cs,br,Uh,Fh,Tc,cp,up,hp,wo,me,So,kn=yn(()=>{ei();Si();Mo=5,qr=(i="Alba",e="heros_b")=>({v:1,nom:i,look:e,map:"maison",x:6,z:5,dir:"s",hour:7.2,day:1,team:[],box:[],bag:{},or:300,flags:{},dex:{},quests:{},time:0,beacon:{map:"maison",x:6,z:5},vus:{},stats:{combats:0,captures:0,pas:0,bris:0}}),k={g:qr()},Wt=(i,e=1)=>(k.g.bag[i]??0)>=e,da=(i,e=1)=>{k.g.bag[i]=(k.g.bag[i]??0)+e},Xi=(i,e=1)=>{k.g.bag[i]=Math.max(0,(k.g.bag[i]??0)-e),k.g.bag[i]||delete k.g.bag[i]},nn=i=>k.g.flags[i];fa=i=>{(k.g.dex[i]??={vu:0,pris:0}).vu++};pa=()=>k.g.team.forEach(_o),Cs="nimbes.save.",br={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,e)=>{try{return localStorage.setItem(i,e),!0}catch{return!1}},del:i=>{try{localStorage.removeItem(i)}catch{}}},Uh=["auto","1","2","3"],Fh=i=>{let e=5381;for(let t=0;t<i.length;t++)e=e*33^i.charCodeAt(t);return(e>>>0).toString(36)};Tc=i=>Nh(br.get(Cs+i))??Nh(br.get(Cs+i+".bak"));cp=i=>{br.del(Cs+i),br.del(Cs+i+".bak")},up=()=>{let i=JSON.stringify(k.g);return Fh(i)+"|"+i},hp=i=>{let e=Nh(i.trim());return e&&(k.g=e),!!e};wo={haut:["ArrowUp","KeyW"],bas:["ArrowDown","KeyS"],gauche:["ArrowLeft","KeyA"],droite:["ArrowRight","KeyD"],ok:["Enter","KeyE"],annuler:["Escape","Backspace"],courir:["ShiftLeft","ShiftRight"],furtif:["ControlLeft","KeyC"],menu:["Tab","KeyI"],carte:["KeyM"]},me=Object.assign({musique:.6,effets:.8,bloom:!0,flou:!0,ombres:2048,resolution:1,texte:2,secousses:!0,course:!1,keys:JSON.parse(JSON.stringify(wo))},JSON.parse(br.get("nimbes.cfg")??"{}")),So=()=>br.set("nimbes.cfg",JSON.stringify(me))});var fp,dp=yn(()=>{fp=`#ui{position:fixed;left:0;top:0;transform-origin:0 0;font:10px/13px Cadran,monospace;color:#f6ecd4;pointer-events:none;overflow:hidden;user-select:none;-webkit-font-smoothing:none;letter-spacing:.2px}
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
`});function Ac(i){let e=Eo.get(i);return e||(e=new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=ma(i)}),Eo.set(i,e),Eo.size>160&&Eo.delete(Eo.keys().next().value)),e}function Oh(i,e=!1){let t=new An(i);return t.magFilter=on,t.minFilter=on,t.generateMipmaps=!1,t.colorSpace=Tn,t.premultiplyAlpha=!1,e&&(t.wrapS=t.wrapT=us),t.needsUpdate=!0,t}function Yr(i,e=!1){let t=(e?"r":"")+i.slice(-60)+i.length,n=pp.get(t);return n||(n=Ac(i).then(r=>Oh(r,e)),pp.set(t,n)),n}function mp(i){let e=Qe.meta.props[i];if(!e)throw new Error("D\xE9cor inconnu : "+i);return{x:e[0],y:e[1],w:e[2],h:e[3],pad:e[4]}}async function Rc(i,e,t=!0){let n=await Ac(i),r=document.createElement("canvas");r.width=64,r.height=64*e;let s=r.getContext("2d",{willReadFrequently:!0});s.drawImage(n,0,0);let a=new ds(new Uint8Array(s.getImageData(0,0,64,64*e).data.buffer),64,64,e);return a.format=Wn,a.colorSpace=Tn,a.wrapS=a.wrapT=us,a.magFilter=on,a.minFilter=t?xs:on,a.generateMipmaps=t,a.anisotropy=4,a.needsUpdate=!0,a}var Qe,ma,Eo,pp,Pn,Ti=yn(()=>{Cn();Qe=globalThis.NIMBES_ASSETS,ma=i=>"data:image/png;base64,"+i,Eo=new Map;pp=new Map;Pn=i=>{let e=Qe.meta.ground.indexOf(i);if(e<0)throw new Error("Sol inconnu : "+i);return e}});function ga(i,e){let t=1;for(let n of e)t*=$t[i].fort.includes(n)?1.6:$t[i].faible.includes(n)?.625:1;return t}var $t,b2,Ps=yn(()=>{$t={fauve:{nom:"Fauve",col:"#c49a6c",fort:[],faible:["roche","rouage"]},seve:{nom:"S\xE8ve",col:"#5fb04e",phase:"aube",fort:["onde","roche"],faible:["seve","braise","rafale","venin"]},rafale:{nom:"Rafale",col:"#7fc8c0",phase:"aube",fort:["seve","venin"],faible:["roche","foudre","rouage"]},givre:{nom:"Givre",col:"#8ad0f0",phase:"aube",fort:["seve","rafale","roche"],faible:["givre","braise","onde","rouage"]},braise:{nom:"Braise",col:"#f0703a",phase:"zenith",fort:["seve","givre","rouage"],faible:["braise","onde","roche"]},lueur:{nom:"Lueur",col:"#f4cf5a",phase:"zenith",fort:["ombre","songe"],faible:["lueur","braise","rouage"]},roche:{nom:"Roche",col:"#a08a78",phase:"zenith",fort:["braise","rafale","foudre"],faible:["seve","roche"]},foudre:{nom:"Foudre",col:"#f8e04a",phase:"crepuscule",fort:["onde","rafale","rouage"],faible:["foudre","seve","roche"]},venin:{nom:"Venin",col:"#a05ac0",phase:"crepuscule",fort:["seve","fauve","onde"],faible:["venin","roche","rouage"]},rouage:{nom:"Rouage",col:"#b0885a",phase:"crepuscule",fort:["givre","roche","lueur"],faible:["rouage","braise","onde"]},ombre:{nom:"Ombre",col:"#5a4a8a",phase:"nuit",fort:["songe","lueur"],faible:["ombre","fauve"]},songe:{nom:"Songe",col:"#d07ad8",phase:"nuit",fort:["fauve","venin"],faible:["songe","rouage","ombre"]},onde:{nom:"Onde",col:"#4a90e0",phase:"nuit",fort:["braise","roche"],faible:["onde","seve","givre"]}},b2=Object.keys($t)});var gp,vp=yn(()=>{gp={titre:{bpm:76,key:57,mode:"dor",bar:6,ch:"1 1 4 4 1 7 5 5 6 6 4 4 1 5 1 1",lead:"voix",arp:"boite",arpS:[0,1,2,3,2,1],bass:"long",pad:.5,mel:"1' - - - 7 5 | 5 - - - - . | 6 - - 1' - 2' | 1' - - - - . | 3' - - - 2' 1' | 2' - - 7 - - | 5 - - 7 - 1' | 2' - - - - . | 3' - - - 4' 3' | 1' - - - - 7 | 6 - - 1' - 6 | 5 - - 4 - - | 3 - 5 1' - - | 7 - 5 2' - - | 1' - - - - - | - - - . . ."},village:{bpm:104,key:62,mode:"maj",bar:6,ch:"1 4 1 5 6 4 2 5 1 4 1 5 6 4 5 1",lead:"flute",arp:"pince",arpS:[0,2,1,3,1,2],bass:"pas",pad:.22,dr:"k..h.h",mel:"5 - 3 5 - 6 | 1' - 6 5 - . | 3 - 5 3 2 1 | 2 - - - . 5 | 6 - 1' 7 - 6 | 5 - 4 3 - 4 | 4 - 6 5 4 3 | 2 - - - - . | 5 - 3 5 - 6 | 1' - 2' 1' - 6 | 5 - 1' 7 6 5 | 7 - - - . 5 | 3' - 2' 1' - 6 | 4 - 6 1' - 6 | 7 - 6 5 - 7 | 1' - - - - ."},plaine:{bpm:122,key:55,mode:"maj",bar:8,ch:"1 5 6 4 1 5 4 5 6 3 4 1 2 5 1 1",lead:"flute",arp:"pince",arpS:[0,2,1,2,3,2,1,2],bass:"pas",pad:.25,dr:"k.hhs.h.",mel:"5 - 1' - 2' - 3' - | 2' - - 1' 7 - 5 - | 6 - 1' - 3' - 2' 1' | 6 - - - - . 5 6 | 1' - 2' - 3' - 5' - | 4' - 3' 2' 7 - 2' - | 1' - 6 - 4 - 6 - | 5 - - - - - . . | 6 - 3' - 3' 2' 1' - | 7 - 5 - 3 - 5 - | 6 - 1' 6 4 - 6 - | 5 - - 3 1 - . . | 2 - 4 - 6 - 1' - | 7 - 1' 2' 4' - 2' - | 1' - - - - - - - | . . . . . . . ."},foret:{bpm:88,key:52,mode:"dor",bar:8,ch:"1 1 4 4 1 7 4 1 3 7 4 4 6 5 1 1",lead:"boite",arp:"harpe",arpS:[0,1,2,3,2,3,1,2],bass:"long",pad:.4,mel:"5 - - 1' - - 7 - | 5 - - - . . . . | 6 - - 1' - - 2' - | 1' - - - . . . . | 3' - - 2' - - 1' - | 7 - - 5 - - 2 - | 4 - 6 - 1' - 6 - | 5 - - - - . . . | 3 - 5 - 7 - 2' - | 2' - 1' - 7 - 5 - | 6 - - 1' - - 4 - | 6 - - - - . . . | 1' - - 6 - - 4 - | 5 - - 7 - - 2 - | 1 - - 3 - - 5 - | 1' - - - - - . ."},grotte:{bpm:66,key:45,mode:"phr",bar:8,ch:"1 1 2 1 6 6 2 1",lead:"cloche",arp:"harpe",arpS:[0,-1,-1,2,-1,-1,1,-1],bass:"long",pad:.55,mel:"5' - - - - - - . | . . 1' - 2' - 1' - | 6 - - - - - - . | 5 - - - . . . . | 3' - - - - - 1' - | 6 - - - - . . . | 2' - - 1' - - 6 - | 5 - - - - - . ."},montagne:{bpm:96,key:50,mode:"mix",bar:8,ch:"1 7 4 1 1 7 4 5 6 4 1 7 6 7 1 1",lead:"cuivre",arp:"corde",arpS:[0,0,2,0,1,0,2,0],bass:"galop",pad:.32,dr:"k..kk.s.",mel:"1 - - 5 - - 6 - | 7 - - - 5 - - . | 6 - - 5 - 4 - 2 | 3 - - - 1 - - . | 1' - - 5 - - 1' - | 2' - - - 7 - - . | 6 - 7 - 1' - 2' - | 7 - - - - - . . | 3' - - 1' - - 6 - | 1' - - 6 - 4 - . | 5 - 6 - 5 - 3 - | 2 - - - - . . . | 6 - 1' - 3' - - - | 2' - 7 - 2' - - - | 1' - - - - - - - | - - . . . . . ."},desert:{bpm:92,key:50,mode:"phr",bar:8,ch:"1 1 2 1 1 7 2 1 4 4 1 1 2 7 1 1",lead:"pince",arp:"harpe",arpS:[0,-1,2,3,-1,2,1,-1],bass:"galop",pad:.3,dr:"k.hks.hh",mel:"1' - 2' 1' 7 - 5 - | 5 6 5 4 5 - - . | 6 - 7 6 5 - 4 - | 5 - - - - . . . | 1' - 2' 1' 3' - 2' - | 1' 7 - 5 7 - - . | 6 5 4 - 2 - 4 - | 1 - - - - . . . | 4' - 3' 2' 1' - 6 - | 4 - 6 - 1' - - . | 5' - 4' 3' 2' - 1' - | 5 - - - - . . . | 6 - 7 1' 2' - 1' - | 7 - 5 - 4 - 2 - | 1 - - - - - - - | . . . . . . . ."},lagune:{bpm:84,key:53,mode:"lyd",bar:6,ch:"1 2 1 5 6 2 4 5 3 6 2 5 1 2 1 1",lead:"flute",arp:"harpe",arpS:[0,1,2,3,2,1],bass:"long",pad:.4,dr:"..h..h",mel:"3 - 5 - 7 - | 6 - - - 4 - | 5 - - 3 - 5 | 2 - - - - . | 3' - 1' - 6 - | 4' - 3' - 2' - | 1' - - 6 - 4 | 5 - - - - . | 7 - 5 - 3 - | 1' - 6 - 3 - | 2' - 1' - 6 - | 7 - - - 5 - | 3' - - 5' - - | 4' - - 2' - - | 1' - - - - - | - - - . . ."},marais:{bpm:72,key:48,mode:"min",bar:8,ch:"1 6 1 5 4 1 2 5",lead:"corde",arp:"cloche",arpS:[0,-1,2,-1,-1,1,-1,-1],bass:"pas",pad:.4,dr:"k..h..h.",mel:"3' - 2' 1' 5 - - - | 6 - - 5 4 - 3 - | 5 - 4 3 1 - - - | 2 - - - 5, - . . | 4 - 6 - 1' - 7 6 | 5 - 3 - 1 - - . | 2 - 4 - 6 - 4 - | 5 - - - 7 - . ."},volcan:{bpm:112,key:47,mode:"phr",bar:8,ch:"1 1 2 2 1 1 7 1 4 4 2 2 1 7 1 1",lead:"cuivre",arp:"corde",arpS:[0,0,1,0,2,0,1,0],bass:"galop",pad:.35,dr:"k.kks.kh",mel:"1 - - 2 - - 1 - | 5 - - - - . . . | 6 - - 5 - - 4 - | 2 - - - - . . . | 1' - - 7 - - 5 - | 1' - - 2' - - 3' - | 2' - 7 - 5 - 4 - | 1 - - - - . . . | 4 - 6 - 1' - - - | 3' - 2' - 1' - 6 - | 2' - - 1' - 6 - 4 | 2 - - - - . . . | 5 - 1' - 5 - 1' - | 7 - 2' - 7 - 4 - | 1' - - - - - - - | . . . . . . . ."},neige:{bpm:80,key:59,mode:"maj",bar:6,ch:"1 3 4 1 6 3 4 5 1 3 4 4 2 5 1 1",lead:"boite",arp:"cloche",arpS:[0,-1,1,-1,2,-1],bass:"long",pad:.45,mel:"5 - - 1' - 2' | 3' - - 2' - 7 | 1' - 6 - 4 - | 5 - - - - . | 6 - - 1' - 3' | 2' - - 7 - 5 | 6 - 4 - 1' - | 7 - - - - . | 5 - 3' - 2' 1' | 7 - 5 - 3 - | 4 - 6 - 1' - | 3' - 2' 1' 6 - | 4 - 6 - 2' - | 1' - 7 - 5 - | 1' - - - - - | . . . . . ."},reve:{bpm:60,key:54,mode:"lyd",bar:8,ch:"1 1 2 2 6 6 5 5",lead:"voix",arp:"harpe",arpS:[0,1,2,3,4,3,2,1],bass:"long",pad:.55,mel:"7 - - - - - 5 - | 3' - - - - - . . | 2' - - 1' - - 6 - | 4 - - - - - . . | 1' - - 3' - - 5' - | 4' - - 3' - - 1' - | 2' - - - 7 - - - | 5 - - - - - . ."},ruines:{bpm:70,key:50,mode:"dor",bar:8,ch:"1 7 6 7 1 3 4 5",lead:"cloche",arp:"boite",arpS:[0,2,1,2,0,2,1,2],bass:"long",pad:.5,dr:"t...t...",mel:"1' - - 5 - - 7 - | 2' - - - 7 - 5 - | 6 - - 1' - - 3' - | 2' - - - - - . . | 3' - - 5' - - 1' - | 7 - - 5 - - 3 - | 4 - 6 - 1' - 6 - | 5 - - - 7 - . ."},combat:{bpm:152,key:52,mode:"min",bar:8,ch:"1 1 6 7 1 1 6 5 4 1 6 7 4 5 1 5",lead:"pulse",arp:"corde",arpS:[0,2,0,1,0,2,0,1],bass:"galop",pad:.2,dr:"k.hks.kh",mel:"1' - 7 1' 5 - 3 - | 5 - 1' - 2' 3' 2' - | 1' - 6 1' 3' - 1' - | 2' - 7 - 5 - 7 - | 1' - 7 1' 5 - 3 - | 5 - 1' - 3' 5' 4' 3' | 4' - 3' 1' 6 - 1' - | 7 - - - 5 - - . | 6 - 4 - 6 1' - 6 | 5 - 3 - 5 1' - . | 1' - 6 - 1' 3' - 1' | 2' - - 7 - - 2' - | 4' - 3' 2' 1' - 6 - | 7 - 1' 2' 5' - 4' - | 3' - - 1' - - 5 - | 1' - - - 7 - . ."},rival:{bpm:160,key:50,mode:"dor",bar:8,ch:"1 4 1 7 1 4 6 5 3 7 4 1 6 7 1 1",lead:"cuivre",arp:"pulse",arpS:[0,1,2,0,1,2,0,2],bass:"galop",pad:.2,dr:"k.khs.kh",mel:"1 - 1 3 5 - 1' - | 6 - - 4 - - 6 - | 5 - 5 6 7 - 5 - | 4 - 2 - 4 - - . | 1' - 1' 7 1' - 3' - | 4' - - 3' - 1' - - | 6 - 1' - 6 - 4 - | 5 - - - 7 - - . | 3' - - 2' 1' - 7 - | 2' - - 7 5 - 2 - | 4 - 6 - 1' - 2' - | 3' - - - - - . . | 1' - 6 - 1' 3' - - | 2' - 7 - 2' 4' - - | 3' - 1' - 5 - 7 - | 1' - - - - - . ."},gardien:{bpm:144,key:48,mode:"min",bar:8,ch:"1 1 7 7 6 6 5 5 4 4 1 1 2 2 5 5",lead:"cuivre",arp:"corde",arpS:[0,0,2,0,3,0,2,0],bass:"galop",pad:.32,dr:"k.kksskh",mel:"1' - - 5 1' - 2' - | 3' - - 2' 1' - 5 - | 2' - - 7 2' - 3' - | 4' - - 3' 2' - 7 - | 1' - - 6 1' - 3' - | 6' - 5' - 3' - 1' - | 2' - - - 7 - - - | 5 - 7 - 2' - 4' - | 4' - - 1' 4' - 6' - | 5' - 4' - 3' - 1' - | 3' - - 1' 5 - 1' - | 3' - 4' - 5' - - - | 4' - 2' - 6 - 2' - | 4' - 3' - 2' - 1' - | 7 - - 2' - - 5' - | 5' - - - 4' - 2' -"},legende:{bpm:132,key:45,mode:"phr",bar:8,ch:"1 1 2 2 1 1 7 7 6 6 2 2 4 5 1 1",lead:"voix",arp:"cloche",arpS:[0,2,3,2,1,2,3,2],bass:"galop",pad:.5,dr:"k..ks.k.",mel:"1' - - - 2' - 1' - | 5 - - - - - . . | 6 - - - 1' - 2' - | 4' - - 3' 2' - - - | 5' - - - 4' 3' 2' - | 1' - 2' - 3' - 1' - | 7 - - 5 - - 4 - | 5 - - - - - . . | 3' - - 1' - - 6 - | 1' - 3' - 6' - 5' - | 4' - - 2' - - 6 - | 2' - 1' - 6 - 4 - | 4' - 3' - 1' - 6 - | 5 - 7 - 2' - 4' - | 1' - - - - - - - | . . . . . . . ."},victoire:{bpm:126,key:57,mode:"maj",bar:8,ch:"1 4 5 1 6 4 5 1",lead:"flute",arp:"boite",arpS:[0,1,2,3,2,1,2,1],bass:"pas",pad:.25,dr:"k.h.s.h.",mel:"1' - 5 1' 3' - - - | 4' - 3' 2' 1' - 6 - | 7 - 1' 2' 5 - 7 - | 1' - - - 5 - - . | 6 - 1' - 3' - 2' 1' | 6 - 4 - 6 - 1' - | 2' - 7 - 5 - 7 - | 1' - - - - - . ."},evolution:{bpm:96,key:50,mode:"lyd",bar:8,ch:"1 2 1 2 6 2 4 5",lead:"boite",arp:"harpe",arpS:[0,1,2,3,4,3,2,1],bass:"long",pad:.5,mel:"1 - 3 - 5 - 7 - | 2 - 4 - 6 - 1' - | 3 - 5 - 7 - 3' - | 4 - 6 - 1' - 4' - | 1' - 3' - 6' - - - | 2' - 4' - 6' - - - | 5' - 4' - 3' - 1' - | 2' - - - 5' - - -"}}});function Fc(){if(st){st.state==="suspended"&&st.resume();return}try{st=new AudioContext}catch{return}let i=st.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=4,i.connect(st.destination);let e=o=>{let l=st.createGain();return l.gain.value=o,l.connect(i),l};Lc=e(me.musique*.5),Ls=e(me.effets*.6),Bh=e(me.effets*.35);let t=st.sampleRate*2.2|0,n=st.createBuffer(2,t,st.sampleRate);for(let o=0;o<2;o++){let l=n.getChannelData(o),c=0;for(let u=0;u<t;u++)c+=(Math.random()*2-1-c)*.45,l[u]=c*(1-u/t)**3}Is=st.createConvolver(),Is.buffer=n,Cc=st.createGain(),Cc.gain.value=.5,Is.connect(Cc),Cc.connect(Lc),Dc=st.createBuffer(1,st.sampleRate*2,st.sampleRate);let r=Dc.getChannelData(0);for(let o=0;o<r.length;o++)r[o]=Math.random()*2-1;let s=va;va="",s&&vn(s);let a=Uc;Uc="",a&&Ao(a)}function Hh(){st&&(Lc.gain.setTargetAtTime(me.musique*.5,st.currentTime,.05),Ls.gain.setTargetAtTime(me.effets*.6,st.currentTime,.05),Bh.gain.setTargetAtTime(me.effets*.35,st.currentTime,.05))}function gn(i,e,t,n,r,s,a,o){let l=i.gain;return l.setValueAtTime(1e-4,e),l.linearRampToValueAtTime(t,e+n),l.linearRampToValueAtTime(t*s,e+n+r),l.setValueAtTime(t*s,Math.max(e+n+r,e+a)),l.exponentialRampToValueAtTime(1e-4,Math.max(e+n+r,e+a)+o),Math.max(e+n+r,e+a)+o}function It(i,e,t,n,r,s=0){let a=st.createOscillator();return a.type=i,a.frequency.value=e,a.detune.value=s,a.connect(r),a.start(t),a.stop(n+.02),a}function To(i,e,t,n,r,s,a=.3){let o=st,l=o.createGain(),c=Ic(e);if(l.connect(s),a){let h=o.createGain();h.gain.value=a,l.connect(h),h.connect(Is)}let u;switch(i){case"flute":{u=gn(l,t,r*.5,.04,.1,.75,n,.16);let h=It("triangle",c,t,u,l),d=o.createOscillator(),f=o.createGain();It("sine",c*2,t,u,l).detune.value=4,d.frequency.value=5.2,f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(c*.009,t+.35),d.connect(f),f.connect(h.frequency),d.start(t),d.stop(u);break}case"boite":{u=gn(l,t,r*.55,.003,.5,.12,.1,.9),It("sine",c,t,u,l);let h=o.createGain();h.connect(l),gn(h,t,.35,.002,.18,.02,.1,.2),It("sine",c*4.01,t,t+.5,h);break}case"cloche":{u=gn(l,t,r*.42,.004,1.1,.15,.2,1.4),It("sine",c,t,u,l);let h=o.createOscillator(),d=o.createGain();h.frequency.value=c*2.76,d.gain.setValueAtTime(c*1.4,t),d.gain.exponentialRampToValueAtTime(1,t+1);let f=It("sine",c*1,t,u,l,5);h.connect(d),d.connect(f.frequency),h.start(t),h.stop(u);break}case"harpe":case"pince":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(Math.min(9e3,c*7),t),h.frequency.exponentialRampToValueAtTime(Math.max(200,c*1.2),t+.4),h.connect(l),u=gn(l,t,r*(i==="harpe"?.4:.34),.003,.35,.2,.05,i==="harpe"?.7:.25),It(i==="harpe"?"triangle":"sawtooth",c,t,u,h);break}case"corde":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=Math.min(3200,c*4),h.connect(l),u=gn(l,t,r*.2,.05,.1,.8,n,.15),It("sawtooth",c,t,u,h,-7),It("sawtooth",c,t,u,h,7);break}case"cuivre":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(c*1.5,t),h.frequency.linearRampToValueAtTime(c*6,t+.07),h.frequency.linearRampToValueAtTime(c*3,t+.3),h.connect(l),u=gn(l,t,r*.27,.03,.12,.75,n,.12),It("sawtooth",c,t,u,h,-5),It("square",c,t,u,h,5);break}case"pulse":{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=3600,h.connect(l),u=gn(l,t,r*.19,.005,.08,.7,n,.06),It("square",c,t,u,h),It("square",c,t,u,h,9);break}default:{let h=o.createBiquadFilter();h.type="lowpass",h.frequency.value=c*3,h.connect(l),u=gn(l,t,r*.36,.12,.2,.85,n,.45),It("triangle",c,t,u,h,-6),It("sine",c,t,u,h,6),It("sawtooth",c,t,u,h).detune.value=2}}}function Nc(i,e,t,n,r,s="bandpass",a=1,o=t){let l=st,c=l.createBufferSource(),u=l.createBiquadFilter(),h=l.createGain();c.buffer=Dc,c.loop=!0,u.type=s,u.Q.value=a,u.frequency.setValueAtTime(t,i),u.frequency.exponentialRampToValueAtTime(Math.max(20,o),i+e),h.gain.setValueAtTime(n,i),h.gain.exponentialRampToValueAtTime(1e-4,i+e),c.connect(u),u.connect(h),h.connect(r),c.start(i,Math.random()),c.stop(i+e+.02)}function B1(i,e,t){let n=st;if(i==="k"||i==="t"){let r=n.createOscillator(),s=n.createGain();r.frequency.setValueAtTime(i==="k"?130:190,e),r.frequency.exponentialRampToValueAtTime(i==="k"?42:80,e+.13),s.gain.setValueAtTime(i==="k"?.5:.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(s),s.connect(t),r.start(e),r.stop(e+.22)}else i==="s"?Nc(e,.13,1900,.24,t,"bandpass",.7):i==="h"&&Nc(e,.04,7500,.09,t,"highpass")}function vn(i){if(i===va||(va=i,!st))return;clearTimeout(xp);let e=st;if(Pc){let m=Pc;m.gain.setTargetAtTime(0,e.currentTime,.22),setTimeout(()=>m.disconnect(),1800),Pc=null}let t=gp[i];if(!t)return;let n=e.createGain();n.gain.value=t.vol??1,n.connect(Lc),Pc=n;let r=60/t.bpm/2,s=z1[t.mode],a=t.ch.split(" ").map(Number),o=t.mel.split(/[\s|]+/).filter(Boolean),l=Math.max(o.length,a.length*t.bar),c=(m,v=0)=>t.key+s[((m-1)%7+7)%7]+12*Math.floor((m-1)/7)+12*v,u=0,h=e.currentTime+.12,d=0,f=()=>{if(!(va!==i||!st)){for(;h<e.currentTime+.28;){let m=u%l,v=Math.floor(m/t.bar)%a.length,g=m%t.bar,p=a[v],S=o[m%o.length];if(S&&/^\d/.test(S)){let M=1;for(;o[(m+M)%o.length]==="-"&&M<12;)M++;let R=+S[0],C=(S.match(/'/g)?.length??0)-(S.match(/,/g)?.length??0);To(t.lead,c(R,C),h,M*r*.94,.62,n,.4),d%2&&t.lead!=="pulse"&&To("boite",c(R,C+1),h,r,.13,n,.5)}if(t.arp){let M=t.arpS[g%t.arpS.length];M>=0&&To(t.arp,c(p+[0,2,4,7,9][M]),h,r*.9,.34,n,.3)}let b=c(p,-1);if(t.bass==="long"?g===0:t.bass==="pas"?g===0||g===(t.bar===6?3:4):t.bass==="galop"&&(g%2===0||g===3)){let M=e.createGain();M.connect(n);let R=t.bass==="long"?r*t.bar*.9:t.bass==="pas"?r*2.4:r*.8,C=gn(M,h,.3,.012,.1,.7,R,.08);It("triangle",Ic(t.bass==="pas"&&g?b+7:b),h,C,M)}if(t.pad&&g===0)for(let M of[0,2,4]){let R=e.createGain(),C=e.createBiquadFilter();C.type="lowpass",C.frequency.value=900,C.connect(R),R.connect(n),R.connect(Is);let P=gn(R,h,t.pad*.085,r*2,r,.9,r*t.bar*.85,r*2);It("sawtooth",Ic(c(p+M)),h,P,C,-8),It("sawtooth",Ic(c(p+M)),h,P,C,8)}t.dr&&B1(t.dr[g%t.dr.length],h,n),h+=r,u++,u%l===0&&d++}xp=setTimeout(f,90)}};f()}function Ao(i){if(i===Uc||(Uc=i,!st)||(zh?.stop(),zh=null,!i))return;let e=st,t=e.createGain();t.gain.value=0,t.gain.linearRampToValueAtTime(1,e.currentTime+2),t.connect(Bh);let n=!0,r=(l,c,u,h,d,f="bandpass")=>{let m=e.createBufferSource(),v=e.createBiquadFilter(),g=e.createGain(),p=e.createOscillator(),S=e.createGain();return m.buffer=Dc,m.loop=!0,v.type=f,v.frequency.value=l,v.Q.value=c,g.gain.value=u,p.frequency.value=h,S.gain.value=u*d,p.connect(S),S.connect(g.gain),m.connect(v),v.connect(g),g.connect(t),m.start(),p.start(),()=>{m.stop(),p.stop()}},s=[],a=(l,c,u)=>{let h=()=>{n&&(u(),setTimeout(h,(l+Math.random()*(c-l))*1e3))};setTimeout(h,Math.random()*c*1e3)},o=(l,c)=>{for(let u=0;u<c;u++){let h=e.currentTime+u*.11,d=e.createOscillator(),f=e.createGain();d.frequency.setValueAtTime(l*(1+Math.random()*.2),h),d.frequency.exponentialRampToValueAtTime(l*(1.3+Math.random()*.3),h+.06),f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(.1,h+.02),f.gain.exponentialRampToValueAtTime(1e-4,h+.09),d.connect(f),f.connect(t),d.start(h),d.stop(h+.1)}};switch(i){case"oiseaux":s.push(r(500,.4,.05,.11,.6)),a(1.5,5,()=>o(2200+Math.random()*1600,2+Math.random()*4|0));break;case"foret":s.push(r(700,.5,.09,.13,.7)),a(2,7,()=>o(1500+Math.random()*1500,1+Math.random()*3|0));break;case"nuit":s.push(r(400,.4,.04,.08,.5)),a(.5,1.6,()=>o(4300,3)),a(7,16,()=>{let l=e.currentTime;for(let c of[0,.35]){let u=e.createGain();u.connect(t),It("sine",360,l+c,gn(u,l+c,.1,.05,.1,.6,.2,.15),u)}});break;case"vent":s.push(r(420,.8,.3,.09,.8),r(900,2,.07,.17,.9));break;case"desert":s.push(r(600,.7,.2,.07,.8),r(2600,1.5,.03,.2,.9));break;case"mer":s.push(r(380,.4,.34,.12,.85,"lowpass"),r(2400,.6,.05,.12,.9)),a(6,15,()=>{let l=e.currentTime,c=e.createGain();c.connect(t),It("triangle",1100,l,gn(c,l,.05,.05,.1,.7,.25,.2),c).frequency.linearRampToValueAtTime(760,l+.45)});break;case"marais":s.push(r(260,.6,.14,.1,.5,"lowpass")),a(.8,3,()=>{let l=e.currentTime,c=e.createGain(),u=130+Math.random()*90;c.connect(t),It("square",u,l,gn(c,l,.035,.02,.05,.5,.12,.06),c)}),a(1,4,()=>o(3600,2));break;case"lave":s.push(r(110,.7,.7,.21,.6,"lowpass")),a(.4,2.2,()=>{let l=e.currentTime,c=e.createGain();c.connect(t),It("sine",90+Math.random()*60,l,gn(c,l,.22,.01,.05,.4,.05,.08),c).frequency.exponentialRampToValueAtTime(240,l+.1)});break;case"neige":s.push(r(800,1.2,.16,.06,.9),r(300,.5,.13,.1,.7));break;case"grotte":s.push(r(120,.8,.2,.05,.5,"lowpass")),a(1,5,()=>{let l=e.currentTime,c=e.createGain(),u=e.createGain();u.gain.value=.9,c.connect(t),c.connect(u),u.connect(Is),It("sine",900+Math.random()*900,l,gn(c,l,.14,.002,.03,.3,.02,.1),c).frequency.exponentialRampToValueAtTime(2200,l+.05)});break;case"reve":s.push(r(1200,6,.1,.07,.9),r(700,8,.12,.11,.9)),a(2,6,()=>To("cloche",78+[0,2,4,7,9][Math.random()*5|0],e.currentTime,.4,.1,t,.6));break}zh={stop(){n=!1,t.gain.setTargetAtTime(0,e.currentTime,.3),setTimeout(()=>{s.forEach(l=>l()),t.disconnect()},1500)}}}function fe(i){if(!(!st||me.effets<=0))try{H1[i]?.()}catch{}}function Zt(i,e=1){if(!st)return;let t=nt[i],n=st;if(!t)return;let r=t.id*2654435761>>>0,s=()=>(r=Math.imul(r^r>>>15,2246822507)+2654435769>>>0)/4294967296,a=Math.max(75,880/(.6+t.taille*1.15))*(.85+s()*.4)*e,o=1+Math.floor(s()*3.2),l={lueur:"triangle",songe:"sine",onde:"sine",rouage:"square",foudre:"sawtooth",ombre:"sawtooth",givre:"triangle"}[t.types[0]]??(s()>.5?"square":"sawtooth"),c=n.currentTime+.01;for(let u=0;u<o;u++){let h=(.09+s()*.22)*(1+t.taille*.12),d=a*(.8+s()*.7),f=n.createGain(),m=n.createBiquadFilter();m.type="lowpass",m.frequency.value=d*(3+s()*4),m.Q.value=3,m.connect(f),f.connect(Ls);let v=n.createGain();v.gain.value=.25,f.connect(v),v.connect(Is);let g=gn(f,c,l==="sine"?.34:.17,.01,.04,.7,h,.07),p=It(l,d,c,g,m);p.frequency.setValueAtTime(d*(.8+s()*.5),c),p.frequency.linearRampToValueAtTime(d*(1+s()*.6),c+h*.35),p.frequency.exponentialRampToValueAtTime(d*(.45+s()*.6),c+h+.05);let S=n.createOscillator(),b=n.createGain();S.frequency.value=12+s()*34,b.gain.value=d*s()*.16,S.connect(b),b.connect(p.frequency),S.start(c),S.stop(g),s()>.5&&Nc(c,h,d*3,.07,Ls,"bandpass",2),c+=h*(.8+s()*.5)}}var z1,Ic,st,Lc,Ls,Bh,Is,Cc,Dc,va,xp,Pc,xa,Uc,zh,He,rt,hn,H1,di=yn(()=>{vp();kn();Si();z1={maj:[0,2,4,5,7,9,11],min:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],lyd:[0,2,4,6,7,9,11],phr:[0,1,3,5,7,8,10],mix:[0,2,4,5,7,9,10]},Ic=i=>440*2**((i-69)/12),st=null,va="",xp=0,Pc=null;xa=()=>va,Uc="",zh=null;He=(i,e,t,n,r,s=0)=>{let a=st.currentTime+s,o=st.createGain();o.connect(Ls);let l=It(i,e,a,gn(o,a,r,.005,n*.3,.6,n*.6,n*.4),o);l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(Math.max(20,t),a+n)},rt=(i,e,t,n,r=0,s=1,a="bandpass")=>Nc(st.currentTime+r,i,e,n,Ls,a,s,t),hn=(i,e,t,n=.5,r=.2)=>e.forEach((s,a)=>s&&To(i,s,st.currentTime+a*t,r,n,Ls,.3)),H1={curseur:()=>He("square",880,990,.04,.06),ok:()=>{He("square",660,700,.05,.08),He("square",990,1050,.08,.08,.05)},annuler:()=>He("square",520,340,.09,.07),refus:()=>{He("square",180,160,.08,.1),He("square",150,130,.1,.1,.09)},texte:()=>He("triangle",420+Math.random()*60,380,.025,.05),menu:()=>{rt(.1,1200,3200,.1),He("triangle",500,800,.08,.1)},porte:()=>{He("square",120,80,.12,.12),rt(.18,600,200,.25)},pas_herbe:()=>rt(.05,1800,900,.05),pas_pierre:()=>rt(.035,900,500,.07,0,2),pas_bois:()=>He("sine",170,110,.05,.1),pas_eau:()=>rt(.12,700,1600,.1,0,2),pas_neige:()=>rt(.07,2600,1400,.06),pas_sable:()=>rt(.06,3e3,1500,.035),coffre:()=>hn("boite",[67,71,74,79,83],.08,.6),objet:()=>hn("boite",[72,76,79,84],.09,.55),objet_rare:()=>hn("cloche",[67,71,74,78,83,86],.11,.5),quete:()=>hn("flute",[69,0,74,78,81],.1,.6,.25),soin:()=>hn("harpe",[60,64,67,71,72,76,79,83],.07,.6),sauve:()=>hn("boite",[76,83,88],.11,.5),niveau:()=>hn("pulse",[67,71,74,79,0,79,83],.07,.6,.12),sceau:()=>hn("cuivre",[60,60,64,67,0,72,71,72],.13,.7,.24),rencontre:()=>{for(let i=0;i<5;i++)He("sawtooth",300+i*160,700+i*220,.1,.1,i*.07);rt(.6,300,6e3,.16)},surprise:()=>{He("square",900,1400,.08,.12),He("square",1400,1400,.12,.1,.08)},fuite:()=>{rt(.3,3e3,600,.15),He("triangle",900,300,.25,.1)},choc:()=>{He("sine",190,50,.16,.6),rt(.12,900,200,.5)},griffe:()=>{for(let i=0;i<3;i++)rt(.07,5200,1500,.35,i*.055,2)},feuille:()=>{for(let i=0;i<5;i++)rt(.06,3600+i*300,1700,.2,i*.05,3)},racine:()=>{He("sawtooth",70,45,.4,.2),rt(.4,300,700,.35)},feu:()=>{rt(.5,400,1900,.5,0,.6),rt(.35,2600,700,.16,.1)},eruption:()=>{He("sine",90,30,.7,.7),rt(.8,200,1700,.6,0,.5)},fumee:()=>rt(.7,900,250,.3,0,.6),eau:()=>{rt(.4,500,2100,.4,0,1.6),He("sine",380,850,.18,.16,.05)},roche:()=>{He("triangle",130,38,.3,.65),rt(.3,420,120,.6,0,.8)},vent:()=>{rt(.5,700,3400,.36,0,2.2),rt(.35,3400,900,.18,.22,2)},foudre:()=>{for(let i=0;i<4;i++)rt(.05,6500,2200,.5,i*.05),He("sawtooth",1900-i*260,160,.05,.16,i*.05);He("sine",110,34,.4,.4,.15)},glace:()=>{hn("boite",[91,95,98,103],.04,.4),rt(.25,7e3,4200,.18,.05,3)},poison:()=>{for(let i=0;i<5;i++)He("sine",170+Math.random()*130,420,.08,.22,i*.07)},reve:()=>{He("sine",420,960,.5,.16),He("sine",636,1400,.5,.1,.06),hn("cloche",[79,86],.15,.25)},ombre:()=>{He("sawtooth",200,52,.45,.24),rt(.45,1300,160,.3)},lumiere:()=>{hn("cloche",[84,88,91,96],.06,.4),He("sine",900,2e3,.3,.09)},metal:()=>{for(let i of[620,947,1430])He("square",i,i*.98,.22,.07);rt(.06,4200,2200,.45)},cadran:()=>{for(let i=0;i<4;i++)He("square",i%2?1150:1500,900,.03,.14,i*.12);hn("cloche",[62,69],.1,.5)},aura:()=>{He("triangle",330,990,.4,.17),hn("boite",[76,81,88],.09,.3)},garde:()=>{He("triangle",600,600,.2,.2),hn("boite",[72,79],.06,.35)},coup:()=>{He("square",210,60,.11,.28),rt(.09,1700,400,.45)},coup_fort:()=>{He("square",270,42,.2,.36),rt(.17,2700,320,.65),hn("boite",[88],.1,.25)},coup_faible:()=>{He("triangle",170,90,.09,.25),rt(.05,700,400,.18)},brise:()=>{rt(.55,8e3,1500,.5,0,1.4),hn("boite",[103,98,95,91,86,83],.035,.5),He("sine",160,40,.5,.5)},ko:()=>{He("triangle",620,70,.7,.28)},xp:()=>He("triangle",600,760,.05,.05),baisse:()=>He("sawtooth",700,260,.3,.1),hausse:()=>He("sawtooth",360,860,.3,.1),lance:()=>{rt(.35,900,2600,.16,0,2),He("triangle",420,980,.3,.12)},aspire:()=>{He("sine",1700,320,.5,.2),hn("harpe",[88,83,79,74,71],.06,.4)},bat:()=>{He("sine",210,120,.12,.4),He("triangle",840,620,.07,.1)},capture:()=>hn("boite",[71,76,79,83,88,91,95],.085,.7),echappe:()=>{rt(.35,6e3,900,.4),He("square",300,900,.16,.12)},ronces:()=>{for(let i=0;i<4;i++)rt(.08,3200,900,.3,i*.07,2)},explose:()=>{He("sine",120,28,.6,.7),rt(.6,900,100,.7,0,.5)},eteint:()=>rt(.7,3500,700,.3,0,.7),tic:()=>He("square",1500,1100,.025,.05),evolue:()=>{hn("harpe",[55,62,67,71,74,79,83,86,91],.055,.7),rt(1,500,7e3,.16)}}});function _p(){addEventListener("keydown",i=>{if(Fc(),Oc){i.preventDefault();let e=Oc;Oc=null,e(i.code);return}i.target?.tagName==="INPUT"&&i.code!=="Enter"&&i.code!=="Escape"||(["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Backspace"].includes(i.code)&&i.preventDefault(),i.code!=="F11"&&(i.repeat||(kc.add(i.code),V1(i.code).forEach(e=>Ds.set(e,performance.now())),i.code==="Space"&&Ds.set("ok",performance.now()))))}),addEventListener("keyup",i=>kc.delete(i.code)),addEventListener("blur",()=>{kc.clear(),zt.down=!1}),addEventListener("mousemove",i=>{zt.x=i.clientX,zt.y=i.clientY,zt.moved=performance.now()}),addEventListener("mousedown",i=>{Fc(),zt.onUI=!!i.target.closest?.(".ui-hit"),i.button===0&&(zt.down=!zt.onUI,zt.clicked=!zt.onUI),i.button===2&&Ds.set("annuler",performance.now())}),addEventListener("mouseup",()=>{zt.down=!1}),addEventListener("contextmenu",i=>i.preventDefault())}function Mp(){let i=navigator.getGamepads?.()[0];if(!i)return;$i.x=Math.abs(i.axes[0])>.25?i.axes[0]:0,$i.y=Math.abs(i.axes[1])>.25?i.axes[1]:0;let e={};for(let t in bp)i.buttons[t]?.pressed&&(e[bp[t]]=!0);$i.x<-.6&&(e.gauche=!0),$i.x>.6&&(e.droite=!0),$i.y<-.6&&(e.haut=!0),$i.y>.6&&(e.bas=!0);for(let t in e)Vh[t]||(Ds.set(t,performance.now()),Fc());Vh=e}var kc,Ds,zt,Oc,Vh,$i,yp,V1,bp,ti,In,zc,wp,Sp,yr,_r=yn(()=>{kn();di();kc=new Set,Ds=new Map,zt={x:0,y:0,down:!1,moved:0,onUI:!1,clicked:!1,right:!1},Oc=null,Vh={},$i={x:0,y:0},yp=i=>{Oc=i},V1=i=>Object.keys(me.keys).filter(e=>me.keys[e].includes(i));bp={0:"ok",1:"annuler",2:"courir",3:"menu",9:"menu",8:"carte",12:"haut",13:"bas",14:"gauche",15:"droite",5:"courir",4:"furtif"};ti=i=>me.keys[i].some(e=>kc.has(e))||!!Vh[i],In=i=>{let e=Ds.get(i);return e===void 0?!1:(Ds.delete(i),performance.now()-e<250)},zc=()=>{Ds.clear(),zt.clicked=!1},wp=()=>{let i=(ti("droite")?1:0)-(ti("gauche")?1:0),e=(ti("bas")?1:0)-(ti("haut")?1:0);return($i.x||$i.y)&&(i=$i.x,e=$i.y),{x:i,y:e}},Sp=null;navigator.keyboard?.getLayoutMap?.().then(i=>Sp=i).catch(()=>{});yr=i=>({ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"Entr\xE9e",Escape:"\xC9chap",Backspace:"Retour",ShiftLeft:"Maj",ShiftRight:"Maj dr.",ControlLeft:"Ctrl",Tab:"Tab",Space:"Espace"})[i]?.replace(/[↑↓←→]/,e=>({"\u2191":"Haut","\u2193":"Bas","\u2190":"Gauche","\u2192":"Droite"})[e])??(Sp?.get(i)?.toUpperCase()||i.replace(/^(Key|Digit)/,""))});function y(i,e="",...t){let[n,r]=i.split("#"),s=document.createElement(n||"div");return r&&(s.id=r),e&&(s.className=e),Gh(s,...t),s}function Gh(i,...e){for(let t of e)Array.isArray(t)?Gh(i,...t):t!=null&&t!==!1&&i.appendChild(t instanceof Node?t:document.createTextNode(String(t)));return i}async function Rp(){let i=new FontFace("Cadran",`url(data:font/ttf;base64,${Qe.font})`);await i.load(),document.fonts.add(i),document.head.append(Object.assign(document.createElement("style"),{textContent:fp})),Nt=y("div#ui"),document.body.append(Nt);let e=new Image;e.src=ma(Qe.ui),await e.decode();for(let r=0;r<6;r++){let s=document.createElement("canvas");s.width=s.height=32,s.getContext("2d").drawImage(e,-r*32,0),Nt.style.setProperty("--f"+r,`url(${s.toDataURL()})`)}Nt.style.setProperty("--icons",`url(${ma(Qe.icons)})`);let t=document.createElement("canvas");t.width=320,t.height=180;let n=t.getContext("2d");for(let r=0;r<90;r++){n.fillStyle=["#8a7ad8","#fff0b0","#ffffff"][r%3],n.globalAlpha=.2+Math.random()*.6;let s=Math.random()*320|0,a=Math.random()*180|0;n.fillRect(s,a,1,1),r%11===0&&(n.fillRect(s-1,a,3,1),n.fillRect(s,a-1,1,3))}Nt.style.setProperty("--stars",`url(${t.toDataURL()})`),addEventListener("resize",Hc),Hc()}function Hc(){let i=innerWidth,e=innerHeight;ni=Math.max(.75,Math.min(i/640,e/360)),ni=ni>=1?Math.floor(ni*2)/2:ni,Ep=i/ni,Tp=e/ni,Q(Nt,{width:Ep+"px",height:Tp+"px",transform:`scale(${ni})`})}function St(i,e={}){let t={el:i,cancel:e.cancel,block:e.block??!0,key:e.key,tick:e.tick,free:e.free};return t.block&&!t.free&&ba()?.sel?.classList.remove("sel"),Nt.append(i),Ai.push(t),rn(t,e.first),t}function at(i){let e=Ai.indexOf(i);e>=0&&Ai.splice(e,1),i.el.remove();let t=ba();t&&rn(t,t.sel?.isConnected?t.sel:void 0,!0)}function rn(i,e,t=!0){let n=Pp(i);if(!n.length)return;let r=e&&n.includes(e)?e:i.sel&&n.includes(i.sel)?i.sel:n[0];Ro(i,r,t)}function Ro(i,e,t=!1){i.sel!==e&&(i.sel?.classList.remove("sel"),t||fe("curseur")),i.sel=e,e.classList.add("sel"),e.scrollIntoView({block:"nearest"}),e._f?.()}function Xn(i,e,t){return i.classList.add("nav","ui-hit"),i._f=t,i._c=e,i.addEventListener("mousemove",()=>{let n=Ai.find(r=>r.el.contains(i));n&&n===ba()&&n.sel!==i&&performance.now()-zt.moved<60&&Ro(n,i)}),i.addEventListener("click",n=>{n.stopPropagation();let r=Ai.find(s=>s.el.contains(i));r&&r===ba()&&(Ro(r,i,!0),i.classList.contains("off")?fe("refus"):fe("ok"),e())}),i}function G1(i,e,t){let n=Pp(i);if(!n.length)return;let r=i.sel??n[0],s=r.getBoundingClientRect(),a=s.left+s.width/2,o=s.top+s.height/2,l=null,c=1e9,u=null,h=-1e9;for(let f of n){if(f===r)continue;let m=f.getBoundingClientRect(),v=m.left+m.width/2-a,g=m.top+m.height/2-o,p=e?Math.min(s.bottom,m.bottom)-Math.max(s.top,m.top):Math.min(s.right,m.right)-Math.max(s.left,m.left),S=e?v*e:g*t,b=Math.abs(e?g:v);if(S>3){let M=S+(p>2?0:b*2.6+20);M<c&&(c=M,l=f)}else S<-3&&p>2&&-S>h&&(h=-S,u=f)}let d=l??(t?u:null);d&&Ro(i,d)}function Ip(){let i=ba();if(!i||i.free||(i.tick?.(),Ai[Ai.length-1]!==i))return;let e=performance.now();for(let[t,n,r]of[["haut",0,-1],["bas",0,1],["gauche",-1,0],["droite",1,0]]){let s=In(t);if(s?Bc={a:t,t:e+320}:Bc.a===t&&ti(t)&&e>Bc.t&&(s=!0,Bc.t=e+85),s){i.key?.(t)||G1(i,n,r);return}}if(In("ok")){!i.key?.("ok")&&i.sel&&(fe(i.sel.classList.contains("off")?"refus":"ok"),i.sel._c?.());return}for(let t of["menu","carte"])if(i.key&&In(t)&&i.key(t))return;if(In("annuler")){if(i.key?.("annuler"))return;i.cancel&&(fe("annuler"),i.cancel())}}function Po(i,e){let t=i+e,n=Ap.get(t);if(!n){let r=atob(Qe[i][e]),s=new Uint8Array(r.length);for(let a=0;a<r.length;a++)s[a]=r.charCodeAt(a);n=URL.createObjectURL(new Blob([s],{type:"image/png"})),Ap.set(t,n)}return n}function On(i,e=1,t={}){let n=Q(y("div","px"+(t.sil?" sil":"")),{width:128*e+"px",height:128*e+"px",backgroundImage:`url(${Po("creature",i)})`,backgroundSize:`${1152*e}px ${320*e}px`,imageRendering:"pixelated",filter:t.prisme&&!t.sil?"hue-rotate(150deg) saturate(1.2)":""});if(t.anim!==!1&&!t.sil){let r=0,s=setInterval(()=>{if(!n.isConnected&&r>3){clearInterval(s);return}r++,n.style.backgroundPosition=`${-(r%6)*128*e}px 0`},150)}return n}function Rt(...i){Nt.querySelectorAll(".toast").forEach((t,n)=>t.style.top=26+(n+1)*28+"px");let e=y("div","toast pl",...i);Nt.append(e),setTimeout(()=>e.remove(),2600)}function Ot(i,...e){i.replaceChildren(),Gh(i,...e)}var Nt,ni,Ep,Tp,Q,Ai,Cp,ba,Pp,Bc,yt,ii,Co,Zi,Ap,Ji,Wh,fi,Ut,pi=yn(()=>{dp();Ti();Ps();Wr();_r();di();_r();ni=1,Ep=640,Tp=360;Q=(i,e)=>(Object.assign(i.style,e),i);Ai=[],Cp=()=>Ai.some(i=>i.block),ba=()=>Ai[Ai.length-1];Pp=i=>[...i.el.querySelectorAll(".nav")].filter(e=>e.offsetParent!==null);Bc={a:"",t:0};yt=(i,e,t={})=>{let n=y("div","bt "+(t.cls??"")+(t.off?" off":""),i);return Xn(n,t.off?()=>{}:e,t.focus)},ii=i=>Q(y("span","ty",$t[i].nom),{background:$t[i].col}),Co=i=>i?Q(y("span","stt",mr[i].ab),{background:mr[i].col}):null,Zi=(i,e=!1)=>{let t=Math.max(0,Math.min(1,i));return y("div","bar"+(e?" x":""),Q(y("i",e?"":t<.22?"b":t<.5?"g":""),{width:(t>0?Math.max(1.5,t*100):0)+"%"}))},Ap=new Map;Ji=(i,e=.5,t={})=>Q(y("div","ic"+(t.sil?" sil":"")),Qe.creature[i]?{backgroundImage:`url(${Po("creature",i)})`,width:64*e+"px",height:64*e+"px",backgroundSize:`${1152*e}px ${320*e}px`,backgroundPosition:`0 ${-256*e}px`,filter:t.prisme&&!t.sil?"hue-rotate(150deg) saturate(1.2)":""}:{});Wh=(i,e=1)=>Q(y("div","px"),{width:80*e+"px",height:80*e+"px",backgroundImage:`url(${Po("human",i)})`,backgroundPosition:`0 ${-60*e}px`,backgroundSize:`${720*e}px ${140*e}px`}),fi=(i,e=1)=>Q(y("div","it"),{backgroundPosition:`${-24*e*Qe.meta.icons.indexOf(i)}px 0`,width:24*e+"px",height:24*e+"px",backgroundSize:`auto ${24*e}px`}),Ut=i=>new Promise(e=>setTimeout(e,i))});var Dp={};pu(Dp,{anim:()=>Et,app:()=>We,ease:()=>ji,initApp:()=>qh,out3:()=>Zr,project:()=>Jr,resize:()=>Io,screenFlash:()=>zn,setScene:()=>$r,tick:()=>Lp,wipeIn:()=>Ln,wipeOut:()=>Yn});function qh(){let i=We.r=new Mc({antialias:!1,powerPreference:"high-performance"});i.domElement.className="jeu",document.body.prepend(i.domElement),i.shadowMap.enabled=!0,i.shadowMap.type=lo,i.outputColorSpace=ar,We.post=new Sc(i),Io(),addEventListener("resize",Io);let e=performance.now(),t=n=>{requestAnimationFrame(t);let r=Math.min(.05,(n-e)/1e3);e=n;try{Lp(r)}catch(s){We.err++<5&&console.error(s)}};requestAnimationFrame(t)}function Io(){let i=innerWidth,e=innerHeight,t=Math.min(1,1920/i)*me.resolution;We.r.setPixelRatio(1),We.r.setSize(Math.round(i*t),Math.round(e*t),!1),We.post.size(Math.round(i*t),Math.round(e*t)),Gt.uAspect.value=i/e,We.cur&&(We.cur.cam.aspect=i/e,We.cur.cam.updateProjectionMatrix()),Hc()}function Lp(i){Mp(),i*=We.slow,We.t+=i,Gt.uTime.value=We.t%3600,Ip();let e=We.cur;if(!e)return;e.update(i);let t=We.post.final.uniforms;We.post.quality.bloom=me.bloom,We.post.quality.dof=me.flou&&e.dof!==0,We.post.tint.copy(e.env.tint),t.focus.value=e.focus,t.rng.value=e.range,t.heat.value=e.heat??0,We.post.render(e.scene,e.cam,e.env.sat)}function $r(i){We.cur=i,i.cam.aspect=innerWidth/innerHeight,i.cam.updateProjectionMatrix()}function Et(i,e){return new Promise(t=>{let n=performance.now(),r=()=>{let s=Math.min(1,(performance.now()-n)/i);e(s),s<1?requestAnimationFrame(r):t()};r()})}async function Yn(i=0,e=450,t="#0d0a1c"){let n=We.post.final.uniforms;n.kind.value=i,n.wcol.value.set(t),await Et(e,r=>{n.wipe.value=i===0?Zr(r):r}),n.wipe.value=1}async function Ln(i=0,e=450){let t=We.post.final.uniforms;t.kind.value=i,await Et(e,n=>{t.wipe.value=Math.max(1e-4,1-(i===0?ji(n):n))}),t.wipe.value=0}function Jr(i,e){let t=i.clone().project(We.cur.cam);return{x:(t.x+1)/2*innerWidth/e,y:(1-t.y)/2*innerHeight/e,z:t.z}}var We,ji,Zr,zn,Mr=yn(()=>{Cn();tp();Gi();kn();pi();_r();We={r:null,post:null,cur:null,t:0,wipe:0,slow:1,err:0};ji=i=>i*i*(3-2*i),Zr=i=>1-(1-i)**3;zn=(i,e=.8,t=300)=>{let n=We.post.final.uniforms.flash.value,r=new _e(i);return Et(t,s=>n.set(r.r,r.g,r.b,e*(1-s)))}});Mr();_r();pi();Cn();Mr();kn();_r();di();function sn(i,e,t){let n=Math.max(0,Math.min(i.w-1,Math.floor(e))),r=Math.max(0,Math.min(i.h-1,Math.floor(t))),s=r*i.w+n,a=i.height[s],o=i.ramp[s],l=e-n,c=t-r;return o?(a+Math.max(0,Math.min(1,o===1?1-c:o===2?l:o===3?c:1-l)))*1:a*1-(i.water[s]?.28:0)}var Ns={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0]},Ki=(i,e)=>Math.abs(i)>Math.abs(e)*1.05?i>0?"e":"o":e>0?"s":"n",Vc={n:"s",s:"n",e:"o",o:"e"};As();Ti();var Ce=(i,e,t,n)=>(r,s)=>r>=i&&r<i+t&&s>=e&&s<e+n,ne=(i,e,t,n,r=.25,s=0)=>(a,o)=>Math.hypot((a+.5-i)/t,(o+.5-e)/n)<1-r*.5+(ca(a*.35,o*.35,s+i)-.5)*r*2,pt=(...i)=>(e,t)=>i.some(n=>n(e,t)),Hn=i=>(e,t)=>!i(e,t),_n=(...i)=>(e,t)=>i.every(n=>n(e,t)),W1=()=>!0,Np={chene:.34,chene2:.34,automne:.34,bouleau:.26,cerisier:.34,pin:.3,pin_neige:.3,ancien:.95,saule:.4,mort:.28,charbon:.3,palmier:.28,cactus:.4,cactus2:.32,champignon:.36,champi_bleu:.36,onirique:.34,buisson:.36,buisson_baies:.36,buisson_sec:.25,rocher:.62,rocher2:.38,rocher_gres:.62,rocher_neige:.62,rocher_lave:.62,stalagmite:.4,cristaux:.42,cristaux_r:.42,corail:.4,ossements:.6,souche:.36,tonneau:.34,caisse:.42,jarre:.26,panneau:.3,lanterne:.16,veilleuse:.75,puits:.8,banc:.45,etal:1.1,colonne:.4,colonne_brisee:.6,engrenage:.7,statue:.55,barque:.95,cloture:.5,brasero:.3,meule:.65,sac:.28,tente:1.15,obelisque:.55,lit:.62,table:.72,chaise:.2,etagere:.7,armoire:.6,cheminee:.85,plante:.26,comptoir:1.1,rayon:.75,horloge:.32,telescope:.5,globe:.4,marmite:.36,ruche:.42,menhir:.5,lampe:.2},q1={lanterne:[16761968,9,6.5,1.5],veilleuse:[10481919,11,8,1.8],brasero:[16751178,12,7,1.1],cristaux:[8052991,5,5,.7],cristaux_r:[14715647,5,5,.7],statue:[16769674,5,5,2.2],obelisque:[9105663,6,6,1.8],rocher_lave:[16742954,4,4,.5],charbon:[16742954,3,3.5,1],onirique:[16773280,4,5,1.6],ancien:[16769674,8,7,1.4],champi_bleu:[8046847,3,4,1.4],cheminee:[16751178,14,8,.8],lampe:[16769184,9,7,1.3],table:[16765066,4,5,1.4],fenetre:[12577023,5,5,1],menhir:[9105663,3,4,1.2],marmite:[12120186,3,4,1]},Bn=class{constructor(e,t,n,r,s,a){let o=r*s,l=(c=0)=>new Uint8Array(o).fill(c);this.W=r,this.H=s,this.r=new qi(a.seed??7+e.length*131+e.charCodeAt(0)*17),this.m={id:e,name:t,sub:a.sub,biome:n,w:r,h:s,indoor:a.indoor,dark:a.dark,music:a.music,amb:a.amb,height:l(a.base??1),ground:l(Pn(a.ground)),side:l(Pn(a.side)),water:l(),ramp:l(),solid:l(),zone:l(),path:l(),props:[],buildings:[],warps:[],npcs:[],chests:[],obstacles:[],signs:[],lights:[],beacons:[],spawn:{x:r/2,z:s/2},zones:{},triggers:[]}}i(e,t){return t*this.W+e}in(e,t){return e>=0&&t>=0&&e<this.W&&t<this.H}each(e,t){for(let n=0;n<this.H;n++)for(let r=0;r<this.W;r++)e(r,n)&&t(this.i(r,n),r,n);return this}void(){return this.m.void=Pn("f_basalte")}level(e,t){return this.each(e,n=>{this.m.height[n]=t})}paint(e,t){let n=Pn(t);return this.each(e,r=>{this.m.ground[r]=n})}side(e,t){let n=Pn(t);return this.each(e,r=>{this.m.side[r]=n})}lake(e,t="galets",n){if(n){let r=(s,a)=>{for(let o=-1;o<2;o++)for(let l=-1;l<2;l++)if(e(s+l,a+o))return!0;return!1};this.paint(r,n)}return this.each(e,r=>{this.m.water[r]=1,this.m.ground[r]=Pn(t),this.m.path[r]=0})}path(e,t=2,n="terre"){let r=Pn(n);for(let s=0;s<e.length-1;s++){let[a,o]=e[s],[l,c]=e[s+1],u=Math.ceil(Math.hypot(l-a,c-o)*2);for(let h=0;h<=u;h++){let d=a+(l-a)*h/u,f=o+(c-o)*h/u;for(let m=0;m<t;m++)for(let v=0;v<t;v++){let g=Math.round(d-t/2+v+.01),p=Math.round(f-t/2+m+.01);if(this.in(g,p)){let S=this.i(g,p);this.m.path[S]=1,this.m.water[S]||(this.m.ground[S]=r)}}}}return this}bridge(e,t,n,r){return this.each(Ce(e,t,n,r),s=>{this.m.water[s]=0,this.m.ground[s]=Pn("plancher"),this.m.side[s]=Pn("plancher"),this.m.path[s]=1})}stairs(e,t,n,r=2){let s=this.m,a={n:1,e:2,s:3,o:4}[n],[o,l]={n:[0,-1],s:[0,1],e:[1,0],o:[-1,0]}[n],c=Math.floor((r-1)/2),u=e+(o?0:c),h=t+(l?0:c),d=p=>s.height[this.i(u+o*p,h+l*p)],f=99;for(let p of[0,1,-1,2,-2,3,-3,4,-4,5,-5])if(this.in(u+o*(p+1),h+l*(p+1))&&this.in(u+o*p,h+l*p)&&d(p+1)>d(p)){f=p;break}if(f===99)throw new Error(`${s.id}: escalier sans d\xE9nivel\xE9 en ${e},${t}`);let m=d(f),v=d(f+1),g=v-m;for(let p=0;p<r;p++)for(let S=-g-1;S<=2;S++){let b=e+(o?0:p)+o*(f+S),M=t+(l?0:p)+l*(f+S);if(!this.in(b,M))continue;let R=this.i(b,M);s.path[R]=1,s.water[R]=0,s.solid[R]=0,S>0?s.height[R]=Math.max(v,S>1?s.height[R]:v):S>-g?(s.height[R]=v-1+S,s.ramp[R]=a):s.height[R]=m}return this}prop(e,t,n,r={}){let s={id:e,x:t,z:n,r:Np[e]??0,...r};r.s&&r.r===void 0&&(s.r*=r.s),this.m.props.push(s);let a=q1[e];return a&&this.m.lights.push({x:t,z:n+.35,y:a[3],c:a[0],i:a[1],r:a[2],night:e==="lanterne"}),this}props(e,t,n={}){return t.forEach(([r,s])=>this.prop(e,r+.5,s+.5,n)),this}fence(e,t,n,r,s="cloture"){let a=Math.max(Math.abs(n-e),Math.abs(r-t));for(let o=0;o<=a;o++){let l=e+Math.sign(n-e)*o,c=t+Math.sign(r-t)*o;this.m.path[this.i(l,c)]||this.prop(s,l+.5,c+.5)}return this}free(e,t,n=0){let r=this.m;for(let s=-n;s<=n;s++)for(let a=-n;a<=n;a++){if(!this.in(e+a,t+s))continue;let o=this.i(e+a,t+s);if(r.path[o]||r.ramp[o]||r.solid[o]&&!a&&!s)return!1}return!0}scatter(e,t,n=W1,r={}){let s=r.on?.map(Pn),a=e.map(([l,c])=>({id:l,w:c})),o=new Set(this.m.props.filter(l=>(l.r??0)>.2).map(l=>Math.floor(l.x)+","+Math.floor(l.z)));return this.each(n,(l,c,u)=>{if(!this.r.chance(t))return;let h=this.m;if(!!h.water[l]!=!!r.water||s&&!s.includes(h.ground[l])||!this.free(c,u,r.gap??0)||o.has(c+","+u))return;let{id:d}=this.r.weighted(a);if((Np[d]??0)>.2){let g=r.sep??1;for(let p=-g;p<=g;p++)for(let S=-g;S<=g;S++)if(o.has(c+S+","+(u+p))&&Math.hypot(S,p)<=g)return;for(let[p,S]of[[0,1],[1,0],[-1,0],[0,-1]])if(!r.edge&&this.in(c+p,u+S)&&h.height[this.i(c+p,u+S)]!==h.height[l])return;o.add(c+","+u)}let[m,v]=r.sc??[.9,1.12];this.prop(d,c+.5+(this.r.next()-.5)*.5,u+.5+(this.r.next()-.5)*.5,{s:m+this.r.next()*(v-m)})})}border(e,t=3,n={}){let r=this.m,s=(o,l)=>Math.min(o,l,this.W-1-o,this.H-1-l)<t+(ca(o*.3,l*.3,5)-.4)*3;this.each(s,(o,l,c)=>{!r.path[o]&&!r.ramp[o]&&(r.solid[o]=1)});let a=e.map(([o,l])=>({id:o,w:l}));return this.each(s,(o,l,c)=>{if(!(r.path[o]||r.ramp[o]||r.water[o]||!((l+c*2)%2===0||this.r.chance(n.dens??.25)))){for(let[u,h]of[[0,1],[1,0],[-1,0],[0,-1]])if(this.in(l+u,c+h)&&r.path[this.i(l+u,c+h)]&&this.r.chance(.6))return;this.prop(this.r.weighted(a).id,l+.5+(this.r.next()-.5)*.6,c+.5+(this.r.next()-.5)*.6,{s:.92+this.r.next()*.25})}})}mass(e,t,n=.5){let r=this.m,s=t.map(([a,o])=>({id:a,w:o}));return this.each(e,(a,o,l)=>{if(r.path[a]||r.ramp[a]||r.water[a])return;let c=r.solid[a];r.solid[a]=1,r.zone[a]=0,!c&&((o+l*2)%2===0||this.r.chance(n-.3))&&this.prop(this.r.weighted(s).id,o+.5+(this.r.next()-.5)*.5,l+.5+(this.r.next()-.5)*.5,{s:.95+this.r.next()*.25})})}house(e,t,n=0,r=0){this.m.buildings.push({round:!0,...e}),this.each(Ce(e.x,e.z,e.w,e.d),a=>{this.m.solid[a]=1,this.m.path[a]=0});let s=e.door??Math.floor(e.w/2);if(s>=0){let a=this.i(e.x+s,e.z+e.d);this.m.path[a]=1,t&&this.warp(e.x+s+.1,e.z+e.d-.05,.8,.42,t,n,r,"n",{sound:"porte"})}return this}warp(e,t,n,r,s,a,o,l,c={}){return this.m.warps.push({x:e,z:t,w:n,d:r,to:s,tx:a,tz:o,dir:l,...c}),this}npc(e){return this.m.npcs.push({dir:"s",move:"fixe",...e,x:e.x+.5,z:e.z+.5}),this.m.path[this.i(Math.floor(e.x),Math.floor(e.z))]||=2,this}chest(e,t,n,r,s=1,a=!1){return this.m.chests.push({id:e,x:t+.5,z:n+.5,item:r,n:s,hidden:a}),this.m.path[this.i(t,n)]||=2,this}sign(e,t,n){return this.prop("panneau",e+.5,t+.5),this.m.signs.push({x:e+.5,z:t+.5,text:n}),this.m.path[this.i(e,t)]||=2,this}beacon(e,t,n){return this.prop("veilleuse",t+.5,n+.5),this.m.beacons.push({id:e,x:t+.5,z:n+.5}),this}block(e,t,n){return n.forEach(([r,s],a)=>{this.m.obstacles.push({id:e+(a?"_"+a:""),kind:t,x:r+.5,z:s+.5}),this.m.path[this.i(r,s)]=1}),this}zone(e,t,n,r,s=.85){this.m.zones[e]=t;let a=r?Array.isArray(r)?r:[r]:[];return this.each(n,(o,l,c)=>{let u=this.m;if(!(u.path[o]===1||u.solid[o]||u.ramp[o])&&(u.zone[o]=e,a.length&&!u.water[o]&&this.r.chance(s)))for(let h=0;h<2;h++)this.prop(a[(l*3+c*5+h)%a.length],l+.25+h*.5+(this.r.next()-.5)*.2,c+.3+h*.45,{s:.9+this.r.next()*.3})})}trigger(e,t,n,r,s,a={}){return this.m.triggers.push({x:e,z:t,w:n,d:r,run:s,...a}),this}light(e,t,n,r,s,a){return this.m.lights.push({x:e,z:t,y:n,c:r,i:s,r:a}),this}spawn(e,t){return this.m.spawn={x:e+.5,z:t+.5},this}done(){let e=this.m,t=new Set;return e.npcs.forEach(n=>t.add(Math.floor(n.x)+","+Math.floor(n.z))),e.chests.forEach(n=>t.add(Math.floor(n.x)+","+Math.floor(n.z))),e.props=e.props.filter(n=>!((n.r??0)>0&&n.id!=="panneau"&&t.has(Math.floor(n.x)+","+Math.floor(n.z)))),e}};function wr(i,e,t,n,r){let s=new Bn(i,e,r.biome??"interieur",t+2,n+5,{ground:r.floor??"plancher",side:r.wall??"f_mur",music:r.music??"village",sub:r.sub,indoor:!0,dark:r.dark,amb:r.amb??""}),a=Pn("f_basalte"),o=r.ex??Math.floor(t/2)+1;return s.m.void=a,s.each((l,c)=>l<1||l>t||c<3||c>=n+3,(l,c,u)=>{s.m.solid[l]=1,s.m.ground[l]=a,s.m.height[l]=u>=n+3?0:4}),s.each(Ce(o,n+3,1,1),l=>{s.m.solid[l]=0,s.m.height[l]=1,s.m.ground[l]=Pn("tapis")}),s.warp(o+.05,n+3.45,.9,.6,r.exit[0],r.exit[1],r.exit[2],"s",{sound:"porte"}),s.spawn(o,n+2)}function Up(i,e,t,n={}){let r=i.w,s=i.h,a=new Uint8Array(i.solid);i.props.forEach(c=>{if((c.r??0)>.22){let u=c.r+.1;for(let h=Math.floor(c.z-u);h<=c.z+u;h++)for(let d=Math.floor(c.x-u);d<=c.x+u;d++)d>=0&&h>=0&&d<r&&h<s&&Math.hypot(d+.5-c.x,h+.5-c.z)<u+.12&&(a[h*r+d]=1)}}),i.chests.forEach(c=>{c.hidden||(a[Math.floor(c.z)*r+Math.floor(c.x)]=1)}),n.open||i.obstacles.forEach(c=>a[Math.floor(c.z)*r+Math.floor(c.x)]=1);let o=new Uint8Array(r*s),l=[Math.floor(t)*r+Math.floor(e)];for(o[l[0]]=1;l.length;){let c=l.pop(),u=c%r,h=c/r|0;for(let[d,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=u+d,v=h+f,g=v*r+m;if(m<0||v<0||m>=r||v>=s||o[g]||a[g]||i.water[g]&&!n.water)continue;let p=sn(i,u+.5+d*.49,h+.5+f*.49),S=sn(i,m+.5-d*.49,v+.5-f*.49);Math.abs(p-S)>.4||(o[g]=1,l.push(g))}}return o}var X1=[["chene",4],["chene2",3],["bouleau",2],["buisson",1]],Fp=()=>{let i=new Bn("clairval","Clairval","plaine",58,50,{ground:"herbe",side:"f_terre",music:"village",sub:"Le village des Veilleurs",seed:21,amb:"oiseaux"});i.level(ne(29,10,19,9,.22),2).level(ne(31,7,10,5.6,.15),3),i.lake(ne(13,33,6.5,4.6,.3),"galets","sable").lake(Ce(0,31,9,3)),i.path([[29,49],[29,30],[29,22]],3).path([[29,25],[43,25],[57,25]],3).path([[29,24],[18,24],[14,21]],2).path([[29,31],[40,34],[45,34]],2).path([[29,22],[29,14],[31,10]],2).path([[22,24],[22,29],[18,31]],2),i.paint(ne(29,26,6.4,5,.12),"paves").each(ne(29,26,6.4,5,.12),e=>{i.m.path[e]=1}),i.stairs(28,19,"n",3).stairs(30,13,"n",2),i.house({x:27,z:5,w:8,d:4,h:3.6,wall:"pierre",roof:"t_violet",door:4,doorK:1},"observatoire",7.5,9.6),i.house({x:17,z:18,w:5,d:4,h:2.3,wall:"colombage",roof:"t_rouge",door:2,chimney:!0},"maison",6.5,8.6),i.house({x:35,z:17,w:6,d:4,h:2.4,wall:"colombage",roof:"t_bleu",door:2},"echoppe",5.5,7.6),i.house({x:42,z:28,w:5,d:5,h:2.4,wall:"chaux",roof:"t_chaume",style:"pignon",door:2},"chaumiere",4.5,7.6),i.house({x:10,z:24,w:4,d:4,h:2.2,wall:"planches",roof:"t_vert",style:"pignon",door:1,doorK:1},"moulin",4.5,7.6),i.paint(Ce(41,37,9,6),"labour");for(let e=37;e<43;e++)for(let t=41;t<50;t++)(e-37)%3!==2&&i.prop("ble",t+.5,e+.5,{s:1.05});return i.fence(40,36,50,36).fence(40,43,50,43).fence(50,37,50,42),i.prop("puits",29.5,26.2).prop("etal",34.6,23.2).prop("banc",25,23.4).prop("banc",33.3,28.6).prop("meule",39,38.5).prop("meule",38.2,41),i.props("lanterne",[[26,21],[32,21],[24,28],[34,27],[27,33],[31,38],[42,23],[50,23],[21,22]]),i.props("tonneau",[[41,20],[41,21],[15,27]]).props("caisse",[[36,22],[47,31]]).props("sac",[[33,21],[40,39]]).props("jarre",[[23,19],[22,20]]).prop("barque",16.6,36.4).prop("statue",24.6,13.5),i.props("cerisier",[[24,30],[35,31],[20,14],[38,12],[47,26]]).prop("fleurs_r",17.5,22.5).prop("fleurs",21.4,22.6).prop("fleurs_b",36.5,21.6).prop("fleurs_r",39.6,21.6),i.beacon("clairval",24,25),i.border(X1,3).scatter([["chene",3],["bouleau",2],["chene2",2]],.05,pt(Ce(0,34,58,16),Ce(0,0,18,24),Ce(42,0,16,22)),{gap:1,sep:2}),i.scatter([["fleurs",4],["fleurs_b",2],["fleurs_r",1],["herbe2",5]],.13,void 0,{on:["herbe"]}).scatter([["buisson",3],["buisson_baies",1],["rocher2",1]],.018,void 0,{on:["herbe"],gap:1}).scatter([["roseaux",3]],.3,_n(ne(13,33,8.5,6.4),Hn(ne(13,33,5,3))),{water:!1}).scatter([["nenuphar",1]],.14,ne(13,33,5,3.4),{water:!0}),i.sign(32,34,`CLAIRVAL \u2014 \xAB Ici, l\u2019heure est toujours belle. \xBB
Sud : Plaine des Ros\xE9es.`).sign(47,23,"Est : Vergers de Ros\xE9pine. Prenez un Nimbe avec vous !"),i.warp(27,49,5,1,"plaine",40,2.2,"s").warp(57,23,1,4,"verger",2.2,30.5,"e"),i.npc({id:"ancien",look:"ancien",x:27,z:22,talk:"ancien"}).npc({id:"gamin",look:"enfant_a",x:32,z:30,move:"flane",talk:"gamin"}).npc({id:"fermier",look:"fermier",x:39,z:36,dir:"e",talk:"fermier"}).npc({id:"pecheur",look:"pecheur",x:19,z:32,dir:"o",talk:"pecheur"}).npc({id:"fillette",look:"enfant_b",x:44,z:34,talk:"fillette"}).npc({id:"cherche",look:"mere",x:20,z:27,talk:"cherche",move:"flane"}),i.chest("clv1",38,6,"argent",2).chest("clv2",9,41,"nectar",1,!1).chest("clvh",47,40,"poussiere",1,!0),i.trigger(26,44,7,1,"sortie_sans_nimbe",{cond:"!starter"}).trigger(52,22,1,6,"sortie_sans_nimbe",{cond:"!starter"}),i.spawn(19,23).done()};var kp=()=>{let i=new Bn("plaine","Plaine des Ros\xE9es","plaine",84,66,{ground:"herbe",side:"f_terre",music:"plaine",sub:"O\xF9 l\u2019herbe garde l\u2019aube",seed:77,amb:"oiseaux"});i.level(pt(ne(17,12,15,10,.3),ne(66,14,16,11,.3)),2).level(pt(ne(14,9,9,6,.25),ne(70,10,9,6,.25)),3).level(ne(62,46,9,7,.3),2);let e=pt(ne(20,41,9,5.5,.35),ne(27,45,5,3.6,.35)),t=ne(70,33,5,3.4,.35);return i.lake(e,"galets","sable").lake(t,"galets","sable"),i.lake(pt(_n(Ce(26,24,39,6),ne(48,27,17,3,.3)),Ce(29,26,14,3),ne(30,28,5,3,.3)),"galets","sable"),i.path([[40,0],[40,12],[37,22],[41,34],[41,48],[40,65]],3).path([[40,14],[28,17],[22,21]],2).path([[41,34],[30,35],[14,32],[0,32]],3).path([[41,36],[54,38],[62,37],[66,28],[64,24]],2).path([[41,50],[52,54],[60,55]],2).path([[30,35],[31,50],[22,53],[12,50]],2),i.bridge(37,25,4,5),i.stairs(21,20,"n",2).stairs(63,24,"n",2).stairs(60,53,"n",2).stairs(15,14,"n",2).stairs(69,15,"n",2),i.border([["chene",4],["chene2",3],["bouleau",2]],3),i.zone(1,"plaine",_n(pt(ne(30,9,7,6,.4),ne(52,16,7,7,.4),ne(52,44,7,5,.4),ne(48,60,6,3.6,.3),ne(12,23,7,4,.4),ne(17,58,10,4.5,.4),ne(74,48,6,9,.4),ne(32,41,4,4,.4),ne(20,9,7,5,.3),ne(66,11,8,5,.4)),Hn(pt(e,t))),["herbe","herbe2"]),i.zone(2,"mare",pt(e,t)),i.prop("menhir",8.5,40.6,{s:1.15}).prop("menhir",10.6,39.6,{s:1.3}).prop("menhir",12.4,41,{s:1.05}).prop("ancien",70,8.2).prop("tente",27,31.6).prop("brasero",29.6,32.6).prop("barque",24.4,49.6).prop("ossements",77,58),i.props("lanterne",[[37,6],[43,14],[43,31],[38,40],[44,52],[27,33],[10,30]]).props("cerisier",[[44,9],[34,15],[47,34],[36,47],[58,35]]).props("meule",[[47,7],[49,8]]).props("souche",[[25,13],[57,41]]),i.scatter([["chene",3],["bouleau",3],["chene2",2]],.035,void 0,{gap:1,sep:2}).scatter([["fleurs",5],["fleurs_b",3],["fleurs_r",2],["herbe2",5]],.12,void 0,{on:["herbe"]}).scatter([["buisson",4],["buisson_baies",2],["rocher2",2],["rocher",1]],.02,void 0,{gap:1,on:["herbe"]}).scatter([["roseaux",1]],.35,_n(pt(ne(20,41,11,7.4),ne(27,45,7,5.4),ne(70,33,7,5)),Hn(pt(e,t)))).scatter([["nenuphar",1]],.13,pt(e,t),{water:!0}),i.beacon("plaine",45,36).sign(43,4,"Nord : Clairval. Sud : C\xF4te de Nacre. Ouest : D\xE9sert d\u2019Ambrelune.").sign(36,33,`Ouest : route du d\xE9sert, coup\xE9e par un \xE9boulement.
Est : \xE9tang des Lotus.`).sign(38,58,"Sud : C\xF4te de Nacre. Route coup\xE9e par un \xE9boulement."),i.block("pl_o","rocher_fele",[[4,31],[4,32],[4,33],[4,30]]).block("pl_s","rocher_fele",[[39,61],[40,61],[41,61],[38,61]]),i.warp(38,0,5,.8,"clairval",29.5,47.6,"n"),i.npc({id:"pl1",look:"enfant_a",x:38,z:17,dir:"e",trainer:"pl1",sight:4}).npc({id:"pl2",look:"enfant_b",x:23,z:33,dir:"s",trainer:"pl2",sight:4}).npc({id:"pl3",look:"fermier",x:55,z:36,dir:"s",trainer:"pl3",sight:4}).npc({id:"campeur",look:"nomade",x:28,z:33,talk:"campeur"}).npc({id:"panier_pt",look:"enfant_a",x:10,z:43,talk:"panier",show:"jamais"}),i.chest("pla1",14,7,"argent",2).chest("pla2",71,12,"nectar",2).chest("pla3",63,45,"miel").chest("pla4",9,50,"verre",5).chest("plah1",77,56,"perle",1,!0).chest("plah2",48,9,"poussiere",1,!0).chest("plah3",11,38,"eclat_sagesse",1,!0),i.trigger(8.4,41.6,4,3,"panier",{cond:"q:panier==1"}),i.spawn(40,3).done()};var Op=()=>{let i=new Bn("verger","Vergers de Ros\xE9pine","plaine",78,58,{ground:"herbe",side:"f_terre",music:"plaine",sub:"P\xE9tales, miel et bourdons",seed:131,amb:"oiseaux"});i.level(ne(40,9,26,9,.3),2).level(ne(47,6,12,5,.25),3).level(ne(62,46,11,8,.3),2);let e=ne(18,45,7,4.4,.35);i.lake(e,"galets","sable"),i.path([[0,31],[14,31],[27,27],[42,30],[58,29],[77,29]],3).path([[27,27],[27,20]],2).path([[42,30],[42,20],[41,13]],2).path([[42,31],[46,43],[56,48]],2).path([[14,32],[22,38],[30,43],[46,43]],2),i.stairs(41,18,"n",2).stairs(53,47,"e",2).stairs(46,11,"n",2),i.house({x:24,z:14,w:6,d:5,h:2.4,wall:"colombage",roof:"t_chaume",style:"pignon",door:2,chimney:!0},"ferme_ruchelle",5.5,7.6),i.border([["chene",3],["chene2",3],["cerisier",2]],3);for(let t=35;t<41;t+=3)for(let n=31;n<42;n+=3)i.free(n,t,0)&&i.prop("cerisier",n+.5,t+.5);for(let t=20;t<27;t+=3)for(let n=48;n<66;n+=3)i.free(n,t,0)&&i.prop("cerisier",n+.5,t+.5,{s:1+n%2*.08});for(let t=18;t<27;t+=3)for(let n=7;n<20;n+=3)i.free(n,t,0)&&i.prop("cerisier",n+.5,t+.5);return i.zone(1,"verger",_n(pt(ne(13,22,8,5,.3),ne(57,23,11,5,.3),ne(35,38,7,4,.3),ne(64,37,8,4,.4),ne(28,50,9,4,.4),ne(63,46,8,5,.3),ne(28,9,8,5,.4),ne(56,9,7,5,.4)),Hn(e)),["herbe","herbe2"]).zone(2,"mare",e),i.props("ruche",[[37,7],[39,6],[44,9],[36,10],[32,17],[33,19],[31,20]]).prop("ruche",47,6.6,{s:1.7,r:.8}).prop("barque",25,46.4).prop("puits",21,28.2-2).prop("etal",33.5,24.4),i.props("lanterne",[[9,29],[24,24],[36,27],[45,33],[57,27],[69,27]]).props("caisse",[[36,24],[30,22]]).props("tonneau",[[31,14],[37,25]]),i.scatter([["fleurs_r",5],["fleurs",3],["fleurs_b",1],["herbe2",4]],.2,void 0,{on:["herbe"]}).scatter([["chene",2],["bouleau",2],["cerisier",3]],.03,void 0,{gap:1,sep:2}).scatter([["buisson",3],["buisson_baies",3],["souche",1]],.02,void 0,{gap:1,on:["herbe"]}).scatter([["roseaux",1]],.35,_n(ne(18,45,9,6.2),Hn(e))).scatter([["nenuphar",1]],.15,e,{water:!0}),i.beacon("verger",38,32).sign(10,33,`Ouest : Clairval. Est : Sylvombre.
Miel de Ruchelle \xE0 la ferme !`).sign(70,32,"Sylvombre. Ne quittez pas le sentier."),i.warp(0,29,.8,5,"clairval",55.6,24.5,"o").warp(77.2,27,.8,5,"foret",2.4,42.5,"e"),i.npc({id:"ruchelle",look:"mere",x:30,z:24,talk:"apicultrice"}).npc({id:"ve1",look:"enfant_b",x:20,z:31,dir:"n",trainer:"ve1",sight:4}).npc({id:"ve2",look:"fermier",x:51,z:31,dir:"n",trainer:"ve2",sight:4}).npc({id:"et1",look:"eteigneur",x:40,z:9,dir:"s",trainer:"et1",sight:3,show:"!t_et1 & q:ruches>=1"}).npc({id:"et2",look:"eteigneur",x:46,z:8,dir:"s",trainer:"et2",sight:3,show:"!t_et2 & q:ruches>=1"}).npc({id:"garde",look:"montagnard",x:72,z:27,dir:"s",talk:"garde_foret"}),i.chest("ver1",56,5,"miel",2).chest("ver2",65,45,"heures",2).chest("ver3",24,52,"infusion",2).chest("verh1",48,5,"plume_or",1,!0).chest("verh2",8,47,"baie",5,!0),i.trigger(73,27,1,5,"barrage_foret",{cond:"q:cadran<4"}),i.spawn(3,30).done()};var zp=[["pin",5],["chene2",3],["chene",2]],Bp=()=>{let i=new Bn("foret","Sylvombre","foret",88,78,{ground:"foret",side:"f_terre",music:"foret",sub:"Le chemin tourne quand on ne regarde pas",seed:211,amb:"foret"}),e=ne(24,17,17,11,.2),t=pt(Ce(50,25,4,14),Ce(46,37,7,4),Ce(43,40,5,12),Ce(38,50,8,5),ne(37,60,11,8,.3),Ce(33,64,9,14),ne(54,24,6,4,.3));i.level(pt(e,Ce(58,0,14,12)),2).level(ne(70,14,15,9,.25),2).level(ne(74,11,8,5,.25),3).level(ne(69,54,13,10,.3),2),i.lake(t,"galets","terre"),i.path([[0,42],[14,42],[24,45],[34,42],[48,44],[58,40],[66,36],[66,24],[64,14],[64,0]],3).path([[24,45],[26,36],[22,28],[24,17]],2).path([[58,40],[64,46],[64,54]],2).path([[24,45],[18,54],[18,64],[28,68]],2).path([[66,30],[76,31],[80,40]],2),i.path([[37,60],[37,77]],5),i.bridge(43,42,6,4),i.stairs(21,28,"n",2).stairs(65,24,"n",3).stairs(63,46,"s",2).stairs(74,17,"n",2),i.paint(ne(24,17,6,4.4,.2),"herbe").paint(ne(12,41,5,4,.3),"herbe").paint(ne(70,43,6,4,.3),"herbe"),i.prop("ancien",24.5,12.6,{s:1.35});for(let n=0;n<11;n++){let r=Math.PI*(.02+n/10*.96),s=24.5+Math.cos(r)*7.4,a=15+Math.sin(r)*5.4;(Math.abs(s-23)>1.6||a<18)&&i.prop("champi_bleu",s,a,{s:.85+n%3*.14})}i.props("lanterne",[[20,17],[28,17]]).props("menhir",[[17,12],[31,12]],{s:1.1});for(let[n,r]of[[27.8,43.4],[23.6,40.4],[27.6,37],[23.4,33.6],[20.4,30.6],[24.8,25.4],[21.2,22]])i.prop("champi_bleu",n,r,{s:.7});return i.house({x:7,z:34,w:5,d:4,h:2.3,wall:"planches",roof:"t_vert",door:2,chimney:!0},"cabane_mousse",5.5,7.6),i.house({x:15,z:34,w:4,d:4,h:2.2,wall:"colombage",roof:"t_vert",style:"pignon",door:1,doorK:1},"tisserande",4.5,7.6),i.path([[9,39],[9,42]],2).path([[16,39],[16,42]],2),i.prop("etal",5.5,45.6).prop("puits",12.5,46.4).props("tonneau",[[13,36],[20,37]]).props("caisse",[[6,40]]).prop("banc",19.4,41).props("lanterne",[[4,40],[13,40],[21,47],[36,45],[57,37],[63,22],[66,9],[66,47]]),i.border(zp,4),i.mass(pt(Ce(4,5,80,4),Ce(74,27,6,3),Ce(78,29,8,4),Ce(73,33,4,13),Ce(73,45,13,2)),zp),i.zone(1,"foret",_n(pt(ne(33,34,8,6,.35),ne(58,32,5,6,.35),ne(74,38,8,6,.35),ne(10,55,6,8,.35),ne(24,57,5,6,.35),ne(54,60,6,8,.4),ne(39,28,6,8,.35),ne(56,49,6,4,.3)),Hn(t)),["fougere","herbe","fougere"]),i.zone(2,"coeur",_n(pt(ne(14,16,6,6,.35),ne(34,17,6,6,.35),ne(76,12,7,6,.35),ne(72,55,8,6,.3)),Hn(t)),["fougere","herbe2"]).zone(3,"mare",t),i.scatter([["pin",4],["chene2",3],["chene",2]],.13,Hn(pt(ne(24,17,9,7),ne(12,41,7,5))),{gap:1,sep:1}).scatter([["champignon",3],["souche",3],["buisson",3],["rocher2",2],["champi_bleu",1]],.035,void 0,{gap:1}).scatter([["fougere",6],["petits_champi",3],["herbe",2],["fleurs_b",1]],.24).scatter([["roseaux",1]],.3,_n(ne(37,60,13,10),Hn(t))).scatter([["nenuphar",1]],.12,t,{water:!0}),i.beacon("foret",23,40).sign(3,45,`SYLVOMBRE
Hameau et Veilleuse droit devant.`).sign(29,47,`Nord : la clairi\xE8re. Suis les champignons bleus.
Est : la Grotte des \xC9chos.`).sign(63,38,"Nord : Grotte des \xC9chos. (Un mur de ronces a pouss\xE9 cette nuit.)").sign(26,66,"Sud : le marais de Fangeline. L\u2019eau a mang\xE9 le chemin."),i.block("fo_n","ronces",[[62,7],[63,7],[64,7],[65,7]]),i.block("fo_e","ronces",[[76,31],[76,30]]),i.warp(0,40,.8,4,"verger",75.6,28.5,"o").warp(62,0,5,.8,"grotte",32.5,55.4,"n").warp(34.2,77.2,5.6,.8,"marais",38.5,3,"s",{cond:"i:sceau_onde"}),i.npc({id:"ysaure",look:"g_seve",x:24,z:15,talk:"ysaure"}).npc({id:"mousse",look:"marchand",x:5,z:44,talk:"marchand_foret"}).npc({id:"bucheron",look:"montagnard",x:17,z:45,talk:"bucheron",move:"flane"}).npc({id:"petite_foret",look:"enfant_b",x:13,z:44,talk:"petite_foret",move:"flane"}),i.npc({id:"fo1",look:"enfant_a",x:31,z:45,dir:"o",trainer:"fo1",sight:4}).npc({id:"fo2",look:"sorciere",x:25,z:35,dir:"s",trainer:"fo2",sight:4}).npc({id:"fo3",look:"pecheur",x:53,z:44,dir:"o",trainer:"fo3",sight:4}).npc({id:"fo4",look:"montagnard",x:67,z:32,dir:"n",trainer:"fo4",sight:4}).npc({id:"et3",look:"eteigneur",x:21,z:25,dir:"s",trainer:"et3",sight:4,show:"!t_et3"}),i.npc({id:"sacha2",look:"rival",x:64,z:15,dir:"s",trainer:"sa2",sight:6,show:"i:sceau_seve & !t_sa2"}).npc({id:"cerf",look:"",creature:"Mousselin",x:73,z:57,talk:"cerf",show:"q:faon==1"}),i.chest("fo1",77,9,"argent",3).chest("fo2",10,60,"nectar",2).chest("fo3",57,64,"heures",2).chest("fo4",80,42,"prisme_pur").chest("fo5",74,60,"eveil",2).chest("fo6",38,22,"miel",2).chest("foh1",31,9,"poussiere",2,!0).chest("foh2",46,70,"perle",1,!0),i.trigger(4,39,2,6,"arrivee_foret",{cond:"q:cadran==4"}),i.spawn(3,42).done()};var Hp=()=>{let i=new Bn("grotte","Grotte des \xC9chos","grotte",64,60,{ground:"grotte",side:"f_grotte",music:"grotte",sub:"Ici, les pas reviennent toujours",seed:307,base:4,dark:.72,indoor:!0,amb:"grotte"}),e=ne(18,25,9,6,.3),t=pt(Ce(29,48,7,10),ne(32,45,10,6,.3),Ce(18,41,12,5),ne(15,40,9,6,.3),Ce(13,28,5,10),ne(18,25,14,10,.25),Ce(27,20,10,5),ne(42,22,9,8,.3),Ce(40,28,6,14),ne(48,42,10,6,.3),Ce(40,42,6,5),ne(47,11,8,7,.3),Ce(44,14,5,6),Ce(44,1,6,8),ne(29,9,8,5,.3),Ce(34,8,8,4),ne(8,10,5,5,.3),Ce(8,13,4,8));i.each((n,r)=>!t(n,r),n=>{i.m.solid[n]=1}).level(t,1),i.level(pt(ne(47,11,9,7.6,.3),Ce(44,0,6,8),ne(29,9,9,6,.3),Ce(33,7,9,5)),2),i.each(Hn(t),n=>{i.m.height[n]=4,i.m.ground[n]=i.void()}),i.lake(_n(e,t),"galets","pierre"),i.each(ne(14.5,22,2.2,1.7,0),n=>{i.m.water[n]=0,i.m.path[n]=2}),i.path([[32,58],[32,46],[20,43],[15,38],[15,32]],2,"pierre").path([[32,46],[44,44],[43,34],[42,22],[46,17],[47,10],[47,1]],2,"pierre").path([[42,22],[32,22]],2,"pierre"),i.stairs(45,18,"n",2),i.props("lanterne",[[30,53],[35,44],[44,40],[40,25],[48,14],[45,4]]);for(let[n,r,s]of[[22,38,1],[10,43,1.2],[54,45,1.3],[53,39,.9],[38,17,1],[48,25,1.1],[27,21,.8],[10,18,1.3],[26,31,1],[24,7,1.2],[6,9,1.1],[52,9,1]])i.prop("cristaux",n+.5,r+.5,{s});return i.props("cristaux_r",[[30,6],[8,7],[51,45]]),i.zone(1,"grotte",_n(t,pt(ne(15,40,8,5),ne(48,43,9,5),ne(42,22,8,7),ne(29,9,7,4),ne(47,11,7,5),ne(18,25,14,10),ne(32,44,9,5)))).zone(2,"mare",_n(e,t)),i.scatter([["stalagmite",5],["rocher",1],["rocher2",3]],.1,t,{gap:1,sep:1}).scatter([["petits_champi",4],["champi_bleu",1]],.06,t,{gap:1}),i.prop("barque",24.4,31.4).beacon("grotte",28,45).sign(34,50,`Grotte des \xC9chos. Sud : Sylvombre. Nord : Cr\xEAtes d\u2019Ardoise.
Une lanterne porte loin, ici.`),i.warp(29,57.2,7,.8,"foret",64.5,2.2,"s").warp(44,0,6,.8,"cretes",23.5,65.4,"n"),i.npc({id:"gr1",look:"mineur",x:43,z:37,dir:"s",trainer:"gr1",sight:4}).npc({id:"gr2",look:"enfant_a",x:18,z:41,dir:"e",trainer:"gr2",sight:5}).npc({id:"et4",look:"eteigneur",x:46,z:8,dir:"s",trainer:"et4",sight:4}).npc({id:"echo",look:"ancien",x:30,z:22,dir:"e",talk:"echo"}),i.chest("gr1",14,21,"eclat_sagesse",1).chest("gr2",55,42,"abysse",3).chest("gr3",24,9,"or",2).chest("gr4",9,40,"infusion",2).chest("grh1",9,9,"poussiere",2,!0),i.spawn(32,55).done()};var Xh={};pu(Xh,{cabane_mousse:()=>Q1,chaumiere:()=>J1,echoppe:()=>Z1,ferme_ruchelle:()=>K1,maison:()=>Y1,moulin:()=>j1,observatoire:()=>$1,tisserande:()=>eb});var Ri=(i,e,t,n=1.5)=>i.prop(e,t,3.04,{y:1+n,r:0}),Y1=()=>{let i=wr("maison","Ta maison",11,6,{exit:["clairval",19.5,23.2],ex:6,wall:"f_mur"});return i.paint(ne(6.5,6.6,2.7,1.8,0),"tapis"),i.prop("lit",2,4.4).prop("armoire",3.9,3.5).prop("cheminee",6.5,3.5).prop("etagere",9,3.45).prop("table",9.6,6.4).prop("chaise",8.4,6.6).prop("chaise",10.8,6.8,{flip:!0}).prop("plante",1.5,8.2).prop("lampe",11.4,3.7).prop("tonneau",11.4,8.3),Ri(i,"fenetre",2.2),Ri(i,"tableau",5,1.7),i.npc({id:"mere",look:"mere",x:8,z:4,talk:"mere"}).done()},$1=()=>{let i=wr("observatoire","L\u2019Observatoire",14,7,{exit:["clairval",31.5,9.9],ex:7,wall:"f_brique",floor:"ruine",music:"ruines",sub:"L\xE0 o\xF9 l\u2019on \xE9coute le temps"});return i.paint(ne(8,6.6,3.4,2.3,0),"laiton").paint(Ce(7,8,1,3),"tapis"),i.prop("telescope",11.6,5.2,{s:1.25}).prop("etagere",2,3.45).prop("etagere",3.8,3.45).prop("etagere",13.8,3.45).prop("horloge",5.4,3.4).prop("globe",2,6.2).prop("table",3,8.4).prop("lanterne",10,3.6).prop("engrenage",13.8,8.6).prop("plante",1.6,9.6).prop("cristaux",14,6.2,{s:.8}),Ri(i,"fenetre",7.6),Ri(i,"tableau",11.8,1.8),i.npc({id:"archiviste",look:"archiviste",x:7,z:5,talk:"archiviste"}).done()},Z1=()=>{let i=wr("echoppe","L\u2019\xC9choppe de Margaux",10,5,{exit:["clairval",37.5,22.2],ex:5});return i.paint(Ce(4,6,3,2),"tapis"),i.prop("comptoir",5.5,5.3).prop("rayon",2,3.5).prop("rayon",4.1,3.5).prop("rayon",9,3.5).prop("caisse",1.6,7.2).prop("sac",2.6,7.4).prop("plante",10.4,7.4).prop("tonneau",10.3,5.2).prop("lampe",10.4,3.7),Ri(i,"fenetre",6.6),i.npc({id:"marchande",look:"marchand",x:5,z:4,talk:"marchande"}),i.done()},J1=()=>{let i=wr("chaumiere","La chaumi\xE8re",8,5,{exit:["clairval",44.5,34.2],ex:4,wall:"f_mur"});return i.paint(ne(5,6.4,2.2,1.4,0),"tapis"),i.prop("cheminee",5,3.5).prop("marmite",6.7,4).prop("lit",1.9,4.4).prop("table",7,6.7).prop("chaise",5.7,6.5).prop("etagere",7.9,3.45).prop("plante",1.5,7.4),Ri(i,"fenetre",3.3),i.npc({id:"jeanne",look:"ancien",x:4,z:5,talk:"chaumiere"}).chest("chm",8,5,"miel").done()},j1=()=>{let i=wr("moulin","Le moulin",8,5,{exit:["clairval",11.5,29.2],ex:4,wall:"f_brique"});return i.prop("engrenage",5,4.1,{s:1.25}).prop("engrenage",7,3.9).prop("sac",1.7,4).prop("sac",2.3,4.2).prop("sac",1.6,5).prop("caisse",8.2,6.8).prop("tonneau",8.3,5.6).prop("lampe",1.6,7.3).prop("meule",2.2,6.4,{s:.7}),Ri(i,"fenetre",3.2),i.npc({id:"meunier",look:"fermier",x:5,z:5,talk:"meunier"}).done()},K1=()=>{let i=wr("ferme_ruchelle","La ferme Ruchelle",9,5,{exit:["verger",26.5,19.9],ex:5});return i.paint(ne(5.4,6.4,2.4,1.4,0),"tapis"),i.prop("ruche",1.8,4).prop("ruche",3,3.9).prop("rayon",5,3.5).prop("cheminee",7.6,3.5).prop("table",7.6,6.7).prop("chaise",6.3,6.6).prop("lit",9.2,5).prop("plante",1.6,7.4),Ri(i,"fenetre",3),i.npc({id:"marchand_miel",look:"mere",x:3,z:5,talk:"vend_miel"}).done()},Q1=()=>{let i=wr("cabane_mousse","La cabane moussue",9,5,{exit:["foret",9.5,38.9],ex:5,wall:"f_mur"});return i.paint(ne(5.5,6.4,2.4,1.4,0),"tapis"),i.prop("cheminee",5.5,3.5).prop("etagere",2,3.45).prop("rayon",8.4,3.5).prop("table",8,6.6).prop("chaise",6.7,6.6).prop("lit",1.9,6.4).prop("plante",9.4,7.5).prop("champi_bleu",3.6,3.6,{s:.6}),Ri(i,"fenetre",3.7),i.npc({id:"mere_faon",look:"mere",x:4,z:4,talk:"mere_faon"}).done()},eb=()=>{let i=wr("tisserande","L\u2019atelier de la tisserande",8,5,{exit:["foret",16.5,38.9],ex:4,wall:"f_mur"});return i.paint(Ce(2,5,6,2),"tapis"),i.prop("etagere",2,3.45).prop("armoire",7.8,3.5).prop("marmite",6,3.9).prop("table",7.2,6.8).prop("chaise",5.9,6.8).prop("sac",1.6,7.3).prop("sac",2.3,7.5).prop("lampe",1.6,5),Ri(i,"fenetre",4.2),Ri(i,"tableau",5.4,1.7),i.npc({id:"tisse",look:"sorciere",x:4,z:4,talk:"tisse"}).chest("tis",8,5,"echo",2).done()};var Us=[{id:"clairval",nom:"Clairval",x:142,y:78,r:17,c:"#8fc46a",niv:"",liens:["plaine","verger","ruines"]},{id:"plaine",nom:"Plaine des Ros\xE9es",x:134,y:114,r:22,c:"#a8d070",niv:"3-6",liens:["lagune","desert"]},{id:"verger",nom:"Vergers de Ros\xE9pine",x:182,y:88,r:18,c:"#c4d870",niv:"6-9",liens:["foret"]},{id:"foret",nom:"Sylvombre",x:224,y:100,r:23,c:"#4f8f5a",niv:"8-16",liens:["grotte","marais"]},{id:"grotte",nom:"Grotte des \xC9chos",x:232,y:66,r:11,c:"#8a80a8",niv:"12-17",liens:["cretes"]},{id:"cretes",nom:"Cr\xEAtes d\u2019Ardoise",x:212,y:38,r:21,c:"#a49a98",niv:"15-22",liens:["neige"]},{id:"desert",nom:"D\xE9sert d\u2019Ambrelune",x:72,y:104,r:27,c:"#ecc880",niv:"20-29",liens:[]},{id:"lagune",nom:"C\xF4te de Nacre",x:128,y:158,r:24,c:"#8ad8d8",niv:"19-30",liens:[]},{id:"marais",nom:"Marais de Fangeline",x:212,y:142,r:21,c:"#8a9a5a",niv:"25-31",liens:["volcan"]},{id:"volcan",nom:"Mont Fournaise",x:266,y:138,r:22,c:"#b05a4a",niv:"32-38",liens:[]},{id:"neige",nom:"N\xE9v\xE9 d\u2019Aubegivre",x:268,y:32,r:22,c:"#dcecfa",niv:"36-42",liens:[]},{id:"ruines",nom:"Le Grand Cadran",x:136,y:36,r:18,c:"#b09ad0",niv:"42-48",liens:[]}],Sr={};var ya={clairval:Fp,plaine:kp,verger:Op,foret:Bp,grotte:Hp,...Xh};Object.assign(Sr,{maison:"clairval",observatoire:"clairval",echoppe:"clairval",chaumiere:"clairval",moulin:"clairval",ferme_ruchelle:"verger",cabane_mousse:"foret",tisserande:"foret"});var Vp=new Map;function _a(i){let e=Vp.get(i);if(!e){let t=ya[i];if(!t)throw new Error("Carte inconnue : "+i);e=t(),Vp.set(i,e)}return e}Cn();Ti();Gi();var tb,nb={galets:0,lave:0,terre:1,boue:2,paves:3,sable:2,pierre:3,grotte:2,cendre:4,glace:1,labour:1,ruine:3,plancher:1,tapis:2,laiton:2,neige:6,herbe:5,foret:6,savane:4,reve:5};async function Gc(i){let e=Qe.meta.ground,t=e.length,n=await(tb??=Rc(Qe.ground,t)),r=i.w,s=i.h,a=(v,g,p,S=0)=>g<0||p<0||g>=r||p>=s?S:v[p*r+g],o=(v,g)=>a(i.height,Math.max(0,Math.min(r-1,v)),Math.max(0,Math.min(s-1,g))),l=new Qs(new Uint8Array(i.ground),r,s,ra);l.needsUpdate=!0;let c=new Float32Array(40);e.forEach((v,g)=>c[g]=nb[v]??0);let u=new Qn({side:_i});u.defines={NIM:1},u.onBeforeCompile=v=>{Vi(v),v.uniforms.uG={value:n},v.uniforms.uId={value:l},v.uniforms.uSz={value:new je(r,s)},v.uniforms.uPr={value:c},v.uniforms.uIn={value:i.indoor?1:0},v.uniforms.uPl={value:f},v.uniforms.uLava={value:e.indexOf("lave")},v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT; varying vec4 vT; varying vec3 vW; varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT; vW=position; vN2=normal;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; varying vec4 vT; varying vec3 vW; varying vec3 vN2; uniform sampler2DArray uG; uniform sampler2D uId; uniform vec2 uSz; uniform float uPr[40]; uniform float uIn,uLava,uPl;
`+Hi+`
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
  diffuseColor.rgb*=tc.rgb*vT.w*cloudShade(vW); float emi=step(.9,tc.a)*step(tc.a,.992);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=tc.rgb*emi*1.5;"),v.fragmentShader=v.fragmentShader.replace(/\n\s*seeThrough\(vec3\(vW\.x[^\n]*/,"")};let h=new Qt,d=16,f=Pn("plancher");for(let v=0;v<s;v+=d)for(let g=0;g<r;g+=d){let p=[],S=[],b=[],M=[],R=(T,x,_,I,U,B,q,$)=>{let O=p.length/3;T.forEach((j,H)=>{p.push(...j),S.push(x,_,I),b.push(U,B,q,$[H])}),Math.abs($[0]+$[2]-$[1]-$[3])>0&&$[0]+$[2]<$[1]+$[3]?M.push(O+1,O+2,O+3,O+1,O+3,O):M.push(O,O+1,O+2,O,O+2,O+3)};for(let T=v;T<Math.min(s,v+d);T++)for(let x=g;x<Math.min(r,g+d);x++){let _=T*r+x,I=i.height[_],U=i.water[_],B=i.ramp[_],q=I*1-(U?.7:0),$=i.side[_],O=(ie,K)=>{let Z=0;for(let[ae,oe]of[[ie-1,K-1],[ie,K-1],[ie-1,K],[ie,K]])o(ae,oe)>I&&!a(i.ramp,ae,oe)&&Z++;return U?.8:1-Z*.13};if(B)for(let K=0;K<4;K++){let Z=K/4,ae=(K+1)/4,oe=(I+(K+1)/4)*1,Y=(I+K/4)*1,le,Me,de,Ue=Pn(i.indoor?"plancher":"paves");B===1?(le=[[x,oe,T+1-ae],[x,oe,T+1-Z],[x+1,oe,T+1-Z],[x+1,oe,T+1-ae]],Me=[[x,oe,T+1-Z],[x,Y,T+1-Z],[x+1,Y,T+1-Z],[x+1,oe,T+1-Z]],de=[0,0,1]):B===3?(le=[[x,oe,T+Z],[x,oe,T+ae],[x+1,oe,T+ae],[x+1,oe,T+Z]],Me=[[x+1,oe,T+Z],[x+1,Y,T+Z],[x,Y,T+Z],[x,oe,T+Z]],de=[0,0,-1]):B===2?(le=[[x+Z,oe,T],[x+Z,oe,T+1],[x+ae,oe,T+1],[x+ae,oe,T]],Me=[[x+Z,oe,T],[x+Z,Y,T],[x+Z,Y,T+1],[x+Z,oe,T+1]],de=[-1,0,0]):(le=[[x+1-ae,oe,T],[x+1-ae,oe,T+1],[x+1-Z,oe,T+1],[x+1-Z,oe,T]],Me=[[x+1-Z,oe,T+1],[x+1-Z,Y,T+1],[x+1-Z,Y,T],[x+1-Z,oe,T]],de=[1,0,0]);let ke=K%2?1.04:.94;R(le,0,1,0,0,Ue,oe,[ke,ke,ke,ke]),R(Me,de[0],0,de[2],1,$,oe+9,[.62,.5,.5,.62]);let Ve=I*1;if(B===1||B===3){let gt=B===1?T+1-ae:T+Z,Ye=B===1?T+1-Z:T+ae;R([[x+1,oe,Ye],[x+1,Ve,Ye],[x+1,Ve,gt],[x+1,oe,gt]],1,0,0,1,$,oe+9,[.8,.6,.6,.8]),R([[x,oe,gt],[x,Ve,gt],[x,Ve,Ye],[x,oe,Ye]],-1,0,0,1,$,oe+9,[.8,.6,.6,.8])}else{let gt=B===2?x+Z:x+1-ae,Ye=B===2?x+ae:x+1-Z;R([[gt,oe,T+1],[gt,Ve,T+1],[Ye,Ve,T+1],[Ye,oe,T+1]],0,0,1,1,$,oe+9,[.9,.7,.7,.9])}}else if(!(i.indoor&&i.void!==void 0&&i.ground[T*r+x]===i.void)){let ie=(K,Z)=>{if(!U)return q;for(let[ae,oe]of[[K-1,Z-1],[K,Z-1],[K-1,Z],[K,Z]])if(ae>=0&&oe>=0&&ae<r&&oe<s&&!i.water[oe*r+ae]&&i.ground[oe*r+ae]!==f)return I*1-.02;return q};R([[x,ie(x,T),T],[x,ie(x,T+1),T+1],[x+1,ie(x+1,T+1),T+1],[x+1,ie(x+1,T),T]],0,1,0,0,0,q,[O(x,T),O(x,T+1),O(x+1,T+1),O(x+1,T)])}let j=(ie,K)=>{let Z=x+ie,ae=T+K;return Z<0||ae<0||Z>=r||ae>=s?i.indoor?q:Math.min(q,-1):i.height[ae*r+Z]*1-(i.water[ae*r+Z]?.7:0)},H=B?I*1:q;for(let[ie,K]of[[0,1],[0,-1],[1,0],[-1,0]]){let Z=j(ie,K);if(!(Z>=H-.001))for(let ae=H;ae>Z+.001;){let oe=Math.max(Z,Math.ceil(ae-1.001)),Y=.62+.38*Math.min(1,ae-Z),le=oe<=Z+.001?.52:.62+.38*Math.min(1,oe-Z),Me=K===1?[[x,ae,T+1],[x,oe,T+1],[x+1,oe,T+1],[x+1,ae,T+1]]:K===-1?[[x+1,ae,T],[x+1,oe,T],[x,oe,T],[x,ae,T]]:ie===1?[[x+1,ae,T+1],[x+1,oe,T+1],[x+1,oe,T],[x+1,ae,T]]:[[x,ae,T],[x,oe,T],[x,oe,T+1],[x,ae,T+1]];R(Me,ie,0,K,1,$,U?99:H,[Y,le,le,Y]),ae=oe}}}if(!p.length)continue;let C=new ln;C.setAttribute("position",new vt(p,3)),C.setAttribute("normal",new vt(S,3)),C.setAttribute("aT",new vt(b,4)),C.setIndex(M);let P=new tt(C,u);P.receiveShadow=!0,P.castShadow=!0,h.add(P)}let m=ib(i);return m&&h.add(m),h}var Gp={defaut:["#2f7fc0","#58c0d8","#f0fbff"],marais:["#3f6a50","#6f9a5c","#c8dc9a"],lagune:["#1f86b8","#5fe0d4","#ffffff"],reve:["#5a4ac0","#b48cf0","#fff0ff"],grotte:["#22407a","#3f7ab8","#b0e8ff"],neige:["#4a86b8","#9ad4ec","#ffffff"],desert:["#2a90a8","#6fd8c8","#ffffff"]};function ib(i){let e=i.w,t=i.h,n=[],r=[],s=[],a=!1,o=new Float32Array((e+1)*(t+1)),l=(m,v)=>m<0||v<0||m>=e||v>=t?!1:!i.water[v*e+m];for(let m=0;m<=t;m++)for(let v=0;v<=e;v++){let g=3;for(let p=-3;p<3;p++)for(let S=-3;S<3;S++)l(v+S,m+p)&&(g=Math.min(g,Math.hypot(S<0?S+1:S,p<0?p+1:p)));o[m*(e+1)+v]=g}for(let m=0;m<t;m++)for(let v=0;v<e;v++)if(i.water[m*e+v]){a=!0;let g=i.height[m*e+v]*1-.2,p=n.length/3;for(let[S,b]of[[0,0],[0,1],[1,1],[1,0]])n.push(v+S,g,m+b),r.push(o[(m+b)*(e+1)+v+S]);s.push(p,p+1,p+2,p,p+2,p+3)}if(!a)return null;let c=new ln;c.setAttribute("position",new vt(n,3)),c.setAttribute("aS",new vt(r,1));let u=new Float32Array(n.length);for(let m=1;m<u.length;m+=3)u[m]=1;c.setAttribute("normal",new Vt(u,3)),c.setIndex(s);let h=(Gp[i.biome]??Gp.defaut).map(m=>new _e(m)),d=new Qn({transparent:!0});d.onBeforeCompile=m=>{Vi(m),m.uniforms.uA={value:h[0]},m.uniforms.uB={value:h[1]},m.uniforms.uC={value:h[2]},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute float aS; varying float vS; varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS; vW=position;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying float vS; varying vec3 vW; uniform vec3 uA,uB,uC;
`+Hi+`
float ca(vec2 p,float t){ vec2 q=p+vec2(sin(p.y*1.3+t),cos(p.x*1.1-t*.8))*.35; return abs(vno(q*1.6+t*.25)-.5)+abs(vno(q*2.7-t*.2+9.)-.5); }`).replace("#include <map_fragment>",`vec2 p=(floor(vW.xz*24.)+.5)/24.; float t=floor(uTime*8.)/8.; float s=vS+(vno(p*1.7)-.5)*.62+(vno(p*4.+t*.3)-.5)*.2; float dp=smoothstep(0.,2.6,s);
  vec3 wc=mix(uB,uA,floor(dp*5.+vno(p*9.)*.6)/5.); float l=ca(p*vec2(.8,1.5),t*.8); if(l<.085) wc=mix(wc,uB*1.15,.75); if(l<.03) wc=mix(wc,uC,.6);
  float r1=vno(vec2(p.x*2.2-t*.35,p.y*7.+t*.4)); if(r1>.83) wc=mix(wc,uC,.35);
  float f=s-.3-.09*sin(t*1.4+vno(p*1.5)*7.); float foam=0.; if(f<-.05) foam=-1.; else if(f<.05) foam=1.; else if(abs(f-.24)<.035&&vno(p*4.+t*.2)>.42) foam=.7; wc=mix(wc,uC,max(foam,0.)*.8);
  float gl2=step(.9965,h21(p+floor(t*2.)*.13))*step(.55,vno(p*.8+t*.2)); diffuseColor.rgb=wc*cloudShade(vW); diffuseColor.a=foam<0.?.26:mix(.62,.93,dp)+foam*.2;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=uC*gl2*.8*(1.-max(foam,0.));")};let f=new tt(c,d);return f.receiveShadow=!0,f.renderOrder=1,f}Cn();Ti();As();Gi();var Wc=1.22,rb={chene:.05,chene2:.05,automne:.05,bouleau:.07,cerisier:.06,pin:.035,pin_neige:.03,ancien:.03,saule:.09,palmier:.08,onirique:.06,buisson:.03,buisson_baies:.03,herbe:.13,herbe2:.13,herbe_seche:.14,herbe_marais:.12,herbe_neige:.1,herbe_cendre:.1,herbe_reve:.14,roseaux:.13,ble:.13,fleurs:.08,fleurs_b:.08,fleurs_r:.08,fougere:.07,algues:.1},sb=new Set(["herbe","herbe2","herbe_seche","herbe_marais","herbe_neige","herbe_cendre","herbe_reve","ble","fleurs","fleurs_b","fleurs_r","roseaux","fougere","petits_champi","nenuphar","coquillage","algues"]),Yh=null,ab="attribute vec4 aB; attribute float aW; varying vec3 vB; varying vec4 vC;",ob=`
  float w_=aW*uWind_; vec3 b_=aB.xyz; float g_=sin(uTime*1.7+b_.x*.55+b_.z*.35)+.5*sin(uTime*3.1+b_.x*1.3); transformed.x+=g_*w_*.6;
  if(aB.w>.5){ vec3 dp=b_-uPlayer; float q=length(dp.xz); if(q<.95&&abs(dp.y)<.8){ float k=(1.-q/.95)*step(.01,aW); transformed.x+=sign(dp.x+.001)*k*.32; transformed.y-=k*.16; } }`;async function lb(){if(Yh)return Yh;let i=await Yr(Qe.props),e=new Qn({map:i,alphaTest:.5,side:Yt}),t=new ta({depthPacking:vc,map:i,alphaTest:.5,side:Yt}),n=r=>{Vi(r),r.uniforms.uWind_=r.uniforms.uWind,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uWind_; uniform vec3 uPlayer;
`+ab).replace("#include <begin_vertex>",`#include <begin_vertex>
`+ob)};return e.onBeforeCompile=r=>{n(r),r.vertexShader=r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vB=aB.xyz; vC=gl_Position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vB; varying vec4 vC;
`+Hi).replace("#include <map_fragment>",`#include <map_fragment>
seeThrough(vB,vC.xy/vC.w); float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); diffuseColor.rgb*=cloudShade(vB);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*e_*uGlow;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},t.onBeforeCompile=n,Yh={m:e,d:t}}async function Ma(i,e,t=14){let{m:n,d:r}=await lb(),[s,a]=Qe.meta.props._,o=new Qt,l=new Map;for(let c of e){let u=Math.floor(c.x/t)+","+Math.floor(c.z/t);(l.get(u)??l.set(u,[]).get(u)).push(c)}for(let c of l.values()){let u=c.length,h=new Float32Array(u*12),d=new Float32Array(u*12),f=new Float32Array(u*8),m=new Float32Array(u*16),v=new Float32Array(u*4),g=[];c.forEach((b,M)=>{let R=mp(b.id),C=b.s??1,P=R.w/32*C,T=R.h/32*C*Wc,x=(b.y??sn(i,b.x,b.z))-R.pad/32*C*Wc*.8,_=b.x-P/2,I=(rb[b.id]??0)*T*.8,U=sb.has(b.id)?1:0,B=b.z+R.pad/32*.3,q=b.flip??gr(b.x*97,b.z*89)>.5,$=R.x/s,O=(R.x+R.w)/s,j=1-R.y/a,H=1-(R.y+R.h)/a,ie=[[_,x,0],[_+P,x,0],[_+P,x+T,I],[_,x+T,I]],K=[[0,H],[1,H],[1,j],[0,j]];ie.forEach((Z,ae)=>{let oe=M*4+ae;h.set([Z[0],Z[1],B],oe*3),d.set([0,.72,.69],oe*3),f.set([(K[ae][0]?1:0)!=(q?1:0)?O:$,K[ae][1]],oe*2),m.set([b.x,x,b.z,U],oe*4),v[oe]=Z[2]}),g.push(M*4,M*4+1,M*4+2,M*4,M*4+2,M*4+3)});let p=new ln;p.setAttribute("position",new Vt(h,3)),p.setAttribute("normal",new Vt(d,3)),p.setAttribute("uv",new Vt(f,2)),p.setAttribute("aB",new Vt(m,4)),p.setAttribute("aW",new Vt(v,1)),p.setIndex(g);let S=new tt(p,n);S.customDepthMaterial=r,S.castShadow=!0,S.receiveShadow=!1,o.add(S)}return o}Cn();Ti();As();Gi();var $h=null,qc={value:0};async function cb(){if($h)return $h;let i=await Rc(Qe.build,Qe.meta.build.length),e=await Yr(Qe.details),t=new Qn({side:Yt});t.onBeforeCompile=r=>{Vi(r),r.uniforms.uG={value:i},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aT; varying vec4 vT; varying vec3 vW; varying vec4 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=aT; vW=position;`).replace("#include <project_vertex>",`#include <project_vertex>
vC=gl_Position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray uG; varying vec4 vT; varying vec3 vW; varying vec4 vC;
`+Hi).replace("#include <map_fragment>","seeThrough(vec3(vW.x,vW.y,vW.z),vC.xy/vC.w); diffuseColor.rgb*=texture(uG,vec3((floor(vT.xy*32.)+.5)/64.,vT.z)).rgb*vT.w*cloudShade(vW);")};let n=new Qn({map:e,alphaTest:.5});return n.onBeforeCompile=r=>{Vi(r),r.uniforms.uNight=qc,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float aL; varying float vL; varying vec3 vW; varying vec4 vC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=aL; vW=position;`).replace("#include <project_vertex>",`#include <project_vertex>
vC=gl_Position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vL; varying vec3 vW; varying vec4 vC; uniform float uNight;
`+Hi).replace("#include <map_fragment>","seeThrough(vW,vC.xy/vC.w); vec4 tx=texture2D(map,vMapUv+vec2(vL>0.&&uNight>vL?32./192.:0.,0.)); diffuseColor*=tx;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=tx.rgb*step(.9,tx.a)*step(tx.a,.992)*(vL>0.?1.5:.5+uNight);")},$h={wall:t,dm:n}}var wa=i=>{let e=Qe.meta.build.indexOf(i);if(e<0)throw new Error("Texture b\xE2timent ? "+i);return e};async function Wp(i,e){if(!e.length)return new Qt;let t=await cb(),n=[],r=[],s=[],a=[],o=[],l=[],c=[],u=(b,M,R,C=1)=>{let P=n.length/3;b.forEach((T,x)=>{n.push(...T),r.push(M[x][0],M[x][1],R,Array.isArray(C)?C[x]:C)});for(let T=1;T<b.length-1;T++)s.push(P,P+T,P+T+1)},h=(b,M,R,C,P,T,x,_,I=0)=>{let U=a.length/3;a.push(b,M,R,b+C,M,R,b+C,M+P,R,b,M+P,R);let B=T/192,q=(T+x)/192,$=1-_/48;o.push(B,$,q,$,q,1,B,1),l.push(I,I,I,I),c.push(U,U+1,U+2,U,U+2,U+3)},d=(b,M,R,C,P,T,x,_=x,I=1)=>{let U=P-M;u([[b,M,T],[C,M,T],[C,P,T],[b,P,T]],[[0,U],[C-b,U],[C-b,0],[0,0]],x,[.72,.72,1,1].map(B=>B*I)),u([[C,M,T],[C,M,R],[C,P,R],[C,P,T]],[[0,U],[T-R,U],[T-R,0],[0,0]],x,.85*I),u([[b,M,R],[b,M,T],[b,P,T],[b,P,R]],[[0,U],[T-R,U],[T-R,0],[0,0]],x,.85*I),u([[C,M,R],[b,M,R],[b,P,R],[C,P,R]],[[0,U],[C-b,U],[C-b,0],[0,0]],x,.8*I),u([[b,P,T],[C,P,T],[C,P,R],[b,P,R]],[[0,T-R],[C-b,T-R],[C-b,0],[0,0]],_,I)};for(let b of e){let M=sn(i,b.x+b.w/2,b.z+b.d/2),R=wa(b.wall),C=wa(b.roof),P=b.x+.1,T=b.x+b.w-.1,x=b.z+.1,_=b.z+b.d-.1,I=M+b.h,U=.32,B=wa("planches"),q=b.x*13+b.z*7;if(b.stone!==!1&&d(P-.06,M,x-.06,T+.06,M+.28,_+.06,wa("pierre")),d(P,M,x,T,I,_,R,R),b.style==="plat"){d(P-.1,I-.12,x-.1,T+.1,I+.22,_+.1,R,C);for(let O=.5;O<b.w-.3;O+=.9)d(b.x+O,I-.42,_,b.x+O+.14,I-.28,_+.22,B)}else if(b.style==="pignon"){let O=(P+T)/2,j=(T-P)*.55,H=I+j,ie=Math.hypot(O-P+U,j),K=I-U*j/(O-P);u([[P,I,_],[T,I,_],[O,H,_]],[[0,0],[T-P,0],[(T-P)/2,-j]],R,.95),u([[T,I,x],[P,I,x],[O,H,x]],[[0,0],[T-P,0],[(T-P)/2,-j]],R,.8);for(let Z of[-1,1]){let ae=Z<0?P-U:T+U,oe=_-x+2*U;u([[ae,K+.1,_+U],[ae,K+.1,x-U],[O,H+.12,x-U],[O,H+.12,_+U]],[[0,ie],[oe,ie],[oe,0],[0,0]],C,Z<0?1.04:.9),u([[ae,K-.08,_+U],[ae,K+.1,_+U],[O,H+.12,_+U],[O,H-.08,_+U]],[[0,.2],[0,0],[ie,0],[ie,.2]],B,1)}h(O-.4,I+.12,_+.02,.8,.8,b.round===!1?64:128,32,32,.3+gr(q,9)*.3)}else{let O=(x+_)/2,j=(_-x)*.5,H=I+j,ie=Math.hypot(O-x+U,j),K=I-U*j/(O-x),Z=T-P+2*U;for(let ae of[P,T])u([[ae,I,x],[ae,I,_],[ae,H,O]],[[0,0],[_-x,0],[(_-x)/2,-j]],R,.85);u([[P-U,K+.1,_+U],[T+U,K+.1,_+U],[T+U,H+.12,O],[P-U,H+.12,O]],[[0,ie],[Z,ie],[Z,0],[0,0]],C,[.92,.92,1.06,1.06]),u([[T+U,K+.1,x-U],[P-U,K+.1,x-U],[P-U,H+.12,O],[T+U,H+.12,O]],[[0,ie],[Z,ie],[Z,0],[0,0]],C,.8),u([[P-U,K-.06,_+U],[T+U,K-.06,_+U],[T+U,K+.1,_+U],[P-U,K+.1,_+U]],[[0,.2],[Z,.2],[Z,0],[0,0]],B,.9);for(let ae of[P-U,T+U])u([[ae,K-.06,_+U],[ae,K+.1,_+U],[ae,H+.12,O],[ae,H-.08,O]],[[0,.2],[0,0],[ie,0],[ie,.2]],B,1);d(P-U,H+.04,O-.09,T+U,H+.2,O+.09,B)}if(b.chimney){let O=T-.9,j=(x+_)/2-.2;d(O,I,j-.25,O+.5,I+(_-x)*.5+.75,j+.25,wa("pierre"))}let $=b.door??Math.floor(b.w/2);$>=0&&(h(b.x+$,M,_+.085,1,1.5,(b.doorK??0)*32,32,48),d(b.x+$-.1,M,_,b.x+$+1.1,M+.07,_+.5,wa("pierre")));for(let O=0;O<b.w-.5;O++){let j=b.x+O+.1;if($>=0&&Math.abs(O-$)<1||b.w>4&&(O+($&1))%2&&b.w%2)continue;let H=.25+gr(q,O)*.35;j+.8<T&&h(j,M+.75,_+.06,.8,.8,64,32,32,H),b.h>3.2&&h(j,M+2.35,_+.06,.8,.8,64,32,32,H+.1)}}let f=new ln;f.setAttribute("position",new vt(n,3)),f.setAttribute("aT",new vt(r,4)),f.setIndex(s);let m=f.toNonIndexed();m.computeVertexNormals();let v=new tt(m,t.wall);v.castShadow=v.receiveShadow=!0;let g=new ln;g.setAttribute("position",new vt(a,3)),g.setAttribute("uv",new vt(o,2)),g.setAttribute("aL",new vt(l,1)),g.setIndex(c),g.computeVertexNormals();let p=new tt(g,t.dm);p.receiveShadow=!0;let S=new Qt;return S.add(v,p),S}Cn();Gi();var Xc=[{h:0,sun:"#7f9cf0",si:1.05,sky:"#5a6cc4",gr:"#2c2a5c",hi:1.25,fog:"#18204a",tint:[.86,.92,1.14],sat:.92,el:.95,az:-.55},{h:4.6,sun:"#8ea0ee",si:1,sky:"#6470c4",gr:"#352e62",hi:1.25,fog:"#2a2c5a",tint:[.9,.93,1.12],sat:.93,el:.8,az:-.8},{h:6.2,sun:"#ffc09a",si:3,sky:"#ccb8ec",gr:"#806478",hi:1.8,fog:"#e8b4b8",tint:[1.06,.98,1.02],sat:1.04,el:.42,az:.95},{h:8.5,sun:"#ffe6bc",si:3,sky:"#bcd8f8",gr:"#7a7868",hi:1.55,fog:"#c8dcf0",tint:[1.02,1,.99],sat:1.06,el:.75,az:.65},{h:13,sun:"#fff4dc",si:3.35,sky:"#c4e0ff",gr:"#82805e",hi:1.6,fog:"#bcd8f4",tint:[1.01,1.01,.98],sat:1.08,el:1.1,az:-.15},{h:16.6,sun:"#ffe2a8",si:3.1,sky:"#c4d4f0",gr:"#807050",hi:1.5,fog:"#d8d4dc",tint:[1.04,1,.96],sat:1.08,el:.75,az:-.7},{h:18.8,sun:"#ff9a5a",si:2.7,sky:"#b08ccc",gr:"#6a4660",hi:1.4,fog:"#e89a80",tint:[1.1,.96,.95],sat:1.1,el:.4,az:-1},{h:20.6,sun:"#a884d8",si:1.4,sky:"#7a70c4",gr:"#403464",hi:1.3,fog:"#54407a",tint:[.98,.92,1.08],sat:1,el:.5,az:-.9},{h:22,sun:"#7f9cf0",si:1.05,sky:"#5a6cc4",gr:"#2c2a5c",hi:1.25,fog:"#18204a",tint:[.86,.92,1.14],sat:.92,el:.9,az:-.5}],Ci=["aube","zenith","crepuscule","nuit"],xn=i=>i>=5&&i<9?"aube":i>=9&&i<17?"zenith":i>=17&&i<21?"crepuscule":"nuit",Yp={aube:6.4,zenith:12.5,crepuscule:18.9,nuit:23.5},qp={foret:{tint:[.98,1.03,.98],cloud:.38},marais:{fog:"#8aa080",fk:.6,near:14,far:44,tint:[.97,1.03,.92]},volcan:{fog:"#7a3a34",fk:.6,near:16,far:50,tint:[1.08,.96,.92],cloud:.4},neige:{fog:"#dcecfa",fk:.4,near:16,far:56,tint:[.97,1,1.06]},desert:{fog:"#f0d4a0",fk:.5,tint:[1.05,1.01,.93],cloud:.1},reve:{fog:"#9a78e0",fk:.7,near:14,far:48,tint:[1.02,.95,1.1]},montagne:{tint:[.99,1,1.03]}},Xp=new _e,ub=new _e,Sa=class{constructor(e,t=2048,n=17){this.scene=e;this.sun=new oo("#fff",3);this.hemi=new ao("#fff","#888",1.5);this.fog=new eo("#bcd",20,70);this.tint=new N(1,1,1);this.sat=1;this.dark=0;let r=this.sun;r.castShadow=!0,r.shadow.mapSize.set(t,t);let s=r.shadow.camera;s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.near=1,s.far=70,r.shadow.bias=-6e-4,r.shadow.normalBias=.035,r.shadow.radius=2,e.add(r,r.target,this.hemi),e.fog=this.fog}set(e,t,n,r={}){let s=Xc.findIndex(S=>S.h>e),a=Xc[s<=0?Xc.length-1:s-1],o=Xc[s<0?0:s],l=a.h,c=o.h<=l?o.h+24:o.h,u=Math.max(0,Math.min(1,((e<l?e+24:e)-l)/(c-l))),h=(S,b)=>S+(b-S)*u,d=(S,b,M)=>S.copy(Xp.set(b)).lerp(ub.set(M),u);d(this.sun.color,a.sun,o.sun),this.sun.intensity=h(a.si,o.si),d(this.hemi.color,a.sky,o.sky),d(this.hemi.groundColor,a.gr,o.gr),this.hemi.intensity=h(a.hi,o.hi),d(this.fog.color,a.fog,o.fog),this.tint.set(h(a.tint[0],o.tint[0]),h(a.tint[1],o.tint[1]),h(a.tint[2],o.tint[2])),this.sat=h(a.sat,o.sat);let f=h(a.el,o.el),m=h(a.az,o.az),v=Math.max(0,Math.min(1,e<12?(6.4-e)/1.6:(e-18.2)/2));qc.value=v,Gt.uGlow.value=.75+v*.9,Gt.uCloud.value=(qp[t]?.cloud??.26)*(1-v*.6);let g=qp[t];this.fog.near=(g?.near??22)+11,this.fog.far=(g?.far??68)+12,g&&(g.fog&&this.fog.color.lerp(Xp.set(g.fog).multiplyScalar(1-v*.72),g.fk??.5),g.tint&&this.tint.multiply(new N(...g.tint))),r.indoor&&(Gt.uCloud.value=0,r.dark?(this.sun.intensity=.5*(1-r.dark*.75),this.sun.color.set("#8a90e0"),this.hemi.color.set("#6a70c0"),this.hemi.groundColor.set("#2a2448"),this.hemi.intensity=1.25*(1-r.dark*.62),this.fog.color.set("#0c0a1e"),this.fog.near=24,this.fog.far=40,this.tint.set(.96,.97,1.08),this.sat=1,f=1.1,m=.2,Gt.uGlow.value=1.6,qc.value=1):(this.sun.intensity=1.3+(1-v)*.7,this.hemi.intensity=1.35,this.hemi.color.set("#ffe8cc"),this.hemi.groundColor.set("#7a5a50"),this.sun.color.set("#ffd8a4"),this.fog.color.set("#150f22"),this.fog.near=40,this.fog.far=80,this.tint.set(1.05,1,.95),f=1,m=-.5));let p=32;this.sun.position.set(n.x+Math.sin(m)*Math.cos(f)*p,n.y+Math.sin(f)*p,n.z+Math.cos(m)*Math.cos(f)*p),this.sun.target.position.copy(n),this.dark=v}};Cn();var Ea=class{constructor(e,t=900,n=-.45){this.tilt=n;this.list=[];this.o=new pn;this.N=t;let r=new mn(1,1),s=new Xt({transparent:!0,depthWrite:!1,vertexShader:"attribute float aA; varying vec4 c; varying vec2 u; void main(){u=uv; c=vec4(instanceColor,aA); gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 c; varying vec2 u; void main(){ vec2 q=abs(floor(u*5.)-2.); if(q.x+q.y>3.5)discard; gl_FragColor=c; }"});this.mesh=new to(r,s,t),this.mesh.instanceColor=new zr(new Float32Array(t*3),3),this.al=new zr(new Float32Array(t),1),r.setAttribute("aA",this.al),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.count=0,e.add(this.mesh)}add(e){return this.list.length<this.N&&(e.t=0,this.list.push(e)),e}update(e,t=0){let n=this.list,r=this.o,s=0;for(let l=0;l<n.length;l++){let c=n[l];if(c.t+=e,!(c.t>=c.life)){if(c.orbit){let u=c.orbit;u.a+=u.w*e,c.x=u.x+Math.cos(u.a)*u.r,c.z=u.z+Math.sin(u.a)*u.r,c.y+=c.vy*e}else{c.vy-=(c.g??0)*e;let u=1-(c.drag??0)*e;c.vx*=u,c.vy*=u,c.vz*=u,c.x+=(c.vx+(c.sway?Math.sin(c.t*2+c.z*3)*c.sway+t*c.sway:0))*e,c.y+=c.vy*e,c.z+=c.vz*e,c.floor!==void 0&&c.y<c.floor&&(c.y=c.floor,c.vy*=-.3,c.vx*=.5)}n[s++]=c}}n.length=s;let a=this.mesh.instanceColor.array,o=this.al.array;for(let l=0;l<s;l++){let c=n[l],u=c.t/c.life,h=c.size*(1+(c.grow??0)*u);r.position.set(c.x,c.y,c.z),r.rotation.set(this.tilt,0,0),r.scale.set(h,h*(c.stretch??1),1),r.updateMatrix(),this.mesh.setMatrixAt(l,r.matrix);let d=c.c,f=c.c2??d,m=1+(c.glow??0);a[l*3]=(d.r+(f.r-d.r)*u)*m,a[l*3+1]=(d.g+(f.g-d.g)*u)*m,a[l*3+2]=(d.b+(f.b-d.b)*u)*m,o[l]=Math.min(1,Math.min(u*8,(1-u)*3))}this.mesh.count=s,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.al.needsUpdate=!0}},mi=i=>new _e(i),et=(i,e)=>i+Math.random()*(e-i),$p=["#8fd060","#c4e070","#5fae52"].map(mi),Zh=mi("#ffffff"),hb=mi("#f6e0ac"),db=mi("#8a7a80"),fb=mi("#ff8a3a"),pb=mi("#c8302a"),mb=mi("#e8ff7a"),gb=["#ffc8dc","#f6a8c8"].map(mi),vb=["#ffe8ff","#c8a8ff","#8ae8ff"].map(mi),xb=mi("#b8e07a"),bb=mi("#a8a0d0"),Jh=mi("#ffe6a0");function Yc(i,e,t,n,r,s=1){let a=(h,d)=>{let f=h*s*r;for(;f>0;)Math.random()<f&&i.add(d()),f--},o=()=>t.x+et(-13,13),l=()=>t.z+et(-10,7),c=t.y,u=()=>a(5*n,()=>({x:o(),y:c+et(.3,1.8),z:l(),vx:et(-.2,.2),vy:et(-.1,.15),vz:0,sway:.5,life:et(2,5),size:.075,c:mb,glow:1.6}));switch(e){case"plaine":a(2.2*(1-n),()=>({x:o()-4,y:c+et(2,6),z:l(),vx:et(.6,1.3),vy:-.35,vz:.1,sway:.5,life:6,size:.1,c:$p[Math.random()*3|0]})),a(5*(1-n),()=>({x:o(),y:c+et(.2,3),z:l(),vx:.2,vy:.06,vz:0,sway:.25,life:5,size:.045,c:Jh,glow:.3})),u();break;case"foret":a(3,()=>({x:o(),y:c+et(3,7),z:l(),vx:et(-.1,.5),vy:-.5,vz:0,sway:.7,life:7,size:.1,c:$p[Math.random()*3|0]})),a(9*(1-n),()=>({x:o(),y:c+et(.2,4),z:l(),vx:.1,vy:.08,vz:0,sway:.2,life:5,size:.05,c:Jh,glow:.5})),u(),u();break;case"verger":a(7,()=>({x:o()-3,y:c+et(2,6),z:l(),vx:et(.4,1),vy:-.45,vz:.1,sway:.6,life:7,size:.09,c:gb[Math.random()*2|0]})),u();break;case"neige":a(46,()=>({x:o()-3,y:c+et(4,8),z:l(),vx:et(.2,.8),vy:et(-1.4,-.8),vz:.1,sway:.5,life:6,size:et(.05,.1),c:Zh,glow:.15}));break;case"desert":a(16,()=>({x:o()-8,y:c+et(.05,1.6),z:l(),vx:et(2.5,5),vy:et(-.05,.1),vz:0,life:4,size:.05,stretch:.6,c:hb}));break;case"volcan":a(12,()=>({x:o(),y:c+et(0,1),z:l(),vx:et(-.2,.5),vy:et(.5,1.4),vz:0,sway:.5,life:4,size:.07,c:fb,c2:pb,glow:1.5})),a(14,()=>({x:o(),y:c+et(4,7),z:l(),vx:.3,vy:-.7,vz:0,sway:.4,life:7,size:.08,c:db}));break;case"marais":a(9,()=>({x:o(),y:c+et(0,1.4),z:l(),vx:.05,vy:et(.1,.3),vz:0,sway:.3,life:5,size:.06,c:xb,glow:.4+n})),u();break;case"reve":a(18,()=>({x:o(),y:c+et(-.5,3),z:l(),vx:0,vy:et(.15,.5),vz:0,sway:.3,life:6,size:et(.05,.11),c:vb[Math.random()*3|0],glow:1.2}));break;case"lagune":a(4,()=>({x:o()-3,y:c+et(.4,4),z:l(),vx:et(.4,1),vy:.05,vz:0,sway:.3,life:5,size:.045,c:Zh,glow:.3}));break;case"grotte":a(6,()=>({x:o(),y:c+et(.3,4),z:l(),vx:.05,vy:-.08,vz:0,sway:.1,life:6,size:.045,c:bb,glow:.6}));break;case"montagne":a(6,()=>({x:o()-4,y:c+et(.5,5),z:l(),vx:et(1,2.4),vy:-.1,vz:0,sway:.3,life:5,size:.05,c:Zh}));break;case"ruines":a(9,()=>({x:o(),y:c+et(0,3),z:l(),vx:0,vy:et(.1,.35),vz:0,sway:.2,life:6,size:.06,c:Jh,glow:1}));break}}Gi();Cn();Ti();Gi();var Lo=class{constructor(e,t,n,r={}){this.tex=e;this.w=t;this.h=n;this.group=new Qt;this.u={uFlash:{value:new ft(1,1,1,0)},uDis:{value:0},uSink:{value:-99},uHue:{value:0},uLit:{value:0}};this.tw=1;this.th=1;this.flip=!1;this.f=[-1,0,0,0,0];let s=e.image;this.tw=s.width,this.th=s.height;let a=r.stretch??Wc;this.mat=new Qn({map:e,alphaTest:.5,side:Yt});let o=this.u;this.mat.onBeforeCompile=u=>{Vi(u),Object.assign(u.uniforms,o),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform vec4 uFlash; uniform float uDis,uSink,uHue,uLit;
`+Hi+"vec3 hue(vec3 c,float a){vec3 k=vec3(.57735);float q=cos(a);return c*q+cross(k,c)*sin(a)+k*dot(k,c)*(1.-q);}").replace("#include <map_fragment>",`#include <map_fragment>
if(vW.y<uSink)discard; float e_=step(.9,diffuseColor.a)*step(diffuseColor.a,.992); if(uDis>0.){ float n=h21(floor(vMapUv*vec2(textureSize(map,0)))); if(n<uDis)discard; if(n<uDis+.12)e_=2.; } if(uHue!=0.)diffuseColor.rgb=max(vec3(0),hue(diffuseColor.rgb,uHue)); diffuseColor.rgb*=cloudShade(vW);`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*(e_*uGlow+uLit); ").replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,uFlash.rgb,uFlash.a);
#include <opaque_fragment>`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},this.geo=new mn(t/32,n/32*a),this.geo.translate(0,n/64*a-(r.pad??4)/32*a,0);let l=this.geo.attributes.normal;for(let u=0;u<l.count;u++)l.setXYZ(u,0,.72,.69);this.mesh=new tt(this.geo,this.mat),this.mesh.castShadow=!0,this.group.add(this.mesh);let c=r.shadow??t/32*.3;this.shadow=new tt(new no(1,18),new Kn({color:1313832,transparent:!0,opacity:.32,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.scale.set(c,c*.6,1),this.shadow.position.y=.03,this.shadow.renderOrder=2,this.group.add(this.shadow),this.frame(0,0)}frame(e,t,n=this.w,r=this.h,s=this.flip){let a=this.f;if(a[0]===e&&a[1]===t&&a[2]===s&&a[3]===n)return;this.f=[e,t,s,n];let o=this.geo.attributes.uv,l=.01,c=(e+l)/this.tw,u=(e+n-l)/this.tw,h=1-(t+l)/this.th,d=1-(t+r-l)/this.th,[f,m]=s?[u,c]:[c,u];o.setXY(0,f,h),o.setXY(1,m,h),o.setXY(2,f,d),o.setXY(3,m,d),o.needsUpdate=!0}flash(e,t){let n=new _e(e);this.u.uFlash.value.set(n.r,n.g,n.b,t)}dispose(){this.geo.dispose(),this.mat.dispose(),this.shadow.geometry.dispose(),this.shadow.material.dispose(),this.group.removeFromParent()}};async function Ta(i){return new Lo(await Yr(Qe.human[i]??Qe.human.fermier),48,60,{pad:5,shadow:.34})}function Aa(i,e,t,n){let r=e==="s"?0:e==="n"?1:2;i.flip=e==="o",i.frame((r*5+(t?1+(Math.floor(n*8)&3):0))*48,0)}async function $c(i){return new Lo(await Yr(Qe.creature[i]),64,64,{pad:3,shadow:.5})}function Zc(i,e,t,n,r=7){let s=e==="s"?0:e==="n"?1:2;i.flip=e==="o",i.frame((s*4+(t?Math.floor(n*r)&3:(Math.floor(n*2.2)&1)*2))*64,256)}async function Zp(i,e){let t=new Lo(await Yr(Qe.creature[i]),128,128,{pad:6,stretch:1.06,shadow:1});return t.row=e?128:0,t.frame(0,e?128:0),t}Si();Si();Ti();var Jp=["crepuscule","nuit"],dn=(i,e,t={})=>e.split(" ").map(n=>{let[r,s]=n.split(":");return{sp:r,w:+s,lv:i,h:nt[r]?.heures,...t[r]}});var jh={plaine:dn([3,6],"Grignotin:28 Plumiau:26 Chenillume:18 Abeillon:16 T\xEAtarseau:8 Louvio:10 Hiboulette:12 Marcaillou:6 Suiechat:3",{Louvio:{h:Jp}}),mare:dn([4,8],"T\xEAtarseau:40 Coquiluit:20 Lotlune:1",{T\u00EAtarseau:{eau:!0}}),verger:dn([6,9],"Abeillon:26 Grignotin:20 Chenillume:18 Plumiau:18 Champidou:8 Louvio:12 Hiboulette:14 Suiechat:8 Loirgueil:3"),foret:dn([8,13],"Champidou:28 Chenillume:18 Cocolampe:8 Hiboulette:22 Louvio:14 Coquiluit:12 Plumiau:10 T\xEAtarseau:8 Mousselin:1"),coeur:dn([12,16],"Champidou:20 Cocolampe:18 Louvio:18 Hiboulette:18 Coquiluit:14 Myc\xE9lion:2 Lunombelle:4 Solombelle:4 N\xE9nuf\xE9e:5 Masquerin:1"),grotte:dn([12,17],"Chuchauve:34 Marcaillou:26 Taupignon:18 Quartzille:9 Coquiluit:10 Tisonnet:1"),mines:dn([17,22],"Taupignon:28 Chuchauve:22 Marcaillou:16 Quartzille:12 Sangliroc:6 Murmurion:6 Foretaupe:2 Gravelin:6"),crete:dn([15,21],"Cabrioche:30 Marcaillou:20 Girouaile:16 Fur\xE9clair:14 Cervolant:5 Sangliroc:5 Plumiau:8 Vouivreau:2"),sommet:dn([28,34],"Spiroc:22 Z\xE9phalcon:12 Tonnermine:12 Cervolant:14 Sangliroc:14 Vouivreau:8 Vouivrage:2"),desert:dn([20,26],"Scaraboule:26 Cactipic:24 Sabrelin:22 Gerboisable:14 Chacirage:6 Cobrazier:3 Saguerrier:3"),temple:dn([24,29],"Sabrelin:22 Scaraboule:22 Gravelin:16 Scarasol:5 Cobrazier:8 Chacirage:10 Tictaquin:6"),plage:dn([19,25],"Pincoffre:28 Coquiluit:18 Tort\xEElot:10 T\xEAtarseau:8 Hippocorail:14 M\xE9dusine:18 Girouaile:8",{Hippocorail:{eau:!0},M\u00E9dusine:{eau:!0,h:Jp},Tort\u00EElot:{}}),recif:dn([24,30],"Hippocorail:26 M\xE9dusine:22 Pincoffre:18 Tort\xEElot:14 Chevalgue:4 Limaphare:5 Crabastion:4 M\xE9dorage:3",Object.fromEntries("Hippocorail M\xE9dusine Tort\xEElot Chevalgue M\xE9dorage".split(" ").map(i=>[i,{eau:!0}]))),abysse:dn([27,33],"Lanterlotte:32 Chuchauve:12 M\xE9dusine:14 Encrelet:18 Abyssaire:3 Murmurion:8 Calligrieuvre:1",{M\u00E9dusine:{h:void 0}}),marais:dn([25,31],"Vasouille:26 Follette:20 Roselane:14 Libellame:10 N\xE9nuf\xE9e:10 Champidou:10 Myc\xE9lion:5 Crapuisard:6 Alligorge:3 Feufollaire:3"),volcan:dn([32,38],"Veaulcan:28 Suiechat:16 Fourmilave:18 Flambrose:8 Fumatou:6 Taurogne:4 Cobrazier:6 Scarasol:5"),neige:dn([36,42],"Manchotte:24 Lapivre:22 Mammouflon:20 Sanglacial:6 Empergel:5 Renardore:3 Li\xE8vrost:4 Mastoneige:3"),ruines:dn([42,48],"Gravelin:20 Tictaquin:20 Cadranuit:12 Encrelet:12 M\xE9galourd:5 Horlogarde:3 Masquerin:9 Calligrieuvre:4 Vesperoup:6"),songes:dn([34,42],"Somnours:24 N\xE9nuf\xE9e:18 Masquerin:14 Lunombelle:12 Hiboulette:8 N\xE9bulours:3 Lotusine:3 Li\xE8vrost:6 Encrelet:8")},jp=(i,e,t)=>(jh[i]??[]).filter(n=>Qe.creature[n.sp]&&(!n.h||n.h.includes(e))&&!!n.eau===t);ei();As();Ti();pi();pi();kn();ei();kn();var Jc=[],jc={},Fs=(i,e,t,n,r=!1)=>{let s={id:i,nom:e,gain:t,pas:n,main:r};Jc.push(s),jc[i]=s};Fs("cadran","Le Cadran bris\xE9","L\u2019aube de Cadrane",["Rejoins l\u2019Archiviste Ma\xEBlle Orso \xE0 l\u2019Observatoire, au nord de Clairval.","Accueille ton premier Nimbe sauvage dans la Plaine des Ros\xE9es, au sud.","Retourne montrer ton Nimbe \xE0 l\u2019Archiviste.","Traverse les Vergers de Ros\xE9pine, \xE0 l\u2019est de Clairval.","Trouve Ysaure, Gardienne de S\xE8ve, au c\u0153ur de Sylvombre.","Tranche les ronces au nord de Sylvombre et traverse la Grotte des \xC9chos.","Affronte Bastan, Gardien de Roche, \xE0 Haut\xE9caille.","Deux Heures appellent : la c\xF4te de Nacre au sud de la Plaine, le d\xE9sert d\u2019Ambrelune \xE0 l\u2019ouest.","Marche sur l\u2019eau au sud de Sylvombre jusqu\u2019au marais de Fangeline.","Traverse les brumes, \xE0 l\u2019est du marais, vers le Mont Fournaise.","\xC9teins les feux du col, \xE0 l\u2019est des Cr\xEAtes, et rejoins le N\xE9v\xE9 d\u2019Aubegivre.","Les sept Heures sont r\xE9unies. Le Grand Cadran t\u2019attend, au nord de Clairval.","Arr\xEAte Noctar au sommet du Grand Cadran."],!0);Fs("panier","Le panier de Lise","3 lanternes d\u2019argent",["Lise a perdu son panier dans la Plaine des Ros\xE9es, pr\xE8s des trois pierres.","Rapporte le panier \xE0 Lise, \xE0 Clairval."]);Fs("nuit_hibou","Celui qui veille","Lanterne-\xE9cho \xD73",["L\u2019ancien de Clairval veut voir un Hiboulette. Ils ne sortent que la nuit, dans les Vergers.","Montre le Hiboulette \xE0 l\u2019ancien (il doit \xEAtre dans ton \xE9quipe)."]);Fs("ruches","Le bourdon de Ros\xE9pine","2 miels de Ruchelle et 400 \xE9clats",["Des \xC9teigneurs r\xF4dent autour des ruches de Ros\xE9pine. Chasse-les.","Annonce la nouvelle \xE0 l\u2019apicultrice."]);Fs("faon","Le faon \xE9gar\xE9","3 lanternes d\u2019argent et un miel",["Ondine, \xE0 Sylvombre, a perdu son Mousselin. Il aime l\u2019herbe haute, \xE0 l\u2019est, au-del\xE0 du ruisseau.","Raccompagne le faon : retourne voir Ondine dans la cabane moussue."]);Fs("soie","Le fil de lumi\xE8re","3 lanternes des heures",["La tisserande de Sylvombre veut voir un Cocolampe. Une Chenillume en devient un en grandissant."]);Fs("enigme","L\u2019homme qui parle deux fois","\xC9clat de sagesse",["R\xE9ponds \xE0 l\u2019\xE9nigme du vieil homme, dans la Grotte des \xC9chos."]);function Kp(){let i=k.g.suivi?jc[k.g.suivi]:null;for(let e of[i,...Jc.filter(t=>t.main)])if(e){let t=k.g.quests[e.id]??0;if(t>0&&t<=e.pas.length)return{nom:e.nom,txt:e.pas[t-1]}}return null}var Ra=i=>{let e=k.g.quests[i.id]??0;return e===0?"inconnue":e>i.pas.length?"finie":"en cours"};var Pi={aube:"Aube",zenith:"Z\xE9nith",crepuscule:"Cr\xE9puscule",nuit:"Nuit"},Er={aube:"#f8a8b8",zenith:"#ffe07a",crepuscule:"#e07a5a",nuit:"#7a8af0"};function Kc(i,e){let t=e??document.createElement("canvas");t.width=t.height=26,t.className="px";let n=t.getContext("2d"),r=(o,l,c)=>{n.fillStyle=c,n.fillRect(o,l,1,1)},s=xn(i);for(let o=0;o<26;o++)for(let l=0;l<26;l++){let c=Math.hypot(l-12.5,o-12.5);if(!(c>12.6))if(c>11.4)r(l,o,"#5a3f2c");else if(c>9.8)r(l,o,o<12?"#fff0b0":"#e8b85a");else if(c>8.9)r(l,o,"#5a3f2c");else{let u=((Math.atan2(l-12.5,-(o-12.5))/6.2832+1)%1*24+12)%24,h=xn(u);r(l,o,h===s?Er[h]:{aube:"#6a4a68",zenith:"#6a6048",crepuscule:"#5c3a4a",nuit:"#2c3064"}[h])}}let a=(i+12)%24/24*6.2832;for(let o=-2;o<8;o++){let l=Math.round(12.5+Math.sin(a)*o-.5),c=Math.round(12.5-Math.cos(a)*o-.5);r(l,c,"#fff"),r(l+1,c,o<5?"#d8d0f0":"#fff")}return r(12,12,"#5a3f2c"),r(13,13,"#5a3f2c"),t}var Qc=class{constructor(){this.el=y("div","lay hud");this.clk=y("div","clk");this.obj=y("div","obj");this.tm=y("div","tm");this.cv=Kc(8);this.tx=y("div","r");this.k="";this.t=0;this.off=!1;this.clk.append(this.tx,Q(this.cv,{width:"26px",height:"26px"})),this.obj.style.display="none",this.el.append(this.clk,this.obj,this.tm),Nt.prepend(this.el)}show(e){this.off=!e,this.el.classList.toggle("hid",!e)}place(e){document.querySelectorAll(".lieu").forEach(n=>n.remove());let t=y("div","lieu",y("b","",e.name),y("hr"),e.sub?y("i","",e.sub):null);Nt.append(t),setTimeout(()=>t.remove(),3700)}update(e,t){if(this.el.classList.toggle("hid",this.off||!t&&!!document.querySelector(".full,.cbt")),(this.t+=1)%12)return;let n=k.g,r=Kp(),s=[Math.floor(n.hour*6),n.or,r?.txt,n.team.map(l=>l.uid+l.pv+l.sp+l.lv).join()].join("|");if(s===this.k)return;this.k=s,Kc(n.hour,this.cv);let a=Math.floor(n.hour),o=Math.floor(n.hour%1*6)*10;this.tx.replaceChildren(y("div","",`${String(a).padStart(2,"0")}:${String(o).padStart(2,"0")} \xB7 ${Pi[xn(n.hour)]}`),y("div","gold",n.or+" \u25E6".replace("\u25E6","\xE9c."))),this.obj.replaceChildren(...r?[y("b","",r.nom),r.txt]:[]),this.obj.style.display=r?"":"none",this.tm.replaceChildren(...n.team.map(l=>y("div",l.pv<=0?"dim":"",Q(Ji(l.sp,.5,l),{}),Zi(l.pv/kt(l)))))}};var Oe={},_t=(i,e,t,n,r,s,a,o={})=>{Oe[i]={id:i,nom:e,cat:t,prix:n,icon:r,col:s,desc:a,...o}};_t("verre","Lanterne de verre","lanternes",60,"lanterne","#a8d8e8","La lanterne du Veilleur d\xE9butant. Accueille un Nimbe qui y consent.",{bonus:()=>1});_t("argent","Lanterne d\u2019argent","lanternes",180,"lanterne","#d0d4e4","Sa flamme est plus douce. Accueil \xD71,6.",{bonus:()=>1.6});_t("or","Lanterne d\u2019or","lanternes",420,"lanterne","#f4c84a","Une flamme qu\u2019on ne quitte pas. Accueil \xD72,3.",{bonus:()=>2.3});_t("heures","Lanterne des heures","lanternes",240,"lanterne","#f09a6a","\xD73,2 si le Cadran est sur l\u2019heure du Nimbe, \xD71 sinon.",{bonus:i=>i.typePhase?3.2:1});_t("eveil","Lanterne d\u2019\xE9veil","lanternes",220,"lanterne","#f8a8c8","\xD73,5 au premier tour, \xD70,9 ensuite.",{bonus:i=>i.tour<=1?3.5:.9});_t("echo","Lanterne-\xE9cho","lanternes",220,"lanterne","#a88af0","\xD72,8 si l\u2019esp\xE8ce figure d\xE9j\xE0 au Luminaire.",{bonus:i=>i.connu?2.8:1});_t("abysse","Lanterne des profondeurs","lanternes",220,"lanterne","#3a8ad0","\xD72,8 sur les Nimbes d\u2019Onde, ou dans les grottes.",{bonus:i=>i.types.includes("onde")||i.dark?2.8:1});_t("felure","Lanterne f\xEAl\xE9e","lanternes",260,"lanterne","#e05a6a","\xD72 de plus sur un Nimbe bris\xE9, \xD70,7 sinon.",{bonus:i=>i.brise?2:.7});_t("astrale","Lanterne astrale","lanternes",0,"lanterne","#ffffff","Contient un \xE9clat du Cadran. Aucun Nimbe n\u2019y r\xE9siste.",{bonus:()=>999});_t("baie","Baie douce","soins",40,"baie","#e85a6a","Rend 30 PV.",{soin:30});_t("nectar","Nectar de ros\xE9e","soins",120,"fiole","#6ad0a0","Rend 80 PV.",{soin:80});_t("elixir","\xC9lixir d\u2019aurore","soins",320,"fiole","#f0a0e0","Rend tous les PV.",{full:!0});_t("infusion","Infusion claire","soins",90,"fiole","#f0d86a","Soigne toutes les alt\xE9rations.",{cure:"tout"});_t("braisette","Braise de vie","soins",260,"gemme","#ff9a4a","Ranime un Nimbe \xE9vanoui avec la moiti\xE9 de ses PV.",{revive:.5});_t("miel","Miel de Ruchelle","soins",150,"baie","#f4b83a","Un d\xE9lice qui renforce le lien.",{lien:25});_t("eclat_sagesse","\xC9clat de sagesse","soins",600,"gemme","#8af0ff","Fait gagner un niveau.",{xp:1});_t("coeur_givre","C\u0153ur de givre","tresors",900,"gemme","#a8ecff","Un froid tr\xE8s ancien. Certains Nimbes de pierre y r\xE9pondent.",{evo:!0});_t("prisme_pur","Prisme pur","tresors",900,"gemme","#ffd0ff","La lumi\xE8re y tourne sans sortir. Certains Nimbes de cristal y r\xE9pondent.",{evo:!0});_t("poussiere","Poussi\xE8re d\u2019heure","tresors",300,"gemme","#f0d890","Du temps en grains. Les marchands en raffolent.");_t("perle","Perle de lune","tresors",700,"gemme","#e8ecff","Tomb\xE9e avec l\u2019ancienne lune. Se vend tr\xE8s bien.");_t("plume_or","Plume d\u2019or","tresors",1500,"plume","#ffd85a","Trop belle pour \xE9crire avec.");_t("luminaire","Le Luminaire","cles",0,"livre","#c89aff","Le registre de tous les Nimbes de Cadrane.");_t("aiguille","L\u2019Aiguille","cles",0,"aiguille","#ffd85a","Un fragment du Grand Cadran. Une fois par combat, tourne l\u2019heure d\u2019un cran.");_t("sceau_seve","Lame de s\xE8ve","cles",0,"cle","#7ad05a","Tranche les ronces qui barrent les chemins.");_t("sceau_roche","Poing de roche","cles",0,"cle","#d0a070","Brise les rochers f\xEAl\xE9s.");_t("sceau_onde","Marche-onde","cles",0,"cle","#5ab0f0","Permet de marcher sur l\u2019eau.");_t("sceau_sable","Voile des sables","cles",0,"cle","#f0c060","Prot\xE8ge des temp\xEAtes et double la course.");_t("sceau_brume","Lanterne de brume","cles",0,"cle","#b0e04a","Dissipe les brumes empoisonn\xE9es et \xE9claire les grottes.");_t("sceau_braise","C\u0153ur ignifug\xE9","cles",0,"cle","#f0603a","Permet de traverser la lave refroidie et d\u2019\xE9teindre les feux.");_t("sceau_givre","Souffle d\u2019hiver","cles",0,"cle","#a0e0ff","La derni\xE8re Heure. Le Grand Cadran s\u2019ouvre \xE0 toi.");var Kh=i=>{let e=nt[i];return .62+.42*Math.log2(1+e.taille)},yb={herbe:"pas_herbe",foret:"pas_herbe",savane:"pas_herbe",reve:"pas_herbe",labour:"pas_herbe",terre:"pas_herbe",boue:"pas_eau",sable:"pas_sable",cendre:"pas_sable",neige:"pas_neige",plancher:"pas_bois",tapis:"pas_herbe"},eu=class{constructor(e){this.hooks=e;this.scene=new cr;this.cam=new an(22,1.77,1,130);this.focus=30;this.range=13;this.heat=0;this.grp=null;this.p={x:0,z:0,y:0,dir:"s",walk:!1,t:0,sp:null,step:0};this.fol=null;this.trail=[];this.f=new N;this.npcs=[];this.wilds=[];this.chest=new Map;this.obst=new Map;this.lights=[];this.cols=new Map;this.rng=new qi;this.spawnT=0;this.lightT=0;this.lock=0;this.safe=1.5;this.zoom=1;this.camOff=new N;this.lookAt=null;this.noSpawn=!1;this.mapT=0;this.emotes=[];this.running=!1;this.env=new Sa(this.scene,me.ombres||1024,18),this.env.sun.castShadow=me.ombres>0,this.ps=new Ea(this.scene,700);for(let t=0;t<6;t++){let n=new Fi(16777215,0,8,1.6);this.lights.push(n),this.scene.add(n)}this.lamp=new Fi(16764810,0,7.5,1.4),this.scene.add(this.lamp),this.hud=new Qc,this.tip=y("div","tip"),this.tip.style.display="none",this.hud.el.append(this.tip)}async load(e,t,n,r="s"){this.lock++;let s=_a(e);this.wilds.forEach(l=>l.s.dispose()),this.wilds=[],this.npcs.forEach(l=>l.s.dispose()),this.npcs=[],this.emotes.forEach(l=>l.e.remove()),this.emotes=[],this.grp&&(this.scene.remove(this.grp),this.grp.traverse(l=>l.geometry?.dispose())),this.ps.list.length=0,this.m=s;let a=this.grp=new Qt;a.add(await Gc(s),await Ma(s,s.props),await Wp(s,s.buildings)),this.scene.add(a),this.chest.clear(),this.obst.clear(),this.cols.clear();for(let l of s.props)l.r&&this.addCol(l.x,l.z,l.r);for(let l of s.chests)await this.mkChest(l.id);for(let l of s.obstacles)nn("o_"+l.id)||await this.mkObst(l.id);let o=s.npcs.filter(l=>Xr(l.show));for(let l of o)await this.addNpc(l);this.scene.background=this.env.fog.color,await this.setHero(),this.place(t,n,r),this.reachM=Up(s,t,n,{water:!0,open:!0}),k.g.map=e,k.g.vus[Sr[e]??e]=1,this.noSpawn=!1,this.safe=1.2,this.spawnT=0,vn(s.music),this.setAmb(),this.lightT=0;for(let l=0;l<5;l++)this.trySpawn(!0);this.lock--}setAmb(){let e=xn(k.g.hour),t=this.m;Ao(t.amb?e==="nuit"&&["oiseaux","foret"].includes(t.amb)?"nuit":t.amb:"")}async setHero(){(!this.p.sp||this.p.sp.look!==k.g.look)&&(this.p.sp?.dispose(),this.p.sp=await Ta(k.g.look),this.p.sp.look=k.g.look,this.scene.add(this.p.sp.group)),await this.setFollower()}async setFollower(){let e=k.g.team.find(s=>s.pv>0),t=e&&Qe.creature[e.sp]?e.sp+(e.prisme?"*":""):"";if(this.fol?.sp===t||(this.fol?.s.dispose(),this.fol=null,!e||!t))return;let n=await $c(e.sp),r=Math.min(1.35,Kh(e.sp));n.group.scale.setScalar(r),e.prisme&&(n.u.uHue.value=2.6),this.scene.add(n.group),this.fol={s:n,sp:t,x:this.p.x,z:this.p.z,dir:this.p.dir,walk:!1}}place(e,t,n){let r=this.p;if(r.x=e,r.z=t,r.dir=n,r.y=sn(this.m,e,t),this.trail=[],this.fol){let[s,a]=Ns[Vc[n]];this.fol.x=e+s*.8,this.fol.z=t+a*.8,this.free(this.fol.x,this.fol.z,r.y,.2)||(this.fol.x=e,this.fol.z=t)}this.f.set(e,r.y,t),this.camera(1)}addCol(e,t,n,r){for(let s=Math.floor(t-n-.4);s<=t+n+.4;s++)for(let a=Math.floor(e-n-.4);a<=e+n+.4;a++){let o=s*512+a,l=this.cols.get(o);l||this.cols.set(o,l=[]),l.push({x:e,z:t,r:n,k:r})}}delCol(e){this.cols.forEach((t,n)=>{let r=t.filter(s=>s.k!==e);r.length!==t.length&&this.cols.set(n,r)})}async mkChest(e){let t=this.m.chests.find(a=>a.id===e),n=this.chest.get(e);n?.removeFromParent(),this.chest.delete(e);let r=nn("c_"+e);if(t.hidden)return;let s=await Ma(this.m,[{id:r?"coffre_ouvert":"coffre",x:t.x,z:t.z,flip:!1}]);this.grp.add(s),this.chest.set(e,s),n||this.addCol(t.x,t.z,.42,"c"+e)}async mkObst(e){let t=this.m.obstacles.find(r=>r.id===e),n=await Ma(this.m,[{id:{ronces:"ronces",rocher_fele:"rocher_fele",feu:"brasero"}[t.kind],x:t.x,z:t.z,s:t.kind==="ronces"?1.15:1}]);this.grp.add(n),this.obst.set(e,n),this.addCol(t.x,t.z,.52,"o"+e)}async addNpc(e){let t=e.creature?await $c(e.creature):await Ta(e.look);e.creature&&t.group.scale.setScalar(e.size??Kh(e.creature)),this.scene.add(t.group);let n={d:e,s:t,x:e.x,z:e.z,hx:e.x,hz:e.z,dir:e.dir??"s",walk:!1,t:Math.random()*9,tx:e.x,tz:e.z,w:1+Math.random()*3,busy:!1};return this.npcs.push(n),this.drawNpc(n),n}async refreshNpcs(){for(let e of[...this.npcs])Xr(e.d.show)||(e.s.dispose(),this.npcs.splice(this.npcs.indexOf(e),1));for(let e of this.m.npcs)Xr(e.show)&&!this.npcs.some(t=>t.d===e)&&await this.addNpc(e)}npc(e){return this.npcs.find(t=>t.d.id===e)}tile(e,t){let n=this.m,r=Math.floor(e),s=Math.floor(t);return r<0||s<0||r>=n.w||s>=n.h?-1:s*n.w+r}free(e,t,n,r=.24,s=Wt("sceau_onde")){for(let[a,o]of[[-r,-r*.8],[r,-r*.8],[-r,r*.8],[r,r*.8]]){let l=this.tile(e+a,t+o);if(l<0||this.m.solid[l]||this.m.water[l]&&!s||Math.abs(sn(this.m,e+a,t+o)-n)>.52)return!1}return!0}hitCol(e,t,n){let r=this.cols.get(Math.floor(t)*512+Math.floor(e));if(r){for(let s of r)if(Math.hypot(e-s.x,t-s.z)<s.r+n)return s}return null}push(e,t,n,r=.24,s,a=!0){let o=e.x+t,l=e.z+n,c=(h,d)=>!this.free(h,d,e.y,r,s);c(o,e.z)&&(o=e.x),c(o,l)&&(l=e.z);for(let h=0;h<2;h++){let d=[...this.cols.get(Math.floor(l)*512+Math.floor(o))??[],...a?this.npcs.filter(f=>f!==e).map(f=>({x:f.x,z:f.z,r:.3})):[]];for(let f of d){let m=o-f.x,v=l-f.z,g=Math.hypot(m,v),p=f.r+r;if(g<p&&g>.001){let S=f.x+m/g*p,b=f.z+v/g*p;c(S,b)?(o=e.x,l=e.z):(o=S,l=b)}}}let u=Math.hypot(o-e.x,l-e.z)>5e-4;return e.x=o,e.z=l,e.y=sn(this.m,o,l),u}update(e){let t=k.g,n=!Cp()&&!this.lock&&We.cur===this;this.mapT+=e,n?(t.hour+=e/55,t.time+=e,t.hour>=24&&(t.hour-=24,t.day++),Math.floor(t.hour*4)!==Math.floor((t.hour-e/55)*4)&&this.setAmb(),this.control(e)):this.p.walk=!1;let r=this.p,s=r.sp;if(s){r.t+=e;let a=this.m.water[this.tile(r.x,r.z)],o=r.y+(a?.1:0);s.group.position.set(r.x,o,r.z),Aa(s,r.dir,r.walk,r.t*(this.running?1.35:1)),a&&Math.random()<e*(r.walk?14:4)&&this.ps.add({x:r.x+(Math.random()-.5)*.5,y:o+.04,z:r.z+.1,vx:(Math.random()-.5)*.6,vy:.1,vz:.2,life:.6,size:.09,c:new _e("#e8fbff"),glow:.4})}this.follower(e);for(let a of this.npcs)this.updNpc(a,e,n);k.g.x=this.p.x,k.g.z=this.p.z,k.g.dir=this.p.dir,n&&(this.spawnT-=e,this.spawnT<0&&(this.spawnT=1.1,this.trySpawn(!1)));for(let a of[...this.wilds])this.updWild(a,e,n);this.camera(1-Math.exp(-e*6)),this.lighting(e),Yc(this.ps,this.m.indoor&&!this.m.dark?"":this.m.biome,this.f,this.env.dark,e),this.ps.update(e,.6),this.updEmotes(e),this.hud.update(this,n),this.heat=this.m.biome==="volcan"||this.m.biome==="desert"?1:0}control(e){let t=this.p,{x:n,y:r}=wp();if(zt.down&&performance.now()-zt.moved<1e7){let h=Jr(new N(t.x,t.y+.7,t.z),1),d=zt.x-h.x,f=zt.y-h.y;if(Math.hypot(d,f)>38){let m=Math.hypot(d,f*1.35);n=d/m,r=f*1.35/m}}let s=Math.hypot(n,r);s>1&&(n/=s,r/=s);let a=ti("courir")!==me.course,o=ti("furtif");this.running=a&&!o;let l=o?1.7:a?Wt("sceau_sable")?7.2:5.7:3.5;if(t.walk=!1,s>.1){t.dir=Ki(n,r);let h=t.x,d=t.z;t.walk=this.push(t,n*l*e,r*l*e)||!0;let f=Math.hypot(t.x-h,t.z-d);if(k.g.stats.pas+=f,t.step+=f,t.step>(a?1.25:.85)){t.step=0;let v=this.tile(t.x,t.z);if(o||fe(this.m.water[v]?"pas_eau":yb[Qe.meta.ground[this.m.ground[v]]]??"pas_pierre"),a&&!this.m.indoor)for(let g=0;g<3;g++)this.ps.add({x:t.x+(Math.random()-.5)*.3,y:t.y+.06,z:t.z,vx:-n*.5,vy:.5,vz:0,g:1,life:.4,size:.09,grow:.6,c:new _e("#e8dcc0")});Math.random()<.02&&k.g.team[0]&&(k.g.team[0].lien=Math.min(255,k.g.team[0].lien+1))}let m=this.trail[this.trail.length-1];(!m||Math.hypot(m[0]-t.x,m[1]-t.z)>.12)&&this.trail.push([t.x,t.z])}if(this.safe>0&&(this.safe-=e),this.warps(),this.lock)return;let c=this.target();this.showTip(c);let u=zt.clicked&&c&&(()=>{let h=Jr(c.p,1);return Math.hypot(zt.x-h.x,zt.y-h.y)<70})();zt.clicked=!1,In("ok")||u?c&&(zt.down=!1,this.act(c)):In("menu")||In("annuler")?this.hooks.menu():In("carte")&&this.hooks.map()}async exec(e){this.lock++,this.p.walk=!1,this.tip.style.display="none";try{await e()}catch(t){console.error(t)}finally{this.lock--,zc(),this.safe=Math.max(this.safe,.8)}}warps(){let e=this.p;for(let t of this.m.warps)if(e.x>t.x&&e.x<t.x+t.w&&e.z>t.z&&e.z<t.z+t.d){let n=ya[t.to]?t:{...t,cond:"jamais",msg:"La route n\u2019est pas encore ouverte. Cette r\xE9gion arrivera dans une prochaine version."};if(!Xr(n.cond)){n.msg&&this.safe<=0&&this.exec(async()=>{await this.hooks.run("msg:"+n.msg);let[r,s]=Ns[Vc[n.dir??"s"]];this.push(this.p,r*.5,s*.5),this.push(this.p,r*.4,s*.4)});return}this.go(n.to,n.tx,n.tz,n.dir??e.dir,n.sound);return}for(let t of this.m.triggers)if(e.x>t.x&&e.x<t.x+t.w&&e.z>t.z&&e.z<t.z+t.d&&Xr(t.cond)&&!(t.once&&nn(t.once))&&this.safe<=0){this.exec(()=>this.hooks.run(t.run));return}for(let t of this.npcs)if(t.d.trainer&&t.d.sight&&!nn("t_"+t.d.trainer)&&!t.busy){let[n,r]=Ns[t.dir],s=e.x-t.x,a=e.z-t.z,o=s*n+a*r,l=Math.abs(s*r-a*n);if(o>.3&&o<t.d.sight&&l<.7&&Math.abs(e.y-t.s.group.position.y)<.6){t.busy=!0,this.exec(async()=>{this.emote(t,"!"),fe("surprise"),await new Promise(c=>setTimeout(c,650)),await this.walkTo(t,e.x-n*1.1,e.z-r*1.1,4),e.dir=Vc[t.dir],await this.hooks.trainer(t),t.busy=!1});return}}}async go(e,t,n,r,s){await this.exec(async()=>{s&&fe(s),await Yn(0,380);let a=this.m.name;await this.load(e,t,n,r),this.m.name!==a&&this.hud.place(this.m),this.m.indoor||Yi("auto"),await Ln(0,420)})}walkTo(e,t,n,r=3){return new Promise(s=>{let a=0;e.go=o=>{a+=o;let l=t-e.x,c=n-e.z,u=Math.hypot(l,c);if(u<.08||a>5){e.walk=!1,e.go=null,s();return}e.walk=!0,e.dir=Ki(l,c);let h=Math.min(u,r*o);e.x+=l/u*h,e.z+=c/u*h}})}target(){let e=this.p,[t,n]=Ns[e.dir],r=e.x+t*.7,s=e.z+n*.7,a=null,o=1.05,l=(u,h,d,f,m,v=1.3,g=0)=>{let p=Math.hypot(u-r,h-s)-g;p<o&&Math.abs(sn(this.m,u,h)-e.y)<1.1&&(o=p,a={p:new N(u,sn(this.m,u,h)+v,h),k:d,o:f,txt:m})};for(let u of this.npcs)(u.d.talk||u.d.trainer)&&l(u.x,u.z,"npc",u,u.d.creature?"Approcher":"Parler",1.9*u.s.group.scale.y,this.m.indoor&&e.dir==="n"?.95:0);for(let u of this.m.signs)l(u.x,u.z,"sign",u,"Lire",1.2);for(let u of this.m.chests)nn("c_"+u.id)||l(u.x,u.z,u.hidden?"cache":"chest",u,u.hidden?"?":"Ouvrir",u.hidden?.5:1.1);for(let u of this.m.obstacles)nn("o_"+u.id)||l(u.x,u.z,"obst",u,{ronces:"Trancher",rocher_fele:"Briser",feu:"\xC9teindre"}[u.kind],1.2,.2);for(let u of this.m.beacons)l(u.x,u.z,"beacon",u,"Se reposer",2.6,.5);let c=this.p;return a}showTip(e){if(!e||e.k==="cache"){this.tip.style.display="none",e&&Math.random()<.12&&this.ps.add({x:e.o.x+(Math.random()-.5)*.4,y:e.p.y-.3,z:e.o.z,vx:0,vy:.5,vz:0,life:.7,size:.09,c:new _e("#fff0a0"),glow:2});return}let t=Jr(e.p,ni);Q(this.tip,{display:"",left:Math.round(t.x)+"px",top:Math.round(t.y)+"px"});let n=e.txt+yr(me.keys.ok[1]??me.keys.ok[0]);this.tip._s!==n&&(this.tip._s=n,this.tip.replaceChildren(y("kbd","",yr(me.keys.ok[1]??me.keys.ok[0]))," "+e.txt))}act(e){this.exec(async()=>{let t=e.o;switch(e.k){case"npc":{let n=t;n.busy=!0,n.walk=!1,n.d.creature||(n.dir=Ki(this.p.x-n.x,this.p.z-n.z)),this.p.dir=Ki(n.x-this.p.x,n.z-this.p.z),this.drawNpc(n),n.d.trainer&&!nn("t_"+n.d.trainer)?await this.hooks.trainer(n):n.d.talk&&await this.hooks.run(n.d.talk,n),n.busy=!1;break}case"sign":await this.hooks.run("msg:"+t.text);break;case"chest":case"cache":{if(k.g.flags["c_"+t.id]=1,e.k==="chest"){fe("coffre"),await this.mkChest(t.id);for(let n=0;n<22;n++)this.ps.add({x:t.x+(Math.random()-.5)*.5,y:e.p.y-.6,z:t.z,vx:(Math.random()-.5)*2,vy:2+Math.random()*2,vz:Math.random(),g:4,life:.9,size:.1,c:new _e("#ffe08a"),glow:1.6})}await this.hooks.run(`objet:${t.item}:${t.n??1}`);break}case"obst":await this.hooks.run("obstacle:"+t.id+":"+t.kind);break;case"beacon":await this.hooks.run("veilleuse:"+t.id+":"+t.x+":"+(t.z+1.3));break}})}async clearObst(e){let t=this.obst.get(e),n=this.m.obstacles.find(a=>a.id===e);k.g.flags["o_"+e]=1;let r=n.kind==="ronces"?["#6a4a6a","#7cc65a","#e85a9a"]:n.kind==="feu"?["#8a7a80","#ffffff","#b0a8b0"]:["#a08a7a","#c4b0a0","#6a5a58"],s=sn(this.m,n.x,n.z);for(let a=0;a<34;a++)this.ps.add({x:n.x+(Math.random()-.5)*.8,y:s+Math.random(),z:n.z,vx:(Math.random()-.5)*5,vy:2+Math.random()*3,vz:(Math.random()-.3)*3,g:11,life:.9,size:.1+Math.random()*.12,c:new _e(r[a%3]),floor:s+.05});t?.removeFromParent(),this.obst.delete(e),this.delCol("o"+e)}drawNpc(e){let t=sn(this.m,e.x,e.z);e.s.group.position.set(e.x,t,e.z),e.d.creature?Zc(e.s,e.dir,e.walk,e.t):(Aa(e.s,e.dir,e.walk,e.t),e.d.look.startsWith("enfant")&&e.s.group.scale.setScalar(1))}updNpc(e,t,n){e.t+=t;let r=e.go;if(r)r(t);else if(e.d.move==="flane"&&n&&!e.busy){if(e.w-=t,e.w<0)if(e.walk)e.walk=!1,e.w=1+Math.random()*4;else{let s=Math.random()*6.28,a=1+Math.random()*1.8;e.tx=e.hx+Math.cos(s)*a,e.tz=e.hz+Math.sin(s)*a,e.walk=!0,e.w=2.4}if(e.walk){let s=e.tx-e.x,a=e.tz-e.z,o=Math.hypot(s,a);if(o<.1||Math.hypot(e.x-this.p.x,e.z-this.p.z)<.65)e.walk=!1,e.w=2;else{e.dir=Ki(s,a);let l={x:e.x,z:e.z,y:sn(this.m,e.x,e.z)};this.push(l,s/o*1.5*t,a/o*1.5*t,.24,!1,!1)||(e.walk=!1,e.w=1),e.x=l.x,e.z=l.z}}}this.drawNpc(e)}follower(e){let t=this.fol,n=this.p;if(!t)return;let[r,s]=this.trail[0]??[t.x,t.z],a=Math.hypot(n.x-t.x,n.z-t.z),o=.95+t.s.group.scale.x*.15;if(t.walk=!1,a>o&&this.trail.length){let h=Math.min(a>4?14:a>o+.5?7:4.5,14)*e;for(;h>0&&this.trail.length&&Math.hypot(n.x-t.x,n.z-t.z)>o;){[r,s]=this.trail[0];let d=Math.hypot(r-t.x,s-t.z);d<=h?(t.x=r,t.z=s,h-=d,this.trail.shift()):(t.dir=Ki(r-t.x,s-t.z),t.x+=(r-t.x)/d*h,t.z+=(s-t.z)/d*h,h=0)}t.walk=!0}else!n.walk&&a>.3&&this.mapT%4<.02&&(t.dir=Ki(n.x-t.x,n.z-t.z));this.trail.length>90&&this.trail.splice(0,40);let l=t.sp.replace("*",""),c=nt[l].anim,u=c==="vol"||c==="flotte"?.35+Math.sin(this.p.t*3)*.07:0;t.s.group.position.set(t.x,sn(this.m,t.x,t.z)+u,t.z),t.s.shadow.position.y=.03-u/t.s.group.scale.y,Zc(t.s,t.dir,t.walk||c==="vol",this.p.t,8)}async trySpawn(e){if(this.noSpawn||!Object.keys(this.m.zones).length||!k.g.team.length||this.wilds.length>=7)return;let t=this.m,n=this.p,r=xn(k.g.hour);for(let s=0;s<14;s++){let a=Math.random()*6.28,o=(e?5:9)+Math.random()*8,l=Math.floor(n.x+Math.cos(a)*o)+.5,c=Math.floor(n.z+Math.sin(a)*o*.8)+.5,u=this.tile(l,c);if(u<0||!t.zone[u]||!this.reachM[u]||this.hitCol(l,c,.35))continue;let h=!!t.water[u],d=jp(t.zones[t.zone[u]],r,h);if(!d.length)continue;let f=this.rng.weighted(d),m=xr(f.sp,this.rng.int(...f.lv));m.lieu=t.name;let v=await $c(f.sp);if(this.m!==t){v.dispose();return}let g=Kh(f.sp);v.group.scale.setScalar(g),m.prisme&&(v.u.uHue.value=2.6),this.scene.add(v.group);let p=nt[f.sp].comp;v.u.uDis.value=1,this.wilds.push({c:m,s:v,x:l,z:c,y:sn(t,l,c),dir:"s",t:Math.random()*9,mode:p==="dormeur"&&Math.random()<.8?"dort":"calme",tx:l,tz:c,w:Math.random()*3,life:0,spd:1.1+nt[f.sp].base[5]/90,eau:h,hop:0,fled:0});return}}updWild(e,t,n){e.t+=t,e.life+=t;let r=e.s.u.uDis;r.value>0&&(r.value=Math.max(0,r.value-t*1.6));let s=nt[e.c.sp],a=this.p,o=a.x-e.x,l=a.z-e.z,c=Math.hypot(o,l)||.01,u=Math.abs(a.y-e.y)<.8,h=!1,d=e.spd,f=ti("furtif"),m=this.running&&a.walk;if(n){if(c>21||e.life>70&&c>11)return this.rmWild(e);let p=(f?1.6:m?6:4)*(e.mode==="dort"?.3:1);u&&this.safe<=0&&c<p&&e.mode!=="fuit"&&(s.comp==="fuyard"||s.comp==="timide"&&(m||c<2.2)?(this.emote(e,"!"),e.w=2.6,e.mode="fuit"):s.comp==="agressif"||s.comp==="r\xF4deur"&&(this.env.dark>.4||c<2.5)?(e.mode!=="chasse"&&(this.emote(e,"!"),Zt(e.c.sp),e.w=5),e.mode="chasse"):(s.comp==="curieux"||s.comp==="joueur")&&e.mode==="calme"&&(this.emote(e,s.comp==="curieux"?"?":"\u2665"),e.mode="vient",e.w=4));let S=0,b=0;if(e.w-=t,e.mode==="fuit")S=-o/c,b=-l/c,d=e.spd*1.9,e.w<0&&(e.fled++,e.mode="calme",e.w=2);else if(e.mode==="chasse")S=o/c,b=l/c,d=Math.min(5.2,e.spd*1.75),(e.w<0||c>8)&&(e.mode="calme",e.w=2);else if(e.mode==="vient")c>1.7?(S=o/c,b=l/c):(S=-l/c*.8,b=o/c*.8),e.w<0&&(e.mode="calme",e.w=3);else if(e.mode==="calme"){if(e.w<0&&(e.w=1.5+Math.random()*3,s.comp!=="gardien"||Math.random()<.3)){let P=Math.random()*6.28;e.tx=e.x+Math.cos(P)*2.6,e.tz=e.z+Math.sin(P)*2.2}let M=e.tx-e.x,R=e.tz-e.z,C=Math.hypot(M,R);C>.15&&(S=M/C,b=R/C,d*=.7)}if(S||b){let M=e.x+S*d*t*3,R=e.z+b*d*t*3,C=this.tile(M,R);C>=0&&(this.m.zone[C]||e.mode==="chasse"||e.mode==="vient")&&!!this.m.water[C]===e.eau&&(h=this.push(e,S*d*t,b*d*t,.22,e.eau)),h||(e.tx=e.x,e.tz=e.z,e.mode==="fuit"&&e.w>.5&&(e.w=.5)),e.dir=Ki(S,b)}if(u&&c<.62+e.s.group.scale.x*.16&&this.safe<=0){let[M,R]=Ns[e.dir],C=-(o*M+l*R)/c>.35,[P,T]=Ns[a.dir],x=(o*P+l*T)/c>.5,_=e.mode==="dort"||C&&e.mode!=="chasse"?0:x&&e.mode==="chasse"?1:void 0;this.exec(async()=>{Zt(e.c.sp),fa(e.c.sp),await this.hooks.battle(e,_),this.rmWild(e)});return}}let v=s.anim,g=v==="vol"||v==="flotte"?.4+Math.sin(e.t*3)*.09:v==="bond"&&h?Math.abs(Math.sin(e.t*9))*.3:0;e.s.group.position.set(e.x,e.y+g+(e.eau?.02:0),e.z),e.s.shadow.position.y=.03-g/e.s.group.scale.y,Zc(e.s,e.dir,(h||v==="vol")&&e.mode!=="dort",e.t,h?7:5),e.mode==="dort"&&e.t%1.8<t&&this.emote(e,"z",1),e.c.prisme&&Math.random()<t*9&&this.ps.add({x:e.x+(Math.random()-.5),y:e.y+Math.random()*1.2,z:e.z+.1,vx:0,vy:.5,vz:0,life:.7,size:.11,c:new _e().setHSL(Math.random(),.9,.8),glow:2})}rmWild(e){let t=this.wilds.indexOf(e);t>=0&&this.wilds.splice(t,1),e.s.dispose()}clearWilds(){[...this.wilds].forEach(e=>this.rmWild(e))}emote(e,t,n=1){let r=y("div","pl",t);Q(r,{position:"absolute",color:t==="!"?"#ff8a6a":t==="\u2665"?"#ff9ac0":"#ffe9b0",transform:"translate(-50%,-100%)",minWidth:"14px",textAlign:"center",display:"none"}),this.hud.el.append(r),this.emotes.push({e:r,t:n,f:()=>{let s=(e.s??e.sp).group;return s.position.clone().add(new N(0,1.75*s.scale.y,0))}})}updEmotes(e){this.emotes=this.emotes.filter(t=>{if(t.t-=e,t.t<=0)return t.e.remove(),!1;let n=Jr(t.f(),ni);return Q(t.e,{display:"",left:n.x+"px",top:n.y-(1-Math.min(1,t.t*2))*5+"px"}),!0})}camera(e){let t=this.m,n=this.lookAt??this.p,r=(t.indoor?t.dark?28:24:31)*this.zoom,s=39*Math.PI/180,a=this.cam.aspect,o=Math.tan(11*Math.PI/180)*r*a*1.1,l=Math.min(o,t.w/2),c=t.indoor&&!t.dark?t.w>o*2?Math.max(l,Math.min(t.w-l,n.x)):t.w/2:Math.max(l,Math.min(t.w-l,n.x)),u=t.indoor&&!t.dark?Math.max(4.5,Math.min(t.h-3,n.z)):Math.max(11,Math.min(t.h-6.5,n.z)),h=sn(t,n.x,n.z);this.f.x+=(c-this.f.x)*e,this.f.z+=(u-this.f.z)*e,this.f.y+=(h-this.f.y)*e*.7;let d=this.f;this.cam.position.set(d.x+this.camOff.x,d.y+.7+Math.sin(s)*r,d.z+Math.cos(s)*r),this.cam.lookAt(d.x+this.camOff.x,d.y+.7,d.z),this.cam.updateMatrixWorld(),this.focus=r,Gt.uPlayer.value.set(this.p.x,this.p.y,this.p.z);let f=new N(this.p.x,this.p.y+.8,this.p.z).project(this.cam);Gt.uPScr.value.copy(f)}lighting(e){let t=this.env,n=this.m,r=this.f,s=new N(Math.round(r.x*4)/4,r.y,Math.round((r.z-1)*4)/4);t.set(k.g.hour,n.biome,s,{indoor:n.indoor,dark:n.dark?Wt("sceau_brume")?n.dark*.45:n.dark:0});let a=n.indoor?n.dark?1:.25:t.dark;if(this.lightT-=e,this.lightT<0){this.lightT=.25;let o=n.lights.map(l=>({l,d:Math.hypot(l.x-this.p.x,(l.z-this.p.z)*1.2)})).filter(l=>l.d<17).sort((l,c)=>l.d-c.d);this.lights.forEach((l,c)=>{let u=o[c]?.l;l.tg=u?u.i*(u.night?a:.35+a*.65):0,u&&(l.position.set(u.x,sn(n,u.x,u.z)+u.y,u.z),l.color.set(u.c),l.distance=u.r,l.fl=u.c===16751178||u.c===16742954)})}for(let o of this.lights)o.intensity+=(o.tg*(o.fl?.85+ca(We.t*7,o.position.x)*.3:1)-o.intensity)*Math.min(1,e*8+.02);this.lamp.position.set(this.p.x-.2,this.p.y+1.1,this.p.z+.6),this.lamp.intensity=n.indoor&&!n.dark?0:a*(n.dark?11:6.5)*(.93+ca(We.t*5,1)*.12),Gt.uWind.value=n.biome==="desert"||n.biome==="montagne"?1.7:n.indoor?.2:1,Gt.uFade.value=1}enter(){$r(this),this.hud.show(!0),vn(this.m.music),this.setAmb(),this.setFollower()}};Cn();Mr();kn();di();ei();Wr();Ps();As();ei();Ps();function tu(i,e,t){let n=tn(i),r={...t,typePhase:n.types.some(u=>$t[u].phase===t.phase),types:n.types,lv:i.lv,stat:!!i.st},s=Oe[e].bonus(r);if(s>=900)return 1;let a=i.pv/kt(i),o=i.st==="torpeur"?1.8:i.st==="engourdi"||i.st==="racines"?1.5:i.st?1.3:1,l=t.brise?2.4:1,c=Math.max(.55,1.15-i.lv*.011);return Math.max(.003,Math.min(1,n.capt/255*(1-.72*a)*s*o*l*c*1.25))}function Qp(i,e){if(i>=1)return{ok:!0,shakes:3};let t=Math.pow(i,1/3),n=0;for(;n<3&&e()<t;)n++;return{ok:n===3,shakes:n}}var Pa=10,Qh=3,Ca=i=>i>=0?(2+i)/2:2/(2-i),nu=class{constructor(e){this.o=e;this.idx=[0,0];this.left=Qh;this.tour=1;this.over=null;this.ev=[];this.seen=new Set;this.caught=null;this.flees=0;this.rng=new qi(e.seed),this.phase=Ci.indexOf(e.phase),this.idx[0]=Math.max(0,e.team.findIndex(t=>t.pv>0)),this.needle=e.hasNeedle?1:0,this.foeNeedle=e.foeNeedle?1:0,e.foes.forEach(Ec),this.b=[this.mk(e.team[this.idx[0]]),this.mk(e.foes[0])],e.first===0&&(this.b[1].nim=Math.max(1,this.b[1].nim-1),this.b[0].ecl+=2),e.first===1&&(this.b[1].ecl+=2),this.seen.add(this.b[0].c.uid)}get ph(){return Ci[this.phase]}mk(e){let t=tn(e).nimbe;return{c:e,st:hi(e),mod:{atk:0,def:0,esp:0,res:0,vit:0,pre:0},ecl:4,nim:t,nimMax:t,bris:0,guard:!1,ebl:0,used:new Set}}snap(){return{b:this.b.map(e=>({uid:e.c.uid,pv:e.c.pv,max:e.st[0],ecl:e.ecl,nim:e.nim,nimMax:e.nimMax,bris:e.bris,st:e.c.st??null})),phase:this.ph,left:this.left}}e(e){this.ev.push({...e,s:this.snap()})}msg(e){this.e({t:"msg",m:e})}nm(e){return Ke(this.b[e].c)+(e?this.o.wild?" sauvage":" adverse":"")}exalt(e){let t=$t[e].phase;return t?t===this.ph?1:(Ci.indexOf(t)+2)%4===this.phase?-1:0:0}costOf(e){return Math.max(0,e.cost-(e.cost>1&&this.exalt(e.type)>0?1:0))}speed(e){return e.st[5]*Ca(e.mod.vit)*(e.c.st==="engourdi"?.5:1)}setPhase(e,t){if(e=(e+4)%4,e===this.phase){this.left=Qh;return}this.phase=e,this.left=Qh,this.e({t:"phase",to:this.ph,by:t})}turnNeedle(e){return this.ev=[],this.needle<=0?this.ev:(this.needle--,this.msg("L\u2019Aiguille vibre : l\u2019heure tourne !"),this.setPhase(this.phase+e,0),this.ev)}estimate(e,t,n=!1){let r=this.b[e],s=this.b[1-e];if(!t.pow)return 0;let a=t.cat==="phy",o=a?r.st[1]*Ca(n?Math.max(0,r.mod.atk):r.mod.atk)*(r.c.st==="brulure"?.67:1):r.st[3]*Ca(n?Math.max(0,r.mod.esp):r.mod.esp),l=a?s.st[2]*Ca(n?Math.min(0,s.mod.def):s.mod.def):s.st[4]*Ca(n?Math.min(0,s.mod.res):s.mod.res),c=((2*r.c.lv/5+2)*t.pow*o/l/50+2)*(tn(r.c).types.includes(t.type)?1.25:1)*ga(t.type,tn(s.c).types),u=this.exalt(t.type);return c*=u>0?1.3:u<0?.85:1,n&&(c*=1.5),s.bris&&(c*=1.5),s.guard&&(c*=.4),c}hurt(e,t){let n=this.b[e],r=Math.min(n.c.pv,Math.max(1,Math.floor(t)));return n.c.pv-=r,r}crack(e,t){let n=this.b[e];n.bris||n.c.pv<=0||t<=0||(n.nim=Math.max(0,n.nim-t),this.e({t:"nimbe",side:e,n:-t}),n.nim===0&&(n.bris=2,n.ecl=Math.max(0,n.ecl-2),this.e({t:"break",side:e}),this.msg(`Le Nimbe de ${this.nm(e)} se brise !`),e===1&&this.b[0].c.bris++))}mod(e,t,n){let r=this.b[e],s=r.mod[t];r.mod[t]=Math.max(-4,Math.min(4,s+n)),r.mod[t]!==s?this.e({t:"mod",side:e,st:t,n}):this.msg("Aucun effet suppl\xE9mentaire.")}give(e,t){let n=this.b[e];if(n.c.pv<=0)return!1;let r=tn(n.c).types;return n.c.st||t==="brulure"&&r.includes("braise")||t==="venin"&&(r.includes("venin")||r.includes("rouage"))||t==="engourdi"&&r.includes("foudre")||t==="racines"&&r.includes("seve")||t==="ebloui"&&r.includes("lueur")||t==="torpeur"&&r.includes("songe")?!1:(n.c.st=t,n.c.stN=t==="torpeur"?this.rng.int(1,3):t==="ebloui"?3:0,this.e({t:"status",side:e,st:t}),this.msg({brulure:"est br\xFBl\xE9 !",venin:"est empoisonn\xE9 !",torpeur:"sombre dans la torpeur\u2026",engourdi:"est engourdi !",ebloui:"est \xE9bloui !",racines:"est pris dans les racines !"}[t].replace(/^/,this.nm(e)+" ")),!0)}cure(e){let t=this.b[e];t.c.st&&(t.c.st=null,t.c.stN=0,this.e({t:"status",side:e,st:null}))}healB(e,t){let n=this.b[e],r=Math.min(n.st[0]-n.c.pv,Math.max(1,Math.floor(t)));if(r<=0){this.msg("Les PV sont d\xE9j\xE0 au maximum.");return}n.c.pv+=r,this.e({t:"heal",side:e,n:r})}use(e,t){let n=this.b[e],r=1-e,s=this.b[r],a=At[t];if(n.c.pv<=0||this.over)return;if(n.bris){this.msg(`${this.nm(e)} est sonn\xE9 et ne peut agir !`);return}if(n.c.st==="torpeur")if((n.c.stN??0)<=0)this.cure(e),this.msg(`${this.nm(e)} se r\xE9veille !`);else{n.c.stN--,this.e({t:"dot",side:e,st:"torpeur",dmg:0}),this.msg(`${this.nm(e)} dort profond\xE9ment.`);return}if(n.c.st==="engourdi"&&this.rng.chance(.25)){this.e({t:"dot",side:e,st:"engourdi",dmg:0}),this.msg(`${this.nm(e)} est engourdi et ne bouge pas !`);return}if(n.ecl=Math.max(0,n.ecl-this.costOf(a)),n.used.add(t),this.e({t:"move",side:e,id:t}),!(a.cat==="sta"&&!a.eff.some(h=>h.k==="st"||h.k==="mod"&&h.qui==="foe"||h.k==="eclat"&&h.qui==="foe"))){let h=a.acc/100*Ca(n.mod.pre);if(n.c.st==="ebloui"&&(h*=.6),s.bris&&(h=1),!this.rng.chance(h)){this.e({t:"miss",side:r}),this.msg(`${this.nm(e)} rate sa cible !`);return}}let l=0,c=this.exalt(a.type),u=ga(a.type,tn(s.c).types);if(a.pow){let h=a.eff.find(m=>m.k==="multi"),d=h?this.rng.int(h.a,h.b):1,f=0;for(let m=0;m<d&&s.c.pv>0;m++){let v=this.rng.chance(a.crit?.3:.06),g=this.hurt(r,this.estimate(e,a,v)*(.88+this.rng.next()*.12));l+=g,f++,this.e({t:"hit",side:r,dmg:g,eff:u,crit:v,brk:s.bris>0})}d>1&&this.msg(`Touch\xE9 ${f} fois !`),u>1.1?this.msg(u>2?"C\u2019est d\xE9vastateur !":"C\u2019est tr\xE8s efficace !"):u<.9&&this.msg("Ce n\u2019est pas tr\xE8s efficace\u2026"),s.c.st==="torpeur"&&s.c.pv>0&&this.rng.chance(.4)&&(this.cure(r),this.msg(`${this.nm(r)} est r\xE9veill\xE9 par le choc !`)),this.crack(r,u>1.1?1+(c>0?1:0):0)}for(let h of a.eff)switch(h.k){case"st":this.rng.chance(h.p)&&s.c.pv>0&&!this.give(r,h.s)&&!a.pow&&this.msg("Cela n\u2019a aucun effet.");break;case"mod":this.rng.chance(h.p??1)&&(h.qui==="soi"?this.mod(e,h.st,h.n):s.c.pv>0&&this.mod(r,h.st,h.n));break;case"soin":{let d=h.v;a.eff.some(f=>f.k==="phasebonus")&&(d*=this.ph==="aube"||this.ph==="zenith"?1.5:.7),this.healB(e,n.st[0]*d);break}case"drain":l>0&&n.c.pv<n.st[0]&&this.healB(e,l*h.v);break;case"recul":if(l>0){let d=this.hurt(e,l*h.v);this.e({t:"hit",side:e,dmg:d,eff:1,crit:!1,brk:!1}),this.msg(`${this.nm(e)} est bless\xE9 par le contrecoup.`)}break;case"cadran":this.setPhase(h.n>=7?{7:0,8:1,10:2,9:3}[h.n]:this.phase+h.n,e);break;case"nimbe":this.crack(r,h.n);break;case"nimbesoi":n.bris||(n.nim=Math.min(n.nimMax,n.nim+h.n),this.e({t:"nimbe",side:e,n:h.n}));break;case"garde":n.guard=!0,this.e({t:"guard",side:e});break;case"eclat":{let d=h.qui==="soi"?n:s;d.ecl=Math.max(0,Math.min(Pa,d.ecl+h.n)),this.msg(h.n>0?`${this.nm(e)} concentre son \xC9clat !`:`${this.nm(r)} perd de l\u2019\xC9clat !`);break}case"purge":this.cure(e);break}}faints(){for(let e of[1,0]){let t=this.b[e];t.c.pv<=0&&!t.gone&&(t.gone=!0,t.c.st=null,this.e({t:"faint",side:e}),this.msg(`${this.nm(e)} s\u2019\xE9vanouit.`),e===1?this.award():t.c.lien=Math.max(0,t.c.lien-3))}}award(){let e=this.b[1].c,t=tn(e).xp*e.lv/6*(this.o.wild?1:1.4);for(let n of this.o.team)if(n.pv>0){let r=Math.max(1,Math.floor(t*(this.seen.has(n.uid)?1:.55)*Math.min(1.6,Math.max(.35,(e.lv+6)/(n.lv+6))))),s=yo(n,r);n.uid===this.b[0].c.uid&&(this.b[0].st=hi(n)),this.e({t:"xp",c:n,n:r,ups:s})}this.seen.clear(),this.b[0].c.pv>0&&this.seen.add(this.b[0].c.uid)}swap(e,t){let n=e?this.o.foes:this.o.team;this.b[e].c.pv>0&&this.e({t:"out",side:e}),this.idx[e]=t;let r=this.b[e].ecl;this.b[e]=this.mk(n[t]),this.b[e].ecl=Math.max(3,Math.min(6,r)),e===0?this.seen.add(n[t].uid):this.b[0].c.pv>0&&this.seen.add(this.b[0].c.uid),this.e({t:"in",side:e,c:n[t]})}canSwitch(){return this.b[0].c.st!=="racines"}fleeChance(){return this.o.wild&&!this.o.noflee?Math.min(1,.5+(this.speed(this.b[0])/Math.max(1,this.speed(this.b[1]))-.7)*.6+this.flees*.25):0}turn(e){if(this.ev=[],this.over)return this.ev;let t=this.b[0],n=this.b[1];if(t.guard=n.guard=!1,e.k==="flee"){if(this.rng.chance(this.fleeChance()))return this.msg("Tu t\u2019\xE9clipses sans bruit."),this.end("flee");this.flees++,this.msg("Impossible de fuir !")}if(e.k==="switch"&&this.swap(0,e.i),e.k==="item"){let c=Oe[e.id],u=this.o.team[e.i],h=u===this.b[0].c;if(this.e({t:"item",id:e.id}),this.msg(`Tu utilises : ${c.nom}.`),c.revive&&u.pv<=0)u.pv=Math.floor(kt(u)*c.revive),this.msg(`${Ke(u)} rouvre les yeux.`);else{if(c.soin||c.full){let d=c.full?9999:c.soin;h?this.healB(0,d):u.pv=Math.min(kt(u),u.pv+d)}c.cure&&(h?this.cure(0):u.st=null)}}if(e.k==="catch"){let c=tu(n.c,e.id,{phase:this.ph,tour:this.tour,connu:!!this.o.known?.(n.c.sp),brise:n.bris>0,dark:!!this.o.dark}),u=Qp(c,this.rng.next);if(this.e({t:"catch",id:e.id,ok:u.ok,shakes:u.shakes}),u.ok)return this.caught=n.c,n.c.lanterne=e.id,this.award(),this.end("caught");this.msg(["Oh non ! Il s\u2019est \xE9chapp\xE9 aussit\xF4t.","La flamme vacille\u2026 et s\u2019\xE9teint.","Il y \xE9tait presque !"][u.shakes]??"")}e.k==="focus"&&(t.guard=!0,t.ecl=Math.min(Pa,t.ecl+3),t.bris||(t.nim=Math.min(t.nimMax,t.nim+1)),this.e({t:"focus",side:0}),this.msg(`${this.nm(0)} se recueille.`));let r=this.think();r==="focus"&&(n.guard=!0);let s=e.k==="move"?e.id:null,a=s?At[s].prio??0:9,o=r&&r!=="focus"?At[r].prio??0:9,l=a!==o?a>o?0:1:this.speed(this.b[0])>=this.speed(n)*(.97+this.rng.next()*.06)?0:1;for(let c of l===0?[0,1]:[1,0])if(this.over||(c===0?s&&this.use(0,s):n.c.pv>0&&(r==="focus"?(n.ecl=Math.min(Pa,n.ecl+3),n.bris||(n.nim=Math.min(n.nimMax,n.nim+1)),this.e({t:"focus",side:1}),this.msg(`${this.nm(1)} se recueille.`)):r&&this.use(1,r)),this.faints(),this.b[0].c.pv<=0||n.c.pv<=0))break;return this.upkeep(),this.ev}upkeep(){for(let e of[0,1]){let t=this.b[e];if(t.c.pv<=0)continue;let n=t.c.st;if(n==="brulure"||n==="racines"||n==="venin"){t.c.stN=(t.c.stN??0)+1;let r=this.hurt(e,t.st[0]*(n==="brulure"?1/14:n==="racines"?1/12:Math.min(5,t.c.stN)/20));this.e({t:"dot",side:e,st:n,dmg:r})}n==="ebloui"&&--t.c.stN<=0&&this.cure(e),t.bris&&--t.bris===0&&(t.nim=t.nimMax,this.e({t:"nimbe",side:e,n:t.nimMax}),this.msg(`Le Nimbe de ${this.nm(e)} se reforme.`)),t.ecl=Math.min(Pa,t.ecl+2+(tn(t.c).types.some(r=>$t[r].phase===this.ph)?1:0))}if(this.faints(),--this.left<=0&&this.setPhase(this.phase+1),this.tour++,this.b[1].c.pv<=0){let e=this.o.foes.findIndex(t=>t.pv>0);if(e<0){this.end("win");return}this.swap(1,e)}this.b[0].c.pv<=0&&!this.o.team.some(e=>e.pv>0)&&this.end("lose")}needSwitch(){return!this.over&&this.b[0].c.pv<=0}replace(e){return this.ev=[],this.swap(0,e),this.ev}end(e){return this.over=e,this.e({t:"end",r:e}),this.ev}think(){let e=this.b[1],t=this.b[0],n=this.o.ai??(this.o.wild?0:1);if(e.bris)return e.c.moves[0];if(this.foeNeedle&&n>=2){let a=l=>{let c=this.phase;this.phase=(l+4)%4;let u=Math.max(...e.c.moves.map(h=>this.estimate(1,At[h])))-.7*Math.max(...t.c.moves.map(h=>this.estimate(0,At[h])));return this.phase=c,u},o=a(this.phase);for(let l of[1,-1])if(a(this.phase+l)>o+e.st[0]*.06){this.foeNeedle--,this.msg(`${this.o.foeName??"L\u2019adversaire"} fait tourner l\u2019heure !`),this.setPhase(this.phase+l,1);break}}let r=e.c.moves.map(a=>At[a]).filter(a=>this.costOf(a)<=e.ecl);if(!r.length)return"focus";let s=r.map(a=>{let o=0;if(a.pow){let l=a.eff.find(u=>u.k==="multi"),c=this.estimate(1,a)*(l?(l.a+l.b)/2:1)*a.acc/100;o=Math.min(1.25,c/Math.max(1,t.c.pv))*100,ga(a.type,tn(t.c).types)>1.1&&!t.bris&&(o+=t.nim===1?30:8)}for(let l of a.eff)l.k==="st"&&(o+=t.c.st?0:l.p*(e.used.has(a.id)?14:30)),l.k==="soin"&&(o+=e.c.pv<e.st[0]*.45?60:-30),l.k==="mod"&&(o+=e.used.has(a.id)?0:(l.p??1)*11*Math.abs(l.n)),l.k==="eclat"&&(o+=l.qui==="soi"?e.ecl<4?26:-20:6),l.k==="cadran"&&!a.pow&&(o+=e.used.has(a.id)?-10:12),l.k==="garde"&&(o+=e.nim<=1?22:2),l.k==="nimbe"&&(o+=5);return a.cat==="sta"&&e.used.has(a.id)&&(o-=8),o-=this.costOf(a)*1.2,{m:a,w:o}});if(n===0){let a=s.map(o=>({m:o.m,w:Math.max(6,o.w)}));return this.rng.weighted(a).m.id}return s.sort((a,o)=>o.w-a.w),n>=2&&s[0].w<25&&e.ecl<5&&t.c.pv>0&&this.rng.chance(.5)?"focus":(n===1&&s.length>1&&this.rng.chance(.25)?s[1]:s[0]).m.id}};ei();Wr();Ps();Si();var em={plaine:{g:"herbe",alt:"terre",side:"f_terre",back:[["chene",3],["bouleau",2],["chene2",2],["cerisier",1]],low:[["herbe",6],["herbe2",5],["fleurs",2],["fleurs_b",1],["fleurs_r",1]],mid:[["buisson",3],["rocher2",1]]},foret:{g:"foret",alt:"terre",side:"f_terre",back:[["pin",4],["chene2",3],["chene",2]],low:[["fougere",5],["herbe",3],["petits_champi",2]],mid:[["souche",1],["champignon",1],["buisson",2]]},montagne:{g:"savane",alt:"pierre",side:"f_roche",back:[["pin",3],["rocher",3]],low:[["herbe_seche",5],["fleurs_b",1]],mid:[["rocher2",3],["buisson_sec",1]]},grotte:{g:"grotte",alt:"pierre",side:"f_grotte",back:[["stalagmite",5],["cristaux",1],["rocher",2]],low:[["petits_champi",2]],mid:[["rocher2",2],["cristaux",1],["stalagmite",2]]},desert:{g:"sable",alt:"savane",side:"f_gres",back:[["cactus",2],["rocher_gres",3],["palmier",1]],low:[["herbe_seche",3]],mid:[["cactus2",2],["rocher2",1],["ossements",1]]},lagune:{g:"sable",alt:"galets",side:"f_gres",back:[["palmier",3],["corail",1]],low:[["coquillage",2],["herbe",2]],mid:[["corail",2],["rocher2",1]],lake:!0},marais:{g:"boue",alt:"foret",side:"f_terre",back:[["saule",4],["mort",3]],low:[["herbe_marais",7],["roseaux",3],["petits_champi",1]],mid:[["souche",2],["champignon",1]],lake:!0},volcan:{g:"cendre",alt:"lave",side:"f_basalte",back:[["charbon",3],["rocher_lave",3]],low:[["herbe_cendre",5]],mid:[["rocher_lave",2],["ossements",1]]},neige:{g:"neige",alt:"glace",side:"f_glace",back:[["pin_neige",5],["rocher_neige",1]],low:[["herbe_neige",4]],mid:[["rocher_neige",1],["cristaux",1]]},ruines:{g:"ruine",alt:"laiton",side:"f_mur",back:[["colonne",4],["colonne_brisee",2],["engrenage",2]],low:[["herbe",2]],mid:[["colonne_brisee",1],["engrenage",1]]},reve:{g:"reve",alt:"glace",side:"f_reve",back:[["onirique",5],["cristaux_r",2]],low:[["herbe_reve",7],["fleurs_b",1]],mid:[["cristaux_r",1],["champi_bleu",1]]}},tm=new Map,nm=i=>{let e=tm.get(i);if(e)return e;let t=em[i]??em.plaine,n=new Bn("arene_"+i,"",i==="grotte"?"ruines":i,34,24,{ground:t.g,side:t.side,seed:31+i.length*7,music:""});n.paint(pt(ne(20.5,9.5,3.4,1.9,.3),ne(12.5,15.6,3.8,2.1,.3)),t.alt),t.lake?n.lake(pt(ne(4,7,5,3,.4),ne(30,5,6,3.4,.4),ne(27,18,4,2.2,.3)),"galets"):n.level(pt(Ce(0,0,34,3),ne(2,6,5,4,.4),ne(33,6,5,4,.4)),2);let r=pt(Ce(8,12,9,12),Ce(16,7,10,9),Ce(11,8,13,16));return n.each(r,s=>{n.m.path[s]=1}),n.scatter(t.back,.55,pt(Ce(0,0,34,5),Ce(0,0,5,13),Ce(29,0,5,13)),{sep:1,edge:!0,sc:[1,1.35]}).scatter(t.mid,.07,Ce(3,5,28,12),{gap:1}).scatter(t.low,.8,pt(Ce(0,5,9,9),Ce(25,4,9,14),Ce(9,5,8,3))),n.each(r,s=>{n.m.path[s]=0}),n.scatter(t.low,.13,Ce(6,6,22,11)),n.m.props=n.m.props.filter(s=>!(s.z>15.5&&(s.r??0)>.2)),e=n.done(),tm.set(i,e),e};Cn();Gi();var im={plaine:["#5c8f6a","#8fb6a0",.25],foret:["#2e5a4a","#5a8a78",.4],montagne:["#6a7290","#a4aec8",1.1],desert:["#c08a58","#e4bc8c",.3],lagune:["#3a7a9a","#7ab4c8",.08],marais:["#4a5a48","#7a8a6a",.25],volcan:["#4a2c38","#7a4448",1],neige:["#8aa4cc","#c4d8ee",.9],ruines:["#5a5272","#8a82a4",.6],reve:["#7a5ac0","#b48ae0",.7]},Do=[["#6a74c8","#f4a8b0","#ffe0b0"],["#3a86d8","#8cc8f0","#e4f4f4"],["#4a3a86","#e0705e","#ffc070"],["#0e1238","#28306e","#4a4c94"]].map(i=>i.map(e=>new _e(e))),iu=class{constructor(e){let t=im[e]??im.plaine;this.u={uTime:Gt.uTime,a:{value:Do[1][0].clone()},b:{value:Do[1][1].clone()},c:{value:Do[1][2].clone()},h1:{value:new _e(t[0])},h2:{value:new _e(t[1])},hh:{value:t[2]},night:{value:0},hour:{value:1},lit:{value:1},warm:{value:0}};let n=new Xt({depthWrite:!1,fog:!1,uniforms:this.u,vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u; uniform vec3 a,b,c,h1,h2; uniform float hh,night,hour,lit,uTime,warm;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
void main(){ vec2 g=vec2(420.,150.), p=floor(u*g)/g, q=p*vec2(2.8,1.); float y=clamp((p.y-.2)/.8,0.,1.); float dt=(h(p*g)-.5)*.02; vec3 k=mix(c,b,smoothstep(0.,.32,y+dt)); k=mix(k,a,smoothstep(.22,.95,y+dt));
 float s=h(floor(p*g*.5)); if(s>.9955&&y>.12) k+=night*(.5+.5*sin(uTime*2.+s*900.))*vec3(.9,.95,1.1);
 float an=(hour-1.)*1.05; vec2 sp=vec2(1.4+sin(an)*1.05,.62+cos(an)*.2-.05); vec2 mp=vec2(1.95,.78); float d=length(q-sp); k+=(1.-night)*vec3(1.,.8,.5)*(smoothstep(.35,0.,d)*.35+step(d,.045)*1.4); float e=length(q-mp); float cr=step(e,.055)*step(.048,length(q-mp-vec2(.028,.014))); k+=night*(vec3(.8,.85,1.)*(cr*1.3+smoothstep(.32,0.,e)*.16));
 float cl=fb(vec2(q.x*2.6+uTime*.012,q.y*7.)); float cm=smoothstep(.55,.62,cl)*smoothstep(.1,.35,y)*smoothstep(1.,.6,y); vec3 cc=mix(b*1.12+.12,c*1.08+.1,smoothstep(.55,.78,cl)); k=mix(k,cc,cm*.62);
 float r2=.235+hh*.16*fb(vec2(q.x*2.2+3.,1.))+.02*n(vec2(q.x*30.,2.)); float r1=.205+hh*.09*fb(vec2(q.x*4.+9.,5.))+.018*n(vec2(q.x*46.,7.)); vec3 L=mix(vec3(1.),vec3(.34,.38,.68),night)*mix(vec3(1.),c*1.2,.35); if(p.y<r2)k=mix(h2*L,b,.32); if(p.y<r1)k=mix(h1*L,b,.12); gl_FragColor=vec4(k*lit,1.); }`});this.mesh=new tt(new mn(84,30),n),this.mesh.renderOrder=-10,this.mesh.frustumCulled=!1}set(e){let t=Math.floor(e)%4,n=(t+1)%4,r=e%1;["a","b","c"].forEach((a,o)=>this.u[a].value.copy(Do[t][o]).lerp(Do[n][o],r));let s=a=>a===3?1:0;this.u.night.value=s(t)*(1-r)+s(n)*r,this.u.hour.value=e}};Cn();di();Mr();Ps();var ri=i=>new _e(i),Pe=(i,e)=>i+Math.random()*(e-i),Kr=N,ru=class{constructor(e,t){this.sc=e;this.ps=t;this.light=new Fi(16777215,0,16,1.2),e.add(this.light)}glow(e,t,n=60,r=600){return this.light.color.set(t),this.light.position.copy(e).add(new Kr(0,.8,1.2)),Et(r,s=>{this.light.intensity=n*(1-s)*(.85+Math.random()*.3)})}burst(e,t,n,r={}){let s=t.map(ri);for(let a=0;a<n;a++){let o=Pe(0,6.283),l=Pe(.3,1)*(r.v??5),c=r.r??.2;this.ps.add({x:e.x+Pe(-c,c),y:e.y+Pe(-c,c),z:e.z+Pe(-.1,.3),vx:Math.cos(o)*l,vy:Math.sin(o)*l+(r.up??0),vz:Pe(-1,1)*.8,g:r.g??0,drag:r.drag??1.5,life:Pe(.5,1)*(r.life??.7),size:Pe(.6,1.2)*(r.size??.16),c:s[a%s.length],glow:r.glow??1.5,floor:r.floor,grow:r.grow,stretch:r.stretch})}}stream(e,t,n,r,s={}){let a=n.map(ri),o=.32;return Et(r,()=>{for(let l=0;l<(s.n??4);l++){let c=t.clone().sub(e),u=s.w??.35;this.ps.add({x:e.x+Pe(-.1,.1),y:e.y+Pe(-.1,.1),z:e.z+.1,vx:c.x/o+Pe(-u,u)*3,vy:c.y/o+Pe(-u,u)*3+(s.arc??0),vz:c.z/o,g:(s.arc??0)*2/o,life:o*Pe(.95,1.1),size:Pe(.6,1.2)*(s.size??.2),c:a[Math.floor(Math.random()*a.length)],glow:s.glow??1.4,grow:s.grow??.8})}})}ring(e,t,n,r,s=500,a=!0){let o=new tt(new io(.86,1,28),new Kn({color:ri(t).multiplyScalar(2.2),transparent:!0,depthWrite:!1,side:Yt}));return o.position.copy(e),a&&(o.rotation.x=-Math.PI/2),this.sc.add(o),Et(s,l=>{o.scale.setScalar(n+(r-n)*Zr(l)),o.material.opacity=Math.min(1,(1-l)*2)}).then(()=>{o.removeFromParent(),o.geometry.dispose()})}slash(e,t,n,r=2.6,s=220){let a=new tt(new mn(1,1),new Xt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{k:{value:0},c:{value:ri(t).multiplyScalar(2.4)}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u; uniform float k; uniform vec3 c; void main(){ vec2 q=floor(u*vec2(40.,12.))/vec2(40.,12.); float y=abs(q.y-.5-.18*sin(q.x*3.14)); float w=.2*sin(q.x*3.14)*(1.-k*.6); float a=step(y,w)*step(q.x,k*2.2)*step(k*2.-1.,q.x); if(a<.5)discard; gl_FragColor=vec4(mix(c,vec3(3.),step(y,w*.45)),1.); }"}));return a.position.copy(e).add(new Kr(0,0,.5)),a.rotation.z=n,a.scale.set(r,r*.42,1),a.renderOrder=9,this.sc.add(a),Et(s,o=>{a.material.uniforms.k.value=o}).then(()=>{a.removeFromParent(),a.geometry.dispose()})}bolt(e,t,n="#fff27a"){let r=new Qt,s=9,a=e.clone();for(let o=1;o<=s;o++){let l=e.clone().lerp(t,o/s).add(o<s?new Kr(Pe(-.4,.4),Pe(-.25,.25),.2):new Kr);for(let[c,u,h]of[[.17,n,0],[.07,"#ffffff",.02]]){let d=l.clone().sub(a),f=new tt(new mn(c,d.length()+.06),new Kn({color:ri(u).multiplyScalar(2.6),depthTest:!1}));f.position.copy(a).add(l).multiplyScalar(.5),f.position.z+=h,f.rotation.z=Math.atan2(d.y,d.x)-Math.PI/2,f.renderOrder=9,r.add(f)}a=l}this.sc.add(r),setTimeout(()=>r.removeFromParent(),90)}rise(e,t,n=34,r={}){let s=t.map(ri);for(let a=0;a<n;a++){let o=Pe(0,6.28),l=r.R??1.1;this.ps.add({x:0,y:e.y-1+Pe(-.1,.3),z:0,vx:0,vy:Pe(1.2,2.6)*(r.v??1),vz:0,life:Pe(.5,1.2),size:Pe(.08,.16)*(r.size??1),c:s[a%s.length],glow:r.glow??1.8,orbit:{x:e.x,z:e.z,r:l*Pe(.6,1),w:4,a:o}})}}async play(e,t,n,r,s,a){let o=$t[r].col,l=s>=90,c=n.y-1.1,u=h=>new Promise(d=>setTimeout(d,h));switch(fe(e),e){case"choc":a(),this.burst(n,["#ffffff","#ffe8a0",o],l?40:22,{v:l?8:6,size:.2}),this.ring(n,"#fff4c0",.2,l?2.4:1.6,280,!1),l&&this.ring(n.clone().setY(c+.1),"#ffe0b0",.4,3.4,420),await u(160);break;case"griffe":for(let h of[0,1,2])this.slash(n.clone().add(new Kr((h-1)*.35,(1-h)*.1,0)),h===1?"#ffffff":o,-.9,2.4,230),h===1&&a(),await u(60);this.burst(n,["#ffffff",o],14),await u(120);break;case"feuille":{let h=this.stream(t,n,["#8fe060","#c8f080","#4fae52"],340,{size:.26,glow:.7,w:.7});await u(300),a(),this.burst(n,["#8fe060","#d8ffa0","#5fc05a"],24,{size:.24,glow:.6,g:3}),await h;break}case"racine":for(let h=0;h<9;h++){let d=n.x+(h-4)*.3+Pe(-.1,.1);for(let f=0;f<9;f++)this.ps.add({x:d,y:c,z:n.z+.4,vx:Pe(-.3,.3),vy:3+f*.75,vz:0,g:9,life:.75,size:.24-f*.012,c:ri(f>6?"#8fe060":["#6a4a3a","#8a6248"][h%2]),glow:0});h===4&&a(),await u(34)}l&&(this.burst(n,["#8fe060","#fff0a0","#6a4a3a"],40,{v:7,g:6,size:.26,glow:.5}),this.ring(n.clone().setY(c+.1),"#a8f070",.4,3.6)),await u(180);break;case"feu":{this.glow(n,"#ff8a3a",90,800);let h=this.stream(t,n,["#fff0a0","#ffb040","#ff6a2a","#d8402a"],l?600:400,{size:.34,n:6,w:.5,grow:1.2});await u(300),a(),this.burst(n,["#fff0a0","#ff8a3a","#ff5a2a"],l?50:26,{up:3,v:4,size:.3}),await h;break}case"eruption":this.glow(n,"#ff5a2a",160,1100);for(let h=0;h<12;h++){for(let d=0;d<8;d++)this.ps.add({x:n.x+Pe(-.7,.7),y:c,z:n.z+Pe(-.2,.5),vx:Pe(-1.4,1.4),vy:Pe(6,12),vz:0,g:14,life:Pe(.7,1.3),size:Pe(.2,.45),c:ri(["#fff4b0","#ffa030","#ff5a20","#a82a28"][d%4]),glow:2});h===5&&(a(),zn("#ff9a50",.5,260),this.ring(n.clone().setY(c+.1),"#ffb060",.5,4.5,600)),await u(40)}await u(260);break;case"fumee":await this.stream(t,n,["#6a6070","#8a8090","#4a4454"],420,{size:.5,glow:0,grow:1.4,w:.8}),a(),this.burst(n,["#6a6070","#a098a8","#4a4454"],26,{v:2,size:.5,glow:0,life:1.1,grow:1}),await u(200);break;case"eau":{let h=this.stream(t,n,["#e8ffff","#8ad8ff","#4a9af0","#2a6ad0"],l?650:380,{size:.3,n:7,w:.35,arc:1.6,glow:.8});await u(320),a(),this.burst(n,["#ffffff","#8ad8ff","#4a9af0"],l?56:28,{v:6,up:3,g:13,size:.22,glow:.8,floor:c}),l&&(this.ring(n.clone().setY(c+.1),"#a0e8ff",.5,4,600),this.rise(n,["#e8ffff","#6ac0ff"],40,{R:1.4,size:1.6})),await h;break}case"roche":for(let h=0;h<(l?12:6);h++){let d=n.x+Pe(-.9,.9),f=n.z+Pe(-.2,.6);for(let m=0;m<5;m++)this.ps.add({x:d+Pe(-.16,.16),y:n.y+4.5+Pe(-.16,.16),z:f,vx:0,vy:-10,vz:0,g:12,life:.5,size:Pe(.28,.5),c:ri(["#a08a78","#c8b09a","#6e5c54"][m%3]),glow:0,floor:c+.1});h===2&&setTimeout(()=>{a(),this.ring(n.clone().setY(c+.1),"#e8d0b0",.4,l?4.4:2.4,420),this.burst(n.clone().setY(c+.2),["#c8b8a0","#a89888"],22,{v:3.5,size:.34,glow:0,grow:1})},260),await u(l?55:70)}await u(280);break;case"vent":for(let h=0;h<(l?6:3);h++)this.slash(n.clone().add(new Kr(Pe(-.3,.3),Pe(-.4,.4),0)),h%2?"#e8fffa":o,Pe(-.7,.7),Pe(2.4,3.6),260),this.burst(n,["#ffffff","#b8f0e4"],9,{v:5,stretch:.4,size:.24}),h===1&&a(),await u(75);l&&this.rise(n,["#ffffff","#a8f0e0"],60,{R:1.8,v:1.9,size:1.7}),await u(150);break;case"foudre":this.glow(n,"#ffe86a",150,700);for(let h=0;h<(l?6:3);h++)this.bolt(l?new Kr(n.x+Pe(-1.2,1.2),n.y+6,n.z):t,n),h===1&&(a(),zn("#fff8c0",l?.6:.3,160)),this.burst(n,["#ffffff","#fff27a"],10,{v:7,size:.14,glow:2.4}),await u(75);await u(100);break;case"glace":{let h=this.stream(t,n,["#ffffff","#c8f4ff","#7ac8f4"],360,{size:.24,w:.5});await u(300),a();for(let d=0;d<(l?34:16);d++)this.ps.add({x:n.x+Pe(-1,1),y:c+Pe(0,.2),z:n.z+Pe(0,.5),vx:0,vy:Pe(1,4),vz:0,drag:5,life:Pe(.6,1),size:Pe(.16,.34),stretch:2.6,c:ri(["#ffffff","#a8e8ff","#6ab8f0"][d%3]),glow:1.2});this.burst(n,["#ffffff","#c8f4ff"],24,{v:5,size:.15}),this.glow(n,"#a8e8ff",60,500),await h,await u(140);break}case"poison":{let h=this.stream(t,n,["#c86ae0","#8a3ab0","#b8e04a"],360,{size:.34,arc:2,glow:.7});await u(310),a();for(let d=0;d<(l?40:22);d++)this.ps.add({x:n.x+Pe(-.8,.8),y:c+Pe(0,.6),z:n.z+Pe(0,.5),vx:0,vy:Pe(.7,2),vz:0,sway:.8,life:Pe(.6,1.2),size:Pe(.14,.32),c:ri(["#d88af0","#8a3ab0","#c0e85a"][d%3]),glow:.9});await h,await u(160);break}case"reve":this.glow(n,"#e08af0",60,900);for(let h=0;h<3;h++)this.ring(n,h%2?"#f0b8ff":"#a89aff",2.4,.3,420,!1),await u(110);a(),this.burst(n,["#ffd8ff","#e08af0","#a89aff"],34,{v:3.4,life:1,size:.2,glow:2}),await u(200);break;case"ombre":{this.glow(n,"#7a4ad0",50,700);for(let h=0;h<34;h++){let d=Pe(0,6.28);this.ps.add({x:n.x+Math.cos(d)*2.2,y:n.y+Math.sin(d)*1.7,z:n.z+.3,vx:-Math.cos(d)*6,vy:-Math.sin(d)*4.6,vz:0,life:.36,size:.32,c:ri(["#2a1a4a","#5a3a9a","#8a5ae0"][h%3]),glow:h%3===2?1:0})}await u(320),a(),this.slash(n,"#a87aff",.6,3,240),this.slash(n,"#5a3a9a",-.7,3,240),this.burst(n,["#1a1030","#5a3a9a","#b08aff"],l?50:26,{v:6,size:.28,glow:.6}),await u(200);break}case"lumiere":this.glow(n,"#ffeeb0",l?190:100,900);for(let h=0;h<40;h++)this.ps.add({x:n.x+Pe(-.5,.5)*(l?2:1),y:n.y+5.5,z:n.z+.3,vx:0,vy:-16,vz:0,life:.42,size:.16,stretch:6,c:ri(["#ffffff","#fff0a0","#ffd85a"][h%3]),glow:2});await u(300),a(),l&&zn("#fff8d8",.55,300),this.burst(n,["#ffffff","#ffe88a"],34,{v:5,size:.18,glow:2.2}),this.ring(n.clone().setY(c+.1),"#fff0a0",.4,3,500),await u(180);break;case"metal":a(),this.slash(n,"#ffe8b8",.8,2.6,200),this.burst(n,["#ffffff","#ffd080","#d8a060"],l?50:26,{v:8,g:12,size:.15,glow:2.4,floor:c}),l&&(this.ring(n.clone().setY(c+.1),"#ffd080",.4,4),zn("#fff0d0",.35,200)),await u(220);break;case"cadran":for(let h=0;h<12;h++){let d=h/12*6.28;this.burst(n.clone().add(new Kr(Math.sin(d)*1.6,Math.cos(d)*1.6,.2)),["#ffe28a","#ffffff"],5,{v:.8,size:.2,life:.8}),await u(28)}a(),this.ring(n,"#ffe28a",1.8,.1,300,!1),zn("#e8d8ff",.4,260),await u(200);break;case"garde":this.ring(t,"#bfe8ff",.4,1.7,460,!1),this.rise(t,["#bfe8ff","#ffffff",o],30),await u(420),a();break;case"soin":this.glow(t,"#8af0a0",50,900),this.rise(t,["#a8ffb0","#ffffff","#ffe8a0"],46),await u(520),a();break;default:this.glow(t,o,50,700),this.rise(t,[o,"#ffffff","#ffe28a"],44,{v:1.5}),this.ring(t.clone().setY(t.y-1),o,.4,2.2,520),await u(460),a()}}};Gi();Ti();pi();pi();kn();di();var Tr=null,_b=()=>{Tr&&(at(Tr.l),Tr=null)};function Tt(i,e,t,n=!1){return Tr&&(at(Tr.l),Tr=null),new Promise(r=>{let s=y("div","tx"),a=y("div","nx"),o=y("div","dlg fr"+(t?" por":""),t?y("div","po",t[0]==="*"?Q(On(t.slice(1),.68),{left:"-2px"}):Wh(t)):null,i?y("div","nm pl",i):null,s,a);a.style.display="none";let l=0,c=performance.now(),u=!1,h=[38,24,14,0][me.texte],d=()=>{l=e.length,s.textContent=e,u=!0,a.style.display=n?"none":"",n&&f()},f=()=>{v===Tr?.l&&(n||(at(v),Tr=null),r())},m=()=>{u?n||(fe("curseur"),f()):d()},v=St(y("div","lay",o),{key:g=>((g==="ok"||g==="annuler")&&m(),!0),tick:()=>{if(u)return;if(!h)return d();let g=Math.min(e.length,Math.floor((performance.now()-c)/h));g>l&&(g%3===0&&fe("texte"),l=g,s.textContent=e.slice(0,l),l>=e.length&&d())}});Tr={l:v,box:o},o.classList.add("ui-hit"),o.addEventListener("click",m)})}async function Ia(i,e,t,n,r){await Tt(i,e,n,!0);let s=await Qr(t,r);return _b(),s}function Qr(i,e){return new Promise(t=>{let n=s=>{at(r),t(s)},r=St(y("div","lay",y("div","cho fr col",i.map(([s,a])=>yt(s,()=>n(a))))),{cancel:e!==void 0?()=>n(e):void 0})})}var Ii=(i,e="Oui",t="Non")=>Ia(null,i,[[e,!0],[t,!1]],void 0,!1);_r();pi();kn();ei();Si();Wr();Ps();di();_r();Ti();Mr();ei();Wr();kn();pi();Mr();di();Si();_r();var rm=i=>{let e=At[i];return y("div","row",ii(e.type),y("span","g1",e.nom),y("span","dim",e.pow?"P."+e.pow:"\u2014".replace("\u2014","-")),y("span","",e.cost+" \xE9."))};async function No(i,e){for(let t of e){let n=At[t];if(i.moves.includes(t))continue;if(i.moves.length<4){i.moves.push(t),fe("objet"),await Tt(null,`${Ke(i)} apprend ${n.nom} !`);continue}await Tt(null,`${Ke(i)} pourrait apprendre ${n.nom}, mais il conna\xEEt d\xE9j\xE0 quatre capacit\xE9s.`);let r=await new Promise(s=>{let a=y("div","",""),o=u=>{at(c),s(u)},l=u=>()=>{a.textContent=At[u].desc},c=St(y("div","lay",Q(y("div","fr col",y("div","gold","Quelle capacit\xE9 remplacer ?"),Q(y("div","pl",rm(t),y("div","dim",n.desc)),{}),i.moves.map((u,h)=>yt(rm(u),()=>o(h),{focus:l(u)})),yt("Ne rien changer",()=>o(-1),{focus:()=>{a.textContent="Garder les capacit\xE9s actuelles."}}),Q(a,{height:"26px"})),{position:"absolute",left:"50%",top:"50px",width:"280px",marginLeft:"-140px",paddingLeft:"12px"})),{cancel:()=>o(-1)})});if(r>=0){let s=At[i.moves[r]].nom;i.moves[r]=t,fe("objet"),await Tt(null,`${Ke(i)} oublie ${s} et apprend ${n.nom} !`)}}}async function su(i,e){let t=xa(),n=Ke(i);vn("evolution");let r=On(i.sp,1.5,{prisme:i.prisme,anim:!1}),s=On(e,1.5,{prisme:i.prisme,anim:!1}),a=document.createElement("canvas");a.width=320,a.height=180,Q(a,{position:"absolute",inset:"0",width:"100%",height:"100%",imageRendering:"pixelated"});let o=y("div","pl c",""),l=y("div","full",a,r,s,Q(o,{position:"absolute",left:"50%",bottom:"22px",width:"320px",marginLeft:"-160px",padding:"3px"}));for(let b of[r,s])Q(b,{position:"absolute",left:"50%",top:"50%",marginLeft:"-96px",marginTop:"-116px"});s.style.opacity="0",Nt.append(l),Ln(2,10);let c=!0,u=0,h=0,d=a.getContext("2d"),f=[],m=()=>{if(c){h++,d.clearRect(0,0,320,180);for(let b=0;b<14;b++){let M=b/14*6.283+h*.006;d.fillStyle=b%2?"#e8b85a":"#a88af0",d.globalAlpha=.1+u*.2,d.beginPath(),d.moveTo(160,80),d.lineTo(160+Math.cos(M)*260,80+Math.sin(M)*260),d.lineTo(160+Math.cos(M+.2)*260,80+Math.sin(M+.2)*260),d.fill()}if(d.globalAlpha=1,Math.random()<.3+u){let b=Math.random()*6.283;f.push([160+Math.cos(b)*130,80+Math.sin(b)*100,b,1])}for(let b of f)b[0]+=(160-b[0])*.03*(1+u*2),b[1]+=(80-b[1])*.03*(1+u*2),b[3]-=.014,d.fillStyle=b[2]%1>.5?"#fff0b0":"#c8b0ff",d.globalAlpha=Math.max(0,b[3]),d.fillRect(b[0]|0,b[1]|0,2,2);for(d.globalAlpha=1;f.length&&f[0][3]<=0;)f.shift();requestAnimationFrame(m)}};m(),o.textContent=`Le Nimbe de ${n} se met \xE0 tourner\u2026`,Zt(i.sp),await Ut(1500),In("annuler");let v=!1,g="brightness(0) invert(1) drop-shadow(0 0 5px #ffe28a)";await Et(700,b=>{r.style.filter=`brightness(${1+b*6})`}),r.style.filter=s.style.filter=g;let p=performance.now(),S=!1;for(;performance.now()-p<4200;)if(u=(performance.now()-p)/4200,S=!S,r.style.opacity=S?"0":"1",s.style.opacity=S?"1":"0",fe("tic"),await Ut(420-u*370),In("annuler")){v=!0;break}if(v)r.style.opacity="1",s.style.opacity="0",r.style.filter="",o.textContent=`${n} s\u2019est interrompu. Il r\xE9essaiera plus tard.`,await Ut(1400);else{r.style.opacity="0",s.style.opacity="1",fe("evolue"),s.style.filter=i.prisme?"hue-rotate(150deg) saturate(1.2)":"",s.animate([{filter:"brightness(8)",transform:"scale(1.25)"},{filter:"brightness(1)",transform:"none"}],700),zn("#fff",1,500);let b=hi(i),M=Dh(i,e);k.g.dex[e]??={vu:1,pris:0},k.g.dex[e].pris++,u=.3;let R=hi(i);o.replaceChildren(y("div","gold",`${n} \xE9volue en ${e} !`),y("div","dim",Rs.map((P,T)=>`${P} ${R[T]-b[T]>=0?"+":""}${R[T]-b[T]}`).join("  "))),await Ut(500),Zt(e);let C=On(e,1.5,{prisme:i.prisme});Q(C,{position:"absolute",left:"50%",top:"50%",marginLeft:"-96px",marginTop:"-116px"}),s.replaceWith(C),await new Promise(P=>{let T=performance.now(),x=()=>performance.now()-T>900&&(In("ok")||performance.now()-T>6e3)?P():void requestAnimationFrame(x);x()}),await No(i,M)}c=!1,await Yn(2,250),l.remove(),vn(t)}var si=(...i)=>y("div","hint",i.map(([e,t],n)=>[n?"   ":"",y("kbd","",yr(me.keys[e]?.[0]??e))," "+t])),qe=(i,e,t,n,r,s={})=>Q(i,{position:"absolute",left:typeof e=="number"?e+"px":e,top:typeof t=="number"?t+"px":t,...n===void 0?{}:{width:typeof n=="number"?n+"px":n},...r===void 0?{}:{height:typeof r=="number"?r+"px":r},...s}),Li=(i,...e)=>{let t=qe(y("div","",y("div","ttl",i),...e),"50%","50%",640,360,{marginLeft:"-320px",marginTop:"-180px"});return y("div","full",t)},am=i=>{let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=i/2-2;for(let r=0;r<i;r++)for(let s=0;s<i;s++){let a=s-i/2+.5,o=r-i/2+.5,l=Math.hypot(a,o),c=Math.atan2(o,a),u="";Math.abs(l-n)<.9?u="#e8b85a":Math.abs(l-n+7)<.5?u="#6a5aa8":l<n-1&&l>n-6&&Math.abs((c/6.2832*48+48.5)%1-.5)<.09?u="#a88a5a":l<n-7&&(u=`rgba(120,100,200,${.05+.3*(1-l/n)})`),u&&(t.fillStyle=u,t.fillRect(s,r,1,1))}return e.className="px",e},om=i=>[i.lv&&`niveau ${i.lv}`,i.phase&&`\xE0 l\u2019heure : ${Pi[i.phase]}`,i.item&&`avec : ${Oe[i.item].nom}`,i.lien&&"gr\xE2ce \xE0 un lien tr\xE8s fort",i.bris&&`apr\xE8s ${i.bris} Nimbes bris\xE9s`,i.lieu&&"dans un lieu particulier"].filter(Boolean).join(", ");function ed(i,e){return new Promise(t=>{let n=0,r=y("div",""),s=Li("Fiche",r,si(["gauche","/ "+yr(me.keys.droite[0])+" Nimbe"],["haut","/ "+yr(me.keys.bas[0])+" Page"],["annuler","Retour"])),a=()=>{let l=i[e],c=tn(l),u=hi(l),h=Ei(l.lv+1),d=Ei(l.lv),[f,m,v]=ua[l.tp];Ot(r,qe(Q(am(210),{}),22,54),qe(On(l.sp,1.5,{prisme:l.prisme}),31,58),qe(y("div","c",y("div","big",Ke(l)),y("div","row",{0:""}[0]??"",l.surnom?y("span","dim",l.sp):null)),22,268,210),qe(Q(y("div","row",c.types.map(ii),y("span","gold","Niveau "+l.lv),l.prisme?y("span","gold","\u2022 Prismatique"):null,Co(l.st)),{justifyContent:"center"}),22,292,210),qe(y("div","c dim",`N\xB0${String(c.id).padStart(3,"0")} \xB7 ${c.rar} \xB7 ${e+1}/${i.length}`),22,307,210),qe(y("div","fr",n===0?[y("div","gold","Caract\xE9ristiques"),y("div","col",Rs.map((g,p)=>y("div","row",Q(y("span",p&&m!==v?p===m?"gold":p===v?"dim":"":"",g),{width:"72px"}),Q(y("span","r wh",p?u[p]:`${l.pv}/${u[0]}`),{width:"48px"}),Q(y("div","g1",Zi(c.base[p]/150)),{})))),y("hr",""),y("div","row",y("span","g1","Exp\xE9rience"),l.lv>=vr?"Niveau maximal":`encore ${h-l.xp}`),Zi(l.lv>=vr?1:(l.xp-d)/(h-d),!0),y("div","row",y("span","g1","Nimbe"),y("span","gold","\u2022".repeat(c.nimbe)+` (${c.nimbe})`)),y("div","row",y("span","g1","Heure"),[...new Set(c.types.map(g=>$t[g].phase).filter(Boolean))].map(g=>Q(y("span","",Pi[g]),{color:Er[g]}))),y("div","row",y("span","g1","Signe de naissance"),f),y("div","row",y("span","g1","Lien"),Q(y("div","",Zi(l.lien/255)),{width:"80px"}),l.lien>200?"Ind\xE9fectible":l.lien>130?"Profond":l.lien>70?"Confiant":"Naissant")]:n===1?[y("div","gold","Capacit\xE9s"),l.moves.map(g=>{let p=At[g];return Q(y("div","pl",y("div","row",ii(p.type),y("span","g1 wh",p.nom),y("span","dim",{phy:"Phys.",spe:"Sp\xE9.",sta:"Soutien"}[p.cat]),p.pow?"P."+p.pow:"",y("span","gold",p.cost+" \xE9.")),y("div","dim",p.desc)),{marginBottom:"1px"})}),y("div","dim",(()=>{let g=c.learn.find(p=>p[0]>l.lv);return g?`Prochaine capacit\xE9 : ${At[g[1]].nom}, niveau ${g[0]}.`:"A tout appris."})())]:[y("div","gold","M\xE9moire"),y("div","",c.desc),y("br"),y("div","kv",y("span","dim","Habitat"),c.hab,y("span","dim","Caract\xE8re"),c.comp,y("span","dim","Taille"),`${c.taille.toString().replace(".",",")} m \xB7 ${c.poids.toString().replace(".",",")} kg`,y("span","dim","Rencontre"),l.lieu||"un matin d\u2019enfance",y("span","dim","Accueilli dans"),Oe[l.lanterne]?.nom??"Lanterne",y("span","dim","Nimbes bris\xE9s"),l.bris,y("span","dim","\xC9volution"),c.evo.length?c.evo.map(g=>y("div","",(k.g.dex[g.to]?.vu?g.to:"???")+" : "+om(g.c))):"Forme accomplie")]),254,42,370,290),qe(y("div","row",["Profil","Capacit\xE9s","M\xE9moire"].map((g,p)=>y("span","bt nocur"+(p===n?" sel":""),g))),400,14))};a(),Zt(i[e].sp);let o=St(s,{cancel:()=>{at(o),t()},key:l=>l==="gauche"||l==="droite"?(e=(e+(l==="droite"?1:i.length-1))%i.length,fe("curseur"),a(),Zt(i[e].sp),!0):l==="bas"||l==="haut"?(n=(n+(l==="bas"?1:2))%3,fe("curseur"),a(),!0):l==="ok"?(n=(n+1)%3,fe("curseur"),a(),!0):!1});r.classList.add("ui-hit"),r.addEventListener("click",l=>{l.target.textContent&&["Profil","Capacit\xE9s","M\xE9moire"].includes(l.target.textContent)&&(n=["Profil","Capacit\xE9s","M\xE9moire"].indexOf(l.target.textContent),a())})})}var ou=(i,e=!1,t=280)=>Q(y("div","bt card"+(e?" off":""),y("div","row",Q(y("div","",Ji(i.sp,.5,i)),{width:"34px"}),y("div","g1",y("div","row",y("span","g1 wh",Ke(i)),Co(i.pv<=0?null:i.st),i.pv<=0?y("span","stt","K.O."):null,y("span","gold","N."+i.lv)),Zi(i.pv/kt(i)),y("div","row",tn(i).types.map(ii),y("span","g1"),`${i.pv}/${kt(i)}`)))),{width:t+"px",padding:"1px 3px"});function Uo(i,e,t=!1){return new Promise(n=>{let r=a=>{at(s),n(a)},s=St(y("div","full",qe(y("div","col",y("div","big gold",i),k.g.team.map((a,o)=>Xn(ou(a,!e(a),300),()=>e(a)&&r(o)))),"50%","50%",300,void 0,{transform:"translate(-50%,-50%)"}),si(["ok","Choisir"],...t?[]:[["annuler","Retour"]])),{cancel:t?void 0:()=>r(null)})})}var Mb={lanternes:"Lanternes",soins:"Rem\xE8des",tresors:"Tr\xE9sors",cles:"Objets cl\xE9s"};function lm(i,e=!1,t){return lu(i,e,t)}function lu(i,e,t,n){return new Promise(r=>{let s=0,a=y("div","col scr"),o=y("div",""),l=y("div","row"),c=f=>{at(d),r(f)},u=f=>e?Oe[f].cat==="lanternes"||!!(Oe[f].soin||Oe[f].full||Oe[f].cure||Oe[f].revive):!0,h=()=>{Ot(l,...i.map((m,v)=>{let g=y("span","bt nocur ui-hit"+(v===s?" sel":""),Mb[m]);return g.onclick=()=>{s=v,h(),rn(d)},g}));let f=Object.keys(Oe).filter(m=>Wt(m)&&Oe[m].cat===i[s]&&u(m));Ot(a,...f.map(m=>{let v=Oe[m];return Xn(Q(y("div","bt",y("div","row",fi(m),y("span","g1 wh",v.nom),v.cat==="cles"?null:y("span","gold","\xD7"+k.g.bag[m]))),{padding:"0 4px"}),async()=>{if(e)return c(m);n?await n(m):await wb(m),h(),rn(d)},()=>Ot(o,Q(y("div","",fi(m,4)),{height:"104px",paddingLeft:"52px"}),y("div","gold big",v.nom),y("div","",v.desc),y("br"),t&&v.cat==="lanternes"?y("div","gold",t(m)):null,n&&v.prix?y("div","gold",`Se vend ${Math.floor(v.prix/2)} \xE9clats.`):null))}),...f.length?[]:[y("div","dim","Rien ici pour l\u2019instant.")]),f.length||Ot(o)},d=St(Li(n?"Vendre":"Sac",qe(l,250,14),qe(y("div","fr",Q(a,{height:"270px",paddingLeft:"12px"})),14,42,340,290),qe(y("div","fr",o),364,42,262,290),qe(y("div","gold",k.g.or+" \xE9clats"),540,16),si(["gauche","/ "+yr(me.keys.droite[0])+" Rubrique"],["ok",e?"Choisir":n?"Vendre":"Utiliser"],["annuler","Retour"])),{cancel:()=>c(null),key:f=>f==="gauche"||f==="droite"?(s=(s+(f==="droite"?1:i.length-1))%i.length,fe("curseur"),h(),rn(d),!0):!1});h(),rn(d)})}async function wb(i){let e=Oe[i];if(e.cat==="cles"){await Tt(null,e.desc);return}if(e.cat==="lanternes"){await Tt(null,"Les lanternes s\u2019utilisent pendant un combat, face \xE0 un Nimbe sauvage.");return}if(e.cat==="tresors"&&!e.evo){await Tt(null,"Un marchand saura l\u2019appr\xE9cier \xE0 sa juste valeur.");return}let t=s=>e.evo?!!ha(s,{phase:xn(k.g.hour),item:i,lieu:k.g.map}):e.revive?s.pv<=0:e.xp?s.lv<vr:e.lien?s.lien<255:s.pv>0&&(e.cure?!!s.st:s.pv<kt(s)),n=await Uo(e.nom,t);if(n===null)return;let r=k.g.team[n];if(Xi(i),e.evo){await su(r,ha(r,{phase:xn(k.g.hour),item:i,lieu:k.g.map})),We.post.final.uniforms.wipe.value=0;return}if(fe("soin"),e.revive)r.pv=Math.floor(kt(r)*e.revive),Rt(`${Ke(r)} rouvre les yeux.`);else if(e.xp){let s=yo(r,Ei(r.lv+1)-r.xp);fe("niveau"),Rt(`${Ke(r)} atteint le niveau ${r.lv} !`);for(let a of s)await No(r,a.learn)}else e.lien?(r.lien=Math.min(255,r.lien+e.lien),Rt(`${Ke(r)} se blottit contre toi.`)):e.cure?(r.st=null,Rt(`${Ke(r)} va mieux.`)):(r.pv=Math.min(kt(r),r.pv+(e.full?9999:e.soin)),Rt(`${Ke(r)} reprend des forces.`))}function Sb(){return new Promise(i=>{let e=-1,t=y("div","col"),n=y("div",""),r=o=>{Ot(n,qe(am(200),40,24),qe(On(o.sp,1.5,{prisme:o.prisme}),44,24),qe(y("div","c big",Ke(o)),0,234,280))},s=()=>{Ot(t,...k.g.team.map((o,l)=>{let c=ou(o);return e===l&&(c.style.outline="1px solid #ffd97a"),Xn(c,async()=>{if(e>=0){let h=k.g.team;[h[e],h[l]]=[h[l],h[e]],e=-1,s(),rn(a);return}let u=await Qr([["Voir la fiche","f"],["D\xE9placer","d"],["Surnommer","s"],["Donner un rem\xE8de","r"],["Retour",""]],"");if(u==="f"&&await ed(k.g.team,l),u==="d"&&(e=l),u==="s"){let h=await La("Nouveau surnom",Ke(o),12);h!==null&&(o.surnom=h.trim()&&h.trim()!==o.sp?h.trim():void 0)}if(u==="r"){let h=await lu(["soins"],!0);if(h){let d=Oe[h];(d.revive?o.pv<=0:o.pv>0&&(d.cure?!!o.st:o.pv<kt(o)))?(Xi(h),fe("soin"),d.revive?o.pv=Math.floor(kt(o)*d.revive):d.cure?o.st=null:o.pv=Math.min(kt(o),o.pv+(d.full?9999:d.soin))):Rt("Cela n\u2019aurait aucun effet.")}}s(),rn(a)},()=>r(o))}),...Array.from({length:Mo-k.g.team.length},()=>Q(y("div","cr dim c","Place libre"),{width:"280px",height:"40px",paddingTop:"10px"})))},a=St(Li("\xC9quipe",qe(t,34,46),qe(n,340,40,280,280),si(["ok","Actions"],["annuler","Retour"])),{cancel:()=>{if(e>=0){e=-1,s(),rn(a);return}at(a),i()}});s(),rn(a)})}function La(i,e,t=10){return new Promise(n=>{let r=document.createElement("input");r.maxLength=t,r.value=e;let s=o=>{r.blur(),at(a),n(o)},a=St(y("div","full",qe(y("div","fr col",y("div","gold",i),r,y("div","row",yt("Valider",()=>s(r.value)),y("span","g1"),yt("Annuler",()=>s(null)))),"50%","40%",170,void 0,{marginLeft:"-85px",paddingLeft:"6px"})),{cancel:()=>s(null)});setTimeout(()=>{r.focus(),r.select()},30)})}function cm(){return new Promise(i=>{let e=null,t=0,n=y("div","col"),r=y("div","scr"),s=y("div",""),a=c=>Ot(s,y("div","row",Q(On(c.sp,.5,{prisme:c.prisme}),{}),y("div","g1",y("div","wh",Ke(c)),y("div","gold","Niveau "+c.lv),y("div","row",tn(c).types.map(ii)),y("div","dim",`${ua[c.tp][0]} \xB7 ${c.lieu||"\u2014".replace("\u2014","")}`)))),o=()=>{let c=k.g,u=(h,d)=>async()=>{let f=h==="t"?c.team:c.box,m=f[d];if(e){let[g,p]=e,S=g==="t"?c.team:c.box,b=S[p];if(m)S[p]=m,f[d]=b;else if(h!==g){if(g==="t"&&c.team.filter(M=>M.pv>0&&M!==b).length===0){Rt("Garde au moins un Nimbe valide avec toi."),e=null,o();return}S.splice(p,1),f.push(b)}if(!c.team.some(M=>M.pv>0)){let M=S[p];S[p]=f[d],f[d]=M,Rt("Garde au moins un Nimbe valide avec toi.")}e=null,fe("ok"),o(),rn(l);return}if(!m)return;let v=await Qr([["D\xE9placer","d"],[h==="t"?"Confier au Phare":"Prendre avec toi","x"],["Voir la fiche","f"],...h==="b"?[["Rel\xE2cher","r"]]:[],["Retour",""]],"");v==="d"&&(e=[h,d]),v==="x"&&(h==="t"?c.team.filter(g=>g.pv>0&&g!==m).length===0?Rt("Garde au moins un Nimbe valide avec toi."):(c.team.splice(d,1),_o(m),c.box.push(m)):c.team.length>=Mo?Rt("Ton \xE9quipe est compl\xE8te."):(c.box.splice(d,1),c.team.push(m))),v==="f"&&await ed(f,d),v==="r"&&await Ii(`Rendre sa libert\xE9 \xE0 ${Ke(m)} ? Ce choix est d\xE9finitif.`)&&(c.box.splice(d,1),Rt(`${Ke(m)} s\u2019\xE9loigne en se retournant une derni\xE8re fois.`)),o(),rn(l)};Ot(n,...Array.from({length:Mo},(h,d)=>{let f=c.team[d],m=f?ou(f,!1,210):Q(y("div","bt dim","Place libre"),{width:"210px",height:"43px"});return e?.[0]==="t"&&e[1]===d&&(m.style.outline="1px solid #ffd97a"),Xn(m,u("t",d),()=>f&&a(f))})),Ot(r,Q(y("div","",Array.from({length:Math.max(40,Math.ceil((c.box.length+1)/8)*8)},(h,d)=>{let f=c.box[d],m=Q(y("div","bt nocur",f?Ji(f.sp,.5,f):""),{width:"40px",height:"40px",padding:"0",overflow:"hidden"});return e?.[0]==="b"&&e[1]===d&&(m.style.outline="1px solid #ffd97a"),Xn(m,u("b",d),()=>f?a(f):Ot(s))})),{display:"grid",gridTemplateColumns:"repeat(8,40px)",gap:"1px"}))},l=St(Li("Le Phare",qe(y("div","dim","Les Nimbes confi\xE9s au Phare y r\xEAvent en s\xE9curit\xE9."),130,14),qe(y("div","",y("div","gold","Avec toi"),n),26,36),qe(y("div","gold",`Au Phare (${k.g.box.length})`),268,36),qe(Q(y("div","fr",r),{}),260,48,352,226),qe(y("div","",s),262,274,350,64),si(["ok","Actions"],["annuler","Quitter"])),{cancel:()=>{if(e){e=null,o(),rn(l);return}at(l),i()}});Q(r,{height:"206px"}),o(),rn(l)})}function Eb(){return new Promise(i=>{let e=y("div",""),t=y("div","scr"),n=Ts.filter(o=>k.g.dex[o.nom]?.vu).length,r=Ts.filter(o=>k.g.dex[o.nom]?.pris).length,s=o=>{let l=nt[o],c=k.g.dex[o],u=!!c?.pris;if(!c?.vu){Ot(e,y("div","dim",`N\xB0${String(l.id).padStart(3,"0")}`),y("div","","Une page encore blanche."));return}let h=Object.entries(jh).filter(([,d])=>d.some(f=>f.sp===o)).map(([d])=>({plaine:"Plaine des Ros\xE9es",mare:"mares de la Plaine",verger:"Vergers de Ros\xE9pine",foret:"Sylvombre",coeur:"c\u0153ur de Sylvombre",grotte:"Grotte des \xC9chos",mines:"mines de Haut\xE9caille",crete:"Cr\xEAtes d\u2019Ardoise",sommet:"hauts sommets",desert:"Ambrelune",temple:"temple enfoui",plage:"C\xF4te de Nacre",recif:"r\xE9cif de Nacre",abysse:"grotte abyssale",marais:"Fangeline",volcan:"Mont Fournaise",neige:"N\xE9v\xE9 d\u2019Aubegivre",ruines:"Grand Cadran",songes:"Jardin des Songes"})[d]??d);Ot(e,y("div","row",y("span","gold big g1",o),y("span","dim",`N\xB0${String(l.id).padStart(3,"0")}`)),Q(y("div","row",Qe.creature[o]?On(o,.75,{sil:!1}):"",y("div","g1 col",y("div","row",l.types.map(ii)),y("div","",l.rar),u?y("div","dim",`${String(l.taille).replace(".",",")} m \xB7 ${String(l.poids).replace(".",",")} kg`):null,y("div","dim",`Vus : ${c.vu}  Accueillis : ${c.pris}`),y("div","row",(l.heures??["aube","zenith","crepuscule","nuit"]).map(d=>Q(y("span","",Pi[d].slice(0,4)),{color:Er[d]}))))),{}),y("div","",u?l.desc:"Accueille-le pour en apprendre davantage."),u?y("div","dim",`Caract\xE8re ${l.comp}. ${l.hab}.`):null,h.length?y("div","gold","Aper\xE7u : "+h.join(", ")):null,u?l.evo.map(d=>y("div","","\xC9volue "+om(d.c)+(k.g.dex[d.to]?.vu?` (${d.to})`:""))):null),Zt(o)};t.append(Q(y("div","",Ts.map(o=>{let l=k.g.dex[o.nom],c=!!Qe.creature[o.nom];return Xn(Q(y("div","bt nocur"+(l?.vu?"":" dim"),l?.vu&&c?Ji(o.nom,.5,{sil:!l.pris}):y("div","c dim",String(o.id))),{width:"39px",height:"38px",padding:l?.vu?"0":"8px 0 0",overflow:"hidden"}),()=>{},()=>s(o.nom))})),{display:"grid",gridTemplateColumns:"repeat(8,39px)",gap:"1px"}));let a=St(Li("Le Luminaire",qe(y("div","gold",`Vus ${n} \xB7 Accueillis ${r} / ${Ts.length}`),190,16),qe(y("div","fr",Q(t,{height:"270px"})),12,42,345,290),qe(y("div","fr",e),362,42,268,290),si(["annuler","Fermer"])),{cancel:()=>{at(a),i()}})})}function cu(i){return new Promise(e=>{let t=document.createElement("canvas");t.width=320,t.height=190,t.className="px";let n=t.getContext("2d"),r=(h,d)=>{let f=(S,b)=>{let M=Math.sin(S*12.98+b*78.2)*43758.5;return M-Math.floor(M)},m=Math.floor(h),v=Math.floor(d),g=h-m,p=d-v;return(f(m,v)*(1-g)+f(m+1,v)*g)*(1-p)+(f(m,v+1)*(1-g)+f(m+1,v+1)*g)*p},s=h=>!!k.g.vus[h],a=h=>[1,3,5].map(d=>parseInt(h.slice(d,d+2),16));for(let h=0;h<190;h++)for(let d=0;d<320;d++){let f=null,m=9,v=9;for(let S of Us){let b=Math.hypot(d-S.x,(h-S.y)*1.12)/S.r+(r(d*.11,h*.11)-.5)*.75+(r(d*.3,h*.3)-.5)*.25;v=Math.min(v,b),b<m&&(m=b,f=S)}let g=[236,214,172].map(S=>S-r(d*.05,h*.05)*26-(Math.hypot(d-160,h-95)/190)**3*60),p=g;v<1.5?(p=(s(f.id)?a(f.c):[206,184,146]).map((b,M)=>b*.82+g[M]*.18-(r(d*.5,h*.5)>.68?13:0)),m>1.34&&(p=[112,76,58])):v<1.85?p=g.map((S,b)=>S*[.72,.84,.92][b]):(h+Math.floor(Math.sin(d*.2)*1.5))%9===0&&r(d*.09,h*.3)>.58&&(p=g.map(S=>S*.86)),n.fillStyle=`rgb(${p.map(S=>S|0)})`,n.fillRect(d,h,1,1)}n.fillStyle="#7a4a38";for(let h of Us)for(let d of h.liens){let f=Us.find(v=>v.id===d),m=Math.hypot(f.x-h.x,f.y-h.y)/4;for(let v=1;v<m;v++)n.fillRect(Math.round(h.x+(f.x-h.x)*v/m),Math.round(h.y+(f.y-h.y)*v/m),2,1)}let o=Sr[k.g.map]??k.g.map,l=y("div","fr"),c=Us.map(h=>{let d=s(h.id),f=!!nn("v_"+h.id),m=Q(y("div","nocur",o===h.id?Q(y("div","",""),{width:"12px",height:"12px",background:"#ff5a5a",boxShadow:"0 0 0 2px #fff,0 0 0 3px #4a2030",transform:"rotate(45deg)"}):Q(y("div","",""),{width:"10px",height:"10px",background:d?f?"#6af0ff":"#ffe28a":"#9a8468",boxShadow:"0 0 0 1px #4a2e2c",transform:"rotate(45deg)"})),{position:"absolute",left:h.x*1.5-7+"px",top:h.y*1.5-7+"px",padding:"2px",cursor:"pointer"});return Xn(m,async()=>{i&&f&&o!==h.id&&await Ii(`Rejoindre ${h.nom} par la lumi\xE8re des Veilleuses ?`)&&(at(u),e(),i(h.id))},()=>{c.forEach(g=>g.style.outline=""),m.style.outline="1px dashed #4a2030",Ot(l,y("div","gold",d?h.nom:"Terre inconnue"),d?y("div","",h.niv?"Nimbes sauvages : niveaux "+h.niv:"Village paisible"):y("div","dim","Personne \xE0 Clairval n\u2019en parle volontiers."),o===h.id?y("div","","Tu es ici."):null,f?y("div","dim",i?"Veilleuse \xE9veill\xE9e : voyage possible.":"Veilleuse \xE9veill\xE9e."):null)})}),u=St(Li(i?"Voyage par les Veilleuses":"Carte de Cadrane",qe(y("div","fr1",Q(t,{width:"480px",height:"285px",display:"block"}),qe(y("div","",c),0,0)),8,36,500,305),qe(l,512,60,122),si(["annuler","Fermer"])),{cancel:()=>{at(u),e()},first:c[Math.max(0,Us.findIndex(h=>h.id===o))]})})}function Tb(){return new Promise(i=>{let e=Jc.filter(s=>Ra(s)!=="inconnue").sort((s,a)=>(Ra(s)==="finie"?1:0)-(Ra(a)==="finie"?1:0)),t=y("div",""),n=y("div","col scr",e.map(s=>yt(y("div","row",y("span","g1",s.nom),s.main?y("span","gold","R\xE9cit"):null,Ra(s)==="finie"?y("span","dim","Achev\xE9e"):null),()=>{Ra(s)==="en cours"&&(k.g.suivi=s.id,Rt("Qu\xEAte suivie : "+s.nom))},{focus:()=>{let a=k.g.quests[s.id];Ot(t,y("div","gold big",s.nom),y("br"),...s.pas.slice(0,a).map((o,l)=>Q(y("div",l<a-1?"dim":"wh",(l<a-1?"\u2022 ":"> ")+o),{marginBottom:"4px"})),y("br"),y("div","gold","R\xE9compense : "+s.gain))}})),e.length?null:y("div","dim","Aucune qu\xEAte pour l\u2019instant.")),r=St(Li("Journal",qe(y("div","fr",Q(n,{height:"270px",paddingLeft:"12px"})),14,42,270,290),qe(y("div","fr",t),292,42,334,290),si(["ok","Suivre"],["annuler","Fermer"])),{cancel:()=>{at(r),i()}})})}function um(){return new Promise(i=>{let e,t=h=>Math.round(h*100)+" %",n=(h,d,f)=>h[(h.indexOf(d)+f+h.length)%h.length],r=[["Musique",()=>t(me.musique),h=>{me.musique=Math.max(0,Math.min(1,+(me.musique+h*.1).toFixed(1))),Hh()}],["Effets sonores",()=>t(me.effets),h=>{me.effets=Math.max(0,Math.min(1,+(me.effets+h*.1).toFixed(1))),Hh()}],["Vitesse du texte",()=>["Lente","Normale","Rapide","Instantan\xE9e"][me.texte],h=>{me.texte=n([0,1,2,3],me.texte,h)}],["Course automatique",()=>me.course?"Oui":"Non",()=>{me.course=!me.course}],["Secousses d\u2019\xE9cran",()=>me.secousses?"Oui":"Non",()=>{me.secousses=!me.secousses}],["Halo lumineux",()=>me.bloom?"Oui":"Non",()=>{me.bloom=!me.bloom}],["Profondeur de champ",()=>me.flou?"Oui":"Non",()=>{me.flou=!me.flou}],["Ombres (au red\xE9marrage)",()=>({0:"Sans",1024:"Douces",2048:"Fines"})[me.ombres],h=>{me.ombres=n([0,1024,2048],me.ombres,h)}],["R\xE9solution",()=>t(me.resolution),h=>{me.resolution=n([.5,.75,1],me.resolution,h),Io()}],["Plein \xE9cran",()=>document.fullscreenElement?"Oui":"Non",()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()}]],s={haut:"Haut",bas:"Bas",gauche:"Gauche",droite:"Droite",ok:"Valider / agir",annuler:"Annuler",courir:"Courir",furtif:"Pas de loup",menu:"Menu",carte:"Carte"},a=Q(y("div","col"),{gap:"1px"}),o=Q(y("div","col"),{gap:"0px"}),l=[];r.forEach((h,d)=>{let f=y("span","gold r",h[1]());l.push(f);let m=yt(y("div","row",y("span","g1",h[0]),f),()=>{h[2](1),c()});m.ad=v=>{h[2](v),c()},a.append(m)});let c=()=>{r.forEach((h,d)=>l[d].textContent=h[1]()),So(),setTimeout(()=>r.forEach((h,d)=>l[d].textContent=h[1]()),200)},u=()=>{Ot(o,...Object.keys(s).map(h=>{let d=y("span","gold",me.keys[h].map(yr).join(" / "));return yt(y("div","row",y("span","g1",s[h]),d),()=>{d.textContent="Appuie sur une touche\u2026",yp(f=>{for(let m in me.keys)me.keys[m]=me.keys[m].filter(v=>v!==f);me.keys[h]=[f,...me.keys[h]].slice(0,2);for(let m in me.keys)me.keys[m].length||(me.keys[m]=[wo[m].find(v=>!Object.values(me.keys).flat().includes(v))??wo[m][0]]);So(),u(),rn(e,o.children[Object.keys(s).indexOf(h)])})})}),yt("Touches d\u2019origine",()=>{me.keys=JSON.parse(JSON.stringify(wo)),So(),u(),rn(e,o.lastChild)}))};u(),e=St(Li("R\xE9glages",qe(y("div","fr",y("div","gold","Jeu et image"),Q(a,{paddingLeft:"10px"})),14,38,300,300),qe(y("div","fr",Q(y("div","gold","Touches"),{marginTop:"-4px"}),(o.classList.add("serre"),Q(o,{paddingLeft:"10px"}))),322,38,304,300),si(["ok","Modifier"],["annuler","Retour"])),{cancel:()=>{So(),at(e),i()},key:h=>{let d=e.sel;return d?.ad&&h==="gauche"?(d.ad(-1),fe("curseur"),!0):!1}})})}var Ab=(i,e)=>Q(y("div","bt",y("div","row",Q(y("span","gold",i==="auto"?"Automatique":"Emplacement "+i),{width:"82px"}),e?y("span","g1",`${e.nom} \xB7 ${hm(e.map)}`):y("span","g1 dim","Vide"),e?y("span","dim",new Date(e.date??0).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"})):null),e?y("div","row",Q(y("div","row",e.team.map(t=>Ji(t.sp,.5,t))),{height:"30px",marginLeft:"82px"}),y("span","g1"),y("span","dim",`Jour ${e.day} \xB7 ${Math.floor(e.time/3600)} h ${String(Math.floor(e.time/60)%60).padStart(2,"0")}`)):null),{width:"440px"}),hm=i=>{try{return _a(i).name}catch{return i}};function au(i){return new Promise(e=>{let t=y("div","col"),n=()=>Ot(t,...Uh.filter(s=>i==="load"||s!=="auto").map(s=>{let a=Tc(s),o=Ab(s,a);return i==="load"&&!a&&o.classList.add("off"),Xn(o,async()=>{if(i==="save"){if(a&&!await Ii("Remplacer cette sauvegarde ?"))return;Yi(s)?(fe("sauve"),Rt("Partie sauvegard\xE9e."),at(r),e(!0)):Rt("Sauvegarde impossible : le stockage du navigateur est refus\xE9.")}else if(a){let l=await Qr([["Charger","c"],["Effacer","e"],["Retour",""]],"");l==="c"&&kh(s)&&(at(r),e(!0)),l==="e"&&await Ii("Effacer d\xE9finitivement cette sauvegarde ?")&&(cp(s),n(),rn(r))}})}),y("div","row",i==="save"?yt("Exporter dans un fichier",()=>{let s=document.createElement("a");s.href=URL.createObjectURL(new Blob([up()],{type:"text/plain"})),s.download=`nimbes-${k.g.nom}.sav`,s.click()}):yt("Importer un fichier",()=>{let s=document.createElement("input");s.type="file",s.accept=".sav",s.onchange=async()=>{let a=await s.files?.[0]?.text();a&&hp(a)?(at(r),e(!0)):Rt("Ce fichier n\u2019est pas une sauvegarde valide.")},s.click()}))),r=St(Li(i==="save"?"Sauvegarder":"Charger",qe(t,100,52),si(["ok","Choisir"],["annuler","Retour"])),{cancel:()=>{at(r),e(!1)}});n(),rn(r)})}function dm(i,e){return new Promise(t=>{let n=k.g,r=y("div",""),s=()=>{Ot(r,y("div","row",Q(Kc(n.hour),{width:"52px",height:"52px"}),y("div","g1",y("div","big gold",n.nom),y("div","",hm(n.map)),y("div","dim",`Jour ${n.day} \xB7 ${Pi[xn(n.hour)]} \xB7 ${Math.floor(n.time/3600)} h ${String(Math.floor(n.time/60)%60).padStart(2,"0")} de jeu`)),y("div","gold big",n.or+" \xE9clats")),Q(y("div","",n.team.map(c=>ou(c,!1,200)),n.team.length?null:y("div","dim","Aucun Nimbe \xE0 tes c\xF4t\xE9s pour l\u2019instant.")),{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3px",marginTop:"8px"}),y("br"),y("div","gold","Sceaux des Heures"),y("div","row",["seve","roche","onde","sable","brume","braise","givre"].map(c=>Q(fi("sceau_"+c),{filter:Wt("sceau_"+c)?"":"brightness(0) opacity(.4)"})),y("span","g1"),y("span","dim",`Luminaire : ${Ts.filter(c=>n.dex[c.nom]?.pris).length} accueillis`)))};s();let a=(c,u,h=!1)=>yt(c,async()=>{await u(),s()},{off:h}),o=()=>{at(l),t()},l=St(Li("Pause",qe(y("div","fr",Q(y("div","col",a("\xC9quipe",()=>Sb(),!n.team.length),a("Sac",()=>lu(["lanternes","soins","tresors","cles"],!1)),a("Luminaire",()=>Eb(),!Wt("luminaire")),a("Carte",()=>cu()),a("Journal",()=>Tb()),a("Sauvegarder",()=>au("save")),a("Charger",async()=>{await au("load")&&(o(),e())}),a("R\xE9glages",()=>um()),a("\xC9cran titre",async()=>{await Ii("Revenir \xE0 l\u2019\xE9cran titre ? La progression non sauvegard\xE9e sera perdue.")&&(o(),i())})),{paddingLeft:"12px",gap:"6px"})),14,42,150,290),qe(y("div","fr",r),172,42,454,290),si(["ok","Ouvrir"],["annuler","Reprendre"])),{cancel:o,key:c=>c==="menu"?(fe("annuler"),o(),!0):!1});fe("menu")})}async function fm(i,e,t){for(;;){let n=await Ia(i,"Que puis-je pour toi ?",[["Acheter","a"],["Vendre","v"],["Au revoir",""]],e,"");if(!n)return;if(n==="v"){await lu(["tresors","soins","lanternes"],!1,void 0,async r=>{let s=Math.floor(Oe[r].prix/2);if(!s){Rt("Personne n\u2019oserait te l\u2019acheter.");return}let a=await sm(Oe[r].nom,s,k.g.bag[r]);a&&(Xi(r,a),k.g.or+=s*a,fe("objet"),Rt(`Vendu pour ${s*a} \xE9clats.`))});continue}await new Promise(r=>{let s=y("div",""),a=y("div","gold big",k.g.or+" \xE9clats"),o=St(Li(i,qe(a,480,12),qe(y("div","fr",Q(y("div","col scr",t.map(l=>yt(y("div","row",fi(l),y("span","g1 wh",Oe[l].nom),y("span","gold",Oe[l].prix)),async()=>{let c=Math.floor(k.g.or/Oe[l].prix);if(!c){fe("refus"),Rt("Tu n\u2019as pas assez d\u2019\xE9clats.");return}let u=await sm(Oe[l].nom,Oe[l].prix,Math.min(99,c));u&&(k.g.or-=u*Oe[l].prix,da(l,u),fe("objet"),a.textContent=k.g.or+" \xE9clats",Rt(fi(l),`${Oe[l].nom} \xD7${u}`))},{focus:()=>Ot(s,Q(y("div","",fi(l,4)),{height:"104px",paddingLeft:"52px"}),y("div","gold big",Oe[l].nom),y("div","",Oe[l].desc),y("br"),y("div","dim",`Dans ton sac : ${k.g.bag[l]??0}`))}))),{height:"270px",paddingLeft:"12px"})),14,42,340,290),qe(y("div","fr",s),364,42,262,290),si(["ok","Acheter"],["annuler","Terminer"])),{cancel:()=>{at(o),r()}})})}}function sm(i,e,t){return new Promise(n=>{let r=1,s=y("div","big gold c"),a=()=>{s.textContent=`< ${r} >   ${r*e} \xE9clats`},o=u=>{at(c),n(u)},l=u=>{r=Math.max(1,Math.min(t,r+u)),a(),fe("curseur")};a();let c=St(y("div","lay",qe(y("div","fr c col",i,s,y("div","row",yt("-",()=>l(-1)),y("span","g1"),yt("Confirmer",()=>o(r)),y("span","g1"),yt("+",()=>l(1)))),"50%","40%",200,void 0,{marginLeft:"-100px"})),{cancel:()=>o(0),key:u=>{let h={haut:1,bas:-1,droite:10,gauche:-10}[u];return h?(l(h),!0):u==="ok"?(fe("ok"),o(r),!0):!1}})})}function td(i){return new Promise(e=>{let t=Uh.map(a=>[a,Tc(a)]).filter(a=>a[1]).sort((a,o)=>(o[1].date??0)-(a[1].date??0)),n=new Image;n.src=ma(Qe.logo);let r=a=>{at(s),e(a)},s=St(y("div","lay",Q(y("div",""),{position:"absolute",inset:"0",background:"radial-gradient(ellipse 46% 52% at 50% 32%,#0d0a1cd0,#0d0a1c80 55%,#0d0a1c00)"}),Q(n,{position:"absolute",left:"50%",top:"14px",marginLeft:"-165px",width:"330px",imageRendering:"pixelated"}),qe(y("div","c","Le Cadran Bris\xE9"),0,160,"100%",void 0,{fontSize:"20px",lineHeight:"24px",color:"#e8dcff",textShadow:"0 2px #0d0a1c,0 0 6px #0d0a1c",letterSpacing:"3px"}),qe(y("div","fr",Q(y("div","col c",t.length?yt("Continuer",()=>{kh(t[0][0]),r("load")}):null,yt("Nouvelle partie",()=>r("new")),t.length?yt("Charger",async()=>{await au("load")&&r("load")}):yt("Importer une sauvegarde",async()=>{await au("load")&&r("load")}),yt("R\xE9glages",()=>um())),{paddingLeft:"6px"})),"50%",210,168,void 0,{marginLeft:"-84px"}),qe(y("div","dim","Version "+i),8,"auto",void 0,void 0,{bottom:"4px",textShadow:"0 1px #000"}),Q(si(["ok","Choisir"]),{})),{});vn("titre")})}var Jt=N,Ar=[new Jt(12.4,1,15.4),new Jt(19.2,1,9.6)],Rb={atk:"Attaque",def:"D\xE9fense",esp:"\xC2me",res:"R\xE9sistance",vit:"Vitesse",pre:"Pr\xE9cision"};function pm(i,e,t,n){i.width=168,i.height=62;let r=i.getContext("2d"),s=84,a=4;for(let o=0;o<62;o++)for(let l=0;l<168;l++){let c=l-s+.5,u=o-a,h=Math.hypot(c,u);if(u<0||h>54)continue;let d=Math.atan2(c,u)+e,f="";if(h>52.6)f="#4a3020";else if(h>50.6)f=h>51.6?"#fff0b0":"#e8b85a";else if(h>49.6)f="#4a3020";else if(h>31){let m=((d/(Math.PI/2)+.5)%4+4)%4,v=Math.floor(m),g=m-v,p=v===n,S=Er[Ci[v]];r.globalAlpha=p?.96:.6,f=g<.025||g>.975?"#4a3020":S,p||(f=g<.025||g>.975?"#4a3020":{aube:"#7a4a68",zenith:"#7a6a3a",crepuscule:"#6a3a3e",nuit:"#2e3470"}[Ci[v]]),p&&h>46&&l+o&1&&(f="#ffffff")}else h>29.4?f="#4a3020":h>27.6?f="#e8b85a":h>26.8?f="#4a3020":(r.globalAlpha=.93,f="#1d1838");r.fillStyle=f,r.fillRect(l,o,1,1),r.globalAlpha=1}for(let o=0;o<4;o++){let l=o*Math.PI/2-e,c=Math.round(s+Math.sin(l)*40),u=Math.round(a+Math.cos(l)*40);if(u<8)continue;let h=(f,m,v,g=1,p=1)=>{r.fillStyle=v,r.fillRect(c+f,u+m,g,p)},d=o===n?"#4a3020":"#d8ccf0";if(o===0)h(-5,2,d,11),h(-3,0,d,7,2),h(-2,-1,d,5),h(0,-5,d,1,2),h(-5,-3,d),h(5,-3,d);else if(o===1){h(-2,-3,d,5,7),h(-3,-2,d,7,5);for(let[f,m]of[[0,-6],[0,6],[-6,0],[6,0],[-4,-4],[4,-4],[-4,4],[4,4]])h(f,m,d)}else o===2?(h(-5,1,d,11),h(-3,-1,d,7,2),h(-2,-2,d,5),h(-3,3,d,7),h(-1,5,d,3)):(h(-2,-4,d,4),h(-4,-2,d,3,5),h(-3,-3,d,3),h(-3,3,d,4),h(-1,4,d,4),h(3,-3,d),h(5,1,d))}r.fillStyle="#fff";for(let o=26;o<56;o++){let l=o>50?1:2;r.fillRect(s-(l>>1),a+o,l,1)}r.fillStyle="#ffd050",r.fillRect(s-2,a+55,4,2),r.fillRect(s-1,a+57,2,1),r.fillStyle="#ffe28a";for(let o=0;o<3;o++)r.fillStyle=o<t?"#ffe28a":"#4a4070",r.fillRect(s-9+o*7,a+17,4,4)}var nd=class{constructor(e){this.q=e;this.scene=new cr;this.cam=new an(27,1.77,.5,90);this.focus=17;this.range=7.5;this.dof=1;this.heat=0;this.sp=[null,null];this.hum=[null,null];this.t=0;this.phase=1;this.look=new Jt(16.3,2.15,12);this.base=new Jt(15.4,5.2,28.5);this.zoom=0;this.zt=new Jt;this.shake=0;this.sc=[1,1];this.fr=[-1,-1];this.off=[new Jt,new Jt];this.brk=[0,0];this.halo=[];this.lantern=null;this.env=new Sa(this.scene,Math.min(2048,me.ombres||1024),15),this.env.sun.castShadow=me.ombres>0,this.ps=new Ea(this.scene,1400),this.ps.tilt=-.15,this.fx=new ru(this.scene,this.ps),this.sky=new iu(e.biome),this.sky.mesh.position.set(16.5,10.2,-12),e.dark||this.scene.add(this.sky.mesh),this.heat=e.biome==="desert"||e.biome==="volcan"?.7:0;for(let t=0;t<2;t++){let n=new tt(new ro(.52,.035,6,26),new Kn({color:16769162,transparent:!0}));n.rotation.x=Math.PI/2-.35,this.halo.push(n),this.scene.add(n),n.visible=!1}}async build(){let e=nm(this.q.dark?"grotte":this.q.biome);this.scene.add(await Gc(e),await Ma(e,e.props));for(let t of e.lights.filter(n=>n.z<14).slice(0,3)){let n=new Fi(t.c,t.i,t.r,1.6);n.position.set(t.x,t.y+1,t.z),this.scene.add(n)}this.scene.background=this.env.fog.color,this.hum[0]=await Ta(k.g.look),this.hum[0].group.position.set(9.3,1,17.2),Aa(this.hum[0],"n",!1,0),this.scene.add(this.hum[0].group),this.q.foe&&(this.hum[1]=await Ta(this.q.foe.look),this.hum[1].group.position.set(23.6,1,8.2),Aa(this.hum[1],"s",!1,0),this.scene.add(this.hum[1].group))}async put(e,t){this.sp[e]?.dispose();let n=await Zp(t.sp,e===0);return this.sc[e]=Math.min(1.14,.6+.2*Math.log2(1+nt[t.sp].taille*2.2))*(e?1:1.02),n.group.position.copy(Ar[e]),n.group.scale.setScalar(this.sc[e]),t.prisme&&(n.u.uHue.value=2.6),this.scene.add(n.group),this.sp[e]=n,this.fr[e]=-1,this.off[e].set(0,0,0),n}mid(e){return Ar[e].clone().add(new Jt(0,1.35*this.sc[e],.25)).add(this.off[e])}update(e){this.t+=e;let t=this.q.dark;this.env.set(Cb(this.phase),t?"ruines":this.q.biome,new Jt(16.5,1,12.5),t?{indoor:!0,dark:Math.min(.24,t)}:{}),t||(this.env.fog.near=30),this.sky.set((this.phase%4+4)%4),Gt.uPlayer.value.set(-99,0,0),Gt.uPScr.value.set(9,9,9),Gt.uWind.value=.9,Gt.uFade.value=0;for(let l of[0,1]){let c=this.sp[l];if(!c)continue;let u=nt[c.name]?.anim,h=l?0:128,d=u==="vol"||u==="flotte"?.28+Math.sin(this.t*2.4+l)*.1:0,f=this.off[l];c.group.position.set(Ar[l].x+f.x,Ar[l].y+f.y+d,Ar[l].z+f.z),c.shadow.position.y=.03-(d+f.y)/this.sc[l],c.frame((this.fr[l]>=0?6+this.fr[l]:Math.floor(this.t*6.5+l*2)%6)*128,h);let m=this.halo[l];m.visible=this.brk[l]>=0&&c.u.uDis.value<.3&&c.group.visible,m.position.copy(c.group.position).add(new Jt(0,2.95*this.sc[l]+Math.sin(this.t*2)*.05,.1)),m.rotation.z=this.t*.6,m.material.color.set(this.brk[l]?"#6a3a5a":"#ffe08a").multiplyScalar(this.brk[l]?1:1.7),this.brk[l]&&Math.random()<e*14&&this.ps.add({x:m.position.x,y:m.position.y,z:m.position.z,vx:0,vy:.2,vz:0,life:.7,size:.12,c:new _e("#ffe08a"),glow:1.5,orbit:{x:m.position.x,z:m.position.z,r:.7,w:6,a:Math.random()*6}})}Yc(this.ps,t?"grotte":this.q.biome,new Jt(16,1,13),this.env.dark,e),this.ps.update(e,.5),this.shake=Math.max(0,this.shake-e*2.4);let n=this.zoom,r=me.secousses?this.shake*.22:0,s=Math.sin(this.t*.25)*.35,a=this.base.clone().add(new Jt(s,Math.sin(this.t*.33)*.1,0)).lerp(this.zt.clone().add(new Jt(-.4,2.2,11)),n*.42),o=this.look.clone().lerp(this.zt,n*.55);this.cam.position.copy(a).add(new Jt((Math.random()-.5)*r,(Math.random()-.5)*r,0)),this.cam.lookAt(o),this.focus=a.distanceTo(o)}cine(e,t=260){let n=this.zoom;return e&&this.zt.copy(e),Et(t,r=>{this.zoom=n+((e?1:0)-n)*ji(r)})}dispose(){this.sp.forEach(e=>e?.dispose()),this.hum.forEach(e=>e?.dispose()),this.scene.traverse(e=>{e.isMesh&&!e.isInstancedMesh&&e.geometry.dispose()}),this.env.sun.shadow.map?.dispose()}},mm=Ci.map(i=>Yp[i]),Cb=i=>{i=(i%4+4)%4;let e=Math.floor(i),t=mm[e],n=mm[(e+1)%4]+(e===3?24:0);return(t+(n-t)*(i-e))%24};async function gm(i){let e=We.cur,t=xa();k.g.stats.combats++;let n=i.dark;vn(i.music??(i.foe?"rival":"combat")),fe("rencontre"),await Promise.all([Yn(1,700),zn("#ffffff",.6,300)]);let r=new nd(i);await r.build();let s=new nu({team:k.g.team,foes:i.foes,wild:i.wild,phase:xn(k.g.hour),dark:!!n,first:i.first,known:u=>(k.g.dex[u]?.pris??0)>0,foeName:i.foe?.nom,ai:i.foe?.ai,noflee:i.noflee,hasNeedle:Wt("aiguille"),foeNeedle:i.foe?.needle});r.phase=s.phase,Ao("");let a=new id(s,r,i),o=await r.put(0,s.b[0].c),l=await r.put(1,s.b[1].c);for(o.name=s.b[0].c.sp,l.name=s.b[1].c.sp,o.u.uDis.value=1,i.foe&&(l.u.uDis.value=1),r.zoom=1,r.zt.copy(r.mid(1)),$r(r),a.show(s.snap()),await Ln(0,420),i.foe?(i.foe.intro&&await Tt(i.foe.nom,i.foe.intro,i.foe.look),await a.appear(1,s.b[1].c)):(Zt(s.b[1].c.sp),a.msg(`Un ${Ke(s.b[1].c)} sauvage !`+(s.b[1].c.prisme?" Sa robe est prismatique !":"")),s.b[1].c.prisme&&r.fx.rise(r.mid(1),["#ff9ad0","#9affd0","#9ad0ff","#fff09a"],60),await a.hold(650)),fa(s.b[1].c.sp),a.cap(),await r.cine(null,420),await a.appear(0,s.b[0].c),i.first===0&&(a.msg("Tu le prends par surprise ! Son Nimbe est entam\xE9."),await a.hold(900)),i.first===1&&(a.msg("Il t\u2019a pris \xE0 revers !"),await a.hold(900));!s.over;){if(s.needSwitch()){let h=await Uo("Qui prend le relais ?",d=>d.pv>0,!0);await a.play(s.replace(h));continue}let u=await a.command();if(u==="needle+"||u==="needle-"){await a.play(s.turnNeedle(u==="needle+"?1:-1));continue}(u.k==="catch"||u.k==="item")&&Xi(u.id),await a.play(s.turn(u))}let c=s.over;c==="win"&&(vn("victoire"),i.foe?(r.zt.copy(r.hum[1].group.position).add(new Jt(0,1.2,0)),await r.cine(r.zt.clone(),400),i.foe.fin&&await Tt(i.foe.nom,i.foe.fin,i.foe.look)):await a.hold(500)),c==="lose"&&(a.msg("Tous tes Nimbes sont \xE0 bout de forces\u2026"),await a.hold(1500)),await Yn(2,420),a.el.remove(),r.dispose(),k.g.stats.bris+=a.bris;for(let u of k.g.team)(u.st==="ebloui"||u.st==="racines")&&(u.st=null,u.stN=0);if(c!=="lose"){for(let u of k.g.team)if(u.pv>0){let h=ha(u,{phase:s.ph,lieu:i.lieu});h&&Qe.creature[h]&&a.up.has(u.uid)&&await su(u,h)}}return $r(e),vn(t),{r:c,caught:s.caught}}var id=class{constructor(e,t,n){this.B=e;this.sc=t;this.q=n;this.el=y("div","lay cbt");this.inf=[y("div","inf me fr"),y("div","inf foe fr")];this.m=y("div","bmsg fr");this.cv=document.createElement("canvas");this.tot=y("div","c");this.ang=0;this.up=new Set;this.bris=0;this.el2=y("div","lay");let r=y("div","cad",this.cv);this.cv.className="px",this.cv.style.width="168px",this.el.append(this.inf[1],this.inf[0],r,Q(this.tot,{position:"absolute",left:"50%",top:"66px",width:"120px",marginLeft:"-60px",textShadow:"0 1px #0d0a1c,1px 0 #0d0a1c,-1px 0 #0d0a1c,0 -1px #0d0a1c"}),this.m,this.el2),Nt.append(this.el),this.ang=e.phase*Math.PI/2,this.m.style.display="none"}cap(){}hold(e){return new Promise(t=>{let n=performance.now(),r=()=>{let s=ti("ok")||ti("courir")?3:1;(performance.now()-n)*s>e||In("ok")?t():requestAnimationFrame(r)};r()})}msg(e){this.m.style.display=e?"":"none",this.m.textContent=e}show(e,t){this.cur=e;for(let n of[0,1]){if(t!==void 0&&t!==n)continue;let r=e.b[n],s=this.B.b[n].c.uid===r.uid?this.B.b[n].c:[...this.B.o.team,...this.B.o.foes].find(u=>u.uid===r.uid),a=this.inf[n],o=Zi(r.pv/r.max),l=a.querySelector(".bar i"),c=l?.style.width;if(Ot(a,y("div","row",y("span","g1",Ke(s)),k.g.dex[s.sp]?.pris&&n?y("span","gold","\u2022"):null,Co(r.st),y("span","gold","N."+s.lv)),o,n?y("div","row",tn(s).types.map(ii),y("span","g1"),this.B.o.wild?null:y("span","dim",this.B.o.foes.map(u=>u.pv>0?"\u25C6":"\u25C7").join("").replace(/◆/g,"\u2022").replace(/◇/g,"-"))):y("div","row",y("div","ecl",Array.from({length:Pa},(u,h)=>y("i",h<r.ecl?"on":""))),y("span","g1 r",`${r.pv}/${r.max}`)),n?null:Zi(s.lv>=vr?1:(s.xp-Ei(s.lv))/(Ei(s.lv+1)-Ei(s.lv)),!0),y("div","nim"+(r.bris?" brk":""),Array.from({length:r.nimMax},(u,h)=>y("i",!r.bris&&h>=r.nim?"off":"")))),c){let u=o.firstChild,h=u.style.width;u.style.width=c,u.offsetWidth,u.style.width=h}this.sc.brk[n]=r.bris?1:0}this.dial(e)}dial(e){let t=Ci.indexOf(e.phase);pm(this.cv,this.ang,e.left,t);let n=Object.values($t).filter(r=>r.phase===e.phase).map(r=>r.nom);Ot(this.tot,y("span","",Q(y("span","",Pi[e.phase]),{color:Er[e.phase]}),y("div","dim",n.join(" "))))}async phaseTo(e){let t=Ci.indexOf(e.phase),n=this.ang,r=this.sc.phase,s=t*Math.PI/2-n;s=Math.atan2(Math.sin(s),Math.cos(s))||0,Math.abs(Math.abs(s)-Math.PI)<.01&&(s=Math.PI),fe("cadran"),this.msg(`Le Cadran sonne : ${Pi[e.phase]}.`),await Et(900,a=>{this.ang=n+s*ji(a),this.sc.phase=r+s/(Math.PI/2)*ji(a),pm(this.cv,this.ang,0,a>.5?t:(t+4-Math.sign(s))%4)}),this.ang=t*Math.PI/2,this.sc.phase=t}float(e,t,n="",r=0){let s=Jr(this.sc.mid(e).add(new Jt(0,.5+r,0)),ni),a=y("div","dmg "+n,t);Q(a,{left:s.x+(Math.random()-.5)*16+"px",top:s.y+"px"}),this.el2.append(a),setTimeout(()=>a.remove(),1200)}async appear(e,t){this.msg(e?`${this.q.foe?.nom} appelle ${Ke(t)} !`:["\xC0 toi, ","En avant, ","Brille, "][Math.floor(Math.random()*3)]+Ke(t)+" !");let n=this.sc.mid(e),r=this.sc.sp[e];fe("lance"),this.sc.fx.glow(n,"#ffe8a0",60,700),this.sc.fx.ring(n.clone().setY(1.06),"#ffe28a",2.2,.2,420),await Ut(260),fe("aura"),this.sc.fx.burst(n,["#ffffff","#ffe28a",$t[nt[t.sp].types[0]].col],34,{v:4,size:.18}),await Et(420,s=>{r.u.uDis.value=1-s,r.flash("#fff6d0",1-s)}),r.u.uDis.value=0,r.flash("#fff",0),Zt(t.sp),await this.hold(320)}async play(e){let t=this.sc;for(let n=0;n<e.length;n++){let r=e[n];switch(r.t){case"msg":this.msg(r.m),this.show(r.s),await this.hold(720);break;case"move":await this.move(r.side,r.id,e,n);break;case"hit":r.done||await this.hit(r);break;case"miss":{this.show(r.s),this.float(r.side,"Rat\xE9","lbl");let s=t.off[r.side];fe("vent"),await Et(260,a=>{s.x=Math.sin(a*Math.PI)*(r.side?.8:-.8)});break}case"heal":this.show(r.s),this.float(r.side,"+"+r.n,"heal"),fe("soin"),t.fx.rise(t.mid(r.side),["#a8ffb0","#ffffff"],30),await this.hold(420);break;case"status":this.show(r.s),r.st&&(this.float(r.side,mr[r.st].nom,"lbl"),fe("baisse"),t.fx.burst(t.mid(r.side),[mr[r.st].col,"#ffffff"],24,{v:2.6}),await this.hold(260));break;case"dot":{this.show(r.s);let s=mr[r.st].col;if(t.fx.burst(t.mid(r.side),[s,"#ffffff"],18,{v:2,up:1.5}),r.dmg){this.float(r.side,""+r.dmg),fe("coup_faible");let a=t.sp[r.side];await Et(240,o=>a.flash(s,.7*(1-o))),this.msg(`${mr[r.st].nom} : ${Ke([...this.B.o.team,...this.B.o.foes].find(o=>o.uid===r.s.b[r.side].uid))} perd ${r.dmg} PV.`),await this.hold(520)}break}case"mod":this.show(r.s),this.float(r.side,`${Rb[r.st]} ${r.n>0?"+":""}${r.n}`,"lbl"),fe(r.n>0?"hausse":"baisse"),t.fx.rise(t.mid(r.side),r.n>0?["#ffd86a","#ffffff"]:["#7a8af0","#4a4a8a"],24,{v:r.n>0?1.4:.5}),await this.hold(420);break;case"nimbe":this.show(r.s),r.n<0&&(fe("bat"),t.fx.burst(t.halo[r.side].position,["#ffe08a","#ffffff"],12,{v:3,size:.13}),await this.hold(200));break;case"break":{t.brk[r.side]=1,this.show(r.s),fe("brise"),r.side&&this.bris++,We.slow=.25,zn("#ffffff",.7,380),t.shake=1;let s=t.halo[r.side].position.clone();t.fx.burst(s,["#ffffff","#ffe08a","#ff9ac0"],60,{v:9,g:5,size:.24,life:1.1,glow:2.4}),t.fx.ring(s,"#ffe08a",.4,3.4,600,!1),this.float(r.side,"NIMBE BRIS\xC9","crit",.5),await Ut(520),We.slow=1,await Ut(260);break}case"phase":await this.phaseTo(r.s),this.show(r.s),await this.hold(260);break;case"faint":{this.show(r.s);let s=t.sp[r.side],a=this.B.o[r.side?"foes":"team"].find(o=>o.uid===r.s.b[r.side].uid);Zt(a.sp,.62),fe("ko"),t.fx.rise(t.mid(r.side),["#ffe8a0","#ffffff","#c8a8ff"],44,{v:1.3}),await Et(750,o=>{s.u.uDis.value=o,s.flash("#fff0c0",o*.8),t.off[r.side].y=-o*.35}),s.group.visible=!1;break}case"out":{let s=t.sp[r.side];fe("aspire"),await Et(320,a=>{s.u.uDis.value=a,s.flash("#fff6d0",a)}),s.group.visible=!1;break}case"in":{let s=await t.put(r.side,r.c);s.name=r.c.sp,s.u.uDis.value=1,r.side&&fa(r.c.sp),this.show(r.s),await this.appear(r.side,r.c);break}case"guard":this.show(r.s);break;case"focus":this.show(r.s),fe("garde"),t.fx.rise(t.mid(r.side),["#7ae0ff","#ffffff","#ffe08a"],46),t.fx.ring(t.mid(r.side),"#7ae0ff",1.8,.3,460,!1),this.float(r.side,"+3 \xC9clat","lbl"),await this.hold(380);break;case"item":fe("objet"),await this.hold(200);break;case"catch":await this.capture(r);break;case"xp":await this.xp(r);break;case"end":this.show(r.s);break}}this.msg("")}async move(e,t,n,r){let s=this.sc,a=At[t],o=1-e,l=n[r],c=this.B.b[e].c;this.show(l.s,e),this.msg(`${this.B.b[e].c.uid===l.s.b[e].uid?Ke(c):""} : ${a.nom} !`);let u=n.slice(r+1).filter(S=>S.t==="hit"&&S.side===o),h=n[r+1],d=s.off[e],f=Ar[o].clone().sub(Ar[e]),m=s.sp[e],v=h?.t==="miss";a.pow>=90&&await s.cine(s.mid(e),240),s.fr[e]=0,s.fx.rise(s.mid(e),[$t[a.type].col,"#ffffff"],14),await Et(200,S=>{d.x=-f.x*.05*ji(S)}),this.B.exalt(a.type)>0&&a.pow&&this.float(e,"Heure exalt\xE9e","lbl",.8),s.fr[e]=1;let g=a.cat==="phy"&&!["feuille","roche","racine"].includes(a.fx)&&!v,p=g?.74:.12;if(g&&fe("lance"),await Et(g?190:130,S=>{d.x=f.x*(-.05+(p+.05)*Zr(S)),d.z=f.z*p*Zr(S),d.y=g?Math.sin(S*Math.PI)*.5:0}),s.fr[e]=2,a.pow>=90&&s.cine(s.mid(o),200),v)await Ut(160);else{let S=0,b=()=>{let R=u[S++];R&&(R.done=1,this.hit(R))},M=!a.pow;for(await s.fx.play(a.fx,s.mid(e),M&&["aura","garde","soin"].includes(a.fx)?s.mid(e):s.mid(o),a.type,a.pow,a.pow?b:()=>{});S<u.length&&a.eff.some(R=>R.k==="multi");)fe("coup"),b(),s.fx.burst(s.mid(o),[$t[a.type].col,"#fff"],12),await Ut(170)}await Et(200,S=>{let b=1-ji(S);d.x=f.x*p*b,d.z=f.z*p*b,d.y=0}),s.fr[e]=-1,a.pow>=90?await s.cine(null,260):await this.hold(140)}async hit(e){let t=this.sc,n=t.sp[e.side],r=t.off[e.side],s=e.side?1:-1;this.show(e.s),this.float(e.side,""+e.dmg,e.crit||e.eff>1.1?"crit":""),e.crit&&this.float(e.side,"Critique !","lbl",.7),fe(e.eff>1.1||e.crit?"coup_fort":e.eff<.9?"coup_faible":"coup"),t.shake=Math.max(t.shake,e.eff>1.1||e.crit?.85:.4),this.inf[e.side].classList.remove("shake"),this.inf[e.side].offsetWidth,this.inf[e.side].classList.add("shake"),(e.crit||e.eff>1.1)&&(We.slow=.15,setTimeout(()=>{We.slow=1},90)),await Et(300,a=>{n.flash(a<.3?"#ffffff":"#ff6a5a",a<.3?.95:.55*(1-a)),r.x=s*Math.sin(a*Math.PI)*.45+(1-a)*Math.sin(a*60)*.1}),n.flash("#fff",0),r.x=0}async capture(e){let t=this.sc,n=t.sp[1],r=t.mid(1),s=await Ac(Qe.icons),a=document.createElement("canvas");a.width=a.height=24,a.getContext("2d").drawImage(s,-24*Qe.meta.icons.indexOf(e.id),0);let o=new tt(new mn(1.05,1.05),new Kn({map:Oh(a),alphaTest:.5,side:Yt}));t.scene.add(o);let l=t.hum[0].group.position.clone().add(new Jt(.4,1.2,0)),c=Ar[1].clone().add(new Jt(-.1,.55,1));this.msg(`Tu l\xE8ves ta ${Oe[e.id].nom}\u2026`),fe("lance"),t.hum[0].group.position.z-=.25,await Et(560,m=>{o.position.lerpVectors(l,r.clone().add(new Jt(-1.1,.5,.6)),m),o.position.y+=Math.sin(m*Math.PI)*1.9,o.rotation.z=-m*12.56,Math.random()<.7&&t.ps.add({x:o.position.x,y:o.position.y,z:o.position.z,vx:0,vy:0,vz:0,life:.4,size:.14,c:new _e(Oe[e.id].col),glow:1.6})}),o.rotation.z=0,fe("aspire"),t.fx.glow(r,"#fff0b0",120,900),zn("#fff8d8",.35,260),await t.cine(r,200);let u=o.position.clone(),h=t.sc[1];await Et(620,m=>{if(n.flash("#fff6d0",Math.min(1,m*2)),n.group.scale.setScalar(h*(1-m*.92)),t.off[1].lerpVectors(new Jt,u.clone().sub(Ar[1]),ji(m)),n.u.uDis.value=Math.max(0,m-.75)*4,Math.random()<.9){let v=Math.random()*6.28;t.ps.add({x:u.x+Math.cos(v)*1.6,y:u.y+Math.sin(v)*1.6,z:u.z,vx:-Math.cos(v)*4.5,vy:-Math.sin(v)*4.5,vz:0,life:.34,size:.13,c:new _e("#ffe8a0"),glow:2})}}),n.group.visible=!1,await Et(340,m=>{o.position.lerpVectors(u,c,m*m)}),fe("bat");let d=t.fx.light;d.color.set(Oe[e.id].col),d.position.copy(c).add(new Jt(0,.3,.8));let f=Math.min(3,e.ok?3:e.shakes+0);for(let m=0;m<f;m++)await Ut(380),fe("bat"),d.intensity=26,await Et(420,v=>{o.rotation.z=Math.sin(v*12.56)*.38*(1-v),d.intensity=26*(1-v)}),t.fx.burst(c,["#ffe8a0",Oe[e.id].col],8,{v:1.6,size:.1});if(await Ut(420),e.ok){fe("capture"),vn("victoire"),t.fx.glow(c,"#fff0b0",110,1400),t.fx.ring(c,"#ffe28a",.3,2.6,700,!1);for(let m=0;m<3;m++)t.fx.burst(c,["#ffffff","#ffe28a",Oe[e.id].col,"#ffb0d0"],34,{v:6,g:5,size:.18,life:1.2}),await Ut(150);this.msg(`${Ke(this.B.b[1].c)} a choisi ta lanterne !`),k.g.stats.captures++,await this.hold(1500)}else{fe("echappe"),t.fx.burst(c,["#ffffff",Oe[e.id].col,"#8ad8ff"],40,{v:7,g:8,size:.16}),n.group.visible=!0;let m=t.off[1].clone();await Et(300,v=>{n.u.uDis.value=0,n.flash("#fff6d0",1-v),n.group.scale.setScalar(h*(.1+.9*Zr(v))),t.off[1].copy(m).multiplyScalar(1-v)}),n.flash("#fff",0),t.off[1].set(0,0,0),Zt(this.B.b[1].c.sp),await t.cine(null,200)}e.ok&&t.cine(null,300),o.removeFromParent(),t.hum[0].group.position.z+=.25,this.show(e.s)}async xp(e){let t=e.c.uid===this.B.b[0].c.uid;t&&(this.msg(`${Ke(e.c)} gagne ${e.n} points d\u2019exp\xE9rience.`),fe("xp"),this.show(e.s),await this.hold(600));for(let n of e.ups){this.up.add(e.c.uid),fe("niveau"),t&&this.sc.fx.rise(this.sc.mid(0),["#ffe28a","#ffffff","#ffb04a"],60,{v:1.8});let r=y("div","fr",y("div","row",Ji(e.c.sp,.5,e.c),y("div","",Ke(e.c),y("div","gold","Niveau "+n.lv))),y("div","kv",Rs.map((s,a)=>[y("span","dim",s),y("span","r wh","+"+n.gains[a])])));Q(r,{position:"absolute",left:"50%",top:"96px",marginLeft:"-64px",width:"128px"}),this.el2.append(r),this.msg(`${Ke(e.c)} atteint le niveau ${n.lv} !`),await this.hold(1500),r.remove(),await No(e.c,n.learn)}}command(){let e=this.B,t=e.b[0],n=e.b[1];this.show(e.snap());let r=(s,...a)=>{this.m.style.display="",Ot(this.m,s,...a)};return new Promise(s=>{let a,o=f=>{at(a),this.show(e.snap()),this.msg(""),s(f)},l=f=>{this.inf[0].querySelectorAll(".ecl i").forEach((m,v)=>m.classList.toggle("use",v<t.ecl&&v>=t.ecl-f))},c=t.c.moves.map(f=>{let m=At[f],v=e.costOf(m),g=v>t.ecl,p=e.exalt(m.type),S=ga(m.type,tn(n.c).types),b=k.g.dex[n.c.sp]?.vu>1||k.g.dex[n.c.sp]?.pris,M=y("div","bt",y("div","row",y("span","g1",m.nom),p>0&&m.pow?y("span","gold","+"):p<0&&m.pow?y("span","dim","-"):null),y("div","row",ii(m.type),y("span","g1"),Q(y("span","",v?v+" \xE9.":"libre"),{color:g?"#ff8a7a":p>0?"#ffe28a":"#8ae0ff"})));return Q(M,{width:"116px"}),g&&M.classList.add("off"),Xn(M,g?()=>{}:()=>o({k:"move",id:f}),()=>{l(v),r(y("div","row",y("span","gold g1",m.nom),m.pow?`Puiss. ${m.pow} \xB7 `:"",{phy:"Physique",spe:"Sp\xE9ciale",sta:"Soutien"}[m.cat],b&&m.pow&&S!==1?Q(y("span","",S>1?" \xB7 Efficace":" \xB7 R\xE9sist\xE9"),{color:S>1?"#8af09a":"#ff9a8a"}):null),y("div","",m.desc))})}),u=(f,m,v,g=!1)=>Q(yt(f,m,{off:g,focus:()=>{l(0),r(y("div","gold",f),y("div","",v))},cls:"c"}),{padding:"0 1px"}),h=y("div","cmd fr");h.append(Q(y("div","",c),{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1px"}),Q(y("div","",u("Souffle",()=>o({k:"focus"}),"Se recueillir : +3 \xC9clat, +1 Nimbe, d\xE9g\xE2ts r\xE9duits ce tour."),u("Sac",async()=>{d(!0);let f=await lm(this.q.wild&&!this.q.nocatch?["lanternes","soins"]:["soins"],!0,v=>{let g=tu(n.c,v,{phase:e.ph,tour:e.tour,connu:(k.g.dex[n.c.sp]?.pris??0)>0,brise:n.bris>0,dark:!!e.o.dark});return"Chances d\u2019accueil : "+(g>=1?"certaines":g>.6?"excellentes":g>.35?"bonnes":g>.15?"moyennes":g>.05?"faibles":"infimes")+` (${Math.round(g*100)} %)`});if(d(!1),!f)return;if(Oe[f].cat==="lanternes")return o({k:"catch",id:f});d(!0);let m=await Uo(Oe[f].nom,v=>Oe[f].revive?v.pv<=0:v.pv>0&&(Oe[f].cure?!!v.st:v.pv<kt(v)));d(!1),m!==null&&o({k:"item",id:f,i:m})},"Lanternes pour accueillir un Nimbe, rem\xE8des pour les tiens."),u("Relais",async()=>{d(!0);let f=await Uo("Relayer",m=>m.pv>0&&m.uid!==t.c.uid);d(!1),f!==null&&o({k:"switch",i:f})},e.canSwitch()?"Changer de Nimbe (prend le tour).":"Impossible : les racines retiennent ton Nimbe !",!e.canSwitch()),Wt("aiguille")?u("Aiguille",async()=>{let f=document.createElement("div"),m=await this.needle();m&&o(m)},e.needle?"Tourner l\u2019heure d\u2019un cran, une fois par combat. Ne prend pas le tour.":"D\xE9j\xE0 utilis\xE9e dans ce combat.",!e.needle):null,u("Fuir",()=>o({k:"flee"}),this.q.wild&&!this.q.noflee?`S\u2019\xE9clipser (${Math.round(e.fleeChance()*100)} % de r\xE9ussite).`:"On ne fuit pas ce combat.",!this.q.wild||!!this.q.noflee)),{display:"flex",gap:"1px",justifyContent:"space-between"}));let d=f=>{h.style.visibility=f?"hidden":"",this.el.style.visibility=f?"hidden":""};a=St(y("div","lay",h),{first:c.find(f=>f.mv===this.last&&!f.classList.contains("off"))??c.find(f=>!f.classList.contains("off"))??h.querySelectorAll(".nav")[c.length]})})}needle(){let e=this.B;return new Promise(t=>{let n=o=>Ci[(e.phase+o+4)%4],r=o=>Object.values($t).filter(l=>l.phase===o).map(l=>l.nom).join(", "),s=o=>{at(a),t(o)},a=St(y("div","lay",Q(y("div","fr col",y("div","gold c","Tourner l\u2019Aiguille"),yt(["Avancer : ",Q(y("span","",Pi[n(1)]),{color:Er[n(1)]}),y("span","dim","  "+r(n(1)))],()=>s("needle+")),yt(["Reculer : ",Q(y("span","",Pi[n(-1)]),{color:Er[n(-1)]}),y("span","dim","  "+r(n(-1)))],()=>s("needle-"))),{position:"absolute",left:"50%",top:"92px",width:"236px",marginLeft:"-118px",paddingLeft:"12px"})),{cancel:()=>s(null)})})}};kn();pi();ei();var uu={},Mn=(i,e,t,n,r,s,a,o,l={})=>{uu[i]={nom:e,look:t,team:n.split(" ").map(c=>{let[u,h]=c.split(":");return[u,+h]}),ai:1,or:r,intro:s,fin:a,apres:o,...l}};Mn("pl1","Tom, apprenti","enfant_a","Grignotin:4",80,"Mon Grignotin a mang\xE9 trois lanternes ce matin. Il est en pleine forme !","Il dig\xE9rait encore, \xE7a ne compte pas.","Observe le Cadran, en haut : quand l\u2019heure pla\xEEt \xE0 ton Nimbe, il frappe plus fort.");Mn("pl2","Odile, promeneuse","enfant_b","Plumiau:5 Chenillume:5",120,"Le vent se l\xE8ve ! C\u2019est l\u2019heure des plumes.","Le vent est retomb\xE9\u2026","Brise le Nimbe d\u2019une cr\xE9ature, l\u2019anneau au-dessus de sa t\xEAte : elle sera sonn\xE9e et bien plus facile \xE0 accueillir.");Mn("pl3","Hector, meunier","fermier","Marcaillou:6 Grignotin:6",160,"Je mouds du grain, et parfois des Veilleurs trop press\xE9s.","Bien moulu !","Si tu n\u2019as plus d\u2019\xC9clat, souffle un tour. M\xEAme le moulin s\u2019arr\xEAte entre deux vents.");Mn("ve1","Aline, apicultrice en herbe","enfant_b","Abeillon:7 Abeillon:7",180,"Mes abeilles t\u2019ont rep\xE9r\xE9 !","Elles sont vex\xE9es, maintenant.","Abeillon reconna\xEEt les gens qui sentent la rose. Toi, tu sens l\u2019herbe.");Mn("ve2","R\xE9mi, cueilleur","fermier","Chenillume:7 Plumiau:8 Grignotin:8",220,"Une pomme si tu gagnes. Un trognon sinon.","La voil\xE0, ta pomme\u2026 Tiens, plus que le trognon.","Les Hiboulette dorment le jour dans les vieux troncs. Reviens \xE0 la nuit.");Mn("et1","\xC9teigneur Brun","eteigneur","Suiechat:7 Louvio:7",260,"Les abeilles font trop de lumi\xE8re. Ordre de Noctar : on \xE9teint les ruches.","Tch. La nuit viendra quand m\xEAme.","Laisse-moi, je r\xE9fl\xE9chis \xE0 ma vie.",{music:"rival"});Mn("et2","\xC9teigneuse Vesper","eteigneur","Loirgueil:8 Suiechat:8",300,"Une lanterne ? Comme c\u2019est\u2026 vieillot.","Noctar saura ton nom.","Une nuit sans fin, tu imagines ? Plus de r\xE9veils.",{music:"rival"});Mn("fo1","Basil, \xE9claireur","enfant_a","Champidou:9 Plumiau:10",260,"Pas de bruit\u2026 Trop tard, tu as march\xE9 sur une branche.","M\xEAme la for\xEAt a ri.","Champidou d\xE9teste la Braise et adore la pluie. Comme tout le monde, en somme.");Mn("fo2","Morgane, cueilleuse","sorciere","Coquiluit:10 Champidou:11",300,"Je cherche des champignons bleus. Et des Veilleurs perdus.","Va donc, le sentier t\u2019aime bien.","Trois lueurs, un tournant, trois lueurs : la clairi\xE8re est toute proche.");Mn("fo3","Lo\xEFc, p\xEAcheur du ruisseau","pecheur","T\xEAtarseau:11 T\xEAtarseau:12",320,"Mon T\xEAtarseau a encore pris l\u2019eau. Il en est tr\xE8s fier.","Seau perc\xE9 !","Le Nimbe d\u2019un T\xEAtarseau est fragile : frappe deux fois avec de la S\xE8ve.");Mn("fo4","Ronan, garde-chasse","montagnard","Louvio:12 Hiboulette:13",380,"La nuit, cette for\xEAt est \xE0 eux. Le jour, elle est \xE0 moi.","Bon. Elle est \xE0 toi, alors.","Un Louvio qui grandit sous la lune devient magnifique. Patience.");Mn("et3","\xC9teigneur Suif","eteigneur","Suiechat:12 Chuchauve:13",420,"La Gardienne est occup\xE9e. Elle regarde son arbre s\u2019\xE9teindre.","Elle\u2026 elle le rallumera, c\u2019est \xE7a ?","\u2026",{music:"rival"});Mn("g_seve","Ysaure, Gardienne de S\xE8ve","g_seve","Champidou:14 Cocolampe:14 Mousselin:16",1500,"Tout ce qui pousse prend son temps. Montre-moi que tu sais prendre le tien.","Tu pousses droit, petite graine.","La S\xE8ve s\u2019exalte \xE0 l\u2019aube. Moi aussi, d\u2019ailleurs.",{music:"gardien",ai:2,needle:!0,biome:"foret"});Mn("sa2","Sacha","rival","Girouaile:15 Loirgueil:15 @:16",700,"Une Lame de s\xE8ve ? Ysaure m\u2019a dit de repasser \xAB quand j\u2019aurais appris \xE0 \xE9couter \xBB. On compare ?","D\u2019accord, d\u2019accord. J\u2019\xE9coute, maintenant.","Je passe par la grotte. Ne te perds pas dans l\u2019\xE9cho !",{music:"rival",ai:1});Mn("gr1","Gontran, mineur","mineur","Taupignon:14 Marcaillou:15",440,"\xC9cho ? \xC9cho ? Ah non, c\u2019est quelqu\u2019un.","Quelqu\u2019un\u2026 elqu\u2019un\u2026 un\u2026","Les cristaux de Quartzille chantent la nuit. En do.");Mn("gr2","Pim, chercheur d\u2019\xE9chos","enfant_a","Chuchauve:14 Chuchauve:14 Quartzille:14",460,"J\u2019ai cri\xE9 mon pr\xE9nom hier. Il n\u2019est toujours pas revenu.","Oh ! Le voil\xE0 ! \xAB Pim ! \xBB","De l\u2019autre c\xF4t\xE9 du lac, il y a un \xEElot. Il faudrait savoir marcher sur l\u2019eau\u2026");Mn("et4","\xC9teigneuse Suie","eteigneur","Loirgueil:16 Murmurion:17",600,"Fin du chemin. Noctar veut le silence dans les Cr\xEAtes.","Tu fais beaucoup trop de lumi\xE8re\u2026","Va. Le froid l\xE0-haut fera le reste.",{music:"rival"});di();Mr();var Da={},Fo=i=>Object.assign(Da,i);Wr();Si();Cn();function Pb(i){let e={Mousselin:"Tisonnet",Tisonnet:"Lotlune",Lotlune:"Mousselin"}[k.g.flags.starter]??"Tisonnet";for(let t;(t=nt[e].evo[0])&&i>=(t.c.lv??99);)e=t.to;return e}var hu=class{constructor(){this.quit=()=>{};this.say=Tt;this.ask=Ia;this.choose=Qr;this.confirm=Ii;this.wait=Ut;this.shop=fm;this.has=Wt;this.flag=nn;this.music=vn;this.sound=fe;this.cond=Xr;this.nameBox=La;this.w=new eu(this)}talk(e,t,...n){return n.reduce((r,s)=>r.then(()=>Tt(t,s,e?.d.look)),Promise.resolve())}set(e,t=1){k.g.flags[e]=t}q(e){return k.g.quests[e]??0}async quest(e,t){let n=jc[e],r=k.g.quests[e]??0;t<=r||(k.g.quests[e]=t,fe("quete"),t>n.pas.length?(Rt("Qu\xEAte achev\xE9e : "+n.nom),k.g.suivi===e&&(k.g.suivi=void 0)):Rt(r===0?"Nouvelle qu\xEAte : "+n.nom:"Journal mis \xE0 jour"),await this.w.refreshNpcs())}async give(e,t=1,n){let r=Oe[e];da(e,t),fe(r.cat==="cles"?"sceau":r.prix>=300?"objet_rare":"objet"),Rt(fi(e),`${r.nom}${t>1?" \xD7"+t:""}`),await Tt(null,n??`Tu obtiens : ${r.nom}${t>1?" \xD7"+t:""}. ${r.cat==="cles"?r.desc:""}`.trim())}gold(e){k.g.or+=e,fe("objet"),Rt(`+${e} \xE9clats`)}async seal(e){let t=xa();vn("victoire");let n=y("div","full c",Q(y("div",""),{position:"absolute",left:"50%",top:"40%",width:"280px",height:"280px",margin:"-140px 0 0 -140px",background:"radial-gradient(circle,#ffe28a55,#ffe28a00 65%)"}),Q(y("div","",fi(e,5)),{position:"absolute",left:"50%",top:"40%",margin:"-60px 0 0 -60px"}),Q(y("div","big gold",Oe[e].nom),{position:"absolute",left:"0",right:"0",top:"66%"}),Q(y("div","",Oe[e].desc),{position:"absolute",left:"0",right:"0",top:"74%"}));Nt.append(n),da(e),fe("sceau"),zn("#fff0b0",.8,600),n.children[1].animate([{transform:"scale(.1) rotate(-180deg)"},{transform:"scale(1.15)"},{transform:"none"}],{duration:900,easing:"ease-out"}),await Ut(700),await Tt(null,`Tu re\xE7ois le Sceau : ${Oe[e].nom}.`),n.remove(),vn(t)}async join(e,t){let n=y("div","lay",Q(On(e.sp,1,{prisme:e.prisme}),{position:"absolute",left:"50%",top:"70px",marginLeft:"-64px"}));Nt.append(n),Zt(e.sp),fe("capture"),e.lieu||(e.lieu=this.w.m.name),await Tt(null,t??`${e.sp} se joint \xE0 toi !`);let r=lp(e);if(await Ii(`Donner un surnom \xE0 ${e.sp} ?`)){let s=await La("Surnom",e.sp,12);s&&s.trim()&&s.trim()!==e.sp&&(e.surnom=s.trim())}n.remove(),r||await Tt(null,`Ton \xE9quipe est compl\xE8te : ${Ke(e)} rejoint le Phare.`),await this.w.setFollower()}async fade(e){await Yn(2,350),await e(),await Ln(2,350)}async heal(){pa(),fe("soin");let e=this.w.p;for(let t=0;t<50;t++)this.w.ps.add({x:e.x,y:e.y+Math.random()*.4,z:e.z,vx:0,vy:1+Math.random()*2,vz:0,life:1+Math.random()*.6,size:.1,c:new _e(["#9ff0ff","#ffffff","#ffe8a0"][t%3]),glow:2,orbit:{x:e.x,z:e.z,r:.5+Math.random()*.8,w:3,a:Math.random()*6.28}});await Ut(700)}async look(e,t=0,n=700){this.w.lookAt=e===null?null:{x:e,z:t},await Ut(n)}npc(e){return this.w.npc(e)}async walk(e,t,n,r=3){let s=this.npc(e);s&&await this.w.walkTo(s,t,n,r)}face(e,t){let n=this.npc(e);n?n.dir=t:this.w.p.dir=t}async tp(e,t,n,r="s"){await this.w.load(e,t,n,r),this.w.m.indoor||Yi("auto")}async fight(e){this.w.hud.show(!1);let t=this.w.m,n=await gm({biome:t.indoor&&!t.dark?"ruines":t.biome,dark:t.dark,lieu:t.id,...e});if(n.r==="lose"&&!e.perdable)return await this.lost(),n;if(n.caught){let r=n.caught;r.lieu=t.name;let s=!k.g.dex[r.sp]?.pris;We.post.final.uniforms.wipe.value=0,this.w.enter(),s&&await Tt(null,`${r.sp} : ${nt[r.sp].desc}`,"*"+r.sp),await this.join(r,`${r.sp} t\u2019accompagne d\xE9sormais.`)}return this.w.enter(),await Ln(0,450),n}async battle(e,t){let n="sp"in e?e:e.c,r=await this.fight({foes:[n],wild:!0,first:t});r.r!=="lose"&&this.w.wilds.filter(s=>Math.hypot(s.x-this.w.p.x,s.z-this.w.p.z)<3).forEach(s=>this.w.rmWild(s)),this.w.safe=2,r.caught&&!nn("premiere_capture")&&(this.set("premiere_capture"),this.q("cadran")===2&&await this.quest("cadran",3))}async lost(){let e=k.g.beacon,t=Math.floor(k.g.or*.1);k.g.or-=t,pa(),await this.w.load(e.map,e.x,e.z,"s"),this.w.enter(),await Ln(2,900),await Tt(null,`La lumi\xE8re d\u2019une Veilleuse t\u2019a ramen\xE9 en lieu s\xFBr.${t?` Tu as perdu ${t} \xE9clats en chemin.`:""}`)}async duel(e,t){let n=uu[e];return k.g.team.some(s=>s.pv>0)?(await this.fight({foes:n.team.map(([s,a])=>xr(s==="@"?Pb(a):s,a,{prisme:!1,iv:[18,18,18,18,18,18]})),wild:!1,foe:{nom:n.nom,look:t??n.look,ai:n.ai,intro:n.intro,fin:n.fin,needle:n.needle},music:n.music??"combat",...n.biome?{biome:n.biome}:{}})).r!=="win"?!1:(k.g.flags["t_"+e]=1,this.gold(n.or),n.don&&await this.give(...n.don),await this.w.refreshNpcs(),!0):(await Tt(n.nom,"Reviens quand un Nimbe pourra t\u2019accompagner.",n.look),!1)}async trainer(e){let t=e.d.trainer;if(nn("t_"+t))return this.talkAfter(e);await this.duel(t)&&e.d.talk&&Da[e.d.talk]&&await Da[e.d.talk](this,e)}async talkAfter(e){let t=uu[e.d.trainer];await Tt(t.nom,t.apres,t.look)}async run(e,t){if(e.startsWith("msg:"))return Tt(null,e.slice(4));let[n,r,s,a]=e.split(":");if(n==="objet")return this.give(r,+s,`Tu trouves : ${Oe[r].nom}${+s>1?" \xD7"+s:""} !`);if(n==="obstacle")return this.obstacle(r,s);if(n==="veilleuse")return this.beacon(r,+s,+a);if(t?.d.trainer&&nn("t_"+t.d.trainer)&&!Da[e])return this.talkAfter(t);let o=Da[e];if(!o){console.error("Script manquant : "+e);return}await o(this,t)}async obstacle(e,t){let n={ronces:"sceau_seve",rocher_fele:"sceau_roche",feu:"sceau_braise"}[t],r={ronces:"Un mur de ronces. Les tiges se resserrent quand on approche.",rocher_fele:"Un rocher fendu de part en part. Un bon coup de poing suffirait\u2026 si l\u2019on avait un poing de pierre.",feu:"Un feu qui ne s\u2019\xE9teint pas. M\xEAme la pluie l\u2019\xE9vite."}[t];if(!Wt(n))return Tt(null,r);fe({ronces:"ronces",rocher_fele:"explose",feu:"eteint"}[t]),await this.w.clearObst(e),await Ut(400)}async beacon(e,t,n){!nn("v_"+e)&&(this.set("v_"+e),fe("objet_rare"),await Tt(null,"La Veilleuse s\u2019\xE9veille \xE0 ton approche. Sa lumi\xE8re te reconna\xEEtra partout.")),k.g.beacon={map:this.w.m.id,x:t,z:n},await this.heal();let s=await Ia(null,"Tes Nimbes ont repris des forces.",[["Continuer",""],["Ouvrir le Phare","p"],["Voyager","v"],["Attendre une autre heure","h"],["Sauvegarder","s"]],void 0,"");if(s==="p"&&(await cm(),await this.w.setFollower()),s==="s"&&(Yi("1"),fe("sauve"),Rt("Partie sauvegard\xE9e (emplacement 1).")),s==="h"){let a=await Qr([["L\u2019aube",5.5],["Le z\xE9nith",11],["Le cr\xE9puscule",17.6],["La nuit",22],["Rester",-1]],-1);a>=0&&await this.fade(async()=>{a<=k.g.hour&&k.g.day++,k.g.hour=a,this.w.clearWilds(),this.w.setAmb(),await Ut(300)})}if(s==="v"){let a="";await cu(o=>a=o),a&&await this.travel(a)}Yi("auto")}async travel(e){let t=Object.keys(k.g.flags).includes("vm_"+e)?k.g.flags["vm_"+e]:e,n=_a(t),r=n.beacons.find(s=>s.id===e);fe("aura"),await Yn(1,600,"#e8fbff"),await this.tp(t,r.x,r.z+1.3,"s"),await Ln(1,600),We.post.final.uniforms.wcol.value.set("#0d0a1c"),this.w.hud.place(this.w.m)}menu(){nn("jeu")&&this.w.exec(async()=>{await dm(()=>this.quit(),async()=>{await this.enterLoaded()}),await this.w.setHero()})}map(){nn("jeu")&&this.w.exec(()=>cu())}async enterLoaded(){We.post.final.uniforms.wipe.value=1;let e=k.g;await this.w.load(e.map,e.x,e.z,e.dir),this.w.enter(),await Ln(0,500)}};kn();ei();pi();Si();di();var vm="Ma\xEBlle Orso",Na="Sacha";function Ib(){return new Promise(i=>{let e=["Mousselin","Tisonnet","Lotlune"],t=y("div","fr c"),n=St(y("div","full",Q(y("div","c big gold","Lequel t\u2019a reconnu ?"),{position:"absolute",left:"0",right:"0",top:"26px"}),Q(y("div","row",e.map(r=>{let s=On(r,1.25),a=Q(y("div","nocur",Q(y("div",""),{position:"absolute",left:"10px",right:"10px",bottom:"6px",height:"22px",borderRadius:"50%",background:"radial-gradient(#ffe28a66,#ffe28a00 70%)"}),s),{position:"relative",width:"170px",padding:"0 5px",cursor:"pointer",transition:"transform .15s"});return Xn(a,()=>{at(n),i(r)},()=>{Zt(r),[...a.parentElement.children].forEach(o=>{o.style.transform=o===a?"translateY(-6px) scale(1.08)":"scale(.9)",o.style.filter=o===a?"":"brightness(.55)"}),t.replaceChildren(y("div","row",y("span","big gold g1",r),nt[r].types.map(ii)),y("div","",nt[r].desc))})})),{position:"absolute",left:"50%",top:"60px",marginLeft:"-262px",width:"524px"}),Q(t,{position:"absolute",left:"50%",bottom:"18px",width:"420px",marginLeft:"-210px",height:"78px"})),{})})}var Lb=()=>({Mousselin:"Tisonnet",Tisonnet:"Lotlune",Lotlune:"Mousselin"})[k.g.flags.starter];Fo({async reveil(i){k.g.flags.jeu=1,await i.wait(500),await i.say(null,"\u2026"),await i.say("Une voix",`${k.g.nom} ? Debout, petite lanterne. L\u2019aube tra\xEEne, encore.`,"mere"),await i.say("Ta m\xE8re","Trois matins qu\u2019elle arrive en retard. L\u2019Archiviste dit que le Grand Cadran se fend.","mere"),await i.say("Ta m\xE8re","Elle t\u2019attend \xE0 l\u2019Observatoire, tout en haut du village. Prends l\u2019escalier au nord de la place. Et mange quelque chose !","mere"),await i.quest("cadran",1),await i.give("baie",3)},async mere(i,e){if(!k.g.flags.starter)return i.talk(e,"Ta m\xE8re","L\u2019Observatoire est au nord de la place, en haut de l\u2019escalier. On voit sa coupole violette de partout.");await i.talk(e,"Ta m\xE8re",k.g.flags.fin?"Tu as rendu le matin \xE0 tout le monde. Et tu n\u2019as toujours pas rang\xE9 ta chambre.":"Repose-toi un peu. Tes Nimbes aussi ont l\u2019air fatigu\xE9s."),pa(),await i.heal()},async archiviste(i,e){let t=i.q("cadran"),n=(...a)=>i.talk(e,vm,...a);if(!k.g.flags.starter){await n(`${k.g.nom} ! Entre, entre. Attention au t\xE9lescope.`,"Tu sais ce que tout le monde sait : le Grand Cadran r\xE8gle nos heures. L\u2019aube, le z\xE9nith, le cr\xE9puscule, la nuit.","Autour de chaque heure tournent des cr\xE9atures de lumi\xE8re. Nous les appelons les Nimbes, \xE0 cause de l\u2019anneau qui flotte au-dessus d\u2019eux.","Il y a trois nuits, le Cadran s\u2019est bris\xE9. Ses sept Sceaux se sont dispers\xE9s, et un homme nomm\xE9 Noctar les cherche. Il veut arr\xEAter le temps sur la nuit.","Il me faut un Veilleur. Quelqu\u2019un qui marche, qui \xE9coute, et \xE0 qui les Nimbes font confiance."),await n("Trois petits dorment ici, dans mes vieilles lanternes. Approche. L\u2019un d\u2019eux va te reconna\xEEtre.");let a=await Ib();k.g.flags.starter=a,await i.join(xr(a,5,{lanterne:"argent",lieu:"Observatoire de Clairval",lien:90,prisme:!1,iv:[22,22,22,22,22,22]}),`${a} bondit hors de sa lanterne et se poste \xE0 tes c\xF4t\xE9s !`),await n("Je m\u2019en doutais un peu.","Prends aussi ce registre. Il se remplira de lui-m\xEAme \xE0 chaque rencontre."),await i.give("luminaire"),await n("Et ces lanternes de verre. Un Nimbe ne se capture pas de force : il choisit d\u2019entrer s\u2019il se sent accueilli.","Affaiblis-le, brise son anneau, puis l\xE8ve ta lanterne."),await i.give("verre",8),await Db(i),await n("Sacha, voyons\u2026 Va donc t\u2019exercer au sud, dans la Plaine des Ros\xE9es. Reviens me voir quand un Nimbe sauvage t\u2019aura suivi."),await i.quest("cadran",2);return}if(t===2)return n("La Plaine des Ros\xE9es est au sud du village. Accueille un Nimbe, puis reviens.");if(t===3){let a=k.g.team[k.g.team.length-1];await n(`Un ${a?.sp??"Nimbe"} ! Regarde son anneau : il brille plus fort pr\xE8s de toi.`,"Tu es pr\xEAt pour ceci."),await i.give("aiguille"),await n("C\u2019est un \xE9clat de l\u2019aiguille du Grand Cadran. Une fois par combat, elle te laisse tourner l\u2019heure d\u2019un cran.","\xC0 l\u2019aube, la S\xE8ve, la Rafale et le Givre s\u2019exaltent. Au z\xE9nith, la Braise, la Lueur et la Roche. Au cr\xE9puscule, la Foudre, le Venin et le Rouage. La nuit, l\u2019Onde, l\u2019Ombre et le Songe.","Choisir l\u2019heure, c\u2019est choisir le combat. Ne l\u2019oublie pas.","Sept Gardiens veillent sur les Sceaux. La premi\xE8re, Ysaure, vit au c\u0153ur de Sylvombre, par-del\xE0 les Vergers \xE0 l\u2019est."),await i.quest("cadran",4),await i.give("nectar",2);return}if(t>=13&&k.g.flags.fin)return n("\xC9coute. Entends-tu ? Le tic-tac est revenu. Merci, Veilleur.");await n({4:"Les Vergers de Ros\xE9pine sont \xE0 l\u2019est du village.",5:"Ysaure est au c\u0153ur de Sylvombre. Suis les champignons bleus, ils m\xE8nent toujours \xE0 elle.",6:"La Lame de s\xE8ve coupera les ronces au nord de Sylvombre.",7:"Bastan garde les mines de Haut\xE9caille. Il parle peu, mais il frappe fort.",8:"Deux Sceaux d\u2019un coup ! L\u2019un au bord de l\u2019eau, l\u2019autre sous le sable. Les rochers f\xEAl\xE9s de la Plaine ne te r\xE9sisteront plus.",9:"Le marais de Fangeline s\u2019\xE9tend au sud de Sylvombre, derri\xE8re l\u2019eau.",10:"Au-del\xE0 des brumes gronde le Mont Fournaise.",11:"Le N\xE9v\xE9 d\u2019Aubegivre est au bout des Cr\xEAtes. Couvre-toi.",12:"Les sept Sceaux\u2026 La porte du Grand Cadran s\u2019est ouverte derri\xE8re l\u2019Observatoire."}[t]??"Va, le temps nous est compt\xE9.",`Ton Luminaire compte ${Object.values(k.g.dex).filter(a=>a.pris).length} Nimbes.`);let s=Object.values(k.g.dex).filter(a=>a.pris).length;for(let[a,o,l]of[[8,"argent",5],[15,"heures",5],[30,"or",5],[50,"prisme_pur",1],[70,"eclat_sagesse",5],[90,"astrale",1]])s>=a&&!k.g.flags["lum"+a]&&(k.g.flags["lum"+a]=1,await n(`${a} Nimbes accueillis ! Voici pour t\u2019encourager.`),await i.give(o,l))},async rival_maison(i,e){await i.talk(e,Na,"Le t\xE9lescope est r\xE9gl\xE9 sur le Grand Cadran. On voit la fissure \xE0 l\u2019\u0153il nu, maintenant.")},async ancien(i,e){let t=i.q("nuit_hibou"),n=(...s)=>i.talk(e,"Vieil Anselme",...s);if(t===0){await n("De mon temps, un grand hibou veillait sur la place, la nuit. Il hululait l\u2019heure mieux que la cloche.","Un Hiboulette, voil\xE0 ce que j\u2019aimerais revoir. Ils nichent dans les Vergers, mais ne sortent qu\u2019au soir."),await i.confirm("Promettre \xE0 Anselme de lui montrer un Hiboulette ?")&&await i.quest("nuit_hibou",1);return}if(t>2)return n("Chaque nuit, je l\u2019entends. Dors tranquille, Clairval.");let r=k.g.team.find(s=>["Hiboulette","Cadranuit"].includes(s.sp));if(!r)return n("Un Hiboulette\u2026 Ils ne sortent qu\u2019au cr\xE9puscule et la nuit. Je suis patient, j\u2019ai l\u2019\xE2ge pour.");await i.quest("nuit_hibou",2),await n(`Oh\u2026 Regardez-moi ces yeux. Bonsoir, ${Ke(r)}.`,"Il m\u2019a r\xE9pondu ! Tu as entendu ? Tiens, ces lanternes appartenaient \xE0 ma femme. Elle \xE9tait Veilleuse, elle aussi."),await i.give("echo",3),await i.quest("nuit_hibou",3)},async gamin(i,e){await i.talk(e,"Nino",k.g.flags.starter?"Si tu t\u2019approches d\u2019un Nimbe par-derri\xE8re, \xE0 pas de loup, il ne te voit pas ! Tu commences le combat avec l\u2019avantage.":"Tu vas voir l\u2019Archiviste ? Elle a trois lanternes qui BOUGENT !")},async fermier(i,e){let t=xn(k.g.hour);await i.talk(e,"Basile",{aube:"Regarde ce bl\xE9 dans la ros\xE9e. C\u2019est l\u2019heure des Nimbes de S\xE8ve.",zenith:"Soleil haut, bl\xE9 dor\xE9. Attention \xE0 ta t\xEAte.",crepuscule:"Le soir tombe plus vite qu\u2019avant. Tu as remarqu\xE9 ?",nuit:"Je compte les \xE9toiles. Il en manque, crois-moi."}[t])},async pecheur(i,e){await i.talk(e,"Corentin","Rien ne mord. Je crois que les poissons attendent la nuit, eux aussi.","On dit qu\u2019\xE0 la Plaine, un Nimbe-lotus s\u2019ouvre sur l\u2019eau quand la lune est l\xE0.")},async fillette(i,e){if(!k.g.flags.poupee&&Wt("miel")){await i.talk(e,"Rosalie","Oh, du miel ! Tu m\u2019en donnes ? S\u2019il te pla\xEEt ?"),await i.confirm("Donner un Miel de Ruchelle \xE0 Rosalie ?")&&(Xi("miel"),k.g.flags.poupee=1,await i.talk(e,"Rosalie","Merci ! Tiens, je l\u2019ai trouv\xE9e dans les roses. Elle est trop jolie pour ma poche."),await i.give("perle"));return}await i.talk(e,"Rosalie",k.g.flags.poupee?"Mon meunier pr\xE9f\xE9r\xE9, c\u2019est le miel.":"Le miel de Ros\xE9pine est le meilleur du monde. J\u2019en r\xEAve la nuit.")},async cherche(i,e){let t=i.q("panier"),n=(...r)=>i.talk(e,"Lise",...r);if(t===0){await n("Quelle \xE9tourdie ! J\u2019ai fui un Louvio en laissant mon panier dans la Plaine, pr\xE8s des trois pierres lev\xE9es."),await i.confirm("Proposer de retrouver le panier ?")&&(await i.quest("panier",1),await n("Merci ! Les trois pierres sont \xE0 l\u2019ouest de la Plaine, pr\xE8s de la mare."));return}if(t===1)return n("Trois pierres lev\xE9es, \xE0 l\u2019ouest de la Plaine. Fais attention aux Louvio, le soir.");if(t===2){await n("Mon panier ! Et la tarte est\u2026 \xE0 peu pr\xE8s enti\xE8re.","Prends ces lanternes d\u2019argent, elles ne me servent plus qu\u2019\xE0 \xE9clairer la cave."),await i.give("argent",3),await i.quest("panier",3);return}await n("La tarte \xE9tait un peu tass\xE9e, mais d\xE9licieuse.")},async panier(i){if(i.q("panier")!==1)return i.say(null,"Un panier d\u2019osier abandonn\xE9 dans l\u2019herbe. Il sent la tarte.");k.g.flags.panier_pris=1,i.sound("objet"),await i.say(null,"Tu ramasses le panier de Lise. La tarte est encore ti\xE8de, \xE9trangement."),await i.quest("panier",2)},async sortie_sans_nimbe(i){await i.say(null,"Au-del\xE0 du village, des Nimbes sauvages r\xF4dent. Mieux vaut d\u2019abord voir l\u2019Archiviste, au nord.");let e=i.w.p;for(let t=0;t<8;t++)e.z>40?i.w.push(e,0,-.2):i.w.push(e,-.2,0)},async marchande(i,e){let t=["verre","baie","infusion"];i.q("cadran")>=4&&t.splice(1,0,"argent","nectar","miel"),Wt("sceau_seve")&&t.push("eveil","braisette"),Wt("sceau_roche")&&t.push("heures","echo","felure"),(Wt("sceau_onde")||Wt("sceau_sable"))&&t.push("or","abysse","elixir"),await i.shop("\xC9choppe de Margaux",e.d.look,t)},async chaumiere(i,e){await i.talk(e,"Mamie Jeanne","Assieds-toi, petite lumi\xE8re. Tu veux conna\xEEtre mon secret ?","Un Nimbe qu\u2019on garde longtemps pr\xE8s de soi change parfois sans qu\u2019on sache pourquoi. Moi, je sais : il est heureux.")},async meunier(i,e){await i.talk(e,"P\xE8re Hector","Les engrenages du moulin tournent \xE0 l\u2019envers depuis la f\xEAlure. Je mouds de la farine en grains.")},async apicultrice(i,e){let t=i.q("ruches"),n=(...r)=>i.talk(e,"Dame Ruchelle",...r);if(t===0){await n("Ne t\u2019approche pas des ruches du haut ! Deux types en manteau noir y ont mis des \xE9touffoirs.","Mes abeilles s\u2019\xE9teignent une \xE0 une. Toi qui portes une lanterne\u2026 aide-moi."),await i.quest("ruches",1);return}if(t===1)if(k.g.flags.t_et1&&k.g.flags.t_et2)await i.quest("ruches",2);else return n("Ils sont au nord des Vergers, pr\xE8s des grandes ruches. Prends garde.");if(i.q("ruches")===2){await n("Tu les as chass\xE9s ! \xC9coute, elles bourdonnent de nouveau."),await i.give("miel",2),i.gold(400),await i.quest("ruches",3);return}await n("Le miel de cette ann\xE9e aura un go\xFBt de victoire.")},async garde_foret(i,e){if(i.q("cadran")>=4)return i.talk(e,"Garde Aubin","Sylvombre commence ici. Le chemin tourne quand on ne le regarde pas. Regarde-le bien.");await i.talk(e,"Garde Aubin","La for\xEAt est capricieuse depuis la f\xEAlure. L\u2019Archiviste ne laisse entrer que les Veilleurs confirm\xE9s.","Accueille un Nimbe et va la voir.")},async barrage_foret(i){let e=i.npc("garde");await i.talk(e??null,"Garde Aubin","Halte ! Sans l\u2019accord de l\u2019Archiviste, Sylvombre reste ferm\xE9e. Va lui montrer un Nimbe que tu as accueilli.");for(let t=0;t<8;t++)i.w.push(i.w.p,-.2,0)}});async function Db(i){await i.sound("porte"),await i.wait(300);let e=await i.w.addNpc({id:"sacha",look:"rival",x:i.w.m.spawn.x,z:i.w.m.spawn.z,dir:"n"});await i.walk("sacha",i.w.p.x+1.1,i.w.p.z+.3,3.6),e.dir="o",i.w.p.dir="e",await i.talk(e,Na,"Attendez ! J\u2019\xE9tais l\xE0 hier, moi. Et avant-hier !"),await i.talk({d:{look:"archiviste"}},vm,"Et tu dormais, Sacha. Mais il reste une lanterne qui remue\u2026");let t=Lb();if(await i.talk(e,Na,`${t} ! Je savais qu\u2019on se comprendrait.`,`Alors, ${k.g.nom}, on compare ? Juste pour voir lequel brille le plus.`),(await i.fight({foes:[xr(t,5,{prisme:!1,iv:[4,4,4,4,4,4]})],wild:!1,foe:{nom:Na,look:"rival",ai:0,intro:"Regarde bien l\u2019heure du Cadran, l\xE0-haut. Moi, je la regarde !",fin:"Bon. C\u2019\xE9tait l\u2019\xE9chauffement."},music:"rival",perdable:!0})).r==="lose"){i.w.enter();let{wipeIn:r}=await Promise.resolve().then(()=>(Mr(),Dp));await r(2,400),await i.talk(e,Na,"Gagn\xE9 ! Enfin\u2026 de justesse. Tu apprends vite.")}pa(),await i.talk(e,Na,"Je pars devant. Si Noctar veut la nuit, il devra me r\xE9veiller d\u2019abord !"),await i.walk("sacha",i.w.m.spawn.x,i.w.m.spawn.z+1,4.5),e.s.dispose(),i.w.npcs.splice(i.w.npcs.indexOf(e),1)}Fo({async vend_miel(i,e){await i.shop("Miel de Ruchelle",e.d.look,["miel","baie","nectar"])},async campeur(i,e){await i.talk(e,"Nadir","Je viens d\u2019Ambrelune, au-del\xE0 des rochers. L\u2019\xE9boulement m\u2019a coup\xE9 la route du retour.","Alors je campe. Les Lotlune dansent sur l\u2019\xE9tang de l\u2019est, \xE0 la pleine nuit. Je n\u2019en ai vu qu\u2019une.")}});kn();ei();di();var Nb="Ysaure";Fo({async arrivee_foret(i){await i.say(null,"L\u2019air change d\u2019un coup. Il sent la mousse, la pluie et quelque chose de tr\xE8s ancien."),await i.look(24,40,1300),await i.say(null,"Une file de champignons bleus s\u2019allume, un \xE0 un, vers le nord."),await i.look(null),await i.quest("cadran",5)},async ysaure(i,e){let t=(...n)=>i.talk(e,Nb,...n);if(!k.g.flags.t_g_seve){if(k.g.flags.vu_ysaure||(k.g.flags.vu_ysaure=1,await t("Chut. \xC9coute-le respirer."),await i.look(24.5,12,1200),await t("L\u2019Ancien. Il a pouss\xE9 avant le premier matin. Chaque nuit que Noctar vole, une de ses branches s\u2019\xE9teint."),await i.look(null),await t("Tu portes l\u2019Aiguille. Ma\xEBlle ne la confie pas \xE0 n\u2019importe qui.","Mais une Aiguille n\u2019est rien sans patience. Mesure-toi \xE0 moi, et je saurai si la for\xEAt peut te faire confiance.")),!await i.confirm("Relever le d\xE9fi d\u2019Ysaure ?"))return t("Reviens quand la s\xE8ve montera.");if(!await i.duel("g_seve"))return;await t("Voil\xE0. Tu n\u2019as pas couru apr\xE8s l\u2019heure : tu l\u2019as laiss\xE9e venir.","Ce Sceau \xE9tait au creux de l\u2019Ancien. Prends-le avant que les manteaux noirs ne reviennent."),await i.seal("sceau_seve"),await t("Cette lame ne coupe que ce qui \xE9touffe. Les ronces du nord s\u2019ouvriront devant toi.","Au bout de la grotte se dressent les Cr\xEAtes. Bastan y garde la deuxi\xE8me Heure. Il a l\u2019air f\xE2ch\xE9, mais c\u2019est son visage."),await i.quest("cadran",6);return}await t(xn(k.g.hour)==="aube"?"L\u2019aube. Mon heure pr\xE9f\xE9r\xE9e. Tout peut encore arriver.":"L\u2019Ancien va mieux. Il a fait une feuille, ce matin. Une seule. Elle est immense.")},async marchand_foret(i,e){await i.shop("Colporteur Mousse",e.d.look,["verre","argent","eveil","baie","nectar","infusion","braisette"])},async bucheron(i,e){await i.talk(e,"Gwenn","Je ne coupe que le bois mort. Les vivants, ici, ont des avis.",k.g.flags.t_g_seve?"Le chemin de l\u2019est, celui des ronces, cache un vieux coffre. Avec ta lame, c\u2019est jouable.":"Le sentier de la clairi\xE8re part de la Veilleuse, vers le nord.")},async petite_foret(i,e){await i.talk(e,"Capucine","Les Chenillume deviennent des lampions, et les lampions deviennent des papillons !","De jour, un papillon de soleil. De nuit, un papillon de lune. J\u2019ai v\xE9rifi\xE9 deux fois.")},async mere_faon(i,e){let t=i.q("faon"),n=(...r)=>i.talk(e,"Ondine",...r);if(t===0){await n("Tu n\u2019aurais pas crois\xE9 un petit Mousselin ? Le mien s\u2019est sauv\xE9 pendant l\u2019orage.","Il aime l\u2019herbe haute, de l\u2019autre c\xF4t\xE9 du ruisseau, au sud-est. Il est tr\xE8s poli, mais tr\xE8s distrait."),await i.confirm("Aider Ondine \xE0 retrouver son faon ?")&&await i.quest("faon",1);return}if(t===1)return n("De l\u2019autre c\xF4t\xE9 du ruisseau, au sud-est. Il r\xE9pond au nom de Tr\xE8fle.");if(t===2){await n("Tr\xE8fle ! Viens l\xE0. Tu as encore mang\xE9 des orties, toi.","Merci, Veilleur. Prends ceci, et ne le mange pas tout de suite."),await i.give("argent",3),await i.give("miel"),await i.quest("faon",3);return}await n("Tr\xE8fle dort. Il r\xEAve qu\u2019il court : regarde ses pattes.")},async cerf(i,e){Zt("Mousselin"),await i.say(null,"Le petit Mousselin l\xE8ve la t\xEAte. Une ortie d\xE9passe de sa bouche."),await i.say(null,"Tu murmures \xAB Tr\xE8fle \xBB. Ses oreilles se dressent, et il file vers le hameau."),await i.walk(e.d.id,e.x-4,e.z-1,6),await i.quest("faon",2)},async tisse(i,e){let t=i.q("soie"),n=(...s)=>i.talk(e,"Arachn\xE9e",...s);if(t===0){await n("Je tisse la lumi\xE8re. Enfin, je tissais : je n\u2019ai plus de fil.","Un Cocolampe en laisse sur son passage, quand il se sent bien. Tu m\u2019en montrerais un ?"),await i.confirm("Accepter de lui montrer un Cocolampe ?")&&await i.quest("soie",1);return}if(t>1)return n("Regarde ce drap. On dirait un matin.");let r=k.g.team.find(s=>s.sp==="Cocolampe");if(!r)return n("Un Cocolampe, dans ton \xE9quipe. Une Chenillume bien \xE9lev\xE9e fera l\u2019affaire, le temps qu\u2019elle s\u2019enroule.");await n(`Oh, ${Ke(r)}\u2026 Quelle r\xE9gularit\xE9 ! Quel \xE9clat !`,"Un fil de trois lieues, au moins. Tiens, j\u2019ai doubl\xE9 ces lanternes avec."),await i.give("heures",3),await i.quest("soie",2)},async echo(i,e){let t=i.q("enigme"),n=(...s)=>i.talk(e,"Vieil \xC9cho",...s);if(t>=2)return n("Bonne route. Route. Oute.");t===0&&await n("Tu entends ? J\u2019ai parl\xE9 hier. Hier. Ier.","Une question, une r\xE9compense. Compense. Ense."),await i.quest("enigme",1);let r=await i.ask("Vieil \xC9cho","Je tombe chaque soir sans me blesser, et je me l\xE8ve sans jambes chaque matin. Qui suis-je ?",[["La pluie","p"],["Le jour","j"],["Un Hiboulette","h"],["Je dois r\xE9fl\xE9chir",""]],e.d.look,"");r==="j"?(await n("Le jour ! Oui. Oui. Ui.","Garde-le bien. On essaie de nous le prendre."),await i.give("eclat_sagesse"),await i.quest("enigme",2)):r?await n("Non. Non. On.","Reviens quand tu sauras. Ras. As."):await n("Prends ton temps. Temps. An.")}});kn();pi();function Ub(){return new Promise(i=>{let e=n=>{let r=Q(y("div","px"),{width:"144px",height:"180px",backgroundImage:`url(${Po("human",n)})`,backgroundSize:"2160px 420px"}),s=0,a=setInterval(()=>{if(!r.isConnected&&s>5)return clearInterval(a);s++,r.style.backgroundPosition=`${-(1+s%4)*144}px 0`},140);return r},t=St(y("div","full",Q(y("div","c big gold","Qui veille sur Cadrane ?"),{position:"absolute",left:"0",right:"0",top:"40px"}),Q(y("div","row",["heros_a","heros_b"].map(n=>Q(yt(e(n),()=>{at(t),i(n)}),{padding:"6px 20px"}))),{position:"absolute",left:"50%",top:"86px",width:"400px",marginLeft:"-200px",justifyContent:"center",gap:"26px"})),{})})}(async()=>{await Rp(),_p(),qh();let i=new hu;window.G=i,window.S=k,window.app=We;let e=new URLSearchParams(location.search),t=async()=>{We.post.final.uniforms.wipe.value=1,k.g=qr(),k.g.hour=18.4,i.w.lock=0,await i.w.load("clairval",29,30,"s"),i.w.lock=1,i.w.p.sp.group.visible=!1,i.w.hud.show(!1),i.w.lookAt={x:30,z:27},$r(i.w),await Ln(2,900);let n=setInterval(()=>{let s=performance.now()/9e3;i.w.lookAt={x:30+Math.sin(s)*9,z:25+Math.cos(s*.7)*5}},30);window.ready=1;let r=await td("0.2.0");if(clearInterval(n),zc(),await Yn(0,500),i.w.lookAt=null,i.w.lock=0,r==="new"){k.g=qr();let s=await Ub(),a=await La("Ton nom de Veilleur",s==="heros_a"?"Th\xE9o":"Alba",10);a=(a??"").trim()||(s==="heros_a"?"Th\xE9o":"Alba"),k.g=qr(a,s),i.w.p.sp?.dispose(),i.w.p.sp=null,await Fb(),await i.w.load("maison",3.5,4.2,"s"),i.w.p.sp.group.visible=!0,i.w.enter(),await Ln(0,700),i.w.exec(()=>i.run("reveil"))}else i.w.p.sp.group.visible=!0,await i.enterLoaded()};if(i.quit=async()=>{await Yn(2,400),t()},e.has("map")){if(k.g=qr(),k.g.hour=+(e.get("h")??10),k.g.flags.jeu=1,e.get("dev")){let{make:n}=await Promise.resolve().then(()=>(ei(),op));k.g.team=e.get("dev").split(",").map(r=>{let[s,a]=r.split(":");return n(s,+(a??10))}),k.g.flags.starter=k.g.team[0].sp,Object.assign(k.g.bag,{verre:9,or:3,nectar:3,baie:5,aiguille:1,luminaire:1});for(let r of(e.get("s")??"").split(",").filter(Boolean))k.g.bag["sceau_"+r]=1;for(let r of k.g.team)k.g.dex[r.sp]={vu:1,pris:1}}await i.w.load(e.get("map"),+(e.get("x")??20),+(e.get("z")??20),e.get("d")??"s"),i.w.enter(),e.has("hud")&&i.w.hud.place(i.w.m),window.ready=1}else t()})();async function Fb(){let i=y("div","full");Nt.append(i);for(let e of[`On raconte qu\u2019avant les hommes, il n\u2019y avait pas d\u2019heures.
Seulement une lumi\xE8re, immobile.`,`Puis quatre grandes cr\xE9atures se mirent \xE0 tourner autour d\u2019elle.
L\u2019Aube, le Z\xE9nith, le Cr\xE9puscule, la Nuit.
Leur ronde devint le Cadran, et le temps se mit \xE0 couler.`,"Il y a trois nuits, le Cadran s\u2019est bris\xE9."])await Tt(null,e);i.remove()}})();
