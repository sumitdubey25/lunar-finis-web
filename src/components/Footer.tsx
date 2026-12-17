import Link from "next/link";
import { Logo } from "./Logo";
import { StoreButtons } from "./StoreButtons";
import { LegalLinks } from "./LegalLinks";
import { LOGIN_URL } from "@/lib/links";

const cols = [
  {
    title: "Product",
    links: [{ href: "/how-it-works", label: "How it works" }],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/legal", label: "Legal" },
    ],
  },
];

function Socials() {
  const cls = "text-muted transition hover:text-ink";
  return (
    <div className="flex items-center gap-4">
      <Link href="/contact" aria-label="Contact us" className={cls}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M3.5 7.5l8.5 6 8.5-6" />
        </svg>
      </Link>
        <a
          href="https://twitter.com/lunarfinis"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Lunar Finis on Twitter"
          className={cls}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
          </svg>
        </a>
      <a href="https://www.linkedin.com/company/lunarfinis/" target="_blank" rel="noopener noreferrer" aria-label="Lunar Finis on LinkedIn" className={cls}>
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="20" rx="3.5" fill="currentColor" />
          <text x="12" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--card)">
            in
          </text>
        </svg>
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-panel pb-24 md:mt-24 md:pb-0">
      {/* mobile */}
      <div className="px-5 py-8 md:hidden">
        <p className="text-sm text-muted">
          <Link href="/about">About</Link>
          <span className="mx-2">·</span>
          <Link href="/contact">Contact</Link>
          <span className="mx-2">·</span>
          <Link href="/legal">Legal</Link>
        </p>

        <StoreButtons title="Download the App" align="left" className="mt-6" />

        <p className="mt-6 text-xs text-muted">
          Mutual fund investments are subject to market risks. Read all scheme
          related documents carefully.
        </p>
        <p className="mt-2 text-xs text-muted">
          Lunar Finis, AMFI-registered Mutual Fund Distributor · ARN [YOUR ARN]
        </p>

        <div className="mt-6">
          <Socials />
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-sm text-muted">
          <p>© {new Date().getFullYear()} Lunar Finis Private Ltd. All rights reserved.</p>
          <LegalLinks />
        </div>
      </div>

      {/* desktop */}
      <div className="mx-auto hidden max-w-6xl px-5 py-12 md:block">
        <div className="flex justify-between gap-10">
          <div>
            <Logo />
            <p className="mt-3 text-muted">AI-driven stock recommendations platform helping investors make smarter decisions 
              through advanced machine learning algorithms and real-time market analysis.</p>
            <div className="mt-5">
              <Socials />
            </div>
          </div>
          <div className="flex gap-16">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="font-display font-semibold">{c.title}</p>
                <ul className="mt-3 space-y-2 text-muted">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 text-sm text-muted">
          Mutual fund investments are subject to market risks. Read all scheme
          related documents carefully.
        </p>
        <p className="mt-2 text-sm text-muted">
          Lunar Finis, AMFI-registered Mutual Fund Distributor · ARN [YOUR ARN]
        </p>

        <div className="mt-8 flex items-center justify-between gap-6 border-t border-line pt-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} Lunar Finis Private Ltd. All rights reserved.</p>
          <LegalLinks />
        </div>
      </div>
    </footer>
  );
}