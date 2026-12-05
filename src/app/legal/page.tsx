import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Legal and disclosures | Lunar Finis",
};

// TODO: replace the bracketed text with wording from your lawyer / compliance advisor
const sections = [
  {
    title: "Market risk",
    body: "Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Past returns are not a promise of future returns.",
  },
  {
    title: "Our registration",
    body: "Lunar Finis is an AMFI-registered Mutual Fund Distributor. AMFI is the Association of Mutual Funds in India. ARN (AMFI Registration Number): [YOUR ARN].",
  },
  {
    title: "How we are paid",
    body: "You pay Lunar Finis ₹0. Fund houses pay us a commission from their own fee when you start a SIP through us. We do not hold your money. Your units sit in your folio at the fund house.",
  },
  {
    title: "Privacy policy",
    body: "[Add your privacy policy here: what data you collect, why, how long you keep it and who you share it with.]",
  },
  {
    title: "Terms of use",
    body: "[Add your terms of use here.]",
  },
];

export default function Legal() {
  return (
    <main>
      <PageHero
        eyebrow="Legal"
        title="Legal and disclosures"
        body="The important small print, written plainly."
      />

      <section className="mx-auto max-w-3xl px-5 py-24">
        <div className="space-y-12">
          {sections.map((s) => (
            <Reveal key={s.title}>
              <h2 className="font-display text-2xl font-semibold">{s.title}</h2>
              <p className="mt-3 text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </main>
  );
}