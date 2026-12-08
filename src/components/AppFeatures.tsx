"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { IPhone } from "./IPhone";
import { SectionHeading } from "./SectionHeading";
import {
  ScreenFund,
  ScreenHome,
  ScreenHomeReview,
  ScreenPortfolio,
} from "./PhoneScreens";

const features = [
  {
    title: "Matched to you",
    body: "Answer a few questions. Once your KYC clears, you see SIPs split to fit your monthly amount, each with a short reason.",
    chip: "Split to fit ₹5,000 a month",
    Screen: ScreenHome,
  },
  {
    title: "Explore while you wait",
    body: "KYC takes 12 to 24 hours. Until then, you can browse the funds in the app.",
    chip: "Browse while KYC clears",
    Screen: ScreenHomeReview,
  },
  {
    title: "Check a fund before you start",
    body: "Every fund page shows its history, its minimum amount and what it costs you, before you start a SIP.",
    chip: "Costs shown up front",
    Screen: ScreenFund,
  },
  {
    title: "Track your SIPs",
    body: "See your current value and your next debit date in one place.",
    chip: "Next debit in view",
    Screen: ScreenPortfolio,
  },
];

export function AppFeatures() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(features.length - 1, Math.floor(v * features.length)));
  });

  const Active = features[active].Screen;

  return (
    <section>
      <div className="mx-auto max-w-6xl px-5 pt-24">
        <SectionHeading
          eyebrow="The app"
          title="Everything you need to start, in one calm app"
          body="Built around what first-time investors worry about: what to pick, what it costs and where the money sits."
        />
      </div>

      <div ref={ref} className="relative h-[400vh]">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 pt-20 md:grid-cols-2">
            <div className="relative mx-auto w-fit md:order-1">
              <IPhone>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -24 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <Active />
                  </motion.div>
                </AnimatePresence>
              </IPhone>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="absolute -right-4 top-28 hidden whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-moon shadow-lg sm:block md:-right-10"
                >
                  {features[active].chip}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="md:order-2">
              <ol className="space-y-5">
                {features.map((f, i) => (
                  <li
                    key={f.title}
                    className={`border-l-2 pl-5 transition-all duration-300 ${
                      i === active
                        ? "border-action opacity-100"
                        : "border-line opacity-35"
                    }`}
                  >
                    <h3 className="font-display text-xl font-semibold md:text-2xl">
                      {f.title}
                    </h3>
                    {i === active && (
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-2 max-w-md text-muted"
                      >
                        {f.body}
                      </motion.p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}