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

