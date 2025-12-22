<?php

namespace App\Livewire\Admin;

use App\Models\MediaItem;
use Illuminate\Support\Facades\Storage;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithFileUploads;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Media Library',
    'subtitle' => 'Upload file, grid/list view, copy URL.',
])]
class MediaPage extends Component
{
    use WithPagination;
    use WithFileUploads;

    public $file;
    public string $kind = 'all';
    public int $perPage = 20;

    public function upload(): void
    {
        $data = $this->validate([
            'file' => ['required', 'file', 'max:10240'], // 10MB
        ]);

        $uploaded = $data['file'];
        $path = $uploaded->store('public/media');
        $url = Storage::url($path);

        $mime = $uploaded->getMimeType() ?: 'application/octet-stream';
        $kind = str_starts_with($mime, 'image/') ? 'image' : (str_contains($mime, 'pdf') ? 'pdf' : 'other');

        MediaItem::create([
            'name' => $uploaded->getClientOriginalName(),
            'path' => $path,
            'url' => $url,
            'mime_type' => $mime,
            'size' => $uploaded->getSize(),
            'kind' => $kind,
        ]);

        $this->file = null;
    }

    public function delete(MediaItem $item): void
    {
        Storage::delete($item->path);
        $item->delete();
    }

    public function getItemsProperty()
    {
        return MediaItem::query()
            ->when($this->kind !== 'all', fn ($q) => $q->where('kind', $this->kind))
            ->orderByDesc('created_at')
            ->paginate($this->perPage);
    }

    public function render()
    {
        return view('livewire.admin.media-page', [
            'items' => $this->items,
        ]);
    }
}
