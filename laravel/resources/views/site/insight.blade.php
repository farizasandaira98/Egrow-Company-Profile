@php
  $title = 'Insight — Ergrow Technology Solutions';
  $description = 'Artikel dan insight seputar MEP, maintenance, IoT, dan smart building.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-14">
      <p class="chip reveal" data-reveal>
        <span class="h-2 w-2 rounded-full bg-indigo-400"></span>
        Insight
      </p>
      <h1 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
        Artikel praktis untuk tim ops & engineering.
      </h1>
      <p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
        Konten di sini akan diambil dari tabel <span class="font-mono">posts</span> lengkap dengan slug, meta title, dan meta description.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="grid gap-4 md:grid-cols-3">
      @foreach ([
        ['cat' => 'Maintenance', 'title' => 'Checklist Preventive Maintenance MEP', 'meta' => '5 menit baca'],
        ['cat' => 'IoT', 'title' => 'Smart Building Mulai dari Masalah', 'meta' => '7 menit baca'],
        ['cat' => 'MEP', 'title' => 'Membaca Panel Schedule Saat Gangguan', 'meta' => '6 menit baca'],
      ] as $p)
        <article class="card-premium reveal" data-reveal>
          <div class="flex items-center justify-between gap-3">
            <span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">{{ $p['cat'] }}</span>
            <span class="text-xs text-slate-500 dark:text-slate-400">{{ $p['meta'] }}</span>
          </div>
          <div class="mt-4 h-32 rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40"></div>
          <h2 class="mt-4 text-sm font-semibold leading-6">{{ $p['title'] }}</h2>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
            Excerpt akan tampil di sini. Klik untuk baca artikel (SEO-friendly).
          </p>
          <p class="mt-4 text-sm font-semibold text-slate-900 underline decoration-slate-200 underline-offset-4 dark:text-white dark:decoration-slate-700">
            Baca selengkapnya →
          </p>
        </article>
      @endforeach
    </div>
  </section>
</x-site-layout>
