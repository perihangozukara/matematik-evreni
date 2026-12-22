/* 3B sahne: WebGL2 ile yazılmış küçük motor. z ekseni yukarı. */
(function(){
'use strict';
const h=SZ.h;
const M=SZ.mat={
  carp(a,b){ const r=new Float32Array(16); for(let i=0;i<4;i++)for(let j=0;j<4;j++){ let s=0; for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k]; r[i*4+j]=s; } return r; },
  bir(){ return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]); },
  pers(f,o,n,u){ const k=1/Math.tan(f/2),d=1/(n-u); return new Float32Array([k/o,0,0,0,0,k,0,0,0,0,(u+n)*d,-1,0,0,2*u*n*d,0]); },
  bak(g,m,y){ const z=nor(cik(g,m)),x=nor(capraz(y,z)),q=capraz(z,x); return new Float32Array([x[0],q[0],z[0],0,x[1],q[1],z[1],0,x[2],q[2],z[2],0,-nokta(x,g),-nokta(q,g),-nokta(z,g),1]); },
  otele(x,y,z){ const m=M.bir(); m[12]=x;m[13]=y;m[14]=z; return m; },
  olcek(x,y,z){ const m=M.bir(); m[0]=x;m[5]=y??x;m[10]=z??x; return m; },
  don(e,a){ const [x,y,z]=nor(e),c=Math.cos(a),s=Math.sin(a),t=1-c; return new Float32Array([t*x*x+c,t*x*y+s*z,t*x*z-s*y,0,t*x*y-s*z,t*y*y+c,t*y*z+s*x,0,t*x*z+s*y,t*y*z-s*x,t*z*z+c,0,0,0,0,1]); },
  uc3(a){ return new Float32Array([a[0][0],a[1][0],a[2][0],0,a[0][1],a[1][1],a[2][1],0,a[0][2],a[1][2],a[2][2],0,0,0,0,1]); }, // satır düzeninde 3×3
  uygula(m,p,w=1){ return [0,1,2,3].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]*w); }
};
const cik=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],nokta=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],capraz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nor=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l];};
SZ.v3={cik,nokta,capraz,nor};
let zem=[0,0,0]; // yarı saydam renkler sahnenin zeminiyle karıştırılır
const rgb=SZ.rgb=c=>{ if(Array.isArray(c)) return c; if(c[0]==='r'){ const q=c.match(/[\d.]+/g).map(Number),a=q[3]??1; return [0,1,2].map(i=>q[i]/255*a+zem[i]*(1-a)); } const n=parseInt(c.slice(1),16); return [(n>>16)/255,(n>>8&255)/255,(n&255)/255]; };
SZ.rampa=(l,t)=>{ t=SZ.sikis(t,0,1)*(l.length-1); const i=Math.min(l.length-2,Math.floor(t)),k=t-i,a=rgb(l[i]),b=rgb(l[i+1]); return [0,1,2].map(j=>a[j]+(b[j]-a[j])*k); };

SZ.program=function(gl,vs,fs){ const p=gl.createProgram(); [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{ const k=gl.createShader(t); gl.shaderSource(k,'#version 300 es\nprecision highp float;\n'+s); gl.compileShader(k); if(!gl.getShaderParameter(k,gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(k)); gl.attachShader(p,k); }); gl.linkProgram(p); if(!gl.getProgramParameter(p,gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p)); const u={}; const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS); for(let i=0;i<n;i++){ const a=gl.getActiveUniform(p,i).name.replace('[0]',''); u[a]=gl.getUniformLocation(p,a); } return {p,u}; };

const VS=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 c;layout(location=3)in vec2 uv;
uniform mat4 V,P,Mo;out vec3 vn,vc,vp;out vec2 vu;void main(){vec4 w=Mo*vec4(p,1.);vp=(V*w).xyz;vn=mat3(V)*mat3(Mo)*n;vc=c;vu=uv;gl_Position=P*V*w;}`;
const FS=`in vec3 vn,vc,vp;in vec2 vu;uniform float al,duz,iz;uniform vec3 izr;out vec4 o;
void main(){vec3 N=normalize(vn);vec3 E=normalize(-vp);if(dot(N,E)<0.)N=-N;vec3 L=normalize(vec3(.35,.75,.6)),L2=normalize(vec3(-.7,-.1,.4));
float d=max(dot(N,L),0.),d2=max(dot(N,L2),0.);vec3 H=normalize(L+E);float sp=pow(max(dot(N,H),0.),48.)*.35;float r=pow(1.-max(dot(N,E),0.),3.);
vec3 k=vc*(.42+.62*d+.18*d2)+sp+vc*r*.35;k=mix(k,vc,duz);
if(iz>0.){vec2 g=abs(fract(vu*iz-.5)-.5)/fwidth(vu*iz);float l=1.-min(min(g.x,g.y),1.);k=mix(k,izr,l*.42);}
o=vec4(k*al,al);}`;

SZ.uc=function(ust,o,T,kapat){
  zem=rgb(T.zemin);
  const kap=h('div.uc-kap'),c=h('canvas'),et=h('div.uc-etiket'); kap.append(c,et); ust.append(kap);
  const gl=c.getContext('webgl2',{antialias:true,alpha:true,premultipliedAlpha:true});
  const s={gl,orgu:[],yazilar:[],aci:(o.aci||[.8,.45]).slice(),uzak:o.uzak||7,hedef:o.hedef||[0,0,0],don:o.don!==false&&!SZ.azHareket(),t:0,yenile(){kirli=true;}};
  let kirli=true,w=0,b=0,gor=true;
  if(!gl){ kap.append(h('p.uyari','Bu cihazda 3B görüntü (WebGL) açılamadı.')); s.yuzey=s.tup=s.kure=s.ok=s.cokyuzlu=s.yazi=s.eksen=()=>({}); return s; }
  const pr=SZ.program(gl,VS,FS);
  const boy=()=>{ const g=ust.clientWidth||600; const y=o.dolu?ust.clientHeight:Math.round(Math.min(g/(o.oran||16/10),innerHeight*.72)),d=Math.min(2,devicePixelRatio||1); if(g===w&&y===b) return; w=g;b=y;c.width=w*d;c.height=b*d;c.style.width=kap.style.width=w+'px';c.style.height=kap.style.height=b+'px';kirli=true; };
  const ro=new ResizeObserver(boy); ro.observe(ust); boy();
  const io=new IntersectionObserver(e=>{gor=e[0].isIntersecting;kirli=true;}); io.observe(c);
  // geometri
  const yeni=(p,n,r,u,ix,oz={})=>{ const m={m:oz.m||M.bir(),saydam:oz.saydam??1,duz:oz.duz?1:0,izgara:oz.izgara||0,izrenk:rgb(oz.izrenk||T.zemin),gizli:false,n:ix.length}; m.vao=gl.createVertexArray(); m.b=[0,1,2,3,4].map(()=>gl.createBuffer());
    m.yukle=(p,n,r,u,ix)=>{ gl.bindVertexArray(m.vao); [[p,3],[n,3],[r,3],[u,2]].forEach(([d,k],i)=>{ gl.bindBuffer(gl.ARRAY_BUFFER,m.b[i]); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,k,gl.FLOAT,false,0,0); }); if(ix){ gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.b[4]); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(ix),gl.DYNAMIC_DRAW); m.n=ix.length; } gl.bindVertexArray(null); kirli=true; };
    m.yukle(p,n,r,u,ix); s.orgu.push(m); m.sil=()=>{ s.orgu.splice(s.orgu.indexOf(m),1); m.b.forEach(x=>gl.deleteBuffer(x)); gl.deleteVertexArray(m.vao); kirli=true; }; return m; };
  s.yuzey=(q)=>{ const nu=q.nu||48,nv=q.nv||48; const hes=()=>{ const P=[],Nn=[],C=[],U=[],I=[]; const [a,b2]=q.u,[c2,d]=q.v; const gr=[]; for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){ const u=a+(b2-a)*i/nu,v=c2+(d-c2)*j/nv; const k=q.f(u,v); gr.push(k); P.push(...k); U.push(i/nu,j/nv); const r=rgb(typeof q.renk==='function'?q.renk(k[0],k[1],k[2],u,v):(q.renk||T.a1)); C.push(...r); }
      const ix=(i,j)=>i*(nv+1)+j; for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){ let du=cik(gr[ix(Math.min(nu,i+1),j)],gr[ix(Math.max(0,i-1),j)]),dv=cik(gr[ix(i,Math.min(nv,j+1))],gr[ix(i,Math.max(0,j-1))]); if(Math.hypot(...du)<1e-6){const jj=j<nv?j:j-1; const ii=i?i-1:i+1; du=[1,0,0]; const m2=gr[ix(ii,j)]; const nn=nor(cik(gr[ix(i,j)],m2)); Nn.push(...nn); continue;} if(Math.hypot(...dv)<1e-6){ const jj=j?j-1:j+1; Nn.push(...nor(cik(gr[ix(i,j)],gr[ix(i,jj)]))); continue; } Nn.push(...nor(capraz(du,dv))); }
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){ const A=ix(i,j),B=ix(i+1,j),D=ix(i,j+1),E=ix(i+1,j+1); if([A,B,D,E].some(k=>!isFinite(gr[k][2]))) continue; I.push(A,B,D,B,E,D); } return [P,Nn,C,U,I]; };
    const m=yeni(...hes(),q); m.guncelle=y=>{ Object.assign(q,y||{}); m.yukle(...hes()); }; return m; };
  s.yuzeyZ=(f,x,y,q={})=>s.yuzey({f:(u,v)=>[u,v,f(u,v)],u:x,v:y,nu:q.n||60,nv:q.n||60,izgara:q.izgara??12,...q});
  const tupVeri=(n,r,renk,kap2)=>{ const P=[],Nn=[],C=[],U=[],I=[],k=10,L=n.length; let up=[0,0,1]; const rf=typeof r==='function'?r:()=>r; for(let i=0;i<L;i++){ const a=n[kap2?(i-1+L)%L:Math.max(0,i-1)],z=n[kap2?(i+1)%L:Math.min(L-1,i+1)]; const t=nor(cik(z,a)); let q=capraz(t,up); if(Math.hypot(...q)<.05) q=capraz(t,Math.abs(t[0])<.9?[1,0,0]:[0,1,0]); q=nor(q); const w2=capraz(q,t); up=w2; const cc=rgb(typeof renk==='function'?renk(i/(L-1),n[i]):renk); for(let j=0;j<=k;j++){ const e=j/k*Math.PI*2,x=Math.cos(e),y=Math.sin(e); const m=[0,1,2].map(l=>q[l]*x+w2[l]*y); Nn.push(...m); P.push(...[0,1,2].map(l=>n[i][l]+m[l]*rf(i/(L-1)))); C.push(...cc); U.push(i/L,j/k); } } const son=kap2?L:L-1; for(let i=0;i<son;i++)for(let j=0;j<k;j++){ const A=i*(k+1)+j,B=((i+1)%L)*(k+1)+j; I.push(A,B,A+1,B,B+1,A+1); } return [P,Nn,C,U,I]; };
  s.tup=(n,r,renk,q={})=>{ const m=yeni(...tupVeri(n,r,renk,q.kapali),q); m.guncelle=(n2,r2)=>m.yukle(...tupVeri(n2,r2||r,renk,q.kapali)); return m; };
  s.kure=(mz,r,renk,q={})=>{ const m=s.yuzey({f:(u,v)=>[r*Math.sin(v)*Math.cos(u),r*Math.sin(v)*Math.sin(u),r*Math.cos(v)],u:[0,2*Math.PI],v:[0,Math.PI],nu:q.nu||28,nv:q.nv||18,renk,...q}); m.m=M.otele(...mz); m.tasi=p=>{m.m=M.otele(...p);kirli=true;}; return m; };
  s.okGeo=(a,z,r)=>{ const d=cik(z,a),L=Math.hypot(...d)||1e-6,t=nor(d),bas=Math.min(L*.4,r*7); const k=a.map((v,i)=>v+t[i]*(L-bas)); return [[a,a.map((v,i)=>v+t[i]*(L-bas)*.5),k,k.map((v,i)=>v+t[i]*1e-3),z],u=>u<.6?r:u<.9?(u<.7?r*2.8:r*2.8):0.001]; };
  s.ok=(a,z,renk,r=.035,q={})=>{ const gg=(a,z)=>{ const d=cik(z,a),L=Math.hypot(...d)||1e-6,t=nor(d),bas=Math.min(L*.4,r*8),k=a.map((v,i)=>v+t[i]*(L-bas)); return [[a,k,k.map((v,i)=>v+t[i]*1e-4),z],u=>u<.4?r:u<.8?r*2.8:1e-4]; }; const g0=gg(a,z); const m=yeni(...tupVeri(g0[0],g0[1],renk),q); m.guncelle=(a,z)=>{ const g1=gg(a,z); m.yukle(...tupVeri(g1[0],g1[1],renk)); }; return m; };
  s.cokyuzlu=(v,yuz,renk,q={})=>{ const P=[],Nn=[],C=[],U=[],I=[]; yuz.forEach((f,fi)=>{ let n=nor(capraz(cik(v[f[1]],v[f[0]]),cik(v[f[2]],v[f[0]]))); const mr=f.reduce((s,i)=>s.map((x,k)=>x+v[i][k]/f.length),[0,0,0]); if(!q.icbukey&&nokta(n,mr)<0) n=n.map(x=>-x); const k=P.length/3; const r=rgb(typeof renk==='function'?renk(fi):renk); f.forEach(i=>{P.push(...v[i]);Nn.push(...n);C.push(...r);U.push(0,0);}); for(let i=1;i<f.length-1;i++) I.push(k,k+i,k+i+1); }); return yeni(P,Nn,C,U,I,q); };
  s.yazi=(m,p,q={})=>{ const e=h('span',{m,stil:{color:q.renk||T.murekkep,fontSize:(q.boy||15)+'px'}}); et.append(e); const k={p,e,sil(){e.remove();s.yazilar.splice(s.yazilar.indexOf(k),1);}}; s.yazilar.push(k); return k; };
  s.eksen=(L=3,ad=['x','y','z'],r=.012)=>{ [[1,0,0],[0,1,0],[0,0,1]].forEach((e,i)=>{ s.ok(e.map(v=>-v*L),e.map(v=>v*L),T.eksen,r,{duz:1}); s.yazi('$'+ad[i]+'$',e.map(v=>v*(L+.25)),{renk:T.soluk}); }); };
  // denetim
  let bas=null; const el=new Map(); let ara=0; c.style.touchAction='pan-y'; c.style.cursor='grab';
  c.addEventListener('pointerdown',e=>{ el.set(e.pointerId,[e.clientX,e.clientY]); bas=[e.clientX,e.clientY]; s.don=false; c.setPointerCapture(e.pointerId); c.style.cursor='grabbing'; ara=0; });
  c.addEventListener('pointermove',e=>{ if(!el.has(e.pointerId)) return; el.set(e.pointerId,[e.clientX,e.clientY]); if(el.size===2){ const [p,q]=[...el.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]); if(ara) s.uzak=SZ.sikis(s.uzak*ara/d,(o.uzak||7)*.3,(o.uzak||7)*2.5); ara=d; kirli=true; return; } s.aci[0]-=(e.clientX-bas[0])*.008; s.aci[1]=SZ.sikis(s.aci[1]+(e.clientY-bas[1])*.008,-1.5,1.5); bas=[e.clientX,e.clientY]; kirli=true; });
  const bir=e=>{ el.delete(e.pointerId); c.style.cursor='grab'; ara=0; }; c.addEventListener('pointerup',bir); c.addEventListener('pointercancel',bir);
  s.yakin=k=>{ s.uzak=SZ.sikis(s.uzak*k,(o.uzak||7)*.3,(o.uzak||7)*2.5); kirli=true; };
  const dug=h('div.uc-dugme',h('button',{type:'button','aria-label':'Yakınlaş',onclick:()=>s.yakin(.8)},'+'),h('button',{type:'button','aria-label':'Uzaklaş',onclick:()=>s.yakin(1.25)},'−')); if(!o.sade) kap.append(dug);
  const dur=SZ.tik((t,dt)=>{ if(!gor||!w) return; s.t+=dt; if(s.don){ s.aci[0]+=dt*.18; kirli=true; } if(o.canli) kirli=true; if(!kirli) return; kirli=false; o.ciz&&o.ciz(s,s.t,dt);
    const [a,f]=s.aci,H=s.hedef,g=[H[0]+s.uzak*Math.cos(f)*Math.cos(a),H[1]+s.uzak*Math.cos(f)*Math.sin(a),H[2]+s.uzak*Math.sin(f)]; const Vv=M.bak(g,H,[0,0,1]),Pp=M.pers(.75,w/b,.05,200); const u=pr.u;
    gl.viewport(0,0,c.width,c.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT); gl.useProgram(pr.p); gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA); gl.uniformMatrix4fv(u.V,false,Vv); gl.uniformMatrix4fv(u.P,false,Pp);
    const cz=m=>{ gl.uniformMatrix4fv(u.Mo,false,m.m); gl.uniform1f(u.al,m.saydam); gl.uniform1f(u.duz,m.duz); gl.uniform1f(u.iz,m.izgara); gl.uniform3fv(u.izr,m.izrenk); gl.bindVertexArray(m.vao); gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0); };
    s.orgu.forEach(m=>{ if(!m.gizli&&m.saydam>=1) cz(m); }); gl.depthMask(false); s.orgu.forEach(m=>{ if(!m.gizli&&m.saydam<1&&m.saydam>0) cz(m); }); gl.depthMask(true); gl.bindVertexArray(null);
    const VP=M.carp(Pp,Vv); s.yazilar.forEach(k=>{ const q=M.uygula(VP,k.p); const on=q[3]>0; k.e.style.display=on&&!k.gizli?'':'none'; if(on) k.e.style.transform=`translate(-50%,-50%) translate(${((q[0]/q[3])*.5+.5)*w}px,${(.5-(q[1]/q[3])*.5)*b}px)`; });
  });
  s.kapat=()=>{ dur(); ro.disconnect(); io.disconnect(); const x=gl.getExtension('WEBGL_lose_context'); x&&x.loseContext(); }; kapat&&kapat(s.kapat);
  return s;
};

/* Tam ekran gölgelendirici (Mandelbrot, kara delik, ortamlar için) */
SZ.golge=function(ust,fs,o={},kapat){
  const c=h('canvas'); ust.append(c); const gl=c.getContext('webgl2',{antialias:false,alpha:false}); if(!gl){ ust.append(h('p.uyari','Bu cihazda WebGL açılamadı.')); return {c,u:{},yenile(){}}; }
  const pr=SZ.program(gl,'layout(location=0)in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}','uniform vec2 boy;uniform float zaman;out vec4 o;\n'+fs);
  const bf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const s={c,gl,pr,u:{},w:0,h:0,t:0,kirli:true,gor:true,yenile(){s.kirli=true;}}; const kal=o.kalite||1;
  const boy=()=>{ const w=ust.clientWidth||300,y=o.dolu?(ust.clientHeight||300):Math.round(Math.min(w/(o.oran||16/10),innerHeight*.72)),d=Math.min(o.dprMax||1.5,devicePixelRatio||1)*kal; if(s.w===w&&s.h===y) return; s.w=w;s.h=y;c.width=Math.round(w*d);c.height=Math.round(y*d);c.style.width=w+'px';c.style.height=y+'px';s.kirli=true; };
  const ro=new ResizeObserver(boy);ro.observe(ust);boy(); const io=new IntersectionObserver(e=>{s.gor=e[0].isIntersecting;s.kirli=true;});io.observe(c);
  const dur=SZ.tik((t,dt)=>{ if(!s.gor||!(o.canli||s.kirli)) return; s.kirli=false; s.t+=dt; o.once&&o.once(s,dt); gl.viewport(0,0,c.width,c.height); gl.useProgram(pr.p); gl.uniform2f(pr.u.boy,c.width,c.height); gl.uniform1f(pr.u.zaman,s.t); for(const k in s.u){ const v=s.u[k],l=pr.u[k]; if(l==null) continue; typeof v==='number'?gl.uniform1f(l,v):v.length===2?gl.uniform2fv(l,v):v.length===3?gl.uniform3fv(l,v):gl.uniform4fv(l,v); } gl.drawArrays(gl.TRIANGLES,0,3); });
  s.kapat=()=>{dur();ro.disconnect();io.disconnect();const x=gl.getExtension('WEBGL_lose_context');x&&x.loseContext();}; kapat&&kapat(s.kapat); return s;
};
})();
