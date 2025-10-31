import Chart from 'react-apexcharts';

export default function RevenueYearlyChart({ revenueYearlyChartStats }) {
    const options = {
        chart: {
            id: 'basic-bar',
        },
        xaxis: {
            categories: revenueYearlyChartStats.labels,
        },
    };

    const series = [
        {
            name: 'series-1',
            data: revenueYearlyChartStats.series,
        },
    ];

    return <Chart options={options} series={series} type="bar" width={300} />;
}
