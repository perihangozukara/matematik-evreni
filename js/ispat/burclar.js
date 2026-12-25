/* İspatlar: Burçlar Çemberi */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin,no=(a,q=1)=>[q*co(a),q*si(a)],cem=(q,n=120)=>Array.from({length:n+1},(_,i)=>no(2*PI*i/n,q));
SZ.ispat('burclar',{
cember:{b:r`$360$’tan küçük hiçbir sayının bu kadar çok böleni yoktur`,y:'Hâllere ayırma',v:r`$n<360$ pozitif bir tam sayı, $d(n)$ bölenlerinin sayısı.`,g:r`$d(n)\le20$, oysa $d(360)=24$.`,a:[
[r`$360=2^3\cdot3^2\cdot5$. Demek $d(360)=(3+1)(2+1)(1+1)=24$.`,'Bir böleni kurarken her asaldan kaç tane alacağını ayrı ayrı seçersin.'],
[r`$n$ sayısının en çok dört farklı asal böleni olabilir.`,r`$2\cdot3\cdot5\cdot7\cdot11=2310>360$.`],
[r`**Dört asal:** bütün üsler $1$ olmalı. $d(n)=2^4=16$.`,r`Bir üs bile $2$ olsa $n\ge2^2\cdot3\cdot5\cdot7=420$ olurdu.`],
[r`**Üç asal:** $2^a3^b5^c$ biçimine bakmak yeter. $c\ge2$ olamaz, demek $2^a3^b<72$. $b=1$ iken $a\le4$: $d=20$. $b=2$ iken $a\le2$: $d=18$. En çok $20$.`,r`Asalları $2,3,5$ ile değiştirip büyük üssü küçük asala vermek $d$ yi değiştirmez, sayıyı büyütmez. $a\ge b\ge c$ alınca $c=2$ en az $900$ eder; $b=3$ için $a\ge3$ gerekir, $216>72$.`],
[r`**Bir ya da iki asal:** $2^a3^b<360$. $b=0,1,2,3,4$ için $a$ en çok $8,6,5,3,2$: $d$ sırasıyla $9,14,18,16,15$. En çok $18$.`,r`$d=(a+1)(b+1)$. $b=5$’te $243$ kalır, $d=6$.`],
[r`Hiçbir hâlde $20$ geçilmedi. $20<24$.`,'Bütün hâller bitti.']],
s:r`$20$ ye ulaşan iki sayı var: $240$ ve $336$. $360$’tan sonra yeni rekor ancak $720$’de gelir: $30$ bölen.`,
al:[-.3,2.52,-.2,1.3],c(S){ const d=n=>{ let s=0; for(let i=1;i*i<=n;i++) if(n%i===0) s+=i*i===n?1:2; return s; },D=S._d||(SZ._d360=SZ._d360||Array.from({length:361},(_,n)=>n?d(n):0)),asal=n=>{ let k=0; for(let p=2;p<=n;p++) if(n%p===0){ k++; while(n%p===0) n/=p; } return k; }; S.d([[0,0],[2.42,0]],'s',1.6); [6,12,18,24].forEach(v=>{ S.d([[0,v/20],[2.42,v/20]],'c',1); S.y([-.02,v/20],String(v),'l','s',.8); }); for(let n=1;n<=360;n++){ const k=asal(n),x=n/150,on=n===360?S.k>=1:S.k===3?k===4:S.k===4?k===3:S.k===5?k<3:S.k>=6; S.d([[x,0],[x,D[n]/20]],n===360?1:on?(k===4?2:k===3?3:'m'):'c',n===360?4:1.5); } if(S.k>=1) S.y([2.4,1.2],'360','u',1); if(S.k>=4) [240,336].forEach(n=>S.n([n/150,1],String(n),'u',3,4)); }},

dizilim:{b:'Çin kalan teoremi: her kutu tam bir kez dolar',y:'Sayma',v:r`$p$ ile $q$ aralarında asal. $n$, $0$ ile $pq-1$ arasında bir tam sayı.`,g:r`Her $(a,b)$ kalan çiftini veren **tam bir** $n$ vardır: $n\equiv a\;(\text{mod }p)$, $n\equiv b\;(\text{mod }q)$.`,a:[
[r`$n$ ile $m$ aynı çifti versin. O hâlde $n-m$ hem $p$ ye hem $q$ ya bölünür.`,'Kalanları aynı olan iki sayının farkı, bölene tam bölünür.'],
[r`Öyleyse $n-m$ sayısı $pq$ ya bölünür.`,r`$n-m=pk$ yaz. $q$, $pk$ yı böler; $p$ ile ortak asalı olmadığından $k$ yı böler.`],
[r`$n$ ile $m$ nin farkı $pq$’dan küçüktür. $pq$ ya bölünen tek seçenek $0$: $n=m$.`,r`İkisi de $0$ ile $pq-1$ arasında.`],
[r`Ortada $pq$ tane sayı ve $pq$ tane çift var.`,r`$a$ için $p$, $b$ için $q$ seçenek.`],
[r`Hiçbir çifte iki sayı düşmüyor, sayılar da çiftler kadar. Demek **her çifte tam bir sayı** düşer.`,r`Boş kalan bir kutu olsaydı $pq$ sayı daha az kutuya sığmak zorunda kalırdı; güvercin yuvası.`]],
s:r`Burçlarda $p=4$ element, $q=3$ nitelik. $4$ ile $6$ seçilseydi 2. adım çökerdi: $12$ ikisine de bölünür ama $24$ e bölünmez.`,
al:[-.75,4.1,-.2,3.5],c(S){ const n=S.k>=5?12:S.k*2; S.y([-.4,3.2],'mod 3','o','s',.8); for(let i=0;i<4;i++) S.y([i+.5,3.22],String(i),'o',1); for(let j=0;j<3;j++) S.y([-.3,2.5-j],String(j),'o',2); for(let i=0;i<4;i++) for(let j=0;j<3;j++) S.p([[i,3-j],[i+1,3-j],[i+1,2-j],[i,2-j]],null,'c',1.4); for(let k=0;k<12;k++){ const i=k%4,j=k%3; if(k<n||S.k>=4){ S.p([[i+.06,2.94-j],[i+.94,2.94-j],[i+.94,2.06-j],[i+.06,2.06-j]],k<n?3:'s',null,0,k<n?.25:.08); if(k<n) S.y([i+.5,2.5-j],String(k),'o','m',1.15); } } }},

acilar:{b:r`$n$ noktada $k$ adım: $\frac n{\text{EBOB}(n,k)}$ köşe`,y:'Doğrudan',v:r`Çemberde eşit aralıklı $n$ nokta. Her adımda $k$ nokta ileri.`,g:r`İlk kez $\frac nd$ adım sonra başa dönülür; $d=\text{EBOB}(n,k)$.`,a:[
[r`$m$ adım sonra bulunduğun yer, $mk$ nin $n$ ye bölümünden kalandır.`,'Her tam turda sayma başa döner.'],
[r`Başa dönmüş olman için $mk$ sayısı $n$ ye bölünmelidir.`,r`Kalan $0$.`],
[r`$n=d\,n'$ ve $k=d\,k'$ yaz. $n'$ ile $k'$ aralarında asaldır.`,r`Ortak bir asalları olsaydı $d$ en büyük ortak bölen olmazdı.`],
[r`$mk$ nin $n$ ye bölünmesi, $mk'$ nün $n'$ ye bölünmesi demektir. Bu da $m$ nin $n'$ ye bölünmesi demektir.`,r`İki yanı $d$ ye böl. $k'$ ile $n'$ ortak asal taşımadığı için bütün iş $m$ ye kalır.`],
[r`En küçük $m$: $n'=\frac nd$. O ana kadar hiçbir noktaya iki kez uğranmaz.`,r`Bir noktaya iki kez gelinseydi aradaki adım sayısı $\frac nd$’den küçük bir “başa dönüş” olurdu.`]],
s:r`$n=12$: $k=5$ on iki köşeli bir yıldız, $k=4$ üçgen, $k=3$ kare. Çemberin $12$ ye bölünmesi hem kareyi hem üçgeni mümkün kılar; $10$ a bölünseydi ikisi de olmazdı.`,
al:[-1.25,1.25,-1.2,1.2],c(S){ const P=i=>no(PI/2-2*PI*i/12); S.c([0,0],1,'c',1.6); for(let i=0;i<12;i++) S.n(P(i),String(i),['u','ur','r','r','r','ar','a','al','l','l','l','ul'][i],'s',4); const ciz=(k,c,a)=>{ const q=[]; for(let i=0;i<=12;i++) q.push(P(i*k)); S.dy(q,a,c,3); }; if(S.k<3) ciz(5,1,Math.min(1,.3+.35*S.k)); else { ciz(5,'c',1); ciz(S.k===3?3:4,2,1); if(S.k>=5) ciz(5,1,1); } }},

acilar2:{b:'Rastgele bir gökte kaç özel açı beklenir?',y:'Sayma',v:r`$N$ gezegenin boylamları birbirinden bağımsız, her yer eşit olasılıklı. Özel açılar $0°,60°,90°,120°,180°$; hoşgörü $o<15°$.`,g:r`Beklenen özel açı sayısı $\binom N2\cdot\frac{8o}{180}$.`,a:[
[r`İki gezegen al. Aralarındaki açı (kısa yoldan) $0°$ ile $180°$ arasında **düzgün** dağılır.`,'Birinci nerede olursa olsun ikincinin ona göre yeri bütün çemberde eşit olasılıklıdır.'],
[r`Özel sayılan aralıkların toplam uzunluğu $o+2o+2o+2o+o=8o$.`,r`$0°$ ve $180°$ uçtadır, yalnız bir yanları var. $o<15°$ olduğundan $60$ ile $90$ ın aralıkları bile çakışmaz.`],
[r`Bir çiftin özel olma olasılığı $P=\frac{8o}{180}$.`,'Düzgün dağılımda olasılık, uzunlukların oranıdır.'],
[r`Her çifte bir sayaç ver: özelse $1$, değilse $0$. Her sayacın ortalaması $P$’dir.`,r`$1\cdot P+0\cdot(1-P)$.`],
[r`Toplamın ortalaması, ortalamaların toplamıdır: $\binom N2\cdot P$.`,r`Çiftler birbirine bağlı olsa bile bu doğrudur; toplam $\binom N2$ çift var.`]],
s:r`On gök cismi, $6°$ hoşgörü: $45\cdot\frac{48}{180}=12$. Bir haritada on “özel açı” görmek bir işaret değildir, **beklenendir**. Gerçek gökte Merkür ve Venüs Güneş’e yakın kaldığından sayı biraz oynar.`},

hayvan:{b:r`Neden $120$ değil $60$?`,y:'Değişmez',v:r`$h$ on ikilik, $s$ onluk sayaç. İkisi de $0$’dan başlar, her yıl $1$ artar; sona gelince $0$ a döner.`,g:r`Tam $60$ farklı $(h,s)$ çifti görülür; $h$ ile $s$ hep **ikisi de tek ya da ikisi de çifttir**.`,a:[
[r`Bir yılda $h$ sayacı $1$ artar ya da $11$ azalır; $s$ sayacı $1$ artar ya da $9$ azalır.`,r`$11\to0$ ve $9\to0$ başa dönüşleri.`],
[r`Bu değişimlerin hepsi **tek** sayıdır. Demek her yıl ikisinin de tekliği değişir.`,r`Tek sayı eklemek ya da çıkarmak çifti tek, teki çift yapar.`],
[r`Öyleyse $h-s$ hep çift kalır.`,r`Başta $0$’dı; her yıl iki tek sayının farkı kadar, yani çift sayı kadar değişir.`],
[r`$h-s$ çift olan çiftler $12\cdot5=60$ tanedir. Daha fazlası görülemez.`,r`Her $h$ için $s$ nin $10$ değerinden $5$ i uyar.`],
[r`Başa, yıl sayısı hem $12$ ye hem $10$ a bölününce dönülür: ilk kez $60$ yılda.`,r`$\text{EKOK}(12,10)=60$.`],
[r`İlk $60$ yılda hiçbir çift tekrar etmez. Demek $60$ çiftin **hepsi** görülür.`,r`Bir çift tekrar etseydi aradaki yıl sayısı $60$’tan küçük bir başa dönüş olurdu.`]],
s:r`Dişlerden biri $11$ olsaydı $\text{EKOK}(12,11)=132$: bütün çiftler görülürdü. Yarısını kaybettiren, iki sayacın ortak böleni $2$’dir.`},

gunes:{b:'Eşit sürede eşit alan',y:'Değişmez',v:r`Güneş başlangıç noktasında. Gezegenin yeri $(x,y)$; ivmesi hep Güneş’e doğru.`,g:r`Güneş’ten gezegene çekilen doğru, eşit sürelerde eşit alan tarar.`,a:[
[r`Kısacık bir sürede taranan alan ince bir üçgendir. Alanın büyüme hızı $A'=\frac12\,(x\,y'-y\,x')$.`,r`Köşeleri $(0,0)$, $(x,y)$, $(x+\Delta x,y+\Delta y)$ olan üçgenin alanı $\frac12\,|x\,\Delta y-y\,\Delta x|$.`],
[r`Bir daha türev al: $A''=\frac12\,(x\,y''-y\,x'')$.`,r`Çarpım kuralı. Ortadaki $x'y'$ ile $-y'x'$ birbirini götürür.`],
[r`İvme Güneş’e doğrudur: $x''=-c\,x$ ve $y''=-c\,y$.`,r`Konumun tam tersi yönü. $c$ uzaklıkla değişebilir; önemli olan ikisinde **aynı** olması.`],
[r`Yerine koy: $A''=\frac12\,(-c\,xy+c\,xy)=0$.`,'Terimler götürüştü.'],
[r`Türevi hep sıfır olan şey değişmez: $A'$ **sabittir**. Eşit süre, eşit alan.`,'Ortalama değer teoreminin sonucu.'],
[r`Uzaklık $r$, açısal hız $\omega$ ile yazınca $A'=\frac12\,r^2\omega$. Demek $r$ küçülünce $\omega$ büyür.`,r`İnce dilimin alanı $\frac12\,r^2\,\Delta\theta$.`]],
s:r`Çekimin uzaklığın karesiyle azaldığını hiç kullanmadık. Eşit alan yasası yalnız “çekim merkeze doğrudur” demektir. Burçlarda geçen günlerin eşit olmaması bu satırdan gelir.`,
al:[-1.75,.75,-1.05,1.05],c(S){ const e=.55,a=1.1,b=a*Math.sqrt(1-e*e),yer=M=>{ let E=M; for(let i=0;i<40;i++) E=M+e*si(E); return [a*(co(E)-e),b*si(E)]; },q=[]; for(let i=0;i<=120;i++) q.push(yer(2*PI*i/120)); const dl=(m,c)=>{ const p=[[0,0]]; for(let i=0;i<=16;i++) p.push(yer(m-.3+.6*i/16)); S.p(p,c,c,1.8,.35); }; S.d(q,'s',1.8); S.v(1,()=>dl(PI*.62,3),3); if(S.k>=5){ dl(0,1); dl(PI,2); dl(PI*.62,3); } const g=yer(S.t*.7),L=Math.hypot(...g); S.d([[0,0],g],'m',2); if(S.k>=3) S.ok(g,[g[0]-g[0]/L*.34,g[1]-g[1]/L*.34],1,3); S.n([0,0],'','a',2,9); S.y([0,-.22],'Güneş','o',2); S.n(g,'','u',3,7); }},

geri:{b:'Gezegen ne zaman durur görünür?',y:'Doğrudan',v:r`Yer’in yörüngesi yarıçapı $1$, gezegeninki yarıçapı $a$ olan çember; aynı düzlemde, aynı yönde. Güneş’ten bakınca aralarındaki açı $\varphi$.`,g:r`Durma anında $\cos\varphi=\frac{\sqrt a}{1-\sqrt a+a}$.`,a:[
[r`Yer’in açısal hızı $1$ olsun. Kepler’in üçüncü yasasıyla gezegeninki $\omega=a^{-3/2}$.`,r`Sürenin karesi, uzaklığın küpüyle orantılıdır.`],
[r`Yer’den gezegene giden ok $(u,v)$ olsun. Yönü, $u\,v'-v\,u'=0$ olunca durur.`,r`Bu sayı, okun ucunun yana kayma hızını verir. Artıysa ileri, eksiyse geri.`],
[r`Yer’i $(1,0)$, gezegeni $(a\cos\varphi,\,a\sin\varphi)$ yaz. Hesaplayınca $u\,v'-v\,u'=a^2\omega+1-a(1+\omega)\cos\varphi$ çıkar.`,r`Yer’in hızı $(0,1)$, gezegenin hızı $(-a\omega\sin\varphi,\,a\omega\cos\varphi)$. Çarpıp $\sin^2\varphi+\cos^2\varphi=1$ kullan.`],
[r`$a^2\omega=\sqrt a$ ve $a\omega=\frac1{\sqrt a}$. Durma koşulu: $\sqrt a+1=\left(a+\frac1{\sqrt a}\right)\cos\varphi$.`,'1. adımı 3. adıma koy, sıfıra eşitle.'],
[r`$\sqrt a$ ile çarp: $\sqrt a\,(\sqrt a+1)=(a\sqrt a+1)\cos\varphi$. Sağdaki çarpan $(\sqrt a+1)(a-\sqrt a+1)$’dir. Sadeleştir: $\cos\varphi=\frac{\sqrt a}{a-\sqrt a+1}$.`,r`Küplerin toplamı: $u^3+1=(u+1)(u^2-u+1)$, burada $u=\sqrt a$.`]],
s:r`$\varphi=0$’da 3. adımdaki ifade $-\frac{(\sqrt a-1)^2(\sqrt a+1)}{\sqrt a}$ eder: hep eksi. Demek **her** gezegen bize en yakın olduğunda geri görünür. $a$ yerine $\frac1a$ koyarsan $\cos\varphi$ değişmez: Mars’tan bakan da Yer’i aynı açıda durur görür.`,
al:[-1.75,1.75,-1.7,1.95],c(S){ const a=1.524,w=Math.pow(a,-1.5),f0=Math.acos(Math.sqrt(a)/(1-Math.sqrt(a)+a)); S.d(cem(1),3,1.6); S.d(cem(a),2,1.6); S.n([0,0],'','a',2,8); S.y([0,-.27],'Güneş','o',2); let y,g; if(S.k>=5){ y=PI/2-.2; g=y-f0; } else { const t=si(S.t*.5)*.9; y=PI/2+t; g=PI/2+w*t-.35; } const Y=no(y),G=no(g,a); S.d([[0,0],Y],'s',1.6,[5,5]); S.d([[0,0],G],'s',1.6,[5,5]); S.a([0,0],G,Y,34,1,'φ'); S.ok(Y,G,'m',2.6); if(S.k>=3){ S.ok(Y,[Y[0]-.42*si(y),Y[1]+.42*co(y)],3,3); S.ok(G,[G[0]-.42*a*w*si(g),G[1]+.42*a*w*co(g)],2,3); } S.n(Y,'Yer','l',3,7); S.n(G,'Gezegen','ur',2,7); }},

kavusum:{b:'Kaç günde bir, kaç ayrı yerde buluşurlar?',y:'Doğrudan',v:r`İki gezegen aynı yönde, sabit hızla döner; turları $T_1<T_2$. Oran $T_1:T_2=p:q$, sadeleşmiş.`,g:r`$\frac1S=\frac1{T_1}-\frac1{T_2}$ ve buluşmalar tam $q-p$ farklı noktada olur.`,a:[
[r`$t$ günde hızlısının attığı tur sayısı $\frac t{T_1}$, yavaşınınki $\frac t{T_2}$ olur.`,'Sabit hız.'],
[r`Aradaki fark tam bir tur olunca yeniden buluşurlar.`,r`Aynı yöndeler: tam tur, aynı doğrultu demektir.`],
[r`$S\left(\frac1{T_1}-\frac1{T_2}\right)=1$. Demek $S=\frac{T_1T_2}{T_2-T_1}$.`,'Farkı bire eşitle.'],
[r`İki buluşma arasında yavaş olanın attığı tur sayısı $\frac S{T_2}=\frac{T_1}{T_2-T_1}=\frac p{q-p}$ olur.`,'Buluşma noktası her seferinde bu kadar ileri kayar.'],
[r`$p$ ile $q-p$ aralarında asaldır.`,r`İkisini de bölen bir asal, toplamları olan $q$ yu da bölerdi; oysa oran sadeydi.`],
[r`$m$ buluşma sonra ilk noktaya dönmek için $\frac{mp}{q-p}$ tam sayı olmalı: en küçük $m=q-p$. Tam $q-p$ farklı nokta.`,r`$q-p$, $mp$ yi bölüyor ama $p$ ile ortak asalı yok; demek $m$ yi böler.`]],
s:r`Venüs ile Yer: $8:13$’e çok yakın, $13-8=5$ nokta: beş köşeli yıldız. Akrep ile yelkovan: $1:12$, $11$ nokta. Gerçek oran tam kesir olmadığından Venüs’ün yıldızı yüzyıllar içinde yavaşça döner.`,
al:[-1.3,1.3,-1.2,1.2],c(S){ const a=.723,P=i=>no(PI/2+2*PI*i*8/5); S.d(cem(1),3,1.6); S.d(cem(a),2,1.6); S.n([0,0],'','a',2,9); const n=S.k>=6?5:Math.min(S.k,5); if(S.k>=3){ const q=[]; for(let i=0;i<=n;i++) q.push(P(i)); S.d(q,1,3); } for(let i=0;i<=Math.min(4,n);i++) S.n(P(i),String(i+1),['u','r','al','l','ar'][[0,3,1,4,2][i]]||'u',1,6); const t=S.t*.6; S.n(no(PI/2+t),'','u',3,7); S.n(no(PI/2+t*13/8,a),'','u',2,7); }},

yukselen:{b:'Yükselen formülü nereden gelir?',y:'Doğrudan',v:r`Enlem $\varphi$, yıldız zamanı $\theta$, eksen eğikliği $\varepsilon$. Uzayın ekseni: $x$ ilkbahar noktasına, $z$ gök kutbuna.`,g:r`Ufuktaki tutulum noktası: $\tan\lambda=\frac{\cos\theta}{-(\sin\theta\cos\varepsilon+\tan\varphi\sin\varepsilon)}$.`,a:[
[r`Tutulumun $\lambda$ boylamlı noktası: $L=(\cos\lambda,\;\sin\lambda\cos\varepsilon,\;\sin\lambda\sin\varepsilon)$.`,r`Eşleği $x$ ekseni çevresinde $\varepsilon$ kadar döndür.`],
[r`Başucun: $B=(\cos\varphi\cos\theta,\;\cos\varphi\sin\theta,\;\sin\varphi)$.`,r`Kutuptan $90°-\varphi$ uzakta, Yer’le birlikte dönüyor.`],
[r`Ufuktaki bir nokta başucuna diktir: $L\cdot B=0$.`,'Dik vektörlerin nokta çarpımı sıfırdır.'],
[r`Çarpımı aç, $\cos\varphi$ ye böl. Kısaca $p=\sin\theta\cos\varepsilon+\tan\varphi\sin\varepsilon$ dersek:

$$\cos\theta\cos\lambda+p\sin\lambda=0$$`,r`Kutuplar dışında $\cos\varphi\neq0$.`],
[r`$\sin\lambda$ lı terimi karşıya at ve böl: formül çıkar. Bir turda **iki** çözüm vardır, aralarında $180°$.`,r`Tanjant $180°$’de bir tekrar eder: çember ufku iki noktada keser.`],
[r`Payın ve paydanın işaretini aynen alan çözüm **doğudadır**: yükselen odur. Öbürü batıda, alçalandır.`,r`Doğu yönü $D=(-\sin\theta,\cos\theta,0)$. O çözüm için $L\cdot D$ nin işareti $\cos\varepsilon+\sin\theta\tan\varphi\sin\varepsilon$ ile aynıdır; $|\varphi|<90°-\varepsilon$ iken hep artıdır.`]],
s:r`Son adımdaki koşul boşuna değil: kutup dairesinin ötesinde ifade eksiye düşebilir. Orada formülün verdiği nokta batıda olabilir; astrolojide “yüksek enlem sorunu” denen şey budur.`,
al:[-1.35,1.35,-1.15,1.3],c(S){ const U=([x,y,z])=>[x*.93+y*.36,z*.9+y*.3-x*.12],f=41*PI/180,ep=23.44*PI/180,th=(S.k>=5?2.4:1.2+S.t*.12); const uf=(x,y,z)=>{ const c=co(th),s=si(th),x1=x*c+y*s,y1=-x*s+y*c; return [y1,-si(f)*x1+co(f)*z,co(f)*x1+si(f)*z]; }; const hal=q=>Array.from({length:91},(_,i)=>q(2*PI*i/90)),tut=l=>uf(co(l),si(l)*co(ep),si(l)*si(ep)); const yz=hal(a=>U([co(a),si(a),0])); S.p(yz,3,3,1.8,.16); S.d(hal(a=>U(uf(co(a),si(a),0))),'s',1.6); if(S.k>=1) S.d(hal(a=>U(tut(a))),2,3.4); if(S.k>=2){ S.ok([0,0],U([0,0,1]),'m',2.2); S.y(U([0,0,1.08]),'başucu','u','m',.85); } const l=Math.atan2(co(th),-(si(th)*co(ep)+Math.tan(f)*si(ep))),A=U(tut(l)),B=U(tut(l+PI)); if(S.k>=3) S.ok([0,0],A,1,3); if(S.k>=5) S.n(B,'alçalan','l','s',5); if(S.k>=3) S.n(A,S.k>=6?'yükselen':'',"ar",1,7); S.y(U([1.12,0,0]),'D','r',3,1); S.y(U([-1.12,0,0]),'B','l',3,1); }},

devinim:{b:'Takvim yılı, yıldız yılından kısadır',y:'Doğrudan',v:r`Güneş yıldızlara göre $Y=365,2564$ günde bir tur atar. İlkbahar noktası $P=25\,772$ yılda **ters yönde** bir tur atar.`,g:r`Mevsimlerin yılı $M$ için $\frac1M=\frac1Y+\frac1P$; fark yaklaşık $20$ dakikadır.`,a:[
[r`Güneş yıldızlara göre günde bir turun $\frac1Y$ kadarını ilerler.`,'Tanım.'],
[r`İlkbahar noktası günde bir turun $\frac1P$ kadarını geri gider.`,r`$P$ de gün olarak yazılır.`],
[r`Karşı karşıya gelenlerin hızları toplanır: $\frac1M=\frac1Y+\frac1P$.`,r`$M$, Güneş’in aynı ilkbahar noktasına iki varışı arasındaki süredir.`],
[r`Fark: $Y-M=\frac{Y^2}{P+Y}$.`,r`$M=\frac{YP}{P+Y}$; $Y$’den çıkar.`],
[r`$P\approx25\,772\,Y$ olduğundan fark $\frac Y{25\,773}\approx0,01417$ gün, yani yaklaşık $20,4$ dakika.`,r`$0,01417\cdot1440\approx20,4$.`]],
s:r`Takvimimiz mevsimlere göre kuruludur, bu yüzden yıldızlar her yıl $20$ dakika geri kalır. $71,6$ yılda bu bir tam güne, yani yaklaşık bir dereceye çıkar. Burçların yıldızlardan ayrılması tam olarak budur.`},

sinama:{b:r`$n$ soruda en az bir sahte buluş`,y:'Doğrudan',v:r`Gerçekte hiçbir etki yok. $n$ sorunun her biri $\alpha$ olasılıkla yanlışlıkla “anlamlı” çıkar.`,g:r`Sorular bağımsızsa $P(\text{en az bir})=1-(1-\alpha)^n$. Eşik $\frac\alpha n$ yapılırsa, bağımsız **olmasalar bile**, bu olasılık $\alpha$ yı geçemez.`,a:[
[r`Bir sorunun boş çıkma olasılığı $1-\alpha$.`,'Ya anlamlı çıkar ya çıkmaz.'],
[r`Bağımsızsalar hepsinin boş çıkması $(1-\alpha)^n$.`,'Bağımsız olayların olasılıkları çarpılır.'],
[r`“En az bir buluş”, “hepsi boş”un tersidir: $1-(1-\alpha)^n$.`,'Bir olay ile tersinin olasılıkları toplamı 1’dir.'],
[r`Bağımsız olsun olmasın $P(\text{en az bir})\le n\alpha$.`,r`Olasılıkları toplarken iki sorunun birlikte çıktığı durumlar birden çok kez sayılır; toplam ancak fazla çıkabilir.`],
[r`Eşik $\frac\alpha n$ ise $P(\text{en az bir})\le n\cdot\frac\alpha n=\alpha$.`,r`4. adımda $\alpha$ yerine $\frac\alpha n$ yaz.`]],
s:r`Ontario’daki $24$ ilişki için eşik $\frac{0,05}{24}\approx0,0021$. Aslan için bulunan değer $0,0447$, Yay için $0,0123$’tü: ikisi de eşiğin çok üstünde. “Anlamlı” iki burç bir hesapla yok oldu.`}
}); })();
