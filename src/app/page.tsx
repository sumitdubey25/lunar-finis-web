import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { MoonPhase } from "@/components/MoonPhase";
import { SectionHeading } from "@/components/SectionHeading";
import { SipCalculator } from "@/components/SipCalculator";
import { MoneyFlow } from "@/components/MoneyFlow";
import { Stars } from "@/components/Stars";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { ScrollWords } from "@/components/ScrollWords";
import { ScrollStory } from "@/components/ScrollStory";
import { MoonShowcase } from "@/components/MoonShowcase";
import { AppFeatures } from "@/components/AppFeatures";
import { Learn } from "@/components/Learn";

const pillars = [
  { phase: "crescent" as const, title: "Answer a few questions", body: "See mutual funds that fit your goals." },
  { phase: "half" as const, title: "Built around what matters to you", body: "Your monthly amount, comfort with risk, and how long you plan to invest." },
  { phase: "full" as const, title: "You stay in control", body: "You invest directly with the fund house. We never hold your money." },
];

const categories = [
  { name: "Index fund", body: "Follows a market list, like the Nifty 50. Simple, with low running costs." },
  { name: "Flexi cap fund", body: "The fund manager picks companies of any size, big or small." },
  { name: "Debt fund", body: "Lends to companies and the government. Usually steadier, with lower returns." },
  { name: "Hybrid fund", body: "A mix of shares and debt in one fund." },
  { name: "Tax saving fund", body: "Called ELSS (Equity Linked Savings Scheme). It can reduce your taxable income, and your money is locked for 3 years." },
  { name: "Liquid fund", body: "A place to park spare cash for a short time." },
];

const faqs = [
  { q: "What is a SIP?", a: "A SIP (Systematic Investment Plan) lets you invest a fixed amount in a mutual fund every month, instead of a large amount at once. You can start with a small amount." },
  { q: "Do I pay anything to use Lunar Finis?", a: "No. You pay us ₹0. Fund houses pay us from their own fee when you start a SIP through us." },
  { q: "Do you hold my money?", a: "Never. Your SIP payment goes from your bank to the fund house, and your units sit in your own folio there." },
  { q: "What is KYC?", a: "KYC (Know Your Customer) is an identity check that all financial products require by law. It takes 12 to 24 hours, and you can explore funds while you wait." },
];

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <section className="mx-auto max-w-4xl px-5 py-28">
      <ScrollWords text="Most money apps hide how they make money. We show it first, so you can decide whether to trust our picks." />
    </section>

    <ScrollStory />
      {/* Pillars */}
      <section className="bg-panel">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div className="h-full rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-moon/10">
                <MoonPhase phase={p.phase} />
                <h2 className="mt-5 font-display text-xl font-semibold">{p.title}</h2>
                <p className="mt-2 text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Calculator */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <SectionHeading
          eyebrow="SIP calculator"
          title="See what a small monthly amount can become"
          body="Move the sliders to test an amount, a time and a yearly return. It is an illustration, not a promise."
        />
        <Reveal className="mt-10" delay={0.1}>
          <SipCalculator />
        </Reveal>
      </section>
          <AppFeatures />
      {/* Fund types */}
      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading
            eyebrow="Funds, explained"
            title="Mutual fund words, in plain English"
            body="New to investing? Here is what the common types mean. This is education, not a recommendation."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 0.1}>
                <div className="h-full rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-moon hover:shadow-lg hover:shadow-moon/10">
                  <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                  <p className="mt-2 text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
            <Learn />
      {/* Night section */}
      <section className="relative overflow-hidden bg-deep text-white">
        <Stars />
        <div className="relative mx-auto max-w-6xl px-5 py-24">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <SectionHeading
                dark
                eyebrow="You stay in control"
                title="We help you choose. We never touch your money."
                body="You approve every SIP directly with the fund house."
              />
              <Link
                href="/how-we-earn"
                className="mt-8 inline-block font-medium text-[#8FD19A] underline-offset-4 hover:underline"
              >
                See how we earn →
              </Link>
            </div>
            <div>
              <MoonShowcase />
              <p className="mt-3 text-center text-xs text-white/50">
                Moon image: NASA/Goddard/Scientific Visualization Studio
              </p>
            </div>
          </div>

          <div className="mt-20">
            <MoneyFlow dark />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 py-24">
        <SectionHeading eyebrow="Questions" title="The basics, answered" />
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