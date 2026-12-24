import { readFileSync } from 'node:fs';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { FINAL_TOPICS } from '../../src/data/final';
import { generated } from '../../src/lib/final';
import type { Question } from '../../src/lib/types';

const bank = new Map((JSON.parse(readFileSync('dist/data/questions.json', 'utf8')) as Question[]).map((q) => [q.id, q]));
const START = new Date('2026-12-24T18:30:00+03:00');
const errs: string[] = [];
test.beforeEach(async ({ page }) => {
  errs.length = 0;
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text())); page.on('pageerror', (e) => errs.push(e.message));
  await page.clock.install({ time: START });
});
test.afterEach(async ({ page }) => {
  expect(errs).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});
const go = async (page: Page, p: string) => { await page.goto(p); await page.waitForFunction(() => !document.querySelector('astro-island[ssr][client="load"]')); };
const stored = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('mat123:p:ben') ?? '{}'));
async function answer(card: Locator, ok: boolean) {
  const id = (await card.getAttribute('data-soru'))!, q = bank.get(id) ?? generated(id)!;
  expect(FINAL_TOPICS).toContain(q.topic);
  if (q.type === 'mc') await card.locator(`input[type=radio][value="${q.opts!.findIndex((o) => o.ok === ok)}"]`).check({ force: true });
  else await card.locator('input[type=text]').fill(ok ? q.ans! : q.type === 'num' ? '987.5' : 'x^7+3x');
  return q;
}
const check = (c: Locator) => c.getByRole('button', { name: 'Kontrol et' }).click();
async function placement(page: Page, right: (q: number) => boolean) {
  await go(page, 'final/seviye/'); await page.getByRole('button', { name: 'Başla' }).click();
  const qs = page.locator('.sinav-sorular > li'); await expect(qs).toHaveCount(18);
  for (let i = 0; i < 18; i++) if (right(i)) await answer(qs.nth(i), true);
  const b = page.locator('.bitir button'); await b.click(); if (await page.getByRole('button', { name: 'Yine de bitir' }).isVisible()) await b.click();
  await expect(page.locator('.karne')).toBeVisible();
}

test('geri sayım: rakamlar, saniye, sınav saati, sınav sonrası', async ({ page }) => {
  await go(page, './'); const nums = page.locator('.sayac-rakam strong');
  await expect(nums).toHaveText(['13', '05', /^(29|30)$/, /^\d\d$/]);
  const s0 = await nums.nth(3).innerText(); await page.clock.runFor(3000); expect(await nums.nth(3).innerText()).not.toBe(s0);
  await expect(page.locator('.sayac')).toContainText('7 Ocak 2027'); await expect(page.locator('.sayac')).toContainText('Sınav saati henüz bilinmiyor');
  await page.locator('.sayac').getByRole('link', { name: 'Final Hazırlık' }).click(); await expect(page).toHaveURL(/\/mat123\/final\/$/);
  await page.waitForFunction(() => !document.querySelector('astro-island[ssr][client="load"]'));
  await page.getByLabel('Sınav saati').fill('10:00'); await page.getByLabel('Sınav saati').blur(); await expect(page.locator('.sayac')).toContainText('saat 10:00'); await expect(nums.nth(1)).toHaveText('15');
  await page.reload(); await expect(page.locator('.sayac')).toContainText('saat 10:00');
  await page.clock.setFixedTime(new Date('2027-01-07T10:00:01+03:00')); await go(page, './'); await expect(page.locator('.sayac')).toContainText('Sınav saati geldi');
  await page.clock.setFixedTime(new Date('2027-01-09T10:00:00+03:00')); await go(page, 'final/'); await expect(page.locator('.sayac')).toContainText('gerçekleşti'); await expect(page.locator('.sayac-rakam')).toHaveCount(0); await expect(page.locator('.bugun')).toContainText('plan kapandı');
});
test('panel kapsamı gösterir; konular anlatıma ve oturuma gider', async ({ page }) => {
  await go(page, 'final/'); await expect(page.locator('.hafta')).toHaveCount(7); await expect(page.locator('.hafta li')).toHaveCount(22); await expect(page.locator('.hafta')).not.toContainText(['Karşılaştırma']);
  await expect(page.locator('.gorevler > li').first()).toContainText('Seviye belirleme testi'); await expect(page.locator('.takvim > li')).toHaveCount(13);
  await page.locator('.hafta a', { hasText: 'Sigma Gösterimi' }).click(); await expect(page).toHaveURL(/konu\/alan-ve-sonlu-toplamlar\/#sigma-gosterimi$/);
  await page.getByRole('link', { name: 'Final oturumuyla çalış' }).click(); await expect(page).toHaveURL(/final\/calis\/alan-ve-sonlu-toplamlar\/$/);
});
test('seviye testi planı kişiselleştirir; yarım test yenilemede sürer', async ({ page }) => {
  await go(page, 'final/seviye/'); await page.getByRole('button', { name: 'Başla' }).click(); const qs = page.locator('.sinav-sorular > li'); await answer(qs.nth(0), true); const id = await qs.nth(0).getAttribute('data-soru');
  await page.reload(); await expect(qs).toHaveCount(18); expect(await qs.nth(0).getAttribute('data-soru')).toBe(id); await expect(page.locator('.sinav-durum')).toContainText('1 / 18');
  for (let i = 1; i < 18; i++) if (i !== 5) await answer(qs.nth(i), true);
  const weak = (bank.get((await qs.nth(5).getAttribute('data-soru'))!) ?? generated((await qs.nth(5).getAttribute('data-soru'))!))!.topic;
  await page.locator('.bitir button').click(); await page.locator('.bitir button').click(); await expect(page.locator('.puan')).toContainText('17 / 18');
  expect(Object.keys((await stored(page)).wrong)).toEqual([]);
  await go(page, 'final/'); await expect(page.locator('.gorevler > li').first().locator('a')).toHaveAttribute('href', new RegExp(`calis/${weak}/$`)); await expect(page.locator('.duzey.d1').first()).toBeVisible();
});
test('çalışma oturumu: hatırla, örnek, benzeri, bağımsız, değerlendirme; görev ancak sorularla tamamlanır', async ({ page }) => {
  await go(page, 'final/calis/ekstremum-degerler/'); await page.getByRole('button', { name: 'Yazdım, karşılaştır' }).click(); await expect(page.locator('.oturum .kutu.formul').first()).toBeVisible();
  await go(page, 'final/'); const row = page.locator('.gorevler > li', { hasText: 'Ekstremum' }); await expect(row).toContainText('0 / 4');
  await go(page, 'final/calis/ekstremum-degerler/'); await page.getByRole('button', { name: 'Yazdım, karşılaştır' }).click(); await page.getByRole('button', { name: 'Çözümlü örneğe geç' }).click();
  const cards = page.locator('.oturum .soru');
  await page.getByRole('button', { name: 'İlk adımı göster' }).first().click(); await answer(cards.nth(0), false); await check(cards.nth(0)); await expect(cards.nth(0).locator('.ipucu')).toBeVisible(); await answer(cards.nth(0), true); await check(cards.nth(0));
  await page.getByRole('button', { name: 'İkinci örneğe geç' }).click(); await answer(cards.nth(1), true); await check(cards.nth(1)); await page.getByRole('button', { name: 'Bağımsız sorulara geç' }).click();
  for (let i = 2; i < 5; i++) { await answer(cards.nth(i), true); await check(cards.nth(i)); }
  await page.getByRole('button', { name: 'Çözerim' }).click(); await expect(page.locator('.oturum .karne')).toContainText('4 / 5'); await expect(page.locator('.oturum .karne')).toContainText(/Ölçülen seviyen: \S/);
  await go(page, 'final/'); await expect(row).toContainText('Tamamlandı'); await expect(page.locator('.hafta li').first()).toContainText('4/5 doğru'); await expect(page.locator('.hafta li').first()).toContainText('sence: biliyorum');
});
test('yanlışlar: neden, etiket, ertesi gün tekrar, iki doğruyla çıkış', async ({ page }) => {
  await go(page, 'final/karisik/'); await page.getByText('5 soru', { exact: true }).click(); await page.getByRole('button', { name: 'Başla' }).click();
  const c = page.locator('.soru'); await expect(c.locator('.konu-link')).toHaveCount(0); await page.locator('.yontem-sec button').first().click(); await expect(page.locator('.yontem-sec .geri')).toBeVisible();
  const q = await answer(c, false); await check(c); await c.getByRole('button', { name: 'Çözümü göster' }).click(); await expect(c.locator('.konu-link')).toHaveCount(1);
  await page.getByRole('button', { name: 'Sonraki soru' }).click(); for (let i = 1; i < 5; i++) { await answer(c, true); await check(c); await c.getByRole('button', { name: /Sonraki soru|Bitir/ }).click(); } await expect(page.locator('.puan')).toContainText('4 / 5');
  await go(page, 'final/yanlislar/'); const li = page.locator('.yanlislar > li'); await expect(li).toHaveCount(1); await expect(page.locator('main')).toContainText('Bugün sorulacak yanlış yok'); await li.locator('select').selectOption('islem'); await li.locator('summary').click(); await expect(li.locator('.cozum')).toBeVisible();
  await page.reload(); await expect(li.locator('select')).toHaveValue('islem');
  await go(page, 'tekrar/'); await expect(li).toHaveCount(1); // üretilen soru da eski tekrar sayfasında açılır
  for (const day of ['2026-12-25', '2026-12-28']) {
    await page.clock.setFixedTime(new Date(`${day}T12:00:00+03:00`)); await go(page, 'final/tekrar/'); await expect(c).toHaveCount(1); const ids: string[] = [];
    // İkinci gün, artık tekrar takvimine giren konudan da soru gelir
    while (await c.count()) { ids.push((await c.getAttribute('data-soru'))!); await answer(c, true); await check(c); await c.getByRole('button', { name: /^(Sonraki soru|Bitir)$/ }).click(); }
    expect(ids).toContain(q.id); if (day === '2026-12-25') expect(ids).toHaveLength(1); await expect(page.locator('.puan')).toContainText(`${ids.length} / ${ids.length}`);
    await page.getByRole('button', { name: 'Kalan tekrarlara bak' }).click(); await expect(page.locator('main')).toContainText('Bugün tekrar bekleyen bir şey yok');
  }
  expect((await stored(page)).wrong).toEqual({});
});
test('deneme: ayar, süre, puan, yenileme, süre dolunca biter', async ({ page }) => {
  await go(page, 'final/deneme/'); await expect(page.getByLabel('Soru sayısı')).toHaveValue('16'); await expect(page.getByLabel('Süre (dakika)')).toHaveValue('120');
  await page.getByLabel('Soru sayısı').fill('8'); await page.getByLabel('Soru sayısı').blur(); await page.getByLabel('Süre (dakika)').fill('30'); await page.getByLabel('Süre (dakika)').blur();
  await page.getByRole('button', { name: 'Denemeyi hazırla' }).click(); await page.getByRole('button', { name: 'Başla' }).click(); const qs = page.locator('.sinav-sorular > li'); await expect(qs).toHaveCount(8); await expect(page.locator('.sinav-durum')).toContainText(/Kalan süre: (30:00|29:5\d)/);
  const pts = parseInt(/(\d+) puan/.exec(await qs.nth(0).innerText())![1], 10); await answer(qs.nth(0), true);
  await page.clock.runFor(10 * 60_000); await page.reload(); await expect(page.locator('.sinav-durum')).toContainText(/Kalan süre: (20:00|19:\d\d)/); await expect(page.locator('.sinav-durum')).toContainText('1 / 8');
  await page.clock.runFor(21 * 60_000); await expect(page.locator('.puan')).toContainText(`${pts} / 100 puan`); await expect(page.locator('.karne')).toContainText('30:00');
  await go(page, 'final/deneme/'); await expect(page.locator('.deneme-gecmis li')).toHaveCount(1); expect((await stored(page)).tests).toHaveLength(1);
  await page.getByRole('button', { name: /2025-26 finalinin kapsam içi/ }).click(); await page.getByRole('button', { name: 'Başla' }).click(); const n = await qs.count(); expect(n).toBe(13); for (let i = 0; i < n; i++) await answer(qs.nth(i), true);
  await page.locator('.bitir button').click(); await expect(page.locator('.puan')).toContainText('100 / 100 puan');
});
test('formüller: hatırlama modu', async ({ page }) => {
  await go(page, 'final/formuller/'); await expect(page.locator('[data-formul] .katex-display').first()).toBeVisible(); await page.getByRole('button', { name: 'Hatırlama modu' }).click(); await expect(page.locator('[data-formul] .katex-display')).toHaveCount(0);
  const f = page.locator('[data-formul="mvt"]'); await f.getByRole('button').click(); await f.getByRole('button', { name: 'Hatırlamadım' }).click(); await page.getByRole('button', { name: /Bilemediğim 1/ }).click(); await expect(page.locator('[data-formul]')).toHaveCount(1); await expect(f).toBeVisible();
});
test('yedek, final verisini de taşır', async ({ page }) => {
  await placement(page, (i) => i % 2 === 0); await go(page, 'final/'); await page.locator('.sure-sec select').selectOption('60'); const today = await page.locator('.gorevler').innerText();
  await go(page, 'ilerleme/'); const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Yedeği indir (JSON)' }).click()]); const buf = readFileSync(await dl.path());
  await page.getByLabel('Yeni profil adı').fill('B'); await page.getByRole('button', { name: 'Ekle', exact: true }).click(); await go(page, 'final/'); await expect(page.locator('.gorevler > li').first()).toContainText('Seviye');
  await go(page, 'ilerleme/'); await page.getByLabel('Yedek dosyası').setInputFiles({ name: 'y.json', mimeType: 'application/json', buffer: buf }); await page.getByRole('alertdialog').getByRole('button').first().click(); await go(page, 'final/'); await expect(page.locator('.gorevler')).toHaveText(today.replace(/\n+/g, ''), { useInnerText: false });
});
