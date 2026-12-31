// Feil vei: de kjører feil og må over den lange broen, betaler i bommen, snur på den andre siden og betaler en gang til på veien hjem.
// reise.js pakker leiren, kjører ut og kommer hjem igjen. Alt mellom er her. X er hvor midten av bilen er langs veien, i cm
UTFLUKT.bro={navn:['Feil vei over broen','Wrong way over the bridge'],når:['kaffe','jobb','bål','kveldskode'],krav:'kobenhavn',tur:true};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.bro;
const BOM=7600,BRO0=9600,BRO1=27600,BROTÅRN=[14600,22600],SNUR=29700,BOMPRIS=600;
const BROORD=[{av:'Skulle vi ikke av der?',kan:'Nei da. Jeg kan denne veien.',pris:'Seks hundre kroner?!',snu:'Vi får visst ikke snudd her.',tur:'God tur!',lang:'For en lang bro!',utsikt:'Ja, og for en utsikt!',feil:'Vi skulle ikke over den.',å:'Å.',snur:'Da snur vi.',lik:'Den er like lang denne veien.',hei:'Hei igjen! Seks hundre, takk.',rabatt:'Er det ikke rabatt på retur?',nei:'Nei. God tur!',sett:'Vi fikk i alle fall sett broen.',to:'Ja. To ganger.',takk:'TAK'},
  {av:'Wasn’t that our turn?',kan:'No, no. I know this road.',pris:'Six hundred kroner?!',snu:'We can’t turn round here.',tur:'Have a nice trip!',lang:'What a long bridge!',utsikt:'Yes, and what a view!',feil:'We were not meant to cross it.',å:'Oh.',snur:'Then we turn round.',lik:'It’s just as long this way.',hei:'Hello again! Six hundred, please.',rabatt:'No discount for coming back?',nei:'No. Have a nice trip!',sett:'At least we saw the bridge.',to:'Yes. Twice.',takk:'TAK'}];
function lagBro(){VEI.kø.push(()=>{const k=min(2.6,max(1.2,bilmål().z*dpr*1.1));
  // Den som sitter i bommen, i den vanlige utgaven og når det er moro
  lagVert({kjønn:'mann',alder:'femtiåra',form:'rund',hud:HUDER[0],øyne:ØYNE[1],frisyre:'kort',hår:HÅRF[8],skjegg:'bart',briller:'runde',bygning:'slank',høyde:'middels',klær:'zip',jakke:TØYF[0],bukse:BUKSEF[1],sko:SKOF[1],plagg:'ingen',skjerf:'ingen'},{jakke:'#27408a',bukse:'#26262b'});
  const P=PERS.vert,bu=glad=>sprite(190,320,k,95,300,g=>{
    vol(g,l=>{l.fillStyle='#e9e4d8';l.fill(rect(-62,-262,124,264,5))},{r:5,d:.35,l:.4});g.save();const G=rect(-50,-238,100,116,4);g.fillStyle='#f6dfa8';g.fill(G);g.clip(G);g.translate(0,-34);g.scale(1.08,1.08);
    tegnPerson(g,P,{vis:'front',h:[0,-90],l:0,n:[-20,-92],f:glad?[42,-150]:[20,-92],fn:[-9,-9],ff:[9,-9],u:glad?'latter':''});g.restore();g.strokeStyle='#27408a';g.lineWidth=5;g.stroke(G);vol(g,l=>{l.fillStyle='#27408a';l.fill(rect(-70,-124,140,13,3));l.fill(rect(-74,-276,148,18,4));l.fillStyle='#e2b53a';l.fill(rect(-62,-52,124,12))},{r:3,d:.4,l:.5})});
  REISE.bro={X:0,v:0,dir:1,i:-1,u:0,cam:0,ks:-1,opp:0,bet:[],bu:[bu(false),bu(true)],glad:0,k};delete PERS.vert;A.vert.borte=true})}
function startBro(){while(VEI.kø.length)VEI.kø.shift()();const C=REISE.bro,{sjåfør:S,pass:P}=REISE,O1=BROORD[NB()],l2=KJ.lengde/2;fase('bro');sier=[];
  const betal=()=>{C.bet.push(t)},fjes=(a,b)=>()=>{REISE.fjes=[a,b];lagBilbilde()};
  C.steg=[{til:BOM-l2-112,maks:1200,si:[[1.7,P,O1.av],[4.3,S,O1.kan]]},
    {gjør:fjes('undring','undring'),sek:8.4,si:[[.5,P,O1.pris],[3.1,S,O1.snu],[6,'vert',O1.tur]],ved:[[5.2,betal]]},
    {gjør:fjes('','latter'),til:SNUR,maks:1750,si:[[3.4,P,O1.lang],[6.2,S,O1.utsikt]]},
    {gjør:fjes('','ned'),sek:7.4,si:[[.5,P,O1.feil],[3.3,S,O1.å],[5,S,O1.snur]],ved:[[3.2,fjes('undring','ned')]]},
    {ut:1},{inn:1},
    {gjør:fjes('ned','ned'),til:BOM+l2+112,maks:1750,si:[[4.6,P,O1.lik],[8,'dyr',O.sier[HUND.katt?'katt':'hund'][0]]]},
    {gjør:fjes('undring','blunk'),sek:9.8,si:[[.5,'vert',O1.hei],[3.4,S,O1.rabatt],[6.2,'vert',O1.nei]],ved:[[7.4,betal]]},
    {gjør:fjes('','latter'),til:BOM-9000,maks:1300,hjem:7.2,si:[[1.6,S,O1.sett],[4.6,P,O1.to]]}];C.i=-1;brosteg()}
function brosteg(){const C=REISE.bro,S=C.steg[++C.i];C.u=C.sagt=C.gjort=0;S?.gjør?.()}
function broliv(dt){const R=REISE,C=R.bro,S=C.steg[C.i],W=w/bromål().z;C.u+=dt;
  if(S.si&&C.sagt<S.si.length&&C.u>=S.si[C.sagt][0]){const[,a,s]=S.si[C.sagt++];sier=[{a,tekst:s,til:t+1.5+s.length*.04}];if(a==='vert')C.glad=t+2.4}
  if(S.ved&&C.gjort<S.ved.length&&C.u>=S.ved[C.gjort][0])S.ved[C.gjort++][1]();
  let mål=S.til,maks=S.maks;if(S.ut){mål=C.cam+W/2+KJ.lengde+160;maks=900}if(S.inn){mål=C.cam-W*.07;maks=1100}
  if(mål!=null){const d=abs(mål-C.X);C.v=S.ut||S.inn?min(C.v+700*dt,maks):min(C.v+520*dt,maks,sqrt(1100*d)+14);C.X+=C.dir*min(d,C.v*dt)}else C.v=0;
  // Kameraet følger bilen, men står stille mens den snur utenfor bildet
  if(!S.ut&&!S.inn)C.cam=C.X;C.ks+=((S.ut||S.inn?0:-C.dir)-C.ks)*min(1,dt*1.4);R.fart=C.v;
  // Bommen åpner når det er betalt, og lukker igjen når bilen er forbi
  const sist=C.bet.at(-1);C.opp=max(0,min(1,C.opp+(C.bet.length>(C.dir<0)&&t-sist>.5&&abs(C.X-BOM)<KJ.lengde/2+330?1:-1)*dt*1.5));
  R.slør=max(C.i?0:1-kl(0,.8,C.u),S.hjem?kl(S.hjem,S.hjem+.7,C.u):0);
  if(S.hjem){if(C.u>S.hjem+.8){R.fjes=null;lagBilbilde();sier=[];STOPP.museum.ferdig(R)}return}
  if(S.sek?C.u>=S.sek:abs(mål-C.X)<2){if(S.ut)C.dir=-1;brosteg()}}
const bromål=()=>{const B=bilmål(),l=KJ.lengde;return{z:min(B.z*.8,w*.96/(l+330)),y:B.y}};

// ---- Broen, vannet og bommen ----
// Hovedkabelen mellom tårnene og ned til land på hver side: hvor høyt den henger ved X
const kabel=(X,H)=>{const[a,b]=BROTÅRN;if(X<a){const u=(a-X)/(a-BRO0-300);return u>1?null:H*(1-u)**1.35+18}if(X>b){const u=(X-b)/(BRO1-300-b);return u>1?null:H*(1-u)**1.35+18}const u=(X-a)/(b-a)*2-1;return 44+(H-44)*u*u};
function tegnBro(E){const R=REISE,C=R.bro,B=bromål(),z=B.z,am=E.amb,v=VEI.v,Å=VEI.Å,l=KJ.lengde,m=(KJ.start||0)+l/2,Af=c=>hex(c).map((q,i)=>q*am[i]/255),Ac=(c,a)=>rgb(Af(c),a),Sk=c=>rgb(mix(Af(c),c,E.lampe*.6));
  const sx=w/2+C.ks*w*.07,xl=C.cam-sx/z,xr=xl+w/z,W=xr-xl,yb=(h-B.y)/z,yt=-B.y/z,km=C.cam,gå=(par,gap,f)=>{const o=km*(1-par);for(let i=floor((xl-o)/gap)-1;i<(xr-o)/gap+1;i++)f(i*gap+o,i)};
  g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';himmel(g,w,h,E,B.y-125*z);g.setTransform(z*dpr,0,0,z*dpr,(sx-C.cam*z)*dpr,B.y*dpr);g.lineCap=g.lineJoin='round';
  // Lavt land langt ute, med vindmøller, og sjøen
  g.fillStyle=rgb(mix(Af(v?'#a9bac9':'#5f7f74'),E.bunn,.55));g.beginPath();g.moveTo(xl,-118);for(let x=xl;x<=xr+20;x+=20){const X=(x-km*.96)*.004;g.lineTo(x,-132-16*sin(X)-9*sin(X*2.7+1))}g.lineTo(xr+20,-118);g.fill();
  g.strokeStyle=rgb(mix(Af('#f2f3f0'),E.bunn,.3));gå(.06,330,(x,i)=>{const H=92+18*hash(i,3);g.lineWidth=3;g.stroke(poly([[x,-130],[x,-130-H]],false));g.lineWidth=2.2;for(let j=0;j<3;j++){const a=t*.9+i+j*pi*2/3;g.stroke(poly([[x,-130-H],[x+cos(a)*36,-130-H+sin(a)*36]],false))}});
  {const r=g.createLinearGradient(0,-125,0,yb);r.addColorStop(0,rgb(mix(E.bunn,Af('#4c8497'),.5)));r.addColorStop(.3,Ac('#3d7f95'));r.addColorStop(1,Ac('#1f5468'));g.fillStyle=r;g.fillRect(xl,-125,W,yb+140)}
  for(let i=0;i<110;i++){const u=hash(i,5),y=-120+(yb+120)*u*u,p=.1+.9*kl(-120,120,y),x=xl+((hash(i,6)*(W+300)-km*p)%(W+300)+W+300)%(W+300)-150;g.fillStyle=rgb(mix(E.bunn,'#ffffff',.5),.16+.26*abs(sin(t*1.5+i)));g.fillRect(x,y,24+u*90,1+u*2.4)}
  gå(.12,1300,(x,i)=>{g.fillStyle=Ac('#f4efe2');g.fill(poly([[x,-112],[x,-178],[x+36,-112]]));g.fillStyle=Ac(i%2?'#c8402f':'#2f5fa8');g.fill(poly([[x-4,-112],[x-4,-168],[x-28,-112]]));g.fillStyle=Ac('#2a3a46');g.fill(poly([[x-34,-108],[x+42,-108],[x+30,-98],[x-24,-98]]))});
  // Land på hver side
  const gr=v?'#e6edf5':mix(Å.gress[0],Å.gress[1],.6),land=(x0,x1,s)=>{if(x1<xl-400||x0>xr+400)return;const a=max(x0,xl-60),b=min(x1,xr+60);g.fillStyle=Ac(gr);g.beginPath();g.moveTo(a,s<0?yb+20:-104);g.lineTo(a,-104);g.lineTo(b,-104);if(s<0&&x1===b){g.lineTo(b+90,-60);g.lineTo(b+30,60);g.lineTo(b+240,yb+20)}else if(s>0&&x0===a){g.lineTo(b,yb+20);g.lineTo(a-240,yb+20);g.lineTo(a-30,60);g.lineTo(a-90,-60)}else g.lineTo(b,yb+20);if(s<0)g.lineTo(a,yb+20);else if(x0!==a)g.lineTo(a,yb+20);g.closePath();g.fill()};
  land(-20000,BRO0,-1);land(BRO1,50000,1);const påland=x=>x<BRO0-120||x>BRO1+120;
  const T=C.tre&&C.nr===am.map(q=>q>>3).join()?C.tre:(C.nr=am.map(q=>q>>3).join(),C.lbu=C.bu.map(c=>lys1(c,am)),C.tu=VEI.tust.map(c=>lys1(c,am)),C.tre=VEI.tre.map(c=>lys1(c,am))),tk=VEI.tre[0].width/180;
  const tre=(L1,x,y,s,k)=>{g.save();g.translate(x,y);g.scale(s,s);g.drawImage(L1.u,-L1.ox,-L1.oy,L1.W/k,L1.H/k);g.restore()};
  for(let i=floor(xl/430)-1;i<xr/430+1;i++){const x=i*430+hash(i,4)*240;if(påland(x-160)&&påland(x+160)&&abs(x-BOM)>1090&&abs(x-2900)>330&&abs(x-SNUR-520)>300)tre(T[6],x,-84,.62+hash(i,5)*.24,tk)}
  // Kjørebanen
  g.fillStyle=Ac(v?'#8f979f':'#8a8378');g.fillRect(xl,-62,W,112);g.fillStyle=Ac(v?'#6b7178':'#565658');g.fillRect(xl,-58,W,102);if(v){g.fillStyle=Ac('#c9d2db','.6');for(const y of[-36,18])g.fillRect(xl,y,W,9)}
  g.fillStyle=Ac('#e9e7df');g.fillRect(xl,-54,W,1.8);g.fillRect(xl,37,W,2.6);g.fillStyle=Ac('#e9e7df');for(let x=floor(xl/600)*600;x<xr;x+=600)g.fillRect(x,-24,300,2.6);
  const skilt=(x,f)=>{if(x<xl-700||x>xr+300)return;g.save();g.translate(x,-66);f();g.restore()},stolpe=x=>{g.fillStyle=Sk('#8d9499');g.fillRect(x-4,-440,8,442)},tavle=(y,b,H)=>{g.fillStyle=Sk('#f4f4f0');g.fill(rect(0,y,b,H,10));g.fillStyle=Sk('#1f5fa8');g.fill(rect(4,y+4,b-8,H-8,8));g.fillStyle=g.strokeStyle=Sk('#f4f4f0')},navn=O.steder[SET.plass],
    pil=(x,y,dir)=>{g.lineWidth=8;g.stroke(new Path2D(dir?`M${x+16} ${y+30}L${x+16} ${y+6}Q${x+16} ${y-6} ${x+2} ${y-6}L${x-14} ${y-6}M${x-2} ${y-20}L${x-16} ${y-6}L${x-2} ${y+8}`:`M${x} ${y+28}L${x} ${y-20}M${x-14} ${y-6}L${x} ${y-20}L${x+14} ${y-6}`))},
    broikon=(x,y)=>{g.lineWidth=5;g.stroke(new Path2D(`M${x} ${y}h150M${x+38} ${y+14}v-52M${x+112} ${y+14}v-52M${x} ${y}Q${x+24} ${y-6} ${x+38} ${y-38}Q${x+75} ${y+16} ${x+112} ${y-38}Q${x+126} ${y-6} ${x+150} ${y}`))};
  // Skiltet de ikke ser: hjem til venstre, og broen rett fram
  g.font='700 44px system-ui,sans-serif';g.textAlign='left';const nb=g.measureText(navn).width+118;
  skilt(2650,()=>{stolpe(40);stolpe(nb-40);tavle(-540,nb,82);pil(44,-502,1);g.fillText(navn,88,-484);tavle(-452,nb,92);pil(44,-410,0);broikon(98,-402)});
  skilt(SNUR+l/2-150,()=>{stolpe(nb-40);stolpe(40);tavle(-490,nb,92);g.lineWidth=8;g.stroke(new Path2D('M66 -422v-22q0 -20 -18 -20t-18 20v14M18 -444l12 16l14 -14'));g.fillText(navn,88,-428)});
  // Tårn, kabler og rekkverk. Den ene siden er bak bilen og den andre foran
  const H=max(620,min(1150,-yt*.86)),side=(y,foran)=>{const f=foran?1:.86,Y=X=>{const q=kabel(X,H);return q==null?null:y-q*f};
    for(const X of BROTÅRN){if(X<xl-120||X>xr+120)continue;const b=foran?46:40,r=g.createLinearGradient(X-b,0,X+b,0);r.addColorStop(0,Ac('#f0ece2'));r.addColorStop(.55,Ac('#cfcabf'));r.addColorStop(1,Ac('#9f9b94'));g.fillStyle=r;const bunn=foran?yb+20:y+20;g.fill(poly([[X-b*.72,y-H*f-26],[X+b*.72,y-H*f-26],[X+b*1.1,bunn],[X-b*1.1,bunn]]));if(E.lampe>.05){g.globalCompositeOperation='lighter';g.globalAlpha=E.lampe*(.5+.5*sin(t*2.4));g.drawImage(GLØD.ild,X-46,y-H*f-78,92,92);g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
    g.strokeStyle=Ac(foran?'#e9e6de':'#c4c6c4');g.lineWidth=foran?2.2:1.6;g.globalAlpha=foran?.75:.8;for(let X=Math.ceil(xl/240)*240;X<xr;X+=240){const q=Y(X);if(q!=null&&q<y-34)g.stroke(poly([[X,q],[X,y-20]],false))}g.globalAlpha=1;
    g.lineWidth=foran?12:9;g.beginPath();let på=false;for(let X=xl-40;X<=xr+40;X+=30){const q=Y(X);if(q==null){på=false;continue}på?g.lineTo(X,q):g.moveTo(X,q);på=true}g.stroke();
    const a=max(xl-10,BRO0),b=min(xr+10,BRO1);if(a<b){g.lineWidth=foran?4:3;g.strokeStyle=Ac('#d8dbd8');for(const k of[26,13])g.stroke(poly([[a,y-k],[b,y-k]],false));for(let X=Math.ceil(a/80)*80;X<b;X+=80)g.stroke(poly([[X,y-26],[X,y]],false))}};
  side(-60,false);
  // Bommen: taket med prisen, buen med den som tar imot, og bommene på hver side av den
  const bom=BOM>xl-1100&&BOM<xr+1100,sist=C.bet.at(-1),takk=sist&&t-sist<2.6,arm=(x,foran)=>{const a=C.opp*pi/2;if(foran!==C.opp<.5)return;const y0=-155,y1=y0+106*cos(a)-250*sin(a);g.lineWidth=11;g.strokeStyle=Sk('#f4f4f0');g.stroke(poly([[x,y0],[x+8*cos(a),y1]],false));g.strokeStyle=Sk('#d0392e');g.setLineDash([20,20]);g.lineCap='butt';g.stroke(poly([[x,y0],[x+8*cos(a),y1]],false));g.setLineDash([]);g.lineCap='round'};
  if(bom){for(const x of[-960,960]){g.fillStyle=Ac('#c9ccca');g.fillRect(BOM+x-9,-520,18,456)}tre(C.lbu[+(C.glad>t)],BOM,-62,1,C.k);for(const x of[-84,84]){g.fillStyle=Ac('#e2b53a');g.fill(rect(BOM+x-13,-164,26,102,4));arm(BOM+x,false)}}
  if(E.lampe>.05){g.globalCompositeOperation='lighter';g.globalAlpha=E.lampe*.8;for(let X=Math.ceil((xl-200)/1100)*1100;X<xr+200;X+=1100)g.drawImage(GLØD.varm,X-130,-370,260,260);if(bom)g.drawImage(GLØD.varm,BOM-330,-560,660,660);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // Bilen, speilvendt på veien hjem
  g.save();g.translate(C.X,0);g.scale(C.dir,1);g.translate(-m,0);bilNå(E,am);g.drawImage(L.bilS,...KJ.boks);g.drawImage(R.l,KJ.boks[0],KJ.boks[1]+hump(),KJ.boks[2],KJ.boks[3]);frontlys(g,E,0,0);g.restore();
  // Foran: kanten av broen med pilarer ned i vannet, og bommen når den er nede
  {const a=max(xl-10,BRO0),b=min(xr+10,BRO1);if(a<b){for(let X=BRO0+500;X<BRO1;X+=2250)if(X>xl-90&&X<xr+90&&BROTÅRN.every(q=>abs(q-X)>700)){g.fillStyle=Ac('#a9a59c');g.fill(poly([[X-50,80],[X+50,80],[X+62,yb+20],[X-62,yb+20]]))}g.fillStyle='rgba(10,30,40,.3)';g.fillRect(a,100,b-a,26);const r=g.createLinearGradient(0,50,0,104);r.addColorStop(0,Ac('#d3cfc5'));r.addColorStop(1,Ac('#85827b'));g.fillStyle=r;g.fillRect(a,50,b-a,54)}}
  // Gresset nærmest oss
  for(const[y,gap,n]of[[72,130,1],[112,170,2],[166,220,3],[240,290,4],[340,380,5],[470,500,6]])if(y<yb+40){const p=1+(y-40)/420,o=km*(1-p);for(let i=floor((xl-o)/gap)-1;i<(xr-o)/gap+1;i++){const x=i*gap+o+hash(i,n)*gap*.7;if((x<BRO0-60-y*.4||x>BRO1+60+y*.4)&&hash(i,n+9)>(v?.6:.35))tre(C.tu[floor(hash(i,n+20)*3)],x,y+hash(i,n+30)*y*.35,.85+y/260,VEI.tust[0].width/130)}}
  side(50,true);
  if(bom){for(const x of[-84,84])arm(BOM+x,true);for(const x of[-960,960]){g.fillStyle=Ac('#e4e6e3');g.fillRect(BOM+x-12,-470,24,530)}g.fillStyle=Ac('#27408a');g.fill(rect(BOM-1000,-540,2000,74,8));if(v){g.fillStyle=Ac('#f4f8fd');g.fill(rect(BOM-1006,-552,2012,18,8))}g.fillStyle='#15161b';g.fill(rect(BOM-134,-576,268,112,12));g.fillStyle=takk?'#7be08a':'#ffb83d';g.font='800 80px system-ui,sans-serif';g.textAlign='center';g.fillText(takk?BROORD[0].takk:BOMPRIS+',-',BOM,-491)}
  // Måker som følger med over vannet
  for(let i=0;i<4;i++){const X=C.cam+sin(t*.22+i*1.9)*W*.42,y=yt*.42-60+sin(t*.6+i*2.3)*60,f=sin(t*5+i*2)*9;if(påland(X)&&påland(C.cam))continue;g.strokeStyle=Ac('#fbfbf8');g.lineWidth=5;g.stroke(new Path2D(`M${X-30} ${y-f}Q${X-14} ${y-12-f*.3} ${X} ${y}Q${X+14} ${y-12-f*.3} ${X+30} ${y-f}`))}
  // Pengene som forsvinner
  g.setTransform(dpr,0,0,dpr,0,0);const px=X=>sx+(X-C.cam)*z;g.textAlign='center';g.lineJoin='round';if(sist&&t-sist<2.8){const u=(t-sist)/2.8,s=max(26,58*z),n=C.bet.length,y=B.y-350*z-u*40;g.globalAlpha=min(1,(1-u)*4,u*10);g.lineWidth=7;g.strokeStyle='#fffdf6';const rad=(s1,y1,f)=>{g.strokeText(s1,px(C.X),y1);g.fillStyle=f;g.fillText(s1,px(C.X),y1)};g.font=`800 ${s}px system-ui,sans-serif`;rad('−'+BOMPRIS+',-',y,'#c8321f');if(n>1&&u>.25){g.font=`700 ${s*.62}px system-ui,sans-serif`;rad('= −'+BOMPRIS*n+',-',y+s*.8,'#22302f')}g.globalAlpha=1}
  sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';for(const q of sier){let X=BOM,Y=292;if(q.a!=='vert'){const[a,b]=KJ.boble[q.a==='dyr'?'dyr':q.a===R.pass?'pass':'fører'];X=C.X+(a-m)*C.dir;Y=b}boble(q.tekst,px(X),B.y-Y*z-18,min(1,(q.til-t)*3))}slør()}
