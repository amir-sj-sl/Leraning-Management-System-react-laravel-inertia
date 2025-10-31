<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class EnrollmentController extends Controller
{
    public function store (Request $request)
    {
        $request->validate([
            'course_id' => 'required|exists:courses,id'
        ]);

        $user = Auth::user();
        $course = Course::findOrFail($request->course_id);

        $existingEnrollment = Enrollment::where([
                'user_id' => $user->id,
                'course_id' => $course->id
            ])->exists();

        if ($existingEnrollment) {
            return back()->with('error', 'You are already enrolled in this course!');
        }

        Enrollment::create([
                'user_id' => $user->id,
                'course_id' => $course->id,
                'status' => 'active',
                'progress' => 0,
                'price' => $course->price,
                'created_at' => now(),
        ]);

        return back()->with('success', 'Successfully enrolled in the course!');
    }
}
