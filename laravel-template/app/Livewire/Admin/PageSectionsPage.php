<?php

namespace App\Livewire\Admin;

use App\Models\PageSection;
use Illuminate\Validation\Rule;
use Livewire\Component;

abstract class PageSectionsPage extends Component
{
    public string $pageKey = 'home';
    public string $heading = 'Halaman';
    public string $subtitle = '';

    public bool $showForm = false;

    public PageSection $editing;

    public string $dataInput = '';

    public function mount(): void
    {
        $this->editing = $this->blankSection();
        $this->dataInput = '';
    }

    public function startCreate(): void
    {
        $this->editing = $this->blankSection();
        $this->dataInput = '';
        $this->showForm = true;
    }

    public function edit(PageSection $section): void
    {
        $this->editing = $section;
        $this->dataInput = json_encode($section->data ?? [], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
        $this->showForm = true;
    }

    public function save(): void
    {
        $validated = $this->validate($this->rules());

        $parsedData = [];
        if (trim($this->dataInput) !== '') {
            $decoded = json_decode($this->dataInput, true);
            if (json_last_error() !== JSON_ERROR_NONE) {
                $this->addError('dataInput', 'JSON tidak valid.');
                return;
            }
            $parsedData = $decoded;
        }

        $this->editing->fill($validated);
        $this->editing->data = $parsedData;
        $this->editing->save();
        $this->showForm = false;
        $this->editing = $this->blankSection();
        $this->dataInput = '';
    }

    public function delete(PageSection $section): void
    {
        $section->delete();
    }

    public function toggle(PageSection $section): void
    {
        $section->update(['enabled' => !$section->enabled]);
    }

    public function getSectionsProperty()
    {
        return PageSection::where('page_key', $this->pageKey)
            ->orderBy('display_order')
            ->get();
    }

    protected function rules(): array
    {
        return [
            'editing.page_key' => ['required', 'string'],
            'editing.section_type' => ['required', 'string', 'max:100'],
            'editing.title' => ['nullable', 'string', 'max:255'],
            'editing.enabled' => ['boolean'],
            'editing.display_order' => ['required', 'integer', 'min:0'],
            'dataInput' => ['nullable', 'string'],
        ];
    }

    protected function blankSection(): PageSection
    {
        return new PageSection([
            'page_key' => $this->pageKey,
            'section_type' => '',
            'title' => '',
            'enabled' => true,
            'display_order' => 0,
            'data' => [],
        ]);
    }

    public function render()
    {
        return view('livewire.admin.page-sections-page', [
            'sections' => $this->sections,
        ]);
    }
}
