<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Enrollment;
use App\Models\Lesson;
use App\Models\User;
use DateTimeZone;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminDashboardContoller extends Controller
{
    public function index () 
    {
        $dashboardStats = [
            'students' => [
                'total' => User::where('role', 'student')->count(),
                'thisWeek' => User::where('role', 'student')->where('created_at', '>=', now()->startOfWeek())->count(),
            ],
            
            'courses' => [
                'total' => Course::count(),
                'thisWeek' => Course::where('created_at', '>=', now()->startOfWeek())->count(),
            ],
            'Lessons' => [
                //'total' => Lesson::where('created_at', '>=', now()->startOfWeek())->count(),
                'total' => Lesson::count(),
                'thisWeek' => Lesson::where('created_at', '>=', now()->startOfWeek()->subDays(1))->where('created_at', '<=', now()->startOfWeek()->subDays(8))->count(),
            ],
            'revenue' => [
                'total' => Enrollment::sum('price'),
                'thisWeek' => Enrollment::where('created_at', '>=', now()->startOfWeek())->sum('price'),
            ],
            'enrollments' => [
                'total' => Enrollment::count(),
                'thisWeek' => Enrollment::where('created_at', '>=', now()->startOfWeek())->count(),
            ]
        ];

        $lastEnrollments = Enrollment::with('user')->with('course.owner')->orderBy('created_at', 'desc')->take(5)->get();


        $chart1_date = [];
        $chart1_enrollments = [];
        Enrollment::where('created_at', '>=', now()->subDays(30))->get()
                    ->groupBy(fn($item) => $item->created_at->format('Y-m-d'))
                    ->map(fn($group) => $group->count())
                    ->each(function ($enrollments, $date) use(&$chart1_date, &$chart1_enrollments) {
                        array_push($chart1_date, $date); 
                        array_push($chart1_enrollments, $enrollments);
                    });
        $EnrollmentsChartstats = ['labels' => $chart1_date , 'series'  => $chart1_enrollments];

        $chart2_date = [];
        $chart2_revenue = [];
        Enrollment::where('created_at', '>=', now()->subDays(30))->get()
                                            ->groupBy(fn($item) => $item->created_at->format('Y-m-d'))
                                            ->map(fn($group) => $group->sum('price'))
                                            ->each(function ($revenue, $date) use(&$chart2_date, &$chart2_revenue) {
                                                array_push($chart2_date, $date); 
                                                array_push($chart2_revenue, $revenue);
                                            });
        $revenueMonthlyChartStats = ['labels' => $chart2_date , 'series'  => $chart2_revenue];

        $chart3_date = [];
        $chart3_revenue = [];
        Enrollment::where('created_at', '>=', now()->subDays(365))->get()
                                            ->groupBy(fn($item) => $item->created_at->format('Y-m'))
                                            ->map(fn($group) => $group->sum('price'))
                                            ->each(function ($revenue, $date) use(&$chart3_date, &$chart3_revenue) {
                                                array_push($chart3_date, $date); 
                                                array_push($chart3_revenue, $revenue);
                                            });
        $revenueYearlyChartStats = ['labels' => $chart3_date , 'series'  => $chart3_revenue];


        $chartStats = [
            'EnrollmentsChartData' => $EnrollmentsChartstats,
            'revenueMonthlyChartStats' => $revenueMonthlyChartStats,
            'revenueYearlyChartStats' => $revenueYearlyChartStats,
        ];

    return Inertia::render('dashboard', ['dashboardStats' => $dashboardStats, 'chartStats' => $chartStats, 'lastEnrollments' =>$lastEnrollments]);
    }
    /* public function index ()
    {   
        $chart1_date = [];
        $chart1_enrollments = [];
        Enrollment::where('created_at', '>=', now()->subDays(30))->get()
                    ->groupBy(fn($item) => $item->created_at->format('Y-m-d'))
                    ->map(fn($group) => $group->count())
                    ->each(function ($enrollments, $date) use(&$chart1_date, &$chart1_enrollments) {
                        array_push($chart1_date, $date); 
                        array_push($chart1_enrollments, $enrollments);
                    });
        $EnrollmentsChartstats = ['labels' => $chart1_date , 'series'  => $chart1_enrollments];

        $chart2_date = [];
        $chart2_revenue = [];
        Enrollment::where('created_at', '>=', now()->subDays(30))->get()
                                            ->groupBy(fn($item) => $item->created_at->format('Y-m-d'))
                                            ->map(fn($group) => $group->sum('price'))
                                            ->each(function ($revenue, $date) use(&$chart2_date, &$chart2_revenue) {
                                                array_push($chart2_date, $date); 
                                                array_push($chart2_revenue, $revenue);
                                            });
        $revenueMonthlyChartStats = ['labels' => $chart2_date , 'series'  => $chart2_revenue];

        $chart3_date = [];
        $chart3_revenue = [];
        Enrollment::where('created_at', '>=', now()->subDays(365))->get()
                                            ->groupBy(fn($item) => $item->created_at->format('Y-m'))
                                            ->map(fn($group) => $group->sum('price'))
                                            ->each(function ($revenue, $date) use(&$chart3_date, &$chart3_revenue) {
                                                array_push($chart3_date, $date); 
                                                array_push($chart3_revenue, $revenue);
                                            });
        $revenueYearlyChartStats = ['labels' => $chart3_date , 'series'  => $chart3_revenue];


        $chartStats = [
            'EnrollmentsChartData' => $EnrollmentsChartstats,
            'revenueMonthlyChartStats' => $revenueMonthlyChartStats,
            'revenueYearlyChartStats' => $revenueYearlyChartStats,
        ];

        $dashboardStats = [
            'student' => [
                'total' => User::where('role', 'student')->count(),
                'todayNewStudents' => User::where('role', 'student')->where('created_at', '>=', now()->startOfDay())->count(),
                'thisWeekNewStudents' => User::where('role', 'student')->where('created_at', '>=', now()->startOfWeek())->count(),
                'thisMonthNewStudents' => User::where('role', 'student')->where('created_at', '>=', now()->startOfMonth())->count(),
            ],
            'courses' => [
                'total' => Course::count(),
                'inactive' => Course::where('status', 'inactive')->count(),
                'published' => Course::where('status', 'published')->count(),
                'draft' => Course::where('status', 'draft')->count(),
            ],
            'revenue' => [
                'total' => Enrollment::sum('price'),
                'thisMonth' => Enrollment::where('created_at', '>=', now()->startOfMonth())->sum('price'),
            ],
            'teachers' => User::where('role', 'teacher')->count(),
            'completRate' => (Enrollment::where('progress', 100)->count() / Enrollment::all()->count()) * 100,
            'enrollmentstotal' => Enrollment::count(),
            'lastEnrollments' => Enrollment::with('user')->with('course.owner')->orderBy('created_at', 'desc')->take(5)->get(),
        ];
        // dump($dashboardStats[`lastEnrollments`]);
        return Inertia::render('dashboard', ['dashboardStats' => $dashboardStats, 'chartStats' => $chartStats]);
    } */
}
