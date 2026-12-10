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
  id,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={`max-w-2xl ${centered ? "mx-auto text-center" : "text-left"}`}
    >
      <p
        className={`flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-gold uppercase ${
          centered ? "justify-center" : ""
        }`}
      >
        <span aria-hidden className="h-px w-8 bg-gold/60" />
        {eyebrow}
        {centered && <span aria-hidden className="h-px w-8 bg-gold/60" />}
      </p>
      <h2
        id={id}
