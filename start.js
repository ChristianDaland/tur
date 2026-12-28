// Alt er lastet: sett i gang
språk();bygdFor=mål();bygg();requestAnimationFrame(løkke);
// Ligger appen i bakgrunnen over ti minutter, hentes siste utgave når den åpnes igjen. Valgene er lagret
let borteFra=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')borteFra=Date.now();else if(borteFra&&Date.now()-borteFra>6e5)location.reload()});
// Er bildene kastet mens appen var borte, tegnes de på nytt
setInterval(sjekkBilder,2000);for(const n of['visibilitychange','focus','pageshow'])addEventListener(n,()=>setTimeout(sjekkBilder,150));
