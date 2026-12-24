import { describe, expect, it } from 'vitest';
import { compile, differentiate, MathError, parse, toTex } from '../src/lib/math';
import { trigPlan } from '../src/widgets/trig';

const v = (s: string, x = 0) => compile(s)(x);
describe('ifade okuma', () => {
  it.each([
    ['2+3*4', 14], ['-3^2', -9], ['2^3^2', 512], ['2(3+1)', 8], ['1/2', 0.5], ['3,5', 3.5], ['sqrt(9)', 3], ['√16', 4], ['e^0', 1], ['ln(e)', 1], ['2pi', 2 * Math.PI], ['|−4|', 4], ['sin(pi/2)', 1], ['cbrt(-8)', -2], ['3²', 9], ['6/2*3', 9], ['2^-1', 0.5],
  ])('%s = %d', (s, r) => expect(v(s)).toBeCloseTo(r, 10));
  it('değişkenli ve örtük çarpım', () => {
    expect(v('2x^2-3x+1', 2)).toBeCloseTo(3);
    expect(v('x sin(x)', 1)).toBeCloseTo(Math.sin(1));
    expect(v('sin(x)^2+cos(x)^2', 0.7)).toBeCloseTo(1);
    expect(v('sin^-1(x)', 0.5)).toBeCloseTo(Math.asin(0.5));
    expect(v('(x+1)(x-1)', 3)).toBeCloseTo(8);
    expect(v('e^(-x^2)', 1)).toBeCloseTo(Math.exp(-1));
  });
  it.each(['', '2+', '(1+2', 'sin', '2$3', ')', '*2'])('hatalı girdi reddedilir: "%s"', (s) => expect(() => parse(s)).toThrow(MathError));
  it('tanım dışı NaN verir', () => { expect(v('ln(-1)')).toBeNaN(); expect(v('sqrt(-1)')).toBeNaN(); });
});
describe('türev', () => {
  it.each(['x^5', '3x^2-7x+4', 'sin(x)', 'x*sin(3x)', 'x^2/(x+1)', 'ln(x^2+1)', 'e^(-x)/x', 'arctan(ln(x))', 'x^(2x)', '(sin(x))^x', 'sqrt(1+x^2)', '3^x', 'sec(x)', 'cot(x)', 'csc(2x)', 'arcsin(x/3)', 'arccos(x/2)', 'cbrt(x)', '|x|', 'tan(x)^2', '1/(1+x^2)', 'exp(x^2)', 'log(x)', '-x^3', 'x^(1/3)'])('%s: sayısal türevle aynı', (s) => {
    const f = compile(s), d = compile(differentiate(parse(s)).result), h = 1e-5;
    for (const x of [0.31, 0.77, 1.3]) expect(d(x)).toBeCloseTo((f(x + h) - f(x - h)) / (2 * h), 4);
  });
  it('adımları ve TeX üretir', () => {
    const { steps, result } = differentiate(parse('x^2*sin(3x)'));
    expect(steps.map((s) => s.en)).toContain('Product Rule');
    expect(steps.map((s) => s.en)).toContain('Chain Rule');
    expect(toTex(result)).toContain('\\cos');
  });
});
describe('sinᵐcosⁿ planı', () => {
  for (let m = 0; m <= 5; m++) for (let n = 0; n <= 5; n++) it(`m=${m}, n=${n}`, () => {
    const { F, steps } = trigPlan(m, n), h = 1e-5;
    expect(steps.length).toBeGreaterThan(0);
    for (const x of [0.2, 0.9, 2.1]) expect((F(x + h) - F(x - h)) / (2 * h)).toBeCloseTo(Math.sin(x) ** m * Math.cos(x) ** n, 6);
  });
});
