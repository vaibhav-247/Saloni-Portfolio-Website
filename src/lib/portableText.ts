import type { PortableBlock, PortableMarkDef } from './types';

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeHref(href?: string) {
  if (!href) return '';
  if (href.startsWith('/') || href.startsWith('#') || href.startsWith('mailto:')) return href;
  try {
    const url = new URL(href);
    if (url.protocol === 'http:' || url.protocol === 'https:') return href;
  } catch {
    return '';
  }
  return '';
}

function renderMarks(text: string, marks: string[] = [], markDefs: PortableMarkDef[] = []) {
  let html = escapeHtml(text);
  const definitions = Array.isArray(markDefs) ? markDefs : [];
  for (const mark of Array.isArray(marks) ? marks : []) {
    if (typeof mark !== 'string') continue;
    if (mark === 'strong') html = `<strong>${html}</strong>`;
    else if (mark === 'em') html = `<em>${html}</em>`;
    else {
      const def = definitions.find((item) => item?._key === mark);
      const href = safeHref(typeof def?.href === 'string' ? def.href : '');
      if (href) html = `<a href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${html}</a>`;
    }
  }
  return html;
}

function renderBlock(block: PortableBlock) {
  const children = Array.isArray(block.children) ? block.children : [];
  const inner = children
    .map((child) => renderMarks(typeof child?.text === 'string' ? child.text : '', child?.marks, block.markDefs))
    .join('');

  if (block.listItem === 'bullet') return `<li>${inner}</li>`;
  if (block.listItem === 'number') return `<li>${inner}</li>`;
  if (block.style === 'h2') return `<h2>${inner}</h2>`;
  if (block.style === 'h3') return `<h3>${inner}</h3>`;
  if (block.style === 'blockquote') return `<blockquote>${inner}</blockquote>`;
  return `<p>${inner}</p>`;
}

export function renderPortableText(value: PortableBlock[] | string | undefined | null) {
  try {
    if (!value) return '';
    if (typeof value === 'string') {
      return value
        .split(/\n{2,}/)
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join('');
    }
    if (!Array.isArray(value)) return '';

    const html: string[] = [];
    let listType: 'bullet' | 'number' | null = null;

    const closeList = () => {
      if (listType === 'bullet') html.push('</ul>');
      if (listType === 'number') html.push('</ol>');
      listType = null;
    };

    for (const block of value) {
      if (!block || typeof block !== 'object') continue;
      if (block._type && block._type !== 'block') continue;
      const nextList = block.listItem === 'bullet' || block.listItem === 'number' ? block.listItem : null;
      if (nextList !== listType) {
        closeList();
        if (nextList === 'bullet') html.push('<ul>');
        if (nextList === 'number') html.push('<ol>');
        listType = nextList;
      }
      html.push(renderBlock(block));
    }
    closeList();
    return html.join('');
  } catch {
    return '';
  }
}

export function paragraphs(texts: string[]): PortableBlock[] {
  return texts.map((text, index) => ({
    _type: 'block',
    _key: `p${index}`,
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: `s${index}`, text, marks: [] }],
  }));
}
