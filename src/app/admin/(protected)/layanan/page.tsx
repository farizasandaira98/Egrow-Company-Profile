"use client";

import * as React from "react";
import { BulkActionsBar } from "@/components/admin/ui/BulkActionsBar";
import { ConfirmDialog } from "@/components/admin/ui/ConfirmDialog";
import { DataTable, type Column } from "@/components/admin/ui/DataTable";
import { FormSection } from "@/components/admin/ui/FormSection";
import { Pagination } from "@/components/admin/ui/Pagination";
import { StickySaveBar } from "@/components/admin/ui/StickySaveBar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Label, Select, Textarea } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedServices } from "@/lib/admin/seeds";
import type {
  AdminPublishStatus,
  AdminService,
  AdminServiceCategory,
} from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime, slugify } from "@/lib/format";

const PAGE_SIZE = 8;
const categories: AdminServiceCategory[] = ["MEP", "Reparasi", "IoT", "Desain"];
const statuses: AdminPublishStatus[] = ["published", "draft"];

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function statusBadge(status: AdminPublishStatus) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    status === "published"
      ? "border-success/25 bg-success/10 text-success"
      : "border-border bg-surface-2 text-muted",
  );
}

function defaultIcon(category: AdminServiceCategory) {
  if (category === "MEP") return "⚡";
  if (category === "Reparasi") return "🛠️";
  if (category === "IoT") return "📡";
  return "📐";
}

function nextOrder(items: AdminService[]) {
  const max = items.reduce((acc, s) => Math.max(acc, s.order ?? 0), 0);
  return max + 1;
}

function createBlank(order: number): AdminService {
  const now = new Date().toISOString();
  return {
    id: uuid(),
    title: "",
    slug: "",
    category: "MEP",
    summary: "",
    description: "",
    icon: "",
    status: "draft",
    order,
    updatedAt: now,
  };
}

export default function AdminServicesCrudPage() {
  const { toast } = useToast();
  const { items, ready, createItem, updateItem, deleteItem, setAll } =
    useAdminCollection<AdminService>({
      storageKey: adminStorageKeys.services,
      seed: seedServices,
    });

  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"Semua" | AdminServiceCategory>("Semua");
  const [status, setStatus] = React.useState<"Semua" | AdminPublishStatus>("Semua");
  const [page, setPage] = React.useState(1);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(
    () => new Set(),
  );
  const [bulkCategory, setBulkCategory] = React.useState<AdminServiceCategory>("MEP");
  const [bulkDeleteOpen, setBulkDeleteOpen] = React.useState(false);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"create" | "edit">("edit");
  const [draft, setDraft] = React.useState<AdminService>(createBlank(1));
  const [formError, setFormError] = React.useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminService | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((s) => {
        const matchesQuery =
          q.length === 0 ||
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.slug.toLowerCase().includes(q);
        const matchesCategory = category === "Semua" || s.category === category;
        const matchesStatus = status === "Semua" || s.status === status;
        return matchesQuery && matchesCategory && matchesStatus;
      })
      .sort((a, b) => (a.order !== b.order ? a.order - b.order : a.title.localeCompare(b.title)));
  }, [category, items, query, status]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [category, query, status]);
  React.useEffect(() => {
    setSelectedIds(new Set());
  }, [category, query, status]);

  const columns = React.useMemo<Array<Column<AdminService>>>(
    () => [
      {
        header: "Layanan",
        cell: (row) => (
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border border-border bg-surface-2 text-lg">
              <span aria-hidden="true">{row.icon || defaultIcon(row.category)}</span>
            </div>
            <div className="min-w-0 space-y-1">
              <p className="truncate font-medium text-text">{row.title}</p>
              <p className="text-xs text-muted line-clamp-2">{row.summary}</p>
            </div>
          </div>
        ),
      },
      {
        header: "Kategori",
        className: "whitespace-nowrap",
        cell: (row) => (
          <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-text">
            {row.category}
          </span>
        ),
      },
      {
        header: "Status",
        className: "whitespace-nowrap",
        cell: (row) => <span className={statusBadge(row.status)}>{row.status}</span>,
      },
      {
        header: "Urutan",
        className: "whitespace-nowrap",
        cell: (row) => <span className="font-mono text-xs text-muted">{row.order}</span>,
      },
      {
        header: "Slug",
        className: "whitespace-nowrap",
        cell: (row) => <span className="font-mono text-xs text-muted">{row.slug}</span>,
      },
      {
        header: "Update",
        className: "whitespace-nowrap",
        cell: (row) => <span className="text-xs text-muted">{formatDateTime(row.updatedAt)}</span>,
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
              className="hidden sm:inline-flex"
              onClick={() => {
                setFormError(null);
                setMode("edit");
                setDraft(row);
                setDrawerOpen(true);
              }}
            >
              Edit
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
    [],
  );

  const resetFilters = React.useCallback(() => {
    setQuery("");
    setCategory("Semua");
    setStatus("Semua");
  }, []);

  const bulkSetStatus = React.useCallback(
    (nextStatus: AdminPublishStatus) => {
      if (selectedIds.size === 0) return;
      const now = new Date().toISOString();
      setAll(
        items.map((s) =>
          selectedIds.has(s.id) ? { ...s, status: nextStatus, updatedAt: now } : s,
        ),
      );
      const actor = getAdminUser();
      if (actor) {
        appendAuditEvent({
          action: "update",
          entity: "services",
          message: `Bulk update (${selectedIds.size}): status → ${nextStatus}`,
          actorEmail: actor.email,
          actorRole: actor.role,
        });
      }
      toast({
        variant: "success",
        title: "Bulk update selesai",
        description: `Status diperbarui untuk ${selectedIds.size} layanan.`,
      });
      setSelectedIds(new Set());
    },
    [items, selectedIds, setAll, toast],
  );

  const bulkAssignCategory = React.useCallback(() => {
    if (selectedIds.size === 0) return;
    const now = new Date().toISOString();
    setAll(
      items.map((s) =>
        selectedIds.has(s.id) ? { ...s, category: bulkCategory, updatedAt: now } : s,
      ),
    );
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: "update",
        entity: "services",
        message: `Bulk update (${selectedIds.size}): category → ${bulkCategory}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Kategori diperbarui",
      description: `Kategori diganti untuk ${selectedIds.size} layanan.`,
    });
    setSelectedIds(new Set());
  }, [bulkCategory, items, selectedIds, setAll, toast]);

  const bulkDelete = React.useCallback(() => {
    if (selectedIds.size === 0) return;
    const count = selectedIds.size;
    setAll(items.filter((s) => !selectedIds.has(s.id)));
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: "delete",
        entity: "services",
        message: `Bulk delete: ${count} layanan`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Bulk delete selesai",
      description: `${count} layanan dihapus.`,
    });
    setSelectedIds(new Set());
  }, [items, selectedIds, setAll, toast]);

  const onSave = () => {
    const fail = (message: string) => {
      setFormError(message);
      toast({
        variant: "error",
        title: "Tidak bisa menyimpan",
        description: message,
      });
    };

    setFormError(null);

    const title = draft.title.trim();
    const summary = draft.summary.trim();
    const description = draft.description.trim();
    const categoryValue = draft.category;
    const statusValue = draft.status;
    const orderValue = Number(draft.order);

    if (!title) return fail("Nama layanan perlu diisi.");
    if (!summary) return fail("Ringkasan layanan perlu diisi.");
    if (!description) return fail("Deskripsi detail perlu diisi.");
    if (!categoryValue) return fail("Kategori perlu dipilih.");
    if (!statusValue) return fail("Status publish perlu dipilih.");
    if (!Number.isFinite(orderValue) || orderValue < 1) return fail("Urutan tampil minimal 1.");

    const nextSlug = draft.slug.trim() ? slugify(draft.slug) : slugify(title);
    if (!nextSlug) return fail("Slug tidak valid.");
    const slugTaken = items.some((s) => s.slug === nextSlug && s.id !== draft.id);
    if (slugTaken) return fail("Slug sudah dipakai. Coba variasi lain.");

    const payload: AdminService = {
      ...draft,
      title,
      summary,
      description,
      slug: nextSlug,
      icon: (draft.icon || defaultIcon(categoryValue)).trim(),
      order: orderValue,
      updatedAt: new Date().toISOString(),
    };

    const exists = items.some((s) => s.id === payload.id);
    if (exists) updateItem(payload.id, payload);
    else createItem(payload);

    setDrawerOpen(false);
    setDraft(createBlank(nextOrder(items)));
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: exists ? "update" : "create",
        entity: "services",
        entityId: payload.id,
        message: `${exists ? "Update" : "Buat"} layanan: ${payload.title}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Layanan tersimpan",
      description: "Perubahan berhasil disimpan.",
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Kelola Layanan
          </h1>
          <p className="text-sm leading-7 text-muted">
            Kelola layanan utama (MEP, Reparasi, IoT, Desain) lengkap dengan ikon, status publish, dan urutan tampil.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setFormError(null);
            setMode("create");
            setDraft(createBlank(nextOrder(items)));
            setDrawerOpen(true);
          }}
        >
          Tambah Layanan
        </Button>
      </header>

      <Card className="p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari layanan..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-category">Kategori</Label>
            <div className="relative">
              <Select
                id="filter-category"
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value === "Semua"
                      ? "Semua"
                      : (e.target.value as AdminServiceCategory),
                  )
                }
              >
                <option value="Semua">Semua</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                ▾
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="filter-status">Status</Label>
            <div className="relative">
              <Select
                id="filter-status"
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value === "Semua"
                      ? "Semua"
                      : (e.target.value as AdminPublishStatus),
                  )
                }
              >
                <option value="Semua">Semua</option>
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                ▾
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge>
            Total: <span className="font-medium text-text">{ready ? total : "—"}</span>
          </Badge>
          <Badge className="hidden sm:inline-flex">
            Urutan tampil mengikuti field <span className="font-mono text-text">order</span>
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={status === "draft" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setStatus("draft")}
          >
            Draft
          </Button>
          <Button
            type="button"
            variant={status === "published" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setStatus("published")}
          >
            Published
          </Button>
          <Button
            type="button"
            variant={category === "MEP" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setCategory("MEP")}
          >
            MEP
          </Button>
          <Button
            type="button"
            variant={category === "IoT" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setCategory("IoT")}
          >
            IoT
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={resetFilters}
          >
            Reset
          </Button>
        </div>
      </Card>

      <BulkActionsBar count={selectedIds.size} onClear={() => setSelectedIds(new Set())}>
        <div className="relative">
          <Select
            value={bulkCategory}
            onChange={(e) => setBulkCategory(e.target.value as AdminServiceCategory)}
            className="h-9 pr-10 text-sm"
            aria-label="Assign category"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
            ▾
          </span>
        </div>
        <Button type="button" variant="secondary" size="sm" onClick={bulkAssignCategory}>
          Assign kategori
        </Button>
        <Button type="button" variant="secondary" size="sm" onClick={() => bulkSetStatus("published")}>
          Publish
        </Button>
        <Button type="button" variant="secondary" size="sm" onClick={() => bulkSetStatus("draft")}>
          Unpublish
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-danger hover:bg-danger/10"
          onClick={() => setBulkDeleteOpen(true)}
        >
          Hapus
        </Button>
      </BulkActionsBar>

      <DataTable
        columns={columns}
        rows={pageItems}
        rowKey={(r) => r.id}
        loading={!ready}
        onRowClick={(row) => {
          setFormError(null);
          setMode("edit");
          setDraft(row);
          setDrawerOpen(true);
        }}
        select={{
          selectedIds,
          onChange: setSelectedIds,
          ariaLabel: "Pilih semua layanan di halaman ini",
        }}
        emptyTitle={items.length === 0 ? "Belum ada layanan" : "Tidak ada hasil"}
        emptyDescription={
          items.length === 0
            ? "Tambahkan layanan pertama untuk ditampilkan di website."
            : "Tidak ada data yang cocok dengan filter. Coba reset filter atau ubah kata kunci."
        }
        emptyAction={
          items.length === 0 ? (
            <Button
              type="button"
              onClick={() => {
                setFormError(null);
                setMode("create");
                setDraft(createBlank(nextOrder(items)));
                setDrawerOpen(true);
              }}
            >
              Tambah pertama
            </Button>
          ) : (
            <Button type="button" variant="secondary" onClick={resetFilters}>
              Reset filter
            </Button>
          )
        }
      />

      <Pagination
        page={safePage}
        pageSize={PAGE_SIZE}
        total={total}
        onPageChange={setPage}
      />

      <Drawer
        open={drawerOpen}
        title={mode === "create" ? "Tambah Layanan" : "Edit Layanan"}
        description="Isi nama, kategori, ringkasan, deskripsi detail, ikon, status publish, dan urutan tampil."
        onClose={() => setDrawerOpen(false)}
        footer={
          <StickySaveBar
            left={
              <p className="text-xs text-muted">
                Tip: klik baris untuk edit. Gunakan bulk actions untuk publish/unpublish cepat.
              </p>
            }
            right={
              <>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setDrawerOpen(false)}
                >
                  Batal
                </Button>
                <Button type="button" onClick={onSave}>
                  Simpan
                </Button>
              </>
            }
          />
        }
      >
        {!ready ? (
          <p className="text-sm text-muted">Memuat data...</p>
        ) : (
          <div className="grid gap-5">
            {formError ? <p className="text-sm text-danger">{formError}</p> : null}

            <FormSection
              title="Info Utama"
              description="Nama layanan, kategori, slug, dan ringkasan untuk card/preview."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Nama layanan</Label>
                  <Input
                    id="title"
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    placeholder="MEP (Mechanical, Electrical, Plumbing)"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Kategori</Label>
                  <div className="relative">
                    <Select
                      id="category"
                      value={draft.category}
                      onChange={(e) =>
                        setDraft({ ...draft, category: e.target.value as AdminServiceCategory })
                      }
                    >
                      {categories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </Select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                      ▾
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="slug">Slug (opsional)</Label>
                  <Input
                    id="slug"
                    value={draft.slug}
                    onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                    placeholder="mep"
                  />
                  <p className="text-xs text-muted">
                    Otomatis dari nama jika dikosongkan.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="summary">Ringkasan</Label>
                  <Textarea
                    id="summary"
                    value={draft.summary}
                    onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                    placeholder="Jelaskan layanan singkat, fokus manfaat untuk klien."
                    className="min-h-28"
                  />
                </div>
              </div>
            </FormSection>

            <FormSection
              title="Publish & Tampilan"
              description="Kontrol status publish, urutan tampil, dan ikon."
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="status">Status publish</Label>
                  <div className="relative">
                    <Select
                      id="status"
                      value={draft.status}
                      onChange={(e) =>
                        setDraft({ ...draft, status: e.target.value as AdminPublishStatus })
                      }
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </Select>
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                      ▾
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="order">Urutan tampil</Label>
                  <Input
                    id="order"
                    value={`${draft.order}`}
                    onChange={(e) =>
                      setDraft({ ...draft, order: Number(e.target.value || 0) })
                    }
                    inputMode="numeric"
                    placeholder="1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="icon">Ikon (opsional)</Label>
                <Input
                  id="icon"
                  value={draft.icon}
                  onChange={(e) => setDraft({ ...draft, icon: e.target.value })}
                  placeholder={defaultIcon(draft.category)}
                />
                <p className="text-xs text-muted">
                  Bisa emoji (⚡/🛠️/📡/📐) untuk handoff cepat, atau ganti ke icon set saat implementasi.
                </p>
              </div>
            </FormSection>

            <FormSection
              title="Deskripsi Detail"
              description="Untuk halaman detail layanan: scope, deliverables, dan catatan implementasi."
            >
              <div className="space-y-2">
                <Label htmlFor="desc">Deskripsi detail</Label>
                <Textarea
                  id="desc"
                  value={draft.description}
                  onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                  placeholder="Tulis detail scope, deliverables, dan catatan implementasi."
                  className="min-h-56"
                />
                <p className="text-xs leading-6 text-muted">
                  Tip: gunakan paragraf ringkas + list scope agar mudah dipindahkan ke halaman detail layanan.
                </p>
              </div>
            </FormSection>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={bulkDeleteOpen}
        title="Hapus layanan terpilih?"
        description={`Ada ${selectedIds.size} layanan yang akan dihapus. Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel="Hapus"
        onClose={() => setBulkDeleteOpen(false)}
        onConfirm={bulkDelete}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus layanan?"
        description={
          deleteTarget
            ? `Layanan “${deleteTarget.title}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
            : "Item akan dihapus."
        }
        onClose={() => {
          setConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteItem(deleteTarget.id);
          const actor = getAdminUser();
          if (actor) {
            appendAuditEvent({
              action: "delete",
              entity: "services",
              entityId: deleteTarget.id,
              message: `Hapus layanan: ${deleteTarget.title}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Layanan dihapus",
            description: "Item berhasil dihapus dari daftar.",
          });
        }}
      />
    </div>
  );
}
