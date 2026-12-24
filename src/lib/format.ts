import { marked } from 'marked';
import katex from 'katex';
import type { Block, QSet, Question, QType, SrcRef } from './types';

export const tex = (s: string, display = false) => katex.renderToString(s, { displayMode: display, throwOnError: true, strict: 'ignore' });

export const slug = (s: string) => s.toLocaleLowerCase('tr').replace(/\$[^$]*\$/g, '')
  .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Markdown + $…$ / $$…$$. Formüller derleme sırasında HTML'e çevrilir. */
export function md(src: string, inline = false): string {
  const keep: string[] = [];
  const hold = (h: string) => `\u0001${keep.push(h) - 1}\u0001`;
  const s = src
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => hold(tex(m.trim(), true)))
    .replace(/\$([^$\n]+?)\$/g, (_, m) => hold(tex(m)));
  const html = inline ? (marked.parseInline(s) as string) : (marked.parse(s, { async: false }) as string);
  return html
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, l, t) => `<h${l} id="${slug(t.replace(/\u0001\d+\u0001/g, ''))}">${t}</h${l}>`)
    .replace(/<table>/g, '<div class="tablo"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/\u0001(\d+)\u0001/g, (_, i) => keep[+i]);
}

export function frontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw.replace(/\r/g, ''));
  if (!m) throw new Error('Üst bilgi (---) bulunamadı');
  const meta: Record<string, string> = {};
  for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  return { meta, body: m[2] };
}

/** "F1 s.1-9 | not; L2 s.3 | not" */
export const parseSrc = (s: string): SrcRef[] => s.split(';').map((x) => x.trim()).filter(Boolean).map((x) => {
  const [ref, note = ''] = x.split('|').map((y) => y.trim());
  const [code, ...pages] = ref.split(/\s+/);
  return { code, pages: pages.join(' '), note };
});

const BOX: Record<string, string> = {
  not: 'Not', uyari: 'Sık yapılan hata', neden: 'Neden böyle?', ek: 'Kaynak dışı ek bilgi', formul: 'Temel formül', alternatif: 'Anlamadıysan: başka bir yoldan',
};

export function parseBlocks(body: string): { blocks: Block[]; headings: { id: string; text: string }[] } {
  const blocks: Block[] = [];
  const headings: { id: string; text: string }[] = [];
  let buf: string[] = [];
  const flush = () => {
    const t = buf.join('\n').trim(); buf = [];
    if (!t) return;
    for (const m of t.matchAll(/^## (.+)$/gm)) headings.push({ id: slug(m[1]), text: m[1].replace(/\$[^$]*\$/g, '').trim() });
    blocks.push({ kind: 'html', html: md(t) });
  };
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (l.startsWith('@@ ')) {
      flush();
      const m = /^@@ (\S+)\s*(\{.*\})?$/.exec(l.trim())!;
      blocks.push({ kind: 'arac', id: m[1], props: m[2] ? JSON.parse(m[2]) : {} });
    } else if (l.startsWith(':::')) {
      flush();
      const m = /^:::(\w+)\s*(.*)$/.exec(l)!;
      const inner: string[] = [];
      while (++i < lines.length && lines[i].trim() !== ':::') inner.push(lines[i]);
      if (i >= lines.length) throw new Error(`Kapanmayan blok: ${l}`);
      if (m[1] === 'ornek') {
        const [title, src] = m[2].split(' :: ');
        const parts = inner.join('\n').split(/^== /m);
        blocks.push({
          kind: 'ornek', title: md(title, true), src, problem: md(parts[0].trim()),
          steps: parts.slice(1).map((p) => { const [t, ...r] = p.split('\n'); return { title: md(t.trim(), true), html: md(r.join('\n').trim()) }; }),
        });
      } else {
        if (!(m[1] in BOX)) throw new Error(`Bilinmeyen kutu: ${m[1]}`);
        blocks.push({ kind: 'box', box: m[1] as 'not', title: m[2] ? md(m[2], true) : BOX[m[1]], html: md(inner.join('\n')) });
      }
    } else buf.push(l);
  }
  flush();
  return { blocks, headings };
}

/** Soru metni biçimi için bkz. README → "İçerik ekleme". */
export function parseQuestions(raw: string, base: { idPrefix: string; topic: string; unit: number; set: QSet }): Question[] {
  return raw.split(/^\?\? /m).slice(1).map((chunk, i) => {
    const [head, ...rest] = chunk.split('\n');
    const [type, level, topic] = head.trim().split(/\s+/);
    const q: Question = {
      id: `${base.idPrefix}${i + 1}`, type: type as QType, level: Number(level) as 1, text: '', hint: '', sol: [],
      topic: topic ?? base.topic, unit: base.unit, set: base.set,
    };
    const text: string[] = [];
    let last: 'text' | 'sol' | 'hint' = 'text';
    for (const l of rest) {
      const kv = /^(ans|v|var|hint|sol|bad|src): ?(.*)$/.exec(l);
      if (kv) {
        const [, k, x] = kv;
        if (k === 'ans') q.ans = x.trim();
        else if (k === 'v') q.verify = x.trim();
        else if (k === 'var') q.v = x.trim();
        else if (k === 'src') q.src = x.trim();
        else if (k === 'hint') { q.hint = x; last = 'hint'; }
        else if (k === 'sol') { q.sol = x.split(' ;; ').map((y) => y.trim()); last = 'sol'; }
        else { const [val, why] = x.split(' :: '); (q.bad ??= []).push({ val: val.trim(), why }); }
      } else if (/^[+-] /.test(l)) {
        const [t, why] = l.slice(2).split(' :: ');
        (q.opts ??= []).push({ text: t.trim(), ok: l[0] === '+', ...(why ? { why } : {}) });
      } else if (last === 'text') text.push(l);
      else if (l.trim() && !l.startsWith('%%')) throw new Error(`${q.id}: beklenmeyen satır: ${l}`);
    }
    q.text = text.join('\n').trim();
    return q;
  });
}
