<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
class AdminUserController extends Controller
{
    public function index (Request $request)
    {
        $sortField = $request->input('sortField', 'id');
        $sortDirection = $request->input('sortDirection', 'asc');
        $search = $request->input('search');
        $users = User::where('name', 'LIKE', '%'.$search.'%')
                        ->withCount('enrollments')
                        ->orderBy($sortField, $sortDirection)
                        ->paginate(20)
                        ->withQueryString();
        return Inertia::render('admin/user/index', ['users' => $users, 'sortField' => $sortField, 'sortDirection' => $sortDirection]);
    }

    public function show ($id)
    {
        $thisUser = User::findOrFail($id);
        if ($thisUser->role == 'student') {
            $user = User::with('enrollments.course')->withCount('enrollments')->findOrFail($id);
        } else {
            $user = User::with('courses.category')->with('courses.enrollments')->withCount('courses')->findOrFail($id);
        }
        return Inertia::render('admin/user/show', ['user' => $user]);
    }

    public function create ()
    {
        $roles = ['student', 'teacher', 'admin'];
        return Inertia::render('admin/user/create', ['roles' => $roles]);
    }

    public function store (Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'email' => 'required|email',
            'role' => 'required|string',
            'password' => 'required|min:8',
        ]);

        User::create($validated);

        return redirect()->route('admin.user.index')->with('success', 'User Created Successefuly');
    }

    public function edit ($id)
    {
        $roles = ['student', 'teacher', 'admin'];
        $user = User::findOrFail($id);
        return Inertia::render('admin/user/edit', ['user' => $user, 'roles' => $roles]);
    }

    public function update (Request $request, $id)
    {
        $user = User::findOrFail($id);
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'email' => 'required|email',
            'role' => 'required|string',
        ]);

        $user->update($validated);

        return redirect()->route('admin.user.index')->with('success', 'User Edited Successefuly');
    }

    public function destroy ($id)
    {
        $user = User::findOrFail($id);

        if (!Auth::check()) {
            abort(403);
        }

        $user->delete();
        return redirect()->route('admin.user.index')->with('success', 'User Deleted Successefuly');
    }

    /* public function search (Request $request)
    {
        $query = array_values($request[`query`])[0];
        $users = User::where('name', 'LIKE', '%'.$query.'%')->withCount('enrollments')->paginate(15);
        return Inertia::render('admin/user/index', ['users' => $users]);
    } */

    public function report ()
    {
        $metrics = [
            'today' => User::whereDate('created_at', today())->count(),
            'this_week' => User::where('created_at', '>=', now()->startOfWeek())->count(),
            'this_month' => User::where('created_at', '>=', now()->startOfMonth())->count(),
            'total' => User::count(),
        ];

        $roleDistribution = User::selectRaw('role, COUNT(*) as count')
            ->groupBy('role')
            ->get()
            ->pluck('count', 'role');

        $chart1_date = [];
        $chart1_count = [];
        $growthChart = User::where('created_at', '>=', now()->subMonth(6))->get()
                                            ->groupBy(fn($item) => $item->created_at->format('Y-m'))
                                            ->map(fn($group) => $group->count())
                                            ->each(function ($count, $date) use(&$chart1_date, &$chart1_count) {
                                                array_push($chart1_date, $date); 
                                                array_push($chart1_count, $count);
                                            });
        $growthChart = ['labels' => $chart1_date , 'series'  => $chart1_count];

        return Inertia::render('admin/user/reports', [
            'metrics' => $metrics,
            'roleDistribution' => $roleDistribution,
            'growthChart' => $growthChart,
        ]);

    }
}
