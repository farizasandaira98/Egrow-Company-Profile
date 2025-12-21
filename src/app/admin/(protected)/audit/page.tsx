"use client";

import * as React from "react";
import { DataTable, type Column } from "@/components/admin/ui/DataTable";
import { Pagination } from "@/components/admin/ui/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Label, Select } from "@/components/ui/Field";
import { cn } from "@/lib/cn";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedAudit, seedUsers } from "@/lib/admin/seeds";
import type { AdminAuditAction, AdminAuditEvent, AdminUser } from "@/lib/admin/types";
import { useAdminCollection } from "@/lib/admin/useAdminCollection";
import { formatDateTime } from "@/lib/format";

const PAGE_SIZE = 10;

function actionBadge(action: AdminAuditAction) {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    action === "create"
      ? "border-success/25 bg-success/10 text-success"
      : action === "update"
        ? "border-primary/25 bg-primary/10 text-primary"
        : action === "delete"
          ? "border-danger/25 bg-danger/10 text-danger"
          : "border-border bg-surface-2 text-muted",
  );
}

export default function AdminAuditLogPage() {
  const audit = useAdminCollection<AdminAuditEvent>({
    storageKey: adminStorageKeys.audit,
    seed: seedAudit,
  });
  const users = useAdminCollection<AdminUser>({
    storageKey: adminStorageKeys.users,
    seed: seedUsers,
  });

  const ready = audit.ready && users.ready;

  const [query, setQuery] = React.useState("");
  const [action, setAction] = React.useState<"Semua" | AdminAuditAction>("Semua");
  const [actor, setActor] = React.useState<string>("Semua");
  const [entity, setEntity] = React.useState("");
  const [from, setFrom] = React.useState("");
  const [to, setTo] = React.useState("");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const entityQ = entity.trim().toLowerCase();
    const fromTs = from ? new Date(`${from}T00:00:00Z`).getTime() : null;
    const toTs = to ? new Date(`${to}T23:59:59Z`).getTime() : null;

    return audit.items
      .filter((e) => {
        const matchesQuery =
          !q ||
          e.message.toLowerCase().includes(q) ||
          e.entity.toLowerCase().includes(q) ||
          (e.entityId ?? "").toLowerCase().includes(q) ||
          e.actorEmail.toLowerCase().includes(q);

        const matchesAction = action === "Semua" || e.action === action;
        const matchesActor = actor === "Semua" || e.actorEmail === actor;
        const matchesEntity = !entityQ || e.entity.toLowerCase().includes(entityQ);

        const ts = new Date(e.createdAt).getTime();
        const matchesFrom = fromTs === null || ts >= fromTs;
        const matchesTo = toTs === null || ts <= toTs;
        return (
          matchesQuery &&
          matchesAction &&
          matchesActor &&
          matchesEntity &&
          matchesFrom &&
          matchesTo
        );
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }, [action, actor, audit.items, entity, from, query, to]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = React.useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  React.useEffect(() => setPage(1), [action, actor, entity, from, query, to]);

  const columns = React.useMemo<Array<Column<AdminAuditEvent>>>(
    () => [
      {
        header: "Aktivitas",
        cell: (row) => (
          <div className="space-y-1">
            <p className="font-medium text-text">{row.message}</p>
            <p className="text-xs text-muted">
              <span className="font-mono">{row.entity}</span>
              {row.entityId ? (
                <>
                  <span className="text-muted"> • </span>
                  <span className="font-mono">{row.entityId}</span>
                </>
              ) : null}
            </p>
          </div>
        ),
      },
      {
        header: "Action",
        className: "whitespace-nowrap",
        cell: (row) => <span className={actionBadge(row.action)}>{row.action}</span>,
      },
      {
        header: "User",
        className: "whitespace-nowrap",
        cell: (row) => (
          <div className="space-y-1">
            <p className="text-xs text-muted">{row.actorEmail}</p>
            <p className="text-xs text-muted">{row.actorRole}</p>
          </div>
        ),
      },
      {
        header: "Waktu",
        className: "whitespace-nowrap",
        cell: (row) => <span className="text-xs text-muted">{formatDateTime(row.createdAt)}</span>,
      },
    ],
    [],
  );

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
          Audit Log
        </h1>
        <p className="text-sm leading-7 text-muted">
          Catat aktivitas admin: create/update/delete, login/logout, dan perubahan penting lainnya. Demo: data disimpan di localStorage.
        </p>
      </header>

      <Card className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-2 lg:col-span-2">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari message, entity, user..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="action">Action</Label>
            <div className="relative">
              <Select
                id="action"
                value={action}
                onChange={(e) =>
                  setAction(e.target.value === "Semua" ? "Semua" : (e.target.value as AdminAuditAction))
                }
              >
                <option value="Semua">Semua</option>
                <option value="create">create</option>
                <option value="update">update</option>
                <option value="delete">delete</option>
                <option value="login">login</option>
                <option value="logout">logout</option>
              </Select>
              <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                ▾
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="actor">User</Label>
            <div className="relative">
              <Select id="actor" value={actor} onChange={(e) => setActor(e.target.value)}>
                <option value="Semua">Semua</option>
                {users.items.map((u) => (
                  <option key={u.id} value={u.email}>
                    {u.email}
                  </option>
                ))}
              </Select>
              <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted")}>
                ▾
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="entity">Entity</Label>
            <Input
              id="entity"
              value={entity}
              onChange={(e) => setEntity(e.target.value)}
              placeholder="posts, leads, services..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="from">From</Label>
            <Input id="from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="to">To</Label>
            <Input id="to" type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge>
            Total: <span className="font-medium text-text">{ready ? total : "—"}</span>
          </Badge>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => {
              setQuery("");
              setAction("Semua");
              setActor("Semua");
              setEntity("");
              setFrom("");
              setTo("");
            }}
          >
            Reset filter
          </Button>
        </div>
      </Card>

      <DataTable
        columns={columns}
        rows={pageItems}
        rowKey={(r) => r.id}
        loading={!ready}
        emptyTitle="Belum ada aktivitas"
        emptyDescription="Aktivitas akan tercatat saat ada create/update/delete atau login/logout."
        emptyAction={<span className="text-sm text-muted">Tidak ada data</span>}
      />

      <Pagination
        page={safePage}
        pageSize={PAGE_SIZE}
        total={total}
        onPageChange={setPage}
      />
    </div>
  );
}

