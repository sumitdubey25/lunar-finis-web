"use client";

import { useEffect, useState } from "react";

const W = 300;
const H = 620;

export function IPhone({
  children,
  reserve = 140,
}: {
  children: React.ReactNode;
  reserve?: number;
}) {
  const [s, setS] = useState(1);

  useEffect(() => {
    const fit = () =>
      setS(
        Math.max(
          0.6,
          Math.min(1, (window.innerHeight - reserve) / H, (window.innerWidth - 40) / W)
        )
      );
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [reserve]);

  return (
    <div className="mx-auto" style={{ width: W * s, height: H * s }}>
      <div
        className="relative"
        style={{
          width: W,
          height: H,
          transform: `scale(${s})`,
          transformOrigin: "top left",
        }}
      >
        {/* side buttons */}
        <span className="absolute -left-[3px] top-[100px] h-8 w-[3px] rounded-l bg-[#2a2e2a]" />
        <span className="absolute -left-[3px] top-[150px] h-14 w-[3px] rounded-l bg-[#2a2e2a]" />
        <span className="absolute -left-[3px] top-[215px] h-14 w-[3px] rounded-l bg-[#2a2e2a]" />
        <span className="absolute -right-[3px] top-[170px] h-20 w-[3px] rounded-r bg-[#2a2e2a]" />

        {/* titanium-style frame */}
        <div className="h-full w-full rounded-[52px] bg-[#1b1f1b] p-[9px] shadow-2xl shadow-moon/30 ring-1 ring-black/50">
          <div className="relative h-full w-full overflow-hidden rounded-[43px] bg-ground text-ink">
            {/* status bar */}
            <div className="absolute inset-x-0 top-0 z-20 flex h-12 items-center justify-between px-7 text-[13px] font-semibold">
              <span>9:41</span>
              <span className="flex items-center gap-1.5">
                <svg width="17" height="12" viewBox="0 0 17 13" fill="currentColor">
                  <rect x="0" y="9" width="3" height="4" rx=".8" />
                  <rect x="4.7" y="6" width="3" height="7" rx=".8" />
                  <rect x="9.4" y="3" width="3" height="10" rx=".8" />
                  <rect x="14" y="0" width="3" height="13" rx=".8" />
                </svg>
                <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M1.5 4.2a9 9 0 0 1 13 0M4 6.9a5.6 5.6 0 0 1 8 0M6.6 9.6a2 2 0 0 1 2.8 0" />
                </svg>
                <svg width="26" height="13" viewBox="0 0 26 13" fill="none" stroke="currentColor">
                  <rect x=".5" y=".5" width="22" height="12" rx="3.5" />
                  <rect x="2.5" y="2.5" width="18" height="8" rx="1.8" fill="currentColor" stroke="none" />
                  <rect x="24" y="4.5" width="1.6" height="4" rx=".8" fill="currentColor" stroke="none" />
                </svg>
              </span>
            </div>

            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-[10px] z-30 h-[26px] w-[88px] -translate-x-1/2 rounded-full bg-black" />

            <div className="h-full pt-12">{children}</div>

            {/* home indicator */}
            <div className="absolute inset-x-0 bottom-2 z-30 flex justify-center">
              <span className="h-[5px] w-28 rounded-full bg-ink/80" />
            </div>

            {/* glass glare */}
            <div className="pointer-events-none absolute inset-0 z-40 rounded-[43px] bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}