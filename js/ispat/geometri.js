/* İspatlar: Geometri */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin; const kar=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
SZ.ispat('geometri',{
aci:{b:'Paralel doğrularda iç ters açılar eşittir',y:'Doğrudan',v:r`$d_1\parallel d_2$ ve ikisini kesen bir doğru. Kabul: paralellerde **yöndeş** açılar eşittir.`,g:'İç ters açılar eşittir.',a:[
[r`Önce ters açılar. Kesişen iki doğruda $\alpha+\beta=180^\circ$ ve $\beta+\gamma=180^\circ$, demek $\alpha=\gamma$.`,'Yan yana iki açı bir doğru açı eder.'],
[r`$d_1$ üzerinde, iki doğrunun arasında kalan açı $\alpha$ olsun. $d_2$ üzerindeki yöndeşi de $\alpha$’dır.`,r`Hipotez: $d_1\parallel d_2$.`],
[r`Yöndeşin ters açısı da $\alpha$’dır.`,'1. adım.'],
[r`O ters açı, başladığımız açının **iç tersidir**.`,'Şekle bak: iki doğrunun arasında, kesenin öbür yanında.']],
s:r`Paralellik yalnız 2. adımda kullanıldı; orayı çıkarırsan ispat çöker. Yöndeş açıların eşitliği ise Öklid’in beşinci varsayımına dayanır: ispatlanmaz, kabul edilir. Neden ispatlanamadığını Hipotezler bölümünde, “Paralel doğru varsayımı”nda oku.`,
al:[-4,4,-2.7,2.7],c(S){ const A=[1.2,1.2],B=[-1.2,-1.2]; S.d([[-3.8,1.2],[3.8,1.2]],'m',3); S.d([[-3.8,-1.2],[3.8,-1.2]],'m',3); S.d([kar(B,A,-.55),kar(B,A,1.55)],'s',3); S.y([3.7,1.25],'d₁','u'); S.y([3.7,-1.15],'d₂','u'); const P=kar(A,B,-1),Q=kar(B,A,-1); S.a(A,[-4,1.2],B,30,1,'α'); S.v(1,()=>S.a(A,[4,1.2],P,30,1,'γ'),2); S.v(2,()=>S.a(B,[-4,-1.2],Q,30,2,'α')); S.v(3,()=>S.a(B,[4,-1.2],A,30,2,'α')); S.v(4,()=>{ S.a(A,[-4,1.2],B,30,3); S.a(B,[4,-1.2],A,30,3); }); }},

ucgen:{b:'Üçgenin iç açıları toplamı 180 derecedir',y:'Doğrudan',v:r`Bir $ABC$ üçgeni. Açıları $\alpha,\beta,\gamma$.`,g:r`$\alpha+\beta+\gamma=180^\circ$; dışbükey bir $n$⁠‑gende toplam $(n-2)\cdot180^\circ$.`,a:[
[r`$A$ dan geçen ve $BC$ ye paralel olan doğruyu çiz.`,'Böyle tam bir doğru vardır: paralel varsayımı.'],
[r`Bu doğruyla $AB$ arasındaki açı $\beta$’dır.`,'İç ters açılar.'],
[r`Öbür yanda, $AC$ ile arasındaki açı da $\gamma$’dır.`,'İç ters açılar.'],
[r`$A$ köşesinde üç açı yan yana, bir doğru açı kuruyor: $\beta+\alpha+\gamma=180^\circ$.`,r`Doğru açı $180^\circ$’dir.`],
[r`$n$⁠‑gende bir köşeden $n-3$ köşegen çiz: $n-2$ üçgen çıkar. Toplam $(n-2)\cdot180^\circ$.`,'Üçgenlerin açıları, çokgenin açılarını tam olarak doldurur.']],
s:r`Kürede bu ispat ilk adımda durur, çünkü orada “paralel doğru” yoktur. Gerçekten de kutuptan ekvatora inen büyük bir üçgenin üç açısı da $90^\circ$ olabilir: toplam $270^\circ$.`,
al:[-3.6,3.6,-1.9,2.5],c(S){ const A=[-.6,1.5],B=[-2.8,-1.2],C=[2.6,-1.2]; S.p([A,B,C],'s','m',3,.08); S.n(A,'A','u'); S.n(B,'B','al'); S.n(C,'C','ar'); S.a(B,C,A,30,1,'β'); S.a(C,B,A,30,2,'γ'); S.a(A,B,C,24,3,'α'); S.v(1,()=>S.d([[-3.5,1.5],[3.5,1.5]],'s',2.5,[7,6])); S.v(2,()=>S.a(A,[-3.5,1.5],B,40,1,'β')); S.v(3,()=>S.a(A,C,[3.5,1.5],40,2,'γ')); }},

pisagor:{b:'Pisagor teoremi',y:'Sayma',v:r`Dik kenarları $a$ ve $b$, hipotenüsü $c$ olan dik üçgen.`,g:r`$a^2+b^2=c^2$`,a:[
[r`Üçgenden dört kopya al. Kenarı $a+b$ olan karenin köşelerine yerleştir. Ortada, kenarları $c$ olan bir dörtgen kalır.`,'Dört üçgen eş; her kenarda bir $a$, bir $b$ var.'],
[r`Ortadaki dörtgen bir **karedir**: köşelerinde $180^\circ-(\alpha+\beta)=90^\circ$ var.`,r`Dik üçgende $\alpha+\beta=90^\circ$. Hipotez burada kullanıldı.`],
[r`Büyük karenin alanını iki yoldan yaz:

$$(a+b)^2=4\cdot\frac{ab}2+c^2$$`,'Bir bütün olarak ve parça parça.'],
[r`Aç: $a^2+2ab+b^2=2ab+c^2$.`,'Tam kare özdeşliği.'],
[r`$2ab$ ler gider: $a^2+b^2=c^2$.`,'İki taraftan çıkar.']],
s:r`Açı $90^\circ$ değilse 2. adım çöker, ortadaki kare değil eğik bir dörtgen olur. O zaman gereken düzeltme $-2ab\cos C$ terimidir: kosinüs teoremi.`,
al:[-.7,7.7,-.7,7.7],c(S){ const a=2.6,b=4.4,t=a+b; const U=[[[0,0],[a,0],[0,b]],[[a,0],[t,0],[t,a]],[[t,a],[t,t],[b,t]],[[b,t],[0,t],[0,b]]]; const M=[[a,0],[t,a],[b,t],[0,b]]; if(!S.k){ S.p(U[0],1,1,3,.35); S.y([a/2,-.05],'a','a'); S.y([-.1,b/2],'b','l'); S.y([a/2+.25,b/2+.2],'c','r'); return; } U.forEach((u,i)=>S.p(u,1,1,3,.35)); S.p([[0,0],[t,0],[t,t],[0,t]],null,'m',3); S.y([a/2,-.05],'a','a'); S.y([a+b/2,-.05],'b','a'); S.y([-.1,b/2],'b','l'); S.y([-.1,b+a/2],'a','l'); S.v(2,()=>{ S.p(M,2,2,3.5,.3); S.a(M[0],M[1],M[3],24,2,'',true); }); S.v(3,()=>S.y([t/2,t/2],'c²','o','m',1.7)); [[M[0],M[1]],[M[1],M[2]],[M[2],M[3]],[M[3],M[0]]].forEach(([p,q],i)=>{ const m=kar(p,q,.5),n=[(t/2-m[0])*.16,(t/2-m[1])*.16]; S.y([m[0]+n[0],m[1]+n[1]],'c'); }); }},

benzerlik:{b:'Tabana paralel doğru, kenarları aynı oranda böler',y:'Sayma',v:r`$ABC$ üçgeninde $D\in AB$, $E\in AC$ ve $DE\parallel BC$.`,g:r`$\frac{AD}{DB}=\frac{AE}{EC}$`,a:[
[r`$ADE$ ile $DBE$ üçgenlerinin tabanları $AD$ ve $DB$, yükseklikleri ortak: $\frac{[ADE]}{[DBE]}=\frac{AD}{DB}$.`,r`$[\,\cdot\,]$ alan demek. Yükseklik, $E$’den $AB$ ye inen dikmedir.`],
[r`Aynı biçimde $\frac{[ADE]}{[DEC]}=\frac{AE}{EC}$.`,r`Bu kez ortak yükseklik $D$’den $AC$ ye iner.`],
[r`$[DBE]=[DEC]$.`,r`Tabanları ortak ($DE$), $B$ ile $C$ bu tabana eşit uzaklıkta, çünkü $DE\parallel BC$.`],
[r`İki oranın payı da paydası da eşit: $\frac{AD}{DB}=\frac{AE}{EC}$.`,'1., 2. ve 3. adım.']],
s:'Uzunluklar hakkındaki bir cümleyi alanlarla ispatladık. Öklid’in iki bin üç yüz yıllık numarası. Benzer üçgenlerin bütün kuramı bu cümlenin üstünde durur.',
al:[-3.4,3.6,-2,2.6],c(S){ const A=[-.4,2],B=[-3,-1.4],C=[3,-1.4],t=.56,D=kar(A,B,t),E=kar(A,C,t); S.p([A,B,C],null,'m',3); S.d([D,E],1,3.5); S.v(1,()=>{ S.p([A,D,E],1,1,2,.3); S.p([D,B,E],2,2,2,.3); },3); S.v(2,()=>{ S.p([A,D,E],1,1,2,.3); S.p([D,E,C],3,3,2,.3); },3); S.v(3,()=>{ S.p([D,B,E],2,2,3,.32); S.p([D,E,C],3,3,3,.32); }); S.n(A,'A','u'); S.n(B,'B','al'); S.n(C,'C','ar'); S.n(D,'D','l',1); S.n(E,'E','r',1); }},

alan:{b:'Üçgenin alanı, taban çarpı yüksekliğin yarısıdır',y:'Hâllere ayırma',v:r`Tabanı $a$, o tabana ait yüksekliği $h$ olan üçgen.`,g:r`$\text{Alan}=\frac{a\cdot h}2$`,a:[
[r`**Dik üçgen.** İki kopyası $a\times h$ bir dikdörtgen eder: alan $\frac{ah}2$.`,'Dikdörtgenin alanı taban çarpı yüksekliktir.'],
[r`**Yükseklik içeride.** Üçgen iki dik üçgene ayrılır:

$$\frac{xh}2+\frac{(a-x)h}2=\frac{ah}2$$`,r`Tabanın parçaları $x$ ve $a-x$.`],
[r`**Yükseklik dışarıda.** Büyük dik üçgenden küçüğü çıkar:

$$\frac{(a+x)h}2-\frac{xh}2=\frac{ah}2$$`,r`$x$, tabanın uzantısındaki parça.`],
[r`Başka hâl yok. Formül her üçgende doğru.`,'Dikmenin ayağı ya köşede, ya içeride, ya dışarıdadır.']],
s:'Çoğu kitap 3. hâli atlar. Oysa bir hâli unutan ispat, ispat değildir.',
al:[-3.4,3.6,-1.9,2.3],c(S){ const h=1.8,y=-1.2; const f=(B,C,A,ad)=>{ const H=[A[0],y]; S.p([[B[0],y],[C[0],y],[C[0],y+h],[B[0],y+h]].slice(0,ad===1?4:0).concat(ad===1?[]:[A,B,C]),ad===1?'s':1,ad===1?'s':1,2,ad===1?.08:.28); S.p([A,B,C],1,1,3,.28); S.d([A,H],2,3,[7,5]); S.y([A[0]+.1,y+h/2],'h','r'); S.y([(B[0]+C[0])/2,y-.05],'a','a'); if(H[0]>C[0]) S.d([C,H],'s',2.5,[6,5]); S.a(H,A,[H[0]-1,y],18,2,'',true); }; const k=S.k; if(k<2) f([-2,y],[2,y],[-2,y+h],1); else if(k===2) f([-2.6,y],[2.4,y],[-.8,y+h],2); else f([-2.8,y],[1,y],[2.6,y+h],3); }},

alan2:{b:'Heron formülü: üç kenardan alan',y:'Doğrudan',v:r`Kenarları $a,b,c$ olan üçgen, en uzunu $c$. $s=\frac{a+b+c}2$.`,g:r`$\text{Alan}=\sqrt{s(s-a)(s-b)(s-c)}$`,a:[
[r`$c$ ye inen yükseklik $h$, ayağının $A$ ya uzaklığı $x$ olsun:

$$b^2=x^2+h^2,\qquad a^2=(c-x)^2+h^2$$`,'Pisagor, iki kez. En uzun kenara inen dikme üçgenin içindedir.'],
[r`Çıkar: $a^2-b^2=c^2-2cx$, demek $x=\frac{b^2+c^2-a^2}{2c}$.`,r`$x^2$ ve $h^2$ gider.`],
[r`$h^2=b^2-x^2=(b+x)(b-x)$ ve

$$b+x=\frac{(b+c)^2-a^2}{2c},\qquad b-x=\frac{a^2-(b-c)^2}{2c}$$`,'İki kare farkı ve tam kare.'],
[r`$(b+c)^2-a^2=(b+c-a)(a+b+c)=2(s-a)\cdot2s$.`,r`$a+b+c=2s$, $b+c-a=2s-2a$.`],
[r`$a^2-(b-c)^2=(a-b+c)(a+b-c)=2(s-b)\cdot2(s-c)$.`,'Yine iki kare farkı.'],
[r`$h^2=\frac{16\,s(s-a)(s-b)(s-c)}{4c^2}$, öyleyse

$$\text{Alan}^2=\frac{c^2h^2}4=s(s-a)(s-b)(s-c)$$`,r`Alan $=\frac{c\cdot h}2$. Karekök al.`]],
s:r`$3,4,5$ üçgeninde $s=6$: $\sqrt{6\cdot3\cdot2\cdot1}=6$. Köklerin içi eksi çıkarsa o üç uzunluktan üçgen kurulamaz: üçgen eşitsizliği formülün içinde saklıdır.`,
al:[-.8,6.9,-1,4],c(S){ const B=[0,0],C=[6,0],A=[2.2,3.1]; S.p([A,B,C],1,'m',3,.15); S.y([1,1.7],'b','l'); S.y([4.2,1.8],'a','r'); S.y([3.6,-.05],'c','a'); S.v(1,()=>{ S.d([A,[2.2,0]],2,3,[7,5]); S.y([2.3,1.3],'h','r'); S.a([2.2,0],A,[3,0],18,2,'',true); S.d([[0,0],[2.2,0]],3,5); S.y([1.1,.05],'x','u'); }); S.n(B,'A','al'); S.n(C,'B','ar'); S.n(A,'C','u'); }},

cember:{b:'Dairenin alanı πr²’dir',y:'Sıkıştırma',v:r`Yarıçap $r$. Çevre $Ç$, içine çizilen düzgün çokgenlerin çevrelerinin yaklaştığı sayı. $\pi=\frac Ç{2r}$.`,g:r`$\text{Alan}=\pi r^2$`,a:[
[r`İçteki düzgün $n$⁠‑gen, merkezden $n$ eş üçgene ayrılır. Yükseklikleri $h_n$, tabanlarının toplamı $P_n$: alanı $\frac12P_nh_n$.`,'Üçgenlerin alanını topla.'],
[r`Dıştaki $n$⁠‑genin üçgenlerinin yüksekliği tam $r$. Çevresi, benzerlikle $P_n\cdot\frac r{h_n}$. Alanı $\frac12P_n\frac{r^2}{h_n}$.`,'Aynı biçim, $\\frac r{h_n}$ katı büyüklükte.'],
[r`Daire ikisinin arasında:

$$\frac12P_nh_n<\text{Alan}<\frac12P_n\frac{r^2}{h_n}$$`,'Biri dairenin içinde, öbürü dışında.'],
[r`Kenar sayısı büyüdükçe $h_n\to r$ ve $P_n\to Ç$. İki uç da aynı sayıya gider: $\frac12Ç\,r$.`,r`Kenarlar çembere yapışır.`],
[r`Arada sıkışan alan da odur: $\frac12Ç\,r=\frac12\cdot2\pi r\cdot r=\pi r^2$.`,r`$Ç=2\pi r$.`]],
s:r`$\pi$ neden her dairede aynı? Bütün daireler birbirine benzer: büyütünce çevre de çap da aynı katla büyür, oran değişmez.`,
al:[-1.75,1.75,-1.45,1.45],c(S){ const n=[6,6,8,12,24,48][S.k]||48,q=Array.from({length:n},(_,i)=>[co(2*PI*i/n+PI/2),si(2*PI*i/n+PI/2)]),d=1/co(PI/n); S.c([0,0],1,'m',3,1,.12); S.p(q,2,2,2.5,.22); if(n<30) q.forEach(p=>S.d([[0,0],p],2,1.3)); S.v(2,()=>S.p(q.map(p=>{ const a=Math.atan2(p[1],p[0])+0; return [co(a)*d,si(a)*d]; }),null,3,2.5)); S.y([0,-1.2],`n = ${n}`,'o'); S.n([0,0],'','o'); }},

cevre:{b:'Çevre açı, gördüğü yayın merkez açısının yarısıdır',y:'Hâllere ayırma',v:r`$O$ merkezli çember, üzerinde $A$, $B$ ve $P$.`,g:r`$\angle APB=\frac12\angle AOB$ (aynı $AB$ yayını görürler)`,a:[
[r`**Hâl 1:** $O$, $PB$ üzerinde. $OP=OA$, demek $POA$ ikizkenardır; taban açılarına $\alpha$ de.`,'İkisi de yarıçap.'],
[r`$\angle AOB$, bu üçgenin dış açısıdır: $\alpha+\alpha=2\alpha$. Demek $\angle APB=\alpha=\frac12\angle AOB$.`,'Dış açı, uzaktaki iki iç açının toplamıdır.'],
[r`**Hâl 2:** $O$ açının içinde. $P$’den çapı çiz: açı ikiye bölünür, her parçaya Hâl 1 uygulanır. Topla.`,r`$\frac12u+\frac12v=\frac12(u+v)$.`],
[r`**Hâl 3:** $O$ açının dışında. Yine çapı çiz, bu kez iki parçayı **çıkar**.`,r`$\frac12u-\frac12v=\frac12(u-v)$.`],
[r`Sonuç: aynı yayı gören bütün çevre açılar eşittir. Yay yarım çemberse açı $90^\circ$’dir.`,r`$P$ nin yeri sonuca hiç girmedi. Yarım çemberin merkez açısı $180^\circ$.`]],
s:r`$P$ yi büyük yay üzerinde nereye koyarsan koy açı değişmez. Dersteki sahnede $P$ yi sürükleyip gör.`,
al:[-1.6,1.6,-1.35,1.35],c(S){ const k=S.k,O=[0,0],u=a=>[co(a),si(a)]; const Pa=1.9,P=u(Pa); let A,B; if(k<3){ B=u(Pa+PI); A=u(-2.75); } else if(k===4){ A=u(Pa+PI+.35); B=u(Pa+PI+1.35); } else { A=u(-2.6); B=u(-.3); } S.c(O,1,'m',3); S.a(O,A,B,26,2,k<3?'2α':''); S.a(P,A,B,34,1,k<3?'α':''); S.d([O,A],2,2.5); S.d([O,B],2,2.5); S.d([P,A],1,3); S.d([P,B],1,3); if(k<3) S.a(A,P,O,34,1,'α'); if(k>=3) S.d([P,u(Pa+PI)],3,2.5,[7,5]); S.n(O,'O','r'); S.n(P,'P','u'); S.n(A,'A','al'); S.n(B,'B','ar'); }},

analitik:{b:'Bir noktanın bir doğruya uzaklığı',y:'Doğrudan',v:r`$d:\;ax+by+c=0$ doğrusu ve $P(x_0,y_0)$ noktası. $a$ ve $b$ birlikte $0$ değil.`,g:r`Uzaklık $=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$`,a:[
[r`$(a,b)$ yönü doğruya **diktir**: doğru üzerindeki iki noktanın farkı $(u,v)$ ise $au+bv=0$.`,'İki noktanın denklemlerini taraf tarafa çıkar.'],
[r`$P$’den bu yönde yürü: $H=(x_0-ta,\;y_0-tb)$.`,r`$t$ ne kadar yürüdüğünü söyler.`],
[r`$H$ doğrunun üstünde olsun: $a(x_0-ta)+b(y_0-tb)+c=0$, demek

$$t=\frac{ax_0+by_0+c}{a^2+b^2}$$`,r`$a^2+b^2\neq0$.`],
[r`$|PH|=|t|\sqrt{a^2+b^2}=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}$.`,'Yürünen vektörün uzunluğu.'],
[r`Bu gerçekten en kısası: doğru üzerindeki başka bir $Q$ için $PQ^2=PH^2+HQ^2\ge PH^2$.`,'Pisagor: $PHQ$ dik üçgendir.']],
s:'5. adımı atlayan çok kitap var. “Dik uzaklık” ile “en kısa uzaklık” aynı şey olduğu için formül işe yarıyor; bunu da göstermek gerekir.',
al:[-3.5,3.7,-2.1,2.7],c(S){ const d=x=>-.5*x-.6,H=[-.32,d(-.32)],n=[.447,.894],P=[H[0]+n[0]*2.5,H[1]+n[1]*2.5]; S.d([[-3.4,d(-3.4)],[3.4,d(3.4)]],'m',3); S.n(P,'P','u',1,6); S.v(1,()=>S.ok([1.8,d(1.8)],[1.8+n[0],d(1.8)+n[1]],3,3)); S.v(1,()=>S.y([2.32,-.62],'(a, b)','r')); S.v(2,()=>{ S.d([P,H],1,3.5); S.n(H,'H','a',1); S.a(H,P,[2,d(2)],20,1,'',true); }); S.v(5,()=>{ const Q=[-2.7,d(-2.7)]; S.d([P,Q],2,2.5,[7,5]); S.n(Q,'Q','a',2); }); }},

kati:{b:'Euler formülü: köşe eksi ayrıt artı yüz',y:'Değişmez',v:r`Deliksiz, dışbükey bir çokyüzlü. Köşe sayısı $V$, ayrıt sayısı $E$, yüz sayısı $F$.`,g:r`$V-E+F=2$`,a:[
[r`Bir yüzü çıkar, kalanı lastik gibi gerip düzleme aç. $V$ ve $E$ değişmez. Çıkardığımız yüzün yerine dış bölgeyi sayarsak $F$ de değişmez.`,'Yalnız biçim değişti, bağlantılar aynı.'],
[r`Kapalı bir çevrim varsa ondan bir ayrıt sil. İki bölge birleşir: $E$ ve $F$ birer azalır, $V-E+F$ **değişmez**.`,'Çevrimdeki ayrıtın iki yanında farklı bölgeler vardır. Çizge parçalanmaz.'],
[r`Çevrim kalmayana kadar sürdür. Kalan bir **ağaçtır**, tek bölgesi vardır: $F=1$.`,'Bölge ayırmak için çevrim gerekir.'],
[r`Ağacın bir uç noktasını, bağlı olduğu ayrıtla birlikte kopar. $V$ ve $E$ birer azalır, $V-E+F$ yine değişmez.`,'Sonlu her ağacın bir ucu vardır.'],
[r`Sonunda tek bir nokta kalır: $1-0+1=2$. Sayı hiç değişmediğine göre baştan beri $2$ idi.`,'Değişmez.']],
s:r`Simit biçimli bir cisimde 1. adım yapılamaz, çünkü ortası deliktir; orada sonuç $0$ çıkar. Euler sayısı, bir cismin **kaç deliği olduğunu** sayar.`,
al:[-3,3,-2.6,2.6],c(S){ const D=[[-2.2,-2.2],[2.2,-2.2],[2.2,2.2],[-2.2,2.2],[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]],K=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]; const k=S.k; let e=K; if(k>=2) e=K.filter((_,i)=>i!==4); if(k>=3) e=[K[0],K[1],K[2],K[8],K[9],K[10],K[11]]; if(k>=4) e=[K[0],K[1],K[2]]; if(k>=5) e=[]; const V=k>=5?[0]:k>=4?[0,1,2,3]:[0,1,2,3,4,5,6,7]; const F=k<2?6:k<3?5:1; if(k<3){ S.p([D[0],D[1],D[2],D[3]],2,null,0,.1); if(k<2) S.p([D[4],D[5],D[6],D[7]],1,null,0,.25); else S.p([D[0],D[1],D[5],D[6],D[7],D[4]],1,null,0,.25); } e.forEach(([a,b])=>S.d([D[a],D[b]],'m',3.5)); V.forEach(i=>S.c(D[i],.13,1,2,1,1)); S.y([0,-2.45],`V − E + F = ${V.length} − ${e.length} + ${F} = ${V.length-e.length+F}`,'o','m',1.05); }},

kati2:{b:'Yalnız beş düzgün çokyüzlü vardır',y:'Hâllere ayırma',v:r`Her yüzü eş bir düzgün $p$⁠‑gen, her köşesinde $q$ yüz birleşen dışbükey cisim. $p,q\ge3$.`,g:'Yalnız beş olanak vardır.',a:[
[r`Bir köşede $q$ tane açı birleşir, her biri $\frac{(p-2)\cdot180^\circ}p$.`,r`$p$⁠‑genin açıları toplamı $(p-2)\cdot180^\circ$.`],
[r`Toplamları $360^\circ$’den **küçük** olmalı: $q\cdot\frac{(p-2)\cdot180}p<360$.`,r`Tam $360^\circ$ olursa köşe düzleşir, cisim kapanmaz.`],
[r`Düzenle: $q(p-2)<2p$, yani

$$(p-2)(q-2)<4$$`,r`$pq-2p-2q<0$ eşitsizliğinin iki yanına $4$ ekle.`],
[r`$p-2$ ve $q-2$ en az $1$. Çarpımı $4$’ten küçük beş çift var: $1\cdot1$, $2\cdot1$, $1\cdot2$, $3\cdot1$, $1\cdot3$.`,'Hepsini yazdık.'],
[r`$(p,q)$ olarak: $(3,3)$ dörtyüzlü, $(4,3)$ küp, $(3,4)$ sekizyüzlü, $(5,3)$ on iki yüzlü, $(3,5)$ yirmi yüzlü. Beşi de kurulabilir.`,'Dersteki sahnede hepsini döndürebilirsin.']],
s:'Zarların neden bu beş biçimde olduğunun sebebi budur: adil bir zar için evrende başka düzgün cisim yok.'},

donusum:{b:'90 derece döndürmenin formülü',y:'Doğrudan',v:r`$P(x,y)$ noktası, $O$ başlangıç noktası.`,g:r`$P$ yi $O$ çevresinde saatin tersi yönde $90^\circ$ döndürünce $P'(-y,x)$ olur ve bütün uzaklıklar korunur.`,a:[
[r`$OP'^2=(-y)^2+x^2=x^2+y^2=OP^2$. Uzaklık aynı.`,'Pisagor.'],
[r`$PP'^2=(x+y)^2+(y-x)^2=2(x^2+y^2)=OP^2+OP'^2$.`,'Kareleri aç, $2xy$ ler gider.'],
[r`Demek $\angle POP'=90^\circ$.`,'Pisagor teoreminin tersi.'],
[r`Yön: $(1,0)\to(0,1)$, saatin tersi.`,'Dönme, bütün noktaları aynı yöne çevirir.'],
[r`İki noktanın farkı $(u,v)$ ise görüntülerinin farkı $(-v,u)$’dur: uzunluğu aynı. Şeklin boyu da biçimi de bozulmaz.`,r`$u^2+v^2=(-v)^2+u^2$.`]],
s:r`Dört kez uygula: $(x,y)\to(-y,x)\to(-x,-y)\to(y,-x)\to(x,y)$. Tam tur. Karmaşık sayılarda $i$ ile çarpmak tam olarak budur.`,
al:[-3.2,3.4,-1.2,3.3],c(S){ const P=[2.6,1.1],Q=[-1.1,2.6]; S.ok([-3,0],[3.2,0],'s',1.8); S.ok([0,-1],[0,3.2],'s',1.8); S.d([[0,0],P],1,3.5); S.n(P,'P (x, y)','a',1); const a0=Math.atan2(P[1],P[0]); const c=S.k?1:0; if(c){ const n=[]; for(let i=0;i<=40;i++) n.push([2.823*co(a0+PI/2*i/40),2.823*si(a0+PI/2*i/40)]); S.dy(n,S.k>1?1:S.w?1:1,'s',1.8); S.d([[0,0],Q],2,3.5); S.n(Q,"P' (−y, x)",'u',2); } S.v(2,()=>S.d([P,Q],3,2.5,[7,5])); S.v(3,()=>S.a([0,0],P,Q,24,3,'',true)); }}
}); })();
