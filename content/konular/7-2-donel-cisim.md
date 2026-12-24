---
id: donel-cisim-hacmi
unit: 7
order: 2
title: Dönel Cisimlerin Hacmi
en: Volumes of Solids of Revolution
sec: 6.1
week: 0
summary: Bölgeyi eksen etrafında döndür, ince disklere dilimle, disk alanlarını topla.
goals: Disk ve pul yöntemlerini kurmak; Dış ve iç yarıçapı ayırmak
src: F25 s.2 | T9, T10 (tek kaynak)
missing: Haftalık ders planında **yok**. 2025-26 finalindeki iki test sorusundan başka materyal bulunmuyor.
extra: Anlatım ve alıştırmaların tamamı kaynak dışı ektir.
---
## Salatalığı dilimlemek

$x$’e dik kes: dilim, yarıçapı $f(x)$ olan ince bir **disk**. Hacmi $\pi[f(x)]^2\,dx$. Topla:

:::formul Disk ve pul (disk, washer)
$$V=\pi\int_a^b[f(x)]^2\,dx,\qquad V=\pi\int_a^b\Big([R(x)]^2-[r(x)]^2\Big)dx$$
:::

Bölge eksene değmiyorsa ortası delik bir **pul** çıkar: dış daire − iç daire.

@@ donel-cisim

:::ornek Disk :: F25 s.2, T9
$y=\cos x$, $0\le x\le\frac\pi2$, $x$-ekseni etrafında
== Yarıçap
$\cos x$
== Kur
$V=\pi\displaystyle\int_0^{\pi/2}\cos^2x\,dx$ (finalde yalnız bu isteniyordu)
== Hesaplarsak
$\pi\cdot\frac\pi4=\frac{\pi^2}4$
:::

:::ornek Pul :: F25 s.2, T10
$y=x$ ile $y=x^2$ arasındaki bölge, $x$-ekseni etrafında
== Yarıçaplar
$[0,1]$’de dış $R=x$, iç $r=x^2$
== Kur
$V=\pi\displaystyle\int_0^1(x^2-x^4)\,dx$
== Hesap
$\pi\left(\frac13-\frac15\right)=\frac{2\pi}{15}$
:::

:::uyari
$R^2-r^2\neq(R-r)^2$. Pul alanı $\pi R^2-\pi r^2$’dir; $\pi(x-x^2)^2$ yazmak finaldeki çeldiricidir.
:::

:::alternatif
Çömlekçi çarkı düşün: tek bir profil çizgisi döner, vazo olur. Vazonun içi boşsa kil miktarı = dış cismin hacmi − içteki boşluğun hacmi. Bu yüzden iki kare **ayrı ayrı** alınıp çıkarılır.

Formülü bildiğin şeyle sına: $y=\sqrt{r^2-x^2}$, $[-r,r]$: $\pi\int_{-r}^r(r^2-x^2)dx=\pi\left(2r^3-\frac{2r^3}3\right)=\frac43\pi r^3$. Kürenin hacmi!
:::
%% alistirma
?? num 1
$y=\sqrt x$, $[0,4]$, $x$-ekseni etrafında dönüyor. Hacim? ($\pi$ kullan.)
ans: 8pi
v: pi*integrate(x,(x,0,4))
bad: 8 :: $\pi$ çarpanı.
bad: 16pi/3 :: Kareyi almadın.
hint: $[\sqrt x]^2=x$
sol: $\pi\int_0^4x\,dx=8\pi$
?? num 2
$y=2x$, $[0,3]$, $x$-ekseni etrafında. Hacim?
ans: 36pi
v: pi*integrate(4*x**2,(x,0,3))
hint: Koni: $\frac13\pi r^2h$
sol: $\pi\int_0^34x^2dx=36\pi$; koni: $\frac13\pi36\cdot3$ ✓
?? mc 2
$y=x$ ve $y=x^3$ arasındaki bölge ($x\ge0$), $x$-ekseni etrafında:
+ $\pi\int_0^1(x^2-x^6)dx$
- $\pi\int_0^1(x-x^3)^2dx$ :: $R^2-r^2$ olmalı.
- $\pi\int_0^1(x^6-x^2)dx$ :: Dış ve iç ters.
- $\pi\int_0^1(x-x^3)dx$ :: Bu alan × $\pi$.
v: True
hint: Dış yarıçap?
sol: $(0,1)$’de $x>x^3$; $R=x$, $r=x^3$.
?? num 3
$y=1$ ile $y=x^2$ arasındaki bölge ($-1\le x\le1$), $x$-ekseni etrafında. Hacim?
ans: 8pi/5
v: pi*integrate(1-x**4,(x,-1,1))
bad: 16pi/15 :: $(1-x^2)^2$ değil, $1-x^4$.
hint: $R=1$, $r=x^2$
sol: $\pi\int_{-1}^1(1-x^4)dx=\frac{8\pi}5$
%% kontrol
?? num 2
$y=e^x$, $[0,1]$, $x$-ekseni etrafında: $V=\pi\cdot k$. $k$?
ans: (e^2-1)/2
v: integrate(exp(2*x),(x,0,1))
bad: e-1 :: Kareyi al.
hint: $\int_0^1e^{2x}dx$
sol: $\frac{e^2-1}2$
?? mc 1
Pul yönteminde integrand?
- $\pi(R-r)^2$ :: Klasik hata.
+ $\pi(R^2-r^2)$
- $2\pi(R-r)$ :: Çevre farkı.
v: True
hint: Dış daire − iç daire.
sol: $\pi R^2-\pi r^2$
?? num 1
$y=3$, $[0,2]$, $x$-ekseni etrafında. Hacim?
ans: 18pi
v: 18*pi
hint: Silindir.
sol: $\pi\cdot9\cdot2$
