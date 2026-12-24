import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Locator, type Page } from '@playwright/test';
import type { Question } from '../../src/lib/types';
import { WIDGETS } from '../../src/widgets/list';

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk('dist').filter((f) => f.endsWith('index.html')).map((f) => f.slice(5).replace(/index\.html$/, '')).sort();
const bank = new Map((JSON.parse(readFileSync('dist/data/questions.json', 'utf8')) as Question[]).map((q) => [q.id, q]));

function watch(page: Page) {
  const errs: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  page.on('pageerror', (e) => errs.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) errs.push(`${r.status()} ${r.url()}`); });
  return errs;
}
const hydrated = (page: Page) => page.waitForFunction(() => !document.querySelector('astro-island[ssr][client="load"]'));
async function scrollAll(page: Page) {
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
}
/** Sayfadan taşan öğeler (kendi içinde kaydırılan kutular hariç) */
const overflow = (page: Page) => page.evaluate(() => {
  const w = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth <= w) return [];
  return [...document.querySelectorAll('main *, header *')].filter((e) => e.getBoundingClientRect().right > w + 1).slice(0, 4).map((e) => `${e.tagName}.${e.getAttribute('class')}`);
});
async function answer(card: Locator, ok: boolean) {
  const q = bank.get((await card.getAttribute('data-soru'))!)!;
  if (q.type === 'mc') await card.locator(`input[type=radio][value="${q.opts!.findIndex((o) => o.ok === ok)}"]`).check({ force: true });
  else await card.locator('input[type=text]').fill(ok ? q.ans! : q.type === 'num' ? '987.5' : 'x^7+3x');
  return q;
}

// Sayfalar gruplar hâlinde: her sayfa açılır, sonuna kadar kaydırılır
for (let g = 0; g < 4; g++) test(`sayfalar hatasız açılır ve taşmaz (${g + 1}/4)`, async ({ page }) => {
  for (const p of pages.filter((_, i) => i % 4 === g)) {
    const errs = watch(page);
    await page.goto(p || './'); await hydrated(page);
    if (p !== 'interaktif/') await scrollAll(page); // oradaki araçlar aşağıda tek tek açılıyor
    await expect(page.locator('h1'), p).toHaveCount(1);
    if (p !== 'interaktif/') await expect(page.locator('.arac-bekle'), p).toHaveCount(0);
    expect(await overflow(page), `taşma: ${p}`).toEqual([]);
    expect(await page.locator('.katex-error').count(), p).toBe(0);
    expect(errs, p).toEqual([]);
    page.removeAllListeners();
  }
});

for (let g = 0; g < 4; g++) test(`araçlar gerçekten tepki verir (${g + 1}/4)`, async ({ page }) => {
  const errs = watch(page);
  for (const w of WIDGETS.filter((_, i) => i % 4 === g)) {
    await page.goto(`interaktif/?a=${w.id}#${w.id}`); await hydrated(page);
    const f = page.locator(`[data-arac="${w.id}"]`).first();
    await f.scrollIntoViewIfNeeded(); await expect(f.locator('.arac-bekle')).toHaveCount(0);
    const snap = () => f.evaluate((e) => e.innerHTML);
    const inputs = f.locator('input[type=range]:visible, select:visible, button:visible:not([disabled]), input[type=radio]:visible, input[type=checkbox]:visible');
    const n = await inputs.count(); expect(n, `${w.id}: denetim yok`).toBeGreaterThan(0);
    let changed = 0;
    for (let i = 0; i < Math.min(n, 12); i++) {
      const c = inputs.nth(i); if (!(await c.count()) || !(await c.isVisible()) || !(await c.isEnabled())) continue;
      const before = await snap(), tag = await c.evaluate((e) => (e as HTMLInputElement).type);
      if (tag === 'range') { await c.focus(); const k = await c.evaluate((e: HTMLInputElement) => (+e.value > (+e.min + +e.max) / 2 ? 'ArrowLeft' : 'ArrowRight')); for (let j = 0; j < 4; j++) await c.press(k); }
      else if (tag === 'select-one') await c.selectOption({ index: 1 });
      else await c.click({ force: tag === 'radio' });
      await page.waitForTimeout(80);
      if ((await snap()) !== before) changed++;
    }
    expect(changed, `${w.id}: hiçbir denetim bir şeyi değiştirmedi`).toBeGreaterThan(0);
    await expect(f, w.id).not.toContainText('Araç bir hata verdi');
    expect(await f.evaluate((e) => /NaN|undefined|Infinity/.test(e.innerHTML)), `${w.id}: NaN`).toBe(false);
    expect(await overflow(page), w.id).toEqual([]);
  }
  expect(errs).toEqual([]);
});

test('grafikteki nokta sürüklenir', async ({ page }) => {
  await page.goto('konu/teget-ve-bir-noktada-turev/');
  const f = page.locator('[data-arac="kesen-teget"]'); await f.scrollIntoViewIfNeeded();
  const read = f.locator('.okuma, output, .katex').last(), dot = f.locator('svg circle[r="13"]').last();
  await expect(dot).toBeVisible();
  const t0 = await f.innerText(), b = (await dot.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.mouse.move(b.x - 40, b.y + 30, { steps: 5 }); await page.mouse.up();
  expect(await f.innerText()).not.toBe(t0); await expect(read).toBeVisible();
});

test('örnek adımları tek tek açılır, yeni örnek üretilir', async ({ page }) => {
  await page.goto('konu/turev-kurallari/'); await hydrated(page);
  const ex = page.locator('.ornek:not(.uretilen)').first(), steps = ex.locator('ol > li:visible');
  await expect(steps).toHaveCount(0);
  await ex.getByRole('button', { name: 'İlk adımı göster' }).click(); await expect(steps).toHaveCount(1);
  await ex.getByRole('button', { name: /Sonraki adım/ }).click(); await expect(steps).toHaveCount(2);
  const g = page.locator('.uretilen'); await page.getByRole('heading', { name: 'Başka bir örnekle dene' }).scrollIntoViewIfNeeded();
  const t = await g.locator('.problem').innerHTML();
  await g.getByRole('button', { name: 'Yeni sayılarla dene' }).click(); expect(await g.locator('.problem').innerHTML()).not.toBe(t);
  await g.getByRole('button', { name: 'Hepsini göster' }).click(); expect(await g.locator('li').count()).toBeGreaterThan(1);
});

test('yanlış cevap: önce ipucu, sonra çözüm ve neden; tekrar listesine girer, iki doğruyla çıkar', async ({ page }) => {
  await page.goto('konu/turev-kurallari/'); await hydrated(page);
  const c = page.locator('.alistirma .soru'); await c.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]:has(.alistirma)')).toHaveCount(0);
  const q = await answer(c, false);
  await c.getByRole('button', { name: 'Kontrol et' }).click();
  await expect(c.locator('.ipucu')).toBeVisible(); await expect(c.locator('.cozum')).toHaveCount(0);
  if (q.type === 'mc') { const wrong = q.opts!.map((o, i) => (o.ok ? -1 : i)).filter((i) => i >= 0)[1]; await c.locator(`input[value="${wrong}"]`).check({ force: true }); } else await c.locator('input[type=text]').fill('x^9');
  await c.getByRole('button', { name: 'Kontrol et' }).click();
  await expect(c.locator('.cozum')).toBeVisible(); await expect(c).toContainText('Hatanın olası nedeni');
  for (let k = 1; k <= 2; k++) {
    await page.goto('tekrar/'); await page.getByRole('button', { name: /soruyla tekrara başla/ }).click();
    const r = page.locator('.soru'); expect(await r.getAttribute('data-soru')).toBe(q.id);
    await answer(r, true); await r.getByRole('button', { name: 'Kontrol et' }).click(); await expect(r.locator('.dogru').first()).toBeVisible();
    await r.getByRole('button', { name: 'Bitir' }).click();
  }
  await page.goto('tekrar/'); await expect(page.locator('main')).toContainText('Tekrar bekleyen yanlışın yok');
});

test('ünite testi: yenilemeden sonra sürer, puanlar, kaydeder', async ({ page }) => {
  await page.goto('testler/3/'); await hydrated(page);
  await page.getByRole('button', { name: 'Başla' }).click();
  const qs = page.locator('.sinav-sorular > li'), n = await qs.count();
  for (let i = 0; i < n - 1; i++) await answer(qs.nth(i), i !== 0);
  await page.reload(); await hydrated(page);
  await expect(page.locator('.sinav-durum')).toContainText(`${n - 1} / ${n}`);
  await page.getByRole('button', { name: 'Testi bitir' }).click(); await expect(page.locator('.bitir')).toContainText('1 soru boş');
  await page.getByRole('button', { name: 'Yine de bitir' }).click();
  await expect(page.locator('.puan')).toContainText(`${n - 2} / ${n}`);
  await page.goto('ilerleme/'); await expect(page.locator('main')).toContainText(`${n - 2} / ${n}`);
  await page.goto('tekrar/'); await expect(page.locator('.yanlislar > li')).toHaveCount(2);
});

test('karışık ve geçmiş sınav denemesi', async ({ page }) => {
  await page.goto('denemeler/karisik/'); await page.getByText('Dönem geneli').click(); await page.getByText('8 soru', { exact: true }).click();
  await page.getByRole('button', { name: 'Denemeyi oluştur' }).click();
  const qs = page.locator('.sinav-sorular > li'); await expect(qs).toHaveCount(8);
  const first = await qs.first().getAttribute('data-soru'); await answer(qs.first(), true);
  await page.reload(); await expect(qs).toHaveCount(8); expect(await qs.first().getAttribute('data-soru')).toBe(first);
  for (let i = 1; i < 8; i++) await answer(qs.nth(i), true);
  await page.getByRole('button', { name: 'Testi bitir' }).click(); await expect(page.locator('.puan')).toContainText('8 / 8');
  await page.goto('denemeler/final-2025/'); await hydrated(page); await page.getByRole('button', { name: 'Başla' }).click();
  const m = await qs.count(); for (let i = 0; i < m; i++) await answer(qs.nth(i), true);
  await page.getByRole('button', { name: 'Testi bitir' }).click(); await expect(page.locator('.puan')).toContainText(`${m} / ${m}`);
});

test('öğrendim, not, profil ve JSON yedek', async ({ page }) => {
  const errs = watch(page);
  await page.goto('konu/zincir-kurali/'); await hydrated(page);
  const learned = page.getByRole('button', { name: 'Bu konuyu öğrendim' }).first(); await learned.click();
  const note = page.locator('#not-zincir-kurali'); await note.scrollIntoViewIfNeeded(); await page.waitForFunction(() => !document.querySelector('#not-zincir-kurali')!.closest('astro-island')?.hasAttribute('ssr'));
  await note.fill('Dıştan içe: iç türevi unutma'); await page.reload();
  await expect(page.getByRole('button', { name: /Öğrendim/ }).first()).toBeVisible();
  await page.goto('ilerleme/'); await expect(page.locator('.ozet')).toContainText('1 / 40'); await expect(page.locator('main')).toContainText('iç türevi unutma');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Yedeği indir (JSON)' }).click()]);
  const file = await dl.path(); expect(JSON.parse(readFileSync(file, 'utf8')).state.learned['zincir-kurali']).toBeTruthy();
  await page.getByLabel('Yeni profil adı').fill('Deneme'); await page.getByRole('button', { name: 'Ekle', exact: true }).click();
  await expect(page.locator('.ozet')).toContainText('0 / 40');
  const input = page.getByLabel('Yedek dosyası');
  await input.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"baska":1}') });
  await page.getByRole('alertdialog').getByRole('button').first().click(); await expect(page.locator('.ozet')).toContainText('0 / 40');
  await input.setInputFiles({ name: 'y.json', mimeType: 'application/json', buffer: readFileSync(file) });
  await page.getByRole('alertdialog').getByRole('button').first().click(); await expect(page.locator('.ozet')).toContainText('1 / 40');
  await page.getByRole('button', { name: 'İlerlemeyi sıfırla' }).click(); await page.getByRole('alertdialog').getByRole('button').first().click(); await expect(page.locator('.ozet')).toContainText('0 / 40');
  await page.getByLabel('Açık profil').selectOption('ben'); await expect(page.locator('.ozet')).toContainText('1 / 40');
  expect(errs).toEqual([]);
});

test('gezinme, 404 ve PWA olmaması', async ({ page }) => {
  await page.goto('./'); await hydrated(page);
  const menu = page.getByText('Menü', { exact: true });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole('link', { name: 'Testler', exact: true }).first().click(); await expect(page).toHaveURL(/\/mat123\/testler\/$/);
  await page.goto('konu/limit-ve-limit-kurallari/'); await page.locator('main a[href*="/konu/"][rel=next], .sonraki a, a.sonraki').first().click(); await expect(page).toHaveURL(/konu\//);
  const r = await page.goto('olmayan-sayfa/'); expect(r!.status()).toBe(404); await expect(page.locator('h1')).toBeVisible();
  await page.goto('./'); expect(await page.locator('link[rel=manifest]').count()).toBe(0);
  expect(await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length)).toBe(0);
});
