/* İspatlar: Doğanın matematiği */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin;
SZ.ispat('doga',{
altin:{b:'Fibonacci oranı altın orana gider',y:'Doğrudan',v:r`$F_0=0$, $F_1=1$, $F_{n+2}=F_{n+1}+F_n$. $\varphi=\frac{1+\sqrt5}2$, $\psi=\frac{1-\sqrt5}2$.`,g:r`$F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$ ve $\frac{F_{n+1}}{F_n}\to\varphi$`,a:[
[r`$\varphi$ ve $\psi$, $x^2=x+1$ in kökleridir. $x^n$ ile çarp: $x^{n+2}=x^{n+1}+x^n$.`,'Kuvvetleri de Fibonacci kuralına uyar.'],
[r`Öyleyse $G_n=\frac{\varphi^n-\psi^n}{\sqrt5}$ de aynı kurala uyar.`,'Kural doğrusal: farkları ve katları da uyar.'],
[r`$G_0=0$ ve $G_1=\frac{\varphi-\psi}{\sqrt5}=1$.`,r`$\varphi-\psi=\sqrt5$.`],
[r`Aynı başlangıç, aynı kural: her $n$ için $G_n=F_n$.`,'Tümevarım.'],
[r`$|\psi|\approx0{,}618<1$, demek $\psi^n\to0$. Oranda geriye $\frac{\varphi^{n+1}}{\varphi^n}=\varphi$ kalır.`,'Limit.']],
s:r`Başlangıcı $1$ ve $3$ yapsan (Lucas sayıları) oran yine $\varphi$ ye gider. Altın oran başlangıçtan değil **kuraldan** gelir.`},

fraktal:{b:'Mandelbrot kümesinin kalbi',y:'Doğrudan',v:r`$f(z)=z^2+c$.`,g:r`$f$ nin çeken bir sabit noktası vardır $\Leftrightarrow$ $c=\frac\mu2-\frac{\mu^2}4$ ve $|\mu|<1$. Bu bölge bir **kalp eğrisinin** içidir.`,a:[
[r`Sabit nokta: $z^2+c=z$, demek $c=z-z^2$.`,'Kendisine giden nokta.'],
[r`Oradaki türev $\mu=2z$.`,r`$f'(z)=2z$.`],
[r`Nokta çeker $\Leftrightarrow|\mu|<1$.`,r`Yakındaki farklar her adımda yaklaşık $\mu$ ile çarpılır (Kaos dersinde “Derine in”). $|\mu|=1$ sınırdır.`],
[r`$z=\frac\mu2$ yi yerine koy: $c=\frac\mu2-\frac{\mu^2}4$.`,'1. adım.'],
[r`$\mu=e^{it}$ iken $c$, bir çemberin üstünde yuvarlanan eş çemberin çizdiği **kalp eğrisidir**.`,'Şekilde çiziliyor.']],
s:r`Böyle bir $c$ için $0$’dan başlayan yolculuk sabit noktaya gider, yani $c$ kümenin içindedir. Bu son cümle Fatou’nun bir teoremidir; onu burada **ispatlamadık**, yalnız kullandık.`,
al:[-1.35,1,-1.05,1.05],c(S){ const f=t=>[co(t)/2-co(2*t)/4,si(t)/2-si(2*t)/4],q=[]; for(let i=0;i<=160;i++) q.push(f(2*PI*i/160)); S.ok([-1.25,0],[.9,0],'s',1.6); S.ok([0,-1],[0,1],'s',1.6); S.p(q,1,null,0,S.k>=4?.35:.1); S.dy(q,S.k>=5?1:.35+.1*S.k,1,3.5); const t=S.t*.8; S.n(f(t),'c','ur',2,7); S.y([-.3,0],S.k>=3?'|μ| < 1':'','o'); }},

agac:{b:'Sierpiński üçgeni: alanı sıfır, boyutu kesirli',y:'Doğrudan',v:r`Kenarı $1$ olan eşkenar üçgen. Her adımda her üçgenin ortasındaki ters üçgeni çıkar.`,g:r`Kalan alan $0$’dır, kenarların toplamı sonsuzdur, boyut $\frac{\log3}{\log2}\approx1{,}585$.`,a:[
[r`Her adımda bir üçgen, yarı boyda $3$ üçgene dönüşür.`,'Kural.'],
[r`$n$ adım sonra $3^n$ üçgen var, her birinin kenarı $\frac1{2^n}$, alanı ilk alanın $\frac1{4^n}$ i.`,'Alan, uzunluğun karesiyle küçülür.'],
[r`Toplam alan $\left(\frac34\right)^n$ katına iner: $0$ a gider.`,r`$\frac34<1$.`],
[r`Toplam çevre $3\cdot\left(\frac32\right)^n$: sonsuza gider.`,r`$3^n$ üçgen, her birinin çevresi $\frac3{2^n}$.`],
[r`$2$ kat büyütünce $3$ kopya çıkıyor: $2^D=3$, demek $D=\frac{\log3}{\log2}$.`,r`Doğru parçasında $2^1=2$, karede $2^2=4$ kopya çıkar. Boyutun anlamı bu.`]],
s:'Çizgiden kalabalık, yüzeyden seyrek: iki boyut arasında bir yerde. Kıyı şeritleri ve damar ağları da böyle ölçülür.',
al:[-.1,1.1,-.08,.95],c(S){ const n=Math.min(6,S.k+(S.k?1:0)),H=Math.sqrt(3)/2; const f=(a,b,c,d)=>{ if(!d){ S.p([a,b,c],1,null,0,.9); return; } const o=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],x=o(a,b),y=o(b,c),z=o(a,c); f(a,x,z,d-1); f(x,b,y,d-1); f(z,y,c,d-1); }; f([0,0],[1,0],[.5,H],n); }},

kaos:{b:'Kaosun kalbi: açı ikiye katlanıyor',y:'Doğrudan',v:r`$x_{n+1}=4x_n(1-x_n)$, $0\le x_0\le1$.`,g:r`$x_n=\sin^2(2^n\theta)$; başlangıçtaki küçücük bir fark her adımda **ikiye katlanır**.`,a:[
[r`$x_0=\sin^2\theta$ yaz.`,r`$0$ ile $1$ arasındaki her sayı böyle yazılır.`],
[r`$4\sin^2\theta(1-\sin^2\theta)=4\sin^2\theta\cos^2\theta=(2\sin\theta\cos\theta)^2=\sin^2 2\theta$.`,'İki kat açı formülü.'],
[r`Her adım açıyı ikiye katlar: $x_n=\sin^2(2^n\theta)$.`,'Tümevarım.'],
[r`Başta açıda $\delta$ kadar hata varsa $n$ adım sonra hata $2^n\delta$’dır.`,'3. adım.'],
[r`$\delta=10^{-15}$ bile olsa $50$ adımda $2^{50}\delta\approx1{,}13$: hata, tahminin kendisi kadar büyür.`,r`$2^{50}\approx1{,}13\cdot10^{15}$.`]],
s:'Formül kesin, gelecek kesin; ama ölçüm hiçbir zaman kesin değil. Kaos rastgelelik değildir, **duyarlılıktır**.'},

muzik:{b:'Piyanoda oktav dışında hiçbir aralık tam değildir',y:'Çelişki',v:r`Komşu iki tuşun frekans oranı $2^{1/12}$. $1\le k\le11$.`,g:r`$2^{k/12}$ hiçbir zaman $\frac pq$ gibi bir tam sayı oranı değildir.`,a:[
[r`$2^{k/12}=\frac pq$ olsun.`,'Tersini varsay.'],
[r`On ikinci kuvveti al: $2^k\,q^{12}=p^{12}$.`,'Kökten kurtul.'],
[r`İki yanda $2$ çarpanlarını say. Sağda $12$ nin bir katı, solda $k$ artı $12$ nin bir katı var.`,r`$p^{12}$’de her asal, $12$ nin katı kadar geçer. Asal çarpanlara ayırma tektir.`],
[r`Demek $12\mid k$. Oysa $1\le k\le11$. **Çelişki.**`,'Varsayım yanlış.']],
s:r`Kulağın sevdiği beşli $\frac32=1{,}5$; piyanonunki $2^{7/12}\approx1{,}4983$. Fark o kadar küçük ki kabul ediyoruz. Karşılığında şarkıyı istediğimiz tondan çalabiliyoruz.`},

salgin:{b:'Salgının tepesi ve herkese ulaşamadan bitişi',y:'Değişmez',v:r`$S'=-\beta SI$, $I'=\beta SI-\gamma I$; $S,I>0$.`,g:r`Hasta sayısı tam $S=\frac\gamma\beta$ iken tepe yapar ve $S$ hiçbir zaman $0$ a inmez.`,a:[
[r`$I'=I(\beta S-\gamma)$.`,'Ortak çarpan.'],
[r`$S$ sürekli azalır. $S>\frac\gamma\beta$ iken $I$ artar, sonra azalır. Tepe tam $S=\frac\gamma\beta$’dadır.`,r`$I>0$; işareti parantez belirler.`],
[r`$\frac{dI}{dS}=\frac{I'}{S'}=-1+\frac\gamma{\beta S}$.`,r`Zamanı yok et.`],
[r`İntegral al: $I+S-\frac\gamma\beta\ln S$ **sabittir**.`,r`$\frac1S$ in integrali $\ln S$.`],
[r`$S\to0$ olsaydı $-\ln S\to\infty$ ve toplam sabit kalamazdı. Demek $S$ pozitif bir sayıda durur.`,r`$I\ge0$, $S\ge0$.`]],
s:'Salgın herkes hastalandığı için değil, **yeterince yakalanabilir insan kalmadığı** için biter. Model herkesin eşit karıştığını varsayar; gerçek daha karmaşıktır.'},

faiz:{b:'Her an işleyen faiz neden e’ye çıkar?',y:'Doğrudan',v:r`Yıllık oran $r>0$, yılda $n$ kez faiz işliyor, süre $t$ yıl.`,g:r`$n\to\infty$ iken $\left(1+\frac rn\right)^{nt}\to e^{rt}$`,a:[
[r`Logaritmasını al: $nt\ln\left(1+\frac rn\right)$.`,'Üs aşağı iner.'],
[r`$u=\frac rn$ de: $rt\cdot\frac{\ln(1+u)}u$.`,r`$n=\frac ru$.`],
[r`$u\to0$ iken $\frac{\ln(1+u)}u\to1$.`,r`Bu, $\ln x$ in $x=1$’deki türevinin tanımıdır: $\frac11=1$.`],
[r`Logaritma $rt$ ye gidiyor, demek kendisi $e^{rt}$ ye gider.`,'Üstel fonksiyon süreklidir.']],
s:r`$r=1$, $t=1$ koy: $\left(1+\frac1n\right)^n\to e$. Faizi ne kadar sık işletirsen işlet, yılda $e$ katını geçemezsin.`},

gps:{b:'Üç uzaklık, tek nokta',y:'Çelişki',v:r`Düzlemde aynı doğru üzerinde **olmayan** $A$, $B$, $C$ ve $d_1,d_2,d_3$ uzaklıkları.`,g:r`$A$ ya $d_1$, $B$ ye $d_2$, $C$ ye $d_3$ uzaklıkta en çok **bir** nokta vardır.`,a:[
[r`İki farklı nokta $P$ ve $Q$ olsun.`,'Tersini varsay.'],
[r`$AP=AQ=d_1$: $A$, $PQ$ nun orta dikmesi üzerindedir.`,'İki noktaya eşit uzaklıktaki noktalar, orta dikmenin noktalarıdır.'],
[r`Aynı nedenle $B$ ve $C$ de o orta dikmenin üzerindedir.`,r`$d_2$ ve $d_3$.`],
[r`Demek $A$, $B$, $C$ aynı doğru üzerinde. **Çelişki.**`,'Hipoteze aykırı.']],
s:'Uzayda aynı ispat “orta dikme düzlemi” ile çalışır: aynı düzlemde olmayan dört uzaklık tek nokta verir. Telefonunun saati de bilinmediği için gerçekte en az dört uydu gerekir.',
al:[-2.9,2.9,-2.1,2.2],c(S){ const P=[.35,.25],V=[[-1.7,-.9],[1.9,-.7],[.2,1.75]]; V.forEach((a,i)=>{ const d=Math.hypot(P[0]-a[0],P[1]-a[1]); S.c(a,d,i+1,2.5,i+1,.06); S.d([a,P],i+1,1.6,[6,5]); S.n(a,'ABC'[i],i===2?'u':'a',i+1,6); }); S.n(P,'P','r','m',7); }}
}); })();
