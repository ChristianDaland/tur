// Det som gjør gangen levende: myke, litt tilfeldige veier i stedet for rette linjer og hjørner, hver sin måte å gå på,
// et blikk til siden innimellom, og mannen som er stiv i ryggen når han reiser seg.
// bevegelse.js flytter dem, og spør her om hvor de skal, hvor fort, og hvordan de holder seg.

// ---- Hver sin måte å gå på ----
// fart, armer (hvor mye de svinger), vugg (fra side til side), fjær (opp og ned) og l (hvor mye de lener seg)
const GANGLAG={mann:{fart:.96,armer:.86,vugg:1.5,fjær:1,l:.012},dame:{fart:1,armer:1.06,vugg:1.75,fjær:.9,l:-.006},gutt:{fart:1.06,armer:1.24,vugg:1.3,fjær:1.9,l:.02},jente:{fart:1.04,armer:1.16,vugg:1.45,fjær:1.7,l:0}};
const ganglag=a=>GANGLAG[AVT[a.i]?.kjønn]||GANGLAG.mann;
// Langsomme svingninger som aldri gjentar seg likt, mellom -1 og 1
const drift=(a,k,f=1)=>{const q=t*f+(a.i||0)*37+k*11;return sin(q*.83)*.5+sin(q*.37+k)*.32+sin(q*1.71+k*2)*.18};
const hånd2=()=>!!HIST?.kjær;
// Farten går litt opp og ned, og er lavere mens ryggen er stiv
const gangfart=a=>a.sk&&!hånd2()?(a.fart>140?1:ganglag(a).fart*(1+.1*drift(a,1,.7)))*(1-.5*stiv(a)):1;
// Lengden på stegene. Den følger farten, så føttene fortsatt står stille mot bakken
const steglengde=a=>hånd2()?1:(1+.07*drift(a,2,.9))*(1-.42*stiv(a));
// Ser seg litt om mens de går: et blikk til siden, og så fram igjen
function blikk(a){if(!a.sk||hånd2()||stiv(a)>.2)return 0;if(!(a.blikkTil>t)){const ser=a.blikkV||Math.random()<.35;a.blikkV=ser?0:rand(.35,.85)*(Math.random()<.72?1:-1);a.blikkTil=t+(ser?rand(1.6,5):rand(.8,1.9))}
  // Oftest mot oss: til høyre for den som går mot høyre, og til venstre for den som går mot venstre
  const c=cos(a.vink||0);return a.blikkV*(c>=0?1:-1)}
// Legger ganglaget på en ferdig stilling fra gange()
function særpreg(P,a){if(!a.sk||hånd2())return P;const G=ganglag(a),s=stiv(a),c=((a.c||0)+a.i*.3)*2*pi,løp=a.uv?.[2];if(løp)return P;
  if(P.mot){P.h=[P.h[0]*G.vugg*(1+.25*drift(a,3)),P.h[1]+5*s];P.l=P.l*G.vugg*1.3+.014*drift(a,4,.8);const u=G.armer*(1+.16*drift(a,5));P.n=[P.n[0],-89.5+(P.n[1]+89.5)*u];P.f=[P.f[0],-89.5+(P.f[1]+89.5)*G.armer*(1-.16*drift(a,5))];return P}
  // Armene svinger ulikt, og den ene kan nesten henge
  const [xn,xf]=SKULDER.side,arm=(p,x,k)=>[x+3+(p[0]-x-3)*k,p[1]];P.n=arm(P.n,xn,G.armer*(1+.24*drift(a,5,.6)));P.f=arm(P.f,xf,G.armer*(1-.2*drift(a,6,.6)));
  P.h=[P.h[0]+.7*sin(c*2+.6),-88.6+(P.h[1]+88.6)*G.fjær];P.l+=G.l+.016*drift(a,4,.8)+.008*sin(c*2);P.hr=(P.hr||0)+.02*drift(a,7);
  if(s>0){// Foroverbøyd, med en hånd på korsryggen og små steg
    P.l+=.4*s;P.h=[P.h[0],P.h[1]+5*s];const m=pkt0(P,-13,-101),f=pkt0(P,5.4,-138);P.n=P.n.map((v,i)=>lerp(v,m[i],min(1,s*1.4)));P.f=[lerp(P.f[0],f[0]+6+(P.f[0]-xf)*.5,s),lerp(P.f[1],f[1]+50,s)];P.hr-=.26*s;if(a.klynk>t)P.u='blunk'}
  return P}

// Den samme stive ryggen når han snur seg på stedet, før han kommer i gang
function stivStå(P,a){const s=stiv(a);if(!s||P.krum)return P;const n=P.vis==='side'?1:0,Q={...P,krum:1,h:[P.h[0],P.h[1]+5*s],l:P.l+(n?.36:.05)*s,u:a.klynk>t?'blunk':P.u},m=n?pkt0(Q,-13,-101):[P.vis==='bak'?17:-17,-101],k=min(1,s*1.4),q=P.vis==='bak'?'f':'n';Q[q]=P[q].map((v,i)=>lerp(v,m[i],k));if(n){const f=pkt0(Q,5.4,-138);Q.f=[f[0]+5,f[1]+50]}return Q}

// ---- Stiv rygg ----
// Den voksne mannen er stiv når han reiser seg fra en stol: han stønner, og går som en gammel mann i fire sekunder
const STIVTID=4,OPPTID=1.45,RYGGORD=[['Au!','Uff …','Ah!','Knekk!','Knas …','Åh, ryggen …','Oi oi oi.','Knirk …','Huff!','Au da!','Hnnng …','Æsj, der satt den.','Stønn …','Aiaiai!','Knak!','Opp og … au!','Uææh …','Sakte nå …'],
  ['Ow!','Oof …','Ah!','Crack!','Crunch …','Oh, my back …','Oh dear oh dear.','Creak …','Phew!','Ouch!','Hnnng …','Ugh, there it is.','Groan …','Ow ow ow!','Snap!','Up and … ow!','Urrgh …','Slowly now …']];
let ryggkø=[];const ryggord=()=>{if(!ryggkø.length){const sist=ryggkø.sist;do{ryggkø=RYGGORD[0].map((_,i)=>i).sort(()=>Math.random()-.5)}while(ryggkø.at(-1)===sist)}const n=ryggkø.pop();ryggkø.sist=n;return RYGGORD[NB()][n]};
const harRygg=a=>(a.n==='p0'||a.n==='p1')&&AVT[a.i].kjønn==='mann'&&!HIST?.kjær&&!HIST?.nyttår;
const stiv=a=>a.stiv>t?min(1,(a.stiv-t)/.9):0,opptid=a=>a.stiv>t?OPPTID:REIS;
function klynk(a){a.klynk=t+1.1;if(HIST&&abs(a.x-KAM.x)>w/s/2-90)return;if(!sier.some(q=>q.a===a.n&&q.til>t))sier=[...sier.filter(q=>q.a!==a.n),{a:a.n,tekst:ryggord(),til:t+1.7}]}
// Kalles når noen begynner å reise seg. Den som har det travelt, har ikke tid til vond rygg
function reiserSeg(a,fart,opp=OPPTID){a.stiv=0;if(!harRygg(a)||fart>140)return;a.stiv=t+opp+STIVTID;a.klynk2=t+opp+1.5;klynk(a)}
// Et lite klynk til på veien, annenhver gang
function stivliv(a){if(a.klynk2&&t>a.klynk2){a.klynk2=0;if(a.stiv>t&&Math.random()<.6)klynk(a)}}

// ---- Myke veier ----
// Det de må gå rundt i leiren: [x, y, halv bredde, halv dybde, kantethet]. Bilen er bare i veien for den som kommer fra døra eller vannet
const HINDER=[[226,48,34,15],[424,48,34,15],[326,53,48,31,4],[497,76,44,13],[615,85,81,26],[775,84,22,8]],STAFFPLASS=[[37,41,4],[36,12]];
function hindre(a,y=99){const l=[...HINDER];if(y<34)l.push([330,-10,380,34]);STAFF.forEach(([x,y],i)=>l.push([x,y-3*!i,...STAFFPLASS[i]]));if(pynt('tre'))l.push([TRE[0],TRE[1],44,16]);if(HAV(L.sted))l.push([0,43,47,21,4]);
  for(const o of[A.p0,A.p1])if(o!==a&&!o.borte&&!o.vei?.length)l.push([o.x,o.y,24,9]);return l}
// Hvor nær midten av en hindring et punkt er: under 1 er inni. De får aldri gå dypere inn enn der de starter eller slutter, og rundt de kantete tingene bare helt inntil der
const dybde=(H,x,y)=>{const p=H[4]||2;return(abs((x-H[0])/H[2])**p+abs((y-H[1])/H[3])**p)**(1/p)};
function friVei(P,H){const a=P[0],b=P.at(-1),topp=min(a[1],b[1],36),bunn=max(a[1],b[1],134);P=P.flatMap((p,i)=>i?[[(p[0]+P[i-1][0])/2,(p[1]+P[i-1][1])/2],p]:[p]);return P.every(p=>p[1]>=topp-.5&&p[1]<=bunn+.5)&&H.every(h=>{const A1=dybde(h,...a),B1=dybde(h,...b),nær=(p,q)=>!h[4]||hypot(p[0]-q[0],p[1]-q[1])<20;return P.every(p=>dybde(h,...p)>=min(1,nær(p,a)?A1:1,nær(p,b)?B1:1)-.02)})}
// En bue fra a til b. ut og inn er hvor skjevt de går ut fra start og kommer inn til målet, og sl er en liten slyng underveis
function bue(a,b,ut,inn,sl,f){const dx=b[0]-a[0],dy=(b[1]-a[1])*1.6,d=hypot(dx,dy),v=atan2(dy,dx),r=d*.36,p=[a[0]+cos(v+ut)*r,a[1]+sin(v+ut)*r/1.6],q=[b[0]-cos(v+inn)*r,b[1]-sin(v+inn)*r/1.6],n=max(3,Math.round(d/15)),l=[];
  for(let i=0;i<=n;i++){const u=i/n,o=1-u,m=k=>o*o*o*a[k]+3*o*o*u*p[k]+3*o*u*u*q[k]+u*u*u*b[k],w=sin(u*pi)*sl;l.push([m(0),m(1)+w*sin(u*d/95+f)])}l[n]=[...b];return l}
// Prøver noen tilfeldige buer, først de slake, og tar den første som ikke går gjennom noe
function mykvei(a,x,y,X,Y){const dx=X-x,dy=(Y-y)*1.6,d=hypot(dx,dy);if(d<26)return[[X,Y]];const H=hindre(a,min(y,Y)),S=[x,y],M=[X,Y],lang=d>260?rand(3,7):0;
  for(let i=0;i<60;i++){const k=.22+i*.03,ut=rand(-k,k),inn=rand(-k,k),P=bue(S,M,ut,inn,i<30?lang:0,rand(0,6));if(friVei(P,H))return P.slice(1)}
  // Ellers i to buer om et sted på den åpne plassen foran
  const fram=dx>0?0:pi,mot=(u,v,k)=>u+vinkelfor(v-u)*k,kurs=(p,q)=>atan2((q[1]-p[1])*1.6,q[0]-p[0]);
  for(let i=0;i<70;i++){const W=[lerp(x,X,rand(.2,.8)),rand(110,131)],v=fram+rand(-.18,.18),k1=kurs(S,W),k2=kurs(W,M),P=[...bue(S,W,vinkelfor(mot(k1,pi/2,rand(0,1))-k1),vinkelfor(v-k1),0,0),...bue(W,M,vinkelfor(v-k2),vinkelfor(mot(k2,-pi/2,Y<100?rand(0,1):0)-k2),0,0).slice(1)];if(friVei(P,H))return P.slice(1)}
  // Og er det helt trangt: rett ut, langs plassen, og inn igjen, med runde hjørner
  const g=rand(118,128),til=sign(dx)||1,L=min(46,abs(dx)*.34),ned=(x,y)=>y<g-8?[[x,lerp(y,g,.75)]]:[],bak=y<76&&abs(x-624)<84;
  // Den som står bak bålet, går først ut til høyre for det
  return rund([S,...(bak?[[x,min(y,54)],[708,min(y,54)],[708,lerp(y,g,.75)],[708-L*(til<0),g]]:[...ned(x,y),[x+til*L,g]]),[X-til*L,g+rand(-3,3)],...ned(X,Y),M]).slice(1)}
// Runder av hjørnene
function rund(R,n=3){for(let j=0;j<n;j++)R=[R[0],...R.slice(1).flatMap((q,i)=>{const p=R[i];return[[lerp(p[0],q[0],.25),lerp(p[1],q[1],.25)],[lerp(p[0],q[0],.75),lerp(p[1],q[1],.75)]]}),R.at(-1)];return R.filter((p,i)=>!i||i===R.length-1||hypot(p[0]-R[i-1][0],p[1]-R[i-1][1])>2)}
// På lange turer stopper de av og til litt og ser seg om
function medStopp(V){const n=V.length;if(n>26&&Math.random()<.3){const i=floor(n*rand(.35,.65));V[i]=[V[i][0],V[i][1],rand(.9,1.8)]}return V}
