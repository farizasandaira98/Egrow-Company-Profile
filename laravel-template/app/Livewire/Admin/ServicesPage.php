<?php

namespace App\Livewire\Admin;

use App\Livewire\Concerns\HasSavedViews;
use App\Models\Service;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Layanan',
    'subtitle' => 'Kelola layanan: draft/publish, urutan tampil, dan kategori.',
])]
class ServicesPage extends Component
{
    use WithPagination;
    use HasSavedViews;

    public string $search = '';
    public string $status = 'all';
    public string $category = 'all';
    public int $perPage = 10;
    public string $sortField = 'created_at';
    public string $sortDirection = 'desc';

    public array $selected = [];

    public bool $showForm = false;

    public Service $editing;

    protected string $savedViewNamespace = 'services';

    protected $queryString = [
        'search' => ['except' => ''],
        'status' => ['except' => 'all'],
        'category' => ['except' => 'all'],
        'sortField' => ['except' => 'created_at'],
        'sortDirection' => ['except' => 'desc'],
    ];

    public function mount(): void
    {
        $this->editing = $this->blankService();
        $this->loadSavedViews();
    }

    public function updatedSearch(): void
    {
        $this->resetPage();
    }

    public function updatedStatus(): void
    {
        $this->resetPage();
    }

    public function updatedCategory(): void
    {
        $this->resetPage();
    }

    public function updatedPerPage(): void
    {
        $this->resetPage();
    }

    public function startCreate(): void
    {
        $this->editing = $this->blankService();
        $this->showForm = true;
    }

    public function edit(Service $service): void
    {
        $this->editing = $service;
        $this->showForm = true;
    }

    public function save(): void
    {
        $data = $this->validate($this->rules());

        if (blank($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        $this->editing->fill($data);
        $this->editing->save();

        $this->showForm = false;
        $this->editing = $this->blankService();
    }

    public function delete(Service $service): void
    {
        $service->delete();
        $this->selected = array_diff($this->selected, [$service->id]);
    }

    public function bulkPublish(): void
    {
        Service::whereIn('id', $this->selected)->update(['status' => 'published']);
        $this->selected = [];
    }

    public function bulkDraft(): void
    {
        Service::whereIn('id', $this->selected)->update(['status' => 'draft']);
        $this->selected = [];
    }

    public function bulkDelete(): void
    {
        Service::whereIn('id', $this->selected)->delete();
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
        $this->sortField = $state['sortField'] ?? 'created_at';
        $this->sortDirection = $state['sortDirection'] ?? 'desc';
        $this->perPage = (int) ($state['perPage'] ?? 10);
        $this->resetPage();
    }

    public function refreshData(): void
    {
        // Used by wire:poll to fetch fresh data periodically.
    }

    public function getServicesProperty()
    {
        return $this->query()->paginate($this->perPage);
    }

    protected function query(): Builder
    {
        return Service::query()
            ->when($this->search !== '', function (Builder $query) {
                $query->where(function (Builder $q) {
                    $q->where('title', 'like', "%{$this->search}%")
                        ->orWhere('summary', 'like', "%{$this->search}%");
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
                Rule::unique('services', 'slug')->ignore($this->editing->id),
            ],
            'editing.category' => ['required', Rule::in(['MEP', 'Reparasi', 'IoT', 'Desain'])],
            'editing.summary' => ['required', 'string'],
            'editing.description' => ['required', 'string'],
            'editing.icon' => ['nullable', 'string', 'max:255'],
            'editing.status' => ['required', Rule::in(['draft', 'published'])],
            'editing.display_order' => ['required', 'integer', 'min:0'],
        ];
    }

    protected function blankService(): Service
    {
        return new Service([
            'title' => '',
            'slug' => '',
            'category' => 'MEP',
            'summary' => '',
            'description' => '',
            'icon' => null,
            'status' => 'draft',
            'display_order' => 0,
        ]);
    }

    public function render()
    {
        return view('livewire.admin.services-page', [
            'services' => $this->services,
        ]);
    }
}
