"use client";

import { motion } from "motion/react";

function Item({
  i = 0,
  className = "",
  children,
}: {
  i?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + i * 0.07, duration: 0.45, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-[26px] font-bold leading-tight tracking-tight">
      {children}
    </h3>
  );
}

function Group({ children }: { children: React.ReactNode }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl bg-white">
      {children}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3 text-[13px]">
      <span className="text-muted">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

function Capsule({
  children,
  pulse = false,
}: {
  children: React.ReactNode;
  pulse?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-moon">
      {pulse ? (
        <span className="h-2 w-2 animate-pulse rounded-full bg-action" />
      ) : (
        <span className="text-action">✓</span>
      )}
      {children}
    </span>
  );
}

function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-x-4 bottom-8 rounded-full bg-action py-3.5 text-center text-[14px] font-semibold text-white">
      {children}
    </div>
  );
}

const tabs = [
  { name: "Home", d: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" },
  { name: "Portfolio", d: "M12 3v9h9a9 9 0 1 1-9-9z" },
  {
    name: "SIP",
    d: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
  },
];

function TabBar({ active }: { active: "Home" | "Portfolio" | "SIP" }) {
  return (
    <div className="absolute inset-x-3 bottom-6 z-10 flex rounded-full border border-white/60 bg-white/70 p-1 shadow-lg shadow-moon/10 backdrop-blur-xl">
      {tabs.map((t) => (
        <div
          key={t.name}
          className={`flex flex-1 flex-col items-center gap-0.5 rounded-full py-1.5 text-[10px] font-medium ${
            active === t.name ? "bg-panel text-moon" : "text-muted"
          }`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d={t.d} />
          </svg>
          {t.name}
        </div>
      ))}
    </div>
  );
}

/* ---------- screens for "How it works" ---------- */

export function ScreenPlan() {
  return (
    <div className="relative h-full px-4">
      <Item>
        <Title>Your plan</Title>
        <p className="mt-1 text-[12px] text-muted">
          Three quick answers. No right or wrong.
        </p>
      </Item>
      <Item i={1} className="mt-4">
        <Group>
          <Row k="Monthly amount" v="₹5,000" />
          <Row k="Risk comfort" v="Moderate" />
          <Row k="Time horizon" v="5 to 10 yrs" />
        </Group>
      </Item>
      <Item i={2} className="mt-4 flex gap-2">
        {["₹2,500", "₹5,000", "₹10,000"].map((a) => (
          <span
            key={a}
            className={`flex-1 rounded-full border py-2 text-center text-[12px] font-medium ${
              a === "₹5,000"
                ? "border-moon bg-moon text-white"
                : "border-line bg-white text-muted"
            }`}
          >
            {a}
          </span>
        ))}
      </Item>
      <Item i={3} className="mt-6">
        <div className="h-1.5 rounded-full bg-line">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "45%" }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="h-full rounded-full bg-action"
          />
        </div>
      </Item>
      <PrimaryButton>Continue</PrimaryButton>
    </div>
  );
}

export function ScreenRecommended() {
  const funds = [
    ["Parag Parikh Flexi Cap", "Flexi cap fund", "₹2,500"],
    ["HDFC Nifty 50 Index", "Index fund", "₹1,500"],
    ["ICICI Pru Corporate Bond", "Debt fund", "₹1,000"],
  ];
  return (
    <div className="relative h-full px-4">
      <Item>
        <Title>Recommended for you</Title>
        <p className="mt-1 text-[12px] text-muted">
          Matched to ₹5,000 a month, medium risk, 7+ years
        </p>
      </Item>
      <Item i={1} className="mt-4">
        <div className="flex h-2 gap-1 overflow-hidden rounded-full bg-line">
          <motion.div initial={{ width: 0 }} animate={{ width: "50%" }} transition={{ delay: 0.4, duration: 0.8 }} className="bg-moon" />
          <motion.div initial={{ width: 0 }} animate={{ width: "30%" }} transition={{ delay: 0.55, duration: 0.8 }} className="bg-action" />
          <motion.div initial={{ width: 0 }} animate={{ width: "20%" }} transition={{ delay: 0.7, duration: 0.8 }} className="bg-moon/30" />
        </div>
      </Item>
      <div className="mt-4 space-y-2">
        {funds.map(([n, c, a], i) => (
          <Item key={n} i={i + 2}>
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
              <div>
                <p className="text-[13px] font-semibold">{n}</p>
                <p className="text-[11px] text-muted">{c}</p>
              </div>
              <p className="font-display text-[14px] font-semibold text-moon">{a}</p>
            </div>
          </Item>
        ))}
      </div>
      <Item i={5}>
        <p className="mt-3 text-[11px] text-muted">
          Sample screen. Past returns are not a promise.
        </p>
      </Item>
      <TabBar active="Home" />
    </div>
  );
}

export function ScreenStart() {
  return (
    <div className="relative h-full px-4">
      <Item>
        <p className="text-[13px] text-moon">‹ Back</p>
        <h3 className="mt-2 font-display text-[22px] font-bold leading-tight">
          Parag Parikh Flexi Cap
        </h3>
        <p className="mt-1 text-[12px] text-muted">
          Flexi cap fund · Regular plan · Growth
        </p>
      </Item>
      <Item i={1} className="mt-5">
        <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-muted">
          What it costs
        </p>
        <Group>
          <Row k="You pay us" v="₹0" />
          <div className="px-4 py-3 text-[13px]">
            <p className="text-muted">Where your money sits</p>
            <p className="mt-1 font-medium">
              In your folio at PPFAS Mutual Fund. We never hold it.
            </p>
          </div>
        </Group>
      </Item>
      <PrimaryButton>Start SIP of ₹2,500 a month</PrimaryButton>
    </div>
  );
}

/* ---------- screens for "The app" ---------- */

export function ScreenHome() {
  const cards = [
    ["Flexi cap fund", "Parag Parikh Flexi Cap", "17.1%"],
    ["Index fund", "HDFC Nifty 50 Index", "13.4%"],
    ["Debt fund", "ICICI Pru Corporate Bond", "7.6%"],
    ["Hybrid fund", "ICICI Pru Balanced Advantage", "11.8%"],
  ];
  return (
    <div className="relative h-full px-4">
      <Item>
        <Title>Home</Title>
        <div className="mt-2">
          <Capsule>KYC verified, all set</Capsule>
        </div>
      </Item>
      <Item i={1}>
        <p className="mt-4 text-[13px] font-semibold">Recommended for you</p>
        <p className="text-[11px] text-muted">
          Matched to ₹5,000 a month, medium risk, 7+ years
        </p>
      </Item>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {cards.map(([c, n, r], i) => (
          <Item key={n} i={i + 2}>
            <div className="h-full rounded-2xl bg-white p-3">
              <p className="text-[10px] text-muted">{c}</p>
              <p className="mt-1 text-[12px] font-semibold leading-snug">{n}</p>
              <p className="mt-2 font-display text-[18px] font-semibold text-moon">{r}</p>
              <p className="text-[10px] text-muted">3-yr a year</p>
            </div>
          </Item>
        ))}
      </div>
      <TabBar active="Home" />
    </div>
  );
}

export function ScreenHomeReview() {
  const funds = [
    ["Nippon India Small Cap", "Small cap", "24.8%"],
    ["Axis Bluechip", "Large cap", "12.9%"],
    ["Kotak Liquid", "Liquid", "6.9%"],
  ];
  return (
    <div className="relative h-full px-4">
      <Item>
        <Title>Home</Title>
        <div className="mt-2">
          <Capsule pulse>KYC under review · 12 to 24 hours</Capsule>
        </div>
      </Item>
      <Item i={1}>
        <p className="mt-4 text-[13px] font-semibold">
          Popular with first-time investors
        </p>
        <p className="text-[11px] text-muted">
          Your own matches appear once KYC is verified.
        </p>
      </Item>
      <div className="mt-3 space-y-2">
        {funds.map(([n, c, r], i) => (
          <Item key={n} i={i + 2}>
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
              <div>
                <p className="text-[13px] font-semibold">{n}</p>
                <p className="text-[11px] text-muted">{c}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-[15px] font-semibold text-moon">{r}</p>
                <p className="text-[10px] text-muted">3-yr</p>
              </div>
            </div>
          </Item>
        ))}
      </div>
      <TabBar active="Home" />
    </div>
  );
}

export function ScreenFund() {
  return (
    <div className="relative h-full px-4">
      <Item>
        <p className="text-[13px] text-moon">‹ Back</p>
        <h3 className="mt-2 font-display text-[21px] font-bold leading-tight">
          Parag Parikh Flexi Cap
        </h3>
        <p className="mt-1 text-[11px] text-muted">Flexi cap fund · Very high risk</p>
      </Item>
      <Item i={1} className="mt-3 flex gap-2">
        {["1Y", "3Y", "5Y"].map((p) => (
          <span
            key={p}
            className={`rounded-full px-4 py-1 text-[12px] font-medium ${
              p === "3Y" ? "bg-moon text-white" : "bg-white text-muted"
            }`}
          >
            {p}
          </span>
        ))}
      </Item>
      <Item i={2} className="mt-3 rounded-2xl bg-white p-4">
        <p className="font-display text-[26px] font-semibold text-moon">17.1%</p>
        <p className="text-[11px] text-muted">a year over 3 years</p>
        <svg viewBox="0 0 200 80" className="mt-2 h-20 w-full text-moon">
          <motion.path
            d="M5 70 L30 62 L55 66 L80 48 L105 52 L130 32 L155 36 L180 14 L195 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.4, duration: 1.4, ease: "easeInOut" }}
          />
        </svg>
        <p className="text-[10px] text-muted">Past returns are not a promise.</p>
      </Item>
      <Item i={3} className="mt-3">
        <Group>
          <Row k="Minimum SIP" v="₹1,000" />
          <Row k="You pay us" v="₹0" />
        </Group>
      </Item>
    </div>
  );
}

export function ScreenPortfolio() {
  const sips = [
    ["Parag Parikh Flexi Cap", "₹2,547", "▲ 1.9%"],
    ["HDFC Nifty 50 Index", "₹1,528", "▲ 1.9%"],
    ["ICICI Pru Corporate Bond", "₹1,015", "▲ 1.5%"],
  ];
  return (
    <div className="relative h-full px-4">
      <Item>
        <Title>Portfolio</Title>
      </Item>
      <Item i={1} className="mt-3 rounded-2xl bg-white p-4">
        <p className="text-[11px] text-muted">Current value</p>
        <p className="font-display text-[30px] font-semibold">₹5,090</p>
        <p className="text-[12px] font-medium text-moon">▲ ₹90 (1.8%) on ₹5,000 invested</p>
        <p className="mt-1 text-[10px] text-muted">
          Values come from your fund house folios.
        </p>
      </Item>
      <Item i={2} className="mt-3">
        <Group>
          <Row k="Next SIP debit" v="5 Dec · ₹5,000" />
        </Group>
      </Item>
      <div className="mt-3 space-y-2">
        {sips.map(([n, v, g], i) => (
          <Item key={n} i={i + 3}>
            <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-2.5">
              <p className="text-[12px] font-semibold">{n}</p>
              <div className="text-right">
                <p className="text-[12px] font-medium">{v}</p>
                <p className="text-[10px] text-moon">{g}</p>
              </div>
            </div>
          </Item>
        ))}
      </div>
      <TabBar active="Portfolio" />
    </div>
  );
}