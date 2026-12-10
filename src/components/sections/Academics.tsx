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
