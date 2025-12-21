"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type RevealProps = {
  as?: React.ElementType;
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  once?: boolean;
  offsetY?: number;
  threshold?: number;
  rootMargin?: string;
};

export function Reveal({
  as,
  children,
  className,
  delayMs = 0,
  once = true,
  offsetY = 12,
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
}: RevealProps) {
  const Component = (as ?? "div") as React.ElementType;
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return (
    <Component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-reveal={visible ? "in" : "out"}
      className={cn("reveal", className)}
      style={
        {
          ["--reveal-delay" as string]: `${delayMs}ms`,
          ["--reveal-y" as string]: `${offsetY}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </Component>
  );
}

