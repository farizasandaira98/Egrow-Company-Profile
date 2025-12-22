<div class="space-y-5">
  <div class="flex items-center justify-between rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div>
      <p class="text-sm text-slate-600">Halaman: {{ $pageKey }}</p>
    </div>
    <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="startCreate">Tambah Section</button>
  </div>

  <div class="rounded-3xl border border-slate-200 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="divide-y divide-slate-200 text-sm dark:divide-slate-800">
      @forelse($sections as $section)
        <div class="flex flex-col gap-2 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p class="font-semibold">{{ $section->section_type }} ({{ $section->title ?: 'tanpa judul' }})</p>
            <p class="text-xs text-slate-500">Urutan {{ $section->display_order }} • {{ $section->enabled ? 'enabled' : 'disabled' }}</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="toggle({{ $section->id }})">Toggle</button>
            <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="edit({{ $section->id }})">Edit</button>
            <button type="button" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200" wire:click="delete({{ $section->id }})">Hapus</button>
          </div>
        </div>
      @empty
        <div class="px-5 py-6 text-sm text-slate-500">Belum ada section.</div>
      @endforelse
    </div>
  </div>

  @if($showForm)
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold">{{ $editing->exists ? 'Edit Section' : 'Tambah Section' }}</p>
        <button type="button" class="text-sm text-slate-500 hover:text-slate-700" wire:click="$set('showForm', false)">✕</button>
      </div>
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div class="space-y-2">
          <label class="text-xs font-semibold">Page Key</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.page_key">
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Section Type</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.section_type">
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Judul</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.title">
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Enabled</label>
          <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-indigo-600" wire:model.defer="editing.enabled">
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Urutan</label>
          <input type="number" min="0" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.display_order">
        </div>
        <div class="md:col-span-2 space-y-2">
          <label class="text-xs font-semibold">Data (JSON)</label>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="4" wire:model.defer="dataInput"></textarea>
          @error('dataInput')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>
      </div>
      <div class="mt-4 flex items-center gap-2">
        <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="save">Simpan</button>
        <button type="button" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" wire:click="$set('showForm', false)">Batal</button>
      </div>
    </div>
  @endif
</div>
