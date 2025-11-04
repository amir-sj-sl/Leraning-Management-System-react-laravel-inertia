/* import EnrollmentsChartData from '@/components/admindashbord/EnrollmentsChartData';
import RevenueDailyChart from '@/components/admindashbord/RevenueDailyChart';
import RevenueYearlyChart from '@/components/admindashbord/RevenueYearlyChart'; */
import Charts from '@/components/admindashbord/Charts';
import LastEnrollmentCard from '@/components/admindashbord/index/LastEnrollmentCard';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { TrendingUp } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { dashboardStats, chartStats, lastEnrollments } =
        usePage<SharedData>().props;

    const enrollmentsChartData = chartStats[`EnrollmentsChartData`];
    const revenueMonthlyChartStats = chartStats[`revenueMonthlyChartStats`];
    const revenueYearlyChartStats = chartStats[`revenueYearlyChartStats`];

    const formatNumber = (number: number) => {
        if (number < 1000) {
            return number;
        } else if (number < 1000000) {
            return (number / 1000).toFixed(2) + 'k';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <main className="flex h-full flex-col bg-primary px-4 py-4">
                {/* Metric Stats */}
                <section className="mb-2 flex w-full flex-col rounded-3xl bg-accent px-2 py-2 lg:h-40">
                    <h2 className="text-lg text-primary">Weekly Stats</h2>
                    <div className="flex w-full justify-between gap-2 max-lg:flex-wrap lg:h-30">
                        {Object.entries(dashboardStats).map(([key, value]) => (
                            <div className="flex w-full flex-col rounded-2xl bg-primary px-8 py-4 text-secondary sm:w-[calc(50%-1rem)] sm:last:w-full lg:h-full lg:w-full">
                                <div>
                                    <p className="text-lg">{key}</p>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <p className="text-3xl">
                                        {formatNumber(value.total)}
                                    </p>
                                    <div className="flex items-center justify-center gap-0.5">
                                        <p className="">
                                            {formatNumber(value.thisWeek)}
                                        </p>
                                        <TrendingUp />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="flex h-full flex-1 flex-col gap-2 bg-primary lg:flex-row">
                    {/* General Charts */}
                    <div className="h-full w-full rounded-3xl bg-accent px-2 py-2 lg:w-3/5">
                        <div className="h-full w-full rounded-2xl bg-primary px-2 py-2">
                            <Charts
                                enrollmentsChartData={enrollmentsChartData}
                                revenueMonthlyChartStats={
                                    revenueMonthlyChartStats
                                }
                                revenueYearlyChartStats={
                                    revenueYearlyChartStats
                                }
                            />
                        </div>
                    </div>
                    {/* Last Enrollments */}
                    <div className="flex w-full flex-col items-stretch gap-2 rounded-3xl bg-accent px-2 py-2 lg:w-2/5">
                        <h2 className="text-lg text-primary">
                            Last Enrollments
                        </h2>
                        {lastEnrollments.map((enrolment) => (
                            <LastEnrollmentCard enrolment={enrolment} />
                        ))}
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}
