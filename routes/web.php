<?php

use Illuminate\Support\Facades\Route;

require __DIR__.'/colonies.php';

Route::get('/dashboard', fn () => to_route('admin.colonies.index'))
    ->middleware('auth')
    ->name('dashboard');
