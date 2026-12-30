// Steder de stopper på en utflukt: kiosken og museet. Her er det som er felles: bakgrunnen, kameraet, lyset og stegene.
// STOPP[navn] har: vis (hvor bredt vi ser), bredde og midt (hvor stort stedet er), inne, vert (den som jobber der), mal (bakgrunnen, bit for bit),
// kø (ting som tegnes sammen med folkene, sortert etter dybde), over (lys og annet utenpå), steg, start og ferdig
const STOPP={},stoppInne=()=>REISE?.fase==='stopp'&&!!STOPP[REISE.stopp.n].inne;
// Den som jobber der: en tredje figur som lages når turen begynner
A.vert={n:'vert',i:0,x:0,y:0,dir:1,sk:1,borte:true,vei:[]};
function lagVert(o,farger){const før=seed,T=Object.assign(tolk(rens(o),false,''),farger);seed=71;PERS.vert=lagPerson(T,min(3.4,max(1.6,s0*dpr*1.3)));seed=før;for(const l of[blend,SIST,VEND,HODE])delete l.vert;
  Object.assign(A.vert,{sk:PERS.vert.skala,borte:true,vei:[],går:false,still:'stå',svar:0,har:null,nede:null,fr:null,akt:'reise',v:0,reis:0,vink:null})}
function ryddStopp(){A.vert.borte=true;A.vert.vei=[];delete PERS.vert;A.dyr.z=0;A.dyr.bærer=null}

const stoppmål=S=>{const z=max(min(w/S.vis,h/620),min(w/540,h/900)),W=w/z,B=max(W,S.bredde),l=S.midt-B/2;return{z,W,by:h*.72,x0:l,x1:l+B}};
function lagStopp(n,a,b){const C=REISE.stopp={n,r:{a,b,d:A.dyr,v:A.vert},i:-1,u:0,ting:{}};C.kø=[()=>lagVert(...STOPP[n].vert),...stoppkø(C)];VEI.kø.push(...C.kø)}
function stoppkø(C){const S=STOPP[C.n],M=stoppmål(S),k=min(M.z*dpr,1.9),yt=-M.by/M.z,yb=(h-M.by)/M.z,B=M.x1-M.x0,H=yb-yt,rom=mk(B*k,H*k),g=rom.getContext('2d');g.setTransform(k,0,0,k,-M.x0*k,-yt*k);g.lineCap=g.lineJoin='round';
  const N={key:[w,h,dpr].join(),k,M,yt,yb,B,H,rom,lyst:mk(rom.width,rom.height),nr:''},kø=[];let s1=400;const steg=f=>kø.push(()=>{seed=++s1;f()});S.mal(steg,g,N,C);steg(()=>{if(C.neste===N){C.neste=null;C.N=N}});C.neste=N;return kø}

function startStopp(){const R=REISE,C=R.stopp,S=STOPP[C.n];fase('stopp');sier=[];R.slør=1;while(VEI.kø.length)VEI.kø.shift()();for(const q of[...alle(),A.vert])Object.assign(q,{vei:[],akt:'reise',svar:0,fart:0,løper:false,går:false,snur:false,nede:null,borte:false,z:0,zm:0});
  for(const n of['p0','p1','dyr','vert']){delete VEND[n];delete blend[n];HODE[n]=null}Object.assign(C,{i:0,u:0,kam:null,ut:0,se:'midt'});S.start(C);C.steg=S.steg(C,C.r);stoppbegynn()}
// Hvert steg: når det begynner (gjør), hvor lenge det minst varer (sek), hvem det venter på (vent), hvem som snakker (si), og hvem vi ser på (se)
function stoppbegynn(){const C=REISE.stopp,S=C.steg[C.i];S.gjør?.();C.se=S.se??C.se;C.tid=S.sek||0;if(S.si){const[q,T]=S.si,s=T??O.sier[HUND.katt?'katt':'hund'][0];if(T)C.tid=max(C.tid,1.4+s.length*.055);else q.svar=t+1.3;sier=[{a:q.n,tekst:s,til:t+max(1.6,C.tid)}]}}
const stoppgå=(q,vei,dir,still='stå',fart=0)=>()=>{q.borte=false;q.vei=vei.map(p=>[...p]);q.sluttdir=dir;if(q.sk)q.still=still;else{q.gjør=still==='stå'?'sitte':still;q.løper=fart>200}q.fart=fart};
function stoppliv(dt){const R=REISE,C=R.stopp,S=STOPP[C.n];R.slør=C.ut?kl(0,.8,t-C.ut):1-kl(0,.8,R.u);
  for(const q of[...alle(),A.vert]){flytt(q,dt,q.fart||(q===A.dyr?130:104));if(q===A.dyr){if(!q.vei.length)q.løper=false;q.z+=((q.zm||0)-q.z)*min(1,dt*7)}}
  S.liv?.(C,dt);C.u+=dt;if(C.ut){if(t-C.ut>.9){for(const n of['p0','p1','dyr'])delete VEND[n];sier=[];ryddStopp();S.ferdig(R)}return}
  const G=C.steg[C.i];if(C.u>=C.tid&&!(G.vent||[]).some(q=>q.vei.length)){if(++C.i>=C.steg.length){C.i--;C.ut=t;return}C.u=0;stoppbegynn()}}

function tegnStopp(E,dt){const C=REISE.stopp,S=STOPP[C.n],nøkkel=[w,h,dpr].join();if(!C.N||C.N.key!==nøkkel){if(!C.neste||C.neste.key!==nøkkel)C.kø=stoppkø(C);for(const f of C.kø)f();C.kø=[]}
  if(S.inne)E={...E,amb:[255,250,240],dag:0,lampe:0,gl:0};const N=C.N,M=N.M,z=M.z,k=z*dpr,{a,b,v}=C.r;
  // Kameraet følger den som gjør noe, når ikke alt får plass
  const F=C.se==='midt'?(a.x+b.x)/2:typeof C.se==='number'?C.se:C.r[C.se].x,mål=max(M.x0+M.W/2,min(M.x1-M.W/2,F));C.kam=C.kam==null?mål:C.kam+(mål-C.kam)*min(1,dt*1.8);const ox=(w/2-C.kam*z)*dpr,oy=M.by*dpr,verden=q=>{q.setTransform(k,0,0,k,ox,oy);q.lineCap=q.lineJoin='round'};
  const nr=[...E.amb,...E.bunn].map(v=>Math.round(v/4)).join()+floor(E.lampe*20);if(N.nr!==nr){N.nr=nr;const q=N.lyst.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(N.rom,0,0);campLys(q,N.rom,E,M.x0,N.yt,N.k,N.rom.width,N.rom.height,S.lykter)}
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;if(!S.inne)himmel(g,w,h,E,M.by-125*z);verden(g);g.drawImage(N.lyst,M.x0,N.yt,N.B,N.H);
  if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}const q=ag;q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,akt.width,akt.height);verden(q);
  const kø=[[a.y,()=>person(q,a,E)],[b.y+.1,()=>person(q,b,E)],[A.dyr.y+.2,()=>dyret(q)],...S.kø(q,C,E)];if(!S.egenVert)kø.push([v.y+.15,()=>person(q,v,E)]);kø.sort((p,r)=>p[0]-r[0]);for(const[,f]of kø){q.save();f();q.restore()}
  for(const[s,...r]of skygger.splice(0)){const f=fs(s.y);g.save();g.translate(s.x,s.y);g.scale(f*s.dir,f);g.globalAlpha=.6;g.drawImage(GLØD.mørk,...r);g.restore()}
  {const r=tg;r.setTransform(1,0,0,1,0,0);r.globalCompositeOperation='copy';r.drawImage(akt,0,0);campLys(r,akt,E,-ox/k,-oy/k,k,tmp.width,tmp.height,S.lykter)}
  g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0);if(!S.inne)kantlys(akt,0,0,k,E,false);verden(g);S.over?.(C,E);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  g.setTransform(dpr,0,0,dpr,0,0);sier=sier.filter(s=>s.til>t);g.font='600 16px system-ui,sans-serif';g.textAlign='center';for(const s of sier){const p=A[s.a];if(p.borte)continue;const f=fs(p.y),y=p.y-(p.z||0)-(s.a==='dyr'?172*HUND.cm+8:194*p.sk+4)*f;boble(s.tekst,max(24,min(w-24,ox/dpr+p.x*z)),oy/dpr+y*z,min(1,(s.til-t)*3))}slør()}
