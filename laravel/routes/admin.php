<?php

use App\Livewire\Admin\AboutPageSectionsPage;
use App\Livewire\Admin\AuditPage;
use App\Livewire\Admin\HomePageSectionsPage;
use App\Livewire\Admin\LeadsPage;
use App\Livewire\Admin\MediaPage;
use App\Livewire\Admin\OrganizationsPage;
use App\Livewire\Admin\PostsPage;
use App\Livewire\Admin\ProjectsPage;
use App\Livewire\Admin\SeoPage;
use App\Livewire\Admin\ServicesPage;
use App\Livewire\Admin\UsersPage;

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Admin Routes (placeholder)
|--------------------------------------------------------------------------
|
| Gunakan middleware:
| - admin: wajib login + status active
| - admin.role: role-based access (super_admin/editor)
|
| Untuk stack interaktif: map ke Livewire component/page.
|
*/

Route::get('/admin/login', fn () => redirect()->route('login'))->name('admin.login');

Route::prefix('admin')->middleware(['admin'])->group(function () {
    Route::get('/', fn () => redirect('/admin/dashboard'));

        Route::get('/dashboard', fn () => view('admin.dashboard'))
            ->name('admin.dashboard');

    // Editor: posts + portfolio
    Route::middleware(['admin.role:super_admin,editor'])->group(function () {
        Route::get('/artikel', PostsPage::class)->name('admin.posts');
        Route::get('/portofolio', ProjectsPage::class)->name('admin.projects');
    });

    // Super admin only
    Route::middleware(['admin.role:super_admin'])->group(function () {
        Route::get('/beranda', HomePageSectionsPage::class)->name('admin.home');
        Route::get('/tentang-kami', AboutPageSectionsPage::class)->name('admin.about');
        Route::get('/layanan', ServicesPage::class)->name('admin.services');
        Route::get('/klien-mitra', OrganizationsPage::class)->name('admin.organizations');
        Route::get('/leads', LeadsPage::class)->name('admin.leads');
        Route::get('/seo', SeoPage::class)->name('admin.seo');
        Route::get('/users', UsersPage::class)->name('admin.users');
        Route::get('/media', MediaPage::class)->name('admin.media');
        Route::get('/audit', AuditPage::class)->name('admin.audit');
    });
});
