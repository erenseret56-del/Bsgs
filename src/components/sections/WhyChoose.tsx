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
