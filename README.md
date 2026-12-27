# Tur

En leir med bobil i skogen, der to personer og en beagle lever sitt eget liv. Lyset følger klokken, solen og årstiden.
Alt er en nettside uten installasjon, tegnet med kode på canvas. Ingenting hentes fra eller sendes til andre nettsteder, og valgene lagres bare på enheten.

## Filer

| Fil | Innhold |
|---|---|
| `index.html` | siden og valgene |
| `app.js` | lys, døgn, hva de gjør, kamera, maleriet og berøring |
| `tegn/verk.js` | tegneverktøy: myke former, volum, pels og hår |
| `tegn/folk.js` | ansikt med uttrykk, hender og sko |
| `tegn/kropp.js` | personen i løse ledd, og stillingene |
| `tegn/beagle.js` | hunden i løse ledd, og stillingene |
| `tegn/skog.js` | skogen, bobilen og tingene i leiren |
| `test/skjermbilder.cjs` | tar bilder av appen med Playwright |

Bakgrunnen tegnes én gang i tre lag. Etterpå er det bare folk, hund, vann, ild og lys som tegnes på nytt.

## Prøve

    npx http-server .
    UT=/tmp node test/skjermbilder.cjs morgen:1180:820:2:sommer:480:auto:-:4

Feltene er navn, bredde, høyde, tetthet, årstid, minutter etter midnatt, aktivitet, kamera (`-` er automatisk) og sekunder som spilles først.

## Plan

- [x] Del 1: leiren lever
- [ ] Del 2: avatarer, fem dyr, frisbeegolf, norsk og engelsk
- [ ] Del 3: historier med regler og sjekk
- [ ] Del 4: strand, by, reisen, campingvogn og telt

Repoet er offentlig. Ingen ekte navn, steder, datoer eller reiseplaner skal inn her.
