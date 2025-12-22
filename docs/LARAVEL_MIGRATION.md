# Migrasi ke Laravel + MySQL (Shared Hosting)

Repo ini saat ini berisi implementasi Next.js (demo). Untuk deploy di shared hosting DirectAdmin (PHP + MySQL), rekomendasi migrasi produksi adalah **Laravel + Livewire + Alpine** dengan “realtime feel” via **polling** (tanpa WebSocket/SSE).

Dokumen ini menyediakan:
- Rekomendasi stack produksi (100% shared hosting).
- Desain database MySQL (migrations Laravel).
- Struktur proyek Laravel + admin skeleton (template).
- Script bootstrap untuk generate proyek Laravel secara otomatis (butuh PHP + Composer).

## 1) Stack yang Direkomendasikan
- Backend + SSR: **Laravel 11** (PHP 8.2).
- Admin interaktif: **Livewire v3**.
- Micro-interactions UI: **Alpine.js**.
- Styling: **Tailwind CSS** (build via Vite).
- Auth: **Laravel Breeze (Blade)** (login + reset password UI).
- Database: **MySQL** (InnoDB).
- “Auto reload data terbaru”: **polling** (Livewire `wire:poll`) + toast/badge “data baru”.

## 2) Kenapa Polling (Bukan WebSocket)
Shared hosting umumnya membatasi proses persisten/port, sehingga WebSocket raw sulit stabil. Polling aman, predictable, dan bisa dibuat ringan (incremental update).

## 3) Desain Database (MySQL)
Template migrations ada di `laravel-template/database/migrations/`.

Entitas utama:
- `services` (Layanan)
- `projects` (Portofolio)
- `posts` (Artikel/Insight)
- `organizations` (Klien & Mitra)
- `leads` (Kontak & Leads)
- `page_sections` (Page builder ringan: Beranda & Tentang)
- `seo_settings` (SEO global)
- `media_items` (Media library)
- `audit_events` (Audit log)
- `saved_views` (Saved views per admin)
- `post_autosaves` (Autosave draft editor per user)

Role:
- `users.role`: `super_admin` | `editor`
- `users.status`: `active` | `disabled`

## 4) Struktur Proyek (Template)
Template yang bisa dicopy ke proyek Laravel ada di:
- `laravel-template/`

Isi template:
- Migrations + Models
- Routing admin (`routes/admin.php`)
- Middleware role-based (Super Admin vs Editor)
- Skeleton Livewire admin (placeholder + pola polling/bulk action)

## 5) Bootstrap Otomatis (Disarankan)
Jalankan script ini di mesin yang punya **PHP 8.2+** dan **Composer**:

```bash
bash scripts/bootstrap-laravel.sh
```

Script akan:
1) Membuat proyek Laravel baru di folder `laravel/`
2) Install Breeze (auth UI) + Livewire
3) Copy template dari `laravel-template/` ke proyek Laravel
4) Menambahkan route admin + middleware alias (Laravel 11)

## 6) Deployment ke Shared Hosting (Ringkas)
1) Di lokal:
   - `cd laravel`
    - `composer install --no-dev --optimize-autoloader`
    - `npm ci && npm run build` (menghasilkan `public/build`)
    - set `.env` untuk MySQL (host biasanya `localhost`)
    - `php artisan key:generate`
    - `php artisan migrate --force`
    - (disarankan) disable registrasi publik: hapus route register dari `routes/auth.php`
2) Upload folder `laravel/` ke hosting (atau sesuai document root).
3) Set **document root** domain ke `laravel/public`.
4) Pastikan permission `storage/` dan `bootstrap/cache/` writable.

Catatan: bila server tidak mengizinkan Composer, deploy dengan `vendor/` sudah terbentuk dari lokal.

## 7) Mapping Fitur dari Next.js
Admin menu yang ada di implementasi Next.js bisa dipetakan langsung menjadi route Livewire:
- `/admin/dashboard`
- `/admin/beranda` (page builder)
- `/admin/tentang-kami` (page builder)
- `/admin/layanan`
- `/admin/portofolio`
- `/admin/klien-mitra`
- `/admin/artikel`
- `/admin/leads`
- `/admin/seo`
- `/admin/users`
- `/admin/media`
- `/admin/audit`

Kalau kamu mau, saya bisa lanjutkan tahap berikutnya: generate halaman Livewire lengkap (CRUD tiap menu) mengikuti UX pattern yang sudah kita refine (saved views, bulk actions, sticky save bar, autosave, empty state).
