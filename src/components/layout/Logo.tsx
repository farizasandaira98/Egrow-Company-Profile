import Link from "next/link";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

export function Logo({
  className,
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "mark";
}) {
  return (
    <Link
      href="/"
      aria-label={site.name}
      className={cn("flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-2xl border border-border bg-gradient-to-br from-primary to-accent",
          "text-primary-foreground shadow-[0_12px_40px_rgba(45,91,255,0.22)]",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path
            d="M7 7h10M7 12h8M7 17h10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {variant === "full" ? (
        <span className="leading-tight">
          <span className="block font-display text-sm font-semibold tracking-tight text-text sm:text-base">
            Ergrow
            <span className="text-transparent">.</span>
          </span>
          <span className="block text-xs text-muted">Technology Solutions</span>
        </span>
      ) : null}
    </Link>
  );
}
