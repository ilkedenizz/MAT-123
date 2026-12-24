---
id: temel-integral-formulleri
unit: 6
order: 1
title: Temel İntegral Formülleriyle Çalışmak
en: Using Basic Integration Formulas
sec: 8.1
week: 13
summary: Yeni formül yok; integrali **tanıdık kalıba sokma** sanatı var. Kareye tamamla, böl, ayır.
goals: İntegrali yapısından tanımak; Kareye tamamlamak ve polinom bölmesi yapmak; Doğru yöntemi seçmek
src: INT s.24-36 | Integral-3 ve 4: değişken değiştirme listeleri; INT s.51-52 | karma sorular; GUIDE s.6 | terimler
---
## Önce tanı, sonra çöz

Türev almak bir **tarif**, integral almak ise **teşhistir**. İyi bir hekim önce bakar. Hazır olarak bilinmesi gerekenler: 5.1’deki tablo ve genel halleri

$$\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C,\qquad\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$$

:::neden $\frac1a$ nereden geliyor?
$x=at$ koy: $dx=a\,dt$, $a^2+x^2=a^2(1+t^2)$. $\int\frac{a\,dt}{a^2(1+t^2)}=\frac1a\arctan t$. İkincide $\sqrt{a^2-x^2}=a\sqrt{1-t^2}$; $a$’lar sadeleşir, $\frac1a$ kalmaz.
:::

@@ integral-tanima

## Dört hazırlık hamlesi

**1. Kareye tamamla.** $\int\frac{dx}{x^2+4x+13}$: $x^2+4x+13=(x+2)^2+9$.

**2. Polinom böl.** Payın derecesi ≥ payda ise önce böl.

**3. Kesri ayır.** $\frac{x+3}{x^2+1}=\frac x{x^2+1}+\frac3{x^2+1}$.

**4. Trigonometrik özdeşlik.** $\tan^2x=\sec^2x-1$ gibi.

:::ornek Kareye tamamlama
$\displaystyle\int\frac{dx}{x^2+4x+13}$
== Tamamla
$(x+2)^2+3^2$
== $u=x+2$
$\int\frac{du}{u^2+3^2}$
== Formül
$\frac13\arctan\frac{x+2}3+C$
:::

:::ornek Bölme ve ayırma
$\displaystyle\int\frac{x^2+x}{x^2+1}\,dx$
== Dereceler eşit, böl
$\dfrac{x^2+x}{x^2+1}=1+\dfrac{x-1}{x^2+1}$
== Ayır
$1+\dfrac x{x^2+1}-\dfrac1{x^2+1}$
== Al
$x+\frac12\ln(x^2+1)-\arctan x+C$
:::

:::uyari
$\int\frac{dx}{x^2+4}$, $\int\frac{x\,dx}{x^2+4}$ ve $\int\frac{x^2dx}{x^2+4}$ birbirine çok benzer ama sırayla $\arctan$, $\ln$ ve **önce bölme** ister. Paya dikkat!
:::

:::alternatif
Karar listesi:
1. Tabloda aynen var mı?
2. Biraz cebir (açma, bölme, ayırma, kareye tamamlama) tabloya götürür mü?
3. İçeride bir fonksiyon, dışarıda türevi var mı? → $u$
4. İki farklı tür çarpım mı ($x\cdot e^x$)? → kısmi (6.2)
5. $\sin,\cos$ kuvvetleri mi? → 6.3
6. $\sqrt{a^2\pm x^2}$ mi? → 6.4
7. Polinom/polinom mu? → 6.5

Örnek: $\int\frac{dx}{\sqrt{6x-x^2}}$. Tabloda yok. $6x-x^2=9-(x-3)^2$. Artık tabloda: $\arcsin\frac{x-3}3+C$.
:::
%% alistirma
?? int 1
$\displaystyle\int\frac{dx}{x^2+16}$
ans: arctan(x/4)/4
v: 1/(x**2+16)
bad: arctan(x/4) :: Baştaki $\frac14$ eksik.
bad: arctan(x/16)/16 :: $a^2=16$, $a=4$.
hint: $a=4$
sol: $\frac14\arctan\frac x4+C$
?? int 1
$\displaystyle\int\frac{dx}{\sqrt{25-x^2}}$
ans: arcsin(x/5)
v: 1/sqrt(25-x**2)
bad: arcsin(x/5)/5 :: Bu formülde $\frac1a$ yoktur.
hint: $a=5$
sol: $\arcsin\frac x5+C$
?? int 2
$\displaystyle\int\frac{x+3}{x^2+1}\,dx$
ans: ln(x^2+1)/2+3arctan(x)
v: (x+3)/(x**2+1)
bad: ln(x^2+1)+3arctan(x) :: $\frac12$’yi unuttun.
hint: Kesri ikiye ayır.
sol: $\int\frac{x}{x^2+1}+\int\frac3{x^2+1}$ ;; $\frac12\ln(x^2+1)+3\arctan x+C$
?? int 2
$\displaystyle\int\tan^2x\,dx$
ans: tan(x)-x
v: tan(x)**2
bad: tan(x)^3/3 :: Dışarıda $\sec^2x$ yok.
hint: $\tan^2x=\sec^2x-1$
sol: $\int(\sec^2x-1)dx=\tan x-x+C$
?? int 3
$\displaystyle\int\frac{dx}{x^2-6x+10}$
ans: arctan(x-3)
v: 1/(x**2-6*x+10)
bad: ln(x^2-6x+10) :: Payda $2x-6$ yok.
hint: $(x-3)^2+1$
sol: Kareye tamamla ;; $\arctan(x-3)+C$
?? num 3
$\displaystyle\int_0^1\frac{x^2}{x^2+1}\,dx$? ($\pi$ kullan.)
ans: 1-pi/4
v: integrate(x**2/(x**2+1),(x,0,1))
bad: pi/4 :: Bu $\int\frac1{x^2+1}$; $1$’den çıkar.
hint: $\frac{x^2}{x^2+1}=1-\frac1{x^2+1}$
sol: $[x-\arctan x]_0^1$ ;; $1-\frac\pi4$
%% kontrol
?? mc 2
$\int\frac{x}{x^2+9}dx$ hangi yöntemle?
- $\arctan$ formülü :: Payda $x$ olmasaydı.
+ $u=x^2+9$
- Polinom bölmesi :: Payın derecesi küçük.
- Kareye tamamlama :: Zaten tam.
v: True
hint: Payda türevi payda mı?
sol: $\frac12\ln(x^2+9)+C$
?? int 2
$\displaystyle\int\frac{x-1}{x}\,dx$, $x>0$
ans: x-ln(x)
v: (x-1)/x
hint: Ayır.
sol: $\int(1-\frac1x)dx=x-\ln x+C$
?? num 2
$x^2+8x+25=(x+4)^2+k$ ise $k$?
ans: 9
v: 25-16
hint: $(x+4)^2=x^2+8x+16$
sol: $25-16=9$
