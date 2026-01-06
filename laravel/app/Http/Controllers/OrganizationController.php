<?php

namespace App\Http\Controllers;

use App\Models\Organization;
use Illuminate\View\View;

class OrganizationController extends Controller
{
    public function index(): View
    {
        $clients = Organization::where('kind', 'client')
            ->where('status', 'active')
            ->orderBy('display_order')
            ->get();

        $partners = Organization::where('kind', 'partner')
            ->where('status', 'active')
            ->orderBy('display_order')
            ->get();

        return view('site.organizations', compact('clients', 'partners'));
    }
}
