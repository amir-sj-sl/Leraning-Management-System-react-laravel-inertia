<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Lesson;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminLessonController extends Controller
{
    public function show ($id)
    {
        $lesson = Lesson::findOrFail($id);
        $course = Course::findOrFail($lesson->course_id);
        return Inertia::render('admin/course/lesson/show', ['lesson' => $lesson, 'course' => $course]);
    }
    
    public function create ()
    {
        $courses = Course::all();
        // $users = User::whereIn('role', ['teacher', 'admin'])->get();
        return Inertia::render('admin/course/lesson/create', ['courses' => $courses]);
    }

    public function store (Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
            'content' => 'required|url',
            'order' => 'required|integer|min:1',
            'course_id' => 'required|exists:courses,id',
        ]);
        Lesson::create($validated);

        return redirect()->route('admin.course.index')->with('success', 'Lesson Created Successefuly');
        // dd($request->all());
    }

    public function edit ($id)
    {
        $lesson = lesson::findOrFail($id);
        return Inertia::render('admin/course/lesson/edit', ['lesson' => $lesson]);
    }

    public function update (Request $request, $id)
    {
        $lesson = Lesson::findOrFail($id);
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:255',
            'description' => 'required|string|min:10',
            'content' => 'required|url',
            'order' => 'required|integer|min:1',
            'course_id' => 'required|exists:courses,id',
        ]);

        $lesson->update($validated);

        return redirect()->route('admin.course.index')->with('success', 'Lesson Edited Successefuly');
    }

    public function destroy ($id)
    {
        $lesson = Lesson::findOrFail($id);

        $lesson->delete();
        return redirect()->route('admin.course.index')->with('success', 'Lesson Deleted Successefuly');
    }
}
