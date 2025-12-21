"use client";

import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { getAdminUser, isAdminAuthed } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";
import { findAdminNavItem } from "@/lib/admin/nav";

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const user = getAdminUser();
    if (!isAdminAuthed() || !user) {
      router.replace("/admin/login");
      return;
    }

    const current = findAdminNavItem(pathname);
    if (
      current &&
      pathname !== "/admin/forbidden" &&
      !hasPermission(user.role, current.permission)
    ) {
      router.replace("/admin/forbidden");
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-sm text-muted">
        Memuat admin panel...
      </div>
    );
  }

  return <>{children}</>;
}
