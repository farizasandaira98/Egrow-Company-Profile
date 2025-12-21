"use client";

import * as React from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Label, Textarea } from "@/components/ui/Field";
import { Skeleton } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { appendAuditEvent } from "@/lib/admin/audit";
import { getAdminUser } from "@/lib/admin/auth";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedSeo } from "@/lib/admin/seeds";
import type { AdminSeoSettings } from "@/lib/admin/types";
import { useAdminValue } from "@/lib/admin/useAdminValue";
import { cn } from "@/lib/cn";

function applyTitleTemplate(template: string, title: string) {
  const clean = template.trim();
  if (!clean) return title;
  if (clean.includes("{{title}}")) return clean.replaceAll("{{title}}", title);
  return `${title} | ${clean}`;
}

function isValidHttpsUrl(value: string) {
  try {
    const u = new URL(value);
    return u.protocol === "https:";
  } catch {
    return false;
  }
}

function scoreBadge(kind: "ok" | "warn" | "bad") {
  return cn(
    "rounded-full border px-3 py-1 text-xs font-medium",
    kind === "ok"
      ? "border-success/25 bg-success/10 text-success"
      : kind === "warn"
        ? "border-warning/25 bg-warning/10 text-warning"
        : "border-danger/25 bg-danger/10 text-danger",
  );
}

export default function AdminSeoSettingsPage() {
  const { toast } = useToast();
  const { value, ready, setValue } = useAdminValue<AdminSeoSettings>({
    storageKey: adminStorageKeys.seo,
    seed: seedSeo,
  });

  const [previewTitle, setPreviewTitle] = React.useState(
    "MEP & IoT untuk Smart Building yang Lebih Efisien",
  );
  const [previewPath, setPreviewPath] = React.useState("/layanan/iot");

  const computedTitle = applyTitleTemplate(value.metaTitleTemplate, previewTitle);
  const computedUrl = `${value.canonicalBaseUrl.replace(/\/$/, "")}${previewPath.startsWith("/") ? previewPath : `/${previewPath}`}`;
  const description = value.metaDescriptionDefault;

  const titleLen = computedTitle.length;
  const descLen = description.length;

  const titleHealth =
    titleLen <= 60 ? "ok" : titleLen <= 72 ? "warn" : "bad";
  const descHealth = descLen >= 120 && descLen <= 160 ? "ok" : descLen >= 100 ? "warn" : "bad";

  const onOgUpload = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({
        variant: "error",
        title: "File tidak didukung",
        description: "Pilih file gambar (PNG/JPG/WebP).",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : null;
      setValue({
        ...value,
        ogImageDataUrl: dataUrl,
        updatedAt: new Date().toISOString(),
      });
      const actor = getAdminUser();
      if (actor) {
        appendAuditEvent({
          action: "update",
          entity: "seo",
          message: "Update Open Graph image",
          actorEmail: actor.email,
          actorRole: actor.role,
        });
      }
      toast({
        variant: "success",
        title: "Open Graph image tersimpan",
        description: "Gambar disimpan sebagai data URL (demo).",
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-text">
          Pengaturan SEO (Global)
        </h1>
        <p className="text-sm leading-7 text-muted">
          Atur template meta title, meta description default, canonical base URL, dan Open Graph image. Fitur sitemap/robots hanya UI demo.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Global Settings
          </p>

          {!ready ? (
            <div className="mt-6 grid gap-4">
              <Skeleton className="h-11 w-full rounded-xl" />
              <Skeleton className="h-11 w-full rounded-xl" />
              <Skeleton className="h-28 w-full rounded-xl" />
            </div>
          ) : (
            <div className="mt-6 grid gap-5">
              <div className="space-y-2">
                <Label htmlFor="title-template">Meta title template</Label>
                <Input
                  id="title-template"
                  value={value.metaTitleTemplate}
                  onChange={(e) =>
                    setValue({
                      ...value,
                      metaTitleTemplate: e.target.value,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                  placeholder="{{title}} | Ergrow Technology Solutions"
                />
                <p className="text-xs leading-6 text-muted">
                  Gunakan placeholder{" "}
                  <span className="font-mono text-text">{"{{title}}"}</span>.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="canonical">Canonical base URL</Label>
                <Input
                  id="canonical"
                  value={value.canonicalBaseUrl}
                  onChange={(e) =>
                    setValue({
                      ...value,
                      canonicalBaseUrl: e.target.value,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                  placeholder="https://ergrow.id"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={scoreBadge(isValidHttpsUrl(value.canonicalBaseUrl) ? "ok" : "warn")}
                  >
                    {isValidHttpsUrl(value.canonicalBaseUrl) ? "Valid HTTPS" : "Periksa URL"}
                  </span>
                  <p className="text-xs text-muted">
                    Dipakai untuk canonical dan preview snippet.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="desc-default">Meta description default</Label>
                <Textarea
                  id="desc-default"
                  value={value.metaDescriptionDefault}
                  onChange={(e) =>
                    setValue({
                      ...value,
                      metaDescriptionDefault: e.target.value,
                      updatedAt: new Date().toISOString(),
                    })
                  }
                  placeholder="Ringkasan singkat untuk website..."
                  className="min-h-40"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <span className={scoreBadge(descHealth)}>
                    {descHealth === "ok"
                      ? "Ideal"
                      : descHealth === "warn"
                        ? "Cukup"
                        : "Perlu diperbaiki"}
                  </span>
                  <p className="text-xs text-muted">
                    Panjang: <span className="font-mono text-text">{descLen}</span> karakter (target 120–160).
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-border bg-surface-2/40 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-text">
                      Open Graph image
                    </p>
                    <p className="text-sm leading-7 text-muted">
                      Upload gambar untuk share preview (LinkedIn/WhatsApp). Disimpan sebagai data URL di localStorage (demo).
                    </p>
                  </div>
                  {value.ogImageDataUrl ? (
                    <Badge className="border-success/25 bg-success/10 text-success">
                      Uploaded
                    </Badge>
                  ) : (
                    <Badge>Empty</Badge>
                  )}
                </div>

                <div className="mt-4 grid gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => void onOgUpload(e.target.files?.[0] ?? null)}
                    className="block w-full text-sm text-muted file:mr-4 file:rounded-full file:border file:border-border file:bg-surface file:px-4 file:py-2 file:text-sm file:font-medium file:text-text hover:file:bg-surface-2"
                  />
                  {value.ogImageDataUrl ? (
                    <div className="grid gap-3">
                      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={value.ogImageDataUrl}
                          alt="OG preview"
                          className="h-40 w-full object-cover"
                        />
                      </div>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setValue({
                            ...value,
                            ogImageDataUrl: null,
                            updatedAt: new Date().toISOString(),
                          });
                          const actor = getAdminUser();
                          if (actor) {
                            appendAuditEvent({
                              action: "update",
                              entity: "seo",
                              message: "Hapus Open Graph image",
                              actorEmail: actor.email,
                              actorRole: actor.role,
                            });
                          }
                          toast({
                            variant: "success",
                            title: "OG image dihapus",
                            description: "Gambar dihapus dari pengaturan SEO (demo).",
                          });
                        }}
                      >
                        Hapus gambar
                      </Button>
                    </div>
                  ) : (
                    <p className="text-sm text-muted">
                      Belum ada gambar. Upload untuk melihat preview.
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-4 py-3">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-text">Sitemap</p>
                    <p className="text-xs text-muted">Toggle UI saja</p>
                  </div>
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-[color:var(--accent)]"
                    checked={value.sitemapEnabled}
                    onChange={(e) =>
                      setValue({
                        ...value,
                        sitemapEnabled: e.target.checked,
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    aria-label="Toggle sitemap"
                  />
                </label>
                <label className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/60 px-4 py-3">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-text">Robots.txt</p>
                    <p className="text-xs text-muted">Toggle UI saja</p>
                  </div>
                  <input
                    type="checkbox"
                    className="h-5 w-5 accent-[color:var(--accent)]"
                    checked={value.robotsEnabled}
                    onChange={(e) =>
                      setValue({
                        ...value,
                        robotsEnabled: e.target.checked,
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    aria-label="Toggle robots.txt"
                  />
                </label>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  Terakhir diubah:{" "}
                  <span className="font-mono text-text">{value.updatedAt}</span>
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    const actor = getAdminUser();
                    if (actor) {
                      appendAuditEvent({
                        action: "update",
                        entity: "seo",
                        message: "Update pengaturan SEO global",
                        actorEmail: actor.email,
                        actorRole: actor.role,
                      });
                    }
                    toast({
                      variant: "success",
                      title: "Tersimpan",
                      description: "Perubahan disimpan otomatis (demo).",
                    });
                  }}
                >
                  Simpan (demo)
                </Button>
              </div>
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                Preview Snippet
              </p>
              <p className="text-sm leading-7 text-muted">
                Simulasi tampilan Google: title, URL, dan description.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className={scoreBadge(titleHealth)}>
                Title: {titleLen}c
              </span>
              <span className={scoreBadge(descHealth)}>
                Desc: {descLen}c
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="preview-title">Contoh judul halaman</Label>
                <Input
                  id="preview-title"
                  value={previewTitle}
                  onChange={(e) => setPreviewTitle(e.target.value)}
                  placeholder="Judul halaman"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="preview-path">Contoh path</Label>
                <Input
                  id="preview-path"
                  value={previewPath}
                  onChange={(e) => setPreviewPath(e.target.value)}
                  placeholder="/layanan/iot"
                />
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-surface/60 p-5">
              <p className="text-sm font-semibold text-primary leading-6">
                {computedTitle}
              </p>
              <p className="mt-1 text-xs text-muted">{computedUrl}</p>
              <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
            </div>

            <div className="rounded-3xl border border-border bg-surface-2/40 p-5">
              <p className="text-sm font-semibold text-text">Peringatan</p>
              <ul className="mt-2 grid gap-2 text-sm text-muted">
                <li>
                  {titleHealth === "ok"
                    ? "✓ Panjang title aman."
                    : titleHealth === "warn"
                      ? "• Title agak panjang; pertimbangkan ringkas."
                      : "• Title terlalu panjang; risiko terpotong di hasil pencarian."}
                </li>
                <li>
                  {descHealth === "ok"
                    ? "✓ Panjang description ideal."
                    : descHealth === "warn"
                      ? "• Description bisa ditambah supaya lebih informatif."
                      : "• Description terlalu pendek; buat lebih lengkap dan natural."}
                </li>
                <li>
                  {isValidHttpsUrl(value.canonicalBaseUrl)
                    ? "✓ Canonical base URL sudah HTTPS."
                    : "• Canonical base URL sebaiknya HTTPS dan valid."}
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
