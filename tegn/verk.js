// Verktøy: myke former, volumlys, pels og hår
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},rr=(a,b)=>a+(b-a)*rnd(),pi=Math.PI;
const {sin,cos,abs,min,max,sqrt,hypot,atan2,floor}=Math;
const hex=h=>Array.isArray(h)?h:(h.length<7?[...h.slice(1)].map(c=>parseInt(c+c,16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),rgb=(c,a=1)=>`rgba(${hex(c).map(v=>Math.round(max(0,min(255,v))))},${a})`;
const mix=(a,b,k)=>{a=hex(a);b=hex(b);return a.map((v,i)=>v+(b[i]-v)*k)},tone=(c,k)=>hex(c).map(v=>v*k);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const kk=g=>{const t=g.getTransform();return hypot(t.a,t.b)};
function cat(p,closed,n=10){const o=[],N=p.length,at=i=>closed?p[(i+N)%N]:p[max(0,min(N-1,i))];
  for(let i=0;i<(closed?N:N-1);i++){const[a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;o.push(b.map((_,q)=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}
  if(!closed)o.push(p[N-1]);return o}
const poly=(p,c=true)=>{const q=new Path2D;p.forEach((v,i)=>i?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1]));if(c)q.closePath();return q};
const sm=p=>poly(cat(p,true)),ln=p=>poly(cat(p,false),false);
const spegl=p=>sm([...p,...p.slice().reverse().filter(q=>q[0]!==0).map(q=>[-q[0],q[1]])]);
function tube(p){const q=cat(p,false,12),a=[],b=[];q.forEach((v,i)=>{const u=q[max(0,i-1)],w=q[min(q.length-1,i+1)],l=hypot(w[0]-u[0],w[1]-u[1])||1,nx=-(w[1]-u[1])/l,ny=(w[0]-u[0])/l;a.push([v[0]+nx*v[2],v[1]+ny*v[2]]);b.push([v[0]-nx*v[2],v[1]-ny*v[2]])});
  const r=poly([...a,...b.reverse()]);for(const v of[q[0],q[q.length-1]]){r.moveTo(v[0]+v[2],v[1]);r.arc(v[0],v[1],v[2],0,2*pi,true)}return r}
const el=(x,y,a,b,r=0)=>{const q=new Path2D;q.ellipse(x,y,a,b,r,0,2*pi);return q},rect=(x,y,w,h,r=0)=>{const q=new Path2D;q.roundRect(x,y,w,h,r);return q};
// Myk form: bare skyggen av formen havner på bildet
function blob(g,path,col,a,blur,w){g.save();const F=6000,k=kk(g),t=g.getTransform();g.shadowColor=rgb(col,a);g.shadowBlur=blur*k*2;g.shadowOffsetX=F;g.setTransform(t.a,t.b,t.c,t.d,t.e-F,t.f);g.fillStyle=g.strokeStyle='#000';if(w){g.lineWidth=w;g.lineCap='round';g.stroke(path)}else g.fill(path);g.restore()}
const fold=(g,p,w,col,a,b=w*.5)=>blob(g,ln(p),col,a,b,w);
function kast(L,col,a,dx,dy,blur){const l=L.getContext('2d'),I=mk(L.width,L.height),i=I.getContext('2d');i.fillStyle=rgb(col);i.fillRect(0,0,I.width,I.height);i.globalCompositeOperation='destination-out';i.drawImage(L,0,0);
  l.save();l.setTransform(1,0,0,1,0,0);l.globalCompositeOperation='source-atop';l.shadowColor=rgb(col,a);l.shadowBlur=blur*2;l.shadowOffsetX=dx;l.shadowOffsetY=dy;l.globalAlpha=1;l.drawImage(I,0,0);l.restore()}
// Tegner i eget lag, og legger på volum: mørkt nede til høyre, lys oppe til venstre
function vol(g,f,o={}){const{r=5,d=.5,l=.35,dark='#140c20',light='#fff2d8',drop=0}=o,L=mk(g.canvas.width,g.canvas.height),q=L.getContext('2d'),k=kk(g);q.setTransform(g.getTransform());q.lineCap=q.lineJoin='round';f(q);
  q.globalCompositeOperation='source-over';kast(L,dark,d,-r*.7*k,-r*.6*k,r*k);if(l)kast(L,light,l,r*.35*k,r*.4*k,r*.55*k);
  if(o.etter){q.globalCompositeOperation='destination-out';o.etter(q)}g.save();g.setTransform(1,0,0,1,0,0);if(drop){g.shadowColor='rgba(18,10,26,.45)';g.shadowBlur=drop*k*2;g.shadowOffsetX=drop*.6*k;g.shadowOffsetY=drop*k}g.drawImage(L,0,0);g.restore();return L}
const atop=(l,f)=>{l.save();l.globalCompositeOperation='source-atop';f();l.restore()};
const korn=(()=>{let c;const korn=(l,path,a=.1,s=1)=>{if(!c){const før=seed;c=mk(256,256);const q=c.getContext('2d'),d=q.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=rnd()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}q.putImageData(d,0,0);seed=før}
  l.save();l.globalCompositeOperation='source-atop';l.globalAlpha=a;l.clip(path);const p=l.createPattern(c,'repeat');p.setTransform(new DOMMatrix().scale(s));l.fillStyle=p;l.fillRect(-2000,-2000,4000,4000);l.restore()};korn.glem=()=>{c=null};return korn})();
// Pels: korte strå som henter fargen fra det som alt er malt
function pels(L,box,n,len,w,dir,o={}){const l=L.getContext('2d'),t=l.getTransform(),D=l.getImageData(0,0,L.width,L.height).data;l.save();l.lineCap='round';if(!o.ut)l.globalCompositeOperation='source-atop';
  for(let i=0;i<n;i++){const x=rr(box[0],box[2]),y=rr(box[1],box[3]),X=floor(t.a*x+t.e),Y=floor(t.d*y+t.f);if(X<0||Y<0||X>=L.width||Y>=L.height)continue;const j=(Y*L.width+X)*4;if(D[j+3]<200)continue;
    const q=rnd(),v=q<.5?rr(.74,.97):rr(1,1.2),a=dir(x,y)+rr(-.28,.28),m=len*rr(.6,1.35);l.strokeStyle=`rgba(${[0,1,2].map(e=>min(255,D[j+e]*v+(v>1?6:0))|0)},${o.a||.7})`;l.lineWidth=w*rr(.6,1.2);l.beginPath();l.moveTo(x,y);l.quadraticCurveTo(x+cos(a)*m*.5,y+sin(a)*m*.5,x+cos(a+.2)*m,y+sin(a+.2)*m);l.stroke()}l.restore()}
// Hårlokker mellom to ledelinjer
function strå(l,A,B,n,col,w,j=1){A=cat(A,false,8);B=cat(B,false,8);l.save();l.lineCap='round';for(let i=0;i<n;i++){const k=rnd(),e=rr(.72,1),o=[rr(-j,j),rr(-j,j)],v=rnd();l.strokeStyle=rgb(v<.5?tone(col,rr(.45,.95)):mix(col,'#ffe9c4',rr(0,.32)),rr(.35,.85));l.lineWidth=w*rr(.5,1.3);l.beginPath();A.forEach((p,q)=>{const b=B[q],f=q/(A.length-1);if(f>e)return;const x=p[0]+(b[0]-p[0])*k+o[0]*f,y=p[1]+(b[1]-p[1])*k+o[1]*f;q?l.lineTo(x,y):l.moveTo(x,y)});l.stroke()}l.restore()}
// En del er et lite bilde med et festepunkt. k er piksler per enhet
const sprite=(w,h,k,ox,oy,f)=>{const c=mk(w*k,h*k),g=c.getContext('2d');g.setTransform(k,0,0,k,ox*k,oy*k);g.lineCap=g.lineJoin='round';f(g);c.ox=ox;c.oy=oy;c.k=k;c.sett=(G,x,y,s=1,flip)=>{G.save();G.translate(x,y);G.scale(flip?-s:s,s);G.drawImage(c,-ox,-oy,w,h);G.restore()};return c};
const kl=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)},lerp=(a,b,k)=>a+(b-a)*k;
// Barn vokser gradvis over i voksne mål: A.moden er 0 for 7–9 år og 1 for voksne, og under 0 for de minste
const bl=(A,barn,voksen)=>lerp(barn,voksen,A.moden??(A.barn?0:1)),småbarn=A=>A.barn&&!(A.moden>.6);
// To ledd som når fram til et punkt. b velger hvilken vei leddet bøyer
function ledd(a,m,l1,l2,b){let dx=m[0]-a[0],dy=m[1]-a[1],d=hypot(dx,dy)||.01;const D=min(d,(l1+l2)*.999),k=max(-1,min(1,(l1*l1+D*D-l2*l2)/(2*l1*D))),v=atan2(dy,dx)+b*Math.acos(k);d=D/d;return[[a[0]+cos(v)*l1,a[1]+sin(v)*l1],[a[0]+dx*d,a[1]+dy*d]]}
