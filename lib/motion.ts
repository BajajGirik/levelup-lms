"use client";
import { useReducedMotion } from "motion/react";

export const snap = { type: "spring", stiffness: 520, damping: 32 } as const;
export const toss = { type: "spring", stiffness: 260, damping: 20 } as const;

export const useCalm = () => useReducedMotion() ?? false;
export const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** A tick you can feel, on phones that support it. */
export const tick = () => navigator.vibrate?.(6);
