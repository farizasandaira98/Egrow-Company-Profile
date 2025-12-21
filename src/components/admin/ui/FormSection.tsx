import * as React from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export function FormSection({
  title,
  description,
  right,
  children,
  className,
}: {
  title: string;
  description?: string;
  right?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("p-5", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-text">{title}</p>
          {description ? (
            <p className="text-sm leading-7 text-muted">{description}</p>
          ) : null}
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      <div className="mt-5 grid gap-4">{children}</div>
    </Card>
  );
}

