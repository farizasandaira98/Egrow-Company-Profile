# Laravel Template (Ergrow)

Template ini dipakai oleh `scripts/bootstrap-laravel.sh` untuk membentuk struktur Laravel produksi di `laravel/`.

## Roles
- `super_admin`: akses semua menu
- `editor`: akses `Artikel` + `Portofolio` (menu lain disembunyikan/blocked)

Role disimpan di kolom `users.role` dan dicek via middleware:
- `App\\Http\\Middleware\\EnsureAdmin`
- `App\\Http\\Middleware\\EnsureAdminRole`

## Admin Routes
Routes admin ada di `routes/admin.php` (di-include dari `routes/web.php`).

## Buat Admin Pertama
Setelah `php artisan migrate`, gunakan tinker:

```bash
php artisan tinker
```

```php
\\App\\Models\\User::create([
  "name" => "Super Admin",
  "email" => "admin@ergrow.local",
  "password" => bcrypt("ganti-password-ini"),
  "role" => "super_admin",
  "status" => "active",
]);
```

## Auth (Breeze)
Script bootstrap meng-install Laravel Breeze (Blade). Untuk produksi B2B, biasanya registrasi publik dimatikan:
- hapus route register dari `routes/auth.php`

## Catatan Shared Hosting
- Set document root ke `public/`
- Pastikan `storage/` dan `bootstrap/cache/` writable
- Deploy dengan `composer install --no-dev --optimize-autoloader` (vendor ikut diupload bila server tidak punya composer)
