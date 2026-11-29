<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'home')->name('home');

// Keep legacy public URLs useful while the official landing page uses sections.
Route::redirect('/about', '/#about')->name('about');
Route::redirect('/features', '/#features')->name('features');
Route::redirect('/contact', '/#contact')->name('contact');
