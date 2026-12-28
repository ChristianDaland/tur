// Været i leiren er det virkelige været på stedet, hentet fra Open-Meteo. Bare koordinatene til stedet sendes, aldri noe om den som bruker appen.
// Vanligvis er det været der enheten er (posisjon.js). Er en by valgt i menyen, har skogen, stranden og byen været derfra, og de andre stedene sitt eget. Får vi ikke hentet noe, ser leiren ut som på en vanlig fin dag
if(typeof SET.vær!=='boolean')SET.vær=true;
const VÆRSTED={oslo:BYER.Oslo,kobenhavn:BYER.København,hongkong:[22.3,114.17],london:[51.51,-.13],sydhav:[-17.53,-149.57],nordpol:[78.22,15.65]};
const FERSK=20*6e4,GAMMELT=180*6e4,VDATA={};let vHenter=false,vPrøv=0,vFeil=0;
// 'her' er der enheten er. Får vi ikke vite det, brukes stedet i leiren, eller Oslo
const værNøkkel=p=>ROM(p)?null:brukerHer()&&(POS||posStatus!=='nei')?'her':VÆRSTED[p]?p:brukerHer()?'Oslo':SET.sted,værPos=n=>n==='her'?POS&&[POS.la,POS.lo]:VÆRSTED[n]||BYER[n];
const gyldigVær=v=>v&&['tid','temp','kode','sky','vind'].every(k=>Number.isFinite(v[k]))&&v.tid<=Date.now()+6e4&&abs(v.temp)<80;
for(const[n,v]of Object.entries(les('tur-vær',{})||{}))if(værPos(n)&&gyldigVær(v))VDATA[n]=v;
// Kalles jevnlig, og henter bare når det trengs
async function hentVær(){const n=værNøkkel(SET.plass);if(!SET.vær||!n||!værPos(n)||n==='her'&&(!posStatus||posStatus==='venter')||vHenter||document.hidden||VDATA[n]&&Date.now()-VDATA[n].tid<FERSK||Date.now()<vPrøv)return;vHenter=true;
  const stopp=new AbortController,ur=setTimeout(()=>stopp.abort(),12000);
  try{const[a,b]=værPos(n),r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${a}&longitude=${b}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m&wind_speed_unit=ms`,{credentials:'omit',signal:stopp.signal});if(!r.ok)throw 0;const c=(await r.json()).current,v={tid:Date.now(),temp:c.temperature_2m,kode:c.weather_code,sky:c.cloud_cover,vind:c.wind_speed_10m};if(!gyldigVær(v))throw 0;
    VDATA[n]=v;vFeil=0;vPrøv=0;try{localStorage.setItem('tur-vær',JSON.stringify(VDATA))}catch{}}
  catch{vPrøv=Date.now()+min(15,2**vFeil++)*6e4}clearTimeout(ur);vHenter=false;visVær()}
// Det siste vi vet om været på et sted. På Mars og månen er varselet en spøk
function været(p){if(!SET.vær)return null;if(p==='mars')return{temp:-63,type:'mars'};if(p==='manen')return{temp:LYS.dag>.5?120:-170,type:'manen'};const v=VDATA[værNøkkel(p)];return v&&Date.now()-v.tid<GAMMELT?{...v,type:værType(v.kode)}:null}
const værType=k=>k>=95?'torden':k===85||k===86||k>=71&&k<=77?'snø':k>=61&&k<=82?'regn':k>=51&&k<=57?'yr':k===45||k===48?'tåke':k===3?'skyet':k===2?'delvis':'klar';
const STYRKE={51:.25,53:.32,55:.4,56:.25,57:.4,61:.45,63:.7,65:1,66:.45,67:.8,71:.4,73:.7,75:1,77:.3,80:.45,81:.7,82:1,85:.45,86:.9,95:.8,96:1,99:1};
// Været slik det ser ut akkurat nå. Det glir over i nytt vær, og er på plass med en gang i en ny leir
const INTET={dekke:null,grå:0,regn:0,snø:0,tåke:0,torden:0,vind:3},VNÅ={...INTET};let vLeir='';
function værMål(p){const v=ROM(p)?null:været(p);if(!v)return INTET;const T=v.type,S=STYRKE[v.kode]||0,ned=T==='regn'||T==='yr'||T==='torden'||T==='snø',d=max(v.sky/100,ned?.85:T==='skyet'?.9:0),somsnø=T==='snø'&&L?.år!=='sommer';
  return{dekke:d,grå:max(kl(.6,1,d)*.8,T==='torden'?1:ned?.55+.4*S:T==='tåke'?.8:0),regn:ned&&!somsnø?S:0,snø:somsnø?S:0,tåke:T==='tåke'?1:0,torden:T==='torden'?1:0,vind:min(16,v.vind)}}
function værliv(dt){const p=L?.sted??SET.plass,M=værMål(p),brått=vLeir!==L;vLeir=L;for(const k in M){if(M[k]===null||VNÅ[k]===null||brått)VNÅ[k]=M[k];else{const d=dt*(k==='vind'?1:.16);VNÅ[k]+=max(-d,min(d,M[k]-VNÅ[k]))}}}
// I regnvær holder de seg under markisen, og bålet får vente
const vått=()=>!HIST&&(VNÅ.regn>.25||VNÅ.snø>.75),UTE=['male','foto','frisbee','slott','gitar','bål'];
const iTørrvær=u=>vått()?u.map((x,i)=>UTE.includes(x)?AVT[i].liker==='spill'?'spill':'ipad':x):u;
// Overskyet: himmelen blir grå, lyset flatere, og solnedgangen forsvinner bak skyene
function skylys(E){const g=VNÅ.grå;if(g<.01)return E;return{...E,skyet:g,gl:E.gl*(1-.9*g),topp:mix(E.topp,mix('#0e1220','#8694a0',E.dag),g*.88),bunn:mix(E.bunn,mix('#1b2132','#c6ced2',E.dag),g*.88),amb:mix(E.amb,mix([48,56,86],[206,214,222],E.dag),g*.75)}}
function tegnSkyer(q,W,hor,E){const d=VNÅ.dekke??.33,n=12*d,fart=.45+VNÅ.vind*.18,m=(E.skyet||0)*(.35+.65*E.dag);for(let i=0;i<n;i++){const S=GLØD.sky[i%3],z=(.8+.22*(i%5))*max(.8,W/900)*(1+(E.skyet||0)*.5),X=((i*.37*W+t*(1.6+(i%4)*.5)*fart)%(W+280*z))-140*z,Y=hor*(.1+.12*(i%5)+.03*(i%3)),a=lerp(.1,.8,E.dag)*(E.mars?.2:1)*min(1,n-i);q.globalAlpha=a*(1-m*.75);S.sett(q,X,Y,z);if(m>.05){q.globalAlpha=a*m*.8;GLØD.skygrå[i%3].sett(q,X,Y,z)}}q.globalAlpha=1}
const roligVær=matchMedia('(prefers-reduced-motion:reduce)');
// Tåke, lyn, plask på bakken og drypp fra markisen
function tegnVær(q,E){if(REISE)return;const X=x=>w/2+(x-KAM.x)*s,Y=y=>h-(VY1-KAM.y-y)*s;q.save();
  if(VNÅ.tåke>.01){const f=mix(E.bunn,'#ffffff',.12*E.dag),r=q.createLinearGradient(0,Y(-420),0,Y(VY1));for(const[p,a]of[[0,0],[.36,.62],[.52,.6],[.72,.3],[1,.1]])r.addColorStop(p,rgb(f,a*VNÅ.tåke));q.fillStyle=r;q.fillRect(0,0,w,h);for(let i=0;i<7;i++){const b=(460+hash(i,4)*300)*s,H=(46+hash(i,5)*40)*s,x=((hash(i,1)*(w+b*2)+t*(5+4*hash(i,2))-KAM.x*s*.3)%(w+b*2)+w+b*2)%(w+b*2)-b;q.globalAlpha=.3*VNÅ.tåke*(.25+.75*E.dag);q.drawImage(GLØD.tåke,x-b/2,Y(-130+i*32)-H,b,H*2)}q.globalAlpha=1}
  const v=regn>.02&&!snør?regn:0;if(v){const D=uteNå()===1&&!REISE;q.lineWidth=max(.7,s*.8);for(let i=0;i<70*v;i++){const u=t*1.7+hash(i,6),k=floor(u),f=u-k,x=VX0+hash(i+k*7,1)*(VX1-VX0),y=-88+hash(i+k*7,2)*(VY1+88);if(D&&x>50&&x<550&&y<70||y<0&&x>-10&&x<700)continue;const R=(2+f*6)*fs(max(0,y))*s;q.strokeStyle=rgb(mix(E.bunn,'#ffffff',.55),(1-f)*.6);q.beginPath();q.ellipse(X(x),Y(y),R,R*.32,0,0,2*pi);q.stroke()}
    if(D){q.fillStyle=rgb(mix(E.bunn,'#ffffff',.6),.75);LYSPÆRER.forEach(([x,y],i)=>{for(const d of[0,22]){const f=(t*(.8+hash(i+d,3)*.5)+hash(i,d+1))%1.4;if(f<1)q.fillRect(X(x+d),Y(y-6+f*f*230),max(1,s*1.1),max(3,s*5))}})}}
  if(VNÅ.torden>.6&&!roligVær.matches){const k=floor(t/19),u=t-k*19-5-hash(k,9)*8;if(u>0&&u<.7){q.fillStyle=`rgba(226,234,255,${.34*(1-u/.7)})`;q.fillRect(0,0,w,h)}}q.restore()}
// Lite værtegn. Ordet står i menyen, og leses opp av skjermleseren
function værtegn(q,T,natt,lys,R=1){q.save();q.scale(R,R);q.lineCap=q.lineJoin='round';const sol=(x,y,r)=>{q.fillStyle=lys?'#ffd970':'#dd9a1c';if(natt){q.beginPath();q.arc(x,y,r*1.15,.9,.9+pi);q.quadraticCurveTo(x+r*.1,y-r*.1,x+r*1.15*cos(.9),y+r*1.15*sin(.9));q.fill();return}q.fill(el(x,y,r,r));q.strokeStyle=q.fillStyle;q.lineWidth=2.2;for(let i=0;i<8;i++){const a=i*pi/4;q.beginPath();q.moveTo(x+cos(a)*r*1.45,y+sin(a)*r*1.45);q.lineTo(x+cos(a)*r*1.85,y+sin(a)*r*1.85);q.stroke()}},sky=y=>{q.fillStyle=lys?'#ffffff':'#7f8d98';for(const[a,b,r]of[[-7,2,5.4],[0,-3,7.4],[7.4,1.4,5.6]])q.fill(el(a,y+b,r,r));q.fill(rect(-12,y+.4,25,7,3.4))};
  if(['klar','mars','manen'].includes(T))sol(0,0,7);else{if(T==='delvis')natt?sol(8,-9,6.4):sol(6,-6,5);const ned=!['delvis','skyet'].includes(T);sky(ned?-4:1);q.strokeStyle=q.fillStyle=lys?'#cfe6fb':'#2f6fa8';q.lineWidth=2.3;if(T==='yr'||T==='regn')for(const x of T==='yr'?[-4,5]:[-7,0,7]){q.beginPath();q.moveTo(x+1,8);q.lineTo(x-1,14);q.stroke()}if(T==='snø')for(const[x,y]of[[-6,8.6],[1,12],[7,8.6]])q.fill(el(x,y,1.9,1.9));if(T==='tåke')for(const y of[8,12.6]){q.beginPath();q.moveTo(-9,y);q.lineTo(9,y);q.stroke()}if(T==='torden'){q.fillStyle=lys?'#ffd970':'#dd9a1c';q.fill(poly([[2,4],[-5,12],[-.6,12],[-3,19],[6,9.6],[1.4,9.6]]))}}q.restore()}
const grader=v=>{const n=Math.round(v)||0;return(n<0?'−':'')+abs(n)+'°'};
// Temperaturen står ved siden av den digitale klokken, eller på et skilt på klokkestolpen. Den vises bare når tiden er nå
const tempNå=()=>klarNå&&!REISE&&offset===null?været(L.sted):null;let vSist='';
function tegnSkilt(q,x,y,E){const v=tempNå();if(!v)return;q.save();q.translate(x,y);q.fillStyle=rgb(hex(SK.o.g).map((c,i)=>c*E.amb[i]/255));q.fill(rect(-36,-15,72,30,6));const n=E.lampe;q.fillStyle=rgb([252,246,230].map((c,i)=>c*lerp(E.amb[i]/255,1,n*.9)));q.fill(rect(-33.6,-12.6,67.2,25.2,4.4));q.translate(-19,-.5);værtegn(q,v.type,LYS.dag<.3,false,.72);q.translate(19,.5);q.fillStyle='#211c1c';q.font='700 20px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(grader(v.temp),12,1.2,42);q.restore()}
function visVær(){const v=tempNå(),e=$('temp'),natt=LYS.dag<.3,n=v?[v.type,grader(v.temp),natt,document.documentElement.lang].join():'';e.hidden=!v;if(n!==vSist){vSist=n;if(v){const c=$('tegn'),q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,96,96);q.translate(46,44);værtegn(q,v.type,natt,true,2.5);$('grader').textContent=grader(v.temp);e.setAttribute('aria-label',grader(v.temp)+', '+O.vær[v.type])}}if(!$('panel').hidden)værlinje()}
function værlinje(){månelinje();const p=SET.plass,v=været(p),n=værNøkkel(p);$('værnå').textContent=!SET.vær?O.værAv:!v?posStatus==='venter'?O.pos.venter:O.værVent:ROM(p)?O.vær[v.type+'Lang'].replace('{}',grader(v.temp)):`${n==='her'?nærmest()?O.pos.nær.replace('{}',nærmest().navn):O.pos.her:VÆRSTED[p]?O.steder[p]:n}: ${grader(v.temp)}, ${O.vær[v.type]}.`+(brukerHer()&&posStatus==='nei'?' '+O.pos.nei:'')}
$('vær').checked=SET.vær;$('vær').onchange=()=>{SET.vær=$('vær').checked;husk();vPrøv=0;hentVær();visVær()};
setInterval(()=>{hentVær();visVær()},3000);document.addEventListener('visibilitychange',hentVær);hentVær();
