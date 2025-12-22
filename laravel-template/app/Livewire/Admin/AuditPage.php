<?php

namespace App\Livewire\Admin;

use App\Models\AuditEvent;
use Livewire\Attributes\Layout;
use Livewire\Component;
use Livewire\WithPagination;

#[Layout('components.admin-layout', [
    'title' => 'Audit Log',
    'subtitle' => 'Filter user, entity, action, date range.',
])]
class AuditPage extends Component
{
    use WithPagination;

    public string $search = '';
    public string $action = 'all';
    public string $entity = '';
    public ?string $dateFrom = null;
    public ?string $dateTo = null;
    public int $perPage = 20;

    protected $queryString = [
        'search' => ['except' => ''],
        'action' => ['except' => 'all'],
        'entity' => ['except' => ''],
    ];

    public function updated($name): void
    {
        if (in_array($name, ['search', 'action', 'entity', 'dateFrom', 'dateTo'], true)) {
            $this->resetPage();
        }
    }

    public function getEventsProperty()
    {
        return AuditEvent::with('user')
            ->when($this->search !== '', function ($q) {
                $q->where(function ($qq) {
                    $qq->where('message', 'like', "%{$this->search}%")
                        ->orWhere('entity', 'like', "%{$this->search}%");
                });
            })
            ->when($this->action !== 'all', fn ($q) => $q->where('action', $this->action))
            ->when($this->entity !== '', fn ($q) => $q->where('entity', $this->entity))
            ->when($this->dateFrom, fn ($q) => $q->whereDate('created_at', '>=', $this->dateFrom))
            ->when($this->dateTo, fn ($q) => $q->whereDate('created_at', '<=', $this->dateTo))
            ->orderByDesc('created_at')
            ->paginate($this->perPage);
    }

    public function render()
    {
        return view('livewire.admin.audit-page', [
            'events' => $this->events,
        ]);
    }
}
