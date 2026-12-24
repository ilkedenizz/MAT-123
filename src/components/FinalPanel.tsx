import { useEffect, useMemo, useState } from 'preact/hooks';
import { EXAM, EXCLUDED, FINAL_TOPICS, SCOPE } from '../data/final';
import { allStats, finalWrongs, isDone, LEVEL_NAME, planFor, progress, type Task, type TopicStat } from '../lib/final';
import { isTime, update } from '../lib/store';
import { dayDiff, dayOf, fmtDay } from '../lib/takvim';
import { url } from '../lib/url';
import type { TopicLite } from './Dashboard';
import { Bar, useStore } from './ui';

const CONF = ['', 'zorlanıyorum', 'emin değilim', 'biliyorum'];
const PHASE = { ogren: 'Öğrenme', pekistir: 'Pekiştirme', son: 'Son gün' };
const short = (day: string) => fmtDay(day, { day: 'numeric', month: 'short', weekday: 'short' });
export const LevelTag = ({ x }: { x?: TopicStat }) => <span class={`duzey d${x?.level ?? 0}`}>{LEVEL_NAME[x?.level ?? 0]}</span>;

function taskView(t: Task, title: (id: string) => string): { ad: string; ne: string; href: string } {
  switch (t.kind) {
    case 'seviye': return { ad: 'Seviye belirleme testi', ne: `${t.target} soru. Plan, sonucuna göre yeniden kurulur.`, href: '/final/seviye/' };
    case 'tekrar': return { ad: 'Günlük tekrar', ne: `Günü gelen konulardan ve yanlışlarından ${t.target} soru.`, href: '/final/tekrar/' };
    case 'konu': return { ad: title(t.topic!), ne: t.again ? `İkinci oturum: ${t.target} soruyu yardımsız çöz.` : `Hatırla, örneği incele, benzerini çöz. En az ${t.target} soru.`, href: `/final/calis/${t.topic}/` };
    case 'karisik': return { ad: 'Karışık sorular', ne: `${t.target} soru, konu adı gizli. Önce yöntemi seç.`, href: `/final/karisik/?n=${t.target}` };
    case 'deneme': return { ad: 'Deneme sınavı', ne: `${t.target} soru, ${t.min} dakika. Sonra yanlışlarını incele.`, href: `/final/deneme/?n=${t.target}&dk=${t.min}` };
    case 'formul': return { ad: 'Formülleri hatırla', ne: `En az ${t.target} formülü önce aklından söyle, sonra aç.`, href: '/final/formuller/' };
  }
}

/** Sınav saati ve günlük süre ayarı */
export function ExamTime() {
  const [s, ready] = useStore();
  return (
    <div class="sinav-saati">
      <label>Sınav saati<input type="time" value={s.final.time ?? ''} disabled={!ready} onChange={(e) => { const v = e.currentTarget.value; update((x) => { if (isTime(v)) x.final.time = v; else delete x.final.time; }); }} /></label>
      {s.final.time ? <button type="button" class="dugme sade" onClick={() => update((x) => { delete x.final.time; })}>Saati kaldır</button> : <span class="soluk">Açıklanınca buraya yaz; sayaç o saate göre çalışır.</span>}
    </div>
  );
}

export default function FinalPanel({ topics, extra }: { topics: TopicLite[]; extra: Record<string, string> }) {
  const [s, ready] = useStore();
  const [now, setNow] = useState(0);
  useEffect(() => { const f = () => setNow(Date.now()); f(); const t = setInterval(f, 60_000); return () => clearInterval(t); }, []);
  const title = (id: string) => topics.find((t) => t.id === id)!.title;
  const today = now ? dayOf(now) : '';
  const stats = useMemo(() => allStats(s, extra), [s, extra]);
  const plan = useMemo(() => (now ? planFor(s, extra, now) : null), [s, extra, today]);
  const left = now ? dayDiff(today, EXAM.day) : 0;
  const done = [...stats.values()].filter(isDone).length;
  const wrongs = finalWrongs(s, extra), dueW = wrongs.filter((x) => x.due <= today).length;
  const dueT = [...stats.values()].filter((x) => x.due && x.due <= today).length;
  const mocks = s.tests.filter((t) => t.id === 'final-deneme'), lastMock = mocks[mocks.length - 1];
  const on = ready && plan;
  const first = plan?.days[0];
  const rows = first?.tasks.map((t) => ({ t, v: taskView(t, title), p: Math.min(t.target, progress(t, s, extra, now)) })) ?? [];
  const next = rows.find((r) => r.p < r.t.target);

  return (
    <>
      <section class="ozet" aria-label="Final özeti">
        <div><strong>{on ? done : '–'} / {FINAL_TOPICS.length}</strong><span>tamamlanan konu</span></div>
        <div><strong>{on ? dueT : '–'}</strong><span>tekrar günü gelen konu</span></div>
        <div><strong>{on ? wrongs.length : '–'}</strong><span><a href={url('/final/yanlislar/')}>yanlış{on && dueW ? `, ${dueW} tanesinin günü geldi` : ''}</a></span></div>
        <div><strong>{on && lastMock ? lastMock.score ?? Math.round((100 * lastMock.right) / lastMock.total) : '–'}</strong><span>son deneme puanı</span></div>
      </section>

      <section class="bugun">
        <h2 id="bugun">Bugün{on && left > 0 && <span class="soluk"> · {fmtDay(today, { day: 'numeric', month: 'long' })}, sınava {left} gün</span>}</h2>
        {!on && <p class="soluk" role="status">Planın hazırlanıyor…</p>}
        {on && left === 0 && <p>Sınav bugün. Yeni konu açma; istersen <a href={url('/final/formuller/')}>formüllere</a> kısaca göz at.</p>}
        {on && left < 0 && <p>Final sınavı geçti, plan kapandı. Konular, sorular ve denemeler açık.</p>}
        {on && first && (
          <>
            <ol class="gorevler">
              {rows.map(({ t, v, p }) => (
                <li key={`${t.kind}${t.topic ?? ''}`} class={p >= t.target ? 'bitti' : ''}>
                  <a href={url(v.href)}><strong>{v.ad}</strong></a>
                  <span class="gorev-sure">{t.min} dk</span>
                  <p>{v.ne}</p>
                  <p class="gorev-durum">{p >= t.target ? '✓ Tamamlandı' : t.kind === 'seviye' || t.kind === 'deneme' ? 'Bekliyor' : `${p} / ${t.target}`}</p>
                </li>
              ))}
            </ol>
            {next ? <a class="dugme ana buyuk" href={url(taskView(next.t, title).href)}>{rows.some((r) => r.p) ? 'Sıradaki görev' : 'Başla'}: {taskView(next.t, title).ad}</a> : <p class="geri dogru">Bugünlük bu kadar. Dinlenmek de aralıklı çalışmanın parçası; devam etmek istersen <a href={url('/final/karisik/')}>karışık soru</a> çöz.</p>}
          </>
        )}
        {left > 0 && (
          <div class="sure-sec"><label>Günde ne kadar çalışabilirsin?
            <select value={String(s.final.minutes)} disabled={!ready} onChange={(e) => { const v = +e.currentTarget.value; update((x) => { x.final.minutes = v; }); }}>
              {[...new Set([30, 45, 60, 90, 120, 150, 180, 240, s.final.minutes])].sort((a, b) => a - b).map((m) => <option key={m} value={m} selected={m === s.final.minutes}>{m} dakika</option>)}
            </select></label></div>
        )}
        {on && plan.unfit.length > 0 && <p class="geri uyari">Bu süreyle {plan.unfit.length} konu takvime sığmıyor: {plan.unfit.map(title).join(', ')}. Günlük süreyi artır ya da bunların en azından formül ve örneklerine bak.</p>}
      </section>

      {on && plan.days.length > 1 && (
        <section>
          <h2 id="plan">Sonraki günler</h2>
          <p>Bir öneridir ve her gün, o ana kadarki sonuçlarına göre yeniden hesaplanır.</p>
          <ol class="takvim">
            {plan.days.slice(1).map((d) => (
              <li key={d.day}>
                <p><strong>{short(d.day)}</strong><span class="soluk">{PHASE[d.phase]} · {d.tasks.reduce((a, t) => a + t.min, 0)} dk</span></p>
                <ul>{d.tasks.map((t, i) => <li key={i}>{taskView(t, title).ad}{t.again && ' (ikinci oturum)'}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section>
        <h2 id="kapsam">Konu takibi</h2>
        <p>Hocanın açıkladığı kapsam, Hafta 9–15. Konu adı anlatıma, <strong>Çalış</strong> soru oturumuna gider. Sayfayı açmak ilerleme sayılmaz: “İyi” için en az dört soruda başarılı olman, “Pekişti” için bunu farklı günlerde göstermen gerekir.</p>
        <Bar value={on ? done : 0} total={FINAL_TOPICS.length} label="Tamamlanan final konuları" />
        {SCOPE.map((w) => (
          <div key={w.week} class="hafta">
            <h3>Hafta {w.week} – {w.title}</h3>
            <ul>
              {w.items.map((it) => {
                const x = stats.get(it.topic), c = s.final.conf[it.topic];
                return (
                  <li key={it.en}>
                    <div class="h-ad"><a href={url(`/konu/${it.topic}/`) + (it.at ? `#${it.at}` : '')}><strong>{it.tr}</strong></a> <span class="en" lang="en">{it.en}</span></div>
                    <div class="h-durum"><LevelTag x={x} />{on && !!x?.n && <span class="soluk">{x.right}/{x.n} doğru{x.due && ` · tekrar: ${x.due <= today ? 'bugün' : short(x.due)}`}{c && ` · sence: ${CONF[c.v]}`}</span>}</div>
                    <a class="dugme" href={url(`/final/calis/${it.topic}/`)} aria-label={`${it.tr}: çalış`}>Çalış</a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p class="kutu"><strong>Kapsam dışı:</strong> {EXCLUDED.tr} ({EXCLUDED.en}). Çalışma listesine, sorulara ve denemelere girmez. 7. ünitedeki optimizasyon ve dönel cisim konuları da resmî listede yok.</p>
      </section>
    </>
  );
}
