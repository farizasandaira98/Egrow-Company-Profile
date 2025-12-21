"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type ToastVariant = "success" | "error" | "info";

export type ToastInput = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
};

type ToastItem = Required<Omit<ToastInput, "variant">> & {
  id: string;
  variant: ToastVariant;
  state: "open" | "closing";
};

type ToastContextValue = {
  toast: (input: ToastInput) => void;
};

const ToastContext = React.createContext<ToastContextValue | null>(null);

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<ToastItem[]>([]);

  const dismiss = React.useCallback((id: string) => {
    setItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, state: "closing" } : t)),
    );
    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
    }, 260);
  }, []);

  const toast = React.useCallback(
    (input: ToastInput) => {
      const id = uuid();
      const item: ToastItem = {
        id,
        title: input.title,
        description: input.description ?? "",
        durationMs: input.durationMs ?? 4200,
        variant: input.variant ?? "info",
        state: "open",
      };

      setItems((prev) => [item, ...prev].slice(0, 4));
      window.setTimeout(() => dismiss(id), item.durationMs);
    },
    [dismiss],
  );

  const value = React.useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport items={items} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

function ToastViewport({
  items,
  onDismiss,
}: {
  items: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      aria-live="polite"
      aria-relevant="additions"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-4 z-[70] flex flex-col gap-2 px-4 sm:inset-auto sm:bottom-6 sm:right-6 sm:left-auto sm:w-[420px]",
      )}
    >
      {items.map((t) => (
        <div
          key={t.id}
          data-state={t.state}
          className={cn(
            "toast pointer-events-auto relative overflow-hidden rounded-2xl border border-border bg-surface/90 p-4 shadow-[0_18px_70px_rgba(11,18,32,0.22)] backdrop-blur",
          )}
        >
          <div className="flex items-start gap-3">
            <ToastIcon variant={t.variant} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-text">{t.title}</p>
              {t.description ? (
                <p className="mt-1 text-sm leading-6 text-muted">
                  {t.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              aria-label="Tutup notifikasi"
              onClick={() => onDismiss(t.id)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/70 text-text transition-colors hover:bg-surface-2"
            >
              ✕
            </button>
          </div>
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r opacity-90",
              t.variant === "success"
                ? "from-success/30 to-accent/60"
                : t.variant === "error"
                  ? "from-danger/40 to-warning/60"
                  : "from-primary/30 to-accent/60",
            )}
          />
        </div>
      ))}
    </div>
  );
}

function ToastIcon({ variant }: { variant: ToastVariant }) {
  const base = cn(
    "grid h-10 w-10 place-items-center rounded-2xl border",
    variant === "success"
      ? "border-success/30 bg-success/10 text-success"
      : variant === "error"
        ? "border-danger/30 bg-danger/10 text-danger"
        : "border-primary/30 bg-primary/10 text-primary",
  );

  return (
    <div className={base} aria-hidden="true">
      {variant === "success" ? (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="m20 7-10 10-5-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : variant === "error" ? (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M12 8v5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 16.5h.01"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M10.3 4.6 3 18a2 2 0 0 0 1.7 3h14.6a2 2 0 0 0 1.7-3L13.7 4.6a2 2 0 0 0-3.4 0Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M12 16v-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 7.5h.01"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      )}
    </div>
  );
}

