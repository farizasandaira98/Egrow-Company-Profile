## Ergrow Technology Solutions — Laravel + Livewire

Repo kini fokus ke stack Laravel 11 + Livewire 3 untuk company profile & admin. Template migrasi disiapkan untuk shared hosting (PHP 8.2 + MySQL) tanpa Next.js.

### Struktur
- `laravel/` — proyek Laravel hasil bootstrap (run di sini)
- `laravel-template/` — blueprint: migrations, models, Livewire admin skeleton, middleware, routes
- `scripts/bootstrap-laravel.sh` — generator Laravel baru dari template
- `docs/` — panduan migrasi/deploy (lihat `docs/LARAVEL_MIGRATION.md`)

### Setup Cepat (lokal)
1) Pastikan PHP 8.2+, Composer, Node 18+ tersedia.
2) Dari root repo: `bash scripts/bootstrap-laravel.sh` (membuat folder `laravel/`).
3) Masuk `cd laravel` lalu `cp .env.example .env`; set DB, `APP_URL`, serta `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME` untuk seeding admin.
4) `php artisan key:generate`
5) `php artisan migrate`
6) `php artisan db:seed --class=AdminUserSeeder`
7) `php artisan storage:link`
8) `npm ci && npm run build`
9) Jalankan lokal: `php artisan serve`

### Admin
- URL: `/admin`
- Role: `super_admin` atau `editor` (guard via middleware `admin` + `admin.role`).
- Menu Livewire: dashboard, artikel, portofolio, layanan, klien/mitra, leads, SEO, users, media, audit, page builder (beranda/tentang).

### Deploy (shared hosting ringkas)
- Deploy isi folder `laravel/` ke server, set document root ke `public/`.
- Jalankan `composer install --no-dev`, `php artisan migrate --force`, `npm run build` (atau upload hasil build), `php artisan storage:link`.

### Referensi
- Migrasi & strategi hosting: `docs/LARAVEL_MIGRATION.md`
- Bootstrap script: `scripts/bootstrap-laravel.sh`
