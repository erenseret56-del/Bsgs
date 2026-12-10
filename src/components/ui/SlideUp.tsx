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
