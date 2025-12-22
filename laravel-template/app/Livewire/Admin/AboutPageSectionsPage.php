<?php

namespace App\Livewire\Admin;

use Livewire\Attributes\Layout;

#[Layout('components.admin-layout', [
    'title' => 'Kelola Tentang Kami',
    'subtitle' => 'Section-based editor untuk visi/misi/nilai.',
])]
class AboutPageSectionsPage extends PageSectionsPage
{
    public string $pageKey = 'about';
}
