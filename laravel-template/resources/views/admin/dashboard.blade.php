@php
  $title = 'Dashboard';
  $subtitle = 'Ringkasan aktivitas dan metrik utama.';
@endphp

<x-admin-layout :title="$title" :subtitle="$subtitle">
  <div class="grid gap-5 lg:grid-cols-4">
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Total Artikel</p>
      <p class="mt-3 text-3xl font-semibold tracking-tight">—</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">Draft/scheduled/published</p>
    </div>
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Total Portofolio</p>
      <p class="mt-3 text-3xl font-semibold tracking-tight">—</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">Proyek yang tampil di situs</p>
    </div>
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Total Leads</p>
      <p class="mt-3 text-3xl font-semibold tracking-tight">—</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">Masuk dari form kontak</p>
    </div>
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Total Layanan</p>
      <p class="mt-3 text-3xl font-semibold tracking-tight">—</p>
      <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">MEP, Maintenance, IoT, Desain</p>
    </div>
  </div>

  <div class="mt-6 grid gap-5 lg:grid-cols-3">
    <div class="lg:col-span-2 rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold">Tren Leads</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">Placeholder chart</p>
      </div>
      <div class="mt-4 h-52 rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40"></div>
    </div>
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <p class="text-sm font-semibold">Quick Actions</p>
      <div class="mt-4 grid gap-2">
        <a class="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" href="{{ route('admin.posts') }}">
          Tambah Artikel
        </a>
        <a class="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" href="{{ route('admin.projects') }}">
          Tambah Portofolio
        </a>
        <a class="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" href="{{ route('admin.services') }}">
          Tambah Layanan
        </a>
      </div>
    </div>
  </div>
</x-admin-layout>

