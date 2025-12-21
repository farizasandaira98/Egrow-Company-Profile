"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { Skeleton } from "@/components/ui/Skeleton";

export type Column<T> = {
  header: string;
  className?: string;
  cell: (row: T) => React.ReactNode;
};

function isInteractiveTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      "a,button,input,select,textarea,[role='button'],[data-row-click='ignore']",
    ),
  );
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading = false,
  skeletonRows = 6,
  emptyTitle = "Belum ada data",
  emptyDescription = "Coba ubah filter, atau tambahkan item baru.",
  emptyAction,
  onRowClick,
  select,
}: {
  columns: Array<Column<T>>;
  rows: T[];
  rowKey: (row: T) => string;
  loading?: boolean;
  skeletonRows?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  onRowClick?: (row: T) => void;
  select?: {
    selectedIds: ReadonlySet<string>;
    onChange: (next: Set<string>) => void;
    ariaLabel?: string;
  };
}) {
  const headerCheckboxRef = React.useRef<HTMLInputElement | null>(null);
  const rowIds = React.useMemo(() => rows.map((r) => rowKey(r)), [rowKey, rows]);
  const allSelected = select
    ? rowIds.length > 0 && rowIds.every((id) => select.selectedIds.has(id))
    : false;
  const someSelected = select
    ? rowIds.some((id) => select.selectedIds.has(id)) && !allSelected
    : false;

  React.useEffect(() => {
    if (!select) return;
    if (!headerCheckboxRef.current) return;
    headerCheckboxRef.current.indeterminate = someSelected;
  }, [select, someSelected]);

  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-surface/70">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-border/80 bg-surface-2/50">
          <tr>
            {select ? (
              <th className="w-[56px] px-5 py-3">
                <input
                  ref={headerCheckboxRef}
                  type="checkbox"
                  aria-label={select.ariaLabel ?? "Pilih semua"}
                  className="h-4 w-4 accent-[color:var(--accent)]"
                  checked={allSelected}
                  onChange={() => {
                    const next = new Set(select.selectedIds);
                    if (allSelected) rowIds.forEach((id) => next.delete(id));
                    else rowIds.forEach((id) => next.add(id));
                    select.onChange(next);
                  }}
                  data-row-click="ignore"
                />
              </th>
            ) : null}
            {columns.map((c) => (
              <th
                key={c.header}
                className={cn(
                  "px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted",
                  c.className,
                )}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: skeletonRows }).map((_, idx) => (
                <tr
                  key={`skeleton-${idx}`}
                  className="border-b border-border/70 last:border-b-0"
                >
                  {select ? (
                    <td className="w-[56px] px-5 py-4 align-top">
                      <Skeleton className="h-4 w-4 rounded" />
                    </td>
                  ) : null}
                  {columns.map((c, colIdx) => (
                    <td
                      key={`${c.header}-${colIdx}`}
                      className={cn("px-5 py-4 align-top", c.className)}
                    >
                      <div className="grid gap-2">
                        <Skeleton className={cn("h-4 w-full", colIdx === 0 ? "max-w-[28rem]" : "max-w-[12rem]")} />
                        {colIdx === 0 ? (
                          <Skeleton className="h-3 w-full max-w-[22rem] rounded-lg opacity-80" />
                        ) : null}
                      </div>
                    </td>
                  ))}
                </tr>
              ))
            : rows.map((row) => {
                const id = rowKey(row);
                const selected = select ? select.selectedIds.has(id) : false;
                return (
                  <tr
                    key={id}
                    className={cn(
                      "border-b border-border/70 transition-colors duration-300 ease-out-premium last:border-b-0",
                      selected ? "bg-surface-2/55" : "hover:bg-surface-2/40",
                      onRowClick ? "cursor-pointer" : "",
                    )}
                    tabIndex={onRowClick ? 0 : undefined}
                    onClick={(e) => {
                      if (!onRowClick) return;
                      if (isInteractiveTarget(e.target)) return;
                      onRowClick(row);
                    }}
                    onKeyDown={(e) => {
                      if (!onRowClick) return;
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      onRowClick(row);
                    }}
                  >
                    {select ? (
                      <td className="w-[56px] px-5 py-4 align-top">
                        <input
                          type="checkbox"
                          className="h-4 w-4 accent-[color:var(--accent)]"
                          checked={selected}
                          onChange={() => {
                            const next = new Set(select.selectedIds);
                            if (selected) next.delete(id);
                            else next.add(id);
                            select.onChange(next);
                          }}
                          aria-label="Pilih baris"
                          data-row-click="ignore"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                    ) : null}
                    {columns.map((c) => (
                      <td
                        key={c.header}
                        className={cn("px-5 py-4 align-top", c.className)}
                      >
                        {c.cell(row)}
                      </td>
                    ))}
                  </tr>
                );
              })}
          {!loading && rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (select ? 1 : 0)}
                className="px-5 py-12"
              >
                <div className="mx-auto max-w-md text-center">
                  <p className="font-display text-lg font-semibold tracking-tight text-text">
                    {emptyTitle}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {emptyDescription}
                  </p>
                  {emptyAction ? (
                    <div className="mt-5 flex justify-center">{emptyAction}</div>
                  ) : null}
                </div>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
