"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";
import { useMediaQuery } from "@/lib/useMediaQuery";

const MoonScene = dynamic(() => import("./MoonScene"), { ssr: false });

export function MoonShowcase() {
  const desktop = useMediaQuery("(min-width: 768px)");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto h-[360px] w-full max-w-[460px] md:h-[460px]"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(143,209,154,0.18)_0%,transparent_65%)]" />
      {desktop && <MoonScene />}
    </motion.div>
  );
}