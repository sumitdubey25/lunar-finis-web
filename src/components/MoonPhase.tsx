export function MoonPhase({ phase }: { phase: "crescent" | "half" | "full" }) {
  return (
    <svg
      aria-hidden="true"
      width="28"
      height="28"
      viewBox="0 0 24 24"
      className="text-moon"
    >
      {phase === "crescent" && (
        <path
          d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
          fill="currentColor"
        />
      )}
      {phase === "half" && (
        <>
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
        </>
      )}
      {phase === "full" && <circle cx="12" cy="12" r="9" fill="currentColor" />}
    </svg>
  );
}