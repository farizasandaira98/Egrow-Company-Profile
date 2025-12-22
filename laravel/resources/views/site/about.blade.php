@php
  $title = 'Tentang Kami — Ergrow Technology Solutions';
  $description = 'Profil Ergrow Technology Solutions: visi, misi, dan nilai kerja untuk proyek MEP, maintenance, IoT, dan engineering.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-cyan-400/12 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-14">
      <p class="chip reveal" data-reveal>
        <span class="h-2 w-2 rounded-full bg-indigo-400"></span>
        Tentang Kami
      </p>
      <h1 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
        Tim yang mengerti lapangan, tapi tetap rapi di dokumentasi.
      </h1>
      <p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
        Ergrow Technology Solutions fokus membantu klien B2B mengelola sistem MEP, maintenance, dan IoT secara terukur. Kami percaya, proyek yang bagus itu bukan yang paling ramai—tapi yang minim kejutan saat operasional berjalan.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="grid gap-4 lg:grid-cols-12">
      <div class="card-premium lg:col-span-4 reveal" data-reveal>
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Visi</p>
        <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
          Menjadi partner teknis yang membuat operasional gedung lebih reliable, efisien, dan siap berkembang.
        </p>
      </div>
      <div class="card-premium lg:col-span-4 reveal lg:translate-y-6" data-reveal>
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Misi</p>
        <ul class="mt-3 space-y-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
          <li class="flex gap-2"><span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400"></span> Eksekusi rapi dengan evidence work.</li>
          <li class="flex gap-2"><span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400"></span> Preventive plan yang realistis.</li>
          <li class="flex gap-2"><span class="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-400"></span> IoT bertahap, fokus yang paling berdampak.</li>
        </ul>
      </div>
      <div class="card-premium lg:col-span-4 reveal" data-reveal>
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Nilai</p>
        <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
          Transparansi, keselamatan kerja, dan tanggung jawab teknis—mulai dari perencanaan sampai serah-terima.
        </p>
      </div>
    </div>
  </section>
</x-site-layout>
