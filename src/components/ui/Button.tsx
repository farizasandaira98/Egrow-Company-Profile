import Link from "next/link";
import * as React from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight " +
  "transition-[transform,box-shadow,background-color,border-color,color,filter] duration-300 ease-out-premium " +
  "active:translate-y-[1px] disabled:pointer-events-none disabled:opacity-55 disabled:shadow-none disabled:active:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-[0_14px_44px_rgba(45,91,255,0.22)] hover:shadow-[0_18px_60px_rgba(45,91,255,0.30)] hover:brightness-[1.02]",
  secondary:
    "border border-border bg-surface/70 text-text shadow-sm backdrop-blur hover:bg-surface hover:border-[color:var(--ring)] hover:shadow-[0_16px_50px_rgba(11,18,32,0.10)]",
  outline:
    "border border-border bg-transparent text-text hover:bg-surface-2 hover:border-[color:var(--ring)]",
  ghost: "text-text hover:bg-surface-2 active:translate-y-[1px]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  ...props
}: React.ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
