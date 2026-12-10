import Image from "next/image";
import { ImageIcon, type LucideIcon } from "lucide-react";
import { SlideUp } from "./SlideUp";
import type { ImageSource } from "@/lib/site";

type ImageSlotProps = {
  /** Path to a real image. When null/undefined, a placeholder is shown. */
  src?: ImageSource;
  alt: string;
  /** Short label shown on the placeholder, e.g. "Campus Photograph". */
  label: string;
  icon?: LucideIcon;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Use the darker navy treatment for placeholders. */
  tone?: "light" | "dark";
  /** Hide placeholder text on small screens (for narrow frames). */
  compact?: boolean;
  /** Stagger (ms) for the slide-up entrance — set from the item's layout position. */
  delay?: number;
  /** Set false when a parent controls the entrance animation. */
  animate?: boolean;
  /** Load immediately instead of lazily (for images near the top of the page). */
  eager?: boolean;
};

/**
 * Renders an optimised image when `src` is provided; otherwise an elegant,
 * clearly identifiable placeholder. The parent controls size via `className`
 * (e.g. an aspect-ratio utility). Every slot slides up into view on scroll.
 */
export function ImageSlot({
  src,
  alt,
  label,
  icon: Icon = ImageIcon,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  tone = "light",
  compact = false,
  delay = 0,
  animate = true,
  eager = false,
}: ImageSlotProps) {
  const dark = tone === "dark";
  const Frame = animate ? SlideUp : "div";

  return (
    <Frame {...(animate ? { delay } : {})} className={`relative overflow-hidden ${className}`}>
      <div className="slide-inner absolute inset-0">
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            preload={preload}
            quality={80}
            loading={eager || preload ? "eager" : "lazy"}
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={`Image placeholder: ${label}`}
            className={`${dark ? "bg-navy-light" : "placeholder-pattern"} flex h-full w-full items-center justify-center rounded-[inherit]`}
          >
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-3 rounded-[inherit] border ${
                dark ? "border-white/10" : "border-navy/10"
              }`}
            />
            <div className="flex flex-col items-center gap-3 px-6 text-center">
              <span
                className={`flex size-12 items-center justify-center rounded-full ${
                  dark ? "bg-white/10 text-gold" : "bg-white text-gold shadow-sm"
                }`}
              >
                <Icon className="size-5" strokeWidth={1.6} aria-hidden />
              </span>
              <span
                className={`font-serif text-lg font-semibold ${compact ? "hidden sm:block" : ""} ${
                  dark ? "text-white" : "text-navy"
                }`}
              >
                {label}
              </span>
              <span
                className={`text-[11px] font-medium tracking-[0.18em] uppercase ${compact ? "hidden sm:block" : ""} ${
                  dark ? "text-white/50" : "text-navy/45"
                }`}
              >
                Photograph coming soon
              </span>
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}
