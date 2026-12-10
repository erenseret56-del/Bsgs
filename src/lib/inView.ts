/**
 * Shared, transform-independent "is in view" watcher.
 *
 * IntersectionObserver measures elements *after* CSS transforms, so an element
 * that slides while animating can flip in/out of view and flicker near the
 * screen edge. This watcher uses layout positions (offsetTop/offsetHeight),
 * which ignore transforms, and runs one rAF-throttled scroll listener for all
 * watched elements.
 */

