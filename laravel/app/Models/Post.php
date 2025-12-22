<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'publish_date',
        'excerpt',
        'content',
        'tags',
        'thumbnail_url',
        'author',
        'meta_title',
        'meta_description',
        'canonical_url',
        'status',
        'scheduled_for',
        'published_at',
    ];

    protected $casts = [
        'publish_date' => 'date',
        'scheduled_for' => 'datetime',
        'published_at' => 'datetime',
        'tags' => 'array',
    ];
}

