import { Building2, Palette, PartyPopper, Presentation } from "lucide-react";
import { images } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * To add photos: place files in public/assets/images/ and set the paths in
 * `images.gallery` inside src/lib/site.ts. Add more entries here as needed.
 */
const items = [
  { key: "campus" as const, label: "Campus", icon: Building2, delay: 0, span: "sm:col-span-2 sm:row-span-2", ratio: "aspect-square sm:aspect-auto" },
  { key: "classrooms" as const, label: "Classrooms", icon: Presentation, delay: 160, span: "", ratio: "aspect-[4/3]" },
  { key: "activities" as const, label: "Activities", icon: Palette, delay: 320, span: "", ratio: "aspect-[4/3]" },
  { key: "events" as const, label: "Events", icon: PartyPopper, delay: 220, span: "sm:col-span-2", ratio: "aspect-[16/9] sm:aspect-[21/9]" },
];

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading
          id="gallery-title"
          eyebrow="Gallery"
          title="Moments at BSGS"
          intro="Glimpses of our campus and school life will appear here as our story unfolds."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-4 sm:gap-5">
          {items.map(({ key, label, icon, delay, span, ratio }, i) => (
            <Reveal key={key} delay={i * 90} className={`group ${span}`}>
              <figure className="relative h-full overflow-hidden rounded-3xl">
                <ImageSlot
                  src={images.gallery[key]}
                  alt={`${label} at BSGS`}
                  label={label}
                  icon={icon}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  delay={delay}
                  className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.03] ${ratio}`}
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-navy shadow-sm backdrop-blur">
                  {label}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
