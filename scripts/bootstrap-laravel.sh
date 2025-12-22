#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TEMPLATE_DIR="$ROOT_DIR/laravel-template"
TARGET_DIR="$ROOT_DIR/laravel"

if ! command -v php >/dev/null 2>&1; then
  echo "php tidak ditemukan. Install PHP 8.2+ lalu jalankan ulang."
  exit 1
fi

if ! command -v composer >/dev/null 2>&1; then
  echo "composer tidak ditemukan. Install Composer lalu jalankan ulang."
  exit 1
fi

if [[ ! -d "$TEMPLATE_DIR" ]]; then
  echo "Template tidak ditemukan: $TEMPLATE_DIR"
  exit 1
fi

if [[ -d "$TARGET_DIR" ]]; then
  echo "Folder target sudah ada: $TARGET_DIR"
  echo "Hapus/rename dulu jika ingin bootstrap ulang."
  exit 1
fi

echo "→ Membuat proyek Laravel di: $TARGET_DIR"
composer create-project laravel/laravel "$TARGET_DIR"

pushd "$TARGET_DIR" >/dev/null

echo "→ Install Livewire"
composer require livewire/livewire:^3.0

echo "→ Install Laravel Breeze (auth UI)"
composer require laravel/breeze --dev
php artisan breeze:install blade

echo "→ Copy template (merge-safe)"
mkdir -p app/Http/Middleware
cp -R "$TEMPLATE_DIR/app/Http/Middleware/." app/Http/Middleware/
mkdir -p app/Models
cp -R "$TEMPLATE_DIR/app/Models/." app/Models/

mkdir -p app/Livewire
cp -R "$TEMPLATE_DIR/app/Livewire/." app/Livewire/

mkdir -p database/migrations
cp -R "$TEMPLATE_DIR/database/migrations/." database/migrations/

mkdir -p database/seeders
cp -R "$TEMPLATE_DIR/database/seeders/." database/seeders/

cp "$TEMPLATE_DIR/routes/admin.php" routes/admin.php

mkdir -p resources/views
cp -R "$TEMPLATE_DIR/resources/views/." resources/views/

echo "→ Pastikan routes/web.php include routes/admin.php"
if ! grep -q "routes/admin.php" routes/web.php; then
  printf "\nrequire __DIR__.'/admin.php';\n" >> routes/web.php
fi

echo "→ Register middleware alias (Laravel 11 bootstrap/app.php)"
BOOTSTRAP_FILE="bootstrap/app.php"
if [[ -f "$BOOTSTRAP_FILE" ]] && ! grep -q "admin.role" "$BOOTSTRAP_FILE"; then
  perl -0777 -i -pe 's/->withMiddleware\\(function \\(Middleware \\$middleware\\) \\{\\n\\s*\\/\\/\\n\\s*\\}\\)/->withMiddleware(function (Middleware $middleware) {\\n        $middleware->alias([\\n            \"admin\" => \\\\App\\\\Http\\\\Middleware\\\\EnsureAdmin::class,\\n            \"admin.role\" => \\\\App\\\\Http\\\\Middleware\\\\EnsureAdminRole::class,\\n        ]);\\n    })/s' "$BOOTSTRAP_FILE"
fi

echo "→ Selesai."
echo "Next:"
echo "- Set .env MySQL lalu jalankan: php artisan migrate"
echo "- Buat user admin pertama via tinker (lihat laravel-template/README.md)"

popd >/dev/null
