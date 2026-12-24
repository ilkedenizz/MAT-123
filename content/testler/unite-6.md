?? int 1 temel-integral-formulleri
$\displaystyle\int\frac{dx}{x^2+9}$
ans: arctan(x/3)/3
v: 1/(x**2+9)
bad: arctan(x/3) :: $\frac13$ eksik.
hint: $a=3$
sol: $\frac13\arctan\frac x3+C$
?? int 2 kismi-integrasyon
$\displaystyle\int x\sin x\,dx$
ans: sin(x)-x cos(x)
v: x*sin(x)
bad: sin(x)+x cos(x) :: $v=-\cos x$.
hint: $u=x$, $v=-\cos x$
sol: $-x\cos x+\int\cos x\,dx$
?? num 2 kismi-integrasyon
$\displaystyle\int_1^ex\ln x\,dx$?
ans: (e^2+1)/4
v: integrate(x*log(x),(x,1,E))
bad: (e^2-1)/4 :: Alt sınır: $-(-\frac14)$.
hint: $\left[\frac{x^2}2\ln x-\frac{x^2}4\right]_1^e$
sol: $\frac{e^2}4+\frac14$
?? int 2 trigonometrik-integraller
$\displaystyle\int\sin^3x\,dx$
ans: cos(x)^3/3-cos(x)
v: sin(x)**3
bad: cos(x)-cos(x)^3/3 :: $du=-\sin x\,dx$.
hint: $(1-\cos^2x)\sin x$
sol: $-\int(1-u^2)du$ ;; $-\cos x+\frac{\cos^3x}3+C$
?? int 3 trigonometrik-donusum
$\displaystyle\int\frac{dx}{(9-x^2)^{3/2}}$
ans: x/(9sqrt(9-x^2))
v: 1/(9-x**2)**Rational(3,2)
hint: $x=3\sin\theta$: $\frac19\int\sec^2\theta\,d\theta$
sol: $\frac19\tan\theta$ ;; $\frac x{9\sqrt{9-x^2}}+C$
?? int 2 basit-kesirler
$\displaystyle\int\frac{x+5}{(x+1)(x-1)}\,dx$, $x>1$
ans: 3ln(x-1)-2ln(x+1)
v: (x+5)/((x+1)*(x-1))
bad: 3ln(x+1)-2ln(x-1) :: Katsayılar yer değişmiş.
hint: $x=1$ ve $x=-1$ koy.
sol: $A(x-1)+B(x+1)$: $A=-2$, $B=3$
?? num 2 has-olmayan-integraller
$\displaystyle\int_0^\infty\frac{dx}{1+x^2}$?
ans: pi/2
v: integrate(1/(1+x**2),(x,0,oo))
bad: inf :: $\arctan$ sınırlıdır.
hint: $\lim\arctan b$
sol: $\frac\pi2$
?? num 3 has-olmayan-integraller
$\displaystyle\int_e^\infty\frac{dx}{x(\ln x)^2}$?
ans: 1
v: integrate(1/x**2,(x,1,oo))
hint: $u=\ln x$
sol: $\int_1^\infty u^{-2}du=1$
