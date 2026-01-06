<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\Project;
use App\Models\Post;
use App\Models\Organization;
use Illuminate\View\View;

class HomeController extends Controller
{
    public function index(): View
    {
        $featuredServices = Service::where('status', 'published')
            ->orderBy('display_order')
            ->take(6)
            ->get();

        $featuredProjects = Project::where('status', 'published')
            ->latest()
            ->take(6)
            ->get();

        $recentPosts = Post::where('status', 'published')
            ->latest('published_at')
            ->take(3)
            ->get();

        $clients = Organization::where('kind', 'client')
            ->where('status', 'active')
            ->orderBy('display_order')
            ->take(8)
            ->get();

        return view('site.home', compact(
            'featuredServices',
            'featuredProjects',
            'recentPosts',
            'clients'
        ));
    }
}
