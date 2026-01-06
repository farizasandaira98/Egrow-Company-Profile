<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\View\View;

class InsightController extends Controller
{
    public function index(Request $request): View
    {
        $category = $request->get('category', 'all');
        
        $query = Post::where('status', 'published');
        
        if ($category !== 'all') {
            $query->where('category', $category);
        }
        
        $posts = $query->orderBy('published_at', 'desc')
            ->paginate(12);

        $categories = Post::where('status', 'published')
            ->distinct()
            ->pluck('category');

        $recentPosts = Post::where('status', 'published')
            ->orderBy('published_at', 'desc')
            ->take(5)
            ->get();

        return view('site.insight', compact('posts', 'categories', 'category', 'recentPosts'));
    }

    public function show(string $slug): View
    {
        $post = Post::where('slug', $slug)
            ->where('status', 'published')
            ->firstOrFail();

        $relatedPosts = Post::where('status', 'published')
            ->where('category', $post->category)
            ->where('id', '!=', $post->id)
            ->orderBy('published_at', 'desc')
            ->take(3)
            ->get();

        return view('site.insight-detail', compact('post', 'relatedPosts'));
    }
}
