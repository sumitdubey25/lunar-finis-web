import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { LegalContent } from "@/components/LegalContent";

export const metadata: Metadata = {
  title: "Legal and disclosures | Lunar Finis",
  description:
    "Our registration, how we are paid, your money, privacy policy, terms of use and how to make a complaint.",
};

const TITLE = "Legal and disclosures";
const BODY = "The important small print, written plainly.";

export default function Legal() {
  return (
    <main>
      <section className="border-b border-line bg-panel/60 px-5 py-14 md:hidden">
        <p className="font-medium text-moon">Legal</p>
        <h1 className="mt-3 font-display text-[34px] font-semibold leading-tight">
          {TITLE}
        </h1>
        <p className="mt-4 text-lg text-muted">{BODY}</p>
      </section>
      <div className="hidden md:block">
        <PageHero eyebrow="Legal" title={TITLE} body={BODY} />
      </div>

      <LegalContent />
    </main>
  );
}