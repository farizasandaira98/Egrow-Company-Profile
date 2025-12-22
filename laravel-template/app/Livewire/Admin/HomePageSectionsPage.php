<?php

namespace App\Livewire\Admin;

use Livewire\Attributes\Layout;

#[Layout('components.admin-layout', [
    'title' => 'Kelola Beranda',
    'subtitle' => 'Page builder ringan: section list, reorder, toggle.',
])]
class HomePageSectionsPage extends PageSectionsPage
{
    public string $pageKey = 'home';
}
