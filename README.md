## Ergrow Technology Solutions — Company Profile (Web)

Website company profile modern (public) + Admin Dashboard (demo CRUD) untuk **Ergrow Technology Solutions**: MEP, reparasi & maintenance, IoT/Smart Building, serta desain & engineering.

## Getting Started

Install dependencies (jika belum):

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Struktur halaman (public)

- Beranda: `/`
- Tentang Kami: `/tentang-kami`
- Layanan: `/layanan` & detail `/layanan/[slug]`
- Portofolio: `/portofolio` & detail `/portofolio/[slug]`
- Klien & Mitra: `/klien-mitra`
- Artikel / Insight: `/insight` & detail `/insight/[slug]`
- Kontak: `/kontak`

## Admin Panel (demo)

- URL: `/admin`
- Login demo: `admin` / `admin123`
- Catatan: ini **placeholder** (localStorage). Ganti dengan autentikasi & database untuk production.

## Konfigurasi cepat

- Info perusahaan (email/telepon/alamat): `src/lib/site.ts`
- Base URL sitemap: set env `NEXT_PUBLIC_SITE_URL`

## Design handoff

- Dokumen design system + flow: `docs/HANDOFF.md`
