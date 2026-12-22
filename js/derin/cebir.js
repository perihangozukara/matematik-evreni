(function(){ 'use strict'; const r=String.raw;
SZ.derin('cebir',{
degisken:{ n:['“Bir sayı tut” oyunu neden hep tutar?',r`Bir sayı tut. İki katını al. $10$ ekle. Yarıya böl. Tuttuğunu çıkar. Cevabın $5$.

Harfle yazınca sır biter. Sayı $x$ olsun:

$$x\to2x\to2x+10\to x+5\to5$$

$x$ sonunda kendi kendini götürüyor. Harf kullanmak, bütün sayıları **aynı anda** denemektir. Kendi numaranı da böyle uydurursun: $x$ i yok eden her zincir çalışır.`],
 o:[{s:r`$x=-2$ için $3x^2-2x+1$ kaçtır?`,c:[r`Eksi sayıyı parantezle yaz: $3(-2)^2-2(-2)+1$.`,r`$(-2)^2=4$: $12+4+1$.`,r`$17$.`]},
 {s:r`Ardışık üç tek sayının toplamı $81$. En büyüğü kaçtır?`,c:[r`Ortadakine $x$ de. Komşuları $x-2$ ve $x+2$.`,r`Toplam: $(x-2)+x+(x+2)=3x=81$, $x=27$.`,r`En büyüğü $29$. Ortadakini seçmek hesabı kısalttı.`]}]},
denklem:{ n:['Bir denklemin kaç çözümü olur?',r`Birinci dereceden her denklem sonunda $ax=b$ olur. Üç hikâye vardır:

$a\ne0$ ise **tek** çözüm: $x=\frac ba$.

$a=0,\;b\ne0$ ise $0\cdot x=b$: hiçbir sayı sağlamaz, çözüm **yok**.

$a=0,\;b=0$ ise $0\cdot x=0$: **her** sayı sağlar.

Sınavlarda “çözüm kümesi boş” ya da “sonsuz çözümü var” denince yapılacak iş bellidir: önce $x$ in katsayısını sıfıra eşitle.`],
 o:[{s:r`$\frac x2+\frac x3=10$ denklemini çöz.`,c:[r`Kesirleri tek hamlede temizle: her terimi $6$ ile çarp.`,r`$3x+2x=60$.`,r`$x=12$. Kontrol: $6+4=10$.`]},
 {s:r`Baba $38$, oğlu $8$ yaşında. Kaç yıl sonra babanın yaşı oğlunkinin $3$ katı olur?`,c:[r`$t$ yıl sonra ikisi de $t$ büyür: $38+t$ ve $8+t$.`,r`$38+t=3(8+t)=24+3t$.`,r`$14=2t$, $t=7$. O yıl $45$ ve $15$ yaşındalar.`]}]},
oran:{ n:['İçler dışlar çarpımı nereden çıkar?',r`$\frac ab=\frac cd$ eşitliğinin iki tarafını $bd$ ile çarp. Solda $b$, sağda $d$ sadeleşir: $ad=cb$. Hepsi bu.

Ters orantıda sabit olan **çarpımdır**. $6$ işçi $10$ gün çalışırsa iş $60$ “işçi-gün”dür. Kaç işçi gelirse gelsin bu $60$ paylaşılır. Birimi yüksek sesle söylemek (işçi-gün, km-saat, kişi-öğün) hangi orantı olduğunu kendiliğinden gösterir.`],
 o:[{s:r`Bir yolu $60$ km/sa ile gidip $90$ km/sa ile dönen aracın ortalama hızı?`,c:[r`Ortalama hız, toplam yolun toplam zamana oranıdır. $75$ değil.`,r`Yolu $180$ km seç: gidiş $3$, dönüş $2$ saat.`,r`$\frac{360}{5}=72$ km/sa. Yavaş gidilen yolda daha çok zaman geçer.`]},
 {s:r`A bir işi $6$, B $12$ günde bitiriyor. Birlikte $2$ gün çalışıp A ayrılıyor. B kalan işi kaç günde bitirir?`,c:[r`Günlük işler: $\frac16+\frac1{12}=\frac14$.`,r`İki günde $\frac24=\frac12$ iş biter, $\frac12$ kalır.`,r`B günde $\frac1{12}$ yapar: $\frac12\div\frac1{12}=6$ gün.`]}]},
ozdeslik:{ n:['Kareler hiç eksi olmaz: bir eşitsizlik doğuyor',r`$(a-b)^2\ge0$, çünkü hiçbir gerçek sayının karesi negatif değil. Aç:

$$a^2-2ab+b^2\ge0\;\Rightarrow\;\frac{a^2+b^2}2\ge ab$$

$a=\sqrt x$, $b=\sqrt y$ yazarsan ünlü sonuç çıkar: $\frac{x+y}2\ge\sqrt{xy}$. Aritmetik ortalama geometrik ortalamadan küçük olamaz; eşitlik yalnız $x=y$ iken. “Çevresi belli dikdörtgenlerin en büyüğü karedir” cümlesinin ispatı da budur.`],
 o:[{s:r`$a+b=7$ ve $ab=10$ ise $a^2+b^2$ kaçtır?`,c:[r`$(a+b)^2=a^2+2ab+b^2$. Aradığın iki terim içeride.`,r`$49=a^2+b^2+20$.`,r`$29$. ($a$ ve $b$ yi hiç bulmadın.)`]},
 {s:r`$x^2+y^2-6x+8y+25=0$ ise $x+y$ kaçtır?`,c:[r`Kareye tamamla: $(x^2-6x+9)+(y^2+8y+16)=0$. $9+16$ tam $25$.`,r`$(x-3)^2+(y+4)^2=0$. İki kare toplanıp $0$ ediyorsa ikisi de $0$.`,r`$x=3$, $y=-4$: toplam $-1$.`]}]},
carpan:{ n:['Çarpanlara ayırmak neden denklemi çözer?',r`$A\cdot B=0$ ise ikisinden biri $0$ dır. Çünkü $A\ne0$ olsaydı iki tarafı $A$ ya bölerdin ve $B=0$ çıkardı.

Bu özellik **yalnız sıfırda** var. $A\cdot B=6$ dan $A=6$ ya da $B=6$ çıkmaz. Bu yüzden önce her şeyi bir tarafa toplar, $0$ a eşitler, sonra çarpanlara ayırırız. $x^2=5x$ te $x$ e bölmek ise $x=0$ çözümünü sessizce kaybettirir.`],
 o:[{s:r`$2x^2+5x-3$ ifadesini çarpanlara ayır.`,c:[r`Baş katsayı çarpı sabit: $2\cdot(-3)=-6$. Çarpımı $-6$, toplamı $5$ olan sayılar: $6$ ve $-1$.`,r`Ortayı parçala: $2x^2+6x-x-3=2x(x+3)-(x+3)$.`,r`$(2x-1)(x+3)$.`]},
 {s:r`$x^4+4$ ifadesini çarpanlara ayır.`,c:[r`İki kare toplamı gibi duruyor, ayrılmaz sanırsın. $4x^2$ ekleyip çıkar.`,r`$x^4+4x^2+4-4x^2=(x^2+2)^2-(2x)^2$.`,r`İki kare farkı: $(x^2+2x+2)(x^2-2x+2)$.`]}]},
ikinci:{ n:[r`$\Delta$ aslında bir uzaklıktır`,r`Formülü ikiye ayırarak yaz:

$$x=-\frac b{2a}\;\pm\;\frac{\sqrt\Delta}{2a}$$

İlk parça parabolün simetri ekseni. İkinci parça, köklerin bu eksene **uzaklığı**. $\Delta=0$ ise uzaklık yok, iki kök üst üste biner. $\Delta<0$ ise gerçek bir uzaklık çıkmaz: parabol ekseni kesmez. $\Delta$ yı ezberlemek yerine resmini hatırla.`],
 o:[{s:r`$x^2-6x+m=0$ denkleminin kökleri eşitse $m$ kaçtır?`,c:[r`Kökler eşitse $\Delta=0$.`,r`$36-4m=0$.`,r`$m=9$. O zaman denklem $(x-3)^2=0$.`]},
 {s:r`$x^2-5x+3=0$ denkleminin kökleri $x_1,x_2$. $x_1^2+x_2^2$ ve $\frac1{x_1}+\frac1{x_2}$ kaçtır?`,c:[r`Toplam $5$, çarpım $3$.`,r`$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=25-6=19$.`,r`$\frac1{x_1}+\frac1{x_2}=\frac{x_1+x_2}{x_1x_2}=\frac53$.`]}]},
esitsizlik:{ n:['Eksiyle çarpınca yön neden döner?',r`$a<b$ demek $b-a>0$ demektir. Negatif bir $c$ ile çarp: pozitif çarpı negatif, negatif.

$$c(b-a)<0\;\Rightarrow\;cb<ca$$

Resmi daha da kısa: eksiyle çarpmak sayı doğrusunu sıfırın çevresinde $180^\circ$ çevirir. Sağdaki sola geçer. $2<5$ ama $-2>-5$. Ters çevirirken ($\frac1x$) de aynı dikkat gerekir: aynı işaretli iki sayıda sıra döner.`],
 o:[{s:r`$|2x-1|\le5$ eşitsizliğini kaç tam sayı sağlar?`,c:[r`$-5\le2x-1\le5$.`,r`$1$ ekle, $2$ ye böl: $-2\le x\le3$.`,r`$-2,-1,0,1,2,3$: altı tam sayı.`]},
 {s:r`$\frac{(x-1)(x+2)}{x-3}\le0$ eşitsizliğini çöz.`,c:[r`İşaret yalnız $-2$, $1$ ve $3$ te değişir. Dört aralığı dene.`,r`$x=-3$: eksi. $x=0$: artı. $x=2$: eksi. $x=4$: artı.`,r`Payı sıfır yapanlar girer, paydayı sıfır yapan $3$ girmez.`,r`$x\le-2$ ya da $1\le x<3$.`]}]},
sistem:{ n:['Yok etme yöntemi neden çözümü bozmaz?',r`İki denklemi de sağlayan $(x,y)$ varsa, onların toplamını da sağlar; terazileri birleştirmek dengeyi bozmaz. Geri de dönebilirsin: toplamdan birini çıkarınca öteki gelir. Yani eski sistemle yeni sistem **aynı çözüme** sahiptir.

Geometride her toplam, aynı noktadan geçen başka bir doğrudur. Biz o doğrulardan **yatay ya da dikey** olanı arıyoruz; çünkü o, cevabı doğrudan söyler.`],
 o:[{s:r`$2x+3y=12$ ve $4x+6y=k$ sisteminin sonsuz çözümü varsa $k$ kaçtır? $k=20$ olsaydı ne olurdu?`,c:[r`Sol taraf birincinin tam $2$ katı.`,r`Aynı doğru olması için $k=24$.`,r`$k=20$ olsa doğrular paralel ve ayrı olurdu: çözüm yok.`]},
 {s:r`$x+y=10$, $y+z=14$, $x+z=12$ ise $x,y,z$ kaçtır?`,c:[r`Üçünü topla: $2(x+y+z)=36$, yani $x+y+z=18$.`,r`Toplamdan her denklemi çıkar.`,r`$z=8$, $x=4$, $y=6$.`]}]},
polinom:{ n:[r`$n$. dereceden bir polinomun neden en çok $n$ kökü olur?`,r`$a$ bir kökse $P(x)=(x-a)Q(x)$ yazılır ve $Q$ nun derecesi bir eksiktir. $Q$ nun da kökü varsa bir çarpan daha çıkar. Derece her seferinde $1$ düştüğü için bu iş en çok $n$ kez yapılabilir.

Güçlü bir sonucu var: $n$. dereceden iki polinom $n+1$ noktada aynı değeri alıyorsa **tamamen aynıdır**. Farkları $n+1$ köklü olurdu, bu da ancak sıfır polinomuyla mümkün.`],
 o:[{s:r`$P(x)$ in $x-1$ ile bölümünden kalan $3$, $x+2$ ile bölümünden kalan $-3$. $(x-1)(x+2)$ ile bölümünden kalan nedir?`,c:[r`Bölen ikinci dereceden, kalan en çok birinci dereceden: $ax+b$.`,r`$P(1)=a+b=3$ ve $P(-2)=-2a+b=-3$.`,r`Çıkar: $3a=6$. $a=2$, $b=1$. Kalan $2x+1$.`]},
 {s:r`$x^3-6x^2+11x-6=0$ denklemini çöz.`,c:[r`Tam sayı kök varsa sabit terimi ($6$) böler. $x=1$: $1-6+11-6=0$. Oldu.`,r`$x-1$ e böl: $x^2-5x+6$.`,r`$(x-1)(x-2)(x-3)=0$. Kökler $1,2,3$.`]}]},
dizi:{ n:['Geometrik toplam formülü iki satırda',r`$S=a+ar+ar^2+\cdots+ar^{n-1}$ olsun. $r$ ile çarp, alt alta koy ve çıkar. Ortadaki her şey birbirini götürür:

$$S-rS=a-ar^n\;\Rightarrow\;S=a\,\frac{1-r^n}{1-r}$$

$|r|<1$ ise $r^n$ eriyip gider ve $S=\frac a{1-r}$ kalır. Aynı “kaydır ve çıkar” hilesi devirli ondalık sayıları kesre çevirir.`],
 o:[{s:r`Bir aritmetik dizide $a_3=11$ ve $a_7=27$. İlk $10$ terimin toplamı?`,c:[r`$3$ ten $7$ ye $4$ adım: $4d=16$, $d=4$. $a_1=11-8=3$.`,r`$a_{10}=3+9\cdot4=39$.`,r`$S_{10}=\frac{10(3+39)}2=210$.`]},
 {s:r`$0,272727\ldots$ sayısını kesir olarak yaz.`,c:[r`$x=0,2727\ldots$ de. İki basamak dönüyor: $100x=27,2727\ldots$`,r`Çıkar: $99x=27$.`,r`$x=\frac{27}{99}=\frac3{11}$.`]}]}
}); })();
