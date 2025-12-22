<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Organization extends Model
{
    protected $fillable = [
        'name',
        'logo_url',
        'website_url',
        'kind',
        'display_order',
        'status',
    ];
}

