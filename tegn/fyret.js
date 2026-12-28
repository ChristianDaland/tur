// Ting, stillinger og vær til historiene som kommer fra Fyret i Tidselven: mobil, bok, lykt, radio, magekos og regn
const lagFyrting=k=>{const bok=(g,F)=>vol(g,l=>{l.fillStyle='#f3ecda';l.fill(poly([[-8.6,-10],[-1,-8.6],[8.6,-10],[8.6,2.4],[-1,4],[-8.6,2.4]]));l.fillStyle=F;l.fill(poly([[-9.6,-9.4],[-1,-7.6],[-1,5.4],[-9.6,3.6]]));l.fill(poly([[9.6,-9.4],[-1,-7.6],[-1,5.4],[9.6,3.6]]));atop(l,()=>{fold(l,[[-1,-8],[-1,5]],1,'#000',.4,.5);l.fillStyle='#f0dca0';l.fillRect(2.4,-4.6,4.6,1.5);l.fillRect(2.4,-1.6,3.4,1.1)})},{r:1,d:.35,l:.4});
  REDSKAP.bok=sprite(24,20,k,12,11,g=>bok(g,'#a8412f'));REDSKAP.bok2=sprite(24,20,k,12,11,g=>bok(g,'#2f6b62'));
  REDSKAP.mobil=sprite(12,18,k,6,13,g=>vol(g,l=>{l.fillStyle='#22262b';l.fill(rect(-3.4,-11,6.8,13.4,1.5));l.fillStyle='#8fd0e6';l.fill(rect(-2.6,-9.8,5.2,10.6,.7))},{r:.8,d:.35,l:.5}));
  REDSKAP.lykt=sprite(20,34,k,10,4,g=>{g.lineWidth=1;g.strokeStyle='#3a3f44';g.stroke(sm([[-4.6,10],[-4,2],[0,0],[4,2],[4.6,10]],false));vol(g,l=>{l.fillStyle='#ffe2a0';l.fill(rect(-4.4,11,8.8,11,1.6));l.fillStyle='#b8402c';l.fill(rect(-5.4,8,10.8,3.6,1.2));l.fill(rect(-6,21.4,12,4.4,1.4))},{r:1.2,d:.35,l:.4});g.fillStyle='#fff8e0';g.fill(el(0,17,1.8,3.2))});
  TING.radio=sprite(36,44,k,18,40,g=>{g.lineWidth=.9;g.strokeStyle='#8a9096';g.stroke(ln([[9,-19],[15,-37]]));vol(g,l=>{l.fillStyle='#c8553a';l.fill(rect(-14,-20,28,20,3));l.fillStyle='#efe4cc';l.fill(rect(-11.6,-17.6,14,15,1.6));l.fillStyle='#2b2f34';l.fill(el(8.4,-6.6,3,3));l.fillStyle='#f3d58a';l.fill(rect(4.6,-17,7.6,4,.8));atop(l,()=>{for(let y=-16;y<-3;y+=2.1)fold(l,[[-11,y],[2,y]],.7,'#5a4632',.6,.2)})},{r:2,d:.4,l:.4})})};
Object.assign(SETE,{lese:50,sovne:50,sitteTa:50,klø:0,kløSov:0});
// Hendene går lenger ned når hunden er liten
const KLØ=t=>({vis:'side',h:[-10,-47],l:.4+sin(t*3)*.02,n:[38+sin(t*7)*6,-36],f:[46+sin(t*7+2.4)*5,-37],fn:[-46,-15.6],ff:[-40,-15.6],tå:[1.1,1.1],u:'latter'});
Object.assign(STILL,{
  ringe:t=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:-.02,n:[13,-152],f:[13+sin(t*2.6)*2,-94],fn:[-7,-9],ff:[9,-9],hn:'mobil'}),
  mobilOpp:t=>({vis:'side',h:[0,-90],l:-.04,n:[22+sin(t*1.7)*5,-186],f:[10,-88],fn:[-7,-12],ff:[9,-9],tå:[.3,0],hn:'mobil',hr:-.24,u:'undring'}),
  mobilSe:t=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:.03,n:[26,-112],f:[13,-88],fn:[-7,-9],ff:[9,-9],hn:'mobil',hr:.08,u:'ned'}),
  mobilGi:t=>({...STILL.mobilSe(t),n:[36,-108],hr:0,u:''}),rekke:t=>({...STILL.mobilSe(t),n:[36,-108],hn:undefined,hr:0,u:''}),
  telle:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-6.5,-163],f:[6.5,-163],nf:1,ff_:1,fn:[-9.5,-9],ff:[9.5,-9],u:'blunk'}),
  lete:t=>({vis:'side',h:[0,-90],l:.05,n:[17,-166],f:[10,-88],fn:[-8,-9],ff:[10,-9],hr:sin(t*2)*.08,u:'undring'}),
  lykt:t=>({vis:'side',h:[0,-90],l:.04,n:[34,-124+sin(t*1.8)*1.5],f:[10,-88],fn:[-8,-9],ff:[10,-9],hn:'lykt',u:'undring'}),
  lyktNed:t=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:.02,n:[14,-88],f:[10,-88],fn:[-7,-9],ff:[9,-9],hn:'lykt',u:'latter'}),
  lese:t=>({vis:'side',sitter:1,h:[-6,-50],l:.03+sin(t*1.1)*.008,n:[27,-86],f:[33,-84],fn:[36,-9],ff:[43,-9],hn:'bok',hr:.05,u:'ned'}),
  sovne:t=>({...STILL.sliten(t),l:-.26+sin(t*1.5)*.02,n:[14,-60],f:[24,-58]}),
  sitteTa:t=>({vis:'side',sitter:1,h:[-6,-50],l:.3,n:[42,-52],f:[24,-60],fn:[36,-9],ff:[43,-9],u:'ned'}),
  klø:t=>HUND.slag==='dachs'||HUND.slag==='bichon'?{...KLØ(t),h:[-15,-36],l:.62+sin(t*3)*.02,n:[36+sin(t*7)*6,HUND.slag==='dachs'?-23:-30],f:[44+sin(t*7+2.4)*5,HUND.slag==='dachs'?-24:-31]}:KLØ(t),
  kløSov:t=>({...STILL.klø(t*.45),l:STILL.klø(0).l+.08+sin(t*1.5)*.03,hr:.16,u:'blunk'})});
// Hunden på ryggen: samme kropp, snudd rundt, med potene bøyd i været. rull går fra 0 (på magen) til 1 (på ryggen)
const ryggStill=(t,vink)=>{const s=sin(t*2.2)*3;return{rygg:t,x:0,y:0,v:0,fn:[58+(vink?sin(t*8)*9:s*.4),vink?-24+cos(t*8)*4:-46+s],ff:[48,-50-s*.6],bn:[-36+s*.5,-38,1.1],bf:[-28,-42+s*.6,1.1],hode:.1+sin(t*1.3)*.05,hale:.5+sin(t*(vink?11:7))*.24,øre:-.4,u:vink?'':'blunk'}};
function tegnRygg(g,D,P){const k=P.rull,z=1-.28*sin(k*pi);if(k<.5){g.save();g.scale(1,z);tegnDyr(g,D,{ligg:P.rygg,øre:.1,u:'blunk'});g.restore();return}
  const h=(D.slag==='dachs'?68:D.slag==='bichon'?110:108)*D.cm;g.save();g.translate(0,-h*z);g.scale(1,-z);tegnDyr(g,D,{...P,rygg:undefined,påRygg:1});g.restore()}
// De som sover, sender opp noen z-er
function tegnZ(q,x,y,snork){q.font='700 15px system-ui';q.lineWidth=3;q.lineJoin='round';for(let i=0;i<3;i++){const f=(t*.3+i/3)%1;q.globalAlpha=sin(f*pi)*.9;q.strokeStyle='rgba(24,34,52,.7)';q.fillStyle='#e8edff';const X=x+f*22+sin(f*7)*4,Y=y-f*44,s=snork?'Krr':'z';q.strokeText(s,X,Y);q.fillText(s,X,Y)}q.globalAlpha=1}
// Regnet ebber ut av seg selv når historien er over eller blir stoppet. Om vinteren snør det i stedet
let regn=0;function tegnRegn(q,dt,s){const mål=HIST?.regn?1:0;regn=mål>regn?min(mål,regn+dt/1.6):max(mål,regn-dt/1.8);if(regn<=0||REISE||påVei())return;
  q.save();q.globalAlpha=1;q.fillStyle=`rgba(52,66,86,${.3*regn})`;q.fillRect(0,0,w,h);const snø=L.år==='vinter'||L.sted==='nordpol',n=(snø?150:210)*regn*min(1.5,max(.6,w/900));
  if(snø){q.fillStyle='rgba(250,252,255,.9)';for(let i=0;i<n;i++){const f=.35+hash(i,5)*.65,y=(hash(i,2)*h+t*(70+90*f))%(h+20)-10,x=((hash(i,1)*(w+60)+sin(t*1.3+i)*14-KAM.x*s*.2)%(w+60)+w+60)%(w+60)-30;q.beginPath();q.arc(x,y,1.1+f*1.9,0,2*pi);q.fill()}}
  else{q.lineCap='round';for(const[a,b,W]of[[0,.5,.8],[.5,1,1.3]]){q.strokeStyle=`rgba(214,228,242,${.34+b*.22})`;q.lineWidth=W;q.beginPath();for(let i=floor(n*a);i<n*b;i++){const L0=12+hash(i,3)*14*(b+.3),y=(hash(i,2)*(h+60)+t*(620+260*b))%(h+60)-30,x=((hash(i,1)*(w+80)-y*.12-KAM.x*s*.2)%(w+80)+w+80)%(w+80)-40;q.moveTo(x,y);q.lineTo(x-L0*.14,y+L0)}q.stroke()}}
  q.restore()}
