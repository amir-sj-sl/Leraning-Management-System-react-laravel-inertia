<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;



class StudentCourseController extends Controller
{
    public function index()
    {
        $user_id = Auth::user()->id;
        $courses = User::find($user_id)->enrolledCoursess()->with('owner')->with('category')->get();

        return Inertia::render('student/course/index', ['courses' => $courses]);
    }

}
