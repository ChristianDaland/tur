// Månen slik den ser ut fra stedet der enheten er: fase, helning, flekker, størrelse og plass på himmelen.
// Alt regnes ut på enheten, etter formlene i Meeus: Astronomical Algorithms (kapittel 22, 25, 40, 47, 48 og 53)
const MLEDD=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831]],
  MBREDDE=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200]];
// Alle vinkler ut er i grader. asi og høyde er retningen på himmelen, akse og lys er vinkler mot klokken fra rett opp til månens nordpol og til den lyse siden
function måneFra(tid,la,lo){const r=pi/180,S=v=>sin(v*r),C=v=>cos(v*r),dager=tid/864e5-10957.5,T=(dager+70/86400)/36525,rest=v=>((v%360)+360)%360,
    D=297.8501921+445267.1114034*T,M=357.5291092+35999.0502909*T,Mm=134.9633964+477198.8675055*T,F=93.272095+483202.0175233*T,Om=125.0445479-1934.1362891*T,ep=23.4392911-.0130042*T;
  let l=218.3164477+481267.88123421*T,b=0,av=385000.56;for(const[d,m,n,f,a,k]of MLEDD){const v=d*D+m*M+n*Mm+f*F;l+=a*S(v)/1e6;av+=k*C(v)/1e3}for(const[d,m,n,f,a]of MBREDDE)b+=a*S(d*D+m*M+n*Mm+f*F)/1e6;
  const sl=280.46646+36000.76983*T+1.914602*S(M)+.019993*S(2*M)+.000289*S(3*M),sav=149597871*(1.00014-.01671*C(M)-.00014*C(2*M)),
    ekv=(l,b,R)=>{const x=C(b)*C(l),y=C(b)*S(l),z=S(b);return[R*x,R*(y*C(ep)-z*S(ep)),R*(y*S(ep)+z*C(ep))]},
    stjerne=280.46061837+360.98564736629*dager+lo,her=[C(la)*C(stjerne),C(la)*S(stjerne),S(la)].map(v=>v*6371),
    ut=v=>{const R=hypot(...v);return{R,ra:Math.atan2(v[1],v[0])/r,de:Math.asin(v[2]/R)/r}},
    m=ut(ekv(l,b,av).map((v,i)=>v-her[i])),s=ut(ekv(sl,0,sav).map((v,i)=>v-her[i])),H=rest(stjerne-m.ra+180)-180,
    høy=Math.asin(S(la)*S(m.de)+C(la)*C(m.de)*C(H))/r,høyde=høy+(høy>-1?1.02/Math.tan((høy+10.3/(høy+5.11))*r)/60:0),asi=rest(Math.atan2(S(H),C(H)*S(la)-Math.tan(m.de*r)*C(la))/r+180),
    q=Math.atan2(S(H),Math.tan(la*r)*C(m.de)-S(m.de)*C(H))/r,
    chi=Math.atan2(C(s.de)*S(s.ra-m.ra),S(s.de)*C(m.de)-C(s.de)*S(m.de)*C(s.ra-m.ra))/r,
    skille=Math.acos(max(-1,min(1,S(s.de)*S(m.de)+C(s.de)*C(m.de)*C(s.ra-m.ra)))),vinkel=Math.atan2(s.R*sin(skille),m.R-s.R*cos(skille))/r,
    // Vippingen: hvilken del av månen som vender mot oss akkurat nå
    ml=Math.atan2(S(m.ra)*C(ep)+Math.tan(m.de*r)*S(ep),C(m.ra))/r,mb=Math.asin(S(m.de)*C(ep)-C(m.de)*S(ep)*S(m.ra))/r,I=1.54242,W=ml-Om,
    vl=rest(Math.atan2(S(W)*C(mb)*C(I)-S(mb)*S(I),C(W)*C(mb))/r-F+180)-180,vb=Math.asin(-S(W)*C(mb)*S(I)-S(mb)*C(I))/r,
    X=S(I)*S(Om),Y=S(I)*C(Om)*C(ep)-C(I)*S(ep),om=Math.atan2(X,Y)/r,P=Math.asin(max(-1,min(1,hypot(X,Y)*C(m.ra-om)/C(vb))))/r;
  return{høyde,asi,H,opplyst:(1+C(vinkel))/2,vinkel,akse:P-q,lys:chi-q,lysAkse:chi-P,vl,vb,alder:rest(l-sl),radius:Math.asin(1737.4/m.R)/r}}
// Månens hav og lyse kratere: lengde, bredde, halv bredde og halv høyde i grader, og hvor mørke eller lyse de er
const MHAV=[[-17,34,17,16,.95],[18,28,10.5,10,1],[29,8.5,14.5,10,1],[39,2,7,6,.85],[59,17,8.6,7.2,1],[51,-6,9.5,13,.9],[35,-15,5.5,5.5,.85],[-16,-19,10.5,9,.85],[-10,-13,6,6,.7],[-39,-24,6.8,6.4,.95],[-56,22,17,20,.95],[-48,3,17,14,.9],[-60,42,11,12,.7],[-31,7,9,8,.75],[-23,-10,7,6,.85],[-38,-10,9,8,.7],[4,13,5.5,4.5,.5],[1,2,6,3.4,.35],[-9,11,5.5,4.5,.5],[-32,45,5,4,.95],[-9,51.5,2.2,1.7,1],[-68,-5.5,2.8,3.6,1],[81,57,5,4,.7],[87,13,4,7,.7],[86,-2,4,6,.7],[-45,54,16,4,.45],[-22,57,17,4,.45],[2,57,17,4,.5],[24,56,16,4,.45],[45,54,10,3.6,.4],[27,38,8,3.4,.4]],
  MLYS=[[-11.3,-43.3,3,1],[-20,9.6,3,.75],[-38,8.1,1.8,.65],[-47.5,23.7,1.7,1],[46.9,16.1,1.6,.7],[61,-9,2.6,.4],[-2,-14,2,.2],[39,-24,3,.35],[4,-34,8,.25],[16,-7,8,.15],[33,-34,3,.35]];
const mstøy=(x,y,z)=>{const f=v=>{const a=sin(v)*43758.5453;return a-floor(a)},i=[x,y,z].map(floor),u=[x-i[0],y-i[1],z-i[2]].map(v=>v*v*(3-2*v)),n=(a,b,c)=>f((i[0]+a)*127.1+(i[1]+b)*311.7+(i[2]+c)*74.7),l=(b,c)=>lerp(n(0,b,c),n(1,b,c),u[0]);return lerp(lerp(l(0,0),l(1,0),u[1]),lerp(l(0,1),l(1,1),u[1]),u[2])};
// Hvor lyst grunnen er på et sted. Strålene fra Tycho og Copernicus går langt utover
function mgrunn(la,lo){const r=pi/180,x=cos(la*r)*sin(lo*r),y=sin(la*r),z=cos(la*r)*cos(lo*r),st=mstøy(x*7+9,y*7+9,z*7+9)-.5,fin=mstøy(x*24+40,y*24+40,z*24+40)-.5;let hav=0;
  for(const[a,b,w,h,m]of MHAV){const d=hypot((lo-a)*cos(la*r)/(w*cos(b*r)*(b>40&&w>8?1:1/cos(b*r))),(la-b)/h)+st*.75+fin*.35;hav=1-(1-hav)*(1-m*(1-kl(.5,1.3,d)))}
  let v=.9+st*.1+fin*.1-min(1,hav*1.1)*(.42+st*.14+fin*.08);for(const[a,b,w,m]of MLYS){const c=sin(b*r)*y+cos(b*r)*cos(la*r)*cos((lo-a)*r),d=Math.acos(min(1,c))/r;v+=m*.2*Math.exp(-((d/w)**2));if(m>.7&&w>2){const v0=Math.atan2(sin((lo-a)*r)*cos(la*r),y*cos(b*r)-cos(la*r)*sin(b*r)*cos((lo-a)*r)),st2=max(0,sin(v0*5+1)*.6+sin(v0*11+a)*.6)**2;v+=m*.12*st2*Math.exp(-d/(w*9))*kl(w,w*2,d)}}
  return max(.3,min(1.08,v))}
const MÅNEB=mk(1,1);let månegrunn=null,måneNr='';
// Tegner skiven med månens nordpol opp. Grunnen regnes bare ut på nytt når månen har vippet merkbart, og lyset når fasen har endret seg
function månebilde(M,n=180){const gk=[M.vl/2,M.vb/2].map(Math.round).join();if(månegrunn?.k!==gk){const a=new Float32Array(n*n),r=pi/180,cb=cos(M.vb*r),sb=sin(M.vb*r);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)/n*2-1,y=1-(j+.5)/n*2,d=x*x+y*y;if(d<1.03){const k=d>.998?sqrt(.998/d):1,X=x*k,Y=y*k,z=sqrt(1-X*X-Y*Y);a[j*n+i]=mgrunn(Math.asin(Y*cb+z*sb)/r,M.vl+Math.atan2(X,z*cb-Y*sb)/r)}}månegrunn={k:gk,a}}
  const k=gk+[M.vinkel*2,M.lysAkse].map(Math.round).join();if(k!==måneNr){måneNr=k;MÅNEB.width=MÅNEB.height=n;const q=MÅNEB.getContext('2d'),B=q.createImageData(n,n),r=pi/180,sx=-sin(M.lysAkse*r)*sin(M.vinkel*r),sy=cos(M.lysAkse*r)*sin(M.vinkel*r),sz=cos(M.vinkel*r),jord=.075*(1-M.opplyst);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=(i+.5)/n*2-1,y=1-(j+.5)/n*2,d=hypot(x,y),kant=max(0,min(1,(1-d)*n/2+.5));if(!kant)continue;const z=sqrt(max(0,1-d*d)),m=x*sx+y*sy+z*sz,l=m>0?min(1,1.12*m**.38):0,g=månegrunn.a[j*n+i],p=(j*n+i)*4;B.data[p]=255*g*(l+jord*.8);B.data[p+1]=248*g*(l+jord*.95);B.data[p+2]=226*g*(l+jord*1.3);B.data[p+3]=255*kant}
    q.putImageData(B,0,0)}return MÅNEB}
// Øyeblikket som vises i leiren. Årstiden kan være valgt i menyen, men månen er alltid dagens
const måneTid=()=>{const d=new Date;if(offset!==null){d.setHours(0,0,0,0);d.setTime(d.getTime()+offset*6e4)}return d.getTime()};
let mStand=null,mNøkkel='';
function måneNå(){const T=måneTid(),[la,lo]=solsted(),k=[floor(T/2e4),la,lo].join();if(k!==mNøkkel){mNøkkel=k;mStand=måneFra(T,la,lo)}return mStand}
function settMåne(q,M,x,y,R){q.save();q.translate(x,y);q.rotate(-M.akse*pi/180);q.drawImage(månebilde(M),-R,-R,R*2,R*2);q.restore()}
// Et grovt kart over hva som dekker himmelen i leiren, så månen kan legge seg der den synes
let skygge=null;const SKB=280,SKH=170;function himmelkart(){if(skygge?.L===L)return skygge;const c=mk(SKB,SKH),q=c.getContext('2d');q.setTransform(SKB/(VX1-VX0),0,0,SKH/(VY1-VY0),-VX0*SKB/(VX1-VX0),-VY0*SKH/(VY1-VY0));for(const n of LAG){const[x,y,b,h]=n==='bil'?KJ.boks:n==='ute'?UTEB:[VX0,VY0,VX1-VX0,VY1-VY0];q.drawImage(L[n],x,y,b,h)}return skygge={L,a:q.getImageData(0,0,SKB,SKH).data}}
// Hvor mye av skiven som er skjult på dette stedet på skjermen, fra 0 til 1
const knapper=()=>[$('hjørne'),$('valg')].map(e=>e.getBoundingClientRect()).filter(b=>b.width);
function skjult(x,y,R,B){if(B.some(b=>x+R>b.left-6&&x-R<b.right+6&&y-R<b.bottom+6))return 1;const K=himmelkart();let n=0;for(let i=0;i<13;i++){const v=i*pi/3,r=!i?0:i<7?R*.55:R*1.05,[X,Y]=iVerden(x+cos(v)*r,y+sin(v)*r),a=floor((X-VX0)/(VX1-VX0)*SKB),b=floor((Y-VY0)/(VY1-VY0)*SKH);if(a>=0&&a<SKB&&b>=0&&b<SKH&&K.a[(b*SKB+a)*4+3]>70)n++}return n/13}
// Månen står i sør midt på bildet, i øst til venstre og i vest til høyre. Er det trær eller hus foran, flyttes den til nærmeste åpning
const MPLASS={x:0,y:0,mx:0,my:0,til:-1,n:0,nr:''};function måneplass(W,hor,M,R){const x0=max(R+8,min(W-R-8,W*(.5+M.H/180*.62))),y0=max(R+14,hor*(1-.95*(max(0,M.høyde)/58)**.45)),P=MPLASS;if(REISE||M.høyde<1)return[x0,y0];
  const nr=[SET.plass,SET.bil,W,Math.round(hor/4),L?.sted].join();const ny=nr!==P.nr;if(ny||t>P.til||t<P.til-9){const B=knapper();P.til=t+.4;if(ny||P.n++>8||skjult(P.mx,P.my,R,B)>.2){P.n=0;let b=[x0,y0],v=1e9;for(let j=0;j<W/R+40;j++){const y=y0+(j%2?-1:1)*Math.ceil(j/2)*R*.6;if(y>=R+10&&y<=max(y0,hor*.8))for(let i=0;i<=W/R*2;i++){const dx=(i%2?1:-1)*Math.ceil(i/2)*R*.5,x=x0+dx,k=abs(dx)+abs(y0-y)*1.4;if(x<R+8||x>W-R-8||k>=v)continue;const s=skjult(x,y,R,B);if(k+s*W*1.5<v&&s<.3){v=k+s*W*1.5;b=[x,y]}}}
    if(ny||hypot(b[0]-P.mx,b[1]-P.my)>R*1.5||skjult(P.mx,P.my,R,B)>.2)[P.mx,P.my]=b;if(ny){P.x=P.mx;P.y=P.my;P.nr=nr;P.sist=t}}}
  const k=min(1,max(0,t-P.sist)*1.6);P.sist=t;P.x+=(P.mx-P.x)*k;P.y+=(P.my-P.y)*k;return[P.x,P.y]}
function himmelmåne(q,W,hor,E){const M=måneNå();if(M.høyde<-.5)return;const klar=(1-(E.skyet||0))**2*(1-kl(.5,.75,E.skyet||0)),a=klar*lerp(1,.62,kl(.15,.8,E.dag))*(E.dag>.3?kl(.03,.15,M.opplyst):1);if(a<.02)return;
  const R=max(19,min(32,min(W,hor*2)*.042))*M.radius/.259,[x,y]=måneplass(W,hor,M,R),n=1-E.dag;
  q.save();if(n>.2){q.globalCompositeOperation='screen';q.globalAlpha=a*n*(.1+.4*M.opplyst);q.drawImage(GLØD.blå,x-R*5,y-R*5,R*10,R*10);q.globalCompositeOperation='source-over'}
  // Skiven dekker stjernene bak, og den mørke delen har himmelens farge
  q.globalAlpha=min(1,klar*n*1.5);q.fillStyle=rgb(mix(E.topp,E.bunn,max(0,min(1,y/hor))));q.beginPath();q.arc(x,y,R-.6,0,2*pi);q.fill();q.globalCompositeOperation='screen';q.globalAlpha=a;settMåne(q,M,x,y,R);q.restore()}
// ---- I menyen ----
// Når månen står opp eller går ned neste gang
function måneneste(T,la,lo){const oppe=t=>måneFra(t,la,lo).høyde>-.27,o=oppe(T);for(let i=1;i<=300;i++){let b=T+i*6e5;if(oppe(b)!==o){let a=b-6e5;while(b-a>2e4){const m=(a+b)/2;oppe(m)===o?a=m:b=m}return{opp:!o,tid:new Date(b)}}}return null}
const månefase=a=>a<7||a>353?0:a<83?1:a<97?2:a<173?3:a<187?4:a<263?5:a<277?6:7;
let mlSist='';function månelinje(){const M=måneNå(),[la,lo]=solsted(),T=måneTid(),S=O.måne,k=mNøkkel+document.documentElement.lang;if(k===mlSist)return;mlSist=k;
  const c=$('månen'),q=c.getContext('2d'),n=c.width;q.clearRect(0,0,n,n);q.fillStyle='#141b33';q.beginPath();q.arc(n/2,n/2,n/2,0,2*pi);q.fill();q.save();q.globalCompositeOperation='screen';settMåne(q,M,n/2,n/2,n*.42);q.restore();
  const N=måneneste(T,la,lo),kl2=d=>String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),dag=N&&N.tid.toDateString()!==new Date(T).toDateString();
  $('månetekst').textContent=[S.fase[månefase(M.alder)]+', '+S.lyst.replace('{}',Math.round(M.opplyst*100)),M.høyde>-.27?S.oppe.replace('{h}',max(0,Math.round(M.høyde))).replace('{r}',S.retning[Math.round(M.asi/45)%8]):S.nede,N?(N.opp?S.opp:S.ned).replace('{}',kl2(N.tid))+(dag?' '+S.imorgen:''):''].filter(Boolean).join('. ')+'.';
  const sted=brukerHer()?POS?nærmest()?O.pos.nær.replace('{}',nærmest().navn):O.pos.her:'Oslo':SET.sted;$('månested').textContent=S.fra.replace('{}',sted)}
