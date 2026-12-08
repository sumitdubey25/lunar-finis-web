"use client";

import { useEffect, useState } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";

export function DownloadButton({
  size = "lg",
  variant = "button",
}: {
  size?: "lg" | "sm";
  variant?: "button" | "pill";
}) {
  const [href, setHref] = useState(PLAY_STORE_URL);

  useEffect(() => {
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) setHref(APP_STORE_URL);
  }, []);

  if (variant === "pill") {
    return (
      <a
        href={href}
        className="rounded-full bg-action px-5 py-2 text-sm font-semibold text-white active:bg-moon"
      >
        Get
      </a>
    );
  }

  return (
    <a
      href={href}
      className={`flex w-full items-center justify-center gap-3 rounded-full bg-action font-semibold text-white shadow-lg shadow-moon/20 active:bg-moon ${
        size === "lg" ? "h-16 text-lg" : "h-14 text-base"
      }`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
      </svg>
      Download the app
    </a>
  );
}