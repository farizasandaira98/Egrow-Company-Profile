<div class="space-y-5" wire:poll.30s="refreshData">
  <div class="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari judul atau ringkasan..."
        class="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
        wire:model.debounce.400ms="search"
      >

      <select
        class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
        wire:model="status"
      >
        <option value="all">Status: semua</option>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </select>

      <select
        class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
        wire:model="category"
      >
        <option value="all">Kategori: semua</option>
        <option value="MEP">MEP</option>
        <option value="Reparasi">Reparasi</option>
        <option value="IoT">IoT</option>
        <option value="Desain">Desain</option>
      </select>

      <select
        class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
        wire:model="perPage"
      >
        <option value="10">10 / halaman</option>
        <option value="20">20 / halaman</option>
        <option value="50">50 / halaman</option>
      </select>

      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          wire:click="startCreate"
        >
          Tambah Layanan
        </button>

        <div class="flex items-center gap-2">
          <input
            type="text"
            placeholder="Nama saved view"
            class="w-44 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
            wire:model.defer="viewName"
          >
          <button
            type="button"
            class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
            wire:click="saveView"
          >
            Save View
          </button>
        </div>
      </div>
    </div>

    @if(!empty($savedViews))
      <div class="flex flex-wrap gap-2">
        @foreach($savedViews as $view)
          <button
            type="button"
            class="group flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold shadow-sm transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
            wire:click="applyView({{ $view['id'] }})"
          >
            <span>{{ $view['name'] }}</span>
            <span
              class="text-slate-400 transition group-hover:text-rose-500"
              wire:click.stop="deleteView({{ $view['id'] }})"
            >✕</span>
          </button>
        @endforeach
      </div>
    @endif
  </div>

  <div class="rounded-3xl border border-slate-200 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3 text-sm font-semibold dark:border-slate-800">
      <div class="flex items-center gap-2">
        <button class="text-slate-500 hover:text-slate-700" wire:click="toggleSort('title')">Judul</button>
        <button class="text-slate-500 hover:text-slate-700" wire:click="toggleSort('display_order')">Urutan</button>
        <button class="text-slate-500 hover:text-slate-700" wire:click="toggleSort('status')">Status</button>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
          wire:click="bulkDraft"
          @disabled="empty($selected)"
        >
          Bulk Draft
        </button>
        <button
          type="button"
          class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
          wire:click="bulkPublish"
          @disabled="empty($selected)"
        >
          Bulk Publish
        </button>
        <button
          type="button"
          class="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
          wire:click="bulkDelete"
          @disabled="empty($selected)"
        >
          Bulk Delete
        </button>
      </div>
    </div>

    <div class="divide-y divide-slate-200 text-sm dark:divide-slate-800">
      @forelse($services as $service)
        <div class="flex flex-col gap-2 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex items-start gap-3">
            <input type="checkbox" wire:model="selected" value="{{ $service->id }}" class="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600">
            <div>
              <p class="font-semibold">{{ $service->title }}</p>
              <p class="text-xs text-slate-500">{{ $service->category }} • {{ $service->status }} • urutan {{ $service->display_order }}</p>
              <p class="mt-1 text-xs text-slate-500 line-clamp-2">{{ $service->summary }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900"
              wire:click="edit({{ $service->id }})"
            >
              Edit
            </button>
            <button
              type="button"
              class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200"
              wire:click="delete({{ $service->id }})"
            >
              Hapus
            </button>
          </div>
        </div>
      @empty
        <div class="px-5 py-6 text-sm text-slate-500">Belum ada layanan.</div>
      @endforelse
    </div>

    <div class="border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800">
      {{ $services->links() }}
    </div>
  </div>

  @if($showForm)
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold">{{ $editing->exists ? 'Edit Layanan' : 'Tambah Layanan' }}</p>
        <button
          type="button"
          class="text-sm text-slate-500 hover:text-slate-700"
          wire:click="$set('showForm', false)"
        >✕</button>
      </div>

      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div class="space-y-2">
          <label class="text-xs font-semibold">Judul</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.title">
          @error('editing.title')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Slug</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.slug">
          @error('editing.slug')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Kategori</label>
          <select class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.category">
            <option value="MEP">MEP</option>
            <option value="Reparasi">Reparasi</option>
            <option value="IoT">IoT</option>
            <option value="Desain">Desain</option>
          </select>
          @error('editing.category')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Status</label>
          <select class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.status">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          @error('editing.status')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="md:col-span-2 space-y-2">
          <label class="text-xs font-semibold">Ringkasan</label>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="3" wire:model.defer="editing.summary"></textarea>
          @error('editing.summary')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="md:col-span-2 space-y-2">
          <label class="text-xs font-semibold">Deskripsi</label>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="5" wire:model.defer="editing.description"></textarea>
          @error('editing.description')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Icon (opsional)</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.icon">
          @error('editing.icon')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Urutan tampil</label>
          <input type="number" min="0" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.display_order">
          @error('editing.display_order')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>
      </div>

      <div class="mt-4 flex items-center gap-2">
        <button
          type="button"
          class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          wire:click="save"
        >
          Simpan
        </button>
        <button
          type="button"
          class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800"
          wire:click="$set('showForm', false)"
        >
          Batal
        </button>
      </div>
    </div>
  @endif
</div>
