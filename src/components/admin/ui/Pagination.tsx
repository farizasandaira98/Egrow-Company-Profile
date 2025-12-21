"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const canPrev = page > 1;
  const canNext = page < totalPages;

  const pages = React.useMemo(() => {
    const result: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);
    for (let p = start; p <= end; p++) result.push(p);
    return result;
  }, [page, totalPages]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-muted">
        Halaman {page} dari {totalPages} • Total {total} item
      </p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={!canPrev}
          onClick={() => onPageChange(page - 1)}
          className={cn(
            "h-9 rounded-full border border-border bg-surface px-4 text-sm font-medium text-text",
            "transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-premium",
            "disabled:opacity-50 hover:bg-surface-2 hover:border-[color:var(--ring)] hover:shadow-sm",
          )}
        >
          Prev
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={cn(
              "h-9 w-10 rounded-full border border-border text-sm font-medium",
              "transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-premium",
              p === page
                ? "border-[color:var(--ring)] bg-surface text-text shadow-sm"
                : "bg-surface/60 text-muted hover:bg-surface-2 hover:border-[color:var(--ring)] hover:text-text",
            )}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          disabled={!canNext}
          onClick={() => onPageChange(page + 1)}
          className={cn(
            "h-9 rounded-full border border-border bg-surface px-4 text-sm font-medium text-text",
            "transition-[background-color,border-color,box-shadow,transform] duration-300 ease-out-premium",
            "disabled:opacity-50 hover:bg-surface-2 hover:border-[color:var(--ring)] hover:shadow-sm",
          )}
        >
          Next
        </button>
      </div>
    </div>
  );
}
