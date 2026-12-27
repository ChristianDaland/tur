// Beaglen, 100 enheter over manken, delt i ledd. Hun ser mot høyre.
const HV='#f6f0e5',BR='#b06a34',SV='#2b2322',HUND_CM=.4;
const pote=(l,x,y)=>l.fill(sm([[x-7,y],[x-7,y-7],[x-2,y-12],[x+5,y-10],[x+11.5,y-5],[x+11,y]]));
const klør=(l,x,y)=>{for(const d of[3.2,6.6])fold(l,[[x+d,y-6.4],[x+d+1,y-1]],.8,'#5a4238',.8,.4);l.fillStyle='#4a3a34';for(const d of[4.4,7.6,10])l.fill(el(x+d,y-.8,1.1,.8))};
function lagHund(k,q=.4){const D={},S=(n,w,h,ox,oy,f)=>D[n]=sprite(w,h,k,ox,oy,f),fjern=n=>{D[n+'F']=sprite(D[n].width/k,D[n].height/k,k,D[n].ox,D[n].oy,g=>{g.drawImage(D[n],-D[n].ox,-D[n].oy,D[n].width/k,D[n].height/k);atop(g,()=>{g.fillStyle='rgba(52,38,48,.4)';g.fillRect(-200,-200,400,400)})})};
  // ledd: a til b nedover, myk øverst så det går inn i pelsen på kroppen
  const bein=(n,L,a,b,fot,brun,myk)=>{const m=max(a,b)+6;S(n,m*2+(fot?14:0),L+m*2+4,m,m,g=>{const p=e=>tube([[0,-e,a],[0,L*.5,(a+b)/2],[0,L+(fot?-7:e),b]]);const Q=vol(g,l=>{l.fillStyle=HV;l.fill(p(12));if(fot)pote(l,1,L);atop(l,()=>{if(brun)blob(l,rect(-40,-40,80,40+brun),BR,1,5);if(fot)klør(l,1,L)})},{r:5,d:.4,l:.25});pels(Q,[-m,-m,m+14,L+m],6000*q,2.4,.4,()=>pi*.52);g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(Q,0,0);g.restore();
    g.globalCompositeOperation='destination-in';const u=p(0);if(fot)u.addPath(poly([[-30,L*.55],[-30,L*2],[40,L*2],[40,L*.55]]));g.fill(u);if(myk){g.globalCompositeOperation='destination-out';blob(g,el(0,-a*1.1,a*1.6,a*1.2),'#000',1,a*.35)}})};
  bein('f1',36,12,6.6,0,0,1);bein('f2',30,6.6,5.6,1);bein('b1',30,18,9.5,0,34,1);bein('b2',27,9.5,6,0,8);bein('b3',23,6,5.6,1);for(const n of['f1','f2','b1','b2','b3'])fjern(n);
  S('kropp',190,130,85,155,g=>{  // kropp, nære bein og hals i ett lag, så pelsen går sammenhengende over leddene
  const K=vol(g,l=>{l.fillStyle=HV;
    l.fill(sm([[-54,-88],[-42,-98],[-20,-98.5],[6,-98.5],[28,-101],[42,-109],[52,-122],[66,-140],[82,-132],[84,-112],[76,-98],[69,-82],[65,-66],[52,-49],[32,-41],[10,-43],[-12,-50],[-28,-58],[-48,-60],[-56,-74]]));
    atop(l,()=>{
      blob(l,sm([[60,-146],[84,-140],[72,-112],[56,-92],[34,-76],[14,-70],[-10,-72],[-26,-58],[-36,-48],[-56,-52],[-66,-80],[-46,-104],[0,-104],[36,-108]]),BR,1,4.5);
      blob(l,sm([[50,-124],[44,-108],[36,-88],[20,-80],[0,-80],[-20,-82],[-36,-78],[-50,-82],[-58,-92],[-40,-104],[0,-102],[30,-106]]),SV,1,4.5);
      blob(l,sm([[80,-118],[78,-100],[72,-84],[66,-66],[56,-60],[54,-82],[62,-100],[70,-114]]),HV,1,4);
      blob(l,sm([[-34,-46],[-46,-40],[-54,-30],[-62,-34],[-52,-46]]),BR,.7,4);
      // muskler og former
      blob(l,sm([[28,-88],[22,-66],[30,-50],[34,-66]]),'#1c1016',.35,4);fold(l,[[60,-92],[58,-72],[50,-56]],5,'#5a3a30',.28,4);
      fold(l,[[-14,-86],[-16,-70],[-22,-54]],6,'#1c1016',.36,5);blob(l,el(8,-48,34,6),'#5a4048',.26,5);blob(l,el(-40,-76,11,13),'#fff0d0',.16,7);blob(l,el(42,-78,8,12),'#fff0d0',.16,6);
      for(const x of[-2,7,16])fold(l,[[x,-80],[x-3,-62]],3,'#201418',.12,2.6);})},{r:11,d:.5,l:.28});
  const flyt=(x,y)=>y>-46?pi*.52:x>44?pi*.62:x<-24&&y>-84?pi*.66:pi*.93;
  pels(K,[-70,-150,90,2],110000*q,3,.34,flyt);pels(K,[-70,-150,90,2],9000*q,1.9,.3,flyt,{ut:1,a:.55});g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(K,0,0);g.restore();
  // halsbånd
  vol(g,l=>{l.fillStyle='#a5322b';l.fill(tube([[48,-113,2.5],[56,-104,2.7],[65,-99,2.7],[75.5,-101,2.3]]))},{r:2,d:.5,l:.4,drop:1});vol(g,l=>{l.fillStyle='#d8b458';l.fill(el(72,-93.5,3.6,4))},{r:2,d:.5,l:.7,drop:.8});
  });
  S('hale',70,95,60,85,g=>{g.translate(50,90);  // hale
  const hale=vol(g,l=>{l.fillStyle=SV;l.fill(tube([[-50,-90,6],[-64,-100,5.4],[-73,-118,4.6],[-74,-138,3.4],[-70,-150,1.4]]));atop(l,()=>{blob(l,el(-71,-146,9,14),HV,1,3);blob(l,sm([[-46,-84],[-66,-92],[-79,-112],[-80,-124],[-74,-118],[-62,-94]]),BR,.7,2.5)})},{r:4,d:.5,l:.25});
  pels(hale,[-85,-160,-40,-75],12000*q,4.6,.36,(x,y)=>y<-112?-pi*.48:-pi*.7,{ut:1});g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(hale,0,0);g.restore();
  });
  for(const u of['','blunk','bjeff'])S('hode'+u,90,80,32,45,g=>{g.translate(-62,125);  // hode i profil
  const H=vol(g,l=>{l.fillStyle=BR;l.fill(sm([[52,-138],[56,-150],[68,-157],[80,-155],[87,-148],[92,-143],[103,-141],[111,-140],[114.4,-134],[114,-123],[108,-114.5],[97,-111.5],[84,-111],[70,-112],[58,-119]]));
    atop(l,()=>{blob(l,sm([[88,-144],[104,-143],[120,-140],[120,-106],[92,-106],[85,-114],[92,-128]]),HV,1,2.6);blob(l,sm([[76,-160],[86,-152],[96,-143],[88,-143],[80,-151]]),HV,.95,1.7);
      blob(l,el(82,-143,6,4.4,.3),'#5a3018',.5,2.5);blob(l,el(80,-150,5,2),'#ffdca8',.35,2);blob(l,sm([[84,-134],[98,-128],[92,-118],[78,-116]]),'#5a3a30',.22,5);
      fold(l,[[113.6,-130],[111,-124],[104,-119.6],[96,-119],[89.6,-117]],1,'#2a1412',.95,.45);blob(l,sm([[90,-116],[104,-118],[110,-119],[104,-113],[90,-110]]),'#6a5048',.4,2);
      for(let i=0;i<26;i++){l.fillStyle='rgba(60,40,36,.5)';l.fill(el(rr(99,110),rr(-135,-128),.4,.4))}})},{r:7,d:.42,l:.28});
  const hf=(x,y)=>x>88?pi*.95:pi*.8;pels(H,[50,-160,118,-108],40000*q,1.8,.25,hf);pels(H,[50,-160,112,-108],3000*q,1.2,.25,hf,{ut:1,a:.5});g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(H,0,0);g.restore();
  vol(g,l=>{l.fillStyle='#1b1518';l.fill(sm([[107.6,-141.6],[113,-142.2],[117,-138.8],[116,-133.6],[112,-132],[108.6,-136]]));},{r:1.6,d:.6,l:.6});g.fillStyle='rgba(255,255,255,.6)';g.fill(el(112.8,-140,1.7,.7,.2));blob(g,el(114.6,-135.4,1.1,.8),'#000',.9,.3);
  if(u==='bjeff'){g.fillStyle='#5a1f20';g.fill(sm([[92,-118],[104,-119],[112,-122],[110,-113],[98,-110]]));g.fillStyle='#d8727a';g.fill(sm([[95,-114],[106,-116],[106,-111],[98,-110]]))}
  if(u==='blunk'){g.strokeStyle='#2a140c';g.lineWidth=1.4;g.stroke(ln([[79,-141],[83.5,-139.4],[88,-141]]))}else{
  blob(g,el(83.4,-141.6,4.6,3.6,.15),'#20100c',.75,.9);g.fillStyle='#1a0e0b';g.fill(sm([[79,-141],[82,-144.6],[86,-144],[88,-140.6],[84,-138.8]]));let r=g.createRadialGradient(83.8,-141.4,.6,83.8,-141.4,2.8);r.addColorStop(0,'#0a0605');r.addColorStop(.5,'#2a140a');r.addColorStop(1,'#7a4420');g.fillStyle=r;g.fill(el(83.8,-141.6,2.7,2.6));g.fillStyle='#fff';g.fill(el(82.9,-142.8,.8,.75));g.fillStyle='rgba(255,255,255,.4)';g.fill(el(85,-140.4,.5,.4));fold(g,[[78.6,-141.6],[82,-145.4],[86.4,-144.8]],.5,'#d8a070',.6,.3);
  }
  g.strokeStyle='rgba(255,250,240,.55)';g.lineWidth=.16;for(let i=0;i<4;i++){const y=-133+i*1;g.beginPath();g.moveTo(105-i%3,y);g.quadraticCurveTo(108,y+4,104+i*1.4,y+9+i);g.stroke()}
  });
  S('øre',50,70,14,16,g=>{g.translate(-65,148);  // øret
  const Ø=vol(g,l=>{l.fillStyle='#8f5023';l.fill(sm([[58,-148],[66,-150],[73,-145],[78,-130],[80,-114],[75,-104],[66,-103],[58,-112],[54,-128],[54,-141]]));atop(l,()=>{fold(l,[[70,-140],[73,-122],[70,-109]],4,'#ffce94',.22,3.5);fold(l,[[61,-142],[61,-122],[66,-108]],4,'#2a120a',.3,3.4)})},{r:6,d:.5,l:.3,drop:2.4});
  pels(Ø,[50,-152,84,-100],9000*q,2.3,.35,()=>pi*.47);g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(Ø,0,0);g.restore();  });
  return D}
// P: y og v (kroppen løftes og vris), poter fn ff bn bf, hode (vri), hale, øre, u
function tegnHund(g,D,P){
  const vri=(x,y)=>[x*cos(P.v)-(y+76)*sin(P.v)+P.x,-76+P.y+x*sin(P.v)+(y+76)*cos(P.v)],inni=(c,x,y,a)=>{const p=vri(x,y);sett(g,c,p[0],p[1],P.v+a)};
  const del=(c,A,B)=>sett(g,c,A[0],A[1],atan2(B[1]-A[1],B[0]-A[0])-pi/2);
  const fram=(M,e)=>{const S=vri(43,-68),[K,E]=ledd(S,M,36,30,-1);del(D['f2'+e],K,E);del(D['f1'+e],S,K)};
  const bak=(M,e)=>{const S=vri(-37,-76),c=M[2]??.28,hk=[M[0]-sin(c)*23,M[1]-cos(c)*23],[K]=ledd(S,hk,30,27,-1);sett(g,D['b3'+e],hk[0],hk[1],-c*(M[2]===undefined||M[2]<1?1:1));del(D['b2'+e],K,hk);del(D['b1'+e],S,K)};
  g.save();g.scale(HUND_CM,HUND_CM);fram(P.ff,'F');bak(P.bf,'F');inni(D.hale,-50,-90,P.hale);const kr=vri(0,-76);g.save();g.translate(kr[0],kr[1]);g.rotate(P.v);D.kropp.sett(g,0,76);g.restore();bak(P.bn,'');fram(P.fn,'');
  const n=vri(62,-125),a=P.v+P.hode;g.save();g.translate(n[0],n[1]);g.rotate(a);D['hode'+(P.u||'')].sett(g,0,0);g.translate(3,-23);g.rotate(P.øre-a*.7);D.øre.sett(g,0,0);g.restore();g.restore()}
const HUNDSTILL={
  stå:t=>({x:0,y:sin(t*2.4)*.4,v:0,fn:[46,0],ff:[36,0],bn:[-46,0],bf:[-36,0],hode:sin(t*.7)*.06,hale:sin(t*7)*.16,øre:0}),
  gå:(t,f=1)=>{const p=t*8*f,m=q=>[cos(q)*17,-max(0,-sin(q))*10];const a=m(p),b=m(p+pi),c=m(p+pi*.55),d=m(p+pi*1.55);return{x:0,y:abs(sin(p))*-1.6,v:sin(p*2)*.012,fn:[42+a[0],a[1]],ff:[40+b[0],b[1]],bn:[-44+c[0],c[1],.28+cos(p+pi*.55)*-.2],bf:[-42+d[0],d[1],.28+cos(p+pi*1.55)*-.2],hode:sin(p*2)*.03,hale:sin(t*8)*.2,øre:sin(p*2)*.08}},
  løpe:t=>{const p=t*15,m=(q,a)=>[cos(q)*a,-max(0,-sin(q))*17];const a=m(p,30),b=m(p+.6,30),c=m(p+pi*.9,30),d=m(p+pi*.9+.6,30);return{x:0,y:-6-sin(p)*6,v:sin(p+1)*.09,fn:[48+a[0],a[1]],ff:[46+b[0],b[1]],bn:[-44+c[0],c[1],.3],bf:[-42+d[0],d[1],.3],hode:.1,hale:-.5+sin(t*9)*.1,øre:.35+sin(p)*.3}},
  snuse:t=>({x:0,y:4,v:.13,fn:[50,0],ff:[36,0],bn:[-48,0],bf:[-36,0],hode:.86+sin(t*9)*.04,hale:sin(t*10)*.24,øre:sin(t*9)*.05}),
  sitte:t=>({x:-4,y:21,v:-.52,fn:[34,0],ff:[26,0],bn:[-14,0,1.25],bf:[-8,0,1.25],hode:.46+sin(t*.8)*.05,hale:-.75+sin(t*6)*.1,øre:0,u:t%4.6<.14?'blunk':''}),
  ligge:t=>({x:0,y:42+sin(t*1.6)*.5,v:.1,fn:[107,1],ff:[101,-1],bn:[-6,0,1.5],bf:[2,0,1.5],hode:.42,hale:-1.35,øre:.1,u:'blunk'}),
};
