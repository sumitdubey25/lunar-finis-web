import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Logo />
            <p className="mt-3 text-muted">Find SIPs that fit you.</p>
          </div>
          <div className="flex gap-8 text-muted">
            <Link href="/how-it-works" className="hover:text-ink">How it works</Link>
            <Link href="/how-we-earn" className="hover:text-ink">How we earn</Link>
            <Link href="/legal" className="hover:text-ink">Legal</Link>
          </div>
        </div>
        <p className="mt-10 text-sm text-muted">
          Mutual fund investments are subject to market risks. Read all scheme
          related documents carefully.
        </p>
        <p className="mt-2 text-sm text-muted">
          Lunar Finis, AMFI-registered Mutual Fund Distributor · ARN [YOUR ARN]
        </p>
      </div>
    </footer>
  );
}