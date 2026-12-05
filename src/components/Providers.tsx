"use client";

import { MotionConfig } from "motion/react";
import { ScrollProgress } from "./ScrollProgress";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {children}
    </MotionConfig>
  );
}