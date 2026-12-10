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
