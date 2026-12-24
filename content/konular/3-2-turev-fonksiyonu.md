---
id: fonksiyon-olarak-turev
unit: 3
order: 2
title: Fonksiyon Olarak Türev ve Türevlenebilirlik
en: The Derivative as a Function
sec: 3.2
week: 5
summary: Her noktadaki eğimi toplayan yeni bir fonksiyon. Nerede türev yoktur ve süreklilikle ilişkisi nedir?
goals: Tanımla $f'(x)$ bulmak; Grafikten türevin işaretini okumak; Soldan ve sağdan türevle türevlenebilirliğe karar vermek
hard: Türevlenebilir ⇒ sürekli, ama **tersi doğru değil**. $|x|$ her iki vizede soruldu.
src: DER s.1, 6-9 | tanımla türev, sağ-sol türev, $a$ ve $b$ bulma; TH s.2-3 | önerilen alıştırmalar (3.2); M25 s.2, 4 | T10, Q4(b); M26 s.3 | Q5
---
## Bir noktadan bütün noktalara

Önceki derste $f'(3)$’ü bulduk. $3$ yerine genel $x$ yazarsak tek hesapla **her** noktanın eğimini veren bir fonksiyon elde ederiz:
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$$
Gösterimler: $f'(x)$, $y'$, $\dfrac{dy}{dx}$, $\dfrac{d}{dx}f(x)$. Leibniz’in $\frac{dy}{dx}$ yazımı “küçük $y$ değişimi bölü küçük $x$ değişimi” fikrini taşır.

@@ turev-izi {"f":"x^3/3 - x"}

Araçtaki alttaki grafiği okurken üç eşleşmeye bak: $f$ yükselirken $f'>0$, $f$ inerken $f'<0$, $f$’nin tepe ve çukurunda $f'=0$.

:::ornek Köklü fonksiyonda tanım
$f(x)=\sqrt x$ için $f'(x)$’i tanımla bul.
== Fark oranı
$\dfrac{\sqrt{x+h}-\sqrt x}h$: $\frac00$, kök farkı → eşlenik.
== Eşlenik
$\dfrac{(x+h)-x}{h(\sqrt{x+h}+\sqrt x)}=\dfrac1{\sqrt{x+h}+\sqrt x}$
== Limit
$f'(x)=\dfrac1{2\sqrt x}$, $x>0$. $x=0$’da payda sıfır: orada teğet düşeydir, türev yoktur.
:::

## Türev nerede yoktur?

Limit var olmalı, yani soldan ve sağdan türev eşit olmalı. Bozan dört durum:

1. **Köşe (corner):** $|x|$, $x=0$. İki tarafın eğimi farklı.
2. **Sivri uç (cusp):** $x^{2/3}$, $x=0$. Eğimler $-\infty$ ve $+\infty$.
3. **Düşey teğet:** $\sqrt[3]x$, $x=0$.
4. **Süreksizlik:** kopuk yerde teğet olmaz.

:::ornek Mutlak değer :: M26 s.3, Q5
$f(x)=|x|$’in $x=0$’da türevlenemez olduğunu tanımla göster.
== Fark oranı
$\dfrac{|0+h|-|0|}h=\dfrac{|h|}h$
== Sağdan ($h>0$)
$\frac hh=1$, dolayısıyla $f'_+(0)=1$.
== Soldan ($h<0$)
$\frac{-h}h=-1$, dolayısıyla $f'_-(0)=-1$.
== Karar
$1\ne-1$: limit yok, $f$ türevlenemez. Oysa $|x|\to0=f(0)$, yani süreklidir.
:::

:::formul Türevlenebilir ise süreklidir
$f(a+h)-f(a)=\dfrac{f(a+h)-f(a)}h\cdot h\ \to\ f'(a)\cdot0=0$. Yani $f(a+h)\to f(a)$: süreklilik. **Tersi yanlıştır**; $|x|$ karşı örnektir.
:::

:::ornek Parçalı fonksiyonu pürüzsüz birleştirmek :: DER s.8, 15. soru
$f(x)=\begin{cases}x^2,&x\le2\\ax+b,&x>2\end{cases}$, $x=2$’de türevlenebilir olsun.
== Önce süreklilik
$4=2a+b$
== Sonra eğimler
Soldan $2x=4$, sağdan $a$. $a=4$.
== Bitir
$b=4-8=-4$. İki bilinmeyen, iki şart: aynı **yükseklik** ve aynı **eğim**.
:::

:::alternatif
Arabayla $f$ grafiğinin üzerinden gidiyorsun. **Sürekli** yol: kopukluk yok, uçmazsın. **Türevlenebilir** yol: direksiyonu aniden kırman gereken köşe de yok. Köşeli yol (|x|) geçilebilir ama pürüzsüz değildir. Kopuk yol ise zaten pürüzsüz olamaz: “türevlenebilir ⇒ sürekli”.

Zor bir örnek: $f(x)=x\cos\frac1x$, $f(0)=0$. $x=0$’da süreklidir (sıkıştırma). Türev? $\frac{h\cos(1/h)-0}h=\cos\frac1h$; $h\to0$ iken salınır, limit yok. Sürekli ama türevlenemez (M25 Q4(b)). Oysa $x^2\cos\frac1x$ için oran $h\cos\frac1h\to0$: türev var ve 0.
:::
%% alistirma
?? expr 1
$f(x)=5x-7$ için $f'(x)$ nedir?
ans: 5
v: 5
bad: 5x :: Doğrunun eğimi her yerde aynıdır: 5.
bad: -2 :: Bu $f(1)$.
hint: Bir doğrunun her noktadaki eğimi nedir?
sol: $\frac{5(x+h)-7-5x+7}h=\frac{5h}h=5$
?? expr 2
Tanımı kullanarak $f(x)=x^2-3x$ için $f'(x)$’i bul.
ans: 2x-3
v: diff(x**2-3*x,x)
bad: 2x :: $-3x$ teriminin eğimi $-3$.
hint: Pay $2xh+h^2-3h$ olmalı.
sol: $\frac{2xh+h^2-3h}h$ ;; $=2x+h-3$ ;; $\to2x-3$
?? mc 1
$f(x)=|x|$ için $x=0$’da hangisi doğrudur?
- Hem sürekli hem türevlenebilir :: Soldan türev $-1$, sağdan $1$.
+ Sürekli ama türevlenemez
- Süreksiz ama türevlenebilir :: Bu imkânsızdır.
- Süreksiz ve türevlenemez :: $\lim|x|=0=f(0)$: süreklidir.
v: True
hint: Grafik kopuyor mu? Köşe var mı?
sol: Kopukluk yok: sürekli ;; Köşe var: türev yok
src: M25 s.2, T10
?? num 2
$f(x)=\begin{cases}x^2,&x\le1\\ax+b,&x>1\end{cases}$, $x=1$’de türevlenebilir ise $b$ kaçtır?
ans: -1
v: 1-2
bad: 2 :: Bu $a$’nın değeri.
hint: Eğimleri eşitle ($a=2$), sonra yükseklikleri.
sol: Eğim: $2\cdot1=a\Rightarrow a=2$ ;; Yükseklik: $1=a+b$ ;; $b=-1$
?? num 2
$f(x)=|x+3|+|x|$ kaç noktada türevlenemez?
ans: 2
v: 2
bad: 1 :: İki mutlak değerin köşesi farklı yerde.
bad: 0 :: Mutlak değer içi sıfırlandığında köşe oluşur.
hint: Her mutlak değerin içi nerede sıfır?
sol: Köşeler $x=-3$ ve $x=0$ ;; Eğimler: $-2\to0$ ve $0\to2$ ;; İki nokta
src: DER s.17, 13. soru
?? num 3
$f(x)=\begin{cases}x^2\sin\frac1x,&x\ne0\\0,&x=0\end{cases}$ için $f'(0)$ kaçtır? (Yoksa “yok”.)
ans: 0
v: limit(x*sin(1/x),x,0)
bad: yok :: Fark oranı $h\sin\frac1h$; çarpan $h$ onu sıkıştırıyor.
hint: $\frac{f(h)-f(0)}h$’yi sadeleştir, sonra sıkıştır.
sol: $\frac{h^2\sin(1/h)}h=h\sin\frac1h$ ;; $|h\sin\frac1h|\le|h|\to0$ ;; $f'(0)=0$
src: TH s.3, 58. soru
%% kontrol
?? mc 1
$f$, $x=a$’da türevlenebilirse hangisi kesindir?
+ $f$, $x=a$’da süreklidir
- $f'(a)=0$ :: Yalnız yatay teğetlerde.
- $f$ artandır :: Eğim negatif de olabilir.
- $f(a)=0$ :: İlgisi yok.
v: True
hint: Teorem ne diyordu?
sol: Türevlenebilir ⇒ sürekli.
?? mc 2
$f$’nin grafiği $x=2$’de yerel tepe yapıyor ve pürüzsüz. $f'$ grafiği $x=2$’de ne yapar?
- Tepe yapar :: $f'$ yüksekliği değil eğimi gösterir.
+ $x$ eksenini yukarıdan aşağı keser
- $x$ eksenini aşağıdan yukarı keser :: Bu çukurda olur.
- Tanımsızdır :: Pürüzsüz tepede eğim 0’dır.
v: True
hint: Tepeden önce eğim +, sonra −.
sol: Önce $f'>0$, tepede $0$, sonra $f'<0$ ;; Yukarıdan aşağı kesiş
?? num 2
$f(x)=\sqrt{x+1}$ için $f'(8)$ kaçtır?
ans: 1/6
v: diff(sqrt(x+1),x).subs(x,8)
bad: 1/3 :: Paydada $2\sqrt{x+1}$ var; 2’yi unuttun.
hint: $\frac{1}{2\sqrt{x+1}}$
sol: Eşlenikle $f'(x)=\frac1{2\sqrt{x+1}}$ ;; $\frac1{2\cdot3}=\frac16$
src: TH s.1, 18. soru
