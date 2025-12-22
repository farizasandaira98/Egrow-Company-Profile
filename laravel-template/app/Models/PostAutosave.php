<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PostAutosave extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'user_id',
        'post_id',
        'payload',
        'saved_at',
    ];

    protected $casts = [
        'payload' => 'array',
        'saved_at' => 'datetime',
    ];
}
