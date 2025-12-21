"use client";

import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Badge } from "@/components/ui/Badge";
import { adminLogout, getAdminUser } from "@/lib/admin/auth";
import { cn } from "@/lib/cn";
import { roleLabel } from "@/lib/admin/permissions";
import { findAdminNavItem } from "@/lib/admin/nav";

function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AdminTopbar({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = getAdminUser();
  const current = findAdminNavItem(pathname);

  return (
    <div className="sticky top-0 z-20 border-b border-border bg-bg/75 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/70 text-text",
              "shadow-sm hover:bg-surface lg:hidden",
            )}
            aria-label="Buka sidebar"
            onClick={onMenu}
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/admin/dashboard"
                className="text-xs font-semibold uppercase tracking-[0.18em] text-muted hover:text-text"
              >
                Admin
              </Link>
              <span className="text-xs text-muted">/</span>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {current?.label ?? "Panel"}
              </p>
            </div>
            <p className="text-sm font-medium text-text">Ergrow Admin Panel</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <Badge className="hidden sm:inline-flex">
              <span className="font-medium text-text">{user.email}</span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span>{roleLabel(user.role)}</span>
            </Badge>
          ) : null}
          <ThemeToggle className="hidden sm:inline-flex" />
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm font-medium text-text transition-colors hover:bg-surface-2"
            onClick={() => {
              adminLogout();
              router.replace("/admin/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

