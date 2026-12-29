// Leiren lever: lys etter sol og klokke, to personer og et kjæledyr som finner på ting.
// Verden måles i cm. x=0 er bak på bobilen, y=0 er bakken ved hjulene, og y øker mot oss.
const TELTBANE=new Path2D(TELTFORM);
const $=id=>document.getElementById(id),VX0=V.x0/K-BX/K,VX1=(V.x1-BX)/K,VY0=(V.y0-G0)/K,VY1=(V.y1-G0)/K;
const les=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},husk=()=>{try{localStorage.setItem('tur-valg',JSON.stringify(SET))}catch{}};
const BYER={Oslo:[59.91,10.75],Bergen:[60.39,5.32],Trondheim:[63.43,10.4],'Tromsø':[69.65,18.96],København:[55.68,12.57]};
// Slik er det første gang appen åpnes på en enhet. Senere gjelder det som er valgt i menyen
const FØRSTE=!les('tur-valg',null),SET={gjør:'auto',år:'auto',sted:'Oslo',klokke:true,...(FØRSTE?{plass:'skog',bil:'bobil',dyr:'bichon',nyheter:true,nyhetstype:'lokalt',fylke:'agder'}:{}),...les('tur-valg',{})};if(!BYER[SET.sted]&&SET.sted!=='her')SET.sted='her';if(!STEDER[SET.plass])SET.plass='skog';if(!KJT[SET.bil])SET.bil='bobil';
SET.avatarer=START.map((_,i)=>rens(SET.avatarer?.[i],i));if(lagKode(SET.avatarer)===FØR)SET.avatarer=START.map((_,i)=>rens(undefined,i));if(!Array.isArray(SET.med)||SET.med.length!==2||SET.med[0]===SET.med[1]||!SET.med.every(i=>[0,1,2,3].includes(i)))SET.med=[0,1];if(SET.dyr==='sort')SET.dyr='dachs';if(!DYRSLAG.includes(SET.dyr))SET.dyr='beagle';
// En privat lenke (…/tur/#TUR1.…) setter opp figurene første gang. Det etter # sendes aldri til nettstedet.
// Figurer som er endret på enheten, blir ikke overskrevet, og lenken brukes bare en gang
{let k='';try{k=location.hash.slice(1).replace(/%7E/gi,'~')}catch{}const l=k.startsWith(KODE+'.')&&SET.lenke!==k?lesKode(k):null;if(l&&(FØRSTE||lagKode(SET.avatarer)===lagKode(START.map((_,i)=>rens(undefined,i))))){SET.avatarer=l.map(rens);SET.lenke=k}}husk();
const HVEM=['p0','p1','dyr'];let AVT=[];// avatarene som er med nå

// ---- Tid og lys ----
let offset=null,spoler=false;const DAGNR={vinter:[0,15],vår:[4,5],sommer:[6,5],høst:[9,5]};
const minutt=()=>{const d=new Date;return offset??d.getHours()*60+d.getMinutes()+d.getSeconds()/60};
// På sydhavsøya, Mars og månen er det alltid sommer, og på Nordpolen alltid vinter. I Hongkong er vinteren som en vår
// Breddegraden der sola ikke følger byen som er valgt i menyen
const BREDDE={sydhav:-17.5,mars:-5,manen:-17.5,nordpol:78,hongkong:22.3,london:51.5};
const årstid=(sted=SET.plass)=>sted==='hongkong'?årHK(årstidNå(sted)):årstidNå(sted),årstidNå=sted=>{if(KLIMA[sted])return'sommer';if(sted==='nordpol')return'vinter';if(ÅRSTID[SET.år])return SET.år;const m=new Date().getMonth();return m===11||m<3?'vinter':m<5?'vår':m<8?'sommer':'høst'};
function sol(m){const n=new Date,d=DAGNR[SET.år]?new Date(n.getFullYear(),...DAGNR[SET.år]):n,[la,lo]=BREDDE[L?.sted??SET.plass]!==undefined?[BREDDE[L?.sted??SET.plass],-new Date(n.getFullYear(),0,1).getTimezoneOffset()/4]:solsted(),r=pi/180,N=(d-new Date(d.getFullYear(),0,1))/864e5,de=(L?.sted??SET.plass)==='nordpol'?r:-23.44*cos((N+10)/365*2*pi)*r,B=(N-81)/365*2*pi,eq=9.87*sin(2*B)-7.53*cos(B)-1.5*sin(B);
  let H=(m+d.getTimezoneOffset()+4*lo+eq)/4-180;H=((H+540)%360)-180;const h=Math.asin(sin(la*r)*sin(de)+cos(la*r)*cos(de)*cos(H*r))/r;return{h,H}}
let LYS={};
function finnLys(m){const s=sol(m),dag=kl(-9,7,s.h),gl=Math.exp(-(((s.h-1.5)/6)**2)),v=(L?.år??årstid())==='vinter',syd=(L?.sted??SET.plass)==='sydhav';
  const topp=mix(mix('#0a1230',syd?'#2583c6':'#3f86b5',dag),syd?'#7a4a90':'#5a5288',gl*.55),bunn=mix(mix('#1d2c55',v?'#cfdfe6':syd?'#bfe9ee':'#cbe2e2',dag),syd?'#ffa874':'#ffc07c',gl*.85);
  let amb=mix(mix([56,70,118],[255,253,246],dag),[255,206,160],gl*.5*dag);const lampe=1-kl(.25,.7,dag),sent=(m>=1380||m<390)&&!HIST&&!REISE;
  // På månen er himmelen svart hele døgnet, for der er det ingen luft
  if((L?.sted??SET.plass)==='manen')return{...s,dag,gl:0,topp:hex('#020308'),bunn:hex('#0a0c16'),amb:mix([84,98,146],[255,255,252],dag),lampe,sent,natt:1-dag,måne:1};
  // På Mars er himmelen gulbrun om dagen, og blå der solen går ned
  if((L?.sted??SET.plass)==='mars')return{...s,dag,gl,topp:mix(mix('#07070f','#b9805a',dag),'#56608c',gl*.65),bunn:mix(mix('#241a26','#efc39a',dag),'#7dbcf6',gl*.95),amb:mix(mix([66,62,96],[255,243,226],dag),[196,206,236],gl*.55*dag),lampe,sent,natt:1-dag,mars:1};
  return skylys({...s,dag,gl,topp,bunn,amb,lampe,sent,natt:1-dag})}

// ---- Lagene ----
const LAG=['fjernt','leir','bil','ute','foran'];
let L=null,D=0,PERS={},HUND=null,s=1,s0=1,zoom=1,tett=1,w=0,h=0,dpr=1,klarNå=false;const c=$('c'),g=c.getContext('2d'),akt=mk(1,1),ag=akt.getContext('2d'),tmp=mk(1,1),tg=tmp.getContext('2d');
const pause=()=>new Promise(r=>setTimeout(r,0));let byggNr=0;
async function bygg(){const nr=++byggNr,sted=SET.plass,år=årstid(),Å=ÅRSTID[år],vinter=!!Å.snø;if(REISE&&REISE.fase!=='tunnel')sluttReise();klarNå=false;const kjt=SET.bil;KJ=KJT[kjt];if(!REISE){$('vent').hidden=false;$('vent').style.opacity=1}await pause();await pause();
  const d=min(sqrt((TAP.spar?2e6:3.6e6)/((VX1-VX0)*(VY1-VY0))),s0*dpr*1.05),steg=[()=>N.fjernt=STEDER[sted].fjernt(d,Å),()=>N.leir=lagLeir(d,Å,sted,år),()=>{N.bil=lagBil(d,Å,sted);N.ute=lagUte(d,Å);[N.bilS,N.uteS]=lagSkygger(d,Å)},()=>N.foran=STEDER[sted].foran(d,Å,år),()=>lagTing(d,sted),()=>lagUr(d,sted,vinter),()=>{lagRedskap(d*1.4);lagFyrting(d*1.4);if(ROM(sted))lagMarsredskap(d*1.4);if(sted==='manen')lagMåneting(d*1.4)}],N={år,sted,kjt,t:{}},P={};
  const F=folkesteg(vinter,P,KLIMA[sted]||'');steg.push(...F);
  seed=7;for(const f of steg){f();await pause();if(nr!==byggNr)return}
  if(L&&L.sted!==sted){if(HIST)ryddHistorie();for(const M of MALER)M.kø=null;SLOTT.p=SLOTT.flat=0;nå=''}L=N;D=d;taFolk(P);for(const n of LAG)L.t[n]=mk(L[n].width,L[n].height);lagGlød();lysNr='';klarNå=true;merkBilder();$('vent').style.opacity=0;setTimeout(()=>{if(klarNå)$('vent').hidden=true},800)}
// iPad kan kaste de ferdige bildene når det er lite minne eller appen har ligget i bakgrunnen. Da blir de gjennomsiktige.
// Derfor ser appen etter ett punkt i hvert av dem, og tegner alt på nytt når noe er borte
const TAP={merker:[],sist:-1e9,ganger:0,spar:false,øye:null};
function synlig(c,x,y){const q=TAP.øye??=mk(1,1).getContext('2d',{willReadFrequently:true});q.globalCompositeOperation='copy';q.drawImage(c,x,y,1,1,0,0,1,1);return q.getImageData(0,0,1,1).data[3]>200}
function merkBilder(){const l=[L.leir,L.fjernt,L.bil,GLØD.tåke];TAP.merker=l.flatMap(c=>{for(const[u,v]of[[.5,.95],[.5,.5],[.4,.6],[.6,.4]]){const x=floor(c.width*u),y=floor(c.height*v);if(synlig(c,x,y))return[[c,x,y]]}return c===L.leir?[[c,floor(c.width/2),floor(c.height*.95)]]:[]})}
function sjekkBilder(){if(!klarNå||document.hidden||!TAP.merker.length||TAP.merker.every(m=>synlig(...m)))return;const n=performance.now();if(n-TAP.sist<8e3*2**min(TAP.ganger,5))return;
  // Skjer det igjen kort tid etter, brukes mindre minne
  if(n-TAP.sist<6e5){TAP.spar=true;TAP.ganger++}else TAP.ganger=0;TAP.sist=n;glemBilder();if(REISE)sluttReise();bygg().then(visVær);if(!$('rediger').hidden)tegnFigur();tegnHvem();tegnDyrvalg()}
function glemBilder(){korn.glem();VEI=SK=JORD=NLYS=FIG=null;måneNr=mlSist=vSist='';for(const l of[bilder,dyrebilde])for(const k in l)delete l[k];for(const M of MALER){M.kø=null;M.p=0}FERDIG.length=0;TAP.øye=null}
// Personene og dyret kan byttes uten at skogen tegnes på nytt
function folkesteg(vinter,P,klima=KLIMA[L?.sted]||''){const k=s0*dpr*tett;P.valg=SET.med.map(i=>SET.avatarer[i]);P.slag=SET.dyr;const l=P.valg.map((a,i)=>()=>{seed=21+i;const T=tolk(a,vinter,klima);P['p'+i]=lagPerson(T,min(4*tett,k*1.4*bl(T,.8,1)))});l.push(()=>{seed=31;P.dyr=lagDyr(P.slag,min(2.2*tett,k*STIL[P.slag].cm*1.6||k*.64),.45);P.dyr.rom=klima==='rom'},()=>{seed=33;P.dyr.vinkel=lagVinkel(P.slag,min(2.2*tett,k*STIL[P.slag].cm*1.6||k*.64),.45)});return l}
function taFolk(P){const nye=!PERS.valg||P.slag!==PERS.slag||P.valg.some((a,i)=>a!==PERS.valg[i]||a.liker!==AVT[i]?.liker||a.også!==AVT[i]?.også||a.kjønn!==AVT[i]?.kjønn);PERS=P;HUND=P.dyr;AVT=P.valg.map(a=>({...a}));for(const i of[0,1]){delete blend['p'+i];A['p'+i].sk=P['p'+i].skala}if(nye){if(HIST)ryddHistorie();nå='';A.dyr.til=0;A.dyr.gjør='sitte';A.dyr.ærend=null}}
let folkNr=0;async function byggFolk(){const nr=++folkNr,b=byggNr,P={};for(const f of folkesteg(L?.år==='vinter',P)){f();await pause();if(nr!==folkNr||b!==byggNr)return}if(klarNå)taFolk(P)}
const GLØD={};function lagGlød(){const f=(n,farge,a=1)=>{const q=GLØD[n]=mk(128,128),x=q.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);for(const[p,v]of[[0,1],[.18,.62],[.45,.22],[.75,.05],[1,0]])r.addColorStop(p,rgb(farge,v*a));x.fillStyle=r;x.fillRect(0,0,128,128)};f('varm','#ffb45c');f('ild','#ff6a1c');f('kjerne','#ffb044');f('gul','#ffe9a8');f('blå','#9cc4ff');f('røyk','#e6e6ea',.5);f('sol','#fff0c4');f('mørk','#120c1c',.75);
  GLØD.tåke=mk(256,128);{const x=GLØD.tåke.getContext('2d');x.scale(2,1);const r=x.createRadialGradient(64,64,0,64,64,64);for(const[p,v]of[[0,.9],[.4,.55],[.75,.14],[1,0]])r.addColorStop(p,rgb('#eef2f4',v));x.fillStyle=r;x.fillRect(0,0,128,128)}
  GLØD.sky=[0,1,2].map(i=>sprite(260,110,2,130,70,q=>{for(let j=0;j<16;j++){const x=rr(-90,90),b=1-abs(x)/110;blob(q,el(x,-rr(0,34)*b,rr(16,34),rr(9,18)*b+5),'#ffffff',.5,7)}blob(q,el(0,6,92,7),'#b9c4d2',.5,6)}));
  GLØD.skygrå=GLØD.sky.map(S=>sprite(260,110,2,130,70,q=>{S.sett(q,0,0,1);q.globalCompositeOperation='source-in';const r=q.createLinearGradient(0,-60,0,16);r.addColorStop(0,'#a3adb6');r.addColorStop(1,'#66717c');q.fillStyle=r;q.fillRect(-130,-70,260,110)}))}
const lk=mk(173,100),lg=lk.getContext('2d');let lysNr='';
function lyskart(q,E,ild){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.fillStyle=rgb(E.amb);q.fillRect(0,0,173,100);q.globalCompositeOperation='lighter';const S=173/(VX1-VX0);q.setTransform(S,0,0,S,-VX0*S,-VY0*S);
  const lys=(x,y,a,b,f,k)=>{if(k<.02)return;q.save();q.translate(x,y);q.scale(a,b);const r=q.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,rgb(f,k));r.addColorStop(.35,rgb(f,k*.5));r.addColorStop(1,rgb(f,0));q.fillStyle=r;q.fillRect(-1,-1,2,2);q.restore()};
  const n=E.lampe*(REISE&&!REISE.dør?0:KJ.ute?uteNå():1);if(!E.sent){lys(334,-160,340,270,'#ffc27a',n*.95);lys(316,60,300,80,'#ffb868',n*.6)}else lys(332,-190,120,90,'#ffb060',n*.35);for(const[x,y]of STEDER[L.sted].lykter||[]){lys(x,y-250,230,230,'#ffc27a',E.lampe*.6);lys(x,y+20,210,60,'#ffb868',E.lampe*.5)}if(ild){lys(615,60,360,260,'#ff9a4c',n);lys(615,85,190,90,'#ffb060',n*.35)}}
function farg(ut,inn,ox,oy,k){const q=ut.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(inn,0,0);q.globalCompositeOperation='multiply';q.setTransform(k,0,0,k,ox,oy);q.imageSmoothingEnabled=true;q.drawImage(lk,VX0,VY0,VX1-VX0+3,VY1-VY0+3);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.drawImage(inn,0,0);q.globalCompositeOperation='source-over'}
function fargLag(E,ild){lyskart(lg,E,ild);for(const n of LAG){const[x,y]=n==='bil'?KJ.boks:n==='ute'?UTEB:[VX0,VY0];farg(L.t[n],L[n],-x*D,-y*D,D);if(n==='fjernt'){const q=L.t[n].getContext('2d');atop(q,()=>{q.fillStyle=rgb(E.bunn,lerp(STEDER[L.sted].dis??.34,.94,max(VNÅ.tåke*.92,VNÅ.regn*.3,VNÅ.snø*.4)));q.fillRect(0,0,L.t[n].width,L.t[n].height)})}}}

// ---- Hva de gjør ----
// Hver aktivitet har to plasser: stilling, x, y og retning
const PL={kaffe:[['kaffe',112,64,1],['sitteKaffe',226,50,1]],slott:[['grave',-62,50,1],['grave',62,50,-1]],spill:[['kode',424,50,-1],['kode',226,50,1]],ipad:[['ipad',226,50,1],['ipad',424,50,-1]],male:[['male',-150,76,-1],['male',-318,104,-1]],gitar:[['gitar',478,84,1],['gitar',478,84,1]],fiske:[['fiske',-64,-30,-1],['fiske',-200,-34,-1]],foto:[['foto',-40,122,-1],['foto',50,130,-1]],frisbee:[['frisbee',130,124,1],['frisbee',30,128,1]],bål:[['rake',712,90,-1],['sitteBål',478,84,1]],inne:[['inne',316,8,1],['inne',316,8,1]],tur:[['tur',-600,112,-1],['tur',-600,112,-1]]};
const STAFF=[[-222,70],[-390,98]],KURV=[775,84],SKJERM=['spill','ipad'],PLANER=['kaffe','tur','jobb','bål','kveldskode','natt'];
function planlagt(m,E){if(PLANER.includes(SET.gjør))return SET.gjør;const G=planen(m,E);return(G==='bål'||G==='kveldskode')&&vått()?'kaffe':G}
function planen(m,E){if(m>=1380||m<420)return'natt';if(m<540)return'kaffe';if(m<600)return'tur';const mørkt=E.dag<.3;if(m>=1200&&m<1260)return'kveldskode';if(mørkt||m>=1080)return'bål';if(m>=720&&m<780)return'kaffe';return m>=990?'tur':'jobb'}
// Hver tredje bolk på 40 minutter gjør de det de også er med på
const lyst=(i,m)=>{const a=AVT[i],l=a.også!=='ingen'&&floor(m/40)%3===(i?0:2)?a.også:a.liker;return ROM(SET.plass)&&l==='fiske'?'foto':l};
const barnet=i=>['gutt','jente'].includes(AVT[i].kjønn);
const oppgaver=(G,m)=>G==='jobb'||G==='tur'?iTørrvær(oppgavene(G,m)):oppgavene(G,m);
function oppgavene(G,m){if(G==='natt')return['inne','inne'];if(G==='kaffe'||G==='bål')return[G,G];if(G==='jobb'){const u=[lyst(0,m),lyst(1,m)];if(HAV(SET.plass)&&årstid()!=='vinter'&&floor(m/40)%3===1)u[barnet(1)&&!barnet(0)?1:0]='slott';if(KAI(SET.plass)&&floor(m/40)%3===1)u[barnet(0)&&!barnet(1)?1:0]='gitar';return u}if(G==='kveldskode')return[0,1].map(i=>SKJERM.includes(AVT[i].liker)?AVT[i].liker:'bål');const g=m>=720?1:0,u=['tur','tur'];u[1-g]=m<720?'kaffe':lyst(1-g,m);return u}
function plasser(o){const u=[0,1].map(i=>o[i]===o[1-i]?i:0);if(o[0]===o[1]&&['kaffe','bål'].includes(o[0])&&barnet(0)&&!barnet(1))u.reverse();else if(o[0]!==o[1])for(const i of[0,1])if(o[i]==='kaffe'||o[i]==='bål')u[i]=1;return o.map((n,i)=>[n,...PL[n][u[i]],u[i]])}
const fs=y=>1.12+.0033*y,A={p0:{n:'p0',i:0,x:112,y:64,dir:1,sk:1},p1:{n:'p1',i:1,x:226,y:50,dir:1,sk:1},dyr:{n:'dyr',x:20,y:104,dir:1,gjør:'sitte',til:0}};let nå='',opptatt='',t=0,sier=[];
// Gangveier: ut og inn av døra går de rundt bordet, og til vannet går de mellom staffeliet og bobilen
const vei=(x,y,dir=0)=>y<30&&x>100?[...(abs(x-316)<9?[[312,24]]:[]),[165,22],[165,118]]:y<0?[[-64,-30],[-64,118]]:y<100?[[x-14*dir,118]]:[];
function send(a,P,straks){a.akt=P[0];a.still=P[1];a.nr=P[5];a.vei=[];a.fr=null;a.sluttdir=P[4];if(a.nede?.s&&sete(P[1])&&hypot(a.x-P[2],a.y-P[3])<3){a.dir=P[4];return}if(straks){a.nede=null;a.reis=0;delete blend[a.n];delete VEND[a.n];a.x=P[2];a.y=P[3];a.dir=P[4];a.borte=P[0]==='inne';return}a.vei=rute(a,P[2],P[3])}
function nyPlan(G,straks,m=minutt()){nå=G;const o=oppgaver(G,m);opptatt=o.join();plasser(o).forEach((P,i)=>{const a=A['p'+i];if(straks||a.akt!==P[0]||a.nr!==P[5])send(a,P,straks)});if(straks)A.dyr.borte=G==='natt';A.dyr.til=0;A.dyr.ærend=null}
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
    case'kaste':if(t>F.til)F.fase='ser';break;case'jubel':case'bom':if(t>F.til){gå(d.treff?KURV[0]-58:d.b[0]+43*fs(d.b[1])*a.sk*(a.x>d.b[0]?1:-1),d.treff?114:d.b[1]);F.fase='hent'}break;
    case'hent':a.dir=(d.treff?KURV[0]:d.b[0])<a.x?-1:1;neste('bøye',d.treff?.65:1.05);break;case'bøye':if(t>F.til){const tr=d.treff;F.disk=null;if(tr){a.vei=[F.utslag];a.sluttdir=1;F.fase='tilbake'}else neste('sikte',1.5)}break;
    case'tilbake':neste('sikte',2);break;case'venter':case'ta':if(t>F.til){A.dyr.ærend=null;if(d.båret){d.b=[A.dyr.x,a.y,1];d.av=null}d.båret=false;F.fase='bom'}}}
// Hunden henter disken, og er veldig fornøyd med seg selv
// Den løper bort, bukker seg og tar disken i munnen, løfter hodet, og bærer den tilbake til en utstrakt hånd
const rekkevidde=(P,y)=>(munn(HUND,P)[0]+8)*fs(y),diskIMunn=a=>{const M=munn(HUND,blend.dyr||dyrStill(HUND,'stå',t)),f=fs(a.y);return[a.x+a.dir*(M[0]+8)*f,a.y-(a.z||0)+M[1]*f]};
function hent(a,dt){const e=a.ærend,p=e.til,d=e.d,fram=(x,y,dir,fart)=>{a.løper=true;a.sluttdir=dir;a.vei=[[x,y]];flytt(a,dt,fart);if(a.vei.length)return false;a.løper=a.går=false;a.sluttdir=0;return true};
  if(p.fr!==e.F||e.F.disk!==d){a.ærend=null;a.vei=[];a.løper=a.går=false;a.gjør='stå';return}
  if(!d.båret){const y=d.b[1]+2,S=e.side??=d.b[0]>720||a.x<d.b[0]?-1:1;if(!e.tar){if(fram(d.b[0]+S*rekkevidde(dyrStill(HUND,'plukke',0),y),y,-S,270)){e.tar=t;a.gjør='plukke'}}else if(t-e.tar>.8){d.båret=t;a.gjør='stå'}return}
  if(t-d.båret<.5)return;
  // Helt til høyre er det ikke plass til hunden, så der snur den som venter seg inn mot leiren
  if(!e.gir){if(p.x>690)p.dir=-1;if(fram(p.x+p.dir*(40*fs(p.y)*p.sk+rekkevidde(dyrStill(HUND,'stå',0),p.y+2)),p.y+2,-p.dir,190)){e.gir=t;a.gjør='stå';e.F.fase='ta';e.F.til=t+3}return}
  if(t-e.gir>.85){e.F.disk=null;e.F.fase='sikte';e.F.til=t+2;a.ærend=null;a.gjør='sitte';a.til=t+6;kom(a,O.sier.hund)}}
const FRSTILL={sikte:'sikte',svinge:'svinge',kaste:'kaste',jubel:'jubel',bøye:'bøye',ta:'ta',ser:'se',bom:'se',venter:'se',hent:'se',tilbake:'se'};
function diskSted(d){const f=d.t,x=lerp(d.a[0],d.b[0],f),y=lerp(d.a[1],d.b[1],f)+sin(f*pi)*d.sving;return[x,y,lerp(d.a[2],d.b[2],f)+sin(f*pi)*d.bue]}
const rand=(a,b)=>a+(b-a)*Math.random();
function liv(dt,E,m){if(REISE){reiseliv(dt);return}if(HIST){fortell(dt);return}kanskjeHistorie();if(!HIST)kanskjeKjært();if(!HIST)kanskjeNytt();if(HIST)return;const G=planlagt(m,E);if(G!==nå)nyPlan(G,!nå||spoler,m);else if((G==='jobb'||G==='tur')&&oppgaver(G,m).join()!==opptatt)nyPlan(G,spoler,m);
  for(const n of['p0','p1']){const a=A[n];if(a.svar>t){a.går=false;if(a.fr?.disk?.t<1)frisbee({...a,vei:[]},dt);continue}if(a.akt==='frisbee'&&(a.fr||!a.vei?.length)){frisbee(a,dt);continue}flytt(a,dt,98);if(!a.vei?.length){if(a.akt==='inne')a.borte=true;if(a.akt==='tur'){if(!a.borte){a.borte=true;a.hjem=t+7}else if(t>a.hjem){a.vei=[[250,118],[-600,118]];a.sluttdir=-1}}}}
  dyreliv(dt)}

// ---- Maleriet: strøkene henter fargene fra landskapet slik det ser ut nå ----
const MALER=[0,1].map(()=>({c:mk(122,122),p:0,kø:null})),FERDIG=[];
function motiv(E){const q=mk(122,122),x=q.getContext('2d'),k=122/270;himmel(x,122,122,E,122*.62,true);x.setTransform(k,0,0,k,470*k,262*k);x.fillStyle=rgb(mix(E.bunn,E.måne?'#7d7e86':E.mars?'#a85a34':'#4f8a92',.55));x.fillRect(-480,-118,300,L.sted==='skog'?66:84);for(const n of['fjernt','leir']){x.drawImage(L.t[n],VX0,VY0,VX1-VX0,VY1-VY0)}
  const d=x.getImageData(0,0,122,122).data,l=[];for(let i=0;i<1500;i++){const f=i/1500,X=Math.random()*122,Y=Math.random()*122,j=(floor(Y)*122+floor(X))*4;l.push([X,Y,lerp(11,1.6,f**.5),[d[j],d[j+1],d[j+2]].map((v,q,l)=>v*(q?l.f:l.f=rand(.86,1.16))),rand(-.5,.5)])}return l}
function mal(dt,E){if(nå==='natt'&&!HIST)SLOTT.p=SLOTT.flat=0;else if([A.p0,A.p1].some(a=>a.akt==='slott'&&!a.går&&!a.vei?.length))SLOTT.p=min(1,SLOTT.p+dt/110);for(const n of['p0','p1'])malEn(MALER[A[n].nr||0],A[n],dt,E)}
function malEn(MAL,a,dt,E){if(!lysNr||a.akt!=='male'||a.går||a.vei?.length||E.dag<.12)return;const x=MAL.c.getContext('2d');if(!MAL.kø){MAL.kø=motiv(E);MAL.p=0;x.fillStyle='#f3eee2';x.fillRect(0,0,122,122);x.strokeStyle='rgba(70,64,60,.5)';x.lineWidth=.8;for(const y of[52,58,76]){x.beginPath();for(let i=0;i<=122;i+=6)x.lineTo(i,y+sin(i*.13+y)*5);x.stroke()}}
  const før=floor(MAL.p*1500);MAL.p=min(1,MAL.p+dt/150);x.lineCap='round';for(let i=før;i<floor(MAL.p*1500);i++){const[X,Y,b,f,v]=MAL.kø[i];x.strokeStyle=rgb(f,.88);x.lineWidth=b;x.beginPath();x.moveTo(X-cos(v)*b,Y-sin(v)*b);x.lineTo(X+cos(v)*b,Y+sin(v)*b);x.stroke()}
  if(MAL.p>=1){MAL.vent=(MAL.vent||0)+dt;if(MAL.vent>12){const f=mk(122,122);f.getContext('2d').drawImage(MAL.c,0,0);FERDIG.unshift(f);FERDIG.length=min(3,FERDIG.length);MAL.vent=0;MAL.kø=null}}}

// ---- Tegning ----
function himmel(q,W,H,E,hor,enkel){let r=q.createLinearGradient(0,0,0,hor);r.addColorStop(0,rgb(E.topp));r.addColorStop(1,rgb(E.bunn));q.fillStyle=r;q.fillRect(0,0,W,H);if(enkel)return;
  const sn=E.måne?1:E.natt;if(sn>.35){q.fillStyle='#fff';for(let i=0;i<150;i++){const a=sin(i*127.1)*43758.5,b=sin(i*311.7)*24634.6,x=(a-floor(a))*W,y=(b-floor(b))*hor*.9;q.globalAlpha=(1-(E.skyet||0))*(sn-.35)*1.4*(.35+.6*abs(sin(i*7)))*(.8+.2*sin(t*1.3+i));const z=.6+abs(sin(i*3.3))*.9;q.fillRect(x,y,z,z)}q.globalAlpha=1}
  const U=1-(E.skyet||0),x=W*(.5+E.H/180*(E.h>-6?.62:.4)),y=hor-(E.h/58)*hor*1.05,R=min(W,H);q.globalCompositeOperation='screen';if(E.h>-7){q.globalAlpha=min(1,.5+.5*E.dag)*(E.måne?.45:1)*(.15+.85*U);q.drawImage(GLØD.sol,x-R*.7,y-R*.7,R*1.4,R*1.4);q.globalAlpha=U*U;if(E.h>-2){r=q.createRadialGradient(x,y,0,x,y,26);r.addColorStop(0,'#fffef4');r.addColorStop(.6,rgb(mix('#fff6d8',E.mars?'#e2f0ff':'#ffd08a',E.gl)));r.addColorStop(1,'rgba(255,220,150,0)');q.fillStyle=r;q.beginPath();q.arc(x,y,26,0,2*pi);q.fill()}q.globalAlpha=1}q.globalCompositeOperation='source-over';
  if(E.mars&&E.dag<.6){q.globalAlpha=1-E.dag*1.6;for(const[x,y,r]of[[.24+.0006*(t%600),.2,8],[.62,.13,4.6]]){const X=W*x,Y=hor*y;q.fillStyle='#d9cbbd';q.fill(sm([[X-r,Y-r*.2],[X-r*.3,Y-r*.8],[X+r*.8,Y-r*.6],[X+r*1.1,Y+r*.3],[X+r*.2,Y+r*.8],[X-r*.8,Y+r*.5]]));q.fillStyle='rgba(90,74,70,.5)';q.fill(el(X+r*.3,Y+r*.1,r*.26,r*.2));q.fill(el(X-r*.4,Y-r*.2,r*.16,r*.13))}q.fillStyle='#a9d4ff';q.fill(el(W*.42,hor*.36,2.1,2.1));q.globalAlpha=1}
  if(E.måne){månehimmel(q,W,hor,E);return}
  if(!E.mars)himmelmåne(q,W,hor,E);
  tegnSkyer(q,W,hor,E)}
const KAM={x:200,y:0,fra:0,sist:0,mål:null};
function kamera(dt){zoomSteg(dt);const W=w/s,b=VX1-VX0;if(W>=b){KAM.x=(VX0+VX1)/2;return}if(KAM.hånd>t||fri()&&!HIST&&!REISE)return;if(REISE){const f=REISE.fase,x=KJ.inn&&(f!=='pakk'||REISE.p>=1)&&(f!=='opp'||REISE.p>=1)?f==='opp'&&!A.p0.borte?max(230,min(680,A.p0.x)):680:f==='ut'?420:f==='inn'?300:230;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*(REISE.fase==='inn'&&REISE.u<.2?1:min(1,dt*1.6));return}if(HIST){const R=[HIST.r.a,HIST.r.b,HIST.r.d].filter(a=>!a.borte).map(a=>a.x),l=min(...R),q=max(...R),F=HIST.se,S=HIST.r[F],x=HIST.i>=0&&(q-l>W*.72||F==='disk')?F==='disk'&&HIST.disk?diskSted(HIST.disk)[0]:S?S.x+S.dir*W*.12:typeof F==='number'?F:(l+q)/2:(l+q)/2;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*min(1,dt*(F==='disk'?4:2.2));return}if(!KAM.mål||t>KAM.sist||A[KAM.mål]?.borte){const l=HVEM.filter(n=>!A[n].borte&&n!==KAM.mål);KAM.mål=l[floor(Math.random()*l.length)]||null;KAM.sist=t+rand(14,24)}
  // Frisbeegolf: på brede skjermer vises både spilleren og kurven, og på smale følges disken
  const sp=[A[KAM.mål],A.p0,A.p1].find(a=>a?.fr&&!a.borte),a=sp&&W<900?sp:A[KAM.mål],d=a?.fr?.disk,x=sp&&W>=900?KURV[0]+50-W/2:d&&!d.båret&&['kaste','ser','jubel','bom'].includes(a.fr.fase)?diskSted(d)[0]:a?a.x+a.dir*W*.1:180;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*min(1,dt*(d?.t<1?5:sp?1.6:.8));KAM.x=max(VX0+W/2,min(VX1-W/2,KAM.x))}
const glød=(n,x,y,r,a)=>{g.globalAlpha=a;g.drawImage(GLØD[n],x-r,y-r,r*2,r*2)};
function flamme(q,x,y,z){q.save();q.translate(x,y);q.scale(z,z);q.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const f=(t*(.95+.3*abs(sin(i*5)))+i*.618)%1,b0=sin(i*2.4),X=b0*17*(1-f*.85)+sin(t*4+i*1.3)*3.4*f,H=(46-20*abs(b0)),Y=-6-f*H,b=(11-abs(b0)*3)*(1-f*.8),u=b*(1.5+f*1.1);q.globalAlpha=min(1,f*6)*(1-f)*.62;q.drawImage(GLØD[f<.32?'kjerne':'ild'],X-b,Y-u,b*2,u*2)}q.globalAlpha=1;
  for(let i=0;i<8;i++){const f=(t*.5+i*.37)%1;q.fillStyle=`rgba(255,190,90,${(1-f)*.9})`;q.beginPath();q.arc(sin(i*9+t)*16*(.4+f),-20-f*100,.55,0,2*pi);q.fill()}q.restore()}
const damp=(q,x,y,z,k=1)=>{for(let i=0;i<4;i++){const f=(t*.33+i/4)%1,r=(3+f*8)*z;q.globalAlpha=(1-f)*f*1.6*k;q.drawImage(GLØD.røyk,x+sin(t*.9+i*2+f*3)*3*z-r,y-f*26*z-r,r*2,r*2)}q.globalAlpha=1};
const blend={},skygger=[];
const SETE={sitteKopp:50,sitteDrikk:50,sitteLe:50,sittePrat:50,sitteUndre:50,sliten:50,gitar:46,bålPek:46,bålLe:46,kode:50,ipad:50,sitteKaffe:50,sitteBål:46,grave:0};
// Den som klør hunden på magen, tegnes i to omganger: den bakerste armen bak hunden, og resten foran
const klørMagen=a=>/^klø/.test(a.still)&&!a.går&&!a.vei?.length&&A.dyr.rull>.5;
function person(q,a,E,del){if(a.borte)return;const f=fs(a.y),P={...stilling(a),del:del||(klørMagen(a)?'foran':0)},z=f*a.sk,løft=(P.mel?a.nede?.s||0:P.sitter?SETE[a.still]||0:0)*(1-a.sk)*f*(P.e??1),inn=dørinn(a);q.save();q.globalAlpha=inn[0];q.translate(a.x,a.y-inn[1]-løft-(ROM(L.sted)&&a.går?abs(sin((a.c||0)*2*pi))*(L.sted==='manen'?17:8)*z:0));const vd=P.dir||a.dir,sx=P.sx||1;q.translate(P.h[0]*z*vd*(1-sx),0);q.scale(z*vd*sx,z);if(inn[0]>.6&&del!=='bak')skygger.push([a,P.sitter?-10:-34,-9,P.sitter?70:68,18]);tegnPerson(q,PERS[a.n],P);if(del==='bak'){q.restore();return}
  if(P.hn==='stang'){const v=P.sv||0,X=P.n[0]+4+134*cos(v)+134*sin(v),Y=P.n[1]-134*cos(v)+134*sin(v),is=L.år==='vinter'&&(L.sted==='skog'||L.sted==='nordpol'),bx=(is?128:200)+sin(t*.4)*3*!is,by=is?8:-47/a.sk+sin(t*1.7)*.8;if(is){q.fillStyle='#24384c';q.fill(el(bx,by+1,13,3));q.strokeStyle='#dfe9f2';q.lineWidth=1.6;q.stroke(el(bx,by+1,13,3))}q.strokeStyle='rgba(240,244,248,.75)';q.lineWidth=.45;q.stroke(ln([[X,Y],[lerp(X,bx,.6),lerp(Y,by,.5)],[bx,by]]));if(!is){q.fillStyle='#d8402c';q.fill(el(bx,by-1.4,2,2));q.fillStyle='#f4efe6';q.fill(el(bx,by,2,1.1))}}
  if(P.blits){q.globalCompositeOperation='lighter';q.drawImage(GLØD.gul,P.n[0]-14,P.n[1]-24,40,40);q.globalCompositeOperation='source-over'}
  if(P.gitar)for(let i=0;i<3;i++){const u=(t*.42+i/3)%1;q.save();q.translate(42+i*9+sin(u*6+i)*7,-128-u*62);q.scale(a.dir,1);q.globalAlpha=sin(u*pi)*.95;q.font='700 21px system-ui';q.lineWidth=3;q.strokeStyle='rgba(30,40,46,.75)';q.strokeText(i%2?'♫':'♪',0,0);q.fillStyle='#fff6dc';q.fillText(i%2?'♫':'♪',0,0);q.restore()}
  if(a.har==='ost'&&!a.går)REDSKAP.ost?.sett(q,P.n[0]+6,P.n[1]-6,1);if(a.har==='pølse'&&!a.går)tegnPølse(q,P.n[0]+55,P.n[1]+37,.6);if(P.hn==='kopp'||P.hf==='kopp'){const m=P.hn==='kopp'?P.n:P.f;damp(q,m[0]+(P.vis==='side'?8:-6),m[1]-10,.9,1.3)}if(L.år==='vinter'){const u=(t+(a.i?1.6:0))%3.4;if(u<1.3){const r=3+u*6;q.globalAlpha=.55*(1-u/1.3);q.drawImage(GLØD.røyk,(P.vis==='side'?12:4)+u*9+P.h[0]-r,P.h[1]-65-u*3-r,r*2,r*2);q.globalAlpha=1}}q.restore()}
// Går dyret mest innover eller mest mot oss, ses det bakfra eller forfra
const dyrVinkel=a=>a.går&&!(a.svar>t)&&!a.bærer&&!a.ærend?.d.båret&&abs(a.uy||0)>.72;
// Inn og ut av døra: opp på trinnet, og bort i skyggen innenfor
const dørinn=a=>{const x=REISE&&KJ.inn?.[0]||316;return abs(a.x-x)<9&&a.y<24?[kl(8,13,a.y),(1-kl(12,24,a.y))*24]:[1,0]};
function dyret(q){const a=A.dyr;if(a.borte)return;const f=fs(a.y);let P,hopp=0;if(a.svar>t){P=dyrStill(HUND,HUND.katt?'sitte':'stå',t);P.u=sin(t*(HUND.katt?5:14))>0?'bjeff':'';if(!HUND.katt){P.hode=-.15+sin(t*14)*.06;P.hale=sin(t*20)*.4;hopp=abs(sin(t*7))*9}}else P=dyrestilling(a);const V=vend('dyr',dyrVinkel(a)?a.uy>0?pi/2:-pi/2:a.dir>0?0:pi,min(.1,max(0,t-(SIST.dv??t))));SIST.dv=t;const inn=dørinn(a);
  const c=HUND.cm/.4;q.save();q.globalAlpha=inn[0];q.translate(a.x,a.y-inn[1]);q.scale(f*(V.dir||a.dir)*V.sx,f);if(inn[0]>.6)skygger.push([a,-36*c,-8,72*c,12]);q.translate(0,-hopp-(a.z||0)-(L.sted==='manen'&&a.går?abs(sin(t*(a.løper?4.6:3.2)))*(a.løper?30:12):0));if(V.vis!=='side')tegnVinkel(q,HUND,HUND.vinkel,V.vis==='front',t,a.løper,a.går?a.c:0);else tegnDyr(q,HUND,P);if(a.har==='krone'&&a.gjør==='ligge'&&!a.går){const[x,y]={bichon:[62,-76],beagle:[64,-60],rottweiler:[68,-62],dachs:[64,-54]}[HUND.slag]||[66,-52];TING.krone.sett(q,x*HUND.cm,y*HUND.cm,.75+HUND.cm*.6)}const holder=a.ærend?.d.båret?'disk':a.bærer;if(holder&&V.vis!=='bak'){const M=munn(HUND,P),k=V.vis==='side'?1:0,x=M[0]*k,y=M[1];
    if(holder==='ost')REDSKAP.ost?.sett(q,x+5*k,y+1,1);if(holder==='bok'||holder==='bok2')REDSKAP[holder].sett(q,x+7*k,y+1,1);if(holder==='rør')REDSKAP.rør?.sett(q,x+3*k,y,1);if(holder==='pølse')tegnPølse(q,x+4*k,y,.15);
    // Disken ligger flatt på bakken når den blir tatt, og følger så hodet opp
    if(holder==='disk'){const e=a.ærend?.d,av=e?e.av??=[(e.b[0]-a.x)*a.dir/f-x-8,(e.b[1]-1-a.y)/f-y-1]:[0,0],r=e?1-kl(0,.4,t-e.båret):0;q.save();q.translate(x+8*k+av[0]*r,y+1+av[1]*r);q.rotate(M[2]*.5*kl(2,26,-y)*k);REDSKAP.disk.sett(q,0,0,1.1);q.restore()}}q.restore()}
// Spillet på skjermen: en liten hund som hopper over stokker
function spillskjerm(q,x,y,f,dir,feil){q.save();q.translate(x,y);q.scale(f*dir,f);q.transform(.612,-.122,.266,1.02,-20.7,-24.1);q.beginPath();q.rect(0,0,25,20);q.clip();if(feil){q.fillStyle='#b8322a';q.fillRect(0,0,25,20);q.strokeStyle='#fff';q.lineWidth=2.6;q.stroke(poly([[8,5],[17,15]],false));q.stroke(poly([[17,5],[8,15]],false));q.restore();return}q.fillStyle='#8fd0e6';q.fillRect(0,0,25,20);q.fillStyle='#ffe58a';q.fillRect(19,2.5,3,3);q.fillStyle='#5aa06a';for(let i=0;i<4;i++){q.beginPath();q.arc(((i*9-t*2)%36+36)%36-4,16,5,pi,0);q.fill()}q.fillStyle='#3f6b3a';q.fillRect(0,15.4,25,5);q.fillStyle='#7a4a2a';const X=25-(t*9%32);q.fillRect(X,13,2.4,2.6);const h=max(0,1-((X-6)/5)**2)*5.4;q.fillStyle='#b5632f';q.fillRect(5,12.2-h,4.6,2.4);q.fillRect(8.6,10.6-h,2.2,2.4);q.fillStyle='#fff';q.fillRect(5.2,14.4-h,1,1.2);q.fillRect(8.4,14.4-h,1,1.2);q.fillRect(5.6,12.2-h,1.5,1);q.restore()}
function ting(q,c,x,y,dir=1){c.sett(q,x,y,fs(y),dir<0)}
function kantlys(inn,X,Y,k,E,ild){const q=inn.getContext('2d'),kant=(dx,dy,f,a)=>{if(a<.05)return;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-out';q.drawImage(inn,dx,dy);q.drawImage(inn,dx,dy);q.drawImage(inn,dx*.5,dy*.5);q.globalCompositeOperation='source-in';q.fillStyle=rgb(f);q.fillRect(0,0,inn.width,inn.height);q.globalCompositeOperation='source-over';g.globalCompositeOperation='screen';g.globalAlpha=a;g.drawImage(inn,X,Y);g.globalAlpha=1;g.globalCompositeOperation='source-over'},sd=E.H<0?1:-1;
  if(E.dag>.15)kant(sd*k*1.1,k*.7,mix('#fff4d6',E.mars?'#a9cdf5':'#ffb765',E.gl),.28+.5*E.gl);else if(ild)kant(-k*1.1,k*.4,'#ff9a48',.5)}
function draw(dt){const m=minutt(),E=LYS=finnLys(m);t+=dt;værliv(dt);liv(dt,E,m);if(påVei()){tegnVei(E);return}mal(dt,E);kamera(dt);
  const ild=!REISE&&(nå==='bål'||nå==='kveldskode'||HIST?.h.viser==='bål'),nr=[...E.amb,...E.bunn].map(v=>Math.round(v/4)).join()+floor(E.lampe*20)+E.sent+ild+Math.round(max(VNÅ.tåke,VNÅ.regn*.3,VNÅ.snø*.4)*12)+REISE?.dør+(KJ.ute?floor(uteNå()*12):'');if(nr!==lysNr){lysNr=nr;fargLag(E,ild)}
  const k=s*dpr,ox=(w/2-KAM.x*s)*dpr,oy=(h-(VY1-KAM.y)*s)*dpr,verden=q=>q.setTransform(k,0,0,k,ox,oy),hor=(oy/dpr)-118*s;
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';himmel(g,w,h,E,hor);
  verden(g);const lag=n=>g.drawImage(L.t[n],VX0,VY0,VX1-VX0,VY1-VY0),solX=(w*(.5+E.H/180*.62)-w/2)/s+KAM.x;if(STEDER[L.sted].vann){STEDER[L.sted].vann(g,E,solX);lag('fjernt');STEDER[L.sted].luft(g,E)}else{const is=L.år==='vinter';let r=g.createLinearGradient(0,-118,0,-54);r.addColorStop(0,rgb(mix(E.bunn,E.amb,.15)));r.addColorStop(1,rgb(is?mix(E.amb.map(v=>v*.9),'#b8cede',.3).map((v,i)=>v*E.amb[i]/255):mix(mix(E.bunn,E.topp,.6),[40,80,90].map((v,i)=>v*E.amb[i]/255),.45)));g.fillStyle=r;g.fillRect(VX0,-118.5,580,66);
  lag('fjernt');
  if(!is){const sx=solX;for(let i=0;i<90;i++){const q=(i*.6180339)%1,y=-116+58*q,x=VX0+((i*83.7+t*(2+q*3))%575),nær=abs(x-sx)<20+q*40&&E.h>-3;g.fillStyle=rgb(nær?mix('#fff6d0','#ffc880',E.gl):mix(E.bunn,'#ffffff',.3),(nær?.75:.2)*(.5+.5*sin(t*1.8+i*2.1)));g.beginPath();g.ellipse(x,y,2+q*9,.25+q*.5,0,0,2*pi);g.fill()}}}
  lag('leir');if(SK)tegnUr(g,E);vaktBak(k,ox,oy,E,ild);verden(g);tegnBobil(g,E);
  // Lyset innenfra: rutene i vognen, eller hele teltduken
  const vindu=(x,y,a,b,f)=>{const r=g.createLinearGradient(x,y,x,y+b);r.addColorStop(0,`rgba(255,206,120,${f})`);r.addColorStop(1,`rgba(214,130,50,${f*.75})`);g.globalAlpha=1;g.fillStyle=r;g.beginPath();g.roundRect(x,y,a,b,6);g.fill()};
  if(E.lampe>.02&&!REISE){g.globalCompositeOperation='lighter';if(!E.sent)for(const r of KJ.ruter)vindu(...r,E.lampe*.66);if(KJ.ute){const r=g.createRadialGradient(318,-120,10,318,-110,270),f=E.lampe*(E.sent?.12:.5);r.addColorStop(0,rgb('#ffbe62',f));r.addColorStop(.5,rgb('#e08a34',f*.55));r.addColorStop(1,rgb('#b05a20',f*.12));g.fillStyle=r;g.fill(TELTBANE)}g.globalCompositeOperation='source-over'}
  // Figurer og ting tegnes for seg, og får samme lys som leiren
  if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}ag.setTransform(1,0,0,1,0,0);ag.clearRect(0,0,akt.width,akt.height);verden(ag);ag.lineCap=ag.lineJoin='round';
  const dør=REISE?REISE.dør&&!['vei','inn'].includes(REISE.fase):!E.sent||HVEM.map(n=>A[n]).some(a=>!a.borte&&abs(a.x-316)<60&&a.y<100);if(dør){const u=uteNå();if(KJ.ute){if(u>.01){ag.save();ag.translate(0,-2);ag.scale(1,u);ag.globalAlpha=kl(0,.3,u);TING.dør.sett(ag,0,2);ag.restore()}}else TING.dør.sett(ag,0,0);if(!KJ.ute&&u>.01){ag.save();ag.translate(0,-296);ag.scale(1,u);TING.markise.sett(ag,0,296);ag.restore()}}
  if(TING.bildør&&REISE&&(REISE.fase==='pakk'&&REISE.p>.85||REISE.fase==='ut'&&REISE.u<.7||REISE.fase==='opp'&&REISE.u<4.4))TING.bildør.sett(ag,0,0);
  const kø=[[38,()=>ting(ag,TING.stolB,226,50),[226,.02]],[38,()=>ting(ag,TING.stolB,424,50,-1),[424,.3]],[47,()=>{const S=[A.p0,A.p1].filter(a=>a.akt==='spill');ting(ag,S.length||['bolle','laptop','radio'].includes(HIST?.h.viser)?TING.bordTomt:TING.bord,326,47,S.length&&S[0].nr?-1:1);for(const a of S){const f=fs(47),d=a.nr?-1:1,x=326+d*(30+max(0,min(6,(1-a.sk)*50)));TING.laptop.sett(ag,x,47-62*f,f,d<0);spillskjerm(ag,x,47-62*f,f,d)}if(HIST?.h.viser==='radio'){const f=fs(47);TING.radio.sett(ag,326,47-62*f,f)}if(HIST?.h.viser==='laptop'){const f=fs(47);TING.laptop.sett(ag,356,47-62*f,f);spillskjerm(ag,356,47-62*f,f,1,HIST.feil)}},[326,.16]],[57,()=>ting(ag,TING.stolF,226,50),[226,.02]],[57,()=>ting(ag,TING.stolF,424,50,-1),[424,.3]],[70,()=>ting(ag,TING.stokk,497,78)],[85,()=>{ting(ag,TING.bål,615,85);if(KAI(L.sted)||L.sted==='nordpol')skygger.push([{x:615,y:85,dir:1},-46,-8,92,18])}],
    ...STAFF.map(([x,y],i)=>[y-2,()=>{const M=MALER[i],H=!i&&HIST?.h.viser==='staffeli';if(!H&&(i?!(A.p1.akt==='male'&&A.p1.nr===1):!M.kø&&!AVT.some(a=>a.liker==='male'||a.også==='male')))return;ag.save();ag.translate(x,y);const f=fs(y);ag.scale(f,f);TING.staffeli.sett(ag,0,0);if(H&&HIST.bilde){const p=kl(0,6,t-HIST.malt);ag.fillStyle='#f3eee2';ag.fillRect(-29.5,-136,58,60.5);if(p>0){ag.globalAlpha=min(1,p*1.6);ag.drawImage(HIST.bilde,0,0,244,244*p,-29.5,-136,58,60.5*p);ag.globalAlpha=1}}else if(M.kø)ag.drawImage(M.c,-29.5,-136,58,60.5);else{ag.fillStyle='#f3eee2';ag.fillRect(-29.5,-136,58,60.5)}ag.restore()},[x,.1+i*.1]]),[12,()=>FERDIG.forEach((f,i)=>{const x=(KJ.bilder||[-2,44,190])[i];ag.save();ag.translate(x,14);ag.transform(1,0,-.08,1,0,0);ag.fillStyle='#8a6238';ag.fillRect(-2,-43,42,43);ag.drawImage(f,0,-41,38,39);ag.restore()}),[60,.08]],
    [118,()=>{if(HIST?.h.viser!=='gitar'&&![A.p0,A.p1].some(a=>a.akt==='gitar'&&!a.går))return;TING.hatt?.sett(ag,572,118,fs(118));skygger.push([{x:572,y:118,dir:1},-20,-5,42,9]);const u=HIST?.mynt?t-HIST.mynt:9;if(u<.8){const f=u/.8;ag.fillStyle='#f0c84a';ag.fill(el(lerp(634,572,f),lerp(-52,102,f*f)-sin(f*pi)*30,3.4,3.4*abs(cos(u*16))+.5))}}],
    [178,()=>tegnSyklister(ag)],[løven()?.y||122,()=>tegnLøven(ag)],
    [125,()=>{if(L.sted==='sydhav')tegnSkjell(ag)}],[POL[1],()=>{if(L.sted==='nordpol')tegnPolen(ag)}],[162,()=>{if(L.sted==='sydhav')tegnKrabbe(ag)}],
    [48,()=>{if(L.sted==='oslo'&&HIST?.h.viser==='bolle')tegnMåke(ag)}],
    [44,()=>{if(!HAV(L.sted)||!SLOTT.p&&!(HIST?.h.viser==='slott'))return;ag.save();ag.translate(0,44);tegnSlott(ag,fs(44));ag.restore()}],
    [KURV[1],()=>{if(!AVT.some(a=>a.liker==='frisbee'||a.også==='frisbee')&&HIST?.h.viser!=='kurv')return;ag.save();ag.translate(...KURV);if(kurvRist>t)ag.rotate(sin(t*34)*.012*(kurvRist-t));const f=fs(KURV[1]);TING.kurv.sett(ag,0,0,f);ag.restore()},[KURV[0],.4]],
    ...[...[A.p0,A.p1].map(a=>a.fr?.disk),HIST?.disk].filter(d=>d&&!d.båret).map(d=>{const[x,y,z]=diskSted(d);return[y+(d.t>=1&&d.treff?1:0),()=>{const f=fs(y);REDSKAP[d.ting||'disk'].sett(ag,x,y-z,f*(d.ting?1:1.15));skygger.push([{x,y,dir:1},-12,-3,24,6])}]}),
    [A.p0.y,()=>person(ag,A.p0,E)],[A.p1.y+.1,()=>person(ag,A.p1,E)],[A.dyr.y,()=>{for(const a of[A.p0,A.p1])if(klørMagen(a))person(ag,a,E,'bak');dyret(ag)}]].sort((a,b)=>a[0]-b[0]);for(const q of kø){const p=q[2]?pakket(q[2][1]):1;if(p<.01)continue;if(p===1){q[1]();continue}
    // pakkes: tingen løftes bort til døra
    ag.save();const x=q[2][0],z=lerp(.35,1,p);ag.globalAlpha=min(1,p*2.5);ag.translate(lerp((KJ.last||[316])[0],x,p),lerp((KJ.last||[0,-20])[1],0,p)-sin(p*pi)*46);ag.scale(z,z);ag.translate(-x,0);q[1]();ag.restore()}
  for(const[a,...q]of skygger.splice(0)){const f=fs(a.y);g.save();g.translate(a.x,a.y);g.scale(f*a.dir,f);g.globalAlpha=.6;g.drawImage(GLØD.mørk,...q);g.restore()}
  farg(tmp,akt,ox,oy,k);
  // varm kant på siden mot solen eller bålet
  g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0);kantlys(akt,0,0,k,E,ild);
  verden(g);if(ROM(L.sted)){if(ild)varmeovn(g,615,85,fs(85))}else if(ild)flamme(g,615,KAI(L.sted)?54:85,fs(85)*(KAI(L.sted)?1.2:1.45));else if(E.dag>.1)damp(g,615,KAI(L.sted)?44:70,3,.35);if(nå!=='natt'&&!REISE)damp(g,300,47-92*fs(47),1.1);
  lag('foran');
  // lys i mørket
  g.globalCompositeOperation='lighter';const n=E.lampe,fl=.9+.06*sin(t*9)+.05*sin(t*23);if(n>.02){STEDER[L.sted].lys?.(g,E,n);
    if(!E.sent){if(dør){glød('varm',333,-160,150,n*.4*(KJ.ute?uteNå():1))}else if(!REISE&&KJ.dørrute)vindu(...KJ.dørrute,n*.72);if(!REISE&&L.kjt==='bobil')glød('varm',470,-190,60,n*.35);if(uteNå()===1)for(const[x,y]of LYSPÆRER){glød('gul',x,y,5,n);glød('varm',x,y,24,n*.6)}}else{if(!dør&&KJ.dørrute)vindu(...KJ.dørrute,n*.16)}
    for(const a of[A.p0,A.p1])if(!a.går&&!a.borte&&SKJERM.includes(a.akt))glød('blå',a.x+a.dir*50,-60,80,n*.55);for(const a of[A.p0,A.p1])if(a.har==='lykt'&&dørinn(a)[0]>.5){const[X,Y]=REDSKAP.lyktE||[20,-80],z=fs(a.y)*a.sk,x=a.x+X*z*a.dir,y=a.y+Y*z;glød('varm',x,y,200,n*.75);glød('varm',x,y,110,n*.6);glød('gul',x,y,15,n*.8)}if(HIST?.h.viser==='laptop')glød(HIST.feil?'ild':'blå',374,-60,80,n*.5)}
  else if(uteNå()===1)for(const[x,y]of LYSPÆRER)glød('gul',x,y,4,.5*(1-E.sent));
  if(ild){glød('ild',615,55,190*fl,.14+.22*n);glød('varm',615,62,70*fl,.12+.14*n)}g.globalAlpha=1;
  if(E.gl*E.dag>.12&&E.h>0){g.setTransform(dpr,0,0,dpr,0,0);const x=w*(.5+E.H/180*.62),y=hor-(E.h/58)*hor;g.globalAlpha=E.gl*.3;g.drawImage(E.mars?GLØD.blå:GLØD.varm,x-w*.8,y-w*.8,w*1.6,w*1.6);g.globalAlpha=1}
  g.globalCompositeOperation='source-over';g.setTransform(dpr,0,0,dpr,0,0);
  if(nå==='natt'&&A.p0.borte&&!REISE){verden(g);g.font='700 13px system-ui';g.fillStyle='#dfe6ff';for(let i=0;i<3;i++){const f=(t*.22+i/3)%1;g.globalAlpha=sin(f*pi)*.8;g.fillText('z',330+f*24+sin(f*7)*4,-300-f*46)}g.globalAlpha=1;g.setTransform(dpr,0,0,dpr,0,0)}
  tegnRegn(g,dt,s);tegnVær(g,E);if(HIST?.z||HIST?.radio){verden(g);const n=HIST.z,a=HIST.r[n?.[0]];if(a&&!a.går)n[1]?tegnZ(g,a.x+a.dir*56*HUND.cm*fs(a.y),a.y-40*HUND.cm-6,n[2]):tegnZ(g,a.x+a.dir*14*a.sk,a.y-(a.still==='kløSov'?108:128)*a.sk*fs(a.y));if(HIST.radio){g.font='700 17px system-ui';for(let i=0;i<3;i++){const f=(t*.5+i/3)%1;g.globalAlpha=sin(f*pi)*.9;g.fillStyle='#fff6dc';g.strokeStyle='rgba(30,40,46,.75)';g.lineWidth=3;const T=i%2?'♫':'♪',X=334+i*7+sin(f*6+i)*6,Y=-46-f*46;g.strokeText(T,X,Y);g.fillText(T,X,Y)}g.globalAlpha=1}g.setTransform(dpr,0,0,dpr,0,0)}if(HIST)visBildet(g,ox/dpr+-222*s,oy/dpr-140*s);if(HIST?.kyss)tegnHjerter(g,ox/dpr,oy/dpr,s);sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';g.textAlign='center';for(const q of sier){const a=A[q.a];if(a.borte)continue;const f=fs(a.y),X=max(24,min(w-24,ox/dpr+a.x*s)),y=oy/dpr+(a.y-(q.a==='dyr'?(HUND.slag==='dachs'?142:172)*HUND.cm+8+(a.z||0):SETE[a.still]&&!a.går?152-(1-a.sk)*90:194*a.sk+4)*f)*s;q.stor?nyttBoble(q,X,y,min(1,(q.til-t)*3)):boble(q.tekst,X,y,min(1,(q.til-t)*3))}STEDER[L.sted].prat?.((T,x,y)=>{const X=ox/dpr+x*s;if(X>40&&X<w-40)boble(T,X,oy/dpr+y*s,1)});slør()}

// ---- Skjerm, berøring og valg ----
let maksTetthet=2,treg=0,antall=0; // blir bildene for trege, tegnes de litt grovere
function mål(){dpr=min(devicePixelRatio||1,maksTetthet);w=innerWidth;h=innerHeight;s0=max(h/800,w/(VX1-VX0));zoom=max(minZoom(),min(maxZoom,zoom));s=s0*zoom;klem();c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);return s0*dpr}
let bygdFor=0,vent;addEventListener('resize',()=>{const q=mål();clearTimeout(vent);vent=setTimeout(()=>{if(q>bygdFor*1.25||q<bygdFor*.6){bygdFor=q;bygg()}},300)});
const replikk=n=>{const S=O.sier,v=l=>l[floor(Math.random()*l.length)];if(n==='dyr')return v(HUND.katt?S.katt:S.hund);const V=tempNå();if(V&&Math.random()<.3)return v(O.vær.sier[V.temp<=-8&&V.type!=='mars'&&V.type!=='manen'?'kaldt':V.temp>=26&&V.type!=='manen'?'varmt':V.type]);const a=AVT[A[n].i];if(a.navn&&Math.random()<.3)return S.navn(a.navn);return v(S[A[n].akt]&&Math.random()<.65?S[A[n].akt]:barnet(A[n].i)?S.barn:S.voksen).replace('{}',O.v[a.drikker].toLowerCase())};
function svar(n){if(HIST||REISE)return;const a=A[n];a.svar=t+2.6;sier=[...sier.filter(q=>q.a!==n),{a:n,tekst:replikk(n),til:t+2.6}]}
function trykk(px,py){const[X,Y]=iVerden(px,py);for(const n of['dyr','p1','p0']){const a=A[n],f=fs(a.y);if(!a.borte&&abs(X-a.x-(n==='dyr'?0:a.dir*10))<(n==='dyr'?max(40,110*HUND.cm):38)*f&&Y<a.y+14&&Y>a.y-(n==='dyr'?max(50,160*HUND.cm):182*a.sk)*f){svar(n);break}}}
const spol=på=>{spoler=på;if(på&&offset===null)offset=minutt();$('spol').setAttribute('aria-pressed',på)};$('t').oninput=()=>{spol(false);offset=+$('t').value};$('nå').onclick=()=>{spol(false);offset=null};$('spol').onclick=()=>spol(!spoler);
let sist=0,tekst='';function løkke(ts){requestAnimationFrame(løkke);const dt=min(.05,(ts-sist)/1000||0);sist=ts;if(!klarNå){treg=antall=0;return}treg+=dt;if(++antall===90){if(treg/90>.036&&dpr>1){maksTetthet=max(1,dpr-.5);mål()}treg=antall=0}if(spoler)offset=(offset+dt*24)%1440;if(!REISE&&(L.år!==årstid(L.sted)||L.sted!==SET.plass||L.kjt!==SET.bil)){if(L.år!==årstid(L.sted)||L.kjt!==SET.bil||!startReise()){bygg();return}}draw(dt);
  const m=floor(minutt());videre(m);const x=String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');if(x!==tekst){tekst=x;$('tid').textContent=x;$('tv').textContent=x;$('t').value=m}$('tid').hidden=!SET.klokke;$('tid').classList.toggle('borte',urSynlig());$('temp').classList.toggle('borte',skiltSynlig())}
// Reis videre hver morgen klokken ti, hvis det er valgt
let sistM=null;function videre(m){if(SET.videre&&!REISE&&sistM!==null&&sistM<600&&m>=600&&m<630){const l=Object.keys(STEDER);SET.plass=l[(l.indexOf(SET.plass)+1)%l.length];husk();lerretTekst();if(!$('panel').hidden){tegnSteder();tegnHistorier()}}sistM=m}
let lås=null;const våken=async()=>{try{if(document.visibilityState==='visible'&&(!lås||lås.released))lås=await navigator.wakeLock.request('screen')}catch{}};document.addEventListener('visibilitychange',våken);c.addEventListener('pointerup',våken);
