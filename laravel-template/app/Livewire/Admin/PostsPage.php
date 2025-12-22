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

    public Post $editing;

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
        $this->editing = $this->blankPost();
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
        $this->editing = $this->blankPost();
        $this->tagsInput = '';
        $this->showForm = true;
        $this->lastAutosave = null;
    }

    public function edit(Post $post): void
    {
        $this->editing = $post;
        $this->tagsInput = implode(', ', $post->tags ?? []);
        $this->showForm = true;
        $this->lastAutosave = null;
    }

    public function save(): void
    {
        $data = $this->validate($this->rules());

        $data['tags'] = $this->parseTags($this->tagsInput);

        if (blank($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        if ($data['status'] === 'published' && blank($data['published_at'])) {
            $data['published_at'] = now();
        }

        $this->editing->fill($data);
        $this->editing->save();

        $this->showForm = false;
        $this->editing = $this->blankPost();
        $this->tagsInput = '';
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
                'post_id' => $this->editing->id,
            ],
            [
                'payload' => [
                    'title' => $this->editing->title,
                    'slug' => $this->editing->slug,
                    'category' => $this->editing->category,
                    'publish_date' => $this->editing->publish_date,
                    'excerpt' => $this->editing->excerpt,
                    'content' => $this->editing->content,
                    'tags' => $this->parseTags($this->tagsInput),
                    'thumbnail_url' => $this->editing->thumbnail_url,
                    'author' => $this->editing->author,
                    'meta_title' => $this->editing->meta_title,
                    'meta_description' => $this->editing->meta_description,
                    'canonical_url' => $this->editing->canonical_url,
                    'status' => $this->editing->status,
                    'scheduled_for' => $this->editing->scheduled_for,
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
            'editing.title' => ['required', 'string', 'max:255'],
            'editing.slug' => [
                'nullable',
                'string',
                Rule::unique('posts', 'slug')->ignore($this->editing->id),
            ],
            'editing.category' => ['required', 'string', 'max:100'],
            'editing.publish_date' => ['required', 'date'],
            'editing.excerpt' => ['required', 'string'],
            'editing.content' => ['required', 'string'],
            'editing.thumbnail_url' => ['nullable', 'string', 'max:255'],
            'editing.author' => ['required', 'string', 'max:255'],
            'editing.meta_title' => ['nullable', 'string', 'max:255'],
            'editing.meta_description' => ['nullable', 'string'],
            'editing.canonical_url' => ['nullable', 'string', 'max:255'],
            'editing.status' => ['required', Rule::in(['draft', 'scheduled', 'published'])],
            'editing.scheduled_for' => ['nullable', 'date'],
            'editing.published_at' => ['nullable', 'date'],
        ];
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
