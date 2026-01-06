@php
  $title = 'Layanan — Ergrow Technology Solutions';
  $description = 'Layanan MEP, Reparasi & Maintenance, Internet of Things (IoT), serta Desain & Engineering.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-14">
      <p class="chip reveal" data-reveal>
        <span class="h-2 w-2 rounded-full bg-cyan-400"></span>
        Layanan
      </p>
      <h1 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
        Dari MEP sampai IoT—fokus di hasil yang bisa diukur.
      </h1>
      <p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
        Layanan kami dirancang untuk operasional B2B yang memerlukan reliability, dokumentasi, dan hasil terukur.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    @foreach ($services as $category => $categoryServices)
      <div class="mb-12 mt-12">
        <h2 class="text-2xl font-semibold tracking-tight reveal" data-reveal>{{ $category }}</h2>
        <div class="mt-6 grid gap-4 md:grid-cols-2">
          @foreach ($categoryServices as $service)
            @php($centerLastCard = $loop->last && ($loop->count % 2 === 1))
            <div class="card-premium reveal {{ $centerLastCard ? 'md:col-span-2 md:w-full md:max-w-xl md:justify-self-center' : '' }}" data-reveal>
              <div class="flex items-start gap-4">
                <!-- <div class="grid h-12 w-12 place-items-center rounded-2xl border border-slate-200 bg-slate-50 text-xl dark:border-slate-800 dark:bg-slate-900">
                  {{ $service->icon ?? '⚡' }}
                </div> -->
                <div>
                  <p class="text-sm font-semibold">{{ $service->title }}</p>
                  <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{{ $service->summary }}</p>
                  @if($service->description)
                    <p class="mt-3 text-xs leading-6 text-slate-500 dark:text-slate-400">{{ Str::limit($service->description, 150) }}</p>
                  @endif
                </div>
              </div>
            </div>
          @endforeach
        </div>
      </div>
    @endforeach
  </section>
</x-site-layout>
