// Nyttårsaften: noen få raketter utover kvelden, nedtelling, champagne, skål og kyss ved midnatt, og fyrverkeri i fem minutter.
// Hunden løper inn i bilen og gjemmer seg hver gang det kommer en rakett. Alt følger klokken på enheten.
// Tiden T er sekunder fra midnatt: negativ før, positiv etter
const SHOW=300,KVELD=6*3600,ETTER=2400,NYTEKST={
  nb:{tidlig:['Det er altfor tidlig!','Klarer de ikke å vente?','Klokken er jo bare {}!','Noen tjuvstarter visst','Er det midnatt allerede?','Hallo! Klokken er {}!'],svar:['Noen har dårlig tid','De bare øver seg','Den var litt fin, da','Vi venter til klokken tolv','Der forsvant {dyr}!','Stakkars {dyr}!'],snart:['Nå er det ikke lenge igjen!','Snart, men ikke ennå!','Vent litt til, da!'],trygg:['Så, så. Det er trygt nå','Der er du jo!','Kom ut, det er over'],hund:'hunden',katt:'katten',
    klar:['Nå er det like før!','Jeg har glassene!'],klarBarn:['Nå er det like før!','Jeg har glassene!'],tell:['Tre!','To!','Én!'],godt:'Godt nytt år!',skål:['Skål!','Skål for det nye året!','Skål med eplemost!'],se:['Åååh!','Se på den!','Så fint!','Den var stor!','Oi oi oi!','Den var gull!','Så mange farger!','Se, der kommer det flere!','Dette er magisk','Bang!'],gjemt:['{Dyr} er trygg i bilen'],slutt:['For et show!','Det blir et fint år'],knapp:'Se nyttårsaften nå',stopp:'Stopp nyttårsaften',hjelp:'Rakettene kommer av seg selv på nyttårsaften, og fyrverkeriet starter klokken 00:00. Her kan du se det på forhånd.'},
  en:{tidlig:['It is far too early!','Can they not wait?','It is only {}!','Someone jumped the gun','Is it midnight already?','Hello! It is {}!'],svar:['Someone is in a hurry','They are just practising','It was quite nice, though','We wait until twelve','There goes {dyr}!','Poor thing!'],snart:['Not long to go now!','Soon, but not yet!','Just a bit longer!'],trygg:['There, there. It is safe now','There you are!','Come out, it is over'],hund:'the dog',katt:'the cat',
    klar:['Any minute now!','I have the glasses!'],klarBarn:['Any minute now!','I have the glasses!'],tell:['Three!','Two!','One!'],godt:'Happy New Year!',skål:['Cheers!','Here is to the new year!','Cheers with apple juice!'],se:['Oooh!','Look at that one!','So pretty!','That was a big one!','Oh wow!','That one was gold!','So many colours!','Look, here come more!','This is magical','Bang!'],gjemt:['{Dyr} is safe in the car'],slutt:['What a show!','It will be a good year'],knapp:'See New Year’s Eve now',stopp:'Stop New Year’s Eve',hjelp:'The rockets come on their own on New Year’s Eve, and the fireworks start at 00:00. Here you can see it in advance.'}};
const NYT=()=>NYTEKST[NB()?'en':'nb'];
// Når neste rakett kommer, i sekunder fra midnatt på den ekte klokken, så den ikke blir forsinket på en treg enhet
let nesteRakett=null,nySist=null,RAK=[],nySi=[];
const nyttårstid=()=>{if(nyDemo!==null)return t-nyDemo;const T=ekteNyttår();if(T===null)return null;
  // Er tiden stilt for hånd, går klokken tilbake til den ekte like før midnatt, så ingen går glipp av rakettene
  if(offset!==null||spoler){if(T<-600||T>SHOW||!$('panel').hidden)return null;spol(false);offset=null}return T};
const ekteNyttår=()=>{const d=klokkeNå(),s=d.getHours()*3600+d.getMinutes()*60+d.getSeconds()+d.getMilliseconds()/1000;return d.getMonth()===11&&d.getDate()===31?s-86400:d.getMonth()===0&&d.getDate()===1?s:null};
// Rekker noe som varer i sek sekunder å bli ferdig før festen begynner? Festen begynner FØRFEST sekunder før midnatt
const FØRFEST=70,rekker=sek=>{const T=nyttårstid();return T===null||T>=SHOW||T+sek<-FØRFEST};
const nyttåret=()=>{const d=klokkeNå();return d.getFullYear()+(d.getMonth()===11?1:0)};
// Like før og under fyrverkeriet starter ingen historier, nyheter eller reiser av seg selv
const nyttårsro=(før=180)=>{const T=nyttårstid();return T!==null&&T>-før&&T<SHOW};
// Den siste timen sitter de oppe, også de som ellers hadde lagt seg
const nyttårsplan=()=>nyttårsro(3600)?vått()?'kaffe':'bål':null;

// ---- Rakettene ----
// Hver rakett er regnet ut fra tiden siden den ble skutt opp, så det er lite å holde styr på. x og y er deler av himmelen
const STIG=1.25,VARER={peon:2.3,krysantemum:2.9,palme:3.9,ring:2.2,glitter:3,hjerte:3.2,tall:5.2,liten:1.7},FYRFARGER=['#ff4b5c','#ffd166','#5ad1ff','#7dff9b','#ff7ae0','#b48cff','#ff9a3c','#fff3d0'];
const ettAvdem=l=>l[floor(Math.random()*l.length)],fyrtilf=n=>{const v=sin(n*127.1+3.7)*43758.5453;return v-floor(v)};
const levende=()=>RAK=RAK.filter(R=>t-R.fra<STIG+VARER[R.type]);
function rakett(type,o={}){if(levende().length>20)return;RAK.push({type,fra:t,x:rand(.1,.9),y:rand(.1,.42),r:rand(.8,1.15),f:ettAvdem(FYRFARGER),f2:ettAvdem(FYRFARGER),fr:Math.random()*999,...o})}
const FYRFORM={};
// Punktene i et hjerte og i årstallet, fra -1 til 1
function fyrform(type){if(type==='hjerte')return FYRFORM.hjerte??=[...Array(54)].map((_,i)=>{const a=i/54*2*pi;return[sin(a)**3,-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16]});
  const n=nyttåret();if(FYRFORM.nr!==n){FYRFORM.nr=n;const q=mk(150,50),x=q.getContext('2d');x.font='800 46px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,75,27);const d=x.getImageData(0,0,150,50).data,l=[];for(let Y=1;Y<50;Y+=2)for(let X=1+(Y>>1&1);X<150;X+=2)if(d[(Y*150+X)*4+3]>120)l.push([(X-75)/50,(Y-25)/50]);FYRFORM.tall=l}return FYRFORM.tall}
const fyrR=()=>min(w*.42,h*.25);
function smell(q,R,a,hor){const V=VARER[R.type],u=a/V;if(u>=1)return;const X=R.x*w,Y=max(R.type==='tall'?64+fyrR()*R.r*tallmål(R)*.4:0,R.y*hor),S=fyrR()*R.r*(R.type==='liten'?.6:1),G=S*(E_ROM()?.02:.16),ut=v=>1-Math.exp(-v*3.1),spr=(px,py,v)=>[X+px*S*ut(v),Y+py*S*ut(v)+G*v*v*(R.type==='palme'?.62:.4)];
  const hale={palme:.75,krysantemum:.5,peon:.22,ring:.18,glitter:.06,hjerte:.08,tall:.03,liten:.2}[R.type],F=fyrpunkter(R),lys=(1-u)**(R.type==='tall'?.4:1),T_=R.type==='tall',pr=max(.9,S*(T_?tallmål(R)*.0135:.0065));
  q.save();q.globalCompositeOperation='lighter';q.lineCap='round';
  if(a<.4){q.globalAlpha=(1-a/.4)*.8;const r=S*(.5+a);q.drawImage(GLØD.sol,X-r,Y-r,r*2,r*2)}
  [R.f,R.f2].forEach((f,k)=>{const b=new Path2D,p=new Path2D;let n=0;F.forEach(([x,y],i)=>{if((i%3===2)!==!!k&&!['hjerte','tall'].includes(R.type)||['hjerte','tall'].includes(R.type)&&k)return;
      // Mot slutten blinker de og slukker én etter én
      if(u>.55&&fyrtilf(i+floor(t*11)*7+R.fr)<(u-.55)*1.7||R.type==='glitter'&&a>.35&&fyrtilf(i+floor(t*15)*13)<.55)return;n++;const[A1,B1]=spr(x,y,a),[A0,B0]=spr(x,y,max(0,a-hale));b.moveTo(A0,B0);if(hale>.3){const[Am,Bm]=spr(x,y,max(0,a-hale*.5));b.lineTo(Am,Bm)}b.lineTo(A1,B1);p.moveTo(A1+pr,B1);p.arc(A1,B1,pr,0,2*pi)});if(!n)return;
    const farge=R.type==='palme'?mix('#ffcf6b','#ff7a2a',min(1,u*1.3)):f;q.strokeStyle=rgb(farge);q.globalAlpha=lys*.28;q.lineWidth=max(3,S*.032);q.stroke(b);q.globalAlpha=lys*.95;q.lineWidth=max(1.1,S*.0105);q.stroke(b);q.fillStyle=rgb(mix(farge,'#ffffff',T_?.12:.7));q.globalAlpha=lys;q.fill(p)});q.restore()}
// Så stort årstallet kan være uten å gå utenfor skjermen
const tallmål=R=>min(1.1,w*.43/(fyrR()*R.r*1.3)),E_ROM=()=>ROM(L.sted);
function fyrpunkter(R){if(R.F)return R.F;if(R.type==='hjerte')return R.F=fyrform('hjerte').map(([x,y])=>[x*.8,y*.8]);if(R.type==='tall'){const z=tallmål(R);return R.F=fyrform('tall').map(q=>[q[0]*z,q[1]*z])}
  if(R.type==='ring'){const v=fyrtilf(R.fr)*pi;return R.F=[...Array(46)].map((_,i)=>{const a=i/46*2*pi,x=cos(a),y=sin(a)*.42;return i%3===2?[x*.4*cos(v)-y*.4*sin(v),x*.4*sin(v)+y*.4*cos(v)]:[x*cos(v)-y*sin(v),x*sin(v)+y*cos(v)]})}
  const n={palme:44,krysantemum:120,liten:36,glitter:170}[R.type]||130;return R.F=[...Array(n)].map((_,i)=>{const z=1-2*(i+.5)/n,a=i*2.39996+R.fr,r=sqrt(1-z*z)*(.86+.14*fyrtilf(i+R.fr));return[cos(a)*r,sin(a)*r]})}
// Årstallet og hjertet tegnes foran trærne, så alle ser dem, og resten bak
const FORAN=['tall','hjerte'];
function fyrverkeri(q,hor,foran){for(const R of levende()){const u=(t-R.fra)/STIG;if(u<0||FORAN.includes(R.type)!==!!foran)continue;if(u>=1){smell(q,R,t-R.fra-STIG,hor);continue}
    const sted=v=>{const e=1-(1-v)**2;return[(R.x+(1-e)*(R.x<.5?.035:-.035))*w+sin(v*17+R.fr)*1.6,lerp(hor,R.y*hor,e)]},[X,Y]=sted(u);q.save();q.globalCompositeOperation='lighter';q.lineCap='round';for(let i=0;i<9;i++){const[A1,B1]=sted(max(0,u-i*.022)),[A0,B0]=sted(max(0,u-(i+1)*.022));q.globalAlpha=(1-i/9)*.75;q.strokeStyle='#ffc56e';q.lineWidth=2.4*(1-i/10);q.beginPath();q.moveTo(A0,B0);q.lineTo(A1,B1);q.stroke()}q.globalAlpha=.9;q.drawImage(GLØD.gul,X-7,Y-7,14,14);q.restore()}}
// Lyset fra smellene: på bakken, og som striper i vannet
const smellys=R=>{const a=t-R.fra-STIG;return a<0?0:min(1,a*14)*Math.exp(-a*1.7)*(R.type==='liten'?.4:1)};
function fyrlys(q,hor){let S=0,F=[0,0,0];for(const R of RAK){const l=smellys(R),c=hex(R.type==='palme'?'#ffb95c':R.f);S+=l;F=F.map((v,i)=>v+c[i]*l)}if(S<.02)return;const a=min(.2,S*.085),r=q.createLinearGradient(0,hor*.55,0,h);r.addColorStop(0,rgb(F.map(v=>v/S),0));r.addColorStop(.45,rgb(F.map(v=>v/S),a));r.addColorStop(1,rgb(F.map(v=>v/S),a*.75));q.save();q.globalCompositeOperation='lighter';q.fillStyle=r;q.fillRect(0,hor*.5,w,h);q.restore()}
function fyrspeil(q){if(!RAK.length||ROM(L.sted)||L.sted==='nordpol'||L.sted==='skog'&&L.år==='vinter')return;q.save();q.globalCompositeOperation='lighter';for(const R of RAK){const l=smellys(R);if(l<.04)continue;const X=(R.x*w-w/2)/s+KAM.x;q.fillStyle=R.type==='palme'?'#ffb95c':R.f;for(let i=0;i<9;i++){const y=-113+i*6.4,b=(26+i*5)*(.6+.4*sin(t*3+i*2.3));q.globalAlpha=l*.17*(1-i/11);q.beginPath();q.ellipse(X+sin(t*2.1+i*1.7)*7,y,b,1.5+i*.12,0,0,2*pi);q.fill()}}q.restore()}

// ---- Kvelden før midnatt, og hunden som gjemmer seg ----
const nyKort=(a,tekst,sek=3)=>{if(!a.borte)sier=[...sier.filter(q=>q.a!==a.n),{a:a.n,tekst,til:t+sek}]};
const nyFyll=T=>{const m=floor(minutt()),d=NYT()[HUND.katt?'katt':'hund'];return T.replace('{}',String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')).replace('{dyr}',d).replace('{Dyr}',d[0].toUpperCase()+d.slice(1))};
const nyMellom=T=>T<-3*3600?rand(720,1200):T<-3600?rand(360,600):T<-1800?rand(110,180):T<0?rand(80,140):rand(70,180);
function skrem(){const a=A.dyr;if(a.redd||a.borte)return;a.ærend=null;a.bærer=null;a.svar=0;a.redd=t;a.gjemt=0;a.vei=a.x<330&&a.y<30?[[316,10]]:[...(a.y>100?[[165,118]]:[[a.x,118],[165,118]]),[165,22],[316,10]]}
// Sier fra om at den styrer hunden, helt til den er ute igjen
function reddHund(a,dt){if(!a.redd)return false;if(!a.gjemt){a.løper=true;a.gjør='stå';if(a.vei?.length)flytt(a,dt,290);if(!a.vei?.length){a.borte=true;a.gjemt=t;a.går=a.løper=false}return true}
  a.borte=true;if(HIST||t-a.gjemt<a.redde)return true;a.redd=a.gjemt=0;const p=[A.p0,A.p1].filter(q=>!q.borte);if(p.length)nySi.push([t+2.5,ettAvdem(p).n,ettAvdem(NYT().trygg)]);return false}
// De som er ute, ser opp en liten stund
const OPP={rake:'grilleOpp',sitteBål:'bålPek',kaffe:'pekOpp',sitteKaffe:'sitteUndre'};
function seOpp(a){if(a.borte||a.går||a.vei?.length||!OPP[a.still])return;const før=a.still;a.still=OPP[før];a.serOpp={før,til:t+3.4}}
function kveldsraketter(T){for(const n of['p0','p1']){const a=A[n],o=a.serOpp;if(o&&(t>o.til||HIST)){if(a.still===OPP[o.før])a.still=o.før;a.serOpp=null}}
  if(nySi.length&&!HIST)nySi=nySi.filter(([når,n,x])=>{if(når>t)return true;nyKort(A[n],nyFyll(x));return false});
  if(T>=-300&&T<SHOW+40){nesteRakett=null;return}nesteRakett??=T+(T<0?rand(40,110):rand(50,120));
  // Den siste timen kommer de tettere, og en lang ventetid fra tidligere på kvelden gjelder ikke lenger
  if(T>-3600&&T<0)nesteRakett=min(nesteRakett,T+(T<-1800?180:140));if(T<nesteRakett)return;const opptatt=HIST||T<0&&opptatteNå();
  // Den siste timen venter ikke rakettene på at en historie blir ferdig. Da går de bare på himmelen, uten at noen sier noe eller hunden løper
  if(opptatt&&(T<-3600||T>0||REISE&&!['pakk','ut','opp'].includes(REISE.fase))){nesteRakett=T+6;return}nesteRakett=T+nyMellom(T);
  const n=T>-3600&&Math.random()<.5?2:1;for(let i=0;i<n;i++)rakett('liten',{fra:t+i*.7,x:rand(.07,.36),y:rand(.16,.4)});if(T>0||opptatt)return;
  A.dyr.redde=rand(18,30);skrem();const p=[A.p0,A.p1].filter(a=>!a.borte);if(!p.length)return;const a=ettAvdem(p),b=p.find(q=>q!==a),S=NYT();nySi=[[t+STIG+.5,a.n,ettAvdem(T>-1800?S.snart:S.tidlig)]];if(b)nySi.push([t+STIG+4,b.n,ettAvdem(S.svar)]);p.forEach(seOpp)}

// ---- Midnatt ----
// Hvem som åpner flasken: mannen når de er et par, og ellers den voksne
function begynnFest(T){const i=erPar()?mannen().i:barnet(0)&&!barnet(1)?1:0,a=A['p'+i],b=A['p'+(1-i)];for(const p of[a,b])if(p.serOpp){p.still=p.serOpp.før;p.serOpp=null}
  begynn('',{start:{},steg:[],viser:'nyttår'},{a,b,d:A.dyr});Object.assign(HIST,{nyttår:true,i:0,se:'b',fase:'',skift:T>2?T:0,gjort:new Set,nesteSmell:0,nestePrat:0});nySi=[];
  if(A.dyr.redd&&!A.dyr.gjemt)return;if(!A.dyr.borte)A.dyr.vei=[[215,128]]}
const festAvst=(a,b)=>92*fs(112)*(a.sk+b.sk)/2,voksne=()=>!barnet(0)&&!barnet(1);
function fest(dt,T){const H=HIST,{a,b,d}=H.r,S=NYT(),u=T-H.skift,gang=(n,f)=>{if(!H.gjort.has(n)){H.gjort.add(n);f()}},still=(x,y)=>{a.still=x;b.still=y},gå=(p,x,y,dir,fart=104)=>{p.sluttdir=dir;p.fart=fart;if(hypot(p.x-x,p.y-y)<2&&!p.borte){p.dir=dir;p.vei=[]}else p.vei=fart<90?[[x,y]]:rute(p,x,y)},X=70;
  for(const p of[a,b])flytt(p,dt,p.fart||100);if(!reddHund(d,dt)&&!d.borte){flytt(d,dt,120);if(!d.vei?.length){d.dir=-1;d.gjør='sitte'}}
  // Har de mistet starten, hopper de over nedtellingen, men ikke skålen
  gang('plass',()=>{still('flaske','glassTo');gå(a,X,112,1);gå(b,X+festAvst(a,b),112,-1)});
  if(T>-45)gang('klar',()=>T<-12&&nyKort(a,S.klar[0]));if(T>-38)gang('klar2',()=>T<-12&&nyKort(b,S.klar[1]));for(const i of[0,1,2])if(T>-3+i)gang('tell'+i,()=>T<0&&nyKort(i%2?b:a,S.tell[i],1));
  if(T>=0&&!d.redd&&!d.borte){d.redde=1e9;skrem()}
  if(T<0)return;
  const klemmer=voksne(),kysser=klemmer&&erPar()&&SET.kjær!==false&&!ROM(L.sted);
  if(u>=0)gang('sprett',()=>{still('sprett','glassJubel');H.kork=t;nyKort(a,S.godt,3.4);visTittel(S.godt)});if(u>1.2)gang('godt',()=>nyKort(b,S.godt,3));
  if(u>4)gang('skjenk',()=>{still('skjenke','glassFram');H.skjenk=t});if(u>7.6)gang('skål',()=>{H.fullt=true;still(barnet(b.i)&&!barnet(a.i)?'skålNed':'skål',barnet(b.i)&&!barnet(a.i)?'skålOpp':'skål');nyKort(a,S.skål[0],2.4);H.klirr=t+.9});if(u>9)gang('skål2',()=>nyKort(b,S.skål[barnet(b.i)?2:1],3));
  if(u>11.6)gang('drikk',()=>still('drikkGlass','drikkGlass'));if(u>15)gang('ned',()=>still('glassNed','glassNed'));
  const D=kyssAvstand(a,b);
  if(u>16.5)gang('nær',()=>{H.bordglass=true;if(klemmer){H.kjær='nyttår';a.still='nær';b.still='nær';gå(b,X+D,112,-1,70)}else still('jubel','jubel')});
  if(u>19.4)gang('kyss',()=>{if(kysser){H.kyss=t;still('kyss','kyss')}if(klemmer)rakett('hjerte',{x:.5,y:.3,r:1.1,f:'#ff4b6e'})});if(u>23)gang('nær2',()=>klemmer&&still('nær','nær'));
  // Så står de med ryggen til og ser på himmelen, hånd i hånd når de er et par
  if(u>25)gang('se',()=>{H.kjær=kysser?'nyttår':false;const e=18+36*(PERS.p0.A.bredde+PERS.p1.A.bredde);still('hånd','hånd');gå(a,62,117,-1,62);gå(b,62+e,119,-1,62);H.nestePrat=t+4;H.peker=t+rand(24,34)});
  if(H.gjort.has('se')&&T<SHOW-6&&!a.vei.length&&!b.vei.length){if(t>H.nestePrat){H.nestePrat=t+rand(9,17);H.sa=H.sa===a?b:a;const l=S.se.filter(q=>q!==H.sagt);nyKort(H.sa,H.sagt=H.gjort.has('gjemt')||T<60?ettAvdem(l):(H.gjort.add('gjemt'),nyFyll(S.gjemt[0])),2.8)}
    if(H.peker&&t>H.peker){H.peker=0;const p=Math.random()<.5?a:b;p.still='pekOpp';p.dir=p===a?1:-1;H.pekte=[p,t+3.2];nyKort(p,S.se[1],2.8);H.nestePrat=t+8}}
  if(H.pekte&&t>H.pekte[1]){H.pekte[0].still='hånd';H.pekte=null;H.peker=t+rand(30,50)}
  if(T>SHOW-3)gang('slutt1',()=>nyKort(a,S.slutt[0]));if(T>SHOW+1)gang('slutt2',()=>nyKort(b,S.slutt[1]));
  if(T>SHOW+5)stoppNyttår()}
function stoppNyttår(){const dm=nyDemo!==null;nyDemo=null;if(HIST?.nyttår){HIST.kjær=false;stoppHistorie()}if(A.dyr.redd){A.dyr.redde=dm?6:20}if(dm)RAK=[]}
// Rekkefølgen i fyrverkeriet: åpning med årstallet, så bolker med hver sin stil, og alt på en gang til slutt
const BOLK=[['peon','peon','ring'],['palme','palme','krysantemum'],['glitter','peon'],['krysantemum','ring','peon'],['palme','glitter'],['peon','krysantemum','palme','ring']];
// Der den store klokken står, kommer årstallet ved siden av den, eller under den på smale skjermer
const årstall=om=>{const ur=urSynlig();rakett('tall',{fra:t+om,x:ur&&w>=700?.62:.5,y:ur&&w<700?.55:.24,r:ur&&w>=700?1:1.2,f:'#ffe08a'})};
// Rakettene går etter klokken alene, og venter aldri på noen: de kommer også om festen skulle være forsinket.
// Den første smeller nøyaktig klokken 00:00:00
let SHOWET=null;
function rakettklokke(T){if(T===null||T<0||T>=SHOW){SHOWET=null;return}SHOWET??={sent:T>2,gjort:new Set,nesteSmell:0};smellene(T,SHOWET)}
function smellene(T,H){if(!H.sent&&!H.gjort.has('åpning')){H.gjort.add('åpning');[.12,.32,.68,.88].forEach((x,i)=>rakett(i%2?'peon':'krysantemum',{fra:t-T-STIG+[0,.24,.12,.36][i],x,y:.34+.1*(i%3===0),r:1}));årstall(1.6);H.nesteSmell=t+3.4}
  if(t<H.nesteSmell||T>SHOW-2)return;const finale=T>SHOW-34,l=BOLK[floor(T/22)%BOLK.length];rakett(finale&&Math.random()<.45?'palme':ettAvdem(l));if(!finale&&Math.random()<.22){const x=rand(.12,.36),y=rand(.16,.4),f=ettAvdem(FYRFARGER);rakett('peon',{x,y,f,r:.85});rakett('peon',{x:1-x,y,f,r:.85})}
  if(T>SHOW-9&&!H.gjort.has('tall2')){H.gjort.add('tall2');årstall(0)}
  // Det puster litt innimellom, så røyken får legge seg
  H.nesteSmell=t+(finale?rand(.28,.55):T%22>18.5?rand(1.6,2.3):rand(.5,1.2))}
// Kalles først i liv(). Svarer ja når festen styrer figurene
function nyttårsliv(dt){const T=nyttårstid();rakettklokke(T);if(T===null||T<-KVELD||T>ETTER){if(HIST?.nyttår)stoppHistorie();nesteRakett=null;return false}
  kveldsraketter(T);if(HIST?.nyttår){fest(dt,T);return true}if(T<-FØRFEST||T>SHOW-20)return false;
  // Er noe annet i gang når festen skal begynne, må det vike
  if(REISE){hoppReise();return false}if(HIST)stoppHistorie();if(!nå)return false;begynnFest(T);return true}
function startDemo(){avbrytUtflukt();if(REISE||!klarNå)return false;if(HIST)stoppHistorie();nyDemo=t+18;return true}

// ---- Tingene de holder, og stillingene ----
function lagNyttårsting(k){const glass=(g,n)=>{const F=new Path2D('M-3.6 -27C-3.9 -18 -3 -12.4 0 -11.6C3 -12.4 3.9 -18 3.6 -27Z');if(n){g.save();g.clip(F);const r=g.createLinearGradient(0,-26,0,-11);r.addColorStop(0,'#fbe6a0');r.addColorStop(1,'#e5a93c');g.fillStyle=r;g.fillRect(-5,-27+13*(1-n),10,18);g.fillStyle='#fff8df';g.fillRect(-5,-27+13*(1-n),10,1.3);g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<9;i++)g.fill(el(sin(i*5)*2.1,-13-i*1.2*n,.42,.42));g.restore()}
    g.fillStyle='rgba(225,238,248,.3)';g.fill(F);g.strokeStyle='rgba(244,250,255,.95)';g.lineWidth=.8;g.stroke(F);g.lineWidth=1.1;g.stroke(ln([[0,-11.6],[0,0]]));g.lineWidth=1.3;g.stroke(ln([[-3.4,.4],[3.4,.4]]));g.lineWidth=.9;g.strokeStyle='#fff';g.stroke(ln([[-2,-24.5],[-1.7,-16]]))};
  REDSKAP.glassTomt=sprite(14,34,k*1.3,7,30,g=>glass(g,0));REDSKAP.glassFullt=sprite(14,34,k*1.3,7,30,g=>glass(g,.8));REDSKAP.glassLitt=[.2,.4,.6].map(n=>sprite(14,34,k*1.3,7,30,g=>glass(g,n)));
  const flaske=åpen=>sprite(20,46,k*1.2,10,16,g=>vol(g,l=>{l.fillStyle='#1f4a34';l.fill(sm([[-5,13],[-5.2,-3],[-4,-9],[-1.9,-14],[-1.8,-24],[1.8,-24],[1.9,-14],[4,-9],[5.2,-3],[5,13]]));l.fillStyle='#d9b04a';l.fill(rect(-2.2,åpen?-24:-26,4.4,åpen?7:10,1));l.fillStyle='#f2e6c4';l.fill(rect(-4.7,-3,9.4,9,.8));l.fillStyle='#b8322a';l.fill(rect(-3.2,.4,6.4,1.6));if(!åpen){l.fillStyle='#c89a5e';l.fill(rect(-2,-28.6,4,3.4,1.2))}},{r:2,d:.5,l:.6}));REDSKAP.flaske=flaske(false);REDSKAP.flaskeÅpen=flaske(true)}
// Glassene fylles mens han skjenker
const NYTING={glass:()=>{const u=HIST?.skjenk?t-HIST.skjenk-1:-1;return HIST?.fullt||u>2?REDSKAP.glassFullt:u<0?REDSKAP.glassTomt:REDSKAP.glassLitt[min(2,floor(u*1.5))]},flaske:()=>HIST?.kork?REDSKAP.flaskeÅpen:REDSKAP.flaske};
const nyStå=(t,o)=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:0,n:[22,-108],f:[13,-88],fn:[-7,-9],ff:[9,-9],...o});
Object.assign(STILL,{flaske:t=>nyStå(t,{n:[23,-104],f:[25,-97],hn:'flaske',tv:.12}),
  sprett:t=>nyStå(t,{l:-.07,n:[30,-126],f:[28,-115],hn:'flaske',tv:.1+sin(t*22)*.03,hr:-.16,u:'latter'}),
  skjenke:t=>nyStå(t,{l:.05,n:[33,-139],f:[14,-92],hn:'flaske',tv:1.86,u:'ned'}),
  glassTo:t=>nyStå(t,{n:[21,-106],f:[28,-103],hn:'glass',hf:'glass',tv:.05}),
  glassJubel:t=>nyStå(t,{l:-.04,n:[25,-134+sin(t*9)*3],f:[31,-126+sin(t*9+1)*3],hn:'glass',hf:'glass',hr:-.12,u:'latter'}),
  glassFram:t=>nyStå(t,{l:.03,n:[34,-106],f:[24,-99],hn:'glass',hf:'glass',u:'ned'}),
  skål:t=>nyStå(t,{l:.05,n:[36,-131+sin(t*2)*.8],hn:'glass',tv:.14,u:'latter'}),
  // Er den ene et barn, strekker de seg mot hverandre
  skålNed:t=>({...STILL.skål(t),l:.16,n:[42,-106]}),skålOpp:t=>({...STILL.skål(t),l:0,n:[33,-150]}),
  drikkGlass:t=>{const u=sin(t*.9)*.5+.5;return nyStå(t,{l:-.05,n:[lerp(29,27,u),lerp(-145,-148,u)],hn:'glass',tv:-1.02,hr:-.08,u:'blunk'})},
  glassNed:t=>nyStå(t,{n:[24,-108],hn:'glass',tv:.04,u:'latter'})});
// Korken, skummet, strålen ned i glasset og gnisten når de skåler. Tegnes sammen med figurene
function nyttårseffekter(q){const H=HIST;if(!H?.nyttår||!H.kork)return;const{a,b}=H.r,z=fs(a.y)*a.sk,P=blend[a.n];if(!P)return;const v=P.tv??.4,mx=a.x+a.dir*(P.n[0]+4+sin(v)*25)*z,my=a.y+(P.n[1]-2-cos(v)*25)*z,u=t-H.kork;q.save();
  if(u<1.6&&!E_ROM()||u<3&&E_ROM()){const g=E_ROM()?26:250,kx=mx+a.dir*(150*u),ky=my-330*u+g*u*u;q.save();q.translate(kx,ky);q.rotate(u*13);q.fillStyle='#c89a5e';q.fill(rect(-3,-3.4,6,6.8,1.6));q.fillStyle='#d9b04a';q.fill(rect(-3.2,-3.8,6.4,2.2,.8));q.restore()}
  if(u<3.6&&a.still==='sprett')for(let i=0;i<110;i++){const f=(u*1.25+i*.618)%1,k=kl(0,.12,u)*(1-kl(2.2,3.6,u)*.8);if(i/110>k)continue;const r=sin(i*7.7),X=mx+a.dir*f*(10+r*34),Y=my-f*(150+r*40)+f*f*170;q.globalAlpha=(1-f*f)*.95;q.fillStyle=i%3?'#fffdf2':'#fbe6a0';q.fill(el(X,Y,2+f*2.6,2+f*2.6))}
  q.globalAlpha=1;const B=blend[b.n],zb=fs(b.y)*b.sk;if(a.still==='skjenke'&&H.skjenk&&B&&t-H.skjenk>.7&&t-H.skjenk<3.2){const X=b.x+b.dir*(B.n[0]+4)*zb,Y=b.y+(B.n[1]-20)*zb;q.strokeStyle='rgba(251,226,150,.95)';q.lineWidth=2.6;q.lineCap='round';q.beginPath();q.moveTo(mx,my);q.quadraticCurveTo(lerp(mx,X,.7),my+2,X,Y);q.stroke()}
  if(H.klirr&&t>H.klirr&&t<H.klirr+.55&&B){const e=(t-H.klirr)/.55,X=(a.x+a.dir*(P.n[0]+8)*z+b.x+b.dir*(B.n[0]+8)*zb)/2,Y=(a.y+(P.n[1]-24)*z+b.y+(B.n[1]-24)*zb)/2;q.strokeStyle='#fff6d0';q.lineWidth=2;q.globalAlpha=1-e;for(let i=0;i<8;i++){const v=i*pi/4;q.beginPath();q.moveTo(X+cos(v)*(5+e*12),Y+sin(v)*(5+e*12));q.lineTo(X+cos(v)*(10+e*20),Y+sin(v)*(10+e*20));q.stroke()}}q.restore()}
// Glassene står på bordet mens de ser på
function bordglass(q){if(!HIST?.bordglass)return;const f=fs(47);REDSKAP.glassFullt.sett(q,300,47-62*f,f*.95);REDSKAP.glassFullt.sett(q,312,49-62*f,f*.95);REDSKAP.flaskeÅpen.sett(q,352,47-75*f,f*.95)}
// Nedtellingen de siste ti sekundene
function nedtelling(q){const T=nyttårstid();if(!HIST?.nyttår||T===null||T<-10||T>=0)return;const n=Math.ceil(-T),f=1-(-T-floor(-T)||0),S=min(w*.42,h*.3)*(1+.16*(1-min(1,f*4)));q.save();q.globalAlpha=min(1,f*8)*(1-kl(.7,1,f));q.textAlign='center';q.textBaseline='middle';q.font=`800 ${S}px system-ui,sans-serif`;q.shadowColor='rgba(255,170,60,.8)';q.shadowBlur=S*.16;q.fillStyle='#ffe9ae';q.fillText(n,w/2,h*.27);q.restore()}
// Menyen: knappen for å se det på forhånd vises i desember og de første dagene i januar
function nyttårsknapp(){$('nyttårhjelp').textContent=NYT().hjelp;$('nyttårnå').textContent=NYT()[nyDemo!==null?'stopp':'knapp']}
$('nyttårnå').onclick=()=>{if(nyDemo!==null){stoppNyttår();nyttårsknapp()}else if(startDemo())vis(false)};
