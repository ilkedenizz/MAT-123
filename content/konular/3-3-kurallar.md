---
id: turev-kurallari
unit: 3
order: 3
title: Türev Kuralları
en: Differentiation Rules
sec: 3.3
week: 5
summary: Her seferinde limit almamak için: kuvvet, toplam, çarpım ve bölüm kuralları, ve bunların nereden geldiği.
goals: Kuvvet kuralını her üs için kullanmak; Çarpım ve bölüm kuralını hatasız uygulamak; Yüksek mertebeden türev almak
hard: Çarpımın türevi türevlerin çarpımı **değildir**.
src: DER s.12-20 | Derivative-2: kurallar, teğet problemleri, ikinci türev; TH s.4-5 | önerilen alıştırmalar (3.3); M25 s.2 | T8; M24 s.4 | Q6(c)
---
## Kuvvet kuralı (Power Rule)

$$\frac d{dx}x^n=nx^{n-1}$$

:::neden Üs neden aşağı iniyor?
$(x+h)^n$’i aç: $n$ tane parantez var. $h$’yi bunların yalnız birinden, $x$’i diğerlerinden seçersen $x^{n-1}h$ gelir ve bunu $n$ farklı şekilde yaparsın:
$$(x+h)^n=x^n+n\,x^{n-1}h+(\text{en az }h^2\text{ içeren terimler})$$
$x^n$’i çıkar, $h$’ye böl: $nx^{n-1}+(\text{en az bir }h)$. $h\to0$’da yalnız $nx^{n-1}$ kalır.
:::

Kural kesirli ve negatif üslerde de geçerlidir. Bu yüzden önce **üs biçiminde yaz**: $\sqrt x=x^{1/2}$, $\frac1{x^3}=x^{-3}$. Sabitin türevi 0’dır (yatay doğru), sabit çarpan dışarıda bekler, toplam terim terim türetilir.

:::ornek Üs biçimine çevir
$y=\dfrac{4}{x^2}+6\sqrt x-7$
== Yeniden yaz
$y=4x^{-2}+6x^{1/2}-7$
== Terim terim
$y'=-8x^{-3}+3x^{-1/2}-0$
== Geri çevir
$y'=-\dfrac8{x^3}+\dfrac3{\sqrt x}$. Üs $-2$’den $-3$’e **indi**, $-1$’e değil: $-2-1=-3$.
:::

## Çarpım kuralı (Product Rule)

$$(uv)'=u'v+uv'$$
Kenarları $u$ ve $v$ olan dikdörtgenin alanı $uv$’dir. İki kenar da biraz uzarsa eklenen alan: üstte ince şerit $u\,\Delta v$, yanda ince şerit $v\,\Delta u$, köşede minicik $\Delta u\,\Delta v$. Köşe iki küçüğün çarpımı olduğundan limitte yok olur; geriye **iki şerit** kalır.

@@ carpim-kurali

## Bölüm kuralı (Quotient Rule)

$$\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$
Ezber değil, çarpım kuralının sonucu: $q=\frac uv$ ise $u=qv$, $u'=q'v+qv'$. $q'$’yi çek: $q'=\frac{u'-\frac uv v'}{v}=\frac{u'v-uv'}{v^2}$. Paydaki sıra önemlidir: **üstün türevi önce**.

:::ornek Bölüm kuralı :: M25 s.2, T8
$f(x)=\dfrac x{x+1}$
== Parçalar
$u=x,\ u'=1$; $v=x+1,\ v'=1$
== Yerleştir
$\dfrac{1\cdot(x+1)-x\cdot1}{(x+1)^2}$
== Sadeleştir
$f'(x)=\dfrac1{(x+1)^2}$. Paydayı açma; işaret tablosu yaparken kare hali işe yarar.
:::

## Yüksek mertebeden türevler

Türevin türevi **ikinci türevdir (second derivative)**: $f''(x)=\frac{d^2y}{dx^2}$. Konumun birinci türevi hız, ikincisi ivmedir.

Aşağıdaki araca istediğin fonksiyonu yaz; hangi kuralın neden kullanıldığını adım adım gösterir.

@@ turev-adimlayici {"f":"x^2/(x+1)"}

:::uyari
$(x^2\cdot x^3)'$ için türevlerin çarpımı $2x\cdot3x^2=6x^3$ verir. Doğrusu $(x^5)'=5x^4$. Tek örnek, yanlış kuralı çürütmeye yeter.
:::

:::alternatif
Çarpım kuralını **maaşla** düşün: kazanç = saat ücreti × saat. Hem ücretin hem saatin artıyorsa kazancın iki nedenden artar: (ücret artışı × şimdiki saat) + (şimdiki ücret × saat artışı).

Bir örneği iki yolla yapıp kendini doğrula: $y=(x^2+1)(x-3)$. Çarpım kuralıyla $2x(x-3)+(x^2+1)=3x^2-6x+1$. Önce açarsan $x^3-3x^2+x-3$, türevi $3x^2-6x+1$. Aynı. Emin olamadığında bunu yap.
:::
%% alistirma
?? expr 1
$y=4x^3-5x^2+7$ türevi?
ans: 12x^2-10x
v: diff(4*x**3-5*x**2+7,x)
bad: 12x^2-10x+7 :: Sabitin türevi 0’dır.
hint: Her terimde üssü indir, bir azalt.
sol: $12x^2-10x+0$
?? expr 1
$f(x)=\dfrac1{x^3}$ türevi?
ans: -3/x^4
v: diff(x**-3,x)
bad: 1/(3x^2) :: Paydanın türevini alıp paydada bırakamazsın; $x^{-3}$ yaz.
bad: -3/x^2 :: $-3-1=-4$; üs azalır.
hint: $x^{-3}$ yaz.
sol: $f=x^{-3}$ ;; $f'=-3x^{-4}$ ;; $=-\frac3{x^4}$
?? num 2
$f(x)=x^{3/4}+x^{4/3}$ eğrisinin $x=1$’deki teğet eğimi kaçtır?
ans: 25/12
v: diff(x**Rational(3,4)+x**Rational(4,3),x).subs(x,1)
bad: 2 :: Bu $f(1)$; türevini almalısın.
hint: $1$’in her kuvveti 1’dir; yalnız katsayılar kalır.
sol: $f'=\frac34x^{-1/4}+\frac43x^{1/3}$ ;; $\frac34+\frac43$ ;; $=\frac{25}{12}$
src: M24 s.4, Q6(c)
?? expr 2
$y=(x^2+1)(x^3-2)$ türevi?
ans: 5x^4+3x^2-4x
v: diff((x**2+1)*(x**3-2),x)
bad: 6x^3 :: Türevlerin çarpımını aldın; kural $u'v+uv'$.
hint: $u'v+uv'$: $2x(x^3-2)+(x^2+1)3x^2$
sol: $2x(x^3-2)+3x^2(x^2+1)$ ;; $=2x^4-4x+3x^4+3x^2$ ;; $=5x^4+3x^2-4x$
?? expr 2
$y=\dfrac{x-1}{x^2+1}$ türevi?
ans: (1+2x-x^2)/(x^2+1)^2
v: diff((x-1)/(x**2+1),x)
bad: (x^2-2x-1)/(x^2+1)^2 :: Paydaki sırayı ters aldın: önce $u'v$.
bad: 1/(2x) :: Türevlerin oranı, oranın türevi değildir.
hint: $u'v-uv'=(x^2+1)-(x-1)(2x)$
sol: $\frac{1(x^2+1)-(x-1)2x}{(x^2+1)^2}$ ;; Pay: $x^2+1-2x^2+2x$ ;; $\frac{1+2x-x^2}{(x^2+1)^2}$
?? num 3
$y=ax^2+bx+c$ eğrisi $(1,2)$’den geçiyor ve başlangıç noktasında $y=x$ doğrusuna teğet. $a$ kaçtır?
ans: 1
v: 2-1
bad: 2 :: $a+b+c=2$; $b=1$, $c=0$’ı çıkar.
hint: Üç şart: $(0,0)$’dan geçer, orada eğimi 1, $(1,2)$’den geçer.
sol: $(0,0)$: $c=0$ ;; $y'(0)=b=1$ ;; $a+1+0=2\Rightarrow a=1$
src: DER s.14, 7. soru
%% kontrol
?? num 1
$f(x)=x^3-3x$ eğrisinin yatay teğetli noktalarından $x>0$ olanı?
ans: 1
v: max(solve(3*x**2-3,x))
bad: sqrt(3) :: Bu $f(x)=0$’ın kökü; $f'(x)=0$ çözmelisin.
hint: $f'(x)=0$
sol: $3x^2-3=0$ ;; $x=\pm1$
src: DER s.14, 5. soru
?? num 2
$u(1)=2,u'(1)=0,v(1)=5,v'(1)=-1$ ise $(uv)'(1)$ kaçtır?
ans: -2
v: 0*5+2*(-1)
bad: 0 :: $u'v'$ değil; $u'v+uv'$.
hint: Sayıları $u'v+uv'$ içine koy.
sol: $0\cdot5+2\cdot(-1)=-2$
src: TH s.4, 42(a)
?? expr 2
$f(x)=x^4-6x^2$ için $f''(x)$?
ans: 12x^2-12
v: diff(x**4-6*x**2,x,2)
bad: 4x^3-12x :: Bu birinci türev.
hint: İki kez türev al.
sol: $f'=4x^3-12x$ ;; $f''=12x^2-12$
