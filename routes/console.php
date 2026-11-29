<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('tasmee:about', function () {
    $this->comment('Tasmee — Quranic learning and institution management.');
})->purpose('Display information about the Tasmee platform');
