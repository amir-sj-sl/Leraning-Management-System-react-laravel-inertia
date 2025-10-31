import AppLayout from '@/layouts/app-layout';
import { usePage } from '@inertiajs/react';
import { breadcrumbs } from '../course/create';

export default function financial() {
    const { /* chartsStatts, */ metricStats } = usePage<SharedData>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full max-w-full bg-primary px-4">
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
                                Past 30 Days Revenue <br />
                            </span>
                            <span>{metricStats.past_30days_revenue}</span>
                        </p>
                    </div>
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Avreage Revenue per User <br />
                            </span>
                            <span>{metricStats.avreage_revenue_per_user}</span>
                        </p>
                    </div>
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Paymants <br />
                            </span>
                            <span>{metricStats.paymants}</span>
                        </p>
                    </div>
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Paymants Average <br />
                            </span>
                            <span>{metricStats.paymants_average}</span>
                        </p>
                    </div>
                    <div className="dashboard-metric-stats-card">
                        <p>
                            <span className="text-accent">
                                Refund Rate <br />
                            </span>
                            <span>{metricStats.refund_rate}</span>
                        </p>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
