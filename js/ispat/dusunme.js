/* İspatlar: Düşünme sanatı */
(function(){ 'use strict'; const r=String.raw;
SZ.ispat('dusunme',{
onerme:{b:'De Morgan kuralları',y:'Hâllere ayırma',v:r`$p$ ve $q$ birer önerme: her biri ya doğru (D) ya yanlış (Y).`,g:r`$\neg(p\land q)\equiv\neg p\lor\neg q$`,a:[
[r`Dört olasılık var: DD, DY, YD, YY.`,r`İki önerme, ikişer değer: $2\cdot2=4$.`],
[r`$p\land q$ sırayla D, Y, Y, Y. Değili: **Y, D, D, D**.`,'“Ve” yalnız ikisi de doğruysa doğrudur.'],
[r`$\neg p\lor\neg q$ sırayla **Y, D, D, D**.`,r`“Veya” yalnız ikisi de yanlışsa yanlıştır; bu da $p$ ve $q$ nun ikisi de doğruyken olur.`],
[r`Dört satırın dördü de aynı: iki cümle denktir.`,'Hiçbir hâl kalmadı.'],
[r`$p$ yerine $\neg p$, $q$ yerine $\neg q$ koy, iki yanın değilini al: $\neg(p\lor q)\equiv\neg p\land\neg q$.`,'İkinci kural birincisinden bedava gelir.']],
s:'“Hem ucuz hem iyi” cümlesinin karşıtı “hem pahalı hem kötü” değildir. “Pahalı **ya da** kötü”dür.'},

kume:{b:'Üç kümenin birleşimini saymak',y:'Sayma',v:r`$A$, $B$, $C$ sonlu kümeler.`,g:r`$$s(A\cup B\cup C)=s(A)+s(B)+s(C)$$

$$-s(A\cap B)-s(A\cap C)-s(B\cap C)$$

$$+s(A\cap B\cap C)$$`,a:[
[r`Birleşimden tek bir eleman seç. Sağ tarafta **kaç kez** sayıldığına bakacağız.`,'Her eleman net bir kez sayılıyorsa eşitlik doğrudur.'],
[r`Yalnız bir kümedeyse: $1$ kez.`,'İkili kesişimlerde yok.'],
[r`Tam iki kümedeyse: $2-1=1$ kez.`,'İki kümede sayıldı, bir ikili kesişimde çıkarıldı.'],
[r`Üçünde birden ise: $3-3+1=1$ kez.`,'Üç küme, üç ikili kesişim, bir üçlü kesişim.'],
[r`Hiçbirinde yoksa $0$ kez. Demek sağ taraf, birleşimdeki her elemanı tam bir kez sayar.`,'İki taraf aynı şeyi sayıyor.']],
s:r`Dört kümede işaretler $+,-,+,-$ diye sürer. $4-6+4-1=1$: Pascal üçgeninin satırları, işaretli toplanınca hep $0$ verir.`,
al:[-2.3,2.3,-1.75,2.05],c(S){ const R=1.05,A=[-.6,.45],B=[.6,.45],C=[0,-.55]; S.c(A,R,1,3,1,.24); S.c(B,R,2,3,2,.24); S.c(C,R,3,3,3,.24); S.y([-1.45,1.25],'A','u'); S.y([1.45,1.25],'B','u'); S.y([1.15,-1.2],'C','r'); const k=S.k; const N=(p,s)=>S.y(p,s,'o','m',.95); S.v(2,()=>{ N([-1.05,.65],'1'); N([1.05,.65],'1'); N([0,-1.1],'1'); }); S.v(3,()=>{ N([0,.95],'2−1'); N([-.68,-.18],'2−1'); N([.68,-.18],'2−1'); }); S.v(4,()=>N([0,.12],'3−3+1')); }},

tumevarim:{b:'Karelerin toplamı',y:'Tümevarım',v:r`$n\ge1$ tam sayı.`,g:r`$1^2+2^2+\cdots+n^2=\frac{n(n+1)(2n+1)}6$`,a:[
[r`$n=1$: sol $1$, sağ $\frac{1\cdot2\cdot3}6=1$. İlk domino düştü.`,'Başlangıç adımı.'],
[r`$n$ için doğru olsun.`,'Tümevarım varsayımı. İspatlamıyoruz, ödünç alıyoruz.'],
[r`İki tarafa $(n+1)^2$ ekle:

$$\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{(n+1)(2n^2+7n+6)}6$$`,r`$(n+1)$ parantezi: $n(2n+1)+6(n+1)=2n^2+7n+6$.`],
[r`$2n^2+7n+6=(n+2)(2n+3)$.`,'Çarpanlara ayır.'],
[r`Çıkan $\frac{(n+1)(n+2)(2n+3)}6$, formülün $n+1$ için hâlidir. Zincir tamam.`,r`Formülde $n$ yerine $n+1$ koy, aynısı.`]],
s:r`Tümevarım bir formülü **doğrular** ama nereden geldiğini söylemez. Bu formül integral dersinde karşına çıkacak: $x^2$ nin altındaki alanın $\frac13$ olması bu toplamdan gelir.`},

celiski:{b:'Karekök 2 bir kesir değildir',y:'Çelişki',v:r`$\sqrt2$, karesi $2$ olan pozitif sayı.`,g:r`$\sqrt2=\frac pq$ olan tam sayılar **yoktur**.`,a:[
[r`Tersini varsay: $\sqrt2=\frac pq$ ve kesir sadeleşmiş olsun.`,'Her kesir sadeleştirilebilir.'],
[r`Karesini al: $p^2=2q^2$. $p^2$ çift, demek $p$ çift.`,'Tek sayının karesi tektir.'],
[r`$p=2k$ yaz: $4k^2=2q^2$, yani $q^2=2k^2$. Demek $q$ da çift.`,'Aynı neden.'],
[r`$p$ de $q$ da çiftse kesir sadeleşmemiştir. **Çelişki.**`,'1. adımda sadeleşmiş demiştik.'],
[r`Varsayım yanlış. $\sqrt2$ irrasyoneldir.`,'Geriye başka seçenek kalmadı.']],
s:r`Aynı ispatı $\sqrt4$ için dene: $p^2=4q^2$ yalnız $p$ nin çift olduğunu söyler, $q$ hakkında bir şey söylemez. Çelişki çıkmaz; çıkmamalı da, çünkü $\sqrt4=2$.`},

guvercin:{b:'Güvercin yuvası ilkesi',y:'Çelişki',v:r`$N$ nesne $k$ kutuya konuyor.`,g:r`En az bir kutuda en az $\left\lceil\frac Nk\right\rceil$ nesne vardır.`,a:[
[r`Tersini varsay: her kutuda en çok $\left\lceil\frac Nk\right\rceil-1$ nesne olsun.`,'“En az bir kutuda …” cümlesinin değili “hiçbir kutuda …”dır.'],
[r`$\left\lceil\frac Nk\right\rceil-1<\frac Nk$.`,'Yukarı yuvarlamak birden az ekler.'],
[r`Toplam nesne sayısı $k\cdot\frac Nk=N$’den **küçük** çıkar.`,r`$k$ kutunun hepsini topla.`],
[r`Ama $N$ nesne vardı. Çelişki.`,'Varsayım yanlış.']],
s:'İlke, nesnenin hangi kutuda olduğunu söylemez; yalnız böyle bir kutunun **var olduğunu** söyler.'},

guvercin2:{b:'Biri öbürünü mutlaka böler',y:'Doğrudan',v:r`$1,2,\ldots,2n$ içinden $n+1$ sayı seçiliyor.`,g:'Seçilenler arasında, biri öbürünü bölen iki sayı vardır.',a:[
[r`Her sayıyı $2^a\cdot m$ biçiminde yaz, $m$ tek olsun.`,r`$2$ ye bölünebildiği kadar böl.`],
[r`$m$ yalnız $1,3,5,\ldots,2n-1$ olabilir: $n$ tane.`,'Kutularımız bunlar.'],
[r`$n+1$ sayı, $n$ kutu. İki sayının $m$ si aynıdır: $2^am$ ve $2^bm$, $a<b$.`,'Güvercin yuvası ilkesi.'],
[r`$2^am$, $2^bm$ yi böler.`,r`Bölüm $2^{b-a}$.`]],
s:r`$n+1$ yerine $n$ yetmez: $n+1,n+2,\ldots,2n$ sayılarından hiçbiri öbürünü bölmez. Hipotez tam sınırda duruyor.`},

moduler:{b:'Fermat’nın küçük teoremi',y:'Sayma',v:r`$p$ asal ve $p\nmid a$.`,g:r`$a^{p-1}\equiv1\;(\text{mod }p)$`,a:[
[r`$a,2a,3a,\ldots,(p-1)a$ sayılarına bak. Hiçbirinin $p$ ye bölümünden kalan $0$ değildir.`,r`$p\mid ka$ olsaydı $p\mid k$ ya da $p\mid a$ olurdu. Asal olmak burada kullanıldı.`],
[r`Kalanlar hep farklıdır: $ia\equiv ja$ ise $p\mid(i-j)a$, demek $i=j$.`,r`$|i-j|<p$.`],
[r`Demek kalanlar $1,2,\ldots,p-1$ in **karıştırılmış** hâlidir.`,r`$p-1$ farklı kalan, $p-1$ yer.`],
[r`Hepsini çarp: $(p-1)!\cdot a^{p-1}\equiv(p-1)!$`,'Karıştırmak çarpımı değiştirmez.'],
[r`$(p-1)!$, $p$ ye bölünmez; sadeleştir: $a^{p-1}\equiv1$.`,'Yine asal olmak.']],
s:r`$p=4$ asal değil: $3^3=27\equiv3$, $1$ değil. RSA şifresinin açılması bu teoreme dayanır.`},

sonsuz:{b:'Çiftler, sayılardan daha çok değildir',y:'İnşa',v:r`$a$ ve $b$ doğal sayı ($0,1,2,\ldots$).`,g:r`$f(a,b)=2^a(2b+1)-1$ kuralı, çiftlerle doğal sayıları **bire bir** eşler.`,a:[
[r`Bir $n$ al. $n+1\ge1$ sayısını $2$ ye bölünebildiği kadar böl: $n+1=2^a\cdot(\text{tek sayı})$.`,'Bölme sonunda durur.'],
[r`Tek sayı $2b+1$ biçimindedir. Demek $n=f(a,b)$: hiçbir sayı açıkta kalmadı.`,'Örten.'],
[r`$a$ ve tek kısım $n$’den **tek** biçimde bulunur: iki farklı çift aynı sayıya gitmez.`,'Birebir: asal çarpanlara ayırma tektir.'],
[r`Eşleme tamam: $\mathbb N\times\mathbb N$ ile $\mathbb N$ aynı büyüklükte.`,'Kümelerde “eşit büyüklük” bire bir eşleme demektir.'],
[r`Pozitif bir kesir $\frac pq$ bir çifttir. Demek kesirler de **sayılabilir**.`,'Çiftlerin bir parçası, doğal sayıların bir parçasıyla eşleşir.']],
s:r`$f(0,0)=0$, $f(1,0)=1$, $f(0,1)=2$, $f(2,0)=3$… Hilbert’in otelinde sonsuz otobüsün her birinde sonsuz yolcu varsa, yolcuları odalara dağıtan kural budur.`},

cantor:{b:'Gerçek sayılar listelenemez',y:'Çelişki',v:r`$0$ ile $1$ arasındaki sayıların **herhangi** bir listesi: $r_1,r_2,r_3,\ldots$`,g:'Listede olmayan bir sayı vardır.',a:[
[r`$r_n$ in virgülden sonraki $n$. basamağına $d_n$ de.`,'Köşegendeki basamaklar.'],
[r`Yeni bir $x$ kur: $n$. basamağı, $d_n=5$ ise $6$; değilse $5$.`,'Köşegenle her yerde anlaşmazlık.'],
[r`$x$, $0$ ile $1$ arasındadır ve tek bir yazılışı vardır.`,r`Basamakları yalnız $5$ ve $6$; $0{,}4999\ldots=0{,}5$ gibi iki yazılış derdi yok.`],
[r`$x\neq r_n$, **her** $n$ için.`,r`$n$. basamakları farklı.`],
[r`Demek liste eksik. Liste nasıl yapılırsa yapılsın eksik kalır.`,'Listeyi baştan “herhangi bir liste” diye seçmiştik.']],
s:r`“O zaman $x$ i de listeye ekle” dersen, yeni liste için yeni bir $x$ kurarım. Sonsuzun da büyüğü var.`,
al:[-2.3,8.4,-7.6,.9],c(S){ const R=['3141592','7182818','5555555','4142135','6931471','5772156','2502907']; R.forEach((s,i)=>{ S.y([-.15,-i],'r'+'₁₂₃₄₅₆₇'[i]+' = 0,','l','s'); [...s].forEach((c,j)=>{ if(i===j&&S.k>=1) S.c([j+.75,-i],.42,1,2.5,1,.3); S.y([j+.75,-i],c,'o',i===j&&S.k>=1?'m':'s',1.15); }); S.y([7.85,-i],'…','o','s'); }); S.v(2,()=>{ S.y([-.15,-6.95],'x = 0,','l','2'); R.forEach((s,j)=>S.y([j+.75,-6.95],s[j]==='5'?'6':'5','o','2',1.25)); }); }},

polya:{b:'Köşeleri kesik satranç tahtası',y:'Değişmez',v:r`$8\times8$ tahtanın karşılıklı iki köşesi kesilmiş: $62$ kare. Bir domino, yan yana iki kareyi kapatır.`,g:r`$31$ dominoyla tahta **kaplanamaz**.`,a:[
[r`Tahtayı satranç tahtası gibi boya. Her domino bir açık, bir koyu kare kapatır.`,'Yan yana kareler farklı renktedir.'],
[r`$31$ domino tam $31$ açık, $31$ koyu kare kapatır.`,'Nasıl dizersen diz, bu değişmez.'],
[r`Karşılıklı köşeler **aynı** renktedir.`,r`Birinden öbürüne $7+7=14$ adım gidilir; her adımda renk değişir, $14$ çift.`],
[r`Kesik tahtada bir renkten $32$, öbüründen $30$ kare kalır.`,r`$32$ den ikisi gitti.`],
[r`$31\neq32$. Kaplama imkânsız.`,'Değişmez, izin vermiyor.']],
s:'Bilgisayara denetseydin milyarlarca dizilişi denerdi. Boya, soruda yoktu; ispatı bulan onu kendisi ekledi. Yardımcı fikir dediğimiz şey budur.',
al:[-.4,8.4,-.4,8.4],c(S){ for(let i=0;i<8;i++) for(let j=0;j<8;j++){ if((i===0&&j===0)||(i===7&&j===7)) continue; const c=(i+j)%2; S.p([[i,j],[i+1,j],[i+1,j+1],[i,j+1]],S.k?(c?1:'m'):'s','c',1,S.k?(c?.5:.12):.12); } S.v(1,()=>{ [[2,3,1,0],[5,5,0,1],[3,6,1,0],[1,1,0,1]].forEach(([x,y,a,b])=>S.p([[x+.14,y+.14],[x+1+a-.14,y+.14],[x+1+a-.14,y+1+b-.14],[x+.14,y+1+b-.14]],2,2,3,.45)); }); S.v(3,()=>{ S.p([[0,0],[1,0],[1,1],[0,1]],null,3,3); S.p([[7,7],[8,7],[8,8],[7,8]],null,3,3); }); }}
}); })();
