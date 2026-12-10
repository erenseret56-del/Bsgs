/**
 * Calls `cb` once every <img> inside `el` has loaded *and* been decoded,
 * so an entrance animation never shows a half-loaded or blurry picture.
 * Returns a cancel function.
 */
export function onImagesReady(el: HTMLElement, cb: () => void) {
  let cancelled = false;
  const imgs = Array.from(el.querySelectorAll("img"));

  const ready = (img: HTMLImageElement) =>
    new Promise<void>((resolve) => {
      const decode = () => img.decode().catch(() => undefined).then(() => resolve());
      if (img.complete && img.naturalWidth > 0) decode();
      else {
        img.addEventListener("load", decode, { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      }
    });

  Promise.all(imgs.map(ready)).then(() => {
    if (!cancelled) cb();
  });

  return () => {
    cancelled = true;
  };
}
