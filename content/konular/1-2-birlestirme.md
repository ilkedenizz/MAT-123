---
id: birlestirme-ve-oteleme
unit: 1
order: 2
title: Fonksiyonları Birleştirme, Öteleme ve Ölçekleme
en: Combining Functions; Shifting and Scaling Graphs
sec: 1.2
week: 1
summary: Fonksiyonlarla dört işlem ve bileşke; bir grafiği formülüne bakarak kaydırmak, germek ve yansıtmak.
goals: $f\pm g$ ve $f/g$ fonksiyonlarının tanım kümesini bulmak; $f\circ g$ ile $g\circ f$ farkını görmek; Formüldeki sayıların grafiği nereye taşıdığını söylemek
hard: Parantez içindeki değişiklikler **ters yönde** çalışır; $f(x-2)$ grafiği sağa kaydırır.
src: F1 s.5-13 | dört işlem, bileşke, öteleme ve ölçekleme soruları; SP1 s.3-6 | önerilen alıştırmalar (1.2); GUIDE s.2, 9 | terimler
---
## Fonksiyonlarla dört işlem

İki makinenin çıktısını toplayabilir, çıkarabilir, çarpabilir veya bölebilirsin: $(f+g)(x)=f(x)+g(x)$. Bunun için $x$’in **iki makinede de** çalışması gerekir. Bu yüzden ortak tanım kümesi kesişimdir: $D_f\cap D_g$. Bölmede bir şart daha gelir: $g(x)\ne0$.

## Bileşke: makineleri arka arkaya bağlamak

$(f\circ g)(x)=f(g(x))$ (**composition**, “f bileşke g”). Okuma yönü yanıltıcıdır: $f$ önce yazılır ama **önce içteki $g$ çalışır**.

$f(x)=\sqrt x$ ve $g(x)=1-x$ olsun:

- $f(g(x))=\sqrt{1-x}$, tanım kümesi $x\le1$
- $g(f(x))=1-\sqrt x$, tanım kümesi $x\ge0$

Çorap ve ayakkabı gibi: sıra değişince sonuç değişir. $f\circ g=g\circ f$ genelde **yanlıştır**.

:::neden Bileşkeyi neden bu kadar önemsiyoruz?
3. ünitedeki **zincir kuralı** bileşke fonksiyonların türevidir. $\sin(x^2)$ ifadesine bakınca “dışta sinüs, içte $x^2$” diyebilmen, türev almanın yarısıdır. Bu yüzden şimdiden “en son hangi işlem yapılıyor?” sorusunu alışkanlık yap. En son yapılan işlem dıştaki fonksiyondur.
:::

## Grafiği taşımak

Tek formülde hepsi: $y=a\,f\big(b(x-h)\big)+k$.

| Değişiklik | Etkisi | Yön |
|---|---|---|
| $+k$ (dışta) | $k$ birim düşey öteleme | beklediğin yönde |
| $x-h$ (içte) | $h$ birim yatay öteleme | **sağa** |
| $a$ (dışta çarpan) | düşey germe ($\lvert a\rvert>1$) | $a<0$ ise $x$ eksenine göre yansır |
| $b$ (içte çarpan) | yatay **sıkışma** ($\lvert b\rvert>1$) | $b<0$ ise $y$ eksenine göre yansır |

@@ donusum

:::neden $f(x-2)$ neden sağa kayar?
$f$’nin en ilginç olayı $f(0)$’da olsun. Yeni fonksiyon $g(x)=f(x-2)$’nin aynı olayı yaşaması için içerisinin $0$ olması gerekir: $x-2=0$, yani $x=2$. Olay $0$’dan $2$’ye, **sağa** taşındı.

Aynı akıl $f(2x)$ için de geçerli: $f$’nin $x=6$’da yaptığını $f(2x)$ daha $x=3$’te yapar. İki kat hızlı oynatılan film yarı sürede biter; grafik sıkışır.
:::

:::ornek Bileşke ve tanım kümesi :: F1 s.11
$f(x)=1-x$, $g(x)=\sqrt x$ için $(f\circ g)(x)$ ve $(g\circ f)(x)$ fonksiyonlarını tanım kümeleriyle bul.
== $f\circ g$: önce $g$
$f(g(x))=1-\sqrt x$. İçteki $\sqrt x$ için $x\ge0$ gerekir; $f$ her şeyi kabul eder. Tanım kümesi $[0,\infty)$.
== $g\circ f$: önce $f$
$g(f(x))=\sqrt{1-x}$. Bu sefer $1-x\ge0$, yani $x\le1$. Tanım kümesi $(-\infty,1]$.
== Karşılaştır
Hem formüller hem tanım kümeleri farklı. Sıra önemlidir.
:::

:::ornek Bir grafiği adım adım kurmak
$y=-2\,|x+1|+3$ grafiğini $y=|x|$’ten elde et.
== İçeriden başla
$x+1=x-(-1)$: grafik **1 birim sola** kayar. Köşe $(-1,0)$.
== Çarpan
$2$ ile çarpmak kolları iki kat dikleştirir, eksi işareti aşağı çevirir. Ters V oldu, köşe hâlâ $(-1,0)$.
== Dıştaki toplam
$+3$ bütün grafiği 3 yukarı taşır: köşe $(-1,3)$.
== Kontrol
$x=0$: $y=-2\cdot1+3=1$. Köşeden 1 sağda, 2 aşağıda; eğim $-2$ ile uyumlu.
:::

:::uyari Sırayı karıştırma
$f(2x-6)$’da öteleme **6 değil 3** birimdir, çünkü $2x-6=2(x-3)$. Önce $x$’in katsayısını parantez dışına al, sonra kaymayı oku.
:::

:::alternatif
Grafik yerine **eksenleri** oynattığını hayal et. $f(x-2)$’de her öğrenciye “2 dakika geç gel” diyorsun; herkes takvimde 2 sağda görünür. $f(x)+2$’de ise herkesin notuna 2 ekliyorsun; herkes 2 yukarı çıkar. İçerideki sayı **zamanı**, dışarıdaki sayı **notu** değiştirir.

Bileşkeyi bir de sayıyla dene: $f(x)=x^2$, $g(x)=x-1$. $f(g(5))$: önce $5-1=4$, sonra $4^2=16$. $g(f(5))$: önce $25$, sonra $24$. Harflerle kaybolduğunda bir sayı koy ve makineleri sırayla çalıştır.
:::
%% alistirma
?? num 1
$f(x)=x^2$, $g(x)=x-1$ ise $(f\circ g)(4)$ kaçtır?
ans: 9
v: (4-1)**2
bad: 15 :: Bu $g(f(4))$’tür; önce içteki $g$ çalışmalı.
hint: Önce $g(4)$’ü bul, sonucu $f$’ye ver.
sol: $g(4)=3$ ;; $f(3)=9$
src: F1 s.12
?? mc 1
$y=(x+3)^2-1$ grafiği $y=x^2$ grafiğinin nasıl taşınmış halidir?
- 3 sağa, 1 aşağı :: İçerideki $+3$ ters yönde, sola taşır.
+ 3 sola, 1 aşağı
- 3 sola, 1 yukarı :: Dıştaki $-1$ aşağı indirir.
- 1 sola, 3 aşağı :: Yatay kaymayı içerideki, düşey kaymayı dışarıdaki sayı belirler.
v: solve(x+3,x)==[-3]
hint: Parabolün tepesi artık hangi $x$’te? $(x+3)=0$ çöz.
sol: Tepe: $x+3=0\Rightarrow x=-3$, yani 3 sola. ;; Dıştaki $-1$: 1 aşağı. ;; Yeni tepe $(-3,-1)$.
src: F1 s.10
?? expr 1
$f(x)=\sqrt x$ ve $g(x)=x^2+4$ için $(f\circ g)(x)$ ifadesini yaz.
ans: sqrt(x^2+4)
v: sqrt(x**2+4)
bad: x+4 :: Bu $g(f(x))$’tir: önce kök, sonra kare.
bad: x+2 :: $\sqrt{x^2+4}\ne x+2$. Kök toplama üzerine dağılmaz.
hint: $f$’nin içine $g(x)$’in tamamını koy.
sol: $f(g(x))=\sqrt{g(x)}$ ;; $=\sqrt{x^2+4}$ (daha fazla sadeleşmez)
?? mc 2
$f(x)=\sqrt{x+1}$, $g(x)=\sqrt{x-1}$ için $f/g$ fonksiyonunun tanım kümesi nedir?
- $[-1,\infty)$ :: Bu yalnızca $f$’nin tanım kümesi.
- $[1,\infty)$ :: $x=1$’de $g(1)=0$ olur; sıfıra bölünmez.
+ $(1,\infty)$
- $\mathbb R\setminus\{1\}$ :: Kökler için $x\ge1$ de gerekir.
v: Intersection(Interval(-1,oo),Interval(1,oo))-FiniteSet(1)==Interval.open(1,oo)
hint: İki tanım kümesini kesiştir, sonra $g(x)=0$ yapan noktayı çıkar.
sol: $D_f=[-1,\infty)$, $D_g=[1,\infty)$; kesişim $[1,\infty)$ ;; $g(1)=0$ olduğundan $x=1$ çıkar ;; $(1,\infty)$
src: F1 s.6
?? mc 2
$y=f(2x-6)$ grafiği $y=f(x)$’ten nasıl elde edilir?
- Yatayda 2 kat gerilir, 6 sağa :: Katsayı 2 sıkıştırır, germez.
- Yatayda yarıya sıkışır, 6 sağa :: Önce $2(x-3)$ yaz; kayma 3’tür.
+ Yatayda yarıya sıkışır, 3 sağa
- Yatayda yarıya sıkışır, 3 sola :: $x-3$ sağa taşır.
v: simplify(2*(x-3)-(2*x-6))==0
hint: $2x-6$’yı $2(\,x-\;?\,)$ biçiminde yaz.
sol: $2x-6=2(x-3)$ ;; Çarpan 2: yatay sıkışma (yarıya) ;; $x-3$: 3 birim sağa
?? num 3
$F(x)=3x+B$ olsun. $F(F(x))=9x-8$ olması için $B$ kaç olmalıdır?
ans: -2
v: solve(3*(3*x+y)+y-(9*x-8),y)[0]
bad: -8 :: $F(F(x))$’te $B$ iki kez etki eder: $3B+B$.
hint: $F(F(x))=3(3x+B)+B$ ifadesini aç.
sol: $F(F(x))=3(3x+B)+B=9x+4B$ ;; $4B=-8$ ;; $B=-2$
src: F1 s.12, 41. soru
%% kontrol
?? mc 1
$h(x)=\sin^2(x+1)$ fonksiyonunda en **dıştaki** işlem hangisidir?
- $x+1$ :: Bu ilk yapılan, en içteki işlemdir.
- sinüs almak :: Sinüsten sonra bir işlem daha var.
+ kare almak
- $1$ eklemek :: Bu en içteki işlemdir.
v: True
hint: Bir sayı koyup hesapla; en son hangi tuşa basıyorsun?
sol: Sıra: $x+1$, sonra $\sin$, sonra kare. ;; En son yapılan: kare almak. ;; $h=f\circ g\circ k$; $f(x)=x^2$, $g(x)=\sin x$, $k(x)=x+1$
src: F1 s.12
?? num 2
$f(x)=\dfrac{x}{x+2}$ ise $f(f(2))$ kaçtır?
ans: 1/5
v: Rational(1,2)/(Rational(1,2)+2)
hint: Önce $f(2)$.
sol: $f(2)=\frac24=\frac12$ ;; $f(\tfrac12)=\dfrac{1/2}{5/2}$ ;; $=\frac15$
?? mc 2
$y=\sqrt x$ grafiği $x$ eksenine göre yansıtılıp 2 birim yukarı taşınıyor. Yeni denklem?
- $y=\sqrt{-x}+2$ :: İçteki eksi $y$ eksenine göre yansıtır.
+ $y=2-\sqrt x$
- $y=-\sqrt{x+2}$ :: Yukarı taşımak dıştan $+2$ eklemektir.
- $y=-(\sqrt x+2)$ :: Bu önce taşıyıp sonra yansıtır; sonuç 2 **aşağıda** olur.
v: True
hint: Yansıma çıktıyı $-1$ ile çarpar; sonra çıktıya 2 ekle.
sol: Yansıma: $y=-\sqrt x$ ;; 2 yukarı: $y=-\sqrt x+2$
