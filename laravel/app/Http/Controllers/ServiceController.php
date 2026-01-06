<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\View\View;

class ServiceController extends Controller
{
    public function index(): View
    {
        $services = Service::where('status', 'published')
            ->orderBy('display_order')
            ->get()
            ->groupBy('category');

        return view('site.services', compact('services'));
    }
}
