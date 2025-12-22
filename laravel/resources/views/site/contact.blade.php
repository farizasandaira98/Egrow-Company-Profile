@php
  $title = 'Kontak — Ergrow Technology Solutions';
  $description = 'Hubungi Ergrow Technology Solutions untuk kebutuhan MEP, maintenance, IoT, dan engineering.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-indigo-500/12 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-14">
      <p class="chip reveal" data-reveal>
        <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
        Kontak
      </p>
      <h1 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
        Ceritakan konteksnya, biar kami bantu mapping solusinya.
      </h1>
      <p class="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
        Form kontak akan menulis ke tabel <span class="font-mono">leads</span>, lalu admin inbox membaca data terbaru via polling.
      </p>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="grid gap-6 lg:grid-cols-12">
      <div class="card-premium lg:col-span-7 reveal" data-reveal>
        <p class="text-sm font-semibold">Form Kontak (placeholder)</p>
        <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
          Nanti akan dibuat Livewire form dengan validasi, loading state, dan toast sukses/gagal.
        </p>
        <div class="mt-5 grid gap-3 sm:grid-cols-2">
          <input class="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900" placeholder="Nama" />
          <input class="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900" placeholder="Email" />
          <input class="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900" placeholder="Telepon (opsional)" />
          <input class="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900" placeholder="Perusahaan (opsional)" />
        </div>
        <textarea class="mt-3 min-h-32 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-900" placeholder="Ceritakan kebutuhan dan konteks singkat"></textarea>
        <div class="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-xs text-slate-500 dark:text-slate-400">Respon 1×24 jam kerja.</p>
          <button class="btn-primary w-full sm:w-auto" type="button">Kirim</button>
        </div>
      </div>

      <div class="lg:col-span-5 reveal" data-reveal>
        <div class="card-premium">
          <p class="text-sm font-semibold">Kontak Cepat</p>
          <div class="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <p><span class="font-semibold text-slate-900 dark:text-white">Email:</span> hello@ergrow.id</p>
            <p><span class="font-semibold text-slate-900 dark:text-white">WhatsApp:</span> +62 xxx xxxx xxxx</p>
            <p><span class="font-semibold text-slate-900 dark:text-white">Jam kerja:</span> Senin–Jumat</p>
          </div>
          <div class="mt-6 grid gap-2">
            <a class="btn-secondary w-full" href="#">Chat WhatsApp</a>
            <a class="btn-secondary w-full" href="mailto:hello@ergrow.id">Kirim Email</a>
          </div>
          <div class="mt-6 h-44 rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40"></div>
          <p class="mt-3 text-xs text-slate-500 dark:text-slate-400">Map placeholder</p>
        </div>
      </div>
    </div>
  </section>
</x-site-layout>
