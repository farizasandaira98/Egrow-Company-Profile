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
import { Modal } from "@/components/ui/Modal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { useSavedViews } from "@/lib/admin/savedViews";
import { seedPosts } from "@/lib/admin/seeds";
import { readStorage, writeStorage } from "@/lib/admin/storage";
import type { AdminPost, AdminPostStatus } from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime, slugify } from "@/lib/format";

const PAGE_SIZE = 8;

const categories = [
  "MEP",
  "Maintenance",
  "IoT",
  "Engineering",
  "Smart Building",
] as const;

type PostCategory = (typeof categories)[number];

const statuses: AdminPostStatus[] = ["draft", "scheduled", "published"];

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function statusBadge(status: AdminPostStatus) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    status === "published"
      ? "border-success/25 bg-success/10 text-success"
      : status === "scheduled"
        ? "border-warning/25 bg-warning/10 text-warning"
        : "border-border bg-surface-2 text-muted",
  );
}

function parseTags(value: string) {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function applyTitleTemplate(template: string, title: string) {
  const clean = template.trim();
  if (!clean) return title;
  if (clean.includes("{{title}}")) return clean.replaceAll("{{title}}", title);
  return `${title} | ${clean}`;
}

type PostAutosaveEntry = {
  savedAt: string;
  draft: AdminPost;
  tagsText: string;
};

type PostAutosaveStore = Record<string, PostAutosaveEntry>;

function serializeAutosave(draft: AdminPost, tagsText: string) {
  return JSON.stringify({ draft, tagsText });
}

function formatClock(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}

function createBlank(): AdminPost {
  const now = new Date();
  const publishDate = now.toISOString().slice(0, 10);
  return {
    id: uuid(),
    title: "",
    slug: "",
    category: "Maintenance",
    publishDate,
    excerpt: "",
    content: "",
    tags: [],
    thumbnailUrl: "",
    author: "Ergrow Team",
    metaTitle: "",
    metaDescription: "",
    canonicalUrl: "",
    status: "draft",
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminArtikelCrudPage() {
  const { toast } = useToast();
  const { items, ready, createItem, updateItem, deleteItem, setAll } =
    useAdminCollection<AdminPost>({
      storageKey: adminStorageKeys.posts,
      seed: seedPosts,
    });

  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"Semua" | PostCategory>("Semua");
  const [status, setStatus] = React.useState<"Semua" | AdminPostStatus>("Semua");
  const [page, setPage] = React.useState(1);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(
    () => new Set(),
  );
  const [bulkCategory, setBulkCategory] = React.useState<PostCategory>("MEP");
  const [bulkDeleteOpen, setBulkDeleteOpen] = React.useState(false);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"create" | "edit">("edit");
  const [draft, setDraft] = React.useState<AdminPost>(createBlank());
  const [formError, setFormError] = React.useState<string | null>(null);
  const [tagsText, setTagsText] = React.useState("");
  const [tab, setTab] = React.useState<"editor" | "preview">("editor");

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminPost | null>(null);

  const autosaveId = mode === "create" ? "posts-new" : draft.id;
  const autosaveSessionRef = React.useRef<string | null>(null);
  const autosaveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const autosaveSnapshotRef = React.useRef<string>("");
  const [autosaveStatus, setAutosaveStatus] = React.useState<
    "idle" | "dirty" | "saving" | "saved"
  >("idle");
  const [autosaveAt, setAutosaveAt] = React.useState<string | null>(null);
  const [autosavePrompt, setAutosavePrompt] =
    React.useState<PostAutosaveEntry | null>(null);

  const autosavePayload = React.useMemo(
    () => serializeAutosave(draft, tagsText),
    [draft, tagsText],
  );

  const [saveViewOpen, setSaveViewOpen] = React.useState(false);
  const [viewName, setViewName] = React.useState("");
  const savedViews = useSavedViews<{
    query: string;
    category: "Semua" | PostCategory;
    status: "Semua" | AdminPostStatus;
  }>({
    namespace: "posts",
    builtIns: [
      {
        id: "posts-draft",
        name: "Draft artikel",
        state: { query: "", category: "Semua", status: "draft" },
      },
      {
        id: "posts-scheduled",
        name: "Scheduled",
        state: { query: "", category: "Semua", status: "scheduled" },
      },
      {
        id: "posts-iot",
        name: "Insight IoT",
        state: { query: "", category: "IoT", status: "Semua" },
      },
    ],
  });

  const lastAppliedView = React.useRef<{
    query: string;
    category: "Semua" | PostCategory;
    status: "Semua" | AdminPostStatus;
  } | null>(null);

  const clearAutosaveEntry = React.useCallback((id: string) => {
    const store = readStorage<PostAutosaveStore>(adminStorageKeys.postsAutosave) ?? {};
    if (!store[id]) return;
    const next = { ...store };
    delete next[id];
    writeStorage(adminStorageKeys.postsAutosave, next);
  }, []);

  React.useEffect(() => {
    if (!drawerOpen) {
      autosaveSessionRef.current = null;
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current);
        autosaveTimerRef.current = null;
      }
      return;
    }

    const sessionKey = `${autosaveId}:${mode}`;
    if (autosaveSessionRef.current === sessionKey) return;
    autosaveSessionRef.current = sessionKey;

    setAutosaveStatus("idle");
    setAutosaveAt(null);
    setAutosavePrompt(null);
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    }

    const store = readStorage<PostAutosaveStore>(adminStorageKeys.postsAutosave) ?? {};
    const existing = store[autosaveId];
    if (existing) {
      const isNewer =
        mode === "create" ||
        new Date(existing.savedAt).getTime() > new Date(draft.updatedAt).getTime();
      if (isNewer) setAutosavePrompt(existing);
      setAutosaveAt(existing.savedAt);
      setAutosaveStatus("saved");
    }

    autosaveSnapshotRef.current = autosavePayload;
  }, [autosaveId, autosavePayload, drawerOpen, draft.updatedAt, mode]);

  React.useEffect(() => {
    if (!drawerOpen) return;
    if (!autosaveSessionRef.current) return;

    if (autosavePayload === autosaveSnapshotRef.current) {
      setAutosaveStatus((prev) => {
        if (prev === "saving") return prev;
        return autosaveAt ? "saved" : "idle";
      });
      return;
    }

    setAutosaveStatus("dirty");
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    }

    const payloadDraft = draft;
    const payloadTagsText = tagsText;
    const payloadSerialized = autosavePayload;

    autosaveTimerRef.current = setTimeout(() => {
      setAutosaveStatus("saving");
      const now = new Date().toISOString();
      const store = readStorage<PostAutosaveStore>(adminStorageKeys.postsAutosave) ?? {};
      writeStorage(adminStorageKeys.postsAutosave, {
        ...store,
        [autosaveId]: {
          savedAt: now,
          draft: payloadDraft,
          tagsText: payloadTagsText,
        },
      });
      autosaveSnapshotRef.current = payloadSerialized;
      setAutosaveAt(now);
      setAutosaveStatus("saved");
      autosaveTimerRef.current = null;
    }, 900);

    return () => {
      if (!autosaveTimerRef.current) return;
      clearTimeout(autosaveTimerRef.current);
      autosaveTimerRef.current = null;
    };
  }, [autosaveAt, autosaveId, autosavePayload, drawerOpen, draft, tagsText]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return items
      .filter((p) => {
        const matchesQuery =
          q.length === 0 ||
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q);
        const matchesCategory = category === "Semua" || p.category === category;
        const matchesStatus = status === "Semua" || p.status === status;
        return matchesQuery && matchesCategory && matchesStatus;
      })
      .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));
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

  React.useEffect(() => {
    if (!savedViews.activeId) return;
    const last = lastAppliedView.current;
    if (!last) return;
    const same =
      last.query === query &&
      last.category === category &&
      last.status === status;
    if (!same) savedViews.setActiveId(null);
  }, [category, query, savedViews, status]);

  const columns = React.useMemo<Array<Column<AdminPost>>>(
    () => [
      {
        header: "Artikel",
        cell: (row) => (
          <div className="space-y-1">
            <p className="font-medium text-text">{row.title}</p>
            <p className="text-xs text-muted line-clamp-2">{row.excerpt}</p>
          </div>
        ),
      },
      {
        header: "Status",
        className: "whitespace-nowrap",
        cell: (row) => <span className={statusBadge(row.status)}>{row.status}</span>,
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
        header: "Publish",
        className: "whitespace-nowrap",
        cell: (row) => <span className="text-xs text-muted">{row.publishDate}</span>,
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
                setTagsText(row.tags.join(", "));
                setTab("editor");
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
    (nextStatus: AdminPostStatus) => {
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
          entity: "posts",
          message: `Bulk update (${selectedIds.size}): status → ${nextStatus}`,
          actorEmail: actor.email,
          actorRole: actor.role,
        });
      }
      toast({
        variant: "success",
        title: "Bulk update selesai",
        description: `Status diperbarui untuk ${selectedIds.size} artikel.`,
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
        selectedIds.has(p.id)
          ? { ...p, category: bulkCategory, updatedAt: now }
          : p,
      ),
    );
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: "update",
        entity: "posts",
        message: `Bulk update (${selectedIds.size}): category → ${bulkCategory}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Kategori diperbarui",
      description: `Kategori diganti untuk ${selectedIds.size} artikel.`,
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
        entity: "posts",
        message: `Bulk delete: ${count} artikel`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Bulk delete selesai",
      description: `${count} artikel dihapus.`,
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
    const excerpt = draft.excerpt.trim();
    const content = draft.content.trim();
    const publishDate = draft.publishDate.trim();
    const author = draft.author.trim();
    const categoryValue = draft.category.trim();
    const statusValue = draft.status;

    if (!title) return fail("Judul perlu diisi.");
    if (!excerpt) return fail("Excerpt perlu diisi.");
    if (!content) return fail("Konten perlu diisi.");
    if (!publishDate) return fail("Tanggal publish perlu diisi (YYYY-MM-DD).");
    if (!author) return fail("Author perlu diisi.");
    if (!categoryValue) return fail("Kategori perlu dipilih.");
    if (!statusValue) return fail("Status perlu dipilih.");

    const nextSlug = draft.slug.trim() ? slugify(draft.slug) : slugify(title);
    if (!nextSlug) return fail("Slug tidak valid.");

    const slugTaken = items.some((p) => p.slug === nextSlug && p.id !== draft.id);
    if (slugTaken) return fail("Slug sudah dipakai. Coba variasi lain.");

    const parsedTags = parseTags(tagsText);
    const metaTitle = (draft.metaTitle || title).trim();
    const metaDescription = (draft.metaDescription || excerpt).trim();

    const payload: AdminPost = {
      ...draft,
      title,
      excerpt,
      content,
      slug: nextSlug,
      publishDate,
      author,
      category: categoryValue,
      tags: parsedTags,
      metaTitle,
      metaDescription,
      updatedAt: new Date().toISOString(),
    };

    const exists = items.some((p) => p.id === payload.id);
    if (exists) updateItem(payload.id, payload);
    else createItem(payload);

    clearAutosaveEntry(autosaveId);
    setDrawerOpen(false);
    setDraft(createBlank());
    setTagsText("");
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: exists ? "update" : "create",
        entity: "posts",
        entityId: payload.id,
        message: `${exists ? "Update" : "Buat"} artikel: ${payload.title}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Artikel tersimpan",
      description: exists ? "Perubahan diperbarui." : "Artikel baru ditambahkan.",
    });
  };

  const snippetTitle = applyTitleTemplate("{{title}} | Ergrow Technology Solutions", draft.metaTitle || draft.title || "Judul Artikel");
  const snippetDesc = (draft.metaDescription || draft.excerpt || "").trim();
  const titleHealth = snippetTitle.length <= 60 ? "ok" : snippetTitle.length <= 72 ? "warn" : "bad";
  const descHealth = snippetDesc.length >= 120 && snippetDesc.length <= 160 ? "ok" : snippetDesc.length >= 100 ? "warn" : "bad";
  const autosaveLabel = React.useMemo(() => {
    if (autosaveStatus === "saving") return "Autosave: menyimpan…";
    if (autosaveStatus === "dirty") return "Autosave: menunggu…";
    if (autosaveStatus === "saved" && autosaveAt)
      return `Autosave: tersimpan ${formatClock(autosaveAt)}`;
    return "Autosave: siap";
  }, [autosaveAt, autosaveStatus]);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Kelola Artikel / Insight
          </h1>
          <p className="text-sm leading-7 text-muted">
            Kelola artikel untuk SEO: slug auto, meta fields, status draft/scheduled/published, dan editor dengan preview.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setFormError(null);
            setMode("create");
            setDraft(createBlank());
            setTagsText("");
            setTab("editor");
            setDrawerOpen(true);
          }}
        >
          Tambah Artikel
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
              placeholder="Cari artikel..."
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
                      : (e.target.value as PostCategory),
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
                      : (e.target.value as AdminPostStatus),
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
          <div className="flex items-end md:col-span-2">
            <Badge>
              Total: <span className="font-medium text-text">{ready ? total : "—"}</span>
            </Badge>
          </div>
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
            variant={status === "scheduled" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setStatus("scheduled")}
          >
            Scheduled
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
                    setStatus(v.state.status);
                  }}
                >
                  {v.name}
                </Button>
              ))}
            </div>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setSaveViewOpen(true)}
          >
            Simpan view
          </Button>
        </div>
      </Card>

      <BulkActionsBar count={selectedIds.size} onClear={() => setSelectedIds(new Set())}>
        <div className="relative">
          <Select
            value={bulkCategory}
            onChange={(e) => setBulkCategory(e.target.value as PostCategory)}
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
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => bulkSetStatus("published")}
        >
          Publish
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => bulkSetStatus("draft")}
        >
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
          setTagsText(row.tags.join(", "));
          setTab("editor");
          setDrawerOpen(true);
        }}
        select={{
          selectedIds,
          onChange: setSelectedIds,
          ariaLabel: "Pilih semua artikel di halaman ini",
        }}
        emptyTitle={items.length === 0 ? "Belum ada artikel" : "Tidak ada hasil"}
        emptyDescription={
          items.length === 0
            ? "Mulai dari topik yang paling sering ditanyakan klien: Maintenance MEP, IoT & smart building, atau commissioning."
            : "Tidak ada artikel yang cocok dengan filter. Coba reset filter atau ubah kata kunci."
        }
        emptyAction={
          items.length === 0 ? (
            <Button
              type="button"
              onClick={() => {
                setFormError(null);
                setMode("create");
                setDraft(createBlank());
                setTagsText("");
                setTab("editor");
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
        title={mode === "create" ? "Tambah Artikel" : "Edit Artikel"}
        description="Gunakan heading H2/H3, paragraf ringkas, dan meta yang natural untuk SEO."
        onClose={() => setDrawerOpen(false)}
        footer={
          <StickySaveBar
            left={
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    autosaveStatus === "saving"
                      ? "bg-warning animate-pulse"
                      : autosaveStatus === "dirty"
                        ? "bg-warning"
                        : autosaveStatus === "saved"
                          ? "bg-success"
                          : "bg-border",
                  )}
                  aria-hidden="true"
                />
                <p className="text-xs text-muted">{autosaveLabel}</p>
                <span className="text-xs text-muted">•</span>
                <p className="text-xs text-muted">
                  Cek tab <span className="font-medium text-text">Preview</span>{" "}
                  untuk snippet Google & tampilan artikel.
                </p>
              </div>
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
          <Tabs
            value={tab}
            onValueChange={(v) => setTab(v === "preview" ? "preview" : "editor")}
            className="space-y-5"
          >
            <TabsList>
              <TabsTrigger value="editor">Editor</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>

            <TabsContent value="editor">
              <div className="grid gap-5">
                {formError ? <p className="text-sm text-danger">{formError}</p> : null}

                {autosavePrompt ? (
                  <Card className="border border-warning/25 bg-warning/10 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-text">
                          Autosave tersedia
                        </p>
                        <p className="text-sm leading-7 text-muted">
                          {mode === "create"
                            ? "Ada draft artikel baru yang belum sempat disimpan."
                            : "Ada perubahan yang belum sempat disimpan."}{" "}
                          Tersimpan {formatDateTime(autosavePrompt.savedAt)}.
                        </p>
                      </div>
                      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => {
                            clearAutosaveEntry(autosaveId);
                            setAutosavePrompt(null);
                            setAutosaveAt(null);
                            setAutosaveStatus("idle");
                          }}
                        >
                          Abaikan
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => {
                            setDraft(autosavePrompt.draft);
                            setTagsText(autosavePrompt.tagsText);
                            autosaveSnapshotRef.current = serializeAutosave(
                              autosavePrompt.draft,
                              autosavePrompt.tagsText,
                            );
                            setAutosaveAt(autosavePrompt.savedAt);
                            setAutosaveStatus("saved");
                            setAutosavePrompt(null);
                          }}
                        >
                          Pulihkan
                        </Button>
                      </div>
                    </div>
                  </Card>
                ) : null}

                <FormSection
                  title="Info Utama"
                  description="Judul, kategori, status, author, dan tanggal publish."
                >
                  <div className="space-y-2">
                    <Label htmlFor="title">Judul</Label>
                    <Input
                      id="title"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                      placeholder="Checklist Preventive Maintenance MEP..."
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="category">Kategori</Label>
                      <div className="relative">
                        <Select
                          id="category"
                          value={draft.category}
                          onChange={(e) => setDraft({ ...draft, category: e.target.value })}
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
                    <div className="space-y-2">
                      <Label htmlFor="status">Status</Label>
                      <div className="relative">
                        <Select
                          id="status"
                          value={draft.status}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              status: e.target.value as AdminPostStatus,
                            })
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
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="publishDate">Tanggal publish</Label>
                      <Input
                        id="publishDate"
                        value={draft.publishDate}
                        onChange={(e) =>
                          setDraft({ ...draft, publishDate: e.target.value })
                        }
                        placeholder="YYYY-MM-DD"
                      />
                      <p className="text-xs text-muted">
                        Status{" "}
                        <span className="font-mono text-text">scheduled</span>{" "}
                        cocok untuk publish terjadwal.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="author">Author</Label>
                      <Input
                        id="author"
                        value={draft.author}
                        onChange={(e) => setDraft({ ...draft, author: e.target.value })}
                        placeholder="Ergrow Team"
                      />
                    </div>
                  </div>
                </FormSection>

                <FormSection
                  title="Slug & Media"
                  description="Slug otomatis untuk URL dan thumbnail untuk listing artikel."
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug (auto)</Label>
                      <Input
                        id="slug"
                        value={draft.slug}
                        onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                        placeholder="checklist-preventive-maintenance-mep"
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              slug: slugify(draft.title) || draft.slug,
                            })
                          }
                        >
                          Generate slug
                        </Button>
                        <Badge className="font-mono">
                          {slugify(draft.slug || draft.title) || "—"}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="thumbnail">Thumbnail URL</Label>
                      <Input
                        id="thumbnail"
                        value={draft.thumbnailUrl}
                        onChange={(e) =>
                          setDraft({ ...draft, thumbnailUrl: e.target.value })
                        }
                        placeholder="https://.../thumb.jpg"
                        inputMode="url"
                      />
                    </div>
                  </div>
                </FormSection>

                <FormSection
                  title="Ringkasan & Tag"
                  description="Excerpt dipakai untuk preview dan fallback meta description."
                >
                  <div className="space-y-2">
                    <Label htmlFor="excerpt">Excerpt</Label>
                    <Textarea
                      id="excerpt"
                      value={draft.excerpt}
                      onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                      placeholder="Ringkasan singkat (2–3 kalimat) untuk preview."
                      className="min-h-28"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tag (pisahkan dengan koma)</Label>
                    <Input
                      id="tags"
                      value={tagsText}
                      onChange={(e) => setTagsText(e.target.value)}
                      placeholder="Maintenance, IoT, Smart Building"
                    />
                  </div>
                </FormSection>

                <FormSection
                  title="Konten"
                  description="Gunakan heading H2/H3, paragraf ringkas, dan poin bullet bila perlu."
                >
                  <div className="space-y-2">
                    <Label htmlFor="content">Konten (rich text sederhana)</Label>
                    <Textarea
                      id="content"
                      value={draft.content}
                      onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                      placeholder="Tulis konten artikel. Gunakan H2/H3 (mis. '## Judul') bila perlu."
                      className="min-h-72"
                    />
                  </div>
                </FormSection>

                <FormSection
                  title="SEO"
                  description="Meta title/description yang natural, canonical opsional, dan health check."
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium",
                        titleHealth === "ok"
                          ? "border-success/25 bg-success/10 text-success"
                          : titleHealth === "warn"
                            ? "border-warning/25 bg-warning/10 text-warning"
                            : "border-danger/25 bg-danger/10 text-danger",
                      )}
                    >
                      Title: {snippetTitle.length}c
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium",
                        descHealth === "ok"
                          ? "border-success/25 bg-success/10 text-success"
                          : descHealth === "warn"
                            ? "border-warning/25 bg-warning/10 text-warning"
                            : "border-danger/25 bg-danger/10 text-danger",
                      )}
                    >
                      Desc: {snippetDesc.length}c
                    </span>
                    <p className="text-xs text-muted">
                      Preview lengkap ada di tab <span className="font-medium text-text">Preview</span>.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="meta-title">Meta title</Label>
                    <Input
                      id="meta-title"
                      value={draft.metaTitle}
                      onChange={(e) => setDraft({ ...draft, metaTitle: e.target.value })}
                      placeholder={draft.title || "Judul artikel"}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="meta-desc">Meta description</Label>
                    <Textarea
                      id="meta-desc"
                      value={draft.metaDescription}
                      onChange={(e) =>
                        setDraft({ ...draft, metaDescription: e.target.value })
                      }
                      placeholder={draft.excerpt || "Ringkasan artikel"}
                      className="min-h-28"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="canonical">Canonical (opsional)</Label>
                    <Input
                      id="canonical"
                      value={draft.canonicalUrl}
                      onChange={(e) => setDraft({ ...draft, canonicalUrl: e.target.value })}
                      placeholder="https://ergrow.id/insight/slug"
                      inputMode="url"
                    />
                  </div>
                </FormSection>
              </div>
            </TabsContent>

            <TabsContent value="preview">
              <div className="grid gap-6">
                <Card className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      Google snippet preview
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={cn("rounded-full border px-3 py-1 text-xs font-medium", titleHealth === "ok" ? "border-success/25 bg-success/10 text-success" : titleHealth === "warn" ? "border-warning/25 bg-warning/10 text-warning" : "border-danger/25 bg-danger/10 text-danger")}>
                        Title: {snippetTitle.length}c
                      </span>
                      <span className={cn("rounded-full border px-3 py-1 text-xs font-medium", descHealth === "ok" ? "border-success/25 bg-success/10 text-success" : descHealth === "warn" ? "border-warning/25 bg-warning/10 text-warning" : "border-danger/25 bg-danger/10 text-danger")}>
                        Desc: {snippetDesc.length}c
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-3xl border border-border bg-surface/60 p-5">
                    <p className="text-sm font-semibold leading-6 text-primary">
                      {snippetTitle}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {draft.canonicalUrl || "https://ergrow.example/insight/" + (draft.slug || "slug")}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-muted">{snippetDesc || "—"}</p>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{draft.category || "Kategori"}</Badge>
                    <span className={statusBadge(draft.status)}>{draft.status}</span>
                    <Badge>{draft.publishDate || "YYYY-MM-DD"}</Badge>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text">
                    {draft.title || "Judul artikel"}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {draft.excerpt || "Excerpt artikel"}
                  </p>
                  <div className="mt-6 rounded-3xl border border-border bg-surface-2/40 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                      Konten
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-muted">
                      {draft.content || "Konten artikel"}
                    </p>
                  </div>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </Drawer>

      <ConfirmDialog
        open={bulkDeleteOpen}
        title="Hapus artikel terpilih?"
        description={`Ada ${selectedIds.size} artikel yang akan dihapus. Tindakan ini tidak bisa dibatalkan.`}
        confirmLabel="Hapus"
        onClose={() => setBulkDeleteOpen(false)}
        onConfirm={bulkDelete}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus artikel?"
        description={
          deleteTarget
            ? `Artikel “${deleteTarget.title}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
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
              entity: "posts",
              entityId: deleteTarget.id,
              message: `Hapus artikel: ${deleteTarget.title}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Artikel dihapus",
            description: "Item berhasil dihapus.",
          });
        }}
      />

      <Modal
        open={saveViewOpen}
        title="Saved Views"
        description="Simpan kombinasi filter (contoh: Draft artikel) agar bisa dipakai ulang."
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
              placeholder="Draft artikel"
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
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-text">{v.name}</p>
                        <p className="mt-1 text-xs text-muted">
                          Terakhir diupdate {formatDateTime(v.updatedAt)}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        className="text-danger hover:bg-danger/10"
                        onClick={() => savedViews.deleteView(v.id)}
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
