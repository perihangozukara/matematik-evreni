(function(){ 'use strict'; const r=String.raw;
SZ.derin('trigonometri',{
oran:{ n:['Üçgen büyüyünce sinüs neden değişmez?',r`Açıları aynı olan bütün dik üçgenler **benzerdir**. Birinin kenarları öbürünün $k$ katıysa:

$$\sin\alpha=\frac{k\cdot\text{karşı}}{k\cdot\text{hipotenüs}}=\frac{\text{karşı}}{\text{hipotenüs}}$$

$k$ sadeleşir. Demek sinüs üçgenin değil, **açının** özelliğidir. Bu yüzden bir kez tablo yapmak bütün dünyaya yetti.

Bir de şu var: bir açının karşısı, öbür dar açının komşusudur. $\sin\alpha=\cos(90^\circ-\alpha)$. “Ko-sinüs” adı da tam olarak “tümlerin sinüsü” demektir.`],
 o:[{s:r`$\alpha$ dar açı ve $\tan\alpha=\frac34$ ise $\sin\alpha$ ve $\cos\alpha$?`,c:[r`Karşı $3$, komşu $4$ olan üçgen çiz.`,r`Hipotenüs $\sqrt{9+16}=5$.`,r`$\sin\alpha=\frac35$, $\cos\alpha=\frac45$.`]},
 {s:r`Bir kulenin tepesi $30^\circ$ yukarıda görünüyor. Kuleye $40$ m yaklaşınca açı $60^\circ$ oluyor. Kulenin boyu?`,c:[r`Boy $h$. Uzaklıklar: $\frac h{\tan30^\circ}=h\sqrt3$ ve $\frac h{\tan60^\circ}=\frac h{\sqrt3}$.`,r`Farkları $40$: $h\sqrt3-\frac h{\sqrt3}=\frac{2h}{\sqrt3}=40$.`,r`$h=20\sqrt3\approx34,6$ m. Kulenin dibine hiç gitmedin.`]}]},
cember:{ n:['Büyük açılar neden küçük açılardan okunur?',r`Birim çemberde $\alpha$ noktasını $y$ eksenine göre yansıt: $180^\circ-\alpha$ noktasına gelirsin. Yükseklik aynı kaldı, sağ-sol değişti:

$$\sin(180^\circ-\alpha)=\sin\alpha,\qquad\cos(180^\circ-\alpha)=-\cos\alpha$$

$x$ eksenine göre yansıtınca $-\alpha$, orijine göre yansıtınca $180^\circ+\alpha$ çıkar. Ezberlenecek uzun bir tablo yok: **çemberi çiz, aynayı bul, işareti oku.**`],
 o:[{s:r`$\sin150^\circ+\cos120^\circ+\tan225^\circ$ kaçtır?`,c:[r`$\sin150^\circ=\sin30^\circ=\frac12$.`,r`$\cos120^\circ=-\cos60^\circ=-\frac12$. $\tan225^\circ=\tan45^\circ=1$.`,r`Toplam $1$.`]},
 {s:r`$\alpha$ ikinci bölgede ve $\sin\alpha=\frac5{13}$. $\cos\alpha$ ve $\tan\alpha$?`,c:[r`$\cos^2\alpha=1-\frac{25}{169}=\frac{144}{169}$.`,r`İkinci bölgede kosinüs eksi: $\cos\alpha=-\frac{12}{13}$.`,r`$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=-\frac5{12}$.`]}]},
radyan:{ n:[r`$\sin x\approx x$ mucizesi`,r`Birim çemberde küçük bir $x$ açısı aç. Üç alanı karşılaştır: içteki üçgen, dilim, dıştaki üçgen.

$$\frac{\sin x}2\le\frac x2\le\frac{\tan x}2\;\Rightarrow\;\cos x\le\frac{\sin x}x\le1$$

$x\to0$ iken $\cos x\to1$. Ortadaki sıkışır: $\frac{\sin x}x\to1$. Dilim alanının tam $\frac x2$ olması **yalnız radyanda** geçerli. Dereceyle çalışsaydık bütün türev formüllerinde $\frac\pi{180}$ taşırdık.`],
 o:[{s:r`Yarıçapı $30$ cm olan tekerlek $4$ radyan dönüyor. Kaç santimetre yol alır?`,c:[r`$s=r\theta$.`,r`$30\cdot4$.`,r`$120$ cm. Derece olsaydı önce çevirmen gerekirdi.`]},
 {s:r`Dünya’nın yarıçapı yaklaşık $6371$ km. Aynı meridyen üzerinde $1^\circ$ kuzeye gitmek kaç kilometredir?`,c:[r`$1^\circ=\frac\pi{180}\approx0,01745$ radyan.`,r`$s=6371\cdot0,01745$.`,r`Yaklaşık $111$ km. Denizcinin mili bunun $60$ ta biridir: $1$ yay dakikası, $1,85$ km.`]}]},
dalga:{ n:['İki dalga toplanınca neden yine bir dalga çıkar?',r`$a\sin x+b\cos x$ e bak. $R=\sqrt{a^2+b^2}$ ile çarpıp böl:

$$R\left(\frac aR\sin x+\frac bR\cos x\right)$$

$\left(\frac aR;\frac bR\right)$ birim çemberin üstünde bir noktadır; öyleyse bir $\varphi$ için $(\cos\varphi;\sin\varphi)$ dir. Parantez $\sin(x+\varphi)$ olur.

Aynı frekanstaki dalgalar toplanınca yalnız boy ve başlangıç değişir, frekans değişmez. En büyük değer de bedavaya gelir: $\sqrt{a^2+b^2}$.`],
 o:[{s:r`$3\sin x+4\cos x$ ifadesinin en büyük değeri?`,c:[r`$R=\sqrt{3^2+4^2}=5$.`,r`İfade $5\sin(x+\varphi)$ dir.`,r`En büyük $5$, en küçük $-5$. ($7$ diyenler ikisinin aynı anda $1$ olamayacağını unutur.)`]},
 {s:r`Bir limanda su derinliği $d(t)=6+2\cos\frac{\pi t}6$ metre ($t$ saat). Derinlik ilk kez ne zaman $7$ m olur, kaç saatte bir tekrar eder?`,c:[r`$2\cos\frac{\pi t}6=1$, yani $\cos\frac{\pi t}6=\frac12$.`,r`$\frac{\pi t}6=\frac\pi3$, $t=2$ saat.`,r`Periyot $\frac{2\pi}{\pi/6}=12$ saat. $2$. ve $10$. saatte $7$ m.`]}]},
ozdeslik:{ n:['Tek özdeşlikten üç tane',r`$\sin^2\alpha+\cos^2\alpha=1$ elinde olsun. Her terimi $\cos^2\alpha$ ya böl:

$$\tan^2\alpha+1=\frac1{\cos^2\alpha}$$

$\sin^2\alpha$ ya böl:

$$1+\cot^2\alpha=\frac1{\sin^2\alpha}$$

Üçü de aynı Pisagor üçgenidir; yalnız hangi kenarın $1$ sayıldığı değişti. Birinde hipotenüs $1$, ikincide yatay kenar $1$, üçüncüde dikey kenar $1$.`],
 o:[{s:r`$\sin x+\cos x=\frac75$ ise $\sin x\cdot\cos x$?`,c:[r`Karesini al: $1+2\sin x\cos x=\frac{49}{25}$.`,r`$2\sin x\cos x=\frac{24}{25}$.`,r`$\frac{12}{25}$. ($\frac35$ ve $\frac45$ e uyuyor.)`]},
 {s:r`$\frac1{1+\sin x}+\frac1{1-\sin x}$ ifadesini sadeleştir.`,c:[r`Payda eşitle: $\frac{(1-\sin x)+(1+\sin x)}{(1+\sin x)(1-\sin x)}$.`,r`Pay $2$, payda $1-\sin^2x=\cos^2x$.`,r`$\frac2{\cos^2x}$.`]}]},
toplam:{ n:['Kosinüs farkı, iki yoldan ölçülen bir uzaklıktır',r`Birim çemberde $\alpha$ ve $\beta$ noktalarını al. Aralarındaki uzaklığın karesini önce koordinatla, sonra kosinüs teoremiyle yaz:

$$(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$$

$$=2-2\cos(\alpha-\beta)$$

Eşitle: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$. Öbür bütün toplam, fark ve iki kat açı formülleri bunun içine $-\beta$ ya da $90^\circ-\alpha$ yazılarak bulunur.`],
 o:[{s:r`$\alpha$ dar açı, $\sin\alpha=\frac35$. $\sin2\alpha$ ve $\cos2\alpha$?`,c:[r`$\cos\alpha=\frac45$.`,r`$\sin2\alpha=2\cdot\frac35\cdot\frac45=\frac{24}{25}$.`,r`$\cos2\alpha=1-2\cdot\frac9{25}=\frac7{25}$. ($7{-}24{-}25$ üçgeni!)`]},
 {s:r`$\cos20^\circ\cdot\cos40^\circ\cdot\cos80^\circ$ kaçtır?`,c:[r`İki kat açı zinciri kur: $\sin20^\circ$ ile çarpıp böl.`,r`$\sin20^\circ\cos20^\circ=\frac{\sin40^\circ}2$. Sonra $\frac{\sin80^\circ}4$, sonra $\frac{\sin160^\circ}8$.`,r`$\frac{\sin160^\circ}{8\sin20^\circ}$ ve $\sin160^\circ=\sin20^\circ$.`,r`$\frac18$.`]}]},
teorem:{ n:['Kosinüs teoremi, düzeltilmiş Pisagor’dur',r`$C$ köşesini orijine, $a$ kenarını $x$ ekseni üzerine koy. $B(a;0)$ ve $A(b\cos C;b\sin C)$. Uzaklık formülü:

$$c^2=(b\cos C-a)^2+(b\sin C)^2=a^2+b^2-2ab\cos C$$

$C=90^\circ$ iken $\cos C=0$: Pisagor. Açı daralınca $c$ kısalır, genişleyince uzar; $-2ab\cos C$ bu düzeltmenin ta kendisi. $\cos C$ nin işareti, açının dar mı geniş mi olduğunu da söyler.`],
 o:[{s:r`Kenarları $7$, $8$, $13$ olan üçgenin en büyük açısı?`,c:[r`En büyük açı en uzun kenarın karşısında: $\cos C=\frac{49+64-169}{2\cdot7\cdot8}$.`,r`$\frac{-56}{112}=-\frac12$.`,r`$C=120^\circ$.`]},
 {s:r`$A=45^\circ$, $B=60^\circ$, $a=10$. $b$ kaçtır?`,c:[r`Karşılıklı çiftler var: sinüs teoremi. $\frac{b}{\sin60^\circ}=\frac{10}{\sin45^\circ}$.`,r`$b=10\cdot\frac{\sqrt3/2}{\sqrt2/2}=10\sqrt{\frac32}$.`,r`$5\sqrt6\approx12,2$.`]}]},
fourier:{ n:['Bir dalgayı kalabalıktan nasıl ayırırsın?',r`Farklı frekanstaki iki sinüsü çarpıp bir tam periyot boyunca topla: sonuç $0$. Çünkü

$$\sin mx\,\sin nx=\tfrac12\left(\cos(m-n)x-\cos(m+n)x\right)$$

ve her kosinüsün tam periyottaki alanı sıfırdır. $m=n$ iken ise ilk terim $\cos0=1$ olur, alan $\pi$ kalır.

Demek $f$ yi $\sin nx$ ile çarpıp toplarsan **yalnız** $n$. dalga hayatta kalır: $b_n=\frac1\pi\int_0^{2\pi}f(x)\sin nx\,dx$. Dik vektörlere izdüşüm almanın dalgalar dünyasındaki hâli.`],
 o:[{s:r`$0$ ile $\pi$ arası $1$, $\pi$ ile $2\pi$ arası $-1$ olan kare dalgada $b_1$ kaçtır?`,c:[r`$b_1=\frac1\pi\left(\int_0^\pi\sin x\,dx-\int_\pi^{2\pi}\sin x\,dx\right)$.`,r`İki integral $2$ ve $-2$: toplam $4$.`,r`$b_1=\frac4\pi\approx1,27$.`]},
 {s:r`Kare dalganın serisinde $x=\frac\pi2$ yaz. Hangi ünlü eşitlik çıkar?`,c:[r`Kare dalga orada $1$. $\sin\frac\pi2=1$, $\sin\frac{3\pi}2=-1$, $\sin\frac{5\pi}2=1$…`,r`$1=\frac4\pi\left(1-\frac13+\frac15-\frac17+\cdots\right)$.`,r`$\frac\pi4=1-\frac13+\frac15-\frac17+\cdots$. Leibniz’in $\pi$ serisi.`]}]}
}); })();
