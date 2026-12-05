import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  body,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center" : ""}>
      <p className={`font-medium ${dark ? "text-[#8FD19A]" : "text-moon"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 max-w-2xl font-display text-3xl font-semibold md:text-4xl ${
          center ? "mx-auto" : ""
        }`}
      >
        {title}
      </h2>
      {body && (
        <p
          className={`mt-4 max-w-xl ${dark ? "text-white/70" : "text-muted"} ${
            center ? "mx-auto" : ""
          }`}
        >
          {body}
        </p>
      )}
    </Reveal>
  );
}