// Sykkelturen til kiosken: en kjempestor is til hver, med guf og flødebolle. De bytter på hvem som søler is på klærne,
// og den som har skjegg, får flødeskum i skjegget. Isen er i cm, med null der hånden holder kjeksen
UTFLUKT.kiosk={navn:['Is på kiosken','Ice cream kiosk'],når:['kaffe','jobb','bål','kveldskode'],krav:'bobil'};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.kiosk;
// Det de sier på veien, i stedet for det de sier på en vanlig sykkeltur
Object.assign(SYKKELORD[0],{kiosk:{tur:'Skal vi sykle til kiosken?',ja:'Ja! Jeg vil ha kjempeis!',vinter:'Is om vinteren? Ja, takk!',ut:'Jeg kjenner smaken alt!',opp:'Puh … er isen verdt dette?',alltid:'Tenk på flødebollen!',morgen:'Is i morgen også?',rygg:'Bare den bringes til stolen.',gjerne:'Bare om du søler neste gang.'}});
Object.assign(SYKKELORD[1],{kiosk:{tur:'Shall we cycle to the kiosk?',ja:'Yes! I want a giant ice cream!',vinter:'Ice cream in winter? Yes!',ut:'I can taste it already!',opp:'Phew … is it worth it?',alltid:'Think of the chocolate puff!',morgen:'Ice cream tomorrow too?',rygg:'Only if it comes to my chair.',gjerne:'Only if you spill next time.'}});
const KIOSKORD=[{hei:'Hei! Hva skal det være?',to:'To kjempeis, takk!',guf:'Med guf på toppen?',ja:'Ja! Og flødebolle!',stor:'Den er større enn hodet mitt!',nei:'Å nei!',flekk:'Nå har klærne dine fått is.',senere:'Den var til senere.',takk:'Takk for hjelpen!',skjegg:'Du har flødeskum i skjegget!',julenisse:'Ho, ho, ho!',nese:'Du har guf på nesen!',skalsånn:'Det skal være sånn.',hjem:'Hjem igjen. Rolig nå!',skilt:'IS'},
  {hei:'Hi! What can I get you?',to:'Two giant ones, please!',guf:'Whipped meringue on top?',ja:'Yes! And a chocolate puff!',stor:'It’s bigger than my head!',nei:'Oh no!',flekk:'Your clothes got ice cream too.',senere:'I was saving that for later.',takk:'Thanks for the help!',skjegg:'There’s cream in your beard!',julenisse:'Ho, ho, ho!',nese:'You’ve got cream on your nose!',skalsånn:'That’s how you wear it.',hjem:'Home again. Easy now!',skilt:'ICE CREAM'}];

// ---- Isen ----
// nivå: 0 er hel, 1 uten flødebolle, 2 med litt guf, 3 bare kuler, 4 bare kjeks med litt i
const ISBILDE={},ISFARGE=['#f3b6c4','#fbf0d9','#7b4a34'],ISHØYDE=[66,56,46,32,16];
const guf=(g,x,y,z)=>{for(const[dx,dy,b,h,f]of[[0,0,13.5,6.6,'#fff4f3'],[-1,-6.5,10.6,5.8,'#ffe9ec'],[1.4,-12.4,7.4,5,'#fff6f4'],[.4,-17,3.8,3.8,'#ffeef0']])vol(g,l=>{l.fillStyle=f;l.fill(el(x+dx*z,y+dy*z,b*z,h*z,-.14));atop(l,()=>{fold(l,[[x-14*z,y+(dy+2)*z],[x,y+(dy+4.6)*z],[x+14*z,y+(dy+.6)*z]],1*z,'#d98a9c',.42,.8)})},{r:2.6*z,d:.26,l:.5})};
const kule=(g,x,y,r,f)=>vol(g,l=>{const p=[];for(let i=0;i<13;i++){const v=i/13*2*pi;p.push([x+cos(v)*r*(1+rr(-.05,.05)),y+sin(v)*r*.92*(1+(sin(v)>.5?rr(0,.16):rr(-.04,.04)))])}l.fillStyle=f;l.fill(sm(p));atop(l,()=>{for(let i=0;i<9;i++)fold(l,[[x-r,y+rr(-r,r)],[x,y+rr(-r,r)],[x+r,y+rr(-r,r)]],.7,rnd()<.5?'#ffffff':'#7a3a30',.3,.4)})},{r:r*.36,d:.32,l:.45});
const kjempeis=n=>ISBILDE[n]??=(()=>{const før=seed;seed=505;const c=sprite(64,130,min(6,s0*dpr*2.2),32,96,g=>{
  if(n<4){kule(g,-9,-25,13,ISFARGE[2]);kule(g,9,-25,13,ISFARGE[1]);kule(g,0,-36,13.4,ISFARGE[0]);if(n<3){guf(g,0,-49,n<2?1:.72);
    // Syltetøy som renner, og strøssel
    if(n<2){for(const[x,y,L1]of[[-8,-52,12],[2,-55,17],[9,-51,10]])vol(g,l=>{l.fillStyle='#c22d3f';l.fill(tube([[x*.6,y-4,2],[x,y,2.4],[x*1.1,y+L1*.5,1.7],[x*1.12,y+L1*.8,2.1]]))},{r:1,d:.35,l:.5});for(let i=0;i<26;i++){g.save();g.translate(rr(-11,11),rr(-60,-44));g.rotate(rr(0,3));g.fillStyle=['#3f8fd0','#f2c53d','#4fa65a','#e8622c'][i%4];g.fill(rect(-1.6,-.5,3.2,1,.5));g.restore()}}
    if(n<1)flødebolle(g,.4,-64,1.5)}}
  else vol(g,l=>{l.fillStyle=ISFARGE[0];l.fill(el(0,-16,12,4.6))},{r:2,d:.3,l:.4});
  // Stort kjeks med rutemønster
  vol(g,l=>{const p=poly([[-15,-19],[15,-19],[2.4,27],[-2.4,27]]);l.fillStyle='#d79f55';l.fill(p);atop(l,()=>{l.strokeStyle='rgba(120,66,24,.55)';l.lineWidth=.9;for(let i=-60;i<60;i+=6.4){l.stroke(poly([[i,-20],[i+26,28]],false));l.stroke(poly([[i,-20],[i-26,28]],false))}})},{r:3,d:.42,l:.35});
  vol(g,l=>{l.fillStyle='#c98d44';l.fill(rect(-16.5,-22,33,5.6,2.4))},{r:1.6,d:.4,l:.4})});seed=før;return c})();
for(const n of['p0','p1'])NYTING['is'+n]=()=>kjempeis(REISE?.stopp?.spist?.[n]||0);
// Spiser: isen bort til munnen og litt ut igjen. Jo mindre som er igjen, jo høyere må hånden
STILL.storis=(T,D)=>{const C=REISE?.stopp,n=D===PERS.p1?'p1':'p0',N=C?.spist?.[n]||0,u=(T+(n==='p1'?1.7:0))%3.1,q=C?.spiser?kl(0,.7,u)*(1-kl(1.7,2.4,u)):0,y=-152+ISHØYDE[N];
  return{vis:'side',h:[0,-90+sin(T*1.5)*.3],l:-.02+q*.05,n:[lerp(32,25,q),y+lerp(9,0,q)+sin(T*2)*.6],f:[lerp(30,23,q),y+lerp(17,9,q)],fn:[-6,-9],ff:[9,-9],hn:'is'+n,tv:lerp(.05,-.17,q),hr:q*.07,u:q>.55?'blunk':C?.oi?.[n]>T?'undring':'latter'}};
// Ser ned på det som havnet på klærne, med armene ut til siden
STILL.tilsølt=(T,D)=>({vis:'front',h:[0,-90+sin(T*1.5)*.3],l:0,n:[-34,-104+sin(T*2.2)*1.5],f:[33,-110],nf:1,ff_:1,fn:[-9.5,-9],ff:[9.5,-9],hf:'is'+(D===PERS.p1?'p1':'p0'),tv:.12,u:T%5>2.4?'ned':'undring'});
STILL.taimot=t=>({vis:'side',h:[0,-90],l:.06,n:[41,-108+sin(t*3)],f:[37,-101],fn:[-7,-9],ff:[10,-9],hr:-.05,u:'latter'});
STILL.serverer=t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-9,-121],f:[9,-121],nf:1,ff_:1,fn:[-9.5,-9],ff:[9.5,-9],u:'latter'});

// ---- Søl ----
// Flekken og skummet blir med hjem, og er borte en stund etter at de er kommet fram
const SØL={};
const sølPå=a=>{const S=SØL[a.n];if(!S||a.akt!=='reise'&&REISE)return null;if(S.til&&t>S.til||S.av!==PERS[a.n].A&&S.navn!==SET.med[a.i]){delete SØL[a.n];return null}return pyjamas(a)?null:S};
function sølNå(a,hva){const S=SØL[a.n]??={};S.av=PERS[a.n].A;S.navn=SET.med[a.i];S[hva]=t;S.til=0}
// Fra sluttReise: tiden begynner å gå når de er hjemme
const sølHjemme=()=>{for(const n in SØL)SØL[n].til||=t+100};
const flekk=()=>ISBILDE.flekk??=(()=>{const før=seed;seed=88;const c=sprite(34,44,min(6,s0*dpr*2.2),17,14,g=>{vol(g,l=>{l.fillStyle=ISFARGE[0];l.fill(sm([[-8,-3],[-5,-7.6],[1,-6.4],[6,-8],[8.6,-2],[6.6,3.4],[2,5],[-4,4.4],[-7.6,2]]));for(const[x,L1,b]of[[-5,13,1.5],[.6,20,1.9],[5.4,10,1.4]])l.fill(tube([[x,0,b*1.4],[x+.3,L1*.6,b*.8],[x+.3,L1,b*1.3]]));atop(l,()=>{l.fillStyle=ISFARGE[2];l.fill(sm([[1,-9],[10,-8],[9,2],[5,12],[4,2]]));l.fillStyle='#fff6f0';l.fill(el(-2.4,-1.6,3.6,2.8))})},{r:2,d:.32,l:.6});g.fillStyle=ISFARGE[0];for(const[x,y,r]of[[-11,-6,1.1],[11,5,1.2],[-9,8,.8],[9,-10,.8]])g.fill(el(x,y,r,r))});seed=før;return c})();
// På kroppen: g er i figurens mål, H er hoften, l hvor mye de lener seg, og v hvor de er vendt (0 er fra siden, og en kvart runde mot oss)
function flekkPå(g,S,H,l,v){if(S.flekk==null||v<-.25)return;const u=kl(0,.25,t-S.flekk),n=kl(.2,2.4,t-S.flekk),a=S.til?1-kl(S.til-8,S.til,t):1;if(u<=0||a<=0)return;g.save();g.globalAlpha*=a;g.translate(...H);g.rotate(l);g.translate(8*cos(v)+1.5*sin(v),-37);g.scale(u*(.66+.34*sin(v)),u*(.55+.45*n));flekk().sett(g,0,0);g.restore()}
const skum=()=>ISBILDE.skum??=(()=>{const før=seed;seed=91;const c=sprite(80,80,min(4,s0*dpr),40,40,g=>{for(const[x,y,r]of[[-13,-4,5],[12,-5,5.4],[-15,6,5.6],[14,7,5],[-9,15,6.4],[9,16,6],[0,20,7],[-3,27,4.6],[5,-9,3]])vol(g,l=>{l.fillStyle=(x+y)&1?'#fffaf6':'#ffeef0';l.fill(el(x,y,r,r*.86,-.3));l.fill(el(x+r*.3,y-r*.7,r*.5,r*.5))},{r:2.2,d:.24,l:.6})});seed=før;return c})();
// På hodet: skum i skjegget, eller guf på nesen. (0,0) er midt i hodet, og grad er hvor det er vendt
function skumPå(g,D,S,x,y,rot,grad,fx=1){if(S.skjegg==null&&S.nese==null||grad<-12)return;const a=S.til?1-kl(S.til-8,S.til,t):1,v=grad/GRAD;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(rot);g.scale(D.hs*fx,D.hs);
  if(S.skjegg!=null){const u=kl(0,1.2,t-S.skjegg);g.save();g.translate(23*cos(v)+1.5,31);g.scale(u*(.62+.38*sin(max(0,v))),u);skum().sett(g,0,0);g.restore()}
  if(S.nese!=null){const u=kl(0,.4,t-S.nese);kulePå(g,34*cos(v)+1.5*sin(v),13,u)}g.restore()}
const kulePå=(g,x,y,u)=>{(ISBILDE.klatt??=(()=>sprite(30,30,min(4,s0*dpr),15,15,q=>vol(q,l=>{l.fillStyle='#fff3f3';l.fill(el(0,0,8,6.4,-.2));l.fill(el(2,-5,4,4))},{r:2.4,d:.28,l:.6})))()).sett(g,x,y,u)};

// ---- Kiosken ----
const LUKE=[340,-232,170,128],KSYKKEL=[[-60,30],[40,18]];
STOPP.kiosk={vis:1000,bredde:1080,midt:380,egenVert:true,lykter:[[425,-200,.8],[60,-290,.5]],
  vert:[{kjønn:'dame',alder:'voksen',form:'rund',hud:HUDER[2],øyne:ØYNE[1],frisyre:'bob',hår:HÅRF[4],bygning:'vanlig',klær:'genser',jakke:'#3aa39a',bukse:BUKSEF[1],sko:SKOF[1],plagg:'ingen',skjerf:'ingen'},{jakke:'#3aa39a'}],
  mal(steg,g,N,C){const M=N.M,yb=N.yb,B=N.B,Å=ÅRSTID[L.år],v=!!Å.snø,strand=HAV(L.sted),syd=L.sted==='sydhav',{gr}=campnatur(steg,g,M,yb,0);
    // En vei av grus bort til luken, og plassen foran
    steg(()=>{const grus=sm([[M.x0-60,8],[150,-8],[700,-10],[M.x1+60,4],[M.x1+60,74],[760,104],[200,106],[M.x0-60,84]]);blob(g,grus,v?'#cdd6e0':strand?'#d6c39a':'#b3a88f',1,7);g.save();g.clip(grus);for(let i=0;i<1300;i++){g.fillStyle=rgb(v?['#ffffff','#b3bfcc'][i%2]:['#8a8070','#d8cfb8','#9c917c'][i%3],.42);g.fill(el(rr(M.x0,M.x1),rr(-14,106),rr(1,3.2),rr(.6,1.6)))}g.restore()});
    // Bordet med parasoll, langt til høyre
    steg(()=>{g.save();g.translate(760,14);blob(g,el(0,6,90,10),'#12180f',.5,6);vol(g,l=>{l.strokeStyle='#d9d4c8';l.lineWidth=6;l.stroke(poly([[0,4],[0,-250]],false));l.fillStyle='#c79a62';l.fill(rect(-62,-78,124,8,3));l.fillRect(-46,-72,6,76);l.fillRect(40,-72,6,76);l.fill(rect(-104,-44,40,6,2));l.fill(rect(64,-44,40,6,2));for(const x of[-98,-72,70,96])l.fillRect(x,-40,5,44)},{r:3,d:.4,l:.4});
      for(let i=0;i<6;i++)vol(g,l=>{const x=i=>lerp(-112,112,i/6);l.fillStyle=i%2?'#fff6ea':'#e8637a';l.fill(new Path2D(`M0 -284Q${x(i)*.7} -272 ${x(i)} -212Q${(x(i)+x(i+1))/2} -200 ${x(i+1)} -212Q${x(i+1)*.7} -272 0 -284Z`))},{r:3,d:.25,l:.3});g.restore()});
    // Selve kiosken: malt panel, tak, markise i striper og den store isen på taket
    steg(()=>{blob(g,poly([[212,2],[648,2],[690,26],[180,26]]),'#120e18',.55,9);vol(g,l=>{l.fillStyle='#f6e6c8';l.fill(rect(220,-262,420,268,4));atop(l,()=>{for(let x=220;x<642;x+=17)fold(l,[[x,-262],[x,8]],1.2,'#6b4a2a',.42,.5);l.fillStyle='#e8637a';l.fillRect(220,-46,420,60);for(let x=220;x<642;x+=17)fold(l,[[x,-46],[x,8]],1.2,'#5a1626',.4,.5);l.fillStyle='#fff6ea';l.fillRect(220,-50,420,6)})},{r:7,d:.34,l:.35});
      // Luken, mørk innenfor, med hyller
      const[x,y,b,H]=LUKE;g.fillStyle='#4a3830';g.fill(rect(x,y,b,H));const r=g.createLinearGradient(0,y,0,y+H);r.addColorStop(0,'rgba(255,214,150,.42)');r.addColorStop(1,'rgba(20,10,10,.2)');g.fillStyle=r;g.fillRect(x,y,b,H);
      for(const Y of[y+44,y+84]){g.fillStyle='#8a6444';g.fillRect(x,Y,b,4);for(let X=x+8;X<x+b-6;X+=15){const f=['#e8637a','#3aa39a','#f2c53d','#7b4a34','#fff0dc'][floor(rnd()*5)],q=rr(12,24);vol(g,l=>{l.fillStyle=f;l.fill(rect(X,Y-q,10,q,2))},{r:1.4,d:.4,l:.4})}}
      vol(g,l=>{l.strokeStyle='#fff6ea';l.lineWidth=8;l.stroke(rect(x-2,y-2,b+4,H+4,2))},{r:2,d:.35,l:.4})});
    steg(()=>{// Tavlen med isene, og en krittavle til høyre
      vol(g,l=>{l.fillStyle='#fff6ea';l.fill(rect(236,-206,84,140,5))},{r:2.4,d:.3,l:.3,drop:1.5});[[256,-160,3],[299,-160,2],[256,-92,1],[299,-92,0]].forEach(([x,y,n])=>kjempeis(n).sett(g,x,y,.52));
      vol(g,l=>{l.fillStyle='#8a6444';l.fill(rect(536,-206,88,140,4));l.fillStyle='#2c3a36';l.fill(rect(542,-200,76,128,2))},{r:2.4,d:.35,l:.3,drop:1.5});g.fillStyle=g.strokeStyle='rgba(255,255,255,.85)';g.font='700 17px system-ui,sans-serif';g.textAlign='center';NB()?0:0;(NB()?['SOFT','SCOOPS','CONES','GIANT!']:['SOFTIS','KULER','KRONE','KJEMPE!']).forEach((s,i)=>{g.fillStyle=i===3?'#ffd23c':'rgba(255,255,255,.85)';g.fillText(s,580,-176+i*28,70)});
      // Taket og markisen
      vol(g,l=>{l.fillStyle=v?'#eef3f9':'#3aa39a';l.fill(poly([[196,-262],[226,-316],[634,-316],[664,-262]]));atop(l,()=>{for(let x=190;x<680;x+=22)fold(l,[[x+(430-x)*.08,-316],[x,-260]],1.4,'#0c3a36',v?.1:.4,.6)})},{r:5,d:.35,l:.4});
      for(let i=0;i<11;i++)vol(g,l=>{const a=314+i*20.2,c1=a+20.2,ut=x=>425+(x-425)*1.12;l.fillStyle=i%2?'#fff6ea':'#e8637a';l.fill(new Path2D(`M${a} -262L${c1} -262L${ut(c1)} -222Q${(ut(a)+ut(c1))/2} -208 ${ut(a)} -222Z`))},{r:2.4,d:.26,l:.35,drop:i?0:1})});
    steg(()=>{const s=KIOSKORD[NB()].skilt,b=NB()?190:120;vol(g,l=>{l.fillStyle='#fff6ea';l.fill(rect(300-b/2,-372,b,62,12));l.fillStyle='#e8637a';l.fill(rect(306-b/2,-366,b-12,50,8))},{r:3,d:.35,l:.4,drop:1.6});g.fillStyle='#fff6ea';g.font=`800 ${NB()?29:46}px system-ui,sans-serif`;g.textAlign='center';g.fillText(s,300,NB()?-331:-325);
      kjempeis(0).sett(g,520,-352,1.72);for(const x of[212,648]){vol(g,l=>{l.fillStyle='#b5673a';l.fill(poly([[x-17,-22],[x+17,-22],[x+12,8],[x-12,8]]))},{r:3,d:.4,l:.4});for(let i=0;i<34;i++){g.fillStyle=v?'#4b6b4a':['#4f8a45','#6aa552'][i%2];g.fill(el(x+rr(-19,19),-26-rr(0,22),5,3,rr(0,3)))}for(let i=0;i<13;i++){g.fillStyle=v?'#f4f8fd':['#e8637a','#f2c53d','#ffffff'][i%3];g.fill(el(x+rr(-19,19),-28-rr(0,24),3.6,3.4))}}
      // Lykten der syklene står
      vol(g,l=>{l.fillStyle='#4a5054';l.fill(rect(57,-262,6,272,2));l.fill(rect(50,-286,20,26,5));l.fillStyle='#fff3cf';l.fill(rect(54,-282,12,18,3))},{r:2,d:.4,l:.4})});
    // Disken foran luken tegnes sammen med folkene, for selgeren står bak den
    steg(()=>{C.ting.disk=sprite(210,40,min(3,N.k*1.3),20,14,g=>{vol(g,l=>{l.fillStyle='#fff6ea';l.fill(rect(-12,-8,194,14,4))},{r:3,d:.4,l:.5,drop:1.4})});C.ting.is=[0,1].map(()=>kjempeis(0));flekk();skum()})},
  start(C){const{a,b,d,v}=C.r,R=REISE,m=alle().filter(q=>q.sk&&PERS[q.n].A.skjegg!=='ingen');C.O=KIOSKORD[NB()];C.spist={};C.fri={};C.oi={};
    // Den som ikke sølte forrige gang, søler nå. Skjegget får sitt uansett
    const sist=les('tur-soler',-1),i=sist===0?1:sist===1?0:floor(Math.random()*2);C.s=A['p'+i];C.o=A['p'+(1-i)];C.skjegg=m.includes(C.o)?C.o:m[0]||null;
    for(const n of['p0','p1'])delete SØL[n];Object.assign(a,{x:120,y:44,dir:1});Object.assign(b,{x:20,y:66,dir:1});Object.assign(d,{x:-10,y:92,dir:1});Object.assign(v,{x:425,y:-10,dir:1,still:'stå'});
    for(const b1 of R.sykler){b1.på=b1.v=b1.opp1=b1.kurv=0;b1.inn=b1.ut=0;b1.av.sykkel=null}},
  steg(C,{a,b,d,v}){const T=C.O,gå=stoppgå,{s,o}=C,m=C.skjegg,annen=m===a?b:a,liker=(q,s)=>{q.still=s},gi=q=>()=>{C.gir={n:q.n,fra:t};liker(q,'taimot');liker(v,'serverer')},fikk=q=>()=>{C.fri[q.n]=1;C.gir=null;liker(q,'storis')};return[
    {gjør:()=>{gå(a,[[250,40],[318,34]],1,'se')();gå(b,[[230,92],[480,88],[562,48],[540,34]],-1,'se',124)();gå(d,[[180,104],[436,100]],-1)()},sek:1.2,vent:[a],se:'midt'},
    {gjør:()=>liker(v,'serverer'),si:[v,T.hei],se:425},{gjør:()=>liker(a,'snakke'),si:[a,T.to],vent:[b]},
    {gjør:()=>liker(a,'se'),si:[v,T.guf]},{gjør:()=>liker(b,'jubelNei'),si:[b,T.ja],sek:2.2},
    {gjør:()=>{liker(b,'se');liker(v,'grave0')},sek:1.4},
    {gjør:gi(a),sek:1.1},{gjør:fikk(a),sek:.5},{gjør:gi(b),sek:1.1},{gjør:fikk(b),sek:.5},
    {gjør:()=>{liker(v,'stå');C.oi[a.n]=t+3},si:[a,T.stor],sek:2.6},
    {gjør:()=>{C.spiser=true},sek:2.6},{gjør:()=>{C.spist.p0=C.spist.p1=1;if(m)sølNå(m,'skjegg');else sølNå(o,'nese')},sek:3},
    {gjør:()=>{C.spist[o.n]=2;C.fall={a:s,fra:t};C.oi[s.n]=t+4},sek:.7,se:425},
    {gjør:()=>{lagre('tur-soler',s.i);liker(s,'tilsølt')},si:[s,T.nei],sek:1.8},{si:[o,T.flekk],sek:2.4},{gjør:()=>gå(d,[[s.x+(s.dir>0?96:-78),s.y+30]],s.dir>0?-1:1,'snuse',230)(),si:[s,T.senere],sek:2.2,vent:[d]},
    {gjør:()=>{C.slikk=t;d.gjør='plukke'},sek:2.6},{gjør:()=>{d.gjør='sitte'},si:[d],sek:1.4},{si:[s,T.takk],sek:1.8},
    ...(m?[{gjør:()=>{liker(s,'storis');C.spist[o.n]=3},si:[annen,T.skjegg],sek:2.6},{si:[m,T.julenisse],sek:2.4}]:[{gjør:()=>{liker(s,'storis');C.spist[o.n]=3},si:[s,T.nese],sek:2.4},{si:[o,T.skalsånn],sek:2.2}]),
    {gjør:()=>{C.spist.p0=C.spist.p1=4},sek:2.6},{gjør:()=>{C.fri={};C.spiser=false;liker(a,'snakke');liker(b,'se')},si:[a,T.hjem],sek:2.2},
    {gjør:()=>{gå(a,[[250,44],[60,44]],-1)();gå(b,[[480,90],[200,92],[40,60]],-1,'stå',130)();gå(d,[[200,104],[20,96]],-1)()},sek:1.9}]},
  liv(C){const F=C.fall;if(F&&!F.traff&&t-F.fra>.42){F.traff=1;C.spist[F.a.n]=3;sølNå(F.a,'flekk')}},
  kø(q,C,E){const{a,b,v}=C.r,D1=C.ting.disk,F=C.fall,l=[
      // Selgeren står inne i luken
      [-2,()=>{q.save();q.beginPath();q.rect(...LUKE);q.clip();person(q,v,E);skygger.length&&skygger.at(-1)[0]===v&&skygger.pop();q.restore();D1?.sett(q,340,-100);if(C.gir){const p=A[C.gir.n],e=kl(.1,1,t-C.gir.fra),z=fs(p.y),[X,Y]=[p.x+45*z*p.sk*p.dir,p.y-108*z*p.sk];kjempeis(0).sett(q,lerp(425,X,e),lerp(-128,Y,e)-sin(e*pi)*12,lerp(1.05,z,e))}}]];
    for(const[i,b1]of REISE.sykler.entries())l.push([KSYKKEL[i][1],()=>{const[x,y]=KSYKKEL[i],z=fs(y)*b1.av.sk;q.translate(x,y);q.scale(z,z);tegnSykkel(q,b1);skygger.push([{x,y,dir:1},-78,-7,152,14])}]);
    // Kulene som faller: ned på brystet, og videre ned på bakken
    if(F){const p=F.a,z=fs(p.y),u=t-F.fra,bx=p.x+p.dir*34*z,by=p.y+20,sl=C.slikk?1-kl(.4,2.4,t-C.slikk):1;if(u>=1.05&&sl>0)l.push([by-1,()=>{const e=kl(1.05,1.35,u)*sl;q.translate(bx,by);q.scale(e,e);blob(q,el(0,2,30,6),'#3a2a20',.3,3);q.fillStyle=ISFARGE[2];q.fill(sm([[-24,1],[-10,-4],[8,-4],[25,0],[14,5],[-12,6]]));q.fillStyle=ISFARGE[0];q.fill(sm([[-18,0],[-4,-9],[12,-6],[17,1],[2,4]]));guf(q,-2,-5,.62)}]);
      if(u<1.1)l.push([p.y+.5,()=>{const h0=p.y-(152+14)*z*p.sk,br=p.y-124*z*p.sk,e=u<.42?(u/.42)**2:1,f=kl(.42,1.1,u)**1.6,x=lerp(p.x+p.dir*29*z,p.x+p.dir*17*z,min(1,u/.42)),X=lerp(x,bx,f),Y=u<.42?lerp(h0,br,e):lerp(br,by-6,f);q.translate(X,Y);q.rotate(p.dir*u*1.6);q.scale(z,z);kule(q,0,4,12,ISFARGE[0]);guf(q,0,-7,.9)}])}
    return l},
  over(C,E){g.globalCompositeOperation='lighter';if(E.lampe>.03){glød('varm',425,-170,190,E.lampe*.55);glød('gul',60,-273,26,E.lampe*.9);glød('varm',60,-273,150,E.lampe*.4);glød('ild',300,-341,120,E.lampe*.3)}},
  ferdig(R){sykkelInn(R)}};
STILL.grave0=t=>({vis:'bak',h:[0,-90],l:sin(t*9)*.03,n:[-17,-112+sin(t*9)*5],f:[17,-112+cos(t*9)*5],fn:[-9.5,-9],ff:[9.5,-9]});
// Skiltet langs veien: 500 meter til is
function isskilt(g,Sk){g.fillStyle=Sk('#f4f4f0');g.beginPath();g.roundRect(0,-300,210,104,12);g.fill();g.fillStyle=Sk('#e8637a');g.beginPath();g.roundRect(4,-296,202,96,9);g.fill();kjempeis(0).sett(g,46,-232,.82);g.fillStyle=Sk('#fff6ea');g.textAlign='left';g.font='800 40px system-ui,sans-serif';g.fillText('500 m',84,-233)}
