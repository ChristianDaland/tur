// Ti historier til fra Danmarksturen: gardisten, de danske tallene, wienerbrødet, klossen, prinsessen på erten, fyrtøyet,
// markisen, GPS-en, dragen og selen. Historiene står i historier.js. Her er tingene, dyrene og stillingene som bare finnes i dem.
// Som i dansk.js husker HIST.m når hver ting skjedde, og alt annet regnes ut av tiden. Tegningene lages først når de trengs
const EVE={};let TÆR=null;
const eve=n=>{if(EVE.L!==L){for(const q in EVE)delete EVE[q];EVE.L=L}if(!EVE[n]){const[w1,h1,ox,oy,f]=EVETING[n],før=seed;seed=113+n.length*7;EVE[n]=sprite(w1,h1,min(7,s0*dpr*tett*1.7)*(EVETING[n][5]||1),ox,oy,f);seed=før}return EVE[n]};
// Der hånden er nå, i leiren
const håndpkt=(a,k='n')=>{const P=stilling(a),z=fs(a.y)*a.sk;return[a.x+P[k][0]*a.dir*z,a.y+P[k][1]*z,z]};
const gliPkt=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));

// ---- Tegningene: bredde, høyde, festepunkt og hvordan de males ----
const KLOSSFARGE={s:'#d5dadd',m:'#4b5157',r:'#3d4d50',g:'#f0c331',h:'#1f2327',R:'#c8321f',o:'#e8842a'},
  KLOSSBIL=['..ssssssssss..','..ssssssssssrr','..srrsssrrssrr','..srrsssrrsssss','..smmmmmmmmmmmsg','..ssssssssssssss','..mhhmmmmmmhhmm'],kloss1=(l,x,y,f)=>{l.fillStyle=f;l.fill(rect(x+.9,y-5.3,2.6,1.2,.4));l.fill(rect(x,y-4.4,4.7,4.5,.5));l.fillStyle='rgba(255,255,255,.28)';l.fillRect(x+.3,y-4.1,4,.8);l.fillStyle='rgba(10,8,20,.26)';l.fillRect(x+.3,y-.9,4.2,.9)};
const EVETING={
  is:[26,44,13,26,g=>{vol(g,l=>{l.fillStyle='#d79a4e';l.fill(poly([[-6,-2],[6,-2],[0,17]]));atop(l,()=>{for(let i=-20;i<20;i+=3){fold(l,[[i,-4],[i+12,18]],.5,'#7a4716',.6,.3);fold(l,[[i,-4],[i-12,18]],.5,'#7a4716',.6,.3)}})},{r:1.6,d:.4,l:.4});vol(g,l=>{l.fillStyle='#fdf6e6';l.fill(el(0,-4,8,3.6));l.fill(el(.4,-8.6,6.2,3.2));l.fill(el(-.2,-12.6,4.2,2.8));l.fill(sm([[-2.6,-13],[1,-20],[3,-14],[0,-12]]))},{r:2,d:.28,l:.5,dark:'#8a6a4a'});g.fillStyle='#5a2f1c';g.fill(rect(4,-20,2.6,13,.6))}],
  fot:[44,26,12,20,g=>{const f='#eab597';vol(g,l=>{l.fillStyle=f;l.fill(sm([[-5.6,0],[-6.2,-5],[-4,-15],[4.4,-15],[7,-8.6],[13,-5.6],[16,-3],[16,0],[5,.4]]));for(let i=0;i<5;i++)l.fill(el(15.6+i*.9-(i>3?.4:0),-5.4+i*1.25,2.8-i*.24,1.5-i*.1,.2))},{r:2,d:.35,l:.4});g.strokeStyle='rgba(120,60,40,.55)';g.lineWidth=.5;for(let i=0;i<4;i++)g.stroke(poly([[14.4+i*.7,-4.7+i*1.25],[17+i*.6,-4.5+i*1.2]],false))}],
  // Wienerbrødet og fatet det ligger på
  wiener:[44,30,22,20,g=>{vol(g,l=>{l.fillStyle='#c98338';l.fill(sm([[-15,-1],[-16,-7],[-8,-12],[2,-13],[12,-10],[16,-5],[13,0],[0,1.4]]));atop(l,()=>{for(const[x,y,a,b]of[[0,-5.6,12,4.6],[0,-6,8,3],[0,-6.4,4,1.6]]){l.strokeStyle='#8a4b18';l.lineWidth=.8;l.stroke(el(x,y,a,b))}})},{r:2.2,d:.42,l:.45});vol(g,l=>{l.fillStyle='#f7cf4c';l.fill(el(0,-7.4,4.6,2.1))},{r:1,d:.3,l:.6});g.strokeStyle='rgba(255,252,244,.95)';g.lineWidth=1.3;g.stroke(ln([[-13,-4],[-8,-9],[-4,-3.4],[1,-10.6],[5,-4],[9,-9],[13,-4]]))}],
  fat:[56,16,28,10,g=>{vol(g,l=>{l.fillStyle='#f3f4f1';l.fill(el(0,-2,23,4.4));},{r:1.6,d:.35,l:.5});g.strokeStyle='#3f6fa8';g.lineWidth=1;g.stroke(el(0,-2.3,20.6,3.5));g.fillStyle='rgba(120,140,160,.25)';g.fill(el(0,-2,14,2.2))}],
  // Den lille bobilen av klosser, med og uten den siste
  klossrød:[16,14,5,9,g=>vol(g,l=>kloss1(l,-2.4,2,KLOSSFARGE.R),{r:.8,d:.35,l:.4}),1.4],
  // Madrassen som ligger, sett fra siden
  madrass:[130,26,65,22,g=>{vol(g,l=>{l.fillStyle='#e9edf3';l.fill(rect(-56,-17,112,17,6));atop(l,()=>{for(let x=-52;x<58;x+=8)fold(l,[[x,-18],[x,1]],1.6,'#6f8fb8',.6,.5);for(const y of[-14.6,-2.2])fold(l,[[-58,y],[58,y]],.8,'#45658c',.8,.4)})},{r:3.4,d:.4,l:.4});g.fillStyle='#5d7ba0';for(let x=-42;x<50;x+=21)g.fill(el(x,-16.2,1.5,.7))}],
  ball:[20,20,10,10,g=>vol(g,l=>{l.fillStyle='#c8402f';l.fill(el(0,0,7.4,7.4));atop(l,()=>{l.strokeStyle='#fff3e0';l.lineWidth=1.6;l.stroke(el(-7,0,7,8));l.stroke(el(8,0,7,8))})},{r:2.4,d:.45,l:.5})],
  fyrtøy:[22,16,11,9,g=>{vol(g,l=>{l.strokeStyle='#8d9499';l.lineWidth=2.4;l.stroke(ln([[-5,3],[-8,0],[-5,-4],[3,-5],[6,-2]]))},{r:1,d:.5,l:.6});vol(g,l=>{l.fillStyle='#4d4a50';l.fill(sm([[-3,1],[4,-1],[8,2],[5,6],[-2,5]]))},{r:1.4,d:.4,l:.5})}],
  kost:[34,160,17,26,g=>{vol(g,l=>{l.fillStyle='#b98a56';l.fill(rect(-1.5,-12,3,138,1.4))},{r:1,d:.4,l:.4});vol(g,l=>{l.fillStyle='#8a5c38';l.fill(rect(-12,-16,24,6,2))},{r:1.4,d:.4,l:.4});g.lineCap='round';for(let i=0;i<70;i++){const x=rr(-11,11);g.strokeStyle=rgb(['#c8402f','#a32c20','#e0604c'][i%3]);g.lineWidth=1;g.beginPath();g.moveTo(x,-16);g.lineTo(x*1.14+rr(-1,1),-24+rr(-1,1));g.stroke()}}],
  // Duken som henger tung mellom stengene. Den strekkes i høyden etter hvor mye som er igjen
  pose:[190,60,95,6,g=>{const P=sm([[-88,-3],[-60,10],[-28,34],[0,42],[28,34],[60,10],[88,-3],[50,-4],[0,-4],[-50,-4]]);vol(g,l=>{l.fillStyle='#ece7db';l.fill(P);atop(l,()=>{l.fillStyle='#747c83';for(let i=-13;i<14;i+=2){l.beginPath();l.moveTo(i*7-3.5,-8);l.quadraticCurveTo(i*6,20,i*5.2-2.6,48);l.lineTo(i*5.2+2.6,48);l.quadraticCurveTo(i*6+5,20,i*7+3.5,-8);l.fill()}blob(l,el(0,40,40,10),'#1c2c3c',.5,6)})},{r:6,d:.5,l:.3})}],
  snøhaug:[90,30,45,24,g=>vol(g,l=>{l.fillStyle='#f4f8fd';l.fill(sm([[-38,1],[-28,-8],[-10,-15],[8,-17],[26,-9],[39,1],[0,4]]))},{r:3,d:.28,l:.5,dark:'#5a74a0'})],
  snølue:[40,24,20,18,g=>vol(g,l=>{l.fillStyle='#f6f9fd';l.fill(sm([[-13,2],[-14,-5],[-7,-12],[3,-13],[12,-7],[13,2],[6,0],[0,2],[-7,0]]))},{r:2.4,d:.28,l:.5,dark:'#5a74a0'})],
  // Dragen: en rute med glad dragemunn
  drage:[150,180,75,90,g=>{const D1=[[0,-82],[58,-18],[0,80],[-58,-18]];vol(g,l=>{l.fillStyle='#d23a2c';l.fill(poly(D1));atop(l,()=>{l.fillStyle='#f0c331';l.fill(poly([[0,-82],[58,-18],[0,-18]]));l.fillStyle='#2f7f8f';l.fill(poly([[-58,-18],[0,-18],[0,80]]));l.fillStyle='#e8842a';l.fill(poly([[58,-18],[0,-18],[0,80]]))})},{r:4,d:.25,l:.4});g.strokeStyle='#5a3c22';g.lineWidth=2;g.stroke(poly([[0,-82],[0,80]],false));g.stroke(poly([[-58,-18],[58,-18]],false));
    for(const x of[-19,19]){g.fillStyle='#fffdf6';g.fill(el(x,-20,11,13));g.fillStyle='#16181a';g.fill(el(x+2,-17,5,6.4));g.fillStyle='#fff';g.fill(el(x,-20,1.8,2))}g.fillStyle='#5a1820';g.fill(sm([[-26,8],[0,14],[26,8],[14,26],[0,31],[-14,26]]));g.fillStyle='#fffdf6';for(const x of[-15,-5,5,15])g.fill(poly([[x-4.4,10.6],[x+4.4,10.6],[x,19]]))}],
  fisk:[44,22,12,10,g=>{vol(g,l=>{l.fillStyle='#8fa9bd';l.fill(sm([[-8,0],[0,-6],[14,-6.4],[24,-1],[14,5],[0,5]]));l.fill(poly([[21,-1],[30,-7],[28.6,-1],[30,6]]));atop(l,()=>{blob(l,el(8,-5,14,3),'#35516b',.9,1.4);blob(l,el(8,5,14,2.6),'#f4f7f8',.9,1.2)})},{r:2,d:.4,l:.5});g.fillStyle='#14181c';g.fill(el(-3.4,-1.4,1.3,1.3))}],
  // Selen ligger på magen med hodet høyt. Den lille er hvit og lodden
  sel:[170,90,80,80,g=>malSel(g,'#77808a','#3f4750'),1],sel2:[170,90,80,80,g=>malSel(g,'#8d8378','#54493f'),1],selunge:[170,90,80,80,g=>malSel(g,'#eef0ee','#c3c9cc',true),.7]};
function malSel(g,f,m,unge){const Q=vol(g,l=>{l.fillStyle=rgb(tone(f,.8));l.fill(sm([[-58,-10],[-72,-20],[-78,-16],[-70,-8],[-78,-2],[-70,1],[-56,-5]]));l.fillStyle=f;l.fill(sm([[-62,-8],[-40,-22],[-8,-33],[16,-36],[28,-46],[34,-58],[46,-64],[59,-58],[63,-48],[56,-41],[50,-34],[46,-18],[38,-4],[12,0],[-30,0],[-54,-3]]));
    atop(l,()=>{blob(l,sm([[46,-40],[48,-18],[36,-2],[0,2],[-40,0],[-10,-9],[24,-14]]),'#f2ece0',unge?.5:.55,5);if(!unge)for(let i=0;i<46;i++){l.fillStyle=rgb(m,.55);l.fill(el(rr(-55,34),rr(-34,-8),rr(1,3.4),rr(.8,2)))}})},{r:7,d:.45,l:.4});if(unge)pels(Q,[-80,-66,64,2],5000,3,.5,()=>pi*.8,{ut:1,a:.5});
  vol(g,l=>{l.fillStyle=rgb(tone(f,.78));l.fill(sm([[20,-14],[30,-12],[32,0],[24,3],[6,3],[12,-4]]))},{r:2.4,d:.4,l:.4});g.fillStyle='#14100e';g.fill(el(51,-53,unge?4:3.3,unge?4.2:3.6));g.fillStyle='#fff';g.fill(el(50,-54.4,1.1,1.1));g.fillStyle='#22201f';g.fill(el(62,-51,2.6,2));g.strokeStyle='#2c2826';g.lineWidth=.9;g.stroke(ln([[61,-48.6],[58,-45.6],[53,-45.8]]));g.strokeStyle='rgba(250,248,240,.8)';g.lineWidth=.45;for(let i=0;i<4;i++)g.stroke(ln([[58,-48+i*.8],[63,-46+i*1.6],[68,-45+i*2.6]]))}

// ---- Gardisten ----
// Mørkeblå jakke, hvite bånd i kryss over brystet og lyseblå bukse. Luen er den samme slaget som vakten i London har
FØLGE.gardist=[{kjønn:'mann',alder:'ung',frisyre:'kort',hår:HÅRF[3],hud:HUDER[0],øyne:ØYNE[0],skjegg:'ingen',bygning:'vanlig',høyde:'høy',klær:'fleece',jakke:TØYF[1],bukse:BUKSEF[1],sko:SKOF[3],plagg:'ingen',skjerf:'ingen'},{jakke:'#1d2746',genser:'#121a33',bukse:'#7fa3cf',sko:'#17181c'},D1=>{for(const[n,bånd]of[['kroppF',[[-19,-58,15,-9],[19,-58,-15,-9]]],['kroppS',[[-9,-56,11,-9],[9,-54,-9,-10]]]]){const C=D1[n],q=C.getContext('2d');q.save();q.setTransform(C.k,0,0,C.k,C.ox*C.k,C.oy*C.k);q.globalCompositeOperation='source-atop';q.lineWidth=5;q.strokeStyle='#f3f0e6';for(const[a,b,e,d]of bånd)q.stroke(poly([[a,b],[e,d]],false));q.fillStyle='#d9b45a';q.fill(rect(-3.2,-36,6.4,6.4,1));q.restore()}
  D1.skinn=bjørneskinn(D1.kroppF.k);D1.rem=hakerem(D1.kroppF.k);D1.tom=sprite(2,2,1,1,1,()=>{});D1.hatt=D1.skinn;D1.hake=D1.rem;
  // Dyret, sovende og våkent, slik det ligger og sitter der luen skulle vært
  for(const[n,s1]of[['dyresøvn','ligge'],['dyrevåken','sitte']])D1[n]=sprite(190,150,min(3,D1.kroppF.k),95,140,g=>{g.translate(0,4);tegnDyr(g,HUND,dyrStill(HUND,s1,n==='dyresøvn'?0:1))})}];
// Veien hendene går mellom hodet (0) og bakken (1), og hva han holder akkurat nå
const hattevei=k=>k<.45?gliPkt([15,-182],[40,-118],k/.45):gliPkt([40,-118],[42,-16],(k-.45)/.55);
function hattegrep(){const ned=(u,T)=>kl(0,T,u),a=sid('av'),b=sid('ta'),e=sid('nedmed'),f=sid('på');
  if(f>=0)return f<.7?{k:ned(f,.7)}:{k:1-ned(f-.7,.9),ting:f<1.5&&'skinn'};
  if(e>=0)return e<1?{k:ned(e,1),ting:'dyrevåken'}:{k:1-ned(e-1,.6),hvil:1};
  if(b>=0)return b<.7?{k:ned(b,.7)}:{k:1-ned(b-.7,.9),ting:b<1.5&&'dyresøvn'};
  return a<1.1?{k:ned(a,1.1),ting:'skinn'}:{k:1-ned(a-1.1,.6),hvil:1}}
function gardhode(){const D1=PERS.kunde;if(!D1?.skinn)return;const f=sid('på'),e=sid('nedmed'),b=sid('ta'),a=sid('av'),H=!spilles('gardisten')||a<0||f>=1.5?'skinn':e>=0?'':b>=1.5?sid('våkner')>=0?'dyrevåken':'dyresøvn':'';if(D1.på===H)return;D1.på=H;D1.hatt=H?D1[H]:null;D1.hake=H==='skinn'?D1.rem:D1.tom;if(D1.vinkler)D1.vinkler={}}
// Luen på bakken, og det han har i hendene
const LUE=()=>{const m=HI();return m.lue};
function gardting(l){const k=HI().r.k,G=sid('av')>=0?hattegrep():null,nede=sid('av')>=1.1&&!(sid('på')>=.7);if(nede&&LUE())l.push([LUE()[1],()=>{const[x,y,z]=LUE();PERS.kunde?.skinn?.sett(ag,x,y,z);skygger.push([{x,y,dir:1},-16,-5,34,9])}]);
  if(G?.ting&&PERS.kunde)l.push([k.y+.4,()=>{const z=fs(k.y)*k.sk,[x,y]=hattevei(G.k),q=kl(0,.45,G.k);PERS.kunde[G.ting].sett(ag,k.x+(x+lerp(-14,2,q))*k.dir*z,k.y+(y+lerp(10,16,q))*z,z,k.dir<0)}])}
// Går til dyret eller luen, så langt unna at hendene når ned
const nårNed=(a,X,Y,dir)=>{a.vei=rute(a,X-dir*42*fs(Y)*a.sk,Y);a.sluttdir=dir;a.ut=false};

// ---- Danske tall ----
// Han teller på fingrene, og så på tærne. Da står skoene ved siden av ham
function tærne(){const på=spilles('tall')&&sid('sko')>=.7,a=HI()?.r.a,D1=a&&PERS[a.n];if(på&&!TÆR&&D1)TÆR={D1,sko:D1.skoS};if(!TÆR)return;if(på&&TÆR.D1===D1)D1.skoS=eve('fot');else{TÆR.D1.skoS=TÆR.sko;TÆR=null}}
function tellinger(q,px,py,S){const a=HI().r.a,f=sid('fingre'),e=sid('sko'),s1=sid('gir');if(f<0||s1>=0)return;const n=e>=.9?10+floor((e-.9)/.34):floor(f/.3);if(n<1||n>20)return;const u=e>=.9?((e-.9)/.34)%1:(f/.3)%1,z=fs(a.y)*a.sk,x=px+(a.x+(e>=.9?-44:-30)*-a.dir*z)*S,y=py+(a.y-(e>=.9?66:150)*z)*S-u*9;q.save();q.font=`800 ${max(17,24*S)}px system-ui,sans-serif`;q.textAlign='center';q.lineJoin='round';q.lineWidth=5;q.strokeStyle='rgba(255,253,246,.95)';q.strokeText(n,x,y);q.fillStyle='#b5322b';q.fillText(n,x,y);q.restore()}

// ---- Wienerbrødet ----
// Hvem som deler, og når. Først rolig, og så fortere og fortere
const DELER=[[0,'a'],[0,'b'],[0,'a'],[.75,'b'],[1.4,'a'],[2,'b'],[2.5,'a']],delt=i=>i<2?sid('del'+i):sid('fort')-DELER[i][0];
function deling(hvem){let u=9;DELER.forEach(([,r],i)=>{const v=delt(i);if(r===hvem&&v>=0)u=v});return u}
function tegnWiener(q){const s1=sid('tarfat');if(s1>=0)return;const f=fs(47)*1.12,x=326,y=bordY()+2;eve('fat').sett(q,x,y,f);let n=0;DELER.forEach((_,i)=>{if(delt(i)>=.3)n++});const S=max(.07,.5**(n*.56));q.save();q.translate(x,y-3*f);if(n){q.beginPath();q.rect(n%2?0:-60,-60,60,70);q.clip()}eve('wiener').sett(q,0,0,f*S*1.15);q.restore();
  if(n>2)for(let i=0;i<n*2;i++){q.fillStyle='#c98338';q.fill(el(x+(hash(i,3)-.5)*34*f,y-(2+hash(i,4)*3)*f,.9,.7))}}

// ---- Klossen ----
const KLOSSER=KLOSSBIL.flatMap((r,j)=>[...r].map((c1,i)=>[i,6-j,c1])).filter(k=>k[2]!=='.').sort((a,b)=>a[1]-b[1]||a[0]-b[0]),MANGLER=KLOSSER.findIndex(k=>k[0]===9&&k[1]===2);
function tegnKlossbil(q){const u=sid('bygg');if(u<0)return;const f=fs(47)*1.42,x0=330-38*f,y0=bordY()+1.5,T=5.2/KLOSSER.length;KLOSSER.forEach(([i,j,c1],n)=>{const s1=n===MANGLER;if(s1&&sid('sist')<.55)return;const v=s1?9:u-n*T;if(v<0)return;q.save();q.translate(x0+i*4.8*f,y0-j*4.45*f-(1-min(1,v/.16))*26);q.scale(f,f);kloss1(q,0,0,s1?KLOSSFARGE.R:KLOSSFARGE[c1]);q.restore()});
  if(sid('sist')<.55&&u>5.2){const[i,j]=KLOSSER[MANGLER];q.strokeStyle=`rgba(200,50,30,${.55+.4*sin(t*6)})`;q.lineWidth=1.2;q.setLineDash([3,2]);q.stroke(rect(x0+i*4.8*f-.5,y0-(j*4.45+4.6)*f,4.9*f,4.7*f,1));q.setLineDash([])}}
const FOTKLOSS=[132,117];

// ---- Prinsessen på erten ----
// Madrassene flyger ut av døra, én etter én, og legger seg i en stabel som er høyere enn bilen
const STABEL=[146,103],MADRASSER=17,madrassnå=i=>{const u=(sid('kast')-i*.31)/.62,v=sid('innigjen');if(v>=0){const k=(v-(MADRASSER-1-i)*.11)/.5;return k<=0?1:k>=1?null:1-k}return u<0?null:min(1,u)};
function madrasskø(l){if(sid('kast')<0)return;const f=fs(STABEL[1]),[dx,dy]=ved(A.p0)[0];for(let i=0;i<MADRASSER;i++){const k=madrassnå(i);if(k==null)continue;const fly=k<1;l.push([STABEL[1]+i*.01+(fly?.3:0),()=>{const p=fly?kl(0,1,k)*.4+k*.6:1,top=STABEL[1]-i*16.4*f,x=lerp(dx,STABEL[0]+(hash(i,3)-.5)*13,p)+(fly?0:sin(t*1.5+i*.2)*i*i*.016),y=lerp(min(dy,10)-60,top,p)-sin(k*pi)*(70+i*9),s1=lerp(.35,1,kl(0,.45,k));eve('madrass');ag.save();ag.translate(x,y);ag.rotate(fly?sin(k*pi)*-.5:(hash(i,5)-.5)*.02);EVE.madrass.sett(ag,0,0,f*s1);ag.restore();if(!i&&!fly)skygger.push([{x:STABEL[0],y:STABEL[1],dir:1},-58,-7,120,15])}])}}

// ---- Fyrtøyet ----
// Tre hunder, hver større enn den forrige: øyne som tekopper, som møllehjul og så store som Rundetårn
const EVHUND=[{slag:'beagle',H:100,x:312,y:116,v:250,r:8.5},{slag:'rottweiler',H:170,x:176,y:110,v:290,r:15},{slag:'bichon',H:330,x:-62,y:102,v:330,r:38}];
function storhund(i){const n='hund'+i;if(EVE.L!==L)eve('fyrtøy');if(EVE[n])return EVE[n];const H1=EVHUND[i],før=seed,z=H1.H/(150*STIL[H1.slag==='beagle'?'bichon':H1.slag].cm);seed=200+i;const D1=lagDyr(H1.slag,min(2.4,s0*dpr*tett*H1.H/150*.8),.3,true);seed=før;return EVE[n]={D1,z:H1.H/(160*D1.cm)}}
function hundNå(i){const u=sid('hund'+(i+1));if(u<0)return null;const H1=EVHUND[i],x=min(H1.x,-540-H1.H*.4+u*H1.v),h1=sid('løpehjem')-(2-i)*.25;if(h1>0)return{x:H1.x-h1*(H1.v+90),dir:-1,går:1,c:h1*2.2,sitt:0};return{x,dir:1,går:x<H1.x,c:u*(i===2?1.3:1.7),sitt:kl(.15+i*.1,.55+i*.1,sid('sitt'))}}
const miks=(a,b,k)=>{const P={...a};for(const q in b)if(typeof b[q]==='number'&&typeof a[q]==='number')P[q]=lerp(a[q],b[q],k);else if(Array.isArray(b[q])&&Array.isArray(a[q]))P[q]=b[q].map((v,j)=>lerp(a[q][j]||0,v,k));return P};
function tegnStorhund(q,i){const N1=hundNå(i);if(!N1||N1.x<VX0-400)return;const H1=EVHUND[i],{D1,z}=storhund(i),f=fs(H1.y),P=N1.går?HUNDSTILL.gå(t,N1.c):miks(HUNDSTILL.stå(t),HUNDSTILL.sitte(t),N1.sitt);q.save();q.translate(N1.x,H1.y);q.scale(f*z*N1.dir,f*z);tegnDyr(q,D1,P);
  const M=munn(D1,P),c1=D1.cm,[mx,my,ex,ey]=H1.slag==='bichon'?[42,4,29,-17]:H1.slag==='beagle'?[42,8,22,-17]:[42,8,23.6,-19];q.translate(M[0],M[1]);q.rotate(M[2]);q.translate((ex-mx)*c1,(ey-my)*c1);q.rotate(-M[2]);q.scale(1/z,1/z);const r=H1.r;
  for(const[x,s1]of[[r*1.5,.8],[0,1]]){const R1=r*s1;q.save();q.translate(x,-r*.15);if(i===0){q.fillStyle='#f4f5f2';q.fill(el(0,0,R1*1.25,R1*1.25));q.strokeStyle='#3f6fa8';q.lineWidth=R1*.16;q.stroke(el(0,0,R1*1.08,R1*1.08));q.fillStyle='#8a5a34';q.fill(el(0,0,R1*.82,R1*.82))}
    else if(i===1){q.strokeStyle='#8a5c38';q.lineWidth=R1*.2;q.fillStyle='#f3e6c8';q.fill(el(0,0,R1*1.1,R1*1.1));q.stroke(el(0,0,R1*1.1,R1*1.1));q.lineWidth=R1*.1;for(let j=0;j<8;j++){const v=t*.9+j*pi/4;q.stroke(poly([[0,0],[cos(v)*R1*1.1,sin(v)*R1*1.1]],false));q.fillStyle='#6d4526';q.save();q.rotate(v);q.fillRect(R1*1.06,-R1*.12,R1*.26,R1*.24);q.restore()}}
    else{const G1=q.createRadialGradient(-R1*.3,-R1*.3,R1*.2,0,0,R1*1.2);G1.addColorStop(0,'#f6ead0');G1.addColorStop(1,'#c9b48c');q.fillStyle=G1;q.fill(el(0,0,R1*1.15,R1*1.15));q.strokeStyle='#8d7a56';q.lineWidth=R1*.05;q.stroke(el(0,0,R1*1.15,R1*1.15));q.stroke(el(0,0,R1*.62,R1*.62));q.fillStyle='#3a4650';for(let j=0;j<12;j++){q.save();q.rotate(j*pi/6);q.fill(rect(-R1*.06,-R1*1.03,R1*.12,R1*.28,R1*.06));q.restore()}}
    const p=R1*(i===0?.5:i===1?.46:.5),sx=R1*.14,sy=R1*.08;q.fillStyle='#14100e';q.fill(el(sx,sy,p,p));q.fillStyle='#fff';q.fill(el(sx-p*.36,sy-p*.4,p*.28,p*.28));if((t+i*1.3)%4.4<.13){q.fillStyle=['#b06a34','#5e3721','#e6dfd0'][i];q.fill(el(0,0,R1*1.2,R1*1.2))}q.restore()}
  q.restore();skygger.push([{x:N1.x,y:H1.y,dir:N1.dir},-H1.H*.42,-9,H1.H*.84,18])}
function gnister(q){const a=HI().r.a;let u=9;for(const n of['hund1','hund2','hund3'])if(sid(n)>=0)u=sid(n);if(u>.7)return;const[x,y]=håndpkt(a);for(let i=0;i<22;i++){const v=hash(i,3)*2*pi,d=(20+hash(i,5)*60)*u*1.5;q.fillStyle=rgb(i%3?'#ffd27a':'#fff6dc',(1-u/.7));q.fill(el(x+cos(v)*d,y+sin(v)*d*.8+70*u*u,1.8,1.8))}q.save();q.globalCompositeOperation='lighter';q.globalAlpha=(1-u/.7)*.9;q.drawImage(GLØD.gul,x-60,y-60,120,120);q.restore()}

// ---- Markisen ----
const POSEX=196,vått1=()=>snøvær()?'snø':'vann';
function poseNå(){const u=sid('vann');if(u>=0)return max(.0,1-kl(0,.8,u))*.9;const d=sid('dytt');return .55+.45*kl(0,2.6,sid('henger'))+sin(t*1.6)*.02-(d>=0?sin(min(1,d/1.2)*pi)*.2+(d>1.4?sin(t*17)*.03:0):0)}
function tegnPose(q){if(sid('henger')<0)return;const k=poseNå();if(k>.02){q.save();q.translate(POSEX,-240);q.scale(1,k*1.05);eve('pose').sett(q,0,0,1);q.restore()}
  // Den drypper litt før det går galt
  if(sid('vann')<0&&!snøvær())for(let i=0;i<2;i++){const v=(t*.55+i*.5)%1,y=-240+44*k+v*v*330;if(y<96){q.fillStyle='rgba(190,222,240,.9)';q.fill(el(POSEX+(i?9:-6),y,1.7,3))}}}
function tegnSkyll(q){const u=sid('vann');if(u<0)return;const a=HI().r.a,z=fs(a.y)*a.sk,hx=POSEX,hy=a.y-186*z,snø1=snøvær();
  // Dammen eller haugen rundt føttene
  const s1=kl(.25,1.1,u);if(snø1){q.save();q.globalAlpha*=s1;for(const[x,y,f]of[[-26,8,1.1],[30,9,1],[2,14,1.3]])eve('snøhaug').sett(q,hx+x,a.y+y,f*fs(a.y)*.72);q.restore()}
  if(u<1.25){const k=min(1,u/.34),slutt=kl(.5,1.25,u),f=snø1?'#f4f8fd':'#bfe0f0';q.save();q.globalAlpha*=(1-slutt)*(snø1?1:.8);q.fillStyle=f;const y0=lerp(-205,hy,kl(.45,1,u)),y1=lerp(-205,hy+6,k*k);q.fill(sm([[hx-26,y0],[hx,y0-10],[hx+26,y0],[hx+21,y1],[hx,y1+7],[hx-21,y1]]));if(k===1){q.globalAlpha*=.8;for(const d of[-1,1])q.fill(sm([[hx+d*6,hy-5],[hx+d*30,hy+4],[hx+d*(40+u*18),a.y-10],[hx+d*27,a.y-8],[hx+d*19,hy+24]]))}q.restore();
    if(k===1)for(let i=0;i<34;i++){const v=u-.34,x=hx+(hash(i,2)-.5)*(60+v*230),y=hy-sin(min(1,v*2)*pi)*(20+hash(i,7)*56)+v*v*(260+hash(i,4)*200);if(y>a.y+14)continue;q.fillStyle=snø1?'#ffffff':'rgba(214,238,248,.95)';q.fill(el(x,y,snø1?3.4:2.1,snø1?3:2.8))}}
  if(u<.4)return;const[X]=håndpkt(a),P=blend[a.n],H=P?.h||[0,-90];if(snø1){eve('snølue').sett(q,a.x+(H[0]+2)*a.dir*z,a.y+(H[1]-91)*z,z*1.02);for(const d of[-17,13])EVE.snølue.sett(q,a.x+d*z*a.dir,a.y-136*z,z*.62)}
  else for(let i=0;i<9;i++){const v=(t*(.8+hash(i,3)*.5)+hash(i,5))%1,x=a.x+(hash(i,6)-.5)*46*z,y=a.y-(150-hash(i,8)*90)*z+v*v*120;if(y<a.y){q.fillStyle='rgba(200,230,244,.9)';q.fill(el(x,y,1.4,2.5))}}}
const dam=()=>{const u=sid('vann'),s1=kl(.3,1.6,u);if(u<0)return;const y=HI().r.a.y+5;if(u>=.45){const k=kl(.45,.95,u);ag.save();ag.translate(POSEX+lerp(22,30,k),y+lerp(-70,6,k));ag.rotate(k*1.5);eve('kost').sett(ag,0,0,1.3);ag.restore()}if(snøvær())return;ag.save();ag.translate(POSEX,y);ag.scale(s1,s1*.2);ag.globalAlpha*=.5;ag.fillStyle='#5f8fa8';ag.fill(el(0,0,86,86));ag.globalAlpha*=.6;ag.fillStyle='#dff0f6';ag.fill(el(-16,-16,44,30));ag.restore()};

// ---- GPS-en ----
// Stemmen kommer fra ruta foran i bilen, og skjermen lyser når den snakker
A.gps={n:'gps',x:500,y:-34,sk:1,dir:1,still:'stå'};
const GPSORD=[['Snu når det er mulig.','Make a U-turn when possible.'],['Ta til venstre ved bordet.','Turn left at the table.'],['Beregner ny rute …','Recalculating …'],['Du er fremme.','You have arrived.']];
const gpssi=(i,sek)=>()=>{si2('gps',GPSORD[i][NB()],sek);HIST.gpsTil=t+sek};

// ---- Dragen ----
// Hvor den er, regnes ut fra den som holder snoren. Han blir dratt fram og tilbake, og dyret blir løftet
const DRAGX=[[0,0],[.9,150],[1.5,170],[2.5,-90],[3.1,-120],[4.1,120],[4.8,20],[5.4,0]],dragdrag=u=>{let i=DRAGX.findIndex(p=>p[0]>u);if(i<0)return 0;if(!i)return 0;const[a,b]=[DRAGX[i-1],DRAGX[i]];return lerp(a[1],b[1],kl(a[0],b[0],u))};
function dragehånd(){const d=sid('dyretar')>=.35;if(!d)return håndpkt(HI().r.a);const D1=A.dyr,f=fs(D1.y),P=blend.dyr||dyrStill(HUND,'stå',t),M=munn(HUND,P);return[D1.x+M[0]*D1.dir*f,D1.y-(D1.z||0)*f+M[1]*f,f]}
function dragenNå(){const s1=sid('slipp');if(s1<0)return null;const[hx,hy]=dragehånd(),H=HI(),k=kl(0,1.9,s1),v=sid('lander'),mx=(H.dragx??=hx+40)+0,y0=-415+sin(t*1.3)*16,x0=mx+sin(t*.9)*20,n=v<0?0:kl(0,2.6,v),G=[A.dyr.x+118*A.dyr.dir,A.dyr.y-14];
  const x=lerp(lerp(hx+26,x0,k),G[0],n),y=lerp(lerp(hy-30,y0,k),G[1],n);return{x,y,hx,hy,v:lerp(sin(t*1.7)*.14+(mx-hx)*.0012,1.35,n),n,s:lerp(.6,.92,max(k,n))*lerp(1,.62,n)}}
function tegnDragen(q){const d=dragenNå();if(!d)return;const{x,y,hx,hy,v,n}=d,f=d.s;if(n<.98){q.strokeStyle='rgba(250,250,245,.9)';q.lineWidth=1.3;q.beginPath();q.moveTo(hx,hy);q.quadraticCurveTo((hx+x)/2+sin(t*2)*6,(hy+y)/2+40*(1-n),x,y);q.stroke()}
  q.save();q.translate(x,y);q.rotate(v);eve('drage').sett(q,0,0,f);q.restore();
  // Halen med sløyfer
  const e=[[x+sin(v)*-78*f,y+cos(v)*78*f]];for(let i=1;i<8;i++){const[a,b]=e[i-1];e.push([a+sin(t*3.2-i*.8)*11*f*(1-n)+(n>.5?-20*f*n:0),b+22*f*(1-n)+(n>.5?sin(i)*3:0)])}q.strokeStyle='#f4efe2';q.lineWidth=1.6;q.stroke(ln(e));e.slice(1).forEach(([a,b],i)=>{q.fillStyle=['#f0c331','#d23a2c','#2f7f8f'][i%3];q.save();q.translate(a,b);q.rotate(sin(t*3-i)*.5);q.scale(f,f);q.fill(poly([[0,0],[-10,-5.6],[-10,5.6]]));q.fill(poly([[0,0],[10,-5.6],[10,5.6]]));q.restore()})}
function dragliv(dt){const H=HI();if(!H||H.n!=='dragen'||!HIST)return;const a=H.r.a,d=A.dyr,u=sid('drar'),e=sid('dyretar'),v=sid('lander');if(sid('slipp')<0)return;
  const mål=e>=.35?d.x+60:u>=0&&u<5.4?a.x+(dragdrag(u+.3)-dragdrag(u))*3.4+40*a.dir:a.x+90;H.dragx??=mål;H.dragx+=(mål-H.dragx)*min(1,dt*1.6);
  if(u>=0&&u<5.4&&!a.vei.length){H.ax??=a.x;const X=H.ax+dragdrag(u),f=(X-a.x)/max(dt,.001);a.x=X;if(abs(f)>30)a.dir=sign(f);H.fart=f}else{if(u>=5.4)a.dir=1;H.fart=0}
  if(e>=.35){H.dx??=d.x;const opp=v<0?kl(.5,3.4,e):1-kl(.3,2.6,v);d.zm=d.z=120*opp+sin(t*1.9)*7*opp;if(!d.vei.length)d.x=H.dx+sin(t*.8)*26*opp;}}
const dragstøv=q=>{const a=HI().r.a,v=HI().fart||0;if(abs(v)<60)return;for(let i=0;i<7;i++){const u=(t*1.9+i/7)%1,r=4+u*15;q.globalAlpha=(1-u)*.45;q.drawImage(GLØD.røyk,a.x+sign(v)*16-sign(v)*u*52-r,a.y-4-u*15-r,r*2,r*2)}q.globalAlpha=1};

// ---- Selen ----
// Den kommer opp over kaikanten og legger seg på teppet. Så kommer resten av familien
const SELER=[{n:'sel',x:150,y:93,z:1.16,når:'sel',vent:0},{n:'sel2',x:32,y:84,z:1.05,når:'familie',vent:0},{n:'sel',x:262,y:102,z:1.22,når:'familie',vent:1},{n:'selunge',x:-44,y:102,z:.6,når:'familie',vent:2.1},{n:'selunge',x:78,y:112,z:.56,når:'familie',vent:2.7}],SELKANT=[-176,-40];
function selNå(i){const S1=SELER[i],u=sid(S1.når)-S1.vent;if(u<0)return null;const[kx,ky]=SELKANT,L1=hypot(S1.x-kx,S1.y-ky),F=135+i*6,hj=sid('hjemigjen')-[.5,.2,.7,0,.35][i];
  const vei1=(s1,dir)=>{const k=min(1,s1/L1),e=kl(0,1,k)*.3+k*.7;return{x:lerp(kx,S1.x,e),y:lerp(ky,S1.y,e),dir,går:k<1&&k>0,opp:0}};
  if(hj>0){const r=L1-hj*(F+45);return r>0?vei1(r,-1):r>-70?{x:kx,y:ky,dir:-1,opp:-r/70}:null}
  return u<.8?{x:kx,y:ky,dir:1,opp:1-u/.8}:vei1((u-.8)*F,1)}
function tegnSel(q,i){const N1=selNå(i);if(!N1)return;const S1=SELER[i],z=fs(N1.y)*S1.z*.86,h1=N1.går?abs(sin(t*6.4+i)):0,ser=!N1.går&&!N1.opp&&i===0&&sid('lokk')>=0?sin(t*2)*.03:0;q.save();if(N1.opp){q.beginPath();q.rect(-900,-900,1800,900+N1.y+6);q.clip()}q.translate(N1.x,N1.y-h1*9*z+(N1.opp||0)*78*z);q.rotate(N1.dir*(N1.går?sin(t*6.4+i)*-.1:ser)+(N1.opp?-.5*N1.dir*(1-N1.opp):0));q.scale(1+h1*-.05,1+h1*.05+(N1.går?0:sin(t*1.8+i)*.008));eve(S1.n).sett(q,0,0,z,N1.dir<0);q.restore();
  if(N1.opp){q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=1.4;for(const r of[22,36])q.stroke(el(N1.x,N1.y+5,r,r*.22))}else skygger.push([{x:N1.x,y:N1.y,dir:N1.dir},-62*S1.z,-7,124*S1.z,15])}
function fiskfly(q){const u=sid('kastfisk');if(u<0||u>1.5)return;const a=HI().r.a,z=fs(a.y)*a.sk,k=u/1.1,x0=a.x+46*a.dir*z,y0=a.y-126*z;if(k<1){q.save();q.translate(lerp(x0,-205,k),lerp(y0,-66,k)-sin(k*pi)*130);q.rotate(-u*9);eve('fisk').sett(q,-8,0,1.3);q.restore()}else{const v=(u-1.1)/.4;q.strokeStyle=`rgba(255,255,255,${.8*(1-v)})`;q.lineWidth=1.6;q.stroke(el(-205,-66,8+v*26,2+v*6))}}

// Pærene i markisen skal ikke lyse gjennom det som står foran dem
const dekket=(x,y)=>{const n=HI()?.n;if(!HI()?.m)return false;if(n==='markisen')return sid('henger')>=0&&poseNå()>.1&&abs(x-POSEX)<84;if(n==='erten')return sid('kast')>4.4&&sid('innigjen')<.5&&abs(x-STABEL[0])<84;if(n!=='fyrtøyet')return false;const N1=hundNå(2);return!!N1&&x>N1.x-170&&x<N1.x+(N1.dir>0?205:-20)};

// ---- Rekkefølgen de tegnes i ----
function evekø(){const l=[],H=HI();if(!H||!L||!H.m)return l;const n=H.n,a=H.r.a;
  if(n==='gardisten')gardting(l);
  if(n==='tall'&&sid('sko')>=.7)l.push([a.y+6,()=>{const D1=TÆR?.sko;if(!D1)return;for(const d of[0,20])D1.sett(ag,a.x-(24-d*.6)*a.dir,a.y+5+d*.16,fs(a.y)*a.sk,a.dir<0)}]);
  if(n==='wienerbrødet'&&sid('fram')>=0)l.push([47.4,()=>tegnWiener(ag)]);
  if(n==='klossen'){l.push([47.4,()=>tegnKlossbil(ag)]);if(sid('au')<0&&sid('bygg')>=0)l.push([FOTKLOSS[1],()=>eve('klossrød').sett(ag,...FOTKLOSS,2.2)])}
  if(n==='erten')madrasskø(l);
  if(n==='fyrtøyet')for(const i of[0,1,2])if(sid('hund'+(i+1))>=0)l.push([EVHUND[i].y,()=>tegnStorhund(ag,i)]);
  if(n==='markisen')l.push([-50,()=>tegnPose(ag)],[a.y-1,dam],[a.y+.5,()=>tegnSkyll(ag)]);
  if(n==='dragen')l.push([sid('lander')>=1?A.dyr.y-.5:140,()=>tegnDragen(ag)],[a.y+.5,()=>dragstøv(ag)]);
  if(n==='selen'){SELER.forEach((S1,i)=>{const N1=selNå(i);if(N1)l.push([N1.y,()=>tegnSel(ag,i)])});l.push([a.y+.5,()=>fiskfly(ag)])}
  const A1=tone01();return A1<1?l.map(([y,f])=>[y,()=>{ag.save();ag.globalAlpha=A1;f();ag.restore()}]):l}
// Det som lyser, og tallene han teller
function evelys(q,px,py,S){if(!HIST?.m)return;if(spilles('tall'))tellinger(q,px,py,S);q.save();q.translate(px,py);q.scale(S,S);if(spilles('fyrtøyet')&&sid('hund1')>=0)gnister(q);if(spilles('gpsen')&&HIST.gpsTil>t){q.globalCompositeOperation='lighter';q.globalAlpha=.5+.22*sin(t*13);q.drawImage(GLØD.blå,490-52,-176-52,104,104)}q.restore()}
function eveliv(dt){gardhode();tærne();dragliv(dt);if(spilles('gardisten')&&HIST){const d=HIST.r.d,k=HIST.r.k,G=42*fs(k.y)*k.sk*k.dir;if(sid('ta')>=.7&&sid('nedmed')<1)d.borte=true;else if(sid('nedmed')>=1&&d.borte){Object.assign(d,{borte:false,x:k.x+G,y:k.y+4,dir:-k.dir,gjør:'sitte',vei:[]})}}}

// ---- Hendelsene ----
const SKJER1={av(){const k=HIST.r.k,z=fs(k.y)*k.sk;HIST.lue=[k.x+44*k.dir*z,k.y+2,z]},tildyret(){nårNed(HIST.r.k,HIST.r.d.x,HIST.r.d.y-3,1)},tilluen(){const k=HIST.r.k;nårNed(k,HIST.lue[0],HIST.lue[1]-2,-1)},våkner(){si2('kunde',(HUND.katt?O.sier.katt:O.sier.hund)[0],1.4)},
  isen(){HIST.r.k.har=null;HIST.r.d.bærer='is'},del0(){},fort(){},tarfat(){HIST.r.d.bærer='fat';bordhopp()},nedfat(){HIST.r.d.zm=0},tilbordet1:tilBordet,
  gps1:gpssi(0,2.4),gps2:gpssi(1,2.6),gps3:gpssi(2,2.2),gps4:gpssi(3,3.4),hender(){const{a,b}=HIST.r,d=18+36*(PERS.p0.A.bredde+PERS.p1.A.bredde);HIST.hender=true;b.vei=rute(b,a.x+d,a.y+2);b.sluttdir=1;b.still='hånd'},hjerter(){HIST.kyss=t},
  dyretar(){HIST.r.a.har=null},kastfisk(){HIST.r.a.har=null},balltildyret(){HIST.r.b.har=null;HIST.r.d.bærer='ball'}};
for(const n of['av','tildyret','ta','våkner','nedmed','tilluen','på','fingre','sko','gir','isen','fram','del0','del1','fort','tilbordet1','tarfat','nedfat','bygg','au','sist','kast','balltildyret','innigjen','hund1','hund2','hund3','sitt','løpehjem','henger','dytt','vann','gps1','gps2','gps3','gps4','hender','hjerter','slipp','drar','dyretar','lander','sel','lokk','familie','kastfisk','hjemigjen'])HENDER['e_'+n]=()=>{(HIST.m??={})[n]=t;SKJER1[n]?.()};

// ---- Det de holder i hånden, og stillingene ----
Object.assign(NYTING,{is:()=>eve('is'),kloss:()=>eve('klossrød'),ball1:()=>eve('ball'),fyrtøy:()=>eve('fyrtøy'),kost:()=>({sett(q,x,y,s1,f){eve('kost').sett(q,x,y-(sid('dytt')>=0?26:28),s1,f)}}),fisk:()=>eve('fisk'),dragen:()=>({sett(q,x,y){eve('drage').sett(q,x+16,y-6,.42)}})});
Object.assign(SETE,{tærne:14,delerBrød:50,sitteTom:50});
const hvem1=D1=>HI()&&PERS[HI().r.a.n]===D1?'a':'b';
Object.assign(STILL,{
  givakt:t=>stå2(t,{h:[0,-90.5],l:-.02,n:[3,-86],f:[6,-86],fn:[-3,-9],ff:[4,-9]}),honnør:t=>stå2(t,{l:-.02,n:[15,-166],f:[6,-86],fn:[-3,-9],ff:[4,-9],u:'latter'}),
  lettet:t=>stå2(t,{l:-.06,hr:sin(t*1.6)*.12,n:[12,-148],f:[10,-88],u:'blunk'}),
  hattegrep:()=>{const[x,y]=hattevei(hattegrep().k),P=STILL.strekk(x,y);return{...P,f:[x+4,y-5],u:''}},
  byrIs:t=>stå2(t,{n:[30,-110+sin(t*2)],f:[14,-90],hn:'is',u:'latter'}),teller:t=>stå2(t,{n:[26+sin(t*10.5)*3,-122-abs(sin(t*10.5))*4],f:[22,-116],hr:.08,u:'ned'}),
  tærne:t=>({vis:'side',sitter:1,h:[-12,-14],l:.16+sin(t*9)*.02,n:[36+sin(t*9)*5,-30],f:[30,-34],fn:[46,-11],ff:[50,-11],tå:[-1.25+sin(t*6)*.1,-1.3+cos(t*6)*.1],hr:.06,u:'ned'}),
  tærneOpp:t=>({...STILL.tærne(t),l:-.04,n:[8,-40],f:[20,-42],hr:-.16,u:'undring'}),
  // De sitter ved bordet, og strekker seg etter den halve som er igjen
  sitteTom:t=>({vis:'side',sitter:1,h:[-6,-50],l:.02+sin(t*1.1)*.012,n:[20,-64],f:[26,-62],fn:[36,-9],ff:[43,-9]}),
  delerBrød:(t,D1)=>{const u=deling(hvem1(D1)),r=u<.62?kl(0,.26,u)*(1-kl(.34,.6,u)):0,s1=kl(.34,.62,u)*(1-kl(1,1.5,u)),P=STILL.sitteTom(t);return{...P,l:lerp(P.l,.34,r),h:[-6+r*5,-50],n:gliPkt(gliPkt([20,-64],[65,-87],r),[7,-112],s1),u:s1>.5?'latter':r>.2?'ned':''}},
  lener:t=>({...STILL.sitteTom(t),l:.3,h:[0,-50],hr:.06,u:'undring'}),
  au:t=>{const q=abs(sin(t*9))*9;return{vis:'side',h:[0,-90-q],l:.2+sin(t*9)*.04,n:[21,-58-q],f:[25,-54-q],fn:[-2,-9-q],ff:[27,-46-q],tå:[0,-.5],hr:-.2,u:'undring'}},visKloss:t=>stå2(t,{n:[27,-152+sin(t*3)*2],f:[12,-88],hn:'kloss',hr:-.1,u:'latter'}),
  gjesper:t=>{const q=kl(.2,.9,sin(t*1.3));return stå2(t,{l:-.05*q+.08*(1-q),n:[lerp(14,12,q),lerp(-88,-150,q)],f:[11,-88],hr:lerp(.16,-.12,q),u:'blunk'})},
  ut1:t=>stå2(t,{l:.1+sin(t*10)*.08,n:[32+sin(t*10)*9,-112],f:[30+sin(t*10)*9,-104]}),visBall:t=>stå2(t,{n:[30,-126+sin(t*2)*2],f:[14,-90],hn:'ball1',u:'latter'}),serOpp:t=>stå2(t,{l:-.07,hr:-.3,u:'undring'}),
  slår:t=>{const q=sin(t*11);return stå2(t,{l:.06,n:[30+q*5,-112-q*5],f:[32,-108],hn:'fyrtøy',hr:.06,u:'ned'})},harFyrtøy:t=>stå2(t,{n:[26,-104],f:[22,-98],hn:'fyrtøy',hr:-.16,u:'undring'}),
  // Kosten står rett opp mot duken
  bærKost:t=>stå2(t,{n:[22,-98],f:[15,-90],hn:'kost'}),dytter:t=>{const d=sid('dytt'),q=d<0?0:sin(min(1,d/1.2)*pi)+(d>1.4?.25+sin(t*17)*.15:0);return{vis:'side',h:[-4,-90-q*2],l:-.04,n:[13,-150-q*13],f:[11,-118-q*11],fn:[-9,-9],ff:[9,-9],hn:'kost',hr:-.3,u:''}},
  våt:t=>stå2(t,{l:.05,n:[30,-84],f:[-20,-86],hr:.12+sin(t*16)*.012,u:'blunk'}),våtSer:t=>stå2(t,{n:[24,-86],f:[-14,-86],hr:-.04,u:''}),
  // Han henger i snoren og sklir bortover på hælene
  holderDrage:t=>stå2(t,{n:[27,-116+sin(t*2)*2],hn:'dragen',u:'latter'}),snor:t=>stå2(t,{l:-.06,n:[28,-148+sin(t*3)*3],f:[24,-138+sin(t*3)*3],hr:-.18,u:'latter'}),dratt:t=>({vis:'side',h:[-14,-76],l:-.4+sin(t*13)*.03,n:[24,-132],f:[28,-126],fn:[20,-11],ff:[30,-11],tå:[-.35,-.35],hr:.02,u:'undring'}),
  lokker:t=>stå2(t,{l:.1,n:[36+sin(t*5)*5,-112+sin(t*5)*4],f:[14,-90],hn:'fisk',u:'latter'}),fiskHenger:t=>stå2(t,{n:[24,-84],f:[14,-90],hn:'fisk',u:'undring'}),kasterFisk:t=>stå2(t,{l:.16,h:[5,-87],n:[46,-128],f:[-6,-96]}),sitteSerNed:t=>({...STILL.sitteKopp(t),l:.08,hr:.08,u:'undring'})});
Object.assign(BÆRER,{is:()=>({sett(q,x,y){eve('is').sett(q,x+3,y-6,1)}}),fat:()=>eve('fat'),ball:()=>eve('ball')});
