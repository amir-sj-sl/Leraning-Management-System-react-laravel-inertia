import Chart from 'react-apexcharts';

export default function UserReportsChart({ growthChart }) {
    console.log(growthChart);
    console.log(Object.keys(growthChart));
    console.log(Object.values(growthChart));
    const options = {
        chart: {
            id: 'basic-bar',
        },
        xaxis: {
            categories: growthChart.labels,
        },
    };

    const series = [
        {
            name: 'series-1',
            data: growthChart.series,
        },
    ];

    return (
        <section className="flex">
            <Chart options={options} series={series} type="line" width={500} />
            <Chart options={options} series={series} type="line" width={500} />
        </section>
    );
}
