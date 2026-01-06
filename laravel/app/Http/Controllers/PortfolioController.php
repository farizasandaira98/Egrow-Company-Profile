<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\View\View;

class PortfolioController extends Controller
{
    public function index(Request $request): View
    {
        $category = $request->get('category', 'all');
        
        $query = Project::where('status', 'published');
        
        if ($category !== 'all') {
            $query->where('category', $category);
        }
        
        $projects = $query->orderBy('year', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate(12);

        $categories = Project::where('status', 'published')
            ->distinct()
            ->pluck('category');

        return view('site.portfolio', compact('projects', 'categories', 'category'));
    }
}
