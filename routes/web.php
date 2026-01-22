
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PagesController;
use Inertia\Inertia;

// SPA Route that loads the app view
Route::get('/', [PagesController::class, 'home'])->name('home');
Route::get('/articles', [PagesController::class, 'articles'])->name('articles');
Route::get('/contact-us', [PagesController::class, 'contactUs'])->name('contactUs');
Route::get('/partnerships', [PagesController::class, 'partnerships'])->name('partnerships');
Route::get('/articlespage', function () {
    return Inertia::render('ArticlesPage');
});