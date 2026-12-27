// Leiren lever: lys etter sol og klokke, to personer og et kjæledyr som finner på ting.
// Verden måles i cm. x=0 er bak på bobilen, y=0 er bakken ved hjulene, og y øker mot oss.
const TELTBANE=new Path2D(TELTFORM);
const $=id=>document.getElementById(id),VX0=V.x0/K-BX/K,VX1=(V.x1-BX)/K,VY0=(V.y0-G0)/K,VY1=(V.y1-G0)/K;
const les=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},husk=()=>{try{localStorage.setItem('tur-valg',JSON.stringify(SET))}catch{}};
const BYER={Oslo:[59.91,10.75],Bergen:[60.39,5.32],Trondheim:[63.43,10.4],'Tromsø':[69.65,18.96],København:[55.68,12.57]};
const SET={gjør:'auto',år:'auto',sted:'Oslo',klokke:true,...les('tur-valg',{})};if(!BYER[SET.sted])SET.sted='Oslo';if(!STEDER[SET.plass])SET.plass='skog';if(!KJT[SET.bil])SET.bil='bobil';
SET.avatarer=START.map((_,i)=>rens(SET.avatarer?.[i],i));if(!Array.isArray(SET.med)||SET.med.length!==2||SET.med[0]===SET.med[1]||!SET.med.every(i=>[0,1,2,3].includes(i)))SET.med=[0,1];if(SET.dyr==='sort')SET.dyr='dachs';if(!DYRSLAG.includes(SET.dyr))SET.dyr='beagle';
const HVEM=['p0','p1','dyr'];let AVT=[];// avatarene som er med nå

// ---- Tid og lys ----
let offset=null,spoler=false;const DAGNR={vinter:[0,15],vår:[4,5],sommer:[6,5],høst:[9,5]};
const minutt=()=>{const d=new Date;return offset??d.getHours()*60+d.getMinutes()+d.getSeconds()/60};
// På sydhavsøya er det alltid sommer
const årstid=(sted=SET.plass)=>{if(sted==='sydhav')return'sommer';if(ÅRSTID[SET.år])return SET.år;const m=new Date().getMonth();return m===11||m<3?'vinter':m<5?'vår':m<8?'sommer':'høst'};
function sol(m){const n=new Date,d=DAGNR[SET.år]?new Date(n.getFullYear(),...DAGNR[SET.år]):n,[la,lo]=(L?.sted??SET.plass)==='sydhav'?[-17.5,-new Date(n.getFullYear(),0,1).getTimezoneOffset()/4]:BYER[SET.sted],r=pi/180,N=(d-new Date(d.getFullYear(),0,1))/864e5,de=-23.44*cos((N+10)/365*2*pi)*r,B=(N-81)/365*2*pi,eq=9.87*sin(2*B)-7.53*cos(B)-1.5*sin(B);
  let H=(m+d.getTimezoneOffset()+4*lo+eq)/4-180;H=((H+540)%360)-180;const h=Math.asin(sin(la*r)*sin(de)+cos(la*r)*cos(de)*cos(H*r))/r;return{h,H}}
let LYS={};
function finnLys(m){const s=sol(m),dag=kl(-9,7,s.h),gl=Math.exp(-(((s.h-1.5)/6)**2)),v=(L?.år??årstid())==='vinter',syd=(L?.sted??SET.plass)==='sydhav';
  const topp=mix(mix('#0a1230',syd?'#2583c6':'#3f86b5',dag),syd?'#7a4a90':'#5a5288',gl*.55),bunn=mix(mix('#1d2c55',v?'#cfdfe6':syd?'#bfe9ee':'#cbe2e2',dag),syd?'#ffa874':'#ffc07c',gl*.85);
  let amb=mix(mix([56,70,118],[255,253,246],dag),[255,206,160],gl*.5*dag);const lampe=1-kl(.25,.7,dag),sent=(m>=1380||m<390)&&!HIST&&!REISE;
  return{...s,dag,gl,topp,bunn,amb,lampe,sent,natt:1-dag}}

// ---- Lagene ----
const LAG=['fjernt','leir','bil','ute','foran'];
let L=null,D=0,PERS={},HUND=null,s=1,w=0,h=0,dpr=1,klarNå=false;const c=$('c'),g=c.getContext('2d'),akt=mk(1,1),ag=akt.getContext('2d'),tmp=mk(1,1),tg=tmp.getContext('2d');
const pause=()=>new Promise(r=>setTimeout(r,0));let byggNr=0;
async function bygg(){const nr=++byggNr,sted=SET.plass,år=årstid(),Å=ÅRSTID[år],vinter=!!Å.snø;if(REISE&&REISE.fase!=='tunnel')sluttReise();klarNå=false;const kjt=SET.bil;KJ=KJT[kjt];if(!REISE){$('vent').hidden=false;$('vent').style.opacity=1}await pause();await pause();
  const d=min(sqrt(3.6e6/((VX1-VX0)*(VY1-VY0))),s*dpr*1.05),steg=[()=>N.fjernt=STEDER[sted].fjernt(d,Å),()=>N.leir=lagLeir(d,Å,sted,år),()=>{N.bil=lagBil(d,Å,sted);N.ute=lagUte(d,Å);[N.bilS,N.uteS]=lagSkygger(d,Å)},()=>N.foran=STEDER[sted].foran(d,Å,år),()=>lagTing(d,sted),()=>lagRedskap(d*1.4)],N={år,sted,kjt,t:{}},P={};
  const F=folkesteg(vinter,P,sted==='sydhav');steg.push(...F);
  seed=7;for(const f of steg){f();await pause();if(nr!==byggNr)return}
  if(L&&L.sted!==sted){if(HIST)ryddHistorie();for(const M of MALER)M.kø=null;SLOTT.p=SLOTT.flat=0;nå=''}L=N;D=d;taFolk(P);for(const n of LAG)L.t[n]=mk(L[n].width,L[n].height);lagGlød();lysNr='';klarNå=true;$('vent').style.opacity=0;setTimeout(()=>{if(klarNå)$('vent').hidden=true},800)}
// Personene og dyret kan byttes uten at skogen tegnes på nytt
function folkesteg(vinter,P,sol=L?.sted==='sydhav'){const k=s*dpr;P.valg=SET.med.map(i=>SET.avatarer[i]);P.slag=SET.dyr;const l=P.valg.map((a,i)=>()=>{seed=21+i;const T=tolk(a,vinter,sol);P['p'+i]=lagPerson(T,min(4,k*1.4*(T.barn?.8:1)))});l.push(()=>{seed=31;P.dyr=lagDyr(P.slag,min(2.2,k*STIL[P.slag].cm*1.6||k*.64),.45)},()=>{seed=33;P.dyr.vinkel=lagVinkel(P.slag,min(2.2,k*STIL[P.slag].cm*1.6||k*.64),.45)});return l}
function taFolk(P){const nye=!PERS.valg||P.slag!==PERS.slag||P.valg.some((a,i)=>a!==PERS.valg[i]||a.liker!==AVT[i]?.liker||a.også!==AVT[i]?.også||a.kjønn!==AVT[i]?.kjønn);PERS=P;HUND=P.dyr;AVT=P.valg.map(a=>({...a}));for(const i of[0,1]){delete blend['p'+i];A['p'+i].sk=P['p'+i].skala}if(nye){if(HIST)ryddHistorie();nå='';A.dyr.til=0;A.dyr.gjør='sitte';A.dyr.ærend=null}}
let folkNr=0;async function byggFolk(){const nr=++folkNr,b=byggNr,P={};for(const f of folkesteg(L?.år==='vinter',P)){f();await pause();if(nr!==folkNr||b!==byggNr)return}if(klarNå)taFolk(P)}
const GLØD={};function lagGlød(){const f=(n,farge,a=1)=>{const q=GLØD[n]=mk(128,128),x=q.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);for(const[p,v]of[[0,1],[.18,.62],[.45,.22],[.75,.05],[1,0]])r.addColorStop(p,rgb(farge,v*a));x.fillStyle=r;x.fillRect(0,0,128,128)};f('varm','#ffb45c');f('ild','#ff6a1c');f('kjerne','#ffb044');f('gul','#ffe9a8');f('blå','#9cc4ff');f('røyk','#e6e6ea',.5);f('sol','#fff0c4');f('mørk','#120c1c',.75);
  GLØD.sky=[0,1,2].map(i=>sprite(260,110,2,130,70,q=>{for(let j=0;j<16;j++){const x=rr(-90,90),b=1-abs(x)/110;blob(q,el(x,-rr(0,34)*b,rr(16,34),rr(9,18)*b+5),'#ffffff',.5,7)}blob(q,el(0,6,92,7),'#b9c4d2',.5,6)}))}
const lk=mk(173,100),lg=lk.getContext('2d');let lysNr='';
function lyskart(q,E,ild){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.fillStyle=rgb(E.amb);q.fillRect(0,0,173,100);q.globalCompositeOperation='lighter';const S=173/(VX1-VX0);q.setTransform(S,0,0,S,-VX0*S,-VY0*S);
  const lys=(x,y,a,b,f,k)=>{if(k<.02)return;q.save();q.translate(x,y);q.scale(a,b);const r=q.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,rgb(f,k));r.addColorStop(.35,rgb(f,k*.5));r.addColorStop(1,rgb(f,0));q.fillStyle=r;q.fillRect(-1,-1,2,2);q.restore()};
  const n=E.lampe*(REISE&&!REISE.dør?0:KJ.ute?uteNå():1);if(!E.sent){lys(334,-160,340,270,'#ffc27a',n*.95);lys(316,60,300,80,'#ffb868',n*.6)}else lys(332,-190,120,90,'#ffb060',n*.35);for(const[x,y]of STEDER[L.sted].lykter||[]){lys(x,y-250,230,230,'#ffc27a',E.lampe*.6);lys(x,y+20,210,60,'#ffb868',E.lampe*.5)}if(ild){lys(615,60,360,260,'#ff9a4c',n);lys(615,85,190,90,'#ffb060',n*.35)}}
function farg(ut,inn,ox,oy,k){const q=ut.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(inn,0,0);q.globalCompositeOperation='multiply';q.setTransform(k,0,0,k,ox,oy);q.imageSmoothingEnabled=true;q.drawImage(lk,VX0,VY0,VX1-VX0+3,VY1-VY0+3);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.drawImage(inn,0,0);q.globalCompositeOperation='source-over'}
function fargLag(E,ild){lyskart(lg,E,ild);for(const n of LAG){const[x,y]=n==='bil'?KJ.boks:n==='ute'?UTEB:[VX0,VY0];farg(L.t[n],L[n],-x*D,-y*D,D);if(n==='fjernt'){const q=L.t[n].getContext('2d');atop(q,()=>{q.fillStyle=rgb(E.bunn,STEDER[L.sted].dis??.34);q.fillRect(0,0,L.t[n].width,L.t[n].height)})}}}

// ---- Hva de gjør ----
// Hver aktivitet har to plasser: stilling, x, y og retning
const PL={kaffe:[['kaffe',112,64,1],['sitteKaffe',226,50,1]],slott:[['grave',-62,50,1],['grave',62,50,-1]],spill:[['kode',424,50,-1],['kode',226,50,1]],ipad:[['ipad',226,50,1],['ipad',424,50,-1]],male:[['male',-150,76,-1],['male',-318,104,-1]],gitar:[['gitar',500,84,1],['gitar',500,84,1]],fiske:[['fiske',-64,-30,-1],['fiske',-200,-34,-1]],foto:[['foto',-40,122,-1],['foto',50,130,-1]],frisbee:[['frisbee',130,124,1],['frisbee',30,128,1]],bål:[['rake',712,90,-1],['sitteBål',500,84,1]],inne:[['inne',316,8,1],['inne',316,8,1]],tur:[['tur',-600,112,-1],['tur',-600,112,-1]]};
const STAFF=[[-222,70],[-390,98]],KURV=[775,84],SKJERM=['spill','ipad'],PLANER=['kaffe','tur','jobb','bål','kveldskode','natt'];
function planlagt(m,E){if(PLANER.includes(SET.gjør))return SET.gjør;if(m>=1380||m<420)return'natt';if(m<540)return'kaffe';if(m<600)return'tur';const mørkt=E.dag<.3;if(m>=1200&&m<1260)return'kveldskode';if(mørkt||m>=1080)return'bål';if(m>=720&&m<780)return'kaffe';return m>=990?'tur':'jobb'}
// Hver tredje bolk på 40 minutter gjør de det de også er med på
const lyst=(i,m)=>{const a=AVT[i];return a.også!=='ingen'&&floor(m/40)%3===(i?0:2)?a.også:a.liker};
const barnet=i=>['gutt','jente'].includes(AVT[i].kjønn);
function oppgaver(G,m){if(G==='natt')return['inne','inne'];if(G==='kaffe'||G==='bål')return[G,G];if(G==='jobb'){const u=[lyst(0,m),lyst(1,m)];if(HAV(SET.plass)&&årstid()!=='vinter'&&floor(m/40)%3===1)u[barnet(1)&&!barnet(0)?1:0]='slott';if(KAI(SET.plass)&&floor(m/40)%3===1)u[barnet(0)&&!barnet(1)?1:0]='gitar';return u}if(G==='kveldskode')return[0,1].map(i=>SKJERM.includes(AVT[i].liker)?AVT[i].liker:'bål');const g=m>=720?1:0,u=['tur','tur'];u[1-g]=m<720?'kaffe':lyst(1-g,m);return u}
function plasser(o){const u=[0,1].map(i=>o[i]===o[1-i]?i:0);if(o[0]===o[1]&&['kaffe','bål'].includes(o[0])&&barnet(0)&&!barnet(1))u.reverse();else if(o[0]!==o[1])for(const i of[0,1])if(o[i]==='kaffe'||o[i]==='bål')u[i]=1;return o.map((n,i)=>[n,...PL[n][u[i]],u[i]])}
const fs=y=>1.12+.0033*y,A={p0:{n:'p0',i:0,x:112,y:64,dir:1,sk:1},p1:{n:'p1',i:1,x:226,y:50,dir:1,sk:1},dyr:{n:'dyr',x:20,y:104,dir:1,gjør:'sitte',til:0}};let nå='',opptatt='',t=0,sier=[];
// Gangveier: ut og inn av døra går de rundt bordet, og til vannet går de mellom staffeliet og bobilen
const vei=(x,y,dir=0)=>y<30&&x>100?[[165,22],[165,118]]:y<0?[[-64,-30],[-64,118]]:y<100?[[x-14*dir,118]]:[];
function send(a,P,straks){a.akt=P[0];a.still=P[1];a.nr=P[5];a.vei=[];a.fr=null;if(straks){a.x=P[2];a.y=P[3];a.dir=P[4];a.borte=P[0]==='inne';return}a.vei=rute(a,P[2],P[3]);a.sluttdir=P[4]}
function rute(a,X,Y){return abs(X-a.x)<70&&abs(Y-a.y)<30?[[X,Y]]:[...vei(a.x,a.y,a.dir),...(Y<30?vei(X,Y).reverse():[[X,118]]),[X,Y]]}
function nyPlan(G,straks,m=minutt()){nå=G;const o=oppgaver(G,m);opptatt=o.join();plasser(o).forEach((P,i)=>{const a=A['p'+i];if(straks||a.akt!==P[0]||a.nr!==P[5])send(a,P,straks)});if(straks)A.dyr.borte=G==='natt';A.dyr.til=0;A.dyr.ærend=null}
function flytt(a,dt,fart){a.går=false;const m=a.vei?.[0];if(!m)return;const dx=m[0]-a.x,dy=m[1]-a.y,d=hypot(dx,dy*1.6)||.01,uy=dy*1.6/d,q=min(fart*(1-.36*abs(uy)**2)*dt,d);a.går=true;if(d>6)a.uy=uy;if(a.sk){const løp=fart>140,[S,stå]=STEG(uy,løp);a.uv=[abs(dx/d),uy,løp];a.c=(a.c||0)+q/(fs(a.y)*a.sk)*stå/(2*S)}a.borte=false;if(abs(dx)>3&&(!a.sk||abs(uy)<.96))a.dir=dx>0?1:-1;if(d<=q+.001){a.x=m[0];a.y=m[1];a.vei.shift();if(!a.vei.length){a.går=false;if(a.sluttdir)a.dir=a.sluttdir}}else{a.x+=dx/d*q;a.y+=dy/d*q}}
function dyreliv(dt){const a=A.dyr,katt=HUND.katt,M=[A.p0,A.p1].find(p=>p.akt==='tur'),tur=M&&!katt;if(a.svar>t){a.går=false;return}
  if(nå==='natt'){if(!a.borte&&!a.vei?.length){if(hypot(a.x-316,a.y-10)<6)a.borte=true;else a.vei=[[165,118],[165,22],[316,10]]}a.gjør='stå';a.løper=false;flytt(a,dt,95);return}
  if(a.borte&&!(tur&&M.borte)){a.borte=false;a.til=0;if(a.x>200&&a.x<400&&a.y<20)a.vei=vei(a.x,a.y)}
  if(a.ærend){hent(a,dt);return}
  if(tur&&(M.går||M.borte)){a.borte=M.borte;const x=M.x+M.dir*95+sin(t*.5)*22;const dx=x-a.x;a.løper=abs(dx)>150;a.vei=[[x,126]];flytt(a,dt,a.løper?260:110);a.dir=M.dir;a.går=true;return}
  if(a.vei?.length){flytt(a,dt,a.løper?250:katt?62:85);return}a.går=a.løper=false;if(t<a.til)return;
  const r=Math.random(),bål=nå==='bål'||nå==='kveldskode',ro=katt?['sitte','ligge','vaske','ligge']:['sitte','ligge',bål?'ligge':'snuse','stå'];
  if(r<(katt?.55:.42)){a.gjør=ro[floor(Math.random()*4)];a.til=t+rand(6,katt?24:15)}
  else{const nær=Math.random()<(katt?.35:.6)?A[Math.random()<.5?'p0':'p1']:null,x=bål&&r<.8?rand(400,500):nær&&!nær.borte?nær.x+rand(60,95)*(Math.random()<.5?-1:1):rand(-240,640);a.vei=[[max(-280,min(800,x)),bål&&r<.8?128:x>470?rand(122,134):rand(96,132)]];a.løper=r>.9;a.sluttdir=0;a.gjør=ro[floor(Math.random()*3)];a.til=0;a.neste=1}
  if(a.neste&&!a.vei?.length){a.neste=0;a.til=t+rand(6,14)}}
// ---- Frisbeegolf: sikte, kaste, og treffe eller lete ----
const HX=48,HY=-124;let kurvRist=0;
const kom=(a,l)=>sier=[...sier.filter(q=>q.a!==a.n),{a:a.n,tekst:l[floor(Math.random()*l.length)],til:t+2}];
function frisbee(a,dt){const F=a.fr??={fase:'sikte',til:t+1.4+a.i*1.7,utslag:[a.x,a.y]},neste=(n,s)=>{F.fase=n;F.til=t+s},d=F.disk,gå=(x,y)=>{a.vei=[[x,y]];a.sluttdir=0};
  if(d?.t<1){d.t=min(1,d.t+dt/d.tid);if(d.t>=1){if(d.treff){kurvRist=t+1.2;neste('jubel',2);kom(a,O.sier.treff)}else{neste('bom',1.3);if(Math.random()<.6)kom(a,O.sier.bom);const h=A.dyr;if(!HUND.katt&&!h.ærend&&!h.borte&&Math.random()<.5){h.ærend={d,til:a,F};F.fase='venter';F.til=t+25}}}}
  if(a.vei?.length){flytt(a,dt,100);return}a.går=false;
  switch(F.fase){case'sikte':a.dir=a.x>KURV[0]?-1:1;if(t>F.til)neste('svinge',.45);break;
    case'svinge':if(t>F.til){const f=fs(a.y)*a.sk,x=a.x+a.dir*HX*f,nær=abs(a.x-KURV[0])<170,treff=Math.random()<(nær?.93:F.bom?.55:.3);F.bom=!treff;F.disk={a:[x,a.y,-HY*f],b:treff?[KURV[0],KURV[1]+1,88*fs(KURV[1])]:[KURV[0]-rand(60,170)*(Math.random()<.2?-.35:1),rand(118,132),1],t:0,treff,bue:nær?16:rand(85,125),sving:nær?0:rand(-8,24)};F.disk.tid=max(.45,abs(x-F.disk.b[0])/460);neste('kaste',.55)}break;
    case'kaste':if(t>F.til)F.fase='ser';break;case'jubel':case'bom':if(t>F.til){gå(d.treff?KURV[0]-58:d.b[0]+30*(a.x>d.b[0]?1:-1),d.treff?114:d.b[1]);F.fase='hent'}break;
    case'hent':a.dir=(d.treff?KURV[0]:d.b[0])<a.x?-1:1;neste('bøye',d.treff?.5:.9);break;case'bøye':if(t>F.til){const tr=d.treff;F.disk=null;if(tr){a.vei=[F.utslag];a.sluttdir=1;F.fase='tilbake'}else neste('sikte',1.5)}break;
    case'tilbake':neste('sikte',2);break;case'venter':if(t>F.til){A.dyr.ærend=null;d.b[2]=1;d.båret=false;F.fase='bom'}}}
// Hunden henter disken, og er veldig fornøyd med seg selv
function hent(a,dt){const e=a.ærend,p=e.til;if(p.fr!==e.F||e.F.disk!==e.d){a.ærend=null;a.vei=[];return}a.løper=true;if(!e.d.båret){a.vei=[[e.d.b[0]+(a.x>e.d.b[0]?16:-16),e.d.b[1]+2]];flytt(a,dt,270);if(!a.vei.length)e.d.båret=true}else{a.vei=[[p.x+p.dir*66,p.y+8]];flytt(a,dt,190);if(!a.vei.length){a.dir=-p.dir;e.F.disk=null;e.F.fase='sikte';e.F.til=t+2;a.ærend=null;a.løper=false;a.gjør='sitte';a.til=t+6;kom(a,O.sier.hund)}}}
const FRSTILL={sikte:'sikte',svinge:'svinge',kaste:'kaste',jubel:'jubel',bøye:'bøye'};
function diskSted(d){const f=d.t,x=lerp(d.a[0],d.b[0],f),y=lerp(d.a[1],d.b[1],f)+sin(f*pi)*d.sving;return[x,y,lerp(d.a[2],d.b[2],f)+sin(f*pi)*d.bue]}
const rand=(a,b)=>a+(b-a)*Math.random();
function liv(dt,E,m){if(REISE){reiseliv(dt);return}if(HIST){fortell(dt);return}kanskjeHistorie();if(HIST)return;const G=planlagt(m,E);if(G!==nå)nyPlan(G,!nå||spoler,m);else if((G==='jobb'||G==='tur')&&oppgaver(G,m).join()!==opptatt)nyPlan(G,spoler,m);
  for(const n of['p0','p1']){const a=A[n];if(a.svar>t){a.går=false;if(a.fr?.disk?.t<1)frisbee({...a,vei:[]},dt);continue}if(a.akt==='frisbee'&&(a.fr||!a.vei?.length)){frisbee(a,dt);continue}flytt(a,dt,98);if(!a.vei?.length){if(a.akt==='inne')a.borte=true;if(a.akt==='tur'){if(!a.borte){a.borte=true;a.hjem=t+7}else if(t>a.hjem){a.vei=[[250,118],[-600,118]];a.sluttdir=-1}}}}
  dyreliv(dt)}

// ---- Maleriet: strøkene henter fargene fra landskapet slik det ser ut nå ----
const MALER=[0,1].map(()=>({c:mk(122,122),p:0,kø:null})),FERDIG=[];
function motiv(E){const q=mk(122,122),x=q.getContext('2d'),k=122/270;himmel(x,122,122,E,122*.62,true);x.setTransform(k,0,0,k,470*k,262*k);x.fillStyle=rgb(mix(E.bunn,'#4f8a92',.55));x.fillRect(-480,-118,300,L.sted==='skog'?66:84);for(const n of['fjernt','leir']){x.drawImage(L.t[n],VX0,VY0,VX1-VX0,VY1-VY0)}
  const d=x.getImageData(0,0,122,122).data,l=[];for(let i=0;i<1500;i++){const f=i/1500,X=Math.random()*122,Y=Math.random()*122,j=(floor(Y)*122+floor(X))*4;l.push([X,Y,lerp(11,1.6,f**.5),[d[j],d[j+1],d[j+2]].map((v,q,l)=>v*(q?l.f:l.f=rand(.86,1.16))),rand(-.5,.5)])}return l}
function mal(dt,E){if(nå==='natt'&&!HIST)SLOTT.p=SLOTT.flat=0;else if([A.p0,A.p1].some(a=>a.akt==='slott'&&!a.går&&!a.vei?.length))SLOTT.p=min(1,SLOTT.p+dt/110);for(const n of['p0','p1'])malEn(MALER[A[n].nr||0],A[n],dt,E)}
function malEn(MAL,a,dt,E){if(!lysNr||a.akt!=='male'||a.går||a.vei?.length||E.dag<.12)return;const x=MAL.c.getContext('2d');if(!MAL.kø){MAL.kø=motiv(E);MAL.p=0;x.fillStyle='#f3eee2';x.fillRect(0,0,122,122);x.strokeStyle='rgba(70,64,60,.5)';x.lineWidth=.8;for(const y of[52,58,76]){x.beginPath();for(let i=0;i<=122;i+=6)x.lineTo(i,y+sin(i*.13+y)*5);x.stroke()}}
  const før=floor(MAL.p*1500);MAL.p=min(1,MAL.p+dt/150);x.lineCap='round';for(let i=før;i<floor(MAL.p*1500);i++){const[X,Y,b,f,v]=MAL.kø[i];x.strokeStyle=rgb(f,.88);x.lineWidth=b;x.beginPath();x.moveTo(X-cos(v)*b,Y-sin(v)*b);x.lineTo(X+cos(v)*b,Y+sin(v)*b);x.stroke()}
  if(MAL.p>=1){MAL.vent=(MAL.vent||0)+dt;if(MAL.vent>12){const f=mk(122,122);f.getContext('2d').drawImage(MAL.c,0,0);FERDIG.unshift(f);FERDIG.length=min(3,FERDIG.length);MAL.vent=0;MAL.kø=null}}}

// ---- Tegning ----
function himmel(q,W,H,E,hor,enkel){let r=q.createLinearGradient(0,0,0,hor);r.addColorStop(0,rgb(E.topp));r.addColorStop(1,rgb(E.bunn));q.fillStyle=r;q.fillRect(0,0,W,H);if(enkel)return;
  if(E.natt>.35){q.fillStyle='#fff';for(let i=0;i<150;i++){const a=sin(i*127.1)*43758.5,b=sin(i*311.7)*24634.6,x=(a-floor(a))*W,y=(b-floor(b))*hor*.9;q.globalAlpha=(E.natt-.35)*1.4*(.35+.6*abs(sin(i*7)))*(.8+.2*sin(t*1.3+i));const z=.6+abs(sin(i*3.3))*.9;q.fillRect(x,y,z,z)}q.globalAlpha=1}
  const x=W*(.5+E.H/180*(E.h>-6?.62:.4)),y=hor-(E.h/58)*hor*1.05,R=min(W,H);q.globalCompositeOperation='screen';if(E.h>-7){q.globalAlpha=min(1,.5+.5*E.dag);q.drawImage(GLØD.sol,x-R*.7,y-R*.7,R*1.4,R*1.4);q.globalAlpha=1;if(E.h>-2){r=q.createRadialGradient(x,y,0,x,y,26);r.addColorStop(0,'#fffef4');r.addColorStop(.6,rgb(mix('#fff6d8','#ffd08a',E.gl)));r.addColorStop(1,'rgba(255,220,150,0)');q.fillStyle=r;q.beginPath();q.arc(x,y,26,0,2*pi);q.fill()}}q.globalCompositeOperation='source-over';
  if(E.dag<.5){const f=((Date.now()/864e5-10962.76)%29.53059)/29.53059,mx=W*(.22+.56*(((minutt()/60+8)%24)/16)),my=hor*.24;if(mx<W*1.05){q.globalAlpha=1-E.dag*2;q.save();q.translate(mx,my);q.fillStyle='rgba(120,136,180,.35)';q.beginPath();q.arc(0,0,15,0,2*pi);q.fill();q.fillStyle='#f6f0d8';const v=f<.5,b=cos(f*2*pi)*15;q.beginPath();q.arc(0,0,15,v?-pi/2:pi/2,v?pi/2:pi*1.5);q.ellipse(0,0,abs(b),15,0,v?pi/2:-pi/2,v?-pi/2:pi/2,b>0);q.fill();q.restore();q.globalAlpha=1}}
  for(let i=0;i<4;i++){const S=GLØD.sky[i%3],z=(.8+.25*i)*max(.8,W/900),X=((i*.37*W+t*(1.6+i*.5))%(W+280*z))-140*z,Y=hor*(.2+.12*i);q.globalAlpha=lerp(.1,.8,E.dag);S.sett(q,X,Y,z)}q.globalAlpha=1;}
const KAM={x:200,fra:0,sist:0,mål:null};
function kamera(dt){const W=w/s,b=VX1-VX0;if(W>=b){KAM.x=(VX0+VX1)/2;return}if(KAM.hånd>t)return;if(REISE){const f=REISE.fase,x=KJ.inn&&(f!=='pakk'||REISE.p>=1)&&(f!=='opp'||REISE.p>=1)?f==='opp'&&!A.p0.borte?max(230,min(680,A.p0.x)):680:f==='ut'?420:f==='inn'?300:230;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*(REISE.fase==='inn'&&REISE.u<.2?1:min(1,dt*1.6));return}if(HIST){const R=[HIST.r.a,HIST.r.b,HIST.r.d].filter(a=>!a.borte).map(a=>a.x),l=min(...R),q=max(...R),F=HIST.se,S=HIST.r[F],x=HIST.i>=0&&(q-l>W*.72||F==='disk')?F==='disk'&&HIST.disk?diskSted(HIST.disk)[0]:S?S.x+S.dir*W*.12:typeof F==='number'?F:(l+q)/2:(l+q)/2;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*min(1,dt*(F==='disk'?4:2.2));return}if(!KAM.mål||t>KAM.sist||A[KAM.mål]?.borte){const l=HVEM.filter(n=>!A[n].borte&&n!==KAM.mål);KAM.mål=l[floor(Math.random()*l.length)]||null;KAM.sist=t+rand(14,24)}
  // Frisbeegolf: på brede skjermer vises både spilleren og kurven, og på smale følges disken
  const sp=[A[KAM.mål],A.p0,A.p1].find(a=>a?.fr&&!a.borte),a=sp&&W<900?sp:A[KAM.mål],d=a?.fr?.disk,x=sp&&W>=900?KURV[0]+50-W/2:d&&!d.båret&&['kaste','ser','jubel','bom'].includes(a.fr.fase)?diskSted(d)[0]:a?a.x+a.dir*W*.1:180;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*min(1,dt*(d?.t<1?5:sp?1.6:.8));KAM.x=max(VX0+W/2,min(VX1-W/2,KAM.x))}
const glød=(n,x,y,r,a)=>{g.globalAlpha=a;g.drawImage(GLØD[n],x-r,y-r,r*2,r*2)};
function flamme(q,x,y,z){q.save();q.translate(x,y);q.scale(z,z);q.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const f=(t*(.95+.3*abs(sin(i*5)))+i*.618)%1,b0=sin(i*2.4),X=b0*17*(1-f*.85)+sin(t*4+i*1.3)*3.4*f,H=(46-20*abs(b0)),Y=-6-f*H,b=(11-abs(b0)*3)*(1-f*.8),u=b*(1.5+f*1.1);q.globalAlpha=min(1,f*6)*(1-f)*.62;q.drawImage(GLØD[f<.32?'kjerne':'ild'],X-b,Y-u,b*2,u*2)}q.globalAlpha=1;
  for(let i=0;i<8;i++){const f=(t*.5+i*.37)%1;q.fillStyle=`rgba(255,190,90,${(1-f)*.9})`;q.beginPath();q.arc(sin(i*9+t)*16*(.4+f),-20-f*100,.55,0,2*pi);q.fill()}q.restore()}
const damp=(q,x,y,z,k=1)=>{for(let i=0;i<4;i++){const f=(t*.33+i/4)%1,r=(3+f*8)*z;q.globalAlpha=(1-f)*f*1.6*k;q.drawImage(GLØD.røyk,x+sin(t*.9+i*2+f*3)*3*z-r,y-f*26*z-r,r*2,r*2)}q.globalAlpha=1};
const blend={},skygger=[];
function stilling(a){const Å=a.i?3.7:0,F0=a.fr?.fase,N=a.går?'gå':a.akt==='frisbee'?FRSTILL[F0]||'stå':STILL[a.still]?a.still:'stå';let P=N==='gå'?gange((a.c||0)+a.i*.3,...(a.uv||[])):STILL[N](t+Å);if(F0==='bom'&&!a.går)P.u='undring';if(a.fr&&!a.fr.disk&&a.går&&!P.hn)P.hn='disk';if(a.svar>t)P=vink(P,t);
  if(a.akt==='male'&&MALER[a.nr].vent&&!a.går)P.u='latter';const F=blend[a.n],k=N==='kaste'?.6:a.går?.5:.16;if(F&&F.vis===P.vis&&!!F.sitter===!!P.sitter){for(const q of['h','n','f','fn','ff'])P[q]=P[q].map((v,i)=>lerp(F[q][i],v,k));P.l=lerp(F.l,P.l,k)}blend[a.n]=P;if(!P.u&&(t+Å*.35)%4.3<.13)P.u='blunk';return P}
const SETE={sitteKopp:50,sitteDrikk:50,sitteLe:50,sittePrat:50,sitteUndre:50,sliten:50,gitar:46,bålPek:46,bålLe:46,kode:50,ipad:50,sitteKaffe:50,sitteBål:46,grave:0};
function person(q,a,E){if(a.borte)return;const f=fs(a.y),P=stilling(a),z=f*a.sk,løft=P.sitter?(SETE[a.still]||0)*(1-a.sk)*f:0;q.save();q.translate(a.x,a.y-løft);q.scale(z*a.dir,z);skygger.push([a,P.sitter?-10:-34,-9,P.sitter?70:68,18]);tegnPerson(q,PERS[a.n],P);
  if(P.hn==='stang'){const v=P.sv||0,X=P.n[0]+4+134*cos(v)+134*sin(v),Y=P.n[1]-134*cos(v)+134*sin(v),is=L.år==='vinter'&&L.sted==='skog',bx=(is?128:200)+sin(t*.4)*3*!is,by=is?8:-47/a.sk+sin(t*1.7)*.8;if(is){q.fillStyle='#24384c';q.fill(el(bx,by+1,13,3));q.strokeStyle='#dfe9f2';q.lineWidth=1.6;q.stroke(el(bx,by+1,13,3))}q.strokeStyle='rgba(240,244,248,.75)';q.lineWidth=.45;q.stroke(ln([[X,Y],[lerp(X,bx,.6),lerp(Y,by,.5)],[bx,by]]));if(!is){q.fillStyle='#d8402c';q.fill(el(bx,by-1.4,2,2));q.fillStyle='#f4efe6';q.fill(el(bx,by,2,1.1))}}
  if(P.blits){q.globalCompositeOperation='lighter';q.drawImage(GLØD.gul,P.n[0]-14,P.n[1]-24,40,40);q.globalCompositeOperation='source-over'}
  if(P.gitar)for(let i=0;i<3;i++){const u=(t*.42+i/3)%1;q.save();q.translate(42+i*9+sin(u*6+i)*7,-128-u*62);q.scale(a.dir,1);q.globalAlpha=sin(u*pi)*.95;q.font='700 21px system-ui';q.lineWidth=3;q.strokeStyle='rgba(30,40,46,.75)';q.strokeText(i%2?'♫':'♪',0,0);q.fillStyle='#fff6dc';q.fillText(i%2?'♫':'♪',0,0);q.restore()}
  if(a.har==='pølse'&&!a.går)tegnPølse(q,P.n[0]+55,P.n[1]+37,.6);if(P.hn==='kopp'||P.hf==='kopp'){const m=P.hn==='kopp'?P.n:P.f;damp(q,m[0]+(P.vis==='side'?8:-6),m[1]-10,.9,1.3)}if(L.år==='vinter'){const u=(t+(a.i?1.6:0))%3.4;if(u<1.3){const r=3+u*6;q.globalAlpha=.55*(1-u/1.3);q.drawImage(GLØD.røyk,(P.vis==='side'?12:4)+u*9+P.h[0]-r,P.h[1]-65-u*3-r,r*2,r*2);q.globalAlpha=1}}q.restore()}
// Går dyret mest innover eller mest mot oss, ses det bakfra eller forfra
const dyrVinkel=a=>a.går&&!(a.svar>t)&&!a.bærer&&!a.ærend?.d.båret&&abs(a.uy||0)>.72;
function dyret(q){const a=A.dyr;if(a.borte)return;const f=fs(a.y);let P,hopp=0;if(a.svar>t){P=dyrStill(HUND,HUND.katt?'sitte':'stå',t);P.u=sin(t*(HUND.katt?5:14))>0?'bjeff':'';if(!HUND.katt){P.hode=-.15+sin(t*14)*.06;P.hale=sin(t*20)*.4;hopp=abs(sin(t*7))*9}}else P=dyrStill(HUND,a.går?(a.løper?'løpe':'gå'):a.gjør,t);
  const c=HUND.cm/.4;q.save();q.translate(a.x,a.y);q.scale(f*a.dir,f);skygger.push([a,-36*c,-6,72*c,12]);q.translate(0,-hopp-(a.z||0));if(dyrVinkel(a))tegnVinkel(q,HUND,HUND.vinkel,a.uy>0,t,a.løper);else tegnDyr(q,HUND,P);if(a.har==='krone'&&a.gjør==='ligge'&&!a.går){const[x,y]={bichon:[62,-76],beagle:[64,-60],rottweiler:[68,-62],dachs:[64,-54]}[HUND.slag]||[66,-52];TING.krone.sett(q,x*HUND.cm,y*HUND.cm,.75+HUND.cm*.6)}if(a.bærer==='pølse')tegnPølse(q,114*HUND.cm,-(a.gjør==='ligge'&&!a.går?22:114)*HUND.cm,.15);if(a.ærend?.d.båret||a.bærer==='disk')sett(q,REDSKAP.disk,116*HUND.cm,(HUND.slag==='dachs'?-92:-116)*HUND.cm+sin(t*30)*1,.1);q.restore()}
// Spillet på skjermen: en liten hund som hopper over stokker
function spillskjerm(q,x,y,f,dir,feil){q.save();q.translate(x,y);q.scale(f*dir,f);q.transform(26/26,0,6/21,1,-13.6,-24.2);q.beginPath();q.rect(0,0,25,20);q.clip();if(feil){q.fillStyle='#b8322a';q.fillRect(0,0,25,20);q.strokeStyle='#fff';q.lineWidth=2.6;q.stroke(poly([[8,5],[17,15]],false));q.stroke(poly([[17,5],[8,15]],false));q.restore();return}q.fillStyle='#8fd0e6';q.fillRect(0,0,25,20);q.fillStyle='#ffe58a';q.fillRect(19,2.5,3,3);q.fillStyle='#5aa06a';for(let i=0;i<4;i++){q.beginPath();q.arc(((i*9-t*2)%36+36)%36-4,16,5,pi,0);q.fill()}q.fillStyle='#3f6b3a';q.fillRect(0,15.4,25,5);q.fillStyle='#7a4a2a';const X=25-(t*9%32);q.fillRect(X,13,2.4,2.6);const h=max(0,1-((X-6)/5)**2)*5.4;q.fillStyle='#b5632f';q.fillRect(5,12.2-h,4.6,2.4);q.fillRect(8.6,10.6-h,2.2,2.4);q.fillStyle='#fff';q.fillRect(5.2,14.4-h,1,1.2);q.fillRect(8.4,14.4-h,1,1.2);q.fillRect(5.6,12.2-h,1.5,1);q.restore()}
function ting(q,c,x,y,dir=1){c.sett(q,x,y,fs(y),dir<0)}
function draw(dt){const m=minutt(),E=LYS=finnLys(m);t+=dt;liv(dt,E,m);if(påVei()){tegnVei(E);return}mal(dt,E);kamera(dt);
  const ild=!REISE&&(nå==='bål'||nå==='kveldskode'||HIST?.h.viser==='bål'),nr=[...E.amb,...E.bunn].map(v=>Math.round(v/4)).join()+floor(E.lampe*20)+E.sent+ild+REISE?.dør+(KJ.ute?floor(uteNå()*12):'');if(nr!==lysNr){lysNr=nr;fargLag(E,ild)}
  const k=s*dpr,ox=(w/2-KAM.x*s)*dpr,oy=(h-VY1*s)*dpr,verden=q=>q.setTransform(k,0,0,k,ox,oy),hor=(oy/dpr)-118*s;
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';himmel(g,w,h,E,hor);
  verden(g);const lag=n=>g.drawImage(L.t[n],VX0,VY0,VX1-VX0,VY1-VY0),solX=(w*(.5+E.H/180*.62)-w/2)/s+KAM.x;if(STEDER[L.sted].vann){STEDER[L.sted].vann(g,E,solX);lag('fjernt');STEDER[L.sted].luft(g,E)}else{const is=L.år==='vinter';let r=g.createLinearGradient(0,-118,0,-54);r.addColorStop(0,rgb(mix(E.bunn,E.amb,.15)));r.addColorStop(1,rgb(is?mix(E.amb.map(v=>v*.9),'#b8cede',.3).map((v,i)=>v*E.amb[i]/255):mix(mix(E.bunn,E.topp,.6),[40,80,90].map((v,i)=>v*E.amb[i]/255),.45)));g.fillStyle=r;g.fillRect(VX0,-118.5,580,66);
  lag('fjernt');
  if(!is){const sx=solX;for(let i=0;i<90;i++){const q=(i*.6180339)%1,y=-116+58*q,x=VX0+((i*83.7+t*(2+q*3))%575),nær=abs(x-sx)<20+q*40&&E.h>-3;g.fillStyle=rgb(nær?mix('#fff6d0','#ffc880',E.gl):mix(E.bunn,'#ffffff',.3),(nær?.75:.2)*(.5+.5*sin(t*1.8+i*2.1)));g.beginPath();g.ellipse(x,y,2+q*9,.25+q*.5,0,0,2*pi);g.fill()}}}
  lag('leir');tegnBobil(g,E);
  // Lyset innenfra: rutene i vognen, eller hele teltduken
  const vindu=(x,y,a,b,f)=>{const r=g.createLinearGradient(x,y,x,y+b);r.addColorStop(0,`rgba(255,206,120,${f})`);r.addColorStop(1,`rgba(214,130,50,${f*.75})`);g.globalAlpha=1;g.fillStyle=r;g.beginPath();g.roundRect(x,y,a,b,6);g.fill()};
  if(E.lampe>.02&&!REISE){g.globalCompositeOperation='lighter';if(!E.sent)for(const r of KJ.ruter)vindu(...r,E.lampe*.66);if(KJ.ute){const r=g.createRadialGradient(318,-120,10,318,-110,270),f=E.lampe*(E.sent?.12:.5);r.addColorStop(0,rgb('#ffbe62',f));r.addColorStop(.5,rgb('#e08a34',f*.55));r.addColorStop(1,rgb('#b05a20',f*.12));g.fillStyle=r;g.fill(TELTBANE)}g.globalCompositeOperation='source-over'}
  // Figurer og ting tegnes for seg, og får samme lys som leiren
  if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}ag.setTransform(1,0,0,1,0,0);ag.clearRect(0,0,akt.width,akt.height);verden(ag);ag.lineCap=ag.lineJoin='round';
  const dør=REISE?REISE.dør&&!['vei','inn'].includes(REISE.fase):!E.sent||HVEM.map(n=>A[n]).some(a=>!a.borte&&abs(a.x-316)<60&&a.y<100);if(dør){const u=uteNå();if(KJ.ute){if(u>.01){ag.save();ag.translate(0,-2);ag.scale(1,u);ag.globalAlpha=kl(0,.3,u);TING.dør.sett(ag,0,2);ag.restore()}}else TING.dør.sett(ag,0,0);if(!KJ.ute&&u>.01){ag.save();ag.translate(0,-296);ag.scale(1,u);TING.markise.sett(ag,0,296);ag.restore()}}
  if(TING.bildør&&REISE&&(REISE.fase==='pakk'&&REISE.p>.85||REISE.fase==='ut'&&REISE.u<.7||REISE.fase==='opp'&&REISE.u<4.4))TING.bildør.sett(ag,0,0);
  const kø=[[38,()=>ting(ag,TING.stolB,226,50),[226,.02]],[38,()=>ting(ag,TING.stolB,424,50,-1),[424,.3]],[47,()=>{ting(ag,HIST?.h.viser==='bolle'&&TING.bordTomt||TING.bord,326,47);for(const a of[A.p0,A.p1])if(a.akt==='spill'){const f=fs(47),x=a.nr?296:356,d=a.nr?-1:1;TING.laptop.sett(ag,x,47-62*f,f,d<0);spillskjerm(ag,x,47-62*f,f,d)}if(HIST?.h.viser==='laptop'){const f=fs(47);TING.laptop.sett(ag,356,47-62*f,f);spillskjerm(ag,356,47-62*f,f,1,HIST.feil)}},[326,.16]],[57,()=>ting(ag,TING.stolF,226,50),[226,.02]],[57,()=>ting(ag,TING.stolF,424,50,-1),[424,.3]],[70,()=>ting(ag,TING.stokk,497,78)],[85,()=>{ting(ag,TING.bål,615,85);if(KAI(L.sted))skygger.push([{x:615,y:85,dir:1},-46,-8,92,18])}],
    ...STAFF.map(([x,y],i)=>[y-2,()=>{const M=MALER[i],H=!i&&HIST?.h.viser==='staffeli';if(!H&&(i?!(A.p1.akt==='male'&&A.p1.nr===1):!M.kø&&!AVT.some(a=>a.liker==='male'||a.også==='male')))return;ag.save();ag.translate(x,y);const f=fs(y);ag.scale(f,f);TING.staffeli.sett(ag,0,0);if(H&&HIST.bilde){const p=kl(0,6,t-HIST.malt);ag.fillStyle='#f3eee2';ag.fillRect(-29.5,-136,58,60.5);if(p>0){ag.globalAlpha=min(1,p*1.6);ag.drawImage(HIST.bilde,0,0,244,244*p,-29.5,-136,58,60.5*p);ag.globalAlpha=1}}else if(M.kø)ag.drawImage(M.c,-29.5,-136,58,60.5);else{ag.fillStyle='#f3eee2';ag.fillRect(-29.5,-136,58,60.5)}ag.restore()},[x,.1+i*.1]]),[12,()=>FERDIG.forEach((f,i)=>{const x=(KJ.bilder||[-2,44,190])[i];ag.save();ag.translate(x,14);ag.transform(1,0,-.08,1,0,0);ag.fillStyle='#8a6238';ag.fillRect(-2,-43,42,43);ag.drawImage(f,0,-41,38,39);ag.restore()}),[60,.08]],
    [118,()=>{if(HIST?.h.viser!=='gitar'&&![A.p0,A.p1].some(a=>a.akt==='gitar'&&!a.går))return;TING.hatt?.sett(ag,572,118,fs(118));skygger.push([{x:572,y:118,dir:1},-20,-5,42,9]);const u=HIST?.mynt?t-HIST.mynt:9;if(u<.8){const f=u/.8;ag.fillStyle='#f0c84a';ag.fill(el(lerp(634,572,f),lerp(-52,102,f*f)-sin(f*pi)*30,3.4,3.4*abs(cos(u*16))+.5))}}],
    [178,()=>tegnSyklister(ag)],
    [125,()=>{if(L.sted==='sydhav')tegnSkjell(ag)}],[162,()=>{if(L.sted==='sydhav')tegnKrabbe(ag)}],
    [48,()=>{if(L.sted==='oslo'&&HIST?.h.viser==='bolle')tegnMåke(ag)}],
    [44,()=>{if(!HAV(L.sted)||!SLOTT.p&&!(HIST?.h.viser==='slott'))return;ag.save();ag.translate(0,44);tegnSlott(ag,fs(44));ag.restore()}],
    [KURV[1],()=>{if(!AVT.some(a=>a.liker==='frisbee'||a.også==='frisbee')&&HIST?.h.viser!=='kurv')return;ag.save();ag.translate(...KURV);if(kurvRist>t)ag.rotate(sin(t*34)*.012*(kurvRist-t));const f=fs(KURV[1]);TING.kurv.sett(ag,0,0,f);ag.restore()},[KURV[0],.4]],
    ...[...[A.p0,A.p1].map(a=>a.fr?.disk),HIST?.disk].filter(d=>d&&!d.båret).map(d=>{const[x,y,z]=diskSted(d);return[y+(d.t>=1&&d.treff?1:0),()=>{const f=fs(y);REDSKAP.disk.sett(ag,x,y-z,f*1.15);skygger.push([{x,y,dir:1},-12,-3,24,6])}]}),
    [A.p0.y,()=>person(ag,A.p0,E)],[A.p1.y+.1,()=>person(ag,A.p1,E)],[A.dyr.y,()=>dyret(ag)]].sort((a,b)=>a[0]-b[0]);for(const q of kø){const p=q[2]?pakket(q[2][1]):1;if(p<.01)continue;if(p===1){q[1]();continue}
    // pakkes: tingen løftes bort til døra
    ag.save();const x=q[2][0],z=lerp(.35,1,p);ag.globalAlpha=min(1,p*2.5);ag.translate(lerp((KJ.last||[316])[0],x,p),lerp((KJ.last||[0,-20])[1],0,p)-sin(p*pi)*46);ag.scale(z,z);ag.translate(-x,0);q[1]();ag.restore()}
  for(const[a,...q]of skygger.splice(0)){const f=fs(a.y);g.save();g.translate(a.x,a.y);g.scale(f*a.dir,f);g.globalAlpha=.6;g.drawImage(GLØD.mørk,...q);g.restore()}
  farg(tmp,akt,ox,oy,k);
  // varm kant på siden mot solen eller bålet
  const kant=(dx,dy,f,a)=>{if(a<.05)return;ag.setTransform(1,0,0,1,0,0);ag.globalCompositeOperation='destination-out';ag.drawImage(akt,dx,dy);ag.drawImage(akt,dx,dy);ag.drawImage(akt,dx*.5,dy*.5);ag.globalCompositeOperation='source-in';ag.fillStyle=rgb(f);ag.fillRect(0,0,akt.width,akt.height);ag.globalCompositeOperation='source-over';g.globalCompositeOperation='screen';g.globalAlpha=a;g.drawImage(akt,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0);const sd=E.H<0?1:-1;if(E.dag>.15)kant(sd*k*1.1,k*.7,mix('#fff4d6','#ffb765',E.gl),.28+.5*E.gl);else if(ild)kant(-k*1.1,k*.4,'#ff9a48',.5);
  verden(g);if(ild)flamme(g,615,KAI(L.sted)?54:85,fs(85)*(KAI(L.sted)?1.2:1.45));else if(E.dag>.1)damp(g,615,KAI(L.sted)?44:70,3,.35);if(nå!=='natt'&&!REISE)damp(g,300,47-92*fs(47),1.1);
  lag('foran');
  // lys i mørket
  g.globalCompositeOperation='lighter';const n=E.lampe,fl=.9+.06*sin(t*9)+.05*sin(t*23);if(n>.02){STEDER[L.sted].lys?.(g,E,n);
    if(!E.sent){if(dør){glød('varm',333,-160,150,n*.4*(KJ.ute?uteNå():1))}else if(!REISE&&KJ.dørrute)vindu(...KJ.dørrute,n*.72);if(!REISE&&L.kjt==='bobil')glød('varm',470,-190,60,n*.35);if(uteNå()===1)for(const[x,y]of LYSPÆRER){glød('gul',x,y,5,n);glød('varm',x,y,24,n*.6)}}else{if(!dør&&KJ.dørrute)vindu(...KJ.dørrute,n*.16)}
    for(const a of[A.p0,A.p1])if(!a.går&&!a.borte&&SKJERM.includes(a.akt))glød('blå',a.x+a.dir*50,-60,80,n*.55);if(HIST?.h.viser==='laptop')glød(HIST.feil?'ild':'blå',374,-60,80,n*.5)}
  else if(uteNå()===1)for(const[x,y]of LYSPÆRER)glød('gul',x,y,4,.5*(1-E.sent));
  if(ild){glød('ild',615,55,190*fl,.14+.22*n);glød('varm',615,62,70*fl,.12+.14*n)}g.globalAlpha=1;
  if(E.gl*E.dag>.12&&E.h>0){g.setTransform(dpr,0,0,dpr,0,0);const x=w*(.5+E.H/180*.62),y=hor-(E.h/58)*hor;g.globalAlpha=E.gl*.3;g.drawImage(GLØD.varm,x-w*.8,y-w*.8,w*1.6,w*1.6);g.globalAlpha=1}
  g.globalCompositeOperation='source-over';g.setTransform(dpr,0,0,dpr,0,0);
  if(nå==='natt'&&A.p0.borte&&!REISE){verden(g);g.font='700 13px system-ui';g.fillStyle='#dfe6ff';for(let i=0;i<3;i++){const f=(t*.22+i/3)%1;g.globalAlpha=sin(f*pi)*.8;g.fillText('z',330+f*24+sin(f*7)*4,-300-f*46)}g.globalAlpha=1;g.setTransform(dpr,0,0,dpr,0,0)}
  if(HIST)visBildet(g,ox/dpr+-222*s,oy/dpr-140*s);sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';g.textAlign='center';for(const q of sier){const a=A[q.a];if(a.borte)continue;const f=fs(a.y),X=max(24,min(w-24,ox/dpr+a.x*s)),y=oy/dpr+(a.y-(q.a==='dyr'?(HUND.slag==='dachs'?142:172)*HUND.cm+8+(a.z||0):SETE[a.still]&&!a.går?152-(1-a.sk)*90:194*a.sk+4)*f)*s;boble(q.tekst,X,y,min(1,(q.til-t)*3))}STEDER[L.sted].prat?.((T,x,y)=>{const X=ox/dpr+x*s;if(X>40&&X<w-40)boble(T,X,oy/dpr+y*s,1)});slør()}

// ---- Skjerm, berøring og valg ----
let maksTetthet=2,treg=0,antall=0; // blir bildene for trege, tegnes de litt grovere
function mål(){dpr=min(devicePixelRatio||1,maksTetthet);w=innerWidth;h=innerHeight;s=max(h/800,w/(VX1-VX0));c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);return s*dpr}
let bygdFor=0,vent;addEventListener('resize',()=>{const q=mål();clearTimeout(vent);vent=setTimeout(()=>{if(q>bygdFor*1.25||q<bygdFor*.6){bygdFor=q;bygg()}},300)});
let ned=null;c.addEventListener('pointerdown',e=>{ned={x:e.clientX,k:KAM.x,flyttet:false};c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(!ned)return;const d=e.clientX-ned.x;if(abs(d)>8)ned.flyttet=true;if(ned.flyttet){const W=w/s;if(W<VX1-VX0)KAM.x=max(VX0+W/2,min(VX1-W/2,ned.k-d/s));KAM.hånd=t+20}});
const replikk=n=>{const S=O.sier,v=l=>l[floor(Math.random()*l.length)];if(n==='dyr')return v(HUND.katt?S.katt:S.hund);const a=AVT[A[n].i];if(a.navn&&Math.random()<.3)return S.navn(a.navn);return v(S[A[n].akt]&&Math.random()<.65?S[A[n].akt]:barnet(A[n].i)?S.barn:S.voksen)};
function svar(n){if(HIST||REISE)return;const a=A[n];a.svar=t+2.6;sier=[...sier.filter(q=>q.a!==n),{a:n,tekst:replikk(n),til:t+2.6}]}
c.addEventListener('pointerup',e=>{if(ned&&!ned.flyttet){const X=(e.clientX-w/2)/s+KAM.x,Y=VY1-(h-e.clientY)/s;for(const n of['dyr','p1','p0']){const a=A[n],f=fs(a.y);if(!a.borte&&abs(X-a.x-(n==='dyr'?0:a.dir*10))<(n==='dyr'?max(40,110*HUND.cm):38)*f&&Y<a.y+14&&Y>a.y-(n==='dyr'?max(50,160*HUND.cm):182*a.sk)*f){svar(n);break}}}ned=null});c.addEventListener('pointercancel',()=>ned=null);
const spol=på=>{spoler=på;if(på&&offset===null)offset=minutt();$('spol').setAttribute('aria-pressed',på)};$('t').oninput=()=>{spol(false);offset=+$('t').value};$('nå').onclick=()=>{spol(false);offset=null};$('spol').onclick=()=>spol(!spoler);
let sist=0,tekst='';function løkke(ts){requestAnimationFrame(løkke);const dt=min(.05,(ts-sist)/1000||0);sist=ts;if(!klarNå){treg=antall=0;return}treg+=dt;if(++antall===90){if(treg/90>.036&&dpr>1){maksTetthet=max(1,dpr-.5);mål()}treg=antall=0}if(spoler)offset=(offset+dt*24)%1440;if(!REISE&&(L.år!==årstid(L.sted)||L.sted!==SET.plass||L.kjt!==SET.bil)){if(L.år!==årstid(L.sted)||L.kjt!==SET.bil||!startReise()){bygg();return}}draw(dt);
  const m=floor(minutt());videre(m);const x=String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');if(x!==tekst){tekst=x;$('tid').textContent=x;$('tv').textContent=x;$('t').value=m}$('tid').hidden=!SET.klokke}
// Reis videre hver morgen klokken ti, hvis det er valgt
let sistM=null;function videre(m){if(SET.videre&&!REISE&&sistM!==null&&sistM<600&&m>=600&&m<630){const l=Object.keys(STEDER);SET.plass=l[(l.indexOf(SET.plass)+1)%l.length];husk();lerretTekst();if(!$('panel').hidden){tegnSteder();tegnHistorier()}}sistM=m}
let lås=null;const våken=async()=>{try{if(document.visibilityState==='visible'&&(!lås||lås.released))lås=await navigator.wakeLock.request('screen')}catch{}};document.addEventListener('visibilitychange',våken);c.addEventListener('pointerup',våken);
