?? num 1 ekstremum-degerler
$f(x)=x^2-4x+1$’in $[0,5]$’teki mutlak maksimum değeri?
ans: 6
v: Max(1,-3,6)
bad: 5 :: Bu $x$; $f(5)=6$.
bad: -3 :: Bu minimum.
hint: $f(0),f(2),f(5)$
sol: $1,-3,6$ ;; $6$
?? num 2 ortalama-deger-teoremi
$f(x)=\sqrt x$, $[0,4]$ için MVT’deki $c$?
ans: 1
v: 1
bad: 1/2 :: Bu kiriş eğimi.
hint: $\frac1{2\sqrt c}=\frac24$
sol: $\sqrt c=1$ ;; $c=1$
?? mc 1 monotonluk-ve-birinci-turev-testi
$f'(x)=(x-1)(x+2)$ ise $f$ nerede azalandır?
+ $(-2,1)$
- $(-\infty,-2)$ :: Orada $f'>0$.
- $(1,\infty)$ :: Orada $f'>0$.
- $(-1,2)$ :: Kökler $1$ ve $-2$.
v: solveset((x-1)*(x+2)<0,x,S.Reals)==Interval.open(-2,1)
hint: $x=0$ dene.
sol: $f'(0)=-2<0$ ;; $(-2,1)$
?? expr 2 asimptotlar
$f(x)=\dfrac{x^2+3x}{x-1}$’in eğik asimptotu $y=\dots$
ans: x+4
v: x+4
bad: x+3 :: Bölmeyi tamamla: $x^2+3x=(x-1)(x+4)+4$.
hint: Polinom bölmesi.
sol: $x+4+\frac4{x-1}$
?? num 2 konkavlik-ve-egri-cizimi
$f(x)=x^3-6x^2+5$’in büküm noktasının $x$ değeri?
ans: 2
v: solve(6*x-12,x)[0]
bad: 4 :: Bu kritik nokta.
hint: $f''=0$
sol: $6x-12=0$ ;; $2$
?? num 2 lhopital
$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$?
ans: 1/2
v: limit((1-cos(x))/x**2,x,0)
bad: 0 :: $\frac00$.
bad: 1 :: Paydanın ikinci türevi 2.
hint: İki kez.
sol: $\frac{\sin x}{2x}\to\frac12$
?? num 3 lhopital
$\displaystyle\lim_{x\to0}(1+3x)^{1/x}$?
ans: e^3
v: limit((1+3*x)**(1/x),x,0)
bad: 1 :: $1^\infty$ belirsiz.
bad: 3 :: $e$ üzeri al.
hint: $\ln y=\frac{\ln(1+3x)}x$
sol: $\ln y\to3$ ;; $e^3$
?? num 3 konkavlik-ve-egri-cizimi
$f(x)=x^4-4x^3$’ün kaç büküm noktası vardır?
ans: 2
v: len(solve(12*x**2-24*x,x))
bad: 1 :: $f''=12x(x-2)$: iki kök de tek katlı.
hint: $f''=12x(x-2)$
sol: $x=0$ ve $x=2$’de işaret değişir.
