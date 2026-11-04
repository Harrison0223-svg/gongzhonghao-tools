import { describe, it, expect } from 'vitest';
import { renderMarkdown } from '../src/utils/renderer';
import { shieldAutoLinks, cleanAttributes } from '../src/utils/shield';

describe('shield', () => {
  it('inserts word joiner between # and digits', () => {
    expect(shieldAutoLinks('#123')).toBe('#\u2060123');
  });
  it('strips class and id', () => {
    expect(cleanAttributes('<p class="a" id="b" style="x">')).toBe('<p style="x">');
  });
});

describe('renderMarkdown', () => {
  it('inlines styles on headings and paragraphs', () => {
    const html = renderMarkdown('# 标题\n\n正文 **加粗**');
    expect(html).toMatch(/<h1 style="[^"]+">标题<\/h1>/);
    expect(html).toMatch(/<p style="[^"]+">/);
    expect(html).toMatch(/<strong style="[^"]+">加粗<\/strong>/);
    expect(html).not.toMatch(/class=/);
  });
  it('escapes code blocks', () => {
    expect(renderMarkdown('```js\n<b>\n```')).toContain('&lt;b&gt;');
  });
});

describe('lists, tables, links', () => {
  it('renders nested inline markup in lists', () => {
    const html = renderMarkdown('- a **b**\n- c');
    expect(html).toMatch(/<li style="[^"]+">a <strong/);
  });
  it('renders tables and links', () => {
    const html = renderMarkdown('|x|y|\n|-|-|\n|1|[l](http://a.b)|');
    expect(html).toMatch(/<th style/);
    expect(html).toMatch(/<td style="[^"]+"><a href="http:\/\/a.b"/);
  });
});
