<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\OrganizationController;
use App\Http\Controllers\InsightController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;

// Public Routes - All connected to database
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/tentang-kami', fn () => view('site.about'))->name('about');
Route::get('/layanan', [ServiceController::class, 'index'])->name('services');
Route::get('/portofolio', [PortfolioController::class, 'index'])->name('portfolio');
Route::get('/klien-mitra', [OrganizationController::class, 'index'])->name('organizations');
Route::get('/insight', [InsightController::class, 'index'])->name('insight');
Route::get('/insight/{slug}', [InsightController::class, 'show'])->name('insight.show');
Route::get('/kontak', [ContactController::class, 'index'])->name('contact');
Route::post('/kontak', [ContactController::class, 'store'])->name('contact.store');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

require __DIR__.'/admin.php';
