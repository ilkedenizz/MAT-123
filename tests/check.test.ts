import { describe, expect, it } from 'vitest';
import { grade } from '../src/lib/check';
import { allQuestions } from '../src/lib/content';
import type { Question } from '../src/lib/types';

const q = (p: Partial<Question>): Question => ({ id: 't', type: 'num', level: 1, text: '', hint: '', sol: [], topic: '', unit: 1, set: 'test', ...p });
describe('cevap denetimi', () => {
  it('eşdeğer sayılar', () => {
    const x = q({ ans: '1/sqrt(2)' });
    for (const a of ['sqrt(2)/2', '0.7071', '0,707', '1/√2', 'x = sqrt(2)/2']) expect(grade(x, a).ok, a).toBe(true);
    expect(grade(x, '0.7').ok).toBe(false);
    expect(grade(q({ ans: '16' }), '16.1').ok).toBe(false);
  });
  it('sonsuz ve yoktur', () => {
    expect(grade(q({ ans: 'inf' }), '∞').ok).toBe(true);
    expect(grade(q({ ans: 'inf' }), '-inf').ok).toBe(false);
    for (const a of ['yok', 'Yoktur', 'DNE']) expect(grade(q({ ans: 'yok' }), a).ok, a).toBe(true);
    expect(grade(q({ ans: '0' }), 'yok').ok).toBe(false);
  });
  it('eşdeğer ifadeler ve f\'(x)= öneki', () => {
    const x = q({ type: 'expr', ans: '2x cos(x^2)' });
    for (const a of ["f'(x) = cos(x^2)*2x", 'y = 2*x*cos(x*x)', "y'=2xcos(x^2)"]) expect(grade(x, a).ok, a).toBe(true);
    expect(grade(q({ type: 'expr', ans: '4x-3' }), 'L(x)=5+4(x-2)').ok).toBe(true);
    expect(grade(x, 'cos(x^2)').ok).toBe(false);
  });
  it('belirsiz integralde sabit ve ln farkı', () => {
    const x = q({ type: 'int', ans: 'ln(x-2)-ln(x-1)' });
    for (const a of ['ln((x-2)/(x-1))', 'ln|x-2|-ln|x-1|+C', 'ln(3x-6)-ln(x-1)+7']) expect(grade(x, a).ok, a).toBe(true);
    expect(grade(x, 'ln(x-1)-ln(x-2)').ok).toBe(false);
    expect(grade(q({ type: 'int', ans: 'sin(x)^2/2' }), '-cos(x)^2/2 + C').ok).toBe(true);
  });
  it('okunamayan girdi yanlış sayılmaz', () => { expect(grade(q({ ans: '1' }), '2+').invalid).toBeTruthy(); expect(grade(q({ ans: '1' }), ' ').invalid).toBeTruthy(); expect(grade(q({ ans: '1' }), 'x+1').invalid).toBeTruthy(); });
});
describe('soru bankası kendi denetleyicisinden geçer', () => {
  it.each(allQuestions.map((x) => [x.id, x] as const))('%s', (_, x) => {
    if (x.type === 'mc') { x.opts!.forEach((o, i) => { const g = grade(x, String(i)); expect(g.ok).toBe(o.ok); if (!o.ok) expect(g.why).toBeTruthy(); }); return; }
    expect(grade(x, x.ans!).ok, `ans: ${x.ans}`).toBe(true);
    for (const b of x.bad ?? []) { const g = grade(x, b.val); expect(g.invalid, `bad: ${b.val}`).toBeUndefined(); expect(g.ok, `bad: ${b.val}`).toBe(false); expect(g.why).toBe(b.why); }
  });
});
