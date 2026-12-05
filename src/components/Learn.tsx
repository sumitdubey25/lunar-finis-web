"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { MoonIcon } from "./Logo";
import { SectionHeading } from "./SectionHeading";

const guides = [
  { tag: "Basics", title: "What is a SIP, in plain words?" },
  { tag: "Basics", title: "What is a folio, and why does it matter?" },
  { tag: "Funds", title: "Index fund or flexi cap fund?" },
  { tag: "KYC", title: "What is KYC, and why does it take time?" },
  { tag: "Costs", title: "What does expense ratio mean?" },
  { tag: "Risk", title: "How much risk is right for you?" },
];

export function Learn() {
  const scroller = useRef<HTMLDivElement>(null);
  const move = (d: number) =>
    scroller.current?.scrollBy({ left: d, behavior: "smooth" });

  return (
    <section id="learn" className="scroll-mt-24 border-y border-line bg-panel/60">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Learn"
            title="Learn first, invest when you are ready"
            body="Short guides in plain English, written for people who have never invested."
          />
          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              aria-label="Previous guides"
              onClick={() => move(-340)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white transition hover:border-moon hover:text-moon"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next guides"
              onClick={() => move(340)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white transition hover:border-moon hover:text-moon"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={scroller}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {guides.map((g, i) => (
            <motion.article
              key={g.title}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group w-[290px] shrink-0 snap-start overflow-hidden rounded-3xl border border-line bg-white transition-shadow hover:shadow-xl hover:shadow-moon/10"
            >
              <div className="flex h-40 items-center justify-center bg-panel">
                <motion.div
                  initial={{ rotate: i * 35 }}
                  whileHover={{ rotate: i * 35 + 25, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 120, damping: 12 }}
                  className="text-moon/70"
                >
                  <MoonIcon size={72} />
                </motion.div>
              </div>
              <div className="p-6">
                <span className="rounded-full bg-panel px-3 py-1 text-xs font-medium text-moon">
                  {g.tag}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">
                  {g.title}
                </h3>
                <p className="mt-4 text-sm font-medium text-moon">
                  Guide coming soon
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}