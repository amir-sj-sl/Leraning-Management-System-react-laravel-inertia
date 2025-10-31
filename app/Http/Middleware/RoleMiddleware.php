<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string $role): Response
    {    
        /* if(Auth::check()) {
            dd($role);
            dd(Auth::user()->role);
            return $next($request);
        } else {
            dd('unauth user');
        } */

        if (Auth::check() && Auth::user()->role == $role) {
            return $next($request);
        } else {
            abort(403);
        }

        // LOGIC : 
        // 0 check for Auth unAuth user
        // 1 in controller specify role
        // 2 $role come from controller to here
        // 3 here if (Auth::user->role == $ role ) => show page [return $next($request);]

        // return $next($request);
    }
}
