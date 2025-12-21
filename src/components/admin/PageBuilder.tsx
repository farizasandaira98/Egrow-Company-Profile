"use client";

import * as React from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Drawer } from "@/components/ui/Drawer";
import { Input, Label, Select, Textarea } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { ConfirmDialog } from "@/components/admin/ui/ConfirmDialog";
import { cn } from "@/lib/cn";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import type { AdminPageSection, AdminPageSectionType } from "@/lib/admin/types";
import { formatDateTime } from "@/lib/format";

type FieldKind = "text" | "textarea" | "url";

type SectionField = {
  key: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
  helperText?: string;
};

export type PageBuilderMeta = Record<
  AdminPageSectionType,
  {
    label: string;
    description: string;
    fields: SectionField[];
    defaultData: Record<string, string>;
  }
>;

function uuid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function moveSection(
  sections: AdminPageSection[],
  fromId: string,
  toId: string,
) {
  const fromIndex = sections.findIndex((s) => s.id === fromId);
  const toIndex = sections.findIndex((s) => s.id === toId);
  if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return sections;
  const next = [...sections];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function PageBuilder({
  title,
  description,
  ready,
  sections,
  setSections,
  onReset,
  auditRef,
  meta,
  allowedTypes,
  tips,
}: {
  title: string;
  description: string;
  ready: boolean;
  sections: AdminPageSection[];
  setSections: (next: AdminPageSection[]) => void;
  onReset: () => void;
  auditRef?: { entity: string; entityId?: string };
  meta: PageBuilderMeta;
  allowedTypes: AdminPageSectionType[];
  tips: Array<{ title: string; body: string }>;
}) {
  const { toast } = useToast();
  const [dragId, setDragId] = React.useState<string | null>(null);

  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<AdminPageSection | null>(null);

  const [addOpen, setAddOpen] = React.useState(false);
  const [newType, setNewType] = React.useState<AdminPageSectionType>(
    allowedTypes[0] ?? "hero",
  );

  const [confirmReset, setConfirmReset] = React.useState(false);

  const openEdit = (section: AdminPageSection) => {
    setDraft(section);
    setDrawerOpen(true);
  };

  const updateSection = (id: string, patch: Partial<AdminPageSection>) => {
    setSections(
      sections.map((s) =>
        s.id === id ? { ...s, ...patch, updatedAt: new Date().toISOString() } : s,
      ),
    );
  };

  const onDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const next = moveSection(sections, dragId, targetId).map((s) => ({
      ...s,
      updatedAt: new Date().toISOString(),
    }));
    setSections(next);
    setDragId(null);
    const actor = getAdminUser();
    if (actor && auditRef) {
      appendAuditEvent({
        action: "update",
        entity: auditRef.entity,
        entityId: auditRef.entityId,
        message: `Reorder section — ${title}`,
        actorEmail: actor.email,
        actorRole: actor.role,
      });
    }
    toast({
      variant: "success",
      title: "Urutan diperbarui",
      description: "Perubahan urutan section tersimpan (demo).",
      durationMs: 2400,
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
            {title}
          </h1>
          <p className="text-sm leading-7 text-muted">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setConfirmReset(true)}
          >
            Reset
          </Button>
          <Button type="button" onClick={() => setAddOpen(true)}>
            Tambah Section
          </Button>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Section List
              </p>
              <p className="text-sm text-muted">
                Drag & drop untuk reorder, lalu edit detail per section.
              </p>
            </div>
            <Badge className="hidden sm:inline-flex">
              <span className="text-xs">Auto layout</span>
              <span className="h-1 w-1 rounded-full bg-border" />
              <span className="text-xs">Spacing 8px</span>
            </Badge>
          </div>

          <div className="mt-6 grid gap-3">
            {!ready ? (
              <div className="rounded-2xl border border-border bg-surface-2/40 p-6 text-sm text-muted">
                Memuat konfigurasi...
              </div>
            ) : sections.length === 0 ? (
              <div className="rounded-2xl border border-border bg-surface-2/40 p-6 text-sm text-muted">
                Belum ada section. Tambahkan section untuk mulai menyusun halaman.
              </div>
            ) : (
              sections.map((s, index) => {
                const sectionMeta = meta[s.type];
                return (
                  <div
                    key={s.id}
                    draggable
                    onDragStart={() => setDragId(s.id)}
                    onDragEnd={() => setDragId(null)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => onDrop(s.id)}
                    className={cn(
                      "group rounded-3xl border border-border bg-surface/60 p-5",
                      "transition-[background-color,border-color,transform] duration-300 ease-out-premium",
                      "hover:bg-surface hover:border-[color:var(--ring)]",
                      dragId === s.id ? "ring-soft" : "",
                    )}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-border bg-surface-2 text-xs text-muted">
                            {index + 1}
                          </span>
                          <p className="min-w-0 truncate text-sm font-semibold text-text">
                            {s.title}
                          </p>
                          <Badge>
                            <span className="text-xs">
                              {sectionMeta?.label ?? s.type}
                            </span>
                          </Badge>
                          <Badge
                            className={cn(
                              s.enabled
                                ? "border-success/25 bg-success/10 text-success"
                                : "bg-surface-2 text-muted",
                            )}
                          >
                            {s.enabled ? "Aktif" : "Nonaktif"}
                          </Badge>
                        </div>
                        <p className="text-sm leading-7 text-muted">
                          {sectionMeta?.description ?? "—"}
                        </p>
                        <p className="text-xs text-muted">
                          Terakhir diubah: {formatDateTime(s.updatedAt)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs text-muted">
                          <input
                            type="checkbox"
                            className="h-4 w-4 accent-[color:var(--accent)]"
                            checked={s.enabled}
                            onChange={(e) => {
                              updateSection(s.id, { enabled: e.target.checked });
                              toast({
                                variant: "success",
                                title: e.target.checked
                                  ? "Section diaktifkan"
                                  : "Section dinonaktifkan",
                                description: s.title,
                                durationMs: 2200,
                              });
                            }}
                          />
                          Tampilkan
                        </label>

                        <button
                          type="button"
                          className={cn(
                            "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text",
                            "transition-[background-color,border-color,transform] duration-300 ease-out-premium",
                            "hover:bg-surface-2 hover:border-[color:var(--ring)]",
                            "disabled:opacity-50 disabled:pointer-events-none",
                          )}
                          disabled={index === 0}
                          aria-label="Pindah ke atas"
                          onClick={() => {
                            const prevId = sections[index - 1]?.id;
                            if (!prevId) return;
                            setSections(moveSection(sections, s.id, prevId));
                          }}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className={cn(
                            "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-text",
                            "transition-[background-color,border-color,transform] duration-300 ease-out-premium",
                            "hover:bg-surface-2 hover:border-[color:var(--ring)]",
                            "disabled:opacity-50 disabled:pointer-events-none",
                          )}
                          disabled={index === sections.length - 1}
                          aria-label="Pindah ke bawah"
                          onClick={() => {
                            const nextId = sections[index + 1]?.id;
                            if (!nextId) return;
                            setSections(moveSection(sections, s.id, nextId));
                          }}
                        >
                          ↓
                        </button>

                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => openEdit(s)}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Tips
            </p>
            <div className="mt-4 grid gap-4">
              {tips.map((t) => (
                <div
                  key={t.title}
                  className="rounded-2xl border border-border bg-surface/60 p-4"
                >
                  <p className="text-sm font-semibold text-text">{t.title}</p>
                  <p className="mt-1 text-sm leading-7 text-muted">{t.body}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Preview (placeholder)
            </p>
            <p className="mt-3 text-sm leading-7 text-muted">
              Pada implementasi production, builder ini akan memetakan section ke
              komponen halaman publik (SSG/ISR). Di demo ini, perubahan hanya
              disimpan di localStorage.
            </p>
            <div className="mt-5 grid gap-3">
              {sections
                .filter((s) => s.enabled)
                .slice(0, 4)
                .map((s) => (
                  <div
                    key={`preview-${s.id}`}
                    className="rounded-2xl border border-border bg-surface-2/40 p-4"
                  >
                    <p className="text-sm font-medium text-text">{s.title}</p>
                    <p className="mt-1 text-xs text-muted">
                      {meta[s.type]?.label ?? s.type}
                    </p>
                  </div>
                ))}
              {sections.filter((s) => s.enabled).length === 0 ? (
                <p className="text-sm text-muted">
                  Tidak ada section aktif. Aktifkan section untuk melihat preview
                  list.
                </p>
              ) : null}
            </div>
          </Card>
        </div>
      </div>

      <Drawer
        open={drawerOpen}
        title={draft?.title ? `Edit — ${draft.title}` : "Edit Section"}
        description="Ubah copywriting dan detail section. Gunakan bahasa Indonesia profesional dan ringkas."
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
            <Button
              type="button"
              onClick={() => {
                if (!draft) return;
                updateSection(draft.id, { ...draft });
                setDrawerOpen(false);
                const actor = getAdminUser();
                if (actor && auditRef) {
                  appendAuditEvent({
                    action: "update",
                    entity: auditRef.entity,
                    entityId: auditRef.entityId,
                    message: `Update section: ${draft.title}`,
                    actorEmail: actor.email,
                    actorRole: actor.role,
                  });
                }
                toast({
                  variant: "success",
                  title: "Section tersimpan",
                  description: draft.title,
                });
              }}
            >
              Simpan
            </Button>
          </div>
        }
      >
        {!draft ? (
          <p className="text-sm text-muted">Pilih section untuk diedit.</p>
        ) : (
          <div className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="section-title">Judul section</Label>
                <Input
                  id="section-title"
                  value={draft.title}
                  onChange={(e) =>
                    setDraft({ ...draft, title: e.target.value })
                  }
                  placeholder="Hero"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="section-type">Tipe</Label>
                <div className="relative">
                  <Select
                    id="section-type"
                    value={draft.type}
                    onChange={(e) => {
                      const next = e.target.value as AdminPageSectionType;
                      const nextMeta = meta[next];
                      setDraft({
                        ...draft,
                        type: next,
                        title: nextMeta?.label ?? draft.title,
                        data: nextMeta?.defaultData ?? draft.data,
                      });
                    }}
                  >
                    {allowedTypes.map((t) => (
                      <option key={t} value={t}>
                        {meta[t]?.label ?? t}
                      </option>
                    ))}
                  </Select>
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
                    ▾
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-surface-2/40 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Copy & Konten
              </p>
              <p className="mt-2 text-sm leading-7 text-muted">
                {meta[draft.type]?.description ?? "—"}
              </p>
              <div className="mt-5 grid gap-4">
                {(meta[draft.type]?.fields ?? []).map((f) => {
                  const value = draft.data[f.key] ?? "";
                  return (
                    <div key={f.key} className="space-y-2">
                      <Label htmlFor={`field-${f.key}`}>{f.label}</Label>
                      {f.kind === "textarea" ? (
                        <Textarea
                          id={`field-${f.key}`}
                          value={value}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              data: { ...draft.data, [f.key]: e.target.value },
                            })
                          }
                          placeholder={f.placeholder}
                          className="min-h-32"
                        />
                      ) : (
                        <Input
                          id={`field-${f.key}`}
                          value={value}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              data: { ...draft.data, [f.key]: e.target.value },
                            })
                          }
                          placeholder={f.placeholder}
                          inputMode={f.kind === "url" ? "url" : undefined}
                        />
                      )}
                      {f.helperText ? (
                        <p className="text-xs leading-6 text-muted">
                          {f.helperText}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <Drawer
        open={addOpen}
        title="Tambah Section"
        description="Pilih tipe section. Anda bisa mengubah copywriting setelahnya."
        onClose={() => setAddOpen(false)}
        footer={
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setAddOpen(false)}
            >
              Batal
            </Button>
            <Button
              type="button"
              onClick={() => {
                const m = meta[newType];
                const next: AdminPageSection = {
                  id: uuid(),
                  type: newType,
                  title: m?.label ?? newType,
                  enabled: true,
                  data: m?.defaultData ?? {},
                  updatedAt: new Date().toISOString(),
                };
                setSections([...sections, next]);
                setAddOpen(false);
                const actor = getAdminUser();
                if (actor && auditRef) {
                  appendAuditEvent({
                    action: "create",
                    entity: auditRef.entity,
                    entityId: auditRef.entityId,
                    message: `Tambah section: ${next.title}`,
                    actorEmail: actor.email,
                    actorRole: actor.role,
                  });
                }
                toast({
                  variant: "success",
                  title: "Section ditambahkan",
                  description: next.title,
                });
              }}
            >
              Tambahkan
            </Button>
          </div>
        }
      >
        <div className="space-y-2">
          <Label htmlFor="new-section">Tipe section</Label>
          <div className="relative">
            <Select
              id="new-section"
              value={newType}
              onChange={(e) => setNewType(e.target.value as AdminPageSectionType)}
            >
              {allowedTypes.map((t) => (
                <option key={t} value={t}>
                  {meta[t]?.label ?? t}
                </option>
              ))}
            </Select>
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted">
              ▾
            </span>
          </div>
          <p className="text-xs leading-6 text-muted">
            Gunakan section yang membuat halaman tidak terasa template:
            kombinasikan split layout, staggered grid, dan highlight yang
            asimetris.
          </p>
        </div>
      </Drawer>

      <ConfirmDialog
        open={confirmReset}
        title="Reset konfigurasi?"
        description="Konfigurasi builder akan kembali ke default seed. Perubahan lokal akan hilang."
        confirmLabel="Reset"
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          onReset();
          setConfirmReset(false);
          const actor = getAdminUser();
          if (actor && auditRef) {
            appendAuditEvent({
              action: "update",
              entity: auditRef.entity,
              entityId: auditRef.entityId,
              message: `Reset builder — ${title}`,
              actorEmail: actor.email,
              actorRole: actor.role,
            });
          }
          toast({
            variant: "success",
            title: "Konfigurasi di-reset",
            description: "Builder kembali ke default.",
          });
        }}
      />
    </div>
  );
}
