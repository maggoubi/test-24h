<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ApiController;

Route::get('/stats', [ApiController::class, 'stats']);
Route::get('/trainers', [ApiController::class, 'trainers']);
Route::get('/admins', [ApiController::class, 'admins']);
