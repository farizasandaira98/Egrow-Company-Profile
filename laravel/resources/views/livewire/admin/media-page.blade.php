<div class="space-y-5">
  <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="flex flex-wrap items-center gap-3">
      <input type="file" wire:model="file" class="text-sm">
      <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="upload">Upload</button>
      <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="kind">
        <option value="all">Semua</option>
        <option value="image">Image</option>
        <option value="pdf">PDF</option>
        <option value="other">Other</option>
      </select>
      <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="perPage">
        <option value="20">20</option>
        <option value="50">50</option>
      </select>
    </div>
    @error('file')<p class="mt-2 text-xs text-rose-500">{{ $message }}</p>@enderror
  </div>

  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    @forelse($items as $item)
      <div class="rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
        <p class="font-semibold">{{ $item->name }}</p>
        <p class="text-xs text-slate-500">{{ $item->mime_type }} • {{ number_format($item->size / 1024, 1) }} KB</p>
        <p class="mt-1 text-xs text-slate-500">{{ $item->url }}</p>
        <div class="mt-3 flex items-center gap-2">
          <a href="{{ $item->url }}" target="_blank" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900">Buka</a>
          <button type="button" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200" wire:click="delete({{ $item->id }})">Hapus</button>
        </div>
      </div>
    @empty
      <p class="text-sm text-slate-500">Belum ada media.</p>
    @endforelse
  </div>

  <div class="text-sm">{{ $items->links() }}</div>
</div>
