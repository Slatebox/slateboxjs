const DRAWS = ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"] as const;

/**
 * For a test that counts what hundreds of frames send to the graphics card, and looks at none of them. A page hands 400 frames
 * over in a second; without a graphics card drawing them takes minutes, which go on after the test and keep the next page from
 * opening. There, one call to draw in 17 is carried out (a prime, so it is not the same part of each frame); everything else
 * the test counts is still sent with every frame. With a graphics card nothing changes. The function that comes back waits
 * until the card is done.
 */
export const spare = (gl: WebGL2RenderingContext): (() => void) => {
  const named = gl.getParameter(gl.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER);
  if (/swiftshader|llvmpipe|software/i.test(named)) {
    let calls = 0;
    for (const name of DRAWS) { const own = (gl[name] as (...args: unknown[]) => void).bind(gl); (gl as any)[name] = (...args: unknown[]) => { if (calls++ % 17 === 0) own(...args); }; }
  }
  return () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
};
