import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Preview from '../src/components/Preview';
import { calculateSize } from '../src/utils/sizeCalculator';

function renderSize(bytes: number) {
  return renderToStaticMarkup(createElement(Preview, {
    html: '',
    mode: 'mobile',
    showStats: true,
    stats: calculateSize('x'.repeat(bytes)),
  }));
}

describe('preview capacity warning', () => {
  it('announces the 80% warning even when the displayed size rounds to the same value', () => {
    const firstWarningByte = Math.floor(0.8 * 1024 ** 2) + 1;
    const safe = renderSize(firstWarningByte - 1);
    const caution = renderSize(firstWarningByte);

    expect(safe).toContain('819.20 KB / 1024 KB');
    expect(caution).toContain('819.20 KB / 1024 KB');
    expect(safe).toContain('role="status"></div>');
    expect(caution).toContain('role="status">接近容量上限</div>');
  });

  it('distinguishes the exact capacity limit from going one byte over', () => {
    const limit = 1024 ** 2;
    const atLimit = renderSize(limit);
    const overLimit = renderSize(limit + 1);

    expect(atLimit).toContain('1024.00 KB / 1024 KB');
    expect(overLimit).toContain('1024.00 KB / 1024 KB');
    expect(atLimit).toContain('role="status">接近容量上限</div>');
    expect(overLimit).toContain('role="status">已超过容量上限</div>');
  });
});
