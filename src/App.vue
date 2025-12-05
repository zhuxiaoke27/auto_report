<template>
  <div class="app-container">
    <Toolbar
      @export="handleExport"
      @load-example="handleLoadExample"
      @import-file="handleImportFile"
    />
    <div class="main-content">
      <Editor
        ref="editorRef"
        :initial-content="htmlContent"
        @content-change="handleContentChange"
        @editor-scroll="handleEditorScroll"
      />
      <Preview
        ref="previewRef"
        :html-content="htmlContent"
        :parsed-content="parsedContent"
        @preview-scroll="handlePreviewScroll"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Editor from './components/Editor.vue'
import Preview from './components/Preview.vue'
import Toolbar from './components/Toolbar.vue'
import { parseHTML } from './parsers/htmlParser'
import { exportHTML } from './utils/export'

const htmlContent = ref('')
const parsedContent = ref([])
const editorRef = ref(null)
const previewRef = ref(null)

// 滚动同步标志，防止循环触发
let isEditorScrolling = false
let isPreviewScrolling = false

// 防抖函数
let parseTimer = null
const debounceParse = (content) => {
  if (parseTimer) clearTimeout(parseTimer)
  parseTimer = setTimeout(() => {
    parsedContent.value = parseHTML(content)
  }, 300)
}

// 监听内容变化,实时解析
watch(htmlContent, (newContent) => {
  debounceParse(newContent)
}, { immediate: true })

const handleContentChange = (content) => {
  htmlContent.value = content
}

// 编辑器滚动时同步预览区
const handleEditorScroll = (scrollPercentage) => {
  if (isPreviewScrolling) return
  isEditorScrolling = true

  if (previewRef.value && previewRef.value.syncScroll) {
    previewRef.value.syncScroll(scrollPercentage)
  }

  setTimeout(() => {
    isEditorScrolling = false
  }, 50)
}

// 预览区滚动时同步编辑器
const handlePreviewScroll = (scrollPercentage) => {
  if (isEditorScrolling) return
  isPreviewScrolling = true

  if (editorRef.value && editorRef.value.syncScroll) {
    editorRef.value.syncScroll(scrollPercentage)
  }

  setTimeout(() => {
    isPreviewScrolling = false
  }, 50)
}

const handleExport = () => {
  exportHTML(htmlContent.value, parsedContent.value)
}

const handleLoadExample = async () => {
  try {
    const response = await fetch('/input_example.html')
    const content = await response.text()
    htmlContent.value = content
  } catch (error) {
    console.error('加载示例文件失败:', error)
    alert('加载示例文件失败，请查看控制台')
  }
}

const handleImportFile = (content) => {
  htmlContent.value = content
}
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  display: flex;
  height: calc(100% - 60px);
  overflow: hidden;
}
</style>
