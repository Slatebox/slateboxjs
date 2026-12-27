/**
 * What a note is made of, drawn in the working view: a glaze, glass, metal or a lamp, lit by a painted room (no picture, no
 * file). Put into the view's own shaders (../scene.ts) by ../solid-surfaces.ts. A note that has no surface leaves by the
 * first line, with the numbers it had: it is the same to the last bit.
 */
/** One line of the view's shaders with something else in its place. A line that is not there says so at once: the view's shaders have changed. */
export function swap(text: string, from: string, to: string): string {
  if (!text.includes(from)) throw new Error(`Not in the view's shader: ${from}`);
  return text.replace(from, () => to);
}

/** The table of what each item is made of, three texels to one: its surface, how solid it is where it is glass, half its box; the box of its words; how that is turned, how high it is, before how many others it is. */
const TABLE = /* glsl */ `uniform sampler2D uMade;
vec4 madeAt(float n, int k) { int i = int(n + .5) * 3 + k; return texelFetch(uMade, ivec2(i % 1024, i / 1024), 0); }
`;
const INK = "#define inkAt(n) itemAt(n, 1)";
/** Of the shaders for glass: they draw what has a number here for how solid it is, and nothing else. */
export const glassOnly = (vertex: string): string => swap(vertex, INK, `${TABLE}vec4 glassInk(float n) { return vec4(itemAt(n, 1).rgb, madeAt(n, 0).y); }\n#define inkAt(n) glassInk(n)`);
const withTable = (vertex: string): string => (vertex.includes(TABLE) ? vertex : swap(vertex, INK, `${TABLE}${INK}`));

const VARYINGS = `flat varying vec4 vMade, vSaid; varying vec3 vPlace; varying vec4 vOnIt;`;
export const skinned = {
  vertex: (own: string) => swap(swap(withTable(own), "attribute vec4 way;", `${VARYINGS}\nattribute vec4 way;`), "LIT_V(item, p);", /* glsl */ `LIT_V(item, p);
  vMade = madeAt(item, 0); vSaid = madeAt(item, 1); vPlace = p;
  vec4 said = madeAt(item, 2); vec2 from = position.xy - vSaid.xy;
  // Where on its box it is, -1 to 1, and how far from the middle of its words, along them and across.
  vOnIt = vec4((position.xy - said.zw) / max(vMade.zw, vec2(1e-3)), dot(from, vec2(said.x, -said.y)), dot(from, vec2(said.y, said.x)));`),
  fragment: (own: string) => swap(swap(swap(own, "void main() {", /* glsl */ `uniform vec4 uEye; uniform float uWords; ${VARYINGS}
// A room to shine: a floor in shade, a dark skirting, a pale ceiling, a wide window over the left shoulder and a strip of light on the right.
float room(vec3 r) {
  float sky = mix(.1, .62, smoothstep(-.5, .9, r.z)) * (1. - .55 * smoothstep(.3, 0., abs(r.z - .06)));
  float a = r.x * .94 + r.y * .34, b = r.y * .94 - r.x * .34;
  float window = smoothstep(.42, .36, abs(a + .3)) * smoothstep(.5, .42, abs(b - .42)) * smoothstep(.02, .2, r.z) * (1. - .8 * smoothstep(.025, .015, abs(a + .27)));
  return sky + window * .95 + smoothstep(.09, .04, abs(a - .56)) * smoothstep(0., .2, r.z) * .6;
}
// Fine lines, as a brush leaves them.
float drawnBy(float y) { vec2 i = floor(y) + vec2(0., 1.), h = fract(sin(i * 12.9898) * 43758.5453); return mix(h.x, h.y, fract(y)) - .5; }
void main() {`), "LIT(color);", /* glsl */ `float seen = vColor.a;
  float across = n.z > .5 ? vOnIt.y * vMade.w : vPlace.z, coarse = fwidth(across);
  if (vMade.x > 1.5) {
    vec3 key = normalize(uKey), eye = uEye.w > .5 ? normalize(uEye.xyz - vPlace) : uEye.xyz, own = color;
    // What is flat is a very shallow dish: all of it would mirror one place of the room.
    vec3 bent = normalize(n + vec3(vOnIt.xy * .34, 0.) * smoothstep(.97, 1., n.z) + vec3(0., 0., (abs(vUp) - .45) * .7) * smoothstep(.03, 0., abs(n.z)));
    float env = room(reflect(-eye, bent)), away = pow(1. - max(0., dot(bent, eye)), 4.), shine = pow(max(0., dot(n, normalize(key + eye))), 70.) * (1. - dim);
    // It gets calm towards the words, over a long way: they are read as they are in 2D, and no patch is seen round them.
    float soft = 20. + 2.2 * vSaid.w, calm = vSaid.z > 0. ? smoothstep(1., 0., length(max(abs(vOnIt.zw) - vSaid.zw, 0.) / vec2(1.6 * soft, soft))) * uWords * top : 0.;
    float most = max(base.r, max(base.g, base.b)), least = min(base.r, min(base.g, base.b)), on = uLight;
    shine *= 1. - calm;
    if (vMade.x < 2.5) {
      // White can only be seen to shine beside something a little darker.
      env = mix(env, .5, calm);
      color = mix(own, own * (1. - .13 * least) * (1. + .5 * min(env - .42, 0.)) + vec3(max(env - .42, 0.) * .24 + env * .5 * away + shine * .7), on);
    }
    else if (vMade.x < 3.5) {
      // Glass is clear in its middle and gathers its color where it is thick: along its edges and down its sides. Clear glass is a little blue there.
      vec2 edge = smoothstep(.72, 1., abs(vOnIt.xy)); float thick = max(max(edge.x, edge.y) * .6 * up, (1. - up) * .75), drawn = smoothstep(.02, .16, distance(base, vColor.rgb));
      vec3 body = mix(mix(base, vec3(1.), .14), mix(base * .82, vec3(.46, .59, .68), .8 * least * least), thick);
      color = mix(own, mix(body + vec3(env * (.12 + .6 * away) * (1. - .7 * calm) + shine), own, max(.45 * calm, drawn)), on);
      seen *= mix(1., mix(clamp(mix(.44, .3, most * .5 + least * .5) + .36 * thick + away * .8 + env * .16 + shine, 0., .94), mix(.72, .86, drawn), max(calm, drawn)), on);
    }
    else if (vMade.x < 4.5) {
      // Its sides mirror a floor that is dark at the foot; what is flat was brushed.
      env += (1. - up) * step(abs(n.z), .5) * (.12 + .4 * smoothstep(0., 1., vUp));
      env = mix(env, .76, .8 * calm);
      env += (drawnBy(across * .6) * .16 * smoothstep(1.2, .3, coarse) + drawnBy(across * 1.9) * .12 * smoothstep(.5, .12, coarse)) * (n.z > .97 || abs(n.z) < .03 ? 1. : 0.) * (1. - .6 * calm);
      color = mix(own, mix(mix(vec3(1.), base / max(most, .04), .84) * (.34 + .66 * most) * (env * 1.12 + .1 + shine * 1.2), own, .5 * calm), on);
    }
    else color = mix(own, mix(base / max(most, .04) * mix(1., most, .4), vec3(1.), .1 + .3 * away + .16 * (1. - up) * (1. - abs(vUp))), on * (1. - .6 * calm));
    color = mix(color, vec3(1.), vMark.x * .1);
  }
  LIT(color);`), "vec4(gl_FragColor.rgb, 1.) * vColor.a;", "vec4(gl_FragColor.rgb, 1.) * seen;"),
};

/** A lamp casts no shadow, and has no dark round its foot; glass neither. */
export const lampless = (own: string): string => swap(withTable(own), "void main() {", "void main() {\n  float made = madeAt(item, 0).x; if (made > 2.5 && made != 4.) { gl_Position = vec4(2., 2., 2., 1.); return; }");

/** The light round a lamp's foot, on what it stands on: a short line of it at a time, and of what lies over each other only the brightest. out4: how far it reaches, and its item. */
export const HALO = {
  vertex: (border: string) => { const own = withTable(border); return own.slice(0, own.indexOf("attribute vec3 a, b;")) + /* glsl */ `
attribute vec3 a, b; attribute vec4 out4; flat varying vec4 vGlow; varying vec3 vBy;
void main() {
  vec4 color = inkAt(out4.w);
  color.a = max(color.a, madeAt(out4.w, 0).y);
  if (color.a < .004) { gl_Position = NOWHERE; return; }
  float most = max(color.r, max(color.g, color.b)), least = min(color.r, min(color.g, color.b)), size = distance(a.xy, b.xy), reach = out4.x; vec2 along = (b.xy - a.xy) / max(size, 1e-6);
  // White light would not be seen on a pale slate: that of a white lamp is warm.
  vGlow = vec4(mix(color.rgb / max(most, .04), vec3(1., .74, .36), smoothstep(.35, .9, least)), color.a);
  vBy = vec3(mix(-reach, size + reach, position.x), position.y * reach, size) / reach;
  gl_Position = projectionMatrix * viewMatrix * vec4(onItem(placeAt(out4.w), vec3(a.xy + (along * vBy.x + vec2(-along.y, along.x) * vBy.y) * reach, a.z)) + vec3(0., 0., .05), 1.);
}`; },
  fragment: /* glsl */ `uniform float uLight; flat varying vec4 vGlow; varying vec3 vBy;
void main() { float near = max(0., 1. - length(vec2(vBy.x - clamp(vBy.x, 0., vBy.z), vBy.y))); gl_FragColor = vec4(vGlow.rgb, 1.);
#include <colorspace_fragment>
gl_FragColor = vec4(gl_FragColor.rgb, 1.) * near * near * .7 * uLight * vGlow.a; }`,
};
