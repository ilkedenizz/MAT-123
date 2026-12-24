---
id: fonksiyon-ve-grafik
unit: 1
order: 1
title: Fonksiyon ve Grafiği
en: Functions and Their Graphs
sec: 1.1
week: 1
summary: Fonksiyon nedir, tanım kümesi (domain) ve görüntü kümesi (range) nasıl bulunur, grafik ne anlatır?
goals: Bir bağıntının fonksiyon olup olmadığını düşey doğru testiyle söylemek; Tanım ve görüntü kümesi bulmak; Parçalı fonksiyonlarda doğru parçayı seçmek; Çift ve tek fonksiyonu ayırt etmek
hard: Kök ve kesir aynı anda varsa tanım kümesini **işaret tablosu** ile bulmak. 2026-27 vizesinin ilk sorusu tam olarak buydu.
src: F1 s.1-9 | değer bulma, fark oranı, tanım-görüntü kümesi, eşit fonksiyonlar, parçalı fonksiyon; SP1 s.1-2 | önerilen alıştırmalar (1.1); GUIDE s.2, 8, 9 | terimler ve aralık gösterimi; M25 s.2 | T1, T2; M26 s.1 | Q1
---
## Fonksiyon bir makinedir

Bir otomat düşün: bir tuşa basarsın, bir ürün düşer. Aynı tuşa bastığında bazen çikolata, bazen su düşseydi makineye “bozuk” derdin. **Fonksiyon (function)** tam olarak bozuk olmayan makinedir: her girdiye (**input**) **tek bir** çıktı (**output**) verir.

$f(x)=x^2+1$ yazınca söylediğimiz şudur: “Bana $x$ ver, karesini alıp 1 ekleyeyim.” Yani $f(3)=3^2+1=10$. Buradaki $f$ makinenin adı, $x$ içeri attığın sayı, $f(x)$ dışarı çıkan sayıdır.

:::uyari
$f(x)$ “$f$ çarpı $x$” **değildir**. Ayrıca $f(x+h)$, $f(x)+h$ de değildir: $x$ gördüğün her yere parantez içinde $(x+h)$ yazman gerekir. $f(x)=x^2$ ise $f(x+h)=(x+h)^2=x^2+2xh+h^2$.
:::

## Tanım kümesi: makineye ne atabilirim?

**Tanım kümesi (domain)** makinenin kabul ettiği girdilerdir. Bu derste yalnızca gerçek sayılarla çalışıyoruz, dolayısıyla üç yasak var:

| Yasak | Koşul | Örnek |
|---|---|---|
| Sıfıra bölmek | payda $\neq 0$ | $\dfrac{1}{x-2}\Rightarrow x\ne 2$ |
| Negatifin çift kökü | içi $\ge 0$ | $\sqrt{x-1}\Rightarrow x\ge 1$ |
| Sıfır ya da negatifin logaritması | içi $>0$ | $\ln(x-3)\Rightarrow x>3$ |

Küpkök gibi **tek** kökler yasaklı değildir: $\sqrt[3]{-8}=-2$.

**Görüntü kümesi (range)** ise makineden gerçekten çıkabilen değerlerdir. $f(x)=x^2$ her sayıyı kabul eder ama negatif sonuç veremez; bu yüzden tanım kümesi $\mathbb R$, görüntü kümesi $[0,\infty)$ olur.

## Grafik: bütün girdi–çıktı çiftlerinin resmi

$x$ yatayda girdi, $y=f(x)$ düşeyde çıktıdır. Her $x$ için tek çıktı olduğundan, çizilen **hiçbir düşey doğru grafiği iki kez kesemez**. Buna **düşey doğru testi (vertical line test)** denir. $y^2=x$ bu testten kalır: $x=4$ için hem $y=2$ hem $y=-2$ olur.

@@ fonksiyon-gezgini {"f":"sqrt((x-1)/(x+2))"}

## Parçalı fonksiyonlar

**Parçalı tanımlı fonksiyon (piecewise-defined function)** girdinin nerede olduğuna göre farklı kural kullanır. Önce koşula bak, sonra hesap yap:
$$f(x)=\begin{cases}-2x+4,& x\le 1\\ x+1,& x>1\end{cases}$$
$f(1)$ için $1\le 1$ doğru olduğundan **ilk** satır geçerlidir: $f(1)=2$. İkinci satıra bakıp $2$ bulman burada şanstır; başka soruda farklı çıkar.

Mutlak değer de gizli bir parçalı fonksiyondur: $|x|=x$ ($x\ge 0$) ve $|x|=-x$ ($x<0$). Buradaki $-x$ negatif bir sayı değildir; $x=-5$ için $-x=5$ eder.

## Çift ve tek fonksiyon (even / odd)

- **Çift:** $f(-x)=f(x)$. Grafik $y$ eksenine göre simetriktir ($x^2$, $\cos x$, $|x|$).
- **Tek:** $f(-x)=-f(x)$. Grafik başlangıç noktasına göre simetriktir ($x^3$, $\sin x$).

Adlar kuvvetlerden gelir: $x^2,x^4$ çift, $x,x^3$ tek davranır. Çoğu fonksiyon ikisi de değildir. Bu bilgi integralde büyük işine yarayacak: tek fonksiyonun $[-a,a]$ integrali sıfırdır.

:::ornek Kök içinde kesir :: M26 s.1, Q1
$f(x)=\sqrt{\dfrac{x-1}{x+2}}$ fonksiyonunun tanım kümesini bul.
== Yasakları yaz
Kökün içi negatif olamaz ve payda sıfır olamaz:
$$\frac{x-1}{x+2}\ge 0,\qquad x\ne -2$$
== Neden iki tarafı $x+2$ ile çarpmıyoruz?
Çünkü $x+2$ negatifse eşitsizlik yön değiştirir; işaretini bilmiyoruz. Bunun yerine işaretin değişebileceği noktaları buluruz: pay $x=1$’de, payda $x=-2$’de sıfırdır.
== İşaret tablosu
| Aralık | $x-1$ | $x+2$ | kesir |
|---|---|---|---|
| $(-\infty,-2)$ | $-$ | $-$ | $+$ |
| $(-2,1)$ | $-$ | $+$ | $-$ |
| $(1,\infty)$ | $+$ | $+$ | $+$ |
== Uçlara karar ver
$x=1$’de kesir $0$ olur, $\sqrt0$ serbesttir: dahil. $x=-2$’de payda sıfırdır: hariç.
$$D_f=(-\infty,-2)\cup[1,\infty)$$
:::

:::ornek Fark oranı (difference quotient) :: F1 s.2, 5. soru
$f(x)=5x^2$ için $\dfrac{f(x+h)-f(x)}{h}$ ifadesini sadeleştir ($h\neq0$).
== $f(x+h)$’yi yaz
$x$ yerine tümüyle $(x+h)$: $f(x+h)=5(x+h)^2=5x^2+10xh+5h^2$.
== Farkı al
$f(x+h)-f(x)=10xh+5h^2$. Dikkat et: $h$ içermeyen terimlerin **hepsi** gitti. Gitmiyorsa bir yerde hata vardır.
== $h$’ye böl
$$\frac{10xh+5h^2}{h}=10x+5h$$
Bu oran, grafikteki iki noktayı birleştiren doğrunun eğimidir. 3. ünitede $h\to0$ yapınca **türev** olacak.
:::

:::alternatif
Fonksiyonu bir **sınıf yoklaması** gibi düşün. Her öğrencinin (girdi) tek bir numarası (çıktı) olmalı. İki öğrencinin aynı notu alması sorun değildir ($(-2)^2=2^2$), ama bir öğrencinin aynı anda iki farklı numarası olamaz.

Tanım kümesi için de kendine tek bir soru sor: “Hangi sayıyı atarsam hesap makinem *Error* verir?” $\dfrac{4x+7}{x^2+5x+6}$ için payda $(x+2)(x+3)$ olduğundan yalnızca $-2$ ve $-3$ hata verir; geri kalan herkes içeri girebilir: $\mathbb R\setminus\{-3,-2\}$. (2025-26 vizesi, T2)
:::
%% alistirma
?? num 1
$f(x)=3x^2+5x-2$ ise $f(-2)$ kaçtır?
ans: 0
v: 3*(-2)**2+5*(-2)-2
bad: -24 :: $(-2)^2=4$ yerine $-4$ almışsın; kare negatifi yok eder.
bad: 20 :: $5\cdot(-2)$ terimini pozitif almışsın; $-10$ olmalı.
hint: Her $x$ yerine parantezle $(-2)$ yaz.
sol: $f(-2)=3(-2)^2+5(-2)-2$ ;; $=3\cdot4-10-2$ ;; $=12-12=0$
src: F1 s.1
?? mc 1
Hangisi $y$’yi $x$’in fonksiyonu olarak **tanımlamaz**?
+ $y^2=x$
- $y=x^2+1$ :: Her $x$ için tek $y$ vardır; aynı $y$’nin iki $x$’ten gelmesi sorun değildir.
- $y=|2x|$ :: Mutlak değer tek bir sayı üretir, bu bir fonksiyondur.
- $y=x+3$ :: Bir doğru (düşey değilse) her $x$’e tek $y$ verir.
v: len(solve(y**2-4,y))==2
hint: Hangisinde tek bir $x$ iki farklı $y$ verebilir? $x=4$ dene.
sol: $x=4$ için $y^2=4$ olur. ;; Buradan hem $y=2$ hem $y=-2$ çıkar. ;; Bir girdiye iki çıktı düştüğü için fonksiyon değildir (düşey doğru testi).
src: M25 s.2, T1
?? mc 2
$f(x)=\sqrt{x^2-4}$ fonksiyonunun tanım kümesi nedir?
- $[2,\infty)$ :: $x=-3$ dene: $9-4=5\ge0$. Negatif tarafı unuttun.
- $[-2,2]$ :: Bu aralıkta $x^2-4$ negatiftir; eşitsizliği ters çevirmişsin.
+ $(-\infty,-2]\cup[2,\infty)$
- $(-\infty,-2)\cup(2,\infty)$ :: $x=\pm2$’de içerisi $0$ olur ve $\sqrt0=0$ tanımlıdır; uçlar dahil.
v: solveset(x**2-4>=0,x,S.Reals)==Union(Interval(-oo,-2),Interval(2,oo))
hint: Kökün içi $\ge0$ olmalı. $x^2\ge4$ hangi sayılar için doğrudur? Negatifleri de dene.
sol: $x^2-4\ge0$ ;; $(x-2)(x+2)\ge0$; işaret $-2$ ve $2$’de değişir. ;; Dış bölgelerde pozitif: $(-\infty,-2]\cup[2,\infty)$
src: F1 s.4
?? num 2
$f(x)=\begin{cases}\sqrt{3-x},&x<0\\ \sqrt{3+x},&x\ge0\end{cases}$ ise $f(-33)$ kaçtır?
ans: 6
v: sqrt(3+33)
bad: sqrt(30) :: $3-(-33)$ işleminde eksiler artı olur: $36$.
hint: $-33<0$ olduğu için hangi satır geçerli? Sonra $3-(-33)$’ü dikkatle hesapla.
sol: $-33<0$, ilk satır: $\sqrt{3-x}$ ;; $\sqrt{3-(-33)}=\sqrt{36}$ ;; $=6$
src: F1 s.1-2
?? mc 2
$f(x)=|x+2|+|x-2|$ fonksiyonu $-2<x<2$ için neye eşittir?
- $2x$ :: Bu $x\ge2$ bölgesinin sonucudur; orada iki ifade de pozitiftir.
+ $4$
- $-2x$ :: Bu $x\le-2$ bölgesinin sonucudur.
- $0$ :: $|x-2|$ bu aralıkta $-(x-2)=2-x$ olur; $+$ ile toplarsan $4$ kalır.
v: simplify((x+2)-(x-2))==4
hint: Bu aralıkta $x+2$ pozitif, $x-2$ negatiftir. Mutlak değerleri buna göre aç.
sol: $|x+2|=x+2$ ;; $|x-2|=-(x-2)=2-x$ ;; Toplam: $x+2+2-x=4$
src: F1 s.3
?? expr 2
$f(x)=\dfrac1x$ için $\dfrac{f(x+h)-f(x)}{h}$ oranını $h=1$ iken sadeleştirilmiş olarak yaz.
ans: -1/(x(x+1))
v: simplify((1/(x+1)-1/x)/1)
bad: 1/(x(x+1)) :: İşaret hatası: $x-(x+1)=-1$ olur.
hint: Önce $\frac1{x+1}-\frac1x$ farkında payda eşitle.
sol: $\dfrac1{x+1}-\dfrac1x=\dfrac{x-(x+1)}{x(x+1)}$ ;; Pay $-1$ olur. ;; $h=1$’e bölmek değiştirmez: $-\dfrac{1}{x(x+1)}$ (genel hali: $-\frac1{x(x+h)}$)
src: F1 s.2
?? mc 3
$f(x)=2+\dfrac{x^2}{x^2+2}$ fonksiyonunun görüntü kümesi nedir?
- $[2,3]$ :: $\frac{x^2}{x^2+2}=1$ olması için $0=2$ gerekirdi; 3 değerine yaklaşır ama ulaşmaz.
+ $[2,3)$
- $(2,3)$ :: $x=0$’da kesir $0$ olur, yani $f(0)=2$ alınır.
- $\mathbb R$ :: Kesrin payı paydadan küçüktür ve negatif değildir; değer sınırlıdır.
v: f_range(2+x**2/(x**2+2))==Interval.Ropen(2,3)
hint: $\frac{x^2}{x^2+2}$ en küçük kaç olabilir? 1’e eşit olabilir mi?
sol: $x^2\ge0$ olduğundan kesir $\ge0$; $x=0$’da tam $0$. ;; Pay paydadan 2 eksik olduğundan kesir $<1$, ama $x$ büyüdükçe 1’e yaklaşır. ;; Kesir $[0,1)$ içinde, dolayısıyla $f$ değerleri $[2,3)$ içinde.
src: F1 s.5
%% kontrol
?? mc 1
$f(x)=\dfrac{x+1}{x^3-9x}$ fonksiyonunun tanım kümesi hangisidir?
- $\mathbb R\setminus\{3\}$ :: $x^3-9x=x(x-3)(x+3)$: üç kök var.
- $\mathbb R\setminus\{-3,3\}$ :: Ortak çarpan $x$’i unuttun; $x=0$ da paydayı sıfırlar.
+ $\mathbb R\setminus\{-3,0,3\}$
- $\mathbb R\setminus\{-1\}$ :: $x=-1$ payı sıfırlar; bu serbesttir, yasak olan paydadır.
v: set(solve(x**3-9*x,x))=={-3,0,3}
hint: Paydayı çarpanlarına ayır; önce $x$ parantezine al.
sol: $x^3-9x=x(x^2-9)$ ;; $=x(x-3)(x+3)$ ;; Yasaklılar: $0,3,-3$
src: F1 s.4
?? mc 2
$f(x)=x^3+x$ fonksiyonu için hangisi doğrudur?
- Çifttir :: $f(-x)=-x^3-x$; bu $f(x)$ değil, $-f(x)$’tir.
+ Tektir
- Hem çift hem tektir :: Bunu yalnızca $f(x)=0$ sağlar.
- Ne çift ne tektir :: Bütün terimler tek kuvvetli olduğunda fonksiyon tektir.
v: simplify((-x)**3+(-x)+(x**3+x))==0
hint: $f(-x)$’i hesapla ve $f(x)$ ile karşılaştır.
sol: $f(-x)=(-x)^3+(-x)=-x^3-x$ ;; $=-(x^3+x)=-f(x)$ ;; Tek fonksiyon.
?? mc 2
Hangi çift **aynı** fonksiyondur?
- $x$ ve $(\sqrt x)^2$ :: İkincisi yalnızca $x\ge0$ için tanımlıdır.
- $\dfrac xx$ ve $1$ :: Birincisi $x=0$’da tanımsızdır.
+ $\dfrac{x}{|x|}$ ve $\dfrac{|x|}{x}$
- $\dfrac{3x^2+2x}{x}$ ve $3x+2$ :: Birincisi $x=0$’da tanımsızdır.
v: all((k/abs(k))==(abs(k)/k) for k in (-3,-1,2,5))
hint: Aynı fonksiyon olmak için hem kural hem tanım kümesi aynı olmalı.
sol: İkisinin de tanım kümesi $\mathbb R\setminus\{0\}$. ;; $x>0$ için ikisi de $1$, $x<0$ için ikisi de $-1$. ;; Kural ve tanım kümesi aynı, fonksiyonlar eşittir.
src: F1 s.3-4
