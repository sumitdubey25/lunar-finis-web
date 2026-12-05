"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { MoonPhase } from "./MoonPhase";

type Step = { title: string; body: string; note: string };
const phases = ["crescent", "half", "full", "full"] as const;

export function Timeline({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="relative">
      <div className="absolute left-6 top-0 h-full w-px bg-line" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-6 top-0 h-full w-px origin-top bg-action"
      />

      <ol className="relative space-y-16">
        {steps.map((s, i) => (
          <li key={s.title} className="relative pl-20">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ type: "spring", stiffness: 200, damping: 16 }}
              className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white"
            >
              <MoonPhase phase={phases[i]} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-medium text-moon">Step {i + 1}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold">
                {s.title}
              </h2>
              <p className="mt-3 text-muted">{s.body}</p>
              <p className="mt-4 inline-block rounded-full bg-panel px-4 py-1.5 text-sm font-medium text-moon">
                {s.note}
              </p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}