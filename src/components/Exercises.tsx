import { useEffect, useMemo, useState } from 'preact/hooks';
import type { Question } from '../lib/types';
import { fetchQuestions } from '../lib/quiz';
import QuestionCard from './QuestionCard';
import type { TopicLite } from './Dashboard';
import { LEVELS, useStore } from './ui';

const PER = 5;
const SETS: Record<string, string> = { '': 'Hepsi', konu: 'Konu alıştırmaları', test: 'Ünite testleri', sinav: 'Geçmiş sınavlar' };

export default function Exercises({ topics, units }: { topics: TopicLite[]; units: { no: number; title: string }[] }) {
  const [all, setAll] = useState<Question[] | null>(null);
  const [err, setErr] = useState(false);
  const [f, setF] = useState({ unit: '', topic: '', level: '', set: '', status: '' });
  const [page, setPage] = useState(0);
  const [s] = useStore();
  /** Süzme anındaki durumlar: soru çözülünce kart listeden kaymasın */
  const [snap, setSnap] = useState(s.q);
  const get = () => { setErr(false); fetchQuestions().then(setAll).catch(() => setErr(true)); };
  useEffect(() => {
    get();
    const p = new URLSearchParams(location.search);
    const init = { unit: p.get('unite') ?? '', topic: p.get('konu') ?? '', level: p.get('seviye') ?? '', set: '', status: '' };
    const t = topics.find((x) => x.id === init.topic);
    setF({ ...init, topic: t ? t.id : '', unit: t ? String(t.unit) : units.some((u) => String(u.no) === init.unit) ? init.unit : '' });
  }, []);
  useEffect(() => { setSnap(s.q); }, [f, all, page]);
  const change = (k: keyof typeof f, v: string) => { setPage(0); setF({ ...f, [k]: v, ...(k === 'unit' ? { topic: '' } : {}) }); };
  const list = useMemo(() => (all ?? []).filter((q) =>
    (!f.unit || q.unit === +f.unit) && (!f.topic || q.topic === f.topic) && (!f.level || q.level === +f.level)
    && (!f.set || (f.set === 'konu' ? q.set === 'alistirma' || q.set === 'kontrol' : q.set === f.set))
    && (!f.status || (f.status === 'yeni' ? !snap[q.id] : f.status === 'dogru' ? snap[q.id]?.ok : snap[q.id] && !snap[q.id].ok)))
    .sort((a, b) => a.unit - b.unit || a.level - b.level), [all, f, snap]);
  const titles = useMemo(() => new Map(topics.map((t) => [t.id, `${t.no} ${t.title}`])), [topics]);

  if (err) return <p class="geri uyari">Sorular yüklenemedi. İnternet bağlantını kontrol et. <button type="button" class="dugme" onClick={get}>Yeniden dene</button></p>;
  if (!all) return <p class="soluk" role="status">Sorular yükleniyor…</p>;
  const pages = Math.max(1, Math.ceil(list.length / PER)), pg = Math.min(page, pages - 1);
  const Sel = ({ k, label, opts }: { k: keyof typeof f; label: string; opts: [string, string][] }) => (
    <label>{label}<select value={f[k]} onChange={(e) => change(k, e.currentTarget.value)}>{opts.map(([v, t]) => <option key={v} value={v} selected={f[k] === v}>{t}</option>)}</select></label>
  );
  return (
    <>
      <div class="suzgec">
        {Sel({ k: 'unit', label: 'Ünite', opts: [['', 'Hepsi'], ...units.map((u): [string, string] => [String(u.no), `${u.no}. ${u.title}`])] })}
        {Sel({ k: 'topic', label: 'Konu', opts: [['', 'Hepsi'], ...topics.filter((t) => !f.unit || t.unit === +f.unit).map((t): [string, string] => [t.id, `${t.no} ${t.title}`])] })}
        {Sel({ k: 'level', label: 'Zorluk', opts: [['', 'Hepsi'], ...[1, 2, 3].map((l): [string, string] => [String(l), LEVELS[l]])] })}
        {Sel({ k: 'set', label: 'Tür', opts: Object.entries(SETS) })}
        {Sel({ k: 'status', label: 'Durum', opts: [['', 'Hepsi'], ['yeni', 'Çözmediklerim'], ['dogru', 'Doğru yaptıklarım'], ['yanlis', 'Yanlış yaptıklarım']] })}
      </div>
      <p role="status" class="soluk">{list.length} soru{pages > 1 && ` · sayfa ${pg + 1} / ${pages}`}</p>
      {list.length === 0 && <p>Bu süzgece uyan soru yok. Süzgeçlerden birini “Hepsi” yap.</p>}
      <div class="soru-listesi">{list.slice(pg * PER, pg * PER + PER).map((q, i) => <QuestionCard key={q.id} q={q} no={String(pg * PER + i + 1)} topicTitle={titles.get(q.topic)} from="alıştırmalar" />)}</div>
      {pages > 1 && (
        <nav class="sayfalar" aria-label="Soru sayfaları">
          <button type="button" class="dugme" disabled={pg === 0} onClick={() => { setPage(pg - 1); scrollTo({ top: 0 }); }}>Önceki</button>
          <span>{pg + 1} / {pages}</span>
          <button type="button" class="dugme" disabled={pg + 1 >= pages} onClick={() => { setPage(pg + 1); scrollTo({ top: 0 }); }}>Sonraki</button>
        </nav>
      )}
    </>
  );
}
