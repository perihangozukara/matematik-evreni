/* İspatlar: hipotezlerin bugün kanıtlanabilen parçaları */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin,u=(a,k=1)=>[k*co(a),k*si(a)];
SZ.ispat('hipotez',{
riemann:{b:'Euler çarpımı: zeta, asallardan örülüdür',y:'Doğrudan',v:r`$\zeta(s)=1+\frac1{2^s}+\frac1{3^s}+\cdots$ ve $s$ nin gerçek kısmı $\sigma>1$.`,g:r`$\zeta(s)=\prod_p\frac1{1-p^{-s}}$ (bütün asallar) ve burada $\zeta(s)\neq0$.`,a:[
[r`Her asal için $\frac1{1-p^{-s}}=1+\frac1{p^s}+\frac1{p^{2s}}+\cdots$`,r`Geometrik seri; $|p^{-s}|<1$.`],
[r`$N$ ye kadarki asallar için bu serileri çarp. Asal çarpanları $N$ yi geçmeyen her $n$, tam **bir kez** $\frac1{n^s}$ olarak belirir.`,'Her sayı asal çarpanlarına tek biçimde ayrılır.'],
[r`$\zeta(s)$’den farkı en çok $\sum_{n>N}\frac1{n^\sigma}$. $N\to\infty$ iken $0$ olur.`,r`$1,2,\ldots,N$ in hepsi listededir; $\sigma>1$ iken seri yakınsar.`],
[r`Sıfır olamaz: $\zeta(s)\prod_{p\le N}(1-p^{-s})$, $1$ ile kalan terimlerin toplamıdır. $N$ büyükse kalan $1$’den küçüktür, toplam $0$ olamaz.`,r`Çarpmak, $N$ ye kadarki asallara bölünen bütün terimleri siler.`]],
s:r`Hipotez, $0$ ile $1$ arasındaki şeridi sorar; bu ispat o şeridin **sağ yanında** sıfır olmadığını gösterir. Şeridin tam ortası için duyurulan ispat ise milyonlarca satırlık bir bilgisayar metnidir, buraya sığmaz ve biz onu denetlemedik.`},

ikiz:{b:'İkizlerin yeri ve asalsız uzun yollar',y:'Hâllere ayırma',v:r`$p$ ve $p+2$ asal, $p>3$.`,g:r`İkizlerin ortasındaki sayı $6$ ya bölünür. Ayrıca istediğin kadar uzun, hiç asal içermeyen aralıklar vardır.`,a:[
[r`Üç ardışık sayı $p,\,p+1,\,p+2$’den biri $3$ e bölünür. $p$ ve $p+2$ asal ve $3$’ten büyük; bölünen $p+1$’dir.`,'Üç ardışık sayının tam biri 3’ün katıdır.'],
[r`$p$ tek, demek $p+1$ çift. Hem $2$ ye hem $3$ e bölünür: $p+1=6k$.`,'Birinci cümle bitti.'],
[r`İkinci cümle: $n\ge2$ için $n!+2,\;n!+3,\;\ldots,\;n!+n$ sayılarına bak.`,r`$n-1$ ardışık sayı.`],
[r`$n!+k$, $k$ ya bölünür ve $k$’dan büyüktür: asal değildir.`,r`$k\le n$ olduğu için $k\mid n!$.`]],
s:'Bir yanda asalların keyfî uzun yollarca kaybolduğu kesin; öbür yanda, ikizlerin yine de sonsuza kadar geldiği sanılıyor. İkisi çelişmez.'},

goldbach:{b:'Güçlü sanı doğruysa zayıfı bedavadır',y:'Doğrudan',v:r`Goldbach sanısı: $2$’den büyük her çift sayı iki asalın toplamıdır.`,g:r`$5$’ten büyük her tek sayı **üç** asalın toplamıdır.`,a:[
[r`$n>5$ tek olsun. $n-3$ çifttir ve $2$’den büyüktür.`,'Tek eksi tek çifttir.'],
[r`Sanıya göre $n-3=p+q$.`,'Hipotez.'],
[r`$n=3+p+q$.`,r`$3$ asal.`]],
s:'Bu, “öyleyse” ispatıdır: hipotezin doğru olduğunu söylemez, doğruysa ne çıkacağını söyler. Zayıf hâli 2013’te Helfgott, güçlü hâline dayanmadan kanıtladı.'},

collatz:{b:'Her dört sayının üçü hemen küçülür',y:'Hâllere ayırma',v:'Kural: çiftse ikiye böl; tekse üç katının bir fazlası.',g:r`Kurala uymayan bir sayı varsa, bunların **en küçüğü** $4k+3$ biçimindedir.`,a:[
[r`En küçük karşı örnek $m$ olsun. Yolculuğu hiçbir zaman $m$’den küçük bir sayıya inmez.`,r`İnseydi o küçük sayı $1$ e giderdi, $m$ de giderdi.`],
[r`$m$ çift olamaz: hemen $\frac m2<m$ olur.`,'İlk adım.'],
[r`$m=4k+1$, $k\ge1$ olamaz:

$$4k+1\to12k+4\to6k+2\to3k+1<4k+1$$`,'Üç adımda daha küçük.'],
[r`$m=1$ zaten $1$’dir. Geriye yalnız $m=4k+3$ kaldı.`,'Bütün hâller bitti.']],
s:r`Aynı düşünceyi $8$, $16$, $32$ ye göre kalanlarla sürdürürsen, giderek daha çok sayıyı elersin. Ama hiçbir aşamada **hepsini** eleyemezsin; zorluk burada.`},

pnp:{b:'Bir tek anahtar bütün kapıları açar',y:'Doğrudan',v:r`$P$: çabuk **çözülen** sorular. $NP$: çözümü çabuk **denetlenen** sorular. NP-tam: $NP$’de olan ve $NP$’deki her sorunun çabucak ona çevrilebildiği soru.`,g:r`$P\subseteq NP$. Ayrıca tek bir NP-tam soru $P$’de çıkarsa $P=NP$ olur.`,a:[
[r`$P$’deki bir soruyu denetlemek için verilen çözüme bakma, kendin çabucak çöz. Demek soru $NP$’dedir.`,'Çözmek, denetlemenin bir yoludur.'],
[r`$X$ NP-tam ve $P$’de olsun. $NP$’den herhangi bir $Y$ al.`,'Hipotez.'],
[r`$Y$ yi çabucak $X$ e çevir, $X$ i çabucak çöz.`,'NP-tam olmanın ve $P$’de olmanın anlamı.'],
[r`İki “çabuk” art arda yine çabuktur: $Y$ de $P$’dedir. Demek $NP\subseteq P$.`,'Polinomun polinomu yine polinomdur.']],
s:'Bir çizgede bütün noktalardan bir kez geçen yol, büyük sudoku, ders programı yapmak… Yüzlercesi NP-tamdır. Birini çabucak çözen, hepsini çözer. Cook 1971’de böyle soruların var olduğunu kanıtladı.'},

navier:{b:'Akışkanın enerjisi artamaz',y:'Değişmez',v:r`$\vec u_t+(\vec u\cdot\nabla)\vec u=-\nabla p+\nu\Delta\vec u$ ve $\text{div}\,\vec u=0$. Dış kuvvet yok; akış pürüzsüz ve uzakta hızla sönüyor.`,g:r`$E=\frac12\int|\vec u|^2$ hiç artmaz.`,a:[
[r`Denklemi $\vec u$ ile iç çarp ve bütün uzayda topla: sol taraf $E'$ artı bir taşınma terimi.`,r`$\vec u\cdot\vec u_t=\left(\frac12|\vec u|^2\right)_t$.`],
[r`Taşınma terimi $0$: $\int\vec u\cdot\nabla\frac{|\vec u|^2}2=-\int\frac{|\vec u|^2}2\,\text{div}\,\vec u=0$.`,'Kısmi integral; akışkan sıkışmıyor.'],
[r`Basınç terimi de $0$: $-\int\vec u\cdot\nabla p=\int p\,\text{div}\,\vec u=0$.`,'Aynı neden.'],
[r`Sürtünme: $\nu\int\vec u\cdot\Delta\vec u=-\nu\int|\nabla\vec u|^2\le0$. Demek $E'\le0$.`,'Kısmi integral; kare eksi olmaz.']],
s:r`Öyleyse sorun nerede? Toplam enerji sınırlı kalırken, bir **noktadaki** hız yine de sonsuza gidebilir: enerji gittikçe küçülen bir yere sıkışırsa. Milyon dolarlık soru, bunun olup olmadığıdır.`},

kare:{b:'Her kapalı eğride bir dikdörtgen vardır',y:'Çelişki',v:'Düzlemde kendini kesmeyen, sürekli kapalı bir eğri (ne kadar pürüzlü olursa olsun).',g:r`Üzerinde bir **dikdörtgenin** dört köşesi vardır (Vaughan, 1977).`,a:[
[r`Eğriden sırasız bir $\{P,Q\}$ çifti al. Uzayda bir nokta işaretle: düzlemde $PQ$ nun orta noktası, yükseklik $|PQ|$.`,'Her çifte bir nokta.'],
[r`İki **farklı** çift aynı noktaya giderse orta noktaları ve uzunlukları aynıdır: köşegenleri eşit ve birbirini ortalayan dörtgen, yani dikdörtgen.`,'Aradığımız şey bu.'],
[r`Sırasız çiftlerin yüzeyi bir **Möbius şerididir**; kenarı $P=Q$ olan çiftlerdir ve eğrinin kendisine oturur.`,r`Çemberde $(P,Q)$ ile $(Q,P)$ yi yapıştır: şerit bir kez burkulur.`],
[r`Hiç dikdörtgen olmasaydı, şerit uzayda kendini kesmeden dururdu, düzleme yalnız kenarında değerdi. Eğrinin içini kapak gibi ekle: kendini kesmeyen, kapalı ve **tek taraflı** bir yüzey.`,'Möbius şeridi artı disk.'],
[r`Üç boyutlu uzayda böyle bir yüzey yoktur. **Çelişki.**`,'Bilinen teorem: uzaydaki her kapalı yüzeyin içi ve dışı vardır.']],
s:'Dikdörtgen her zaman var; peki **kare** var mı? Pürüzsüz eğriler için evet, bütün eğriler için kimse bilmiyor.'},

mukemmel:{b:'Çift mükemmel sayıların hepsi',y:'Doğrudan',v:r`$\sigma(n)$, $n$ nin bütün bölenlerinin toplamı. $n$ mükemmel: $\sigma(n)=2n$.`,g:r`Çift $n$ mükemmeldir $\Leftrightarrow n=2^{p-1}(2^p-1)$ ve $2^p-1$ asaldır.`,a:[
[r`**Öklid:** $q=2^p-1$ asalsa $\sigma(2^{p-1}q)=(2^p-1)(q+1)=(2^p-1)\,2^p=2n$.`,r`$\sigma(2^{p-1})=1+2+\cdots+2^{p-1}=2^p-1$; aralarında asal çarpanlarda $\sigma$ çarpılır.`],
[r`**Euler:** $n=2^km$, $k\ge1$, $m$ tek ve $n$ mükemmel olsun: $(2^{k+1}-1)\,\sigma(m)=2^{k+1}m$.`,r`$\sigma(n)=2n$.`],
[r`$2^{k+1}-1$, $m$ yi böler: $m=(2^{k+1}-1)c$ ve $\sigma(m)=2^{k+1}c=m+c$.`,r`$2^{k+1}-1$ tek, $2^{k+1}$ ile ortak böleni yok.`],
[r`$m$ ve $c$, $m$ nin iki farklı böleni ve toplamları **bütün** toplamı doldurdu. Demek başka bölen yok: $c=1$ ve $m$ asal.`,r`$1$ de bir bölendir, öyleyse $c=1$.`],
[r`$n=2^k(2^{k+1}-1)$; $p=k+1$ de.`,'Öklid’in biçimi.']],
s:'İki yarının arasında iki bin yıl var. Tek mükemmel sayılar için bu numara tutmuyor, çünkü bütün iş 2’nin kuvvetini ayırmakla başlamıştı.'},

pi:{b:'Pi bir kesir değildir',y:'Çelişki',v:r`$\pi$, $\sin x$ in ilk pozitif sıfırı.`,g:r`$\pi$ irrasyoneldir (Niven’ın ispatı, 1947).`,a:[
[r`$\pi=\frac ab$ olsun. $f(x)=\frac{x^n(a-bx)^n}{n!}$ kur; $n$ yi sonra seçeceğiz.`,'Tersini varsay.'],
[r`$f$ nin ve bütün türevlerinin $0$’daki ve $\pi$’deki değerleri **tam sayıdır**.`,r`$n$. türevden öncekiler $0$. Sonrakilerde $k!$ katsayısı $n!$ i yok eder. $f(\pi-x)=f(x)$.`],
[r`$F=f-f''+f''''-\cdots$ için $(F'\sin x-F\cos x)'=f\sin x$. Demek

$$\int_0^\pi f(x)\sin x\,dx=F(\pi)+F(0)$$`,r`$F+F''=f$. Sağ taraf tam sayı.`],
[r`Oysa $0<x<\pi$’de $0<f(x)\sin x<\frac{(\pi a)^n}{n!}$. $n$ büyükse integral $0$ ile $1$ arasındadır.`,'Faktöriyel her kuvveti geçer.'],
[r`$0$ ile $1$ arasında tam sayı yoktur. **Çelişki.**`,'Varsayım yanlış.']],
s:r`Normal olmanın ilk şartı budur: kesirlerin basamakları bir yerden sonra tekrar eder, onlar normal **olamaz**. $\pi$ ilk kapıdan geçti; sonrası karanlık.`},

kanepe:{b:'Yarım daire köşeyi döner',y:'İnşa',v:r`Genişliği $1$ olan L koridor. İç köşe başlangıç noktası; bir kol sola, öbür kol aşağı gidiyor.`,g:r`Yarıçapı $1$ olan yarım daire (alanı $\frac\pi2\approx1{,}571$) geçer.`,a:[
[r`Düz kenarı iç duvarda, soldan kaydır; merkezi iç köşeye gelsin.`,r`Yüksekliği $1$: koridora sığar.`],
[r`İç köşe çevresinde $90^\circ$ döndür. Hiçbir noktası köşeden $1$’den uzağa gitmez, demek **dış** duvarlara çarpmaz.`,r`Dış duvarlar köşeden $1$ uzakta.`],
[r`**İç** duvara da girmez: düz kenar köşeden geçer; dönerken yarım daire hep o kenarın dış yanında kalır.`,'İç blok, kenarın öbür tarafındadır.'],
[r`Şimdi düz kenar aşağı inen kolun iç duvarında. Aşağı kaydır, çık.`,'Bitti.']],
s:r`Demek cevap en az $1{,}571$. Hammersley $2{,}207$ yi, Gerver $2{,}2195$ i buldu. “Daha büyüğü olamaz” demek ise bambaşka zorlukta bir ispattır; Baek’in 2024 tarihli metni bunu yaptığını söylüyor.`,
al:[-1.75,1.35,-1.75,1.3],c(S){ S.p([[-1.75,0],[0,0],[0,-1.75],[1,-1.75],[1,1],[-1.75,1]],'m',null,0,.07); S.d([[-1.75,0],[0,0],[0,-1.75]],'m',4); S.d([[-1.75,1],[1,1],[1,-1.75]],'m',4); const f=S.k<2?0:S.k<4?.5+.5*si(S.t*.8-1.4):1,a=f*PI/2,sx=S.k===0?-1.05+.0*S.t:0,sy=0; const q=[]; for(let i=0;i<=40;i++){ const v=u(PI*i/40-a); q.push([v[0]+sx,v[1]+sy]); } S.p(q,1,1,3.5,.4); S.n([0,0],'','o','m',6); }},

legendre:{b:'Her sayının ötesinde bir asal vardır',y:'Doğrudan',v:r`$n\ge2$ tam sayı.`,g:r`$n<p\le n!+1$ olan bir $p$ asalı vardır.`,a:[
[r`$N=n!+1$ in bir asal böleni $p$ olsun.`,r`$1$’den büyük her sayının asal böleni vardır.`],
[r`$p\le n$ olsaydı $p\mid n!$ olurdu.`,r`$n!$, $n$ ye kadarki her sayıya bölünür.`],
[r`O zaman $p$, $N-n!=1$ i de bölerdi. Olamaz.`,'Hiçbir asal 1’i bölmez.'],
[r`Demek $n<p\le N$.`,'Bitti.']],
s:r`Bu aralık çok geniştir. 1852’de Çebişev $n$ ile $2n$ arasında hep bir asal olduğunu kanıtladı. Legendre’in sanısı çok daha dar bir aralık ister: $n^2$ ile $(n+1)^2$ arası. Riemann hipotezi bile buna tek başına yetmez.`},

mersenne:{b:'Üs asal değilse Mersenne sayısı da asal değildir',y:'Karşıt ters',v:r`$2^n-1$ asal, $n\ge2$.`,g:r`$n$ de asaldır.`,a:[
[r`Karşıt tersini gösterelim: $n=ab$ ($a,b\ge2$) ise $2^n-1$ asal değildir.`,'İki cümle denktir.'],
[r`$x=2^a$ de: $2^{ab}-1=x^b-1=(x-1)(x^{b-1}+\cdots+x+1)$.`,'Çarpanlara ayırma.'],
[r`Birinci çarpan $2^a-1\ge3$, ikincisi en az $x+1>1$.`,r`$a\ge2$, $b\ge2$.`],
[r`İki gerçek çarpan var: asal değil.`,'Bitti.']],
s:r`Tersi doğru değildir: $11$ asal ama $2^{11}-1=2047=23\cdot89$. Bu yüzden her asal üs tek tek denenmek zorunda.`},

kareart:{b:'Kare artı bir, 4k + 1 asallarını doğurur',y:'Doğrudan',v:r`$n\ge2$.`,g:r`$4k+1$ biçiminde sonsuz tane asal vardır.`,a:[
[r`$N=(n!)^2+1$ in bir asal böleni $p$ olsun. $p>n$ ve $p$ tektir.`,r`$p\le n$ olsaydı $p\mid1$ olurdu. $N$ tek.`],
[r`$x=n!$ de: $x^2\equiv-1\;(\text{mod }p)$.`,r`$p\mid x^2+1$.`],
[r`$\frac{p-1}2$. kuvveti al: $x^{p-1}\equiv(-1)^{(p-1)/2}$.`,'İki yan aynı işleme girdi.'],
[r`Fermat’nın küçük teoremine göre sol taraf $1$. Demek $\frac{p-1}2$ çift: $p=4k+1$.`,r`$p>2$ olduğu için $1$ ile $-1$ farklı kalanlardır; tek kuvvet $-1$ verirdi.`],
[r`$n$ istediğin kadar büyük, $p>n$: sonsuz tane.`,'Her seferinde yeni bir asal.']],
s:r`$n^2+1$ in **bölenleri** arasında sonsuz asal var. Sanı ise $n^2+1$ in **kendisinin** sonsuz kez asal olduğunu söyler; aradaki fark kocamandır.`},

gama:{b:'Euler sabiti gerçekten vardır',y:'Sıkıştırma',v:r`$a_n=1+\frac12+\cdots+\frac1n-\ln n$.`,g:r`$a_n$ bir sayıya yaklaşır: $\gamma\approx0{,}5772$.`,a:[
[r`$\frac1{n+1}<\int_n^{n+1}\frac{dx}x=\ln(n+1)-\ln n$.`,r`$[n,n+1]$ aralığında $\frac1x$, en küçük değeri $\frac1{n+1}$’den büyüktür.`],
[r`Demek $a_{n+1}-a_n=\frac1{n+1}-\left(\ln(n+1)-\ln n\right)<0$: dizi **azalır**.`,'1. adım.'],
[r`$1+\frac12+\cdots+\frac1n>\int_1^{n+1}\frac{dx}x=\ln(n+1)>\ln n$: $a_n>0$.`,'Dikdörtgenler eğrinin üstünde kalır.'],
[r`Azalan ve $0$’ın altına inmeyen dizi bir yerde durur.`,'Gerçek sayılarda boşluk yoktur.']],
s:r`Sayının var olduğunu biliyor, milyarlarca basamağını hesaplayabiliyoruz. Ama bir **kesir** olup olmadığını bilmiyoruz.`,
al:[.5,6.4,-.55,3.2],c(S){ const Q=2.7; for(let i=1;i<=5;i++){ S.p([[i,0],[i+1,0],[i+1,Q/i],[i,Q/i]],1,1,2,.18); const q=[[i,Q/i],[i+1,Q/i]]; for(let j=20;j>=0;j--) q.push([i+j/20,Q/(i+j/20)]); S.v(2,()=>S.p(q,2,null,0,.7)); S.v(1,()=>S.p([[i,0],[i+1,0],[i+1,Q/(i+1)],[i,Q/(i+1)]],3,3,1.5,.2),2); S.y([i,-.02],''+i,'a','s'); } S.ok([.7,0],[6.3,0],'s',1.8); S.e(x=>Q/x,.88,6.2,'m',3.5); S.y([2.1,1.62],'y = 1/x','r'); }},

epi:{b:'e + π ile e·π’den en az biri aşkındır',y:'Çelişki',v:r`$e$ sayısı aşkındır: tam sayı katsayılı hiçbir polinomun kökü değildir (Hermite, 1873).`,g:r`$e+\pi$ ve $e\pi$ sayılarından **en az biri** aşkındır; ikisi birden kesir olamaz.`,a:[
[r`İkisi de aşkın olmasın.`,'Tersini varsay.'],
[r`Şu denkleme bak: $x^2-(e+\pi)x+e\pi=0$. Kökleri $e$ ve $\pi$.`,r`$(x-e)(x-\pi)$ yi aç.`],
[r`Katsayıları aşkın olmayan bir denklemin kökleri de aşkın olmaz. Demek $e$ aşkın değildir.`,'Bilinen teorem: cebirsel sayılar bu işleme kapalıdır.'],
[r`Oysa $e$ aşkındır. **Çelişki.**`,'Hipotez.']],
s:'Hangisinin aşkın olduğunu bu ispat söylemez. Çok az şey bilerek kesin bir şey söylemenin güzel bir örneğidir.'},

mutluson:{b:'Beş noktadan dışbükey dörtgen çıkar',y:'Hâllere ayırma',v:'Düzlemde beş nokta; hiçbir üçü aynı doğru üzerinde değil.',g:'Dördü, dışbükey bir dörtgenin köşeleridir.',a:[
[r`Beş noktanın çevresine bir lastik gerdir.`,'Dışbükey örtü.'],
[r`**Lastik dört ya da beş noktaya değiyorsa** onlardan dördü işi görür.`,'Örtünün köşeleri dışbükey dizilir.'],
[r`**Üç noktaya değiyorsa** $A,B,C$ bir üçgen, $D$ ve $E$ içeride.`,'Kalan tek durum.'],
[r`$DE$ doğrusu üçgenin üç köşesini ikiye ayırır: bir yanda **iki** köşe kalır, diyelim $A$ ile $B$.`,'Üç nokta, iki yan: güvercin yuvası.'],
[r`$A$, $B$, $D$, $E$ dışbükey bir dörtgen kurar.`,r`$DE$ nin aynı yanındaki $AB$; $D$ ve $E$ üçgenin içinde olduğu için $AB$ nin de aynı yanındadırlar.`]],
s:'Bu soruyu Esther Klein buldu, George Szekeres ile Paul Erdős genelledi. Klein ile Szekeres evlendi; Erdős probleme bu yüzden “mutlu son” adını taktı.',
al:[-1.6,1.7,-1.2,1.45],c(S){ const w=.12*si(S.t*.7),A=[-1.35,-.85],B=[1.4,-.75],C=[.1,1.2],D=[-.32,.02+w],E=[.42,-.1-w]; S.v(1,()=>S.p([A,B,C],2,2,3,.1)); S.v(4,()=>{ const m=(E[1]-D[1])/(E[0]-D[0]); S.d([[-1.5,D[1]+m*(-1.5-D[0])],[1.6,D[1]+m*(1.6-D[0])]],'s',2,[7,6]); }); S.v(5,()=>S.p([A,B,E,D],1,1,4,.3)); S.n(A,'A','al'); S.n(B,'B','ar'); S.n(C,'C','u'); S.n(D,'D','u',3); S.n(E,'E','ur',3); }},

ramsey:{b:'Altı kişilik her partide',y:'Hâllere ayırma',v:'Altı kişi. Her ikisi ya tanışıyor ya tanışmıyor.',g:r`Birbirini tanıyan üç kişi **ya da** birbirini tanımayan üç kişi vardır. Beş kişi yetmez: $R(3,3)=6$.`,a:[
[r`Bir kişi seç: $A$. Öbür beşiyle arasındaki çizgiler iki renkli; en az **üçü** aynı renktir, diyelim turuncu.`,r`Güvercin yuvası: $\left\lceil\frac52\right\rceil=3$.`],
[r`O üç kişiye $B,C,D$ de. Aralarında tek bir turuncu çizgi varsa, $A$ ile birlikte turuncu üçgen olur.`,'Birinci hâl.'],
[r`Hiç turuncu yoksa $B,C,D$ arasındaki üç çizgi de öbür renktir: o da bir üçgen.`,'İkinci hâl. Altı kişi yetti.'],
[r`Beş kişide: çemberde komşular tanışsın, ötekiler tanışmasın. İki renk de birer beşgen halkadır; hiç üçgen yok.`,'Tek bir örnek, yetmediğini göstermeye yeter.']],
s:r`Dört kişilik öbekler için cevap $18$. Beş için kimse bilmiyor: $43$ ile $46$ arasında. Altı kişide $2^{15}$ boyama vardı; $43$ kişide $2^{903}$ var.`,
al:[-1.35,1.35,-1.25,1.3],c(S){ if(S.k>=4){ const P=Array.from({length:5},(_,i)=>u(PI/2+2*PI*i/5)); for(let i=0;i<5;i++) for(let j=i+1;j<5;j++) S.d([P[i],P[j]],(j-i===1||j-i===4)?1:3,3.5); P.forEach((p,i)=>S.n(p,'ABCDE'[i],['u','l','al','ar','r'][i],'m',7)); return; } const P=Array.from({length:6},(_,i)=>u(PI/2+2*PI*i/6)); for(let i=0;i<6;i++) for(let j=i+1;j<6;j++) S.d([P[i],P[j]],'c',1.2); S.v(1,()=>[2,3,4].forEach(i=>S.d([P[0],P[i]],1,4))); S.v(2,()=>S.d([P[2],P[3]],1,4),3); S.v(3,()=>{ S.d([P[2],P[3],P[4],P[2]],3,4); }); P.forEach((p,i)=>S.n(p,S.k?['A','','B','C','D',''][i]:'',['u','ul','al','a','ar','ur'][i],'m',7)); }},

kutu:{b:'Neredeyse kusursuz kutu',y:'İnşa',v:r`Kenarları $a,b,c$ tam sayı olan kutu. Yüz köşegenleri $\sqrt{a^2+b^2}$, $\sqrt{a^2+c^2}$, $\sqrt{b^2+c^2}$; uzay köşegeni $\sqrt{a^2+b^2+c^2}$.`,g:r`Üç yüz köşegeni de tam sayı olan kutu **vardır**; böyle her kutunun en az iki kenarı çifttir.`,a:[
[r`$44,\,117,\,240$ al: $44^2+117^2=125^2$, $44^2+240^2=244^2$, $117^2+240^2=267^2$.`,r`$15625$, $59536$, $71289$. Halcke, 1719.`],
[r`Uzay köşegeni: $44^2+117^2+240^2=73225$. Ama $270^2=72900$ ve $271^2=73441$: tam kare **değil**.`,'İki ardışık karenin arasında.'],
[r`İkinci cümle: iki kenar tek olsaydı karelerinin toplamı $4$ e bölününce $2$ kalanını verirdi.`,r`Tek sayının karesi $4k+1$ biçimindedir.`],
[r`Hiçbir kare $4$ e bölününce $2$ kalanı vermez. Demek en çok bir kenar tektir.`,r`Çiftin karesi $4k$, tekin karesi $4k+1$.`]],
s:r`Dördü birden tam sayı olan **kusursuz kutu** bulunamadı; olamayacağı da kanıtlanmadı.`},

straus:{b:'Erdős–Straus: sayıların dörtte üçü kolay',y:'Hâllere ayırma',v:r`$n\ge2$; $\frac4n$ yi üç birim kesrin toplamı yazmak istiyoruz.`,g:r`$n$ çiftse ya da $n=4k+3$ ise her zaman olur.`,a:[
[r`Yardımcı: $\frac1m=\frac1{m+1}+\frac1{m(m+1)}$. Bir kesri hep ikiye bölebiliriz.`,'Paydaları eşitle.'],
[r`**$n=2m$:** $\frac4{2m}=\frac1m+\frac1m=\frac1m+\frac1{m+1}+\frac1{m(m+1)}$.`,'Birini böldük.'],
[r`**$n=4k+3$:** $\frac4n=\frac1{k+1}+\frac1{(k+1)n}$.`,r`$4(k+1)-n=1$.`],
[r`İkinciyi de yardımcıyla böl: üç birim kesir oldu.`,'1. adım.']],
s:r`Geriye $n=4k+1$ kalıyor. $n$ için çözüm, katları için de çözüm verir; öyleyse yalnız **asal** $n$ ler önemli. Mordell bu yolla altı inatçı kalan dışında her şeyi eledi.`},

abc:{b:'abc doğruysa Fermat’nın teoremi (büyük üsler) üç satır',y:'Doğrudan',v:r`abc sanısının bir hâli: ortak böleni olmayan her $a+b=c$ için $c<K\cdot\text{rad}(abc)^2$. $K$ sabit; $\text{rad}$, farklı asal bölenlerin çarpımı.`,g:r`$x^n+y^n=z^n$ in, belli bir $n$’den sonra pozitif tam sayı çözümü yoktur.`,a:[
[r`Ortak bölenleri sadeleştir. $a=x^n$, $b=y^n$, $c=z^n$ al.`,'Hipotezi uygulamak için.'],
[r`$\text{rad}(x^ny^nz^n)=\text{rad}(xyz)\le xyz<z^3$.`,r`Kuvvet almak yeni asal getirmez. $x,y<z$.`],
[r`Hipotez: $z^n<K\,(z^3)^2=K\,z^6$.`,'Yerine koy.'],
[r`$z^{n-6}<K$; $z\ge2$ olduğu için $2^{n-6}<K$. Demek $n$ sınırlıdır.`,'Büyük üslerde çözüm kalmaz.']],
s:'Wiles’ın yüzlerce sayfası yerine üç satır. abc sanısının neden bu kadar istendiği buradan belli: onlarca zor sorunun kısa yoludur.'},

fermatsayi:{b:'641, beşinci Fermat sayısını böler',y:'Doğrudan',v:r`$F_5=2^{32}+1=4\,294\,967\,297$. Fermat bunun asal olduğunu sanmıştı.`,g:r`$641\mid F_5$. Sanı **yanlıştır**.`,a:[
[r`$641=5\cdot2^7+1$, demek $5\cdot2^7\equiv-1\;(\text{mod }641)$.`,r`$640+1$.`],
[r`Dördüncü kuvvet: $5^4\cdot2^{28}\equiv1$.`,r`$(-1)^4=1$.`],
[r`$641=5^4+2^4$, demek $5^4\equiv-2^4$.`,r`$625+16$.`],
[r`Yerine koy: $-2^4\cdot2^{28}\equiv1$, yani $2^{32}+1\equiv0$.`,'641 böler.']],
s:r`Euler bunu 1732’de buldu: $F_5=641\cdot6700417$. Bugüne kadar $F_4$’ten sonra tek bir asal Fermat sayısı bulunamadı.`},

kuvvet:{b:'Dört beşinci kuvvet, bir beşinci kuvvet',y:'İnşa',v:r`Euler’in sanısı: bir $n$. kuvveti $n$. kuvvetlerin toplamı yazmak için **en az $n$ tane** gerekir.`,g:r`$27^5+84^5+110^5+133^5=144^5$. Dört tane yetti; sanı **yanlıştır**.`,a:[
[r`$27^5=14\,348\,907$ ve $84^5=4\,182\,119\,424$.`,'Hesap.'],
[r`$110^5=16\,105\,100\,000$ ve $133^5=41\,615\,795\,893$.`,'Hesap.'],
[r`Topla: $61\,917\,364\,224$.`,'Dört sayının toplamı.'],
[r`$144^5=61\,917\,364\,224$. Aynı sayı.`,'Bitti.']],
s:'Lander ile Parkin bunu 1966’da bilgisayarla buldu ve iki cümlelik bir makale yazdı: matematiğin en kısa makalelerinden biri. Bir hipotezi yıkmak için tek örnek yeter.'},

polya:{b:'Pólya’nın toplamındaki gizli düzen',y:'Sayma',v:r`$\lambda(k)=1$, $k$ nin asal çarpan sayısı çiftse; tekse $-1$. Pólya $\lambda(1)+\cdots+\lambda(n)\le0$ sandı ($n\ge2$).`,g:r`Sanı yanlıştır; ama şu her zaman doğrudur:

$$\sum_{k=1}^n\lambda(k)\left\lfloor\frac nk\right\rfloor=\left\lfloor\sqrt n\right\rfloor$$`,a:[
[r`Bir $m$ nin bütün bölenlerinde $\lambda$ yı topla. $m=p^e$ ise $1-1+1-\cdots$: $e$ çiftse $1$, tekse $0$.`,r`$\lambda(p^j)=(-1)^j$.`],
[r`Genel $m$’de bu toplamlar çarpılır: $m$ tam kare ise $1$, değilse $0$.`,r`$\lambda(ab)=\lambda(a)\lambda(b)$. Tam karede bütün üsler çifttir.`],
[r`$m=1,\ldots,n$ için topla: sağda tam karelerin sayısı, $\lfloor\sqrt n\rfloor$.`,r`$1^2,2^2,\ldots$`],
[r`Solda her $k$, $n$ ye kadarki katları kadar sayılır: $\left\lfloor\frac nk\right\rfloor$ kez.`,'Aynı şeyi iki yoldan saydık.']],
s:r`Ağırlıklı toplam böyle uslu; ağırlıksızı değil. Haselgrove 1958’de sanının yanlış olduğunu kanıtladı. En küçük karşı örnek $906\,150\,257$’dir (Tanaka, 1980); daha küçük her sayıda sanı tutuyor!`},

mertens:{b:'Mertens doğru olsaydı Riemann da doğru olurdu',y:'Doğrudan',v:r`$\mu(k)$: $k$ bir asalın karesine bölünüyorsa $0$, yoksa asal çarpan sayısı çift/tek ise $\pm1$. $M(x)=\sum_{k\le x}\mu(k)$. **Sanı:** $|M(x)|\le\sqrt x$.`,g:r`Bu sanı, Riemann hipotezini gerektirir.`,a:[
[r`$\text{Re}\,s>1$ iken $\frac1{\zeta(s)}=\prod_p(1-p^{-s})=\sum\frac{\mu(k)}{k^s}$.`,'Euler çarpımını ters çevir, aç.'],
[r`Toplamı integrale çevir: $\frac1{\zeta(s)}=s\int_1^\infty\frac{M(x)}{x^{s+1}}\,dx$.`,r`$M$, yalnız tam sayılarda $\mu(k)$ kadar sıçrar.`],
[r`Sanı doğruysa integralin içi en çok $x^{-\sigma-1/2}$. $\sigma>\frac12$ iken integral yakınsar ve düzgün bir fonksiyon verir.`,r`$\int_1^\infty x^{-c}\,dx$, $c>1$ iken sonlu.`],
[r`O fonksiyon ile $\zeta$ nın çarpımı $\sigma>1$’de $1$’dir; demek $\sigma>\frac12$’de de $1$’dir. $\zeta$ orada $0$ **olamaz**.`,'Özdeşlik teoremi: düzgün fonksiyonlar bir bölgede eşitse her yerde eşittir.'],
[r`Sıfırlar $\frac12$ ye göre simetriktir; solda da olamazlar. Hepsi doğrunun üzerinde.`,'Zetanın yansıma denklemi.']],
s:r`Çok umut verici bir yoldu. 1985’te Odlyzko ile te Riele sanının **yanlış** olduğunu kanıtladı. Riemann hipotezi bundan yara almadı: “A ise B” doğruyken A yanlış çıkarsa, B hakkında hiçbir şey öğrenmezsin.`},

goldbach2:{b:'5777 istisnadır',y:'Hâllere ayırma',v:r`Goldbach’ın öbür sanısı: her tek sayı ($1$ dışında) bir asal ile bir karenin iki katının toplamıdır: $n=p+2a^2$, $a\ge0$.`,g:r`$5777$ böyle yazılamaz. Sanı **yanlıştır**.`,a:[
[r`$2a^2<5777$, demek $a\le53$. Yalnız $54$ sayıya bakmak yeter.`,r`$2\cdot54^2=5832$.`],
[r`$a$, $3$ e bölünmüyorsa $5777-2a^2$, $3$ e bölünür ve $3$’ten büyüktür. Asal değil.`,r`$5777$ ve $2a^2$, $3$ e bölününce ikisi de $2$ kalanını verir.`],
[r`$a=3b$, $b=0,\ldots,17$ kaldı: $5777-18b^2$. $b=0$’dan $8$ e kadar en küçük bölenleri sırayla $53,13,5,5,11,7,23,5,5$.`,'On sekiz küçük bölme.'],
[r`$b=9$’dan $17$ ye kadar sırayla $7,41,59,5,5,13,11,7,5$. Hiçbiri asal değil.`,'Bütün hâller bitti.']],
s:r`Bir istisna daha bilinir: $5993$. Üçüncüsü bugüne kadar bulunamadı, olup olmadığı da bilinmiyor.`},

uretec:{b:'Hiçbir polinom yalnız asal üretmez',y:'Çelişki',v:r`$f(n)=n^2+n+41$, $n=0,1,\ldots,39$ için hep asal.`,g:r`$f(40)$ asal değildir. Genelde: sabit olmayan, tam sayı katsayılı hiçbir polinom her $n$ için asal vermez.`,a:[
[r`$f(40)=40^2+40+41=40\cdot41+41=41^2$.`,'Ortak çarpan.'],
[r`Genel $f$ al ve $f(0)=p$ asal olsun.`,'Asal değilse zaten bitti.'],
[r`$f(p),f(2p),f(3p),\ldots$ hepsi $p$ ye bölünür.`,r`$f(kp)-f(0)$ in her teriminde $kp$ çarpanı var.`],
[r`Hepsi asal olsaydı hepsi $p$ ye eşit olurdu. Sabit olmayan polinom aynı değeri sonsuz kez alamaz. **Çelişki.**`,r`$f(x)-p$ nin en çok derecesi kadar kökü olur.`]],
s:'Kırk doğru sonuç üst üste geldi, kırk birincisi yanlış. “Hep böyle gidiyor” gözlemi hiçbir zaman ispat değildir.'},

cember:{b:'1, 2, 4, 8, 16… sonra 31',y:'Sayma',v:r`Çember üzerinde $n$ nokta; bütün kirişler çizili, hiçbir üç kiriş içeride aynı noktadan geçmiyor.`,g:r`Parça sayısı $1+\binom n2+\binom n4$.`,a:[
[r`Kirişleri tek tek çiz. Başta $1$ parça var.`,'Boş daire.'],
[r`Yeni bir kiriş, eskilerle $k$ kez kesişiyorsa $k+1$ parçaya bölünür; her parçası bir bölgeyi ikiye ayırır. $k+1$ yeni bölge.`,'Kesişimler farklı noktalarda.'],
[r`Hepsini topla: $1+(\text{kiriş sayısı})+(\text{kesişim sayısı})$.`,'Her kiriş 1, her kesişim 1 katar.'],
[r`Kiriş $\binom n2$ tane. İçerideki her kesişim, dört noktadan **tam bir** kez doğar: $\binom n4$.`,'Dört noktanın kurduğu dörtgenin köşegenleri.'],
[r`$n=1,\ldots,6$: $1,2,4,8,16,31$.`,r`$1+15+15=31$.`]],
s:r`İlk beş değer ikiye katlanıyor; altıncıda $32$ bekleyen herkes yanılır. Düzen görmek hipotez kurmaktır, ispat değil.`,
al:[-1.25,1.25,-1.2,1.2],c(S){ const n=Math.min(6,S.k+1),A=[1.5,3.62,5.35,.25,2.5,4.55].slice(0,n),P=A.map(a=>u(a)); S.c([0,0],1,'m',3,1,.1); for(let i=0;i<n;i++) for(let j=i+1;j<n;j++) S.d([P[i],P[j]],1,2.5); const X=[]; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)for(let l=k+1;l<n;l++){ if(j===k||j===l) continue; const [a,b,c,d]=[P[i],P[j],P[k],P[l]],D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]); if(!D) continue; const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D,s=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D; if(t>1e-6&&t<1-1e-6&&s>1e-6&&s<1-1e-6) X.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]); } X.forEach(q=>S.n(q,'','o',2,4.5)); P.forEach(q=>S.n(q,'','o','m',7)); const c=(a,b)=>{ let v=1; for(let i=0;i<b;i++) v=v*(a-i)/(i+1); return v; }; S.y([1.2,1.1],n+' nokta: '+(1+c(n,2)+c(n,4)),'l','1',1.25); }},

fermat:{b:'Fermat’nın kendi ispatı: dördüncü kuvvet',y:'Sonsuz iniş',v:r`$x,y,z$ pozitif tam sayı.`,g:r`$x^4+y^4=z^2$ olamaz. Demek $x^4+y^4=z^4$ de olamaz.`,a:[
[r`Çözüm olsun; $z$ si **en küçük** olanı al. O zaman $x$, $y$ aralarında asaldır.`,'Ortak bölen olsaydı sadeleştirip daha küçüğünü bulurduk.'],
[r`$(x^2)^2+(y^2)^2=z^2$: Pisagor üçlüsü. $y$ çift olsun: $x^2=m^2-n^2$, $y^2=2mn$, $z=m^2+n^2$.`,r`Öklid’in üçlü formülü; $m,n$ aralarında asal.`],
[r`$x^2+n^2=m^2$ de bir üçlüdür: $n=2ab$, $m=a^2+b^2$, $a,b$ aralarında asal.`,r`$x$ tek, demek $n$ çift.`],
[r`$y^2=2mn=4ab(a^2+b^2)$. $a$, $b$ ve $a^2+b^2$ ikişer ikişer aralarında asal, çarpımları kare: **her biri** karedir. $a=X^2$, $b=Y^2$, $a^2+b^2=Z^2$.`,'Ortak asalları olmadığı için kareler ayrı ayrı oluşmalı.'],
[r`$X^4+Y^4=Z^2$ ve $Z\le Z^2=m<z$: **daha küçük** bir çözüm! En küçüğü seçmiştik. Çelişki.`,'Doğal sayılarda sonsuza kadar inilemez.']],
s:r`Fermat bu ispatı yazdı. Genel $n$ için “kenar boşluğu dar” dediği ispatı ise büyük olasılıkla yoktu. Wiles’ın 1994’te tamamladığı ispat, Fermat’nın çağında var olmayan araçlar kullanır.`},

dortrenk:{ayni:'tarih/dortrenk',b:'Beş renk her haritaya yeter'},
poincare:{ayni:'tarih/perelman',b:'Küre akarken yuvarlak kalır ve söner'},

kepler:{b:'Manav dizilişi uzayın yüzde kaçını doldurur?',y:'Doğrudan',v:r`Portakallar, kenarı $a$ olan küplerin köşelerinde ve yüz merkezlerinde; yarıçap $r$, komşular birbirine değiyor.`,g:r`Doluluk oranı $\frac\pi{\sqrt{18}}\approx0{,}7405$.`,a:[
[r`Bir küpe düşen portakal: $8\cdot\frac18+6\cdot\frac12=4$.`,'Köşedeki sekiz küpe, yüzdeki iki küpe bölünür.'],
[r`Yüz köşegeni boyunca değerler: $a\sqrt2=4r$, demek $a=2\sqrt2\,r$.`,r`$r+2r+r$.`],
[r`Küpün hacmi $a^3=16\sqrt2\,r^3$, portakalların hacmi $4\cdot\frac43\pi r^3$.`,'Küre hacmi.'],
[r`Böl: $\frac{16\pi}{3\cdot16\sqrt2}=\frac\pi{3\sqrt2}=\frac\pi{\sqrt{18}}$.`,r`$3\sqrt2=\sqrt{18}$.`]],
s:'Manavın dizilişinin ne kadar iyi olduğunu hesapladık; **daha iyisi olmadığını** değil. Kepler bunu 1611’de sandı, Hales 1998’de bilgisayar yardımıyla kanıtladı; 2014’te biçimsel denetim de tamamlandı.',
al:[-1.3,1.3,-1.25,1.3],c(S){ const r0=1/Math.SQRT2; S.g.save(); const P=[[-1,-1],[1,-1],[1,1],[-1,1]]; [...P,[0,0]].forEach((p,i)=>{ S.g.save(); S.g.beginPath(); S.g.rect(S.X(-1),S.Y(1),2*S.o,2*S.o); S.g.clip(); S.c(p,r0,1,3,1,.4); S.g.restore(); }); S.g.restore(); S.p([...P],null,'m',4); S.v(2,()=>{ S.d([[-1,-1],[1,1]],2,4); S.y([-.72,-.72],'r','ul','m',1.2); S.y([0,0],'2r','ul','m',1.2); S.y([.72,.72],'r','ul','m',1.2); }); S.y([0,-1.04],'a','a','m',1.2); }},

catalan:{b:'2’nin ve 3’ün kuvvetleri: tek komşu çift',y:'Hâllere ayırma',v:r`$a,b\ge2$ tam sayı.`,g:r`$2^a$ ile $3^b$ nin farkı $1$ ise bunlar $8$ ile $9$’dur.`,a:[
[r`**$3^b-2^a=1$:** $4$ e göre kalanlara bak. $3^b\equiv1$, demek $b$ çift: $b=2k$.`,r`$2^a$, $4$ e bölünür; $3$ ün tek kuvvetleri $4$ e göre $3$ kalanı verir.`],
[r`$(3^k-1)(3^k+1)=2^a$. İki çarpan da $2$ nin kuvveti ve farkları $2$: $2$ ile $4$. $3^k=3$: $b=2$, $a=3$.`,r`Farkı $2$ olan $2$ kuvvetleri yalnız bunlar.`],
[r`**$2^a-3^b=1$:** $3$ e göre $2^a\equiv1$, demek $a=2k$.`,r`$2$ nin tek kuvvetleri $3$ e göre $2$ kalanı verir.`],
[r`$(2^k-1)(2^k+1)=3^b$. İki çarpan da $3$ ün kuvveti ve farkları $2$: $1$ ile $3$. $b=1$ çıkar; $b\ge2$ istemiştik.`,'Bu hâlde çözüm yok.']],
s:r`Catalan 19. yüzyılda **bütün** kuvvetler için aynısını sandı: ardışık olan yalnız $8$ ve $9$. Bunu 2002’de Preda Mihăilescu kanıtladı.`},

sureklilik:{b:'Gerçek sayılar, doğal sayıların alt kümeleri kadardır',y:'İnşa',v:r`$|A|\le|B|$: $A$’dan $B$ ye bire bir bir eşleme var. **Bilinen teorem (Cantor–Bernstein):** iki yönde de $\le$ ise büyüklükler eşittir.`,g:r`$|\mathbb R|=|P(\mathbb N)|$`,a:[
[r`Bir $A\subset\mathbb N$ al; $n$. basamağı $n\in A$ ise $1$, değilse $0$ olan $0{,}\ldots$ sayısını yaz.`,'Her alt kümeye bir gerçek sayı.'],
[r`Farklı kümeler farklı sayı verir: $|P(\mathbb N)|\le|\mathbb R|$.`,r`Yalnız $0$ ve $1$ kullanılınca iki yazılış derdi olmaz.`],
[r`Tersine, her $x$ gerçek sayısına $\{q\in\mathbb Q:\;q<x\}$ kümesini ver. Farklı $x$ ler farklı küme verir.`,'İki gerçek sayı arasında hep bir kesir vardır.'],
[r`$\mathbb Q$ sayılabilir, demek $|\mathbb R|\le|P(\mathbb N)|$. İkisini birleştir.`,'Cantor–Bernstein.']],
s:r`Süreklilik hipotezi şunu sorar: $\mathbb N$ ile $P(\mathbb N)$ **arasında** bir büyüklük var mı? Gödel 1940’ta alışılmış varsayımlarla çürütülemeyeceğini, Cohen 1963’te kanıtlanamayacağını gösterdi. Cevap, seçtiğin varsayıma bağlı.`},

paralel:{b:'Paralel varsayımının tutmadığı bir dünya',y:'İnşa',v:r`Klein modeli: “nokta”, bir dairenin **içindeki** nokta; “doğru”, dairenin bir kirişi (uçları hariç).`,g:r`Bu dünyada bir doğrunun dışındaki noktadan ona **sonsuz** paralel geçer. Öyleyse paralel varsayımı öbür varsayımlardan çıkarılamaz.`,a:[
[r`İki noktadan tam bir “doğru” geçer.`,'İki noktadan geçen gerçek doğrunun daire içindeki parçası.'],
[r`Bir $d$ kirişi ve üzerinde olmayan bir $P$ al. $P$’den geçip $d$ nin uçlarına giden iki kiriş, $d$ yi dairenin **içinde** kesmez.`,'Yalnız kenarda buluşurlar; kenar bu dünyada yok.'],
[r`Bu ikisinin arasında kalan, $d$ ye değmeyen bütün kirişler de paraleldir: sonsuz tane.`,'Paralel, kesişmeyen demektir.'],
[r`Uzunluk ve açı uygun biçimde ölçülünce Öklid’in öbür varsayımlarının hepsi burada **doğrudur**.`,'Beltrami, 1868. Bu adımı burada kullandık, ispatlamadık.'],
[r`Paralel varsayımı öbürlerinden çıksaydı burada da doğru olurdu. Değil. Demek çıkmaz.`,'Çelişki.']],
s:'İki bin yıl boyunca beşinci varsayım “kanıtlanmaya” çalışıldı. Cevap ne evet ne hayır çıktı: **başka geometriler de var**. Einstein’ın eğri uzay-zamanı da bu kapıdan girdi.',
al:[-1.3,1.3,-1.15,1.15],c(S){ S.c([0,0],1,'m',3,1,.1); const A=u(3.55),B=u(5.87),P=[.08,.28]; const ki=(a)=>{ const d=u(a),b=P[0]*d[0]+P[1]*d[1],c=P[0]**2+P[1]**2-1,q=Math.sqrt(b*b-c); return [[P[0]+(-b-q)*d[0],P[1]+(-b-q)*d[1]],[P[0]+(-b+q)*d[0],P[1]+(-b+q)*d[1]]]; }; S.d([A,B],2,4); S.y([0,-.46],'d','a',2); S.v(2,()=>{ [A,B].forEach(q=>{ const a=Math.atan2(q[1]-P[1],q[0]-P[0]); S.d(ki(a),3,3); }); }); S.v(3,()=>{ const a0=Math.atan2(A[1]-P[1],A[0]-P[0])+PI,a1=Math.atan2(B[1]-P[1],B[0]-P[0]); for(let i=1;i<8;i++){ const a=a1+(a0-a1)*i/8; S.d(ki(a),1,1.6); } }); S.n(P,'P','u','m',6); }}
}); })();
