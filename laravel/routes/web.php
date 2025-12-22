<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('site.home');
})->name('home');

Route::get('/tentang-kami', fn () => view('site.about'))->name('about');
Route::get('/layanan', fn () => view('site.services'))->name('services');
Route::get('/portofolio', fn () => view('site.portfolio'))->name('portfolio');
Route::get('/klien-mitra', fn () => view('site.organizations'))->name('organizations');
Route::get('/insight', fn () => view('site.insight'))->name('insight');
Route::get('/kontak', fn () => view('site.contact'))->name('contact');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

require __DIR__.'/admin.php';
