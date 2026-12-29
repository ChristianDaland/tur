// Zoom og flytting med fingrene: to fingre zoomer rundt punktet mellom dem, og én finger flytter bildet.
// zoom er 1 når leiren fyller høyden på skjermen. KAM.x er midten av bildet, og KAM.y hvor mye det er løftet, begge i cm
const maxZoom=4,minZoom=()=>max(.5,min(1,w/(VX1-VX0)/s0)),fri=()=>abs(zoom-1)>.02;
const iVerden=(px,py)=>[(px-w/2)/s+KAM.x,VY1-KAM.y-(h-py)/s];
function klem(){const W=w/s,H=h/s,b=VX1-VX0;KAM.x=W>=b?(VX0+VX1)/2:max(VX0+W/2,min(VX1-W/2,KAM.x));KAM.y=max(0,min(VY1-VY0-H,KAM.y))}
// Stedet [X,Y] i leiren skal ligge under punktet px,py på skjermen
function settZoom(z,px,py,[X,Y]=iVerden(px,py)){zoom=max(minZoom(),min(maxZoom,z));s=s0*zoom;KAM.x=X-(px-w/2)/s;KAM.y=VY1-Y-(h-py)/s;klem();visZoom()}
function visZoom(){const k=$('helt'),v=!fri()||!!REISE;if(k.hidden!==v)k.hidden=v}
// Kalles for hvert bilde: tilbake til hele bildet når noen har bedt om det, eller når reisen starter
function zoomSteg(dt){if(REISE)KAM.hel=true;if(KAM.hel){if(!fri()){zoom=1;s=s0;KAM.hel=false}else{const z=lerp(zoom,1,min(1,dt*5));settZoom(z,w/2,h/2)}visZoom()}
  // Under en historie følger bildet med opp og ned også
  if(HIST&&fri()&&!(KAM.hånd>t)){KAM.y+=(VY1-(-62+h/s/2)-KAM.y)*min(1,dt*1.6)}else if(!fri()&&!(KAM.hånd>t))KAM.y*=1-min(1,dt*1.6);klem()}
const helt=()=>{KAM.hel=true;KAM.hånd=0};
{const F=new Map;let ned=null,klyp=null;
  const begynn=()=>{const p=[...F.values()];if(p.length===1)ned={x:p[0].x,y:p[0].y,kx:KAM.x,ky:KAM.y,flyttet:!!klyp};if(p.length===2){const[a,b]=p,m=[(a.x+b.x)/2,(a.y+b.y)/2];klyp={d:max(20,hypot(a.x-b.x,a.y-b.y)),z:zoom,sted:iVerden(...m)};ned=null;KAM.hel=false;KAM.hånd=t+20}if(!p.length)ned=klyp=null};
  c.addEventListener('pointerdown',e=>{if(F.size>1)return;F.set(e.pointerId,{x:e.clientX,y:e.clientY});try{c.setPointerCapture(e.pointerId)}catch{}begynn()});
  c.addEventListener('pointermove',e=>{const f=F.get(e.pointerId);if(!f)return;f.x=e.clientX;f.y=e.clientY;if(REISE)return;
    if(F.size===2){const[a,b]=[...F.values()];settZoom(klyp.z*hypot(a.x-b.x,a.y-b.y)/klyp.d,(a.x+b.x)/2,(a.y+b.y)/2,klyp.sted);KAM.hånd=t+20;skarpere()}
    else if(ned){const x=f.x-ned.x,y=f.y-ned.y;if(hypot(x,y)>8)ned.flyttet=true;if(ned.flyttet){KAM.x=ned.kx-x/s;KAM.y=ned.ky+y/s;KAM.hel=false;klem();KAM.hånd=t+20}}});
  c.addEventListener('pointerup',e=>{if(!F.delete(e.pointerId))return;if(ned&&!ned.flyttet&&!F.size)trykk(e.clientX,e.clientY);begynn()});
  c.addEventListener('pointercancel',e=>{if(F.delete(e.pointerId))begynn()});
  // Styreflate og mus, og Safari som ellers zoomer hele siden
  c.addEventListener('wheel',e=>{e.preventDefault();if(REISE)return;KAM.hel=false;settZoom(zoom*Math.exp(-max(-60,min(60,e.deltaY))*(e.ctrlKey?.012:.004)),e.clientX,e.clientY);KAM.hånd=t+20;skarpere()},{passive:false});
  document.addEventListener('gesturestart',e=>e.preventDefault())}
$('helt').onclick=()=>{helt();skarpere()};
// Når bildet er zoomet inn og fingrene er i ro, tegnes personene og dyret om med flere detaljer
let skarpVent;function skarpere(){clearTimeout(skarpVent);skarpVent=setTimeout(()=>{const n=KAM.hel||zoom<1.3?1:zoom<2?1.4:1.8;if(n!==tett&&klarNå&&!REISE){tett=n;byggFolk()}},700)}
