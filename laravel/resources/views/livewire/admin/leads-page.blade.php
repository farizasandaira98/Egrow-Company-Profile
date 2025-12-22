<div class="grid gap-5 lg:grid-cols-3" wire:poll.15s="refreshData">
  <div class="lg:col-span-2 space-y-4">
    <div class="flex flex-wrap items-center gap-3 rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <input type="text" placeholder="Cari nama/email/pesan" class="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.debounce.400ms="search">

      <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="status">
        <option value="all">Semua status</option>
        <option value="baru">Baru</option>
        <option value="diproses">Diproses</option>
        <option value="selesai">Selesai</option>
      </select>

      <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="perPage">
        <option value="10">10 / halaman</option>
        <option value="20">20 / halaman</option>
        <option value="50">50 / halaman</option>
      </select>
    </div>

    <div class="rounded-3xl border border-slate-200 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <div class="divide-y divide-slate-200 text-sm dark:divide-slate-800">
        @forelse($leads as $lead)
          <div class="flex flex-col gap-2 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div class="min-w-0">
              <p class="font-semibold">{{ $lead->name }} <span class="text-xs text-slate-500">{{ $lead->email }}</span></p>
              <p class="text-xs text-slate-500">Status: {{ $lead->status }} @if($lead->assignedTo) • Assign: {{ $lead->assignedTo->name }} @endif</p>
              <p class="mt-1 text-xs text-slate-600 line-clamp-2">{{ $lead->message }}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="showLead({{ $lead->id }})">Lihat</button>
              <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="assignToMe({{ $lead->id }})">Assign ke Saya</button>
              <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="setStatus({{ $lead->id }}, 'diproses')">Tandai Diproses</button>
              <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="setStatus({{ $lead->id }}, 'selesai')">Selesai</button>
            </div>
          </div>
        @empty
          <div class="px-5 py-6 text-sm text-slate-500">Belum ada leads.</div>
        @endforelse
      </div>
      <div class="border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800">{{ $leads->links() }}</div>
    </div>
  </div>

  <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <p class="text-sm font-semibold">Detail Lead</p>
    @if($selectedLead)
      <div class="mt-3 space-y-2 text-sm">
        <div><span class="font-semibold">Nama:</span> {{ $selectedLead->name }}</div>
        <div><span class="font-semibold">Email:</span> {{ $selectedLead->email }}</div>
        <div><span class="font-semibold">Telepon:</span> {{ $selectedLead->phone ?? '—' }}</div>
        <div><span class="font-semibold">Perusahaan:</span> {{ $selectedLead->company ?? '—' }}</div>
        <div><span class="font-semibold">Status:</span> {{ $selectedLead->status }}</div>
        <div><span class="font-semibold">Assign:</span> {{ $selectedLead->assignedTo?->name ?? 'Belum' }}</div>
        <div class="space-y-1">
          <p class="text-xs font-semibold text-slate-500">Pesan:</p>
          <p class="whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-200">{{ $selectedLead->message }}</p>
        </div>
        <div class="space-y-1">
          <p class="text-xs font-semibold text-slate-500">Catatan Internal</p>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="4" wire:model.defer="selectedLead.internal_notes"></textarea>
          <button type="button" class="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="updateNotes">Simpan Catatan</button>
        </div>
        <button type="button" class="text-xs text-slate-500 hover:text-slate-700" wire:click="closeLead">Tutup</button>
      </div>
    @else
      <p class="mt-3 text-sm text-slate-500">Klik lead untuk melihat detail.</p>
    @endif
  </div>
</div>
