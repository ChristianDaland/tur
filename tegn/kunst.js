// Turen til kunstmuseet: damen finner et av sine egne malerier på veggen. Det er bildet med fjellet og den røde hytten,
// det samme som i historien om regnværsbildet. Rommet og døra er de samme som i tegn/museum.js
UTFLUKT.kunst={navn:['På kunstmuseet','At the art museum'],når:['kaffe','jobb','bål','kveldskode'],krav:'jord'};
if(matchMedia('(prefers-reduced-motion: reduce)').matches)delete UTFLUKT.kunst;
const KUNSTORD=[{inn:'Så mange fine bilder!',selv:'Dette kunne jeg ha malt.',ikke:'Men du gjorde det ikke.',vent:'Vent litt …',mitt:'Det bildet er MITT!',sikker:'Ditt? Er du sikker?',leir:'Ja! Jeg malte det i leiren!',kunstner:'Er det du som er kunstneren?',ja:'Ja! Det er jeg!',alle:'Alle elsker det bildet!',oppned:'Men … det henger opp ned.',lurte:'Å! Vi lurte litt på det.',stolt:'Jeg er så stolt av deg!',beste:'Dette er den beste dagen!',smil:'Smil!',skilt:'KUNST'},
  {inn:'So many lovely pictures!',selv:'I could have painted this.',ikke:'But you didn’t.',vent:'Wait a minute …',mitt:'That picture is MINE!',sikker:'Yours? Are you sure?',leir:'Yes! I painted it at the camp!',kunstner:'Are you the artist?',ja:'Yes! That’s me!',alle:'Everybody loves that picture!',oppned:'But … it’s upside down.',lurte:'Oh! We did wonder about that.',stolt:'I’m so proud of you!',beste:'This is the best day ever!',smil:'Smile!',skilt:'ART'}];
const KBILDE=[880,-236,190];
// Holder kameraet oppe, og blitser når C.blits er satt
STILL.knips=t=>{const b=REISE?.stopp?.blits;return{vis:'side',h:[0,-90],l:-.03,n:[15,-150],f:[18,-146],fn:[-7,-9],ff:[9,-9],hn:'kamera',blits:b&&t-b<.16}};
const sirkelbilde=(g,b,h)=>{g.fillStyle='#1f2f55';g.fillRect(-b/2,-h/2,b,h);for(let i=0;i<15;i++){const x=rr(-b*.42,b*.42),y=rr(-h*.42,h*.42),r=rr(9,32);for(const[f,k]of[[['#f2c53d','#e8637a','#3aa39a','#f6efe0'][i%4],1],[['#d0392e','#f6efe0','#f2c53d','#2f5fa8'][i%4],.62],['#1f2f55',.3]]){g.fillStyle=f;g.fill(el(x,y,r*k,r*k))}}};
const hjerte=(q,x,y,z,f)=>{q.fillStyle=f;q.fill(new Path2D(`M${x} ${y+7*z}C${x-13*z} ${y-2*z} ${x-7*z} ${y-11*z} ${x} ${y-4*z}C${x+7*z} ${y-11*z} ${x+13*z} ${y-2*z} ${x} ${y+7*z}Z`))};

STOPP.kunst={vis:1040,bredde:1520,midt:610,inne:true,lykter:[],
  // Damen er kunstneren. Er ingen av dem en dame, er det den som liker å male
  roller(){const er=f=>[0,1].find(i=>f(AVT[i])),i=er(a=>a.kjønn==='dame')??er(a=>a.kjønn==='jente')??er(a=>a.liker==='male')??er(a=>a.også==='male')??1;return[A['p'+i],A['p'+(1-i)]]},
  vert:[{kjønn:'dame',alder:'syttiåra',form:'smal',hud:HUDER[0],øyne:ØYNE[1],frisyre:'bob',hår:HÅRF[8],briller:'runde',bygning:'slank',høyde:'høy',klær:'zip',jakke:TØYF[0],bukse:BUKSEF[1],sko:SKOF[1],plagg:'ingen',skjerf:'skjerf',skjerffarge:'#e2a63a'},{jakke:'#2a2a30',bukse:'#26262b',skjerf:'#e2a63a'}],
  mal(steg,g,N,C){
    steg(()=>museumsrom(g,N,['#c9b9b4','#eadfd8'],['#7d746e','#aaa098']));
    steg(()=>museumsdør(g,-110,KUNSTORD[NB()].skilt));
    steg(()=>{gullramme(g,120,-238,170,170,q=>moderne(q,170,170));plate(g,120,-116)});
    steg(()=>{gullramme(g,370,-236,170,120,q=>landskapsbilde(q,170,120));plate(g,370,-146)});
    steg(()=>{gullramme(g,1190,-236,130,170,q=>sirkelbilde(q,130,170));plate(g,1284,-160)});
    steg(()=>{// Lyset rundt det viktigste bildet, og benken lengst til høyre
      const[x,y]=KBILDE,r=g.createRadialGradient(x,y,60,x,y,230);r.addColorStop(0,'rgba(255,248,214,.95)');r.addColorStop(.6,'rgba(255,244,205,.4)');r.addColorStop(1,'rgba(255,244,205,0)');g.fillStyle=r;g.fillRect(x-240,y-215,480,416);plate(g,x+138,y+66,40);
      blob(g,el(1240,12,92,9),'#120a08',.5,6);vol(g,l=>{l.fillStyle='#3a3230';for(const X of[1168,1300])l.fillRect(X,-36,9,46);l.fillStyle='#8a2f2a';l.fill(rect(1150,-50,178,18,7))},{r:4,d:.4,l:.4})});
    steg(()=>{// Skulpturen på sokkelen, og snorene foran bildet
      C.ting.skulptur=sprite(130,230,min(2.6,N.k*1.2),65,214,q=>{vol(q,l=>{l.fillStyle='#f4efe6';l.fill(rect(-34,-72,68,72,2))},{r:4,d:.35,l:.4});vol(q,l=>{l.strokeStyle='#c98d44';l.lineWidth=17;l.stroke(ln([[0,-76],[-28,-112],[-8,-150],[24,-128],[6,-96],[-26,-140],[8,-190]]))},{r:6,d:.5,l:.7})});
      C.ting.stolpe=sprite(30,90,min(3,N.k*1.3),15,82,q=>vol(q,l=>{l.fillStyle='#c79a3e';l.fill(rect(-2.4,-70,4.8,68));l.fill(el(0,-72,5.4,5.4));l.fill(el(0,-1.6,12,3.6))},{r:2,d:.45,l:.7}))});
    steg(()=>{const b=KBILDE[2],k=min(3,N.k*1.2),bilde=lagMaleri();C.ting.bilde=sprite(b+60,b+60,k,b/2+30,b/2+30,q=>gullramme(q,0,0,b,b,p=>{p.imageSmoothingQuality='high';p.drawImage(bilde,-b/2,-b/2,b,b)}))})},
  start(C){const{a,b,d,v}=C.r;C.O=KUNSTORD[NB()];C.snu=C.blits=C.glad=0;Object.assign(a,{x:-70,y:70,dir:1});Object.assign(b,{x:-150,y:60,dir:1});Object.assign(d,{x:-130,y:104,dir:1});Object.assign(v,{x:1240,y:52,dir:-1,still:'se'})},
  steg(C,{a,b,d,v}){const T=C.O,gå=stoppgå,x=KBILDE[0],ny=(q,s,dir)=>{q.still=s;if(dir)q.dir=dir};return[
    {gjør:()=>{gå(a,[[236,68]],-1,'se')();gå(b,[[10,74]],1,'tenke')();gå(d,[[130,112]],1)()},si:[a,T.inn],vent:[a,b],se:'midt'},
    {si:[b,T.selv],sek:2.6,se:120},{gjør:()=>ny(a,'snakke'),si:[a,T.ikke],sek:2.6},
    {gjør:()=>{ny(a,'se');gå(a,[[330,84],[610,72]],1,'se',92)();gå(b,[[150,88],[420,86]],1,'se',84)();gå(d,[[480,114]],1)()},sek:1,vent:[a],se:'a'},
    // Hun stopper, ser en gang til, og kjenner det igjen
    {gjør:()=>ny(a,'tenke'),si:[a,T.vent],sek:2.4},{gjør:()=>gå(a,[[x-112,62]],1,'pekOpp',165)(),sek:.3,vent:[a],se:x},
    {gjør:()=>{C.glad=t},si:[a,T.mitt],sek:3},{gjør:()=>gå(b,[[x-262,84]],1,'se')(),sek:.3,vent:[b],se:x-90},{gjør:()=>ny(b,'pekOpp'),si:[b,T.sikker]},
    {gjør:()=>{ny(a,'jubel');ny(b,'se');C.glad=t},si:[a,T.leir],sek:2.8},
    {gjør:()=>gå(v,[[x+128,60]],-1,'se',120)(),sek:.6,vent:[v],se:x},{gjør:()=>{ny(a,'se',1);ny(v,'snakke')},si:[v,T.kunstner]},
    {gjør:()=>{ny(v,'se');ny(a,'jubel');C.glad=t},si:[a,T.ja],sek:2.2},{gjør:()=>{ny(v,'snakke');ny(a,'danse');C.glad=t;gå(d,[[x-20,112]],-1,'stå',230)()},si:[v,T.alle],sek:3},
    {gjør:()=>{ny(v,'se')},si:[d],sek:1.4},
    // Bare en liten ting til
    {gjør:()=>ny(a,'tenke',1),si:[a,T.oppned],sek:2.8},{gjør:()=>{ny(v,'pekOpp',-1);ny(a,'se')},si:[v,T.lurte],sek:2.4},{gjør:()=>{C.snu=t},sek:2.4},
    {gjør:()=>{ny(v,'se');ny(b,'snakke');ny(a,'se',-1)},si:[b,T.stolt],sek:2.4},{gjør:()=>{ny(a,'jubel');ny(b,'jubel');C.glad=t},si:[a,T.beste],sek:3},
    // Og så må det tas bilde
    {gjør:()=>{gå(a,[[x-86,58]],1,'modell')();gå(b,[[x-262,104]],1,'knips')();gå(d,[[x-40,112]],-1)();gå(v,[[x+150,56]],-1,'se')()},sek:.4,vent:[a,b],se:x-120},{si:[b,T.smil],sek:1.7},{gjør:()=>{C.blits=t;C.glad=t},sek:2.4}]},
  kø(q,C){const[x,y,b]=KBILDE,l=[[-4,()=>{const u=C.snu?kl(0,1.7,t-C.snu):0;q.translate(x,y);q.rotate(pi*(1-u)+sin(u*pi)*.06);C.ting.bilde.sett(q,0,0)}],
      [22,()=>{q.translate(560,22);C.ting.skulptur.sett(q,0,0);skygger.push([{x:560,y:22,dir:1},-46,-7,92,14])}],
      [14,()=>{const S=C.ting.stolpe,X=[x-120,x,x+120];q.strokeStyle='#8a2f2a';q.lineWidth=5;for(const i of[0,1])q.stroke(new Path2D(`M${X[i]} -52Q${X[i]+60} -22 ${X[i+1]} -52`));for(const p of X)S.sett(q,p,14)}]],u=t-C.glad;
    // Hjerter og gnister når hun er glad
    if(C.glad&&u<2.6)l.push([200,()=>{const a=C.r.a,z=fs(a.y)*a.sk;for(let i=0;i<14;i++){const f=u/2.4-hash(i,3)*.32;if(f<=0||f>=1)continue;const X=a.x+(hash(i,1)-.5)*190*(.4+f),Y=a.y-150*z-f*130-hash(i,2)*36;q.globalAlpha=sin(f*pi);hjerte(q,X+sin(f*7+i)*6,Y,.8+hash(i,4)*.9,['#e8637a','#d0392e','#f2a0b0','#f2c53d'][i%4])}}]);return l},
  over(C){const u=t-C.blits;if(C.blits&&u<.5){g.setTransform(1,0,0,1,0,0);g.globalAlpha=.75*(1-u/.5);g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height)}},
  ferdig:R=>STOPP.museum.ferdig(R)};
