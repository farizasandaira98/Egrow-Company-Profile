import * as React from "react";
import { cn } from "@/lib/cn";

export function StickySaveBar({
  left,
  right,
  className,
}: {
  left?: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="min-w-0">{left}</div>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        {right}
      </div>
    </div>
  );
}

