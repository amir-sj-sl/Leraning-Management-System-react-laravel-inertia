<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;


class AdminStudentController extends Controller
{
    public function index ()
    {
        $users = User::withCount('enrollments')->where('role', 'student')->paginate(20);
        return Inertia::render('admin/student/index', ['users' => $users]);
    }
}
