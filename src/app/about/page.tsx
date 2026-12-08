import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { DownloadButton } from "@/components/DownloadButton";
import { Stars } from "@/components/Stars";
import { MoonIcon } from "@/components/Logo";

export const metadata: Metadata = {
  title: "About | Lunar Finis",
  description:
    "Lunar Finis helps new investors find mutual fund SIPs that fit them. Meet the team.",
};

const HEADLINE = "Where Innovation Meets Investment Precision";
const INTRO =
  "Lunar Finis helps you find mutual fund SIPs that fit your monthly amount, your comfort with risk and your time horizon.";

// To show a real photo, save it in the folder public/team/ and add
// photo: "/team/keerat.png" to that person (use the file name you saved).
type Member = { name: string; role: string; photo?: string };

const team: Member[] = [
  { name: "Keerat Singh", role: "Founder & Chairman" },
  { name: "Sairaj Sawant", role: "Developer" },
  { name: "Svara Chheda", role: "Developer" },
  { name: "Sumit Dubey", role: "Developer" },
];

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

function TeamCard({ m }: { m: Member }) {
  return (
    <div className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-panel transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-moon/10">
        {m.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={m.photo}
            alt={m.name}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-panel to-line">
            <span className="font-display text-5xl font-semibold text-moon md:text-6xl">
              {initials(m.name)}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-4 font-display text-base font-semibold leading-snug md:text-lg">
        {m.name}
      </h3>
      <p className="text-sm text-muted">{m.role}</p>
    </div>
  );
}

export default function About() {
  return (
    <main>
      {/* hero: still on mobile, animated on desktop */}
      <section className="border-b border-line bg-panel/60 px-5 py-14 md:hidden">
        <p className="font-medium text-moon">About Lunar Finis</p>
        <h1 className="mt-3 font-display text-[34px] font-semibold leading-tight">
          {HEADLINE}
        </h1>
        <p className="mt-4 text-lg text-muted">{INTRO}</p>
      </section>
      <div className="hidden md:block">
        <PageHero eyebrow="About Lunar Finis" title={HEADLINE} body={INTRO} />
      </div>

      {/* founder quote */}
      <section className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <Reveal>
          <figure className="rounded-3xl border border-line bg-white p-7 md:p-12">
            <span
              aria-hidden="true"
              className="block font-display text-7xl leading-none text-moon/30"
            >
              “
            </span>
            <blockquote className="mt-2 space-y-4 font-display text-xl leading-snug md:text-2xl">
              <p>
                We believe India’s stock market is on the brink of a major
                transformation, with the new generation of investors ready to
                drive its growth and redefine how we approach wealth.
              </p>
              <p>
                With Lunar Finis, we aim to equip the new age investors with
                smarter, safer pathways to financial success.
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-moon font-display font-semibold text-white">
                KS
              </span>
              <span>
                <span className="block font-semibold">Keerat Singh</span>
                <span className="block text-sm text-muted">
                  Founder & Chairman
                </span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      {/* team */}
      <section className="border-y border-line bg-panel/60">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionHeading
            eyebrow="Our team"
            title="Meet the people building Lunar Finis"
          />
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 4) * 0.1}>
                <TeamCard m={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* closing: desktop band */}
      <div className="hidden md:block">
        <CtaBand
          title="Unlock your financial potential with us"
          body="Answer a few questions and see SIPs that fit you. You stay in control."
        />
      </div>

      {/* closing: mobile download panel */}
      <Reveal className="mx-5 mt-14 md:hidden">
        <div className="relative overflow-hidden rounded-3xl bg-deep px-6 py-10 text-white">
          <Stars />
          <div className="relative">
            <span className="text-[#8FD19A]">
              <MoonIcon size={36} />
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight">
              Unlock your financial potential with us
            </h2>
            <p className="mt-3 text-white/70">
              Download the app, answer a few questions, and see SIPs that fit
              you.
            </p>
            <div className="mt-7">
              <DownloadButton />
            </div>
          </div>
        </div>
      </Reveal>
    </main>
  );
}