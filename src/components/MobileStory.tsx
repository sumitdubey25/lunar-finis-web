"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { IPhone } from "./IPhone";
import { ScreenPlan, ScreenRecommended } from "./PhoneScreens";

/* ---------- two screens made just for this story ---------- */

function ScreenKyc() {
  const items = [
    ["PAN (Permanent Account Number)", "Verified"],
    ["Aadhaar-linked mobile number", "OTP (one-time password) confirmed"],
    ["Documents sent for review", "In progress"],
  ];

  return (
    <div className="relative h-full px-4">
      <h3 className="font-display text-[24px] font-bold leading-tight">
        Verify your identity
      </h3>
      <p className="mt-1 text-[12px] text-muted">
        A one-time check that all financial products require.
      </p>

      <ul className="mt-4 space-y-2">
        {items.map(([k, v], i) => (
          <motion.li
            key={k}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.35 }}
            className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3"
          >
            {i < 2 ? (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.35 + i * 0.35,
                  type: "spring",
                  stiffness: 300,
                  damping: 14,
                }}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-action text-[12px] text-white"
              >
                ✓
              </motion.span>
            ) : (
              <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                <span className="absolute h-4 w-4 animate-ping rounded-full bg-moon/40" />
                <span className="h-3 w-3 rounded-full bg-moon" />
              </span>
            )}
            <div>
              <p className="text-[12px] font-semibold leading-tight">{k}</p>
              <p className="text-[11px] text-muted">{v}</p>
            </div>
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3 }}
        className="mt-4 flex items-center gap-4 rounded-2xl bg-panel px-4 py-3"
      >
        <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90 text-moon">
          <circle cx="22" cy="22" r="18" fill="none" stroke="var(--color-line)" strokeWidth="5" />
          <motion.circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 0.66 }}
            transition={{ delay: 1.4, duration: 1.2, ease: "easeOut" }}
          />
        </svg>
        <div>
          <p className="text-[12px] font-semibold">Under review</p>
          <p className="text-[11px] text-muted">12 to 24 hours</p>
        </div>
      </motion.div>
    </div>
  );
}

function ScreenApprove() {
  return (
    <div className="relative h-full px-4">
      <h3 className="font-display text-[24px] font-bold leading-tight">
        Start your SIP
      </h3>
      <p className="mt-1 text-[12px] text-muted">
        You approve it directly with the fund house.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mt-4 rounded-2xl bg-white p-4"
      >
        <p className="text-[14px] font-semibold">Parag Parikh Flexi Cap</p>
        <p className="text-[11px] text-muted">Flexi cap fund · Growth</p>
        <div className="mt-3 divide-y divide-line text-[12px]">
          {[
            ["Monthly amount", "₹2,500"],
            ["Debit date", "5th of each month"],
            ["Your folio", "At PPFAS Mutual Fund"],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between py-2">
              <span className="text-muted">{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="absolute inset-x-4 bottom-8 rounded-full bg-action py-3.5 text-center text-[14px] font-semibold text-white">
        Approve with the fund house
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.4 }}
        className="absolute inset-0 flex flex-col items-center justify-center bg-ground/95"
      >
        <svg viewBox="0 0 52 52" className="h-16 w-16 text-action">
          <motion.circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 1.9, duration: 0.6 }}
          />
          <motion.path
            d="M15 27 l8 8 l14 -16"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 2.4, duration: 0.4 }}
          />
        </svg>
        <p className="mt-4 font-display text-[18px] font-semibold">
          Request sent
        </p>
        <p className="mt-1 px-6 text-center text-[11px] text-muted">
          The fund house confirms your SIP. We never hold your money.
        </p>
      </motion.div>
    </div>
  );
}

/* ---------- the four steps ---------- */

const steps = [
  {
    title: "Verify who you are",
    body: "Complete your KYC (Know Your Customer). It takes 12 to 24 hours, and you can explore funds meanwhile.",
    chip: "KYC · 12 to 24 hours",
    Screen: ScreenKyc,
  },
  {
    title: "Tell us your plan",
    body: "Your monthly amount, your comfort with risk and how long you plan to invest.",
    chip: "₹5,000 a month",
    Screen: ScreenPlan,
  },
  {
    title: "See SIPs that fit you",
    body: "Each pick comes with a short reason, so you know why it was chosen.",
    chip: "3 SIPs matched",
    Screen: ScreenRecommended,
  },
  {
    title: "Approve with the fund house",
    body: "You approve the SIP directly with the fund house. Your units sit in your own folio there.",
    chip: "Approved ✓",
    Screen: ScreenApprove,
  },
];

/* ---------- the card stack ---------- */

// Each step holds still for the first 75% of its scroll distance.
// In the last 25% the next card slides up over the current one.
const HOLD = 0.75;

function ease(x: number) {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
}

// scroll progress (0 to 1) -> position along the steps (0 to 3)
function stackPos(v: number) {
  const q = Math.min(Math.max(v, 0), 1) * steps.length;
  const i = Math.min(steps.length - 1, Math.floor(q));
  const f = Math.min(1, q - i);
  if (i >= steps.length - 1) return steps.length - 1;
  return i + ease((f - HOLD) / (1 - HOLD));
}

function StackLayer({
  index,
  pos,
  children,
}: {
  index: number;
  pos: MotionValue<number>;
  children: React.ReactNode;
}) {
  // d < 0: the card is still arriving. d >= 0: it is on top or behind.
  const y = useTransform(pos, (p) => {
    const d = p - index;
    return d < 0 ? `${Math.min(110, -d * 105)}%` : `${-16 * d}px`;
  });
  const scale = useTransform(pos, (p) => {
    const d = p - index;
    return d <= 0 ? 1 : 1 - 0.06 * d;
  });
  const opacity = useTransform(pos, (p) => {
    const d = p - index;
    return d <= 0 ? 1 : Math.max(0, 1 - 0.45 * d);
  });

  return (
    <motion.div
      style={{ y, scale, opacity, zIndex: index }}
      className="absolute inset-0 origin-top overflow-hidden rounded-t-[26px] border-t border-line bg-ground shadow-[0_-10px_24px_rgba(0,0,0,0.10)]"
    >
      {children}
    </motion.div>
  );
}

function Segment({
  index,
  progress,
}: {
  index: number;
  progress: MotionValue<number>;
}) {
  const scaleX = useTransform(
    progress,
    [index / steps.length, (index + 1) / steps.length],
    [0, 1]
  );
  return (
    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left rounded-full bg-action"
      />
    </div>
  );
}

export function MobileStory() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [top, setTop] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const pos = useTransform(scrollYProgress, stackPos);

  useMotionValueEvent(pos, "change", (p) => {
    setActive(Math.min(steps.length - 1, Math.round(p)));
    setTop(Math.min(steps.length - 1, Math.max(0, Math.ceil(p - 0.0001))));
  });

  const glowX = useTransform(scrollYProgress, [0, 1], ["-25%", "25%"]);

  return (
    <section ref={ref} className="relative h-[360vh] md:hidden">
      <div className="sticky top-0 flex h-svh flex-col px-5 pt-24">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-moon">How it works</p>
          <p className="text-sm text-muted">
            Step {active + 1} of {steps.length}
          </p>
        </div>

        <div className="mt-3 flex gap-1.5">
          {steps.map((_, i) => (
            <Segment key={i} index={i} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-5 min-h-[148px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="font-display text-[26px] font-semibold leading-tight">
                {steps[active].title}
              </h2>
              <p className="mt-2 text-muted">{steps[active].body}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative flex min-h-0 flex-1 items-start justify-center">
          <motion.div
            aria-hidden="true"
            style={{ x: glowX }}
            className="absolute top-8 h-56 w-56 rounded-full bg-action/25 blur-3xl"
          />

          <div className="relative">
            <IPhone reserve={330}>
              <div className="relative h-full">
                {steps.map((s, k) =>
                  k <= top ? (
                    <StackLayer key={s.title} index={k} pos={pos}>
                      <div className="pt-1">
                        <s.Screen />
                      </div>
                    </StackLayer>
                  ) : null
                )}
              </div>
            </IPhone>

            <div className="pointer-events-none absolute -right-3 top-20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.7, x: 24 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ type: "spring", stiffness: 280, damping: 20 }}
                  className="whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-moon shadow-lg"
                >
                  {steps[active].chip}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}