"use client";

import { useEffect, useState } from "react";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";

function AppleMark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function PlayMark({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <polygon points="4,2 17,9.9 12.5,12" fillOpacity="0.9" />
      <polygon points="4,2 12.5,12 4,22" fillOpacity="1" />
      <polygon points="4,22 12.5,12 17,14.1" fillOpacity="0.8" />
      <polygon points="17,9.9 20.5,12 17,14.1 12.5,12" fillOpacity="0.65" />
    </svg>
  );
}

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

  const big = size === "lg";
  const iconBox = `flex items-center justify-center text-white ${
    big ? "h-10 w-9" : "h-9 w-8"
  }`;

  return (
    <div className="flex w-full justify-center">
      <div
        className={`flex items-center rounded-full bg-action text-white shadow-lg shadow-moon/20 ${
          big ? "h-14 gap-4 pl-6 pr-3" : "h-12 gap-3 pl-5 pr-2.5"
        }`}
      >
        <a
          href={href}
          className={`font-semibold ${big ? "text-base" : "text-[15px]"}`}
        >
          Download the app
        </a>

        <div className="flex items-center">
          <a
            href={APP_STORE_URL}
            aria-label="Download on the App Store"
            className={iconBox}
          >
            <AppleMark size={big ? 22 : 20} />
          </a>
          <a
            href={PLAY_STORE_URL}
            aria-label="Get it on Google Play"
            className={iconBox}
          >
            <PlayMark size={big ? 20 : 18} />
          </a>
        </div>
      </div>
    </div>
  );
}