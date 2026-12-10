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
