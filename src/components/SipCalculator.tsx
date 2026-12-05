"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AnimatedNumber } from "./AnimatedNumber";

function futureValue(monthly: number, years: number, rate: number) {
  const n = years * 12;
  const i = rate / 100 / 12;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

function Slider({
  label,
  display,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="font-medium">{label}</label>
        <span className="font-display text-xl font-semibold text-moon">
          {display}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-action"
      />
    </div>
  );
}

export function SipCalculator() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const invested = monthly * years * 12;
  const value = futureValue(monthly, years, rate);
  const investedPct = Math.max(5, Math.min(95, (invested / value) * 100));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-8 rounded-3xl border border-line bg-white p-8">
        <Slider
          label="Monthly SIP amount"
          display={`₹${monthly.toLocaleString("en-IN")}`}
          value={monthly}
          min={500}
          max={100000}
          step={500}
          onChange={setMonthly}
        />
        <Slider
          label="For how many years"
          display={`${years} ${years === 1 ? "year" : "years"}`}
          value={years}
          min={1}
          max={30}
          step={1}
          onChange={setYears}
        />
        <Slider
          label="Yearly return you want to test"
          display={`${rate}%`}
          value={rate}
          min={6}
          max={15}
          step={1}
          onChange={setRate}
        />
      </div>

      <div className="flex flex-col justify-between rounded-3xl bg-moon p-8 text-white">
        <div>
          <p className="text-white/70">An SIP like this could be worth</p>
          <p className="mt-2 font-display text-5xl font-semibold">
            <AnimatedNumber value={value} />
          </p>

          <div className="mt-8 flex h-3 gap-1 overflow-hidden rounded-full">
            <motion.div
              className="rounded-full bg-white"
              animate={{ width: `${investedPct}%` }}
              transition={{ duration: 0.5 }}
            />
            <div className="flex-1 rounded-full bg-[#8FD19A]" />
          </div>

          <div className="mt-4 flex justify-between text-sm">
            <div>
              <p className="text-white/70">You invest</p>
              <p className="font-display text-lg font-semibold">
                <AnimatedNumber value={invested} />
              </p>
            </div>
            <div className="text-right">
              <p className="text-white/70">Illustrative growth</p>
              <p className="font-display text-lg font-semibold">
                <AnimatedNumber value={value - invested} />
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-xs text-white/70">
          This is an illustration using the yearly return you choose. It is not
          a forecast or a promise. Actual returns can be lower, and you can lose
          money. Mutual fund investments are subject to market risks.
        </p>
      </div>
    </div>
  );
}