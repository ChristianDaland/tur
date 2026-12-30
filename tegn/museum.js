// Turen til museet: et portrett som ligner, et mystisk kunstverk på veggen, og et skjelett med svært mange bein.
// Bilen kjører dit som til campingplassen. Med hund forsvinner et bein, og med katt dukker det opp en ny statue
UTFLUKT.museum={navn:['På museum','At the museum'],når:['kaffe','jobb','bål','kveldskode'],krav:'jord'};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.museum;
const MUSEUMSVEI=[['','Skal vi finne på noe lurt?','Museet er åpent. Vi svinger inn!'],['','Shall we do something clever?','The museum is open. Pulling in!']];
const MUSEUMSORD=[{inn:'Så fint det er her!',ligner:'Se! Den ligner på deg.',yngre:'Tull. Jeg er mye yngre.',dyp:'Denne er dyp. Så enkel. Så modig.',kontakt:'Det er stikkontakten.',eh:'…',alder:'Hvor gammel er den?',år:'66 millioner år og tre måneder.',nøye:'Hvordan vet du det så nøye?',begynte:'Den var 66 millioner da jeg begynte.',siden:'Og det er tre måneder siden.',hei:'Hei! Halen!',legg:'Legg den på plass! Den er gammel.',nesten:'Hm. Nesten riktig vei.',statue:'Den statuen husker jeg ikke.',natur:'Så naturtro!',snakker:'Og den snakker!',best:'Hva likte du best?',svar:'Stikkontakten.',skilt:'MUSEUM',verk:'«Uten tittel»'},
  {inn:'What a lovely place!',ligner:'Look! That one looks like you.',yngre:'Nonsense. I’m much younger.',dyp:'This is deep. So simple. So brave.',kontakt:'That’s the socket.',eh:'…',alder:'How old is it?',år:'66 million years and three months.',nøye:'How can you be so precise?',begynte:'It was 66 million when I started.',siden:'And that was three months ago.',hei:'Hey! The tail!',legg:'Put it back! It’s an antique.',nesten:'Hm. Almost the right way round.',statue:'I don’t remember that statue.',natur:'So lifelike!',snakker:'And it talks!',best:'What did you like best?',svar:'The socket.',skilt:'MUSEUM',verk:'“Untitled”'}];
// Steder i salen: bildene, stikkontakten, skjelettet, spissen av halen og den tomme sokkelen
const MVEGG=-34,MPORT=130,MKONTAKT=520,MDINO=880,MHALE=[1196,30],MSOKKEL=[1420,34,62];

// ---- Det som henger og står der ----
function gullramme(g,x,y,b,h,f){vol(g,l=>{l.fillStyle='#c79a3e';l.fill(rect(x-b/2-13,y-h/2-13,b+26,h+26,4));atop(l,()=>{for(let i=0;i<60;i++){const v=i/60*2*pi,X=x+cos(v)*(b/2+7)*1.25,Y=y+sin(v)*(h/2+7)*1.25;fold(l,[[X-4,Y],[X+4,Y+2]],1.3,i%2?'#6a4510':'#fff0b8',.5,.8)}})},{r:4,d:.45,l:.6,drop:3});g.save();g.beginPath();g.rect(x-b/2,y-h/2,b,h);g.clip();g.translate(x,y);f(g);g.restore();blob(g,poly([[x-b/2,y-h/2],[x+b/2,y-h/2]],false),'#000',.55,3,5);g.strokeStyle='rgba(50,28,6,.7)';g.lineWidth=1.6;g.strokeRect(x-b/2,y-h/2,b,h)}
const plate=(g,x,y,b=34)=>{vol(g,l=>{l.fillStyle='#f5f1e6';l.fill(rect(x-b/2,y-9,b,18,1.5))},{r:1,d:.25,l:.3,drop:1});g.fillStyle='rgba(50,46,42,.65)';for(let i=0;i<3;i++)g.fillRect(x-b/2+4,y-5+i*4,(b-8)*(i===2?.5:.9),1.3)};
// Portrettet er malt etter en av dem: samme ansikt, men med pipekrage og alvorlig fløyel
function lagPortrett(g,P){const r=g.createRadialGradient(-10,-30,10,0,0,130);r.addColorStop(0,'#8a6a42');r.addColorStop(1,'#2a1c12');g.fillStyle=r;g.fillRect(-80,-100,160,200);
  vol(g,l=>{l.fillStyle='#3a1420';l.fill(sm([[-78,110],[-72,58],[-40,34],[0,26],[40,34],[72,58],[78,110]]));atop(l,()=>{for(const x of[-52,-30,30,52])fold(l,[[x*.7,30],[x,110]],3,'#000',.5,2);for(let i=0;i<5;i++){l.fillStyle='#d9b45a';l.fill(el(0,58+i*11,2.6,2.6))}})},{r:7,d:.5,l:.35});
  vol(g,l=>{for(let i=0;i<22;i++){const v=pi*(i/21);l.fillStyle=i%2?'#f6f1e4':'#e4dcc8';l.fill(el(cos(v)*38,28+sin(v)*13,9,6,v))}for(let i=0;i<17;i++){const v=pi*(i/16);l.fillStyle=i%2?'#fffaf0':'#ece4d2';l.fill(el(cos(v)*26,24+sin(v)*8,8,5,v))}},{r:3,d:.4,l:.4});
  const z=2.05,y=-18;P.hode[1].sett(g,0,y,z);if(P.lokker)P.lokker.sett(g,-2,y,z);
  g.globalCompositeOperation='multiply';g.fillStyle='#ecc98a';g.fillRect(-80,-100,160,200);g.globalCompositeOperation='source-over';g.strokeStyle='rgba(40,20,6,.16)';g.lineWidth=.5;for(let i=0;i<46;i++){let x=rr(-70,70),Y=rr(-90,90);const p=[[x,Y]];for(let j=0;j<4;j++)p.push([x+=rr(-9,9),Y+=rr(-9,9)]);g.stroke(poly(p,false))}}
function moderne(g,b,h){g.fillStyle='#f2ecdd';g.fillRect(-b/2,-h/2,b,h);for(const[x,y,B,H,f]of[[-.5,-.5,.42,.36,'#d0392e'],[.18,-.5,.32,.2,'#2f5fa8'],[.18,.22,.32,.28,'#f0c23a'],[-.5,.3,.2,.2,'#23262a'],[-.08,-.14,.26,.36,'#e9e2d0']]){g.fillStyle=f;g.fillRect(x*b,y*h,B*b,H*h)}g.fillStyle='#1d1f22';for(const x of[-.08,.18])g.fillRect(x*b-3,-h/2,6,h);for(const y of[-.14,.22])g.fillRect(-b/2,y*h-3,b,6)}
function landskapsbilde(g,b,h){const r=g.createLinearGradient(0,-h/2,0,h*.1);r.addColorStop(0,'#5a7fa0');r.addColorStop(1,'#f3c98f');g.fillStyle=r;g.fillRect(-b/2,-h/2,b,h);g.fillStyle='#6a6f8c';g.fill(poly([[-b/2,h*.12],[-b*.3,-h*.2],[-b*.12,h*.02],[b*.12,-h*.32],[b*.36,h*.02],[b/2,-h*.08],[b/2,h*.2],[-b/2,h*.2]]));g.fillStyle='#f4f2ee';g.fill(poly([[b*.04,-h*.2],[b*.12,-h*.32],[b*.21,-h*.2],[b*.13,-h*.23]]));g.fillStyle='#3f6f86';g.fillRect(-b/2,h*.12,b,h*.16);g.fillStyle='#4d6a3a';g.fill(sm([[-b*.6,h*.26],[-b*.1,h*.2],[b*.3,h*.3],[b*.6,h*.24],[b*.6,h*.7],[-b*.6,h*.7]]));for(let i=0;i<260;i++){g.strokeStyle=rgb(['#7d9a52','#38522c','#a9b86a'][i%3],.6);g.lineWidth=1.4;const x=rr(-b/2,b/2),y=rr(h*.27,h/2);g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-2,2),y-rr(3,8));g.stroke()}g.fillStyle='#9a3a2e';g.fillRect(-b*.3,h*.16,b*.13,h*.09);g.fillStyle='#2f2622';g.fill(poly([[-b*.32,h*.17],[-b*.235,h*.09],[-b*.15,h*.17]]))}
// Skjelettet ser mot venstre, med null på podiet under hoften
const beinf='#e6d7b4',knokkel=(l,a,b,w)=>{const v=atan2(b[1]-a[1],b[0]-a[0]),n=[-sin(v),cos(v)],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];l.fill(tube([[a[0],a[1],w*.9],[lerp(a[0],b[0],.2),lerp(a[1],b[1],.2),w*.55],[m[0],m[1],w*.48],[lerp(a[0],b[0],.8),lerp(a[1],b[1],.8),w*.55],[b[0],b[1],w*.9]]));for(const[p,s]of[[a,1],[b,1]])for(const k of[-1,1])l.fill(el(p[0]+n[0]*w*.6*k*s,p[1]+n[1]*w*.6*k,w*.7,w*.7))};
const RYGGRAD=[[-196,-296],[-186,-262],[-160,-232],[-120,-214],[-70,-208],[-20,-206],[30,-198],[90,-176],[150,-142],[206,-100],[252,-64],[284,-42]];
const spillbein=(k,b,h,ox,oy,f)=>sprite(b,h,k,ox,oy,g=>vol(g,l=>{l.fillStyle=beinf;f(l);atop(l,()=>{korn(l,rect(-400,-420,800,460),.16,.5)})},{r:3.4,d:.5,l:.5}));
function lagDino(k){const tann=(l,x,y,s)=>l.fill(poly([[x-3,y],[x+3,y],[x-.6,y+s]]));return{
  kropp:spillbein(k,700,360,370,345,l=>{const fjern=()=>{l.fillStyle='#b8a67e';knokkel(l,[2,-188],[56,-120],9);knokkel(l,[56,-120],[34,-54],7);knokkel(l,[34,-54],[66,-14],5);for(const x of[36,54,72])knokkel(l,[64,-12],[x,-4],3.4);l.fillStyle=beinf};fjern();
    // Ribbein og ryggrad
    const R1=cat(RYGGRAD,false,9);for(let i=0;i<11;i++){const x=-138+i*13.4,y=-216+i*1.2,d=64+22*sin(i/10*pi);l.lineCap='round';l.strokeStyle=beinf;l.lineWidth=4.6;l.stroke(ln([[x,y],[x-15,y+d*.42],[x-9,y+d*.86],[x+7,y+d]]))}
    let igjen=0;R1.forEach((p,i)=>{const o=R1[max(0,i-1)];igjen-=hypot(p[0]-o[0],p[1]-o[1]);if(igjen>0)return;const n=R1[min(R1.length-1,i+1)],m=R1[max(0,i-1)],v=atan2(n[1]-m[1],n[0]-m[0]),s=lerp(8.4,5.2,kl(40,98,i))*(i<14?.86:1);igjen=s*1.8;l.save();l.translate(...p);l.rotate(v);l.fill(rect(-s*.85,-s*.75,s*1.7,s*1.6,2.4));l.fill(poly([[-s*.35,-s*.4],[s*.5,-s*.4],[s*.9,-s*2.1],[s*.2,-s*2]]));if(i>54)l.fill(poly([[-s*.3,s*.4],[s*.4,s*.4],[s*.8,s*1.8]]));l.restore()});
    // Hofte, bein og de små armene
    l.fill(sm([[-34,-212],[6,-222],[44,-206],[34,-182],[8,-176],[-14,-160],[-24,-164],[-14,-184]]));knokkel(l,[-4,-184],[-48,-116],11);knokkel(l,[-48,-116],[-6,-52],8.4);knokkel(l,[-6,-52],[-34,-14],6);for(const x of[-76,-56,-34])knokkel(l,[-36,-12],[x,-4],4);knokkel(l,[-34,-14],[-14,-7],3);
    knokkel(l,[-134,-172],[-126,-142],4.4);knokkel(l,[-126,-142],[-152,-128],3.6);for(const y of[-126,-118])knokkel(l,[-152,-128],[-166,y],2);l.fill(sm([[-146,-196],[-130,-198],[-124,-172],[-134,-168]]))}),
  // Hodeskallen: (0,0) er der den sitter på nakken
  skalle:spillbein(k,190,130,150,80,l=>{l.fill(sm([[14,-16],[8,-42],[-24,-54],[-66,-46],[-112,-34],[-134,-20],[-136,-2],[-118,4],[-70,2],[-30,6],[0,14],[16,6]]));for(let i=0;i<9;i++)tann(l,-126+i*11,2,13-(i%3)*2.6);const h=(p)=>{l.save();l.globalCompositeOperation='destination-out';l.fill(p);l.restore()};h(el(-26,-32,10.5,9));h(sm([[-46,-34],[-72,-32],[-88,-20],[-62,-14],[-46,-18]]));h(el(-116,-22,8,4.4,-.3));h(sm([[-8,-26],[2,-22],[2,-6],[-8,-8]]))}),
  kjeve:spillbein(k,190,90,160,30,l=>{l.fill(sm([[8,-6],[10,8],[-30,24],[-92,24],[-126,16],[-128,4],[-90,8],[-40,6],[-10,-8]]));for(let i=0;i<7;i++)l.fill(poly([[-119+i*11,8],[-113+i*11,8],[-117+i*11,-3]]))}),
  bein:spillbein(k*1.3,80,40,40,20,l=>knokkel(l,[-24,0],[24,0],6.4))}}

// ---- Salen ----
// Vegg med lister, og parkett som går innover
function museumsrom(g,N,vegg,gulv){const M=N.M,yt=N.yt,yb=N.yb,B=N.B,x0=M.x0,x1=M.x1;
  const r=g.createLinearGradient(0,yt,0,MVEGG);r.addColorStop(0,vegg[0]);r.addColorStop(1,vegg[1]);g.fillStyle=r;g.fillRect(x0,yt,B,MVEGG-yt+2);for(let x=x0;x<x1;x+=26){g.fillStyle='rgba(255,255,255,.035)';g.fillRect(x,yt,13,MVEGG-yt)}
      vol(g,l=>{l.fillStyle='#efe6d2';l.fillRect(x0-9,MVEGG-26,B+18,28);l.fillRect(x0-9,-452,B+18,16);l.fillStyle='#e4d9c0';l.fillRect(x0-9,-436,B+18,6)},{r:3,d:.35,l:.4,drop:1.5});
      const p=g.createLinearGradient(0,MVEGG,0,yb);p.addColorStop(0,gulv[0]);p.addColorStop(1,gulv[1]);g.fillStyle=p;g.fillRect(x0,MVEGG+2,B,yb-MVEGG);const m=(x0+x1)/2;for(let j=0,y=MVEGG+2,d=11;y<yb;j++,y+=d,d*=1.22){g.fillStyle='rgba(50,24,8,.38)';g.fillRect(x0,y,B,1.3);for(let i=-30;i<31;i++){const f=1+(y-MVEGG)/420,X=m+(i+(j%2)*.5)*92*f;if(X<x0-90||X>x1)continue;g.fillStyle=rgb(['#fff0d0','#3a1c08','#d9945a'][floor(rnd()*3)],rr(.03,.13));g.fillRect(X,y+1,92*f,d);g.fillStyle='rgba(50,24,8,.34)';g.fillRect(X,y,1.2,d)}}
      const s=g.createLinearGradient(0,MVEGG,0,MVEGG+46);s.addColorStop(0,'rgba(20,8,4,.5)');s.addColorStop(1,'rgba(20,8,4,0)');g.fillStyle=s;g.fillRect(x0,MVEGG+2,B,46)}
// Døra inn, med skiltet over
function museumsdør(g,x,skilt){vol(g,l=>{l.fillStyle='#efe6d2';l.fill(rect(x-66,-306,132,274,4))},{r:4,d:.35,l:.4,drop:2});const r=g.createLinearGradient(0,-290,0,-34);r.addColorStop(0,rgb(LYS.topp));r.addColorStop(1,rgb(LYS.bunn));g.fillStyle=r;g.fillRect(x-52,-292,104,258);g.fillStyle='rgba(30,40,40,.5)';g.fillRect(x-52,-120,104,86);vol(g,l=>{l.strokeStyle='#7a4a2a';l.lineWidth=7;l.stroke(rect(x-50,-290,100,254));l.stroke(poly([[x,-290],[x,-36]],false));l.fillStyle='#d9b45a';l.fill(rect(x-11,-172,5,40,2));l.fill(rect(x+6,-172,5,40,2))},{r:2,d:.4,l:.4});
      vol(g,l=>{l.fillStyle='#8a2f2a';l.fill(rect(x-72,-372,144,44,5))},{r:3,d:.35,l:.4,drop:2});g.fillStyle='#fff3d6';g.font='800 25px Georgia,serif';g.textAlign='center';g.fillText(skilt,x,-341)}
STOPP.museum={vis:1040,bredde:1720,midt:700,inne:true,lykter:[],
  vert:[{kjønn:'mann',alder:'sekstiåra',form:'kantet',hud:HUDER[1],øyne:ØYNE[2],nese:'stor',frisyre:'kort',hår:HÅRF[8],skjegg:'bart',briller:'runde',bygning:'kraftig',høyde:'middels',klær:'zip',jakke:TØYF[9],bukse:BUKSEF[1],sko:SKOF[1],plagg:'caps',plaggfarge:TØYF[9]},{jakke:'#24365a',bukse:'#1f2a40'}],
  mal(steg,g,N,C){const M=N.M,yt=N.yt,yb=N.yb;
    steg(()=>museumsrom(g,N,['#2f4b46','#48716a'],['#8a5a34','#b77b48']));
    steg(()=>museumsdør(g,-90,MUSEUMSORD[NB()].skilt));
    steg(()=>{gullramme(g,MPORT,-226,132,168,q=>lagPortrett(q,PERS[C.r.a.n]));plate(g,MPORT+104,-150)});
    steg(()=>{gullramme(g,330,-236,150,110,q=>landskapsbilde(q,150,110));plate(g,330,-152)});
    steg(()=>{// Stikkontakten, midt på en stor tom vegg med eget lys
      const x=MKONTAKT,y=-168;const r=g.createRadialGradient(x,y,4,x,y,104);r.addColorStop(0,'rgba(255,246,214,.75)');r.addColorStop(.5,'rgba(255,240,200,.28)');r.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=r;g.fillRect(x-110,y-110,220,220);
      vol(g,l=>{l.fillStyle='#fbfaf5';l.fill(rect(x-19,y-19,38,38,5))},{r:2.4,d:.3,l:.4,drop:1.6});vol(g,l=>{l.fillStyle='#e9e7de';l.fill(el(x,y,13,13))},{r:2,d:.4,l:.2});g.fillStyle='#2a2a2c';for(const s of[-1,1])g.fill(el(x+s*5,y,2,2));g.fillStyle='#b9b6aa';g.fillRect(x-1.5,y-12.6,3,4);g.fillRect(x-1.5,y+8.6,3,4)});
    steg(()=>{gullramme(g,1360,-250,120,140,q=>moderne(q,120,140));plate(g,1452,-190);
      // Vinduer høyt på veggen bak skjelettet
      for(const x of[700,880,1060]){const T=new Path2D(`M${x-50} -120L${x-50} -330Q${x} -412 ${x+50} -330L${x+50} -120Z`);vol(g,l=>{l.lineWidth=16;l.strokeStyle='#efe6d2';l.stroke(T)},{r:3,d:.35,l:.4,drop:1.5});g.save();g.clip(T);const r=g.createLinearGradient(0,-400,0,-120);r.addColorStop(0,rgb(LYS.topp));r.addColorStop(1,rgb(LYS.bunn));g.fillStyle=r;g.fillRect(x-60,-420,120,310);g.strokeStyle='#efe6d2';g.lineWidth=4;g.stroke(poly([[x,-420],[x,-110]],false));for(const y of[-330,-260,-190])g.stroke(poly([[x-60,y],[x+60,y]],false));g.restore()}});
    // Teppet, podiet og den tomme sokkelen
    steg(()=>{vol(g,l=>{l.fillStyle='#8a2f2a';l.fill(poly([[-150,66],[560,66],[600,118],[-190,118]]));l.strokeStyle='#d9b45a';l.lineWidth=3;l.stroke(poly([[-136,72],[552,72],[584,111],[-174,111]]))},{r:2,d:.25,l:.2});
      const x=MDINO;blob(g,poly([[x-340,8],[x+340,8],[x+356,42],[x-356,42]]),'#120a08',.6,8);vol(g,l=>{l.fillStyle='#d8cdb6';l.fill(poly([[x-316,-22],[x+316,-22],[x+336,8],[x-336,8]]));l.fillStyle='#a99b80';l.fill(rect(x-336,8,672,22,2))},{r:3,d:.35,l:.4});vol(g,l=>{l.fillStyle='#c79a3e';l.fill(rect(x-54,12,108,15,2))},{r:1.4,d:.35,l:.5});g.fillStyle='#2f2208';g.font='800 12.5px Georgia,serif';g.textAlign='center';g.fillText('T. REX',x,24)});
    steg(()=>{const[X,Y,H]=MSOKKEL;C.ting.dino=lagDino(min(2.6,N.k*1.2));C.ting.sokkel=sprite(120,100,min(3,N.k*1.3),60,84,q=>{vol(q,l=>{l.fillStyle='#e9e4d8';l.fill(rect(-42,-H,84,12,2));l.fill(rect(-34,-H+10,68,H-16));l.fill(rect(-44,-10,88,14,2))},{r:4,d:.38,l:.4});plate(q,0,-H+30,44)})})},
  start(C){const{a,b,d,v}=C.r;C.O=MUSEUMSORD[NB()];C.gap=0;C.rist=0;C.bein='hale';Object.assign(a,{x:-60,y:72,dir:1});Object.assign(b,{x:-140,y:60,dir:1});Object.assign(d,{x:-120,y:104,dir:1});Object.assign(v,{x:1290,y:64,dir:-1,still:'stå'})},
  steg(C,{a,b,d,v}){const T=C.O,gå=stoppgå,hale=()=>MHALE[0]-26-munn(HUND,dyrStill(HUND,'stå',0))[0]*fs(MHALE[1]+22),ny=(q,s,dir)=>{q.still=s;if(dir)q.dir=dir};return[
    {gjør:()=>{gå(a,[[230,66]],-1,'se')();gå(b,[[36,72]],1,'se')();gå(d,[[150,112]],1)()},si:[a,T.inn],vent:[a,b],se:'midt'},
    {gjør:()=>ny(b,'pekOpp'),si:[b,T.ligner],sek:2.6,se:MPORT},{gjør:()=>{ny(a,'tenke');ny(b,'se')},si:[a,T.yngre],sek:2.4},
    {gjør:()=>{gå(a,[[330,76],[446,62]],1,'tenke')();gå(b,[[160,84],[330,78]],1,'se')();gå(d,[[270,112]],1)()},sek:1,vent:[a,b],se:'a'},
    {si:[a,T.dyp],sek:3,se:MKONTAKT-60},{gjør:()=>ny(b,'snakke'),si:[b,T.kontakt],sek:2.4},{gjør:()=>{ny(a,'sukk');ny(b,'se')},si:[a,T.eh],sek:1.6},
    {gjør:()=>{gå(b,[[560,84],[960,92],[1010,84]],1,'se',128)();gå(a,[[560,84],[740,88]],1,'pekOpp')();gå(d,[[620,116],[900,116]],1,'sitte',150)()},sek:3.4,vent:[a,b],se:'b'},
    {gjør:()=>ny(b,'snakke'),si:[b,T.alder],se:1130},{gjør:()=>{ny(b,'se');ny(v,'snakke')},si:[v,T.år],sek:2.6},{gjør:()=>{ny(b,'tenke');ny(v,'stå')},si:[b,T.nøye]},{gjør:()=>ny(v,'snakke'),si:[v,T.begynte]},{gjør:()=>ny(b,'se'),si:[v,T.siden],sek:2.6},
    ...(HUND.katt?[
      {gjør:()=>{ny(v,'stå');gå(d,[[1180,112],[1340,64],[1368,52]],1,'stå',240)()},sek:.5,vent:[d],se:1205},{gjør:()=>{gå(d,[[MSOKKEL[0],MSOKKEL[1]+1]],-1,'sitte',150)();d.zm=MSOKKEL[2]*1.02;C.oppe=1},sek:1.6,vent:[d]},
      {gjør:()=>ny(v,'tenke',1),si:[v,T.statue],sek:2.8},{gjør:()=>ny(b,'pekOpp'),si:[b,T.natur],sek:2.4},{si:[d],sek:1.6},{gjør:()=>{ny(v,'pekOpp',1);ny(b,'se')},si:[v,T.snakker],sek:2.6},{gjør:()=>{gå(d,[[1370,96],[1200,112]],-1,'sitte',170)();d.zm=0;ny(v,'stå',-1)},sek:.8}]
    :[{gjør:()=>{ny(v,'stå');gå(d,[[1090,112],[hale(),MHALE[1]+22]],1,'stå')();d.gjør='stå'},sek:1.2,vent:[d],se:1130},
      {gjør:()=>{C.bein='';d.bærer='bein';C.rist=t;C.gap=1;gå(d,[[1060,116],[860,116]],-1,'stå',245)();d.gjør='stå'},sek:.8},{gjør:()=>ny(v,'rope'),si:[v,T.hei],sek:1.9,vent:[d],se:1080},
      {gjør:()=>{a.dir=1;ny(a,'rope');ny(b,'se',-1)},si:[a,T.legg],sek:2.4,se:900},{gjør:()=>{ny(a,'se');gå(d,[[1000,108],[hale(),MHALE[1]+22]],1,'stå',200)();d.gjør='stå'},sek:.8,vent:[d],se:1100},
      {gjør:()=>{C.bein='feil';d.bærer=null;C.rist=t;C.gap=0;gå(d,[[1120,112]],-1)()},sek:1.4},{gjør:()=>ny(v,'tenke'),si:[v,T.nesten],sek:2.8,se:1180}]),
    {gjør:()=>{ny(v,'stå');gå(b,[[1060,92],[900,92]],-1,'snakke')();gå(a,[[760,92]],1,'se')()},sek:.6,vent:[a,b],se:'midt'},
    {si:[b,T.best]},{gjør:()=>{ny(a,'snakke');ny(b,'se')},si:[a,T.svar],sek:2.8}]},
  liv(C,dt){C.åpen=(C.åpen||0)+((C.gap?1:0)-(C.åpen||0))*min(1,dt*6)},
  kø(q,C){const D1=C.ting.dino,u=t-C.rist,r=C.rist&&u<1.3?sin(u*46)*(1-u/1.3):0,x=MDINO,y=-6;return[
    [12,()=>{q.translate(x+r*2.4,y);// Stativ av stål, og så beina
      q.strokeStyle='#5a6268';q.lineWidth=4;for(const X of[-96,18])q.stroke(poly([[X,-206],[X,0]],false));D1.kropp.sett(q,0,0);
      if(C.bein){const e=C.bein==='feil';sett(q,D1.bein,MHALE[0]-x+(e?-2:-6),MHALE[1]-y-(e?52:58)+r,e?-1.1:.55,1,.82)}
      q.translate(-206,-304);q.rotate(r*.05+sin(t*.8)*.004);q.save();q.translate(4,12);q.rotate(-.42*C.åpen-.06);D1.kjeve.sett(q,0,0);q.restore();D1.skalle.sett(q,0,0)}],
    [MSOKKEL[1],()=>{q.translate(MSOKKEL[0],MSOKKEL[1]);C.ting.sokkel.sett(q,0,0,1.1);skygger.push([{x:MSOKKEL[0],y:MSOKKEL[1],dir:1},-60,-8,120,16])}]]},
  over(){g.globalCompositeOperation='lighter';for(const x of[MPORT,330,MKONTAKT,1360])glød('varm',x,-210,150,.1)},
  ferdig(R){fase('inn');R.x=KJ.fra;R.p=1;for(const q of alle())Object.assign(q,{borte:true,vei:[],fart:0,løper:false,svar:0})}};
function museumsskilt(g,Sk){g.fillStyle=Sk('#f4f4f0');g.beginPath();g.roundRect(0,-300,226,96,12);g.fill();g.fillStyle=Sk('#7a4a2a');g.beginPath();g.roundRect(4,-296,218,88,9);g.fill();g.fillStyle=Sk('#f4f4f0');g.fill(poly([[20,-262],[52,-284],[84,-262]]));for(const x of[25,41,57,73])g.fillRect(x,-258,7,30);g.fillRect(20,-226,64,6);g.textAlign='left';g.font='800 25px system-ui,sans-serif';g.fillText('MUSEUM',98,-243)}
