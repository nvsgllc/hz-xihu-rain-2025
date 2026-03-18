const DATA_URL = './data/precipitation-2025.json';

async function main() {
  try {
    const res = await fetch(DATA_URL);
    const data = await res.json();
    renderCharts(data);
  } catch (err) {
    console.error('Failed to load data', err);
  }
}

function renderCharts(payload) {
  const daily = payload.daily || [];

  const dates = daily.map(d => d.date);
  const values = daily.map(d => d.precip_mm);

  // aggregate by month
  const monthlyMap = new Map();
  for (const { date, precip_mm } of daily) {
    const month = date.slice(0, 7); // YYYY-MM
    monthlyMap.set(month, (monthlyMap.get(month) || 0) + precip_mm);
  }
  const months = Array.from(monthlyMap.keys());
  const monthValues = months.map(m => Number(monthlyMap.get(m).toFixed(1)));

  const dailyChart = echarts.init(document.getElementById('daily-chart'));
  const monthlyChart = echarts.init(document.getElementById('monthly-chart'));

  const dailyOption = {
    backgroundColor: 'transparent',
    textStyle: { color: '#e5e7eb' },
    tooltip: {
      trigger: 'axis',
      formatter: params => {
        const p = params[0];
        return `${p.axisValue}<br/>降水量：${p.data} mm`;
      }
    },
    grid: { left: 40, right: 20, top: 30, bottom: 40 },
    xAxis: {
      type: 'category',
      data: dates,
      axisLabel: {
        color: '#9ca3af',
        formatter: value => value.slice(5), // MM-DD
        interval: Math.floor(dates.length / 12)
      },
      axisLine: { lineStyle: { color: '#4b5563' } }
    },
    yAxis: {
      type: 'value',
      name: 'mm',
      axisLabel: { color: '#9ca3af' },
      splitLine: { lineStyle: { color: 'rgba(75,85,99,0.4)' } }
    },
    series: [
      {
        name: '逐日降水量',
        type: 'line',
        data: values,
        smooth: true,
        showSymbol: false,
        lineStyle: { color: '#38bdf8', width: 1.8 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(56,189,248,0.35)' },
            { offset: 1, color: 'rgba(15,23,42,0.05)' }
          ])
        }
      }
    ]
  };

  const monthlyOption = {
    backgroundColor: 'transparent',
    textStyle: { color: '#e5e7eb' },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: params => {
        const p = params[0];
        return `${p.axisValue} 月<br/>累计降水：${p.data} mm`;
      }
    },
    grid: { left: 40, right: 20, top: 30, bottom: 40 },
    xAxis: {
      type: 'category',
      data: months.map(m => m.slice(5)), // MM
      axisLabel: { color: '#9ca3af' },
      axisLine: { lineStyle: { color: '#4b5563' } }
    },
    yAxis: {
      type: 'value',
      name: 'mm',
      axisLabel: { color: '#9ca3af' },
      splitLine: { lineStyle: { color: 'rgba(75,85,99,0.4)' } }
    },
    series: [
      {
        name: '月累计降水量',
        type: 'bar',
        data: monthValues,
        barWidth: '55%',
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#22c55e' },
            { offset: 1, color: '#16a34a' }
          ])
        }
      }
    ]
  };

  dailyChart.setOption(dailyOption);
  monthlyChart.setOption(monthlyOption);

  window.addEventListener('resize', () => {
    dailyChart.resize();
    monthlyChart.resize();
  });
}

main();
