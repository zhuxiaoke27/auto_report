<template>
  <div class="toolbar">
    <h2>HTML预览与编辑器</h2>
    <div class="actions">
      <input
        ref="fileInputRef"
        type="file"
        accept=".html,.htm"
        @change="handleFileChange"
        style="display: none"
      />
      <button @click="handleImport" class="btn btn-secondary">
        导入 HTML
      </button>
      <button @click="handleLoadExample" class="btn btn-secondary">
        加载示例
      </button>
      <button @click="handleExport" class="btn btn-primary">
        导出 HTML
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['export', 'load-example', 'import-file'])

const fileInputRef = ref(null)

const handleExport = () => {
  emit('export')
}

const handleLoadExample = () => {
  emit('load-example')
}

const handleImport = () => {
  fileInputRef.value?.click()
}

const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const content = e.target.result
    emit('import-file', content)
  }
  reader.onerror = () => {
    alert('读取文件失败')
  }
  reader.readAsText(file, 'UTF-8')

  // 清空input，允许重复选择同一文件
  event.target.value = ''
}
</script>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
  height: 60px;
}

.toolbar h2 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.actions {
  display: flex;
  gap: 10px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.btn-primary {
  background: #1890ff;
  color: white;
}

.btn-primary:hover {
  background: #40a9ff;
}

.btn-secondary {
  background: #fff;
  color: #333;
  border: 1px solid #ddd;
}

.btn-secondary:hover {
  background: #f5f5f5;
  border-color: #bbb;
}
</style>
