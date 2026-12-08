"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { IPhone } from "./IPhone";
import { ScreenPlan, ScreenRecommended, ScreenStart } from "./PhoneScreens";

const steps = [
  {
    title: "Tell us your plan",
    body: "Your monthly amount, your comfort with risk and how long you plan to invest. No jargon.",
    Screen: ScreenPlan,
  },
  {
    title: "See SIPs that fit you",
    body: "Once your KYC (Know Your Customer) check clears, we show SIPs matched to your answers, each with a short reason.",
    Screen: ScreenRecommended,
  },
  {
    title: "Start with the fund house",
    body: "You approve the SIP directly with the fund house. We never hold your money.",
    Screen: ScreenStart,
  },
];

export function ScrollStory() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length)));
  });

  const Active = steps[active].Screen;

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 pt-20 md:grid-cols-2">
          <div>
            <p className="font-medium text-moon">How it works</p>
            <ol className="mt-6 space-y-6">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`transition-opacity duration-300 ${
                    i === active ? "opacity-100" : "opacity-30"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl text-moon">{i + 1}</span>
                    <h3 className="font-display text-2xl font-semibold md:text-3xl">
                      {s.title}
                    </h3>
                  </div>
                  {i === active && (
                    <p className="mt-2 max-w-md pl-9 text-muted">{s.body}</p>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex justify-center">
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
          </div>
        </div>
      </div>
    </section>
  );
}