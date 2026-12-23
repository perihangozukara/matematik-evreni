/* İspatlar: Trigonometri */
(function(){ 'use strict'; const r=String.raw,PI=Math.PI,co=Math.cos,si=Math.sin,u=(a,k=1)=>[k*co(a),k*si(a)];
const eks=(S,x=1.35,y=1.35)=>{ S.ok([-x,0],[x,0],'s',1.8); S.ok([0,-y],[0,y],'s',1.8); };
SZ.ispat('trigonometri',{
oran:{b:'30, 45 ve 60 derecenin oranları',y:'İnşa',v:'Dik üçgende sinüs: karşı bölü hipotenüs. Kosinüs: komşu bölü hipotenüs.',g:r`$\sin30^\circ=\frac12$, $\sin45^\circ=\frac{\sqrt2}2$, $\sin60^\circ=\frac{\sqrt3}2$`,a:[
[r`Dik kenarları $1$ olan ikizkenar dik üçgen çiz. Açıları $45^\circ$, hipotenüsü $\sqrt2$.`,'Pisagor ve taban açılarının eşitliği.'],
[r`$\sin45^\circ=\frac1{\sqrt2}=\frac{\sqrt2}2$.`,'Tanım.'],
[r`Kenarı $2$ olan eşkenar üçgeni tepeden inen dikmeyle ikiye böl. Açılar $30^\circ,60^\circ,90^\circ$; kenarlar $1$, $\sqrt3$, $2$.`,r`Dikme tabanı ortalar, tepe açısını ikiye böler. $\sqrt{2^2-1^2}=\sqrt3$.`],
[r`$30^\circ$’nin karşısında $1$ var: $\sin30^\circ=\frac12$. $60^\circ$’nin karşısında $\sqrt3$ var: $\sin60^\circ=\frac{\sqrt3}2$.`,'Tanım.']],
s:r`Kenarı $2$ yerine $7$ alsan ne değişirdi? Hiçbir şey: benzer üçgenlerde oranlar aynıdır. $2$ yi yalnız kesirsiz çıksın diye seçtik.`,
al:[-1.75,1.75,-.45,2.1],c(S){ const H=Math.sqrt(3); if(S.k<3){ const A=[-.95,0],B=[.95,0],C=[-.95,1.9]; S.p([A,B,C],1,'m',3,.2); S.a(A,B,C,20,1,'',true); S.a(B,C,A,34,1,'45°'); S.a(C,A,B,34,1,'45°'); S.y([0,-.05],'1','a'); S.y([-1.05,.95],'1','l'); S.y([.1,1.05],'√2','r'); } else { const A=[-1,0],B=[1,0],C=[0,H]; S.p([A,B,C],null,'s',2); S.p([[0,0],B,C],2,'m',3,.22); S.a([0,0],B,C,20,2,'',true); S.a(B,C,[0,0],30,2,'60°'); S.a(C,[0,0],B,44,2,'30°'); S.y([.5,-.05],'1','a'); S.y([.62,H/2+.06],'2','r'); S.y([-.05,.4],'√3','l'); } }},

cember:{b:'Birim çember tanımı, dik üçgen tanımının devamıdır',y:'Doğrudan',v:r`$\alpha$ dar bir açı. Birim çemberde $\alpha$ açısının gösterdiği nokta $P(x,y)$.`,g:r`$y$, dik üçgendeki $\sin\alpha$; $x$ ise $\cos\alpha$’dır.`,a:[
[r`$P$’den yatay eksene dikme in. Hipotenüsü $1$, karşı kenarı $y$, komşu kenarı $x$ olan bir dik üçgen çıkar.`,r`$|OP|=1$.`],
[r`Açısı $\alpha$ olan herhangi başka bir dik üçgen buna **benzerdir**.`,r`İki açıları eşit: $\alpha$ ve $90^\circ$.`],
[r`Oranlar aynıdır: $\frac{\text{karşı}}{\text{hipotenüs}}=\frac y1=y$ ve $\frac{\text{komşu}}{\text{hipotenüs}}=x$.`,'Benzerlik.'],
[r`Demek yeni tanım, eski tanımla $0^\circ$ ile $90^\circ$ arasında **aynı** sonucu verir; üstelik her açıda çalışır.`,r`$P$ çemberin her yerine gidebilir.`],
[r`$x^2+y^2=1$ olduğu için $\sin$ ve $\cos$ hep $-1$ ile $1$ arasında kalır.`,'Karelerin hiçbiri toplamdan büyük olamaz.']],
s:'Matematikte bir tanım genişletilirken hep bu denetlenir: yeni tanım, eskisinin bildiği yerlerde eskisiyle çelişmemeli.',
al:[-1.5,1.9,-1.3,1.4],c(S){ const a=.9,P=u(a); eks(S); S.c([0,0],1,'m',3); S.p([[0,0],[P[0],0],P],1,1,3,.25); S.a([0,0],[1,0],P,28,1,'α'); S.a([P[0],0],P,[0,0],16,1,'',true); S.n(P,'','u',1); S.y([P[0]-.13,P[1]+.36],'P(x, y)','o',1); S.v(1,()=>{ S.y([P[0]/2,-.03],'x','a'); S.y([P[0]-.05,P[1]*.24],'y','r'); S.y([P[0]/2-.06,P[1]/2+.05],'1','ul'); }); S.v(2,()=>{ const k=1.6; S.d([[0,0],u(a,k),[k*P[0],0]],2,2.5,[7,5]); }); }},

radyan:{b:'Yay uzunluğu ve daire dilimi',y:'Doğrudan',v:r`Yarıçap $r$, açı $\theta$ radyan. Birim çemberde $1$ radyan, uzunluğu $1$ olan yayı gören açıdır; tam tur $2\pi$.`,g:r`$s=r\theta$ ve $A=\frac12r^2\theta$`,a:[
[r`Eşit açılar eşit yay ve eşit dilim keser. Demek yay da alan da açıyla **doğru orantılıdır**.`,'Bir dilimi döndürüp öbürünün üstüne koyabilirsin.'],
[r`Yay için: $\frac s{2\pi r}=\frac\theta{2\pi}$, demek $s=r\theta$.`,r`Tam turda yay, çevrenin kendisidir.`],
[r`Dilim için: $\frac A{\pi r^2}=\frac\theta{2\pi}$, demek $A=\frac12r^2\theta$.`,r`Tam turda dilim, dairenin kendisidir.`]],
s:r`Dereceyle yazsan $s=\frac{\pi}{180}r\theta$ olurdu. Radyan, o çirkin çarpanı yok eden ölçüdür. Türevde $(\sin x)'=\cos x$ sadeliği de yalnız radyanda vardır.`,
al:[-1.6,1.6,-1.25,1.35],c(S){ const n=[]; const t=1.15; for(let i=0;i<=50;i++) n.push(u(.25+t*i/50)); S.c([0,0],1,'s',2.5); S.p([[0,0],...n],1,null,0,.3); S.d(n,1,5); S.d([[0,0],n[0]],'m',3); S.d([[0,0],n[50]],'m',3); S.a([0,0],n[0],n[50],30,2,'θ'); S.y(u(.25,.55),'r','a'); S.v(2,()=>S.y(u(.25+t/2,1.08),'s = r·θ','ur')); S.v(3,()=>S.y(u(.25+t/2,.78),'½ r²θ')); }},

dalga:{b:'Dalganın periyodu',y:'Doğrudan',v:r`$y=A\sin(bx+\varphi)+k$, $A\neq0$, $b\neq0$. Sinüsün en küçük periyodu $2\pi$’dir.`,g:r`En küçük periyot $T=\frac{2\pi}{|b|}$.`,a:[
[r`$x$ yerine $x+T$ koy: $b(x+T)+\varphi=bx+\varphi\pm2\pi$. Sinüs aynı kalır. Demek $T$ **bir** periyottur.`,r`$b\cdot\frac{2\pi}{|b|}=\pm2\pi$.`],
[r`$S>0$ başka bir periyot olsun: her $x$ için $\sin(bx+\varphi+bS)=\sin(bx+\varphi)$.`,r`$A$ ve $k$ sadeleşir.`],
[r`$u=bx+\varphi$ her gerçek sayı olabilir. Demek her $u$ için $\sin(u+bS)=\sin u$: $|b|S$, sinüsün bir periyodudur.`,r`$b\neq0$.`],
[r`Öyleyse $|b|S\ge2\pi$, yani $S\ge T$. $T$ en küçüğüdür.`,r`Sinüs $1$ değerini yalnız $\frac\pi2+2\pi n$ noktalarında alır; daha kısa periyot olamaz.`]],
s:r`“Bir periyot” ile “**en küçük** periyot” ayrı cümlelerdir. $4\pi$ de $\sin x$ in bir periyodudur, ama en küçüğü değildir.`},

ozdeslik:{b:'Sinüs kare artı kosinüs kare birdir',y:'Doğrudan',v:r`Herhangi bir $\alpha$ açısı, birim çemberdeki noktası $P(\cos\alpha,\sin\alpha)$.`,g:r`$\sin^2\alpha+\cos^2\alpha=1$`,a:[
[r`$|OP|=1$.`,'Birim çember.'],
[r`$|OP|^2=\cos^2\alpha+\sin^2\alpha$.`,'Uzaklık formülü, yani Pisagor. İşaretler karede kaybolur; açı hangi bölgede olursa olsun geçerli.'],
[r`Demek $\cos^2\alpha+\sin^2\alpha=1$.`,'İkisi aynı şey.'],
[r`$\cos\alpha\neq0$ ise $\cos^2\alpha$ ya böl: $1+\tan^2\alpha=\frac1{\cos^2\alpha}$.`,r`$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}$.`]],
s:'Bu özdeşlik Pisagor teoreminin ta kendisidir, hipotenüsü 1 yapılmış hâli.',
al:[-1.5,1.7,-1.3,1.3],c(S){ const a=2.3+.25*si(S.t*.6),P=u(a); eks(S); S.c([0,0],1,'m',3); S.p([[0,0],[P[0],0],P],1,1,3,.22); S.n(P,'P','ul',1); S.y([P[0]/2,-.04],'cos α','a'); S.y([P[0]+.03,P[1]*.3],'sin α','r','m',.92); S.y([P[0]/2+.08,P[1]/2+.03],'1','r'); S.a([0,0],[1,0],P,26,2,'α'); }},

toplam:{b:'Toplam formülleri',y:'Sayma',v:r`Birim çemberde $P(\cos\alpha,\sin\alpha)$ ve $Q(\cos\beta,\sin\beta)$.`,g:r`$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$

$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$`,a:[
[r`Uzaklık formülüyle: $|PQ|^2=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)$.`,r`Kareleri aç, $\cos^2+\sin^2=1$ i iki kez kullan.`],
[r`Şekli $\beta$ kadar geri döndür. $Q$, $(1,0)$ a; $P$, $\alpha-\beta$ açısına gelir: $|PQ|^2=2-2\cos(\alpha-\beta)$.`,'Dönme uzaklığı değiştirmez.'],
[r`Aynı uzaklığı iki yoldan yazdık: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$.`,'1. ve 2. adım.'],
[r`$\sin(\alpha+\beta)=\cos((90^\circ-\alpha)-\beta)$.`,r`$\sin\theta=\cos(90^\circ-\theta)$.`],
[r`3. adımı uygula: $=\cos(90^\circ-\alpha)\cos\beta+\sin(90^\circ-\alpha)\sin\beta=\sin\alpha\cos\beta+\cos\alpha\sin\beta$.`,'Tümler açıların sinüsü ve kosinüsü yer değiştirir.'],
[r`$\beta=\alpha$ koy: $\sin2\alpha=2\sin\alpha\cos\alpha$.`,'Bedava bir sonuç.']],
s:'Ezberlenen on beş formülün hepsi bu tek uzaklık hesabından türer.',
al:[-1.5,1.6,-1.25,1.4],c(S){ const A=1.9,B=.7; eks(S); S.c([0,0],1,'m',3); const f=S.k>=2?(S.k===2?1:1):0,d=B*f; const P=u(A-d),Q=u(B-d); S.d([[0,0],P],1,3); S.d([[0,0],Q],2,3); S.d([P,Q],3,3.5); S.a([0,0],Q,P,30,3,'α − β'); S.n(P,'P','u',1); S.n(Q,f?'':'Q','ur',2); if(f) S.y([1.3,-.02],'Q (1, 0)','a',2); }},

teorem:{b:'Sinüs teoremi',y:'Hâllere ayırma',v:r`$ABC$ üçgeni, çevrel çemberinin yarıçapı $R$.`,g:r`$\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R$`,a:[
[r`$B$’den geçen çapı çiz: $BD=2R$. $BCD$ üçgeninde $\angle BCD=90^\circ$.`,'Çapı gören çevre açı diktir.'],
[r`**$A$ dar ise** $\angle D=\angle A$.`,r`İkisi de $BC$ yayını aynı yandan görür.`],
[r`**$A$ geniş ise** $\angle D=180^\circ-A$. Sinüsleri yine eşittir.`,r`Karşılıklı yayları görürler; $\sin(180^\circ-A)=\sin A$.`],
[r`Dik üçgen $BCD$’de $\sin D=\frac{BC}{BD}=\frac a{2R}$. Demek $\frac a{\sin A}=2R$.`,'Sinüsün tanımı.'],
[r`$A=90^\circ$ ise $a$ zaten çaptır: $\frac{2R}1=2R$. Öbür iki kenar için de aynı ispat geçerlidir.`,'Bütün hâller bitti.']],
s:r`Okullarda genellikle yalnız oranların eşitliği söylenir. Asıl güzellik eşit oldukları sayıdır: çevrel çemberin **çapı**.`,
al:[-1.6,1.6,-1.3,1.35],c(S){ const B=u(3.75),C=u(5.75),A=S.k===3?u(4.6):u(1.95),D=[-B[0],-B[1]]; S.c([0,0],1,'s',2.5); S.p([A,B,C],1,'m',3,.12); S.v(1,()=>{ S.d([B,D],2,3); S.d([D,C],2,3); S.a(C,B,D,18,2,'',true); S.n(D,'D','ur',2); }); S.v(2,()=>{ S.a(A,B,C,26,1); S.a(D,B,C,26,1); }); S.n(A,'A',S.k===3?'a':'u'); S.n(B,'B','al'); S.n(C,'C','ar'); S.y([(B[0]+C[0])/2,(B[1]+C[1])/2],'a',S.k===3?'u':'a'); }},

fourier:{b:'Kare dalganın katsayıları',y:'Doğrudan',v:r`$f(x)=1$ ($0<x<\pi$) ve $f(x)=-1$ ($-\pi<x<0$).`,g:r`$f$ nin Fourier katsayıları: $a_n=0$; $n$ tekse $b_n=\frac4{\pi n}$, çiftse $b_n=0$.`,a:[
[r`Farklı sinüsler birbirine diktir:

$$\int_{-\pi}^{\pi}\sin mx\,\sin nx\,dx=0\quad(m\neq n)$$

$m=n$ iken sonuç $\pi$’dir.`,'Ders sonundaki “Derine in”.'],
[r`Bu yüzden $\sin nx$ in payını şu integral ölçer:

$$b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx$$`,'Bir vektörün, bir eksendeki gölgesini iç çarpımla bulmak gibi.'],
[r`$f$ tek fonksiyondur, kosinüsler çift: $a_n=0$.`,'Sol yarı, sağ yarıyı götürür.'],
[r`$b_n=\frac2\pi\int_0^\pi\sin nx\,dx=\frac2{\pi n}(1-\cos n\pi)$.`,'İki yarı eşit katkı verir.'],
[r`$\cos n\pi=(-1)^n$. $n$ tekse $1-(-1)=2$, çiftse $1-1=0$. Demek $b_n=\frac4{\pi n}$ ya da $0$.`,'Yerine koy.']],
s:r`Bu ispat **katsayıları** verir. Toplamın gerçekten kare dalgaya yaklaştığı ayrı bir teoremdir (Dirichlet, 1829). Onu kabul edip $x=\frac\pi2$ koyarsan $\frac\pi4=1-\frac13+\frac15-\frac17+\cdots$ çıkar.`}
}); })();
