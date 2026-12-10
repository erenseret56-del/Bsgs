/**
 * Calls `cb` once every <img> inside `el` has loaded *and* been decoded,
 * so an entrance animation never shows a half-loaded or blurry picture.
 * Returns a cancel function.
 */
export function onImagesReady(el: HTMLElement, cb: () => void) {
  let cancelled = false;
  const imgs = Array.from(el.querySelectorAll("img"));

