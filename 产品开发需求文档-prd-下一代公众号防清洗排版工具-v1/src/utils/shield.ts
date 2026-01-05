
/**
 * Unicode 字符屏蔽器
 * 核心功能：在敏感字符前后插入不可见字符，防止微信自动转链
 */

const WORD_JOINER = '\u2060'; // Unicode Word Joiner (零宽度不换行空格)

/**
 * 防止微信自动转链
 * 
 * 微信会自动将 #123 这样的字符串转换为搜索链接
 * 通过在 # 和数字之间插入不可见字符 U+2060 来规避
 * 
 * 示例：
 * 输入: "#123"
 * 输出: "#​123" (中间有不可见字符)
 */
export function shieldAutoLinks(html: string): string {
  // 匹配 #数字 的模式（如 #123, #456）
  return html.replace(/#(\d+)/g, (match, number) => {
    return `#${WORD_JOINER}${number}`;
  });
}

/**
 * 清理可能被微信清洗的属性
 * 
 * 策略：只保留内联 style 和特定的 data-* 属性
 * 移除所有 class 和 id（微信不支持外部样式表）
 */
export function cleanAttributes(html: string): string {
  // 移除 class 和 id 属性
  let cleaned = html.replace(/\s+(class|id)="[^"]*"/g, '');
  
  return cleaned;
}

/**
 * 压缩 HTML（可选）
 * 
 * 移除标签间的多余空白，减小体积
 * 但保留内容中的必要空格
 */
export function compressHtml(html: string): string {
  return html
    .replace(/>\s+</g, '><')      // 移除标签间空白
    .replace(/\s{2,}/g, ' ')      // 压缩多个空格为一个
    .trim();
}

/**
 * 完整的防清洗处理流程
 */
export function applyShielding(html: string): string {
  let result = html;
  
  // 1. 防转链
  result = shieldAutoLinks(result);
  
  // 2. 清理属性（可选）
  // result = cleanAttributes(result);
  
  // 3. 压缩（可选，可能影响调试）
  // result = compressHtml(result);
  
  return result;
}
