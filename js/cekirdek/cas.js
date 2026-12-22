/* Küçük cebir motoru: ayrıştırma, sadeleştirme, açma, türev, integral, denklem. Kesirler tam (BigInt) tutulur. */
(function(){
'use strict';
const B=BigInt, bab=a=>a<0n?-a:a, geb=(a,b)=>{a=bab(a);b=bab(b);while(b)[a,b]=[b,a%b];return a||1n;};
const N=(p,q=1n)=>{ p=B(p);q=B(q); if(q<0n){p=-p;q=-q;} const g=geb(p,q); return {t:'n',p:p/g,q:q/g}; };
const V=n=>({t:'v',n}), K=n=>({t:'k',n}), F=(n,a,b)=>b?{t:'f',n,a,b}:{t:'f',n,a};
const S0=N(0),S1=N(1),SE=N(-1),YR=N(1,2),PI=K('pi'),E=K('e');
const top=(...a)=>sade({t:'+',a}), car=(...a)=>sade({t:'*',a}), us=(b,e)=>sade({t:'^',b,e});
const cik=(a,b)=>top(a,car(SE,b)), bol=(a,b)=>car(a,us(b,SE));
const nT=(a,b)=>N(a.p*b.q+b.p*a.q,a.q*b.q), nC=(a,b)=>N(a.p*b.p,a.q*b.q);
const isN=a=>a.t==='n', esit=(a,v)=>isN(a)&&a.q===1n&&a.p===B(v), sN=a=>Number(a.p)/Number(a.q), tam=a=>isN(a)&&a.q===1n;
const ondan=s=>{ const [i,d='']=String(s).split('.'); return N(B((i||'0')+d),10n**B(d.length)); };

/* ---- ayrıştırıcı ---- */
const FNS=['arcsin','arccos','arctan','sinh','cosh','tanh','sin','cos','tan','cot','sec','csc','ln','log','exp','sqrt','cbrt','abs'];
const TR={'karekök':'sqrt','kök':'sqrt','küpkök':'cbrt','mutlak':'abs','tg':'tan','ctg':'cot','asin':'arcsin','acos':'arccos','atan':'arctan'};
function ayristir(src){
  let s=String(src).replace(/[−–]/g,'-').replace(/[×·∙]/g,'*').replace(/[÷]/g,'/').replace(/π/g,'pi').replace(/√/g,'sqrt').replace(/∛/g,'cbrt')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>'^('+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')+')').replace(/½/g,'(1/2)').replace(/\*\*/g,'^');
  let i=0; const n=s.length;
  const hata=m=>{ throw new Error(m||'İfadeyi okuyamadım'); };
  const bos=()=>{ while(i<n&&/\s/.test(s[i])) i++; };
  const bak=()=>{ bos(); return s[i]; };
  const isim=()=>{ bos(); const r=s.slice(i).toLowerCase(); for(const k in TR) if(r.startsWith(k)) return [k.length,TR[k]]; for(const f of FNS) if(r.startsWith(f)) return [f.length,f]; if(r.startsWith('pi')) return [2,'pi']; return null; };
  function ifade(){ let a=terim(); for(;;){ const c=bak(); if(c==='+'){i++;a=top(a,terim());} else if(c==='-'){i++;a=cik(a,terim());} else return a; } }
  function basi(c){ return c!=null && (/[0-9.(a-zA-ZçğıöşüπÇĞİÖŞÜ]/.test(c)); }
  function terim(){ let a=isaret(); for(;;){ const c=bak(); if(c==='*'){i++;a=car(a,isaret());} else if(c==='/'||c===':'){i++;a=bol(a,isaret());} else if(basi(c)) a=car(a,kuvvet()); else return a; } }
  function isaret(){ const c=bak(); if(c==='-'){i++;return car(SE,isaret());} if(c==='+'){i++;return isaret();} return kuvvet(); }
  function kuvvet(){ let a=atom(); for(;;){ const c=bak(); if(c==='!'){ i++; if(!tam(a)||a.p<0n||a.p>400n) hata('Faktöriyel yalnız doğal sayılar içindir'); let r=1n; for(let k=2n;k<=a.p;k++) r*=k; a=N(r); } else if(c==='°'){ i++; a=car(a,PI,N(1,180)); } else break; } if(bak()==='^'){ i++; return us(a,isaret()); } return a; }
  function atom(){
    const c=bak(); if(c==null) hata('İfade eksik kaldı');
    if(c==='('||c==='['){ i++; const a=ifade(); const k=bak(); if(k!==')'&&k!==']') hata('Parantez kapanmamış'); i++; return a; }
    if(c==='|'){ i++; const a=ifade(); if(bak()!=='|') hata('Mutlak değer kapanmamış'); i++; return sade(F('abs',a)); }
    if(/[0-9.]/.test(c)){ let r=''; while(i<n&&(/[0-9.]/.test(s[i])||(s[i]===','&&/[0-9]/.test(s[i+1]||'')&&!r.includes('.')))) r+=s[i]===','?'.':s[i], i++; if((r.match(/\./g)||[]).length>1) hata(); return ondan(r); }
    const f=isim();
    if(f){ i+=f[0]; const ad=f[1]; if(ad==='pi') return PI;
      let taban=null, ust=null;
      if(ad==='log'){ if(s[i]==='_'){ i++; taban=atom(); } else if(/[0-9]/.test(s[i]||'')){ let r=''; const sk=i; while(/[0-9]/.test(s[i]||'')) r+=s[i++]; if(bak()==='(') taban=N(B(r)); else i=sk; } }
      if(bak()==='^'){ i++; ust=isaret2(); }
      let a; const k=bak(); if(k==='('||k==='['||k==='|') a=atom(); else if(k==='-') a=isaret(); else { a=kuvvet(); while(basi(bak())&&!(isim()&&isim()[1]!=='pi')) a=car(a,kuvvet()); }
      let r = ad==='sqrt'?us(a,YR): ad==='cbrt'?us(a,N(1,3)): ad==='exp'?us(E,a): sade(ad==='log'?F('log',a,taban||N(10)):F(ad,a));
      return ust?us(r,ust):r; }
    if(/[a-zA-Z]/.test(c)){ i++; return c==='e'?E:V(c); }
    hata('Tanımadığım işaret: '+c);
  }
  function isaret2(){ const c=bak(); if(c==='-'){i++;return car(SE,isaret2());} return atom(); }
  const a=ifade(); if(bak()!=null) hata('Şurada takıldım: “'+s.slice(i)+'”'); return a;
}

/* ---- anahtar ve sıralama ---- */
function an(a){ if(a._k) return a._k; let k;
  switch(a.t){ case'n':k=a.p+(a.q===1n?'':'/'+a.q);break; case'v':k=a.n;break; case'k':k='#'+a.n;break; case'^':k='('+an(a.b)+')^('+an(a.e)+')';break; case'f':k=a.n+'['+an(a.a)+(a.b?';'+an(a.b):'')+']';break; default:k='('+a.a.map(an).join(a.t)+')'; }
  return a._k=k; }
const derece=(a,x)=>{ switch(a.t){ case'v':return !x||a.n===x?1:0; case'^':return isN(a.e)?derece(a.b,x)*sN(a.e):(iceren(a,x)?50:0); case'*':return a.a.reduce((s,k)=>s+derece(k,x),0); case'+':return Math.max(...a.a.map(k=>derece(k,x))); case'f':return .5; default:return 0; } };
const iceren=(a,x)=>{ switch(a.t){ case'v':return !x||a.n===x; case'^':return iceren(a.b,x)||iceren(a.e,x); case'f':return iceren(a.a,x)||!!(a.b&&iceren(a.b,x)); case'+':case'*':return a.a.some(k=>iceren(k,x)); default:return false; } };
const degiskenler=(a,k=new Set())=>{ if(a.t==='v')k.add(a.n); if(a.a) [].concat(a.a).forEach(b=>degiskenler(b,k)); if(a.b) degiskenler(a.b,k); if(a.e) degiskenler(a.e,k); return k; };

/* ---- sadeleştirme ---- */
const SINT={0:S0,30:YR}; // özel açılar aşağıda
function ozelSin(d){ d=((d%360)+360)%360; const e=d>180?-1:1; if(d>180)d-=180; if(d>90)d=180-d;
  const v=d===0?S0:d===30?YR:d===45?car(YR,us(N(2),YR)):d===60?car(YR,us(N(3),YR)):d===90?S1:null; return v&&(e<0?car(SE,v):v); }
function aciDerece(a){ if(esit(a,0)) return 0; if(a.t==='k'&&a.n==='pi') return 180; if(a.t==='*'&&a.a.length===2&&isN(a.a[0])&&a.a[1].t==='k'&&a.a[1].n==='pi'){ const d=sN(a.a[0])*180; return Math.abs(d-Math.round(d))<1e-9?Math.round(d):null; } return null; }
function sade(a){
  if(a._s) return a; let r=sade0(a); r._s=1; return r; }
function sade0(a){
  switch(a.t){
  case'+':{ let c=S0; const g=new Map();
    const ek=b=>{ b=sade(b); if(b.t==='+') return b.a.forEach(ek); if(isN(b)){c=nT(c,b);return;} let k=S1,r=b; if(b.t==='*'&&isN(b.a[0])){ k=b.a[0]; r=b.a.length===2?b.a[1]:{t:'*',a:b.a.slice(1),_s:1}; } const q=an(r),e=g.get(q); e?e[0]=nT(e[0],k):g.set(q,[k,r]); };
    a.a.forEach(ek);
    let l=[...g.values()].filter(e=>e[0].p!==0n).sort((p,q)=>derece(q[1])-derece(p[1])||(an(p[1])<an(q[1])?-1:1)).map(([k,r])=>esit(k,1)?r:sade({t:'*',a:[k,r]}));
    if(c.p!==0n||!l.length) l.push(c); return l.length===1?l[0]:{t:'+',a:l}; }
  case'*':{ let c=S1; const g=new Map();
    const ek=b=>{ b=sade(b); if(b.t==='*') return b.a.forEach(ek); if(isN(b)){c=nC(c,b);return;} const [t,e]=b.t==='^'?[b.b,b.e]:[b,S1]; const q=an(t),v=g.get(q); v?v[1]=top(v[1],e):g.set(q,[t,e]); };
    a.a.forEach(ek); if(c.p===0n) return S0;
    let l=[]; for(const [t,e] of g.values()){ if(esit(e,0)) continue; const p=esit(e,1)?t:sade({t:'^',b:t,e}); if(isN(p)) c=nC(c,p); else if(p.t==='*') p.a.forEach(k=>isN(k)?c=nC(c,k):l.push(k)); else l.push(p); }
    if(c.p===0n) return S0;
    // √a·√b birleştir
    const kk=l.filter(k=>k.t==='^'&&isN(k.b)&&isN(k.e)&&k.e.q===2n); if(kk.length>1){ const ay=kk.reduce((x,k)=>nC(x,k.e.p===1n?k.b:N(k.b.q,k.b.p)),S1); l=l.filter(k=>!kk.includes(k)); const p=sade({t:'^',b:ay,e:YR}); return sade({t:'*',a:[c,p,...l]}); }
    if(l.length===1&&l[0].t==='+'&&!esit(c,1)) return sade({t:'+',a:l[0].a.map(k=>({t:'*',a:[c,k]}))});
    l.sort((p,q)=>rank(p)-rank(q)||(an(p)<an(q)?-1:1));
    if(!l.length) return c; if(esit(c,1)) return l.length===1?l[0]:{t:'*',a:l}; return {t:'*',a:[c,...l]}; }
  case'^':{ const b=sade(a.b),e=sade(a.e); if(esit(e,0)) return S1; if(esit(e,1)) return b; if(esit(b,1)) return S1; if(esit(b,0)&&isN(e)&&e.p>0n) return S0;
    if(esit(b,0)&&isN(e)&&e.p<0n) throw new Error('Sıfıra bölme tanımsızdır');
    if(isN(b)&&isN(e)){
      if(e.q===1n){ if(bab(e.p)>4000n) return {t:'^',b,e}; const m=bab(e.p); return e.p>0n?N(b.p**m,b.q**m):N(b.q**m,b.p**m); }
      if(b.p<0n){ if(e.q%2n===1n) return car(e.p%2n===0n?S1:SE,us(N(-b.p,b.q),e)); if(e.q===2n&&e.p===1n) return car(K('i'),us(N(-b.p,b.q),e)); return {t:'^',b,e}; }
      if(e.q===2n||e.q===3n){ // kökten çıkar
        const k=Number(e.q), tp=e.p<0n; let [p,q]=tp?[b.q,b.p]:[b.p,b.q]; const m=bab(e.p); let ic=p**m*(q**m)**B(k-1), dis=1n; const pay=q**m;
        if(ic<10n**15n){ for(let f=2n;f**B(k)<=ic;f++) while(ic%(f**B(k))===0n){ ic/=f**B(k); dis*=f; } }
        const c=N(dis,pay); if(ic===1n) return c; const r={t:'^',b:N(ic),e:N(1,k),_s:1}; return esit(c,1)?r:{t:'*',a:[c,r]}; }
      return {t:'^',b,e}; }
    if(b.t==='^'&&(tam(e))) return us(b.b,car(b.e,e));
    if(b.t==='*'&&tam(e)) return car(...b.a.map(k=>us(k,e)));
    if(b.t==='*'&&isN(e)&&isN(b.a[0])&&b.a[0].p>0n) return car(us(b.a[0],e),us(b.a.length===2?b.a[1]:{t:'*',a:b.a.slice(1)},e));
    if(b.t==='^'&&isN(e)&&isN(b.e)&&!(b.e.q===1n&&b.e.p%2n===0n)) return us(b.b,car(b.e,e));
    if(b.t==='^'&&esit(b.e,2)&&isN(e)&&e.q===2n&&e.p===1n) return sade(F('abs',b.b));
    if(b.t==='k'&&b.n==='i'&&tam(e)) return [S1,b,SE,car(SE,b)][Number(((e.p%4n)+4n)%4n)];
    if(b.t==='k'&&b.n==='e'&&e.t==='f'&&e.n==='ln') return e.a;
    return {t:'^',b,e}; }
  case'f':{ const x=sade(a.a), nm=a.n;
    if(['sin','cos','tan','cot'].includes(nm)){ const d=aciDerece(x); if(d!=null){ const s=ozelSin(d),c=ozelSin(d+90); if(nm==='sin'&&s) return s; if(nm==='cos'&&c) return c; if(s&&c){ if(nm==='tan'){ if(esit(c,0)) throw new Error('Bu açıda tanjant tanımsızdır'); return bol(s,c);} if(nm==='cot'){ if(esit(s,0)) throw new Error('Bu açıda kotanjant tanımsızdır'); return bol(c,s);} } }
      const eksi=(isN(x)&&x.p<0n)||(x.t==='*'&&isN(x.a[0])&&x.a[0].p<0n); if(eksi){ const y=car(SE,x); return nm==='cos'?sade(F('cos',y)):car(SE,sade(F(nm,y))); } }
    if(nm==='ln'){ if(esit(x,1)) return S0; if(esit(x,0)) throw new Error('ln 0 tanımsızdır'); if(x.t==='k'&&x.n==='e') return S1; if(x.t==='^'&&x.b.t==='k'&&x.b.n==='e') return x.e; }
    if(nm==='log'){ const b=sade(a.b); if(isN(x)&&isN(b)&&x.p>0n){ const v=Math.log(sN(x))/Math.log(sN(b)); for(const q of [1,2,3,4,6]){ const p=Math.round(v*q); if(Math.abs(v*q-p)<1e-10&&an(us(b,N(p,q)))===an(x)) return N(p,q); } } return {t:'f',n:'log',a:x,b}; }
    if(nm==='abs'){ if(isN(x)) return N(bab(x.p),x.q); }
    if((nm==='arcsin'||nm==='arctan')&&esit(x,0)) return S0; if(nm==='arctan'&&esit(x,1)) return car(N(1,4),PI); if(nm==='arcsin'&&esit(x,1)) return car(YR,PI);
    return {t:'f',n:nm,a:x}; }
  default: return a; }
}
const rank=a=>a.t==='^'&&isN(a.b)?0:a.t==='k'?1:a.t==='^'&&a.b.t==='k'&&!iceren(a.e)?1:a.t==='v'?2:a.t==='^'&&a.b.t==='v'?2:a.t==='+'||(a.t==='^'&&a.b.t==='+')?3:4;

/* ---- açma ---- */
function ac(a){
  if(a.t==='+') return top(...a.a.map(ac));
  if(a.t==='*'){ let l=[[]]; let r=[S1]; for(const k of a.a){ const b=ac(k); const y=b.t==='+'?b.a:[b]; const z=[]; for(const p of r) for(const q of y) z.push(car(p,q)); const t=top(...z); r=t.t==='+'?t.a:[t]; } return top(...r); }
  if(a.t==='^'){ const b=ac(a.b); if(tam(a.e)&&a.e.p>1n&&a.e.p<=12n&&b.t==='+'){ let r=b; for(let i=1n;i<a.e.p;i++) r=ac({t:'*',a:[r,b]}); return r; } return us(b,ac(a.e)); }
  if(a.t==='f') return sade({...a,a:ac(a.a),_s:0,_k:0});
  return a; }
/* polinom katsayıları (x'e göre): {derece: düğüm} ya da null */
function polinom(a,x){ a=ac(a); const k={}; for(const t of (a.t==='+'?a.a:[a])){ let d=0,c=[]; for(const f of (t.t==='*'?t.a:[t])){ if(f.t==='v'&&f.n===x) d+=1; else if(f.t==='^'&&f.b.t==='v'&&f.b.n===x&&tam(f.e)&&f.e.p>0n) d+=Number(f.e.p); else if(iceren(f,x)) return null; else c.push(f); } k[d]=k[d]?top(k[d],car(...c,S1)):car(...c,S1); } for(const d in k) if(esit(k[d],0)) delete k[d]; return k; }
const polDer=k=>{ const d=Object.keys(k).map(Number); return d.length?Math.max(...d):0; };

/* ---- sayısal ---- */
function js(a){ switch(a.t){ case'n':return a.q===1n?`(${a.p})`:`(${a.p}/${a.q})`; case'v':return '$'+a.n; case'k':return a.n==='pi'?'Math.PI':a.n==='e'?'Math.E':'NaN'; case'+':return '('+a.a.map(js).join('+')+')'; case'*':return '('+a.a.map(js).join('*')+')';
  case'^':{ if(esit(a.e,2)) return `K(${js(a.b)})`; if(isN(a.e)&&a.e.q===2n&&a.e.p===1n) return `Math.sqrt(${js(a.b)})`; if(isN(a.e)&&a.e.q%2n===1n&&a.e.q>1n) return `Q(${js(a.b)},${a.e.p},${a.e.q})`; return `Math.pow(${js(a.b)},${js(a.e)})`; }
  case'f':{ const x=js(a.a); switch(a.n){ case'ln':return `Math.log(${x})`; case'log':return `(Math.log(${x})/Math.log(${js(a.b)}))`; case'cot':return `(1/Math.tan(${x}))`; case'sec':return `(1/Math.cos(${x}))`; case'csc':return `(1/Math.sin(${x}))`; case'arcsin':return `Math.asin(${x})`; case'arccos':return `Math.acos(${x})`; case'arctan':return `Math.atan(${x})`; default:return `Math.${a.n}(${x})`; } } } }
const Ky=x=>x*x, Qk=(b,p,q)=>{ const r=Math.pow(Math.abs(b),p/q); return b<0&&p%2?-r:r; };
function derle(a,...d){ d=d.length?d:['x']; const f=new Function('K','Q','return function('+d.map(k=>'$'+k).join(',')+'){ return '+js(a)+'; }')(Ky,Qk); return f; }
const deger=a=>derle(a)(NaN);

/* ---- TeX ---- */
function tx(a){ return tex(a); }
function par(a,duz){ const s=tex(a); return (a.t==='+'||(isN(a)&&(a.p<0n)))&&!duz?`\\left(${s}\\right)`:s; }
function tex(a){
  switch(a.t){
  case'n': return (a.p<0n?'-':'')+(a.q===1n?String(bab(a.p)):`\\frac{${bab(a.p)}}{${a.q}}`);
  case'v': return a.n; case'k': return a.n==='pi'?'\\pi':a.n;
  case'+': return (iceren(a)?a.a:[...a.a].sort((p,q)=>(isN(q)?1:0)-(isN(p)?1:0))).map((k,i)=>{ const s=tex(k); return i&&s[0]!=='-'?'+'+s:s; }).join('');
  case'*':{ let c=S1,l=a.a; if(isN(l[0])){c=l[0];l=l.slice(1);} const ust=[],alt=[]; l.forEach(k=>{ if(k.t==='^'&&isN(k.e)&&k.e.p<0n) alt.push(us(k.b,car(SE,k.e))); else if(k.t==='^'&&k.e.t==='*'&&isN(k.e.a[0])&&k.e.a[0].p<0n&&!(k.b.t==='k')) alt.push(us(k.b,car(SE,k.e))); else ust.push(k); });
    const e=c.p<0n?'-':'', cp=bab(c.p);
    const carp=(u,on)=>{ const p=u.map(k=>u.length===1&&!on&&k.t==='+'?tex(k):k.t==='+'?`\\left(${tex(k)}\\right)`:tex(k)); let s=on||''; p.forEach((q,i)=>{ if(s&&/[0-9]$/.test(s)&&/^[0-9]/.test(q)) s+='\\cdot '; else if(s) s+=/[a-z]$/i.test(s)?' ':''; s+=q; }); return s; };
    if(alt.length||(c.q!==1n&&(ust.length===0))) { const u=carp(ust,cp===1n&&ust.length?'':String(cp)), d=carp(alt,c.q===1n?'':String(c.q)); return e+`\\frac{${u||'1'}}{${d}}`; }
    if(c.q!==1n){ const kisa=ust.every(q=>q.t!=='+'&&q.t!=='f')&&(ust.length===1||!ust.some(q=>iceren(q))); return kisa? e+`\\frac{${carp(ust,cp===1n?'':String(cp))}}{${c.q}}` : e+`\\frac{${cp}}{${c.q}}`+carp(ust,' ').trim(); }
    return e+carp(ust,cp===1n?'':String(cp)); }
  case'^':{ if(isN(a.e)&&a.e.p<0n) return `\\frac{1}{${tex(us(a.b,car(SE,a.e)))}}`;
    if(isN(a.e)&&a.e.q>1n){ const ic=a.e.p===1n?tex(a.b):tex(us(a.b,N(a.e.p))); return a.e.q===2n?`\\sqrt{${ic}}`:`\\sqrt[${a.e.q}]{${ic}}`; }
    if(a.b.t==='f'&&a.b.n!=='abs'&&tam(a.e)) return tex(a.b).replace(/^(\\[a-z]+(_\{[^}]*\})?)/,`$1^{${a.e.p}}`);
    const bs=tex(a.b); return ((a.b.t==='v'||a.b.t==='k'||(isN(a.b)&&a.b.p>=0n&&a.b.q===1n))?bs:`\\left(${bs}\\right)`)+`^{${tex(a.e)}}`; }
  case'f':{ if(a.n==='abs') return `\\left|${tex(a.a)}\\right|`; const ad=a.n==='log'?(esit(a.b,10)?'\\log':`\\log_{${tex(a.b)}}`):'\\'+a.n; if(a.a.t==='f'&&a.a.n==='abs') return ad+tex(a.a); const basit=a.a.t==='v'||a.a.t==='k'||(a.a.t==='*'&&(!isN(a.a.a[0])||a.a.a[0].q===1n)&&a.a.a.every(k=>isN(k)||k.t==='v'||k.t==='k'))||(tam(a.a)&&a.a.p>0n); return basit?`${ad} ${tex(a.a)}`:`${ad}\\left(${tex(a.a)}\\right)`; } } }

/* ---- türev ---- */
const TF={ sin:u=>F('cos',u), cos:u=>car(SE,F('sin',u)), tan:u=>top(S1,us(F('tan',u),N(2))), cot:u=>car(SE,top(S1,us(F('cot',u),N(2)))), sec:u=>car(F('sec',u),F('tan',u)), csc:u=>car(SE,F('csc',u),F('cot',u)), ln:u=>us(u,SE), arcsin:u=>us(cik(S1,us(u,N(2))),N(-1,2)), arccos:u=>car(SE,us(cik(S1,us(u,N(2))),N(-1,2))), arctan:u=>us(top(S1,us(u,N(2))),SE), sinh:u=>F('cosh',u), cosh:u=>F('sinh',u), tanh:u=>cik(S1,us(F('tanh',u),N(2))), abs:u=>bol(u,F('abs',u)) };
function tur(a,x){ if(!iceren(a,x)) return S0;
  switch(a.t){ case'v':return S1; case'+':return top(...a.a.map(k=>tur(k,x)));
  case'*': return top(...a.a.map((k,i)=>car(tur(k,x),...a.a.filter((_,j)=>j!==i))));
  case'^':{ if(!iceren(a.e,x)) return car(a.e,us(a.b,cik(a.e,S1)),tur(a.b,x)); if(!iceren(a.b,x)) return car(a,sade(F('ln',a.b)),tur(a.e,x)); return car(a,top(car(tur(a.e,x),sade(F('ln',a.b))),car(a.e,tur(a.b,x),us(a.b,SE)))); }
  case'f': if(a.n==='log') return car(us(car(a.a,sade(F('ln',a.b))),SE),tur(a.a,x)); return car(sade(TF[a.n](a.a)),tur(a.a,x)); } }
function turevAdim(a,x,ad=[],der=0){ const D=k=>`\\left(${tex(k)}\\right)'`; const r=tur(a,x); if(der>3) return ad;
  if(a.t==='+'){ if(!der) ad.push(['Toplamın türevi, terimlerin türevlerinin toplamıdır. Her terime ayrı bak.','']); a.a.forEach(k=>{ if(iceren(k,x)){ if(k.t==='v'||(k.t==='*'&&k.a.length===2&&isN(k.a[0])&&k.a[1].t==='v')||(k.t==='^'&&k.b.t==='v'&&isN(k.e))||(k.t==='*'&&k.a.length===2&&isN(k.a[0])&&k.a[1].t==='^'&&k.a[1].b.t==='v'&&isN(k.a[1].e))) ad.push(['Kuvvet kuralı: üs öne iner, üs bir azalır.',`${D(k)}=${tex(tur(k,x))}`]); else turevAdim(k,x,ad,der+1); } else ad.push(['Sabitin türevi sıfırdır.',`${D(k)}=0`]); }); }
  else if(a.t==='*'){ const s=a.a.filter(k=>!iceren(k,x)), f=a.a.filter(k=>iceren(k,x)); const alt=f.filter(k=>k.t==='^'&&isN(k.e)&&k.e.p<0n);
    if(f.length===1){ turevAdim(f[0],x,ad,der+1); if(s.length) ad.push(['Sabit çarpan olduğu gibi önde kalır.',`${D(a)}=${tex(r)}`]); }
    else if(alt.length){ const g=car(...alt.map(k=>us(k,SE))), u=car(...f.filter(k=>!alt.includes(k)),S1); ad.push(['Bölüm kuralı kullanılır.',"\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}"]); ad.push(['Parçaları yaz.',`u=${tex(u)},\\quad u'=${tex(tur(u,x))},\\quad v=${tex(g)},\\quad v'=${tex(tur(g,x))}`]); }
    else { const u=f[0],v=car(...f.slice(1),S1); ad.push(['Çarpım kuralı kullanılır.',"(u\\cdot v)'=u'v+uv'"]); ad.push(['Parçaları yaz.',`u=${tex(u)},\\quad u'=${tex(tur(u,x))},\\quad v=${tex(v)},\\quad v'=${tex(tur(v,x))}`]); } }
  else if(a.t==='^'&&!iceren(a.e,x)){ if(a.b.t==='v') ad.push(['Kuvvet kuralı: üs öne iner, üs bir azalır.',`${D(a)}=${tex(r)}`]); else { ad.push(['Zincir kuralı: önce dışın türevi, sonra çarpı içinin türevi.',`u=${tex(a.b)},\\quad u'=${tex(tur(a.b,x))}`]); ad.push(['',`${D(a)}=${tex(r)}`]); } }
  else if(a.t==='^') ad.push([a.b.t==='k'?'$e^u$ fonksiyonunun türevi kendisi çarpı $u\'$ olur.':'Üstel fonksiyonun türevi: kendisi çarpı tabanın doğal logaritması çarpı üssün türevi.',`${D(a)}=${tex(r)}`]);
  else if(a.t==='f'){ if(a.a.t==='v') ad.push(['Temel türev.',`${D(a)}=${tex(r)}`]); else { ad.push(['Zincir kuralı: içteki fonksiyona $u$ de.',`u=${tex(a.a)},\\quad u'=${tex(tur(a.a,x))}`]); ad.push(['',`${D(a)}=${tex(r)}`]); } }
  else if(a.t==='v') ad.push(['$x$ in türevi 1 dir.',`(${a.n})'=1`]);
  return ad; }

/* ---- integral ---- */
function lineer(u,x){ const p=polinom(u,x); if(!p||polDer(p)!==1) return null; return p[1]; }
function integ(a,x,ad,der=0){
  const say=(m,t)=>ad&&ad.push([m,t]);
  if(der>6) return null;
  if(!iceren(a,x)) return car(a,V(x));
  if(a.t==='+'){ if(!der) say('Toplamın integrali terim terim alınır.',''); const l=a.a.map(k=>integ(k,x,ad,der+1)); return l.some(k=>!k)?null:top(...l); }
  if(a.t==='*'){ const s=a.a.filter(k=>!iceren(k,x)); if(s.length){ const r=integ(car(...a.a.filter(k=>iceren(k,x)),S1),x,ad,der+1); return r&&ac2(car(...s,r)); } }
  if(a.t==='v'){ say('Kuvvet kuralı: üssü bir artır, yeni üsse böl.',`\\int ${x}\\,dx=\\frac{${x}^2}{2}`); return car(YR,us(V(x),N(2))); }
  if(a.t==='^'){
    if(!iceren(a.e,x)){ const k=lineer(a.b,x);
      if(k){ const m=a.b.t==='v'; if(esit(a.e,-1)){ const r=car(us(k,SE),F('ln',sade(F('abs',a.b)))); say('Üs −1 ise kuvvet kuralı çalışmaz; sonuç doğal logaritmadır.',`\\int ${tex(a)}\\,dx=${tex(r)}`); return r; } const e=top(a.e,S1); const r=car(us(k,SE),us(e,SE),us(a.b,e)); say(m?'Kuvvet kuralı: üssü bir artır, yeni üsse böl.':'İç doğrusal olduğu için kuvvet kuralı uygulanır, içteki katsayıya bölünür.',`\\int ${tex(a)}\\,dx=${tex(r)}`); return r; }
      const p=polinom(a.b,x); if(p&&esit(a.e,-1)&&polDer(p)===2&&!p[1]&&p[0]&&isN(p[2])&&isN(p[0])&&p[2].p>0n&&p[0].p>0n){ const r=car(us(car(p[2],p[0]),N(-1,2)),F('arctan',car(V(x),us(bol(p[2],p[0]),YR)))); say('Bu kalıp arktanjant verir.',`\\int ${tex(a)}\\,dx=${tex(r)}`); return r; }
      if(p&&isN(a.e)&&a.e.p===-1n&&a.e.q===2n&&polDer(p)===2&&!p[1]&&esit(p[2],-1)&&isN(p[0])&&p[0].p>0n){ const r=F('arcsin',car(V(x),us(p[0],N(-1,2)))); say('Bu kalıp arksinüs verir.',`\\int ${tex(a)}\\,dx=${tex(sade(r))}`); return sade(r); }
      if(a.b.t==='f'&&esit(a.e,2)&&['sin','cos'].includes(a.b.n)&&lineer(a.b.a,x)){ const iki=car(N(2),a.b.a), y=top(YR,car(a.b.n==='sin'?N(-1,2):YR,F('cos',iki))); say('Yarım açı özdeşliği kareyi yok eder.',`${tex(a)}=${tex(y)}`); return integ(y,x,ad,der+1); }
      if(a.b.t==='f'&&esit(a.e,2)&&a.b.n==='tan'&&lineer(a.b.a,x)) return cik(bol(a.b,lineer(a.b.a,x)),V(x));
      if(a.b.t==='f'&&esit(a.e,-2)&&a.b.n==='cos'&&lineer(a.b.a,x)) return bol(F('tan',a.b.a),lineer(a.b.a,x));
      if(p&&tam(a.e)&&a.e.p>1n&&a.e.p<8n){ const y=ac(a); if(y.t==='+') { say('Önce parantezi aç.',`${tex(a)}=${tex(y)}`); return integ(y,x,ad,der+1);} } }
    else if(!iceren(a.b,x)){ const k=lineer(a.e,x); if(k){ const r=car(a,us(car(k,sade(F('ln',a.b))),SE)); say('Üstel fonksiyon: kendisi, içteki katsayıya'+(a.b.t==='k'?'':' ve $\\ln$ tabana')+' bölünür.',`\\int ${tex(a)}\\,dx=${tex(r)}`); return r; } } }
  if(a.t==='f'){ const k=lineer(a.a,x); if(k){ const u=a.a; const T={ sin:()=>car(SE,F('cos',u)), cos:()=>F('sin',u), tan:()=>car(SE,F('ln',F('abs',F('cos',u)))), cot:()=>F('ln',F('abs',F('sin',u))), ln:()=>cik(car(u,F('ln',u)),u), log:()=>bol(cik(car(u,F('ln',u)),u),F('ln',a.b)), arctan:()=>cik(car(u,a),car(YR,F('ln',top(S1,us(u,N(2)))))), arcsin:()=>top(car(u,a),us(cik(S1,us(u,N(2))),YR)), sinh:()=>F('cosh',u), cosh:()=>F('sinh',u) }[a.n];
      if(T){ const r=car(us(k,SE),T()); say(a.n==='ln'?'Kısmi integrasyon sonucu bilinen kalıp.':'Temel integral'+(esit(k,1)?'.':', içteki katsayıya bölünür.'),`\\int ${tex(a)}\\,dx=${tex(r)}`); return r; } } }
  if(a.t==='*'){
    // değişken değiştirme
    const aday=[]; const gez=k=>{ if(k.t==='f'){ aday.push(k.a); aday.push(k); gez(k.a);} if(k.t==='^'){ aday.push(k.b); if(iceren(k.e,x)) aday.push(k.e); gez(k.b);} }; a.a.forEach(gez);
    for(const u of aday){ if(!iceren(u,x)||u.t==='v') continue; const du=tur(u,x); if(esit(du,0)) continue; const kal=bol(a,du); const y=degistir(kal,u,V('u')); if(!iceren(y,x)){ const ic=[]; const r=integ(y,'u',ic,der+1); if(r){ say('Değişken değiştir: içteki ifadeye $u$ de, türevi çarpan olarak zaten orada.',`u=${tex(u)},\\quad du=${tex(du)}\\,d${x}`); say('',`\\int ${tex(a)}\\,d${x}=\\int ${tex(y)}\\,du`); ic.forEach(k=>say(...k)); return degistir(r,V('u'),u); } } }
    // e^{ax}·sin(bx) kalıbı
    { const us1=a.a.find(k=>k.t==='^'&&k.b.t==='k'&&k.b.n==='e'), tr=a.a.find(k=>k.t==='f'&&(k.n==='sin'||k.n==='cos')); if(a.a.length===2&&us1&&tr){ const p=lineer(us1.e,x),q=lineer(tr.a,x); if(p&&q){ const s=F('sin',tr.a),c=F('cos',tr.a); const pay=tr.n==='sin'?cik(car(p,s),car(q,c)):top(car(p,c),car(q,s)); const r=car(us1,pay,us(top(us(p,N(2)),us(q,N(2))),SE)); say('İki kez kısmi integrasyon yapılınca aynı integral geri gelir; denklem gibi çözülür.',`\\int ${tex(a)}\\,dx=${tex(r)}`); return r; } } }
    const y=ac(a); if(y.t==='+'){ say('Çarpımı aç.',`${tex(a)}=${tex(y)}`); return integ(y,x,ad,der+1); }
    // kısmi integrasyon
    const pf=a.a.filter(k=>polinom(k,x)), of=a.a.filter(k=>!polinom(k,x));
    if(pf.length&&of.length===1){ const p=car(...pf,S1), g=of[0]; let u,dv; if(g.t==='f'&&(g.n==='ln'||g.n==='arctan')){u=g;dv=p;} else {u=p;dv=g;} const v=integ(dv,x,null,der+1); if(v){ const du=tur(u,x); say('Kısmi integrasyon kullanılır.',"\\int u\\,dv=uv-\\int v\\,du"); say('Seçim: türevi basitleşen parçaya $u$ de.',`u=${tex(u)},\\quad dv=${tex(dv)}\\,dx,\\quad du=${tex(du)}\\,dx,\\quad v=${tex(v)}`); const k=integ(ac2(car(v,du)),x,ad,der+1); return k&&cik(car(u,v),k); } } }
  return null; }
const ac2=a=>a.t==='*'&&a.a.length===2&&isN(a.a[0])&&a.a[1].t==='+'?ac(a):a;
function degistir(a,u,v){ if(an(a)===an(u)) return v; switch(a.t){ case'+':case'*':return sade({t:a.t,a:a.a.map(k=>degistir(k,u,v))}); case'^':return us(degistir(a.b,u,v),degistir(a.e,u,v)); case'f':return sade(F(a.n,degistir(a.a,u,v),a.b&&degistir(a.b,u,v))); default:return a; } }
function integral(a,x,ad){ let r; const y=[]; try{ r=integ(a,x,y); }catch(e){ return null; } if(!r) return null; // sayısal sağlama
  const f=derle(a,x), g=derle(tur(r,x),x); let ok=0; for(const t of [.31,.77,1.3,2.1,-.6,3.7]){ const p=f(t),q=g(t); if(isFinite(p)&&isFinite(q)){ if(Math.abs(p-q)>1e-6*(1+Math.abs(p))) return null; ok++; } } if(!ok) return null; if(ad) y.forEach(k=>ad.push(k)); return r; }
const simpson=(f,a,b,n=2000)=>{ const h=(b-a)/n; let s=f(a)+f(b); for(let i=1;i<n;i++) s+=f(a+i*h)*(i%2?4:2); return s*h/3; };

/* ortak payda: a/b + c/d → tek kesir */
function tekPay(a,zor){ if(a.t!=='+') return a; const pd=new Map(); const par=a.a.map(t=>{ const d=new Map(),u=[]; (t.t==='*'?t.a:[t]).forEach(k=>{ if(k.t==='^'&&isN(k.e)&&k.e.p<0n&&iceren(k.b)) d.set(an(k.b),[k.b,k.e]); else u.push(k); }); d.forEach((v,k)=>{ const o=pd.get(k); if(!o||sN(v[1])<sN(o[1])) pd.set(k,v); }); return [u,d]; }); if(!pd.size) return a;
  const pay=ac(top(...par.map(([u,d])=>car(...u,S1,...[...pd].map(([k,[b,e]])=>us(b,cik(d.has(k)?d.get(k)[1]:S0,e))))))); const r=car(pay,...[...pd.values()].map(([b,e])=>us(b,e))); return zor||tex(r).length<=tex(a).length?r:a; }

/* ---- kökler ---- */
function sayisalKok(f,a=-60,b=60,n=24000){ const k=[]; let p=f(a),xp=a; for(let i=1;i<=n;i++){ const x=a+(b-a)*i/n,q=f(x); if(isFinite(p)&&isFinite(q)){ if(q===0) k.push(x); else if(p*q<0){ let l=xp,r=x,fl=p; for(let j=0;j<70;j++){ const m=(l+r)/2,fm=f(m); if(fl*fm<=0) r=m; else {l=m;fl=fm;} } const c=(l+r)/2; if(Math.abs(f(c))<1e-3) k.push(c); } } p=q;xp=x; } return k.filter((x,i)=>!i||Math.abs(x-k[i-1])>1e-6); }
// rasyonel katsayılı polinomun rasyonel kökleri: [kök,...] ve kalan katsayılar
function rasyonelKok(k){ let d=polDer(k); let c=[]; for(let i=d;i>=0;i--) c.push(k[i]||S0); if(!c.every(isN)) return null; let o=1n; c.forEach(q=>o=o*q.q/geb(o,q.q)); c=c.map(q=>q.p*(o/q.q)); const kok=[];
  const bolen=n=>{ n=bab(n); const r=[]; if(n>10n**9n) return [1n]; for(let i=1n;i*i<=n;i++) if(n%i===0n){ r.push(i); if(i*i!==n) r.push(n/i); } return r; };
  dis: while(c.length>1){ if(c[c.length-1]===0n){ kok.push(S0); c.pop(); continue; } if(c.length<=1) break; for(const p of bolen(c[c.length-1])) for(const q of bolen(c[0])) for(const e of [1n,-1n]){ const r=N(e*p,q); let v=S0; for(const t of c) v=nT(nC(v,r),N(t)); if(v.p===0n){ const y=[]; let b=S0; for(const t of c){ b=nT(nC(b,r),N(t)); y.push(b);} y.pop(); let oo=1n; y.forEach(z=>oo=oo*z.q/geb(oo,z.q)); c=y.map(z=>z.p*(oo/z.q)); kok.push(r); continue dis; } } break; }
  return {kok,kalan:c}; }

SZ.cas={N,V,K,F,S0,S1,SE,PI,E,top,car,us,cik,bol,isN,esit,tam,sN,ayristir,sade,ac,polinom,polDer,derle,deger,tex,tur,turevAdim,integral,simpson,sayisalKok,rasyonelKok,tekPay,iceren,degiskenler,degistir,an,derece};
})();
