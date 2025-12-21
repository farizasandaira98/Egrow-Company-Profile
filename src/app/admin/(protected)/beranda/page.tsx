"use client";

import * as React from "react";
import { PageBuilder, type PageBuilderMeta } from "@/components/admin/PageBuilder";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedHomeBuilder } from "@/lib/admin/seeds";
import type { AdminPageSection, AdminPageSectionType } from "@/lib/admin/types";
import { useAdminValue } from "@/lib/admin/useAdminValue";

function cloneSections(seed: AdminPageSection[]): AdminPageSection[] {
  return seed.map((s) => ({ ...s, data: { ...s.data } }));
}

const allowedTypes: AdminPageSectionType[] = [
  "hero",
  "keunggulan",
  "highlight-layanan",
  "preview-portofolio",
  "cta",
];

const meta: PageBuilderMeta = {
  hero: {
    label: "Hero",
    description: "Headline kuat + subheadline ringkas + CTA. Fokus B2B dan value yang jelas.",
    fields: [
      {
        key: "headline",
        label: "Headline",
        kind: "text",
        placeholder: "Solusi Engineering untuk Operasional yang Lebih Terkontrol",
      },
      {
        key: "subheadline",
        label: "Subheadline",
        kind: "textarea",
        placeholder:
          "Jelaskan fokus layanan (MEP, maintenance, IoT, engineering) dan outcome yang dicari klien.",
      },
      {
        key: "ctaLabel",
        label: "Label CTA",
        kind: "text",
        placeholder: "Diskusikan Kebutuhan",
      },
      {
        key: "ctaHref",
        label: "CTA URL",
        kind: "url",
        placeholder: "/kontak",
      },
    ],
    defaultData: {
      headline: "Engineering yang rapi, eksekusi yang terukur",
      subheadline:
        "Dari MEP hingga IoT untuk smart building—kami bantu tim facility meningkatkan reliability dan efisiensi.",
      ctaLabel: "Hubungi Tim Kami",
      ctaHref: "/kontak",
    },
  },
  keunggulan: {
    label: "Keunggulan",
    description:
      "Staggered grid berisi poin keunggulan: proses kerja, standar, dokumentasi, SLA, dan safety.",
    fields: [
      {
        key: "items",
        label: "Daftar poin (1 baris = 1 poin)",
        kind: "textarea",
        placeholder:
          "Engineering-first, bukan sekadar pasang.\nDokumentasi rapi dan mudah di-audit.\nPengerjaan cepat, aman, dan terukur.",
        helperText: "Tip: gunakan 4–6 poin yang relevan untuk klien B2B.",
      },
    ],
    defaultData: {
      items:
        "Engineering-first, bukan sekadar pasang.\nDokumentasi rapi dan mudah di-audit.\nStandar safety & quality yang jelas.\nSiap integrasi Smart Building & IoT.",
    },
  },
  "highlight-layanan": {
    label: "Highlight Layanan",
    description:
      "Ringkasan layanan utama. Bagus untuk split layout: list di kiri, visual/illustration di kanan.",
    fields: [
      {
        key: "note",
        label: "Catatan / arahan konten",
        kind: "textarea",
        placeholder:
          "Tampilkan 4 layanan utama dengan benefit: MEP, Maintenance, IoT, Desain & Engineering.",
      },
    ],
    defaultData: {
      note:
        "Tampilkan 4 layanan utama: MEP, Reparasi & Maintenance, Internet of Things (IoT), dan Desain & Engineering.",
    },
  },
  "preview-portofolio": {
    label: "Preview Portofolio",
    description:
      "Grid portofolio dengan filter kategori. Pilih 6 proyek terbaru untuk memperkuat trust.",
    fields: [
      {
        key: "note",
        label: "Catatan / arahan konten",
        kind: "textarea",
        placeholder:
          "Tampilkan 6 proyek terbaru + CTA ke halaman Portofolio.",
      },
    ],
    defaultData: {
      note:
        "Tampilkan 6 proyek terbaru. Sertakan filter kategori layanan dan CTA ke halaman Portofolio.",
    },
  },
  cta: {
    label: "CTA",
    description:
      "CTA penutup untuk konversi: ajak klien berdiskusi (scope, timeline, budgeting).",
    fields: [
      {
        key: "headline",
        label: "Headline CTA",
        kind: "text",
        placeholder: "Butuh partner yang rapi dan responsif?",
      },
      {
        key: "subheadline",
        label: "Subheadline CTA",
        kind: "textarea",
        placeholder:
          "Kirim brief singkat. Kami bantu breakdown scope dan opsi implementasi.",
      },
      {
        key: "ctaLabel",
        label: "Label CTA",
        kind: "text",
        placeholder: "Hubungi Kami",
      },
      {
        key: "ctaHref",
        label: "CTA URL",
        kind: "url",
        placeholder: "/kontak",
      },
    ],
    defaultData: {
      headline: "Siap mulai dengan scope yang jelas?",
      subheadline:
        "Ceritakan kebutuhan Anda. Tim kami akan bantu menyiapkan rencana kerja yang rapi dan realistis.",
      ctaLabel: "Hubungi Kami",
      ctaHref: "/kontak",
    },
  },

  // About-only types (unused here, but required by meta typing)
  story: { label: "Story", description: "", fields: [], defaultData: {} },
  visi: { label: "Visi", description: "", fields: [], defaultData: {} },
  misi: { label: "Misi", description: "", fields: [], defaultData: {} },
  nilai: { label: "Nilai", description: "", fields: [], defaultData: {} },
};

export default function AdminHomeBuilderPage() {
  const { value, ready, setValue } = useAdminValue<AdminPageSection[]>({
    storageKey: adminStorageKeys.homeBuilder,
    seed: cloneSections(seedHomeBuilder),
  });

  return (
    <PageBuilder
      title="Kelola Beranda"
      description="Page builder ringan untuk menyusun section Beranda (demo). Drag & drop untuk mengatur urutan, lalu edit copywriting per section."
      ready={ready}
      sections={value}
      setSections={(next) => setValue(next)}
      onReset={() => setValue(cloneSections(seedHomeBuilder))}
      auditRef={{ entity: "pages", entityId: "home" }}
      meta={meta}
      allowedTypes={allowedTypes}
      tips={[
        {
          title: "Fokus outcome",
          body: "Kuatkan pesan utama: reliability, efisiensi operasional, dan dokumentasi yang rapi. Hindari jargon berlebihan.",
        },
        {
          title: "Variasikan layout",
          body: "Gunakan split layout, staggered grid, dan highlight asimetris supaya tidak terasa template.",
        },
        {
          title: "CTA jelas",
          body: "B2B butuh kepastian: ajak diskusi scope + timeline. Jangan hanya “Hubungi Kami” tanpa konteks.",
        },
      ]}
    />
  );
}
