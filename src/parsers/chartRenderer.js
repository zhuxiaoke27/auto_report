import * as echarts from 'echarts'

// 渲染柱状图
export function renderBarChart(container, data) {
  if (!container || !data || !Array.isArray(data) || data.length === 0) {
    console.error('柱状图数据无效')
    return null
  }

  const chart = echarts.init(container)

  try {
    // 提取categories和series
    const categories = Object.keys(data[0].distribution)
    const series = data.map(group => ({
      name: group.group,
      type: 'bar',
      data: categories.map(cat => {
        const value = group.distribution[cat]
        // 确保值是数字
        return typeof value === 'number' ? value : parseFloat(value)
      })
    }))

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: function (params) {
          let result = params[0].name + '<br/>'
          params.forEach(item => {
            result += `${item.marker} ${item.seriesName}: ${item.value}%<br/>`
          })
          return result
        }
      },
      legend: {
        data: data.map(g => g.group),
        top: 10,
        type: 'scroll'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        top: '60px',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: categories,
        axisLabel: {
          interval: 0,
          rotate: 30,
          fontSize: 12
        }
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          formatter: '{value}%'
        }
      },
      series: series
    }

    chart.setOption(option)

    // 响应式调整
    const resizeHandler = () => chart.resize()
    window.addEventListener('resize', resizeHandler)

    // 保存清理函数
    chart._resizeHandler = resizeHandler

    return chart
  } catch (error) {
    console.error('渲染柱状图失败:', error)
    return null
  }
}

// 渲染饼图
export function renderPieChart(container, data) {
  if (!container || !data || !Array.isArray(data) || data.length === 0) {
    console.error('饼图数据无效')
    return null
  }

  const chart = echarts.init(container)

  try {
    const distribution = data[0].distribution
    const pieData = Object.keys(distribution).map(key => ({
      name: key,
      value: distribution[key]
    }))

    const option = {
      tooltip: {
        trigger: 'item',
        formatter: '{b}: {c}% ({d}%)'
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        type: 'scroll'
      },
      series: [
        {
          type: 'pie',
          radius: '60%',
          center: ['60%', '50%'],
          data: pieData,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          },
          label: {
            formatter: '{b}: {c}%'
          }
        }
      ]
    }

    chart.setOption(option)

    // 响应式调整
    const resizeHandler = () => chart.resize()
    window.addEventListener('resize', resizeHandler)

    // 保存清理函数
    chart._resizeHandler = resizeHandler

    return chart
  } catch (error) {
    console.error('渲染饼图失败:', error)
    return null
  }
}
