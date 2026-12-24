"""Bütün soruların cevabını SymPy ile bağımsız olarak doğrular.

Kullanım:  pip install sympy  &&  python scripts/verify_math.py
Her soruda `v:` satırı, cevabı soru metninden YENİDEN hesaplayan bir SymPy ifadesidir.
"""
import glob
import sys
from sympy import *  # noqa
from sympy.calculus.util import function_range
from sympy.parsing.sympy_parser import (parse_expr, standard_transformations,
    implicit_multiplication_application, convert_xor)
import builtins
import re  # sympy.re ile çakışmaması için yıldızlı importtan sonra

x, t, h, n, k, y, u, a, b, c, r, s = symbols('x t h n k y u a b c r s', real=True)
f_range = lambda e, *_: function_range(e, x, S.Reals)
NS = {**globals(), "real_root": real_root, 'max': builtins.max, 'min': builtins.min, 'sum': builtins.sum}
TR = standard_transformations + (implicit_multiplication_application, convert_xor)
LOCAL = dict(x=x, t=t, h=h, n=n, k=k, y=y, u=u, a=a, b=b, c=c, r=r, s=s, e=E, pi=pi, ln=log, arcsin=asin, arccos=acos,
             arctan=atan, sqrt=sqrt, cbrt=lambda z: real_root(z, 3), abs=Abs, inf=oo)
PTS = [Rational(p, 100) for p in (-261, -127, -43, 13, 37, 71, 119, 161, 287, 530)]


def ans(txt, var=x):
    txt = re.sub(r'\|([^|]+)\|', r'abs(\1)', txt.replace('∞', 'inf'))
    return parse_expr(txt, local_dict=LOCAL, transformations=TR)


def close(p, q, var):
    seen = 0
    for v in PTS:
        try:
            A, B = complex(N(sympify(p).subs(var, v))), complex(N(sympify(q).subs(var, v)))
        except (TypeError, ValueError, ZeroDivisionError):
            continue
        if abs(A.imag) > 1e-9 or abs(B.imag) > 1e-9 or A != A or B != B:
            continue
        seen += 1
        if abs(A - B) > 1e-7 * builtins.max(1, abs(A)):
            return False
    return seen >= 3


def main():
    bad, count = [], 0
    for path in sorted(glob.glob('content/**/*.md', recursive=True)):
        text = open(path, encoding='utf-8').read()
        for i, ch in enumerate(re.split(r'^\?\? ', text, flags=re.M)[1:], 1):
            count += 1
            typ = ch.split()[0]
            get = lambda key: (re.search(rf'^{key}: ?(.*)$', ch, re.M) or [None, None])[1]
            v, A, var = get('v'), get('ans'), symbols(get('var') or 'x', real=True)
            tag = f'{path} #{i} ({typ})'
            try:
                if not v:
                    raise ValueError('v: satırı yok')
                val = eval(v, NS)  # içerik dosyaları projenin kendisine ait
                if typ == 'mc':
                    n_ok = len(re.findall(r'^\+ ', ch, re.M))
                    ok = val == True and n_ok == 1  # noqa: E712
                elif typ == 'num':
                    if A == 'yok':
                        ok = val == 'dne'
                    else:
                        T = ans(A)
                        ok = (T == val) if (T in (oo, -oo) or val in (oo, -oo)) else abs(N(T - val)) < 1e-9
                elif typ == 'expr':
                    ok = close(ans(A), val, var)
                else:
                    ok = close(diff(ans(A), var), val, var)
                if not ok:
                    bad.append(f'{tag}: ans={A!r} v={v!r} -> {val}')
            except Exception as e:  # noqa: BLE001
                bad.append(f'{tag}: {type(e).__name__}: {e} | v={v!r} ans={A!r}')
    print(f'{count} soru denetlendi, {len(bad)} sorun')
    print('\n'.join(bad))
    sys.exit(bool(bad))


main()
