"use client";

import * as React from "react";
import { ConfirmDialog } from "@/components/admin/ui/ConfirmDialog";
import { DataTable, type Column } from "@/components/admin/ui/DataTable";
import { Pagination } from "@/components/admin/ui/Pagination";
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
import { seedLeads, seedUsers } from "@/lib/admin/seeds";
import type { AdminLead, AdminLeadStatus, AdminUser } from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime } from "@/lib/format";

const PAGE_SIZE = 8;

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function statusLabel(status: AdminLeadStatus) {
  if (status === "baru") return "Baru";
  if (status === "diproses") return "Diproses";
  return "Selesai";
}

function statusBadge(status: AdminLeadStatus) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    status === "baru"
      ? "border-primary/25 bg-primary/10 text-primary"
      : status === "diproses"
        ? "border-warning/25 bg-warning/10 text-warning"
        : "border-success/25 bg-success/10 text-success",
  );
}

function createBlankLead(): AdminLead {
  const now = new Date().toISOString();
  return {
    id: uuid(),
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    status: "baru",
    assignedToUserId: null,
    internalNotes: "",
    createdAt: now,
    updatedAt: now,
  };
}

export default function AdminLeadsPage() {
  const { toast } = useToast();
  const leads = useAdminCollection<AdminLead>({
    storageKey: adminStorageKeys.leads,
    seed: seedLeads,
  });
  const users = useAdminCollection<AdminUser>({
    storageKey: adminStorageKeys.users,
    seed: seedUsers,
  });

  const ready = leads.ready && users.ready;

  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<"Semua" | AdminLeadStatus>("Semua");
  const [assigned, setAssigned] = React.useState<string>("Semua");
  const [page, setPage] = React.useState(1);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<AdminLead>(createBlankLead());
  const [mode, setMode] = React.useState<"create" | "edit">("edit");
  const [formError, setFormError] = React.useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminLead | null>(null);

  const userById = React.useMemo(() => {
    const map = new Map<string, AdminUser>();
    users.items.forEach((u) => map.set(u.id, u));
    return map;
  }, [users.items]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = leads.items.filter((l) => {
      const matchesQuery =
        q.length === 0 ||
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.message.toLowerCase().includes(q);
      const matchesStatus = status === "Semua" || l.status === status;
      const matchesAssigned =
        assigned === "Semua"
          ? true
          : assigned === "Unassigned"
            ? !l.assignedToUserId
            : l.assignedToUserId === assigned;
      return matchesQuery && matchesStatus && matchesAssigned;
    });
    return result.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [assigned, leads.items, query, status]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [assigned, query, status]);

  const columns = React.useMemo<Array<Column<AdminLead>>>(
    () => [
      {
        header: "Kontak",
        cell: (row) => (
          <div className="space-y-1">
            <p className="font-medium text-text">{row.name || "—"}</p>
            <p className="text-xs text-muted">{row.email || "—"}</p>
            <p className="text-xs text-muted line-clamp-2">{row.message}</p>
          </div>
        ),
      },
      {
        header: "Perusahaan",
        className: "whitespace-nowrap",
        cell: (row) => (
          <div className="space-y-1">
            <p className="text-sm font-medium text-text">{row.company || "—"}</p>
            <p className="text-xs text-muted">{row.phone || "—"}</p>
          </div>
        ),
      },
      {
        header: "Status",
        className: "whitespace-nowrap",
        cell: (row) => (
          <span className={statusBadge(row.status)}>{statusLabel(row.status)}</span>
        ),
      },
      {
        header: "Assigned",
        className: "whitespace-nowrap",
        cell: (row) => {
          const assignee = row.assignedToUserId
            ? userById.get(row.assignedToUserId)
            : null;
          return (
            <span className="text-xs text-muted">
              {assignee ? assignee.name : "—"}
            </span>
          );
        },
      },
      {
        header: "Masuk",
        className: "whitespace-nowrap",
        cell: (row) => (
          <span className="text-xs text-muted">{formatDateTime(row.createdAt)}</span>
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
              Detail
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
    [userById],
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
    const email = draft.email.trim();
    const message = draft.message.trim();
    if (!name) return fail("Nama kontak perlu diisi.");
    if (!email) return fail("Email perlu diisi.");
    if (!message) return fail("Pesan perlu diisi.");

    const payload: AdminLead = {
      ...draft,
      name,
      email,
      message,
      updatedAt: new Date().toISOString(),
    };

    const exists = leads.items.some((l) => l.id === payload.id);
    if (exists) leads.updateItem(payload.id, payload);
    else leads.createItem(payload);

    setDrawerOpen(false);
    setDraft(createBlankLead());
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: exists ? "update" : "create",
        entity: "leads",
        entityId: payload.id,
        message: `${exists ? "Update" : "Tambah"} lead: ${payload.name} (${payload.company || "-"})`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Lead tersimpan",
      description: exists ? "Perubahan berhasil diperbarui." : "Lead baru ditambahkan.",
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Kelola Kontak & Leads
          </h1>
          <p className="text-sm leading-7 text-muted">
            Inbox pesan masuk dari form kontak. Atur status, assign ke admin, dan simpan catatan internal.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setFormError(null);
            setMode("create");
            setDraft(createBlankLead());
            setDrawerOpen(true);
          }}
        >
          Tambah Lead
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
              placeholder="Cari nama, email, perusahaan, atau pesan..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <div className="relative">
              <Select
                id="status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminLeadStatus))
                }
              >
                <option value="Semua">Semua</option>
                <option value="baru">Baru</option>
                <option value="diproses">Diproses</option>
                <option value="selesai">Selesai</option>
              </Select>
              <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                ▾
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="assigned">Assigned</Label>
            <div className="relative">
              <Select
                id="assigned"
                value={assigned}
                onChange={(e) => setAssigned(e.target.value)}
              >
                <option value="Semua">Semua</option>
                <option value="Unassigned">Belum di-assign</option>
                {users.items.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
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
            Tip: assign lead → tambahkan catatan → update status
          </Badge>
        </div>
      </Card>

      <DataTable
        columns={columns}
        rows={pageItems}
        rowKey={(r) => r.id}
        loading={!ready}
        emptyTitle="Belum ada lead"
        emptyDescription="Lead akan masuk saat calon klien mengirim pesan dari halaman Kontak."
        emptyAction={
          <Button
            type="button"
            onClick={() => {
              setFormError(null);
              setMode("create");
              setDraft(createBlankLead());
              setDrawerOpen(true);
            }}
          >
            Tambah Lead
          </Button>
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
        title={mode === "create" ? "Tambah Lead" : "Detail Lead"}
        description="Kelola status, assignment, dan catatan internal."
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
        {!ready ? (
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
                  placeholder="Nama PIC"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Perusahaan</Label>
                <Input
                  id="company"
                  value={draft.company}
                  onChange={(e) => setDraft({ ...draft, company: e.target.value })}
                  placeholder="Nama perusahaan"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  placeholder="nama@perusahaan.com"
                  inputMode="email"
                  autoComplete="email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telepon/WhatsApp</Label>
                <Input
                  id="phone"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  placeholder="+62..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Pesan</Label>
              <Textarea
                id="message"
                value={draft.message}
                onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                placeholder="Tulis kebutuhan / brief singkat..."
                className="min-h-40"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="status-d">Status</Label>
                <div className="relative">
                  <Select
                    id="status-d"
                    value={draft.status}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value as AdminLeadStatus })
                    }
                  >
                    <option value="baru">Baru</option>
                    <option value="diproses">Diproses</option>
                    <option value="selesai">Selesai</option>
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="assign">Assign ke</Label>
                <div className="relative">
                  <Select
                    id="assign"
                    value={draft.assignedToUserId ?? ""}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        assignedToUserId: e.target.value ? e.target.value : null,
                      })
                    }
                  >
                    <option value="">—</option>
                    {users.items
                      .filter((u) => u.status === "active")
                      .map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.name}
                        </option>
                      ))}
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Catatan internal</Label>
              <Textarea
                id="notes"
                value={draft.internalNotes}
                onChange={(e) => setDraft({ ...draft, internalNotes: e.target.value })}
                placeholder="Catat kebutuhan, estimasi scope, follow-up, dan next step."
                className="min-h-32"
              />
              <p className="text-xs leading-6 text-muted">
                Catatan ini tidak tampil di website publik.
              </p>
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus lead?"
        description={
          deleteTarget
            ? `Lead dari “${deleteTarget.name}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
            : "Item akan dihapus."
        }
        onClose={() => {
          setConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (!deleteTarget) return;
          leads.deleteItem(deleteTarget.id);
          const actor = getAdminUser();
          if (actor) {
            appendAuditEvent({
              action: "delete",
              entity: "leads",
              entityId: deleteTarget.id,
              message: `Hapus lead: ${deleteTarget.name} (${deleteTarget.company || "-"})`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Lead dihapus",
            description: "Item lead berhasil dihapus.",
          });
        }}
      />
    </div>
  );
}
