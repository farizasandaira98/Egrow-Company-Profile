<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'location',
        'year',
        'summary',
        'description',
        'scope',
        'gallery',
        'tags',
        'status',
    ];

    protected $casts = [
        'scope' => 'array',
        'gallery' => 'array',
        'tags' => 'array',
        'year' => 'integer',
    ];
}

