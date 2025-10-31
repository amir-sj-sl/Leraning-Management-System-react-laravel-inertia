<?php

use App\Http\Controllers\AdminCategoryController;
use App\Http\Controllers\AdminCourseController;
use App\Http\Controllers\AdminDashboardContoller;
use App\Http\Controllers\AdminLessonController;
use App\Http\Controllers\AdminReportsController;
use App\Http\Controllers\AdminUserController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\EnrollmentController;
use App\Http\Controllers\LessonController;
use App\Http\Controllers\StudentCourseController;
use App\Http\Controllers\TeacherCourseController;
use App\Models\Course;
use Illuminate\Auth\Events\Verified;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $ourCourse = Course::orderBy('name')->with('owner')->with('category')->limit(6)->get();
    // dd($ourCourse);
    return Inertia::render('welcome', ['ourCourse' => $ourCourse]);
})->name('home');

/* Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
}); */

Route::controller(AdminDashboardContoller::class)->middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::get('/dashboard', 'index')->name('dashboard');
});

Route::get('course', [CourseController::class, 'index']);
Route::get('/course/{id}', [CourseController::class, 'show']);

/* Route::middleware(['role:student'])->groupe(function () {
    Route::get('/mycourse', function )
}) */

Route::controller(AdminCourseController::class)->middleware('role:admin')->group(function() {
    Route::get('/admin/course', 'index')->name('admin.course.index');
    Route::post('/admin/course', 'search');
    Route::get('/admin/course/create', 'create');
    Route::post('/admin/course/store', 'store');
    Route::get('/admin/course/{id}', 'show');
    Route::get('/admin/course/{id}/edit', 'edit');
    Route::patch('/admin/course/{id}/update', 'update');
    Route::delete('/admin/course/{id}', 'destroy');
});

Route::controller(AdminCategoryController::class)->middleware('role:admin')->group(function() {
    Route::get('/admin/categories', 'index')->name('admin.category.index');
    Route::post('/admin/category', 'search');
    Route::get('/admin/category/create', 'create');
    Route::post('/admin/category/store', 'store');
    Route::get('/admin/category/{id}', 'show');
    Route::get('/admin/category/{id}/edit', 'edit');
    Route::patch('/admin/category/{id}/update', 'update');
    Route::delete('/admin/category/{id}', 'destroy');
});

Route::controller(AdminLessonController::class)->middleware('role:admin')->group(function() {
    Route::get('/admin/lesson/create', 'create');
    Route::post('/admin/lesson/store', 'store');
    Route::get('/admin/lesson/{id}', 'show');
    Route::get('/admin/lesson/{id}/edit', 'edit');
    Route::patch('/admin/lesson/{id}/update', 'update');
    Route::delete('/admin/lesson/{id}', 'destroy');
});

/* Route::controller(AdminStudentController::class)->middleware('role:admin')->group(function() {
    Route::get('/admin/student', 'index')->name('admin.student.index');
}); */
Route::controller(AdminUserController::class)->middleware('role:admin')->group(function() {
    Route::get('/admin/users', 'index')->name('admin.user.index');
    Route::post('/admin/users', 'search');
    Route::get('/admin/user/create', 'create');
    Route::post('/admin/user/store', 'store');
    Route::get('/admin/user/{id}/edit', 'edit');
    Route::patch('/admin/user/{id}/update', 'update');
    Route::get('/admin/user/{id}', 'show');
    Route::get('/admin/users/reports', 'report');
    Route::delete('/admin/user/{id}', 'destroy');
});

Route::controller(AdminReportsController::class)->middleware('role:admin')->group(function() {
    Route::get('/admin/reports', 'index')->name('admin.reports.index');
    Route::get('/admin/reports/financial', 'financial');
});



Route::controller(TeacherCourseController::class)->middleware('role:teacher')->group(function() {
    Route::get('teacher/course', 'index')->name('teacher.course.index');
    Route::get('/teacher/course/create', 'create');
    Route::post('/teacher/course/store', 'store');
    Route::get('/teacher/course/{id}', 'show');
    Route::get('/teacher/course/{id}/edit', 'edit');
    Route::patch('/teacher/course/{id}/update', 'update');
    Route::delete('/teacher/course/{id}', 'destroy');
});

Route::controller(StudentCourseController::class)->middleware('role:student')->group(function() {
    Route::get('/student/course', 'index')->name('student.course.index');
});

Route::middleware(['auth'])->controller(EnrollmentController::class)->group(function() {
    Route::post('/enrollment', 'store');
});

Route::controller(LessonController::class)->group(function() {
    Route::get('/lesson/{id}', 'show');
});




/* Route::get('/teacher/course', [TeacherCourseController::class, 'index'])->middleware('role:teacher')->name('teacher.course.index');
Route::get('/teacher/course/create', [TeacherCourseController::class, 'create'])->middleware('role:teacher');
Route::post('/teacher/course/store', [TeacherCourseController::class, 'store'])->middleware('role:teacher');
Route::get('/teacher/course/{id}', [TeacherCourseController::class, 'show'])->middleware('role:teacher');
Route::get('/teacher/course/{id}/edit', [TeacherCourseController::class, 'edit'])->middleware('role:teacher');
Route::patch('/teacher/course/{id}/update', [TeacherCourseController::class, 'update'])->middleware('role:teacher');
Route::delete('/teacher/course/{id}', [TeacherCourseController::class, 'destroy'])->middleware('role:teacher'); */

/* Route::get('/admin/course', [AdminCourseController::class, 'index'])->middleware('role:admin')->name('admin.course.index');
Route::get('/admin/course/create', [AdminCourseController::class, 'create'])->middleware('role:admin');
Route::post('/admin/course/store', [AdminCourseController::class, 'store'])->middleware('role:admin');
Route::get('/admin/course/{id}', [AdminCourseController::class, 'show'])->middleware('role:admin');
Route::get('/admin/course/{id}/edit', [AdminCourseController::class, 'edit'])->middleware('role:admin');
Route::patch('/admin/course/{id}/update', [AdminCourseController::class, 'update'])->middleware('role:admin');
Route::delete('/admin/course/{id}', [AdminCourseController::class, 'destroy'])->middleware('role:admin'); */


// Route::get('course', [AdminCourseController::class, 'index'])->prefix('admin');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
