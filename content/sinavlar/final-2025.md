---
id: final-2025
title: 2025-26 Güz Finali
scope: Bütün üniteler
date: 11 Ocak 2026
minutes: 120
note: Bu sınavda haftalık ders planında bulunmayan üç konu da soruldu (optimizasyon, dönel cisim, karşılaştırma testi); hepsi 7. ünitede. Çizim soruları sonuç sorularına dönüştürüldü.
src: F25
order: 4
---
?? mc 3 karsilastirma-testi
$\displaystyle\int_0^\infty\frac x{2x^3+1}dx$ hakkında doğru gerekçe?
+ Yakınsak: $x\ge1$’de $\frac x{2x^3+1}<\frac1{2x^2}$ ve $[0,1]$’de sürekli
- Iraksak: integrand $\frac1x$’ten küçük :: Iraksaktan küçük olmak bilgi vermez.
- Yakınsak: integrand 0’a gidiyor :: Tek başına yetmez ($\frac1x$).
- Iraksak: üst sınır sonsuz :: Sonsuz sınır ıraksaklık demek değil.
v: limit(x/(2*x**3+1)*2*x**2,x,oo)==1
hint: Büyük $x$’te neye benziyor?
sol: $\frac x{2x^3+1}<\frac x{2x^3}=\frac1{2x^2}$ ;; $p=2>1$: yakınsak
src: F25 s.1, Q1(a)
?? num 2 belirli-degisken-degistirme-ve-alan
$y=2x-1$ ile $y=2x-x^2$ arasındaki alan?
ans: 4/3
v: integrate((2*x-x**2)-(2*x-1),(x,-1,1))
bad: 2/3 :: $[-1,1]$’in tamamını al.
hint: Kesişim $x=\pm1$.
sol: $\int_{-1}^1(1-x^2)dx=\frac43$
src: F25 s.1, Q1(b)
?? mc 2 ortalama-deger-teoremi
$[-\pi,\pi]$’de Ortalama Değer Teoremi’nin şartlarını sağlayan?
- $\frac1x$ :: $0$’da süreksiz.
- $|x|$ :: $0$’da türevsiz.
- $\tan x$ :: $\pm\frac\pi2$’de süreksiz.
+ $x^2\sin x$
v: True
hint: Sürekli ve türevlenebilir.
sol: Çarpımın iki çarpanı da her yerde türevlenebilir.
src: F25 s.2, T1
?? num 2 lhopital
$\displaystyle\lim_{x\to\infty}x^{1/x}$?
ans: 1
v: 1
bad: 0 :: Bu $\ln y$’nin limiti.
hint: $\ln y=\frac{\ln x}x$
sol: $\ln y\to0\Rightarrow y\to1$
src: F25 s.2, T2
?? expr 1 ilkel-fonksiyonlar
$F'(x)=2x$, $F(1)=3$ ise $F(x)$?
ans: x^2+2
v: x**2+2
bad: x^2+3 :: $F(1)=1+C=3$.
bad: x^2 :: Koşulu kullan.
hint: $x^2+C$
sol: $C=2$
src: F25 s.2, T3
?? num 2 asimptotlar
$f(x)=\dfrac{x-1}{x(x-1)}$’in düşey asimptotu $x=?$
ans: 0
v: 0
bad: 1 :: $x=1$ giderilebilir delik: çarpan sadeleşir.
hint: Önce sadeleştir.
sol: $\frac1x$ ($x\ne1$) ;; $x=0$
src: F25 s.2, T4
?? mc 2 temel-teorem
$F(x)=\displaystyle\int_{x^2}^{1}f(t)\,dt$ ise $F'(x)$?
- $f(1)-f(x^2)$ :: Bu bir türev değil.
- $-f(x^2)$ :: Zincir: $2x$ eksik.
- $f(1)-2xf(x^2)$ :: Sabit sınırın türevi 0.
+ $-2x\,f(x^2)$
v: True
hint: $x$ alt sınırda.
sol: $-f(x^2)\cdot2x$
src: F25 s.2, T5
?? mc 1 has-olmayan-integraller
Hangisi yakınsaktır?
- $\int_1^\infty\frac{dx}x$ :: $p=1$
+ $\int_1^\infty\frac{dx}{x^2}$
- $\int_1^\infty\frac{dx}{\sqrt x}$ :: $p=\frac12$
- $\int_1^\infty dx$ :: Sınırsız büyür.
v: integrate(1/x**2,(x,1,oo))==1
hint: $p>1$
sol: $p=2$
src: F25 s.2, T6 (seçenekler uyarlandı)
?? mc 2 trigonometrik-donusum
$\displaystyle\int\frac{dx}{\sqrt{4-x^2}}$ için uygun dönüşüm?
+ $x=2\sin u$
- $x=2\tan u$ :: $4+x^2$ için.
- $x=2\sec u$ :: $x^2-4$ için.
- $x=\sin u$ :: $a=2$.
v: True
hint: $a^2-x^2$
sol: $\sqrt{4-4\sin^2u}=2\cos u$
src: F25 s.2, T7 (seçenekler uyarlandı)
?? num 2 optimizasyon
Çevresi 40 olan dikdörtgenin en büyük alanı?
ans: 100
v: 100
hint: $x(20-x)$
sol: $x=10$, $A=100$
src: F25 s.2, T8
?? mc 2 donel-cisim-hacmi
$y=x$, $y=x^2$ arasındaki bölge $x$-ekseni etrafında dönüyor:
- $\pi\int_0^1(x-x^2)^2dx$ :: $R^2-r^2$.
+ $\pi\int_0^1(x^2-x^4)dx$
- $\pi\int_0^1(x^4-x^2)dx$ :: Dış yarıçap $x$.
- $\int_0^1(x^2-x^4)dx$ :: $\pi$ eksik.
v: True
hint: Pul.
sol: $R=x$, $r=x^2$
src: F25 s.2, T10 (seçenekler uyarlandı)
?? num 3 kismi-integrasyon
$\displaystyle\int_1^2x^{-2}\ln x\,dx$?
ans: (1-ln(2))/2
v: integrate(log(x)/x**2,(x,1,2))
bad: (1+ln(2))/2 :: $-\frac{\ln x}x$’in işareti.
hint: $u=\ln x$, $v=-\frac1x$
sol: $\left[-\frac{\ln x}x-\frac1x\right]_1^2$ ;; $-\frac{\ln2}2-\frac12+1$
src: F25 s.3, Q3(a)
?? int 3 basit-kesirler
$\displaystyle\int\frac{5x^2+3x-2}{x^2(x+2)}dx$, $x>0$
ans: 2ln(x)+1/x+3ln(x+2)
v: (5*x**2+3*x-2)/(x**2*(x+2))
bad: 2ln(x)-1/x+3ln(x+2) :: $\int-x^{-2}dx=+\frac1x$.
hint: $\frac Ax+\frac B{x^2}+\frac C{x+2}$
sol: $A=2,B=-1,C=3$ ;; $2\ln|x|+\frac1x+3\ln|x+2|+C$
src: F25 s.3, Q3(b)
?? int 3 trigonometrik-donusum
$\displaystyle\int\frac{dx}{(x^2+4)^{3/2}}$
ans: x/(4sqrt(x^2+4))
v: 1/(x**2+4)**Rational(3,2)
hint: $x=2\tan\theta$
sol: $\frac14\int\cos\theta\,d\theta$ ;; $\frac x{4\sqrt{x^2+4}}+C$
src: F25 s.3, Q3(c)
?? num 3 konkavlik-ve-egri-cizimi
$f(x)=\dfrac1{1+x^2}$’nin pozitif büküm noktasının $x$ değeri?
ans: 1/sqrt(3)
v: 1/sqrt(3)
bad: 3/4 :: Bu $y$ değeri.
hint: $6x^2-2=0$
sol: $x^2=\frac13$, işaret değişir.
src: F25 s.4, Q4(c)
?? num 2 monotonluk-ve-birinci-turev-testi
$f(x)=\dfrac1{1+x^2}$’nin yerel maksimum **değeri**?
ans: 1
v: 1
bad: 0 :: Bu yeri; değeri $f(0)=1$.
hint: $f'=0$
sol: $x=0$, $f(0)=1$
src: F25 s.4, Q4(b)
