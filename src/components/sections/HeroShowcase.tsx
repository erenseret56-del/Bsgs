"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { watchInView } from "@/lib/inView";
import { onImagesReady } from "@/lib/imagesReady";

type HeroShowcaseProps = {
  panorama: ReactNode;
  leftCard: ReactNode;
  leftCaption: string;
  rightCard: ReactNode;
  rightCaption: string;
};

const values = [
  { icon: HeartHandshake, label: "Strong Values" },
  { icon: Lightbulb, label: "Curiosity" },
  { icon: ShieldCheck, label: "Care" },
];

/**
 * Panorama + postcards hero showcase.
 * Entrance (replays whenever it scrolls back into view):
 *  1. panorama opens from the centre outward while the photo settles from a zoom
 *  2. postcards drop in and tilt into place
 *  3. navy values card rises in
 * While scrolling: panorama slowly zooms out, postcards drift at different speeds.
 */
export function HeroShowcase({
  panorama,
  leftCard,
  leftCaption,
  rightCard,
  rightCaption,
}: HeroShowcaseProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("show-armed");

    // Open only when in view AND all three photos are loaded (no blurry frames).
    let inView = false;
    let ready = false;
    const apply = () => el.classList.toggle("is-open", inView && ready);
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
      80,
    );

    // Scroll progress --p: -0.5 (stage below viewport) → 0.5 (stage above).
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height))) - 0.5;
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    if (!reduce) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      stopReady();
      stopWatch();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="show-stage relative mx-auto mt-14 max-w-6xl pb-16 sm:mt-16 sm:pb-24">
      {/* Panorama (drop-shadow on the wrapper follows the curtain clip) */}
      <div className="drop-shadow-[0_28px_36px_rgb(16_44_84/0.22)]">
        <div className="show-pano relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem]">
          <div className="show-pano-inner relative aspect-[4/3] sm:aspect-[21/9]">
            {panorama}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/5 to-transparent"
            />
          </div>
          <span className="absolute top-4 left-4 rounded-full bg-white/85 px-4 py-1.5 text-[10px] font-semibold tracking-[0.25em] text-navy uppercase backdrop-blur sm:top-6 sm:left-6 sm:text-[11px]">
            Our Campus
          </span>
        </div>
      </div>

      {/* Postcards: side by side under the panorama on phones, hanging off its corners on larger screens */}
      <div className="relative z-10 -mt-12 flex justify-between px-1 sm:static sm:mt-0 sm:block sm:px-0">
