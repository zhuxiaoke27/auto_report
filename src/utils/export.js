export function exportHTML(content, parsedContent = []) {
  if (!content || content.trim() === '') {
    alert('内容为空,无法导出')
    return
  }

  try {
    const blob = new Blob([content], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url

    // 从parsedContent中提取h1标题
    let title = 'report'
    const h1Item = parsedContent.find(item => item.type === 'h1')
    if (h1Item && h1Item.content) {
      // 清理标题中的特殊字符，只保留中文、英文、数字、下划线和短横线
      title = h1Item.content
        .replace(/[^\u4e00-\u9fa5a-zA-Z0-9_-\s]/g, '')
        .replace(/\s+/g, '_')
        .trim()

      // 如果清理后为空，使用默认值
      if (!title) {
        title = 'report'
      }
    }

    // 生成日期格式 YYYY-MM-DD
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    const dateStr = `${year}-${month}-${day}`

    // 生成文件名: 标题-日期.html
    link.download = `${title}-${dateStr}.html`

    // 触发下载
    document.body.appendChild(link)
    link.click()

    // 清理
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('导出失败:', error)
    alert('导出失败,请查看控制台')
  }
}
