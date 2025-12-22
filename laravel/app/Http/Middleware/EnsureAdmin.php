<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureAdmin
{
    /**
     * Basic admin guard:
     * - must be authenticated
     * - user must be active
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (!$user) {
            return redirect()->route('admin.login');
        }

        if (($user->status ?? 'active') !== 'active') {
            auth()->logout();
            return redirect()->route('admin.login');
        }

        return $next($request);
    }
}
