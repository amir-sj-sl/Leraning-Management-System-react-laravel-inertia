import Charts from '@/components/admindashbord/Charts';
import LastEnrollmentCard from '@/components/admindashbord/index/LastEnrollmentCard';
/* import EnrollmentsChartData from '@/components/admindashbord/EnrollmentsChartData';
import RevenueDailyChart from '@/components/admindashbord/RevenueDailyChart';
import RevenueYearlyChart from '@/components/admindashbord/RevenueYearlyChart'; */
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { dashboardStats, chartStats } = usePage<SharedData>().props;
    console.log(dashboardStats[`lastEnrollments`]);
    //console.log(chartStats[`EnrollmentsChartData`]);
    const enrollmentsChartData = chartStats[`EnrollmentsChartData`];
    const revenueMonthlyChartStats = chartStats[`revenueMonthlyChartStats`];
    const revenueYearlyChartStats = chartStats[`revenueYearlyChartStats`];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-fit flex-col gap-4 overflow-x-auto rounded-xl bg-primary px-12 py-6">
                {/* Metric Stats */}
                <div className="flex h-1/4 flex-1 flex-row justify-between">
                    {/* Students Stats */}
                    <div className="dashboard-metric-stats-card">
                        <p className="text-accent">Students</p>
                        <p>
                            <span className="text-accent">Total: </span>
                            <span>{dashboardStats.student.total}</span>
                        </p>
                        <p>
                            <span className="text-accent"> Today New: </span>
                            <span>
                                {dashboardStats.student.todayNewStudents}
                            </span>
                        </p>
                        <p>
                            <span className="text-accent">
                                {' '}
                                This Week New:{' '}
                            </span>
                            <span>
                                {dashboardStats.student.thisWeekNewStudents}
                            </span>
                        </p>
                        <p>
                            <span className="text-accent">
                                {' '}
                                This Month New:{' '}
                            </span>
                            <span>
                                {dashboardStats.student.thisMonthNewStudents}
                            </span>
                        </p>
                    </div>

                    {/* Courses Stats */}
                    <div className="dashboard-metric-stats-card">
                        <p>Courses</p>
                        <p>
                            <span className="text-accent">Total: </span>
                            <span>{dashboardStats.courses.total}</span>
                        </p>
                        <p>
                            <span className="text-accent"> Published: </span>
                            <span>{dashboardStats.courses.published}</span>
                        </p>
                        <p>
                            <span className="text-accent">Inactive: </span>

                            <span>{dashboardStats.courses.inactive}</span>
                        </p>
                        <p>
                            <span className="text-accent">Draft: </span>
                            <span>{dashboardStats.courses.draft}</span>
                        </p>
                    </div>

                    {/* Revenue Stats */}
                    <div className="dashboard-metric-stats-card">
                        <p>Revenue</p>
                        <p>
                            <span className="text-accent">Total </span>
                            <span>{dashboardStats.revenue.total}</span>
                        </p>
                        <p>
                            <span className="text-accent"> This Month </span>
                            <span>{dashboardStats.revenue.thisMonth}</span>
                        </p>
                    </div>

                    {/* Enrollments Stats */}
                    <div className="flex flex-col justify-between">
                        <div className="dashboard-metric-stats-card">
                            <p>
                                <span className="text-accent">
                                    {' '}
                                    Enrollments:{' '}
                                </span>
                                <span>{dashboardStats.enrollmentstotal}</span>
                            </p>
                        </div>

                        {/* Teachers Stats */}
                        <div className="dashboard-metric-stats-card">
                            <p>
                                <span className="text-accent"> Teachers: </span>
                                <span>{dashboardStats.teachers}</span>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-3 flex-row">
                    {/* General Charts */}
                    <div className="w-full">
                        <Charts
                            enrollmentsChartData={enrollmentsChartData}
                            revenueMonthlyChartStats={revenueMonthlyChartStats}
                            revenueYearlyChartStats={revenueYearlyChartStats}
                        />
                    </div>
                </div>
                {/* Lists */}
                {/* Last Enrollments */}
                <div className="flex flex-col items-stretch gap-2 bg-secondary px-4 py-4">
                    {dashboardStats.lastEnrollments.map((enrolment) => (
                        <LastEnrollmentCard enrolment={enrolment} />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
