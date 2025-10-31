import Chart from 'react-apexcharts';

export default function IndexChartTopCourse({ chartsStatts }) {
    console.log(chartsStatts);
    const categories = chartsStatts[0];
    const data = chartsStatts[1];

    const Options = {
        title: {
            text: 'Top Courses',
            align: 'center',
            offsetY: 10,
            style: {
                fontSize: '1.25rem',
            },
        },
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
            categories: categories,
        },
    };

    const Series = [
        {
            name: 'series-1',
            data: data,
        },
    ];
    return (
        <div>
            <Chart options={Options} series={Series} type="bar" />
        </div>
    );
}
