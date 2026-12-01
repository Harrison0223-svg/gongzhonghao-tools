export async function copyArticle(html: string): Promise<void> {
  const template = document.createElement('template');
  template.innerHTML = html;
  const text = template.content.textContent ?? '';

  // Chromium's async clipboard can resolve fragment URLs against the editor URL.
  // A native copy event preserves the article's original link and table markup.
  let copied = false;
  const onCopy = (event: ClipboardEvent) => {
    if (!event.clipboardData) return;
    event.clipboardData.setData('text/html', html);
    event.clipboardData.setData('text/plain', text);
    event.preventDefault();
    copied = true;
  };
  document.addEventListener('copy', onCopy);
  try {
    if (document.execCommand?.('copy') && copied) return;
  } catch {
    // A browser can disable execCommand while providing the async clipboard API.
  } finally {
    document.removeEventListener('copy', onCopy);
  }

  if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
    throw new Error('Clipboard write unavailable');
  }
  await navigator.clipboard.write([new ClipboardItem({
    'text/html': new Blob([html], { type: 'text/html' }),
    'text/plain': new Blob([text], { type: 'text/plain' }),
  })]);
}
