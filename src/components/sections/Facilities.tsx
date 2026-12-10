import {
  BookOpen,
  Monitor,
  MonitorSmartphone,
  Microscope,
  Trees,
  Trophy,
} from "lucide-react";
import { images } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Planned facilities — presented as plans, not as operational claims.
const facilities = [
  { key: "classrooms" as const, icon: MonitorSmartphone, title: "Smart Classrooms", text: "Bright, technology-enabled learning spaces." },
  { key: "science" as const, icon: Microscope, title: "Science Laboratories", text: "Hands-on spaces for experiment and inquiry." },
  { key: "library" as const, icon: BookOpen, title: "Library", text: "A quiet home for reading and research." },
  { key: "sports" as const, icon: Trophy, title: "Sports & Recreation", text: "Room to play, train and build teamwork." },
  { key: "computer" as const, icon: Monitor, title: "Computer Laboratory", text: "Digital skills for a connected world." },
  { key: "campus" as const, icon: Trees, title: "Campus Environment", text: "A safe, green and welcoming setting." },
];

export function Facilities() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="section-y relative overflow-hidden bg-navy"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-navy-light/60 blur-3xl"
      />
      <div className="container-page relative">
        <SectionHeading
          id="facilities-title"
          invert
          eyebrow="Facilities"
          title="Spaces Designed for Learning"
          intro="Our planned learning spaces. Photographs and details will be shared as each facility is completed."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map(({ key, icon: Icon, title, text }, i) => (
            <Reveal
              key={key}
              delay={(i % 3) * 100}
              as="article"
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors duration-500 hover:border-gold/40"
            >
              <div className="overflow-hidden">
                <ImageSlot
                  src={images.facilities[key]}
                  alt={title}
                  label={title}
                  icon={Icon}
                  tone="dark"
                  delay={(i % 3) * 160 + Math.floor(i / 3) * 80}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-start gap-4 p-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-white/60">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
