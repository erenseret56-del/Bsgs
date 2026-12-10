"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import { watchInView } from "@/lib/inView";
import { onImagesReady } from "@/lib/imagesReady";

type HeroShowcaseProps = {
  panorama: ReactNode;
  leftCard: ReactNode;
  leftCaption: string;
  rightCard: ReactNode;
  rightCaption: string;
};

const values = [
  { icon: HeartHandshake, label: "Strong Values" },
  { icon: Lightbulb, label: "Curiosity" },
  { icon: ShieldCheck, label: "Care" },
];

/**
