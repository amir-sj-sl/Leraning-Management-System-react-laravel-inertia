import Chart from 'react-apexcharts';
export default function EnrollmentsChartData({ enrollmentsChartData }) {
    // console.log(enrollmentsChartData);
    const options = {
        chart: {
            id: 'basic-bar',
        },
        xaxis: {
            categories: enrollmentsChartData.labels,
        },
    };

    const series = [
        {
            name: 'series-1',
            data: enrollmentsChartData.series,
        },
    ];

    return <Chart options={options} series={series} type="line" width={300} />;
}
