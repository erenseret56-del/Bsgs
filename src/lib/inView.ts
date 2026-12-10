/**
 * Shared, transform-independent "is in view" watcher.
 *
 * IntersectionObserver measures elements *after* CSS transforms, so an element
 * that slides while animating can flip in/out of view and flicker near the
 * screen edge. This watcher uses layout positions (offsetTop/offsetHeight),
 * which ignore transforms, and runs one rAF-throttled scroll listener for all
 * watched elements.
 */

type Item = {
  el: HTMLElement;
  cb: (inView: boolean) => void;
  /** Pixels the element must be inside the bottom edge before it counts. */
  bottomOffset: number;
  state?: boolean;
};

const items = new Set<Item>();
let frame = 0;

function pageTop(el: HTMLElement) {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

function check() {
  frame = 0;
  const vh = window.innerHeight;
  const sy = window.scrollY;
  for (const it of items) {
    const top = pageTop(it.el) - sy;
    const bottom = top + it.el.offsetHeight;
    const inView = top < vh - it.bottomOffset && bottom > 0;
    if (inView !== it.state) {
      it.state = inView;
      it.cb(inView);
    }
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(check);
}

export function watchInView(
  el: HTMLElement,
  cb: (inView: boolean) => void,
  bottomOffset = 40,
) {
  const item: Item = { el, cb, bottomOffset };
  items.add(item);
  if (items.size === 1) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  schedule();

  return () => {
    items.delete(item);
    if (items.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
