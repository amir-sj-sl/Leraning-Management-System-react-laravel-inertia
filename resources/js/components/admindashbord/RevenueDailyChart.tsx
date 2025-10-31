import Chart from 'react-apexcharts';
export default function RevenueDailyChart({ revenueMonthlyChartStats }) {
    // console.log(revenueMonthlyChartStats);

    const options = {
        chart: {
            id: 'basic-bar',
        },
        xaxis: {
            categories: revenueMonthlyChartStats.labels,
        },
    };

    const series = [
        {
            name: 'series-1',
            data: revenueMonthlyChartStats.series,
        },
    ];

    return <Chart options={options} series={series} type="line" width={300} />;
}
