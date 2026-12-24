import katex from 'katex';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const texHtml = (s: string, display = false) => katex.renderToString(s, { displayMode: display, throwOnError: false, strict: 'ignore' });

/** Tarayıcıda: $…$, $$…$$, **kalın**, *eğik*, `kod`. Metin kaçışlanır. */
export function richHtml(src: string): string {
  const keep: string[] = [];
  const hold = (h: string) => `\u0001${keep.push(h) - 1}\u0001`;
  return esc(src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => hold(texHtml(m, true)))
    .replace(/\$([^$\n]+?)\$/g, (_, m) => hold(texHtml(m))))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\n{2,}/g, '<br><br>')
    .replace(/\u0001(\d+)\u0001/g, (_, i) => keep[+i]);
}
