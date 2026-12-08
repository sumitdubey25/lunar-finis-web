"use client";

import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => obs.disconnect();
}
const getSnapshot = () =>
  document.documentElement.getAttribute("data-theme") === "dark";
const getServerSnapshot = () => false;

export function MoonToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const root = document.documentElement;
    const next = !dark;
    root.classList.add("theme-fade");
    if (next) root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    window.setTimeout(() => root.classList.remove("theme-fade"), 600);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-moon"
    >
      {/* soft glow behind the moon */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(190,235,200,0.65) 0%, rgba(143,209,154,0.25) 45%, transparent 70%)",
        }}
        initial={false}
        animate={
          dark
            ? { opacity: [0.55, 1, 0.55], scale: [1.1, 1.7, 1.1] }
            : { opacity: 0, scale: 0.6 }
        }
        transition={
          dark
            ? { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.4 }
        }
      />

      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        aria-hidden="true"
        className="relative overflow-visible transition-[filter] duration-500"
        style={{
          filter: dark ? "drop-shadow(0 0 6px rgba(190,235,200,0.9))" : "none",
        }}
      >
        {/* crescent (light theme) */}
        <motion.path
          d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{
            opacity: dark ? 0 : 1,
            rotate: dark ? -50 : 0,
            scale: dark ? 0.6 : 1,
          }}
          transition={{ duration: 0.5 }}
        />

        {/* full moon (dark theme) */}
        <motion.g
          initial={false}
          animate={{ opacity: dark ? 1 : 0, scale: dark ? 1 : 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <circle cx="12" cy="12" r="9" fill="#EEF6E2" />
          <circle cx="9" cy="9" r="2.1" fill="#C9D8C0" />
          <circle cx="15" cy="13.5" r="2.6" fill="#C9D8C0" />
          <circle cx="10" cy="15.8" r="1.3" fill="#C9D8C0" />
          <circle cx="14.5" cy="7.8" r="1" fill="#C9D8C0" />
        </motion.g>
      </svg>
    </button>
  );
}