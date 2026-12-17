"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DownloadButton } from "./DownloadButton";

export function MobileStickyCta() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);

  useEffect(() => {
    const on = () => setPast(window.scrollY > 520);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const show = !(pathname === "/" && !past);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="cta"
          initial={{ y: 110 }}
          animate={{ y: 0 }}
          exit={{ y: 110 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-line bg-ground/95 px-4 pt-3 backdrop-blur-md md:hidden"
          style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
        >
          <DownloadButton size="sm" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}