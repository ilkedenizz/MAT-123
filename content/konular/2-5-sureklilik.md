---
id: sureklilik
unit: 2
order: 5
title: Süreklilik ve Ara Değer Teoremi
en: Continuity
sec: 2.5
week: 4
summary: Kalemi kaldırmadan çizmek: limit ile değerin buluşması, süreksizlik türleri ve kök varlığı.
goals: Sürekliliğin üç koşulunu kontrol etmek; Parametreleri sürekliliği sağlayacak şekilde bulmak; Süreksizlik türünü adlandırmak; Ara Değer Teoremi ile kök varlığını göstermek
hard: İki kırılma noktalı parçalı fonksiyonda $a$ ve $b$’yi birlikte bulmak (2025-26 vizesi, Q1, 15 puan).
src: L4 s.1-7 | süreklilik, süreksizlik türleri, parametre bulma; L5 s.1-12 | bileşke süreklilik, Ara Değer Teoremi; SP2 s.8-10 | önerilen alıştırmalar (2.5); M24 s.4 | Q5; M25 s.1 | Q1; M26 s.1 | Q2(a)
missing: Ders planı “continuous extension to a point” kısmını kapsam **dışı** bırakıyor; bu yüzden ayrı başlık açılmadı.
---
## Limit ile değerin el sıkışması

$f$, $x=a$’da **sürekli (continuous)** ise:
$$\lim_{x\to a}f(x)=f(a)$$
Bu tek satırda üç şart gizli:

1. $f(a)$ tanımlı,
2. $\displaystyle\lim_{x\to a}f(x)$ var (soldan = sağdan),
3. ikisi eşit.

Yani “nereye gidiyordum?” ile “vardığımda neredeyim?” aynı cevabı verir. Polinomlar, $\sin$, $\cos$, $e^x$ her yerde; kökler, logaritmalar ve kesirler **tanım kümelerinde** süreklidir. Bunların toplamı, çarpımı, bileşkesi de öyle. “Doğrudan yerine koyma” hakkımız aslında buradan gelir.

## Şart bozulunca: süreksizlik türleri

| Tür | Ne oluyor? | Örnek |
|---|---|---|
| **Giderilebilir (removable)** | limit var ama $f(a)$ yok ya da farklı | $\frac{x^2-1}{x-1}$, $x=1$ |
| **Sıçrama (jump)** | soldan ≠ sağdan | $\frac{\lvert x\rvert}x$, $x=0$ |
| **Sonsuz (infinite)** | $\pm\infty$’a gider | $\frac1x$, $x=0$ |

Yalnız ilkinde tek noktayı yeniden tanımlayarak onarım mümkündür.

@@ sureklilik

:::ornek İki bilinmeyenli süreklilik :: M25 s.1, Q1
$$f(x)=\begin{cases}-x,&-4\le x\le-3\\ ax^2+b,&-3<x<1\\ -5,&x=1\end{cases}$$
fonksiyonu $[-4,1]$’de sürekli olsun. $a$ ve $b$’yi bul.
== Kırılma noktalarını seç
Her parça kendi içinde polinom, sorun yok. Sorun yalnızca $x=-3$ ve $x=1$’de.
== $x=-3$
Soldan: $-(-3)=3$. Sağdan: $9a+b$. Eşitle: $9a+b=3$.
== $x=1$
Aralığın sağ ucu, yalnız soldan bakılır: $a+b$. Değer $-5$: $a+b=-5$.
== Çöz
Çıkar: $8a=8\Rightarrow a=1$, $b=-6$.
== Kontrol
$x=-3$: $9-6=3$ ✓. $x=1$: $1-6=-5$ ✓.
:::

:::uyari
“Değeri buldum, süreklidir” deme. $f(x)=\begin{cases}\frac{x^2-1}{x-1},&x\neq1\\3,&x=1\end{cases}$ için $f(1)=3$ tanımlı, limit de var ama limit $2$’dir. Üçüncü şart bozuldu. (M26 Q2(a))
:::

## Ara Değer Teoremi (Intermediate Value Theorem, IVT)

$f$, $[a,b]$’de sürekliyse $f(a)$ ile $f(b)$ arasındaki **her** değeri en az bir kez alır. Sabah 5°C, öğlen 15°C ise arada bir an tam 10°C’ydi.

En sık kullanım: $f(a)$ ve $f(b)$ **zıt işaretli** ise arada en az bir kök vardır.

:::ornek Kökün varlığı :: L5 s.7, 11. soru
$x^4+3x^3+x+4=0$ denkleminin $[-2,0]$’da bir kökü olduğunu göster.
== Süreklilik
Polinom her yerde süreklidir. Bu cümleyi yazmazsan teoremi kullanamazsın.
== Uç değerler
$f(-2)=16-24-2+4=-6<0$, $f(0)=4>0$.
== Sonuç
$0$, $-6$ ile $4$ arasında; IVT’ye göre bir $c\in(-2,0)$ için $f(c)=0$.
:::

@@ ara-deger

:::neden Süreklilik neden şart?
$f(x)=\frac1x$ için $f(-1)=-1$, $f(1)=1$; işaretler zıt ama kök yok. Çünkü fonksiyon $x=0$’da kopuk: sıfırı “atlayarak” karşıya geçti. (L5 s.9)
:::

:::alternatif
**Köprü** gibi düşün. Soldaki yol belli bir yüksekliğe geliyor, sağdaki yol da. Üç kontrol: (1) ortada taş var mı ($f(a)$), (2) iki yol aynı yüksekliğe mi geliyor (limit), (3) taş o yükseklikte mi? Yalnız taş yanlış yerdeyse taşı kaldırıp doğru yere koyarsın: giderilebilir. Yollar farklı yükseklikteyse taş kurtarmaz: sıçrama.

Tek parametreli kolay örnek: $f(x)=\begin{cases}x^2-1,&x<3\\2ax,&x\ge3\end{cases}$. Sol yol $8$’e geliyor, sağ yol $6a$’dan başlıyor. Köprü için $6a=8$, $a=\frac43$. (M24 Q5)
:::
%% alistirma
?? num 1
$f(x)=\begin{cases}\dfrac{x^2-9}{x-3},&x\ne3\\a,&x=3\end{cases}$ sürekli ise $a$ kaçtır?
ans: 6
v: limit((x**2-9)/(x-3),x,3)
bad: 0 :: $\frac00$ sıfır değildir; sadeleştir.
bad: 3 :: $x+3$ elde ettin; $x=3$ koymayı unutma.
hint: $a$, $x\to3$ limitine eşit olmalı.
sol: $\frac{(x-3)(x+3)}{x-3}=x+3$ ;; $\to6$ ;; $a=6$
src: L4 s.5
?? num 1
$f(x)=\begin{cases}x^2-1,&x<3\\2ax,&x\ge3\end{cases}$, $x=3$’te sürekli ise $a$ kaçtır?
ans: 4/3
v: Rational(8,6)
bad: 3/4 :: $6a=8$ denklemini ters böldün.
hint: Sol limit 8. Sağ taraf $6a$.
sol: Soldan $9-1=8$ ;; Sağdan $6a$ ;; $a=\frac43$
src: M24 s.4, Q5
?? mc 1
$f(x)=\dfrac{|x|}{x}$ fonksiyonunun $x=0$’daki süreksizliği hangi türdür?
- Giderilebilir :: Bunun için iki tarafın limiti eşit olmalıydı.
+ Sıçrama
- Sonsuz :: Değerler yalnızca $\pm1$; sonsuza gitmiyor.
- Süreklidir :: $f(0)$ tanımsız ve tek taraflı limitler farklı.
v: True
hint: Soldan ve sağdan limitleri bul.
sol: Soldan $-1$, sağdan $+1$ ;; Sonlu ama farklı: sıçrama
src: L4 s.4
?? num 2
$f(x)=\begin{cases}x^3,&x<-1\\ax+b,&-1\le x<1\\x^2+2,&x\ge1\end{cases}$ her yerde sürekli ise $a$ kaçtır?
ans: 2
v: solve([-x+y+1,x+y-3],[x,y])[x]
bad: 1 :: Bu $b$’nin değeri.
hint: $x=-1$: $-a+b=-1$. $x=1$: $a+b=3$.
sol: $-a+b=-1$, $a+b=3$ ;; Topla: $b=1$ ;; $a=2$
src: L4 s.6
?? num 2
$g(x)=\begin{cases}\dfrac{1-\sqrt x}{x-1},&0\le x<1\\a,&x=1\end{cases}$ sürekli ise $a$ kaçtır?
ans: -1/2
v: limit((1-sqrt(x))/(x-1),x,1)
bad: 1/2 :: $1-\sqrt x=-(\sqrt x-1)$; eksi işareti kalır.
hint: $x-1=(\sqrt x-1)(\sqrt x+1)$
sol: $\frac{-(\sqrt x-1)}{(\sqrt x-1)(\sqrt x+1)}=\frac{-1}{\sqrt x+1}$ ;; $\to-\frac12$
src: L4 s.5-6
?? mc 3
$f$, $[-4,4]$’te sürekli, $f(-4)=-1$, $f(4)=2$ ise hangisi **kesindir**?
- $f$’nin tam bir kökü vardır :: En az bir; birden çok da olabilir.
+ $f(c)=1$ olan en az bir $c$ vardır
- $f(0)=0{,}5$ :: IVT konumu söylemez, yalnız varlığı.
- $f(c)=3$ olan bir $c$ vardır :: 3, $-1$ ile $2$ arasında değil; teorem garanti vermez.
v: -1<1<2
hint: Garanti edilen değerler $-1$ ile $2$ arasındakilerdir.
sol: $1\in(-1,2)$ ;; IVT: $f(c)=1$ olan $c$ vardır.
src: L5 s.8
%% kontrol
?? mc 1
$f(x)=\begin{cases}\frac{x^2-1}{x-1},&x\neq1\\3,&x=1\end{cases}$ neden $x=1$’de sürekli değildir?
- $f(1)$ tanımsızdır :: $f(1)=3$ verilmiş.
- Limit yoktur :: Limit $2$’dir.
+ Limit $2$, ama $f(1)=3$’tür
- Payda sıfır olduğundan :: $x=1$’de kural ayrı verilmiş; payda kullanılmıyor.
v: limit((x**2-1)/(x-1),x,1)==2
hint: Üç şartı sırayla kontrol et.
sol: $f(1)=3$ var ;; Limit $=\lim(x+1)=2$ var ;; $2\ne3$: giderilebilir süreksizlik
src: M26 s.1, Q2(a)
?? num 2
$f(x)=\begin{cases}\dfrac{\sin4x}{x},&x\ne0\\k,&x=0\end{cases}$ sürekli ise $k$ kaçtır?
ans: 4
v: limit(sin(4*x)/x,x,0)
bad: 1 :: Payda $4x$ değil $x$.
bad: 0 :: $\frac00$ belirsizdir.
hint: $\frac{\sin4x}{x}$ limitini hesapla.
sol: $4\cdot\frac{\sin4x}{4x}\to4$ ;; $k=4$
?? mc 2
$x^3+x-1=0$ denkleminin kökü hangi aralıkta garantidir?
- $[-1,0]$ :: $f(-1)=-3$, $f(0)=-1$: işaret değişmiyor.
+ $[0,1]$
- $[1,2]$ :: $f(1)=1$, $f(2)=9$: ikisi de pozitif.
- $[2,3]$ :: İkisi de pozitif.
v: (0+0-1)*(1+1-1)<0
hint: Uçlarda $f$’nin işaretini hesapla.
sol: $f(0)=-1<0$, $f(1)=1>0$ ;; Polinom sürekli ;; IVT: $(0,1)$’de kök var
