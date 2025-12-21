import type { AdminPermission } from "./types";

export type AdminNavItem = {
  href: string;
  label: string;
  permission: AdminPermission;
  group?: string;
};

export const adminNav: AdminNavItem[] = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    permission: "dashboard.view",
    group: "Overview",
  },
  {
    href: "/admin/beranda",
    label: "Kelola Beranda",
    permission: "home.manage",
    group: "Konten",
  },
  {
    href: "/admin/tentang-kami",
    label: "Kelola Tentang Kami",
    permission: "about.manage",
    group: "Konten",
  },
  {
    href: "/admin/layanan",
    label: "Kelola Layanan",
    permission: "services.manage",
    group: "Konten",
  },
  {
    href: "/admin/portofolio",
    label: "Kelola Portofolio",
    permission: "portfolio.manage",
    group: "Konten",
  },
  {
    href: "/admin/klien-mitra",
    label: "Kelola Klien & Mitra",
    permission: "clients.manage",
    group: "Konten",
  },
  {
    href: "/admin/artikel",
    label: "Kelola Artikel / Insight",
    permission: "posts.manage",
    group: "Konten",
  },
  {
    href: "/admin/leads",
    label: "Kelola Kontak & Leads",
    permission: "leads.manage",
    group: "Growth",
  },
  {
    href: "/admin/seo",
    label: "Pengaturan SEO",
    permission: "seo.manage",
    group: "Growth",
  },
  {
    href: "/admin/users",
    label: "Pengguna & Hak Akses",
    permission: "users.manage",
    group: "Sistem",
  },
  {
    href: "/admin/media",
    label: "Media Library",
    permission: "media.manage",
    group: "Sistem",
  },
  {
    href: "/admin/audit",
    label: "Audit Log",
    permission: "audit.view",
    group: "Sistem",
  },
];

export function findAdminNavItem(pathname: string) {
  return (
    adminNav.find((item) => pathname === item.href) ??
    adminNav.find((item) => pathname.startsWith(`${item.href}/`)) ??
    null
  );
}

