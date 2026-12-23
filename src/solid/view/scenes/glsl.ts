/**
 * What changes in a presentation's shaders when its camera is free (../solid-scenes.ts): a note's words and picture on the
 * side that is looked at, one color for the light, and a space round the slate. Text put into the stage's and the bodies'
 * own (../stage/glsl.ts, ../bodies/glsl.ts), so that a talk with none of it runs what it always ran.
 */
/** As the stage's own, which this file is apart from. */
function swap(text: string, from: string, to: string): string {
  if (!text.includes(from)) throw new Error(`The scene's shader does not fit the stage's: ${from}`);
  return text.replace(from, () => to);
}
const swaps = (text: string, all: ReadonlyArray<readonly [string, string]>) => all.reduce((now, [from, to]) => swap(now, from, to), text);

const ROUND = /* glsl */ `uniform float uSeen, uSpace, uPaper, uThrough; uniform vec3 uSpaceTop, uSpaceLow;
`;
/** Every vertex shader of the stage. From level on down there is no floor, nor the dark that lies on it. */
export const everyVertex = (own: string) => {
  const text = swaps(own, [
    ["uniform sampler2D uNotes, uLinks;", `${ROUND}uniform sampler2D uNotes, uLinks;`],
    // From below, what holds others is see-through: they are behind it.
    ["max(1., noteAt(n, 3).z)); return ink; }", "max(1., noteAt(n, 3).z)); if (noteAt(n, 5).w > .5) ink.a *= uThrough; return ink; }"],
    // Its own words are then on what is behind it too.
    ["is * dim, (1. - e) * uRoom); }", "is * dim, (1. - e) * uRoom); if (uThrough < 1. && noteAt(under, 5).w > .5) vOnto = vec4(is, pow(mix(pow(shine(uSpaceLow), .4545), pow(vOnto.y, .4545), uThrough), 2.2), 0., -1.); }"],
    ["level, step(0., noteAt(n, 9).z)", "level, (on.x > -.5 ? 1. : uSeen) * step(0., noteAt(n, 9).z)"],
  ]);
  // Words with nothing under them lie on the slate's ground in the pool of light, and on the space round it.
  return swap(text, "vOnto = vec4(is, is * mix(1., shine(mix(uFloorDim, uFloorPool, poolAt(vec3(p.xy, 0.)) * max(0., 1. - uSpread))), uRoom), 0., -1.);",
    "float pool = poolAt(vec3(p.xy, 0.)) * max(0., 1. - uSpread); vOnto = vec4(is, mix(is * mix(1., shine(mix(uFloorDim, uFloorPool, pool)), uRoom), mix(shine(uSpaceLow), is * mix(1., shine(uFloorPool), uRoom), pool * uPaper * uSeen), uSpace), 0., -1.);");
};

/** The surface: its back has the light and the colors of its front. vTurns: .25 where the back is the front turned over, .15 where only left for right, else the front seen through, as cut from paper; 1 more for a drawing in relief, whose front stays as it lies. Its walls go with the side that is looked at. */
export const surface = {
  vertex: (own: string) => swaps(own, [["void main() {", "flat varying float vTurns; varying float vSee;\nvoid main() {"], ["vRim = rim;", "vRim = rim; vTurns = noteAt(item, 6).w; vSee = dot(swung(vec3(0., 0., 1.), min(1., where.w)), toEye(p));"]]),
  fragment: (own: string) => swaps(own, [
    ["void main() {\n  vec3 n = normalize(vN), now = normalize(vNow), base = vColor.rgb;", /* glsl */ `flat varying float vTurns; varying float vSee; uniform float uFace; uniform vec3 uTint;
vec4 paint(vec2 at) { return texture2D(uFills, vUv.xy + at * vUv.zw); }
void main() {
  vec3 n = normalize(vN), now = normalize(vNow), base = vColor.rgb; float back = smoothstep(.02, .3, -n.z);
  if (n.z < 0.) n.yz = -n.yz;`],
    ["vec4 t = texture2D(uFills, vUv.xy + clamp(vAt, 0., 1.) * vUv.zw);", /* glsl */ `vec2 at = clamp(vAt, 0., 1.); vec4 t = paint(at);
    float turns = fract(vTurns), over = smoothstep(.02, -.02, vSee), both = step(.2, turns);
    if (turns > .1) { vec2 far = vec2(1. - at.x, at.y); t = mix(mix(t, paint(1. - at), vTurns < 1. ? both * uFace : 0.), mix(paint(far), paint(1. - far), both * (1. - uFace)), over); }`],
    ["if (vMade < .5 && n.z > .98)", "if (vMade < .5 && n.z > .98 && back < .5)"],
    ["float shaded = 1. - getShadowMask();", "float shaded = (1. - getShadowMask()) * (1. - back);"],
    ["color = mix(color, color * uShade, dim);", "color = mix(color, color * uShade, dim);\n  // The color of the light is on edges and sides: a face turned to the reader keeps its own.\n  color *= mix(vec3(1.), uTint, on * bare * (1. - smoothstep(.9, 1., n.z)));"],
  ]),
};

/** Words and lying pictures: one of each, on the side that is looked at, the right way round and the right way up. */
export const words = (own: string) => swaps(own, [
  ["void main() {", "attribute vec2 mid; uniform float uFace;\nvoid main() {\n  bool back = false;"],
  ["if (kind == 3.) color.a /=", "if (kind == 0. && uThrough < 1. && noteAt(more.y, 5).w > .5) color.a = min(.99, color.a / uThrough);\n  if (kind == 3.) color.a /="],
  ["vec2 q = box.xy + vec2(c.x * more.z + c.y * more.w, -c.x * more.w + c.y * more.z); float z = more.x;", /* glsl */ `vec2 right = vec2(more.z, -more.w), over = vec2(more.w, more.z), from = box.xy - mid + right * c.x + over * c.y, up = vec2(sin(gMore.x), cos(gMore.x)); float z = more.x;
    bool drum = gBody.w > 0.; vec3 front = swung(drum ? vec3(-up * cos(gBody.x), sin(gBody.x)) : vec3(0., 0., 1.), min(1., where.w));
    float see = dot(front, toEye(onItem(where, vec3(mid, 0.)))); back = see < 0. && kind < 1.5;
    float around = kind > 1.5 ? 1. : (back ? 1. - uFace : uFace) > .5 ? -1. : 1.;
    vec2 q = mid + right * dot(from, right) * (back ? -around : around) + over * dot(from, over) * around;
    // While all of them turn round they are gone for a moment, and on a drum as it shows its side.
    if (kind < 1.5) fade *= smoothstep(.1, .7, abs(2. * uFace - 1.)) * (drum ? smoothstep(.0, .2, abs(see)) : 1.);
    if (fade < .01) { gl_Position = NOWHERE; return; }
    if (back) z = 0.;`],
  ["z *= sqrt(max(0., 1. - x * x));", "float deep = sqrt(max(0., 1. - x * x)); z *= deep; if (back) { z = -more.x * deep; q += up * gBody.w * cos(gBody.x) * (1. + deep); }"],
  // No shadow is on a back (surface, above).
  ["LIT_V(more.y, p);", "LIT_V(more.y, p); if (back) vGraze = vec2(0.);"],
  ["+ vec3(0., 0., kind == 3. ? .004 : .05);", "+ (back ? front * -.05 : vec3(0., 0., kind == 3. ? .004 : .05));"],
]);

/** The floor: with a space round it, the slate's own ground where the light falls, and nothing past that. */
export const floor = (own: string) => swaps(own, [
  ["uniform vec3 uShade, uFloorDim", `${ROUND}uniform vec3 uShade, uFloorDim`],
  ["gl_FragColor = vec4(max(vec3(0.), uGround * (k - 1. + a) + grain * a), a);", /* glsl */ `gl_FragColor = vec4(max(vec3(0.), uGround * (k - 1. + a) + grain * a), a);
  float there = poolAt(vec3(vOn.xy, 0.)) * max(0., 1. - uSpread) * uPaper; vec3 dark = pow(mix(vec3(1.), uShade, shade), vec3(1. / 2.2));
  vec3 paper = min(vec3(1.), uGround * pow(mix(vec3(1.), uFloorPool, uRoom), vec3(1. / 2.2)));
  gl_FragColor = mix(gl_FragColor, vec4(paper * there * dark + grain * there, 1. - (1. - there) * min(dark.r, min(dark.g, dark.b))), uSpace) * uSeen;`],
]);

/** The space: from one color under the horizon to another overhead, turning a little with the camera. */
export const SPACE = {
  vertex: /* glsl */ `varying float vHigh; uniform float uHigh; void main() { vHigh = position.y + .5 + uHigh; gl_Position = vec4(position.xy * 2., .99999, 1.); }`,
  fragment: /* glsl */ `precision highp float; ${ROUND}varying float vHigh;
void main() {
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  gl_FragColor = vec4(pow(mix(uSpaceLow, uSpaceTop, smoothstep(0., 1., vHigh)), vec3(1. / 2.2)) + grain, 1.) * uSpace;
}`,
};

/** What is see-through hides what is behind it (its nearest faces only are drawn), but from below what holds others does not. */
export const depth = (own: string) => swaps(surface.vertex(own), [["if (!passes(color.a))", "if (!passes(color.a) || (uThrough < 1. && noteAt(item, 5).w > .5))"]]);
