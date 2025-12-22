<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category')->index();
            $table->date('publish_date')->index();
            $table->text('excerpt');
            $table->longText('content');
            $table->json('tags')->nullable();
            $table->string('thumbnail_url')->nullable();
            $table->string('author')->default('Ergrow Team');

            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->string('canonical_url')->nullable();

            $table->enum('status', ['draft', 'scheduled', 'published'])->default('draft')->index();
            $table->dateTime('scheduled_for')->nullable()->index();
            $table->dateTime('published_at')->nullable()->index();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};

