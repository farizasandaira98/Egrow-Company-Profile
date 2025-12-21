"use client";

import * as React from "react";
import { ConfirmDialog } from "@/components/admin/ui/ConfirmDialog";
import { DataTable, type Column } from "@/components/admin/ui/DataTable";
import { Pagination } from "@/components/admin/ui/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Label, Select } from "@/components/ui/Field";
import { Skeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedMedia } from "@/lib/admin/seeds";
import type { AdminMediaItem, AdminMediaKind } from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatBytes, formatDateTime, slugify } from "@/lib/format";

const PAGE_SIZE = 12;

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function kindFromMime(mime: string): AdminMediaKind {
  if (mime.startsWith("image/")) return "image";
  if (mime === "application/pdf") return "pdf";
  return "other";
}

function kindBadge(kind: AdminMediaKind) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    kind === "image"
      ? "border-primary/25 bg-primary/10 text-primary"
      : kind === "pdf"
        ? "border-warning/25 bg-warning/10 text-warning"
        : "border-border bg-surface-2 text-muted",
  );
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function AdminMediaLibraryPage() {
  const { toast } = useToast();
  const media = useAdminCollection<AdminMediaItem>({
    storageKey: adminStorageKeys.media,
    seed: seedMedia,
  });

  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [query, setQuery] = React.useState("");
  const [type, setType] = React.useState<"Semua" | AdminMediaKind>("Semua");
  const [page, setPage] = React.useState(1);

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminMediaItem | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return media.items
      .filter((m) => {
        const matchesQuery = !q || m.name.toLowerCase().includes(q);
        const matchesType = type === "Semua" || m.kind === type;
        return matchesQuery && matchesType;
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [media.items, query, type]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [query, type, view]);

  const onUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const items = Array.from(files);

    for (const file of items) {
      const id = uuid();
      const kind = kindFromMime(file.type || "");
      const safeName = slugify(file.name.replace(/\.[^/.]+$/, "")) || "file";
      const url = `/uploads/${safeName}-${id.slice(0, 8)}`;
      const base: AdminMediaItem = {
        id,
        name: file.name,
        url,
        mimeType: file.type || "application/octet-stream",
        kind,
        size: file.size,
        createdAt: new Date().toISOString(),
      };

      if (kind === "image" && file.size <= 800 * 1024) {
        const dataUrl = await new Promise<string | null>((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve(typeof reader.result === "string" ? reader.result : null);
          reader.onerror = () => resolve(null);
          reader.readAsDataURL(file);
        });
        media.createItem({ ...base, previewDataUrl: dataUrl ?? undefined });
      } else {
        media.createItem(base);
      }
    }

    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: "create",
        entity: "media",
        message: `Upload media: ${items.length} file`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Upload selesai (demo)",
      description:
        "File disimpan sebagai metadata di localStorage. Untuk production, hubungkan ke storage (S3/GCS).",
    });
  };

  const columns = React.useMemo<Array<Column<AdminMediaItem>>>(
    () => [
      {
        header: "File",
        cell: (row) => (
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface-2 text-xs text-muted">
              {row.kind === "image" ? "IMG" : row.kind === "pdf" ? "PDF" : "FILE"}
            </div>
            <div className="min-w-0 space-y-1">
              <p className="truncate font-medium text-text">{row.name}</p>
              <p className="text-xs text-muted">{row.url}</p>
            </div>
          </div>
        ),
      },
      {
        header: "Type",
        className: "whitespace-nowrap",
        cell: (row) => <span className={kindBadge(row.kind)}>{row.kind}</span>,
      },
      {
        header: "Size",
        className: "whitespace-nowrap",
        cell: (row) => <span className="text-xs text-muted">{formatBytes(row.size)}</span>,
      },
      {
        header: "Uploaded",
        className: "whitespace-nowrap",
        cell: (row) => <span className="text-xs text-muted">{formatDateTime(row.createdAt)}</span>,
      },
      {
        header: "Aksi",
        className: "whitespace-nowrap",
        cell: (row) => (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={async () => {
                const ok = await copyToClipboard(row.url);
                toast({
                  variant: ok ? "success" : "error",
                  title: ok ? "URL disalin" : "Gagal menyalin",
                  description: ok ? row.url : "Browser tidak mengizinkan clipboard.",
                });
              }}
            >
              Copy URL
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-danger hover:bg-danger/10"
              onClick={() => {
                setDeleteTarget(row);
                setConfirmOpen(true);
              }}
            >
              Hapus
            </Button>
          </div>
        ),
      },
    ],
    [toast],
  );

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
          Media Library
        </h1>
        <p className="text-sm leading-7 text-muted">
          Upload dan kelola aset (image/pdf). Demo: file disimpan sebagai metadata localStorage, sehingga cocok untuk desain & flow handoff.
        </p>
      </header>

      <Card className="p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid flex-1 gap-4 md:grid-cols-3">
            <div className="space-y-2 md:col-span-1">
              <Label htmlFor="search">Search</Label>
              <Input
                id="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama file..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Filter type</Label>
              <div className="relative">
                <Select
                  id="type"
                  value={type}
                  onChange={(e) =>
                    setType(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminMediaKind))
                  }
                >
                  <option value="Semua">Semua</option>
                  <option value="image">image</option>
                  <option value="pdf">pdf</option>
                  <option value="other">other</option>
                </Select>
                <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                  ▾
                </span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>View</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={view === "grid" ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setView("grid")}
                >
                  Grid
                </Button>
                <Button
                  type="button"
                  variant={view === "list" ? "primary" : "secondary"}
                  size="sm"
                  onClick={() => setView("list")}
                >
                  List
                </Button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Badge>
              Total: <span className="font-medium text-text">{media.ready ? total : "—"}</span>
            </Badge>
            <input
              type="file"
              multiple
              accept="image/*,application/pdf"
              onChange={(e) => void onUpload(e.target.files)}
              className="block w-full text-sm text-muted file:mr-4 file:rounded-full file:border file:border-border file:bg-surface file:px-4 file:py-2 file:text-sm file:font-medium file:text-text hover:file:bg-surface-2 sm:w-auto"
            />
          </div>
        </div>
      </Card>

      {!media.ready ? (
        <Card className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <Skeleton key={`sk-${idx}`} className="h-40 w-full rounded-3xl" />
            ))}
          </div>
        </Card>
      ) : total === 0 ? (
        <DataTable
          columns={columns}
          rows={[]}
          rowKey={(r) => r.id}
          loading={false}
          emptyTitle="Belum ada media"
          emptyDescription="Upload image/pdf untuk kebutuhan thumbnail, portofolio, dan Open Graph."
          emptyAction={
            <span className="text-sm text-muted">
              Gunakan tombol upload di atas.
            </span>
          }
        />
      ) : view === "list" ? (
        <>
          <DataTable
            columns={columns}
            rows={pageItems}
            rowKey={(r) => r.id}
            loading={!media.ready}
          />
          <Pagination
            page={safePage}
            pageSize={PAGE_SIZE}
            total={total}
            onPageChange={setPage}
          />
        </>
      ) : (
        <>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {pageItems.map((m) => (
              <Card key={m.id} interactive className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-text">
                      {m.name}
                    </p>
                    <p className="mt-1 text-xs text-muted">{m.url}</p>
                  </div>
                  <span className={kindBadge(m.kind)}>{m.kind}</span>
                </div>

                <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-surface-2/40">
                  {m.previewDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={m.previewDataUrl}
                      alt={m.name}
                      className="h-36 w-full object-cover"
                    />
                  ) : (
                    <div className="grid h-36 place-items-center text-sm text-muted">
                      Preview tidak tersedia
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span>{formatBytes(m.size)}</span>
                  <span className="h-1 w-1 rounded-full bg-border" />
                  <span>{formatDateTime(m.createdAt)}</span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={async () => {
                      const ok = await copyToClipboard(m.url);
                      toast({
                        variant: ok ? "success" : "error",
                        title: ok ? "URL disalin" : "Gagal menyalin",
                        description: ok ? m.url : "Browser tidak mengizinkan clipboard.",
                      });
                    }}
                  >
                    Copy URL
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-danger hover:bg-danger/10"
                    onClick={() => {
                      setDeleteTarget(m);
                      setConfirmOpen(true);
                    }}
                  >
                    Hapus
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <Pagination
            page={safePage}
            pageSize={PAGE_SIZE}
            total={total}
            onPageChange={setPage}
          />
        </>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus media?"
        description={
          deleteTarget
            ? `File “${deleteTarget.name}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
            : "Item akan dihapus."
        }
        onClose={() => {
          setConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (!deleteTarget) return;
          media.deleteItem(deleteTarget.id);
          const actor = getAdminUser();
          if (actor) {
            appendAuditEvent({
              action: "delete",
              entity: "media",
              entityId: deleteTarget.id,
              message: `Hapus media: ${deleteTarget.name}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Media dihapus",
            description: "File berhasil dihapus.",
          });
        }}
      />
    </div>
  );
}
