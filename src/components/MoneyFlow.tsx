"use client";

import { motion } from "motion/react";

export function MoneyFlow({ dark = false }: { dark?: boolean }) {
  const track = dark ? "bg-white/30" : "bg-moon/30";
  const fundHouse = dark
    ? "border-[#8FD19A] text-[#8FD19A]"
    : "border-moon text-moon";

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="mb-8 rounded-full border border-dashed border-current px-4 py-1.5 text-sm opacity-80"
      >
        Lunar Finis helps you choose
      </motion.div>

      <div className="flex w-full items-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-action font-medium text-white"
        >
          You
        </motion.div>

        <div className="relative h-px flex-1">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className={`absolute inset-0 origin-left ${track}`}
          />
          <motion.span
            className="absolute -top-1.5 h-3 w-3 rounded-full bg-action"
            animate={{ left: ["0%", "calc(100% - 12px)"] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatDelay: 0.6,
              ease: "easeInOut",
            }}
          />
        </div>

        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.6 }}
          className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-2 text-center text-sm font-medium ${fundHouse}`}
        >
          Fund house
        </motion.div>
      </div>

      <p className="mt-8 text-center text-sm opacity-80">
        Your SIP payment goes from your bank to the fund house. We are not in
        the middle of your money.
      </p>
    </div>
  );
}