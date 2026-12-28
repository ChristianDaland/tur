// Bevegelsene mellom stillingene: folk og dyr setter fart og bremser, snur seg, setter seg og reiser seg litt om gangen.
// a.nede er satt når noen sitter eller kneler: fra er når de begynte, og s er høyden på setet
const FRAM=39,REIS=.75,sete=s=>SETE[s]>0,lav=s=>sete(s)||['grave','klø','kløSov'].includes(s),VEND={},SIST={};
// Så langt foran setet står de når de skal sette seg
const foran=(a,y=a.y,dir=a.dir)=>FRAM*dir*fs(y)*a.sk;
function flytt(a,dt,fart){a.går=false;const m=a.vei?.[0];
  if(!m){a.v=0;a.reis=0;if(a.sk){if(lav(a.still)){a.nede??={fra:-9};a.nede.s=SETE[a.still]}else a.nede=null}return}
  // Den som sitter, reiser seg før den går
  if(a.nede){if(!a.reis)a.reis=t;if(t-a.reis<REIS)return;if(a.nede.s)a.x+=foran(a);a.nede=null;a.reis=0;a.v=0}
  const dx=m[0]-a.x,dy=m[1]-a.y,d=hypot(dx,dy*1.6)||.01,uy=dy*1.6/d,løp=a.sk&&fart>140,akk=a.sk?løp?420:240:650;
  a.v=min(fart*(1-.36*uy*uy),(a.v||0)+akk*dt,a.vei.length>1?1e9:sqrt(2*akk*d)+9);const q=min(a.v*dt,d);a.går=true;if(d>6)a.uy=uy;
  if(a.sk){const[S,stå]=STEG(uy,løp),k=løp?1:lerp(.5,1,min(1,a.v/80));if(d>6||!a.uv)a.uv=[abs(dx/d),uy,løp,k];a.uv[2]=løp;a.uv[3]=k;a.c=(a.c||0)+q/(fs(a.y)*a.sk)*stå/(2*S*k)}
  else a.c=(a.c||0)+q/(fs(a.y)*HUND.cm*dyresteg(HUND,a.løper));
  a.borte=false;if(abs(dx)>3&&(!a.sk||abs(uy)<.96))a.dir=dx>0?1:-1;
  if(d<=q+.001){a.x=m[0];a.y=m[1];a.vei.shift();if(!a.vei.length){a.går=false;a.v=0;if(a.sluttdir)a.dir=a.sluttdir;if(a.sk&&lav(a.still)){a.nede={fra:t,s:SETE[a.still]};if(a.sete){a.x=a.sete;a.sete=0}}}}else{a.x+=dx/d*q;a.y+=dy/d*q}}
function rute(a,X,Y){const x=a.x+(a.nede?.s?foran(a):0);if(a.sk){a.sete=sete(a.still)&&a.sluttdir?X:0;if(a.sete)X+=foran(a,Y,a.sluttdir)}
  return abs(X-x)<70&&abs(Y-a.y)<30||abs(Y-118)<4&&abs(a.y-118)<4?[[X,Y]]:[...vei(x,a.y,a.nede?0:a.dir),...(Y<30?vei(X,Y).reverse():[[X,118]]),[X,Y]]}
// Fra stående foran setet (e=0) til sittende (e=1). Overkroppen går fram for å holde balansen
function sittMellom(P,u){const e=u*u*(3-2*u),x=(P.fn[0]+P.ff[0])/2-1,m=(a,b)=>a.map((v,i)=>lerp(v,b[i],e)),b=sin(e*pi),h=m([x,-87.5],P.h),
    // Hendene hviler på lårene på vei ned og opp, uansett hva de skal gjøre etterpå
    hånd=(X,Y,Z,W)=>[h[0]+lerp(X,Z,e)+b*15,h[1]+lerp(Y,W,e)+b*4];return{vis:'side',sitter:e>.5?1:0,h,l:lerp(.02,P.l,e)+b*.44,n:hånd(4,0,20,-17),f:hånd(8,1,30,-13),fn:P.fn,ff:P.ff,e,mel:1}}
const STÅR={side:t=>({vis:'side',h:[0,-90],l:.01,n:[3,-90],f:[11,-89],fn:[-6,-9],ff:[7,-9]}),front:t=>STILL.stå(t),bak:t=>({...STILL.stå(t),vis:'bak'})};
STILL.se=t=>STÅR.side(t);
const TEMPO={kaste:55,svinge:13,bøye:3.7,ta:5.5,grave:5,jubel:14};
// Hunden og katten: samme måte å snu på, og potene glir over i neste stilling
function dyrestilling(a){const dt=min(.1,max(0,t-(SIST.dyr??t)));SIST.dyr=t;const D=HUND,N=a.går?a.løper?'løpe':'gå':a.gjør;let P=dyrStill(D,N,t,a.c||0),F=blend.dyr;
  // Ruller over på ryggen, og tilbake igjen
  const rygg=!!P.rygg;if(rygg||a.rull>0){a.rull=max(0,min(1,(a.rull||0)+(rygg?dt:-dt)/.55));if(a.rull>0){if(!rygg)P=ryggStill(t);P.rull=a.rull;blend.dyr={...dyrStill(D,'ligge',t),D};return P}}
  if(!a.går)a.gikk=0;const ferdig=q=>q&&!q.ligg&&D===F.D;
  // Legger seg: først ned på albuene, så er den nede
  if(P.ligg){a.lagt??=t;if(F&&t-a.lagt<.55)P={...dyrStill(D,'stå',t),y:46,v:.09,hode:.5,hale:-.5,fn:[62,0],ff:[56,0],bn:[-26,0,1.25],bf:[-22,0,1.25],dukk:1};else{blend.dyr={...P,D};return P}}else a.lagt=undefined;
  if(F?.ligg)F={...dyrStill(D,'stå',t),y:46,v:.09,hode:.5,hale:-.5,fn:[62,0],ff:[56,0],bn:[-26,0,1.25],bf:[-22,0,1.25],D};
  if(ferdig(F)){const k=1-Math.exp(-dt*(a.går?lerp(6,30,kl(.2,.8,t-(a.gikk||=t))):6.5));for(const q of['fn','ff','bn','bf'])P[q]=P[q].map((v,i)=>lerp(F[q][i]??(i===2?.28:0),v,k));for(const q of['x','y','v','hode'])P[q]=lerp(F[q],P[q],k)}
  blend.dyr={...P,D};return P}
// Retningen de er vendt, som en vinkel: 0 er mot høyre, en kvart runde er mot oss, en halv er mot venstre
function vend(n,mål,dt,straks){let v=VEND[n]??mål;if(straks)v=mål;else{let d=mål-v;if(d>pi+.01)d-=2*pi;if(d<-pi-.01)d+=2*pi;const s=dt*(n==='dyr'?11:9.5);v=abs(d)<=s?mål:v+sign(d)*s;if(v>pi+.01)v-=2*pi;if(v<=-pi)v+=2*pi}VEND[n]=v;
  const c=cos(v),s=sin(v);return abs(c)>=.7?{vis:'side',dir:c>0?1:-1,sx:lerp(.72,1,(abs(c)-.7)/.3)}:{vis:s>0?'front':'bak',dir:0,sx:lerp(.86,1,(abs(s)-.7)/.3)}}
const sign=Math.sign,vinkelen=(vis,dir)=>vis==='side'?dir>0?0:pi:vis==='front'?pi/2:-pi/2;
function stilling(a){const Å=a.i?3.7:0,F0=a.fr?.fase,dt=min(.1,max(0,t-(SIST[a.n]??t)));SIST[a.n]=t;
  const N=a.går?'gå':a.akt==='frisbee'?FRSTILL[F0]||'stå':STILL[a.still]?a.still:'stå',G=(ux,uy)=>gange((a.c||0)+a.i*.3,ux,uy,a.uv?.[2],a.uv?.[3]??1);let P,mel=0;
  if(a.nede&&a.vei?.length&&!a.går){const u=a.reis?min(1,(t-a.reis)/REIS):0;if(a.nede.s){P=sittMellom(a.sittP||STILL.sitteKopp(t),1-u);mel=1}else P=STÅR.side(t)}
  else{P=N==='gå'?G(...(a.uv||[1,0])):STILL[N](t+Å,PERS[a.n]);if(!a.går&&(N==='bøye'||N==='ta')){const d=a.fr?.disk,M=N==='ta'?diskIMunn(A.dyr):d&&diskSted(d),z=fs(a.y)*a.sk;if(M)P=STILL.strekk(max(18,min(52,(M[0]-a.x)*a.dir/z-7)),(N==='ta'?M[1]:M[1]-M[2]-1)/z-a.y/z)}if(N==='sitteTa'){const M=diskIMunn(A.dyr),z=fs(a.y)*a.sk;P.n=[max(26,min(50,(M[0]-a.x)*a.dir/z-5)),max(-78,min(-34,(M[1]-a.y)/z))]}if(/^klø/.test(N)&&HUND.rygg){
      // Fingrene klør oppå magen, uansett hvor stor hunden og den som klør er. Den bakerste armen tegnes før hunden, så den hånden når ned bak magen
      const d=A.dyr,z=fs(a.y)*a.sk,f=fs(d.y)*HUND.cm,X=((d.x-d.dir*4*f-a.x)*a.dir)/z,Y=(d.y+HUND.rygg.o.kropp[4][1]*f-a.y)/z-1,T=t*(N==='klø'?7:3.1);P.flat=.12;P.n=[max(16,min(44,X-6))+sin(T)*4.4,Y-1+sin(T*2)*.7];P.f=[max(22,min(52,X+6))+sin(T+2.4)*4,Y-2.4+sin(T*2+1)*.7];P.tast=[0,1].map(i=>floor(T/1.6+i*1.5)%4)}
    if(a.går&&['mobil','lykt','bok'].includes(a.har)&&!P.mot)P.hn=a.har;if(F0==='bom'&&!a.går)P.u='undring';if(a.fr&&!a.fr.disk&&a.går&&!P.hn)P.hn='disk';
    if(a.nede?.s&&P.sitter){const u=max(0,min(1,(t-a.nede.fra-.2)/.85));if(u<1){P=sittMellom(P,u);mel=1}else a.sittP=P}
    if(a.svar>t&&!mel)P=vink(P,t);if(a.akt==='male'&&MALER[a.nr].vent&&!a.går)P.u='latter';if(HIST?.kjær)P=kjærStill(a,P)}
  const hånd=HIST?.kjær&&(P.vn!=null||P.vf!=null),V=vend(a.n,vinkelen(P.vis,a.dir),dt,hånd);
  if(V.vis!==P.vis||V.dir&&V.dir!==a.dir)P=a.går?V.vis==='side'?G(1,0):G(0,V.vis==='front'?1:-1):STÅR[V.vis](t);
  // Snur seg foran setet, der de står før de setter seg
  if(mel&&!P.mel){P.mel=1;P.e=0;for(const q of['h','n','f','fn','ff'])P[q]=[P[q][0]+FRAM,P[q][1]];P.h[1]=-87.5}
  P.sx=V.sx;P.dir=V.dir||a.dir;
  let F=blend[a.n];if(a.går){if(!a.gikk)a.gikk=t}else a.gikk=0;
  // Reiste seg nettopp: a.x er flyttet fram, så den forrige stillingen flyttes like langt tilbake
  if(F?.mel&&!mel&&!P.sitter)F={...F,...Object.fromEntries(['h','n','f','fn','ff'].map(q=>[q,[F[q][0]-FRAM,F[q][1]]]))};
  // Rett mot eller bort fra oss er høyre og venstre bare byttet om når retningen skifter
  if(F&&F.vis===P.vis&&P.vis!=='side'&&F.dir!==P.dir){const o=q=>[-q[0],q[1]];F={...F,dir:P.dir,h:o(F.h),l:-F.l,n:o(F.f),f:o(F.n),fn:o(F.ff),ff:o(F.fn)}}
  if(!mel){if(!F||F.vis!==P.vis||F.dir!==P.dir||!!F.sitter!==!!P.sitter||!!F.mot!==!!P.mot&&P.vis==='side')F=F&&!P.sitter&&!hånd?{...STÅR[P.vis](t),...(a.går&&(F.mot||P.mot)?P:{}),h:F.mel||F.sitter?STÅR[P.vis](t).h:[F.h[0]*F.dir*P.dir,F.h[1]]}:null;
    if(F){const k=1-Math.exp(-dt*(a.går?lerp(P.mot&&F.n[1]<-110?6:12,70,kl(.12,.6,t-a.gikk)):TEMPO[N]||9.5)),kh=min(k,1-Math.exp(-dt*(P.h[1]<F.h[1]&&F.h[1]>-79?4.3:20))),tå=P.tå||[0,0];P.h=P.h.map((v,i)=>lerp(F.h[i],v,kh));for(const q of['n','f','fn','ff']){const høy=a.går&&q.length<2&&F[q][1]<-100,d=hypot(P[q][0]-F[q][0],P[q][1]-F[q][1])||1,j=høy?min(k,dt*230/d):k;P[q]=P[q].map((v,i)=>lerp(F[q][i],v,j))}P.l=lerp(F.l,P.l,k);P.hr=lerp(F.hr||0,P.hr||0,k);P.tå=tå.map((v,i)=>lerp(F.tå?.[i]||0,v,k))}}
  blend[a.n]=P;if(!P.u&&(t+Å*.35)%4.3<.13)P.u='blunk';
  // Ingen står helt stille: vekten flyttes fra fot til fot, og hodet følger litt med
  if(!a.går&&!mel&&!hånd&&!HIST?.kjær){const q=t+Å*5,w=sin(q*.41)+.5*sin(q*.93+1);P={...P,hr:(P.hr||0)+sin(q*.57+2)*.022+sin(q*1.31)*.012};if(P.vis!=='side'){P.h=[P.h[0]+w*1.3,P.h[1]];P.l+=w*-.008}else P.l+=w*.007}
  return P}
