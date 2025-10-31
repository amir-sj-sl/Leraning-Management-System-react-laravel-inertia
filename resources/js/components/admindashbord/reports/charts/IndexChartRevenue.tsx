import Chart from 'react-apexcharts';

export default function IndexChartRevenue({ chartsStatts }) {
    // console.log(chartsStatts);
    const Options = {
        title: {
            text: 'Revenue',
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
            categories: Object.keys(chartsStatts),
        },
    };

    const Series = [
        {
            name: 'series-1',
            data: Object.values(chartsStatts),
        },
    ];
    return (
        <div>
            <Chart options={Options} series={Series} type="line" />
        </div>
    );
}
