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
