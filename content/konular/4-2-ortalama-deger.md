---
id: ortalama-deger-teoremi
unit: 4
order: 2
title: Ortalama Değer Teoremi
en: The Mean Value Theorem
sec: 4.2
week: 9
summary: Yol boyunca bir an, hızın tam ortalama hızına eşittir. Bu basit cümle türevin en güçlü teoremidir.
goals: Teoremin üç şartını kontrol etmek; Teoremdeki $c$ değerini bulmak; Türevi sıfır olan fonksiyonun neden sabit olduğunu açıklamak
src: TH s.14-15 | önerilen alıştırmalar (4.2); EV s.2 | “$f'=0$ ise sabit” teoremi; DER s.19 | 16. soru; F25 s.2 | T1; GUIDE s.5 | terimler
missing: Eldeki dosyalarda bu konunun **ders notu yok**, yalnız kitaptan alıştırmalar ve bir final sorusu var. Anlatım, ders planındaki 4.2 başlığına göre standart kaynak bilgisiyle yazıldı.
---
## Radar tuzağı

İki gişe arası 100 km, süren 45 dakika. Hiç radara yakalanmasan da ceza gelir: ortalama hızın 133 km/s. Yol boyunca **en az bir an** göstergen tam 133 göstermiş olmalı. İşte teorem bu.

:::formul Ortalama Değer Teoremi (Mean Value Theorem, MVT)
$f$, $[a,b]$’de **sürekli** ve $(a,b)$’de **türevlenebilir** ise en az bir $c\in(a,b)$ için
$$f'(c)=\frac{f(b)-f(a)}{b-a}$$
:::

Sağ taraf uçları birleştiren kirişin eğimi (ortalama hız), sol taraf bir noktadaki teğetin eğimi (anlık hız). Geometrik söylenişi: **kirişe paralel bir teğet vardır.**

@@ ortalama-deger

$f(a)=f(b)$ özel hali **Rolle teoremidir**: kiriş yataydır, bir yerde $f'(c)=0$. Aynı yükseklikten başlayıp aynı yükseklikte bitirdiysen arada bir tepe ya da çukur vardır.

:::neden Rolle’den MVT’ye
$f$’den kirişi çıkar: $g(x)=f(x)-[\text{kiriş}]$. $g(a)=g(b)=0$ olur. Rolle’ye göre $g'(c)=0$; yani $f'(c)$, kirişin eğimine eşittir. Rolle’nin kendisi de 4.1’den gelir: sürekli $g$ mutlak ekstremumunu alır; iç noktadaysa orada $g'=0$’dır.
:::

:::ornek $c$’yi bulmak :: TH s.14, 1. soru
$f(x)=x^2+2x-1$, $[0,1]$
== Şartlar
Polinom: her yerde sürekli ve türevlenebilir ✓
== Kiriş eğimi
$\dfrac{f(1)-f(0)}{1-0}=\dfrac{2-(-1)}1=3$
== Eşitle
$2c+2=3\Rightarrow c=\frac12\in(0,1)$ ✓
:::

:::ornek Şart kontrolü :: F25 s.2, T1
$[-\pi,\pi]$’de hangisi MVT’nin şartlarını sağlar: $\frac1x$, $|x|$, $\tan x$, $x^2\sin x$?
== $\frac1x$
$x=0$’da tanımsız, süreksiz ✗
== $|x|$
Sürekli ama $x=0$’da türev yok ✗
== $\tan x$
$x=\pm\frac\pi2$’de süreksiz ✗
== $x^2\sin x$
Her yerde sürekli ve türevlenebilir ✓
:::

## Neden bu kadar önemli?

- **$f'=0$ ise $f$ sabittir.** Herhangi iki nokta için $f(b)-f(a)=f'(c)(b-a)=0$.
- **Türevleri aynı iki fonksiyon yalnız sabit kadar ayrılır.** İntegraldeki meşhur $+C$ buradan gelir!
- **$f'>0$ ise $f$ artar.** Bir sonraki konunun temeli.

:::uyari
Şartlar sağlanmıyorsa teorem “$c$ yoktur” demez; yalnızca **garanti vermez**. $|x|$ için $[-1,2]$’de kiriş eğimi $\frac13$; $f'$ yalnız $\pm1$ aldığından gerçekten $c$ yok. Başka bir örnekte şans eseri bulunabilir.
:::

:::alternatif
Bir ipin ucunu grafiğin başına, ötekini sonuna ger (kiriş). Şimdi ipi eğimini bozmadan yukarı kaydır. Eğriden ayrılmadan hemen önceki **son temas** noktasında ip eğriye teğettir. O nokta $c$’dir. Eğrinin köşesi varsa son temas köşede olabilir ve orada teğet yoktur; türevlenebilirlik bu yüzden şart.

$f(x)=\sqrt{x-1}$, $[1,3]$: kiriş eğimi $\frac{\sqrt2}2$. $\frac1{2\sqrt{c-1}}=\frac{\sqrt2}2\Rightarrow\sqrt{c-1}=\frac1{\sqrt2}\Rightarrow c=\frac32$. $x=1$ ucunda türev yok ama uçta istenmiyor zaten. (TH s.14, 4. soru)
:::
%% alistirma
?? num 1
$f(x)=x^2$, $[1,5]$ için MVT’deki $c$?
ans: 3
v: solve(2*x-(25-1)/4,x)[0]
bad: 6 :: Bu kiriş eğimi; $2c=6$.
hint: Kiriş eğimi $\frac{25-1}4$.
sol: $2c=6$ ;; $c=3$; parabolde $c$ hep orta noktadır.
?? num 2
$f(x)=x^3-x$, $[0,2]$ için $c$?
ans: 2/sqrt(3)
v: sqrt(Rational(4,3))
bad: 3 :: Bu kiriş eğimi.
hint: $3c^2-1=3$
sol: $\frac{6-0}2=3$ ;; $c^2=\frac43$ ;; $c=\frac2{\sqrt3}$ (negatif kök aralık dışında)
?? mc 1
$[-1,8]$’de $f(x)=x^{2/3}$ MVT şartlarını sağlar mı?
- Evet, her yerde süreklidir :: Türevlenebilirlik de gerekir.
+ Hayır, $x=0$’da türevi yoktur
- Hayır, $x=0$’da süreksizdir :: $x\to0$’da $0$’a gider; süreklidir.
- Evet, kapalı aralıktadır :: Aralık yetmez.
v: True
hint: $f'(x)=\frac2{3\sqrt[3]x}$
sol: Sürekli ✓ ;; $f'(0)$ yok ✗
src: TH s.14, 7. soru
?? num 2
$f(1)=4$ ve her $x$ için $f'(x)\le3$ ise $f(5)$ en çok kaç olabilir?
ans: 16
v: 4+3*4
bad: 12 :: Başlangıç değeri 4’ü eklemeyi unuttun.
hint: $f(5)-f(1)=f'(c)\cdot4$
sol: $f(5)=4+4f'(c)$ ;; $\le4+12=16$
?? mc 2
$f'(x)=g'(x)$ her $x$ için doğruysa?
- $f=g$ :: $x^2$ ve $x^2+5$’in türevleri aynı.
+ $f(x)=g(x)+C$
- $f(x)=C\,g(x)$ :: Türev $Cg'$ olurdu.
- Hiçbir şey söylenemez :: $(f-g)'=0$, sabittir.
v: True
hint: $h=f-g$’nin türevi?
sol: $h'=0$ ;; MVT: $h$ sabit
%% kontrol
?? mc 1
MVT’nin şartları hangisidir?
+ $[a,b]$’de sürekli, $(a,b)$’de türevlenebilir
- Yalnız $[a,b]$’de sürekli :: $|x|$ karşı örnek.
- $(a,b)$’de sürekli, $[a,b]$’de türevlenebilir :: Uçlarda süreklilik gerekir, türev gerekmez.
- $f(a)=f(b)$ :: Bu Rolle’nin ek şartı.
v: True
hint: Uçlarda hangisi, içeride hangisi?
sol: Süreklilik kapalıda, türev açıkta.
?? num 2
$f(x)=\frac1x$, $[1,4]$ için $c$?
ans: 2
v: solve(1/x**2-Rational(1,4),x)[1]
bad: -1/4 :: Bu kiriş eğimi.
hint: $-\frac1{c^2}=\frac{1/4-1}3$
sol: Eğim $-\frac14$ ;; $c^2=4$ ;; $c=2$
?? num 2
$F'(x)=2x$ ve $F(1)=3$ ise $F(0)$?
ans: 2
v: 3-1
bad: 0 :: $+C$’yi unuttun.
hint: $F(x)=x^2+C$
sol: $1+C=3$ ;; $C=2$ ;; $F(0)=2$
src: F25 s.2, T3
