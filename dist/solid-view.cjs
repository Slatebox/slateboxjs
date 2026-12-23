"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const Th=require("./slateboxjs.js"),Rh=require("./shapes.cjs");function Ch(i){const e=Object.create(null,{[Symbol.toStringTag]:{value:"Module"}});if(i){for(const t in i)if(t!=="default"){const n=Object.getOwnPropertyDescriptor(i,t);Object.defineProperty(e,t,n.get?n:{enumerable:!0,get:()=>i[t]})}}return e.default=i,Object.freeze(e)}const Ph=Ch(Th),Si={x:0,y:0,z:0,half:400,turn:0,tilt:0,lens:0,rise:1,light:0,spread:0},sc=86,ea={min:.02,max:20},ta=Math.PI/180,Lh=Math.tan(17.5*ta),Ih=.01,bn=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],zn=(i,e,t)=>[i[0]+e[0]*t,i[1]+e[1]*t,i[2]+e[2]*t],ks=(i,e,t)=>Math.min(t,Math.max(e,i));function hn(i){const e=i.turn*ta,t=i.tilt*ta,n=Math.sin(e),s=Math.cos(e),r=Math.sin(t),a=Math.cos(t);return{right:[s,n,0],up:[-n*a,s*a,r],eye:[n*r,-s*r,a]}}const Za=i=>i.lens<Ih?1/0:i.half/(Lh*i.lens),ei=(i,e)=>2*i.half/Math.max(1,e.height);function Fn(i,e,t){const{right:n,up:s,eye:r}=hn(i),a=[t[0]-i.x,t[1]-i.y,t[2]-i.z],o=bn(a,r),l=Za(i),c=l===1/0?1:l/Math.max(1e-6,l-o),h=c/ei(i,e);return{x:e.width/2+bn(a,n)*h,y:e.height/2-bn(a,s)*h,depth:o}}function Qi(i,e,t,n){const{right:s,up:r,eye:a}=hn(i),o=ei(i,e),l=zn(zn([i.x,i.y,i.z],s,(t-e.width/2)*o),r,(e.height/2-n)*o),c=Za(i);if(c===1/0)return{from:zn(l,a,4e6),way:[-a[0],-a[1],-a[2]]};const h=zn([i.x,i.y,i.z],a,c),d=[l[0]-h[0],l[1]-h[1],l[2]-h[2]],u=Math.hypot(...d);return{from:h,way:[d[0]/u,d[1]/u,d[2]/u]}}function Io(i,e){if(Math.abs(i.way[2])<.001)return null;const t=(e-i.from[2])/i.way[2];return t>0?[i.from[0]+i.way[0]*t,i.from[1]+i.way[1]*t,e]:null}function Ps(i,e,t,n){const{right:s,up:r}=hn(i),a=ei(i,e),o=zn(zn([i.x,i.y,i.z],s,-t*a),r,n*a);return{...i,x:o[0],y:o[1],z:o[2]}}function Do(i,e,t,n,s){const r=ks(i.half/s,e.height/2/ea.max,e.height/2/ea.min),a=1-r/i.half;return{...Ps(i,e,(e.width/2-t)*a,(e.height/2-n)*a),half:r}}function rc(i,e){const{eye:t}=hn(i),n=t[2];if(n<.08)return i;const s=(e-i.z)/n;return{...i,x:i.x+t[0]*s,y:i.y+t[1]*s,z:e}}const Dh=(i,e,t)=>({...i,turn:i.turn-e*.35,tilt:ks(i.tilt-t*.35,0,sc)});function zs(i,e){const t=rc(i,0),n=2*i.half,s=n*e.width/Math.max(1,e.height);return{x:t.x-s/2,y:-t.y-n/2,width:s,height:n}}function Gs(i,e){const t=e.width/Math.max(1,e.height);return{x:i.x+i.width/2,y:-(i.y+i.height/2),z:0,half:Math.max(i.height,i.width/t,.001)/2}}function oi(i,e,t,n){if(!t.length)return i;const{right:s,up:r}=hn(i);let a=1/0,o=1/0,l=-1/0,c=-1/0;for(const _ of t){const y=bn(_,s),w=bn(_,r);a=Math.min(a,y),l=Math.max(l,y),o=Math.min(o,w),c=Math.max(c,w)}const h=Math.max(1,e.width-n.left-n.right),d=Math.max(1,e.height-n.top-n.bottom),u=Math.max((l-a)/h,(c-o)/d,1/2),f=[0,1,2].map(_=>{const y=t.map(w=>w[_]);return(y.reduce((w,b)=>Math.min(w,b),1/0)+y.reduce((w,b)=>Math.max(w,b),-1/0))/2}),p=(a+l)/2+(n.right-n.left)/2*u-bn(f,s),x=(o+c)/2+(n.top-n.bottom)/2*u-bn(f,r),m=zn(zn(f,s,p),r,x);return{...i,x:m[0],y:m[1],z:m[2],half:u*e.height/2}}function ac(i){const e=(n,s=0)=>ks(n??s,0,1),t=e(i.rise,1);return{turn:i.turn??0,tilt:ks(i.tilt??0,0,sc),lens:e(i.lens),rise:t,light:t>0?1:0,spread:e(i.spread)}}const lr=i=>i<=0?0:i>=1?1:i<.5?4*i*i*i:1-(-2*i+2)**3/2,oc=(i,e)=>e+Math.round((i-e)/360)*360;function Nh(i,e,t){if(t<=0)return i;if(t>=1)return e;const n=lr(t),s=(l,c,h=n)=>l+(c-l)*h,r=i.half*(e.half/i.half)**n,a=Math.abs(e.half-i.half)>1e-6*i.half?(r-i.half)/(e.half-i.half):n,o=e.light>=i.light?lr(Math.min(1,t*1.6)):lr(Math.max(0,t*1.6-.6));return{x:s(i.x,e.x,a),y:s(i.y,e.y,a),z:s(i.z,e.z,a),half:r,turn:s(i.turn,oc(i.turn,e.turn)),tilt:s(i.tilt,e.tilt),lens:s(i.lens,e.lens),rise:s(i.rise,e.rise),light:s(i.light,e.light,o),spread:s(i.spread,e.spread)}}const lc=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i,cc=/^(#[0-9a-f]{3,8}|[a-z]{3,20}|(rgb|hsl)a?\([\d\s.,%/]+\))(\s+\d{1,3}(\.\d+)?%)?$/i,Uh=.8;function Fh(i){return`url("${i.replace(/[\\"\n\r\f]/g,e=>`\\${e.charCodeAt(0).toString(16)} `)}")`}function hc(i,e){const t=typeof i=="string"&&lc.test(i.trim())?i.trim().slice(1):"000000",n=t.length===3?t.split("").map(o=>o+o).join(""):t,[s,r,a]=[0,2,4].map(o=>parseInt(n.slice(o,o+2),16));return`rgba(${s}, ${r}, ${a}, ${Math.round(e*100)/100})`}function Oh(i){if(!Array.isArray(i))return[];const e=[];for(const t of i){if(!t||typeof t!="object"||typeof t.color!="string"||!Number.isFinite(t.offset))continue;const n=t.color.trim(),s=Number.isFinite(t.opacity)?Math.min(Math.max(t.opacity,0),1):1,a=`${s<1&&lc.test(n)?hc(n,s):n} ${Math.round(Math.min(Math.max(t.offset,0),1)*1e4)/100}%`;cc.test(a)&&e.push(a)}return e}function Bh(i){const e={image:"",size:"",repeat:"",position:""};if(!i)return e;const t=Array.isArray(i.backgroundGradientColors)?i.backgroundGradientColors.filter(s=>typeof s=="string"&&cc.test(s.trim())).map(s=>s.trim()):[],n=Oh(i.backgroundGradientStops);if(i.backgroundColorAsGradient&&(n.length>1||t.length>1)){const s=(n.length>1?n:t).join(", ");if(i.backgroundGradientType==="radial")return{...e,image:`radial-gradient(circle, ${s})`};const r=Number(i.backgroundGradientAngle),a=Number.isFinite(r)&&i.backgroundGradientAngle!==null&&i.backgroundGradientAngle!==void 0?`linear-gradient(${Math.round((r%360+360)%360)}deg, ${s})`:`linear-gradient(${s})`;return{...e,image:a}}if(typeof i.backgroundImage=="string"&&i.backgroundImage&&i.backgroundImage!=="none"){const s=i.backgroundSize==="contain"||i.backgroundSize==="repeat"?i.backgroundSize:"cover",r=Math.min(Math.max(Number(i.backgroundDim)||0,0),Uh),a={image:Fh(i.backgroundImage),size:s==="repeat"?"auto":s,repeat:s==="repeat"?"repeat":"no-repeat",position:"center"};if(!r)return a;const o=hc(i.backgroundColor,r);return{image:`linear-gradient(${o}, ${o}), ${a.image}`,size:`100% 100%, ${a.size}`,repeat:`no-repeat, ${a.repeat}`,position:`center, ${a.position}`}}return e}const Ja=Object.freeze({mm:1,cm:10,m:1e3,in:25.4,ft:304.8});Object.freeze(Object.keys(Ja));const Hs=Object.freeze({thickness:Object.freeze({min:.01,max:5e3}),base:Object.freeze({min:-5e3,max:5e3}),mmPerUnit:Object.freeze({min:1e-4,max:1e5}),pathCharactersPerSlate:4e5,segmentsPerSlate:6e4,segmentsPerNote:5e3,solidsPerFile:1500}),kh=(i,e)=>i*Ja[e],zh=(i,e)=>i/Ja[e],cr=i=>{const e=i?.mmPerUnit;return typeof e=="number"&&e>=Hs.mmPerUnit.min&&e<=Hs.mmPerUnit.max};function Gh(i,e=6){if(!Number.isFinite(i))throw new RangeError(`Not a number a file can hold: ${i}`);if(Math.abs(i)>=1e15)throw new RangeError(`Too large for a file: ${i}`);const t=i.toFixed(e),n=t.includes(".")?t.replace(/\.?0+$/,""):t;return n==="-0"?"0":n}const Hh={mm:2,cm:3,m:4,in:3,ft:4},Vh=(i,e)=>Gh(zh(i,e),Hh[e]),Wh=(i,e)=>`${Vh(i,e)} ${e}`,No={mm:"mm",millimeter:"mm",millimeters:"mm",millimetre:"mm",millimetres:"mm",cm:"cm",centimeter:"cm",centimeters:"cm",centimetre:"cm",centimetres:"cm",m:"m",meter:"m",meters:"m",metre:"m",metres:"m",in:"in",inch:"in",inches:"in",'"':"in","”":"in","″":"in",ft:"ft",foot:"ft",feet:"ft","'":"ft","’":"ft","′":"ft"},uc=String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d*)?|\.\d+)`,Xh=new RegExp(`^(${uc})\\s*([a-z]+|["”″'’′])?$`,"i"),qh=new RegExp(`^(\\d+)\\s*(?:ft|feet|foot|['’′])\\s*(${uc})\\s*(?:in|inch|inches|["”″])?$`,"i");function Uo(i){const[e,t]=/\s/.test(i)?i.split(/\s+/):i.includes("/")?["0",i]:[i,""];if(!t)return Number(e);const[n,s]=t.split("/").map(Number);return Number(e)+n/s}function $h(i,e){const t=String(i??"").trim();if(t.length>40)return null;let n,s=e;const r=qh.exec(t);if(r)s="ft",n=Number(r[1])+Uo(r[2])/12;else{const a=Xh.exec(t);if(!a)return null;if(a[2]){const o=a[2].toLowerCase();if(!Object.prototype.hasOwnProperty.call(No,o))return null;s=No[o]}n=Uo(a[1])}return Number.isFinite(n)&&n>0?{mm:kh(n,s),value:n,unit:s}:null}const Yh=Object.values(Ph).find(i=>i&&typeof i=="object"&&i.registerShape&&i.resolveShapePath),{resolveShapePath:Qa,shapePathAt:ja}=Yh,Fo=3,Oo=256;class Kh{constructor(e){this.size=e,this.rows=[],this.end=0}get tall(){return this.end}clear(){this.rows=[],this.end=0}place(e,t){const n=e+Fo,s=Math.ceil((t+Fo)/4)*4;if(n>this.size)return null;let r=this.rows.filter(o=>o.h>=s&&o.h<=s*1.5+4&&o.x+n<=this.size).sort((o,l)=>o.h-l.h)[0];if(!r)if(this.end+s>this.size){if(r=this.rows.filter(o=>o.h>=s&&o.x+n<=this.size).sort((o,l)=>o.h-l.h)[0],!r)return null}else this.rows.push(r={y:this.end,h:s,x:0}),this.end+=s;const a={x:r.x,y:r.y};return r.x+=n,a}}const Zh=i=>2**(Math.ceil(Math.log2(Math.max(1e-4,i))*2-1e-6)/2);class na{constructor(e,t){this.size=e,this.largest=t,this.slots=new Map,this.share=1,this.more=!1,this.uv=({x:n,y:s,w:r,h:a})=>{const{width:o,height:l}=this.canvas;return[n/o,s/l,r/o,a/l]},this.canvas=document.createElement("canvas"),this.canvas.width=e,this.canvas.height=Math.min(e,Oo),this.shelves=new Kh(e),this.pen=this.canvas.getContext("2d")}update(e,t){this.late=t,this.more=!1;const n=new Set(e.map(a=>a.key));for(const a of this.slots.keys())n.has(a)||this.slots.delete(a);const s=e.filter(a=>{const o=this.slots.get(a.key);return!o||o.bare||o.mark!==a.mark||o.scale<this.scaleOf(a,this.share)*.72});if(!s.length)return!1;const r=[];for(const a of s){const o=this.slots.get(a.key),l=o?.bare&&o.mark===a.mark?o:this.reserve(a,1);if(!l)return this.again(e),!0;r.push([a,l])}this.grow();for(const[a,o]of r)this.paint(a,o);return!0}scaleOf(e,t){return Math.min(Zh(e.scale)*t,this.largest/Math.max(e.w,e.h,1e-6))}again(e){for(let t=1;t>.01;t*=.75){this.shelves.clear(),this.slots.clear();const s=[...e].sort((r,a)=>a.h*this.scaleOf(a,t)-r.h*this.scaleOf(r,t)).map(r=>[r,this.reserve(r,t)]);if(!s.some(([,r])=>!r)){this.share=t,this.canvas.height=this.wants(Oo);for(const[r,a]of s)this.paint(r,a);return}}}reserve(e,t){const n=this.scaleOf(e,t),s=Math.max(1,Math.ceil(e.w*n)),r=Math.max(1,Math.ceil(e.h*n)),a=this.shelves.place(s,r);return a&&{...a,w:s,h:r,scale:n,mark:e.mark}}wants(e){for(;e<this.shelves.tall;)e*=2;return Math.min(this.size,e)}grow(){const{canvas:e,pen:t}=this,n=this.wants(e.height);if(n===e.height)return;const s=document.createElement("canvas");s.width=e.width,s.height=e.height,s.getContext("2d")?.drawImage(e,0,0),e.height=n,t?.drawImage(s,0,0)}paint(e,t){if(this.slots.set(e.key,t),t.bare=!!this.late?.()){this.more=!0;return}const n=this.pen;if(n){n.save(),n.beginPath(),n.rect(t.x,t.y,t.w,t.h),n.clip(),n.clearRect(t.x,t.y,t.w,t.h),n.translate(t.x,t.y),n.scale(t.w/e.w,t.h/e.h);try{e.paint(n)}catch{}n.restore()}}}const mn="#ground",Bo=2*Math.PI;function dc(i){const e=Math.atan2(i.a[1]-i.c[1],i.a[0]-i.c[0]);let n=Math.atan2(i.b[1]-i.c[1],i.b[0]-i.c[0])-e;return i.ccw&&n<=0&&(n+=Bo),!i.ccw&&n>=0&&(n-=Bo),{from:e,turn:n}}function fc(i,e){if(e<=0)return i.a;if(e>=1)return i.b;const t=1-e;switch(i.k){case"L":return[i.a[0]*t+i.b[0]*e,i.a[1]*t+i.b[1]*e];case"A":{const{from:n,turn:s}=dc(i),r=n+s*e;return[i.c[0]+i.r*Math.cos(r),i.c[1]+i.r*Math.sin(r)]}case"E":{const n=i.t0+(i.t1-i.t0)*e,s=i.rx*Math.cos(n),r=i.ry*Math.sin(n),a=Math.cos(i.phi),o=Math.sin(i.phi);return[i.c[0]+a*s-o*r,i.c[1]+o*s+a*r]}case"C":{const n=t*t*t,s=3*t*t*e,r=3*t*e*e,a=e*e*e;return[n*i.a[0]+s*i.c1[0]+r*i.c2[0]+a*i.b[0],n*i.a[1]+s*i.c1[1]+r*i.c2[1]+a*i.b[1]]}}}function pc(i,e){if(i.k==="L")return 1;if(!(e>0))throw new RangeError("A tolerance is more than 0.");if(i.k==="C"){const r=Math.max(Math.hypot(i.a[0]-2*i.c1[0]+i.c2[0],i.a[1]-2*i.c1[1]+i.c2[1]),Math.hypot(i.c1[0]-2*i.c2[0]+i.b[0],i.c1[1]-2*i.c2[1]+i.b[1]));return Math.max(1,Math.ceil(Math.sqrt(.75*r/e)-1e-9))}const t=Math.abs(i.k==="A"?dc(i).turn:i.t1-i.t0),n=i.k==="A"?i.r:Math.max(i.rx,i.ry),s=2*Math.acos(Math.max(0,1-e/n));return Math.max(1,Math.ceil(t/Math.min(s,Math.PI/4)-1e-9))}function Jh(i,e){const t=[];for(const n of i)for(let s=0,r=pc(n,e);s<r;s++)t.push(fc(n,s/r));return t}const Qh=3e5,jh=/^\s*(fill|stroke|stop|flood|lighting|color|font|text|letter|word|white|writing|direction|unicode|dominant|alignment|baseline|paint|opacity|display|visibility|marker|clip|mask|filter|transform|vector|shape|image|mix|isolation)\b/i;function eu(i,e){const t=[],n=new Map,s=i.querySelectorAll("*");for(const l of s){l.css="";for(const c of[l.localName,"#"+l.id,...Array.from(l.classList,h=>"."+h)])n.set(c,(n.get(c)??new Set).add(l))}for(const l of i.querySelectorAll("style")){let c=0,h="",d="";if(!/print/.test(l.media)){for(const u of(l.textContent.replace(/\/\*[^]*?(\*\/|$)/g,"")+"}").split(/([{}])/))if(u==="{")c++||(d=h.split(";").pop()),h+=";";else if(u!=="}")c<2&&(h+=u);else if(c&&!--c){const f=h.split(";").filter(p=>jh.test(p)).join(";")+";";h="";for(const p of d.split(/[([]/.test(d)?"{":",")){const x=p.trim().split(/\s+/);x.length<5&&/^[-\w.#\s\x80-\uffff]{0,1000}$/.test(p)&&t.push([x.length+p.split(".").length*1e4+p.split("#").length*1e8,x.map(m=>m.split(/(?=[.#])/)),f])}}}}let r=Qh,a=Math.min(e*3+1e4,2e6);const o=(l,c)=>c.every(h=>(r--,n.get(h)?.has(l)));for(const[,l,c]of t.sort((h,d)=>h[0]-d[0])){const h=l.pop();for(const d of n.get(h[0])??[]){let u=o(d,h)?l.length:-1;for(let f=d.parentElement;u>0&&f&&r>0;f=f.parentElement)o(f,l[u-1])&&u--;if(u||(a-=c.length,d.css+=c),a<0||r<0)return s.forEach(f=>f.css="")}}}const tu=i=>eu,nu=[100,200,300,400,500,600,700,800,900],Vs=Object.freeze({letterSpacingMin:-.1,letterSpacingMax:1,lineHeightMin:.8,lineHeightMax:3}),Ws=Object.freeze({maxChars:12e4,maxElements:1500,maxFilterElements:32,maxTokens:16,tokenName:/^[a-z][a-z0-9-]{0,23}$/}),iu=Object.freeze(["svg","g","defs","title","desc","path","rect","circle","ellipse","line","polyline","polygon","linearGradient","radialGradient","stop","clipPath","mask","pattern","filter","feGaussianBlur","feDropShadow","feOffset","feFlood","feComposite","feMerge","feMergeNode","feBlend","feColorMatrix","feTurbulence"]),ko=/^(fill|stroke|marker-.*)$/,hr=/^(pattern|mask|clipPath|filter|marker)$/,su=/^(-webkit-)?(mask|clip-path|filter|all)/,ru=i=>{const e=new URL("a:#"+i).hash.slice(1).replace(/%(?![0-9a-f]{2})/gi,"%25");try{return decodeURIComponent(e)}catch{return unescape(e)}},zo=(i,e,t)=>Array.from(i.matchAll(t?/#([^]+)/g:/url\(\s*(?:"\s*#([^"]+)|'\s*#([^']+)|#([^)]+))/gi),([,n,s,r])=>{const a=n??s??r;return e(12+a.length/2),[a,ru(a)]});function mc(i,e,t={left:6e6}){const n=new Map,s=new Map,r=new Map,a={name:"g",attrs:[],children:[]};let o,l,c=0;const h=f=>{if((t.left-=f)<0)throw 0},d=(f,p)=>{h(1);const x=[0,0,p];p&&/^text/.test(f.name)&&(x[0]=f.textContent?.length??0),s.set(f,x);for(const m of f.attrs){const[_,y]=m;h(2+(_+y).length/128),_==="id"&&!n.has(y)&&n.set(y,f),/^(d|points)$/.test(_)&&(x[1]+=y.length/2),p&&ko.test(_)&&zo(y,h).some(([,w])=>hr.test(n.get(w)?.name))&&(p=[...p,m],h(4*p.length),/^m/.test(_)||a.attrs.push(m)),/context-/i.test(y)&&(o="marker"),su.test(_)&&/inherit/i.test(y)&&h(1e9)}c+=x[0]+x[1];for(const m of f.children)"attrs"in m&&d(m,p)},u=f=>{if(h(6),r.get(f))return r.get(f);r.set(f,[1/0,1,1]);const{name:p,attrs:x}=f,[m,_,y]=s.get(f)??[0,0],w=[1+(m+_*2)/128,1+m,1+_],b=(R,E,g)=>u(R).forEach((S,C)=>C+E<3&&(w[C]+=S*g));for(const R of f.children)"attrs"in R&&b(R,0,1);for(const R of[0,1,2]){const[,E,g]=w;[...x,...hr.test(p)&&y||[]].forEach(([S,C],T)=>{h(2+(S+C).length/128),S!=="style"&&R===(/href$/.test(S)?0:/^marker/.test(S)?1:2)&&zo(C,h,!R).forEach(([D,N])=>{const L=n.get(N);L&&(T>=x.length&&r.get(L)?.[0]===1/0?l=!0:L!==f&&(p==="use"||hr.test(L.name))&&b(L,R,ko.test(S)?/mid/.test(S)?g:E:1))})})}return p===o&&b(a,2,w[1]),r.set(f,!l&&w),w};try{return d(i),d(i,[]),[u(i)[0]-c/128,s.size]}catch{return[1e9,s.size]}}const gc=([i,e])=>e>1e5||!(i<=5e4+e*5),au=/\burl\(\s*["']?(#[^\s"'()\\]+)["']?\s*\)|\b(?:(?:rgb|hsl)a?|(?:ok)?l(?:ab|ch)|hwb|color(?:-mix)?|light-dark|(?:matrix|translate|scale|rotate|skew)[XY]?\s*|blur|brightness|contrast|drop-shadow|grayscale|hue-rotate|invert|opacity|saturate|sepia|circle|ellipse|inset|polygon|var|calc)\(/gi,ou=i=>444 in i.split(/[([{]/)||9 in i.split(/mix\(|\\/i),lu=i=>ou(i)?"(":i.replace(au,"$1"),cu="http://www.w3.org/2000/svg",hu="http://www.w3.org/1999/xlink",uu=new Set(iu),du=new Set(["title","desc"]),fu=new Set(["id","x","y","width","height","rx","ry","cx","cy","r","fx","fy","fr","x1","y1","x2","y2","d","points","pathLength","transform","viewBox","preserveAspectRatio","fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-dasharray","stroke-dashoffset","opacity","color","visibility","display","clip-path","clip-rule","mask","filter","stop-color","stop-opacity","offset","vector-effect","shape-rendering","color-interpolation","color-interpolation-filters","paint-order","gradientUnits","gradientTransform","spreadMethod","href","xlink:href","clipPathUnits","maskUnits","maskContentUnits","patternUnits","patternContentUnits","patternTransform","filterUnits","primitiveUnits","in","in2","result","stdDeviation","dx","dy","flood-color","flood-opacity","operator","k1","k2","k3","k4","mode","type","values","baseFrequency","numOctaves","seed","stitchTiles","edgeMode","xmlns","xmlns:xlink","version"]),pu={stdDeviation:[0,50],numOctaves:[0,4],baseFrequency:[0,1]},Go={"data-sb-token-fill":null,"data-sb-token-stroke":null,"data-sb-token-stop":"stop"},Ho=/^[A-Za-z_][\w.-]{0,127}$/,mu=/^[\w \t\r\n#%,.+)/-]*$/,ur=/\s*(?:(\/?>)|([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)'))/y,gu=64;Ws.maxChars*2;class _c extends Error{}const Ke=(i,e)=>{throw Object.assign(new _c(i),{drawn:e})},Vo={amp:"&",lt:"<",gt:">",quot:'"',apos:"'"};function Wo(i,e){return i.replace(/&([^;\s&]{1,12});/g,(t,n)=>{if(Vo[n]!==void 0)return Vo[n];const s=/^#(x[0-9a-f]{1,6}|\d{1,7})$/i.test(n)?Number(n.slice(1).replace(/x/i,"0x")):0;return s>0&&s<=1114111&&!(s>=55296&&s<=57343)?String.fromCodePoint(s):Ke("")})}function _u(i){let e=0;const t=[],n=[];let s=0,r=0;const a=i.length;for(;e<a;){const l=i.indexOf("<",e),c=i.slice(e,l===-1?a:l);if(c.trim()){const p=n[n.length-1];p||Ke(""),du.has(p.name)||Ke(""),p.children.push({text:Wo(c,`<${p.name}>`)})}if(l===-1)break;if(i.startsWith("<!--",l)){const p=i.indexOf("-->",l+4);p===-1&&Ke(""),e=p+3;continue}if(i.startsWith("<?xml",l)&&!n.length&&!t.length){const p=i.indexOf("?>",l);p===-1&&Ke(""),e=p+2;continue}if((i.startsWith("<!",l)||i.startsWith("<?",l))&&(i.startsWith("<![CDATA[",l)||/^<!doctype/i.test(i.slice(l,l+9)),Ke("")),i[l+1]==="/"){const p=i.indexOf(">",l);p===-1&&Ke("");const x=i.slice(l+2,p).trim(),m=n.pop();(!m||m.name!==x)&&Ke(""),e=p+1;continue}e=l+1;const[h]=/^[^\s/>]+/.exec(i.slice(e,e+200))??Ke("");e+=h.length,uu.has(h)||Ke(""),!n.length&&t.length&&Ke(""),!n.length&&h!=="svg"&&Ke(""),n.length>=gu&&Ke(""),++s>Ws.maxElements&&Ke(""),/^(fe|filter$)/.test(h)&&++r>Ws.maxFilterElements&&Ke("");const d={name:h,attrs:[],children:[]};let u;for(;;){ur.lastIndex=e;const p=ur.exec(i)??Ke("");e=ur.lastIndex;const x=p[2];if(u=p[1])break;vu(d,x)!==void 0&&Ke(""),d.attrs.push([x,xu(h,x,Wo(p[3]??p[4]))])}const f=n[n.length-1];f?f.children.push(d):t.push(d),u[1]||n.push(d)}n.length&&Ke(""),t.length||Ke("");const o=mc(t[0]);return gc(o)&&Ke("",o[0]),t[0]}function xu(i,e,t){const n=e.toLowerCase();if(n.startsWith("on")&&Ke(""),(n==="style"||n==="class")&&Ke(""),e in Go){const a=Go[e];return a&&i!==a&&Ke(""),Ws.tokenName.test(t)||Ke(""),t}fu.has(e)||Ke("");const s=e==="xmlns"?cu:e==="xmlns:xlink"&&hu;if(s)return t!==s&&Ke(""),t;if(e==="id")return Ho.test(t)||Ke(""),t;if(e==="href"||e==="xlink:href")return(t[0]!=="#"||!Ho.test(t.slice(1)))&&Ke(""),t;const r=pu[e];if(r){const a=t.trim().split(/[\s,]+/).filter(Boolean).map(Number);(!a.length||!a.every(o=>o>=r[0]&&o<=r[1]))&&Ke("")}return(!mu.test(lu(t))||t.length>4e3&&!/^(d|points)$/.test(e))&&Ke(""),t.replace(/\b\s+\(/g,"(")}const vu=(i,e)=>i.attrs.find(([t])=>t===e)?.[1];function xc(i){try{return _u(i)}catch(e){if(e instanceof _c)return null;throw e}}function Mu(i=90){const e=i*Math.PI/180,[t,n]=[Math.cos(e),Math.sin(e)],s=(Math.abs(t)+Math.abs(n))/2,r=a=>Math.round(a*1e4)/1e4+0;return{x1:r(.5-t*s),y1:r(.5-n*s),x2:r(.5+t*s),y2:r(.5+n*s)}}const jn=Object.freeze({fontSize:14,fontFamily:"Arial, sans-serif",fontColor:"#000000",borderColor:"#cccccc",borderWidth:1,backgroundColor:"#f0f0f0"});function Su(i,e=NaN){const t=(n,s)=>{const r=Number(n??s??NaN);return Number.isFinite(r)?r:e};return{x:t(i?.x,i?.xPos),y:t(i?.y,i?.yPos)}}const yu=1.3,vc=(i,e,t)=>typeof i=="number"&&Number.isFinite(i)&&i>=e&&i<=t;function bu(i){if(i==="bold")return"bold";const e=typeof i=="number"?i:typeof i=="string"&&/^\d{3}$/.test(i.trim())?Number(i):NaN;return!nu.includes(e)||e===400?null:String(e)}function Eu(i){return vc(i.lineHeight,Vs.lineHeightMin,Vs.lineHeightMax)?i.lineHeight:yu}function Xo(i){return vc(i.letterSpacing,Vs.letterSpacingMin,Vs.letterSpacingMax)?i.letterSpacing:0}function wu(i,e){if(!i)return i;switch(e){case"uppercase":return i.toUpperCase();case"lowercase":return i.toLowerCase();case"capitalize":return i.replace(/(^|[\s\-‐-―([{"'“‘/])(\p{Ll})/gu,(t,n,s)=>n+s.toUpperCase());default:return i}}function Au(i,e,t){const n=bu(i.fontWeight);return`${i.fontStyle==="italic"?"italic ":""}${n?`${n} `:""}${e}px ${t}`}const qo=.3,Tu=.5,Ru=/(?<=[/.\-_?&=#])(?=.)/u;function Cu(i,e,t){if(!i)return{text:i,lines:[],scale:1};const n=Math.max(1,e),s=n/qo,r=d=>{const u=[];let f="";for(const p of d)f&&t(f+p)>n?(u.push(f),f=p):f+=p;return f&&u.push(f),u},a=String(i).split(`
`).map(d=>{const u=[];for(const f of d.split(/\s+/).filter(Boolean)){if(t(f)<=n/Tu){u.push({text:f,joined:!1});continue}const x=f.split(Ru).filter(Boolean);(x.length>1?x:[f]).forEach((_,y)=>{(t(_)<=s?[_]:r(_)).forEach((b,R)=>u.push({text:b,joined:y>0||R>0}))})}return u}),o=Math.max(0,...a.flat().map(d=>t(d.text))),l=Math.min(Math.max(n,o),s),c=Math.max(qo,Math.min(1,n/l)),h=[];for(const d of a){if(!d.length){h.push("");continue}let u="";for(const f of d){const p=u?f.joined?u+f.text:`${u} ${f.text}`:f.text;u&&t(p)>l?(h.push(u),u=f.text):u=p}u&&h.push(u)}return{text:h.join(`
`),lines:h,scale:c}}const Vt=(i,e)=>Number.isFinite(Number(i))&&i!==null&&i!==""?Number(i):e;function Pu(i){const e=i.options,t=Su(e,0),n=Vt(e.width,100),s=Vt(e.height,60),r=Qa(e.shape??"rectangle",e.vectorPath),a=Math.max(0,Vt(e.borderWidth,jn.borderWidth)),o=Vt(e.borderOpacity,1)*Vt(e.opacity,1),l=!r||!!ja(r,n,s)||ia(e),c=l?1:(n/(r?.defaultWidth||n)+s/(r?.defaultHeight||s))/2,h=String(e.borderColor??jn.borderColor);return{id:String(e.id),x:t.x,y:t.y,w:n,h:s,angle:Vt(e.rotate?.rotationAngle,0),text:String(e.text??""),fill:String(e.backgroundColor??jn.backgroundColor),ink:String(e.fontColor??e.foregroundColor??jn.fontColor),border:a>0&&o>0&&h!=="transparent"&&h!=="none"?{color:h,opacity:o,inside:a/2*c,outside:l?a/2:0}:null,rich:!!e.image||!!e.fillGradient?.stops?.length||typeof e.backgroundColor=="string"&&e.backgroundColor.includes("-"),options:e}}const ia=i=>i.shape==="custom"&&/^[Mm]/.test(String(i.vectorPath||"").trim())&&(i.fillRule==="evenodd"||i.fillRule==="nonzero"||i.textBox!==void 0||!!i.shapeRef),Ni=new Map;function Lu(i){if(i.textBox&&[i.textBox.x,i.textBox.y,i.textBox.w,i.textBox.h].every(Number.isFinite))return i.textBox;let e=null;if(i.textBox===void 0){const t=String(i.vectorPath),n=i.fillRule+t;Ni.size>500&&Ni.clear(),Ni.has(n)||Ni.set(n,t.length>2e4?null:Rh.shapeTextBox(t,i.fillRule||"nonzero")),e=Ni.get(n)}return e||{x:.25,y:.25,w:.5,h:.5}}function dr(i,e){const t=l=>{const c=Number(l);return Number.isFinite(c)?Math.min(.45,Math.max(0,c)):0},n=i.textInset||{},s=t(n.left),r=t(n.right),a=t(n.top),o=t(n.bottom);return{x:e.x+e.w*s,y:e.y+e.h*a,w:e.w*(1-s-r),h:e.h*(1-a-o)}}function Iu(i){const e=i.toLowerCase();return/diamond/.test(e)?.6:/triangle/.test(e)?.55:/star/.test(e)?.5:/ellipse|circle/.test(e)?.82:1}let fr;function Du(){if(fr===void 0&&typeof document<"u"&&document.body){const[i,e,t]=["svg","text","tspan"].map(n=>document.createElementNS("http://www.w3.org/2000/svg",n));e.setAttribute("dominant-baseline","central"),e.append(t),i.append(e),document.body.append(i),fr=/^(auto|alphabetic)$/.test(getComputedStyle(t).getPropertyValue("dominant-baseline")),i.remove()}return fr??!1}function Mc(i,e){const t=i.options;if(!i.text.trim()||t.svgContent||Vt(t.textOpacity,1)<=0)return null;const n=!i.grown&&!i.border&&!i.rich&&/^(none|transparent)?$/.test(i.fill)&&!ia(t),s=ia(t),r=Iu(String(t.shape||"rectangle")),a={x:0,y:0,w:i.w,h:i.h},o=s?dr(t,(({x:O,y:ne,w:fe,h:Ce})=>({x:O*i.w,y:ne*i.h,w:fe*i.w,h:Ce*i.h}))(Lu(t))):dr(t,{x:i.w*(1-r)/2,y:i.h*(1-r)/2,w:i.w*r,h:i.h*r}),l=s?o:dr(t,a),c=Vt(t.fontSize,jn.fontSize)||jn.fontSize,h=String(t.fontFamily||jn.fontFamily),d=Math.max(24,o.w-14),u=Array.isArray(t.textLines)&&t.textLines.some(O=>O&&typeof O=="object")?t.textLines:null,f=Eu(t),p=[];wu(i.text,t.textTransform).split(`
`).forEach((O,ne)=>{const fe=u?.[ne],Ce=Vt(fe?.fontSize,c)||c,K=Au({fontWeight:fe?.weight??t.fontWeight,fontStyle:t.fontStyle},Ce,h),he=Xo(t)*Ce;e&&(e.font=K);const pe=Ye=>(e?e.measureText(Ye).width:Ye.length*Ce*.55)+he*Array.from(Ye).length,Ee=e?e.measureText("Mg"):{},ue=Ee.fontBoundingBoxAscent??Ce*.905,Pe=Ee.fontBoundingBoxDescent??Ce*.212;for(const Ye of O.trim()?Cu(O,d,pe).lines:[""])p.push({text:Ye,size:Ce,font:K,color:fe?.color||i.ink,width:pe(Ye),up:ue,down:Pe})});const x=t.textYAlign==="top",m=t.textYAlign==="bottom",_=t.textXAlign==="left",y=t.textXAlign==="right",w=(O,ne)=>u?x?1.2*O+.1*ne:m?.35*O+.95*ne:.65*O+.65*ne:f*ne,b=p.map((O,ne)=>ne?w(p[ne-1].size,O.size):0),R=b.reduce((O,ne)=>O+ne,0),E=(_?l.x+5:y?l.x+l.w-5:l.x+l.w/2)+Vt(t.textOffset?.x,0);let g=(x?l.y+5:m?l.y+l.h-5-R:l.y+l.h/2-R/2)+Vt(t.textOffset?.y,0);const S=p.map((O,ne)=>(g+=b[ne],{...O,x:E,y:m||Du()?g:x?g+O.up*.8:g+(O.up-O.down)/2})),C=S.filter(O=>O.text);if(!C.length)return null;const T=Math.max(...C.map(O=>O.width)),D=_?E:y?E-T:E-T/2,N=Math.min(...S.map(O=>O.y-O.up)),L=Math.max(...S.map(O=>O.y+O.down)),F=Math.ceil(L-N)+14;if(n&&F>i.h+1)return Mc({...i,h:F,grown:!0},e);const W=Math.max(.3,Math.min(1,(o.w-12)/T,(o.h-10)/(L-N))),$=o.w>12&&o.h>10&&W<.999?W:1,G=x?N:m?L:(N+L)/2,Y=O=>E+(O-E)*$,H=O=>G+(O-G)*$;return{box:{x:Y(D),y:H(N),w:T*$,h:(L-N)*$},align:_?"left":y?"right":"center",opacity:Vt(t.textOpacity,1),lines:C.map(O=>({text:O.text,x:Y(O.x),y:H(O.y),color:O.color,spacing:Xo(t)*O.size*$,font:$===1?O.font:O.font.replace(/(\d+(?:\.\d+)?)px/,(ne,fe)=>`${Math.round(Number(fe)*$*1e3)/1e3}px`)}))}}function Nu(i,e){i.textAlign=e.align,i.textBaseline="alphabetic",i.globalAlpha=e.opacity;for(const t of e.lines)i.font=t.font,i.fillStyle=t.color,"letterSpacing"in i&&(i.letterSpacing=`${t.spacing}px`),i.fillText(t.text,t.x,t.y);i.globalAlpha=1}function Uu(i){const e=i.options,t=Qa(e.shape??"rectangle",e.vectorPath),n=new Path2D,s=ja(t,i.w,i.h);if(!t||s)return s?n.addPath(new Path2D(s.path)):n.roundRect?.(0,0,i.w,i.h,4),n;const r=Fu(t.path)??(([a,o,l,c])=>({x:a,y:o,w:l,h:c}))(t.viewBox.split(/\s+/).map(Number));return r.w>0&&r.h>0&&n.addPath(new Path2D(t.path),new DOMMatrix([i.w/r.w,0,0,i.h/r.h,-r.x*i.w/r.w,-r.y*i.h/r.h])),n}function Fu(i){try{const e=document.createElementNS("http://www.w3.org/2000/svg","svg"),t=document.createElementNS("http://www.w3.org/2000/svg","path");t.setAttribute("d",i),e.setAttribute("style","position:absolute;width:0;height:0;visibility:hidden"),e.append(t),document.body.append(e);const n=t.getBBox();return e.remove(),n.width>0&&n.height>0?{x:n.x,y:n.y,w:n.width,h:n.height}:null}catch{return null}}class Ou{constructor(e){this.loaded=e,this.known=new Map,this.waiting=[],this.ready=t=>typeof this.known.get(t)=="object"&&this.known.get(t)!==null}get(e){const t=this.known.get(e);if(t!==void 0)return t==="loading"?null:t;this.known.set(e,"loading");const n=new Image;return n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>{this.known.set(e,n),this.loaded(),this.told()},n.onerror=()=>{this.known.set(e,null),this.told()},n.src=e,null}settled(){return new Promise(e=>{this.waiting.push(e),this.told()})}told(){[...this.known.values()].includes("loading")||this.waiting.splice(0).forEach(e=>e())}clear(){this.known.clear(),this.told()}}function Sc(i,e){const t=i.options.fillGradient,{w:n,h:s}=i,r=i.fill.split("-").filter(Boolean),a=t?.stops?.length?t.stops:r.length>1?[{offset:0,color:r[0]},{offset:1,color:r[r.length-1]}]:[];if(a.length<2)return null;let o;if(t?.type==="radial"){const l=t.center?.x??.5,c=t.center?.y??.5;o=e.createRadialGradient(l,c,0,l,c,t.radius??.5)}else{const l=Mu(t?.stops?t.angle??90:0);o=e.createLinearGradient(l.x1,l.y1,l.x2,l.y2)}e.scale(n,s);for(const l of a)try{o.addColorStop(Math.min(1,Math.max(0,l.offset)),Bu(l.color,l.opacity??1))}catch{}return o}const Bu=(i,e)=>{const t=/^#([0-9a-f]{6})$/i.exec(i.trim());return t&&e<1?`#${t[1]}${Math.round(e*255).toString(16).padStart(2,"0")}`:i};function yc(i,e,t){const n=t.options,s=e.naturalWidth||n.imageOrigWidth||1,r=e.naturalHeight||n.imageOrigHeight||1,a=(n.imageFit==="cover"?Math.max:Math.min)(t.w/s,t.h/r);i.drawImage(e,(t.w-s*a)/2,(t.h-r*a)/2,s*a,r*a)}function ku(i,{artwork:e,svgContent:t}){if(e)return!!xc(t);const n=i.cloneNode(!0);tu()(n,t.length);for(const s of[n,...n.querySelectorAll("*")]){const{style:r}=s;r&&(r.cssText=(s.css??"")+(s.getAttribute("style")??"")),Object.assign(s,{name:s.localName,attrs:[...Array.from(s.attributes,({name:a,value:o})=>[a,o]),...Array.from(r??[],a=>[a,r.getPropertyValue(a)])]})}return!gc(mc(n))}function zu(i){const e=i.options;if(typeof e.svgContent!="string"||e.svgContent.length>4e5||typeof DOMParser>"u")return null;const t=new DOMParser().parseFromString(e.svgContent,"image/svg+xml").documentElement;if(t.nodeName!=="svg"||t.querySelector("parsererror")||!ku(t,e))return null;const n=e.artwork,s=n?.tokens??{};for(const[r,a]of[["data-sb-token-fill","fill"],["data-sb-token-stroke","stroke"],["data-sb-token-stop","stop-color"]])for(const o of t.querySelectorAll(`[${r}]`)){const l=s[o.getAttribute(r)];typeof l=="string"&&o.setAttribute(a,l)}return t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.setAttribute("width",String(i.w)),t.setAttribute("height",String(i.h)),Array.isArray(n?.viewBox)&&t.setAttribute("viewBox",n.viewBox.join(" ")),n?.fit&&t.setAttribute("preserveAspectRatio",n.fit==="none"?"none":`${n.align??"xMidYMid"} ${n.fit}`),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}const pr=new WeakMap;function nr(i){const e=i.options,t=typeof e.image=="string"&&e.image?[e.image]:[];if(e.svgContent){pr.has(e)||pr.set(e,zu(i));const n=pr.get(e);n&&t.push(n)}return t}function Gu(i,e,t,n){i.fillStyle=n,i.fillRect(0,0,e.w,e.h),i.save();const s=Sc(e,i);s&&(i.fillStyle=s,i.fillRect(0,0,1,1)),i.restore();for(const r of nr(e)){const a=t.get(r);a&&yc(i,a,e)}}function bc(i,e,t){const n=e.options,s=n.opacity===void 0?1:Number(n.opacity)||0,r=n.fillRule==="evenodd"?"evenodd":"nonzero";if(n.svgContent){for(const l of nr(e)){const c=t.get(l);c&&i.drawImage(c,0,0,e.w,e.h)}return}const a=Uu(e);i.globalAlpha=s;const o=typeof n.image=="string"&&n.image?t.get(n.image):null;if(i.save(),o)i.clip(a,r),yc(i,o,e);else if(n.image)i.fillStyle=/^#|^rgb/.test(e.fill)?e.fill:"#d8dde6",i.fill(a,r);else{i.save();const l=Sc(e,i);i.restore(),l?(i.clip(a,r),i.scale(e.w,e.h),i.fillStyle=l,i.fillRect(0,0,1,1)):e.fill!=="none"&&e.fill!=="transparent"&&(i.fillStyle=e.fill,i.fill(a,r))}i.restore(),e.border&&(i.globalAlpha=e.border.opacity,i.strokeStyle=e.border.color,i.lineWidth=e.border.inside+e.border.outside,i.stroke(a))}function Hu(i,e,t,n,s){i.beginPath(),i.roundRect?.(1,1,e-2,t-2,12),i.fillStyle=s?"#1d2433":"#f5f7fb",i.fill(),i.strokeStyle=s?"#3b4560":"#cfd6e4",i.lineWidth=2,i.stroke(),i.textAlign="center",i.fillStyle=s?"#e6eaf4":"#1b2333";const r=Math.min(28,e/14);i.font=`600 ${r}px system-ui, sans-serif`,i.fillText(n,e/2,t/2-r*.2,e-24),i.fillStyle=s?"#9aa5bd":"#5b667c",i.font=`${r*.62}px system-ui, sans-serif`,i.fillText("Edit this board in 2D",e/2,t/2+r*1.1,e-24)}const Ec=[-.52,.2,.83],Vu={key:Ec,wall:[.43,.76],foot:.86,pocket:.86,shadow:.2,floorShadow:.17,shade:[.07,.1,.2],hem:.24,rim:[.62,.3],backdrop:"radial-gradient(120% 90% at 46% 34%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 46%, rgba(38,52,86,.075) 100%)"},Wu={key:Ec,wall:[.3,.6],foot:.72,pocket:.74,shadow:.34,floorShadow:.5,shade:[0,.005,.02],hem:.5,rim:[.5,.12],backdrop:"radial-gradient(110% 85% at 46% 36%, rgba(126,150,205,.17) 0%, rgba(90,112,168,.06) 45%, rgba(0,0,0,.34) 100%)"},mr={everyday:{light:Vu,dark:Wu}},Xu=(i,e)=>(Object.prototype.hasOwnProperty.call(mr,i??"")?mr[i]:mr.everyday)[e?"dark":"light"];let sn;const ji=new Map;function bi(i,e=[.5,.5,.5,1]){const t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(i?.trim?.()??"");if(t){const c=t[1].length===3?[...t[1]].map(h=>h+h).join(""):t[1];return[parseInt(c.slice(0,2),16)/255,parseInt(c.slice(2,4),16)/255,parseInt(c.slice(4,6),16)/255,1]}const n=ji.get(i);if(n)return n;if(sn===void 0)try{const c=document.createElement("canvas");c.width=c.height=1,sn=c.getContext("2d",{willReadFrequently:!0})}catch{sn=null}if(!sn||!i||(sn.clearRect(0,0,1,1),sn.fillStyle="#010203",sn.fillStyle=i,sn.fillStyle==="#010203"))return e;sn.fillRect(0,0,1,1);const[s,r,a,o]=sn.getImageData(0,0,1,1).data,l=[s/255,r/255,a/255,o/255];return ji.size>500&&ji.clear(),ji.set(i,l),l}const Sn=i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4,qu=([i,e,t])=>(.2126*Sn(i)+.7152*Sn(e)+.0722*Sn(t))**(1/2.2);function es(i,e,t=1){let n=null;for(const s of i){if(s.hidden)continue;const r=Math.max(1e-6,s.tall*t),{shape:a,at:o}=s,l=[e.from[0]-o[0],e.from[1]-o[1],(e.from[2]-o[2]*t)/r],c=[e.way[0],e.way[1],e.way[2]/r];if(!$u(l,c,a.min,a.max,n?.distance??1/0))continue;const h=Yu(l,c,a,n?.distance??1/0);h&&(n={id:s.id,distance:h.t,up:h.up,point:[e.from[0]+e.way[0]*h.t,e.from[1]+e.way[1]*h.t,e.from[2]+e.way[2]*h.t]})}return n}function $u(i,e,t,n,s){let r=0,a=s;for(let o=0;o<3;o++){if(Math.abs(e[o])<1e-12){if(i[o]<t[o]-1e-6||i[o]>n[o]+1e-6)return!1;continue}const l=(t[o]-1e-6-i[o])/e[o],c=(n[o]+1e-6-i[o])/e[o];if(r=Math.max(r,Math.min(l,c)),a=Math.min(a,Math.max(l,c)),r>a)return!1}return!0}function Yu(i,e,{positions:t,indices:n,normals:s},r){let a=null,o=r;for(let l=0;l<n.length;l+=3){const c=n[l]*3,h=n[l+1]*3,d=n[l+2]*3,u=t[h]-t[c],f=t[h+1]-t[c+1],p=t[h+2]-t[c+2],x=t[d]-t[c],m=t[d+1]-t[c+1],_=t[d+2]-t[c+2],y=e[1]*_-e[2]*m,w=e[2]*x-e[0]*_,b=e[0]*m-e[1]*x,R=u*y+f*w+p*b;if(R<1e-12)continue;const E=i[0]-t[c],g=i[1]-t[c+1],S=i[2]-t[c+2],C=(E*y+g*w+S*b)/R;if(C<-1e-9||C>1+1e-9)continue;const T=g*p-S*f,D=S*u-E*p,N=E*f-g*u,L=(e[0]*T+e[1]*D+e[2]*N)/R;if(L<-1e-9||C+L>1+1e-9)continue;const F=(x*T+m*D+_*N)/R;F>=0&&F<o&&(o=F,a={t:F,up:s[n[l]*4+2]>100})}return a}function wc(i,e,t){let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){const[a,o]=[i[s][0],i[s][1]],[l,c]=[i[r][0],i[r][1]];o>t!=c>t&&e<(l-a)*(t-o)/(c-o)+a&&(n=!n)}return n}function $o(i,{x:e,y:t,w:n,h:s}){return wc(i,e,t)||i.some(([r,a],o)=>{const[l,c]=i[(o+1)%i.length],h=l-r,d=c-a;let u=0,f=1;for(const[p,x]of[[-h,r-e+n],[h,e+n-r],[-d,a-t+s],[d,t+s-a]])if(p)p<0?u=Math.max(u,x/p):f=Math.min(f,x/p);else if(x<=0)return!1;return u<f})}const Ku=[1,.8,.6,.45],ts=8;function Zu(i,e,t,n,s){if(!t.some(a=>$o(a,i)))return{x:i.x,y:i.y,k:1};const r=[...t,...n];for(const a of Ku){const o=i.w*a,l=i.h*a,c=e.w/2-o,h=e.h/2-l,d=[[i.x,i.y]];if(c<0||h<0)continue;for(let p=0;p<=ts;p++)for(let x=0;x<=ts;x++)d.push([c*(2*p/ts-1),h*(2*x/ts-1)]);const u=([p,x])=>Math.hypot(p-i.x,x-i.y),f=d.sort((p,x)=>u(p)-u(x)).find(([p,x])=>!r.some(m=>$o(m,{x:p,y:x,w:o,h:l}))&&[-1,1].every(m=>[-1,1].every(_=>s(p+m*o,x+_*l))));if(f)return{x:f[0],y:f[1],k:a}}return null}function Ju(i,e,t,n){const s=[(i[0]+e[0])/2,(i[1]+e[1])/2],r=[(e[0]-i[0])/2,(e[1]-i[1])/2],a=(h,d,u=e[2])=>[s[0]+h*r[0]*.97,s[1]+d*r[1]*.97,u],o=[a(0,0),...[1,0,-1].flatMap(h=>[0,1,-1,.5,-.5].filter(d=>d||h).map(d=>a(d,h)))],l=t?[s[0],e[1],e[2]]:o[0],c=Math.abs(n[0])*r[1]>Math.abs(n[1])*r[0];return[{at:l},...o.map(h=>({at:h})),{at:c?a(Math.sign(n[0]),0,i[2]):a(0,Math.sign(n[1]),i[2]),under:!0}]}const Xs=9;function Qu(i,e){let n=Ac(i)*e;for(let s=1;s<i.length;s++){const r=Math.hypot(i[s][0]-i[s-1][0],i[s][1]-i[s-1][1]);if(r>=n&&r>0){const a=n/r;return[i[s-1][0]+(i[s][0]-i[s-1][0])*a,i[s-1][1]+(i[s][1]-i[s-1][1])*a]}n-=r}return i[i.length-1]??[0,0]}const Ac=i=>i.reduce((e,t,n)=>n?e+Math.hypot(t[0]-i[n-1][0],t[1]-i[n-1][1]):0,0);function Tc(i,e=.3){const t=[];for(const n of i.path){t.length||t.push(n.a);for(let s=1,r=pc(n,e);s<=r;s++){const a=fc(n,s/r),o=t[t.length-1];Math.hypot(a[0]-o[0],a[1]-o[1])>1e-6&&t.push(a)}}return t}function ju(i){const e=[],t=[],n=[];return i.forEach((s,r)=>{const a=Tc(s),o=Math.max(.25,s.width/2);if(a.length<2){n.push(1);return}const l=a[0],c=a[a.length-1],h=[null,null],d=[];for(const w of s.heads){if(w.length<3)continue;const b=L=>Math.min(...w.map(F=>Math.hypot(F[0]-L[0],F[1]-L[1]))),R=b(c)<=b(l)?1:0,E=R?c:l,g=R?a[a.length-2]:a[1],S=Math.hypot(E[0]-g[0],E[1]-g[1])||1,C=[(E[0]-g[0])/S,(E[1]-g[1])/S],T=L=>(L[0]-E[0])*C[0]+(L[1]-E[1])*C[1],D=w.reduce((L,F)=>T(F)>T(L)?F:L),N=w.reduce((L,F)=>Math.max(L,T(D)-T(F)),0);h[R]=D,d.push({end:R,polygon:w,tip:D,way:C,size:N})}const u=[...h[0]?[h[0]]:[],...a,...h[1]?[h[1]]:[]],f=Math.max(1e-6,Ac(u));n.push(f);const p=e.length/Xs;let x=h[0]?Math.hypot(l[0]-h[0][0],l[1]-h[0][1]):0,m=0;const _=(w,b,R,E,g,S)=>e.push(w[0],w[1],b,R[0],R[1],E,g,S,r),y=(w,b,R,E,g,S=o)=>{_(w,b,R,E,-S,g),_(w,b,R,E,S,g),m++};a.forEach((w,b)=>{b&&(x+=Math.hypot(w[0]-a[b-1][0],w[1]-a[b-1][1]));const R=a[Math.max(0,b-1)],E=a[Math.min(a.length-1,b+1)],g=b?gr(R,w):gr(w,E),S=b<a.length-1?gr(w,E):g,C=[g[0]+S[0],g[1]+S[1]],T=Math.hypot(...C)||1,D=[C[0]/T,C[1]/T],N=d.find(L=>L.end===(b?1:0));if(N&&(b===0||b===a.length-1)){b===0&&y(N.tip,0,N.way,-N.size*.7,-1),y(N.tip,b?1:0,N.way,-N.size,b?1:-1),b&&y(N.tip,1,N.way,-N.size*.7,1);return}y(w,x/f,D,0,0,o*Math.min(2,2/Math.max(.5,T)))});for(let w=0;w+1<m;w++){const b=p+2*w;t.push(b,b+1,b+3,b,b+3,b+2)}for(const{end:w,polygon:b,tip:R,way:E}of d){const g=e.length/Xs;for(const S of b)_(R,w,E,(S[0]-R[0])*E[0]+(S[1]-R[1])*E[1],(S[0]-R[0])*-E[1]+(S[1]-R[1])*E[0],w?1:-1);for(let S=1;S+1<b.length;S++)t.push(g,g+S,g+S+1)}}),{vertices:new Float32Array(e),indices:new Uint32Array(t),lengths:n}}const gr=(i,e)=>{const t=Math.hypot(e[0]-i[0],e[1]-i[1])||1;return[(e[0]-i[0])/t,(e[1]-i[1])/t]},Rt={rim:0,corner:1,foot:2,inner:3},ed=9,_r={least:3,most:16,ofThickness:.4};function td(i,e){const{positions:t,indices:n}=e,s=t.length/3,r=n.length/3,a=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let C=0;C<t.length;C++){const T=C%3;a[T]=Math.min(a[T],t[C]),o[T]=Math.max(o[T],t[C])}s||(a.fill(0),o.fill(0));const l=Math.max(1e-9,o[2]-a[2]),c=new Float64Array(r*3),h=new Int8Array(r);for(let C=0;C<r;C++){const[T,D,N]=[n[3*C]*3,n[3*C+1]*3,n[3*C+2]*3],L=t[D]-t[T],F=t[D+1]-t[T+1],W=t[D+2]-t[T+2],$=t[N]-t[T],G=t[N+1]-t[T+1],Y=t[N+2]-t[T+2],H=F*Y-W*G,O=W*$-L*Y,ne=L*G-F*$,fe=Math.hypot(H,O,ne);c.set([H,O,ne],3*C),h[C]=fe&&Math.abs(ne)>.99*fe?Math.sign(ne):0}const d=(C,T)=>C<T?C*s+T:T*s+C,u=new Set;for(let C=0;C<e.edges.length;C+=2)u.add(d(e.edges[C],e.edges[C+1]));const f=new Map;for(let C=0;C<r;C++)for(let T=0;T<3;T++){const D=d(n[3*C+T],n[3*C+(T+1)%3]),N=f.get(D);N?N[1]=3*C+T:f.set(D,[3*C+T,-1])}const p=new Int32Array(n.length).map((C,T)=>T),x=C=>{for(;p[C]!==C;)C=p[C]=p[p[C]];return C},m=[[],[],[],[]],_=[];for(const[C,[T,D]]of f){if(D<0)continue;const N=Math.floor(T/3),L=Math.floor(D/3),F=pe=>3*Math.floor(pe/3)+(pe%3+1)%3;if(!h[N]&&!h[L]){if(!u.has(C))p[x(T)]=x(F(D)),p[x(F(T))]=x(D);else{const pe=n[T]*3,Ee=n[F(T)]*3,ue=c[3*N]+c[3*L],Pe=c[3*N+1]+c[3*L+1],Ye=Math.hypot(ue,Pe)||1;m[Rt.corner].push(t[pe],t[pe+1],t[pe+2],t[Ee],t[Ee+1],t[Ee+2],ue/Ye,Pe/Ye,Rt.corner)}continue}if(h[N]===h[L])continue;const W=h[N]?T:D,$=Math.floor((h[N]?D:T)/3),G=h[Math.floor(W/3)],Y=n[W],H=n[F(W)],O=t[3*H]-t[3*Y],ne=t[3*H+1]-t[3*Y+1],fe=(Math.hypot(O,ne)||1)*G,Ce=[0,1,2].map(pe=>n[3*$+pe]).find(pe=>pe!==Y&&pe!==H),K=t[3*Ce+2]<t[3*Y+2],he=G>0?K?Rt.rim:Rt.inner:Rt.foot;m[he].push(t[3*Y],t[3*Y+1],t[3*Y+2],t[3*H],t[3*H+1],t[3*H+2],ne/fe,-O/fe,he),he===Rt.foot&&t[3*Y+2]-a[2]<.001*l&&_.push([H,Y])}const y=new Float64Array(n.length*3);for(let C=0;C<n.length;C++){const T=Math.floor(C/3),D=x(C);for(let N=0;N<3;N++)y[3*D+N]+=c[3*T+N]}const w=[],b=[],R=new Uint32Array(n.length),E=new Map;for(let C=0;C<n.length;C++){const T=Math.floor(C/3),D=x(C),N=n[C]*3,L=h[T]?null:D;let F=0,W=0,$=h[T];if(L!==null){const O=Math.hypot(y[3*D],y[3*D+1],y[3*D+2])||1;F=y[3*D]/O,W=y[3*D+1]/O,$=y[3*D+2]/O}const G=[F,W,$].map(O=>Math.round(O*127)),Y=`${n[C]},${G}`;let H=E.get(Y);H===void 0&&(E.set(Y,H=w.length/3),w.push(t[N],t[N+1],t[N+2]),b.push(...G,Math.round((t[N+2]-a[2])/l*127))),R[C]=H}const{hem:g,hemIndices:S}=nd(t,_,Math.min(_r.most,Math.max(_r.least,l*_r.ofThickness)));return{key:i,positions:new Float32Array(w),normals:new Int8Array(b),indices:R,edges:new Float32Array(m.flat()),hem:g,hemIndices:S,min:a,max:o}}function nd(i,e,t){const n=new Map,s=new Map;for(const[h,d]of e)n.set(h,d),s.set(d,h);const r=[],a=[],o=new Map,l=(h,d)=>{const u=i[3*d]-i[3*h],f=i[3*d+1]-i[3*h+1],p=Math.hypot(u,f)||1;return[f/p,-u/p]},c=new Map;for(const h of n.keys()){if(c.has(h))continue;let d=0;const u=[];for(let p=h;p!==void 0&&!c.has(p);p=n.get(p)){const x=n.get(p)??h;u.push(p),c.set(p,0),d+=(i[3*p]*i[3*x+1]-i[3*x]*i[3*p+1])/2}const f=d<0?Math.min(t,.3*Math.sqrt(-d)):Math.min(t,.5*Math.sqrt(d));for(const p of u)c.set(p,f)}for(const h of n.keys()){const d=l(s.get(h)??h,h),u=l(h,n.get(h)),f=d[0]+u[0],p=d[1]+u[1],x=f*f+p*p,m=2/Math.max(.5,x)*c.get(h);o.set(h,r.length/4),r.push(i[3*h],i[3*h+1],i[3*h+2],1,i[3*h]+f*m,i[3*h+1]+p*m,i[3*h+2],0)}for(const[h,d]of e){const u=o.get(h),f=o.get(d);f!==void 0&&a.push(u,u+1,f+1,u,f+1,f)}return{hem:new Float32Array(r),hemIndices:new Uint32Array(a)}}const Yo=.42,sa={light:"#6d28d9",dark:"#a78bfa"},id=(i,e)=>!!i&&[i,e].map(({look:{x:t,y:n,w:s,h:r,angle:a},words:o})=>JSON.stringify([t,n,s,r,a,o])).every((t,n,s)=>t===s[0]);class sd{constructor(e,t,n){this.scene=e,this.parts=new Map,this.cuts=[],this.flats=[],this.lines=[],this.space={mmPerUnit:null,unit:"mm",thickness:null},this.ghosts=new Map,this.dark=!1,this.accent=[.18,.44,.93],this.changes=new Map,this.selected=new Set,this.hover="",this.hidden=new Set,this.faded=new Set,this.spread=0,this.plain=!1,this.notes=new Map,this.entries=[],this.index=new Map,this.moves=new Map,this.layerOfPart=new Map,this.layerOfNote=new Map,this.partOfNote=new Map,this.restingOn=new Map,this.alphas=new Map,this.ends=new Map,this.drawnLines=[],this.polygons=new WeakMap,this.pen=document.createElement("canvas").getContext("2d"),this.shapesNow="",this.fonts=0,this.surfaceOffset=s=>this.moveOf(this.layerOfPart.get(s.id)??mn),this.noteOf=s=>this.notes.get(s)?.look,this.partOf=s=>this.partOfNote.get(s),this.cutOf=s=>this.cuts.find(r=>r.noteId===s),this.corner=(s,r)=>[s.origin[0]+r[0],s.origin[1]+r[1],s.origin[2]+r[2]],this.origin=null,this.title="",this.boardBox=s=>s.box?{x:s.box.x,y:s.box.y,w:s.box.width,h:s.box.height}:s.reason==="board"&&s.noteId==="main"&&this.origin?{...this.origin,w:640,h:400}:null,this.tallOf=s=>{const r=s.part&&!s.ghost?this.changeOf(s.part):void 0;return r?.thickness!==void 0?r.thickness/Math.max(1e-6,s.part.thickness):1},this.wantedAlpha=s=>(s.ghost?Yo:1)*(this.hidden.has(s.layer)?0:this.faded.has(s.layer)?.16:1),this.stuck="",this.laid=[],this.wordCorners=s=>this.laid.flatMap(({item:r,x:a,y:o,z:l,w:c,h,angle:d})=>{const u=this.entries[r];if(!u||this.alphaOf(u)<.5)return[];const[f,p,x]=this.placeOf(u),m=d*Math.PI/180,_=Math.cos(m),y=Math.sin(m);return[[-1,-1,1,-1,1,1,-1,1]].map(w=>[0,2,4,6].map(b=>{const R=w[b]*c/2,E=w[b+1]*h/2;return[f+a+R*_-E*y,p+o-R*y-E*_,(x+l*this.tallOf(u))*s]}))}),this.homeless=new Set,this.lying=new WeakMap,this.sourceOf=s=>this.notes.get(s.ghost?`ghost
${s.ghost}
${s.part.id}`:s.note.id)?.source??"",this.hit=(s,r=1)=>es(this.targets(),s,r),this.holdsOthers=s=>this.restingOn.has(s.id),this.plans=new WeakMap,this.words=new na(2048,t?768:1024),this.fills=new na(2048,1024),this.pictures=new Ou(n)}fontsArrived(){this.fonts++;for(const e of this.notes.values())e.source=""}read(e,t){const n=t&&new Set(t),s=new Set;for(const r of e.nodes){const a=String(r.options.id);s.add(a),!(n&&!n.has(a)&&this.notes.has(a))&&this.readOne(a,r)}for(const r of this.notes.keys())!s.has(r)&&!r.startsWith(`ghost
`)&&this.notes.delete(r);this.ends.clear(),this.readEnds(e)}*reading(e){for(const t of e.nodes)yield this.readOne(String(t.options.id),t)}readOne(e,t){const n=JSON.stringify(t.options);if(this.notes.get(e)?.source===n)return;const s=Pu(t);this.notes.set(e,{look:s,words:Mc(s,this.pen),source:n})}readEnds(e){for(const t of e.nodes)for(const n of t.relationships?.associations??[]){const s=String(n.parentId??t.options.id),r=String(n.targetPoint?s:n.childId);this.ends.set(String(n.id??`${s}->${r}`),{from:s,to:r,label:n.label?String(n.label):void 0,share:Number.isFinite(n.labelPosition)?n.labelPosition:.5,size:Number.isFinite(n.labelFontSize)?n.labelFontSize:13})}}setSelection(){this.setLines(),this.place()}setBuild(e,t){this.parts=e,this.cuts=t.cuts.map(n=>({...n,solidIds:n.solidIds.filter(s=>e.has(s))})),this.flats=t.flats.filter(n=>n.reason!=="hidden"&&n.reason!=="comment"),this.lines=t.lines,this.space=t.space,this.partOfNote.clear(),this.restingOn.clear(),this.lying=new WeakMap,this.homeless.clear();for(const n of e.values()){for(const s of n.noteIds)this.partOfNote.set(s,n);n.restsOn&&this.restingOn.set(n.restsOn,[...this.restingOn.get(n.restsOn)??[],n])}this.setLayers(t.layers??[]),this.compose()}setLayers(e){this.moves=new Map(e.map(t=>[t.id,t.apart])),this.layerOfPart=new Map(e.flatMap(t=>t.solidIds.map(n=>[n,t.id]))),this.layerOfNote=new Map(e.flatMap(t=>t.noteIds.map(n=>[n,t.id])))}setGhost(e,t,n){const s=new Set(e.noteIds);for(const a of e.slate.nodes)s.has(String(a.options.id))&&this.readOne(`ghost
${e.id}
${a.options.id}`,a);const r=new Set(this.lines.map(a=>a.id));this.ghosts.set(e.id,{ghost:e,parts:t.filter(a=>a.noteIds.some(o=>s.has(o))),lines:n.filter(a=>!r.has(a.id))}),this.readEnds(e.slate),this.compose()}dropGhosts(e){for(const t of this.ghosts.keys())if(!e.has(t)){this.ghosts.delete(t);for(const n of this.notes.keys())n.startsWith(`ghost
${t}
`)&&this.notes.delete(n)}this.compose()}compose(){const e=[];for(const n of this.parts.values())e.push({key:`p:${n.id}`,part:n,note:this.noteOf(n.id.replace(/#\d+$/,"")),at:n.origin,layer:this.layerOfPart.get(n.id)??mn});for(const[n,{parts:s}]of this.ghosts)for(const r of s){const a=this.parts.get(r.restsOn??"");e.push({key:`g:${n}:${r.id}`,part:r,ghost:n,note:this.notes.get(`ghost
${n}
${r.id}`)?.look,at:r.origin,layer:(a&&this.layerOfPart.get(a.id))??this.layerOfPart.get(r.id)??mn})}for(const n of this.flats){const s=this.noteOf(n.noteId),r=s??this.boardBox(n);r&&e.push({key:`f:${n.noteId}`,flat:n,note:s,at:[r.x+r.w/2,-(r.y+r.h/2),n.z],layer:this.layerOfNote.get(n.noteId)??mn})}for(const n of this.lines)this.ends.get(n.id)?.label&&e.push({key:`l:${n.id}`,at:[0,0,0],layer:mn});this.entries=e,this.index=new Map(e.map((n,s)=>[n.key,s]));for(const n of this.alphas.keys())this.index.has(n)||this.alphas.delete(n);const t=e.map(n=>`${n.key}
${n.part?.shape.key??""}`).join(`

`);this.setLines(),t!==this.shapesNow?(this.shapesNow=t,this.scene.setItems(this.placed()),this.keepWritten()):this.scene.moveItems(this.placed())}keepWritten(){if(!this.stuck)return;const{words:e,fills:t,stickers:n}=this.toDraw(()=>0),s=new Map([...e,...t].map(({key:r,mark:a})=>[r,a]));this.stick(n.filter(({key:r,from:a})=>this[a].slots.get(r)?.mark===s.get(r)))}readBoards(e){const t=e.options.workshopOrigin;this.origin=Number.isFinite(t?.x)&&Number.isFinite(t?.y)?t:null,this.title=String(e.creative?.model?.workshop?.title??"Smart component")}lift(e,t=0){const n=this.changeOf(e);if(n?.base!==void 0)return n.base-e.base;const s=e.restsOn?this.parts.get(e.restsOn):void 0;if(!s||t>50)return 0;const r=this.changeOf(s);return this.lift(s,t+1)+(r?.thickness!==void 0?r.thickness-s.thickness:0)}changeOf(e){if(this.changes.size)for(const t of e.noteIds){const n=this.changes.get(t);if(n)return n}}moveOf(e){const t=this.moves.get(e);return t&&this.spread?[t[0]*this.spread,t[1]*this.spread,t[2]*this.spread]:[0,0,0]}placeOf(e){const t=this.moveOf(e.layer);let[n,s,r]=e.at;if(e.part&&!e.ghost){const a=this.changeOf(e.part);n+=a?.dx??0,s+=a?.dy??0,r+=this.lift(e.part)}else if(e.flat){const a=this.changes.get(e.flat.noteId),o=this.parts.get(e.flat.restsOn??"");n+=a?.dx??0,s+=a?.dy??0,o&&(r+=this.lift(o)+((this.changeOf(o)?.thickness??o.thickness)-o.thickness))}return[n+t[0],s+t[1],r+t[2]]}alphaOf(e){let t=this.alphas.get(e.key);return t===void 0&&this.alphas.set(e.key,t=this.wantedAlpha(e)),t}fade(e){let t=!1;for(const n of this.entries){const s=this.wantedAlpha(n),r=this.alphaOf(n);if(r===s)continue;const a=Math.abs(s-r)<=e/220?s:r+Math.sign(s-r)*(e/220);this.alphas.set(n.key,a),t=!0}return t}items(){const e=bi(this.dark?sa.dark:sa.light);return this.entries.map(t=>{const{part:n,note:s}=t,r=!!(n&&!t.ghost&&n.noteIds.some(l=>this.selected.has(l))),a=n&&!t.ghost?this.changeOf(n):void 0,o=n&&s?.rich?this.fills.slots.get(t.key):void 0;return{shape:n?.shape??null,at:this.placeOf(t),tall:this.tallOf(t),color:n?.color??[0,0,0],alpha:this.alphaOf(t)*(n?.color[3]??1),mark:a?.color??(r?this.accent:t.ghost?e:t.key===this.hover?this.accent:null),marked:a?.color||r?1:.5,border:n&&s?.border&&n.noteIds.length===1&&!/#\d+$/.test(n.id)?{...s.border,color:bi(s.border.color)}:null,fill:n&&s?.rich?{uv:o?this.fills.uv(o):[0,0,0,0],x:s.x+s.w/2-t.at[0],y:-(s.y+s.h/2)-t.at[1],w:s.w,h:s.h,angle:s.angle}:null}})}place(){this.scene.moveItems(this.placed())}placed(){const e=this.items();return this.placeLines(e),e}setLines(){const e=this.cuts.filter(n=>this.selected.has(n.noteId));this.drawnLines=[...this.lines.map(n=>({line:n,ghost:!1,length:1})),...[...this.ghosts.values()].flatMap(n=>n.lines.map(s=>({line:s,ghost:!0,length:1}))),...e.flatMap(n=>n.regions.flatMap(s=>[s.outer,...s.holes]).map(s=>({line:{id:`cut:${n.noteId}`,path:s,width:3,z:this.cutLevel(n),color:Array.from(this.accent),heads:[]},ghost:!1,cut:n,length:1})))];const t=ju(this.drawnLines.map(n=>n.line));this.drawnLines.forEach((n,s)=>{n.length=t.lengths[s]}),this.scene.setRibbons(t)}cutLevel(e){const t=e.solidIds.map(n=>this.parts.get(n)).filter(n=>!!n);return t.length?Math.max(...t.map(n=>n.base+n.thickness))+.2:.2}endMove(e,t){const n=e!==void 0?this.partOfNote.get(e):void 0,s=e!==void 0?this.changes.get(e):void 0,r=this.moveOf(this.layerOfNote.get(e??"")??t);return[r[0]+(s?.dx??0),r[1]+(s?.dy??0),r[2]+(n?this.lift(n):0)]}heightOf(e){const t=e!==void 0?this.partOfNote.get(e):void 0;return t?this.changeOf(t)?.thickness??t.thickness:0}alphaOfNote(e){const t=e!==void 0?this.partOfNote.get(e):void 0,n=t?this.index.get(`p:${t.id}`):void 0;return n===void 0?1:this.alphaOf(this.entries[n])}placeLines(e){const t=this.drawnLines.map(({line:n,ghost:s,cut:r,length:a})=>{const o=r?{from:r.noteId,to:r.noteId}:this.ends.get(n.id),[l,c]=n.zEnds??[n.z,n.z],h=r?.solidIds[0],d=h?this.parts.get(h):void 0,u=this.layerOfPart.get(h??"")??mn,f=d?this.lift(d)+((this.changeOf(d)?.thickness??d.thickness)-d.thickness):0,p=this.endMove(o?.from,u),x=this.endMove(o?.to,u),m=l+p[2]-c-x[2];return!r&&this.spread&&this.layerOfNote.get(o?.from??"")!==this.layerOfNote.get(o?.to??"")&&((m>0?x:p)[2]+=this.spread*this.heightOf(m>0?o?.to:o?.from)),{from:[p[0],p[1],l+p[2]+f],to:[x[0],x[1],c+x[2]+f],color:n.color,half:Math.max(.25,n.width/2),length:a,alpha:(s?Yo+.2:1)*(n.color[3]??1)*Math.min(this.alphaOfNote(o?.from),this.alphaOfNote(o?.to))}});this.lines.forEach((n,s)=>{const r=this.index.get(`l:${n.id}`),a=this.ends.get(n.id);if(r===void 0||!a)return;const o=Math.min(.95,Math.max(.05,a.share)),l=Qu(this.path(n),o),{from:c,to:h,alpha:d}=t[s];e[r].at=[l[0]+c[0]+(h[0]-c[0])*o,l[1]+c[1]+(h[1]-c[1])*o,c[2]+(h[2]-c[2])*o],e[r].alpha=d}),this.scene.moveLines(t)}path(e){let t=this.polygons.get(e);return t||this.polygons.set(e,t=Tc(e)),t}paint(e,t){const n=this.toDraw((a,o,l)=>a.key.startsWith("l:")||t(this.placeOf(a),l)?e:Math.min(e,1)*.4),s=this.words.update(n.words),r=this.fills.update(n.fills);return s&&this.scene.sheet("uWordSheet",this.words.canvas),r&&this.scene.sheet("uFills",this.fills.canvas),!this.stick(n.stickers)&&!s&&!r?!1:(this.place(),!0)}stick(e){this.laid=e.filter(({from:s})=>s==="words").map(({sticker:s})=>s);const t=this.stickersOf({stickers:e},this.words,this.fills),n=JSON.stringify(t);return n===this.stuck?!1:(this.stuck=n,this.scene.setStickers(t),!0)}stickersOf({stickers:e},t,n){return e.flatMap(({sticker:s,key:r,from:a})=>{const o=a==="words"?t:n,l=o.slots.get(r);return l?[{...s,uv:o.uv(l)}]:[]})}toDraw(e){const t=[],n=[],s=[],r=this.dark?1:0;return this.entries.forEach((a,o)=>{const{part:l,flat:c,note:h}=a,d=l?l.shape.max[2]:0,u=p=>e(a,o,p);if(a.key.startsWith("l:")){this.label(a,o,u(100),t,s);return}if(c&&!h){const p=this.boardBox(c);if(!p)return;const x=a.key;n.push({key:x,mark:`${this.title}${r}${p.w}x${p.h}`,w:p.w,h:p.h,scale:u(p.w+p.h),paint:m=>Hu(m,p.w,p.h,this.title,this.dark)}),s.push({key:x,from:"fills",sticker:{item:o,x:0,y:0,z:0,w:p.w,h:p.h,angle:0,kind:"fill"}});return}if(h&&(h.rich||c)){const p=c&&h.border?h.border.outside+1:0,x=h.w+2*p,m=h.h+2*p,_=nr(h).map(w=>(this.pictures.get(w),this.pictures.ready(w))).join(),y=l?`rgb(${l.color.slice(0,3).map(w=>Math.round(w*255)).join()})`:"";n.push({key:a.key,mark:`${this.fonts}${_}${this.sourceOf(a)}`,w:x,h:m,scale:u(h.w+h.h),paint:w=>{w.translate(p,p),l?Gu(w,h,this.pictures,y):bc(w,h,this.pictures)}}),c&&s.push({key:a.key,from:"fills",sticker:{item:o,x:0,y:0,z:0,w:x,h:m,angle:h.angle,kind:"fill"}})}if(this.plain)return;const f=l?/#\d+$/.test(l.id)?[]:l.noteIds:[c.noteId];for(const p of f){const x=a.ghost?`ghost
${a.ghost}
${p}`:p,m=this.notes.get(x),_=m?.words;if(!m||!_||a.ghost&&id(this.notes.get(p),m))continue;const{look:y}=m,w=3,b=_.box.w+2*w,R=_.box.h+2*w,E=`${a.key}
${p}`;t.push({key:E,mark:`${this.fonts}${JSON.stringify(_)}`,w:b,h:R,scale:u(b+R),paint:L=>{L.translate(w-_.box.x,w-_.box.y),Nu(L,_)}});const g=_.box.x+_.box.w/2-y.w/2,S=_.box.y+_.box.h/2-y.h/2,C=y.angle*Math.PI/180,T=l&&!a.ghost?this.clear(l,y,{x:g,y:S,w:b/2,h:R/2}):{x:g,y:S,k:1};if(p===l?.id&&this.homeless[T?"delete":"add"](p),!T)continue;const D=y.x+y.w/2+T.x*Math.cos(C)-T.y*Math.sin(C),N=-(y.y+y.h/2+T.x*Math.sin(C)+T.y*Math.cos(C));s.push({key:E,from:"words",sticker:{item:o,x:D-a.at[0],y:N-a.at[1],z:d,w:b*T.k,h:R*T.k,angle:y.angle,kind:"words"}})}}),{words:t,fills:n,stickers:s}}clear(e,t,n){let s=this.lying.get(t);return s===void 0&&this.lying.set(t,s=this.findClear(e,t,n)),s}findClear(e,t,n){const s=this.cuts.filter(f=>f.solidIds.includes(e.id)).flatMap(f=>f.regions.map(p=>this.polygon(p.outer)));if(!s.length)return{x:n.x,y:n.y,k:1};const r=t.angle*Math.PI/180,a=Math.cos(r),o=Math.sin(r),l=t.x+t.w/2,c=-(t.y+t.h/2),h=f=>f.map(([p,x])=>[(p-l)*a-(x-c)*o,-(p-l)*o-(x-c)*a]),d=(this.restingOn.get(e.id)??[]).map(({origin:[f,p],shape:{min:x,max:m}})=>h([[f+x[0],p+x[1]],[f+m[0],p+x[1]],[f+m[0],p+m[1]],[f+x[0],p+m[1]]])),u=[{id:"",shape:e.shape,at:[l-e.origin[0],c-e.origin[1],0].map(f=>-f),tall:1}];return Zu(n,t,s.map(h),d,(f,p)=>(es(u,{from:[f*a-p*o,-f*o-p*a,1e6],way:[0,0,-1]})?.point[2]??-1)>e.shape.max[2]-.001)}label(e,t,n,s,r){const a=this.ends.get(e.key.slice(2));if(!a?.label||!this.pen||this.plain)return;const o=`${a.size}px Manrope, Arial, sans-serif`,l=a.label.replace(/\s+/g," ").slice(0,120);this.pen.font=o;const c=this.pen.measureText(l).width+a.size*.9,h=a.size*1.5,d=this.dark?"rgba(27,33,48,.94)":"rgba(255,255,255,.94)",u=this.dark?"#e6ebf6":"#29324a";s.push({key:e.key,mark:`${this.fonts}${l}${a.size}${this.dark}`,w:c,h,scale:n,paint:f=>{f.fillStyle=d,f.beginPath(),f.roundRect?.(0,0,c,h,h/3.4),f.fill(),f.font=o,f.fillStyle=u,f.textAlign="center",f.textBaseline="middle",f.fillText(l,c/2,h*.53)}}),r.push({key:e.key,from:"words",sticker:{item:t,x:0,y:0,z:0,w:c,h,angle:0,kind:"stands"}})}sights(e){const t=[...this.targets()];return n=>es(t,n,e)}*targets(){for(const e of this.entries)e.part&&!e.ghost&&(yield{id:e.key,shape:e.part.shape,at:this.placeOf(e),tall:this.tallOf(e),hidden:this.alphaOf(e)<.1})}find(e,t=1){const n=this.hit(e,t),s=o=>{const l=(o*t-e.from[2])/e.way[2];return Math.abs(e.way[2])>.001&&l>0&&l<(n?.distance??1/0)+.5?{x:e.from[0]+e.way[0]*l,y:e.from[1]+e.way[1]*l,t:l}:null};for(const o of this.cuts){const l=o.solidIds[0],c=this.parts.get(l);if(!c||this.hidden.has(this.layerOfPart.get(l)??mn))continue;const h=this.moveOf(this.layerOfPart.get(l)??mn),d=s(c.base+c.thickness+h[2]);if(d&&o.regions.some(u=>wc(this.polygon(u.outer),d.x-h[0],d.y-h[1])))return{ids:[o.noteId],cut:o,point:[d.x,d.y,(c.base+c.thickness+h[2])*t],key:`c:${o.noteId}`}}let r=null;for(const o of this.entries){if(!o.flat||!o.note||this.hidden.has(o.layer))continue;const l=this.placeOf(o),c=s(l[2]);if(!c)continue;const h=o.note.angle*Math.PI/180,d=c.x-l[0],u=-(c.y-l[1]),f=d*Math.cos(h)+u*Math.sin(h),p=-d*Math.sin(h)+u*Math.cos(h);Math.abs(f)<=o.note.w/2&&Math.abs(p)<=o.note.h/2&&(r={ids:[o.flat.noteId],flat:o.flat,point:[c.x,c.y,l[2]*t],key:o.key})}if(r)return r;const a=n&&this.entries[this.index.get(n.id)??-1];return a?.part?{ids:a.part.noteIds,part:a.part,point:n.point,key:a.key}:null}polygon(e){let t=this.polygons.get(e);return t||this.polygons.set(e,t=Jh(e,.5)),t}surfaceAt(e,t,n=1){let s=[e,t,0],r=-1/0;for(const a of this.entries){if(!a.part||a.ghost||this.alphaOf(a)<.1)continue;const o=this.placeOf(a),l=this.moveOf(a.layer),c=es([{id:"",shape:a.part.shape,at:o,tall:this.tallOf(a)}],{from:[e+l[0],t+l[1],1e6],way:[0,0,-1]});c&&a.at[2]+c.point[2]-o[2]>r&&(r=a.at[2]+c.point[2]-o[2],s=[e+l[0],t+l[1],c.point[2]*n])}return s}onSlate(e){const t=e.part?.id??e.cut?.solidIds[0],n=this.moveOf((t!==void 0?this.layerOfPart.get(t):this.layerOfNote.get(e.ids[0]))??mn);return{x:e.point[0]-n[0],y:-(e.point[1]-n[1])}}boxOf({part:e,flat:t,note:n}){if(e)return e.shape;const{w:s,h:r}=(n??(t&&this.boardBox(t)))||{w:0,h:0};return{min:[-s/2,-r/2,0],max:[s/2,r/2,0]}}corners(e,t=this.spread,n=1){const s=this.spread,r=[];this.spread=t;for(const a of this.entries){if(a.key.startsWith("l:")||this.hidden.has(a.layer))continue;const o=a.part?a.part.noteIds:[a.flat.noteId];if(e&&!o.some(p=>e.has(p)))continue;const[l,c,h]=this.placeOf(a),{min:d,max:u}=this.boxOf(a),f=this.tallOf(a);for(const p of[d[0],u[0]])for(const x of[d[1],u[1]])for(const m of[d[2],u[2]])r.push([l+p,c+x,(h+m*f)*n])}return this.spread=s,r}rim(e){const{shape:t}=e,{min:n,max:s,positions:r}=t,a=this.corners(new Set(e.noteIds)),[o,l]=[Math.min,Math.max].map(h=>[0,1,2].map(d=>h(...a.map(u=>u[d]))));let c=this.plans.get(t);if(!c){const h=new Map,d=(u,f)=>(r[u+f]-n[f])/(s[f]-n[f]||1);for(let u=0;u<r.length;u+=3)h.set(`${r[u]} ${r[u+1]}`,[d(u,0),d(u,1)]);this.plans.set(t,c=[...h.values()])}return c.flatMap(([h,d])=>[o[2],l[2]].map(u=>[o[0]+h*(l[0]-o[0]),o[1]+d*(l[1]-o[1]),u]))}*names(e,t){for(const n of this.entries){const{part:s}=n;if(!s||n.ghost||this.alphaOf(n)<.5||/^Part /.test(s.name))continue;const[r,a,o]=this.placeOf(n),{min:l,max:c}=s.shape,h=s.color;yield{id:s.id,name:s.name,color:`rgb(${Math.round(h[0]*255)},${Math.round(h[1]*255)},${Math.round(h[2]*255)})`,own:[n.key],chosen:s.noteIds.some(d=>this.selected.has(d)),stays:this.homeless.has(s.id),places:Ju([r+l[0],a+l[1],o*e],[r+c[0],a+c[1],(o+c[2]*this.tallOf(n))*e],this.holdsOthers(s),t)}}for(const n of this.cuts){const s=this.parts.get(n.solidIds[0]),r=s&&this.entries[this.index.get(`p:${s.id}`)??-1];if(!n.name||!r||this.alphaOf(r)<.5)continue;const[a,o,l]=this.moveOf(r.layer),c=(this.cutLevel(n)+l)*e,h=n.regions.flatMap(w=>this.polygon(w.outer)),d=this.changes.get(n.noteId),u=h.map(w=>w[0]+a+(d?.dx??0)),f=h.map(w=>w[1]+o+(d?.dy??0)),p=[Math.min(...u),Math.min(...f),c],x=[Math.max(...u),Math.max(...f),c],[m,_]=[(p[0]+x[0])/2,(p[1]+x[1])/2],y=[{at:[m,x[1],c]},{at:[x[0],_,c]},{at:[p[0],_,c]},{at:[m,p[1],c]}];yield{id:`c:${n.noteId}`,name:n.name,color:"var(--sbv-soft)",places:y,own:n.solidIds.map(w=>`p:${w}`),chosen:this.selected.has(n.noteId),stays:!0}}}}class rd{constructor(){this.parts=new Map,this.shapes=new Map}shapeOf({shape:e,mesh:t}){const n=this.shapes.get(e);if(n||!t)return n;const s=td(e,t);return this.shapes.set(e,s),s}*shaping(e){for(const t of e.parts)yield this.shapeOf(t)}take(e){for(const t of e.removed)this.parts.delete(t);for(const t of e.parts){const{mesh:n,shape:s,...r}=t,a=this.shapeOf(t);a&&this.parts.set(t.id,{...r,shape:a})}if(this.shapes.size>400+2*this.parts.size){const t=new Set([...this.parts.values()].map(n=>n.shape.key));for(const n of this.shapes.keys())t.has(n)||this.shapes.delete(n)}return new Map(this.parts)}}const ad=`
.sbv{position:relative;width:100%;height:100%;overflow:hidden;outline:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;
--sbv-paper:#fff;--sbv-ink:#182033;--sbv-soft:#5a6579;--sbv-line:rgba(24,32,51,.14);--sbv-shadow:0 1px 2px rgba(20,28,48,.12),0 6px 18px rgba(20,28,48,.12);--sbv-accent:#2f6fed;--sbv-on-accent:#fff;
font:500 12px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--sbv-ink)}
.sbv[data-dark]{--sbv-paper:#1b2130;--sbv-ink:#eef2fa;--sbv-soft:#a4b0c6;--sbv-line:rgba(226,234,255,.18);--sbv-shadow:0 1px 2px rgba(0,0,0,.4),0 8px 22px rgba(0,0,0,.42);--sbv-accent:#7fb0ff;--sbv-on-accent:#0c1526}
.sbv>canvas,.sbv-back,.sbv-over{position:absolute;inset:0;width:100%;height:100%}
.sbv>canvas{display:block}
.sbv-back{pointer-events:none;opacity:0}
.sbv-over{overflow:hidden;pointer-events:none;contain:strict}
.sbv:focus-visible::after{content:"";position:absolute;inset:0;border:2px solid var(--sbv-accent);pointer-events:none}
.sbv[data-hand=grab]{cursor:grab}.sbv[data-hand=grabbing]{cursor:grabbing}.sbv[data-hand=pointer]{cursor:pointer}.sbv[data-hand=move]{cursor:move}
.sbv-at{position:absolute;left:0;top:0;will-change:transform}
.sbv-hide{visibility:hidden!important}
.sbv-sign{display:flex;align-items:center;gap:6px;box-sizing:border-box;height:24px;max-width:190px;padding:0 9px 0 8px;border-radius:12px;background:var(--sbv-paper);box-shadow:var(--sbv-shadow);white-space:nowrap}
.sbv[data-phone] .sbv-sign{height:19px;font-size:10.5px;gap:5px;padding:0 7px 0 6px}
.sbv-sign i{flex:none;width:8px;height:8px;border-radius:3px;box-shadow:inset 0 0 0 1px var(--sbv-line)}
.sbv-sign b{font-weight:560;overflow:hidden;text-overflow:ellipsis}
.sbv-sign::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:var(--sbv-stem,8px);background:var(--sbv-soft);opacity:.55}
.sbv-sign[data-under]::after{top:auto;bottom:100%}
.sbv-sign[data-chosen]{background:var(--sbv-accent);color:var(--sbv-on-accent)}
.sbv-spine{width:0;border-left:1.5px solid var(--sbv-accent)}
.sbv-tick{height:0;border-top:1.5px dashed var(--sbv-accent);opacity:.65}
.sbv-knob{all:unset;pointer-events:auto;position:absolute;left:0;top:0;box-sizing:border-box;width:28px;height:28px;border-radius:50%;background:var(--sbv-paper);color:var(--sbv-accent);box-shadow:var(--sbv-shadow),inset 0 0 0 1.5px var(--sbv-accent);display:grid;place-items:center;cursor:ns-resize;touch-action:none;transition:background-color .12s,color .12s}
.sbv-knob::before{content:"";position:absolute;inset:-7px;border-radius:50%}
.sbv-knob:hover,.sbv-knob[data-held]{background:var(--sbv-accent);color:var(--sbv-on-accent)}
.sbv-knob:focus-visible{outline:2px solid var(--sbv-accent);outline-offset:3px}
.sbv-knob svg{width:14px;height:14px;display:block}
.sbv-number{all:unset;pointer-events:auto;position:absolute;left:0;top:0;box-sizing:border-box;height:26px;line-height:26px;padding:0 10px;border-radius:13px;background:var(--sbv-paper);color:var(--sbv-ink);box-shadow:var(--sbv-shadow);font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;cursor:text}
.sbv-number:hover{box-shadow:var(--sbv-shadow),inset 0 0 0 1.5px var(--sbv-line)}
.sbv-number:focus-visible{outline:2px solid var(--sbv-accent);outline-offset:2px}
.sbv-number[data-bad]{box-shadow:inset 0 0 0 2px #d6455d}
input.sbv-number{width:92px;user-select:text;-webkit-user-select:text;box-shadow:var(--sbv-shadow),inset 0 0 0 2px var(--sbv-accent)}
.sbv-peer svg{position:absolute;left:0;top:0;overflow:visible;filter:drop-shadow(0 1px 2px rgba(0,0,0,.28))}
.sbv-peer span{position:absolute;left:15px;top:15px;display:flex;align-items:center;gap:5px;height:20px;padding:0 8px;border-radius:4px 10px 10px 10px;color:#fff;font-weight:600;font-size:11px;white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.22)}
.sbv-peer em{font-style:normal;font-size:9px;letter-spacing:.02em;padding:0 4px;border-radius:5px;background:rgba(255,255,255,.26);line-height:13px}
.sbv-ghost{display:flex;align-items:center;gap:4px;height:28px;padding:0 4px 0 10px;border-radius:14px;background:var(--sbv-paper);box-shadow:var(--sbv-shadow),inset 0 0 0 1.5px var(--sbv-ghost,#6d28d9);white-space:nowrap}
.sbv-ghost b{font-weight:600;max-width:220px;overflow:hidden;text-overflow:ellipsis;padding-right:6px}
.sbv-ghost button{all:unset;pointer-events:auto;box-sizing:border-box;height:20px;line-height:20px;padding:0 9px;border-radius:10px;font-weight:600;cursor:pointer}
.sbv-ghost button::before{content:"";position:absolute;top:-8px;bottom:-8px;width:44px}
.sbv-ghost button:first-of-type{background:var(--sbv-ghost,#6d28d9);color:#fff}
.sbv-ghost button:last-of-type{color:var(--sbv-soft)}
.sbv-ghost button:hover{filter:brightness(1.12)}
.sbv-ghost button:focus-visible{outline:2px solid var(--sbv-accent);outline-offset:2px}
.sbv-say{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;function Bn(i,e,t){i.style.transform=`translate(${Math.round(e*2)/2}px, ${Math.round(t*2)/2}px)`}function Pt(i,e,t){const n=document.createElement(i);return n.className=e,t?.append(n),n}const od={up:"M7 11V3M3.5 6.5 7 3l3.5 3.5",down:"M7 3v8M3.5 7.5 7 11l3.5-3.5"};class ld{constructor(e,t){this.events=t,this.input=null,this.state=null,this.showing="thickness",this.box=Pt("div","sbv-handles sbv-hide",e),this.spine=Pt("div","sbv-at sbv-spine",this.box),this.ticks=[0,1].map(()=>Pt("div","sbv-at sbv-tick",this.box)),this.top=this.knob("up",()=>this.state.kind),this.low=this.knob("down",()=>this.state.kind==="depth"?"depth":"base"),this.number=Pt("button","sbv-number",this.box),this.number.type="button",this.number.addEventListener("click",()=>this.type())}knob(e,t){const n=Pt("button","sbv-knob",this.box);return n.type="button",n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.innerHTML=`<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${od[e]}"/></svg>`,n.addEventListener("pointerdown",s=>{s.button||(s.preventDefault(),s.stopPropagation(),n.focus({preventScroll:!0}),this.events.grab(t(),s))}),n.addEventListener("dblclick",s=>{s.stopPropagation(),this.events.nudge(t(),null,!1)}),n.addEventListener("keydown",s=>{const r={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:1,PageDown:-1}[s.key];r&&(s.preventDefault(),s.stopPropagation(),this.events.nudge(t(),r,s.shiftKey||s.key.startsWith("Page")))}),n}set(e,t){if(this.state=e,this.box.classList.toggle("sbv-hide",!e),!e){this.stopTyping();return}this.showing=t??e.kind;const n=this.showing==="base",s=e.kind==="depth",r=s?"Depth":"Thickness";this.top.classList.toggle("sbv-hide",s),this.low.classList.toggle("sbv-hide",!s&&!e.canRaise),this.top.toggleAttribute("data-held",t==="thickness"),this.low.toggleAttribute("data-held",t==="base"||t==="depth");const a=(o,l,c,h)=>{o.setAttribute("aria-label",l),o.setAttribute("aria-valuenow",String(c)),o.setAttribute("aria-valuetext",h)};a(this.top,`Thickness of ${e.name}`,e.value,e.label),s?a(this.low,`Depth of ${e.name}`,e.value,e.label):a(this.low,`Height of ${e.name} above the floor`,e.baseValue,e.baseLabel),this.number.textContent=n?e.baseLabel:e.label,this.number.setAttribute("aria-label",`${r}: ${e.label}. Type a number`)}place(e,t){if(!this.state||(this.box.classList.toggle("sbv-hide",!e),!e))return;const n=24,s=e.x+(e.left?-n:n),{low:r,high:a}=e;Bn(this.spine,s-.75,a),this.spine.style.height=`${Math.max(0,r-a)}px`,this.ticks.forEach((d,u)=>{Bn(d,e.left?s:e.x+3,(u?r:a)-.75),d.style.width=`${n-3}px`});const o=d=>Math.min(t.height-34,Math.max(6,d));Bn(this.top,s-14,o(a-33)),Bn(this.low,s-14,o(r+5));const l=(this.showing==="base"?r+19:(r+a)/2)-13,c=this.input??this.number,h=this.showing==="base"||r-a<30?20:10;e.left?c.style.transform=`translate(${Math.round(s-h)}px, ${Math.round(o(l))}px) translateX(-100%)`:Bn(c,s+h,o(l))}type(){if(this.input||!this.state)return;const e=Pt("input","sbv-number",this.box),t=this.state.kind;this.input=e,e.value=this.state.label.replace(/^[^\d]*$/,""),e.setAttribute("aria-label",this.number.getAttribute("aria-label")??""),e.inputMode="decimal",e.style.transform=this.number.style.transform,this.number.classList.add("sbv-hide"),e.focus({preventScroll:!0}),e.select(),e.addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Escape"&&this.stopTyping(!0),n.key==="Enter"&&(this.events.typed(t,e.value)?this.stopTyping(!0):e.setAttribute("data-bad",""))}),e.addEventListener("input",()=>e.removeAttribute("data-bad")),e.addEventListener("blur",()=>{this.input===e&&(e.value&&!e.hasAttribute("data-bad")&&this.events.typed(t,e.value),this.stopTyping())}),e.addEventListener("pointerdown",n=>n.stopPropagation())}stopTyping(e=!1){const{input:t}=this;this.input=null,t?.remove(),this.number.classList.remove("sbv-hide"),t&&e&&this.number.focus({preventScroll:!0})}}const Ko="http://www.w3.org/2000/svg",cd=i=>typeof CSS<"u"&&CSS.supports?.("color",i)?i:"#64748b";class hd{constructor(e,t){this.host=e,this.onSurface=t,this.drawn=new Map}set(e,t){const n=new Set(e.map(s=>s.id));for(const[s,r]of this.drawn)n.has(s)||(r.el.remove(),this.drawn.delete(s));for(const s of e){let r=this.drawn.get(s.id);(!r||r.peer.name!==s.name||r.peer.color!==s.color||r.peer.agent!==s.agent||r.peer.view!==s.view)&&(r?.el.remove(),r={el:this.make(s),peer:s,at:r?.at??null,to:null},this.drawn.set(s.id,r)),r.peer=s,s.cursor||(r.at=null),t&&(r.at=null)}this.settle()}settle(){for(const e of this.drawn.values())e.to=e.peer.cursor?this.onSurface(e.peer.cursor.x,-e.peer.cursor.y):null}make(e){const t=Pt("div","sbv-at sbv-peer",this.host),n=document.createElementNS(Ko,"svg"),s=cd(e.color);n.setAttribute("width","24"),n.setAttribute("height","24");const r=(a,o,l)=>{const c=document.createElementNS(Ko,o==="none"?"polyline":"polygon");c.setAttribute("points",a),c.setAttribute("fill",o),c.setAttribute("stroke",l),c.setAttribute("stroke-width","1.4"),c.setAttribute("stroke-linejoin","round"),n.append(c)};if(r("0,0 0,17 4.5,13 7.5,19.5 10.5,18 7.5,11.5 13,11.5",s,"#fff"),e.agent&&(r("20,9 26,12.5 26,19.5 20,23 14,19.5 14,12.5",s,"#fff"),r("18,13.5 22,16 18,18.5","none","#fff")),t.append(n),t.dataset.peer=e.id,e.name&&e.name!=="Anonymous"){const a=document.createElement("span"),o=document.createElement("b");if(o.style.fontWeight="inherit",o.textContent=e.name.slice(0,40),a.style.background=s,e.agent&&(a.style.left="30px"),a.append(o),e.view==="3d"){const l=document.createElement("em");l.textContent="3D",a.append(l)}t.append(a)}return t}draw(e,t,n){let s=!1;const r=1-Math.exp(-t/60);for(const a of this.drawn.values()){const{el:o,to:l}=a;if(o.classList.toggle("sbv-hide",!l),!l)continue;const c=a.at??l,h=Math.hypot(l[0]-c[0],l[1]-c[1],l[2]-c[2]);a.at=h<.3?l:[c[0]+(l[0]-c[0])*r,c[1]+(l[1]-c[1])*r,c[2]+(l[2]-c[2])*r],s||(s=a.at!==l);const d=e(a.at);d.x<-200||d.y<-60||d.x>n.width+40||d.y>n.height+40?o.classList.add("sbv-hide"):Bn(o,d.x,d.y)}return s}}const ns={frames:30,few:4,stuck:100,away:2e3};class Rc{constructor(e=ns.frames){this.frames=e,this.took=[]}add(e){e>0&&e<ns.away&&(this.took.push(e),this.took.length>this.frames&&this.took.shift())}get frame(){const{took:e}=this,t=e.reduce((s,r)=>s+r,0),n=(t-Math.max(...e))/(e.length-1);return e.length>=this.frames||e.length>=ns.few&&n>=ns.stuck?n:null}clear(){this.took=[]}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const eo="188",ud=0,Zo=1,dd=2,Ls=1,fd=2,yi=3,ti=0,Lt=1,xt=2,Gn=0,Hi=1,Jo=2,Qo=3,jo=4,Cc=5,Mi=100,pd=101,md=102,gd=103,_d=104,xd=200,ra=201,vd=202,Md=203,Pc=204,qs=205,Sd=206,yd=207,bd=208,Ed=209,wd=210,Ad=211,Td=212,Rd=213,Cd=214,aa=0,oa=1,la=2,Ai=3,ca=4,ha=5,$s=6,ua=7,Lc=0,Pd=1,Ld=2,Tn=0,Ic=1,Dc=2,Nc=3,Uc=4,Fc=5,Oc=6,Bc=7,kc=300,Vn=301,ni=302,Is=303,Ds=304,da=1e3,En=1001,fa=1002,at=1003,xr=1004,el=1005,Ct=1006,Id=1007,ii=1008,Ut=1009,zc=1010,Gc=1011,Vi=1012,to=1013,fn=1014,Wt=1015,pn=1016,no=1017,io=1018,Ti=1020,Hc=35902,Vc=35899,Wc=1021,Xc=1022,en=1023,Pn=1026,yn=1027,qc=1028,so=1029,si=1030,ro=1031,ao=1033,Ns=33776,Us=33777,Fs=33778,Os=33779,pa=35840,ma=35841,ga=35842,_a=35843,xa=36196,va=37492,Ma=37496,Sa=37488,ya=37489,Ys=37490,ba=37491,Ea=37808,wa=37809,Aa=37810,Ta=37811,Ra=37812,Ca=37813,Pa=37814,La=37815,Ia=37816,Da=37817,Na=37818,Ua=37819,Fa=37820,Oa=37821,Ba=36492,ka=36494,za=36495,Ga=36283,Ha=36284,Ks=36285,Va=36286,Dd=3200,tl=0,Nd=1,cn="",Ht="srgb",Zs="srgb-linear",Js="linear",Je="srgb",vr=7680,Ud=519,Fd=512,Od=513,Bd=514,$c=515,kd=516,zd=517,Yc=518,Kc=519,Gd=35044,nl="300 es",tn=2e3,Wi=2001;function Hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vd(){const i=Qs("canvas");return i.style.display="block",i}const il={};function sl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Zc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){const e=i.join(" ");e in il||(il[e]=!0,Ne(...i))}function Wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Xd={[aa]:aa,[la]:$s,[ca]:ca,[Ai]:ha,[oa]:oa,[$s]:la,[ua]:ua,[ha]:Ai};class ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mr=Math.PI/180,Wa=180/Math.PI;function qi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function qd(i,e){return(i%e+e)%e}function Sr(i,e,t){return(1-t)*i+t*e}function Xa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=oo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=oo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const _o=class _o{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_o.prototype.isVector2=!0;let Be=_o;class Pi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let _=1-o;if(m<.9995){const y=Math.acos(m),w=Math.sin(y);_=Math.sin(_*y)/w,o=Math.sin(o*y)/w,l=l*_+u*o,c=c*_+f*o,h=h*_+p*o,d=d*_+x*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+p*o,d=d*_+x*o;const y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*f-c*u,e[t+1]=l*p+h*u+c*d-o*f,e[t+2]=c*p+h*f+o*u-l*d,e[t+3]=h*p-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xo=class xo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xo.prototype.isVector3=!0;let V=xo;const yr=new V,rl=new Pi,vo=class vo{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],m=s[3],_=s[6],y=s[1],w=s[4],b=s[7],R=s[2],E=s[5],g=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*m+o*w+l*E,r[6]=a*_+o*b+l*g,r[1]=c*x+h*y+d*R,r[4]=c*m+h*w+d*E,r[7]=c*_+h*b+d*g,r[2]=u*x+f*y+p*R,r[5]=u*m+f*w+p*E,r[8]=u*_+f*b+p*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(br.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(br.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(br.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vo.prototype.isMatrix3=!0;let De=vo;const br=new De,al=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){const i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Rn(s.r),s.g=Rn(s.g),s.b=Rn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const Ve=Kd();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ei(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let li;class Zd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{li===void 0&&(li=Qs("canvas")),li.width=e.width,li.height=e.height;const s=li.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jd=0;class lo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Er(s[a].image)):r.push(Er(s[a]))}else r=Er(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let Qd=0;const wr=new V;class wt extends ai{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=En,s=En,r=Ct,a=ii,o=en,l=Ut,c=wt.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=qi(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=kc;wt.DEFAULT_ANISOTROPY=1;const Mo=class Mo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=He(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,b=(f+1)/2,R=(_+1)/2,E=(h+u)/4,g=(d+x)/4,S=(p+m)/4;return w>b&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=g/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=g/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mo.prototype.isVector4=!0;let et=Mo;class jd extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends jd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jc extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=at,this.minFilter=at,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ef extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=at,this.minFilter=at,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const tr=class tr{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,p,x,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=p,_[11]=x,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tr().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ci.setFromMatrixColumn(e,0).length(),r=1/ci.setFromMatrixColumn(e,1).length(),a=1/ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,p=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,p=o*h,x=o*d;t[0]=l*h,t[4]=p*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+p,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tf,e,nf)}lookAt(e,t,n){const s=this.elements;return Dt.subVectors(e,t),Dt.lengthSq()===0&&(Dt.z=1),Dt.normalize(),In.crossVectors(n,Dt),In.lengthSq()===0&&(Math.abs(n.z)===1?Dt.x+=1e-4:Dt.z+=1e-4,Dt.normalize(),In.crossVectors(n,Dt)),In.normalize(),is.crossVectors(Dt,In),s[0]=In.x,s[4]=is.x,s[8]=Dt.x,s[1]=In.y,s[5]=is.y,s[9]=Dt.y,s[2]=In.z,s[6]=is.z,s[10]=Dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],m=n[10],_=n[14],y=n[3],w=n[7],b=n[11],R=n[15],E=s[0],g=s[4],S=s[8],C=s[12],T=s[1],D=s[5],N=s[9],L=s[13],F=s[2],W=s[6],$=s[10],G=s[14],Y=s[3],H=s[7],O=s[11],ne=s[15];return r[0]=a*E+o*T+l*F+c*Y,r[4]=a*g+o*D+l*W+c*H,r[8]=a*S+o*N+l*$+c*O,r[12]=a*C+o*L+l*G+c*ne,r[1]=h*E+d*T+u*F+f*Y,r[5]=h*g+d*D+u*W+f*H,r[9]=h*S+d*N+u*$+f*O,r[13]=h*C+d*L+u*G+f*ne,r[2]=p*E+x*T+m*F+_*Y,r[6]=p*g+x*D+m*W+_*H,r[10]=p*S+x*N+m*$+_*O,r[14]=p*C+x*L+m*G+_*ne,r[3]=y*E+w*T+b*F+R*Y,r[7]=y*g+w*D+b*W+R*H,r[11]=y*S+w*N+b*$+R*O,r[15]=y*C+w*L+b*G+R*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],x=e[7],m=e[11],_=e[15],y=l*f-c*u,w=o*f-c*d,b=o*u-l*d,R=a*f-c*h,E=a*u-l*h,g=a*d-o*h;return t*(x*y-m*w+_*b)-n*(p*y-m*R+_*E)+s*(p*w-x*R+_*g)-r*(p*b-x*E+m*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],x=e[13],m=e[14],_=e[15],y=t*o-n*a,w=t*l-s*a,b=t*c-r*a,R=n*l-s*o,E=n*c-r*o,g=s*c-r*l,S=h*x-d*p,C=h*m-u*p,T=h*_-f*p,D=d*m-u*x,N=d*_-f*x,L=u*_-f*m,F=y*L-w*N+b*D+R*T-E*C+g*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/F;return e[0]=(o*L-l*N+c*D)*W,e[1]=(s*N-n*L-r*D)*W,e[2]=(x*g-m*E+_*R)*W,e[3]=(u*E-d*g-f*R)*W,e[4]=(l*T-a*L-c*C)*W,e[5]=(t*L-s*T+r*C)*W,e[6]=(m*b-p*g-_*w)*W,e[7]=(h*g-u*b+f*w)*W,e[8]=(a*N-o*T+c*S)*W,e[9]=(n*T-t*N-r*S)*W,e[10]=(p*E-x*b+_*y)*W,e[11]=(d*b-h*E-f*y)*W,e[12]=(o*C-a*D-l*S)*W,e[13]=(t*D-n*C+s*S)*W,e[14]=(x*w-p*R-m*y)*W,e[15]=(h*R-d*w+u*y)*W,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,_=o*d,y=l*c,w=l*h,b=l*d,R=n.x,E=n.y,g=n.z;return s[0]=(1-(x+_))*R,s[1]=(f+b)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(u+_))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+w)*g,s[9]=(m-y)*g,s[10]=(1-(u+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ci.set(s[0],s[1],s[2]).length();const o=ci.set(s[4],s[5],s[6]).length(),l=ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kt.copy(this);const c=1/a,h=1/o,d=1/l;return Kt.elements[0]*=c,Kt.elements[1]*=c,Kt.elements[2]*=c,Kt.elements[4]*=h,Kt.elements[5]*=h,Kt.elements[6]*=h,Kt.elements[8]*=d,Kt.elements[9]*=d,Kt.elements[10]*=d,t.setFromRotationMatrix(Kt),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=tn,l=!1){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===tn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Wi)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=tn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===tn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Wi)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};tr.prototype.isMatrix4=!0;let ot=tr;const ci=new V,Kt=new ot,tf=new V(0,0,0),nf=new V(1,1,1),In=new V,is=new V,Dt=new V,ll=new ot,cl=new Pi;class ri{constructor(e=0,t=0,n=0,s=ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ri.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sf=0;const hl=new V,hi=new Pi,gn=new ot,ss=new V,Ui=new V,rf=new V,af=new Pi,ul=new V(1,0,0),dl=new V(0,1,0),fl=new V(0,0,1),pl={type:"added"},of={type:"removed"},ui={type:"childadded",child:null},Ar={type:"childremoved",child:null};let Tr=!0,Rr=!0;class Xt extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new V,t=new ri,n=new Pi,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new De}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Tr,this.matrixWorldAutoUpdate=Rr,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.multiply(hi),this}rotateOnWorldAxis(e,t){return hi.setFromAxisAngle(e,t),this.quaternion.premultiply(hi),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return hl.copy(e).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ss.copy(e):ss.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ui.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Ui,ss,this.up):gn.lookAt(ss,Ui,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(gn),this.quaternion.premultiply(hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),ui.child=e,this.dispatchEvent(ui),ui.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(of),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,e,rf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ui,af,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tr}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tr=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rr=e}}Xt.DEFAULT_UP=new V(0,1,0);class rs extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lf={type:"move"};class Cr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),_=this._getHandJoint(c,x);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new rs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zt={h:0,s:0,l:0},Yn={h:0,s:0,l:0};function Pr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=qd(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pr(a,r,e+1/3),this.g=Pr(a,r,e),this.b=Pr(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=jc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return Ve.workingToColorSpace(Et.copy(this),e),Math.round(He(Et.r*255,0,255))*65536+Math.round(He(Et.g*255,0,255))*256+Math.round(He(Et.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Et.copy(this),t);const n=Et.r,s=Et.g,r=Et.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Ht){Ve.workingToColorSpace(Et.copy(this),e);const t=Et.r,n=Et.g,s=Et.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zt),this.setHSL(Zt.h+e,Zt.s+t,Zt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zt),e.getHSL(Yn),Zt.s===0&&(Zt.h=Yn.h),Yn.s===0&&(Yn.h=Zt.h);const n=Sr(Zt.h,Yn.h,t),s=Sr(Zt.s,Yn.s,t),r=Sr(Zt.l,Yn.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new $e;$e.NAMES=jc;class cf extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new V,_n=new V,Lr=new V,xn=new V,di=new V,fi=new V,ml=new V,Ir=new V,Dr=new V,Nr=new V,Ur=new et,Fr=new et,Or=new et;class kn{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jt.subVectors(e,t),s.cross(Jt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jt.subVectors(s,t),_n.subVectors(n,t),Lr.subVectors(e,t);const a=Jt.dot(Jt),o=Jt.dot(_n),l=Jt.dot(Lr),c=_n.dot(_n),h=_n.dot(Lr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xn.x),l.addScaledVector(a,xn.y),l.addScaledVector(o,xn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ur.setScalar(0),Fr.setScalar(0),Or.setScalar(0),Ur.fromBufferAttribute(e,t),Fr.fromBufferAttribute(e,n),Or.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ur,r.x),a.addScaledVector(Fr,r.y),a.addScaledVector(Or,r.z),a}static isFrontFacing(e,t,n,s){return Jt.subVectors(n,t),_n.subVectors(e,t),Jt.cross(_n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Jt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;di.subVectors(s,n),fi.subVectors(r,n),Ir.subVectors(e,n);const l=di.dot(Ir),c=fi.dot(Ir);if(l<=0&&c<=0)return t.copy(n);Dr.subVectors(e,s);const h=di.dot(Dr),d=fi.dot(Dr);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(di,a);Nr.subVectors(e,r);const f=di.dot(Nr),p=fi.dot(Nr);if(p>=0&&f<=p)return t.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fi,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return ml.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(ml,o);const _=1/(m+x+u);return a=x*_,o=u*_,t.copy(n).addScaledVector(di,a).addScaledVector(fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $i{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(r,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),as.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),as.copy(n.boundingBox)),as.applyMatrix4(e.matrixWorld),this.union(as)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fi),os.subVectors(this.max,Fi),pi.subVectors(e.a,Fi),mi.subVectors(e.b,Fi),gi.subVectors(e.c,Fi),!Br(hf,pi,mi,gi,os)))return!1;Dn.subVectors(mi,pi),Nn.subVectors(gi,mi),Kn.subVectors(pi,gi);let t=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-Kn.z,Kn.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,Kn.z,0,-Kn.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-Kn.y,Kn.x,0];return Br(t,pi,mi,gi,os)?(ls.crossVectors(Dn,Nn),t=[ls.x,ls.y,ls.z],Br(t,pi,mi,gi,os)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const vn=[new V,new V,new V,new V,new V,new V,new V,new V],Qt=new V,as=new $i,pi=new V,mi=new V,gi=new V,Dn=new V,Nn=new V,Kn=new V,Fi=new V,os=new V,ls=new V,Zn=new V,hf=[1,0,0,0,1,0,0,0,1];function Br(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zn.fromArray(i,r);const o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),l=e.dot(Zn),c=t.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ut=new V,cs=new Be;let uf=0;class Cn extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gd,this.updateRanges=[],this.gpuType=Wt,this.version=0,this._normalizationScale=e!==void 0?oo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cs.fromBufferAttribute(this,t),cs.applyMatrix3(e),this.setXY(t,cs.x,cs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix3(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyMatrix4(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.applyNormalMatrix(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ut.fromBufferAttribute(this,t),ut.transformDirection(e),this.setXYZ(t,ut.x,ut.y,ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yd(e,this.array)}}class df extends Cn{constructor(e,t,n){super(new Int8Array(e),t,n)}}class eh extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wi extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class pt extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ff=new $i,Oi=new V,kr=new V;class co{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oi.subVectors(e,this.center);const t=Oi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oi.copy(e.center).add(kr)),this.expandByPoint(Oi.copy(e.center).sub(kr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pf=0;const Gt=new ot,zr=new Xt,_i=new V,Nt=new $i,Bi=new $i,rn=new V,hs=new V,us=new V;class Ft extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?wi:eh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return zr.lookAt(e),zr.updateMatrix(),this.applyMatrix4(zr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Nt.setFromBufferAttribute(r),this.morphTargetsRelative?(hs.addVectors(this.boundingBox.min,Nt.min),us.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(hs),this.boundingBox.expandByPoint(us)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const n=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Bi.setFromBufferAttribute(o),this.morphTargetsRelative?(hs.addVectors(Nt.min,Bi.min),us.addVectors(Nt.max,Bi.max),Nt.expandByPoint(hs),Nt.expandByPoint(us)):(Nt.expandByPoint(Bi.min),Nt.expandByPoint(Bi.max))}Nt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)rn.fromBufferAttribute(o,c),l&&(_i.fromBufferAttribute(e,c),rn.add(_i)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new V,l[C]=new V;const h=new V,d=new V,u=new V,f=new Be,p=new Be,x=new Be,m=new V,_=new V;function y(C,T,D){c[C]=c[T]=c[D]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),p.sub(f),x.sub(f);const N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(N),_.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(N),o[C].add(m),o[T].add(m),o[D].add(m),l[C].add(_),l[T].add(_),l[D].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,T=w.length;C<T;++C){const D=w[C],N=D.start,L=D.count;for(let F=N,W=Math.min(e.count,N+L);F<W;F+=3)y(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new V,R=new V,E=new V,g=new V;function S(C){E.fromBufferAttribute(s,C),g.copy(E);const T=o[C];b.copy(T),b.sub(E.multiplyScalar(E.dot(T))).normalize(),b.lengthSq()===0&&(Math.abs(g.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(g,b).normalize()),R.crossVectors(g,T);const N=R.dot(l[C])<0?-1:1;a.setXYZW(C,b.x,b.y,b.z,N)}for(let C=0,T=n.count;C<T;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let _=0;_<h;_++)u[p++]=c[f++]}return new Cn(u,h,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gr=new V,mf=new V,gf=new De;class On{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Gr.subVectors(n,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Gr),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gf.getNormalMatrix(e),s=this.coplanarPoint(Gr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _f=0;class ir extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Hi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=qs,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Mn=new V,Hr=new V,ds=new V,fs=new V;class xf{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hr.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(Hr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),l=-fs.dot(ds),c=fs.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hr).addScaledVector(ds,u),f}intersectSphere(e,t){if(e.radius<0)return null;Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,_=n.x-a.x,y=n.y-a.y,w=n.z-a.z,b=Math.abs(l),R=Math.abs(c),E=Math.abs(h);let g,S,C,T,D,N,L,F,W,$,G,Y;if(b>=R&&b>=E?(C=l,N=d,W=p,Y=_,l>=0?(g=c,S=h,T=u,D=f,L=x,F=m,$=y,G=w):(g=h,S=c,T=f,D=u,L=m,F=x,$=w,G=y)):R>=E?(C=c,N=u,W=x,Y=y,c>=0?(g=h,S=l,T=f,D=d,L=m,F=p,$=w,G=_):(g=l,S=h,T=d,D=f,L=p,F=m,$=_,G=w)):(C=h,N=f,W=m,Y=w,h>=0?(g=l,S=c,T=d,D=u,L=p,F=x,$=_,G=y):(g=c,S=l,T=u,D=d,L=x,F=p,$=y,G=_)),C===0)return null;const H=g/C,O=S/C,ne=1/C,fe=T-H*N,Ce=D-O*N,K=L-H*W,he=F-O*W,pe=$-H*Y,Ee=G-O*Y,ue=pe*he-Ee*K,Pe=fe*Ee-Ce*pe,Ye=K*Ce-he*fe;if(s){if(ue<0||Pe<0||Ye<0)return null}else if((ue<0||Pe<0||Ye<0)&&(ue>0||Pe>0||Ye>0))return null;const Ae=ue+Pe+Ye;if(Ae===0)return null;const Ze=ne*(ue*N+Pe*W+Ye*Y);return(Ae>0?Ze<0:Ze>0)?null:this.at(Ze/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vf extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gl=new ot,Jn=new xf,ps=new co,_l=new V,ms=new V,gs=new V,_s=new V,xl=new V,vl=new V,Ml=new V,xs=new Be,vs=new Be,Ms=new Be,Vr=new et,Ss=new et,Sl=new V,ys=new V;class dn extends Xt{constructor(e=new Ft,t=new vf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){Ss.setScalar(0);for(let c=0,h=a.length;c<h;c++){const d=l[c];d!==0&&(Vr.fromBufferAttribute(a[c],t),o?Ss.addScaledVector(Vr,d):Ss.addScaledVector(Vr.sub(n),d))}n.add(Ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere),ps.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(ps.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(ps,_l)===null||Jn.origin.distanceToSquared(_l)>(e.far-e.near)**2))&&(gl.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(gl),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],_=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=w;b<R;b+=3){const E=o.getX(b),g=o.getX(b+1),S=o.getX(b+2);s=bs(this,_,e,n,c,h,d,E,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){const y=o.getX(m),w=o.getX(m+1),b=o.getX(m+2);s=bs(this,a,e,n,c,h,d,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){const m=u[p],_=a[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=w;b<R;b+=3){const E=b,g=b+1,S=b+2;s=bs(this,_,e,n,c,h,d,E,g,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,_=x;m<_;m+=3){const y=m,w=m+1,b=m+2;s=bs(this,a,e,n,c,h,d,y,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Mf(i,e,t,n,s,r,a,o){let l;if(e.side===Lt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ti,o),l===null)return null;ys.copy(o),ys.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ys);return c<t.near||c>t.far?null:{distance:c,point:ys.clone(),object:i}}function bs(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ms),i.getVertexAttribute("position",l,gs),i.getVertexAttribute("position",c,_s);const h=Mf(i,e,t,n,ms,gs,_s,Sl);if(h){const d=new V;kn.getBarycoord(Sl,ms,gs,_s,d),s&&(i.getVertexAttribute("uv",o,xs),i.getVertexAttribute("uv",l,vs),i.getVertexAttribute("uv",c,Ms),h.uv=new Be().addScaledVector(xs,d.x).addScaledVector(vs,d.y).addScaledVector(Ms,d.z)),r&&(i.getVertexAttribute("uv1",o,xs),i.getVertexAttribute("uv1",l,vs),i.getVertexAttribute("uv1",c,Ms),h.uv1=new Be().addScaledVector(xs,d.x).addScaledVector(vs,d.y).addScaledVector(Ms,d.z)),a&&(i.getVertexAttribute("normal",o,xl),i.getVertexAttribute("normal",l,vl),i.getVertexAttribute("normal",c,Ml),h.normal=new V().addScaledVector(xl,d.x).addScaledVector(vl,d.y).addScaledVector(Ml,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new V,materialIndex:0};kn.getNormal(ms,gs,_s,u.normal),h.face=u,h.barycoord=d}return h}class th extends wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=at,h=at,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qn=new co,Sf=new Be(.5,.5),Es=new V;class Xi{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],_=r[11],y=r[12],w=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,_-p,R-y).normalize(),s[1].setComponents(c+a,f+h,_+p,R+y).normalize(),s[2].setComponents(c+o,f+d,_+x,R+w).normalize(),s[3].setComponents(c-o,f-d,_-x,R-w).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,f-u,_-m,R-b).normalize();else if(s[4].setComponents(c-l,f-u,_-m,R-b).normalize(),t===tn)s[5].setComponents(c+l,f+u,_+m,R+b).normalize();else if(t===Wi)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){Qn.center.set(0,0,0);const t=Sf.distanceTo(e.center);return Qn.radius=.7071067811865476+t,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Es.x=s.normal.x>0?e.max.x:e.min.x,Es.y=s.normal.y>0?e.max.y:e.min.y,Es.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yl=new ot;class ho{constructor(){this.coordinateSystem=tn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new ho().copy(this)}}class nh extends wt{constructor(e=[],t=Vn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class yf extends wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ri extends wt{constructor(e,t,n=fn,s,r,a,o=at,l=at,c,h=Pn,d=1){if(h!==Pn&&h!==yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ih extends Ri{constructor(e,t=fn,n=Vn,s,r,a=at,o=at,l,c=Pn){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class sh extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yi extends Ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function p(x,m,_,y,w,b,R,E,g,S,C){const T=b/g,D=R/S,N=b/2,L=R/2,F=E/2,W=g+1,$=S+1;let G=0,Y=0;const H=new V;for(let O=0;O<$;O++){const ne=O*D-L;for(let fe=0;fe<W;fe++){const Ce=fe*T-N;H[x]=Ce*y,H[m]=ne*w,H[_]=F,c.push(H.x,H.y,H.z),H[x]=0,H[m]=0,H[_]=E>0?1:-1,h.push(H.x,H.y,H.z),d.push(fe/g),d.push(1-O/S),G+=1}}for(let O=0;O<S;O++)for(let ne=0;ne<g;ne++){const fe=u+ne+W*O,Ce=u+ne+W*(O+1),K=u+(ne+1)+W*(O+1),he=u+(ne+1)+W*O;l.push(fe,Ce,he),l.push(Ce,K,he),Y+=6}o.addGroup(f,Y,C),f+=Y,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ki extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],p=[],x=[],m=[];for(let _=0;_<h;_++){const y=_*u-a;for(let w=0;w<c;w++){const b=w*d-r;p.push(b,-y,0),x.push(0,0,1),m.push(w/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){const w=y+c*_,b=y+c*(_+1),R=y+1+c*(_+1),E=y+1+c*_;f.push(w,b,E),f.push(b,R,E)}this.setIndex(f),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(x,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ci(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(bl(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bl(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tt(i){const e={};for(let t=0;t<i.length;t++){const n=Ci(i[t]);for(const s in n)e[s]=n[s]}return e}function bl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}const ah={clone:Ci,merge:Tt};var Ef=`void main() {
gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.0);
}`,wf=`void main() {
gl_FragColor=vec4(1.0,0.0,0.0,1.0);
}`;class Wn extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new De().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Af extends Wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Tf extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rf extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Cf extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Wr=new ot,El=new V,wl=new V;class Pf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Ut,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;El.setFromMatrixPosition(e.matrixWorld),t.position.copy(El),wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Wi||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ws=new V,As=new Pi,an=new V;class oh extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ws,As,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ws,As,an.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ws,As,an),an.x===1&&an.y===1&&an.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ws,As,an.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Un=new V,Al=new Be,Tl=new Be;class jt extends oh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Al,Tl),t.subVectors(Tl,Al)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class uo extends oh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Lf extends Pf{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class If extends Cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Lf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Df extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const xi=-90,vi=1;class fo extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt(xi,vi,e,t);s.layers=this.layers,this.add(s);const r=new jt(xi,vi,e,t);r.layers=this.layers,this.add(r);const a=new jt(xi,vi,e,t);a.layers=this.layers,this.add(a);const o=new jt(xi,vi,e,t);o.layers=this.layers,this.add(o);const l=new jt(xi,vi,e,t);l.layers=this.layers,this.add(l);const c=new jt(xi,vi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Nf extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Rl(i,e,t,n){const s=Uf(n);switch(t){case Wc:return i*e;case qc:return i*e/s.components*s.byteLength;case so:return i*e/s.components*s.byteLength;case si:return i*e*2/s.components*s.byteLength;case ro:return i*e*2/s.components*s.byteLength;case Xc:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case ao:return i*e*4/s.components*s.byteLength;case Ns:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:case _a:return Math.max(i,16)*Math.max(e,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(e,8)/2;case xa:case va:case Sa:case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ma:case Ys:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ba:case ka:case za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ga:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ks:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uf(i){switch(i){case Ut:case zc:return{byteLength:1,components:1};case Vi:case Gc:case pn:return{byteLength:2,components:1};case no:case io:return{byteLength:2,components:4};case fn:case to:case Wt:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eo}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ff(i){const e=new WeakMap;function t(l,c){const h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){const x=u[f],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){const m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Of=`#ifdef USE_ALPHAHASH
if (diffuseColor.a < getAlphaHashThreshold(vPosition)) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
const float ALPHA_HASH_SCALE=0.05;
float hash2D(vec2 value) {
return fract(1.0e4 * sin(17.0 * value.x + 0.1 * value.y) * (0.1 + abs(sin(13.0 * value.y + value.x))));
}
float hash3D(vec3 value) {
return hash2D(vec2(hash2D(value.xy),value.z));
}
float getAlphaHashThreshold(vec3 position) {
float maxDeriv=max(
length(dFdx(position.xyz)),
length(dFdy(position.xyz))
);
float pixScale=1.0 / (ALPHA_HASH_SCALE * maxDeriv);
vec2 pixScales=vec2(
exp2(floor(log2(pixScale))),
exp2(ceil(log2(pixScale)))
);
vec2 alpha=vec2(
hash3D(floor(pixScales.x * position.xyz)),
hash3D(floor(pixScales.y * position.xyz))
);
float lerpFactor=fract(log2(pixScale));
float x=(1.0 - lerpFactor) * alpha.x + lerpFactor * alpha.y;
float a=min(lerpFactor,1.0 - lerpFactor);
vec3 cases=vec3(
x * x / (2.0 * a * (1.0 - a)),
(x - 0.5 * a) / (1.0 - a),
1.0 - ((1.0 - x) * (1.0 - x) / (2.0 * a * (1.0 - a)))
);
float threshold=(x < (1.0 - a))
? ((x < a) ? cases.x : cases.y)
: cases.z;
return clamp(threshold ,1.0e-6,1.0);
}
#endif`,kf=`#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D(alphaMap,vAlphaMapUv).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
#ifdef ALPHA_TO_COVERAGE
diffuseColor.a=smoothstep(alphaTest,alphaTest + fwidth(diffuseColor.a),diffuseColor.a);
if (diffuseColor.a == 0.0) discard;
#else
if (diffuseColor.a < alphaTest) discard;
#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
float ambientOcclusion=(texture2D(aoMap,vAoMapUv).r - 1.0) * aoMapIntensity + 1.0;
#if defined(STANDARD)
reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion(ambientOcclusion,material.diffuseContribution);
#else
reflectedLight.indirectDiffuse *= ambientOcclusion;
#endif
#if defined(USE_CLEARCOAT) 
clearcoatSpecularIndirect *= computeSpecularOcclusion(saturate(dot(geometryClearcoatNormal,geometryViewDir)),ambientOcclusion,material.clearcoatRoughness);
#endif
#if defined(USE_SHEEN) 
sheenSpecularIndirect *= ambientOcclusion;
#endif
#if defined(STANDARD)
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
float specularOcclusion=computeSpecularOcclusion(dotNV,ambientOcclusion,material.roughness);
reflectedLight.indirectSpecular *= computeMultiBounceOcclusion(specularOcclusion,material.specularColorBlended);
#endif
#endif`,Wf=`#ifdef USE_AOMAP
uniform sampler2D aoMap;
uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
#if ! defined(GL_ANGLE_multi_draw)
#define gl_DrawID _gl_DrawID
uniform int _gl_DrawID;
#endif
uniform highp sampler2D batchingTexture;
uniform highp usampler2D batchingIdTexture;
mat4 getBatchingMatrix(const in float i) {
int size=textureSize(batchingTexture,0).x;
int j=int(i) * 4;
int x=j % size;
int y=j / size;
vec4 v1=texelFetch(batchingTexture,ivec2(x,y),0);
vec4 v2=texelFetch(batchingTexture,ivec2(x + 1,y),0);
vec4 v3=texelFetch(batchingTexture,ivec2(x + 2,y),0);
vec4 v4=texelFetch(batchingTexture,ivec2(x + 3,y),0);
return mat4(v1,v2,v3,v4);
}
float getIndirectIndex(const in int i) {
int size=textureSize(batchingIdTexture,0).x;
int x=i % size;
int y=i / size;
return float(texelFetch(batchingIdTexture,ivec2(x,y),0).r);
}
#endif
#ifdef USE_BATCHING_COLOR
uniform sampler2D batchingColorTexture;
vec4 getBatchingColor(const in float i) {
int size=textureSize(batchingColorTexture,0).x;
int j=int(i);
int x=j % size;
int y=j / size;
return texelFetch(batchingColorTexture,ivec2(x,y),0);
}
#endif`,qf=`#ifdef USE_BATCHING
mat4 batchingMatrix=getBatchingMatrix(getIndirectIndex(gl_DrawID));
#endif`,$f=`vec3 transformed=vec3(position);
#ifdef USE_ALPHAHASH
vPosition=vec3(position);
#endif`,Yf=`vec3 objectNormal=vec3(normal);
#ifdef USE_TANGENT
vec3 objectTangent=vec3(tangent.xyz);
#endif`,Kf=`float G_BlinnPhong_Implicit() {
return 0.25;
}
float D_BlinnPhong(const in float shininess,const in float dotNH) {
return RECIPROCAL_PI * (shininess * 0.5 + 1.0) * pow(dotNH,shininess);
}
vec3 BRDF_BlinnPhong(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 specularColor,const in float shininess) {
vec3 halfDir=normalize(lightDir + viewDir);
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(specularColor,1.0,dotVH);
float G=G_BlinnPhong_Implicit();
float D=D_BlinnPhong(shininess,dotNH);
return F * (G * D);
} // validated`,Zf=`#ifdef USE_IRIDESCENCE
const mat3 XYZ_TO_REC709=mat3(
3.2404542,-0.9692660,0.0556434,
-1.5371385,1.8760108,-0.2040259,
-0.4985314,0.0415560,1.0572252
);
vec3 Fresnel0ToIor(vec3 fresnel0) {
vec3 sqrtF0=sqrt(fresnel0);
return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}
vec3 IorToFresnel0(vec3 transmittedIor,float incidentIor) {
return pow2((transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor)));
}
float IorToFresnel0(float transmittedIor,float incidentIor) {
return pow2((transmittedIor - incidentIor) / (transmittedIor + incidentIor));
}
vec3 evalSensitivity(float OPD,vec3 shift) {
float phase=2.0 * PI * OPD * 1.0e-9;
vec3 val=vec3(5.4856e-13,4.4201e-13,5.2481e-13);
vec3 pos=vec3(1.6810e+06,1.7953e+06,2.2084e+06);
vec3 var=vec3(4.3278e+09,9.3046e+09,6.6121e+09);
vec3 xyz=val * sqrt(2.0 * PI * var) * cos(pos * phase + shift) * exp(- pow2(phase) * var);
xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift[ 0 ]) * exp(- 4.5282e+09 * pow2(phase));
xyz /= 1.0685e-7;
vec3 rgb=XYZ_TO_REC709 * xyz;
return rgb;
}
vec3 evalIridescence(float outsideIOR,float eta2,float cosTheta1,float thinFilmThickness,vec3 baseF0) {
vec3 I;
float iridescenceIOR=mix(outsideIOR,eta2,smoothstep(0.0,0.03,thinFilmThickness));
float sinTheta2Sq=pow2(outsideIOR / iridescenceIOR) * (1.0 - pow2(cosTheta1));
float cosTheta2Sq=1.0 - sinTheta2Sq;
if (cosTheta2Sq < 0.0) {
return vec3(1.0);
}
float cosTheta2=sqrt(cosTheta2Sq);
float R0=IorToFresnel0(iridescenceIOR,outsideIOR);
float R12=F_Schlick(R0,1.0,cosTheta1);
float T121=1.0 - R12;
float phi12=0.0;
if (iridescenceIOR < outsideIOR) phi12=PI;
float phi21=PI - phi12;
vec3 baseIOR=Fresnel0ToIor(clamp(baseF0,0.0,0.9999));		vec3 R1=IorToFresnel0(baseIOR,iridescenceIOR);
vec3 R23=F_Schlick(R1,1.0,cosTheta2);
vec3 phi23=vec3(0.0);
if (baseIOR[ 0 ] < iridescenceIOR) phi23[ 0 ]=PI;
if (baseIOR[ 1 ] < iridescenceIOR) phi23[ 1 ]=PI;
if (baseIOR[ 2 ] < iridescenceIOR) phi23[ 2 ]=PI;
float OPD=2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
vec3 phi=vec3(phi21) + phi23;
vec3 R123=clamp(R12 * R23,1e-5,0.9999);
vec3 r123=sqrt(R123);
vec3 Rs=pow2(T121) * R23 / (vec3(1.0) - R123);
vec3 C0=R12 + Rs;
I=C0;
vec3 Cm=Rs - T121;
for (int m=1; m <= 2; ++ m) {
Cm *= r123;
vec3 Sm=2.0 * evalSensitivity(float(m) * OPD,float(m) * phi);
I += Cm * Sm;
}
return max(I,vec3(0.0));
}
#endif`,Jf=`#ifdef USE_BUMPMAP
uniform sampler2D bumpMap;
uniform float bumpScale;
vec2 dHdxy_fwd() {
vec2 dSTdx=dFdx(vBumpMapUv);
vec2 dSTdy=dFdy(vBumpMapUv);
float Hll=bumpScale * texture2D(bumpMap,vBumpMapUv).x;
float dBx=bumpScale * texture2D(bumpMap,vBumpMapUv + dSTdx).x - Hll;
float dBy=bumpScale * texture2D(bumpMap,vBumpMapUv + dSTdy).x - Hll;
return vec2(dBx,dBy);
}
vec3 perturbNormalArb(vec3 surf_pos,vec3 surf_norm,vec2 dHdxy,float faceDirection) {
vec3 vSigmaX=normalize(dFdx(surf_pos.xyz));
vec3 vSigmaY=normalize(dFdy(surf_pos.xyz));
vec3 vN=surf_norm;
vec3 R1=cross(vSigmaY,vN);
vec3 R2=cross(vN,vSigmaX);
float fDet=dot(vSigmaX,R1) * faceDirection;
vec3 vGrad=sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
return normalize(abs(fDet) * surf_norm - vGrad);
}
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
vec4 plane;
#ifdef ALPHA_TO_COVERAGE
float distanceToPlane,distanceGradient;
float clipOpacity=1.0;
#pragma unroll_loop_start
for (int i=0; i < UNION_CLIPPING_PLANES; i ++) {
plane=clippingPlanes[ i ];
distanceToPlane=- dot(vClipPosition,plane.xyz) + plane.w;
distanceGradient=fwidth(distanceToPlane) / 2.0;
clipOpacity *= smoothstep(- distanceGradient,distanceGradient,distanceToPlane);
if (clipOpacity == 0.0) discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
float unionClipOpacity=1.0;
#pragma unroll_loop_start
for (int i=UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++) {
plane=clippingPlanes[ i ];
distanceToPlane=- dot(vClipPosition,plane.xyz) + plane.w;
distanceGradient=fwidth(distanceToPlane) / 2.0;
unionClipOpacity *= 1.0 - smoothstep(- distanceGradient,distanceGradient,distanceToPlane);
}
#pragma unroll_loop_end
clipOpacity *= 1.0 - unionClipOpacity;
#endif
diffuseColor.a *= clipOpacity;
if (diffuseColor.a == 0.0) discard;
#else
#pragma unroll_loop_start
for (int i=0; i < UNION_CLIPPING_PLANES; i ++) {
plane=clippingPlanes[ i ];
if (dot(vClipPosition,plane.xyz) > plane.w) discard;
}
#pragma unroll_loop_end
#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
bool clipped=true;
#pragma unroll_loop_start
for (int i=UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++) {
plane=clippingPlanes[ i ];
clipped=(dot(vClipPosition,plane.xyz) > plane.w) && clipped;
}
#pragma unroll_loop_end
if (clipped) discard;
#endif
#endif
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
vClipPosition=- mvPosition.xyz;
#endif`,np=`#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
diffuseColor *= vColor;
#endif`,ip=`#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
varying vec4 vColor;
#endif`,sp=`#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA) || defined(USE_INSTANCING_COLOR) || defined(USE_BATCHING_COLOR)
varying vec4 vColor;
#endif`,rp=`#if defined(USE_COLOR) || defined(USE_COLOR_ALPHA) || defined(USE_INSTANCING_COLOR) || defined(USE_BATCHING_COLOR)
vColor=vec4(1.0);
#endif
#ifdef USE_COLOR_ALPHA
vColor *= color;
#elif defined(USE_COLOR)
vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
vColor *= getBatchingColor(getIndirectIndex(gl_DrawID));
#endif`,ap=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp(a,0.0,1.0)
#endif
#define whiteComplement(a) (1.0 - saturate(a))
float pow2(const in float x) { return x*x; }
vec3 pow2(const in vec3 x) { return x*x; }
float pow3(const in float x) { return x*x*x; }
float pow4(const in float x) { float x2=x*x; return x2*x2; }
float max3(const in vec3 v) { return max(max(v.x,v.y),v.z); }
float average(const in vec3 v) { return dot(v,vec3(0.3333333)); }
highp float rand(const in vec2 uv) {
const highp float a=12.9898,b=78.233,c=43758.5453;
highp float dt=dot(uv.xy,vec2(a,b)),sn=mod(dt,PI);
return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
float precisionSafeLength(vec3 v) { return length(v); }
#else
float precisionSafeLength(vec3 v) {
float maxComponent=max3(abs(v));
return length(v / maxComponent) * maxComponent;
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
vec3 transformDirection(in vec3 dir,in mat4 matrix) {
return normalize((matrix * vec4(dir,0.0)).xyz);
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix(in vec3 normal,in mat4 viewMatrix) {
return normalize((vec4(normal,0.0) * viewMatrix).xyz);
}
vec3 transformDirectionByInverseViewMatrix(in vec3 dir,in mat4 viewMatrix) {
return normalize((vec4(dir,0.0) * viewMatrix).xyz);
}
bool isPerspectiveMatrix(mat4 m) {
return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv(in vec3 dir) {
float u=atan(dir.z,dir.x) * RECIPROCAL_PI2 + 0.5;
float v=asin(clamp(dir.y,- 1.0,1.0)) * RECIPROCAL_PI + 0.5;
return vec2(u,v);
}
vec3 BRDF_Lambert(const in vec3 diffuseColor) {
return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick(const in vec3 f0,const in float f90,const in float dotVH) {
float fresnel=exp2((- 5.55473 * dotVH - 6.98316) * dotVH);
return f0 * (1.0 - fresnel) + (f90 * fresnel);
}
float F_Schlick(const in float f0,const in float f90,const in float dotVH) {
float fresnel=exp2((- 5.55473 * dotVH - 6.98316) * dotVH);
return f0 * (1.0 - fresnel) + (f90 * fresnel);
} // validated`,op=`vec3 transformedNormal=objectNormal;
#ifdef USE_TANGENT
vec3 transformedTangent=objectTangent;
#endif
#ifdef USE_BATCHING
mat3 bm=mat3(batchingMatrix);
transformedNormal /= vec3(dot(bm[ 0 ],bm[ 0 ]),dot(bm[ 1 ],bm[ 1 ]),dot(bm[ 2 ],bm[ 2 ]));
transformedNormal=bm * transformedNormal;
#ifdef USE_TANGENT
transformedTangent=bm * transformedTangent;
#endif
#endif
#ifdef USE_INSTANCING
mat3 im=mat3(instanceMatrix);
transformedNormal /= vec3(dot(im[ 0 ],im[ 0 ]),dot(im[ 1 ],im[ 1 ]),dot(im[ 2 ],im[ 2 ]));
transformedNormal=im * transformedNormal;
#ifdef USE_TANGENT
transformedTangent=im * transformedTangent;
#endif
#endif
transformedNormal=normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
transformedNormal=- transformedNormal;
#endif
#ifdef USE_TANGENT
transformedTangent=(modelViewMatrix * vec4(transformedTangent,0.0)).xyz;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
uniform sampler2D displacementMap;
uniform float displacementScale;
uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
transformed += normalize(objectNormal) * (texture2D(displacementMap,vDisplacementMapUv).x * displacementScale + displacementBias);
#endif`,hp=`#ifdef USE_EMISSIVEMAP
vec4 emissiveColor=texture2D(emissiveMap,vEmissiveMapUv);
#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
emissiveColor=sRGBTransferEOTF(emissiveColor);
#endif
totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF(in vec4 value) {
return value;
}
vec4 sRGBTransferEOTF(in vec4 value) {
return vec4(mix(pow(value.rgb * 0.9478672986 + vec3(0.0521327014),vec3(2.4)),value.rgb * 0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);
}
vec4 sRGBTransferOETF(in vec4 value) {
return vec4(mix(pow(value.rgb,vec3(0.41666)) * 1.055 - vec3(0.055),value.rgb * 12.92,vec3(lessThanEqual(value.rgb,vec3(0.0031308)))),value.a);
}`,pp=`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vec3 cameraToFrag;
if (isOrthographic) {
cameraToFrag=normalize(vec3(- viewMatrix[ 0 ][ 2 ],- viewMatrix[ 1 ][ 2 ],- viewMatrix[ 2 ][ 2 ]));
} else {
cameraToFrag=normalize(vWorldPosition - cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vec3 reflectVec=reflect(cameraToFrag,worldNormal);
#else
vec3 reflectVec=refract(cameraToFrag,worldNormal,refractionRatio);
#endif
#else
vec3 reflectVec=vReflect;
#endif
#ifdef ENVMAP_TYPE_CUBE
vec4 envColor=textureCube(envMap,envMapRotation * reflectVec);
#ifdef ENVMAP_BLENDING_MULTIPLY
outgoingLight=mix(outgoingLight,outgoingLight * envColor.xyz,specularStrength * reflectivity);
#elif defined(ENVMAP_BLENDING_MIX)
outgoingLight=mix(outgoingLight,envColor.xyz,specularStrength * reflectivity);
#elif defined(ENVMAP_BLENDING_ADD)
outgoingLight += envColor.xyz * specularStrength * reflectivity;
#endif
#endif
#endif`,mp=`#ifdef USE_ENVMAP
uniform float envMapIntensity;
uniform mat3 envMapRotation;
uniform samplerCube envMap;
#ifdef ENVMAP_TYPE_PMREM
float roughnessToMip(const in float roughness) {
float r=clamp(roughness,0.0,1.0);
return ENVMAP_MAX_LOD * r * (2.0 - r);
}
#endif
#endif`,gp=`#ifdef USE_ENVMAP
uniform float reflectivity;
#if defined(USE_BUMPMAP) || defined(USE_NORMALMAP) || defined(PHONG) || defined(LAMBERT)
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
uniform float refractionRatio;
#else
varying vec3 vReflect;
#endif
#endif`,_p=`#ifdef USE_ENVMAP
#if defined(USE_BUMPMAP) || defined(USE_NORMALMAP) || defined(PHONG) || defined(LAMBERT)
#define ENV_WORLDPOS
#endif
#ifdef ENV_WORLDPOS
varying vec3 vWorldPosition;
#else
varying vec3 vReflect;
uniform float refractionRatio;
#endif
#endif`,xp=`#ifdef USE_ENVMAP
#ifdef ENV_WORLDPOS
vWorldPosition=worldPosition.xyz;
#else
vec3 cameraToVertex;
if (isOrthographic) {
cameraToVertex=normalize(vec3(- viewMatrix[ 0 ][ 2 ],- viewMatrix[ 1 ][ 2 ],- viewMatrix[ 2 ][ 2 ]));
} else {
cameraToVertex=normalize(worldPosition.xyz - cameraPosition);
}
vec3 worldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#ifdef ENVMAP_MODE_REFLECTION
vReflect=reflect(cameraToVertex,worldNormal);
#else
vReflect=refract(cameraToVertex,worldNormal,refractionRatio);
#endif
#endif
#endif`,vp=`#ifdef USE_FOG
vFogDepth=- mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
#ifdef FOG_EXP2
float fogFactor=1.0 - exp(- fogDensity * fogDensity * vFogDepth * vFogDepth);
#else
float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
#endif
gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
#endif`,yp=`#ifdef USE_FOG
uniform vec3 fogColor;
varying float vFogDepth;
#ifdef FOG_EXP2
uniform float fogDensity;
#else
uniform float fogNear;
uniform float fogFar;
#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance(vec3 normal,vec3 lightDirection) {
float dotNL=dot(normal,lightDirection);
vec2 coord=vec2(dotNL * 0.5 + 0.5,0.0);
#ifdef USE_GRADIENTMAP
return vec3(textureLod(gradientMap,coord,0.0).r);
#else
vec2 fw=fwidth(coord) * 0.5;
return mix(vec3(0.7),vec3(1.0),smoothstep(0.7 - fw.x,0.7 + fw.x,coord.x));
#endif
}`,Ep=`#ifdef USE_LIGHTMAP
uniform sampler2D lightMap;
uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.specularStrength=specularStrength;`,Ap=`varying vec3 vViewPosition;
struct LambertMaterial {
vec3 diffuseColor;
float specularStrength;
};
void RE_Direct_Lambert(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight) {
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Lambert(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance(const in vec3 ambientLightColor) {
vec3 irradiance=ambientLightColor;
return irradiance;
}
float getDistanceAttenuation(const in float lightDistance,const in float cutoffDistance,const in float decayExponent) {
float distanceFalloff=1.0 / max(pow(lightDistance,decayExponent),0.01);
if (cutoffDistance > 0.0) {
distanceFalloff *= pow2(saturate(1.0 - pow4(lightDistance / cutoffDistance)));
}
return distanceFalloff;
}
float getSpotAttenuation(const in float coneCosine,const in float penumbraCosine,const in float angleCosine) {
return smoothstep(coneCosine,penumbraCosine,angleCosine);
}
#if NUM_SUN_LIGHTS > 0
struct SunLight {
vec3 direction;
vec3 color;
};
uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
void getSunLightInfo(const in SunLight sunLight,out IncidentLight light) {
light.color=sunLight.color;
light.direction=sunLight.direction;
light.visible=true;
}
#endif
#if NUM_DIR_LIGHTS > 0
struct DirectionalLight {
vec3 direction;
vec3 color;
};
uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
void getDirectionalLightInfo(const in DirectionalLight directionalLight,out IncidentLight light) {
light.color=directionalLight.color;
light.direction=directionalLight.direction;
light.visible=true;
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
void getPointLightInfo(const in PointLight pointLight,const in vec3 geometryPosition,out IncidentLight light) {
vec3 lVector=pointLight.position - geometryPosition;
light.direction=normalize(lVector);
float lightDistance=length(lVector);
light.color=pointLight.color;
light.color *= getDistanceAttenuation(lightDistance,pointLight.distance,pointLight.decay);
light.visible=(light.color != vec3(0.0));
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
void getSpotLightInfo(const in SpotLight spotLight,const in vec3 geometryPosition,out IncidentLight light) {
vec3 lVector=spotLight.position - geometryPosition;
light.direction=normalize(lVector);
float angleCos=dot(light.direction,spotLight.direction);
float spotAttenuation=getSpotAttenuation(spotLight.coneCos,spotLight.penumbraCos,angleCos);
if (spotAttenuation > 0.0) {
float lightDistance=length(lVector);
light.color=spotLight.color * spotAttenuation;
light.color *= getDistanceAttenuation(lightDistance,spotLight.distance,spotLight.decay);
light.visible=(light.color != vec3(0.0));
} else {
light.color=vec3(0.0);
light.visible=false;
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
vec3 getHemisphereLightIrradiance(const in HemisphereLight hemiLight,const in vec3 normal) {
float dotNL=dot(normal,hemiLight.direction);
float hemiDiffuseWeight=0.5 * dotNL + 0.5;
vec3 irradiance=mix(hemiLight.groundColor,hemiLight.skyColor,hemiDiffuseWeight);
return irradiance;
}
vec3 getHemisphereLightRadiance(const in HemisphereLight hemiLight,const in vec3 radianceVec,const in float roughness) {
float alpha=pow2(roughness);
float t=2.0 * alpha / (1.0 + alpha);
float dotRL=dot(radianceVec,hemiLight.direction);
float pixelHalfWidth=0.5 * length(vec2(dFdx(dotRL),dFdy(dotRL)));
float lobeWidth2=pow2(t) * (1.0 - pow2(dotRL));
float upper=sqrt(pow2(dotRL + pixelHalfWidth) + lobeWidth2);
float lower=sqrt(pow2(dotRL - pixelHalfWidth) + lobeWidth2);
float hemiSpecularWeight=saturate(dotRL / max(upper + lower,2e-4) + 0.5);
return mix(hemiLight.groundColor,hemiLight.skyColor,hemiSpecularWeight) * RECIPROCAL_PI;
}
#endif
vec3 getIndirectLightRadiance(const in vec3 lookupVec,const in vec3 lookupNormal,const in float roughness) {
vec3 radiance=getAmbientLightIrradiance(ambientLightColor) * RECIPROCAL_PI;
#if (NUM_HEMI_LIGHTS > 0)
vec3 radianceVec=normalize(mix(lookupVec,lookupNormal,pow4(roughness)));
#pragma unroll_loop_start
for (int i=0; i < NUM_HEMI_LIGHTS; i ++) {
radiance += getHemisphereLightRadiance(hemisphereLights[ i ],radianceVec,roughness);
}
#pragma unroll_loop_end
#endif
return radiance;
}
#include <lightprobes_pars_fragment>`,Rp=`#ifdef USE_ANISOTROPY
vec3 getAnisotropyBentNormal(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy) {
vec3 bentNormal=cross(bitangent,viewDir);
bentNormal=normalize(cross(bentNormal,bitangent));
return normalize(mix(bentNormal,normal,pow2(pow2(1.0 - anisotropy * (1.0 - roughness)))));
}
#endif
#ifdef USE_ENVMAP
vec3 getIBLIrradiance(const in vec3 normal) {
#ifdef ENVMAP_TYPE_PMREM
vec3 worldNormal=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation * worldNormal,ENVMAP_MAX_LOD);
return PI * envMapColor.rgb * envMapIntensity;
#else
return vec3(0.0);
#endif
}
vec3 getIBLRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness) {
#ifdef ENVMAP_TYPE_PMREM
vec3 reflectVec=reflect(- viewDir,normal);
reflectVec=normalize(mix(reflectVec,normal,pow4(roughness)));
reflectVec=transformDirectionByInverseViewMatrix(reflectVec,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation * reflectVec,roughnessToMip(roughness));
return envMapColor.rgb * envMapIntensity;
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness) {
#ifdef ENVMAP_TYPE_PMREM
vec3 retroVec=normalize(mix(viewDir,normal,pow4(roughness)));
retroVec=transformDirectionByInverseViewMatrix(retroVec,viewMatrix);
vec4 envMapColor=textureLod(envMap,envMapRotation * retroVec,roughnessToMip(roughness));
return envMapColor.rgb * envMapIntensity;
#else
return vec3(0.0);
#endif
}
#endif
#ifdef USE_ANISOTROPY
vec3 getIBLAnisotropyRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy) {
#ifdef ENVMAP_TYPE_PMREM
return getIBLRadiance(viewDir,getAnisotropyBentNormal(viewDir,normal,roughness,bitangent,anisotropy),roughness);
#else
return vec3(0.0);
#endif
}
#ifdef USE_RETROREFLECTION
vec3 getIBLAnisotropyRetroRadiance(const in vec3 viewDir,const in vec3 normal,const in float roughness,const in vec3 bitangent,const in float anisotropy) {
#ifdef ENVMAP_TYPE_PMREM
return getIBLRetroRadiance(viewDir,getAnisotropyBentNormal(viewDir,normal,roughness,bitangent,anisotropy),roughness);
#else
return vec3(0.0);
#endif
}
#endif
#endif
#endif`,Cp=`ToonMaterial material;
material.diffuseColor=diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
struct ToonMaterial {
vec3 diffuseColor;
};
void RE_Direct_Toon(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in ToonMaterial material,inout ReflectedLight reflectedLight) {
vec3 irradiance=getGradientIrradiance(geometryNormal,directLight.direction) * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
void RE_IndirectDiffuse_Toon(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in ToonMaterial material,inout ReflectedLight reflectedLight) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.specularColor=specular;
material.specularShininess=shininess;
material.specularStrength=specularStrength;`,Ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
vec3 diffuseColor;
vec3 specularColor;
float specularShininess;
float specularStrength;
};
void RE_Direct_BlinnPhong(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight) {
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL * directLight.color;
reflectedLight.directDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong(directLight.direction,geometryViewDir,geometryNormal,material.specularColor,material.specularShininess) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in BlinnPhongMaterial material,inout ReflectedLight reflectedLight) {
reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert(material.diffuseColor);
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
material.diffuseColor=diffuseColor.rgb;
material.diffuseContribution=diffuseColor.rgb * (1.0 - metalnessFactor);
material.metalness=metalnessFactor;
vec3 dxy=max(abs(dFdx(nonPerturbedNormal)),abs(dFdy(nonPerturbedNormal)));
float geometryRoughness=max(max(dxy.x,dxy.y),dxy.z);
material.roughness=max(roughnessFactor,0.045);
material.roughness += geometryRoughness;
material.roughness=min(material.roughness,1.0);
#ifdef USE_DIFFUSE_ROUGHNESS
float diffuseRoughnessFactor=diffuseRoughness;
#ifdef USE_DIFFUSE_ROUGHNESSMAP
diffuseRoughnessFactor *= texture2D(diffuseRoughnessMap,vDiffuseRoughnessMapUv).r;
#endif
material.diffuseRoughness=saturate(diffuseRoughnessFactor);
#endif
#ifdef IOR
material.ior=ior;
#ifdef USE_SPECULAR
float specularIntensityFactor=specularIntensity;
vec3 specularColorFactor=specularColor;
#ifdef USE_SPECULAR_COLORMAP
specularColorFactor *= texture2D(specularColorMap,vSpecularColorMapUv).rgb;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
specularIntensityFactor *= texture2D(specularIntensityMap,vSpecularIntensityMapUv).a;
#endif
material.specularF90=mix(specularIntensityFactor,1.0,metalnessFactor);
#else
float specularIntensityFactor=1.0;
vec3 specularColorFactor=vec3(1.0);
material.specularF90=1.0;
#endif
material.specularColor=min(pow2((material.ior - 1.0) / (material.ior + 1.0)) * specularColorFactor,vec3(1.0)) * specularIntensityFactor;
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
#else
material.specularColor=vec3(0.04);
material.specularColorBlended=mix(material.specularColor,diffuseColor.rgb,metalnessFactor);
material.specularF90=1.0;
#endif
#ifdef USE_CLEARCOAT
material.clearcoat=clearcoat;
material.clearcoatRoughness=clearcoatRoughness;
material.clearcoatF0=vec3(0.04);
material.clearcoatF90=1.0;
#ifdef USE_CLEARCOATMAP
material.clearcoat *= texture2D(clearcoatMap,vClearcoatMapUv).x;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
material.clearcoatRoughness *= texture2D(clearcoatRoughnessMap,vClearcoatRoughnessMapUv).y;
#endif
material.clearcoat=saturate(material.clearcoat);	material.clearcoatRoughness=max(material.clearcoatRoughness,0.045);
material.clearcoatRoughness += geometryRoughness;
material.clearcoatRoughness=min(material.clearcoatRoughness,1.0);
#endif
#ifdef USE_DISPERSION
material.dispersion=dispersion;
#endif
#ifdef USE_RETROREFLECTION
material.retroreflectivity=retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
material.iridescence=iridescence;
material.iridescenceIOR=iridescenceIOR;
#ifdef USE_IRIDESCENCEMAP
material.iridescence *= texture2D(iridescenceMap,vIridescenceMapUv).r;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
material.iridescenceThickness=(iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D(iridescenceThicknessMap,vIridescenceThicknessMapUv).g + iridescenceThicknessMinimum;
#else
material.iridescenceThickness=iridescenceThicknessMaximum;
#endif
#endif
#ifdef USE_SHEEN
material.sheenColor=sheenColor;
#ifdef USE_SHEEN_COLORMAP
material.sheenColor *= texture2D(sheenColorMap,vSheenColorMapUv).rgb;
#endif
material.sheenRoughness=clamp(sheenRoughness,0.0001,1.0);
#ifdef USE_SHEEN_ROUGHNESSMAP
material.sheenRoughness *= texture2D(sheenRoughnessMap,vSheenRoughnessMapUv).a;
#endif
#endif
#ifdef USE_ANISOTROPY
#ifdef USE_ANISOTROPYMAP
mat2 anisotropyMat=mat2(anisotropyVector.x,anisotropyVector.y,- anisotropyVector.y,anisotropyVector.x);
vec3 anisotropyPolar=texture2D(anisotropyMap,vAnisotropyMapUv).rgb;
vec2 anisotropyV=anisotropyMat * normalize(2.0 * anisotropyPolar.rg - vec2(1.0)) * anisotropyPolar.b;
#else
vec2 anisotropyV=anisotropyVector;
#endif
material.anisotropy=length(anisotropyV);
if(material.anisotropy == 0.0) {
anisotropyV=vec2(1.0,0.0);
} else {
anisotropyV /= material.anisotropy;
material.anisotropy=saturate(material.anisotropy);
}
material.alphaT=mix(pow2(material.roughness),1.0,pow2(material.anisotropy));
material.anisotropyT=tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
material.anisotropyB=tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Np=`uniform sampler2D dfgLUT;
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
vec3 clearcoatSpecularDirect=vec3(0.0);
vec3 clearcoatSpecularIndirect=vec3(0.0);
vec3 sheenSpecularDirect=vec3(0.0);
vec3 sheenSpecularIndirect=vec3(0.0);
vec3 Schlick_to_F0(const in vec3 f,const in float f90,const in float dotVH) {
float x=clamp(1.0 - dotVH,0.0,1.0);
float x2=x * x;
float x5=clamp(x * x2 * x2,0.0,0.9999);
return (f - vec3(f90) * x5) / (1.0 - x5);
}
#ifdef USE_DIFFUSE_ROUGHNESS
const float EON_EPSILON=1e-7;
float FON_DirectionalAlbedo(const in float mu,const in float roughness,const in float A) {
float muComp=1.0 - mu;
float gOverPi=muComp * (0.0571085289 + muComp * (0.491881867 + muComp * (- 0.332181442 + muComp * 0.0714429953)));
return A * (1.0 + roughness * gOverPi);
}
vec3 BRDF_EON(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in vec3 diffuseColor,const in float roughness) {
vec3 rho=saturate(diffuseColor);
if (roughness <= EON_EPSILON) return BRDF_Lambert(rho);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float s=dot(lightDir,viewDir) - dotNL * dotNV;
float sOverT=(s > 0.0) ? s / max(max(dotNL,dotNV),EON_EPSILON) : s;
float A=1.0 / (1.0 + (0.5 - 2.0 / (3.0 * PI)) * roughness);
vec3 singleScatter=rho * RECIPROCAL_PI * A * (1.0 + roughness * sOverT);
float averageAlbedo=A * (1.0 + (2.0 / 3.0 - 28.0 / (15.0 * PI)) * roughness);
float albedoV=FON_DirectionalAlbedo(dotNV,roughness,A);
float albedoL=FON_DirectionalAlbedo(dotNL,roughness,A);
vec3 rhoMultiScatter=rho * rho * averageAlbedo / max(vec3(EON_EPSILON),vec3(1.0) - rho * (1.0 - averageAlbedo));
vec3 multiScatter=rhoMultiScatter * RECIPROCAL_PI
* max(EON_EPSILON,1.0 - albedoV)
* max(EON_EPSILON,1.0 - albedoL)
/ max(EON_EPSILON,1.0 - averageAlbedo);
return singleScatter + multiScatter;
}
vec3 EON_DirectionalAlbedo(const in vec3 diffuseColor,const in float roughness,const in float dotNV) {
vec3 rho=saturate(diffuseColor);
if (roughness <= EON_EPSILON) return rho;
float A=1.0 / (1.0 + (0.5 - 2.0 / (3.0 * PI)) * roughness);
float directionalAlbedo=FON_DirectionalAlbedo(dotNV,roughness,A);
float averageAlbedo=A * (1.0 + (2.0 / 3.0 - 28.0 / (15.0 * PI)) * roughness);
vec3 rhoMultiScatter=rho * rho * averageAlbedo / max(vec3(EON_EPSILON),vec3(1.0) - rho * (1.0 - averageAlbedo));
return rho * directionalAlbedo + rhoMultiScatter * (1.0 - directionalAlbedo);
}
#endif
float V_GGX_SmithCorrelated(const in float alpha,const in float dotNL,const in float dotNV) {
float a2=pow2(alpha);
float gv=dotNL * sqrt(a2 + (1.0 - a2) * pow2(dotNV));
float gl=dotNV * sqrt(a2 + (1.0 - a2) * pow2(dotNL));
return 0.5 / max(gv + gl,EPSILON);
}
float D_GGX(const in float alpha,const in float dotNH) {
float a2=pow2(alpha);
float denom=pow2(dotNH) * (a2 - 1.0) + 1.0;
return RECIPROCAL_PI * a2 / pow2(denom);
}
#ifdef USE_ANISOTROPY
float V_GGX_SmithCorrelated_Anisotropic(const in float alphaT,const in float alphaB,const in float dotTV,const in float dotBV,const in float dotTL,const in float dotBL,const in float dotNV,const in float dotNL) {
float gv=dotNL * length(vec3(alphaT * dotTV,alphaB * dotBV,dotNV));
float gl=dotNV * length(vec3(alphaT * dotTL,alphaB * dotBL,dotNL));
return 0.5 / max(gv + gl,EPSILON);
}
float D_GGX_Anisotropic(const in float alphaT,const in float alphaB,const in float dotNH,const in float dotTH,const in float dotBH) {
float a2=alphaT * alphaB;
highp vec3 v=vec3(alphaB * dotTH,alphaT * dotBH,a2 * dotNH);
highp float v2=dot(v,v);
float w2=a2 / v2;
return RECIPROCAL_PI * a2 * pow2 (w2);
}
#endif
#ifdef USE_CLEARCOAT
vec3 BRDF_GGX_Clearcoat(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material) {
vec3 f0=material.clearcoatF0;
float f90=material.clearcoatF90;
float roughness=max(material.clearcoatRoughness,0.045);
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
return F * (V * D);
}
#endif
vec3 BRDF_GGX(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,const in PhysicalMaterial material) {
vec3 f0=material.specularColorBlended;
float f90=material.specularF90;
float roughness=max(material.roughness,0.045);
float alpha=pow2(roughness);
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float dotVH=saturate(dot(viewDir,halfDir));
vec3 F=F_Schlick(f0,f90,dotVH);
#ifdef USE_IRIDESCENCE
F=mix(F,material.iridescenceFresnel,material.iridescence);
#endif
#ifdef USE_ANISOTROPY
float dotTL=dot(material.anisotropyT,lightDir);
float dotTV=dot(material.anisotropyT,viewDir);
float dotTH=dot(material.anisotropyT,halfDir);
float dotBL=dot(material.anisotropyB,lightDir);
float dotBV=dot(material.anisotropyB,viewDir);
float dotBH=dot(material.anisotropyB,halfDir);
float alphaT=max(material.alphaT,alpha);
float V=V_GGX_SmithCorrelated_Anisotropic(alphaT,alpha,dotTV,dotBV,dotTL,dotBL,dotNV,dotNL);
float D=D_GGX_Anisotropic(alphaT,alpha,dotNH,dotTH,dotBH);
#else
float V=V_GGX_SmithCorrelated(alpha,dotNL,dotNV);
float D=D_GGX(alpha,dotNH);
#endif
return F * (V * D);
}
vec2 LTC_Uv(const in vec3 N,const in vec3 V,const in float roughness) {
const float LUT_SIZE=64.0;
const float LUT_SCALE=(LUT_SIZE - 1.0) / LUT_SIZE;
const float LUT_BIAS=0.5 / LUT_SIZE;
float dotNV=saturate(dot(N,V));
vec2 uv=vec2(roughness,sqrt(1.0 - dotNV));
uv=uv * LUT_SCALE + LUT_BIAS;
return uv;
}
float LTC_ClippedSphereFormFactor(const in vec3 f) {
float l=length(f);
return max((l * l + f.z) / (l + 1.0),0.0);
}
vec3 LTC_EdgeVectorFormFactor(const in vec3 v1,const in vec3 v2) {
float x=dot(v1,v2);
float y=abs(x);
float a=0.8543985 + (0.4965155 + 0.0145206 * y) * y;
float b=3.4175940 + (4.1616724 + y) * y;
float v=a / b;
float theta_sintheta=(x > 0.0) ? v : 0.5 * inversesqrt(max(1.0 - x * x,1e-7)) - v;
return cross(v1,v2) * theta_sintheta;
}
vec3 LTC_Evaluate(const in vec3 N,const in vec3 V,const in vec3 P,const in mat3 mInv,const in vec3 rectCoords[ 4 ]) {
vec3 v1=rectCoords[ 1 ] - rectCoords[ 0 ];
vec3 v2=rectCoords[ 3 ] - rectCoords[ 0 ];
vec3 lightNormal=cross(v1,v2);
if(dot(lightNormal,P - rectCoords[ 0 ]) < 0.0) return vec3(0.0);
vec3 T1,T2;
T1=normalize(V - N * dot(V,N));
T2=- cross(N,T1);
mat3 mat=mInv * transpose(mat3(T1,T2,N));
vec3 coords[ 4 ];
coords[ 0 ]=mat * (rectCoords[ 0 ] - P);
coords[ 1 ]=mat * (rectCoords[ 1 ] - P);
coords[ 2 ]=mat * (rectCoords[ 2 ] - P);
coords[ 3 ]=mat * (rectCoords[ 3 ] - P);
coords[ 0 ]=normalize(coords[ 0 ]);
coords[ 1 ]=normalize(coords[ 1 ]);
coords[ 2 ]=normalize(coords[ 2 ]);
coords[ 3 ]=normalize(coords[ 3 ]);
vec3 vectorFormFactor=vec3(0.0);
vectorFormFactor += LTC_EdgeVectorFormFactor(coords[ 0 ],coords[ 1 ]);
vectorFormFactor += LTC_EdgeVectorFormFactor(coords[ 1 ],coords[ 2 ]);
vectorFormFactor += LTC_EdgeVectorFormFactor(coords[ 2 ],coords[ 3 ]);
vectorFormFactor += LTC_EdgeVectorFormFactor(coords[ 3 ],coords[ 0 ]);
float result=LTC_ClippedSphereFormFactor(vectorFormFactor);
return vec3(result);
}
#if defined(USE_SHEEN)
float D_Charlie(float roughness,float dotNH) {
float alpha=pow2(roughness);
float invAlpha=1.0 / alpha;
float cos2h=dotNH * dotNH;
float sin2h=max(1.0 - cos2h,0.0078125);
return (2.0 + invAlpha) * pow(sin2h,invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float dotNV,float dotNL) {
return saturate(1.0 / (4.0 * (dotNL + dotNV - dotNL * dotNV)));
}
vec3 BRDF_Sheen(const in vec3 lightDir,const in vec3 viewDir,const in vec3 normal,vec3 sheenColor,const in float sheenRoughness) {
vec3 halfDir=normalize(lightDir + viewDir);
float dotNL=saturate(dot(normal,lightDir));
float dotNV=saturate(dot(normal,viewDir));
float dotNH=saturate(dot(normal,halfDir));
float D=D_Charlie(sheenRoughness,dotNH);
float V=V_Neubelt(dotNV,dotNL);
return sheenColor * (D * V);
}
#endif
float IBLSheenBRDF(const in vec3 normal,const in vec3 viewDir,const in float roughness) {
float dotNV=saturate(dot(normal,viewDir));
float r2=roughness * roughness;
float rInv=1.0 / (roughness + 0.1);
float a=-1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
float b=-0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
float DG=exp(a * dotNV + b);
return saturate(DG);
}
vec3 EnvironmentBRDF(const in vec3 normal,const in vec3 viewDir,const in vec3 specularColor,const in float specularF90,const in float roughness) {
float dotNV=saturate(dot(normal,viewDir));
vec2 fab=textureLod(dfgLUT,vec2(roughness,dotNV),0.0).rg;
return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence(const in vec2 fab,const in vec3 specularColor,const in float specularF90,const in float iridescence,const in vec3 iridescenceF0,inout vec3 singleScatter,inout vec3 multiScatter) {
#else
void computeMultiscattering(const in vec2 fab,const in vec3 specularColor,const in float specularF90,inout vec3 singleScatter,inout vec3 multiScatter) {
#endif
#ifdef USE_IRIDESCENCE
vec3 Fr=mix(specularColor,iridescenceF0,iridescence);
#else
vec3 Fr=specularColor;
#endif
vec3 FssEss=Fr * fab.x + specularF90 * fab.y;
float Ess=fab.x + fab.y;
float Ems=1.0 - Ess;
vec3 Favg=Fr + (1.0 - Fr) * 0.047619;	vec3 Fms=FssEss * Favg / (1.0 - Ems * Favg);
singleScatter += FssEss;
multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
void RE_Direct_RectArea_Physical(const in RectAreaLight rectAreaLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight) {
vec3 normal=geometryNormal;
vec3 viewDir=geometryViewDir;
vec3 position=geometryPosition;
vec3 lightPos=rectAreaLight.position;
vec3 halfWidth=rectAreaLight.halfWidth;
vec3 halfHeight=rectAreaLight.halfHeight;
vec3 lightColor=rectAreaLight.color;
float roughness=material.roughness;
vec3 rectCoords[ 4 ];
rectCoords[ 0 ]=lightPos + halfWidth - halfHeight;		rectCoords[ 1 ]=lightPos - halfWidth - halfHeight;
rectCoords[ 2 ]=lightPos - halfWidth + halfHeight;
rectCoords[ 3 ]=lightPos + halfWidth + halfHeight;
vec2 uv=LTC_Uv(normal,viewDir,roughness);
vec4 t1=textureLod(ltc_1,uv,0.0);
vec4 t2=textureLod(ltc_2,uv,0.0);
mat3 mInv=mat3(
vec3(t1.x,0,t1.y),
vec3(0,1,0),
vec3(t1.z,0,t1.w)
);
vec3 fresnel=(material.specularColorBlended * t2.x + (material.specularF90 - material.specularColorBlended) * t2.y);
reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate(normal,viewDir,position,mInv,rectCoords);
reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate(normal,viewDir,position,mat3(1.0),rectCoords);
#ifdef USE_CLEARCOAT
vec3 Ncc=geometryClearcoatNormal;
vec2 uvClearcoat=LTC_Uv(Ncc,viewDir,material.clearcoatRoughness);
vec4 t1Clearcoat=textureLod(ltc_1,uvClearcoat,0.0);
vec4 t2Clearcoat=textureLod(ltc_2,uvClearcoat,0.0);
mat3 mInvClearcoat=mat3(
vec3(t1Clearcoat.x,0,t1Clearcoat.y),
vec3(0,1,0),
vec3(t1Clearcoat.z,0,t1Clearcoat.w)
);
vec3 fresnelClearcoat=material.clearcoatF0 * t2Clearcoat.x + (material.clearcoatF90 - material.clearcoatF0) * t2Clearcoat.y;
clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate(Ncc,viewDir,position,mInvClearcoat,rectCoords);
#endif
}
#endif
void RE_Direct_Physical(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight) {
float dotNL=saturate(dot(geometryNormal,directLight.direction));
vec3 irradiance=dotNL * directLight.color;
#ifdef USE_CLEARCOAT
float dotNLcc=saturate(dot(geometryClearcoatNormal,directLight.direction));
vec3 ccIrradiance=dotNLcc * directLight.color;
clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat(directLight.direction,geometryViewDir,geometryClearcoatNormal,material);
#endif
#ifdef USE_SHEEN
sheenSpecularDirect += irradiance * BRDF_Sheen(directLight.direction,geometryViewDir,geometryNormal,material.sheenColor,material.sheenRoughness);
float sheenAlbedoV=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenAlbedoL=IBLSheenBRDF(geometryNormal,directLight.direction,material.sheenRoughness);
float sheenEnergyComp=1.0 - max3(material.sheenColor) * max(sheenAlbedoV,sheenAlbedoL);
irradiance *= sheenEnergyComp;
#endif
vec3 specularBRDF=BRDF_GGX(directLight.direction,geometryViewDir,geometryNormal,material);
#ifdef USE_RETROREFLECTION
vec3 retroViewDir=reflect(- geometryViewDir,geometryNormal);
vec3 retroSpecularBRDF=BRDF_GGX(directLight.direction,retroViewDir,geometryNormal,material);
specularBRDF=mix(specularBRDF,retroSpecularBRDF,saturate(material.retroreflectivity));
#endif
reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
vec3 halfDir=normalize(directLight.direction + geometryViewDir);
float dotVH=saturate(dot(geometryViewDir,halfDir));
vec3 F=F_Schlick(material.specularColor,material.specularF90,dotVH);
#ifdef USE_RETROREFLECTION
vec3 retroHalfDir=normalize(directLight.direction + retroViewDir);
float dotRetroVH=saturate(dot(retroViewDir,retroHalfDir));
vec3 retroF=F_Schlick(material.specularColor,material.specularF90,dotRetroVH);
F=mix(F,retroF,saturate(material.retroreflectivity));
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
vec3 diffuseBRDF=BRDF_EON(directLight.direction,geometryViewDir,geometryNormal,material.diffuseColor,material.diffuseRoughness) * (1.0 - material.metalness);
#else
vec3 diffuseBRDF=BRDF_Lambert(material.diffuseContribution);
#endif
reflectedLight.directDiffuse += irradiance * diffuseBRDF * (1.0 - F);
}
void RE_IndirectDiffuse_Physical(const in vec3 irradiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight) {
vec3 singleScattering=vec3(0.0);
vec3 multiScattering=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScattering,multiScattering);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScattering,multiScattering);
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
float dotNV=saturate(dot(geometryNormal,geometryViewDir));
vec3 diffuseAlbedo=EON_DirectionalAlbedo(material.diffuseColor,material.diffuseRoughness,dotNV) * (1.0 - material.metalness);
vec3 diffuse=irradiance * RECIPROCAL_PI * diffuseAlbedo * (1.0 - singleScattering - multiScattering);
#else
vec3 diffuse=irradiance * BRDF_Lambert(material.diffuseContribution) * (1.0 - singleScattering - multiScattering);
#endif
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
float sheenEnergyComp=1.0 - max3(material.sheenColor) * sheenAlbedo;
diffuse *= sheenEnergyComp;
#endif
reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical(const in vec3 radiance,const in vec3 clearcoatRadiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight) {
#ifdef USE_CLEARCOAT
clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF(geometryClearcoatNormal,geometryViewDir,material.clearcoatF0,material.clearcoatF90,material.clearcoatRoughness);
#endif
vec3 singleScatteringDielectric=vec3(0.0);
vec3 multiScatteringDielectric=vec3(0.0);
vec3 singleScatteringMetallic=vec3(0.0);
vec3 multiScatteringMetallic=vec3(0.0);
#ifdef USE_IRIDESCENCE
computeMultiscatteringIridescence(material.dfg,material.specularColor,material.specularF90,material.iridescence,material.iridescenceF0Dielectric,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscatteringIridescence(material.dfg,material.diffuseColor,material.specularF90,material.iridescence,material.iridescenceF0Metallic,singleScatteringMetallic,multiScatteringMetallic);
#else
computeMultiscattering(material.dfg,material.specularColor,material.specularF90,singleScatteringDielectric,multiScatteringDielectric);
computeMultiscattering(material.dfg,material.diffuseColor,material.specularF90,singleScatteringMetallic,multiScatteringMetallic);
#endif
vec3 singleScattering=mix(singleScatteringDielectric,singleScatteringMetallic,material.metalness);
vec3 multiScattering=mix(multiScatteringDielectric,multiScatteringMetallic,material.metalness);
vec3 indirectSpecular=radiance * (singleScattering + multiScattering);
#ifdef USE_SHEEN
float sheenAlbedo=IBLSheenBRDF(geometryNormal,geometryViewDir,material.sheenRoughness);
float sheenEnergyComp=1.0 - max3(material.sheenColor) * sheenAlbedo;
indirectSpecular *= sheenEnergyComp;
#endif
reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion(const in float dotNV,const in float ambientOcclusion,const in float roughness) {
return saturate(pow(dotNV + ambientOcclusion,exp2(- 16.0 * roughness - 1.0)) - 1.0 + ambientOcclusion);
}
vec3 computeMultiBounceOcclusion(const in float visibility,const in vec3 albedo) {
vec3 a=2.0404 * albedo - 0.3324;
vec3 b=- 4.7951 * albedo + 0.6417;
vec3 c=2.7552 * albedo + 0.6903;
return max(vec3(visibility),((visibility * a + b) * visibility + c) * visibility);
}`,Up=`
vec3 geometryPosition=- vViewPosition;
vec3 geometryNormal=normal;
vec3 geometryViewDir=(isOrthographic) ? vec3(0,0,1) : normalize(vViewPosition);
vec3 geometryClearcoatNormal=vec3(0.0);
#ifdef USE_CLEARCOAT
geometryClearcoatNormal=clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
float dotNVi=saturate(dot(normal,geometryViewDir));
if (material.iridescenceThickness == 0.0) {
material.iridescence=0.0;
} else {
material.iridescence=saturate(material.iridescence);
}
if (material.iridescence > 0.0) {
vec3 iridescenceFresnelDielectric=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.specularColor);
vec3 iridescenceFresnelMetallic=evalIridescence(1.0,material.iridescenceIOR,dotNVi,material.iridescenceThickness,material.diffuseColor);
material.iridescenceFresnel=mix(iridescenceFresnelDielectric,iridescenceFresnelMetallic,material.metalness);
material.iridescenceF0Dielectric=Schlick_to_F0(iridescenceFresnelDielectric,1.0,dotNVi);
material.iridescenceF0Metallic=Schlick_to_F0(iridescenceFresnelMetallic,1.0,dotNVi);
}
#endif
#ifdef STANDARD
float dotNVms=saturate(dot(geometryNormal,geometryViewDir));
material.dfg=textureLod(dfgLUT,vec2(material.roughness,dotNVms),0.0).rg;
#if (NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0)
float EssMs=material.dfg.x + material.dfg.y;
material.multiScatteringCompensation=1.0 + material.specularColorBlended * (1.0 / EssMs - 1.0);
#endif
#endif
IncidentLight directLight;
#if (NUM_POINT_LIGHTS > 0) && defined(RE_Direct)
PointLight pointLight;
#if defined(USE_SHADOWMAP) && NUM_POINT_LIGHT_SHADOWS > 0
PointLightShadow pointLightShadow;
#endif
#pragma unroll_loop_start
for (int i=0; i < NUM_POINT_LIGHTS; i ++) {
pointLight=pointLights[ i ];
getPointLightInfo(pointLight,geometryPosition,directLight);
#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS) && (defined(SHADOWMAP_TYPE_PCF) || defined(SHADOWMAP_TYPE_BASIC))
pointLightShadow=pointLightShadows[ i ];
directLight.color *= (directLight.visible && receiveShadow) ? getPointShadow(pointShadowMap[ i ],pointLightShadow.shadowMapSize,pointLightShadow.shadowIntensity,pointLightShadow.shadowBias,pointLightShadow.shadowRadius,vPointShadowCoord[ i ],pointLightShadow.shadowCameraNear,pointLightShadow.shadowCameraFar) : 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if (NUM_SPOT_LIGHTS > 0) && defined(RE_Direct)
SpotLight spotLight;
vec4 spotColor;
vec3 spotLightCoord;
bool inSpotLightMap;
#if defined(USE_SHADOWMAP) && NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLightShadow;
#endif
#pragma unroll_loop_start
for (int i=0; i < NUM_SPOT_LIGHTS; i ++) {
spotLight=spotLights[ i ];
getSpotLightInfo(spotLight,geometryPosition,directLight);
#if (UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS)
#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
#elif (UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS)
#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
#else
#define SPOT_LIGHT_MAP_INDEX (UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS)
#endif
#if (SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS)
spotLightCoord=vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
inSpotLightMap=all(lessThan(abs(spotLightCoord * 2. - 1.),vec3(1.0)));
spotColor=texture2D(spotLightMap[ SPOT_LIGHT_MAP_INDEX ],spotLightCoord.xy);
directLight.color=inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
#endif
#undef SPOT_LIGHT_MAP_INDEX
#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS)
spotLightShadow=spotLightShadows[ i ];
directLight.color *= (directLight.visible && receiveShadow) ? getShadow(spotShadowMap[ i ],spotLightShadow.shadowMapSize,spotLightShadow.shadowIntensity,spotLightShadow.shadowBias,spotLightShadow.shadowRadius,vSpotLightCoord[ i ]) : 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if (NUM_SUN_LIGHTS > 0) && defined(RE_Direct)
SunLight sunLight;
#if defined(USE_SHADOWMAP) && NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLightShadow;
#endif
#pragma unroll_loop_start
for (int i=0; i < NUM_SUN_LIGHTS; i ++) {
sunLight=sunLights[ i ];
getSunLightInfo(sunLight,directLight);
#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS)
sunLightShadow=sunLightShadows[ i ];
directLight.color *= (directLight.visible && receiveShadow) ? getSunShadow(sunShadowMap[ i ],sunLightShadow,UNROLLED_LOOP_INDEX) : 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if (NUM_DIR_LIGHTS > 0) && defined(RE_Direct)
DirectionalLight directionalLight;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLightShadow;
#endif
#pragma unroll_loop_start
for (int i=0; i < NUM_DIR_LIGHTS; i ++) {
directionalLight=directionalLights[ i ];
getDirectionalLightInfo(directionalLight,directLight);
#if defined(USE_SHADOWMAP) && (UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS)
directionalLightShadow=directionalLightShadows[ i ];
directLight.color *= (directLight.visible && receiveShadow) ? getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]) : 1.0;
#endif
RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if (NUM_RECT_AREA_LIGHTS > 0) && defined(RE_Direct_RectArea)
RectAreaLight rectAreaLight;
#pragma unroll_loop_start
for (int i=0; i < NUM_RECT_AREA_LIGHTS; i ++) {
rectAreaLight=rectAreaLights[ i ];
RE_Direct_RectArea(rectAreaLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
}
#pragma unroll_loop_end
#endif
#if defined(RE_IndirectDiffuse)
vec3 irradiance=getAmbientLightIrradiance(ambientLightColor);
#if (NUM_HEMI_LIGHTS > 0)
#pragma unroll_loop_start
for (int i=0; i < NUM_HEMI_LIGHTS; i ++) {
irradiance += getHemisphereLightIrradiance(hemisphereLights[ i ],geometryNormal);
}
#pragma unroll_loop_end
#endif
#if NUM_LIGHT_PROBE_GRIDS > 0
vec3 probeWorldPos=((vec4(geometryPosition,1.0) - viewMatrix[ 3 ]) * viewMatrix).xyz;
vec3 probeWorldNormal=transformNormalByInverseViewMatrix(geometryNormal,viewMatrix);
int probeGrid=- 1;
#pragma unroll_loop_start
for (int i=0; i < NUM_LIGHT_PROBE_GRIDS; i ++) {
if (isInsideLightProbeGrid(probeWorldPos,probeWorldNormal,probesMin[ i ],probesMax[ i ],probesResolution[ i ])) probeGrid=UNROLLED_LOOP_INDEX;
}
#pragma unroll_loop_end
#pragma unroll_loop_start
for (int i=0; i < NUM_LIGHT_PROBE_GRIDS; i ++) {
if (probeGrid == UNROLLED_LOOP_INDEX) irradiance += getLightProbeGridIrradiance(probesSH[ i ],probesMin[ i ],probesMax[ i ],probesResolution[ i ],probeWorldPos,probeWorldNormal) * probesIntensity[ i ];
}
#pragma unroll_loop_end
#endif
#endif
#if defined(RE_IndirectSpecular)
#ifdef USE_ANISOTROPY
vec3 radianceNormal=getAnisotropyBentNormal(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 radianceNormal=geometryNormal;
#endif
vec3 radiance=getIndirectLightRadiance(reflect(- geometryViewDir,radianceNormal),radianceNormal,material.roughness);
#ifdef USE_RETROREFLECTION
radiance=mix(radiance,getIndirectLightRadiance(geometryViewDir,radianceNormal,material.roughness),saturate(material.retroreflectivity));
#endif
vec3 clearcoatRadiance=vec3(0.0);
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIndirectLightRadiance(reflect(- geometryViewDir,geometryClearcoatNormal),geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif`,Fp=`#if defined(RE_IndirectDiffuse)
#ifdef USE_LIGHTMAP
vec4 lightMapTexel=texture2D(lightMap,vLightMapUv);
vec3 lightMapIrradiance=lightMapTexel.rgb * lightMapIntensity;
irradiance += lightMapIrradiance;
#endif
#if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_PMREM)
#if defined(STANDARD) || defined(LAMBERT) || defined(PHONG)
irradiance += getIBLIrradiance(geometryNormal);
#endif
#endif
#endif
#if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
#ifdef USE_ANISOTROPY
vec3 iblRadiance=getIBLAnisotropyRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 iblRadiance=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
#ifdef USE_RETROREFLECTION
#ifdef USE_ANISOTROPY
vec3 retroIBLRadiance=getIBLAnisotropyRetroRadiance(geometryViewDir,geometryNormal,material.roughness,material.anisotropyB,material.anisotropy);
#else
vec3 retroIBLRadiance=getIBLRetroRadiance(geometryViewDir,geometryNormal,material.roughness);
#endif
iblRadiance=mix(iblRadiance,retroIBLRadiance,saturate(material.retroreflectivity));
#endif
radiance += iblRadiance;
#ifdef USE_CLEARCOAT
clearcoatRadiance += getIBLRadiance(geometryViewDir,geometryClearcoatNormal,material.clearcoatRoughness);
#endif
#endif`,Op=`#if defined(RE_IndirectDiffuse)
RE_IndirectDiffuse(irradiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif
#if defined(RE_IndirectSpecular)
RE_IndirectSpecular(radiance,clearcoatRadiance,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid(vec3 worldPos,vec3 worldNormal,vec3 probesMin,vec3 probesMax,vec3 probesResolution) {
vec3 spacing=(probesMax - probesMin) / probesResolution;
vec3 samplePos=worldPos + worldNormal * spacing * 0.5 * step(1.5,probesResolution);
vec3 margin=spacing * 0.01;
return all(greaterThanEqual(samplePos,probesMin - margin)) && all(lessThanEqual(samplePos,probesMax + margin));
}
vec3 getLightProbeGridIrradiance(highp sampler3D probesSH,vec3 probesMin,vec3 probesMax,vec3 probesResolution,vec3 worldPos,vec3 worldNormal) {
vec3 res=probesResolution;
vec3 gridRange=probesMax - probesMin;
vec3 probeSpacing=gridRange / res;
vec3 samplePos=worldPos + worldNormal * probeSpacing * 0.5;
vec3 uvw=clamp((samplePos - probesMin) / gridRange,0.5 / res,1.0 - 0.5 / res);
float nz         =res.z;
float paddedSlices=nz + 2.0;
float atlasDepth =7.0 * paddedSlices;
float uvZBase    =uvw.z * nz + 1.0;
vec4 s0=textureLod(probesSH,vec3(uvw.xy,(uvZBase) / atlasDepth),0.0);
vec4 s1=textureLod(probesSH,vec3(uvw.xy,(uvZBase +       paddedSlices) / atlasDepth),0.0);
vec4 s2=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 2.0 * paddedSlices) / atlasDepth),0.0);
vec4 s3=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 3.0 * paddedSlices) / atlasDepth),0.0);
vec4 s4=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 4.0 * paddedSlices) / atlasDepth),0.0);
vec4 s5=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 5.0 * paddedSlices) / atlasDepth),0.0);
vec4 s6=textureLod(probesSH,vec3(uvw.xy,(uvZBase + 6.0 * paddedSlices) / atlasDepth),0.0);
vec3 c0=s0.xyz;
vec3 c1=vec3(s0.w,s1.xy);
vec3 c2=vec3(s1.zw,s2.x);
vec3 c3=s2.yzw;
vec3 c4=s3.xyz;
vec3 c5=vec3(s3.w,s4.xy);
vec3 c6=vec3(s4.zw,s5.x);
vec3 c7=s5.yzw;
vec3 c8=s6.xyz;
float x=worldNormal.x,y=worldNormal.y,z=worldNormal.z;
vec3 result=c0 * 0.886227;
result += c1 * 2.0 * 0.511664 * y;
result += c2 * 2.0 * 0.511664 * z;
result += c3 * 2.0 * 0.511664 * x;
result += c4 * 2.0 * 0.429043 * x * y;
result += c5 * 2.0 * 0.429043 * y * z;
result += c6 * (0.743125 * z * z - 0.247708);
result += c7 * 2.0 * 0.429043 * x * z;
result += c8 * 0.429043 * (x * x - y * y);
return max(result,vec3(0.0));
}
#endif`,kp=`#if defined(USE_LOGARITHMIC_DEPTH_BUFFER)
gl_FragDepth=vIsPerspective == 0.0 ? gl_FragCoord.z : log2(vFragDepth) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined(USE_LOGARITHMIC_DEPTH_BUFFER)
uniform float logDepthBufFC;
varying float vFragDepth;
varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
varying float vFragDepth;
varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
vFragDepth=1.0 + gl_Position.w;
vIsPerspective=float(isPerspectiveMatrix(projectionMatrix));
#endif`,Vp=`#ifdef USE_MAP
vec4 sampledDiffuseColor=texture2D(map,vMapUv);
#ifdef DECODE_VIDEO_TEXTURE
sampledDiffuseColor=sRGBTransferEOTF(sampledDiffuseColor);
#endif
diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
uniform sampler2D map;
#endif`,Xp=`#if defined(USE_MAP) || defined(USE_ALPHAMAP)
#if defined(USE_POINTS_UV)
vec2 uv=vUv;
#else
vec2 uv=(uvTransform * vec3(gl_PointCoord.x,1.0 - gl_PointCoord.y,1)).xy;
#endif
#endif
#ifdef USE_MAP
diffuseColor *= texture2D(map,uv);
#endif
#ifdef USE_ALPHAMAP
diffuseColor.a *= texture2D(alphaMap,uv).g;
#endif`,qp=`#if defined(USE_POINTS_UV)
varying vec2 vUv;
#else
#if defined(USE_MAP) || defined(USE_ALPHAMAP)
uniform mat3 uvTransform;
#endif
#endif
#ifdef USE_MAP
uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
uniform sampler2D alphaMap;
#endif`,$p=`float metalnessFactor=metalness;
#ifdef USE_METALNESSMAP
vec4 texelMetalness=texture2D(metalnessMap,vMetalnessMapUv);
metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
float morphTargetInfluences[ MORPHTARGETS_COUNT ];
float morphTargetBaseInfluence=texelFetch(morphTexture,ivec2(0,gl_InstanceID),0).r;
for (int i=0; i < MORPHTARGETS_COUNT; i ++) {
morphTargetInfluences[i]= texelFetch(morphTexture,ivec2(i + 1,gl_InstanceID),0).r;
}
#endif`,Zp=`#if defined(USE_MORPHCOLORS)
#if defined(USE_COLOR_ALPHA)
vColor *= morphTargetBaseInfluence;
#elif defined(USE_COLOR)
vColor.rgb *= morphTargetBaseInfluence;
#endif
for (int i=0; i < MORPHTARGETS_COUNT; i ++) {
#if defined(USE_COLOR_ALPHA)
if (morphTargetInfluences[ i ] != 0.0) vColor += getMorph(gl_VertexID,i,2) * morphTargetInfluences[ i ];
#elif defined(USE_COLOR)
if (morphTargetInfluences[ i ] != 0.0) vColor.rgb += getMorph(gl_VertexID,i,2).rgb * morphTargetInfluences[ i ];
#endif
}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
objectNormal *= morphTargetBaseInfluence;
for (int i=0; i < MORPHTARGETS_COUNT; i ++) {
if (morphTargetInfluences[ i ] != 0.0) objectNormal += getMorph(gl_VertexID,i,1).xyz * morphTargetInfluences[ i ];
}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
#ifndef USE_INSTANCING_MORPH
uniform float morphTargetBaseInfluence;
uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
#endif
uniform sampler2DArray morphTargetsTexture;
uniform ivec2 morphTargetsTextureSize;
vec4 getMorph(const in int vertexIndex,const in int morphTargetIndex,const in int offset) {
int texelIndex=vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
int y=texelIndex / morphTargetsTextureSize.x;
int x=texelIndex - y * morphTargetsTextureSize.x;
ivec3 morphUV=ivec3(x,y,morphTargetIndex);
return texelFetch(morphTargetsTexture,morphUV,0);
}
#endif`,jp=`#ifdef USE_MORPHTARGETS
transformed *= morphTargetBaseInfluence;
for (int i=0; i < MORPHTARGETS_COUNT; i ++) {
if (morphTargetInfluences[ i ] != 0.0) transformed += getMorph(gl_VertexID,i,0).xyz * morphTargetInfluences[ i ];
}
#endif`,em=`float faceDirection=gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
vec3 fdx=dFdx(vViewPosition);
vec3 fdy=dFdy(vViewPosition);
vec3 normal=normalize(cross(fdx,fdy));
#else
vec3 normal=normalize(vNormal);
#ifdef DOUBLE_SIDED
normal *= faceDirection;
#endif
#endif
#if defined(USE_NORMALMAP_TANGENTSPACE) || defined(USE_CLEARCOAT_NORMALMAP) || defined(USE_ANISOTROPY)
#ifdef USE_TANGENT
mat3 tbn=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn=getTangentFrame(- vViewPosition,normal,
#if defined(USE_NORMALMAP)
vNormalMapUv
#elif defined(USE_CLEARCOAT_NORMALMAP)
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
mat3 tbn2=mat3(normalize(vTangent),normalize(vBitangent),normal);
#else
mat3 tbn2=getTangentFrame(- vViewPosition,normal,vClearcoatNormalMapUv);
#endif
#ifdef DOUBLE_SIDED
tbn2[0] *= faceDirection;
tbn2[1] *= faceDirection;
#endif
#endif
vec3 nonPerturbedNormal=normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
normal=texture2D(normalMap,vNormalMapUv).xyz * 2.0 - 1.0;
#ifdef FLIP_SIDED
normal=- normal;
#endif
#ifdef DOUBLE_SIDED
normal=normal * faceDirection;
#endif
normal=normalize(normalMatrix * normal);
#elif defined(USE_NORMALMAP_TANGENTSPACE)
vec3 mapN=texture2D(normalMap,vNormalMapUv).xyz * 2.0 - 1.0;
#if defined(USE_PACKED_NORMALMAP)
mapN=vec3(mapN.xy,sqrt(saturate(1.0 - dot(mapN.xy,mapN.xy))));
#endif
mapN.xy *= normalScale;
normal=normalize(tbn * mapN);
#elif defined(USE_BUMPMAP)
normal=perturbNormalArb(- vViewPosition,normal,dHdxy_fwd(),faceDirection);
#endif`,nm=`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,im=`#ifndef FLAT_SHADED
varying vec3 vNormal;
#ifdef USE_TANGENT
varying vec3 vTangent;
varying vec3 vBitangent;
#endif
#endif`,sm=`#ifndef FLAT_SHADED
vNormal=normalize(transformedNormal);
#ifdef USE_TANGENT
vTangent=normalize(transformedTangent);
vBitangent=normalize(cross(vNormal,vTangent) * tangent.w);
#ifdef FLIP_SIDED
vBitangent=- vBitangent;
#endif
#endif
#endif`,rm=`#ifdef USE_NORMALMAP
uniform sampler2D normalMap;
uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
uniform mat3 normalMatrix;
#endif
#if ! defined (USE_TANGENT) && (defined (USE_NORMALMAP_TANGENTSPACE) || defined (USE_CLEARCOAT_NORMALMAP) || defined(USE_ANISOTROPY))
mat3 getTangentFrame(vec3 eye_pos,vec3 surf_norm,vec2 uv) {
vec3 q0=dFdx(eye_pos.xyz);
vec3 q1=dFdy(eye_pos.xyz);
vec2 st0=dFdx(uv.st);
vec2 st1=dFdy(uv.st);
vec3 N=surf_norm;
vec3 q1perp=cross(q1,N);
vec3 q0perp=cross(N,q0);
vec3 T=q1perp * st0.x + q0perp * st1.x;
vec3 B=q1perp * st0.y + q0perp * st1.y;
float det=max(dot(T,T),dot(B,B));
float scale=(det == 0.0) ? 0.0 : inversesqrt(det);
return mat3(T * scale,B * scale,N);
}
#endif`,am=`#ifdef USE_CLEARCOAT
vec3 clearcoatNormal=nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
vec3 clearcoatMapN=texture2D(clearcoatNormalMap,vClearcoatNormalMapUv).xyz * 2.0 - 1.0;
clearcoatMapN.xy *= clearcoatNormalScale;
clearcoatNormal=normalize(tbn2 * clearcoatMapN);
#endif`,lm=`#ifdef USE_CLEARCOATMAP
uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
uniform sampler2D clearcoatNormalMap;
uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a=1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor=vec4(outgoingLight,diffuseColor.a);`,um=`vec3 packNormalToRGB(const in vec3 normal) {
return normalize(normal) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal(const in vec3 rgb) {
return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale=256. / 255.;const float UnpackDownscale=255. / 256.;const float ShiftRight8=1. / 256.;
const float Inv255=1. / 255.;
const vec4 PackFactors=vec4(1.0,256.0,256.0 * 256.0,256.0 * 256.0 * 256.0);
const vec2 UnpackFactors2=vec2(UnpackDownscale,1.0 / PackFactors.g);
const vec3 UnpackFactors3=vec3(UnpackDownscale / PackFactors.rg,1.0 / PackFactors.b);
const vec4 UnpackFactors4=vec4(UnpackDownscale / PackFactors.rgb,1.0 / PackFactors.a);
vec4 packDepthToRGBA(const in float v) {
if(v <= 0.0)
return vec4(0.,0.,0.,0.);
if(v >= 1.0)
return vec4(1.,1.,1.,1.);
float vuf;
float af=modf(v * PackFactors.a,vuf);
float bf=modf(vuf * ShiftRight8,vuf);
float gf=modf(vuf * ShiftRight8,vuf);
return vec4(vuf * Inv255,gf * PackUpscale,bf * PackUpscale,af);
}
vec3 packDepthToRGB(const in float v) {
if(v <= 0.0)
return vec3(0.,0.,0.);
if(v >= 1.0)
return vec3(1.,1.,1.);
float vuf;
float bf=modf(v * PackFactors.b,vuf);
float gf=modf(vuf * ShiftRight8,vuf);
return vec3(vuf * Inv255,gf * PackUpscale,bf);
}
vec2 packDepthToRG(const in float v) {
if(v <= 0.0)
return vec2(0.,0.);
if(v >= 1.0)
return vec2(1.,1.);
float vuf;
float gf=modf(v * 256.,vuf);
return vec2(vuf * Inv255,gf);
}
float unpackRGBAToDepth(const in vec4 v) {
return dot(v,UnpackFactors4);
}
float unpackRGBToDepth(const in vec3 v) {
return dot(v,UnpackFactors3);
}
float unpackRGToDepth(const in vec2 v) {
return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA(const in vec2 v) {
vec4 r=vec4(v.x,fract(v.x * 255.0),v.y,fract(v.y * 255.0));
return vec4(r.x - r.y / 255.0,r.y,r.z - r.w / 255.0,r.w);
}
vec2 unpackRGBATo2Half(const in vec4 v) {
return vec2(v.x + (v.y / 255.0),v.z + (v.w / 255.0));
}
float viewZToOrthographicDepth(const in float viewZ,const in float near,const in float far) {
return (viewZ + near) / (near - far);
}
float orthographicDepthToViewZ(const in float depth,const in float near,const in float far) {
#ifdef USE_REVERSED_DEPTH_BUFFER
return depth * (far - near) - far;
#else
return depth * (near - far) - near;
#endif
}
float viewZToPerspectiveDepth(const in float viewZ,const in float near,const in float far) {
return ((near + viewZ) * far) / ((far - near) * viewZ);
}
float perspectiveDepthToViewZ(const in float depth,const in float near,const in float far) {
#ifdef USE_REVERSED_DEPTH_BUFFER
return (near * far) / ((near - far) * depth - near);
#else
return (near * far) / ((far - near) * depth - far);
#endif
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
mvPosition=batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
mvPosition=instanceMatrix * mvPosition;
#endif
mvPosition=modelViewMatrix * mvPosition;
gl_Position=projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
gl_FragColor.rgb=dithering(gl_FragColor.rgb);
#endif`,mm=`#ifdef DITHERING
vec3 dithering(vec3 color) {
float grid_position=rand(gl_FragCoord.xy);
vec3 dither_shift_RGB=vec3(0.25 / 255.0,-0.25 / 255.0,0.25 / 255.0);
dither_shift_RGB=mix(2.0 * dither_shift_RGB,-2.0 * dither_shift_RGB,grid_position);
return color + dither_shift_RGB;
}
#endif`,gm=`float roughnessFactor=roughness;
#ifdef USE_ROUGHNESSMAP
vec4 texelRoughness=texture2D(roughnessMap,vRoughnessMapUv);
roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
#define SUN_LIGHT_CASCADES 2
#if defined(SHADOWMAP_TYPE_PCF)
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
#if defined(SHADOWMAP_TYPE_PCF)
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
#if defined(SHADOWMAP_TYPE_PCF)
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
#if defined(SHADOWMAP_TYPE_PCF)
uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
#elif defined(SHADOWMAP_TYPE_BASIC)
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
#if defined(SHADOWMAP_TYPE_PCF)
float interleavedGradientNoise(vec2 position) {
return fract(52.9829189 * fract(dot(position,vec2(0.06711056,0.00583715))));
}
vec2 vogelDiskSample(int sampleIndex,int samplesCount,float phi) {
const float goldenAngle=2.399963229728653;
float r=sqrt((float(sampleIndex) + 0.5) / float(samplesCount));
float theta=float(sampleIndex) * goldenAngle + phi;
return vec2(cos(theta),sin(theta)) * r;
}
#endif
#if defined(SHADOWMAP_TYPE_PCF)
float getShadow(sampler2DShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord) {
float shadow=1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum=shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest=inFrustum && shadowCoord.z <= 1.0;
if (frustumTest) {
vec2 texelSize=vec2(1.0) / shadowMapSize;
vec2 radius=shadowRadius * texelSize;
float phi=interleavedGradientNoise(gl_FragCoord.xy) * PI2;
shadow=(
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(0,5,phi) * radius,shadowCoord.z)) +
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(1,5,phi) * radius,shadowCoord.z)) +
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(2,5,phi) * radius,shadowCoord.z)) +
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(3,5,phi) * radius,shadowCoord.z)) +
texture(shadowMap,vec3(shadowCoord.xy + vogelDiskSample(4,5,phi) * radius,shadowCoord.z))
) * 0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined(SHADOWMAP_TYPE_VSM)
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord) {
float shadow=1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum=shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest=inFrustum && shadowCoord.z <= 1.0;
if (frustumTest) {
vec2 distribution=textureLod(shadowMap,shadowCoord.xy,0.0).rg;
float mean=distribution.x;
float variance=distribution.y * distribution.y;
#ifdef USE_REVERSED_DEPTH_BUFFER
float hard_shadow=step(mean,shadowCoord.z);
#else
float hard_shadow=step(shadowCoord.z,mean);
#endif
if (hard_shadow == 1.0) {
shadow=1.0;
} else {
variance=max(variance,0.0000001);
float d=shadowCoord.z - mean;
float p_max=variance / (variance + d * d);
p_max=clamp((p_max - 0.3) / 0.65,0.0,1.0);
shadow=max(hard_shadow,p_max);
}
}
return mix(1.0,shadow,shadowIntensity);
}
#else
float getShadow(sampler2D shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord) {
float shadow=1.0;
shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadowCoord.z -= shadowBias;
#else
shadowCoord.z += shadowBias;
#endif
bool inFrustum=shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
bool frustumTest=inFrustum && shadowCoord.z <= 1.0;
if (frustumTest) {
float depth=textureLod(shadowMap,shadowCoord.xy,0.0).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
shadow=step(depth,shadowCoord.z);
#else
shadow=step(shadowCoord.z,depth);
#endif
}
return mix(1.0,shadow,shadowIntensity);
}
#endif
#if NUM_SUN_LIGHT_SHADOWS > 0
float getSunShadow(
#if defined(SHADOWMAP_TYPE_PCF)
sampler2DShadow shadowMap,
#else
sampler2D shadowMap,
#endif
SunLightShadow sunLightShadow,
int shadowIndex
) {
vec4 shadowWorldPosition=vec4(vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias,1.0);
float viewDepth=vSunShadowWorldPosition.w;
int cascadeOffset=shadowIndex * SUN_LIGHT_CASCADES;
float shadow=1.0;
for (int i=SUN_LIGHT_CASCADES - 1; i >= 0; i --) {
vec4 cascade=sunShadowCascade[ cascadeOffset + i ];
if (viewDepth >= cascade.x && viewDepth < cascade.y) {
float cascadeShadow=getShadow(
shadowMap,
sunLightShadow.shadowMapSize,
sunLightShadow.shadowIntensity,
sunLightShadow.shadowBias,
sunLightShadow.shadowRadius,
sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
);
shadow=mix(cascadeShadow,shadow,smoothstep(cascade.z,cascade.y,viewDepth));
}
}
return shadow;
}
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#if defined(SHADOWMAP_TYPE_PCF)
float getPointShadow(samplerCubeShadow shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar) {
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 bd3D=normalize(lightToPosition);
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if (viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0) {
float lightDistance=length(lightToPosition);
float depthRange=shadowCameraFar - shadowCameraNear;
#ifdef USE_REVERSED_DEPTH_BUFFER
float depthA=- shadowCameraNear / depthRange - shadowBias;
float depthB=shadowCameraNear * shadowCameraFar / (depthRange * lightDistance);
#else
float depthA=shadowCameraFar / depthRange + shadowBias;
float depthB=- shadowCameraNear * shadowCameraFar / (depthRange * lightDistance);
#endif
float texelSize=shadowRadius / shadowMapSize.x;
vec3 absDir=abs(bd3D);
vec3 tangent=absDir.x > absDir.z ? vec3(0.0,1.0,0.0) : vec3(1.0,0.0,0.0);
tangent=normalize(cross(bd3D,tangent));
vec3 bitangent=cross(bd3D,tangent);
float phi=interleavedGradientNoise(gl_FragCoord.xy) * PI2;
shadow=0.0;
for (int i=0; i < 5; i ++) {
vec2 offset=vogelDiskSample(i,5,phi);
vec3 direction=bd3D + (tangent * offset.x + bitangent * offset.y) * texelSize;
vec3 absDirection=abs(direction);
float dp=depthA + depthB / max(max(absDirection.x,absDirection.y),absDirection.z);
shadow += texture(shadowMap,vec4(direction,dp));
}
shadow *= 0.2;
}
return mix(1.0,shadow,shadowIntensity);
}
#elif defined(SHADOWMAP_TYPE_BASIC)
float getPointShadow(samplerCube shadowMap,vec2 shadowMapSize,float shadowIntensity,float shadowBias,float shadowRadius,vec4 shadowCoord,float shadowCameraNear,float shadowCameraFar) {
float shadow=1.0;
vec3 lightToPosition=shadowCoord.xyz;
vec3 absVec=abs(lightToPosition);
float viewSpaceZ=max(max(absVec.x,absVec.y),absVec.z);
if (viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0) {
float dp=(shadowCameraFar * (viewSpaceZ - shadowCameraNear)) / (viewSpaceZ * (shadowCameraFar - shadowCameraNear));
dp += shadowBias;
vec3 bd3D=normalize(lightToPosition);
float depth=textureLod(shadowMap,bd3D,0.0).r;
#ifdef USE_REVERSED_DEPTH_BUFFER
depth=1.0 - depth;
#endif
shadow=step(dp,depth);
}
return mix(1.0,shadow,shadowIntensity);
}
#endif
#endif
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if (defined(USE_SHADOWMAP) && (NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0)) || (NUM_SPOT_LIGHT_COORDS > 0)
#ifdef HAS_NORMAL
vec3 shadowWorldNormal=transformNormalByInverseViewMatrix(transformedNormal,viewMatrix);
#else
vec3 shadowWorldNormal=vec3(0.0);
#endif
vec4 shadowWorldPosition;
#endif
#if defined(USE_SHADOWMAP)
#if NUM_SUN_LIGHT_SHADOWS > 0
vSunShadowWorldPosition=vec4(worldPosition.xyz,- mvPosition.z);
vSunShadowWorldNormal=shadowWorldNormal;
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for (int i=0; i < NUM_DIR_LIGHT_SHADOWS; i ++) {
shadowWorldPosition=worldPosition + vec4(shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias,0);
vDirectionalShadowCoord[ i ]=directionalShadowMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0
#pragma unroll_loop_start
for (int i=0; i < NUM_POINT_LIGHT_SHADOWS; i ++) {
shadowWorldPosition=worldPosition + vec4(shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias,0);
vPointShadowCoord[ i ]=pointShadowMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
#pragma unroll_loop_start
for (int i=0; i < NUM_SPOT_LIGHT_COORDS; i ++) {
shadowWorldPosition=worldPosition;
#if (defined(USE_SHADOWMAP) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS)
shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
#endif
vSpotLightCoord[ i ]=spotLightMatrix[ i ] * shadowWorldPosition;
}
#pragma unroll_loop_end
#endif`,Sm=`float getShadowMask() {
float shadow=1.0;
#ifdef USE_SHADOWMAP
#if NUM_SUN_LIGHT_SHADOWS > 0
SunLightShadow sunLight;
#pragma unroll_loop_start
for (int i=0; i < NUM_SUN_LIGHT_SHADOWS; i ++) {
sunLight=sunLightShadows[ i ];
shadow *= receiveShadow ? getSunShadow(sunShadowMap[ i ],sunLight,UNROLLED_LOOP_INDEX) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHT_SHADOWS > 0
DirectionalLightShadow directionalLight;
#pragma unroll_loop_start
for (int i=0; i < NUM_DIR_LIGHT_SHADOWS; i ++) {
directionalLight=directionalLightShadows[ i ];
shadow *= receiveShadow ? getShadow(directionalShadowMap[ i ],directionalLight.shadowMapSize,directionalLight.shadowIntensity,directionalLight.shadowBias,directionalLight.shadowRadius,vDirectionalShadowCoord[ i ]) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHT_SHADOWS > 0
SpotLightShadow spotLight;
#pragma unroll_loop_start
for (int i=0; i < NUM_SPOT_LIGHT_SHADOWS; i ++) {
spotLight=spotLightShadows[ i ];
shadow *= receiveShadow ? getShadow(spotShadowMap[ i ],spotLight.shadowMapSize,spotLight.shadowIntensity,spotLight.shadowBias,spotLight.shadowRadius,vSpotLightCoord[ i ]) : 1.0;
}
#pragma unroll_loop_end
#endif
#if NUM_POINT_LIGHT_SHADOWS > 0 && (defined(SHADOWMAP_TYPE_PCF) || defined(SHADOWMAP_TYPE_BASIC))
PointLightShadow pointLight;
#pragma unroll_loop_start
for (int i=0; i < NUM_POINT_LIGHT_SHADOWS; i ++) {
pointLight=pointLightShadows[ i ];
shadow *= receiveShadow ? getPointShadow(pointShadowMap[ i ],pointLight.shadowMapSize,pointLight.shadowIntensity,pointLight.shadowBias,pointLight.shadowRadius,vPointShadowCoord[ i ],pointLight.shadowCameraNear,pointLight.shadowCameraFar) : 1.0;
}
#pragma unroll_loop_end
#endif
#endif
return shadow;
}`,ym=`#ifdef USE_SKINNING
mat4 boneMatX=getBoneMatrix(skinIndex.x);
mat4 boneMatY=getBoneMatrix(skinIndex.y);
mat4 boneMatZ=getBoneMatrix(skinIndex.z);
mat4 boneMatW=getBoneMatrix(skinIndex.w);
#endif`,bm=`#ifdef USE_SKINNING
uniform mat4 bindMatrix;
uniform mat4 bindMatrixInverse;
uniform highp sampler2D boneTexture;
mat4 getBoneMatrix(const in float i) {
int size=textureSize(boneTexture,0).x;
int j=int(i) * 4;
int x=j % size;
int y=j / size;
vec4 v1=texelFetch(boneTexture,ivec2(x,y),0);
vec4 v2=texelFetch(boneTexture,ivec2(x + 1,y),0);
vec4 v3=texelFetch(boneTexture,ivec2(x + 2,y),0);
vec4 v4=texelFetch(boneTexture,ivec2(x + 3,y),0);
return mat4(v1,v2,v3,v4);
}
#endif`,Em=`#ifdef USE_SKINNING
vec4 skinVertex=bindMatrix * vec4(transformed,1.0);
vec4 skinned=vec4(0.0);
skinned += boneMatX * skinVertex * skinWeight.x;
skinned += boneMatY * skinVertex * skinWeight.y;
skinned += boneMatZ * skinVertex * skinWeight.z;
skinned += boneMatW * skinVertex * skinWeight.w;
transformed=(bindMatrixInverse * skinned).xyz;
#endif`,wm=`#ifdef USE_SKINNING
mat4 skinMatrix=mat4(0.0);
skinMatrix += skinWeight.x * boneMatX;
skinMatrix += skinWeight.y * boneMatY;
skinMatrix += skinWeight.z * boneMatZ;
skinMatrix += skinWeight.w * boneMatW;
skinMatrix=bindMatrixInverse * skinMatrix * bindMatrix;
objectNormal=vec4(skinMatrix * vec4(objectNormal,0.0)).xyz;
#ifdef USE_TANGENT
objectTangent=vec4(skinMatrix * vec4(objectTangent,0.0)).xyz;
#endif
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
vec4 texelSpecular=texture2D(specularMap,vSpecularMapUv);
specularStrength=texelSpecular.r;
#else
specularStrength=1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
uniform sampler2D specularMap;
#endif`,Rm=`#if defined(TONE_MAPPING)
gl_FragColor.rgb=toneMapping(gl_FragColor.rgb);
#endif`,Cm=`#ifndef saturate
#define saturate(a) clamp(a,0.0,1.0)
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping(vec3 color) {
return saturate(toneMappingExposure * color);
}
vec3 ReinhardToneMapping(vec3 color) {
color *= toneMappingExposure;
return saturate(color / (vec3(1.0) + color));
}
vec3 CineonToneMapping(vec3 color) {
color *= toneMappingExposure;
color=max(vec3(0.0),color - 0.004);
return pow((color * (6.2 * color + 0.5)) / (color * (6.2 * color + 1.7) + 0.06),vec3(2.2));
}
vec3 RRTAndODTFit(vec3 v) {
vec3 a=v * (v + 0.0245786) - 0.000090537;
vec3 b=v * (0.983729 * v + 0.4329510) + 0.238081;
return a / b;
}
vec3 ACESFilmicToneMapping(vec3 color) {
const mat3 ACESInputMat=mat3(
vec3(0.59719,0.07600,0.02840),		vec3(0.35458,0.90834,0.13383),
vec3(0.04823,0.01566,0.83777)
);
const mat3 ACESOutputMat=mat3(
vec3(1.60475,-0.10208,-0.00327),		vec3(-0.53108,1.10813,-0.07276),
vec3(-0.07367,-0.00605,1.07602)
);
color *= toneMappingExposure / 0.6;
color=ACESInputMat * color;
color=RRTAndODTFit(color);
color=ACESOutputMat * color;
return saturate(color);
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB=mat3(
vec3(1.6605,- 0.1246,- 0.0182),
vec3(- 0.5876,1.1329,- 0.1006),
vec3(- 0.0728,- 0.0083,1.1187)
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020=mat3(
vec3(0.6274,0.0691,0.0164),
vec3(0.3293,0.9195,0.0880),
vec3(0.0433,0.0113,0.8956)
);
vec3 agxDefaultContrastApprox(vec3 x) {
vec3 x2=x * x;
vec3 x4=x2 * x2;
return + 15.5 * x4 * x2
- 40.14 * x4 * x
+ 31.96 * x4
- 6.868 * x2 * x
+ 0.4298 * x2
+ 0.1191 * x
- 0.00232;
}
vec3 AgXToneMapping(vec3 color) {
const mat3 AgXInsetMatrix=mat3(
vec3(0.856627153315983,0.137318972929847,0.11189821299995),
vec3(0.0951212405381588,0.761241990602591,0.0767994186031903),
vec3(0.0482516061458583,0.101439036467562,0.811302368396859)
);
const mat3 AgXOutsetMatrix=mat3(
vec3(1.1271005818144368,- 0.1413297634984383,- 0.14132976349843826),
vec3(- 0.11060664309660323,1.157823702216272,- 0.11060664309660294),
vec3(- 0.016493938717834573,- 0.016493938717834257,1.2519364065950405)
);
const float AgxMinEv=- 12.47393;	const float AgxMaxEv=4.026069;
color *= toneMappingExposure;
color=LINEAR_SRGB_TO_LINEAR_REC2020 * color;
color=AgXInsetMatrix * color;
color=max(color,1e-10);	color=log2(color);
color=(color - AgxMinEv) / (AgxMaxEv - AgxMinEv);
color=clamp(color,0.0,1.0);
color=agxDefaultContrastApprox(color);
color=AgXOutsetMatrix * color;
color=pow(max(vec3(0.0),color),vec3(2.2));
color=LINEAR_REC2020_TO_LINEAR_SRGB * color;
color=clamp(color,0.0,1.0);
return color;
}
vec3 NeutralToneMapping(vec3 color) {
const float StartCompression=0.8 - 0.04;
const float Desaturation=0.15;
color *= toneMappingExposure;
float x=min(color.r,min(color.g,color.b));
float offset=x < 0.08 ? x - 6.25 * x * x : 0.04;
color -= offset;
float peak=max(color.r,max(color.g,color.b));
if (peak < StartCompression) return color;
float d=1. - StartCompression;
float newPeak=1. - d * d / (peak + d - StartCompression);
color *= newPeak / peak;
float g=1. - 1. / (Desaturation * (peak - newPeak) + 1.);
return mix(color,vec3(newPeak),g);
}
vec3 CustomToneMapping(vec3 color) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
material.transmission=transmission;
material.transmissionAlpha=1.0;
material.thickness=thickness;
material.attenuationDistance=attenuationDistance;
material.attenuationColor=attenuationColor;
#ifdef USE_TRANSMISSIONMAP
material.transmission *= texture2D(transmissionMap,vTransmissionMapUv).r;
#endif
#ifdef USE_THICKNESSMAP
material.thickness *= texture2D(thicknessMap,vThicknessMapUv).g;
#endif
vec3 pos=vWorldPosition;
vec3 v=normalize(cameraPosition - pos);
vec3 n=transformNormalByInverseViewMatrix(normal,viewMatrix);
vec4 transmitted=getIBLVolumeRefraction(
n,v,material.roughness,material.diffuseContribution,material.specularColorBlended,material.specularF90,
pos,modelMatrix,viewMatrix,projectionMatrix,material.dispersion,material.ior,material.thickness,
material.attenuationColor,material.attenuationDistance);
material.transmissionAlpha=mix(material.transmissionAlpha,transmitted.a,material.transmission);
totalDiffuse=mix(totalDiffuse,transmitted.rgb,material.transmission);
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
float w0(float a) {
return (1.0 / 6.0) * (a * (a * (- a + 3.0) - 3.0) + 1.0);
}
float w1(float a) {
return (1.0 / 6.0) * (a *  a * (3.0 * a - 6.0) + 4.0);
}
float w2(float a){
return (1.0 / 6.0) * (a * (a * (- 3.0 * a + 3.0) + 3.0) + 1.0);
}
float w3(float a) {
return (1.0 / 6.0) * (a * a * a);
}
float g0(float a) {
return w0(a) + w1(a);
}
float g1(float a) {
return w2(a) + w3(a);
}
float h0(float a) {
return - 1.0 + w1(a) / (w0(a) + w1(a));
}
float h1(float a) {
return 1.0 + w3(a) / (w2(a) + w3(a));
}
vec4 bicubic(sampler2D tex,vec2 uv,vec4 texelSize,float lod) {
uv=uv * texelSize.zw + 0.5;
vec2 iuv=floor(uv);
vec2 fuv=fract(uv);
float g0x=g0(fuv.x);
float g1x=g1(fuv.x);
float h0x=h0(fuv.x);
float h1x=h1(fuv.x);
float h0y=h0(fuv.y);
float h1y=h1(fuv.y);
vec2 p0=(vec2(iuv.x + h0x,iuv.y + h0y) - 0.5) * texelSize.xy;
vec2 p1=(vec2(iuv.x + h1x,iuv.y + h0y) - 0.5) * texelSize.xy;
vec2 p2=(vec2(iuv.x + h0x,iuv.y + h1y) - 0.5) * texelSize.xy;
vec2 p3=(vec2(iuv.x + h1x,iuv.y + h1y) - 0.5) * texelSize.xy;
return g0(fuv.y) * (g0x * textureLod(tex,p0,lod) + g1x * textureLod(tex,p1,lod)) +
g1(fuv.y) * (g0x * textureLod(tex,p2,lod) + g1x * textureLod(tex,p3,lod));
}
vec4 textureBicubic(sampler2D sampler,vec2 uv,float lod) {
vec2 fLodSize=vec2(textureSize(sampler,int(lod)));
vec2 cLodSize=vec2(textureSize(sampler,int(lod + 1.0)));
vec2 fLodSizeInv=1.0 / fLodSize;
vec2 cLodSizeInv=1.0 / cLodSize;
vec4 fSample=bicubic(sampler,uv,vec4(fLodSizeInv,fLodSize),floor(lod));
vec4 cSample=bicubic(sampler,uv,vec4(cLodSizeInv,cLodSize),ceil(lod));
return mix(fSample,cSample,fract(lod));
}
vec3 getVolumeTransmissionRay(const in vec3 n,const in vec3 v,const in float thickness,const in float ior,const in mat4 modelMatrix) {
vec3 refractionVector=refract(- v,normalize(n),1.0 / ior);
vec3 modelScale;
modelScale.x=length(vec3(modelMatrix[ 0 ].xyz));
modelScale.y=length(vec3(modelMatrix[ 1 ].xyz));
modelScale.z=length(vec3(modelMatrix[ 2 ].xyz));
return normalize(refractionVector) * thickness * modelScale;
}
float applyIorToRoughness(const in float roughness,const in float ior) {
return roughness * clamp(ior * 2.0 - 2.0,0.0,1.0);
}
vec4 getTransmissionSample(const in vec2 fragCoord,const in float roughness,const in float ior) {
float lod=log2(transmissionSamplerSize.x) * applyIorToRoughness(roughness,ior);
return textureBicubic(transmissionSamplerMap,fragCoord.xy,lod);
}
vec3 volumeAttenuation(const in float transmissionDistance,const in vec3 attenuationColor,const in float attenuationDistance) {
if (isinf(attenuationDistance)) {
return vec3(1.0);
} else {
vec3 attenuationCoefficient=-log(attenuationColor) / attenuationDistance;
vec3 transmittance=exp(- attenuationCoefficient * transmissionDistance);			return transmittance;
}
}
vec4 getIBLVolumeRefraction(const in vec3 n,const in vec3 v,const in float roughness,const in vec3 diffuseColor,
const in vec3 specularColor,const in float specularF90,const in vec3 position,const in mat4 modelMatrix,
const in mat4 viewMatrix,const in mat4 projMatrix,const in float dispersion,const in float ior,const in float thickness,
const in vec3 attenuationColor,const in float attenuationDistance) {
vec4 transmittedLight;
vec3 transmittance;
#ifdef USE_DISPERSION
float halfSpread=(ior - 1.0) * 0.025 * dispersion;
vec3 iors=vec3(ior - halfSpread,ior,ior + halfSpread);
for (int i=0; i < 3; i ++) {
vec3 transmissionRay=getVolumeTransmissionRay(n,v,thickness,iors[ i ],modelMatrix);
vec3 refractedRayExit=position + transmissionRay;
vec4 ndcPos=projMatrix * viewMatrix * vec4(refractedRayExit,1.0);
vec2 refractionCoords=ndcPos.xy / ndcPos.w;
refractionCoords += 1.0;
refractionCoords /= 2.0;
vec4 transmissionSample=getTransmissionSample(refractionCoords,roughness,iors[ i ]);
transmittedLight[ i ]=transmissionSample[ i ];
transmittedLight.a += transmissionSample.a;
transmittance[ i ]=diffuseColor[ i ] * volumeAttenuation(length(transmissionRay),attenuationColor,attenuationDistance)[ i ];
}
transmittedLight.a /= 3.0;
#else
vec3 transmissionRay=getVolumeTransmissionRay(n,v,thickness,ior,modelMatrix);
vec3 refractedRayExit=position + transmissionRay;
vec4 ndcPos=projMatrix * viewMatrix * vec4(refractedRayExit,1.0);
vec2 refractionCoords=ndcPos.xy / ndcPos.w;
refractionCoords += 1.0;
refractionCoords /= 2.0;
transmittedLight=getTransmissionSample(refractionCoords,roughness,ior);
transmittance=diffuseColor * volumeAttenuation(length(transmissionRay),attenuationColor,attenuationDistance);
#endif
vec3 attenuatedColor=transmittance * transmittedLight.rgb;
vec3 F=EnvironmentBRDF(n,v,specularColor,specularF90,roughness);
float transmittanceFactor=(transmittance.r + transmittance.g + transmittance.b) / 3.0;
return vec4((1.0 - F) * attenuatedColor,1.0 - (1.0 - transmittedLight.a) * transmittanceFactor);
}
#endif`,Im=`#if defined(USE_UV) || defined(USE_ANISOTROPY)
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
#endif`,Dm=`#if defined(USE_UV) || defined(USE_ANISOTROPY)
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
#endif`,Nm=`#if defined(USE_UV) || defined(USE_ANISOTROPY)
vUv=vec3(uv,1).xy;
#endif
#ifdef USE_MAP
vMapUv=(mapTransform * vec3(MAP_UV,1)).xy;
#endif
#ifdef USE_ALPHAMAP
vAlphaMapUv=(alphaMapTransform * vec3(ALPHAMAP_UV,1)).xy;
#endif
#ifdef USE_LIGHTMAP
vLightMapUv=(lightMapTransform * vec3(LIGHTMAP_UV,1)).xy;
#endif
#ifdef USE_AOMAP
vAoMapUv=(aoMapTransform * vec3(AOMAP_UV,1)).xy;
#endif
#ifdef USE_BUMPMAP
vBumpMapUv=(bumpMapTransform * vec3(BUMPMAP_UV,1)).xy;
#endif
#ifdef USE_NORMALMAP
vNormalMapUv=(normalMapTransform * vec3(NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
vDisplacementMapUv=(displacementMapTransform * vec3(DISPLACEMENTMAP_UV,1)).xy;
#endif
#ifdef USE_EMISSIVEMAP
vEmissiveMapUv=(emissiveMapTransform * vec3(EMISSIVEMAP_UV,1)).xy;
#endif
#ifdef USE_METALNESSMAP
vMetalnessMapUv=(metalnessMapTransform * vec3(METALNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ROUGHNESSMAP
vRoughnessMapUv=(roughnessMapTransform * vec3(ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
vDiffuseRoughnessMapUv=(diffuseRoughnessMapTransform * vec3(DIFFUSE_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_ANISOTROPYMAP
vAnisotropyMapUv=(anisotropyMapTransform * vec3(ANISOTROPYMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOATMAP
vClearcoatMapUv=(clearcoatMapTransform * vec3(CLEARCOATMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
vClearcoatNormalMapUv=(clearcoatNormalMapTransform * vec3(CLEARCOAT_NORMALMAP_UV,1)).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
vClearcoatRoughnessMapUv=(clearcoatRoughnessMapTransform * vec3(CLEARCOAT_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
vIridescenceMapUv=(iridescenceMapTransform * vec3(IRIDESCENCEMAP_UV,1)).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
vIridescenceThicknessMapUv=(iridescenceThicknessMapTransform * vec3(IRIDESCENCE_THICKNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
vSheenColorMapUv=(sheenColorMapTransform * vec3(SHEEN_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
vSheenRoughnessMapUv=(sheenRoughnessMapTransform * vec3(SHEEN_ROUGHNESSMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULARMAP
vSpecularMapUv=(specularMapTransform * vec3(SPECULARMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
vSpecularColorMapUv=(specularColorMapTransform * vec3(SPECULAR_COLORMAP_UV,1)).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
vSpecularIntensityMapUv=(specularIntensityMapTransform * vec3(SPECULAR_INTENSITYMAP_UV,1)).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
vTransmissionMapUv=(transmissionMapTransform * vec3(TRANSMISSIONMAP_UV,1)).xy;
#endif
#ifdef USE_THICKNESSMAP
vThicknessMapUv=(thicknessMapTransform * vec3(THICKNESSMAP_UV,1)).xy;
#endif`,Um=`#if defined(USE_ENVMAP) || defined(DISTANCE) || defined (USE_SHADOWMAP) || defined (USE_TRANSMISSION) || NUM_SPOT_LIGHT_COORDS > 0
vec4 worldPosition=vec4(transformed,1.0);
#ifdef USE_BATCHING
worldPosition=batchingMatrix * worldPosition;
#endif
#ifdef USE_INSTANCING
worldPosition=instanceMatrix * worldPosition;
#endif
worldPosition=modelMatrix * worldPosition;
#endif`;const Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,tg=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,ig=`#define NORMAL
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
}`,sg=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,ag=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,cg=`#define TOON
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
}`,hg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 color;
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
}`,pg=`uniform float rotation;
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
}`,mg=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:kf,alphamap_pars_fragment:zf,alphatest_fragment:Gf,alphatest_pars_fragment:Hf,aomap_fragment:Vf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:$f,beginnormal_vertex:Yf,bsdfs:Kf,iridescence_fragment:Zf,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:vp,fog_pars_vertex:Mp,fog_fragment:Sp,fog_pars_fragment:yp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:Ep,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Tp,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Dp,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Op,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Hp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Kp,morphcolor_vertex:Zp,morphnormal_vertex:Jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:jp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:ym,skinning_pars_vertex:bm,skinning_vertex:Em,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Tm,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Im,uv_pars_vertex:Dm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:km,cube_vert:zm,cube_frag:Gm,depth_vert:Hm,depth_frag:Vm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:$m,linedashed_vert:Ym,linedashed_frag:Km,meshbasic_vert:Zm,meshbasic_frag:Jm,meshlambert_vert:Qm,meshlambert_frag:jm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg};class po extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:Gn});r.uniforms.tEquirect.value=t;const a=new dn(s,r),o=t.minFilter;return t.minFilter===ii&&(t.minFilter=Ct),new fo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ch{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fo(1,10,null),this._boxMesh=new dn(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Vn||e.mapping===ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cl(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function js(i,e,t){return new po(i,{minFilter:ii,generateMipmaps:e,type:pn,colorSpace:Zs,depthBuffer:t})}function Li(i,e,t){return new Wn({name:i,uniforms:e,vertexShader:Oe.cube_vert,fragmentShader:t,side:Lt,blending:Gn,depthTest:!1,depthWrite:!1})}function Cl(i){return Li(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pl(i){return Li(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const gg=256,Ll=256,_g=512;class xg{constructor(e){this._cubeMapGenerator=new ch(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xa(6/r),16),gg),o=Math.min(2*a,Ll),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=js(a,!1,!1),n.texture.minFilter=Ct);const d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vg());const u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Vn||e.mapping===ni?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Xa(s),Ll),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=js(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function vg(){return Li("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const _e={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},ln={basic:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Tt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Tt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Tt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new $e(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Tt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Tt([_e.points,_e.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Tt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Tt([_e.common,_e.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Tt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Tt([_e.sprite,_e.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Tt([_e.common,_e.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Tt([_e.lights,_e.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ln.physical={uniforms:Tt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Ts={r:0,b:0,g:0},Mg=new ot,hh=new De;hh.set(-1,0,0,0,1,0,0,0,1);function Sg(i,e,t,n,s,r){const a=new $e(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function x(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){const g=E.mapping;(g===Vn||g===ni||g===Is||g===Ds)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(R):E=e.get(E)}return E}function m(R){const E=R.background;let g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));const S=R.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==S){const C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new xg(i)),g.renderTarget=p.fromTexture(E,S,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function _(R){let E=!1;const g=x(R);g===null?w(a,o):g&&g.isColor&&(w(g,1),E=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,E){const g=x(E);g&&g.isCubeTexture?(c===void 0&&(c=new dn(new Yi(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Ci(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hh),c.material.toneMapped=Ve.getTransfer(g.colorSpace)!==Je,(h!==g||d!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new dn(new Ki(2,2),new Wn({name:"BackgroundMaterial",uniforms:Ci(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(g.colorSpace)!==Je,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,E){R.getRGB(Ts,rh(i)),t.buffers.color.setClear(Ts.r,Ts.g,Ts.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:_,addToRenderList:y,dispose:b}}function yg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(D,N,L,F,W){let $=!1;const G=d(D,F,L,N);r!==G&&(r=G,c(r.object)),$=f(D,F,L,W),$&&p(D,F,L,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(D,N,L,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,N,L,F){const W=F.wireframe===!0;let $=n[N.id];$===void 0&&($={},n[N.id]=$);const G=D.isInstancedMesh===!0?D.id:0;let Y=$[G];Y===void 0&&(Y={},$[G]=Y);let H=Y[L.id];H===void 0&&(H={},Y[L.id]=H);let O=H[W];return O===void 0&&(O=u(l()),H[W]=O),O}function u(D){const N=[],L=[],F=[];for(let W=0;W<t;W++)N[W]=0,L[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,N,L,F){const W=r.attributes,$=N.attributes;let G=0;const Y=L.getAttributes();for(const H in Y)if(Y[H].location>=0){const ne=W[H];let fe=$[H];if(fe===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor)),ne===void 0||ne.attribute!==fe||fe&&ne.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(D,N,L,F){const W={},$=N.attributes;let G=0;const Y=L.getAttributes();for(const H in Y)if(Y[H].location>=0){let ne=$[H];ne===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor));const fe={};fe.attribute=ne,ne&&ne.data&&(fe.data=ne.data),W[H]=fe,G++}r.attributes=W,r.attributesNum=G,r.index=F}function x(){const D=r.newAttributes;for(let N=0,L=D.length;N<L;N++)D[N]=0}function m(D){_(D,0)}function _(D,N){const L=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;L[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),W[D]!==N&&(i.vertexAttribDivisor(D,N),W[D]=N)}function y(){const D=r.newAttributes,N=r.enabledAttributes;for(let L=0,F=N.length;L<F;L++)N[L]!==D[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function w(D,N,L,F,W,$,G){G===!0?i.vertexAttribIPointer(D,N,L,W,$):i.vertexAttribPointer(D,N,L,F,W,$)}function b(D,N,L,F){x();const W=F.attributes,$=L.getAttributes(),G=N.defaultAttributeValues;for(const Y in $){const H=$[Y];if(H.location>=0){let O=W[Y];if(O===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),O!==void 0){const ne=O.normalized,fe=O.itemSize,Ce=e.get(O);if(Ce===void 0)continue;const K=Ce.buffer,he=Ce.type,pe=Ce.bytesPerElement,Ee=he===i.INT||he===i.UNSIGNED_INT||O.gpuType===to;if(O.isInterleavedBufferAttribute){const ue=O.data,Pe=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,Ye=O.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ae=0;Ae<H.locationSize;Ae++)_(H.location+Ae,ue.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ae=0;Ae<H.locationSize;Ae++)m(H.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ae=0;Ae<H.locationSize;Ae++)w(H.location+Ae,fe/H.locationSize,he,ne,Pe*pe,(Ye+fe/H.locationSize*Ae)*pe,Ee)}else{if(O.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)_(H.location+ue,O.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ue=0;ue<H.locationSize;ue++)w(H.location+ue,fe/H.locationSize,he,ne,fe*pe,fe/H.locationSize*ue*pe,Ee)}}else if(G!==void 0){const ne=G[Y];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(H.location,ne);break;case 3:i.vertexAttrib3fv(H.location,ne);break;case 4:i.vertexAttrib4fv(H.location,ne);break;default:i.vertexAttrib1fv(H.location,ne)}}}}y()}function R(){C();for(const D in n){const N=n[D];for(const L in N){const F=N[L];for(const W in F){const $=F[W];for(const G in $)h($[G].object),delete $[G];delete F[W]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const N=n[D.id];for(const L in N){const F=N[L];for(const W in F){const $=F[W];for(const G in $)h($[G].object),delete $[G];delete F[W]}}delete n[D.id]}function g(D){for(const N in n){const L=n[N];for(const F in L){const W=L[F];if(W[D.id]===void 0)continue;const $=W[D.id];for(const G in $)h($[G].object),delete $[G];delete W[D.id]}}}function S(D){for(const N in n){const L=n[N],F=D.isInstancedMesh===!0?D.id:0,W=L[F];if(W!==void 0){for(const $ in W){const G=W[$];for(const Y in G)h(G[Y].object),delete G[Y];delete W[$]}delete L[F],Object.keys(L).length===0&&delete n[N]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function bg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Eg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==en&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const S=g===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Ut&&g!==Wt&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:R,samples:E}}function wg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new On,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,_=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const y=r?0:n,w=y*4;let b=_.clippingState||null;l.value=b,b=h(p,u,w,f);for(let R=0;R!==w;++R)b[R]=t[R];_.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,p!==!0||m===null){const _=f+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let w=0,b=f;w!==x;++w,b+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}const Il=256,Ag=3,Tg=20,uh=256,dh=16,Rg=3,Cg=new V,Pg=new $e;class er{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ch(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Cg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Pg));const m=new fo(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Il,Xa(e))}_fromTexture(e,t){e.mapping===Vn||e.mapping===ni?this._setSize(e.image.length===0?Il:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=js(e,!1,!1),n=Math.log2(e)-Ag;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=js(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lg(),this._integrationMaterial=Ig());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dh);for(let a=0;a<=n;a++){const o=er.lodToRoughness(a,n);if(a>n-Rg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(uh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function Lg(){return Li("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uh}u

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
	`)}function Ig(){return Li("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`)}function Dg(){return Li("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tg}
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
	`)}function Ng(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Is||f===Ds)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const x=new po(p.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Is||f===Ds,x=f===Vn||f===ni;if(p||x){let m=t.get(u);const _=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new er(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new er(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Is?u.mapping=Vn:f===Ds&&(u.mapping=ni),u}function l(u){let f=0;const p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Ug(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(p){const x=p.index,m=p.attributes.position;let _=0;if(m===void 0)return;const y=x!==null?x.count:m.count-1,w=m.count>=65535?wi:eh,b=new w(Math.ceil(y/3)*6,1),R=b.array;if(x!==null){const g=x.array;_=x.version;for(let S=0,C=0;S<y;S+=3){const T=g[S+0],D=g[S+1],N=g[S+2];R[C++]=T,R[C++]=D,R[C++]=D,R[C++]=N,R[C++]=N,R[C++]=T}}else{_=m.version;for(let g=0,S=0;g<y;g+=3){const C=g+0,T=g+1,D=g+2;R[S++]=C,R[S++]=T,R[S++]=T,R[S++]=D,R[S++]=D,R[S++]=C}}b.version=_;const E=r.get(p);E&&e.remove(E),r.set(p,b)}function u(p){const x=r.get(p);if(x){const m=p.index;m!==null&&x.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Og(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kg(i,e,t){const n=new WeakMap,s=new et;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let C=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let b=o.attributes.position.count*w,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*R*4*d),g=new Jc(E,b,R,d);g.type=Wt,g.needsUpdate=!0;const S=w*4;for(let T=0;T<d;T++){const D=m[T],N=_[T],L=y[T],F=b*R*4*T;for(let W=0;W<D.count;W++){const $=W*S;f===!0&&(s.fromBufferAttribute(D,W),E[F+$+0]=s.x,E[F+$+1]=s.y,E[F+$+2]=s.z,E[F+$+3]=0),p===!0&&(s.fromBufferAttribute(N,W),E[F+$+4]=s.x,E[F+$+5]=s.y,E[F+$+6]=s.z,E[F+$+7]=0),x===!0&&(s.fromBufferAttribute(L,W),E[F+$+8]=s.x,E[F+$+9]=s.y,E[F+$+10]=s.z,E[F+$+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:g,size:new Be(b,R)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function zg(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Gg={[Ic]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Uc]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function Hg(i,e,t,n,s,r){const a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ft;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));const d=new Af({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new dn(h,d),f=new uo(-1,1,1,-1,0,1);let p=null,x=null,m=!1,_,y=null,w=[],b=!1,R=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let S=0;S<w.length;S++){const C=w[S];C.setSize&&C.setSize(E,g)}},this.setEffects=function(E){w=E,b=w.length>0&&w[0].isRenderPass===!0;const g=a.width,S=a.height;w.length>0&&o===null&&(o=new un(g,S,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new un(g,S,{type:pn,depthBuffer:!1,stencilBuffer:!1}));const C=s===!0&&w.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ri(g,S),r===!0&&(c.format=yn,c.type=Ti)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<w.length;T++){const D=w[T];D.setSize&&D.setSize(g,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,g){if(m||E.toneMapping===Tn&&w.length===0)return!1;if(y=g,g!==null){const S=g.width,C=g.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return b===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=Tn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=_,m=!0;const g=performance.now(),S=(g-R)/1e3;R=g;let C=a,T=o;for(let D=0;D<w.length;D++){const N=w[D];N.enabled!==!1&&(N.render(E,T,C,S),N.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==E.outputColorSpace||x!==E.toneMapping){p=E.outputColorSpace,x=E.toneMapping,d.defines={},Ve.getTransfer(p)===Je&&(d.defines.SRGB_TRANSFER="");const D=Gg[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(y),E.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const fh=new wt,ph=new Ri(1,1),mh=new ih(1),gh=new Jc,_h=new ef,xh=new nh,Dl=[],Nl=[],Ul=new Float32Array(16),Fl=new Float32Array(9),Ol=new Float32Array(4);function Ii(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Dl[s];if(r===void 0&&(r=new Float32Array(s),Dl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sr(i,e){let t=Nl[e];t===void 0&&(t=new Int32Array(e),Nl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2fv(this.addr,e),gt(t,e)}}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;i.uniform3fv(this.addr,e),gt(t,e)}}function qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4fv(this.addr,e),gt(t,e)}}function $g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Ol.set(n),i.uniformMatrix2fv(this.addr,!1,Ol),gt(t,n)}}function Yg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Fl.set(n),i.uniformMatrix3fv(this.addr,!1,Fl),gt(t,n)}}function Kg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,n))return;Ul.set(n),i.uniformMatrix4fv(this.addr,!1,Ul),gt(t,n)}}function Zg(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2iv(this.addr,e),gt(t,e)}}function Qg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3iv(this.addr,e),gt(t,e)}}function jg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4iv(this.addr,e),gt(t,e)}}function e0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;i.uniform2uiv(this.addr,e),gt(t,e)}}function n0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;i.uniform3uiv(this.addr,e),gt(t,e)}}function i0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;i.uniform4uiv(this.addr,e),gt(t,e)}}function rr(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function s0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rr(ph):r=fh,t.setTexture2D(e||r,s)}function r0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_h,s)}function a0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rr(mh):r=xh,t.setTextureCube(e||r,s)}function o0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gh,s)}function l0(i){switch(i){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return $g;case 35675:return Yg;case 35676:return Kg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return Qg;case 35669:case 35673:return jg;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(i,e){i.uniform1fv(this.addr,e)}function h0(i,e){const t=Ii(e,this.size,2);i.uniform2fv(this.addr,t)}function u0(i,e){const t=Ii(e,this.size,3);i.uniform3fv(this.addr,t)}function d0(i,e){const t=Ii(e,this.size,4);i.uniform4fv(this.addr,t)}function f0(i,e){const t=Ii(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p0(i,e){const t=Ii(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m0(i,e){const t=Ii(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g0(i,e){i.uniform1iv(this.addr,e)}function _0(i,e){i.uniform2iv(this.addr,e)}function x0(i,e){i.uniform3iv(this.addr,e)}function v0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function y0(i,e){i.uniform3uiv(this.addr,e)}function b0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){const n=this.cache,s=e.length,r=sr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rr(ph):a=fh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function w0(i,e,t){const n=this.cache,s=e.length,r=sr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_h,r[a])}function A0(i,e,t){const n=this.cache,s=e.length,r=sr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rr(mh):a=xh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function T0(i,e,t){const n=this.cache,s=e.length,r=sr(t,s);mt(n,r)||(i.uniform1iv(this.addr,r),gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gh,r[a])}function R0(i){switch(i){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return M0;case 36294:return S0;case 36295:return y0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return T0}}class C0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l0(t.type)}}class P0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}}class L0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Xr=/(\w+)(\])?(\[|\.)?/g;function Bl(i,e){i.seq.push(e),i.map[e.id]=e}function I0(i,e,t){const n=i.name,s=n.length;for(Xr.lastIndex=0;;){const r=Xr.exec(n),a=Xr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bl(t,c===void 0?new C0(o,i,e):new P0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new L0(o),Bl(t,d)),t=d}}}class Bs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I0(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function kl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const D0=37297;let N0=0;function U0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const zl=new De;function F0(i){Ve._getMatrix(zl,Ve.workingColorSpace,i);const e=`mat3( ${zl.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U0(i.getShaderSource(e),o)}else return r}function O0(i,e){const t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const B0={[Ic]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Uc]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Fc]:"Custom"};function k0(i,e){const t=B0[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rs=new V;function z0(){Ve.getLuminanceCoefficients(Rs);const i=Rs.x.toFixed(4),e=Rs.y.toFixed(4),t=Rs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gi).join(`
`)}function H0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gi(i){return i!==""}function Hl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(W0,X0)}function X0(i,e){const t=Oe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qa(t)}const q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(i){return i.replace(q0,$0)}function $0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Y0={[Ls]:"SHADOWMAP_TYPE_PCF",[yi]:"SHADOWMAP_TYPE_VSM"};function K0(i){return Y0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z0={[ni]:"ENVMAP_MODE_REFRACTION"};function J0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Q0={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function j0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q0[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=K0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=J0(t),d=j0(t),u=G0(t),f=H0(r),p=s.createProgram();let x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gi).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gi).join(`
`),m.length>0&&(m+=`
`)):(x=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gi).join(`
`),m=[Xl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tn?"#define TONE_MAPPING":"",t.toneMapping!==Tn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Tn?k0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,O0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gi).join(`
`)),a=qa(a),a=Hl(a,t),a=Vl(a,t),o=qa(o),o=Hl(o,t),o=Vl(o,t),a=Wl(a),o=Wl(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=_+x+a,w=_+m+o,b=kl(s,s.VERTEX_SHADER,y),R=kl(s,s.FRAGMENT_SHADER,w);s.attachShader(p,b),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(R)||"",F=D.trim(),W=N.trim(),$=L.trim();let G=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,R);else{const H=Gl(s,b,"vertex"),O=Gl(s,R,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+H+`
`+O)}else F!==""?Ne("WebGLProgram: Program Info Log:",F):(W===""||$==="")&&(Y=!1);Y&&(T.diagnostics={runnable:G,programLog:F,vertexShader:{log:W,prefix:x},fragmentShader:{log:$,prefix:m}})}s.deleteShader(b),s.deleteShader(R),g=new Bs(s,p),S=V0(s,p)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,D0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N0++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}let t_=0;class n_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new i_(e),t.set(e,n)),n}}class i_{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}}function s_(i){return i===si||i===Ys||i===Ks}function r_(i,e,t,n,s,r){const a=new Qc,o=new n_,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,S,C,T,D,N){const L=T.fog,F=D.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||W,$),Y=u[g.type];let H=n.precision;g.precision!==null&&(H=n.getMaxPrecision(g.precision),H!==g.precision&&Ne("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead."));const O=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ne=O!==void 0?O.length:0;let fe=0;F.morphAttributes.position!==void 0&&(fe=1),F.morphAttributes.normal!==void 0&&(fe=2),F.morphAttributes.color!==void 0&&(fe=3);let Ce,K,he,pe;if(Y){const ge=ln[Y];Ce=ge.vertexShader,K=ge.fragmentShader}else{Ce=g.vertexShader,K=g.fragmentShader;const ge=o.getVertexShaderStage(g),Fe=o.getFragmentShaderStage(g);o.update(g,ge,Fe),he=ge.id,pe=Fe.id}const Ee=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,Ae=!!g.map,Ze=!!g.matcap,nt=!!G,ze=nt&&G.isPMREMTexture===!0,vt=!!g.aoMap,lt=!!g.lightMap,Ot=!!g.bumpMap&&g.wireframe===!1,it=!!g.normalMap,qt=!!g.displacementMap,Mt=!!g.emissiveMap,It=!!g.metalnessMap,Bt=!!g.roughnessMap,kt=g.anisotropy>0,U=g.clearcoat>0,zt=g.diffuseRoughness>0,st=g.dispersion>0,rt=g.retroreflectivity>0,ae=g.iridescence>0,dt=g.sheen>0,Te=g.transmission>0,Ie=kt&&!!g.anisotropyMap,A=U&&!!g.clearcoatMap,v=U&&!!g.clearcoatNormalMap,B=U&&!!g.clearcoatRoughnessMap,j=zt&&!!g.diffuseRoughnessMap,Q=ae&&!!g.iridescenceMap,se=ae&&!!g.iridescenceThicknessMap,oe=dt&&!!g.sheenColorMap,Z=dt&&!!g.sheenRoughnessMap,J=!!g.specularMap,re=!!g.specularColorMap,ve=!!g.specularIntensityMap,P=Te&&!!g.transmissionMap,q=Te&&!!g.thicknessMap,ee=!!g.gradientMap,ie=!!g.alphaMap,de=g.alphaTest>0,me=!!g.alphaHash,Re=!!g.extensions;let te=Tn;g.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(te=i.toneMapping);const Ue=ze?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,be={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Ce,fragmentShader:K,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ae,matcap:Ze,envMap:nt,envMapMode:nt&&G.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ue.length-1:null,envMapSize:ze?Ue[0].width:null,aoMap:vt,lightMap:lt,bumpMap:Ot,normalMap:it,displacementMap:qt,emissiveMap:Mt,normalMapObjectSpace:it&&g.normalMapType===Nd,normalMapTangentSpace:it&&g.normalMapType===tl,packedNormalMap:it&&g.normalMapType===tl&&s_(g.normalMap.format),metalnessMap:It,roughnessMap:Bt,anisotropy:kt,anisotropyMap:Ie,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:zt,diffuseRoughnessMap:j,dispersion:st,retroreflection:rt,iridescence:ae,iridescenceMap:Q,iridescenceThicknessMap:se,sheen:dt,sheenColorMap:oe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:re,specularIntensityMap:ve,transmission:Te,transmissionMap:P,thicknessMap:q,gradientMap:ee,opaque:g.transparent===!1&&g.blending===Hi&&g.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:me,combine:g.combine,mapUv:Ae&&f(g.map.channel),aoMapUv:vt&&f(g.aoMap.channel),lightMapUv:lt&&f(g.lightMap.channel),bumpMapUv:Ot&&f(g.bumpMap.channel),normalMapUv:it&&f(g.normalMap.channel),displacementMapUv:qt&&f(g.displacementMap.channel),emissiveMapUv:Mt&&f(g.emissiveMap.channel),metalnessMapUv:It&&f(g.metalnessMap.channel),roughnessMapUv:Bt&&f(g.roughnessMap.channel),anisotropyMapUv:Ie&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(g.sheenRoughnessMap.channel),specularMapUv:J&&f(g.specularMap.channel),specularColorMapUv:re&&f(g.specularColorMap.channel),specularIntensityMapUv:ve&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:q&&f(g.thicknessMap.channel),alphaMapUv:ie&&f(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(it||kt),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ae||ie),fog:!!L,useFog:g.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&it===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ae&&g.map.isVideoTexture===!0&&Ve.getTransfer(g.map.colorSpace)===Je,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(g.emissiveMap.colorSpace)===Je,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===xt,flipSided:g.side===Lt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Re&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&g.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function x(g){const S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(const C in g.defines)S.push(C),S.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(m(S,g),_(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function _(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){const S=u[g.type];let C;if(S){const T=ln[S];C=ah.clone(T.uniforms)}else C=g.uniforms;return C}function w(g,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new e_(i,S,g,s),c.push(C),h.set(S,C)),C}function b(g){if(--g.usedTimes===0){const S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:E}}function a_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function o_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ql(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $l(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,_){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:_},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=_),e++,y}function l(u,f,p,x,m,_,y){y.reversedDepth===!0&&(m=-m);const w=o(u,f,p,x,m,_);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(u,f,p,x,m,_){const y=o(u,f,p,x,m,_);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||o_),n.length>1&&n.sort(f||ql),s.length>1&&s.sort(f||ql)}function d(){for(let u=e,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function l_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new $l,i.set(n,[a])):s>=r.length?(a=new $l,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function c_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new $e};break;case"SpotLight":t={position:new V,direction:new V,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function h_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let u_=0;function d_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function f_(i){const e=new c_,t=h_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ot,a=new ot;function o(c){let h=0,d=0,u=0,f=0,p=0,x=0,m=0,_=0,y=0,w=0,b=0,R=0,E=0,g=0,S=0,C=0;c.sort(d_);for(let D=0,N=c.length;D<N;D++){const L=c[D],F=L.color,W=L.intensity,$=L.distance;let G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===si?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*W,d+=F.g*W,u+=F.b*W;else if(L.isSunLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,O=t.get(L);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=O,n.sunShadowMap[p]=G;const ne=H.getViewportCount();for(let fe=0;fe<ne;fe++)n.sunShadowMatrix[x+fe]=H.getMatrix(fe),n.sunShadowCascade[x+fe]=H._cascadeData[fe];x+=ne,p++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,O=t.get(L);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=L.shadow.matrix,R++}n.directional[m]=Y,m++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(F).multiplyScalar(W),Y.distance=$,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[y]=Y;const H=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,H.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[y]=H.matrix,L.castShadow){const O=t.get(L);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=G,g++}y++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(F).multiplyScalar(W),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=Y,w++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const H=L.shadow,O=t.get(L);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=L.shadow.matrix,E++}n.point[_]=Y,_++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(W),Y.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[b]=Y,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const T=n.hash;(T.sunLength!==f||T.directionalLength!==m||T.pointLength!==_||T.spotLength!==y||T.rectAreaLength!==w||T.hemiLength!==b||T.numSunShadows!==p||T.numDirectionalShadows!==R||T.numPointShadows!==E||T.numSpotShadows!==g||T.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=_,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,T.sunLength=f,T.directionalLength=m,T.pointLength=_,T.spotLength=y,T.rectAreaLength=w,T.hemiLength=b,T.numSunShadows=p,T.numDirectionalShadows=R,T.numPointShadows=E,T.numSpotShadows=g,T.numSpotMaps=S,n.version=u_++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0;const _=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){const b=c[y];if(b.isSunLight){const R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(_),d++}else if(b.isDirectionalLight){const R=n.directional[u];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),u++}else if(b.isSpotLight){const R=n.spot[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(_),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(_),p++}else if(b.isRectAreaLight){const R=n.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function Yl(i){const e=new f_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function p_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Yl(i),e.set(s,[o])):r>=a.length?(o=new Yl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const m_=`void main() {
gl_Position=vec4(position,1.0);
}`,g_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
const float samples=float(VSM_SAMPLES);
float mean=0.0;
float squared_mean=0.0;
float uvStride=samples <= 1.0 ? 0.0 : 2.0 / (samples - 1.0);
float uvStart=samples <= 1.0 ? 0.0 : - 1.0;
for (float i=0.0; i < samples; i ++) {
float uvOffset=uvStart + i * uvStride;
#ifdef HORIZONTAL_PASS
vec2 distribution=textureLod(shadow_pass,(gl_FragCoord.xy + vec2(uvOffset,0.0) * radius) / resolution,0.0).rg;
mean += distribution.x;
squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
#else
float depth=textureLod(shadow_pass,(gl_FragCoord.xy + vec2(0.0,uvOffset) * radius) / resolution,0.0).r;
mean += depth;
squared_mean += depth * depth;
#endif
}
mean=mean / samples;
squared_mean=squared_mean / samples;
float std_dev=sqrt(max(0.0,squared_mean - mean * mean));
gl_FragColor=vec4(mean,std_dev,0.0,1.0);
}`,__=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],x_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Kl=new ot,ki=new V,qr=new V;function v_(i,e,t){let n=new Xi;const s=new Be,r=new Be,a=new et,o=new Tf,l=new Rf,c={},h=t.maxTextureSize,d={[ti]:Lt,[Lt]:ti,[xt]:xt},u=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ft;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new dn(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ls;let _=this.type;this.render=function(E,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===fd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ls);const C=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Gn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const L=_!==this.type;L&&g.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=E.length;F<W;F++){const $=E[F],G=$.shadow;if(G===void 0){Ne("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const Y=G.getFrameExtents();s.multiply(Y),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,G.mapSize.y=r.y));const H=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=H,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===yi){if($.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new un(s.x,s.y,{format:si,type:pn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new Ri(s.x,s.y,Wt),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=Pn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=at,G.map.depthTexture.magFilter=at}else $.isPointLight?(G.map=new po(s.x),G.map.depthTexture=new ih(s.x,fn)):(G.map=new un(s.x,s.y),G.map.depthTexture=new Ri(s.x,s.y,fn)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=Pn,this.type===Ls?(G.map.depthTexture.compareFunction=H?Yc:$c,G.map.depthTexture.minFilter=Ct,G.map.depthTexture.magFilter=Ct):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=at,G.map.depthTexture.magFilter=at);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const O=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,S);const ne=G.camera.layers.mask&4294967294?G.camera.layers:S.layers;for(let fe=0;fe<O;fe++){const Ce=G.getCamera(fe);if($.isPointLight){const K=G.camera,he=G.matrix,pe=$.distance||K.far;pe!==K.far&&(K.far=pe,K.updateProjectionMatrix()),ki.setFromMatrixPosition($.matrixWorld),K.position.copy(ki),qr.copy(K.position),qr.add(__[fe]),K.up.copy(x_[fe]),K.lookAt(qr),K.updateMatrixWorld(),he.makeTranslation(-ki.x,-ki.y,-ki.z),Kl.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Kl,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(G.map),i.clear());const K=G.getViewport(fe);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=G.getFrustum(fe),b(g,S,Ce,$,ne,this.type)}G.isPointLightShadow!==!0&&this.type===yi&&y(G,S),G.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(C,T,D)};function y(E,g){const S=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new un(s.x,s.y,{format:si,type:pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,S,f,x,null)}function w(E,g,S,C){let T=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=T.uuid,L=g.uuid;let F=c[N];F===void 0&&(F={},c[N]=F);let W=F[L];W===void 0&&(W=T.clone(),F[L]=W,g.addEventListener("dispose",R)),T=W}if(T.visible=g.visible,T.wireframe=g.wireframe,C===yi?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:d[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=i.properties.get(T);N.light=S}return T}function b(E,g,S,C,T,D){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===yi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const F=e.update(E),W=E.material;if(Array.isArray(W)){const $=F.groups;for(let G=0,Y=$.length;G<Y;G++){const H=$[G],O=W[H.materialIndex];if(O&&O.visible){const ne=w(E,O,C,D);E.onBeforeShadow(i,E,g,S,F,ne,H),i.renderBufferDirect(S,null,F,ne,E,H),E.onAfterShadow(i,E,g,S,F,ne,H)}}}else if(W.visible){const $=w(E,W,C,D);E.onBeforeShadow(i,E,g,S,F,$,null),i.renderBufferDirect(S,null,F,$,E,null),E.onAfterShadow(i,E,g,S,F,$,null)}}const L=E.children;for(let F=0,W=L.length;F<W;F++)b(L[F],g,S,C,T,D)}function R(E){E.target.removeEventListener("dispose",R);for(const S in c){const C=c[S],T=E.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function M_(i,e){function t(){let P=!1;const q=new et;let ee=null;const ie=new et(0,0,0,0);return{setMask:function(de){ee!==de&&!P&&(i.colorMask(de,de,de,de),ee=de)},setLocked:function(de){P=de},setClear:function(de,me,Re,te,Ue){Ue===!0&&(de*=te,me*=te,Re*=te),q.set(de,me,Re,te),ie.equals(q)===!1&&(i.clearColor(de,me,Re,te),ie.copy(q))},reset:function(){P=!1,ee=null,ie.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,ee=null,ie=null,de=null;return{setReversed:function(me){if(q!==me){const Re=e.get("EXT_clip_control");me?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),q=me;const te=de;de=null,this.setClear(te)}},getReversed:function(){return q},setTest:function(me){me?ue(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(me){ee!==me&&!P&&(i.depthMask(me),ee=me)},setFunc:function(me){if(q&&(me=Xd[me]),ie!==me){switch(me){case aa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case $s:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=me}},setLocked:function(me){P=me},setClear:function(me){de!==me&&(de=me,q&&(me=1-me),i.clearDepth(me))},reset:function(){P=!1,ee=null,ie=null,de=null,q=!1}}}function s(){let P=!1,q=null,ee=null,ie=null,de=null,me=null,Re=null,te=null,Ue=null;return{setTest:function(be){P||(be?ue(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(be){q!==be&&!P&&(i.stencilMask(be),q=be)},setFunc:function(be,ge,Fe){(ee!==be||ie!==ge||de!==Fe)&&(i.stencilFunc(be,ge,Fe),ee=be,ie=ge,de=Fe)},setOp:function(be,ge,Fe){(me!==be||Re!==ge||te!==Fe)&&(i.stencilOp(be,ge,Fe),me=be,Re=ge,te=Fe)},setLocked:function(be){P=be},setClear:function(be){Ue!==be&&(i.clearStencil(be),Ue=be)},reset:function(){P=!1,q=null,ee=null,ie=null,de=null,me=null,Re=null,te=null,Ue=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,_=null,y=null,w=null,b=null,R=null,E=null,g=null,S=new $e(0,0,0),C=0,T=!1,D=null,N=null,L=null,F=null,W=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=Y>=1):H.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=Y>=2);let O=null,ne={};const fe=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),K=new et().fromArray(fe),he=new et().fromArray(Ce);function pe(P,q,ee,ie){const de=new Uint8Array(4),me=i.createTexture();i.bindTexture(P,me),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Re=0;Re<ee;Re++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(q+Re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return me}const Ee={};Ee[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(Ai),it(!1),qt(Zo),ue(i.CULL_FACE),lt(Gn);function ue(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Pe(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Ye(P,q){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[P]===q?!1:(i.bindFramebuffer(P,q),u[P]=q,!0)}function Ae(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Ze(P,q){let ee=p,ie=!1;if(P){ee=f.get(q),ee===void 0&&(ee=[],f.set(q,ee));const de=P.textures;if(ee.length!==de.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Re=de.length;me<Re;me++)ee[me]=i.COLOR_ATTACHMENT0+me;ee.length=de.length,ie=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ie=!0);ie&&i.drawBuffers(ee)}function nt(P){return x!==P?(i.useProgram(P),x=P,!0):!1}const ze={[Mi]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};ze[gd]=i.MIN,ze[_d]=i.MAX;const vt={[xd]:i.ZERO,[ra]:i.ONE,[vd]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[qs]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(P,q,ee,ie,de,me,Re,te,Ue,be){if(P===Gn){m===!0&&(Pe(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),P!==Cc){if(P!==_||be!==T){if((y!==Mi||R!==Mi)&&(i.blendEquation(i.FUNC_ADD),y=Mi,R=Mi),be)switch(P){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case Qo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",P);break}else switch(P){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qo:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jo:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",P);break}w=null,b=null,E=null,g=null,S.set(0,0,0),C=0,_=P,T=be}return}de=de||q,me=me||ee,Re=Re||ie,(q!==y||de!==R)&&(i.blendEquationSeparate(ze[q],ze[de]),y=q,R=de),(ee!==w||ie!==b||me!==E||Re!==g)&&(i.blendFuncSeparate(vt[ee],vt[ie],vt[me],vt[Re]),w=ee,b=ie,E=me,g=Re),(te.equals(S)===!1||Ue!==C)&&(i.blendColor(te.r,te.g,te.b,Ue),S.copy(te),C=Ue),_=P,T=!1}function Ot(P,q){P.side===xt?Pe(i.CULL_FACE):ue(i.CULL_FACE);let ee=P.side===Lt;q&&(ee=!ee),it(ee),P.blending===Hi&&P.transparent===!1?lt(Gn):lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ie=P.stencilWrite;o.setTest(ie),ie&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),It(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function qt(P){P!==ud?(ue(i.CULL_FACE),P!==N&&(P===Zo?i.cullFace(i.BACK):P===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),N=P}function Mt(P){P!==L&&(G&&i.lineWidth(P),L=P)}function It(P,q,ee){P?(ue(i.POLYGON_OFFSET_FILL),(F!==q||W!==ee)&&(F=q,W=ee,a.getReversed()&&(q=-q,ee=-ee),i.polygonOffset(q,ee))):Pe(i.POLYGON_OFFSET_FILL)}function Bt(P){P?ue(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function kt(P){P===void 0&&(P=i.TEXTURE0+$-1),O!==P&&(i.activeTexture(P),O=P)}function U(P,q,ee){ee===void 0&&(O===null?ee=i.TEXTURE0+$-1:ee=O);let ie=ne[ee];ie===void 0&&(ie={type:void 0,texture:void 0},ne[ee]=ie),(ie.type!==P||ie.texture!==q)&&(O!==ee&&(i.activeTexture(ee),O=ee),i.bindTexture(P,q||Ee[P]),ie.type=P,ie.texture=q)}function zt(){const P=ne[O];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function ae(){try{i.texSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function dt(){try{i.texSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function B(){try{i.texImage2D(...arguments)}catch(P){qe("WebGLState:",P)}}function j(){try{i.texImage3D(...arguments)}catch(P){qe("WebGLState:",P)}}function Q(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function se(P,q){d[P]!==q&&(i.pixelStorei(P,q),d[P]=q)}function oe(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function Z(P){he.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),he.copy(P))}function J(P,q){let ee=c.get(q);ee===void 0&&(ee=new WeakMap,c.set(q,ee));let ie=ee.get(P);ie===void 0&&(ie=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,ie,ie),ee.set(P,ie))}function re(P,q,ee){const de=c.get(q).get(P);l[de]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ee),l[de]=ee)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},O=null,ne={},u={},l={},f=new WeakMap,p=[],x=null,m=!1,_=null,y=null,w=null,b=null,R=null,E=null,g=null,S=new $e(0,0,0),C=0,T=!1,D=null,N=null,L=null,F=null,W=null,K.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Pe,bindFramebuffer:Ye,getBoundFramebuffer:Ae,drawBuffers:Ze,useProgram:nt,setBlending:lt,setMaterial:Ot,setFlipSided:it,setCullFace:qt,setLineWidth:Mt,setPolygonOffset:It,setScissorTest:Bt,activeTexture:kt,bindTexture:U,unbindTexture:zt,compressedTexImage2D:st,compressedTexImage3D:rt,texImage2D:B,texImage3D:j,pixelStorei:se,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:re,texStorage2D:A,texStorage3D:v,texSubImage2D:ae,texSubImage3D:dt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ie,scissor:oe,viewport:Z,reset:ve}}function S_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return m?new OffscreenCanvas(A,v):Qs("canvas")}function y(A,v,B){let j=1;const Q=Ie(A);if((Q.width>B||Q.height>B)&&(j=B/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const se=Math.floor(j*Q.width),oe=Math.floor(j*Q.height);u===void 0&&(u=_(se,oe));const Z=v?_(se,oe):u;return Z.width=se,Z.height=oe,Z.getContext("2d").drawImage(A,0,0,se,oe),Ne("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+se+"x"+oe+")."),Z}else return"data"in A&&Ne("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function w(A){return A.type===Wt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,v,B,j,Q,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let oe;j&&(oe=e.get("EXT_texture_norm16"),oe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&oe&&(Z=oe.R16_EXT),B===i.SHORT&&oe&&(Z=oe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&oe&&(Z=oe.RG16_EXT),B===i.SHORT&&oe&&(Z=oe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&oe&&(Z=oe.RGB16_EXT),B===i.SHORT&&oe&&(Z=oe.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){const J=se?Js:Ve.getTransfer(Q);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===Je?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&oe&&(Z=oe.RGBA16_EXT),B===i.SHORT&&oe&&(Z=oe.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(A,v){let B;return A?v===null||v===fn||v===Ti?B=i.DEPTH24_STENCIL8:v===Wt?B=i.DEPTH32F_STENCIL8:v===Vi&&(B=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fn||v===Ti?B=i.DEPTH_COMPONENT24:v===Wt?B=i.DEPTH_COMPONENT32F:v===Vi&&(B=i.DEPTH_COMPONENT16),B}function S(A,v){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==at&&A.minFilter!==Ct?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function C(A){const v=new WeakRef(A);n.get(A).__ref=v,p.add(v),x.register(A,v,v)}function T(A){const v=n.get(A).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function D(A){L(A.target)}function N(A){F(A.target)}function L(A){A.removeEventListener("dispose",D),T(A),$(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function F(A){A.removeEventListener("dispose",N),T(A),Y(A)}function W(){for(const A of p){const v=A.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):L(v))}p.clear(),d.clear()}function $(A){const v=n.get(A);if(v.__webglInit===void 0)return;const B=A.source,j=f.get(B);if(j){const Q=j[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(A),Object.keys(j).length===0&&f.delete(B)}n.remove(A)}function G(A){const v=n.get(A);i.deleteTexture(v.__webglTexture);const B=A.source,j=f.get(B);delete j[v.__cacheKey],a.memory.textures--}function Y(A){const v=n.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();const B=A.depthTexture;if(B&&B.renderTarget===A&&L(B),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let se=0;se<v.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(v.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const j=A.textures;for(let Q=0,se=j.length;Q<se;Q++){const oe=n.get(j[Q]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(j[Q])}n.remove(A)}let H=0;function O(){H=0}function ne(){return H}function fe(A){H=A}function Ce(){const A=H;return A>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function K(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function he(A,v){const B=n.get(A);if(A.isVideoTexture&&dt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){const j=A.image;if(j===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(B,A,v);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function pe(A,v){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){lt(B,A,v);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Ee(A,v){const B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){lt(B,A,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function ue(A,v){const B=n.get(A);if(A.version>0&&B.__version!==A.version){Ot(B,A,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}const Pe={[da]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},Ye={[at]:i.NEAREST,[xr]:i.NEAREST_MIPMAP_NEAREST,[el]:i.NEAREST_MIPMAP_LINEAR,[Ct]:i.LINEAR,[Id]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Ae={[Fd]:i.NEVER,[Kc]:i.ALWAYS,[Od]:i.LESS,[$c]:i.LEQUAL,[Bd]:i.EQUAL,[Yc]:i.GEQUAL,[kd]:i.GREATER,[zd]:i.NOTEQUAL};function Ze(A,v){let B=v.magFilter,j=v.minFilter;if(v.type===Wt&&v.format!==Pn&&v.format!==yn&&e.has("OES_texture_float_linear")===!1&&((B!==at||j!==at&&j!==xr)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=at,j=j!==at&&j!==Ct&&v.mipmaps.length>0?xr:at),i.texParameteri(A,i.TEXTURE_WRAP_S,Pe[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Pe[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Pe[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ye[B]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ye[j]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ae[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===at||v.minFilter!==el&&v.minFilter!==ii||v.type===Wt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(A,v){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",D),C(v));const j=v.source;let Q=f.get(j);Q===void 0&&(Q={},f.set(j,Q));const se=K(v);if(se!==A.__cacheKey){Q[se]===void 0&&(Q[se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[se].usedTimes++;const oe=Q[A.__cacheKey];oe!==void 0&&(Q[A.__cacheKey].usedTimes--,oe.usedTimes===0&&G(v)),A.__cacheKey=se,A.__webglTexture=Q[se].texture}return B}function ze(A,v,B){return Math.floor(Math.floor(A/B)/v)}function vt(A,v,B,j){const se=A.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,j,v.data);else{se.sort((ve,P)=>ve.start-P.start);let oe=0;for(let ve=1;ve<se.length;ve++){const P=se[oe],q=se[ve],ee=P.start+P.count,ie=ze(q.start,v.width,4),de=ze(P.start,v.width,4);q.start<=ee+1&&ie===de&&ze(q.start+q.count-1,v.width,4)===ie?P.count=Math.max(P.count,q.start+q.count-P.start):(++oe,se[oe]=q)}se.length=oe+1;const Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ve=0,P=se.length;ve<P;ve++){const q=se[ve],ee=Math.floor(q.start/4),ie=Math.ceil(q.count/4),de=ee%v.width,me=Math.floor(ee/v.width),Re=ie,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,de,me,Re,te,B,j,v.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,re)}}function lt(A,v,B){let j=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=i.TEXTURE_3D);const Q=nt(A,v),se=v.source;t.bindTexture(j,A.__webglTexture,i.TEXTURE0+B);const oe=n.get(se);if(se.version!==oe.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const te=Ve.getPrimaries(Ve.workingColorSpace),Ue=v.colorSpace===cn?null:Ve.getPrimaries(v.colorSpace),be=v.colorSpace===cn||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,s.maxTextureSize);J=Te(v,J);const re=r.convert(v.format,v.colorSpace),ve=r.convert(v.type);let P=E(v.internalFormat,re,ve,v.normalized,v.colorSpace,v.isVideoTexture);Ze(j,v);let q;const ee=v.mipmaps,ie=v.isVideoTexture!==!0,de=oe.__version===void 0||Q===!0,me=se.dataReady,Re=S(v,J);if(v.isDepthTexture)P=g(v.format===yn,v.type),de&&(ie?t.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,re,ve,null));else if(v.isDataTexture)if(ee.length>0){ie&&de&&t.texStorage2D(i.TEXTURE_2D,Re,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)q=ee[te],ie?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,ve,q.data):t.texImage2D(i.TEXTURE_2D,te,P,q.width,q.height,0,re,ve,q.data);v.generateMipmaps=!1}else ie?(de&&t.texStorage2D(i.TEXTURE_2D,Re,P,J.width,J.height),me&&vt(v,J,re,ve)):t.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,re,ve,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ie&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,P,ee[0].width,ee[0].height,J.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if(q=ee[te],v.format!==en)if(re!==null)if(ie){if(me)if(v.layerUpdates.size>0){const be=Rl(q.width,q.height,v.format,v.type);for(const ge of v.layerUpdates){const Fe=q.data.subarray(ge*be/q.data.BYTES_PER_ELEMENT,(ge+1)*be/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,q.width,q.height,1,re,Fe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,J.depth,re,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,P,q.width,q.height,J.depth,0,q.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,q.width,q.height,J.depth,re,ve,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,P,q.width,q.height,J.depth,0,re,ve,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(i.TEXTURE_2D,Re,P,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)q=ee[te],v.format!==en?re!==null?ie?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,q.data):t.compressedTexImage2D(i.TEXTURE_2D,te,P,q.width,q.height,0,q.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,q.width,q.height,re,ve,q.data):t.texImage2D(i.TEXTURE_2D,te,P,q.width,q.height,0,re,ve,q.data)}else if(v.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,P,J.width,J.height,J.depth),me)if(v.layerUpdates.size>0){const te=Rl(J.width,J.height,v.format,v.type);for(const Ue of v.layerUpdates){const be=J.data.subarray(Ue*te/J.data.BYTES_PER_ELEMENT,(Ue+1)*te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,re,ve,be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,re,ve,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,re,ve,J.data);else if(v.isData3DTexture)ie?(de&&t.texStorage3D(i.TEXTURE_3D,Re,P,J.width,J.height,J.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,re,ve,J.data)):t.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,re,ve,J.data);else if(v.isFramebufferTexture){if(de)if(ie)t.texStorage2D(i.TEXTURE_2D,Re,P,J.width,J.height);else{let te=J.width,Ue=J.height;for(let be=0;be<Re;be++)t.texImage2D(i.TEXTURE_2D,be,P,te,Ue,0,re,ve,null),te>>=1,Ue>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==te){te.appendChild(J),d.add(v),te.onpaint=Fe=>{const ht=Fe.changedElements;for(const $t of d)ht.includes($t.image)&&($t.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(J)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;te.requestPaint();return}const be=Math.ceil(Ue.width),ge=Math.ceil(Ue.height);if(be===0||ge===0)return;(de||A.__width!==be||A.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,be,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=be,A.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:be,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ie&&de){const te=Ie(ee[0]);t.texStorage2D(i.TEXTURE_2D,Re,P,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)q=ee[te],ie?me&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,re,ve,q):t.texImage2D(i.TEXTURE_2D,te,P,re,ve,q);v.generateMipmaps=!1}else if(ie){if(de){const te=Ie(J);t.texStorage2D(i.TEXTURE_2D,Re,P,te.width,te.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ve,J)}else t.texImage2D(i.TEXTURE_2D,0,P,re,ve,J);w(v)&&v.mipmapsAutoUpdate===!0&&b(j),oe.__version=se.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Ot(A,v,B){if(v.image.length!==6)return;const j=nt(A,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);const se=n.get(Q);if(Q.version!==se.__version||j===!0){t.activeTexture(i.TEXTURE0+B);const oe=Ve.getPrimaries(Ve.workingColorSpace),Z=v.colorSpace===cn?null:Ve.getPrimaries(v.colorSpace),J=v.colorSpace===cn||oe===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const re=v.isCompressedTexture||v.image[0].isCompressedTexture,ve=v.image[0]&&v.image[0].isDataTexture,P=[];for(let ge=0;ge<6;ge++)!re&&!ve?P[ge]=y(v.image[ge],!0,s.maxCubemapSize):P[ge]=ve?v.image[ge].image:v.image[ge],P[ge]=Te(v,P[ge]);const q=P[0],ee=r.convert(v.format,v.colorSpace),ie=r.convert(v.type);let de=E(v.internalFormat,ee,ie,v.normalized,v.colorSpace);const me=v.isVideoTexture!==!0,Re=se.__version===void 0||j===!0,te=Q.dataReady;let Ue=S(v,q);Ze(i.TEXTURE_CUBE_MAP,v);let be;if(v.isDepthTexture){if(de=g(v.format===yn,v.type),Re)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,q.width,q.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,q.width,q.height,0,ee,ie,null)}else if(re){me&&Re&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,de,q.width,q.height);for(let ge=0;ge<6;ge++){be=P[ge].mipmaps;for(let Fe=0;Fe<be.length;Fe++){const ht=be[Fe];v.format!==en?ee!==null?me?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,0,0,ht.width,ht.height,ee,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,de,ht.width,ht.height,0,ht.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,0,0,ht.width,ht.height,ee,ie,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,de,ht.width,ht.height,0,ee,ie,ht.data)}}}else{if(be=v.mipmaps,me&&Re){be.length>0&&Ue++;const ge=Ie(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,de,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ve){me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,P[ge].width,P[ge].height,ee,ie,P[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,P[ge].width,P[ge].height,0,ee,ie,P[ge].data);for(let Fe=0;Fe<be.length;Fe++){const $t=be[Fe].image[ge].image;me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,0,0,$t.width,$t.height,ee,ie,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,de,$t.width,$t.height,0,ee,ie,$t.data)}}else{me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee,ie,P[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,de,ee,ie,P[ge]);for(let Fe=0;Fe<be.length;Fe++){const ht=be[Fe];me?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,0,0,ee,ie,ht.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,de,ee,ie,ht.image[ge])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),se.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function it(A,v,B,j,Q,se){const oe=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=E(B.internalFormat,oe,Z,B.normalized,B.colorSpace),re=n.get(v),ve=n.get(B);if(ve.__renderTarget=v,!re.__hasExternalTextures){const P=Math.max(1,v.width>>se),q=Math.max(1,v.height>>se);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,se,J,P,q,v.depth,0,oe,Z,null):t.texImage2D(Q,se,J,P,q,0,oe,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ae(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,ve.__webglTexture,0,rt(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,ve.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(A,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){const j=v.depthTexture,Q=j&&j.isDepthTexture?j.type:null,se=g(v.stencilBuffer,Q),oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(v),se,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,A)}else{const j=v.textures;for(let Q=0;Q<j.length;Q++){const se=j[Q],oe=r.convert(se.format,se.colorSpace),Z=r.convert(se.type),J=E(se.internalFormat,oe,Z,se.normalized,se.colorSpace);ae(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(v),J,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(v),J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(A,v,B){const j=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(v.depthTexture);Q.__renderTarget=v;const se=j?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||se.width!==v.width||se.height!==v.height)&&(se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0),j?ue(v.depthTexture,0):he(v.depthTexture,0);const oe=Q.__webglTexture,Z=rt(v),J=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,re=v.depthTexture.format===yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Pn)ae(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,J,oe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,re,J,oe,0);else if(v.depthTexture.format===yn)ae(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,J,oe,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,re,J,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(A){const v=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=j}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let j=0;j<6;j++)Mt(v.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?Mt(v.__webglFramebuffer[0],A,0):Mt(v.__webglFramebuffer,A,0);else if(B){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=i.createRenderbuffer(),qt(v.__webglDepthbuffer[j],A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qt(v.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(A,v,B){const j=n.get(A);v!==void 0&&it(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&It(A)}function kt(A){const v=A.texture,B=n.get(A),j=n.get(v);A.addEventListener("dispose",N),C(A);const Q=A.textures,se=A.isWebGLCubeRenderTarget===!0,oe=Q.length>1;if(oe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=v.version,a.memory.textures++),se){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(oe)for(let Z=0,J=Q.length;Z<J;Z++){const re=n.get(Q[Z]);re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ae(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){const J=Q[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);const re=r.convert(J.format,J.colorSpace),ve=r.convert(J.type),P=E(J.internalFormat,re,ve,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),q=rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)it(B.__webglFramebuffer[Z][J],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else it(B.__webglFramebuffer[Z],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let Z=0,J=Q.length;Z<J;Z++){const re=Q[Z],ve=n.get(re);let P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ve.__webglTexture),Ze(P,re),it(B.__webglFramebuffer,A,re,i.COLOR_ATTACHMENT0+Z,P,0),w(re)&&b(P)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,j.__webglTexture),Ze(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)it(B.__webglFramebuffer[J],A,v,i.COLOR_ATTACHMENT0,Z,J);else it(B.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,Z,0);w(v)?b(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&It(A)}function U(A){const v=A.textures;for(let B=0,j=v.length;B<j;B++){const Q=v[B];if(w(Q)&&Q.mipmapsAutoUpdate===!0){const se=R(A),oe=n.get(Q).__webglTexture;t.bindTexture(se,oe),b(se),t.unbindTexture()}}}const zt=[];function st(A){if(A.samples>0){if(ae(A)===!1){const v=A.textures,B=A.width,j=A.height;let Q=i.COLOR_BUFFER_BIT;const se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(A),Z=v.length>1;if(Z)for(let re=0;re<v.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<v.length;re++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const ve=n.get(v[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,Q,i.NEAREST),l===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+re),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&zt.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let re=0;re<v.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);const ve=n.get(v[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function ae(A){const v=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function dt(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function Te(A,v){const B=A.colorSpace,j=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Zs&&B!==cn&&(Ve.getTransfer(B)===Je?(j!==en||Q!==Ut)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",B)),v}function Ie(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=O,this.getTextureUnits=ne,this.setTextureUnits=fe,this.setTexture2D=he,this.setTexture2DArray=pe,this.setTexture3D=Ee,this.setTextureCube=ue,this.rebindTextures=Bt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ae,this.dispose=W}function y_(i,e){function t(n,s=cn){let r;const a=Ve.getTransfer(s);if(n===Ut)return i.UNSIGNED_BYTE;if(n===no)return i.UNSIGNED_SHORT_4_4_4_4;if(n===io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===Vi)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===Wt)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===Xc)return i.RGB;if(n===en)return i.RGBA;if(n===Pn)return i.DEPTH_COMPONENT;if(n===yn)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===so)return i.RED_INTEGER;if(n===si)return i.RG;if(n===ro)return i.RG_INTEGER;if(n===ao)return i.RGBA_INTEGER;if(n===Ns||n===Us||n===Fs||n===Os)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===_a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===va||n===Ma||n===Sa||n===ya||n===Ys||n===ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===va)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sa)return r.COMPRESSED_R11_EAC;if(n===ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ys)return r.COMPRESSED_RG11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ea||n===wa||n===Aa||n===Ta||n===Ra||n===Ca||n===Pa||n===La||n===Ia||n===Da||n===Na||n===Ua||n===Fa||n===Oa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ea)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Aa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ra)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ia)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Na)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ba||n===ka||n===za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ba)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Ha||n===Ks||n===Va)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`;class w_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new sh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wn({vertexShader:b_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dn(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A_ extends ai{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",m=new w_,_={},y=t.getContextAttributes();let w=null,b=null;const R=[],E=[],g=new Be;let S=null,C=null;const T=new jt;T.viewport=new et;const D=new jt;D.viewport=new et;const N=[T,D],L=new Nf;let F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let he=R[K];return he===void 0&&(he=new Cr,R[K]=he),he.getTargetRaySpace()},this.getControllerGrip=function(K){let he=R[K];return he===void 0&&(he=new Cr,R[K]=he),he.getGripSpace()},this.getHand=function(K){let he=R[K];return he===void 0&&(he=new Cr,R[K]=he),he.getHandSpace()};function $(K){const he=E.indexOf(K.inputSource);if(he===-1)return;const pe=R[he];pe!==void 0&&(pe.update(K.inputSource,K.frame,c||a),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<R.length;K++){const he=E[K];he!==null&&(E[K]=null,R[K].disconnect(he))}F=null,W=null,m.reset();for(const K in _)delete _[K];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,b=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(g.width,g.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ee=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?yn:Pn,Ee=y.stencil?Ti:fn);const Pe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new un(u.textureWidth,u.textureHeight,{format:en,type:Ut,depthTexture:new Ri(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new un(f.framebufferWidth,f.framebufferHeight,{format:en,type:Ut,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(K){for(let he=0;he<K.removed.length;he++){const pe=K.removed[he],Ee=E.indexOf(pe);Ee>=0&&(E[Ee]=null,R[Ee].disconnect(pe))}for(let he=0;he<K.added.length;he++){const pe=K.added[he];let Ee=E.indexOf(pe);if(Ee===-1){for(let Pe=0;Pe<R.length;Pe++)if(Pe>=E.length){E.push(pe),Ee=Pe;break}else if(E[Pe]===null){E[Pe]=pe,Ee=Pe;break}if(Ee===-1)break}const ue=R[Ee];ue&&ue.connect(pe)}}function H(K,he){he===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(he.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let he=K.near,pe=K.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),L.near=D.near=T.near=he,L.far=D.far=T.far=pe,(F!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,W=L.far),L.layers.mask=K.layers.mask|6,T.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;const Ee=K.parent,ue=L.cameras;H(L,Ee);for(let Pe=0;Pe<ue.length;Pe++)H(ue[Pe],Ee);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),O(K,L,Ee)};function O(K,he,pe){pe===null?K.matrix.copy(he.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(he.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(he.projectionMatrix),K.projectionMatrixInverse.copy(he.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wa*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(K){return _[K]};let ne=null;function fe(K,he){if(h=he.getViewerPose(c||a),p=he,h!==null){const pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ee=!1;pe.length!==L.cameras.length&&(L.cameras.length=0,Ee=!0);for(let Ae=0;Ae<pe.length;Ae++){const Ze=pe[Ae];let nt=null;if(f!==null)nt=f.getViewport(Ze);else{const vt=d.getViewSubImage(u,Ze);nt=vt.viewport,Ae===0&&(e.setRenderTargetTextures(b,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(b))}let ze=N[Ae];ze===void 0&&(ze=new jt,ze.layers.enable(Ae),ze.viewport=new et,N[Ae]=ze),ze.matrix.fromArray(Ze.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ze.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(nt.x,nt.y,nt.width,nt.height),Ae===0&&(L.matrix.copy(ze.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ee===!0&&L.cameras.push(ze)}const ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const Ae=d.getDepthInformation(pe[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<pe.length;Ae++){const Ze=pe[Ae].camera;if(Ze){let nt=_[Ze];nt||(nt=new sh,_[Ze]=nt);const ze=d.getCameraImage(Ze);nt.sourceTexture=ze}}}}for(let pe=0;pe<R.length;pe++){const Ee=E[pe],ue=R[pe];Ee!==null&&ue!==void 0&&ue.update(Ee,he,c||a)}ne&&ne(K,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),p=null}const Ce=new lh;Ce.setAnimationLoop(fe),this.setAnimationLoop=function(K){ne=K},this.dispose=function(){}}}const T_=new ot,vh=new De;vh.set(-1,0,0,0,1,0,0,0,1);function R_(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,rh(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,y,w,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&f(m,_,b)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),x(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,w):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Lt&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Lt&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const y=e.get(_),w=y.envMap,b=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(vh),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,w){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=w*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Lt&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function x(m,_){const y=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,e,t,n){let s={},r={};function a(y,w){const b=w.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,w){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));const R=w.program;n.updateUBOMapping(y,R);const E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){const w=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){const w=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,g=b.length;E<g;E++){const S=b[E];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)h(S[C],E,C,R);else h(S,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,b,R){if(u(y,w,b,R)===!0){const E=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let C=0;C<g.length;C++){const T=g[C],D=x(T,!0);d(T,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function d(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function u(y,w,b,R){const E=y.value,g=w+"_"+b;if(Array.isArray(E)){R[g]===void 0&&(R[g]=[]);const S=R[g];let C=!1;for(let T=0;T<E.length;T++)f(E[T],S,T)===!0&&(C=!0);return C}return f(E,R,g)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{const R=w[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){const w=y.uniforms;let b=0;const R=16;for(let g=0,S=w.length;g<S;g++){const C=Array.isArray(w[g])?w[g]:[w[g]];for(let T=0,D=C.length;T<D;T++){const N=C[T],L=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(w[g])||Array.isArray(N.value);let W=b;for(let G=0,Y=L.length;G<Y;G++){const H=L[G],O=x(H,F),ne=b%R,fe=ne%O.boundary,Ce=ne+fe;b+=fe,Ce!==0&&R-Ce<O.storage&&(b+=R-Ce),G===0&&(W=b),b+=O.storage}const $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((b-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}const E=b%R;return E>0&&(b+=R-E),y.__size=b,y.__cache={},this}function x(y,w){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){const w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:_}}const P_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let on=null;function L_(){return on===null&&(on=new th(P_,16,16,si,pn),on.name="DFG_LUT",on.minFilter=Ct,on.magFilter=Ct,on.wrapS=En,on.wrapT=En,on.generateMipmaps=!1,on.needsUpdate=!0),on}class I_{constructor(e={}){const{canvas:t=Vd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ut}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const x=f,m=new Set([ao,ro,so]),_=new Set([Ut,fn,Vi,Ti,no,io]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let R=null,E=null;const g=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let D=!1,N=null,L=null,F=null,W=null;this._outputColorSpace=Ht;let $=0,G=0,Y=null,H=-1,O=null;const ne=new et,fe=new et;let Ce=null;const K=new $e(0);let he=0,pe=t.width,Ee=t.height,ue=1,Pe=null,Ye=null;const Ae=new et(0,0,pe,Ee),Ze=new et(0,0,pe,Ee);let nt=!1;const ze=new Xi,vt=new ho;let lt=!1,Ot=!1;const it=new ot,qt=new V,Mt=new et,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function kt(){return Y===null?ue:1}let U=n;function zt(M,I){return t.getContext(M,I)}let st,rt,ae,dt,Te,Ie,A,v,B,j,Q,se,oe,Z,J,re,ve,P,q,ee,ie,de,me;try{const M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eo}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ge,!1),U===null){const I="webgl2";if(U=zt(I,M),U===null)throw zt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(M){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),qe("WebGLRenderer: "+M.message),M}function Re(){st=new Ug(U),st.init(),ie=new y_(U,st),rt=new Eg(U,st,e,ie),ae=new M_(U,st),rt.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),L=U.createFramebuffer(),F=U.createFramebuffer(),W=U.createFramebuffer(),dt=new Bg(U),Te=new a_,Ie=new S_(U,st,ae,Te,rt,ie,dt),A=new Ng(T),v=new Ff(U),de=new yg(U,v),B=new Fg(U,v,dt,de),j=new zg(U,B,v,de,dt),P=new kg(U,rt,Ie),J=new wg(Te),Q=new r_(T,A,st,rt,de,J),se=new R_(T,Te),oe=new l_,Z=new p_(st),ve=new Sg(T,A,ae,j,p,l),re=new v_(T,j,rt),me=new C_(U,dt,rt,ae),q=new bg(U,st,dt),ee=new Og(U,st,dt),dt.programs=Q.programs,T.capabilities=rt,T.extensions=st,T.properties=Te,T.renderLists=oe,T.shadowMap=re,T.state=ae,T.info=dt}x!==Ut&&(C=new Hg(x,t.width,t.height,o,s,r));const te=new A_(T,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const M=st.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=st.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(M){M===void 0||M===ue||(ue=M,this.setSize(pe,Ee,!1))},this.getSize=function(M){return M.set(pe,Ee)},this.setSize=function(M,I,X=!0){if(te.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=M,Ee=I,t.width=Math.floor(M*ue),t.height=Math.floor(I*ue),X===!0&&(t.style.width=M+"px",t.style.height=I+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(pe*ue,Ee*ue).floor()},this.setDrawingBufferSize=function(M,I,X){pe=M,Ee=I,ue=X,t.width=Math.floor(M*X),t.height=Math.floor(I*X),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(x===Ut){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ne)},this.getViewport=function(M){return M.copy(Ae)},this.setViewport=function(M,I,X,k){M.isVector4?Ae.set(M.x,M.y,M.z,M.w):Ae.set(M,I,X,k),ae.viewport(ne.copy(Ae).multiplyScalar(kt()).round())},this.getScissor=function(M){return M.copy(Ze)},this.setScissor=function(M,I,X,k){M.isVector4?Ze.set(M.x,M.y,M.z,M.w):Ze.set(M,I,X,k),ae.scissor(fe.copy(Ze).multiplyScalar(kt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(M){ae.setScissorTest(nt=M)},this.setOpaqueSort=function(M){Pe=M},this.setTransparentSort=function(M){Ye=M},this.getClearColor=function(M){return M.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,X=!0){let k=0;if(M){let z=!1;if(Y!==null){const le=Y.texture.format;z=m.has(le)}if(z){const le=Y.texture.type,Me=_.has(le),ce=ve.getClearColor(),xe=ve.getClearAlpha(),we=ce.r,Le=ce.g,Ge=ce.b;Me?(y[0]=we,y[1]=Le,y[2]=Ge,y[3]=xe,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=we,w[1]=Le,w[2]=Ge,w[3]=xe,U.clearBufferiv(U.COLOR,0,w))}else k|=U.COLOR_BUFFER_BIT}I&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),C!==null&&C.dispose(),ve.dispose(),oe.dispose(),Z.dispose(),Ie.dispose(),Te.dispose(),A.dispose(),j.dispose(),B.dispose(),de.dispose(),me.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",yo),te.removeEventListener("sessionend",bo),Xn.stop()};function Ue(M){M.preventDefault(),sl("WebGLRenderer: Context Lost."),D=!0}function be(){sl("WebGLRenderer: Context Restored."),D=!1;const M=dt.autoReset,I=re.enabled,X=re.autoUpdate,k=re.needsUpdate,z=re.type;Re(),dt.autoReset=M,re.enabled=I,re.autoUpdate=X,re.needsUpdate=k,re.type=z}function ge(M){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Fe(M){const I=M.target;I.removeEventListener("dispose",Fe),ht(I)}function ht(M){$t(M),Te.remove(M)}function $t(M){const I=Te.get(M).programs;I!==void 0&&(I.forEach(function(X){Q.releaseProgram(X)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,X,k,z,le){I===null&&(I=It);const Me=z.isMesh&&z.matrixWorld.determinantAffine()<0,ce=Eh(M,I,X,k,z);ae.setMaterial(k,Me);let xe=X.index,we=1;if(k.wireframe===!0){if(xe=B.getWireframeAttribute(X),xe===void 0)return;we=2}const Le=X.drawRange,Ge=X.attributes.position;let ye=Le.start*we,ke=(Le.start+Le.count)*we;le!==null&&(ye=Math.max(ye,le.start*we),ke=Math.min(ke,(le.start+le.count)*we)),xe!==null?(ye=Math.max(ye,0),ke=Math.min(ke,xe.count)):Ge!=null&&(ye=Math.max(ye,0),ke=Math.min(ke,Ge.count));const ct=ke-ye;if(ct<0||ct===1/0)return;de.setup(z,k,ce,X,xe);let je,Qe=q;if(xe!==null&&(je=v.get(xe),Qe=ee,Qe.setIndex(je)),z.isMesh)k.wireframe===!0?(ae.setLineWidth(k.wireframeLinewidth*kt()),Qe.setMode(U.LINES)):Qe.setMode(U.TRIANGLES);else if(z.isLine){let St=k.linewidth;St===void 0&&(St=1),ae.setLineWidth(St*kt()),z.isLineSegments?Qe.setMode(U.LINES):z.isLineLoop?Qe.setMode(U.LINE_LOOP):Qe.setMode(U.LINE_STRIP)}else z.isPoints?Qe.setMode(U.POINTS):z.isSprite&&Qe.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Qe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const St=z._multiDrawStarts,Se=z._multiDrawCounts,At=z._multiDrawCount,Xe=xe?v.get(xe).bytesPerElement:1,qn=Te.get(k).currentProgram.getUniforms();for(let yt=0;yt<At;yt++)qn.setValue(U,"_gl_DrawID",yt),Qe.render(St[yt]/Xe,Se[yt])}else if(z.isInstancedMesh)Qe.renderInstances(ye,ct,z.count);else if(X.isInstancedBufferGeometry){const St=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Se=Math.min(X.instanceCount,St);Qe.renderInstances(ye,ct,Se)}else Qe.render(ye,ct)};function So(M,I,X,k){N!==null&&M.isNodeMaterial&&N.setObject(k,M),lt===!0&&J.setState(M,X,!1),M.transparent===!0&&M.side===xt&&M.forceSinglePass===!1?(M.side=Lt,M.needsUpdate=!0,Di(M,I,k),M.side=ti,M.needsUpdate=!0,Di(M,I,k),M.side=xt):Di(M,I,k)}this.compile=function(M,I,X=null){X===null&&(X=M),N!==null&&N.renderStart(M,I,X),E=Z.get(X),E.init(I),S.push(E),X.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),M!==X&&M.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Ot=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Ot),lt===!0&&J.setGlobalState(this.clippingPlanes,I),N!==null&&re.render(E.state.shadowsArray,X,I);const k=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const le=z.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){const ce=le[Me];So(ce,X,I,z),k.add(ce)}else So(le,X,I,z),k.add(le)}),E=S.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(M,I,X=null){const k=this.compile(M,I,X);return new Promise(z=>{function le(){if(k.forEach(function(Me){const xe=Te.get(Me).currentProgram;(xe===void 0||xe.isReady())&&k.delete(Me)}),k.size===0){z(M);return}setTimeout(le,10)}st.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let ar=null;function yh(M){ar&&ar(M)}function yo(){Xn.stop()}function bo(){Xn.start()}const Xn=new lh;Xn.setAnimationLoop(yh),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(M){ar=M,te.setAnimationLoop(M),M===null?Xn.stop():Xn.start()},te.addEventListener("sessionstart",yo),te.addEventListener("sessionend",bo),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(M,I);const X=te.enabled===!0&&te.isPresenting===!0,k=C!==null&&(Y===null||X)&&C.begin(T,Y);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(I),I=te.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,I,Y),E=Z.get(M,S.length),E.init(I),E.state.textureUnits=Ie.getTextureUnits(),S.push(E),it.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?vt.setFromArrayCamera(I):ze.setFromProjectionMatrix(it,tn,I.reversedDepth),Ot=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Ot),R=oe.get(M,g.length),R.init(),g.push(R),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){const Me=T.xr.getDepthSensingMesh();Me!==null&&or(Me,I,-1/0,T.sortObjects)}or(M,I,0,T.sortObjects),R.finish(),N!==null&&N.updateLights(E.state.lightsArray),T.sortObjects===!0&&R.sort(Pe,Ye),Bt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Bt&&ve.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();const z=E.state.shadowsArray;if(re.render(z,M,I),lt===!0&&J.endShadows(),(k&&C.hasRenderPass())===!1){const Me=R.opaque,ce=R.transmissive;if(E.setupLights(),I.isArrayCamera){const xe=I.cameras;if(ce.length>0)for(let we=0,Le=xe.length;we<Le;we++){const Ge=xe[we];wo(Me,ce,M,Ge)}Bt&&ve.render(M);for(let we=0,Le=xe.length;we<Le;we++){const Ge=xe[we];Eo(R,M,Ge,Ge.viewport)}}else ce.length>0&&wo(Me,ce,M,I),Bt&&ve.render(M),Eo(R,M,I)}Y!==null&&G===0&&(Ie.updateMultisampleRenderTarget(Y),Ie.updateRenderTargetMipmap(Y)),k&&C.end(T),M.isScene===!0&&M.onAfterRender(T,M,I),de.resetDefaultState(),H=-1,O=null,S.pop(),S.length>0?(E=S[S.length-1],Ie.setTextureUnits(E.state.textureUnits),lt===!0&&J.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,N!==null&&N.renderEnd()};function or(M,I,X,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){const Me=I.isArrayCamera?vt:ze;if(!M.frustumCulled||M.intersectsFrustum(Me)){k&&Mt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(it);const ce=j.update(M),xe=M.material;xe.visible&&R.push(M,ce,xe,X,Mt.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){const Me=I.isArrayCamera?vt:ze;if(!M.frustumCulled||M.intersectsFrustum(Me)){const ce=j.update(M),xe=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Mt.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Mt.copy(ce.boundingSphere.center)),Mt.applyMatrix4(M.matrixWorld).applyMatrix4(it)),Array.isArray(xe)){const we=ce.groups;for(let Le=0,Ge=we.length;Le<Ge;Le++){const ye=we[Le],ke=xe[ye.materialIndex];ke&&ke.visible&&R.push(M,ce,ke,X,Mt.z,ye,I)}}else xe.visible&&R.push(M,ce,xe,X,Mt.z,null,I)}}}const le=M.children;for(let Me=0,ce=le.length;Me<ce;Me++)or(le[Me],I,X,k)}function Eo(M,I,X,k){const{opaque:z,transmissive:le,transparent:Me}=M;E.setupLightsView(X),lt===!0&&J.setGlobalState(T.clippingPlanes,X),k&&ae.viewport(ne.copy(k)),z.length>0&&Zi(z,I,X),le.length>0&&Zi(le,I,X),Me.length>0&&Zi(Me,I,X),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function wo(M,I,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){const ye=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new un(1,1,{generateMipmaps:!0,type:ye?pn:Ut,minFilter:ii,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}const le=E.state.transmissionRenderTarget[k.id],Me=k.viewport||ne;le.setSize(Me.z*T.transmissionResolutionScale,Me.w*T.transmissionResolutionScale);const ce=T.getRenderTarget(),xe=T.getActiveCubeFace(),we=T.getActiveMipmapLevel();T.setRenderTarget(le),T.getClearColor(K),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),Bt&&ve.render(X);const Le=T.toneMapping;T.toneMapping=Tn;const Ge=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),lt===!0&&J.setGlobalState(T.clippingPlanes,k),Zi(M,X,k),Ie.updateMultisampleRenderTarget(le),Ie.updateRenderTargetMipmap(le),st.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ke=0,ct=I.length;ke<ct;ke++){const je=I[ke],{object:Qe,geometry:St,material:Se,group:At}=je;if(Se.side===xt&&Qe.layers.test(k.layers)){const Xe=Se.side;Se.side=Lt,Se.needsUpdate=!0,Ao(Qe,X,k,St,Se,At),Se.side=Xe,Se.needsUpdate=!0,ye=!0}}ye===!0&&(Ie.updateMultisampleRenderTarget(le),Ie.updateRenderTargetMipmap(le))}T.setRenderTarget(ce,xe,we),T.setClearColor(K,he),Ge!==void 0&&(k.viewport=Ge),T.toneMapping=Le}function Zi(M,I,X){const k=I.isScene===!0?I.overrideMaterial:null;for(let z=0,le=M.length;z<le;z++){const Me=M[z],{object:ce,geometry:xe,group:we}=Me;let Le=Me.material;Le.allowOverride===!0&&k!==null&&(Le=k),ce.layers.test(X.layers)&&Ao(ce,I,X,xe,Le,we)}}function Ao(M,I,X,k,z,le){N!==null&&z.isNodeMaterial&&N.setObject(M,z),M.onBeforeRender(T,I,X,k,z,le),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(T,I,X,k,M,le),z.transparent===!0&&z.side===xt&&z.forceSinglePass===!1?(z.side=Lt,z.needsUpdate=!0,T.renderBufferDirect(X,I,k,z,M,le),z.side=ti,z.needsUpdate=!0,T.renderBufferDirect(X,I,k,z,M,le),z.side=xt):T.renderBufferDirect(X,I,k,z,M,le),M.onAfterRender(T,I,X,k,z,le)}function To(M){let I=0;for(const X of M)X.texture!==null&&I++;return I}function Di(M,I,X){I.isScene!==!0&&(I=It);const k=Te.get(M),z=E.state.lights,le=E.state.shadowsArray,Me=z.state.version,ce=Q.getParameters(M,z.state,le,I,X,E.state.lightProbeGridArray),xe=Q.getProgramCacheKey(ce);let we=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;const Le=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=A.get(M.envMap||k.environment,Le),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,we===void 0&&(M.addEventListener("dispose",Fe),we=new Map,k.programs=we,k.programVariants=new Map);let Ge=we.get(xe);if(Ge!==void 0){if(k.currentProgram===Ge&&k.lightsStateVersion===Me)return Co(M,ce),Ge}else ce.uniforms=Q.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,X,ce),M.onBeforeCompile(ce,T),Ge=Q.acquireProgram(ce,xe),we.set(xe,Ge),k.uniforms=ce.uniforms;const ye=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=J.uniform),Co(M,ce),k.needsLights=Ah(M),k.lightsStateVersion=Me,k.needsLights&&(ye.ambientLightColor.value=z.state.ambient,ye.sunLights.value=z.state.sun,ye.sunLightShadows.value=z.state.sunShadow,ye.directionalLights.value=z.state.directional,ye.directionalLightShadows.value=z.state.directionalShadow,ye.spotLights.value=z.state.spot,ye.spotLightShadows.value=z.state.spotShadow,ye.rectAreaLights.value=z.state.rectArea,ye.ltc_1.value=z.state.rectAreaLTC1,ye.ltc_2.value=z.state.rectAreaLTC2,ye.pointLights.value=z.state.point,ye.pointLightShadows.value=z.state.pointShadow,ye.hemisphereLights.value=z.state.hemi,ye.sunShadowMatrix.value=z.state.sunShadowMatrix,ye.sunShadowCascade.value=z.state.sunShadowCascade,ye.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ye.spotLightMatrix.value=z.state.spotLightMatrix,ye.spotLightMap.value=z.state.spotLightMap,ye.pointShadowMatrix.value=z.state.pointShadowMatrix),k.numLightProbeGrids=To(E.state.lightProbeGridArray),k.currentProgram=Ge,k.uniformsList=null,Ge}function bh(M,I,X,k,z){const le=Te.get(M),Me=le.currentProgram.id+","+k+","+z;let ce=le.programVariants.get(Me);return ce===void 0?(ce=Di(M,I,X),le.programVariants.set(Me,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=k,le.toneMapping=z),ce}function Ro(M){if(M.uniformsList===null){const I=M.currentProgram.getUniforms();M.uniformsList=Bs.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Co(M,I){const X=Te.get(M);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function Eh(M,I,X,k,z){I.isScene!==!0&&(I=It),Ie.resetTextureUnits();const le=I.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,ce=Y===null?T.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ve.workingColorSpace,xe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,we=A.get(k.envMap||Me,xe),Le=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ge=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ye=!!X.morphAttributes.position,ke=!!X.morphAttributes.normal,ct=!!X.morphAttributes.color;let je=Tn;k.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(je=T.toneMapping);const Qe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=Qe!==void 0?Qe.length:0,Se=Te.get(k),At=E.state.lights;if(lt===!0&&(Ot===!0||M!==O)){const tt=M===O&&k.id===H;J.setState(k,M,tt)}let Xe=!1,qn=!1;k.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==At.state.version||z.isBatchedMesh&&Se.batching===!1||!z.isBatchedMesh&&Se.batching===!0||z.isBatchedMesh&&Se.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Se.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Se.instancing===!1||!z.isInstancedMesh&&Se.instancing===!0||z.isSkinnedMesh&&Se.skinning===!1||!z.isSkinnedMesh&&Se.skinning===!0||z.isInstancedMesh&&Se.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Se.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Se.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Se.instancingMorph===!1&&z.morphTexture!==null||Se.envMap!==we||k.fog===!0&&Se.fog!==le||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==J.numPlanes||Se.numIntersection!==J.numIntersection)||Se.vertexAlphas!==Le||Se.vertexTangents!==Ge||Se.morphTargets!==ye||Se.morphNormals!==ke||Se.morphColors!==ct||Se.morphTargetsCount!==St||Se.numLightProbeGrids!==To(E.state.lightProbeGridArray)?Xe=!0:(Se.outputColorSpace!==ce||Se.toneMapping!==je)&&(qn=!0):(Xe=!0,Se.__version=k.version);let yt=Se.currentProgram;(Xe===!0||qn===!0)&&(yt=qn===!0?bh(k,I,z,ce,je):Di(k,I,z),N&&k.isNodeMaterial&&N.onUpdateProgram(k,yt,Se));let Ji=!1,Ln=!1,$n=!1;const We=yt.getUniforms(),_t=Se.uniforms;if(ae.useProgram(yt.program)&&(Ji=!0,Ln=!0,$n=!0),k.id!==H&&(H=k.id,Ln=!0),Ji||O!==M){ae.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),We.setValue(U,"projectionMatrix",M.projectionMatrix),We.setValue(U,"viewMatrix",M.matrixWorldInverse);const ft=We.map.cameraPosition;ft!==void 0&&ft.setValue(U,qt.setFromMatrixPosition(M.matrixWorld)),rt.logarithmicDepthBuffer&&We.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&We.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),O!==M&&(O=M,Ln=!0,$n=!0)}if(Se.needsLights&&(At.state.sunShadowMap.length>0&&We.setValue(U,"sunShadowMap",At.state.sunShadowMap,Ie),At.state.directionalShadowMap.length>0&&We.setValue(U,"directionalShadowMap",At.state.directionalShadowMap,Ie),At.state.spotShadowMap.length>0&&We.setValue(U,"spotShadowMap",At.state.spotShadowMap,Ie),At.state.pointShadowMap.length>0&&We.setValue(U,"pointShadowMap",At.state.pointShadowMap,Ie)),z.isSkinnedMesh){We.setOptional(U,z,"bindMatrix"),We.setOptional(U,z,"bindMatrixInverse");const tt=z.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),We.setValue(U,"boneTexture",tt.boneTexture,Ie))}z.isBatchedMesh&&(We.setOptional(U,z,"batchingTexture"),We.setValue(U,"batchingTexture",z._matricesTexture,Ie),We.setOptional(U,z,"batchingIdTexture"),We.setValue(U,"batchingIdTexture",z._indirectTexture,Ie),We.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&We.setValue(U,"batchingColorTexture",z._colorsTexture,Ie));const Yt=X.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&P.update(z,X,yt),(Ln||Se.receiveShadow!==z.receiveShadow)&&(Se.receiveShadow=z.receiveShadow,We.setValue(U,"receiveShadow",z.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(_t.envMapIntensity.value=I.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=L_()),Ln){if(We.setValue(U,"toneMappingExposure",T.toneMappingExposure),Se.needsLights&&wh(_t,$n),le&&k.fog===!0&&se.refreshFogUniforms(_t,le),se.refreshMaterialUniforms(_t,k,ue,Ee,E.state.transmissionRenderTarget[M.id]),Se.needsLights&&Se.numLightProbeGrids>0){const tt=b;let ft=0;for(const nn of E.state.lightProbeGridArray)nn.texture!==null&&(tt.textures[ft]=nn.texture,tt.min[ft]=nn.boundingBox.min,tt.max[ft]=nn.boundingBox.max,tt.resolution[ft]=nn.resolution,tt.intensity[ft]=nn.intensity,ft++);for(const nn in tt)tt[nn].length=ft;_t.probesSH.value=tt.textures,_t.probesMin.value=tt.min,_t.probesMax.value=tt.max,_t.probesResolution.value=tt.resolution,_t.probesIntensity.value=tt.intensity}Bs.upload(U,Ro(Se),_t,Ie)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Bs.upload(U,Ro(Se),_t,Ie),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&We.setValue(U,"center",z.center),We.setValue(U,"modelViewMatrix",z.modelViewMatrix),We.setValue(U,"normalMatrix",z.normalMatrix),We.setValue(U,"modelMatrix",z.matrixWorld),k.uniformsGroups!==void 0){const tt=k.uniformsGroups;for(let ft=0,nn=tt.length;ft<nn;ft++){const Lo=tt[ft];me.update(Lo,yt),me.bind(Lo,yt)}}return yt}function wh(M,I){M.ambientLightColor.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Ah(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(M,I,X){const k=Te.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Te.get(M.texture).__webglTexture=I,Te.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){const X=Te.get(M);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,X=0){Y=M,$=I,G=X;let k=null,z=!1,le=!1;if(M){const ce=Te.get(M);if(ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(U.FRAMEBUFFER,ce.__webglFramebuffer),ne.copy(M.viewport),fe.copy(M.scissor),Ce=M.scissorTest,ae.viewport(ne),ae.scissor(fe),ae.setScissorTest(Ce),H=-1;return}else if(ce.__webglFramebuffer===void 0)Ie.setupRenderTarget(M);else if(ce.__hasExternalTextures)Ie.rebindTextures(M,Te.get(M.texture).__webglTexture,Te.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Le=M.depthTexture;if(ce.__boundDepthTexture!==Le){if(Le!==null&&Te.has(Le)&&(M.width!==Le.image.width||M.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(M)}}const xe=M.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(le=!0);const we=Te.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(we[I])?k=we[I][X]:k=we[I],z=!0):M.samples>0&&Ie.useMultisampledRTT(M)===!1?k=Te.get(M).__webglMultisampledFramebuffer:Array.isArray(we)?k=we[X]:k=we,ne.copy(M.viewport),fe.copy(M.scissor),Ce=M.scissorTest}else ne.copy(Ae).multiplyScalar(ue).round(),fe.copy(Ze).multiplyScalar(ue).round(),Ce=nt;if(X!==0&&(k=L),ae.bindFramebuffer(U.FRAMEBUFFER,k)&&ae.drawBuffers(M,k),ae.viewport(ne),ae.scissor(fe),ae.setScissorTest(Ce),z){const ce=Te.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,ce.__webglTexture,X)}else if(le){const ce=I;for(let xe=0;xe<M.textures.length;xe++){const we=Te.get(M.textures[xe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+xe,we.__webglTexture,X,ce)}}else if(M!==null&&X!==0){const ce=Te.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ce.__webglTexture,X)}H=-1};function Po(M){const I=Te.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=rt.textureFormatReadable(M.format),I.__typeReadable=rt.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,X,k,z,le,Me,ce=0){if(!(M&&M.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me]),Array.isArray(xe)&&(xe=xe[0]),xe){const we=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,xe);try{const Le=M.textures[ce],Ge=Le.format,ye=Le.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);const ke=Po(Le);if(ke.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&X>=0&&X<=M.height-z&&U.readPixels(I,X,k,z,ie.convert(Ge),ie.convert(ye),le)}finally{ae.bindFramebuffer(U.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(M,I,X,k,z,le,Me,ce=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Te.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Me!==void 0&&(xe=xe[Me]),Array.isArray(xe)&&(xe=xe[0]),xe)if(I>=0&&I<=M.width-k&&X>=0&&X<=M.height-z){const we=ae.getBoundFramebuffer(U.READ_FRAMEBUFFER);ae.bindFramebuffer(U.READ_FRAMEBUFFER,xe);const Le=M.textures[ce],Ge=Le.format,ye=Le.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ce);const ke=Po(Le);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),U.readPixels(I,X,k,z,ie.convert(Ge),ie.convert(ye),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(U.READ_FRAMEBUFFER,we);const je=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wd(U,je,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ct),U.deleteSync(je),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,X=0){const k=Math.pow(2,-X),z=Math.floor(M.image.width*k),le=Math.floor(M.image.height*k),Me=I!==null?I.x:0,ce=I!==null?I.y:0;Ie.setTexture2D(M,0),ae.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Me,ce,z,le),ae.unbindTexture()},this.copyTextureToTexture=function(M,I,X=null,k=null,z=0,le=0){let Me,ce,xe,we,Le,Ge,ye,ke,ct;const je=M.isCompressedTexture?M.mipmaps[le]:M.image;if(X!==null)Me=X.max.x-X.min.x,ce=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,we=X.min.x,Le=X.min.y,Ge=X.isBox3?X.min.z:0;else{const We=Math.pow(2,-z);Me=Math.floor(M.width*We),ce=Math.floor(M.height*We),M.isDataArrayTexture?xe=je.depth:M.isData3DTexture?xe=Math.floor(je.depth*We):xe=1,we=0,Le=0,Ge=0}k!==null?(ye=k.x,ke=k.y,ct=k.z):(ye=0,ke=0,ct=0);const Qe=ie.convert(I.format),St=ie.convert(I.type);let Se;I.isData3DTexture?(Ie.setTexture3D(I,0),Se=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ie.setTexture2DArray(I,0),Se=U.TEXTURE_2D_ARRAY):(Ie.setTexture2D(I,0),Se=U.TEXTURE_2D),ae.activeTexture(U.TEXTURE0),ae.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),ae.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ae.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);const At=ae.getParameter(U.UNPACK_ROW_LENGTH),Xe=ae.getParameter(U.UNPACK_IMAGE_HEIGHT),qn=ae.getParameter(U.UNPACK_SKIP_PIXELS),yt=ae.getParameter(U.UNPACK_SKIP_ROWS),Ji=ae.getParameter(U.UNPACK_SKIP_IMAGES);ae.pixelStorei(U.UNPACK_ROW_LENGTH,je.width),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,je.height),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,we),ae.pixelStorei(U.UNPACK_SKIP_ROWS,Le),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);const Ln=M.isDataArrayTexture||M.isData3DTexture,$n=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){const We=Te.get(M),_t=Te.get(I),Yt=Te.get(We.__renderTarget),tt=Te.get(_t.__renderTarget);ae.bindFramebuffer(U.READ_FRAMEBUFFER,Yt.__webglFramebuffer),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let ft=0;ft<xe;ft++)Ln&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(M).__webglTexture,z,Ge+ft),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Te.get(I).__webglTexture,le,ct+ft)),U.blitFramebuffer(we,Le,we+Me,Le+ce,ye,ke,ye+Me,ke+ce,U.DEPTH_BUFFER_BIT,U.NEAREST);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Te.has(M)){const We=Te.get(M),_t=Te.get(I);ae.bindFramebuffer(U.READ_FRAMEBUFFER,F),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Yt=0;Yt<xe;Yt++)Ln?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.__webglTexture,z,Ge+Yt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,z),$n?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_t.__webglTexture,le,ct+Yt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,le),z!==0?U.blitFramebuffer(we,Le,we+Me,Le+ce,ye,ke,ye+Me,ke+ce,U.COLOR_BUFFER_BIT,U.NEAREST):$n?U.copyTexSubImage3D(Se,le,ye,ke,ct+Yt,we,Le,Me,ce):U.copyTexSubImage2D(Se,le,ye,ke,we,Le,Me,ce);ae.bindFramebuffer(U.READ_FRAMEBUFFER,null),ae.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $n?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Se,le,ye,ke,ct,Me,ce,xe,Qe,St,je.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Se,le,ye,ke,ct,je.width,je.height,xe,Qe,je.data):U.texSubImage3D(Se,le,ye,ke,ct,Me,ce,xe,Qe,St,je):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,ye,ke,Me,ce,Qe,St,je.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,ye,ke,je.width,je.height,Qe,je.data):U.texSubImage2D(U.TEXTURE_2D,le,ye,ke,Me,ce,Qe,St,je);ae.pixelStorei(U.UNPACK_ROW_LENGTH,At),ae.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe),ae.pixelStorei(U.UNPACK_SKIP_PIXELS,qn),ae.pixelStorei(U.UNPACK_SKIP_ROWS,yt),ae.pixelStorei(U.UNPACK_SKIP_IMAGES,Ji),le===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Se),ae.unbindTexture()},this.initRenderTarget=function(M){Te.get(M).__webglFramebuffer===void 0&&Ie.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ie.setTextureCube(M,0):M.isData3DTexture?Ie.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ie.setTexture2DArray(M,0):Ie.setTexture2D(M,0),ae.unbindTexture()},this.resetState=function(){$=0,G=0,Y=null,ae.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}}const $a=8,Ya=3,Hn=1024,D_=`
precision highp float; precision highp sampler2D;
uniform sampler2D uItems; uniform float uRise, uPass, uLight; uniform vec4 uEye; uniform vec2 uScreen;
vec4 itemAt(float n, int k) { int i = int(n + .5) * ${$a} + k; return texelFetch(uItems, ivec2(i % ${Hn}, i / ${Hn}), 0); }

bool passes(float a) { return a > .004 && (uPass < .5 ? a > .996 : a <= .996); }
vec3 onItem(vec4 where, vec3 p) { p.z *= where.w; return p + where.xyz; }
vec3 toEye(vec3 p) { return uEye.w > .5 ? normalize(uEye.xyz - p) : uEye.xyz; }
#define NOWHERE vec4(2., 2., 2., 1.)
`,Ka={vertex:`
vec4 placeAt(float n) { vec4 at = itemAt(n, 0); return vec4(at.xy, at.zw * uRise); }
#define inkAt(n) itemAt(n, 1)
#define fillAt(n) itemAt(n, 5)
#define hemAt(n, p) vec4(onItem(placeAt(n), p), 1.)
#define endsOf(n, from, to) from.z *= uRise; to.z *= uRise
#define litAt(c, n, p) c
#define edgeAt(c, n, p, out2) c
#define LIT_V(n, p)
#define LINE_LIT(n, t, p)
`,fragment:`
#define LIT(c)
#define LIT_WORDS(c)
#define LIT_LINE(c)
`},mo=`
#include <shadowmap_pars_vertex>
void shadowAt(vec3 p, vec3 n) {
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
  vDirectionalShadowCoord[0] = directionalShadowMatrix[0] * vec4(p + n * directionalLightShadows[0].shadowNormalBias, 1.);
#endif
}`,go=`
#include <common>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
`,$r=mo+`
attribute vec4 way; attribute float item;
varying vec3 vN; varying float vUp; varying vec4 vColor; varying vec3 vMark; varying vec2 vAt; flat varying vec4 vUv;
void main() {
  vec4 where = placeAt(item), color = inkAt(item), mark = itemAt(item, 2);
  if (!passes(color.a)) { gl_Position = NOWHERE; return; }
  vec3 p = onItem(where, position);
  vN = way.xyz; vUp = way.w; vColor = color; vMark = vec3(mark.a > .1 && mark.a < .75 ? 1. : 0.); vUv = fillAt(item);
  vec4 box = itemAt(item, 6); vec2 turn = itemAt(item, 7).xy, q = position.xy - box.xy;
  vAt = vec2(dot(q, vec2(turn.x, -turn.y)) / max(box.z, 1e-6) + .5, dot(q, vec2(-turn.y, -turn.x)) / max(box.w, 1e-6) + .5);
  shadowAt(p, way.xyz);
  LIT_V(item, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,Zl=`
precision highp float;
uniform float uLight, uFoot, uPocket, uShadow; uniform vec2 uWall; uniform vec3 uKey, uShade; uniform sampler2D uFills;
varying vec3 vN; varying float vUp; varying vec4 vColor; varying vec3 vMark; varying vec2 vAt; flat varying vec4 vUv;
${go}
void main() {
  vec3 n = normalize(vN), base = vColor.rgb;
  float up = smoothstep(.6, .98, n.z), top = up * step(.99, vUp);
  if (vUv.z > 0. && top > .5) base = sRGBTransferEOTF(texture2D(uFills, vUv.xy + clamp(vAt, 0., 1.) * vUv.zw)).rgb;
  float side = dot(n.xy, normalize(uKey.xy)) * .5 + .5;
  float wall = mix(uWall.x, uWall.y, side * side * (3. - 2. * side)) * mix(uFoot, 1., vUp);
  float lit = mix(wall, mix(uPocket, 1., step(.99, vUp)), up);

  vec3 color = base * mix(vec3(1.), lit * mix(vec3(.88, .96, 1.14), vec3(1.), lit), uLight);
  float dim = (1. - getShadowMask()) * uShadow * uLight * mix(.35, 1., up);
  color = mix(color, color * uShade, dim);
  color = mix(color, vec3(1.), vMark.x * .1);
  LIT(color);
  gl_FragColor = vec4(color, 1.);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a;
}`,N_=`
attribute float item;
void main() { vec4 color = inkAt(item); if (color.a < .996) { gl_Position = NOWHERE; return; } gl_Position = projectionMatrix * viewMatrix * vec4(onItem(placeAt(item), position), 1.); }`,U_=mo+"void main() { vec4 p = modelMatrix * vec4(position, 1.); shadowAt(p.xyz, vec3(0., 0., 1.)); gl_Position = projectionMatrix * viewMatrix * p; }",F_=`
uniform float uLight, uFloor; uniform vec3 uShade;
${go}
void main() { float a = (1. - getShadowMask()) * uFloor * uLight; gl_FragColor = vec4(uShade * .5 * a, a); }`,O_=`
attribute vec4 hem; attribute vec2 away; attribute float item; uniform float uUnit; varying vec2 vDark;
void main() {
  vec4 color = inkAt(item);
  if (color.a < .004 || uPass > .5) { gl_Position = NOWHERE; return; }


  vec4 at = hemAt(item, hem.xyz); at.xy -= away * 1.5 / uUnit * step(onItem(placeAt(item), hem.xyz).z - at.z, .3); vDark = vec2(hem.w, color.a * at.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(at.xy, at.z + .04, 1.);
}`,B_=`uniform float uLight, uHem; uniform vec3 uShade; varying vec2 vDark;
void main() { float a = vDark.x * vDark.x * uHem * uLight * vDark.y; gl_FragColor = vec4(uShade * .5 * a, a); }`,Jl=`
attribute vec3 a, b; attribute vec4 out4; uniform float uPixel, uUnit; uniform vec2 uRim; uniform vec3 uKey;
varying vec4 vColor; varying vec2 vAcross;
void main() {
  float item = out4.w, kind = out4.z;
  vec4 color = inkAt(item), mark = itemAt(item, 2);
  float chosen = step(.75, mark.a), seen = mix(uLight, 1., chosen);
  if (!passes(color.a) || seen < .01 || (kind == ${Rt.foot}. && chosen < .5)) { gl_Position = NOWHERE; return; }
  vec4 where = placeAt(item);
  float want = kind == ${Rt.rim}. ? 1.5 * uUnit : .9 * uUnit, wide = clamp(want, 1., 2.) + chosen * 2.2, thin = min(1., max(want, .45));

  vec3 m = onItem(where, a), n = onItem(where, b), eye = toEye(m), pull = eye * ((wide * .5 + .6) / uUnit * min(6., length(eye.xy) / max(eye.z, .15)) + .02);
  vec4 p = projectionMatrix * viewMatrix * vec4(m + pull, 1.), q = projectionMatrix * viewMatrix * vec4(n + pull, 1.);
  vec2 along = (q.xy / q.w - p.xy / p.w) * uScreen; float size = length(along); along = size > 1e-4 ? along / size : vec2(1., 0.);

  float solid = max(chosen, kind == ${Rt.rim}. ? 1. : .55);
  vec4 at = position.x < .5 ? p : q;
  at.xy += (vec2(-along.y, along.x) * position.y + along * (position.x * 2. - 1.) * .5 * step(.999, thin * solid)) * wide * uPixel / uScreen * at.w;
  at.z -= (uEye.w > .5 ? .00002 * at.w : .00002) * (1. + chosen);
  vec4 border = itemAt(item, 3);
  if (kind == ${Rt.rim}.) color.rgb = mix(color.rgb, border.rgb, border.a);
  float turned = dot(out4.xy, normalize(uKey.xy));

  float bright = dot(color.rgb, vec3(.3, .5, .2));
  vec3 lit = mix(color.rgb, mix(vec3(1.), color.rgb / max(.02, max(color.r, max(color.g, color.b))), .4), uRim.x * smoothstep(-.35, 1., turned) * (.04 + .96 * pow(bright, .6))) * (1. - uRim.y * smoothstep(.25, -1., turned));
  if (kind == ${Rt.corner}.) lit = mix(color.rgb * .62, color.rgb, turned * .5 + .5);
  if (kind == ${Rt.inner}.) lit = color.rgb * .5;
  lit = edgeAt(lit, item, m, out4.xy);
  vColor = vec4(mix(lit, mark.rgb, step(.1, mark.a) * max(chosen, .6)), seen * thin * solid * mix(color.a, 1., chosen * .6));

  vAcross = vec2(position.y * wide, chosen);
  gl_Position = at;
}`,Yr=`varying vec4 vColor; varying vec2 vAcross;
void main() { gl_FragColor = vec4(mix(vColor.rgb, vec3(1.), vAcross.y * smoothstep(1.9, 2.4, abs(vAcross.x))), 1.);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a; }`,k_=`
attribute vec3 a, b; attribute vec4 out4; varying vec4 vColor; varying vec2 vAcross;
void main() {
  vAcross = vec2(0.);
  vec4 color = inkAt(out4.w), border = itemAt(out4.w, 3), more = itemAt(out4.w, 4);
  if (color.a < .004 || border.a < .004 || out4.z != ${Rt.rim}. || uPass > .5) { gl_Position = NOWHERE; return; }
  vec2 along = b.xy - a.xy; float size = length(along); along /= max(size, 1e-6);

  float outside = more.y * (1. - uLight) * step(0., position.y);
  vec3 p = mix(a, b, position.x);
  p.xy += out4.xy * (position.y > 0. ? outside : -more.x - more.y * uLight) + along * (position.x * 2. - 1.) * outside;
  p = onItem(placeAt(out4.w), p);
  vColor = vec4(litAt(border.rgb, out4.w, p), border.a * color.a);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,Kr=`
uniform sampler2D uLines; uniform float uUnit; attribute vec3 at; attribute vec4 frame; attribute vec2 end; varying vec4 vColor; varying float vAcross;
vec4 lineAt(int k) { int i = int(end.y + .5) * ${Ya} + k; return texelFetch(uLines, ivec2(i % ${Hn}, i / ${Hn}), 0); }
void main() {
  vec4 from = lineAt(0), to = lineAt(1), color = lineAt(2);
  endsOf(end.y, from, to);
  if (!passes(from.w)) { gl_Position = NOWHERE; return; }
  vec3 move = to.xyz - from.xyz, p = vec3(at.xy, 0.) + mix(from.xyz, to.xyz, at.z);
  vec3 way = normalize(vec3(frame.xy, 0.) + move / to.w * (end.x < 0. ? -1. : 1.)), eye = toEye(p);
  vec3 side = cross(eye, way); float size = length(side); side = size > .05 ? side / size : vec3(-frame.y, frame.x, 0.);
  p += way * frame.z + side * frame.w;


  p += eye * uLight * (.3 + (color.w + 2. / uUnit) * min(6., length(eye.xy) / max(eye.z, .15))) * (1. - smoothstep(.06, .3, abs(way.z)));
  vColor = vec4(color.rgb, from.w); vAcross = end.x == 0. ? sign(frame.w) : 0.;
  LINE_LIT(end.y, at.z, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,Zr=`uniform float uLight, uBehind; varying vec4 vColor; varying float vAcross;
void main() { gl_FragColor = vec4(vColor.rgb * mix(1., 1. - .28 * vAcross * vAcross, uLight * .8), 1.);
LIT_LINE(gl_FragColor.rgb);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb, 1.) * vColor.a * (uBehind > 0. ? uBehind * uLight : 1.); }`,Ql=`
uniform float uWords; uniform vec3 uRight, uTop; attribute vec4 box, uv4; attribute vec4 more; // more: z, item, cos, sin
attribute float kind; varying vec2 vUv; varying float vFade; flat varying float vKind;
void main() {
  vec4 color = inkAt(more.y); float fade = kind == 0. ? uWords : 1.;
  if (!passes(color.a) || fade < .01) { gl_Position = NOWHERE; return; }
  vec2 c = position.xy * box.zw; vec3 p;
  if (kind > 1.5) p = onItem(placeAt(more.y), vec3(box.xy, more.x)) + uRight * c.x + uTop * c.y;

  if (kind > 1.5) p += toEye(p) * uLight * (box.z + 2.);
  else p = onItem(placeAt(more.y), vec3(box.xy + vec2(c.x * more.z + c.y * more.w, -c.x * more.w + c.y * more.z), more.x)) + vec3(0., 0., .05);
  vUv = uv4.xy + vec2(position.x + .5, .5 - position.y) * uv4.zw; vFade = fade * color.a; vKind = kind;
  LIT_V(more.y, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,jl=`uniform sampler2D uWordSheet, uFills; varying vec2 vUv; varying float vFade; flat varying float vKind;
void main() { vec4 c = vKind == 1. ? texture2D(uFills, vUv) : texture2D(uWordSheet, vUv, -.5); if (c.a < .004) discard; LIT_WORDS(c); gl_FragColor = c * vFade; }`,z_=/swiftshader|llvmpipe|softpipe|software|basic render/i;class G_{constructor(e){this.canvas=document.createElement("canvas"),this.scene=new cf,this.flatCamera=new uo,this.camera=this.flatCamera,this.deepCamera=new jt,this.sun=new If(16777215,1),this.u={uItems:{value:null},uLines:{value:null},uRise:{value:1},uLight:{value:0},uEye:{value:new et(0,0,1,0)},uScreen:{value:new Be(1,1)},uPixel:{value:1},uUnit:{value:1},uKey:{value:new V},uWall:{value:new Be},uFoot:{value:1},uPocket:{value:1},uShadow:{value:0},uFloor:{value:0},uShade:{value:new V},uHem:{value:0},uRim:{value:new Be},uFills:{value:null},uWordSheet:{value:null},uWords:{value:1},uRight:{value:new V},uTop:{value:new V}},this.items=[],this.lineItems=[],this.look=null,this.region="",this.screen={width:1,height:1},this.drawEdges=!0,this.frames=0,this.mesh=(o,l,c=new Ft)=>{const h=new dn(c,o);return h.frustumCulled=!1,h.renderOrder=l,h.matrixAutoUpdate=!1,h.visible=!1,this.scene.add(h),h},this.footed=null,this.dressed=!1,this.stickerCount=0,this.mapped=1/0;const t=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0,depth:!0,stencil:!1,powerPreference:"high-performance"});if(!t)throw new Error("no_webgl");const n=t.getExtension("WEBGL_debug_renderer_info");this.software=z_.test(String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER))),this.renderer=new I_({canvas:this.canvas,context:t,alpha:!0,antialias:!0}),this.renderer.setClearColor(0,0),this.shadows=e.shadows>0,this.renderer.shadowMap.enabled=this.shadows,this.renderer.shadowMap.type=yi,this.renderer.shadowMap.autoUpdate=!1,this.sun.castShadow=this.shadows,this.shadowSize(e.shadows),this.sun.shadow.blurSamples=12,this.scene.add(this.sun,this.sun.target);const s=this.mesh,r={transparent:!0,depthWrite:!1},a={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2};this.floor=s(this.material(U_,F_,0,{...r,lights:!0}),0,new Ki(1,1)),this.floor.matrixAutoUpdate=!0,this.floor.receiveShadow=!0,this.solid=s(this.material($r,Zl,0,{...a,blending:Gn,lights:!0}),1),this.solid.castShadow=this.solid.receiveShadow=!0,this.solid.customDepthMaterial=this.material(N_,"void main() { gl_FragColor = vec4(1.); }",0,{side:xt}),this.hem=s(this.material(O_,B_,0,r),2),this.border=s(this.material(k_,Yr,0,{...r,side:xt}),3),this.lines=s(this.material(Kr,Zr,0,{side:xt,blending:Gn}),4),this.behind=s(this.material(Kr,Zr,0,{...r,side:xt,depthFunc:$s,uBehind:.26}),4.5),this.edges=s(this.material(Jl,Yr,0,{...r,side:xt}),5),this.stickers=s(this.material(Ql,jl,0,{...r,side:xt}),6),this.glassDepth=s(this.material($r,"void main() { gl_FragColor = vec4(0.); }",1,{colorWrite:!1}),7),this.glass=s(this.material($r,Zl,1,{transparent:!0,depthWrite:!1,depthFunc:Ai,lights:!0}),8),this.glass.receiveShadow=!1,this.glassLines=s(this.material(Kr,Zr,1,{...r,side:xt}),9),this.glassEdges=s(this.material(Jl,Yr,1,{...r,side:xt}),10),this.glassStickers=s(this.material(Ql,jl,1,{...r,side:xt}),11)}material(e,t,n,{uBehind:s=0,...r}){const a={uBehind:{value:s},...r.lights?ah.clone(_e.lights):{},...this.u,uPass:{value:n}};return new Wn({vertexShader:D_+Ka.vertex+e,fragmentShader:Ka.fragment+t,uniforms:a,...r,...r.blending===void 0?{blending:Cc,blendSrc:ra,blendDst:qs,blendSrcAlpha:ra,blendDstAlpha:qs}:{}})}setLook(e){this.look=e;const t=this.u;t.uKey.value.set(...e.key).normalize(),t.uWall.value.set(...e.wall),t.uFoot.value=e.foot,t.uPocket.value=e.pocket,t.uHem.value=e.hem,t.uShade.value.set(...e.shade),t.uRim.value.set(...e.rim),this.region=""}setItems(e){this.items=e;let t=0,n=0,s=0,r=0;for(const{shape:b}of e)b&&(t+=b.positions.length/3,n+=b.indices.length,s+=b.hem.length/4,r+=b.hemIndices.length);const a=new Float32Array(t*3),o=new Int8Array(t*4),l=new Float32Array(t),c=new Uint32Array(n),h=new Float32Array(s*4),d=new Float32Array(s*2),u=new Float32Array(s),f=new Uint32Array(r);let p=0,x=0,m=0,_=0;e.forEach(({shape:b},R)=>{if(!b)return;const E=b.positions.length/3,g=b.hem.length/4;a.set(b.positions,p*3),o.set(b.normals,p*4),l.fill(R,p,p+E);for(let S=0;S<b.indices.length;S++)c[x++]=b.indices[S]+p;p+=E,h.set(b.hem,m*4),u.fill(R,m,m+g);for(let S=0;S<g;S+=2){const C=4*S,T=b.hem[C+4]-b.hem[C],D=b.hem[C+5]-b.hem[C+1],N=Math.hypot(T,D)||1;d[2*(m+S)]=T/N,d[2*(m+S)+1]=D/N}for(let S=0;S<b.hemIndices.length;S++)f[_++]=b.hemIndices[S]+m;m+=g});const y=new Ft;y.setAttribute("position",new pt(a,3)),y.setAttribute("way",new df(o,4,!0)),y.setAttribute("item",new pt(l,1)),y.setIndex(new wi(c,1)),this.swap([this.solid,this.glass,this.glassDepth],y);const w=new Ft;w.setAttribute("hem",new pt(h,4)),w.setAttribute("away",new pt(d,2)),w.setAttribute("item",new pt(u,1)),w.setIndex(new wi(f,1)),this.swap([this.hem],w),this.swap([this.border],this.edgesOf(b=>b===Rt.rim)),this.footed=null,this.dressed=!1,this.moveItems()}edgesOf(e){const t=[],n=[],s=[];return this.items.forEach(({shape:r},a)=>{if(r)for(let o=0,{edges:l}=r;o<l.length;o+=ed)e(l[o+8])&&(t.push(l[o],l[o+1],l[o+2]),n.push(l[o+3],l[o+4],l[o+5]),s.push(l[o+6],l[o+7],l[o+8],a))}),this.strips(t,n,s)}strips(e,t,n){return V_({a:[e,3],b:[t,3],out4:[n,4]},this.software)}swap(e,t){for(const n of new Set(e.map(s=>s.geometry)))n.dispose();for(const n of e)n.geometry=t;e[0]===this.edges&&(this.dressed=!0)}moveItems(e=this.items){this.items=e;const t=this.table("uItems",e.length*$a);e.forEach((a,o)=>{const l=o*$a*4,c=(d,...u)=>t.set(u,l+4*d),h=d=>[Sn(d[0]),Sn(d[1]),Sn(d[2])];if(c(0,a.at[0],a.at[1],a.at[2],a.tall),c(1,...h(a.color),a.alpha),c(2,...a.mark?h(a.mark):[0,0,0],a.mark?a.marked:0),c(3,...a.border?h(a.border.color):[0,0,0],a.border?.opacity??0),c(4,a.border?.inside??0,a.border?.outside??0),c(5,...a.fill?.uv??[0,0,0,0]),a.fill){const d=a.fill,u=d.angle*Math.PI/180;c(6,d.x,d.y,d.w,d.h),c(7,Math.cos(u),Math.sin(u),0,0)}}),this.u.uItems.value.needsUpdate=!0;const n=e.some(a=>a.alpha>.004&&a.alpha<=.996),s=this.solid.geometry.index?.count??0;this.solid.visible=this.hem.visible=s>0,this.border.visible=s>0&&e.some(a=>a.border),this.glass.visible=this.glassDepth.visible=s>0&&n,this.edges.visible=s>0&&this.drawEdges,this.glassEdges.visible=this.edges.visible&&n;const r=e.some(a=>a.mark&&a.marked>.7);this.edges.visible&&!this.dressed&&r!==this.footed&&(this.footed=r,this.swap([this.edges,this.glassEdges],this.edgesOf(a=>r||a!==Rt.foot)),this.dressed=!1),this.stickers.visible=this.stickerCount>0,this.glassStickers.visible=this.stickerCount>0&&n,this.shadowsChanged()}table(e,t){const n=Math.max(1,Math.ceil(t/Hn)),s=this.u[e].value;return s&&s.image.height>=n?s.image.data:(s?.dispose(),(this.u[e].value=this.numbers(n)).image.data)}numbers(e){const t=new th(new Float32Array(Hn*e*4),Hn,e,en,Wt);return t.minFilter=t.magFilter=at,t.colorSpace=cn,t}setRibbons(e){const t=new Ft,n=e.vertices.length/Xs,s=new Float32Array(n*3),r=new Float32Array(n*4),a=new Float32Array(n*2);for(let o=0;o<n;o++){const l=o*Xs,c=e.vertices;s.set([c[l],c[l+1],c[l+2]],3*o),r.set([c[l+3],c[l+4],c[l+5],c[l+6]],4*o),a.set([c[l+7],c[l+8]],2*o)}t.setAttribute("at",new pt(s,3)),t.setAttribute("position",t.getAttribute("at")),t.setAttribute("frame",new pt(r,4)),t.setAttribute("end",new pt(a,2)),t.setIndex(new wi(e.indices,1)),this.swap([this.lines,this.behind,this.glassLines],t)}moveLines(e){this.lineItems=e;const t=this.table("uLines",e.length*Ya);e.forEach((s,r)=>t.set([...s.from,s.alpha,...s.to,s.length,Sn(s.color[0]),Sn(s.color[1]),Sn(s.color[2]),s.half],r*Ya*4)),this.u.uLines.value.needsUpdate=!0;const n=(this.lines.geometry.index?.count??0)>0;this.lines.visible=this.behind.visible=n,this.glassLines.visible=n&&e.some(s=>s.alpha>.004&&s.alpha<=.996)}setStickers(e){this.stickerCount=e.length,this.swap([this.stickers,this.glassStickers],this.stickerSheet(e)),this.stickers.visible=e.length>0,this.glassStickers.visible=e.length>0&&this.glass.visible}stickerSheet(e){const t=new Float32Array(e.length*4),n=new Float32Array(e.length*4),s=new Float32Array(e.length*4),r=new Float32Array(e.length);e.forEach((o,l)=>{const c=o.angle*Math.PI/180;t.set([o.x,o.y,o.w,o.h],4*l),n.set([o.uv[0],o.uv[1],o.uv[2],o.uv[3]],4*l),s.set([o.z,o.item,Math.cos(c),Math.sin(c)],4*l),r[l]=o.kind==="words"?0:o.kind==="fill"?1:2});const a=Mh(.5);return a.setAttribute("box",new zi(t,4)),a.setAttribute("uv4",new zi(n,4)),a.setAttribute("more",new zi(s,4)),a.setAttribute("kind",new zi(r,1)),a.instanceCount=e.length,a}sheet(e,t){const n=this.u[e].value=this.picture(t,this.u[e].value);n.needsUpdate=!0}picture(e,t=null){if(t?.image===e&&t.userData.tall===e.height)return t;t?.dispose();const n=new yf(e);return n.userData.tall=e.height,n.flipY=!1,n.premultiplyAlpha=!0,n.colorSpace=cn,n.generateMipmaps=!0,n.minFilter=ii,n.magFilter=Ct,n.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),n}resize(e,t){this.screen=e,this.renderer.setPixelRatio(t),this.renderer.setSize(e.width,e.height,!1),this.u.uScreen.value.set(this.canvas.width,this.canvas.height),this.u.uPixel.value=2*t}shadowsChanged(){this.region=""}shadowSize(e){const{shadow:t}=this.sun,n=Math.min(e,this.mapped);if(n!==this.mapped){t.mapSize.set(n,n);for(const s of["map","mapPass"])t[s]?.dispose(),t[s]=null;this.mapped=n,this.shadowsChanged()}}async ready(e,t){this.pose(e,t,1)&&await Promise.race([this.programs(this.scene.children.filter(n=>n instanceof dn&&n.visible)),new Promise(n=>setTimeout(n,1e3))])}async programs(e){const{renderer:t,scene:n,camera:s}=this,r=Promise.all(e.map(a=>t.compileAsync(a,s,n)));t.getContext().flush(),await r}draw(e,t,n){this.pose(e,t,n)&&this.show()}pose(e,t,n){const{u:s,look:r}=this;return r?(s.uRise.value=Math.max(1e-4,e.rise),s.uLight.value=e.light,s.uShadow.value=r.shadow,s.uFloor.value=r.floorShadow,s.uWords.value=n,this.aim(e,t),this.aimSun(e,t,r),!0):!1}show(){this.renderer.render(this.scene,this.camera),this.frames++}aim(e,t){const{u:n,screen:s}=this,{right:r,up:a,eye:o}=hn(e),l=ei(e,s);n.uUnit.value=1/l,n.uRight.value.set(...r),n.uTop.value.set(...a);let c=1;for(const x of[t.min[0],t.max[0]])for(const m of[t.min[1],t.max[1]])for(const _ of[t.min[2],t.max[2]])c=Math.max(c,Math.hypot(x-e.x,m-e.y,_-e.z));c=c*1.05+50;const h=Za(e),d=h!==1/0,u=this.camera=d?this.deepCamera:this.flatCamera,f=s.width/s.height,p=d?h:c*1.1;if(d){const x=this.deepCamera;x.fov=Math.atan(e.half/h)*360/Math.PI,x.aspect=f,x.near=Math.max(h*.02,h-c),x.far=h+c}else{const x=this.flatCamera;x.left=-e.half*f,x.right=e.half*f,x.top=e.half,x.bottom=-e.half,x.near=0,x.far=c*2.2}u.position.set(e.x+o[0]*p,e.y+o[1]*p,e.z+o[2]*p),u.up.set(...a),u.lookAt(e.x,e.y,e.z),u.updateProjectionMatrix(),u.updateMatrixWorld(),d?n.uEye.value.set(u.position.x,u.position.y,u.position.z,1):n.uEye.value.set(...o,0)}aimSun(e,t,n){const s=this.shadows?Math.max(0,1-2.2*e.spread)*e.light:0,r=this.floor;if(this.sun.shadow.intensity=Math.max(0,1-2.2*e.spread),this.sun.castShadow=this.shadows&&this.solid.visible,r.visible=this.sun.castShadow&&s>.001,!r.visible)return;const a=e.half*Math.max(1,this.screen.width/this.screen.height)*1.5,o=Math.max(t.max[0]-t.min[0],t.max[1]-t.min[1])/2+(t.max[2]-t.min[2])+40,l=Math.min(o*1.45,1.3**Math.ceil(Math.log(a)/Math.log(1.3))),c=l>=o*1.4,h=_=>(t.min[_]+t.max[_])/2,d=l/4,u=c?h(0):Math.round(e.x/d)*d,f=c?h(1):Math.round(e.y/d)*d,p=Math.max(1,t.max[2]*e.rise),x=t.min[2]*e.rise,m=[l,u,f,p,x,e.rise].map(_=>_.toFixed(3)).join();m!==this.region&&(this.region=m,this.shine(H_(n.key),u,f,l,p,x),this.floor.position.set(u,f,x-.05),this.floor.scale.set(l*3,l*3,1))}shine(e,t,n,s,r,a){const o=this.sun.shadow.camera,l=Math.hypot(e[0],e[1]),c=s*l*1.05+(r-a)+10;this.sun.target.position.set(t,n,0),this.sun.position.set(t+e[0]*c*1.02,n+e[1]*c*1.02,e[2]*c*1.02),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),Object.assign(o,{left:-s,right:s,top:s,bottom:-s,near:0,far:c*2.04}),o.updateProjectionMatrix();const h=2*s/this.sun.shadow.mapSize.x;this.sun.shadow.radius=Math.min(9,Math.max(1.2,7/h)),this.sun.shadow.normalBias=h*1.2,this.sun.shadow.bias=-4e-4,this.renderer.shadowMap.needsUpdate=!0}dispose(){for(const e of this.scene.children)e instanceof dn&&(e.geometry.dispose(),e.material.dispose());for(const e of["uItems","uLines","uFills","uWordSheet"])this.u[e].value?.dispose();this.sun.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss()}}const H_=i=>{const e=Math.hypot(...i);return[i[0]/e,i[1]/e,i[2]/e]};function Mh(i){const e=new Df,t=i===void 0?[0,1]:[-i,i],n=i??1;return e.setAttribute("position",new pt([t[0],-n,0,t[1],-n,0,t[1],n,0,t[0],n,0],3)),e.setIndex([0,1,2,0,2,3]),e}function V_(i,e){const t=Mh(),[[n,s]]=Object.values(i),r=n.length/s;if(!e){for(const[h,[d,u]]of Object.entries(i))t.setAttribute(h,new zi(new Float32Array(d),u));return t.instanceCount=r,t}const a=new Ft,o=t.getAttribute("position"),l=t.getIndex(),c=(h,d)=>{const u=new Float32Array(r*4*h);for(let f=0,p=0;f<r;f++)for(let x=0;x<4;x++)for(let m=0;m<h;m++)u[p++]=d(f,x,m);return new pt(u,h)};a.setAttribute("position",c(3,(h,d,u)=>o.array[3*d+u]));for(const[h,[d,u]]of Object.entries(i))a.setAttribute(h,c(u,(f,p,x)=>d[f*u+x]));return a.setIndex(new wi(Uint32Array.from({length:r*6},(h,d)=>4*Math.floor(d/6)+l.array[d%6]),1)),a}const An={most:90,gap:4,lift:10},W_=(i,e,t)=>i.left<e.left+e.width+An.gap&&e.left<i.left+i.width+An.gap&&i.top<e.top+t+An.gap&&e.top<i.top+t+An.gap;function X_(i,e,t,n=24){const s=[],r=i.filter(a=>a.chosen||a.x>0&&a.x<t.width&&a.y>0&&a.y<t.height+n).sort((a,o)=>Number(o.chosen)-Number(a.chosen)||o.depth-a.depth||(a.id<o.id?-1:1));for(const a of r){if(s.length>=An.most)break;const o=e(a.name),l=a.spots?.()??[a];if(!l.length&&!a.chosen)continue;const c=({x:p,y:x,under:m})=>({...a,x:p,y:x,under:m,width:o,left:p-o/2,top:m?x+An.lift:x-An.lift-n}),h=(l.length?l:[a]).map(c),d=p=>s.find(x=>W_(p,x,n)),u=h.find(p=>!d(p))??h[0];let f=d(u);for(let p=0;f&&a.chosen&&p<200;p++)u.top=f.top-n-An.gap-.01,f=d(u);f||s.push(u)}return s}class q_{constructor(e,t){this.host=e,this.height=t,this.shown=new Map,this.spare=[],this.widths=new Map,this.width=n=>{let s=this.widths.get(n);return s===void 0&&(this.pen&&(this.pen.font="560 "+(this.height>20?12:10.5)+'px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'),this.widths.set(n,s=Math.min(190,Math.ceil((this.pen?.measureText(n).width??n.length*7)+(this.height>20?33:27))))),s},this.names=()=>[...this.shown.keys()],this.pen=document.createElement("canvas").getContext("2d")}draw(e,t,n,s){const r=l=>l.stays?n:t,a=X_(e.filter(l=>r(l)>.02),this.width,s,this.height),o=new Set(a.map(l=>l.id));for(const[l,c]of this.shown)o.has(l)||(this.shown.delete(l),c.classList.add("sbv-hide"),this.spare.push(c));for(const l of a){let c=this.shown.get(l.id);c||(c=this.spare.pop()??Pt("div","sbv-at sbv-sign",this.host),c.firstChild||c.append(document.createElement("i"),document.createElement("b")),c.classList.remove("sbv-hide"),this.shown.set(l.id,c));const h=c.lastChild;h.textContent!==l.name&&(h.textContent=l.name),c.firstChild.style.background=l.color,c.toggleAttribute("data-chosen",l.chosen),c.toggleAttribute("data-under",!!l.under),c.style.opacity=String(r(l)),c.style.width=`${l.width}px`,c.style.setProperty("--sbv-stem",`${Math.max(0,l.under?l.top-l.y:l.y-l.top-this.height)}px`),c.style.zIndex=l.chosen?"1":"0",Bn(c,l.left,l.top)}}}const $_={angleOf:ac,axes:hn,FLAT:Si,frameOf:zs,lookAt:Gs,nearestTurn:oc,project:Fn,unitsPerPixel:ei,ZOOM:ea,Atlas:na,cssColor:bi,pictureUrls:nr,paintFlat:bc,resolveShapePath:Qa,shapePathAt:ja,EVERYDAY:Ka,ROW:Hn,SHADOW_V:mo,SHADOW_F:go,Pace:Rc,parseArtwork:xc},Sh={shot:async()=>{},prepare:async()=>!1,snapshot:async()=>{throw new Error("no_webgl")}},Y_={top:{turn:0,tilt:0},front:{turn:0,tilt:80},side:{turn:90,tilt:80},corner:{turn:27,tilt:50}},ec={turn:14,tilt:66},K_=500,tc=512,nc=24,Z_=450,Jr=380,J_=4,Q_=5,ic={laptop:1500,phone:500},Qr={ms:33,still:50,rest:160},Cs=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},jr=i=>Math.round(i*1e4)/1e4;class j_{constructor(e,t){this.options=t,this.root=Pt("div","sbv"),this.back=Pt("div","sbv-back"),this.over=Pt("div","sbv-over"),this.voice=Pt("div","sbv-say"),this.mirror=new rd,this.ghostTags=new Map,this.undo=[],this.stage=null,this.staged=null,this.calm=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null,this.camera={...Si},this.screen={width:1,height:1},this.anim=null,this.request=0,this.last=0,this.gone=!1,this.opened=!1,this.wantsPlace=!1,this.wantsPaint=0,this.lost=0,this.dead=!1,this.drag=null,this.touches=new Map,this.pinch=null,this.held=!1,this.pointer=null,this.lastTap={at:0,id:"",x:0,y:0},this.users=[],this.told=new Set,this.moving=new Rc,this.slow=0,this.coarse=!1,this.reach={min:[0,0,0],max:[1,1,1]},this.waiting=null,this.work={main:null,ghosts:!1,busy:!1,began:0},this.built="",this.filled=!1,this.lookName="everyday",this.lookNow=null,this.margins=()=>this.options.phone||this.screen.width<600?{top:70,right:18,bottom:84,left:18}:{top:72,right:64,bottom:72,left:64},this.still=()=>!!this.calm?.matches,this.angle=r=>r==="corner"&&this.screen.width<600?{turn:18,tilt:50}:Y_[r],this.opening=!1,this.angleBefore=null,this.tick=r=>{this.request=0,!(this.gone||this.dead)&&this.draw(r)},this.drawnAt=0,this.stood=new Map,this.under=r=>r.solidIds.map(a=>this.content.parts.get(a)).filter(a=>!!a).sort((a,o)=>o.base+o.thickness-a.base-a.thickness)[0],this.length=r=>{const{mmPerUnit:a,unit:o}=this.content.space;return cr({mmPerUnit:a??void 0})?Wh(r*a,o):`${Math.round(r*100)/100} units`},this.turned=!1,this.spot=r=>{const a=this.root.getBoundingClientRect();return{x:r.clientX-a.left,y:r.clientY-a.top}},this.sight=r=>Qi(this.camera,this.screen,r.x,r.y),this.reachMiddle=()=>this.camera.spread?(this.reach.min[2]+this.reach.max[2])/2*this.camera.spread:0,this.down=r=>{if(this.gone||this.dead||!this.opened)return;const a=this.spot(r),o=r.pointerType==="touch";if(this.turned=!1,this.root.focus({preventScroll:!0}),o){if(this.touches.set(r.pointerId,a),this.capture(r),this.touches.size===2){this.dropDrag(),this.stop(),this.pinch=this.spanOf();return}if(this.touches.size>2)return}if(this.drag)return;const l=this.content.find(this.sight(a),this.camera.rise),c={pointer:r.pointerId,x:a.x,y:a.y,started:!1,ids:l?.ids??[],found:l??void 0},h=!!l?.ids.some(u=>this.content.selected.has(u));let d="orbit";r.button===1||this.held&&r.button===0?d="pan":r.button===0&&l&&this.editable&&!this.content.noteOf(l.ids[0])?.options.isLocked&&(h||!o&&!(l.part&&this.content.holdsOthers(l.part)))&&(d="move"),r.button===1&&r.preventDefault(),this.drag={kind:d,...c},d==="move"&&(this.drag.from=[l.point[0],l.point[1],l.point[2]]),this.capture(r)},this.move=r=>{const a=this.spot(r),{drag:o}=this;if(this.touches.has(r.pointerId)&&this.touches.set(r.pointerId,a),this.pinch){this.pinchMove();return}if(!o||o.pointer!==r.pointerId){r.pointerType!=="touch"&&(this.pointer=a,this.invalidateHover());return}const l=o.kind==="thickness"||o.kind==="depth"||o.kind==="base";if(!o.started){if(l?Math.abs(r.clientY-o.y)<2:Math.hypot(a.x-o.x,a.y-o.y)<J_)return;o.started=!0,this.stop(),o.kind==="orbit"&&this.pivot(),o.kind==="move"&&(o.ids.some(d=>this.content.selected.has(d))||this.choose(o.ids),o.ids=this.together(o.ids)),this.hand()}if(l){this.dragValue(o,r.clientY,r.altKey);return}if(o.kind==="move"){const d=Io(this.sight(a),o.from[2]);if(!d)return;let{dx:u,dy:f}=this.snapped(o.found.ids[0],d[0]-o.from[0],d[1]-o.from[1]);r.shiftKey&&(Math.abs(u)>Math.abs(f)?f=0:u=0),o.dx=u,o.dy=f,this.preview(o.ids,{dx:u,dy:f}),this.options.onDrag?.({ids:o.ids,dx:u,dy:f}),this.tellPointer(a);return}const c=a.x-o.x,h=a.y-o.y;o.x=a.x,o.y=a.y,this.camera=o.kind==="pan"?Ps(this.camera,this.screen,c,h):Dh(this.camera,c,h),o.kind==="orbit"&&(this.turned=!0),this.wantsPaint=1,this.invalidate()},this.up=r=>{if(this.touches.delete(r.pointerId),this.pinch){this.touches.size<2&&(this.pinch=null,this.repaint());return}const{drag:a}=this;if(!(!a||a.pointer!==r.pointerId)){if(this.drag=null,!a.started){r.button===0&&!["thickness","depth","base","pan"].includes(a.kind)&&this.tap(a,r),this.hand();return}this.options.onDrag?.(null),a.kind==="move"&&(a.dx||a.dy)?this.moveBy(a.ids,a.dx,a.dy,!0):a.next!==void 0?this.setSolid(a.kind,a.ids,a.next,!0):a.kind==="move"&&this.letGo(),this.showHandles(),this.hand(),this.repaint()}},this.cancel=r=>{this.touches.delete(r.pointerId),this.touches.size<2&&(this.pinch=null),this.drag?.pointer===r.pointerId&&this.dropDrag()},this.wheel=r=>{if(!this.opened)return;r.preventDefault(),this.stop();const a=this.spot(r),o=r.deltaMode===1?17:r.deltaMode===2?53:1;this.camera=r.ctrlKey||r.metaKey?Do(this.camera,this.screen,a.x,a.y,Math.exp(-r.deltaY*o*.0025)):Ps(this.camera,this.screen,-r.deltaX*o,-r.deltaY*o),this.repaint()},this.hovering=0,this.undoHover=()=>{},this.overNote=null,this.key=r=>{if(r.target!==this.root||!this.opened)return;const{content:a}=this,o=()=>{r.preventDefault(),r.stopPropagation()},l=!r.ctrlKey&&!r.metaKey&&!r.altKey;if(r.key===" "&&l){o(),this.held=!0,this.hand();return}if(r.key==="Tab"&&l){const d=[...[...a.parts.values()].map(p=>p.noteIds),...a.cuts.map(p=>[p.noteId])],u=d.findIndex(p=>p.some(x=>a.selected.has(x))),f=u<0?r.shiftKey?-1:0:u+(r.shiftKey?-1:1);if(f<0||f>=d.length)return;o(),this.choose(d[f],!0),this.keepInSight(new Set(d[f]));return}if(r.key==="Escape"){if(this.drag?.started){o(),this.dropDrag();return}a.selected.size&&(o(),this.choose([],!0));return}if(r.key==="Enter"&&a.selected.size===1&&l){o(),this.options.onOpenIn2D([...a.selected][0]);return}if(!a.selected.size||!this.editable)return;const c={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]},h=c[r.key];if(h&&l){o();const d=this.options.slate.options?.viewPort,u=(d?.snapToGrid?Number(d.gridSize)||20:this.step())*(r.shiftKey?10:1),f=Math.round(this.camera.turn/90),p=(f%4+4)%4,[x,m]=[[h[0],h[1]],[-h[1],h[0]],[-h[0],-h[1]],[h[1],-h[0]]][p],_=this.together([...a.selected]),y=a.changes.get(_[0]);this.moveBy(_,(y?.dx??0)+x*u,(y?.dy??0)+m*u,!1);const w=a.noteOf(_[0]);w&&this.announce(`Moved to ${Math.round(w.x+(y?.dx??0)+x*u)}, ${Math.round(w.y-(y?.dy??0)-m*u)}`);return}(r.key==="PageUp"||r.key==="PageDown")&&l&&(o(),this.nudge(this.subject()?.cut?"depth":"thickness",r.key==="PageUp"?1:-1,r.shiftKey))},this.dragged=new Set,this.ratio=Math.min(globalThis.devicePixelRatio||1,t.phone?1.5:2),this.presenting=!!t.presenting,this.scene=new G_({shadows:t.phone?this.presenting?512:0:2048}),this.scene.software&&!this.presenting&&this.scene.shadowSize(tc);const n=document.createElement("style");n.textContent=ad;const s=()=>Pt("div","",this.over);this.root.append(n,this.back,this.scene.canvas,...this.presenting?[]:[this.over,this.voice]),this.scene.canvas.setAttribute("aria-hidden","true"),this.root.style.visibility="hidden",this.root.toggleAttribute("data-phone",t.phone),this.presenting?(this.root.setAttribute("inert",""),this.root.setAttribute("aria-hidden","true"),this.root.style.pointerEvents="none"):(this.root.tabIndex=0,this.root.setAttribute("role","application"),this.root.setAttribute("aria-roledescription","3D slate"),this.root.setAttribute("aria-label","Slate in 3D. Tab goes from note to note. Arrow keys move the chosen note. Page Up and Page Down change its thickness. Escape lets go of it.")),this.voice.setAttribute("role","status"),this.voice.setAttribute("aria-live","polite"),e.append(this.root),this.content=new sd(this.scene,t.phone,()=>this.repaint()),this.signs=new q_(s(),t.phone?19:24),this.handles=new ld(s(),{grab:(r,a)=>this.grab(r,a),nudge:(r,a,o)=>this.nudge(r,a,o),typed:(r,a)=>this.typed(r,a)}),this.peers=new hd(s(),(r,a)=>this.content.surfaceAt(r,a,this.camera.rise)),this.asked=!this.presenting&&t.ghosts||[],this.dress(),this.measure(),this.listen(),this.camera={...Si,...t.startView?Gs(t.startView,this.screen):{}},this.presenting&&(this.staged=Promise.resolve().then(()=>require("./solid-stage-BG0lfBMF.js")).then(({Stage:r})=>this.gone?null:this.stage=new r(this,$_),()=>(this.problem("load_failed"),null))),this.refresh()}async acting(){const e=await this.staged;return e&&!this.gone?e:Sh}get coarser(){return!this.presenting&&(this.options.phone||this.scene.software)?{coarse:!0}:null}refresh(e){this.gone||(this.work.main=e&&this.work.main!=="all"?[...this.work.main??[],...e]:"all",this.asked.length&&(this.work.ghosts=!0),this.run())}setGhosts(e){this.presenting||(this.asked=e,this.work.ghosts=!0,this.content.dropGhosts(new Set(e.map(t=>t.id))),this.tagGhosts(),this.invalidate(),this.run())}async run(){if(!this.work.busy){this.work.busy=!0,await Promise.resolve();try{for(;!this.gone&&(this.work.main||this.work.ghosts);)if(this.work.main){const e=this.work.main==="all"?void 0:[...new Set(this.work.main)],{slate:t,engine:n}=this.options,s=++this.work.began;this.work.main=null,this.dress();const r=n.build({slate:t,...e&&this.built==="slate"&&{changed:e},...this.coarser}),[a]=await Promise.all([r,this.opened?null:this.inTurns(this.content.reading(t))]);if(this.built="slate",this.gone||(await this.inTurns(this.mirror.shaping(a)),this.gone))return;const o=this.mirror.take(a);this.content.read(t,e),this.content.readBoards(t),this.waiting&&s>=this.waiting.after&&!this.drag?.started&&this.letGo(),this.size(o.size),this.content.setBuild(o,a),this.afterBuild()}else{this.work.ghosts=!1;for(const e of this.asked){if(this.work.main)break;const t=await this.options.engine.build({slate:e.slate,...this.coarser});if(this.built=e.id,this.gone)return;const n=this.mirror.take(t);this.asked.some(s=>s.id===e.id)&&this.content.setGhost(e,[...n.values()],t.lines)}this.work.main&&(this.work.ghosts=this.asked.length>0),this.tagGhosts(),this.afterBuild()}}catch(e){this.built="",this.gone||(console.warn("Slatebox 3D: the engine could not build the slate.",e),this.problem("load_failed",!0))}finally{this.work.busy=!1}!this.gone&&(this.work.main||this.work.ghosts)&&this.run()}}async inTurns(e){let t=performance.now()+nc;for(const n of e)if(!(performance.now()<t)){if(await new Promise(s=>setTimeout(s)),this.gone)return;t=performance.now()+nc}}size(e){const t=e>(this.options.phone?ic.phone:ic.laptop);this.content.plain=t,this.scene.drawEdges=!t,t&&this.problem("too_many")}problem(e,t=!1){this.told.has(e)&&!t||(this.told.add(e),e==="load_failed"&&this.stage?.tell(!1),this.options.onProblem(e))}afterBuild(){if(this.presenting){this.filled=!0,this.stage?.changed();return}this.measureReach(),this.peers.settle(),this.showHandles(),this.opened?this.repaint():this.open()}measureReach(){const e=[...this.content.corners(void 0,0),...this.camera.spread||this.anim?.to.spread?this.content.corners(void 0,1):[]],t=[0,0,0],n=[1,1,1];e.forEach((r,a)=>{for(const o of[0,1,2])t[o]=a?Math.min(t[o],r[o]):r[o],n[o]=a?Math.max(n[o],r[o]):r[o]});const s=Math.max(n[0]-t[0],n[1]-t[1])*.3+100;this.reach={min:[t[0]-s,t[1]-s,Math.min(0,t[2])],max:[n[0]+s,n[1]+s,n[2]]}}dress(e){const t=this.options.slate.options?.containerStyle,n=Bh(t),s=String(t?.backgroundColor||this.pageColor());this.root.style.backgroundColor=s,this.root.style.backgroundImage=n.image,this.root.style.backgroundSize=n.size,this.root.style.backgroundRepeat=n.repeat,this.root.style.backgroundPosition=n.position;const r=qu(bi(s,[1,1,1,1]))<.45;this.root.toggleAttribute("data-dark",r),this.content.dark=r,this.content.accent=bi(r?"#7fb0ff":"#2f6fed");const a=Xu(e??this.lookName,r);a!==this.lookNow&&(this.lookNow=a,this.scene.setLook(a),this.back.style.background=a.backdrop)}pageColor(){for(let e=this.root.parentElement;e;e=e.parentElement){const t=getComputedStyle(e).backgroundColor;if(t&&!/^(transparent|rgba\(0, 0, 0, 0\))$/.test(t))return t}return"#ffffff"}get goal(){return this.anim?.to??this.camera}async open(){if(this.opening||(this.opening=!0,this.camera.light=1,await this.scene.ready(this.camera,this.reach),this.gone||this.opened)||(this.camera.light=1,this.scene.frames--,this.draw(0),this.camera.light=0,this.paint(),await Promise.race([this.content.pictures.settled(),new Promise(o=>setTimeout(o,K_))]),this.gone||this.opened))return;this.opened=!0;const{startView:e}=this.options,t={...this.camera,...this.angle("corner"),light:1},n=this.content.corners();e||(this.camera={...oi(Si,this.screen,n,this.margins())});const s=oi(t,this.screen,n,this.margins()),r=zs(this.camera,this.screen),a=n.every(([o,l])=>o>=r.x-1&&o<=r.x+r.width+1&&-l>=r.y-1&&-l<=r.y+r.height+1);this.paint(),this.root.style.visibility="",this.draw(performance.now()),this.go(a?s:t,Z_)}go(e,t){return this.anim?.done(),this.anim=null,this.still()||t<=0?(this.camera={...e},this.wantsPlace=!0,this.repaint(),Promise.resolve()):new Promise(n=>{this.anim={from:this.camera,to:e,start:0,ms:t,done:n},this.invalidate()})}view(e){const t={...this.goal,...this.angle(e),lens:0,rise:1,light:1};this.go(oi(t,this.screen,this.content.corners(void 0,t.spread),this.margins()),Jr)}fit(){const e=this.content.selected.size?this.content.selected:void 0,t=this.content.corners(e,this.goal.spread),n=oi(this.goal,this.screen,t.length?t:this.content.corners(void 0,this.goal.spread),this.margins());this.go({...n,half:Math.max(n.half,this.screen.height/2/3)},Jr)}frame2d(){return zs(this.goal,this.screen)}setLayers({spread:e,hidden:t,faded:n}){const s=Math.min(1,Math.max(0,e)),{content:r}=this;if(r.hidden=new Set(t??[]),r.faded=new Set(n??[]),this.still()&&r.fade(1/0),s!==this.goal.spread){const{turn:a,tilt:o}=this.goal,l=this.angleBefore;s&&!this.goal.spread&&(this.angleBefore={turn:a,tilt:o}),s||(this.angleBefore=null);const c={...this.goal,spread:s,...s&&!this.goal.spread?{...ec,tilt:Math.max(o,ec.tilt)}:s?null:l};this.go(oi(c,this.screen,r.corners(void 0,s),this.margins()),620),this.measureReach()}this.wantsPlace=!0,this.invalidate()}shot(e,t={}){if(this.stage)return this.stage.shot(e,t);if(this.presenting)return this.acting().then(a=>a.shot(e,t));if(this.gone)return Promise.resolve();e.look!==void 0&&e.look!==this.lookName&&(this.lookName=e.look,this.dress());const{frame:n,...s}=e;this.opened=!0,this.root.style.visibility="";const r=this.go({...Si,...Gs(n,this.screen),...ac(s)},t.ms??900);return this.measureReach(),r}cast(e){this.stage?this.stage.setCast(e):this.staged?.then(t=>t?.setCast(e))}async prepare(e,t){return(await this.acting()).prepare(e,t)}frameFor(e,t,n){return this.stage?.frameFor(e,t,n)??this.frame2d()}async scenes(){return(await this.staged)?.scenes()??null}async snapshot(e,t){return(await this.acting()).snapshot(e,t)}invalidate(){!this.request&&!this.gone&&!this.dead&&(this.request=requestAnimationFrame(this.tick))}repaint(){if(this.stage){this.stage.repainted();return}this.wantsPaint=1,this.invalidate()}paint(){const e=this.goal,t=1/ei(e,this.screen),{width:n,height:s}=this.screen;this.content.spread=this.camera.spread,this.content.paint(t*this.ratio,(r,a)=>{const o=Fn(e,this.screen,r),l=a*t;return o.x>-l&&o.y>-l&&o.x<n+l&&o.y<s+l}),this.wantsPaint=0}draw(e){if(this.stage){this.stage.draw(e);return}const t=this.last?Math.min(100,e-this.last):16,{content:n}=this;let s=!1,r=null;if(this.anim){const{anim:c}=this;c.start||(c.start=e-(this.last?Math.min(t,20):0));const h=(e-c.start)/c.ms;this.camera=Nh(c.from,c.to,h),h>=1?(this.camera={...c.to,turn:(c.to.turn%360+360)%360},this.anim=null,r=c.done,this.wantsPaint=1):s=!0}n.spread!==this.camera.spread&&(n.spread=this.camera.spread,this.wantsPlace=!0),n.fade(t)&&(this.wantsPlace=!0,s=!0),this.wantsPlace&&(this.wantsPlace=!1,n.place(),this.peers.settle()),this.wantsPaint&&!s&&!this.drag?.started&&!this.pinch&&(++this.wantsPaint>(this.last?5:1)?this.paint():s=!0);const a=this.camera,o=1-Cs(57,61.5,a.tilt)*Cs(0,.5,a.rise),l=Cs(61.5,66,a.tilt)*Cs(.5,1,a.rise);this.sharpen(s||!!this.drag?.started),this.scene.draw(a,this.reach,n.plain?0:o),this.back.style.opacity=String(a.light),this.overlay(l,o,!s&&!this.drag?.started),this.peers.draw(c=>Fn(a,this.screen,c),this.still()?1e4:t,this.screen)&&(s=!0),this.root.dataset.state=s||this.drag?.started?"moving":"still",this.root.dataset.tilt=String(Math.round(a.tilt)),this.watchSpeed(e,s||!!this.drag?.started),this.last=s||this.drag?e:0,s&&this.invalidate(),r?.()}watchSpeed(e,t){if(this.slow>1||!t||!this.last)return;this.moving.add(e-this.last);const n=this.moving.frame;n!==null&&(this.moving.clear(),!(n<=(this.slow?Qr.still:Qr.ms))&&(this.slow++||this.scene.shadowSize(tc),this.problem("slow")))}sharpen(e){if(this.slow){if(clearTimeout(this.rested),!e&&this.coarse){this.rested=setTimeout(()=>{this.coarse=!1,this.invalidate()},Qr.rest);return}e&&(this.coarse=!0),this.resize()}}resize(e=!1){const{ratio:t,slow:n}=this,s=this.coarse?(t>1?1:.75)*(n>1?.7:1):t;(e||s!==this.drawnAt)&&this.scene.resize(this.screen,this.drawnAt=s)}spots(e,t,n,s,r,a){const{camera:o,screen:l}=this,c=t.map(({at:d,under:u})=>({...Fn(o,l,d),under:u}));let h=this.stood.get(e);if(!h){const d=(p,x)=>{const m=r(Qi(o,l,p,x));return m&&!n.includes(m.id)?1:0};let u=0;const f=c.map(({x:p,y:x,under:m})=>{if(u>3||p<0||p>l.width)return 1/0;const _=r(Qi(o,l,p,x));if(_?!n.includes(_.id):!m&&!e.startsWith("c:"))return 1/0;const y=x+(m?1:-1)*(An.lift+12),w=[-.45,0,.45].reduce((R,E)=>R+d(p+E*s,y),0),b=a.filter(R=>{const E=R.map(S=>S.x),g=R.map(S=>S.y);return Math.min(...E)<p+s/2&&Math.max(...E)>p-s/2&&Math.min(...g)<y+14&&Math.max(...g)>y-14}).length;return!w&&!b&&u++,w+b});h=f.map((p,x)=>x).filter(p=>f[p]<1/0).sort((p,x)=>f[p]-f[x]||p-x),this.stood.set(e,h)}return h.map(d=>c[d])}overlay(e,t,n){const{content:s,camera:r,screen:a}=this,o=u=>Fn(r,a,u),l=hn(r).eye;(n||s.parts.size<=60)&&this.stood.clear();const c=s.sights(r.rise),h=t>.02&&!s.plain?s.wordCorners(r.rise).map(u=>u.map(o)):[],d=s.plain?[]:[...s.names(r.rise,[l[0],l[1]])].filter(u=>u.stays||e>.02).map(({places:u,own:f,...p})=>({...p,...o(u[0].at),spots:()=>this.spots(p.id,u,f,this.signs.width(p.name),c,h)}));this.signs.draw(d,e,r.rise,a),this.handles.place(this.handlePlace(),a);for(const[u,f]of this.ghostTags){const p=s.ghosts.get(u),x=p?p.parts.flatMap(w=>{const[b,R,E]=w.origin,{min:g,max:S}=w.shape;return[[b+g[0],R+S[1]],[b+S[0],R+S[1]],[b+g[0],R+g[1]],[b+S[0],R+g[1]]].map(([C,T])=>o([C,T,(E+S[2])*r.rise]))}):[];if(f.classList.toggle("sbv-hide",!x.length),!x.length)continue;const m=f.offsetWidth||160,_=(Math.min(...x.map(w=>w.x))+Math.max(...x.map(w=>w.x)))/2,y=Math.min(...x.map(w=>w.y));Bn(f,Math.min(a.width-m-8,Math.max(8,_-m/2)),Math.min(a.height-40,Math.max(8,y-38)))}}select(e){const{content:t}=this;this.presenting||e.length===t.selected.size&&e.every(n=>t.selected.has(n))||(t.selected=new Set(e),t.setSelection(),this.showHandles(),this.invalidate())}choose(e,t=!1){this.select(e),this.options.onSelect(e),t&&this.announce(e.length?this.describe(e[0]):"Nothing chosen")}get editable(){return!this.options.readOnly&&!this.options.phone}subject(){const{content:e}=this,t=new Set,n=[];for(const s of e.selected){const r=e.partOf(s),a=e.cutOf(s);r&&t.add(r),a&&n.push(a)}return t.size===1&&!n.length?{part:[...t][0]}:n.length===1&&!t.size&&n[0].solidIds.length?{cut:n[0]}:null}value(e){const t=this.subject(),{content:n}=this;if(t?.cut)return n.changes.get(t.cut.noteId)?.thickness??t.cut.depth??this.under(t.cut).thickness;const s=n.changes.get(t?.part?.noteIds[0]??"");return e==="base"?s?.base??t?.part?.base??0:s?.thickness??t?.part?.thickness??0}showHandles(){const e=this.editable?this.subject():null,t=this.drag&&this.drag.kind!=="orbit"&&this.drag.kind!=="pan"&&this.drag.kind!=="move"?this.drag.kind:null;if(!e||this.drag?.kind==="move"){this.handles.set(null,null);return}const n=e.cut?"depth":"thickness",s=this.value(n),r=this.value("base"),a=e.cut&&s>=this.under(e.cut).thickness-1e-9;this.handles.set({kind:n,value:s,canRaise:!e.cut,label:a?"Through":this.length(s),baseValue:r,baseLabel:`Raised ${this.length(r)}`,name:e.part?.name??"the hole"},t)}handlePlace(){const e=this.editable?this.subject():null,t=this.camera;if(!e||t.tilt<14||t.rise<.5)return null;let n,s,r;if(e.cut){const c=this.under(e.cut),h=this.content.corners(new Set(c.noteIds)).reduce((f,p)=>Math.max(f,p[2]),-1/0),d=this.content.surfaceOffset(c);n=e.cut.regions[0].outer.map(f=>f.a).map(([f,p])=>[f+d[0],p+d[1],0]),r=h,s=h-this.value("depth")}else n=this.content.rim(e.part),s=Math.min(...n.map(c=>c[2])),r=Math.max(...n.map(c=>c[2]));const a=c=>n.reduce((h,d)=>{const u=bn(d,hn(t).right),f=bn(h,hn(t).right);return c?u<f?d:h:u>f?d:h}),o=c=>{const h=a(c),d=Fn(t,this.screen,[h[0],h[1],s]),u=Fn(t,this.screen,[h[0],h[1],r]);return{x:d.x,low:d.y,high:u.y,left:c}},l=o(!1);return l.x>this.screen.width-120?o(!0):l}step(){const{mmPerUnit:e}=this.content.space;return cr({mmPerUnit:e??void 0})?1/e:Q_}grab(e,t){const n=this.subject();if(!n||!this.editable)return;const s=this.camera.tilt*Math.PI/180,r=n.cut?[n.cut.noteId]:n.part.noteIds;this.anim=null,this.drag={kind:e,pointer:t.pointerId,x:t.clientX,y:t.clientY,started:!1,ids:r,value:this.value(e),perPixel:ei(this.camera,this.screen)/Math.max(.2,Math.sin(s))},this.capture(t)}limit(e,t){const{min:n,max:s}=e==="base"?Hs.base:Hs.thickness,r=jr(Math.min(s,Math.max(e==="base"?0:n,t)));if(e!=="depth")return r;const a=this.subject()?.cut;return a&&r>=this.under(a).thickness-1e-6?null:r}dragValue(e,t,n){const s=e.kind,r=s==="depth"?-1:1,a=this.step(),o=e.value+(e.y-t)*e.perPixel*r,l=this.limit(s,n?o:Math.max(s==="base"?0:a,Math.round(o/a)*a));e.next=l;const c=s==="base"?{base:l}:{thickness:l??this.under(this.subject().cut).thickness};this.preview(e.ids,c),this.options.onDrag?.({ids:e.ids,...c})}preview(e,t){for(const n of e)this.content.changes.set(n,t);this.wantsPlace=!0,this.showHandles(),this.invalidate()}letGo(){this.waiting&&clearTimeout(this.waiting.timer),this.waiting=null,this.content.changes.clear(),this.peerDrags(),this.wantsPlace=!0,this.showHandles(),this.invalidate()}edit(e,t,n){if(!t.length||!this.editable){this.letGo();return}this.waiting&&clearTimeout(this.waiting.timer),this.waiting={after:this.work.began+1,timer:setTimeout(()=>this.letGo(),2500)},this.options.onEdit({message:e,operations:t},{gesture:n})}setSolid(e,t,n,s){const r={thickness:"Set the thickness",depth:"Set the depth of the hole",base:"Raise the note"}[e];this.edit(n===null&&e==="base"?"Rest the note on what holds it":r,[{kind:"update_nodes",target:{ids:t},changes:{solid:{[e]:n}}}],s)}nudge(e,t,n){const s=this.subject();if(!s||!this.editable)return;const r=s.cut?[s.cut.noteId]:s.part.noteIds;if(t===null){this.setSolid(e,r,null,!1);return}const a=this.limit(e,Math.max(e==="base"?0:this.step(),this.value(e)+t*this.step()*(n?10:1)));this.preview(r,e==="base"?{base:a}:{thickness:a??this.under(s.cut).thickness}),this.setSolid(e,r,a,!1),this.announce(e==="base"?`Raised ${this.length(a)}`:a===null?"All the way through":this.length(a))}typed(e,t){const n=this.subject(),{mmPerUnit:s,unit:r}=this.content.space,a=cr({mmPerUnit:s??void 0});if(!n)return!0;const o=n.cut?[n.cut.noteId]:n.part.noteIds;if(!t.trim()||e==="depth"&&/^through$/i.test(t.trim()))return this.setSolid(e,o,null,!1),!0;if(t.trim()===(a?this.length(this.value(e)):`${Math.round(this.value(e)*100)/100} units`))return!0;const l=a?$h(t,r):null,c=Number(t.replace(/\s*units?$/i,"")),h=a?l&&l.mm/s:Number.isFinite(c)&&c>0?c:null;if(!h)return!1;const d=this.limit(e,h);return this.preview(o,e==="base"?{base:d}:{thickness:d??this.under(n.cut).thickness}),this.setSolid(e,o,d,!1),!0}together(e){const{content:t}=this,n=e.some(r=>t.selected.has(r))?[...t.selected]:e,s=new Set(n.map(r=>t.noteOf(r)?.options.groupId).filter(Boolean));return s.size?[...new Set([...n,...this.options.slate.nodes.filter(r=>s.has(r.options.groupId)).map(r=>String(r.options.id))])]:n}movePlan(e,t,n){return e.flatMap(s=>{const r=this.content.noteOf(s);return r&&!r.options.isLocked?[{kind:"update_nodes",target:{ids:[s]},changes:{x:jr(r.x+t),y:jr(r.y-n)}}]:[]})}snapped(e,t,n){const s=this.options.slate.options?.viewPort,r=Number(s?.gridSize)||20,a=this.content.noteOf(e);if(!s?.snapToGrid||!a)return{dx:t,dy:n};const o=l=>Math.round(l/r)*r;return{dx:o(a.x+t)-a.x,dy:-(o(a.y-n)-a.y)}}moveBy(e,t,n,s){const r=this.movePlan(e,t,n);r.length&&this.preview(e,{dx:t,dy:n});for(let a=0;a<r.length;a+=50)this.edit(e.length>1?"Move the notes":"Move the note",r.slice(a,a+50),s)}listen(){const{root:e}=this,t=(r,a,o,l)=>{r.addEventListener(a,o,l),this.undo.push(()=>r.removeEventListener(a,o,l))};if(this.presenting||this.hear(t),t(this.scene.canvas,"webglcontextlost",r=>{r.preventDefault(),cancelAnimationFrame(this.request),this.request=0,this.dead=!0,this.stage?.stop(),++this.lost>(this.presenting?0:1)&&this.problem("context_lost",this.presenting)}),t(this.scene.canvas,"webglcontextrestored",()=>{this.lost>1&&!this.presenting||(this.dead=!1,this.scene.shadowsChanged(),this.stage?this.stage.revived():this.repaint())}),this.calm&&!this.presenting&&t(this.calm,"change",()=>{this.anim&&this.still()&&this.go(this.anim.to,0)}),typeof ResizeObserver<"u"){const r=new ResizeObserver(()=>this.measure());r.observe(e),this.undo.push(()=>r.disconnect())}const{fonts:n}=document,s=()=>{this.gone||(this.content.fontsArrived(),this.content.read(this.options.slate),this.repaint())};n&&(n.ready.then(()=>{(this.opened||this.stage)&&s()}),"addEventListener"in n&&t(n,"loadingdone",s))}hear(e){const{root:t}=this;e(t,"pointerdown",this.down),e(t,"pointermove",this.move),e(t,"pointerup",this.up),e(t,"pointercancel",this.cancel),e(t,"lostpointercapture",n=>{this.drag?.pointer===n.pointerId&&this.cancel(n)}),e(t,"pointerleave",()=>{this.pointer=null,this.point(null),this.options.onPointer?.(null)}),e(t,"wheel",this.wheel,{passive:!1}),e(t,"keydown",this.key),e(globalThis,"keyup",n=>{n.key===" "&&(this.held=!1,this.hand())}),e(globalThis,"blur",()=>{this.held=!1}),e(t,"contextmenu",n=>{this.turned&&n.preventDefault()})}measure(){const e=this.root.clientWidth||1,t=this.root.clientHeight||1;if(e===this.screen.width&&t===this.screen.height)return;const n=t/this.screen.height,s=this.opened?{half:this.camera.half*n}:{};this.anim&&(this.anim={...this.anim,from:{...this.anim.from,half:this.anim.from.half*n},to:{...this.anim.to,half:this.anim.to.half*n}}),this.camera={...this.camera,...s},this.screen={width:e,height:t},this.resize(!0),this.stage?this.stage.resized(n):this.opened&&(this.wantsPaint=1,this.draw(performance.now()))}capture(e){try{this.root.setPointerCapture(e.pointerId)}catch{}}pivot(){const e=this.content.hit(Qi(this.camera,this.screen,this.screen.width/2,this.screen.height/2),this.camera.rise);this.camera.lens<.01&&(this.camera=rc(this.camera,e?.point[2]??this.reachMiddle()))}stop(){if(this.anim){const{done:e}=this.anim;this.anim=null,e()}}dropDrag(){const{drag:e}=this;this.drag=null,e?.started&&e.kind!=="orbit"&&e.kind!=="pan"&&(this.options.onDrag?.(null),this.letGo()),this.hand(),this.repaint()}tap(e,t){const{found:n}=e,s=t.timeStamp,r=n?.ids[0]??"",a=r&&this.lastTap.id===r&&s-this.lastTap.at<420&&Math.hypot(e.x-this.lastTap.x,e.y-this.lastTap.y)<12;if(this.lastTap={at:a?0:s,id:r,x:e.x,y:e.y},a){this.options.onOpenIn2D(r);return}const{selected:o}=this.content;if(!n){o.size&&!t.shiftKey&&this.choose([]);return}if(!t.shiftKey){this.choose(n.ids);return}const l=n.ids.every(c=>o.has(c));this.choose(l?[...o].filter(c=>!n.ids.includes(c)):[...new Set([...o,...n.ids])])}spanOf(){const[e,t]=[...this.touches.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,apart:Math.max(10,Math.hypot(e.x-t.x,e.y-t.y))}}pinchMove(){if(this.touches.size<2)return;const e=this.spanOf(),t=this.pinch;this.camera=Do(Ps(this.camera,this.screen,e.x-t.x,e.y-t.y),this.screen,e.x,e.y,e.apart/t.apart),this.pinch=e,this.wantsPaint=1,this.invalidate()}invalidateHover(){this.hovering||(this.hovering=requestAnimationFrame(()=>{this.hovering=0,!this.gone&&this.pointer&&!this.drag&&(this.point(this.pointer),this.tellPointer(this.pointer))}),this.undoHover=()=>cancelAnimationFrame(this.hovering))}point(e){const t=e&&this.opened?this.content.find(this.sight(e),this.camera.rise):null,n=t?.key??"";this.overNote=t,n!==this.content.hover&&(this.content.hover=n,this.wantsPlace=!0,this.invalidate()),this.hand()}hand(){const e=this.drag?.started?this.drag.kind:null,t=this.overNote;this.root.dataset.hand=e==="move"?"move":e?"grabbing":this.held?"grab":t?this.editable&&t.ids.some(n=>this.content.selected.has(n))?"move":"pointer":"grab"}tellPointer(e){if(!this.options.onPointer)return;const t=this.sight(e),n=this.content.find(t,this.camera.rise);if(n){this.options.onPointer(this.content.onSlate(n));return}const s=Io(t,0);this.options.onPointer(s?{x:s[0],y:-s[1]}:null)}keepInSight(e){const t=this.content.corners(e).map(a=>Fn(this.goal,this.screen,a)),{width:n,height:s}=this.screen;if(t.every(a=>a.x>0&&a.y>0&&a.x<n&&a.y<s))return;const r=oi(this.goal,this.screen,this.content.corners(e),this.margins());this.go({...r,half:Math.max(r.half,this.goal.half)},Jr)}describe(e){const{content:t}=this,n=t.partOf(e),s=t.cutOf(e);if(s)return`Hole, ${s.depth===null?"all the way through":`${this.length(s.depth)} deep`}${s.solidIds.length?`, in ${this.under(s).name}`:", with nothing solid around it"}`;if(!n)return t.noteOf(e)?.text||"Flat note";const{min:r,max:a}=n.shape,o=n.restsOn&&t.parts.get(n.restsOn)?.name;return`${n.name}, ${this.length(a[0]-r[0])} by ${this.length(a[1]-r[1])}, ${this.length(n.thickness)} thick, ${o?`on top of ${o}`:n.base?`raised ${this.length(n.base)}`:"on the floor"}`}announce(e){this.voice.textContent=e}setPeers(e){this.gone||this.presenting||(this.users=e,this.peers.set(e,this.still()),this.peerDrags()&&(this.wantsPlace=!0),this.invalidate())}peerDrags(){const e=new Set(this.drag?.started||this.waiting?this.drag?.ids??[...this.content.changes.keys()].filter(n=>!this.dragged.has(n)):[]),t=this.dragged;for(const n of t)e.has(n)||this.content.changes.delete(n);this.dragged=new Set;for(const{drag:n,color:s}of this.users)if(Array.isArray(n?.ids)){for(const r of n.ids)if(!e.has(r)){const a={color:bi(s)};for(const o of["thickness","base","dx","dy"])Number.isFinite(n[o])&&(a[o]=n[o]);this.dragged.add(r),this.content.changes.set(r,a)}}return t.size+this.dragged.size>0}tagGhosts(){const e=new Set(this.asked.map(t=>t.id));for(const[t,n]of this.ghostTags)e.has(t)||(n.remove(),this.ghostTags.delete(t));for(const t of this.asked){const n=this.ghostTags.get(t.id),s=n??Pt("div","sbv-at sbv-ghost",this.over),r=s.querySelector("b")??document.createElement("b");if(r.textContent=t.label??"Suggestion",!n){if(s.style.setProperty("--sbv-ghost",sa.light),s.append(r),this.options.onGhost&&!this.options.readOnly)for(const[a,o]of[["keep","Keep"],["discard","Discard"]]){const l=document.createElement("button");l.type="button",l.textContent=o,l.addEventListener("pointerdown",c=>c.stopPropagation()),l.addEventListener("click",()=>this.options.onGhost(t.id,a)),s.append(l)}this.ghostTags.set(t.id,s)}}}destroy(){if(!this.gone){this.gone=!0,this.stop(),cancelAnimationFrame(this.request),this.undoHover(),this.waiting&&clearTimeout(this.waiting.timer),clearTimeout(this.rested);for(const e of this.undo)e();this.content.pictures.clear(),this.root.remove(),this.stage?.dispose(),this.scene.dispose()}}}function ex(i,e){try{return new j_(i,e)}catch(t){i.querySelector(":scope > .sbv")?.remove(),t?.message!=="no_webgl"&&console.warn("Slatebox 3D could not start.",t),e.onProblem("no_webgl");const n=()=>{},s={width:i.clientWidth||1,height:i.clientHeight||1},r=()=>e.startView??zs({...Si,...Gs({x:0,y:0,width:800,height:600},s)},s);return{...Sh,refresh:n,setPeers:n,setGhosts:n,select:n,view:n,fit:n,setLayers:n,cast:n,scenes:async()=>null,frameFor:r,frame2d:r,destroy:n}}}exports.mountSolidView=ex;
