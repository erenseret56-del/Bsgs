import Image from "next/image";
import { site } from "@/lib/site";

type LogoProps = {
  size?: number;
  className?: string;
  preload?: boolean;
};

/** The official school crest, rendered at its native square aspect ratio. */
export function Logo({ size = 52, className = "", preload = false }: LogoProps) {
  return (
    <Image
      src={site.logo}
      alt={`${site.name} crest`}
      width={size}
      height={size}
      preload={preload}
      className={`shrink-0 rounded-full ${className}`}
    />
  );
}
