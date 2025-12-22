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
        Halaman ini akan diisi dari database (tabel <span class="font-mono">services</span>) dan setiap layanan memiliki halaman detail berdasarkan slug.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="grid gap-4 md:grid-cols-2">
      @foreach ([
        ['icon' => '⚡', 'title' => 'MEP', 'desc' => 'Mechanical, Electrical, Plumbing: assessment, commissioning, troubleshooting.'],
        ['icon' => '🛠️', 'title' => 'Reparasi & Maintenance', 'desc' => 'Preventive/corrective dengan SLA, checklist, dan laporan.'],
        ['icon' => '📡', 'title' => 'Internet of Things (IoT)', 'desc' => 'Monitoring energi & aset, alert, dashboard smart building.'],
        ['icon' => '📐', 'title' => 'Desain & Engineering', 'desc' => 'Gambar kerja, BOQ, scope matrix, dan value engineering.'],
      ] as $s)
        <div class="card-premium reveal" data-reveal>
          <div class="flex items-start gap-4">
            <div class="grid h-12 w-12 place-items-center rounded-2xl border border-slate-200 bg-slate-50 text-xl dark:border-slate-800 dark:bg-slate-900">
              {{ $s['icon'] }}
            </div>
            <div>
              <p class="text-sm font-semibold">{{ $s['title'] }}</p>
              <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{{ $s['desc'] }}</p>
              <p class="mt-4 text-sm font-semibold text-slate-900 dark:text-white">
                Detail layanan → <span class="text-slate-500 dark:text-slate-400">(coming soon)</span>
              </p>
            </div>
          </div>
        </div>
      @endforeach
    </div>
  </section>
</x-site-layout>
