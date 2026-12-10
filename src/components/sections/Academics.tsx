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
