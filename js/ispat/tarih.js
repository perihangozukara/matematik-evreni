/* İspatlar: Tarih Müzesi'nin 42 durağı (sıra tarih.js ile aynı) */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin,u=(a,k=1)=>[k*co(a),k*si(a)];
SZ.ispat('tarih',{
ishango:{b:'Yalnız ikiye katlayarak çarpma',y:'Doğrudan',v:r`$a$ ve $b$ pozitif tam sayı. Yalnız **ikiye katlamayı** ve toplamayı biliyorsun.`,g:r`$a\cdot b$ yi bulabilirsin.`,a:[
[r`$b$ yi $2$ nin farklı kuvvetlerinin toplamı olarak yaz: örneğin $13=8+4+1$.`,r`Sığan en büyük kuvveti çıkar, kalanla sürdür. Kalan hep küçülür. İkilik yazılış budur.`],
[r`$a$ yı üst üste ikiye katla: $a,\;2a,\;4a,\;8a,\ldots$`,'Bildiğimiz tek işlem.'],
[r`$b$’de geçen kuvvetlerin karşısındakileri topla: $13a=8a+4a+a$.`,r`Dağılma: $(8+4+1)a=8a+4a+a$.`]],
s:r`Kemikteki $3$–$6$ ve $4$–$8$ kümeleri iki kat gibi görünüyor, ama çentikleri atan kişinin ne düşündüğünü bilmiyoruz. Bu yöntemin kendisi ise eski Mısır’da gerçekten kullanıldı.`},

sumer:{b:'Neden 60?',y:'Doğrudan',v:r`$1,2,3,4,5,6$ sayılarının **hepsine** kalansız bölünen pozitif sayılar.`,g:r`En küçüğü $60$’tır.`,a:[
[r`Böyle bir $n$, $4$ e bölünür: içinde $2^2$ var.`,'Tanım.'],
[r`$3$ e ve $5$ e de bölünür.`,'Tanım.'],
[r`Üçü birden: $n$, $2^2\cdot3\cdot5=60$ ın katıdır. Demek $n\ge60$.`,r`$4$, $3$ ve $5$ in ikişer ikişer ortak böleni yok.`],
[r`$60$ gerçekten olur: $60=1\cdot60=2\cdot30=3\cdot20=4\cdot15=5\cdot12=6\cdot10$.`,'Tek tek denedik.']],
s:r`$100$, üçe bile bölünmez. Tahılı ikiye, üçe, dörde, beşe, altıya bölecek biri için $60$ çok daha rahattır. Sümerlerin bu sayıyı **bu yüzden** seçtiği kesin bilinmiyor, güçlü bir tahmindir.`},

babil:{b:'Karekök bulmanın en hızlı eski yolu',y:'Doğrudan',v:r`$x>0$, $\sqrt2$ için bir tahmin. Yeni tahmin $x'=\frac12\left(x+\frac2x\right)$.`,g:r`$x'\ge\sqrt2$ ve yeni hata, eski hatanın **karesi** kadar küçülür: $x'-\sqrt2=\frac{(x-\sqrt2)^2}{2x}$.`,a:[
[r`$x'-\sqrt2=\frac{x^2+2-2\sqrt2x}{2x}$.`,'Paydaları eşitle.'],
[r`Pay tam karedir: $x^2-2\sqrt2x+2=(x-\sqrt2)^2$.`,'Kare farkı özdeşliği.'],
[r`Demek $x'-\sqrt2=\frac{(x-\sqrt2)^2}{2x}\ge0$.`,'Kare eksi olmaz.'],
[r`$x=\frac32$’den başla: $\frac{17}{12}$, sonra $\frac{577}{408}\approx1{,}4142157$. Doğru basamak sayısı her adımda yaklaşık **ikiye katlanır**.`,r`Hata $0{,}1$ ise bir sonraki $0{,}01$ in altında.`]],
s:r`Tabletteki $1;24,51,10$ sayısı $\frac{30547}{21600}\approx1{,}4142130$ eder. Yazıcının bunu hangi yöntemle bulduğu tablette yazmıyor; bu yöntem yaygın bir tahmindir.`},

ahmes:{b:'Ahmes kuralının hatası yüzde birden küçük',y:'Sıkıştırma',v:r`Çapı $d$ olan daire. Kural: alan $=\left(\frac89d\right)^2$. Bildiğimiz: $3{,}14<\pi<3{,}142$.`,g:r`Bu kural $\pi$ yerine $\frac{256}{81}$ kullanmak demektir; hata yüzde birden küçüktür.`,a:[
[r`$d=2r$ koy: $\left(\frac{16r}9\right)^2=\frac{256}{81}r^2$.`,'Yerine koy.'],
[r`Doğru alan $\pi r^2$. Demek kural, $\pi$ yerine $\frac{256}{81}\approx3{,}1605$ kullanıyor.`,'Karşılaştır.'],
[r`Oran $\frac{3{,}1605}\pi$, en çok $\frac{3{,}1605}{3{,}14}<1{,}0066$.`,r`$\pi>3{,}14$.`],
[r`Ayrıca $\frac{256}{81}>3{,}142>\pi$: kural hep biraz **fazla** verir, ama binde yediden az.`,r`$256>3{,}142\cdot81=254{,}5\ldots$`]],
s:r`Üç bin beş yüz yıl önce bir tarlayı ölçen biri için binde yedi hata, ayak izinden küçüktür.`},

thales:{b:'Çapı gören açı diktir',y:'Doğrudan',v:r`$AB$ çap, $O$ merkez, $C$ çemberin üzerinde ($A$ ve $B$’den farklı).`,g:r`$\angle ACB=90^\circ$`,a:[
[r`$OC$ yi çiz. $OA=OB=OC$.`,'Üçü de yarıçap.'],
[r`$OAC$ ikizkenar: $A$ ile $C$’deki açılar eşit, $\alpha$ olsun.`,'Taban açıları.'],
[r`$OBC$ ikizkenar: $B$ ile $C$’deki açılar eşit, $\beta$ olsun.`,'Aynı neden.'],
[r`$ABC$ üçgeninin açıları $\alpha$, $\beta$ ve $\alpha+\beta$: toplam $2(\alpha+\beta)=180^\circ$.`,'Üçgenin iç açıları.'],
[r`$\alpha+\beta=90^\circ$. $C$’deki açı budur.`,'Bitti.']],
s:'Gönye olmadan dik açı çizmek istersen: bir çember, bir çap, üstünde herhangi bir nokta.',
al:[-1.3,1.3,-.35,1.3],c(S){ const a=1.05+.35*si(S.t*.4),C=u(a),A=[-1,0],B=[1,0]; const y=[]; for(let i=0;i<=60;i++) y.push(u(PI*i/60)); S.d(y,'s',2.5); S.p([A,B,C],1,'m',3,.14); S.v(1,()=>S.d([[0,0],C],2,3)); S.v(2,()=>{ S.a(A,B,C,30,1,'α'); S.a(C,A,[0,0],30,1,'α'); }); S.v(3,()=>{ S.a(B,A,C,26,3,'β'); S.a(C,B,[0,0],26,3,'β'); }); S.n(A,'A','a'); S.n(B,'B','a'); S.n(C,'C','u',1); S.n([0,0],'O','a',2); }},

pisagorcular:{b:'Kare ile köşegeninin ortak ölçüsü yoktur',y:'Sonsuz iniş',v:r`Kenarı $1$ olan karenin köşegeni $d$; $d^2=2$.`,g:r`$d$ bir kesir değildir.`,a:[
[r`$d=\frac pq$ olsun ve $q$, bunu sağlayan **en küçük** pozitif payda olsun.`,'Tersini varsay.'],
[r`$1<d<2$, demek $0<p-q<q$.`,r`$1<2<4$; karekök al.`],
[r`$\frac{2q-p}{p-q}$ kesrine bak. Bu da $d$ ye eşittir:

$$\frac{2q-p}{p-q}=\frac{2-d}{d-1}=\frac{d(d-1)}{d-1}=d$$`,r`Pay ve paydayı $q$ ya böl; $2-d=d^2-d$.`],
[r`Paydası $p-q$, $q$’dan **küçük**. En küçüğü seçmiştik. **Çelişki.**`,'2. adım.']],
s:r`Düşünme Sanatı’ndaki tek–çift ispatından farklı bir yol. Bunun geometrik hâli, kareden hep daha küçük bir kare çıkarmaktır; bazı tarihçiler ilk keşfin böyle olduğunu düşünür. Hangisinin ilk olduğu bilinmiyor.`},

elemanlar:{b:'Elemanlar, 1. Kitap, 1. Önerme',y:'İnşa',v:r`Bir $AB$ doğru parçası, pergel ve çizgisiz cetvel.`,g:r`Üç kenarı da $AB$ ye eşit bir üçgen çizilebilir.`,a:[
[r`$A$ merkezli, $B$’den geçen çemberi çiz.`,'3. varsayım: her merkez ve yarıçapla çember çizilir.'],
[r`$B$ merkezli, $A$’dan geçen çemberi çiz.`,'Aynı varsayım.'],
[r`Kesiştikleri noktaya $C$ de; $AC$ ve $BC$ yi çiz.`,'1. varsayım: iki noktadan doğru geçer.'],
[r`$AC=AB$ ve $BC=AB$.`,'Aynı çemberin yarıçapları.'],
[r`Üçü de $AB$ ye eşit, demek birbirine eşit.`,'Aynı şeye eşit olan şeyler birbirine eşittir.']],
s:r`İki bin yıl boyunca örnek gösterilen bu ispatta küçük bir boşluk var: çemberlerin **gerçekten kesiştiğini** hiçbir varsayım söylemez. 19. yüzyılda Hilbert ve başkaları eksik varsayımları tamamladı.`,
al:[-1.6,2.6,-1.45,1.45],c(S){ const A=[0,0],B=[1,0],C=[.5,Math.sqrt(3)/2]; S.d([A,B],'m',4); S.v(1,()=>S.c(A,1,2,2.5)); S.v(2,()=>S.c(B,1,3,2.5)); S.v(3,()=>{ S.p([A,B,C],1,1,4,.25); S.n(C,'C','u',1); }); S.n(A,'A','al'); S.n(B,'B','ar'); }},

arsimet:{b:'Pi’yi iki çokgenin arasına sıkıştırmak',y:'Sıkıştırma',v:r`Çapı $1$ olan çember; çevresi $\pi$. İçine ve dışına düzgün $n$⁠‑gen çiz; çevreleri $b_n$ (iç) ve $a_n$ (dış).`,g:r`$b_n<\pi<a_n$ ve $a_{2n}=\frac{2a_nb_n}{a_n+b_n}$, $b_{2n}=\sqrt{a_{2n}b_n}$.`,a:[
[r`$\theta=\frac{180^\circ}n$ ile $b_n=n\sin\theta$ ve $a_n=n\tan\theta$.`,r`Yarıçap $\frac12$: iç kenar $\sin\theta$, dış kenar $\tan\theta$.`],
[r`$b_n<\pi<a_n$.`,'İç çokgenin kenarları yaylardan kısa; dış çokgen çemberi sarar.'],
[r`$\frac{2a_nb_n}{a_n+b_n}=\frac{2n\sin\theta}{1+\cos\theta}=2n\tan\frac\theta2=a_{2n}$.`,r`$\frac{\sin\theta}{1+\cos\theta}=\tan\frac\theta2$.`],
[r`$a_{2n}b_n=2n\tan\frac\theta2\cdot n\sin\theta=\left(2n\sin\frac\theta2\right)^2=b_{2n}^2$.`,r`$\sin\theta=2\sin\frac\theta2\cos\frac\theta2$.`],
[r`Altıgenle başla: $b_6=3$, $a_6=2\sqrt3$. Dört kez katla:

$$3{,}14103<\pi<3{,}14272$$`,r`$6\to12\to24\to48\to96$.`]],
s:r`Arşimet’in trigonometrisi ve ondalık yazısı yoktu; $\sqrt3$ ü bile kesirlerle sınırladı. Sonucu $3\frac{10}{71}<\pi<3\frac17$ biçiminde yazdı.`,
al:[-1.25,1.25,-1.2,1.2],c(S){ const n=[6,6,6,12,24,48][Math.min(5,S.k)],q=(R,m)=>Array.from({length:m},(_,i)=>u(PI/2+2*PI*i/m,R)); S.p(q(1/co(PI/n),n),2,2,2.5,.14); S.c([0,0],1,'m',2.5); S.p(q(1,n),1,1,2.5,.2); S.y([0,0],n+'-gen','o','m',1.3); }},

eratosthenes:{b:'Gölgeden Dünya’nın çevresi',y:'Doğrudan',v:r`Güneş ışınları paralel. Syene’de güneş tam tepede; aynı anda İskenderiye’de dik sopanın gölgesi $7{,}2^\circ$ açı yapıyor. İki kent aynı boylamda sayılıyor.`,g:r`Çevre, iki kent arasındaki yolun $50$ katıdır.`,a:[
[r`Sopayı ve Syene’deki kuyuyu uzat. İkisi de Dünya’nın merkezinden geçer.`,'Dik duran şeyler merkeze bakar.'],
[r`Merkezdeki açı da $7{,}2^\circ$’dir.`,'Paralel iki ışın, bir kesen: ters açılar eşit.'],
[r`$\frac{\text{iki kentin arası}}{\text{çevre}}=\frac{7{,}2}{360}=\frac1{50}$.`,'Yay, merkez açıyla orantılıdır.'],
[r`Çevre $=50\times$ (iki kentin arası).`,'Çapraz çarpım.']],
s:r`İspat kusursuz, **hipotezleri** yaklaşıktır: kentler tam aynı boylamda değil, ışınlar da tam paralel değil. Bir sonucun ne kadar iyi olduğu, hipotezlerin ne kadar iyi tuttuğuna bağlıdır.`,
al:[-1.25,2,-.45,1.3],c(S){ const a=.42,B=u(a),A=[1,0]; S.c([0,0],1,'m',3,1,.12); S.d([[2,0],A],3,2.5); S.d([[2,B[1]*1.12],[B[0]*1.12,B[1]*1.12]],3,2.5); S.v(1,()=>{ S.d([[0,0],A],2,2.5,[7,5]); S.d([[0,0],B],2,2.5,[7,5]); }); S.d([B,[B[0]*1.22,B[1]*1.22]],'m',5); S.v(2,()=>{ S.a([0,0],A,B,40,1,'7,2°'); }); S.a([B[0]*1.12,B[1]*1.12],[0,0],[-1,B[1]*1.12],24,1); S.v(3,()=>{ const y=[]; for(let i=0;i<=20;i++) y.push(u(a*i/20)); S.d(y,1,6); }); S.y([1.4,-.02],'Syene','a'); S.y([1.52,B[1]*1.16],'İskenderiye','u'); S.y([1.42,-.36],'açı büyütüldü','o','s',.85); S.n([0,0],'','o'); }},

dokuzbolum:{b:'Satır işlemleri çözümü değiştirmez',y:'Doğrudan',v:r`Bir denklem sistemi. İzin verilen işlemler: iki satırın yerini değiştir; bir satırı sıfırdan farklı bir sayıyla çarp; bir satıra başka bir satırın katını ekle.`,g:'Yeni sistemin çözümleri, eskisininkilerle **tam olarak** aynıdır.',a:[
[r`Bir çözüm bütün eşitlikleri sağlıyorsa, eşitliklerin katını ve toplamını da sağlar. Demek eski çözümler kaybolmaz.`,'Eşitliğin iki yanına aynı şeyi yaptık.'],
[r`Her işlemin **geri dönüşü** vardır: yerleri yine değiştir; $c$ yerine $\frac1c$ ile çarp; eklediğin katı çıkar.`,r`$c\neq0$ koşulu burada gerekti.`],
[r`Geri dönüşler de izin verilen işlemlerdir. 1. adıma göre yeni çözümler de eski sistemi sağlar.`,'Yolu tersine yürü.'],
[r`İki yönde de kayıp yok: çözüm kümeleri aynı.`,'Bitti.']],
s:r`Sıfırla çarpmanın yasak olması bu yüzden: $0=0$ satırından eski denklem geri gelmez, yeni ve sahte çözümler doğar.`},

hypatia:{b:'İki çivi, bir ip: elipsin denklemi',y:'Doğrudan',v:r`Odaklar $(-c,0)$ ve $(c,0)$. Uzaklıkları toplamı $2a$ olan $P(x,y)$ noktaları, $a>c>0$. $b^2=a^2-c^2$.`,g:r`$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$`,a:[
[r`$d_1+d_2=2a$. $d_1^2-d_2^2=(x+c)^2-(x-c)^2=4cx$.`,'Uzaklık formülü; kareler sadeleşir.'],
[r`$d_1-d_2=\frac{4cx}{2a}=\frac{2cx}a$.`,r`$d_1^2-d_2^2=(d_1-d_2)(d_1+d_2)$.`],
[r`Topla, ikiye böl: $d_1=a+\frac{cx}a$.`,'Toplam ve farktan birincisini bul.'],
[r`Karesini al: $(x+c)^2+y^2=a^2+2cx+\frac{c^2x^2}{a^2}$. $2cx$ gider.`,r`$d_1^2$ nin iki yazılışı.`],
[r`$x^2\cdot\frac{a^2-c^2}{a^2}+y^2=a^2-c^2$. $b^2$ ye böl.`,r`$b^2=a^2-c^2$.`]],
s:r`Adımlar geri de yürünür: denklemi sağlayan her nokta uzaklık koşulunu da sağlar. $d_1=a+\frac cax$ satırı ise gezegenlerin Güneş’e uzaklığını verir.`,
al:[-2.3,2.3,-1.95,1.95],c(S){ const a=2,c=1.35,b=Math.sqrt(a*a-c*c),t=S.t*.5+.9,P=[a*co(t),b*si(t)],q=[]; for(let i=0;i<=120;i++) q.push([a*co(2*PI*i/120),b*si(2*PI*i/120)]); S.p(q,1,1,3.5,.12); S.d([[-c,0],P],2,3); S.d([P,[c,0]],3,3); S.n([-c,0],'−c','a',2); S.n([c,0],'c','a',3); S.n(P,'P',P[1]>0?'u':'a','m'); const M=(p,q2)=>[(p[0]+q2[0])/2,(p[1]+q2[1])/2]; S.y(M([-c,0],P),'d₁',P[1]>0?'ul':'al'); S.y(M([c,0],P),'d₂',P[1]>0?'ur':'ar'); }},

brahmagupta:{b:'Sıfırla çarpmak, sıfıra bölmek',y:'Doğrudan',v:r`Toplamanın ve çarpmanın bildiğimiz kuralları; $0$, $a+0=a$ yapan sayı.`,g:r`$a\cdot0=0$. Ayrıca $a\neq0$ ise $\frac a0$ yoktur, $\frac00$ ise belirsizdir.`,a:[
[r`$0+0=0$, demek $a\cdot0=a(0+0)=a\cdot0+a\cdot0$.`,'Dağılma.'],
[r`İki yandan $a\cdot0$ çıkar: $0=a\cdot0$.`,'Eşitlik bozulmaz.'],
[r`$\frac a0=x$ demek $x\cdot0=a$ demektir. Sol taraf hep $0$; $a\neq0$ ise **hiçbir** $x$ olmaz.`,'Bölme, çarpmanın tersidir.'],
[r`$\frac00=x$ için $x\cdot0=0$ gerekir; bunu **her** $x$ sağlar. Tek bir değer seçilemez.`,'Çok fazla cevap da cevap değildir.']],
s:r`Brahmagupta sıfırın toplama ve çarpma kurallarını doğru yazdı, ama $\frac00=0$ dedi. Bugünkü yanıt son satırdadır: tanımsız.`},

harezmi:{b:'Kareyi tamamlayarak denklem çözmek',y:'İnşa',v:r`$x^2+bx=c$, $b>0$, $c>0$; $x$ bir uzunluk.`,g:r`$x=\sqrt{\left(\frac b2\right)^2+c}-\frac b2$`,a:[
[r`Kenarı $x$ olan bir kare çiz. İki yanına $\frac b2$ genişliğinde birer şerit ekle.`,r`Toplam alan $x^2+2\cdot\frac b2x=x^2+bx=c$.`],
[r`Köşede kenarı $\frac b2$ olan bir kare eksik. Onu koy.`,r`Alanı $\left(\frac b2\right)^2$.`],
[r`Büyük karenin kenarı $x+\frac b2$, alanı $c+\left(\frac b2\right)^2$.`,'Aynı alanı iki yoldan yazdık.'],
[r`Karekök al: $x+\frac b2=\sqrt{\left(\frac b2\right)^2+c}$.`,'Uzunluk artıdır.']],
s:r`$x^2+10x=39$: eksik kare $25$, büyük kare $64$, kenarı $8$, $x=3$. Harezmî eksi kök $-13$ ü yazmadı; onun için $x$ bir uzunluktu.`,
al:[-.35,2.35,-.35,2.35],c(S){ const x=1.15,k=.8; S.p([[0,k],[x,k],[x,k+x],[0,k+x]],1,1,3,.35); S.y([x/2,k+x/2],'x²','o','m',1.4); S.v(1,()=>{ S.p([[x,k],[x+k,k],[x+k,k+x],[x,k+x]],2,2,3,.3); S.p([[0,0],[x,0],[x,k],[0,k]],2,2,3,.3); S.y([x+k/2,k+x/2],'(b/2)·x'); S.y([x/2,k/2],'(b/2)·x'); }); S.v(2,()=>{ S.p([[x,0],[x+k,0],[x+k,k],[x,k]],3,3,3,.4); S.y([x+k/2,k/2],'(b/2)²'); }); S.v(3,()=>{ S.p([[0,0],[x+k,0],[x+k,x+k],[0,x+k]],null,'m',4.5); S.y([(x+k)/2,x+k+.02],'x + b/2','u'); }); }},

kindi:{b:'Yer değiştirme şifresi sıklıkları gizleyemez',y:'Değişmez',v:r`Şifre, her harfin yerine **hep aynı** harfi koyar ve farklı harflere farklı harfler verir: $f$.`,g:r`Şifreli metinde $f(h)$ harfi, düz metinde $h$ nin geçtiği kadar geçer.`,a:[
[r`Düz metinde $h$ olan her yerde şifreli metinde $f(h)$ vardır.`,'Kural.'],
[r`Şifreli metinde $f(h)$ olan bir yerde, düz metinde başka bir harf olamaz.`,r`$f(g)=f(h)$ ise $g=h$: şifre geri çözülebilmeli.`],
[r`Demek iki harf **aynı yerlerde** geçer; sayıları eşittir.`,'1. ve 2. adım.'],
[r`Öyleyse sıklık listesi, adları değişmiş ama **sayıları aynı** kalmış bir listedir. En sık harfler büyük olasılıkla dilin en sık harfleridir.`,'Son cümle kesin değil, olasılıktır; kısa metinde yanıltabilir.']],
s:'Şifreyi kıran şey anahtarı denemek değil, **değişmeyeni** görmek oldu. Modern şifreler tam bu yüzden sıklıkları da dümdüz eder.'},

biruni:{b:'Ufkun alçalmasından Dünya’nın yarıçapı',y:'Doğrudan',v:r`Dağın yüksekliği $h$. Tepeden bakınca ufuk, yatayın $\alpha$ kadar altında görünüyor. Dünya $R$ yarıçaplı küre.`,g:r`$R=\frac{h\cos\alpha}{1-\cos\alpha}$`,a:[
[r`Bakış doğrusu ufukta küreye teğettir, oradaki yarıçapa diktir.`,'Teğet, yarıçapa diktir.'],
[r`Merkez, ufuk noktası ve tepe bir dik üçgen kurar; hipotenüsü $R+h$.`,'Tepe, merkezden bu kadar uzakta.'],
[r`Merkezdeki açı da $\alpha$’dır.`,r`Yatay, tepedeki dikeye diktir. İkisi de aynı açının tümleri.`],
[r`$\cos\alpha=\frac R{R+h}$.`,'Komşu bölü hipotenüs.'],
[r`$R\cos\alpha+h\cos\alpha=R$, demek $R=\frac{h\cos\alpha}{1-\cos\alpha}$.`,r`$R$ yi yalnız bırak.`]],
s:r`$\alpha$ yarım dereceden biraz fazladır ve $1-\cos\alpha$ çok küçüktür: açıdaki ufak bir hata $R$’de çok büyür. Yöntem kusursuz, ölçüm çok zordu.`,
al:[-1.5,1.7,-.3,1.95],c(S){ const R=1,H=.55,T2=[0,R+H],a=Math.acos(R/(R+H)),Q=[R*si(a),R*co(a)]; const y=[]; for(let i=0;i<=80;i++) y.push(u(-.25+(PI+.5)*i/80)); S.d(y,1,3); S.d([[-1.3,R+H],[1.6,R+H]],'s',2,[7,6]); S.d([T2,[Q[0]+.62*(Q[0]-T2[0])/1,Q[1]+.62*(Q[1]-T2[1])]],2,3); S.d([[0,0],T2],'m',3); S.a(T2,[1,R+H],Q,44,1,'α'); S.v(1,()=>{ S.d([[0,0],Q],3,3); S.a(Q,[0,0],T2,20,3,'',true); }); S.v(3,()=>S.a([0,0],T2,Q,36,1,'α')); S.y([-.04,R/2],'R','l'); S.y([-.04,R+H/2],'h','l'); S.y([Q[0]/2+.04,Q[1]/2-.05],'R','r'); S.n(T2,'tepe','u'); S.n(Q,'ufuk','r',2); S.n([0,0],'','o'); }},

hayyam:{b:'Üçüncü derece denklemi iki eğriyle çözmek',y:'Doğrudan',v:r`$x^3+b^2x=b^2c$, $b>0$, $c>0$. Parabol $x^2=by$; çember $x^2+y^2=cx$.`,g:r`Parabol ile çemberin, başlangıçtan başka kesiştiği noktanın $x$ i denklemin köküdür.`,a:[
[r`Kesişimde $y=\frac{x^2}b$. Çembere koy: $x^2+\frac{x^4}{b^2}=cx$.`,'İki denklem birden sağlanıyor.'],
[r`$b^2$ ile çarp: $x^4+b^2x^2=b^2cx$.`,'Kesirden kurtul.'],
[r`$x\neq0$, demek $x$ e böl: $x^3+b^2x=b^2c$.`,'Başlangıç noktasını ayırmıştık.'],
[r`Böyle bir nokta **vardır**: $x^3+b^2x$, $0$’da $b^2c$’den küçük, $c$’de $c^3+b^2c$ ile büyüktür; arada tam eşit olduğu bir yer olur.`,'Sürekli fonksiyon ara değerleri atlamaz. Fonksiyon arttığı için kök tektir.']],
s:r`Hayyam, köklerin sayılarla yazılan bir formülünü bulamadığını açıkça söyledi ve “bizden sonra gelenler belki bulur” diye umdu. Formül 1545’te geldi.`,
al:[-1,3.6,-.7,2.6],c(S){ const b=1.2,c=3; let l=0,h=c; for(let i=0;i<40;i++){ const m=(l+h)/2; if(m**3+b*b*m<b*b*c) l=m; else h=m; } S.ok([-.9,0],[3.5,0],'s',1.8); S.ok([0,-.6],[0,2.5],'s',1.8); S.c([c/2,0],c/2,2,3); S.e(x=>x*x/b,-.8,1.72,1,3.5); S.n([l,l*l/b],'','o','m',7); S.d([[l,l*l/b],[l,0]],3,2.5,[6,5]); S.y([l,-.04],'kök','a',3); S.y([1.75,2.4],'x² = by','r',1); S.y([2.72,1.42],'x² + y² = cx','u',2); }},

fibonacci:{b:'Tavşanlar neden bu diziyi verir?',y:'Sayma',v:r`Bir çift yavru tavşan. Her çift, ikinci ayından başlayarak **her ay** yeni bir çift doğurur; hiçbiri ölmez. $n$. ayda $T_n$ çift var.`,g:r`$T_{n+2}=T_{n+1}+T_n$, $T_1=T_2=1$`,a:[
[r`$n+2$. aydaki çiftleri ikiye ayır: geçen ay da olanlar ve bu ay doğanlar.`,'Başka çift yok.'],
[r`Geçen ay olanlar $T_{n+1}$ tanedir.`,'Hiçbiri ölmedi.'],
[r`Bu ay doğan çiftler, doğurabilecek yaştaki çiftler kadardır: iki ay önce var olanlar, $T_n$.`,'Bir ay önce doğanlar henüz küçük.'],
[r`Topla: $T_{n+2}=T_{n+1}+T_n$. Dizi: $1,1,2,3,5,8,13,\ldots$`,'“Veya” toplar.']],
s:'Gerçek tavşanlar böyle yaşamaz. Ama aynı “bir önceki artı iki önceki” kuralı, merdiven çıkma yollarından ayçiçeği sarmallarına kadar başka yerlerde de çıkar.'},

tusi:{b:'Tûsî çifti dümdüz gider',y:'Doğrudan',v:r`Yarıçapı $2$ olan çemberin içinde, yarıçapı $1$ olan çember kaymadan yuvarlanıyor. Üstündeki $P$ noktası başta $(2,0)$’da.`,g:r`$P$ hep yatay çap üzerinde kalır.`,a:[
[r`Küçük çemberin merkezi, büyüğün merkezi çevresinde $\theta$ kadar dönsün: $M=(\cos\theta,\sin\theta)$.`,r`$|OM|=2-1=1$.`],
[r`Değme noktası büyük çemberde $2\theta$ uzunluğunda yay geçer.`,r`Yay $=$ yarıçap $\times$ açı.`],
[r`Kaymadığı için küçük çember de aynı uzunlukta yay harcar: kendi içinde $2\theta$ döner, ters yönde.`,r`Yarıçapı $1$: $2\theta$ uzunluk, $2\theta$ açı.`],
[r`$P$ nin merkeze göre yönü $\theta-2\theta=-\theta$ olur: $P=(\cos\theta,\sin\theta)+(\cos\theta,-\sin\theta)$.`,r`Değme noktasının yönü $\theta$.`],
[r`$P=(2\cos\theta,\;0)$. Dikey kısım her zaman sıfır.`,'Dümdüz gidip gelir.']],
s:'İki dönme toplanınca bir doğru çıkıyor. Fourier’nin “her hareket dönmelerin toplamıdır” düşüncesi bunun altı yüz yıl sonraki akrabasıdır.',
al:[-2.25,2.25,-2.2,2.2],c(S){ const q=S.t*.9+.6,M=u(q),P=[2*co(q),0]; S.c([0,0],2,'m',3); S.d([[-2,0],[2,0]],2,2,[7,6]); S.c(M,1,1,3,1,.16); S.d([[0,0],u(q,2)],'s',2); S.d([M,P],3,3); S.a([0,0],[1,0],M,26,2,'θ'); S.n(M,'M','u',1); S.n(P,'P','a',3,7); S.n([0,0],'O','al'); }},

kasi:{b:'On altı basamak neden doğru?',y:'Sıkıştırma',v:r`$n=3\cdot2^{28}$ kenarlı iç çokgen; çapı $1$ olan çemberde çevresi $b_n=n\sin\frac\pi n$.`,g:r`$0<\pi-b_n<10^{-17}$`,a:[
[r`$x>0$ için $x-\frac{x^3}6<\sin x<x$.`,r`Sağdaki yay–kiriş karşılaştırması. Soldaki: fark fonksiyonunun türevi $\cos x-1+\frac{x^2}2$ artıdır.`],
[r`$x=\frac\pi n$ koy, $n$ ile çarp: $\pi-\frac{\pi^3}{6n^2}<b_n<\pi$.`,r`$n\cdot\frac{x^3}6=\frac{\pi^3}{6n^2}$.`],
[r`$\frac{\pi^3}6<5{,}17$ ve $n=805\,306\,368>8\cdot10^8$.`,'Yerine koy.'],
[r`Hata $<\frac{5{,}17}{6{,}4\cdot10^{17}}<10^{-17}$.`,r`$(8\cdot10^8)^2=6{,}4\cdot10^{17}$.`]],
s:'Kâşî kenar sayısını rastgele seçmedi: sonucun hatasını **önceden** hesapladı, yetecek sayıyı buldu, sonra işe koyuldu. Hesaptan önce hata sınırı koymak, bugün de mühendisliğin ilk kuralıdır.'},

cardano:{b:'Üçüncü derece formülü ve olmayan sayı',y:'Doğrudan',v:r`$x^3=px+q$.`,g:r`$u^3+v^3=q$ ve $uv=\frac p3$ olan $u,v$ bulunursa $x=u+v$ köktür. $x^3=15x+4$ te bu yol karmaşık sayılardan geçip $4$ ü bulur.`,a:[
[r`$(u+v)^3=3uv(u+v)+u^3+v^3$.`,'Küp açılımını öbekle.'],
[r`$3uv=p$ ve $u^3+v^3=q$ ise bu, $x^3=px+q$ olur.`,r`$x=u+v$.`],
[r`$u^3$ ve $v^3$ ün toplamı $q$, çarpımı $\frac{p^3}{27}$. İkinci derece denklemin kökleridir:

$$\frac q2\pm\sqrt{\frac{q^2}4-\frac{p^3}{27}}$$`,'Vieta.'],
[r`$p=15$, $q=4$ koy: $2\pm\sqrt{4-125}=2\pm11i$.`,'Karekökün içi eksi çıktı!'],
[r`$(2+i)^3=8+12i-6-i=2+11i$, demek $u=2+i$, $v=2-i$. $uv=5=\frac{15}3$ tutuyor.`,'Bombelli’nin adımı.'],
[r`$x=(2+i)+(2-i)=4$. Denetle: $64=60+4$.`,'Karmaşık sayılar yolda belirdi, sonunda kayboldu.']],
s:r`Kök gerçek, yol karmaşık. Üç gerçek kökü olan denklemlerde bu uğrak **kaçınılmazdır**; bu da ayrı bir teoremdir.`},

descartes:{b:'Her birinci derece denklem bir doğrudur',y:'Doğrudan',v:r`$ax+by=c$; $a$ ve $b$’den en az biri sıfır değil.`,g:'Bu denklemi sağlayan noktalar tam olarak bir doğru oluşturur; her doğrunun da böyle bir denklemi vardır.',a:[
[r`Denklemi sağlayan bir $(x_0,y_0)$ al. Öyle bir nokta vardır.`,r`$b\neq0$ ise $\left(0,\frac cb\right)$; değilse $\left(\frac ca,0\right)$.`],
[r`$ax+by=c$ ile $ax_0+by_0=c$ yi çıkar: $a(x-x_0)+b(y-y_0)=0$.`,'Bu, ilk denkleme denktir.'],
[r`Bu, $(x-x_0,\,y-y_0)$ okunun $(a,b)$ okuna **dik** olması demektir.`,'İç çarpım sıfır.'],
[r`Bir noktadan geçip bir yöne dik olan noktalar bir doğrudur.`,'Doğrunun tanımı.'],
[r`Tersine, bir doğru al; üstünde bir nokta ve ona dik bir $(a,b)$ seç. Aynı hesap geriye yürür.`,'Her doğrunun bir denklemi oldu.']],
s:r`“Doğru” sözcüğü geometriden, “birinci derece” cebirden gelir. Descartes ile Fermat’nın yaptığı, bu iki sözlüğü birbirine çevirmekti.`},

pascal:{b:'Yarım kalan oyunda pay',y:'Sayma',v:r`Yazı-tura oynanıyor. $A$ nın kazanmak için $a$, $B$ nin $b$ sayıya ihtiyacı varken oyun kesiliyor.`,g:r`$n=a+b-1$ atış daha yapılsaydı kesin biterdi. $A$ nın payı

$$\frac{\binom na+\binom n{a+1}+\cdots+\binom nn}{2^n}$$`,a:[
[r`$n$ atışın hepsi yapılmış gibi düşün. $A$ ya en az $a$, ya da $B$ ye en az $b$ sayı düşer; ikisi birden olmaz.`,r`$A$ en çok $a-1$ alırsa $B$ en az $n-(a-1)=b$ alır.`],
[r`Fazladan atışlar kazananı değiştirmez.`,'Oyun bittikten sonra atılan para sonucu bozmaz.'],
[r`$2^n$ eşit olasılıklı diziden, $A$ nın tam $k$ kazandığı dizi sayısı $\binom nk$.`,'Kombinasyon.'],
[r`$k=a,a+1,\ldots,n$ için topla, $2^n$ ye böl.`,r`$A$ nın kazandığı bütün diziler.`]],
s:r`$A$ ya $1$, $B$ ye $2$ sayı gerekiyorsa $n=2$: pay $\frac{2+1}4=\frac34$. Yüz yıl sonra d’Alembert bile, özünde aynı soruya $\frac23$ yanıtını vermişti (1754).`},

leibniz:{ayni:'analiz/temel',b:'Türev ile integral birbirinin tersidir'},

euler:{b:'Yedi köprü yürüyüşü yoktur',y:'Çelişki',v:r`Dört bölge, yedi köprü. Bölgelerdeki köprü ucu sayıları $5,3,3,3$.`,g:'Her köprüden tam bir kez geçen yürüyüş yoktur.',a:[
[r`Böyle bir yürüyüş olsun. Başlangıç ve bitiş dışında bir bölgeye her girişin bir çıkışı vardır.`,'Yolun ortasındasın; kalmıyorsun.'],
[r`Demek o bölgedeki köprü uçları **ikişer ikişer** harcanır: sayıları çifttir.`,'Her köprü tam bir kez kullanıldı.'],
[r`Tek sayıda ucu olan bölgeler ancak başlangıç ve bitiş olabilir: **en çok iki** tane.`,'Yürüyüşün iki ucu var.'],
[r`Königsberg’de dört tane var. **Çelişki.**`,r`$5,3,3,3$ ün hepsi tek.`]],
s:'Tersi de doğrudur: şehir tek parçaysa ve tek uçlu bölge en çok iki taneyse böyle bir yürüyüş her zaman vardır. Euler bunu söyledi; tam ispatını 1873’te Hierholzer yayımladı.',
al:[-2.1,2.3,-1.75,1.75],c(S){ const N=[[-.9,0],[-.9,1.35],[-.9,-1.35],[1.4,0]],K=[[0,1,-.5],[0,1,.5],[0,2,-.5],[0,2,.5],[0,3,0],[1,3,0],[2,3,0]]; K.forEach(([a,b,e])=>{ const p=N[a],q=N[b],y=[]; for(let i=0;i<=20;i++){ const t=i/20; y.push([p[0]+(q[0]-p[0])*t+e*si(PI*t),p[1]+(q[1]-p[1])*t]); } S.d(y,2,4); }); N.forEach((p,i)=>{ S.c(p,.27,S.k>=3?1:'m',3,'z',1); S.y(p,i?'3':'5','o',S.k>=3?'1':'m',1.3); }); }},

gauss:{b:'17 kenar neden çizilebilir?',y:'İnşa',v:r`$\theta=\frac{360^\circ}{17}$ ve $c_k=2\cos k\theta$. Pergel ve cetvelle toplama, çıkarma, çarpma, bölme ve **karekök** yapılabilir.`,g:r`$c_1$ yalnız karekök adımlarıyla bulunur; demek düzgün $17$⁠‑gen çizilebilir.`,a:[
[r`$c_1+c_2+\cdots+c_8=-1$ ve $c_jc_k=c_{j+k}+c_{j-k}$.`,r`$17$ köşenin ağırlık merkezi $0$’dır. İkincisi çarpımı toplama çeviren formül.`],
[r`Sekizi ikiye böl: $A=c_1+c_2+c_4+c_8$, $B=c_3+c_5+c_6+c_7$. $A+B=-1$ ve $AB=-4$.`,r`$16$ çarpımı aç: her $c_k$ dörder kez çıkar, $4\cdot(-1)$.`],
[r`$A$ ve $B$, $t^2+t-4=0$ ın kökleri: **bir karekök**. ($A>0$)`,'Vieta.'],
[r`Yine böl: $c_1+c_4$ ile $c_2+c_8$; toplamları $A$, çarpımları $-1$. Aynı biçimde $c_3+c_5$ ile $c_6+c_7$; toplamları $B$, çarpımları $-1$. **İki karekök** daha.`,r`Dörder çarpımın açılımı $c_1+\cdots+c_8$ eder.`],
[r`Son olarak $c_1+c_4$ biliniyor, $c_1c_4=c_5+c_3$ de biliniyor: **bir karekök** daha ve $c_1$ bulundu.`,'Toplamı ve çarpımı bilinen iki sayı.']],
s:r`$17=2^4+1$; $16$ dört kez ikiye bölündüğü için dört kat karekök yetti. $7$⁠‑gende $6$ üçe de bölünür, küp kök ister; o yüzden pergel ve cetvelle çizilemez.`},

germain:{b:'Kum nerede toplanır?',y:'Doğrudan',v:r`Uçları sabit, uzunluğu $L$ olan tel. Duran dalgası $u(x,t)=\sin\frac{n\pi x}L\cos\omega t$.`,g:r`Hiç kımıldamayan noktalar tam olarak $x=\frac{kL}n$, $k=0,1,\ldots,n$. Kum oralarda kalır.`,a:[
[r`Bir $x$ noktası her an duruyorsa her $t$ için $\sin\frac{n\pi x}L\cos\omega t=0$.`,'Kımıldamamak bu demek.'],
[r`$t=0$ koy: $\cos0=1$, demek $\sin\frac{n\pi x}L=0$.`,'Tek bir an bile yeter.'],
[r`$\frac{n\pi x}L=k\pi$, yani $x=\frac{kL}n$.`,'Sinüsün sıfırları.'],
[r`Tersine, bu noktalarda birinci çarpan $0$’dır; $u$ hep $0$ kalır.`,'İki yön de tamam.']],
s:'Germain’in levhası iki boyutludur ve denklemi çok daha zordur; duran çizgiler o yüzden süslü desenler olur. Düşünce aynıdır: kum, titreşimin sıfır olduğu yere kaçar.',
al:[-.08,1.08,-.62,.62],c(S){ const n=4,A=.42*co(S.t*3.2); S.d([[0,0],[1,0]],'s',1.5,[5,5]); S.e(x=>.42*si(n*PI*x),0,1,'c',1.5); S.e(x=>-.42*si(n*PI*x),0,1,'c',1.5); S.e(x=>A*si(n*PI*x),0,1,1,4); for(let k=0;k<=n;k++){ S.n([k/n,0],'','a',2,7); if(S.k>=3) S.y([k/n,-.46],['0','L/4','L/2','3L/4','L'][k],'a',2); } }},

galois:{b:'Beşinci derecede formül neden yok?',y:'Çelişki',v:r`Beş kökün yer değiştirmeleri. **Bilinen teorem (Galois):** kökler, katsayılardan dört işlem ve köklerle yazılabiliyorsa, bu yer değiştirmelerden üst üste **komütatör** ($aba^{-1}b^{-1}$) alınca sonunda yalnız “hiç kımıldatma” kalır.`,g:'Genel beşinci derece denklemin köklü formülü yoktur.',a:[
[r`Beş harfli üçlü döngülere bak: $(a\,b\,c)$, $a$ yı $b$ ye, $b$ yi $c$ ye, $c$ yi $a$ ya götürür.`,'Hepsi birer yer değiştirme.'],
[r`Beş farklı harf $a,b,c,d,e$ al. $x=(a\,b\,d)$ ve $y=(a\,c\,e)$ nin komütatörü yine bir **üçlü döngüdür**.`,r`$x$ ile $y$ yalnız $a$’da ortak. $xyx^{-1}y^{-1}$, $a$, $b$ ve $c$ yi döndürür, $d$ ile $e$ yi yerinde bırakır.`],
[r`Harfleri uygun seçerek **her** üçlü döngüyü böyle elde ederiz.`,'Harflerin adı önemsiz.'],
[r`Demek üçlü döngüler komütatör almakla **hiç bitmez**: her turda hepsi yeniden çıkar.`,'2. ve 3. adım.'],
[r`Sonunda yalnız “kımıldatma” kalmaz. Teoreme göre formül yoktur.`,'Çelişki.']],
s:r`Beş **farklı** harf şarttı. Dört harfte bu numara yapılamaz; dördüncü dereceye kadar formül olmasının sebebi budur. Baştaki teoremi burada ispatlamadık, kullandık.`},

ada:{b:'Ada’nın hesapladığı sayılar için kural',y:'Doğrudan',v:r`Bernoulli sayıları: $\frac x{e^x-1}=B_0+B_1x+B_2\frac{x^2}{2!}+B_3\frac{x^3}{3!}+\cdots$`,g:r`$B_0=1$ ve $n\ge1$ için

$$\binom{n+1}0B_0+\binom{n+1}1B_1+\cdots+\binom{n+1}nB_n=0$$`,a:[
[r`$x=(e^x-1)\left(B_0+B_1x+B_2\frac{x^2}{2!}+\cdots\right)$.`,'Paydayı karşıya geçir.'],
[r`$e^x-1=x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots$`,'Üstel seri.'],
[r`Sağda $x^{n+1}$ in katsayısını topla: $\sum_{k=0}^n\frac{B_k}{k!\,(n+1-k)!}$.`,'Her çiftten bir terim.'],
[r`Solda yalnız $x$ var. $n=0$: $B_0=1$. $n\ge1$: toplam $0$.`,'Aynı kuvvetlerin katsayıları eşit olmalı.'],
[r`$(n+1)!$ ile çarp: kesirler $\binom{n+1}k$ olur.`,'Kombinasyon formülü.']],
s:r`Her yeni sayı, öncekilerden hesaplanır: $B_1=-\frac12$, $B_2=\frac16$, $B_4=-\frac1{30}$. Bir **döngü**. Ada’nın makineye yazdığı da buydu; onun numaralaması bugünkünden farklıydı.`},

riemann:{ayni:'hipotez/riemann',b:'Asallarla zeta arasındaki köprü'},

cantor:{b:'Bir kümenin alt kümeleri her zaman daha çoktur',y:'Çelişki',v:r`$A$ herhangi bir küme (sonlu ya da sonsuz). $P(A)$, alt kümelerinin kümesi.`,g:r`$A$’dan $P(A)$ ya **örten** hiçbir eşleme yoktur.`,a:[
[r`$f$, her $a\in A$ ya bir $f(a)\subset A$ versin. $D=\{a\in A:\;a\notin f(a)\}$ kümesini kur.`,'Kendi kümesinde olmayanlar.'],
[r`$D=f(d)$ olan bir $d$ var mı? Olsun.`,'Tersini varsay.'],
[r`$d\in D$ ise tanıma göre $d\notin f(d)=D$. Çelişki.`,r`$D$ nin koşulu.`],
[r`$d\notin D$ ise koşul sağlanıyor, $d\in D$ olmalı. Yine çelişki.`,'Başka seçenek yok.'],
[r`$D$, hiçbir elemanın eşi değildir. $f$ örten olamaz.`,r`$f$ yi baştan “herhangi biri” diye seçtik.`]],
s:r`Bu ispat sonsuzun **sonsuz tane** boyu olduğunu söyler: $\mathbb N$, $P(\mathbb N)$, $P(P(\mathbb N))$… Gerçek sayıların köşegen ispatını Düşünme Sanatı’ndaki Cantor durağında bulursun.`},

noether:{b:'Zaman değişmezse enerji korunur',y:'Değişmez',v:r`Hareket denklemi $\frac d{dt}\frac{\partial L}{\partial v}=\frac{\partial L}{\partial x}$, $v=x'$. $L$, zamana açıkça bağlı değil: $L(x,v)$.`,g:r`$E=v\frac{\partial L}{\partial v}-L$ hareket boyunca sabittir.`,a:[
[r`$E$ nin zamana göre türevi:

$$E'=v'\frac{\partial L}{\partial v}+v\frac d{dt}\frac{\partial L}{\partial v}-L'$$`,'Çarpımın türevi.'],
[r`$L'=\frac{\partial L}{\partial x}v+\frac{\partial L}{\partial v}v'$.`,r`Zincir kuralı. $L$ zamana ayrıca bağlı olsaydı burada bir terim daha olurdu: simetri burada kullanıldı.`],
[r`Yerine koy; $v'\frac{\partial L}{\partial v}$ gider:

$$E'=v\left(\frac d{dt}\frac{\partial L}{\partial v}-\frac{\partial L}{\partial x}\right)$$`,'Ortak çarpan.'],
[r`Parantez, hareket denklemine göre $0$’dır. $E'=0$.`,'Hipotez.']],
s:r`$L=\frac12mv^2-U(x)$ koy: $E=\frac12mv^2+U$. Tanıdık enerji! $L$ konuma bağlı değilse aynı hesap $\frac{\partial L}{\partial v}=mv$ yi, yani **momentumu** korur. Noether’in teoremi bunların hepsini bir seferde söyler.`},

godel:{b:'Her şeyi kanıtlayan sistem yoktur',y:'Çelişki',v:r`Aritmetikten söz edebilen, yalnız **doğru** cümleler kanıtlayan ve ispatları bilgisayarla denetlenebilen bir sistem. Durma problemi çözülemez (Turing durağı).`,g:'Bu sistemde doğru olup kanıtlanamayan bir cümle vardır.',a:[
[r`Tersini varsay: her doğru cümle kanıtlanabilsin.`,'Çelişki arayacağız.'],
[r`Sana bir program ve girdi vereyim. “Bu program durur” ve “bu program durmaz” cümlelerinden biri doğrudur, demek biri **kanıtlanabilir**.`,'Bu cümleler sayılarla yazılabilir; Gödel’in asıl buluşu buydu.'],
[r`Bütün metinleri sırayla dene; hangisi iki cümleden birinin ispatıysa dur ve onu söyle.`,'İspatlar denetlenebilir; aradığımız ispat var, sonunda bulunur.'],
[r`Böylece her program için durup durmayacağını söyleyen bir yöntem bulduk. **Çelişki.**`,'Durma problemi çözülemez.']],
s:'Bu, Gödel’in teoreminin biraz zayıf hâlidir: “yalnız doğru cümleler kanıtlar” dedik; Gödel ve Rosser için **çelişkisiz** olmak yetti. Gödel de Turing’den beş yıl önce, başka bir yoldan gitti: “ben kanıtlanamam” diyen cümleyi kurdu.'},

turing:{b:'Durma problemi çözülemez',y:'Çelişki',v:'Programlar da birer metindir; bir programa girdi olarak kendisi verilebilir.',g:r`Her program ve girdi için “durur mu?” sorusunu **her zaman doğru** yanıtlayan bir program yoktur.`,a:[
[r`Olsun: $D(p,x)$, $p$ programı $x$ girdisinde duruyorsa “evet”, yoksa “hayır” desin.`,'Tersini varsay.'],
[r`Yeni bir program $T$ yaz. $T(p)$: $D(p,p)$ yi sor. Yanıt “evet”se **sonsuza kadar dön**; “hayır”sa **dur**.`,'Söylenenin tersini yapan program.'],
[r`$T$ yi kendisine ver. $T(T)$ duruyorsa $D(T,T)=$ “evet” demiştir; o zaman $T$ sonsuza kadar döner. Çelişki.`,r`$T$ nin tanımı.`],
[r`$T(T)$ durmuyorsa $D(T,T)=$ “hayır” demiştir; o zaman $T$ durur. Yine çelişki.`,'Başka seçenek yok.'],
[r`Demek $D$ yoktur.`,'Tek varsayımımız oydu.']],
s:'Cantor’un köşegeniyle aynı numara: “n. satırın n. basamağını değiştir” yerine “kendine sorulunca tersini yap”. Daha hızlı bilgisayar bunu değiştirmez; sorun hızda değil.'},

arf:{b:'Çoğunluk her zaman aynı farkla kazanır',y:'Sayma',v:r`Değişkenler yalnız $0$ ya da $1$; $1+1=0$. $Q$, $2n$ değişkenli, bozulmamış bir ikinci derece biçim. $Q=0$ olanlardan $Q=1$ olanları çıkar: fark $F$.`,g:r`$F$ yalnız $2^n$ ya da $-2^n$ olabilir. Arf değişmezi bu işarettir.`,a:[
[r`$F=\sum_x(-1)^{Q(x)}$.`,r`$Q=0$ ise $+1$, $Q=1$ ise $-1$ katar.`],
[r`$F^2=\sum_x\sum_y(-1)^{Q(x)+Q(y)}$. $y=x+z$ koy.`,r`$x$ sabitken $z$ de bütün değerleri dolaşır.`],
[r`$Q(x+z)=Q(x)+Q(z)+B(x,z)$, burada $B$ her değişkende doğrusaldır. Demek

$$F^2=\sum_z(-1)^{Q(z)}\sum_x(-1)^{B(x,z)}$$`,r`$2Q(x)=0$.`],
[r`$z\neq0$ ise iç toplam $0$’dır: $B(x,z)$ yarısında $0$, yarısında $1$ olur.`,r`Bozulmamış: $B(x_0,z)=1$ olan bir $x_0$ var; $x$ ile $x+x_0$ eşleşir ve işaretleri terstir.`],
[r`Yalnız $z=0$ kalır: $F^2=2^{2n}$. Demek $F=\pm2^n$.`,r`$Q(0)=0$ ve $2^{2n}$ tane $x$.`]],
s:r`$n=2$: $x_1y_1+x_2y_2$ için $10$ sıfır, $6$ bir ($F=4$). $x_1^2+x_1y_1+y_1^2+x_2y_2$ için $6$ sıfır, $10$ bir ($F=-4$). İkisi, değişkenleri ne kadar karıştırırsan karıştır birbirine dönüşemez.`},

shannon:{b:'En şaşırtıcı mesaj, eşit olasılıklı olandır',y:'Doğrudan',v:r`$n$ olası mesaj, olasılıkları $p_1,\ldots,p_n>0$. $H=\sum p_i\log_2\frac1{p_i}$.`,g:r`$H\le\log_2n$; eşitlik yalnız hepsi $\frac1n$ iken.`,a:[
[r`Her $t>0$ için $\ln t\le t-1$, eşitlik yalnız $t=1$’de.`,r`$t-1-\ln t$ nin türevi $1-\frac1t$: en küçük değeri $t=1$’de, $0$.`],
[r`$H-\log_2n=\sum p_i\log_2\frac1{np_i}$.`,r`$\sum p_i=1$, demek $\log_2n=\sum p_i\log_2n$.`],
[r`$t=\frac1{np_i}$ koy: $\ln2\cdot(H-\log_2n)\le\sum p_i\left(\frac1{np_i}-1\right)$.`,'1. adım.'],
[r`Sağ taraf $\sum\frac1n-\sum p_i=1-1=0$.`,r`$n$ tane $\frac1n$.`],
[r`Demek $H\le\log_2n$. Eşitlik için her $np_i=1$ olmalı.`,'1. adımdaki eşitlik koşulu.']],
s:'Türkçede harfler eşit sıklıkta olmadığı için metinler sıkıştırılabilir. Şifrelenmiş ya da zaten sıkıştırılmış bir dosya ise neredeyse eşit sıklıktadır: bir daha sıkıştırınca küçülmez.'},

dortrenk:{b:'Beş renk her haritaya yeter',y:'Tümevarım',v:'Düzlemde kesişmeden çizilmiş bir çizge (bölgeler nokta, komşuluklar kenar).',g:r`Komşular farklı olacak biçimde $5$ renk yeter.`,a:[
[r`Her düzlemsel çizgede en çok $5$ komşulu bir nokta vardır.`,r`Euler formülünden $K\le3N-6$. Hepsi en az $6$ komşulu olsaydı $2K\ge6N$ olurdu.`],
[r`O noktayı ($v$) sil, kalanı $5$ renkle boya.`,'Tümevarım varsayımı.'],
[r`$v$ nin komşularında $5$ rengin hepsi yoksa boşta kalan rengi ver, bitti.`,'Kolay durum.'],
[r`Hepsi varsa komşular sırayla $1,2,3,4,5$ renkli olsun. $1$ renkli komşudan yalnız $1$ ve $3$ renkli noktalarla yürü. $3$ renkli komşuya **ulaşamıyorsan** o parçada $1$ ile $3$ ü değiştir; $v$ ye $1$ ver.`,'Kempe zinciri: değiş tokuş hiçbir komşuluğu bozmaz.'],
[r`Ulaşıyorsan bu yol $v$ ile birlikte kapalı bir halka olur ve $2$ renkli komşuyu $4$ renkliden **ayırır**. O zaman $2$–$4$ değiş tokuşunu yap; $v$ ye $2$ ver.`,'Düzlemde iki yol kesişmeden bu halkayı geçemez.']],
s:'Dört renk için aynı yolla ispat 1879’da Kempe’den geldi; on bir yıl sonra Heawood hatayı buldu ve yöntemin beş renge yettiğini gösterdi. Dört rengin bilinen bütün ispatları bilgisayar kullanıyor.'},

rsa:{ayni:'bilgisayar/rsa',b:'Kilit doğru anahtarla açılır'},

wiles:{ayni:'hipotez/fermat',b:'Fermat’nın kendi ispatı: dördüncü kuvvet'},

perelman:{b:'Küre akarken yuvarlak kalır ve söner',y:'Doğrudan',v:r`Ricci akışı: yüzey ya da uzay, eğriliği ne kadar büyükse o kadar hızlı büzülür, $g'=-2\,\text{Ric}$. Yarıçapı $r$ olan üç boyutlu kürede $\text{Ric}=2\cdot\frac g{r^2}$.`,g:r`Yarıçapı $r_0$ olan küre hep küre kalır, $r(t)^2=r_0^2-4t$ ve $t=\frac{r_0^2}4$’te bir noktaya söner.`,a:[
[r`Ölçü $g=r(t)^2\,g_1$ biçiminde olsun; $g_1$ birim küre.`,'Yuvarlak kaldığını deneyelim.'],
[r`$g'=(r^2)'\,g_1$ ve $-2\,\text{Ric}=-4\,\frac g{r^2}=-4g_1$.`,'Hipotezdeki formül.'],
[r`Eşitle: $(r^2)'=-4$, demek $r^2=r_0^2-4t$.`,'Sabit hızla azalan sayı.'],
[r`Bu gerçekten bir çözümdür ve akışın aynı başlangıçtan tek çözümü vardır.`,'Teklik, Hamilton’ın 1982’deki teoremidir; burada kullandık.']],
s:'Bu, Poincaré sanısının ispatı **değildir**; en kolay örneğidir. Perelman’ın işi, buruşuk uzaylarda akış sırasında oluşan kopmaları denetleyip sonunda her parçanın böyle yuvarlak bir küreye dönüştüğünü göstermekti. O ispat yüzlerce sayfadır.'},

mirzakhani:{b:'Kare bilardoda hangi atış geri döner?',y:'Doğrudan',v:r`Kenarı $1$ olan kare masa. Top eğimi $m$ olan bir doğrultuda atılıyor; köşeye çarpmıyor, sürtünme yok.`,g:r`Yol kendini tekrar eder $\Leftrightarrow m$ rasyoneldir (ya da atış dikeydir).`,a:[
[r`Top kenara çarpınca yolu değil **masayı** yansıt. Yol, kareli bir düzlemde dümdüz bir doğru olur.`,'Yansıma, geliş ve gidiş açılarını eşit yapar.'],
[r`Masa iki yansımada bir eski hâline gelir. Top aynı yerde, aynı yönde $\Leftrightarrow$ düzlemde yatay $2a$, dikey $2b$ kaymıştır ($a$, $b$ tam sayı).`,'Masanın deseni her iki yönde 2’de bir tekrarlar.'],
[r`Doğru böyle bir kaymadan geçiyorsa $m=\frac{2b}{2a}$: **rasyonel**.`,r`$a=0$ ise atış dikeydir.`],
[r`Tersine $m=\frac pq$ ise $2q$ yatayda, $2p$ dikeyde kayınca aynı yere, aynı yöne gelir.`,'Yol tekrar eder.']],
s:'Karede bir satırlık iş olan bu soru, köşe açıları başka olan masalarda bugün bile açıktır: her üçgen masada tekrar eden bir yol var mı, bilinmiyor. Mirzakhani, masayı katlayıp yüzeye çevirme fikrini alıp o yüzeylerin **hepsini birden** inceledi.',
al:[-.15,4.15,-.15,3.15],c(S){ const m=2/3; for(let i=0;i<4;i++) for(let j=0;j<3;j++) S.p([[i,j],[i+1,j],[i+1,j+1],[i,j+1]],(i+j)%2?2:1,i||j?'c':'m',i||j?1.5:4,S.k?(i||j?.1:.25):(i||j?0:.25)); const y0=.17,kat=x=>{ const f=((x%2)+2)%2; return f>1?2-f:f; }; const L=[]; for(let i=0;i<=400;i++){ const x=.05+6*i/400; L.push([kat(x),kat(y0+m*(x-.05))]); } const pr=(S.t*.12)%1; S.dy(L,S.k?1:pr,1,3); S.v(1,()=>S.d([[.05,y0],[4,y0+m*3.95]],2,3.5,[9,6])); const a=.05+6*pr; S.n([kat(a),kat(y0+m*(a-.05))],'','o','m',7); }},

sapka:{b:'İrrasyonel oran, tekrarı yasaklar',y:'Çelişki',v:r`Bir döşemede düz ve ters çevrilmiş karolar var. **Bilinen (Smith ve arkadaşları):** şapkalarla yapılan döşemelerde bu iki türün oranı $\varphi^4:1$ e yaklaşır, $\varphi=\frac{1+\sqrt5}2$.`,g:'Şapka döşemesi hiçbir kaymada kendisiyle çakışmaz.',a:[
[r`Tekrar etseydi, düzlemi kaplayan bir **birim parça** olurdu; döşeme onun kopyalarından oluşurdu.`,'Periyodik olmanın anlamı. (Tek yönde tekrar eden hâl de buna indirgenir.)'],
[r`Birim parçada $k$ düz, $l$ ters karo olsun. Bütün düzlemde oran $\frac kl$ olur.`,'Kopyalar aynı.'],
[r`$\frac kl$ rasyoneldir, ama $\varphi^4=\frac{7+3\sqrt5}2$ irrasyoneldir.`,r`$\varphi^2=\varphi+1$; $\sqrt5$ irrasyonel.`],
[r`**Çelişki.** Döşeme tekrar etmez.`,'Varsayım yanlış.']],
s:r`Zor olan kısım hipotezin kendisidir: oranın **her** şapka döşemesinde böyle olduğunu göstermek için yazarlar yüzlerce komşuluğu bilgisayara denetletti. Biz yalnız son halkayı ispatladık.`},

makineler:{b:'Bir makinenin de anlayacağı ispat',y:'Tümevarım',v:r`Doğal sayılar $0$ ve “bir sonraki” ($S$) ile kurulur. Toplama kuralı: $a+0=a$ ve $a+S(b)=S(a+b)$.`,g:r`Her $n$ için $0+n=n$.`,a:[
[r`$n=0$: $0+0=0$.`,r`Birinci kural, $a=0$.`],
[r`$n$ için doğru olsun: $0+n=n$.`,'Tümevarım varsayımı.'],
[r`$0+S(n)=S(0+n)$.`,r`İkinci kural, $a=0$, $b=n$.`],
[r`$S(0+n)=S(n)$. Demek $0+S(n)=S(n)$.`,'Varsayımı yerine koy. Bitti.']],
s:r`“Bu zaten belli” diyorsan dikkat: kurallar $n+0=n$ yi veriyor, $0+n=n$ yi değil. Lean gibi programlar tam bu dört satırı ister ve hiçbirini atlatmaz. Milyonlarca satırlık ispatlar da bu kadar küçük adımlardan yapılır.`}
});
SZ.ispatTarih=['ishango','sumer','babil','ahmes','thales','pisagorcular','elemanlar','arsimet','eratosthenes','dokuzbolum','hypatia','brahmagupta','harezmi','kindi','biruni','hayyam','fibonacci','tusi','kasi','cardano','descartes','pascal','leibniz','euler','gauss','germain','galois','ada','riemann','cantor','noether','godel','turing','arf','shannon','dortrenk','rsa','wiles','perelman','mirzakhani','sapka','makineler'];
})();
