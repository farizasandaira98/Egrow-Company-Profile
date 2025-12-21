"use client";

import * as React from "react";
import { BulkActionsBar } from "@/components/admin/ui/BulkActionsBar";
import { ConfirmDialog } from "@/components/admin/ui/ConfirmDialog";
import { DataTable, type Column } from "@/components/admin/ui/DataTable";
import { FormSection } from "@/components/admin/ui/FormSection";
import { Pagination } from "@/components/admin/ui/Pagination";
import { StickySaveBar } from "@/components/admin/ui/StickySaveBar";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Label, Select, Textarea } from "@/components/ui/Field";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { useSavedViews } from "@/lib/admin/savedViews";
import { seedProjects } from "@/lib/admin/seeds";
import type {
  AdminProject,
  AdminPublishStatus,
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

function parseLines(value: string) {
  return value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseTags(value: string) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function createBlank(): AdminProject {
  const now = new Date().toISOString();
  return {
    id: uuid(),
    title: "",
    slug: "",
    category: "MEP",
    location: "",
    year: `${new Date().getFullYear()}`,
    summary: "",
    description: "",
    scope: [],
    gallery: [],
    tags: [],
    status: "draft",
    updatedAt: now,
  };
}

export default function AdminPortfolioCrudPage() {
  const { toast } = useToast();
  const { items, ready, createItem, updateItem, deleteItem, setAll } =
    useAdminCollection<AdminProject>({
      storageKey: adminStorageKeys.projects,
      seed: seedProjects,
    });

  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"Semua" | AdminServiceCategory>("Semua");
  const [year, setYear] = React.useState<string>("Semua");
  const [status, setStatus] = React.useState<"Semua" | AdminPublishStatus>("Semua");
  const [page, setPage] = React.useState(1);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(
    () => new Set(),
  );
  const [bulkCategory, setBulkCategory] = React.useState<AdminServiceCategory>("MEP");
  const [bulkDeleteOpen, setBulkDeleteOpen] = React.useState(false);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"create" | "edit">("edit");
  const [draft, setDraft] = React.useState<AdminProject>(createBlank());
  const [formError, setFormError] = React.useState<string | null>(null);

  const [scopeText, setScopeText] = React.useState("");
  const [galleryText, setGalleryText] = React.useState("");
  const [tagsText, setTagsText] = React.useState("");

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminProject | null>(null);

  const [saveViewOpen, setSaveViewOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState("");
  const savedViews = useSavedViews<{
    query: string;
    category: "Semua" | AdminServiceCategory;
    year: string;
    status: "Semua" | AdminPublishStatus;
  }>({
    namespace: "projects",
    builtIns: [
      {
        id: "projects-2025",
        name: "Portofolio 2025",
        state: { query: "", category: "Semua", year: "2025", status: "Semua" },
      },
      {
        id: "projects-draft",
        name: "Draft portofolio",
        state: { query: "", category: "Semua", year: "Semua", status: "draft" },
      },
    ],
  });

  const lastAppliedView = React.useRef<{
    query: string;
    category: "Semua" | AdminServiceCategory;
    year: string;
    status: "Semua" | AdminPublishStatus;
  } | null>(null);

  const years = React.useMemo(() => {
    const set = new Set(items.map((p) => p.year).filter(Boolean));
    return Array.from(set).sort((a, b) => (a < b ? 1 : -1));
  }, [items]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((p) => {
        const matchesQuery =
          q.length === 0 ||
          p.title.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q);
        const matchesCategory = category === "Semua" || p.category === category;
        const matchesYear = year === "Semua" || p.year === year;
        const matchesStatus = status === "Semua" || p.status === status;
        return matchesQuery && matchesCategory && matchesYear && matchesStatus;
      })
      .sort((a, b) => (a.year !== b.year ? (a.year < b.year ? 1 : -1) : a.title.localeCompare(b.title)));
  }, [category, items, query, status, year]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [category, query, status, year]);
  React.useEffect(() => {
    setSelectedIds(new Set());
  }, [category, query, status, year]);

  React.useEffect(() => {
    if (!savedViews.activeId) return;
    const last = lastAppliedView.current;
    if (!last) return;
    const same =
      last.query === query &&
      last.category === category &&
      last.year === year &&
      last.status === status;
    if (!same) savedViews.setActiveId(null);
  }, [category, query, savedViews, status, year]);

  const columns = React.useMemo<Array<Column<AdminProject>>>(
    () => [
      {
        header: "Proyek",
        cell: (row) => (
          <div className="space-y-1">
            <p className="font-medium text-text">{row.title}</p>
            <p className="text-xs text-muted">
              {row.location} • {row.year}
            </p>
            <p className="text-xs text-muted line-clamp-2">{row.summary}</p>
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
            <ButtonLink
              href={`/admin/portofolio/preview/${row.id}`}
              variant="outline"
              size="sm"
            >
              Preview
            </ButtonLink>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                setFormError(null);
                setMode("edit");
                setDraft(row);
                setScopeText(row.scope.join("\n"));
                setGalleryText(row.gallery.join("\n"));
                setTagsText(row.tags.join(", "));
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
    setYear("Semua");
    setStatus("Semua");
  }, []);

  const bulkSetStatus = React.useCallback(
    (nextStatus: AdminPublishStatus) => {
      if (selectedIds.size === 0) return;
      const now = new Date().toISOString();
      setAll(
        items.map((p) =>
          selectedIds.has(p.id) ? { ...p, status: nextStatus, updatedAt: now } : p,
        ),
      );
      const actor = getAdminUser();
      if (actor) {
        appendAuditEvent({
          action: "update",
          entity: "projects",
          message: `Bulk update (${selectedIds.size}): status → ${nextStatus}`,
          actorEmail: actor.email,
          actorRole: actor.role,
        });
      }
      toast({
        variant: "success",
        title: "Bulk update selesai",
        description: `Status diperbarui untuk ${selectedIds.size} proyek.`,
      });
      setSelectedIds(new Set());
    },
    [items, selectedIds, setAll, toast],
  );

  const bulkAssignCategory = React.useCallback(() => {
    if (selectedIds.size === 0) return;
    const now = new Date().toISOString();
    setAll(
      items.map((p) =>
        selectedIds.has(p.id) ? { ...p, category: bulkCategory, updatedAt: now } : p,
      ),
    );
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: "update",
        entity: "projects",
        message: `Bulk update (${selectedIds.size}): category → ${bulkCategory}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Kategori diperbarui",
      description: `Kategori diganti untuk ${selectedIds.size} proyek.`,
    });
    setSelectedIds(new Set());
  }, [bulkCategory, items, selectedIds, setAll, toast]);

  const bulkDelete = React.useCallback(() => {
    if (selectedIds.size === 0) return;
    const count = selectedIds.size;
    setAll(items.filter((p) => !selectedIds.has(p.id)));
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: "delete",
        entity: "projects",
        message: `Bulk delete: ${count} portofolio`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Bulk delete selesai",
      description: `${count} proyek dihapus.`,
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
    const location = draft.location.trim();
    const yearValue = draft.year.trim();
    const summary = draft.summary.trim();
    const description = draft.description.trim();

    if (!title) return fail("Judul proyek perlu diisi.");
    if (!location) return fail("Lokasi perlu diisi.");
    if (!yearValue) return fail("Tahun perlu diisi.");
    if (!summary) return fail("Ringkasan perlu diisi.");
    if (!description) return fail("Deskripsi perlu diisi.");

    const nextSlug = draft.slug.trim() ? slugify(draft.slug) : slugify(title);
    if (!nextSlug) return fail("Slug tidak valid.");

    const slugTaken = items.some((p) => p.slug === nextSlug && p.id !== draft.id);
    if (slugTaken) return fail("Slug sudah dipakai. Coba variasi lain.");

    const payload: AdminProject = {
      ...draft,
      title,
      location,
      year: yearValue,
      summary,
      description,
      slug: nextSlug,
      scope: parseLines(scopeText),
      gallery: parseLines(galleryText),
      tags: parseTags(tagsText),
      updatedAt: new Date().toISOString(),
    };

    const exists = items.some((p) => p.id === payload.id);
    if (exists) updateItem(payload.id, payload);
    else createItem(payload);

    setDrawerOpen(false);
    setDraft(createBlank());
    setScopeText("");
    setGalleryText("");
    setTagsText("");
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: exists ? "update" : "create",
        entity: "projects",
        entityId: payload.id,
        message: `${exists ? "Update" : "Buat"} portofolio: ${payload.title}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Proyek tersimpan",
      description: exists ? "Portofolio diperbarui." : "Proyek baru ditambahkan.",
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Kelola Portofolio
          </h1>
          <p className="text-sm leading-7 text-muted">
            Kelola proyek: deskripsi, scope pekerjaan, gallery, tag, status publish, dan preview page.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setFormError(null);
            setMode("create");
            const blank = createBlank();
            setDraft(blank);
            setScopeText("");
            setGalleryText("");
            setTagsText("");
            setDrawerOpen(true);
          }}
        >
          Tambah Proyek
        </Button>
      </header>

      <Card className="p-6">
        <div className="grid gap-4 md:grid-cols-6">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari proyek..."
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
            <Label htmlFor="filter-year">Tahun</Label>
            <div className="relative">
              <Select id="filter-year" value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="Semua">Semua</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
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
          <div className="flex items-end">
            <Badge>
              Total: <span className="font-medium text-text">{ready ? total : "—"}</span>
            </Badge>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant={year === "2025" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setYear("2025")}
          >
            2025
          </Button>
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
            variant={category === "IoT" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setCategory("IoT")}
          >
            IoT
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
            Reset
          </Button>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Saved views
            </p>
            <div className="flex flex-wrap gap-2">
              {savedViews.views.map((v) => (
                <Button
                  key={v.id}
                  type="button"
                  size="sm"
                  variant={savedViews.activeId === v.id ? "primary" : "secondary"}
                  onClick={() => {
                    lastAppliedView.current = v.state;
                    savedViews.setActiveId(v.id);
                    setQuery(v.state.query);
                    setCategory(v.state.category);
                    setYear(v.state.year);
                    setStatus(v.state.status);
                  }}
                >
                  {v.name}
                </Button>
              ))}
            </div>
          </div>
          <Button type="button" variant="secondary" size="sm" onClick={() => setSaveViewOpen(true)}>
            Simpan view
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
          setScopeText(row.scope.join("\n"));
          setGalleryText(row.gallery.join("\n"));
          setTagsText(row.tags.join(", "));
          setDrawerOpen(true);
        }}
        select={{
          selectedIds,
          onChange: setSelectedIds,
          ariaLabel: "Pilih semua proyek di halaman ini",
        }}
        emptyTitle={items.length === 0 ? "Belum ada portofolio" : "Tidak ada hasil"}
        emptyDescription={
          items.length === 0
            ? "Tambahkan proyek pertama untuk memperkuat trust calon klien B2B."
            : "Tidak ada proyek yang cocok dengan filter. Coba reset filter atau ubah kata kunci."
        }
        emptyAction={
          items.length === 0 ? (
            <Button
              type="button"
              onClick={() => {
                setFormError(null);
                setMode("create");
                setDraft(createBlank());
                setScopeText("");
                setGalleryText("");
                setTagsText("");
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
        title={mode === "create" ? "Tambah Proyek" : "Edit Proyek"}
        description="Isi judul, kategori, lokasi, tahun, scope, gallery, tag, dan status publish."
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
              description="Judul, kategori layanan, lokasi, tahun, dan status publish."
              right={
                mode === "edit" ? (
                  <ButtonLink
                    href={`/admin/portofolio/preview/${draft.id}`}
                    variant="outline"
                    size="sm"
                  >
                    Preview
                  </ButtonLink>
                ) : null
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Judul proyek</Label>
                  <Input
                    id="title"
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    placeholder="Revitalisasi Panel & Jalur Distribusi"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Kategori layanan</Label>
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
                  <Label htmlFor="location">Lokasi</Label>
                  <Input
                    id="location"
                    value={draft.location}
                    onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                    placeholder="Jakarta"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="year">Tahun</Label>
                  <Input
                    id="year"
                    value={draft.year}
                    onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                    placeholder="2025"
                    inputMode="numeric"
                  />
                </div>
              </div>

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
                  <Label htmlFor="slug">Slug (opsional)</Label>
                  <Input
                    id="slug"
                    value={draft.slug}
                    onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                    placeholder="revitalisasi-panel-distribusi"
                  />
                  <p className="text-xs text-muted">
                    Jika kosong, slug dibuat otomatis dari judul.
                  </p>
                </div>
              </div>
            </FormSection>

            <FormSection
              title="Ringkasan & Deskripsi"
              description="Ringkasan untuk card + deskripsi detail untuk halaman proyek."
            >
              <div className="space-y-2">
                <Label htmlFor="summary">Ringkasan</Label>
                <Textarea
                  id="summary"
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                  placeholder="Ringkasan singkat untuk card portofolio."
                  className="min-h-28"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  value={draft.description}
                  onChange={(e) =>
                    setDraft({ ...draft, description: e.target.value })
                  }
                  placeholder="Deskripsi detail proyek, konteks, dan output."
                  className="min-h-48"
                />
              </div>
            </FormSection>

            <FormSection
              title="Scope Pekerjaan"
              description="Satu baris = satu poin. Ini memudahkan review internal dan handoff."
            >
              <div className="space-y-2">
                <Label htmlFor="scope">Scope pekerjaan</Label>
                <Textarea
                  id="scope"
                  value={scopeText}
                  onChange={(e) => setScopeText(e.target.value)}
                  placeholder="Audit kondisi...\nPenataan ulang...\nTesting & commissioning..."
                  className="min-h-44"
                />
              </div>
            </FormSection>

            <FormSection
              title="Media & Tag"
              description="Gunakan Media Library untuk upload, lalu tempel URL. Tag dipakai untuk pencarian."
            >
              <div className="space-y-2">
                <Label htmlFor="gallery">Gallery (URL per baris)</Label>
                <Textarea
                  id="gallery"
                  value={galleryText}
                  onChange={(e) => setGalleryText(e.target.value)}
                  placeholder="https://.../foto-1.jpg\nhttps://.../foto-2.jpg"
                  className="min-h-32"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tag (pisahkan dengan koma)</Label>
                <Input
                  id="tags"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="MEP, Panel, Reliability"
                />
              </div>
            </FormSection>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={bulkDeleteOpen}
        title="Hapus proyek terpilih?"
        description={`Ada ${selectedIds.size} proyek yang akan dihapus. Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel="Hapus"
        onClose={() => setBulkDeleteOpen(false)}
        onConfirm={bulkDelete}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus proyek?"
        description={
          deleteTarget
            ? `Proyek “${deleteTarget.title}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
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
              entity: "projects",
              entityId: deleteTarget.id,
              message: `Hapus portofolio: ${deleteTarget.title}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Proyek dihapus",
            description: "Item portofolio berhasil dihapus.",
          });
        }}
      />

      <Modal
        open={saveViewOpen}
        title="Saved Views"
        description="Simpan kombinasi filter (contoh: Portofolio 2025) agar bisa dipakai ulang."
        onClose={() => setSaveViewOpen(false)}
        footer={
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="button" variant="secondary" onClick={() => setSaveViewOpen(false)}>
              Tutup
            </Button>
            <Button
              type="button"
              onClick={() => {
                const created = savedViews.createView(viewName, {
                  query,
                  category,
                  year,
                  status,
                });
                if (!created) {
                  toast({
                    variant: "error",
                    title: "Nama view diperlukan",
                    description: "Isi nama view terlebih dulu.",
                  });
                  return;
                }
                lastAppliedView.current = created.state;
                toast({
                  variant: "success",
                  title: "View tersimpan",
                  description: created.name,
                });
                setViewName("");
                setSaveViewOpen(false);
              }}
            >
              Simpan
            </Button>
          </div>
        }
      >
        <div className="grid gap-5">
          <div className="space-y-2">
            <Label htmlFor="view-name">Nama view</Label>
            <Input
              id="view-name"
              value={viewName}
              onChange={(e) => setViewName(e.target.value)}
              placeholder="Portofolio 2025"
            />
          </div>

          <div className="rounded-3xl border border-border bg-surface-2/40 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Custom views
            </p>
            <div className="mt-3 grid gap-2">
              {savedViews.views.filter((v) => v.scope === "custom").length === 0 ? (
                <p className="text-sm text-muted">
                  Belum ada custom view. Simpan view pertama untuk mempercepat workflow.
                </p>
              ) : (
                savedViews.views
                  .filter((v) => v.scope === "custom")
                  .map((v) => (
                    <div
                      key={v.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/60 px-4 py-3"
                    >
                      <p className="text-sm font-medium text-text">{v.name}</p>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-danger hover:bg-danger/10"
                        onClick={() => {
                          savedViews.deleteView(v.id);
                          toast({
                            variant: "success",
                            title: "View dihapus",
                            description: v.name,
                          });
                        }}
                      >
                        Hapus
                      </Button>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
