"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { SectionHeading } from "./SectionHeading";

function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function MatchVisual() {
  const bars = [
    { label: "Flexi cap", w: 50, color: "bg-moon" },
    { label: "Index", w: 30, color: "bg-action" },
    { label: "Debt", w: 20, color: "bg-moon/40" },
  ];
  return (
    <div className="space-y-3">
      {bars.map((b, i) => (
        <div key={b.label}>
          <div className="mb-1 flex justify-between text-xs text-muted">
            <span>{b.label}</span>
            <span>{b.w}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${b.w}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 + i * 0.15, ease: "easeOut" }}
              className={`h-full rounded-full ${b.color}`}
            />
          </div>
        </div>
      ))}
      <p className="text-xs text-muted">Sample split of ₹5,000 a month.</p>
    </div>
  );
}

function ExploreVisual() {
  const rows = ["Index fund", "Flexi cap fund", "Debt fund"];
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs text-moon">
        <span className="h-2 w-2 animate-pulse rounded-full bg-action" />
        KYC under review · 12 to 24 hours
      </div>
      <ul className="mt-3 space-y-2">
        {rows.map((r, i) => (
          <motion.li
            key={r}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12 }}
            className="flex items-center justify-between rounded-xl border border-line bg-white px-3 py-2 text-sm"
          >
            <span>{r}</span>
            <span className="text-muted">Explore →</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function CostVisual() {
  return (
    <div>
      <motion.p
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 180, damping: 14 }}
        className="origin-left font-display text-5xl font-semibold text-moon"
      >
        ₹0
      </motion.p>
      <p className="mt-1 text-sm text-muted">You pay us</p>
      <p className="mt-3 text-sm">
        In your folio at the fund house. We never hold it.
      </p>
    </div>
  );
}

function TrackVisual() {
  return (
    <div>
      <svg viewBox="0 0 200 80" className="h-24 w-full text-moon">
        <motion.path
          d="M5 65 L35 55 L65 58 L95 40 L125 44 L155 25 L195 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        <motion.circle
          cx="195"
          cy="15"
          r="5"
          fill="currentColor"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, type: "spring" }}
        />
      </svg>
      <p className="text-xs text-muted">
        Sample chart. Values come from your fund house folios.
      </p>
    </div>
  );
}

const features = [
  {
    title: "Matched to you",
    body: "Answer a few questions. Once your KYC clears, you see SIPs split to fit your monthly amount, each with a short reason.",
    Visual: MatchVisual,
  },
  {
    title: "Explore while you wait",
    body: "KYC takes 12 to 24 hours. Until then, you can browse the funds in the app.",
    Visual: ExploreVisual,
  },
  {
    title: "See what it costs",
    body: "Every fund page shows what it costs you and where your money sits, before you start.",
    Visual: CostVisual,
  },
  {
    title: "Track your SIPs",
    body: "See your current value and your next debit date in one place.",
    Visual: TrackVisual,
  },
];

export function AppFeatures() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading
        eyebrow="The app"
        title="Everything you need to start, in one calm app"
        body="Built around what first-time investors worry about: what to pick, what it costs and where the money sits."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {features.map((f, i) => {
          const Visual = f.Visual;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.7,
                delay: (i % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <TiltCard className="h-full rounded-3xl border border-line bg-white p-7 shadow-sm transition-shadow hover:shadow-xl hover:shadow-moon/10">
                <div className="min-h-[170px] rounded-2xl bg-panel/60 p-5">
                  <Visual />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">
                  {f.title}
                </h3>
                <p className="mt-2 text-muted">{f.body}</p>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}