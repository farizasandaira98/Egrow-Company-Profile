import * as React from "react";
import { cn } from "@/lib/cn";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-sm font-medium text-text", className)}
      {...props}
    />
  );
}

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm text-text shadow-sm",
        "transition-[border-color,box-shadow,background-color] duration-300 ease-out-premium",
        "placeholder:text-muted/70 hover:border-[color:color-mix(in_srgb,var(--ring)_55%,var(--border))] hover:bg-surface/90",
        "focus:border-[color:var(--ring)] focus:outline-none focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--ring)_30%,transparent)]",
        className,
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full resize-y rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text shadow-sm",
        "transition-[border-color,box-shadow,background-color] duration-300 ease-out-premium",
        "placeholder:text-muted/70 hover:border-[color:color-mix(in_srgb,var(--ring)_55%,var(--border))] hover:bg-surface/90",
        "focus:border-[color:var(--ring)] focus:outline-none focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--ring)_30%,transparent)]",
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full appearance-none rounded-xl border border-border bg-surface px-4 text-sm text-text shadow-sm",
        "transition-[border-color,box-shadow,background-color] duration-300 ease-out-premium",
        "cursor-pointer hover:border-[color:color-mix(in_srgb,var(--ring)_55%,var(--border))] hover:bg-surface/90",
        "focus:border-[color:var(--ring)] focus:outline-none focus:shadow-[0_0_0_4px_color-mix(in_srgb,var(--ring)_30%,transparent)]",
        className,
      )}
      {...props}
    />
  );
}
