"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { watchInView } from "@/lib/inView";
import { onImagesReady } from "@/lib/imagesReady";

type HeroShowcaseProps = {
  panorama: ReactNode;
  leftCard: ReactNode;
  leftCaption: string;
