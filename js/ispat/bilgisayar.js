/* İspatlar: Bilgisayar matematiği */
(function(){ 'use strict'; const r=String.raw;
SZ.ispat('bilgisayar',{
ikili:{b:'n bit, her sayıyı tam bir kez yazar',y:'Sayma',v:r`$n$ tane bit; $k$. sıradaki bitin değeri $2^k$ ($k=0,\ldots,n-1$).`,g:r`$0$’dan $2^n-1$ e kadar **her** sayı **tam bir** bit dizisiyle yazılır.`,a:[
[r`En büyük sayı: $1+2+4+\cdots+2^{n-1}=2^n-1$.`,r`Toplama $S$ de; $2S-S$ te yalnız uçlar kalır.`],
[r`Farklı iki dizi al. Farklı oldukları en soldaki bit $2^k$ olsun. Sağdaki bitler bu farkı kapatamaz: en çok $2^k-1$ ederler.`,r`1. adım, $k$ bit için.`],
[r`Demek farklı diziler **farklı** sayı verir.`,'Birebir.'],
[r`$2^n$ dizi var; $0$ ile $2^n-1$ arasında da $2^n$ sayı var. Her sayıya tam bir dizi düşer.`,'Aynı sayıda nesne, tekrar yok: açıkta kalan da yok.']],
s:r`$8$ bit $0$’dan $255$ e kadar sayar. Bir renk kanalının $256$ tonu olmasının sebebi bu ispattır.`},

kapi:{b:'Tam toplayıcı devresi doğru toplar',y:'Hâllere ayırma',v:r`$A,B,C$ birer bit. $X=A\oplus B$, $T=X\oplus C$, $E=(A\land B)\lor(X\land C)$.`,g:r`$2E+T=A+B+C$`,a:[
[r`İki bit için $A+B=2(A\land B)+(A\oplus B)$.`,r`Dört hâl: $0{+}0$, $0{+}1$, $1{+}0$, $1{+}1$. Son hâlde $2=2\cdot1+0$.`],
[r`Aynı kuralı $X$ ile $C$ ye uygula: $X+C=2(X\land C)+T$.`,'Yine iki bitin toplamı.'],
[r`Birleştir: $A+B+C=2(A\land B)+2(X\land C)+T$.`,'1. ve 2. adım.'],
[r`$A\land B$ ile $X\land C$ aynı anda $1$ olamaz.`,r`$A=B=1$ ise $X=0$.`],
[r`O yüzden toplamları “veya” ile aynıdır: $E$. Sonuç $2E+T$.`,'Devre doğru.']],
s:r`Bu devreyi zincirleyince $64$ bitlik toplama olur. İşlemcide her saniye milyarlarca kez çalışan şeyin doğruluğu bu beş satıra dayanıyor.`},

algoritma:{b:'İkili arama hem doğrudur hem hızlı',y:'Değişmez',v:r`Küçükten büyüğe sıralı $n\ge1$ sayı ve aranan $x$.`,g:r`Ortaya bakıp yarısını atma yöntemi, $x$ varsa bulur ve en çok $\lfloor\log_2n\rfloor+1$ kez bakar.`,a:[
[r`Değişmez: “$x$ listede varsa, elimizde kalan aralıktadır.” Başta doğru.`,'Elimizde bütün liste var.'],
[r`Ortadaki sayı $x$’ten küçükse sol yarıyı at. Değişmez bozulmaz.`,'Liste sıralı: ortanın solundakiler daha da küçük. Büyükse öbür yarı atılır.'],
[r`$m$ sayıdan geriye en çok $\frac m2$ kalır.`,'Ortadaki de atıldı.'],
[r`$k$ bakış sonra en çok $\frac n{2^k}$ sayı kalır. $2^k>n$ olunca aralık boştur.`,r`$\frac n{2^k}<1$.`],
[r`$k=\lfloor\log_2n\rfloor+1$ yeter. O ana kadar bulunmadıysa $x$ listede yoktur.`,'Boş aralık ve 1. adım.']],
s:r`Bir milyar kayıtta en çok $30$ bakış. “Sıralı” hipotezini kaldırırsan 2. adım çöker ve her kayda tek tek bakmak zorunda kalırsın.`},

graf:{b:'Dijkstra her zaman en kısa yolu bulur',y:'Çelişki',v:r`Kenar uzunlukları $0$ dan küçük değil. Algoritma her adımda, kesinleşmemiş noktalardan etiketi $d$ en küçük olanı kesinleştirir ve komşularını günceller.`,g:r`Kesinleşen her noktanın etiketi, gerçek en kısa uzaklıktır.`,a:[
[r`Etiket hiçbir zaman gerçek uzaklıktan küçük olmaz.`,'Her etiket, gerçekten var olan bir yolun uzunluğudur.'],
[r`Yanlış etiketle kesinleşen **ilk** nokta $u$ olsun. Gerçek en kısa yolda, kesinleşmişlerden dışarı çıkan ilk kenar $x\to y$ olsun.`,r`Başlangıç noktası doğru ($0$), $u$ ise henüz dışarıda; yol bir yerde sınırı geçer.`],
[r`$x$ doğru etiketle kesinleşmişti ve o anda $y$ güncellendi: $d(y)$ de gerçek uzaklıktır.`,r`$x\to y$, en kısa yolun bir parçası.`],
[r`$d(y)\le$ ($u$ nun gerçek uzaklığı) $<d(u)$.`,r`$y$’den $u$ ya kalan parça eksi olamaz. Hipotez burada.`],
[r`Ama algoritma en küçük etiketi seçer; $u$’dan önce $y$ yi seçmeliydi. **Çelişki.**`,r`Demek yanlış kesinleşen nokta yok.`]],
s:r`Eksi uzunluklu bir yol olsaydı 4. adım çökerdi; gerçekten de o durumda Dijkstra yanlış sonuç verebilir. Haritalarda sorun yok: hiçbir yol sana zaman geri vermez.`},

rsa:{b:'RSA kilidi doğru anahtarla açılır',y:'Hâllere ayırma',v:r`$p\neq q$ asal, $n=pq$ ve $ed\equiv1\;(\text{mod }(p-1)(q-1))$.`,g:r`Her $m$ için $(m^e)^d\equiv m\;(\text{mod }n)$.`,a:[
[r`$ed=1+k(p-1)(q-1)$ yaz.`,'Kalanın anlamı.'],
[r`**$p\nmid m$ ise** $m^{p-1}\equiv1\;(\text{mod }p)$, demek

$$m^{ed}=m\cdot\left(m^{p-1}\right)^{k(q-1)}\equiv m\;(\text{mod }p)$$`,'Fermat’nın küçük teoremi.'],
[r`**$p\mid m$ ise** iki taraf da $p$ ye göre $0$’dır.`,'Yine eşit.'],
[r`Aynısı $q$ için: $m^{ed}\equiv m\;(\text{mod }q)$.`,r`$p$ ile $q$ nun rolleri aynı.`],
[r`$m^{ed}-m$ hem $p$ ye hem $q$ ya bölünür, demek $pq=n$ ye de.`,r`$p$ ve $q$ farklı asallar.`]],
s:r`İspat, doğru anahtarın **açtığını** gösterir. Anahtarsız açılamayacağını göstermez! RSA’nın güvenliği, büyük sayıları çarpanlarına ayırmanın zor olduğu **varsayımına** dayanır; bunu kimse kanıtlamadı.`},

goruntu:{b:'Kayan pencere, kenarı nerede olursa olsun bulur',y:'Doğrudan',v:r`$K$ pencere, $F$ görüntü, $(K\star F)(i)=\sum_pK(p)\,F(i+p)$. $F_a(i)=F(i-a)$, $a$ kadar kaymış görüntü.`,g:r`Kaymış görüntünün sonucu, sonucun kaymışıdır: $(K\star F_a)(i)=(K\star F)(i-a)$.`,a:[
[r`$(K\star F_a)(i)=\sum_pK(p)\,F_a(i+p)$.`,'Tanım.'],
[r`$=\sum_pK(p)\,F(i-a+p)$.`,r`$F_a$ nın tanımı.`],
[r`Bu, tam olarak $(K\star F)(i-a)$’dır.`,r`Tanımda $i$ yerine $i-a$.`],
[r`Ayrıca $K\star(\alpha F+\beta G)=\alpha(K\star F)+\beta(K\star G)$.`,'Toplam dağılır: işlem doğrusaldır.']],
s:r`Yapay zekâ kediyi resmin sol üstünde öğrendiyse sağ altta da tanır; sebebi bu üç satır. ($i$, $p$ ve $a$ burada ikişer sayı: satır ve sütun.)`},

sinir:{b:'Tek nöron XOR’u öğrenemez',y:'Çelişki',v:r`Nöron, $w_1x_1+w_2x_2+b>0$ ise $1$, değilse $0$ verir.`,g:r`Hiçbir $w_1,w_2,b$ seçimi XOR’u ($00\to0$, $01\to1$, $10\to1$, $11\to0$) veremez.`,a:[
[r`Verdiğini varsay. $00\to0$ olduğu için $b\le0$.`,'Tersini varsay.'],
[r`$10\to1$ ve $01\to1$: $w_1+b>0$ ve $w_2+b>0$.`,'Yerine koy.'],
[r`Topla: $w_1+w_2+2b>0$, demek $w_1+w_2+b>-b\ge0$.`,'1. adım.'],
[r`Ama $11\to0$ için $w_1+w_2+b\le0$ olmalı. **Çelişki.**`,'Böyle ağırlıklar yok.']],
s:'Minsky ile Papert 1969’da tek katmanlı ağların sınırlarını kitaplaştırdı ve alan yıllarca yavaşladı. Çözüm, araya bir katman daha koymaktı.',
al:[-.7,2,-.65,1.75],c(S){ S.ok([-.5,0],[1.8,0],'s',1.8); S.ok([0,-.45],[0,1.65],'s',1.8); const n=(p,v)=>{ S.c(p,.1,v?1:'m',3,v?1:'z',1); S.y([p[0]+.14,p[1]+.13],v?'1':'0','o','m',1.1); }; const a=.55+.5*Math.sin(S.t*.5),c=Math.cos(a),s=Math.sin(a),m=[.5,.5]; S.d([[m[0]-2*s,m[1]+2*c],[m[0]+2*s,m[1]-2*c]].map(p=>[Math.max(-.6,Math.min(1.9,p[0])),p[1]]).filter(p=>true),2,3,[8,6]); n([0,0],0); n([1,0],1); n([0,1],1); n([1,1],0); }},

yasam:{b:'Yaşam Oyunu’nun da bir ışık hızı vardır',y:'Tümevarım',v:'Bir hücrenin sonraki hâli yalnız kendisine ve $8$ komşusuna bağlıdır.',g:r`$n$ adım sonraki hâli, başlangıçta çevresindeki $(2n+1)\times(2n+1)$ karenin **dışından** hiç etkilenmez.`,a:[
[r`$n=1$: kural zaten bunu söylüyor, $3\times3$ kare.`,'İlk domino.'],
[r`$n$ için doğru olsun. $n+1$ adım sonraki hâl, $n$ adım sonraki $3\times3$ komşuluğa bağlıdır.`,'Kuralı bir kez uygula.'],
[r`O dokuz hücrenin her biri kendi çevresindeki $(2n+1)\times(2n+1)$ kareye bağlı.`,'Tümevarım varsayımı.'],
[r`Karelerin birleşimi, kenarı iki büyük bir karedir: $(2n+3)\times(2n+3)$.`,'Her yöne bir hücre taşar. Zincir tamam.']],
s:'Bilgi adım başına en çok bir kare yol alır; oyunun meraklıları bu hıza “ışık hızı” der. Planör bunun dörtte biri hızla gider.'}
}); })();
