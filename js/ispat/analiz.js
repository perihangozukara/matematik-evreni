/* İspatlar: Analiz */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin;
SZ.ispat('analiz',{
limit:{b:'Toplamın limiti, limitlerin toplamıdır',y:'Doğrudan',v:r`$x\to c$ iken $f(x)\to L$ ve $g(x)\to M$.`,g:r`$f(x)+g(x)\to L+M$`,a:[
[r`Biri sana bir $\varepsilon>0$ versin.`,'Oyunu karşı taraf başlatır.'],
[r`$f$ için bir $\delta_1$ var: $0<|x-c|<\delta_1$ iken $|f(x)-L|<\frac\varepsilon2$. $g$ için de bir $\delta_2$.`,r`Hipotez; $\varepsilon$ yerine $\frac\varepsilon2$ ile kullandık.`],
[r`$\delta$, ikisinin küçüğü olsun.`,'Böylece iki koşul birden sağlanır.'],
[r`$0<|x-c|<\delta$ iken

$$|f(x)+g(x)-(L+M)|\le|f(x)-L|+|g(x)-M|<\frac\varepsilon2+\frac\varepsilon2=\varepsilon$$`,'Üçgen eşitsizliği.'],
[r`Her $\varepsilon$ için bir $\delta$ bulduk. Limitin tanımı budur.`,'Oyunu her zaman kazanırız.']],
s:r`$\frac\varepsilon2$ hilesi analizin en çok kullanılan hilesidir: hatayı baştan bölüştür, sonunda tam tutsun.`},

limit2:{b:'Limit varsa tektir',y:'Çelişki',v:r`$x\to c$ iken $f(x)\to L$ ve $f(x)\to M$.`,g:r`$L=M$`,a:[
[r`$L\neq M$ olsun. $\varepsilon=\frac{|L-M|}2>0$ seç.`,'Tersini varsay.'],
[r`$c$ ye yeterince yakın bir $x$ te $|f(x)-L|<\varepsilon$ **ve** $|f(x)-M|<\varepsilon$.`,r`İki $\delta$ nın küçüğünü al.`],
[r`$|L-M|\le|L-f(x)|+|f(x)-M|<2\varepsilon=|L-M|$.`,'Üçgen eşitsizliği.'],
[r`Bir sayı kendisinden küçük olamaz. Çelişki: $L=M$.`,'Varsayım yanlış.']],
s:'Bir fonksiyon aynı anda iki yere birden varamaz. Bunu bilmeden “limiti” demek bile doğru olmazdı.'},

turev:{b:'Kuvvetin türevi',y:'Doğrudan',v:r`$n\ge1$ tam sayı, $f(x)=x^n$.`,g:r`$f'(x)=n\,x^{n-1}$`,a:[
[r`Tanım: $f'(x)=\lim_{h\to0}\frac{(x+h)^n-x^n}h$.`,'Kiriş eğiminin limiti.'],
[r`$u=x+h$ de. $u^n-x^n=(u-x)(u^{n-1}+u^{n-2}x+\cdots+x^{n-1})$.`,'Açınca ortadaki terimler silinir.'],
[r`$u-x=h$; $h$ ye böl: geriye $n$ terim kalır.

$$u^{n-1}+u^{n-2}x+\cdots+x^{n-1}$$`,r`$h\neq0$ iken bölmek serbest.`],
[r`$h\to0$ iken $u\to x$: her terim $x^{n-1}$ olur.`,'Çarpımların ve toplamların limiti.'],
[r`$n$ tane $x^{n-1}$: $f'(x)=n\,x^{n-1}$.`,'Say ve topla.']],
s:r`Küçük bir kare: kenarı $x$’den $x+h$ ye büyüyünce alanı iki ince şerit kadar artar, $2xh$. $(x^2)'=2x$ te bu iki şerit saklıdır.`},

kurallar:{b:'Zincir kuralı',y:'Doğrudan',v:r`$g$, $a$ noktasında; $f$, $b=g(a)$ noktasında türevli.`,g:r`$(f\circ g)'(a)=f'(g(a))\cdot g'(a)$`,a:[
[r`Bir yardımcı fonksiyon kur: $y\neq b$ iken $\varphi(y)=\frac{f(y)-f(b)}{y-b}$, ve $\varphi(b)=f'(b)$.`,'Kiriş eğimi; boşluk doğru değerle doldurulmuş.'],
[r`$\varphi$, $b$’de süreklidir.`,r`$f$ türevli olduğu için $y\to b$ iken kiriş eğimi $f'(b)$ ye gider.`],
[r`Her $y$ için $f(y)-f(b)=\varphi(y)\,(y-b)$.`,r`$y=b$ iken de doğru: iki yan $0$.`],
[r`$y=g(x)$ koy, $x-a$ ya böl:

$$\frac{f(g(x))-f(g(a))}{x-a}=\varphi(g(x))\cdot\frac{g(x)-g(a)}{x-a}$$`,r`$x\neq a$.`],
[r`$x\to a$: $g(x)\to b$, demek $\varphi(g(x))\to f'(b)$. İkinci çarpan $g'(a)$ ya gider.`,r`$g$ türevli olduğu için süreklidir.`]],
s:r`“$\frac{dy}{du}\cdot\frac{du}{dx}$ te $du$ sadeleşir” güzel bir anımsatıcıdır ama ispat değildir: $g(x)-g(a)$ sıfır olabilir ve sıfırla sadeleştirilmez. $\varphi$ tam bu deliği kapatıyor.`},

ekstremum:{b:'Ortalama değer teoremi ve işaret tablosu',y:'Doğrudan',v:r`$f$, $[a,b]$’de sürekli, $(a,b)$’de türevli.`,g:r`$f'(c)=\frac{f(b)-f(a)}{b-a}$ olan bir $c$ vardır. Buradan: $f'>0$ ise $f$ artar.`,a:[
[r`$m=\frac{f(b)-f(a)}{b-a}$ de, iki ucu birleştiren doğruyu $f$’den çıkar:

$$h(x)=f(x)-f(a)-m(x-a)$$`,r`$h(a)=h(b)=0$.`],
[r`$h$ hep $0$ ise her $c$ olur. Değilse en büyük ya da en küçük değerini **içeride** bir $c$’de alır.`,'Kapalı aralıkta sürekli fonksiyon en büyük ve en küçük değerine ulaşır; uçlarda değeri $0$.'],
[r`Orada $h'(c)=0$, yani $f'(c)=m$.`,'Tepede ve çukurda eğim sıfırdır (Derine in).'],
[r`$x_1<x_2$ ve $f'>0$ olsun: $f(x_2)-f(x_1)=f'(c)(x_2-x_1)>0$. Demek $f$ artar.`,r`Teoremi $[x_1,x_2]$ ye uygula.`]],
s:r`Yüz kilometreyi bir saatte aldıysan, bir an tam $100$ km/sa hızla gitmişsindir. Ortalama hız radarı bu teoremle ceza yazar.`,
al:[-.6,5.4,-.6,4.8],c(S){ const f=x=>.5+.95*x-.02*x+1.05*si(1.25*x)*.8,a=.4,b=4.6,m=(f(b)-f(a))/(b-a); S.ok([-.4,0],[5.3,0],'s',1.8); S.ok([0,-.4],[0,4.7],'s',1.8); S.e(f,a,b,'m',3.5); S.n([a,f(a)],'','o'); S.n([b,f(b)],'','o'); S.y([a,-.03],'a','a'); S.y([b,-.03],'b','a'); S.v(1,()=>S.d([[a,f(a)],[b,f(b)]],2,3,[8,6])); S.v(3,()=>{ let c=a; let en=0; for(let x=a;x<b;x+=.005){ const d=f(x)-f(a)-m*(x-a); if(d>en){ en=d; c=x; } } S.d([[c-1.1,f(c)-1.1*m],[c+1.1,f(c)+1.1*m]],1,4); S.n([c,f(c)],'c','u',1,6); S.d([[c,0],[c,f(c)]],1,1.6,[5,5]); }); }},

integral:{b:'Alt ve üst toplamlar aynı sayıda buluşur',y:'Sıkıştırma',v:r`$f$, $[a,b]$ aralığında artan bir fonksiyon.`,g:r`Dilimler inceldikçe alttan ve üstten çizilen dikdörtgenlerin toplamı **aynı** sayıya gider.`,a:[
[r`Aralığı $n$ eş parçaya böl: her dilim $\Delta=\frac{b-a}n$ genişliğinde.`,'Hazırlık.'],
[r`Alt dikdörtgenin boyu dilimin **sol** ucundan, üst dikdörtgenin boyu **sağ** ucundan gelir.`,r`$f$ artan olduğu için.`],
[r`Farkları topla. Ardışık terimler birbirini götürür:

$$\text{Üst}-\text{Alt}=\Delta\left(f(b)-f(a)\right)$$`,'Küçük farklar üst üste kaydırılınca tek bir sütun eder.'],
[r`$n\to\infty$ iken $\Delta\to0$, demek fark $0$ a gider.`,r`$f(b)-f(a)$ sabit bir sayı.`],
[r`Bütün alt toplamlar bütün üst toplamların altında; aralarındaki boşluk kapanıyor. Arada tek bir sayı kalır: **integral**.`,'Gerçek sayılarda boşluk yoktur.']],
s:'Azalan fonksiyonlarda aynı ispat ters yönde çalışır. İnişli çıkışlı bir fonksiyonu artan ve azalan parçalara bölersin.',
al:[-.5,5.3,-.5,4.1],c(S){ const f=x=>.35+.14*x*x,a=.3,b=4.7,n=[5,5,5,5,16,40][S.k]||40,d=(b-a)/n; S.ok([-.3,0],[5.2,0],'s',1.8); S.ok([0,-.3],[0,4],'s',1.8); for(let i=0;i<n;i++){ const x=a+i*d; S.p([[x,0],[x+d,0],[x+d,f(x)],[x,f(x)]],1,n<20?1:null,1.6,.42); if(S.k>=2||S.k===0) S.p([[x,f(x)],[x+d,f(x)],[x+d,f(x+d)],[x,f(x+d)]],3,n<20?3:null,1.6,.45); if(S.k===3) S.p([[b+.08,f(x)],[b+.08+Math.min(d,.45),f(x)],[b+.08+Math.min(d,.45),f(x+d)],[b+.08,f(x+d)]],3,3,1.6,.6); } S.e(f,a,b,'m',3.5); }},

temel:{b:'Analizin temel teoremi',y:'Sıkıştırma',v:r`$f$ sürekli. $F(x)=\int_a^xf(t)\,dt$: $a$’dan $x$ e kadar biriken alan.`,g:r`$F'(x)=f(x)$, ve $G'=f$ olan her $G$ için $\int_a^bf=G(b)-G(a)$.`,a:[
[r`$\frac{F(x+h)-F(x)}h=\frac1h\int_x^{x+h}f(t)\,dt$.`,'Alanların farkı, aradaki ince şerittir.'],
[r`$\varepsilon>0$ olsun. $h$ yeterince küçükse şeritteki bütün yükseklikler $f(x)-\varepsilon$ ile $f(x)+\varepsilon$ arasındadır.`,r`$f$ sürekli. Hipotez burada kullanıldı.`],
[r`Yüksekliklerin ortalaması da o aralıktadır.`,r`$\frac1h\int$, ortalama yükseklik demektir.`],
[r`$\varepsilon$ istediğin kadar küçük olabilir: limit $f(x)$’tir. $F'(x)=f(x)$.`,'Türevin tanımı.'],
[r`$G'=f$ ise $(G-F)'=0$, demek $G-F$ **sabittir**.`,'Ortalama değer teoremi: türevi hep $0$ olan fonksiyon hiç kımıldamaz.'],
[r`$\int_a^bf=F(b)-F(a)=G(b)-G(a)$.`,r`$F(a)=0$; sabit fark çıkarmada kaybolur.`]],
s:'Bir ucunda eğim, öbür ucunda alan. İki bin yıl ayrı duran iki sorunun birbirinin tersi olduğunu bu altı adım söylüyor.',
al:[-.5,5.3,-.7,3.7],c(S){ const f=x=>1.7+.75*si(1.1*x+.4),a=.4,x=3,h=S.k<2?.95:S.k<4?.5:.22; const al=(p,q,c,s)=>{ const n=[[p,0]]; for(let i=0;i<=40;i++){ const t=p+(q-p)*i/40; n.push([t,f(t)]); } n.push([q,0]); S.p(n,c,null,0,s); }; al(a,x,1,.35); S.v(1,()=>al(x,x+h,3,.75)); S.ok([-.3,0],[5.2,0],'s',1.8); S.ok([0,-.3],[0,3.6],'s',1.8); S.e(f,.1,5,'m',3.5); S.y([a,-.03],'a','a'); S.y([x,-.03],'x','a'); if(S.k) S.y([x+h+.08,-.03],'x + h','ar'); S.y([1.6,.95],'F(x)','o','m',1.2); S.v(2,()=>{ S.d([[x-.3,f(x)+.22],[x+1.6,f(x)+.22]],2,2,[6,5]); S.d([[x-.3,f(x)-.42],[x+1.6,f(x)-.42]],2,2,[6,5]); }); }},

teknik:{b:'Değişken değiştirme kuralı',y:'Doğrudan',v:r`$f$ sürekli, $g$ nin türevi sürekli.`,g:r`$$\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(u)\,du$$`,a:[
[r`$F'=f$ olan bir $F$ al.`,'Temel teorem: sürekli her fonksiyonun böyle bir $F$ si vardır.'],
[r`$(F(g(x)))'=f(g(x))\cdot g'(x)$.`,'Zincir kuralı.'],
[r`Demek sol taraf $F(g(b))-F(g(a))$.`,'Temel teoremin ikinci yarısı.'],
[r`Sağ taraf da $F(g(b))-F(g(a))$.`,r`Aynı teorem, bu kez $u$ ile.`]],
s:r`$u=g(x)$, $du=g'(x)\,dx$ yazımı bir sihir değil, zincir kuralının tersinden okunmasıdır. **Sınırları değiştirmeyi** unutma: teorem onları da değiştiriyor.`},

donel:{b:'Cebrail’in borusu: boyası biter, badanası bitmez',y:'Doğrudan',v:r`$y=\frac1x$ eğrisi, $x\ge1$, yatay eksen çevresinde döndürülüyor.`,g:r`Hacmi tam $\pi$, yüzey alanı **sonsuz**.`,a:[
[r`$x=b$ ye kadar hacim: $\pi\int_1^b\frac1{x^2}\,dx=\pi\left(1-\frac1b\right)$.`,'Disk yöntemi.'],
[r`$b\to\infty$: hacim $\pi$ ye gider.`,r`$\frac1b\to0$.`],
[r`Yüzey: $2\pi\int_1^b\frac1x\sqrt{1+\frac1{x^4}}\,dx$.`,r`Dönel yüzey: çevre çarpı eğrinin boyu.`],
[r`Karekök $1$’den büyük, demek yüzey en az $2\pi\int_1^b\frac1x\,dx=2\pi\ln b$.`,'Alttan sınırla.'],
[r`$\ln b\to\infty$: yüzey sınırsız büyür.`,'Alt sınırı bile sonsuza gidiyor.']],
s:r`Boruyu $\pi$ litre boyayla doldurabilirsin ama içini fırçayla boyayamazsın. Çelişki yok: gerçek boyanın bir kalınlığı vardır, boru ise bir noktadan sonra boyadan ince.`,
al:[-.2,9.4,-3.1,2.7],c(S){ const f=x=>2.2/x; const q=[],w=[]; for(let i=0;i<=80;i++){ const x=1+8*i/80; q.push([x,f(x)]); w.unshift([x,-f(x)]); } S.p([...q,...w],1,null,0,.22); S.d(q,1,3); S.d(w,1,3); S.ok([0,0],[9.1,0],'s',1.6); for(let i=0;i<9;i++){ const x=1+i,y=f(x); S.g.save(); S.g.strokeStyle=S.renk('2'); S.g.lineWidth=2; S.g.beginPath(); S.g.ellipse(S.X(x),S.Y(0),y*S.o*.22,y*S.o,0,0,2*PI); S.g.stroke(); S.g.restore(); } S.y([1.2,-2.3],'x = 1','a','s'); S.y([5,1],'y = 1/x','u',1); }},

taylor:{b:'Euler formülü',y:'Doğrudan',v:r`$e^x$, $\cos x$ ve $\sin x$ in serileri her sayıda (karmaşık sayılarda da) yakınsar.`,g:r`$e^{i\theta}=\cos\theta+i\sin\theta$`,a:[
[r`$e^{i\theta}=1+i\theta+\frac{(i\theta)^2}{2!}+\frac{(i\theta)^3}{3!}+\cdots$`,r`Üstel seride $x$ yerine $i\theta$.`],
[r`$i$ nin kuvvetleri döner: $1,\;i,\;-1,\;-i,\;1,\ldots$`,r`$i^2=-1$.`],
[r`Çift üsleri topla: $1-\frac{\theta^2}{2!}+\frac{\theta^4}{4!}-\cdots=\cos\theta$.`,'Kosinüsün serisi.'],
[r`Tek üsleri topla: $i\left(\theta-\frac{\theta^3}{3!}+\frac{\theta^5}{5!}-\cdots\right)=i\sin\theta$.`,'Sinüsün serisi.'],
[r`Toplam: $e^{i\theta}=\cos\theta+i\sin\theta$. $\theta=\pi$ koy: $e^{i\pi}+1=0$.`,'Seri mutlak yakınsak olduğu için terimlerin sırasını değiştirebiliriz.']],
s:r`Son gerekçe önemsiz değildir: mutlak yakınsamayan serilerde terimlerin sırasını değiştirmek **toplamı değiştirebilir**.`},

taylor2:{b:'e sayısı bir kesir değildir',y:'Çelişki',v:r`$e=1+\frac1{1!}+\frac1{2!}+\frac1{3!}+\cdots$`,g:r`$e$ irrasyoneldir.`,a:[
[r`$e=\frac pq$ olsun; $p,q$ pozitif tam sayı.`,'Tersini varsay.'],
[r`$q!\,e$ tam sayıdır. $q!\left(1+\frac1{1!}+\cdots+\frac1{q!}\right)$ de tam sayıdır.`,r`$q!$, $q$ ya kadar bütün faktöriyellere bölünür.`],
[r`Farkları $R$ de tam sayı olmalı:

$$R=\frac1{q+1}+\frac1{(q+1)(q+2)}+\cdots$$`,'Serinin geri kalanı.'],
[r`$R>0$, ama $R<\frac1{q+1}+\frac1{(q+1)^2}+\cdots=\frac1q\le1$.`,'Paydaları küçülttük, geometrik seri oldu.'],
[r`$0$ ile $1$ arasında tam sayı yoktur. **Çelişki.**`,'Varsayım yanlış.']],
s:r`$\pi$ nin irrasyonelliği aynı fikirle ispatlanır: $0$ ile $1$ arasında bir tam sayı kur. Kara Delik’teki $\pi$ sorusunun yanında bulursun.`},

seri:{b:'Harmonik seri sonsuza gider',y:'Doğrudan',v:r`$S_n=1+\frac12+\frac13+\cdots+\frac1n$`,g:r`$S_n$ sınırsız büyür.`,a:[
[r`Terimleri öbekle: $\frac13+\frac14>\frac14+\frac14=\frac12$.`,r`$\frac13>\frac14$.`],
[r`$\frac15+\frac16+\frac17+\frac18>4\cdot\frac18=\frac12$.`,'Dört terimin en küçüğü $\\frac18$.'],
[r`Genel olarak $2^k$’dan sonraki $2^k$ terimin her biri en az $\frac1{2^{k+1}}$, toplamları en az $\frac12$.`,r`$2^k\cdot\frac1{2^{k+1}}=\frac12$.`],
[r`Demek $S_{2^k}\ge1+\frac k2$.`,r`$1$ ve $k$ tane öbek.`],
[r`$k$ yı büyüterek her sayıyı geçersin.`,'Üst sınır yok.']],
s:r`Terimler sıfıra gittiği hâlde toplam sonsuz. Ama ne yavaş: $S_n$ in $100$ ü geçmesi için $10^{43}$’ten çok terim gerekir.`,
al:[-.3,8.3,-1,2.6],c(S){ let x=0; const R=[1,2,3]; for(let i=1;i<=16;i++){ const o=i===1?0:Math.ceil(Math.log2(i)); const w=1/i*2.35; S.p([[x,0],[x+w,0],[x+w,1.2],[x,1.2]],R[o%3],R[o%3],2,S.k>=1&&o<=S.k+1||S.k>3?.55:.2); if(i<=4) S.y([x+w/2,.6],i===1?'1':'1/'+i); x+=w; } const b=[2.35,3.525]; S.v(1,()=>{ S.d([[3.525,1.45],[4.896,1.45]],1,3); S.y([4.21,1.5],'> ½','u'); }); S.v(2,()=>{ S.d([[4.896,1.45],[6.386,1.45]],2,3); S.y([5.64,1.5],'> ½','u'); }); S.v(3,()=>{ S.d([[6.386,1.45],[7.945,1.45]],3,3); S.y([7.16,1.5],'> ½','u'); }); }},

seri2:{b:'Kareler serisinin toplamı',y:'Sıkıştırma',v:r`$m\ge1$ ve $N=2m+1$. $x_k=\frac{k\pi}N$, $k=1,\ldots,m$.`,g:r`$1+\frac14+\frac19+\frac1{16}+\cdots=\frac{\pi^2}6$`,a:[
[r`$0<x<\frac\pi2$ iken $\sin x<x<\tan x$. Demek

$$\cot^2x<\frac1{x^2}<1+\cot^2x$$`,r`Tersini al, karesini al. $\frac1{\sin^2x}=1+\cot^2x$.`],
[r`De Moivre’dan $\sin Nx$ i aç, $\sin^Nx$ e böl. $t=\cot^2x$ ile

$$\frac{\sin Nx}{\sin^Nx}=\binom N1t^m-\binom N3t^{m-1}+\cdots$$`,r`$(\cos x+i\sin x)^N$ in sanal kısmı.`],
[r`$\sin Nx_k=\sin k\pi=0$. Demek $\cot^2x_1,\ldots,\cot^2x_m$ bu polinomun $m$ farklı köküdür, yani **hepsi**.`,r`Derecesi $m$ olan polinomun en çok $m$ kökü olur.`],
[r`Kökler toplamı: $\sum\cot^2x_k=\frac{\binom N3}{\binom N1}=\frac{2m(2m-1)}6$.`,'Vieta.'],
[r`1. adımı $m$ kök için topla:

$$\frac{2m(2m-1)}6<\frac{N^2}{\pi^2}\sum_{k=1}^m\frac1{k^2}<\frac{2m(2m+2)}6$$`,r`Sağda $m+\frac{2m(2m-1)}6=\frac{2m(2m+2)}6$.`],
[r`$\frac{\pi^2}{N^2}$ ile çarp, $m\to\infty$ yap. İki uç da $\frac{\pi^2}6$ ya gider; ortadaki de gitmek zorunda.`,r`$\frac{2m(2m\pm\cdots)}{(2m+1)^2}\to1$.`]],
s:'Euler sonucu 1734’te buldu. Bu ispat ise yalnız lise bilgisi kullanır: De Moivre, kökler toplamı ve sıkıştırma. Matematikçiler bir teoremi bir kez ispatlayıp bırakmaz, hep daha güzelini arar.'},

diferansiyel:{b:'Yay denkleminin tek çözümü',y:'Değişmez',v:r`$y''=-\omega^2y$, $\omega>0$, $y(0)=p$, $y'(0)=q$.`,g:r`Tek çözüm $y=p\cos\omega t+\frac q\omega\sin\omega t$.`,a:[
[r`Bu fonksiyon çözümdür: iki kez türev alınca $-\omega^2$ çarpanı çıkar, başlangıç değerleri de tutar.`,'Yerine koy.'],
[r`İki çözüm olsun, farkları $z$. O zaman $z''=-\omega^2z$ ve $z(0)=z'(0)=0$.`,'Denklem doğrusal: çözümlerin farkı da çözümdür.'],
[r`$E=(z')^2+\omega^2z^2$ ye bak:

$$E'=2z'z''+2\omega^2zz'=2z'\left(z''+\omega^2z\right)=0$$`,r`Parantezin içi denklemin kendisi.`],
[r`$E$ hiç değişmez. $E(0)=0$, demek hep $0$.`,'Türevi sıfır olan fonksiyon sabittir.'],
[r`İki karenin toplamı $0$ ise ikisi de $0$’dır: $z=0$. İki çözüm aynıymış.`,'Başka çözüm yok.']],
s:r`$E$ fizikteki **enerjidir**. “Enerji korunur” cümlesi burada bir teklik ispatına dönüştü: aynı yerden aynı hızla başlayan iki sarkaç hep birlikte sallanır.`},

coklu:{b:'Çukur mu, tepe mi, eyer mi?',y:'Hâllere ayırma',v:r`$q(x,y)=Ax^2+2Bxy+Cy^2$ ve $D=AC-B^2$.`,g:r`$D>0$, $A>0$: çukur. $D>0$, $A<0$: tepe. $D<0$: eyer.`,a:[
[r`$A\neq0$ iken kareye tamamla:

$$A\,q=(Ax+By)^2+D\,y^2$$`,r`Aç ve denetle: $B^2y^2+(AC-B^2)y^2=ACy^2$.`],
[r`$D>0$ ise sağ taraf, başlangıç dışında hep artıdır. $A>0$ ise $q>0$ (**çukur**), $A<0$ ise $q<0$ (**tepe**).`,r`Sağ taraf $0$ ise önce $y=0$, sonra $x=0$.`],
[r`$D<0$ ise $(1,0)$ yönünde $Aq=A^2>0$, $(-B,A)$ yönünde $Aq=DA^2<0$. $q$ iki işareti de alır: **eyer**.`,'İki yön dene.'],
[r`$A=0$ ve $D<0$ ise $B\neq0$: $q=y(2Bx+Cy)$ yine iki işaret alır.`,'Atlanan hâl kalmasın.'],
[r`Genel $f$’de kritik noktada $f$ ile $f(c)$ nin farkı $\frac12q$ artı çok daha küçük bir hatadır; yakında işareti $q$ belirler.`,r`Taylor: $A=f_{xx}$, $B=f_{xy}$, $C=f_{yy}$.`]],
s:r`$D=0$ iken test **susar**: $x^4+y^4$ çukur, $x^4-y^4$ eyer, ikisinde de $D=0$. O zaman daha yüksek terimlere bakılır.`}
}); })();
