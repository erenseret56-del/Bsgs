import { Compass, School, Target } from "lucide-react";
import { images, site } from "@/lib/site";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";

// Editable vision & mission statements.
const pillars = [
  {
    icon: Compass,
    title: "Our Vision",
    text: "To nurture confident, compassionate and curious learners who are prepared to contribute meaningfully to a changing world.",
  },
  {
    icon: Target,
    title: "Our Mission",
    text: "To provide a caring, values-based learning environment where every child is encouraged to think independently, create freely and grow with purpose.",
  },
];

export function Introduction() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-white">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <ImageSlot
            src={images.intro}
            alt={`Students at ${site.name}`}
            label="School Life"
            icon={School}
            className="aspect-[4/5] rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <div
            aria-hidden
            className="absolute -top-4 -left-4 -z-10 size-32 rounded-3xl bg-beige"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              About Us
            </p>
            <h2
              id="about-title"
              className="mt-4 font-serif text-4xl leading-[1.1] font-semibold text-navy sm:text-5xl"
            >
              A New Beginning.
              <br />
              <span className="text-gold-dark italic">A Brighter Future.</span>
            </h2>
