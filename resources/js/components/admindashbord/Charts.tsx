import { useState } from 'react';
import Chart from 'react-apexcharts';

export default function Charts({
    enrollmentsChartData,
    revenueMonthlyChartStats,
    revenueYearlyChartStats,
}) {
    const [options, setOptions] = useState({
        chart: {
            id: 'basic-bar',
        },
        yaxis: {
            labels: {
                formatter: function (value) {
                    return value;
                },
            },
        },
        xaxis: {
            categories: revenueMonthlyChartStats.labels,
        },
    });
    const [series, setSeries] = useState([
        {
            name: 'series-1',
            data: revenueMonthlyChartStats.series,
        },
    ]);
    const [chartType, setChartType] = useState('line');

    const revenueMonthlyChart = () => {
        setOptions({
            chart: {
                id: 'basic-bar',
            },
            yaxis: {
                labels: {
                    formatter: function (value) {
                        return value;
                    },
                },
            },
            xaxis: {
                categories: revenueMonthlyChartStats.labels,
            },
        });

        setSeries([
            {
                name: 'series-1',
                data: revenueMonthlyChartStats.series,
            },
        ]);

        setChartType('line');
    };

    const revenueYearlyChart = () => {
        setOptions({
            chart: {
                id: 'basic-bar',
            },
            yaxis: {
                labels: {
                    formatter: function (value) {
                        return value;
                    },
                },
            },
            xaxis: {
                categories: revenueYearlyChartStats.labels,
            },
        });
        setSeries([
            {
                name: 'series-1',
                data: revenueYearlyChartStats.series,
            },
        ]);

        setChartType('bar');
    };

    const enrollmentChart = () => {
        setOptions({
            chart: {
                id: 'basic-bar',
            },
            yaxis: {
                labels: {
                    formatter: function (value) {
                        return value;
                    },
                },
            },
            xaxis: {
                categories: enrollmentsChartData.labels,
            },
        });
        setSeries([
            {
                name: 'series-1',
                data: enrollmentsChartData.series,
            },
        ]);

        setChartType('line');
    };

    return (
        <>
            <Chart
                options={options}
                series={series}
                type={chartType}
                height="300"
            />
            <div className="flex w-full justify-center">
                <button
                    className="rounded-2xl bg-accent px-2 py-1 text-secondary hover:cursor-pointer hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active"
                    onClick={revenueMonthlyChart}
                >
                    {' '}
                    monthly revenue
                </button>
                <button
                    className="rounded-2xl bg-accent px-2 py-1 text-secondary hover:cursor-pointer hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active"
                    onClick={revenueYearlyChart}
                >
                    {' '}
                    yearly revenue
                </button>
                <button
                    className="rounded-2xl bg-accent px-2 py-1 text-secondary hover:cursor-pointer hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active"
                    onClick={enrollmentChart}
                >
                    {' '}
                    Enrollment
                </button>
            </div>
        </>
    );
}
