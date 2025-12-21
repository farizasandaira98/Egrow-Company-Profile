"use client";

import * as React from "react";
import { PageBuilder, type PageBuilderMeta } from "@/components/admin/PageBuilder";
import { adminStorageKeys } from "@/lib/admin/keys";
import { seedAboutBuilder } from "@/lib/admin/seeds";
import type { AdminPageSection, AdminPageSectionType } from "@/lib/admin/types";
import { useAdminValue } from "@/lib/admin/useAdminValue";

function cloneSections(seed: AdminPageSection[]): AdminPageSection[] {
  return seed.map((s) => ({ ...s, data: { ...s.data } }));
}

const allowedTypes: AdminPageSectionType[] = ["story", "visi", "misi", "nilai"];

const meta: PageBuilderMeta = {
  story: {
    label: "Cerita Singkat",
    description:
      "Ringkas, human, dan profesional. Jelaskan cara kerja dan karakter tim.",
    fields: [
      {
        key: "body",
        label: "Body",
        kind: "textarea",
        placeholder:
          "Ergrow Technology Solutions adalah ... (2–4 paragraf ringkas).",
      },
    ],
    defaultData: {
      body:
        "Ergrow Technology Solutions adalah perusahaan teknologi dengan fokus pada engineering, reliability, dan integrasi sistem. Kami terbiasa bekerja berdampingan dengan tim facility untuk memastikan implementasi rapi—mulai dari perencanaan, eksekusi, sampai dokumentasi.",
    },
  },
  visi: {
    label: "Visi",
    description:
      "Satu kalimat yang mudah diingat. Pastikan relevan dengan kebutuhan klien B2B.",
    fields: [
      {
        key: "body",
        label: "Visi",
        kind: "textarea",
        placeholder:
          "Menjadi partner terpercaya untuk solusi engineering dan smart building ...",
      },
    ],
    defaultData: {
      body:
        "Menjadi partner terpercaya untuk solusi engineering dan smart building yang terukur, aman, dan berdampak nyata.",
    },
  },
  misi: {
    label: "Misi",
    description:
      "4–6 poin misi. Hindari kalimat terlalu umum; buat actionable dan spesifik.",
    fields: [
      {
        key: "items",
        label: "Daftar misi (1 baris = 1 poin)",
        kind: "textarea",
        placeholder:
          "Memberikan solusi MEP dan maintenance yang terstandar.\nMendorong monitoring & automation berbasis IoT.",
      },
    ],
    defaultData: {
      items:
        "Memberikan solusi MEP dan maintenance yang terstandar.\nMendorong monitoring & automation berbasis IoT.\nMenghadirkan desain-engineering yang detail dan dapat dieksekusi.\nMembangun hubungan jangka panjang dengan klien B2B.",
    },
  },
  nilai: {
    label: "Nilai",
    description:
      "Nilai kerja yang mencerminkan cara tim bekerja (safety, transparansi, craftsmanship).",
    fields: [
      {
        key: "items",
        label: "Daftar nilai (1 baris = 1 nilai)",
        kind: "textarea",
        placeholder: "Safety.\nTransparency.\nCraftsmanship.\nContinuous improvement.",
      },
    ],
    defaultData: {
      items: "Safety.\nTransparency.\nCraftsmanship.\nContinuous improvement.",
    },
  },

  // Home-only types (unused here, but required by meta typing)
  hero: { label: "Hero", description: "", fields: [], defaultData: {} },
  keunggulan: { label: "Keunggulan", description: "", fields: [], defaultData: {} },
  "highlight-layanan": { label: "Highlight Layanan", description: "", fields: [], defaultData: {} },
  "preview-portofolio": { label: "Preview Portofolio", description: "", fields: [], defaultData: {} },
  cta: { label: "CTA", description: "", fields: [], defaultData: {} },
};

export default function AdminAboutBuilderPage() {
  const { value, ready, setValue } = useAdminValue<AdminPageSection[]>({
    storageKey: adminStorageKeys.aboutBuilder,
    seed: cloneSections(seedAboutBuilder),
  });

  return (
    <PageBuilder
      title="Kelola Tentang Kami"
      description="Kelola section Tentang Kami (visi, misi, nilai, cerita singkat). Urutkan section dengan drag & drop dan edit copywriting di drawer."
      ready={ready}
      sections={value}
      setSections={(next) => setValue(next)}
      onReset={() => setValue(cloneSections(seedAboutBuilder))}
      auditRef={{ entity: "pages", entityId: "about" }}
      meta={meta}
      allowedTypes={allowedTypes}
      tips={[
        {
          title: "Tunjukkan cara kerja",
          body: "B2B peduli proses: safety, standar, dokumentasi, dan handover. Sisipkan itu secara natural di cerita.",
        },
        {
          title: "Ringkas tapi berbobot",
          body: "Tentang Kami bukan brosur panjang. 2–4 paragraf cukup, lalu dukung dengan poin misi/nilai yang spesifik.",
        },
        {
          title: "Konsisten dengan layanan",
          body: "Pastikan narasi nyambung dengan MEP, Maintenance, IoT, Smart Building, dan Engineering.",
        },
      ]}
    />
  );
}
