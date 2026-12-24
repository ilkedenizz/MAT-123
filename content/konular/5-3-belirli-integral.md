---
id: belirli-integral
unit: 5
order: 3
title: Belirli İntegral
en: The Definite Integral
sec: 5.3
week: 11
summary: Riemann toplamlarının limiti. Alanın işaretli hali ve onu parçalama kuralları.
goals: Tanımı okumak; İşaretli alanı yorumlamak; İntegral özelliklerini kullanmak; Ortalama değeri hesaplamak
src: INT s.1-13 | Integral-1: özellikler ve belirli integral soruları; INT s.18-20, 23 | mutlak değerli integraller, integraller için ortalama değer; GUIDE s.6 | terimler
---
## Tanım

$$\int_a^bf(x)\,dx=\lim_{\max\Delta x_k\to0}\sum_{k=1}^nf(c_k)\,\Delta x_k$$
$\int$ uzatılmış bir S’dir (*sum*), $dx$ ise iyice incelmiş $\Delta x$. $f$, $[a,b]$’de sürekliyse bu limit vardır ve $c_k$ noktalarının nasıl seçildiğine bağlı değildir. Sonuç bir **sayıdır**; belirsiz integral ise bir fonksiyon ailesi.

## İşaretli alan

Dikdörtgenin boyu $f(c_k)$ negatifse katkısı da negatiftir:
$$\int_a^bf\,dx=(\text{eksen üstü alan})-(\text{eksen altı alan})$$

@@ riemann {"mode":"signed"}

:::formul Özellikler
$$\int_a^af=0,\qquad\int_b^af=-\int_a^bf,\qquad\int_a^b(kf\pm g)=k\int_a^bf\pm\int_a^bg$$
$$\int_a^bf+\int_b^cf=\int_a^cf$$
Simetri: $f$ **tek** ise $\int_{-a}^af=0$; **çift** ise $\int_{-a}^af=2\int_0^af$.
:::

:::ornek Parçaları birleştir :: INT s.1, 1. soru benzeri
$\int_1^{5}f=7$, $\int_1^3f=4$. $\int_3^5(2f(x)-1)\,dx$?
== Eksik parça
$\int_3^5f=\int_1^5f-\int_1^3f=3$
== Doğrusallık
$2\cdot3-\int_3^51\,dx=6-2$
== Sonuç
$4$. $\int_3^51\,dx$, yüksekliği 1, eni 2 olan dikdörtgendir.
:::

:::ornek Alandan okumak
$\displaystyle\int_{-2}^2\sqrt{4-x^2}\,dx$
== Şekli tanı
$y=\sqrt{4-x^2}\Rightarrow x^2+y^2=4,\ y\ge0$: yarıçapı 2 olan **yarım daire**.
== Alan
$\frac12\pi\cdot4=2\pi$. Hiç ilkel bulmadık.
:::

:::ornek Mutlak değer :: INT s.18-19
$\displaystyle\int_0^5|1-x|\,dx$
== İşaretin değiştiği yer
$x=1$. $[0,1]$’de $1-x$, $[1,5]$’te $x-1$.
== İki üçgen
$\frac12\cdot1\cdot1+\frac12\cdot4\cdot4=\frac{17}2$
:::

## Ortalama değer

$$f_{\text{ort}}=\frac1{b-a}\int_a^bf(x)\,dx$$
Alanı aynı olan dikdörtgenin yüksekliğidir. $f$ sürekliyse bu değeri gerçekten bir $c$’de alır (**integraller için Ortalama Değer Teoremi**).

:::uyari
“İntegral = alan” yalnız $f\ge0$ iken doğrudur. $\int_0^{2\pi}\sin x\,dx=0$ ama eğriyle eksen arasındaki **toplam alan** 4’tür. Soru “alan” diyorsa $\int|f|$ hesapla.
:::

:::alternatif
İntegrali banka hesabı gibi düşün: $f(x)$ o günkü net gelir. Eksen üstü günler para yatırma, eksen altı günler çekme. $\int_a^bf$, dönem sonundaki **net değişimdir**. “Toplam işlem hacmi” istersen mutlak değer alırsın.

Tek fonksiyon örneği: $\int_{-3}^3(x^5-4x)\,dx=0$. Hesap yok; soldaki her çekim sağdaki eşit yatırmayla silinir.
:::
%% alistirma
?? num 1
$\int_0^3f=5$, $\int_3^7f=-2$ ise $\int_0^7f$?
ans: 3
v: 5-2
bad: 7 :: İşareti koru: $5+(-2)$.
hint: Uç uca ekle.
sol: $5-2=3$
src: INT s.1
?? num 1
$\int_1^4f=6$ ise $\int_4^13f$?
ans: -18
v: -18
bad: 18 :: Sınırlar ters döndü.
hint: Yön değişince işaret değişir.
sol: $3\cdot(-6)=-18$
?? num 2
$\displaystyle\int_{-1}^2|x|\,dx$?
ans: 5/2
v: integrate(Abs(x),(x,-1,2))
bad: 3/2 :: Bu $\int x\,dx$; mutlak değer iki üçgeni de pozitif sayar.
hint: İki üçgen.
sol: $\frac12+2=\frac52$
?? num 2
$\displaystyle\int_0^3\sqrt{9-x^2}\,dx$?
ans: 9pi/4
v: integrate(sqrt(9-x**2),(x,0,3))
bad: 9pi/2 :: Bu yarım daire; aralık $[0,3]$ çeyrek daire.
hint: Yarıçapı 3 olan dairenin kaçta kaçı?
sol: $\frac14\pi\cdot9$
?? num 2
$\displaystyle\int_{-\pi}^{\pi}\left(x^3\cos x+1\right)dx$?
ans: 2pi
v: integrate(x**3*cos(x)+1,(x,-pi,pi))
bad: 0 :: $x^3\cos x$ tek ama $1$ çift.
hint: tek × çift = tek
sol: $0+2\pi$
?? num 3
$f(x)=3x^2+6x$’in $[-1,2]$’deki ortalama değerini aldığı $c$ noktası (aralıktaki)?
ans: -1+sqrt(3)
v: -1+sqrt(3)
bad: 6 :: Bu ortalama değer; $f(c)=6$ çöz.
hint: $f_{\text{ort}}=\frac13\int_{-1}^2(3x^2+6x)dx=6$
sol: $\int=[x^3+3x^2]_{-1}^2=20-2=18$ ;; ortalama 6 ;; $3c^2+6c=6\Rightarrow c=-1+\sqrt3$
src: INT s.23
%% kontrol
?? num 1
$\displaystyle\int_2^2 e^{x^2}dx$?
ans: 0
v: 0
hint: Aralığın genişliği?
sol: Genişlik 0.
?? mc 2
$\int_a^bf\,dx=0$ ise?
- $f=0$ olmalı :: $\int_{-1}^1x\,dx=0$.
+ Eksen üstü ve altı alanlar eşittir
- $a=b$ olmalı :: Şart değil.
- Toplam alan 0’dır :: Alanlar birbirini götürmüş olabilir.
v: integrate(x,(x,-1,1))==0
hint: $\int_{-1}^1x\,dx$’i düşün.
sol: İşaretli alanların toplamı 0.
?? num 2
$f(x)=4-x$’in $[0,4]$’teki ortalama değeri?
ans: 2
v: integrate(4-x,(x,0,4))/4
bad: 8 :: Bu integral; aralık uzunluğuna böl.
hint: Üçgen alanı ÷ 4
sol: $\frac14\cdot8=2$
