/* Ana sahne: sıfırdan sonsuza açılan sarmal galaksi */
(function(){
'use strict';
const h=SZ.h, M=SZ.mat, V3=SZ.v3;
const N=SZ.evrenler.length, B=.42, R0=3.1;
// Arşimet sarmalı üzerinde eşit yay aralıkları
const GZ=(()=>{ let t=0,r=R0; const l=[]; for(let i=0;i<N;i++){ const e=SZ.evrenler[i]; const bo={minik:.62,sayilar:.8,zihin:.66,cebir:.78,geometri:.84,fonksiyonlar:.76,trigonometri:.86,olasilik:.68,dusunme:.78,lgs:.76,yks:.84,analiz:.98,lineer:.8,bilgisayar:.82,doga:.92,burclar:.84,tarih:.78,cozulmemis:.72,oyunlar:.86,laboratuvar:.8}[e.id]; l.push({e,r:bo,t,p:[r*Math.cos(t+2.2),r*Math.sin(t+2.2),.35*Math.sin(i*1.9)],don:i*1.3,hiz:.09+.05*((i*7)%5)/5,eg:.15+.5*((i*3)%7)/7}); const ds=2.62; t+=ds/r; r=R0+B*t; } return l; })();
const HALKA={burclar:[1.38,1.78,'#E9C46A'],trigonometri:[1.45,2.05,'#7fe6d8'],fonksiyonlar:[1.35,1.75,'#D7263D'],tarih:[1.4,1.95,'#D9A441'],oyunlar:[1.4,1.62,'#EB5C9E'],lineer:[1.4,1.8,'#7fa8ff']};
const spir=u=>{ const T0=GZ[N-1].t+2.6; const t=-3.6+u*(T0+3.6); const r=Math.max(0,R0+B*t); return [r*Math.cos(t+2.2),r*Math.sin(t+2.2),0]; };

const VSB=`layout(location=0)in vec2 p;uniform mat4 P;uniform vec3 mr;uniform float ya,ge;out vec2 q;void main(){q=p*ge;gl_Position=P*vec4(mr+vec3(q*ya,0.),1.);}`;
const FSG=`in vec2 q;uniform sampler2D tx;uniform vec3 isik,atm,hr,ek;uniform vec2 hl;uniform mat3 D;uniform float al,vur;out vec4 o;
void main(){float r=length(q),fw=fwidth(q.x),aa=fw*1.6;vec3 c=vec3(0.);float a=0.;
 float gl=exp(-max(r-1.,0.)*7.)*.55*(.45+.55*max(dot(normalize(vec3(q,.3)),isik),0.))*(1.+vur);
 if(r<1.){float z=sqrt(1.-r*r);vec3 n=vec3(q,z),m=D*n;float lo=atan(m.y,m.x)/6.2831853+.5,la=acos(clamp(m.z,-1.,1.))/3.14159265;vec2 uv=vec2(lo,la);
  float lod=log2(max(fw*163./max(z*max(sin(la),.12),.1),1.))*.75;
  vec3 t=textureLod(tx,uv,lod*.9).rgb;float e=.004;float h0=dot(t,vec3(.33)),h1=dot(textureLod(tx,uv+vec2(e,0.),lod).rgb,vec3(.33)),h2=dot(textureLod(tx,uv+vec2(0.,e),lod).rgb,vec3(.33));
  vec3 nb=normalize(n+vec3((h0-h1),(h2-h0),0.)*.5);float d=smoothstep(-.35,1.,dot(nb,isik));float sp=pow(max(dot(reflect(-isik,nb),vec3(0.,0.,1.)),0.),24.)*.22;
  c=t*(.11+1.02*d)+sp+atm*pow(1.-z,3.)*(.28+.62*d)*(1.+.5*vur);a=1.-smoothstep(1.-aa,1.,r);c*=a;}
 float ga=gl*(1.-a);c+=atm*ga;float A=max(a,ga*.55);
 if(hl.y>0.){float z=-(ek.x*q.x+ek.y*q.y)/ek.z;vec3 pp=vec3(q,z);float R=length(pp);float w=smoothstep(hl.x,hl.x+.03,R)*smoothstep(hl.y,hl.y-.03,R);bool on=z>0.||r>1.;if(on&&w>0.){float t=(R-hl.x)/(hl.y-hl.x);float bn=.55+.45*sin(t*42.)*sin(t*13.+1.);float dd=dot(pp,isik);float gg=dd<0.?mix(.22,1.,smoothstep(.86,1.04,length(pp-isik*dd))):1.;float k=w*bn*.85;c=mix(c,hr*gg*1.1,k);A=max(A,k);}}
 o=vec4(c,A)*al;}`;
// Kara delik: Schwarzschild ışık bükülmesinin basitleştirilmiş izlenmesi
const FSK=`in vec2 q;uniform vec3 ek;uniform float al,zm;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 p=vec3(q*1.55,9.),v=vec3(0.,0.,-1.);vec3 c=vec3(0.);float a=0.;vec3 k=normalize(ek);vec3 e1=normalize(cross(k,vec3(.1,1.,.2))),e2=cross(k,e1);vec3 hh=cross(p,v);float h2=dot(hh,hh);float yut=0.;
 for(int i=0;i<110;i++){float r=length(p);if(r<1.){yut=1.;break;}if(r>12.)break;float dt=clamp(.12*r,.05,.6);vec3 ac=-1.5*h2*p/pow(r,5.);v+=ac*dt;vec3 y=p+v*dt;float s0=dot(p,k),s1=dot(y,k);
  if(s0*s1<0.){vec3 d=mix(p,y,s0/(s0-s1));float R=length(d);if(R>2.2&&R<6.4){float an=atan(dot(d,e2),dot(d,e1));float t=(R-2.2)/4.2;float g=n(vec2(R*4.,an*3.+zm*2.2/pow(R,.6)*3.))*.6+n(vec2(R*11.,an*6.-zm*1.5))*.4;float dn=smoothstep(0.,.08,t)*pow(1.-t,1.4)*(.45+g);float dop=1.+.65*dot(normalize(cross(k,d)),vec3(1.,0.,0.));vec3 cl=mix(vec3(1.,.93,.78),vec3(.95,.38,.08),smoothstep(0.,.75,t))*dop*dop;float w=dn*(1.-a);c+=cl*w*1.5;a+=w*.9;}}
  p=y;if(a>.98)break;}
 float b=length(q*1.55);float hal=exp(-abs(b-2.7)*1.8)*.16*(1.-yut);c+=vec3(1.,.55,.25)*hal;float A=max(max(a,yut),hal);float kn=smoothstep(4.6,3.6,length(q));o=vec4(c*kn,A*kn)*al;}`;
// Merkez: ışık saçan "0"
const FSS=`in vec2 q;uniform float zm,al;out vec4 o;void main(){vec2 e=q/vec2(.62,.95);float r=length(e);float d=abs(r-.72);float a=atan(q.y,q.x);float w=.012*sin(a*9.+zm*2.)+.01*sin(a*17.-zm*3.);float cz=smoothstep(.13,.02,d+w);float g=.055/(d*d*3.+.035)*smoothstep(3.6,.8,length(q));vec3 c=mix(vec3(1.,.62,.2),vec3(1.,.97,.86),cz)*(g*.42+cz*1.2);float is=max(0.,1.-length(q)/3.6);c+=vec3(1.,.7,.3)*is*is*.12;o=vec4(c,max(cz,.0))*al;}`;
const VSN=`layout(location=0)in vec3 p;layout(location=1)in vec4 c;layout(location=2)in vec2 b;uniform mat4 VP;uniform float zm,pr,al;out vec4 k;void main(){gl_Position=VP*vec4(p,1.);float s=.65+.35*sin(zm*b.y*2.+b.y*40.);gl_PointSize=max(1.,b.x*pr*(b.y>5.?clamp(9./gl_Position.w,.5,2.2):1.));k=vec4(c.rgb,c.a*s*al);}`;
const FSN=`in vec4 k;out vec4 o;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*3.5)*smoothstep(1.,.7,r);o=vec4(k.rgb*k.a*a,0.);}`;
const FSB=`in vec2 vq;uniform sampler2D tx;uniform mat3 K;uniform vec2 fo;out vec4 o;void main(){vec3 d=normalize(K*vec3(vq*fo,-1.));vec2 uv=vec2(atan(d.y,d.x)/6.2831853+.5,acos(d.z)/3.14159265);o=vec4(textureLod(tx,uv,0.).rgb,1.);}`;
const VSF=`layout(location=0)in vec2 p;out vec2 vq;void main(){vq=p;gl_Position=vec4(p,.9999,1.);}`;
const FSP=`in vec2 vq;out vec4 o;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.2,37.7)))*43758.5);}float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){float a=(vq.x)*3.14159265,b=(vq.y*.5+.5)*3.14159265;vec3 d=vec3(sin(b)*cos(a),sin(b)*sin(a),cos(b));vec3 w=vec3(fb(d*1.8),fb(d*1.8+5.),fb(d*1.8+9.));float f=fb(d*2.2+w*1.6),g=fb(d*3.4-w*1.2+4.);
 vec3 c=vec3(.016,.024,.06);c+=vec3(.08,.16,.4)*pow(smoothstep(.38,.85,f),1.6);c+=vec3(.36,.13,.2)*pow(smoothstep(.46,.86,g),1.8)*.95;c+=vec3(.5,.33,.12)*pow(smoothstep(.55,.95,f*g*2.1),2.5)*.7;c*=1.-.55*smoothstep(.45,.75,fb(d*4.+w));o=vec4(c,1.);}`;

let D=null; // etkin sahne
SZ.uzay={
  GZ,
  ac(kok,o={}){ return D=kur(kok,o); }
};
function kur(kok,o){
  const c=h('canvas.uzay-tuval',{'aria-hidden':'true'}), et=h('div.uzay-etiket'); kok.prepend(c,et);
  const gl=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'}); if(!gl) return null;
  const mob=()=>innerWidth<820; const az=SZ.azHareket();
  const pG=SZ.program(gl,VSB,FSG),pK=SZ.program(gl,VSB,FSK),pS=SZ.program(gl,VSB,FSS),pN=SZ.program(gl,VSN,FSN),pB=SZ.program(gl,VSF,FSB),pP=SZ.program(gl,VSF,FSP);
  const kv=gl.createVertexArray(); gl.bindVertexArray(kv); const kb=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,kb); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  // bulutsu: bir kez dokuya işlenir
  const bl=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,bl); const BW=mob()?1024:2048; gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,BW,BW/2,0,gl.RGBA,gl.UNSIGNED_BYTE,null); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT); const fb=gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER,fb); gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,bl,0); gl.viewport(0,0,BW,BW/2); gl.useProgram(pP.p); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  // yıldızlar ve sarmal yolu
  const yv=[]; const rnd=(()=>{let k=99;return()=>{k=(k*16807)%2147483647;return k/2147483647;};})();
  for(let i=0;i<(mob()?2600:5200);i++){ const u=rnd()*2-1,a=rnd()*6.283,s=Math.sqrt(1-u*u),R=60; const t=rnd(); const rk=t<.6?[.8,.88,1]:t<.85?[1,.9,.75]:[1,.72,.6]; const pr=Math.pow(rnd(),6); yv.push(R*s*Math.cos(a),R*s*Math.sin(a),R*u,...rk,.5+.5*pr,1.9+5.2*pr,rnd()*4); }
  const YN=yv.length/9; const SN=900; for(let i=0;i<SN;i++){ const u=i/SN,p=spir(u); const y=(rnd()-.5)*.1; yv.push(p[0]+y,p[1]+(rnd()-.5)*.1,p[2]+y*.6,1,.8,.45,.95*Math.min(1,(1-u)*6)*Math.min(1,u*9),3.4,6+rnd()*3); }
  for(let i=0;i<2600;i++){ const u=rnd(),p=spir(u),k=(.25+u)*.62; yv.push(p[0]+(rnd()+rnd()-1)*k*1.5,p[1]+(rnd()+rnd()-1)*k*1.5,(rnd()+rnd()-1)*k*.5,.62,.74,1,.2+.5*rnd()*rnd(),2.3,6+rnd()*4); }
  const TN=yv.length/9; const sv=gl.createVertexArray(); gl.bindVertexArray(sv); gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(yv),gl.STATIC_DRAW); [[3,0],[4,12],[2,28]].forEach(([n,f],i)=>{ gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,n,gl.FLOAT,false,36,f); });
  // gezegen dokuları: kare kare yüklenir, açılış takılmaz
  const doku=GZ.map(()=>{ const t=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,t); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([40,50,80,255])); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR); return t; }); let sira=0; const hazir=GZ.map(()=>0);
  const dokuYukle=()=>{ if(sira>=N) return; const i=sira++; gl.bindTexture(gl.TEXTURE_2D,doku[i]); gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,SZ.gezegenDoku(GZ[i].e.id,mob()?512:1024)); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT); };
  // etiketler
  GZ.forEach((z,i)=>{ z.et=h('button.gz-et',{type:'button','aria-label':z.e.ad+': '+z.e.soz,onclick:()=>s.sec(i),onmouseenter:()=>{s.uz=i;},onmouseleave:()=>{s.uz=-1;}},h('span',z.e.ad)); et.append(z.et); z.vur=0; });
  // kamera
  const kam={h:[0,0,0],yaw:-1.1,pit:.95,uz:30,kx:0,ky:0}; let hd={};
  const s={sec,genel,uz:-1,odak:-1,mod:'genel',dalis,kapat,kam};
  const genelHedef=()=>{ const m=mob(); const en=c.clientWidth/c.clientHeight,kis=Math.max(1,800/c.clientHeight,Math.min(1.5,en*1.8)); return {h:[0,0,0],pit:m?.98:.86,uz:m?7.3*kis/(.4*Math.min(1.2,en)):Math.max(19.6,30/Math.max(.9,en)),kx:m?0:.2,ky:m?.235-(kis-1)*.1:.075}; };
  function genel(){ s.mod='genel'; s.odak=-1; hd=genelHedef(); hd.yaw=kam.yaw; o.degisti&&o.degisti(-1); }
  function sec(i,anlik){ i=(i+N)%N; if(s.mod==='dalis') return; if(s.odak===i&&s.mod==='odak'){ dalis(i); return; } SZ.ses.tik(); s.mod='odak'; s.odak=i; const z=GZ[i],m=mob(); const a=Math.atan2(z.p[1],z.p[0]); let y=a+Math.PI-2.05; while(y-kam.yaw>Math.PI)y-=2*Math.PI; while(y-kam.yaw<-Math.PI)y+=2*Math.PI; const kd=z.e.id==='cozulmemis'; hd={h:z.p.slice(),yaw:y,pit:.2,uz:z.r*(m?7.4:kd?7:4.7),kx:m?0:.25,ky:m?.27:0}; if(anlik){ Object.assign(kam,{...hd,h:hd.h.slice()}); } o.degisti&&o.degisti(i); }
  function dalis(i){ if(s.mod==='dalis') return; const z=GZ[i]; s.odak=i; SZ.ses.dalis(); s.mod='dalis'; hd={h:z.p.slice(),yaw:kam.yaw+.5,pit:.1,uz:z.r*1.15,kx:0,ky:0}; o.dal&&o.dal(i); }
  Object.assign(kam,{...genelHedef(),h:[0,0,0]}); kam.uz*=az?1:1.9; kam.pit=1.3; hd={...genelHedef(),yaw:kam.yaw}; if(o.odak>=0) sec(o.odak,true);
  // girdi
  let bas=null,gez=0,fare=[0,0]; const kp=kok;
  const asagi=e=>{ if(e.target.closest('button,a,input,.uz-panel')) return; bas=[e.clientX,e.clientY,kam.yaw,hd.pit,0]; };
  const hareket=e=>{ fare=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1]; if(!bas) return; const dx=e.clientX-bas[0],dy=e.clientY-bas[1]; bas[4]=Math.max(bas[4],Math.hypot(dx,dy)); if(s.mod==='genel'){ hd.yaw=kam.yaw=bas[2]-dx*.005; hd.pit=SZ.sikis(bas[3]+dy*.004,.25,1.45); } };
  const yukari=e=>{ if(!bas) return; const dx=e.clientX-bas[0],b=bas; bas=null; if(b[4]<8){ const i=isabet(e.clientX,e.clientY); if(i>=0) sec(i); } else if(s.mod==='odak'&&Math.abs(dx)>50) sec(s.odak+(dx<0?1:-1)); };
  const isabet=(x,y)=>{ let e=-1,m=1e9; GZ.forEach((z,i)=>{ if(!z.ek) return; const d=Math.hypot(z.ek[0]-x,z.ek[1]-y); if(d<Math.max(26,z.ek[2]*1.15)&&z.ek[3]<m){m=z.ek[3];e=i;} }); return e; };
  let tk=0; const teker=e=>{ if(e.target.closest('.kaydirilir')) return; e.preventDefault(); const n=performance.now(); if(n-tk<620||Math.abs(e.deltaY)<8||s.mod==='dalis') return; tk=n; if(s.mod==='genel'){ if(e.deltaY>0) sec(0); } else { const i=s.odak+(e.deltaY>0?1:-1); if(i<0) genel(); else if(i<N) sec(i); } };
  const tus=e=>{ if(/input|textarea/i.test(e.target.tagName)||document.querySelector('.ortu')) return; if(['ArrowRight','ArrowDown'].includes(e.key)){ e.preventDefault(); sec(s.mod==='genel'?0:s.odak+1);} else if(['ArrowLeft','ArrowUp'].includes(e.key)){ e.preventDefault(); s.odak<=0?genel():sec(s.odak-1);} else if(e.key==='Enter'&&s.mod==='odak'&&e.target===document.body) dalis(s.odak); else if(e.key==='Escape') genel(); };
  kp.addEventListener('pointerdown',asagi); addEventListener('pointermove',hareket); addEventListener('pointerup',yukari); kp.addEventListener('wheel',teker,{passive:false}); addEventListener('keydown',tus);
  const boy=()=>{ const d=Math.min(mob()?1.6:1.75,devicePixelRatio||1); c.width=Math.round(c.clientWidth*d);c.height=Math.round(c.clientHeight*d); if(s.mod==='genel'){ const y=hd.yaw; hd={...genelHedef(),yaw:y??kam.yaw}; } else if(s.mod==='odak'){ const i=s.odak; s.odak=-1; s.mod='x'; const w=SZ.ses.acik; SZ.ses.acik=false; sec(i); SZ.ses.acik=w; } };
  const ro=new ResizeObserver(boy); ro.observe(c); c.width=innerWidth;c.height=innerHeight;
  let zm=0,al=0;
  const dur=SZ.tik((t,dt)=>{
    if(!c.clientWidth) return; zm+=dt; al=Math.min(1,al+dt*1.2); dokuYukle();
    if(s.mod==='genel'&&!bas&&!az) hd.yaw+=dt*.035;
    const k=1-Math.exp(-dt*(s.mod==='dalis'?3.6:3.1)); ['yaw','pit','uz','kx','ky'].forEach(a=>kam[a]+=(hd[a]-kam[a])*k); kam.h=kam.h.map((v,i)=>v+(hd.h[i]-v)*k);
    const px=az||s.mod==='dalis'?0:fare[0]*.035,py=az||s.mod==='dalis'?0:fare[1]*.025; const yaw=kam.yaw-px,pit=kam.pit+py;
    const g=[kam.h[0]+kam.uz*Math.cos(pit)*Math.cos(yaw),kam.h[1]+kam.uz*Math.cos(pit)*Math.sin(yaw),kam.h[2]+kam.uz*Math.sin(pit)];
    const en=c.width/c.height,fov=.76; const V=M.bak(g,kam.h,[0,0,1]),P=M.pers(fov,en,.05,300); P[8]=-kam.kx*2*.98; P[9]=-kam.ky*2*.98; const VP=M.carp(P,V);
    const VR=V.slice(); VR[12]=VR[13]=VR[14]=0; const VPr=M.carp(P,VR);
    gl.viewport(0,0,c.width,c.height); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    // bulutsu
    gl.bindVertexArray(kv); gl.useProgram(pB.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,bl); gl.uniform1i(pB.u.tx,0); gl.uniformMatrix3fv(pB.u.K,false,[V[0],V[4],V[8],V[1],V[5],V[9],V[2],V[6],V[10]]); const tf=Math.tan(fov/2); gl.uniform2f(pB.u.fo,tf*en,tf); gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(pN.p); gl.bindVertexArray(sv); gl.uniform1f(pN.u.zm,az?0:zm); gl.uniform1f(pN.u.pr,c.width/c.clientWidth); gl.uniform1f(pN.u.al,al); gl.uniformMatrix4fv(pN.u.VP,false,VPr); gl.drawArrays(gl.POINTS,0,YN); const sg=s.mod==='genel'?1:.55; gl.uniform1f(pN.u.al,al*sg); gl.uniformMatrix4fv(pN.u.VP,false,VP); gl.drawArrays(gl.POINTS,YN,TN-YN);
    // derinliğe göre sırala
    gl.bindVertexArray(kv); const W=c.clientWidth,H=c.clientHeight; const li=GZ.map((z,i)=>{ const v=M.uygula(V,z.p); return {i,z,v}; }); const o0=M.uygula(V,[0,0,0]); li.push({i:-1,v:o0}); const odZ=s.odak>=0?M.uygula(V,GZ[s.odak].p)[2]:0; li.sort((a,b)=>a.v[2]-b.v[2]);
    li.forEach(({i,z,v})=>{
      if(v[2]>-.05){ if(z){z.ek=null;z.et.style.visibility='hidden';} return; }
      if(i<0){ gl.useProgram(pS.p); gl.uniformMatrix4fv(pS.u.P,false,P); gl.uniform3f(pS.u.mr,v[0],v[1],v[2]); gl.uniform1f(pS.u.ya,1.15); gl.uniform1f(pS.u.ge,3.6); gl.uniform1f(pS.u.zm,zm); gl.uniform1f(pS.u.al,al); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); return; }
      const ho=(s.uz===i||s.odak===i&&s.mod!=='genel')?1:0; z.vur+=(ho-z.vur)*Math.min(1,dt*8); const R=z.r*(1+.1*z.vur*(s.mod==='genel'?1:0)); const kd=z.e.id==='cozulmemis'; const p=kd?pK:pG,u=p.u; gl.useProgram(p.p); gl.uniformMatrix4fv(u.P,false,P); gl.uniform3f(u.mr,v[0],v[1],v[2]); const od=s.mod!=='genel'; const eX=z.ek?z.ek[0]/W:1; const gh=!od||i===s.odak?1:(v[2]>odZ+.2||s.mod==='dalis')?0:mob()?.35:eX<.5?.1:.7; z.gor=(z.gor??1)+(gh-(z.gor??1))*Math.min(1,dt*4); gl.uniform1f(u.ya,kd?R*.62:R); gl.uniform1f(u.al,al*z.gor);
      const et2=z.eg; const ek=V3.nor([V[0]*Math.sin(et2)+V[8]*Math.cos(et2),V[1]*Math.sin(et2)+V[9]*Math.cos(et2),V[2]*Math.sin(et2)+V[10]*Math.cos(et2)]);
      if(kd){ gl.uniform1f(u.ge,4.6); const e2=V3.nor([V[8]+.25*V[0],V[9]+.2,V[10]]); gl.uniform3f(u.ek,e2[0],Math.max(.25,e2[1]),Math.min(.55,Math.max(.12,e2[2]))); gl.uniform1f(u.zm,zm); }
      else { const hk=HALKA[z.e.id]; gl.uniform1f(u.ge,hk?hk[1]+.1:1.75); const L=V3.nor([-z.p[0],-z.p[1],.5-z.p[2]]); const Lv=M.uygula(V,L,0); const ls=V3.nor([Lv[0],Lv[1],Lv[2]+.9]); gl.uniform3fv(u.isik,ls); const at=SZ.rgb(z.e.tema.koyu?z.e.tema.a1:SZ.uzayTema.a1).map((x,j)=>x*.75+[.3,.45,.7][j]*.35); gl.uniform3fv(u.atm,at); gl.uniform1f(u.vur,z.vur*.8);
        const d=z.don+zm*z.hiz*(az?0:1),cd=Math.cos(d),sd=Math.sin(d); // görünüm → gezegen dönüşü: eksen ek etrafında
        const ez=ek; let ex=V3.nor(V3.capraz([0,0,1],ez)); if(!isFinite(ex[0])) ex=[1,0,0]; const ey=V3.capraz(ez,ex); const X=[0,1,2].map(j=>ex[j]*cd+ey[j]*sd),Y=[0,1,2].map(j=>-ex[j]*sd+ey[j]*cd); gl.uniformMatrix3fv(u.D,false,[X[0],Y[0],ez[0],X[1],Y[1],ez[1],X[2],Y[2],ez[2]]);
        gl.uniform2f(u.hl,hk?hk[0]:0,hk?hk[1]:0); gl.uniform3fv(u.hr,SZ.rgb(hk?hk[2]:'#ffffff')); const kk=ek[2]<.06?[ek[0],ek[1],.06]:ek; gl.uniform3fv(u.ek,kk); gl.bindTexture(gl.TEXTURE_2D,doku[i]); gl.uniform1i(u.tx,0); }
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      const q=M.uygula(VP,z.p); const X=(q[0]/q[3]*.5+.5)*W,Y=(.5-q[1]/q[3]*.5)*H,pr=R/q[3]/tf*H/2; z.ek=[X,Y,pr,q[3]]; const gs=s.mod==='genel'; z.et.style.visibility=gs&&al>.6?'visible':'hidden'; z.eo=gs?SZ.sikis(1.75-q[3]/(kam.uz*1.12),.45,1):0; if(!gs) z.et.style.opacity=0; z.et.classList.toggle('ac',s.uz===i);
    });
    // gezegen adları: ekranın içinde kalır, yakındaki gezegen önceliklidir, çakışan ad kayar; yer yoksa söner
    if(s.mod==='genel'&&al>.6){ const dolu=[],ger=[],an=W+'x'+H+document.fonts.status,k2=az?1:1-Math.exp(-dt*9); if(s.an!==an){ s.an=an; const r=document.createRange(),t=c.getBoundingClientRect(); s.engel=[...document.querySelectorAll('.uz-metin h1,.uz-metin p,.uz-metin form,.uz-metin .dg,.uz-yol ol,.uz-yol ul')].flatMap(e=>{ r.selectNodeContents(e); return [...(/H1|P/.test(e.tagName)?r.getClientRects():[e.getBoundingClientRect()])]; }).filter(q=>q.width).map(q=>[q.left-t.left,q.top-t.top,q.right-t.left,q.bottom-t.top]); } const on=z=>z.et===document.activeElement||z.et.classList.contains('ac')?-1e3:z.ek[3];
      GZ.filter(z=>z.ek).sort((a,b)=>on(a)-on(b)).forEach(z=>{ if(z.an!==an){ z.an=an; z.ew=z.et.offsetWidth; z.eh=z.et.offsetHeight; } const [X,Y,pr]=z.ek,w=z.ew/2,b=z.eh,y0=Y+pr*1.06+3,ic=X>-pr&&X<W+pr,x=ic?SZ.sikis(X,w+4,Math.max(w+4,W-w-4)):X; const bos=(y,m)=>ic&&y>60&&!s.engel.some(e=>x+w>e[0]&&x-w<e[2]&&y+b>e[1]+3&&y<e[3])&&(y===y0||!GZ.some(g=>g!==z&&g.ek&&Math.hypot(g.ek[0]-x,g.ek[1]-y-b/2)-g.ek[2]<Math.hypot(X-x,Y-y-b/2)-pr))&&!dolu.some(d=>Math.abs(d[0]-x)<d[2]+w+m&&Math.abs(d[1]-y)<b+m); const ad=[0,b*.95,-b*.95,b*1.9,-(pr*2.12+b+6)]; let c=bos(y0,3)?0:z.ec!=null&&bos(y0+ad[z.ec],-1)?z.ec:ad.findIndex(d=>bos(y0+d,1)); const gor=c>=0; if(gor){ z.ec=c; dolu.push([x,y0+ad[c],w]); } else c=z.ec||0; z.ed=z.ed==null?ad[c]:z.ed+(ad[c]-z.ed)*k2; z.eg2=z.eg2==null?(gor?1:0):z.eg2+((gor?1:0)-z.eg2)*k2; /* yer değiştiren ad yolda bir komşuya değerse söner, yeni yerinde açılır */ const ya=y0+z.ed; if(ger.some(d=>Math.abs(d[0]-x)<d[2]+w-2&&Math.abs(d[1]-ya)<b-2)) z.eg2=0; else if(z.eg2>.15) ger.push([x,ya,w]); z.et.style.transform=`translate(-50%,0) translate(${x}px,${ya}px)`; z.et.style.opacity=z.eo*z.eg2; z.et.style.pointerEvents=gor?'':'none'; }); }
    if(!bas&&s.mod==='genel'&&!('ontouchstart' in window&&mob())){ const i=isabet((fare[0]+1)/2*innerWidth,(fare[1]+1)/2*innerHeight); if(!document.querySelector('.gz-et:hover')) s.uz=i; kp.style.cursor=i>=0?'pointer':'grab'; }
  });
  function kapat(){ dur(); ro.disconnect(); kp.removeEventListener('pointerdown',asagi); removeEventListener('pointermove',hareket); removeEventListener('pointerup',yukari); kp.removeEventListener('wheel',teker); removeEventListener('keydown',tus); const x=gl.getExtension('WEBGL_lose_context'); x&&x.loseContext(); D=null; }
  return s;
}
})();
