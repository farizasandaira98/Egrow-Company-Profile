"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export function BulkActionsBar({
  count,
  onClear,
  children,
  className,
}: {
  count: number;
  onClear: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  if (count <= 0) return null;

  return (
    <div
      className={cn(
        "sticky top-16 z-10 rounded-3xl border border-border bg-bg/80 px-5 py-3 backdrop-blur",
        "shadow-[0_18px_60px_rgba(11,18,32,0.12)]",
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm font-medium text-text">
            {count} dipilih
          </p>
          <button
            type="button"
            onClick={onClear}
            className="text-sm text-muted underline decoration-border hover:text-text"
          >
            Bersihkan
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-2 sm:justify-end">
          {children}
        </div>
      </div>
    </div>
  );
}

