<div class="space-y-5">
  <div class="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
    <div class="grid gap-4 md:grid-cols-2">
      <div class="space-y-2">
        <label class="text-xs font-semibold">Meta Title Template</label>
        <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="setting.meta_title_template">
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold">Canonical Base URL</label>
        <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="setting.canonical_base_url">
      </div>
      <div class="md:col-span-2 space-y-2">
        <label class="text-xs font-semibold">Default Meta Description</label>
        <textarea class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" rows="3" wire:model.defer="setting.meta_description_default"></textarea>
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold">OG Image Path</label>
        <input type="text" class="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900" wire:model.defer="setting.og_image_path">
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold">Sitemap Enabled</label>
        <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-indigo-600" wire:model.defer="setting.sitemap_enabled">
      </div>
      <div class="space-y-2">
        <label class="text-xs font-semibold">Robots Enabled</label>
        <input type="checkbox" class="h-4 w-4 rounded border-slate-300 text-indigo-600" wire:model.defer="setting.robots_enabled">
      </div>
    </div>
    <div class="mt-4 flex items-center gap-2">
      <button type="button" class="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700" wire:click="save">Simpan</button>
    </div>
  </div>
</div>
