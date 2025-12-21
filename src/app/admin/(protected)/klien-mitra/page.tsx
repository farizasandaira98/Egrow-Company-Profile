"use client";

import * as React from "react";
import { ConfirmDialog } from "@/components/admin/ui/ConfirmDialog";
import { DataTable, type Column } from "@/components/admin/ui/DataTable";
import { Pagination } from "@/components/admin/ui/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Label, Select } from "@/components/ui/Field";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedOrganizations } from "@/lib/admin/seeds";
import type {
  AdminOrganization,
  AdminOrganizationCategory,
  AdminOrganizationStatus,
} from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime, slugify } from "@/lib/format";

const PAGE_SIZE = 10;

function statusBadge(status: AdminOrganizationStatus) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    status === "active"
      ? "border-success/25 bg-success/10 text-success"
      : "border-border bg-surface-2 text-muted",
  );
}

function createId(name: string) {
  const base = slugify(name);
  if (!base) {
    return typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
  return base;
}

function createBlank(category: AdminOrganizationCategory): AdminOrganization {
  return {
    id: "",
    name: "",
    logoUrl: "",
    websiteUrl: "",
    category,
    order: 1,
    status: "active",
    updatedAt: new Date().toISOString(),
  };
}

export default function AdminOrganizationsPage() {
  const { toast } = useToast();
  const orgs = useAdminCollection<AdminOrganization>({
    storageKey: adminStorageKeys.organizations,
    seed: seedOrganizations,
  });

  const [tab, setTab] = React.useState<AdminOrganizationCategory>("Client");
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<"Semua" | AdminOrganizationStatus>("Semua");
  const [page, setPage] = React.useState(1);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"create" | "edit">("edit");
  const [draft, setDraft] = React.useState<AdminOrganization>(createBlank("Client"));
  const [formError, setFormError] = React.useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminOrganization | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return orgs.items
      .filter((o) => {
        const matchesTab = o.category === tab;
        const matchesQuery =
          !q ||
          o.name.toLowerCase().includes(q) ||
          o.websiteUrl.toLowerCase().includes(q);
        const matchesStatus = status === "Semua" || o.status === status;
        return matchesTab && matchesQuery && matchesStatus;
      })
      .sort((a, b) => (a.order !== b.order ? a.order - b.order : a.name.localeCompare(b.name)));
  }, [orgs.items, query, status, tab]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [query, status, tab]);

  const columns = React.useMemo<Array<Column<AdminOrganization>>>(
    () => [
      {
        header: tab === "Client" ? "Client" : "Partner",
        cell: (row) => (
          <div className="flex items-start gap-3">
            <div className="h-11 w-11 overflow-hidden rounded-2xl border border-border bg-surface-2">
              {row.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={row.logoUrl}
                  alt={row.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center text-xs text-muted">
                  LOGO
                </div>
              )}
            </div>
            <div className="min-w-0 space-y-1">
              <p className="truncate font-medium text-text">{row.name}</p>
              <p className="truncate text-xs text-muted">
                {row.websiteUrl || "Website belum diisi"}
              </p>
            </div>
          </div>
        ),
      },
      {
        header: "Urutan",
        className: "whitespace-nowrap",
        cell: (row) => (
          <span className="font-mono text-xs text-muted">{row.order}</span>
        ),
      },
      {
        header: "Status",
        className: "whitespace-nowrap",
        cell: (row) => <span className={statusBadge(row.status)}>{row.status}</span>,
      },
      {
        header: "Update",
        className: "whitespace-nowrap",
        cell: (row) => (
          <span className="text-xs text-muted">{formatDateTime(row.updatedAt)}</span>
        ),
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
    [tab],
  );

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
    const name = draft.name.trim();
    const order = Number.isFinite(draft.order) ? Number(draft.order) : NaN;
    if (!name) return fail("Nama perlu diisi.");
    if (!Number.isFinite(order) || order < 1) return fail("Urutan tampil minimal 1.");

    const id = draft.id || createId(name);
    const idTaken = orgs.items.some((o) => o.id === id && o.id !== draft.id);
    if (idTaken) return fail("ID sudah dipakai. Ubah nama atau tambahkan variasi.");

    const payload: AdminOrganization = {
      ...draft,
      id,
      name,
      order,
      updatedAt: new Date().toISOString(),
    };

    const exists = orgs.items.some((o) => o.id === payload.id);
    if (exists) orgs.updateItem(payload.id, payload);
    else orgs.createItem(payload);

    setDrawerOpen(false);
    setDraft(createBlank(tab));
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: exists ? "update" : "create",
        entity: "organizations",
        entityId: payload.id,
        message: `${exists ? "Update" : "Buat"} ${payload.category.toLowerCase()}: ${payload.name}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Tersimpan",
      description: exists ? "Data berhasil diperbarui." : "Item baru ditambahkan.",
    });
  };

  return (
    <Tabs
      value={tab}
      onValueChange={(v) => setTab(v === "Partner" ? "Partner" : "Client")}
      className="space-y-8"
    >
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
          Kelola Klien & Mitra
        </h1>
        <p className="text-sm leading-7 text-muted">
          Kelola logo, website, urutan tampil, dan status untuk ditampilkan di halaman Klien & Mitra.
        </p>
        <TabsList>
          <TabsTrigger value="Client">Client</TabsTrigger>
          <TabsTrigger value="Partner">Partner</TabsTrigger>
        </TabsList>
      </header>

      <TabsContent value="Client">
        <Card className="p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="grid flex-1 gap-4 md:grid-cols-3">
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="search-client">Search</Label>
                <Input
                  id="search-client"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari client..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status-client">Status</Label>
                <div className="relative">
                  <Select
                    id="status-client"
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminOrganizationStatus))
                    }
                  >
                    <option value="Semua">Semua</option>
                    <option value="active">active</option>
                    <option value="inactive">inactive</option>
                  </Select>
                  <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                    ▾
                  </span>
                </div>
              </div>
              <div className="flex items-end">
                <Badge>
                  Total: <span className="font-medium text-text">{orgs.ready ? total : "—"}</span>
                </Badge>
              </div>
            </div>
            <Button
              type="button"
              onClick={() => {
                setFormError(null);
                setMode("create");
                setDraft(createBlank("Client"));
                setDrawerOpen(true);
              }}
            >
              Tambah Client
            </Button>
          </div>
        </Card>

        <div className="mt-6">
          <DataTable
            columns={columns}
            rows={pageItems}
            rowKey={(r) => r.id}
            loading={!orgs.ready}
            emptyTitle="Belum ada client"
            emptyDescription="Tambahkan client untuk memperkuat trust calon klien B2B."
            emptyAction={
              <Button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setMode("create");
                  setDraft(createBlank("Client"));
                  setDrawerOpen(true);
                }}
              >
                Tambah Client
              </Button>
            }
          />
          <div className="mt-6">
            <Pagination
              page={safePage}
              pageSize={PAGE_SIZE}
              total={total}
              onPageChange={setPage}
            />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="Partner">
        <Card className="p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="grid flex-1 gap-4 md:grid-cols-3">
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="search-partner">Search</Label>
                <Input
                  id="search-partner"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari partner..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status-partner">Status</Label>
                <div className="relative">
                  <Select
                    id="status-partner"
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminOrganizationStatus))
                    }
                  >
                    <option value="Semua">Semua</option>
                    <option value="active">active</option>
                    <option value="inactive">inactive</option>
                  </Select>
                  <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                    ▾
                  </span>
                </div>
              </div>
              <div className="flex items-end">
                <Badge>
                  Total: <span className="font-medium text-text">{orgs.ready ? total : "—"}</span>
                </Badge>
              </div>
            </div>
            <Button
              type="button"
              onClick={() => {
                setFormError(null);
                setMode("create");
                setDraft(createBlank("Partner"));
                setDrawerOpen(true);
              }}
            >
              Tambah Partner
            </Button>
          </div>
        </Card>

        <div className="mt-6">
          <DataTable
            columns={columns}
            rows={pageItems}
            rowKey={(r) => r.id}
            loading={!orgs.ready}
            emptyTitle="Belum ada partner"
            emptyDescription="Tambahkan partner untuk menunjukkan ekosistem kerja dan kesiapan eksekusi."
            emptyAction={
              <Button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setMode("create");
                  setDraft(createBlank("Partner"));
                  setDrawerOpen(true);
                }}
              >
                Tambah Partner
              </Button>
            }
          />
          <div className="mt-6">
            <Pagination
              page={safePage}
              pageSize={PAGE_SIZE}
              total={total}
              onPageChange={setPage}
            />
          </div>
        </div>
      </TabsContent>

      <Drawer
        open={drawerOpen}
        title={mode === "create" ? "Tambah Item" : "Edit Item"}
        description="Isi data logo/website bila tersedia. Urutan lebih kecil akan tampil lebih dulu."
        onClose={() => setDrawerOpen(false)}
        footer={
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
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
          </div>
        }
      >
        {!orgs.ready ? (
          <p className="text-sm text-muted">Memuat data...</p>
        ) : (
          <div className="grid gap-5">
            {formError ? <p className="text-sm text-danger">{formError}</p> : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nama</Label>
                <Input
                  id="name"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder={draft.category === "Client" ? "Nama client" : "Nama partner"}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Kategori</Label>
                <div className="relative">
                  <Select
                    id="category"
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        category: e.target.value as AdminOrganizationCategory,
                      })
                    }
                  >
                    <option value="Client">Client</option>
                    <option value="Partner">Partner</option>
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="logo">Logo URL</Label>
                <Input
                  id="logo"
                  value={draft.logoUrl}
                  onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                  placeholder="https://.../logo.png"
                  inputMode="url"
                />
                <p className="text-xs text-muted">Bisa diisi URL dari Media Library.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  value={draft.websiteUrl}
                  onChange={(e) => setDraft({ ...draft, websiteUrl: e.target.value })}
                  placeholder="https://perusahaan.com"
                  inputMode="url"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
              <div className="space-y-2">
                <Label htmlFor="status-d">Status</Label>
                <div className="relative">
                  <Select
                    id="status-d"
                    value={draft.status}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        status: e.target.value as AdminOrganizationStatus,
                      })
                    }
                  >
                    <option value="active">active</option>
                    <option value="inactive">inactive</option>
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus item?"
        description={
          deleteTarget
            ? `Item “${deleteTarget.name}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
            : "Item akan dihapus."
        }
        onClose={() => {
          setConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (!deleteTarget) return;
          orgs.deleteItem(deleteTarget.id);
          const actor = getAdminUser();
          if (actor) {
            appendAuditEvent({
              action: "delete",
              entity: "organizations",
              entityId: deleteTarget.id,
              message: `Hapus ${deleteTarget.category.toLowerCase()}: ${deleteTarget.name}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Item dihapus",
            description: "Data berhasil dihapus.",
          });
        }}
      />
    </Tabs>
  );
}
