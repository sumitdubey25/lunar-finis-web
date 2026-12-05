"use client";

import { motion } from "motion/react";
import { MoonIcon } from "./Logo";

export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  const words = title.split(" ");
  return (
    <section className="relative overflow-hidden border-b border-line bg-panel">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 text-moon/15"
        animate={{ rotate: [0, 6, 0], y: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <MoonIcon size={440} />
      </motion.div>

      <div className="relative mx-auto max-w-4xl px-5 py-20 md:py-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-medium text-moon"
        >
          {eyebrow}
        </motion.p>

        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight md:text-6xl">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {w}&nbsp;
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          {body}
        </motion.p>
      </div>
    </section>
  );
}