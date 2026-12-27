// Historiene. Bare innhold her: forteller.js spiller dem, og test/historier.cjs stopper dem som bryter reglene.
//
// OPPSKRIFT
//  1. Én idé, en vending og et lite poeng. Skriv dem i idé, vending og poeng før du lager stegene.
//  2. 20 til 40 sekunder, høyst fem korte replikker (36 tegn), dyrelyder medregnet. Norsk og engelsk.
//  3. Begge personene (a og b) og dyret (d) skal ha noe å gjøre.
//  4. Må passe alle figurer, dyr og årstider. Ellers skrives kravet i krav: 'hund' eller 'katt'.
//  5. Snill humor. Ingen blir ledd av, og det ender godt.
//  6. Ingen navn, steder, tall eller datoer i replikkene.
//
// viser: ting som må være framme. liker: den som liker dette best, blir a. når: delene av døgnet den kan komme av seg selv.
// start og steg: til [x,y], dir (1 er mot høyre), still (se STILL), fart, har, og for dyret gjør, løp, z (høyde) og bærer.
// Et steg varer til alle har gått ferdig, og minst sek sekunder. si er [hvem, norsk, engelsk], bare ['d'] er en dyrelyd.
// skjer er en hendelse i forteller.js. se er hvem kameraet følger på smale skjermer.
const HISTORIER={
 kopp:{navn:['Første kopp','First cup'],når:['kaffe'],
  idé:'Ingen skal snakkes til før første kopp',vending:'Etter kaffen er det den trøtte som er lys våken',poeng:'Den første får sin egen replikk tilbake',
  start:{a:{til:[112,64],dir:1,still:'stå'},b:{til:[226,50],dir:1,still:'sitteKopp'},d:{til:[20,122],dir:1,gjør:'sitte'}},
  steg:[{sek:1},
   {a:{still:'snakke'},si:['a','God morgen! Skal vi gå tur?','Good morning! Shall we go for a walk?']},
   {a:{still:'vente'},sek:1.6,se:'b'},
   {d:{til:[322,120],dir:-1,gjør:'stå'},se:'d'},
   {si:['d'],sek:1.6},
   {a:{still:'hysj'},d:{gjør:'sitte'},si:['b','Hysj. Først en kopp.','Shh. First, a cup.']},
   {b:{still:'sitteDrikk'},sek:3},
   {b:{still:'sitteKopp'},sek:.7},
   {b:{til:[420,122],dir:-1,still:'jubel',fart:140}},
   {a:{til:[226,50],dir:1,still:'sitteKopp'},si:['b','God morgen! Skal vi gå tur?','Good morning! Shall we go for a walk?']},
   {b:{still:'vente'},d:{gjør:'ligge'},si:['a','Hysj. Først en kopp.','Shh. First, a cup.'],sek:3.4}]},

 lufter:{navn:['Hvem lufter hvem','Who is walking whom'],når:['tur','jobb','kaffe'],krav:'hund',
  idé:'En rolig tur med hunden',vending:'Hunden bestemmer farten',poeng:'Eieren er utslitt, og hunden vil ha en tur til',
  start:{a:{til:[20,118],dir:1,still:'stå'},b:{til:[226,50],dir:1,still:'sitteKaffe'},d:{til:[130,126],dir:-1,gjør:'sitte'}},
  steg:[{sek:.8},
   {a:{still:'snakke'},d:{gjør:'stå'},si:['a','Nå tar vi en rolig tur.','Let us have a nice, slow walk.'],se:'a'},
   {d:{til:[-270,128],løp:1,gjør:'stå'},a:{til:[-190,118],fart:170},se:'a'},
   {d:{til:[590,128],løp:1,gjør:'stå'},a:{til:[480,118],fart:195},se:'a'},
   {d:{til:[60,128],løp:1,gjør:'stå'},a:{til:[150,118],fart:180},se:'a'},
   {a:{til:[424,50],dir:-1,still:'sliten',fart:70},d:{gjør:'sitte',dir:1},se:'a'},
   {si:['a','Jeg trenger en stol.','I need a chair.']},
   {b:{still:'sitteLe'},si:['b','Hvem lufter hvem, egentlig?','So who is walking whom?']},
   {d:{til:[330,122],dir:1,gjør:'stå'},se:'a'},
   {si:['d'],sek:1.7,se:'a'},
   {d:{gjør:'sitte'},si:['b','Én tur til, sier hunden.','One more walk, says the dog.'],sek:3.2}]},

 pølsen:{navn:['Pølsen','The sausage'],når:['bål','kveldskode'],viser:'bål',
  idé:'En perfekt pølse på pinnen',vending:'Mens alle ser på himmelen, blir pølsen borte',poeng:'Dyret ligger uskyldig og veldig mett',
  start:{a:{til:[712,90],dir:-1,still:'grille',har:'pølse'},b:{til:[500,84],dir:1,still:'sitteBål'},d:{til:[330,126],dir:1,gjør:'ligge'}},
  steg:[{sek:1.2},
   {si:['a','Nå er den helt perfekt.','Now it is just perfect.']},
   {d:{gjør:'stå'},sek:.8,se:'d'},
   {b:{still:'bålPek'},a:{still:'grilleOpp'},si:['b','Se på den himmelen!','Look at that sky!'],se:615},
   {d:{til:[526,126],dir:1,gjør:'stå'},se:615},
   {skjer:'snapp',sek:.7,se:615},
   {d:{til:[90,128],løp:1,gjør:'ligge'},se:'d'},
   {d:{bærer:null},sek:1.4,se:'d'},
   {a:{still:'grille'},b:{still:'sitteBål'},si:['a','Hvem tok pølsen?','Who took the sausage?']},
   {si:['b','Ikke jeg. Dessverre.','Not me. Sadly.']},
   {d:{til:[400,126],dir:1,gjør:'ligge'},se:'b'},
   {b:{still:'bålLe'},si:['b','Men noen ser veldig mett ut.','But someone looks very full.'],sek:3.4,se:'b'}]},

 kritiker:{navn:['Kunstkritikeren','The art critic'],når:['jobb','tur'],viser:'staffeli',liker:'male',
  idé:'Et portrett av en stolt modell',vending:'Modellen ser en hest',poeng:'Det er modellen, som vil ha bildet på veggen',
  start:{a:{til:[-150,76],dir:-1,still:'male'},b:{til:[-318,104],dir:1,still:'modell'},d:{til:[86,124],dir:-1,gjør:'sitte'}},
  steg:[{sek:1,skjer:'portrett'},
   {si:['a','Stå helt stille!','Hold very still!']},
   {sek:4,se:'a'},
   {b:{til:[-8,112],dir:-1,still:'stå'},skjer:'visBilde',se:'a'},
   {b:{still:'snakke'},si:['b','Så fin hest!','What a lovely horse!'],sek:3},
   {a:{dir:1,still:'vente'},si:['a','Det er deg.','That is you.'],sek:2.8},
   {b:{still:'vente'},d:{til:[-318,122],dir:1,gjør:'snuse'},se:'a'},
   {d:{gjør:'sitte'},si:['d'],sek:1.8,se:'a'},
   {a:{still:'jubel'},b:{still:'snakke'},si:['b','Da vil jeg ha den på veggen.','Then I want it on the wall.'],sek:3.6}]},

 feilen:{navn:['Feilen','The bug'],når:['jobb','kveldskode','bål'],viser:'laptop',liker:'spill',
  idé:'Et spill som ikke vil virke',vending:'Dyret setter seg i stolen mens alle ser bort',poeng:'Dyret fikset feilen',
  start:{a:{til:[424,50],dir:-1,still:'kode'},b:{til:[226,50],dir:1,still:'sitteKaffe'},d:{til:[560,126],dir:-1,gjør:'sitte'}},
  steg:[{sek:1.4,skjer:'feil'},
   {a:{still:'sitteUndre'},si:['a','Nå virker det ikke igjen.','It has stopped working again.']},
   {b:{still:'sittePrat'},si:['b','Har du skrudd det av og på?','Did you turn it off and on?']},
   {si:['a','Jeg har prøvd alt.','I have tried everything.']},
   {b:{still:'sitteKaffe'},a:{til:[60,118],dir:-1,still:'tenke'},se:'a'},
   {d:{til:[452,70],dir:-1,gjør:'stå'},se:'d'},
   {d:{til:[432,58],dir:-1,z:50,gjør:'snuse'},sek:2.6,se:'d'},
   {d:{z:50,gjør:'sitte'},skjer:'virker',sek:1.2,se:'d'},
   {a:{til:[534,112],dir:-1,still:'stå',fart:130},se:'d'},
   {a:{still:'snakke'},b:{still:'sitteLe'},si:['a','Det virker! Hvem fikset det?','It works! Who fixed it?']},
   {si:['d'],a:{still:'jubel'},sek:3,se:'d'}]},

 kast:{navn:['Bare ett kast','Just one throw'],når:['jobb','tur'],viser:'kurv',liker:'frisbee',
  idé:'Bare ett kast før de skal gå',vending:'Den som maste, prøver selv og treffer',poeng:'Nå er det den andre som vil ha bare ett kast til',
  start:{a:{til:[130,124],dir:1,still:'sikte'},b:{til:[10,112],dir:1,still:'vente'},d:{til:[70,130],dir:1,gjør:'sitte'}},
  steg:[{sek:.8},
   {b:{still:'snakke'},si:['b','Kom, vi skal gå nå.','Come on, time to go.']},
   {b:{still:'vente'},si:['a','Bare ett kast.','Just one throw.']},
   {a:{still:'svinge'},sek:.45},{skjer:'bom1',a:{still:'kaste'},sek:1.5,se:'disk'},
   {a:{still:'stå'},d:{til:'disk',løp:1,gjør:'stå'},se:'d'},
   {skjer:'henter',d:{til:[196,130],dir:-1,løp:1,gjør:'sitte'},se:'d'},
   {skjer:'giA',a:{still:'sikte'},si:['a','Bare ett til.','Just one more.']},
   {a:{still:'svinge'},sek:.45},{skjer:'bom2',a:{still:'kaste'},sek:1.5,se:'disk'},
   {a:{still:'vente'},d:{til:'disk',løp:1,gjør:'stå'},se:'d'},
   {skjer:'henter',d:{til:[92,130],dir:-1,løp:1,gjør:'sitte'},se:'b'},
   {skjer:'giB',b:{still:'sikte'},si:['b','Nå er det min tur.','Now it is my turn.']},
   {b:{still:'svinge'},sek:.45},{skjer:'treff',b:{still:'kaste'},sek:2,se:'disk'},
   {b:{still:'jubel'},a:{dir:-1},d:{gjør:'stå'},si:['b','Bare ett kast til!','Just one more throw!'],sek:3.2}]}
};
