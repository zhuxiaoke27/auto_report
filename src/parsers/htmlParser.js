import {
  parseH1,
  parseH2,
  parseH3,
  parseChapterSummary,
  parseSunmaoText,
  parseGraphBar,
  parseGraphPie,
  parseTable,
  parseP
} from './tagHandlers'

export function parseHTML(htmlString) {
  if (!htmlString || htmlString.trim() === '') {
    return []
  }

  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(htmlString, 'text/html')
    const body = doc.body

    const result = []

    // 遍历所有子节点
    for (const node of body.childNodes) {
      // 跳过空文本节点
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent.trim()
        if (text === '') continue
      }

      if (node.nodeType === Node.ELEMENT_NODE) {
        const tagName = node.tagName.toLowerCase()

        let parsedItem = null

        switch (tagName) {
          case 'h1':
            parsedItem = parseH1(node)
            break
          case 'h2':
            parsedItem = parseH2(node)
            break
          case 'h3':
            parsedItem = parseH3(node)
            break
          case 'chapter-summary':
            parsedItem = parseChapterSummary(node)
            break
          case 'sunmao-text':
            parsedItem = parseSunmaoText(node)
            break
          case 'graph-bar':
            parsedItem = parseGraphBar(node)
            break
          case 'graph-pie':
            parsedItem = parseGraphPie(node)
            break
          case 'table':
            parsedItem = parseTable(node)
            break
          case 'p':
            parsedItem = parseP(node)
            break
          default:
            // 未知标签,保留原始HTML
            parsedItem = {
              type: 'raw',
              content: node.outerHTML
            }
        }

        if (parsedItem) {
          result.push(parsedItem)
        }
      }
    }

    return result
  } catch (error) {
    console.error('HTML解析失败:', error)
    return [{
      type: 'error',
      content: `<div style="color: red;">HTML解析失败: ${error.message}</div>`
    }]
  }
}
