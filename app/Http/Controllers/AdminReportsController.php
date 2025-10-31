<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminReportsController extends Controller
{
    public function index () 
    {
        $metricStats = [
          'total_revenue' => Enrollment::all()->sum('price'), 
          'total_revenue_lastMonth_change' => (Enrollment::all()->sum('price')
                                            /Enrollment::all()->where('created_at', '<=', now()->subDays(30))
                                            ->sum('price')) * 100,
          'total_Enrollments' => Enrollment::all()->count(),
          'total_Enrollments_lastMonth_change' => (Enrollment::all()->count()/Enrollment::all()->where('created_at', '<=', now()->subDays(30))->count()) * 100,
          'completion_rate'  =>  ((Enrollment::where('progress', 100)->count())/(Enrollment::all()->count())) * 100 
        ];

        $topCourse1 = [];
        $topCourse2 = [];
        Course::withCount(['enrollments' => function($query) {
                                            $query->where('created_at', '>=', now()->subDays(30));
                                        }])
                                        ->orderBy('enrollments_count', 'desc')
                                        ->take(5)
                                        ->get()
                                        ->each(function ($course) use(&$topCourse1, &$topCourse2) {
                                            array_push($topCourse1, $course->name); 
                                            array_push($topCourse2, $course->enrollments_count);
                                        });
        $topCourse = [$topCourse1, $topCourse2];

        $chartsStatts = [
            'revenue' => Enrollment::where('created_at', '>=', now()->subDays(30))
                                    ->orderBy('created_at', 'desc')->get()
                                    ->groupBy(fn($item) => $item->created_at->format('Y-m-d'))
                                    ->map(fn($group) => $group->sum('price')),
                                    
            'enrollments' => Enrollment::where('created_at', '>=', now()->subDays(30))
                                        ->orderBy('created_at', 'desc')->get()
                                        ->groupBy(fn($item) => $item->created_at->format('Y-m-d'))
                                        ->map(fn($group) => $group->count()),
            
            'topCourse' => $topCourse,
        ];
        // dd($chartsStatts['topCourse']);
        return Inertia::render('admin/reports/index', ['chartsStatts' => $chartsStatts, 'metricStats' => $metricStats]);
    }

    public function financial () 
    {
        $metricStats = [
            'total_revenue' => Enrollment::all()->sum('price'),
            'past_30days_revenue' => Enrollment::where('created_at', '>=', now()->subDays(30))->sum('price'),
            'avreage_revenue_per_user' => User::where('role', 'student')
                                                ->withSum('enrollments', 'price')
                                                ->get()
                                                ->filter(fn($user) => $user->enrollments_sum_price > 0)
                                                ->avg('enrollments_sum_price'),
            'paymants' => 0,
            'paymants_average' => 0,
            'refund_rate' => 0,
        ];
        // dd($metricStats);
        return Inertia::render('admin/reports/financial', [/* 'chartsStatts' => $chartsStatts, */ 'metricStats' => $metricStats]);

    }
}
