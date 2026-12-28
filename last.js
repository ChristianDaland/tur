// Henter filene i index.html i riktig rekkefølge. Kommer en fil ikke fram, prøves den igjen til den gjør det.
// De andre venter så lenge, så appen aldri starter halvferdig. Siden ber om denne filen to ganger, i tilfelle den første feiler
if(!window.lastet){window.lastet=true;
  const filer=[...document.querySelectorAll('link[rel=preload][as=script]')].map(l=>l.getAttribute('href'));
  let en=false;try{en=JSON.parse(localStorage.getItem('tur-valg')).språk==='en'}catch{}
  const hent=(i,n)=>{if(i===filer.length)return;const s=document.createElement('script');s.async=false;s.src=n?filer[i].replace('?','?r='+n+'&'):filer[i];
    s.onload=()=>hent(i+1,0);
    s.onerror=()=>{s.remove();if(n===2)document.getElementById('vent').textContent=en?'Could not load everything. Trying again …':'Får ikke hentet alt. Prøver igjen …';
      let gått=false;const igjen=()=>{if(gått)return;gått=true;clearTimeout(ur);removeEventListener('online',igjen);hent(i,n+1)},ur=setTimeout(igjen,Math.min(8000,500*2**n));addEventListener('online',igjen)};
    document.body.append(s)};
  hent(0,0)}
