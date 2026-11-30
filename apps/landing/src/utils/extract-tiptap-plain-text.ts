import { parseTiptapContent, TiptapJsonNode } from '@infiniteuny/infinity-utils';

function collectNodeText(node: TiptapJsonNode): string {
  if (node.type === 'text') {
    return node.text ?? '';
  }

  if (node.type === 'hardBreak') {
    return ' ';
  }

  if (!Array.isArray(node.content) || node.content.length === 0) {
    return '';
  }

  const childrenText = node.content.map(collectNodeText).filter(Boolean).join('');
  const isBlock =
    node.type === 'paragraph' ||
    node.type === 'heading' ||
    node.type === 'blockquote' ||
    node.type === 'listItem' ||
    node.type === 'codeBlock';

  return isBlock ? `${childrenText} ` : childrenText;
}

export function extractTiptapPlainText(value: string | null | undefined, maxLength = 160): string {
  const parsed = parseTiptapContent(value);
  if (parsed.kind === 'empty') {
    return '';
  }

  const normalized = collectNodeText(parsed.doc).replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}
