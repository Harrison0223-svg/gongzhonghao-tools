import DOMPurify from 'dompurify';
import { juyaStyles } from './styles';
import { shieldAutoLinks } from './shield';

const articleStyles = new Set<string>(Object.values(juyaStyles));
const articleTags = [
  'section', 'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 'del', 's', 'u', 'sub', 'sup', 'mark', 'br', 'hr',
  'blockquote', 'pre', 'code', 'ul', 'ol', 'li', 'table', 'thead', 'tbody',
  'tfoot', 'tr', 'th', 'td', 'a', 'figure', 'figcaption', 'img', 'input',
];

function supportedAddress(value: string, image: boolean): boolean {
  if (image && /^data:image\/(?:png|jpeg|gif|webp|avif);base64,[a-z\d+/=\s]+$/i.test(value)) {
    return true;
  }
  try {
    const { protocol } = new URL(value, 'https://article.invalid/');
    return protocol === 'https:' || protocol === 'http:'
      || (!image && (protocol === 'mailto:' || protocol === 'tel:'));
  } catch {
    return false;
  }
}

export function articleHtml(markup: string): string {
  const fragment = DOMPurify.sanitize(markup, {
    RETURN_DOM_FRAGMENT: true,
    ALLOWED_TAGS: articleTags,
    ALLOWED_ATTR: ['style', 'href', 'src', 'title', 'alt', 'colspan', 'rowspan',
      'start', 'type', 'disabled', 'checked', 'data-tool', 'data-version'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  });

  fragment.querySelectorAll('[style]').forEach((element) => {
    if (!articleStyles.has(element.getAttribute('style')!)) element.removeAttribute('style');
  });
  fragment.querySelectorAll('[href], [src]').forEach((element) => {
    for (const attribute of ['href', 'src']) {
      const value = element.getAttribute(attribute);
      if (value !== null && !supportedAddress(value, attribute === 'src')) element.removeAttribute(attribute);
    }
  });
  fragment.querySelectorAll('input').forEach((input) => {
    if (input.type === 'checkbox') input.disabled = true;
    else input.remove();
  });

  const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.parentElement?.closest('code, pre')) node.data = shieldAutoLinks(node.data);
  }
  const container = document.createElement('div');
  container.append(fragment);
  return container.innerHTML;
}
