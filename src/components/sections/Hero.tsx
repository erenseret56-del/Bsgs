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

        {/* ---------- Arch gallery ---------- */}
        <div className="animate-fade-up relative mx-auto mt-14 grid max-w-5xl grid-cols-[1fr_1.35fr_1fr] items-end gap-3 [animation-delay:200ms] sm:mt-16 sm:gap-6">
          <ImageSlot
            src={images.hero.left}
            alt={`Classrooms at ${site.name}`}
            label="Classrooms"
            icon={Presentation}
            compact
            sizes="(min-width: 1024px) 280px, 28vw"
            className="aspect-[3/4] rounded-t-full border border-gold/25 bg-white shadow-[0_20px_40px_-24px_rgb(16_44_84/0.35)]"
          />

          <div className="relative">
            {/* Gold outline arch behind the centre frame */}
            <div
              aria-hidden
              className="absolute -inset-x-2.5 -top-2.5 bottom-0 rounded-t-full border border-gold/60 sm:-inset-x-4 sm:-top-4"
            />
            <ImageSlot
              src={images.hero.center}
              alt={`${site.name} campus`}
              label="Campus Photograph"
              icon={Building2}
              preload
              compact
              sizes="(min-width: 1024px) 380px, 38vw"
              className="aspect-[3/4] rounded-t-full border border-gold/25 bg-white shadow-[0_30px_60px_-28px_rgb(16_44_84/0.45)]"
            />
          </div>

          <ImageSlot
            src={images.hero.right}
            alt={`Student life at ${site.name}`}
            label="Student Life"
            icon={Users}
            compact
            sizes="(min-width: 1024px) 280px, 28vw"
            className="aspect-[3/4] rounded-t-full border border-gold/25 bg-white shadow-[0_20px_40px_-24px_rgb(16_44_84/0.35)]"
          />
        </div>
      </div>

      {/* Ground line the arches stand on */}
      <div className="container-page relative">
        <div className="mx-auto flex max-w-5xl items-center gap-4 pt-0 pb-16 sm:pb-20">
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
          <Ornament />
          <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
        </div>
      </div>
    </section>
  );
}
