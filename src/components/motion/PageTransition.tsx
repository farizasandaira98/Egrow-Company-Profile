"use client";

import { usePathname } from "next/navigation";
import * as React from "react";
import { cn } from "@/lib/cn";

export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <div key={pathname} className={cn("page-enter", className)}>
      {children}
    </div>
  );
}

