
import React, { useState, useCallback, useMemo } from 'react';
import './App.css';
import Editor from './components/Editor';
import Preview from './components/Preview';
import Toolbar from './components/Toolbar';
import { renderMarkdown } from './utils/renderer';
import { shieldAutoLinks } from './utils/shield';
import { calculateSize } from './utils/sizeCalculator';
import { loadDraft, saveDraft } from './utils/persistence';

const exampleMarkdown = `# 欢迎使用 Juya-Engine Pro 🎨

这是一款**专为微信公众号**设计的防清洗排版工具。

## 核心特性

- ✅ 全原子内联样式
- ✅ 防转链保护 #123
- ✅ 中文排版优化
- ✅ 1MB体积预警

> 💡 提示：这是一段引用文本，样式完全内联，不会被微信清洗

### 代码高亮

\`\`\`javascript
const hello = "world";
console.log("Juya-Engine Pro");
\`\`\`

行内代码：\`const x = 42;\`

### 表格渲染

| 功能 | 状态 | 说明 |
|------|------|------|
| 内联样式 | ✅ | 完全支持 |
| 防转链 | ✅ | Unicode屏蔽 |
| 体积检测 | ✅ | 实时监控 |

---

**开始编辑吧！** 左侧输入Markdown，右侧实时预览效果。
`;

function App() {
  const [markdown, setMarkdown] = useState(() => loadDraft(exampleMarkdown));
  const [saveFailed, setSaveFailed] = useState(false);
  const [previewMode, setPreviewMode] = useState<'mobile' | 'desktop'>('mobile');
  const [showStats, setShowStats] = useState(true);

  const renderedHtml = useMemo(() => {
    const html = renderMarkdown(markdown);
    return shieldAutoLinks(html);
  }, [markdown]);

  const stats = useMemo(() => {
    return calculateSize(renderedHtml);
  }, [renderedHtml]);

  const handleCopy = useCallback(() => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = renderedHtml;
    document.body.appendChild(tempDiv);

    const range = document.createRange();
    range.selectNodeContents(tempDiv);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);

    try {
      document.execCommand('copy');
      alert('✅ 已复制到剪贴板！\n\n可直接粘贴到微信公众号后台\n样式已经过防清洗处理');
    } catch (err) {
      alert('❌ 复制失败，请手动选择复制');
    }

    document.body.removeChild(tempDiv);
  }, [renderedHtml]);

  const handleExport = useCallback(() => {
    const blob = new Blob([renderedHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `juya-${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [renderedHtml]);

  const handleEdit = useCallback((value: string) => {
    setMarkdown(value);
    setSaveFailed(!saveDraft(value));
  }, []);

  return (
    <div className="app">
      <Toolbar
        onCopy={handleCopy}
        onExport={handleExport}
        previewMode={previewMode}
        onPreviewModeChange={setPreviewMode}
        stats={stats}
        showStats={showStats}
        onToggleStats={() => setShowStats(!showStats)}
      />
      {saveFailed && <p role="status">草稿未能保存到浏览器。离开前请复制编辑框中的内容。</p>}
      <div className="main-content">
        <Editor value={markdown} onChange={handleEdit} />
        <Preview html={renderedHtml} mode={previewMode} showStats={showStats} stats={stats} />
      </div>
    </div>
  );
}

export default App;
