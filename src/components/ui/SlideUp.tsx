"use client";

import { watchInView } from "@/lib/inView";
import { onImagesReady } from "@/lib/imagesReady";
import { useEffect, useRef, type ReactNode } from "react";

type SlideUpProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in ms, usually derived from the item's position in its layout. */
  delay?: number;
};

/**
 * Image entrance: the frame rises from below while the picture is unveiled
 * bottom-to-top and settles from a slight zoom. Waits for the photo to be
 * fully loaded, and replays every time it scrolls back into view.
 */
export function SlideUp({ children, className = "", delay = 0 }: SlideUpProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
