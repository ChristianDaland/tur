// Sykkelturen: de tar syklene av stativet bak på bobilen, sykler en tur opp og ned en bakke, og henger dem på plass igjen.
// Den bygger på reise.js: leiren blir stående, og landskapet langs veien er det samme som når de kjører.
// Målene på sykkelen er i cm, med null på bakken midt under pedalene. Barn får en mindre sykkel, i samme størrelse som de selv
UTFLUKT.sykkel={navn:['Sykkeltur','Bike ride'],når:['kaffe','jobb','bål','kveldskode'],krav:'bobil'};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.sykkel;
const SYKKELORD=[{tur:'Skal vi ta en sykkeltur?',ja:'Ja! Syklene henger jo bak på bilen.',vinter:'Ja! Godt vi har piggdekk.',klar:'Klar? Pling, pling!',ut:'For en fin tur på to hjul!',opp:'Puh … er vi ikke oppe snart?',alltid:'Bare en liten bakke til!',ned:'Huiii!',morgen:'Samme tid i morgen?',rygg:'Spør ryggen min.',gjerne:'Gjerne! Da vinner jeg.'},
  {tur:'Shall we go for a bike ride?',ja:'Yes! The bikes are right there on the back.',vinter:'Yes! Good thing we have studded tyres.',klar:'Ready? Ding, ding!',ut:'What a lovely ride on two wheels!',opp:'Phew … are we at the top yet?',alltid:'Just one more little hill!',ned:'Wheee!',morgen:'Same time tomorrow?',rygg:'Ask my back.',gjerne:'Sure! And I’ll win.'}];
const SFARGER=['#c8502e','#2f6fa8'],SHJUL=34,SBAK=-46,SFOR=58,SKRANK=[0,-29],SPLASS=[[-95,92],[-20,124]],SSTATIV=[-62,40],SVEI=[[95,-4],[-85,24]];

function startSykkeltur(n='sykkel'){if(REISE||!klarNå||!L||!UTFLUKT[n])return false;if(HIST)ryddHistorie();sier=[];
  // Den med vond rygg får merke bakken. Er ingen av dem en mann, er det den første
  const s=[A.p0,A.p1].find(harRygg)||A.p0,c=s===A.p0?A.p1:A.p0,liten=HUND.cm<.4;
  const R=REISE={tøm:n,fra:L.sted,fase:'sykkel',u:0,p:0,x:0,hjul:0,km:0,slør:0,dør:true,sagt:0,hell:0,kam:0,i:-1,su:0,s,c,liten};
  R.sykler=[c,s].map((a,i)=>({av:a,farge:SFARGER[i],x:SSTATIV[0],y:SSTATIV[1],o:0,til:0,rull:0,tråkk:.6,v:0,på:0,opp:0,ned:0,kurv:0,harKurv:false}));
  // Små dyr sitter på i kurven, helst hos en voksen. Store løper ved siden av
  if(liten)(R.sykler.find(b=>!barnet(b.av.i))||R.sykler[0]).harKurv=true;
  KAM.hånd=0;$('hopp').hidden=false;visTittel(UTFLUKT[n].navn[NB()]);lagVei(L.sted,L.år);if(n==='kiosk')lagStopp(n,c,s);
  for(const a of alle()){a.svar=0;a.fr=null;a.sluttdir=0;a.vei=[];a.løper=a.går=false;a.har=a.bærer=null;a.fart=0;if(a.sk)a.akt='reise';else Object.assign(a,{ærend:null,neste:0,til:1e9});
    if(a.borte)Object.assign(a,a.x<0?{x:-470,borte:false}:{x:316,y:10,borte:false})}
  R.sykler.forEach(b=>b.av.sykkel=b);R.steg=sykkelut(R);sykkelsteg(R);return true}
const sykkelsi=(a,n)=>{const l=SYKKELORD[NB()],T=l[REISE.tøm]?.[n]||l[n]||n;sier=[{a:a.n,tekst:T,til:t+1.5+T.length*.05}]},
  sendtil=(a,x,y,still,dir)=>{a.vei=rute(a,x,y);a.still=still;a.sluttdir=dir},framme=a=>!a.vei.length&&!a.går;
// Stegene i leiren: [minst så mange sekunder, det som skjer, og når det er ferdig]
const sykkelut=R=>{const{s,c}=R,d=A.dyr,[b0,b1]=R.sykler,K=R.sykler.find(b=>b.harKurv);return[
  [2.3,()=>{R.se=()=>(s.x+c.x)/2;sykkelsi(s,'tur');sendtil(c,...SSTATIV,'rekke',1);sendtil(s,92,SPLASS[1][1]-6,'se',-1);d.vei=rute(d,178,132);d.gjør='sitte';d.sluttdir=-1}],
  [.4,()=>{sykkelsi(c,L.år==='vinter'&&ÅRSTID[L.år].snø?'vinter':'ja');R.se=()=>-20},()=>framme(c)||R.su>12],
  [1.5,()=>{b0.til=1}],[1.6,()=>{b1.til=1}],
  [.3,()=>{sendtil(c,b0.x,b0.y-.5,'sykle',1);sendtil(s,b1.x,b1.y-.5,'sykle',1);if(K)d.vei=rute(d,K.x+88,min(134,K.y+6))},()=>framme(c)&&framme(s)&&(!K||framme(d))||R.su>12],
  [1.3,()=>{for(const a of[c,s])a.dir=1;sykkelsi(c,'klar');if(K){d.borte=true;K.inn=1}}],
  [1.3,()=>{b0.opp1=b1.opp1=1}],
  [0,()=>{R.kjør=t;R.se=()=>(s.x+c.x)/2+60;if(!K){d.vei=[[260,136],[1100,136]];d.løper=true}},()=>R.slør>=1],
  [0,()=>{fase('vei');R.steg=[];R.km=0;R.kjør=0;R.slør=1;sier=[];for(const n of['p0','p1','dyr']){VEND[n]={v:0,f:0};HODE[n]=null}}]]};
const sykkelhjem=R=>{const{s,c}=R,d=A.dyr,[b0,b1]=R.sykler,vondt=harRygg(s);return[
  [3.8,()=>{R.inn=t;R.se=()=>-40;R.sykler.forEach((b,i)=>{b.fra=SPLASS[i][0]-470-i*60;b.av.y=SPLASS[i][1]-.5;b.av.x=b.fra});if(!R.liten)Object.assign(d,{x:-640,y:134,vei:[[60,134]],løper:true,gjør:'sitte',sluttdir:-1})}],
  [1.2,()=>{R.inn=0;for(const b of R.sykler){b.v=0;b.opp1=0;if(b.harKurv){b.inn=0;b.ut=t}}}],
  // Au! Og så bort til stolen
  [vondt?1.3:.2,()=>{if(vondt)reiserSeg(s,0,.2);sendtil(c,...SSTATIV,'rekke',1)}],
  [.2,()=>{sendtil(s,226,50,'sitteKaffe',1);R.se=()=>(s.x+c.x)/2},()=>framme(c)||R.su>12],
  [1.4,()=>{b0.til=0}],[1.5,()=>{b1.til=0}],
  [.4,()=>{sendtil(c,112,64,'kaffe',1)},()=>framme(c)&&framme(s)||R.su>14],
  [2.7,()=>sykkelsi(c,'morgen')],[2.8,()=>sykkelsi(s,vondt?'rygg':'gjerne')],
  // Uten å flytte noen: de fortsetter med sitt der de er
  [0,()=>{const m=minutt();sluttReise();nyPlan(planlagt(m,LYS),false,m)}]]};
function sykkelsteg(R){R.i++;R.su=0;R.steg[R.i]?.[1]()}
// Kalles fra sluttReise, også når noen hopper over
function ryddSykler(){for(const a of[A.p0,A.p1])a.sykkel=null;if(A.dyr.borte)Object.assign(A.dyr,{borte:false,vei:[]});A.dyr.løper=false}
const sykkelfart=u=>[-.06*kl(5.5,7,u)*(1-kl(12.4,13.8,u))+.066*kl(13.8,15.2,u)*(1-kl(19.6,21,u))];

function sykkelliv(dt){const R=REISE,{s,c}=R,d=A.dyr;R.su+=dt;
  for(const b of R.sykler){b.o+=max(-dt/1.2,min(dt/1.2,b.til-b.o));b.på+=max(-dt/1.05,min(dt/1.05,(b.opp1||0)-b.på));if(b.harKurv){b.kurv+=max(-dt/.7,min(dt/.7,(b.inn||0)-b.kurv));if(b.ut&&b.kurv<=0){b.ut=0;Object.assign(d,{borte:false,x:b.x+90,y:min(134,b.y+6),dir:1,vei:[],gjør:'sitte'})}}
    if(b.til&&!b.kjørt&&b.o<1){const i=R.sykler.indexOf(b);[b.x,b.y]=SPLASS[i]}}
  if(R.fase==='vei'){sykkelvei(dt);return}
  for(const a of alle())if(!a.borte&&!(a.sykkel?.på>0)){flytt(a,dt,a.fart||(a===d?a.løper?265:130:104));if(a===d&&!a.vei.length)a.løper=false}else a.går=a.snur=false;
  const T=R.steg,S=T[R.i];
  if(R.kjør){const u=t-R.kjør;R.sykler.forEach((b,i)=>{const w=max(0,u-(i?1.1:0));b.v=min(290,150*w);b.av.x+=b.v*dt;b.kjørt=1;b.av.y=lerp(SPLASS[i][1],i?126:115,kl(0,2,w))-.5});R.slør=kl(3.4,4.2,u)}
  else if(R.inn){const q=min(1,(t-R.inn)/3.3);R.slør=1-kl(0,.7,t-R.inn);R.sykler.forEach((b,i)=>{const L1=SPLASS[i][0]-b.fra;b.av.x=b.fra+L1*(1-(1-q)**2);b.v=L1*2*(1-q)/3.3})}
  sykkelrull(R,dt);if(S&&R.su>=S[0]&&(!S[2]||S[2]()))sykkelsteg(R)}
// Hjul og pedaler går rundt etter farten, og sykkelen følger den som sitter på
function sykkelrull(R,dt){for(const b of R.sykler){const a=b.av,q=b.v*dt/(fs(a.y)*a.sk);b.rull+=q/SHJUL;b.tråkk+=q/SHJUL/2.3*(1-b.ned);if(b.på>0){b.x=a.x;b.y=a.y+.5}}}
// På veien: bortover, opp bakken og ned igjen
function sykkelvei(dt){const R=REISE,{s,c}=R,d=A.dyr,u=R.u;[R.hell]=sykkelfart(u);const v=330+(R.hell<0?R.hell/.06*165:R.hell/.066*270);R.fart=R.fart>0&&u>dt*2?R.fart+(v-R.fart)*min(1,dt*2):v;R.km+=R.fart*dt;
  R.sykler.forEach((b,i)=>{const a=b.av,[x,y]=SVEI[i];b.på=1;b.v=R.fart;b.opp=kl(0,.05,-R.hell)*(i?1:.6);b.ned=kl(.01,.05,R.hell);a.x=x+sin(u*.7+i*2)*14-(i?26*b.opp:0);a.y=y;a.dir=1;a.går=a.snur=false;a.vei=[];a.still='sykle'});sykkelrull(R,dt);
  if(!R.liten)Object.assign(d,{x:w<700?10:218,y:w<700?46:30,dir:1,vink:0,går:true,løper:true,borte:false,uy:0,c:(d.c||0)+R.fart*dt/(fs(30)*HUND.cm*dyresteg(HUND,true))});
  for(const[n,a,fra]of[['ut',c,1.5],['opp',s,7],['alltid',c,10.2],['ned',s,14.6]])if(u>=fra&&u-dt<fra)sykkelsi(a,n);if(u>=17.6&&u-dt<17.6)sier=[{a:'dyr',tekst:O.sier[HUND.katt?'katt':'hund'][0],til:t+2}];
  R.slør=max(1-kl(0,.7,u),kl(21.6,22.3,u));if(u>22.4){R.hell=R.fart=0;for(const b of R.sykler)b.opp=b.ned=0;d.går=false;R.stopp?startStopp():sykkelInn(R)}}
// Hjem igjen, og inn i leiren fra venstre
function sykkelInn(R){fase('sykkel');sier=[];for(const a of[A.p0,A.p1])Object.assign(a,{vei:[],still:'sykle',dir:1,fart:0});for(const b of R.sykler){b.av.sykkel=b;b.på=b.opp1=1;b.ned=b.opp=0;if(b.harKurv){b.kurv=b.inn=1;b.ut=0;A.dyr.borte=true}}for(const n of['p0','p1','dyr']){VEND[n]={v:0,f:0};delete blend[n];HODE[n]=null}R.i=-1;R.steg=sykkelhjem(R);KAM.x=-40;sykkelsteg(R)}

// ---- Den som sykler ----
const pedal=v=>[SKRANK[0]+cos(v)*15,SKRANK[1]+sin(v)*15];
STILL.sykle=(T,D)=>{const a=D===PERS.p0?A.p0:A.p1,b=a.sykkel;if(!b)return STÅR.side(T);const u=b.på,ro=1-kl(20,110,b.v),m=(p,q,k)=>p.map((v,i)=>lerp(v,q[i],k)),
    fot=v=>{const p=pedal(v);return[p[0]-4,p[1]-7]},vugg=sin(b.tråkk)*b.opp;
  // I fart: beina på pedalene. Opp bakken reiser de seg litt, og ned strekker de beina ut
  let h=[-20+10*b.opp+vugg*2,-97-3*b.opp],l=.33+.15*b.opp-.13*b.ned+vugg*.03,fn=m(fot(b.tråkk),[30,-31],b.ned),ff=m(fot(b.tråkk+pi),[37,-41],b.ned),tn=.12+.16*sin(b.tråkk)-.5*b.ned,tf=.12-.16*sin(b.tråkk)-.5*b.ned;
  // Står stille over sykkelen med en fot på bakken
  h=m(h,[-5,-88],ro);l=lerp(l,.2,ro);fn=m(fn,[-2,-9],ro);ff=m(ff,fot(-.5),ro);tn*=1-ro;tf*=1-ro;
  // Går på og av: beinet nærmest oss svinges over
  const n=[33,-111],f=[31,-111],S={h:[-3,-90],l:.1,fn:[-9,-9],ff:[5,-9]},e=sin(u*pi);
  return{vis:'side',profil:b.ned>.4?0:1,h:m(S.h,h,u),l:lerp(S.l,l,u)+e*.12,n,f,fn:(p=>[p[0]-34*e,p[1]-42*e])(m(S.fn,fn,u)),ff:m(S.ff,ff,u),tå:[tn*u,tf*u],sv:-.16*kl(150,560,b.v),u:b.ned>.4?'latter':b.opp>.5&&a===REISE?.s&&sin(T*1.1)>.55?'blunk':''}};

// ---- Sykkelen ----
const SBILDE={};
const rørsett=(g,f,b,L1)=>vol(g,l=>{l.lineCap=l.lineJoin='round';l.lineWidth=b;l.strokeStyle=f;for(const q of L1)l.stroke(ln(q))},{r:1.2,d:.45,l:.5});
function sykkelramme(farge,k){return SBILDE[farge+k]??=sprite(150,120,k,70,118,g=>{
  // Skjermer, gaffel, ramme, styre og sete
  const skjerm1=(X,a,b)=>{const p=[];for(let i=0;i<9;i++){const v=lerp(a,b,i/8);p.push([X+cos(v)*(SHJUL+3),-SHJUL+sin(v)*(SHJUL+3)])}return p};
  rørsett(g,'#2b2f33',2.6,[skjerm1(SBAK,-3.3,-.9),skjerm1(SFOR,-2.5,-.5)]);
  rørsett(g,farge,3.6,[[[SBAK,-SHJUL],[-17,-76]],[[SBAK,-SHJUL],SKRANK],[SKRANK,[-19,-84]],[SKRANK,[38,-82]],[[-16,-74],[36,-92]],[[36,-96],[42,-70],[SFOR,-SHJUL]]]);
  rørsett(g,'#c3c9cc',2.6,[[[-19,-84],[-20,-89]],[[36,-96],[34,-107],[41,-110]],[[41,-110],[30,-111]]]);rørsett(g,'#24282c',3.8,[[[34,-111],[27,-110.6]]]);
  rørsett(g,'#8f979b',1.8,[[[-74,-76],[-22,-76]],[[-66,-76],[SBAK,-SHJUL]]]);g.fillStyle='#d8322a';g.fill(rect(-79,-78,5,7,1.5));g.fillStyle='#fff3c4';g.fill(el(47,-92,3.4,3.8));
  vol(g,l=>{l.fillStyle='#3a2a22';l.fill(sm([[-36,-91],[-24,-93.5],[-5,-90],[-10,-86.4],[-28,-84.6]]))},{r:2,d:.5,l:.4});g.strokeStyle='#1f2326';g.lineWidth=2.6;g.stroke(el(...SKRANK,7.6,7.6))})}
const sykkelhjul=k=>SBILDE['hjul'+k]??=sprite(80,80,k,40,40,g=>{g.strokeStyle='rgba(205,212,216,.9)';g.lineWidth=.7;for(let i=0;i<14;i++){const v=i*pi/7;g.stroke(poly([[0,0],[cos(v)*32,sin(v)*32]],false))}g.strokeStyle='#b9c0c4';g.lineWidth=2;g.stroke(el(0,0,31,31));vol(g,l=>{l.strokeStyle='#1b1d20';l.lineWidth=4;l.stroke(el(0,0,33,33))},{r:1.4,d:.4,l:.4});g.fillStyle='#d6dbde';g.fill(el(0,0,3.2,3.2));g.fillStyle='#e8902a';g.fill(rect(-2,-24,4,6,1))});
const sykkelkurv=k=>SBILDE['kurv'+k]??=sprite(60,44,k,30,40,g=>{const F=sm([[-19,-24],[0,-25.4],[19,-24],[15,-1],[0,0],[-15,-1]]);vol(g,l=>{l.fillStyle='#b98a52';l.fill(F);atop(l,()=>{for(let y=-24;y<0;y+=4.4)for(let x=-22+(y/4.4&1)*3.4;x<24;x+=6.8){l.fillStyle=(x+y)%2?'rgba(90,56,24,.34)':'rgba(255,226,170,.25)';l.fill(rect(x,y,5.6,3,1.4))}})},{r:4,d:.45,l:.4});vol(g,l=>{l.strokeStyle='#8a5f30';l.lineWidth=3.2;l.stroke(ln([[-20,-24],[0,-25.6],[20,-24]]))},{r:1.4,d:.4,l:.5})});
// Tegnes i målene til den som eier den, med null på bakken. Kalles mellom beina når noen sitter på
function tegnSykkel(q,b){const k=min(3,max(1.4,(REISE.fase==='vei'?bilmål().z:s)*dpr*1.4)),K1=Math.round(k*2)/2,ben=v=>{const p=pedal(v);q.strokeStyle='#5a6268';q.lineWidth=3;q.lineCap='round';q.stroke(poly([SKRANK,p],false));q.fillStyle='#1f2326';q.fill(rect(p[0]-7,p[1]-1.6,14,3.4,1.2))};
  ben(b.tråkk+pi);for(const X of[SBAK,SFOR]){q.save();q.translate(X,-SHJUL);q.rotate(b.rull);sykkelhjul(K1).sett(q,0,0);q.restore()}
  if(b.kurv>0){const u=b.kurv,f=b.av.sk;q.save();q.translate(lerp(90,62,u),lerp(6,-80,u)-sin(u*pi)*42);q.scale(1/f,1/f);const P=dyrStill(HUND,u<1?'stå':'sitte',t);if(REISE.fase==='vei')P.hale=0;q.translate(-8*HUND.cm*2,0);tegnDyr(q,HUND,P);q.restore()}
  sykkelramme(b.farge,K1).sett(q,0,0);if(b.harKurv)sykkelkurv(K1).sett(q,62,-79);ben(b.tråkk)}
// Sykler som ingen sitter på, og stativet bak på bilen
const sykkelkø=()=>REISE?.sykler&&REISE.fase==='sykkel'?[[-50,()=>sykkelstativ(ag)],...REISE.sykler.filter(b=>b.o>0&&b.på<.5).map(b=>[b.o<1?b.y:b.y+.2,()=>{const e=kl(0,1,b.o),z=lerp(1,fs(b.y)*b.av.sk,e);ag.save();ag.translate(lerp(-30,b.x,e),lerp(-79,b.y,e)-sin(e*pi)*26);ag.scale(z*lerp(.22,1,kl(.25,1,e)),z);tegnSykkel(ag,b);ag.restore();if(e>.9)skygger.push([{x:b.x,y:b.y,dir:1},-78,-7,152,14])}])]:[];
const STATIVX=[-30,-52];
function sykkelstativ(q){const n=REISE.sykler.map(b=>b.o<=0),k=Math.round(D*2)/2;(SBILDE['stativ'+n+k]??=sprite(90,130,k,72,170,g=>{for(const i of[1,0])if(n[i])sykkel(g,STATIVX[i],-112,SFARGER[i]);g.strokeStyle='#8f9498';g.lineWidth=3;for(const y of[-150,-80])g.stroke(poly([[2,y],[-58,y]],false))})).sett(q,0,0)}
// Bilen tegnes uten det som henger i stativet, for det tegnes for seg
function utenSykler(q,f){if(!REISE?.sykler){f();return}q.save();q.beginPath();q.rect(-2000,-2000,5000,4000);q.rect(-80,-172,81.5,106);q.clip('evenodd');f();q.restore()}
// Lykt foran og bak når det er mørkt
function sykkellys(n){if(!REISE?.sykler||n<.05)return;for(const b of REISE.sykler)if(b.på>0){const z=fs(b.y)*b.av.sk;glød('gul',b.x+48*z,b.y-92*z,16,n*.9);glød('varm',b.x+130*z,b.y-50*z,110*z,n*.5);glød('ild',b.x-77*z,b.y-74*z,14,n*.8)}}

// ---- På veien ----
const sykkelmål=()=>({z:w<700?w/470:min(w/800,h/590),x:w*.47,y:h*(w<700?.68:.75)});
function tegnSyklende(E,k,ox,oy){if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}
  const R=REISE,q=ag;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,akt.width,akt.height);q.setTransform(k,k*R.hell,0,k,ox,oy);q.lineCap=q.lineJoin='round';
  for(const a of(R.liten?[R.c,R.s]:[R.c,R.s,A.dyr]).sort((a,b)=>a.y-b.y))a.sk?person(q,a,E):dyret(q);
  // Svettedråper opp bakken
  const b=R.s.sykkel;if(b.opp>.5)for(let i=0;i<3;i++){const f=(t*1.1+i/3)%1,z=fs(R.s.y)*R.s.sk;q.globalAlpha=(1-f)*.9;q.fillStyle='#9fd4f2';q.fill(el(R.s.x+(18-14*f-i*9)*z,R.s.y+(-176-22*sin(f*pi*.8)+i*5)*z,1.7*z,2.6*z,.4))}q.globalAlpha=1;
  for(const[a]of skygger.splice(0)){const f=fs(a.y)*(a.sk||HUND.cm);g.globalAlpha=.55;g.drawImage(GLØD.mørk,a.x-85*f,a.y-8*f,170*f,16*f)}g.globalAlpha=1;
  const T=tmp.getContext('2d');T.setTransform(1,0,0,1,0,0);T.globalCompositeOperation='copy';T.drawImage(akt,0,0);T.globalCompositeOperation='multiply';T.fillStyle=rgb(mix(E.amb,'#ffffff',.16*E.lampe));T.fillRect(0,0,tmp.width,tmp.height);T.globalCompositeOperation='destination-in';T.drawImage(akt,0,0);T.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0);g.restore();g.save();g.globalCompositeOperation='lighter';sykkellys(E.lampe);g.restore();g.globalAlpha=1}
// Fareskiltet før bakken
function bakkeskilt(g,Sk){g.fillStyle=Sk('#d2302a');g.strokeStyle=Sk('#d2302a');g.lineJoin='round';g.lineWidth=14;const p=poly([[50,-286],[96,-208],[4,-208]]);g.stroke(p);g.fillStyle=Sk('#f6f4ee');g.fill(p);g.fillStyle=Sk('#1a1a1a');g.fill(poly([[20,-214],[80,-214],[80,-236]]));g.font='800 20px system-ui,sans-serif';g.textAlign='center';g.fillText('8 %',46,-238)}
