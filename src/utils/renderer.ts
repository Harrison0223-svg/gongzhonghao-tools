
import { marked, Renderer } from 'marked';
import { articleHtml } from './articleHtml';
import { juyaStyles } from './styles';

// 自定义渲染器 - 实现全原子内联样式注入
const renderer = new Renderer();
// marked >=13 passes tokens; inline children must be parsed via this.parser
type Tok = { tokens?: any[]; text: string; [k: string]: any };
const inl = (r: any, t: Tok) => (t.tokens ? r.parser.parseInline(t.tokens) : t.text);

// 标题渲染 (H1-H6)
renderer.heading = function (t) {
  const { depth } = t; const text = inl(this, t);
  const level = `h${depth}` as keyof typeof juyaStyles;
  const style = juyaStyles[level] || '';
  return `<h${depth} style="${style}">${text}</h${depth}>\n`;
};

// 段落渲染
renderer.paragraph = function (t) {
  const text = inl(this, t);
  return `<p style="${juyaStyles.p}">${text}</p>\n`;
};

// 强调（加粗）渲染 - 修复中文标点边界问题
renderer.strong = function (t) {
  const text = inl(this, t);
  return `<strong style="${juyaStyles.strong}">${text}</strong>`;
};

// 斜体渲染
renderer.em = function (t) {
  const text = inl(this, t);
  return `<em style="${juyaStyles.em}">${text}</em>`;
};

// 删除线渲染
renderer.del = function (t) {
  const text = inl(this, t);
  return `<del style="${juyaStyles.del}">${text}</del>`;
};

// 引用块渲染
renderer.blockquote = function (t) {
  const text = this.parser.parse(t.tokens);
  return `<blockquote style="${juyaStyles.blockquote}">${text}</blockquote>\n`;
};

// 代码块渲染（带语言标签）
renderer.code = ({ text, lang }) => {
  const langLabel = lang 
    ? `<div style="${juyaStyles.codeLang}">${escapeHtml(lang)}</div>` 
    : '';
  return `<div style="${juyaStyles.codeBlock}">${langLabel}<pre style="${juyaStyles.pre}"><code>${escapeHtml(text)}</code></pre></div>\n`;
};

// 行内代码渲染
renderer.codespan = ({ text }) => {
  return `<code style="${juyaStyles.code}">${escapeHtml(text)}</code>`;
};

// 无序列表渲染
renderer.list = function (token) {
  const { ordered, items } = token;
  const tag = ordered ? 'ol' : 'ul';
  const style = ordered ? juyaStyles.ol : juyaStyles.ul;
  const itemsHtml = items.map((item: any) => this.listitem(item)).join('');
  return `<${tag} style="${style}">${itemsHtml}</${tag}>\n`;
};

// 列表项渲染
renderer.listitem = function (item) {
  const text = this.parser.parse(item.tokens, !!item.loose).replace(/^<p[^>]*>|<\/p>\n?$/g, '');
  return `<li style="${juyaStyles.li}">${text}</li>\n`;
};

// 表格渲染（斑马纹效果）
renderer.table = function ({ header, rows }) {
  const headerHtml = `<thead><tr>${header.map((cell: any) => this.tablecell(cell)).join('')}</tr></thead>`;
  const bodyHtml = `<tbody>${rows.map((row, idx) => 
    `<tr style="${idx % 2 === 1 ? juyaStyles.trOdd : ''}">${row.map((cell: any) => this.tablecell(cell)).join('')}</tr>`
  ).join('')}</tbody>`;
  
  return `<table style="${juyaStyles.table}">${headerHtml}${bodyHtml}</table>\n`;
};

// 表格单元格渲染
renderer.tablecell = function (cell) {
  const text = inl(this, cell); const header = cell.header;
  const tag = header ? 'th' : 'td';
  const style = header ? juyaStyles.th : juyaStyles.td;
  return `<${tag} style="${style}">${text}</${tag}>`;
};

// 图片渲染（自动封装为 figure）
renderer.image = ({ href, title, text }) => {
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
  const alt = text ? escapeHtml(text) : '图片';
  const caption = text ? `<figcaption style="${juyaStyles.figcaption}">${alt}</figcaption>` : '';
  
  return `<figure style="${juyaStyles.figure}"><img src="${escapeHtml(href)}" alt="${alt}"${titleAttr} style="${juyaStyles.img}" />${caption}</figure>\n`;
};

// 链接渲染
renderer.link = function (t) {
  const { href, title } = t; const text = inl(this, t);
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
  return `<a href="${escapeHtml(href)}"${titleAttr} style="${juyaStyles.a}">${text}</a>`;
};

// 分割线渲染
renderer.hr = () => {
  return `<hr style="${juyaStyles.hr}" />\n`;
};

// HTML 转义函数（防止 XSS）
function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * 主渲染函数
 * 输入：Markdown 字符串
 * 输出：带全原子内联样式的 HTML
 */
export function renderMarkdown(markdown: string): string {
  marked.setOptions({
    renderer,
    breaks: true,        // 支持 GitHub 风格换行
    gfm: true,           // 启用 GFM
    pedantic: false,
  });

  const html = marked.parse(markdown) as string;
  
  // 使用 section 包裹，模拟 mdnice 的结构
  // data-tool 和 data-version 有助于微信识别
  return articleHtml(`<section style="${juyaStyles.section}" data-tool="juya-engine" data-version="1.0.0">${html}</section>`);
}
