// Ikke nå igjen!: et fremhjul løsner og ruller forbi bilen. Hunden finner alle boltene, og mannen setter hjulet på plass.
// reise.js pakker, kjører ut og kommer hjem. X er hvor midten av bilen er langs veien, og alt annet måles fra bilen, i cm
UTFLUKT.fremhjul={navn:['Ikke nå igjen!','Not again!'],når:['kaffe','jobb','bål','kveldskode'],krav:'bobil',tur:true};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.fremhjul;
const HJULORD=[{fint:'Nå går det som på skinner!',dunk:'Dunk, dunk, dunk …',hva:'Hva er det som dunker?',veien:'Det er bare veien.',klonk:'KLONK!',igjen:'Nei, ikke nå igjen!',vårt:'Det der var hjulet vårt.',borte:'Og alle boltene er borte!',alle:['Alle fem! Flink bisk!','Alle fem! Flink pus!'],fast:'Sånn! Bom fast.',sikker:'Er du helt sikker?',ganske:'Ja … ganske.',best:'Hvem er best i bilen?'},
  {fint:'This is going smoothly!',dunk:'Thump, thump, thump …',hva:'What is that thumping?',veien:'It is only the road.',klonk:'CLONK!',igjen:'No, not again!',vårt:'That was our wheel.',borte:'And all the bolts are gone!',alle:['All five! Good dog!','All five! Good cat!'],fast:'There! Good and tight.',sikker:'Are you quite sure?',ganske:'Yes … fairly.',best:'Who is the best in the van?'}];
const HJUL={},BOLTER=[[96,76],[-30,90],[-150,72],[-284,92],[-410,78]],BALLE=[1085,80],HJULSTED=[990,84],NAV=()=>KJ.hjul[1];
function lagHjulting(){if(HJUL.L===L)return;HJUL.L=L;const før=seed,k=min(3.6,max(1.5,D*1.5));seed=73;
  HJUL.hjul=sprite(80,80,k,40,40,g=>{vol(g,l=>{l.fillStyle='#232326';l.fill(el(0,0,35,35))},{r:5,d:.5,l:.35});g.strokeStyle='rgba(255,255,255,.1)';g.lineWidth=1;g.stroke(el(0,0,29.4,29.4));eker(g,0,0,35)});
  HJUL.bolt=sprite(26,14,k*1.3,13,7,g=>{vol(g,l=>{l.fillStyle='#c2cacf';l.fill(rect(-3,-2.3,13,4.6,1.2));l.fill(rect(-9,-5,6.6,10,1.6))},{r:1.4,d:.45,l:.6});g.strokeStyle='rgba(50,58,64,.6)';g.lineWidth=.7;for(const x of[0,2.6,5.2,7.8])g.stroke(poly([[x,-2.2],[x-.8,2.2]],false))});
  HJUL.balle=sprite(190,170,k*.8,95,158,g=>{const p=el(0,-72,74,72);vol(g,l=>{l.fillStyle='#d3ad5c';l.fill(p);atop(l,()=>{for(let i=0;i<520;i++){const a=rr(0,6.28),r=rr(4,76),b=a+rr(.1,.34);l.strokeStyle=rgb(['#8f6a28','#f3dc9a','#b98e3e'][i%3],.5);l.lineWidth=rr(.7,1.5);l.beginPath();l.arc(rr(-1,1),-72+rr(-1,1),r,a,b);l.stroke()}})},{r:10,d:.5,l:.4});g.strokeStyle='rgba(110,78,28,.55)';g.lineWidth=1.6;for(const r of[20,38,56])g.stroke(el(0,-72,r,r*.97))});
  seed=før}
// Jekken brettes ut med høyden
const jekk=(q,x,y,H,z=1)=>{q.save();q.translate(x,y);q.scale(z,z);q.lineCap='round';q.strokeStyle='#b8302a';q.lineWidth=3.6;const b=sqrt(max(4,196-H*H/4));q.stroke(poly([[0,-2],[-b,-H/2-1],[0,-H],[b,-H/2-1]]));q.strokeStyle='#8d979d';q.lineWidth=2.2;q.stroke(poly([[-b-3,-H/2-1],[b+8,-H/2-1]],false));q.fillStyle='#3a4045';q.fill(rect(-9,-3,18,4,1));q.fill(rect(-6,-H-3,12,4,1));q.restore()};
function bærerHjul(q,a,P){jekk(q,P.n[0]+3,P.n[1]+17,11)}
Object.assign(BÆRER,{bolter:()=>({sett(q,x,y){for(let i=0;i<5;i++){q.save();q.translate(x-2+i%3*3,y+1+(i>2?3:0));q.rotate(1.2+i*.28);HJUL.bolt.sett(q,0,0,.62);q.restore()}}})});
Object.assign(SETE,{skru:0});Object.assign(STILL,{
  skru:t=>{const a=t*6.5;return{...STILL.grave(t),h:[-8,-46],l:.16,n:[36+cos(a)*6,-34+sin(a)*6],f:[38,-28],hr:.06,u:t%6>4.6?'blunk':'ned'}},
  løfterHjul:t=>({...STILL.grave(t),h:[-10,-46],l:.3,n:[30,-54],f:[34,-20],u:'ned'}),
  klør:t=>stå2(t,{n:[8,-152+sin(t*8)*1.6],f:[14,-88],l:.02,u:'undring'})});
// Bilen uten hjulet: bare hjulbuen og bremseskiven er igjen. Kalles fra lagBilbilde
function utenHjul(q){const x=NAV(),y=-35;q.save();q.globalCompositeOperation='destination-out';q.fill(el(x,y-1,43.6,43.6));q.beginPath();q.rect(x-46,-26,92,42);q.fill();q.restore();q.save();q.beginPath();q.rect(x-50,-90,100,64);q.clip();q.fillStyle='#0b0b0d';q.fill(el(x,y-1,43.6,43.6));q.restore();
  q.fillStyle='#24272a';q.fill(rect(x-7,-68,14,34,3));vol(q,l=>{l.fillStyle='#8b9397';l.fill(el(x,y,19,19));l.fillStyle='#5c6468';l.fill(el(x,y,9,9));l.fillStyle='#a8b0b4';l.fill(el(x,y,4,4))},{r:3,d:.5,l:.5});q.fillStyle='#8f3a2c';q.fill(rect(x+9,-47,10,20,3));q.fillStyle='#1b1d1f';for(let i=0;i<5;i++)q.fill(el(x+cos(i*1.257-1.57)*6.4,y+sin(i*1.257-1.57)*6.4,1.2,1.2))}

function lagFremhjul(){VEI.kø.push(lagHjulting);const i=AVT.findIndex(a=>['dame','jente'].includes(a.kjønn)),W=i<0?1:i;REISE.fremhjul={W:'p'+W,M:'p'+(1-W),X:0,v:700,cam:0,zo:1,i:-1,u:0,vipp:0,vippmål:0,funnet:0,skrudd:0,jekk:0}}
function startFremhjul(){while(VEI.kø.length)VEI.kø.shift()();const R=REISE,C=R.fremhjul,{M,W}=C,m=A[M],d=A.dyr,O1=HJULORD[NB()],voff=()=>O.sier[HUND.katt?'katt':'hund'][0],fjes=(a,b)=>()=>{R.fjes=R.sjåfør===M?[a,b]:[b,a];lagBilbilde()},X=NAV(),
    gå=(a,vei,dir,still,fart)=>{a.vei=vei.map(p=>[...p]);a.sluttdir=dir;a.fart=fart;if(a.sk)a.still=still;else{a.gjør=still;a.løper=fart>200}},ny=(a,x,y)=>Object.assign(a,{x,y,borte:false,går:false,nede:null,dir:1,svar:0,vei:[],løper:false,bærer:null,har:null});
  // Hunden løper fra bolt til bolt, snuser og tar den i munnen
  const let1=BOLTER.map((b,i)=>({gjør(){const p=[b[0]+50*HUND.cm*fs(b[1]),b[1]];gå(d,i?[p]:[[316,58],p],-1,'snuse',270)},vent:[d],sek:.5,etter:.65,slutt(){C.funnet=i+1;d.bærer='bolter';sier=[{a:'dyr',tekst:i+1+'!',til:t+.75}]}}));
  fase('fremhjul');sier=[];C.steg=[{fart:900,sek:10.4,si:[[1.3,M,O1.fint],[4,'nav',O1.dunk],[6.1,W,O1.hva],[8.3,M,O1.veien]],ved:[[3.6,()=>{R.slark=1}],[6,fjes('','undring')]]},
    {gjør(){R.slark=0;C.løs=t;C.v0=C.v;C.P=C.X+C.v*1.75;C.vippmål=.034;R.hjulløs=1;fjes('undring','undring')()},stopp:1,sek:6.3,si:[[.05,'nav',O1.klonk],[1.9,W,O1.igjen],[4.3,M,O1.vårt]]},
    {gjør(){C.v=0;C.dør=1;R.oppe=M;R.ute=1;fjes('','undring')();ny(m,316,10);m.har='jekk';ny(d,316,10);d.borte=true;gå(m,[[322,60],[X-76,56]],1,'klør',120)},vent:[m],sek:1,ved:[[1.6,()=>{d.borte=false;gå(d,[[316,66],[400,84]],1,'sitte',150)}]]},
    {gjør(){m.har=null;C.jekk=1},sek:2.5,si:[[.1,M,O1.borte]]},
    {gjør(){d.svar=t+1},sek:1.2,si:[[0,'dyr',voff()]]},
    {gjør(){gå(m,[[X+120,66],[HJULSTED[0]+44*fs(HJULSTED[1]-1)*m.sk,HJULSTED[1]-1]],-1,'stå',150)},sek:0},...let1,
    {gjør(){C.ruller=1;gå(m,[[X+62,40]],-1,'stå',100);gå(d,[[316,92],[X-118,84]],1,'sitte',290)},vent:[m,d],sek:1,slutt(){C.ruller=0;C.ved=t}},
    {gjør(){d.bærer=null;C.haug=1;m.still='stå'},sek:2.4,si:[[.1,M,O1.alle[+!!HUND.katt]]]},
    {gjør(){gå(m,[[X-46,30]],1,'løfterHjul',100);C.vippmål=-.004},vent:[m],sek:1.2},
    {gjør(){C.løft=t},sek:1,slutt(){R.hjulløs=0;C.løs=0;lagBilbilde()}},
    {gjør(){m.still='skru';C.skru=t},sek:5.2,slutt(){C.skrudd=5;C.haug=0;C.vippmål=0}},
    {gjør(){m.still='klappe'},sek:6.9,si:[[.3,M,O1.fast],[2.6,W,O1.sikker],[4.8,M,O1.ganske]],ved:[[4.6,()=>{m.still='klør'}]]},
    {gjør(){C.jekk=0;m.har='jekk';gå(d,[[316,62],[316,10]],0,'stå',170);gå(m,[[330,62],[316,10]],0,'stå',115)},vent:[m,d],sek:1},
    {gjør(){m.borte=d.borte=true;m.har=null;C.dør=0;R.oppe=null;R.ute=0;fjes('latter','latter')()},sek:.9},
    {fart:1300,hjem:6,si:[[.7,W,O1.best],[3.1,'dyr',voff()]]}];C.i=-1;for(const a of alle())a.borte=true;hjulsteg()}
function hjulsteg(){const C=REISE.fremhjul,S=C.steg[++C.i];C.u=C.sagt=C.gjort=C.framme=0;S?.gjør?.()}
// Hvor hjulet er, målt fra bilen: det slenger ut på kanten, sakker akterut, og ruller så forbi vinduene og bort til høyballen
function hjulNå(){const C=REISE.fremhjul,X=NAV(),a=A[C.M];if(!C.løs)return null;if(C.løft){const u=kl(0,.9,t-C.løft);return{x:lerp(C.fra[0],X,u),y:lerp(C.fra[1],0,u),z:sin(u*pi)*7}}
  if(C.ruller||C.ved){if(C.ruller)C.fra=[a.x-44*fs(a.y)*a.sk,a.y+1];return{x:C.fra[0],y:C.fra[1],z:0}}
  const u=t-C.løs;return{x:X-470*kl(0,1.25,u)+(HJULSTED[0]-X+470)*kl(1.1,4.5,u)-16*sin(kl(4.5,5.1,u)*pi),y:HJULSTED[1]*kl(.05,1,u),z:abs(sin(u*5.2))*30*max(0,1-u/2.6)}}
function fremhjulliv(dt){const R=REISE,C=R.fremhjul,S=C.steg[C.i];C.u+=dt;
  if(S.si&&C.sagt<S.si.length&&C.u>=S.si[C.sagt][0]){const[,a,s]=S.si[C.sagt++];sier=[{a,tekst:s,til:t+1.5+s.length*.04}]}
  if(S.ved&&C.gjort<S.ved.length&&C.u>=S.ved[C.gjort][0])S.ved[C.gjort++][1]();
  if(S.stopp){const q=max(0,C.P-C.X);C.v=q<1?0:min(C.v,C.v0*sqrt(q/(C.v0*1.75))+8);C.X+=min(q,C.v*dt)}else{C.v=S.fart?min(S.fart,C.v+420*dt):0;C.X+=C.v*dt}R.fart=C.v;
  if(C.dør){flytt(A[C.M],dt,A[C.M].fart||104);if(!A.dyr.borte){flytt(A.dyr,dt,A.dyr.fart||150);if(!A.dyr.vei.length)A.dyr.løper=false}}
  C.vipp+=(C.vippmål-C.vipp)*min(1,dt*(C.vippmål>.01?9:1.6));if(C.skru&&C.skrudd<5)C.skrudd=min(5,floor((t-C.skru)/.98));
  // Kameraet følger hjulet, så hunden, og går nærmere når hjulet skrus på
  const m=KJ.lengde/2,H=hjulNå(),n=C.steg.length-C.i,leter=C.i>5&&C.i<11,skrur=C.i>11&&n>3,mål=S.fart?0:C.i===1?max(0,min(250,(H?.x||0)-m-330)):leter?A.dyr.x-m+60:C.i===11?A.dyr.x-m+150:skrur?NAV()-m-30:C.i>1&&C.i<6?60:0;
  C.cam+=(mål-C.cam)*min(1,dt*(leter?3:1.7));C.zo+=((skrur?1.95:leter||C.i===11?1.8:C.i>2&&C.i<6?1.25:1)-C.zo)*min(1,dt*1.6);
  R.slør=max(C.i?0:1-kl(0,.8,C.u),S.hjem?kl(S.hjem,S.hjem+.7,C.u):0);
  if(S.hjem){if(C.u>S.hjem+.8){R.fjes=null;lagBilbilde();sier=[];STOPP.museum.ferdig(R)}return}
  if(C.u>=S.sek&&!S.vent?.some(a=>a.vei.length)){C.framme||=t;if(t-C.framme>=(S.etter||0)){S.slutt?.();hjulsteg()}}}
const ryddHjul=()=>{for(const a of[A.p0,A.p1])if(a.har==='jekk')a.har=null;A.dyr.bærer=null};
function tegnFremhjul(E){const R=REISE,C=R.fremhjul,B=bromål(),z=B.z*C.zo,sx=w/2,am=E.amb,m=KJ.lengde/2,vx=C.X-m,F=flattland(E,C,B,z,C.X+C.cam),X=NAV(),H=hjulNå();landevei(F,C,[],-9e9);
  // Bilen heller over bakhjulet når forhjulet er borte
  const hell=q=>{q.translate(KJ.hjul[0],0);q.rotate(C.vipp+(C.løs&&C.v>40?sin(t*31)*.0025:0));q.translate(-KJ.hjul[0],0)};
  g.save();g.translate(vx,0);bilNå(E,am);g.drawImage(L.bilS,...KJ.boks);g.save();hell(g);g.drawImage(R.l,KJ.boks[0],KJ.boks[1]+hump(),KJ.boks[2],KJ.boks[3]);frontlys(g,E,0,0);
  if(C.v<5&&C.i>0&&sin(t*7)>0){g.globalCompositeOperation='lighter';g.globalAlpha=.9;for(const[a,b]of[KJ.lykt,KJ.bak])g.drawImage(GLØD.ild,a-38,b-38,76,76);g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.restore();
  // Gnistene der bremseskiven skraper i veien
  if(C.løs&&C.v>60){g.globalCompositeOperation='lighter';g.lineWidth=2.4;for(let i=0;i<16;i++){const f=(t*2.6+hash(i,3))%1,a=X-14-f*(120+150*hash(i,5)),y=-3-sin(f*pi)*(12+52*hash(i,7));g.strokeStyle=rgb(i%3?'#ffc04a':'#fff2b8',1-f);g.beginPath();g.moveTo(a,y);g.lineTo(a+15,y+3*(f-.4));g.stroke()}g.drawImage(GLØD.ild,X-36,-34,60,60);g.globalCompositeOperation='source-over'}g.restore();
  veitust(F,C,0,70);
  if(C.i>0)figurlag(E,C,z,B,sx,vx,0,[[330,-250,.8],[X+120,-250,.95]],q=>{const a=A[C.M],d=A.dyr,kø=[];if(C.dør){q.save();hell(q);TING.dør.sett(q,0,0);q.restore()}
    // Høyballen og boltene står stille på bakken, også mens bilen ruller
    if(C.P)kø.push([BALLE[1]-4,()=>{const x=BALLE[0]+C.P-C.X,f=fs(BALLE[1])/1.12;HJUL.balle.sett(q,x,BALLE[1],f);skygger.push([{x,y:BALLE[1],dir:1},-76,-9,156,20])}]);
    BOLTER.forEach(([x,y],i)=>{const px=x+(C.P||0)-C.X;if(C.funnet>i||!C.P||px>X)return;const fall=max(0,px-X+90)**2/220;kø.push([y-3,()=>{HJUL.bolt.sett(q,px,y-4-fall,1.5);const s1=max(0,sin(t*3+i*1.7));if(s1>.5&&!fall){q.globalAlpha=(s1-.5)*2;q.strokeStyle='#fffbe0';q.lineWidth=1.8;const r=11*s1;q.stroke(poly([[px-r,y-10],[px+r,y-10]],false));q.stroke(poly([[px,y-10-r],[px,y-10+r]],false));q.globalAlpha=1}}])});
    if(C.jekk)kø.push([6,()=>jekk(q,X-62,4,27-C.vipp*420,1)]);
    if(C.haug)for(let i=0;i<5-C.skrudd;i++)kø.push([62,()=>HJUL.bolt.sett(q,X-70+i%3*15+(i>2?7:0),60-(i>2?6:0),1.15)]);
    if(H)kø.push([H.y-.5,()=>{const f=fs(H.y)/1.12,x=H.x;q.save();q.translate(x,H.y-35*f-H.z);q.rotate((C.X+x)/35);HJUL.hjul.sett(q,0,0,f);q.restore();skygger.push([{x,y:H.y,dir:1},-34,-7,68,14])}]);
    if(C.skru)for(let i=0;i<C.skrudd;i++)kø.push([1,()=>{const v=i*1.257-1.57;q.fillStyle='#eef2f4';q.fill(el(X+cos(v)*7.5,-35+sin(v)*7.5,2.1,2.1))}]);
    if(C.dør){kø.push([a.y+.1,()=>{person(q,a,E);if(a.still==='skru'&&!a.går){const P=stilling(a),f=fs(a.y)*a.sk;q.save();q.translate(a.x+P.n[0]*f*a.dir,a.y+P.n[1]*f);q.rotate(t*6.5);q.strokeStyle='#aab3b8';q.lineWidth=3.4;q.stroke(poly([[-15,0],[15,0]],false));q.stroke(poly([[0,-15],[0,15]],false));q.restore()}}]);if(!d.borte)kø.push([d.y+.2,()=>dyret(q)])}
    for(const[,f]of kø.sort((p,r)=>p[0]-r[0])){q.save();f();q.restore()}});
  veitust(F,C,C.i>0?96:70,999);
  g.setTransform(dpr,0,0,dpr,0,0);const px=x=>sx+(x+vx-C.X-C.cam)*z;g.textAlign='center';sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';for(const q of sier){const p=A[q.a];let x,Y;if(q.a==='nav'){x=X+20;Y=104}else if(C.dør&&p&&!p.borte){const f=fs(p.y);x=p.x;Y=(q.a==='dyr'?172*HUND.cm+8:(/skru|løfter/.test(p.still)&&!p.går?150:194)*p.sk)*f-p.y}else[x,Y]=KJ.boble[q.a==='dyr'?'dyr':q.a===R.pass?'pass':'fører'];boble(q.tekst,max(24,min(w-24,px(x))),B.y-Y*z-14,min(1,(q.til-t)*3))}slør()}
