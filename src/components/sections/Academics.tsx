import { ArrowUpRight, Blocks, FlaskConical, Library } from "lucide-react";
import { images } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Editable academic stages. Grade ranges and curriculum details will be
 * updated once finalised by the school.
 */
const stages = [
  {
    key: "primary" as const,
    icon: Blocks,
    stage: "Stage 01",
    title: "Primary Education",
    grades: "Grade range to be announced",
    text: "A warm, engaging start focused on literacy, numeracy, curiosity and joyful discovery.",
  },
  {
    key: "middle" as const,
    icon: Library,
    stage: "Stage 02",
    title: "Middle School",
    grades: "Grade range to be announced",
    text: "Deepening understanding across subjects while building independence, inquiry and collaboration.",
  },
  {
    key: "secondary" as const,
    icon: FlaskConical,
    stage: "Stage 03",
    title: "Secondary Education",
    grades: "Grade range to be announced",
    text: "Focused academic preparation, critical thinking and guidance for the next steps ahead.",
  },
];

export function Academics() {
  return (
    <section id="academics" aria-labelledby="academics-title" className="section-y bg-white">
      <div className="container-page">
        <SectionHeading
          id="academics-title"
          eyebrow="Academics"
          title="Building Strong Foundations for Tomorrow"
          intro="A thoughtfully structured journey through each stage of learning. Curriculum details and class offerings will be shared soon."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {stages.map(({ key, icon: Icon, stage, title, grades, text }, i) => (
            <Reveal
              key={key}
              delay={i * 120}
              as="article"
              className="group flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-24px_rgb(16_44_84/0.35)]"
            >
              <ImageSlot
                src={images.academics[key]}
                alt={title}
                label={title}
                icon={Icon}
                sizes="(min-width: 768px) 33vw, 100vw"
                delay={i * 160}
                className="aspect-[16/11]"
              />
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[11px] font-semibold tracking-[0.25em] text-gold uppercase">
                  {stage}
                </p>
                <h3 className="mt-2 font-serif text-[1.7rem] leading-tight font-semibold text-navy">
                  {title}
                </h3>
                <p className="mt-1 text-xs font-medium text-navy/50 italic">{grades}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/65">{text}</p>
                <a
                  href="#admissions"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors group-hover:text-gold-dark"
                >
                  Enquire for this stage
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
