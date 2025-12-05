<template>
  <div class="preview-container" ref="previewRef">
    <div
      v-for="(item, index) in parsedContent"
      :key="index"
      class="preview-item"
    >
      <!-- h1标题 -->
      <div v-if="item.type === 'h1'" class="preview-h1" :style="item.style">
        {{ item.content }}
      </div>

      <!-- h2章节分隔符 -->
      <div v-else-if="item.type === 'h2'" class="preview-h2" :style="item.style">
        {{ item.content }}
      </div>

      <!-- h3小标题 -->
      <div v-else-if="item.type === 'h3'" class="preview-h3" :style="item.style">
        {{ item.content }}
      </div>

      <!-- chapter-summary章节摘要 -->
      <div
        v-else-if="item.type === 'chapter-summary'"
        class="preview-chapter-summary"
        :style="item.style"
        v-html="item.content"
      ></div>

      <!-- sunmao-text文本内容 -->
      <div
        v-else-if="item.type === 'sunmao-text'"
        class="preview-sunmao-text"
        :style="item.style"
        v-html="item.content"
      ></div>

      <!-- p段落 -->
      <div
        v-else-if="item.type === 'p'"
        class="preview-p"
        :style="item.style"
        v-html="item.content"
      ></div>

      <!-- table表格 -->
      <div
        v-else-if="item.type === 'table'"
        class="preview-table"
        v-html="item.content"
      ></div>

      <!-- graph-bar柱状图 -->
      <div
        v-else-if="item.type === 'graph-bar'"
        class="chart-container"
        :data-chart-type="item.chartType"
        :data-chart-data="JSON.stringify(item.data)"
        :ref="el => setChartRef(el, item, index)"
      ></div>

      <!-- graph-pie饼图 -->
      <div
        v-else-if="item.type === 'graph-pie'"
        class="chart-container"
        :data-chart-type="item.chartType"
        :data-chart-data="JSON.stringify(item.data)"
        :ref="el => setChartRef(el, item, index)"
      ></div>

      <!-- 未知类型,保留原始HTML -->
      <div v-else v-html="item.content"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import '../styles/preview.css'
import { renderBarChart, renderPieChart } from '../parsers/chartRenderer'

const props = defineProps({
  parsedContent: Array,
  htmlContent: String
})

const emit = defineEmits(['preview-scroll'])

const previewRef = ref(null)
const chartRefs = ref([])
const chartInstances = ref([])

// 设置图表引用
const setChartRef = (el, item, index) => {
  if (el) {
    chartRefs.value[index] = { el, item }
  }
}

// 渲染所有图表
const renderCharts = () => {
  // 销毁旧图表实例
  chartInstances.value.forEach(chart => {
    if (chart && typeof chart.dispose === 'function') {
      chart.dispose()
    }
  })
  chartInstances.value = []

  // 渲染新图表
  chartRefs.value.forEach((ref, index) => {
    if (ref && ref.el) {
      const { el, item } = ref
      try {
        let chart = null
        if (item.type === 'graph-bar') {
          chart = renderBarChart(el, item.data)
        } else if (item.type === 'graph-pie') {
          chart = renderPieChart(el, item.data)
        }
        if (chart) {
          chartInstances.value[index] = chart
        }
      } catch (error) {
        console.error('渲染图表失败:', error)
      }
    }
  })
}

// 滚动事件处理
const handleScroll = () => {
  if (!previewRef.value) return

  const scrollTop = previewRef.value.scrollTop
  const scrollHeight = previewRef.value.scrollHeight
  const clientHeight = previewRef.value.clientHeight

  const maxScroll = scrollHeight - clientHeight
  const scrollPercentage = maxScroll > 0 ? scrollTop / maxScroll : 0

  emit('preview-scroll', scrollPercentage)
}

// 同步滚动方法，供父组件调用
const syncScroll = (scrollPercentage) => {
  if (!previewRef.value) return

  const scrollHeight = previewRef.value.scrollHeight
  const clientHeight = previewRef.value.clientHeight
  const maxScroll = scrollHeight - clientHeight

  const targetScrollTop = Math.max(0, scrollPercentage * maxScroll)

  previewRef.value.scrollTop = targetScrollTop
}

// 监听解析内容变化
watch(() => props.parsedContent, async () => {
  chartRefs.value = []
  await nextTick()
  renderCharts()
}, { deep: true })

// 组件挂载时添加滚动监听
onMounted(() => {
  if (previewRef.value) {
    previewRef.value.addEventListener('scroll', handleScroll)
  }
})

// 组件卸载时销毁图表和移除监听
onUnmounted(() => {
  chartInstances.value.forEach(chart => {
    if (chart && typeof chart.dispose === 'function') {
      chart.dispose()
    }
  })

  if (previewRef.value) {
    previewRef.value.removeEventListener('scroll', handleScroll)
  }
})

// 暴露方法给父组件
defineExpose({
  syncScroll
})
</script>

<style scoped>
.preview-container {
  width: 50%;
  height: 100%;
  overflow-y: auto;
  padding: 20px;
  background: #fff;
}

.preview-item {
  margin-bottom: 10px;
}

/* 滚动条样式 */
.preview-container::-webkit-scrollbar {
  width: 8px;
}

.preview-container::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.preview-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.preview-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
