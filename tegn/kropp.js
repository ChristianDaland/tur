// Personene bygges av løse deler som tegnes én gang, og settes sammen på nytt i hvert bilde.
// Mål i cm. Bakken er y=0, og personen ser mot høyre i halvprofil (side) eller mot oss (front).
const HODER=['','blunk','latter','undring','ned'];
// A er en ferdig tolket avatar, se avatar.js
function lagPerson(A,k,hoder=HODER,sider=[0,1]){
  const dame=A.dame&&!småbarn(A),W=A.bredde||1,b0=dame?.92:bl(A,.84,1),b=b0*W,bs=b0*(1+(W-1)*.62),bk=b0*(1+(W-1)*.35),z=(dame?.89:bl(A,.9,1))*(1+(W-1)*.82),
    // Bredden øker mest over mage og hofter, og minst over skuldrene
    form=(x,y,side)=>x*b0/W*(side?1.08:1)*lerp(1+(W-1)*.62,1+(W-1)*1.12,kl(-134,-106,y))+(side&&x>0?max(0,W-1.02)*13*kl(-134,-110,y)*(1-.45*kl(-96,-80,y))/W:0),J=A.rom?'#ebe9e3':A.jakke,B=A.rom?'#dedcd5':A.bukse,HUD=A.rom?'#b9bec0':A.hud,dun=A.stoff==='dun',strikk=A.stoff==='genser',zip=A.stoff==='zip',bluse=A.stoff==='bluse',fleece=A.stoff==='fleece',D={A,b,bs,z,dame,skala:(A.vekst||(A.barn?.76:1))*(A.høyde||1)};
  const mønster=(l,y0,X=26)=>{for(let r=0;r<3;r++)for(let x=-X;x<X;x+=3.2){const y=y0+r*3.4;l.fillStyle=rgb(r===1?'#f1eadb':mix(J,'#f1eadb',.75));l.fill(poly(r===1?[[x,y],[x+1.6,y-1.6],[x+3.2,y],[x+1.6,y+1.6]]:[[x+.6,y+.8],[x+1.6,y-.8],[x+2.6,y+.8]]))}};
  const blomster=(l,x0,y0,w,h)=>{if(A.sol){for(let i=0;i<w*h/62;i++){const x=x0+rnd()*w,y=y0+rnd()*h,v=rnd()*6;l.fillStyle=rgb(['#fff3dc','#ffd9a0','#fbe3e0'][i%3],.92);for(let j=0;j<5;j++)l.fill(el(x+cos(j*1.257+v)*1.7,y+sin(j*1.257+v)*1.7,1.5,1,j*1.257+v));l.fillStyle='#e2943a';l.fill(el(x,y,.8,.8))}return}for(let i=0;i<w*h/16;i++){const x=x0+rnd()*w,y=y0+rnd()*h,f=['#e9ddd0','#c98a9a','#8f9a7c'][i%3];l.fillStyle=rgb(f,.8);for(let j=0;j<4;j++)l.fill(el(x+cos(j*1.57+i)*.75,y+sin(j*1.57+i)*.75,.62,.45,j*1.57+i))}};
  const finstrikk=(l,x0,y0,w,h)=>{for(let y=y0;y<y0+h;y+=1.1)fold(l,[[x0,y],[x0+w,y]],.35,'#000',.2,.2)};
  // Skulderen tones ut mot jakken, så armen vokser ut av kroppen
  const arm=malArm(A,J,dun,mønster,blomster,finstrikk),bein=malBein(A,B),ut=(x,y,a,b,r)=>g=>blob(g,el(x*z,y,a*z,b),'#000',1,r);
  D.armS=lemsprite(k,'armS',z,arm,ut(.5,-5.5,7.5,6.5,2.6));D.armF=lemsprite(k,'armF',z,arm,ut(-7.4,-4,7.4,11,2.2));D.armO=lemsprite(k,'armF',z,arm);D.beinS=lemsprite(k,'beinS',z,bein);D.beinF=lemsprite(k,'beinF',z,bein);
  D.skoS=sprite(44,26,k,12,20,g=>sko(g,0,0,true,A.sko));D.skoF=sprite(24,26,k,12,20,g=>sko(g,0,0,false,A.sko));D.skoB=sprite(24,26,k,12,20,g=>vol(g,l=>{l.fillStyle='#2a2624';l.fill(rect(-5.6,-2.8,11.2,3.6,1.4));l.fillStyle=rgb(A.sko);l.fill(sm([[-5,-2],[-5.2,-6],[-4.2,-13],[4.2,-13],[5.2,-6],[5,-2]]));atop(l,()=>{fold(l,[[0,-13],[0,-3]],.8,'#000',.35,.4);fold(l,[[-5,-5],[5,-5]],.7,'#000',.3,.4)})},{r:2.2,d:.5,l:.3}));
  for(const[n,t]of[['løs','løs'],['grep','grep']])D[n]=sprite(30,34,k,15,8,g=>n==='grep'?hånd(g,0,1.5,pi/2,HUD,t,.9):hånd(g,0,0,0,HUD,t,bl(A,.88,dame?.86:.95)));D.hank=sprite(30,30,k,14,15,g=>hånd(g,-1,0,0,HUD,'hank',.82));for(const n of[0,1,2,3])D['t'+n]=sprite(30,24,k,8,11,g=>hånd(g,0,0,0,HUD,'t'+n,bl(A,.88,dame?.86:.95)));D.løsF=sprite(30,34,k,15,8,g=>{g.scale(.84,1);hånd(g,0,0,0,HUD,'løs',bl(A,.88,dame?.86:.95))});
  const mal=(side,bak)=>sprite(96,80,k,48,72,g=>{g.scale(W,1);vol(g,l=>{ // overkropp, festet i hoften
    const Y=y=>y+90,h=8,p=side?sm((dame?[[-4,-148.5],[-8.4,-146],[-11.6,-139],[-12.6,-130],[-11.6,-118],[-9.8,-107],[-11.6,-97],[-13.8,-88],[-13.8,-81.5],[0,-80],[13.2,-81.5],[12.8,-91],[11.4,-103],[12,-112],[14.4,-121],[14,-128],[10.8,-137],[8,-144],[5,-148]]:[[-4.6,-148.8],[-9.4,-146.6],[-13,-140],[-14.4,-130],[-13.6,-118],[-11.8,-106],[-12.6,-96],[-14.2,-88],[-14.2,-81.5],[0,-80],[13,-81.5],[13,-92],[13,-104],[14.2,-117],[14.4,-126],[12,-137],[8.6,-144.4],[5.4,-148.4]]).map(q=>[form(q[0],q[1],1),Y(q[1])])):
      spegl((dame?[[0,-147.5],[5.6,-148],[9.6,-145.6],[14.6,-142.8],[17.6,-138.6],[16.8,-130],[15.6,-122],[14,-113],[12.6,-106],[14.2,-97],[16.8,-88],[17.4,-81.5],[9,-80.6],[0,-80]]:[[0,-147.5],[6.4,-148.6],[11,-146],[16.6,-143.4],[20.4,-139],[20,-130],[18.8,-121],[17.4,-111],[16.4,-103],[16.8,-94],[17.4,-87],[17.4,-81.5],[9,-80.6],[0,-80]]).map(q=>[form(q[0],q[1])/(dame?.92:1),Y(q[1])]));
    const X=side?[4.5*b0,(7+max(0,W-1.02)*13)*b0]:[0,0];l.fillStyle=rgb(J);l.fill(p);atop(l,()=>{korn(l,p,dun?.05:fleece?.2:.12,.3);
      if(A.rom){draktmønster(l,A,X,Y,bak);return}
      if(A.pysj){l.fillStyle=A.pysj;for(let x=-24;x<25;x+=4.2)l.fillRect(x,-70,1.6,90);for(const s of[-1,1])fold(l,[[s*15,Y(-124)],[s*12,Y(-104)]],2.2,'#000',.24,1.8);fold(l,[[-24,h-2.4],[0,h-1.4],[24,h-2.4]],.6,'#000',.4,.3);if(bak)return;fold(l,[[X[0],Y(-146)],[X[1],h+2]],.8,'#000',.4,.4);for(let i=0;i<4;i++){l.fillStyle='#fffdf6';l.fill(el(lerp(X[0],X[1],i/3)-1,Y(-134+i*15),1.3,1.3))}return}
      if(bluse){blomster(l,-24,Y(-150),48,72);fold(l,[[-14,Y(-124)],[-10,Y(-108)]],2,'#000',.35,1.6);fold(l,[[13,Y(-122)],[10,Y(-106)]],2,'#000',.35,1.6);return}
      if(zip){finstrikk(l,-24,Y(-150),48,72);blob(l,poly([[-24,Y(-131)],[24,Y(-131)],[24,Y(-124)],[-24,Y(-124)]]),mix(J,'#0b1626',.5),.35,.8);for(const s of[-1,1])fold(l,[[s*15,Y(-122)],[s*12,Y(-106)]],2.2,'#000',.24,1.8);for(let x=-24;x<25;x+=1.4)fold(l,[[x,Y(-86)],[x,Y(-80)]],.6,'#000',.3,.3);if(bak)return;l.strokeStyle='#1d2a30';l.lineWidth=1.3;l.stroke(poly([[X[0],Y(-148)],[X[0]+.6,Y(-126)]],false));l.strokeStyle='#8d979c';l.lineWidth=.5;l.setLineDash([.6,.5]);l.stroke(poly([[X[0],Y(-148)],[X[0]+.6,Y(-126)]],false));l.setLineDash([]);return}
      if(strikk){for(let x=-24;x<25;x+=1.6)fold(l,[[x,Y(-150)],[x,Y(-80)]],.4,'#000',.24,.25);mønster(l,Y(-134));for(let x=-24;x<25;x+=1.6)fold(l,[[x,Y(-87)],[x,Y(-80)]],.7,'#000',.3,.3);return}
      if(dun)for(let y=-137;y<-82;y+=6.6){fold(l,[[-24,Y(y)],[-9,Y(y+1.4)],[X[0],Y(y+.4)],[12,Y(y+1.4)],[24,Y(y)]],1,'#000',.5,.7);fold(l,[[-24,Y(y+2.4)],[24,Y(y+2.8)]],1.8,'#fff',.17,1.2)}
      else{blob(l,poly([[-24,Y(-152)],[24,Y(-152)],[24,Y(-127)],[-24,Y(-127)]]),mix(J,'#0b1626',.55),A.tofarge?.55:0,.4);for(const s of[-1,1]){fold(l,[[s*15,Y(-124)],[s*12,Y(-108)]],2.2,'#000',.24,1.8);if(!bak)fold(l,[[s*17,Y(-103)],[s*9,Y(-99)]],1.6,'#000',.26,1.2);l.strokeStyle=rgb(tone(J,.55),.9);l.lineWidth=bak?0.001:.8;const q=side?(s<0?-8:12.4):s*13;l.stroke(ln([[q+s*1.6,Y(-101)],[q-s*1.6,Y(-88)]]))}}
      if(bak){fold(l,[[0,Y(-138)],[0,Y(-96)]],2.4,'#000',.16,2);l.strokeStyle=rgb(tone(J,.6));l.lineWidth=.5;l.stroke(ln([[-24,h-2.4],[0,h-1.4],[24,h-2.4]]));return}
      fold(l,[[X[0],Y(-146)],[X[1],h+2]],1.8,'#000',.4,.8);l.strokeStyle='#d6d2c8';l.setLineDash([.6,.5]);l.lineCap='butt';l.lineWidth=.9;l.stroke(poly([[X[0],Y(-146)],[X[1],h+2]],false));l.setLineDash([]);l.strokeStyle=rgb(tone(J,.6));l.lineWidth=.5;l.stroke(ln([[-24,h-2.4],[0,h-1.4],[24,h-2.4]]))})},{r:6.5,d:.46,l:.3})});
  D.kroppS=mal(true);D.kroppF=mal(false);
  D.krage=sprite(46,30,k,23,20,g=>{const Y=y=>y+142;if(zip){vol(g,l=>{l.fillStyle=rgb(J);l.fill(sm([[-7.4*bk,Y(-151)],[0,Y(-147.4)],[7.4*bk,Y(-151)],[9*bk,Y(-144)],[0,Y(-139.4)],[-9*bk,Y(-144)]]));atop(l,()=>finstrikk(l,-14,Y(-154),28,18))},{r:2,d:.5,l:.3});g.strokeStyle='#1d2a30';g.lineWidth=1.1;g.stroke(poly([[1.2,Y(-147.6)],[1.6,Y(-139.6)]],false));g.fillStyle='#aab3b7';g.fill(rect(1.1,Y(-141),1.1,3,.4));return}
    if(bluse){vol(g,l=>{l.fillStyle=rgb(A.hud);l.fill(sm([[-6*bk,Y(-149)],[0,Y(-147)],[6*bk,Y(-149)],[5*bk,Y(-141)],[.6,Y(-133)],[-5*bk,Y(-141)]]))},{r:1.6,d:.35,l:.15});for(const s of[-1,1])vol(g,l=>{l.fillStyle=rgb(J);l.fill(sm([[s*6.4*bk,Y(-150)],[s*9*bk,Y(-146)],[s*7*bk,Y(-138)],[s*.8,Y(-132)],[s*4.4*bk,Y(-141)]]));atop(l,()=>blomster(l,-12,Y(-152),24,22))},{r:1.4,d:.4,l:.3});return}
    if(strikk){vol(g,l=>{l.fillStyle=rgb(tone(J,.94));l.fill(sm([[-8*bk,Y(-149)],[0,Y(-145.6)],[8*bk,Y(-149)],[9.4*bk,Y(-144.6)],[0,Y(-139.6)],[-9.4*bk,Y(-144.6)]]));atop(l,()=>{for(let x=-11;x<11;x+=1.1)fold(l,[[x,Y(-152)],[x*.9,Y(-138)]],.35,'#000',.4,.2)})},{r:1.8,d:.5,l:.25});return}vol(g,l=>{l.fillStyle=rgb(A.genser);l.fill(sm([[-6.6*bk,Y(-150)],[0,Y(-147)],[6.6*bk,Y(-150)],[7.6*bk,Y(-145)],[0,Y(-139)],[-7.6*bk,Y(-145)]]));atop(l,()=>{for(let x=-9;x<9;x+=.9)fold(l,[[x,Y(-155)],[x*.8,Y(-138)]],.25,'#000',.35,.15)})},{r:1.8,d:.5,l:.2});
    for(const s of[-1,1])vol(g,l=>{l.fillStyle=rgb(tone(J,1.04));l.fill(sm([[s*6.8*bk,Y(-151)],[s*9*bk,Y(-149.6)],[s*11*bk,Y(-144)],[s*5,Y(-137.6)],[s*.7,Y(-138.4)],[s*4.4*bk,Y(-145)]]))},{r:2.4,d:.45,l:.35,drop:.8})});
  if(A.skjerf)for(const side of[0,1])for(const del of['skjerf','knute'])D[del+side]=sprite(44,84,k,22,16,g=>{const S=A.skjerf,m=l=>atop(l,()=>{for(let i=0;i<190;i++){const x=rr(-20,20),y=rr(-14,60),q=rnd()*6.3;l.strokeStyle=rgb(rnd()<.6?mix(S,'#efe4e6',rr(.4,.8)):tone(S,.6),.75);l.lineWidth=rr(.3,.7);l.beginPath();l.arc(x,y,rr(.5,1.5),q,q+4);l.stroke()}});const X=side?2.5:0;
    if(del==='skjerf')for(const[x,L,w]of[[-5.4*bk+X,47,4.6],[5.6*bk+X,42,4.8]]){g.lineWidth=.45;for(let i=0;i<13;i++){const u=x*1.12-w+i*w/6;g.strokeStyle=rgb(i%2?S:mix(S,'#efe4e6',.4));g.stroke(ln([[u,L-2],[u+rr(-.4,.4),L+3],[u+rr(-.8,.8),L+7]]))}vol(g,l=>{l.fillStyle=rgb(S);l.fill(sm([[x-w*.8,-4],[x+w*.8,-4],[x+w,L*.5],[x*1.12+w,L],[x*1.12-w,L],[x-w,L*.5]]));m(l);atop(l,()=>{for(const q of[-.4,.45])fold(l,[[x+q*w*1.3,0],[x+q*w,L*.5],[x*1.12+q*w*1.5,L]],1.1,'#1c0e18',.4,.9)})},{r:2.6,d:.45,l:.28,drop:1})}
    vol(g,l=>{l.fillStyle=rgb(S);l.fill(sm([[-8.6*bk+X*.4,-9],[-3,-5.4],[3,-5.4],[8.6*bk+X*.4,-9],[11*bk+X*.4,-3],[7*bk+X,3],[1+X,1],[-6*bk+X,3],[-11*bk+X*.4,-3]]));m(l);atop(l,()=>{fold(l,[[-10,-5],[0,-2],[10,-5]],1.2,'#1c0e18',.45,1)})},{r:2.4,d:.45,l:.3,drop:.8})});
  D.hode={};const s=D.hs=bl(A,.312,dame?.252:.26)+max(0,-(A.moden??0))*.05;
  for(const side of sider)for(const u of hoder)D.hode[side+u]=sprite(56,70,k,28,34,g=>{g.scale(s,s);ansikt(g,{...A,vend:side?9:2.5,uttrykk:u})});
  if(A.frisyre==='bølger')D.lokker=sprite(56,70,k,28,34,g=>{g.scale(s,s);forlokker(g,A)});
  // Rett fra siden, når de går eller sitter i bilen
  if(sider.length>1){for(const u of['','blunk'])D.hode['p'+u]=sprite(64,70,k,34,34,g=>{g.scale(s,s);profil(g,{...A,uttrykk:u})});if(LANGT.includes(A.frisyre)&&A.frisyre!=='bob')D.lokkerP=sprite(64,70,k,34,34,g=>{g.scale(s*(1+((A.bredde||1)-1.1)*.14),s);profilHår(g,{...A,plagg:'lue'})})}
  // Bakfra: ryggen, nakken og en krage uten åpning. Bare når alle sidene skal brukes
  if(sider.length>1){D.kroppB=mal(false,true);D.hodeB=sprite(56,70,k,28,34,g=>{g.scale(s,s);bakhode(g,A)});let langt=false;const L=sprite(56,70,k,28,34,g=>{g.scale(s,s);langt=bakhår(g,A)});if(langt)D.hårB=L;
    D.krageB=sprite(46,30,k,23,20,g=>vol(g,l=>{const f=A.skjerf||J,q=A.skjerf?1.25:1;l.fillStyle=rgb(f);l.fill(sm([[-8*bk*q,-9*q],[0,-7.4*q],[8*bk*q,-9*q],[10.4*bk*q,-3],[0,1.4],[-10.4*bk*q,-3]]));atop(l,()=>{korn(l,rect(-30,-30,60,60),.14,.3);if(strikk||zip)for(let x=-14;x<14;x+=1.2)fold(l,[[x,-12],[x*.92,3]],.35,'#000',.34,.2);if(bluse&&!A.skjerf)blomster(l,-14,-12,28,16);if(A.skjerf)fold(l,[[-10,-5],[0,-2.4],[10,-5]],1.2,'#1c0e18',.45,1)})},{r:2.2,d:.45,l:.3,drop:.8}))}
  if(A.rom){lagDrakt(D,A,k);for(const n in D.hode)iHjelm(D.hode[n],n[0]!=='0');if(D.hodeB)iHjelm(D.hodeB);D.krage=D.krageB=D.ring;D.lokker=D.lokkerP=D.hårB=null}
  return D}
const REDSKAP={};
function lagRedskap(k){REDSKAP.brett=sprite(40,34,k,20,17,g=>{vol(g,l=>{l.fillStyle='#3b4046';l.fill(poly([[-14,-10],[12,-13],[15,8],[-11,11]]))},{r:1,d:.4,l:.6})});REDSKAP.kamera=sprite(24,20,k,12,10,g=>vol(g,l=>{l.fillStyle='#2a2c30';l.fill(rect(-7,-5,14,10,2));l.fill(rect(-3,-7.4,6,4,1));l.fillStyle='#4c5157';l.fill(rect(5,-3.6,6,7.4,1.4));l.fillStyle='#8fb0c4';l.fill(el(10.6,0,1.4,2.8))},{r:1.4,d:.5,l:.5}));
  REDSKAP.disk=sprite(30,14,k,15,7,g=>vol(g,l=>{l.fillStyle='#e8662c';l.fill(el(0,0,10.5,3));l.fillStyle='#f0874f';l.fill(el(0,-.7,8,1.9))},{r:1,d:.4,l:.5}));REDSKAP.stang=sprite(150,150,k,6,140,g=>{g.lineCap='round';g.lineWidth=1.8;g.strokeStyle='#22252a';g.stroke(ln([[0,6],[40,-52],[84,-104]]));g.lineWidth=.8;g.stroke(ln([[84,-104],[112,-126],[136,-134]]));g.lineWidth=3;g.strokeStyle='#b98a56';g.stroke(poly([[-2,9],[6,-4]],false))});
  for(const n in KOPPER)(REDSKAP['kopp'+n]=sprite(20,20,k,10,10,g=>kopp(g,0,0,...KOPPER[n],n==='te'))).farge=n;REDSKAP.flødebolle=sprite(14,16,k,7,12,g=>flødebolle(g,0,0));REDSKAP.flødebit=sprite(14,16,k,7,12,g=>{flødebolle(g,0,0);g.globalCompositeOperation='destination-out';g.fill(el(-2.6,-8.6,4,4));g.globalCompositeOperation='destination-over';g.fillStyle='#fdf8ee';g.fill(sm([[-4,-1.2],[-3.8,-5.4],[-1.6,-6.4],[1.6,-9],[3,-5],[3,-1]]))});REDSKAP.pensel=sprite(8,30,k,4,22,g=>{g.lineWidth=.9;g.strokeStyle='#b9824a';g.stroke(poly([[0,5],[0,-12]],false));g.lineWidth=1.3;g.strokeStyle='#c9ccd0';g.stroke(poly([[0,-12],[0,-15]],false));g.fillStyle='#3a6f8f';g.fill(sm([[-.8,-15],[.8,-15],[0,-19.5]]))});
  REDSKAP.palett=sprite(36,24,k,18,12,g=>{vol(g,l=>{l.fillStyle='#c99a62';l.fill(sm([[-15,0],[-9,-7],[3,-8],[14,-4],[15,3],[6,7],[-6,7]]))},{r:2,d:.4,l:.4});['#c8432f','#e6b23c','#3a7a55','#3a6f9f','#efe9dc','#6b4a8a'].forEach((f,i)=>{g.fillStyle=f;g.fill(el(-9+i*4,-3.4+sin(i*2)*1.6,1.8,1.3))})});
  REDSKAP.pinne=sprite(12,90,k,6,20,g=>{g.lineCap='round';g.lineWidth=2;g.strokeStyle='#5a3d28';g.stroke(ln([[0,-16],[1,20],[-1,64]]));g.lineWidth=.6;g.strokeStyle='rgba(255,220,170,.4)';g.stroke(ln([[-.6,-14],[.4,20],[-1.6,60]]))})}
const sett=(g,c,x,y,a=0,fx=1,s=1)=>{g.save();g.translate(x,y);if(a)g.rotate(a);c.sett(g,0,0,s,fx<0);g.restore()};
// Gange. c teller hele steg-par, og følger hvor langt figuren har gått, så foten som bærer står stille mot bakken.
// (ux,uy) er retningen: uy mot 1 er rett mot oss, og uy mot -1 er rett bort. løp gir lengre steg med svev
const STEG=(uy,løp)=>løp?[abs(uy)>.72?13:33,abs(uy)>.72?.6:.44]:[lerp(25,13,kl(.15,.95,abs(uy))),.6];
// m er lengden på stegene: 1 er vanlig, og de er kortere når noen setter fart eller stopper
// Foten ruller: den settes ned på hælen og løftes fra tåballen. Gir hvor langt fram og hvor høyt ankelen er når foten er vridd r
const rulle=r=>[r>0?13-13*cos(r)+9*sin(r):-6.5+6.5*cos(r)+9*sin(r),9*cos(r)+max(13*sin(r),-6.5*sin(r))];
function gange(c,ux=1,uy=0,løp=false,m=1,steg){let[S,stå]=steg||STEG(uy,løp);S*=m;const mot=abs(uy)>.72,f=u=>{u=((u%1)+1)%1;if(u<stå){const q=u/stå;return[lerp(S,-S,q),0,(q<.16?-.3*(1-q/.16):q>.62?.5*((q-.62)/.38)**1.5:0)*m]}const q=(u-stå)/(1-stå),e=q*q*(3-2*q);return[lerp(-S,S,e),sin(q*pi)**.9*(løp?17:mot?8:5.5)*m,lerp(.5,-.3,kl(0,.85,q))*m]},A=f(c),B=f(c+.5),p=c*2*pi,sv=cos(p-.2);
  const fot=(a,x)=>{if(mot)return[x+a[0]*ux,-12.5+a[0]*uy/1.6-a[1]];const[dx,h]=rulle(a[2]);return[x+(a[0]+dx)*ux,-h+a[0]*uy/1.6-a[1]]},opp=cos(p*2-.6);
  if(mot)return{mot:1,sv:sin(p-.8)*.035,vis:uy>0?'front':'bak',h:[sin(p)*-1.3,-86.6-opp*-1],l:sin(p)*.012,n:[-20.5+max(0,sv*uy)*4.5,-89.5+sv*uy*4.5*m],f:[20.5-max(0,-sv*uy)*4.5,-89.5-sv*uy*4.5*m],fn:fot(A,-8.6),ff:fot(B,8.6)};
  if(løp){const m=q=>q>0?[8+q*19,-99-q*14]:[4+q*15,-95+q*3];return{vis:'side',profil:1,h:[0,-86+opp*1.6],l:.13,n:m(-sv),f:m(sv).map((v,i)=>v+(i?0:4)),fn:fot(A,-1),ff:fot(B,1),tå:[A[2],B[2]]}}
  // Hoften er høyest når den går over foten som bærer. Armen svinger fra skulderen, og albuen bøyer seg mest på vei fram
  const h=-88.6-1.05*cos(p*2-3.77),l=.035,arm=(q,X)=>{const v=(q>0?.3:.38)*q*m,b=v+.2+.3*max(0,q)*m,y=-138+h+90+28.5*cos(v)+25.5*cos(b);return[X+48*sin(l)+28.5*sin(v)+25.5*sin(b),y-2.6*kl(-100,-91,y)]};
  return{vis:'side',profil:1,sv:sin(p*2-1)*.03*m,h:[0,h],l:l+cos(p*2-3)*.008,n:arm(-sv,SKULDER.side[0]),f:arm(sv,SKULDER.side[1]),fn:fot(A,-1),ff:fot(B,1),tå:[A[2],B[2]]}}
// P: vis, h (hofte), l (lener), n og f (nær og fjern hånd), fn og ff (føtter), u (uttrykk), hn og hf (det hendene holder), vn og vf (vinkel på hånden når den holder en annen hånd)
// Hvor langt hånden er løftet mot munnen, fra 0 til 1
const løftet=(D,P,y)=>D.A.rom?0:kl(15,-9,y-pkt0(P,skulderX(D,true,true),SKULDER.y)[1]);
// Når de drikker eller tar en bit, peker albuen ned og litt fram, så underarmen går rett opp mot munnen og håndleddet er rett
const albuen=(D,P,ting,nær,A,K,E)=>{if(!nær||ting!=='kopp'&&ting!=='bolle')return K;const w=løftet(D,P,E[1]);return[lerp(K[0],A[0]+21,w),lerp(K[1],A[1]+12,w)]};
// Hånden er alltid i hanken. Nede peker hanken bakover mot hånden. På vei opp dreier den mot oss, og koppen vippes mot munnen
function holderKopp(g,D,P,E,v,nær,s){const w=s&&nær?løftet(D,P,E[1]):0,r=s||nær?1:-1,C=kaffekopp(D),h=r*lerp(-1,.85,w);g.save();g.translate(E[0]+r*lerp(12,-8.6,w),E[1]-lerp(.4,-1.2,w));if(w)g.rotate(-.5*kl(.6,1,w));C.sett(g,0,0,1);hank(g,h,KOPPER[C.farge][0]);g.restore();
  g.save();g.translate(E[0],E[1]);if(r<0)g.scale(-1,1);g.rotate(s?v+pi/2:0);D.hank.sett(g,0,0,1);g.restore()}
// Det hånden holder, og grepet rundt
function holderTing(g,D,P,ting,E,v,nær,s){if(NYTING[ting])sett(g,NYTING[ting](),E[0]+(s?4:0),E[1]+(ting==='glass'?6:0),(ting==='glass'&&!nær?.05:P.tv)||0);if(ting==='kopp'){holderKopp(g,D,P,E,v,nær,s);return}if(ting==='bolle'){const w=s&&nær?løftet(D,P,E[1]):0;REDSKAP[P.bit?'flødebit':'flødebolle'].sett(g,E[0]+lerp(4,-4,w),E[1]-lerp(1,5,w),1)}if(ting==='pensel')sett(g,REDSKAP.pensel,E[0]+6,E[1]-2,P.pa??.9);if(ting==='palett')sett(g,REDSKAP.palett,E[0]+9,E[1]-3,-.15);if(ting==='brett')sett(g,REDSKAP.brett,E[0]+9,E[1]-6,-.1);if(ting==='kamera')sett(g,REDSKAP.kamera,E[0]+3,E[1]-5);if(ting==='disk')sett(g,REDSKAP.disk,E[0]+7,E[1]+1,P.dv||0);if(ting==='stang')sett(g,REDSKAP.stang,E[0]+4,E[1],P.sv||0);if(ting==='mobil')sett(g,REDSKAP.mobil,E[0]+1.5,E[1]-2,P.vis==='side'&&E[1]>-140?.35:.1);if(ting==='bok')sett(g,HIST?.nyBok?REDSKAP.bok2:REDSKAP.bok,E[0]+7,E[1]-4,.12);if(ting==='lykt')REDSKAP.lyktE=[E[0]+3,E[1]+18],sett(g,REDSKAP.lykt,E[0]+3,E[1]+1,-P.l*.4);if(ting==='pinne')sett(g,REDSKAP.pinne,E[0]+4,E[1],-.95);
  sett(g,D.grep,E[0],E[1],v)}
// Skulder, albue og hånd, og hofte, kne og fot, for en som står eller går. side: sett fra siden, og ellers forfra eller bakfra
const forkortet=(A,F,l1,l2,ut)=>{const d=F[1]-A[1],a=min(l1*.985,d*l1/(l1+l2)*1.035);return[lerp(A[0],F[0],a/d)+ut,A[1]+a]},pkt0=(P,x,y)=>{y+=90;return[P.h[0]+x*cos(P.l)-y*sin(P.l),P.h[1]+x*sin(P.l)+y*cos(P.l)]};
function armledd(D,P,side,nær){const A=pkt0(P,skulderX(D,side,nær),SKULDER.y+(D.dame?1:0)),M0=nær?P.n:P.f,hviler=kl(-100,-91,M0[1]),X=M0[0]+(side?0:(nær?-1:1)*(max(0,D.b-.95)*19+hviler)),M=[X,side||P.mot?M0[1]+hviler*2.6:lerp(M0[1],A[1]+sqrt(53.6**2-min(40,abs(X-A[0]))**2),hviler)];
  if(side){const[K,E]=ledd(A,M,OVER,UNDER,1);return[A,albuen(D,P,nær?P.hn:P.hf,nær,A,K,E),E]}return[A,forkortet(A,M,OVER,UNDER,(nær?-1:1)*2.2),M]}
function beinledd(D,P,side,nær){const b=D.b,A=[P.h[0]+(side?(nær?-1.4:1.8):(nær?-8.2:8.2))*b,P.h[1]],F0=nær?P.fn:P.ff,F=[F0[0]+(side?0:(nær?-6:6)*max(0,b-.95)),F0[1]];return[A,side?ledd(A,F,LÅR,LEGG,-1)[0]:forkortet(A,F,LÅR,LEGG,nær?-.8:.8),F]}
function tegnPerson(g,D,P){
  if(P.vri){tegnVridd(g,D,P);return}
  const{b}=D,s=P.vis==='side',bak=P.vis==='bak',H=P.h,vri=(x,y)=>{y+=90;return[H[0]+x*cos(P.l)-y*sin(P.l),H[1]+x*sin(P.l)+y*cos(P.l)]};
  // Rett mot oss eller rett bort: leddene forkortes i dybden i stedet for å bøyes ut til siden
  const lemMot=(A,F,l1,l2,ut)=>{const d=F[1]-A[1],a=min(l1*.985,d*l1/(l1+l2)*1.035);return[lerp(A[0],F[0],a/d)+ut,A[1]+a]},ledd1=P.bare?{}:D.ledd={};
  // En løftet arm er hel i skulderen, og tegnes bak kroppen når hånden er ute til siden
  const holdt=nær=>!s&&!P.mot&&(nær?P.vn:P.vf)!=null,opp=nær=>!s&&(nær?P.n:P.f)[1]<-122||holdt(nær),bakom=nær=>holdt(nær)||opp(nær)&&abs((nær?P.n:P.f)[0])>19;
  const arm=nær=>{const A=vri(skulderX(D,s,nær),SKULDER.y+(D.dame?1:0)),M0=nær?P.n:P.f,hviler=kl(-100,-91,M0[1])*(P.sitter||(nær?P.vn:P.vf)!=null?0:1),u=nær?-1:1,utt=max(0,b-.95)*(s?0:19)+(s?0:hviler),X=M0[0]+u*utt,M=[X,s||P.mot?M0[1]+hviler*2.6:lerp(M0[1],A[1]+sqrt(53.6**2-min(40,abs(X-A[0]))**2),hviler)],S=s?D.armS:opp(nær)?D.armO:D.armF;
    if(P.mot){const K=lemMot(A,M,OVER,UNDER,u*2.2);ledd1[nær?'n':'f']=[A,K,M];if((nær?P.hn:P.hf)&&!bak)holderTing(g,D,P,nær?P.hn:P.hf,M,0,nær,false);else sett(g,D.løsF,M[0],M[1],u*.05,-u);tegnLem(g,S,A,K,M,nær);return}
    // Fra siden bøyer albuen alltid samme vei, ellers spretter den midt i armsvingen. Bare når hånden holder en som går bak, henger albuen ned i stedet
    const best=K=>K[1]+(nær?-.6:.6)*((nær?P.vn:P.vf)==null?1:-1)*K[0],ting=nær?P.hn:P.hf,[K0,E]=s?ledd(A,M,OVER,UNDER,(nær?P.vn:P.vf)!=null&&M[0]<A[0]?-1:1):[1,-1].map(q=>ledd(A,M,OVER,UNDER,q)).sort((p,q)=>best(q[0])-best(p[0]))[0],K=s?albuen(D,P,ting,nær,A,K0,E):K0,v=atan2(E[1]-K[1],E[0]-K[0])-pi/2;ledd1[nær?'n':'f']=[A,K,E];
    if(!ting&&P.tast&&(nær?P.tast[0]:P.tast[1])!=null)sett(g,D['t'+(nær?P.tast[0]:P.tast[1])],E[0],E[1],(v+pi/2)*(P.flat??.4));else if(!ting)sett(g,s?D.løs:D.løsF,E[0],E[1],(nær?P.vn:P.vf)??v,s?1:nær?1:-1);
    if(ting)holderTing(g,D,P,ting,E,v,nær,s);tegnLem(g,S,A,K,E,!s&&nær)};
  const bein=nær=>{const A=[H[0]+(s?(nær?-1.4:1.8):(nær?-8.2:8.2))*b,H[1]],F0=nær?P.fn:P.ff,F=[F0[0]+(s?0:(nær?-6:6)*max(0,b-.95)),F0[1]],vf=P.mot?0:P.tå?.[nær?0:1]||0,K=P.mot?lemMot(A,F,LÅR,LEGG,nær?-.8:.8):ledd(A,F,LÅR,LEGG,s?-1:nær?.4:-.4)[0];
    sett(g,s?D.skoS:P.mot&&bak?D.skoB:D.skoF,F[0]-9*sin(vf),F[1]+9*cos(vf),vf,!s&&nær?-1:1);tegnLem(g,s?D.beinS:D.beinF,A,K,F,!s&&nær)};
  const kropp=()=>{if(D.sekk&&s)sett(g,D.sekk[0],H[0],H[1],P.l);sett(g,s?D.kroppS:bak?D.kroppB:D.kroppF,H[0],H[1],P.l);if(P.søl)flekkPå(g,P.søl,H,P.l,s?0:bak?-1:pi/2);if(P.sløyfe&&!bak&&!D.A.rom){const m=vri(s?8*b:9*b,-128);sett(g,festTing('sløyfe'),m[0],m[1],P.l,1,.8)}if(D.sekk&&bak)sett(g,D.sekk[1],H[0],H[1],P.l)},skjerf=navn=>{const k=vri(s?1.6:0,-142);sett(g,D[navn+(s?1:0)],k[0],k[1],P.l*.5+(navn==='knute'?0:P.sv||0))},festplagg=(x,y)=>{if(!P.plagg||D.hatt)return;const[X,Y,z]=PLAGG[P.plagg.split(':')[0]](D);festTing(P.plagg).sett(g,x+X,y+Y,z)},krage=()=>{const k=vri(s?1.6:0,-142);sett(g,D.krage,k[0],k[1],P.l)},hode=under=>{if(P.hodev!=null){tegnHodevinkel(g,D,P,vri);return}const q=vri((s?2.4:0),-166.4+(D.dame?1.2:0)),k=vri(s?1.6:0,-142),bøyd=.65*kl(.12,.32,abs(P.l));
    // Hodet retter seg opp når kroppen er bøyd. Da svinger det om kragen, så halsen ikke kommer ut foran den
    if(bøyd){const r=P.l*.4+(P.hr||0),x=s?.8:0,y=-24.4+(D.dame?1.2:0);q[0]=lerp(q[0],k[0]+x*cos(r)-y*sin(r),bøyd);q[1]=lerp(q[1],k[1]+x*sin(r)+y*cos(r),bøyd)}
    if(bak){const y=q[1]-(bl(D.A,2.4,0));sett(g,D.hodeB,q[0],y,P.l*.4);sett(g,D.krageB,k[0],k[1],P.l);if(D.hårB)sett(g,D.hårB,q[0],y,P.l*.3+(P.sv||0)*.8);if(D.hjelm)sett(g,D.hjelm,q[0],y+1,P.l);festplagg(q[0],y);return}const pr=s&&P.profil&&D.hode.p;sett(g,pr?D.hode[P.u==='blunk'?'pblunk':'p']:D.hode[(s?1:0)+(P.u||'')],q[0],q[1]-(bl(D.A,2.4,0)),P.l*.4+(P.hr||0));if(!under||!D.A.skjerf)krage();if(D.A.skjerf)skjerf(under?'knute':'skjerf');const lo=pr?D.lokkerP:D.lokker;if(lo)sett(g,lo,q[0]-(s?1.4:0),q[1]-(bl(D.A,2.4,0)),P.l*.3+(P.sv||0)*.6);if(D.hjelm)sett(g,D.hjelm,q[0]+(s?1:0),q[1]-(bl(D.A,2.4,0))+1,P.l);festplagg(q[0]+(s?1:0),q[1]-(bl(D.A,2.4,0)));if(P.søl)skumPå(g,D,P.søl,q[0],q[1]-(bl(D.A,2.4,0)),P.l*.4+(P.hr||0),pr?0:s?70:90);if(D.hatt){sett(g,D.hatt,q[0],q[1]-5.4,P.l*.4);sett(g,D.hake,q[0],q[1]+3.4,P.l*.4)}};
  if(P.bare){if(P.bare==='h')hode();else kropp();return}
  if(P.del==='bak'){arm(false);return}
  if(s){if(P.del!=='foran')arm(false);if(P.sitter){kropp();bein(false);bein(true)}else{bein(false);P.sykkel?.();bein(true);kropp()}
    // Kragen, håret og hodet ligger utenpå skulderen, så sant ikke hånden er oppe ved ansiktet
    const ved=P.n[1]<(P.sitter?-94:-128);if(ved)hode();else if(D.A.skjerf){krage();skjerf('skjerf')}if(P.gitar)sett(g,REDSKAP.gitar,P.gitar[0],P.gitar[1],P.gitar[2]);if(P.skuffe)tegnSkuffe(g,null,P);P.fang?.();arm(true);if(!ved)hode(true)}
  else{const foran=P.fn[1]>P.ff[1];bein(!foran);bein(foran);for(const n of[true,false])if(bakom(n))arm(n);kropp();const sist=n=>n?P.nf:P.ff_;for(const n of[true,false])if(!bakom(n)&&!sist(n))arm(n);hode();for(const n of[true,false])if(!bakom(n)&&sist(n))arm(n)}
}
// Stillingene. t er sekunder, og tall mellom to stillinger glir over i hverandre
// Veien hånden går med flødebollen: fra koppen, bort og henter, og to biter med en pause imellom
const bitevei=(u,kopp,hent,munn,ro)=>{const v=[[10,kopp],[11,kopp],[12,hent],[13.1,munn],[14,munn],[14.8,ro],[16.6,ro],[17.3,munn],[18.2,munn],[19.2,kopp],[22,kopp]],i=max(0,v.findIndex(a=>a[0]>u)-1),k=kl(v[i][0],v[i+1][0],u);return v[i][1].map((a,n)=>lerp(a,v[i+1][1][n],k))};
const STILL={
  stå:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-20,-88],f:[20,-88],fn:[-9.5,-9],ff:[9.5,-9]}),
  gå:t=>gange(t*.75),
  kaffe:(t,D)=>{const u=t%22,q=kl(0,1.3,u)*(1-kl(2.5,3.8,u)),P={vis:'side',h:[0,-90+sin(t*1.5)*.3],l:q*-.04,n:D?.A?.rom?[21-q*17,-112-q*16]:[21-q*4.4,-112-q*41.2],f:[13,-88],fn:[-5,-9],ff:[8,-9],hn:'kopp',u:q>.6?'blunk':''};if(u<10||ROM(L?.sted))return P;
    const h=kl(10,11,u)*(1-kl(20,21,u)),byttet=u>11&&u<20;P.n=bitevei(u,[21,-112],[8,-88],[11,-145.5],[24,-116]);P.f=[lerp(13,20,h),lerp(-88,-112,h)];P.hn=byttet?u>12&&u<18?'bolle':undefined:'kopp';P.hf=byttet?'kopp':undefined;P.bit=u>13.7;if(P.n[1]<-138)P.u='blunk';return P},
  // Annenhver gang tar de en bit av en flødebolle i stedet for en slurk
  sitteKaffe:(t,D)=>{const u=(t+3)%22,q=kl(0,1.3,u)*(1-kl(2.5,3.8,u)),P={vis:'side',sitter:1,h:[-6,-50],l:-.07+sin(t*1.4)*.006,n:D?.A?.rom?[11-q*14,-78-q*13]:[11-q*1.4,-78-q*35.2],f:[24,-62],fn:[36,-9],ff:[43,-9],hn:'kopp',u:q>.6?'blunk':''};if(u<10||ROM(L?.sted))return P;
    // Koppen over i den andre hånden, bort til fatet, to biter, og tilbake
    const h=kl(10,11,u)*(1-kl(20,21,u)),byttet=u>11&&u<20;P.n=bitevei(u,[11,-78],[36,-80],[2,-106],[20,-86]);P.f=[lerp(24,19,h),lerp(-62,-78,h)];P.hn=byttet?u>12&&u<18?'bolle':undefined:'kopp';P.hf=byttet?'kopp':undefined;P.bit=u>13.7;if(P.n[1]<-101)P.u='blunk';return P},
  // Hendene ligger på tastaturet, og fingrene trykker etter tur. Av og til en liten pause for å tenke
  kode:(t,D)=>{const u=t%17,tenk=u>13,skriv=!tenk&&u%5<4.1,slag=(o,h)=>{const i=floor(t*h+o);return skriv&&(t*h+o)%1<.55?(i*7+(i>>1))%3:3},a=slag(0,6.3),b=slag(.4,5.7);return{vis:'side',sitter:1,h:[-6,-50],l:tenk?-.05:.09,n:tenk?[14,-108]:[30+sin(t*2.3)*.8,-70.5+(a<3?.5:0)],f:[36+sin(t*1.9+2)*.8,-71.5+(b<3?.5:0)],fn:[34,-9],ff:[42,-9],tast:[tenk?null:a,b],hr:tenk?-.05:.07,u:t%31>28?'latter':tenk?'undring':'ned'}},
  // Ser på lerretet, og løfter blikket mot motivet innimellom
  male:(t,D)=>{const s=t%14>9.6;return{vis:'side',profil:1,h:[0,-90+sin(t*1.4)*.3],l:s?-.05:.04,n:s?[20,-100]:[39+sin(t*1.9)*4,-122+sin(t*1.3+1)*9],f:[22,-98],fn:[-6,-9],ff:[9,-9],hn:'pensel',hf:'palett',pa:s?.3:1.1+sin(t*1.9)*.12,u:'',hr:s?-.13:.09}},
  ipad:(t,D)=>({vis:'side',sitter:1,h:[-6,-50],l:-.03+sin(t*1.3)*.006,n:[22,-80],f:[27+(sin(t*2.1)>.7?sin(t*8):0),-84],fn:[35,-9],ff:[42,-9],hn:'brett',hr:.06,u:t%23>20?'latter':'ned'}),
  foto:(t,D)=>{const q=kl(1,1.8,t%8)*(1-kl(5,5.8,t%8));return{vis:'side',h:[0,-90],l:q*-.03,n:[lerp(17,15,q),lerp(-104,-150,q)],f:[lerp(14,18,q),lerp(-100,-146,q)],fn:[-7,-9],ff:[9,-9],hn:'kamera',u:q<.2&&t%8>6?'latter':'',blits:t%8>3.6&&t%8<3.72}},
  fiske:(t,D)=>{const n=t%13<1.4?sin(t%13/1.4*pi):0;return{vis:'side',h:[0,-90+sin(t*1.4)*.3],l:-n*.08,n:[24-n*6,-104-n*12],f:[17-n*5,-98-n*10],fn:[-7,-9],ff:[9,-9],hn:'stang',sv:-n*.35+sin(t*.9)*.015}},
  sikte:t=>({vis:'side',h:[0,-89],l:.05,n:[15+sin(t*3)*2.5,-114],f:[14,-92],fn:[-9,-9],ff:[13,-9],hn:'disk'}),
  svinge:t=>({vis:'side',h:[-3,-87],l:-.1,n:[-22,-112],f:[20,-104],fn:[-12,-9],ff:[15,-9],hn:'disk',dv:.15}),
  kaste:t=>({vis:'side',h:[5,-87],l:.16,n:[48,-124],f:[-8,-96],fn:[-14,-12.9],ff:[17,-9],tå:[.35,0]}),
  jubel:t=>({vis:'front',h:[0,-90-abs(sin(t*7))*5],l:0,n:[-25,-172],f:[25,-172],nf:1,ff_:1,fn:[-10,-9-abs(sin(t*7))*5],ff:[10,-9-abs(sin(t*7))*5],u:'latter'}),
  // Strekker hånden mot noe: jo lavere det er, jo dypere går de i knærne
  strekk:(X,Y)=>{const k=max(0,min(1,(Y+100)/80));return{vis:'side',h:[-14*k,-90+42*k],l:.06+.9*k,n:[X,Y],f:[lerp(12,20,k),lerp(-88,-46,k)],fn:[-10,-9-3*k],ff:[14,-9],tå:[.3*k,0],u:'ned'}},
  bøye:t=>STILL.strekk(36,-18),ta:t=>STILL.strekk(34,-50),
  rake:(t,D)=>{const a=t%12<4;return{vis:'side',h:[0,-90+sin(t*1.4)*.3],l:a?.12:.04,n:a?[30+sin(t*4)*4,-90]:[24,-92],f:[18,-92],fn:[-7,-9],ff:[9,-9],hn:'pinne'}},
  sitteBål:(t,D)=>({vis:'side',sitter:1,h:[-6,-46],l:.05+sin(t*1.3)*.008,n:[30+sin(t*.9)*2,-80+sin(t*1.1)*2],f:[37,-83+sin(t)*1.6],fn:[33,-9],ff:[40,-9]}),
  grave:t=>({vis:'side',h:[-10,-47+sin(t*2.2)*.8],l:.42+sin(t*2.2)*.05,n:[32+sin(t*4.4)*5,-22+cos(t*4.4)*5],f:[40+sin(t*4.4+2)*4,-24+cos(t*3.1)*4],fn:[-46,-15.6],ff:[-40,-15.6],tå:[1.1,1.1],u:t%19>16?'latter':'ned'}),
  // Brukes i historiene
  snakke:t=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:.03,n:[29+sin(t*4)*4,-112+sin(t*5+1)*6],f:[24+sin(t*3.4)*3,-104+sin(t*4.4)*5],fn:[-7,-9],ff:[9,-9]}),
  vente:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-15,-93],f:[15,-93],nf:1,ff_:1,fn:[-9.5,-9],ff:[9.5,-9-max(0,sin(t*6))*2],u:'undring'}),
  jubelNei:t=>({...STILL.vente(t),n:[-11,-171],f:[11,-171]}),
  pekOpp:t=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:-.05,n:[28+sin(t*1.9)*5,-178+sin(t*2.6)*3],f:[12,-88],fn:[-7,-9],ff:[9,-9],hr:-.24,u:'undring'}),
  rope:t=>({vis:'side',h:[0,-90],l:.07,n:[21,-141],f:[25,-139],fn:[-8,-9],ff:[10,-9]}),
  lytte:t=>({vis:'side',h:[0,-90],l:.06,n:[3,-152],f:[13,-88],fn:[-7,-9],ff:[9,-9],hr:-.05,u:'undring'}),
  danse:t=>{const q=sin(t*5),o=abs(cos(t*5))*4;return{vis:'front',h:[q*6,-88-o],l:0,n:[-34-q*5,-122+q*22],f:[34-q*5,-122-q*22],nf:1,ff_:1,fn:[-11,-9-max(0,q)*7],ff:[11,-9-max(0,-q)*7],u:'latter'}},
  hysj:t=>({vis:'side',h:[0,-90],l:.04,n:[17,-146],f:[13,-88],fn:[-7,-9],ff:[9,-9],u:'undring'}),
  tenke:t=>({vis:'side',h:[0,-90+sin(t*1.5)*.3],l:-.03,n:[11,-146],f:[15,-113],fn:[-7,-9],ff:[9,-9],u:'undring'}),
  modell:t=>({vis:'front',h:[0,-90],l:0,n:[-15,-93],f:[23,-160+sin(t*2)*.8],nf:1,ff_:1,fn:[-12,-9],ff:[12,-9],u:'latter'}),
  grille:t=>({vis:'side',h:[0,-90+sin(t*1.4)*.3],l:.05,n:[26+sin(t*1.6)*1.5,-92+sin(t*2)*1.2],f:[18,-92],fn:[-7,-9],ff:[9,-9],hn:'pinne'}),
  grilleOpp:t=>({...STILL.grille(t),l:-.05,hr:-.26}),
  bålPek:t=>({...STILL.sitteBål(t),l:-.08,hr:-.22,n:[36,-146+sin(t*5)*2]}),
  gitar:t=>({...STILL.sitteBål(t),l:.02+sin(t*2.2)*.02,n:[13+sin(t*9)*1.6,-79+sin(t*9)*6],f:[56+sin(t*.8)*4,-96-sin(t*.8)*2],gitar:[14,-79,-.36],u:t%9>6?'latter':''}),
  bålLe:t=>({...STILL.sitteBål(t),u:'latter'}),
  sitteKopp:t=>({vis:'side',sitter:1,h:[-6,-50],l:.02+sin(t*1.1)*.012,n:[13,-76],f:[24,-62],fn:[36,-9],ff:[43,-9],hn:'kopp',u:'ned'}),
  sitteDrikk:t=>({...STILL.sitteKopp(t),l:-.13,n:[-6,-109],u:'blunk'}),
  sitteLe:t=>({...STILL.sitteKopp(t),l:-.07,hr:0,u:'latter'}),
  sittePrat:t=>({...STILL.sitteKopp(t),l:-.03,f:[32+sin(t*4)*3,-98+sin(t*5)*5],u:''}),
  sitteUndre:t=>({vis:'side',sitter:1,h:[-6,-50],l:-.06,n:[26+sin(t*4)*3,-94+sin(t*5)*4],f:[34,-70],fn:[34,-9],ff:[42,-9],u:'undring'}),
  sliten:t=>({vis:'side',sitter:1,h:[-4,-50],l:-.3+sin(t*3.4)*.025,n:[2,-44],f:[20,-54],fn:[44,-9],ff:[52,-9],hr:-.14,u:'blunk'}),
};
const vink=(P,t,s)=>({...P,vis:'front',sitter:0,h:P.sitter?P.h:[0,-90],l:0,...(P.sitter?{vis:'side',sitter:1,n:[24+sin(t*9)*5,-124+cos(t*9)*1.5]}:{n:[-20,-88],f:[33+sin(t*9)*5.5,-150+cos(t*9)*1.5],ff_:1,fn:[-9.5,-9],ff:[9.5,-9],hf:null,hn:null}),u:'latter'});
