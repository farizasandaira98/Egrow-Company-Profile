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
        Portofolio proyek MEP, maintenance, IoT, dan engineering yang sudah kami selesaikan.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="flex flex-wrap items-center gap-2 reveal" data-reveal>
      <a href="{{ route('portfolio') }}" class="rounded-full border {{ $category === 'all' ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900' }} px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-300">Semua</a>
      @foreach ($categories as $cat)
        <a href="{{ route('portfolio', ['category' => $cat]) }}" class="rounded-full border {{ $category === $cat ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900' : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900' }} px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 dark:text-slate-300">{{ $cat }}</a>
      @endforeach
    </div>
    <div class="mt-6 grid gap-4 md:grid-cols-3">
      @forelse ($projects as $project)
        <div class="card-premium reveal" data-reveal>
          <div class="h-36 rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40"></div>
          <div class="mt-4 flex items-center justify-between gap-2">
            <span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">{{ $project->category }}</span>
            <p class="text-xs text-slate-500 dark:text-slate-400">{{ $project->location }} • {{ $project->year }}</p>
          </div>
          <p class="mt-3 text-sm font-semibold">{{ $project->title }}</p>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
            {{ Str::limit($project->summary, 120) }}
          </p>
        </div>
      @empty
        <div class="col-span-3 py-12 text-center">
          <p class="text-sm text-slate-500">Tidak ada proyek dalam kategori ini.</p>
        </div>
      @endforelse
    </div>
    <div class="mt-8">
      {{ $projects->links() }}
    </div>
  </section>
</x-site-layout>
