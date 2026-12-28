// Hunden på ryggen, tegnet for seg: magen opp, hodet rullet mot oss med ørene mot bakken, og bena bøyd i været.
// Samme mål som i dyr.js: 100 enheter over manken, bakken i y=0, og hodet til høyre.
// kropp er omrisset, mage det lyse feltet, r og hode er størrelsen og midten på hodet. fb og bb er lengdene på bena
const RYGG={
  beagle:{kropp:[[-60,-6],[-65,-20],[-56,-34],[-38,-37],[-18,-35],[4,-41],[26,-48],[44,-46],[58,-37],[72,-30],[80,-14],[66,-1],[30,2],[-36,2]],mage:[[-58,-24],[-50,-36],[-18,-37],[6,-43],[28,-50],[46,-48],[66,-36],[74,-22],[58,-21],[34,-24],[4,-19],[-26,-17],[-46,-15]],lys:HV,hode:[85,-19],r:20,skulder:[40,-32],hofte:[-42,-20],fb:[19,24],bb:[29,25],a:8.4,b:5.6,lår:12.5},
  bichon:{kropp:[[-56,-6],[-62,-24],[-52,-42],[-34,-44],[-14,-42],[6,-46],[26,-53],[44,-51],[58,-42],[70,-34],[78,-16],[64,-1],[30,2],[-34,2]],mage:[[-50,-28],[-44,-42],[-14,-44],[8,-48],[28,-54],[46,-50],[60,-36],[34,-28],[4,-24],[-30,-20]],lys:'#fffaf0',hode:[82,-26],r:27,skulder:[38,-36],hofte:[-38,-24],fb:[17,21],bb:[25,22],a:10.5,b:9,lår:14.5},
  rottweiler:{kropp:[[-62,-6],[-68,-24],[-58,-40],[-38,-43],[-16,-41],[6,-48],[28,-56],[48,-54],[62,-43],[76,-34],[84,-16],[68,-1],[30,2],[-38,2]],mage:[[-56,-28],[-48,-42],[-16,-43],[6,-50],[30,-57],[50,-55],[62,-42],[34,-32],[4,-27],[-30,-22]],lys:'#a06c42',hode:[91,-21],r:22,skulder:[43,-37],hofte:[-44,-23],fb:[20,25],bb:[30,26],a:10.5,b:7,lår:15.5},
  dachs:{kropp:[[-74,-5],[-79,-16],[-70,-28],[-50,-30],[-24,-28],[4,-31],[32,-37],[54,-36],[68,-30],[80,-24],[88,-12],[74,-1],[34,1],[-46,1]],mage:[[-70,-18],[-62,-29],[-24,-30],[6,-33],[34,-39],[56,-37],[72,-27],[60,-19],[34,-20],[2,-16],[-40,-13]],lys:'#d59a66',hode:[91,-17],r:18,skulder:[50,-26],hofte:[-54,-16],fb:[12,16],bb:[18,17],a:7.4,b:5.6,lår:10}};
function lagRygg(D,k,q,slag){const s=STIL[slag],o=RYGG[slag],v=VINKEL[slag],F=v.F||s.F,B=slag==='beagle',Rt=slag==='rottweiler',X=slag==='dachs',fot=v.bein||s.bein,R=D.rygg={o},r=o.r,
    hår=(L,b,n,dir,len=2.3)=>{if(s.krøll){krøllpels(L,b,n*.55,2.7,.62);krøllpels(L,b,n*.12,3.2,.62,1)}else{pels(L,b,n,len,.34,dir);pels(L,b,n*.1,len*.7,.3,dir,{ut:1,a:.55})}},
    // Den siden som vender bort, er den samme delen med skygge over
    del=(n,w,h,ox,oy,f)=>{R[n]=sprite(w,h,k,ox,oy,f);R[n+'F']=sprite(w,h,k,ox,oy,g=>{g.drawImage(R[n],-ox,-oy,w,h);atop(g,()=>{g.fillStyle=s.krøll?'rgba(70,62,84,.26)':'rgba(30,22,34,.36)';g.fillRect(-200,-200,400,400)})})},
    ledd=(n,L,a,b,c,brun,myk)=>del(n,60,L+36,30,18,g=>{const Q=vol(g,l=>{l.fillStyle=rgb(c);l.fill(tube([[0,0,a],[0,L*.5,a*.45+b*.55],[0,L,b]]));atop(l,()=>{if(brun)blob(l,rect(-40,-40,80,40+L*brun[1]),brun[0],1,5)})},{r:5,d:s.krøll?.28:myk?.3:.4,l:.25});hår(Q,[-26,-18,26,L+14],6500*q,()=>pi*.5);påJord(Q,g);if(myk){g.globalCompositeOperation='destination-out';blob(g,el(0,-a*.75,a*1.7,a*1.25),'#000',1,a*.42)}});
  ledd('arm',o.fb[0],o.a,o.b*1.12,Rt||X?F:fot,0,1);ledd('under',o.fb[1],o.b*1.12,o.b,fot,Rt&&[F,.3]);
  ledd('lår',o.bb[0],o.lår,o.b*1.5,B?HV:F,B&&[BR,.55],1);ledd('legg',o.bb[1],o.b*1.5,o.b,fot,(B||Rt)&&[F,B?.12:.34]);
  // Poten henger slapt, og vi ser tredeputene
  const z=o.b/5.6;del('pote',44,44,22,12,g=>{const Q=vol(g,l=>{l.fillStyle=rgb(fot);l.fill(sm([[-5*z,-3],[5*z,-3],[6.6*z,6*z],[7.6*z,12*z],[4.4*z,18*z],[0,19.4*z],[-4.4*z,18*z],[-7.6*z,12*z],[-6.6*z,6*z]]));atop(l,()=>{for(const x of[-3.7,0,3.7])fold(l,[[x*z,19*z],[x*.8*z,13.6*z]],.8,'#3a2a2c',s.krøll?.3:.55,.4)})},{r:4,d:.36,l:.25});hår(Q,[-12,-8,12,24],2600*q,()=>pi*.5,1.8);påJord(Q,g);
    const p=B?'#6e4a48':'#332426';vol(g,l=>{l.fillStyle=p;l.fill(sm([[-3.6*z,8.6*z],[0,5.4*z],[3.6*z,8.6*z],[2.6*z,11*z],[0,10.2*z],[-2.6*z,11*z]]));for(const[x,y]of[[-5,12.6],[-1.8,15],[1.8,15],[5,12.6]])l.fill(el(x*z,y*z,1.35*z,1.8*z,x*.05))},{r:1,d:.3,l:.5})});
  // Kroppen: brystkassen er høyest, midjen synker inn, og huden er bar og rosa innerst ved lårene
  R.kropp=sprite(190,84,k,92,70,g=>{const K=vol(g,l=>{l.fillStyle=rgb(F);l.fill(sm(o.kropp));atop(l,()=>{const topp=o.kropp[6][1];
      if(B){blob(l,sm([[-56,-10],[-20,-13],[30,-15],[62,-12],[60,6],[-56,6]]),SV,1,4)}
      blob(l,sm(o.mage),o.lys,B?1:.85,B?3:5);if(Rt)for(const d of[0,13])blob(l,el(o.skulder[0]+4+d,topp+9+d*.45,5.4,4.4,.3),s.T,.95,2.4);if(X)blob(l,el(56,-32,12,6,.3),s.T,.7,4);
      const hx=o.hofte[0]+16,hy=o.kropp[4][1];blob(l,el(hx,hy+7,19,6.4,-.05),'#e3a791',s.krøll?.5:B?.6:Rt?.26:.36,4);for(const x of[-9,2,13,25])blob(l,el(hx+x,hy+6-x*.12,1.1,.9),'#b06a60',Rt?.5:.7,.5);
      // brystbein, ribber og hud som folder seg ved albuen og låret
      fold(l,[[4,topp+13],[26,topp+7],[46,topp+9]],3,'#5a3a34',s.krøll?.1:.2,3);for(const x of[2,11,20])fold(l,[[x,topp+15],[x-4,topp+25],[x-3,-10]],2.6,'#2a1a1c',s.krøll?.06:.13,2.4);fold(l,[[-14,hy+3],[-18,hy+14],[-14,-8]],5,'#1c1016',s.krøll?.12:.24,4.5);
      fold(l,[[o.hode[0]-r*1.1,topp+16],[o.hode[0]-r*1.3,-14],[o.hode[0]-r,-3]],5,'#1c1016',s.krøll?.16:.34,4);blob(l,rect(-95,-6,190,14),'#1a1018',.42,5);blob(l,el(28,topp+5,20,3.4,-.05),'#fff6e2',B||s.krøll?.4:.16,4)})},{r:11,d:s.krøll?.32:.46,l:.24});
    hår(K,[-84,-66,94,6],80000*q,(x,y)=>y<-24?(x<0?pi*.94:pi*1.02):pi*.88,2.6);påJord(K,g);
    // Halsbåndet går rundt halsen, like bak haken
    const X0=o.hode[0]-r*.98,Y0=o.hode[1];vol(g,l=>{l.fillStyle=v.bånd;l.fill(tube([[X0-3,Y0-r*.72,2.3],[X0-7,Y0-r*.1,2.8],[X0-3,-3,2.5]]))},{r:2,d:.5,l:.4,drop:1});if(B)vol(g,l=>{l.fillStyle='#d8b458';l.fill(el(X0-8,Y0+r*.1,3.4,3.8))},{r:2,d:.5,l:.7,drop:.8})});
  // Hodet sett forfra, rullet nesten rundt. Formene dreies, mens lyset og ørene følger verden
  const V=2.05,c=cos(V),S=sin(V),p=([x,y])=>[x*r*c-y*r*S,x*r*S+y*r*c],fm=l=>sm(l.map(p)),lin=l=>l.map(p),sp=l=>fm([...l,...l.slice().reverse().filter(e=>e[0]).map(e=>[-e[0],e[1]])]),ov=(x,y,a,b,e=0)=>{const m=p([x,y]);return el(m[0],m[1],a*r,b*r,V+e)},Z=r*2+22;
  for(const n of['','blunk','smil'])R['hode'+n]=sprite(Z*2,Z*2,k,Z,Z,g=>{
    const øre=(l,m)=>{const Q=vol(g,l2=>{l2.fillStyle=rgb(v.øre);l2.fill(sm(l.map(e=>[e[0]*r,e[1]*r])));atop(l2,()=>{const e=m.map(e=>[e[0]*r,e[1]*r]);fold(l2,e,r*.2,'#ffd9b0',.2,r*.14);if(!s.krøll)blob(l2,el(e[1][0],e[1][1]+r*.12,r*.2,r*.16),'#c98a7c',.28,2.4)})},{r:3.4,d:s.krøll?.26:.45,l:.28,drop:1.6});hår(Q,[-Z,-Z,Z,Z],15000*q,()=>pi*.42,2);påJord(Q,g)},e=v.øl;
    // Øret lengst borte ligger flatt utover bakken bak hodet
    øre(Rt?[[.62,-.55],[1.0,-.62],[1.34,-.2],[1.3,.2],[1.0,.18],[.74,-.05]]:[[.6,-.5],[.98,-.56],[1.3+e*.12,-.12],[1.42+e*.2,.44],[1.3+e*.16,.86],[1.02,.8],[.86,.3]],[[.9,-.4],[1.12,0],[1.16,.4]]);
    const skalle=s.krøll?[[0,-1],[.62,-.86],[.98,-.3],[1,.3],[.7,.84],[0,1.02]]:X?[[0,-.98],[.52,-.92],[.86,-.42],[.76,.16],[.46,.66],[.38,1.16],[0,1.34]]:[[0,-1],[.55,-.94],[.92,-.42],[.86,.2],[.55,.62],[.47,1.0],[0,1.16]],sn=X?1.14:1;
    const H=vol(g,l=>{l.fillStyle=rgb(F);l.fill(sp(skalle));atop(l,()=>{if(v.snute)blob(l,sp([[0,-.04],[.46,.12],[.56,.8*sn],[0,1.3*sn]]),v.snute,.96,2.4);if(B)blob(l,sp([[0,-1.1],[.1,-1.1],[.16,0],[0,0]]),HV,.95,1.6);if(Rt)for(const d of[-1,1])blob(l,ov(d*.36,-.42,.14,.09),s.T,.95,1);
        for(const d of[-1,1])blob(l,ov(d*.44,-.12,.28,.24),'#24140e',s.krøll?.18:.24,3);if(s.krøll)blob(l,ov(0,.5,.4,.3),'#c9b9a4',.35,4);blob(l,ov(0,1.02*sn,.4,.2),'#3a2220',s.krøll?.1:.2,3)})},{r:7,d:s.krøll?.3:.42,l:.3});
    hår(H,[-r*1.6,-r*1.6,r*1.6,r*1.6],24000*q,(x,y)=>{const a=atan2(y,x);return a+.5},1.9);påJord(H,g);
    // Snuten: smilet vender opp ned, så leppene faller litt fra hverandre
    const ny=s.krøll?.24:X?.62:.42,nr=(s.krøll?1:X?.9:1.2)/r;if(n==='smil'){g.fillStyle='#4e181c';g.fill(sp([[0,ny+.17],[.2,ny+.24],[.35,ny+.2],[.26,ny+.44],[0,ny+.56]]));
      // Tungen henger ut av munnviken, ned mot bakken
      const m=p([-.12,ny+.34]);vol(g,l=>{l.fillStyle='#dc7a84';l.fill(tube([[m[0]-1,m[1]-1,r*.13],[m[0]-r*.12,m[1]+r*.2,r*.15],[m[0]-r*.1,m[1]+r*.42,r*.12]]));atop(l,()=>fold(l,[[m[0]-r*.1,m[1]],[m[0]-r*.1,m[1]+r*.4]],.9,'#a84a58',.6,.4))},{r:2,d:.35,l:.35,drop:.8})}
    for(const d of[-1,1])fold(g,lin([[0,ny+3.6*nr],[d*.14,ny+.3],[d*.36,ny+(n==='smil'?.2:.16)]]),1,'#241210',.85,.4);
    vol(g,l=>{l.fillStyle=s.nese||'#1b1518';l.fill(sp([[0,ny-3.2*nr],[3.8*nr,ny-2.6*nr],[4.6*nr,ny],[2*nr,ny+3.4*nr],[0,ny+4*nr]]))},{r:1.4,d:.5,l:.6});for(const d of[-1,1]){g.fillStyle='rgba(0,0,0,.65)';g.fill(ov(d*2.1*nr,ny+.6*nr,1.1*nr,.8*nr))}{const m=p([0,ny]);g.fillStyle='rgba(255,255,255,.5)';g.fill(el(m[0]-1,m[1]-2.2*nr*r,1.6*nr*r,.6*nr*r,.3))}
    for(const d of[-1,1]){const x=d*(s.krøll?.34:.46),y=s.krøll?-.1:-.16,m=p([x,y]);if(n){g.strokeStyle=s.krøll?'#4a3a34':'#24110c';g.lineWidth=1.5;g.stroke(ln(lin([-1,-.7,-.35,0,.35,.7,1].map(e=>[x+e*.19,y-.09+e*e*.13]))))}else{blob(g,ov(x,y,4.4/r,3.8/r),'#20100c',.55,1);g.fillStyle='#2a160d';g.fill(ov(x,y,3.4/r,3.3/r));g.fillStyle='#0a0605';g.fill(ov(x,y,2.1/r,2.1/r));g.fillStyle='#fff';g.fill(el(m[0]-1.1,m[1]-1.3,1,1))}}
    // Det nærmeste øret faller fram mot oss og legger seg på bakken
    øre(Rt?[[-.28,.7],[.2,.62],[.5,.86],[.36,1.16],[.02,1.24],[-.26,1.02]]:[[-.24,.66],[.3,.6],[.56,.82],[.4+e*.12,1.12],[-.06,1.26],[-.42-e*.3,1.24],[-.6-e*.22,1.06],[-.4,.86]],[[.2,.78],[-.04,.98],[-.34,1.08]])})}
const RYGGEN=(D,P)=>{const o=D.rygg.o,t=P.rygg,s=sin(t*2.1),ut=P.ut??1,v=P.vink,kl0=P.klø||0,L=(A,l,a)=>[A[0]+cos(a)*l,A[1]+sin(a)*l];
  // Vinklene er målt fra mot høyre, og -pi/2 er rett opp. Bena folder seg ut når hunden har rullet over
  const fram=(e,dx,a1,a2,a3)=>{const S=[o.skulder[0]+dx,o.skulder[1]],K=L(S,o.fb[0]*ut,a1),H=L(K,o.fb[1]*ut,a2);return{e,ledd:[['arm',S,a1],['under',K,a2],['pote',H,a3]]}},bak=(e,dx,a1,a2,a3)=>{const S=[o.hofte[0]+dx,o.hofte[1]],K=L(S,o.bb[0]*ut,a1),H=L(K,o.bb[1]*ut,a2);return{e,ledd:[['lår',S,a1],['legg',K,a2],['pote',H,a3]]}};
  const kr=sin(t*8.5);return{fjern:[bak('F',9,-.95+s*.03,-2.2+s*.05,-1.2+s*.1),fram('F',9,-1.9-s*.03,-1.05+s*.05,.55+s*.12)],
    nær:[bak('',0,-.62-s*.03+kl0*kr*.05,-2.45-s*.05+kl0*kr*.34,-1.5-s*.1+kl0*kr*.5),v?fram('',0,-1.75,-1.35+kr*.3,-1.2+kr*.55):fram('',0,-2.2+s*.04,-1.2-s*.06,.75-s*.14)]}};
function tegnRygg(g,D,P){const k=P.rull,z=1-.24*sin(k*pi);if(k<.5){g.save();g.scale(1,z);tegnDyr(g,D,{ligg:P.rygg,øre:.1,u:'blunk'});g.restore();return}
  const R=D.rygg,o=R.o,t=P.rygg,pust=1+sin(t*1.7)*.02,B=RYGGEN(D,{...P,ut:.35+.65*kl(.5,1,k)}),bein=b=>{for(const[n,A,a]of b.ledd.slice().reverse())sett(g,R[n+b.e],A[0],A[1],a-pi/2)};
  g.save();g.scale(D.cm,D.cm*z);sett(g,D.ligghale,o.kropp[0][0]+8,0,max(-.5,sin(t*(P.vink||P.klø?12:6))*.16-.1));B.fjern.forEach(bein);g.save();g.scale(1,pust);R.kropp.sett(g,0,0);g.restore();B.nær.forEach(bein);
  sett(g,R['hode'+(P.klø?'smil':P.vink?'':'blunk')],o.hode[0],o.hode[1],sin(t*1.3)*.035+(P.vink?sin(t*4)*.05:0)+(P.klø?sin(t*5)*.03:0));g.restore()}
