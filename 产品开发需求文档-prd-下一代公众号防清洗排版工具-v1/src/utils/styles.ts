
/**
 * Juya Styles JSON 协议
 * 全原子内联样式字典 - 每个标签都带有完整的 style 属性
 * 这是防止微信清洗样式的核心机制
 */

export const juyaStyles = {
  // 容器（section 包裹整个文档）
  section: `
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
    font-size: 16px;
    color: #333333;
    line-height: 1.8;
    word-wrap: break-word;
    word-break: break-word;
    text-align: justify;
  `.trim().replace(/\s+/g, ' '),

  // ===== 标题样式 =====
  h1: `
    font-size: 28px;
    font-weight: 700;
    color: #2c3e50;
    margin: 28px 0 18px;
    padding-bottom: 14px;
    border-bottom: 3px solid #667eea;
    line-height: 1.3;
  `.trim().replace(/\s+/g, ' '),

  h2: `
    font-size: 24px;
    font-weight: 700;
    color: #34495e;
    margin: 24px 0 16px;
    padding: 12px 18px;
    background: linear-gradient(90deg, #f0f9ff 0%, #e0f2fe 100%);
    border-left: 5px solid #667eea;
    border-radius: 4px;
    line-height: 1.4;
  `.trim().replace(/\s+/g, ' '),

  h3: `
    font-size: 20px;
    font-weight: 600;
    color: #2c3e50;
    margin: 20px 0 14px;
    padding-left: 14px;
    border-left: 4px solid #a0aec0;
    line-height: 1.4;
  `.trim().replace(/\s+/g, ' '),

  h4: `
    font-size: 18px;
    font-weight: 600;
    color: #4a5568;
    margin: 18px 0 12px;
    line-height: 1.4;
  `.trim().replace(/\s+/g, ' '),

  h5: `
    font-size: 16px;
    font-weight: 600;
    color: #4a5568;
    margin: 16px 0 10px;
    line-height: 1.4;
  `.trim().replace(/\s+/g, ' '),

  h6: `
    font-size: 15px;
    font-weight: 600;
    color: #718096;
    margin: 14px 0 8px;
    line-height: 1.4;
  `.trim().replace(/\s+/g, ' '),

  // ===== 段落 =====
  p: `
    margin: 14px 0;
    line-height: 1.8;
    color: #3a3a3a;
  `.trim().replace(/\s+/g, ' '),

  // ===== 文本样式 =====
  strong: `
    font-weight: 700;
    color: #d63031;
  `.trim().replace(/\s+/g, ' '),

  em: `
    font-style: italic;
    color: #667eea;
  `.trim().replace(/\s+/g, ' '),

  del: `
    text-decoration: line-through;
    color: #999999;
  `.trim().replace(/\s+/g, ' '),

  // ===== 引用块 =====
  blockquote: `
    margin: 18px 0;
    padding: 14px 22px;
    background: #f9fafb;
    border-left: 5px solid #cbd5e0;
    border-radius: 4px;
    color: #4a5568;
    font-style: italic;
  `.trim().replace(/\s+/g, ' '),

  // ===== 代码样式 =====
  code: `
    padding: 3px 7px;
    background: #fee;
    color: #c7254e;
    border-radius: 3px;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: 14px;
  `.trim().replace(/\s+/g, ' '),

  codeBlock: `
    margin: 18px 0;
    background: #282c34;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
  `.trim().replace(/\s+/g, ' '),

  codeLang: `
    padding: 10px 18px;
    background: #21252b;
    color: #abb2bf;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.8px;
  `.trim().replace(/\s+/g, ' '),

  pre: `
    margin: 0;
    padding: 18px;
    overflow-x: auto;
    background: transparent;
    color: #abb2bf;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: 14px;
    line-height: 1.6;
  `.trim().replace(/\s+/g, ' '),

  // ===== 列表样式 =====
  ul: `
    margin: 14px 0;
    padding-left: 28px;
    list-style-type: disc;
  `.trim().replace(/\s+/g, ' '),

  ol: `
    margin: 14px 0;
    padding-left: 28px;
    list-style-type: decimal;
  `.trim().replace(/\s+/g, ' '),

  li: `
    margin: 8px 0;
    line-height: 1.8;
    color: #3a3a3a;
  `.trim().replace(/\s+/g, ' '),

  // ===== 表格样式 =====
  table: `
    margin: 18px 0;
    width: 100%;
    border-collapse: collapse;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  `.trim().replace(/\s+/g, ' '),

  th: `
    padding: 14px 18px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #ffffff;
    font-weight: 600;
    text-align: left;
    border: 1px solid #5a67d8;
  `.trim().replace(/\s+/g, ' '),

  td: `
    padding: 14px 18px;
    background: #ffffff;
    color: #3a3a3a;
    border: 1px solid #e2e8f0;
  `.trim().replace(/\s+/g, ' '),

  // 斑马纹效果
  trOdd: `
    background: #f7fafc;
  `.trim().replace(/\s+/g, ' '),

  // ===== 图片样式 =====
  figure: `
    margin: 24px 0;
    text-align: center;
  `.trim().replace(/\s+/g, ' '),

  img: `
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  `.trim().replace(/\s+/g, ' '),

  figcaption: `
    margin-top: 10px;
    font-size: 14px;
    color: #718096;
    font-style: italic;
  `.trim().replace(/\s+/g, ' '),

  // ===== 链接样式 =====
  a: `
    color: #667eea;
    text-decoration: none;
    border-bottom: 1px solid #667eea;
    transition: all 0.2s ease;
  `.trim().replace(/\s+/g, ' '),

  // ===== 分割线 =====
  hr: `
    margin: 28px 0;
    border: none;
    height: 2px;
    background: linear-gradient(90deg, transparent, #cbd5e0, transparent);
  `.trim().replace(/\s+/g, ' '),
};
