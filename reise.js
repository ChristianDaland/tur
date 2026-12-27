// Reisen: leiren pakkes sammen, bobilen kjører til neste sted, og alt settes opp igjen.
// Det nye stedet tegnes mens bobilen er i tunnelen. Der beveger CSS bildet, så det går jevnt selv om tegningen tar tid.
// Faser: pakk → ut → vei (landskapet vi drar fra) → tunnel → fram (landskapet vi kommer til) → inn → opp
let REISE=null,VEI=null;const UTEB=[40,-312,560,397],FART=1050;
const påVei=()=>REISE&&(REISE.fase==='vei'||REISE.fase==='fram');
function startReise(){if(REISE)return true;if(!klarNå||!L||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;if(HIST)ryddHistorie();sier=[];
  REISE={fra:L.sted,fase:'pakk',u:0,p:0,x:0,hjul:0,km:0,slør:0,dør:true,sagt:0};KAM.hånd=0;$('hopp').hidden=false;visTittel(O.reise.til[SET.plass]);lagVei(L.sted,L.år);
  for(const a of[A.p0,A.p1,A.dyr]){a.svar=0;a.fr=null;a.sluttdir=0;a.vei=[];a.løper=false;a.går=false;a.har=a.bærer=null;if(a.sk){a.akt='reise';a.still='stå'}else Object.assign(a,{ærend:null,neste:0,til:0});if(a.borte&&a.x<0){a.borte=false;a.x=-470}else if(!a.borte&&a.x<-470)a.x=-470}
  // De som er inne i vognen eller teltet, må ut og bort til bilen
  if(KJ.inn)for(const a of[A.p0,A.p1,A.dyr])if(a.borte&&abs(a.x-316)<90)Object.assign(a,{borte:false,x:316,y:10});
  const g0=(a,x,y,still,dir)=>{if(a.borte)return;a.vei=rute(a,x,y);a.sluttdir=dir;a.still=still};g0(A.p0,262,108,'pakke',1);g0(A.p1,96,112,'rekke',1);if(!A.dyr.borte)A.dyr.vei=[...(A.dyr.y<60?[[316,118]]:[]),[190,126]];A.dyr.gjør='sitte';A.dyr.sluttdir=1;return true}
function sluttReise(){REISE=null;VEI=null;sier=[];$('hopp').hidden=true;$('tunnel').hidden=true;nå='';for(const a of[A.p0,A.p1]){a.akt='';a.still='stå'}A.dyr.til=0}
// Hopp over: rett til det nye stedet
function hoppReise(){if(!REISE)return;const bygger=!klarNå;sluttReise();if(bygger){$('vent').hidden=false;$('vent').style.opacity=1}else if(L.sted!==SET.plass)bygg();else{A.dyr.x=20;A.dyr.y=104;nyPlan(planlagt(minutt(),LYS),true)}}
const fase=n=>{REISE.fase=n;REISE.u=0;REISE.sagt=0};
STILL.rekke=t=>({vis:'bak',h:[0,-90],l:sin(t*2.2)*.012,n:[-15+sin(t*2.6)*2,-178+sin(t*3.1)*5],f:[15+sin(t*2.6)*2,-176+sin(t*3.1+1)*5],fn:[-9,-9],ff:[9,-9]});
STILL.pakke=t=>({vis:'side',h:[-7,-84],l:.42+sin(t*2.7)*.05,n:[44+sin(t*3.3)*7,-74+sin(t*2.7)*7],f:[48+sin(t*3.3+.7)*7,-78+sin(t*2.7+.5)*6],fn:[-13,-9],ff:[13,-9],u:'ned'});
const alle=()=>[A.p0,A.p1,A.dyr],ved=(a,...v)=>{const[x,y]=KJ.inn||[316,a.sk?100:118];return[[x,y],...v]},inn=a=>{if(!a.borte){a.vei=ved(a,[KJ.inn?.[0]||316,10]);a.sluttdir=0;a.still='stå'}};
// Med campingvogn sitter alle i bilen, så døra på vognen er lukket når leiren er pakket
const vogndør=()=>!!KJ.inn&&!KJ.ute;
function reiseliv(dt){const R=REISE;R.u+=dt;VEI?.kø.shift()?.();for(const a of alle())flytt(a,dt,a.sk?104:130);
  if(R.fase==='pakk'){if(!R.klar&&(R.u>9||alle().every(a=>!a.vei.length)))R.klar=true;if(R.klar&&R.p<1){R.p=min(1,R.p+dt/5);if(R.p>=1){inn(A.dyr);R.gå=t;R.dør=!vogndør()}}
    if(R.p>=1){if(!R.n1&&t>R.gå+.7){R.n1=1;inn(A.p1)}if(!R.n0&&t>R.gå+1.6){R.n0=1;inn(A.p0)}for(const a of alle())if(!a.borte&&!a.vei.length&&hypot(a.x-(KJ.inn?.[0]||316),a.y-10)<6)a.borte=true;if(alle().every(a=>a.borte)||t>R.gå+12){for(const a of alle()){a.borte=true;a.vei=[]}fase('ut')}}}
  else if(R.fase==='ut'){R.dør=R.u<.7&&!vogndør();if(R.u>.7&&!R.kropp)lagBilbilde();const v=max(0,R.u-1.9);R.fart=v*210;R.x=105*v*v;R.slør=kl(3.9,4.7,v);if(v>4.75){fase('vei');R.km=0}}
  else if(R.fase==='vei'||R.fase==='fram'){R.fart=FART;R.km+=FART*dt;const vei=R.fase==='vei',S=O.reise,si=(n,k,fra,s)=>{if(R.sagt===n&&R.u>fra){R.sagt++;sier=[{a:k,tekst:s,til:t+2.4}]}};
    if(vei){R.ferge=(R.fra==='sydhav')!==(SET.plass==='sydhav');si(0,R.pass,3.2,S.snart);si(1,R.sjåfør,5.9,S.svar);R.slør=max(1-kl(0,.7,R.u),kl(10.9,11.4,R.u));if(R.u>11.45)tunnelInn()}
    else{si(0,R.pass,3.2,S.ser[L.sted]);si(1,'dyr',5.9,(HUND.katt?O.sier.katt:O.sier.hund)[1]);R.slør=max(1-kl(0,.5,R.u),kl(9.6,10.2,R.u));if(R.u>10.25){fase('inn');R.x=KJ.fra;R.p=1;sier=[]}}}
  else if(R.fase==='inn'){const T=4.6,q=min(1,R.u/T);R.x=KJ.fra*(1-q)**2;R.fart=-2*KJ.fra/T*(1-q);R.slør=1-kl(0,.7,R.u);if(R.u>T+.9){R.x=0;R.fart=0;R.dør=!vogndør();fase('opp');for(const a of alle()){Object.assign(a,{x:KJ.inn?.[0]||316,y:10,vei:[],borte:true,akt:'reise',svar:0,sluttdir:1})}}}
  else if(R.fase==='opp'){const ut=(n,a,s,v,still)=>{if(!R[n]&&R.u>s){R[n]=1;a.borte=false;a.vei=v;a.still=still}};ut('o0',A.dyr,.5,ved(A.dyr,[130,126]));ut('o1',A.p1,1.3,ved(A.p1,[96,112]),'rekke');ut('o2',A.p0,2.6,ved(A.p0,[262,108]),'pakke');
    if(R.u>5&&(!KJ.inn||R.p<1||R.u>12||!A.p0.vei.length&&!A.p1.vei.length)){R.dør=true;R.p=max(0,R.p-dt/4.5);if(R.p<=0)sluttReise()}}
  R&&(R.hjul+=(R.fart||0)*dt/35)}

// ---- Bobilen i fart: folkene i vinduene og hjul som ruller ----
function lagBilbilde(){const R=REISE,c=mk(L.bil.width,L.bil.height),q=c.getContext('2d');q.drawImage(L.bil,0,0);q.setTransform(D,0,0,D,-KJ.boks[0]*D,-KJ.boks[1]*D);q.lineCap=q.lineJoin='round';
  // Vi ser høyre side av bilen, så den som kjører sitter innerst
  const s=barnet(0)&&!barnet(1)?1:0;R.sjåfør='p'+s;R.pass='p'+(1-s);
  const S=KJ.sete,glass=(p,f)=>{const P=new Path2D(p),x=S.glans;q.save();q.clip(P);q.fillStyle='rgba(120,146,150,.5)';q.fillRect(KJ.boks[0],-240,KJ.boks[2],130);f();q.fillStyle='rgba(30,52,60,.2)';q.fillRect(KJ.boks[0],-240,KJ.boks[2],130);q.fillStyle='rgba(255,255,255,.13)';q.fill(poly([[x+455,-240],[x+485,-240],[x+450,-110],[x+420,-110]]));q.fill(poly([[x+312,-240],[x+332,-240],[x+306,-110],[x+286,-110]]));q.restore()};
  const sitt=(n,x,n1)=>{const P=PERS[n],z=S.z*(.45+.55*min(1.05,P.skala));q.save();q.translate(x,S.y+126*z);q.scale(z,z);tegnPerson(q,P,{vis:'side',sitter:1,h:[-6,-50],l:-.03,n:n1,f:[n1[0]+3,n1[1]-2],fn:[36,-9],ff:[43,-9],u:n===R.pass?'latter':''});q.restore()};
  glass(KJ.foran,()=>{sitt(R.sjåfør,S.fører,[36,-92]);sitt(R.pass,S.pass,[18,-70])});if(L.kjt==='bobil'){q.fillStyle='#101316';q.fill(poly([[526,-232],[534,-231],[534,-148],[526,-148]]))}
  glass(KJ.bakrute,()=>{const[hx,hy]=HODEFESTE[HUND.slag]||[62,-125],m=HUND.cm,z=min(1,.44/m)*S.dyrZ;q.save();q.translate(S.dyr-hx*m*z,S.dyrY-hy*m*z);q.scale(z,z);tegnDyr(q,HUND,dyrStill(HUND,'stå',1));q.restore()});
  R.kropp=c;R.r=mk(c.width,c.height);R.l=mk(c.width,c.height)}
// Setter sammen bilen med hjulene slik de står nå, og legger lyset på
function bilNå(E,flat){const R=REISE,q=R.r.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(R.kropp,0,0);q.globalCompositeOperation='source-over';q.setTransform(D,0,0,D,-KJ.boks[0]*D,-KJ.boks[1]*D);
  for(const x of KJ.hjul){q.save();q.translate(x,-35);q.rotate(R.hjul);TING.felg.sett(q,0,0);q.restore()}
  if(!flat){farg(R.l,R.r,-(KJ.boks[0]+R.x)*D,-KJ.boks[1]*D,D);return}const l=R.l.getContext('2d');l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='copy';l.drawImage(R.r,0,0);l.globalCompositeOperation='multiply';l.fillStyle=rgb(flat);l.fillRect(0,0,R.l.width,R.l.height);l.globalCompositeOperation='destination-in';l.drawImage(R.r,0,0);l.globalCompositeOperation='source-over'}
const hump=()=>REISE.fart>40?sin(t*9)*.7+sin(t*5.3)*.8:sin(t*40)*.25;
function frontlys(q,E,x,y){const R=REISE,a=kl(.05,.5,E.lampe);q.save();q.globalCompositeOperation='lighter';const[lx,ly]=KJ.lykt,[bx,by]=KJ.bak;q.translate(x+lx-709,y+ly+111);const gl=(n,X,Y,r,k)=>{q.globalAlpha=k;q.drawImage(GLØD[n],X-r,Y-r,r*2,r*2)};gl('gul',709,-111,26+30*a,.35+.6*a);gl('ild',bx-lx+709,by-ly-111,30,.25+.35*a);if(a>.02){q.globalAlpha=a*.5;const r=q.createLinearGradient(712,0,1350,0);r.addColorStop(0,'rgba(255,232,170,.75)');r.addColorStop(1,'rgba(255,232,170,0)');q.fillStyle=r;q.fill(poly([[712,-114],[1350,-150],[1350,44],[712,-104]]));q.globalAlpha=a*.6;q.save();q.scale(1,.1);q.drawImage(GLØD.gul,760,-260,640,640);q.restore()}q.restore()}
// Bobilen og utstyret i leiren. Kalles fra draw
function tegnBobil(q,E){const R=REISE;q.drawImage(L.bilS,KJ.boks[0]+(R?.x||0),...KJ.boks.slice(1));if(!R?.kropp||R.fase==='pakk'||R.fase==='opp')q.drawImage(L.t.bil,...KJ.boks);else{bilNå(E);q.drawImage(R.l,KJ.boks[0]+R.x,KJ.boks[1]+hump(),KJ.boks[2],KJ.boks[3]);if(R.u>1||R.fase==='inn')frontlys(q,E,R.x,0);
    if(R.fase==='ut'&&R.u>.9||R.fase==='inn'&&R.u<4.8)for(let i=0;i<7;i++){const f=(t*.9+i/7)%1,r=8+f*34;q.globalAlpha=(1-f)*.35;q.drawImage(GLØD.røyk,R.x+KJ.eksos-f*70-r,-16-f*22-r,r*2,r*2)}q.globalAlpha=1}
  tegnUte(q,uteNå())}
const uteNå=()=>REISE?1-kl(.4,.95,REISE.p):1;
const pakket=o=>REISE?1-kl(o,o+.3,REISE.p):1;
function tegnUte(q,u){if(u<=.01)return;q.globalAlpha=u;q.drawImage(L.uteS,...UTEB);q.globalAlpha=1;const C=L.t.ute,[X,Y,W,H]=UTEB;if(u===1){q.drawImage(C,X,Y,W,H);return}const del=(x,y,b,h)=>q.drawImage(C,(x-X)*D,(y-Y)*D,b*D,h*D,x,y,b,h);
  q.save();q.globalAlpha=kl(0,.35,u);if(!KJ.ute){del(62,-225,18,223);del(482,-225,18,223)}q.restore();
  const kx=lerp(66,592,u);q.save();q.beginPath();q.rect(40,-2,kx-40,87);q.clip();del(40,-2,560,87);q.restore();const r=lerp(9,3,u);q.save();q.strokeStyle=rgb(mix('#7d3b34','#000',.1).map((v,i)=>v*LYS.amb[i]/255));q.lineWidth=r*2;q.lineCap='round';q.stroke(poly([[lerp(120,487,u)+r,16-r*.4],[kx+r,64-r]],false));q.restore();
  q.save();if(KJ.ute){q.globalAlpha=kl(0,.3,u);q.translate(300,-2);q.scale(.75+.25*u,u);q.translate(-300,2);del(40,-312,560,310)}else{q.translate(0,-296);q.scale(1,u);q.translate(0,296);del(40,-312,560,87)}q.restore()}

// ---- Veien ----
const hash=(i,n=1)=>{const a=sin(i*127.1+n*311.7)*43758.5453;return a-floor(a)};
const bilmål=()=>{const l=KJ.lengde,z=w<700?w*.94/(l+(KJ.ute?160:65)):min(w*KJ.bredde/max(l+65,700),h/880);return{z,x:(w-l*z)*(w<700?.5:.42)-(KJ.start||0)*z,y:h*(w<700?.7:.76)}};
// Tingene langs veien lages én og én, så bildet ikke stopper
function lagVei(sted,år){const Å=ÅRSTID[år],v=!!Å.snø,k=min(1.6,bilmål().z*dpr),V={sted,år,Å,v,tre:[],lyst:null,kø:[],hb:[],ruter:[]};VEI=V;const lag=(b,h,ox,f)=>V.kø.push(()=>{seed=40+V.tre.length;V.tre.push(sprite(b,h,k,ox,h-12,f))});
  if(sted==='skog'){for(const[h,n]of[[520,.7],[430,.6],[600,.8]])lag(h*.52,h+30,h*.26,g=>gran(g,0,0,h,.06,DIS,n,v));lag(440,540,220,g=>bjørk(g,0,0,390,Å,.06,DIS))}
  else if(KAI(sted)){const oslo=sted==='oslo',kbh=sted==='kobenhavn';(oslo?OSLO.MUR:kbh?KBH.HUS:HUSFARGER.slice(0,6)).forEach((f,i)=>{const b=[150,190,170][i%3],n=(oslo||kbh?4:3)+i%2,H=n*96+100;V.kø.push(()=>{seed=60+i;V.tre.push(sprite(b+30,H+30,k,15,H+18,g=>hus(g,k,0,0,b,{n,eh:96,farge:f,tak:oslo||kbh?'sal':['gavl','sal','trapp'][i%3],mål:.9,nær:1,snø:v,butikk:i%3===1?[['KAFÉ','#a8322c'],['BAKERI','#2f6b62']][i>3?1:0]:null,lys:(x,y,b,h,st)=>(V.ruter[i]??=[]).push([x,y,b,h,st])})));V.hb.push(b)})});lag(440,540,220,g=>bjørk(g,0,0,360,Å,.06,DIS));lag(44,350,22,g=>lykt(g,318));if(oslo)V.kø.push(()=>{seed=88;V.trikk=lagTrikk(k*.72)});if(kbh)V.kø.push(()=>{seed=88;V.sykler=lagSyklister(k)})}
  else{const syd=sted==='sydhav',rug=sandF(sted,år)[3];lag(150,90,75,g=>strandrug(g,0,0,60,60,rug));lag(120,70,60,g=>strandrug(g,0,0,44,40,rug));
    lag(330,260,165,g=>{if(syd){g.translate(0,0);hytte(g,0,-12,2.3);return}vol(g,l=>{l.fillStyle='#9a3a2e';l.fill(poly([[-120,0],[-120,-120],[0,-205],[120,-120],[120,0]]));atop(l,()=>{for(let x=-120;x<121;x+=11)fold(l,[[x,-210],[x,0]],1.4,'#30100c',.4,.6)});l.fillStyle='#efe9dc';l.fill(rect(-58,-104,116,104));l.fillStyle='#6e4a38';l.fill(rect(-52,-98,104,98));l.fillStyle='#efe9dc';l.fill(rect(-2,-98,4,98));l.fill(rect(-17,-160,34,30));l.fillStyle='#34474f';l.fill(rect(-13,-156,26,22))},{r:5,d:.4,l:.35});for(const s of[-1,1])vol(g,l=>{l.fillStyle=v?'#eef3f8':'#4c4a4a';l.fill(poly([[0,-216],[s*138,-118],[s*138,-106],[0,-200]]))},{r:2,d:.4,l:.4})});
    lag(190,110,95,g=>{for(const[x,b,h]of[[-30,52,60],[30,44,44]])vol(g,l=>{const p=sm([[x-b,4],[x-b*.8,-h*.6],[x-b*.1,-h],[x+b*.7,-h*.7],[x+b,4]]);l.fillStyle='#8d8c88';l.fill(p);atop(l,()=>korn(l,p,.25,.6))},{r:9,d:.6,l:.4})});if(syd){lag(520,520,250,g=>palme(g,-30,0,400,.14,0,14));lag(480,460,260,g=>palme(g,20,0,350,-.18,0,13));lag(230,150,115,g=>busk(g,0,0,84,84,4))}}
  V.kø.push(()=>{seed=77;const G=Å.gress;V.tust=[0,1,2].map(()=>sprite(130,56,k*1.2,65,50,g=>{for(let i=0;i<(v?26:90);i++){const x=rr(-46,46),m=rr(14,40)*(1-abs(x)/70);g.strokeStyle=rgb(mix(mix(G[0],G[1],rnd()),G[2],rnd()*.7),.9);g.lineWidth=rr(.8,1.9);g.beginPath();g.moveTo(x,rr(-2,2));g.quadraticCurveTo(x+rr(-3,3),-m*.6,x+rr(-12,12),-m);g.stroke()}}))});
  V.kø.push(()=>{seed=91;const c=mk(512,512),g=c.getContext('2d');g.fillStyle='#77756f';g.fillRect(0,0,512,512);for(let i=0;i<120;i++){const x=rr(0,512),y=rr(0,512),r=rr(20,70),f=rgb(['#8f8d86','#5d5b58','#6b6a62','#9b978c','#5f6a55'][i%5],.42),p=[...Array(6)].map((_,j)=>[cos(j*1.047)*r*rr(.6,1.2),sin(j*1.047)*r*rr(.4,.8)]);for(const a of[-512,0,512])for(const b of[-512,0,512]){if(x+a<-90||x+a>602||y+b<-90||y+b>602)continue;g.save();g.translate(x+a,y+b);g.fillStyle=f;g.fill(poly(p));g.strokeStyle='rgba(30,28,30,.28)';g.lineWidth=1.6;g.stroke(poly(p.slice(0,4),false));g.restore()}}V.fjell=c})}
const lys1=(c,f)=>{const u=mk(c.width,c.height),q=u.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='multiply';q.fillStyle=rgb(f);q.fillRect(0,0,u.width,u.height);q.globalCompositeOperation='destination-in';q.drawImage(c,0,0);if(c.sett){const W=c.width,H=c.height;return{W,H,ox:c.ox,oy:c.oy,u}}return u};
function tegnVei(E){while(VEI.kø.length)VEI.kø.shift()();const R=REISE,T=VEI,Å=T.Å,B=bilmål(),z=B.z*dpr,by=KAI(T.sted),am=E.amb,Af=c=>hex(c).map((v,i)=>v*am[i]/255),Ac=(c,a)=>rgb(Af(c),a),nr=am.map(v=>v>>3).join();
  if(!R.kropp)lagBilbilde();if(T.nr!==nr){T.nr=nr;const k=T.tre[0].width/(T.sted==='skog'?270.4:by?180:150);T.lyst=T.tre.map(c=>lys1(c,am));T.tustl=T.tust.map(c=>lys1(c,am));T.fjl=lys1(T.fjell,am);T.k=k}
  const xl=-B.x/B.z,xr=(w-B.x)/B.z,yb=(h-B.y)/B.z,hor=B.y-125*B.z,km=R.km,W=xr-xl,syd=T.sted==='sydhav',strand=HAV(T.sted);
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';himmel(g,w,h,E,hor);g.setTransform(z,0,0,z,B.x*dpr,B.y*dpr);g.lineCap=g.lineJoin='round';
  const sett1=(L1,x,y,s,flip)=>{g.save();g.translate(x,y);g.scale(flip?-s:s,s);g.drawImage(L1.u,-L1.ox,-L1.oy,L1.W/L1.kx,L1.H/L1.kx);g.restore()};
  for(const l of T.lyst)l.kx=T.k;for(const l of T.tustl)l.kx=l.W/130;
  const rad=(par,gap,n,f)=>{const o=km*par;for(let i=floor((o+xl)/gap)-2;i<(o+xr)/gap+1;i++)f(i*gap+hash(i,n)*gap*.7-o,i,q=>hash(i,n+q))};
  // Fjell langt ute, og åser nærmere
  for(const[par,H,f,k,n]of[[.02,330,T.v?'#9fb2c2':syd?'#4a8a6a':'#5d7680',.62,1],[.05,190,T.v?'#8398a8':syd?'#3f8a55':strand?'#5a7672':'#3f6250',.36,2]]){g.fillStyle=rgb(mix(Af(f),E.bunn,k));g.beginPath();g.moveTo(xl,-120);for(let x=xl;x<=xr+12;x+=12){const X=(x+km*par)*.0042*n;g.lineTo(x,-124-H*(.42+.3*sin(X)+.18*sin(X*2.3+n)+.07*sin(X*6.1)+.025*sin(X*17)))}g.lineTo(xr+12,-120);g.fill()}
  // Vann eller skogkant bak veien
  if(strand){const r=g.createLinearGradient(0,-125,0,-74);r.addColorStop(0,rgb(mix(E.bunn,Af(syd?'#1f8fb8':'#3f7f92'),syd?.75:.45)));r.addColorStop(1,Ac(syd?'#6fdcd2':'#3f93a0'));g.fillStyle=r;g.fillRect(xl,-125.5,W,56);for(let i=0;i<50;i++){const y=-122+46*hash(i,5),x=xl+((hash(i,6)*W-km*(.1+(y+125)*.004))%W+W)%W;g.fillStyle=rgb(mix(E.bunn,'#ffffff',.5),.25+.35*abs(sin(t*1.7+i)));g.fillRect(x,y,14+(y+125)*.6,.8)}
    g.fillStyle='#fff';const sx=xr*.8-(km*.04)%(W*1.2);g.fillStyle=Ac('#f4efe2');g.fill(poly([[sx,-118],[sx,-168],[sx+30,-118]]));g.fillStyle=Ac('#c8402f');g.fill(poly([[sx-4,-118],[sx-4,-160],[sx-24,-118]]));g.fillStyle=Ac('#2a3a46');g.fill(poly([[sx-28,-115],[sx+36,-115],[sx+26,-107],[sx-20,-107]]));
    const s=sandF(T.sted,T.år);g.fillStyle=Ac(s[0]);g.beginPath();g.moveTo(xl,-60);for(let x=xl;x<=xr+20;x+=20)g.lineTo(x,-80+5*sin((x+km*.8)*.006)+3*sin((x+km*.8)*.017));g.lineTo(xr+20,-60);g.fill();
    if(syd){rad(.8,210,14,(x,i,h)=>sett1(T.lyst[6],x,-70,.8+h(3)*.5,h(4)<.5));rad(.8,330,15,(x,i,h)=>sett1(T.lyst[h(1)<.5?4:5],x,-68,.85+h(3)*.35))}
    rad(.8,1500,7,(x,i,h)=>sett1(T.lyst[2],x,-72,.95));rad(.8,460,8,(x,i,h)=>sett1(T.lyst[h(1)<.3?3:h(1)<.65?0:1],x,-66-h(2)*6,.7+h(3)*.5,h(4)<.5))}
  else if(by){g.fillStyle=Ac(T.v?'#d5dce4':'#8f8b84');g.fillRect(xl,-126,W,70);
    // Husrekkene: de bakerste små og disige, de nærmeste tett i tett langs fortauet
    const rekke=(par,y,z,n,a)=>{const S=T.hb.length,tot=T.hb.reduce((p,q)=>p+q,0)*z,o=km*par;for(let r=floor((o+xl)/tot)-1;r*tot-o<xr;r++){let x=r*tot-o;for(let i=0;i<S;i++){const j=(i*n)%S,b=T.hb[j]*z;if(x+b>xl-20&&x<xr+20){sett1(T.lyst[j],x,y,z);if(a&&E.lampe>.05)for(const[u,v,c,d,st]of T.ruter[j]||[]){const q=hash(u*3+v,r*7+i);if(!st&&q>.55)continue;g.fillStyle=rgb(q<.2?'#ffb765':'#ffd48c',E.lampe*.7);g.fillRect(x+u*z,y+v*z,c*z,d*z)}}x+=b}}};
    rekke(.3,-112,.5,5,0);g.fillStyle=rgb(E.bunn,.38);g.fillRect(xl,-420,W,310);rekke(.72,-78,.94,1,1);if(T.trikk){const c=T.trikk;if(T.tnr!==nr){T.tnr=nr;T.tl=lys1(c,am)}const x=xr+500-((km*.55)%(W+3400));if(x>xl-740&&x<xr){g.save();g.translate(x,-72);g.scale(1.05,1.05);g.drawImage(T.tl.u,-10,-222,720,230);if(E.lampe>.05)for(const q of c.ruter){g.fillStyle=rgb('#ffdf9c',E.lampe*.8);g.fillRect(...q)}g.restore()}}if(T.sykler)for(let i=0;i<7;i++){const S=T.sykler[(i*3)%4],q=W+900,x=xr+300-((km*.6+i*q/7+i%2*50)%q);if(x>xl-140&&x<xr+140)tegnSyklist(g,S,x,-60,1,1,Af,lystSprite(S,E).u,t*(9+i%3))}rad(.86,640,14,(x,i,h)=>sett1(T.lyst[6],x,-70,.72+h(3)*.12,h(4)<.5));for(let i=floor((km+xl)/800)-1;i*800-km<xr+60;i++){const X=i*800+260-km;sett1(T.lyst[7],X,-64,1);if(E.lampe>.05){g.globalCompositeOperation='lighter';g.globalAlpha=E.lampe;g.drawImage(GLØD.varm,X-120,-478,240,240);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}}
  else{g.fillStyle=Ac(T.v?'#dfe7f0':mix(Å.gress[0],Å.gress[1],.5));g.fillRect(xl,-126,W,70);rad(.3,105,11,(x,i,h)=>{g.globalAlpha=.94;sett1(T.lyst[floor(h(1)*3)],x,-116+h(2)*5,.42+h(3)*.18,h(4)<.5);g.globalAlpha=1});const r=g.createLinearGradient(0,-240,0,-100);r.addColorStop(0,rgb(E.bunn,0));r.addColorStop(1,rgb(E.bunn,.34));g.fillStyle=r;g.fillRect(xl,-240,W,140);
    rad(.62,330,12,(x,i,h)=>sett1(T.lyst[floor(h(1)*4)],x,-96+h(2)*8,.7+h(3)*.2,h(4)<.5));rad(.86,760,13,(x,i,h)=>sett1(T.lyst[floor(h(1)*4)],x,-78,.95+h(3)*.2,h(4)<.5))}
  // Veien: gul stripe i midten og hvit kant
  const gr=T.v?'#e6edf5':by?'#a19b91':strand?mix(sandF(T.sted,T.år)[0],Å.gress[1],syd?.12:.35):mix(Å.gress[0],Å.gress[1],.7);g.fillStyle=Ac(gr);g.fillRect(xl,-68,W,yb+70);{const r=g.createLinearGradient(0,40,0,yb);r.addColorStop(0,'rgba(12,22,14,0)');r.addColorStop(1,'rgba(12,22,14,.3)');g.fillStyle=r;g.fillRect(xl,40,W,yb)}g.fillStyle=Ac(T.v?'#8f979f':'#8a8378');g.fillRect(xl,-62,W,112);g.fillStyle=Ac(T.v?'#6b7178':'#565658');g.fillRect(xl,-58,W,102);
  if(T.v){g.fillStyle=Ac('#c9d2db','.6');for(const y of[-36,18])g.fillRect(xl,y,W,9)}
  g.fillStyle=Ac('#e9e7df');g.fillRect(xl,-54,W,1.8);g.fillRect(xl,37,W,2.6);g.fillStyle=Ac('#e2b53a');for(let x=-((km)%600)-600*Math.ceil(-xl/600+1);x<xr;x+=600)g.fillRect(x,-24,300,2.6);
  for(let i=0;i<46;i++){const y=-52+92*hash(i,20),x=xl+((hash(i,21)*W-km)%W+W)%W;g.fillStyle='rgba(20,20,24,.16)';g.fillRect(x,y,40+50*hash(i,22),1)}
  // Skilt på den andre siden. De kaster lyset tilbake når det er mørkt
  const Sk=c=>rgb(mix(Af(c),c,E.lampe*.6));
  const skilt=(X,f)=>{const x=X-km;if(x>xl-400&&x<xr+100){g.save();g.translate(x,-66);f();g.restore()}},stolpe=x=>{g.fillStyle=Sk('#8d9499');g.fillRect(x-3,-210,6,212)},navn=O.steder[SET.plass];
  if(R.fase==='vei')skilt(5600,()=>{g.font='700 44px system-ui,sans-serif';const b=g.measureText(navn+'  ➔').width+48;stolpe(30);stolpe(b-30);g.fillStyle=Sk('#1a1a1a');g.beginPath();g.roundRect(0,-290,b,92,10);g.fill();g.fillStyle=Sk('#f2c53d');g.beginPath();g.roundRect(4,-286,b-8,84,8);g.fill();g.fillStyle=Sk('#1a1a1a');g.textAlign='left';g.fillText(navn+'  ➔',24,-228)});
  else skilt(7000,()=>{stolpe(50);g.fillStyle=Sk('#f4f4f0');g.beginPath();g.roundRect(0,-290,100,100,12);g.fill();g.fillStyle=Sk('#1f5fa8');g.beginPath();g.roundRect(4,-286,92,92,9);g.fill();g.fillStyle=Sk('#f4f4f0');g.fill(poly([[50,-272],[84,-212],[16,-212]]));g.fillStyle=Sk('#1f5fa8');g.fill(poly([[50,-246],[64,-212],[36,-212]]))});
  rad(1,900,30,(x,i)=>{const X=i*900-km;g.fillStyle=Sk('#eceae2');g.fillRect(X,-92,7,30);g.fillStyle=Sk('#26262a');g.fillRect(X,-86,7,7)});
  // Bobilen kjører inn i bildet og ut av det
  const kjør=R.fase==='vei'?-(1-kl(0,2.6,R.u))*(B.x/B.z+(KJ.start||0)+KJ.lengde+215):kl(8.2,10.4,R.u)*(xr+250);bilNå(E,am);g.drawImage(L.bilS,KJ.boks[0]+kjør,...KJ.boks.slice(1));g.drawImage(R.l,KJ.boks[0]+kjør,KJ.boks[1]+hump(),KJ.boks[2],KJ.boks[3]);frontlys(g,E,kjør,0);
  // Kanten nærmest oss
  rad(1,900,31,(x,i)=>{const X=i*900+420-km;g.fillStyle=Ac('#eceae2');g.fillRect(X,14,9,40);g.fillStyle=Ac('#26262a');g.fillRect(X,22,9,9)});
  for(const[y,gap,n]of[[60,70,40],[84,75,41],[112,85,42],[146,95,43],[190,115,44],[245,135,45],[315,165,46],[405,200,47],[520,250,48]])if(y<yb+40)rad(1+(y-40)/420,gap,n,(x,i,h)=>{if(T.v&&h(1)<.6||by)return;const f=1+y/170;strand&&h(2)<.55?sett1(T.lyst[h(3)<.5?0:1],x,y+h(4)*y*.3,f*.8,h(5)<.5):sett1(T.tustl[floor(h(3)*3)],x,y+h(4)*y*.3,f,h(5)<.5)});
  // I byen er det fortau og en lav hekk nærmest oss
  if(by){g.strokeStyle='rgba(40,36,36,.28)';g.lineWidth=1.4;for(const y of[72,112,166,238,330,450])if(y<yb)g.stroke(poly([[xl,y],[xr,y]],false));for(let i=floor((km+xl)/120)-6;i*120-km<xr+700;i++){const x=i*120-km;g.beginPath();for(const y of[50,yb+10])g.lineTo(x-(km*.0+(y-50)*.0)+(x-(xl+xr)/2)*(y-50)/420,y);g.stroke()}
    rad(1.12,150,46,(x,i,h)=>sett1(T.tustl[floor(h(3)*3)],x,96+h(4)*8,1.25,h(5)<.5));rad(1.12,84,47,(x,i,h)=>sett1(T.tustl[floor(h(3)*3)],x,104,1.35,h(5)<.5))}
  // Fjellet med tunnelen: vei ender der, og fram begynner der
  const mur=(x,r)=>{g.save();g.translate(x,0);g.scale(r,1);const M=W+900,p=poly([[0,54],[0,-390],[70,-420],[210,-560],[330,-610],[520,-900],[760,-1050],[1000,-2600],[M,-2600],[M,54]]);const pt=g.createPattern(T.fjl,'repeat');pt.setTransform(new DOMMatrix().scale(1.15));g.fillStyle=pt;g.fill(p);const l=g.createLinearGradient(0,0,900,0);l.addColorStop(0,'rgba(10,12,20,.05)');l.addColorStop(1,'rgba(10,12,20,.62)');g.fillStyle=l;g.fill(p);
    g.strokeStyle=Ac(T.v?'#f2f6fb':strand?'#7f8a5a':'#4d6a35');g.lineWidth=20;g.stroke(poly([[60,-424],[210,-566],[330,-616],[520,-906],[760,-1056],[1000,-2600]],false));const b=g.createLinearGradient(-26,0,64,0);b.addColorStop(0,Ac('#c9c6be'));b.addColorStop(1,Ac('#8f8c86'));g.fillStyle=b;g.beginPath();g.roundRect(-26,-408,90,464,8);g.fill();g.fillStyle=Ac('#6f6c68');g.fillRect(-26,-376,90,5);g.restore()};
  if(R.ferge){const M=W+900;R.fase==='vei'?skipsside(g,Ac,E,FART*11.1-1100-km,1,M,yb+20):skipsside(g,Ac,E,FART*.35+xr-km,-1,M,yb+20)}else if(R.fase==='vei')mur(FART*11.1-1100-km,1);else mur(FART*.35+xr-km,-1);
  g.setTransform(dpr,0,0,dpr,0,0);sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';g.textAlign='center';for(const q of sier){const[x,y]=KJ.boble[q.a==='dyr'?'dyr':q.a===R.pass?'pass':'fører'];boble(q.tekst,B.x+(kjør+x)*B.z,B.y-y*B.z-18,min(1,(q.til-t)*3))};slør()}
function boble(s,X,y,a){const b=g.measureText(s).width/2+13,x=max(b+8,min(w-b-8,X));g.globalAlpha=a;g.fillStyle='rgba(255,253,246,.95)';g.beginPath();g.roundRect(x-b,y-24,b*2,32,16);g.moveTo(X-6,y+7);g.lineTo(X,y+15);g.lineTo(X+6,y+7);g.fill();g.fillStyle='#22302f';g.fillText(s,x,y-2);g.globalAlpha=1}
function slør(){if(!(REISE?.slør>0))return;g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=REISE.slør;g.fillStyle=påVei()&&(REISE.fase==='vei'&&REISE.u>5||REISE.fase==='fram'&&REISE.u<5)?REISE.ferge?rgb(LYS.bunn):'#15120f':'#20303a';g.fillRect(0,0,w,h);g.globalAlpha=1}

// ---- Tunnelen ----
function tunnelInn(){const R=REISE,B=bilmål(),e=$('tunnel'),px=(n,o)=>{for(const k in o)n.style[k]=typeof o[k]==='number'?o[k]+'px':o[k]};fase('tunnel');sier=[];const hjul=R.hjul;R.hjul=0;bilNå(LYS,[176,146,112]);R.hjul=hjul;
  const c=$('tbil'),q=c.getContext('2d');c.width=Math.ceil(KJ.boks[2]*B.z*dpr);c.height=Math.ceil(KJ.boks[3]*B.z*dpr);q.drawImage(R.l,0,0,c.width,c.height);px($('tvogn'),{left:B.x+KJ.boks[0]*B.z,top:B.y+KJ.boks[1]*B.z,width:KJ.boks[2]*B.z,height:KJ.boks[3]*B.z});
  document.querySelectorAll('#tunnel .hjul').forEach((n,i)=>{n.hidden=i>=KJ.hjul.length;if(n.hidden)return;const r=26,k=B.z*dpr;n.width=n.height=Math.ceil(r*2*k);const x=n.getContext('2d');x.setTransform(k,0,0,k,r*k,r*k);TING.felg.sett(x,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(40,24,10,.35)';x.fillRect(-r,-r,r*2,r*2);px(n,{left:(KJ.hjul[i]-KJ.boks[0]-r)*B.z,top:(-35-KJ.boks[1]-r)*B.z,width:r*2*B.z,height:r*2*B.z})});
  px($('tvei'),{top:B.y-58*B.z,height:112*B.z});px($('tlys'),{top:max(20,B.y-520*B.z)});px($('tkant'),{top:B.y+54*B.z});e.classList.remove('hav');if(R.ferge)visSjø();e.hidden=false;$('vent').hidden=true;R.start=performance.now();lagFram()}
async function lagFram(){const R=REISE;do await bygg();while(REISE===R&&L.sted!==SET.plass);if(REISE!==R)return;lagVei(L.sted,L.år);while(VEI?.kø.length){VEI.kø.shift()();await pause();if(REISE!==R)return}lagBilbilde();for(const a of alle())Object.assign(a,{borte:true,vei:[],akt:'reise'});
  await new Promise(r=>setTimeout(r,max(0,5200-(performance.now()-R.start))));if(REISE!==R)return;fase('fram');R.km=0;R.p=1;R.slør=1;R.ferdig=true;$('tunnel').hidden=true}
