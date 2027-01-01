// Spiller historiene: figurene går på plass, stegene spilles ett og ett, og så går alle tilbake til sitt
let HIST=null,nesteHist=null,forrigeHist='';
// Så mange minutter går det mellom historiene. Det velges i menyen
const HISTTID=[1,2,3,5,10,15,30,60];if(!HISTTID.includes(SET.histtid))SET.histtid=2;
// Før var det fem minutter fra starten av. De som har det ennå, får den nye takten én gang, og kan velge om igjen i menyen
if(!les('tur-takt',0)){if(SET.histtid===5)SET.histtid=2;lagre('tur-takt',1);husk()}
// Tilfeldig rekkefølge, men alt som passer nå, kommer før noe gjentas. Det huskes til neste gang appen åpnes,
// også hvilken som var den siste, så en ny runde ikke begynner med den samme
function trekk(nøkkel,l,sist){let sett=les(nøkkel,[]);if(!Array.isArray(sett))sett=[];sist||=sett.at(-1);let u=l.filter(n=>!sett.includes(n));if(!u.length){sett=sett.filter(n=>!l.includes(n));u=l.length>1?l.filter(n=>n!==sist):l}lagre(nøkkel,sett);return u[floor(Math.random()*u.length)]}
const merk=(nøkkel,n)=>{const l=les(nøkkel,[]);lagre(nøkkel,[...(Array.isArray(l)?l:[]).filter(q=>q!==n),n])};
// Om vinteren og på Nordpolen snør det i historiene der det ellers regner
const snøvær=()=>(L?.år??årstid())==='vinter'||SET.plass==='nordpol',navnet=h=>(snøvær()&&h.snønavn||h.navn)[NB()];
const NB=()=>document.documentElement.lang==='nb'?0:1;
const kanSpille=h=>!(h.tur&&!rekker(UTFLUKTLENGDE))&&h.uten!==SET.bil&&(!h.krav||(h.krav==='mørkt'?finnLys(floor(minutt())).dag<.3:h.krav==='snø'?!ROM(SET.plass)&&!!ÅRSTID[L?.år??årstid()].snø:h.krav==='luft'?!ROM(SET.plass):h.krav==='bobil'?SET.bil==='bobil'&&!ROM(SET.plass)&&SET.plass!=='nordpol'&&rekker(UTFLUKTLENGDE):h.krav==='jord'?!ROM(SET.plass)&&SET.plass!=='nordpol'&&rekker(UTFLUKTLENGDE):STEDER[h.krav]?SET.plass===h.krav||h.krav==='by'&&KAI(SET.plass)||h.krav==='strand'&&HAV(SET.plass):(h.krav==='katt')===(STIL[SET.dyr]?.katt===1)));
// Den voksne mannen måker. Er det ingen eller to av dem, tar den som er størst det, eller hvem som helst
const hvemMåker=()=>{const v=[0,1].map(i=>barnet(i)?AVT[i].kjønn==='gutt'?1:0:AVT[i].kjønn==='mann'?3:2);return v[0]===v[1]?floor(Math.random()*2):v[0]>v[1]?0:1};
// Den lengste historien varer i omtrent 45 sekunder, og de skal rekke å gå på plass også. På nyttårsaften starter ingen som ikke rekker å bli ferdig
const HISTLENGDE=150;
function startHistorie(n){if(UTFLUKT[n])return startUtflukt(n);if(HISTORIER[n])avbrytUtflukt();const h=HISTORIER[n];if(!h||!klarNå||REISE||!kanSpille(h)||!rekker(HISTLENGDE))return false;
  const l=h.liker,k=[0,1].filter(i=>AVT[i].liker===l),r=[0,1].filter(i=>AVT[i].også===l),D=h.dame||h.mann?[0,1].filter(i=>(h.mann?['mann','gutt']:['dame','jente']).includes(AVT[i].kjønn)):[],i=D.length===1?D[0]:l?(k[0]??r[0]??0):h.måker?hvemMåker():floor(Math.random()*2);
  begynn(n,h,{a:A['p'+i],b:A['p'+(1-i)],d:A.dyr,...lagRoller(h.kunde)});forrigeHist=n;merk('tur-historier',n);visTittel(navnet(h));return true}
// Setter i gang en historie, eller et av øyeblikkene i kjaere.js
function begynn(n,h,r){if(HIST)ryddHistorie();sier=[];HIST={n,h,i:-1,fra:t,tid:0,r,bilde:null};for(const a of[A.p0,A.p1]){a.svar=0;a.fr=null;a.akt='hist';if(a.vei)a.vei=[]}Object.assign(A.dyr,{svar:0,ærend:null,neste:0,vei:[],løper:false});
  if(A.dyr.borte&&A.dyr.x>200)A.dyr.x=250,A.dyr.y=24;rolleSteg(h.start,true);if(n)KAM.hånd=0}
let tittelNr=0;function visTittel(s){const e=$('historie'),n=++tittelNr;e.textContent=s;e.style.opacity=1;setTimeout(()=>{if(n===tittelNr)e.style.opacity=0},4200)}
function ryddHistorie(){avkle();if(L?.dekkeNå)L.dekkeNå=null;if(SLOTT.flat)SLOTT.p=SLOTT.flat=0;for(const a of[A.p0,A.p1,A.dyr]){a.fart=0;a.har=a.bærer=null;a.z=a.zm=0;a.akt=a===A.dyr?undefined:'';if(a===A.dyr&&/^rygg/.test(a.gjør))a.gjør='ligge';a.løper=false}if(HIST.kjær){nesteKjær=t+rand(KJÆRPAUSE,KJÆRPAUSE*1.75);nesteHist=max(nesteHist??0,t+20)}else{nesteHist=HIST.n?t+SET.histtid*60:max(nesteHist??0,t+15);nesteKjær=max(nesteKjær??0,t+40)}if(HIST.r.k)sendHjem();if(HIST.r.m)sendHjem('kunde2');nesteNytt=HIST.nytt?t+nyttPause():max(nesteNytt??0,t+25);HIST=null;sier=[];$('historie').style.opacity=0}
function stoppHistorie(){if(!HIST)return;const natt=!!HIST.natt;ryddHistorie();const G=planlagt(minutt(),LYS);nyPlan(G,natt&&G==='natt')}
const ROLLER=['a','b','d','k','m'];
function rolleSteg(S,start){for(const k of ROLLER){const o=S[k],a=HIST.r[k];if(!o)continue;for(const q of['still','har','gjør','bærer'])if(q in o)a[q]=o[q];if(o.til||'z'in o)a.zm=o.z||0;if(k==='d')a.løper=!!o.løp;if(o.til)a.ut=!!o.ut;
    if(o.til){const F=o.til==='fang'&&fangplass(HIST.r.b);if(F){a.zm=F[2];HIST.fang=true}const[X,Y]=F?F:o.til==='disk'?[HIST.disk.b[0]-rekkevidde(dyrStill(HUND,'plukke',0),HIST.disk.b[1]),HIST.disk.b[1]]:o.til;a.sluttdir=o.dir||0;a.fart=o.fart||(k==='d'?(o.løp?270:110):start?118:104);if(hypot(a.x-X,a.y-Y)<3&&!a.borte){a.x=X;a.y=Y;if(o.dir)a.dir=o.dir;a.vei=[]}else a.vei=k==='d'&&!a.borte&&a.y>40?[[X,Y]]:rute(a,X,Y)}else if(o.dir)a.dir=o.dir}}
function nesteSteg(){const s=HIST.h.steg[++HIST.i];if(!s){stoppHistorie();return}if(s.skjer)HENDER[s.skjer]();rolleSteg(s);HIST.se=s.se??s.si?.[0]??HIST.se;let sek=s.sek||0;
  if(s.si){const[k,...l]=s.barn&&barnet(HIST.r[s.si[0]].i)?[s.si[0],...s.barn]:s.snø&&snøvær()?[s.si[0],...s.snø]:s.si,a=HIST.r[k],T=k==='d'?HUND.katt?O.sier.katt[0]:O.sier.hund[0]:l[NB()],M=T.tekst?T:null,ord=M?(M.intro||'')+M.tekst:T;sek=max(sek,1.5+ord.length*(M?.065:.055));if(k==='d')a.svar=t+min(sek,1.5);sier=[{a:a.n,tekst:ord,stor:M,til:t+sek}]}HIST.til=t+sek}
function fortell(dt){for(const k of ROLLER){const a=HIST.r[k];if(!a)continue;if(!(a.svar>t))flytt(a,dt,a.fart||90);a.z=(a.z||0)+((a.zm||0)-(a.z||0))*min(1,dt*7)}const d=HIST.disk;if(d&&d.t<1){d.t=min(1,d.t+dt/d.tid);if(d.t>=1&&d.treff)kurvRist=t+1.2}
  if(HIST.i<0&&HIST.r.d.vei.length===0&&!HIST.r.a.vei.length&&!HIST.r.b.vei.length){HIST.spilt=t;nesteSteg();return}
  if(HIST.i>=0&&t>=HIST.til&&!ROLLER.some(k=>HIST.r[k]?.vei.length&&!HIST.r[k].ut)&&!(d&&d.t<1))nesteSteg()}
// Er noen borte eller på vei et sted, venter vi litt
// Den som er ute på tur, regnes som hjemme idet den går forbi leiren
const opptatteNå=()=>{const M=[A.p0,A.p1].find(p=>p.akt==='tur'),hjemom=M&&!M.borte&&M.x>-160;return[A.p0,A.p1,A.dyr].some(a=>a.borte||a.vei?.length&&!(hjemom&&(a===M||a===A.dyr)))||!!A.dyr.ærend||KAM.hånd>t};
// Av seg selv: så ofte som det er valgt i menyen, bare når alle er ute og menyen er lukket
function kanskjeHistorie(){nesteHist??=t+min(SET.histtid*60,rand(60,120));if(SET.historier===false||spoler||t<nesteHist||!$('panel').hidden)return;if(opptatteNå()){nesteHist=t+5;return}
  const l=[HISTORIER,UTFLUKT].flatMap(H=>Object.keys(H).filter(n=>H[n].når.includes(nå)&&kanSpille(H[n])));if(l.length&&nå!=='natt')startHistorie(trekk('tur-historier',l,forrigeHist));else nesteHist=t+60}
const slipp=(a,b,treff,bue)=>{const f=fs(a.y)*a.sk,x=a.x+a.dir*HX*f;HIST.disk={a:[x,a.y,-HY*f],b,t:0,treff,bue,sving:8,tid:max(.45,abs(x-b[0])/460)}};
const ring=(...l)=>(HIST.sykler??=[]).push(...l.map(([om,nr])=>[t+om,nr,om===0]));
const HENDER={snork(){HIST.z=['d',true,true]},sovD(){HIST.z=['d',true]},sovA(){HIST.z=['a']},sovB(){HIST.z=['b']},dyrInn(){HIST.r.d.borte=true},stjerne(){HIST.stjerne=t},våkne(){HIST.z=null},hentLykt(){HIST.r.a.har='lykt'},mobilTilB(){HIST.r.a.har=null;HIST.r.b.har='mobil'},mobilTilA(){HIST.r.b.har=null;HIST.r.a.har='mobil'},spill(){HIST.radio=true},regner(){HIST.regn=true;HIST.radio=false},opphold(){HIST.regn=false},
  bokNed(){const a=HIST.r.a,f=fs(a.y)*a.sk;HIST.disk={a:[a.x+33*f*a.dir,a.y+2,60*f],b:[a.x+62*a.dir,96,2],t:0,bue:6,sving:0,tid:.5,ting:'bok'};HIST.z=['a']},taBok(){HIST.disk=null;HIST.r.d.bærer='bok'},giBok(){HIST.r.d.bærer=null},finnBok(){HIST.r.d.bærer='bok2'},giNyBok(){HIST.r.d.bærer=null;HIST.nyBok=true},
  kyss(){HIST.kyss=t},vaktDans(){HIST.vakt={hva:'dans',fra:t}},vaktStille(){HIST.vakt=null},vaktHilse(){HIST.vakt={hva:'hilse',fra:t}},løveInn(){HIST.løve={fra:t}},løveRedd(){HIST.løve.redd=t},løveDans(){HIST.løve.dans=t},finnOst(){HIST.r.d.bærer='ost'},giOst(){HIST.r.d.bærer=null;HIST.r.a.har='ost'},klonk(){HIST.klonk=t},finnRør(){HIST.r.d.bærer='rør'},giRør(){HIST.r.d.bærer=null;HIST.rør=true},kreps(){HIST.skjell={fra:t,til:-60}},vinker(){HIST.skjell.vink=t},ring1(){ring([0,1])},ring3(){ring([0,0],[.95,2],[1.9,1])},ringKasse(){ring([0,3])},måke(){HIST.måke=t},mynt(){HIST.mynt=t},slott(){SLOTT.p=1;SLOTT.flat=0},flat(){SLOTT.flat=1},snapp(){HIST.r.a.har=null;HIST.r.d.bærer='pølse'},
  bom1(){slipp(HIST.r.a,[640,128,1],false,105)},bom2(){slipp(HIST.r.a,[500,126,1],false,120)},treff(){slipp(HIST.r.b,[KURV[0],KURV[1]+1,88*fs(KURV[1])],true,95)},
  henter(){HIST.disk=null;HIST.r.d.bærer='disk'},giA(){HIST.r.d.bærer=null},giB(){HIST.r.d.bærer=null},
  feil(){HIST.feil=true},virker(){HIST.feil=false},visBilde(){HIST.visFra=t},
  portrett(){HIST.bilde=portrettHest(PERS[HIST.r.b.n].A);HIST.malt=t}};
// Portrettet: modellens hår og klær, men fasongen er det litt så som så med
function portrettHest(M){const c=mk(244,244),x=c.getContext('2d');seed=17;x.scale(2,2);const strøk=(p,f,n)=>{x.fillStyle=rgb(f);x.fill(p);x.save();x.clip(p);x.lineCap='round';for(let i=0;i<n;i++){const X=rr(0,122),Y=rr(0,122),v=rr(-1,1);x.strokeStyle=rgb(rnd()<.5?tone(f,rr(.7,1)):mix(f,'#ffffff',rr(.05,.3)),.6);x.lineWidth=rr(1.5,4);x.beginPath();x.moveTo(X,Y);x.lineTo(X+cos(v)*7,Y+sin(v)*7);x.stroke()}x.restore()};
  strøk(rect(0,0,122,122),'#9cc3c4',500);strøk(poly([[0,86],[122,78],[122,122],[0,122]]),'#6f9a5c',240);strøk(sm([[60,122],[56,92],[66,66],[92,62],[112,92],[118,122]]),M.jakke||'#2f5877',260);
  strøk(sm([[84,22],[104,34],[112,66],[108,92],[92,84],[90,52]]),M.hår,170);strøk(sm([[56,30],[72,20],[92,30],[96,60],[84,84],[66,74],[52,84],[30,96],[16,90],[14,76],[30,58]]),M.hud,220);
  strøk(sm([[70,24],[70,4],[82,22]]),M.hud,40);strøk(sm([[82,24],[88,6],[94,28]]),M.hud,40);strøk(sm([[64,30],[74,14],[92,24],[82,34],[70,42],[60,40]]),M.hår,120);
  x.fillStyle='#fff';x.fill(el(58,48,7,6));x.fillStyle=rgb(M.øyne);x.fill(el(56,49,4.4,4.6));x.fillStyle='#14100e';x.fill(el(55,49,2.2,2.6));x.strokeStyle='#4a2f22';x.lineWidth=2;x.stroke(ln([[48,40],[57,37],[66,42]]));x.fillStyle='#5a3028';x.fill(el(22,78,2.4,3.4,.4));x.lineWidth=2.4;x.strokeStyle='#8a3a34';x.stroke(ln([[20,90],[34,88],[46,78]]));return c}
function tegnPølse(q,x,y,v=0){q.save();q.translate(x,y);q.rotate(v);q.lineCap='round';q.strokeStyle='#6e2c1c';q.lineWidth=7.6;q.stroke(ln([[-9,-1],[0,1.4],[9,-1]]));q.strokeStyle='#b5532f';q.lineWidth=5.6;q.stroke(ln([[-9,-1.4],[0,1],[9,-1.4]]));q.strokeStyle='rgba(255,220,180,.6)';q.lineWidth=1.2;q.stroke(ln([[-8,-3],[0,-.8],[7,-3]]));q.strokeStyle='#5a2214';q.lineWidth=1;for(const i of[-5,0,5])q.stroke(poly([[i-1,-2.4],[i+1,2]],false));q.restore()}
// Bildet vises stort en liten stund, så alle ser det
function visBildet(q,px,py){if(!HIST?.visFra)return;const u=t-HIST.visFra,a=kl(1.2,1.8,u)*(1-kl((HIST.visTil||13.2)-.7,HIST.visTil||13.2,u));if(a<=0)return;const S=min(210,h*.25,w*.46),x=max(12,min(w-S-12,px-S/2)),y=max(24,min(64,py-S*1.6));q.save();q.globalAlpha=a;q.shadowColor='rgba(0,0,0,.4)';q.shadowBlur=18;q.shadowOffsetY=6;q.fillStyle='#8a6238';q.fillRect(x-9,y-9,S+18,S+18);q.shadowColor='transparent';q.fillStyle='#d8b98a';q.fillRect(x-4,y-4,S+8,S+8);q.drawImage(HIST.bilde,x,y,S,S);q.restore()}
