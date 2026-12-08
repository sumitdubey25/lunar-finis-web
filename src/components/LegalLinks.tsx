"use client";

import { useState } from "react";
import { LegalModal } from "./LegalModal";
import { privacy, terms } from "@/lib/legal";

export function LegalLinks() {
  const [open, setOpen] = useState<"privacy" | "terms" | null>(null);
  const doc = open === "privacy" ? privacy : open === "terms" ? terms : null;

  return (
    <>
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => setOpen("privacy")}
          className="underline underline-offset-4 transition hover:text-ink"
        >
          Privacy policy
        </button>
        <button
          type="button"
          onClick={() => setOpen("terms")}
          className="underline underline-offset-4 transition hover:text-ink"
        >
          Terms
        </button>
      </div>
      <LegalModal doc={doc} onClose={() => setOpen(null)} />
    </>
  );
}