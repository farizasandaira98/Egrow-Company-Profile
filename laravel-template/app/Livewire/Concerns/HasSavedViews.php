<?php

namespace App\Livewire\Concerns;

use App\Models\SavedView;

trait HasSavedViews
{
    /**
     * Namespace for saved views, e.g. "services".
     */
    protected string $savedViewNamespace = 'default';

    public array $savedViews = [];

    public string $viewName = '';

    public function loadSavedViews(): void
    {
        $userId = auth()->id();
        if (!$userId) {
            $this->savedViews = [];
            return;
        }

        $this->savedViews = SavedView::query()
            ->where('user_id', $userId)
            ->where('namespace', $this->savedViewNamespace)
            ->orderByDesc('updated_at')
            ->get(['id', 'name', 'state'])
            ->toArray();
    }

    protected function saveCurrentView(array $state): void
    {
        $userId = auth()->id();
        if (!$userId) {
            return;
        }

        $name = $this->viewName !== '' ? $this->viewName : 'Default';

        SavedView::updateOrCreate(
            [
                'user_id' => $userId,
                'namespace' => $this->savedViewNamespace,
                'name' => $name,
            ],
            [
                'state' => $state,
            ]
        );

        $this->viewName = '';
        $this->loadSavedViews();
    }

    public function applyView(int $id): void
    {
        $userId = auth()->id();
        if (!$userId) {
            return;
        }

        $view = SavedView::query()
            ->where('user_id', $userId)
            ->where('id', $id)
            ->where('namespace', $this->savedViewNamespace)
            ->first();

        if (!$view) {
            return;
        }

        $this->applySavedViewState($view->state ?? []);
    }

    public function deleteView(int $id): void
    {
        $userId = auth()->id();
        if (!$userId) {
            return;
        }

        SavedView::query()
            ->where('user_id', $userId)
            ->where('id', $id)
            ->where('namespace', $this->savedViewNamespace)
            ->delete();

        $this->loadSavedViews();
    }

    /**
     * Components using this trait must apply state to their filters.
     */
    abstract protected function applySavedViewState(array $state): void;
}
