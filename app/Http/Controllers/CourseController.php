<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Lesson;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index ()
    {
        // $courses = Course::paginate(20)->get();
        $courses = Course::with('owner', 'category')->paginate(2);
        

        // dd($courses);
        // $courses = User::find($user_id)->enrolledCoursess()->with('owner')->with('category')->get();
        return Inertia::render('course/index', ['courses' => $courses]);
    }

    public function show ($id)
    {
        $course = Course::with('owner', 'category')->findOrFail($id);
        $lessons = Lesson::where('course_id', $id)->orderBy('order')->get();
        
        // $owner = User::where('id', $course->owner_id)->first();
        // $category = Category::where('id', $course->category_id)->get();
        if (Auth::check() == true) {
            $user_id = Auth::user()->id;
        } else {
            $user_id = null;
        }
        // Auth::check() == true ? $user_id = Auth::user()->id : $user_id = null;
        $isEnrolled  = Enrollment::where([
            'course_id' => $course->id,
            'user_id' => $user_id,
        ])->exists();
        
        $crudAccess = false;
        if (Auth::check()) {
            if (Auth::user()->role == 'admin' || $course->owner_id == Auth::user()->id ) {
                $crudAccess = true;
            }   
        }
           
        return Inertia::render('course/show', ['course' => $course, 'lessons' => $lessons, 'crudAccess' => $crudAccess, 'isEnrolled' => $isEnrolled]);
    }

    public function search (Request $request)
    {
        //dd(($request[`query`])['0']);
        $query = array_values($request[`query`])[0];
        //dd($query);
        $courses = Course::with('owner','category')
                    ->where('name', 'LIKE', '%'.$query.'%')
                    ->orWhereHas('category', fn($category) => $category->where('name', 'LIKE', '%'.$query.'%'))
                    ->paginate(15);
        return Inertia::render('course/index', ['courses' => $courses]);
        //dd($search);
    }
}
