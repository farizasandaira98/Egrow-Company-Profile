@php
  $title = 'Ergrow Technology Solutions — MEP, Maintenance, IoT & Engineering';
  $description = 'Solusi MEP, maintenance, IoT, dan engineering untuk kebutuhan B2B. Fokus pada reliability, efisiensi energi, dan eksekusi yang terukur.';
@endphp

<x-site-layout :title="$title" :description="$description">
  <section class="relative overflow-hidden">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
      <div class="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl"></div>
      <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.03),transparent_60%)] dark:bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.12),transparent_55%)]"></div>
    </div>

    <div class="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
      <div class="grid items-center gap-10 md:grid-cols-2">
        <div>
          <p class="chip reveal" data-reveal>
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Solusi Teknologi untuk Operasional Gedung
          </p>
          <h1 class="mt-5 text-4xl font-semibold tracking-tight md:text-5xl reveal" data-reveal>
            MEP, Maintenance, dan IoT
            <span class="text-slate-500 dark:text-slate-300">yang rapi, terukur, dan siap audit.</span>
          </h1>
          <p class="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
            Ergrow membantu tim operasional dan engineering meningkatkan reliability, menekan downtime, dan memonitor aset secara real-time—tanpa mengorbankan keamanan dan dokumentasi.
          </p>

          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center reveal" data-reveal>
            <a
              href="{{ route('contact') }}"
              class="btn-primary"
            >
              Konsultasi Proyek
            </a>
            <a
              href="{{ route('portfolio') }}"
              class="btn-secondary"
            >
              Lihat Portofolio
            </a>
          </div>

          <div class="mt-10 grid gap-3 sm:grid-cols-3">
            <div class="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur transition duration-300 ease-out-premium hover:-translate-y-0.5 hover:shadow-glow dark:border-slate-800 dark:bg-slate-950/60 reveal" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">MEP</p>
              <p class="mt-2 text-sm text-slate-700 dark:text-slate-300">Design review, commissioning, troubleshooting.</p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur transition duration-300 ease-out-premium hover:-translate-y-0.5 hover:shadow-glow dark:border-slate-800 dark:bg-slate-950/60 reveal" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Maintenance</p>
              <p class="mt-2 text-sm text-slate-700 dark:text-slate-300">Preventive & corrective, SLA, report.</p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm backdrop-blur transition duration-300 ease-out-premium hover:-translate-y-0.5 hover:shadow-glow dark:border-slate-800 dark:bg-slate-950/60 reveal" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">IoT</p>
              <p class="mt-2 text-sm text-slate-700 dark:text-slate-300">Monitoring energi, smart building, dashboard.</p>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="card-premium reveal" data-reveal>
            <div class="flex items-center justify-between">
              <p class="text-sm font-semibold">Operational Snapshot</p>
              <span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                Live-ready
              </span>
            </div>
            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              <div class="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p class="text-xs text-slate-500 dark:text-slate-400">Energy</p>
                <p class="mt-2 text-2xl font-semibold tracking-tight">-18%</p>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">Optimasi load & monitoring</p>
              </div>
              <div class="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <p class="text-xs text-slate-500 dark:text-slate-400">Downtime</p>
                <p class="mt-2 text-2xl font-semibold tracking-tight">-32%</p>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">SLA & preventive plan</p>
              </div>
              <div class="sm:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/40">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Dashboard placeholder</p>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-400">Grafik & status perangkat IoT ditampilkan di sini.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-12 reveal" data-reveal>
        <div class="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white/60 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/50">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Dipercaya oleh tim operasional & engineering</p>
          <div class="flex flex-wrap items-center gap-3">
            @foreach (['Facility Ops', 'Manufacturing', 'Warehouse', 'Commercial'] as $tag)
              <span class="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">{{ $tag }}</span>
            @endforeach
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-16">
    <div class="grid gap-10 lg:grid-cols-12 lg:items-start">
      <div class="lg:col-span-4">
        <p class="chip reveal" data-reveal>
          <span class="h-2 w-2 rounded-full bg-indigo-400"></span>
          Layanan Utama
        </p>
        <h2 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
          Fokus di eksekusi, bukan sekadar “instalasi selesai”.
        </h2>
        <p class="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
          Kami bantu dari assessment, desain, instalasi, sampai serah-terima dokumen. Untuk tim B2B, yang dicari bukan hanya cepat—tapi bisa dipertanggungjawabkan.
        </p>
        <div class="mt-6 reveal" data-reveal>
          <a href="{{ route('services') }}" class="btn-secondary w-full sm:w-auto">
            Jelajahi Layanan
          </a>
        </div>
      </div>

      <div class="lg:col-span-8">
        <div class="grid gap-4 md:grid-cols-2">
          @php
            $services = [
              [
                'icon' => '⚡',
                'title' => 'MEP (Mechanical, Electrical, Plumbing)',
                'desc' => 'Design review, commissioning, troubleshooting panel, dan optimasi sistem utilitas.',
                'items' => ['Single line diagram & load check', 'Commissioning & test report', 'As-built & dokumentasi'],
              ],
              [
                'icon' => '🛠️',
                'title' => 'Reparasi & Maintenance',
                'desc' => 'Preventive & corrective maintenance dengan SLA, checklist, dan laporan yang rapi.',
                'items' => ['Preventive schedule', 'Root cause analysis', 'SLA & evidence work'],
              ],
              [
                'icon' => '📡',
                'title' => 'Internet of Things (IoT)',
                'desc' => 'Monitoring energi & kondisi aset, notifikasi, dan dashboard untuk smart building.',
                'items' => ['Energy metering', 'Condition monitoring', 'Dashboard & alert'],
              ],
              [
                'icon' => '📐',
                'title' => 'Desain & Engineering',
                'desc' => 'Perencanaan teknis yang jelas: scope, BOQ, dan gambar kerja yang siap tender.',
                'items' => ['Engineering drawing', 'BOQ & scope matrix', 'Value engineering'],
              ],
            ];
          @endphp

          @foreach ($services as $idx => $s)
            <div class="card-premium reveal {{ $idx === 1 ? 'md:translate-y-6' : '' }}" data-reveal>
              <div class="flex items-start gap-4">
                <div class="grid h-12 w-12 place-items-center rounded-2xl border border-slate-200 bg-slate-50 text-xl dark:border-slate-800 dark:bg-slate-900">
                  <span aria-hidden="true">{{ $s['icon'] }}</span>
                </div>
                <div class="min-w-0">
                  <p class="text-sm font-semibold leading-6">{{ $s['title'] }}</p>
                  <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{{ $s['desc'] }}</p>
                </div>
              </div>
              <ul class="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                @foreach ($s['items'] as $it)
                  <li class="flex gap-2">
                    <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"></span>
                    <span>{{ $it }}</span>
                  </li>
                @endforeach
              </ul>
              <div class="mt-6">
                <a href="{{ route('contact') }}" class="text-sm font-semibold text-slate-900 underline decoration-slate-200 underline-offset-4 transition hover:decoration-slate-400 dark:text-white dark:decoration-slate-700">
                  Diskusikan kebutuhan →
                </a>
              </div>
            </div>
          @endforeach
        </div>
      </div>
    </div>
  </section>

  <section class="relative overflow-hidden border-y border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/40">
    <div class="absolute inset-0">
      <div class="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl"></div>
    </div>
    <div class="relative mx-auto max-w-6xl px-5 py-16">
      <div class="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-5">
          <p class="chip reveal" data-reveal>
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Kenapa Ergrow
          </p>
          <h2 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
            Proyek berjalan smooth karena prosesnya jelas.
          </h2>
          <p class="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
            Dari awal kami set ekspektasi: scope, timeline, risiko, dan deliverables. Jadi tim kamu bisa fokus operasional, bukan mengejar perbaikan yang berulang.
          </p>
        </div>
        <div class="lg:col-span-7">
          <div class="grid gap-4 md:grid-cols-2">
            <div class="card-premium reveal" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Dokumentasi</p>
              <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                As-built, checklist, evidence work, dan report yang siap audit—bukan sekadar “beres”.
              </p>
            </div>
            <div class="card-premium reveal md:translate-y-6" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Reliability</p>
              <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                Fokus pada root cause dan preventive plan supaya downtime turun secara konsisten.
              </p>
            </div>
            <div class="card-premium reveal" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Transparan</p>
              <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                Update progres, risk register, dan change control agar keputusan teknis bisa cepat.
              </p>
            </div>
            <div class="card-premium reveal md:translate-y-6" data-reveal>
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">IoT-Ready</p>
              <p class="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                Monitoring energi & aset untuk smart building—mulai dari kebutuhan paling kritikal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 py-16">
    <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div class="max-w-2xl">
        <p class="chip reveal" data-reveal>
          <span class="h-2 w-2 rounded-full bg-cyan-400"></span>
          Preview Portofolio
        </p>
        <h2 class="mt-5 text-3xl font-semibold tracking-tight reveal" data-reveal>
          Contoh proyek yang relevan untuk kebutuhan operasional.
        </h2>
        <p class="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 reveal" data-reveal>
          Grid ini akan diisi dari tabel <span class="font-mono">projects</span>. Untuk saat ini, tampilkan contoh agar layout dan tone-nya sama seperti versi sebelumnya.
        </p>
      </div>
      <div class="reveal" data-reveal>
        <a href="{{ route('portfolio') }}" class="btn-secondary w-full sm:w-auto">Lihat semua</a>
      </div>
    </div>

    <div class="mt-8 grid gap-4 md:grid-cols-3">
      @foreach ([
        ['cat' => 'MEP', 'title' => 'Revitalisasi Panel & Jalur Distribusi', 'meta' => 'Cikarang • 2025'],
        ['cat' => 'Maintenance', 'title' => 'Preventive Maintenance Plumbing Gudang', 'meta' => 'Bekasi • 2025'],
        ['cat' => 'IoT', 'title' => 'Monitoring Energi IoT Perkantoran', 'meta' => 'Jakarta • 2024'],
        ['cat' => 'Engineering', 'title' => 'Value Engineering Sistem Utilitas', 'meta' => 'Tangerang • 2024'],
        ['cat' => 'MEP', 'title' => 'Commissioning & Test Report Chiller', 'meta' => 'Karawang • 2024'],
        ['cat' => 'IoT', 'title' => 'Smart Building Starter Pack', 'meta' => 'Jakarta • 2023'],
      ] as $p)
        <div class="card-premium reveal" data-reveal>
          <div class="flex items-center justify-between gap-3">
            <span class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {{ $p['cat'] }}
            </span>
            <p class="text-xs text-slate-500 dark:text-slate-400">{{ $p['meta'] }}</p>
          </div>
          <div class="mt-4 h-36 rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/40"></div>
          <p class="mt-4 text-sm font-semibold leading-6">{{ $p['title'] }}</p>
          <p class="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">
            Scope ringkas, lokasi, dan hasil kerja akan muncul di sini.
          </p>
        </div>
      @endforeach
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-16">
    <div class="relative overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-900 p-10 text-white shadow-glow dark:border-slate-800 dark:bg-white dark:text-slate-900">
      <div class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-indigo-500/15"></div>
      <div class="relative grid gap-8 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-8">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] opacity-80">CTA</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight">
            Punya masalah downtime atau ingin mulai monitoring aset?
          </h2>
          <p class="mt-4 text-sm leading-7 opacity-80">
            Kirim konteks singkat proyek—lokasi, sistem yang terlibat, dan target hasil. Tim kami akan bantu mapping solusi dan next step yang realistis.
          </p>
        </div>
        <div class="lg:col-span-4">
          <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="{{ route('contact') }}" class="btn-secondary dark:btn-primary w-full">
              Hubungi Kami
            </a>
            <a href="{{ route('insight') }}" class="btn-secondary w-full opacity-95">
              Baca Insight
            </a>
          </div>
          <p class="mt-4 text-xs opacity-70">
            Respon 1×24 jam kerja (untuk permintaan B2B).
          </p>
        </div>
      </div>
    </div>
  </section>
</x-site-layout>
