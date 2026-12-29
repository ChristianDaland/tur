// Natten: trykker noen på bilen eller teltet mens de sover, kommer de ut i pysjamas og ser hvem det var.
// Gjentar det seg, blir de gradvis mer oppgitt. Av og til kommer det en ugle og setter seg på taket
const VEKT={n:0,sist:-1e9,lys:false},PYSJ={av:null},GLEMT=600,KASTET={fra:-99};let SKILT=null;
const pyjamas=a=>PYSJ[a.n]&&PERS[a.n]===PYSJ[a.n]||!!(HIST?.natt&&a!==A.dyr);
// Hver gang de blir vekket, spilles neste i rekken. a har lykten, og b kommer rett bak
const UT=(d,fart=104)=>({a:{til:[262,108],dir:1,still:'lykt',fart},b:{til:[372,112],dir:-1,still:'kikke',fart},...(d?{d:{til:[455,126],dir:-1,gjør:'stå'}}:{})}),
  INN={skjer:'leggSeg',a:{til:[316,8],fart:90},b:{til:[316,9],fart:90},d:{til:[316,10]},sek:.2,se:316};
const VEKKET=[
  ()=>({start:UT(),steg:[{si:['a','Hallo? Er det noen der?','Hello? Is anyone there?']},{a:{dir:-1},b:{dir:1},sek:1.8,se:300},{si:['b','Jeg hørte et bank','I heard a knock']},{a:{dir:1},b:{dir:-1},sek:1.4},{si:['a','Det var sikkert bare vinden','It was probably just the wind']},{b:{still:'gjespe'},sek:1.8,se:'b'},{si:['b','God natt, da','Good night, then']},INN]}),
  ()=>({start:UT(false,112),steg:[{si:['b','Nå igjen?','Again?']},{a:{dir:-1},b:{still:'kikke',dir:1},sek:1.5,se:300},{si:['b','Kanskje det er en elg?','Maybe it is a moose?']},{a:{dir:1,still:'lyktNed'},b:{dir:-1},si:['a','Elger banker ikke på','Moose do not knock']},{a:{still:'peker'},b:{still:'stå'},si:['a','Vent … var det DEG?','Wait … was that YOU?']},{b:{still:'hofter'},si:['b','Ja, du der ute med fingeren!','Yes, you out there with the finger!']},INN]}),
  ()=>({start:UT(false,120),steg:[{a:{still:'hofter'},b:{still:'hofter'},si:['a','Ha ha. Veldig morsomt.','Ha ha. Very funny.']},{si:['b','Vi prøver å SOVE!','We are trying to SLEEP!'],b:{still:'stamp'}},{si:['a','Jeg drømte om vafler','I was dreaming of waffles']},{si:['a','Med brunost!','With brown cheese!'],a:{still:'stamp'}},{b:{still:'peker'},si:['b','Ikke gjør det igjen!','Do not do it again!']},INN]}),
  ()=>({start:UT(false,128),steg:[{a:{still:'stamp'},b:{still:'hofter'},si:['a','NEI, vet du hva!','NOW, look here!']},{a:{still:'peker'},si:['a','Hvis du gjør det én gang til, så …','If you do that once more, then …']},{b:{still:'vente',dir:-1},a:{still:'undre'},sek:1.6,se:'a'},{si:['b','Så hva?','Then what?']},{a:{still:'peker'},si:['a','… så lager jeg et SKILT!','… then I will make a SIGN!']},{b:{still:'stå'},si:['b','Oi. Nå er det alvor.','Oh. This is serious.']},INN]}),
  ()=>({start:{a:{til:[222,108],dir:1,still:'stå',fart:120},b:{til:[330,112],dir:-1,still:'hofter',fart:120}},steg:[{skjer:'skilt',a:{still:'bøy'},sek:1.1,se:150},{a:{still:'hofter',dir:1},si:['a','Sånn! Kan du lese?','There! Can you read?'],se:170},{b:{still:'siktTøffel'},si:['b','Og her er tøffelen min!','And here is my slipper!']},{skjer:'kastTøffel',b:{still:'kastTøffel'},sek:1.5,se:'b'},{b:{still:'jubel'},si:['b','Blink!','Bullseye!']},{b:{still:'stå'},si:['b','Hm. Nå er jeg kald på foten.','Hm. Now my foot is cold.']},INN]}),
  ()=>({start:{...UT(true,110),d:{til:[300,132],dir:-1,gjør:'stå'}},steg:[{si:['a','Nå har du vekket '+(HUND.katt?'katten':'hunden')+' også!','Now you have woken the '+(HUND.katt?'cat':'dog')+' too!'],a:{still:'hofter'}},{si:['d'],se:'d'},{si:['b','Hør. Selv '+(HUND.katt?'katten':'hunden')+' er sur.','Hear that? Even the '+(HUND.katt?'cat':'dog')+' is cross.'],b:{still:'hofter'}},{skjer:'dyrSur',d:{gjør:'sitte'},sek:1.2,se:'d'},{a:{still:'gjespe'},b:{still:'gjespe'},sek:2,se:300},INN]}),
  ()=>({start:UT(true,84),steg:[{a:{still:'gjespe'},si:['b','Greit. Vi gir opp.','Fine. We give up.']},{b:{still:'peker'},si:['b','Vi synger for deg, så sovner du','We will sing you to sleep']},{skjer:'nattasang',a:{still:'stå'},b:{still:'stå'},si:['a','Bæ, bæ, lille lam …','Twinkle, twinkle, little star …'],sek:4.2,se:310},{skjer:'nattaSlutt',si:['b','Sover du nå?','Are you asleep now?'],b:{still:'kikke'}},{a:{still:'lyktNed'},si:['a','Hysj … God natt.','Shh … Good night.']},INN]})];
async function vekk(){if(VEKT.lys||HIST||REISE||nå!=='natt'||!A.p0.borte||!A.p1.borte||!klarNå||!rekker(HISTLENGDE))return false;VEKT.lys=true;const P=PERS,nr=byggNr;
  // Pysjamasen tegnes første gang den trengs, mens lyset inne tennes
  if(PYSJ.av!==P){for(const i of[0,1]){await pause();if(PERS!==P||nr!==byggNr){VEKT.lys=false;return false}PYSJ['p'+i]=lagPysj(i)}PYSJ.av=P}
  await new Promise(r=>setTimeout(r,500));VEKT.lys=false;if(PERS!==P||nr!==byggNr||HIST||REISE||nå!=='natt')return false;
  if(t-VEKT.sist>GLEMT)VEKT.n=0;const S=VEKKET[VEKT.n%VEKKET.length](),i=VEKT.n%2;VEKT.n++;VEKT.sist=t;
  begynn('',{...S,viser:''},{a:A['p'+i],b:A['p'+(1-i)],d:A.dyr});Object.assign(HIST,{natt:{p0:P.p0,p1:P.p1}});PERS.p0=PYSJ.p0;PERS.p1=PYSJ.p1;for(const n of['p0','p1'])delete blend[n];HIST.r.b.x=318;KAM.hånd=0;skremUgle();return true}
function lagPysj(i){const før=seed;seed=21+i;const k=s0*dpr*tett,rom=KLIMA[L.sted]==='rom',T=tolk(AVT[i],false,rom?'rom':'');if(!rom)Object.assign(T,{stoff:'pysj',pysj:['#5b86b4','#c0605f'][i],jakke:['#dfe8ef','#f6e6e2'][i],bukse:['#dfe8ef','#f6e6e2'][i],genser:['#c9d9e6','#efd3cf'][i],tofarge:false,skjerf:null,tur:false,plagg:'ingen',sko:['#6b4a3a','#b8808a'][i]});const D=lagPerson(T,min(4*tett,k*1.4*bl(T,.8,1)));seed=før;return D}
// Klærne byttes tilbake når de er inne igjen, eller når noe annet tar over
function avkle(){const N=HIST?.natt;if(!N)return;for(const n of['p0','p1']){if(PERS[n]===PYSJ[n])PERS[n]=N[n];delete blend[n]}}
Object.assign(HENDER,{leggSeg(){HIST.syng=null},skilt(){SKILT={fra:t}},kastTøffel(){const b=HIST.r.b,f=fs(b.y)*b.sk;KASTET.fra=t+.25;KASTET.x=b.x+b.dir*30*f;KASTET.y=b.y-150*f},dyrSur(){HIST.r.d.svar=t+1.1},nattasang(){HIST.syng=['a','b']},nattaSlutt(){HIST.syng=null}});
Object.assign(STILL,{kikke:t=>nyStå(t,{profil:1,l:.12+sin(t*1.3)*.03,h:[-3,-89],n:[17,-157],f:[10,-88],hr:sin(t*1.9)*.12,u:''}),
  gjespe:t=>{const q=sin(min(1,(t%3.2)/2.2)*pi);return nyStå(t,{l:-.05-.05*q,n:[lerp(22,10,q),lerp(-108,-151,q)],f:[13,-88],hr:-.16*q,u:'blunk'})},
  hofter:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-15,-96],f:[15,-96],ff_:1,nf:1,fn:[-11,-9],ff:[11,-9],u:'ned'}),
  stamp:t=>({vis:'front',h:[0,-90],l:sin(t*9)*.02,n:[-22,-101+sin(t*9)*3],f:[22,-101-sin(t*9)*3],fn:[-11,-9],ff:[11,-9-max(0,sin(t*9))*11],u:'undring'}),
  peker:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-15,-96],f:[27+sin(t*8)*4,-140],ff_:1,nf:1,fn:[-10,-9],ff:[10,-9],u:'undring'}),
  undre:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-20,-88],f:[7,-149],ff_:1,fn:[-9.5,-9],ff:[9.5,-9],hr:.09,u:'undring'}),
  bøy:t=>nyStå(t,{l:.42,h:[-6,-84],n:[36,-88],f:[42,-92],u:'ned'}),
  siktTøffel:t=>nyStå(t,{l:-.12,n:[-18,-146],f:[30,-118],hn:'tøffel',tv:-.5,u:'undring'}),kastTøffel:t=>nyStå(t,{l:.2,n:[42,-128],f:[-8,-92],u:'latter'})});
TEMPO.kastTøffel=40;
// ---- Uglen ----
// Den kommer flygende fra venstre, sitter en stund på taket, ser seg om og flyr videre
const UGLE={fase:null,neste:null},TAK={bobil:[142,-302],vogn:[96,-303],telt:[318,-272]},uglenPå=()=>TAK[L.kjt];
function sendUgle(){const[X]=uglenPå();Object.assign(UGLE,{fase:'inn',fra:t,x0:KAM.x-w/s/2-90,til:0,uhu:t+rand(7,10),sier:0,X});return true}
function skremUgle(){if(UGLE.fase==='sitter'||UGLE.fase==='inn'){UGLE.ut0=uglested();UGLE.fase='ut';UGLE.fra=t}}
function uglested(){const u=t-UGLE.fra,[X,Y]=uglenPå();if(UGLE.fase==='inn'){const q=min(1,u/4.2),e=1-(1-q)**1.7;return[lerp(UGLE.x0,X,e),Y-175*(1-e)**1.5-sin(e*pi)*22-10*(1-e)]}if(UGLE.fase==='ut'){const[x,y]=UGLE.ut0||[X,Y];return[x+u*u*34+u*70,y+sin(min(1,u/.9)*pi)*9-u*u*13]}return[X,Y]}
function ugleliv(){const natt=nå==='natt'&&!REISE;if(!natt){if(SKILT&&nå!=='natt')SKILT=null;UGLE.neste=null;if(REISE)UGLE.fase=null;else skremUgle()}
  else if(!UGLE.fase){UGLE.neste??=t+rand(35,100);if(t>UGLE.neste&&!HIST&&!VEKT.lys&&!spoler)sendUgle()}
  if(!UGLE.fase)return;const u=t-UGLE.fra;if(UGLE.fase==='inn'&&u>=4.2)Object.assign(UGLE,{fase:'sitter',fra:t,til:t+rand(18,34),uhu:t+rand(3,5),ut0:null});
  if(UGLE.fase==='sitter'){if(t>UGLE.uhu){UGLE.sier=t;UGLE.uhu=t+rand(7,12)}if(t>UGLE.til)skremUgle()}
  if(UGLE.fase==='ut'&&uglested()[0]>KAM.x+w/s/2+140){UGLE.fase=null;UGLE.neste=t+rand(240,600)}}
function tegnUglen(q){if(!UGLE.fase)return;const[x,y]=uglested(),u=t-UGLE.fra,rom=ROM(L.sted);q.save();q.translate(x,y);
  if(UGLE.fase==='sitter'){const s=t-UGLE.sier<1.5,vri=u<1.2?0:sin(floor(u/2.3)*2.4)*kl(0,.25,u%2.3)+sin(floor(u/2.3-1)*2.4)*(1-kl(0,.25,u%2.3))*(u>2.3);tegnUgle(q,{vri,blunk:u%3.7<.16||s&&t-UGLE.sier<1.3&&(t-UGLE.sier)%.6<.4,uhu:s&&(t-UGLE.sier)%.6<.4,skrå:sin(floor(u/5)*3)*.13*kl(0,.4,u%5),hjelm:rom})}
  else{const lander=UGLE.fase==='inn'?kl(3.2,4.1,u):0;q.rotate(UGLE.fase==='inn'?.1-.45*lander:-.16);q.translate(0,-22*lander-14);flyUgle(q,sin(t*(UGLE.fase==='ut'?13:lander>0?15:8.5)),rom)}q.restore()}
// Øynene lyser litt i mørket, ellers er den vanskelig å få øye på
function uglelys(n){if(UGLE.fase&&n>.05){g.globalAlpha=.34*n;tegnUglen(g);g.globalAlpha=1}if(UGLE.fase!=='sitter'||n<.05)return;const u=t-UGLE.fra;if(u%3.7<.16)return;const[x,y]=uglested();for(const s of[-1,1])glød('gul',x+s*7.4,y-52,8,n*.42)}
function uglePrat(boble){if(UGLE.fase==='sitter'&&t-UGLE.sier<1.7){const[x,y]=uglested();boble('Uhu! Uhu!',x,y-86)}}
const nattkø=()=>[[2,()=>tegnUglen(ag)],...(SKILT?[[96,()=>{const f=fs(96),e=min(1,(t-SKILT.fra)/.45);ag.save();ag.translate(92,96+46*(1-e));ag.scale(f*1.05,f*1.05);ag.beginPath();ag.rect(-70,-130,140,130-44*(1-e)+4);ag.clip();festTing('skilt:'+(NB()?'DO NOT/DISTURB':'IKKE/FORSTYRR')).sett(ag,0,0);ag.restore();if(e===1)skygger.push([{x:92,y:96,dir:1},-26,-6,56,12])}]]:[])];
// Tøffelen kommer flygende mot skjermen, treffer glasset og sklir ned
function tegnTøffel(q,ox,oy){const u=t-KASTET.fra;if(u<0||u>4.4)return;const c=festTing('tøffel:1'),e=min(1,u/.62),X=lerp(ox+KASTET.x*s,w*.5,e),R=min(w,h)*.3,Y=lerp(oy+KASTET.y*s,h*.4,e)-sin(e*pi)*h*.13,z=lerp(24*s*1.2,R*2.1,e**2.2)/38,sk=u>1.5?((u-1.5)**2)*h*.17:0;q.save();q.translate(X+(u>.62&&u<.9?sin(u*90)*5:0),Y+sk);q.rotate(e<1?e*9.6:9.6+(u>1.5?sin(u*3)*.05:0));if(e===1){const d=1+.12*Math.exp(-(u-.62)*9);q.scale(d,2-d)}q.shadowColor='rgba(0,0,0,.45)';q.shadowBlur=R*.12*e;q.shadowOffsetY=R*.05*e;c.sett(q,0,0,z);q.restore();
  if(u>.62&&u<1.15){q.save();q.globalAlpha=1-(u-.62)/.53;q.strokeStyle='#fff';q.lineWidth=max(3,R*.03);q.lineCap='round';for(let i=0;i<12;i++){const v=i/12*2*pi+.1,a=R*(1.12+(u-.62)*.6),b=a+R*.24;q.beginPath();q.moveTo(X+cos(v)*a,Y+sin(v)*a*.8);q.lineTo(X+cos(v)*b,Y+sin(v)*b*.8);q.stroke()}q.restore()}}
// Traff fingeren bilen, teltet eller uglen? Da svarer de som er der
function trykkNatt(X,Y){if(UGLE.fase==='sitter'){const[x,y]=uglested();if(abs(X-x)<38&&Y>y-92&&Y<y+10){UGLE.sier=t;UGLE.uhu=t+99;UGLE.til=t+1.7;return true}}
  if(nå!=='natt'||HIST||REISE)return false;const[x,y,b,hø]=KJ.boks;let inne=X>x+30&&X<x+b-30&&Y>y&&Y<y+hø;if(KJ.ute){tg.save();tg.setTransform(1,0,0,1,0,0);inne=tg.isPointInPath(TELTBANE,X,Y);tg.restore()}if(!inne)return false;vekk();return true}
