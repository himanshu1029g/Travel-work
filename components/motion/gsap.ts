"use client";

/**
 * Single place that wires GSAP for the site. Only imported by "use client" motion
 * components, and plugins are registered in the browser only (never during SSR).
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(useGSAP, ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.7 });
  registered = true;
}

ensureGsap();

/** Shared media queries for gsap.matchMedia(). */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const MOTION_REDUCE = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
