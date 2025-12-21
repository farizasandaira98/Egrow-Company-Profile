"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { defaultAdminRoute, getAdminUser, isAdminAuthed } from "@/lib/admin/auth";

export default function AdminIndexPage() {
  const router = useRouter();

  React.useEffect(() => {
    if (!isAdminAuthed()) {
      router.replace("/admin/login");
      return;
    }
    const role = getAdminUser()?.role ?? "super_admin";
    router.replace(defaultAdminRoute(role));
  }, [router]);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-sm text-muted">
      Mengalihkan...
    </div>
  );
}
