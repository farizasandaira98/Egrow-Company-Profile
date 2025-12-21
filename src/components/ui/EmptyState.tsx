import * as React from "react";
import { cn } from "@/lib/cn";
import { Card } from "./Card";

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("p-8 text-center", className)}>
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-border bg-surface-2 text-text">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
          <path
            d="M7 7h10M7 12h8M7 17h10"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-text">
        {title}
      </h3>
      {description ? (
        <p className="mt-2 text-sm leading-7 text-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </Card>
  );
}

