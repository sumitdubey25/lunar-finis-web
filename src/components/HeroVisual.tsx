"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { MoonPhase } from "./MoonPhase";

function Layer({
  depth,
  mx,
  my,
  delay,
  className,
  children,
}: {
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  delay: number;
  className: string;
  children: React.ReactNode;
}) {
  const x = useTransform(mx, [-0.5, 0.5], [-14 * depth, 14 * depth]);
  const y = useTransform(my, [-0.5, 0.5], [-14 * depth, 14 * depth]);

  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 5 + depth,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-xl shadow-moon/10">
      {children}
    </div>
  );
}

function CardHead({
  title,
  phase,
}: {
  title: string;
  phase: "crescent" | "half" | "full";
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <p className="font-display text-sm font-semibold">{title}</p>
      <MoonPhase phase={phase} />
    </div>
  );
}

export function HeroVisual() {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useSpring(rx, { stiffness: 80, damping: 20 });
  const my = useSpring(ry, { stiffness: 80, damping: 20 });

  const split = [
    { w: 50, color: "bg-moon" },
    { w: 30, color: "bg-action" },
    { w: 20, color: "bg-moon/30" },
  ];

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        rx.set((e.clientX - r.left) / r.width - 0.5);
        ry.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="relative h-[480px] w-full max-w-[500px] overflow-hidden"
    >
      {/* the moon: a dark disc, and a cover that slides away to reveal a crescent */}
      <div className="absolute right-0 top-6 aspect-square w-[80%] rounded-full bg-moon" />
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-38%" }}
        transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -right-[1%] top-[20px] aspect-square w-[82%] rounded-full bg-ground"
      />
      <div className="absolute bottom-4 left-[18%] aspect-square w-[34%] rounded-full bg-[#CFE8D3]" />
      <div className="absolute right-[14%] top-[12%] h-5 w-5 rounded-full bg-[#8FD19A]" />

      <Layer mx={mx} my={my} depth={1} delay={0.8} className="left-2 top-0 w-[215px]">
        <Card>
          <CardHead title="Your plan" phase="crescent" />
          <ul className="space-y-2 text-sm">
            {[
              ["Monthly amount", "₹5,000"],
              ["Risk comfort", "Moderate"],
              ["Time horizon", "5 to 10 yrs"],
            ].map(([k, v]) => (
              <li key={k} className="flex justify-between">
                <span className="text-muted">{k}</span>
                <span className="font-medium">{v}</span>
              </li>
            ))}
          </ul>
        </Card>
      </Layer>

      <Layer mx={mx} my={my} depth={1.6} delay={1.0} className="right-2 top-[165px] w-[235px]">
        <Card>
          <CardHead title="Matched to you" phase="half" />
          <div className="flex h-2 gap-1 overflow-hidden rounded-full bg-panel">
            {split.map((s, i) => (
              <motion.div
                key={i}
                initial={{ width: 0 }}
                animate={{ width: `${s.w}%` }}
                transition={{ duration: 0.9, delay: 1.5 + i * 0.15 }}
                className={`h-full ${s.color}`}
              />
            ))}
          </div>
          <p className="mt-3 text-sm font-medium">3 SIPs · ₹5,000 a month</p>
          <p className="text-xs text-muted">Each one comes with a reason</p>
        </Card>
      </Layer>

      <Layer mx={mx} my={my} depth={0.7} delay={1.2} className="left-4 top-[330px] w-[225px]">
        <Card>
          <CardHead title="What it costs" phase="full" />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-semibold text-moon">₹0</span>
            <span className="text-sm text-muted">You pay us</span>
          </div>
          <p className="mt-1 text-xs text-muted">
            Your units sit in your folio at the fund house.
          </p>
        </Card>
      </Layer>

      <p className="absolute bottom-1 right-3 text-xs text-muted">Sample screens</p>
    </div>
  );
}