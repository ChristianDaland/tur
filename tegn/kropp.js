// Personene bygges av løse deler som tegnes én gang, og settes sammen på nytt i hvert bilde.
// Mål i cm. Bakken er y=0, og personen ser mot høyre i halvprofil (side) eller mot oss (front).
const OVER=25.5,UNDER=24.5,LÅR=41,LEGG=40;
// Et ledd: skyggen legges på en lengre form, så endene møtes uten kant
function leddel(k,L,a,b,mal,mjuk){const m=max(a,b)+5;return sprite(m*2,L+m*2+16,k,m,m,g=>{const p=q=>tube([[0,-q,a],[0,L*.5,(a+b)/2],[0,L+q,b]]);
  vol(g,l=>mal(l,p(12)),{r:4.4,d:.5,l:.26});g.globalCompositeOperation='destination-in';g.fill(p(0));if(mjuk){g.globalCompositeOperation='destination-out';blob(g,el(0,-a*1.02,a*1.25,a*.72),'#000',1,1.6)}})}
const HODER=['','blunk','latter','undring','ned'];
function lagPerson(A,k){
  const dame=A.kjønn==='dame',b=dame?.86:1,z=dame?.87:1,J=A.jakke,B=A.bukse,dun=A.stoff==='dun',D={A,b,z,dame};
  const erme=(L,mansjett)=>(l,p)=>{l.fillStyle=rgb(J);l.fill(p);atop(l,()=>{korn(l,p,dun?.05:.12,.3);
    if(dun)for(let y=-3;y<L+8;y+=6){fold(l,[[-9,y],[0,y+1.4],[9,y]],.8,'#000',.5,.6);fold(l,[[-9,y+2.2],[9,y+2.4]],1.3,'#fff',.16,1)}
    else{if(!mansjett)blob(l,rect(-12,-14,24,22),mix(J,'#0b1626',.55),A.tofarge?.5:0,.8);for(const q of mansjett?[1,5]:[L-5,L-1])fold(l,[[-6,q],[0,q+1.8],[6,q-.5]],1.1,'#000',.3,.8);fold(l,[[-2.6,4],[-2.6,L-4]],2,'#fff',.14,1.7)}
    if(mansjett){l.strokeStyle=rgb(tone(J,.5));l.lineWidth=.6;l.stroke(poly([[-8,L-2],[8,L-2]],false))}})};
  D.over=leddel(k,OVER,6.7*z,5.8*z,erme(OVER),false);D.overMyk=leddel(k,OVER,6.7*z,5.8*z,erme(OVER),true);D.under=leddel(k,UNDER,5.8*z,4.5*z,erme(UNDER,1));
  const stoff=(L,ned)=>(l,p)=>{l.fillStyle=rgb(B);l.fill(p);atop(l,()=>{korn(l,p,.16,.3);for(const q of ned?[2,L-13,L-8,L-3]:[L-4,L])fold(l,[[-7,q],[0,q+2],[7,q-.5]],1.1,'#000',.3,.8);fold(l,[[-2,4],[-2,L-5]],3,'#fff',.1,2)})};
  D.lår=leddel(k,LÅR,9.4*z,6.8*z,stoff(LÅR));D.legg=leddel(k,LEGG-4,6.8*z,5.8*z,stoff(LEGG-4,1));
  D.skoS=sprite(44,26,k,12,20,g=>sko(g,0,0,true,A.sko));D.skoF=sprite(24,26,k,12,20,g=>sko(g,0,0,false,A.sko));
  for(const[n,t]of[['løs','løs'],['grep','grep']])D[n]=sprite(30,34,k,15,8,g=>n==='grep'?hånd(g,0,1.5,pi/2,A.hud,t,.9):hånd(g,0,0,0,A.hud,t,.84));
  const mal=(side)=>sprite(56,80,k,28,72,g=>vol(g,l=>{ // overkropp, festet i hoften
    const Y=y=>y+90,h=8,p=side?sm([[-7,-147],[-13.5,-142],[-16.5,-133],[-16,-118],[dame?-13.4:-14.8,-106],[-15.5,-93],[-16,-82],[0,-80.5],[15,-82],[15.6,-94],[dame?13.4:15,-107],[16.5,-121],[15.5,-134],[11,-143],[7,-147],[0,-148.5]].map(q=>[q[0]*b,Y(q[1])])):
      spegl((dame?[[0,-148],[9,-146],[13.4,-142.6],[16,-135],[15,-122],[13.2,-108],[15.4,-94],[17,-82],[10,-81],[0,-80.5]]:[[0,-148],[10,-146.5],[16,-143],[19.6,-136],[19,-120],[17.6,-106],[18,-94],[18.6,-82],[11,-81],[0,-80.5]]).map(q=>[q[0],Y(q[1])]));
    const X=side?[4.5*b,7*b]:[0,0];l.fillStyle=rgb(J);l.fill(p);atop(l,()=>{korn(l,p,dun?.05:.12,.3);
      if(dun)for(let y=-137;y<-82;y+=6.6){fold(l,[[-24,Y(y)],[-9,Y(y+1.4)],[X[0],Y(y+.4)],[12,Y(y+1.4)],[24,Y(y)]],1,'#000',.5,.7);fold(l,[[-24,Y(y+2.4)],[24,Y(y+2.8)]],1.8,'#fff',.17,1.2)}
      else{blob(l,poly([[-24,Y(-152)],[24,Y(-152)],[24,Y(-127)],[-24,Y(-127)]]),mix(J,'#0b1626',.55),A.tofarge?.55:0,.4);for(const s of[-1,1]){fold(l,[[s*15,Y(-124)],[s*12,Y(-108)]],2.2,'#000',.24,1.8);fold(l,[[s*17,Y(-103)],[s*9,Y(-99)]],1.6,'#000',.26,1.2);l.strokeStyle=rgb(tone(J,.55),.9);l.lineWidth=.8;const q=side?(s<0?-8:12.4):s*13;l.stroke(ln([[q+s*1.6,Y(-101)],[q-s*1.6,Y(-88)]]))}}
      fold(l,[[X[0],Y(-146)],[X[1],h+2]],1.8,'#000',.4,.8);l.strokeStyle='#d6d2c8';l.setLineDash([.6,.5]);l.lineCap='butt';l.lineWidth=.9;l.stroke(poly([[X[0],Y(-146)],[X[1],h+2]],false));l.setLineDash([]);l.strokeStyle=rgb(tone(J,.6));l.lineWidth=.5;l.stroke(ln([[-24,h-2.4],[0,h-1.4],[24,h-2.4]]))})},{r:6.5,d:.46,l:.3}));
  D.kroppS=mal(true);D.kroppF=mal(false);
  D.krage=sprite(34,30,k,17,20,g=>{const Y=y=>y+142;vol(g,l=>{l.fillStyle=rgb(A.genser);l.fill(sm([[-6.6*b,Y(-150)],[0,Y(-147)],[6.6*b,Y(-150)],[7.6*b,Y(-145)],[0,Y(-139)],[-7.6*b,Y(-145)]]));atop(l,()=>{for(let x=-9;x<9;x+=.9)fold(l,[[x,Y(-155)],[x*.8,Y(-138)]],.25,'#000',.35,.15)})},{r:1.8,d:.5,l:.2});
    for(const s of[-1,1])vol(g,l=>{l.fillStyle=rgb(tone(J,1.04));l.fill(sm([[s*6.8*b,Y(-151)],[s*9*b,Y(-149.6)],[s*11*b,Y(-144)],[s*5,Y(-137.6)],[s*.7,Y(-138.4)],[s*4.4*b,Y(-145)]]))},{r:2.4,d:.45,l:.35,drop:.8})});
  D.hode={};const s=dame?.243:.252;
  for(const side of[0,1])for(const u of HODER)D.hode[side+u]=sprite(30,46,k,15,24,g=>{g.scale(s,s);ansikt(g,{...A,vend:side?9:2.5,uttrykk:u})});
  return D}
const REDSKAP={};
function lagRedskap(k){REDSKAP.kopp=sprite(20,20,k,10,10,g=>kopp(g,0,0,'#2f5d57'));REDSKAP.pensel=sprite(8,30,k,4,22,g=>{g.lineWidth=.9;g.strokeStyle='#b9824a';g.stroke(poly([[0,5],[0,-12]],false));g.lineWidth=1.3;g.strokeStyle='#c9ccd0';g.stroke(poly([[0,-12],[0,-15]],false));g.fillStyle='#3a6f8f';g.fill(sm([[-.8,-15],[.8,-15],[0,-19.5]]))});
  REDSKAP.palett=sprite(36,24,k,18,12,g=>{vol(g,l=>{l.fillStyle='#c99a62';l.fill(sm([[-15,0],[-9,-7],[3,-8],[14,-4],[15,3],[6,7],[-6,7]]))},{r:2,d:.4,l:.4});['#c8432f','#e6b23c','#3a7a55','#3a6f9f','#efe9dc','#6b4a8a'].forEach((f,i)=>{g.fillStyle=f;g.fill(el(-9+i*4,-3.4+sin(i*2)*1.6,1.8,1.3))})});
  REDSKAP.pinne=sprite(12,90,k,6,20,g=>{g.lineCap='round';g.lineWidth=2;g.strokeStyle='#5a3d28';g.stroke(ln([[0,-16],[1,20],[-1,64]]));g.lineWidth=.6;g.strokeStyle='rgba(255,220,170,.4)';g.stroke(ln([[-.6,-14],[.4,20],[-1.6,60]]))})}
const sett=(g,c,x,y,a=0,fx=1,s=1)=>{g.save();g.translate(x,y);if(a)g.rotate(a);c.sett(g,0,0,s,fx<0);g.restore()};
// P: vis, h (hofte), l (lener), n og f (nær og fjern hånd), fn og ff (føtter), u (uttrykk), hn og hf (det hendene holder)
function tegnPerson(g,D,P){
  const{b}=D,s=P.vis==='side',H=P.h,vri=(x,y)=>{y+=90;return[H[0]+x*cos(P.l)-y*sin(P.l),H[1]+x*sin(P.l)+y*cos(P.l)]};
  const lem=(A,M,l1,l2,d,p1,p2)=>{const[K,E]=ledd(A,M,l1,l2,d);sett(g,p1,A[0],A[1],atan2(K[1]-A[1],K[0]-A[0])-pi/2);const v=atan2(E[1]-K[1],E[0]-K[0])-pi/2;sett(g,p2,K[0],K[1],v);return[E,v]};
  const arm=nær=>{const best=K=>K[1]+(s?-.35:nær?-.6:.6)*K[0];const A=vri((s?(nær?-5:9):(nær?-15.4:15.4))*b,-136+(D.dame?1:0)),M=nær?P.n:P.f,ting=nær?P.hn:P.hf,[K,E]=[1,-1].map(q=>ledd(A,M,OVER,UNDER,q)).sort((p,q)=>best(q[0])-best(p[0]))[0],v=atan2(E[1]-K[1],E[0]-K[0])-pi/2,foran=s?nær:P[nær?'nf':'ff_'];
    if(!ting)sett(g,D.løs,E[0],E[1],v,s?1:nær?1:-1);sett(g,foran?D.overMyk:D.over,A[0],A[1],atan2(K[1]-A[1],K[0]-A[0])-pi/2);
    if(ting==='kopp')REDSKAP.kopp.sett(g,E[0]+(s?8:nær?6:-6),E[1]-3,1,!s&&!nær);if(ting==='pensel')sett(g,REDSKAP.pensel,E[0]+6,E[1]-2,P.pa??.9);if(ting==='palett')sett(g,REDSKAP.palett,E[0]+9,E[1]-3,-.15);if(ting==='pinne')sett(g,REDSKAP.pinne,E[0]+4,E[1],-.95);
    if(ting)sett(g,D.grep,E[0],E[1],v);sett(g,D.under,K[0],K[1],v)};
  const bein=nær=>{const A=[H[0]+(s?(nær?-2.5:3):(nær?-7.5:7.5))*b,H[1]],F=nær?P.fn:P.ff,[K]=ledd(A,F,LÅR,LEGG,s?-1:nær?.4:-.4);const sk=s?D.skoS:D.skoF,vf=P.tå?.[nær?0:1]||0;sett(g,sk,F[0],F[1]+9,vf);
    sett(g,D.lår,A[0],A[1],atan2(K[1]-A[1],K[0]-A[0])-pi/2);sett(g,D.legg,K[0],K[1],atan2(F[1]-K[1],F[0]-K[0])-pi/2)};
  const kropp=()=>sett(g,s?D.kroppS:D.kroppF,H[0],H[1],P.l),hode=()=>{const q=vri((s?2.4:0),-163.6+(D.dame?1.4:0)),k=vri(s?1.6:0,-142);sett(g,D.hode[(s?1:0)+(P.u||'')],q[0],q[1],P.l*.4+(P.hr||0));sett(g,D.krage,k[0],k[1],P.l)};
  if(s){arm(false);if(P.sitter){kropp();bein(false);bein(true);hode()}else{bein(false);bein(true);kropp();hode()}arm(true)}
  else{if(!P.nf)arm(true);if(!P.ff_)arm(false);bein(true);bein(false);kropp();hode();if(P.nf)arm(true);if(P.ff_)arm(false)}
}
// Stillingene. t er sekunder, og tall mellom to stillinger glir over i hverandre
const STILL={
  stå:t=>({vis:'front',h:[0,-90+sin(t*1.5)*.3],l:0,n:[-20,-88],f:[20,-88],fn:[-9.5,-9],ff:[9.5,-9]}),
  gå:(t,D,fart=1)=>{const p=t*6.2*fart,f=q=>{const c=cos(q),s=sin(q);return[c*21,-9-max(0,-s)*9]},v=q=>(-sin(q)>0?-.34*cos(q-.5):cos(q)>.6?-.22:cos(q)<-.6?.3:0);return{vis:'side',h:[0,-88.5+abs(sin(p))*-1.8+1],l:.05,n:[-4-cos(p)*17,-88-abs(cos(p))*3],f:[9+cos(p)*17,-88-abs(cos(p))*3],fn:f(p),ff:f(p+pi),tå:[v(p),v(p+pi)]}},
  kaffe:(t,D)=>{const q=kl(0,.8,t%9)*(1-kl(1.8,2.8,t%9));return{vis:'side',h:[0,-90+sin(t*1.5)*.3],l:q*-.04,n:[21-q*20,-112-q*29],f:[13,-88],fn:[-5,-9],ff:[8,-9],hn:'kopp',u:q>.6?'blunk':''}},
  sitteKaffe:(t,D)=>{const q=kl(0,.8,(t+3)%11)*(1-kl(1.8,2.8,(t+3)%11));return{vis:'side',sitter:1,h:[-6,-50],l:-.07+sin(t*1.4)*.006,n:[11-q*17,-78-q*30],f:[24,-62],fn:[36,-9],ff:[43,-9],hn:'kopp',u:q>.6?'blunk':''}},
  kode:(t,D)=>{const tenk=t%17>13;return{vis:'side',sitter:1,h:[-6,-50],l:tenk?-.05:.07,n:tenk?[14,-108]:[31+sin(t*17)*1.1,-70+abs(sin(t*23))*-1.4],f:[36+sin(t*15+2)*1.1,-70+abs(sin(t*19+1))*-1.4],fn:[34,-9],ff:[42,-9],u:t%31>28?'latter':tenk?'undring':'ned'}},
  male:(t,D)=>{const s=t%14>11.6;return{vis:'side',h:[0,-90+sin(t*1.4)*.3],l:s?-.07:.03,n:s?[20,-100]:[39+sin(t*1.9)*4,-122+sin(t*1.3+1)*9],f:[22,-98],fn:[-6,-9],ff:[9,-9],hn:'pensel',hf:'palett',pa:s?.3:1.1+sin(t*1.9)*.12,u:s?'undring':'',hr:s?-.05:0}},
  rake:(t,D)=>{const a=t%12<4;return{vis:'side',h:[0,-90+sin(t*1.4)*.3],l:a?.12:.04,n:a?[30+sin(t*4)*4,-90]:[24,-92],f:[18,-92],fn:[-7,-9],ff:[9,-9],hn:'pinne'}},
  sitteBål:(t,D)=>({vis:'side',sitter:1,h:[-6,-46],l:.05+sin(t*1.3)*.008,n:[30+sin(t*.9)*2,-80+sin(t*1.1)*2],f:[37,-83+sin(t)*1.6],fn:[33,-9],ff:[40,-9]}),
};
const vink=(P,t,s)=>({...P,vis:'front',sitter:0,h:P.sitter?P.h:[0,-90],l:0,...(P.sitter?{vis:'side',sitter:1,n:[20+sin(t*11)*5,-128]}:{n:[-20,-88],f:[27+sin(t*11)*6,-160],ff_:1,fn:[-9.5,-9],ff:[9.5,-9],hf:null,hn:null}),u:'latter'});
