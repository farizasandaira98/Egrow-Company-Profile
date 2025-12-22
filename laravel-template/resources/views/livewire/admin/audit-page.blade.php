<div class="space-y-5">
  <div class="flex flex-wrap items-center gap-3 rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <input type="text" placeholder="Cari message/entity" class="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.debounce.400ms="search">
    <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="action">
      <option value="all">Semua action</option>
      <option value="create">Create</option>
      <option value="update">Update</option>
      <option value="delete">Delete</option>
      <option value="login">Login</option>
      <option value="logout">Logout</option>
    </select>
    <input type="text" placeholder="Entity" class="w-32 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="entity">
    <input type="date" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="dateFrom">
    <input type="date" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="dateTo">
    <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="perPage">
      <option value="20">20</option>
      <option value="50">50</option>
    </select>
  </div>

  <div class="rounded-3xl border border-slate-200 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="divide-y divide-slate-200 text-sm dark:divide-slate-800">
      @forelse($events as $event)
        <div class="flex flex-col gap-2 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p class="font-semibold">{{ $event->action }} • {{ $event->entity }} #{{ $event->entity_id ?? '—' }}</p>
            <p class="text-xs text-slate-500">{{ $event->user?->name ?? 'Unknown' }} • {{ $event->created_at?->format('Y-m-d H:i') }}</p>
            <p class="text-xs text-slate-600">{{ $event->message }}</p>
          </div>
          @if($event->meta)
            <pre class="max-w-md whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-[11px] text-slate-600 dark:bg-slate-900 dark:text-slate-200">{{ json_encode($event->meta, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) }}</pre>
          @endif
        </div>
      @empty
        <div class="px-5 py-6 text-sm text-slate-500">Belum ada audit log.</div>
      @endforelse
    </div>
    <div class="border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800">{{ $events->links() }}</div>
  </div>
</div>
