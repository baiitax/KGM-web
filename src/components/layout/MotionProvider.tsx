"use client";
import { LazyMotion, MotionConfig } from "motion/react";
const features = () => import("./motion-features").then((r) => r.default);
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={features} strict><MotionConfig reducedMotion="user">{children}</MotionConfig></LazyMotion>;
}
