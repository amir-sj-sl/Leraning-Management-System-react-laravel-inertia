<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Course;
use App\Models\Lesson;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TeacherCourseController extends Controller
{
    public function index ()
    {
        /* if (!Auth::check()) {
            abort(403);
        } */

        $user = Auth::user();
        $courses = Course::where('owner_id', $user->id)->paginate(10);
        return Inertia::render('teacher/course/index', ['courses' => $courses]);
    }

    public function show ($id)
    {
        $user = Auth::user();
        $course = Course::findOrFail($id);

        if ($user->id != $course->owner_id) {
            abort(403);
        }

        $lessons = Lesson::where('course_id', $id)->get();
        
        return Inertia::render('teacher/course/show', ['course' => $course, 'lessons' => $lessons]);
    }

    public function create ()
    {
        $categories = Category::all();
        return Inertia::render('teacher/course/create', ['categories' => $categories]);
    }

    public function store (Request $request)
    {
        if(!Auth::check() || Auth::user()->role != 'teacher' ) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|exists:categories,id',
            /* 'owner_id' => 'required|exists:users,id', */
            'status' => 'required|in:published,draft,inactive',
        ]);

        Course::create([
            'name' => $validated['name'],
            'description' => $validated['description'],
            'price' => $validated['price'],
            'category_id' => $validated['category_id'],
            'status' => $validated['status'],
            'owner_id' => Auth::user()->id,
        ]);

        return redirect()->route('teacher.course.index')->with('success', 'Course Created Successefuly');
        // dd($request->all());
    }

    public function edit ($id)
    {
        $course = Course::findOrFail($id);

        if ($course->owner_id != Auth::user()->id) {
            abort(403);
        }
        
        $categories = Category::all();
        return Inertia::render('teacher/course/edit', ['course' => $course, 'categories' => $categories]);
    }

    public function update (Request $request, $id)
    {
        $course = Course::findOrFail($id);

        if ($course->owner_id != Auth::user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
            'price' => 'required|numeric|min:0',
            'category_id' => 'required|exists:categories,id',
            'status' => 'required|in:published,draft,inactive',
        ]);

        $course->update([
            'name' => $validated['name'],
            'description' => $validated['description'],
            'price' => $validated['price'],
            'category_id' => $validated['category_id'],
            'status' => $validated['status'],
            'owner_id' => Auth::user()->id,
        ]);

        return redirect()->route('teacher.course.index')->with('success', 'Course Edited Successefuly');
    }

    public function destroy ($id)
    {
        $course = Course::findOrFail($id);

        if (!Auth::check() || $course->owner_id != Auth::user()->id) {
            abort(403);
        }

        $course->delete();
        return redirect()->route('teacher.course.index')->with('success', 'Course Deleted Successefuly');
    }
}
