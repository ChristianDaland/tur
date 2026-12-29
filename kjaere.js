// Mannen og damen er glad i hverandre: innimellom kysser de, eller går hånd i hånd og ser på utsikten.
// Små øyeblikk uten tittel og replikker. De spilles av forteller.js, på samme måte som historiene.
// Kommer bare når en mann og en dame er med på tur, og kan slås av i menyen (SET.kjær).
// Det siste øyeblikket huskes til neste gang appen åpnes, så de ikke gjør det samme hver gang vi ser innom
const KJÆRPAUSE=1200,sistKjær=les('tur-kjaer',{});let nesteKjær=null,forrigeKjær=['kyss','hånd'].includes(sistKjær?.n)?sistKjær.n:'';
const pauseIgjen=()=>{const s=les('tur-kjaer',{})?.tid;return s>0&&s<=Date.now()?KJÆRPAUSE-(Date.now()-s)/1000:0};
const erPar=()=>AVT.map(a=>a.kjønn).sort().join()==='dame,mann';
const mannen=()=>A['p'+AVT.findIndex(a=>a.kjønn==='mann')],damen=()=>A['p'+AVT.findIndex(a=>a.kjønn==='dame')];
// Så langt fra hverandre står de når de skal kysse. Runde mager trenger litt mer plass
const kyssAvstand=()=>{const[a,b]=[mannen(),damen()];return(41+13*max(0,PERS[a.n].A.bredde+PERS[b.n].A.bredde-2.3))*fs(112)*(a.sk+b.sk)/2};
const KJÆRE={
  kyss(){const x=[20,70,130][floor(Math.random()*3)],d=kyssAvstand();return{
    start:{a:{til:[x,112],dir:1,still:'stå'},b:{til:[x+d+44,112],dir:-1,still:'stå'},d:{til:[x+d+190,126],dir:-1,gjør:'sitte'}},
    steg:[{sek:.5,se:'b'},{b:{til:[x+d,112],dir:-1,still:'nær',fart:70},a:{still:'nær'},se:'b'},{sek:1.6,se:'b'},{skjer:'kyss',a:{still:'kyss'},b:{still:'kyss'},sek:2.8,se:'b'},{a:{still:'nær'},b:{still:'nær'},d:{gjør:'stå'},sek:2,se:'b'}]}},
  hånd(){const d=18+36*(PERS.p0.A.bredde+PERS.p1.A.bredde);return{
    start:{a:{til:[62,117],dir:-1,still:'stå'},b:{til:[62+d,119],dir:-1,still:'stå'},d:{til:[210+d,128],dir:-1,gjør:'sitte'}},
    steg:[{a:{still:'hånd'},b:{still:'hånd'},sek:.9,se:'b'},{a:{til:[-140,117],dir:1,fart:62},b:{til:[d-140,119],dir:1,fart:62},d:{til:[d-20,128],dir:-1,fart:66,gjør:'sitte'},se:'b'},{sek:6,se:'b'},
      {a:{til:[62,117],dir:1,fart:62},b:{til:[62+d,119],dir:1,fart:62},d:{til:[200+d,128],dir:1,fart:76,gjør:'sitte'},se:'b'},{sek:1.2,se:'b'}]}}};
function startKjært(n){if(!KJÆRE[n]||!klarNå||REISE||HIST||!erPar()||n==='kyss'&&ROM(L.sted))return false;
  begynn('',KJÆRE[n](),{a:mannen(),b:damen(),d:A.dyr});HIST.kjær=n;forrigeKjær=n;lagre('tur-kjaer',{n,tid:Date.now()});return true}
// Første gang etter et minutt (også når de kommer fram til et nytt sted), men alltid minst tjue minutter etter forrige,
// så historiene og nyhetene er det vi ser mest av
function kanskjeKjært(){if(!nå||nesteKjær===null)nesteKjær=t+max(rand(45,80),pauseIgjen());if(SET.kjær===false||spoler||t<nesteKjær||!erPar()||nå==='natt'||!$('panel').hidden)return;if(opptatteNå()){nesteKjær=t+5;return}
  startKjært(ROM(L.sted)||forrigeKjær==='kyss'?'hånd':forrigeKjær?'kyss':['kyss','hånd'][floor(Math.random()*2)])}
STILL.hånd=t=>({vis:'bak',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-20,-88],f:[20,-88],fn:[-9.5,-9],ff:[9.5,-9]});
STILL.nær=STILL.kyss=t=>({vis:'side',profil:1,h:[0,-90+sin(t*1.5)*.2],l:.01,n:[18,-100],f:[20,-100],fn:[-6,-9],ff:[7,-9]});
// Hånd i hånd: hendene møtes midt mellom skuldrene, så høyt at begge når ned til den andre
function grep(a,o,side){const G={},my=(a.y+o.y)/2,f=fs(my);let y=1e9;for(const[p,q]of[[a,o],[o,a]]){const D=PERS[p.n],z=fs(p.y)*p.sk,u=p.x<q.x?1:-1,l=u*p.dir,k=side?p===HIST.r.b?'f':'n':l>0?'f':'n',s=skulderX(D,side,k==='n');G[p.n]={k,u,z,g:4.6*f*min(a.sk,o.sk),x:p.x+s*z*p.dir,ut:side?0:(k==='n'?-19:19)*max(0,D.b-.95)}}
  G.x=(G[a.n].x+G[o.n].x)/2;for(const p of[a,o]){const q=G[p.n],L=(OVER+UNDER)*.97,dx=min(L*.8,abs(G.x-q.u*q.g-q.x)/q.z);y=min(y,p.y-(-SKULDER.y-sqrt(L*L-dx*dx))*q.z)}G.y=min(y,my-86*f*min(a.sk,o.sk));return G}
// Hendene skal møtes (fingrene griper om hverandre), så de regnes ut fra hvor den andre står
function kjærStill(a,P){const o=a===HIST.r.a?HIST.r.b:HIST.r.a,z=fs(a.y)*a.sk,lok=(X,Y)=>[(X-a.x)/z*a.dir,(Y-a.y)/z],mx=(a.x+o.x)/2,my=(a.y+o.y)/2,f=fs(my),lav=min(a.sk,o.sk),dx=abs(a.x-o.x);if(P.mot||dx>150)return P;
  if(a.still==='hånd'&&o.still==='hånd'){const G=grep(a,o,P.vis==='side'),q=G[a.n];P[q.k]=lok(G.x-q.u*q.g,G.y);P[q.k][0]-=q.ut;P['v'+q.k]=-q.u*a.dir*.95;return P}
  if(P.vis!=='side'||a.går||o.går||a.still!==o.still||!['nær','kyss'].includes(a.still))return P;
  if(a.still==='nær'){P.n=lok(mx,my-98*f*lav);P.f=lok(mx,my-103*f*lav);return P}
  // Den høyeste bøyer litt i knærne og litt i ryggen, den andre strekker seg på tærne
  const ulik=160*(a.sk-o.sk)/a.sk,frem=dx/2/z-11.7;if(ulik>=0){P.h[1]+=min(13,ulik*.42);P.l=max(Math.asin(max(0,min(.5,frem/75))),Math.acos(1-min(6,ulik*.24)/75));P.h[0]=frem-75*sin(P.l)}else{const opp=min(6.4,-ulik*.3);P.h[1]-=opp;P.fn[1]-=opp;P.ff[1]-=opp;P.tå=[1,1].map(()=>.29*(opp/3.2)**1.39);P.l=max(0,frem/75)}
  P.n=lok(o.x+a.dir*4*z,o.y-(a===HIST.r.a?104:124)*f*o.sk);P.f=lok(o.x-a.dir*4*z,o.y-126*f*o.sk);P.u='blunk';return P}
// Små hjerter stiger opp når de kysser
function tegnHjerter(q,px,py,s){const u=HIST?.kyss?t-HIST.kyss:9;if(u>4.2)return;const{a,b}=HIST.r,x=px+(a.x+b.x)/2*s,y=py+(a.y-176*fs(a.y)*max(a.sk,b.sk))*s;for(let i=0;i<4;i++){const v=(u-.5-i*.55)/1.9;if(v<=0||v>=1)continue;const r=(6+i%2*3)*min(1.3,s)*min(1,v*5),X=x+((i%2?1:-1)*(5+i*4)+sin(v*5+i)*5)*s,Y=y-v*64*s;q.save();q.translate(X,Y);q.rotate(sin(v*5+i)*.16);q.scale(r,r);q.globalAlpha=min(1,(1-v)*2.6);q.beginPath();q.moveTo(0,1);q.bezierCurveTo(-1.7,-.2,-1,-1.35,0,-.5);q.bezierCurveTo(1,-1.35,1.7,-.2,0,1);q.fillStyle='#d9364a';q.fill();q.lineWidth=.14;q.strokeStyle='rgba(255,236,232,.85)';q.stroke();q.restore()}q.globalAlpha=1}
