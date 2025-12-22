<?php

namespace App\Livewire\Admin;

use App\Models\Organization;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Klien & Mitra',
    'subtitle' => 'Kelola logo, website, urutan, status.',
])]
class OrganizationsPage extends Component
{
    use WithPagination;

    public string $search = '';
    public string $kind = 'all';
    public string $status = 'all';
    public int $perPage = 10;

    public array $selected = [];

    public bool $showForm = false;

    public Organization $editing;

    protected $queryString = [
        'search' => ['except' => ''],
        'kind' => ['except' => 'all'],
        'status' => ['except' => 'all'],
    ];

    public function mount(): void
    {
        $this->editing = $this->blankOrganization();
    }

    public function updated($name): void
    {
        if (str_starts_with($name, 'search') || str_starts_with($name, 'kind') || str_starts_with($name, 'status')) {
            $this->resetPage();
        }
    }

    public function startCreate(): void
    {
        $this->editing = $this->blankOrganization();
        $this->showForm = true;
    }

    public function edit(Organization $org): void
    {
        $this->editing = $org;
        $this->showForm = true;
    }

    public function save(): void
    {
        $data = $this->validate($this->rules());
        $this->editing->fill($data);
        $this->editing->save();
        $this->showForm = false;
        $this->editing = $this->blankOrganization();
    }

    public function delete(Organization $org): void
    {
        $org->delete();
        $this->selected = array_diff($this->selected, [$org->id]);
    }

    public function bulkActivate(): void
    {
        Organization::whereIn('id', $this->selected)->update(['status' => 'active']);
        $this->selected = [];
    }

    public function bulkDeactivate(): void
    {
        Organization::whereIn('id', $this->selected)->update(['status' => 'inactive']);
        $this->selected = [];
    }

    public function bulkDelete(): void
    {
        Organization::whereIn('id', $this->selected)->delete();
        $this->selected = [];
    }

    public function refreshData(): void
    {
    }

    public function getOrganizationsProperty()
    {
        return $this->query()->paginate($this->perPage);
    }

    protected function query(): Builder
    {
        return Organization::query()
            ->when($this->search !== '', function (Builder $query) {
                $query->where('name', 'like', "%{$this->search}%");
            })
            ->when($this->kind !== 'all', fn (Builder $q) => $q->where('kind', $this->kind))
            ->when($this->status !== 'all', fn (Builder $q) => $q->where('status', $this->status))
            ->orderBy('display_order')
            ->orderBy('name');
    }

    protected function rules(): array
    {
        return [
            'editing.name' => ['required', 'string', 'max:255'],
            'editing.logo_url' => ['nullable', 'string', 'max:255'],
            'editing.website_url' => ['nullable', 'string', 'max:255'],
            'editing.kind' => ['required', Rule::in(['client', 'partner'])],
            'editing.display_order' => ['required', 'integer', 'min:0'],
            'editing.status' => ['required', Rule::in(['inactive', 'active'])],
        ];
    }

    protected function blankOrganization(): Organization
    {
        return new Organization([
            'name' => '',
            'logo_url' => null,
            'website_url' => null,
            'kind' => 'client',
            'display_order' => 0,
            'status' => 'active',
        ]);
    }

    public function render()
    {
        return view('livewire.admin.organizations-page', [
            'organizations' => $this->organizations,
        ]);
    }
}
