---
id: belirli-degisken-degistirme-ve-alan
unit: 5
order: 6
title: Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan
en: Definite Integral Substitutions and the Area Between Curves
sec: 5.6
week: 12
summary: Sınırları da çevir; sonra “üst eksi alt” ile iki eğri arasındaki bölgeyi ölç.
goals: Sınırları $u$’ya çevirmek; Kesişim noktalarını bulup alanı kurmak; Gerekirse $y$’ye göre integral almak
hard: Hangi eğrinin üstte olduğunu her aralıkta kontrol etmek; bölge ikiye ayrılıyorsa iki integral yazmak.
src: INT s.73-80 | eğriler arasındaki alan soruları; INT s.15-19 | belirli integral hesapları; F25 s.1 | Q1(b)
---
## Sınırları da taşı

Belirli integralde $u$’ya geçince sınırlar da $u$ değerleri olmalı:
$$\int_a^bf(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$$
Kazanç: geri dönüp $x$ yazmana gerek kalmaz.

:::ornek Sınır çevirme
$\displaystyle\int_0^2x\,e^{x^2}\,dx$
== $u=x^2$
$x\,dx=\frac12du$
== Sınırlar
$x=0\to u=0$, $x=2\to u=4$
== Hesap
$\frac12[e^u]_0^4=\dfrac{e^4-1}2$. $u$’nun sınırlarına 0 ve 2 yazmak en sık hatadır.
:::

## İki eğri arasındaki alan

Bölgeyi dikey şeritlere böl. Şeridin boyu **üst − alt**, eni $dx$:

:::formul Eğriler arası alan
$[a,b]$’de $f\ge g$ ise $\displaystyle A=\int_a^b\big[f(x)-g(x)\big]\,dx$
:::

İkisi de eksenin altında olsa bile çalışır: fark, ikisini birlikte yukarı kaydırınca değişmez.

**Tarif:** (1) $f=g$ çöz: sınırlar. (2) Aralıktan bir nokta dene: hangisi üstte? (3) Üst − alt’ı integre et. (4) Aralık içinde yer değiştiriyorlarsa parçala.

@@ egriler-arasi

:::ornek Final sorusu :: F25 s.1, Q1(b)
$y=2x-1$ ile $y=2x-x^2$ arasındaki alan
== Kesişim
$2x-1=2x-x^2\Rightarrow x^2=1\Rightarrow x=\pm1$
== Kim üstte?
$x=0$: $-1$ ve $0$. Parabol üstte.
== Kur
$\displaystyle\int_{-1}^1\big[(2x-x^2)-(2x-1)\big]dx=\int_{-1}^1(1-x^2)\,dx$
== Hesapla
$2\left[x-\frac{x^3}3\right]_0^1=\dfrac43$
:::

:::ornek Yatay şerit :: INT s.77
$2y^2=x+4$ ile $x=y^2$ arasındaki alan
== $x$’i yalnız bırak
$x=2y^2-4$ ve $x=y^2$. Dikey şeritlerde bölge parçalanır; **yatay şerit** daha kolay: sağ − sol.
== Kesişim
$2y^2-4=y^2\Rightarrow y=\pm2$
== Kur
$\displaystyle\int_{-2}^2\big[y^2-(2y^2-4)\big]dy=\int_{-2}^2(4-y^2)\,dy=\frac{32}3$
:::

:::uyari
Eğriler aralıkta kesişiyorsa tek integral, alanları birbirinden **çıkarır**. $\cos x$ ile $\sin2x$, $[0,\frac\pi2]$: $x=\frac\pi6$’da yer değiştirirler; iki parça ayrı ayrı $\frac14$, toplam $\frac12$. Tek integral 0 verirdi. (INT s.77)
:::

:::alternatif
Nehrin iki kıyısı arasındaki su yüzeyini ölçüyorsun. Her noktada kıyıdan kıyıya ip ger (üst − alt), ip uzunluklarını nehir boyunca topla. Kıyıların denizden kaç metre yukarıda olduğu önemsizdir, yalnız aradaki fark önemli.

Nehir doğu-batı yönünde düzgün akıyorsa ipi kuzey-güney ger ($dx$); kuzey-güney akıyorsa doğu-batı ger ($dy$). Hangi yönde tek bir “üst/alt” ya da “sağ/sol” kuralı yetiyorsa onu seç.
:::
%% alistirma
?? num 1
$y=x$ ile $y=x^2$ arasındaki alan?
ans: 1/6
v: integrate(x-x**2,(x,0,1))
bad: 5/6 :: Topladın; üst − alt.
bad: -1/6 :: $(0,1)$’de $x>x^2$: üstteki $x$.
hint: Kesişim $0$ ve $1$.
sol: $\int_0^1(x-x^2)dx=\frac12-\frac13=\frac16$
?? num 2
$\displaystyle\int_0^1\frac{x}{(x^2+1)^2}\,dx$?
ans: 1/4
v: integrate(x/(x**2+1)**2,(x,0,1))
bad: 1/2 :: $x\,dx=\frac12du$.
hint: $u=x^2+1$: sınırlar $1$’den $2$’ye.
sol: $\frac12\int_1^2u^{-2}du=\frac12\left(1-\frac12\right)=\frac14$
?? num 2
$y=x^2-4$ ile $y=2x-x^2$ arasındaki alan?
ans: 9
v: integrate((2*x-x**2)-(x**2-4),(x,-1,2))
bad: -9 :: Üst − alt sırası ters.
hint: $2x^2-2x-4=0$
sol: $x=-1,2$ ;; $\int_{-1}^2(4+2x-2x^2)dx$ ;; $=9$
src: INT s.73
?? num 2
$x=y^2$ ile $x=1$ arasındaki alan?
ans: 4/3
v: integrate(1-y**2,(y,-1,1))
bad: 2/3 :: Alt yarısını da say.
hint: Yatay şerit: sağ $1$, sol $y^2$.
sol: $\int_{-1}^1(1-y^2)dy=\frac43$
src: INT s.80
?? num 3
$y=x^3$ ile $x$-ekseni arasında, $[-2,1]$ üzerindeki **toplam alan**?
ans: 17/4
v: integrate(Abs(x**3),(x,-2,1))
bad: -15/4 :: Bu işaretli integral.
hint: $x<0$’da eksen altında.
sol: $\int_{-2}^0-x^3dx=4$ ;; $\int_0^1x^3dx=\frac14$ ;; $\frac{17}4$
src: INT s.78
?? num 3
$y=x^3$, $x+y=2$ ve $y$-ekseni arasındaki alan?
ans: 5/4
v: integrate(2-x-x**3,(x,0,1))
hint: Kesişim $x^3=2-x\Rightarrow x=1$
sol: $\int_0^1(2-x-x^3)dx=2-\frac12-\frac14$ ;; $\frac54$
src: INT s.80
%% kontrol
?? num 2
$\displaystyle\int_1^e\frac{\ln x}x\,dx$?
ans: 1/2
v: integrate(log(x)/x,(x,1,E))
bad: e^2/2-1/2 :: Sınırları çevirmedin: $u=\ln x$, $0\to1$.
hint: $u=\ln x$
sol: $\int_0^1u\,du=\frac12$
?? num 2
$y=4x^2$ ile $y=x^2+3$ arasındaki alan?
ans: 4
v: integrate(3-3*x**2,(x,-1,1))
hint: $3x^2=3$
sol: $\int_{-1}^1(3-3x^2)dx=4$
src: INT s.73
?? mc 1
$[a,b]$’de $g\ge f$ ise aradaki alan?
- $\int(f-g)$ :: Negatif çıkar.
+ $\int(g-f)$
- $\int(f+g)$ :: Fark gerekir.
- $\int f\cdot\int g$ :: Anlamsız.
v: True
hint: Üst − alt.
sol: Üstteki $g$.
