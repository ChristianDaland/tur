// De andre dyrene. Leddene sitter på samme sted som hos beaglen, så stillingene passer alle.
const DYRSLAG=['beagle','bichon','rottweiler','dachs','grå'],erKatt=s=>s==='grå';
// Dachsen er lav og lang: egne fester for bein og hale, og kortere ledd. fb og bb er lengdene fra bogen og hoften og ned
const LEDD={skulder:[43,-68],hofte:[-37,-76],fb:[36,30],bb:[30,27,23],hale:[-50,-90],midt:76,steg:1,lengde:1,v:1},DACHSLEDD={skulder:[56,-42],hofte:[-52,-46],fb:[22,20],bb:[20,16,13],hale:[-69,-56],midt:48,steg:.6,lengde:.95,v:.62};
const påJord=(L,g)=>{g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(L,0,0);g.restore()};
// Krøllet pels: små buer som henter fargen fra det som alt er malt
function krøllpels(L,box,n,r,w,ut){const l=L.getContext('2d'),t=l.getTransform(),D=l.getImageData(0,0,L.width,L.height).data;l.save();l.lineCap='round';if(!ut)l.globalCompositeOperation='source-atop';
  for(let i=0;i<n;i++){const x=rr(box[0],box[2]),y=rr(box[1],box[3]),X=floor(t.a*x+t.e),Y=floor(t.d*y+t.f);if(X<0||Y<0||X>=L.width||Y>=L.height)continue;const j=(Y*L.width+X)*4;if(D[j+3]<200)continue;const v=rnd()<.42?rr(.8,.95):rr(1,1.12),a=rnd()*6.3,m=r*rr(.5,1.2);l.strokeStyle=`rgba(${[0,1,2].map(e=>min(255,D[j+e]*v+(v>1?5:0))|0)},${ut?.8:.6})`;l.lineWidth=w*rr(.7,1.3);l.beginPath();l.arc(x,y,m,a,a+rr(2,4.4));l.stroke()}l.restore()}
const STIL={
  beagle:{ligg(l){l.fillStyle=BR;l.fillRect(-120,-80,240,90);blob(l,sm([[-50,-60],[10,-62],[40,-56],[44,-38],[20,-26],[-16,-28],[-34,-36],[-52,-34]]),SV,1,5);blob(l,sm([[40,-50],[70,-40],[70,10],[24,10],[34,-20]]),HV,1,5);blob(l,rect(-30,-9,60,14),HV,.9,4)},bein:HV,halefarge:SV},
  bichon:{cm:.31,F:'#f4f0e8',krøll:1,bein:'#efeae0',a:1.5,b:1.75,ligg(l){l.fillStyle='#f4f0e8';l.fillRect(-120,-80,240,90)}},
  rottweiler:{cm:.56,F:'#5e3721',T:'#b9783f',bein:'#b9783f',a:1.2,b:1.25,nese:'#3d241b',øye:'#6d4520',ligg(l){l.fillStyle='#5e3721';l.fillRect(-120,-80,240,90);blob(l,sm([[44,-34],[66,-30],[66,-8],[46,-6]]),'#b9783f',.9,4)}},
  dachs:{cm:.36,F:'#8a4524',T:'#a96436',bein:'#94502b',a:.95,b:1.05,nese:'#3a1f18',øye:'#5a3015',ligg(l){l.fillStyle='#8a4524';l.fillRect(-120,-80,240,90);blob(l,sm([[44,-34],[66,-30],[66,-6],[46,-4]]),'#a96436',.7,5)}},
  grå:{cm:.32,F:'#838993',lys:'#b9bfc8',katt:1,bein:'#959ba4',a:.95,b:.95,øye:'#7fa35a',nese:'#6a5054',ligg(l){l.fillStyle='#838993';l.fillRect(-120,-80,240,90)}}};
// Hvile: dyret ligger på magen med hodet på potene. Kroppen er ett bilde, og pusten løfter den litt
function lagLigg(D,k,q,slag){const s=STIL[slag],X=slag==='dachs',hår=(L,b,n)=>{if(s.krøll){krøllpels(L,b,n*.5,2.6,.6);krøllpels(L,b,n*.1,3,.6,1)}else{const f=(x,y)=>y>-22?pi*.7:pi*.95;pels(L,b,n,2.7,.36,f);pels(L,b,n*.1,1.8,.3,f,{ut:1,a:.55})}},poter=(g,x,y,L)=>{const Q=vol(g,l=>{l.fillStyle=rgb(s.bein);l.fill(tube([[x,y,7*(s.a||1)**.5],[x+L*.6,y+1,6*(s.a||1)**.5],[x+L,y+1.4,6.4*(s.a||1)**.5]]));atop(l,()=>{for(const d of[1,4])fold(l,[[x+L+d,y-2],[x+L+d+1.6,y+5]],.8,'#3a2a2c',.7,.4)})},{r:4,d:.45,l:.28});hår(Q,[x-10,y-12,x+L+10,y+10],5000*q);påJord(Q,g)};
  D.ligg=sprite(190,80,k,90,72,g=>{poter(g,30,-9,50);const B=vol(g,l=>{l.save();l.clip(sm(s.krøll?[[-64,-12],[-66,-36],[-50,-54],[-22,-60],[8,-56],[36,-58],[58,-52],[66,-30],[60,-6],[40,0],[-46,0]]:X?[[-68,-8],[-70,-26],[-54,-39],[-20,-41],[10,-39],[34,-42],[54,-44],[67,-28],[62,-6],[40,0],[-50,0]]:s.katt?[[-58,-10],[-60,-28],[-46,-42],[-22,-46],[6,-41],[30,-42],[50,-42],[60,-26],[54,-6],[38,0],[-44,0]]:[[-60,-10],[-62,-32],[-47,-47],[-20,-50],[8,-46],[32,-49],[52,-48],[63,-30],[58,-7],[40,0],[-44,0]]));s.ligg(l);l.restore();atop(l,()=>{blob(l,sm([[-14,-38],[0,-22],[-4,-6],[-10,-4],[-8,-20],[-20,-34]]),'#1c1016',s.krøll?.14:.32,4);blob(l,el(-34,-30,14,9),'#fff0d8',s.krøll?.2:.14,7);blob(l,rect(-80,-7,160,12),'#2a1c28',.35,5);fold(l,[[36,-40],[28,-24],[34,-8]],5,'#1c1016',s.krøll?.1:.24,5)})},{r:11,d:.5,l:.28});hår(B,[-72,-66,74,3],52000*q);påJord(B,g);poter(g,-26,-6,30);poter(g,36,-6,54)});
  if(!s.katt)D.ligghale=sprite(70,40,k,60,32,g=>{const Q=vol(g,l=>{l.fillStyle=rgb(s.halefarge||s.F);const p=s.krøll?tube([[0,-14,9],[-20,-12,13],[-34,-9,8]]):tube([[2,-12,6],[-20,-7,5],[-38,-5,4.4],[-52,-6,1.8]]);l.fill(p);if(slag==='beagle')atop(l,()=>blob(l,el(-50,-6,9,8),HV,1,3))},{r:4,d:.5,l:.25});hår(Q,[-58,-30,8,4],7000*q);påJord(Q,g)});if(!s.katt)lagRygg(D,k,q,slag)}
// mini lager bare det som trengs til bildet i menyen: ingen hvile, og ingen blunking eller bjeffing
function lagDyr(slag,k,q=.45,mini=false){
  if(slag==='beagle'){const D=lagHund(k,q,mini);D.cm=HUND_CM;D.slag=slag;if(!mini)lagLigg(D,k,q,slag);return D}
  const s=STIL[slag],D={slag,cm:s.cm,katt:s.katt,ledd:slag==='dachs'?DACHSLEDD:LEDD},S=(n,w,h,ox,oy,f)=>D[n]=sprite(w,h,k,ox,oy,f),F=s.F,R=slag==='rottweiler',X=slag==='dachs',[f1,f2]=D.ledd.fb,[b1,b2,b3]=D.ledd.bb;
  const hår=(L,b,n,len,dir)=>{if(s.krøll){krøllpels(L,b,n*.55,2.7,.62);krøllpels(L,b,n*.12,3.2,.62,1)}else{pels(L,b,n,len,.34,dir);pels(L,b,n*.1,len*.7,.3,dir,{ut:1,a:.55})}};
  const bein=(n,L,a,b,fot,myk)=>{const m=max(a,b)+7;S(n,m*2+(fot?14:0),L+m*2+4,m,m,g=>{const p=e=>tube([[0,-e,a],[0,L*.5,(a+b)/2],[0,L+(fot?-6:e),b]]),nede=fot||n==='b2';
    const Q=vol(g,l=>{l.fillStyle=rgb(R&&!nede?F:s.katt?F:s.bein);l.fill(p(12));if(fot){if(s.krøll)l.fill(sm([[-b-1,L],[-b-1,L-10],[0,L-15],[b+4,L-9],[b+6,L]]));else if(s.katt)l.fill(sm([[-5,L],[-5.4,L-6],[0,L-10],[6,L-8],[9.4,L-4],[9,L]]));else pote(l,1,L)}
      atop(l,()=>{if(R&&!nede)blob(l,rect(-30,L*.62,60,60),s.T,.95,5);if(slag==='grå'&&fot)blob(l,rect(-20,L-10,40,14),s.lys,.4,4);if(fot&&!s.krøll){if(s.katt)for(const d of[2.4,5.4])fold(l,[[d,L-6],[d+.6,L-1]],.7,'#0c0a10',.6,.4);else klør(l,1,L)}if(fot&&s.krøll)for(const d of[4,8])fold(l,[[d,L-6],[d+1,L]],1,'#8a8078',.5,.6)})},{r:5,d:s.krøll?.3:.42,l:.25});
    hår(Q,[-m,-m,m+14,L+m],6500*q,2.2,()=>pi*.52);påJord(Q,g);g.globalCompositeOperation='destination-in';const u=p(0);if(fot)u.addPath(poly([[-30,L*.55],[-30,L*2],[40,L*2],[40,L*.55]]));g.fill(u);if(myk){g.globalCompositeOperation='destination-out';blob(g,el(0,-a*1.1,a*1.6,a*1.2),'#000',1,a*.35)}});
    D[n+'F']=sprite(D[n].width/k,D[n].height/k,k,D[n].ox,D[n].oy,g=>{g.drawImage(D[n],-D[n].ox,-D[n].oy,D[n].width/k,D[n].height/k);atop(g,()=>{g.fillStyle=s.krøll?'rgba(70,62,84,.28)':'rgba(30,22,34,.4)';g.fillRect(-200,-200,400,400)})})};
  const a=s.a,b=s.b;bein('f1',f1,12*a,6.6*b,0,1);bein('f2',f2,6.6*b,5.6*b,1);bein('b1',b1,(s.krøll?16:X?15:18)*a,9.5*b,0,1);bein('b2',b2,9.5*b,6*b,0);bein('b3',b3,6*b,5.6*b,1);
  S('kropp',X?210:180,190,X?95:80,170,g=>{const K=vol(g,l=>{l.fillStyle=rgb(F);
    l.fill(sm(s.krøll?[[-60,-72],[-56,-98],[-32,-110],[0,-109],[26,-112],[42,-124],[62,-138],[84,-128],[86,-104],[78,-74],[62,-48],[34,-36],[4,-35],[-26,-38],[-50,-46]]:
      s.katt?[[-55,-82],[-46,-97],[-20,-97],[6,-94],[28,-99],[44,-107],[55,-121],[68,-132],[79,-122],[77,-106],[71,-88],[63,-68],[50,-56],[30,-51],[6,-49],[-16,-52],[-34,-58],[-51,-66]]:
      X?[[-74,-52],[-64,-63],[-40,-67],[-8,-66],[26,-68],[46,-74],[58,-87],[72,-105],[92,-97],[95,-78],[90,-58],[84,-40],[72,-25],[52,-18],[24,-20],[-8,-24],[-36,-28],[-60,-32],[-74,-40]]:[[-56,-88],[-44,-101],[-20,-101],[6,-101],[27,-105],[40,-114],[48,-128],[64,-147],[86,-136],[88,-112],[80,-94],[74,-76],[68,-58],[52,-43],[30,-36],[8,-37],[-14,-43],[-30,-52],[-50,-58],[-59,-74]]));
    atop(l,()=>{if(R){blob(l,sm([[66,-96],[84,-96],[78,-78],[66,-72],[58,-82]]),s.T,.95,4);blob(l,sm([[-60,-72],[-50,-70],[-44,-52],[-60,-50]]),s.T,.6,4)}
      if(slag==='grå'){blob(l,sm([[74,-112],[82,-108],[66,-60],[20,-46],[-20,-46],[30,-58],[60,-76]]),s.lys,.4,6);for(const x of[-34,-20,-6,8,22])fold(l,[[x,-98],[x-3,-84],[x-2,-72]],2.6,'#4d525c',.24,2.6)}
      const m=s.krøll?.45:1;if(X){blob(l,sm([[78,-66],[92,-66],[82,-36],[66,-28]]),s.T,.6,5);fold(l,[[70,-62],[66,-46],[58,-30]],5,'#140c14',.28,4);fold(l,[[-34,-58],[-34,-44],[-40,-32]],5,'#140c14',.3,4);blob(l,rect(-60,-29,130,14),'#140c18',.3,6);blob(l,el(-54,-52,11,8),'#fff0d8',.16,6);blob(l,sm([[-60,-62],[-8,-64],[40,-68],[40,-60],[-8,-57],[-60,-55]]),'#ffd8a8',.16,4)}else{fold(l,[[60,-94],[58,-72],[50,-52]],6,'#140c14',.3*m,5);fold(l,[[-14,-88],[-16,-70],[-22,-52]],6,'#140c14',.36*m,5);blob(l,el(8,-42,36,7),'#140c18',.34*m,6);blob(l,el(-40,-80,11,13),'#fff0d8',s.katt?.14:.16,7);blob(l,el(42,-82,8,12),'#fff0d8',.13,6)}
      if(s.katt)blob(l,sm([[-46,-97],[-10,-96],[30,-98],[44,-106],[30,-92],[-10,-89],[-44,-90]]),s.lys,.42,4)})},{r:11,d:s.krøll?.34:.5,l:.28});
    hår(K,X?[-85,-112,100,-12]:[-75,-152,95,-28],110000*q,X?1.7:2.6,X?(x,y)=>x>56?pi*.62:y>-32?pi*.6:pi*.95:(x,y)=>y>-46?pi*.52:x>44?pi*.62:x<-24&&y>-84?pi*.66:pi*.93);påJord(K,g);
    if(!s.katt||slag==='grå'){vol(g,l=>{l.fillStyle={bichon:'#3a78a0',rottweiler:'#c9973a',dachs:'#2f6f73',grå:'#a5322b'}[slag];l.fill(tube(s.katt?[[52,-108,2.2],[60,-101,2.3],[68,-98,2.3],[77,-101,2]]:s.krøll?[[46,-116,2.6],[56,-107,2.8],[67,-103,2.8],[82,-107,2.4]]:X?[[54,-79,2.6],[65,-71,2.8],[77,-69,2.8],[91,-74,2.4]]:[[46,-119,3],[56,-109,3.2],[67,-104,3.2],[81,-107,2.8]]))},{r:2,d:.5,l:.4,drop:1})}});
  if(s.katt){D.kule=sprite(18,18,k,9,9,g=>{const Q=vol(g,l=>{l.fillStyle=rgb(F);l.fill(el(0,0,5.6,5.6))},{r:2,d:.1,l:.1});pels(Q,[-7,-7,7,7],500*q,3,.34,()=>rnd()<.5?.3:-.3);pels(Q,[-7,-7,7,7],260*q,2.6,.3,()=>rnd()*6.3,{ut:1,a:.6});påJord(Q,g)})}
  else S('hale',110,95,64,80,g=>{const Q=vol(g,l=>{l.fillStyle=rgb(F);l.fill(s.krøll?tube([[4,2,8],[-10,-16,12],[-4,-36,14],[12,-40,12],[22,-28,7]]):tube(X?[[4,2,6.6],[-14,-6,5.6],[-30,-18,4.4],[-42,-32,3],[-48,-44,1.4]]:[[0,0,7.4],[-15,-8,6.6],[-27,-24,5.6],[-31,-44,4.2],[-28,-56,2]]))},{r:4,d:s.krøll?.32:.5,l:.25});hår(Q,[-50,-74,40,14],14000*q,3,(x,y)=>y<-20?-pi*.48:-pi*.7);påJord(Q,g)});
  // hode i profil, med nakkefestet i origo
  for(const u of mini?['']:['','blunk','bjeff'])S('hode'+u,130,120,55,68,g=>{
    if(s.katt){vol(g,l=>{l.fillStyle=rgb(tone(F,.85));l.fill(sm([[14,-24],[24,-45],[29,-20]]));atop(l,()=>blob(l,sm([[18,-24],[24,-38],[27,-22]]),'#8a5a5e',.5,2))},{r:3,d:.5,l:.3})}
    const H=vol(g,l=>{l.fillStyle=rgb(F);l.fill(sm(s.krøll?[[-22,-8],[-22,-30],[-8,-46],[12,-49],[30,-40],[38,-24],[46,-16],[50,-6],[46,6],[36,14],[20,20],[0,20],[-14,10]]:
      s.katt?[[-13,-8],[-9,-22],[2,-30],[16,-31],[27,-25],[33,-15],[39,-9],[40,-2],[34,5],[22,9],[8,10],[-6,6]]:
      X?[[-16,-8],[-11,-25],[2,-33],[15,-31],[24,-22],[36,-15],[50,-12],[59,-8],[60,0],[53,6],[38,8],[22,11],[8,14],[-8,10]]:[[-16,-10],[-10,-28],[4,-37],[19,-35],[27,-25],[36,-21],[49,-20],[54,-13],[53,2],[46,11],[30,15],[10,17],[-8,10]]));
      atop(l,()=>{if(R){blob(l,sm([[22,-6],[36,-9],[54,-8],[56,20],[10,20],[14,2]]),s.T,.95,3);blob(l,el(22,-25,3.2,2.2),s.T,.95,1);fold(l,[[27,-24],[30,-17],[36,-16]],2,'#1c0e08',.4,2)}
        if(s.katt){blob(l,sm([[28,-10],[40,-10],[42,4],[26,9]]),s.lys,slag==='grå'?.6:.3,3);blob(l,el(8,-24,12,5),s.lys,.34,4);if(slag==='grå')for(const x of[4,10,16])fold(l,[[x,-30],[x-3,-22]],1.4,'#4d525c',.35,1.2)}
        if(s.krøll){blob(l,el(24,-14,8,6),'#8a7466',.22,4);blob(l,sm([[34,4],[46,4],[40,16],[24,18]]),'#c9b9a4',.34,4)}
        if(X){blob(l,sm([[28,-2],[44,-6],[62,-8],[60,12],[24,16]]),s.T,.6,4);fold(l,[[57,-2],[53,2],[43,3.4],[32,4.6],[26,6.6]],1,'#1c0c0a',.9,.5)}else if(!s.krøll&&!s.katt){fold(l,[[52,-6],[49,1],[41,6],[32,6.6],[25,8]],1.1,'#1c0c0a',.95,.5);blob(l,sm([[30,9],[46,8],[44,14],[28,14]]),'#4a2a1c',.4,2)}
        blob(l,sm([[-10,6],[10,12],[30,14],[10,24],[-14,16]]),'#140c14',s.krøll?.16:.34,4)})},{r:8,d:s.krøll?.32:.42,l:.28});
    hår(H,[-26,-54,58,24],(s.krøll?52000:42000)*q,1.9,x=>x>26?pi*.95:pi*.8);påJord(H,g);
    // nese, munn og øye
    const[nx,ny]=X?[58.6,-7.6]:s.krøll?[49,-10]:s.katt?[39.4,-7]:[51.6,-16],nr=X?.9:s.katt?.5:s.krøll?.9:1.2;vol(g,l=>{l.fillStyle=s.nese||'#1b1518';l.fill(sm([[nx-4.6*nr,ny-3*nr],[nx,ny-3.8*nr],[nx+4*nr,ny-.6*nr],[nx+3*nr,ny+4*nr],[nx-1*nr,ny+4.6*nr],[nx-4*nr,ny+2*nr]]))},{r:1.4,d:.5,l:.6});g.fillStyle='rgba(255,255,255,.55)';g.fill(el(nx-.4,ny-2*nr,1.5*nr,.6*nr,.2));
    if(s.krøll||s.katt)fold(g,s.katt?[[39.4,-4],[37.6,-.6],[33,.8]]:[[48,-5],[44,2],[36,4]],.8,s.katt?'#0e0a0e':'#4a342e',.8,.35);
    if(u==='bjeff'){const[x,y]=X?[47,5]:s.katt?[34,2]:s.krøll?[42,4]:[42,8],z=s.katt?.55:s.krøll||X?.8:1.15;g.fillStyle='#4e181c';g.fill(sm([[x-8*z,y-2*z],[x+4*z,y-3*z],[x+9*z,y-6*z],[x+7*z,y+4*z],[x-3*z,y+7*z]]));g.fillStyle='#d8727a';g.fill(sm([[x-4*z,y+2*z],[x+4*z,y+.6*z],[x+4*z,y+4*z],[x-2*z,y+5.6*z]]))}
    const[ex,ey]=X?[20,-17]:s.krøll?[29,-17]:s.katt?[23,-15]:[23.6,-19];
    if(u==='blunk'){g.strokeStyle=s.katt?rgb(tone(s.lys,.45)):'#24110c';g.lineWidth=1.3;g.stroke(ln([[ex-5,ey],[ex,ey+1.8],[ex+4.6,ey]]))}
    else if(s.katt){blob(g,el(ex,ey,5.6,5),'#08060a',.8,1);const p=sm([[ex-5.2,ey+.8],[ex-2,ey-3.8],[ex+3,ey-3.6],[ex+4.8,ey],[ex+1,ey+3.2],[ex-3,ey+2.8]]),r=g.createRadialGradient(ex,ey,.5,ex,ey,5);r.addColorStop(0,rgb(mix(s.øye,'#ffffff',.3)));r.addColorStop(1,rgb(tone(s.øye,.7)));g.fillStyle=r;g.fill(p);g.save();g.clip(p);g.fillStyle='#0a080a';g.fill(el(ex+.6,ey-.2,1.3,3.4));blob(g,rect(ex-7,ey-6,14,3.4),'#08060a',.5,.8);g.restore();g.fillStyle='#fff';g.fill(el(ex-1.2,ey-1.8,.9,.8))}
    else{const z=s.krøll?1.25:1.1;blob(g,el(ex,ey,5*z,4*z,.1),'#20100c',s.krøll?.45:.7,1);const r=g.createRadialGradient(ex,ey,.6,ex,ey,3*z);r.addColorStop(0,'#0a0605');r.addColorStop(.55,'#1e100a');r.addColorStop(1,s.øye||'#3a2216');g.fillStyle=r;g.fill(el(ex,ey,3.1*z,2.9*z));g.fillStyle='#fff';g.fill(el(ex-1,ey-1.3,.95*z,.9*z));g.fillStyle='rgba(255,255,255,.35)';g.fill(el(ex+1.2,ey+1.2,.6,.5));fold(g,[[ex-4.6*z,ey],[ex-1,ey-3.4*z],[ex+4*z,ey-2.4*z]],.6,s.krøll?'#c9bcae':'#c08a58',.6,.3)}
    if(s.katt){g.strokeStyle='rgba(250,248,240,.7)';g.lineWidth=.32;for(let i=0;i<5;i++){g.beginPath();g.moveTo(34,-3+i);g.quadraticCurveTo(28-i,-4+i*3,16+i*2,-4+i*5);g.stroke();if(i<3){g.beginPath();g.moveTo(37,-3+i);g.quadraticCurveTo(43,-4+i*2,49,-3+i*4);g.stroke()}}}});
  S('øre',50,X?80:70,22,30,g=>{const Q=vol(g,l=>{l.fillStyle=rgb(s.krøll?'#ece5d9':tone(F,s.katt?1:X?.74:.82));l.fill(sm(s.krøll?[[-14,-10],[-2,-16],[9,-8],[13,10],[9,28],[-2,33],[-13,26],[-17,8]]:s.katt?[[-11,3],[-7,-14],[-3,-24],[4,-14],[10,1],[0,6]]:X?[[-9,-6],[3,-10],[11,-3],[14,14],[12,32],[3,41],[-7,37],[-11,18]]:[[-8,-5],[4,-9],[12,-2],[13,9],[7,20],[0,21],[-7,10]]));atop(l,()=>{if(s.katt)blob(l,sm([[-5,2],[-3,-15],[5,0]]),'#a06a6c',.6,2);else fold(l,[[3,-3],[6,8],[3,18]],3,'#ffe0b8',.18,3)})},{r:4,d:s.krøll?.3:.5,l:.28,drop:s.katt?.5:2});hår(Q,[-20,-28,18,X?46:36],s.katt?1500*q:8000*q,2,()=>s.katt?-pi*.45:pi*.47);påJord(Q,g)});
  if(!mini)lagLigg(D,k,q,slag);return D}
const HODEFESTE={rottweiler:[63,-128],bichon:[60,-122],dachs:[70,-92],grå:[63,-120]};
// Stillingene er tegnet for en beagle. Dachsen har kortere bein, så de tilpasses
function tilpass(D,P){const G=D.ledd||LEDD;if(G.midt===76)return P;const f=(M,s,d)=>[s+(M[0]-d)*G.lengde,M[1]*G.steg,M[2]];return{...P,v:P.v*G.v,hale:P.hale+(P.v<-.3?.22:0),y:P.y*(P.v<-.3?.85:G.steg),fn:P.vask?P.fn:f(P.fn,G.skulder[0]+2,43),ff:f(P.ff,G.skulder[0]+2,43),bn:f(P.bn,G.hofte[0]-2,-41),bf:f(P.bf,G.hofte[0]-2,-41)}}
// Der munnen er nå, og vinkelen på hodet, i cm fra midten av dyret
function munn(D,P){const G=D.ledd||LEDD,m=G.midt,[X,Y]=D.slag==='dachs'?[47,5]:D.slag==='bichon'?[42,4]:D.katt?[34,2]:[42,8];let x=54,y=-27,a=.06;
  if(!P.ligg){P=tilpass(D,P);const[hx,hy]=HODEFESTE[D.slag]||[62,-125];a=P.v+P.hode;x=hx*cos(P.v)-(hy+m)*sin(P.v)+P.x;y=-m+P.y+hx*sin(P.v)+(hy+m)*cos(P.v)}
  return[(x+X*cos(a)-Y*sin(a))*D.cm,(y+X*sin(a)+Y*cos(a))*D.cm,a]}
// P: y og v (kroppen løftes og vris), poter fn ff bn bf, hode (vri), hale, øre, u. Kattens hale er P.kjede: startvinkel og krumning
function tegnDyr(g,D,P){if(P.rygg)return tegnRygg(g,D,P);const G=D.ledd||LEDD,m=G.midt,hv=P.v,hf=HODEFESTE[D.slag]||[62,-125];
  const hode=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);D['hode'+(P.u||'')].sett(g,0,0);g.translate(...(D.slag==='bichon'?[0,-20]:D.katt?[2,-25]:[3,-23]));g.rotate(D.katt?P.øre*.4:P.øre-a*.7);D.øre.sett(g,0,0);g.restore();if(D.rom){g.save();g.translate(x,y);g.rotate(a);dyrehjelm(g,D);g.restore()}};
  const kjede=(x,y,v,b,n=17)=>{n*=3;for(let i=0;i<n;i++){const f=i/n;D.kule.sett(g,x,y,1.05-f*.36);x+=cos(v)*1.87;y=min(-4,y+sin(v)*1.87);v+=b/3}};
  g.save();g.scale(D.cm,D.cm);
  if(P.ligg){const p=1+sin(P.ligg*1.6)*.018;if(D.katt)g.translate(0,0);else D.ligghale.sett(g,-52,0);g.save();g.scale(1,p);D.ligg.sett(g,0,0);g.restore();if(D.katt)kjede(-54,-9,.55,-.045,18);hode(D.katt?54:D.slag==='bichon'?52:54,(D.katt?-22:D.slag==='bichon'?-30:-27)*p,.06);g.restore();return}
  P=tilpass(D,P);
  const vri=(x,y)=>[x*cos(P.v)-(y+m)*sin(P.v)+P.x,-m+P.y+x*sin(P.v)+(y+m)*cos(P.v)],inni=(c,x,y,a)=>{const p=vri(x,y);sett(g,c,p[0],p[1],P.v+a)};
  const del=(c,A,B)=>sett(g,c,A[0],A[1],atan2(B[1]-A[1],B[0]-A[0])-pi/2);
  const fram=(M,e)=>{const S=vri(...G.skulder),[K,E]=ledd(S,M,...G.fb,-1);del(D['f2'+e],K,E);del(D['f1'+e],S,K)};
  const bak=(M,e)=>{const S=vri(...G.hofte),c=M[2]??.28,[l1,l2,l3]=G.bb,hk=[M[0]-sin(c)*l3,M[1]-cos(c)*l3],[K]=ledd(S,hk,l1,l2,-1);sett(g,D['b3'+e],hk[0],hk[1],-c);del(D['b2'+e],K,hk);del(D['b1'+e],S,K)};
  fram(P.ff,'F');bak(P.bf,'F');if(D.katt){const p=vri(-50,-88);if(!P.foran)kjede(p[0],p[1],...(P.kjede||[-2.2+P.hale,.05]))}else inni(D.hale,...G.hale,P.hale);
  const kr=vri(0,-m);g.save();g.translate(kr[0],kr[1]);g.rotate(P.v);D.kropp.sett(g,0,m);g.restore();bak(P.bn,'');const n=vri(...hf);if(P.vask){hode(n[0],n[1],P.v+P.hode);fram(P.fn,'')}else{fram(P.fn,'');hode(n[0],n[1],hv+P.hode)}
  if(D.katt&&P.foran)kjede(-46,-8,.5,-.035,18);g.restore()}
const HVIL=t=>({ligg:t||.001,øre:.1,u:'blunk'});
// Katten går mykere, setter seg med halen rundt potene, og vasker seg når den har lyst
const KATTSTILL={stå:t=>({...HUNDSTILL.stå(t*.7),kjede:[-1.95+sin(t*1.7)*.12,.05+sin(t*1.1)*.04]}),gå:(t,c=t*1.1)=>({...HUNDSTILL.gå(t,c),kjede:[-1.8+sin(t*3)*.08,.04+sin(t*2)*.03]}),løpe:(t,c)=>({...HUNDSTILL.løpe(t,c),kjede:[-2.9+sin(t*9)*.14,.01]}),
  snuse:t=>({...HUNDSTILL.snuse(t*.6),hode:.7,kjede:[-2.6+sin(t*2)*.1,.08]}),sitte:t=>({...HUNDSTILL.sitte(t),v:-.6,hode:.56+sin(t*.6)*.05,foran:1,u:t%5.2<.5?'blunk':''}),
  vaske:t=>{const s=sin(t*5);return{...HUNDSTILL.sitte(t),v:-.55,hode:.95+s*.07,fn:[70,-98+s*6],foran:1,vask:1,u:'blunk'}}};
// Bukker seg med forkroppen og strekker hodet ned, akkurat så langt at munnen når bakken
const plukke=(D,t)=>{const P={x:0,y:28,v:.62,fn:[72,0],ff:[58,0],bn:[-48,0],bf:[-38,0],hode:.85,hale:-.25+sin(t*12)*.2,øre:.2};P.y+=((D.slag==='rottweiler'?-10:-3)-munn(D,P)[1])/D.cm/(D.ledd||LEDD).steg;return P};
const dyrStill=(D,n,t,c)=>n==='rygg'||n==='ryggVink'?ryggStill(t,n==='ryggVink'):n==='plukke'?plukke(D,t):n==='ligge'?HVIL(t):D.katt?(KATTSTILL[n]||KATTSTILL.stå)(t,c):(HUNDSTILL[n]||HUNDSTILL.sitte)(t,c);
// Så langt kommer dyret på ett helt steg med alle fire, i dyrets egne mål
const dyresteg=(D,løper)=>(løper?60/.36:34/.6)*(D.ledd||LEDD).lengde;
