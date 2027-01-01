// Ti små historier fra Danmarksturen: smørrebrødet, havfruen, rødgrøden, stearinlysene, lakrisen, svanen, snømannen, pinnsvinet,
// dansen på brygga og flaskeposten. Historiene står i historier.js. Her er tingene og dyrene som bare finnes i dem.
// HIST.m husker når hver ting skjedde, og alt annet regnes ut av tiden. Da er det borte av seg selv når historien er slutt.
// Det som skal rekke å gå sin vei etterpå, ligger i RESTER, og FORRIGE er historien som nettopp er slutt, så tingene tones bort i stedet for å forsvinne
const DSK={};let lagSkjerfet=null,UTEN=null;let RESTER=[],SKJERFTIL=0,FORRIGE=null,danskSist=null,danskNå=null;
const HI=()=>HIST?.m?HIST:HIST?null:FORRIGE??danskNå,tone01=()=>FORRIGE&&!HIST&&!['snømannen','svanen'].includes(FORRIGE.n)?max(0,min(1,(FORRIGE.vekk-t)/1.2)):1;
const sid=n=>HI()?.m[n]===undefined?-1:t-HI().m[n],spilles=n=>HI()?.n===n;
const myk=v=>v*v*(3-2*v);

// ---- Tegningene ----
function lagDansk(){if(DSK.L===L)return;const før=seed,k=min(7,s0*dpr*tett*1.7);seed=83;const S=(n,w,h,ox,oy,f,z=1)=>DSK[n]=sprite(w,h,k*z,ox,oy,f),ut=(g,Q)=>{g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(Q,0,0);g.restore()};
  // Smørrebrødet: hvert lag er et eget bilde, som ligger med undersiden på 0
  const lagbilde=(n,h,f)=>{S('s_'+n,48,24,24,18,f);DSK['s_'+n].h=h};
  lagbilde('fat',2,g=>vol(g,l=>{l.fillStyle='#e9eef0';l.fill(el(0,-1,21,3.6));l.fillStyle='#c9d6dc';l.fill(el(0,-1.8,15,2.2))},{r:1.4,d:.35,l:.5}));
  lagbilde('brød',4.4,g=>vol(g,l=>{l.fillStyle='#5b3a24';l.fill(rect(-16,-5,32,5,1.6));atop(l,()=>{korn(l,rect(-20,-8,40,10),.3,.3);for(let i=0;i<26;i++){l.fillStyle=rgb(['#c9a06a','#2e1a10','#8a5c38'][i%3]);l.fill(el(rr(-15,15),rr(-4.4,-.6),rr(.4,1),rr(.3,.6)))}})},{r:1.6,d:.5,l:.35}));
  lagbilde('salat',2.4,g=>vol(g,l=>{l.fillStyle='#6fae3f';const p=[[-19,-1]];for(let i=0;i<=12;i++)p.push([-19+i*3.2,i%2?-4.4:-2.4]);p.push([19,-1]);for(let i=12;i>=0;i--)p.push([-19+i*3.2,i%2?1.6:-.4]);l.fill(sm(p));atop(l,()=>{for(let i=0;i<9;i++)fold(l,[[-17+i*4,-4],[-16+i*4,1]],.7,'#e6f5b4',.7,.4)})},{r:1.4,d:.45,l:.4}));
  lagbilde('egg',2.6,g=>{for(const x of[-11,-3.6,4,11.4])vol(g,l=>{l.fillStyle='#fdfcf5';l.fill(el(x,-1.8,5.4,2.4));l.fillStyle='#f3b52c';l.fill(el(x+.2,-2.3,2.7,1.3))},{r:1.2,d:.35,l:.4})});
  lagbilde('reker',4,g=>{for(const[x,y,v]of[[-12,-2,0],[-5,-3,.4],[2,-2,-.2],[8.6,-3,.3],[13.6,-2,0],[-8.6,-4.6,.2],[-.6,-5,.1],[6,-5,-.3]]){g.save();g.translate(x,y);g.rotate(v);vol(g,l=>{l.lineWidth=3;l.strokeStyle='#f39a7c';l.beginPath();l.arc(0,1,3,pi*.95,pi*2.05);l.stroke();l.fillStyle='#e2603f';l.fill(poly([[3,1],[5.4,2.6],[2.6,3]]));atop(l,()=>{l.strokeStyle='#fff0e4';l.lineWidth=.6;for(let i=0;i<4;i++){const a=pi*1.1+i*.6;l.stroke(poly([[cos(a)*1.4,1+sin(a)*1.4],[cos(a)*4.6,1+sin(a)*4.6]],false))}})},{r:1,d:.4,l:.45});g.restore()}});
  lagbilde('ost',2.4,g=>vol(g,l=>{l.fillStyle='#f4c53a';l.fill(poly([[-18,-2.6],[18,-2.6],[15,1.6],[6,-.2],[-1,2.4],[-10,-.2],[-15,1]]))},{r:1.2,d:.4,l:.5}));
  lagbilde('tomat',2.6,g=>{for(const x of[-11,-3.6,4,11.4])vol(g,l=>{l.fillStyle='#d8372a';l.fill(rect(x-5,-3,10,3,1.4));l.fillStyle='#f59a86';for(const q of[-2.6,0,2.6])l.fill(el(x+q,-1.6,.8,.7))},{r:1,d:.4,l:.5})});
  lagbilde('agurk',2.2,g=>{for(const x of[-12,-5,2,9,14])vol(g,l=>{l.fillStyle='#3f7d3a';l.fill(rect(x-4.6,-2.4,9.2,2.6,1.2));l.fillStyle='#d9edb0';l.fill(rect(x-3.8,-2.1,7.6,1.9,1))},{r:.9,d:.35,l:.4})});
  lagbilde('kjøtt',3,g=>vol(g,l=>{l.fillStyle='#b5554e';l.fill(sm([[-17,-1],[-12,-4.4],[-6,-2.6],[0,-5],[6,-2.6],[12,-4.6],[17,-1],[10,.6],[0,0],[-10,.8]]));atop(l,()=>{for(const x of[-10,-1,8])fold(l,[[x-4,-1],[x,-4],[x+5,-1]],.9,'#f1b3a4',.7,.6)})},{r:1.4,d:.45,l:.4}));
  lagbilde('dill',7,g=>{vol(g,l=>{l.fillStyle='#f7e06a';l.fill(poly([[-9,0],[-4,-9],[1,0]]));l.fillStyle='#fff7c8';l.fill(poly([[-7,-.6],[-4,-7],[-1,-.6]]))},{r:1,d:.35,l:.4});g.strokeStyle='#4f8f3a';g.lineWidth=.7;for(let i=0;i<9;i++){const x=rr(-2,9),y=-rr(6,13);g.stroke(ln([[3.6,0],[x*.7+1,y*.6],[x,y]]));for(let j=0;j<5;j++)g.stroke(poly([[x*.8+.6,y*(.5+j*.1)],[x*.8+rr(-3,3),y*(.5+j*.1)-rr(1,2.6)]],false))}});
  // Havfruen i bronse: på steinen, i vannet og over kaikanten
  const BZ='#5f8577',BM='#496b60',BH='#34524a',bronse={r:3,d:.55,l:.6,light:'#d9f0dc'},hår=(l,x,y)=>{l.fillStyle=BH;l.fill(sm([[x-7.4,y-1],[x-6,y-8],[x,y-11],[x+7,y-9.4],[x+10.4,y-2],[x+11,y+8],[x+12.6,y+17],[x+6,y+21],[x-1,y+18],[x-6.6,y+16],[x-8,y+7]]));l.save();l.globalCompositeOperation='source-atop';for(const q of[-6,-2,3,7,10])fold(l,[[x+q*.5,y-10],[x+q,y+2],[x+q*1.1,y+18]],.8,'#9cc4b0',.55,.4);l.restore()},hode=(l,x,y)=>{l.fillStyle=BZ;l.fill(sm([[x-5.6,y+1],[x-4.8,y-4.6],[x-.6,y-7],[x+3.8,y-5],[x+5,y+1],[x+3,y+6.6],[x-.8,y+8.4],[x-4.2,y+6]]));l.fillStyle=BH;l.fill(sm([[x-6.4,y-1.6],[x-5,y-8],[x+1,y-9.6],[x+6.4,y-5],[x+6.4,y+3],[x+4,y-2.6],[x,y-5],[x-3.6,y-4]]))};
  S('fru',100,60,40,78,g=>vol(g,l=>{l.fillStyle=BZ;l.fill(tube([[6,-28,7],[-8,-31,6.6],[-19,-27,5.2]]));l.fill(tube([[-19,-27,4.8],[-9,-22,4],[4,-20,3],[15,-19,2]]));l.fill(sm([[13,-20],[25,-25],[21,-18],[26,-12],[14,-17]]));
    l.fill(tube([[6,-29,7.4],[7,-40,5.6],[4,-51,6.6]]));l.fill(tube([[3,-55,2.6],[1,-60,2.4]]));l.fill(tube([[8,-52,2.6],[14,-41,2.2],[14,-27,1.8]]));l.fill(tube([[1,-52,2.4],[-6,-42,2],[-14,-34,1.8]]));l.fill(sm([[-5,-66],[-3.4,-71],[2,-73],[7,-69],[6,-62],[0,-58.6],[-4.6,-61]]));l.fillStyle=BM;l.fill(sm([[-3,-71],[2,-75],[9,-71],[9,-62],[8,-54],[4,-58],[3,-66]]))},bronse));
  // Ansiktet vender mot venstre. Øynene er åpne når hun er levende
  const fjes=(g,x,y,glad)=>{g.fillStyle='#14231f';g.fill(el(x-2.6,y,.8,1.1));g.fill(el(x+1,y-.1,.8,1.1));g.fillStyle='#fff';g.fill(el(x-2.8,y-.4,.26,.3));g.fill(el(x+.8,y-.5,.26,.3));g.strokeStyle='#22382f';g.lineWidth=.6;g.stroke(ln(glad?[[x-3,y+3],[x-1,y+4.4],[x+1.4,y+2.8]]:[[x-2.4,y+3.8],[x-1,y+3.1],[x+.6,y+3.8]]))};
  for(const n of['','glad'])S('frusvøm'+n,70,46,34,32,g=>{vol(g,l=>hår(l,0,-15),bronse);vol(g,l=>{l.fillStyle=BZ;l.fill(tube([[2,3,5.6],[2,-3,5]]));l.fill(tube([[0,-3,2.6],[-9,-2,2.2],[-18,-5,1.8]]));l.fill(tube([[1,-8,2.4],[1,-12,2.4]]));hode(l,0,-15)},bronse);fjes(g,-.6,-14.6,n)});
  S('fruhale',40,34,20,28,g=>vol(g,l=>{l.fillStyle=BZ;l.fill(tube([[0,4,3.6],[0,-6,2.4],[1,-13,1.7]]));l.fill(sm([[0,-12],[-9,-17],[-12,-25],[-4,-22],[1,-18],[6,-23],[14,-25],[11,-16],[3,-12]]))},bronse));
  for(const n of['','glad'])S('frukant'+n,60,50,30,40,g=>{vol(g,l=>hår(l,0,-22),bronse);vol(g,l=>{l.fillStyle=BZ;l.fill(tube([[1,9,7.4],[1,0,6],[1,-8,6.6]]));l.fill(tube([[1,-12,2.6],[0,-17,2.4]]));hode(l,0,-22)},bronse);vol(g,l=>{l.fillStyle=BZ;l.fill(tube([[-4,-8,2.8],[-11,-1,2.3],[-3,2.4,1.9]]));l.fill(tube([[7,-8,2.8],[13,-1,2.3],[5,2.6,1.9]]))},bronse);fjes(g,-.6,-21.6,n)});
  lagSkjerfet=f=>S('skjerf',30,34,15,6,g=>{const m=l=>atop(l,()=>{for(let y=-6;y<28;y+=3.4)fold(l,[[-12,y],[12,y+1]],.9,'#e4c9f2',.75,.4)});vol(g,l=>{l.fillStyle=f;l.fill(sm([[1.6,1],[5.4,0],[7.4,10],[7,20],[2.4,20.6],[2.6,10]]));l.fill(sm([[4,1],[8,0],[11,8],[12,15],[8,16.4],[6,9]]));m(l)},{r:1.6,d:.45,l:.35});vol(g,l=>{l.fillStyle=f;l.fill(tube([[-6,-.6,2.6],[0,1.8,3],[6.4,-.6,2.6]]));m(l)},{r:1.6,d:.45,l:.4});g.strokeStyle=f;g.lineWidth=.5;for(let i=0;i<5;i++){g.stroke(poly([[2.8+i,20],[2.6+i,23]],false));g.stroke(poly([[8.2+i*.8,16-i*.2],[8.6+i*.8,18.6]],false))}});lagSkjerfet('#8a4fb0');
  // Skålen med rødgrød, og kannen med fløde over
  S('skål',26,20,13,12,g=>{vol(g,l=>{l.fillStyle='#f3f1ea';l.fill(sm([[-10,-4],[10,-4],[7,3],[3,5],[-3,5],[-7,3]]));atop(l,()=>{l.fillStyle='#3f6fa8';l.fillRect(-12,-1.4,24,1.4)})},{r:2,d:.4,l:.4});vol(g,l=>{l.fillStyle='#a3122c';l.fill(el(0,-4,9.4,2.7))},{r:1.2,d:.35,l:.5});g.strokeStyle='#fff6e6';g.lineWidth=1.1;g.stroke(ln([[-5,-4.2],[-2,-5.2],[2,-4],[5,-3.6],[2,-2.8],[-3,-3]]))});
  // Lakrisposen
  S('lakris',24,28,12,16,g=>{for(const[x,y,v]of[[-4,-9,.3],[1,-11,-.2],[4.6,-9,.5]]){g.save();g.translate(x,y);g.rotate(v);vol(g,l=>{l.fillStyle='#1b181c';l.fill(rect(-2.6,-3,5.2,6,1.4))},{r:.8,d:.3,l:.8});g.restore()}vol(g,l=>{l.fillStyle='#f0c331';l.fill(poly([[-8,-8],[-5,-7],[-2,-8.4],[2,-7],[5,-8.4],[8,-7.4],[7.4,8],[-7.4,8]]));l.fillStyle='#1b181c';l.fill(rect(-7.4,-3,14.8,7,0));},{r:2,d:.4,l:.45});g.fillStyle='#f7efe0';g.font='800 3.4px system-ui,sans-serif';g.textAlign='center';g.fillText('LAKRIDS',0,1.7)});
  S('lakrisbit',8,8,4,4,g=>vol(g,l=>{l.fillStyle='#1b181c';l.fill(rect(-2.4,-2.6,4.8,5.2,1.3))},{r:.8,d:.3,l:.8}));
  const måkekropp=g=>{const Q=vol(g,l=>{l.fillStyle='#f6f6f2';l.fill(sm([[-22,-13],[-8,-19],[8,-19],[14,-27],[21,-29],[26,-24],[24,-17],[16,-9],[2,-5],[-12,-7]]));atop(l,()=>blob(l,sm([[-26,-15],[-8,-20],[6,-17],[-4,-10],[-24,-10]]),'#9aa5ae',1,1.4))},{r:3,d:.32,l:.35});g.fillStyle='#22262a';g.fill(poly([[-32,-14],[-20,-15],[-20,-11]]));g.fillStyle='#e8a92e';g.fill(poly([[25,-25],[35,-22],[33,-20],[24,-20]]));g.fillStyle='#d8402e';g.fill(el(31.4,-20.8,.9,.7));return Q};
  for(const n of['','sur'])for(const st of[0,1])S('måke'+n+st,80,50,38,40,g=>{if(st){g.strokeStyle='#e0912e';g.lineWidth=1.6;for(const x of[-1,5])g.stroke(poly([[x,-7],[x,0],[x+4,0]],false))}måkekropp(g);if(n){g.strokeStyle='#16181a';g.lineWidth=.9;g.stroke(poly([[18.6,-26],[21,-24.4],[18.6,-23]],false));g.fillStyle='#e0697a';g.fill(sm([[29,-20.4],[32,-20],[31,-15],[28.6,-15.4]]))}else{g.fillStyle='#16181a';g.fill(el(20.6,-24.4,1.2,1.2))}});
  // Andungen: grå dun
  S('andkropp',44,40,22,34,g=>{const Q=vol(g,l=>{l.fillStyle='#8f8a80';l.fill(sm([[-13,-12],[-10,-17],[0,-18],[9,-17],[11,-10],[6,-4],[-4,-3],[-11,-6]]));l.fill(poly([[-11,-10],[-18,-16],[-10,-15]]));atop(l,()=>{blob(l,el(2,-5,9,3.4),'#d8d1c2',.9,2);blob(l,el(-3,-13,6,3.4),'#6e6a62',.5,1.6)})},{r:3,d:.4,l:.35});pels(Q,[-17,-19,12,-3],2600,2,.3,()=>pi*.86);pels(Q,[-17,-19,12,-3],500,1.7,.28,()=>pi*.86,{ut:1,a:.55});ut(g,Q)});
  S('andhode',30,28,12,20,g=>{vol(g,l=>{l.fillStyle='#4a4440';l.fill(sm([[6,-7],[13,-6],[14.4,-4.2],[12,-3],[6,-3.4]]))},{r:.8,d:.35,l:.5});const Q=vol(g,l=>{l.fillStyle='#8f8a80';l.fill(sm([[-6,-6],[-4,-13],[2,-15],[7,-11],[8,-5],[4,0],[3,5],[-3,5],[-4,0]]));atop(l,()=>blob(l,el(4,-3,4,3),'#d8d1c2',.85,1.6))},{r:2.2,d:.4,l:.35});pels(Q,[-7,-16,8,5],1500,1.5,.26,(x,y)=>pi*.8);ut(g,Q);g.fillStyle='#0d0b0b';g.fill(el(3.4,-7.6,1.5,1.6));g.fillStyle='#fff';g.fill(el(2.9,-8.2,.5,.5))});
  // Svanen
  S('svanekropp',110,70,58,56,g=>{const Q=vol(g,l=>{l.fillStyle='#fdfdfb';l.fill(sm([[34,-28],[30,-14],[14,-7],[-10,-6],[-30,-12],[-48,-24],[-40,-26],[-26,-34],[-6,-40],[18,-38]]));atop(l,()=>{blob(l,el(0,-6,34,5),'#9fb0c6',.6,4);for(const[y,n]of[[-30,6],[-24,7],[-18,6]])for(let i=0;i<n;i++)fold(l,[[12-i*8,y],[4-i*8,y+3.4],[-3-i*8,y+1]],1.1,'#8fa2bd',.55,.9)})},{r:6,d:.28,l:.5,dark:'#4c6185'});ut(g,Q)});
  S('svanehals',60,84,14,72,g=>{vol(g,l=>{l.fillStyle='#e8842a';l.fill(sm([[25,-59],[36,-54],[37,-51.6],[34,-51],[25,-52.6]]))},{r:1,d:.4,l:.5});vol(g,l=>{l.fillStyle='#fdfdfb';l.fill(tube([[-4,4,8],[4,-8,6],[8,-22,4.6],[4,-38,4.2],[6,-52,4.4],[14,-60,5]]));l.fill(sm([[10,-64],[18,-66],[26,-60],[27,-53],[20,-51],[12,-54]]))},{r:3,d:.28,l:.5,dark:'#4c6185'});g.fillStyle='#17151a';g.fill(sm([[22,-59.4],[26,-61],[27.6,-57],[26,-52.6],[23.6,-55]]));g.fill(el(20.4,-59,1.3,1.4));g.fillStyle='#fff';g.fill(el(20,-59.5,.4,.4))});
  S('svanevinge',90,86,70,78,g=>vol(g,l=>{l.fillStyle='#fdfdfb';l.fill(sm([[8,0],[10,-18],[0,-44],[-20,-70],[-28,-68],[-34,-60],[-42,-56],[-46,-44],[-54,-38],[-52,-26],[-56,-18],[-44,-8],[-20,0]]));atop(l,()=>{for(const p of[[[2,-10],[-10,-40],[-24,-64]],[[-2,-8],[-20,-32],[-38,-52]],[[-6,-5],[-28,-22],[-50,-34]],[[-10,-3],[-30,-12],[-52,-18]]])fold(l,p,1.6,'#8fa2bd',.6,1.2)})},{r:4,d:.28,l:.5,dark:'#4c6185'}));
  // Pinnsvinet: piggene ligger bakover når han går, og på to bein ser vi magen
  const pigger=(l,p,n)=>{l.lineCap='round';for(let i=0;i<n;i++){const[x,y,v]=p(i/n),L=rr(4.4,6.6);l.strokeStyle=rgb(['#4a3524','#6d5138','#2e2018'][i%3]);l.lineWidth=.75;l.beginPath();l.moveTo(x,y);l.lineTo(x+cos(v)*L,y+sin(v)*L);l.stroke();l.strokeStyle='#e6d3b0';l.lineWidth=.5;l.beginPath();l.moveTo(x+cos(v)*L*.74,y+sin(v)*L*.74);l.lineTo(x+cos(v)*L,y+sin(v)*L);l.stroke()}},snute=(g,x,y,glad)=>{vol(g,l=>{l.fillStyle='#c9a47c';l.fill(sm([[x-7,y-5],[x,y-6.4],[x+8,y-1.6],[x+12,y+1.4],[x+8,y+3.6],[x-2,y+4.4],[x-8,y+2]]))},{r:1.8,d:.4,l:.35});g.fillStyle='#17100c';g.fill(el(x+12,y+1.2,1.8,1.5));g.fill(el(x+3,y-1.8,1.4,1.5));g.fillStyle='#fff';g.fill(el(x+2.6,y-2.3,.5,.5));g.fillStyle='#a9835c';g.fill(el(x-5,y-4.4,2.4,2.8));g.strokeStyle='#3c2615';g.lineWidth=.6;g.stroke(ln(glad?[[x+4,y+1.8],[x+7,y+3.4],[x+10,y+2.4]]:[[x+5,y+3],[x+7.4,y+2.2],[x+10,y+2.8]]))};
  S('svin',52,36,26,30,g=>{snute(g,13,-8);vol(g,l=>{l.fillStyle='#5a4230';l.fill(sm([[-17,-3],[-18,-12],[-10,-21],[2,-22],[11,-16],[13,-8],[9,-3],[0,-1.6]]))},{r:3,d:.45,l:.25});pigger(g,()=>{const x=rr(-17,11),y=-rr(5,20)*sqrt(max(.1,1-((x+3)/16)**2));return[x,y,pi+.35+(x+3)*.022+rr(-.2,.2)-(20+y)*-.012]},330)});
  S('svinopp',44,52,22,46,g=>{vol(g,l=>{l.fillStyle='#8a6a4a';for(const x of[-4,4])l.fill(el(x+1.6,-1.6,4,2))},{r:1,d:.4,l:.3});pigger(g,i=>{const y=-4-rr(0,29);return[-6+rr(-3,3),y,pi+rr(-.4,.35)+(y+18)*-.025]},150);vol(g,l=>{l.fillStyle='#5a4230';l.fill(sm([[-9,-4],[-11,-18],[-7,-31],[0,-34],[7,-29],[9,-16],[7,-3],[0,-1]]));atop(l,()=>blob(l,sm([[0,-3],[-2,-14],[2,-26],[10,-26],[12,-10],[8,-3]]),'#d9bb92',1,1.6))},{r:3,d:.4,l:.3});pigger(g,i=>{const y=-8-rr(0,27);return[-7+rr(-3,4),y,pi+rr(-.3,.3)+(y+18)*-.03]},170);vol(g,l=>{l.fillStyle='#8a6a4a';l.fill(tube([[4,-21,1.9],[9.4,-17,1.6],[11.6,-20,1.4]]))},{r:1,d:.4,l:.3});snute(g,4,-32,1)});
  S('svinfot',8,10,4,2,g=>vol(g,l=>{l.fillStyle='#8a6a4a';l.fill(tube([[0,0,1.6],[.6,4.6,1.4]]));l.fill(el(1.4,5.6,2.4,1.2))},{r:.8,d:.4,l:.3}));
  // Snømannen: kulene, og pynten han får
  const snø={r:7,d:.3,l:.5,dark:'#5a74a0'};S('snøkule',64,64,32,32,g=>vol(g,l=>{l.fillStyle='#f3f7fc';const p=[];for(let i=0;i<16;i++){const a=i/16*2*pi,r=28+rr(-1.2,1.2);p.push([cos(a)*r,sin(a)*r])}l.fill(sm(p));atop(l,()=>{for(let i=0;i<26;i++)blob(l,el(rr(-26,26),rr(-26,26),rr(1.4,4),rr(1,2.4)),i%2?'#ffffff':'#b9cbe2',.5,1.4)})},snø));
  S('snøpynt',60,44,30,34,g=>{vol(g,l=>{l.fillStyle='#2b2d33';l.fill(rect(-17,-7,34,5,2));l.fill(rect(-11,-29,22,24,2));l.fillStyle='#b5322b';l.fillRect(-11,-11,22,4.6)},{r:3,d:.45,l:.45})});
  S('snøskjerf',64,50,32,8,g=>{const f='#c23a30',m=l=>atop(l,()=>{for(let x=-30;x<30;x+=6)fold(l,[[x,-8],[x+1,40]],1.6,'#f6e9d0',.8,.4)});vol(g,l=>{l.fillStyle=f;l.fill(sm([[8,2],[16,1],[19,20],[18,34],[10,35],[11,18]]));atop(l,()=>{for(let y=4;y<36;y+=6)fold(l,[[4,y],[24,y]],1.6,'#f6e9d0',.8,.4)})},{r:2,d:.45,l:.35});vol(g,l=>{l.fillStyle=f;l.fill(tube([[-19,-1,4],[0,4,4.8],[19,-1,4]]));m(l)},{r:2.4,d:.45,l:.4})});
  S('snønese',28,14,4,7,g=>vol(g,l=>{l.fillStyle='#f07f22';l.fill(sm([[-2,-3.4],[4,-3.2],[13,-1],[21,.8],[12,2],[3,3.4],[-2,3.2]]));l.strokeStyle='rgba(150,60,10,.55)';l.lineWidth=.5;for(const x of[3,8,12])l.stroke(ln([[x,-2.4],[x+.8,-.4]]))},{r:1.6,d:.4,l:.5}));
  S('kvist',50,14,6,7,g=>vol(g,l=>{l.fillStyle='#6b4a30';l.fill(tube([[0,0,1.7],[16,-1.4,1.5],[34,1,1.1]]));l.fill(tube([[18,-1,1],[25,-5,.7]]))},{r:.9,d:.45,l:.4}));
  // Flasken, kartet og skatten
  S('flaskepost',20,44,10,24,g=>{vol(g,l=>{l.fillStyle='rgba(86,140,104,.78)';l.fill(sm([[-6,16],[-6.4,-2],[-5,-8],[-2.2,-12],[-2.2,-19],[2.2,-19],[2.2,-12],[5,-8],[6.4,-2],[6,16],[0,18]]));},{r:2,d:.4,l:.6});g.save();g.rotate(.12);vol(g,l=>{l.fillStyle='#ecd9a8';l.fill(rect(-3,-7,6,20,1.6));l.fillStyle='#b5322b';l.fillRect(-3.2,1,6.4,2)},{r:1,d:.35,l:.4});g.restore();g.fillStyle='#b98a56';g.fill(rect(-1.8,-23,3.6,5,1));g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.9;g.stroke(ln([[-4.2,-4],[-4.4,10]]))});
  S('kartrull',30,26,15,13,g=>{vol(g,l=>{l.fillStyle='#ecd9a8';l.fill(sm([[-12,-9],[0,-10],[12,-9],[11,0],[12,9],[0,8],[-12,9],[-11,0]]))},{r:1.6,d:.35,l:.4});g.strokeStyle='#7a5a34';g.lineWidth=.8;g.setLineDash([1.6,1.4]);g.stroke(ln([[-8,5],[-3,0],[2,2],[6,-3]]));g.setLineDash([]);g.strokeStyle='#c0272d';g.lineWidth=1.3;g.stroke(poly([[4.6,-5.4],[8.4,-1.6]],false));g.stroke(poly([[8.4,-5.4],[4.6,-1.6]],false))});
  S('bein',34,18,17,9,g=>vol(g,l=>{l.fillStyle='#f3ead6';l.fill(tube([[-9,0,2.4],[9,0,2.4]]));for(const x of[-10.4,10.4])for(const y of[-2.6,2.6])l.fill(el(x,y,3.6,3.3))},{r:1.8,d:.4,l:.5}));
  S('hull',90,34,45,17,g=>{blob(g,el(0,0,33,9),'#0f0b09',1,1.6);g.fillStyle='#2c1f16';g.fill(el(0,0,31,8));blob(g,el(0,3,24,5),'#080504',.9,3)});
  S('haug',70,40,35,34,g=>vol(g,l=>{l.fillStyle='#8a6a48';l.fill(sm([[-28,2],[-18,-10],[-6,-19],[4,-20],[16,-10],[27,2],[0,5]]));atop(l,()=>{for(let i=0;i<70;i++){l.fillStyle=rgb(['#5d432b','#b08c62','#7a5a3a'][i%3]);l.fill(el(rr(-27,27),rr(-19,3),rr(1,3),rr(.8,2)))}})},{r:4,d:.45,l:.35}));
  S('stein',20,14,10,9,g=>vol(g,l=>{l.fillStyle='#8f8b86';l.fill(rect(-7,-7,14,8,2.4));atop(l,()=>korn(l,rect(-10,-10,20,14),.3,.4))},{r:2,d:.45,l:.45}));
  DSK.L=L;seed=før}

// ---- Folk som bare er med her ----
const FØLGE={dansk:[{kjønn:'dame',alder:'sekstiåra',form:'rund',hud:HUDER[0],øyne:ØYNE[0],nese:'liten',frisyre:'bob',hår:HÅRF[8],briller:'runde',bygning:'vanlig',høyde:'middels',klær:'skalljakke',jakke:'#c33a3a',bukse:BUKSEF[1],sko:SKOF[3],skjerf:'skjerf',skjerffarge:'#d9a13b',plagg:'ingen'},{jakke:'#c33a3a',skjerf:'#f1ead9'}],
  han:[{kjønn:'mann',alder:'syttiåra',form:'smal',hud:HUDER[0],øyne:ØYNE[2],nese:'stor',frisyre:'kort',hår:HÅRF[7],skjegg:'bart',briller:'runde',bygning:'slank',høyde:'middels',klær:'genser',jakke:'#6b5a48',bukse:BUKSEF[2],sko:SKOF[0],plagg:'ingen'},{jakke:'#6b5a48'}],
  hun:[{kjønn:'dame',alder:'syttiåra',form:'rund',hud:HUDER[0],øyne:ØYNE[4],nese:'liten',frisyre:'bob',hår:HÅRF[7],briller:'ingen',bygning:'vanlig',høyde:'lav',klær:'genser',jakke:'#5b7fa6',bukse:BUKSEF[3],sko:SKOF[2],skjerf:'skjerf',plagg:'ingen'},{jakke:'#5b7fa6',skjerf:'#e7c3cf'}]};
A.kunde2={...A.kunde,n:'kunde2',vei:[]};
function lagFølge(n,slag){const før=seed,k=s0*dpr*tett,[o,f,pynt1]=FØLGE[slag],T=Object.assign(tolk(rens(o),false,''),f);seed=57+slag.length*7;PERS[n]=lagPerson(T,min(4*tett,k*1.4));pynt1?.(PERS[n]);seed=før;for(const l of[blend,SIST,VEND,HODE])delete l[n];return Object.assign(A[n],{x:-600,y:118,dir:1,sk:PERS[n].skala,borte:true,vei:[],går:false,still:'stå',svar:0,har:null,nede:null,fr:null,akt:'hist',v:0,reis:0,ut:false})}
const lagRoller=K=>K===true?{k:lagKunde()}:K==='par'?{k:lagFølge('kunde','han'),m:lagFølge('kunde2','hun')}:K?{k:lagFølge('kunde',K)}:{};
// Det gamle paret holder hverandre i hånden når de går
function parhånd(a,P){const o=a===A.kunde?A.kunde2:A.kunde;if(HIST?.h.kunde!=='par'||!a.går||!o.går||P.vis!=='side'||abs(a.x-o.x)>84)return P;const z=fs(a.y)*a.sk,X=((a.x+o.x)/2-a.x)*a.dir/z,k=X<0?'f':'n';P[k]=[X,-90-abs(X)*.1];P['v'+k]=-.3*sign(X);return P}
// Et ansikt som ikke er blant de vanlige: sur av lakris, eller med solbriller
function ekstraFjes(D,u){if(!D||D.hode[1+u])return;const før=seed;seed=11;for(const side of[0,1])D.hode[side+u]=sprite(56,70,D.hode[side+''].k,28,34,g=>{g.scale(D.hs,D.hs);ansikt(g,{...D.A,vend:side?9:2.5,uttrykk:u==='sol'?'latter':u,...(u==='sol'?{briller:'sol'}:{})})});if(D.A.rom)for(const s of[0,1])iHjelm(D.hode[s+u],s===1);seed=før}

// ---- Smørrebrødet ----
const TÅRN=['fat','brød','salat','egg','reker','brød','ost','tomat','agurk','brød','kjøtt','salat','egg','reker','brød','ost','tomat','kjøtt','agurk','brød','salat','egg','reker','dill'],TÅRNX=330;
const bordY=()=>47-62*fs(47);
function tegnTårn(q){const u=sid('smør');if(u<0)return;const f=fs(47)*1.12,ras=sid('ras'),napp=sid('napp');let h=0;const x0=TÅRNX,y0=bordY()+3;
  TÅRN.forEach((n,i)=>{const c=DSK['s_'+n],inn=u-i*.36;if(inn<0)return;const fall=1-min(1,inn/.24),H=h;h+=c.h;let y=y0-H*f-fall*fall*46,x=x0+sin(t*1.7+i*.12)*i*i*.022*(napp>=0?1.9:1),v=0,a=min(1,inn*8);
    if(i===1&&napp>=0)return;if(i>1&&napp>=0)y+=min(1,napp/.18)**2*DSK.s_brød.h*f;
    if(ras>=0&&i>1){const s=hash(i,4)-.5,T=max(0,ras-(TÅRN.length-i)*.014),bakke=104+hash(i,7)*24,vx=(s*230+(s>0?34:-34)),vy=-60-hash(i,9)*80,Y=y+vy*T+330*T*T;x+=vx*min(T,.72+hash(i,3)*.2);v=s*9*min(T,.8);const P=min(T,.95),paa=abs(x-326)<48;y=min(Y,paa?bordY()-hash(i,5)*7:bakke);if(y===bakke||paa&&Y>y)v=hash(i,6)*.5-.25}
    q.save();q.globalAlpha*=a;q.translate(x,y);q.rotate(v);c.sett(q,0,0,f*(y>60?1.1:1));q.restore()})}
// Hunden hopper så høyt at munnen når bordplaten, uansett hvor stor den er
function tilBordet(){const d=HI().r.d,M=munn(HUND,dyrStill(HUND,'stå',0));d.vei=[[TÅRNX-6-M[0]*fs(100),100]];d.sluttdir=1;d.gjør='stå'}
const bordhopp=()=>{const d=HI().r.d,M=munn(HUND,dyrStill(HUND,'stå',0));d.zm=max(0,(d.y-bordY())/fs(d.y)+M[1])};

// ---- Havfruen ----
const FRU=[-82,-54],KANT=[-164,-57];
function fruNå(){const s=sid('stup');if(!spilles('havfruen')||s<0)return{på:'stein',skjerf:SKJERFTIL>t||sid('hjemme')>=0};const hj=sid('hjem');
  if(hj>=0){if(hj<.5)return{på:'dykk',x:KANT[0],y:KANT[1],u:hj/.5,skjerf:1};const v=(hj-.5)/2.6;if(v<1)return{på:'svøm',x:lerp(KANT[0],-108,myk(v)),y:-66-sin(v*pi)*16,dir:1,skjerf:1};const o=(hj-3.1)/.7;return o<1?{på:'opp',u:o,skjerf:1}:{på:'stein',skjerf:1}}
  if(s<.8)return{på:'stup',u:s/.8};const v=(s-.8)/3.4;if(v<1){const a=v*2*pi;return{på:'svøm',x:-112-sin(v*pi/2)*52+sin(a)*16,y:-70-sin(v*pi)*27,dir:v<.8?-1:1}}return{på:'kant',x:KANT[0],y:KANT[1],skjerf:sid('skjerf')>.7,u:min(1,(s-4.2)/.4)}}
function tegnFru(q){const F=fruNå(),fryser=spilles('havfruen')&&sid('hutrer')>=0&&!F.skjerf?sin(t*46)*.55:0,ring=(x,y,r,a)=>{q.strokeStyle=`rgba(255,255,255,${a})`;q.lineWidth=1.1;for(const k of[1,1.6])q.stroke(el(x,y,r*k,r*k*.24))};q.save();
  if(F.på==='stein'){q.translate(FRU[0]+fryser,FRU[1]);DSK.fru.sett(q,0,0);if(F.skjerf)DSK.skjerf.sett(q,2.4,-55.4,.92)}
  else if(F.på==='stup'||F.på==='opp'){const v=F.på==='opp'?1-F.u:F.u,x=lerp(FRU[0],-112,v),y=lerp(FRU[1],-58,v)-sin(v*pi)*24;q.beginPath();q.rect(-300,-300,500,300-62+(v<.6?40:0));q.clip();q.translate(x,y);q.rotate(-v*1.5);DSK.fru.sett(q,0,v*22);if(F.skjerf)DSK.skjerf.sett(q,2.4,-55.4+v*22,.92)}
  else if(F.på==='svøm'){const y=F.y+sin(t*4)*.8;ring(F.x,F.y+1,15+sin(t*4)*2,.5);q.save();q.beginPath();q.rect(-400,-400,800,400+F.y);q.clip();const h=sin(t*3.4);if(h>.1)DSK.fruhale.sett(q,F.x-F.dir*31,F.y+16-h*15,.85);DSK['frusvøm'+(F.skjerf?'glad':'')].sett(q,F.x,y,1,F.dir>0);if(F.skjerf)DSK.skjerf.sett(q,F.x,y-9,.8);q.restore()}
  else{const ned=F.på==='dykk'?F.u:1-F.u;ring(F.x,F.y+6,14,.4);q.save();q.beginPath();q.rect(-400,-400,800,400+F.y+5);q.clip();DSK['frukant'+(F.skjerf?'glad':'')].sett(q,F.x+fryser,F.y+ned*30,1.08);if(F.skjerf)DSK.skjerf.sett(q,F.x+.6+fryser,F.y-15.6+ned*30,.86);q.restore()}
  q.restore();for(const[n,x,o]of[['stup',-112,.62],['hjem',KANT[0],.1],['hjem',-108,2.9]]){const u=sid(n)-o;if(u<0||u>.7)continue;q.fillStyle=`rgba(255,255,255,${.85*(1-u/.7)})`;for(let i=0;i<12;i++){const a=-pi*(.12+.76*hash(i,2)),r=(20+hash(i,5)*34)*u*1.5;q.fill(el(x+cos(a)*r,-62+sin(a)*r+70*u*u,1.8,1.8))}}
  // Skjerfet på vei fra hånden hennes og ned til havfruen
  const v=sid('skjerf');if(v>=0&&v<.7){const a=HI().r.a,P=stilling(a),z=fs(a.y)*a.sk,k=myk(v/.7);DSK.skjerf.sett(q,lerp(a.x+P.n[0]*a.dir*z,KANT[0],k),lerp(a.y+P.n[1]*z,KANT[1]-15,k),.95)}}

// ---- Stearinlysene ----
const LYSE=[[300,0],[352,0],[312,0],[340,0],[288,0],[364,0],...[...Array(16)].map((_,i)=>[-30+((i*7)%16)*39+(i%3)*5,138+(i%3)*6])];
const antallLys=()=>{const a=sid('lys1')>=.9?1:0,b=sid('lys2')>=.9?1:0,c=sid('mange');return a+b+(c<0?0:min(LYSE.length-2,floor(c/.24)))};
function lysNå(i){const c=i===0?sid('lys1')-.9:i===1?sid('lys2')-.9:sid('mange')-(i-1)*.24;return c}
const lyspunkt=([x,y])=>y?[x,y,fs(y)*1.25]:[x,bordY()+2+(x%7)*.5,fs(47)*1.1];
function lyskø(l){l.push([47.3,()=>{for(let i=0;i<6;i++)if(lysNå(i)>=0||i<2&&sid('lys1')>=0&&i===0){const[x,y,f]=lyspunkt(LYSE[i]);FJÆR.stearinlys.sett(ag,x,y,f)}}]);for(let i=6;i<LYSE.length;i++){const u=lysNå(i);if(u>=0)l.push([LYSE[i][1],()=>{const[x,y,f]=lyspunkt(LYSE[i]),k=kl(0,.25,u);FJÆR.stearinlys.sett(ag,x,y,f*(.6+.4*k));skygger.push([{x,y,dir:1},-12,-4,26,8])}])}}
function flammer(q,n){for(const bord of[true,false]){const tegn=(måte,f)=>bord?SLØR.hygge&&bakom(SLØR.hygge,måte,f):(q.save(),q.globalCompositeOperation=måte,f(q),q.restore()),I=LYSE.map((p,i)=>i).filter(i=>(i<6)===bord&&lysNå(i)>=0);if(!I.length)continue;
    tegn('lighter',q=>{for(const i of I){const[x,y,f]=lyspunkt(LYSE[i]),r=(30+46*n)*(1+sin(t*11+i)*.02);q.globalAlpha=(bord?.4+.35*n:.2+.16*n)*min(1,lysNå(i)*3)*tone01();q.drawImage(GLØD.varm,x-r,y-23*f-r,r*2,r*2)}q.globalAlpha=1});
    tegn('source-over',q=>{q.globalAlpha=tone01();for(const i of I){const[x,Y,f]=lyspunkt(LYSE[i]),y=Y-24.4*f,b=sin(t*11+i*2)*.5+sin(t*17.3+i)*.3,k=min(1,lysNå(i)*4);q.fillStyle='#ffa733';q.fill(sm([[x+b,y-8*f*k],[x+2.6*f*k,y-1],[x,y+2.6*f],[x-2.6*f*k,y-1]]));q.fillStyle='#fff3c0';q.fill(sm([[x+b*.6,y-4.8*f*k],[x+1.3*f,y],[x,y+2*f],[x-1.3*f,y]]))}})}
  // Til slutt er det så lyst at de trenger solbriller
  const c=sid('mange');if(c>0){const a=kl(1.6,5.4,c)*tone01();q.save();q.globalCompositeOperation='lighter';q.globalAlpha=a*(.34+.14*n);q.drawImage(GLØD.varm,326-620,40-620,1240,1240);q.globalAlpha=a*.2;q.drawImage(GLØD.gul,326-300,-300,600,600);q.restore()}}
function dyrebriller(q){if(sid('briller')<0||HI().r.d.går)return;const d=A.dyr,f=fs(d.y),P=blend.dyr;if(!P||P.ligg||VEND.dyr&&abs(sin(VEND.dyr.v))>.4)return;const M=munn(HUND,P),c=HUND.cm,[bx,by]=HUND.slag==='dachs'?[-27,-20]:HUND.slag==='bichon'?[-20,-25]:HUND.katt?[-15,-15]:[-24,-26];q.save();q.translate(d.x,d.y-(d.z||0)*f);q.scale(f*d.dir,f);q.translate(M[0],M[1]);q.rotate(M[2]);q.translate(bx*c,by*c);q.scale(c,c);q.strokeStyle='#17181c';q.lineWidth=2.4;q.stroke(poly([[-4,-1],[-26,2]],false));q.fillStyle='#17181c';q.fill(rect(-7,-7,16,12.6,4));q.fill(rect(11,-6,9,11,3.6));q.stroke(poly([[7,-3],[13,-3]],false));q.fillStyle='rgba(255,226,150,.75)';q.fill(poly([[-4,-5],[1,-5],[-3,3],[-5.6,3]]));q.restore()}

// ---- Måken som smaker på lakrisen ----
const DALAND=[262,122];
function lakrisHånd(){const a=HI().r.a,z=fs(a.y)*a.sk;return[a.x+25*a.dir*z,a.y-108*z]}
function måkeNå(){const u=sid('måke');if(u<0)return null;const[hx,hy]=lakrisHånd(),f=fs(DALAND[1])*1.12,T=u-3;
  if(u<1.7){const v=u/1.7,e=1-(1-v)**1.6;return{x:lerp(-420,hx-38,e),y:lerp(-330,hy+22,e)+sin(v*pi)*50,dir:1,fly:1,vri:.2,pose:0}}if(u<3){const v=(u-1.7)/1.3;return{x:lerp(hx-38,DALAND[0],myk(v)),y:lerp(hy+22,DALAND[1],v)-sin(v*pi)*70,dir:1,fly:1,vri:-.1,pose:1}}
  const b=sid('lever');if(b<0)return{x:DALAND[0],y:DALAND[1],dir:1,pose:T<.6?2:3,pikk:T>.6&&T<1.5?sin((T-.6)/.9*pi*3)**2:0,sur:T>1.9,rist:T>1.9&&T<3.6?sin(t*26)*.16:0};
  if(b<1.3){const v=myk(b/1.3);return{x:lerp(DALAND[0],hx+40,v),y:lerp(DALAND[1],hy+24,v)-sin(v*pi)*40,dir:-1,fly:1,vri:.05,pose:1,sur:1}}if(b<1.7)return{x:hx+40,y:hy+24+sin(t*9)*2,dir:-1,fly:1,vri:-.2,pose:b<1.5?1:0,sur:1};const v=(b-1.7)/1.9;return v<1?{x:lerp(hx+40,760,v*v*.4+v*.6),y:hy+24-v*380,dir:1,fly:1,vri:-.24,pose:0,sur:1}:null}
const poseBorte=()=>sid('måke')>=1.7&&!(sid('lever')>=1.5);
function tegnFugl(q){const M=måkeNå();if(!M)return;const f=fs(118)*1.12;q.save();q.translate(M.x,M.y);q.scale(M.dir*f,f);if(M.fly){q.rotate(M.vri);DSK['måke'+(M.sur?'sur':'')+'0'].sett(q,0,0);const v=sin(t*13);for(const[s,c]of[[1,'#8d98a2'],[-1,'#b4bec6']]){q.fillStyle=c;q.fill(sm([[-8,-16],[4,-17],[2-s*4,-24-v*22],[-12-s*8,-28-v*34],[-22-s*6,-24-v*32],[-14,-18-v*8]]))}}
  else{skygger.push([{x:M.x,y:M.y,dir:1},-22,-5,44,10]);q.rotate((M.pikk||0)*.5+(M.rist||0));DSK['måke'+(M.sur?'sur':'')+'1'].sett(q,0,0)}
  if(M.pose===1)DSK.lakris.sett(q,34,-10,1);q.restore();if(M.pose>1){const z=fs(DALAND[1]);q.save();q.translate(DALAND[0]+50*z,DALAND[1]+2);q.rotate(M.pose>2?1.25:0);DSK.lakris.sett(q,0,-8*z,z);q.restore();if(M.pose>2)for(const[x,y]of[[72,3],[80,-1],[66,6]])DSK.lakrisbit.sett(q,DALAND[0]+x*z,DALAND[1]+y,z)}}

// ---- Andungen som ble til en svane ----
// SPOR er veien dyret har gått, og andungen går i det samme sporet litt bak
let SPOR=[],AND=null;const gikkLangs=()=>{const d=A.dyr,s=SPOR.at(-1);if(!s||hypot(d.x-s[0],d.y-s[1])>3)SPOR.push([d.x,d.y]);if(SPOR.length>900)SPOR.shift()};
function andliv(dt){const G=AND;if(!G)return;if(L.sted!==G.sted||REISE){AND=null;return}if(!spilles('svanen')&&!G.slutt)G.slutt=t;if(G.slutt){G.mål=[-620,126];if(G.x<-580){AND=null;return}}else{gikkLangs();if(sid('speil')>=0&&sid('følg')<0){G.mål=[-128,-88];if(!G.våt&&hypot(G.x+128,G.y+88)<8)G.våt=t}else{let igjen=(G.svane?96:64)*(HUND.cm>.42?1.15:1)*fs(A.dyr.y)*.8,p=[A.dyr.x,A.dyr.y];for(let i=SPOR.length-1;i>=0&&igjen>0;i--){igjen-=hypot(p[0]-SPOR[i][0],p[1]-SPOR[i][1]);p=SPOR[i]}G.mål=igjen>0?null:p}}
  const m=G.mål,d=m?hypot(m[0]-G.x,(m[1]-G.y)*1.4):0;G.v=lerp(G.v,d>4?min(G.slutt?150:190,40+d*2.1):0,min(1,dt*7));if(d>1){const q=min(d,G.v*dt);G.c+=q/(G.svane?34:13);if(abs(m[0]-G.x)>4)G.dir=m[0]>G.x?1:-1;G.x+=(m[0]-G.x)/d*q;G.y+=(m[1]-G.y)/d*q}
  if(sid('bytt')>=0&&!G.svane){G.svane=t}}
const påVann=()=>AND.y<-57;
function tegnAnd(q){const G=AND,f=fs(G.y),vann=påVann(),går=G.v>8&&!vann,c=G.c*2*pi,byt=sid('bytt');q.save();if(vann){q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=1;const r=(G.svane?34:18)*f+sin(t*3)*2;for(const k of[1,1.45])q.stroke(el(G.x,G.y,r*k,r*k*.16));q.beginPath();q.rect(-900,-900,1800,900+G.y);q.clip()}q.translate(G.x,G.y+(vann?4+sin(t*2.6)*.8:0));const lys=byt>=0&&byt<1.5?sin(byt/1.5*pi):0;
  const fot=(x,p,L,z,col)=>{if(vann)return;const u=går?sin(c+p):0,l=går?max(0,cos(c+p)):0;q.strokeStyle=q.fillStyle=col;q.lineWidth=1.8*z;const X=x+u*4*z,Y=-l*4*z;q.beginPath();q.moveTo(x,-L);q.lineTo(X,Y-1);q.stroke();q.fill(sm([[X-1.4*z,Y-1.6*z],[X+6*z,Y-.8*z],[X+6*z,Y+.6],[X-1.6*z,Y+.4]]))};q.scale(f*G.dir,f);
  const dun=byt>=0?kl(.4,.95,byt):G.svane?1:0;if(!vann)skygger.push([{x:G.x,y:G.y,dir:1},-16-dun*16,-5,34+dun*32,10]);
  if(dun<1){q.save();q.globalAlpha=1-dun;const z=1.12+dun*.5;q.scale(z,z);fot(-2,0,6,1,'#5a5450');fot(3,pi,6,1,'#6e6862');q.rotate(går?sin(c)*.09:0);DSK.andkropp.sett(q,0,0);const speil=G.våt&&byt<0;q.translate(8,-15+(speil?4:0));q.rotate(speil?.55+sin(t*2)*.06:sin(t*2.2)*.05);DSK.andhode.sett(q,0,0);q.restore()}
  if(dun>0){const z=.86*lerp(.45,1,dun),opp=byt>=0&&byt<2.6?kl(.6,1.1,byt)*(1-kl(1.9,2.6,byt)):0;q.save();q.globalAlpha=dun;q.scale(z,z);fot(-6,0,10,1.8,'#2d2a2c');fot(8,pi,10,1.8,'#3b373a');q.rotate(går?sin(c)*.03:0);const vinge=(x,k)=>{q.save();q.translate(x,-30);q.rotate(-.1+sin(t*9)*.16*opp);q.scale(k,k*opp);DSK.svanevinge.sett(q,0,0);q.restore()};if(opp>.03)vinge(14,.92);DSK.svanekropp.sett(q,0,0);if(opp>.03)vinge(4,1);q.translate(27,-29);q.rotate(går?sin(c*2)*.02:sin(t*1.1)*.03);DSK.svanehals.sett(q,0,0);q.restore()}
  q.restore();if(lys){q.save();q.globalAlpha=lys*.8;q.globalCompositeOperation='lighter';const r=70*f;q.drawImage(GLØD.varm,G.x-r,G.y-28*f-r,r*2,r*2);q.restore();q.fillStyle='#fffdf0';for(let i=0;i<14;i++){const a=i*.45+byt*2.4,r=(16+hash(i,3)*44)*f*kl(0,1.2,byt);q.globalAlpha=lys*(.5+.5*sin(t*14+i));q.fill(sm([[G.x+cos(a)*r,G.y-30*f+sin(a)*r-4],[G.x+cos(a)*r+1.3,G.y-30*f+sin(a)*r],[G.x+cos(a)*r,G.y-30*f+sin(a)*r+4],[G.x+cos(a)*r-1.3,G.y-30*f+sin(a)*r]]))}q.globalAlpha=1}}
// Speilbildet i vannet: først en andunge, og så ser den hvem den egentlig er
function tegnSpeil(q){const G=AND;if(!G||!påVann())return;const f=fs(G.y),k=G.svane?1:G.våt?kl(.7,1.9,t-G.våt):0;q.save();q.beginPath();q.rect(G.x-90,G.y,180,33);q.clip();q.translate(G.x,G.y);q.scale(f*G.dir,-f*.5);q.transform(1,0,sin(t*2.4)*.07,1,0,0);
  q.globalAlpha=.55*(1-k);DSK.andkropp.sett(q,0,4,1.12);DSK.andhode.sett(q,9,-13,1.12);q.globalAlpha=.62*k;const z=G.svane?.86:.62;DSK.svanekropp.sett(q,0,6,z);DSK.svanehals.sett(q,27*z,-25*z,z);q.restore()}

// ---- Snømannen ----
const MANN=[156,102];
function snømannNå(){const f=fs(MANN[1])*1.5,l=[],k=[sid('kule1'),sid('kule2'),sid('kule3')];
  const R=[22,16.6,12.2].map(r=>r*f),Y=[MANN[1]-R[0]*.9,0,0];Y[1]=Y[0]-R[0]*.86-R[1]*.7;Y[2]=Y[1]-R[1]*.86-R[2]*.74;
  // Den første ruller foran a, den andre foran b, og så løftes de på plass
  for(const i of[0,1,2]){const u=k[i];if(u<0)continue;const a=i===1?HI()?.r?.b:HI()?.r?.a,rull=[2.6,2.6,0][i],s=i===1?-1:1;if(u<rull&&a){const v=u/rull,r=R[i]*lerp(.3,1,v);l.push([a.x+s*(38*fs(a.y)*a.sk*.8+r*.72),MANN[1]+3-r*.94,r,u*3*s,1])}else{const v=i?min(1,(u-rull)/.7):1,x0=i===1?MANN[0]+58:MANN[0]-50,y0=MANN[1]-R[i];l.push([lerp(x0,MANN[0],myk(v)),i?lerp(y0,Y[i],myk(v))-sin(v*pi)*26:Y[0],R[i]*(i===2?kl(0,.3,u)*.5+.5:1),i*2+s*rull*3*(i===1?0:0),0])}}return{l,R,Y,f}}
function nesested(M){return[MANN[0]+M.R[2]*.5,M.Y[2]+M.R[2]*.12]}
function tegnSnømann(q,E){const e=RESTER.find(q=>q.slag==='snø'),M=e?.M||snømannNå(),se=e?{hatt:9,nese:-1,pinne:9,stjålet:9}:{hatt:sid('hatt'),nese:sid('nese'),pinne:sid('pinnenese'),stjålet:sid('snapp2')};if(!M.l.length)return;q.save();if(e)q.globalAlpha=e.a;
  const K=(p,i)=>{q.save();q.translate(p[0],p[1]);q.rotate(p[3]);DSK.snøkule.sett(q,0,0,p[2]/28);q.restore()};skygger.push([{x:M.l[0][0],y:MANN[1]+2,dir:1},-30,-7,62,15]);M.l.forEach(K);
  if(se.hatt>=0&&M.l[2]){const u=min(1,se.hatt/.4),X=MANN[0],Y=M.Y,R=M.R,z=M.f;DSK.snøskjerf.sett(q,X,Y[2]+R[2]*.86,z*.62*u);DSK.snøpynt.sett(q,X-1,Y[2]-R[2]*.66-(1-u)*30,z*.72);
    q.fillStyle='#1c1d22';for(const y of[-.35,.05,.45])q.fill(el(X+R[1]*.16,Y[1]+R[1]*y+3,2.6,2.6));const o=se.stjålet>=0&&!(se.pinne>=0)?1:0;for(const s of[-1,1]){q.fill(el(X+R[2]*(.22+s*.3),Y[2]-R[2]*.2,o?2.9:2.4,o?3.3:2.6));q.fillStyle='#fff';q.fill(el(X+R[2]*(.22+s*.3)-.7,Y[2]-R[2]*.2-.9,.7,.7));q.fillStyle='#1c1d22'}
    if(o)q.fill(el(X+R[2]*.24,Y[2]+R[2]*.52,2.8,3.4));else for(let i=-2;i<3;i++)q.fill(el(X+R[2]*(.24+i*.15),Y[2]+R[2]*(.56-i*i*.045),1.3,1.3));const[nx,ny]=nesested(M);
    if(se.nese>=0&&se.stjålet<0){const v=min(1,se.nese/.35);q.save();q.translate(nx+(1-v)*-30,ny+(1-v)*26);q.rotate(.06);DSK.snønese.sett(q,0,0,z);q.restore()}if(se.pinne>=0){q.save();q.translate(nx-3,ny);q.rotate(-.08+(se.pinne<.5?sin(t*40)*.06:0));DSK.kvist.sett(q,0,0,z*.8);q.restore()}
    for(const s of[-1,1]){q.save();q.translate(X+s*R[1]*.78,Y[1]-R[1]*.2);q.rotate(s<0?pi+.5:-.5);DSK.kvist.sett(q,0,0,z*.86);q.restore()}}q.restore()}
// Den ene haren tar sats fra bakken og snapper nesen, og så gnager begge på den
const SNØHARE=[[74,118],[-28,122]];
function snøhare(i){const u=sid('harer')-i*.5,ut=sid('harehjem')-i*.25;if(u<0)return null;const[X,Y]=SNØHARE[i];if(ut>0){const x=X-ut*HAREFART*1.3;return x<VX0-60?null:{x,y:Y,dir:-1,c:ut*2.5}}const T0=(X+470)/HAREFART/1.25,T=u-T0;if(T<0)return{x:X+T*HAREFART*1.25,y:Y,dir:1,c:u*2.4};
  const s=i?-1:sid('snapp'),mat=sid('snapp2');if(i===0&&s>=0&&s<1.5){const M=snømannNå(),[nx,ny]=nesested(M),v=s/1.5,top=X+(nx-26-X)*sin(min(1,v*1.0)*pi);return{x:top,y:Y,dir:v<.5?1:-1,hopphøyt:sin(v*pi)**.8*(Y-ny-34),c:.33+v*.4,gul:v>.5}}
  const gn=mat>1,b=vekselblikk(T,i);return{x:X,y:Y,dir:1,sitt:1,vri:gn?(i?1:-1):mat<0&&T>.4&&T<2?(i?1:-1):lerp(.6,1,b),opp:gn?.04+sin(t*20)*.02:-.1,M:-1,øre:0,hopp:0,gnag:gn?mat-1:-1}}
function tegnSnøhare(q,H,i){if(H.hopphøyt!=null){q.save();q.translate(0,-H.hopphøyt);const F={...H,c:H.c};tegnHare(q,F,i);if(H.gul){const f=fs(H.y)*1.12;FJÆR.gulrot.sett(q,H.x+H.dir*34*f,H.y-19*f,f,H.dir>0)}q.restore();return}tegnHare(q,H,i);if(H.gnag>=0&&!i){const f=fs(H.y)*1.12,k=max(.3,1-H.gnag/6);FJÆR.gulrot.sett(q,(SNØHARE[0][0]+SNØHARE[1][0])/2+6,H.y-31*f,f*1.15*k)}}

// ---- Pinnsvinet ----
function svinNå(){const u=sid('svin');if(u<0)return null;const a=HI().r.a,møt=-34;if(sid('sammen')<0){const x=min(møt,-470+u*95);return{x,y:122,dir:1,går:x<møt,c:x/12,opp:0}}const r=sid('rett'),d=sid('svinhjem');if(d>=0){const x=svinx()+d*150;return x>VX1+40?null:{x,y:124,dir:1,går:1,c:x/12,opp:0}}HI().svx=lerp(HI().svx??møt,a.x-70,.05);return{x:HI().svx,y:122,dir:1,går:abs(a.x-70-HI().svx)>4&&r<0,c:HI().svx/12,opp:r<0?0:kl(0,.5,r)}}
const svinx=()=>HI().svx??0;
function tegnSvin(q,H){const f=fs(H.y)*1.32;skygger.push([{x:H.x,y:H.y,dir:1},-20,-5,42,10]);q.save();q.translate(H.x,H.y);q.scale(H.dir*f,f);if(H.opp>.5){const v=(H.opp-.5)*2;q.translate(0,0);q.rotate((1-v)*.6);DSK.svinopp.sett(q,0,0,.94+v*.1)}else{const c=H.c*2*pi;q.rotate(-H.opp*.9);for(const[x,p]of[[-10,0],[7,pi],[-6,pi],[11,0]]){const l=H.går?max(0,sin(c+p))*1.6:0;DSK.svinfot.sett(q,x+(H.går?cos(c+p)*2.4:0),-6-l)}q.translate(0,H.går?-abs(sin(c))*.8:0);DSK.svin.sett(q,0,-1)}q.restore()}

// ---- Flaskeposten ----
const KRYSS=[318,117];
function lagKart(){const c=mk(244,244),x=c.getContext('2d'),før=seed;seed=29;x.scale(2,2);x.fillStyle='#e9d4a0';x.fillRect(0,0,122,122);for(let i=0;i<500;i++){x.fillStyle=rgb(rnd()<.5?'#c9a566':'#f6e8c2',.25);x.fill(el(rr(0,122),rr(0,122),rr(1,6),rr(1,4)))}blob(x,rect(0,0,122,8),'#7a5226',.5,6);blob(x,rect(0,114,122,8),'#7a5226',.5,6);blob(x,rect(0,0,7,122),'#7a5226',.5,6);blob(x,rect(115,0,7,122),'#7a5226',.5,6);
  x.fillStyle='#8fb9c4';x.fill(sm([[0,0],[122,0],[122,24],[90,30],[60,22],[30,32],[0,26]]));x.strokeStyle='#5b8fa0';x.lineWidth=1;for(const[a,b]of[[14,12],[52,10],[92,13]])x.stroke(ln([[a,b],[a+4,b-3],[a+8,b],[a+12,b-3],[a+16,b]]));
  // Vognen, bordet og bålet, tegnet på frihånd
  x.strokeStyle='#5a3c22';x.lineCap=x.lineJoin='round';x.lineWidth=1.8;x.stroke(sm([[44,36],[92,36],[104,48],[106,58],[44,58]]));x.stroke(el(56,59,4,4));x.stroke(el(94,59,4,4));x.stroke(rect(52,41,12,8));x.stroke(poly([[82,58],[82,42],[74,42],[74,58]],false));x.stroke(poly([[28,72],[44,72]],false));x.stroke(poly([[31,72],[29,82]],false));x.stroke(poly([[41,72],[43,82]],false));
  x.setLineDash([4,3.4]);x.lineWidth=2;x.stroke(ln([[14,44],[16,66],[26,96],[52,100],[70,86],[84,92]]));x.setLineDash([]);x.strokeStyle='#c0272d';x.lineWidth=4;x.stroke(poly([[84,84],[100,100]],false));x.stroke(poly([[100,84],[84,100]],false));
  // Potemerker i stedet for underskrift
  x.fillStyle='#5a3c22';for(const[a,b,v]of[[20,108,.2],[36,113,-.1]]){x.save();x.translate(a,b);x.rotate(v);x.fill(el(0,1.4,3,2.4));for(const q of[-3.2,-1.1,1.1,3.2])x.fill(el(q,-2.4+abs(q)*.4,1.05,1.4));x.restore()}seed=før;return c}
function tegnHull(q){const u=sid('grav');const[x,y]=KRYSS,f=fs(y),b=sid('kryss');if(b<0)return;if(u<0){const a=kl(0,.6,b);q.save();q.translate(x,y);q.scale(f,f*.5);q.globalAlpha=a*.9;q.strokeStyle='#c0272d';q.lineWidth=5;q.stroke(poly([[-15,-12],[15,12]],false));q.stroke(poly([[15,-12],[-15,12]],false));q.restore();return}const k=kl(0,2.6,u);DSK.haug.sett(q,x+2,y-13,f*.72*k);DSK.hull.sett(q,x,y,f*(.3+.5*k));for(const[i,X]of[[0,-62],[1,-54],[2,58]])if(u>.5+i*.5)DSK.stein.sett(q,x+X*f*.8,y+8+i%2*6,f)}
function gravesand(q){const u=sid('grav');if(u<0||u>3.4)return;const[x,y]=KRYSS;q.fillStyle='#7a5a3a';for(let i=0;i<16;i++){const v=(u*1.7+i/16)%1,s=i%2?1:-1;q.globalAlpha=1-v*v;q.fill(el(x+s*(6+hash(i,3)*46*v),y-6-sin(v*pi)*(26+hash(i,8)*30),2+hash(i,5)*1.8,1.8))}q.globalAlpha=1}
// Snøret fra stanga ned i vannet, og flasken som kommer opp
function tegnSnøre(q){const a=HI().r.a;if(a.har!==undefined&&a.still!=='drar'&&a.still!=='fiske'||a.går)return;const u=sid('napp2');if(u<0||u>2.4)return;const P=stilling(a),z=fs(a.y)*a.sk,v=P.sv||0,X=136,Y=-134,tx=a.x+(P.n[0]+4+X*cos(v)-Y*sin(v))*a.dir*z,ty=a.y+(P.n[1]+X*sin(v)+Y*cos(v))*z,k=myk(min(1,u/1.6)),by=lerp(-74,a.y-64*z,k),x=tx-a.dir*10*k+sin(t*3)*5*k;q.strokeStyle='rgba(235,240,245,.8)';q.lineWidth=.8;q.beginPath();q.moveTo(tx,ty);q.lineTo(x,by-29);q.stroke();q.save();if(k<.4){q.beginPath();q.rect(-900,-900,1800,900-74);q.clip()}q.translate(x,by);q.rotate(sin(t*3)*.12*k);DSK.flaskepost.sett(q,0,0,1.35);q.restore();if(u<.6){q.strokeStyle=`rgba(255,255,255,${.7-u})`;q.lineWidth=1.2;q.stroke(el(x,-74,8+u*24,2+u*5))}}

// ---- Rekkefølgen de tegnes i ----
// Havfruen sitter bak alt i leiren, også bilen når den kjører inn og ut. Derfor tegnes hun for seg, før bilen
const FRUBAK=[mk(1,1),mk(1,1)];function fruBak(k,ox,oy,E,ild){if(L.sted!=='kobenhavn')return;lagDansk();const[x0,y0,x1,y1]=spilles('havfruen')?[-330,-190,60,10]:[FRU[0]-45,FRU[1]-85,FRU[0]+45,FRU[1]+12],[a,b]=FRUBAK,B=Math.ceil((x1-x0)*k),H=Math.ceil((y1-y0)*k),X=Math.round(ox+x0*k),Y=Math.round(oy+y0*k);if(X>c.width||X+B<0||Y>c.height||Y+H<0)return;
  if(a.width!==B||a.height!==H)for(const q of FRUBAK){q.width=B;q.height=H}const q=a.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,B,H);q.setTransform(k,0,0,k,ox-X,oy-Y);q.lineCap=q.lineJoin='round';tegnFru(q);
  farg(b,a,ox-X,oy-Y,k);g.setTransform(1,0,0,1,0,0);g.drawImage(b,X,Y);kantlys(a,X,Y,k,E,ild)}
function danskkø(){const l=[];if(!L)return l;const n=HI()?.n;if(!HI()&&!AND&&!RESTER.length)return l;lagDansk();lagGjester();
  if(n==='smørbrød')l.push([sid('ras')>=0?47.6:47.4,()=>tegnTårn(ag)]);if(n==='hygge'){lyskø(l);l.push([A.dyr.y+.3,()=>dyrebriller(ag)])}if(n==='lakris'){const M=måkeNå();if(M)l.push([M.fly?121:DALAND[1],()=>tegnFugl(ag)])}
  if(AND)l.push([AND.y,()=>tegnAnd(ag)],[AND.y-.1,()=>tegnSpeil(ag)]);if(n==='snømannen'&&sid('kule1')>=0||RESTER.some(e=>e.slag==='snø'))l.push([MANN[1]-1.4,()=>tegnSnømann(ag)]);if(n==='snømannen')for(const i of[0,1]){const H=snøhare(i);if(H)l.push([H.y,()=>tegnSnøhare(ag,H,i)])}
  for(const e of RESTER)if(e.slag==='hare'){const x=e.x-(t-e.fra)*HAREFART*1.3;l.push([e.y,()=>tegnHare(ag,{x,y:e.y,dir:-1,c:(t-e.fra)*2.5},0)])}
  if(n==='pinnsvinet'){const H=svinNå();if(H)l.push([H.y,()=>tegnSvin(ag,H)])}
  if(n==='flaskeposten')l.push([40,()=>tegnHull(ag)],[KRYSS[1]+3,()=>gravesand(ag)],[HI().r.a.y+.4,()=>tegnSnøre(ag)]);
  if(n==='rødgrød'&&sid('servert')>=0)l.push([117,()=>{const[x,y]=SKÅL();DSK.skål.sett(ag,x,y-5,fs(y));skygger.push([{x,y,dir:1},-14,-4,28,8])}]);
  const a=tone01();return a<1?l.map(([y,f])=>[y,()=>{ag.save();ag.globalAlpha=a;f();ag.restore()}]):l}
const SKÅL=()=>{const d=HI().r.d,M=munn(HUND,dyrStill(HUND,'snuse',0));return[HI().skålx??=d.x+d.dir*M[0]*fs(d.y),d.y+4]};
// Flammene, og det som ellers ikke skal ha skyggene fra leiren
function dansklys(q,px,py,S,n){if(!spilles('hygge')||sid('lys1')<0)return;q.save();q.translate(px,py);q.scale(S,S);flammer(q,n);q.restore()}
// Holder orden på det som varer lenger enn historien, og på ryggen til han som går sammen med pinnsvinet

function danskliv(dt){
  if(HIST?.m)danskNå=HIST;else if(danskNå){danskNå.vekk=t+(danskNå.n==='pinnsvinet'?6:1.3);if(!HIST&&!REISE)FORRIGE=danskNå;danskNå=null}if(FORRIGE&&(t>FORRIGE.vekk||HIST||REISE||FORRIGE.sted!==L?.sted))FORRIGE=null;if(danskNå)danskNå.sted??=L?.sted;
  if(spilles('hygge')&&sid('lys1')>=0)SLØR.hygge??={y:47.45,b:[235,-165,420,30]};else delete SLØR.hygge;andliv(dt);
  if(spilles('pinnsvinet')&&HIST?.i>=0&&sid('opp')>=0&&sid('rett')<0){const a=HI().r.a;if(a.stiv<t+1.5)a.stiv=t+1.5}
  if(spilles('snømannen')&&sid('hatt')>=0&&!REISE){const M=snømannNå();danskSist={sted:L.sted,M:{...M,l:M.l.map(q=>[...q])},harer:[0,1].map(i=>snøhare(i)).filter(Boolean)}}else if(danskSist&&!spilles('snømannen')){const D=danskSist;danskSist=null;if(D.sted===L.sted&&!REISE){RESTER.push({slag:'snø',M:D.M,fra:t,a:1,sted:D.sted});for(const H of D.harer)RESTER.push({slag:'hare',x:H.x,y:H.y,fra:t,sted:D.sted})}}
  // Hun får skjerfet sitt igjen når havfruen er blitt varm, eller når noen har byttet figurer
  if(UTEN&&!spilles('havfruen')&&(SKJERFTIL<t||PERS[UTEN.n]!==UTEN.ny)){if(PERS[UTEN.n]===UTEN.ny)PERS[UTEN.n]=UTEN.D;UTEN=null}
  // Snømannen står litt, og smelter bort når noe annet skal skje
  for(const e of RESTER)if(e.slag==='snø'){if((HIST?.n||HIST?.fest||nå==='jobb'&&t-e.fra>40||t-e.fra>240)&&!e.vekk)e.vekk=t;if(e.vekk)e.a=1-(t-e.vekk)/1.6}
  RESTER=RESTER.filter(e=>e.sted===L?.sted&&!REISE&&(e.slag==='snø'?e.a>0:e.x-(t-e.fra)*HAREFART*1.3>VX0-60))}

// ---- Hendelsene ----
const HENDTE={hutrer(){si2('havfrue','Brr …',2.2)},hjem(){SKJERFTIL=t+900},stup(){const a=HIST.r.a,D=PERS[a.n];if(!D.A.skjerf)return;lagSkjerfet(rgb(mix(D.A.skjerf,'#8a4fb0',D.A.skjerf===TØYF[10]?.45:0)));const før=seed;seed=21+a.i;UTEN={n:a.n,ny:lagPerson({...D.A,skjerf:null},D.hode['1'].k),D};seed=før},skjerf(){if(UTEN&&PERS[UTEN.n]===UTEN.D)PERS[UTEN.n]=UTEN.ny},napp(){HIST.r.d.bærer='skive';bordhopp()},ned(){HIST.r.d.zm=0},
  briller(){for(const a of[HIST.r.a,HIST.r.b])ekstraFjes(PERS[a.n],'sol')},surt(){for(const a of[HIST.r.a,HIST.r.b])ekstraFjes(PERS[a.n],'sur')},andunge(){SPOR=[];AND={sted:L.sted,x:-470,y:124,dir:1,v:0,c:0,mål:null}},
  rett(){const a=HIST.r.a;a.stiv=0;a.klynk2=0;si2(a.n,NB()?'Crack!':'Knekk!',1)},visKart(){HIST.bilde=lagKart();HIST.visFra=t-1;HIST.visTil=5.6},skatt(){HIST.r.a.har=null},spilleren(){HIST.radio=true},stille(){HIST.radio=false},
  servert(){HIST.r.k.har=null},tilbordet:tilBordet,pinnenese(){HIST.r.d.bærer=null}};
function si2(a,tekst,sek){sier=[...sier.filter(q=>q.a!==a),{a,tekst,til:t+sek}]}
A.havfrue={n:'havfrue',x:FRU[0]-4,y:FRU[1]+74,sk:.72,dir:1};
for(const n of['smør','napp','ned','ras','tilbordet','hutrer','stup','skjerf','hjem','servert','lys1','lys2','mange','briller','surt','måke2','lever','andunge','speil','bytt','følg','kule1','kule2','kule3','hatt','nese','harer','snapp','snapp2','harehjem','pinnenese','opp','svin','sammen','rett','svinhjem','napp2','visKart','kryss','grav','skatt','stille','spilleren']){const m=n==='måke2'?'måke':n;HENDER['d_'+n]=()=>{(HIST.m??={})[m]=t;HENDTE[n]?.()}}

// ---- Det de holder i hånden, og stillingene ----
Object.assign(NYTING,{skål:()=>DSK.skål,lakris:()=>poseBorte()?{sett(){}}:DSK.lakris,lakrisbit:()=>DSK.lakrisbit,kart:()=>DSK.kartrull,bein:()=>DSK.bein,skjerfet:()=>DSK.skjerf});
const stå2=(t,o)=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:.02,n:[13,-88],f:[20,-90],fn:[-7,-9],ff:[9,-9],...o});
Object.assign(SETE,{solSitte:50});
Object.assign(STILL,{bygger:t=>{const u=(t*2.78)%2,q=sin(min(1,u)*pi);return stå2(t,{l:.05,n:[36,-116-q*22],f:[30,-96+sin(t*5)*6],hr:-.08,u:''})},
  strever:t=>stå2(t,{l:.04+sin(t*6)*.05,n:[30+sin(t*7)*8,-128+cos(t*8)*12],f:[34+cos(t*6)*7,-112+sin(t*9)*12],hr:sin(t*7)*.07,u:sin(t*5)>0?'undring':'blunk'}),
  klapper:t=>{const q=abs(sin(t*9))*6;return stå2(t,{n:[22+q,-118],f:[36-q,-119],u:'latter'})},
  bærerSkål:t=>stå2(t,{n:[27,-103],f:[23,-100],hn:'skål'}),setterSkål:()=>({...STILL.strekk(40,-26),u:'latter'}),
  byrLakris:t=>stå2(t,{n:[24+sin(t*1.7)*2,-104],f:[14,-90],hn:'lakris'}),smakerPose:t=>{const q=kl(0,.6,sin(t*2.6)+.4);return stå2(t,{n:[24,-104],hn:'lakris',f:[lerp(24,13,q),lerp(-112,-146,q)],hf:q<.95?'lakrisbit':undefined,u:''})},smaker:t=>{const q=kl(0,.6,sin(t*2.6)+.4);return stå2(t,{n:[lerp(28,13,q),lerp(-108,-146,q)],hn:q<.95?'lakrisbit':undefined,u:''})},
  surPose:t=>stå2(t,{n:[24,-104],f:[15,-92],hn:'lakris',l:-.03+sin(t*9)*.012,hr:sin(t*8)*.05,u:'sur'}),sur:t=>stå2(t,{n:[15,-116],f:[20,-94],l:-.03+sin(t*9)*.012,hr:sin(t*8)*.05,u:'sur'}),
  henger:t=>stå2(t,{n:[24,-104],hn:'lakris',hr:-.1,u:'undring'}),solStå:t=>stå2(t,{vis:'side',n:[24,-104],f:[13,-89],hn:'kopp',l:-.04,u:'sol'}),solSitte:t=>({...STILL.sitteKopp(t),l:-.06,u:'sol'}),
  triller:t=>stå2(t,{h:[-4,-78],l:.62,n:[38,-60+sin(t*7)*3],f:[42,-64+cos(t*7)*3],fn:[-12,-9],ff:[12,-9],u:'ned'}),
  krum:t=>stå2(t,{h:[0,-85],l:.42,n:[-15,-94],f:[36,-74],hr:-.26,u:sin(t*1.7)>.5?'blunk':''}),rak:t=>stå2(t,{h:[0,-91],l:-.07,n:[-18,-124],f:[25,-122],hr:-.06,u:'latter'}),
  // Dansen: tett sammen, og vekten går rolig fra fot til fot
  par:t=>{const q=sin(t*1.9);return{vis:'side',h:[q*2.4,-89.5-abs(q)*1.2],l:.02+q*.035,n:[25,-116+q*2],f:[33,-132+q*3],fn:[-6+max(0,q)*2,-9-max(0,q)*3],ff:[8,-9-max(0,-q)*3],u:sin(t*.6)>0?'blunk':'latter',hr:.05}},
  drar:t=>({...STILL.fiske(t),l:-.13+sin(t*7)*.02,sv:-.46+sin(t*7)*.03,u:'latter'}),lesKart:t=>stå2(t,{n:[27,-110],f:[25,-104],hn:'kart',hr:.05,u:'ned'}),visBein:t=>stå2(t,{n:[33,-128+sin(t*2)*2],hn:'bein',f:[15,-90],hr:-.06,u:'undring'}),
  sliten2:t=>stå2(t,{l:.2,hr:.2,n:[17,-86],f:[24,-86],u:'blunk'}),strekkNed:()=>({...STILL.strekk(40,-34),hn:'bein',u:'latter'}),sitteLeStå:t=>stå2(t,{u:'latter',n:[20,-118]}),
  // Han tenner lyset på bordet, og siden dem som står på bakken
  tennLys:()=>({...STILL.strekk(40,-104),l:.1,h:[0,-90],hr:.06,u:'ned'}),tennNede:t=>({...STILL.strekk(38,-30+sin(t*5)*4),u:'latter'}),
  girSkjerf:()=>({...STILL.strekk(44,-34),u:'latter'}),medSkjerf:t=>stå2(t,{n:[26,-104],hn:'skjerfet'})});
// Det dyret bærer i munnen
const BÆRER={skive:()=>DSK.s_brød,kvist:()=>DSK.kvist,skattebein:()=>DSK.bein};
