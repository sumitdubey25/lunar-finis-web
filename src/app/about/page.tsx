import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { MoonPhase } from "@/components/MoonPhase";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About | Lunar Finis",
  description: "Lunar Finis helps first-time investors find SIPs that fit them, in plain words.",
};

const principles = [
  { phase: "crescent" as const, title: "Plain words", body: "Money terms are confusing. We explain every one in plain language, so no one feels lost." },
  { phase: "half" as const, title: "Nothing hidden", body: "We tell you how we are paid before you ask. You pay us ₹0, and fund houses pay us from their own fee." },
  { phase: "full" as const, title: "Your money stays yours", body: "You invest directly with the fund house. We help you choose, and we never hold your money." },
];

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="About Lunar Finis"
        title="Built so first-time investors can see what is going on"
        body="Lunar Finis helps you find mutual fund SIPs that fit your monthly amount, your comfort with risk and your time horizon."
      />

      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading eyebrow="What we believe" title="Three promises" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div className="h-full rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-moon/10">
                <MoonPhase phase={p.phase} />
                <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TODO: add your company story, team and registration details here */}

      <CtaBand />
    </main>
  );
}