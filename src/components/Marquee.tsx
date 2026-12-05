import { MoonIcon } from "./Logo";

const items = [
  "Index funds",
  "Flexi cap funds",
  "Debt funds",
  "Hybrid funds",
  "Tax saving funds",
  "Liquid funds",
  "Large cap funds",
  "Small cap funds",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-line py-5">
      <div className="marquee-track flex w-max">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap pr-10 font-display text-lg text-muted"
          >
            <span className="text-moon">
              <MoonIcon size={16} />
            </span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}