@php
  $title = 'Klien & Mitra — Ergrow Technology Solutions';
  $description = 'Daftar klien dan mitra yang bekerja sama dengan Ergrow Technology Solutions.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-14">
      <p class="chip reveal" data-reveal>
        <span class="h-2 w-2 rounded-full bg-cyan-400"></span>
        Klien & Mitra
      </p>
      <h1 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
        Kolaborasi yang rapi menghasilkan operasional yang stabil.
      </h1>
      <p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
        Klien dan mitra yang bekerja sama dengan kami dalam berbagai proyek MEP, IoT, dan engineering.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    @if($clients->isNotEmpty())
      <div class="mb-12">
        <h2 class="text-2xl font-semibold tracking-tight reveal" data-reveal>Klien</h2>
        <div class="mt-6 grid gap-4 md:grid-cols-4">
          @foreach ($clients as $client)
            <div class="card-premium reveal" data-reveal>
              <div class="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p class="text-center text-sm font-semibold">{{ $client->name }}</p>
              </div>
              @if($client->website_url)
                <a href="{{ $client->website_url }}" target="_blank" rel="noopener" class="mt-3 block text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300">{{ parse_url($client->website_url, PHP_URL_HOST) }}</a>
              @endif
            </div>
          @endforeach
        </div>
      </div>
    @endif

    @if($partners->isNotEmpty())
      <div>
        <h2 class="text-2xl font-semibold tracking-tight reveal" data-reveal>Mitra</h2>
        <div class="mt-6 grid gap-4 md:grid-cols-4">
          @foreach ($partners as $partner)
            <div class="card-premium reveal" data-reveal>
              <div class="flex h-20 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p class="text-center text-sm font-semibold">{{ $partner->name }}</p>
              </div>
              @if($partner->website_url)
                <a href="{{ $partner->website_url }}" target="_blank" rel="noopener" class="mt-3 block text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300">{{ parse_url($partner->website_url, PHP_URL_HOST) }}</a>
              @endif
            </div>
          @endforeach
        </div>
      </div>
    @endif
  </section>
</x-site-layout>
