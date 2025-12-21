"use client";

import * as React from "react";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getAdminUser } from "@/lib/admin/auth";
import { roleLabel } from "@/lib/admin/permissions";

export default function AdminForbiddenPage() {
  const user = getAdminUser();

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
          Akses Dibatasi
        </h1>
        <p className="text-sm leading-7 text-muted">
          Menu yang Anda buka membutuhkan izin tambahan. Jika Anda merasa ini
          seharusnya bisa diakses, minta Super Admin untuk menyesuaikan hak
          akses.
        </p>
      </header>

      <Card className="p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Status akun
            </p>
            {user ? (
              <div className="flex flex-wrap items-center gap-2">
                <Badge>
                  <span className="font-medium text-text">{user.email}</span>
                </Badge>
                <Badge>{roleLabel(user.role)}</Badge>
              </div>
            ) : (
              <p className="text-sm text-muted">Memuat akun...</p>
            )}
            <p className="text-sm leading-7 text-muted">
              Editor hanya dapat mengakses Artikel/Insight dan Portofolio.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/admin/artikel" variant="primary" size="sm">
              Kelola Artikel
            </ButtonLink>
            <ButtonLink href="/admin/portofolio" variant="secondary" size="sm">
              Kelola Portofolio
            </ButtonLink>
          </div>
        </div>
      </Card>
    </div>
  );
}

