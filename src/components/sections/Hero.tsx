import { ArrowRight, Building2, Presentation, Users } from "lucide-react";
import { images, site } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";

/** Small gold diamond used as a typographic ornament. */
function Ornament() {
  return <span aria-hidden className="size-1.5 rotate-45 bg-gold" />;
}

/**
 * Navy ribbon banner with folded swallow-tail ends, echoing the ribbon
 * in the school crest.
 */
function Ribbon({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative inline-flex pb-2">
      {/* Tails (behind the band, dropped slightly) */}
      <span
        aria-hidden
        className="absolute top-2 bottom-0 left-0 w-9 -translate-x-6 bg-navy-light [clip-path:polygon(0_0,100%_0,100%_100%,0_100%,32%_50%)] sm:w-11 sm:-translate-x-8"
      />
      <span
        aria-hidden
        className="absolute top-2 right-0 bottom-0 w-9 translate-x-6 bg-navy-light [clip-path:polygon(0_0,100%_0,68%_50%,100%_100%,0_100%)] sm:w-11 sm:translate-x-8"
      />
      {/* Fold shadows where the band turns into the tails */}
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-2 w-3 bg-[#0a1d3a] [clip-path:polygon(0_0,100%_0,100%_100%)]"
      />
      <span
        aria-hidden
        className="absolute right-0 bottom-0 h-2 w-3 bg-[#0a1d3a] [clip-path:polygon(0_0,100%_0,0_100%)]"
      />

      {/* Band */}
      <p className="relative z-10 flex items-center gap-2.5 bg-navy px-5 py-2 text-[10px] font-semibold tracking-[0.22em] whitespace-nowrap text-gold uppercase shadow-[0_8px_18px_-10px_rgb(16_44_84/0.6)] sm:gap-3 sm:px-8 sm:text-[11px] sm:tracking-[0.28em]">
        <span aria-hidden className="pointer-events-none absolute inset-[3px] border border-gold/40" />
        <span aria-hidden className="text-[8px]">✦</span>
        {children}
        <span aria-hidden className="text-[8px]">✦</span>
      </p>
    </div>
  );
}

/**
 * Centered "arch gallery" hero: ceremonial typography on top,
 * three arched photo frames below (inspired by heritage school windows).
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-gradient-to-b from-beige-light from-55% to-white"
    >
      {/* Faint concentric rings behind the heading */}
