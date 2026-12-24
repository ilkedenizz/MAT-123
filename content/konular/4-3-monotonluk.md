---
id: monotonluk-ve-birinci-turev-testi
unit: 4
order: 3
title: Artan–Azalan Fonksiyonlar ve Birinci Türev Testi
en: Monotonic Functions and the First Derivative Test
sec: 4.3
week: 9
summary: Türevin işareti fonksiyonun yönüdür. İşaret tablosuyla tepeleri ve çukurları ayır.
goals: İşaret tablosu kurmak; Artan ve azalan aralıkları bulmak; Birinci türev testiyle ekstremumu sınıflandırmak
hard: Türevin olmadığı noktaları tabloya koymayı unutmak ve çift katlı kökte işaretin **değişmediğini** gözden kaçırmak.
src: EV s.1-2, 5 | artan-azalan tanımı, işaret tablosu, birinci türev testi; DER s.20 | 18. soru; CS s.1-26 | tüm çizim örneklerinin 4. adımı; F25 s.4 | Q4(b)
---
## İşaret = yön

$f'>0$ ise teğetler yukarı bakar, $f$ **artandır (increasing)**; $f'<0$ ise **azalandır (decreasing)**. Bunun garantisi MVT’dir: $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$; $x_2>x_1$ ise farkın işareti $f'(c)$’ninkidir.

Dolayısıyla soru “$f'$’nin işareti nerede değişir?” olur. $f'$ yalnız **sıfır olduğu** ya da **olmadığı** yerlerde işaret değiştirebilir. Bu noktalar sayı doğrusunu parçalara böler, her parçada işaret sabittir.

:::formul İşaret tablosu (sign chart)
1. Tanım kümesini yaz.
2. $f'=0$ ve $f'$’nin tanımsız olduğu noktaları diz.
3. Her aralıktan **bir** sayı dene, $f'$’nin işaretini yaz.
4. $+\,\Rightarrow\,\nearrow$, $\ -\,\Rightarrow\,\searrow$.
:::

## Birinci türev testi (First Derivative Test)

Kritik $c$’de $f$ sürekli olsun:
- $f'$: $+\to-$ ise **yerel maksimum** (çıktın, indin).
- $f'$: $-\to+$ ise **yerel minimum**.
- İşaret değişmiyorsa ekstremum yok.

@@ egri-analizi {"f":"x^3/3 - x^2 - 3x + 4","show":"f1"}

:::ornek Tam bir tablo :: DER s.20, 18. soru
$f(x)=x^3-3x^2-9x$
== Türev ve çarpanlar
$f'(x)=3x^2-6x-9=3(x-3)(x+1)$. Çarpanlı hal işaret okumayı kolaylaştırır.
== Tablo
| | $(-\infty,-1)$ | $(-1,3)$ | $(3,\infty)$ |
|---|---|---|---|
| dene | $x=-2$ | $x=0$ | $x=4$ |
| $f'$ | $+$ | $-$ | $+$ |
| $f$ | ↗ | ↘ | ↗ |
== Oku
$x=-1$: $+\to-$, yerel maks. $f(-1)=5$. $x=3$: $-\to+$, yerel min. $f(3)=-27$.
:::

:::ornek Türevsiz kritik nokta
$f(x)=x^{2/3}$
== Türev
$f'(x)=\dfrac2{3\sqrt[3]x}$. Hiç sıfır olmaz, $x=0$’da yok; ama $f(0)=0$ tanımlı, demek ki kritik.
== İşaret
$x<0$: $-$. $x>0$: $+$.
== Sonuç
$x=0$’da yerel (ve mutlak) minimum. Grafikte sivri uç.
:::

:::uyari Ders notundaki işaret hatası
“1 Extreme Values” dosyasının 2. sayfasında $f(x)=x^3-12x+1$ için $f'$ işaretleri $-,+,-$ yazılmış. Doğrusu $+,-,+$: $f'(3)=27-12=15>0$. Yani $f$, $(-\infty,-2)$ ve $(2,\infty)$’da **artan**, $(-2,2)$’de **azalandır**. Tablo kurarken her aralıktan bir sayı denemek bu hatayı yakalar.
:::

:::alternatif
Gözlerin kapalı, elinde sadece “yokuş yukarı/aşağı” diyen bir cihaz ($f'$) var. Cihaz “yukarı, yukarı, düz, aşağı” derse tepeyi geçtin. “Aşağı, düz, yukarı” derse çukurdan çıktın. “Yukarı, düz, yukarı” derse sadece bir sahanlıktan geçtin; $x^3$’ün 0’da yaptığı bu.

Örnek: $f'(x)=(x-1)^2(x-4)$. $x=1$’de kare çarpanı işaret değiştirmez: $-,-,+$. Yani $x=1$ sahanlık, $x=4$ yerel minimum. Çift kuvvetli kök → işaret aynı; tek kuvvetli kök → işaret döner.
:::
%% alistirma
?? mc 1
$f(x)=x^3-12x+1$ hangi aralıkta azalandır?
+ $(-2,2)$
- $(-\infty,-2)\cup(2,\infty)$ :: $f'(3)=15>0$: orada artan.
- $(0,\infty)$ :: $f'$’nin kökleri $\pm2$.
- Hiçbir yerde :: $f'(0)=-12<0$.
v: solveset(3*x**2-12<0,x,S.Reals)==Interval.open(-2,2)
hint: $3x^2-12<0$
sol: $3(x-2)(x+2)<0$ ;; $-2<x<2$
src: EV s.2
?? num 2
$f(x)=x^3-3x^2-9x$’in yerel maksimum **değeri**?
ans: 5
v: (x**3-3*x**2-9*x).subs(x,-1)
bad: -1 :: Bu yeri; değerini hesapla.
bad: -27 :: Bu yerel minimum.
hint: $f'=3(x-3)(x+1)$; hangisinde $+\to-$?
sol: $x=-1$’de $+\to-$ ;; $f(-1)=-1-3+9=5$
src: DER s.20
?? num 2
$f'(x)=x(x-2)^2$ ise yerel minimum hangi $x$’te?
ans: 0
v: 0
bad: 2 :: $(x-2)^2$ işaret değiştirmez.
hint: Çift katlı köke dikkat.
sol: $x<0$: $-$; $0<x<2$: $+$; $x>2$: $+$ ;; Yalnız $x=0$’da $-\to+$
?? num 2
$f(x)=(x-1)e^{-x}$ hangi $x$’te yerel maksimum alır?
ans: 2
v: solve(diff((x-1)*exp(-x),x),x)[0]
bad: 1 :: Bu $f=0$ noktası.
hint: $f'=e^{-x}(2-x)$
sol: $e^{-x}-(x-1)e^{-x}=e^{-x}(2-x)$ ;; $x<2$: $+$, $x>2$: $-$ ;; $x=2$
src: SK s.8
?? num 3
$f(x)=x\ln x$’in minimum değeri?
ans: -1/e
v: (x*log(x)).subs(x,exp(-1))
bad: 1/e :: Bu $x$ değeri.
hint: $\ln x+1=0$
sol: $x=e^{-1}$ ;; $f=e^{-1}\cdot(-1)$ ;; $-\frac1e$
src: CS s.15-16
%% kontrol
?? mc 1
$f'$, $c$’de $+$’dan $-$’ye geçiyor ve $f$ sürekli. $f$’nin $c$’de…
+ yerel maksimumu var
- yerel minimumu var :: Çıkıp iniyorsun.
- büküm noktası var :: Bu $f''$ ile ilgili.
- ekstremumu yok :: İşaret değişti.
v: True
hint: Çıktın, indin.
sol: Tepe.
?? num 2
$f(x)=\frac1{1+x^2}$’nin yerel maksimum değeri?
ans: 1
v: 1
bad: 0 :: Bu yeri.
hint: $f'=-\frac{2x}{(1+x^2)^2}$
sol: $x=0$: $+\to-$ ;; $f(0)=1$
src: F25 s.4, Q4(b)
?? mc 2
$f(x)=x-\ln x$ ($x>0$) nerede artandır?
- $(0,\infty)$ :: $x<1$ için $1-\frac1x<0$.
+ $(1,\infty)$
- $(0,1)$ :: Orada azalır.
- $(-\infty,1)$ :: Tanım kümesi $x>0$.
v: solve(1-1/x,x)==[1]
hint: $1-\frac1x>0$
sol: $\frac{x-1}x>0$, $x>0$ ;; $x>1$
