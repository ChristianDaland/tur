// Takluken: de har glemt å lukke den, og på motorveien blåser den av. Hullet må tettes, og det eneste som er stort nok, er hatten hennes.
// reise.js pakker leiren, kjører ut og kommer hjem igjen. Alt mellom er her. X er hvor midten av bilen er langs veien, i cm
UTFLUKT.luke={navn:['Takluken','The roof hatch'],når:['kaffe','jobb','bål','kveldskode'],krav:'jord',uten:'telt',tur:true};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.luke;
const LUKEORD=[{fint:'Så fint det går på motorveien!',klapre:'Klapre, klapre …',hva:'Hva er det som klaprer?',svisj:'SVISJ!',lukket:'Lukket du takluken?',trodde:'Nei … jeg trodde du gjorde det.',borte:'Den er borte vekk!',regn:'Og nå begynner det å regne!',snø:'Og nå begynner det å snø!',tette:'Vi må tette hullet.',stor:'Hvor stor er hatten din?',nei:'Nei! Ikke den!',passer:'Den passer perfekt!',min:'Hatten min …',kler:'Den kler bilen.'},
  {fint:'Lovely day for the motorway!',klapre:'Rattle, rattle …',hva:'What is that rattling?',svisj:'WHOOSH!',lukket:'Did you close the hatch?',trodde:'No … I thought you did.',borte:'It is gone!',regn:'And now it is starting to rain!',snø:'And now it is starting to snow!',tette:'We must plug the hole.',stor:'How big is your hat?',nei:'No! Not that one!',passer:'A perfect fit!',min:'My hat …',kler:'It suits the van.'}];
// Hvor luken er på taket. Høyden måles på tegningen av bilen, for den er ikke lik for bobil, campingvogn og bil
function lukested(){if(lukested.L===L)return lukested.p;const x=232,C=L.bil,X=Math.round((x-KJ.boks[0])*D),d=C.getContext('2d').getImageData(max(0,min(C.width-1,X)),0,1,C.height).data;let y=0;while(y<C.height-1&&d[y*4+3]<128)y++;lukested.L=L;return lukested.p=[x,KJ.boks[1]+y/D+1]}
const TAKLUKE={};function lagLuketing(){if(TAKLUKE.L===L)return;TAKLUKE.L=L;const før=seed,k=min(3.4,max(1.4,D*1.2));seed=61;
  TAKLUKE.lem=sprite(84,24,k,6,17,g=>{vol(g,l=>{l.fillStyle='#e6ebec';l.fill(sm([[0,0],[2,-9],[14,-13],[56,-13],[68,-9],[70,0]]));atop(l,()=>{blob(l,el(34,-9,24,3),'#9fc2cf',.8,2)})},{r:2,d:.4,l:.5});g.fillStyle='#33383c';g.fill(rect(-2,-2.4,74,3.6,1.4))});
  TAKLUKE.hull=sprite(90,14,k,45,10,g=>{vol(g,l=>{l.fillStyle='#3a4045';l.fill(rect(-38,-6,76,8,2))},{r:1.4,d:.4,l:.4});g.fillStyle='#14110f';g.fill(rect(-33,-6.4,66,3,1))});
  // Den store stråhatten: bred brem, bånd og blomster
  TAKLUKE.hatt=sprite(230,100,k,115,74,g=>{const strå=(l,P)=>atop(l,()=>{for(let i=0;i<240;i++){const x=rr(-106,106),y=rr(-64,14);l.strokeStyle=rgb(i%2?'#b98a3e':'#fff0c0',.35);l.lineWidth=.7;l.beginPath();l.moveTo(x,y);l.lineTo(x+rr(5,11),y+rr(-1.6,1.6));l.stroke()}});
    vol(g,l=>{l.fillStyle='#e9c878';l.fill(sm([[-104,-2],[-70,-12],[0,-16],[70,-12],[104,-2],[76,9],[0,14],[-76,9]]));strå(l)},{r:5,d:.42,l:.45});
    vol(g,l=>{l.fillStyle='#e9c878';l.fill(sm([[-44,-6],[-43,-36],[-34,-54],[0,-62],[34,-54],[43,-36],[44,-6],[0,0]]));strå(l);atop(l,()=>{l.fillStyle='#b5322b';l.beginPath();l.moveTo(-60,-24);l.quadraticCurveTo(0,-14,60,-24);l.lineTo(60,-6);l.quadraticCurveTo(0,4,-60,-6);l.fill()})},{r:6,d:.45,l:.45});
    for(const[x,y,r,f]of[[16,-20,8,'#fbe9ef'],[30,-25,7,'#f0c331'],[28,-13,6.4,'#e78aa0'],[41,-17,5.6,'#fbe9ef']]){vol(g,l=>{l.fillStyle=f;for(let i=0;i<6;i++)l.fill(el(x+cos(i*1.047)*r*.55,y+sin(i*1.047)*r*.5,r*.44,r*.4))},{r:1,d:.3,l:.5});g.fillStyle='#8a5a1c';g.fill(el(x,y,r*.24,r*.22))}vol(g,l=>{l.fillStyle='#5f8a4a';l.fill(el(8,-12,7,3,-.5));l.fill(el(50,-24,7,3,-.6))},{r:1,d:.4,l:.4})});
  TAKLUKE.biler=['#2f6fa8','#c8402f','#e9e7df','#3d5a4a'].map(f=>sprite(440,150,k*.7,220,140,g=>{g.fillStyle='#17191c';for(const x of[-130,132])g.fill(el(x,-30,33,33));vol(g,l=>{l.fillStyle=f;l.fill(sm([[-206,-34],[-208,-72],[-190,-84],[-128,-90],[-82,-126],[10,-130],[62,-120],[108,-88],[184,-76],[206,-58],[206,-34],[120,-26],[-120,-26]]))},{r:7,d:.5,l:.45});g.fillStyle='#24323a';g.fill(sm([[-112,-90],[-76,-118],[-26,-121],[-26,-90]]));g.fill(sm([[-16,-90],[-16,-121],[12,-121],[52,-112],[86,-90]]));g.fillStyle='#17191c';for(const x of[-130,132])g.fill(el(x,-30,30,30));g.fillStyle='#b9bfc3';for(const x of[-130,132])g.fill(el(x,-30,18,18));g.fillStyle='#ffe9a8';g.fill(el(196,-62,7,6));g.fillStyle='#d0392e';g.fill(el(-204,-66,4,8))}));seed=før}
function lagLuke(){VEI.kø.push(lagLuketing,()=>{const i=AVT.findIndex(a=>['dame','jente'].includes(a.kjønn)),W=i<0?1:i,M='p'+(1-W),P=PERS[M],k=TAKLUKE.lem.k;
  // Den som stikker hodet opp av luken, i tre utgaver
  REISE.luke={W:'p'+W,M,z:1.06*A[M].sk,X:0,v:0,i:-1,u:0,opp:0,mål:0,mann:['undring','','latter'].map((u,j)=>sprite(110,140,k,55,136,g=>{g.translate(0,84);tegnPerson(g,P,{vis:'front',h:[0,-90],l:0,n:j===2?[-34,-150]:[-31,-104],f:[31,-104],nf:1,ff_:1,fn:[-9,-9],ff:[9,-9],u})}))}})}
function startLuke(){while(VEI.kø.length)VEI.kø.shift()();const R=REISE,C=R.luke,{sjåfør:S,pass:P}=R,{M,W}=C,O1=LUKEORD[NB()],fjes=(a,b)=>()=>{R.fjes=[a,b];lagBilbilde()};fase('luke');sier=[];
  C.steg=[{fart:1750,sek:9.6,si:[[1.9,P,O1.fint],[4.9,'tak',O1.klapre],[7,P,O1.hva]],ved:[[4.3,()=>{C.klaprer=t}]]},
    {gjør(){C.av=t;C.avX=C.X;fjes('undring','undring')()},fart:1750,sek:7.4,si:[[.1,'tak',O1.svisj],[1.9,P,O1.lukket],[4.3,S,O1.trodde]]},
    {gjør(){C.P=C.X+1750*1.25+KJ.lengde/2+130},fart:0,sek:6.9,si:[[4.5,M,O1.borte]],ved:[[3.5,()=>{R.oppe=M;fjes('undring','undring')();C.mål=1;C.u0=0}]]},
    {gjør(){C.regner=t},fart:0,sek:5.8,si:[[.7,W,snøvær()?O1.snø:O1.regn],[3.4,M,O1.tette]]},
    {fart:0,sek:5,si:[[.2,M,O1.stor],[2.7,W,O1.nei]],ved:[[.1,()=>{C.u0=1}]]},
    {gjør(){C.mål=0},fart:0,sek:5.4,si:[[1.9,M,O1.passer]],ved:[[.8,()=>{C.hatt='hode';C.mål=1;C.u0=2}],[4.1,()=>{C.mål=0}]]},
    {gjør(){C.hatt='tak';R.hatt=1;R.oppe=null;fjes(W===S?'ned':'latter',W===P?'ned':'latter')()},fart:1550,hjem:7.6,si:[[2,W,O1.min],[4.5,M,O1.kler]]}];C.i=-1;lukesteg()}
function lukesteg(){const C=REISE.luke,S=C.steg[++C.i];C.u=C.sagt=C.gjort=0;S?.gjør?.()}
function lukeliv(dt){const R=REISE,C=R.luke,S=C.steg[C.i];C.u+=dt;
  if(C.sagt<S.si.length&&C.u>=S.si[C.sagt][0]){const[,a,s]=S.si[C.sagt++];sier=[{a,tekst:s,til:t+1.5+s.length*.04}]}
  if(S.ved&&C.gjort<S.ved.length&&C.u>=S.ved[C.gjort][0])S.ved[C.gjort++][1]();
  C.v=S.fart>C.v?min(S.fart,C.v+620*dt):max(S.fart,C.v-700*dt);C.X+=C.v*dt;R.fart=C.v;C.opp+=(C.mål-C.opp)*min(1,dt*6.5);
  // Hatten blir liggende på taket når han dukker ned igjen
  if(C.hatt==='hode'&&!C.mål&&hattY()>=lukested()[1]-1){C.hatt='tak';R.hatt=1}
  R.slør=max(C.i?0:1-kl(0,.8,C.u),S.hjem?kl(S.hjem,S.hjem+.7,C.u):0);
  if(S.hjem){if(C.u>S.hjem+.8){R.fjes=null;lagBilbilde();sier=[];STOPP.museum.ferdig(R)}return}
  if(C.u>=S.sek)lukesteg()}
const mannY=()=>{const C=REISE.luke;return lukested()[1]+(1-C.opp)*122*C.z},hattY=()=>mannY()-92*REISE.luke.z;
const lystLuke=(n,i,am)=>{const k=n+(i??''),nr=am.map(v=>v>>3).join(),S1=i==null?TAKLUKE[n]:n==='mann'?REISE.luke.mann[i]:TAKLUKE[n][i],c1=TAKLUKE['lys'+k];if(c1?.nr===nr&&c1.S===S1)return c1;const u=lystBilde(S1,am);return TAKLUKE['lys'+k]=Object.assign(u,{nr,S:S1})};
const lystBilde=(S1,am)=>{const q=lys1(S1,am),b=S1.width/S1.k,h1=S1.height/S1.k;return{sett(G,x,y,s1=1,flip){G.save();G.translate(x,y);G.scale(flip?-s1:s1,s1);G.drawImage(q.u,-S1.ox,-S1.oy,b,h1);G.restore()}}};
// Det som er på taket i leiren: luken på gløtt når de pakker, og hatten når de kommer hjem. Der trekker hun den ned til seg igjen
function takting(q,E){const R=REISE;if(R?.tøm!=='luke')return;lagLuketing();const[x,y]=lukested(),am=E.amb,X=x+R.x,Y=y+(R.fart>5?hump():0);if(R.hatt){if(R.fase!=='inn'&&R.fase!=='opp')return;const ned=R.fase==='opp'?kl(2.4,3.3,R.u):0;if(ned>=1)return;q.save();q.beginPath();q.rect(X-200,Y-300,400,302);q.clip();q.globalAlpha=1-kl(.7,1,ned);lystLuke('hatt',null,am).sett(q,X,Y-4+ned*80);q.restore();return}
  if(R.fase!=='pakk'&&R.fase!=='ut')return;q.save();q.globalAlpha=R.fase==='pakk'?kl(0,.8,R.u):1;lystLuke('hull',null,am).sett(q,X,Y);q.translate(X-35,Y-5);q.rotate(-.42-sin(t*3)*.03*(R.fase==='ut'?2:1));lystLuke('lem',null,am).sett(q,0,0);q.restore()}

// ---- Motorveien ----
// Det flate landet bak veien, som også melketuren bruker. cam er midten av bildet, og B og z er hvor veien ligger og hvor stort alt er
function flattland(E,C,B,z,cam){const am=E.amb,v=VEI.v,Å=VEI.Å,Af=c=>hex(c).map((q,i)=>q*am[i]/255),Ac=(c,a)=>rgb(Af(c),a),Sk=c=>rgb(mix(Af(c),c,E.lampe*.6));
  const sx=w/2,xl=cam-sx/z,xr=xl+w/z,W=xr-xl,yb=(h-B.y)/z,yt=-B.y/z,km=cam,gå=(par,gap,f)=>{const o=km*(1-par);for(let i=floor((xl-o)/gap)-1;i<(xr-o)/gap+1;i++)f(i*gap+o,i)};
  g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';himmel(g,w,h,E,B.y-125*z);g.setTransform(z*dpr,0,0,z*dpr,(sx-cam*z)*dpr,B.y*dpr);g.lineCap=g.lineJoin='round';
  const nr=am.map(q=>q>>3).join(),T=C.nr===nr?C.tre:(C.nr=nr,C.tu=VEI.tust.map(c=>lys1(c,am)),C.tre=VEI.tre.map(c=>lys1(c,am))),by=KAI(VEI.sted),tk=VEI.tre[0].width/(by?180:VEI.sted==='skog'?270.4:150),T1=by?[6]:VEI.sted==='skog'?[0,1,3]:[0,1],
    tre=(L1,x,y,s1,k)=>{g.save();g.translate(x,y);g.scale(s1,s1);g.drawImage(L1.u,-L1.ox,-L1.oy,L1.W/k,L1.H/k);g.restore()};
  // Flatt land med vindmøller, jorder og gårder
  g.fillStyle=rgb(mix(Af(v?'#a9bac9':'#5f7f74'),E.bunn,.5));g.beginPath();g.moveTo(xl,-112);for(let x=xl;x<=xr+20;x+=20){const X=(x-km*.96)*.004;g.lineTo(x,-136-15*sin(X)-9*sin(X*2.7+1))}g.lineTo(xr+20,-112);g.fill();
  g.strokeStyle=rgb(mix(Af('#f2f3f0'),E.bunn,.25));gå(.07,300,(x,i)=>{const H=110+30*hash(i,3);g.lineWidth=3.4;g.stroke(poly([[x,-130],[x,-130-H]],false));g.lineWidth=2.4;for(let j=0;j<3;j++){const a=t*1.1+i+j*pi*2/3;g.stroke(poly([[x,-130-H],[x+cos(a)*42,-130-H+sin(a)*42]],false))}});
  const gr=v?'#e6edf5':mix(Å.gress[0],Å.gress[1],.6);g.fillStyle=Ac(gr);g.fillRect(xl,-124,W,yb+140);
  gå(.22,620,(x,i)=>{g.fillStyle=Ac(v?['#f4f8fc','#dbe5ef'][i&1]:VEI.år==='høst'?['#c9a55a','#8a7a4a','#a98f52'][(i%3+3)%3]:['#e6c93a','#8fae4e','#d8c77a'][(i%3+3)%3]);g.fill(poly([[x,-122],[x+420,-122],[x+560,-106],[x-90,-106]]))});
  gå(.3,1500,(x,i)=>{g.fillStyle=Ac('#f1ece0');g.fillRect(x,-158,150,50);g.fillStyle=Ac(v?'#eef3f8':'#a8432f');g.fill(poly([[x-10,-156],[x+20,-192],[x+130,-192],[x+160,-156]]));g.fillStyle=rgb(E.lampe>.2?'#ffd48c':mix(Af('#3d4d50'),E.bunn,.1));for(const q of[24,62,104])g.fillRect(x+q,-142,16,16);g.fillStyle=Ac('#8a3a2c');g.fillRect(x+164,-148,84,40);g.fillStyle=Ac(v?'#eef3f8':'#5f6468');g.fill(poly([[x+156,-146],[x+176,-176],[x+238,-176],[x+256,-146]]))});
  gå(.5,360,(x,i)=>{if(hash(i,2)<.6)tre(T[T1[floor(hash(i,7)*T1.length)]],x+hash(i,4)*200,-98,.34+hash(i,5)*.14,tk)});
  return{am,v,Å,Af,Ac,Sk,sx,xl,xr,W,yb,yt,km,gå,T,T1,tk,tre}}
function tegnLuke(E){const R=REISE,C=R.luke,B=bromål(),z=B.z,l=KJ.lengde,m=(KJ.start||0)+l/2,{am,v,Af,Ac,Sk,sx,xl,xr,W,yb,km,T,T1,tk,tre}=flattland(E,C,B,z,C.X);
  // Veien den andre veien, langt bak
  g.fillStyle=Ac(v?'#7f868d':'#66666a');g.fillRect(xl,-96,W,13);g.fillStyle=Ac('#e9e7df');for(let x=floor(xl/260)*260;x<xr;x+=260)g.fillRect(x,-90,120,1);
  const bil=(i,x,y,s1,flip)=>lystLuke('biler',i,am).sett(g,x,y,s1,flip),rundt=(a,T2)=>((a%T2)+T2)%T2-T2/2;
  for(let i=0;i<5;i++){const x=C.X+rundt(i*1000+hash(i,8)*500-t*1300-C.X*.72,5000);if(x>xl-200&&x<xr+200){bil((i*3+1)%4,x,-86,.42,true);if(E.lampe>.1){g.globalCompositeOperation='lighter';g.globalAlpha=E.lampe;g.drawImage(GLØD.gul,x-84-30,-112-30,60,60);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}}
  for(let i=floor(xl/470)-1;i<xr/470+1;i++){const x=i*470+hash(i,4)*240;if(hash(i,9)>.45&&abs(x-(C.P||-9e9))>360)tre(T[T1[floor(hash(i,6)*T1.length)]],x,-76,.6+hash(i,5)*.26,tk)}
  // Kjørebanen med autovern
  g.fillStyle=Ac(v?'#8f979f':'#8a8378');g.fillRect(xl,-62,W,116);g.fillStyle=Ac(v?'#6b7178':'#4f4f53');g.fillRect(xl,-60,W,108);if(v){g.fillStyle=Ac('#c9d2db','.6');for(const y of[-44,20])g.fillRect(xl,y,W,7)}
  g.fillStyle=Ac('#e9e7df');g.fillRect(xl,-56,W,2);g.fillRect(xl,39,W,3);for(let x=floor(xl/420)*420;x<xr;x+=420)g.fillRect(x,-26,170,2.6);
  g.strokeStyle=Ac('#9aa1a5');g.lineWidth=5;for(let x=floor(xl/200)*200;x<xr;x+=200)g.stroke(poly([[x,-62],[x,-84]],false));g.strokeStyle=Ac('#c6cccf');g.lineWidth=9;g.stroke(poly([[xl,-84],[xr,-84]],false));g.strokeStyle=Ac('#8b9296');g.lineWidth=1.6;g.stroke(poly([[xl,-83],[xr,-83]],false));
  const skilt=(x,f)=>{if(x<xl-900||x>xr+300)return;g.save();g.translate(x,-66);f();g.restore()},stolpe=(x,H)=>{g.fillStyle=Sk('#8d9499');g.fillRect(x-4,-H,8,H+2)},tavle=(y,b,H)=>{g.fillStyle=Sk('#f4f4f0');g.fill(rect(0,y,b,H,10));g.fillStyle=Sk('#1f5fa8');g.fill(rect(4,y+4,b-8,H-8,8));g.fillStyle=g.strokeStyle=Sk('#f4f4f0')},navn=O.steder[SET.plass];
  g.textAlign='left';skilt(4300,()=>{g.font='700 46px system-ui,sans-serif';const nb=g.measureText(navn).width+150;stolpe(40,470);stolpe(nb-40,470);tavle(-560,nb,96);g.lineWidth=8;g.stroke(new Path2D('M42 -490v-44M26 -518l16 -16l16 16'));g.fillText(navn,86,-497)});
  if(C.P)skilt(C.P,()=>{stolpe(60,300);tavle(-400,120,120);g.font='800 92px system-ui,sans-serif';g.textAlign='center';g.fillText('P',60,-308);g.textAlign='left'});
  // De andre bilene kjører forbi i den andre filen
  for(let i=0;i<3;i++){const x=C.X+rundt(i*2100+t*2150-C.X,6300);if(x>xl-400&&x<xr+400){bil((i*2+(i>1))%4,x,-34,.84);if(E.lampe>.1){g.globalCompositeOperation='lighter';g.globalAlpha=E.lampe*.9;g.drawImage(GLØD.gul,x+165-50,-86-50,100,100);g.drawImage(GLØD.ild,x-171-30,-90-30,60,60);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}}
  // Bilen, og det som skjer på taket
  const[lx,ly0]=lukested(),H1=hump(),ly=ly0+H1,stå1=C.v<5;g.save();g.translate(C.X-m,0);bilNå(E,am);g.drawImage(L.bilS,...KJ.boks);if(R.hatt!==1)lystLuke('hull',null,am).sett(g,lx,ly);
  if(C.opp>.02&&(C.mål||C.hatt==='hode'||C.opp>.05)&&C.mann){g.save();g.beginPath();g.rect(lx-260,ly-700,520,700);g.clip();lystLuke('mann',C.hatt==='hode'?2:C.u0||0,am).sett(g,lx,mannY()+H1,C.z);if(C.hatt==='hode')lystLuke('hatt',null,am).sett(g,lx,hattY()+H1,1);g.restore()}
  g.drawImage(R.l,KJ.boks[0],KJ.boks[1]+H1,KJ.boks[2],KJ.boks[3]);if(C.hatt==='tak')lystLuke('hatt',null,am).sett(g,lx,ly-4+(stå1?0:sin(t*17)*.8));
  if(!C.av){const r=C.klaprer&&t>C.klaprer?.3+abs(sin(t*15))*.5:.2;g.save();g.translate(lx-35,ly-5);g.rotate(-r);lystLuke('lem',null,am).sett(g,0,0);g.restore()}
  frontlys(g,E,0,0);if(stå1&&sin(t*7)>0){g.globalCompositeOperation='lighter';g.globalAlpha=.9;for(const[a,b]of[KJ.lykt,KJ.bak])g.drawImage(GLØD.ild,a-38,b-38,76,76);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // Luken flyger bakover og spretter, og løse ting suges ut av hullet
  const u=C.av?t-C.av:-1;if(u>=0&&u<2.6){const x=lx-35-170*u-360*u*u,y=ly-16-330*u+300*u*u;g.save();g.translate(x,min(y,20));g.rotate(-.8-u*8);lystLuke('lem',null,am).sett(g,-34,6,1.1);g.restore()}
  if(u>=0&&!R.hatt&&C.v>300){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=2.4;for(let i=0;i<6;i++){const f=(t*1.9+i/6)%1,Y=ly-12-i*13;g.globalAlpha=sin(f*pi)*.8;g.beginPath();g.moveTo(lx-20-f*300,Y-8*f);g.quadraticCurveTo(lx-70-f*300,Y-18,lx-130-f*320,Y-6-i*3);g.stroke()}g.globalAlpha=1;
    for(let i=0;i<9;i++){const s1=u-.35-i*.62;if(s1<0||s1>1.7)continue;const x=lx-120*s1-320*s1*s1,y=ly-10-210*s1*(1-s1*.42)-hash(i,5)*50*s1;g.save();g.translate(x,y);g.rotate(s1*(5+hash(i,3)*5)*(i%2?1:-1));if(i%3===2){g.fillStyle=Ac(i%2?'#c8402f':'#2f7f8f');g.fill(sm([[-9,-16],[3,-16],[4,2],[16,6],[17,13],[2,14],[-8,8]]));g.fillStyle=Ac('#f4efe2');g.fill(rect(-9,-18,13,6,2))}else{g.fillStyle=Ac(['#fffdf6','#f6e8c8'][i%2]);g.fill(rect(-13,-10,26,20,1.5));g.strokeStyle='rgba(60,70,80,.5)';g.lineWidth=1.2;for(const q of[-4,0,4])g.stroke(poly([[-8,q],[8,q]],false))}g.restore()}}
  g.restore();
  // Gresset nærmest oss
  {const r=g.createLinearGradient(0,54,0,yb);r.addColorStop(0,'rgba(12,22,14,0)');r.addColorStop(1,'rgba(12,22,14,.3)');g.fillStyle=r;g.fillRect(xl,54,W,yb)}
  for(const[y,gap,n]of[[76,90,1],[104,110,2],[140,130,3],[190,160,4],[260,200,5],[350,250,6],[470,320,7]])if(y<yb+40){const p=1+(y-40)/420,o=km*(1-p);for(let i=floor((xl-o)/gap)-1;i<(xr-o)/gap+1;i++)if(hash(i,n+9)>(v?.55:.15))tre(C.tu[floor(hash(i,n+20)*3)],i*gap+o+hash(i,n)*gap*.7,y+hash(i,n+30)*y*.3,.9+y/260,VEI.tust[0].width/130)}
  // Været, og det de sier
  g.setTransform(dpr,0,0,dpr,0,0);const k1=C.regner?kl(0,2,t-C.regner)*(R.hatt&&C.v>700?1-kl(700,1500,C.v):1):0;if(k1>.02){g.fillStyle=`rgba(52,66,86,${.16*k1})`;g.fillRect(0,0,w,h);const n=160*k1*min(1.5,max(.6,w/900));if(snøvær()){g.fillStyle='rgba(250,252,255,.9)';for(let i=0;i<n;i++){g.fill(el((hash(i,1)*(w+60)+sin(t*1.3+i)*14)%(w+60)-30,(hash(i,2)*h+t*(70+80*hash(i,5)))%(h+20)-10,1.4+hash(i,5)*1.8,1.4+hash(i,5)*1.8))}}else{g.strokeStyle='rgba(214,228,242,.5)';g.lineWidth=1.1;g.beginPath();for(let i=0;i<n;i++){const y=(hash(i,2)*(h+60)+t*(640+200*hash(i,5)))%(h+60)-30,x=((hash(i,1)*(w+80)-y*.12)%(w+80)+w+80)%(w+80)-40;g.moveTo(x,y);g.lineTo(x-2.4,y+16)}g.stroke()}}
  const px=X=>sx+(X-m)*z;g.textAlign='center';sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';for(const q of sier){let X=lx,Y=-ly+34;if(q.a===C.M&&C.opp>.5)Y=-mannY()+(C.hatt?158:116)*C.z;else if(q.a!=='tak')[X,Y]=KJ.boble[q.a==='dyr'?'dyr':q.a===R.pass?'pass':'fører'];boble(q.tekst,px(X),B.y-Y*z-18,min(1,(q.til-t)*3))}slør()}
