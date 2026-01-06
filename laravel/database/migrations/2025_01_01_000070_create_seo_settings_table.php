<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('seo_settings', function (Blueprint $table) {
            $table->id();
            $table->string('meta_title_template')->default('{{title}} | Ergrow Technology Solutions');
            $table->text('meta_description_default')->nullable();
            $table->string('canonical_base_url')->nullable();
            $table->string('og_image_path')->nullable();
            $table->boolean('sitemap_enabled')->default(true);
            $table->boolean('robots_enabled')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('seo_settings');
    }
};

