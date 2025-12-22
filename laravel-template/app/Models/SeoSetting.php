<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SeoSetting extends Model
{
    protected $fillable = [
        'meta_title_template',
        'meta_description_default',
        'canonical_base_url',
        'og_image_path',
        'sitemap_enabled',
        'robots_enabled',
    ];

    protected $casts = [
        'sitemap_enabled' => 'boolean',
        'robots_enabled' => 'boolean',
    ];
}
