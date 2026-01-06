<?php

namespace App\Livewire\Admin;

use App\Livewire\Concerns\HasSavedViews;
use App\Models\Post;
use App\Models\PostAutosave;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Artikel / Insight',
    'subtitle' => 'Draft, scheduled, published dengan saved views & autosave.',
])]
class PostsPage extends Component
{
    use WithPagination;
    use HasSavedViews;

    public string $search = '';
    public string $status = 'all';
    public string $category = 'all';
    public int $perPage = 10;
    public string $sortField = 'publish_date';
    public string $sortDirection = 'desc';

    public array $selected = [];

    public bool $showForm = false;

    public ?int $editingId = null;
    public string $title = '';
    public string $slug = '';
    public string $postCategory = 'Insight';
    public string $publish_date = '';
    public string $excerpt = '';
    public string $content = '';
    public ?string $thumbnail_url = null;
    public string $author = 'Ergrow Team';
    public ?string $meta_title = null;
    public ?string $meta_description = null;
    public ?string $canonical_url = null;
    public string $postStatus = 'draft';
    public ?string $scheduled_for = null;
    public ?string $published_at = null;

    public string $tagsInput = '';

    public ?string $lastAutosave = null;

    protected string $savedViewNamespace = 'posts';

    protected $queryString = [
        'search' => ['except' => ''],
        'status' => ['except' => 'all'],
        'category' => ['except' => 'all'],
        'sortField' => ['except' => 'publish_date'],
        'sortDirection' => ['except' => 'desc'],
    ];

    public function mount(): void
    {
        $this->resetForm();
        $this->loadSavedViews();
    }

    public function updated($name): void
    {
        if (str_starts_with($name, 'search') || str_starts_with($name, 'status') || str_starts_with($name, 'category')) {
            $this->resetPage();
        }
    }

    public function startCreate(): void
    {
        $this->resetForm();
        $this->showForm = true;
        $this->lastAutosave = null;
    }

    public function edit(Post $post): void
    {
        $this->editingId = $post->id;
        $this->title = $post->title;
        $this->slug = $post->slug;
        $this->postCategory = $post->category;
        $this->publish_date = $post->publish_date;
        $this->excerpt = $post->excerpt;
        $this->content = $post->content;
        $this->thumbnail_url = $post->thumbnail_url;
        $this->author = $post->author;
        $this->meta_title = $post->meta_title;
        $this->meta_description = $post->meta_description;
        $this->canonical_url = $post->canonical_url;
        $this->postStatus = $post->status;
        $this->scheduled_for = $post->scheduled_for;
        $this->published_at = $post->published_at;
        $this->tagsInput = implode(', ', $post->tags ?? []);
        $this->showForm = true;
        $this->lastAutosave = null;
    }

    public function save(): void
    {
        $data = $this->validate($this->rules());

        $tags = $this->parseTags($this->tagsInput);

        if (blank($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        if ($data['postStatus'] === 'published' && blank($this->published_at)) {
            $this->published_at = now()->toDateTimeString();
        }

        $post = $this->editingId ? Post::find($this->editingId) : new Post();
        
        $post->fill([
            'title' => $data['title'],
            'slug' => $data['slug'],
            'category' => $data['postCategory'],
            'publish_date' => $data['publish_date'],
            'excerpt' => $data['excerpt'],
            'content' => $data['content'],
            'tags' => $tags,
            'thumbnail_url' => $data['thumbnail_url'],
            'author' => $data['author'],
            'meta_title' => $data['meta_title'],
            'meta_description' => $data['meta_description'],
            'canonical_url' => $data['canonical_url'],
            'status' => $data['postStatus'],
            'scheduled_for' => $data['scheduled_for'],
            'published_at' => $this->published_at,
        ]);
        
        $post->save();

        $this->showForm = false;
        $this->resetForm();
    }

    public function delete(Post $post): void
    {
        $post->delete();
        $this->selected = array_diff($this->selected, [$post->id]);
    }

    public function bulkPublish(): void
    {
        Post::whereIn('id', $this->selected)->update([
            'status' => 'published',
            'published_at' => now(),
        ]);
        $this->selected = [];
    }

    public function bulkDraft(): void
    {
        Post::whereIn('id', $this->selected)->update(['status' => 'draft']);
        $this->selected = [];
    }

    public function bulkDelete(): void
    {
        Post::whereIn('id', $this->selected)->delete();
        $this->selected = [];
    }

    public function toggleSort(string $field): void
    {
        if ($this->sortField === $field) {
            $this->sortDirection = $this->sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            $this->sortField = $field;
            $this->sortDirection = 'asc';
        }
    }

    public function saveView(): void
    {
        $this->saveCurrentView([
            'search' => $this->search,
            'status' => $this->status,
            'category' => $this->category,
            'sortField' => $this->sortField,
            'sortDirection' => $this->sortDirection,
            'perPage' => $this->perPage,
        ]);
    }

    protected function applySavedViewState(array $state): void
    {
        $this->search = $state['search'] ?? '';
        $this->status = $state['status'] ?? 'all';
        $this->category = $state['category'] ?? 'all';
        $this->sortField = $state['sortField'] ?? 'publish_date';
        $this->sortDirection = $state['sortDirection'] ?? 'desc';
        $this->perPage = (int) ($state['perPage'] ?? 10);
        $this->resetPage();
    }

    public function autosave(): void
    {
        $userId = auth()->id();
        if (!$userId) {
            return;
        }

        PostAutosave::updateOrCreate(
            [
                'user_id' => $userId,
                'post_id' => $this->editingId,
            ],
            [
                'payload' => [
                    'title' => $this->title,
                    'slug' => $this->slug,
                    'category' => $this->postCategory,
                    'publish_date' => $this->publish_date,
                    'excerpt' => $this->excerpt,
                    'content' => $this->content,
                    'tags' => $this->parseTags($this->tagsInput),
                    'thumbnail_url' => $this->thumbnail_url,
                    'author' => $this->author,
                    'meta_title' => $this->meta_title,
                    'meta_description' => $this->meta_description,
                    'canonical_url' => $this->canonical_url,
                    'status' => $this->postStatus,
                    'scheduled_for' => $this->scheduled_for,
                ],
                'saved_at' => now(),
            ]
        );

        $this->lastAutosave = now()->format('H:i:s');
    }

    public function refreshData(): void
    {
        // wire:poll hook
    }

    public function getPostsProperty()
    {
        return $this->query()->paginate($this->perPage);
    }

    protected function query(): Builder
    {
        return Post::query()
            ->when($this->search !== '', function (Builder $query) {
                $query->where(function (Builder $q) {
                    $q->where('title', 'like', "%{$this->search}%")
                        ->orWhere('excerpt', 'like', "%{$this->search}%");
                });
            })
            ->when($this->status !== 'all', fn (Builder $q) => $q->where('status', $this->status))
            ->when($this->category !== 'all', fn (Builder $q) => $q->where('category', $this->category))
            ->orderBy($this->sortField, $this->sortDirection);
    }

    protected function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'nullable',
                'string',
                Rule::unique('posts', 'slug')->ignore($this->editingId),
            ],
            'postCategory' => ['required', 'string', 'max:100'],
            'publish_date' => ['required', 'date'],
            'excerpt' => ['required', 'string'],
            'content' => ['required', 'string'],
            'thumbnail_url' => ['nullable', 'string', 'max:255'],
            'author' => ['required', 'string', 'max:255'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string'],
            'canonical_url' => ['nullable', 'string', 'max:255'],
            'postStatus' => ['required', Rule::in(['draft', 'scheduled', 'published'])],
            'scheduled_for' => ['nullable', 'date'],
        ];
    }

    protected function resetForm(): void
    {
        $this->editingId = null;
        $this->title = '';
        $this->slug = '';
        $this->postCategory = 'Insight';
        $this->publish_date = now()->toDateString();
        $this->excerpt = '';
        $this->content = '';
        $this->thumbnail_url = null;
        $this->author = 'Ergrow Team';
        $this->meta_title = null;
        $this->meta_description = null;
        $this->canonical_url = null;
        $this->postStatus = 'draft';
        $this->scheduled_for = null;
        $this->published_at = null;
        $this->tagsInput = '';
    }

    protected function blankPost(): Post
    {
        return new Post([
            'title' => '',
            'slug' => '',
            'category' => 'Insight',
            'publish_date' => now()->toDateString(),
            'excerpt' => '',
            'content' => '',
            'tags' => [],
            'thumbnail_url' => null,
            'author' => 'Ergrow Team',
            'meta_title' => null,
            'meta_description' => null,
            'canonical_url' => null,
            'status' => 'draft',
            'scheduled_for' => null,
            'published_at' => null,
        ]);
    }

    protected function parseTags(string $input): array
    {
        return collect(explode(',', $input))
            ->map(fn ($tag) => trim($tag))
            ->filter()
            ->values()
            ->all();
    }

    public function render()
    {
        return view('livewire.admin.posts-page', [
            'posts' => $this->posts,
        ]);
    }
}
