"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HeroVisual } from "./HeroVisual";

const words = "Start your first SIP with confidence".split(" ");

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const moonY = useTransform(scrollYProgress, [0, 1], [0, 140]);

  return (
    <section ref={ref} className="relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ y: moonY }}
        className="pointer-events-none absolute -right-28 -top-28"
      >
        <motion.svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-[560px] w-[560px] text-moon/10"
          animate={{ y: [0, -18, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </motion.svg>
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-2 md:py-28">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-1.5 text-sm text-moon"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-action" />
            Free to use · We never hold your money
          </motion.span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-tight md:text-6xl">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.15 + i * 0.08,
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
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-6 max-w-md text-lg text-muted"
          >
            Tell us your monthly amount, your comfort with risk and how long you
            plan to invest. We show you SIPs that fit.
          </motion.p>

          <motion.div
            id="download"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="#"
                className="inline-block rounded-full bg-action px-7 py-3.5 font-medium text-white hover:bg-moon"
              >
                Get the app
              </Link>
            </motion.div>
            <Link
              href="/how-we-earn"
              className="font-medium text-moon underline-offset-4 hover:underline"
            >
              How we earn
            </Link>
          </motion.div>
        </div>

        <div className="flex justify-center md:justify-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}