// H1处理器
export function parseH1(node) {
  return {
    type: 'h1',
    content: node.textContent.trim(),
    style: {
      fontSize: '36px',
      fontFamily: 'PuHuiTi, PingFang SC, Microsoft YaHei, sans-serif',
      fontWeight: 'bold'
    }
  }
}

// H2处理器(章节分隔符)
export function parseH2(node) {
  const sectionName = node.textContent.trim()
  return {
    type: 'h2',
    content: sectionName,
    style: {
      fontSize: '28px',
      fontWeight: 'bold',
      borderBottom: '2px solid #333',
      paddingBottom: '10px',
      marginTop: '30px',
      marginBottom: '20px'
    }
  }
}

// H3处理器
export function parseH3(node) {
  return {
    type: 'h3',
    content: node.textContent.trim(),
    style: {
      fontSize: '20px',
      color: '#000',
      fontWeight: 'bold'
    }
  }
}

// chapter-summary处理器
export function parseChapterSummary(node) {
  return {
    type: 'chapter-summary',
    content: node.innerHTML, // 保留内部HTML结构
    style: {
      fontSize: '20px',
      color: '#000'
    }
  }
}

// sunmao-text处理器
export function parseSunmaoText(node) {
  // 提取内容,处理strong标签
  const content = node.innerHTML

  return {
    type: 'sunmao-text',
    content: content,
    style: {
      fontSize: '20px',
      color: 'rgb(140, 140, 140)'
    }
  }
}

// graph-bar处理器
export function parseGraphBar(node) {
  try {
    const jsonData = JSON.parse(node.textContent.trim())
    return {
      type: 'graph-bar',
      data: jsonData,
      chartType: 'bar'
    }
  } catch (e) {
    console.error('解析柱状图数据失败:', e)
    return {
      type: 'error',
      content: `<div style="color: red;">解析柱状图数据失败: ${e.message}</div>`
    }
  }
}

// graph-pie处理器
export function parseGraphPie(node) {
  try {
    const jsonData = JSON.parse(node.textContent.trim())
    return {
      type: 'graph-pie',
      data: jsonData,
      chartType: 'pie'
    }
  } catch (e) {
    console.error('解析饼图数据失败:', e)
    return {
      type: 'error',
      content: `<div style="color: red;">解析饼图数据失败: ${e.message}</div>`
    }
  }
}

// table处理器
export function parseTable(node) {
  return {
    type: 'table',
    content: node.outerHTML // 保留原始表格HTML
  }
}

// p标签处理器
export function parseP(node) {
  return {
    type: 'p',
    content: node.innerHTML,
    style: {
      color: '#666',
      fontSize: '14px'
    }
  }
}
