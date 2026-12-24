---
id: ters-fonksiyon-ve-logaritma
unit: 1
order: 5
title: Ters Fonksiyonlar ve Logaritma
en: Inverse Functions and Logarithms
sec: 1.6
week: 2
summary: Makineyi geri çalıştırmak. Bire bir olma, ters fonksiyon bulma, logaritma kuralları ve ters trigonometrik fonksiyonlar.
goals: Yatay doğru testiyle tersin varlığına karar vermek; Ters fonksiyon formülü bulmak; Logaritma kurallarını kullanmak; $\arcsin$, $\arccos$, $\arctan$ değerlerini bulmak
hard: Ters trigonometrik fonksiyonların **kısıtlı** görüntü kümeleri. $\arcsin(\sin x)$ her zaman $x$ değildir.
src: F2 s.1-7 | ters fonksiyonlar; F5 s.1-10 | logaritma değerleri, kurallar, tanım kümeleri; TRIG s.37-43 | ters trigonometrik fonksiyonlar; SP1 s.9-11 | önerilen alıştırmalar (1.6); M25 s.2 | T3
---
## Geri alma tuşu

$f$ makinesi 3’ü 10’a götürdüyse, **ters fonksiyon (inverse function)** $f^{-1}$ 10’u 3’e geri getirir:
$$f(a)=b\iff f^{-1}(b)=a$$
Geri dönebilmek için $f$’nin iki farklı girdiyi aynı çıktıya göndermemesi gerekir. $x^2$ hem $2$’yi hem $-2$’yi 4’e gönderir; “4 nereden geldi?” sorusunun tek cevabı yoktur. Tek cevap garantisi olan fonksiyona **bire bir (one-to-one)** denir. Grafikte karşılığı **yatay doğru testidir**: hiçbir yatay doğru grafiği iki kez kesmez.

Bire bir olmayan fonksiyonu **tanım kümesini daraltarak** kurtarabiliriz: $x^2$ yalnızca $x\ge0$ için alınırsa tersi $\sqrt x$ olur.

## Tersi nasıl bulunur?

1. $y=f(x)$ yaz.
2. $x$’i yalnız bırak.
3. $x$ ile $y$’nin adlarını değiştir.

Adları değiştirmek $(a,b)$ noktasını $(b,a)$ yapar; bu da $y=x$ doğrusuna göre **yansımadır**. Aynı nedenle tanım ve görüntü kümeleri yer değiştirir.

@@ ters-fonksiyon

:::uyari
$f^{-1}(x)\neq\dfrac1{f(x)}$. Üstteki $-1$ kuvvet değil, “geri al” işaretidir. $f(x)=2x+3$ ise $f^{-1}(x)=\frac{x-3}2$; oysa $\frac1{f(x)}=\frac1{2x+3}$.
:::

## Logaritma: üssü soran fonksiyon

$2^{?}=64$ sorusunun cevabına $\log_264$ denir. Yani **logaritma, üstel fonksiyonun tersidir**:
$$\log_a b=c\iff a^c=b$$
Taban $e$ ise **doğal logaritma (natural logarithm)** deriz: $\ln x=\log_ex$. Ters oldukları için birbirlerini götürürler: $\ln(e^x)=x$ ve $e^{\ln x}=x$ ($x>0$).

$a^c$ hep pozitif olduğu için $\log$ yalnızca pozitif sayı kabul eder. Tanım kümesi $(0,\infty)$, düşey asimptotu $x=0$’dır.

:::neden Kurallar üs kurallarının aynadaki hali
Üslerde $e^p\cdot e^q=e^{p+q}$, yani çarpma toplamaya dönüşür. $x=e^p$, $y=e^q$ dersek $\ln(xy)=p+q=\ln x+\ln y$. Diğerleri de aynı yoldan:
$$\ln\frac xy=\ln x-\ln y,\qquad \ln x^r=r\ln x,\qquad \log_ax=\frac{\ln x}{\ln a}$$
Sonuncusu (taban değiştirme) $a^c=x$’in iki tarafının $\ln$’ini alınca çıkar: $c\ln a=\ln x$.
:::

## Ters trigonometrik fonksiyonlar

$\sin x$ periyodiktir, yatay doğru testinden defalarca kalır. Çözüm yine daraltma:

| Fonksiyon | Girdi | Çıktı (açı) |
|---|---|---|
| $\arcsin x$ | $[-1,1]$ | $[-\frac\pi2,\frac\pi2]$ |
| $\arccos x$ | $[-1,1]$ | $[0,\pi]$ |
| $\arctan x$ | $\mathbb R$ | $(-\frac\pi2,\frac\pi2)$ |

“$\arcsin\frac12$” şu sorudur: “$[-\frac\pi2,\frac\pi2]$ içinde sinüsü $\frac12$ olan açı kaçtır?” Cevap $\frac\pi6$.

:::ornek Rasyonel fonksiyonun tersi :: F2 s.3
$f(x)=\dfrac{3x}{x+1}$ ($x\ne-1$) fonksiyonunun tersini bul.
== $y$ yaz, paydayı kaldır
$y(x+1)=3x$
== $x$’leri bir tarafa topla
$yx+y=3x\Rightarrow y=3x-yx=x(3-y)$. $x$ iki yerde olduğu için **parantez almak** şart.
== Yalnız bırak ve adları değiştir
$x=\dfrac y{3-y}\Rightarrow f^{-1}(x)=\dfrac{x}{3-x}$, $x\ne3$.
== Kontrol et
$f(1)=\frac32$ ve $f^{-1}\!\left(\frac32\right)=\frac{3/2}{3/2}=1$. Geri döndü.
:::

:::ornek Logaritmayı açmak :: F5 s.1-2, 3(a)
$\ln\dfrac{125}{36}$ ifadesini $\ln2,\ln3,\ln5$ cinsinden yaz.
== Bölme → fark
$\ln125-\ln36$
== Çarpanlara ayır
$\ln5^3-\ln(2^2\cdot3^2)$
== Kuvveti öne al
$3\ln5-2\ln2-2\ln3$. Eksi işaretinin **iki terime de** dağıldığına dikkat et.
:::

:::alternatif
Ters fonksiyon **adres defterini tersinden okumaktır**. Normalde isimden numaraya bakarsın; tersinde numaradan isme. İki kişi aynı numarayı kullanıyorsa ters defter çalışmaz (bire bir değil).

Logaritmayı da **basamak saymak** gibi düşün: $\log_{10}1000=3$, çünkü 1000’e ulaşmak için 1’i üç kez 10 ile çarptın. $1000\cdot100$’de toplam $3+2=5$ çarpım vardır; “çarpımın logu logların toplamıdır” kuralı budur. $\log_{10}0{,}001=-3$: üç kez **böldün**.

Formülünü bulamadığın terslerde de tanımı kullan. $f(x)=x^3+x$ için $f^{-1}(2)$: “hangi $x$ için $x^3+x=2$?” $x=1$. Bitti, formül gerekmedi. (F2 s.4)
:::
%% alistirma
?? expr 1
$f(x)=2x+3$ ise $f^{-1}(x)$ nedir?
ans: (x-3)/2
v: (x-3)/2
bad: (x+3)/2 :: $3$ eklenmişti; geri alırken **çıkarmalısın**.
bad: x/2-3 :: Ters sırada geri al: önce 3 çıkar, sonra **hepsini** 2’ye böl.
bad: 1/(2x+3) :: $f^{-1}$, $\frac1f$ değildir.
hint: $f$ önce 2 ile çarpıyor, sonra 3 ekliyor. Ters sırada geri al.
sol: $y=2x+3$ ;; $x=\frac{y-3}2$ ;; $f^{-1}(x)=\frac{x-3}2$
src: M25 s.2, T3
?? num 1
$\log_381$ kaçtır?
ans: 4
v: log(81,3)
bad: 27 :: $81/3$ değil; 3’ün kaçıncı kuvveti 81’dir?
hint: $3^?=81$
sol: $81=3^4$ ;; $\log_381=4$
src: F5 s.1
?? num 2
$\log_23\cdot\log_34$ kaçtır?
ans: 2
v: simplify(log(3)/log(2)*log(4)/log(3))
bad: 12 :: Logaritmaların çarpımı, sayıların çarpımı değildir.
hint: Her ikisini $\ln$ ile yaz: $\log_23=\frac{\ln3}{\ln2}$.
sol: $\frac{\ln3}{\ln2}\cdot\frac{\ln4}{\ln3}=\frac{\ln4}{\ln2}$ ;; $=\log_24=2$
src: F5 s.1
?? num 2
$f(x)=x^3+x-9$ ise $f^{-1}(1)$ kaçtır?
ans: 2
v: [r for r in solve(x**3+x-10,x) if r.is_real][0]
bad: -7 :: Bu $f(1)$; oysa çıktısı 1 olan **girdiyi** arıyoruz.
hint: $f(x)=1$ denklemini küçük tam sayılar deneyerek çöz.
sol: $x^3+x-9=1\Rightarrow x^3+x=10$ ;; $x=2$: $8+2=10$ ;; $f^{-1}(1)=2$
src: F2 s.4-5
?? num 2
$\arccos\left(-\dfrac12\right)$ kaçtır? (radyan)
ans: 2pi/3
v: acos(-Rational(1,2))
bad: -pi/3 :: $\arccos$ çıktısı $[0,\pi]$ içinde olmalı; negatif olamaz.
bad: pi/3 :: $\cos\frac\pi3=+\frac12$; negatif için II. bölgeye geç.
bad: 4pi/3 :: Kosinüsü doğru ama $[0,\pi]$ dışında.
hint: $[0,\pi]$ içinde kosinüsü $-\frac12$ olan açı hangi bölgede?
sol: Referans açı $\frac\pi3$ ;; II. bölge: $\pi-\frac\pi3$ ;; $\frac{2\pi}3$
src: TRIG s.39
?? mc 2
$f(x)=\ln(x^2-x-2)$ fonksiyonunun tanım kümesi nedir?
- $(-1,2)$ :: Bu aralıkta $x^2-x-2$ negatiftir ($x=0$: $-2$).
+ $(-\infty,-1)\cup(2,\infty)$
- $(-\infty,-1]\cup[2,\infty)$ :: Uçlarda içerisi $0$; $\ln0$ tanımsızdır.
- $(2,\infty)$ :: $x=-3$ dene: $9+3-2=10>0$.
v: solveset(x**2-x-2>0,x,S.Reals)==Union(Interval.open(-oo,-1),Interval.open(2,oo))
hint: İçerisi **kesin** pozitif olmalı: $(x-2)(x+1)>0$.
sol: $(x-2)(x+1)>0$ ;; Yukarı açılan parabol, köklerin dışında pozitif ;; $(-\infty,-1)\cup(2,\infty)$
src: F5 s.3
?? num 3
$\arcsin\left(\sin\dfrac{5\pi}6\right)$ kaçtır?
ans: pi/6
v: asin(sin(5*pi/6))
bad: 5pi/6 :: $\frac{5\pi}6$, $\arcsin$’in çıktı aralığı $[-\frac\pi2,\frac\pi2]$ dışında.
hint: Önce $\sin\frac{5\pi}6$’yı hesapla, sonra $\arcsin$ al.
sol: $\sin\frac{5\pi}6=\frac12$ ;; $\arcsin\frac12=\frac\pi6$ ;; $\arcsin(\sin x)=x$ yalnızca $x\in[-\frac\pi2,\frac\pi2]$ iken doğrudur.
%% kontrol
?? mc 1
Hangi fonksiyonun $\mathbb R$ üzerinde tersi **yoktur**?
- $x^3$ :: Sürekli artar; bire birdir.
- $2x-5$ :: Doğru bire birdir.
+ $x^2+x-1$
- $e^x$ :: Artandır, tersi $\ln x$.
v: len(solve(x**2+x-1-1,x))==2
hint: Yatay doğru testi: hangisi aynı değeri iki kez alır?
sol: $x^2+x-1$ yukarı açılan bir paraboldür ;; Tepenin iki yanında aynı değeri alır ;; Bire bir değil
src: F2 s.1-2
?? mc 2
$2\ln4-\ln2$ hangisine eşittir?
- $\ln6$ :: Kuralda çıkarma bölmeye, çarpan kuvvete dönüşür: $\ln\frac{16}2$.
+ $\ln8$
- $\ln4$ :: $2\ln4=\ln16$, $\ln8$ değil.
- $\ln14$ :: $\ln16-\ln2=\ln\frac{16}2$, $\ln(16-2)$ değil.
v: simplify(2*log(4)-log(2)-log(8))==0
hint: Önce 2’yi üsse taşı.
sol: $2\ln4=\ln16$ ;; $\ln16-\ln2=\ln\frac{16}2$ ;; $\ln8$
src: F5 s.2
?? num 2
$e^{3\ln2}$ kaçtır?
ans: 8
v: exp(3*log(2))
bad: 6 :: $3\ln2=\ln2^3$; çarpma değil kuvvet.
hint: 3’ü logaritmanın içine kuvvet olarak al.
sol: $3\ln2=\ln8$ ;; $e^{\ln8}=8$
src: F5 s.2
