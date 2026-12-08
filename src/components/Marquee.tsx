import { MoonPhase } from "./MoonPhase";

type Item = { name: string; hint: string };

const rowOne: Item[] = [
  { name: "Index funds", hint: "Follow a market list" },
  { name: "Flexi cap funds", hint: "Manager picks any size" },
  { name: "Debt funds", hint: "Lend to firms and government" },
  { name: "Hybrid funds", hint: "Shares and debt in one" },
  { name: "Tax saving funds", hint: "3-year lock-in" },
  { name: "Liquid funds", hint: "Park cash for a short time" },
];

const rowTwo: Item[] = [
  { name: "Large cap funds", hint: "Big, established companies" },
  { name: "Mid cap funds", hint: "Medium-sized companies" },
  { name: "Small cap funds", hint: "Smaller, faster-moving companies" },
  { name: "Corporate bond funds", hint: "Lend to high-rated companies" },
  { name: "Overnight funds", hint: "Lend for a single day" },
  { name: "Balanced advantage funds", hint: "Shift between shares and debt" },
];

const phases = ["crescent", "half", "full"] as const;

function Row({
  items,
  reverse = false,
  seconds,
}: {
  items: Item[];
  reverse?: boolean;
  seconds: number;
}) {
  const doubled = [...items, ...items];
  return (
    <div
      className="group/m overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div
        className={`flex w-max motion-reduce:animate-none group-hover/m:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
        style={{ animation: `marquee ${seconds}s linear infinite` }}
      >
        {doubled.map((it, i) => (
          <div key={i} className="pr-4">
            <div className="group flex items-center gap-3 rounded-full border border-line bg-white py-2.5 pl-2.5 pr-6 transition duration-300 hover:-translate-y-1 hover:border-moon hover:shadow-lg hover:shadow-moon/10">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-panel">
                <MoonPhase phase={phases[i % 3]} />
              </span>
              <span className="whitespace-nowrap">
                <span className="block font-display text-base font-semibold leading-tight">
                  {it.name}
                </span>
                <span className="block text-xs text-muted">{it.hint}</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section className="border-y border-line py-12">
      {/* <p className="mb-8 text-center text-sm font-medium text-moon">
        Every kind of fund, explained in plain words
      </p> */}
      <div className="space-y-4">
        <Row items={rowOne} seconds={45} />
        <Row items={rowTwo} reverse seconds={55} />
      </div>
    </section>
  );
}