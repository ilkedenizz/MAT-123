---
id: zincir-kurali
unit: 3
order: 5
title: Zincir Kuralı
en: The Chain Rule
sec: 3.6
week: 6
summary: İç içe geçmiş fonksiyonların türevi: değişim hızları çarpılır.
goals: Dış ve iç fonksiyonu ayırmak; Zinciri birden çok halka için uygulamak; Tablodan veya soyut $f,g$ ile türev hesaplamak
hard: $f$’nin formülü verilmeden, yalnızca $f(1)$, $f'(1)$ gibi değerlerle hesap (her vizede var).
src: DER s.21-27 | Derivative-3: zincir kuralı; TH s.8-9 | önerilen alıştırmalar (3.6); M24 s.3 | Q4(a), (d); M25 s.3 | Q3(a), (c)
---
## Dişliler

A dişlisi bir tur dönünce B 3 tur, B bir tur dönünce C 2 tur dönüyor. A bir tur dönünce C kaç tur döner? $3\cdot2=6$. **Hızlar çarpılır.** Bileşke fonksiyonda da $x$ değişince $u$ değişir, $u$ değişince $y$:

:::formul Zincir kuralı
$$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx},\qquad \big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$$
Sözle: **dışın türevi (içi aynen bırak) × için türevi.**
:::

@@ zincir

:::neden Neden çarpım?
$\dfrac{\Delta y}{\Delta x}=\dfrac{\Delta y}{\Delta u}\cdot\dfrac{\Delta u}{\Delta x}$ sıradan kesir çarpımıdır. $\Delta x\to0$ iken $\Delta u\to0$ (iç fonksiyon sürekli) ve oranlar türevlere gider. ($\Delta u=0$ olabildiği durumlar için titiz ispat biraz daha uzundur, fikir aynıdır.)
:::

:::ornek Üç katmanlı soğan
$y=\cos^3(5x)$
== Katmanları say
En dış: küp. Orta: kosinüs. En iç: $5x$. ($\cos^3(5x)=(\cos5x)^3$.)
== Dıştan içe
$y'=3(\cos5x)^2\cdot(-\sin5x)\cdot5$
== Topla
$y'=-15\cos^2(5x)\sin(5x)$
:::

:::ornek Çarpım + zincir :: M25 s.3, Q3(a)
$f(x)=x\cos(x^2+5x+1)$
== En dış işlem
Çarpma: önce çarpım kuralı.
== İkinci parçada zincir
$\big(\cos(x^2+5x+1)\big)'=-\sin(x^2+5x+1)\cdot(2x+5)$
== Birleştir
$f'(x)=\cos(x^2+5x+1)-x(2x+5)\sin(x^2+5x+1)$
:::

:::ornek Formülsüz zincir :: M25 s.3, Q3(c)
$g(x)=f(5-4f(2x-1))$, $f(1)=1$, $f'(1)=3$. $g'(1)=?$
== Dış
$g'(x)=f'\big(5-4f(2x-1)\big)\cdot\big(5-4f(2x-1)\big)'$
== İç (içinde yine zincir var)
$\big(5-4f(2x-1)\big)'=-4f'(2x-1)\cdot2=-8f'(2x-1)$
== $x=1$ koy
$2x-1=1$. İç değer: $5-4f(1)=1$. $g'(1)=f'(1)\cdot(-8f'(1))=3\cdot(-24)=-72$.
:::

:::uyari
En sık hata içteki türevi **unutmaktır**: $(\sin2x)'=\cos2x$ yazmak. Kendine “içerisi yalnız $x$ mi?” diye sor; değilse mutlaka bir çarpan daha vardır. İkinci sık hata, dıştaki türevde içi de değiştirmek: $(\sin x^2)'=\cos(2x)\cdot2x$ **yanlış**, $\cos(x^2)\cdot2x$ doğru.
:::

:::alternatif
**Döviz bozdurmak** gibi: 1 dolar = 0,9 euro, 1 euro = 40 lira ise 1 dolar = $0{,}9\cdot40$ lira. Ara para birimi ($u$) aradan çıkar, kurlar çarpılır.

Katı açarak doğrula: $y=(x^2+1)^2$. Zincir: $2(x^2+1)\cdot2x=4x^3+4x$. Açarak: $x^4+2x^2+1\to4x^3+4x$. Aynı. İçteki $2x$’i unutsaydın $2x^2+2$ bulurdun; açma yöntemi hatayı hemen gösterir.
:::
%% alistirma
?? expr 1
$y=(3x+1)^5$ türevi?
ans: 15(3x+1)^4
v: diff((3*x+1)**5,x)
bad: 5(3x+1)^4 :: İçin türevi olan 3’ü unuttun.
hint: Dış: $u^5$. İç: $3x+1$.
sol: $5(3x+1)^4\cdot3$ ;; $=15(3x+1)^4$
?? expr 1
$y=e^{x^2}$ türevi?
ans: 2x e^(x^2)
v: diff(exp(x**2),x)
bad: e^(x^2) :: Üssün türevi $2x$ ile çarpılmalı.
bad: x^2 e^(x^2-1) :: Kuvvet kuralı burada geçmez; değişken üste.
hint: $(e^u)'=e^u\cdot u'$
sol: $e^{x^2}\cdot2x$
?? expr 2
$y=\sqrt{x^2+9}$ türevi?
ans: x/sqrt(x^2+9)
v: diff(sqrt(x**2+9),x)
bad: 1/(2sqrt(x^2+9)) :: İçin türevi $2x$’i çarpmadın.
hint: $(\sqrt u)'=\frac{u'}{2\sqrt u}$
sol: $\frac{2x}{2\sqrt{x^2+9}}$ ;; $=\frac x{\sqrt{x^2+9}}$
?? num 2
$k(x)=f(g(2x))$; $g(2)=1$, $g'(2)=5$, $f'(1)=3$. $k'(1)$ kaçtır?
ans: 30
v: 3*5*2
bad: 15 :: $2x$’in türevi olan 2’yi unuttun.
hint: Üç halka: $f$, $g$, $2x$.
sol: $f'(g(2x))\cdot g'(2x)\cdot2$ ;; $x=1$: $f'(1)\cdot g'(2)\cdot2$ ;; $3\cdot5\cdot2=30$
src: M24 s.3, Q4(a)
?? expr 2
$y=\left(x-\dfrac1x\right)^2$ türevi?
ans: 2(x-1/x)(1+1/x^2)
v: diff((x-1/x)**2,x)
bad: 2(x-1/x) :: İçin türevi $1+\frac1{x^2}$ eksik.
bad: 2(x-1/x)(1-1/x^2) :: $\left(-\frac1x\right)'=+\frac1{x^2}$.
hint: İçin türevi: $1+\frac1{x^2}$
sol: $2\left(x-\frac1x\right)\left(1+\frac1{x^2}\right)$ ;; $=\frac{2(x^4-1)}{x^3}$
src: M24 s.3, Q4(d)
?? expr 3
$y=\sin^3(2x)$ türevi?
ans: 6 sin(2x)^2 cos(2x)
v: diff(sin(2*x)**3,x)
bad: 3 sin(2x)^2 :: İki halka daha var: $\cos2x$ ve 2.
bad: 3 sin(2x)^2 cos(2x) :: $2x$’in türevi olan 2 eksik.
hint: Soğan: küp → sinüs → $2x$.
sol: $3\sin^2(2x)\cdot\cos(2x)\cdot2$ ;; $=6\sin^2(2x)\cos(2x)$
src: DER s.33
%% kontrol
?? expr 1
$y=\tan(2x)$ türevi?
ans: 2sec(2x)^2
v: diff(tan(2*x),x)
bad: sec(2x)^2 :: İçin türevi 2 eksik.
hint: $\sec^2u\cdot u'$
sol: $\sec^2(2x)\cdot2$
src: M26 s.4, Q6(a)
?? num 2
$h(x)=\sqrt{f(x)}$, $f(3)=16$, $f'(3)=8$ ise $h'(3)$?
ans: 1
v: Rational(8,8)
bad: 4 :: Bu $h(3)$.
hint: $h'=\frac{f'}{2\sqrt f}$
sol: $\frac{8}{2\cdot4}=1$
?? mc 2
$\dfrac d{dx}\sin(x^2)$ hangisidir?
- $\cos(2x)$ :: Dış türevde içi aynen bırakmalısın.
+ $2x\cos(x^2)$
- $2\sin x\cos x$ :: Bu $\sin^2x$’in türevi.
- $\cos(x^2)$ :: İçin türevi eksik.
v: diff(sin(x**2),x)==2*x*cos(x**2)
hint: Dış sinüs, iç $x^2$.
sol: $\cos(x^2)\cdot2x$
