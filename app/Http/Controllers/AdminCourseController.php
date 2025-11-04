<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AdminCourseController extends Controller
{
    public function index (Request $request)
    {
        $sortField = $request->input('sortField', 'id');
        $sortDirection = $request->input('sortDirection', 'asc');
        $search = $request->input('search');
        $query = Course::where('courses.name', 'LIKE', '%'.$search.'%')
                        ->with('owner','category');
        if ($sortField == 'category_name') {
            $query->join('categories', 'courses.category_id', '=', 'categories.id')
                    ->orderBy('categories.name', $sortDirection)
                    ->select('courses.*');
        } elseif ($sortField == 'owner_name') {
            $query->join('users', 'courses.owner_id', '=', 'users.id')
                    ->orderBy('users.name', $sortDirection)
                    ->select('courses.*');
        } else {
            $query->orderBy($sortField, $sortDirection);
        }

        $courses = $query->withCount('enrollments')->paginate(15)->withQueryString();
                            
        return Inertia::render('admin/course/index', ['courses' => $courses, 'sortField' => $sortField, 'sortDirection' => $sortDirection]);
    }

    public function show ($id)
    {
        $course = Course::withCount('enrollments')->with('owner', 'category')->find($id);
        $lessons = Lesson::where('course_id', $id)->get();
        return Inertia::render('admin/course/show', ['course' => $course, 'lessons' => $lessons]);
    }

    public function create ()
    {
        /* if (!Auth::check() || Auth::user()->role != 'admin') {
            abort(403);
        } */
    
        $categories = Category::all();
        $users = User::whereIn('role', ['teacher', 'admin'])->get();
        return Inertia::render('admin/course/create', ['categories' => $categories, 'users' => $users]);
    }

    public function store (Request $request)
    {
        /* if (!Auth::check() || Auth::user()->role != 'admin') {
            abort(403);
        } */

        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|exists:categories,id',
            'owner_id' => 'required|exists:users,id',
            'status' => 'required|in:published,draft,inactive',
        ]);
        Course::create($validated);

        return redirect()->route('admin.course.index')->with('success', 'Course Created Successefuly');
        // dd($request->all());
    }

    public function edit ($id)
    {
        $course = Course::findOrFail($id);
        $categories = Category::all();
        $users = User::whereIn('role', ['teacher', 'admin'])->get();
        return Inertia::render('admin/course/edit', ['course' => $course, 'categories' => $categories, 'users' => $users]);
    }

    public function update (Request $request, $id)
    {
        $course = Course::findOrFail($id);
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|exists:categories,id',
            'owner_id' => 'required|exists:users,id',
            'status' => 'required|in:published,draft,inactive',
        ]);

        $course->update($validated);

        return redirect()->route('admin.course.index')->with('success', 'Course Edited Successefuly');
    }

    public function destroy ($id)
    {
        $course = Course::findOrFail($id);

        if (!Auth::check()) {
            abort(403);
        }

        $course->delete();
        return redirect()->route('admin.course.index')->with('success', 'Course Deleted Successefuly');
    }
}
