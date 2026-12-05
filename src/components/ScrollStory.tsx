"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

const steps = [
  {
    title: "Tell us your plan",
    body: "Your monthly amount, your comfort with risk and how long you plan to invest. No jargon.",
  },
  {
    title: "See SIPs that fit you",
    body: "Once your KYC (Know Your Customer) check clears, we show SIPs matched to your answers, each with a short reason.",
  },
  {
    title: "Start with the fund house",
    body: "You approve the SIP directly with the fund house. We never hold your money.",
  },
];

function Screen({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div>
        <p className="font-display text-xl font-semibold">Your plan</p>
        <ul className="mt-5 divide-y divide-line">
          {[
            ["Monthly amount", "₹5,000"],
            ["Risk comfort", "Moderate"],
            ["Time horizon", "5 to 10 yrs"],
          ].map(([k, v]) => (
            <li key={k} className="flex justify-between py-4">
              <span className="text-muted">{k}</span>
              <span className="font-medium">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div>
        <p className="font-display text-xl font-semibold">Recommended for you</p>
        <div className="mt-4 flex h-2 gap-1 overflow-hidden rounded-full">
          <div className="w-1/2 bg-moon" />
          <div className="w-[30%] bg-action" />
          <div className="w-1/5 bg-line" />
        </div>
        <ul className="mt-4 divide-y divide-line">
          {[
            ["Parag Parikh Flexi Cap", "₹2,500"],
            ["HDFC Nifty 50 Index", "₹1,500"],
            ["ICICI Pru Corporate Bond", "₹1,000"],
          ].map(([k, v]) => (
            <li key={k} className="flex justify-between py-3 text-sm">
              <span>{k}</span>
              <span className="font-medium">{v}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted">Sample screen. Past returns are not a promise.</p>
      </div>
    );
  }
  return (
    <div>
      <p className="font-display text-xl font-semibold">What it costs</p>
      <ul className="mt-5 divide-y divide-line">
        <li className="flex justify-between py-4">
          <span className="text-muted">You pay us</span>
          <span className="font-medium">₹0</span>
        </li>
        <li className="py-4">
          <p className="text-muted">Where your money sits</p>
          <p className="mt-1 font-medium">
            In your folio at the fund house. We never hold it.
          </p>
        </li>
      </ul>
      <div className="mt-4 rounded-full bg-action py-3 text-center font-medium text-white">
        Start SIP
      </div>
    </div>
  );
}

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

  return (
    <section ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pt-16 md:grid-cols-2">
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
            <div className="h-[400px] w-[290px] rounded-[40px] border border-line bg-white p-6 shadow-xl shadow-moon/10 md:h-[540px] md:w-[320px]">
              <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-line" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.35 }}
                >
                  <Screen index={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}