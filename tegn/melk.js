// Melkekrisen: kaffen er klar, men kartongen er tom, og alt er stengt. De leter langs veien til de finner ei ku, og hun løper ut og melker den.
// Det begynner og slutter i leiren (scene). reise.js pakker, kjører ut og kommer hjem. X er hvor midten av bilen er langs veien, i cm
UTFLUKT.melk={navn:['Melkekrisen','The milk crisis'],når:['kaffe'],krav:'bobil',tur:true};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.melk;
const MELKORD=[{tomt:'Tomt! Ikke en dråpe melk.',stengt:'Og butikkene er stengt.',krise:'Kaffe uten melk? Det er krise!',leting:'Da drar vi på leting!',kiosk:'Kiosken er stengt.',mat:'Butikken også!',meieri:'Til og med meieriet!',ingen:'Ingen melk å oppdrive …',ku:'Stopp! Ei ku!',fikser:'Jeg fikser det!',mø:'Mø?',hei:'Hei, du. Bare en liten skvett.',lyd:'Skvitt, skvett, skvitt …',kaldt:'Skynd deg! Kaffen blir kald!',takk:'Tusen takk for hjelpen!',møø:'Møøø!',her:'Her er melken!',avverget:'Krisen er avverget!',ahh:'Ahh … fersk melk i kaffen.',rett:'Rett fra kua.',skilt:['KIOSK','MAT','MEIERI'],lukket:'STENGT'},
  {tomt:'Empty! Not a drop of milk.',stengt:'And the shops are closed.',krise:'Coffee without milk? A crisis!',leting:'Then we go looking!',kiosk:'The kiosk is closed.',mat:'So is the shop!',meieri:'Even the dairy!',ingen:'No milk to be found …',ku:'Stop! A cow!',fikser:'I will handle this!',mø:'Moo?',hei:'Hello, you. Just a little drop.',lyd:'Squirt, squirt, squirt …',kaldt:'Hurry! The coffee is getting cold!',takk:'Thank you for your help!',møø:'Mooo!',her:'Here is the milk!',avverget:'The crisis is over!',ahh:'Ahh … fresh milk in my coffee.',rett:'Straight from the cow.',skilt:['KIOSK','FOOD','DAIRY'],lukket:'CLOSED'}];
const MELK={},BUTIKK=[1650,4450,7250],KU=()=>[KJ.lengde+300,80],SJUR=[-27,-46];
function lagMelketing(){if(MELK.L===L)return;MELK.L=L;const før=seed,k=min(3.6,max(1.5,D*1.5));seed=67;const rød='#8d4a2c',hvit='#f3ece0',flekk=(l,P)=>{l.fillStyle=hvit;for(const p of P)l.fill(sm(p))},hår=(l,x0,y0,x1,y1,n)=>atop(l,()=>{for(let i=0;i<n;i++){const x=rr(x0,x1),y=rr(y0,y1);l.strokeStyle=rgb(i%2?'#3a1a0e':'#ffe6cc',.13);l.lineWidth=.7;l.beginPath();l.moveTo(x,y);l.lineTo(x-rr(3,7),y+rr(1,4));l.stroke()}});
  const bein=(g,x,bak,f)=>{vol(g,l=>{l.fillStyle=f;l.fill(sm(bak?[[x-15,-88],[x+17,-88],[x+12,-58],[x+4,-42],[x+5,-10],[x-6,-10],[x-8,-40],[x-15,-58]]:[[x-12,-82],[x+13,-82],[x+9,-50],[x+6,-40],[x+5,-10],[x-5,-10],[x-6,-40],[x-9,-52]]));l.fillStyle=f===rød?hvit:'#b9afa2';l.fill(rect(x-7.5,-30,14.5,24,4));l.fillStyle='#2e2622';l.fill(poly([[x-7,-9],[x+6,-9],[x+10,0],[x-8,0]]))},{r:3.4,d:.5,l:.3})};
  MELK.ku=sprite(210,180,k,112,168,g=>{bein(g,-55,1,'#5f301c');bein(g,52,0,'#5f301c');
    // Juret, og så kroppen med hvite flekker
    vol(g,l=>{l.fillStyle='#eab3a2';l.fill(sm([[-50,-74],[-8,-72],[-10,-56],[-22,-49],[-38,-50],[-48,-60]]));for(const x of[-37,-28,-19])l.fill(sm([[x-2.6,-54],[x+2.6,-54],[x+1.8,-45],[x-1.8,-45]]))},{r:4,d:.42,l:.4});
    vol(g,l=>{l.fillStyle=rød;l.fill(sm([[-86,-128],[-76,-141],[-50,-143],[-10,-138],[30,-141],[58,-143],[76,-128],[82,-104],[72,-80],[50,-68],[10,-61],[-30,-64],[-58,-72],[-80,-84],[-88,-106]]));atop(l,()=>{flekk(l,[[[-34,-150],[2,-150],[10,-118],[0,-94],[-22,-88],[-40,-104]],[[-92,-112],[-72,-116],[-62,-94],[-70,-70],[-92,-74]],[[22,-80],[48,-88],[66,-76],[50,-54],[16,-54]]]);blob(l,el(-70,-120,16,12),'#ffd9b8',.22,6);blob(l,el(54,-116,18,22),'#ffd9b8',.2,7)});hår(l,-90,-146,84,-60,420)},{r:13,d:.55,l:.4});
    bein(g,-71,1,rød);bein(g,66,0,rød)});
  MELK.hals=sprite(100,70,k,22,35,g=>vol(g,l=>{l.fillStyle=rød;l.fill(sm([[-16,-20],[8,-24],[40,-15],[62,-10],[64,8],[44,13],[14,26],[-14,24]]));hår(l,-16,-26,64,28,110)},{r:8,d:.5,l:.4}));
  MELK.hode=sprite(90,80,k,24,42,g=>{vol(g,l=>{l.fillStyle='#e8dcc0';l.fill(sm([[-6,-12],[-2,-13],[2,-24],[10,-31],[8,-22],[4,-11]]))},{r:1.6,d:.4,l:.4});
    vol(g,l=>{l.fillStyle=rød;l.fill(sm([[-10,-12],[4,-16],[20,-13],[36,-8],[50,-6],[55,2],[51,11],[38,13],[22,14],[6,18],[-9,12]]));atop(l,()=>{flekk(l,[[[4,-20],[20,-17],[40,-10],[40,-1],[22,-4],[8,-8]]]);l.fillStyle='#e3a99a';l.fill(el(53,3,11,13))});hår(l,-10,-16,40,16,60)},{r:6,d:.5,l:.4});
    g.fillStyle='#6a3a34';g.fill(el(52,-1,1.9,2.6,.4));g.strokeStyle='rgba(90,40,34,.75)';g.lineWidth=1.3;g.stroke(ln([[53,8],[46,8.6],[40,6.6]]));g.fillStyle='#17100d';g.fill(el(16,-5,3,3.4));g.fillStyle='#fff';g.fill(el(17,-6.3,1,1));g.strokeStyle='#2a1510';g.lineWidth=1.3;g.stroke(ln([[12,-7.6],[16,-9.4],[20,-7.4]]));
    vol(g,l=>{l.fillStyle='#7a3e25';l.fill(sm([[-3,-9],[-10,-13],[-20,-11],[-23,-5],[-14,-2],[-5,-3]]))},{r:2.4,d:.45,l:.4});g.fillStyle='#f0c331';g.fill(rect(-19,-7,6,6,1))});
  const bøtte=(g,i)=>{g.strokeStyle='#8b9296';g.lineWidth=1.5;g.stroke(i?ln([[-13,-24],[-9,-36],[0,-41],[9,-36],[13,-24]]):ln([[-14,-24],[-15,-17],[0,-11],[15,-17],[14,-24]]));};
  for(const i of[0,1])MELK['bøtte'+i]=sprite(40,50,k*1.3,20,45,g=>{if(i)bøtte(g,1);vol(g,l=>{l.fillStyle='#b4bdc2';l.fill(poly([[-14,-25],[14,-25],[10.5,0],[-10.5,0]]));l.fillStyle='#d5dbde';l.fill(rect(-14.6,-26.5,29.2,3,1.4));l.fillStyle='#98a2a8';l.fill(rect(-12.6,-14,25.2,1.6))},{r:3,d:.5,l:.55});g.fillStyle='#5b646a';g.fill(el(0,-25.6,13.2,2.7));if(!i)bøtte(g,0)});
  MELK.kartong=sprite(24,36,k*1.3,12,18,g=>{vol(g,l=>{l.fillStyle='#f6f4ee';l.fill(poly([[-7,-8],[7,-8],[7,14],[-7,14]]));l.fill(poly([[-7,-8],[7,-8],[4.5,-14],[-4.5,-14]]));l.fill(rect(-5,-16.5,10,3.4,.6))},{r:2,d:.35,l:.4});g.fillStyle='#2f7fb8';g.fillRect(-7,4,14,10);g.fillStyle='#7a3e25';g.fill(el(-1,-1,3.4,2.4));g.fill(el(3,-2,1.9,1.6))});
  // Butikkene er mørke, og skiltet sier det som det er
  const O1=MELKORD[NB()];MELK.hus=['#c9a24a','#5b7f8c','#a8553f'].map((f,i)=>sprite(560,480,k*.5,280,470,g=>{vol(g,l=>{l.fillStyle=f;l.fill(rect(-240,-330,480,330));l.fillStyle='#4a4644';l.fill(poly([[-262,-322],[-240,-352],[240,-352],[262,-322]]))},{r:6,d:.4,l:.35});g.fillStyle='#26333a';for(const x of[-205,70])g.fill(rect(x,-210,140,120,3));g.fill(rect(-38,-196,84,196,3));g.fillStyle='rgba(180,205,215,.16)';for(const x of[-205,70])g.fill(poly([[x+20,-210],[x+60,-210],[x+20,-90],[x,-90],[x,-140]]));
    vol(g,l=>{l.fillStyle='#f4efe2';l.fill(rect(-170,-452,340,84,8))},{r:3,d:.3,l:.3});g.fillStyle=['#a8322c','#2f6b62','#27408a'][i];g.textAlign='center';g.font='800 66px system-ui,sans-serif';g.fillText(O1.skilt[i],0,-386);
    g.save();g.translate(96,-344);g.rotate(-.07);vol(g,l=>{l.fillStyle='#b8302a';l.fill(rect(-112,-30,224,60,6))},{r:3,d:.35,l:.35});g.fillStyle='#fff6e6';g.font='800 44px system-ui,sans-serif';g.fillText(O1.lukket,0,16);g.restore()}));seed=før}
Object.assign(NYTING,{tomkartong:()=>({sett(q,x,y,s1,f){q.save();q.translate(x+6,y-2);q.rotate(2.5+sin(t*16)*.16);MELK.kartong.sett(q,0,0,1);q.restore()}})});
Object.assign(SETE,{melke:0});Object.assign(STILL,{
  rister:t=>stå2(t,{l:.03,n:[33,-122+sin(t*16)*3],f:[15,-90],hn:'tomkartong',hr:-.04,u:'ned'}),
  melke:t=>({...STILL.grave(t),h:[-6,-46],l:.3,n:[35,-36+sin(t*7)*4],f:[41,-36-sin(t*7)*4],hr:.1,u:t%5>3?'latter':'ned'}),
  klappe:t=>stå2(t,{l:.1,n:[40,-112+sin(t*6)*4],f:[14,-88],u:'latter'})});
function bærerBøtte(q,P,full){const[x,y]=P.n;lagMelketing();MELK.bøtte1.sett(q,x+2,y+41*.95,.95);if(!full)return;q.fillStyle='#fffdf6';q.fill(el(x+2,y+41*.95-24.6,11.6,2.1))}

// ---- I leiren: kartongen er tom, og når de er hjemme igjen, er det melk i kaffen ----
function lagMelk(){VEI.kø.push(lagMelketing);const i=AVT.findIndex(a=>['dame','jente'].includes(a.kjønn)),W=i<0?1:i;REISE.melk={W:'p'+W,M:'p'+(1-W),X:0,v:850,cam:0,zo:1,i:-1,u:0,hode:1};REISE.scene={n:'tomt',i:-1,u:0}}
function melkescene(n){const R=REISE,{M,W}=R.melk,m=A[M],d=A[W],O1=MELKORD[NB()],stå=(a,x,y,dir,still)=>{if(a.borte){a.borte=false;if(!(a.x>-470&&a.x<880&&a.y<20))Object.assign(a,{x:316,y:10})}a.vei=rute(a,x,y);a.sluttdir=dir;a.still=still};
  return n==='tomt'?[{gjør(){stå(m,246,62,1,'rister');stå(d,118,104,1,'stå')},sek:1,vent:[m]},{sek:1.3},{si:[M,O1.tomt],sek:2.7},{gjør(){d.still='snakke'},si:[W,O1.stengt],sek:2.6},{gjør(){m.still='snakke';d.still='stå';m.dir=-1},si:[M,O1.krise],sek:2.9},{gjør(){d.still='snakke'},si:[W,O1.leting],sek:2.3}]
    :[{gjør(){stå(m,246,62,1,'melkekaffe');stå(d,128,98,1,'stå');d.har='bøtte'},sek:1,vent:[m,d]},{gjør(){R.etter=t},sek:4.3},{si:[M,O1.ahh],sek:3},{gjør(){d.still='snakke'},si:[W,O1.rett],sek:2.8},{gjør(){d.still='stå'},sek:.8}]}
STILL.melkekaffe=(t1,D)=>{const u=REISE?.etter?t-REISE.etter:0,q=kl(.6,1.7,u)*(1-kl(3,4,u));return stå2(t1,{l:q*-.04,n:[21-q*4.4,-112-q*41.2],f:[13,-88],fn:[-5,-9],ff:[8,-9],hn:'kopp',u:q>.6?'blunk':'latter'})};
function sceneliv(dt){const R=REISE,S=R.scene;S.steg??=melkescene(S.n);for(const a of alle())flytt(a,dt,a.sk?104:110);S.u+=dt;const G=S.steg[S.i];if(G&&(S.u<G.sek||G.vent?.some(a=>a.vei.length)&&S.u<14))return;const N1=S.steg[++S.i];S.u=0;if(N1){N1.gjør?.();if(N1.si){const[a,s]=N1.si;sier=[{a,tekst:s,til:t+N1.sek}]}return}
  R.scene=null;if(S.n==='hjemme'){sluttReise();return}
  R.u=0;const g0=(a,x,y,still)=>{a.vei=rute(a,x,y);a.sluttdir=1;a.still=still};g0(A.p0,262,108,'pakke');g0(A.p1,96,112,'rekke')}
const ryddMelk=()=>{for(const a of[A.p0,A.p1])if(/bøtte/.test(a.har||''))a.har=null};

// ---- På leting ----
function startMelk(){while(VEI.kø.length)VEI.kø.shift()();const R=REISE,C=R.melk,{M,W}=C,d=A[W],O1=MELKORD[NB()],fjes=(a,b)=>()=>{R.fjes=R.sjåfør===M?[a,b]:[b,a];lagBilbilde()},gå=(vei,dir,still,fart)=>{d.vei=vei.map(p=>[...p]);d.sluttdir=dir;d.still=still;d.fart=fart},[kx,ky]=KU(),z=fs(ky),mx=kx+(SJUR[0]-38)*z;fase('melk');sier=[];
  C.steg=[{fart:850,sek:10.4,si:[[1.7,M,O1.kiosk],[5,W,O1.mat],[8.2,M,O1.meieri]]},
    {gjør(){C.P=C.X+6900;fjes('undring','undring')()},til:1,maks:1150,si:[[.9,M,O1.ingen],[4.7,W,O1.ku]],ved:[[4.5,fjes('undring','latter')]]},
    {gjør(){C.v=0;C.dør=1;R.oppe=W;fjes('undring','')();Object.assign(d,{x:316,y:10,borte:false,går:false,nede:null,dir:1});C.bøtte='hånd';d.har='tombøtte';gå([[322,62],[mx-70,ky+4],[mx,ky+5]],1,'stå',215)},vent:1,sek:1,si:[[.7,W,O1.fikser],[3.4,'ku',O1.mø]],ved:[[2.9,()=>{C.hodemål=0}]]},
    {gjør(){d.har=null;C.bøtte='under';d.still='klappe';C.nær=1},sek:2.9,si:[[.2,W,O1.hei]]},
    {gjør(){d.still='melke'},sek:7.4,si:[[1.3,'ku',O1.lyd],[4.4,M,O1.kaldt]],ved:[[.7,()=>{C.melker=t;C.hodemål=1}],[6.9,()=>{C.ferdig=t}]]},
    {gjør(){d.still='klappe';C.hodemål=0},sek:3.9,si:[[.5,W,O1.takk],[2.5,'ku',O1.møø]]},
    {gjør(){C.bøtte=null;d.har='bøtte';C.nær=0;gå([[mx-60,ky+4],[322,62],[316,10]],0,'stå',165)},vent:1,sek:1,si:[[1,W,O1.her]],ved:[[2,()=>{C.hodemål=1}]]},
    {gjør(){d.borte=true;d.har=null;C.dør=0;R.oppe=null;fjes('latter','latter')()},sek:1.1},
    {fart:1300,hjem:5.4,si:[[.5,M,O1.avverget]]}];C.i=-1;for(const a of alle())a.borte=true;melkesteg()}
function melkesteg(){const C=REISE.melk,S=C.steg[++C.i];C.u=C.sagt=C.gjort=0;S?.gjør?.()}
function melkeliv(dt){const R=REISE,C=R.melk,S=C.steg[C.i],d=A[C.W];C.u+=dt;
  if(S.si&&C.sagt<S.si.length&&C.u>=S.si[C.sagt][0]){const[,a,s]=S.si[C.sagt++];sier=[{a,tekst:s,til:t+1.6+s.length*.04}]}
  if(S.ved&&C.gjort<S.ved.length&&C.u>=S.ved[C.gjort][0])S.ved[C.gjort++][1]();
  if(S.til){const q=C.P-C.X;C.v=min(C.v+420*dt,S.maks,sqrt(1000*max(0,q))+12);C.X+=min(q,C.v*dt)}else{C.v=S.fart?min(S.fart,C.v+420*dt):0;C.X+=C.v*dt}R.fart=C.v;
  if(C.dør)flytt(d,dt,d.fart||104);C.hode+=((C.hodemål??1)-C.hode)*min(1,dt*3.2);
  // Kameraet viser døren og kua når bilen står, og går nærmere mens hun melker. Så følger det bilen igjen
  const står=C.dør||C.P&&!S.fart&&C.P-C.X<5,m=KJ.lengde/2,mål=!står?0:C.nær?KU()[0]-m-70:KU()[0]-m-285;C.cam+=(mål-C.cam)*min(1,dt*(står?1.9:1.3));C.zo+=((C.nær?1.75:1)-C.zo)*min(1,dt*1.7);
  R.slør=max(C.i?0:1-kl(0,.8,C.u),S.hjem?kl(S.hjem,S.hjem+.7,C.u):0);
  if(S.hjem){if(C.u>S.hjem+.8){R.fjes=null;lagBilbilde();sier=[];STOPP.museum.ferdig(R)}return}
  if(S.til?C.P-C.X<2:C.u>=S.sek&&!(S.vent&&d.vei.length))melkesteg()}
function tegnKu(q,C){const[x,y]=KU(),z=fs(y),h1=C.hode,tygg=sin(t*5)*(h1>.5?.05:.025),hn=lerp(-.66,.84,h1)+sin(t*.9)*.02,hh=lerp(.36,1.3,h1)+tygg;q.save();q.translate(x,y);q.scale(z,z);
  // Halen svinger, og så kommer halsen, hodet og kroppen
  const s1=sin(t*1.7)*9+sin(t*.6)*6;q.lineCap='round';q.strokeStyle='#6f3820';q.lineWidth=5;q.stroke(ln([[-83,-130],[-93,-112],[-94+s1*.4,-84],[-92+s1,-60]]));q.fillStyle='#f3ece0';q.fill(sm([[-95+s1,-64],[-88+s1,-64],[-86+s1*1.25,-46],[-91+s1*1.35,-36],[-97+s1*1.25,-47]]));
  const B=[62,-113],p=[B[0]+cos(hn)*54,B[1]+sin(hn)*54];q.save();q.translate(...p);q.rotate(hh);MELK.hode.sett(q,0,0,1);q.restore();q.save();q.translate(...B);q.rotate(hn);MELK.hals.sett(q,0,0,1);q.restore();MELK.ku.sett(q,0,0,1);q.restore();skygger.push([{x,y,dir:1},-96,-10,196,22])}
function tegnBøtten(q,C){const[x,y]=KU(),z=fs(y),X=x+SJUR[0]*z,Y=y+6;if(C.bøtte!=='under')return;MELK.bøtte0.sett(q,X,Y,z);const f=C.melker?kl(0,5,t-C.melker):0;if(f>.02){q.fillStyle=rgb('#fffdf6',min(1,f*2));q.fill(el(X,Y-25.2*z,(8+4*f)*z,2.2*z))}
  if(C.melker&&!C.ferdig){q.strokeStyle='rgba(255,255,255,.95)';q.lineWidth=1.9;for(const i of[0,1])if(sin(t*7+i*pi)>-.1){const a=X+(i*10-5)*z;q.stroke(poly([[a,y-45*z],[X+(i*6-3)*z,Y-26*z]],false))}}}
// Landeveien med trær, butikker og gjerde, også i tegn/fremhjul.js. hus er hvor butikkene står, og fri er et sted uten trær
function landevei(F,C,hus,fri){const{am,xl,xr,W,yb,Ac,tre,T,T1,tk,v}=F;
  for(let i=floor(xl/430)-1;i<xr/430+1;i++){const x=i*430+hash(i,4)*220;if(hash(i,9)>.4&&hus.every(b=>abs(x-b)>480)&&abs(x-fri)>420)tre(T[T1[floor(hash(i,6)*T1.length)]],x,-74,.6+hash(i,5)*.26,tk)}
  hus.forEach((x,i)=>{if(x>xl-300&&x<xr+300){const k='hus'+i,nr=am.map(q=>q>>3).join(),S1=MELK.hus[i];if(C[k]?.nr!==nr)C[k]=Object.assign(lystBilde(S1,am),{nr});C[k].sett(g,x,-64)}});
  const gj=x=>hus.every(b=>abs(x-b)>330);g.fillStyle=Ac('#8a7458');g.strokeStyle=Ac('#9aa1a5');g.lineWidth=1.3;for(let x=floor(xl/150)*150;x<xr;x+=150)if(gj(x)){g.fillRect(x-3.5,-104,7,44);if(gj(x+150))for(const y of[-98,-84])g.stroke(poly([[x,y],[x+150,y]],false))}
  g.fillStyle=Ac(v?'#8f979f':'#8a8378');g.fillRect(xl,-62,W,116);g.fillStyle=Ac(v?'#6b7178':'#565658');g.fillRect(xl,-58,W,104);if(v){g.fillStyle=Ac('#c9d2db','.6');for(const y of[-38,18])g.fillRect(xl,y,W,8)}
  g.fillStyle=Ac('#e9e7df');g.fillRect(xl,-54,W,1.8);g.fillRect(xl,38,W,2.6);g.fillStyle=Ac('#e2b53a');for(let x=floor(xl/600)*600;x<xr;x+=600)g.fillRect(x,-24,300,2.6);
  {const r=g.createLinearGradient(0,54,0,yb);r.addColorStop(0,'rgba(12,22,14,0)');r.addColorStop(1,'rgba(12,22,14,.3)');g.fillStyle=r;g.fillRect(xl,54,W,yb)}}
const veitust=({xl,xr,yb,v,tre,km},C,a,b)=>{for(const[y,gap,n]of[[64,80,8],[76,90,1],[104,110,2],[140,130,3],[190,160,4],[260,200,5],[350,250,6],[470,320,7]])if(y>=a&&y<b&&y<yb+40){const p=1+(y-40)/420,o=km*(1-p);for(let i=floor((xl-o)/gap)-1;i<(xr-o)/gap+1;i++)if(hash(i,n+9)>(v?.55:.15))tre(C.tu[floor(hash(i,n+20)*3)],i*gap+o+hash(i,n)*gap*.7,y+hash(i,n+30)*y*.3,.9+y/260,VEI.tust[0].width/130)}};
// Figurene får lyset for seg, som i leiren. kv er hvor langt bilen er fra der den stopper
function figurlag(E,C,z,B,sx,vx,kv,lykter,tegn){if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}const q=ag,k=z*dpr;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,akt.width,akt.height);q.setTransform(k,0,0,k,(sx-(C.X+C.cam-vx)*z)*dpr,B.y*dpr);q.lineCap=q.lineJoin='round';tegn(q);
  g.save();g.translate(vx,0);for(const[s,...r]of skygger.splice(0)){const f=fs(s.y);g.save();g.translate(s.x+(s.n?0:kv),s.y);g.scale(f*s.dir,f);g.globalAlpha=.6;g.drawImage(GLØD.mørk,...r);g.restore()}g.restore();
  tg.setTransform(1,0,0,1,0,0);tg.globalCompositeOperation='copy';tg.drawImage(akt,0,0);campLys(tg,akt,E,C.X+C.cam-vx-sx/z,-B.y/z,k,tmp.width,tmp.height,lykter);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(tmp,0,0);kantlys(akt,0,0,k,E,false);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.setTransform(k,0,0,k,(sx-(C.X+C.cam)*z)*dpr,B.y*dpr)}
function tegnMelk(E){const R=REISE,C=R.melk,B=bromål(),z=B.z*C.zo,sx=w/2,am=E.amb,m=(KJ.start||0)+KJ.lengde/2,vx=C.X-m,F=flattland(E,C,B,z,C.X+C.cam);landevei(F,C,BUTIKK,(C.P||-9e9)+500);
  g.save();g.translate(vx,0);bilNå(E,am);g.drawImage(L.bilS,...KJ.boks);g.drawImage(R.l,KJ.boks[0],KJ.boks[1]+hump(),KJ.boks[2],KJ.boks[3]);frontlys(g,E,0,0);
  if(C.v<5&&C.i>1&&sin(t*7)>0){g.globalCompositeOperation='lighter';g.globalAlpha=.9;for(const[a,b]of[KJ.lykt,KJ.bak])g.drawImage(GLØD.ild,a-38,b-38,76,76);g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.restore();
  // Gresset som er lenger bak enn kua, og det som er nærmest oss
  veitust(F,C,0,80);
  // Døren, kua, hun og bøtten får lyset for seg, som i leiren
  const kv=C.v>5?C.P-C.X:0;if(C.P)figurlag(E,C,z,B,sx,vx,kv,[[330,-250,.8],[KU()[0]-40,-250,.95]],q=>{if(C.dør)TING.dør.sett(q,0,0);q.translate(kv,0);tegnKu(q,C);tegnBøtten(q,C);q.translate(-kv,0);if(C.dør)person(q,A[C.W],E)});
  veitust(F,C,90,999);
  g.setTransform(dpr,0,0,dpr,0,0);const px=X=>sx+(X+vx-C.X-C.cam)*z;g.textAlign='center';sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';for(const q of sier){const p=A[q.a];let X,Y;if(q.a==='ku'){const[x,y]=KU(),f=fs(y);X=x+(C.hode>.5?-10:96)*f;Y=(C.hode>.5?150:182)*f-y}else if(q.a===C.W&&C.dør){const f=fs(p.y);X=p.x;Y=(p.still==='melke'&&!p.går?150:194)*p.sk*f-p.y}else[X,Y]=KJ.boble[q.a===R.pass?'pass':'fører'];boble(q.tekst,max(24,min(w-24,px(X))),B.y-Y*z-14,min(1,(q.til-t)*3))}slør()}
