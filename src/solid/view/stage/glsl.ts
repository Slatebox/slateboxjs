/**
 * A presentation's own answers in the view's shaders (Answers in ../scene.ts), and what only a presentation draws. Every
 * number that differs from note to note while something moves is worked out here from where it was at the press, where it
 * goes, and the time since: nothing is sent to the graphics card during a move but a few uniforms.
 */
import type { Answers } from "../scene";

/** To a note: base, height, light (each: from, to, speed, start), their lengths and when a link's light wakes it, that length and how much of it is seen, its layer's move and whether it is a floor to others, what it stands on and how light its own color is, its fill, how it gets up (radians, about which line, how far up its place) and the drum its words bend round, its turn, that drum's middle, what it is made of and whether its border is as wide on the screen at any zoom. */
export const NOTE_TEXELS = 10;
/** To a line: its two notes and its heights over them, how far along the light is, how strong it glows, the rest, its dashes (length, gap, from, to), how far its ends follow a note that gets up, and how high it is on a slate that lies flat. */
export const LINE_TEXELS = 7;

const CURVE = /* glsl */ `
uniform float uT;
float along(vec4 k, float size) { float u = clamp((uT - k.w) / size, 0., 1.), w = 1. - u; return mix(k.x, k.y, u * u * u * (10. - 15. * u + 6. * u * u)) + k.z * u * w * w * w * (1. + 3. * u); }
`;
const POOL = /* glsl */ `
uniform vec4 uPool; uniform float uPoolOn, uRoom; uniform vec3 uDim, uKey3;
float poolAt(vec3 p) { p.xy -= uKey3.xy / uKey3.z * p.z; return uPoolOn * (1. - smoothstep(.12, 1., length((p.xy - uPool.xy) / uPool.zw))); }
`;

export const stageAnswers = (row: number): Answers => ({
  vertex: /* glsl */ `
uniform sampler2D uNotes, uLinks; uniform float uSpread, uBack, uDrawn; uniform vec3 uRimColor, uLineColor, uFloorDim, uFloorPool, uGround;
varying float vLit, vFloor; varying vec3 vAt3; varying vec4 vOnto; flat varying vec4 vDash; varying float vRun;
${CURVE}${POOL}
vec4 noteAt(float n, int k) { int i = int(n + .5) * ${NOTE_TEXELS} + k; return texelFetch(uNotes, ivec2(i % ${row}, i / ${row}), 0); }
vec4 linkAt(float n, int k) { int i = int(n + .5) * ${LINE_TEXELS} + k; return texelFetch(uLinks, ivec2(i % ${row}, i / ${row}), 0); }
// Where a note is now: its middle, its foot, and how much of its height it has.
vec4 standAt(float n) { vec4 size = noteAt(n, 3); return vec4(itemAt(n, 0).xy, along(noteAt(n, 0), size.x), along(noteAt(n, 1), size.y)) + vec4(noteAt(n, 5).xyz * uSpread, 0.); }
vec4 gBody = vec4(0.), gMore = vec4(0.);
// A thing that stands swings up about its own foot line, further with every bit of its height; with the little it has lying flat (LEAST in ../solid-bodies.ts) not at all, or the far end of a large picture is over what lies on it.
float upright(float w) { return clamp((w - .002) / .998, 0., 1.); }
vec3 swung(vec3 p, float k) {
  if (gBody.x <= 0.) return p;
  float t = gBody.x * k, c = cos(t), s = sin(t); vec2 up = vec2(sin(gMore.x), cos(gMore.x)); float y = dot(p.xy, up);
  return vec3(p.xy + up * (y * c - p.z * s - y), y * s + p.z * c);
}
// How high a line is over a note. While the slate lies flat it is where the canvas paints it: over some notes and under others.
float lineUp(vec4 at, float over, float flat0) { return mix(flat0, at.z + over * at.w, smoothstep(.004, .1, at.w)); }
// where: placeAt() of the same thing, which says how it stands.
vec3 standOn(vec4 where, vec3 p) {
  p.z *= where.w;
  if (gBody.x > 0.) { float k = upright(where.w); vec2 up = vec2(sin(gMore.x), cos(gMore.x)); p.xy -= up * gBody.y;
    // A drum, and what it takes along on its front (-): its drawing is of an upright one, so that is what gets up, not one that leans back.
    if (gBody.w != 0.) { float t = 1. / tan(gBody.x); p.z += k * t * (dot(p.xy, up) + p.z * t); }
    p = swung(p, k); p.xy += up * (gBody.y + gBody.z * k); }
  return p + where.xyz;
}
#define onItem(where, p) standOn(where, p)
vec4 placeAt(float n) {
  vec4 on = noteAt(n, 6);
  gBody = noteAt(n, 8); gMore = noteAt(n, 9);
  if (on.w < 1.5) return standAt(n);
  // The words on a line: between its two notes.
  vec4 over = noteAt(n, 0), a = standAt(on.x), b = standAt(on.y);
  return vec4(itemAt(n, 0).xy + mix(noteAt(on.x, 5).xy, noteAt(on.y, 5).xy, on.z) * uSpread, mix(lineUp(a, over.x, over.z), lineUp(b, over.y, over.z), on.z) + .02, 1.);
}
float lightOn(float n) { vec4 size = noteAt(n, 3), more = noteAt(n, 4); float is = along(noteAt(n, 2), size.z); return is + (1. - is) * along(vec4(0., 1., 0., size.w), more.x); }
vec4 inkAt(float n) { vec4 ink = itemAt(n, 1), k = noteAt(n, 4); ink.a *= along(vec4(k.y, k.z, 0., k.w), max(1., noteAt(n, 3).z)); return ink; }
vec4 fillAt(float n) { return noteAt(n, 7); }
// The dark at its foot lies on what is under it, and is gone when it is clear of that.
vec4 hemAt(float n, vec3 p) {
  vec4 where = standAt(n), on = noteAt(n, 6); float level = 0.;
  if (on.x > -.5) { vec4 under = standAt(on.x); level = under.z + on.y * under.w; }
  return vec4(p.xy + where.xy, level, step(0., noteAt(n, 9).z) * (1. - smoothstep(0., 48., where.z - level)) * (noteAt(n, 8).x > 0. ? 1. - smoothstep(0., .3, where.w) : 1.));
}
float exposure(float n, vec3 p) { return max(lightOn(n), noteAt(n, 5).w * max(poolAt(p), uSpread * .8)); }
vec3 exposed(vec3 c, float n, vec3 p) { return c * mix(vec3(1.), mix(uDim, vec3(1.), exposure(n, p)), uRoom); }
float shine(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
// How light a space of two colors is behind a place on the screen (../scenes/glsl.ts).
float skyAt(vec3 p, vec3 low, vec3 top, float high) { vec4 at = projectionMatrix * viewMatrix * vec4(p, 1.); return mix(shine(low), shine(top), smoothstep(0., 1., at.y / at.w * .5 + .5 + high)); }
// How light the floor is there now, 'is' with the light on, and how much of a space somebody chose is in its place.
vec2 floorAt(vec3 p, float is, float pool) { float now = is * mix(1., shine(mix(uFloorDim, uFloorPool, pool)), uRoom); return vec2(now, 0.); }
// What a note's words lie on: how light that is on the slate, now, and with the light gone; how far out of the light it is.
// A note with no color of its own has the note under it for that, or the floor (-1.: as it is now, and then the third is floorAt's second).
void wordsOn(float n, vec3 p) {
  vec4 on = noteAt(n, 6); vOnto = vec4(-1.);
  if (on.w > 1.5) return;
  float under = on.z < 0. ? on.x : n;
  if (under > -.5) { float is = noteAt(under, 6).z, dim = shine(uDim), e = exposure(under, p); vOnto = vec4(is, is * mix(1., mix(dim, 1., e), uRoom), is * dim, (1. - e) * uRoom); }
  else { float is = shine(pow(uGround, vec3(2.2))); vOnto = vec4(is, floorAt(p, is, poolAt(vec3(p.xy, 0.)) * max(0., 1. - uSpread)), -1.); }
}
#define litAt(c, n, p) exposed(c, n, p)
vec3 edgeAt(vec3 c, float n, vec3 p, vec2 way) {
  c = exposed(mix(c, uLineColor, uDrawn * uLight), n, p);
  // The light from behind, on the edges the lamp does not reach.
  return c + uRimColor * uBack * uLight * smoothstep(.1, 1., dot(way, normalize(vec2(-uKey3.x, 1.)))) * (.1 + .3 * max(lightOn(n), .35));
}
void endsOf(float n, inout vec4 from, inout vec4 to) {
  vec4 ends = linkAt(n, 0), more = linkAt(n, 3), up = linkAt(n, 5); float low = linkAt(n, 6).x;
  if (ends.x > -.5) { vec4 a = standAt(ends.x); from.xyz = vec3(noteAt(ends.x, 5).xy * uSpread + up.xy * min(1., a.w), lineUp(a, ends.z + more.y * uSpread, low)); from.w *= inkAt(ends.x).a; }
  if (ends.y > -.5) { vec4 b = standAt(ends.y); to.xyz = vec3(noteAt(ends.y, 5).xy * uSpread + up.zw * min(1., b.w), lineUp(b, ends.w + more.z * uSpread, low)); from.w *= inkAt(ends.y).a; }
}
#define LIT_V(n, p) vLit = lightOn(n); vFloor = noteAt(n, 5).w; vAt3 = p; wordsOn(n, p)
float linkLight(float n) { vec4 ends = linkAt(n, 0); return min(ends.x > -.5 ? lightOn(ends.x) : 1., ends.y > -.5 ? lightOn(ends.y) : 1.); }
#define LINE_LIT(n, t, p) { vec4 run = linkAt(n, 1), glow = linkAt(n, 2), more = linkAt(n, 3); vLit = linkLight(n); vAt3 = vec3(more.x < 0. ? 1. - t : t, along(run, abs(more.x)), along(glow, max(1., abs(more.w)))); vFloor = more.w < 0. ? 1. : 0.; vDash = linkAt(n, 4); vRun = at.z * to.w + frame.z; vOnto = vec4(0., floorAt(p, 0., 0.), 0.); }
`,
  fragment: /* glsl */ `
precision highp float;
uniform vec3 uFire; uniform float uWordLight, uAdded, uSpread; varying float vLit, vFloor; varying vec3 vAt3; varying vec4 vOnto; flat varying vec4 vDash; varying float vRun;
${POOL}
float shine(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
vec3 roomOn(vec3 dim) { return mix(vec3(1.), mix(dim, vec3(1.), max(vLit, vFloor * max(poolAt(vAt3), uSpread * .8))), uRoom); }
#define LIT(c) c *= roomOn(uDim)
// A color no lighter than 'low' and, as much as it is to be pale, no darker than 'high'.
vec3 readable(vec3 is, float low, float high, float pale) {
  float now = shine(is);
  return mix(is * min(1., max(0., low) / max(now, .0001)), mix(is, vec3(1.), clamp((high - now) / (1.0001 - now), 0., 1.)), pale);
}
// Pale words on a dark note stay further out of the dark than the note does. And whatever the light does to a note, its words
// can be read as well as they were, up to 4.5 to 1 (4.85 by a plain 2.2, which makes near black darker than a screen does): dark words go darker, or, where black is not dark enough, turn pale with the light.
// In a space somebody chose they reach that whatever they had on the slate, and what is behind them alone says whether pale or dark (white and black are as good at .2291).
// Between the two they are neither, so the change is short: one of them always reaches it.
// 'shade': what is left of the lamp there, for what they lie on may be in the shadow of a thing above it. They are not shaded themselves.
void lightWords(inout vec4 c, bool picture, vec3 shade) {
  vec3 was = pow(c.rgb / max(c.a, .01), vec3(2.2)), is = was * roomOn(mix(uDim, vec3(1.), picture ? 0. : uWordLight * smoothstep(.2, .9, dot(c.rgb, vec3(.3, .6, .1)) / max(c.a, .01))));
  if (!picture && vOnto.x > -.5) {
    float own = shine(was), on = vOnto.y * shine(shade) + .05, chosen = vOnto.w < 0. ? vOnto.z : 0., least = min(4.85, (max(own, vOnto.x) + .05) / (min(own, vOnto.x) + .05));
    float gone = vOnto.w < 0. ? 1. - smoothstep(.0465, .048, on / least) : (vOnto.z + .05) / least < .05 ? smoothstep(.35, .8, vOnto.w) : 0.;
    if (own > vOnto.x) gone = 1.;
    gone = mix(gone, step(on, .2291), chosen); least = mix(least, 5.1, chosen);
    is = readable(is, on / least - .05, least * on - .05, gone);
  }
  c.rgb = pow(is, vec3(1. / 2.2)) * c.a;
}
#define LIT_WORDS(c) lightWords(c, vKind == 1., mix(vec3(1.), uShade, (vGraze.x + vGraze.y * (1. - getShadowMask())) * uFloor))
// How far the light has come along a line: vAt3 is the place on the line, the front of the light and its strength.
float runAt() { float ahead = vAt3.y * 1.14 - vAt3.x; return smoothstep(0., .14, ahead) * vAt3.z; }
// A line on a space somebody chose is seen at 3 to 1 or better, also one that is half see-through: a little more is asked for, so that a thin one has it too, and no more than that, for it
// may run over a pale note as well. It gets paler or darker the way it differs already, unless white or black is not enough that way.
float through(float to, float a) { return pow(clamp((pow(max(to, 0.), .4545) - (1. - a) * pow(vOnto.y, .4545)) / a, 0., 1.), 2.2); }
vec3 onSpace(vec3 c, vec4 own) {
  float on = vOnto.y + .05, a = max(own.a, .1), pale = shine(own.rgb) > vOnto.y ? step(on * 3.6, 1.05) : 1. - step(.18, on);
  return mix(c, readable(c, through(on / 3.6 - .05, a), through(on * 3.6 - .05, a), pale), vOnto.z);
}
// A dotted line is a row of round dots: its dash is no length at all.
#define LIT_LINE(c) { if (vDash.x > 0. && vRun > vDash.z && vRun < vDash.w) { float all = vDash.x + vDash.y, u = mod(vRun - vDash.z, all), r = vDash.y * .2; if (vDash.x > .2 ? u > vDash.x : length(vec2(min(u, all - u), vAcross * r)) > r) discard; } float run = runAt(); c *= mix(vec3(1.), mix(uDim, vec3(1.), max(vLit, run)), uRoom); c = mix(c, uFire + vec3(.2, .16, .06) * uAdded, run * (1. - vFloor)); if (vOnto.z > 0.) c = onSpace(c, vColor); }
`,
});

/** Part of a shader put in another's place. The two are written together, and a test makes sure that they still fit. */
export function swap(text: string, from: string, to: string): string {
  if (!text.includes(from)) throw new Error(`The stage's shader does not fit the view's: ${from}`);
  return text.replace(from, () => to);
}

/** The dark at a foot goes on under a note that floats, as dark as at its outline: the note's own underside, laid on what is below it. With the hem's own fragment shader. */
export const stageUnder = (hem: string) => swap(hem, "attribute vec4 hem;", "\0").split("\0")[0] + /* glsl */ `
attribute vec4 way; attribute float item; varying vec2 vDark;
void main() {
  vec4 color = inkAt(item), at = hemAt(item, position);
  if (color.a < .004 || way.z > -.5 || standAt(item).z - at.z < .3) { gl_Position = NOWHERE; return; }
  vDark = vec2(1., color.a * at.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(at.xy, at.z + .04, 1.);
}`;
/** Words know the shadow that falls on them: the view's own shaders with the floor's way to look it up (SHADOW in ../scene.ts), which `LIT_WORDS` asks. vGraze: how dark it is there without one, and how much one counts (../bodies/glsl.ts, STICKS). It comes before their own text, which the bodies put theirs in the place of. */
export const STAGE_WORDS = {
  vertex: (own: string, shadow: string) => swap(swap(own, "uniform float uWords;", `${shadow}\nvarying vec2 vGraze; uniform float uWords;`), "LIT_V(more.y, p);", "LIT_V(more.y, p); vGraze = vec2(0., 1.); shadowAt(p, vec3(0., 0., 1.));"),
  fragment: (own: string, shadow: string) => swap(own, "uniform sampler2D uWordSheet", `${shadow}\nvarying vec2 vGraze; uniform vec3 uShade; uniform float uFloor;\nuniform sampler2D uWordSheet`),
};

export const STAGE_FLOOR = {
  /** After the floor's own vertex shader has its place `p`. */
  vertex: (own: string) => swap(swap(own, "void main() {", "varying vec3 vOn;\nvoid main() {"), "gl_Position", "vOn = p.xyz; gl_Position"),
  /**
   * The floor is the page behind the canvas: what is drawn here is only how much darker or lighter it is. Darker is black
   * laid over it; a color it keeps more of, and all light above its own, is added.
   */
  fragment: (own: string) => swap(own.slice(0, own.lastIndexOf("void main()")), "uniform vec3 uShade;", "uniform vec3 uShade, uFloorDim, uFloorPool, uGround; varying vec3 vOn;") + /* glsl */ `
void main() {
  float shade = (1. - getShadowMask()) * uFloor;
  vec3 k = mix(vec3(1.), mix(uFloorDim, uFloorPool, poolAt(vec3(vOn.xy, 0.)) * max(0., 1. - uSpread)), uRoom) * mix(vec3(1.), uShade, shade);
  k = pow(max(k, 0.), vec3(1. / 2.2));
  float a = clamp(1. - min(k.r, min(k.g, k.b)), 0., 1.);
  // A little noise, or a wide soft pool shows its steps.
  float grain = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255. * step(.002, uRoom);
  gl_FragColor = vec4(max(vec3(0.), uGround * (k - 1. + a) + grain * a), a);
}`,
};

/** The light round a link: the line's own strip, seven times as wide, soft at both sides and both ends. It lies on what the line runs over and turns to the reader where the line is steep. */
export const GLOW = {
  vertex: (line: string) => ([
    ["if (!passes(from.w))", "if (from.w < .01 || linkAt(end.y, 2).x + linkAt(end.y, 2).y < .001)"],
    ["p += way * frame.z + side * frame.w;", "float steep = smoothstep(.12, .4, abs(way.z)); side = normalize(mix(vec3(-frame.y, frame.x, 0.), side, steep)); p += side * frame.w * uWide + eye * mix(.6, 3., steep);"],
    ["p += eye * uLight *", "// "],
    ["uniform float uUnit;", "uniform float uUnit, uWide;"],
    ["vAcross = end.x == 0. ? sign(frame.w) : 0.;", "vAcross = sign(frame.w);"],
  ] as const).reduce((text, [from, to]) => swap(text, from, to), line),
  fragment: /* glsl */ `
uniform float uGlow; varying vec4 vColor; varying float vAcross;
void main() {
  float run = runAt(), t = vAt3.x, side = max(0., 1. - abs(vAcross)), ahead = vAt3.y * 1.14 - t;
  // Brightest where the light is now, while it runs.
  float head = exp(-pow((ahead - .07) / .09, 2.)) * smoothstep(0., .1, vAt3.y) * (1. - smoothstep(.85, 1., vAt3.y));
  float x = 1. - side, soft = exp(-6. * x * x) * smoothstep(0., .5, side), ends = smoothstep(0., .14, t) * smoothstep(1., .88, t);
  float a = (run * .8 + head * 1.2 * vAt3.z) * soft * soft * ends * uGlow;
  if (a < .0004) discard;
  // Light is added before the screen's own curve, so its thin edge is paler than its middle.
  gl_FragColor = vec4(mix(uFire, vColor.rgb, vFloor) * a, 1.);
  #include <colorspace_fragment>
  gl_FragColor.a = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)) * (1. - uAdded);
}`,
};
