/* Gökyüzü hesabı: Güneş, Ay ve gezegenlerin Yer’den görünen boylamı, yükselen, devinim.
   Yörünge sayıları: NASA/JPL “Approximate Positions of the Planets”, 1800–2050. Plüton: aynı çalışmanın önceki baskısı.
   Ay: Meeus’un serisinin büyük terimleri. Bütün açılar derece. Sınama: testler/gok.mjs */
(function(){
'use strict';
const R=Math.PI/180,mod=(a,n=360)=>((a%n)+n)%n,si=x=>Math.sin(x*R),co=x=>Math.cos(x*R),at=(y,x)=>mod(Math.atan2(y,x)/R);
/* a, e, eğim, ortalama boylam, günberi boylamı, düğüm: J2000 değeri ve yüzyıllık değişimi */
const EL={
 merkur:[.38709927,.20563593,7.00497902,252.25032350,77.45779628,48.33076593,.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081],
 venus:[.72333566,.00677672,3.39467605,181.97909950,131.60246718,76.67984255,.00000390,-.00004107,-.00078890,58517.81538729,.00268329,-.27769418],
 yer:[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0],
 mars:[1.52371034,.09339410,1.84969142,-4.55343205,-23.94362959,49.55953891,.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343],
 jupiter:[5.20288700,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],
 saturn:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.00125060,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794],
 uranus:[19.18916464,.04725744,.77263783,313.23810451,170.95427630,74.01692503,-.00196176,-.00004397,-.00242939,428.48202785,.40805281,.04240589],
 neptun:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,.00026291,.00005105,.00035372,218.45945325,-.32241464,-.00508664],
 pluton:[39.48211675,.24882730,17.14001206,238.92903833,224.06891629,110.30393684,-.00031596,.00005170,.00004818,145.20780515,-.04062942,-.01183482]};
const jd=ms=>ms/864e5+2440587.5,ms=j=>(j-2440587.5)*864e5;
/* saat ile düzgün akan zaman arasındaki fark (saniye) */
const DT=[[1800,13.7],[1850,7.1],[1880,-5],[1900,-2.8],[1910,10.5],[1920,21.2],[1930,24],[1940,24.3],[1950,29.1],[1960,33.1],[1970,40.2],[1980,50.5],[1990,56.9],[2000,63.8],[2010,66.1],[2020,69.4],[2050,72]];
const fark=j=>{ const y=2000+(j-2451545)/365.25; let i=0; while(i<DT.length-2&&y>DT[i+1][0]) i++; const [a,p]=DT[i],[b,q]=DT[i+1]; return p+(q-p)*Math.max(0,Math.min(1,(y-a)/(b-a))); };
const yy=j=>(j+fark(j)/86400-2451545)/36525;
/* Kepler denklemi: M = E − e sin E (derece); iz: her adımın tahmini */
const kepler=(M,e,iz)=>{ M=mod(M+180)-180; let E=M+e/R*si(M); iz&&iz.push(M,E); for(let i=0;i<30;i++){ const d=(M-(E-e/R*si(E)))/(1-e*co(E)); E+=d; iz&&iz.push(E); if(Math.abs(d)<1e-9) break; } return E; };
/* Güneş merkezli konum (gök birimi, J2000 tutulumu) */
const helio=(g,T)=>{ const k=EL[g],[a,e,I,L,w,O]=[0,1,2,3,4,5].map(i=>k[i]+k[i+6]*T),E=kepler(L-w,e),x=a*(co(E)-e),y=a*Math.sqrt(1-e*e)*si(E),u=w-O; const cu=co(u),su=si(u),cO=co(O),sO=si(O),cI=co(I),sI=si(I); return [(cu*cO-su*sO*cI)*x+(-su*cO-cu*sO*cI)*y,(cu*sO+su*cO*cI)*x+(-su*sO+cu*cO*cI)*y,su*sI*x+cu*sI*y]; };
/* ilkbahar noktası her yıl biraz kayar: J2000’den bu yana kayma */
const kayma=T=>(5028.796195*T+1.1054348*T*T)/3600;
const AY=[[0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],[2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],[0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],[4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],[2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665]];
const ay=T=>{ const L=218.3164477+481267.88123421*T-.0015786*T*T,D=297.8501921+445267.1114034*T-.0018819*T*T,M=357.5291092+35999.0502909*T,N=134.9633964+477198.8675055*T+.0087414*T*T,F=93.272095+483202.0175233*T-.0036539*T*T; let s=0; AY.forEach(([d,m,n,f,k])=>{ s+=k*si(d*D+m*M+n*N+f*F); }); s+=3958*si(119.75+131.849*T)+1962*si(L-F); return mod(L+s/1e6); };
const AD={gunes:'Güneş',ay:'Ay',merkur:'Merkür',venus:'Venüs',mars:'Mars',jupiter:'Jüpiter',saturn:'Satürn',uranus:'Uranüs',neptun:'Neptün',pluton:'Plüton'},LISTE=Object.keys(AD);
/* Yer’den bakınca: {l: boylam, r: uzaklık}. Işığın yol süresi hesaba katılır. */
const yerden=(g,j)=>{ const T=yy(j); if(g==='ay') return {l:ay(T),r:.00257}; let g0=0,r=1,v; for(let i=0;i<2;i++){ const t=T-g0,y=helio('yer',t),p=g==='gunes'?[0,0,0]:helio(g,t); v=p.map((q,k)=>q-y[k]); r=Math.hypot(...v); g0=r*.0057755183/36525; } return {l:mod(at(v[1],v[0])+kayma(T)),r}; };
const boylam=(g,j)=>yerden(g,j).l;
/* günde kaç derece; eksiyse geri gidiyor görünür */
const hiz=(g,j)=>{ const h=g==='ay'?.05:.25; return (mod(boylam(g,j+h)-boylam(g,j-h)+180)-180)/(2*h); };
/* yerel yıldız zamanı (derece), eksen eğikliği, yükselen ve tepe noktası */
const yildiz=(j,b)=>{ const T=(j-2451545)/36525; return mod(280.46061837+360.98564736629*(j-2451545)+.000387933*T*T+b); };
const egik=j=>23.4392911-.0130042*(j-2451545)/36525;
const yukselen=(th,en,ep)=>at(co(th),-(si(th)*co(ep)+Math.tan(en*R)*si(ep)));
const tepe=(th,ep)=>at(si(th),co(th)*co(ep));
/* sınır: Uluslararası Astronomi Birliği’nin takımyıldız sınırlarının tutulumu kestiği yer (J2000 boylamı) */
const TAKIM=[['Koç',28.687],['Boğa',53.417],['İkizler',90.140],['Yengeç',117.988],['Aslan',138.038],['Başak',173.851],['Terazi',217.810],['Akrep',241.047],['Yılancı',247.638],['Yay',266.238],['Oğlak',299.656],['Kova',327.488],['Balık',351.650]];
const BURC=['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'];
/* gerçek takımyıldız: boylam önce J2000’e geri kaydırılır */
const takim=(l,j=2451545)=>{ const x=mod(l-kayma((j-2451545)/36525)); let a=TAKIM[12][0]; TAKIM.forEach(([n,s])=>{ if(x>=s) a=n; }); return a; };
/* işaretler: 24×24’lük kutuda, elle çizilmiş çizgiler (yazı tipindeki işaretler telefonda renkli resme dönüşüyor) */
const da=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const IM={
 Koç:'M12 21V9.5C12 5.5 10.300 3.500 7.800 3.500 5.600 3.500 4 5 4 7.300c0 1.800 1 3.200 2.600 3.700M12 9.500C12 5.500 13.700 3.500 16.200 3.500c2.200 0 3.800 1.500 3.800 3.800 0 1.800-1 3.200-2.600 3.700',
 Boğa:da(12,15,5.5)+'M4 3c1 4 4 6.500 8 6.500S19 7 20 3',
 İkizler:'M5 3.500c4 2 10 2 14 0M5 20.500c4-2 10-2 14 0M9 4.800v14.400M15 4.800v14.400',
 Yengeç:da(7,9,2.7)+da(17,15,2.7)+'M4.300 9C5 5.500 9 4 13 4.200c3 .100 5.500 1 7.200 2.600M19.700 15c-.700 3.500-4.700 5-8.700 4.800-3-.100-5.500-1-7.200-2.600',
 Aslan:da(7.5,14.5,3)+'M10 12.700C8.200 9.800 7 8 7.500 6.200 8.200 4 10.300 3 12.500 3.200c3 .300 4.700 2.500 4.200 5.300-.600 3.200-3 6.500-3 9.500 0 1.800 1.100 2.900 2.700 2.900 1.500 0 2.600-.900 3.100-2.200',
 Başak:'M3 5c1.500 0 2.200 1 2.200 2.500V18M5.200 7.500C5.500 5.800 6.500 5 7.700 5c1.500 0 2.200 1 2.200 2.600V18M9.900 7.600C10.200 5.900 11.200 5 12.400 5c1.500 0 2.200 1 2.200 2.600V16c0 2.600 1.500 4.600 4.400 5.200M14.600 10c.800-1.700 2-2.500 3.300-2.500 1.500 0 2.500 1.100 2.500 2.800 0 3.700-4 7.400-8.400 10.200',
 Terazi:'M3.500 20.500h17M3.500 16h5.700c-1.700-1.200-2.700-3-2.700-5a5.500 5.500 0 0 1 11 0c0 2-1 3.800-2.700 5h5.700',
 Akrep:'M3 5c1.500 0 2.200 1 2.200 2.500V18M5.200 7.500C5.500 5.800 6.500 5 7.700 5c1.500 0 2.200 1 2.200 2.600V18M9.900 7.600C10.200 5.900 11.200 5 12.400 5c1.500 0 2.200 1 2.200 2.600V16c0 2.300 1.200 3.700 3 3.700 1.400 0 2.600-.800 3.900-2.300M18.200 17l3.400.300.200 3.400',
 Yay:'M4 20 19.500 4.500M11.500 4h8.500v8.500M6.500 10.500l7 7',
 Oğlak:'M3.500 5c2 0 3.300 1.300 3.300 3.700V16M6.800 8.700C7.300 6.300 8.600 5 10.300 5c2 0 3.200 1.400 3.200 3.900v6.600c0 3-1.400 5-4 5.500'+da(16.7,15.5,3.2),
 Kova:'M3 10l3.600-3 3.600 3 3.600-3 3.600 3L21 7M3 17l3.600-3 3.600 3 3.600-3 3.600 3L21 14',
 Balık:'M6 3.500c3.500 5 3.500 12 0 17M18 3.500c-3.500 5-3.500 12 0 17M4.500 12h15',
 Yılancı:'M12 3.500v17M6 12c0-3 1.500-4.500 3.500-4.500S12 10 12 12s.500 4.500 2.500 4.500S18 15 18 12c0-1.500-.500-2.500-1.500-3.300',
 gunes:da(12,12,8)+da(12,12,.9), ay:'M15.500 3.500A8.700 8.700 0 1 0 15.500 20.500 10.500 10.500 0 0 1 15.500 3.500z',
 merkur:da(12,10.5,4)+'M7.500 3c.500 2.300 2.200 3.500 4.500 3.500S16 5.300 16.500 3M12 14.500V21.500M8.800 18.200h6.400', venus:da(12,8.5,5)+'M12 13.500V21.500M8.300 17.600h7.400',
 mars:da(10,14,5.5)+'M14 10 20 4M15 4h5v5', jupiter:'M5.500 7.500C5.800 5 7.300 3.500 9.300 3.500c2.300 0 3.700 1.700 3.700 4 0 3.500-3 6.500-7.500 8.500H20M16.500 3.500V21',
 saturn:'M9 3v13M5.500 6.500h7.500M9 11c1-1.800 2.500-2.800 4.200-2.800 2.300 0 3.800 1.600 3.800 3.900 0 2.600-2.200 3.900-2.200 6.200 0 1.500.900 2.500 2.700 2.700', uranus:'M7 3v9M17 3v9M7 7.500h10M12 3v12'+da(12,18,3),
 neptun:'M5.500 4v3.500a6.500 6.500 0 0 0 13 0V4M12 3.500V21.500M8.500 17.500h7', pluton:'M8 21V3.500h5a4.500 4.500 0 0 1 0 9H8M8 21h8'};
/* tuvale çiz: ortası (x,y), boyu b */
const yolu={}; const im=(g,ad,x,y,b,renk,kal=1.9)=>{ const p=yolu[ad]=yolu[ad]||new Path2D(IM[ad]); g.save(); g.translate(x-b/2,y-b/2); g.scale(b/24,b/24); g.strokeStyle=renk; g.lineWidth=Math.max(kal,28/b); g.lineCap=g.lineJoin='round'; g.stroke(p); g.restore(); };
const imSvg=(ad,b=22)=>`<svg width="${b}" height="${b}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IM[ad]}"/></svg>`;
/* on iki dilimli çember: 0° sağda, açılar saat yönünün tersine; don: çevrilme, vur: boyanacak dilim */
const nok=(x,y,R0,l)=>[x+R0*Math.cos(l*R),y-R0*Math.sin(l*R)];
const cark=(g,x,y,R1,T,{ic=.78,don=0,vur=-1,isaret=true}={})=>{ const r=R1*ic,sd=SZ.c2.saydam; for(let i=0;i<12;i++){ const a=-(30*i+don)*R,b=-(30*i+30+don)*R; g.beginPath(); g.arc(x,y,R1,a,b,true); g.arc(x,y,r,b,a,false); g.closePath(); g.fillStyle=i===vur?sd(T.a1,.3):sd(T.a2,i%2?.08:.2); g.fill(); g.strokeStyle=sd(T.murekkep,.35); g.lineWidth=1.2; g.stroke(); if(isaret) im(g,BURC[i],...nok(x,y,(R1+r)/2,30*i+15+don),(R1-r)*.62,i===vur?T.a1:T.murekkep); } };
/* f(j) sıfırını [a,b] içinde bul */
const kok=(f,a,b)=>{ let u=f(a); for(let i=0;i<50;i++){ const m=(a+b)/2,v=f(m); if((v<0)===(u<0)){ a=m; u=v; } else b=m; } return (a+b)/2; };
/* Güneş’in belli bir boylama geldiği an: j0’dan sonraki ilk */
const gunesAn=(l,j0)=>{ const f=j=>mod(boylam('gunes',j)-l+180)-180; const g=mod(l-boylam('gunes',j0))/.9856; return kok(f,j0+g-4,j0+g+4); };
/* saat dilimi: tarayıcının kendi tarihsel tablosu (yaz saati ve eski uygulamalar dahil) */
const bicim={}; const dilim=(z,m)=>{ const b=bicim[z]=bicim[z]||new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric',era:'short'}); const p={}; b.formatToParts(m).forEach(x=>p[x.type]=x.value); return Date.UTC(+p.year,p.month-1,+p.day,+p.hour,+p.minute,+p.second)-Math.floor(m/1000)*1000; };
const yerelden=(z,y,a,g,s,d)=>{ const u=Date.UTC(y,a-1,g,s,d); let m=u-dilim(z,u); m=u-dilim(z,m); return m; };
SZ.gok={EL,AD,LISTE,BURC,TAKIM,mod,jd,ms,yy,kepler,helio,kayma,yerden,boylam,hiz,yildiz,egik,yukselen,tepe,takim,gunesAn,kok,dilim,yerelden,IM,im,imSvg,nok,cark};
})();
