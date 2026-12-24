---
id: ekstremum-degerler
unit: 4
order: 1
title: Ekstremum Değerler ve Kritik Noktalar
en: Extreme Values of Functions
sec: 4.1
week: 9
summary: En büyük ve en küçük değer nerede saklanır? Adaylar listesi ve kapalı aralık yöntemi.
goals: Yerel ve mutlak ekstremumu ayırmak; Kritik noktaları bulmak; Kapalı aralıkta mutlak ekstremumu hesaplamak
hard: $f'(c)=0$ olan her nokta ekstremum değildir ($x^3$); uç noktaları unutmak da sık puan kaybettirir.
src: EV s.3-7 | Extreme Values: tanımlar, kritik ve tekil noktalar, örnekler; TH s.12-13 | önerilen alıştırmalar (4.1); GUIDE s.5 | terimler; M24 s.1 | Q1
---
## Yerel tepe, mutlak tepe

- **Mutlak maksimum (absolute maximum):** tanım kümesindeki **en** büyük değer.
- **Yerel maksimum (local maximum):** yakın komşularından büyük değer.

Her ilde bir en yüksek tepe vardır (yerel), ama ülkede tek bir Ağrı Dağı (mutlak). İkisine birden **ekstremum** denir. Dikkat: “maksimum değer” $y$’dir, “nerede” sorusunun cevabı $x$’tir.

## Var olmaları garanti mi?

:::formul Ekstremum Değer Teoremi (Extreme Value Theorem)
$f$ **kapalı ve sonlu** $[a,b]$ aralığında **sürekliyse** mutlak maksimum ve mutlak minimuma ulaşır.
:::

Şartlar bozulursa garanti de bozulur: $\frac1x$, $(0,1]$’de sınırsız büyür (aralık açık).

## Adaylar yalnız üç yerde

Bir iç noktada yerel tepe varsa ve türev mevcutsa $f'(c)=0$ olmak **zorundadır**.

:::neden Neden?
$c$’de tepe olsun. Sağındaki komşular daha alçak: $\frac{f(c+h)-f(c)}h\le0$ ($h>0$). Solundakiler de alçak ama $h<0$: oran $\ge0$. Türev hem $\le0$ hem $\ge0$ ise $0$’dır.
:::

Böylece adaylar:
1. $f'(x)=0$ olan iç noktalar,
2. $f'(x)$’in **olmadığı** iç noktalar (ders notunda *singular point*),
3. aralığın **uç noktaları**.

İlk ikisine birden **kritik nokta (critical point)** denir. Ders notları (EV s.4) “critical point” adını yalnız 1’e, “singular point” adını 2’ye veriyor; kitap ikisine birden kritik nokta diyor. Yöntem aynıdır.

@@ ekstremum

:::formul Kapalı aralık yöntemi
1. $f'$’yi bul, $(a,b)$ içindeki kritik noktaları listele.
2. $f$’yi (türevi değil!) kritik noktalarda ve $a$, $b$’de hesapla.
3. En büyüğü mutlak maksimum, en küçüğü mutlak minimum.
:::

:::ornek Köklü fonksiyon :: M24 s.1, Q1
$f(x)=\sqrt{4x-x^2}$, $1\le x\le4$
== Türev
$f'(x)=\dfrac{4-2x}{2\sqrt{4x-x^2}}=\dfrac{2-x}{\sqrt{4x-x^2}}$
== Adaylar
$f'=0$: $x=2$. $f'$ yok: $x=0$ (aralık dışı), $x=4$ (zaten uç). Uçlar: $1$ ve $4$.
== Değerler
$f(1)=\sqrt3\approx1{,}73$, $f(2)=2$, $f(4)=0$
== Sonuç
Mutlak maksimum $2$ ($x=2$), mutlak minimum $0$ ($x=4$).
:::

:::ornek Aralık neyi değiştirir? :: EV s.6
$f(x)=x^3-3x+1$: (a) $\mathbb R$’de, (b) $[0,2]$’de.
== Kritik noktalar
$3x^2-3=0\Rightarrow x=\pm1$; $f(-1)=3$, $f(1)=-1$.
== (a) $\mathbb R$
$x\to\pm\infty$ iken $\pm\infty$’a gider: mutlak ekstremum yok. Yalnız yerel tepe $(-1,3)$ ve çukur $(1,-1)$.
== (b) $[0,2]$
$x=-1$ aralık dışında. $f(0)=1$, $f(1)=-1$, $f(2)=3$: maksimum 3 ($x=2$ ucunda), minimum $-1$.
:::

:::uyari
$f(x)=x^3$ için $f'(0)=0$ ama $x=0$ ekstremum değildir; eğri orada sadece bir an düzleşir. $f'(c)=0$ **aday** gösterir, kazananı ilan etmez.
:::

:::alternatif
Yürüyüş rotandaki en yüksek noktayı bulmak istiyorsun. Ya bir **tepenin üstündesin** (zemin yatay), ya **sivri bir kayanın** üstündesin (eğim tanımsız), ya da rotanın **başında veya sonundasın**. Başka seçenek yok, çünkü yokuşta duruyorsan bir adım yukarısı daha yüksektir. Üç tür noktanın yüksekliğini ölç, karşılaştır, bitti.

Sivri örnek: $f(x)=x^{2/3}$, $[-1,8]$. $f'=\frac2{3\sqrt[3]x}$ hiç sıfır olmaz ama $x=0$’da yoktur. $f(-1)=1$, $f(0)=0$, $f(8)=4$. Minimum tam o sivri uçtadır; yalnız $f'=0$’a baksaydın kaçırırdın.
:::
%% alistirma
?? num 1
$f(x)=x^2-6x+7$’nin kritik noktası $x=?$
ans: 3
v: solve(2*x-6,x)[0]
bad: -2 :: Bu $f(3)$ değeri.
hint: $f'(x)=0$
sol: $2x-6=0$ ;; $x=3$
src: TH s.13, 41. soru
?? num 2
$f(x)=x^3-3x+1$’in $[0,2]$’deki mutlak **maksimum değeri**?
ans: 3
v: Max(1,-1,3)
bad: 2 :: 2, maksimumun yeri; değeri $f(2)$.
bad: -1 :: Bu minimum değer.
hint: $f(0),f(1),f(2)$’yi karşılaştır.
sol: Kritik: $x=1$ ;; $f(0)=1,f(1)=-1,f(2)=3$ ;; Maksimum 3
src: EV s.6
?? num 2
$f(x)=x^4-2x^2-3$’ün $\mathbb R$’deki mutlak minimum değeri?
ans: -4
v: (x**4-2*x**2-3).subs(x,1)
bad: -3 :: Bu $x=0$’daki yerel maksimum.
hint: $4x^3-4x=0$
sol: $x=0,\pm1$ ;; $f(0)=-3$, $f(\pm1)=-4$ ;; Uçlarda $+\infty$; minimum $-4$
src: EV s.7
?? num 2
$f(x)=x^{2/3}$’ün $[-8,1]$’deki mutlak maksimum değeri?
ans: 4
v: real_root(-8,3)**2
bad: 1 :: Diğer ucu da kontrol et: $(-8)^{2/3}$.
hint: $\sqrt[3]{-8}=-2$, karesi?
sol: $f(-8)=4$, $f(0)=0$, $f(1)=1$ ;; Maksimum 4
?? mc 2
$f(x)=x^3$ için hangisi doğrudur?
- $x=0$’da yerel minimum var :: $x<0$ için $f<0$.
- Kritik noktası yoktur :: $f'(0)=0$.
+ $x=0$ kritik noktadır ama ekstremum değildir
- $x=0$’da yerel maksimum var :: $x>0$ için $f>0$.
v: diff(x**3,x).subs(x,0)==0
hint: 0’ın sağına ve soluna bak.
sol: $f'(0)=0$: aday ;; Solda negatif, sağda pozitif ;; Ekstremum değil
?? num 3
$f(x)=xe^{-x}$’in $[0,\infty)$’daki mutlak maksimum değeri?
ans: 1/e
v: (x*exp(-x)).subs(x,1)
bad: 1 :: Bu $x$ değeri; $f(1)=e^{-1}$.
hint: $f'=(1-x)e^{-x}$
sol: $x=1$ ;; $f(0)=0$, $f(1)=\frac1e$, $x\to\infty$: 0 ;; $\frac1e$
%% kontrol
?? mc 1
Mutlak ekstremumun **garanti** olduğu durum?
- $(0,1)$’de sürekli $f$ :: Aralık açık.
+ $[0,1]$’de sürekli $f$
- $[0,1]$’de tanımlı herhangi $f$ :: Süreklilik şart.
- $\mathbb R$’de sürekli $f$ :: Aralık sonlu değil.
v: True
hint: Teoremin iki şartı.
sol: Kapalı-sonlu aralık + süreklilik.
?? num 2
$f(x)=4-x^3$’ün $[-2,1]$’deki maksimum değeri?
ans: 12
v: 4+8
bad: 4 :: $x=0$ kritik ama uçları da hesapla.
hint: Uçlar: $f(-2),f(1)$.
sol: $f(-2)=12$, $f(0)=4$, $f(1)=3$ ;; 12
src: TH s.12, 24. soru
?? num 2
$f(x)=|x-2|$’nin $[0,3]$’teki minimumu hangi $x$’tedir?
ans: 2
v: 2
bad: 0 :: Bu minimum **değer** ya da sol uç; yeri $x=2$.
hint: Türev nerede yok?
sol: $f'$ $x=2$’de yok: kritik ;; $f(2)=0$ en küçük
