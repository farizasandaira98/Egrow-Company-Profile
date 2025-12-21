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
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedUsers } from "@/lib/admin/seeds";
import type { AdminRole, AdminUser, AdminUserStatus } from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime } from "@/lib/format";
import { roleLabel } from "@/lib/admin/permissions";

const PAGE_SIZE = 8;

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function statusBadge(status: AdminUserStatus) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    status === "active"
      ? "border-success/25 bg-success/10 text-success"
      : "border-danger/25 bg-danger/10 text-danger",
  );
}

function createBlankUser(): AdminUser {
  const now = new Date().toISOString();
  return {
    id: uuid(),
    name: "",
    email: "",
    role: "editor",
    status: "active",
    password: "",
    createdAt: now,
    updatedAt: now,
  };
}

export default function AdminUsersPage() {
  const { toast } = useToast();
  const users = useAdminCollection<AdminUser>({
    storageKey: adminStorageKeys.users,
    seed: seedUsers,
  });

  const [query, setQuery] = React.useState("");
  const [role, setRole] = React.useState<"Semua" | AdminRole>("Semua");
  const [status, setStatus] = React.useState<"Semua" | AdminUserStatus>("Semua");
  const [page, setPage] = React.useState(1);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<AdminUser>(createBlankUser());
  const [mode, setMode] = React.useState<"create" | "edit">("edit");
  const [formError, setFormError] = React.useState<string | null>(null);

  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<AdminUser | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.items.filter((u) => {
      const matchesQuery =
        q.length === 0 ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);
      const matchesRole = role === "Semua" || u.role === role;
      const matchesStatus = status === "Semua" || u.status === status;
      return matchesQuery && matchesRole && matchesStatus;
    });
  }, [query, role, status, users.items]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [query, role, status]);

  const columns = React.useMemo<Array<Column<AdminUser>>>(
    () => [
      {
        header: "Pengguna",
        cell: (row) => (
          <div className="space-y-1">
            <p className="font-medium text-text">{row.name}</p>
            <p className="text-xs text-muted">{row.email}</p>
            {row.lastLoginAt ? (
              <p className="text-xs text-muted">
                Login terakhir: {formatDateTime(row.lastLoginAt)}
              </p>
            ) : (
              <p className="text-xs text-muted">Belum pernah login</p>
            )}
          </div>
        ),
      },
      {
        header: "Role",
        className: "whitespace-nowrap",
        cell: (row) => (
          <span className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-text">
            {roleLabel(row.role)}
          </span>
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
    const email = draft.email.trim().toLowerCase();
    const password = draft.password;
    if (!name) return fail("Nama perlu diisi.");
    if (!email || !isEmail(email)) return fail("Email tidak valid.");
    if (!password || password.length < 8) return fail("Password minimal 8 karakter (demo).");

    const emailTaken = users.items.some(
      (u) => u.email.toLowerCase() === email && u.id !== draft.id,
    );
    if (emailTaken) return fail("Email sudah dipakai. Gunakan email lain.");

    const payload: AdminUser = {
      ...draft,
      name,
      email,
      updatedAt: new Date().toISOString(),
    };

    const exists = users.items.some((u) => u.id === payload.id);
    if (exists) users.updateItem(payload.id, payload);
    else users.createItem(payload);

    setDrawerOpen(false);
    setDraft(createBlankUser());
    const actor = getAdminUser();
    if (actor) {
      appendAuditEvent({
        action: exists ? "update" : "create",
        entity: "users",
        entityId: payload.id,
        message: `${exists ? "Update" : "Buat"} user: ${payload.email} (${roleLabel(payload.role)})`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Pengguna tersimpan",
      description: exists ? "Perubahan diperbarui." : "Pengguna baru ditambahkan.",
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            Pengguna & Hak Akses
          </h1>
          <p className="text-sm leading-7 text-muted">
            Kelola user admin beserta role dan status. Demo ini menyimpan data di localStorage.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setFormError(null);
            setMode("create");
            setDraft(createBlankUser());
            setDrawerOpen(true);
          }}
        >
          Tambah Pengguna
        </Button>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2 md:col-span-1">
                <Label htmlFor="search">Search</Label>
                <Input
                  id="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari nama atau email..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <div className="relative">
                  <Select
                    id="role"
                    value={role}
                    onChange={(e) =>
                      setRole(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminRole))
                    }
                  >
                    <option value="Semua">Semua</option>
                    <option value="super_admin">Super Admin</option>
                    <option value="editor">Editor</option>
                  </Select>
                  <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                    ▾
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <div className="relative">
                  <Select
                    id="status"
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminUserStatus))
                    }
                  >
                    <option value="Semua">Semua</option>
                    <option value="active">active</option>
                    <option value="disabled">disabled</option>
                  </Select>
                  <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                    ▾
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Badge>
                Total: <span className="font-medium text-text">{users.ready ? total : "—"}</span>
              </Badge>
              <Badge className="hidden sm:inline-flex">
                Catatan: password disimpan plaintext hanya untuk demo.
              </Badge>
            </div>
          </Card>

          <DataTable
            columns={columns}
            rows={pageItems}
            rowKey={(r) => r.id}
            loading={!users.ready}
            emptyTitle="Belum ada pengguna"
            emptyDescription="Tambahkan Super Admin atau Editor untuk mulai mengelola konten."
            emptyAction={
              <Button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setMode("create");
                  setDraft(createBlankUser());
                  setDrawerOpen(true);
                }}
              >
                Tambah Pengguna
              </Button>
            }
          />

          <Pagination
            page={safePage}
            pageSize={PAGE_SIZE}
            total={total}
            onPageChange={setPage}
          />
        </div>

        <Card className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Ringkasan Role
          </p>
          <div className="mt-4 grid gap-4">
            <div className="rounded-2xl border border-border bg-surface/60 p-4">
              <p className="text-sm font-semibold text-text">Super Admin</p>
              <p className="mt-1 text-sm leading-7 text-muted">
                Akses penuh: semua menu (konten, leads, SEO, media, audit, dan pengguna).
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-surface/60 p-4">
              <p className="text-sm font-semibold text-text">Editor</p>
              <p className="mt-1 text-sm leading-7 text-muted">
                Akses terbatas: hanya <span className="font-medium text-text">Artikel/Insight</span> dan{" "}
                <span className="font-medium text-text">Portofolio</span>. Menu lain tampil dalam keadaan disabled.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Drawer
        open={drawerOpen}
        title={mode === "create" ? "Tambah Pengguna" : "Edit Pengguna"}
        description="Atur role, status, dan password (demo)."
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
        {!users.ready ? (
          <p className="text-sm text-muted">Memuat data...</p>
        ) : (
          <div className="grid gap-5">
            {formError ? <p className="text-sm text-danger">{formError}</p> : null}

            <div className="space-y-2">
              <Label htmlFor="name">Nama</Label>
              <Input
                id="name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Nama admin"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                placeholder="nama@ergrow.id"
                inputMode="email"
                autoComplete="email"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="role-d">Role</Label>
                <div className="relative">
                  <Select
                    id="role-d"
                    value={draft.role}
                    onChange={(e) => setDraft({ ...draft, role: e.target.value as AdminRole })}
                  >
                    <option value="super_admin">Super Admin</option>
                    <option value="editor">Editor</option>
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status-d">Status</Label>
                <div className="relative">
                  <Select
                    id="status-d"
                    value={draft.status}
                    onChange={(e) =>
                      setDraft({ ...draft, status: e.target.value as AdminUserStatus })
                    }
                  >
                    <option value="active">active</option>
                    <option value="disabled">disabled</option>
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={draft.password}
                onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                placeholder="Minimal 8 karakter"
                autoComplete="new-password"
              />
              <p className="text-xs leading-6 text-muted">
                Demo only: password disimpan plaintext di localStorage. Untuk production, gunakan hashing + server-side auth.
              </p>
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmDialog
        open={confirmOpen}
        title="Hapus pengguna?"
        description={
          deleteTarget
            ? `Pengguna “${deleteTarget.name}” akan dihapus. Tindakan ini tidak bisa dibatalkan.`
            : "Item akan dihapus."
        }
        onClose={() => {
          setConfirmOpen(false);
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (!deleteTarget) return;
          users.deleteItem(deleteTarget.id);
          const actor = getAdminUser();
          if (actor) {
            appendAuditEvent({
              action: "delete",
              entity: "users",
              entityId: deleteTarget.id,
              message: `Hapus user: ${deleteTarget.email}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Pengguna dihapus",
            description: "User berhasil dihapus.",
          });
        }}
      />
    </div>
  );
}
