"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});function z(g,t,a){if(!g.includes(t))throw new Error(`Not in the view's shader: ${t}`);return g.replace(t,()=>a)}const T=`uniform sampler2D uMade;
vec4 madeAt(float n, int k) { int i = int(n + .5) * 3 + k; return texelFetch(uMade, ivec2(i % 1024, i / 1024), 0); }
`,P="#define inkAt(n) itemAt(n, 1)",_=g=>z(g,P,`${T}vec4 glassInk(float n) { return vec4(itemAt(n, 1).rgb, madeAt(n, 0).y); }
#define inkAt(n) glassInk(n)`),$=g=>g.includes(T)?g:z(g,P,`${T}${P}`),D="flat varying vec4 vMade, vSaid; varying vec3 vPlace; varying vec4 vOnIt;",B={vertex:g=>z(z($(g),"attribute vec4 way;",`${D}
attribute vec4 way;`),"LIT_V(item, p);",`LIT_V(item, p);
  vMade = madeAt(item, 0); vSaid = madeAt(item, 1); vPlace = p;
  vec4 said = madeAt(item, 2); vec2 from = position.xy - vSaid.xy;

  vOnIt = vec4((position.xy - said.zw) / max(vMade.zw, vec2(1e-3)), dot(from, vec2(said.x, -said.y)), dot(from, vec2(said.y, said.x)));`),fragment:g=>z(z(z(g,"void main() {",`uniform vec4 uEye; uniform float uWords; ${D}

float room(vec3 r) {
  float sky = mix(.1, .62, smoothstep(-.5, .9, r.z)) * (1. - .55 * smoothstep(.3, 0., abs(r.z - .06)));
  float a = r.x * .94 + r.y * .34, b = r.y * .94 - r.x * .34;
  float window = smoothstep(.42, .36, abs(a + .3)) * smoothstep(.5, .42, abs(b - .42)) * smoothstep(.02, .2, r.z) * (1. - .8 * smoothstep(.025, .015, abs(a + .27)));
  return sky + window * .95 + smoothstep(.09, .04, abs(a - .56)) * smoothstep(0., .2, r.z) * .6;
}

float drawnBy(float y) { vec2 i = floor(y) + vec2(0., 1.), h = fract(sin(i * 12.9898) * 43758.5453); return mix(h.x, h.y, fract(y)) - .5; }
void main() {`),"LIT(color);",`float seen = vColor.a;
  float across = n.z > .5 ? vOnIt.y * vMade.w : vPlace.z, coarse = fwidth(across);
  if (vMade.x > 1.5) {
    vec3 key = normalize(uKey), eye = uEye.w > .5 ? normalize(uEye.xyz - vPlace) : uEye.xyz, own = color;

    vec3 bent = normalize(n + vec3(vOnIt.xy * .34, 0.) * smoothstep(.97, 1., n.z) + vec3(0., 0., (abs(vUp) - .45) * .7) * smoothstep(.03, 0., abs(n.z)));
    float env = room(reflect(-eye, bent)), away = pow(1. - max(0., dot(bent, eye)), 4.), shine = pow(max(0., dot(n, normalize(key + eye))), 70.) * (1. - dim);

    float soft = 20. + 2.2 * vSaid.w, calm = vSaid.z > 0. ? smoothstep(1., 0., length(max(abs(vOnIt.zw) - vSaid.zw, 0.) / vec2(1.6 * soft, soft))) * uWords * top : 0.;
    float most = max(base.r, max(base.g, base.b)), least = min(base.r, min(base.g, base.b)), on = uLight;
    shine *= 1. - calm;
    if (vMade.x < 2.5) {

      env = mix(env, .5, calm);
      color = mix(own, own * (1. - .13 * least) * (1. + .5 * min(env - .42, 0.)) + vec3(max(env - .42, 0.) * .24 + env * .5 * away + shine * .7), on);
    }
    else if (vMade.x < 3.5) {

      vec2 edge = smoothstep(.72, 1., abs(vOnIt.xy)); float thick = max(max(edge.x, edge.y) * .6 * up, (1. - up) * .75), drawn = smoothstep(.02, .16, distance(base, vColor.rgb));
      vec3 body = mix(mix(base, vec3(1.), .14), mix(base * .82, vec3(.46, .59, .68), .8 * least * least), thick);
      color = mix(own, mix(body + vec3(env * (.12 + .6 * away) * (1. - .7 * calm) + shine), own, max(.45 * calm, drawn)), on);
      seen *= mix(1., mix(clamp(mix(.44, .3, most * .5 + least * .5) + .36 * thick + away * .8 + env * .16 + shine, 0., .94), mix(.72, .86, drawn), max(calm, drawn)), on);
    }
    else if (vMade.x < 4.5) {

      env += (1. - up) * step(abs(n.z), .5) * (.12 + .4 * smoothstep(0., 1., vUp));
      env = mix(env, .76, .8 * calm);
      env += (drawnBy(across * .6) * .16 * smoothstep(1.2, .3, coarse) + drawnBy(across * 1.9) * .12 * smoothstep(.5, .12, coarse)) * (n.z > .97 || abs(n.z) < .03 ? 1. : 0.) * (1. - .6 * calm);
      color = mix(own, mix(mix(vec3(1.), base / max(most, .04), .84) * (.34 + .66 * most) * (env * 1.12 + .1 + shine * 1.2), own, .5 * calm), on);
    }
    else color = mix(own, mix(base / max(most, .04) * mix(1., most, .4), vec3(1.), .1 + .3 * away + .16 * (1. - up) * (1. - abs(vUp))), on * (1. - .6 * calm));
    color = mix(color, vec3(1.), vMark.x * .1);
  }
  LIT(color);`),"vec4(gl_FragColor.rgb, 1.) * vColor.a;","vec4(gl_FragColor.rgb, 1.) * seen;")},L=g=>z($(g),"void main() {",`void main() {
  float made = madeAt(item, 0).x; if (made > 2.5 && made != 4.) { gl_Position = vec4(2., 2., 2., 1.); return; }`),G={vertex:g=>{const t=$(g);return t.slice(0,t.indexOf("attribute vec3 a, b;"))+`
attribute vec3 a, b; attribute vec4 out4; flat varying vec4 vGlow; varying vec3 vBy;
void main() {
  vec4 color = inkAt(out4.w);
  color.a = max(color.a, madeAt(out4.w, 0).y);
  if (color.a < .004) { gl_Position = NOWHERE; return; }
  float most = max(color.r, max(color.g, color.b)), least = min(color.r, min(color.g, color.b)), size = distance(a.xy, b.xy), reach = out4.x; vec2 along = (b.xy - a.xy) / max(size, 1e-6);

  vGlow = vec4(mix(color.rgb / max(most, .04), vec3(1., .74, .36), smoothstep(.35, .9, least)), color.a);
  vBy = vec3(mix(-reach, size + reach, position.x), position.y * reach, size) / reach;
  gl_Position = projectionMatrix * viewMatrix * vec4(onItem(placeAt(out4.w), vec3(a.xy + (along * vBy.x + vec2(-along.y, along.x) * vBy.y) * reach, a.z)) + vec3(0., 0., .05), 1.);
}`},fragment:`uniform float uLight; flat varying vec4 vGlow; varying vec3 vBy;
void main() { float near = max(0., 1. - length(vec2(vBy.x - clamp(vBy.x, 0., vBy.z), vBy.y))); gl_FragColor = vec4(vGlow.rgb, 1.);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb, 1.) * near * near * .7 * uLight * vGlow.a; }`},W=3,K=104,V=518,q=2,F={plain:1,glossy:2,glass:3,metal:4,glow:5},X=.98,C=120,j=3,H={print:.5,fill:1,stands:2},k=(g,t,a={},e={})=>Object.assign(g.clone(),{uniforms:{...g.uniforms,...a},vertexShader:t},e),N=g=>({stencilWrite:!0,stencilFunc:V,stencilFuncMask:255,stencilRef:2*g+1,stencilWriteMask:0}),R=(g,t,a)=>{const e=g.flatMap(l=>[l[t]-l[a]/2,l[t]+l[a]/2]),s=Math.min(...e),r=Math.max(...e);return[(s+r)/2,(r-s)/2]};class U{constructor(t){this.scene=t,this.table={value:null},this.drawn=[],this.under=new Map,this.on=!1,this.taken=i=>!1,this.built="",this.laid=null,this.each=[],this.runs=[],this.eye=[0,0,1];const a={uMade:this.table},e=i=>i.material,s={...a,uLayer:{value:-1}},{solid:r,hem:l,glass:o,glassDepth:d,glassStickers:n,border:c}=t,u=r.customDepthMaterial;this.own=[[r,"material",e(r),k(e(r),B.vertex(e(r).vertexShader),a,{fragmentShader:B.fragment(e(r).fragmentShader)})],[r,"customDepthMaterial",u,k(u,L(u.vertexShader),a)],[l,"material",e(l),k(e(l),L(e(l).vertexShader),a)]],this.under.set(-1,[k(e(n),_(e(n).vertexShader),s),k(e(d),_(e(d).vertexShader),s,{transparent:!0}),k(e(o),B.vertex(_(e(o).vertexShader)),s,{fragmentShader:B.fragment(e(o).fragmentShader),depthFunc:W})]),this.panes=t.mesh(this.pens(-1),8.2),this.feet=t.mesh(k(e(l),L(_(e(l).vertexShader)),s),8.3),this.halo=t.mesh(k(e(c),G.vertex(e(c).vertexShader),s,{fragmentShader:G.fragment,side:q,blendEquation:K}),2.4)}async ready(){const{scene:t,own:a}=this,e=a.filter(([,r])=>r==="material");for(const[r,l,,o]of e)r[l]=o;const s=t.programs([this.panes,this.feet,...this.edging(-1),this.halo,...e.map(([r])=>r)]);for(const[r,l,o]of e)r[l]=o;return await Promise.race([s,new Promise(r=>setTimeout(r,1e3))]),this}pens(t){let a=this.under.get(t);return a||this.under.set(t,a=this.pens(-1).map(e=>k(e,e.vertexShader,{},N(t)))),a}edging(t){var e,s;const{scene:a}=this;return(e=this.drawn)[s=t+1]??(e[s]=[a.border,a.glassEdges].map((r,l)=>{const o=r.material,d=a.mesh(k(o,_(o.vertexShader),{uMade:this.table,uLayer:{value:t}}),8.4+.2*l);return t>=0&&(d.onBeforeRender=()=>void Object.assign(d.material,N(t))),d}))}takes(t){const a=({made:s,alpha:r})=>s==="glass"||r<=.996,e=t.some(s=>s.made&&a(s));return this.taken=s=>e&&!!s.shape&&a(s)}sync(t,a){const e=t.some(({made:s})=>s);if(e!==this.on){this.on=e;for(const[s,r,l,o]of this.own)s[r]=e?o:l}for(const s of[this.panes,this.feet,this.halo,...this.drawn.flat()])s.visible=!1;e&&this.fill(t,a)}fill(t,a){const{scene:e,table:s}=this,r=Math.max(1,Math.ceil(t.length*j/1024)),l=new Map;(!s.value||s.value.image.height<r)&&(s.value?.dispose(),s.value=e.numbers(r));const o=s.value.image.data;for(const m of a)(t[m.item]?.made||this.taken(t[m.item]))&&l.set(m.item,[...l.get(m.item)??[],m]);t.forEach((m,f)=>{const p=f*j*4,{shape:y}=m,S=this.taken(m),b=y?F[m.made]??(S?F.plain:0):0;if(o[p]=b,o[p+1]=0,!b)return;const{min:x,max:v}=y,h=(l.get(f)??[]).filter(({kind:E})=>!(H[E]>=1)),M=(h[0]?.angle??0)*Math.PI/180,[w,I]=R(h,"x","w"),[O,A]=R(h,"y","h");o.set([b,S?(b===F.glass?X:1)*m.alpha:0,(v[0]-x[0])/2,(v[1]-x[1])/2,...h[0]?[w,O,I,A]:[0,0,0,0],Math.cos(M),Math.sin(M),(x[0]+v[0])/2,(x[1]+v[1])/2],p)}),s.value.needsUpdate=!0;const d=t.map((m,f)=>this.taken(m)||m.made==="glow"?`${f}${m.made}${m.shape?.key}${this.taken(m)}`:"").join();(d!==this.built||a!==this.laid)&&(this.built=d,this.laid=a,this.build(t,l));const{panes:n,feet:c,halo:u,each:i}=this;if(n.visible=c.visible=i.length>0,c.geometry=e.hem.geometry,n.visible)for(let m=e.times?0:-1;m<=(e.times||-1);m++){const[f,p]=this.edging(m);f.geometry=e.border.geometry,p.geometry=e.edges.geometry,f.visible=t.some(y=>this.taken(y)&&y.border),p.visible=e.drawEdges}u.visible=t.some(({made:m})=>m==="glow"),n.visible&&this.stand(t)}build(t,a){const{scene:e}=this,s=t.flatMap((v,h)=>this.taken(v)?[{n:h,shape:v.shape,under:v.made==="glass"?"fill":""}]:[]),r=s.flatMap(({n:v})=>a.get(v)??[]),l=s.reduce((v,{shape:h})=>v+h.positions.length/3,0),o=l+4*r.length,d={position:new Float32Array(3*o),way:new Int8Array(4*o),item:new Float32Array(o),box:new Float32Array(4*o),uv4:new Float32Array(4*o),more:new Float32Array(4*o),kind:new Float32Array(o)},n=[],c=[],u=[];let i=0;const m=(v,h)=>{const M=h.length;for(const w of v){const I=w.angle*Math.PI/180;[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].forEach(([O,A],E)=>{d.position.set([O,A,0],3*(i+E)),d.box.set([w.x,w.y,w.w,w.h],4*(i+E)),d.uv4.set(w.uv,4*(i+E)),d.more.set([w.z,w.item,Math.cos(I),Math.sin(I)],4*(i+E)),d.kind[i+E]=H[w.kind]??0}),h.push(i,i+1,i+2,i,i+2,i+3),i+=4}return[M,h.length-M]};this.each=s.map(({n:v,shape:h,under:M})=>{const w=a.get(v)??[],I=m(w.filter(({kind:A})=>A===M),n),O=c.length;d.position.set(h.positions,3*i),d.way.set(h.normals,4*i),d.item.fill(v,i,i+h.positions.length/3);for(const A of h.indices)c.push(A+i);return i+=h.positions.length/3,{item:v,below:I,body:[O,c.length-O],above:m(w.filter(({kind:A})=>A!==M),u),middle:[0,0,0],over:[],pens:0}});for(const{body:v,above:h}of this.each)v[0]+=n.length,h[0]+=n.length+c.length;this.runs=[[0,n.length],[n.length,c.length],[n.length+c.length,u.length]];const f=e.solid.geometry,p=v=>v.constructor,y=new(p(f)),S=p(f.getAttribute("position"));for(const[v,h]of Object.entries(d))y.setAttribute(v,v==="way"?new(p(f.getAttribute("way")))(h,4,!0):new S(h,h.length/o));y.setIndex(new(p(f.getIndex()))(Uint32Array.from([...n,...c,...u]),1)),e.swap([this.panes],y);const b=t.flatMap(({made:v,shape:h},M)=>v==="glow"&&h?[Q(h,M)]:[]),x=v=>b.flatMap(h=>h[v]);e.swap([this.halo],e.strips(x(0),x(1),x(2)))}stand(t){const{each:a}=this,e=a.map(({item:l})=>{const{at:o,tall:d,shape:n}=t[l],{min:c,max:u}=n;return[o[0]+c[0],o[1]+c[1],o[0]+u[0],o[1]+u[1],o[2]+c[2]*d,o[2]+u[2]*d]}),s=[],r=new Map;a.forEach((l,o)=>{const d=t[l.item],[n,c,u,i,m,f]=e[o],p=d.under?d.front??0:-1;r.has(p)||(r.set(p,s.length),s.push(...this.pens(p))),l.pens=r.get(p),l.middle=[(n+u)/2,(c+i)/2,(m+f)/2],l.over=a.length>C?[]:e.flatMap(([y,S,b,x,,v],h)=>h!==o&&y<u&&b>n&&S<i&&x>c&&(v<f-.01||v<f+.01&&(t[a[h].item].front??0)<(d.front??0))?[h]:[])}),this.panes.material=Object.assign(s,{dispose(){}}),this.order()}turn(t){!this.panes.visible||t.every((a,e)=>Math.abs(a-this.eye[e])<1e-4)||(this.eye=t,this.order())}order(){const{each:t,panes:a,eye:e}=this,s=a.geometry,r=t.map(({middle:n})=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2]),l=new Set,o=(n,c)=>{n[1]&&s.addGroup(...n,c)};if(s.clearGroups(),t.length>C){const[n,c,u]=this.runs;o(n,0),o(c,1),o(c,2),o(u,0);return}const d=n=>{if(l.has(n))return;l.add(n);const{over:c,below:u,body:i,above:m,pens:f}=t[n];c.forEach(d),o(u,f),o(i,f+1),o(i,f+2),o(m,f)};t.map((n,c)=>c).sort((n,c)=>r[n]-r[c]).forEach(d)}}function Q({hem:g,hemIndices:t,min:a,max:e},s){const r=[],l=[],o=[],d=Math.min(46,Math.max(16,.34*Math.min(e[0]-a[0],e[1]-a[1]))),n=new Map,c=i=>[g[4*i],g[4*i+1],g[4*i+2]];for(let i=0;i<t.length;i+=6)n.set(t[i],t[i+2]-1);const u=(e[0]-a[0]+e[1]-a[1])*2/20;for(;n.size;){const[i]=n.keys();let m=i,f=i,p=0;for(;n.has(f);){const y=n.get(f),[S,b]=[c(f),c(y)];n.delete(f),p+=Math.hypot(b[0]-S[0],b[1]-S[1]),(p>u||!n.has(y))&&(r.push(...c(m)),l.push(...b),o.push(d,0,0,s),m=y,p=0),f=y}}return[r,l,o]}const Y=g=>new U(g).ready();exports.MADE=F;exports.Made=U;exports.surfaces=Y;
