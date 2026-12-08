import Link from "next/link";
import { Reveal } from "./Reveal";
import { Stars } from "./Stars";

export function CtaBand({
  title = "Don't Just Watch Others Grow — Start Your Investment Journey Now!",
  body = "Ready To Find Your Perfect SIP?",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-moon px-8 py-14 text-center text-white md:px-16">
          <Stars />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold md:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/80">{body}</p>
            <Link
              href="/#download"
              className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-medium text-moon transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Get the app
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}