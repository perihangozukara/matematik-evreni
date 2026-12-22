(function(){ 'use strict'; const r=String.raw;
SZ.derin('sayilar',{
basamak:{ n:['Dokuza bölünme kuralı nereden geliyor?',r`Rakamları topla, toplam $9$ a bölünüyorsa sayı da bölünür. Büyü değil, yer değerin kendisi. $10=9+1$ ve $100=99+1$ olduğuna göre:

$$abc=100a+10b+c=(99a+9b)+(a+b+c)$$

İlk parça her zaman $9$ a bölünür. Geriye kalan bütün belirsizlik $a+b+c$’de. Aynı ayırma $3$ için de çalışır, çünkü $99$ ve $9$ onun da katıdır.`],
 o:[{s:r`$ab$ ve $ba$ iki basamaklı sayılar ve $ab+ba=132$. $a+b$ kaçtır?`,c:[r`Çözümle: $ab=10a+b$, $ba=10b+a$.`,r`Topla: $11a+11b=11(a+b)=132$.`,r`$a+b=12$. Her böyle toplam $11$ in katı çıkmak zorunda.`]},
 {s:r`Üç basamaklı $abc$ sayısı, tersten yazılışı olan üç basamaklı $cba$ dan $396$ fazladır. Kaç farklı $abc$ vardır?`,c:[r`Fark: $(100a+10b+c)-(100c+10b+a)=99(a-c)$. Onlar basamağı yok oldu.`,r`$99(a-c)=396$, yani $a-c=4$.`,r`$c\ge1$ olmalı ($cba$ üç basamaklı). $(a,c)$: $(5,1),(6,2),(7,3),(8,4),(9,5)$. Beş çift.`,r`$b$ on değer alır: $5\cdot10=50$ sayı.`]}]},
toplama:{ n:['Elde neden hep 1 olur?',r`Bir basamakta en çok $9+9=18$ toplarsın. Sağdan $1$ gelmişse $19$. İki basamaklı en büyük durum bile $19$ olduğundan onluğa en fazla **bir** taşar.

Üç sayıyı alt alta toplarsan durum değişir: $9+9+9=27$, elde $2$ olabilir. Eldenin ne olacağı, kaç sayı topladığına bağlıdır.

Bilgisayarın toplama devresi de bu gerçeğe yaslanır: elde tek bir kabloyla taşınabilir.`],
 o:[{s:r`$98+99+100+101+102$ toplamını tek tek toplamadan bul.`,c:[r`Sayılar $100$ ün iki yanında simetrik: $98$ iki eksik, $102$ iki fazla.`,r`Fazlalar eksikleri kapatır: hepsi $100$ gibi davranır.`,r`$5\cdot100=500$.`]},
 {s:r`$1-2+3-4+5-\cdots-98+99$ kaçtır?`,c:[r`İkişer grupla: $(1-2)+(3-4)+\cdots+(97-98)+99$.`,r`Her parantez $-1$ eder ve $49$ parantez var.`,r`$-49+99=50$.`]}]},
carpma:{ n:['İkinci satır neden bir basamak kayar?',r`$23\times17$ yi alt alta yazınca ikinci satırı bir basamak sola yazarız. Çünkü oradaki $1$, aslında $10$ dur:

$$23\times17=23\times7+23\times10=161+230$$

Kaydırmak, sondaki sıfırı yazmadan $10$ ile çarpmaktır. Aynı fikir $11$ kısayolunu da açıklar: $ab\times11=ab0+ab$, yani ortaya $a+b$ gelir. $36\times11=396$.`],
 o:[{s:r`$25\times48$ i zihinden bul.`,c:[r`$25$ dört kez $100$ eder. $48$ in içinden bir $4$ çek: $48=4\cdot12$.`,r`$25\cdot4\cdot12=100\cdot12$.`,r`$1200$.`]},
 {s:r`$98\times97$ yi kâğıtsız bul.`,c:[r`İkisi de $100$ e yakın: $(100-2)(100-3)$.`,r`Dağıt: $10000-300-200+6$.`,r`$9506$. Kısa yolu: $98-3=95$ ve $2\cdot3=06$, yan yana yaz.`]}]},
bolme:{ n:['Bölüm ve kalan neden tek?',r`$47\div5$ için iki farklı doğru cevap olamaz mı? Olamaz. Diyelim ki $a=bq+k$ ve $a=bq'+k'$, kalanlar $0$ ile $b-1$ arasında. Çıkar:

$$b(q-q')=k'-k$$

Sol taraf $b$ nin katı. Sağ taraf ise $-b$ ile $b$ arasında. Bu aralıktaki tek kat $0$ dır. Demek $k=k'$ ve $q=q'$.

Bu küçük teorem, saat aritmetiğinden şifrelemeye kadar her şeyin temelidir.`],
 o:[{s:r`$5$ e ve $7$ ye bölününce $3$ kalanını veren en küçük iki basamaklı sayı?`,c:[r`$3$ çıkarırsan sayı hem $5$ in hem $7$ nin katı olur.`,r`Ortak katlar: $35,70,\ldots$`,r`$35+3=38$.`]},
 {s:r`$3$ e bölününce $2$, $4$ e bölününce $3$, $5$ e bölününce $4$ kalan en küçük pozitif sayı?`,c:[r`Kalanların hepsi bölenden bir eksik. O hâlde sayıya $1$ eklersen hepsine tam bölünür.`,r`$\text{EKOK}(3,4,5)=60$.`,r`$60-1=59$.`]}]},
negatif:{ n:['(−1)·(−1) = 1 in ispatı',r`Tek kabul: dağılma özelliği negatif sayılarda da geçerli olsun. $1+(-1)=0$ dan başla ve iki tarafı $-1$ ile çarp:

$$0=(-1)\cdot\left(1+(-1)\right)=(-1)\cdot1+(-1)\cdot(-1)=-1+(-1)(-1)$$

$-1$ e ne eklersen $0$ olur? Yalnız $1$. Demek $(-1)(-1)=1$. Başka bir değer seçseydik dağılma özelliği bozulurdu.`],
 o:[{s:r`$-3^2+(-3)^2-(-2)^3$ kaçtır?`,c:[r`$-3^2$’de üs yalnız $3$ e aittir: $-9$. $(-3)^2=9$.`,r`$(-2)^3=-8$, önündeki eksiyle $+8$.`,r`$-9+9+8=8$.`]},
 {s:r`$a<0<b$ ve $|a|>b$. $a+b$, $a-b$, $b-a$ sayılarını küçükten büyüğe sırala.`,c:[r`$b-a$: artı, eksi bir sayıdan kurtuldu; pozitif. En büyük o.`,r`$a+b$: mutlak değeri büyük olan $a$ kazandı; negatif.`,r`$a-b$: $a$ dan bir de $b$ çıktı; daha da negatif.`,r`$a-b<a+b<b-a$. Denemek için $a=-5,\;b=2$ al: $-7<-3<7$.`]}]},
kesir:{ n:['Bölerken neden ters çevirip çarpıyoruz?',r`$\frac ab\div\frac cd$ yi kesir olarak yaz ve paydayı $1$ yapmaya çalış. Payı ve paydayı aynı sayıyla, $\frac dc$ ile çarpmak değeri değiştirmez:

$$\frac{\frac ab}{\frac cd}=\frac{\frac ab\cdot\frac dc}{\frac cd\cdot\frac dc}=\frac{\frac ab\cdot\frac dc}{1}=\frac ab\cdot\frac dc$$

Ters çevirme bir ezber değil, paydayı temizlemenin yan ürünüdür.`],
 o:[{s:r`Bir deponun $\frac25$ i dolu. $18$ litre eklenince $\frac7{10}$ u doluyor. Depo kaç litredir?`,c:[r`Eklenen kısım: $\frac7{10}-\frac25=\frac7{10}-\frac4{10}=\frac3{10}$.`,r`$\frac3{10}$ u $18$ litre ise $\frac1{10}$ u $6$ litre.`,r`Tamamı $60$ litre.`]},
 {s:r`$1+\frac{1}{1+\frac{1}{1+\frac12}}$ kaçtır?`,c:[r`En içten başla: $1+\frac12=\frac32$. Ters çevir: $\frac23$.`,r`$1+\frac23=\frac53$. Ters çevir: $\frac35$.`,r`$1+\frac35=\frac85$. Hiç bitmeseydi altın orana giderdi.`]}]},
yuzde:{ n:['Önce zam, sonra indirim: neden eksik kalır?',r`$\%p$ zam ve ardından $\%p$ indirim başladığın yere dönmez. $x=\frac p{100}$ dersen:

$$(1+x)(1-x)=1-x^2$$

Kayıp $x^2$ kadardır. $\%10$ için $\%1$, $\%50$ için $\%25$. İndirim daha büyük bir sayının yüzdesi olduğu için zammı yer, üstüne biraz da ana paradan alır. Sırayı değiştirsen de sonuç aynıdır, çünkü çarpmada sıra önemsiz.`],
 o:[{s:r`Fiyatı $\%25$ indirilen bir ürünü eski fiyatına getirmek için yüzde kaç zam gerekir?`,c:[r`Eski fiyat $100$ olsun. İndirimli hâli $75$.`,r`$75$ ten $100$ e çıkmak: $\frac{100}{75}=\frac43$ katı.`,r`Artış $\frac13$, yani yaklaşık $\%33,3$.`]},
 {s:r`$\%30$ u tuz olan $200$ gram tuzlu suya kaç gram su eklenirse tuz oranı $\%20$ olur?`,c:[r`Tuz miktarı değişmez: $200\cdot0,30=60$ gram.`,r`Yeni toplam $T$ ise $\frac{60}{T}=0,20$, yani $T=300$.`,r`$300-200=100$ gram su.`]}]},
asal:{ n:[r`Neden yalnız $\sqrt n$ ye kadar denemek yeter?`,r`$n$ asal değilse $n=a\cdot b$ yazılır, $a\le b$. İkisi birden $\sqrt n$ den büyük olsaydı çarpımları $n$ yi geçerdi. Demek küçük olan $a\le\sqrt n$.

Yani bir bölen varsa, bir tanesi mutlaka $\sqrt n$ nin altında saklanır. $\sqrt n$ ye kadar hiçbir **asal** bölmüyorsa aramayı bırak: sayı asaldır. $10.007$ için $5000$ sayıyı değil, $100$ e kadarki $25$ asalı denemek yeter.`],
 o:[{s:r`$221$ asal mıdır?`,c:[r`$\sqrt{221}\approx14,9$. Denenecek asallar: $2,3,5,7,11,13$.`,r`İlk beşi bölmez. $13\cdot17=221$.`,r`Asal değildir: $221=13\cdot17$.`]},
 {s:r`$100!$ in sonunda kaç sıfır vardır?`,c:[r`Her sıfır bir $2\cdot5$ çiftinden gelir. $2$ ler bol, $5$ ler azdır; $5$ leri say.`,r`$5$ in katları: $\frac{100}5=20$ tane.`,r`$25,50,75,100$ birer $5$ daha taşır: $4$ tane.`,r`Toplam $24$ sıfır.`]}]},
ebob:{ n:['Öklid algoritması neden doğru?',r`Bir sayı hem $a$ yı hem $b$ yi bölüyorsa $a-b$ yi de böler. Tersi de doğru: $b$ yi ve $a-b$ yi bölen, toplamlarını, yani $a$ yı böler.

Demek $(a,b)$ ile $(a-b,b)$ çiftlerinin ortak bölenleri **birebir aynı**. Çıkarmayı art arda yapmak kalanı bulmaktır; o yüzden $\text{EBOB}(a,b)=\text{EBOB}(b,\,a\text{ mod }b)$. Sayılar her adımda küçülür, sonunda biri $0$ olur ve öteki cevaptır.`],
 o:[{s:r`$84$ cm’ye $126$ cm’lik karton, hiç artmadan eş karelere kesilecek. En az kaç kare çıkar?`,c:[r`En az kare için kenar en büyük olmalı: $\text{EBOB}(84,126)$.`,r`$126-84=42$ ve $84=2\cdot42$. EBOB $42$.`,r`$\frac{84}{42}\cdot\frac{126}{42}=2\cdot3=6$ kare.`]},
 {s:r`$\text{EBOB}(1071,462)$ yi çarpanlara ayırmadan bul.`,c:[r`$1071=2\cdot462+147$.`,r`$462=3\cdot147+21$.`,r`$147=7\cdot21+0$.`,r`Son sıfır olmayan kalan: $21$.`]}]},
us:{ n:[r`$a^0$ neden 1, $a^{-1}$ neden $\frac1a$?`,r`Merdivenden aşağı in. Her basamakta üs bir azalıyor, sayı $2$ ye bölünüyor:

$$2^3=8,\quad2^2=4,\quad2^1=2,\quad2^0=1,\quad2^{-1}=\frac12,\quad2^{-2}=\frac14$$

Kural bozulmasın istiyorsan başka seçeneğin yok. Formülle de aynı: $a^m\cdot a^0=a^{m+0}=a^m$ olmalı, bunu yapan tek sayı $1$. $0^0$ için iki örüntü çatışır ($0^n=0$ ama $n^0=1$); bu yüzden çoğu yerde tanımsız bırakılır.`],
 o:[{s:r`$2^{x+1}+2^x=48$ ise $x$ kaçtır?`,c:[r`$2^{x+1}=2\cdot2^x$. Ortak çarpan $2^x$.`,r`$2^x(2+1)=48$, yani $2^x=16$.`,r`$x=4$.`]},
 {s:r`$2^{30}$ mu büyük, $3^{20}$ mi?`,c:[r`Üsleri eşitle: ikisinin de üssünde $10$ var.`,r`$2^{30}=(2^3)^{10}=8^{10}$ ve $3^{20}=(3^2)^{10}=9^{10}$.`,r`$9^{10}>8^{10}$. Demek $3^{20}$ büyük.`]}]},
kok:{ n:[r`$\sqrt{a+b}$ neden $\sqrt a+\sqrt b$ değil?`,r`Kare al ve bak:

$$\left(\sqrt a+\sqrt b\right)^2=a+b+2\sqrt{ab}$$

Fazladan $2\sqrt{ab}$ var. $\sqrt{9+16}=5$ ama $3+4=7$. Çarpmada böyle bir fazlalık çıkmaz: $\left(\sqrt a\cdot\sqrt b\right)^2=a\cdot b$. Bu yüzden kök çarpma ve bölmeye dağılır, toplama ve çıkarmaya dağılmaz.`],
 o:[{s:r`$\frac{6}{\sqrt5-\sqrt2}$ nin paydasını kökten kurtar.`,c:[r`Eşleniğiyle çarp: $\sqrt5+\sqrt2$.`,r`Payda: $(\sqrt5)^2-(\sqrt2)^2=5-2=3$.`,r`$\frac{6(\sqrt5+\sqrt2)}{3}=2(\sqrt5+\sqrt2)$.`]},
 {s:r`$\sqrt{7+4\sqrt3}$ ifadesini iç içe kökten kurtar.`,c:[r`İçeriyi $(p+q)^2=p^2+q^2+2pq$ biçimine benzet. $4\sqrt3=2\cdot2\cdot\sqrt3$.`,r`$p=2$, $q=\sqrt3$ dene: $p^2+q^2=4+3=7$. Tuttu.`,r`$\sqrt{(2+\sqrt3)^2}=2+\sqrt3$.`]}]}
}); })();
