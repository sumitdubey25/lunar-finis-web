"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { AnimatedNumber } from "./AnimatedNumber";

function futureValue(monthly: number, years: number, rate: number) {
  const n = years * 12;
  const i = rate / 100 / 12;
  return monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
}

function Field({
  label,
  hint,
  value,
  onChange,
  min,
  max,
  sliderMax,
  step,
  prefix,
  suffix,
  decimal = false,
  grouped = false,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  sliderMax: number;
  step: number;
  prefix?: string;
  suffix?: string;
  decimal?: boolean;
  grouped?: boolean;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown =
    draft ?? (grouped ? value.toLocaleString("en-IN") : String(value));

  function onType(raw: string) {
    const cleaned = decimal
      ? raw.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1")
      : raw.replace(/[^0-9]/g, "");
    setDraft(cleaned);
    const n = parseFloat(cleaned);
    if (!Number.isNaN(n) && n >= min && n <= max) onChange(n);
  }

  function finish() {
    if (draft !== null) {
      const n = parseFloat(draft);
      if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
    }
    setDraft(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label className="font-medium">{label}</label>
        <div className="flex items-center gap-1 rounded-xl border border-line bg-white px-3 py-1.5 focus-within:border-moon focus-within:ring-2 focus-within:ring-moon/20">
          {prefix && (
            <span className="font-display text-xl font-semibold text-moon">
              {prefix}
            </span>
          )}
          <input
            aria-label={label}
            inputMode={decimal ? "decimal" : "numeric"}
            value={shown}
            onFocus={() => setDraft(String(value))}
            onChange={(e) => onType(e.target.value)}
            onBlur={finish}
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            className={`bg-transparent text-right font-display text-xl font-semibold text-moon outline-none ${
              grouped ? "w-28" : "w-14"
            }`}
          />
          {suffix && (
            <span className="font-display text-base font-semibold text-moon">
              {suffix}
            </span>
          )}
        </div>
      </div>

      <input
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={sliderMax}
        step={step}
        value={Math.min(Math.max(value, min), sliderMax)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-action"
      />
      <p className="mt-1 text-xs text-muted">{hint}</p>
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
        <Field
          label="Monthly SIP amount"
          hint="Type any amount from ₹500 to ₹10,00,000, or drag the slider."
          value={monthly}
          onChange={setMonthly}
          min={500}
          max={1000000}
          sliderMax={100000}
          step={500}
          prefix="₹"
          grouped
        />
        <Field
          label="For how many years"
          hint="Type 1 to 40 years, or drag the slider."
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          sliderMax={30}
          step={1}
          suffix="yrs"
        />
        <Field
          label="Yearly return you want to test"
          hint="Type 1 to 20 percent, or drag the slider."
          value={rate}
          onChange={setRate}
          min={1}
          max={20}
          sliderMax={20}
          step={0.5}
          suffix="%"
          decimal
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