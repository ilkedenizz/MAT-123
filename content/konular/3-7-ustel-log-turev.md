---
id: ustel-ve-logaritmik-turev
unit: 3
order: 7
title: Ters Fonksiyonun, Üstel ve Logaritmanın Türevi
en: Derivatives of Inverse Functions and Logarithms
sec: 3.8
week: 7
summary: $(e^x)'=e^x$ ve $(\ln x)'=\frac1x$ nereden gelir? $x^x$ gibi fonksiyonlar için logaritmik türev.
goals: Ters fonksiyonun türevini noktada hesaplamak; $e^u$, $a^u$, $\ln u$ türevlerini almak; Logaritmik türev uygulamak
hard: $x^{2x}$ gibi hem tabanı hem üssü değişen ifadeler. Üç vizede de birer soru geldi.
src: DER s.35, 43-55 | Derivative-4 (4-5. sorular), Derivative-5 ve Derivative-6: ters fonksiyon, üstel, logaritmik türev; INT s.24-26 | ln ve üstel türevler; M24 s.3 | Q3; M25 s.3 | Q3(b); M26 s.4 | Q6(a), (c)
missing: Kitaptan taranan önerilen alıştırmalar arasında 3.8 bölümü **yok**; bu konu “Derivative Problems” dosyasındaki çözümlü sorulara dayanıyor.
---
## Kendisinin türevi olan fonksiyon

$a^x$ için fark oranı:
$$\frac{a^{x+h}-a^x}h=a^x\cdot\frac{a^h-1}h$$
Harika bir şey oldu: $x$ ile $h$ ayrıldı. Yani $a^x$’in eğimi, **kendi değerinin** sabit bir katıdır; o sabit $x=0$’daki eğimdir. $e$ sayısı bu sabit tam 1 olsun diye seçilmiştir:
$$(e^x)'=e^x,\qquad (a^x)'=a^x\ln a$$
İkincisi $a^x=e^{x\ln a}$ ve zincir kuralından gelir. $\ln a$, 1.4’te gördüğümüz “$0{,}69$ ve $1{,}10$” sayılarıdır.

@@ us-log {"mode":"slope"}

## Ters fonksiyonun türevi

$f$ ile $f^{-1}$ grafikleri $y=x$’e göre simetriktir. Yansımada yatay ile düşey yer değiştirir, eğim **ters çevrilir** ($\frac{dy}{dx}\to\frac{dx}{dy}$):
$$\big(f^{-1}\big)'(b)=\frac1{f'(a)},\qquad b=f(a)$$

:::ornek $\ln x$’in türevi
== Tersten yaz
$y=\ln x\iff e^y=x$
== Kapalı türev
$e^y\cdot y'=1$
== Çek
$y'=\dfrac1{e^y}=\dfrac1x$. Yani $(\ln x)'=\frac1x$; zincirle $(\ln u)'=\dfrac{u'}u$.
:::

:::ornek Formülü bulmadan
$f(x)=x^3+x$ için $(f^{-1})'(2)$?
== Hangi $a$?
$x^3+x=2\Rightarrow a=1$.
== $f'(a)$
$f'(x)=3x^2+1$, $f'(1)=4$.
== Ters çevir
$\frac14$. Uyarı: $f'(2)$ kullanmak yaygın hatadır; 2, $f$’nin **çıktısıdır**.
:::

## Logaritmik türev

Üç tür karıştırılır:

| Biçim | Örnek | Kural |
|---|---|---|
| değişken$^{\text{sabit}}$ | $x^5$ | kuvvet |
| sabit$^{\text{değişken}}$ | $5^x$ | üstel |
| değişken$^{\text{değişken}}$ | $x^x$ | **logaritmik türev** |

Üçüncüde $\ln$ alınca üs aşağı iner ve ifade sıradan bir çarpıma dönüşür.

:::ornek $x^{2x}$ :: M26 s.4, Q6(c)
$f(x)=x^{2x}$, $x>0$
== $\ln$ al
$\ln y=2x\ln x$
== İki tarafı türet
$\dfrac{y'}y=2\ln x+2x\cdot\dfrac1x=2\ln x+2$
== $y$ ile çarp
$y'=x^{2x}(2\ln x+2)$. Sonunda $y$’yi $x$ cinsinden yazmayı unutma.
:::

:::ornek Teğet doğrusu :: M24 s.3, Q3
$y=(\ln x)^x$ eğrisinin $x=e$’deki teğeti.
== $\ln$ al ve türet
$\ln y=x\ln(\ln x)$, $\ \dfrac{y'}y=\ln(\ln x)+x\cdot\dfrac1{\ln x}\cdot\dfrac1x=\ln(\ln x)+\dfrac1{\ln x}$
== $x=e$
$\ln e=1$, $\ln1=0$: $y=1$, $y'=1\cdot(0+1)=1$.
== Doğru
$y-1=x-e\Rightarrow y=x-e+1$
:::

@@ turev-adimlayici {"f":"x^(2x)"}

:::uyari
$(x^x)'=x\cdot x^{x-1}$ **yanlış**: kuvvet kuralı sabit üs ister. $(2^x)'=x2^{x-1}$ de yanlış. Üste bak: içinde $x$ varsa kuvvet kuralını unut.
:::

:::alternatif
Banka hesabındaki paranın artış hızı **o anki parayla** orantılıysa büyüme üsteldir. $e^x$ “%100 sürekli faiz”: 1 liran varken saniyede 1 lira, 50 liran varken 50 lira hızla artar. $(e^x)'=e^x$’in anlamı budur. $e^{3x}$ üç kat hızlı: türevi $3e^{3x}$.

Logaritmik türev yalnız üsler için değil, uzun çarpımlar için de kolaylıktır: $y=\frac{x^2\sqrt{x+1}}{(x-3)^4}$ için $\ln y=2\ln x+\frac12\ln(x+1)-4\ln(x-3)$, sonra $\frac{y'}y=\frac2x+\frac1{2(x+1)}-\frac4{x-3}$. Bölüm kuralına hiç girmedik.
:::
%% alistirma
?? expr 1
$y=\ln(x^2+1)$ türevi?
ans: 2x/(x^2+1)
v: diff(log(x**2+1),x)
bad: 1/(x^2+1) :: $\frac{u'}u$; payda $u'=2x$ olmalı.
hint: $(\ln u)'=\frac{u'}u$
sol: $u=x^2+1$, $u'=2x$ ;; $\frac{2x}{x^2+1}$
src: M26 s.4, Q6(a)
?? expr 1
$y=3^x$ türevi?
ans: 3^x ln(3)
v: diff(3**x,x)
bad: x*3^(x-1) :: Üs değişken: kuvvet kuralı kullanılamaz.
bad: 3^x :: Yalnız $e^x$ kendisine eşittir.
hint: $(a^x)'=a^x\ln a$
sol: $3^x\ln3$
?? expr 2
$y=x^{\cos x}$ ($x>0$) türevi?
ans: x^(cos(x))*(cos(x)/x - ln(x)sin(x))
v: diff(x**cos(x),x)
bad: cos(x)*x^(cos(x)-1) :: Üs sabit değil.
bad: cos(x)/x-ln(x)sin(x) :: Bu $\frac{y'}y$; $y$ ile çarpmadın.
hint: $\ln y=\cos x\cdot\ln x$
sol: $\frac{y'}y=-\sin x\ln x+\frac{\cos x}x$ ;; $y'=x^{\cos x}\left(\frac{\cos x}x-\ln x\sin x\right)$
src: M25 s.3, Q3(b)
?? num 2
$f(x)=x^3+2x-1$ ise $(f^{-1})'(2)$ kaçtır?
ans: 1/5
v: 1/diff(x**3+2*x-1,x).subs(x,1)
bad: 1/14 :: $f'(2)$ kullandın; $f(a)=2$ olan $a$’yı bul.
bad: 5 :: Ters çevirmeyi unuttun.
hint: $f(a)=2$: $a=1$ dene.
sol: $f(1)=2$ ;; $f'(1)=3+2=5$ ;; $\frac15$
?? expr 2
$y=xe^{-x}$ türevi?
ans: (1-x)e^(-x)
v: diff(x*exp(-x),x)
bad: (1+x)e^(-x) :: $(e^{-x})'=-e^{-x}$.
bad: -e^(-x) :: Çarpım kuralı gerekir.
hint: Çarpım + zincir.
sol: $e^{-x}+x(-e^{-x})$ ;; $=(1-x)e^{-x}$
?? num 3
$f(x)=\log_ax$’in $x=1$’deki eğimi 2 ise $a$ kaçtır?
ans: sqrt(e)
v: exp(Rational(1,2))
bad: e^2 :: $\frac1{\ln a}=2\Rightarrow\ln a=\frac12$.
hint: $\log_ax=\frac{\ln x}{\ln a}$
sol: $f'(x)=\frac1{x\ln a}$ ;; $\frac1{\ln a}=2$ ;; $a=e^{1/2}$
src: DER s.55, 5. soru
%% kontrol
?? mc 1
Hangisi logaritmik türev **gerektirir**?
- $x^7$ :: Kuvvet kuralı.
- $7^x$ :: Üstel kural.
+ $(\sin x)^x$
- $e^{\sin x}$ :: Üstel + zincir.
v: True
hint: Hem taban hem üs değişken olan?
sol: $(\sin x)^x$: taban da üs de $x$ içeriyor.
?? num 2
$f(x)=e^x-x$ eğrisinin yatay teğetli noktasının $x$ değeri?
ans: 0
v: solve(exp(x)-1,x)[0]
bad: 1 :: $e^x=1\Rightarrow x=0$; 1, $f(0)$ değeridir.
hint: $f'(x)=0$
sol: $e^x-1=0$ ;; $x=0$; nokta $(0,1)$
src: M24 s.4, Q6(d)
?? num 2
$y=x^x$ için $y'(1)$?
ans: 1
v: diff(x**x,x).subs(x,1)
bad: 0 :: $\ln1=0$ ama yanında $+1$ var.
hint: $y'=x^x(\ln x+1)$
sol: $1\cdot(0+1)=1$
