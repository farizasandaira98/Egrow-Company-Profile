"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { cn } from "@/lib/cn";

export function NavLink({
  href,
  exact,
  className,
  children,
  onClick,
}: {
  href: string;
  exact?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const isActive = React.useMemo(() => {
    if (exact) return pathname === href;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }, [exact, href, pathname]);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "relative rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-text",
        "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:bg-gradient-to-r after:from-primary after:to-accent after:opacity-0 after:transition-opacity",
        isActive ? "text-text after:opacity-80" : "",
        className,
      )}
    >
      {children}
    </Link>
  );
}

