/**
 * A secondary press belongs to the context menu, never to a click or a drag: any button but the primary one (a
 * mouse's right or middle button, a pen's barrel button) and, on a Mac, a Control-press, which the browser reports
 * as button 0 with ctrlKey. Elsewhere Control-press is a primary press that adds to the selection.
 */
export const isSecondaryPress = (event: any): boolean =>
  event?.button > 0 || (!!event?.ctrlKey && /^Mac/.test(navigator.platform));
