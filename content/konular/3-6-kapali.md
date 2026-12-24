---
id: kapali-turev
unit: 3
order: 6
title: Kapalı Türev Alma
en: Implicit Differentiation
sec: 3.7
week: 6
summary: $y$’yi yalnız bırakmadan türev almak: $y$ her göründüğünde bir $y'$ doğar.
goals: Kapalı denklemden $\frac{dy}{dx}$ bulmak; Kapalı eğrilere teğet ve normal yazmak; İkinci türevi kapalı bulmak
hard: $x^2y$ ve $xy^3$ gibi terimlerde çarpım kuralı ile zincir kuralını **birlikte** kullanmak.
src: DER s.28-32 | Derivative-3: kapalı türev; TH s.10 | önerilen alıştırmalar (3.7); M24 s.3 | Q4(b); M25 s.2 | T7; M26 s.3 | Q4
---
## $y$ yalnız kalmak istemiyorsa

$x^2+y^2=25$ bir çemberdir ve tek bir fonksiyon değildir. $y=\pm\sqrt{25-x^2}$ diye ayırabiliriz ama $x^2y+xy^3=2$’de $y$’yi çekmeyi dene; pek mümkün değil. Yine de eğrinin her noktasında bir teğeti var.

Fikir: denklemin doğru kaldığı küçük bir parçada $y$, $x$’e bağlı **bilinmeyen bir fonksiyondur**, $y=y(x)$. O halde iki tarafın $x$’e göre türevini alabiliriz; $y$ içeren her terimde **zincir kuralı** devreye girer:
$$\frac d{dx}(x^3)=3x^2,\qquad \frac d{dx}(y^3)=3y^2\cdot y'$$

:::formul Yöntem
1. İki tarafın $x$’e göre türevini al. $y$’li her türevde $y'$ çarpanı unutma.
2. $y'$ içeren terimleri bir tarafa topla.
3. $y'$ parantezine al ve böl.
:::

:::ornek Teğet doğrusu :: M26 s.3, Q4
$x^2y+xy^3=2$ eğrisinin $(1,1)$’deki teğetini bul.
== Nokta eğride mi?
$1+1=2$ ✓. Bunu kontrol etmek bir saniye sürer.
== Türev al
$x^2y$ çarpımdır: $2xy+x^2y'$. $xy^3$ de çarpımdır: $y^3+x\cdot3y^2y'$. Sabitin türevi 0:
$$2xy+x^2y'+y^3+3xy^2y'=0$$
== $y'$’yi çek
$y'=-\dfrac{2xy+y^3}{x^2+3xy^2}$
== Noktayı koy
$y'(1,1)=-\dfrac34$. Teğet: $y-1=-\frac34(x-1)$, yani $3x+4y=7$.
:::

@@ kapali-egri

:::ornek İçinde trigonometri olan :: M24 s.3, Q4(b)
$x+\tan(xy)=0$ için $y'$ bul.
== Türev
$1+\sec^2(xy)\cdot(xy)'=0$
== İçteki çarpım
$(xy)'=y+xy'$: $\ 1+\sec^2(xy)(y+xy')=0$
== Dağıt ve çek
$x\sec^2(xy)\,y'=-1-y\sec^2(xy)$
$$y'=-\frac{1+y\sec^2(xy)}{x\sec^2(xy)}$$
:::

:::uyari
$(x^2y)'=2xy'$ **yanlış**. $x^2$ ve $y$ iki ayrı fonksiyon; çarpım kuralı iki terim verir: $2xy+x^2y'$. Öte yandan sağ taraftaki sabitin türevini almayı da unutma: 10’un türevi 0’dır, 10 değil.
:::

## İkinci türev

Önce $y'$’yi bul, sonra onu tekrar türet ve çıkan $y'$’lerin yerine bulduğunu koy. $x^2+y^2=25$: $y'=-\frac xy$. Tekrar: $y''=-\dfrac{y-xy'}{y^2}=-\dfrac{y+x^2/y}{y^2}=-\dfrac{x^2+y^2}{y^3}=-\dfrac{25}{y^3}$. Son adımda eğrinin denklemini kullandık.

:::alternatif
Denklemi **dengede duran bir terazi** gibi düşün. $x$’i azıcık oynatırsan terazi bozulur; $y$ de dengeyi koruyacak kadar oynamak **zorundadır**. $y'$, “$x$ bir birim artarsa $y$ ne kadar telafi etmeli?” sorusunun cevabıdır.

Çemberde sına: $(3,4)$ noktasında $y'=-\frac34$. Yarıçapın eğimi $\frac43$; çarpım $-1$. Teğet yarıçapa dik çıktı, geometriden bildiğimiz gibi. (DER s.32, 24. soru)
:::
%% alistirma
?? mc 1
$x^2y+y^3=10$’un kapalı türevi hangisidir?
- $2xy+3y^2y'=0$ :: $x^2y$ için çarpım kuralının ikinci terimi $x^2y'$ eksik.
- $2xy+x^2y+3y^2y'=0$ :: İkinci terim $x^2y'$ olmalı, $x^2y$ değil.
- $2xy+x^2y'+3y^2y'=10$ :: Sabitin türevi 0.
+ $2xy+x^2y'+3y^2y'=0$
v: True
hint: $x^2\cdot y$ bir çarpımdır; $y^3$ zincir ister.
sol: $(x^2y)'=2xy+x^2y'$ ;; $(y^3)'=3y^2y'$ ;; $(10)'=0$
src: M25 s.2, T7
?? num 1
$x^2+y^2=25$ çemberinin $(3,4)$’teki teğet eğimi?
ans: -3/4
v: -Rational(3,4)
bad: 3/4 :: $2yy'=-2x$; eksi kayboldu.
bad: 4/3 :: Bu yarıçapın eğimi.
hint: $2x+2yy'=0$
sol: $y'=-\frac xy$ ;; $=-\frac34$
?? num 2
$xy=\,6$ eğrisinin $(2,3)$’teki eğimi?
ans: -3/2
v: diff(6/x,x).subs(x,2)
bad: 3 :: $(xy)'=y+xy'$ kullan.
hint: $y+xy'=0$
sol: $y'=-\frac yx$ ;; $=-\frac32$
?? num 2
$x^3+y^3=9$ için $(1,2)$’de $y'$?
ans: -1/4
v: -Rational(1,4)
bad: -1/2 :: $y'=-\frac{x^2}{y^2}$; kareleri unutma.
hint: $3x^2+3y^2y'=0$
sol: $y'=-\frac{x^2}{y^2}$ ;; $-\frac14$
?? num 3
$2xy+\sin y=2\pi$ eğrisinin $(1,\pi)$’deki eğimi?
ans: -2pi
v: -2*pi/(2+cos(pi))
bad: -2pi/3 :: $\cos\pi=-1$, $+1$ değil.
hint: $2y+2xy'+\cos y\cdot y'=0$; $\cos\pi=?$
sol: $y'=-\frac{2y}{2x+\cos y}$ ;; $-\frac{2\pi}{2-1}$ ;; $=-2\pi$
src: DER s.38, 13. soru
?? num 3
$x^2+xy+y^2=7$ eğrisi $x$ eksenini iki noktada keser; oradaki teğetler paraleldir. Ortak eğim?
ans: -2
v: -2
bad: 2 :: $2x+y+xy'+2yy'=0$’da $y=0$ koy; işaret eksi.
hint: $y=0$ koyunca $2x+xy'=0$.
sol: $2x+y+(x+2y)y'=0$ ;; $y=0$: $2x+xy'=0$ ;; $y'=-2$
src: TH s.10, 39. soru
%% kontrol
?? mc 1
$\dfrac d{dx}(y^4)$ hangisidir? ($y=y(x)$)
- $4y^3$ :: $y$ de $x$’e bağlı; zincir gerekir.
+ $4y^3y'$
- $4x^3$ :: Değişken $y$.
- $0$ :: $y$ sabit değil.
v: True
hint: Dış: kuvvet, iç: $y(x)$.
sol: $4y^3\cdot y'$
?? num 2
$y^2=x^3$ eğrisinin $(1,-1)$’deki eğimi?
ans: -3/2
v: Rational(3,-2)
bad: 3/2 :: $y=-1$ koydun mu?
hint: $2yy'=3x^2$
sol: $y'=\frac{3x^2}{2y}$ ;; $\frac3{-2}$
?? num 3
$x^2+y^2=25$ için $(3,4)$’te $y''$? (kesir)
ans: -25/64
v: diff(sqrt(25-x**2),x,2).subs(x,3)
bad: 25/64 :: Üst yarım çember aşağı bükülür; işaret eksi.
hint: $y''=-\frac{25}{y^3}$
sol: $y'=-\frac xy$ ;; $y''=-\frac{x^2+y^2}{y^3}$ ;; $-\frac{25}{64}$
