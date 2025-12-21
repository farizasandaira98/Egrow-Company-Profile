"use client";

import { useParams } from "next/navigation";
import * as React from "react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedProjects } from "@/lib/admin/seeds";
import { ensureStorageSeed } from "@/lib/admin/storage";
import type { AdminProject } from "@/lib/admin/types";
import { formatDateTime } from "@/lib/format";
import { cn } from "@/lib/cn";

function statusBadge(status: AdminProject["status"]) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    status === "published"
      ? "border-success/25 bg-success/10 text-success"
      : "border-border bg-surface-2 text-muted",
  );
}

export default function AdminPortfolioPreviewPage() {
  const params = useParams<{ id: string }>();
  const id = typeof params?.id === "string" ? params.id : "";

  const [ready, setReady] = React.useState(false);
  const [project, setProject] = React.useState<AdminProject | null>(null);

  React.useEffect(() => {
    const list = ensureStorageSeed<AdminProject[]>(
      adminStorageKeys.projects,
      seedProjects,
    );
    setProject(list.find((p) => p.id === id) ?? null);
    setReady(true);
  }, [id]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Preview Portofolio
          </h1>
          <p className="text-sm leading-7 text-muted">
            Preview detail proyek sebelum dipublish. Pada implementasi production, halaman ini bisa dipakai untuk review internal.
          </p>
        </div>
        <ButtonLink href="/admin/portofolio" variant="secondary" size="sm">
          Kembali
        </ButtonLink>
      </header>

      {!ready ? (
        <Card className="p-7">
          <div className="grid gap-4">
            <Skeleton className="h-8 w-2/3 rounded-xl" />
            <Skeleton className="h-5 w-1/2 rounded-xl" />
            <Skeleton className="h-40 w-full rounded-3xl" />
          </div>
        </Card>
      ) : !project ? (
        <Card className="p-7">
          <p className="font-display text-lg font-semibold tracking-tight text-text">
            Proyek tidak ditemukan
          </p>
          <p className="mt-2 text-sm leading-7 text-muted">
            Item mungkin sudah dihapus atau ID tidak valid.
          </p>
          <div className="mt-5">
            <ButtonLink href="/admin/portofolio" variant="primary" size="sm">
              Kembali ke daftar
            </ButtonLink>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="p-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{project.category}</Badge>
              <span className={statusBadge(project.status)}>{project.status}</span>
              <Badge>
                {project.location} • {project.year}
              </Badge>
            </div>

            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text">
              {project.title}
            </h2>
            <p className="mt-2 text-sm leading-7 text-muted">{project.summary}</p>

            <div className="mt-6 grid gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Deskripsi
              </p>
              <p className="text-sm leading-7 text-muted whitespace-pre-wrap">
                {project.description}
              </p>
            </div>

            <div className="mt-8 grid gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Scope pekerjaan
              </p>
              {project.scope.length === 0 ? (
                <p className="text-sm text-muted">Belum ada scope.</p>
              ) : (
                <ul className="grid gap-2 text-sm text-muted">
                  {project.scope.map((s) => (
                    <li key={s} className="flex gap-2">
                      <span className="mt-2 h-2 w-2 rounded-full bg-accent" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Metadata
              </p>
              <div className="mt-4 grid gap-3 text-sm text-muted">
                <div className="flex items-center justify-between gap-4">
                  <span>Slug</span>
                  <span className="font-mono text-text">{project.slug}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Update</span>
                  <span className="text-text">{formatDateTime(project.updatedAt)}</span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.length === 0 ? (
                  <p className="text-sm text-muted">Belum ada tag.</p>
                ) : (
                  project.tags.map((t) => <Badge key={t}>{t}</Badge>)
                )}
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Gallery
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                Placeholder gallery. Upload aset di Media Library, lalu tempel URL di field gallery.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.gallery.length === 0 ? (
                  <div className="rounded-2xl border border-border bg-surface-2/40 p-4 text-sm text-muted">
                    Belum ada gambar.
                  </div>
                ) : (
                  project.gallery.slice(0, 6).map((url) => (
                    <div
                      key={url}
                      className="overflow-hidden rounded-2xl border border-border bg-surface-2/40"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt="" className="h-32 w-full object-cover" />
                    </div>
                  ))
                )}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

