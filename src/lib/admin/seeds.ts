import { clients, partners } from "@/lib/data/clients";
import { projects } from "@/lib/data/portfolio";
import { posts } from "@/lib/data/posts";
import { services } from "@/lib/data/services";
import type {
  AdminLead,
  AdminPageContent,
  AdminPageSection,
  AdminPost,
  AdminProject,
  AdminSeoSettings,
  AdminService,
  AdminAuditEvent,
  AdminMediaItem,
  AdminOrganization,
  AdminUser,
} from "./types";
import { slugify } from "@/lib/format";

const now = () => new Date().toISOString();

export const seedUsers: AdminUser[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    email: "admin@ergrow.id",
    role: "super_admin",
    status: "active",
    password: "Admin123!",
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: "editor",
    name: "Editor",
    email: "editor@ergrow.id",
    role: "editor",
    status: "active",
    password: "Editor123!",
    createdAt: now(),
    updatedAt: now(),
  },
];

export const seedHomeBuilder: AdminPageSection[] = [
  {
    id: "hero",
    type: "hero",
    title: "Hero",
    enabled: true,
    data: {
      headline: "Solusi Teknologi & Engineering untuk Operasional yang Lebih Terkontrol",
      subheadline:
        "Ergrow Technology Solutions membantu tim fasilitas dan engineering meningkatkan reliability melalui MEP, maintenance, IoT, dan desain-engineering yang rapi.",
      ctaLabel: "Diskusikan Kebutuhan",
      ctaHref: "/kontak",
    },
    updatedAt: now(),
  },
  {
    id: "keunggulan",
    type: "keunggulan",
    title: "Keunggulan",
    enabled: true,
    data: {
      items:
        "Pendekatan berbasis engineering, bukan sekadar pasang.\nDokumentasi & as-built rapi.\nPengerjaan cepat dengan standar keselamatan kerja.\nSiap integrasi Smart Building & IoT.",
    },
    updatedAt: now(),
  },
  {
    id: "highlight-layanan",
    type: "highlight-layanan",
    title: "Highlight Layanan",
    enabled: true,
    data: {
      note:
        "Tampilkan layanan utama: MEP, Reparasi & Maintenance, IoT, dan Desain & Engineering.",
    },
    updatedAt: now(),
  },
  {
    id: "preview-portofolio",
    type: "preview-portofolio",
    title: "Preview Portofolio",
    enabled: true,
    data: {
      note:
        "Tampilkan 6 proyek terbaru. Sertakan filter kategori dan CTA ke halaman portofolio.",
    },
    updatedAt: now(),
  },
  {
    id: "cta",
    type: "cta",
    title: "CTA",
    enabled: true,
    data: {
      headline: "Butuh partner yang rapi dan responsif?",
      subheadline:
        "Kirim brief singkat. Tim kami akan bantu breakdown scope, timeline, dan opsi implementasi.",
      ctaLabel: "Hubungi Kami",
      ctaHref: "/kontak",
    },
    updatedAt: now(),
  },
];

export const seedAboutBuilder: AdminPageSection[] = [
  {
    id: "story",
    type: "story",
    title: "Cerita Singkat",
    enabled: true,
    data: {
      body:
        "Ergrow Technology Solutions adalah perusahaan teknologi dengan fokus pada engineering, reliability, dan integrasi sistem. Kami terbiasa bekerja berdampingan dengan tim facility untuk memastikan implementasi rapi—mulai dari perencanaan, eksekusi, sampai dokumentasi.",
    },
    updatedAt: now(),
  },
  {
    id: "visi",
    type: "visi",
    title: "Visi",
    enabled: true,
    data: {
      body:
        "Menjadi partner terpercaya untuk solusi engineering dan smart building yang terukur, aman, dan berdampak nyata.",
    },
    updatedAt: now(),
  },
  {
    id: "misi",
    type: "misi",
    title: "Misi",
    enabled: true,
    data: {
      items:
        "Memberikan solusi MEP dan maintenance yang terstandar.\nMendorong monitoring & automation berbasis IoT.\nMenghadirkan desain-engineering yang detail dan dapat dieksekusi.\nMembangun hubungan jangka panjang dengan klien B2B.",
    },
    updatedAt: now(),
  },
  {
    id: "nilai",
    type: "nilai",
    title: "Nilai",
    enabled: true,
    data: {
      items: "Safety.\nTransparency.\nCraftsmanship.\nContinuous improvement.",
    },
    updatedAt: now(),
  },
];

export const seedLeads: AdminLead[] = [];

export const seedSeo: AdminSeoSettings = {
  metaTitleTemplate: "{{title}} | Ergrow Technology Solutions",
  metaDescriptionDefault:
    "Ergrow Technology Solutions menyediakan layanan MEP, reparasi & maintenance, Internet of Things (IoT), serta desain & engineering untuk kebutuhan B2B.",
  canonicalBaseUrl: "https://ergrow.example",
  ogImageDataUrl: null,
  sitemapEnabled: true,
  robotsEnabled: true,
  updatedAt: now(),
};

export const seedMedia: AdminMediaItem[] = [];

export const seedAudit: AdminAuditEvent[] = [];

function mapServiceCategory(input: string): AdminService["category"] {
  if (input === "MEP") return "MEP";
  if (input === "IoT") return "IoT";
  if (input === "Maintenance") return "Reparasi";
  if (input === "Engineering") return "Desain";
  return "MEP";
}

export const seedServices: AdminService[] = services.map((s, idx) => ({
  id: s.slug,
  slug: s.slug,
  title: s.title,
  category: mapServiceCategory(s.category),
  summary: s.summary,
  description: [
    "Ringkasan:",
    s.summary,
    "",
    "Cakupan (contoh):",
    ...s.highlights.map((t) => `- ${t}`),
    "",
    "Deliverables:",
    ...s.deliverables.map((t) => `- ${t}`),
  ].join("\n"),
  icon: s.slug === "iot" ? "📡" : s.slug === "mep" ? "⚡" : s.slug === "desain-engineering" ? "📐" : "🛠️",
  status: "published",
  order: idx + 1,
  updatedAt: now(),
}));

export const seedProjects: AdminProject[] = projects.map((p) => ({
  id: p.slug,
  slug: p.slug,
  title: p.title,
  category: mapServiceCategory(p.category),
  location: p.location,
  year: p.year,
  summary: p.summary,
  description: [
    p.summary,
    "",
    "Outcome (ringkas):",
    ...p.outcomes.map((t) => `- ${t}`),
  ].join("\n"),
  scope: p.scope,
  gallery: [],
  tags: p.tags,
  status: "published",
  updatedAt: now(),
}));

export const seedPosts: AdminPost[] = posts.map((p) => ({
  id: p.slug,
  slug: p.slug,
  title: p.title,
  category: p.category,
  publishDate: p.date,
  excerpt: p.excerpt,
  content: p.blocks
    .map((b) => {
      if (b.type === "ul") return `- ${b.items.join("\n- ")}`;
      return b.text;
    })
    .join("\n\n"),
  tags: [p.category, "Ergrow"],
  thumbnailUrl: "",
  author: "Ergrow Team",
  metaTitle: p.seo.title,
  metaDescription: p.seo.description,
  canonicalUrl: "",
  status: new Date(p.date).getTime() > Date.now() ? "scheduled" : "published",
  updatedAt: now(),
}));

export const seedOrganizations: AdminOrganization[] = [
  ...clients.map((c, idx) => ({
    id: slugify(c.label) || `client-${idx + 1}`,
    name: c.label,
    logoUrl: "",
    websiteUrl: "",
    category: "Client" as const,
    order: idx + 1,
    status: "active" as const,
    updatedAt: now(),
  })),
  ...partners.map((p, idx) => ({
    id: slugify(p.label) || `partner-${idx + 1}`,
    name: p.label,
    logoUrl: "",
    websiteUrl: "",
    category: "Partner" as const,
    order: idx + 1,
    status: "active" as const,
    updatedAt: now(),
  })),
];

export const seedPageContent: AdminPageContent[] = [
  {
    id: "home",
    title: "Beranda",
    content:
      "Konten beranda untuk versi CMS dapat dikelola di sini. Pada implementasi production, data ini biasanya disimpan di database dan di-render ke halaman publik melalui API/SSG.",
    updatedAt: now(),
  },
  {
    id: "about",
    title: "Tentang Kami",
    content:
      "Konten Tentang Kami (profil singkat, visi-misi, nilai kerja) dapat dikelola di sini. Untuk kebutuhan SEO, pastikan heading dan struktur konten tetap rapi.",
    updatedAt: now(),
  },
];
