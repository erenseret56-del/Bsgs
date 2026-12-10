import Image from "next/image";
import { ImageIcon, type LucideIcon } from "lucide-react";

type ImageSlotProps = {
  /** Path to a real image. When null/undefined, a placeholder is shown. */
  src?: string | null;
  alt: string;
  /** Short label shown on the placeholder, e.g. "Campus Photograph". */
  label: string;
  icon?: LucideIcon;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Use the darker navy treatment for placeholders. */
  tone?: "light" | "dark";
  /** Hide placeholder text on small screens (for narrow frames). */
  compact?: boolean;
};

