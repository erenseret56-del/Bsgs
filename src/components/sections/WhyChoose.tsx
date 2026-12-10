import { BookOpenCheck, GraduationCap, ShieldCheck, Sprout } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Framed as institutional commitments, not claims about existing results.
const commitments = [
  {
    icon: BookOpenCheck,
    title: "Quality Education",
    text: "We are committed to thoughtful, well-planned teaching that builds strong concepts and a genuine love of learning.",
  },
  {
    icon: Sprout,
    title: "Holistic Development",
    text: "We aim to nurture the whole child — intellect, character, creativity, physical wellbeing and social skills.",
  },
  {
    icon: GraduationCap,
    title: "Experienced Educators",
    text: "We intend to build a team of dedicated, caring teachers who guide every learner with patience and expertise.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Learning Environment",
    text: "We are committed to a secure, inclusive and respectful campus where every child feels they belong.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="section-y bg-beige-light">
      <div className="container-page">
        <SectionHeading
          id="why-title"
          eyebrow="Why Choose BSGS?"
          title="Our Commitments to Every Child"
          intro="The promises that will guide how we teach, care and grow together as a school community."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map(({ icon: Icon, title, text }, i) => (
            <Reveal
              key={title}
              delay={i * 100}
              as="article"
              className="group relative overflow-hidden rounded-3xl border border-navy/8 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-[0_24px_48px_-24px_rgb(16_44_84/0.35)]"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="flex size-14 items-center justify-center rounded-2xl bg-beige-light text-navy transition-colors duration-500 group-hover:bg-navy group-hover:text-gold">
                <Icon className="size-6" strokeWidth={1.6} aria-hidden />
              </span>
              <h3 className="mt-6 font-serif text-2xl leading-tight font-semibold text-navy">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/65">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
