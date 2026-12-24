import { url } from '../lib/url';
import { Bar, useStore } from './ui';

export interface TopicLite { id: string; no: string; title: string; unit: number }

/** Ana sayfa: kalınan yer ve genel durum */
export function Resume({ topics }: { topics: TopicLite[] }) {
  const [s, ready] = useStore();
  const last = s.last && topics.find((t) => t.id === s.last!.topic);
  const next = topics.find((t) => !s.learned[t.id]) ?? topics[0];
  const target = last && !s.learned[last.id] ? last : next;
  const done = topics.filter((t) => s.learned[t.id]).length;
  const wrong = Object.keys(s.wrong).length;
  const fresh = !ready || (!last && !done);
  return (
    <div class="devam">
      <a class="dugme ana buyuk" href={url(`/konu/${target.id}/`)}>{fresh ? 'İlk konudan başla' : 'Kaldığın yerden sür'}</a>
      <p>{fresh ? <>1.1 {topics[0].title}</> : <>{target.no} {target.title}</>}</p>
      {!fresh && <div class="devam-durum"><Bar value={done} total={topics.length} label="Öğrenilen konular" /><p>{done} / {topics.length} konu öğrenildi{wrong > 0 && <> · <a href={url('/tekrar/')}>{wrong} yanlış tekrar bekliyor</a></>}</p></div>}
    </div>
  );
}

export function UnitBar({ ids, name }: { ids: string[]; name: string }) {
  const [s] = useStore();
  const n = ids.filter((i) => s.learned[i]).length;
  return <div class="unite-cubuk"><Bar value={n} total={ids.length} label={`${name}: öğrenilen konular`} /><span>{n} / {ids.length} öğrenildi</span></div>;
}
export function Tick({ id }: { id: string }) {
  const [s] = useStore();
  return s.learned[id] ? <span class="tik">✓ <span class="gizli">öğrenildi</span></span> : null;
}
export function LastScore({ id }: { id: string }) {
  const [s] = useStore();
  const all = s.tests.filter((t) => t.id === id);
  if (s.draft[id]) return <p class="son-puan">Yarım kaldı; açınca sürersin.</p>;
  if (!all.length) return <p class="son-puan soluk">Henüz çözülmedi.</p>;
  const best = Math.max(...all.map((t) => Math.round((100 * t.right) / t.total)));
  const l = all[all.length - 1];
  return <p class="son-puan">Son: {l.right}/{l.total} · En iyi: %{best}</p>;
}
