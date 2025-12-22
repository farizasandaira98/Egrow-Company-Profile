<?php

namespace App\Livewire\Admin;

use App\Models\Lead;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Validation\Rule;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Kontak & Leads',
    'subtitle' => 'Inbox status, assign, catatan internal dengan polling ringan.',
])]
class LeadsPage extends Component
{
    use WithPagination;

    public string $search = '';
    public string $status = 'all';
    public int $perPage = 10;

    public ?Lead $selectedLead = null;

    protected $queryString = [
        'search' => ['except' => ''],
        'status' => ['except' => 'all'],
    ];

    public function updated($name): void
    {
        if (str_starts_with($name, 'search') || str_starts_with($name, 'status')) {
            $this->resetPage();
        }
    }

    public function showLead(Lead $lead): void
    {
        $this->selectedLead = $lead;
        if (!$lead->read_at) {
            $lead->update(['read_at' => now()]);
        }
    }

    public function closeLead(): void
    {
        $this->selectedLead = null;
    }

    public function setStatus(Lead $lead, string $status): void
    {
        $this->validate([
            'status' => [Rule::in(['baru', 'diproses', 'selesai'])],
        ], [], ['status' => 'status']);

        $lead->update(['status' => $status]);
    }

    public function assignToMe(Lead $lead): void
    {
        $lead->update(['assigned_to_user_id' => auth()->id()]);
    }

    public function updateNotes(): void
    {
        if (!$this->selectedLead) {
            return;
        }
        $this->selectedLead->save();
    }

    public function refreshData(): void
    {
        // wire:poll to refresh counts
    }

    public function getLeadsProperty()
    {
        return $this->query()->paginate($this->perPage);
    }

    protected function query(): Builder
    {
        return Lead::with('assignedTo')
            ->when($this->search !== '', function (Builder $query) {
                $query->where(function (Builder $q) {
                    $q->where('name', 'like', "%{$this->search}%")
                        ->orWhere('email', 'like', "%{$this->search}%")
                        ->orWhere('message', 'like', "%{$this->search}%");
                });
            })
            ->when($this->status !== 'all', fn (Builder $q) => $q->where('status', $this->status))
            ->orderByDesc('created_at');
    }

    public function render()
    {
        return view('livewire.admin.leads-page', [
            'leads' => $this->leads,
        ]);
    }
}
