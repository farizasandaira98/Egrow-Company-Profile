import * as React from "react";
import { cn } from "@/lib/cn";

export function Card({
  interactive = false,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface/80 shadow-[0_10px_30px_rgba(11,18,32,0.08)] backdrop-blur",
        interactive
          ? "transition-[transform,box-shadow,border-color] duration-300 ease-out-premium hover:-translate-y-0.5 hover:border-[color:var(--ring)] hover:shadow-[0_22px_70px_rgba(11,18,32,0.14)]"
          : "",
        className,
      )}
      {...props}
    />
  );
}
