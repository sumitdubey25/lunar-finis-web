import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <polygon points="4,2 17,9.9 12.5,12" fill="#34A853" />
      <polygon points="4,2 12.5,12 4,22" fill="#00A0FF" />
      <polygon points="4,22 12.5,12 17,14.1" fill="#EA4335" />
      <polygon points="17,9.9 20.5,12 17,14.1 12.5,12" fill="#FBBC04" />
    </svg>
  );
}

function Tile({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white text-ink shadow-sm active:scale-95"
    >
      {children}
    </a>
  );
}

export function StoreButtons({
  title,
  className = "",
  align = "center",
}: {
  title?: string;
  className?: string;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {title && <p className="mb-3 font-medium">{title}</p>}
      <div
        className={`flex items-center gap-3 ${center ? "justify-center" : ""}`}
      >
        <Tile href={APP_STORE_URL} label="Download on the App Store">
          <AppleIcon />
        </Tile>
        <Tile href={PLAY_STORE_URL} label="Get it on Google Play">
          <PlayIcon />
        </Tile>
      </div>
    </div>
  );
}