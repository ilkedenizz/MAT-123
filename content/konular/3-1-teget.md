---
id: teget-ve-bir-noktada-turev
unit: 3
order: 1
title: Teğet ve Bir Noktada Türev
en: Tangents and the Derivative at a Point
sec: 3.1
week: 5
summary: Eğrinin tek bir noktadaki eğimi ne demek? Kesen doğruyu teğete dönüştüren limit.
goals: Fark oranının limitini hesaplamak; Teğet ve normal doğrusunun denklemini yazmak; Türevi anlık değişim hızı olarak yorumlamak
hard: Eğri **üzerinde olmayan** bir noktadan geçen teğetleri bulmak.
src: DER s.1-11 | Derivative-1: tanımla türev, teğet ve normal; TH s.1 | önerilen alıştırmalar (3.1); GUIDE s.4 | terimler; M25 s.4 | Q4(a)
---
## Hız göstergesi ne ölçüyor?

100 km’yi 2 saatte gittiysen **ortalama** hızın 50 km/s. Ama göstergen yolda 0 da gösterdi 110 da. Gösterge **o andaki** hızı ölçer. Tek bir anda ne yol alınır ne süre geçer; $\frac00$! Çözüm tanıdık: çok kısa bir süre al, kısalt, limitine bak.

$y=f(x)$ eğrisinde de aynısı. $a$ ile $a+h$ arasındaki **ortalama değişim hızı (average rate of change)**:
$$\frac{f(a+h)-f(a)}h$$
Bu, iki noktayı birleştiren **kesen doğrunun (secant line)** eğimidir. $h\to0$ yapınca ikinci nokta birincinin üzerine kayar, kesen doğru **teğete (tangent line)** dönüşür.

:::formul Bir noktada türev
$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h$$
$f'(a)$: $x=a$’daki teğetin eğimi ve $f$’nin oradaki **anlık değişim hızı**.
:::

@@ kesen-teget

## Teğet ve normal denklemi

Bir doğru için bir nokta ve bir eğim yeter: nokta $(a,f(a))$, eğim $f'(a)$.
$$y-f(a)=f'(a)(x-a)$$
**Normal doğru (normal line)** teğete o noktada diktir; dik doğruların eğimleri çarpımı $-1$ olduğundan $m_N=-\dfrac1{f'(a)}$. Teğet yataysa ($f'(a)=0$) normal **düşeydir**: $x=a$.

:::ornek Tanımla türev ve teğet
$f(x)=x^2$ eğrisine $x=3$’te teğet doğruyu bul.
== Fark oranı
$\dfrac{(3+h)^2-9}h=\dfrac{6h+h^2}h=6+h$
== Limit
$h\to0$: $f'(3)=6$. $h$’ye **bölmeden** önce $h=0$ koyma; $\frac00$ olur.
== Doğru
Nokta $(3,9)$: $y-9=6(x-3)$, yani $y=6x-9$.
:::

:::ornek Yatay teğet, düşey normal :: M25 s.4, Q4(a)
$f(x)=(x+1)e^{-x}$ eğrisinin $x=0$’daki normalini bul. (Türevi 3.3 ve 3.5’te göreceğiz: $f'(x)=-xe^{-x}$.)
== Nokta
$f(0)=1\cdot e^0=1$: $(0,1)$.
== Teğet eğimi
$f'(0)=0$. Teğet yatay: $y=1$.
== Normal
$-\frac10$ tanımsız; bu “cevap yok” değil, **düşey doğru** demektir: $x=0$.
:::

:::ornek Dışarıdaki noktadan teğet :: DER s.4, 7. soru
$y=x^2$’nin $(4,7)$’den geçen teğetlerinin değme noktalarını bul.
== $(4,7)$ eğride mi?
$4^2=16\ne7$. Değil! O halde eğimi $x=4$’te hesaplayamayız. Değme noktasına $(a,a^2)$ diyelim.
== Teğeti yaz
Eğim $2a$: $y-a^2=2a(x-a)$.
== $(4,7)$’yi geçir
$7-a^2=2a(4-a)\Rightarrow a^2-8a+7=0\Rightarrow a=1$ veya $a=7$.
== Sonuç
Değme noktaları $(1,1)$ ve $(7,49)$: iki teğet vardır.
:::

:::uyari
$\dfrac{f(a+h)-f(a)}h$ ile $\dfrac{f(a)+h-f(a)}h$ farklıdır. İkincisi her zaman 1 çıkar. $h$ **girdiye** eklenir.
:::

:::alternatif
Eğrinin bir noktasına mikroskopla bak. Yakınlaştırdıkça eğri düzleşir ve sonunda bir **doğru gibi** görünür. O doğrunun eğimi türevdir. Köşesi olan bir grafik ($|x|$) ne kadar yakınlaştırırsan yakınlaştır köşe kalır; orada türev yoktur.

Sayılarla: $f(x)=x^2$, $a=3$. $h=0{,}1$: eğim $6{,}1$. $h=0{,}01$: $6{,}01$. $h=-0{,}01$: $5{,}99$. İki yandan 6’ya yaklaşıyor. Diğer bir örnek: $f(x)=\frac1x$, $a=2$. $\frac{\frac1{2+h}-\frac12}h=\frac{-h}{2h(2+h)}=\frac{-1}{2(2+h)}\to-\frac14$.
:::
%% alistirma
?? num 1
$y=x^2+3x$ eğrisinin $x=2$’deki teğet eğimi kaçtır?
ans: 7
v: diff(x**2+3*x,x).subs(x,2)
bad: 10 :: Bu $f(2)$; eğim değil, yükseklik.
bad: 4 :: $3x$ teriminin eğime katkısı 3’tür.
hint: $\frac{(2+h)^2+3(2+h)-10}{h}$ ifadesini sadeleştir.
sol: Pay: $4+4h+h^2+6+3h-10=7h+h^2$ ;; $\div h$: $7+h$ ;; $\to7$
src: M25 s.2, T9
?? num 2
$f(x)=\dfrac1x$ için $f'(2)$ kaçtır?
ans: -1/4
v: diff(1/x,x).subs(x,2)
bad: 1/4 :: $\frac1x$ azalır; eğim negatif olmalı.
bad: 1/2 :: Bu $f(2)$.
hint: $\frac{1}{2+h}-\frac12$ farkında payda eşitle.
sol: $\frac{1}{h}\cdot\frac{2-(2+h)}{2(2+h)}=\frac{-1}{2(2+h)}$ ;; $\to-\frac14$
?? expr 2
$y=x^2-x$ eğrisinin $x=2$’deki teğet doğrusunu $y=\dots$ biçiminde yaz.
ans: 3x-4
v: 3*(x-2)+2
bad: 3x+2 :: $y-2=3(x-2)$’de $-6$’yı dağıtmayı unuttun.
bad: 3x :: Doğru $(2,2)$ noktasından geçmeli.
hint: Nokta $(2,2)$, eğim $2\cdot2-1$.
sol: $f(2)=2$, $f'(2)=3$ ;; $y-2=3(x-2)$ ;; $y=3x-4$
?? num 2
$f(x)=x^2-x$ eğrisinin hangi $x$ noktasında **normal** doğrusunun eğimi 2’dir?
ans: 1/4
v: solve(2*x-1+Rational(1,2),x)[0]
bad: 3/2 :: Bu, *teğet* eğimi 2 olan nokta. Normal eğimi 2 ise teğet eğimi $-\frac12$.
hint: Normal eğimi 2 ise teğet eğimi kaçtır?
sol: Teğet eğimi $-\frac12$ ;; $2x-1=-\frac12$ ;; $x=\frac14$
src: DER s.2, 2. soru
?? num 3
$y=x^2$ eğrisine $(3,5)$ noktasından çizilen teğetlerin değme noktalarının $x$ değerleri toplamı kaçtır?
ans: 6
v: sum(solve(x**2-6*x+5,x))
bad: 3 :: $x=3$ değme noktası değil; $(3,5)$ eğri üzerinde bile değil.
hint: $5-a^2=2a(3-a)$
sol: $a^2-6a+5=0$ ;; $a=1,\ a=5$ ;; Toplam 6
%% kontrol
?? mc 1
$\displaystyle\lim_{h\to0}\frac{(1+h)^3-1}{h}$ hangi türevdir?
+ $f(x)=x^3$ için $f'(1)$
- $f(x)=x^3$ için $f'(0)$ :: $f(a)=1$ ve $(1+h)$ görünüyor: $a=1$.
- $f(x)=x^3-1$ için $f'(0)$ :: $f(0+h)=h^3-1$ olurdu.
- $f(x)=3x^2$ için $f'(1)$ :: Bu türevin türevi olur.
v: limit(((1+h)**3-1)/h,h,0)==3
hint: $f(a+h)$ ve $f(a)$ parçalarını tanı.
sol: $f(1+h)=(1+h)^3$, $f(1)=1$ ;; $f(x)=x^3$, $a=1$ ;; Değeri 3
?? mc 2
$f'(a)=0$ ise $x=a$’daki normal doğrusu nasıldır?
- Yataydır :: Teğet yataydır; normal ona diktir.
+ Düşeydir: $x=a$
- Yoktur :: Eğimi tanımsız ama doğru var.
- Eğimi 1’dir :: $m_T\cdot m_N=-1$ olmalı.
v: True
hint: Teğet yataysa ona dik olan doğru?
sol: Teğet: $y=f(a)$ ;; Dik doğru: $x=a$
src: M25 s.4, Q4(a)
?? num 2
Konumu $s(t)=t^2+2t$ metre olan cismin $t=3$ s’deki anlık hızı kaç m/s’dir?
ans: 8
v: diff(t**2+2*t,t).subs(t,3)
bad: 5 :: Bu $[0,3]$’teki ortalama hız: $\frac{15}3$.
bad: 15 :: Bu konum.
hint: $\frac{s(3+h)-s(3)}h$
sol: Pay: $8h+h^2$ ;; $8+h\to8$
