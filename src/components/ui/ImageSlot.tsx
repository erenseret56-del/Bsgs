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

/**
 * Renders an optimised image when `src` is provided; otherwise an elegant,
 * clearly identifiable placeholder. The parent controls size via `className`
 * (e.g. an aspect-ratio utility).
 */
export function ImageSlot({
  src,
  alt,
  label,
  icon: Icon = ImageIcon,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  tone = "light",
  compact = false,
}: ImageSlotProps) {
  const base = `relative overflow-hidden ${className}`;

  if (src) {
    return (
      <div className={base}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      </div>
    );
  }

  const dark = tone === "dark";

  return (
    <div
      role="img"
