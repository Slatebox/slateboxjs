/**
 * What a browser that draws in software remarks when a TEST reads a picture back from the canvas: that the read had to wait
 * for the drawing. It is about speed, comes from the graphics driver through Chromium, and is no fault of what is drawn.
 * GitHub's machines say it, ours with a graphics card do not. Everything else that is said of WebGL and shaders still fails a test.
 */
export const GRAPHICS_REMARK = /^\[\.WebGL-0x[0-9a-f]+\]GL Driver Message \(OpenGL, Performance, GL_CLOSE_PATH_NV, High\): GPU stall due to ReadPixels( \(this message will no longer repeat\))?$/;
