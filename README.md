# Tur

En leir med bobil i skogen, der to personer og et kjæledyr lever sitt eget liv. Lyset følger klokken, solen og årstiden.
Alt er en nettside uten installasjon, tegnet med kode på canvas. Været hentes fra [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), og bare koordinatene sendes med, avrundet til omtrent en kilometer. På norsk hentes nyhetene fra [RSS-strømmene til NRK](https://www.nrk.no/rss/) og [DR](https://www.dr.dk/nyheder/dr-nyheder-som-rss-feed), og på engelsk fra [The New York Times](https://www.nytimes.com/rss). Bare hyggelige saker er med. Strømmene fra DR kopieres fire ganger i timen til grenen `dr` av `.github/workflows/dr.yml`, fordi nettleseren ikke får hente dem direkte. De brukes uendret, den som forteller, sier hvem som har skrevet saken, og de lagres ikke. Appen husker bare noen tall for hver sak som er fortalt, så den samme saken ikke kommer to ganger. Ellers hentes ingenting fra andre nettsteder, og ingenting sendes. Valg, navn og utseende lagres bare på enheten.

## Filer

| Fil | Innhold |
|---|---|
| `index.html` | siden og valgene |
| `app.js` | lys, døgn, hva de gjør, kamera, maleriet og berøring |
| `tegn/verk.js` | tegneverktøy: myke former, volum, pels og hår |
| `tegn/vogn.js` | kjøretøyene (`KJT`), med bil og campingvogn |
| `tegn/telt.js` | teltet, som brukes sammen med bilen fra `vogn.js` |
| `tegn/by.js` | byen: havna, husene, lyktene, bålpanna og gitaren |
| `tegn/dyrvinkel.js` | Dyrene sett forfra og bakfra |
| `tegn/kobenhavn.js` | København: Nyhavn, Den lille havfrue, Rundetårn, Tivoli og syklistene |
| `tegn/sydhav.js` | Sydhavsøya: lagunen, palmene, hyttene, krabben og fergen |
| `tegn/oslo.js` | Oslo: Operaen, Rådhuset, hoppbakken, trikken og badstuen |
| `avatar.js` | alt som kan velges på en figur, og koden som flytter figurene |
| `historier.js` | historiene, med oppskriften øverst |
| `tegn/fyret.js` | ting, stillinger og vær til historiene fra Fyret |
| `tegn/rygg.js` | hunden på ryggen, for hver rase |
| `tegn/klokke.js` | klokkestolpen i byene |
| `posisjon.js` | hvor enheten er, og nærmeste sted |
| `vaer.js` | det virkelige været: henting, lys, skyer, tåke og temperatur |
| `svar.js` | det de svarer når de snakker om nyhetene |
| `nyheter.js` | dagens nyheter: henting, siling og samtalen |
| `forteller.js` | spiller historiene |
| `tegn/broyte.js` | brøytebilen, snøen den sprøyter over leiren, og snøskuffen |
| `tegn/camping.js` | utflukten til campingplassen: bilen fra den andre siden, gråvann, toalettkassett og rent vann |
| `tegn/sykkeltur.js` | sykkelturen: syklene bak på bilen, de som sykler, og bakken opp og ned |
| `tegn/stopp.js` | stedene de stopper på en utflukt: bakgrunn, kamera, lys og steg som er felles |
| `tegn/kiosk.js` | sykkelturen til kiosken: kjempeisen, søl på klærne og flødeskum i skjegget |
| `tegn/museum.js` | turen til museet: portrettet, stikkontakten, skjelettet og vakten |
| `tegn/kunst.js` | turen til kunstmuseet, der damen finner sitt eget maleri på veggen |
| `tegn/maleri.js` | maleriet som renner ut i regnet eller snøen, og mannen som går forbi og kjøper det |
| `tegn/hjertebilde.js` | hjertebildet, kråkene og harene som kommer for å se på, maten de får, og stearinlyset |
| `tegn/dansk.js` | det de ti danske historiene trenger: smørbrødtårnet, havfruen, lysene, måken, andungen, snømannen, pinnsvinet, det gamle paret og flaskeposten |
| `tegn/bro.js` | utflukten der de kjører feil, over den lange broen og tilbake, og betaler i bommen begge veier |
| `tegn/eventyr.js` | det de ti eventyrlige historiene trenger: gardisten, tærne, wienerbrødet, klossene, madrassene, de tre store hundene, markisen, GPS-en, dragen og selene |
| `tegn/luke.js` | utflukten på motorveien der takluken blåser av, og hullet tettes med den store stråhatten |
| `tegn/melk.js` | utflukten der de er tomme for melk, alt er stengt, og hun melker ei ku langs veien |
| `tegn/fremhjul.js` | utflukten der et fremhjul løsner og ruller forbi bilen, og dyret finner alle boltene |
| `tegn/syklist.js` | uhellskastet: syklisten som blir truffet i hjelmen, og frisbeen som seiler hele runden og rett i kurven |
| `bevegelse.js` | går, snur, setter seg og reiser seg, med myke overganger |
| `gange.js` | hvordan hver av dem går, myke veier rundt i leiren, og mannen som er stiv i ryggen |
| `zoom.js` | zoom og flytting med fingrene |
| `tegn/lemmer.js` | armer og bein, med omriss, klær og myk bøy i leddene |
| `kjaere.js` | mannen og damen kysser og går hånd i hånd innimellom |
| `nyttar.js` | nyttårsaften: raketter utover kvelden, nedtelling, champagne og fyrverkeri ved midnatt |
| `hoytid.js` | juletreet, juleaften, 17. mai og bursdager, og listen over bursdager i menyen |
| `natt.js` | de kommer ut i pysjamas når noen trykker på bilen om natten, og uglen på taket |
| `tegn/fest.js` | juletre, pakker, kake, flagg, ballonger, luer, tøffel og ugle |
| `tegn/mars.js` | Mars: fjellene, basen, romdraktene, varmeovnen og raketten |
| `tegn/nordpol.js` | Nordpolen: isen, verkstedet, isbjørnen, nordlyset og selve polen |
| `tegn/manen.js` | Månen: kratrene, landingsfartøyet, månebilen, jorden og osten |
| `tegn/hongkong.js` | Hongkong: skyskraperne, neonskiltene, trikken, løven og flyet på reisen |
| `tegn/london.js` | London: broen, klokketårnet, hjulet, bussen, vakten og toget under havet |
| `reise.js` | reisen: pakke, kjøre, tunnel, ferge, isbryter eller rakett og rigge opp |
| `maane.js` | månen slik den ser ut fra stedet der enheten er: fase, helning, flekker og plass på himmelen |
| `last.js` | henter alle filene i rekkefølge, og prøver igjen når en fil ikke kommer fram |
| `ord.js` | all tekst på norsk og engelsk |
| `meny.js` | menyen og avatar-generatoren |
| `start.js` | setter i gang |
| `tegn/folk.js` | ansikt med uttrykk, hår, skjegg og briller |
| `tegn/hender.js` | hender, kopp og sko |
| `tegn/profil.js` | Hodet rett fra siden, når personene går |
| `tegn/vinkler.js` | folk og dyr på skrå, i vinkler på 15 grader, når de snur seg |
| `tegn/kropp.js` | personen i løse ledd, og stillingene |
| `tegn/beagle.js` | beaglen i løse ledd, og hundestillingene |
| `tegn/dyr.js` | de fire andre dyrene, kattestillingene og hvile |
| `tegn/skog.js` | skogen, bobilen og tingene i leiren |
| `tegn/strand.js` | stranden: hav, bølger, fyr, klitter og sandslott |
| `test/app.cjs` | prøver menyen og kjører tilfeldige turer i hurtigtempo |
| `test/historier.cjs` | stopper historier som bryter reglene, og spiller alle med alle dyr |
| `test/broyte.cjs` | snøen fra brøytebilen dekker leiren og blir måket bort, og den voksne mannen måker |
| `test/camping.cjs` | utflukten til campingplassen med alle dyr, språk og barn, og at den kan avbrytes når som helst |
| `test/sykkeltur.cjs` | sykkelturen med alle dyr og språk, små dyr i kurven, og at den kan avbrytes når som helst |
| `test/stopp.cjs` | turene til kiosken, museet og kunstmuseet med alle dyr, språk og kjøretøy, hvem som søler, og at de kan avbrytes når som helst |
| `test/bakbaal.cjs` | ingen går gjennom bålet, uansett hvor de står når de får noe nytt å gjøre |
| `test/hjertebilde.cjs` | kråkene og harene kommer i rekkefølge, får mat, gir hjerter og drar igjen, og flammen skinner ikke gjennom folk |
| `test/dansk.cjs` | de ti danske historiene spilles til endes, kan avbrytes når som helst, og alt ryddes bort igjen |
| `test/bro.cjs` | de betaler to ganger, bilen kjører jevnt og snur, og turen kan stoppes når som helst |
| `test/eventyr.cjs` | de ti eventyrlige historiene og uhellskastet spilles til endes, kan avbrytes når som helst, og alt ryddes bort igjen |
| `test/luke.cjs` | luken blåser av, hatten tetter hullet hele veien hjem, og turen kan stoppes når som helst |
| `test/melk.cjs` | hun går ut av bilen, melker kua og kommer inn igjen, han får melk i kaffen, og turen kan stoppes når som helst |
| `test/fremhjul.cjs` | hjulet ruller forbi, dyret finner de fem boltene, hjulet settes på, og turen kan stoppes når som helst |
| `test/kopp.cjs` | Hånden er i hanken, albuen peker ned når de drikker, og ingenting hopper |
| `test/hopp.cjs` | «Hopp over» vises bare på reiser til et nytt sted, og utfluktene stoppes fra menyen |
| `test/kveld.cjs` | en vinterkveld ved bålet: historiene kommer tett, og de bytter på hva de gjør |
| `test/gange.cjs` | de går i myke buer uten å gå gjennom noe, og mannen er stiv i ryggen i fem sekunder |
| `test/dybde.cjs` | bålet, dampen og juletrelysene skinner ikke gjennom dem som går eller sykler foran |
| `test/klokke.cjs` | klokken i byene og utenfor, på iPad og telefon |
| `test/vaer.cjs` | været, med svar vi har laget selv i stedet for nettet |
| `test/standard.cjs` | hva som vises første gang, og den private lenken |
| `test/maane.cjs` | månen, mot fasit fra astronomiprogrammet PyEphem |
| `test/vakt.cjs` | at bilen kjører foran vakten i London |
| `test/tapt.cjs` | at leiren tegnes på nytt når enheten har kastet de ferdige bildene |
| `test/posisjon.cjs` | at været følger enheten |
| `test/nyheter.cjs` | nyhetene, med en strøm vi har laget selv |
| `test/meny.cjs` | menyen kommer opp med en gang, og knappene synes når de trykkes |
| `test/reise.cjs` | reiser fram og tilbake, hopper over i alle faser, og bytter mening underveis |
| `test/hoytid.cjs` | festene, bursdagslisten, og at bildet ikke strekkes når appen startes liggende |
| `test/natt.cjs` | pysjamas, hvor sinte de blir, og uglen |
| `test/skjermbilder.cjs` | tar bilder av appen med Playwright |

Bakgrunnen tegnes én gang i tre lag. Etterpå er det bare folk, hund, vann, ild og lys som tegnes på nytt.

## Prøve

    npx http-server .
    UT=/tmp node test/skjermbilder.cjs morgen:1180:820:2:sommer:480:auto:-:4

Feltene er navn, bredde, høyde, tetthet, årstid, minutter etter midnatt, aktivitet, kamera (`-` er automatisk), sekunder som spilles først, hvem som er med (to sifre fra 0 til 3) dyr, og til slutt hva de to liker (`fiske,foto`), og sted (`skog`, `strand`, `by`, `oslo`, `kobenhavn`, `sydhav`, `mars`, `nordpol`, `manen`, `hongkong` eller `london`) og kjøretøy (`bobil`, `vogn` eller `telt`). Med `KODE=TUR1…` foran brukes figurene fra en flyttekode.

    UT=/tmp node test/app.cjs
    node test/historier.cjs
    node test/reise.cjs
    node test/henting.cjs

## Ny historie

Følg oppskriften øverst i `historier.js`, og kjør `node test/historier.cjs`. Med `UT=/tmp node test/historier.cjs bilder kopp` lages også en bildestripe av historien `kopp`. En historie som ikke består, skal ikke legges ut.

## Ny utgave

Nye filer legges inn som `<link rel="preload">` i `index.html`, i den rekkefølgen de skal kjøres. `last.js` henter dem derfra.

Øk tallet `v=` på alle filene i `index.html`, og tallet i `#versjon`, hver gang noe legges ut. Ellers kan nettleseren vise gamle filer. Testen sier fra hvis de er ulike.

## Plan

- [x] Del 1: leiren lever
- [x] Del 2: avatarer, fem dyr, frisbeegolf, norsk og engelsk
- [x] Del 3: historier med regler og sjekk
- [x] Del 4a: stranden
- [x] Del 4b: reisen
- [x] Del 4c: byen
- [x] Del 4d: campingvogn
- [x] Del 4e: telt
- [x] Del 5a: Oslo
- [x] Del 5b: København
- [x] Del 5c: Sydhavsøya, med ferge og sommer hele året
- [x] Del 5d: Mars, med rakett, romdrakter og blå solnedgang
- [x] Del 5e: Nordpolen, med isbryter og nordlys
- [x] Del 5f: Månen, med svart himmel og jorden over leiren
- [x] Del 5g: Hongkong, med fly dit og en løve som danser
- [x] Del 5h: London, med tog under havet og en vakt som ikke får røre seg

## Nytt sted

Et sted er ett oppslag i `STEDER` med lagene `fjernt`, `bakke`, `etter` og `foran`, og eventuelt `vann` og `luft` som tegnes for hvert bilde. Gi det et navn og en beskrivelse i `ord.js` (`steder`, `lerret` og `reise`), og et landskap langs veien i `lagVei` og `tegnVei` i `reise.js`.

Bobilen er en sølvgrå kassebil uten merkenavn.

Repoet er offentlig. Ingen bilder av folk og ingen flyttekoder skal inn her. Ingen ekte navn, steder dere faktisk har vært, datoer eller reiseplaner skal inn her.
