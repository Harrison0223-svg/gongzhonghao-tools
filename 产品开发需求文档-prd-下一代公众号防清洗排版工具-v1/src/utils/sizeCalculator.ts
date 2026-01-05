
/**
 * HTML 体积计算器
 * 
 * 微信公众号 API 限制：单篇文章内容不得超过 1MB (1024KB)
 * 本工具实时监控生成的 HTML 体积，并在接近限制时给出警告
 */

const MAX_SIZE_KB = 1024;
const MAX_SIZE_BYTES = MAX_SIZE_KB * 1024;

/**
 * 计算 HTML 字符串的字节大小（UTF-8 编码）
 * 
 * @param html - HTML 字符串
 * @returns 包含字节数、KB数、是否超限、百分比的对象
 */
export function calculateSize(html: string) {
  // 使用 Blob 计算 UTF-8 字节数（精确方法）
  const bytes = new Blob([html]).size;
  const kb = bytes / 1024;
  const percentage = (bytes / MAX_SIZE_BYTES) * 100;
  const isOverLimit = bytes > MAX_SIZE_BYTES;

  return {
    bytes,
    kb,
    isOverLimit,
    percentage,
  };
}

/**
 * 检查是否接近限制（超过 80%）
 */
export function isNearLimit(html: string): boolean {
  const { percentage } = calculateSize(html);
  return percentage > 80;
}

/**
 * 获取体积状态（用于 UI 显示）
 */
export function getSizeStatus(html: string): 'safe' | 'warning' | 'danger' {
  const { percentage } = calculateSize(html);
  
  if (percentage > 100) return 'danger';
  if (percentage > 80) return 'warning';
  return 'safe';
}

/**
 * 格式化字节数为人类可读格式
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
