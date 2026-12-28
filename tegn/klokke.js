// Den store klokken i byene: en stolpe med urskive oppe til venstre. Den viser samme tid som den digitale klokken.
// På smale skjermer reiser stolpen seg bak bilen. I Hongkong og London står de store klokketårnene der, så da er det ingen stolpe
const UR={y:-430,r:52,fot:-50,vid:-250,
  by:{m:'#2f5a4c',g:'#cfa64c',smal:110},oslo:{m:'#34393e',g:'#c9ccd0',smal:112},kobenhavn:{m:'#24443c',g:'#d8b050',romer:1,smal:112},hongkong:{m:'#a3302a',g:'#e0b552'},london:{m:'#22252b',g:'#cfa64c',romer:1}};
let SK=null;
function lagUr(k,sted,vinter){SK=null;const o=UR[sted];if(!o)return;const{r}=UR,H=UR.fot-UR.y,metall=(g,f,z=3)=>vol(g,l=>{l.fillStyle=o.m;f(l)},{r:z,d:.5,l:.5}),gull=(g,f)=>vol(g,l=>{l.fillStyle=o.g;f(l)},{r:1.4,d:.4,l:.6});
  const stolpe=sprite(160,H+110,k,80,H+94,g=>{
    metall(g,l=>{l.fill(poly([[-6,-8],[-4.4,-H+r],[4.4,-H+r],[6,-8]]));l.fill(poly([[-9,-60],[-7,-120],[7,-120],[9,-60]]));l.fill(rect(-13,-62,26,54,3));l.fill(rect(-18,-10,36,10,2));l.fill(sm([[-9,-H+r+30],[-5,-H+r+14],[-15,-H+r+3],[15,-H+r+3],[5,-H+r+14],[9,-H+r+30]]))});
    gull(g,l=>{for(const[y,b]of[[-122,16],[-64,28],[-H+r+30,17]])l.fill(rect(-b/2,y,b,3.4,1.2));l.fill(el(0,-36,5,7))});
    // Snirkler på hver side holder huset oppe
    g.lineWidth=3;for(const d of[-1,1])metall(g,l=>{l.lineWidth=3.2;l.strokeStyle=o.m;l.stroke(ln([[d*5,-H+r+26],[d*22,-H+r+18],[d*31,-H+r-4],[d*24,-H+r-8]]))},1.4);
    metall(g,l=>{l.fill(el(0,-H,r+8,r+8));l.fill(sm([[-26,-H-r-3],[-12,-H-r-14],[0,-H-r-19],[12,-H-r-14],[26,-H-r-3],[0,-H-r+2]]))},4);
    gull(g,l=>{l.fill(el(0,-H,r+3.4,r+3.4));l.fill(el(0,-H-r-22,3.6,4.6))});if(vinter){vol(g,l=>{l.fillStyle='#f4f8fc';l.fill(sm([[-27,-H-r-3],[-13,-H-r-17],[0,-H-r-22],[13,-H-r-17],[27,-H-r-3],[12,-H-r-10],[0,-H-r-13],[-12,-H-r-10]]))},{r:2,d:.2,l:.3})}});
  const skive=sprite(r*2+4,r*2+4,k*1.3,r+2,r+2,g=>{const q=g.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);q.addColorStop(0,'#fffdf4');q.addColorStop(.8,'#f6eed8');q.addColorStop(1,'#dccfae');g.fillStyle=q;g.fill(el(0,0,r,r));g.strokeStyle='#5a4a34';g.lineWidth=.7;g.stroke(el(0,0,r*.95,r*.95));g.fillStyle='#211c1c';
    for(let i=0;i<60;i++){g.save();g.rotate(i*pi/30);const tolv=i%5===0;g.fillRect(tolv?-1.1:-.4,-r*.94,tolv?2.2:.8,tolv?r*.09:r*.05);g.restore()}
    g.textAlign='center';g.textBaseline='middle';g.font=o.romer?`600 ${r*.2}px Georgia,"Times New Roman",serif`:`700 ${r*.23}px system-ui,sans-serif`;for(let i=1;i<13;i++){const v=i*pi/6;if(o.romer){g.save();g.rotate(v);g.fillText(['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i-1],0,-r*.73);g.restore()}else g.fillText(i,sin(v)*r*.72,-cos(v)*r*.72+.6)}});
  SK={stolpe,skive,o}}
// Der stolpen står på denne skjermen, eller null når det ikke er plass. Til venstre står den bare når den alltid er helt inne i bildet
function urSted(){if(!SK)return null;const v=max(UR.vid,VX1-w/s0+UR.r+10);return v<=-172?v:SK.o.smal??null}
// På lave skjermer er stolpen kortere, så hele skiven får plass
const urNed=()=>max(0,VY1-h/s0+UR.r+30-UR.y);
// Den digitale klokken vises aldri sammen med en klokke med visere, enten den står på stolpen eller på et tårn
const TÅRNUR=()=>({oslo:OSLO,hongkong:HK,london:LON})[L.sted]?.klokke;
const urKlar=()=>klarNå&&L?.sted===SET.plass&&!REISE,skive=(x,y,r)=>[w/2+(x-KAM.x)*s,h-(VY1-KAM.y-y)*s,r*s];
function urSynlig(){if(!urKlar())return false;const x=SET.klokke?urSted():null,l=[];if(x!==null)l.push(skive(x,UR.y+urNed(),UR.r));const T=TÅRNUR();if(T)l.push(skive(...T));return l.some(([X,Y,r])=>X>-r*.9&&X<w+r*.9&&Y>-r*.9&&Y<h+r*.9)}
// Temperaturen står i hjørnet når skiltet på stolpen ikke er helt inne i bildet
function skiltSynlig(){const x=urSted();if(x===null||!SET.klokke||!urKlar())return false;const[X,Y,r]=skive(x,UR.y+urNed(),UR.r);return X>r*.75&&X<w-r*.75&&Y+r*2.2<h&&Y+r>0}
function tegnUr(g,E){const x=urSted();if(x===null||!SET.klokke)return;const{stolpe,skive}=SK,nr=E.amb.map(v=>v>>3).join(),m=minutt(),n=E.lampe,{r}=UR,ned=urNed(),y=UR.y+ned,A=c=>hex(c).map((v,i)=>v*lerp(E.amb[i]/255,1,n*.9));
  for(const S of[stolpe,skive])if(S.nr!==nr){S.nr=nr;S.lys=lys1(S,E.amb)}
  const bilde=(S,c,X,Y,b,H)=>g.drawImage(c,X-S.ox,Y-S.oy,b,H);if(x<0){g.globalAlpha=.55;g.drawImage(GLØD.mørk,x-30,UR.fot-6,66,13);g.globalAlpha=1}
  // Stolpen er delt over foten, så den kan kortes inn
  {const c=stolpe.lys.u||stolpe.lys,H=UR.fot-UR.y+110,p=c.height/H,kutt=stolpe.oy-132,X=x-stolpe.ox,Y=UR.fot-stolpe.oy;g.drawImage(c,0,0,c.width,(kutt-ned)*p,X,Y+ned,160,kutt-ned);g.drawImage(c,0,kutt*p,c.width,c.height-kutt*p,X,Y+kutt,160,H-kutt)}
bilde(skive,skive.lys.u||skive.lys,x,y,r*2+4,r*2+4);
  tegnSkilt(g,x,y+r+46,E);
  // Skiven lyser innenfra når det blir mørkt
  if(n>.02){g.globalAlpha=n*.92;skive.sett(g,x,y);g.globalCompositeOperation='lighter';glød('varm',x,y,r*2.5,n*.42);g.globalCompositeOperation='source-over';g.globalAlpha=1}
  const viser=(v,L,b,b2,hale,f)=>{g.save();g.translate(x,y);g.rotate(v);g.fillStyle=rgb(f);g.fill(poly([[-b,hale],[-b2,-L],[0,-L-b*1.6],[b2,-L],[b,hale]]));g.restore()},sort=A('#1c191c');
  g.save();g.translate(1,1.6);g.globalAlpha=.22;viser(m/720*2*pi,r*.46,2.8,1.8,8,'#000');viser(m/60*2*pi,r*.72,2,1.1,10,'#000');g.restore();
  viser(m/720*2*pi,r*.46,2.8,1.8,8,sort);viser(m/60*2*pi,r*.72,2,1.1,10,sort);if(offset===null)viser(floor(m*60%60)/60*2*pi,r*.8,.6,.4,13,A('#c23a2c'));g.fillStyle=rgb(A(SK.o.g));g.fill(el(x,y,3.2,3.2));
  g.fillStyle='rgba(255,255,255,.13)';g.fill(sm([[x-r*.8,y-r*.4],[x-r*.35,y-r*.86],[x+r*.3,y-r*.9],[x-r*.3,y-r*.35],[x-r*.86,y+r*.2]]))}
// Klokketårnene er store, så tiden kan leses fra stolen. Tårnet er tegnet rundt sin egen skive y0, og forstørres z ganger rundt [x,y]
function stortTårn(g,[x,y],y0,z,lys,f){g.save();g.beginPath();g.rect(x-200,-760,400,672);g.clip();g.translate(x,y);g.scale(z,z);g.translate(-x,-y0);f((X,Y,b,h)=>{const Q=y+(Y-y0)*z;if(Q+h*z<-92)lys(x+(X-x)*z,Q,b*z,h*z)});g.restore()}
function tårnskive(g,[x,y,r]){const q=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);q.addColorStop(0,'#fffdf4');q.addColorStop(.8,'#f6eed8');q.addColorStop(1,'#dccfae');g.fillStyle='#3c302c';g.fill(el(x,y,r+3,r+3));g.fillStyle='#cfa64c';g.fill(el(x,y,r+1.4,r+1.4));g.fillStyle=q;g.fill(el(x,y,r,r));
  g.save();g.translate(x,y);g.fillStyle='#211c1c';for(let i=0;i<60;i++){g.save();g.rotate(i*pi/30);const k=i%5===0;g.fillRect(k?-.8:-.3,-r*.95,k?1.6:.6,k?r*.1:r*.05);g.restore()}g.textAlign='center';g.textBaseline='middle';g.font=`600 ${r*.23}px Georgia,"Times New Roman",serif`;for(let i=1;i<13;i++){g.save();g.rotate(i*pi/6);g.fillText(['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i-1],0,-r*.71);g.restore()}g.restore();g.textBaseline='alphabetic'}
// Viserne går riktig, og skiven lyser innenfra når det er mørkt
function tårnvisere(g,E,[x,y,r]){const n=E.lampe,m=minutt();if(n>.02){g.save();g.globalAlpha=n*.92;tårnskive(g,[x,y,r]);g.globalCompositeOperation='lighter';glød('varm',x,y,r*2.4,n*.4);g.restore()}g.fillStyle=rgb(hex('#1c191c').map((v,i)=>v*lerp(E.amb[i]/255,1,n*.9)));
  for(const[v,L,b]of[[m/720*2*pi,r*.48,2.3],[m/60*2*pi,r*.76,1.5]]){g.save();g.translate(x,y);g.rotate(v);g.fill(poly([[-b,r*.16],[-b*.6,-L],[0,-L-b*1.6],[b*.6,-L],[b,r*.16]]));g.restore()}g.fill(el(x,y,2.8,2.8))}
