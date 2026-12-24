import { useEffect, useRef, useState } from 'preact/hooks';
import { addProfile, exportJson, importJson, isPersistent, profiles, removeProfile, renameProfile, resetState, switchProfile, type Profiles } from '../lib/store';
import { url } from '../lib/url';
import type { TopicLite } from './Dashboard';
import { NoteBox } from './TopicTools';
import { Bar, fmtDate, fmtTime, useStore } from './ui';

export default function Progress({ topics, units, counts }: { topics: TopicLite[]; units: { no: number; title: string }[]; counts: Record<string, number> }) {
  const [s, ready] = useStore();
  const [p, setP] = useState<Profiles | null>(null);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [confirm, setConfirm] = useState<'' | 'sil' | 'sifirla' | 'yukle'>('');
  const pending = useRef('');
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => { setP(profiles()); }, [s]);
  if (!ready || !p) return <p class="soluk" role="status">Yükleniyor…</p>;

  const qOf = (t: string) => Object.entries(s.q).filter(([id]) => id.startsWith(`${t}-a`) || id.startsWith(`${t}-k`));
  const total = Object.keys(s.q).length, right = Object.values(s.q).filter((x) => x.firstOk).length;
  const learned = topics.filter((t) => s.learned[t.id]).length;
  const active = p.list.find((x) => x.id === p.active)!;
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }));
    a.download = `mat123-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    setMsg({ ok: true, t: 'Yedek dosyası indirildi.' });
  };
  const restore = () => {
    try { importJson(pending.current); setMsg({ ok: true, t: 'Yedek yüklendi.' }); } catch (e) { setMsg({ ok: false, t: (e as Error).message }); }
    setConfirm('');
  };
  const notes = Object.entries(s.notes).filter(([k]) => k !== 'genel');

  return (
    <>
      {!isPersistent() && <p class="geri uyari">Tarayıcın yerel kayda izin vermiyor (gizli pencere olabilir). Bu sekmeyi kapatınca ilerlemen kaybolur; önce yedeğini indir.</p>}
      <section class="ozet" aria-label="Özet">
        <div><strong>{learned} / {topics.length}</strong><span>öğrenilen konu</span></div>
        <div><strong>{total}</strong><span>çözülen soru</span></div>
        <div><strong>{total ? `%${Math.round((100 * right) / total)}` : '–'}</strong><span>ilk denemede doğru</span></div>
        <div><strong>{Object.keys(s.wrong).length}</strong><span><a href={url('/tekrar/')}>tekrar bekleyen yanlış</a></span></div>
      </section>

      <h2>Konulara göre</h2>
      {units.map((u) => {
        const ts = topics.filter((t) => t.unit === u.no), n = ts.filter((t) => s.learned[t.id]).length;
        return (
          <details key={u.no} class="unite-ilerleme" open={n > 0 && n < ts.length}>
            <summary><span>{u.no}. {u.title}</span><span class="soluk">{n} / {ts.length}</span><Bar value={n} total={ts.length} label={u.title} /></summary>
            <div class="tablo"><table><thead><tr><th>Konu</th><th>Durum</th><th>Çözülen soru</th><th>Doğru</th></tr></thead>
              <tbody>{ts.map((t) => { const q = qOf(t.id), ok = q.filter(([, x]) => x.ok).length; return <tr key={t.id}><td><a href={url(`/konu/${t.id}/`)}>{t.no} {t.title}</a></td><td>{s.learned[t.id] ? '✓ Öğrenildi' : q.length ? 'Çalışılıyor' : '–'}</td><td>{q.length} / {counts[t.id]}</td><td>{q.length ? ok : '–'}</td></tr>; })}</tbody></table></div>
          </details>
        );
      })}

      <h2>Test ve deneme sonuçları</h2>
      {s.tests.length ? (
        <div class="tablo"><table><thead><tr><th>Test</th><th>Tarih</th><th>Sonuç</th><th>Süre</th></tr></thead>
          <tbody>{[...s.tests].reverse().slice(0, 50).map((t, i) => <tr key={i}><td>{t.title}</td><td>{fmtDate(t.at)}</td><td>{t.right} / {t.total}</td><td>{fmtTime(t.secs)}</td></tr>)}</tbody></table></div>
      ) : <p class="soluk">Henüz test çözmedin. <a href={url('/testler/')}>Ünite testleri</a></p>}

      <h2>Notlarım</h2>
      <NoteBox key={p.active} id="genel" label="Genel not" />
      {notes.map(([k, v]) => { const t = topics.find((x) => x.id === k); return t && <article class="not" key={k}><h3><a href={url(`/konu/${k}/#notlarim`)}>{t.no} {t.title}</a></h3><p>{v}</p></article>; })}
      {!notes.length && <p class="soluk">Konu sayfalarının sonunda yazdığın notlar burada toplanır.</p>}

      <h2>Profil ve yedek</h2>
      <p>İlerlemen yalnız <strong>bu tarayıcıda</strong> durur; hiçbir yere gönderilmez. Siteyi başka cihazda açan kişi seninkini göremez. Yedek dosyası final planını, seviyelerini ve denemelerini de içerir. Aynı bilgisayarı paylaşıyorsanız herkes kendi profilini açsın.</p>
      <div class="profil">
        <label>Açık profil<select value={p.active} onChange={(e) => { switchProfile(e.currentTarget.value); setMsg(null); }}>{p.list.map((x) => <option key={x.id} value={x.id} selected={x.id === p.active}>{x.name}</option>)}</select></label>
        <form onSubmit={(e) => { e.preventDefault(); if (name.trim()) { addProfile(name); setMsg({ ok: true, t: `“${name.trim()}” profili açıldı.` }); setName(''); } }}>
          <label>Yeni profil adı<input type="text" value={name} maxLength={40} onInput={(e) => setName(e.currentTarget.value)} /></label>
          <button type="submit" class="dugme" disabled={!name.trim()}>Ekle</button>
          <button type="button" class="dugme sade" disabled={!name.trim()} onClick={() => { renameProfile(p.active, name); setMsg({ ok: true, t: 'Profil adı değişti.' }); setName(''); }}>Açık profili bu adla değiştir</button>
        </form>
      </div>
      <div class="eylemler">
        <button type="button" class="dugme ana" onClick={download}>Yedeği indir (JSON)</button>
        <button type="button" class="dugme" onClick={() => file.current!.click()}>Yedekten yükle</button>
        <input ref={file} type="file" accept="application/json,.json" class="gizli" aria-label="Yedek dosyası" tabIndex={-1} onChange={async (e) => { const el = e.currentTarget, f = el.files?.[0]; if (!f) return; pending.current = await f.text(); el.value = ''; setMsg(null); setConfirm('yukle'); }} />
        <button type="button" class="dugme sade" onClick={() => setConfirm('sifirla')}>İlerlemeyi sıfırla</button>
        {p.list.length > 1 && <button type="button" class="dugme sade" onClick={() => setConfirm('sil')}>Bu profili sil</button>}
      </div>
      {confirm && (
        <div class="geri uyari" role="alertdialog" aria-label="Onay">
          <p>{confirm === 'yukle' ? `“${active.name}” profilindeki ilerlemenin yerine yedek yazılacak.` : confirm === 'sil' ? `“${active.name}” profili ve bütün ilerlemesi silinecek.` : `“${active.name}” profilindeki konular, sonuçlar, yanlışlar ve notlar silinecek.`} Bu geri alınamaz.</p>
          <button type="button" class="dugme ana" onClick={() => {
            if (confirm === 'yukle') return restore();
            if (confirm === 'sil') { removeProfile(p.active); setMsg({ ok: true, t: 'Profil silindi.' }); } else { resetState(); setMsg({ ok: true, t: 'İlerleme sıfırlandı.' }); }
            setConfirm('');
          }}>Onayla</button>{' '}
          <button type="button" class="dugme" onClick={() => setConfirm('')}>Vazgeç</button>
        </div>
      )}
      {msg && <p role="status" class={`geri ${msg.ok ? 'dogru' : 'uyari'}`}>{msg.t}</p>}
      <p class="soluk">Telefon ile bilgisayar arasında geçmek için birinde yedeği indirip ötekinde yükle. Kendiliğinden eşitleme, hesap ve sunucu gerektirir; bu sürümde yoktur.</p>
    </>
  );
}
