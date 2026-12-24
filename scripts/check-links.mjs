// dist/ içindeki bütün iç bağlantıları, dosyaları ve #çapaları denetler.
// Kullanım: node scripts/check-links.mjs [/alt-klasor/]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';

const base = `/${(process.argv[2] ?? '/').replace(/^\/|\/$/g, '')}/`.replace('//', '/'), root = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(root), pages = files.filter((f) => f.endsWith('.html'));
const ids = new Map(pages.map((p) => [p, new Set([...readFileSync(p, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const errors = []; let n = 0;
const check = (from, ref) => {
  if (/^(https?:|mailto:|data:|blob:|#$)/.test(ref)) return;
  n++;
  const [path, hash] = ref.replace(/&amp;/g, '&').split('#'), clean = path.split('?')[0];
  const here = base + from.slice(root.length + 1).replace(/index\.html$/, '');
  const abs = clean === '' ? here : posix.resolve('/', clean.startsWith('/') ? clean : posix.join(posix.dirname(here.endsWith('/') ? here + 'x' : here), clean)) + (clean.endsWith('/') ? '/' : '');
  const full = abs.replace(/\/\/$/, '/');
  if (!full.startsWith(base)) return errors.push(`${from}: "${ref}" alt klasörün (${base}) dışına çıkıyor`);
  let target = join(root, full.slice(base.length));
  if (full.endsWith('/')) target = join(target, 'index.html');
  if (!existsSync(target) || statSync(target).isDirectory()) return errors.push(`${from}: "${ref}" bulunamadı`);
  if (hash && target.endsWith('.html') && !ids.get(target)?.has(decodeURIComponent(hash))) errors.push(`${from}: "${ref}" çapası yok`);
};
for (const p of pages) { const h = readFileSync(p, 'utf8'); for (const m of h.matchAll(/\s(?:href|src|component-url|renderer-url|before-hydration-url)="([^"]*)"/g)) check(p, m[1]); }
for (const p of files.filter((f) => f.endsWith('.css'))) for (const m of readFileSync(p, 'utf8').matchAll(/url\(["']?([^)"']+)["']?\)/g)) check(p, m[1]);
for (const p of files.filter((f) => f.endsWith('.js'))) for (const m of readFileSync(p, 'utf8').matchAll(/(?:from|import)\s*\(?["'`](\.{1,2}\/[^"'`]+)["'`]/g)) check(p, m[1]);

// Bu bir uygulama değil: PWA parçası bulunmamalı
for (const f of files) if (/manifest(\.web)?\.?(json|webmanifest)?$|(^|\/)(sw|service-?worker|workbox[^/]*)\.js$/i.test(f)) errors.push(`PWA dosyası: ${f}`);
for (const f of files.filter((x) => /\.(html|js)$/.test(x))) if (/serviceWorker|beforeinstallprompt|rel="manifest"/.test(readFileSync(f, 'utf8'))) errors.push(`PWA kodu: ${f}`);
console.log(`${pages.length} sayfa, ${n} bağlantı denetlendi (taban: ${base}), ${errors.length} sorun`);
if (errors.length) { console.log([...new Set(errors)].slice(0, 60).join('\n')); process.exit(1); }
