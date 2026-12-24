---
id: temel-teorem
unit: 5
order: 4
title: Kalkülüsün Temel Teoremi
en: The Fundamental Theorem of Calculus
sec: 5.4
week: 12
summary: Türev ile alan birbirinin tersidir. Dersin en önemli teoremi ve finalin değişmez sorusu.
goals: $\frac d{dx}\int_a^{g(x)}f(t)\,dt$ hesaplamak; $F(b)-F(a)$ ile belirli integral almak
hard: Sınırda $x^2$ gibi bir fonksiyon varken zincir kuralını, alt sınırda da eksi işaretini unutmak.
src: INT s.14-22 | Integral-2: temel teorem soruları; F25 s.2 | T4, T5; GUIDE s.6 | terimler
---
## İki dünya birleşiyor

Türev: anlık hız. İntegral: birikmiş miktar. Bir havuza $f(t)$ hızıyla su doluyor. $A(x)=\int_a^xf(t)\,dt$, $x$ anına kadar biriken su. Peki birikenin **değişim hızı** ne? Elbette o andaki doluş hızı: $f(x)$.

:::formul Temel Teorem, 1. kısım (FTC Part 1)
$f$ sürekli ise $\displaystyle\frac d{dx}\int_a^xf(t)\,dt=f(x)$
:::

:::neden Şeritle ispat
$A(x+h)-A(x)$, $x$ ile $x+h$ arasındaki ince şerittir: eni $h$, boyu yaklaşık $f(x)$. Şerit $\approx f(x)h$. $h$’ye böl, $h\to0$: $A'(x)=f(x)$.
:::

@@ birikim

:::formul Temel Teorem, 2. kısım (FTC Part 2)
$F'=f$ ise $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)=\Big[F(x)\Big]_a^b$
:::

Neden? $A$ da $F$ de $f$’nin ilkeli; yalnız sabit kadar farklılar. Fark alınca sabit gider: $F(b)-F(a)=A(b)-A(a)=\int_a^bf$. Limitli toplamlar yerine artık iki sayıyı çıkarıyoruz!

:::ornek Alan hesabı :: INT s.20
$\displaystyle\int_0^\pi\sin x\,dx$
== İlkel
$F(x)=-\cos x$
== Üst eksi alt
$-\cos\pi-(-\cos0)=1+1$
== Sonuç
$2$. Bir sinüs tepesinin alanı tam 2’dir.
:::

:::ornek Sınırda fonksiyon :: F25 s.2, T5
$\displaystyle\frac d{dx}\int_{x^2}^{5}f(t)\,dt$
== $x$ alta düşmüş
Yön çevir: $-\displaystyle\int_5^{x^2}f(t)\,dt$
== 1. kısım + zincir
Üst sınır $u=x^2$: $-f(x^2)\cdot(x^2)'$
== Sonuç
$-2x\,f(x^2)$
:::

Genel formül (hepsini kapsar):
$$\frac d{dx}\int_{h(x)}^{g(x)}f(t)\,dt=f(g(x))\,g'(x)-f(h(x))\,h'(x)$$

:::uyari
2. kısım için $f$, $[a,b]$’nin **tamamında** sürekli olmalı. $\int_{-1}^1\frac1{x^2}dx=\left[-\frac1x\right]_{-1}^1=-2$ hesabı saçmadır: pozitif fonksiyonun integrali negatif çıkmaz. $x=0$’da patlama var; bu 6.6’nın konusu.
:::

:::alternatif
Yürüyüşte her an eğimi ölçen bir cihazın var. Eğimleri adım adım biriktirirsen toplam **yükseklik farkını** bulursun. Ama başlangıç ve bitiş rakımını haritadan okuyabiliyorsan biriktirmeye gerek yok: bitiş − başlangıç. $\int_a^bF'(x)\,dx=F(b)-F(a)$ tam olarak bu cümle.

Türev örneği: $\frac d{dx}\int_0^{\sin x}\sqrt{1-t^2}\,dt=\sqrt{1-\sin^2x}\cdot\cos x=|\cos x|\cos x$. İntegrali almadan türevini bulduk.
:::
%% alistirma
?? num 1
$\displaystyle\int_1^3(2x+1)\,dx$?
ans: 10
v: integrate(2*x+1,(x,1,3))
bad: 12 :: $F(1)=2$’yi çıkar.
hint: $[x^2+x]_1^3$
sol: $12-2=10$
?? num 1
$\displaystyle\int_1^e\frac1x\,dx$?
ans: 1
v: integrate(1/x,(x,1,E))
hint: $\ln e-\ln1$
sol: $1-0=1$; $e$’nin güzel bir tanımı.
?? expr 2
$\displaystyle\frac d{dx}\int_0^{x}\cos(t^2)\,dt$
ans: cos(x^2)
v: cos(x**2)
bad: -2x sin(x^2) :: İntegrandın türevini aldın; 1. kısım yalnız $t$ yerine $x$ koyar.
hint: 1. kısım.
sol: $\cos(x^2)$
?? expr 2
$\displaystyle\frac d{dx}\int_1^{x^3}\frac1{1+t}\,dt$
ans: 3x^2/(1+x^3)
v: 3*x**2/(1+x**3)
bad: 1/(1+x^3) :: Zincir: $(x^3)'=3x^2$.
hint: $f(g(x))\cdot g'(x)$
sol: $\frac1{1+x^3}\cdot3x^2$
?? num 2
$\displaystyle\int_0^1\left(e^x-3x^2\right)dx$?
ans: e-2
v: integrate(exp(x)-3*x**2,(x,0,1))
bad: e-1 :: $x^3$ teriminden 1 daha çıkar.
hint: $[e^x-x^3]_0^1$
sol: $(e-1)-(1-0)=e-2$
?? num 3
$F(x)=\displaystyle\int_0^{x}te^{-t^2}\,dt$’nin yerel minimumu hangi $x$’te?
ans: 0
v: 0
bad: yok :: $F'(x)=xe^{-x^2}$ sıfırda işaret değiştirir.
hint: $F'(x)=xe^{-x^2}$
sol: $F'=0\Rightarrow x=0$ ;; $-\to+$: minimum
src: F25 s.2, T4 benzeri
?? expr 3
$\displaystyle\frac d{dx}\int_{x}^{2x}\frac{\sin t}t\,dt$, $x>0$
ans: (sin(2x)-sin(x))/x
v: (sin(2*x)-sin(x))/x
bad: sin(2x)/(2x)-sin(x)/x :: Üst sınırın türevi 2’yi unuttun.
hint: Genel formül.
sol: $\frac{\sin2x}{2x}\cdot2-\frac{\sin x}x$ ;; $=\frac{\sin2x-\sin x}x$
%% kontrol
?? expr 2
$\displaystyle\frac d{dx}\int_x^4\ln t\,dt$, $x>0$
ans: -ln(x)
v: -log(x)
bad: ln(x) :: $x$ alt sınırda: eksi gelir.
hint: Sınırları çevir.
sol: $-\frac d{dx}\int_4^x\ln t\,dt=-\ln x$
?? num 1
$\displaystyle\int_0^{\pi/4}\sec^2x\,dx$?
ans: 1
v: integrate(sec(x)**2,(x,0,pi/4))
hint: $\tan$
sol: $\tan\frac\pi4-\tan0=1$
?? mc 2
$\int_{-1}^1\frac1{x^2}dx=-2$ hesabı neden geçersiz?
- İşlem hatası var :: Aritmetik doğru.
+ $\frac1{x^2}$, $x=0$’da süreksiz
- İlkel yanlış :: $-\frac1x$ doğru ilkel.
- Sınırlar ters :: Değil.
v: True
hint: Teoremin şartı.
sol: Temel Teorem süreklilik ister.
