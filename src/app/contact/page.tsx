import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact | Lunar Finis",
  description: "Questions about the app, KYC or a partnership? Write to us.",
};

// TODO: replace the bracketed text with your real details
const details = [
  { label: "Email", value: "[YOUR EMAIL]" },
  { label: "Address", value: "Lunar Finis Private Ltd, [YOUR ADDRESS]" },
  { label: "Hours", value: "[YOUR SUPPORT HOURS]" },
];

export default function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Questions? Write to us"
        body="About the app, your KYC or a partnership. A real person reads every message."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="space-y-8">
            {details.map((d) => (
              <div key={d.label}>
                <p className="text-sm font-medium text-moon">{d.label}</p>
                <p className="mt-1 text-lg">{d.value}</p>
              </div>
            ))}

            <div className="rounded-2xl border border-line bg-panel/60 p-6">
              <p className="font-display text-lg font-semibold">
                Complaints and grievances
              </p>
              <p className="mt-2 text-muted">
                [Add your grievance contact and the escalation steps here,
                written with your compliance advisor.]
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </main>
  );
}