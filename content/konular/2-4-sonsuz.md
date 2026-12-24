---
id: sonsuz-iceren-limitler
unit: 2
order: 4
title: Sonsuzluk İçeren Limitler
en: Limits Involving Infinity
sec: 2.6
week: 4
summary: Değerin sonsuza gitmesi (düşey asimptot) ile girdinin sonsuza gitmesi (yatay asimptot) aynı şey değildir.
goals: $\frac{c}{0^\pm}$ işaretini doğru okumak; Rasyonel fonksiyonların sonsuzdaki limitini bulmak; Düşey ve yatay asimptotu belirlemek
hard: $x\to-\infty$ iken $\sqrt{x^2}=|x|=-x$ olması ve $\infty-\infty$ biçimi.
src: L3 s.9-19 | sonsuz limitler ve sonsuzda limitler; L2 s.24-27 | karışık limitler; SP2 s.10-13 | önerilen alıştırmalar (2.6); SK s.1 | asimptot tanımları; M24 s.2 | Q2(d); F25 s.2 | T4
---
## İki farklı sonsuzluk

**1) Çıktı sonsuza gider.** $\displaystyle\lim_{x\to0^+}\frac1x=+\infty$. Girdi sıradan bir sayıya yaklaşırken değerler sınırsız büyür. Grafikte **düşey asimptot (vertical asymptote)**.

**2) Girdi sonsuza gider.** $\displaystyle\lim_{x\to\infty}\frac1x=0$. Çok uzağa gidince değerler bir sayıya yerleşir. Grafikte **yatay asimptot (horizontal asymptote)**.

:::not
$+\infty$ bir sayı değildir. “Limit $+\infty$” demek, sonlu limit yok ama **nasıl** olmadığını biliyoruz demektir: her sınırı aşarak büyüyor.
:::

## Payda sıfıra giderken

Neden $\frac1{\text{küçük}}$ büyük olur? 1 lirayı 0,01 liralık parçalara bölersen 100 parça çıkar; 0,0001’lik parçalara bölersen 10 000. Parça küçüldükçe sayı sınırsız büyür.

İşaret önemlidir. Pay sıfırdan farklı bir $c$’ye, payda 0’a gidiyorsa **paydanın işaretine** iki taraftan ayrı ayrı bak:
$$\frac{+}{0^+}=+\infty,\quad\frac{+}{0^-}=-\infty,\quad\frac{-}{0^+}=-\infty,\quad\frac{-}{0^-}=+\infty$$

:::ornek İşareti okumak :: L2 s.1-2, 1(b)
$\displaystyle\lim_{x\to2}\frac{x^2-3x-4}{x-2}$
== Yerine koy
Pay $4-6-4=-6$, payda $0$. $\frac00$ değil, sonsuzluk var.
== Soldan
$x=1{,}99$ gibi: payda $-0{,}01$, yani $0^-$. $\frac{-6}{0^-}=+\infty$.
== Sağdan
Payda $0^+$: $\frac{-6}{0^+}=-\infty$.
== Karar
İki taraf farklı: iki taraflı limit yok. $x=2$ düşey asimptottur.
:::

:::uyari
Paydayı sıfırlayan her nokta düşey asimptot **değildir**. $f(x)=\frac{x^2-1}{x(x-1)}$ için $x=1$’de pay da sıfırdır; sadeleşince $\frac{x+1}x\to2$. Asimptot yalnızca $x=0$’dadır, $x=1$’de sadece delik vardır. (F25 s.2, T4)
:::

## Sonsuzda limit: en güçlü terim kazanır

$x$ milyon iken $x^2$ trilyon olur; yanında $5x$ önemsizdir. Bunu hesaba dökmenin yolu: **paydadaki en yüksek kuvvete böl.** $\frac1x,\frac1{x^2}\to0$ olur.

| Durum | $\displaystyle\lim_{x\to\pm\infty}\frac{P(x)}{Q(x)}$ |
|---|---|
| der $P$ < der $Q$ | $0$ |
| der $P$ = der $Q$ | baş katsayıların oranı |
| der $P$ > der $Q$ | $\pm\infty$ |

@@ sonsuz-limit

:::ornek $\infty-\infty$ :: M24 s.2, Q2(d)
$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+123}-x\right)$
== Biçim
$\infty-\infty$. Sıfır diyemeyiz; $(x+5)-x$ de $\infty-\infty$’dur ama 5’tir.
== Eşlenik
$$\frac{(x^2+123)-x^2}{\sqrt{x^2+123}+x}=\frac{123}{\sqrt{x^2+123}+x}$$
== Limit
Pay sabit, payda $\infty$: sonuç $0$.
:::

:::ornek Köklü ifade ve $-\infty$
$\displaystyle\lim_{x\to-\infty}\frac{\sqrt{4x^2+1}}{x}$
== $x^2$’yi kökten çıkar
$\sqrt{4x^2+1}=\sqrt{x^2}\sqrt{4+\frac1{x^2}}=|x|\sqrt{4+\frac1{x^2}}$
== İşarete dikkat
$x\to-\infty$ iken $|x|=-x$. Kesir $\dfrac{-x\sqrt{4+1/x^2}}{x}=-\sqrt{4+\tfrac1{x^2}}$.
== Limit
$-2$. ($x\to+\infty$ olsaydı $+2$; bu fonksiyonun iki farklı yatay asimptotu var.)
:::

:::alternatif
Rasyonel limiti **maaş ve bozuk para** gibi düşün: cebinde $3x^2+5x$ lira, arkadaşında $2x^2-7$ lira var. $x$ bir milyonsa 5x’lik kısım ve 7 lira kimsenin umurunda değildir. Oran $\frac32$’ye yapışır.

$\infty-\infty$ için de: iki kişi çok zengin; aralarındaki fark sıfır da olabilir, 5 lira da, sonsuz da. “İkisi de sonsuz” bilgisi farkı söylemez, bu yüzden **belirsizdir** ve eşlenikle dönüştürürüz. Dene: $\displaystyle\lim_{x\to\infty}(\sqrt{x^2+x}-x)=\lim\frac{x}{\sqrt{x^2+x}+x}=\frac1{1+1}=\frac12$.
:::
%% alistirma
?? num 1
$\displaystyle\lim_{x\to8^-}\frac1{x-8}$? (∞ düğmelerini kullanabilirsin.)
ans: -inf
v: limit(1/(x-8),x,8,'-')
bad: inf :: Soldan yaklaşırken $x-8$ negatiftir.
bad: yok :: Tek taraflı ve yönü belli: $-\infty$ diye belirt.
hint: $x=7{,}99$ koy.
sol: $x<8\Rightarrow x-8\to0^-$ ;; $\frac1{0^-}=-\infty$
src: L3 s.1
?? num 1
$\displaystyle\lim_{x\to\infty}\frac{3x^2-5x+1}{2x^2+7}$ kaçtır?
ans: 3/2
v: limit((3*x**2-5*x+1)/(2*x**2+7),x,oo)
bad: 0 :: Dereceler eşit; 0 ancak paydanın derecesi büyükse çıkar.
hint: Dereceler eşitse yalnızca baş katsayılara bak.
sol: $x^2$’ye böl: $\frac{3-5/x+1/x^2}{2+7/x^2}$ ;; $\to\frac32$
?? num 2
$\displaystyle\lim_{x\to-\infty}(4x^5-3x^2)$?
ans: -inf
v: limit(4*x**5-3*x**2,x,-oo)
bad: inf :: Tek kuvvet işareti korur: $(-\infty)^5=-\infty$.
hint: Baskın terim $4x^5$. $x$ negatifken işareti?
sol: Baskın terim $4x^5$ ;; $x\to-\infty$: $4\cdot(-\infty)=-\infty$
src: L3 s.14-15
?? num 2
$\displaystyle\lim_{x\to\infty}\left(\sqrt{x^2+x}-x\right)$ kaçtır?
ans: 1/2
v: limit(sqrt(x**2+x)-x,x,oo)
bad: 0 :: $\infty-\infty$ belirsizdir; eşlenikle çarp.
bad: inf :: Fark büyümez; eşlenik alınca pay yalnızca $x$ kalır.
hint: Eşlenik: pay $x$ olur; sonra pay ve paydayı $x$’e böl.
sol: $\frac{x}{\sqrt{x^2+x}+x}$ ;; $=\frac1{\sqrt{1+1/x}+1}$ ;; $\to\frac12$
src: L3 s.16
?? mc 2
$f(x)=\dfrac{x^2-1}{x(x-1)}$ fonksiyonunun düşey asimptotu nerededir?
- $x=1$ :: Burada pay da sıfır; sadeleşir, sadece delik var.
+ $x=0$
- $x=0$ ve $x=1$ :: $x=1$’de limit 2’dir, sonsuz değil.
- Yoktur :: $x\to0^+$ iken $\frac{-1}{0\cdot(-1)}$ büyür.
v: limit((x**2-1)/(x*(x-1)),x,1)==2 and abs(limit((x**2-1)/(x*(x-1)),x,0,'+'))==oo
hint: Önce sadeleştir, sonra paydaya bak.
sol: $\frac{(x-1)(x+1)}{x(x-1)}=\frac{x+1}x$ ;; Kalan payda yalnızca $x=0$’da sıfır.
src: F25 s.2, T4
?? num 3
$\displaystyle\lim_{x\to-\infty}\frac{\sqrt{9x^2+2}}{2x-1}$ kaçtır?
ans: -3/2
v: limit(sqrt(9*x**2+2)/(2*x-1),x,-oo)
bad: 3/2 :: $x\to-\infty$ iken $\sqrt{x^2}=-x$; işaret eksi olmalı.
hint: $\sqrt{9x^2+2}=|x|\sqrt{9+2/x^2}$ ve $|x|=-x$.
sol: $\frac{-x\sqrt{9+2/x^2}}{x(2-1/x)}$ ;; $\to\frac{-3}2$
%% kontrol
?? num 1
$\displaystyle\lim_{x\to-\infty}\frac{\sin x}{x}$ kaçtır?
ans: 0
v: limit(sin(x)/x,x,-oo)
bad: 1 :: $\frac{\sin x}x\to1$ yalnızca $x\to0$ iken doğrudur.
bad: yok :: Salınıyor ama payda büyüdüğü için sıfıra sıkışıyor.
hint: Pay $[-1,1]$ içinde kalırken payda ne yapıyor?
sol: $\left|\frac{\sin x}x\right|\le\frac1{|x|}$ ;; $\to0$
src: M25 s.2, T4
?? mc 2
$f(x)=\dfrac{2x+1}{x-3}$ için asimptotlar hangisidir?
- $x=3$, $y=0$ :: Dereceler eşit: $y=\frac21$.
+ $x=3$, $y=2$
- $x=-3$, $y=2$ :: $x-3=0\Rightarrow x=3$.
- $x=-\frac12$, $y=2$ :: $x=-\frac12$ $x$-kesişimidir, asimptot değil.
v: limit((2*x+1)/(x-3),x,oo)==2
hint: Düşey: payda sıfır. Yatay: $x\to\infty$.
sol: Payda: $x=3$, pay 7 ≠ 0: düşey asimptot ;; $\lim=2$: yatay asimptot $y=2$
?? num 3
$\displaystyle\lim_{x\to3^-}\frac{x-5}{(x-3)^2}$?
ans: -inf
v: limit((x-5)/(x-3)**2,x,3,'-')
bad: inf :: Payda kare olduğu için $0^+$; pay ise $-2$.
hint: $(x-3)^2$’nin işareti iki tarafta da ne?
sol: Pay $\to-2$ ;; Payda $\to0^+$ ;; $-\infty$
