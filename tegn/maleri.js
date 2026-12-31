// Regnværsbildet: et maleri som renner ut i regnet eller snøen, og en mann som går forbi og kjøper det.
// Kjøperen er en tredje figur. Han lages når historien begynner, og er borte igjen når den er slutt
A.kunde={n:'kunde',i:0,x:-600,y:118,dir:1,sk:1,borte:true,vei:[]};
function lagKunde(){const før=seed,k=s0*dpr*tett,T=tolk(rens({kjønn:'mann',alder:'syttiåra',form:'smal',hud:HUDER[0],øyne:ØYNE[2],nese:'stor',frisyre:'skallet',hår:HÅRF[8],skjegg:'bart',briller:'runde',bygning:'slank',høyde:'middels',klær:'skalljakke',jakke:'#5a3d63',bukse:BUKSEF[1],sko:SKOF[1],skjerf:'skjerf',skjerffarge:'#d9a13b'}),L.år==='vinter',KLIMA[L.sted]||'');T.jakke='#5a3d63';T.skjerf='#d9a13b';seed=57;PERS.kunde=lagPerson(T,min(4*tett,k*1.4));seed=før;delete blend.kunde;delete SIST.kunde;delete VEND.kunde;
  return Object.assign(A.kunde,{x:-600,y:118,dir:1,sk:PERS.kunde.skala,borte:true,vei:[],går:false,still:'stå',svar:0,har:null,nede:null,fr:null,akt:'hist',v:0,reis:0})}
function ryddKunde(n='kunde'){Object.assign(A[n],{borte:true,vei:[],har:null});delete PERS[n]}
// Er historien over mens noen på besøk er i bildet, går de ut selv
const GÅRHJEM={};function sendHjem(n='kunde'){const a=A[n];if(a.borte||a.x<-590){ryddKunde(n);return}GÅRHJEM[n]=[PERS[n],L.sted];a.svar=0;a.sluttdir=0;a.fart=max(a.fart||0,128);if(!a.har)a.still='stå';if(a.vei.at(-1)?.[0]!==-600)a.vei=rute(a,-600,118)}
function hjemliv(dt){for(const n in GÅRHJEM){const a=A[n],[P,sted]=GÅRHJEM[n];if(PERS[n]!==P||HIST&&Object.values(HIST.r).includes(a)){delete GÅRHJEM[n];continue}flytt(a,dt,a.fart);if(!a.vei.length||L.sted!==sted||REISE&&!['pakk','ut'].includes(REISE.fase)){delete GÅRHJEM[n];ryddKunde(n)}}}
// Bildet før regnet: fjell, sol, vann og en rød hytte, i sterke farger så det synes når de blander seg
function lagMaleri(){const c=mk(244,244),x=c.getContext('2d'),før=seed;seed=23;x.scale(2,2);const felt=(p,f,n,v=0)=>{x.fillStyle=f;x.fill(p);x.save();x.clip(p);x.lineCap='round';for(let i=0;i<n;i++){const X=rr(0,122),Y=rr(0,122),a=v+rr(-.3,.3);x.strokeStyle=rgb(rnd()<.5?tone(f,rr(.8,1)):mix(f,'#ffffff',rr(.05,.3)),.6);x.lineWidth=rr(1.4,3.6);x.beginPath();x.moveTo(X,Y);x.lineTo(X+cos(a)*8,Y+sin(a)*8);x.stroke()}x.restore()};
  felt(rect(0,0,122,64),'#57b3dc',330);felt(rect(0,40,122,24),'#f7c98a',260);felt(el(92,24,10,10),'#ffd23c',160);felt(poly([[0,64],[0,44],[22,22],[40,44],[62,14],[88,50],[104,38],[122,54],[122,64]]),'#6a55a8',420,.9);felt(poly([[53,26],[62,14],[71,27],[64,25],[60,30]]),'#ffffff',60);
  felt(rect(0,63,122,30),'#1f86a8',380);felt(poly([[80,64],[104,64],[112,93],[74,93]]),'#ffdc7a',90);felt(sm([[-6,90],[30,82],[70,90],[128,84],[128,128],[-6,128]]),'#4fa34a',420,-1.2);felt(rect(22,72,28,20),'#d2352b',140,pi/2);felt(poly([[18,73],[36,58],[54,73]]),'#3b3350',90);felt(rect(31,79,8,8),'#ffe9a8',10);
  for(let i=0;i<34;i++){x.fillStyle=['#ff5c8a','#ffd23c','#ffffff','#ff8a2b'][i%4];x.fill(el(rr(3,119),rr(98,119),rr(1.3,2.6),rr(1.2,2.2)))}seed=før;return c}
// Så langt fargene har rent, fra 0 til 1. Det stopper når regnet stopper
const rent=()=>HIST?.våt?kl(0,8.5,(HIST.tørr||t)-HIST.våt):0;
// Hver smale stripe trekkes nedover, noen lenger enn andre, og fargene ved siden av hverandre går over i hverandre
function rennBildet(){const H=HIST,p=rent();if(!H?.ren||H.rent===p)return;H.rent=p;const x=H.bilde.getContext('2d'),N=244;H.lite??=mk(14,24);const l=H.lite.getContext('2d');x.globalAlpha=1;x.drawImage(H.ren,0,0);
  for(let i=0;i<N;i+=2){const u=.5+.27*sin(i*.115+1)+.23*sin(i*.31+4)*sin(i*.047),q=p*(.25+1.5*u*u);x.drawImage(H.ren,i,0,2,N/(1+q),i,0,2,N)}
  l.clearRect(0,0,14,24);l.drawImage(H.bilde,0,0,14,24);x.globalAlpha=p*.5;x.imageSmoothingQuality='high';x.drawImage(H.lite,0,0,N,N);
  // Renner: en farge høyt oppe følger med helt ned
  for(let i=0;i<30;i++){const X=(i*.618%1)*N,Y=(i*.381%1)*N*.6,L=p*N*(.35+.6*(i*.271%1)),b=3+i%4*2;x.globalAlpha=.75*min(1,p*3);x.drawImage(H.ren,X,Y,2,3,X+sin(i)*2,Y,b,L);x.beginPath();x.save();x.beginPath();x.arc(X+sin(i)*2+b/2,Y+L,b*.75,0,2*pi);x.clip();x.drawImage(H.ren,X,Y,2,3,X-8,Y+L-8,24,20);x.restore()}x.globalAlpha=1;if(snøvær())snøPåBildet(x,p,N)}
// Våt snø: klumper som fester seg, noen smelter til bleke striper, og en liten fonn legger seg langs kanten øverst
function snøPåBildet(x,p,N){x.fillStyle='#f6faff';for(let i=0;i<90;i++){const u=(p*1.25-i/90)*4;if(u<=0)continue;const X=hash(i,31)*N,Y=(.05+hash(i,32)*.9)*N,r=(2+hash(i,33)**2*10)*min(1,u),l=i%3===0?min(1,u*.5)*(26+hash(i,35)*80):0;
    if(l){const g=x.createLinearGradient(0,Y,0,Y+l);g.addColorStop(0,'rgba(240,247,255,.75)');g.addColorStop(1,'rgba(240,247,255,0)');x.fillStyle=g;x.fill(sm([[X-r*.7,Y],[X+r*.7,Y],[X+r*.25+1,Y+l*.6],[X,Y+l],[X-r*.25-1,Y+l*.6]]));x.fillStyle='#f6faff'}
    x.globalAlpha=.5;x.fill(el(X,Y,r*1.35,r*1.25));x.globalAlpha=.9;for(let j=0;j<5;j++){const v=hash(i,40+j)*2*pi,d=r*.6*hash(i,50+j);x.fill(el(X+cos(v)*d,Y+sin(v)*d,r*(.4+.4*hash(i,60+j)),r*(.35+.35*hash(i,70+j))))}x.globalAlpha=1}
  const P=[[0,0]];for(let i=0;i<=12;i++)P.push([i/12*N,p*(9+13*hash(i,36))]);P.push([N,0]);x.fill(poly(P))}
// Fargene drypper videre fra kanten og ned på bakken. Tegnes i målene til staffeliet
const DRYPP=['#1f86a8','#4fa34a','#d2352b','#6a55a8','#ff8a2b','#ff5c8a','#4fa34a','#ffd23c'];
function drypp(q){const p=rent();if(!p)return;q.lineCap='round';DRYPP.forEach((f,i)=>{const x=-25+i*7,l=max(0,p*1.3-(i*.37%1)*.4)*(12+i*5%17);q.strokeStyle=f;q.globalAlpha=.85;q.lineWidth=1.5+i%3*.5;if(l>1){q.beginPath();q.moveTo(x,-76);q.lineTo(x,-76+l);q.stroke()}if(!HIST.tørr){const u=(t*.9+i*.29)%1;q.fillStyle=f;q.fill(el(x,-76+l+(76-l)*u*u,1.3,2))}q.globalAlpha=.55*p;q.fillStyle=f;q.fill(el(x*1.3,2+i%3*2,5+i%3*2,1.6))});q.globalAlpha=1}
// Det figuren bærer: bildet under armen, eller pengene i hånden
function bærerKjøp(q,a,P){if(a.har==='maleri'&&HIST?.bilde){const s=P.vis==='side';q.save();q.translate(P.h[0]+(s?5:0),-100);q.rotate(s?.06:0);q.fillStyle='#8a6238';q.fillRect(-28,-28,56,58);q.drawImage(HIST.bilde,-26,-26,52,54);q.restore()}
  if(a.har==='seddel'){const m=P.n;q.save();q.translate(m[0]+(P.vis==='side'?8:-1),m[1]-5);q.rotate(-.25);for(const v of[.2,0]){q.rotate(v);q.fillStyle='#8c6fb0';q.fillRect(-10,-5.5,20,11);q.fillStyle='#e9def2';q.fillRect(-8.6,-4.2,17.2,8.4);q.fillStyle='#8c6fb0';q.fill(el(3.6,0,2.8,3.2))}q.font='700 5px system-ui';q.textAlign='center';q.fillText('1000',-3.4,1.9);q.restore()}}
Object.assign(HENDER,{maler(){HIST.ren=lagMaleri();HIST.bilde=mk(244,244);HIST.bilde.getContext('2d').drawImage(HIST.ren,0,0);HIST.malt=t-1.6},renner(){HIST.regn=true;HIST.våt=t;HIST.visFra=t;HIST.visTil=11.5},sluttRegn(){HIST.regn=false;HIST.tørr=t},penger(){HIST.r.k.har='seddel'},selg(){HIST.solgt=true;HIST.r.k.har='maleri';HIST.r.a.har='seddel'}});
