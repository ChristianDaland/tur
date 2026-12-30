// Vinklene mellom side, forfra og bakfra, så folk og dyr kan snu seg gradvis i stedet for å bytte tegning.
// Hver vinkel lages av de to nærmeste tegningene: rad for rad flyttes omrisset og trekkene dit de skal være, og så blandes de.
// Vinklene er i grader fra rett fra siden: 90 er rett mot oss, og -90 er rett bort. Det lages ett bilde for hver 15. grad, første gang det trengs
const TRINN=15,GRAD=180/Math.PI,piksler=c=>c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height),
  // Ytterkantene av hver rad, i piksler
  kanter=d=>{const{width:W,height:H,data:p}=d,u=[];for(let y=0;y<H;y++){let a=0,b=W-1;const r=y*W*4+3;while(a<W&&p[r+a*4]<90)a++;if(a===W){u.push(null);continue}while(p[r+b*4]<90)b--;u.push([a,b+1])}return u},
  // Stykkevis rett linje gjennom punktene k, som [fra, til]
  stykkevis=(k,x)=>{let i=1;while(i<k.length-1&&x>k[i][0])i++;const[a,b]=k[i-1],[c,d]=k[i];return b+(d-b)*(x-a)/((c-a)||.001)};
// Legger til fargen i rad y ved x, vektet med w, i S (rød, grønn, blå, dekning)
function hentPiksel(d,x,y,w,S){if(w<=0||x<-1||x>d.width)return;x-=.5;const i=floor(x),f=x-i,p=d.data;for(const[j,v]of[[i,1-f],[i+1,f]]){if(j<0||j>=d.width)continue;const o=(y*d.width+j)*4,a=p[o+3]*v*w;S[0]+=p[o]*a;S[1]+=p[o+1]*a;S[2]+=p[o+2]*a;S[3]+=a}}
function nyttBilde(c,mal){const u=mk(c.width,c.height),g=u.getContext('2d'),D=g.createImageData(c.width,c.height),S=[0,0,0,0];for(let y=0;y<c.height;y++){const rad=mal(y);if(!rad)continue;const[l,r,punkt]=rad;for(let x=max(0,floor(l)-2);x<min(c.width,r+3);x++){S.fill(0);punkt(x+.5,S);if(S[3]<1)continue;const o=(y*c.width+x)*4;D.data[o]=S[0]/S[3];D.data[o+1]=S[1]/S[3];D.data[o+2]=S[2]/S[3];D.data[o+3]=min(255,S[3])}}g.putImageData(D,0,0);u.ox=c.ox;u.oy=c.oy;u.k=c.k;const w=c.width/c.k,h=c.height/c.k;u.sett=(G,x,y,s=1,flip)=>{G.save();G.translate(x,y);G.scale(flip?-s:s,s);G.drawImage(u,-u.ox,-u.oy,w,h);G.restore()};return u}
// A og B er to bilder med samme mål, og w er hvor langt vi er kommet fra A til B. fa og fb er hvor det samme trekket sitter i hver av dem,
// fra -1 (venstre kant) til 1 (høyre kant), og ft hvor det skal sitte. Med søm kommer B inn fra venstre i stedet for å tones inn over alt
function mellombilde(A,B,w,fa,fb,ft,søm){const a=piksler(A),b=piksler(B),ka=kanter(a),kb=kanter(b),ua=[[-1,-1],[ft[0],fa],[1,1]],ub=[[-1,-1],[ft[1],fb],[1,1]],e=lerp(-1.35,1.35,w),W=kl(.22,.78,w);
  return nyttBilde(A,y=>{const p=ka[y],q=kb[y];if(!p&&!q)return null;if(!p&&w<.5||!q&&w>.5)return null;const[l,r]=p&&q?[lerp(p[0],q[0],w),lerp(p[1],q[1],w)]:p||q;
    return[l,r,(x,S)=>{const u=(x-l)/((r-l)||1)*2-1,v=!p?1:!q?0:søm?1-kl(e-.35,e+.35,u):W;if(p)hentPiksel(a,p[0]+(stykkevis(ua,u)+1)/2*(p[1]-p[0]),y,1-v,S);if(q)hentPiksel(b,q[0]+(stykkevis(ub,u)+1)/2*(q[1]-q[0]),y,v,S)}]})}
// En lang kropp er som en eske: siden A blir smalere, og enden B kommer fram. bak: enden er til venstre, og ellers til høyre
function eskebilde(A,B,v,bak){const a=piksler(A),b=piksler(B),ka=kanter(a),kb=kanter(b),c=cos(v),s=sin(v),ox=A.ox*A.k,inn=min(1,s*2.6)*.2;
  return nyttBilde(A,y=>{const p=ka[y],q=kb[y];if(!p&&!q)return null;const[l,r]=p?p.map(x=>x-ox):bak?[-50*A.k,-50*A.k]:[60*A.k,60*A.k],h=q?(q[1]-q[0])/2:min(9*A.k,(r-l)/2),m=q?(q[0]+q[1])/2:0,d=bak?1:-1,
      // Siden går fra s0 til s1 på skjermen, og enden fra e0 til e1
      s0=p?l*c+d*h*s:0,s1=p?r*c+d*h*s:0,E=(bak?l:r)*c,e0=E-h*s,e1=E+h*s,L=min(p?s0:1e9,q?e0:1e9),R=max(p?s1:-1e9,q?e1:-1e9),kant=bak?e1:e0,myk=max(2,h*s*.5);
    return[L+ox,R+ox,(X,S)=>{const x=X-ox;let w=!q?0:!p?1:kl(kant-myk,kant+myk,x);if(bak&&p&&q)w=1-w;
      if(p&&w<1){let u=(x-s0)/((s1-s0)||1);if(q)u=bak?inn+u*(1-inn):u*(1-inn);hentPiksel(a,p[0]+(u>1&&w>0?1-inn/2:u<0&&w>0&&bak?inn/2:u)*(p[1]-p[0]),y,1-w,S)}
      if(q&&w>0){let u=(x-e0)/((e1-e0)||1);if(p)u=bak?u*(1-inn*.6):inn*.6+u*(1-inn*.6);hentPiksel(b,m+(max(-.02,min(1.02,u))-.5)*(q[1]-q[0]),y,w,S)}}]})}
// Et bilde der bare x flyttes, etter punktene k i cm som [på skjermen, i bildet]. dy løfter eller senker det
function dradd(A,k,dy=0){const a=piksler(A),ox=A.ox*A.k,K=A.k,kk=k.map(q=>q.map(v=>v*K)),Y=Math.round(dy*K);return nyttBilde(A,y=>{const j=y-Y;if(j<0||j>=A.height)return null;return[0,A.width,(x,S)=>hentPiksel(a,stykkevis(kk,x-ox)+ox,j,1,S)]})}

// ---- Folk ----
// Hvor langt ansiktet er dreid i trinn 2, 3 og 5. Trinn 4 og 6 er de vanlige tegningene
const SKRÅ={2:15,3:11.6,5:5.6};
const trinnet=v=>max(-6,min(6,Math.round(v/TRINN)));
// De ferdige tegningene, med kragen, håret og hatten på plass. Hodet er festet i halsen, og kroppen i hoften
function tegningAv(D,n,plagg,sløyfe){const L=D.vinkler??={},nøkkel=n+'|'+(plagg||'')+(sløyfe?'s':'');if(L[nøkkel])return L[nøkkel];const k=min(TAP.spar?2.4:3.6,D.kroppF.k),del=n[0],v=n.slice(1),side=['0','2','3','4'].includes(v),vis=side?'side':v==='-6'?'bak':'front',
    // Hjelmen er like rund fra alle kanter, og legges på til slutt
    P={vis,profil:v==='0',h:[0,-90],l:0,n:[0,-90],f:[0,-90],plagg,sløyfe,bare:del};let E=D.hjelm?{...D,hjelm:null}:D;
  if(SKRÅ[v])E={...E,hode:{...D.hode,[v==='5'?'0':'1']:hodeSkrått(D,SKRÅ[v],k)}};
  return L[nøkkel]=del==='h'?sprite(92,132,k,46,66,g=>{g.translate(0,142);tegnPerson(g,E,P)}):sprite(100,96,k,50,80,g=>{g.translate(0,90);tegnPerson(g,E,P)})}
function hodeSkrått(D,vend,k){const A=D.A,s=bl(A,.312,D.dame?.252:.26)+max(0,-(A.moden??0))*.05,før=seed;seed=11;const c=sprite(56,70,k,28,34,g=>{g.scale(s,s);ansikt(g,{...A,vend,uttrykk:''})});if(A.rom)iHjelm(c,true);seed=før;return c}
// Hodet ved trinn i. Mot oss tegnes ansiktet på nytt for hver vinkel, og bakover flyttes øret mot kanten
function hodebilde(D,i,plagg){const L=D.vinkler??={},n='H'+i+'|'+(plagg||'');if(L[n])return L[n];const T=v=>tegningAv(D,'h'+v,plagg);
  return L[n]=i>=2||i===0||i===-6?T(i):i===1?T(0):mellombilde(T(0),T(-6),-i/6,-.05,0,[lerp(-.05,.96,-i/6),lerp(-.96,0,-i/6)],true)}
function kroppsbilde(D,i,sløyfe){const L=D.vinkler??={},n='K'+i+(sløyfe?'s':'');if(L[n])return L[n];const T=v=>tegningAv(D,'k'+v,'',sløyfe),w=abs(i)/6;
  return L[n]=i===0||w===1?T(i):i>0?mellombilde(T(0),T(6),w,.3,0,[lerp(.3,0,w),lerp(.3,0,w)]):mellombilde(T(0),T(-6),w,0,0,[lerp(0,.96,w),lerp(-.96,0,w)],true)}
// Tegner en person på skrå. P.vri er vinkelen v og stillingen sett fra siden (S) og forfra eller bakfra (F).
// Hvert ledd regnes ut i begge, og dreies: det som er foran kroppen fra siden, og ut til siden forfra, blandes med cos og sin
function tegnVridd(g,D,P){const{v,S,F,bort=0,ψ=abs(v)}=P.vri,bak=v<0,c=cos(ψ),s=sin(ψ),i=trinnet(v*GRAD),sideveis=c>.7,mix=(a,b)=>[a[0]*c+b[0]*s,lerp(a[1],b[1],s)],H=mix(S.h,F.h),l=S.l*c+F.l*s,vri=(x,y)=>{y+=90;return[H[0]+x*cos(l)-y*sin(l),H[1]+x*sin(l)+y*cos(l)]},
    // Snudd bort fra oss er det den nære armen som er til høyre
    f=nær=>bak?!nær:nær,led={};
  // Den fjerne armen stikker ut bak kroppen, og har hel skulder
  const arm=nær=>{const a=armledd(D,S,true,nær),b=armledd(D,F,false,f(nær)),[A,K,E]=a.map((q,j)=>mix(q,b[j])),ting=nær?P.hn:P.hf,w=atan2(E[1]-K[1],E[0]-K[0])-pi/2,fl=!sideveis&&f(nær);led[(sideveis?nær:f(nær))?'n':'f']=[A,K,E].map(q=>[q[0]+bort,q[1]]);if(!ting)sett(g,sideveis?D.løs:D.løsF,E[0],E[1],w,sideveis||f(nær)?1:-1);else holderTing(g,D,P,ting,E,w,nær,true);tegnLem(g,!nær&&s>.3?D.armO:sideveis?D.armS:D.armF,A,K,E,fl)};
  const bein=nær=>{const a=beinledd(D,S,true,nær),b=beinledd(D,F,false,f(nær)),[A,K,E]=a.map((q,j)=>mix(q,b[j])),vf=(S.tå?.[nær?0:1]||0)*c;g.save();g.translate(E[0]-9*sin(vf),E[1]+9*cos(vf));g.rotate(vf);if(c>.5)g.scale(lerp(.62,1,kl(.5,1,c)),1);(c>.5?D.skoS:bak?D.skoB:D.skoF).sett(g,0,0,1,c<=.5&&f(nær));g.restore();tegnLem(g,sideveis?D.beinS:D.beinF,A,K,E,!sideveis&&f(nær))};
  g.save();g.translate(bort,0);if(s<.94)arm(false);bein(false);bein(true);sett(g,kroppsbilde(D,i,P.sløyfe),H[0],H[1],l);if(P.søl)flekkPå(g,P.søl,H,l,v);if(s>=.94)arm(false);const ved=P.n[1]<-128;if(ved)tegnHodevinkel(g,D,P,vri);arm(true);if(!ved)tegnHodevinkel(g,D,P,vri);D.ledd=led;g.restore()}
// Hodet for seg, i vinkelen P.hodev (grader). Forbi rett forfra eller rett bakfra speiles det
function tegnHodevinkel(g,D,P,vri){let q=P.hodev,fx=1;if(q>90){q=180-q;fx=-1}else if(q<-90){q=-180-q;fx=-1}const k=vri(0,-142);sett(g,hodebilde(D,trinnet(q),P.plagg),k[0],k[1],P.l*.5+(P.hr||0)*.8,fx);if(P.søl){const r=P.l*.5+(P.hr||0)*.8,y=-23.4+(D.dame?1.2:0)-bl(D.A,2.4,0);skumPå(g,D,P.søl,k[0]-sin(r)*y,k[1]+cos(r)*y,r,q,fx)}if(D.hjelm){const m=vri(3.4*fx*cos(q/GRAD),-165.4+(D.dame?1.2:0)-bl(D.A,2.4,0));sett(g,D.hjelm,m[0],m[1],P.l)}}

// ---- Dyr ----
// Dyret i vinkelen v (radianer fra siden, over 0 er mot oss). P er stillingen sett fra siden
function dyredel(D,n,i){const L=D.vinkler??={},m=n+i;if(L[m])return L[m];const V=D.vinkel,v=abs(i)*TRINN/GRAD,bak=i<0,K=D.kropp,w=K.width/K.k,h=K.height/K.k;
  if(n==='kropp'){const S=i>-4?K:sprite(w,h,K.k,K.ox,K.oy,g=>{K.sett(g,0,0);g.globalCompositeOperation='destination-out';const y=V.o.y-V.o.h;blob(g,rect(-200,-300,400,300+y-6),'#000',1,3)});return L[m]=eskebilde(S,sprite(w,h,K.k,K.ox,K.oy,g=>(bak?V.bak:V.mot).sett(g,0,0)),v,bak)}
  const S=L.hodeS??=sprite(150,150,K.k,70,78,g=>{D.hode.sett(g,0,0);g.translate(...(D.slag==='bichon'?[0,-20]:D.katt?[2,-25]:[3,-23]));D.øre.sett(g,0,0)}),c=cos(v),s=sin(v),o=V.o,r=o.r,flat=D.slag==='bichon',
    // Skallen er rund og beholder bredden, mens snuten blir kortere
    panne=flat?22:D.katt?20:26,snute=flat?52:D.katt?42:60,øye=D.katt?-15:flat?-17:-19,X=flat?8:D.katt?12:8;
  if(abs(i)<=3)return L[m]=dradd(S,[[-40+X,-40],[X*(1-s)-8,-8],[panne-X*s*1.2,panne],[panne-X*s*1.2+(snute-panne)*c**1.6,snute],[panne-X*s*1.2+(snute-panne)*c**1.6+40,snute+40]],0);
  const F=L['hode'+(bak?'B':'M')]??=sprite(150,150,K.k,70,78,g=>(bak?V.hodeB:V.hodeM).sett(g,0,0,bak?.96:1)),q=r*.62*c*(bak?0:1),yf=-r*.16;
  return L[m]=dradd(F,[[-r*1.5,-r*1.5],[-r*.9+q*.3,-r*.9],[q*1.5,0],[r*.86+q*.5,r*.86],[r*1.6+q*.3,r*1.6]],(øye-yf)*c*.7)}
function tegnDyrVridd(g,D,P,v,t){const G=D.ledd||LEDD,m=G.midt,V=D.vinkel,o=V.o,bak=v<0,c=cos(v),s=abs(sin(v)),i=trinnet(v*GRAD),hf=HODEFESTE[D.slag]||[62,-125],foran=c<.6,d=bak?1:-1;P=tilpass(D,P);
  // (x fram, side: 1 er nærmest oss når det ses fra siden) blir til x på skjermen, og det som er lenger bort, står litt høyere
  const X=(x,b)=>x*c+d*b*s,Y=(x,b)=>(x*(bak?-1:1)*s*.07),vri=(x,y)=>[x+P.x,y+P.y+sin(P.v)*x],pkt=([x,y],b)=>[X(x,b),y+Y(x,b)],del=(n,A,B)=>sett(g,D[n],A[0],A[1],atan2(B[1]-A[1],B[0]-A[0])-pi/2);
  const bein=(fram,nær)=>{const b=(nær?1:-1)*o.w*(fram?.46:.56),M=fram?nær?P.fn:P.ff:nær?P.bn:P.bf,e=nær?'':'F';
    if(foran){const S=V[(fram?'fb':'bb')+e],L=-S.oy+S.height/(S.width/60)-14,q=pkt(M,b);S.sett(g,q[0],q[1]-L);return}
    const S=vri(...(fram?G.skulder:G.hofte));if(fram){const[K,E]=ledd(S,M,...G.fb,-1),p=[S,K,E].map(q=>pkt(q,b*.9));del('f2'+e,p[1],p[2]);del('f1'+e,p[0],p[1])}
    else{const a=M[2]??.28,[l1,l2,l3]=G.bb,hk=[M[0]-sin(a)*l3,M[1]-cos(a)*l3],[K]=ledd(S,hk,l1,l2,-1),p=[S,K,hk,M].map(q=>pkt(q,b*.9));del('b3'+e,p[2],p[3]);del('b2'+e,p[1],p[2]);del('b1'+e,p[0],p[1])}};
  const hale=()=>{if(D.katt){const p=vri(-50,-88);let[x,y]=pkt(p,0),a=(P.kjede||[-2.2+P.hale,.05])[0],b=(P.kjede||[0,.05])[1]/3;for(let j=0;j<51;j++){D.kule.sett(g,x,y,1.05-j/51*.36);x+=cos(a)*1.87*c;y=min(-4,y+sin(a)*1.87);a+=b}return}
      const p=pkt(vri(...G.hale),0);if(c<.45){sett(g,V.hale,p[0],p[1]+(bak?6:0),sin(t*9)*.42);return}g.save();g.translate(...p);g.scale(c,1);D.hale.sett(g,0,0);g.restore();},
    kropp=()=>{g.save();g.translate(P.x*c,P.y);dyredel(D,'kropp',i).sett(g,0,0);g.restore()},
    hode=()=>{const p=vri(...hf),x=X(p[0],0),y=lerp(p[1],o.hy+(bak?6:0)+P.y,s);g.save();g.translate(x,y);g.rotate((P.v+P.hode)*c);dyredel(D,'hode',i).sett(g,0,0);if(D.rom)(c>.6?dyrehjelm:dyrehjelmMot)(g,D);g.restore()};
  g.save();g.scale(D.cm,D.cm);if(bak&&i>-4){bein(true,false);bein(true,true);bein(false,false);kropp();bein(false,true);hode();hale()}else if(bak){hode();bein(true,false);bein(true,true);bein(false,false);kropp();bein(false,true);hale()}else{hale();bein(false,false);bein(true,false);bein(false,true);kropp();bein(true,true);hode()}g.restore()}
// Lager vinklene litt og litt på forhånd, mens leiren er i gang, så ingenting hakker første gang noen snur seg
let vinkelkø=0;function forberedVinkler(){if(vinkelkø++%6||!klarNå)return;for(const D of[PERS.p0,PERS.p1])if(D?.kroppB)for(let i=-6;i<7;i++){const n=D.vinkler||{};if(!n['H'+i+'|'+(D.plaggNå||'')]){hodebilde(D,i,D.plaggNå);return}if(!n['K'+i+(D.sløyfeNå?'s':'')]){kroppsbilde(D,i,D.sløyfeNå);return}}
  if(HUND?.vinkel)for(const i of[1,2,3,4,5,-1,-2,-3,-4,-5])for(const n of['kropp','hode'])if(!HUND.vinkler?.[n+i]){dyredel(HUND,n,i);return}}
