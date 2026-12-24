---
id: ustel-fonksiyonlar
unit: 1
order: 4
title: Üstel Fonksiyonlar
en: Exponential Functions
sec: 1.5
week: 2
summary: Değişken üsse çıkınca ne olur? Üstel büyüme, sönüm, $e$ sayısı ve yatay asimptot.
goals: $a^x$ grafiğini tabana göre çizmek; Üs kurallarıyla sadeleştirmek; Üstel denklem çözmek
hard: $e^{2x}$ içeren denklemlerde $u=e^x$ yazıp ikinci dereceden denkleme dönüştürmek.
src: F4 s.1-7 | grafikler, çift fonksiyonlar, denklemler; SP1 s.8 | önerilen alıştırmalar (1.5); GUIDE s.2 | terimler
missing: Ders planında “exponential functions (Sec.1.3)” yazıyor. Eldeki ders kitabı sayfalarında konu **1.5** numaralı; siteye 1.5 olarak yazıldı.
---
## Toplayarak değil çarparak büyümek

$x^2$’de taban değişir, üs sabittir. **Üstel fonksiyonda (exponential function)** ise tam tersi: $f(x)=a^x$, taban sabit ($a>0$, $a\ne1$), üs değişken.

Fark şurada: $x$ bir arttığında doğrusal fonksiyon aynı miktarı **ekler**, üstel fonksiyon aynı sayıyla **çarpar**: $a^{x+1}=a\cdot a^x$. Her saat ikiye katlanan bir bakteri kültürü $2^x$’tir; 10 saatte 1024, 20 saatte bir milyonu geçer.

- $a>1$: **büyüme (growth)**, soldan sağa yükselir.
- $0<a<1$: **sönüm (decay)**, soldan sağa iner. Örneğin $\left(\frac13\right)^x=3^{-x}$, yani $3^x$’in $y$ eksenine göre yansıması.
- Hepsi $(0,1)$’den geçer, çünkü $a^0=1$.
- Değer asla $0$ veya negatif olmaz: görüntü kümesi $(0,\infty)$. $x$ ekseni ($y=0$) **yatay asimptottur**.

@@ us-log {"mode":"exp"}

## $e$ sayısı neden özel?

$a^x$ eğrilerinin hepsi $(0,1)$’den geçer ama farklı diklikte. $2^x$ orada yaklaşık $0{,}69$, $3^x$ yaklaşık $1{,}10$ eğimle geçer. İkisinin arasında öyle bir taban vardır ki eğim **tam 1** olur: $e\approx2{,}718$. Bu yüzden $e^x$’in türevi kendisidir. Kanıtını 3. ünitede göreceğiz; şimdilik yukarıdaki araçta tabanı $e$’ye getirip eğimi izle.

## Üs kuralları

$$a^x a^y=a^{x+y},\quad \frac{a^x}{a^y}=a^{x-y},\quad (a^x)^y=a^{xy},\quad (ab)^x=a^xb^x$$
Hepsi “üs, kaç kez çarptığını sayar” fikrinden gelir: $a^3\cdot a^2=(aaa)(aa)=a^5$. $a^{-x}=\frac1{a^x}$ olması da $a^x\cdot a^{-x}=a^0=1$ şartının zorunlu sonucudur.

## Grafiği kaydırmak

$y=2^x+1$: grafik 1 yukarı çıkar, **yatay asimptot da** $y=1$’e çıkar. $y=-2^{-x}$: önce $y$ eksenine, sonra $x$ eksenine göre yansıma.

:::ornek Öteleme, asimptot, kesişim :: F4 s.1-2
$y=2+e^{-x}$ için yatay asimptotu ve $y$ eksenini kestiği noktayı bul.
== Temel grafik
$e^{-x}$, $e^x$’in $y$ eksenine göre yansımasıdır: soldan sağa iner, sağda $0$’a yaklaşır.
== Ötele
$+2$ her şeyi 2 yukarı taşır. Sağda artık $0$’a değil $2$’ye yaklaşır: yatay asimptot $y=2$.
== $x=0$ koy
$y=2+e^0=3$. Nokta: $(0,3)$. “$e^0=0$” dersen 2 bulursun; dikkat, $e^0=1$.
:::

:::ornek Gizli ikinci derece denklem
$e^{2x}-3e^x+2=0$ denklemini çöz.
== Fark et
$e^{2x}=(e^x)^2$. Yani $u=e^x$ dersek denklem tanıdık: $u^2-3u+2=0$.
== Çöz
$(u-1)(u-2)=0\Rightarrow u=1$ veya $u=2$.
== Geri dön
$e^x=1\Rightarrow x=0$. $\ e^x=2\Rightarrow x=\ln2$. İki kök de pozitif olduğu için ikisi de geçerli. $u$ negatif çıksaydı atardık, çünkü $e^x>0$.
:::

:::uyari
$2^x\cdot2^x=2^{2x}=4^x$’tir, $4^{2x}$ değildir. $2^x+2^x$ ise $2\cdot2^x=2^{x+1}$’dir. Üs kuralları yalnızca **çarpmada** çalışır, toplamada değil.
:::

:::alternatif
Bir kâğıdı ikiye katladığını düşün. Her katlamada kalınlık **iki katına** çıkar: $0{,}1\cdot2^x$ mm. 10 katlamada 10 cm, 27 katlamada 13 km. Doğrusal büyüme merdiven çıkmak, üstel büyüme her adımda merdivenin boyunu ikiye katlamaktır.

Sönüm de aynı oyunun tersidir: her saat yarısı atılan bir ilaç $\left(\frac12\right)^x$ gibi azalır. Hep yarısı kaldığından hiçbir zaman tam sıfır olmaz; yatay asimptotun anlamı budur.
:::
%% alistirma
?? num 1
$y=2^x+1$ grafiği $y$ eksenini hangi $y$ değerinde keser?
ans: 2
v: 2**0+1
bad: 1 :: $2^0=1$; sonra 1 daha eklenir.
bad: 3 :: $x=0$ koymalısın, $x=1$ değil.
hint: $x=0$ koy. $2^0$ kaçtır?
sol: $y=2^0+1$ ;; $=1+1=2$
src: F4 s.2
?? num 1
$y=-1+e^x$ grafiğinin yatay asimptotu $y=\;?$
ans: -1
v: limit(-1+exp(x),x,-oo)
bad: 0 :: $e^x$’in asimptotu $0$; grafik 1 aşağı kaydı.
hint: $x\to-\infty$ iken $e^x$ neye yaklaşır?
sol: $x\to-\infty$ iken $e^x\to0$ ;; $y\to-1$
src: F4 s.2
?? num 2
$9^{x}=27$ ise $x$ kaçtır?
ans: 3/2
v: log(27)/log(9)
bad: 3 :: $9^3=729$. $27=3^3$ ama taban $9=3^2$.
hint: İki tarafı da 3’ün kuvveti olarak yaz.
sol: $9^x=3^{2x}$, $27=3^3$ ;; $2x=3$ ;; $x=\frac32$
?? mc 2
Hangi fonksiyon **çifttir**?
- $e^{x}$ :: $e^{-x}\ne e^x$.
- $e^{-x}$ :: $x\to-x$ yapınca $e^x$ olur.
+ $e^{x}+e^{-x}$
- $e^x-e^{-x}$ :: $x\to-x$ yapınca işaret değişir; bu tektir.
v: simplify((exp(-x)+exp(x))-(exp(x)+exp(-x)))==0
hint: $x$ yerine $-x$ yaz; ifade aynı kalıyor mu?
sol: $g(-x)=e^{-x}+e^{x}$ ;; $=g(x)$ ;; Çift
src: F4 s.2
?? mc 2
$\dfrac{(2^x)^3\cdot 4^{x}}{2^{x}}$ hangisine eşittir?
+ $2^{4x}$
- $2^{6x}$ :: Paydadaki $2^x$ üssü azaltır, artırmaz.
- $2^{x^3+x}$ :: $(2^x)^3=2^{3x}$; üs çarpılır, kuvveti alınmaz.
- $4^{4x}$ :: Hepsini aynı tabana (2) indir.
v: simplify((2**(3*x)*2**(2*x))/2**x-2**(4*x))==0
hint: $4^x=2^{2x}$ yaz ve üsleri topla/çıkar.
sol: $(2^x)^3=2^{3x}$, $4^x=2^{2x}$ ;; $3x+2x-x=4x$ ;; $2^{4x}$
?? num 3
$e^{2x}+e^x-6=0$ denkleminin gerçek çözümü nedir?
ans: ln(2)
v: log(2)
bad: 2 :: $u=2$ buldun ama $u=e^x$; $x=\ln2$.
bad: ln(3) :: $u=-3$ kökü atılır; $\ln3$ buradan gelmez.
hint: $u=e^x$ yaz. $u$ negatif olabilir mi?
sol: $u^2+u-6=(u+3)(u-2)=0$ ;; $u=-3$ olamaz, $e^x>0$ ;; $e^x=2\Rightarrow x=\ln2$
%% kontrol
?? mc 1
$y=\left(\frac14\right)^x$ için hangisi doğrudur?
- Artandır, $(0,1)$’den geçer :: Taban 1’den küçük: her adımda dörtte birine iner.
+ Azalandır, $(0,1)$’den geçer
- Azalandır, $(0,0)$’dan geçer :: $\left(\frac14\right)^0=1$.
- $x$ eksenini $x=1$’de keser :: Üstel fonksiyon ekseni hiç kesmez.
v: Rational(1,4)**1<Rational(1,4)**0
hint: $x=0$ ve $x=1$ değerlerini hesapla.
sol: $x=0$: 1; $x=1$: $\frac14$ ;; Azalıyor ve $(0,1)$’den geçiyor.
src: F4 s.1
?? num 2
$2^{x^2-3x}=\dfrac14$ denkleminin **büyük** kökü kaçtır?
ans: 2
v: max(solve(x**2-3*x+2,x))
bad: 1 :: Bu küçük kök.
hint: $\frac14=2^{-2}$.
sol: $x^2-3x=-2$ ;; $x^2-3x+2=(x-1)(x-2)=0$ ;; Büyük kök 2
?? mc 2
$y=-1-3e^x$ fonksiyonunun görüntü kümesi nedir?
- $(-\infty,0)$ :: Asimptot $-1$’e kaydı.
+ $(-\infty,-1)$
- $(-1,\infty)$ :: $-3$ çarpanı grafiği aşağı çevirir.
- $(-\infty,-1]$ :: $e^x$ hiçbir zaman $0$ olmaz, $-1$’e ulaşılmaz.
v: limit(-1-3*exp(x),x,-oo)==-1 and limit(-1-3*exp(x),x,oo)==-oo
hint: $e^x$ değerleri $(0,\infty)$. Önce $-3$ ile çarp, sonra 1 çıkar.
sol: $e^x\in(0,\infty)$ ;; $-3e^x\in(-\infty,0)$ ;; $-1-3e^x\in(-\infty,-1)$
src: F4 s.1
