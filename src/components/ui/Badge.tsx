import * as React from "react";
import { cn } from "@/lib/cn";

export function Badge({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs text-muted backdrop-blur",
        "transition-colors duration-300 ease-out-premium",
        className,
      )}
      {...props}
    />
  );
}
