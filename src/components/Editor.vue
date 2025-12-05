<template>
  <div class="editor-container">
    <div ref="editorRef" class="monaco-editor"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as monaco from 'monaco-editor'

const props = defineProps({
  initialContent: String
})

const emit = defineEmits(['content-change', 'editor-scroll'])

const editorRef = ref(null)
let editor = null

onMounted(() => {
  // 初始化Monaco Editor
  editor = monaco.editor.create(editorRef.value, {
    value: props.initialContent || '',
    language: 'html',
    theme: 'vs-light',
    automaticLayout: true,
    minimap: { enabled: false },
    wordWrap: 'on',
    fontSize: 14,
    lineNumbers: 'on',
    scrollBeyondLastLine: false,
    renderWhitespace: 'selection'
  })

  // 监听内容变化
  editor.onDidChangeModelContent(() => {
    emit('content-change', editor.getValue())
  })

  // 监听滚动事件
  editor.onDidScrollChange((e) => {
    if (!editor) return

    const scrollTop = e.scrollTop
    const scrollHeight = editor.getScrollHeight()
    const clientHeight = editor.getLayoutInfo().height

    const maxScroll = scrollHeight - clientHeight
    const scrollPercentage = maxScroll > 0 ? scrollTop / maxScroll : 0

    emit('editor-scroll', scrollPercentage)
  })
})

// 监听初始内容变化(用于加载示例)
watch(() => props.initialContent, (newContent) => {
  if (editor && newContent !== editor.getValue()) {
    editor.setValue(newContent || '')
  }
})

// 同步滚动方法，供父组件调用
const syncScroll = (scrollPercentage) => {
  if (!editor) return

  const scrollHeight = editor.getScrollHeight()
  const clientHeight = editor.getLayoutInfo().height
  const maxScroll = scrollHeight - clientHeight

  const targetScrollTop = Math.max(0, scrollPercentage * maxScroll)

  editor.setScrollTop(targetScrollTop)
}

// 暴露方法给父组件
defineExpose({
  syncScroll
})

onUnmounted(() => {
  editor?.dispose()
})
</script>

<style scoped>
.editor-container {
  width: 50%;
  height: 100%;
  border-right: 1px solid #ddd;
  overflow: hidden;
}

.monaco-editor {
  width: 100%;
  height: 100%;
}
</style>
