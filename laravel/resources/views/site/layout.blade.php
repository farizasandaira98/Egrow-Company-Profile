<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>{{ $title ?? 'Ergrow Technology Solutions' }}</title>
    <meta name="description" content="{{ $description ?? 'Ergrow Technology Solutions — MEP, Maintenance, IoT, dan Engineering untuk kebutuhan B2B.' }}">
    <script>
      (() => {
        try {
          const key = 'ergrow_theme';
          const stored = localStorage.getItem(key);
          const initial = stored === 'dark' || stored === 'light' ? stored : 'light';
          if (initial === 'dark') document.documentElement.classList.add('dark');
          else document.documentElement.classList.remove('dark');
        } catch {}
      })();
    </script>
    @vite(['resources/css/app.css','resources/js/app.js'])
  </head>
  <body class="min-h-screen bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
    <header class="sticky top-0 z-30 border-b border-slate-200 bg-white/75 backdrop-blur supports-[backdrop-filter]:bg-white/55 dark:border-slate-800 dark:bg-slate-950/60 dark:supports-[backdrop-filter]:bg-slate-950/40">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="{{ route('home') }}" class="flex items-center gap-3">
          <div class="grid h-10 w-10 place-items-center rounded-2xl border border-slate-200 bg-slate-50 font-semibold dark:border-slate-800 dark:bg-slate-900">
            E
          </div>
          <div class="leading-tight">
            <p class="text-sm font-semibold tracking-tight">Ergrow</p>
            <p class="text-xs text-slate-500 dark:text-slate-400">Technology Solutions</p>
          </div>
        </a>

        <nav class="hidden items-center gap-2 md:flex">
          @php
            $nav = fn ($route) => request()->routeIs($route) ? 'bg-slate-100 dark:bg-slate-900' : '';
          @endphp
          <a class="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $nav('about') }}" href="{{ route('about') }}">Tentang</a>
          <a class="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $nav('services') }}" href="{{ route('services') }}">Layanan</a>
          <a class="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $nav('portfolio') }}" href="{{ route('portfolio') }}">Portofolio</a>
          <a class="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $nav('organizations') }}" href="{{ route('organizations') }}">Klien & Mitra</a>
          <a class="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $nav('insight') }}" href="{{ route('insight') }}">Insight</a>
          <a class="rounded-xl px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $nav('contact') }}" href="{{ route('contact') }}">Kontak</a>
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition duration-300 ease-out-premium hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
            onclick="window.__toggleTheme?.()"
          >
            Theme
          </button>
          <a
            href="/admin"
            class="hidden rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white shadow-sm transition duration-300 ease-out-premium hover:opacity-95 dark:bg-white dark:text-slate-900 sm:inline-flex"
          >
            Admin
          </a>
        </div>
      </div>
    </header>

    <main>
      {{ $slot }}
    </main>

    <footer class="mt-16 border-t border-slate-200 bg-white/60 py-10 dark:border-slate-800 dark:bg-slate-950/40">
      <div class="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
        <div class="space-y-2">
          <p class="text-sm font-semibold">Ergrow Technology Solutions</p>
          <p class="text-sm leading-7 text-slate-500 dark:text-slate-400">
            Partner B2B untuk MEP, maintenance, IoT, dan engineering—dengan eksekusi rapi dan dokumentasi yang jelas.
          </p>
        </div>
        <div class="space-y-2 text-sm">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Menu</p>
          <div class="grid gap-1">
            <a class="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white" href="{{ route('services') }}">Layanan</a>
            <a class="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white" href="{{ route('portfolio') }}">Portofolio</a>
            <a class="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white" href="{{ route('insight') }}">Insight</a>
          </div>
        </div>
        <div class="space-y-2 text-sm">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Kontak</p>
          <p class="text-slate-600 dark:text-slate-400">Email: hello@ergrow.id</p>
          <p class="text-slate-600 dark:text-slate-400">WhatsApp: +62 xxx xxxx xxxx</p>
        </div>
      </div>
    </footer>
  </body>
</html>
