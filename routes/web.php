<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $listPengurus = App\Models\ListPengurus::orderBy('divisi')->get();

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'listPengurus' => $listPengurus,
    ]);
})->name('Welcome');

Route::get('/sebuah-page', function () {
    return Inertia::render('SebuahPage');

})->name('sebuah-page');

// Public Blog Routes
Route::get('/blog', [App\Http\Controllers\PostController::class, 'blogIndex'])->name('blog.index');
Route::get('/blog/{slug}', [App\Http\Controllers\PostController::class, 'blogShow'])->name('blog.show');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'admin'])->group(function () {
    Route::get('/admin/dashboard', function () {
        return Inertia::render('Admin/Dashboard');
    })->name('admin.dashboard');

    Route::resource('admin/posts', App\Http\Controllers\PostController::class)
        ->only(['index', 'create', 'store', 'edit', 'update', 'destroy'])
        ->names('admin.posts');

    Route::resource('admin/activities', App\Http\Controllers\ActivityController::class)
        ->names('admin.activities');

    Route::resource('admin/list-pengurus', App\Http\Controllers\ListPengurusController::class)
        ->names('admin.list-pengurus');

    Route::post('admin/posts/import-docx', [App\Http\Controllers\PostController::class, 'importDocx'])->name('admin.posts.import-docx');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
