import IndexChartEnrollments from '@/components/admindashbord/reports/charts/IndexChartEnrollments';
import IndexChartRevenue from '@/components/admindashbord/reports/charts/IndexChartRevenue';
import IndexChartTopCourse from '@/components/admindashbord/reports/charts/IndexChartTopCourse';
import AppLayout from '@/layouts/app-layout';
import { Link, usePage } from '@inertiajs/react';
import { breadcrumbs } from '../course/create';

export default function index() {
    const { chartsStatts, metricStats } = usePage<SharedData>().props;
    //console.log(chartsStatts.topCourse);
    //console.log(chartsStatts);
    console.log(metricStats);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full max-w-full bg-primary px-4">
                <nav className="my-4 flex gap-4">
                    <Link
                        href="/admin/reports"
                        className="rounded-full bg-accent px-4 py-2 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                    >
                        <button className="hover:cursor-pointer">
                            Overview
                        </button>
                    </Link>
                    <Link
                        href="/admin/reports/financial"
                        className="rounded-full bg-accent px-4 py-2 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                    >
                        <button className="hover:cursor-pointer">
                            Financial
                        </button>
                    </Link>
                    <Link
                        href="/admin/reports"
                        className="rounded-full bg-accent px-4 py-2 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                    >
                        <button className="hover:cursor-pointer">Users</button>
                    </Link>
                    <Link
                        href="/admin/reports"
                        className="rounded-full bg-accent px-4 py-2 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                    >
                        <button className="hover:cursor-pointer">
                            Courses
                        </button>
                    </Link>
                    <Link
                        href="/admin/reports"
                        className="rounded-full bg-accent px-4 py-2 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                    >
                        <button className="hover:cursor-pointer">
                            Technical
                        </button>
                    </Link>
                </nav>
                {/* Metric Cards */}
                <div className="flex h-1/5 flex-1 flex-row justify-between">
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Revenue <br />
                            </span>
                            <span>{metricStats.total_revenue}</span>
                        </p>
                    </div>
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Enrollments <br />
                            </span>
                            <span>{metricStats.total_Enrollments}</span>
                        </p>
                    </div>
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Completion rate <br />
                            </span>
                            <span>{metricStats.completion_rate}</span>
                        </p>
                    </div>
                </div>
                {/* Charts */}
                <div className="flex max-w-full bg-primary py-10">
                    <div className="w-1/3">
                        <IndexChartRevenue
                            chartsStatts={chartsStatts.revenue}
                        />
                    </div>
                    <div className="w-1/3">
                        <IndexChartEnrollments
                            chartsStatts={chartsStatts.enrollments}
                        />
                    </div>
                    <div className="w-1/3">
                        <IndexChartTopCourse
                            chartsStatts={chartsStatts.topCourse}
                        />
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
