import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Timeline } from "@/components/Timeline";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "How it works | Lunar Finis",
  description: "Four simple steps from sign-up to your first SIP (Systematic Investment Plan).",
};

const steps = [
  {
    title: "Verify who you are",
    body: "Complete your KYC (Know Your Customer), a check that all financial products require by law. Verification takes 12 to 24 hours.",
    note: "While you wait, you can explore every fund in the app.",
  },
  {
    title: "Tell us your plan",
    body: "Answer a few questions: how much you can invest each month, how much risk you are comfortable with, and how long you plan to invest.",
    note: "There are no right or wrong answers.",
  },
  {
    title: "See SIPs that fit you",
    body: "Once your KYC is verified, we show you SIPs matched to your answers. Each one comes with a short reason, so you know why it was picked.",
    note: "Past returns are shown, but they are not a promise.",
  },
  {
    title: "Approve with the fund house",
    body: "Open a fund's details, check them, and start your SIP. You approve the monthly payment directly with the fund house, and your units sit in your own folio there.",
    note: "We never hold your money.",
  },
];

const ready = [
  { title: "Your PAN", body: "Permanent Account Number, the 10-character ID on your PAN card." },
  { title: "Your Aadhaar-linked mobile number", body: "We send a one-time password (OTP) to confirm it is you." },
  { title: "A bank account", body: "The account your monthly SIP payment will come from." },
];

export default function HowItWorks() {
  return (
    <main>
      <PageHero
        eyebrow="How it works"
        title="From sign-up to your first SIP in four steps"
        body="You answer a few questions. We do the searching. You decide."
      />

      <section className="mx-auto max-w-3xl px-5 py-24">
        <Timeline steps={steps} />
      </section>

      <section className="border-y border-line bg-panel">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionHeading
            eyebrow="Before you start"
            title="Keep these three things ready"
            body="Having them to hand makes the first step quick."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ready.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.12}>
                <div className="h-full rounded-2xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-moon/10">
                  <p className="font-display text-3xl font-semibold text-moon">{i + 1}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold">{r.title}</h3>
                  <p className="mt-2 text-muted">{r.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}