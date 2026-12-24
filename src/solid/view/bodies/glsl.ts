/**
 * How the bodies of a presentation are drawn: swung up about their feet, painted with their own picture, and lit as clay,
 * glaze, glass, metal or a lamp in a painted studio (no texture, no file). While the light is off (uLight 0) every one of
 * them is the flat note's own color to the last bit. Put in the place of the view's own shaders (../scene.ts) by the stage.
 */
/** As the stage's own (../stage/glsl.ts), which this file is apart from. */
function swap(text: string, from: string, to: string): string {
  if (!text.includes(from)) throw new Error(`The stage's shader does not fit the view's: ${from}`);
  return text.replace(from, () => to);
}

/** A custom outline's border is as wide on the screen at any zoom while the slate lies flat, and has its true width in the light. */
const THIN = "#define THIN(n) (noteAt(n, 9).w > .5 ? mix(1. / uUnit, 1., uLight) : 1.)\n";

/** The surface. own: the view's shader for solid things, its head and the stage's answers with it. */
export const SKIN = {
  vertex: (own: string) => own.slice(0, own.indexOf("attribute vec4 way;")) + THIN + /* glsl */ `
attribute vec4 way; attribute float item; attribute vec2 pic, rim; uniform float uUnit;
varying vec3 vN, vNow, vP; varying float vUp, vRise; varying vec4 vColor; varying vec2 vAt, vRim; flat varying vec4 vUv, vLine; flat varying vec2 vMark; flat varying float vMade, vOpen, vBent;
void main() {
  vec4 where = placeAt(item), color = inkAt(item), mark = itemAt(item, 2), size = itemAt(item, 4);
  float wears = floor(gMore.z * .1 + .01); bool whole = wears > .5; vMade = gMore.z - 10. * wears; vRise = clamp(where.w * 12., 0., 1.);
  // What a drawing leaves open shows the page behind it, and none of it is as see-through as its own first piece. Until a note gets up its picture alone is there.
  vOpen = step(1.5, wears); vBent = gBody.x > 0. ? 1. + step(.01, gBody.w) : 0.;
  if (whole && where.w < .01) { gl_Position = NOWHERE; return; }
  if (wears > 1.5) color = vec4(pow(uGround, vec3(2.2)), color.a / max(.004, itemAt(item, 1).a));
  // Glass lets the room through once it is up; until then it is as solid as the note.
  if (vMade > 2.5 && vMade < 3.5) color.a = min(color.a, 1. - .02 * step(.004, where.w));
  // Under its flat picture a see-through note is not there twice.
  if (whole && color.a < .996) color.a *= smoothstep(.01, .09, where.w);
  if (!passes(color.a)) { gl_Position = NOWHERE; return; }
  vec3 p = onItem(where, position);
  vN = way.xyz; vNow = swung(way.xyz, upright(where.w)); vUp = way.w; vColor = color; vP = p; vRim = rim; vAt = pic; vUv = fillAt(item);
  vMark = vec2(mark.a > .1 && mark.a < .75 ? 1. : 0., (size.x + size.y * uLight) * THIN(item));
  vLine = itemAt(item, 3); vLine.a *= step(.01, size.x + size.y) * step(vUv.z, 0.);
  // The small steps of a drawing do not darken each other.
  shadowAt(p + normalize(uKey3) * 6. * vOpen, vNow);
  LIT_V(item, p);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
  fragment: (own: string) => swap(own.slice(0, own.lastIndexOf("void main()")).replace(/varying vec3 vN;[^\n]*\n/, "\n"), "precision highp float;", "precision highp float; uniform vec4 uEye; uniform float uBack, uDrawn, uHem; uniform vec2 uRim; uniform vec3 uRimColor;") + /* glsl */ `
varying vec3 vN, vNow, vP; varying float vUp, vRise; varying vec4 vColor; varying vec2 vAt, vRim; flat varying vec4 vUv, vLine; flat varying vec2 vMark; flat varying float vMade, vOpen, vBent;
// A studio: a wide soft window over the left shoulder, a strip of light on the right, a paler ceiling.
vec3 studio(vec3 r) {
  float sky = mix(.09, .6, smoothstep(-.3, 1., r.z)), window = smoothstep(.12, .3, r.z) * smoothstep(.62, .3, abs(r.x + .5)) * smoothstep(.75, .45, abs(r.y - .35)), strip = smoothstep(.16, .05, abs(r.x - .72)) * smoothstep(-.1, .3, r.z);
  return sky * vec3(.92, .97, 1.08) + window * 1.1 + strip * .5;
}
void main() {
  vec3 n = normalize(vN), now = normalize(vNow), base = vColor.rgb;
  if (vUv.z > 0.) { vec4 t = texture2D(uFills, vUv.xy + clamp(vAt, 0., 1.) * vUv.zw); 
    // See-through paint is as pale as it is on the page; the soft edge of a full one is full.
    float is = smoothstep(.1, .5, t.a);
    if (vOpen > .5) is = mix(t.a, is, max(clamp(fwidth(t.a) * 8., 0., 1.), 1. - smoothstep(.3, .7, n.z))) * (t.a > .95 ? 1. : smoothstep(.1, 1., vRise));
    if (t.a > .02) base = mix(base, sRGBTransferEOTF(vec4(t.rgb / t.a, 1.)).rgb, is); }
  // While the slate lies flat the border is its strips' alone (LINES.border): twice drawn, a thin one would be bolder than on the page.
  if (vLine.a > .004) { float soft = fwidth(vRim.x) * .7; base = mix(base, vLine.rgb, vLine.a * min(1., uLight * 8.) * (1. - smoothstep(vMark.y - soft, vMark.y + soft, vRim.x)) * smoothstep(.02 + .3 * vRise, .2 + .5 * vRise, n.z)); }
  // on: how much of the light has come. bare: not a place for words, which keeps the color it has in 2D whatever it is made of.
  float on = uLight * vRise, bare = 1. - vRim.y;
  vec3 key = normalize(uKey), eye = uEye.w > .5 ? normalize(uEye.xyz - vP) : uEye.xyz;
  float d = dot(n, key) / key.z, lit = uWall.x + (1. - uWall.x) * clamp((d + .35) / 1.35, 0., 1.08), rim = pow(1. - max(0., dot(now, eye)), 4.) * bare;
  lit *= mix(uFoot, 1., smoothstep(0., .6, vUp + max(0., n.z)));
  if (vMade < .5 && n.z > .98) lit = mix(uPocket, 1., step(.99, vUp));
  // Shade is never gray: it leans to the color of the sky.
  vec3 color = base * mix(vec3(1.), lit * mix(vec3(.88, .96, 1.14), vec3(1.), min(1., lit)), on);
  // Round a drum the shade comes on slowly: its own shadow would end in a line down its front.
  float shaded = 1. - getShadowMask();
  // And the light only grazes the front of what stands, where every little step would lay a shadow over all that is under it.
  if (vBent > .5) shaded = mix(vBent > 1.5 ? .75 : shaded * .25, shaded, smoothstep(.1, .6, dot(now, key)));
  float dim = shaded * uShadow * uLight * mix(.35, 1., smoothstep(.2, .9, n.z));
  color = mix(color, color * uShade, dim);
  float seen = vColor.a, shine = pow(max(0., dot(now, normalize(key + eye))), 60.) * bare * (1. - dim);
  if (vMade < 1.5) color += (base * rim * .22 + (base * .5 + .1) * shine * .5 * uRim.x) * on;
  else {
    // A flat face without words is a very shallow dish, or all of it would mirror one point of the room.
    vec3 bent = normalize(now + vec3((vAt.x - .5) * .5, (.5 - vAt.y) * .5, 0.) * smoothstep(.97, 1., n.z)), env = studio(reflect(-eye, bent)); float fresnel = pow(1. - max(0., dot(bent, eye)), 4.) * bare;
    if (vMade < 2.5) color += (env * (.045 + .5 * fresnel) + shine * .8) * bare * on;
    else if (vMade < 3.5) { color = mix(color, color * .72 + env * (.14 + .7 * fresnel) + shine, on * bare); seen = mix(seen, mix(.88, clamp(.44 + fresnel * 1.5 + shine, 0., .96), bare), on); }
    else if (vMade < 4.5) { float most = max(.05, max(base.r, max(base.g, base.b))); color = mix(color, mix(vec3(1.), base / most, .8) * (.3 + .7 * most) * (env * 1.05 + shine * 1.1 + .05), on * bare); }
    else { vec3 burn = base * (1. + .25 * bare); color = mix(color, mix(burn / max(1., max(burn.r, max(burn.g, burn.b))), vec3(1.), (.06 + .3 * rim) * bare), on); }
  }
  // The light from behind, on what the lamp does not reach.
  color += uRimColor * uBack * on * bare * (.2 + .8 * max(vLit, .3)) * pow(1. - max(0., dot(now, eye)), 2.5) * smoothstep(0., .9, dot(now.xy, normalize(vec2(-uKey3.x, 1.))));
  color = mix(color, vec3(1.), vMark.x * .1);
  if (vMade < 4.5) { LIT(color); }
  gl_FragColor = vec4(color, 1.);
  #include <colorspace_fragment>
  gl_FragColor = vec4(gl_FragColor.rgb, 1.) * seen;
}`,
};

/** Words and pictures: they swing with their note and bend round a drum, and the shadow counts for them as it does for the surface under them (SKIN, shaded). kind 3 is the whole flat note, gone as soon as its body is up; kind 4 the light round a lamp, which comes with it. */
export const STICKS = {
  vertex: (own: string) => own.slice(0, own.indexOf("uniform float uWords;")) + /* glsl */ `
uniform float uWords; uniform vec3 uRight, uTop; attribute vec4 box, uv4; attribute vec4 more; // more: z, item, cos, sin
attribute float kind; varying vec2 vUv; varying float vFade; flat varying float vKind;
void main() {
  vec4 where = placeAt(more.y), color = inkAt(more.y); float fade = kind == 0. ? uWords : kind == 3. ? 1. - smoothstep(.01, .09, where.w) : kind == 4. ? smoothstep(0., .5, where.w) : 1.;
  if (kind == 3.) color.a /= max(.004, itemAt(more.y, 1).a);
  if (!passes(color.a) || fade < .01) { gl_Position = NOWHERE; return; }
  // The canvas lets one see through a note, not through its words.
  if (kind == 0.) color.a /= max(.004, itemAt(more.y, 1).a);
  vec2 c = position.xy * box.zw; vec3 p, face = vec3(0., 0., 1.); vec4 on = noteAt(more.y, 6); vGraze = vec2(0., 1.);
  if (kind == 2.) { p = onItem(where, vec3(box.xy, more.x)) + uRight * c.x + uTop * c.y; p += toEye(p) * uLight * (box.z + 2.); }
  else {
    vec2 q = box.xy + vec2(c.x * more.z + c.y * more.w, -c.x * more.w + c.y * more.z); float z = more.x;
    if (gBody.w > 0. && kind == 0.) { float x = (dot(q, vec2(cos(gMore.x), -sin(gMore.x))) - gMore.y) / gBody.w; z *= sqrt(max(0., 1. - x * x)); face = vec3(cos(gMore.x) * x, -sin(gMore.x) * x, sqrt(max(0., 1. - x * x))); }
    p = onItem(where, vec3(q, z)) + vec3(0., 0., kind == 3. ? .004 : .05);
    if (kind == 0. && gBody.x > 0.) p += toEye(p) * (gBody.w > 0. ? 1.6 : .8) * min(1., where.w);
    face = swung(face, upright(where.w));
    if (gBody.x > 0. && on.z >= 0.) { float by = smoothstep(.1, .6, dot(face, normalize(uKey3))); vGraze = gBody.w > 0. ? vec2(.75 - .75 * by, by) : vec2(0., mix(.25, 1., by)); }
  }
  vUv = uv4.xy + vec2(position.x + .5, .5 - position.y) * uv4.zw; vFade = fade * color.a; vKind = kind == 3. ? 1. : kind;
  LIT_V(more.y, p);
  // Words with no fill that stand are read against the floor behind them.
  vec3 eye = toEye(p); shadowAt(on.z < 0. && on.x < 0. ? p - eye * p.z / max(eye.z, .1) : p + normalize(uKey3) * 6. * step(19.9, gMore.z), face);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,
  fragment: (own: string) => swap(own, "vKind == 1. ? texture2D(uFills, vUv) : texture2D(uWordSheet, vUv, -.5); if (c.a < .004) discard; LIT_WORDS(c);",
    `vKind == 1. || vKind == 4. ? texture2D(uFills, vUv) : texture2D(uWordSheet, vUv, -.5); if (c.a < .004) discard;
  if (vKind < 3.5) { LIT_WORDS(c); }`),
};

/** Edges are for a drawn look and for the exact parts; a body has its own. The border's strips are the border of a flat note: as high as its body's top, which has a little of its height even then and would hide their inner half. */
export const LINES = {
  edges: (own: string) => swap(own, "seen = mix(uLight, 1., chosen);", "seen = mix(uLight, 1., chosen); if (noteAt(item, 9).z > .5 && chosen < .5) seen *= uDrawn;"),
  border: (own: string) => swap(swap(own, "border.a * color.a);", "border.a * color.a * (noteAt(out4.w, 9).z > .5 ? 1. - uLight : 1.));"), "border.a < .004 ||", "border.a < .004 || noteAt(out4.w, 9).z > 9.5 ||").replace("attribute vec3 a, b;", () => `${THIN}uniform float uUnit; attribute vec3 a, b;`).replace("more = itemAt(out4.w, 4);", () => "more = itemAt(out4.w, 4) * THIN(out4.w);")
    .replace("p = onItem(placeAt(out4.w), p);", () => "vec4 at = placeAt(out4.w); if (gBody.x <= 0.) p.z = max(p.z, gBody.z); p = onItem(at, p);"),
};
