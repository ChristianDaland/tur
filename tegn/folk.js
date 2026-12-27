// Ansiktet er 100 enheter høyt, sett forfra og litt vendt. A er avataren.
function ansikt(g,A){
  const dame=A.kjønn==='dame',S=A.hud,mørk=mix(tone(S,.62),'#8a2f2a',.22),J=dame?[25,14]:[29,19],T=A.vend??2.5,side=T>6,U=A.uttrykk||'';
  if(A.frisyre==='lang')vol(g,l=>{l.fillStyle=rgb(tone(A.hår,.5));l.fill(sm([[0,-54],[26,-48],[39,-22],[41,12],[42,44],[36,66],[20,72],[0,60],[-20,72],[-36,66],[-42,44],[-41,12],[-39,-22],[-26,-48]]));
    for(const s of[-1,1])strå(l,[[s*20,-30],[s*36,0],[s*38,30],[s*34,68]],[[s*8,-20],[s*22,10],[s*24,40],[s*12,70]],260,tone(A.hår,.62),.7,3)},{r:9,d:.5,l:.1});
  // hals
  vol(g,l=>{const n=dame?14:19;const p=poly([[-n,28],[-n,62],[-n-9,80],[n+9,80],[n,62],[n,28]]);l.fillStyle=rgb(S);l.fill(p);atop(l,()=>{blob(l,el(4,43,30,17),mørk,.75,6);fold(l,[[-7,58],[-3,74]],3,mørk,.25);fold(l,[[9,58],[5,74]],3,mørk,.3)})},{r:8,d:.45,l:.2});
  // ører
  for(const s of side?[]:[-1,1])vol(g,l=>{l.fillStyle=rgb(mix(S,'#c8543c',.12));l.fill(sm([[s*31,-7],[s*37,-10],[s*39.5,-3],[s*37.5,7],[s*33,14],[s*30,10]]));atop(l,()=>fold(l,[[s*33,-4],[s*36.6,-5],[s*36,4],[s*33.5,8]],1.6,mørk,.6))},{r:2.4,d:.4,l:.3});
  const hode=spegl([[0,-50],[17,-47],[29,-34],[33.5,-14],[33,6],[J[0]+4,21],[J[0]-2,35],[J[1]-3,46.5],[0,51]]);
  vol(g,l=>{
    l.fillStyle=rgb(S);l.fill(hode);
    atop(l,()=>{
      blob(l,el(13,8,26,46,-.1),mørk,.13,12); // skyggesiden
      for(const s of[-1,1]){blob(l,el(s*20+T,15,10,8),'#d2503c',dame?.3:.24,6);blob(l,el(s*14+T,-5,9,5.4),mørk,.34,3.6);blob(l,sm([[s*29,16],[s*20,24],[s*17,36],[s*28,30]]),mørk,.2,4)}
      blob(l,el(-6,-31,17,8),'#fff3dc',.3,7);for(const s of[-1,1])blob(l,el(s*18+T-3,9,7,3.6,-s*.3),'#fff3dc',.3,3);
      // nese
      blob(l,sm([[T+2.5,-6],[T+6,8],[T+8.5,18],[T+3,20],[T+3.4,6]]),mørk,.38,2);blob(l,sm([[T-2.6,-6],[T-4.6,10],[T-6.6,17],[T-3,14]]),mørk,.14,1.6);
      blob(l,el(T-.6,5,1.7,11),'#fff6e2',.42,1.6);blob(l,el(T-.8,15.5,3,2.4),'#fff6e2',.55,1.5);blob(l,el(T,17,6,4),'#c8503c',.16,3);
      blob(l,el(T+.6,24,7.5,2.2),mørk,.42,1.8);
      for(const s of[-1,1]){blob(l,el(T+s*3.5,20.4,2,1,s*-.25),'#3a1512',.85,.4);fold(l,[[T+s*6,13.8],[T+s*7.9,17],[T+s*6.3,20.4]],.9,mørk,.6,.5)}
      // smilerynker og leppefure
      for(const s of[-1,1])fold(l,[[T+s*8.6,18.5],[T+s*13.6,24],[T+s*15.2,31]],1.3,mørk,A.alder>48?.55:.32,1.1);
      blob(l,el(T,42.6,8,2),mørk,.3,1.8);blob(l,el(T-1,46.5,6,2.4),'#fff3dc',.2,2);
      if(A.alder>48){for(const y of[-27,-22.5])fold(l,[[-13,y+1],[0,y],[14,y+1]],.6,mørk,.22,.5);for(const s of[-1,1])for(const q of[-2.6,0,2.4])fold(l,[[T+s*23.6,-2+q*.5],[T+s*28,-2+q*1.6]],.5,mørk,.4,.35)}
      korn(l,hode,.045,.5);
      if(!dame||A.fregner)for(let i=0;i<(A.fregner?120:0);i++){l.fillStyle=rgb(mørk,.16);l.fill(el(T+rr(-24,24),rr(4,18),rr(.2,.5),rr(.2,.5)))}
    })},{r:9,d:.42,l:.26,dark:'#4a1420'});
  // øyne
  for(const s of[-1,1]){g.save();g.translate(T+s*14.3-(s>0?.5:0)+(side&&s>0?-1.6:0),-3);g.scale(s*(side&&s>0?.86:1),1);const LUKK=U==='blunk'||U==='latter',opp=U==='undring'?-2.6:U==='ned'?.6:0;
    const øye=new Path2D('M-6.6 1.4C-4.6 -1.3 -1.6 -2.75 1.4 -2.6C4.2 -2.4 6 -1.1 7 .1C4.6 1.9 2 2.45 -.6 2.4C-3.4 2.3 -5 2 -6.6 1.4Z');
    if(LUKK){blob(g,øye,S,1,1);blob(g,el(0,-1,7,3),mørk,.3,1.4);g.lineCap='round';g.strokeStyle='rgba(42,22,20,.9)';g.lineWidth=dame?1.1:.9;g.stroke(new Path2D(U==='latter'?'M-6.4 1.6C-3 -2 3 -2.2 7 .8':'M-6.4 .8C-3 2.6 3 2.6 7 .6'))}else{g.save();g.clip(øye);g.fillStyle='#ece6e0';g.fillRect(-8,-6,16,12);const ix=s*-.1-.1+s*.5,q=g.createRadialGradient(ix,-.4,.4,ix,-.4,3.5);q.addColorStop(0,rgb(tone(A.øyne,.7)));q.addColorStop(.55,rgb(mix(A.øyne,'#fff',.22)));q.addColorStop(.85,rgb(A.øyne));q.addColorStop(1,rgb(tone(A.øyne,.35)));g.fillStyle=q;g.fill(el(ix,-.4,3.45,3.45));
    g.lineWidth=.16;for(let i=0;i<26;i++){const a=i/26*2*pi;g.strokeStyle=i%2?'rgba(255,255,255,.28)':'rgba(10,10,20,.3)';g.beginPath();g.moveTo(ix+cos(a)*1.5,-.4+sin(a)*1.5);g.lineTo(ix+cos(a)*3.1,-.4+sin(a)*3.1);g.stroke()}
    g.fillStyle='#0b0a0e';g.fill(el(ix,-.4,1.5,1.5));blob(g,rect(-9,-7,18,4.6),'#1a0d14',.6,.9);blob(g,el(-6.6,1.2,1.4,1.2),'#c05a50',.6,.5);
    g.fillStyle='rgba(255,255,255,.95)';g.fill(el(ix-s*1.1,-1.7,.75,.75));g.fillStyle='rgba(255,255,255,.35)';g.fill(el(ix+s*1.2,.9,.5,.4));if(U==='ned'){g.fillStyle=rgb(mix(S,mørk,.25));g.fillRect(-9,-7,18,6.3)}g.restore();
    g.lineCap='round';g.strokeStyle=rgb('#2a1614',dame?.95:.75);g.lineWidth=dame?1:.7;g.stroke(new Path2D('M-6.4 1.1C-4.6 -1.4 -1.6 -2.9 1.4 -2.75C4.2 -2.5 6 -1.2 7.3 0'));
    fold(g,[[-5.6,-2.2],[-1,-4.9],[4,-4.5],[7.8,-1.6]],.7,mørk,.75,.4);fold(g,[[-5,3.4],[0,4.3],[5.4,2.6]],.6,mørk,.4,.6);fold(g,[[-4.6,2.6],[0,3.3],[5,2]],.35,'#ffe0cc',.7,.2);
    }if(!LUKK)for(let i=0;i<(dame?17:10);i++){const f=i/(dame?16:9),x=-4.4+f*11.3,y=-.7-2.2*sin(min(1,f*.95+.12)*pi)+f*.6;g.strokeStyle='#24120f';g.lineWidth=dame?.3:.2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+f*.9,y-.7,x+(f-.2)*(dame?2.2:1.2),y-(dame?1.25:.6))
      ;g.stroke()}
    // bryn av enkelthår
    const bt=dame?1.25:2.1;for(let i=0;i<(dame?110:150);i++){const f=rnd(),x=-7.6+f*17.4,y=-8.6+opp-2.8*sin(min(1,f*1.1)*pi*.72)+f*1.9,b=bt*(1-f*.68)*min(1,.45+f*3);g.strokeStyle=rgb(tone(A.bryn||A.hår,rr(.5,.95)),.6);g.lineWidth=.32;const Y=y+rr(-b,b);g.beginPath();g.moveTo(x,Y);g.lineTo(x+rr(1.2,2.6),Y-.8+f*1.5);g.stroke()}
    g.restore()}
  // munn: rolig smil
  const M=32.6,le=dame?mix(S,'#b03a48',.6):mix(S,'#a8483e',.42),b=dame?10.2:11;g.save();g.translate(T,M);
  g.fillStyle=rgb(tone(le,.84));g.fill(new Path2D(`M${-b} -2.6C-6 -2.7 -3 -${dame?4.1:3} -1.6 -${dame?4:2.9}Q0 -${dame?3.1:2.2} 1.6 -${dame?4:2.9}C3 -${dame?4.1:3} 6 -2.7 ${b} -2.6C5 1.2 -5 1.2 ${-b} -2.6Z`));
  g.fillStyle=rgb(le);g.fill(new Path2D(`M${-b} -2.6C-5 1 5 1 ${b} -2.6C6.6 ${dame?4.6:3.6} 3 ${dame?5.6:4.2} 0 ${dame?5.6:4.2}C-3 ${dame?5.6:4.2} -6.6 ${dame?4.6:3.6} ${-b} -2.6Z`));
  blob(g,el(-1.6,2.6,3.6,.9),'#fff',.42,.7);g.strokeStyle='rgba(66,16,18,.85)';g.lineWidth=.65;g.stroke(new Path2D(`M${-b-1} -3.3C-5.5 .9 -2 .3 0 .7C2 .3 5.5 .9 ${b+1} -3.3`));for(const s of[-1,1])blob(g,el(s*(b+1.4),-3,1.5,1.4),mørk,.6,.8);g.restore();
  if(U==='latter'||U==='undring'){g.save();g.translate(T,M);const p=U==='latter'?new Path2D(`M${-b} -2.6C-5 -.6 5 -.6 ${b} -2.6C7.6 5.6 4 8.4 0 8.4C-4 8.4 -7.6 5.6 ${-b} -2.6Z`):el(0,2,4,4.6);g.fillStyle=rgb(tone(le,.9));g.fill(p);g.lineWidth=1.6;g.strokeStyle=rgb(le);g.stroke(p);g.clip(p);g.fillStyle='#4a1518';g.fillRect(-14,-4,28,16);if(U==='latter'){g.fillStyle='#f4efe6';g.fill(sm([[-9,-3],[0,-2],[9,-3],[7,1.4],[0,2.4],[-7,1.4]]));blob(g,el(0,8,5,3),'#c8606a',.9,1)}g.restore()}
  if(A.skjegg){const s=A.skjegg;for(const a of[-1,1]){}
    blob(g,sm([[-32,8],[-27,24],[-15,25],[T-9,25],[T,26],[T+9,25],[16,25],[27,24],[32,8],[29,30],[17,47],[0,53],[-17,47],[-29,30]]),tone(s,.6),.5,2.2);
    g.lineCap='round';for(let i=0;i<5200;i++){const x=rr(-33,33),y=rr(2,54),nx=x-T,k=sqrt(max(0,1-(x/(33.5-max(0,y-18)*.42))**2));if(!k)continue;const topp=abs(x)>27?3+ (33-abs(x))*2.2:abs(nx)>12?25.5-(abs(nx)-12)*.35:23.6;if(y<topp+rr(0,2.4)||y>52.5-(x/9)**2*1.1)continue;if(abs(nx)<b+1.2&&y>M-3.2-(1-abs(nx)/12)*1&&y<M+(U==='latter'?9.4:U==='undring'?7.6:5.8)-abs(nx)*.35)continue;
      const v=rnd(),a=pi/2+x*-.012+rr(-.4,.4)+(y<30&&abs(nx)<12?nx*-.07:0),m=rr(1.4,3.4);g.strokeStyle=rgb(v<.5?tone(s,rr(.42,.85)):mix(s,'#fff',rr(.05,.5)),.75);g.lineWidth=rr(.22,.42);g.beginPath();g.moveTo(x,y);g.lineTo(x+cos(a)*m,y+sin(a)*m);g.stroke()}}
  // hår foran
  const H=A.hår;
  if(A.frisyre==='lang')vol(g,l=>{const p=T-6;
    for(const s of[-1,1]){l.fillStyle=rgb(tone(H,.72));l.fill(sm(s<0?[[p,-55],[-22,-53],[-37,-34],[-41,-4],[-43,30],[-39,58],[-30,64],[-27,44],[-31,18],[-32,-6],[-26,-26],[p-3,-43]]:[[p,-55],[18,-55],[36,-38],[41,-6],[43,30],[39,58],[30,64],[27,44],[32,18],[33,-6],[28,-24],[14,-36],[p+2,-44]]));
      strå(l,s<0?[[p,-54.5],[-24,-52],[-40,-26],[-42,10],[-42,36],[-37,62]]:[[p,-54.5],[20,-54],[39,-28],[42,8],[42,36],[37,62]],s<0?[[p,-44],[-16,-36],[-30,-14],[-31,10],[-29,34],[-28,62]]:[[p,-44],[14,-37],[30,-16],[32,10],[29,34],[28,62]],620,H,.75,2.4)}
    atop(l,()=>{fold(l,[[-34,-30],[-24,-38],[-12,-47]],6,'#ffe6b8',.3,4);fold(l,[[10,-46],[24,-40],[33,-30]],4,'#ffe6b8',.2,4)})},{r:6,d:.42,l:.18,drop:1.6});
  else if(A.frisyre==='kort')vol(g,l=>{l.fillStyle=rgb(tone(H,.7));l.fill(sm([[-34.5,2],[-37,-18],[-33,-40],[-18,-55],[4,-59],[24,-54],[35,-38],[37,-16],[34.5,2],[32,-10],[30,-24],[22,-34],[6,-37],[-12,-35],[-25,-31],[-31,-18]]));
    strå(l,[[-31,-22],[-28,-42],[-10,-55],[14,-58],[32,-40]],[[-26,-30],[-17,-36],[0,-38],[18,-36],[31,-25]],700,H,.7,2);for(const s of[-1,1])strå(l,[[s*30,-38],[s*36,-20],[s*35,1]],[[s*27,-30],[s*31,-18],[s*32.5,-2]],220,mix(H,'#c9c6c2',.35),.5,1.2);
    atop(l,()=>fold(l,[[-22,-44],[-6,-50],[10,-51]],5,'#fff0d0',.26,3.5))},{r:5,d:.4,l:.18,drop:1.1});
  if(side&&A.frisyre==='kort')vol(g,l=>{l.fillStyle=rgb(mix(S,'#c8543c',.12));l.fill(sm([[-33,-8],[-28,-11],[-25.4,-5],[-27,5],[-31,12],[-34,8]]));atop(l,()=>fold(l,[[-31,-5],[-28,-5],[-28.6,3],[-31,7]],1.5,mørk,.6))},{r:2.4,d:.4,l:.3});
  if(A.lue)vol(g,l=>{const p=sm([[-37,-22],[-39,-36],[-32,-55],[-14,-66],[6,-67],[25,-60],[36,-44],[38,-22],[0,-27]]),q=sm([[-39,-20],[-39.5,-34],[0,-41],[39.5,-34],[39,-20],[0,-26]]);l.fillStyle=rgb(A.lue);l.fill(p);atop(l,()=>{for(let i=-38;i<39;i+=4.6)fold(l,[[i,-28],[i*.86,-46],[i*.3,-66]],1.3,'#000',.34,.8)});l.fillStyle=rgb(tone(A.lue,1.12));l.fill(q);atop(l,()=>{for(let i=-40;i<41;i+=3.2)fold(l,[[i,-38],[i,-20]],.9,'#000',.3,.5)});l.fillStyle='#efe8da';for(let i=0;i<60;i++){const v=rr(0,6.3),m=rr(0,7);l.fill(el(cos(v)*m-1,-70+sin(v)*m*.8,2.4,2.2))}},{r:6,d:.45,l:.3,drop:1.6});
  if(A.briller){g.strokeStyle='#2b2220';for(const s of[-1,1]){const p=rect(T+s*14.3-10.4,-11.6,20.8,17,7);g.fillStyle='rgba(210,230,240,.1)';g.fill(p);g.save();g.clip(p);g.fillStyle='rgba(255,255,255,.13)';g.fill(poly([[T+s*14.3-7,-13],[T+s*14.3-1,-13],[T+s*14.3-9,8],[T+s*14.3-15,8]]));g.restore();g.lineWidth=1.5;g.stroke(p);g.lineWidth=1.2;g.stroke(ln([[T+s*24.6,-6],[s*34,-6]]))}g.stroke(ln([[T-4,-5],[T,-7],[T+4,-5]]))}
}
function hånd(g,x,y,a,S,type,s=1){g.save();g.translate(x,y);g.rotate(a);g.scale(s,abs(s));vol(g,l=>{l.fillStyle=rgb(S);
    if(type==='grep'){l.fill(sm([[-4,-3],[3,-4.5],[7,-3],[7.6,3],[4,5],[-3,4]]));atop(l,()=>{for(const q of[-1.6,.6,2.8])fold(l,[[2.4,q],[7.6,q+.2]],.4,'#6a2a22',.6,.25)})}
    else{l.fill(sm([[-3.6,-2],[3.6,-2],[4.4,5],[3.4,9],[-3,9],[-4.2,4]]));for(const[q,m]of[[-2.7,16.5],[-.8,18],[1.2,17.6],[3,15.4]])l.fill(tube([[q,8,1.15],[q*.9-.3,m*.75,1.05],[q*.6-1,m,.85]]));l.fill(tube([[3.4,2,1.5],[5.6,7,1.3],[5,11,1]]));atop(l,()=>{for(const q of[-1.75,.2,2.1])fold(l,[[q,8.6],[q*.8-.6,15.6]],.35,'#6a2a22',.65,.2)})}},{r:1.7,d:.4,l:.3,dark:'#4a1420'});g.restore()}
const kopp=(g,x,y,f='#2f5d57')=>{g.save();g.translate(x,y);vol(g,l=>{l.strokeStyle=rgb(tone(f,.8));l.lineWidth=1.3;l.stroke(el(5.6,0,3,3.4));l.fillStyle=rgb(f);l.fill(rect(-5,-5.5,10,11,1.6));for(let i=0;i<30;i++){l.fillStyle='rgba(255,255,255,.35)';l.fill(el(rr(-4.6,4.6),rr(-4,5),.16,.16))}},{r:2.4,d:.5,l:.45});g.fillStyle='#ece9e2';g.fill(el(0,-5.4,5,1.2));g.fillStyle='#38200f';g.fill(el(0,-5.2,4.3,.85));g.restore()};
function sko(g,x,y,side,f){vol(g,l=>{l.fillStyle='#2a2624';l.fill(side?rect(x-7,y-2.6,29,3.4,1.4):rect(x-6,y-2.8,12,3.6,1.4));l.fillStyle=rgb(f);l.fill(side?sm([[x-6,y-2],[x-6.4,y-10],[x-4,y-15],[x+5,y-15],[x+9,y-9.5],[x+16,y-7.6],[x+20.6,y-5],[x+21,y-2.6],[x+12,y-1.6]]):sm([[x-5.6,y-2],[x-5.9,y-6],[x-4.4,y-12],[x+4.4,y-12],[x+5.9,y-6],[x+5.6,y-2]]));
    atop(l,()=>{korn(l,rect(x-20,y-30,60,40),.12,.3);l.strokeStyle='#e8dfc8';l.lineWidth=.55;for(let i=0;i<4;i++){l.beginPath();side?(l.moveTo(x+4+i*2.4,y-13.4+i*1.6),l.lineTo(x+7+i*2.2,y-11.4+i*1.3)):(l.moveTo(x-2.4,y-11+i*1.7),l.lineTo(x+2.4,y-10.4+i*1.7));l.stroke()}fold(l,side?[[x-5,y-8],[x+3,y-6],[x+10,y-7]]:[[x-5,y-5],[x,y-6.4],[x+5,y-5]],.5,'#000',.5,.3)})},{r:2.6,d:.5,l:.35})}
