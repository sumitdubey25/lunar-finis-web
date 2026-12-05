"use client";

import { motion } from "motion/react";

const funds = [
  { name: "Parag Parikh Flexi Cap", type: "Flexi cap fund", ret: "17.1%" },
  { name: "HDFC Nifty 50 Index", type: "Index fund", ret: "13.4%" },
  { name: "ICICI Pru Corporate Bond", type: "Debt fund", ret: "7.6%" },
];

const split = [50, 30, 20];

export function AppPreview() {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-moon/10"
      >
        <p className="text-sm font-medium">Recommended for you</p>
        <p className="mt-1 text-sm text-muted">
          Matched to ₹5,000 a month, medium risk, 7+ years
        </p>

        <div className="mt-4 flex h-2 gap-1 overflow-hidden rounded-full">
          {split.map((w, i) => (
            <motion.div
              key={i}
              initial={{ width: 0 }}
              animate={{ width: `${w}%` }}
              transition={{ duration: 0.8, delay: 0.9 + i * 0.1 }}
              className={i === 0 ? "bg-moon" : i === 1 ? "bg-action" : "bg-line"}
            />
          ))}
        </div>

        <ul className="mt-4 divide-y divide-line">
          {funds.map((f, i) => (
            <motion.li
              key={f.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.15 }}
              className="flex items-center justify-between py-3"
            >
              <div>
                <p className="font-medium">{f.name}</p>
                <p className="text-sm text-muted">{f.type}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-semibold text-moon">
                  {f.ret}
                </p>
                <p className="text-xs text-muted">3-yr a year</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <p className="mt-3 text-xs text-muted">
          Sample screen. Figures are illustrative. Past returns are not a promise.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
        transition={{
          opacity: { delay: 1.2 },
          scale: { delay: 1.2 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -left-6 -top-5 hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium shadow-lg sm:flex"
      >
        <span className="text-action">✓</span> KYC verified
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.5 },
          scale: { delay: 1.5 },
          y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute -bottom-5 -right-4 hidden rounded-full bg-moon px-4 py-2 text-sm font-medium text-white shadow-lg sm:block"
      >
        ₹5,000 a month
      </motion.div>
    </motion.div>
  );
}