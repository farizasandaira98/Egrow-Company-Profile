<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>{{ $title ?? 'Admin' }} · Ergrow</title>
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
    @livewireStyles
  </head>
  <body class="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
    <div class="flex min-h-screen">
      <aside class="hidden w-72 shrink-0 border-r border-slate-200 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60 lg:block">
        <div class="px-6 py-5">
          <div class="flex items-center justify-between">
            <div class="space-y-1">
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Ergrow Admin
              </p>
              <p class="font-semibold tracking-tight">
                Control Center
              </p>
            </div>
            <span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {{ auth()->user()->role ?? '—' }}
            </span>
          </div>
        </div>

        @php
          $role = auth()->user()->role ?? null;
          $isEditor = $role === 'editor';
          $disabledClass = 'opacity-50 pointer-events-none';
        @endphp

        <nav class="px-3 pb-6">
          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ request()->is('admin/dashboard') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.dashboard') }}">
            <span class="text-slate-500">▦</span> Dashboard
          </a>

          <p class="mt-5 px-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Konten</p>

          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ request()->is('admin/artikel') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.posts') }}">
            <span class="text-slate-500">✎</span> Artikel / Insight
          </a>

          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ request()->is('admin/portofolio') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.projects') }}">
            <span class="text-slate-500">▤</span> Portofolio
          </a>

          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $isEditor ? $disabledClass : '' }} {{ request()->is('admin/layanan') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.services') }}">
            <span class="text-slate-500">⚡</span> Layanan
          </a>

          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $isEditor ? $disabledClass : '' }} {{ request()->is('admin/klien-mitra') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.organizations') }}">
            <span class="text-slate-500">◎</span> Klien & Mitra
          </a>

          <p class="mt-5 px-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Pengaturan</p>

          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $isEditor ? $disabledClass : '' }} {{ request()->is('admin/seo') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.seo') }}">
            <span class="text-slate-500">⌁</span> SEO
          </a>
          <a class="mb-1 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-900 {{ $isEditor ? $disabledClass : '' }} {{ request()->is('admin/users') ? 'bg-slate-100 dark:bg-slate-900' : '' }}" href="{{ route('admin.users') }}">
            <span class="text-slate-500">⧉</span> Pengguna
          </a>
        </nav>
      </aside>

      <div class="flex min-w-0 flex-1 flex-col">
        <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/70 backdrop-blur dark:border-slate-800 dark:bg-slate-950/60">
          <div class="flex items-center justify-between gap-4 px-5 py-4">
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold">{{ $title ?? 'Admin' }}</p>
              @if(!empty($subtitle))
                <p class="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">{{ $subtitle }}</p>
              @endif
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
                onclick="window.__toggleTheme?.()"
              >
                Toggle Theme
              </button>
              
              <div class="relative" x-data="{ open: false }">
                <button 
                  @click="open = !open"
                  @click.away="open = false"
                  type="button"
                  class="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
                >
                  <span>{{ auth()->user()->name ?? 'User' }}</span>
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                  </svg>
                </button>
                
                <div 
                  x-show="open"
                  x-transition
                  class="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900"
                >
                  <div class="p-2">
                    <div class="px-3 py-2 text-xs text-slate-500 dark:text-slate-400">
                      {{ auth()->user()->email }}
                    </div>
                    <hr class="my-2 border-slate-200 dark:border-slate-800">
                    <form method="POST" action="{{ route('logout') }}">
                      @csrf
                      <button 
                        type="submit"
                        class="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
                        </svg>
                        Logout
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main class="flex-1 px-5 py-6">
          {{ $slot }}
        </main>
      </div>
    </div>
    @livewireScripts
  </body>
</html>
