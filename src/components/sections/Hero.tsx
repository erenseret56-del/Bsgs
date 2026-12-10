import { ArrowRight, Building2, Presentation, Users } from "lucide-react";
import { images, site } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { HeroShowcase } from "./HeroShowcase";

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
 * Centered hero: ceremonial typography on top, then a wide campus
 * panorama with two tilted postcards and a navy values card.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-gradient-to-b from-beige-light from-55% to-white"
    >
      {/* Faint concentric rings behind the heading */}
      <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="size-[56rem] rounded-full border border-gold/15" />
        <div className="absolute inset-16 rounded-full border border-gold/10" />
        <div className="absolute inset-32 rounded-full border border-navy/5" />
      </div>

      <div className="container-page relative pt-10 sm:pt-14 lg:pt-16">
        {/* ---------- Text block ---------- */}
        <div className="animate-fade-up mx-auto max-w-4xl text-center">
          <Ribbon>A New School · Now Welcoming Enquiries</Ribbon>

          <h1 id="hero-title" className="mt-6 font-serif text-navy">
            <span className="block text-2xl font-medium text-gold-dark italic sm:text-3xl">
              Welcome to
            </span>
            <span className="mt-1 block text-[2.6rem] leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-7xl">
              Bhavan Sashank Global School
            </span>
          </h1>

          <div className="mt-6 flex items-center justify-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold/60 sm:w-16" />
            <Ornament />
            <p className="font-serif text-xl text-navy-light italic sm:text-2xl">
              {site.tagline}
            </p>
            <Ornament />
            <span aria-hidden className="h-px w-10 bg-gold/60 sm:w-16" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink/65 sm:text-lg">
            {site.description}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <a href="#about" className="btn-primary px-7 py-3.5">
              Explore Our School
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#admissions" className="btn-outline bg-white/70 px-7 py-3.5">
              Admission Enquiry
            </a>
          </div>
        </div>

        {/* ---------- Panorama + postcards showcase ---------- */}
        <HeroShowcase
          panorama={
            <ImageSlot
              src={images.hero.center}
              alt={`${site.name} campus`}
              label="Campus Photograph"
              icon={Building2}
              preload
              animate={false}
              sizes="(min-width: 1280px) 1152px, 100vw"
              className="h-full w-full"
            />
          }
          leftCaption="Classrooms"
          leftCard={
            <ImageSlot
              src={images.hero.left}
              alt={`Classrooms at ${site.name}`}
              label="Classrooms"
              icon={Presentation}
              compact
              eager
              animate={false}
              sizes="(min-width: 640px) 240px, 45vw"
              className="aspect-[3/4]"
            />
          }
          rightCaption="Student Life"
          rightCard={
            <ImageSlot
              src={images.hero.right}
              alt={`Student life at ${site.name}`}
              label="Student Life"
              icon={Users}
              compact
              eager
              animate={false}
              sizes="(min-width: 640px) 220px, 45vw"
              className="aspect-[3/4]"
            />
          }
        />
      </div>
    </section>
  );
}
