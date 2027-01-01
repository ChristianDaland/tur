// Bevegelsene mellom stillingene: folk og dyr setter fart og bremser, snur seg, setter seg og reiser seg litt om gangen.
// a.nede er satt når noen sitter eller kneler: fra er når de begynte, og s er høyden på setet
const FRAM=39,REIS=.75,sete=s=>SETE[s]>0,lav=s=>sete(s)||['grave','klø','kløSov'].includes(s),VEND={},SIST={};
// Så langt foran setet står de når de skal sette seg
const foran=(a,y=a.y,dir=a.dir)=>FRAM*dir*fs(y)*a.sk;
function flytt(a,dt,fart){a.går=a.snur=false;const m=a.vei?.[0];
  if(!m){a.v=0;a.reis=a.stans=0;if(a.sk){if(lav(a.still)){a.nede??={fra:-9};a.nede.s=SETE[a.still]}else a.nede=null}return}
  // Den som sitter, reiser seg før den går
  if(a.nede){if(!a.reis){a.reis=t;if(a.nede.s)reiserSeg(a,fart)}if(t-a.reis<opptid(a))return;if(a.nede.s)a.x+=foran(a);a.nede=null;a.reis=0;a.v=0}
  // Stopper litt og ser seg om
  if(a.stans>t){a.snur=true;a.v=0;return}if(a.sk){stivliv(a);fart*=gangfart(a)}
  const dx=m[0]-a.x,dy=m[1]-a.y,d=hypot(dx,dy*1.6)||.01,uy=dy*1.6/d,løp=a.sk&&fart>140,akk=a.sk?løp?420:190:650;
  // De snur seg mens de går: farten går ned til de har fått kroppen med seg, og litt før et hjørne begynner de å svinge
  if(a.følger!=null)a.vink=a.følger;else if(d>6||a.vink==null)a.vink=atan2(uy,dx/d);let sving=1;{const n=a.vei[1];let mot=a.vink;if(n&&d<34){const X=n[0]-m[0],Y=(n[1]-m[1])*1.6;if(hypot(X,Y)>8)mot+=max(-.6,min(.6,vinkelfor(atan2(Y,X)-mot)*.5))*(1-d/34)}
    const f=abs(vinkelfor(a.vink-drei(a.n,mot,dt,!a.sk)));sving=a.sk?f>1.25?0:max(.16,cos(f)**2):max(.12,cos(min(1.5,f)))}
  if(!sving){a.v=0;a.går=false;a.snur=true;return}a.snur=false;
  let igjen=d;for(let i=1;i<a.vei.length&&igjen<140&&!a.vei[i-1][2];i++)igjen+=hypot(a.vei[i][0]-a.vei[i-1][0],a.vei[i][1]-a.vei[i-1][1]);
  a.v=min(fart*(1-.36*uy*uy)*sving,(a.v||0)+akk*dt,sqrt(2*akk*igjen)+9);const q=min(a.v*dt,d);a.går=true;if(d>6)a.uy=uy;
  if(a.sk){const[S,stå]=STEG(uy,løp),kk=løp?1:lerp(.5,1,min(1,a.v/80));let k=kk;if(d>6||!a.uv)a.uv=[abs(dx/d),uy,løp,k];a.uv[2]=løp;a.uv[3]=løp?k:k*=steglengde(a);a.cm=stå/(2*S*k)/(fs(a.y)*a.sk);a.c=(a.c||0)+q*a.cm}
  else{a.cm=1/(fs(a.y)*HUND.cm*dyresteg(HUND,a.løper));a.c=(a.c||0)+q*a.cm}
  a.borte=false;if(abs(dx)>3&&(!a.sk||abs(uy)<.96))a.dir=dx>0?1:-1;
  if(d<=q+.001){a.x=m[0];a.y=m[1];a.vei.shift();if(m[2]){a.stans=t+m[2];a.v=0;a.blikkTil=0}
    // Resten av steget går mot neste punkt, så farten er jevn gjennom buen
    else if(a.vei.length&&a.v*dt-d>.2){const n=a.vei[0],D=hypot(n[0]-a.x,n[1]-a.y),e=min(D*.9,a.v*dt-d);if(D>1){a.c+=e*a.cm;a.x+=(n[0]-a.x)/D*e;a.y+=(n[1]-a.y)/D*e}}
    if(!a.vei.length){a.går=false;a.v=0;if(a.sluttdir)a.dir=a.sluttdir;if(a.sk&&lav(a.still)){a.nede={fra:t,s:SETE[a.still],vent:1};if(a.sete){a.x=a.sete;a.sete=0}}}}else{a.x+=dx/d*q;a.y+=dy/d*q}}
function rute(a,X,Y){const x=a.x+(a.nede?.s?foran(a):0);if(a.sk){a.sete=sete(a.still)&&a.sluttdir?X:0;if(a.sete)X+=foran(a,Y,a.sluttdir)}
  if(!a.sk||hånd2())return abs(X-x)<70&&abs(Y-a.y)<30||abs(Y-118)<4&&abs(a.y-118)<4?[[X,Y]]:[...vei(x,a.y,a.nede?0:a.dir),...(Y<30?vei(X,Y).reverse():[[X,118]]),[X,Y]];
  // Ved bilen og døra er det trangt, så der følger de gangveien. Resten er myke buer
  const gang=(x,y)=>y<30?vei(x,y).slice(0,-1):[],fra=gang(x,a.y),til=gang(X,Y).reverse();
  const[x0,y0]=fra.at(-1)||[x,a.y],[x1,y1]=til[0]||[X,Y];return[...fra,...mykvei(a,x0,y0,x1,y1),...til.slice(1),...(til.length?[[X,Y]]:[])]}
// Fra stående foran setet (e=0) til sittende (e=1). Overkroppen går fram for å holde balansen
function sittMellom(P,u){const e=u*u*(3-2*u),x=(P.fn[0]+P.ff[0])/2-1,m=(a,b)=>a.map((v,i)=>lerp(v,b[i],e)),b=sin(e*pi),h=m([FRAM,-87.5],P.h),
    // Hendene hviler på lårene på vei ned og opp, uansett hva de skal gjøre etterpå
    hånd=(X,Y,Z,W)=>[h[0]+lerp(X,Z,e)+b*15,h[1]+lerp(Y,W,e)+b*4];return{vis:'side',sitter:e>.5?1:0,h,l:lerp(.02,P.l,e)+b*.44,n:hånd(4,0,20,-17),f:hånd(8,1,30,-13),fn:P.fn,ff:P.ff,e,mel:1}}
const STÅR={side:t=>({vis:'side',h:[0,-90],l:.01,n:[3,-90],f:[11,-89],fn:[-6,-9],ff:[7,-9]}),front:t=>STILL.stå(t),bak:t=>({...STILL.stå(t),vis:'bak'})};
STILL.se=t=>STÅR.side(t);
// Dyret reiser seg når det må snu seg, og setter seg igjen etterpå
const DREIER={dyr:false};
function dyrevinkel(a,P){const dt=min(.1,max(0,t-(SIST.dv??t)));SIST.dv=t;if(a.går&&!(a.svar>t)&&a.vink!=null&&VEND.dyr){DREIER.dyr=false;return VEND.dyr.v}const mål=a.dir>0?0:pi,v=drei('dyr',mål,dt,true,!!P.rygg||a.borte);DREIER.dyr=abs(vinkelfor(mål-v))>.15;return v}
const TEMPO={sykle:70,kaste:55,svinge:13,bøye:3.7,ta:5.5,grave:5,jubel:14};
// Hunden og katten: samme måte å snu på, og potene glir over i neste stilling
function dyrestilling(a){const dt=min(.1,max(0,t-(SIST.dyr??t)));SIST.dyr=t;const D=HUND,N=a.går?a.løper?'løpe':'gå':DREIER.dyr?'stå':a.gjør;let P=dyrStill(D,N,t,a.c||0),F=blend.dyr;
  // Ruller over på ryggen, og tilbake igjen
  const rygg=!!P.rygg;if(rygg||a.rull>0){a.rull=max(0,min(1,(a.rull||0)+(rygg?dt:-dt)/.55));if(a.rull>0){if(!rygg)P=ryggStill(t);P.rull=a.rull;blend.dyr={...dyrStill(D,'ligge',t),D};return P}}
  if(!a.går)a.gikk=0;const ferdig=q=>q&&!q.ligg&&D===F.D;
  // Legger seg: først ned på albuene, så er den nede
  if(P.ligg){a.lagt??=t;if(F&&t-a.lagt<.55)P={...dyrStill(D,'stå',t),y:46,v:.09,hode:.5,hale:-.5,fn:[62,0],ff:[56,0],bn:[-26,0,1.25],bf:[-22,0,1.25],dukk:1};else{blend.dyr={...P,D};return P}}else a.lagt=undefined;
  if(F?.ligg)F={...dyrStill(D,'stå',t),y:46,v:.09,hode:.5,hale:-.5,fn:[62,0],ff:[56,0],bn:[-26,0,1.25],bf:[-22,0,1.25],D};
  if(ferdig(F)){const k=1-Math.exp(-dt*(a.går?lerp(6,30,kl(.2,.8,t-(a.gikk||=t))):6.5));for(const q of['fn','ff','bn','bf'])P[q]=P[q].map((v,i)=>lerp(F[q][i]??(i===2?.28:0),v,k));for(const q of['x','y','v','hode'])P[q]=lerp(F[q],P[q],k)}
  blend.dyr={...P,D};return P}
// Retningen de er vendt, som en vinkel: 0 er mot høyre, en kvart runde er mot oss, en halv er mot venstre
const vinkelfor=d=>{while(d>pi+.01)d-=2*pi;while(d<-pi-.01)d+=2*pi;return d};
// Dreier litt nærmere målet, med mykt anslag og myk stopp. En halv runde tar omtrent et sekund, og dyrene er kvikkere
function drei(n,mål,dt,dyr,straks){const V=VEND[n];if(!V||straks||dt<=0&&!V){VEND[n]={v:mål,f:0};return mål}const d=vinkelfor(mål-V.v),topp=dyr?6:4.6,akk=dyr?34:19,f=sign(d)*min(topp,sqrt(2*akk*abs(d)));V.f+=max(-akk*dt*1.6,min(akk*dt*1.6,f-V.f));const q=V.f*dt;
  if(abs(d)<.02&&abs(V.f)<1||abs(q)>=abs(d)&&q*d>0){V.v=mål;V.f=0}else V.v+=q;V.v=vinkelfor(V.v);return V.v}
// Hvilken side vi ser. dir er 0 når de er omtrent rett mot oss eller rett bort
const vend=v=>{const c=cos(v),s=sin(v);return abs(c)>=.7?{vis:'side',dir:c>0?1:-1}:{vis:s>0?'front':'bak',dir:abs(c)>.12?c>0?1:-1:0}};
const sign=Math.sign,vinkelen=(vis,dir)=>vis==='side'?dir>0?0:pi:vis==='front'?pi/2:-pi/2;
function stilling(a){const Å=a.i?3.7:0,F0=a.fr?.fase,dt=min(.1,max(0,t-(SIST[a.n]??t)));SIST[a.n]=t;
  const N=a.går?'gå':a.snur?'se':a.akt==='frisbee'?FRSTILL[F0]||'stå':STILL[a.still]?a.still:'stå',G=(ux,uy)=>særpreg(gange((a.c||0)+a.i*.3+(uy<-.72?.5:0),ux,uy,a.uv?.[2],a.uv?.[3]??1,a.uv&&STEG(a.uv[1],a.uv[2])),a);let P,mel=0;
  if(a.nede&&a.vei?.length&&!a.går){let u=a.reis?min(1,(t-a.reis)/opptid(a)):0;const st=stiv(a);if(st)u=u<.45?u*1.3:u<.7?.585:lerp(.585,1,(u-.7)/.3);if(a.nede.s){P=sittMellom(a.sittP||STILL.sitteKopp(t),1-u);mel=1;if(st){P.u='blunk';P.l+=.2*u}}else P=STÅR.side(t)}
  else{P=N==='gå'?HIST?.kjær&&a.still==='hånd'?G(...(a.uv||[1,0])):abs(a.uv?.[1]||0)>.72?G(0,sign(a.uv[1])):G(1,0):STILL[N](t+Å,PERS[a.n]);if(!a.går&&(N==='bøye'||N==='ta')){const d=a.fr?.disk,M=N==='ta'?diskIMunn(A.dyr):d&&diskSted(d),z=fs(a.y)*a.sk;if(M)P=STILL.strekk(max(18,min(52,(M[0]-a.x)*a.dir/z-7)),(N==='ta'?M[1]:M[1]-M[2]-1)/z-a.y/z)}if(N==='sitteTa'){const M=diskIMunn(A.dyr),z=fs(a.y)*a.sk;P.n=[max(26,min(50,(M[0]-a.x)*a.dir/z-5)),max(-78,min(-34,(M[1]-a.y)/z))]}if(/^klø/.test(N)&&HUND.rygg){
      // Fingrene klør oppå magen, uansett hvor stor hunden og den som klør er. Den bakerste armen tegnes før hunden, så den hånden når ned bak magen
      const d=A.dyr,z=fs(a.y)*a.sk,f=fs(d.y)*HUND.cm,X=((d.x-d.dir*4*f-a.x)*a.dir)/z,Y=(d.y+HUND.rygg.o.kropp[4][1]*f-a.y)/z-1,T=t*(N==='klø'?7:3.1);P.flat=.12;P.n=[max(16,min(44,X-6))+sin(T)*4.4,Y-1+sin(T*2)*.7];P.f=[max(22,min(52,X+6))+sin(T+2.4)*4,Y-2.4+sin(T*2+1)*.7];P.tast=[0,1].map(i=>floor(T/1.6+i*1.5)%4)}
    if(a.går&&['mobil','lykt','bok'].includes(a.har)&&!P.mot)P.hn=a.har;if(F0==='bom'&&!a.går)P.u='undring';if(a.fr&&!a.fr.disk&&a.går&&!P.hn)P.hn='disk';
    if(a.nede?.vent){if(VEND[a.n]&&abs(vinkelfor(VEND[a.n].v-(a.dir>0?0:pi)))<.12)a.nede.vent=0;else a.nede.fra=t}if(a.nede?.s&&P.sitter){const u=max(0,min(1,(t-a.nede.fra-.2)/.85));if(u<1){P=sittMellom(P,u);mel=1}else a.sittP=P}
    if(a.svar>t&&!mel)P=vink(P,t);if(a.akt==='male'&&MALER[a.nr].vent&&!a.går)P.u='latter';if(HIST?.kjær||HIST?.hender)P=kjærStill(a,P);if(a.n[0]==='k')P=parhånd(a,P);if(a.snur)P=stivStå(P,a)}
  const hånd=HIST?.kjær&&(P.vn!=null||P.vf!=null),straks=hånd||a.nede?.s&&a.nede.fra<0,mål=(a.går||a.snur)&&a.vink!=null&&!hånd?a.vink:vinkelen(P.vis,a.dir),v0=VEND[a.n]?.v,v=(a.går||a.snur)&&!straks&&v0!=null?v0:drei(a.n,mål,dt,false,straks),V=vend(v),rett=abs(vinkelfor(mål-v));if(v0==null)HODE[a.n]=null;
  // Høyre og venstre bytter plass når de vender seg forbi rett mot oss. I ro bestemmer a.dir
  const før=blend[a.n]?.dir,D=V.dir||(a.går||a.snur||rett>.05?før||a.dir:a.dir);if(a.går&&før&&før!==D&&V.vis!=='side')a.c=(a.c||0)+.5;
  if(V.vis!==P.vis||V.vis==='side'&&V.dir!==a.dir)P=a.går?{...(V.vis==='side'?G(1,0):G(0,V.vis==='front'?1:-1)),hn:P.hn,hf:P.hf,u:P.u}:stivStå(STÅR[V.vis](t),a);else if(a.nede?.vent&&!a.nede.s&&!a.går)P=STÅR.side(t);
  // Snur seg foran setet, der de står før de setter seg
  if(mel&&!P.mel){P.mel=1;P.e=0;P.framme=FRAM*a.dir*D;for(const q of['h','n','f','fn','ff'])P[q]=[P[q][0]+P.framme,P[q][1]];P.h[1]=-87.5}
  P.dir=D;
  let F=blend[a.n];if(a.går){if(!a.gikk)a.gikk=t}else a.gikk=0;
  // Reiste seg nettopp: a.x er flyttet fram, så den forrige stillingen flyttes like langt tilbake
  if(F?.mel&&!mel&&!P.sitter)F={...F,...Object.fromEntries(['h','n','f','fn','ff'].map(q=>[q,[F[q][0]-FRAM,F[q][1]]]))};
  // Rett mot eller bort fra oss er høyre og venstre bare byttet om når retningen skifter
  if(F&&F.vis===P.vis&&P.vis!=='side'&&F.dir!==P.dir){const o=q=>[-q[0],q[1]];F={...F,dir:P.dir,h:o(F.h),l:-F.l,n:o(F.f),f:o(F.n),fn:o(F.ff),ff:o(F.fn)}}
  if(!mel){if(!F||F.vis!==P.vis||F.dir!==P.dir||!!F.sitter!==!!P.sitter||!!F.mot!==!!P.mot&&P.vis==='side')F=F&&!P.sitter&&!hånd?{...STÅR[P.vis](t),...(a.går&&(F.mot||P.mot)?P:{}),h:F.mel||F.sitter?STÅR[P.vis](t).h:[F.h[0]*F.dir*P.dir,F.h[1]]}:null;
    if(F){const k=1-Math.exp(-dt*(a.går?lerp(P.mot&&F.n[1]<-110?6:12,70,kl(.12,.6,t-a.gikk)):TEMPO[N]||9.5)),kh=min(k,1-Math.exp(-dt*(P.h[1]<F.h[1]&&F.h[1]>-79?4.3:20))),tå=P.tå||[0,0];P.h=P.h.map((v,i)=>lerp(F.h[i],v,kh));for(const q of['n','f','fn','ff']){const høy=a.går&&q.length<2&&F[q][1]<-100,d=hypot(P[q][0]-F[q][0],P[q][1]-F[q][1])||1,j=høy?min(k,dt*230/d):k;P[q]=P[q].map((v,i)=>lerp(F[q][i],v,j))}P.l=lerp(F.l,P.l,k);P.hr=lerp(F.hr||0,P.hr||0,k);P.tå=tå.map((v,i)=>lerp(F.tå?.[i]||0,v,k))}}
  blend[a.n]=P;if(!P.u&&(t+Å*.35)%4.3<.13)P.u='blunk';
  // Ingen står helt stille: vekten flyttes fra fot til fot, og hodet følger litt med
  if(!a.går&&!mel&&!hånd&&!HIST?.kjær){const q=t+Å*5,w=sin(q*.41)+.5*sin(q*.93+1);P={...P,hr:(P.hr||0)+sin(q*.57+2)*.022+sin(q*1.31)*.012};if(P.vis!=='side'){P.h=[P.h[0]+w*1.3*D,P.h[1]];P.l+=w*-.008*D}else P.l+=w*.007}
  if(hånd||HIST?.kjær&&!a.går&&!a.snur&&rett<.05)HODE[a.n]=null;else P=skrått(a,P,v,D,G,dt,mel,rett);
  return P}

// Hodet snur seg først, og kroppen følger etter. Mellom de ferdige tegningene vises de på skrå, se tegn/vinkler.js
const HODE={};
function skrått(a,P,v,D,G,dt,mel,rett){const rel=D>0?v:vinkelfor(pi-v),grad=rel*GRAD,skrå=!P.sitter&&(!mel||!P.e)&&min(abs(grad),abs(90-abs(grad)))>TRINN/2;
  // Dit hodet skal: ansiktet er litt mot oss når de står fra siden uten profil
  const mål=a.går||a.snur?a.vink+blikk(a):P.vis==='side'&&rett<.05?P.profil?v:v+D*pi/3:rett<.05?v:null,H=HODE[a.n]??={v:mål??v,i:1},til=mål??vinkelen(STILL[a.still]?.(t,PERS[a.n]).vis||'side',a.dir),d=vinkelfor(til-H.v),q=min(abs(d),dt*(5+abs(d)*4));H.v=vinkelfor(H.v+sign(d)*q);const fra=vinkelfor(H.v-v);if(abs(fra)>1.1)H.v=vinkelfor(v+sign(fra)*1.1);
  const ro=!skrå&&abs(vinkelfor((mål??til)-H.v))<.13;if(!ro)P={...P,hodev:(D>0?H.v:vinkelfor(pi-H.v))*GRAD};if(!skrå)return P;
  const side=P.vis==='side',bak=grad<0,F0=a.går?bak?G(0,-1):G(0,1):stivStå(STÅR[bak?'bak':'front'](t),a),S0=a.går?G(1,0):stivStå(STÅR.side(t),a),bort=P.framme||(P.mel?P.h[0]:0),fri=q=>bort?{...q,...Object.fromEntries(['h','n','f','fn','ff'].map(k=>[k,[q[k][0]-bort,q[k][1]]]))}:q;let S=side?fri(P):S0,F=side?F0:fri(P);
  // Små steg på stedet mens de snur seg
  if(!a.går){const f=min(1,abs(VEND[a.n]?.f||0)/2.4),løft=k=>max(0,sin(v*4.2+k))*5*f,l=q=>({...q,fn:[q.fn[0],q.fn[1]-løft(0)],ff:[q.ff[0],q.ff[1]-løft(pi)]});S=l(S);F=l(F)}
  // Vinkelen leddene dreies: null der tegningen fra siden tar over, og en kvart runde der den forfra eller bakfra gjør det
  const ψ=max(0,min(1,(abs(grad)-TRINN/2)/(90-TRINN)))*pi/2,c=cos(ψ),s=sin(ψ),m=(p,q)=>[p[0]*c+q[0]*s+bort,lerp(p[1],q[1],s)],[fn,ff]=bak?['f','n']:['n','f'];return{...P,h:m(S.h,F.h),n:m(S.n,F[fn]),f:m(S.f,F[ff]),fn:m(S.fn,bak?F.ff:F.fn),ff:m(S.ff,bak?F.fn:F.ff),l:S.l*c+F.l*s,vri:{v:rel,ψ,S,F,bort}}}
