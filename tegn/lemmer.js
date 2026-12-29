// Armer og bein: hver lem males hel, med muskler og klær, og bøyes mykt i leddet når den tegnes.
// Mål i cm, for en voksen på 180. y går fra skulder eller hofte og nedover, og +x er fremover (side) eller utover (front).
const OVER=28.5,UNDER=25.5,LÅR=41,LEGG=40;
// Skulderleddet: [nær, fjern] i cm fra midten
const SKULDER={y:-138,side:[-2.6,5.4],front:[-16.6,16.6]},skulderX=(D,side,nær)=>SKULDER[side?'side':'front'][nær?0:1]*D.bs;
// Omrisset som [y, foran/ytterst, bak/innerst]
const LEMFORM={
  armS:[[-7.6,2.6,-2.4],[-5,5.2,-5.4],[0,6.6,-6.7],[7,6.8,-6.8],[15,6.1,-6.2],[23,5.1,-5.5],[28.5,4.9,-5.5],[34,5.5,-4.9],[41,4.9,-4.4],[48,4,-3.9],[54,3.7,-3.7]],
  armF:[[-5.6,-.6,-4],[-3.8,3.2,-5.6],[0,5.7,-6.2],[6,6.5,-6.2],[14,6.2,-5.8],[23,5.1,-5.1],[29,5.1,-4.9],[35,5.4,-4.9],[43,4.5,-4.3],[50,3.8,-3.8],[54,3.7,-3.7]],
  beinS:[[-10.4,1,-5],[-8.4,5.6,-9.4],[-3,8.8,-11.9],[4,9.6,-12.2],[12,9.9,-11.4],[22,9.3,-9.2],[32,7.9,-7.6],[39,7.2,-6.8],[45,6.7,-6.9],[52,6,-8.1],[59,5.6,-8.4],[68,5.2,-6.9],[77,5.1,-5.8],[84,5.6,-5.9]],
  beinF:[[-6,4,-7],[-1,7.6,-8.2],[6,9.2,-8.3],[16,9.2,-7.8],[28,7.8,-6.6],[38,6.7,-5.9],[45,6.3,-5.7],[54,6.8,-6.4],[62,6.5,-6.1],[72,5.6,-5.2],[81.4,5.6,-5.2]]};
function lemsprite(k,navn,z,mal,myk){const F=LEMFORM[navn],arm=navn[0]==='a',L=F[F.length-1][0],p=(b=1,til=L,pl=0)=>{const q=F.filter(v=>v[0]<=til+3);return sm([...q.map(v=>[v[1]*z*b+pl,min(v[0],til)]),...q.slice().reverse().map(v=>[v[2]*z*b-pl,min(v[0],til)])])};
  const w=arm?24:36,S=sprite(w,L+20,k,w/2,14,g=>{vol(g,l=>mal(l,p,navn[navn.length-1]==='S'),{r:arm?4.4:6,d:.46,l:navn==='armF'?.1:.26});if(myk){g.globalCompositeOperation='destination-out';myk(g)}});S.k=k;S.w=w;S.h=L+20;S.L=arm?OVER:LÅR;S.M=arm?UNDER:LEGG;S.arm=arm;return S}
// Tegner lemmen fra A om leddet K til E. Rundt leddet legges den i smale striper langs en bue, så det ikke blir noen skjøt
function tegnLem(g,S,A,K,E,speil){const[ax,ay]=A,[kx,ky]=K,d1=hypot(kx-ax,ky-ay)||.01,d2=hypot(E[0]-kx,E[1]-ky)||.01,u=[(kx-ax)/d1,(ky-ay)/d1],v=[(E[0]-kx)/d2,(E[1]-ky)/d2],a1=atan2(u[1],u[0]),b=atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]),q1=d1/S.L,q2=d2/S.M,c=min(S.arm?5:7.5,d1*.45,d2*.45),fx=speil?-1:1,
    bit=(y0,y1,x,y,r,sk)=>{y0=max(-14,y0);y1=min(S.h-14,y1);g.save();g.translate(x,y);g.rotate(r-pi/2);g.scale(fx,sk);g.drawImage(S,0,(y0+14)*S.k,S.width,(y1-y0)*S.k,-S.w/2,0,S.w,y1-y0);g.restore()};
  const c1=c/q1,c2=c/q2,m=abs(b),n=m<.03?0:min(26,2+floor(m/.1)),o=.4,R=n?c/Math.tan(m/2):0,
    // Leddet følger en bue som svinger like mye hele veien, så ytterkanten blir jevn også når lemmet er helt bøyd
    B=f=>{const a=R*sin(m*f)-c,e=R*(1-cos(m*f))*(b<0?-1:1);return[kx+u[0]*a-u[1]*e,ky+u[1]*a+u[0]*e]};
  bit(-14,S.L-(n?c1:0)+o,ax-u[0]*14*q1,ay-u[1]*14*q1,a1,q1);
  for(let i=0;i<n;i++){const p=B(i/n),r=B((i+1)/n),dx=r[0]-p[0],dy=r[1]-p[1],d=hypot(dx,dy)||.01,h=(c1+c2)/n,sk=d/h,e=.35+(S.arm?7:9)*m/n*.55,y0=S.L-c1+h*i;bit(y0-e/sk,y0+h+e/sk,p[0]-dx/d*e,p[1]-dy/d*e,atan2(dy,dx),sk)}
  const s0=n?c2:0;bit(S.L+s0-o,S.h-14,kx+v[0]*(s0*q2-o*q2),ky+v[1]*(s0*q2-o*q2),a1+b,q2)}
// Klærne på en hel arm og et helt bein. J og B er fargene på jakken og buksen
function malArm(A,J,dun,mønster,blomster,finstrikk){const hud=(l,p)=>{l.fillStyle=rgb(A.hud);l.fill(p(.84));atop(l,()=>{korn(l,p(.84),.05,.3);fold(l,[[2.6,16],[3,24],[2,29]],2,'#fff2dc',.2,1.6);fold(l,[[-3,30],[-1,38],[-1,48]],2,'#5a2a22',.16,1.6)})};
  return(l,p,side)=>{if(A.sol){hud(l,p);const q=p(1.08,19);l.save();l.fillStyle=rgb(J);l.fill(q);l.clip(q);blomster(l,-10,-12,20,34);fold(l,[[-9,17.4],[0,18.6],[9,17.4]],1,'#000',.3,.5);l.restore();blob(l,rect(-5,19.6,10,2),'#3a1a16',.3,1);return}
    const q=p(dun?1.12:1);l.fillStyle=rgb(J);l.fill(q);atop(l,()=>{if(A.rom){korn(l,q,.1,.3);for(let y=17;y<41;y+=4.4)fold(l,[[-9,y],[0,y+1.4],[9,y]],1.1,'#000',.3,.8);l.fillStyle=rgb(A.jakke);l.fillRect(-14,9,28,4);l.fillRect(-14,46,28,4);return}
      korn(l,q,dun?.05:A.stoff==='fleece'?.2:.12,.3);
      if(dun){for(let y=-4;y<54;y+=6.2){fold(l,[[-9,y],[0,y+1.4],[9,y]],.8,'#000',.5,.6);fold(l,[[-9,y+2.2],[9,y+2.4]],1.3,'#fff',.16,1)}}
      else{if(A.pysj){l.fillStyle=A.pysj;for(let x=-9;x<10;x+=4.2)l.fillRect(x,-14,1.6,70)}if(A.stoff==='bluse')blomster(l,-9,-12,18,70);if(A.stoff==='zip')finstrikk(l,-9,-12,18,70);if(A.stoff==='genser'){for(let x=-9;x<10;x+=1.5)fold(l,[[x,-12],[x,56]],.4,'#000',.24,.25);mønster(l,4,10)}
        if(A.tofarge)blob(l,rect(-12,-14,24,25),mix(J,'#0b1626',.55),.55,.5);
        // Foldene samler seg i albuekroken og ved håndleddet
        for(const[x,y,e,z]of side?[[5.6,24.6,-2.4,22.4],[5.8,28.2,-3.4,28.4],[5.6,31.6,-2,34.2],[-5,46,3,47.6],[4.6,49.4,-3,50.4]]:[[-5.4,25,2.6,23.6],[-5.4,29,3,30],[4.6,32.6,-1.6,34.4],[-4.4,46.4,2.6,47.8],[4.2,49.4,-3,50.4]])fold(l,[[x,y],[(x+e)/2,(y+z)/2+.9],[e,z]],1.2,'#000',.26,.9);fold(l,[[-2.4,3],[-3,14],[-2,24]],2.4,'#fff',.13,1.8);fold(l,[[-1.6,33],[-1.2,46]],1.8,'#fff',.1,1.4)}
      fold(l,[[-6,51.6],[0,52.4],[6,51.6]],.7,'#000',.4,.35)})}}
function malBein(A,B){const hud=(l,p,side)=>{l.fillStyle=rgb(A.hud);l.fill(p(.8));atop(l,()=>{korn(l,p(.8),.05,.3);blob(l,el(side?3:0,41.5,3,3.4),'#c8543c',.16,1.6);fold(l,side?[[3.6,46],[3.4,60],[3,74]]:[[.6,46],[.4,60],[0,74]],1.3,'#fff2dc',.24,1.2);fold(l,side?[[-1.6,48],[-3,58],[-3,70]]:[[-3.6,48],[-3.6,58],[-2.6,70]],1.8,'#5a2a22',.2,1.6)})};
  return(l,p,side)=>{if(A.sol){hud(l,p,side);const q=p(1.05,34);l.save();l.fillStyle=rgb(B);l.fill(q);l.clip(q);korn(l,q,.16,.3);fold(l,[[-10,32.4],[0,33.4],[10,32.4]],.8,'#000',.4,.4);l.restore();blob(l,rect(-7,34.6,14,2),'#3a1a16',.32,1.1);return}
    const q=p();l.fillStyle=rgb(B);l.fill(q);atop(l,()=>{if(A.rom){korn(l,q,.1,.3);for(let y=28;y<56;y+=4.6)fold(l,[[-10,y],[0,y+1.6],[10,y]],1.2,'#000',.3,.8);l.fillStyle='#a3a9ab';l.fillRect(-18,70,36,30);l.fillStyle=rgb(A.jakke);l.fillRect(-18,16,36,4);return}
      korn(l,q,.16,.3);if(A.pysj){l.fillStyle=A.pysj;for(let x=-13;x<14;x+=4.2)l.fillRect(x,-14,1.6,102)}if(A.tur){l.fillStyle='#2b2f38';l.fill(rect(-14,29,28,25,3));korn(l,q,.12,.3);for(const y of[29,54])fold(l,[[-9,y],[9,y]],.4,'#000',.5,.2)}
      // Knærne, foldene i knehasen og de som legger seg over skoen
      if(side){blob(l,el(3.4,42,3.2,4.6),'#fff',.1,2.2);for(const[x,y,e,z]of[[-7,38,1,36.4],[-7,42,.6,42.6],[-7.6,46,0,48.6],[8,8,1,11],[8.6,2,1.6,6]])fold(l,[[x,y],[(x+e)/2,(y+z)/2+.8],[e,z]],1.3,'#000',.26,1);fold(l,[[-.4,-6],[.2,20],[-.6,44],[-1,84]],.5,'#000',.22,.35);fold(l,[[4,10],[4.4,26],[3.2,38]],3,'#fff',.1,2.2)}
      else{blob(l,el(0,41,3.8,4.6),'#fff',.1,2.2);for(const[x,y,e,z]of[[-6.4,36.6,-1,38],[6.6,37,1.6,38.4],[-6,47.6,.6,49],[6.4,47,1,48.4],[-8.4,4,1,9],[-8.2,9,-1,12.4]])fold(l,[[x,y],[(x+e)/2,(y+z)/2+.8],[e,z]],1.3,'#000',.24,1);fold(l,[[-1.4,8],[-1,26],[-.8,38]],3.2,'#fff',.1,2.4);fold(l,[[5.4,52],[5.2,62],[4,74]],2,'#000',.12,1.6)}
      for(const y of[71,75.6,79.6])fold(l,[[-6.6,y],[0,y+1.7],[6.6,y-.4]],1.1,'#000',.26,.8);fold(l,[[-7,82.4],[0,83.2],[7,82.4]],.5,'#000',.4,.25)})}}
