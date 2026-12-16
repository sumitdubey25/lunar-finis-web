"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { LegalModal } from "./LegalModal";
import { privacy, terms } from "@/lib/legal";

function Fill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md bg-panel px-1.5 py-0.5 font-medium text-moon">
      {children}
    </span>
  );
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
      <dt className="text-sm text-muted sm:w-48 sm:shrink-0">{k}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}

const tabs = [
  { id: "risk", label: "Market risk" },
  { id: "registration", label: "Registration" },
  { id: "payment", label: "How we are paid" },
  { id: "money", label: "Your money" },
  { id: "privacy", label: "Privacy policy" },
  { id: "terms", label: "Terms of use" },
  { id: "grievance", label: "Grievances" },
];

const card =
  "scroll-mt-40 rounded-3xl border border-line bg-white p-6 md:p-8";
const h2 = "font-display text-xl font-semibold md:text-2xl";
const p = "mt-3 leading-relaxed text-muted";
const outlineBtn =
  "mt-5 inline-flex items-center gap-2 rounded-full border border-moon px-6 py-3 font-medium text-moon transition hover:bg-moon hover:text-white";

export function LegalContent() {
  const [active, setActive] = useState("risk");
  const [open, setOpen] = useState<"privacy" | "terms" | null>(null);
  const [top, setTop] = useState(76);
  const doc = open === "privacy" ? privacy : open === "terms" ? terms : null;

  const barRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // keep the bar right under the real navbar, whatever its height
  useEffect(() => {
    const measure = () => {
      const h = document.querySelector("header");
      if (h) setTop(Math.round(h.getBoundingClientRect().height) - 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // work out which section you are reading
  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const line = top + (barRef.current?.offsetHeight ?? 56) + 24;
      let current = tabs[0].id;
      for (const t of tabs) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= line) current = t.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = tabs[tabs.length - 1].id;
      setActive(current);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [top]);

  // slide the chip strip so the current chip stays in view
  useEffect(() => {
    const strip = stripRef.current;
    const chip = chipRefs.current[active];
    if (!strip || !chip) return;
    strip.scrollTo({
      left: chip.offsetLeft - (strip.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <>
      {/* mobile and tablet: sticky chips */}
      <div
        ref={barRef}
        style={{ top }}
        className="sticky z-30 border-b border-line bg-ground/95 backdrop-blur-md lg:hidden"
      >
        <div
          ref={stripRef}
          className="relative flex gap-2 overflow-x-auto px-5 py-3 [mask-image:linear-gradient(to_right,black_88%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              ref={(el) => {
                chipRefs.current[t.id] = el;
              }}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === t.id
                  ? "border-moon bg-moon text-white"
                  : "border-line bg-white text-muted"
              }`}
            >
              {t.label}
            </a>
          ))}
          <span className="w-6 shrink-0" aria-hidden="true" />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[230px_1fr] lg:py-20">
        {/* desktop: sticky contents */}
        <aside className="hidden lg:block">
          <nav className="sticky top-28">
            <p className="mb-4 text-sm font-medium text-moon">On this page</p>
            <ul className="space-y-1 border-l border-line">
              {tabs.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className={`-ml-px block border-l-2 py-2 pl-4 text-sm transition-colors ${
                      active === t.id
                        ? "border-action font-medium text-ink"
                        : "border-transparent text-muted hover:text-ink"
                    }`}
                  >
                    {t.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-6">
          <Reveal>
            <section id="risk" className={card}>
              <p className="text-sm font-medium text-moon">Important</p>
              <h2 className={`mt-1 ${h2}`}>Market risk</h2>
              <p className="mt-4 font-display text-lg font-medium leading-snug md:text-xl">
                Mutual fund investments are subject to market risks. Read all
                scheme related documents carefully.
              </p>
              <p className={p}>
                Past returns are not a promise of future returns. The value of
                your investment can go down as well as up, and you can lose
                money.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section id="registration" className={card}>
              <h2 className={h2}>Our registration</h2>
              <p className={p}>
                Lunar Finis is an AMFI-registered Mutual Fund Distributor.
                AMFI is the Association of Mutual Funds in India.
              </p>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                <Row k="Company name">Lunar Finis Private Ltd</Row>
                <Row k="ARN (AMFI Registration Number)">
                  <Fill>[YOUR ARN]</Fill>
                </Row>
                <Row k="ARN valid until">
                  <Fill>[DATE]</Fill>
                </Row>
                <Row k="CIN (Corporate Identification Number)">
                  <Fill>[YOUR CIN]</Fill>
                </Row>
                <Row k="Registered office">
                  <Fill>[YOUR ADDRESS]</Fill>
                </Row>
              </dl>
            </section>
          </Reveal>

          <Reveal>
            <section id="payment" className={card}>
              <h2 className={h2}>How we are paid</h2>
              <p className={p}>
                You pay Lunar Finis ₹0. Fund houses pay us a commission from
                their own fee when you start a SIP (Systematic Investment
                Plan) through us. It is not added on top of what you pay.
              </p>
              <p className={p}>
                <Fill>
                  [Add the commission disclosure wording from your compliance
                  advisor.]
                </Fill>
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section id="money" className={card}>
              <h2 className={h2}>Your money</h2>
              <p className={p}>
                We do not hold your money. Your SIP payment goes from your
                bank to the fund house, and your units sit in your own folio
                at the fund house.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section id="privacy" className={card}>
              <h2 className={h2}>Privacy policy</h2>
              <p className={p}>
                How we collect, use, share and protect your information, and
                the choices you have.
              </p>
              <button
                type="button"
                onClick={() => setOpen("privacy")}
                className={outlineBtn}
              >
                Read the Privacy Policy
                <span aria-hidden="true">→</span>
              </button>
            </section>
          </Reveal>

          <Reveal>
            <section id="terms" className={card}>
              <h2 className={h2}>Terms of use</h2>
              <p className={p}>
                The rules for using Lunar Finis, including eligibility, your
                responsibilities and our risk disclaimer.
              </p>
              <button
                type="button"
                onClick={() => setOpen("terms")}
                className={outlineBtn}
              >
                Read the Terms of Service
                <span aria-hidden="true">→</span>
              </button>
            </section>
          </Reveal>

          <Reveal>
            <section id="grievance" className={card}>
              <h2 className={h2}>Complaints and grievances</h2>
              <p className={p}>
                If something went wrong, tell us. We will look into it and
                reply.
              </p>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                <Row k="Grievance officer">
                  <Fill>[NAME]</Fill>
                </Row>
                <Row k="Email">
                  <Fill>[EMAIL]</Fill>
                </Row>
                <Row k="Phone">
                  <Fill>[PHONE]</Fill>
                </Row>
                <Row k="We reply within">
                  <Fill>[TIME]</Fill>
                </Row>
              </dl>
              <p className={p}>
                <Fill>
                  [Add the escalation steps, written with your compliance
                  advisor.]
                </Fill>
              </p>
              <Link href="/contact" className={outlineBtn}>
                Contact us
                <span aria-hidden="true">→</span>
              </Link>
            </section>
          </Reveal>

          <p className="px-1 text-sm text-muted">
            Last updated: <Fill>[DATE]</Fill>. These pages are for information.
            They are not investment advice.
          </p>
        </div>
      </div>

      <LegalModal doc={doc} onClose={() => setOpen(null)} />
    </>
  );
}