// Utflukten til campingplassen: de tømmer gråvannet og toalettet og fyller rent vann på bobilen, og kjører tilbake til leiren.
// Vi ser bilen fra den andre siden. Der er kranen til gråvannet lavest, nesten under bilen, så luken til toalettkassetten,
// og helt bakerst påfyllingen av vann. reise.js kjører dit og tilbake, og her er det som skjer på plassen.
// Målene er i cm, med null i støtfangeren foran. Fronten peker mot venstre, så x på bilen er 735 minus x i tegn/skog.js
const UTFLUKT={tømme:{navn:['Tømme og fylle','Empty and fill'],når:['kaffe','jobb','bål','kveldskode'],krav:'bobil'}},UTFLUKTLENGDE=260;
// Uten bevegelse på skjermen reiser de ikke, og da er det heller ingen utflukt
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.tømme;
const CDØR=240,CKRAN=[405,-31],CLUKE=[506,-106],CPÅFYLL=[705,-116],CPOST=838,CSLUK=1035,CBOKS=[-75,-308,880,370],CAMPMÅL=1150,CAMPMIDT=535;
// Skiltet, praten på veien, og det de sier på plassen
const CAMPORD=[['CAMPING','Gråvannstanken er full.','Og vannet er tomt. Vi svinger inn!','Tømmetid! Hvem gjør hva?','Jeg tar gråvannet. Det er lett.','Da får jeg det fine oppdraget.','Ikke stikk snuta borti der!','Rent vann til kaffen!','Nå er den visst full.','Tomt der det skal være tomt.','Og fullt der det skal være fullt!'],
  ['CAMPING','The grey water tank is full.','And the water is out. Pulling in!','Time to empty! Who does what?','I’ll take the grey water. Easy.','So I get the glamorous job.','Keep your nose out of that!','Fresh water for the coffee!','I think it is full now.','Empty where it should be empty.','And full where it should be full!']];
function startUtflukt(n){if(!klarNå||REISE||!kanSpille(UTFLUKT[n])||!(n==='sykkel'||n==='kiosk'?startSykkeltur(n):startReise(n)))return false;forrigeHist=n;merk('tur-historier',n);return true}
// Velger noen noe annet i menyen, eller er det tid for en fest, bryter de av utflukten
const avbrytUtflukt=()=>{if(REISE?.tøm)hoppReise()};

// ---- Bilen fra den andre siden ----
// Det som bare finnes på denne siden. Tegnes speilvendt sammen med bilen, så her er x målt bakfra
function campsiden(g){ruteglass(g,KJT.bobil.bakrute,281,-224,102,68);const ramme=(x,y,b,h,r)=>{vol(g,l=>{l.fillStyle='#d3d7d9';l.fill(rect(x,y,b,h,r))},{r:2.4,d:.32,l:.4});g.strokeStyle='rgba(30,36,42,.62)';g.lineWidth=1.4;g.stroke(rect(x,y,b,h,r))};
  // Luken til toalettkassetten, med lås
  ramme(202,-131,54,50,5);vol(g,l=>{l.fillStyle='#2a2f34';l.fill(rect(207,-112,8,14,2.4))},{r:1.4,d:.4,l:.5,drop:1});
  // Påfylling av vann helt bakerst
  vol(g,l=>{l.fillStyle='#24282c';l.fill(rect(17,-129,26,26,5))},{r:2,d:.4,l:.5,drop:1});vol(g,l=>{l.fillStyle='#2d6fb4';l.fill(el(30,-116,8.6,8.6));l.fillStyle='#e8eef2';l.fill(rect(28.6,-122,2.8,12,1))},{r:1.8,d:.4,l:.5});
  // Røret og kranen til gråvannet, nesten under bilen
  vol(g,l=>{l.fillStyle='#8d9499';l.fill(rect(322,-40,16,12,2));l.fillStyle='#6d747a';l.fill(rect(325,-30,10,11,2))},{r:1.8,d:.5,l:.5})}
function lagCampbil(k,snø){return sprite(CBOKS[2],CBOKS[3],k,-CBOKS[0],-CBOKS[1],g=>{g.translate(735,0);g.scale(-1,1);bobil(g,true);if(snø)vol(g,q=>{q.fillStyle='#f4f8fd';q.fill(sm([[14,-282],[22,-294],[60,-303],[240,-304],[440,-303],[500,-290],[548,-258],[500,-277],[440,-290],[240,-290],[50,-288]]))},{r:4,d:.3,l:.4,dark:'#5a74a0'})})}
// Med folk i vinduene, mens den kjører inn og ut
function lagCampfolk(b){const c=mk(b.width,b.height),q=c.getContext('2d'),k=b.k,R=REISE,S=KJ.sete;q.drawImage(b,0,0);q.setTransform(-k,0,0,k,(735-CBOKS[0])*k,-CBOKS[1]*k);q.lineCap=q.lineJoin='round';
  const glass=(p,f)=>{q.save();q.clip(new Path2D(p));q.fillStyle='rgba(120,146,150,.5)';q.fillRect(0,-240,740,130);f();q.fillStyle='rgba(30,52,60,.2)';q.fillRect(0,-240,740,130);q.restore()},
    sitt=(n,x,H)=>{const P=PERS[n],z=S.z*(.45+.55*min(1.05,P.skala));q.save();q.translate(x,S.y+126*z);q.scale(z,z);tegnPerson(q,P,{vis:'side',profil:1,sitter:1,h:[-6,-50],l:-.03,n:H,f:[H[0]+3,H[1]-2],fn:[36,-9],ff:[43,-9],u:''});q.restore()};
  glass(KJ.foran,()=>{sitt(R.pass,S.pass+16,[18,-70]);sitt(R.sjåfør,S.fører-20,[36,-92])});
  glass(KJ.bakrute,()=>{const[hx,hy]=HODEFESTE[HUND.slag]||[62,-125],m=HUND.cm,z=min(1,.44/m)*S.dyrZ;q.save();q.translate(S.dyr-hx*m*z,S.dyrY-hy*m*z);q.scale(z,z);tegnDyr(q,HUND,dyrStill(HUND,'stå',1));q.restore()});return c}

// ---- Plassen ----
function campskilt(g,f,x,y){g.fillStyle=f('#f4f4f0');g.beginPath();g.roundRect(x,y,226,96,12);g.fill();g.fillStyle=f('#1f5fa8');g.beginPath();g.roundRect(x+4,y+4,218,88,9);g.fill();g.fillStyle=f('#f4f4f0');g.fill(poly([[x+66,y+18],[x+108,y+78],[x+24,y+78]]));g.fillStyle=f('#1f5fa8');g.fill(poly([[x+66,y+46],[x+80,y+78],[x+52,y+78]]));g.fillStyle=f('#f4f4f0');g.font='800 62px system-ui,sans-serif';g.textAlign='left';g.fillText('P',x+136,y+70)}
// Små bilder på skilt og målere: 0 gråvann, 1 toalettkassett, 2 rent vann. Midt i (0,0), omtrent 30 høye
function campmerke(g,n,f){g.fillStyle=g.strokeStyle=f;g.lineCap=g.lineJoin='round';const dråpe=(x,y,r)=>g.fill(new Path2D(`M${x} ${y-r*1.7}Q${x+r*1.15} ${y-r*.3} ${x+r} ${y+r*.3}A${r} ${r} 0 1 1 ${x-r} ${y+r*.3}Q${x-r*1.15} ${y-r*.3} ${x} ${y-r*1.7}Z`));
  if(n===0){dråpe(0,-2,6.4);g.lineWidth=2.6;for(const y of[9,14])g.stroke(ln([[-12,y],[-6,y-2],[0,y],[6,y+2],[12,y]]))}
  else if(n===1){g.fill(rect(-13,-4,26,17,3));g.lineWidth=3;g.stroke(poly([[-6,-5],[-6,-12],[6,-12],[6,-5]],false));g.globalCompositeOperation='destination-out';g.fill(rect(-9,3,18,2.6,1));g.globalCompositeOperation='source-over'}
  else{g.lineWidth=5;g.stroke(poly([[-12,-6],[4,-6],[8,-2],[8,2]],false));g.lineWidth=3;g.stroke(poly([[-4,-7],[-4,-13]],false));g.stroke(poly([[-9,-13],[1,-13]],false));dråpe(8,11,3.6)}}
const campmerkebilde=(n,f,k)=>sprite(34,38,k,17,19,g=>campmerke(g,n,f));
// Løse ting: kassetten, håndtaket på slangen og kranen til gråvannet
function lagCampting(k){const S=REISE.camp.ting={};
  S.kass=sprite(70,60,k,35,46,g=>{g.fillStyle='#24282c';for(const x of[-17,17])g.fill(el(x,-4,4.6,4.6));vol(g,l=>{l.fillStyle='#dfe4e6';l.fill(rect(-24,-29,48,24,5));l.fillStyle='#2d6fb4';l.fill(rect(-24,-14,48,3.4));l.fillStyle='#4a5258';l.fill(rect(-9,-34,18,7,3));l.fillStyle='#2d6fb4';l.fill(rect(20,-28,11,11,3))},{r:3,d:.4,l:.5});g.strokeStyle='rgba(30,40,48,.4)';g.lineWidth=1;g.stroke(rect(-18,-25,30,7,2))});
  S.tut=sprite(40,24,k,10,12,g=>{vol(g,l=>{l.fillStyle='#24303a';l.fill(rect(-8,-3.4,16,6.8,2.6));l.fillStyle='#c9a24a';l.fill(rect(7,-2.4,10,4.8,1.6))},{r:1.6,d:.4,l:.5})});
  S.spak=sprite(30,16,k,6,8,g=>vol(g,l=>{l.fillStyle='#d8402c';l.fill(rect(-3,-2.6,22,5.2,2.4));l.fill(el(0,0,4.4,4.4))},{r:1.6,d:.45,l:.5}));
  S.merke=[0,1,2].map(n=>campmerkebilde(n,'#ffffff',k*1.4))}
// Bakgrunnen lages bit for bit mens de pakker, og på nytt hvis skjermen får nye mål
const campmål=()=>{const z=max(min(w/CAMPMÅL,h/620),min(w/540,h/900)),W=w/z,l=CAMPMIDT-max(W,CAMPMÅL)/2;return{z,W,by:h*.72,x0:l,x1:l+max(W,CAMPMÅL)}};
// Åser, sjø, bakke og trær. Brukes også rundt kiosken
function campnatur(steg,g,M,yb,gr){const sted=L.sted,Å=ÅRSTID[L.år],v=!!Å.snø,B=M.x1-M.x0,syd=sted==='sydhav',strand=HAV(sted),F=strand?sandF(sted,L.år):null;gr||=v?'#e9eff7':strand?mix(F[0],Å.gress[1],syd?.18:.45):mix(Å.gress[0],Å.gress[1],.72);
  // Åser i det fjerne, og sjøen når vi er ved havet
  steg(()=>{for(const[H1,f,q,n]of[[210,v?'#a9bac9':syd?'#5a9a7c':'#66828a',.55,1],[120,v?'#8ea2b2':syd?'#468f5e':'#4a6d58',.3,2]]){g.fillStyle=rgb(mix(f,DIS,q));g.beginPath();g.moveTo(M.x0,-110);for(let x=M.x0;x<=M.x1+12;x+=12)g.lineTo(x,-122-H1*(.42+.3*sin(x*.0042*n+2)+.18*sin(x*.0097*n+n)+.06*sin(x*.026*n)));g.lineTo(M.x1+12,-110);g.fill()}
    if(strand){const r=g.createLinearGradient(0,-126,0,-88);r.addColorStop(0,syd?'#4aa9c4':'#7fa6ae');r.addColorStop(1,syd?'#6fdcd2':'#4f93a0');g.fillStyle=r;g.fillRect(M.x0,-126,B,42)}
    const r=g.createLinearGradient(0,-98,0,yb);r.addColorStop(0,rgb(mix(gr,DIS,.22)));r.addColorStop(.25,rgb(gr));r.addColorStop(1,rgb(mix(gr,'#1c2a18',v?.08:.3)));g.fillStyle=r;g.fillRect(M.x0,strand?-90:-112,B,yb+120);
    for(let i=0;i<1400;i++){const y=-84+(yb+84)*rnd()**1.5,z=1+(y+84)/170,x=rr(M.x0,M.x1);g.strokeStyle=rgb(v?(rnd()<.5?'#ffffff':'#c6d3e4'):mix(mix(Å.gress[0],Å.gress[1],rnd()),Å.gress[2],rnd()*.6),strand&&!v?.4:.6);g.lineWidth=1.1*z;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-3,3)*z,y-rr(2,v?3:7)*z);g.stroke()}});
  // Trær: gran og bjørk, eller palmer på sydhavsøya
  const tre=(x,y,hø,i)=>steg(()=>{if(syd)palme(g,x,y,hø*.85,i%2?.12:-.14,.12,12);else if(i%3===1||strand&&i%3)bjørk(g,x,y,hø*.86,Å,.1,DIS);else gran(g,x,y,hø,.1,DIS,.55,v)});
  for(let i=0,x=M.x0-20;x<M.x1+60;i++,x+=strand?210:96)tre(x+14*sin(i*3.1),-92-4*sin(i*1.7),strand?rr(190,250):230+60*abs(sin(i*2.3)),i);
  return{gr}}
function lagCamp(){const C=REISE.camp={i:-1,u:0,tank:[1,1,0]};C.kø=campkø(C);VEI.kø.push(...C.kø)}
function campkø(C){const M=campmål(),k=min(M.z*dpr,D*1.5,1.8),sted=L.sted,Å=ÅRSTID[L.år],v=!!Å.snø,yt=-M.by/M.z,yb=(h-M.by)/M.z,B=M.x1-M.x0,H=yb-yt,rom=mk(B*k,H*k),g=rom.getContext('2d');g.setTransform(k,0,0,k,-M.x0*k,-yt*k);g.lineCap=g.lineJoin='round';
  const syd=sted==='sydhav',strand=HAV(sted),F=strand?sandF(sted,L.år):null,gr=v?'#e9eff7':strand?mix(F[0],Å.gress[1],syd?.18:.45):mix(Å.gress[0],Å.gress[1],.72),N={key:[w,h,dpr].join(),k,M,yt,yb,B,H,rom,lyst:mk(rom.width,rom.height),nr:''},kø=[];let s0=200;const steg=f=>kø.push(()=>{seed=++s0;f()});
  steg(()=>{lagCampting(min(3,M.z*dpr*1.2));C.bil=lagCampbil(k,v)});
  campnatur(steg,g,M,yb,gr);
  // Naboene: to telt og en campingvogn, et stykke unna
  steg(()=>{for(const[x,y,z,f]of[[130,-78,.62,'#c8502e'],[262,-70,.7,'#e2a63a'],[1000,-80,.62,'#4f7a78']]){blob(g,el(x,y+3,86*z,9*z),'#12180f',.4,5);vol(g,l=>{l.fillStyle=f;l.fill(sm([[x-84*z,y],[x-62*z,y-62*z],[x,y-112*z],[x+62*z,y-62*z],[x+84*z,y],[x,y+3]]));atop(l,()=>{l.fillStyle='rgba(255,255,255,.2)';l.fill(sm([[x-20*z,y],[x-8*z,y-70*z],[x,y-112*z],[x+8*z,y-70*z],[x+20*z,y]]));l.fillStyle='#3a2a22';l.fill(sm([[x-13*z,y+2],[x-9*z,y-44*z],[x,y-62*z],[x+9*z,y-44*z],[x+13*z,y+2]]))})},{r:7,d:.4,l:.4});if(v)blob(g,sm([[x-50*z,y-78*z],[x,y-118*z],[x+50*z,y-78*z],[x,y-98*z]]),'#ffffff',.95,3)}
    if(M.x0<-300){g.save();g.translate(-330,-70);g.scale(.62,.62);blob(g,rect(-20,-4,500,12),'#12180f',.5,8);campingvogn(g,v);g.restore()}});
  // Plassen de står på: grus, og en betongplate med rist der gråvannet renner ned
  steg(()=>{const grus=sm([[M.x0-60,-34],[200,-44],[700,-46],[M.x1+60,-38],[M.x1+60,96],[760,112],[300,110],[M.x0-60,100]]);blob(g,grus,v?'#cdd6e0':strand?'#c9b48a':'#8f897c',1,7);g.save();g.clip(grus);for(let i=0;i<1500;i++){const y=rr(-44,112);g.fillStyle=rgb(v?['#ffffff','#b3bfcc'][i%2]:['#5f5a52','#b8b2a4','#7b756a'][i%3],.42);g.fill(el(rr(M.x0,M.x1),y,rr(1,3.4),rr(.6,1.6)))}g.restore();
    blob(g,poly([[-10,2],[740,2],[800,44],[-60,44]]),'#120e18',.62,12);
    vol(g,l=>{l.fillStyle='#b9b7b0';l.fill(poly([[372,6],[468,6],[482,46],[358,46]]));atop(l,()=>korn(l,rect(340,0,160,60),.14,.6))},{r:2,d:.3,l:.4});g.fillStyle='#23272a';g.fill(poly([[384,13],[440,13],[446,37],[378,37]]));g.strokeStyle='#8d9499';g.lineWidth=2;for(let i=0;i<9;i++)g.stroke(poly([[386+i*6.5,13],[381+i*7.6,37]],false))});
  // Skiltet, lyktene, servicehuset, vannposten og sluket for toalettkassetten
  steg(()=>{const stolpe=(x,y,hø,b=4,f='#8d9499')=>vol(g,l=>{l.fillStyle=f;l.fill(rect(x-b/2,y-hø,b,hø,1))},{r:1.6,d:.5,l:.5}),tavle=(n,x,y,f,z=1)=>{vol(g,l=>{l.fillStyle='#f4f4f0';l.fill(rect(x-27*z,y-27*z,54*z,54*z,6));l.fillStyle=f;l.fill(rect(x-24*z,y-24*z,48*z,48*z,4.6))},{r:1.6,d:.3,l:.4,drop:2});campmerkebilde(n,'#ffffff',k*1.4).sett(g,x,y,1.12*z)};
    const hx=905,hy=-58;blob(g,rect(hx-150,hy-3,310,12),'#12180f',.5,6);vol(g,l=>{l.fillStyle='#9a3a2e';l.fill(rect(hx-140,hy-168,280,168));atop(l,()=>{for(let x=hx-140;x<hx+141;x+=10)fold(l,[[x,hy-170],[x,hy]],1.3,'#30100c',.38,.6)})},{r:6,d:.4,l:.35});vol(g,l=>{l.fillStyle=v?'#eef3f8':'#4a4d50';l.fill(poly([[hx-162,hy-160],[hx-128,hy-232],[hx+128,hy-232],[hx+162,hy-160]]))},{r:4,d:.4,l:.4});
    for(const x of[hx-104,hx+64]){vol(g,l=>{l.fillStyle='#efe9dc';l.fill(rect(x-6,hy-128,52,128));l.fillStyle='#6d8890';l.fill(rect(x,hy-122,40,122,2))},{r:2,d:.35,l:.4});g.fillStyle='#f4f4f0';g.fill(rect(x+30,hy-66,4,9,1))}
    ruteglass(g,`M${hx-34} ${hy-122}h68v44h-68Z`,hx-34,hy-122,68,44);g.strokeStyle='#efe9dc';g.lineWidth=5;g.stroke(rect(hx-34,hy-122,68,44));
    for(const x of[-14,CSLUK+62]){stolpe(x,-52,250,5,'#3a4046');vol(g,l=>{l.fillStyle='#3a4046';l.fill(poly([[x-15,-300],[x+15,-300],[x+10,-312],[x-10,-312]]));l.fillStyle='#fff0c4';l.fill(rect(x-11,-300,22,20,4))},{r:2,d:.35,l:.5})}
    // Vannposten, med skilt og oppheng til slangen
    const px=CPOST;blob(g,el(px,17,30,6),'#12180f',.6,4);vol(g,l=>{l.fillStyle='#2d6fb4';l.fill(rect(px-12,-122,24,138,5));l.fillStyle='#e8eef2';l.fill(rect(px-12,-100,24,5));l.fillStyle='#b9bfc3';l.fill(rect(px-28,-84,18,6,2));l.fill(rect(px-28,-84,6,14,2));l.fill(rect(px-20,-92,3,10));l.fill(rect(px-25,-94,13,3,1))},{r:3.4,d:.42,l:.45});tavle(2,px,-152,'#2d6fb4');
    // Sluket: en kum i betong med kant av stål
    const s=CSLUK;stolpe(s+34,8,190,5);tavle(1,s+34,-178,'#5a6a3a');blob(g,el(s,22,54,8),'#12180f',.6,5);vol(g,l=>{l.fillStyle='#b9b7b0';l.fill(poly([[s-38,-46],[s+38,-46],[s+33,20],[s-33,20]]));atop(l,()=>korn(l,rect(s-50,-60,100,90),.14,.6))},{r:5,d:.4,l:.4});vol(g,l=>{l.fillStyle='#c6cbce';l.fill(el(s,-47,43,10))},{r:2,d:.4,l:.5});g.fillStyle='#1d2124';g.fill(el(s,-46,35,7));vol(g,l=>{l.strokeStyle='#b9bfc3';l.lineWidth=5;l.stroke(poly([[s+34,-74],[s+16,-74],[s+16,-64]],false))},{r:1.6,d:.4,l:.5})});
  steg(()=>{if(C.neste===N){C.neste=null;C.N=N}});C.neste=N;return kø}
// Lyset på plassen: dagslyset, og lyktene når det er mørkt
const CLYKT=[[-14,-290],[CSLUK+62,-290]];
function campLys(q,A,E,x,y,k,B,H,lykter=CLYKT){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='multiply';let til=q;if(E.lampe>.03){til=(campLys.c??=mk(200,130)).getContext('2d');til.setTransform(1,0,0,1,0,0);til.globalCompositeOperation='source-over';til.fillStyle=rgb(E.amb);til.fillRect(0,0,200,130);til.globalCompositeOperation='lighter';const X=v=>(v-x)*k/B*200,Y=v=>(v-y)*k/H*130;for(const[a,b,n=1]of lykter){til.save();til.translate(X(a),Y(b+270));til.scale(760*k/B*200,350*k/H*130);const r=til.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,rgb('#ffc98a',E.lampe*.95*n));r.addColorStop(.45,rgb('#ffbe74',E.lampe*.5*n));r.addColorStop(1,rgb('#ffbe74',0));til.fillStyle=r;til.fillRect(-1,-1,2,2);til.restore()}q.imageSmoothingEnabled=true;q.drawImage(campLys.c,0,0,B,H)}else{q.fillStyle=rgb(E.amb);q.fillRect(0,0,B,H)}q.globalCompositeOperation='destination-in';q.drawImage(A,0,0);q.globalCompositeOperation='source-over'}

// ---- Det som skjer ----
// Strekker seg mot et punkt på plassen, bøyd så dypt som det trengs
STILL.rekk=(t,D)=>{const C=REISE?.camp,a=D===PERS.p1?A.p1:A.p0,m=C?.mål?.[a.n];if(!m)return STILL.se(t);const[X,Y,X2,Y2]=typeof m==='function'?m():m,z=fs(a.y)*a.sk,p=(x,y)=>[max(14,min(56,(x-a.x)*a.dir/z)),(y-a.y)/z],n=p(X,Y),P=STILL.strekk(...n);if(n[1]<-104)P.u='';return X2==null?P:{...P,f:p(X2,Y2)}};
// Heller ut kassetten, og snur hodet litt bort
STILL.heller=t=>({vis:'side',h:[-5,-89],l:-.03+sin(t*2)*.012,n:[37,-91+sin(t*3)*1.2],f:[50,-99+sin(t*3)*1.2],fn:[-12,-9],ff:[12,-9],hr:-.16,u:t%5>3.4?'blunk':'undring'});
const campsi=n=>CAMPORD[NB()][n];
function startCamp(){const R=REISE,C=R.camp;fase('camp');sier=[];R.slør=1;for(const a of alle())Object.assign(a,{borte:true,vei:[],akt:'reise',svar:0,still:'stå',løper:false});
  const a=A[R.sjåfør],b=A[R.pass],d=A.dyr;Object.assign(C,{r:{a,b,d},i:-1,u:0,x:1500,fart:0,hjul:0,mål:{},K:{v:'inne'},se:'bil',kam:null,kjør:'inn',steg:campsteg(C,a,b,d)});for(const n of['p0','p1','dyr'])delete VEND[n]}
// Hvert steg: når det begynner (gjør), hvor lenge det minst varer (sek), hvem det venter på (vent), hvem som snakker (si), og hvem vi ser på (se)
function campsteg(C,a,b,d){const gå=(q,vei,dir,still='stå',fart)=>()=>{q.borte=false;q.vei=vei.map(p=>[...p]);q.sluttdir=dir;q.still=still;q.fart=fart},hund=(vei,dir,gjør='sitte',løp)=>()=>{gå(d,vei,dir)();d.gjør=gjør;d.løper=!!løp},alt=(...l)=>()=>l.forEach(f=>f()),still=(q,s,m)=>()=>{q.still=s;C.mål[q.n]=m};
  const luke=()=>[CLUKE[0]+18,CLUKE[1]],bær=()=>{if(C.K.x==null)return luke();const y=min(-22,C.K.y-33*C.K.z);return[C.K.x+10,y,C.K.x+2,y+2]};
  return[
   {gjør:()=>{C.dør=1;C.folk=false},sek:.6},
   {gjør:()=>{Object.assign(a,{x:CDØR,y:9});Object.assign(b,{x:150,y:-22});Object.assign(d,{x:185,y:-24});gå(a,[[CDØR,40],[222,62]],1,'snakke')();gå(b,[[-46,-20],[-46,42],[60,58],[338,38]],1,'stå',122)();hund([[-70,-20],[-74,50],[130,96]],1)()},sek:1.8,vent:[a],se:'a'},
   {gjør:()=>{C.dør=0},si:[a,3],vent:[a,b],se:'midt'},
   {si:[b,4],sek:2.2,se:'b'},
   {gjør:still(b,'rekk',()=>[CKRAN[0]-4,CKRAN[1]+4]),sek:1.1,se:'b'},
   {gjør:()=>{C.kran=1},sek:1.4,se:'b'},
   {gjør:alt(()=>{a.still='sukk'}),si:[a,5],se:'a'},
   {gjør:gå(a,[[330,82],[600,82],[562,38]],-1,'stå',116),vent:[a],se:'a'},
   {gjør:still(a,'rekk',luke),sek:.8,se:'a'},
   {gjør:()=>{C.luke=1},sek:.7,se:'a'},
   {gjør:()=>{C.K={v:'ut',fra:t};C.mål[a.n]=bær;hund([[330,92],[425,66]],1,'snuse')()},sek:2.6,vent:[d],se:'a'},
   {gjør:()=>{a.still='rekk'},sek:1,se:'a'},
   {gjør:()=>{a.still='snakke'},si:[a,6],sek:2.2,se:'a'},
   {gjør:()=>{hund([[300,96],[100,98]],1,'sitte',true)();C.K={v:'dra',av:a};gå(a,[[600,66],[880,66],[930,50]],1)()},vent:[a],se:'a'},
   {gjør:()=>{C.K={v:'hell',av:a,fra:t};a.still='heller'},sek:1,se:'a'},
   {gjør:()=>{C.K.renn=t;still(b,'rekk',()=>[CKRAN[0]-4,CKRAN[1]+4])();C.kran=0},sek:4.2,se:'a'},
   {gjør:()=>{C.K.renn=0;C.K.skyll=t;gå(b,[[420,84],[770,84],[800,42]],1,'stå',118)()},sek:3,vent:[b],se:'a'},
   {gjør:()=>{C.K={v:'dra',av:a};gå(a,[[900,88],[640,88],[562,38]],-1,'stå',116)();still(b,'rekk',()=>[CPOST-24,-72])()},sek:.8,se:'b'},
   {gjør:()=>{C.slange=b;gå(b,[[782,48],[748,36]],-1,'rekk')();C.mål[b.n]=()=>[CPÅFYLL[0]+16,CPÅFYLL[1]]},sek:.4,vent:[b],se:'b'},
   {gjør:()=>{C.lokk=1},sek:.5,se:'b'},
   {gjør:()=>{C.fyll=1},si:[b,7],vent:[a],se:'b'},
   {gjør:()=>{C.K={v:'inn',fra:t};a.still='rekk';C.mål[a.n]=bær},sek:2.3,se:'a'},
   {gjør:()=>{C.K={v:'inne'};C.luke=0;C.mål[a.n]=luke},sek:.8,se:'a'},
   {gjør:gå(a,[[470,72]],1,'vente'),sek:.4,til:()=>C.tank[2]>=1,se:'b'},
   {gjør:()=>{C.over=t;hund([[300,96],[596,80]],1,HUND.katt?'sitte':'stå',true)()},sek:1.5,vent:[d],se:'b'},
   {gjør:()=>{d.svar=t+1.4},si:[d],sek:1.3,se:'b'},
   {gjør:()=>{C.fyll=0},si:[b,8],se:'b'},
   {gjør:()=>{C.over=0;C.lokk=0;gå(b,[[790,46]],1,'rekk')();C.mål[b.n]=()=>[CPOST-24,-72];d.gjør='sitte'},sek:.7,vent:[b],se:'b'},
   {gjør:()=>{C.slange=null;gå(b,[[780,72],[590,72]],-1,'snakke',116)();gå(a,[[455,72]],1,'snakke')();hund([[525,98]],1)()},vent:[a,b,d],se:'midt'},
   {si:[a,9],se:'midt'},{si:[b,10],sek:2.6,se:'midt'},
   {gjør:()=>{C.dør=1;gå(a,[[268,62],[CDØR,38],[CDØR,8]],0,'stå',122)();gå(b,[[60,58],[-46,42],[-46,-20],[60,-22]],0,'stå',140)();hund([[100,96],[-76,52],[-70,-22],[60,-24]],0,'stå',true)()},vent:[a,b,d],se:'bil'},
   {gjør:()=>{C.dør=0;for(const q of[a,b,d])q.borte=true;C.folk=true;C.kjør='ut';C.ut=t;C.K={v:'inne'}},sek:3.4,se:'bil'}]}
STILL.sukk=t=>({vis:'side',h:[0,-90],l:.07,n:[5,-88],f:[12,-87],fn:[-7,-9],ff:[9,-9],hr:.12,u:'ned'});
function campliv(dt){const R=REISE,C=R.camp,{a,b,d}=C.r;R.slør=C.kjør==='ut'&&C.ut?kl(2.5,3.3,t-C.ut):1-kl(0,.8,R.u);
  if(C.kjør==='inn'){const T=4.4,q=min(1,R.u/T);C.x=1300*(1-q)**2;C.fart=2*1300/T*(1-q);C.folk=true;if(R.u>T+.5){C.kjør='';C.x=C.fart=0;C.i=0;C.u=0;campbegynn()}}
  else if(C.kjør==='ut'){const v=max(0,t-C.ut-.5);C.fart=250*v;C.x=-125*v*v}
  C.hjul-=C.fart*dt/35;for(const q of[a,b,d]){flytt(q,dt,q.fart||(q===d?q.løper?250:130:104));if(q===d&&!q.vei.length)q.løper=false}
  // Tankene: gråvannet renner mens kranen er åpen, kassetten tømmes i sluket, og vannet fylles på
  C.tank[0]=max(0,C.tank[0]-(C.kran?dt/9:0));if(C.K.renn)C.tank[1]=max(0,C.tank[1]-dt/3.6);if(C.fyll)C.tank[2]=min(1,C.tank[2]+dt/10);campkassett(C,a);
  if(C.i<0)return;C.u+=dt;const S=C.steg[C.i];if(C.u>=C.tid&&!(S.vent||[]).some(q=>q.vei.length)&&(!S.til||S.til())){if(++C.i>=C.steg.length){R.camp.i=-1;fase('inn');R.x=KJ.fra;R.p=1;sier=[];for(const q of alle())Object.assign(q,{borte:true,vei:[],fart:0,løper:false,svar:0});for(const n of['p0','p1','dyr'])delete VEND[n];return}C.u=0;campbegynn()}}
function campbegynn(){const C=REISE.camp,S=C.steg[C.i];S.gjør?.();C.se=S.se||C.se;C.tid=S.sek||0;if(S.si){const[q,n]=S.si,T=n==null?O.sier[HUND.katt?'katt':'hund'][0]:campsi(n);if(n!=null)C.tid=max(C.tid,1.5+T.length*.055);sier=[{a:q.n,tekst:T,til:t+max(1.6,C.tid)}]}}
// Hvor kassetten er: i bilen, på vei ut eller inn, på hjul etter den som drar den, eller løftet over sluket
function campkassett(C,a){const K=C.K,inn=[CLUKE[0],CLUKE[1]+18,1],ute=[CLUKE[0]-4,40,1.24];if(K.v==='ut'||K.v==='inn'){const u=K.v==='ut'?t-K.fra:2-(t-K.fra),p=kl(0,1,u),q=kl(1,2,u),m=[CLUKE[0]-2,-62,1.2];[K.x,K.y,K.z]=[0,1,2].map(i=>lerp(lerp(inn[i],m[i],p),ute[i],q));K.p=p}
  else if(K.v==='dra'){const f=fs(a.y)*a.sk;K.z=fs(a.y);const mål=a.x-a.dir*58*f;K.x=K.x==null?ute[0]:K.x+(mål-K.x)*min(1,(K.n=(K.n||0)+.02));K.y=a.y+3}}

// ---- Tegning ----
function campstråle(q,x,y,X,Y,b,f,a=1){q.save();q.lineCap='round';for(let i=0;i<3;i++){q.globalAlpha=a*[.55,.75,.6][i];q.strokeStyle=[f,f,'#ffffff'][i];q.lineWidth=[b,b*.6,b*.22][i];const s=sin(t*23+i*2)*b*.16;q.stroke(new Path2D(`M${x} ${y}Q${lerp(x,X,.86)+s} ${lerp(y,Y,.12)} ${X+s} ${Y}`))}for(let i=0;i<9;i++){const u=(t*2.3+i/9)%1,h=hash(i,31)-.5;q.globalAlpha=a*(1-u)*.8;q.fillStyle=i%3?f:'#ffffff';q.fill(el(X+h*b*7*u,Y-sin(u*pi)*(7+b)*(.6+hash(i,5)),b*.2+.5,b*.2+.5))}q.restore()}
const campmålere=(q,C)=>{const l=[[CKRAN[0]-3,'#c2ad7c',0],[CLUKE[0],'#7a8a3e',1],[CPÅFYLL[0],'#2f8fd8',2]];for(const[x,f,n]of l){const v=C.tank[n],på=n===0?C.kran&&v>0:n===1?!!C.K.renn:!!C.fyll,y=-352+(på?sin(t*7)*2:0);q.save();q.translate(x,y);q.fillStyle='rgba(20,30,34,.72)';q.beginPath();q.roundRect(-45,-19,90,38,19);q.fill();C.ting.merke[n].sett(q,-25,0,.76);q.fillStyle='rgba(255,255,255,.22)';q.beginPath();q.roundRect(-9,-7,44,14,7);q.fill();if(v>.02){q.save();q.beginPath();q.roundRect(-9,-7,44,14,7);q.clip();q.fillStyle=f;q.fillRect(-9,-7,44*v,14);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(-9,-7,44*v,4);q.restore()}q.restore()}};
const camphånd=a=>{const P=blend[a.n],z=fs(a.y)*a.sk;return P?[a.x+P.n[0]*z*(P.dir||a.dir),a.y+P.n[1]*z]:[a.x,a.y-90*z]};
function tegnCamp(E,dt){const R=REISE,C=R.camp;if(!C.N||C.N.key!==[w,h,dpr].join()){if(!C.neste||C.neste.key!==[w,h,dpr].join())C.kø=campkø(C);for(const f of C.kø)f();C.kø=[];C.bilfolk=null}
  const N=C.N,M=N.M,z=M.z,k=z*dpr,{a,b,d}=C.r,bil=()=>C.bil;if(C.folk&&!C.bilfolk)C.bilfolk=lagCampfolk(C.bil);
  // Kameraet: alt får plass på brede skjermer, og på smale følger det den som gjør noe
  const F=C.se==='bil'?390:C.se==='midt'?(a.x+b.x)/2:C.r[C.se]?.x??390,mål=max(M.x0+M.W/2,min(M.x1-M.W/2,F));C.kam=C.kam==null?mål:C.kam+(mål-C.kam)*min(1,dt*1.8);const ox=(w/2-C.kam*z)*dpr,oy=M.by*dpr,verden=q=>{q.setTransform(k,0,0,k,ox,oy);q.lineCap=q.lineJoin='round'};
  const nr=[...E.amb,...E.bunn].map(v=>Math.round(v/4)).join()+floor(E.lampe*20);if(N.nr!==nr){N.nr=nr;const q=N.lyst.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(N.rom,0,0);campLys(q,N.rom,E,M.x0,N.yt,N.k,N.rom.width,N.rom.height)}
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';himmel(g,w,h,E,M.by-125*z);verden(g);g.drawImage(N.lyst,M.x0,N.yt,N.B,N.H);
  if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}const q=ag;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,akt.width,akt.height);verden(q);
  const T=C.ting,K=C.K,vogn=()=>{const y=C.fart>20?sin(t*9)*.7:0;q.drawImage(C.folk?C.bilfolk:bil(),CBOKS[0]+C.x,CBOKS[1]+y,CBOKS[2],CBOKS[3]);for(const X of KJ.hjul){q.save();q.translate(735-X+C.x,-35);q.rotate(C.hjul);TING.felg.sett(q,0,0);q.restore()}
      if(C.kjør)return;if(C.dør)campdør(q);
      // Luken: hengslet øverst, og mørkt innenfor
      if(C.luke){const[x,y]=CLUKE;q.fillStyle='#15181b';q.fill(rect(x-26,y-24,52,48,4));q.fillStyle='#2c3236';q.fill(rect(x-22,y+12,44,9,2));if(K.v==='ut'||K.v==='inn')if(K.p<.5){q.save();q.beginPath();q.rect(x-26,y-24,52,48);q.clip();T.kass.sett(q,K.x,K.y,K.z);q.restore()}q.fillStyle='#d3d7d9';q.fill(poly([[x-27,y-26],[x+27,y-26],[x+31,y-46],[x-31,y-46]]));q.strokeStyle='rgba(30,36,42,.6)';q.lineWidth=1.3;q.stroke(poly([[x-27,y-26],[x+27,y-26],[x+31,y-46],[x-31,y-46]]))}
      if(C.lokk){q.fillStyle='#0c0e10';q.fill(el(CPÅFYLL[0],CPÅFYLL[1],8.6,8.6));q.fillStyle='#2d6fb4';q.fill(el(CPÅFYLL[0]-15,CPÅFYLL[1]+14,5,8))}
      C.sp=(C.sp||0)+((C.kran?1:0)-(C.sp||0))*min(1,dt*5);sett(q,T.spak,CKRAN[0],CKRAN[1]+1,C.sp*pi/2);
      if(C.kran&&C.tank[0]>0)campstråle(q,CKRAN[0],-19,CKRAN[0]+3,25,12*min(1,.35+C.tank[0]*3),'#a9b6b0');
      // Fullt: vannet spruter ut av påfyllingen
      if(C.over&&C.fyll!==0||C.over&&t-C.over<9){const u=C.fyll?1:.3;for(const[dx,s]of[[-34,1],[-52,.8],[-16,.9]])campstråle(q,CPÅFYLL[0],CPÅFYLL[1],CPÅFYLL[0]+dx*u,16+8*s,7*s*u,'#7cc4ee')}},
    kass=(x,y,s,v=0,flip)=>{q.save();q.translate(x,y);if(v)q.rotate(v);T.kass.sett(q,0,0,s,flip);q.restore()},
    slange=()=>{const S=C.slange,s=[CPOST-25,-72],e=S?camphånd(S):null;q.strokeStyle='#1d4f86';q.lineWidth=6.4;const p=e?ln([s,[s[0]-7,-30],[s[0]-2,22],[lerp(s[0],e[0],.4),40],[lerp(s[0],e[0],.72),14],[e[0]+16,e[1]+8],[e[0]+4,e[1]]]):ln([s,[s[0]-7,-44],[s[0]-16,-6],[s[0]-2,4],[s[0]+7,-20],[s[0]+4,-60],[s[0]-3,-71]]);q.stroke(p);q.strokeStyle='#5fa4dc';q.lineWidth=2;q.stroke(p);if(e)sett(q,T.tut,e[0]-1,e[1]-1,0,-1,1.15);else sett(q,T.tut,s[0]-14,s[1]+34,1.5,1,1)},
    kø=[[0,vogn],[17,()=>{if(!C.kjør&&!C.slange)slange()}],[a.y,()=>person(q,a,E)],[b.y+.1,()=>person(q,b,E)],[d.y+.2,()=>dyret(q)]];
  if(C.slange)kø.push([C.slange.y+.3,slange]);
  if((K.v==='ut'||K.v==='inn')&&K.p>=.5)kø.push([a.y-.2,()=>{const y=K.y-33*K.z;if(y>-20){q.strokeStyle='#5a6268';q.lineWidth=3.2;for(const o of[2,11])q.stroke(poly([[K.x+o,y+4],[K.x+o,-20]],false));q.strokeStyle='#24282c';q.lineWidth=5.6;q.stroke(poly([[K.x-1,-21],[K.x+14,-21]],false))}kass(K.x,K.y,K.z)}]);
  if(K.v==='dra'&&K.x!=null)kø.push([a.y+.4,()=>{const[X,Y]=camphånd(a),f=K.x>a.x?-1:1;q.strokeStyle='#5a6268';q.lineWidth=3.4;q.stroke(poly([[K.x+f*16*K.z,K.y-22*K.z],[X,Y]],false));q.strokeStyle='#24282c';q.lineWidth=6;q.stroke(poly([[X-4*f,Y+2],[X+4*f,Y-2]],false));kass(K.x,K.y,K.z,f*-.1,f<0);skygger.push([{x:K.x,y:K.y,dir:1},-28,-4,56,9])}]);
  if(K.v==='hell')kø.push([a.y+.4,()=>{const[X,Y]=camphånd(a),s=fs(a.y),u=kl(0,.8,t-K.fra),rist=K.skyll?sin(t*13)*.09:0,v=.1+u*.62+rist,x=X+13*s*u,y=Y+12*s;kass(x,y,s,v);const tx=x+(30*cos(v)+18*sin(v))*s,ty=y+(30*sin(v)-18*cos(v))*s;if(K.renn)campstråle(q,tx,ty,max(tx+6,min(CSLUK+18,tx+14)),-46,9,'#5f9ac4');if(K.skyll){campstråle(q,CSLUK+16,-64,CSLUK+14,-46,4,'#9fd4f0');campstråle(q,tx,ty,max(tx+4,CSLUK-14),-46,4,'#b8dcee',.7)}}]);
  kø.sort((p,r)=>p[0]-r[0]);for(const[,f]of kø)f();
  if(C.kjør){g.save();g.globalAlpha=.6;g.drawImage(GLØD.mørk,C.x-60,-8,860,66);g.restore()}
  for(const[s,...r]of skygger.splice(0)){const f=fs(s.y);g.save();g.translate(s.x,s.y);g.scale(f*s.dir,f);g.globalAlpha=.6;g.drawImage(GLØD.mørk,...r);g.restore()}
  {const r=tg;r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='copy';r.drawImage(akt,0,0);campLys(r,akt,E,-ox/k,-oy/k,k,tmp.width,tmp.height)}
  g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0);kantlys(akt,0,0,k,E,false);verden(g);campmålere(g,C);
  g.globalCompositeOperation='lighter';if(E.lampe>.03){for(const[x,y]of CLYKT){glød('gul',x,y,24,E.lampe*.9);glød('varm',x,y,170,E.lampe*.5)}glød('varm',905,-158,70,E.lampe*.35)}if(C.kjør){glød('gul',26+C.x,-111,26+30*E.lampe,.35+.6*E.lampe);glød('ild',724+C.x,-148,30,.25+.35*E.lampe)}g.globalAlpha=1;g.globalCompositeOperation='source-over';
  g.setTransform(dpr,0,0,dpr,0,0);sier=sier.filter(s=>s.til>t);g.font='600 16px system-ui,sans-serif';g.textAlign='center';for(const s of sier){const p=A[s.a];if(p.borte)continue;const f=fs(p.y),y=p.y-(s.a==='dyr'?172*HUND.cm+8:194*p.sk+4)*f;boble(s.tekst,max(24,min(w-24,ox/dpr+p.x*z)),oy/dpr+y*z,min(1,(s.til-t)*3))}slør()}
// Førerdøra åpen: mørkt innenfor, setet, og dørbladet rett ut mot oss
function campdør(q){q.save();q.translate(735,0);q.scale(-1,1);const p=new Path2D('M414 -46L412 -226Q414 -244 432 -244L524 -244Q544 -240 556 -226L606 -166Q612 -150 604 -128L578 -92Q568 -76 566 -46Z');q.fillStyle='#1b1f22';q.fill(p);q.save();q.clip(p);q.fillStyle='#3a4147';q.fill(sm([[428,-206],[448,-208],[458,-120],[520,-116],[524,-92],[430,-88]]));q.fillStyle='#2b3035';q.fill(rect(405,-62,220,20));q.strokeStyle='#0f1113';q.lineWidth=5;q.stroke(el(556,-150,7,22,.4));q.restore();
  q.fillStyle='#aeb4b7';q.fill(poly([[604,-168],[626,-176],[630,-58],[598,-44],[586,-88]]));q.fillStyle='#53666c';q.fill(poly([[604,-168],[626,-176],[626,-226],[572,-232]]));q.strokeStyle='rgba(30,36,42,.6)';q.lineWidth=1.6;q.stroke(poly([[572,-232],[626,-226],[630,-58],[598,-44]],false));q.restore()}
