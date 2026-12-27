// Oslo: kjente steder samlet rundt havna. Operaen, festningen og hoppbakken ligger over vannet, Rådhuset og de smale høyhusene bak leiren.
// Vannet, fergen, lyktene og lysene i vinduene er de samme som i byen
const KAI=p=>p==='by'||p==='oslo'||p==='kobenhavn'||p==='hongkong'||p==='london',OSLO={klokke:[436,-352,17],stang:[4,-396],trikkFra:101,MUR:['#d8c08c','#b9785a','#cfc8b8','#8e9aa0','#c99a86','#a9ad92']};
// Høyhus. m er mønsteret på fasaden: rute, stripe, piksel eller glass
function høyhus(g,x,b,h,farge,m,lys,v){const y=-88;vol(g,l=>{const P=rect(x,y-h,b,h,1);l.fillStyle=farge;l.fill(P);atop(l,()=>{korn(l,P,.07,.5);const mørk='#33434f',nx=max(3,Math.round(b/(m==='stripe'?5.4:9))),ny=Math.round(h/12.5),dx=b/nx,dy=h/ny;
    for(let i=0;i<ny;i++)for(let j=0;j<nx;j++){const q=rnd(),X=x+j*dx,Y=y-h+i*dy;let w=dx*.62,H=dy*.62,o=dx*.19;if(m==='piksel'){if(q<.3)continue;if(q>.8){w=dx*.86;o=dx*.07}}if(m==='stripe'){H=dy*.86;w=dx*.5}if(m==='glass'){w=dx*.88;H=dy*.86;o=dx*.06}
      l.fillStyle=rgb(mix(mørk,'#a9c4d2',m==='glass'?rr(.25,.7):rr(0,.4)));l.fillRect(X+o,Y+dy*.16,w,H);if(i<ny-1)lys(X+o,Y+dy*.16,w,H)}
    l.fillStyle='rgba(255,255,255,.14)';l.fill(poly([[x,y-h],[x+b*.5,y-h],[x,y-h*.4]]))})},{r:4,d:.42,l:.35});
  if(v){g.fillStyle='#eef3f8';g.fill(rect(x-1,y-h-2.6,b+2,4,2))}}
function rådhuset(g,lys,v){const T='#96553f',y=-88,mur=(x,b,h,f=T)=>vol(g,l=>{const P=rect(x,y-h,b,h);l.fillStyle=f;l.fill(P);atop(l,()=>{for(let Y=y-h;Y<y;Y+=3)fold(l,[[x,Y],[x+b,Y]],.5,'#3a1810',.24,.3);korn(l,P,.12,.5)})},{r:5,d:.45,l:.32}),
    vin=(x,b,h,n,r,w=5,H=9,til=0)=>{for(let i=0;i<r;i++)for(let j=0;j<n;j++){const X=x+b*(j+.5)/n-w/2,Y=y-h+13+i*16.5;if(Y>y-16||Y+H>y-til)continue;g.fillStyle='#e0cdb4';g.fillRect(X-.9,Y-.9,w+1.8,H+1.8);g.fillStyle='#3b4a56';g.fillRect(X,Y,w,H);lys(X,Y,w,H)}};
  mur(128,54,150);vin(128,54,150,5,8);mur(480,58,150);vin(480,58,150,5,8);mur(262,134,212);vin(268,122,212,9,12);
  // Tårnene er høye og kantete, med en smalere topp
  for(const x of[176,392]){mur(x+5,78,308,'#a05e46');mur(x,88,284);vin(x+4,80,250,6,14)}
  g.fillStyle=v?'#eef3f8':'#5f8a7c';for(const[x,b,h]of[[126,52,150],[482,58,150],[260,136,212],[179,82,308],[395,82,308]])g.fill(rect(x,y-h-3,b,4.4,1));
  // Klokken, og relieffet på midtbygget
  const[a,b,r]=OSLO.klokke;vol(g,l=>{l.fillStyle='#d9b45a';l.fill(el(a,b,r,r));l.fillStyle='#f3ead2';l.fill(el(a,b,r-2,r-2))},{r:2,d:.35,l:.4,drop:1});g.fillStyle='#3a2a22';for(let i=0;i<12;i++)g.fill(el(a+sin(i*pi/6)*(r-4.4),b-cos(i*pi/6)*(r-4.4),i%3?.7:1.4,i%3?.7:1.4));
  vol(g,l=>{l.fillStyle='#c9a45a';l.fill(el(220,-352,11,11));l.fillStyle='#96553f';l.fill(el(220,-352,8,8));l.fillStyle='#c9a45a';l.fill(rect(218.6,-361,2.8,18));l.fill(rect(211,-353.4,18,2.8))},{r:1.4,d:.4,l:.4})}
function operaen(g,lys,v){const M=v?'#f6f9fc':'#eceae4',S=v?'#dfe7ee':'#d3d2cc';
  vol(g,l=>{l.fillStyle='#e3e2de';l.fill(rect(-138,-214,60,50));atop(l,()=>{for(let i=0;i<15;i++)fold(l,[[-136+i*4.2,-214],[-136+i*4.2,-170]],.7,'#8d9196',.4,.4)})},{r:4,d:.32,l:.4});
  // Taket stiger fra vannet til høyre og venstre
  vol(g,l=>{l.fillStyle=M;l.fill(poly([[-296,-114],[-158,-178],[-62,-186],[-24,-117]]));atop(l,()=>{for(let i=0;i<9;i++)fold(l,[[-296+i*32,-114],[-170+i*13,-182]],.6,'#8b9098',.28,.5)})},{r:4,d:.26,l:.4});
  g.save();const G=poly([[-156,-119],[-150,-167],[-66,-176],[-50,-119]]);g.clip(G);let q=g.createLinearGradient(0,-184,0,-118);q.addColorStop(0,'#7f9aa6');q.addColorStop(1,'#33505c');g.fillStyle=q;g.fillRect(-200,-190,160,75);
  // Bølgeveggen av eik innenfor glasset
  g.fillStyle='rgba(190,128,66,.75)';g.fill(sm([[-132,-116],[-130,-154],[-108,-162],[-86,-157],[-80,-116]]));g.fillStyle='rgba(120,72,32,.5)';for(const Y of[-152,-138])g.fillRect(-130,Y+4,46,2);g.restore();
  g.strokeStyle='#eef0ee';g.lineWidth=1.1;for(let i=0;i<=9;i++){const u=i/9;g.stroke(poly([[lerp(-156,-50,u),-119],[lerp(-150,-66,u),lerp(-167,-176,u)]],false))}for(let i=0;i<9;i++)lys(-152+i*10.4,-163,8.8,43,1);
  vol(g,l=>{l.fillStyle=S;l.fill(poly([[-312,-113],[-200,-124],[-24,-123],[-6,-115],[-6,-112.4],[-312,-111.6]]))},{r:1.6,d:.3,l:.4});
  // Folk som går på taket
  for(let i=0;i<9;i++){const u=rnd(),x=lerp(-280,-166,u),Y=lerp(-121,-174,u);g.fillStyle=['#a8413a','#2f4a5c','#d9a441','#4a4a50'][i%4];g.fill(rect(x,Y-5,1.7,4.4,.8));g.fillStyle='#d8a888';g.fill(el(x+.85,Y-6,.9,1))}}
function festningen(g,lys,v){const tak=v?'#eef3f8':'#8c4a38',ir=v?'#dfe9ef':'#5a8474';
  vol(g,l=>{const P=sm([[-484,-114],[-484,-150],[-440,-160],[-380,-156],[-330,-146],[-296,-128],[-286,-114]]);l.fillStyle=v?'#c6ced6':'#8a8880';l.fill(P);atop(l,()=>{korn(l,P,.25,.6);for(let i=0;i<60;i++){const x=rr(-484,-290),y=rr(-156,-116);fold(l,[[x,y],[x+7,y]],.8,'#2c2a28',.35,.5)}})},{r:5,d:.45,l:.3});
  const mur=(x,b,h,f='#cdb48a')=>vol(g,l=>{const P=rect(x,-148-h,b,h+8);l.fillStyle=f;l.fill(P);atop(l,()=>korn(l,P,.16,.5))},{r:3,d:.42,l:.35});
  mur(-452,112,34);mur(-452,24,58);mur(-374,26,64);mur(-346,34,22,'#b98a68');
  vol(g,l=>{l.fillStyle=tak;l.fill(poly([[-432,-181],[-424,-198],[-382,-198],[-372,-181]]));l.fill(poly([[-350,-169],[-343,-182],[-318,-182],[-309,-169]]));l.fillStyle=ir;l.fill(poly([[-455,-205],[-448,-222],[-443,-226],[-440,-246],[-437,-226],[-432,-222],[-425,-205]]));l.fill(poly([[-377,-211],[-370,-226],[-364,-231],[-361,-258],[-358,-231],[-352,-226],[-345,-211]]))},{r:2.6,d:.42,l:.35});
  for(const[x,y]of[[-445,-196],[-436,-196],[-366,-202],[-357,-202],[-420,-172],[-406,-172],[-392,-172],[-338,-162],[-326,-162]]){g.fillStyle='#3d4850';g.fillRect(x,y,4,7);lys(x,y,4,7)}
  for(let i=0;i<9;i++)blob(g,el(rr(-480,-300),-150+rr(-3,6),rr(6,13),rr(4,8)),v?'#eef3f7':'#56694a',.75,2)}
function hoppbakken(g,v){const H='#dfe5e8',p=[[-196,-238,2],[-178,-246,2],[-160,-264,2.2],[-146,-290,2.4],[-137,-318,2.6]];g.save();g.translate(50,0);
  // Unnarennet ligger i lia, med skog på begge sider
  g.fillStyle=rgb(mix(v?'#f6f9fc':'#a9c088',DIS,.25));g.fill(sm([[-199,-236],[-192,-237],[-206,-206],[-222,-180],[-252,-150],[-262,-154],[-236,-182],[-214,-212]]));g.strokeStyle=rgb(mix('#8b979e',DIS,.2));g.lineWidth=.9;for(let i=0;i<7;i++){const u=i/7,x=lerp(-178,-136,u),a=lerp(-246,-316,u**1.4),b=lerp(-170,-137,u);g.stroke(poly([[x,a],[-138,lerp(-226,-296,u)]],false));g.stroke(poly([[x,a],[b,-226]],false))}
  vol(g,l=>{l.fillStyle=H;l.fill(tube(p));l.fill(poly([[-142,-316],[-140,-334],[-126,-336],[-126,-312]]));l.fill(poly([[-139,-316],[-130,-316],[-131,-165],[-138,-165]]));l.fillStyle='#5b7482';l.fill(rect(-139,-331,12,8,1))},{r:2,d:.4,l:.4});g.restore()}
STEDER.oslo={...STEDER.by,
  vann(g,E){const A=c=>hex(c).map((v,i)=>v*E.amb[i]/255),v=L.år==='vinter',r=g.createLinearGradient(0,-118,0,-44);r.addColorStop(0,rgb(mix(E.bunn,A('#5f8a96'),.5)));r.addColorStop(1,rgb(A(v?'#6f8696':'#5d8c98')));g.fillStyle=r;g.fillRect(VX0,-118.5,560,80)},
  fjernt(D,Å){const[C,g]=lagFlate(D),v=Å.snø;BY.vindu=[];const reg=fjern=>(x,y,b,h,stort)=>BY.vindu.push([x,y,b,h,fjern,stort]);g.save();g.translate(BX,G0);g.scale(K,K);
    // Marka: to åser, den bakerste blånet av disen
    const ås=[x=>-196-22*sin(x*.0075+4.4)-7*sin(x*.023)-3*sin(x*.07)-46*Math.exp(-(((x+122)/62)**2)),x=>-150-20*sin(x*.011+1)-6*sin(x*.031)];ås.forEach((f,i)=>{g.fillStyle=rgb(mix(v?['#b9c7d2','#dbe4ec'][i]:mix('#3f5f4c',Å.gress[1],.25),DIS,[.5,.3][i]));g.beginPath();g.moveTo(VX0,-117);for(let x=VX0;x<=150;x+=3)g.lineTo(x,f(x)-rr(0,5));g.lineTo(150,-117);g.fill();if(!i)hoppbakken(g,v)});
    const P=[];for(let i=0;i<46;i++)P.push([rr(VX0,14),rnd()]);P.sort((a,b)=>b[1]-a[1]);for(const[x,q]of P){const y=lerp(-124,ås[1](x)+8,q);g.fillStyle=rgb(mix(['#e9e2d2','#c98a6a','#d9c08a','#efe9dc','#a9b4b4'][floor(rnd()*5)],DIS,.25));g.fillRect(x,y-8,12,9);g.fillStyle=rgb(mix(v?'#f3f6fa':'#6d4238',DIS,.25));g.fill(poly([[x-1.4,y-8],[x+3,y-13],[x+10,y-13],[x+13.4,y-8]]));for(const a of[2,7]){g.fillStyle='#55636b';g.fillRect(x+a,y-5.6,2.6,3.2);if(x>-292&&x<-6?y<-192:x<-476)reg(1)(x+a,y-5.6,2.6,3.2)}blob(g,el(x-6,y-2,6,4),v?'#eef3f7':'#4f6549',.55,2)}
    blob(g,rect(VX0,-160,620,46),DIS,.26,12);festningen(g,reg(1),v);operaen(g,reg(1),v);
    for(const[X,Y,z]of BY.lykt.slice(2)){g.save();g.translate(X,Y);g.scale(z,z);lykt(g,150);g.restore()}
    g.fillStyle=rgb(mix('#77736c',DIS,.2));g.fillRect(VX0,-116,560,1.8);g.restore();
    // Speilbildet i vannet
    g.save();g.beginPath();g.rect(V.x0,G0-114.4*K,1160,84*K);g.clip();g.globalAlpha=v?.34:.46;g.setTransform(1,0,0,1,0,0);const q=D/K,Y=(G0-114.4*K-V.y0)*q;g.translate(0,Y);g.scale(1,-.72);g.drawImage(C,0,Y-240*q,1160*q,240*q,0,-240*q,1160*q,240*q);g.globalCompositeOperation='destination-over';g.globalAlpha=1;g.fillStyle='rgba(190,206,206,.4)';g.fillRect(0,-240*q,1160*q,240*q);g.restore();
    g.save();g.translate(BX,G0);g.scale(K,K);
    [[548,50,226,'#e9e8e4','piksel'],[602,56,302,'#2f3a42','rute'],[662,42,258,'#b7a48e','stripe'],[708,62,334,'#eceae6','piksel'],[774,46,286,'#7f9cab','glass'],[824,84,318,'#cfd2d2','rute']].forEach(([x,b,h,f,m])=>høyhus(g,x,b,h,f,m,reg(0),v));
    rådhuset(g,reg(0),v);hus(g,D,22,-88,78,{n:4,eh:52,farge:OSLO.MUR[0],tak:'sal',mål:.62,nær:1,snø:v,butikk:['BOLLER','#2f6b8f'],lys:reg(0)});
    // Ledningen til trikken
    g.strokeStyle='rgba(40,44,50,.7)';g.lineWidth=.9;g.stroke(poly([[100,-264],[VX1+5,-264]],false));for(const x of[560,770]){g.fillStyle='#3a4248';g.fillRect(x,-276,3,190);g.fillRect(x-18,-270,40,1.6)}
    g.restore();return C},
  bakke(g,D,Å){const v=Å.snø;g.save();g.translate(BX,G0);g.scale(K,K);const kant=poly([[VX0-5,VY1+5],[VX0-5,-46],[-10,-46],[18,-92],[VX1+5,-92],[VX1+5,VY1+5]]);g.fillStyle=v?'#b3bac3':'#8a8a88';g.fill(kant);g.save();g.clip(kant);
    // Store heller av granitt, større mot oss
    for(let y=-92,r=0;y<VY1;r++){const f=(y+138)/138,h=12*f,b=44*f;for(let x=VX0-(r%2?b*.5:0)-rr(0,3);x<VX1;x+=b){if(y<-46&&x+b<-10)continue;const c=mix(mix('#b4b3af','#9c9c9a',rnd()),['#b3aa9e','#9ba3aa'][floor(rnd()*2)],rnd()*.5),sn=v&&rnd()<.6+.3*sin(x*.013+y*.04);g.fillStyle=rgb(sn?mix(c,'#f2f6fb',rr(.6,.95)):tone(c,rr(.93,1.06)));g.fill(rect(x+f*.6,y+f*.5,b-f*1.2,h-f,f));g.fillStyle='rgba(255,250,236,.14)';g.fillRect(x+f,y+f*.6,b-f*2.2,h*.14)}y+=h}
    korn(g,kant,.07,.8);
    for(let i=0;i<60;i++){const y=rr(-60,VY1),z=(y+138)/138;blob(g,el(rr(VX0,VX1),y,rr(40,110)*z,rr(4,11)*z),v?['#ffffff','#9fb0c4'][i%2]:i%3?'#2c2a2c':'#f2e6cc',v?.4:.1,7*z)}
    // Skinnene
    for(const y of[-87,-81])for(const[d,f]of[[0,'#4a4c50'],[1.2,'#c3c8cc']]){g.fillStyle=f;g.fillRect(24,y+d,VX1,d?.8:1.6)}
    if(!v)for(const x of[-62,806])blob(g,poly([[x,-30],[x+7,-30],[x+(x<0?-16:26),66],[x+(x<0?-26:16),66]]),'#f1ede0',.55,.5);
    // Brygga av tre langs kanten
    vol(g,l=>{for(let x=VX0-6;x<-22;x+=9.4){l.fillStyle=rgb(tone(v?'#dbe2ea':'#a98a68',rr(.86,1.08)));l.fill(poly([[x,-50],[x+8.6,-50],[x+8.6-1.4*(x+230)*-.012,-22],[x-1.4*(x+230)*-.012,-22]]))}},{r:1.2,d:.35,l:.35,drop:1});g.restore();
    vol(g,l=>{l.fillStyle=v?'#dfe5ec':'#7d6348';l.fill(rect(VX0-6,-52,VX0*-1-12,5,1));for(let i=0;i<5;i++){const y=-50-i*9;l.fillStyle=rgb(tone(v?'#dfe5ec':'#a8a49c',rr(.9,1.04)));l.fill(poly([[-14+i*6,y],[-6+i*6,y],[0+i*6,y-8.4],[-8+i*6,y-8.4]]))}},{r:1.4,d:.4,l:.4});
    for(const x of[-452,-150]){blob(g,el(x+3,-39,13,3),'#0c0c10',.6,2);vol(g,l=>{l.fillStyle='#2b2f33';l.fill(rect(x-6,-60,12,21,2));l.fill(rect(x-10,-64,20,7,3))},{r:3,d:.5,l:.45})}
    for(const[X,Y]of BY.lykt.slice(0,2)){blob(g,el(X+4,Y,15,3.4),'#0c0c10',.6,2);sprite(40,340,D,20,330,l=>lykt(l,-BY.topp)).sett(g,X,Y)}
    g.restore()},
  luft(g,E){const A=c=>hex(c).map((v,i)=>v*E.amb[i]/255),n=E.lampe,m=minutt(),lyst=S=>{const nr=E.amb.map(v=>v>>3).join();if(S.nr!==nr){S.nr=nr;S.lys=lys1(S,E.amb)}return S.lys};STEDER.by.luft(g,E);
    // Trikken kommer fram bak hjørnet, kjører forbi og kommer tilbake
    const T=TING.trikk,u=t%84,fram=u<42,Z=.82,q=(u%42)*98-600,x=fram?q+OSLO.trikkFra-40:VX1+40-q-574;if(T&&x<VX1+30&&x+574>OSLO.trikkFra){g.save();g.beginPath();g.rect(OSLO.trikkFra,-330,VX1,250);g.clip();const l=lyst(T);g.translate(x,-82);g.scale(Z,Z);g.drawImage(l.u,-10,-222,720,230);if(n>.05){g.globalCompositeOperation='lighter';for(const r of T.ruter){g.fillStyle=rgb('#ffdf9c',n*.75);g.fillRect(...r)}const X=fram?694:4;g.fillStyle=rgb('#fff3cf',n);g.fill(el(X,-52,4,5))}g.restore()}
    // Rådhusklokken går riktig
    const[a,b,r]=OSLO.klokke;g.lineCap='round';g.strokeStyle=rgb(A('#2c201c'));for(const[v,L,w]of[[m/720*2*pi,r*.46,2],[m/60*2*pi,r*.72,1.2]]){g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(a+sin(v)*L,b-cos(v)*L);g.stroke()}
    if(n>.05){g.save();g.globalCompositeOperation='lighter';g.fillStyle=rgb('#ffdc9a',n*.4);g.fill(el(a,b,r-1,r-1));g.restore()}
    // Flagget er oppe fra morgenen til solen går ned, senest klokken ni om kvelden
    flagg(g,A,...OSLO.stang,n<.3&&m>=480&&m<1260);
    // Badstuen som flyter ved brygga, og en som tar seg en dukkert
    const B=TING.badstue;if(B){const by=-47+sin(t*.8)*.9,l=lyst(B);g.drawImage(l.u,-262-70,by-112,140,120);for(let i=0;i<6;i++){const w=(t*.16+i/6)%1;g.fillStyle=rgb(mix(E.bunn,'#ffffff',.5),.32*sin(w*pi));g.fill(el(-238+w*16+sin(w*7+i)*3,by-104-w*52,3+w*9,2.6+w*7))}if(n>.05){g.save();g.globalCompositeOperation='lighter';g.fillStyle=rgb('#ffb765',n*.8);g.fillRect(-304,by-54,38,24);g.fillStyle=rgb('#ffb765',n*.22);g.fillRect(-300,by+1,30,9);g.restore()}}
    if(E.dag>.25){const w=t*.24,sx=-168+cos(w)*20,sy=-64+sin(t*1.7)*.8;g.strokeStyle=rgb(mix(E.bunn,'#ffffff',.5),.5);g.lineWidth=.8;for(const r of[7,11]){g.beginPath();g.ellipse(sx,sy+1,r,r*.26,0,0,2*pi);g.stroke()}g.fillStyle=rgb(A('#e0ac8a'));g.fill(rect(sx-3.4,sy-8,6.8,9,3));g.fillStyle=rgb(A('#d8432f'));g.beginPath();g.ellipse(sx,sy-6.4,3.9,3.6,0,pi,2*pi);g.fill()}}};
// Flaggstang med norsk eller dansk flagg. Flagget følger den samme bølgen i alle feltene
function flagg(g,A,X,Y,oppe,dansk){g.fillStyle=rgb(A('#eeeeea'));g.fillRect(X-1.3,Y,2.6,-Y-60);g.fillStyle=rgb(A('#d9b45a'));g.fill(el(X,Y-1.6,2.8,2.8));if(!oppe)return;
  const B=66,H=48,p=(u,v)=>[X-1.5-u*B,Y+3+sin(u*5.4-t*3.4)*3.6*u+u*3+v*H],flate=(c,a,b,e,f)=>{const o=[];for(let i=0;i<=12;i++)o.push(p(lerp(a,b,i/12),e));for(let i=12;i>=0;i--)o.push(p(lerp(a,b,i/12),f));g.fillStyle=c;g.fill(poly(o))},hv=rgb(A('#f7f7f4')),bl=rgb(A('#1f3f7a'));flate(rgb(A('#c8303a')),0,1,0,1);
  if(dansk){flate(hv,12/37,16/37,0,1);flate(hv,0,1,12/28,16/28)}else{flate(hv,6/22,10/22,0,1);flate(hv,0,1,6/16,10/16);flate(bl,7/22,9/22,0,1);flate(bl,0,1,7/16,9/16)}
  const q=g.createLinearGradient(X,0,X-B,0);for(let i=0;i<=10;i++){const c=cos(i*.54-t*3.4);q.addColorStop(i/10,c>0?`rgba(255,255,255,${c*.13})`:`rgba(20,10,30,${-c*.2})`)}flate(q,0,1,0,1)}
// Blå trikk i tre ledd
function lagTrikk(k){const R=[],S=sprite(720,230,k,10,222,g=>{for(const x of[70,150,320,380,550,630]){g.fillStyle='#15171a';g.fill(el(x,-13,13,13));g.fillStyle='#5a6066';g.fill(el(x,-13,6,6))}g.fillStyle='#1d2126';g.fill(rect(24,-24,652,12));
    for(const x of[228,466]){g.fillStyle='#23272c';g.fillRect(x-7,-180,14,164)}
    vol(g,l=>{l.fillStyle='#2867ad';l.fill(sm([[0,-26],[2,-96],[14,-166],[34,-184],[120,-186],[222,-186],[222,-20],[110,-20],[12,-20]].flatMap((p,i)=>i>3?[p,p]:[p])));l.fill(rect(234,-186,226,166,3));l.fill(sm([[700,-26],[698,-96],[686,-166],[666,-184],[580,-186],[472,-186],[472,-20],[590,-20],[688,-20]].flatMap((p,i)=>i>3?[p,p]:[p])));atop(l,()=>{l.fillStyle='#e9ecec';l.fillRect(0,-86,700,7);l.fillStyle='#1b4a82';l.fillRect(0,-44,700,30);l.fillStyle='#cfd6da';l.fillRect(0,-188,700,12)})},{r:7,d:.42,l:.4});
    const rute=(x,b,h=66)=>{g.fillStyle='#10161b';g.fill(rect(x-2,-164,b+4,h+4,5));const q=g.createLinearGradient(x,-164,x+b,-98);q.addColorStop(0,'#8ea9b6');q.addColorStop(1,'#33444f');g.fillStyle=q;g.fill(rect(x,-162,b,h,4));R.push([x,-162,b,h])};
    for(const[x,b]of[[14,30],[52,48],[164,48],[244,44],[352,46],[406,44],[486,48],[598,48],[654,30]])rute(x,b);for(const x of[108,298,542]){rute(x,20,118);rute(x+24,20,118)}
    vol(g,l=>{l.fillStyle='#aeb6bb';for(const x of[60,290,560])l.fill(rect(x,-198,84,12,3))},{r:2,d:.4,l:.4});g.strokeStyle='#3a4046';g.lineWidth=2.2;g.stroke(poly([[330,-198],[356,-208],[338,-222]],false));g.lineWidth=3;g.stroke(poly([[322,-222],[356,-222]],false));
    for(const x of[5,695]){g.fillStyle='#f4efdc';g.fill(el(x,-52,4,5))}});S.ruter=R;return S}
function lagOsloting(k){lagByting(k);delete TING.snekke;TING.trikk=lagTrikk(k*.72);
  TING.badstue=sprite(140,120,k,70,112,g=>{vol(g,l=>{l.fillStyle='#6a6e70';l.fill(rect(-66,-6,132,9,3));l.fillStyle='#b58a5a';l.fill(rect(-68,-11,136,6,1))},{r:2,d:.45,l:.4});vol(g,l=>{l.fillStyle='#34383a';l.fill(rect(20,-108,8,34,1));l.fill(rect(17,-110,14,4,1))},{r:2,d:.4,l:.4});
    vol(g,l=>{const P=poly([[-50,-11],[-50,-72],[36,-84],[36,-11]]);l.fillStyle='#a8713f';l.fill(P);atop(l,()=>{for(let x=-50;x<37;x+=5)fold(l,[[x,-90],[x,-8]],.8,'#3a1c0c',.55,.4);korn(l,P,.15,.5)});l.fillStyle='#2c3134';l.fill(poly([[-56,-70],[42,-84],[42,-89],[-56,-75]]))},{r:3,d:.42,l:.35});
    g.fillStyle='#2b1d14';g.fill(rect(-44,-58,42,28,1));const q=g.createLinearGradient(-44,-58,-4,-30);q.addColorStop(0,'#d9a262');q.addColorStop(1,'#6a4326');g.fillStyle=q;g.fill(rect(-42,-56,38,24));g.fillStyle='#7d4e2a';g.fill(rect(8,-60,20,49,1));g.fillStyle='#e9dcc0';g.fill(rect(11,-54,14,14,1));
    g.strokeStyle='#c9ccca';g.lineWidth=1.4;g.stroke(poly([[52,-11],[52,-34],[62,-34],[62,6]],false));g.stroke(poly([[52,-3],[62,-3]],false))});
  // Måken i historien om den siste bollen, og bollen
  const kropp=g=>{vol(g,l=>{l.fillStyle='#f4f4f0';l.fill(sm([[-22,-13],[-8,-19],[8,-19],[14,-27],[21,-29],[26,-24],[24,-17],[16,-9],[2,-5],[-12,-7]]));atop(l,()=>blob(l,sm([[-26,-15],[-8,-20],[6,-17],[-4,-10],[-24,-10]]),'#9aa5ae',1,1.4))},{r:3,d:.32,l:.35});g.fillStyle='#22262a';g.fill(poly([[-32,-14],[-20,-15],[-20,-11]]));g.fillStyle='#e8a92e';g.fill(poly([[25,-25],[35,-22],[33,-20],[24,-20]]));g.fillStyle='#16181a';g.fill(el(20.6,-24.4,1.2,1.2))};
  TING.måke=sprite(80,50,k,38,40,g=>{g.strokeStyle='#e0912e';g.lineWidth=1.6;for(const x of[-1,5])g.stroke(poly([[x,-7],[x,0],[x+4,0]],false));kropp(g)});TING.måkekropp=sprite(80,50,k,38,40,kropp);
  TING.bordTomt=sprite(110,104,k,55,98,g=>bord(g,0,0,1));TING.bolle=sprite(34,22,k,17,17,g=>{vol(g,l=>{l.fillStyle='#eef0ee';l.fill(el(0,0,14,3.4))},{r:1,d:.3,l:.3});vol(g,l=>{l.fillStyle='#b8722f';l.fill(sm([[-9,-1],[-10,-7],[-4,-12],[4,-12],[10,-7],[9,-1],[0,1]]));atop(l,()=>{fold(l,[[-6,-8],[0,-10.4],[6,-8]],1.6,'#f3dfae',.8,.7);for(const[x,y]of[[-4,-5],[2,-7],[5,-4]]){l.fillStyle='#3a1a12';l.fill(el(x,y,1,1))}})},{r:3,d:.45,l:.4})})}
// Måken kommer seilende, lander på bordet, tar bollen og drar
function tegnMåke(q){const b=HIST,u=b?.måke?t-b.måke:-1,f=fs(47),bx=334,by=47-64*f;if(b?.h.viser==='bolle'&&u<2.7)TING.bolle.sett(q,bx,by,f);if(u<0||u>5.6)return;
  const inn=kl(0,1.7,u),ut=max(0,u-2.9),sitt=u>1.7&&u<2.9,x=u<2.9?lerp(-330,bx-32,inn):bx-32+ut*150+ut*ut*66,y=u<2.9?lerp(-330,by,inn)-sin(inn*pi)*-26:by-ut*70-ut*ut*36,z=1.25*f;q.save();q.translate(x,y);
  if(sitt){q.save();const n=sin(kl(2.1,2.7,u)*pi)*.42;q.rotate(n);TING.måke.sett(q,0,0,z);q.restore()}else{q.rotate(u<2.9?.12:-.22);TING.måkekropp.sett(q,0,0,z);const v=sin(t*(u<2.9?9:15))*(u<1.2?.5:1);q.scale(z,z);for(const[s,c]of[[1,'#8d98a2'],[-1,'#b4bec6']]){q.fillStyle=c;q.fill(sm([[-8,-16],[4,-17],[2-s*4,-24-v*22],[-12-s*8,-28-v*34],[-22-s*6,-24-v*32],[-14,-18-v*8]]))}}
  if(u>=2.7){q.setTransform(q.getTransform());q.scale(sitt?z:1,sitt?z:1);q.fillStyle='#b8722f';q.fill(el(36,-17,8,6.4));q.fillStyle='rgba(255,226,170,.5)';q.fill(el(34,-20,4,2))}q.restore()}
