import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  /** Use light text for dark backgrounds. */
  invert?: boolean;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  invert = false,
