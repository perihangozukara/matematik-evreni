(function(){ 'use strict'; const r=String.raw;
SZ.derin('analiz',{
limit:{ n:[r`Bir ε-δ ispatını baştan sona oku`,r`İddia: $\lim_{x\to3}(2x+1)=7$. Sen bana bir $\varepsilon>0$ veriyorsun. Ben sonucun $7$ ye $\varepsilon$ kadar yaklaşmasını istiyorum:

$$|(2x+1)-7|=2|x-3|<\varepsilon\;\Leftrightarrow\;|x-3|<\frac\varepsilon2$$

Demek $\delta=\frac\varepsilon2$ seçerim. Hangi $\varepsilon$ yi verirsen ver, cevabım hazır. İspat budur.

Eğim $2$ olduğu için $\delta$ yarısı kadar. Eğri dikleştikçe daha küçük $\delta$ gerekir. Limit, “yaklaşır” sözcüğünü **pazarlığa** çevirir.`],
 o:[{s:r`$\lim_{x\to0}\frac{\sqrt{x+4}-2}x$`,c:[r`$\frac00$. Eşleniğiyle çarp: $\sqrt{x+4}+2$.`,r`Pay: $(x+4)-4=x$. $x$ ler sadeleşir: $\frac1{\sqrt{x+4}+2}$.`,r`$x=0$: $\frac14$.`]},
 {s:r`$\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)$`,c:[r`$\infty-\infty$ belirsizdir. Eşleniğiyle çarpıp böl: $\frac{6x}{\sqrt{x^2+6x}+x}$.`,r`Pay ve paydayı $x$ e böl: $\frac6{\sqrt{1+\frac6x}+1}$.`,r`$\frac6{1+1}=3$. Çünkü $\sqrt{x^2+6x}$, büyük $x$ te $x+3$ gibi davranır.`]}]},
turev:{ n:['Türevi varsa süreklidir, tersi doğru değil',r`$f'(a)$ varsa, $x\to a$ iken

$$f(x)-f(a)=\frac{f(x)-f(a)}{x-a}\cdot(x-a)\;\to\;f'(a)\cdot0=0$$

yani $f$ orada süreklidir. Tersi yanlış: $|x|$ sıfırda sürekli, ama soldan eğim $-1$, sağdan $1$. Köşede teğet yoktur.

$1872$’de Weierstrass herkesi şaşırttı: **her yerde sürekli, hiçbir yerde türevi olmayan** bir eğri yazdı. Ne kadar yakından bakarsan bak, hep zikzak.`],
 o:[{s:r`$y=x^2$ eğrisine $(3;9)$ noktasında çizilen teğet?`,c:[r`$y'=2x$, $x=3$ te eğim $6$.`,r`$y-9=6(x-3)$.`,r`$y=6x-9$.`]},
 {s:r`$f(x)=\frac1x$ in türevini tanımdan bul.`,c:[r`$\frac{\frac1{x+h}-\frac1x}h=\frac{x-(x+h)}{h\,x(x+h)}$.`,r`$h$ sadeleşir: $\frac{-1}{x(x+h)}$.`,r`$h\to0$: $f'(x)=-\frac1{x^2}$. Hep eksi: fonksiyon iki kolunda da azalır.`]}]},
kurallar:{ n:['Çarpım kuralı bir dikdörtgendir',r`Kenarları $u$ ve $v$ olan dikdörtgenin alanı $uv$. Kenarlar azıcık büyüsün: $\Delta u$ ve $\Delta v$. Alan üç parça kazanır:

$$\Delta(uv)=v\,\Delta u+u\,\Delta v+\Delta u\,\Delta v$$

$\Delta x$ e böl ve sıfıra gönder. Son parça iki küçüğün çarpımı olduğundan kaybolur: $(uv)'=u'v+uv'$.

$(uv)'=u'v'$ olsaydı? $x\cdot x$ ile dene: $1\cdot1=1$ çıkar, oysa doğrusu $2x$. Leibniz de $1675$ tarihli notlarında kendine bu soruyu sormuştu.`],
 o:[{s:r`$f(x)=x^2e^x$ in türevi?`,c:[r`$u=x^2$, $v=e^x$: $u'=2x$, $v'=e^x$.`,r`$2xe^x+x^2e^x$.`,r`$x(x+2)e^x$. Çarpan parantezi, kökleri görmeyi kolaylaştırır.`]},
 {s:r`$y=x^x$ in türevi ($x>0$)?`,c:[r`Hem taban hem üs değişiyor; kuvvet kuralı da üstel kural da olmaz. Logaritma al: $\ln y=x\ln x$.`,r`İki tarafın türevi: $\frac{y'}y=\ln x+1$.`,r`$y'=x^x(\ln x+1)$. En küçük değer $\ln x=-1$, yani $x=\frac1e$’de.`]}]},
ekstremum:{ n:['Fermat’nın gözlemi',r`$c$ noktasında bir tepe olsun. Biraz sağa git: $f(c+h)\le f(c)$, oran $\le0$. Biraz sola git: pay yine $\le0$ ama $h$ de negatif, oran $\ge0$.

$$f'(c)\le0\;\text{ve}\;f'(c)\ge0\;\Rightarrow\;f'(c)=0$$

Tersi doğru değil: $x^3$ ün sıfırda türevi $0$ ama orada tepe de çukur da yok. Ayrıca **uçlar** bu kurala uymaz; kapalı aralıkta en büyük değer kenarda da oturabilir. Adaylar: türevin sıfır olduğu, türevin olmadığı noktalar ve uçlar.`],
 o:[{s:r`$f(x)=x^3-3x$ in yerel maksimum ve minimumu?`,c:[r`$f'(x)=3x^2-3=0$: $x=\pm1$.`,r`$f''(x)=6x$: $-1$’de eksi (tepe), $1$’de artı (çukur).`,r`Maksimum $f(-1)=2$, minimum $f(1)=-2$.`]},
 {s:r`Hacmi sabit bir silindir konserve kutusu en az teneke ile yapılacak. Yükseklik ile yarıçap arasında ne ilişki olmalı?`,c:[r`$V=\pi r^2h$ sabit. Yüzey: $S=2\pi r^2+2\pi rh=2\pi r^2+\frac{2V}r$.`,r`$S'=4\pi r-\frac{2V}{r^2}=0$: $V=2\pi r^3$.`,r`$\pi r^2h=2\pi r^3$, yani $h=2r$. Yükseklik çapa eşit olmalı.`]}]},
integral:{ n:[r`$\int_0^1x^2dx$ i elle, tanımdan bulalım`,r`$[0;1]$ i $n$ parçaya böl, her dikdörtgenin boyu $\left(\frac in\right)^2$:

$$\sum_{i=1}^n\left(\frac in\right)^2\frac1n=\frac{1}{n^3}\cdot\frac{n(n+1)(2n+1)}6$$

$n\to\infty$ iken bu $\frac26=\frac13$ e gider. Demek $x^2$ nin altı tam **üçte bir**.

Ters türevle iki saniyede bulunan sonucu bir kez böyle görmek değerlidir: integral, ters türev **demek değildir**. İntegral bir toplamdır; ters türev onu hesaplamanın harika bir kısayolu.`],
 o:[{s:r`$y=x$ ile $y=x^2$ arasındaki alan?`,c:[r`Kesişim: $x=x^2$, $x=0$ ve $1$. Arada $x\ge x^2$.`,r`$\int_0^1(x-x^2)dx=\frac12-\frac13$.`,r`$\frac16$.`]},
 {s:r`$\int_{-1}^2|x|\,dx$`,c:[r`Kural $0$’da değişir, integrali orada böl.`,r`$\int_{-1}^0(-x)\,dx=\frac12$ ve $\int_0^2x\,dx=2$.`,r`$\frac52$. İki üçgenin alanı diye de görebilirsin.`]}]},
temel:{ n:['Toplam değişim = küçük değişimlerin toplamı',r`$a$ dan $b$ ye giden yolu küçük adımlara böl. $F$ deki toplam değişim, adımlardaki değişimlerin toplamıdır; aradakiler birbirini götürür:

$$F(b)-F(a)=\sum\left(F(x_{i+1})-F(x_i)\right)\approx\sum F'(x_i)\,\Delta x$$

Sağ taraf bir Riemann toplamı: adımlar incelince $\int_a^bF'(x)\,dx$ olur. Kilometre sayacındaki fark, hız göstergesinin anlattığı her şeyin toplamıdır. $+C$ nin kaybolması da bundan: fark alırken sabit düşer.`],
 o:[{s:r`Bir aracın hızı $v(t)=3t^2$ m/s. $t=1$ ile $t=3$ arasında kaç metre gider?`,c:[r`Yol $=\int_1^33t^2dt$.`,r`$\left[t^3\right]_1^3=27-1$.`,r`$26$ m.`]},
 {s:r`$F(x)=\int_0^x(t^2-4t+3)\,dt$ nin yerel maksimumu hangi noktada ve kaç?`,c:[r`$F'(x)=x^2-4x+3=(x-1)(x-3)$. İntegrali almaya gerek yok.`,r`$1$’de artıdan eksiye geçer: tepe. $3$ te çukur.`,r`$F(1)=\frac13-2+3=\frac43$.`]}]},
teknik:{ n:['Kısmi integral, çarpım kuralının aynadaki hâli',r`$(uv)'=u'v+uv'$ in iki tarafının integralini al:

$$uv=\int u'v\,dx+\int uv'\,dx\;\Rightarrow\;\int u\,dv=uv-\int v\,du$$

Yani zor integrali, **başka** bir integralle takas ediyorsun. Takas ancak yenisi daha kolaysa kârlıdır. $\int xe^x$ te $x$ in türevi $1$ olup kaybolur; $e^x$ ise kaybetmez. Seçimin mantığı bu: türevi alınınca **sadeleşeni** $u$ yap.

Her fonksiyonun integrali yazılamaz: $e^{-x^2}$ nin temel fonksiyonlarla ters türevi **yoktur**; bu kanıtlanmıştır.`],
 o:[{s:r`$\int_0^1\frac x{x^2+1}\,dx$`,c:[r`Paydanın türevi $2x$, payda neredeyse o var. $u=x^2+1$, $du=2x\,dx$.`,r`$\frac12\int_1^2\frac{du}u$. Sınırlar da değişti.`,r`$\frac12\ln2\approx0,347$.`]},
 {s:r`$\int_1^e\ln x\,dx$`,c:[r`Tek çarpan var gibi; yanına $1$ koy: $u=\ln x$, $dv=dx$.`,r`$\left[x\ln x\right]_1^e-\int_1^ex\cdot\frac1x\,dx$.`,r`$e-(e-1)=1$.`]}]},
donel:{ n:['Üçte birin kaynağı',r`Koni, $y=\frac{R}{h}x$ doğrusunun dönmesidir. $x$ teki diskin yarıçapı $x$ ile, **alanı $x^2$ ile** büyür:

$$V=\pi\int_0^h\frac{R^2}{h^2}x^2\,dx=\pi\frac{R^2}{h^2}\cdot\frac{h^3}3=\frac13\pi R^2h$$

$\frac13$, $x^2$ nin integralinden gelir. Tabanı kare olsun, yıldız olsun, bulut olsun fark etmez: tepeden tabana kesit alanı uzaklığın karesiyle büyüyorsa hacim hep silindirin üçte biridir.`],
 o:[{s:r`$y=x^2$, $0\le x\le2$ eğrisi $x$ ekseni çevresinde dönüyor. Hacim?`,c:[r`Disk alanı: $\pi(x^2)^2=\pi x^4$.`,r`$\pi\int_0^2x^4dx=\pi\cdot\frac{32}5$.`,r`$\frac{32\pi}5\approx20,1$.`]},
 {s:r`$y=x$ ile $y=x^2$ arasındaki bölge $x$ ekseni çevresinde dönüyor. Hacim?`,c:[r`Ortası delik: dış yarıçap $x$, iç yarıçap $x^2$.`,r`$\pi\int_0^1(x^2-x^4)dx=\pi\left(\frac13-\frac15\right)$. ($(x-x^2)^2$ alma! Halkanın alanı karelerin farkıdır.)`,r`$\frac{2\pi}{15}$.`]}]},
taylor:{ n:['Hata nerede saklı?',r`Taylor polinomunu $n$. terimde kesince kalan hata, bir sonraki terime benzer:

$$|\text{hata}|\le\frac{M}{(n+1)!}\,|x-a|^{n+1}$$

$M$, bir sonraki türevin o aralıktaki en büyük değeri. $\sin$ ve $\cos$ ta $M\le1$; faktöriyel de her kuvveti ezip geçer. O yüzden seri **her** $x$ te çalışır.

$\frac1{1-x}$ te durum farklı: $1+x+x^2+\cdots$ yalnız $|x|<1$ iken doğru. $x=1$ deki uçurum, serinin menzilini belirler.`],
 o:[{s:r`$e$ sayısını $e^x$ serisinin ilk beş terimiyle tahmin et.`,c:[r`$x=1$: $1+1+\frac12+\frac16+\frac1{24}$.`,r`$2,70833\ldots$`,r`Gerçek $2,71828\ldots$ Hata $0,01$; bir sonraki terim $\frac1{120}\approx0,008$ bunu haber veriyordu.`]},
 {s:r`$\lim_{x\to0}\frac{1-\cos x}{x^2}$ yi seriyle bul.`,c:[r`$\cos x=1-\frac{x^2}2+\frac{x^4}{24}-\cdots$`,r`$1-\cos x=\frac{x^2}2-\frac{x^4}{24}+\cdots$. $x^2$ ye böl: $\frac12-\frac{x^2}{24}+\cdots$`,r`$\frac12$.`]}]},
seri:{ n:['Oran testi: her seri sonunda geometrik gibi davranır',r`$\left|\frac{a_{n+1}}{a_n}\right|\to L<1$ olsun. $L$ ile $1$ arasında bir $r$ seç. Bir yerden sonra her terim, öncekinin $r$ katından küçüktür. Yani serinin kuyruğu, toplamı sonlu olan $a+ar+ar^2+\cdots$ nin **altında** kalır. Sonlu olmak zorunda.

$L>1$ ise terimler büyür, toplam patlar. $L=1$ ise test susar: $\sum\frac1n$ ıraksar, $\sum\frac1{n^2}$ yakınsar, ikisinde de $L=1$. Orada daha keskin bir bıçak gerekir.`],
 o:[{s:r`$\sum_{n=1}^\infty\frac3{4^n}$`,c:[r`İlk terim $\frac34$, oran $\frac14$.`,r`$\frac{3/4}{1-1/4}$.`,r`$1$. Dörtlük tabanda $0,333\ldots=1$ demektir.`]},
 {s:r`$\sum_{n=1}^\infty\frac n{2^n}$`,c:[r`$S=\frac12+\frac24+\frac38+\frac4{16}+\cdots$ Yarısını al ve kaydır: $\frac S2=\frac14+\frac28+\frac3{16}+\cdots$`,r`Çıkar: $\frac S2=\frac12+\frac14+\frac18+\cdots=1$.`,r`$S=2$. Bir parayı ilk tura gelene kadar atmanın ortalama sayısı da budur.`]}]},
diferansiyel:{ n:[r`$y'=ky$ nin neden başka çözümü yok?`,r`$y$ herhangi bir çözüm olsun. $e^{-kx}$ ile çarpıp türevine bak:

$$\left(y\,e^{-kx}\right)'=y'e^{-kx}-ky\,e^{-kx}=e^{-kx}(y'-ky)=0$$

Türevi hep $0$ olan fonksiyon sabittir: $y\,e^{-kx}=A$. Yani $y=Ae^{kx}$, istisnasız.

“Bir çözüm bulduk” ile “**bütün** çözümleri bulduk” arasındaki fark tam burada. Fizikte geleceği hesaplayabilmemiz bu tekliğe dayanır: aynı başlangıç, aynı kural, tek bir gelecek.`],
 o:[{s:r`$y'=3y$, $y(0)=2$ probleminin çözümü ve $y(1)$ değeri?`,c:[r`$y=Ae^{3x}$.`,r`$y(0)=A=2$.`,r`$y=2e^{3x}$, $y(1)=2e^3\approx40,2$.`]},
 {s:r`$20^\circ$ lik odada $90^\circ$ lik kahve $10$ dakikada $55^\circ$ ye iniyor. $37,5^\circ$ ye inmesi toplam kaç dakika sürer?`,c:[r`Newton: soğuma hızı **fark** ile orantılı. Fark $D=T-20$ üstel azalır.`,r`$D$: $70\to35$, $10$ dakikada yarıya indi.`,r`$37,5-20=17,5$: bir yarılanma daha.`,r`$20$ dakika.`]}]},
coklu:{ n:['Gradyan neden en dik yönü gösterir?',r`$\vec u$ birim vektörü yönünde bir adım atınca değişim hızı bir iç çarpımdır:

$$D_{\vec u}f=\nabla f\cdot\vec u=|\nabla f|\cos\theta$$

$\theta=0$ iken en büyük: gradyanın yönünde. $\theta=180^\circ$ iken en küçük: tam tersi yönde en hızlı iniş. $\theta=90^\circ$ iken $0$: yükseklik değişmez, eş yükselti çizgisi üzerinde yürüyorsun. Bu yüzden haritada su, eş yükselti çizgilerini hep **dik** keserek akar.`],
 o:[{s:r`$f(x,y)=x^2+y^2-4x+6y$ nin en küçük değeri?`,c:[r`$f_x=2x-4=0$, $f_y=2y+6=0$.`,r`$(2;-3)$.`,r`$f=4+9-8-18=-13$. Kareye tamamlamak da aynı yeri verir.`]},
 {s:r`$x+2y=12$ koşuluyla $xy$ nin en büyük değeri? (Lagrange ile)`,c:[r`En iyi noktada iki gradyan paralel: $\nabla(xy)=\lambda\nabla(x+2y)$.`,r`$(y;x)=\lambda(1;2)$: $x=2y$.`,r`Koşula yaz: $4y=12$, $y=3$, $x=6$.`,r`$xy=18$.`]}]}
}); })();
