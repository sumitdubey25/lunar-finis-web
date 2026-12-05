import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { MoonPhase } from "@/components/MoonPhase";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { MoneyFlow } from "@/components/MoneyFlow";
import { Stars } from "@/components/Stars";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "How we earn | Lunar Finis",
  description: "You pay Lunar Finis nothing. Fund houses pay us from their own fee. Your money stays with the fund house.",
};

const facts = [
  { phase: "crescent" as const, title: "You pay us ₹0", body: "Using Lunar Finis costs you nothing. We do not charge sign-up fees, subscription fees or service fees." },
  { phase: "half" as const, title: "Fund houses pay us", body: "When you start a SIP through us, the fund house pays us a share of its own fee. It is not added on top of what you pay." },
  { phase: "full" as const, title: "Your money stays with the fund house", body: "Your units sit in your folio at the fund house. We never hold your money, and we never touch it." },
];

const faqs = [
  { q: "Do I pay anything to use Lunar Finis?", a: "No. You pay us ₹0. The fund itself has a yearly running cost, called the expense ratio, which the fund house charges to manage the fund. It is already included in the fund's price, and it is shown on each fund's details page." },
  { q: "What is a folio?", a: "A folio is your account with a fund house. It records how many units of a fund you own. Your folio is in your name, with the fund house, not with us." },
  { q: "How do you choose which funds to show me?", a: "Your recommendations are based on your answers: how much you can invest each month, how much risk you are comfortable with, and how long you plan to invest." },
  { q: "Can I leave whenever I want?", a: "Your SIPs are with the fund house, so you can manage or stop them directly with the fund house at any time. Fund-specific rules, such as an exit load, are shown on each fund's details page." },
];

export default function HowWeEarn() {
  return (
    <main>
      <PageHero
        eyebrow="How we earn"
        title="You pay us nothing. Here is exactly how we are paid."
        body="Most money apps hide how they make money. We show it first, so you can decide whether to trust our picks."
      />

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {facts.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.12}>
              <div className="h-full rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-moon/10">
                <MoonPhase phase={f.phase} />
                <h2 className="mt-5 font-display text-xl font-semibold">{f.title}</h2>
                <p className="mt-2 text-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep text-white">
        <Stars />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <SectionHeading
            dark
            center
            eyebrow="Where your money goes"
            title="Straight from you to the fund house"
          />
          <div className="mt-14">
            <MoneyFlow dark />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24">
        <SectionHeading eyebrow="Common questions" title="Ask us anything about money" />
        <Reveal className="mt-8" delay={0.1}>
          <Faq items={faqs} />
        </Reveal>
      </section>

      <div className="-mt-20">
        <CtaBand />
      </div>
    </main>
  );
}