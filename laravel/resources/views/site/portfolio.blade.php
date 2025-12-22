@php
  $title = 'Portofolio — Ergrow Technology Solutions';
  $description = 'Portofolio proyek MEP, maintenance, IoT, dan engineering.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-14">
      <p class="chip reveal" data-reveal>
        <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
        Portofolio
      </p>
      <h1 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
        Bukti kerja yang bisa dicek, bukan sekadar klaim.
      </h1>
      <p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
        Nanti akan ditarik dari database (tabel <span class="font-mono">projects</span>) dengan filter kategori dan tahun.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="flex flex-wrap items-center gap-2 reveal" data-reveal>
      @foreach (['Semua', 'MEP', 'Maintenance', 'IoT', 'Engineering'] as $chip)
        <span class="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">{{ $chip }}</span>
      @endforeach
    </div>
    <div class="mt-6 grid gap-4 md:grid-cols-3">
      @foreach (range(1, 6) as $i)
        <div class="card-premium reveal" data-reveal>
          <div class="h-36 rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40"></div>
          <p class="mt-4 text-sm font-semibold">Proyek contoh #{{ $i }}</p>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
            Lokasi • Tahun • Layanan. Akan diganti data asli dari MySQL.
          </p>
        </div>
      @endforeach
    </div>
  </section>
</x-site-layout>
