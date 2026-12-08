function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const rand = seeded(7);
const stars = Array.from({ length: 40 }, () => ({
  x: Number((rand() * 100).toFixed(2)),
  y: Number((rand() * 100).toFixed(2)),
  size: Number((1 + rand() * 2).toFixed(2)),
  delay: Number((rand() * 4).toFixed(2)),
}));

export function Stars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {stars.map((s, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-[#ffffff]"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}