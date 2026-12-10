"use client";

import { watchInView } from "@/lib/inView";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Delay in ms before the transition starts. */
  delay?: number;
};

/** Subtle fade-and-rise entrance when the element scrolls into view. */
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add("reveal");
    // Toggle so the animation rolls back when the element leaves the
    // screen and plays again when it returns.
    const stop = watchInView(el, (inView) => el.classList.toggle("is-visible", inView), 40);
    return stop;
  }, []);

  return (
    <Tag
      ref={ref}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
