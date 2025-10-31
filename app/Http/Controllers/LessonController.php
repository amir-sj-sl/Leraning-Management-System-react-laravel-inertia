<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Lesson;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class LessonController extends Controller
{
    public function show($id)
    {
        $lesson = Lesson::findOrFail($id);
        $course = Course::where('id', $lesson->course_id)->firstOrFail();
        $user = Auth::user();

        $isEnrolled  = Enrollment::where([
            'course_id' => $course->id,
            'user_id' => Auth::user()->id,
        ])->exists();

        $hasAccess = false;
        if (Auth::check()) {
            if ($user->role == 'admin' || $course->owner_id == $user->id || $isEnrolled) {
                $hasAccess = true;
            }
        }

        if (!$hasAccess) {
            abort(403);
        }
        
        return Inertia::render('lesson/show', ['lesson' => $lesson, 'course' =>$course]);
    }
}
