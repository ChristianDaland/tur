// Brøytebilen og snøen den sprøyter over leiren. HIST.snø husker når bilen kom og hvor det er måket, og alt annet regnes ut av tiden
const BRØYT={y:192,z:1.28,fra:-820,fart:640,len:690},SNØ={},HAUG=[[-420,98,1.1],[-300,140,1.2],[-215,96,1],[-90,142,1.25],[-20,92,1.05],[100,138,1.15],[150,94,.9],[262,150,.8],[470,146,1],[520,100,.8],[590,140,1.25],[700,98,1.2],[745,146,1.1],[850,100,1.3]];
// Stedene han måker: fra x, til x, og hvor han står
const FELT=[[-900,190,70],[190,450,330],[450,1400,600]];
const klump=(l,x,y,r)=>{for(let i=0;i<7;i++){const v=rnd()*6.3,a=rnd()**.5*r*.62;l.fill(el(x+cos(v)*a,y+sin(v)*a*.7,r*rr(.36,.62),r*rr(.3,.5)))}};
function lagSnøting(k){const hvit={r:3,d:.24,l:.5,dark:'#5a74a0'};SNØ.klump=[0,1,2,3].map(i=>sprite(44,36,k*1.3,22,18,g=>vol(g,l=>{l.fillStyle='#eef4fb';klump(l,0,0,i%2?14:12)},hvit)));
  SNØ.haug=[0,1,2].map(()=>sprite(230,80,k,115,66,g=>{blob(g,el(0,2,96,7),'#2a3a5c',.35,8);vol(g,l=>{l.fillStyle='#edf3fa';const p=[[-104,3]];for(let i=1;i<9;i++){const f=i/9;p.push([-104+208*f,3-(sin(f*pi)**.8)*rr(34,52)])}p.push([104,3],[40,8],[-40,8]);l.fill(sm(p));for(let i=0;i<14;i++){const f=rr(.1,.9);l.fill(el(-104+208*f,-sin(f*pi)*rr(8,40),rr(8,17),rr(6,12)))}},{r:7,d:.3,l:.5,dark:'#5a74a0'})}));
  SNØ.topp=sprite(150,50,k,75,36,g=>vol(g,l=>{l.fillStyle='#f2f6fc';l.fill(sm([[-60,2],[-56,-9],[-34,-17],[-8,-22],[22,-18],[50,-12],[60,0],[44,5],[20,2],[-6,6],[-30,3]]));for(let i=0;i<8;i++)l.fill(el(rr(-46,46),rr(-14,-4),rr(8,14),rr(5,8)))},{r:5,d:.28,l:.5,dark:'#5a74a0'}));
  REDSKAP.skuffe=sprite(50,150,k*1.2,25,12,g=>{g.lineCap='round';g.lineWidth=4;g.strokeStyle='#8a5f38';g.stroke(ln([[0,0],[0,92]]));g.lineWidth=1.2;g.strokeStyle='rgba(255,226,180,.5)';g.stroke(ln([[-1,2],[-1,90]]));g.lineWidth=4;g.strokeStyle='#23272b';g.stroke(poly([[-7,-5],[7,-5],[0,4]]));vol(g,l=>{l.fillStyle='#c33a2c';l.fill(sm([[-16,86],[-19,92],[-18,124],[-15,127],[15,127],[18,124],[19,92],[16,86],[0,83]]));l.fillStyle='#d9dee2';l.fillRect(-16,122,32,5)},{r:3,d:.45,l:.4})});
  SNØ.hjul=sprite(104,104,k,52,52,g=>{g.fillStyle='#16181b';g.fill(el(0,0,46,46));g.strokeStyle='#34383d';g.lineWidth=5;for(let i=0;i<18;i++){const v=i*pi/9;g.stroke(ln([[cos(v)*39,sin(v)*39],[cos(v)*46,sin(v)*46]]))}vol(g,l=>{l.fillStyle='#c9cdd0';l.fill(el(0,0,25,25))},{r:4,d:.45,l:.4});g.fillStyle='#4a5056';for(let i=0;i<6;i++){const v=i*pi/3;g.fill(el(cos(v)*16,sin(v)*16,4,4))}g.fillStyle='#e7682a';g.fill(el(0,0,8,8))});
  SNØ.bil=sprite(BRØYT.len+30,330,k,10,312,g=>{const O='#ec6a1f';g.fillStyle='#1b1e21';g.fill(rect(6,-74,556,30,6));for(const x of[112,212,476])g.fill(el(x,-50,54,52));
    // Strøkassen bak, med gule og svarte striper
    vol(g,l=>{l.fillStyle='#8d959b';l.fill(poly([[14,-214],[384,-214],[352,-92],[46,-92]]));l.fillStyle='#d5dade';l.fill(rect(8,-226,382,16,4));atop(l,()=>{for(const x of[92,168,244,320])fold(l,[[x,-212],[x+(200-x)*.14,-92]],5,'#1c2024',.5,1);})},{r:6,d:.42,l:.4});
    vol(g,l=>{l.fillStyle='#c79f6b';l.fill(sm([[26,-226],[90,-250],[190,-262],[300,-250],[376,-226]]))},{r:6,d:.3,l:.3});
    g.save();g.clip(rect(10,-96,380,16,3));g.fillStyle='#f3c52e';g.fillRect(10,-96,380,16);g.fillStyle='#1c1e20';for(let x=0;x<400;x+=32)g.fill(poly([[x,-80],[x+16,-80],[x+28,-96],[x+12,-96]]));g.restore();g.fillStyle='#d8321f';g.fill(rect(6,-90,8,22,2));
    // Førerhuset
    vol(g,l=>{l.fillStyle=O;l.fill(sm([[404,-96],[404,-96],[402,-270],[402,-270],[414,-284],[520,-284],[540,-272],[562,-176],[572,-160],[574,-66],[574,-66]]));l.globalCompositeOperation='destination-out';l.fill(el(476,-46,58,56));l.fillRect(390,-100,30,60);l.globalCompositeOperation='source-over'},{r:9,d:.42,l:.45});
    const r=g.createLinearGradient(0,-262,0,-168);r.addColorStop(0,'#a9c4d2');r.addColorStop(1,'#3d5260');g.fillStyle='#2a1a12';g.fill(poly([[426,-266],[520,-266],[546,-172],[426,-164]]));g.fillStyle=r;const rute=poly([[432,-260],[514,-260],[537,-176],[432,-170]]);g.fill(rute);g.save();g.clip(rute);
    // Sjåføren vinker litt med hånden på rattet
    vol(g,l=>{l.fillStyle='#e8c22c';l.fill(sm([[446,-160],[450,-196],[470,-206],[492,-198],[498,-160]]));l.fillStyle='#e6b592';l.fill(el(474,-218,13,15));l.fill(el(518,-190,6,5));l.fillStyle='#2f5877';l.fill(sm([[459,-222],[462,-238],[476,-242],[488,-236],[490,-224]]));l.fill(rect(456,-226,36,6,3))},{r:3,d:.4,l:.4});g.strokeStyle='#15181a';g.lineWidth=4;g.stroke(ln([[522,-172],[514,-202]]));g.fillStyle='rgba(255,255,255,.22)';g.fill(poly([[440,-262],[462,-262],[446,-168],[430,-168]]));g.restore();
    g.strokeStyle='rgba(60,20,4,.5)';g.lineWidth=2;g.stroke(ln([[420,-158],[420,-104]]));g.stroke(ln([[552,-158],[420,-158]]));g.fillStyle='#22262a';g.fill(rect(428,-146,24,6,3));g.fill(rect(552,-236,14,40,4));g.fill(rect(388,-300,10,120,4));g.fillStyle='#f6f1df';g.fillRect(404,-124,150,9);
    vol(g,l=>{l.fillStyle='#fff3c4';l.fill(rect(556,-116,20,20,5));l.fillStyle='#ffa227';l.fill(rect(440,-300,34,16,7));l.fill(rect(492,-298,26,14,6))},{r:3,d:.3,l:.5});
    // Skjæret foran: blankt slitt nederst
    g.strokeStyle='#33383c';g.lineWidth=12;g.stroke(ln([[560,-54],[604,-56]]));g.stroke(ln([[566,-86],[606,-74]]));vol(g,l=>{l.fillStyle='#f0781f';l.fill(sm([[604,2],[590,-34],[590,-78],[608,-122],[636,-134],[690,-122],[668,-86],[664,-40],[684,8],[640,10]]));atop(l,()=>{l.fillStyle='#c7ced4';l.fillRect(570,-12,130,30);for(const y of[-38,-68,-98])fold(l,[[588,y],[690,y+8]],4,'#5a2408',.4,1.5)})},{r:9,d:.5,l:.45})})}
// Snøen på vognen, teltet og duken: legger seg der det er noe å ligge på, og tykkest øverst
const DEKKE=[-90,-344,1290,434];
function lagSnødekke(d,N){const[X,Y,B,H]=DEKKE,maske=q=>{q.drawImage(N.bil,...KJ.boks);q.drawImage(N.ute,...UTEB)},m=mk(B/5,H/5),q=m.getContext('2d',{willReadFrequently:true});q.setTransform(.2,0,0,.2,-X*.2,-Y*.2);maske(q);const W=m.width,A=q.getImageData(0,0,W,m.height).data,topp=[];
  for(let x=0;x<W;x++){let y=0;while(y<m.height&&A[(y*W+x)*4+3]<110)y++;topp.push(y<m.height?Y+y*5:null)}
  const sterk={r:6,d:.3,l:.5,dark:'#5a74a0'};return sprite(B,H,d,-X,-Y,g=>{vol(g,l=>{l.fillStyle='#e9f0f9';for(let i=0;i<900;i++){const x=X+rnd()*B,tx=topp[floor((x-X)/5)];if(tx==null)continue;const y=tx+rnd()**1.25*(66-tx),r=rr(9,28);for(let j=0;j<4;j++)l.fill(el(x+rr(-r,r),y+rr(-r,r)*.7,r*rr(.4,.9),r*rr(.3,.7)))}for(let i=0;i<900;i++)l.fill(el(X+rnd()*B,Y+rnd()*H,rr(1,4),rr(1,3.4)))},sterk);
    g.globalCompositeOperation='destination-in';g.drawImage(N.maske=(()=>{const c=mk(B*d,H*d),e=c.getContext('2d');e.setTransform(d,0,0,d,-X*d,-Y*d);maske(e);maske(e);return c})(),X,Y,B,H);N.maske=null;g.globalCompositeOperation='source-over';
    vol(g,l=>{l.fillStyle='#f3f7fd';for(let i=1;i<W-1;i++){const y=topp[i];if(y==null||y>10)continue;const x=X+i*5;for(let j=0;j<3;j++)l.fill(el(x+rr(-4,4),y+rr(-9,5),rr(7,12),rr(8,14)));if(rnd()<.16)l.fill(el(x,y+rr(10,26),rr(4,8),rr(12,22)))}},{r:8,d:.3,l:.5,dark:'#5a74a0'})})}
const snøen=()=>HIST?.snø,bilfront=()=>BRØYT.fra+(t-snøen().fra)*BRØYT.fart,traff=x=>snøen().fra+(x-BRØYT.fra)/BRØYT.fart+.55;
// Hvor mye snø det ligger ved x: [hvor mye som har landet, hvor langt den har rast av]
// Kanten mellom to felt er en myk skråning
const borte=(i,x)=>{const f=FELT[i],r=snøen().rydd[i];return r==null?0:kl(0,.75,t-r-abs(x-f[2])/max(150,f[2]-max(-430,f[0]),min(1000,f[1])-f[2])*1.75-.2)};
function snøVed(x,o=0){let u=borte(0,x);for(const i of[1,2]){const k=kl(FELT[i][0]-75,FELT[i][0]+75,x);if(k>0)u=lerp(u,borte(i,x),k)}return[kl(0,.45,t-traff(x)-o),u]}
// Snødekket tones inn og ut langs x med en myk maske, og klumper raser ned der det forsvinner
function tegnSnødekke(q){if(!snøen()||!L.dekke)return;const C=L.dekke,[X,Y,B,H]=DEKKE,l=[];for(let i=0;i<=64;i++){const[a,u]=snøVed(X+B*i/64);l.push(a*(1-u))}if(!l.some(v=>v>.004))return;let D1=C;
  if(l.some(v=>v<.996)){D1=L.dekkeNå??=mk(C.width,C.height);const e=D1.getContext('2d');e.setTransform(1,0,0,1,0,0);e.globalCompositeOperation='copy';e.drawImage(C,0,0);const r=e.createLinearGradient(0,0,D1.width,0);l.forEach((v,i)=>r.addColorStop(i/64,`rgba(0,0,0,${v})`));e.globalCompositeOperation='destination-in';e.fillStyle=r;e.fillRect(0,0,D1.width,D1.height)}
  q.drawImage(D1,X,Y,B,H);
  for(let i=0;i<150;i++){const x=X+100+hash(i,21)*1080,u=snøVed(x)[1];if(u<=0||u>=1)continue;const f=u*.75,y=-hash(i,22)*250+420*f*f;if(y<30)SNØ.klump[i%4].sett(q,x,y,(.4+hash(i,23)*.8)*(1-u*.3),i%2)}}
function tegnHaug(q,i){const[x,y,z]=HAUG[i],[a,u]=snøVed(x,.12),n=a*(1-u);if(n<.02)return;q.save();q.translate(x,y);q.scale(z*(.7+.3*n),z*n);SNØ.haug[i%3].sett(q,0,0,1,i%2);q.restore()}
// Et lag snø oppå bordet og stokken
function snøtopp(q,x,y,b,h=1){const[a,u]=snøVed(x),n=a*(1-u);if(n<.02)return;q.save();q.translate(x,y);q.scale(b/120,h*n);SNØ.topp.sett(q,0,0);q.restore()}
// Snøen på en person: klumpene faller av etter tur når de rister av seg eller reiser seg
function snøPåPerson(q,a,P){const S=snøen();if(!S||a.borte)return;const r=S.rist[a===HIST.r.a?'a':'b'],H=P.h,side=P.vis==='side',vri=(x,y)=>{y+=90;return[H[0]+x*cos(P.l)-y*sin(P.l),H[1]+x*sin(P.l)+y*cos(P.l)]},m=(p,o,f)=>[lerp(p[0],o[0],f),lerp(p[1],o[1],f)],kne=P.sitter?[H[0]+34,H[1]-7]:m(H,P.ff,.5),
  l=[[vri(1,-185),1.3],[vri(-9,-180),1.05],[vri(10,-180),1],[vri(-15,-139),1.25],[vri(side?8:16,-137),1.15],[vri(-15,-118),1.05],[vri(5,-120),1.05],[vri(-10,-98),1.05],[m(H,kne,.45),1.3],[m(H,kne,.95),1.35],[m(kne,P.fn,.45),.95],[P.fn,1.05],[P.ff,1.1],[vri(12,-104),.9],[vri(-15,-160),.7],[vri(-2,-140),1.1],[m(kne,P.ff,.75),.9],[m(H,kne,.7),1.2]];
  l.forEach(([[x,y],z],i)=>{const inn=kl(0,.25,t-traff(a.x)-i*.02);if(inn<=0)return;const f=r==null?0:max(0,t-r-(i*7%15)*.045),dy=460*f*f;if(y+dy>4)return;SNØ.klump[i%4].sett(q,x+(f?sin(i*5)*26*f:0),y+dy,z*inn*(y>-30?.9:1),i%2)})}
// Hunden ligger under en liten haug, og så rister den seg
const ristD=()=>{const r=snøen()?.rist.d,u=r==null?9:t-r;return u<1?sin(u*46)*.13*sin(u*pi):0};
function snøPåDyr(q){const S=snøen();if(!S)return;const c=HUND.cm,r=S.rist.d,inn=kl(0,.4,t-traff(A.dyr.x)),u=r==null?0:t-r;if(inn<=0)return;if(u<.35){q.save();q.translate(-13*c,2);q.scale(c*.95,c*1.5*inn*(1-u/.35));SNØ.haug[1].sett(q,0,0);q.restore()}
  if(r!=null&&u<1.5)for(let i=0;i<22;i++){const f=u-.1-(i%6)*.09;if(f<=0)continue;const v=hash(i,3)*pi,x=cos(v)*150*f,y=-70*c-sin(v)*190*f+330*f*f;if(y<4)SNØ.klump[i%4].sett(q,x*(.4+c),y,.28+hash(i,4)*.25)}}
// Bilen med snøplogen, og skyen av snø som står opp av skjæret og inn over leiren
function tegnBrøytebil(q){const S=snøen();if(!S)return;const f=bilfront(),{y,z,len}=BRØYT,u=t-S.fra;if(f>2700)return;
  if(f<1900){const T=1/50,n0=floor(u/T);
    // Skyen: hver sky og klump kastes opp ved skjæret, går i en bue inn over leiren og lander et stykke inne i bildet
    for(let i=max(0,n0-88);i<=n0;i++){const g0=u-i*T,x0=BRØYT.fra+i*T*BRØYT.fart-40;if(g0<0||x0>1500)continue;const h1=hash(i,1),h2=hash(i,2),h3=hash(i,3),vy=520+h1*470,x=x0+(h2*760-60)*g0*(1-g0*.22),Y=y-60-vy*g0+400*g0*g0,ned=lerp(130,-40,h3),R=(44+h2*66)*min(1.6,.45+g0*1.5);if(vy*.00125>g0||Y<ned){q.globalAlpha=.85*(1-kl(1,1.75,g0));q.drawImage(GLØD.snø,x-R*1.4,Y-R,R*2.8,R*2)}q.globalAlpha=1;
      for(let j=0;j<4;j++){const a=hash(i,5+j),b=hash(i,9+j),v=420+b*640,X=x0+(a*820-60)*g0,YY=y-40-v*g0+440*g0*g0;if(v*.00114>g0||YY<lerp(140,-20,hash(i,13+j)))SNØ.klump[(i+j)%4].sett(q,X,YY,.4+a*1.1,j%2)}}
    q.globalAlpha=1}
  if(f>VX0-40&&f-len*z<VX1+80){const x=f-(len-10)*z,r=sin(t*23)*.8;skygger.push([{x:x+300*z,y:y+4,dir:1},-300,-12,640,24]);for(const X of[112,212,476]){q.save();q.translate(x+X*z,y-46*z);q.rotate(u*BRØYT.fart/(46*z));SNØ.hjul.sett(q,0,0,z);q.restore()}SNØ.bil.sett(q,x,y+r,z);for(const X of[112,212,476]){q.save();q.translate(x+X*z,y-46*z);q.rotate(u*BRØYT.fart/(46*z));SNØ.hjul.sett(q,0,0,z);q.restore()}
    // Sprut rundt skjæret, foran bilen
    for(let i=0;i<16;i++){const g0=(t*2.6+i/16)%1,a=hash(i,7);q.globalAlpha=1-g0*g0;SNØ.klump[i%4].sett(q,f-60*z+(a*150-20)*g0,y-10-(120+a*200)*g0+190*g0*g0,.5+a*.8)}q.globalAlpha=1}}
// Varsellampene blinker, og lyktene lyser når det er mørkt
function brøytelys(n){if(!snøen())return;const f=bilfront(),{y,z,len}=BRØYT;if(f>2400||f<VX0-100)return;const x=X=>f-(len-10-X)*z;for(const[X,o]of[[457,0],[505,pi]]){const b=max(0,sin(t*11+o))**2;glød('varm',x(X),y-292*z,120*z,b*.7);glød('gul',x(X),y-292*z,26,b)}if(n>.02){glød('gul',x(566),y-106*z,34,n);glød('varm',x(720),y-70*z,230,n*.6)}}
// Snøskuffen: i arbeid holdes den av begge hender, ellers bæres den på skulderen eller står på bakken
function tegnSkuffe(q,a,P){const i=P.skuffe?atan2(P.f[1]-P.n[1],P.f[0]-P.n[0])-pi/2:0;if(P.skuffe){sett(q,REDSKAP.skuffe,P.n[0],P.n[1],i);const[c,s]=[-sin(i),cos(i)],u=P.kast;if(u<.42&&u>.12)SNØ.klump[1].sett(q,P.n[0]+c*112,P.n[1]+s*112-9,1.15);return}
  if(a.går&&P.vis==='side')sett(q,REDSKAP.skuffe,P.n[0]-34,P.n[1]+30,-2.35);else sett(q,REDSKAP.skuffe,P.f[0]+2,-119,0)}
// Snøen som er kastet fra skuffen, flyr i en bue foran ham
function tegnKast(q,P){const u=(P.kast-.42)/.5;if(!(u>0&&u<1))return;for(let i=0;i<6;i++){const a=hash(i,2);SNØ.klump[i%4].sett(q,118+u*(110+a*90),-104-(80+a*60)*u+(215+a*40)*u*u,(.8-i*.07)*(1-u*.3))}}
Object.assign(SETE,{fangTe:50,fangPrat:50,fangLe:50});
Object.assign(STILL,{
  // Et skuffetak: ned i snøen, løfte, og kaste. kast går fra 0 til 1
  skuffe:t=>{const u=(t*1.12)%1,ned=1-kl(.08,.34,u)+kl(.7,1,u),opp=kl(.3,.46,u)*(1-kl(.6,.95,u));return{vis:'side',h:[-5+ned*3,-86+ned*7],l:.12+ned*.26-opp*.1,n:[lerp(17,13,ned)+opp*4,lerp(-93,-84,ned)-opp*8],f:[lerp(48,41,ned)+opp*2,lerp(-86,-60,ned)-opp*26],fn:[-17,-9],ff:[19,-9],skuffe:1,kast:u,u:t%9>7.6?'blunk':'ned'}},
  skuffeHvil:t=>({vis:'side',h:[0,-90+sin(t*2.6)*.6],l:.04+sin(t*2.6)*.01,n:[25,-116],f:[27,-113],fn:[-7,-9],ff:[9,-9],u:'latter'}),
  fangTe:t=>{const u=t%6.4,q=kl(0,.8,u)*(1-kl(2,3,u));return{vis:'side',sitter:1,h:[-6,-50],l:-.05-q*.07,n:[17-q*9.8,-92-q*21],f:[24+sin(t*2)*7,-74],fn:[36,-9],ff:[43,-9],hn:'kopp',u:q>.6?'blunk':'latter'}},
  fangPrat:t=>({...STILL.fangTe(3.5),u:''}),fangLe:t=>({...STILL.fangTe(3.5),u:'latter'})});
// Der dyret ligger på fanget: [x, y, høyde over bakken]
const fangplass=b=>{const f=fs(b.y),z=f*b.sk;return[b.x+b.dir*(13+HUND.cm*9)*z,b.y+2,58*z+50*(1-b.sk)*f+2]},påFanget=a=>!!HIST?.fang&&a===HIST.r.b&&!A.dyr.vei.length&&!A.dyr.går&&!a.går;
Object.assign(HENDER,{brøyt(){HIST.snø={fra:t,rydd:[null,null,null],rist:{}}},ristA(){HIST.snø.rist.a=t},ristB(){HIST.snø.rist.b=t},ristD(){HIST.snø.rist.d=t},hentSkuffe(){HIST.r.a.har='skuffe';HIST.snø.rist.d=t},settSkuffe(){HIST.r.a.har=null;HIST.skuffe=true},rydd1(){HIST.snø.rydd[0]=t;HIST.fang=true},rydd2(){HIST.snø.rydd[1]=t},rydd3(){HIST.snø.rydd[2]=t}});
