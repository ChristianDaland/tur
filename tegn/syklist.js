// Uhellskastet: frisbeen treffer en syklist i hjelmen. Hun kaster den tilbake, og den seiler hele veien rundt og rett i kurven.
// Syklisten er ikke bundet til historien, så hun sykler alltid ut av bildet selv, også når historien stoppes
let TRUFFET=null;const SYKF=330,SYKZ=1.62,FLYTID=.85,RETUR=2.3;A.syklist={n:'syklist',x:0,y:170,sk:1.06,dir:-1,still:'stå'};
const SYKORD=[['KLONK!','BONK!'],['Det gikk bra. Ta imot!','I am fine. Catch!']],syksi=(i,sek)=>si2('syklist',SYKORD[i][NB()],sek);
const sykpkt=(x,y)=>[TRUFFET.x-x*SYKZ,KBH.bane+y*SYKZ];
// Hånden følger historien: på styret, opp for å ta imot, bakover, og fram i kastet
function sykhånd(){const S=TRUFFET,k=S.klonk==null?-1:t-S.klonk,v=S.kast==null?-1:t-S.kast,l=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)],STYRE=[26,-112],OPP=[21,-179],HOLD=[20,-138],BAK=[-46,-128],FRAM=[33,-152];
  if(v>=0)return v<.38?l(HOLD,BAK,kl(0,.34,v)):v<.55?l(BAK,FRAM,kl(.38,.5,v)):l(FRAM,STYRE,kl(.9,1.5,v));
  if(k>=0)return k<1.25?l(STYRE,OPP,kl(.25,.75,k)):l(OPP,HOLD,kl(1.25,1.7,k));return STYRE}
// Hvor disken er: fra hånden hans til hjelmen, rett opp, ned i hånden hennes, og så den store runden til kurven
const RUNDE=()=>[S0?.slipp||[500,-70],[345,-215],[212,-300],[330,-385],[560,-372],[720,-250],[KURV[0],KURV[1]+1-88*fs(KURV[1])]];let S0=null;
function kurve(P,u){const n=P.length-1,i=min(n-1,floor(u*n)),f=u*n-i,p=j=>P[max(0,min(n,j))],[a,b,c,d]=[p(i-1),p(i),p(i+1),p(i+2)];return[0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*f+(2*a[q]-5*b[q]+4*c[q]-d[q])*f*f+(3*b[q]-a[q]-3*c[q]+d[q])*f*f*f))}
function diskNå(){const S=TRUFFET,H=HI(),k=sid('klonk'),v=sid('tilbake'),u=sid('kast');if(H?.n!=='uhellskastet'||u<0)return S?.har?{p:[...sykpkt(...sykhånd())],s:1.7,r:0}:null;
  if(v>=.5){const q=min(1,(v-.5)/RETUR),e=q*(1.12-.12*q);S0??={};return{p:kurve(RUNDE(),min(1,e)),s:lerp(1.7,1.5,q),r:q<1?sin(q*9)*.28:.1,inne:q>=1}}
  if(!S)return null;const hj=sykpkt(6,-190);
  if(k<0){const q=min(1,u/FLYTID),a=H.fra1;return{p:[lerp(a[0],H.til1[0],q),lerp(a[1],H.til1[1],q)-sin(q*pi)*58],s:lerp(1.5,1.7,q),r:sin(q*6)*.2}}
  if(k<.85){const q=k/.85,h1=sykpkt(21,-182);return{p:[lerp(H.til1[0],h1[0],q),lerp(H.til1[1],h1[1],q)-sin(q*pi)*120],s:1.7,r:q*9}}
  const[x,y]=sykpkt(...sykhånd());return{p:[x-5,y-3],s:1.7,r:-.2}}
const diskbilde=(q,d)=>{q.save();q.translate(...d.p);q.rotate(d.r);REDSKAP.disk.sett(q,0,0,d.s);q.restore()};
function tegnTruffet(q){const S=TRUFFET,d=diskNå(),a1=HI()?.n==='uhellskastet'?tone01():1,vis=()=>{if(d&&!d.inne){q.save();q.globalAlpha=S?.har?1:a1;diskbilde(q,d);q.restore()}};
  if(S){TING.truffet??=Object.assign(lagSyklist(TING.sykler[0].k,{jakke:'#d9a93c',bukse:'#5a4a66',sko:'#efe9dc',hud:'#f0c6a6',hår:'#8a4f2c',langt:1,hjelm:'#b8433a',ramme:'#3d7f86',kurv:1,fri:1}));
    const k=S.klonk==null?9:t-S.klonk,B=KBH.bane;skygger.push([{x:S.x,y:B,dir:-1},-80,-9,160,18]);q.save();q.translate(S.x,B);q.rotate(k<.7?sin(k*16)*.03*(1-k/.7):0);q.translate(-S.x,-B);tegnSyklist(q,TING.truffet,S.x,B,SYKZ,-1,hex,null,(1100-S.x)/SYKZ/33,S.fot);
    // Armen som kan løftes
    const o=TING.truffet.o,H=sykhånd(),[e,m]=ledd([-15,-146],H,27,26,H[0]<-15?-1:1);q.translate(S.x,B);q.scale(-SYKZ,SYKZ);q.lineCap=q.lineJoin='round';q.fillStyle=o.hud;q.fill(el(m[0],m[1],4.8,4.2));
    q.fillStyle=rgb(tone(o.jakke,.72));q.fill(tube([[-15,-145.4,7.6],[...e,6.6],[...m,5]]));q.fillStyle=rgb(tone(o.jakke,1.07));q.fill(tube([[-15.6,-146.4,6.6],[e[0]-.6,e[1]-.8,5.6],[m[0]-.4,m[1]-.6,4]]));q.restore();vis();
    // Stjerner rundt hjelmen rett etter smellet
    if(k<1.5){const[x,y]=sykpkt(-7,-196);q.save();q.globalAlpha=1-kl(1,1.5,k);for(let i=0;i<5;i++){const a=k*5+i*1.257,X=x+cos(a)*40,Y=y+sin(a)*12-6;q.fillStyle=i%2?'#fff3b8':'#ffd23e';q.beginPath();for(let j=0;j<10;j++){const r=j%2?2.8:6.6,b=j*pi/5-pi/2+k*2;q.lineTo(X+cos(b)*r,Y+sin(b)*r)}q.closePath();q.fill()}q.restore()}
  }else vis()}
// Disken som ligger i kurven til historien er over
function kurvkø(){const d=HI()?.n==='uhellskastet'&&HI().m?diskNå():null;return d?.inne?[[KURV[1]+.5,()=>{ag.save();ag.globalAlpha=tone01();diskbilde(ag,d);ag.restore()}]]:[]}
function syklistliv(dt){const S=TRUFFET;if(!S)return;const med=HIST?.n==='uhellskastet';if(L.sted!=='kobenhavn'&&!med||REISE){TRUFFET=null;return}
  const k=S.klonk==null?-1:t-S.klonk;if(!med)S.drar=true;
  if(S.drar){S.fot+=(0-S.fot)*min(1,dt*6);S.v=min(SYKF,S.v+300*dt)}else if(k>=0){S.v=max(0,S.v-680*dt);S.fot+=((S.v<120?1:0)-S.fot)*min(1,dt*8)}
  S.x-=S.v*dt;A.syklist.x=S.x-10;A.syklist.y=KBH.bane;if(S.x<-640)TRUFFET=null}
Object.assign(HENDER,{s_sykler(){HIST.m??={};TRUFFET={x:1069,v:SYKF,fot:0};S0=null},
  s_kast(){const a=HIST.r.a,f=fs(a.y)*a.sk;HIST.m.kast=t;HIST.fra1=[a.x+a.dir*48*f,a.y-124*f];TRUFFET.x-=SYKF*FLYTID;HIST.til1=sykpkt(9,-190);TRUFFET.x+=SYKF*FLYTID},
  s_klonk(){HIST.m.klonk=TRUFFET.klonk=t;HIST.til1=sykpkt(9,-190);TRUFFET.har=true;syksi(0,1)},s_si(){syksi(1,2.2)},
  s_tilbake(){HIST.m.tilbake=TRUFFET.kast=t;S0={slipp:null}},s_kurv(){kurvRist=t+1.2},
  s_drar(){TRUFFET.drar=true;si2('syklist',KBH.ord[NB()],1.3)}});
STILL.fange=t=>stå2(t,{l:-.06,hr:-.34,n:[16,-172+sin(t*9)*3],f:[2,-174+sin(t*9+1)*3],u:'undring'});
