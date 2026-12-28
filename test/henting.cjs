// Prøver at appen starter selv om serveren svikter: node test/henting.cjs
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');let feil=0;const sjekk=(n,v)=>{if(!v)feil++;console.log(v?'ok  ':'FEIL',n)};
// svikt(fil, forsøk) sier om serveren skal svare 503. Hvert tilfelle har sin egen tjener
const prøve=async(b,navn,svikt,{treg=0,melding=false}={})=>{const antall={};const S=http.createServer((q,r)=>{const u=decodeURI(q.url.split('?')[0]),f=u.endsWith('/')?'index.html':u.slice(1);antall[f]=(antall[f]||0)+1;const nr=antall[f];setTimeout(()=>{if(f.endsWith('.js')&&svikt(f,nr)){r.statusCode=503;return r.end()}try{const d=fs.readFileSync(path.join(__dirname,'..',f));r.setHeader('content-type',f.endsWith('.html')?'text/html':'text/javascript');r.end(d)}catch{r.statusCode=404;r.end()}},treg*Math.random())});await new Promise(k=>S.listen(0,k));
  const p=await(await b.newContext({viewport:{width:480,height:320},locale:'nb-NO'})).newPage(),kastet=[];p.on('pageerror',e=>kastet.push(e.message));await p.addInitScript(()=>localStorage.setItem('tur-valg',JSON.stringify({plass:'hongkong',år:'vår',nyheter:false,historier:false})));
  await p.goto('http://localhost:'+S.address().port+'/');let klar=false,så=false;for(let i=0;i<400&&!klar;i++){const v=await p.evaluate(()=>[typeof klarNå!=='undefined'&&klarNå,document.getElementById('vent').textContent]);klar=v[0];så||=/Prøver igjen/.test(v[1]);if(!klar)await p.waitForTimeout(100)}
  sjekk(navn+': starter',klar);sjekk(navn+': ingen feil i appen',!kastet.length||console.log(kastet.slice(0,3)));sjekk(navn+': stedet er husket',klar&&await p.evaluate(()=>L.sted)==='hongkong');sjekk(navn+(melding?': sier at den prøver igjen':': ingen melding'),så===melding);await p.close();S.close();return antall};
(async()=>{const b=await chromium.launch();await Promise.all([
  prøve(b,'alt virker',()=>false,{treg:150}).then(a=>sjekk('alt virker: hver fil hentes én gang',Object.entries(a).every(([f,n])=>n===(f==='last.js'?2:1)))),
  prøve(b,'én fil svikter',(f,n)=>f==='tegn/kobenhavn.js'&&n===1),
  prøve(b,'last.js svikter',(f,n)=>f==='last.js'&&n===1),
  prøve(b,'mange svikter',(f,n)=>/oslo|app|start|verk/.test(f)&&n<=2),
  prøve(b,'en fil svikter lenge',(f,n)=>f==='avatar.js'&&n<=5,{melding:true})]);
await b.close();console.log(feil?feil+' feil':'Alt i orden');process.exitCode=feil?1:0})();
