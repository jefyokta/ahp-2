<?php

use App\Http\Controllers\HealthWorkerController;
use App\Http\Controllers\ProfileController;
use App\Models\HealthWorker;
use App\Models\Priority;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', ['priorities' => Priority::all()]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {

    Route::get("/rank", function () {
        return Inertia::render("Rank", ['workers' => HealthWorker::all(), 'priorities' => Priority::all()]);
    })->name('rank');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/workers', [HealthWorkerController::class, 'index'])->name('health-workers.index');
    Route::get('/workers/create', [HealthWorkerController::class, 'create'])->name('health-workers.create');
    Route::post("/workers", [HealthWorkerController::class, 'store'])->name('health-workers.store');
    Route::delete("/workers/{health_worker}", [HealthWorkerController::class, 'destroy'])->name('health-workers.destroy');
});



require __DIR__ . '/auth.php';
