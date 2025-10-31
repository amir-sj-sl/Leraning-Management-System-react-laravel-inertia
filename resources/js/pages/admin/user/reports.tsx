import UserReportsChart from '@/components/admindashbord/UserReportsChart';
import { dashboard } from '@/routes';
import { SharedData, type BreadcrumbItem } from '@/types';
import { usePage } from '@inertiajs/react';
import AppLayout from '../../../layouts/app-layout';

export const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function reports() {
    const { growthChart, roleDistribution, metrics } =
        usePage<SharedData>().props;
    console.log(roleDistribution);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <h1>Users Reports</h1>
            {/* Metric Cards */}
            <div className="flex justify-between text-center">
                <div className="dashboard-metric-stats-card flex flex-col">
                    <span>Total Users</span>
                    <span>{metrics.total}</span>
                </div>
                <div className="dashboard-metric-stats-card flex flex-col">
                    <span>Today New Users</span>
                    <span>{metrics.today}</span>
                </div>
                <div className="dashboard-metric-stats-card flex flex-col">
                    <span>This Week New Users</span>
                    <span>{metrics.this_week}</span>
                </div>
                <div className="dashboard-metric-stats-card flex flex-col">
                    <span>This Month New Users</span>
                    <span>{metrics.this_month}</span>
                </div>
            </div>

            {/* Charts */}
            <div>
                <UserReportsChart growthChart={growthChart} />
            </div>

            {/* Role Distribution */}
            <div>
                <table className="w-80 divide-y divide-primary-hover rounded-lg bg-primary text-sm shadow">
                    <caption className="hidden">User Role Distribution</caption>
                    <thead className="bg-primary-active">
                        <tr>
                            <th
                                scope="col"
                                className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                            >
                                Role
                            </th>
                            <th
                                scope="col"
                                className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                            >
                                Count
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-primary-hover text-secondary">
                        {Object.entries(roleDistribution).map(([k, v]) => (
                            <tr key={k} className="h-2 hover:bg-primary-hover">
                                <th className="px-2 py-1.5" scope="row">
                                    {k}
                                </th>
                                <td className="px-2 py-1.5">{v}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
