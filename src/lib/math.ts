/** Küçük, güvenli bir matematik ifadesi çözümleyicisi: parse → değerlendir → türev → TeX. eval kullanılmaz. */
export type Node =
  | { t: 'num'; v: number }
  | { t: 'var'; n: string }
  | { t: 'const'; n: 'pi' | 'e' }
  | { t: 'neg'; a: Node }
  | { t: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node }
  | { t: 'fn'; f: string; a: Node };

const FUNCS: Record<string, (x: number) => number> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  sec: (x) => 1 / Math.cos(x), csc: (x) => 1 / Math.sin(x), cot: (x) => Math.cos(x) / Math.sin(x),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  ln: (x) => (x > 0 ? Math.log(x) : NaN), log: (x) => (x > 0 ? Math.log10(x) : NaN),
  exp: Math.exp, sqrt: (x) => (x >= 0 ? Math.sqrt(x) : NaN), cbrt: Math.cbrt, abs: Math.abs,
};
const ALIAS: Record<string, string> = {
  asin: 'arcsin', acos: 'arccos', atan: 'arctan', cosec: 'csc', ctg: 'cot', tg: 'tan', karekok: 'sqrt', cotan: 'cot',
};
const NAMES = [...Object.keys(FUNCS), ...Object.keys(ALIAS)].sort((a, b) => b.length - a.length);

type Tok = { k: 'num'; v: number } | { k: 'id'; v: string } | { k: 'fn'; v: string } | { k: 'op'; v: string };

export class MathError extends Error {}

function normalize(s: string): string {
  return s
    .replace(/(\d),(\d)/g, '$1.$2').replace(/[−–—]/g, '-').replace(/[·×∙]/g, '*').replace(/÷/g, '/')
    .replace(/π/g, ' pi ').replace(/√/g, ' sqrt ').replace(/\*\*/g, '^')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/[[{]/g, '(').replace(/[\]}]/g, ')');
}

function lex(src: string): Tok[] {
  const s = normalize(src);
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    const num = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
    if (num) { out.push({ k: 'num', v: parseFloat(num[0]) }); i += num[0].length; continue; }
    if (/[a-zA-Z]/.test(c)) {
      const rest = s.slice(i).toLowerCase();
      const inv = /^(sin|cos|tan)\s*\^\s*\(?\s*-\s*1\s*\)?/.exec(rest);
      if (inv) { out.push({ k: 'fn', v: 'arc' + inv[1] }); i += inv[0].length; continue; }
      const fn = NAMES.find((n) => rest.startsWith(n));
      if (fn) { out.push({ k: 'fn', v: ALIAS[fn] ?? fn }); i += fn.length; continue; }
      if (rest.startsWith('pi')) { out.push({ k: 'id', v: 'pi' }); i += 2; continue; }
      out.push({ k: 'id', v: c }); i++; continue;
    }
    if ('+-*/^()|'.includes(c)) { out.push({ k: 'op', v: c }); i++; continue; }
    throw new MathError(`Anlaşılamayan karakter: “${c}”`);
  }
  return out;
}

export function parse(src: string): Node {
  if (src.length > 300) throw new MathError('İfade çok uzun.');
  const toks = lex(src);
  if (!toks.length) throw new MathError('Boş ifade.');
  let p = 0;
  let absDepth = 0;
  const isOp = (v: string) => toks[p]?.k === 'op' && toks[p].v === v;
  const expect = (v: string) => { if (!isOp(v)) throw new MathError(`“${v}” bekleniyordu.`); p++; };

  function sum(): Node {
    let a = term();
    while (isOp('+') || isOp('-')) { const op = toks[p++].v as '+' | '-'; a = { t: 'bin', op, a, b: term() }; }
    return a;
  }
  function startsFactor(): boolean {
    const k = toks[p];
    if (!k) return false;
    if (k.k !== 'op') return true;
    return k.v === '(' || (k.v === '|' && absDepth === 0);
  }
  function term(): Node {
    let a = unary();
    for (;;) {
      if (isOp('*') || isOp('/')) { const op = toks[p++].v as '*' | '/'; a = { t: 'bin', op, a, b: unary() }; }
      else if (startsFactor()) a = { t: 'bin', op: '*', a, b: power() };
      else return a;
    }
  }
  function unary(): Node {
    if (isOp('-')) { p++; return { t: 'neg', a: unary() }; }
    if (isOp('+')) { p++; return unary(); }
    return power();
  }
  function power(): Node {
    const base = atom();
    if (isOp('^')) { p++; return { t: 'bin', op: '^', a: base, b: unary() }; }
    return base;
  }
  function atom(): Node {
    const k = toks[p];
    if (!k) throw new MathError('İfade yarım kalmış.');
    if (k.k === 'num') { p++; return { t: 'num', v: k.v }; }
    if (k.k === 'id') { p++; return k.v === 'pi' || k.v === 'e' ? { t: 'const', n: k.v } : { t: 'var', n: k.v }; }
    if (k.k === 'fn') {
      p++;
      let exp: Node | null = null;
      if (isOp('^')) { p++; exp = atom(); }
      let arg: Node;
      if (isOp('(')) { p++; arg = sum(); expect(')'); }
      else {
        // "sin 2x", "ln x", "sqrt x" gibi parantezsiz yazımlar: ardışık çarpanlar argümandır
        arg = power();
        while (toks[p] && (toks[p].k === 'id' || toks[p].k === 'num')) arg = { t: 'bin', op: '*', a: arg, b: power() };
      }
      const node: Node = { t: 'fn', f: k.v, a: arg };
      return exp ? { t: 'bin', op: '^', a: node, b: exp } : node;
    }
    if (k.v === '(') { p++; const saved = absDepth; absDepth = 0; const a = sum(); absDepth = saved; expect(')'); return a; }
    if (k.v === '|') { p++; absDepth++; const a = sum(); absDepth--; expect('|'); return { t: 'fn', f: 'abs', a }; }
    throw new MathError(`Beklenmeyen “${k.v}”.`);
  }
  const r = sum();
  if (p < toks.length) throw new MathError(`Fazladan “${toks[p].v}” var.`);
  return r;
}

export type Env = Record<string, number>;

/** x^(p/q) biçiminde q tekse negatif tabanda da gerçek kökü verir (ders notundaki x^{2/3} grafikleri için). */
function realPow(a: number, b: number, exp: Node): number {
  if (a < 0 && exp.t === 'bin' && exp.op === '/' && !Number.isInteger(b)) {
    const n = constVal(exp.a), d = constVal(exp.b);
    if (Number.isInteger(n) && Number.isInteger(d) && Math.abs(d) % 2 === 1) {
      const m = Math.pow(-a, b);
      return Math.abs(n) % 2 === 1 ? -m : m;
    }
  }
  if (a < 0 && exp.t === 'neg') { const r = realPow(a, -b, exp.a); return 1 / r; }
  return Math.pow(a, b);
}
function constVal(n: Node): number { return hasVar(n) ? NaN : evaluate(n, {}); }

export function evaluate(n: Node, env: Env): number {
  switch (n.t) {
    case 'num': return n.v;
    case 'const': return n.n === 'pi' ? Math.PI : Math.E;
    case 'var': {
      if (!(n.n in env)) throw new MathError(`“${n.n}” değişkeni bu soruda yok.`);
      return env[n.n];
    }
    case 'neg': return -evaluate(n.a, env);
    case 'fn': return FUNCS[n.f](evaluate(n.a, env));
    case 'bin': {
      const a = evaluate(n.a, env), b = evaluate(n.b, env);
      switch (n.op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? NaN : a / b;
        default: return realPow(a, b, n.b);
      }
    }
  }
}
export const compile = (src: string | Node, v = 'x') => {
  const n = typeof src === 'string' ? parse(src) : src;
  return (x: number) => evaluate(n, { [v]: x });
};

export function hasVar(n: Node, v?: string): boolean {
  switch (n.t) {
    case 'var': return v ? n.n === v : true;
    case 'neg': case 'fn': return hasVar(n.a, v);
    case 'bin': return hasVar(n.a, v) || hasVar(n.b, v);
    default: return false;
  }
}

/* ---------- kurucular ve sadeleştirme ---------- */
export const num = (v: number): Node => (v < 0 ? { t: 'neg', a: { t: 'num', v: -v } } : { t: 'num', v });
const bin = (op: '+' | '-' | '*' | '/' | '^', a: Node, b: Node): Node => ({ t: 'bin', op, a, b });
const fn = (f: string, a: Node): Node => ({ t: 'fn', f, a });
const val = (n: Node): number | null => (n.t === 'num' ? n.v : n.t === 'neg' && n.a.t === 'num' ? -n.a.v : null);
export const same = (a: Node, b: Node): boolean => JSON.stringify(a) === JSON.stringify(b);

function factors(n: Node, out: Node[]): number {
  if (n.t === 'neg') return -factors(n.a, out);
  if (n.t === 'bin' && n.op === '*') return factors(n.a, out) * factors(n.b, out);
  if (n.t === 'num') return n.v;
  out.push(n);
  return 1;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

export function simplify(n: Node): Node {
  if (n.t === 'neg') {
    const a = simplify(n.a);
    if (a.t === 'neg') return a.a;
    if (a.t === 'num' && a.v === 0) return a;
    if (a.t === 'bin' && a.op === '-') return simplify(bin('-', a.b, a.a));
    return { t: 'neg', a };
  }
  if (n.t === 'fn') {
    const a = simplify(n.a);
    if (n.f === 'ln' && a.t === 'const' && a.n === 'e') return num(1);
    return fn(n.f, a);
  }
  if (n.t !== 'bin') return n;
  const a = simplify(n.a), b = simplify(n.b);
  const va = val(a), vb = val(b);
  switch (n.op) {
    case '+':
      if (va !== null && vb !== null) return num(va + vb);
      if (va === 0) return b;
      if (vb === 0) return a;
      if (b.t === 'neg') return simplify(bin('-', a, b.a));
      if (a.t === 'neg') return simplify(bin('-', b, a.a));
      if (same(a, b)) return simplify(bin('*', num(2), a));
      return bin('+', a, b);
    case '-':
      if (va !== null && vb !== null) return num(va - vb);
      if (vb === 0) return a;
      if (va === 0) return simplify({ t: 'neg', a: b });
      if (b.t === 'neg') return simplify(bin('+', a, b.a));
      if (same(a, b)) return num(0);
      return bin('-', a, b);
    case '*': {
      const fs: Node[] = [];
      let c = factors(bin('*', a, b), fs);
      if (c === 0) return num(0);
      // kesir çarpanlarını tek kesirde topla
      const ups: Node[] = [], downs: Node[] = [];
      for (const f of fs) {
        if (f.t === 'bin' && f.op === '/') {
          c *= factors(f.a, ups);
          const d: Node[] = []; const dc = factors(f.b, d); downs.push(...d);
          if (dc !== 1) downs.push(num(dc));
        } else ups.push(f);
      }
      if (downs.length) {
        const top = ups.length ? ups.reduce((x, y) => bin('*', x, y)) : num(1);
        return simplify(bin('/', c === 1 ? top : bin('*', num(c), top), downs.reduce((x, y) => bin('*', x, y))));
      }
      // aynı tabanların üslerini birleştir
      const merged: { base: Node; exp: Node }[] = [];
      for (const f of ups) {
        const base = f.t === 'bin' && f.op === '^' ? f.a : f;
        const exp = f.t === 'bin' && f.op === '^' ? f.b : num(1);
        const hit = merged.find((m) => same(m.base, base));
        if (hit) hit.exp = simplify(bin('+', hit.exp, exp)); else merged.push({ base, exp });
      }
      const parts = merged.map((m) => (val(m.exp) === 1 ? m.base : val(m.exp) === 0 ? num(1) : bin('^', m.base, m.exp)))
        .filter((m) => val(m) !== 1);
      const rank = (m: Node) => (!hasVar(m) ? 0 : m.t === 'var' || (m.t === 'bin' && m.op === '^' && m.a.t === 'var' && !hasVar(m.b)) ? 1 : m.t === 'bin' && m.op !== '^' ? 2 : 3);
      parts.sort((x, y) => rank(x) - rank(y));
      if (!parts.length) return num(c);
      const body = parts.reduce((x, y) => bin('*', x, y));
      if (c === 1) return body;
      if (c === -1) return { t: 'neg', a: body };
      return c < 0 ? { t: 'neg', a: bin('*', num(-c), body) } : bin('*', num(c), body);
    }
    case '/': {
      if (va === 0) return num(0);
      if (vb === 1) return a;
      if (a.t === 'bin' && a.op === '/') return simplify(bin('/', a.a, bin('*', a.b, b)));
      if (b.t === 'bin' && b.op === '/') return simplify(bin('/', bin('*', a, b.b), b.a));
      const up: Node[] = [], dn: Node[] = [];
      let cu = factors(a, up), cd = factors(b, dn);
      for (let i = up.length - 1; i >= 0; i--) {
        const j = dn.findIndex((d) => same(d, up[i]));
        if (j >= 0) { up.splice(i, 1); dn.splice(j, 1); }
      }
      if (Number.isInteger(cu) && Number.isInteger(cd) && cd !== 0) { const g = Math.abs(gcd(cu, cd)) || 1; cu /= g; cd /= g; }
      if (cd < 0) { cd = -cd; cu = -cu; }
      const mk = (c: number, xs: Node[]) => {
        const body = xs.length ? xs.reduce((x, y) => bin('*', x, y)) : null;
        return body ? (c === 1 ? body : bin('*', num(c), body)) : num(c);
      };
      const top = mk(Math.abs(cu), up), bot = mk(cd, dn);
      const r = val(bot) === 1 ? top : bin('/', top, bot);
      return cu < 0 ? { t: 'neg', a: r } : r;
    }
    default:
      if (vb === 0) return num(1);
      if (vb === 1) return a;
      if (va === 1) return num(1);
      if (va !== null && vb !== null && Number.isInteger(vb) && vb > 0 && Math.abs(va ** vb) < 1e6) return num(va ** vb);
      if (a.t === 'bin' && a.op === '^' && val(a.b) !== null && vb !== null) return simplify(bin('^', a.a, num(val(a.b)! * vb)));
      return bin('^', a, b);
  }
}

/* ---------- TeX ---------- */
const prec = (n: Node): number =>
  n.t === 'bin' ? (n.op === '+' || n.op === '-' ? 1 : n.op === '*' ? 2 : n.op === '/' ? 4 : 3) : n.t === 'neg' ? 1 : n.t === 'num' && n.v < 0 ? 1 : 5;
const fmtNum = (v: number): string => (Number.isInteger(v) ? String(v) : String(+v.toFixed(4)).replace('.', '{,}'));
const TEXFN: Record<string, string> = {
  sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', csc: '\\csc', cot: '\\cot',
  arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan', ln: '\\ln', log: '\\log_{10}',
};
export function toTex(n: Node): string {
  const wrap = (m: Node, min: number) => (prec(m) < min ? `\\left(${toTex(m)}\\right)` : toTex(m));
  switch (n.t) {
    case 'num': return fmtNum(n.v);
    case 'const': return n.n === 'pi' ? '\\pi' : 'e';
    case 'var': return n.n;
    case 'neg': return `-${wrap(n.a, 2)}`;
    case 'fn':
      if (n.f === 'sqrt') return `\\sqrt{${toTex(n.a)}}`;
      if (n.f === 'cbrt') return `\\sqrt[3]{${toTex(n.a)}}`;
      if (n.f === 'abs') return `\\left|${toTex(n.a)}\\right|`;
      if (n.f === 'exp') return `e^{${toTex(n.a)}}`;
      return n.a.t === 'var' || n.a.t === 'num' ? `${TEXFN[n.f]} ${toTex(n.a)}` : `${TEXFN[n.f]}\\left(${toTex(n.a)}\\right)`;
    case 'bin':
      switch (n.op) {
        case '+': return `${toTex(n.a)}+${wrap(n.b, n.b.t === 'neg' ? 2 : 1)}`;
        case '-': return `${toTex(n.a)}-${wrap(n.b, 2)}`;
        case '*': {
          const l = wrap(n.a, 2), r = wrap(n.b, 2);
          const tight = !/^[\d]/.test(r) && !(n.b.t === 'bin' && n.b.op === '/') ;
          return tight && (/[\d})]$/.test(l) || n.a.t !== 'fn') && n.a.t !== 'fn' ? `${l}\\,${r}` : `${l}\\cdot ${r}`;
        }
        case '/': return `\\frac{${toTex(n.a)}}{${toTex(n.b)}}`;
        default:
          if (n.a.t === 'fn' && TEXFN[n.a.f] && !n.a.f.startsWith('arc') && n.b.t === 'num')
            return `${TEXFN[n.a.f]}^{${toTex(n.b)}}\\left(${toTex(n.a.a)}\\right)`;
          return `${n.a.t === 'fn' && n.a.f !== 'abs' ? `\\left(${toTex(n.a)}\\right)` : wrap(n.a, 5)}^{${toTex(n.b)}}`;
      }
  }
}

/* ---------- adımlı türev ---------- */
export interface DStep { rule: string; en: string; why: string; tex: string }

export function differentiate(input: Node, v = 'x'): { result: Node; steps: DStep[] } {
  const steps: DStep[] = [];
  const D = (n: Node) => `\\frac{d}{d${v}}\\left[${toTex(n)}\\right]`;
  const push = (rule: string, en: string, why: string, tex: string) => steps.push({ rule, en, why, tex });
  const X: Node = { t: 'var', n: v };

  function d(n: Node): Node {
    if (!hasVar(n, v)) return num(0);
    if (same(n, X)) return num(1);
    if (n.t === 'neg') return { t: 'neg', a: d(n.a) };
    if (n.t === 'fn') return dfn(n);
    if (n.t !== 'bin') return num(0);
    const { a, b } = n;
    if (n.op === '+' || n.op === '-') {
      if (hasVar(a, v) && hasVar(b, v))
        push(n.op === '+' ? 'Toplam kuralı' : 'Fark kuralı', n.op === '+' ? 'Sum Rule' : 'Difference Rule', 'Terimlerin türevi ayrı ayrı alınır.', `${D(n)}=${D(a)}${n.op}${D(b)}`);
      return bin(n.op, d(a), d(b));
    }
    if (n.op === '*') {
      if (!hasVar(a, v)) { const r = d(b); return bin('*', a, r); }
      if (!hasVar(b, v)) { const r = d(a); return bin('*', b, r); }
      push('Çarpım kuralı', 'Product Rule', 'Değişken içeren iki çarpan var: (uv)′ = u′v + uv′.', `${D(n)}=${D(a)}\\cdot ${toTexP(b)}+${toTexP(a)}\\cdot ${D(b)}`);
      return bin('+', bin('*', d(a), b), bin('*', a, d(b)));
    }
    if (n.op === '/') {
      if (!hasVar(b, v)) return bin('/', d(a), b);
      push('Bölüm kuralı', 'Quotient Rule', 'Payda değişken içeriyor: (u/v)′ = (u′v − uv′)/v².', `${D(n)}=\\frac{${D(a)}\\cdot ${toTexP(b)}-${toTexP(a)}\\cdot ${D(b)}}{\\left(${toTex(b)}\\right)^2}`);
      return bin('/', bin('-', bin('*', d(a), b), bin('*', a, d(b))), bin('^', b, num(2)));
    }
    // üs
    if (!hasVar(b, v)) {
      const inner = !same(a, X);
      const outer = simplify(bin('*', b, bin('^', a, simplify(bin('-', b, num(1))))));
      push(inner ? 'Kuvvet + zincir kuralı' : 'Kuvvet kuralı', inner ? 'Power + Chain Rule' : 'Power Rule',
        inner ? 'Üs iner, üs bir azalır; içteki ifadenin türeviyle çarpılır.' : 'Üs katsayı olarak iner ve bir azalır.',
        `${D(n)}=${toTex(outer)}${inner ? `\\cdot ${D(a)}` : ''}`);
      return bin('*', outer, d(a));
    }
    if (!hasVar(a, v)) {
      const isE = a.t === 'const' && a.n === 'e';
      const outer = isE ? n : bin('*', n, fn('ln', a));
      push(same(b, X) ? 'Üstel kural' : 'Üstel + zincir kuralı', 'Exponential Rule',
        isE ? 'eᵘ kendisidir; üssün türeviyle çarpılır.' : 'aᵘ’nun türevi aᵘ·ln a·u′ olur.', `${D(n)}=${toTex(outer)}${same(b, X) ? '' : `\\cdot ${D(b)}`}`);
      return bin('*', outer, d(b));
    }
    push('Logaritmik türev', 'Logarithmic Differentiation', 'Hem taban hem üs değişken: iki tarafın ln’i alınır.',
      `y=${toTex(n)}\\;\\Rightarrow\\;\\ln y=${toTexP(b)}\\cdot\\ln\\left(${toTex(a)}\\right)\\;\\Rightarrow\\;y'=y\\cdot ${D(bin('*', b, fn('ln', a)))}`);
    return bin('*', n, d(bin('*', b, fn('ln', a))));
  }

  function toTexP(n: Node) { return prec(n) < 2 ? `\\left(${toTex(n)}\\right)` : toTex(n); }

  function dfn(n: Node & { t: 'fn' }): Node {
    const u = n.a, sq = (z: Node) => bin('^', z, num(2));
    const table: Record<string, () => Node> = {
      sin: () => fn('cos', u), cos: () => ({ t: 'neg', a: fn('sin', u) }), tan: () => sq(fn('sec', u)),
      sec: () => bin('*', fn('sec', u), fn('tan', u)), csc: () => ({ t: 'neg', a: bin('*', fn('csc', u), fn('cot', u)) }),
      cot: () => ({ t: 'neg', a: sq(fn('csc', u)) }),
      arcsin: () => bin('/', num(1), fn('sqrt', bin('-', num(1), sq(u)))),
      arccos: () => ({ t: 'neg', a: bin('/', num(1), fn('sqrt', bin('-', num(1), sq(u)))) }),
      arctan: () => bin('/', num(1), bin('+', num(1), sq(u))),
      ln: () => bin('/', num(1), u), log: () => bin('/', num(1), bin('*', u, fn('ln', num(10)))),
      exp: () => fn('exp', u), sqrt: () => bin('/', num(1), bin('*', num(2), fn('sqrt', u))),
      cbrt: () => bin('/', num(1), bin('*', num(3), sq(fn('cbrt', u)))),
      abs: () => bin('/', u, fn('abs', u)),
    };
    const outer = table[n.f]();
    const inner = !same(u, X);
    push(inner ? 'Zincir kuralı' : 'Temel türev', inner ? 'Chain Rule' : 'Basic Derivative',
      inner ? 'Önce dıştaki fonksiyonun türevi (içi aynen kalır), sonra içtekinin türevi.' : 'Türev tablosundan okunur.',
      `${D(n)}=${toTex(simplify(outer))}${inner ? `\\cdot ${D(u)}` : ''}`);
    return bin('*', outer, d(u));
  }

  const result = simplify(simplify(d(input)));
  return { result, steps };
}
