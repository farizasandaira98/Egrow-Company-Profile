<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MediaItem extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'name',
        'path',
        'url',
        'mime_type',
        'size',
        'kind',
    ];

    protected $casts = [
        'size' => 'integer',
    ];
}
