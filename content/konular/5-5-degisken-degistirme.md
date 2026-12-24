---
id: degisken-degistirme
unit: 5
order: 5
title: Belirsiz İntegral ve Değişken Değiştirme
en: Indefinite Integrals and the Substitution Method
sec: 5.5
week: 12
summary: Zincir kuralının geri vitesi. Doğru $u$’yu seçmeyi öğren.
goals: $u=g(x)$ seçmek ve $du$ yazmak; İntegrali tümüyle $u$ cinsine çevirmek; Sabit çarpanı dengelemek
hard: Hangi parçanın $u$ olacağını görmek. İpucu: türevi de (sabit farkıyla) integralin içinde duran parça.
src: INT s.24-36 | Integral-3 ve 4: logaritmik/üstel ilkeller ve değişken değiştirme soruları; GUIDE s.6 | terimler
---
## Zincir kuralının tersi

$\frac d{dx}F(g(x))=f(g(x))\,g'(x)$ idi. Tersinden:

:::formul Değişken değiştirme (substitution)
$$\int f(g(x))\,g'(x)\,dx=\int f(u)\,du,\qquad u=g(x),\ du=g'(x)\,dx$$
:::

Yani içeride bir fonksiyon **ve yanında onun türevi** varsa hepsi tek harfe iner. “İç fonksiyon $u$, dışarıda bekleyen türevi $du$.”

@@ degisken-degistirme

:::ornek Sabit eksikse
$\displaystyle\int x\,e^{x^2}\,dx$
== $u$ seç
İçteki $x^2$; türevi $2x$. Yanında $x$ var, yalnız 2 eksik: sorun değil.
== $du$
$du=2x\,dx\Rightarrow x\,dx=\frac12du$
== Çevir ve al
$\frac12\int e^u\,du=\frac12e^u+C$
== Geri dön
$\frac12e^{x^2}+C$. Kontrol: türev $\frac12e^{x^2}\cdot2x$ ✓
:::

:::ornek Gizli türev
$\displaystyle\int\frac{\ln x}x\,dx$
== $u$ seç
$\frac1x$, $\ln x$’in türevi: $u=\ln x$, $du=\frac{dx}x$
== Al
$\int u\,du=\frac{u^2}2+C=\frac{(\ln x)^2}2+C$
:::

:::ornek Artan $x$’i de çevir
$\displaystyle\int x\sqrt{x+1}\,dx$
== $u=x+1$
$dx=du$, ama dışarıda $x$ kaldı: $x=u-1$.
== Çevir
$\int(u-1)u^{1/2}\,du=\int(u^{3/2}-u^{1/2})\,du$
== Al ve dön
$\frac25(x+1)^{5/2}-\frac23(x+1)^{3/2}+C$
:::

## Sık çıkan kalıplar

| İntegral | $u$ | Sonuç |
|---|---|---|
| $\int\frac{g'}g\,dx$ | $g$ | $\ln\lvert g\rvert+C$ |
| $\int g'e^{g}\,dx$ | $g$ | $e^g+C$ |
| $\int\tan x\,dx$ | $\cos x$ | $-\ln\lvert\cos x\rvert+C$ |
| $\int\frac{dx}{a^2+x^2}$ | $\frac xa$ | $\frac1a\arctan\frac xa+C$ |

:::uyari
Değiştirmeden sonra integralde **hiç $x$ kalmamalı**. $\int e^{x^2}dx$’te $x$ çarpanı yok; $u=x^2$ derken $\frac1{2x}$ dışarı çıkaramazsın, çünkü sabit değildir. (Bu integralin temel fonksiyonlarla ilkeli zaten yoktur.)
:::

:::alternatif
Kuyruktaki uzun ismi kısaltmak gibi: “Fen Edebiyat Fakültesi” yerine “FEF” yazarsın, cümle sadeleşir. Ama kısaltma tablosunu ($du=\dots$) da değiştirmen gerekir; çünkü $x$’te bir adım, $u$’da $g'(x)$ adımdır.

Pratik: “parantezin / kökün / üssün / paydanın **içini** $u$ dene, türevi dışarıda mı bak.”
$\int\cos^3x\sin x\,dx$: üssün içi $\cos x$, türevi $-\sin x$ dışarıda ✓ $\Rightarrow-\frac{\cos^4x}4+C$.
$\int\frac{e^x}{1+e^x}dx$: paydanın türevi payda ✓ $\Rightarrow\ln(1+e^x)+C$.
:::
%% alistirma
?? int 1
$\displaystyle\int2x(x^2+1)^4\,dx$
ans: (x^2+1)^5/5
v: 2*x*(x**2+1)**4
bad: (x^2+1)^5 :: $u^4$’ün ilkeli $\frac{u^5}5$.
hint: $u=x^2+1$, $du=2x\,dx$
sol: $\int u^4du=\frac{u^5}5$ ;; $\frac{(x^2+1)^5}5+C$
?? int 1
$\displaystyle\int\cos(5x)\,dx$
ans: sin(5x)/5
v: cos(5*x)
bad: 5sin(5x) :: Bölmen gerekirdi.
hint: $u=5x$, $dx=\frac{du}5$
sol: $\frac15\sin5x+C$
?? int 2
$\displaystyle\int\frac{x}{x^2+4}\,dx$
ans: ln(x^2+4)/2
v: x/(x**2+4)
bad: ln(x^2+4) :: Payda türevi $2x$; $\frac12$ eksik.
bad: arctan(x/2)/2 :: O, payda $x$ yokken olur.
hint: $u=x^2+4$
sol: $\frac12\int\frac{du}u$ ;; $\frac12\ln(x^2+4)+C$
?? int 2
$\displaystyle\int\frac{e^{\sqrt x}}{\sqrt x}\,dx$, $x>0$
ans: 2e^(sqrt(x))
v: exp(sqrt(x))/sqrt(x)
bad: e^(sqrt(x)) :: $du=\frac{dx}{2\sqrt x}$; 2 çarpanı gelir.
hint: $u=\sqrt x$
sol: $\frac{dx}{\sqrt x}=2\,du$ ;; $2e^{\sqrt x}+C$
?? int 2
$\displaystyle\int\sin^2x\cos x\,dx$
ans: sin(x)^3/3
v: sin(x)**2*cos(x)
hint: $u=\sin x$
sol: $\int u^2du=\frac{\sin^3x}3+C$
?? int 3
$\displaystyle\int\frac{1}{x\ln x}\,dx$, $x>1$
ans: ln(ln(x))
v: 1/(x*log(x))
bad: ln(x ln(x)) :: Paydanın türevi $\ln x+1$; pay bu değil.
hint: $u=\ln x$
sol: $\int\frac{du}u=\ln|u|$ ;; $\ln(\ln x)+C$
src: INT s.62
?? int 3
$\displaystyle\int\frac{e^x}{1+e^{2x}}\,dx$
ans: arctan(e^x)
v: exp(x)/(1+exp(2*x))
bad: ln(1+e^(2x)) :: Paydanın türevi $2e^{2x}$; pay $e^x$.
hint: $e^{2x}=(e^x)^2$
sol: $u=e^x$: $\int\frac{du}{1+u^2}$ ;; $\arctan(e^x)+C$
%% kontrol
?? mc 1
$\int x^2\cos(x^3)\,dx$ için en iyi $u$?
+ $x^3$
- $x^2$ :: Türevi $2x$; dışarıda $\cos(x^3)$ çevrilemez.
- $\cos(x^3)$ :: Türevi $\sin(x^3)$ içerir, integralde yok.
- $x$ :: Hiçbir şey değişmez.
v: True
hint: Türevi dışarıda bekleyen iç fonksiyon.
sol: $(x^3)'=3x^2$ ✓
?? int 2
$\displaystyle\int\tan x\,dx$, ($\cos x>0$)
ans: -ln(cos(x))
v: tan(x)
bad: sec(x)^2 :: Bu türevi.
hint: $\frac{\sin x}{\cos x}$, $u=\cos x$
sol: $-\int\frac{du}u$ ;; $-\ln|\cos x|+C$
?? int 2
$\displaystyle\int\frac{dx}{(2x+1)^2}$
ans: -1/(2(2x+1))
v: 1/(2*x+1)**2
bad: -1/(2x+1) :: $dx=\frac{du}2$.
hint: $u=2x+1$
sol: $\frac12\int u^{-2}du=-\frac1{2u}$
