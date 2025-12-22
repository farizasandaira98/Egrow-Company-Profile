<?php

namespace App\Livewire\Admin;

use App\Livewire\Concerns\HasSavedViews;
use App\Models\Project;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Portofolio',
    'subtitle' => 'Filter kategori/tahun, saved views, bulk publish.',
])]
class ProjectsPage extends Component
{
    use WithPagination;
    use HasSavedViews;

    public string $search = '';
    public string $status = 'all';
    public string $category = 'all';
    public string $year = 'all';
    public int $perPage = 10;
    public string $sortField = 'year';
    public string $sortDirection = 'desc';

    public array $selected = [];

    public bool $showForm = false;

    public Project $editing;

    public string $tagsInput = '';

    protected string $savedViewNamespace = 'projects';

    protected $queryString = [
        'search' => ['except' => ''],
        'status' => ['except' => 'all'],
        'category' => ['except' => 'all'],
        'year' => ['except' => 'all'],
        'sortField' => ['except' => 'year'],
        'sortDirection' => ['except' => 'desc'],
    ];

    public function mount(): void
    {
        $this->editing = $this->blankProject();
        $this->loadSavedViews();
    }

    public function updated($name): void
    {
        if (str_starts_with($name, 'search') || str_starts_with($name, 'status') || str_starts_with($name, 'category') || str_starts_with($name, 'year')) {
            $this->resetPage();
        }
    }

    public function startCreate(): void
    {
        $this->editing = $this->blankProject();
        $this->tagsInput = '';
        $this->showForm = true;
    }

    public function edit(Project $project): void
    {
        $this->editing = $project;
        $this->tagsInput = implode(', ', $project->tags ?? []);
        $this->showForm = true;
    }

    public function save(): void
    {
        $data = $this->validate($this->rules());
        $data['tags'] = $this->parseTags($this->tagsInput);

        if (blank($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        $this->editing->fill($data);
        $this->editing->save();

        $this->showForm = false;
        $this->editing = $this->blankProject();
        $this->tagsInput = '';
    }

    public function delete(Project $project): void
    {
        $project->delete();
        $this->selected = array_diff($this->selected, [$project->id]);
    }

    public function bulkPublish(): void
    {
        Project::whereIn('id', $this->selected)->update(['status' => 'published']);
        $this->selected = [];
    }

    public function bulkDraft(): void
    {
        Project::whereIn('id', $this->selected)->update(['status' => 'draft']);
        $this->selected = [];
    }

    public function bulkDelete(): void
    {
        Project::whereIn('id', $this->selected)->delete();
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
            'year' => $this->year,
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
        $this->year = $state['year'] ?? 'all';
        $this->sortField = $state['sortField'] ?? 'year';
        $this->sortDirection = $state['sortDirection'] ?? 'desc';
        $this->perPage = (int) ($state['perPage'] ?? 10);
        $this->resetPage();
    }

    public function refreshData(): void
    {
    }

    public function getProjectsProperty()
    {
        return $this->query()->paginate($this->perPage);
    }

    protected function query(): Builder
    {
        return Project::query()
            ->when($this->search !== '', function (Builder $query) {
                $query->where(function (Builder $q) {
                    $q->where('title', 'like', "%{$this->search}%")
                        ->orWhere('summary', 'like', "%{$this->search}%");
                });
            })
            ->when($this->status !== 'all', fn (Builder $q) => $q->where('status', $this->status))
            ->when($this->category !== 'all', fn (Builder $q) => $q->where('category', $this->category))
            ->when($this->year !== 'all', fn (Builder $q) => $q->where('year', $this->year))
            ->orderBy($this->sortField, $this->sortDirection);
    }

    protected function rules(): array
    {
        return [
            'editing.title' => ['required', 'string', 'max:255'],
            'editing.slug' => ['nullable', 'string', Rule::unique('projects', 'slug')->ignore($this->editing->id)],
            'editing.category' => ['required', Rule::in(['MEP', 'Reparasi', 'IoT', 'Desain'])],
            'editing.location' => ['required', 'string', 'max:255'],
            'editing.year' => ['required', 'integer', 'min:1900', 'max:' . (date('Y') + 1)],
            'editing.summary' => ['required', 'string'],
            'editing.description' => ['required', 'string'],
            'editing.status' => ['required', Rule::in(['draft', 'published'])],
            'editing.scope' => ['nullable', 'array'],
            'editing.gallery' => ['nullable', 'array'],
        ];
    }

    protected function blankProject(): Project
    {
        return new Project([
            'title' => '',
            'slug' => '',
            'category' => 'MEP',
            'location' => '',
            'year' => (int) date('Y'),
            'summary' => '',
            'description' => '',
            'scope' => [],
            'gallery' => [],
            'tags' => [],
            'status' => 'draft',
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
        return view('livewire.admin.projects-page', [
            'projects' => $this->projects,
        ]);
    }
}
