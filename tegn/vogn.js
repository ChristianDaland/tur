// Kjøretøyene. Alt som skiller bobilen fra bil med campingvogn står i KJT, og KJ er det som er i leiren nå. Mål i cm.
// boks: hvor tegningen ligger. hjul: x for hvert hjul. ruter: rutene som lyser i mørket. sete: der hodene er når de kjører
const BILX=578,KJT={
  bobil:{boks:[-70,-308,880,370],hjul:[140,628],lengde:735,bredde:.58,fra:-1500,lykt:[709,-111],bak:[11,-148],eksos:-6,dørrute:[281,-224,102,68],ruter:[],
    sete:{fører:508,pass:458,dyr:328,y:-187,dyrY:-178,z:.86,dyrZ:1,glans:0},boble:{dyr:[330,226],pass:[462,236],fører:[512,236]},
    foran:'M424 -148L424 -220Q426 -232 440 -232L520 -232Q536 -230 546 -218L560 -201L560 -148Z',bakrute:'M288 -224L376 -224Q383 -224 383 -217L383 -163Q383 -156 376 -156L288 -156Q281 -156 281 -163L281 -217Q281 -224 288 -224Z',
    skygger:[[10,730]],dør:g=>åpenDør(g),tegn:(l,v)=>{bobil(l);if(v)vol(l,q=>{q.fillStyle='#f4f8fd';q.fill(sm([[14,-282],[22,-294],[60,-303],[240,-304],[440,-303],[500,-290],[548,-258],[500,-277],[440,-290],[240,-290],[50,-288]]))},{r:4,d:.3,l:.4,dark:'#5a74a0'})}},
  vogn:{boks:[-50,-308,1210,370],hjul:[170,BILX+104,BILX+392],lengde:1060,bredde:.76,fra:-1650,lykt:[BILX+464,-88],bak:[-24,-132],eksos:BILX-4,dørrute:[298,-236,60,62],inn:[740,122],bildør:g=>bilDør(g),ruter:[[14,-230,102,74],[150,-230,92,74],[402,-230,48,54]],
    sete:{fører:BILX+270,pass:BILX+228,dyr:BILX+146,y:-147,dyrY:-141,z:.66,dyrZ:.72,glans:BILX-220},boble:{dyr:[BILX+146,206],pass:[BILX+230,206],fører:[BILX+272,206]},
    foran:`M${BILX+200} -124v-42h52q26 4 44 16l30 26Z`,bakrute:`M${BILX+106} -124v-41l86 -1v42Z`,skygger:[[-20,486],[BILX+6,BILX+476]],dør:g=>vognDør(g,true),tegn:(l,v)=>{personbil(l,v);campingvogn(l,v)}}};
let KJ=KJT.bobil;
const DØRÅ=[276,-262,104,206];
// Døra er hengslet til venstre. Åpen står den rett ut mot oss, og vi ser inn
function vognDør(g,åpen){const[x,y,w,h]=DØRÅ;if(!åpen){vol(g,l=>{l.fillStyle='#eef0ee';l.fill(rect(x,y,w,h,9));atop(l,()=>{l.fillStyle='#d3d8d8';l.fill(rect(x+10,-150,w-20,82,5));fold(l,[[x+12,-108],[x+w-12,-108]],1.6,'#2a3440',.25,1.2)})},{r:4,d:.3,l:.4});g.strokeStyle='rgba(30,36,42,.55)';g.lineWidth=1.4;g.stroke(rect(x,y,w,h,9));vognrute(g,298,-236,60,62);vol(g,l=>{l.fillStyle='#2a2e32';l.fill(rect(x+w-17,-164,10,20,3))},{r:1.4,d:.4,l:.5,drop:1});return}
  g.fillStyle='#24272a';g.fill(rect(x-2,y-2,w+4,h+4,9));g.save();g.clip(rect(x+4,y+4,w-8,h-6,6));let q=g.createLinearGradient(x,y,x+w*.6,y+h);q.addColorStop(0,'#ffe9ba');q.addColorStop(.55,'#e0b277');q.addColorStop(1,'#80593a');g.fillStyle=q;g.fillRect(x,y,w,h);
  const tre=(X,Y,W,H,f)=>vol(g,l=>{l.fillStyle=f;l.fill(rect(X,Y,W,H,2));atop(l,()=>korn(l,rect(X,Y,W,H),.05,.4))},{r:2,d:.3,l:.25});tre(x+2,y+2,56,46,'#d9bd92');g.strokeStyle='rgba(60,30,12,.5)';g.lineWidth=.8;g.stroke(poly([[x+30,y+4],[x+30,y+46]],false));
  // vindu med gardiner over sofaen, puter og et lite kjøkken
  g.fillStyle='#8fb0b4';g.fill(rect(x+8,-206,44,38,3));for(const X of[x+5,x+44])vol(g,l=>{l.fillStyle='#c9604a';l.fill(rect(X,-210,11,46,3))},{r:2,d:.35,l:.3});tre(x+2,-134,58,80,'#c9a274');g.fillStyle='#34393c';g.fill(rect(x,-140,62,7,1.5));vol(g,l=>{l.fillStyle='#b9483a';l.fill(rect(x+12,-153,14,13,3));l.fillStyle='#d8dcdc';l.fill(rect(x+36,-150,12,10,2))},{r:2});
  tre(x+66,y,9,h,'#b58d5e');vol(g,l=>{l.fillStyle='#4f7a78';l.fill(rect(x+75,-122,40,66,5));l.fillStyle='#e0c56a';l.fill(rect(x+78,-146,26,26,7))},{r:4,d:.4,l:.3});blob(g,el(x+48,y+10,18,6),'#fff6d0',1,7);g.restore();
  // dørbladet på høykant, og krakken foran
  vol(g,l=>{l.fillStyle='#e3e6e4';l.fill(poly([[x+1,y],[x+1,y+h],[x-23,y+h+9],[x-23,y-6]]));atop(l,()=>{l.fillStyle='#6d8890';l.fill(poly([[x-4,-236],[x-4,-176],[x-18,-173],[x-18,-240]]));fold(l,[[x-20,y],[x-20,y+h+9]],2,'#fff',.6,1)})},{r:3,d:.45,l:.4,drop:2});
  vol(g,l=>{l.fillStyle='#8d9499';for(const X of[300,350])l.fill(poly([[X,-20],[X+4,-20],[X+(X<320?0:8),8],[X-(X<320?6:-2),8]]));l.fillStyle='#4a5055';l.fill(rect(294,-26,66,8,2))},{r:1.8,d:.5,l:.5})}
function vognrute(g,x,y,w,h){const r=9;ruteglass(g,`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`,x,y,w,h)}
function campingvogn(g,snø){
  // draget med gasskoffert og nesehjul, og sykkelen på stativet
  vol(g,l=>{l.fillStyle='#8d9499';l.fill(poly([[470,-60],[582,-54],[590,-50],[582,-46],[470,-46]]));l.fill(rect(541,-104,5,60,1));l.fill(rect(576,-60,16,7,3))},{r:1.8,d:.5,l:.5});felgliten(g,543,-34,12);sykkel(g,543,-100,'#c8502e');
  g.fillStyle='#17191c';g.fill(rect(-6,-52,480,20,5));g.fill(el(170,-38,52,54));vol(g,l=>{l.fillStyle='#4a5055';for(const X of[2,440])l.fill(poly([[X,-40],[X+10,-40],[X+13,-24],[X-3,-24]]))},{r:1,d:.4,l:.4});
  const P=new Path2D('M-20 -44L-28 -110Q-32 -240 -16 -282Q-9 -299 12 -300L438 -300Q466 -300 473 -282Q490 -220 490 -150Q490 -90 480 -44L224 -44Q220 -90 170 -90Q120 -90 116 -44Z');
  vol(g,l=>{l.fillStyle='#e9ebe8';l.fill(P);atop(l,()=>{const q=l.createLinearGradient(0,-300,0,-44);for(const[p,f]of[[0,'rgba(255,255,255,.6)'],[.2,'rgba(255,255,255,0)'],[.62,'rgba(120,140,150,.08)'],[1,'rgba(70,84,84,.42)']])q.addColorStop(p,f);l.fillStyle=q;l.fillRect(-60,-310,600,300);
    l.fillStyle='#b9bfc0';l.fillRect(-60,-80,600,40);for(const y of[-80,-68,-57])fold(l,[[-40,y],[500,y]],1.5,'#1c242c',.4,1);
    l.fillStyle='#50666e';l.fill(new Path2D('M-40 -136Q120 -132 270 -116L270 -106Q120 -122 -40 -124Z'));l.fillStyle='#c8502e';l.fill(new Path2D('M-40 -119Q120 -117 270 -101L270 -97Q120 -112 -40 -114Z'));l.fillStyle='#50666e';l.fill(new Path2D('M380 -104Q440 -98 500 -84L500 -94Q440 -110 380 -116Z'));
    fold(l,[[-40,-284],[500,-284]],1.6,'#2a3440',.25,1.5);l.lineWidth=1.2;l.strokeStyle='rgba(30,36,42,.45)';l.stroke(rect(396,-160,62,34,4));l.stroke(rect(20,-106,60,22,3));l.lineWidth=6;l.strokeStyle='#8f9698';l.stroke(el(170,-38,51,53))})},{r:13,d:.36,l:.42,dark:'#2a3442'});
  vol(g,l=>{l.fillStyle='#e6e9e6';l.fill(sm([[486,-112],[520,-104],[528,-60],[482,-52]]))},{r:5,d:.4,l:.4});
  vognrute(g,14,-230,102,74);vognrute(g,150,-230,92,74);vognrute(g,402,-230,48,54);vognDør(g);
  g.fillStyle='#b8231f';g.fill(rect(-27,-150,7,38,2));g.fillStyle='#e8983a';g.fill(rect(-27,-160,7,9,2));for(const x of[96,250,452])g.fill(rect(x,-74,11,5,1.4));vol(g,l=>{l.strokeStyle='#5a6166';l.lineWidth=4;l.stroke(ln([[-24,-190],[-34,-184],[-34,-172],[-26,-166]]))},{r:1.2,d:.4,l:.4});
  // kassetten som markisen rulles inn i, og takluka
  vol(g,l=>{l.fillStyle='#d9dddd';l.fill(rect(150,-307,60,9,3))},{r:2,d:.4,l:.4});vol(g,l=>{l.fillStyle='#eceeee';l.fill(rect(34,-303,436,15,5));l.fillStyle='#c9cdcf';l.fill(rect(34,-303,9,15,3));l.fill(rect(461,-303,9,15,3))},{r:3,d:.4,l:.5,drop:2});
  if(snø)vol(g,q=>{q.fillStyle='#f4f8fd';q.fill(sm([[-18,-284],[-8,-300],[30,-306],[230,-307],[440,-306],[470,-296],[476,-280],[440,-294],[230,-296],[20,-294]]))},{r:4,d:.3,l:.4,dark:'#5a74a0'});felg(g,170,-35,35)}
function felgliten(g,x,y,r){vol(g,l=>{l.fillStyle='#202022';l.fill(el(x,y,r*.5,r))},{r:2,d:.5,l:.3})}
function personbil(g,snø){const F='#46647c',u=BILX;g.save();g.translate(u,0);g.fillStyle='#15171a';g.fill(rect(16,-52,446,28,8));for(const x of[104,392])g.fill(el(x,-38,48,49));
  // takboks
  vol(g,l=>{l.fillStyle='#2c3136';for(const x of[92,226])l.fill(rect(x,-188,9,14,1));l.fill(sm([[62,-188],[70,-204],[130,-212],[220,-211],[264,-198],[278,-188],[200,-185],[110,-185]]))},{r:4,d:.45,l:.4});
  const P=new Path2D('M8 -40L3 -90Q2 -110 10 -122L32 -164Q38 -175 56 -177L246 -179Q278 -178 302 -161L354 -125Q430 -117 462 -100Q477 -90 479 -62L475 -38L440 -34Q436 -84 392 -84Q348 -84 344 -30L152 -30Q148 -84 104 -84Q60 -84 56 -34Z');
  vol(g,l=>{l.fillStyle=F;l.fill(P);atop(l,()=>{const q=l.createLinearGradient(0,-180,0,-34);for(const[p,f]of[[0,'rgba(255,255,255,.34)'],[.3,'rgba(255,255,255,0)'],[.42,'rgba(255,255,255,.34)'],[.52,'rgba(255,255,255,.02)'],[.74,'rgba(255,255,255,.1)'],[1,'rgba(20,26,30,.5)']])q.addColorStop(p,f);l.fillStyle=q;l.fillRect(-10,-190,500,170);l.fillStyle='#2c3136';l.fillRect(-10,-50,500,20);l.lineWidth=6;l.strokeStyle='#2c3136';for(const x of[104,392])l.stroke(el(x,-36,47,49));
    l.lineWidth=1.3;l.strokeStyle='rgba(12,18,24,.6)';l.stroke(new Path2D('M103 -168L103 -120Q108 -98 146 -72L150 -50'));l.stroke(poly([[196,-168],[196,-50]],false));l.stroke(new Path2D('M330 -122Q342 -90 338 -50'));l.stroke(new Path2D('M356 -122Q420 -112 462 -96'));fold(l,[[12,-112],[460,-96]],1.8,'#fff',.35,1.4);fold(l,[[20,-72],[340,-70]],2,'#0c141c',.35,2)})},{r:10,d:.45,l:.4,dark:'#141e2a'});
  ruteglass(g,'M34 -126L50 -160Q53 -164 60 -164L97 -165L97 -125Z',34,-165,64,41);ruteglass(g,'M106 -124v-41l86 -1v42Z',106,-166,86,42);ruteglass(g,'M200 -124v-42h52q26 4 44 16l30 26Z',200,-166,126,42);
  vol(g,l=>{l.fillStyle='#16181b';l.fill(rect(158,-114,20,5,2));l.fill(rect(300,-112,20,5,2));l.fill(sm([[306,-136],[320,-138],[326,-128],[322,-118],[306,-119]]))},{r:1.8,d:.4,l:.5,drop:1});
  vol(g,l=>{l.fillStyle='#b8231f';l.fill(sm([[5,-120],[15,-122],[18,-98],[4,-92]]));l.fillStyle='#e6edf1';l.fill(sm([[444,-103],[466,-96],[476,-80],[454,-86]]))},{r:2,d:.35,l:.6});g.fillStyle='#e8983a';g.fill(rect(344,-92,9,4,1));
  if(snø)vol(g,q=>{q.fillStyle='#f4f8fd';q.fill(sm([[64,-198],[80,-212],[140,-218],[220,-217],[262,-204],[272,-194],[220,-205],[130,-206]]));q.fill(sm([[362,-125],[420,-119],[456,-104],[420,-110],[380,-115]]))},{r:3,d:.3,l:.4,dark:'#5a74a0'});for(const x of[104,392])felg(g,x,-35,35);g.restore()}
