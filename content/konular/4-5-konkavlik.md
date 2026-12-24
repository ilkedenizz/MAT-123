---
id: konkavlik-ve-egri-cizimi
unit: 4
order: 5
title: Konkavlık ve Eğri Çizimi
en: Concavity and Curve Sketching
sec: 4.4
week: 10
summary: İkinci türev eğrinin bükülme yönünü söyler. Bütün bilgiyi tek tabloda toplayıp grafiği çiz.
goals: Konkavlık aralıklarını ve büküm noktalarını bulmak; İkinci türev testini kullanmak; Adım adım grafik çizmek
hard: Finalde 20 puanlık tam çizim sorusu (2025-26, Q4). $f''(c)=0$ tek başına büküm noktası demek değildir.
src: CI s.1-3 | Concavity and Inflections: tanım, teorem, ikinci türev testi; SK s.2-8 | çizim yöntemi ve dört örnek; CS s.1-26 | 13 çözümlü çizim sorusu; F25 s.4 | Q4
---
## Hangi yöne bükülüyor?

İki yol da yukarı çıkabilir: biri giderek dikleşerek, öteki giderek yatıklaşarak. Farkı **eğimin değişimi**, yani $f''$ söyler.

- $f''>0$: eğimler artıyor, eğri **yukarı konkav (concave up)**, kâse ∪. Teğetlerinin **üstünde** kalır.
- $f''<0$: eğimler azalıyor, **aşağı konkav (concave down)**, kubbe ∩. Teğetlerinin **altında** kalır.

Konkavlığın değiştiği (ve teğetin bulunduğu) nokta **büküm noktasıdır (inflection point)**.

:::uyari
$f''(c)=0$ yalnız **adaydır**. $f(x)=x^4$’te $f''(0)=0$ ama iki yanda da $f''>0$: büküm yok. Mutlaka işaret değişimine bak. Büküm noktası cevabı da $(c,f(c))$ ikilisidir.
:::

:::formul İkinci türev testi (Second Derivative Test)
$f'(c)=0$ iken: $f''(c)<0$ ⇒ yerel **maksimum** (kubbenin tepesi); $f''(c)>0$ ⇒ yerel **minimum** (kâsenin dibi); $f''(c)=0$ ⇒ **sonuçsuz**, birinci türev testine dön.
:::

@@ egri-analizi {"f":"x^3-3x","show":"all"}

## Çizim tarifi

1. Tanım kümesi, eksen kesişimleri, simetri
2. Asimptotlar
3. $f'$: kritik noktalar, artan/azalan
4. $f''$: konkavlık, büküm
5. **Tek tabloda** birleştir, noktaları işaretle, çiz

Her aralıkta iki işaret, dört şekil verir:

| $f'$ | $f''$ | şekil |
|---|---|---|
| $+$ | $+$ | dikleşerek çıkar |
| $+$ | $-$ | yatıklaşarak çıkar |
| $-$ | $+$ | yatıklaşarak iner |
| $-$ | $-$ | dikleşerek iner |

:::ornek Final sorusu, baştan sona :: F25 s.4, Q4
$f(x)=\dfrac1{1+x^2}$
== Tanım, kesişim, simetri, asimptot
$D=\mathbb R$. $y$-kesişimi $(0,1)$, $x$-kesişimi yok. $f(-x)=f(x)$: çift. $x\to\pm\infty$: $y=0$ yatay asimptot; düşey yok.
== $f'$
$f'=-\dfrac{2x}{(1+x^2)^2}$. $x<0$: $+$, $x>0$: $-$. Yerel maksimum $(0,1)$.
== $f''$
$f''=\dfrac{6x^2-2}{(1+x^2)^3}$. Sıfır: $x=\pm\frac1{\sqrt3}$. İşaret $+,-,+$.
== Büküm noktaları
$f\!\left(\pm\frac1{\sqrt3}\right)=\frac1{1+1/3}=\frac34$. $\left(\pm\frac1{\sqrt3},\frac34\right)$.
== Çiz
Soldan $0$’ın üstünden dikleşerek çık, $-\frac1{\sqrt3}$’te bükül, $(0,1)$’de tepe yap, simetrik biçimde in. Çan eğrisi.
:::

:::ornek Büküm olmayan sıfır :: CI s.3
$f(x)=x^6-10x^4$
== İkinci türev
$f''=30x^4-120x^2=30x^2(x^2-4)$
== İşaret
Kökler $-2,0,2$; $x^2$ çift katlı: $+,-,-,+$.
== Sonuç
Büküm: $(\pm2,-96)$. $x=0$’da işaret değişmez, büküm **değil**.
:::

:::uyari Ders notundaki etiket hatası
“3 Sketching the Graph” dosyasının 5. sayfasında $\frac{x^2+2x+4}{2x}$ için $(-2,-1)$ “local min”, $(2,3)$ “local max” yazılmış. Aynı sayfadaki işaret tablosu tersini söyler: $x=-2$’de $+\to-$ olduğundan $(-2,-1)$ yerel **maksimum**, $(2,3)$ yerel **minimumdur**. (Yerel minimumun yerel maksimumdan büyük olması normaldir; arada düşey asimptot var.)
:::

:::alternatif
Araba sürerken $f'$ hızın, $f''$ gaz/fren pedalıdır. $f'>0,f''<0$: ileri gidiyorsun ama fren yapıyorsun; hâlâ ilerliyorsun, giderek yavaş. Büküm noktası ayağının gazdan frene geçtiği andır.

“Enflasyon düştü” haberi de budur: fiyatlar ($f$) hâlâ artıyor, artış hızı ($f'$) azalıyor: $f''<0$. Fiyatların düşmesi için $f'<0$ gerekirdi.

Kısa örnek: $f=xe^x$. $f'=(x+1)e^x$, $f''=(x+2)e^x$. Minimum $x=-1$’de, büküm $x=-2$’de. (CS s.13)
:::
%% alistirma
?? num 1
$f(x)=x^3-3x$’in büküm noktasının $x$ değeri?
ans: 0
v: solve(diff(x**3-3*x,x,2),x)[0]
bad: 1 :: Bu kritik nokta ($f'=0$).
hint: $f''=6x$
sol: $6x=0$ ;; $x=0$’da işaret $-\to+$
src: CS s.1-2
?? mc 1
$f(x)=x^4$ için $x=0$?
- Büküm noktasıdır :: $f''=12x^2$ işaret değiştirmez.
+ Yerel minimumdur, büküm değildir
- Yerel maksimumdur :: $x^4\ge0$.
- İkinci türev testi minimum verir :: $f''(0)=0$: test sonuçsuz; birinci türev testiyle bulunur.
v: diff(x**4,x,2).subs(x,0)==0
hint: $f''$’nin 0’ın iki yanındaki işareti?
sol: $f''\ge0$ iki yanda da ;; $f'$: $-\to+$ ;; minimum
?? num 2
$f(x)=xe^x$’in büküm noktasının $x$ değeri?
ans: -2
v: solve(diff(x*exp(x),x,2),x)[0]
bad: -1 :: Bu minimumun yeri ($f'=0$).
hint: $f''=(x+2)e^x$
sol: $f'=(x+1)e^x$ ;; $f''=(x+2)e^x$ ;; $x=-2$
src: CS s.13
?? mc 2
$f'(2)=0$ ve $f''(2)=-5$ ise $x=2$’de?
+ Yerel maksimum
- Yerel minimum :: $f''<0$ kubbe.
- Büküm :: Büküm için $f''$ işaret değiştirmeli.
- Karar verilemez :: Yalnız $f''=0$ ise verilemez.
v: True
hint: Kubbe mi, kâse mi?
sol: Eğim 0, aşağı konkav: tepe.
?? mc 2
$f(x)=\dfrac x{x^2+1}$ kaç büküm noktasına sahiptir?
- 1 :: $f''=\frac{2x(x^2-3)}{(x^2+1)^3}$; üç kök var.
- 2 :: $x=0$’ı da say.
+ 3
- 0 :: $f''$ işaret değiştiriyor.
v: len(solve(diff(x/(x**2+1),x,2),x))==3
hint: $f''$’nin payı $2x(x^2-3)$.
sol: $x=0,\pm\sqrt3$ ;; Hepsinde işaret değişir ;; 3
src: CS s.3
?? num 3
$f(x)=(x-1)e^{-x}$’in büküm noktasının $x$ değeri?
ans: 3
v: solve(diff((x-1)*exp(-x),x,2),x)[0]
bad: 2 :: Bu yerel maksimum.
hint: $f'=(2-x)e^{-x}$’i bir daha türet.
sol: $-e^{-x}-(2-x)e^{-x}=(x-3)e^{-x}$ ;; $x=3$
src: SK s.8
%% kontrol
?? mc 1
$f'>0$ ve $f''<0$ olan aralıkta eğri?
- Dikleşerek çıkar :: $f''<0$ eğimi azaltır.
+ Yatıklaşarak çıkar
- Yatıklaşarak iner :: $f'>0$ çıkış demek.
- Dikleşerek iner :: $f'>0$.
v: True
hint: İleri git, frene bas.
sol: Artan, eğimi azalan.
?? num 2
$f(x)=x^4-6x^2$’nin pozitif büküm noktası $x=?$
ans: 1
v: max(solve(12*x**2-12,x))
bad: sqrt(3) :: Bu kritik nokta.
hint: $12x^2-12=0$
sol: $x=\pm1$, işaret değişir.
?? num 3
$f(x)=\frac1{1+x^2}$’nin büküm noktalarındaki $y$ değeri?
ans: 3/4
v: 1/(1+Rational(1,3))
bad: 1/sqrt(3) :: Bu $x$ değeri.
hint: $x^2=\frac13$
sol: $\frac1{4/3}=\frac34$
src: F25 s.4, Q4(c)
