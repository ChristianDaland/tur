// Festene: juletreet fra 23. desember til 4. januar, juleaften, 17. mai og bursdager. Nyttårsaften har sin egen fil (nyttar.js).
// Pynten står framme hele dagen. Selve feiringen spilles som en historie, av seg selv når dagen er der, eller fra menyen
const TRE=[-15,62],FLAGGSTANG=[-34,20];
// Bursdagene ligger bare på enheten, sammen med de andre valgene
const DAGER=[31,29,31,30,31,30,31,31,30,31,30,31],rensBursdag=b=>{const m=+b?.m,d=+b?.d,å=+b?.å,n=rensNavn(b?.navn);return m>=1&&m<=12&&d>=1&&d<=DAGER[m-1]?{navn:n,d:floor(d),m:floor(m),å:å>=1900&&å<=2100?floor(å):0}:null};
SET.bursdager=(Array.isArray(SET.bursdager)?SET.bursdager:[]).map(rensBursdag).filter(Boolean).slice(0,40);
const skuddår=å=>å%4===0&&å%100!==0||å%400===0;
// De som er født 29. februar, feires den 28. når det ikke er skuddår
const dagensBursdager=(D=klokkeNå())=>{const m=D.getMonth()+1,d=D.getDate();return SET.bursdager.filter(b=>b.navn&&b.m===m&&(b.d===d||b.m===2&&b.d===29&&d===28&&!skuddår(D.getFullYear())))};
const erDag=n=>{const D=klokkeNå(),m=D.getMonth()+1,d=D.getDate();return n==='tre'?m===12&&d>=23||m===1&&d<=4:n==='jul'?m===12&&d===24:n==='mai'?m===5&&d===17:dagensBursdager(D).length>0};
// Er pynten framme? Den kommer også fram mens feiringen vises fra menyen
const pynt=n=>erDag(n)||HIST?.fest===n||n==='tre'&&(HIST?.fest==='jul'||nyDemo!==null);
const datotall=D=>D.getFullYear()*1e4+D.getMonth()*100+D.getDate(),bursdagFeiret=()=>{const s=les('tur-fest',{})?.bursdag;return s>0&&datotall(new Date(s))===datotall(klokkeNå())};
// Når på dagen de feirer av seg selv, i timer, og hvor mange timer det går før de gjør det igjen
const FESTTID={jul:[17,22.5,2],mai:[9,20,2],bursdag:[8,21,3]},OG=l=>l.length<2?l[0]||'':l.slice(0,-1).join(', ')+(NB()?' and ':' og ')+l.at(-1);
const GAVE={male:['palett','En palett! Tusen takk!','A palette! Thank you!'],spill:['brett','Et nettbrett! Tusen takk!','A tablet! Thank you!'],ipad:['brett','Et nettbrett! Tusen takk!','A tablet! Thank you!'],frisbee:['disk','En ny frisbee! Tusen takk!','A new frisbee! Thank you!'],fiske:['bok','En bok om fisk! Tusen takk!','A book about fish! Thank you!'],foto:['kamera','Et kamera! Tusen takk!','A camera! Thank you!']};
const FEST={
  jul(){const i=barnet(1)&&!barnet(0)?1:0,x=TRE[0];return{tittel:['God jul!','Merry Christmas!'],r:[i,1-i],
    start:{a:{til:[x+94,108],dir:-1,still:'stå'},b:{til:[x-92,108],dir:1,still:'stå'},d:{til:[x+190,128],dir:-1,gjør:'sitte'}},
    steg:[{si:['a','God jul!','Merry Christmas!'],a:{still:'snakke'}},{si:['b','God jul! Se så mange pakker!','Merry Christmas! Look at all the presents!'],a:{still:'se'},b:{still:'snakke'}},
      // Rundt juletreet, to runder, mens de synger
      {si:['a','Først går vi rundt juletreet!','First we walk around the tree!'],b:{still:'se'}},{skjer:'rundtTreet',se:x},
      {si:['a','Denne er til deg!','This one is for you!'],a:{still:'holdGave'},b:{still:'se'}},{skjer:'gaveTilB',se:x},{b:{still:'holdGave'},a:{still:'se'},skjer:'fikkGave',si:['b','Oi! Hva kan det være?','Oh! What can it be?']},{skjer:'riv',b:{still:'visGave'},si:['b','Ullsokker!','Woolly socks!']},
      {b:{still:'holdGave'},skjer:'nyGave',si:['b','Og denne er til deg!','And this one is for you!']},{skjer:'gaveTilA',b:{still:'se'},se:x},{a:{still:'holdGave'},skjer:'fikkGave',sek:1.2,se:x},{skjer:'riv',a:{still:'visGave'},si:['a','… Ullsokker!','… Woolly socks!']},{a:{still:'jubel'},b:{still:'jubel'},sek:1.6,se:x},
      {skjer:'dyrGave',d:{til:[x+128,120],dir:-1,gjør:'stå',løp:true},a:{still:'se'},b:{still:'se'},se:'d'},{si:['d'],se:'d'},{a:{dir:1},si:['a',...(HUND.katt?['Og en ball til katten!','And a ball for the cat!']:['Og et bein til hunden!','And a bone for the dog!'])]},{si:['b','For en fin julaften','What a lovely Christmas Eve']},{sek:1,se:x}]}},
  mai(){const i=barnet(1)&&!barnet(0)?1:0;return{tittel:['Gratulerer med dagen!','Happy 17 May!'],r:[i,1-i],
    start:{a:{til:[90,96],dir:1,still:'vifte'},b:{til:[196,98],dir:-1,still:'vifte'},d:{til:[300,120],dir:1,gjør:'sitte'}},
    steg:[{si:['a','Gratulerer med dagen!','Happy Constitution Day!']},{si:['b','Hør! Nå kommer barnetoget!','Listen! Here comes the parade!'],a:{still:'viftSide'},b:{still:'viftSide'}},{skjer:'tog',a:{dir:-1},b:{dir:-1},sek:4.5,se:120},{a:{still:'vifte'},b:{still:'vifte'},si:['a','Hurra! Hurra! Hurra!','Hooray! Hooray! Hooray!'],se:140},{sek:3.5,se:160},{si:['b','Så fine de er!','They look wonderful!'],a:{dir:1},b:{dir:1},se:200},{skjer:'togFerdig',sek:1,se:240},
      {a:{still:'spisIs',dir:1},b:{still:'spisIs',dir:-1},sek:2.4,se:'b'},{si:['a','Dette er min femte is','This is my fifth ice cream']},{si:['b','Bare den femte?','Only your fifth?']},{d:{til:[262,112],dir:-1,gjør:'stå',løp:true},se:'d'},{skjer:'dyrIs',b:{still:'vente'},si:['b','Hei! Isen min!','Hey! My ice cream!'],se:'b'},{a:{still:'jubel'},si:['a','Hurra for 17. mai!','Hooray for 17 May!']},{sek:1,se:'a'}]}},
  bursdag(){const l=dagensBursdager(),alle=l.map(b=>b.navn),D=klokkeNå(),lik=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase(),i=AVT.findIndex(a=>a.navn&&alle.some(n=>lik(a.navn,n))),h=i<0?barnet(1)&&!barnet(0)?1:0:i,å=l[0]?.å,år=å?D.getFullYear()-å:0,G=GAVE[AVT[h].liker]||GAVE.foto,hvem=OG(alle)||AVT[h].navn,sett=v=>hvem?v.replace('{}',', '+hvem):v.replace('{}','');
    return{tittel:[sett('Gratulerer med dagen{}!'),sett('Happy birthday{}!')],r:[h,1-h],data:{lys:år>0?min(år,12):7,alder:år,gavebilde:G[0],borte:i<0&&alle.length>0},
    start:{a:{til:[226,50],dir:1,still:'sitteGlad'},b:{til:[424,50],dir:-1,still:'sitteGlad'},d:{til:[318,124],dir:1,gjør:'sitte'}},
    steg:[{si:['b',sett('Gratulerer med dagen{}!'),sett('Happy birthday{}!')],b:{still:'sitteKlapp'}},{skjer:'syng',si:['b','Hurra for deg som fyller ditt år!','Hooray for you on your birthday!']},{si:['b','Ja, deg vil vi gratulere!','We wish you all the best!']},...(år>0?[{b:{still:'sitteGlad'},si:['b',år+' år! Tenk det!',år+' years! Imagine!']}]:[]),
      {skjer:'stille',b:{still:'sitteGlad'},si:i<0&&alle.length?['a','Da blåser jeg for '+OG(alle)+'!','I will blow for '+OG(alle)+'!']:['b','Ønsk deg noe, og blås!','Make a wish, and blow!']},{a:{still:'sitteLad'},sek:1.1,se:'a'},{a:{still:'sitteBlås'},skjer:'blås',sek:2.6,se:'a'},{a:{still:'sitteGlad'},b:{still:'sitteKlapp'},skjer:'konfetti',si:['b','Hurra!','Hooray!']},
      {b:{still:'sitteGave'},skjer:'taGave',si:['b',...(i<0&&alle.length?['Og en pakke til deg, for at du er så snill','And a present for you, for being so kind']:['Denne er til deg!','This one is for you!'])]},{skjer:'gaveOverBord',b:{still:'sitteGlad'},se:326},{a:{still:'sitteGave'},skjer:'fikkGave',sek:1.3,se:'a'},{skjer:'riv',a:{still:'sitteVis'},b:{still:'sitteKlapp'},si:['a',G[1],G[2]]},
      {a:{still:'sitteGlad'},b:{still:'sitteGlad'},si:['b','Og nå skal vi ha kake!','And now for the cake!']},{d:{til:[340,72],dir:-1,gjør:'stå'},se:326},{skjer:'spisKake',sek:1.4,se:326},{a:{still:'sitteUndre'},b:{still:'sitteUndre'},si:['b','Hvem har spist av kaken?','Who has been at the cake?']},{si:['d'],se:'d'},{a:{still:'sitteGlad'},b:{still:'sitteGlad'},si:['a','Det var visst flere som ville feire','Someone else wanted to celebrate too']},{sek:1,se:326}]}}};
function startFest(n){if(FEST[n])avbrytUtflukt();if(!FEST[n]||!klarNå||REISE||!rekker(HISTLENGDE))return false;if(HIST)stoppHistorie();const F=FEST[n](),[i,j]=F.r;REDSKAP.pakke=festTing('gave:0:22:17');begynn('',{start:F.start,steg:F.steg,viser:n==='bursdag'?'bursdag':''},{a:A['p'+i],b:A['p'+j],d:A.dyr});Object.assign(HIST,{fest:n,farge:0,...F.data});KAM.hånd=0;visTittel(F.tittel[NB()]);if(n==='mai')lagTog();return true}
// Av seg selv på selve dagen. Det huskes når de feiret sist, så det ikke begynner på nytt hver gang appen åpnes
function kanskjeFest(){if(spoler||offset!==null||!nå||nå==='natt'||t<25||!$('panel').hidden)return;const D=klokkeNå(),T=D.getHours()+D.getMinutes()/60;for(const n in FESTTID){const[fra,til,om]=FESTTID[n];if(T<fra||T>=til||!erDag(n))continue;const S=les('tur-fest',{})||{},gått=D.getTime()-S[n];if(gått>=0&&gått<om*36e5)continue;if(opptatteNå())return;if(startFest(n))lagre('tur-fest',{...S,[n]:D.getTime()});return}}

// ---- Hendelsene ----
const pakkeKast=(a,b)=>{const p=q=>[q.x+q.dir*28*fs(q.y)*q.sk,q.y,(SETE[q.still]?80:108)*fs(q.y)*q.sk],A1=p(a),B1=p(b);HIST.disk={a:A1,b:B1,t:0,bue:26,sving:0,tid:.75,ting:'pakke'}};
Object.assign(HENDER,{rundtTreet(){const{a,b,d}=HIST.r,rundt=(p,v0)=>{p.vei=[];for(let i=1;i<=16;i++){const v=v0+i*pi/4;p.vei.push([TRE[0]+cos(v)*88,TRE[1]+6+sin(v)*36])}p.vei.push([p.x,p.y]);p.sluttdir=p===a?-1:1;p.fart=112};rundt(a,.5);rundt(b,.5+pi);HIST.syng=['a','b'];HIST.rundt=t;if(!HUND.katt){d.vei=[];for(let i=2;i<=15;i++){const v=.5+pi*.45+i*pi/4;d.vei.push([TRE[0]+cos(v)*112,TRE[1]+14+sin(v)*46])}d.vei.push([TRE[0]+190,128]);d.fart=138;d.sluttdir=-1}},
  gaveTilB(){HIST.syng=null;pakkeKast(HIST.r.a,HIST.r.b);HIST.r.a.still='se'},gaveTilA(){pakkeKast(HIST.r.b,HIST.r.a)},fikkGave(){HIST.disk=null;HIST.syng=null},nyGave(){HIST.farge=1;REDSKAP.pakke=festTing('gave:1:22:17')},
  riv(){HIST.riv=t;const a=[HIST.r.a,HIST.r.b].find(p=>['visGave','sitteVis'].includes(p.still))||HIST.r.a;HIST.rivAv=a},dyrGave(){HIST.r.d.bærer=null;HIST.dyrGave=t},
  syng(){HIST.syng=['b']},stille(){HIST.syng=null},blås(){HIST.blåst=t},konfetti(){HIST.konfetti=t},taGave(){HIST.tatt=true},gaveOverBord(){pakkeKast(HIST.r.b,HIST.r.a)},spisKake(){HIST.spist=true;HIST.spistTid=t},
  tog(){HIST.tog=t},togFerdig(){},dyrIs(){HIST.dyrIs=t}});
{const f=HENDER.riv;HENDER.riv=()=>{f();if(HIST.fest==='jul')HIST.syng=null}}

// ---- Barnetoget ----
// Seks barn med hver sitt flagg. De tegnes ett og ett mens de voksne prater, så bildet ikke stopper opp
let TOG=[];
async function lagTog(){const H=HIST,l=[];TOG=l;const valg=[['jente','sju',1,5,'fletter',1],['gutt','ti',0,2,'bustete',4],['jente','fire',3,3,'hestehale',7],['gutt','sju',4,0,'krøller',2],['jente','ti',5,0,'lang',8],['gutt','fire',1,4,'kort',3]];
  for(const[i,[kjønn,barnealder,hud,hår,frisyre,j]]of valg.entries()){await pause();if(HIST!==H||!klarNå)return;const før=seed;seed=71+i;const T=tolk(rens({kjønn,barnealder,hud:HUDER[hud],hår:HÅRF[hår],frisyre,bygning:'vanlig',høyde:'middels',klær:i%2?'skalljakke':'genser',jakke:TØYF[j],bukse:BUKSEF[i%4],sko:SKOF[i%4],plagg:'ingen'}),false,ROM(L.sted)?'rom':''),D=lagPerson(T,min(3,s0*dpr*1.5));seed=før;
    l.push({n:'tog'+i,D,sk:D.skala,x:-330-i*92,y:152+(i%2)*9,dir:1,c:i*.37,vei:[],still:'stå',borte:false})}}
function festliv(dt){if(HIST?.fest!=='mai'){if(TOG.length)TOG=[];return}if(HIST.tog)for(const a of TOG){if(!a.går&&!a.ferdig)a.vei=[[1020,a.y]];flytt(a,dt,152);if(!a.vei.length)a.ferdig=true}}
function tegnTog(q,a){if(!HIST?.tog||a.ferdig||a.x<VX0-60||a.x>VX1+60)return;const f=fs(a.y)*a.sk,P=gange(a.c+a.n.charCodeAt(3)*.31,1,0,false,1);P.f=[24+sin(t*3+a.c)*3,-138+sin(t*5+a.c*2)*5];P.hf='flagg';P.sløyfe=1;q.save();q.translate(a.x,a.y);q.scale(f,f);skygger.push([a,-30,-8,60,14]);tegnPerson(q,a.D,P);q.restore()}

// ---- Tingene i hånden, og stillingene ----
const flaggting={sett:q=>{q.strokeStyle='#d8c9a4';q.lineWidth=1.5;q.lineCap='round';q.stroke(ln([[0,7],[0,-34]]));vaiende(q,.6,-34,25,t*.7,1)}};
Object.assign(NYTING,{flagg:()=>flaggting,gave:()=>festTing(`gave:${HIST?.farge||0}:22:17`),gaveting:()=>HIST?.gavebilde?REDSKAP[HIST.gavebilde]:festTing('sokker'),is:()=>festTing('is'),tøffel:()=>festTing('tøffel')});
Object.assign(SETE,{sitteGlad:50,sitteKlapp:50,sitteLad:50,sitteBlås:50,sitteGave:50,sitteVis:50});
const sitteFest=(t,o)=>({vis:'side',sitter:1,h:[-6,-50],l:-.02+sin(t*1.3)*.008,n:[22,-72],f:[29,-67],fn:[34,-9],ff:[42,-9],...o});
Object.assign(STILL,{sitteGlad:t=>sitteFest(t,{u:t%6>3.4?'latter':''}),sitteKlapp:t=>{const q=abs(sin(t*8.5))*5;return sitteFest(t,{n:[20+q,-100],f:[32-q,-101],u:'latter'})},
  sitteLad:t=>sitteFest(t,{l:-.16,hr:-.1,n:[20,-74],f:[27,-70],u:'undring'}),sitteBlås:t=>sitteFest(t,{l:.42,profil:1,hr:-.18,n:[26,-66],f:[33,-63]}),sitteGave:t=>sitteFest(t,{n:[27,-80],f:[33,-79],hn:'gave',u:'latter'}),sitteVis:t=>sitteFest(t,{l:-.05,n:[27,-104+sin(t*3)*1.6],f:[30,-74],hn:'gaveting',u:'latter'}),
  holdGave:t=>nyStå(t,{n:[26,-108],f:[31,-107],hn:'gave',u:'latter'}),visGave:t=>nyStå(t,{l:-.03,n:[27,-132+sin(t*3)*1.6],f:[17,-94],hn:'gaveting',u:'latter'}),
  vifte:t=>({vis:'front',h:[0,-90+sin(t*3)*.8],l:0,n:[-20,-89],f:[29+sin(t*5)*6,-158+cos(t*5)*2],ff_:1,fn:[-9.5,-9],ff:[9.5,-9],hf:'flagg',tv:sin(t*5)*.26,u:'latter'}),
  viftSide:t=>nyStå(t,{n:[30+sin(t*4.4)*4,-141+sin(t*4.4+1)*4],hn:'flagg',tv:sin(t*4.4)*.2,u:'latter'}),
  spisIs:t=>{const u=t%3.4,q=kl(0,.6,u)*(1-kl(1.4,2,u));return nyStå(t,{n:[lerp(26,15,q),lerp(-112,-136,q)],hn:'is',tv:-.1-q*.25,u:q>.6?'blunk':'latter'})}});
// Luen, partyhatten eller nattluen den har på seg
const hodeplagg=a=>pyjamas(a)?'nattlue':HIST?.fest==='bursdag'?'hatt:'+a.i:pynt('jul')?'lue':null;

// ---- Tegningen i leiren ----
const PAKKER=[[-46,70,3,30,20],[-28,78,0,22,17],[14,71,1,34,22],[36,77,2,20,24],[-8,82,4,28,12],[-62,79,5,18,18],[52,68,0,26,16],[-40,88,1,20,12],[24,88,3,24,14],[2,70,5,20,28],[-22,66,2,24,26],[60,84,4,20,17]];
function festkø(){const u=[],jul=pynt('jul'),bd=pynt('bursdag');
  if(pynt('tre'))u.push([TRE[1],()=>{ting(ag,festTing('tre'),...TRE);},[TRE[0],.2]]);
  if(jul)PAKKER.forEach(([x,y,i,b,h],n)=>{if(HIST?.fest==='jul'&&(n===1&&HIST.i>3||n===3&&HIST.i>6))return;u.push([y,()=>ting(ag,festTing(`gave:${i}:${b}:${h}`),TRE[0]+x*.92,y),[TRE[0],.2]])});
  if(HIST?.dyrGave&&!HIST.r.d.vei.length)u.push([A.dyr.y+3,()=>{const x=TRE[0]+92,y=124;if(HUND.katt){ag.fillStyle='#c0272d';ag.fill(el(x,y-9,9,9));ag.strokeStyle='#e88a84';ag.lineWidth=1;for(const v of[0,.7,1.5])ag.stroke(el(x,y-9,8.4,3.4,v));ag.stroke(ln([[x+8,y-3],[x+18,y],[x+26,y-2]]))}else festTing('bein').sett(ag,x,y-4,1.7)}]);
  if(pynt('mai')&&L.sted!=='oslo')u.push([FLAGGSTANG[1],()=>{const[x,y]=FLAGGSTANG,H=402*uteNå();ag.lineCap='round';ag.strokeStyle='#efeae0';ag.lineWidth=5;ag.stroke(poly([[x,y],[x,y-H]],false));ag.lineWidth=1.4;ag.strokeStyle='rgba(80,80,90,.35)';ag.stroke(poly([[x+2.2,y],[x+2.2,y-H]],false));ag.fillStyle='#e6b93c';ag.fill(el(x,y-H-3,4.6,4.6));if(uteNå()>.95)vaiende(ag,x+3,y-H+6,122,0,1)}]);
  for(const a of TOG)u.push([a.y,()=>tegnTog(ag,a)]);
  if(bd)u.push([44,()=>tegnBallonger(ag,472,44),[472,.3]],[47.2,()=>{const f=fs(47),y=47-62*f;tegnKake(ag,300,y+2,f*1.05,HIST?.lys||dagensLys(),HIST?.fest==='bursdag'?HIST.spist:bursdagFeiret());if(!(HIST?.fest==='bursdag'?HIST.tatt:bursdagFeiret()))festTing('gave:0:22:17').sett(ag,346,y+1,f*.82);festTing('gave:3:16:12').sett(ag,366,y+4,f*.9)},[326,.16]]);
  if(HIST?.fest)u.push([119.6,()=>festeffekter(ag)]);return u}
const dagensLys=()=>{const å=dagensBursdager()[0]?.å;return å?max(1,min(12,klokkeNå().getFullYear()-å)):7};
function festpynt(q){if(pynt('tre')&&uteNå()===1)SLØR.tre??={y:TRE[1]+.1,b:[-137,-165,107,92]};else delete SLØR.tre;if(pynt('mai'))tegnVimpler(q,true);else if(pynt('bursdag'))tegnVimpler(q,false)}
// Papir som flyr når pakken åpnes, konfetti, noter når de synger, og kakesmulene
function festeffekter(q){const H=HIST;q.save();if(H.riv){const u=t-H.riv,a=H.rivAv,F=PAKKEFARGER[H.fest==='jul'?H.farge:0];if(u<1.7){const z=fs(a.y)*a.sk,x=a.x+a.dir*28*z,y=a.y-(SETE[a.still]?88:116)*z;for(let i=0;i<34;i++){const v=i*2.39,r=(24+i%7*9)*u,X=x+cos(v)*r*1.25,Y=y+sin(v)*r*.8-34*u+92*u*u;q.save();q.translate(X,Y);q.rotate(v+u*7);q.globalAlpha=1-kl(1.1,1.7,u);q.fillStyle=F[i%3?0:1];q.fillRect(-4,-2.6*abs(cos(u*9+i)),8,5.2*abs(cos(u*9+i))+.6);q.restore()}}}
  if(H.konfetti){const u=t-H.konfetti;if(u<4.2)for(let i=0;i<90;i++){const h1=fyrtilf(i),h2=fyrtilf(i+90),v=min(1,u*2.2),X=326+(h1-.5)*330*v+sin(u*3+i)*7,Y=-60-(1-(1-v)**2)*(60+h2*95)+max(0,u-.4)*(34+h2*26);if(Y>70)continue;q.save();q.translate(X,Y);q.rotate(u*4+i);q.globalAlpha=1-kl(3.2,4.2,u);q.fillStyle=['#e2562f','#f2c230','#2f8f86','#d83f7c','#3f74b8'][i%5];q.fillRect(-2.6,-1.6,5.2,3.2*abs(sin(u*6+i))+.5);q.restore()}}
  const noter=(x,y)=>{for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;q.save();q.translate(x+sin(u*6+i)*9+i*7,y-u*56);q.globalAlpha=sin(u*pi)*.95;q.font='700 21px system-ui';q.lineWidth=3;q.strokeStyle='rgba(30,40,46,.75)';q.strokeText(i%2?'♫':'♪',0,0);q.fillStyle='#fff6dc';q.fillText(i%2?'♫':'♪',0,0);q.restore()}};
  for(const k of H.syng||[]){const a=H.r[k];noter(a.x+10,a.y-(SETE[a.still]&&!a.går?146:182*a.sk)*fs(a.y))}
  if(H.tog){const a=TOG.filter(q=>!q.ferdig&&q.x>VX0)[0];if(a)noter(a.x-90,a.y-200)}
  if(H.dyrIs&&t-H.dyrIs<9&&!A.dyr.går){const d=A.dyr,f=fs(d.y),M=munn(HUND,blend.dyr||dyrStill(HUND,'stå',t));q.translate(d.x+d.dir*(M[0]+5)*f,d.y+M[1]*f);q.rotate(d.dir*1.2);festTing('is').sett(q,0,6,f*.9)}
  if(H.spistTid&&t-H.spistTid<8&&!A.dyr.går){const d=A.dyr,f=fs(d.y),M=munn(HUND,blend.dyr||dyrStill(HUND,'stå',t));q.fillStyle='#fffaf0';for(const[x,y,r]of[[0,-2,3],[-4,-1,2.2],[2,1,2]])q.fill(el(d.x+d.dir*(M[0]+x)*f,d.y+(M[1]+y)*f,r*f,r*.8*f))}q.restore()}
// Lysene i treet og på kaken, i lag som lyser. n er hvor mørkt det er. Den som går eller sykler foran treet, dekker lysene
function festlys(n){if(SLØR.tre){const f=fs(TRE[1]);bakom(SLØR.tre,'lighter',q=>{const G=(k,x,y,r,a)=>{q.globalAlpha=a;q.drawImage(GLØD[k],x-r,y-r,r*2,r*2)};q.globalCompositeOperation='lighter';if(n>.02)G('varm',TRE[0],TRE[1]-70*f,118,n*.3);
    TRELYS.forEach(([x,y],i)=>{const b=.72+.28*sin(t*(1.1+i%4*.3)+i*2.4),X=TRE[0]+x*f,Y=TRE[1]+y*f;G('gul',X,Y,3.4+3*n,b*(.65+.35*n));G('varm',X,Y,8+8*n,b*(.2+.4*n))});G('gul',TRE[0],TRE[1]-146*f,13+9*n,.3+.4*n)})}
  for(const[x,y]of HIST?.kakelys||[])glød('gul',x,y,9+7*n,.35+.4*n)}

// ---- Menyen ----
const FESTNAVN={jul:['Juleaften','Christmas Eve'],mai:['17. mai','17 May'],bursdag:['Bursdag','Birthday']},FESTORD=[['Fester','Celebrations'],['De kommer av seg selv på dagen. Trykk på en for å se den nå, og trykk igjen for å stoppe. Juletreet står framme fra 23. desember til 4. januar.','They come on their own on the day. Tap one to see it now, and tap again to stop. The Christmas tree is out from 23 December to 4 January.'],['Bursdager','Birthdays'],['Skriv navn og dato, så feirer de med kake, pakker og lys på dagen. Året kan stå tomt. Listen lagres bare på denne enheten.','Add names and dates, and they celebrate with cake, presents and candles on the day. The year is optional. The list is stored only on this device.'],['Legg til bursdag','Add birthday'],['Navn','Name'],['Dag','Day'],['Måned','Month'],['Født år','Birth year'],['Fjern','Remove']],FO=i=>FESTORD[i][NB()];
function tegnFester(){$('festtittel').textContent=FO(0);$('festhjelp').textContent=FO(1);$('bdtittel').textContent=FO(2);$('bdhjelp').textContent=FO(3);$('nybursdag').textContent=FO(4);
  $('festene').replaceChildren(...Object.keys(FESTNAVN).map(n=>lag('button',{'aria-pressed':HIST?.fest===n,disabled:!rekker(HISTLENGDE),onclick:()=>{if(HIST?.fest===n){stoppHistorie();tegnFester();return}if(startFest(n))vis(false)}},FESTNAVN[n][NB()])));nyttårsknapp();tegnBursdager()}
const måneder=()=>[...Array(12)].map((_,i)=>new Date(2024,i,15).toLocaleDateString(NB()?'en-GB':'nb-NO',{month:'long'}));
function tegnBursdager(){const M=måneder();$('bursdagene').replaceChildren(...SET.bursdager.map((b,i)=>{
  const dag=lag('select',{'aria-label':FO(6),onchange:()=>{b.d=+dag.value;husk()}}),dager=()=>{const n=DAGER[b.m-1];b.d=min(b.d,n);dag.replaceChildren(...[...Array(n)].map((_,j)=>new Option(j+1+(NB()?'':'.'),j+1)));dag.value=b.d};dager();
  const mnd=lag('select',{'aria-label':FO(7),onchange:()=>{b.m=+mnd.value;dager();husk()}},...M.map((m,j)=>new Option(m,j+1)));mnd.value=b.m;
  return lag('div',{className:'bursdag'},lag('input',{value:b.navn,maxLength:14,placeholder:FO(5),'aria-label':FO(5),autocomplete:'off',spellcheck:false,oninput:e=>{b.navn=rensNavn(e.target.value);husk()}}),dag,mnd,lag('input',{value:b.å||'',maxLength:4,inputMode:'numeric',placeholder:FO(8),'aria-label':FO(8),autocomplete:'off',className:'fødtår',oninput:e=>{const v=+e.target.value;b.å=v>=1900&&v<=klokkeNå().getFullYear()?v:0;husk()}}),lag('button',{textContent:'×','aria-label':FO(9)+' '+(b.navn||''),onclick:()=>{SET.bursdager.splice(i,1);husk();tegnBursdager();$('nybursdag').focus()}}))}))}
$('nybursdag').onclick=()=>{if(SET.bursdager.length>=40)return;const D=klokkeNå();SET.bursdager.push({navn:'',d:D.getDate(),m:D.getMonth()+1,å:0});husk();tegnBursdager();$('bursdagene').lastChild.firstChild.focus()};
