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
  { key: "campus" as const, label: "Campus", icon: Building2, span: "sm:col-span-2 sm:row-span-2", ratio: "aspect-square sm:aspect-auto" },
  { key: "classrooms" as const, label: "Classrooms", icon: Presentation, span: "", ratio: "aspect-[4/3]" },
  { key: "activities" as const, label: "Activities", icon: Palette, span: "", ratio: "aspect-[4/3]" },
  { key: "events" as const, label: "Events", icon: PartyPopper, span: "sm:col-span-2", ratio: "aspect-[16/9] sm:aspect-[21/9]" },
];

