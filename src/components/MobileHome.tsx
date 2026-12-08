"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { DownloadButton } from "./DownloadButton";
import { IPhone } from "./IPhone";
import { MoonIcon } from "./Logo";
import { Reveal } from "./Reveal";
import { Marquee } from "./Marquee";
import { Faq } from "./Faq";
import { Stars } from "./Stars";
import { StoreButtons } from "./StoreButtons";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";

/* Your founder asked for no animation on the first screen.
   Set this to true to animate the first screen as well. */
const ANIMATE_FIRST_SCREEN = true;

function Intro({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  if (!ANIMATE_FIRST_SCREEN) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- phone screen ---------- */

const funds = [
  ["Parag Parikh Flexi Cap", "Flexi cap fund", "₹2,500"],
  ["HDFC Nifty 50 Index", "Index fund", "₹1,500"],
  ["ICICI Pru Corporate Bond", "Debt fund", "₹1,000"],
];

function PhoneContent() {
  return (
    <div className="px-4">
      <h3 className="font-display text-[24px] font-bold leading-tight">
        Recommended for you
      </h3>
      <p className="mt-1 text-[11px] text-muted">
        Matched to ₹5,000 a month, medium risk, 7+ years
      </p>
      <div className="mt-3 flex h-2 gap-1 overflow-hidden rounded-full bg-line">
        <div className="w-1/2 bg-moon" />
        <div className="w-[30%] bg-action" />
        <div className="w-1/5 bg-moon/30" />
      </div>
      <div className="mt-3 space-y-2">
        {funds.map(([n, c, a]) => (
          <div
            key={n}
            className="flex items-center justify-between rounded-2xl bg-white px-4 py-3"
          >
            <div>
              <p className="text-[13px] font-semibold">{n}</p>
              <p className="text-[11px] text-muted">{c}</p>
            </div>
            <p className="font-display text-[14px] font-semibold text-moon">
              {a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- content ---------- */

const icon = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const features = [
  {
    title: "Matched to you",
    body: "SIPs split to fit your monthly amount, each with a reason.",
    tone: "bg-moon/10",
    svg: (
      <svg viewBox="0 0 24 24" width="26" height="26" {...icon}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Explore while you wait",
    body: "Browse every fund while your KYC is being verified.",
    tone: "bg-action/10",
    svg: (
      <svg viewBox="0 0 24 24" width="26" height="26" {...icon}>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
    ),
  },
  {
    title: "Costs up front",
    body: "See what a fund costs and where your money sits.",
    tone: "bg-action/10",
    svg: (
      <svg viewBox="0 0 24 24" width="26" height="26" {...icon}>
        <path d="M6 5h12M6 10h12M9 5c5 0 5 7 0 7H6l8 8" />
      </svg>
    ),
  },
  {
    title: "Track every SIP",
    body: "Your value and your next debit date, in one place.",
    tone: "bg-moon/10",
    svg: (
      <svg viewBox="0 0 24 24" width="26" height="26" {...icon}>
        <path d="M3 17l6-6 4 4 8-9" />
        <path d="M15 6h6v6" />
      </svg>
    ),
  },
];

const steps = [
  {
    title: "Verify who you are",
    body: "Complete your KYC. It takes 12 to 24 hours, and you can explore funds meanwhile.",
  },
  {
    title: "Tell us your plan",
    body: "Your monthly amount, your comfort with risk and how long you plan to invest.",
  },
  {
    title: "Start with the fund house",
    body: "See SIPs that fit you, check the details, and approve directly with the fund house.",
  },
];

const faqs = [
  {
    q: "What is a SIP?",
    a: "A SIP (Systematic Investment Plan) lets you invest a fixed amount in a mutual fund every month, instead of a large amount at once.",
  },
  {
    q: "What is KYC?",
    a: "KYC (Know Your Customer) is a one-time identity check that financial products require by law. In our app it takes about 12 to 24 hours.",
  },
  {
    q: "Do you hold my money?",
    a: "Never. Your SIP payment goes from your bank to the fund house, and your units sit in your own folio there.",
  },
];

/* ---------- steps with a line that draws as you scroll ---------- */

function Steps() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="relative mt-7 pl-7">
      <div className="absolute left-0 top-0 h-full w-0.5 bg-line" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-0 top-0 h-full w-0.5 origin-top bg-action"
      />
      <ol className="space-y-8">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <motion.span
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="absolute -left-[45px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-moon font-display text-base font-semibold text-white"
            >
              {i + 1}
            </motion.span>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-muted">{s.body}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------- the page ---------- */

export function MobileHome() {
  return (
    <main className="pb-28 md:hidden">
      {/* 1. app install strip */}
      <div className="mt-3 flex items-center gap-3 border-y border-line bg-panel px-5 py-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-moon text-white">
          <MoonIcon size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">Lunar Finis app</p>
          <p className="truncate text-xs text-muted">Find SIPs that fit you</p>
        </div>
        <DownloadButton variant="pill" />
      </div>

      {/* 2. hero */}
      <section className="bg-gradient-to-b from-panel to-ground px-5 pt-9">
        <Intro>
          <h1 className="font-display text-[36px] font-semibold leading-[1.1]">
            Start your first SIP with confidence
          </h1>
        </Intro>
        <Intro delay={0.15}>
          <p className="mt-4 text-lg text-muted">
            Get the Lunar Finis app. Answer a few questions and see SIPs that
            fit you.
          </p>
        </Intro>

        <Intro delay={0.3}>
          <div className="mt-7">
            <DownloadButton />
          </div>
            <StoreButtons className="mt-6" />
        </Intro>

        <Intro delay={0.45}>
          <div className="relative mt-9 h-[410px] overflow-hidden">
            <IPhone>
              <PhoneContent />
            </IPhone>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ground to-transparent" />
          </div>
        </Intro>
        <p className="pb-2 text-center text-xs text-muted">
          Sample screen from the app. Figures are illustrative. Past returns
          are not a promise.
        </p>
      </section>

      {/* 3. why use the app */}
      <section className="px-5 pt-14">
        <Reveal>
          <p className="text-sm font-medium text-moon">Why use the app</p>
          <h2 className="mt-2 font-display text-[28px] font-semibold leading-tight">
            Everything you need to start, in one calm app
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: (i % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileTap={{ scale: 0.96 }}
              className={`rounded-3xl border border-line p-4 ${f.tone}`}
            >
              <motion.span
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3 + i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-moon"
              >
                {f.svg}
              </motion.span>
              <h3 className="mt-4 font-display text-base font-semibold leading-snug">
                {f.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. three steps */}
      <section className="px-5 pt-14">
        <Reveal>
          <p className="text-sm font-medium text-moon">How it works</p>
          <h2 className="mt-2 font-display text-[28px] font-semibold leading-tight">
            Start in 3 steps
          </h2>
        </Reveal>
        <Steps />
      </section>

      {/* 5. fund types, two rows drifting in opposite directions */}
      <div className="mt-14">
        <Marquee />
      </div>

      {/* 6. questions */}
      <section className="px-5 pt-14">
        <Reveal>
          <p className="text-sm font-medium text-moon">Questions</p>
          <h2 className="mt-2 font-display text-[28px] font-semibold leading-tight">
            The basics, answered
          </h2>
        </Reveal>
        <Reveal className="mt-5" delay={0.1}>
          <Faq items={faqs} />
        </Reveal>
      </section>

      {/* 7. closing download panel */}
      <motion.section
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-5 mt-14 overflow-hidden rounded-3xl bg-deep px-6 py-10 text-white"
      >
        <Stars />
        <div className="relative">
          <motion.span
            animate={{ rotate: [-8, 8, -8] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block text-[#8FD19A]"
          >
            <MoonIcon size={40} />
          </motion.span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
            Ready to find your first SIP?
          </h2>
          <p className="mt-3 text-white/70">
            Download the app, answer a few questions, and see SIPs that fit
            you.
          </p>
          <div className="relative mt-7">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-action"
              animate={{ scale: [1, 1.12], opacity: [0.55, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <div className="relative">
              <DownloadButton />
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}