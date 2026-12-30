// Valgene: hvem som er med, avatar-generatoren, dyret og koden som flytter figurene
const lag=(n,o={},...b)=>{const e=document.createElement(n);for(const k in o)k.startsWith('aria-')||k==='for'||k==='role'?e.setAttribute(k,o[k]):e[k]=o[k];e.append(...b);return e};
const portrett=(c,a)=>{const g=c.getContext('2d'),d=c.width;seed=11;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,d,d);g.fillStyle='#cfd8c4';g.fillRect(0,0,d,d);g.setTransform(d/150,0,0,d/150,d/2,d*.52);const T=tolk(a);ansikt(g,{...T,vend:2.5});forlokker(g,T)};
// Bildene i menyen lages ett og ett mens ingen venter. Åpnes menyen før de er ferdige, vises den med en gang, og bildene kommer etter hvert
const bilder={},dyrebilde={},blankt=()=>{const c=mk(144,144),g=c.getContext('2d');g.fillStyle='#cfd8c4';g.fillRect(0,0,144,144);c.setAttribute('aria-hidden','true');return c};let venter=[],fyller=0;
const lagFolkebilde=a=>{const n=JSON.stringify(a);if(!bilder[n]){const før=seed,c=mk(144,144);portrett(c,a);bilder[n]=c;seed=før}return bilder[n]};
function lagDyrebilde(s){if(dyrebilde[s])return dyrebilde[s];const før=seed;seed=5;const D=lagDyr(s,1.1,.35,true),c=blankt(),g=c.getContext('2d'),X=s==='dachs',z=(X?.66:.82)/D.cm;g.translate(X?62:60,X?122:134);g.scale(z,z);tegnDyr(g,D,dyrStill(D,D.katt?'stå':'sitte',1));seed=før;return dyrebilde[s]=c}
function fyllBilder(){fyller=0;const[c,lag]=venter.shift()||[];if(!c)return;if(c.isConnected)c.getContext('2d').drawImage(lag(),0,0);if(venter.length)fyller=setTimeout(fyllBilder,c.isConnected?30:0)}
function iMenyen(ferdig,lag){const c=blankt();if(ferdig)c.getContext('2d').drawImage(ferdig,0,0);else{venter.push([c,lag]);fyller||=setTimeout(fyllBilder,60)}return c}
const minibilde=a=>iMenyen(bilder[JSON.stringify(a)],()=>lagFolkebilde(a)),dyrMini=s=>iMenyen(dyrebilde[s],()=>lagDyrebilde(s));
let menykø=0;function forberedMeny(){if(++menykø%15||!klarNå||REISE)return;const a=SET.avatarer.find(a=>!bilder[JSON.stringify(a)]);if(a){lagFolkebilde(a);return}const s=DYRSLAG.find(s=>!dyrebilde[s]);if(s)lagDyrebilde(s);else if(!mlSist)månelinje()}
function tegnHvem(){const h=$('folk');h.replaceChildren(...SET.avatarer.map((a,i)=>{const på=SET.med.includes(i),n=a.navn||verdi(a.kjønn);return lag('div',{className:'kort'},lag('button',{className:'velg','aria-pressed':på,'aria-label':n,onclick:()=>{if(på)return;SET.med=[SET.med[1],i];husk();tegnHvem();byggFolk();h.children[i].firstChild.focus()}},minibilde(a),lag('span',{textContent:n})),lag('button',{className:'blyant',textContent:'✎ '+O.endre,'aria-label':O.endre+' '+n,onclick:()=>rediger(i)}))}))}
function tegnDyrvalg(){const h=$('dyrene');h.replaceChildren(...DYRSLAG.map((s,i)=>lag('div',{className:'kort'},lag('button',{className:'velg','aria-pressed':SET.dyr===s,onclick:()=>{SET.dyr=s;husk();tegnDyrvalg();tegnHistorier();byggFolk();h.children[i].firstChild.focus()}},dyrMini(s),lag('span',{textContent:O.slag[s]})))))}
function tegnSteder(){$('stedene').replaceChildren(...Object.keys(STEDER).map(n=>lag('button',{'aria-pressed':SET.plass===n,onclick:()=>{if(SET.plass===n)return;SET.plass=n;husk();værlinje();tegnSteder();tegnHistorier();lerretTekst();if(!startReise())bygg();$('stedene').querySelector('[aria-pressed=true]').focus()}},O.steder[n])))}
function tegnBiler(){$('bilene').replaceChildren(...Object.keys(KJT).map(n=>lag('button',{'aria-pressed':SET.bil===n,onclick:()=>{if(SET.bil===n)return;SET.bil=n;husk();tegnBiler();lerretTekst();if(REISE)hoppReise();else if(HIST)stoppHistorie();$('bilene').querySelector('[aria-pressed=true]').focus()}},O.biler[n])))}
$('hopp').onclick=hoppReise;
// Hvor ofte de reiser av seg selv, og hvor lenge det er mellom historiene
const tidstekst=m=>m===1440?O.døgn:m%60?m===1?O.minutt:O.minutter.replace('{}',m):m===60?O.time:O.timer.replace('{}',m/60);
function tidsvalg(){$('reisevalg').replaceChildren(new Option(O.reisManuelt,'manuelt'),new Option(O.reisAuto,'auto'));$('reisevalg').value=SET.reis?'auto':'manuelt';$('reisetid').replaceChildren(...REISETID.map(m=>new Option(tidstekst(m),m)));$('reisetid').value=SET.reis||60;$('histtid').replaceChildren(...HISTTID.map(m=>new Option(tidstekst(m),m)));$('histtid').value=SET.histtid;tidsrader()}
const tidsrader=()=>{$('reiserad').hidden=$('reisehjelp').hidden=!SET.reis;$('histrad').hidden=SET.historier===false};
// Tiden til neste reise regnes fra da valget ble gjort
const settReis=m=>{SET.reis=m;ANKOMST={sted:SET.plass,tid:Date.now()};lagre('tur-reise',ANKOMST);husk();tidsrader()};
$('reisevalg').onchange=()=>settReis($('reisevalg').value==='auto'?+$('reisetid').value:0);$('reisetid').onchange=()=>settReis(+$('reisetid').value);
$('histtid').onchange=()=>{SET.histtid=+$('histtid').value;if(!HIST)nesteHist=t+SET.histtid*60;husk()};
const lerretTekst=()=>c.setAttribute('aria-label',O.lerret[SET.plass].replace('{}',O.medBil[SET.bil]));
function tegnHistorier(){$('historiene').replaceChildren(...Object.entries({...HISTORIER,...UTFLUKT}).map(([n,h])=>{const kan=kanSpille(h),på=HIST?.n===n||REISE?.tøm===n;return lag('button',{'aria-pressed':på,disabled:!kan,onclick:()=>{if(på){REISE?hoppReise():stoppHistorie();tegnHistorier();return}if(startHistorie(n))vis(false)}},navnet(h),...(kan?[]:[lag('small',{textContent:O.krav[h.krav]})]))}))}
let redNr=0,forsink;const FARGER=['hud','øyne','hår','jakke','bukse','sko','plaggfarge','skjerffarge'];
// Figuren kan snus rundt i seks trinn: rett mot oss, på skrå og fra siden mot høyre, bakfra, og så fra siden og på skrå mot venstre.
// snudd er et tall mellom trinnene mens fingeren drar, og figuren smalner av på vei til neste, som når de snur seg i leiren
let snudd=0,snurrer=0,FIG=null;const STABLET=matchMedia('(min-width:700px) and (min-height:600px)');
const trinn=()=>((Math.round(snudd)%6)+6)%6;
function figurhode(a,n,d){const c=mk(d,d),g=c.getContext('2d'),T=tolk(a);seed=11;g.setTransform(d/150,0,0,d/150,d/2,d*.52);
  if(n<2){ansikt(g,{...T,vend:n?9:2.5});forlokker(g,T)}else if(n===2){profil(g,T);if(LANGT.includes(T.frisyre)&&T.frisyre!=='bob'){g.scale(1+((T.bredde||1)-1.1)*.14,1);profilHår(g,{...T,plagg:'lue'})}}else{bakhode(g,T);bakhår(g,T)}return c}
function figur(hel){const a=SET.avatarer[redNr],n=JSON.stringify(a),k=STABLET.matches?3.4:3.2;if(FIG?.n!==n||FIG.k!==k)FIG={n,k,hoder:{}};if(!FIG.P||hel&&!FIG.hel){seed=9;FIG.P=lagPerson(tolk(a),k,[''],hel?[0,1]:[0]);FIG.hel=hel}return FIG}
function tegnFigur(){const v=trinn(),m=v>3?6-v:v,s=v>3?-1:1,F=figur(m>0),a=SET.avatarer[redNr],st=STABLET.matches,c=$('prøve'),B=st?760:900,H=st?1240:600,d=st?560:540,g=c.getContext('2d');if(c.width!==B||c.height!==H){c.width=B;c.height=H}
  const smal=1-abs(snudd-Math.round(snudd))*.36,h=F.hoder[m]||=figurhode(a,m,d),P=m===2?{...STÅR.side(1),profil:1}:m>2?STÅR.bak(1):STILL.stå(1),D=m===1?{...F.P,hode:{...F.P.hode,0:F.P.hode[1]}}:F.P,z=(st?3.15:3)*F.P.skala;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#cfd8c4';g.fillRect(0,0,B,H);g.save();g.translate(st?B/2:270,0);g.scale(smal*s,1);g.drawImage(h,-d/2,st?-24:30);g.restore();
  g.setTransform(z*smal*s*(m===1?.92:1),0,0,z,st?B/2:705,st?1212:582);tegnPerson(g,D,P);c.dataset.trinn=v}
function forhåndsvis(){clearTimeout(forsink);forsink=setTimeout(()=>{tegnFigur();forsink=setTimeout(klargjør,350)},20)}
// Resten av vinklene tegnes litt og litt mens ingen venter, så det går glatt når figuren snus
function klargjør(){if($('rediger').hidden)return;const F=figur(FIG?.hel),m=[0,1,2,3].find(m=>!F.hoder[m]);if(!F.hel)figur(true);else if(m!==undefined)F.hoder[m]=figurhode(SET.avatarer[redNr],m,STABLET.matches?560:540);else return;forsink=setTimeout(klargjør,60)}
// Glir fram til trinnet den skal stå i
function snuTil(mål){cancelAnimationFrame(snurrer);let før=performance.now();const steg=nå=>{const d=mål-snudd,q=min(.05,(nå-før)/1000)*7;før=nå;snudd=abs(d)<=q?mål:snudd+sign(d)*q;tegnFigur();if(snudd!==mål)snurrer=requestAnimationFrame(steg);else snudd=((mål%6)+6)%6};snurrer=requestAnimationFrame(steg);$('snutips').hidden=true}
$('snuV').onclick=()=>snuTil(Math.round(snudd)-1);$('snuH').onclick=()=>snuTil(Math.round(snudd)+1);
{const c=$('prøve');let x0=null,fra=0;c.onpointerdown=e=>{if(!e.isPrimary)return;cancelAnimationFrame(snurrer);x0=e.clientX;fra=snudd;c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{if(x0===null||!e.isPrimary)return;snudd=fra+(e.clientX-x0)/55;cancelAnimationFrame(snurrer);snurrer=requestAnimationFrame(tegnFigur)};c.onpointerup=c.onpointercancel=()=>{if(x0===null)return;x0=null;if(snudd!==fra||snudd%1)snuTil(Math.round(snudd))}}
STABLET.addEventListener('change',()=>{if(!$('rediger').hidden)forhåndsvis()});
function rediger(i){redNr=i;snudd=0;$('snutips').hidden=false;$('hoved').hidden=true;$('rediger').hidden=false;$('panel').classList.add('stor');$('panel').scrollTop=0;skjema();$('tilbake').focus()}
// Kroppen velges som klesstørrelser. Verdiene er de gamle, så lagrede figurer og koder virker som før
const STR={slank:'S',vanlig:'M',kraftig:'L',stor:'XL'};
// Alderen velges i intervaller, i stigende rekkefølge (nye verdier ligger sist i AV på grunn av koden)
const ALDER={ung:'18–29',trettiåra:'30–39',voksen:'40–49',eldre:'50–59',sekstiåra:'60–69',syttiåra:'70+'},BARNEALDER={fire:'4–6',sju:'7–9',ti:'10–12',tretten:'13–15',seksten:'16–17'},INTERVALL={alder:ALDER,barnealder:BARNEALDER};
function skjema(){const a=SET.avatarer[redNr],f=$('felt');$('prøve').setAttribute('aria-label',a.navn||verdi(a.kjønn));
  const endret=()=>{husk();forhåndsvis();endretFolk=true},rader=[lag('div',{className:'rad'},lag('label',{for:'navn',textContent:O.navn}),lag('input',{id:'navn',maxLength:14,value:a.navn,autocomplete:'off',spellcheck:false,oninput:e=>{a.navn=rensNavn(e.target.value);endret()}}))];
  for(const k of REKKE){if(k==='skjerffarge'&&a.skjerf==='ingen'||k==='skjegg'&&a.kjønn!=='mann'||k===(['gutt','jente'].includes(a.kjønn)?'alder':'barnealder')||k==='plaggfarge'&&a.plagg==='ingen')continue;
    if(FARGER.includes(k))rader.push(lag('fieldset',{},lag('legend',{textContent:O.felt[k]}),...AV[k].map((v,n)=>{const b=lag('button',{type:'button',className:'farge','aria-pressed':a[k]===v,'aria-label':O.felt[k]+' '+(n+1),onclick:()=>{a[k]=v;for(const x of b.parentNode.querySelectorAll('button'))x.setAttribute('aria-pressed',x===b);endret()}});b.style.background=v;return b})));
    else{const s=lag('select',{id:'a-'+k},...(INTERVALL[k]?Object.keys(INTERVALL[k]):AV[k]).filter(v=>!(k==='frisyre'&&v==='skallet'&&a.kjønn!=='mann')).map(v=>new Option(k==='bygning'?STR[v]:INTERVALL[k]?INTERVALL[k][v]:verdi(v),v)));s.value=a[k];s.onchange=()=>{a[k]=s.value;if(k==='kjønn'){if(a.kjønn!=='mann'&&a.frisyre==='skallet')a.frisyre='kort'}endret();if(k==='kjønn'||k==='plagg'||k==='skjerf'){skjema();$('a-'+k).focus()}};rader.push(lag('div',{className:'rad'},lag('label',{for:'a-'+k,textContent:O.felt[k]}),s))}}
  f.replaceChildren(...rader);forhåndsvis()}
let endretFolk=false;function lukkRediger(){clearTimeout(forsink);cancelAnimationFrame(snurrer);FIG=null;$('panel').classList.remove('stor');$('rediger').hidden=true;$('hoved').hidden=false;tegnHvem();if(endretFolk){endretFolk=false;if(SET.med.includes(redNr))byggFolk()}}
const valgliste=(id,l)=>{const e=$(id);e.replaceChildren(...l.map(([v,n])=>new Option(n,v)));e.value=SET[id]};
function språk(){const s=TEKST[SET.språk]?SET.språk:'nb';O=TEKST[s];document.documentElement.lang=s;document.title=O.tittel;for(const e of document.querySelectorAll('[data-t]'))e.textContent=O[e.dataset.t];$('valg').setAttribute('aria-label',O.valg);$('snuV').setAttribute('aria-label',O.snuV);$('snuH').setAttribute('aria-label',O.snuH);lerretTekst();
  valgliste('gjør',[['auto',O.auto],...Object.entries(O.plan)]);valgliste('år',[['auto',O.kalender],...['vår','sommer','høst','vinter'].map(k=>[k,O[k]])]);valgliste('sted',[['her',O.pos.valg],...Object.keys(BYER).map(k=>[k,k])]);valgliste('språk',[['nb','Norsk'],['en','English']]);$('språk').value=s;tidsvalg();nyttSpråk()}
for(const id of['gjør','år','sted','språk'])$(id).onchange=()=>{SET[id]=$(id).value;husk();if(id==='gjør'&&HIST)stoppHistorie();if(id==='år')bygg().then(tegnHistorier);if(id==='sted'){if(SET.sted==='her')finnPos();vPrøv=0;hentVær()}visVær();nyttRader();if(id==='språk'){språk();tegnFester();tegnHvem();tegnDyrvalg();tegnSteder();tegnBiler();tegnHistorier()}};
$('klokke').checked=SET.klokke;$('klokke').onchange=()=>{SET.klokke=$('klokke').checked;husk()};
$('kjær').checked=SET.kjær!==false;$('kjær').onchange=()=>{SET.kjær=$('kjær').checked;husk()};
$('autohist').checked=SET.historier!==false;$('autohist').onchange=()=>{SET.historier=$('autohist').checked;husk();tidsrader()};
const vis=på=>{if(!på&&!$('rediger').hidden)lukkRediger();$('panel').hidden=!på;$('valg').setAttribute('aria-expanded',på);if(på){setTimeout(()=>{if(!$('panel').hidden)værlinje()},120);tegnHvem();tegnDyrvalg();tegnSteder();tegnBiler();tegnHistorier();tegnFester()}(på?$('lukk'):$('valg')).focus()};
$('valg').onclick=()=>vis($('panel').hidden);$('lukk').onclick=()=>vis(false);$('tilbake').onclick=()=>{lukkRediger();$('folk').children[redNr].lastChild.focus()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('panel').hidden)$('rediger').hidden?vis(false):$('tilbake').click()});
$('overrask').onclick=()=>{const a=SET.avatarer[redNr],n=tilfeldigAvatar(a.kjønn);n.navn=a.navn;SET.avatarer[redNr]=n;endretFolk=true;husk();skjema()};
$('kopier').onclick=async()=>{const k=lagKode(SET.avatarer);$('kode').value=k;try{await navigator.clipboard.writeText(k);$('kodesvar').textContent=O.kopiert}catch{$('kode').focus();$('kode').select();$('kodesvar').textContent=''}};
$('bruk').onclick=()=>{const l=lesKode($('kode').value);$('kodesvar').textContent=l?O.brukt:O.feilKode;if(l){SET.avatarer=l;husk();tegnHvem();byggFolk()}};

// Knappene synker inn når de trykkes, og blir nede et lite øyeblikk, så også et kort trykk synes
{let nede=null,fra=0;const slipp=straks=>{const b=nede;if(!b)return;nede=null;setTimeout(()=>{if(b!==nede)b.classList.remove('trykt')},straks?0:max(0,170-(performance.now()-fra)))};
  addEventListener('pointerdown',e=>{slipp(true);const b=e.target.closest?.('button,select,summary');if(!b||b.disabled)return;nede=b;fra=performance.now();b.classList.add('trykt')},true);addEventListener('pointerup',()=>slipp(),true);addEventListener('pointercancel',()=>slipp(true),true)}
