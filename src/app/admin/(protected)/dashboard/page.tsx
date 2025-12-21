"use client";

import Link from "next/link";
import * as React from "react";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { adminStorageKeys } from "@/lib/admin/keys";
import {
  seedAudit,
  seedLeads,
  seedPosts,
  seedProjects,
  seedServices,
} from "@/lib/admin/seeds";
import type { AdminAuditEvent, AdminLead } from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime } from "@/lib/format";
import { getAdminUser } from "@/lib/admin/auth";
import { hasPermission } from "@/lib/admin/permissions";

export default function AdminDashboardPage() {
  const user = getAdminUser();
  const role = user?.role ?? "editor";

  const services = useAdminCollection({
    storageKey: adminStorageKeys.services,
    seed: seedServices,
  });
  const projects = useAdminCollection({
    storageKey: adminStorageKeys.projects,
    seed: seedProjects,
  });
  const posts = useAdminCollection({
    storageKey: adminStorageKeys.posts,
    seed: seedPosts,
  });
  const leads = useAdminCollection<AdminLead>({
    storageKey: adminStorageKeys.leads,
    seed: seedLeads,
  });
  const audit = useAdminCollection<AdminAuditEvent>({
    storageKey: adminStorageKeys.audit,
    seed: seedAudit,
  });

  const ready =
    services.ready &&
    projects.ready &&
    posts.ready &&
    leads.ready &&
    audit.ready;

  const weekly = React.useMemo(() => {
    const points = Array.from({ length: 6 }).map((_, idx) => ({
      label: `W-${6 - idx}`,
      value: 0,
    }));
    if (!leads.items.length) return points;

    const now = new Date();
    const start = new Date(now);
    start.setDate(now.getDate() - 7 * 5);
    start.setHours(0, 0, 0, 0);

    leads.items.forEach((l) => {
      const ts = new Date(l.createdAt).getTime();
      const weekIndex = Math.floor((ts - start.getTime()) / (7 * 24 * 60 * 60 * 1000));
      if (weekIndex >= 0 && weekIndex < points.length) points[weekIndex].value += 1;
    });
    return points;
  }, [leads.items]);

  const maxWeekly = Math.max(1, ...weekly.map((p) => p.value));
  const recent = React.useMemo(() => audit.items.slice(0, 6), [audit.items]);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
          Dashboard Overview
        </h1>
        <p className="text-sm leading-7 text-muted">
          Ringkasan konten dan aktivitas. Demo ini memakai localStorage; untuk production, sambungkan ke API/database + audit trail yang aman.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          {
            label: "Total Artikel",
            value: posts.items.length,
            href: "/admin/artikel",
            perm: "posts.manage" as const,
          },
          {
            label: "Total Portofolio",
            value: projects.items.length,
            href: "/admin/portofolio",
            perm: "portfolio.manage" as const,
          },
          {
            label: "Total Leads",
            value: leads.items.length,
            href: "/admin/leads",
            perm: "leads.manage" as const,
          },
          {
            label: "Total Layanan",
            value: services.items.length,
            href: "/admin/layanan",
            perm: "services.manage" as const,
          },
        ].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={hasPermission(role, item.perm) ? "group" : "group pointer-events-none opacity-60"}
            aria-disabled={!hasPermission(role, item.perm)}
            title={
              hasPermission(role, item.perm)
                ? undefined
                : "Menu ini hanya untuk Super Admin"
            }
          >
            <Card interactive className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {item.label}
              </p>
              <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-text">
                {ready ? item.value : "—"}
              </p>
              <p className="mt-2 text-sm text-muted group-hover:text-text">
                Buka detail
              </p>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-7">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-xl font-semibold tracking-tight text-text">
                Tren Leads (6 minggu)
              </h2>
              <p className="text-sm leading-7 text-muted">
                Placeholder grafik sederhana untuk memantau jumlah lead masuk per minggu.
              </p>
            </div>
            <Badge className="hidden sm:inline-flex">
              {ready ? `${leads.items.length} total` : "—"}
            </Badge>
          </div>

          <div className="mt-6 grid grid-cols-6 gap-3">
            {weekly.map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-2">
                <div className="relative h-28 w-full overflow-hidden rounded-2xl border border-border bg-surface-2/40">
                  <div
                    className="absolute inset-x-0 bottom-0 rounded-2xl bg-gradient-to-t from-primary/35 to-accent/35"
                    style={{
                      height: `${Math.max(8, Math.round((p.value / maxWeekly) * 100))}%`,
                    }}
                  />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                  {p.label}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-7">
          <h2 className="font-display text-xl font-semibold tracking-tight text-text">
            Aktivitas Terakhir
          </h2>
          <p className="mt-2 text-sm leading-7 text-muted">
            Catatan perubahan: siapa mengubah apa, dan kapan.
          </p>

          <div className="mt-6 grid gap-3">
            {!ready ? (
              <p className="text-sm text-muted">Memuat aktivitas...</p>
            ) : recent.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface-2/40 p-5 text-sm text-muted">
                Belum ada aktivitas tercatat. Audit log akan terisi saat CRUD dan login/logout dicatat.
              </div>
            ) : (
              recent.map((e) => (
                <div
                  key={e.id}
                  className="rounded-2xl border border-border bg-surface/60 p-4"
                >
                  <p className="text-sm font-semibold text-text">{e.message}</p>
                  <p className="mt-1 text-xs text-muted">
                    {e.actorEmail} • {formatDateTime(e.createdAt)}
                  </p>
                </div>
              ))
            )}
          </div>

          <div className="mt-5">
            <ButtonLink href="/admin/audit" variant="secondary" size="sm">
              Buka Audit Log
            </ButtonLink>
          </div>
        </Card>
      </div>

      <Card className="p-7">
        <h2 className="font-display text-xl font-semibold tracking-tight text-text">
          Quick actions
        </h2>
        <p className="mt-2 text-sm leading-7 text-muted">
          Aksi cepat untuk memperbarui konten yang paling sering dilihat calon klien B2B.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href="/admin/artikel"
            variant="primary"
            size="sm"
            className={!hasPermission(role, "posts.manage") ? "pointer-events-none opacity-60" : ""}
            aria-disabled={!hasPermission(role, "posts.manage")}
          >
            Tambah Artikel
          </ButtonLink>
          <ButtonLink
            href="/admin/portofolio"
            variant="secondary"
            size="sm"
            className={!hasPermission(role, "portfolio.manage") ? "pointer-events-none opacity-60" : ""}
            aria-disabled={!hasPermission(role, "portfolio.manage")}
          >
            Tambah Portofolio
          </ButtonLink>
          <ButtonLink
            href="/admin/layanan"
            variant="secondary"
            size="sm"
            className={!hasPermission(role, "services.manage") ? "pointer-events-none opacity-60" : ""}
            aria-disabled={!hasPermission(role, "services.manage")}
          >
            Tambah Layanan
          </ButtonLink>
        </div>
      </Card>
    </div>
  );
}
