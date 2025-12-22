<div class="space-y-5">
  <div class="flex flex-wrap items-center gap-3 rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <input type="text" placeholder="Cari nama/email" class="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.debounce.400ms="search">
    <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="role">
      <option value="all">Semua role</option>
      <option value="super_admin">Super Admin</option>
      <option value="editor">Editor</option>
    </select>
    <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="status">
      <option value="all">Semua status</option>
      <option value="active">Active</option>
      <option value="disabled">Disabled</option>
    </select>
    <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="perPage">
      <option value="10">10 / halaman</option>
      <option value="20">20 / halaman</option>
    </select>
    <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="startCreate">Tambah User</button>
  </div>

  <div class="rounded-3xl border border-slate-200 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="divide-y divide-slate-200 text-sm dark:divide-slate-800">
      @forelse($users as $user)
        <div class="flex flex-col gap-2 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p class="font-semibold">{{ $user->name }} <span class="text-xs text-slate-500">{{ $user->email }}</span></p>
            <p class="text-xs text-slate-500">{{ $user->role }} • {{ $user->status }}</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="edit({{ $user->id }})">Edit</button>
            <button type="button" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200" wire:click="delete({{ $user->id }})">Hapus</button>
          </div>
        </div>
      @empty
        <div class="px-5 py-6 text-sm text-slate-500">Belum ada user.</div>
      @endforelse
    </div>
    <div class="border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800">{{ $users->links() }}</div>
  </div>

  @if($showForm)
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold">{{ $editing->exists ? 'Edit User' : 'Tambah User' }}</p>
        <button type="button" class="text-sm text-slate-500 hover:text-slate-700" wire:click="$set('showForm', false)">✕</button>
      </div>

      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div class="space-y-2">
          <label class="text-xs font-semibold">Nama</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.name">
          @error('editing.name')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Email</label>
          <input type="email" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.email">
          @error('editing.email')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Role</label>
          <select class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.role">
            <option value="super_admin">Super Admin</option>
            <option value="editor">Editor</option>
          </select>
          @error('editing.role')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Status</label>
          <select class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.status">
            <option value="active">Active</option>
            <option value="disabled">Disabled</option>
          </select>
        </div>
        <div class="space-y-2">
          <label class="text-xs font-semibold">Password {{ $editing->exists ? '(kosongkan jika tidak diubah)' : '' }}</label>
          <input type="password" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="password">
          @error('password')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>
      </div>

      <div class="mt-4 flex items-center gap-2">
        <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="save">Simpan</button>
        <button type="button" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" wire:click="$set('showForm', false)">Batal</button>
      </div>
    </div>
  @endif
</div>
