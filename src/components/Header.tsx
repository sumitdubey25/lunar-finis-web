"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { MoonToggle } from "./MoonToggle";
import { LOGIN_URL } from "@/lib/links";

const links = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 md:px-5 ${
          scrolled
            ? "border-line bg-white/80 shadow-lg shadow-moon/10 backdrop-blur-xl"
            : "border-line/70 bg-white/50 backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-1">
          <MoonToggle />
          <Link href="/" className="font-display text-xl font-semibold text-ink">
            Lunar Finis
          </Link>
        </div>

        <nav
          className="hidden items-center md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {links.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onMouseEnter={() => setHovered(l.href)}
                className="relative px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-ink"
              >
                {hovered === l.href && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full bg-panel"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className={`relative ${active ? "text-ink" : ""}`}>
                  {l.label}
                </span>
                {active && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-action" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/#download"
            className="rounded-full border border-moon px-5 py-2 text-sm font-medium text-moon transition hover:bg-moon hover:text-white"
          >
            Get the app
          </Link>
          <a
            href={LOGIN_URL}
            className="rounded-full bg-action px-6 py-2 text-sm font-medium text-white transition hover:bg-moon"
          >
            Login
          </a>
        </div>
      </div>
    </header>
  );
}