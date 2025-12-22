<div class="space-y-5" wire:poll.30s="refreshData">
  <div class="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Cari judul atau excerpt..."
        class="w-full max-w-sm rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
        wire:model.debounce.400ms="search"
      >

      <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="status">
        <option value="all">Status: semua</option>
        <option value="draft">Draft</option>
        <option value="scheduled">Scheduled</option>
        <option value="published">Published</option>
      </select>

      <input
        type="text"
        placeholder="Kategori"
        class="w-40 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900"
        wire:model="category"
      >

      <select class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model="perPage">
        <option value="10">10 / halaman</option>
        <option value="20">20 / halaman</option>
        <option value="50">50 / halaman</option>
      </select>

      <div class="flex flex-wrap gap-2">
        <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="startCreate">Tambah Artikel</button>
        <div class="flex items-center gap-2">
          <input type="text" placeholder="Nama saved view" class="w-44 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="viewName">
          <button type="button" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" wire:click="saveView">Save View</button>
        </div>
      </div>
    </div>

    @if(!empty($savedViews))
      <div class="flex flex-wrap gap-2">
        @foreach($savedViews as $view)
          <button type="button" class="group flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold shadow-sm transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-400 dark:hover:text-indigo-300" wire:click="applyView({{ $view['id'] }})">
            <span>{{ $view['name'] }}</span>
            <span class="text-slate-400 transition group-hover:text-rose-500" wire:click.stop="deleteView({{ $view['id'] }})">✕</span>
          </button>
        @endforeach
      </div>
    @endif
  </div>

  <div class="rounded-3xl border border-slate-200 bg-white/70 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3 text-sm font-semibold dark:border-slate-800">
      <div class="flex items-center gap-2">
        <button class="text-slate-500 hover:text-slate-700" wire:click="toggleSort('publish_date')">Publish Date</button>
        <button class="text-slate-500 hover:text-slate-700" wire:click="toggleSort('title')">Judul</button>
        <button class="text-slate-500 hover:text-slate-700" wire:click="toggleSort('status')">Status</button>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" wire:click="bulkDraft" @disabled="empty($selected)">Bulk Draft</button>
        <button type="button" class="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" wire:click="bulkPublish" @disabled="empty($selected)">Bulk Publish</button>
        <button type="button" class="rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200" wire:click="bulkDelete" @disabled="empty($selected)">Bulk Delete</button>
      </div>
    </div>

    <div class="divide-y divide-slate-200 text-sm dark:divide-slate-800">
      @forelse($posts as $post)
        <div class="flex flex-col gap-2 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex items-start gap-3">
            <input type="checkbox" wire:model="selected" value="{{ $post->id }}" class="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600">
            <div>
              <p class="font-semibold">{{ $post->title }}</p>
              <p class="text-xs text-slate-500">{{ $post->category }} • {{ $post->status }} • {{ $post->publish_date?->format('Y-m-d') }}</p>
              <p class="mt-1 text-xs text-slate-500 line-clamp-2">{{ $post->excerpt }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="edit({{ $post->id }})">Edit</button>
            <button type="button" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 shadow-sm transition hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200" wire:click="delete({{ $post->id }})">Hapus</button>
          </div>
        </div>
      @empty
        <div class="px-5 py-6 text-sm text-slate-500">Belum ada artikel.</div>
      @endforelse
    </div>

    <div class="border-t border-slate-200 px-5 py-3 text-sm dark:border-slate-800">{{ $posts->links() }}</div>
  </div>

  @if($showForm)
    <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
      <div class="flex items-center justify-between">
        <p class="text-sm font-semibold">{{ $editing->exists ? 'Edit Artikel' : 'Tambah Artikel' }}</p>
        <div class="flex items-center gap-3 text-xs text-slate-500">
          @if($lastAutosave)
            <span>Autosave: {{ $lastAutosave }}</span>
          @endif
          <button type="button" class="rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900" wire:click="autosave">Autosave</button>
          <button type="button" class="text-sm text-slate-500 hover:text-slate-700" wire:click="$set('showForm', false)">✕</button>
        </div>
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
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.category">
          @error('editing.category')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Tanggal Publish</label>
          <input type="date" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.publish_date">
          @error('editing.publish_date')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Status</label>
          <select class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.status">
            <option value="draft">Draft</option>
            <option value="scheduled">Scheduled</option>
            <option value="published">Published</option>
          </select>
          @error('editing.status')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Scheduled For (opsional)</label>
          <input type="datetime-local" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.scheduled_for">
          @error('editing.scheduled_for')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Thumbnail URL</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.thumbnail_url">
          @error('editing.thumbnail_url')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Author</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.author">
          @error('editing.author')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="md:col-span-2 space-y-2">
          <label class="text-xs font-semibold">Excerpt</label>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="3" wire:model.defer="editing.excerpt"></textarea>
          @error('editing.excerpt')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="md:col-span-2 space-y-2">
          <label class="text-xs font-semibold">Konten</label>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="6" wire:model.defer="editing.content"></textarea>
          @error('editing.content')<p class="text-xs text-rose-500">{{ $message }}</p>@enderror
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Tags (pisah koma)</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="tagsInput">
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Meta Title</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.meta_title">
        </div>

        <div class="md:col-span-2 space-y-2">
          <label class="text-xs font-semibold">Meta Description</label>
          <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="3" wire:model.defer="editing.meta_description"></textarea>
        </div>

        <div class="space-y-2">
          <label class="text-xs font-semibold">Canonical URL</label>
          <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="editing.canonical_url">
        </div>
      </div>

      <div class="mt-4 flex items-center gap-2">
        <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="save">Simpan</button>
        <button type="button" class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800" wire:click="$set('showForm', false)">Batal</button>
      </div>
    </div>
  @endif
</div>
