import { beforeEach, describe, expect, it } from 'vitest';
import * as st from '../src/lib/store';

class LS { m = new Map<string, string>(); getItem(k: string) { return this.m.get(k) ?? null; } setItem(k: string, v: string) { this.m.set(k, v); } removeItem(k: string) { this.m.delete(k); } }
beforeEach(() => { Object.assign(globalThis, { localStorage: new LS(), window: new EventTarget() }); });
describe('ilerleme kaydı', () => {
  it('kaydedilen yeniden okunur', () => {
    st.update((s) => { s.learned.limit = 5; s.notes.genel = 'not'; });
    expect(st.load().learned.limit).toBe(5); expect(st.load().notes.genel).toBe('not');
  });
  it('yanlış eklenir, tekrarda iki doğruyla çıkar', () => {
    st.recordAnswer('q1', false, '3', 'test');
    st.recordAnswer('q1', true, '4', 'test');
    expect(st.load().wrong.q1).toMatchObject({ n: 1, streak: 0, given: '3' });
    st.recordAnswer('q1', true, '4', 'tekrar'); expect(st.load().wrong.q1.streak).toBe(1);
    st.recordAnswer('q1', false, '9', 'tekrar'); expect(st.load().wrong.q1).toMatchObject({ n: 2, streak: 0 });
    st.recordAnswer('q1', true, '4', 'tekrar'); st.recordAnswer('q1', true, '4', 'tekrar');
    expect(st.load().wrong.q1).toBeUndefined();
    expect(st.load().q.q1).toMatchObject({ ok: true, firstOk: false, tries: 6 });
  });
  it('profiller ayrıdır', () => {
    st.update((s) => { s.learned.a = 1; });
    st.addProfile('Arkadaş'); expect(st.load().learned.a).toBeUndefined();
    const p = st.profiles(); expect(p.list).toHaveLength(2);
    st.switchProfile('ben'); expect(st.load().learned.a).toBe(1);
    st.removeProfile(p.active); expect(st.profiles().list).toHaveLength(1);
    st.removeProfile('ben'); expect(st.profiles().list).toHaveLength(1);
  });
  it('yedek gidip gelir, yabancı dosya reddedilir ve veriye dokunmaz', () => {
    st.update((s) => { s.learned.a = 1; s.notes.a = 'x'; s.tests.push({ id: 'u', title: 'T', at: 1, right: 1, total: 2, secs: 3, wrong: ['q'] }); });
    const j = st.exportJson(), before = st.load();
    st.resetState(); expect(st.load().learned.a).toBeUndefined();
    st.importJson(j); expect(st.load()).toEqual(before);
    for (const bad of ['', '{}', '[1]', 'abc', '{"app":"baska","state":{}}']) expect(() => st.importJson(bad)).toThrow();
    expect(st.load()).toEqual(before);
  });
  it('bozuk veri temizlenir', () => {
    const s = st.sanitize(JSON.parse('{"learned":{"a":"x","b":2,"__proto__":{"k":1},"<script>":1},"tests":[null,{"id":"t","total":0}],"notes":{"a":5},"wrong":[1],"draft":{"d":{"qids":[]}}}'));
    expect(s.learned).toEqual({ b: 2 }); expect(s.tests).toEqual([]); expect(s.notes).toEqual({}); expect(s.wrong).toEqual({}); expect(s.draft).toEqual({});
    localStorage.setItem('mat123:p:ben', '{bozuk'); expect(st.load()).toEqual(st.empty());
  });
});
