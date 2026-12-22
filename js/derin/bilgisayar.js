(function(){ 'use strict'; const r=String.raw;
SZ.derin('bilgisayar',{
ikili:{ n:['0,1 + 0,2 neden 0,3 çıkmaz?',r`Tarayıcının konsoluna $0.1+0.2$ yaz: $0.30000000000000004$. Bilgisayar bozuk değil. $\frac13$ onlukta nasıl bitmiyorsa $\frac1{10}$ da ikilikte bitmez:

$$0,1=0,0001100110011\ldots_2$$

Bir kesrin ikilik yazımı ancak paydası $2$ nin kuvvetiyse biter. $10=2\cdot5$ teki $5$ işi bozar. Bilgisayar $53$ basamaktan sonrasını keser, küçücük bir hata kalır. Bu yüzden para hesapları kuruşla, yani **tam sayıyla** yapılır.`],
 o:[{s:r`$110110_2$ onluk düzende kaçtır?`,c:[r`Basamaklar: $32,16,8,4,2,1$.`,r`$32+16+0+4+2+0$.`,r`$54$.`]},
 {s:r`$8$ bitlik ikiye tümler gösterimde $-6$ nasıl yazılır?`,c:[r`$6$: $00000110$.`,r`Bütün bitleri çevir: $11111001$. $1$ ekle: $11111010$.`,r`$11111010$. Kontrol: $6$ ile toplayınca $1\,00000000$; dokuzuncu bit taşıp gider, $0$ kalır.`]}]},
kapi:{ n:['Tek bir kapıdan bütün bilgisayar',r`**VE-DEĞİL** (NAND): ikisi de $1$ ise $0$, yoksa $1$. Bütün öbür kapılar yalnız bundan kurulur:

DEĞİL: iki girişine aynı şeyi ver. $A\,\text{nand}\,A=\neg A$.

VE: NAND’ın sonucunu DEĞİL’den geçir.

VEYA: De Morgan’dan $A\lor B=\neg(\neg A\land\neg B)$, yani $(\neg A)\,\text{nand}\,(\neg B)$.

Fabrikanın tek bir parçayı kusursuz üretmesi yeter. $1969$’da Ay’a inen Apollo’nun yön bilgisayarı da tek tip kapıdan (NOR) kurulmuştu.`],
 o:[{s:r`$A\oplus B$ (XOR)’yi VE, VEYA ve DEĞİL ile yaz.`,c:[r`“İkisi farklı”: biri var öbürü yok.`,r`$(A\land\neg B)\lor(\neg A\land B)$.`,r`Eşdeğeri: $(A\lor B)\land\neg(A\land B)$: en az biri, ama ikisi birden değil.`]},
 {s:r`$a=5$, $b=3$. Sırayla $a\leftarrow a\oplus b$, $b\leftarrow a\oplus b$, $a\leftarrow a\oplus b$ yapılıyor. Sonuç?`,c:[r`$101\oplus011=110$: $a=6$.`,r`$110\oplus011=101$: $b=5$.`,r`$110\oplus101=011$: $a=3$.`,r`$a=3,\;b=5$. Üçüncü bir kutu kullanmadan yer değiştirdiler; çünkü $x\oplus y\oplus y=x$.`]}]},
algoritma:{ n:[r`Karşılaştırarak sıralamada $n\log n$ neden aşılamaz?`,r`$n$ farklı kartın $n!$ dizilişi vardır ve senin algoritman hepsini ayırt etmek zorunda. Her “hangisi büyük?” sorusu iki cevap verir; $k$ soruyla en çok $2^k$ durum ayrılır.

$$2^k\ge n!\;\Rightarrow\;k\ge\log_2n!\approx n\log_2n$$

Dünyanın en zeki programcısı bile bu duvarı aşamaz. Bir algoritmanın **yavaş olduğunu** değil, hiçbir algoritmanın **daha hızlı olamayacağını** kanıtlamak: bilgisayar biliminin en güzel cümlelerinden. $P\ne NP$ sorusu da böyle bir duvar arıyor.`],
 o:[{s:r`$n=1000$ için $n^2$ adımlık bir yöntemle $n\log_2n$ adımlık bir yöntem arasında kaç kat fark var?`,c:[r`$n^2=1.000.000$.`,r`$\log_21000\approx10$: $n\log_2n\approx10.000$.`,r`Yaklaşık $100$ kat. $n$ bir milyon olsa fark $50.000$ kat olurdu.`]},
 {s:r`Saniyede bir milyar deneme yapan bilgisayar, $50$ elemanlı kümenin bütün alt kümelerini kaç günde dener? $60$ eleman olsa?`,c:[r`$2^{50}\approx1,13\cdot10^{15}$.`,r`$10^9$ a böl: $1,13\cdot10^6$ saniye, yaklaşık $13$ gün.`,r`$60$ eleman $2^{10}=1024$ kat: yaklaşık $36$ yıl. Üstel büyümeye donanım yetişmez.`]}]},
graf:{ n:['Königsberg köprüleri: bir bilim nasıl doğdu?',r`Yedi köprünün her birinden **tam bir kez** geçerek şehri dolaşabilir misin? Euler $1736$’da haritayı attı, yalnız noktaları ve bağlantıları bıraktı.

Bir noktaya her girişte bir köprü, her çıkışta bir köprü harcarsın. Demek başlangıç ve bitiş dışında her noktanın köprü sayısı **çift** olmalı. Königsberg’de dört bölgenin dördü de tekti: $5,3,3,3$. Gezi imkânsız.

Kural: tek dereceli nokta sayısı $0$ ya da $2$ ise çizilir, yoksa çizilmez. Oyun Kuşağı’ndaki “tek çizgi” oyununun sırrı da bu.`],
 o:[{s:r`Bir partide $7$ kişinin her biri tam $3$ kişiyle tokalaşmış olabilir mi?`,c:[r`Dereceler toplamı, tokalaşma sayısının $2$ katıdır; çift olmak zorunda.`,r`$7\cdot3=21$, tek.`,r`Olamaz.`]},
 {s:r`Futbol topu $12$ beşgen ve $20$ altıgenden dikilir. Kaç dikiş kenarı ve kaç köşesi vardır?`,c:[r`Yüz: $32$. Her kenar iki yüze ait: $\frac{12\cdot5+20\cdot6}2=90$ kenar.`,r`Euler: $K-A+Y=2$ (köşe, ayrıt, yüz): $K-90+32=2$.`,r`$90$ kenar, $60$ köşe. Karbon atomlarından yapılmış hâli de var: $C_{60}$.`]}]},
rsa:{ n:['Kilit neden geri açılıyor?',r`$ed\equiv1\;(\text{mod }(p-1)(q-1))$ seçtik; yani $ed=1+k(p-1)(q-1)$. Şifreli mesajı aç:

$$c^d=m^{ed}=m\cdot\left(m^{p-1}\right)^{k(q-1)}$$

Fermat’nın küçük teoremi: $m^{p-1}\equiv1\;(\text{mod }p)$. Demek $c^d\equiv m\;(\text{mod }p)$. Aynısı $q$ için de doğru. $p$ ve $q$ ya aynı anda bölünen fark, $pq$ ya da bölünür: $c^d\equiv m\;(\text{mod }n)$.

$1640$ ta Fermat’nın hiçbir işe yaramaz sanılan merakı, bugün her alışverişin kilidi.`],
 o:[{s:r`$n=33$, $e=3$, $d=7$. $m=4$ mesajını şifrele ve geri aç.`,c:[r`$4^3=64\equiv31\;(\text{mod }33)$. Şifreli: $31$.`,r`Aç: $31\equiv-2$. $(-2)^7=-128$.`,r`$-128+132=4$. Mesaj geri geldi.`]},
 {s:r`$p=5$, $q=11$, $e=3$ için $d$ yi bul.`,c:[r`$(p-1)(q-1)=40$.`,r`$3d\equiv1\;(\text{mod }40)$: $3d=41$ olmaz, $3d=81$ olur.`,r`$d=27$. Büyük sayılarda bu adımı Öklid algoritması yapar.`]}]},
goruntu:{ n:['Kenar bulan tablonun toplamı neden sıfır?',r`Kenar filtresinin sayıları toplanınca $0$ eder. Çünkü düz bir duvarda bütün pikseller aynıdır: $p$. Cevap $p\cdot(\text{toplam})=0$ olsun, yani “burada bir şey yok” desin istiyoruz.

Bulanıklaştırmanın toplamı ise $1$ dir: parlaklık değişmesin.

$[-1,0,1]$ filtresi sağdakinden soldakini çıkarır. Tanıdık geldi mi? $f(x+1)-f(x-1)$: **türev**. Kenar, parlaklığın türevinin büyük olduğu yerdir. Fotoğraf düzenleyicindeki “keskinleştir” düğmesi de türevi resme geri ekler.`],
 o:[{s:r`$1920\times1080$ renkli, sıkıştırılmamış bir resim kaç megabayttır? (Her renk kanalı $1$ bayt.)`,c:[r`Piksel: $1920\cdot1080=2.073.600$.`,r`Üç kanal: $6.220.800$ bayt.`,r`Yaklaşık $6,2$ MB. JPEG bunu genellikle onda birinin altına indirir.`]},
 {s:r`$10,10,10,80,80,80$ satırına $[-1,0,1]$ filtresi uygula (uçları atla).`,c:[r`Her piksel için sağ komşu eksi sol komşu.`,r`$10-10=0$, $80-10=70$, $80-10=70$, $80-80=0$.`,r`$0,70,70,0$. Kenar, tam geçişin olduğu yerde parladı.`]}]},
sinir:{ n:['Bükmezsen neden hiçbir şey öğrenmez?',r`Bükme fonksiyonunu kaldır. Bir katman $\vec y=A\vec x$, sonraki $\vec z=B\vec y$. İkisi birden:

$$\vec z=BA\,\vec x$$

$BA$ yine tek bir matris! Yüz katman koysan da bir katman kadar iş görür, yalnız düz çizgiler çizebilir. Aradaki küçücük bükülme ($\tanh$, ya da “eksiyse sıfırla”) bu çökmeyi engeller.

Bükülmeyle ne kadar ileri gidilir? Yeterince geniş tek bir gizli katman, sürekli her fonksiyona istediğin kadar yaklaşabilir (evrensel yaklaşım teoremi, $1989$). Teorem ağırlıkların **var olduğunu** söyler, nasıl bulunacağını değil.`],
 o:[{s:r`Girdileri $0$ ya da $1$ olan bir nöron “toplam $>0$ ise $1$” desin. $w=(1;1)$ ile VE kapısı için hangi $b$ uygundur? VEYA için?`,c:[r`VE: yalnız $1+1+b>0$, ama $1+b\le0$ olsun: $-2<b\le-1$, örneğin $-1,5$.`,r`VEYA: $1+b>0$ ve $0+b\le0$: örneğin $-0,5$.`,r`XOR için hiçbir $b$ ve $w$ olmaz: tek çizgiyle ayrılmaz. İkinci katman orada doğdu.`]},
 {s:r`$E=(wx-y)^2$, $w=1$, $x=2$, $y=4$, öğrenme hızı $0,1$. Bir adım sonra $w$ ve hata?`,c:[r`$\frac{dE}{dw}=2(wx-y)x=2\cdot(-2)\cdot2=-8$.`,r`$w\leftarrow1-0,1\cdot(-8)=1,8$.`,r`Yeni hata $(3,6-4)^2=0,16$. $4$ ten $0,16$ ya, tek adımda.`]}]},
yasam:{ n:['Bu oyunun sonunu kimse genel olarak bilemez',r`Bir desen verildi. Bir gün tamamen ölür mü? Bunu **her** desen için cevaplayan bir program yazılamaz.

Neden: Yaşam Oyunu’nun içinde bir bilgisayar kurulabilir. Öyleyse “bu desen durur mu?” sorusu “bu program durur mu?” sorusunu içerir. Turing $1936$’da ikincisinin genel bir yöntemle cevaplanamayacağını kanıtladı.

Dört satırlık kural, evrendeki en güçlü bilgisayarın bile kısa yoldan göremeyeceği bir gelecek üretiyor. Tek yol: çalıştır ve izle.`],
 o:[{s:r`$2\times2$ dolu blok bir nesil sonra ne olur?`,c:[r`Her canlı hücrenin tam $3$ canlı komşusu var: yaşar.`,r`Dışarıdaki komşu hücrelerin en çok $2$ canlı komşusu var: doğum yok.`,r`Aynen kalır. Böyle desenlere durağan yaşam denir.`]},
 {s:r`Planör $4$ nesilde çapraz olarak $1$ hücre ilerler. $100$ hücre sağda ve $100$ hücre aşağıda bir hedefe kaç nesilde varır? Bu oyunda en yüksek hız nedir?`,c:[r`$100$ çapraz adım gerekir.`,r`$100\cdot4=400$ nesil.`,r`Bir hücre yalnız komşusunu etkiler; bilgi nesilde en çok $1$ hücre yürür. Buna “ışık hızı” denir; planör bunun dörtte biriyle gider.`]}]}
}); })();
