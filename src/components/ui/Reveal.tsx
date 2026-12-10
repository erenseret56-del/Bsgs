"use client";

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
