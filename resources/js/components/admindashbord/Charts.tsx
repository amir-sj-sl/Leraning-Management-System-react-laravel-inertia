import { useState } from 'react';
import Chart from 'react-apexcharts';

export default function Charts({
    enrollmentsChartData,
    revenueMonthlyChartStats,
    revenueYearlyChartStats,
}) {
    const [activeBtn, setActiveBtn] = useState(1);
    const [options, setOptions] = useState({
        chart: {
            id: 'basic-bar',
            zoom: {
                enabled: true,
                allowMouseWheelZoom: false,
            },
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
    console.log(options);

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
                zoom: {
                    enabled: true,
                    allowMouseWheelZoom: false,
                },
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
                zoom: {
                    enabled: true,
                    allowMouseWheelZoom: false,
                },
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
                zoom: {
                    enabled: true,
                    allowMouseWheelZoom: false,
                },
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

    const activeBtnSetter = (number: number) => {
        setActiveBtn(number);
    };

    return (
        <section className="flex flex-col-reverse">
            <Chart
                options={options}
                series={series}
                type={chartType}
                /*                 height="100%"
                 */
            />
            <div className="flex w-full justify-center gap-2 *:sm:px-4 *:sm:py-1">
                <button
                    className={` ${
                        activeBtn == 1
                            ? 'bg-primary-hover text-secondary-hover'
                            : 'bg-primary text-secondary'
                    } text-secondary hover:cursor-pointer hover:bg-primary-hover hover:text-secondary-hover active:bg-primary-active active:text-secondary-active`}
                    onClick={() => {
                        revenueMonthlyChart();
                        activeBtnSetter(1);
                    }}
                >
                    {' '}
                    monthly revenue
                </button>
                <button
                    className={` ${
                        activeBtn == 2
                            ? 'bg-primary-hover text-secondary-hover'
                            : 'bg-primary text-secondary'
                    } text-secondary hover:cursor-pointer hover:bg-primary-hover hover:text-secondary-hover active:bg-primary-active active:text-secondary-active`}
                    onClick={() => {
                        revenueYearlyChart();
                        activeBtnSetter(2);
                    }}
                >
                    {' '}
                    yearly revenue
                </button>
                <button
                    className={` ${
                        activeBtn == 3
                            ? 'bg-primary-hover text-secondary-hover'
                            : 'bg-primary text-secondary'
                    } text-secondary hover:cursor-pointer hover:bg-primary-hover hover:text-secondary-hover active:bg-primary-active active:text-secondary-active`}
                    onClick={() => {
                        enrollmentChart();
                        activeBtnSetter(3);
                    }}
                >
                    {' '}
                    Enrollment
                </button>
            </div>
        </section>
    );
}

/* export function ChartBtn () {
    return (
        <button
            className="rounded-2xl bg-accent px-2 py-1 text-secondary hover:cursor-pointer hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active"
            onClick={revenueYearlyChart}
        >
            {' '}
            yearly revenue
        </button>
    );
} */

/* export const ChartBtnList {
        'monthly revenue' : revenueMonthlyChart,
        'yearly revenue' : revenueYearlyChart,
        'Enrollment' : enrollmentChart,
} */
