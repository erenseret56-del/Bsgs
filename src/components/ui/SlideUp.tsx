"use client";

import { watchInView } from "@/lib/inView";
import { onImagesReady } from "@/lib/imagesReady";
import { useEffect, useRef, type ReactNode } from "react";

type SlideUpProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms, usually derived from the item's position in its layout. */
  delay?: number;
};

/**
 * Image entrance: the frame rises from below while the picture is unveiled
 * bottom-to-top and settles from a slight zoom. Waits for the photo to be
 * fully loaded, and replays every time it scrolls back into view.
 */
export function SlideUp({ children, className = "", delay = 0 }: SlideUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("slide-up");
    // Play only when in view AND the photo is fully loaded/decoded, so it
    // never slides in blurry. Toggles so it rolls back and replays on return.
    let inView = false;
    let ready = false;
    const apply = () => el.classList.toggle("is-visible", inView && ready);
    const stopReady = onImagesReady(el, () => {
      ready = true;
      apply();
    });
    const stopWatch = watchInView(
      el,
      (v) => {
        inView = v;
        apply();
      },
      60,
    );
    return () => {
      stopReady();
      stopWatch();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{ "--slide-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
