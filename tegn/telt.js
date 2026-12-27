// Bil og telt. Bilen er den samme som drar campingvognen. Teltet ligger i laget ute, så det kan pakkes ned
const TELTFORM='M52 -2C76 -165 186 -277 300 -278C414 -277 524 -165 548 -2Z',TELTDØR='M262 -2L262 -138Q264 -214 318 -216Q372 -214 374 -138L374 -2Z';
// Lyslenka følger teltduken
const teltbue=u=>{const b=(a,p,c,d)=>(1-u)**3*a+3*(1-u)**2*u*p+3*(1-u)*u*u*c+u**3*d;return[b(52,76,186,300),b(-2,-165,-277,-278)]};
function teltet(g,snø){const F='#d99a45',T='#3f5f5c';
  g.lineWidth=.9;g.strokeStyle='#e8e0cc';for(const[a,b,c,d]of[[92,-120,44,10],[508,-120,556,10],[150,-205,46,2],[450,-205,554,2]]){g.stroke(poly([[a,b],[c,d]],false));g.fillStyle='#8d9499';g.fill(rect(c-1.4,d-4,2.8,8,1))}
  const P=new Path2D(TELTFORM);vol(g,l=>{l.fillStyle=F;l.fill(P);atop(l,()=>{
    for(const[x,m]of[[150,1],[450,-1]]){l.fillStyle='rgba(122,70,20,.2)';l.fill(new Path2D(`M300 -290C${300-m*70} -230 ${x+m*20} -120 ${x} 5L${m>0?40:560} 5L${m>0?40:560} -290Z`));l.lineWidth=5;l.strokeStyle=T;l.stroke(new Path2D(`M300 -279C${300-m*70} -230 ${x+m*20} -120 ${x} 0`))}
    l.fillStyle=T;l.fillRect(30,-26,540,30);l.fill(new Path2D('M206 -262Q300 -226 394 -262L394 -290L206 -290Z'));
    for(let i=0;i<26;i++){const x=rr(70,530),y=rr(-190,-30);fold(l,[[x,y],[x+rr(-9,9),y+rr(24,60)]],2.4,rnd()<.5?'#fff':'#5a300c',.16,3)}korn(l,rect(40,-290,520,295),.05,.35)})},{r:15,d:.42,l:.4,dark:'#4a2a18'});
  // små vinduer med duk som er rullet opp
  for(const x of[98,454]){vol(g,l=>{l.fillStyle='#f0e4c6';l.fill(rect(x,-116,50,44,6))},{r:1.6,d:.3,l:.4});g.fillStyle='#55706c';g.fill(rect(x+4,-112,42,36,4));g.strokeStyle='rgba(240,228,198,.8)';g.lineWidth=1.6;g.stroke(poly([[x+25,-112],[x+25,-76]],false));vol(g,l=>{l.fillStyle=T;l.fill(rect(x-1,-122,52,9,4))},{r:2,d:.4,l:.4})}
  // luke med glidelås
  const Q=new Path2D(TELTDØR);vol(g,l=>{l.fillStyle='#e6ae5a';l.fill(Q);atop(l,()=>korn(l,rect(250,-220,130,222),.05,.35))},{r:5,d:.3,l:.35});g.strokeStyle=T;g.lineWidth=3;g.stroke(Q);g.setLineDash([2,1.6]);g.lineWidth=1.6;g.strokeStyle='#f0e4c6';g.stroke(poly([[318,-212],[318,-4]],false));g.setLineDash([]);
  LYSPÆRER.length=0;for(let i=0;i<13;i++){const v=.34+.66*i/6,[x,y]=teltbue(i<7?v:2.66-v-1+.34),X=i<7?x:600-x;LYSPÆRER.push([X,y+3]);g.fillStyle='#e9dfc4';g.fill(el(X,y+3,2.4,3))}
  if(snø)vol(g,q=>{q.fillStyle='#f4f8fd';q.fill(sm([[128,-196],[180,-246],[240,-276],[300,-286],[360,-276],[420,-246],[472,-196],[420,-226],[360,-252],[300,-258],[240,-250],[180,-228]]))},{r:5,d:.3,l:.4,dark:'#5a74a0'})}
function teltDør(g){const P=new Path2D(TELTDØR);g.fillStyle='#3b2a1c';g.fill(P);g.save();g.clip(P);let q=g.createRadialGradient(318,-150,4,318,-120,150);q.addColorStop(0,'#ffe2a0');q.addColorStop(.5,'#c07f3c');q.addColorStop(1,'#54361f');g.fillStyle=q;g.fillRect(255,-220,130,222);fold(g,[[290,-214],[284,-40]],2,'#4a2a12',.4,2);fold(g,[[346,-214],[352,-40]],2,'#4a2a12',.4,2);g.fillStyle='#6b4a30';g.fill(poly([[255,2],[285,-44],[351,-44],[385,2]]));
  // to soveposer med puter, og en lykt i taket
  for(const[x,f]of[[297,'#a8483a'],[339,'#3f6f86']]){vol(g,l=>{l.fillStyle=f;l.fill(sm([[x-15,-42],[x+15,-42],[x+(x<318?14:24),-2],[x-(x<318?24:14),-2]]));atop(l,()=>{for(const y of[-34,-25,-14])fold(l,[[x-26,y],[x+26,y]],1.6,'#120a0a',.35,1.2)})},{r:4,d:.4,l:.4});vol(g,l=>{l.fillStyle='#f0e8d6';l.fill(rect(x-14,-52,28,13,6))},{r:3,d:.35,l:.4})}
  g.strokeStyle='#2a2420';g.lineWidth=1;g.stroke(poly([[318,-216],[318,-184]],false));vol(g,l=>{l.fillStyle='#ffedb8';l.fill(rect(311,-182,14,17,4));l.fillStyle='#34393c';l.fill(rect(310,-186,16,5,2));l.fill(rect(310,-166,16,4,2))},{r:1.4,d:.3,l:.4});g.restore();
  g.strokeStyle='#3f5f5c';g.lineWidth=3;g.stroke(P);for(const m of[1,-1])vol(g,l=>{l.fillStyle='#e6ae5a';l.fill(tube([[318-m*56,-10,5],[318-m*58,-90,7],[318-m*55,-150,6]]));l.fillStyle='#3f5f5c';l.fill(rect(318-m*58-7,-96,14,4,1))},{r:3,d:.45,l:.4})}
// Bakdøra på bilen er åpen mens de går inn og ut
function bilDør(g){g.save();g.translate(BILX,0);g.fillStyle='#121417';g.fill(poly([[106,-166],[192,-167],[194,-52],[150,-52],[146,-74],[106,-112]]));vol(g,l=>{l.fillStyle='#5a4f47';l.fill(sm([[112,-140],[128,-142],[136,-100],[186,-94],[188,-78],[142,-78],[118,-104]]))},{r:4,d:.4,l:.3});vol(g,l=>{l.fillStyle='#46647c';l.fill(poly([[193,-168],[193,-52],[214,-42],[214,-176]]));l.fillStyle='#1c2428';l.fill(poly([[197,-164],[197,-124],[211,-120],[211,-170]]))},{r:3,d:.45,l:.4,drop:2});g.restore()}
KJT.telt={...KJT.vogn,boks:[560,-308,620,370],hjul:[BILX+104,BILX+392],start:BILX,lengde:480,bredde:.52,bak:[BILX+8,-108],dørrute:null,ruter:[],inn:[740,122],last:[600,-70],bilder:[78,128,196],
  skygger:[[BILX+6,BILX+476]],dør:teltDør,bildør:bilDør,tegn:(l,v)=>personbil(l,v),ute:teltet};
