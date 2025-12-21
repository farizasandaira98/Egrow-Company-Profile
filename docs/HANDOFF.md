# Ergrow Technology Solutions — Design & Handoff Notes

Dokumen ini merangkum *design system*, struktur halaman, komponen reusable, dan flow user/admin untuk website company profile **Ergrow Technology Solutions**.

> Catatan: implementasi saat ini adalah UI/UX + struktur yang siap di-*handoff* ke developer. Admin panel memakai **auth demo** dan penyimpanan **localStorage** agar CRUD dapat dicoba tanpa backend.

---

## 1) Design Direction

**Karakter visual**
- Modern, clean, futuristik (tanpa terlihat “template” generik).
- Banyak *surface* dengan blur tipis, border halus, dan aksen gradient biru–cyan.
- Grid rapi dan whitespace lega untuk nuansa premium B2B.

**Micro-interactions**
- Hover: kartu sedikit “lift”, border menguat ke warna ring, dan shadow lebih tegas.
- Button: *press state* (translate 1px), highlight halus, tidak “berisik”.
- Navbar: *sticky* dengan blur dan border saat scroll.
- Scroll reveal: section muncul halus saat masuk viewport (durasi 300–500ms).
- Page transition: animasi masuk halaman halus saat pindah route.

---

## 2) Design System

### Warna (tokens)
Sumber utama: `src/app/globals.css`.

**Light**
- `--bg`: `#F7F9FC`
- `--surface`: `#FFFFFF`
- `--surface-2`: `#F1F4FA`
- `--text`: `#0B1220`
- `--muted`: `#5B667A`
- `--border`: `#E3E8F3`
- `--primary`: `#2D5BFF`
- `--accent`: `#00D3FF`
- `--danger`: `#EF4444`

**Dark**
- `--bg`: `#070B13`
- `--surface`: `#0B1220`
- `--surface-2`: `#0F1A2E`
- `--text`: `#EAF0FF`
- `--muted`: `#A3B1CC`
- `--border`: `#1C2A46`
- `--primary`: `#6CA2FF`
- `--accent`: `#16E0FF`
- `--danger`: `#FB7185`

> Dark mode tidak “invert”. Kontras dan saturation diatur supaya tetap nyaman untuk mata.

### Motion (durasi & easing)
Sumber utama: `src/app/globals.css`.
- `--dur-1`: 180ms (micro)
- `--dur-2`: 300ms (default transition)
- `--dur-3`: 420ms (section/page)
- `--dur-4`: 520ms (slow)
- `--ease-out`: cubic-bezier(0.16, 1, 0.3, 1)
- `--ease-in-out`: cubic-bezier(0.4, 0, 0.2, 1)

### Breakpoints (3 target)
Sumber utama: `src/app/globals.css` (override Tailwind breakpoints).
- Mobile: 360px (`sm`)
- Tablet: 768px (`md`)
- Desktop: 1280px (`lg`)

### Typography
Sumber: `src/app/layout.tsx` (Next font).
- Body: `Inter` (clean untuk UI & konten)
- Heading: `Space Grotesk` (lebih futuristik untuk judul)
- Mono: `Geist Mono` (admin / data)

**Skala typography (konsisten)**
Sumber: `src/app/globals.css` (utility classes).
- H1: `.type-h1`
- H2: `.type-h2`
- H3: `.type-h3`
- Body: `.type-body`
- Caption: `.type-caption` (uppercase + tracking)

### Grid & spacing
- Container utama: `max-w-7xl` / 1280px (`src/components/layout/Container.tsx`)
- Desktop: layout 12 kolom (banyak section pakai `lg:grid-cols-12` pada 1280px)
- Spacing system: basis 4px (Tailwind), mudah dikembangkan ke kelipatan 8px untuk section.

### Mode (Light/Dark)
- Provider & init script: `src/components/theme/ThemeProvider.tsx`
- Toggle switch: `src/components/theme/ThemeToggle.tsx`
- Token warna: `src/app/globals.css` (menggunakan `data-theme="dark"`).

---

## 3) Komponen Reusable (UI Kit)

Komponen inti:
- Button: `src/components/ui/Button.tsx`
- Card: `src/components/ui/Card.tsx`
- Badge: `src/components/ui/Badge.tsx`
- Form field: `src/components/ui/Field.tsx`
- Modal: `src/components/ui/Modal.tsx`
- Drawer: `src/components/ui/Drawer.tsx`
- Toast: `src/components/ui/Toast.tsx`
- Tabs: `src/components/ui/Tabs.tsx`
- Skeleton: `src/components/ui/Skeleton.tsx`
- Empty state: `src/components/ui/EmptyState.tsx`
- Section heading: `src/components/ui/SectionHeading.tsx`
- Theme toggle: `src/components/theme/ThemeToggle.tsx`

Motion:
- Reveal (scroll): `src/components/motion/Reveal.tsx`
- Page transition: `src/components/motion/PageTransition.tsx`

Layout:
- Container: `src/components/layout/Container.tsx`
- Navbar: `src/components/layout/SiteNavbar.tsx`
- Footer: `src/components/layout/SiteFooter.tsx`
- Background grid/aurora: `src/components/layout/SiteBackground.tsx`

---

## 4) Struktur Halaman (Public)

Semua halaman public berada di route group: `src/app/(site)/*`.

Menu & route:
- Beranda: `src/app/(site)/page.tsx`
- Tentang Kami: `src/app/(site)/tentang-kami/page.tsx`
- Layanan (overview): `src/app/(site)/layanan/page.tsx`
- Layanan detail: `src/app/(site)/layanan/[slug]/page.tsx`
- Portofolio (filter): `src/app/(site)/portofolio/page.tsx`
- Portofolio detail: `src/app/(site)/portofolio/[slug]/page.tsx`
- Klien & Mitra: `src/app/(site)/klien-mitra/page.tsx`
- Artikel/Insight: `src/app/(site)/insight/page.tsx`
- Artikel detail: `src/app/(site)/insight/[slug]/page.tsx`
- Kontak: `src/app/(site)/kontak/page.tsx`

Catatan SEO:
- Setiap halaman memiliki `title` dan `description` via `metadata` / `generateMetadata`.
- Sitemap: `src/app/sitemap.ts`
- Robots: `src/app/robots.ts` (disallow `/admin`)

Data contoh:
- Layanan: `src/lib/data/services.ts`
- Portofolio: `src/lib/data/portfolio.ts`
- Artikel: `src/lib/data/posts.ts`
- Klien/Mitra: `src/lib/data/clients.ts`

---

## 5) Admin Panel (UI + CRUD Demo)

Admin routes:
- Redirect: `src/app/admin/page.tsx`
- Login: `src/app/admin/login/page.tsx`
- Layout protected: `src/app/admin/(protected)/layout.tsx`
- Dashboard: `src/app/admin/(protected)/dashboard/page.tsx`
- Kelola Beranda (page builder): `src/app/admin/(protected)/beranda/page.tsx`
- Kelola Tentang Kami (page builder): `src/app/admin/(protected)/tentang-kami/page.tsx`
- Kelola Layanan: `src/app/admin/(protected)/layanan/page.tsx`
- Kelola Portofolio: `src/app/admin/(protected)/portofolio/page.tsx`
- Preview Portofolio: `src/app/admin/(protected)/portofolio/preview/[id]/page.tsx`
- Kelola Klien & Mitra: `src/app/admin/(protected)/klien-mitra/page.tsx`
- Kelola Artikel / Insight: `src/app/admin/(protected)/artikel/page.tsx`
- Kelola Kontak & Leads: `src/app/admin/(protected)/leads/page.tsx`
- Pengaturan SEO: `src/app/admin/(protected)/seo/page.tsx`
- Pengguna & Hak Akses: `src/app/admin/(protected)/users/page.tsx`
- Media Library: `src/app/admin/(protected)/media/page.tsx`
- Audit Log: `src/app/admin/(protected)/audit/page.tsx`
- Forbidden (403): `src/app/admin/(protected)/forbidden/page.tsx`

Fitur UI admin yang tersedia:
- Sidebar + topbar (responsive/off-canvas), breadcrumbs, dan role badge.
- Table + search/filter + pagination, empty state & loading skeleton.
- Drawer & modal (form utama memakai Drawer), confirmation dialog delete, toast.
- Page builder ringan: list section + drag & drop reorder + edit di drawer.
- Media library (upload UI demo) + copy URL.
- SEO helper: slug generator (artikel), snippet preview + warning panjang meta.
- Audit log (create/update/delete + login/logout) untuk aktivitas admin.

Auth (demo):
- Implementasi:
  - Session + demo login: `src/lib/admin/auth.ts`
  - Role/permission: `src/lib/admin/permissions.ts`
  - Navigasi admin: `src/lib/admin/nav.ts`
- Role:
  - `super_admin`: akses semua menu.
  - `editor`: akses **Dashboard (view)** + **Artikel** + **Portofolio**. Menu lain tampil disabled dan akses langsung diarahkan ke `Forbidden`.
- Demo credentials:
  - Super Admin: `admin@ergrow.id` / `Admin123!`
  - Editor: `editor@ergrow.id` / `Editor123!`
- Untuk production: ganti dengan autentikasi aman (cookie session/JWT + middleware) dan jangan simpan password plaintext.

Storage (demo):
- Hook: `src/lib/admin/useAdminCollection.ts`
- Hook single value (settings/builder): `src/lib/admin/useAdminValue.ts`
- Keys: `src/lib/admin/keys.ts`
- Seed: `src/lib/admin/seeds.ts`
- Audit helper: `src/lib/admin/audit.ts`

Integrasi Leads (demo):
- Form publik `src/components/contact/ContactForm.tsx` menyimpan submission ke localStorage (`adminStorageKeys.leads`) agar bisa dilihat di halaman Admin Leads pada browser yang sama.

---

## 6) Flow User

**Flow user (B2B visitor)**
1. Masuk beranda → baca positioning & CTA.
2. Lihat Layanan → pilih layanan relevan → baca detail & deliverables.
3. Lihat Portofolio → filter kategori → buka detail proyek.
4. Baca Insight → cari topik (MEP/IoT/Maintenance) → CTA ke Kontak.
5. Kontak → isi form / WhatsApp.

**Flow admin**
1. Login → masuk sesuai role (Super Admin ke Dashboard, Editor ke Artikel).
2. Kelola konten (layanan, portofolio, artikel, klien/mitra) + page builder (beranda/tentang).
3. Kelola leads, media, SEO, dan audit log (khusus Super Admin).

---

## 7) Running & Notes

Jalankan dev:
```bash
npm run dev
```

Build check:
```bash
npm run build
```

Sesuaikan info perusahaan (email/phone/address) di:
- `src/lib/site.ts`

Set domain untuk sitemap:
- set `NEXT_PUBLIC_SITE_URL` (mis. `https://example.com`)
