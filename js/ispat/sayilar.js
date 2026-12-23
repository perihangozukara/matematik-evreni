/* İspatlar: Sayı Gezegeni */
(function(){ 'use strict'; const r=String.raw;
SZ.ispat('sayilar',{
basamak:{b:'Her sayının onluk yazılışı vardır ve tektir',y:'Doğrudan',v:r`$n$ pozitif bir tam sayı. Rakamlar $0,1,\ldots,9$.`,g:r`$n=a_k10^k+\cdots+a_1\cdot10+a_0$ biçiminde, başı $0$ olmayan **tam bir** yazılış vardır.`,a:[
[r`$n$ yi $10$ a böl: $n=10q+a_0$, $0\le a_0\le9$.`,'Bölme teoremi: kalan vardır ve tektir.'],
[r`$q=0$ ise $n$ tek basamaklıdır, bitti. Değilse aynı işi $q$ ile yap, sonraki rakam $a_1$ çıkar.`,r`Son rakamı ayırınca geriye $q$ kalır.`],
[r`Bölümler her seferinde küçülür: $q\le\frac n{10}<n$. Sonunda $0$ olur. Demek yazılış **vardır**.`,'Pozitif tam sayılar sonsuza kadar küçülemez.'],
[r`Şimdi iki yazılış olsun: son rakamları $a_0$ ve $b_0$. İkisi de $n$ nin $10$ a bölümünden kalandır, öyleyse $a_0=b_0$.`,r`Son rakam dışındaki bütün terimler $10$ un katıdır. Kalan ise tektir.`],
[r`Son rakamı at, $10$ a böl. Aynı sayının bir basamak kısa iki yazılışı kaldı. Aynı düşünceyle $a_1=b_1$, sonra $a_2=b_2$… Yazılışlar aynıdır.`,'4. adımı baştan uygula.']],
s:r`İspatın hiçbir yerinde $10$ un özel bir yanı kullanılmadı. $2$ koyarsan bilgisayarın, $60$ koyarsan Sümerlerin sayı düzeni için aynı ispat geçerlidir.`},

toplama:{b:'Toplamanın sırası önemli değildir',y:'Tümevarım',v:r`Doğal sayılarda toplama iki kuralla kurulur:

$$a+0=a,\qquad a+(b+1)=(a+b)+1$$`,g:r`Her $a$ ve $b$ için $a+b=b+a$.`,a:[
[r`Önce $0+a=a$. Başlangıç: $0+0=0$. Zincir: $0+k=k$ ise $0+(k+1)=(0+k)+1=k+1$.`,'Kural yalnız sağdan $0$ eklemeyi söylüyordu. Soldan eklemeyi kendimiz gösterdik.'],
[r`Sonra $(a+1)+b=(a+b)+1$. $b=0$ için iki taraf da $a+1$ dir. $b$ için doğruysa:

$$(a+1)+(b+1)=((a+1)+b)+1=((a+b)+1)+1=(a+(b+1))+1$$`,'İkinci kural, varsayım, yine ikinci kural.'],
[r`Asıl cümle $b=0$ için doğru: $a+0=a=0+a$.`,'Birinci kural ve 1. adım.'],
[r`$a+b=b+a$ doğru olsun. O zaman

$$a+(b+1)=(a+b)+1=(b+a)+1=(b+1)+a$$`,'İkinci kural, varsayım, 2. adım.'],
[r`İlk domino düştü, her domino sonrakini düşürüyor. Her $b$ için $a+b=b+a$.`,'Tümevarım.']],
s:'Apaçık görünen bir cümlenin bile ispatı olur. Üstelik sıranın önemsiz olması şanstır: çıkarmada, bölmede ve matris çarpımında sıra önemlidir.'},

carpma:{b:'Dağılma özelliği',y:'Tümevarım',v:r`Çarpma şöyle kurulur:

$$a\cdot0=0,\qquad a\cdot(n+1)=a\cdot n+a$$`,g:r`$a(b+c)=ab+ac$`,a:[
[r`$c=0$ için doğru: $a(b+0)=ab=ab+a\cdot0$.`,'Çarpmanın ilk kuralı.'],
[r`$a(b+c)=ab+ac$ doğru olsun. $c$ yerine $c+1$ koy:

$$a(b+(c+1))=a((b+c)+1)=a(b+c)+a$$`,r`Çarpmanın ikinci kuralı: $b+c$ nin bir fazlası, bir tane daha $a$ demek.`],
[r`Varsayımı kullan: $=(ab+ac)+a=ab+(ac+a)$.`,'Toplarken parantezin yeri önemli değildir.'],
[r`$ac+a=a(c+1)$. Demek $a(b+(c+1))=ab+a(c+1)$.`,'Yine ikinci kural, tersinden.'],
[r`Zincir kuruldu: eşitlik her $c$ için doğrudur.`,'Tümevarım.']],
s:'Şekil aynı şeyi bir bakışta gösterir: büyük dikdörtgeni ikiye kesince alanı değişmez. Zihinden çarpmanın bütün hileleri bu tek özellikten çıkar.',
al:[-1.1,8.5,-1,4.3],c(S){ const a=3,b=5,c=3; S.p([[0,0],[b,0],[b,a],[0,a]],1,1); S.p([[b,0],[b+c,0],[b+c,a],[b,a]],2,2); for(let i=0;i<b+c;i++) for(let j=0;j<a;j++) S.c([i+.5,j+.5],.17,null,0,i<b?1:2,.95); S.y([-.1,a/2],'a','l'); S.y([b/2,-.05],'b','a'); S.y([b+c/2,-.05],'c','a'); S.v(1,()=>{ S.y([b/2,a+.1],'a · b','u'); S.y([b+c/2,a+.1],'a · c','u'); }); S.v(5,()=>S.p([[0,0],[b+c,0],[b+c,a],[0,a]],null,'m',4)); }},

bolme:{b:'Bölme teoremi: bölüm ve kalan vardır, tektir',y:'Çelişki',v:r`$a\ge0$ ve $b\ge1$ tam sayılar.`,g:r`$a=b\cdot q+r$ ve $0\le r<b$ koşulunu sağlayan **tam bir** $(q,r)$ çifti vardır.`,a:[
[r`$a,\;a-b,\;a-2b,\;\ldots$ dizisinin $0$ dan küçük olmayan terimlerine bak. En küçüğüne $r$ de: $r=a-bq$.`,r`En az bir terim var: $a$ nın kendisi. Doğal sayılardan oluşan her topluluğun en küçüğü vardır.`],
[r`$r<b$. Olmasaydı $r-b\ge0$ da dizide olurdu ve $r$’den küçüktü.`,r`$r$ en küçüktü: çelişki. Böylece çift **vardır**.`],
[r`İki çift olsun: $bq+r=bq'+r'$, $r\ge r'$. O zaman $b(q'-q)=r-r'$.`,'Terimleri taraf tarafa taşı.'],
[r`$0\le r-r'<b$ ve $r-r'$, $b$ nin bir katı. Bu aralıkta $b$ nin tek katı $0$’dır.`,r`$r<b$ ve $r'\ge0$.`],
[r`$r=r'$, sonra $q=q'$. Çift **tektir**.`,r`$b\neq0$.`]],
s:r`$b=0$ neden yasak? $a-0,\;a-0,\ldots$ dizisi hiç küçülmez, 2. adım çöker. Sıfıra bölmenin anlamsızlığı tam burada görünür.`,
al:[-1,18.8,-3.2,4.6],c(S){ const a=17,b=5; S.ok([-.6,0],[18,0],'s',2); for(let i=0;i<=17;i++) S.d([[i,-.18],[i,.18]],'s',2); for(let i=0;i<3;i++){ const u=a-i*b,v=u-b; S.v(1,()=>{ S.e(x=>1.7*Math.sin(Math.PI*(x-v)/b),v,u,1,3); S.y([(u+v)/2,1.75],'−5','u'); }); } S.n([17,0],'a = 17','a',1); S.v(1,()=>S.n([2,0],'r = 2','a',2,7)); S.y([5,-.1],'5','a','s',.9); S.y([0,-.1],'0','a','s',.9); }},

negatif:{b:'Eksinin eksisi ve eksiyle çarpma',y:'Doğrudan',v:r`$-x$, $x$ ile toplamı $0$ olan sayıdır. Toplama, çarpma ve dağılma kuralları eksi sayılarda da sürsün.`,g:r`$a-(-b)=a+b$ ve $(-a)\cdot b=-(ab)$`,a:[
[r`Bir sayının tersi tektir: $x+y=0$ ve $x+z=0$ ise

$$y=y+(x+z)=(y+x)+z=z$$`,r`$0$ eklemek bir şey değiştirmez, parantez kaydırılabilir.`],
[r`$(-b)+b=0$. Bu cümle aynı zamanda “$-b$ nin tersi $b$’dir” der: $-(-b)=b$.`,'Ters tek olduğu için başka bir seçenek yok.'],
[r`$a-(-b)=a+(-(-b))=a+b$.`,'Çıkarmak, tersini eklemektir.'],
[r`$0\cdot b=0$. Çünkü $0\cdot b=(0+0)\cdot b=0\cdot b+0\cdot b$; iki taraftan bir $0\cdot b$ çıkar.`,'Dağılma.'],
[r`$ab+(-a)b=(a+(-a))\cdot b=0\cdot b=0$.`,'Yine dağılma.'],
[r`Demek $(-a)b$, $ab$ nin tersidir: $(-a)b=-(ab)$.`,'1. adım: ters tektir.']],
s:'Eksi sayıların kuralları keyfî değildir. Eski kurallar bozulmasın dersen başka bir seçenek kalmaz.'},

kesir:{b:'Kesirlerde toplama ve çarpma formülü',y:'Doğrudan',v:r`$b\neq0$, $d\neq0$. $\frac ab$, $b$ ile çarpılınca $a$ veren tek sayıdır.`,g:r`$\frac ab+\frac cd=\frac{ad+bc}{bd}$ ve $\frac ab\cdot\frac cd=\frac{ac}{bd}$`,a:[
[r`$x=\frac ab$ ve $y=\frac cd$ de. O zaman $bx=a$ ve $dy=c$.`,'Kesrin tanımı.'],
[r`Toplamı $bd$ ile çarp:

$$bd(x+y)=d(bx)+b(dy)=ad+bc$$`,'Dağılma ve 1. adım.'],
[r`$bd\neq0$. Öyleyse $x+y$, $bd$ ile çarpılınca $ad+bc$ veren sayıdır: $\frac{ad+bc}{bd}$.`,'Tanımı bu kez tersinden oku.'],
[r`Çarpım için: $bd\cdot xy=(bx)(dy)=ac$, demek $xy=\frac{ac}{bd}$.`,'Aynı yol.']],
s:r`“Payları topla, paydaları topla” neden yanlış? $\frac12+\frac12$ sana $\frac24$, yani yarım verirdi. İki yarımın bir bütün olduğunu biliyorsun.`},

yuzde:{b:'Zammı geri alan indirim, zamdan küçüktür',y:'Doğrudan',v:r`Fiyat $A>0$, zam oranı %$p$, $p>0$.`,g:r`Eski fiyata döndüren indirim oranı $x=\frac{100p}{100+p}$ ve $x<p$.`,a:[
[r`Zamlı fiyat $A\left(1+\frac p{100}\right)$.`,'Değişim bir çarpmadır.'],
[r`%$x$ indirimle başa dönülsün:

$$A\left(1+\frac p{100}\right)\left(1-\frac x{100}\right)=A$$`,'İndirim de bir çarpmadır, zamlı fiyata uygulanır.'],
[r`$A$ sadeleşir: $1-\frac x{100}=\frac{100}{100+p}$.`,r`$A\neq0$ ve $1+\frac p{100}=\frac{100+p}{100}$.`],
[r`$x=100-\frac{10000}{100+p}=\frac{100p}{100+p}$.`,'Paydayı eşitle.'],
[r`$x=p\cdot\frac{100}{100+p}<p$.`,r`$p>0$ iken $\frac{100}{100+p}<1$.`]],
s:r`%$25$ zammı %$20$ indirim siler, %$100$ zammı %$50$. Fiyatın kendisi hiç işe karışmadı: sonuç her fiyat için aynıdır.`},

asal:{b:'Asal sayılar bitmez',y:'Çelişki',v:r`Asal: $1$’den büyük, yalnız $1$ e ve kendisine bölünen sayı.`,g:'Hangi sonlu asal listesini verirsen ver, listede olmayan bir asal vardır.',a:[
[r`Listen $p_1,p_2,\ldots,p_k$ olsun. Hepsini çarp, bir ekle:

$$N=p_1p_2\cdots p_k+1$$`,'Öklid’in hamlesi.'],
[r`$N$ nin $1$’den büyük en küçük bölenine $q$ de. $q$ asaldır.`,r`$q$ nun $1$ ile kendisi arasında bir böleni olsaydı $N$ yi de bölerdi ve daha küçük olurdu.`],
[r`$q$ listede olsun. O zaman $q$ hem $p_1p_2\cdots p_k$ yı hem $N$ yi böler.`,'Karşıtını varsaydık.'],
[r`Öyleyse farklarını da böler: $N-p_1p_2\cdots p_k=1$. Ama $1$ i hiçbir asal bölmez.`,'Çelişki.'],
[r`$q$ listede **yok**. Her liste eksiktir.`,'Asallar sonsuzdur.']],
s:r`Dikkat: $N$ nin kendisi asal olmak zorunda değil. $2\cdot3\cdot5\cdot7\cdot11\cdot13+1=30031=59\cdot509$. Yeni asallar $N$ nin **bölenleridir**.`},

asal2:{b:'Asal çarpanlara ayırma tektir',y:'Doğrudan',v:r`$n\ge2$ bir tam sayı.`,g:r`$n$ asalların çarpımıdır ve bu çarpım, sıra dışında tektir.`,a:[
[r`$n$ yi en küçük asal bölenine böl. Çıkan sayıyla sürdür. Sayılar küçüldüğü için $1$’de durursun: çarpım **vardır**.`,'Bir önceki ispatın 2. adımı.'],
[r`Anahtar: $p$ asal, $p\mid ab$ ve $p\nmid a$ ise $p\mid b$. Çünkü $px+ay=1$ olan tam sayılar vardır; $b$ ile çarp:

$$b=pbx+(ab)y$$`,r`$p$ ile $a$ aralarında asaldır; Öklid algoritmasını tersinden okuyunca $x$ ve $y$ çıkar. Sağdaki iki terim de $p$ ye bölünür.`],
[r`İki çarpım olsun: $p_1\cdots p_k=q_1\cdots q_m$. $p_1$ sağdaki çarpımı böler, öyleyse bir $q_j$ yi böler, demek $p_1=q_j$.`,r`2. adım. $q_j$ asal olduğu için böleni yalnız $1$ ve kendisi.`],
[r`Eşit olanları sadeleştir, sürdür. Bir taraf önce bitemez, çünkü $1$, asalların çarpımı değildir. Listeler aynıdır.`,'Aynı adımı tekrarla.']],
s:r`$1$ neden asal sayılmaz? Sayılsaydı $6=2\cdot3=1\cdot2\cdot3=1\cdot1\cdot2\cdot3$ olur, teklik bozulurdu.`},

ebob:{b:'EBOB ile EKOK’un çarpımı, sayıların çarpımıdır',y:'Doğrudan',v:r`$a$ ve $b$ pozitif tam sayı, $d=\text{EBOB}(a,b)$.`,g:r`$\text{EBOB}(a,b)\cdot\text{EKOK}(a,b)=ab$`,a:[
[r`$a=dm$, $b=dn$ yaz. $m$ ile $n$ aralarında asaldır.`,r`Ortak bir $k>1$ kalsaydı $dk$ daha büyük bir ortak bölen olurdu.`],
[r`$K=dmn$ ortak bir kattır: $K=an=bm$.`,'İkisine de bölünür.'],
[r`Herhangi bir ortak kat $M=as=bt$ olsun. $d$ yi sadeleştir: $ms=nt$.`,r`$dms=dnt$.`],
[r`$n$, $ms$ yi böler ama $m$ ile ortak çarpanı yok. Demek $n\mid s$, öyleyse $s\ge n$.`,'Asal çarpanlara ayırmanın tekliği.'],
[r`$M=as\ge an=K$. En küçük ortak kat $K$’dır.`,'Her ortak kat en az bu kadar.'],
[r`$d\cdot K=d\cdot dmn=(dm)(dn)=ab$.`,'1. adım.']],
s:r`Üç sayıda bu formül **çalışmaz**: $2,2,2$ için EBOB $2$, EKOK $2$, çarpımları $4$. Oysa $2\cdot2\cdot2=8$.`},

us:{b:'Üsler toplanır, öyleyse sıfırıncı kuvvet birdir',y:'Tümevarım',v:r`$a\neq0$, $a^1=a$ ve $a^{n+1}=a^n\cdot a$.`,g:r`$a^m\cdot a^n=a^{m+n}$. Kural $0$’da ve eksi üslerde de sürsün istersek $a^0=1$ ve $a^{-n}=\frac1{a^n}$ olmak **zorundadır**.`,a:[
[r`$n=1$: $a^m\cdot a^1=a^{m+1}$.`,'Tanımın kendisi.'],
[r`$n$ için doğru olsun:

$$a^m\cdot a^{n+1}=(a^m\cdot a^n)\cdot a=a^{m+n}\cdot a=a^{m+n+1}$$`,'Tanım, varsayım, yine tanım.'],
[r`Kural bütün pozitif üslerde doğru.`,'Tümevarım.'],
[r`$a^m\cdot a^0=a^{m+0}=a^m$ olsun istiyoruz. $a^m$ ye böl: $a^0=1$.`,r`$a\neq0$ olduğu için bölebiliriz.`],
[r`$a^n\cdot a^{-n}=a^0=1$, demek $a^{-n}=\frac1{a^n}$.`,'Aynı istek, eksi üsle.']],
s:r`$a^0=1$ bir keşif değil, zorunlu bir **tanımdır**: kural bozulmasın diye başka seçeneğimiz yok. $a=0$ iken 4. adımdaki bölme yapılamaz.`},

kok:{b:'Çarpımın kökü, köklerin çarpımıdır',y:'Doğrudan',v:r`$a,b\ge0$. $\sqrt x$, karesi $x$ olan ve $0$ dan küçük **olmayan** sayıdır.`,g:r`$\sqrt{ab}=\sqrt a\cdot\sqrt b$ ve her $x$ için $\sqrt{x^2}=|x|$`,a:[
[r`Kareleri eşit, eksi olmayan iki sayı eşittir: $u^2=v^2$ ise $(u-v)(u+v)=0$. Ya $u=v$ ya da $u+v=0$; ikincisinde de ikisi $0$’dır.`,r`$u,v\ge0$. Bir çarpım $0$ ise çarpanlardan biri $0$’dır.`],
[r`$\left(\sqrt a\cdot\sqrt b\right)^2=\left(\sqrt a\right)^2\left(\sqrt b\right)^2=ab$.`,'Çarpmada sıra değişebilir.'],
[r`$\sqrt a\cdot\sqrt b\ge0$ ve $\sqrt{ab}\ge0$. İkisinin de karesi $ab$, demek eşitler.`,'1. adım.'],
[r`$|x|\ge0$ ve $|x|^2=x^2$, demek $\sqrt{x^2}=|x|$.`,'Yine 1. adım.']],
s:r`Hipotezi unutursan: $\sqrt{-1}\cdot\sqrt{-1}=-1$, ama $\sqrt{(-1)(-1)}=1$. Eksi sayılarda formül **yanlıştır**.`}
}); })();
