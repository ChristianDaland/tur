// Hvor enheten er nå, for været og solen. Nettleseren spør om lov først.
// Posisjonen rundes av til omtrent en kilometer, og lagres bare på enheten
if(!SET.herValgt){SET.herValgt=true;SET.sted='her';husk()}
let POS=null,posStatus='';// '', 'venter', 'ok' eller 'nei'
{const p=les('tur-posisjon',null);if(p&&[p.la,p.lo,p.tid].every(Number.isFinite)&&abs(p.la)<=90&&abs(p.lo)<=180&&Date.now()-p.tid<7*864e5)POS=p}
// Nærmeste sted får gi navn til været
const TETTSTEDER=[['Oslo',59.91,10.75],['Lillestrøm',59.96,11.05],['Ski',59.72,10.84],['Sandvika',59.89,10.52],['Jessheim',60.14,11.18],['Drammen',59.74,10.2],['Kongsberg',59.67,9.65],['Hønefoss',60.17,10.26],['Gol',60.7,8.94],['Geilo',60.53,8.21],['Moss',59.43,10.66],['Fredrikstad',59.22,10.93],['Sarpsborg',59.28,11.11],['Halden',59.12,11.39],['Askim',59.58,11.16],['Tønsberg',59.27,10.41],['Horten',59.42,10.48],['Holmestrand',59.49,10.32],['Sandefjord',59.13,10.22],['Larvik',59.05,10.03],['Porsgrunn',59.14,9.66],['Skien',59.21,9.61],['Kragerø',58.87,9.41],['Notodden',59.56,9.26],['Rjukan',59.88,8.59],['Seljord',59.49,8.63],
 ['Arendal',58.46,8.77],['Risør',58.72,9.23],['Kristiansand',58.15,8],['Mandal',58.03,7.46],['Farsund',58.09,6.8],['Hovden',59.55,7.35],['Egersund',58.45,6],['Stavanger',58.97,5.73],['Haugesund',59.41,5.27],['Sauda',59.65,6.35],['Stord',59.78,5.5],['Odda',60.07,6.55],['Bergen',60.39,5.32],['Voss',60.63,6.42],['Sogndal',61.23,7.1],['Førde',61.45,5.86],['Florø',61.6,5.03],['Stryn',61.9,6.72],
 ['Ålesund',62.47,6.15],['Volda',62.15,6.07],['Molde',62.74,7.16],['Kristiansund',63.11,7.73],['Hamar',60.79,11.07],['Elverum',60.88,11.56],['Kongsvinger',60.19,12],['Gjøvik',60.8,10.69],['Fagernes',60.99,9.23],['Lillehammer',61.12,10.47],['Trysil',61.31,12.26],['Otta',61.77,9.54],['Tynset',62.28,10.78],
 ['Røros',62.57,11.38],['Oppdal',62.59,9.69],['Trondheim',63.43,10.4],['Stjørdal',63.47,10.92],['Steinkjer',64.01,11.5],['Namsos',64.47,11.5],['Mosjøen',65.84,13.19],['Brønnøysund',65.47,12.21],['Mo i Rana',66.31,14.14],['Bodø',67.28,14.4],['Svolvær',68.23,14.57],['Narvik',68.44,17.43],['Sortland',68.69,15.41],['Harstad',68.8,16.54],['Finnsnes',69.23,17.98],['Tromsø',69.65,18.96],['Alta',69.97,23.27],['Hammerfest',70.66,23.68],['Karasjok',69.47,25.51],['Vadsø',70.07,29.75],['Kirkenes',69.73,30.05],
 ['København',55.68,12.57],['Aarhus',56.16,10.2],['Odense',55.4,10.39],['Aalborg',57.05,9.92],['Hirtshals',57.59,9.96],['Skagen',57.72,10.58],['Göteborg',57.71,11.97],['Strömstad',58.94,11.17],['Karlstad',59.38,13.5],['Stockholm',59.33,18.07],['Malmö',55.6,13],['Östersund',63.18,14.64],['Helsinki',60.17,24.94],['Hamburg',53.55,9.99],['Berlin',52.52,13.4],['Amsterdam',52.37,4.9],['London',51.51,-.13],['Paris',48.86,2.35]];
const kmTil=(p,la,lo)=>hypot((p.la-la)*111,(p.lo-lo)*111*cos(p.la*pi/180));
function nærmest(){if(!POS)return null;let b=null;for(const[n,la,lo]of TETTSTEDER){const km=kmTil(POS,la,lo);if(!b||km<b.km)b={navn:n,km}}return b.km<45?b:null}
const brukerHer=()=>SET.sted==='her';
// Der solen regnes fra når leiren ikke har sin egen breddegrad
const solsted=()=>brukerHer()?POS?[POS.la,POS.lo]:BYER.Oslo:BYER[SET.sted];
// Uten lov glemmes posisjonen. Svikter bare målingen, brukes den forrige
function posNei(glem){posStatus='nei';if(glem){POS=null;delete VDATA.her;try{localStorage.removeItem('tur-posisjon')}catch{}}vPrøv=0;hentVær();visVær()}
function finnPos(){if(!brukerHer()||posStatus==='venter')return;if(!navigator.geolocation){posStatus='nei';return}posStatus='venter';
  navigator.geolocation.getCurrentPosition(p=>{const r=v=>Math.round(v*100)/100,n={la:r(p.coords.latitude),lo:r(p.coords.longitude),tid:Date.now()};if(!POS||kmTil(POS,n.la,n.lo)>4)delete VDATA.her;POS=n;posStatus='ok';try{localStorage.setItem('tur-posisjon',JSON.stringify(n))}catch{}vPrøv=0;hentVær();visVær()},
    e=>posNei(e.code===1),{enableHighAccuracy:false,timeout:15000,maximumAge:0})}
// Spør når leiren er på plass. Har vi en fersk posisjon fra før, spør vi ikke på nytt uten at det allerede er lov
async function posStart(){if(!brukerHer())return;let lov='prompt';try{lov=(await navigator.permissions.query({name:'geolocation'})).state}catch{}if(lov==='denied')return posNei(true);if(lov==='granted'||!POS||Date.now()-POS.tid>12*36e5)finnPos();else{posStatus='ok';hentVær()}}
{const vent=setInterval(()=>{if(klarNå){clearInterval(vent);posStart()}},300);setInterval(()=>{if(!document.hidden&&posStatus==='ok'&&POS&&Date.now()-POS.tid>18e5)posStart()},6e4)}
