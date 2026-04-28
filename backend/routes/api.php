<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\PlayerController;
use App\Http\Controllers\PublicController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public Routes
Route::get('/news', [PublicController::class, 'getNews']);
Route::get('/matches', [PublicController::class, 'getMatches']);
Route::get('/players', [PublicController::class, 'getPlayers']);
Route::get('/home-data', [PublicController::class, 'getHomeData']);

// Auth Routes
Route::post('/admin/login', [AuthController::class, 'adminLogin']);
Route::post('/player/login', [AuthController::class, 'playerLogin']);
Route::post('/player/register', [AuthController::class, 'playerRegister']);

// Protected Admin Routes
Route::middleware(['auth:sanctum'])->prefix('admin')->group(function () {
    Route::get('/stats', [AdminController::class, 'getStats']);
    Route::get('/players', [AdminController::class, 'getAllPlayers']);
    Route::post('/create-player', [AdminController::class, 'createPlayer']);
    Route::post('/update-player/{id}', [AdminController::class, 'updatePlayer']);
    Route::post('/approve-player/{id}', [AdminController::class, 'approvePlayer']);
    Route::delete('/delete-player/{id}', [AdminController::class, 'deletePlayer']);
    Route::post('/create-match', [AdminController::class, 'createMatch']);
    Route::post('/update-match/{id}', [AdminController::class, 'updateMatch']);
    Route::put('/update-score/{matchId}', [AdminController::class, 'updateScore']);
    Route::get('/news', [AdminController::class, 'getAllNews']);
    Route::post('/create-news', [AdminController::class, 'createNews']);
    Route::post('/update-news/{id}', [AdminController::class, 'updateNews']);
    Route::delete('/delete-news/{id}', [AdminController::class, 'deleteNews']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

// Protected Player Routes
Route::middleware(['auth:sanctum'])->prefix('player')->group(function () {
    Route::get('/profile', [PlayerController::class, 'getProfile']);
    Route::post('/update-profile', [PlayerController::class, 'updateProfile']);
    Route::get('/stats', [PlayerController::class, 'getStats']);
    Route::get('/assignments', [PlayerController::class, 'getAssignments']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
