"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/layout/Logo";
import { useToast } from "@/components/ui/Toast";
import { getAdminUser } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { adminNav } from "@/lib/admin/nav";

export function AdminSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { toast } = useToast();
  const pathname = usePathname();
  const user = getAdminUser();
  const role = user?.role ?? "editor";

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen w-[292px] border-r border-border bg-surface/80 backdrop-blur",
        "transition-transform lg:sticky lg:translate-x-0",
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}
    >
      <div className="flex h-16 items-center justify-between px-5">
        <Logo variant="mark" />
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text hover:bg-surface-2 lg:hidden"
          onClick={onClose}
          aria-label="Tutup"
        >
          ✕
        </button>
      </div>

      <nav className="px-4 py-4">
        <p className="px-3 pb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Admin Panel
        </p>
        <div className="grid gap-1">
          {adminNav.map((item, idx) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            const allowed = hasPermission(role, item.permission);
            const showGroup =
              idx === 0 || adminNav[idx - 1]?.group !== item.group;

            return (
              <React.Fragment key={item.href}>
                {showGroup ? (
                  <p className="mt-4 px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    {item.group}
                  </p>
                ) : null}

                {allowed ? (
                  <Link
                    href={item.href}
                    className={cn(
                      "rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
                      active
                        ? "bg-surface-2 text-text"
                        : "text-muted hover:bg-surface-2 hover:text-text",
                    )}
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      toast({
                        variant: "info",
                        title: "Akses dibatasi",
                        description: "Menu ini hanya tersedia untuk Super Admin.",
                      });
                    }}
                    className={cn(
                      "w-full rounded-2xl px-3 py-2 text-left text-sm font-medium",
                      "border border-transparent text-muted/70",
                      "transition-[background-color,border-color,transform] duration-300 ease-out-premium",
                      "cursor-not-allowed opacity-70",
                      active ? "bg-surface-2/40" : "hover:bg-surface-2/30",
                    )}
                    aria-disabled="true"
                    title="Hanya Super Admin"
                  >
                    <span className="inline-flex items-center justify-between gap-3">
                      <span>{item.label}</span>
                      <span className="text-xs text-muted">⛔</span>
                    </span>
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-border bg-surface/60 p-4 text-sm text-muted">
          <p className="font-medium text-text">Quick links</p>
          <div className="mt-3 grid gap-2">
            <Link className="underline hover:text-text" href="/">
              Lihat website
            </Link>
            <Link className="underline hover:text-text" href="/kontak">
              Halaman kontak
            </Link>
          </div>
        </div>
      </nav>
    </aside>
  );
}
