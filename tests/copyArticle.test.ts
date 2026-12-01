// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { copyArticle } from '../src/utils/copyArticle';

const html = '<section><a href="#123">chapter</a></section>';

afterEach(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(document, 'execCommand');
});

describe('copyArticle', () => {
  it('writes the original markup and plain text to a native copy event', async () => {
    const setData = vi.fn();
    Object.defineProperty(document, 'execCommand', { configurable: true, value: () => {
      const event = new Event('copy', { cancelable: true });
      Object.defineProperty(event, 'clipboardData', { value: { setData } });
      document.dispatchEvent(event);
      return event.defaultPrevented;
    } });
    await copyArticle(html);
    expect(setData.mock.calls).toEqual([['text/html', html], ['text/plain', 'chapter']]);
  });

  it('offers both MIME types through the async API when the copy event is unavailable', async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { write } });
    vi.stubGlobal('ClipboardItem', class {
      constructor(public data: Record<string, Blob>) {}
    });
    await copyArticle(html);
    const [item] = write.mock.calls[0][0];
    expect(item.data['text/html'].size).toBe(new Blob([html]).size);
    expect(item.data['text/plain'].size).toBe(new Blob(['chapter']).size);
  });
});
