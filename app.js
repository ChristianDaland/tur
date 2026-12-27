// Leiren lever: lys etter sol og klokke, to personer og en beagle som finner på ting.
// Verden måles i cm. x=0 er bak på bobilen, y=0 er bakken ved hjulene, og y øker mot oss.
const $=id=>document.getElementById(id),VX0=V.x0/K-BX/K,VX1=(V.x1-BX)/K,VY0=(V.y0-G0)/K,VY1=(V.y1-G0)/K;
const les=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},husk=()=>{try{localStorage.setItem('tur-valg',JSON.stringify(SET))}catch{}};
const BYER={Oslo:[59.91,10.75],Bergen:[60.39,5.32],Trondheim:[63.43,10.4],'Tromsø':[69.65,18.96],København:[55.68,12.57]};
const SET={gjør:'auto',år:'auto',sted:'Oslo',klokke:true,...les('tur-valg',{})};if(!BYER[SET.sted])SET.sted='Oslo';
const AVATAR={mann:{kjønn:'mann',alder:52,hud:'#dda481',øyne:'#5b84a0',hår:'#5b4636',skjegg:'#8d8074',frisyre:'kort',jakke:'#2f5877',tofarge:true,stoff:'skall',genser:'#c9bda6',bukse:'#5c5a4c',sko:'#6d4a30',lue:'#a5452f'},
  dame:{kjønn:'dame',alder:46,hud:'#e6b496',øyne:'#6d5a34',hår:'#7a4a2a',frisyre:'lang',jakke:'#a8412f',stoff:'dun',genser:'#e8ddc8',bukse:'#2f3f5c',sko:'#4b4f56',fregner:true,lue:'#dccfae'}};

// ---- Tid og lys ----
let offset=null,spoler=false;const DAGNR={vinter:[0,15],vår:[4,5],sommer:[6,5],høst:[9,5]};
const minutt=()=>{const d=new Date;return offset??d.getHours()*60+d.getMinutes()+d.getSeconds()/60};
const årstid=()=>{if(ÅRSTID[SET.år])return SET.år;const m=new Date().getMonth();return m===11||m<3?'vinter':m<5?'vår':m<8?'sommer':'høst'};
function sol(m){const n=new Date,d=DAGNR[SET.år]?new Date(n.getFullYear(),...DAGNR[SET.år]):n,[la,lo]=BYER[SET.sted],r=pi/180,N=(d-new Date(d.getFullYear(),0,1))/864e5,de=-23.44*cos((N+10)/365*2*pi)*r,B=(N-81)/365*2*pi,eq=9.87*sin(2*B)-7.53*cos(B)-1.5*sin(B);
  let H=(m+d.getTimezoneOffset()+4*lo+eq)/4-180;H=((H+540)%360)-180;const h=Math.asin(sin(la*r)*sin(de)+cos(la*r)*cos(de)*cos(H*r))/r;return{h,H}}
let LYS={};
function finnLys(m){const s=sol(m),dag=kl(-9,7,s.h),gl=Math.exp(-(((s.h-1.5)/6)**2)),v=årstid()==='vinter';
  const topp=mix(mix('#0a1230','#3f86b5',dag),'#5a5288',gl*.55),bunn=mix(mix('#1d2c55',v?'#cfdfe6':'#cbe2e2',dag),'#ffc07c',gl*.85);
  let amb=mix(mix([56,70,118],[255,253,246],dag),[255,206,160],gl*.5*dag);const lampe=1-kl(.25,.7,dag),sent=m>=1380||m<390;
  return{...s,dag,gl,topp,bunn,amb,lampe,sent,natt:1-dag}}

// ---- Lagene ----
let L=null,D=0,PERS={},HUND=null,s=1,w=0,h=0,dpr=1,klarNå=false;const c=$('c'),g=c.getContext('2d'),akt=mk(1,1),ag=akt.getContext('2d'),tmp=mk(1,1),tg=tmp.getContext('2d');
const pause=()=>new Promise(r=>setTimeout(r,0));let byggNr=0;
async function bygg(){const nr=++byggNr,Å=ÅRSTID[årstid()],vinter=!!Å.snø;klarNå=false;$('vent').hidden=false;$('vent').style.opacity=1;await pause();await pause();
  const d=min(sqrt(3.6e6/((VX1-VX0)*(VY1-VY0))),s*dpr*1.05),steg=[()=>N.fjernt=lagFjernt(d,Å),()=>N.leir=lagLeir(d,Å),()=>N.foran=lagForan(d,Å),()=>lagTing(d),()=>lagRedskap(d*1.4)],N={år:årstid(),t:{}},P={};
  for(const k in AVATAR)steg.push(()=>P[k]=lagPerson({...AVATAR[k],lue:vinter?AVATAR[k].lue:null},min(4,s*dpr*1.4)));steg.push(()=>N.hund=lagHund(min(2,s*dpr*HUND_CM*1.6),.45));
  seed=7;for(const f of steg){f();await pause();if(nr!==byggNr)return}
  L=N;D=d;PERS=P;HUND=N.hund;for(const n of['fjernt','leir','foran'])L.t[n]=mk(L[n].width,L[n].height);lagGlød();lysNr='';klarNå=true;$('vent').style.opacity=0;setTimeout(()=>{if(klarNå)$('vent').hidden=true},800)}
const GLØD={};function lagGlød(){const f=(n,farge,a=1)=>{const q=GLØD[n]=mk(128,128),x=q.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);for(const[p,v]of[[0,1],[.18,.62],[.45,.22],[.75,.05],[1,0]])r.addColorStop(p,rgb(farge,v*a));x.fillStyle=r;x.fillRect(0,0,128,128)};f('varm','#ffb45c');f('ild','#ff6a1c');f('kjerne','#ffb044');f('gul','#ffe9a8');f('blå','#9cc4ff');f('røyk','#e6e6ea',.5);f('sol','#fff0c4');f('mørk','#120c1c',.75);
  GLØD.sky=[0,1,2].map(i=>sprite(260,110,2,130,70,q=>{for(let j=0;j<16;j++){const x=rr(-90,90),b=1-abs(x)/110;blob(q,el(x,-rr(0,34)*b,rr(16,34),rr(9,18)*b+5),'#ffffff',.5,7)}blob(q,el(0,6,92,7),'#b9c4d2',.5,6)}))}
const lk=mk(173,100),lg=lk.getContext('2d');let lysNr='';
function lyskart(q,E,ild){q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.fillStyle=rgb(E.amb);q.fillRect(0,0,173,100);q.globalCompositeOperation='lighter';const S=173/(VX1-VX0);q.setTransform(S,0,0,S,-VX0*S,-VY0*S);
  const lys=(x,y,a,b,f,k)=>{if(k<.02)return;q.save();q.translate(x,y);q.scale(a,b);const r=q.createRadialGradient(0,0,0,0,0,1);r.addColorStop(0,rgb(f,k));r.addColorStop(.35,rgb(f,k*.5));r.addColorStop(1,rgb(f,0));q.fillStyle=r;q.fillRect(-1,-1,2,2);q.restore()};
  const n=E.lampe;if(!E.sent){lys(334,-160,340,270,'#ffc27a',n*.95);lys(316,60,300,80,'#ffb868',n*.6)}else lys(100,-180,120,90,'#ffb060',n*.35);if(ild){lys(615,60,360,260,'#ff9a4c',n);lys(615,85,190,90,'#ffb060',n*.35)}}
function farg(ut,inn,ox,oy,k){const q=ut.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(inn,0,0);q.globalCompositeOperation='multiply';q.setTransform(k,0,0,k,ox,oy);q.imageSmoothingEnabled=true;q.drawImage(lk,VX0,VY0,VX1-VX0,VY1-VY0);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.drawImage(inn,0,0);q.globalCompositeOperation='source-over'}
function fargLag(E,ild){lyskart(lg,E,ild);for(const n of['fjernt','leir','foran']){farg(L.t[n],L[n],-VX0*D,-VY0*D,D);if(n==='fjernt'){const q=L.t[n].getContext('2d');atop(q,()=>{q.fillStyle=rgb(E.bunn,.34);q.fillRect(0,0,L.t[n].width,L.t[n].height)})}}}

// ---- Hva de gjør ----
const PLASS={kaffeM:['kaffe',112,64,1],kaffeD:['sitteKaffe',226,50,1],kode:['kode',424,50,-1],male:['male',-150,76,-1],bålD:['sitteBål',500,84,1],bålM:['rake',738,90,-1],inne:['inne',316,8,1],tur:['tur',-600,112,-1]};
const GJØR={kaffe:{navn:'Morgenkaffe',mann:'kaffeM',dame:'kaffeD'},tur:{navn:'Tur med hunden',mann:'tur',dame:'kaffeD'},jobb:{navn:'Male og lage spill',mann:'kode',dame:'male'},bål:{navn:'Kveld ved bålet',mann:'bålM',dame:'bålD'},kveldskode:{navn:'Spill i mørket',mann:'kode',dame:'bålD'},natt:{navn:'Sove i bobilen',mann:'inne',dame:'inne'}};
function planlagt(m,E){if(GJØR[SET.gjør])return SET.gjør;if(m>=1380||m<420)return'natt';if(m<540)return'kaffe';if(m<600)return'tur';const mørkt=E.dag<.3;if(m>=1200&&m<1260)return'kveldskode';if(mørkt||m>=1080)return'bål';if(m>=720&&m<780)return'kaffe';return m>=990?'tur':'jobb'}
const fs=y=>1.12+.0033*y,A={mann:{n:'mann',x:112,y:64,dir:1},dame:{n:'dame',x:226,y:50,dir:1},hund:{n:'hund',x:20,y:104,dir:1,gjør:'sitte',til:0}};let nå='',t=0,sier=[];
const SIER={mann:['Hei!','Snart ferdig …','Mer kaffe?','Det virker!'],dame:['Hei hei!','For et lys!','Så fint her','Se på vannet!'],hund:['Voff!','Voff voff!','Vov!']};
function send(a,p,straks){const P=PLASS[p];a.plass=p;a.vei=[];if(straks){a.x=P[1];a.y=P[2];a.dir=P[3];return}const f=a.y<100?[[a.x+14*a.dir,118]]:[];if(abs(P[1]-a.x)<70&&abs(P[2]-a.y)<30)a.vei=[[P[1],P[2]]];else a.vei=[...f,[P[1],118],[P[1],P[2]]];a.sluttdir=P[3]}
function nyPlan(G,straks){nå=G;for(const n of['mann','dame'])if(A[n].plass!==GJØR[G][n]||straks)send(A[n],GJØR[G][n],straks);if(straks&&G==='natt')for(const n in A)A[n].borte=true;A.hund.til=0}
function flytt(a,dt,fart){a.går=false;const m=a.vei?.[0];if(!m)return;const dx=m[0]-a.x,dy=m[1]-a.y,d=hypot(dx,dy*1.6),q=fart*dt;a.går=true;a.borte=false;if(abs(dx)>3)a.dir=dx>0?1:-1;if(d<=q){a.x=m[0];a.y=m[1];a.vei.shift();if(!a.vei.length){a.går=false;if(a.sluttdir)a.dir=a.sluttdir}}else{a.x+=dx/d*q;a.y+=dy/d*q}}
function hundeliv(dt){const a=A.hund,M=A.mann,tur=nå==='tur';if(a.svar>t){a.går=false;return}
  if(nå==='natt'){if(!a.borte&&!a.vei?.length){if(hypot(a.x-316,a.y-10)<6)a.borte=true;else a.vei=[[316,118],[316,10]]}a.gjør='stå';flytt(a,dt,95);return}
  if(a.borte&&!(tur&&M.borte)){a.borte=false;a.til=0;if(a.x>200&&a.x<400&&a.y<20)a.vei=[[316,118]]}
  if(tur&&(M.går||M.borte)){a.borte=M.borte;const x=M.x+M.dir*95+sin(t*.5)*22;const dx=x-a.x;a.løper=abs(dx)>150;a.vei=[[x,126]];flytt(a,dt,a.løper?260:110);a.dir=M.dir;a.går=true;return}
  if(a.vei?.length){flytt(a,dt,a.løper?250:85);return}a.går=a.løper=false;if(t<a.til)return;
  const r=Math.random(),bål=nå==='bål'||nå==='kveldskode';
  if(r<.42){a.gjør=['sitte','ligge',bål?'ligge':'snuse','stå'][floor(Math.random()*4)];a.til=t+rand(6,15)}
  else{const nær=Math.random()<.6?A[Math.random()<.5?'mann':'dame']:null,x=bål&&r<.8?rand(400,500):nær&&!nær.borte?nær.x+rand(60,95)*(Math.random()<.5?-1:1):rand(-240,640);a.vei=[[max(-280,min(800,x)),bål&&r<.8?128:rand(92,132)]];a.løper=r>.88;a.sluttdir=0;a.gjør=['sitte','snuse','ligge'][floor(Math.random()*3)];a.til=0;a.neste=1}
  if(a.neste&&!a.vei?.length){a.neste=0;a.til=t+rand(6,14)}}
const rand=(a,b)=>a+(b-a)*Math.random();
function liv(dt,E,m){const G=planlagt(m,E);if(G!==nå)nyPlan(G,!nå||spoler);
  for(const n of['mann','dame']){const a=A[n];if(a.svar>t){a.går=false;continue}flytt(a,dt,78);if(!a.vei?.length){if(a.plass==='inne')a.borte=true;if(a.plass==='tur'){if(!a.borte){a.borte=true;a.hjem=t+7}else if(t>a.hjem){a.vei=[[250,118],[-600,118]];a.sluttdir=-1}}}}
  hundeliv(dt)}

// ---- Maleriet: strøkene henter fargene fra landskapet slik det ser ut nå ----
const MAL={c:mk(122,122),p:0,ferdig:[],kø:null};
function motiv(E){const q=mk(122,122),x=q.getContext('2d'),k=122/270;himmel(x,122,122,E,122*.62,true);x.setTransform(k,0,0,k,470*k,262*k);x.fillStyle=rgb(mix(E.bunn,'#4f8a92',.55));x.fillRect(-480,-118,300,66);for(const n of['fjernt','leir']){x.drawImage(L.t[n],VX0,VY0,VX1-VX0,VY1-VY0)}
  const d=x.getImageData(0,0,122,122).data,l=[];for(let i=0;i<1500;i++){const f=i/1500,X=Math.random()*122,Y=Math.random()*122,j=(floor(Y)*122+floor(X))*4;l.push([X,Y,lerp(11,1.6,f**.5),[d[j],d[j+1],d[j+2]].map((v,q,l)=>v*(q?l.f:l.f=rand(.86,1.16))),rand(-.5,.5)])}return l}
function mal(dt,E){if(!lysNr||A.dame.plass!=='male'||A.dame.går||A.dame.vei?.length||E.dag<.12)return;const x=MAL.c.getContext('2d');if(!MAL.kø){MAL.kø=motiv(E);MAL.p=0;x.fillStyle='#f3eee2';x.fillRect(0,0,122,122);x.strokeStyle='rgba(70,64,60,.5)';x.lineWidth=.8;for(const y of[52,58,76]){x.beginPath();for(let i=0;i<=122;i+=6)x.lineTo(i,y+sin(i*.13+y)*5);x.stroke()}}
  const før=floor(MAL.p*1500);MAL.p=min(1,MAL.p+dt/150);x.lineCap='round';for(let i=før;i<floor(MAL.p*1500);i++){const[X,Y,b,f,v]=MAL.kø[i];x.strokeStyle=rgb(f,.88);x.lineWidth=b;x.beginPath();x.moveTo(X-cos(v)*b,Y-sin(v)*b);x.lineTo(X+cos(v)*b,Y+sin(v)*b);x.stroke()}
  if(MAL.p>=1){MAL.vent=(MAL.vent||0)+dt;if(MAL.vent>12){const f=mk(122,122);f.getContext('2d').drawImage(MAL.c,0,0);MAL.ferdig=[f,...MAL.ferdig].slice(0,3);MAL.vent=0;MAL.kø=null}}}

// ---- Tegning ----
function himmel(q,W,H,E,hor,enkel){let r=q.createLinearGradient(0,0,0,hor);r.addColorStop(0,rgb(E.topp));r.addColorStop(1,rgb(E.bunn));q.fillStyle=r;q.fillRect(0,0,W,H);if(enkel)return;
  if(E.natt>.35){q.fillStyle='#fff';for(let i=0;i<150;i++){const a=sin(i*127.1)*43758.5,b=sin(i*311.7)*24634.6,x=(a-floor(a))*W,y=(b-floor(b))*hor*.9;q.globalAlpha=(E.natt-.35)*1.4*(.35+.6*abs(sin(i*7)))*(.8+.2*sin(t*1.3+i));const z=.6+abs(sin(i*3.3))*.9;q.fillRect(x,y,z,z)}q.globalAlpha=1}
  const x=W*(.5+E.H/180*(E.h>-6?.62:.4)),y=hor-(E.h/58)*hor*1.05,R=min(W,H);q.globalCompositeOperation='screen';if(E.h>-7){q.globalAlpha=min(1,.5+.5*E.dag);q.drawImage(GLØD.sol,x-R*.7,y-R*.7,R*1.4,R*1.4);q.globalAlpha=1;if(E.h>-2){r=q.createRadialGradient(x,y,0,x,y,26);r.addColorStop(0,'#fffef4');r.addColorStop(.6,rgb(mix('#fff6d8','#ffd08a',E.gl)));r.addColorStop(1,'rgba(255,220,150,0)');q.fillStyle=r;q.beginPath();q.arc(x,y,26,0,2*pi);q.fill()}}q.globalCompositeOperation='source-over';
  if(E.dag<.5){const f=((Date.now()/864e5-10962.76)%29.53059)/29.53059,mx=W*(.22+.56*(((minutt()/60+8)%24)/16)),my=hor*.24;if(mx<W*1.05){q.globalAlpha=1-E.dag*2;q.save();q.translate(mx,my);q.fillStyle='rgba(120,136,180,.35)';q.beginPath();q.arc(0,0,15,0,2*pi);q.fill();q.fillStyle='#f6f0d8';const v=f<.5,b=cos(f*2*pi)*15;q.beginPath();q.arc(0,0,15,v?-pi/2:pi/2,v?pi/2:pi*1.5);q.ellipse(0,0,abs(b),15,0,v?pi/2:-pi/2,v?-pi/2:pi/2,b>0);q.fill();q.restore();q.globalAlpha=1}}
  for(let i=0;i<4;i++){const S=GLØD.sky[i%3],z=(.8+.25*i)*max(.8,W/900),X=((i*.37*W+t*(1.6+i*.5))%(W+280*z))-140*z,Y=hor*(.2+.12*i);q.globalAlpha=lerp(.1,.8,E.dag);S.sett(q,X,Y,z)}q.globalAlpha=1;}
const KAM={x:200,fra:0,sist:0,mål:null};
function kamera(dt){const W=w/s,b=VX1-VX0;if(W>=b){KAM.x=(VX0+VX1)/2;return}if(KAM.hånd>t)return;if(!KAM.mål||t>KAM.sist||A[KAM.mål]?.borte){const l=['mann','dame','hund'].filter(n=>!A[n].borte&&n!==KAM.mål);KAM.mål=l[floor(Math.random()*l.length)]||null;KAM.sist=t+rand(14,24)}
  const a=A[KAM.mål],x=a?a.x+a.dir*W*.1:180;KAM.x+=(max(VX0+W/2,min(VX1-W/2,x))-KAM.x)*min(1,dt*.8);KAM.x=max(VX0+W/2,min(VX1-W/2,KAM.x))}
const glød=(n,x,y,r,a)=>{g.globalAlpha=a;g.drawImage(GLØD[n],x-r,y-r,r*2,r*2)};
function flamme(q,x,y,z){q.save();q.translate(x,y);q.scale(z,z);q.globalCompositeOperation='lighter';for(let i=0;i<34;i++){const f=(t*(.95+.3*abs(sin(i*5)))+i*.618)%1,b0=sin(i*2.4),X=b0*17*(1-f*.85)+sin(t*4+i*1.3)*3.4*f,H=(46-20*abs(b0)),Y=-6-f*H,b=(11-abs(b0)*3)*(1-f*.8),u=b*(1.5+f*1.1);q.globalAlpha=min(1,f*6)*(1-f)*.62;q.drawImage(GLØD[f<.32?'kjerne':'ild'],X-b,Y-u,b*2,u*2)}q.globalAlpha=1;
  for(let i=0;i<8;i++){const f=(t*.5+i*.37)%1;q.fillStyle=`rgba(255,190,90,${(1-f)*.9})`;q.beginPath();q.arc(sin(i*9+t)*16*(.4+f),-20-f*100,.55,0,2*pi);q.fill()}q.restore()}
const damp=(q,x,y,z,k=1)=>{for(let i=0;i<4;i++){const f=(t*.33+i/4)%1,r=(3+f*8)*z;q.globalAlpha=(1-f)*f*1.6*k;q.drawImage(GLØD.røyk,x+sin(t*.9+i*2+f*3)*3*z-r,y-f*26*z-r,r*2,r*2)}q.globalAlpha=1};
const blend={},skygger=[];
function stilling(a){const S=PLASS[a.plass]?.[0],N=a.går?'gå':a.svar>t&&a.borte?'stå':STILL[S]?S:'stå';let P=STILL[N](t+(a.n==='dame'?3.7:0));if(a.svar>t)P=vink(P,t);
  if(a.n==='dame'&&MAL.vent&&S==='male')P.u='latter';const F=blend[a.n],k=a.går?.5:.16;if(F&&F.vis===P.vis&&!!F.sitter===!!P.sitter){for(const q of['h','n','f','fn','ff'])P[q]=P[q].map((v,i)=>lerp(F[q][i],v,k));P.l=lerp(F.l,P.l,k)}blend[a.n]=P;if(!P.u&&(t+(a.n==='dame'?1.3:0))%4.3<.13)P.u='blunk';return P}
function person(q,a,E){if(a.borte)return;const f=fs(a.y);q.save();q.translate(a.x,a.y);q.scale(f*a.dir,f);const P=stilling(a);skygger.push([a,P.sitter?-10:-34,-9,P.sitter?70:68,18]);tegnPerson(q,PERS[a.n],P);
  if(P.hn==='kopp'||P.hf==='kopp'){const m=P.hn==='kopp'?P.n:P.f;damp(q,m[0]+(P.vis==='side'?8:-6),m[1]-10,.9,1.3)}if(L.år==='vinter'){const u=(t+(a.n==='dame'?1.6:0))%3.4;if(u<1.3){const r=3+u*6;q.globalAlpha=.55*(1-u/1.3);q.drawImage(GLØD.røyk,(P.vis==='side'?12:4)+u*9+P.h[0]-r,P.h[1]-65-u*3-r,r*2,r*2);q.globalAlpha=1}}q.restore()}
function hund(q){const a=A.hund;if(a.borte)return;const f=fs(a.y);let P,hopp=0;if(a.svar>t){P=HUNDSTILL.stå(t);P.u=sin(t*14)>0?'bjeff':'';P.hode=-.15+sin(t*14)*.06;P.hale=sin(t*20)*.4;hopp=abs(sin(t*7))*9}else P=HUNDSTILL[a.går?(a.løper?'løpe':'gå'):a.gjør](t);
  q.save();q.translate(a.x,a.y);q.scale(f*a.dir,f);skygger.push([a,-36,-6,72,12]);q.translate(0,-hopp);tegnHund(q,HUND,P);q.restore()}
function ting(q,c,x,y,dir=1){c.sett(q,x,y,fs(y),dir<0)}
function draw(dt){const m=minutt(),E=LYS=finnLys(m);t+=dt;liv(dt,E,m);mal(dt,E);kamera(dt);
  const ild=(nå==='bål'||nå==='kveldskode'),nr=[...E.amb,...E.bunn].map(v=>Math.round(v/4)).join()+floor(E.lampe*20)+E.sent+ild;if(nr!==lysNr){lysNr=nr;fargLag(E,ild)}
  const k=s*dpr,ox=(w/2-KAM.x*s)*dpr,oy=(h-VY1*s)*dpr,verden=q=>q.setTransform(k,0,0,k,ox,oy),hor=(oy/dpr)-118*s;
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';himmel(g,w,h,E,hor);
  verden(g);const is=L.år==='vinter';let r=g.createLinearGradient(0,-118,0,-54);r.addColorStop(0,rgb(mix(E.bunn,E.amb,.15)));r.addColorStop(1,rgb(is?mix(E.amb.map(v=>v*.9),'#b8cede',.3).map((v,i)=>v*E.amb[i]/255):mix(mix(E.bunn,E.topp,.6),[40,80,90].map((v,i)=>v*E.amb[i]/255),.45)));g.fillStyle=r;g.fillRect(VX0,-118.5,580,66);
  const lag=n=>g.drawImage(L.t[n],VX0,VY0,VX1-VX0,VY1-VY0);lag('fjernt');
  if(!is){const sx=(w*(.5+E.H/180*.62)-w/2)/s+KAM.x;for(let i=0;i<90;i++){const q=(i*.6180339)%1,y=-116+58*q,x=VX0+((i*83.7+t*(2+q*3))%575),nær=abs(x-sx)<20+q*40&&E.h>-3;g.fillStyle=rgb(nær?mix('#fff6d0','#ffc880',E.gl):mix(E.bunn,'#ffffff',.3),(nær?.75:.2)*(.5+.5*sin(t*1.8+i*2.1)));g.beginPath();g.ellipse(x,y,2+q*9,.25+q*.5,0,0,2*pi);g.fill()}}
  lag('leir');
  // Figurer og ting tegnes for seg, og får samme lys som leiren
  if(akt.width!==c.width||akt.height!==c.height)for(const x of[akt,tmp]){x.width=c.width;x.height=c.height}ag.setTransform(1,0,0,1,0,0);ag.clearRect(0,0,akt.width,akt.height);verden(ag);ag.lineCap=ag.lineJoin='round';
  const dør=!E.sent||[A.mann,A.dame,A.hund].some(a=>!a.borte&&abs(a.x-316)<60&&a.y<100);if(dør)TING.dør.sett(ag,0,0);
  const kø=[[38,()=>ting(ag,TING.stolB,226,50)],[38,()=>ting(ag,TING.stolB,424,50,-1)],[47,()=>{ting(ag,TING.bord,326,47);if(nå==='jobb'||nå==='kveldskode'){const f=fs(47);TING.laptop.sett(ag,356,47-62*f,f)}}],[57,()=>ting(ag,TING.stolF,226,50)],[57,()=>ting(ag,TING.stolF,424,50,-1)],[70,()=>ting(ag,TING.stokk,497,78)],[85,()=>{ting(ag,TING.bål,615,85)}],
    [68,()=>{ag.save();ag.translate(-222,70);const f=fs(70);ag.scale(f,f);TING.staffeli.sett(ag,0,0);if(MAL.kø)ag.drawImage(MAL.c,-29.5,-136,58,60.5);else{ag.fillStyle='#f3eee2';ag.fillRect(-29.5,-136,58,60.5)}ag.restore()}],[12,()=>MAL.ferdig.forEach((f,i)=>{const x=[-2,44,190][i];ag.save();ag.translate(x,14);ag.transform(1,0,-.08,1,0,0);ag.fillStyle='#8a6238';ag.fillRect(-2,-43,42,43);ag.drawImage(f,0,-41,38,39);ag.restore()})],
    [A.mann.y+(A.mann.plass==='kode'?0:0),()=>person(ag,A.mann,E)],[A.dame.y,()=>person(ag,A.dame,E)],[A.hund.y,()=>hund(ag)]].sort((a,b)=>a[0]-b[0]);for(const q of kø)q[1]();
  for(const[a,...q]of skygger.splice(0)){const f=fs(a.y);g.save();g.translate(a.x,a.y);g.scale(f*a.dir,f);g.globalAlpha=.6;g.drawImage(GLØD.mørk,...q);g.restore()}
  farg(tmp,akt,ox,oy,k);
  // varm kant på siden mot solen eller bålet
  const kant=(dx,dy,f,a)=>{if(a<.05)return;ag.setTransform(1,0,0,1,0,0);ag.globalCompositeOperation='destination-out';ag.drawImage(akt,dx,dy);ag.drawImage(akt,dx,dy);ag.drawImage(akt,dx*.5,dy*.5);ag.globalCompositeOperation='source-in';ag.fillStyle=rgb(f);ag.fillRect(0,0,akt.width,akt.height);ag.globalCompositeOperation='source-over';g.globalCompositeOperation='screen';g.globalAlpha=a;g.drawImage(akt,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'};
  g.setTransform(1,0,0,1,0,0);g.drawImage(tmp,0,0);const sd=E.H<0?1:-1;if(E.dag>.15)kant(sd*k*1.1,k*.7,mix('#fff4d6','#ffb765',E.gl),.28+.5*E.gl);else if(ild)kant(-k*1.1,k*.4,'#ff9a48',.5);
  verden(g);if(ild)flamme(g,615,85,fs(85)*1.45);else if(E.dag>.1)damp(g,615,70,3,.35);if(nå!=='natt')damp(g,300,47-92*fs(47),1.1);
  lag('foran');
  // lys i mørket
  g.globalCompositeOperation='lighter';const n=E.lampe,fl=.9+.06*sin(t*9)+.05*sin(t*23);if(n>.02){const vindu=(x,y,a,b,f)=>{const r=g.createLinearGradient(x,y,x,y+b);r.addColorStop(0,`rgba(255,206,120,${f})`);r.addColorStop(1,`rgba(214,130,50,${f*.75})`);g.globalAlpha=1;g.fillStyle=r;g.beginPath();g.roundRect(x,y,a,b,6);g.fill()};
    if(!E.sent){vindu(46,-214,112,62,n*.72);vindu(392,-212,104,58,n*.72);if(dør){glød('varm',316,-150,120,n*.35)}for(const[x,y]of LYSPÆRER){glød('gul',x,y,5,n);glød('varm',x,y,24,n*.6)}}else{vindu(46,-214,112,62,n*.16)}
    if(nå==='kveldskode'&&!A.mann.går)glød('blå',372,-60,80,n*.55)}
  else for(const[x,y]of LYSPÆRER)glød('gul',x,y,4,.5*(1-E.sent));
  if(ild){glød('ild',615,55,190*fl,.14+.22*n);glød('varm',615,62,70*fl,.12+.14*n)}g.globalAlpha=1;
  if(E.gl*E.dag>.12&&E.h>0){g.setTransform(dpr,0,0,dpr,0,0);const x=w*(.5+E.H/180*.62),y=hor-(E.h/58)*hor;g.globalAlpha=E.gl*.3;g.drawImage(GLØD.varm,x-w*.8,y-w*.8,w*1.6,w*1.6);g.globalAlpha=1}
  g.globalCompositeOperation='source-over';g.setTransform(dpr,0,0,dpr,0,0);
  if(nå==='natt'&&A.mann.borte){verden(g);g.font='700 13px system-ui';g.fillStyle='#dfe6ff';for(let i=0;i<3;i++){const f=(t*.22+i/3)%1;g.globalAlpha=sin(f*pi)*.8;g.fillText('z',120+f*24+sin(f*7)*4,-222-f*46)}g.globalAlpha=1;g.setTransform(dpr,0,0,dpr,0,0)}
  sier=sier.filter(q=>q.til>t);g.font='600 16px system-ui,sans-serif';g.textAlign='center';for(const q of sier){const a=A[q.a];if(a.borte)continue;const f=fs(a.y),x=max(60,min(w-60,ox/dpr+a.x*s)),y=oy/dpr+(a.y-(q.a==='hund'?72:(PLASS[a.plass]?.[0]||'').startsWith('sitte')||a.plass==='kode'?152:194)*f)*s,b=g.measureText(q.tekst).width/2+13;g.globalAlpha=min(1,(q.til-t)*3);g.fillStyle='rgba(255,253,246,.95)';g.beginPath();g.roundRect(x-b,y-24,b*2,32,16);g.moveTo(x-6,y+7);g.lineTo(x,y+15);g.lineTo(x+6,y+7);g.fill();g.fillStyle='#22302f';g.fillText(q.tekst,x,y-2);g.globalAlpha=1}}

// ---- Skjerm, berøring og valg ----
let maksTetthet=2,treg=0,antall=0; // blir bildene for trege, tegnes de litt grovere
function mål(){dpr=min(devicePixelRatio||1,maksTetthet);w=innerWidth;h=innerHeight;s=max(h/800,w/(VX1-VX0));c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);return s*dpr}
let bygdFor=0,vent;addEventListener('resize',()=>{const q=mål();clearTimeout(vent);vent=setTimeout(()=>{if(q>bygdFor*1.25||q<bygdFor*.6){bygdFor=q;bygg()}},300)});
let ned=null;c.addEventListener('pointerdown',e=>{ned={x:e.clientX,k:KAM.x,flyttet:false};c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(!ned)return;const d=e.clientX-ned.x;if(abs(d)>8)ned.flyttet=true;if(ned.flyttet){const W=w/s;if(W<VX1-VX0)KAM.x=max(VX0+W/2,min(VX1-W/2,ned.k-d/s));KAM.hånd=t+20}});
function svar(n){const a=A[n];a.svar=t+2.6;sier=[...sier.filter(q=>q.a!==n),{a:n,tekst:SIER[n][floor(Math.random()*SIER[n].length)],til:t+2.6}]}
c.addEventListener('pointerup',e=>{if(ned&&!ned.flyttet){const X=(e.clientX-w/2)/s+KAM.x,Y=VY1-(h-e.clientY)/s;for(const n of['hund','dame','mann']){const a=A[n],f=fs(a.y);if(!a.borte&&abs(X-a.x-(n==='hund'?0:a.dir*10))<(n==='hund'?48:38)*f&&Y<a.y+14&&Y>a.y-(n==='hund'?68:182)*f){svar(n);break}}}ned=null});c.addEventListener('pointercancel',()=>ned=null);
const fyll=(id,l)=>{for(const[v,n]of l)$(id).add(new Option(n,v));$(id).value=SET[id];$(id).onchange=()=>{SET[id]=$(id).value;husk();if(id==='år')bygg()}};
fyll('gjør',[['auto','Følg døgnet'],...Object.entries(GJØR).map(([k,v])=>[k,v.navn])]);fyll('år',[['auto','Følg kalenderen'],['vår','Vår'],['sommer','Sommer'],['høst','Høst'],['vinter','Vinter']]);fyll('sted',Object.keys(BYER).map(k=>[k,k]));
$('klokke').checked=SET.klokke;$('klokke').onchange=()=>{SET.klokke=$('klokke').checked;husk()};
const vis=på=>{$('panel').hidden=!på;$('valg').setAttribute('aria-expanded',på);(på?$('lukk'):$('valg')).focus()};$('valg').onclick=()=>vis($('panel').hidden);$('lukk').onclick=()=>vis(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('panel').hidden)vis(false)});
const spol=på=>{spoler=på;if(på&&offset===null)offset=minutt();$('spol').setAttribute('aria-pressed',på)};$('t').oninput=()=>{spol(false);offset=+$('t').value};$('nå').onclick=()=>{spol(false);offset=null};$('spol').onclick=()=>spol(!spoler);
let sist=0,tekst='';function løkke(ts){requestAnimationFrame(løkke);const dt=min(.05,(ts-sist)/1000||0);sist=ts;if(!klarNå){treg=antall=0;return}treg+=dt;if(++antall===90){if(treg/90>.036&&dpr>1){maksTetthet=max(1,dpr-.5);mål()}treg=antall=0}if(spoler)offset=(offset+dt*24)%1440;if(L.år!==årstid()){bygg();return}draw(dt);
  const m=floor(minutt()),x=String(floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');if(x!==tekst){tekst=x;$('tid').textContent=x;$('tv').textContent=x;$('t').value=m}$('tid').hidden=!SET.klokke}
let lås=null;const våken=async()=>{try{if(document.visibilityState==='visible'&&(!lås||lås.released))lås=await navigator.wakeLock.request('screen')}catch{}};document.addEventListener('visibilitychange',våken);c.addEventListener('pointerup',våken);
bygdFor=mål();bygg();requestAnimationFrame(løkke);
