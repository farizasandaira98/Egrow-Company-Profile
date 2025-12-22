<?php

namespace App\Livewire\Admin;

use App\Models\SeoSetting;
use Livewire\Attributes\Layout;
use Livewire\Component;

#[Layout('components.admin-layout', [
    'title' => 'Pengaturan SEO',
    'subtitle' => 'Meta template, canonical base, OG image, sitemap/robots.',
])]
class SeoPage extends Component
{
    public SeoSetting $setting;

    public function mount(): void
    {
        $this->setting = SeoSetting::first() ?? new SeoSetting();
    }

    public function save(): void
    {
        $this->validate([
            'setting.meta_title_template' => ['required', 'string', 'max:255'],
            'setting.meta_description_default' => ['nullable', 'string'],
            'setting.canonical_base_url' => ['nullable', 'string', 'max:255'],
            'setting.og_image_path' => ['nullable', 'string', 'max:255'],
            'setting.sitemap_enabled' => ['boolean'],
            'setting.robots_enabled' => ['boolean'],
        ]);

        $this->setting->save();
    }

    public function render()
    {
        return view('livewire.admin.seo-page');
    }
}
