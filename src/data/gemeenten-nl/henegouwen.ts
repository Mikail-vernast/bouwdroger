import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "s-gravenbrakel",
    title: "Bouwdroger huren 's-Gravenbrakel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in 's-Gravenbrakel? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in 's-Gravenbrakel",
    kicker: "Henegouwen · het hellend vlak van Ronquières",
    rit: { afstand: "circa 75 km", tijd: "ongeveer een uur" },
    intro: [
      "'s-Gravenbrakel, in het Frans **Braine-le-Comte**, groeide rond het station op **de spoorlijn Brussel-Bergen**. Veel inwoners pendelen naar Brussel. Wie zich hier vestigt, koopt vaak een oudere woning om te verbouwen.",
      "Bij Ronquières ligt **het hellend vlak** van het Kanaal Brussel-Charleroi, waar schepen in grote bakken een helling op en af gaan. Rond het kanaal en in Henripont, Hennuyères en Steenkerque is de gemeente **landelijk**, met hoeves en dorpswoningen op glooiende grond. Wij rijden er vanuit Aartselaar in ongeveer een uur naartoe.",
    ],
    bouw: {
      kop: "Stationswijken in baksteen, dorpen rond het kanaal",
      alineas: [
        "Rond het station en in de oude kern staan **bakstenen rijwoningen en herenhuizen** met hoge plafonds en vaak een kelder onder de voorkamer. Wie zo'n huis tot op de muren stript en opnieuw laat bepleisteren, brengt in één keer honderden liters water binnen. Zet dan **een droger per verdieping** en houd de deuren dicht. Dat werkt beter dan één groot toestel in de traphal.",
        "In de dorpen langs het kanaal gaat het vaker om **een hoeve of een oude dorpswoning** met muren zonder spouw. Daar speelt naast bouwvocht soms ook vocht uit de grond mee. De technieker doet bij de plaatsing **een vochtmeting** in muur en vloer. Zo weet u welk deel een droger wegneemt en welk deel een andere aanpak vraagt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een herenhuis bij het station** dat per verdieping gerenoveerd wordt: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Onder **de hoge plafonds van een oud stadshuis** blijft vochtige lucht tegen de vers bepleisterde muur hangen. Deze ventilator houdt ze in beweging." },
      { key: "revolution", waarom: "Voor **de kelder onder de voorkamer**. Die blijft koud, en daar werkt een adsorptiedroger beter dan een condensdroger." },
      { key: "ttk650", waarom: "Voor **een hoeve rond Ronquières of Henripont** met een grote, open ruimte: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in 's-Gravenbrakel: over de ring en de E19 richting Bergen",
      alinea:
        "De rit loopt **via de ring rond Brussel en de E19** en duurt ongeveer een uur. U kiest bij de reservatie een leverdatum; in Wallonië leveren we **op afspraak**. De technieker zet de toestellen per droogzone, legt de afvoerslang en noteert een eerste vochtmeting. Woont u in een smalle straat in de kern, houd dan een plaats voor de deur vrij.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: twee uur rijden voor één toestel",
      alinea:
        "Heen en terug naar ons magazijn bent u vanuit 's-Gravenbrakel **ongeveer twee uur onderweg**. Werkt u in Brussel of Antwerpen en rijdt u toch die kant op, dan kan afhalen lonen voor één compact toestel. Voor een volledige woning laat u de toestellen beter leveren en plaatsen.",
    },
    buren: ["zinnik", "ecaussinnes", "edingen", "rebecq"],
    faq: [
      {
        q: "Hoeveel drogers heeft een herenhuis met drie bouwlagen nodig?",
        a: "Meestal één droger per bouwlaag met de deuren dicht, plus een ventilator in de ruimtes waar het pleisterwerk of de chape het natst is. De calculator op de site rekent met het volume in kubieke meter. Ter plaatse stemt de technieker de verdeling af op de trap en de indeling.",
      },
      {
        q: "Leveren jullie ook in Ronquières, Henripont en Steenkerque?",
        a: "Ja, in de hele gemeente, ook in de dorpen aan het kanaal. Meld bij de reservatie of uw woning aan een landweg ligt of een binnenkoer heeft. Dan weet de technieker vooraf waar hij met de bestelwagen kan staan.",
      },
      {
        q: "Mijn kelder ruikt muf na de winter. Helpt een bouwdroger daartegen?",
        a: "Een droger haalt het vocht uit de kelderlucht en de muren, en de muffe geur verdwijnt meestal mee. Komt het water binnen door een gebarsten keldermuur of een slechte afvoer, dan keert het terug zodra het toestel weg is. De vochtmeting bij de plaatsing toont welk geval het is.",
      },
      {
        q: "Kan ik de droger 's nachts laten werken in een bewoond huis?",
        a: "Ja. Zet hem in de ruimte die moet drogen, sluit de deur en slaap in een andere kamer. De hygrostaat schakelt het toestel uit zodra de lucht droog genoeg is. Met de afvoerslang naar een putje hoeft niemand 's nachts een reservoir te legen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "le-roeulx",
    title: "Bouwdroger huren Le Rœulx, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Le Rœulx? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Le Rœulx",
    kicker: "Henegouwen · het stadje van de Croÿ en de lift van Thieu",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "Le Rœulx is **een klein stadje** rond het kasteel van **de prinsen van Croÿ** en zijn park. In de kern staan oude stenen woningen dicht op elkaar. Daarbuiten liggen de dorpen Thieu, Mignault, Gottignies en Ville-sur-Haine.",
      "In **Thieu** staat een van de vier **historische scheepsliften** op het Centrumkanaal, die samen op de werelderfgoedlijst van UNESCO staan. In de lage delen langs het kanaal en de Haine blijft de grond vochtig. Vanuit Aartselaar zijn we hier in ruim een uur.",
    ],
    bouw: {
      kop: "Oude stadswoningen en dorpen bij het kanaal",
      alineas: [
        "Rond het kasteel staan **woningen met dikke muren** in baksteen en natuursteen, vaak met een gewelfde kelder. Zo'n muur neemt bij een renovatie veel water op en geeft het traag weer af. **Kalkpleister op een oude muur** droogt beter met bewegende lucht dan met een droger op het hoogste standje. De technieker stelt de hygrostaat daarom in op een gematigde waarde, zodat het pleisterwerk niet scheurt.",
        "In Thieu en Ville-sur-Haine liggen dorpswoningen met **een vloer op volle grond**. Een nieuwe chape droogt daar traag, vooral in een koude, vochtige ruimte. Zet naast de droger **een ventilator die laag over de vloer blaast**. Zo is de vloer sneller klaar voor de afwerking.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een stadswoning rond het kasteel**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³, met de afvoer naar een putje." },
      { key: "radiaal2250", waarom: "Over **een nieuwe chape op volle grond** in Thieu of Ville-sur-Haine: hij blaast laag en gericht over de vloer." },
      { key: "teddh20", waarom: "Brengt **een gewelfde kelder of een onverwarmd gelijkvloers** eerst op temperatuur. Hij vraagt een aansluiting op 400 V." },
      { key: "ttk170", waarom: "Voor **één kamer of een badkamer** in een kleinere woning: 50 liter per dag, compact en op een stopcontact van 230 V." },
    ],
    levering: {
      kop: "Leveren in Le Rœulx: via de E19 en de afrit naar La Louvière",
      alinea:
        "De rit duurt ruim een uur, **over de ring en de E19 richting Bergen**. U kiest bij de reservatie een leverdatum, en het uur spreken we met u af. De technieker plaatst de toestellen, legt de afvoer en doet **een vochtmeting in muur en vloer**. Bij het ophalen hebt u zo een vergelijkingspunt.",
    },
    afhalen: {
      kop: "Zelf afhalen is vanuit Le Rœulx een halve dag",
      alinea:
        "Met **ruim twee uur rijden heen en terug** heeft afhalen in Aartselaar alleen zin als u toch in de buurt van Antwerpen moet zijn. Een droger moet rechtop in de wagen. Voor een chape of een kelder laat u ons beter leveren.",
    },
    buren: ["zinnik", "la-louviere", "bergen"],
    faq: [
      {
        q: "Hoe droog ik kalkpleister op een oude stenen muur zonder scheuren?",
        a: "Niet te snel. Kalkpleister moet uitharden, en een muur die te hard wordt drooggetrokken kan scheuren of loskomen. De technieker zet de hygrostaat daarom op een gematigde waarde en plaatst een ventilator op afstand. Zo beweegt de lucht zonder dat het oppervlak uitdroogt.",
      },
      {
        q: "Werkt een bouwdroger in een gewelfde kelder?",
        a: "Ja, maar een gewelfde kelder is koud, en onder ongeveer 15 °C haalt een condensdroger weinig water uit de lucht. Daarom zetten we er een bouwkachel bij of kiezen we een adsorptiedroger. Houd de kelderdeur dicht, anders droogt het toestel ook de rest van het huis.",
      },
      {
        q: "Kunnen jullie een chape op volle grond in Thieu drogen?",
        a: "Ja. Een chape op volle grond droogt vooral naar boven. We zetten daarom een droger in de ruimte en een radiaalventilator die over de vloer blaast. De vochtmeting bij de start en bij het ophalen helpt u en uw vloerder beslissen of de chape klaar is voor de afwerking.",
      },
      {
        q: "Hoe gaat het ophalen in zijn werk?",
        a: "U laat ons weten wanneer de ruimte droog genoeg is of wanneer de huurperiode afloopt, en we spreken een moment af. De technieker meet nog eens, maakt de toestellen leeg en neemt ze mee. U hoeft ze niet zelf te reinigen of in te pakken.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "manage",
    title: "Bouwdroger huren Manage, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Manage? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Manage",
    kicker: "Henegouwen · spoorknoop in de Centrumstreek",
    rit: { afstand: "circa 85 km", tijd: "ruim een uur" },
    intro: [
      "Manage ligt **midden in de Centrumstreek**, tussen La Louvière, Seneffe en Chapelle-lez-Herlaimont. In de negentiende eeuw groeide het uit tot **een spoorknooppunt en een industriegemeente**, met steenkoolmijnen en metaalnijverheid in de buurt.",
      "Met **Fayt-lez-Manage, La Hestre en Bois-d'Haine** vormt Manage één woonzone met **lange rijen arbeiderswoningen**, oudere winkelpanden langs de hoofdwegen en nieuwere wijken aan de rand. Veel kopers nemen er een woning die een grondige renovatie nodig heeft. Wij rijden er in ruim een uur naartoe.",
    ],
    bouw: {
      kop: "Rijwoningen uit de industriële tijd, en wat er bij een renovatie vrijkomt",
      alineas: [
        "De typische woning in Manage is **een smalle rijwoning in baksteen** met een diepe achterbouw, een kleine koer en vaak een kelder onder de voorkamer. De achterbouw kwam er later bij, met een dunnere muur en soms een vloer op volle grond. **Daar zit na een renovatie het meeste vocht**, en daar zet de technieker het eerste toestel.",
        "Gaat de woning volledig open, met nieuw pleisterwerk, een nieuwe chape en een nieuwe badkamer, droog dan **per zone** en niet het hele huis tegelijk. Zo wacht de achterbouw niet op een toestel dat in de voorkamer staat. De vochtmeting bij de start toont welke ruimte het langst nodig heeft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een volledige rijwoning in renovatie**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "**Voor de achterbouw of een nieuwe badkamer** apart: 50 liter per dag en compact genoeg voor een smalle gang." },
      { key: "radiaal2250", waarom: "Over **de nieuwe chape in een diepe, smalle woning**, waar de lucht anders amper tot achteraan komt." },
      { key: "revolution", waarom: "Voor **de kelder onder de voorkamer**: deze adsorptiedroger blijft werken in een ruimte die de hele winter koud is." },
    ],
    levering: {
      kop: "Leveren in Manage: E19 en dan de A501 de Centrumstreek in",
      alinea:
        "De rit duurt ruim een uur, **over de ring en de E19**. U kiest bij de reservatie een leverdatum; het uur van levering spreken we af. In een straat met rijwoningen helpt het als u **een plaats voor de deur** vrijhoudt. De technieker plaatst de toestellen per zone, legt de afvoerslang naar een putje en toont hoe u ze opvolgt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar loont zelden vanuit Manage",
      alinea:
        "Ons magazijn in Aartselaar ligt **ruim een uur rijden** van Manage. Afhalen kan voor één compact toestel dat u zelf in een kamer zet, als u toch richting Antwerpen moet. Voor een rijwoning met een nieuwe chape kiest u beter voor levering met plaatsing.",
    },
    buren: ["seneffe", "la-louviere", "morlanwelz", "chapelle-lez-herlaimont"],
    faq: [
      {
        q: "Waarom blijft de achterbouw van mijn rijwoning langer nat?",
        a: "Een achterbouw is vaak later aangebouwd, met een dunnere muur, een plat dak en een vloer op volle grond. Hij is kouder dan de rest van het huis, en koude muren drogen trager. Een aparte droger in de achterbouw, met de deur naar de woning dicht, lost dat meestal op.",
      },
      {
        q: "Kan ik drogen terwijl ik in de woning blijf wonen?",
        a: "Ja, als u de droogzone afsluit. Zet de toestellen in de ruimtes waar gewerkt is en houd de deuren dicht. Anders droogt het toestel vooral de lucht van uw leefruimte en minder de natte muren en vloeren.",
      },
      {
        q: "Hoe weet ik of het vocht in mijn muur bouwvocht is of opstijgend vocht?",
        a: "Bouwvocht zit verspreid in nieuw pleisterwerk en een nieuwe chape en neemt af zodra er gedroogd wordt. Opstijgend vocht zit onderaan de muur, is het hoogst bij de vloer en komt terug. De technieker meet op verschillende hoogtes en vertelt u wat hij vaststelt.",
      },
      {
        q: "Hoeveel stroom verbruikt een droger tijdens een renovatie?",
        a: "Het compacte toestel neemt ongeveer 0,75 kW op, het grootste ongeveer 1,4 kW. Ze draaien niet voortdurend op vol vermogen: de hygrostaat schakelt het toestel uit zodra de lucht droog genoeg is, en dan daalt ook het verbruik.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "seneffe",
    title: "Bouwdroger huren Seneffe, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Seneffe? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Seneffe",
    kicker: "Henegouwen · kasteel, kanalen en hardsteen van Feluy",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Seneffe is bekend om **zijn achttiende-eeuwse kasteel** met park en om zijn kanalen: het **Kanaal Brussel-Charleroi** en het Centrumkanaal lopen door de gemeente. Bij Feluy ligt een grote industriezone.",
      "In **Feluy en Arquennes** werd lang **blauwe hardsteen** gewonnen. U ziet dat aan de huizen, met dorpels, plinten en raamomlijstingen in grijze steen. Familleureux en Petit-Rœulx-lez-Nivelles zijn vooral dorpen met hoeves en verkavelingen. Vanuit Aartselaar rijden we er in ongeveer een uur naartoe.",
    ],
    bouw: {
      kop: "Hardstenen dorpswoningen en nieuwbouw op het plateau",
      alineas: [
        "Een **oude dorpswoning in Feluy of Arquennes** heeft vaak een sokkel van blauwe hardsteen onder een bakstenen gevel. De hardsteen neemt weinig water op, maar **de voegen en de muur erachter** wel. Dat vocht kan niet langs de steen naar buiten. Na een renovatie droogt zo'n muur dus vooral naar binnen, waar de droger staat.",
        "Rond Seneffe en Familleureux wordt **nieuw gebouwd en uitgebreid**. Daar gaat het om bouwvocht uit beton, chape en pleisterwerk, dat na het drogen niet terugkomt. Met een droger per verdieping en een ventilator over de chape kan uw vloerder beter plannen, ook in een natte herfst.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning**: 70 liter per dag per verdieping, voor ruimtes tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "**Over een verse chape** in een nieuwe woning: deze ventilator blaast laag over de vloer, zodat de vloerder sneller kan beginnen." },
      { key: "ttv4500", waarom: "Tegen **een oude muur achter een hardstenen plint**: hij houdt de lucht langs het oppervlak in beweging, zodat het vocht naar binnen weg kan." },
      { key: "ttk650", waarom: "Voor **een hoeve of een grote open ruimte** in de dorpen: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Seneffe: via de E19 tot Nijvel en dan westwaarts",
      alinea:
        "De rit duurt ongeveer een uur, **via de ring en de E19 richting Nijvel**. U kiest bij de reservatie een leverdatum; de levering zelf gebeurt op afspraak. Op een werf in een nieuwe verkaveling wil de technieker weten **wie hem binnenlaat** en of er stroom is. Hij plaatst de toestellen, legt de afvoer en meet bij de start het vocht in de chape.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een uur rijden per richting",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ongeveer een uur**. Voor één los toestel kan afhalen. Een nieuwbouwwoning met chape droogt beter met goed verdeelde toestellen, en die plaatst de technieker ter plaatse.",
    },
    buren: ["nijvel", "ecaussinnes", "manage", "pont-a-celles"],
    faq: [
      {
        q: "Waarom droogt de muur achter een hardstenen plint zo traag?",
        a: "Blauwe hardsteen is dicht en laat weinig vocht door. Het water in de voegen en het metselwerk erachter kan dus niet langs de buitenkant weg en moet naar binnen drogen. Een droger met een ventilator aan de binnenkant van de muur helpt, maar reken op meer tijd dan bij een muur in baksteen.",
      },
      {
        q: "Hoe snel is een nieuwe chape droog met jullie toestellen?",
        a: "Dat hangt af van de dikte, het soort chape en de temperatuur. Met een droger en een ventilator gaat het merkbaar sneller dan zonder. We meten het vochtgehalte bij de start en kunnen later opnieuw meten, zodat uw vloerder op een cijfer beslist.",
      },
      {
        q: "Is er stroom nodig op de werf voor een bouwdroger?",
        a: "Ja, een stopcontact van 230 V volstaat voor de drogers en de ventilatoren. Alleen de elektrische bouwkachels vragen een aansluiting op 400 V. Werkt u met een tijdelijke werfkast, vraag dan na of die genoeg vermogen heeft voor alle toestellen samen.",
      },
      {
        q: "Komen jullie ook naar Feluy en Arquennes?",
        a: "Ja, we leveren in alle deelgemeenten van Seneffe. In de oude dorpskernen zijn de straten soms smal. Meld bij de reservatie als er weinig plaats is om te stoppen, dan neemt de technieker een steekkar mee.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zinnik",
    title: "Bouwdroger huren Zinnik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zinnik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zinnik",
    kicker: "Henegouwen · de stad van de blauwe hardsteen",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Zinnik, in het Frans **Soignies**, is de stad van **de blauwe hardsteen**. Aan de rand van de stad liggen grote groeven, en de steen zit overal in het straatbeeld: in dorpels, plinten, gevels en in de romaanse Sint-Vincentiuscollegiale.",
      "Rond de kern liggen deelgemeenten als Naast, Horrues, Neufvilles en **Casteau**, waar het militaire hoofdkwartier van de NAVO, **SHAPE**, gevestigd is. Daardoor wonen er veel buitenlandse gezinnen, vaak in een huurwoning. Wij rijden vanuit Aartselaar in ongeveer een uur naar Zinnik.",
    ],
    bouw: {
      kop: "Steen uit de eigen groeve, en wat dat voor drogen betekent",
      alineas: [
        "In de kern van Zinnik staan **herenhuizen en rijwoningen** met veel blauwe hardsteen in de gevel. De steen is dicht, maar **de bakstenen muur erachter** neemt bij een renovatie veel water op uit pleisterwerk en mortel. Dat vocht kan niet langs de hardsteen naar buiten en komt vrij aan de binnenkant. Daar halen een droger en een ventilator het weg, met de deuren dicht.",
        "In de dorpen rond de stad staan **hoeves en oude woningen** op natte leemgrond, vaak zonder vochtkering. Na een renovatie mengt bouwvocht zich daar met vocht uit de bodem. De technieker meet bij de plaatsing **onderaan en hoger in de muur**, zodat u weet wat er na het drogen overblijft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een herenhuis in de kern**: 70 liter per dag per verdieping, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "**Tegen een muur achter hardsteen** blaast hij de vochtige luchtlaag weg, zodat de droger het vocht kan opnemen." },
      { key: "ttk170", waarom: "Voor **een appartement of huurwoning** die snel weer bewoonbaar moet zijn: compact, 50 liter per dag, op een stopcontact van 230 V." },
      { key: "teddh30", waarom: "Voor **een stal of schuur in Horrues of Naast** die een woning wordt: hij brengt het grote, koude volume eerst op temperatuur (400 V)." },
    ],
    levering: {
      kop: "Leveren in Zinnik: een uur over de ring en de E19",
      alinea:
        "De rit duurt ongeveer een uur, **over de ring en de E19 richting Bergen**. U kiest bij de reservatie een leverdatum, en het uur spreken we af. De technieker plaatst de toestellen per droogzone, legt de afvoerslang en **noteert de vochtmeting** waarmee u later vergelijkt. In de smalle straten rond de collegiale helpt het als u vooraf zegt waar hij kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: alleen als u toch noordwaarts rijdt",
      alinea:
        "Vanuit Zinnik is Aartselaar **ongeveer een uur rijden**, heen en terug dus twee uur. Pendelt u naar Brussel of verder, dan kan afhalen passen voor één compact toestel. Voor een herenhuis of een hoeve laat u ons beter leveren en meten.",
    },
    buren: ["s-gravenbrakel", "ecaussinnes", "le-roeulx", "jurbeke"],
    faq: [
      {
        q: "Ik woon tijdelijk in Casteau voor SHAPE. Kan ik een droger voor een huurwoning huren?",
        a: "Ja. Na een waterlek of een opknapbeurt plaatsen we een droger zolang het nodig is. Spreek met de eigenaar af wie de huur betaalt. Hebt u vragen in het Frans? Mail of bel ons gerust.",
      },
      {
        q: "Neemt blauwe hardsteen vocht op?",
        a: "Nauwelijks: het is een dichte kalksteen. Het vocht zit in de voegen, de mortel en de bakstenen muur erachter. Omdat het niet langs de hardsteen naar buiten kan, droogt zo'n muur vooral naar binnen. Daarom staan de droger en de ventilator aan de binnenkant.",
      },
      {
        q: "Kan ik een stal tot woning laten drogen in de winter?",
        a: "Ja, zodra de stal dicht is, met ramen en deuren of een tijdelijke afsluiting. Een grote, koude ruimte is in de winter te koud voor een condensdroger. Een elektrische bouwkachel brengt ze eerst op temperatuur. Die vraagt een aansluiting op 400 V, dus kijk vooraf na of die er is.",
      },
      {
        q: "Hoe lang huur ik een bouwdroger gemiddeld?",
        a: "Voor een kamer met nieuw pleisterwerk volstaat vaak een week tot tien dagen. Een volledige woning met een nieuwe chape vraagt meerdere weken. De vochtmeting bij de start geeft een eerste idee, en u kunt verlengen zolang muren of vloer niet droog genoeg zijn.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ecaussinnes",
    title: "Bouwdroger huren Écaussinnes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Écaussinnes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Écaussinnes",
    kicker: "Henegouwen · groeven en de burcht van Lalaing",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Écaussinnes ligt tussen Zinnik en Seneffe, in een streek waar al eeuwen **blauwe hardsteen** gewonnen wordt. De gemeente bestaat uit Écaussinnes-d'Enghien, Marche-lez-Écaussinnes en **Écaussinnes-Lalaing**, met zijn middeleeuwse burcht boven de vallei.",
      "De dorpen zijn gebouwd **in steen en baksteen langs hellende straten**, met tuinen die aflopen naar de vallei van **de Sennette**. Vanuit ons magazijn in Aartselaar zijn we er in ongeveer een uur.",
    ],
    bouw: {
      kop: "Groevewoningen langs hellende straten",
      alineas: [
        "Veel woningen in Écaussinnes zijn **eenvoudige huizen in baksteen** met hardsteen in de plint en de dorpels. Sommige zijn deels in de helling gebouwd. Aan de bergkant staat dan **grond tegen de muur**, en een kelder of gelijkvloers aan die kant is van nature vochtiger dan de rest van het huis.",
        "Bij een renovatie zoekt de technieker eerst uit **waar het water vandaan komt**. Bouwvocht uit nieuw pleisterwerk en een nieuwe chape verdwijnt met een droger. Water dat na elke regenbui vanuit de helling tegen de muur drukt, vraagt een oplossing aan de buitenkant. De vochtmeting bij de levering maakt dat onderscheid.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor het gelijkvloers of de kelder tegen de helling**: deze adsorptiedroger werkt ook in een koude, half ingegraven ruimte." },
      { key: "ttk350", waarom: "Voor **een gerenoveerde dorpswoning**, verdieping per verdieping: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "Voor **een kleine kamer of een badkamer** in een smal huis: compact en geschikt voor een stopcontact van 230 V." },
      { key: "ttv4500", waarom: "Voor **een vers bepleisterde muur met een hardstenen plint**, waar het vocht alleen naar binnen kan drogen." },
    ],
    levering: {
      kop: "Leveren in Écaussinnes, ook in de hellende straten",
      alinea:
        "De rit duurt ongeveer een uur, **via de ring en de E19**, met het laatste stuk over gewestwegen. U kiest bij de reservatie een leverdatum; de levering gebeurt op afspraak. Ligt uw woning aan **een steile straat of hebt u trappen naar de voordeur**, meld het dan. De technieker neemt een steekkar mee en plant er tijd voor.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, wie toch naar Antwerpen moet",
      alinea:
        "Ons magazijn ligt **ongeveer een uur rijden** van Écaussinnes. Voor één compact toestel kan afhalen lonen als u toch in de buurt bent. Voor een kelder of gelijkvloers tegen de helling raden we levering aan, omdat de vochtmeting bepaalt of drogen daar zin heeft.",
    },
    buren: ["s-gravenbrakel", "zinnik", "seneffe", "le-roeulx"],
    faq: [
      {
        q: "Mijn gelijkvloers zit half in de helling. Kan een droger dat droog houden?",
        a: "Een droger haalt het vocht uit de lucht en de muur, ook in een ingegraven ruimte. Komt er na regen telkens nieuw water tegen de muur, dan keert het terug zodra het toestel weg is. Dan helpt drainage of een afdichting aan de buitenkant. De meting bij de plaatsing toont welk geval het is.",
      },
      {
        q: "Kan de technieker de toestellen tot boven aan een trap dragen?",
        a: "Ja, de toestellen komen tot in de ruimte waar ze moeten staan. Bij een steile binnentrap of een buitentrap met veel treden neemt hij een steekkar of een collega mee. Meld het bij de reservatie, dan houden we er in de planning rekening mee.",
      },
      {
        q: "Wanneer mag ik stoppen met drogen?",
        a: "Kijk naar het vocht in muur en vloer, niet naar de lucht. Een kamer kan droog aanvoelen terwijl de chape nog te nat is voor parket. Wij meten het materiaal zelf, zodat u stopt op een gemeten waarde en niet op gevoel.",
      },
      {
        q: "Wat als de stroom uitvalt terwijl de droger werkt?",
        a: "Dan valt het drogen even stil. Controleer na de stroomuitval of het toestel weer draait en of de hygrostaat nog goed staat. Werkt u met een werfkast, kijk dan na of die niet uitvalt wanneer de droger en een ventilator samen opstarten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "binche",
    title: "Bouwdroger huren Binche, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Binche? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Binche",
    kicker: "Henegouwen · de stad van de Gilles",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Binche is bekend om **zijn carnaval** met de **Gilles**, dat UNESCO erkent als immaterieel erfgoed. De stad heeft ook nog een groot deel van haar middeleeuwse stadswallen, met torens rond de oude kern.",
      "Binnen die wallen staan **oude stadswoningen dicht op elkaar**. Daarbuiten liggen deelgemeenten als **Ressaix, Leval-Trahegnies, Waudrez en Péronnes**. Een deel ervan groeide rond de steenkoolmijnen, met rijen arbeiderswoningen. Vanuit Aartselaar rijden we er in ruim een uur naartoe.",
    ],
    bouw: {
      kop: "Binnen de wallen en in de oude mijndorpen",
      alineas: [
        "In de **oude kern binnen de wallen** staan smalle, diepe stadshuizen met gewelfde kelders en dikke muren. Bij een renovatie blijft de vochtige lucht daar tussen de muren hangen. **Een droger per verdieping en een ventilator** brengen die lucht in beweging. Houd de deuren naar de trap dicht.",
        "In de **mijndorpen** staan rijen arbeiderswoningen, vaak klein en met een vloer rechtstreeks op de grond. Na een renovatie met een nieuwe vloer en nieuw pleisterwerk komt veel vocht vrij in een kleine ruimte. Meestal volstaat **een compact toestel per twee kamers**. De technieker meet ook of er vocht uit de bodem meespeelt.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een kleine mijnwoning in Ressaix of Leval**: 50 liter per dag, compact genoeg voor een smalle deur, op 230 V." },
      { key: "ttk350", waarom: "**Voor een stadshuis binnen de wallen** met meerdere verdiepingen: 70 liter per dag per bouwlaag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een gewelfde kelder in de oude kern**, te koud voor een condensdroger." },
      { key: "radiaal2250", waarom: "Over **een nieuwe vloer op volle grond**: hij blaast laag en gericht, zodat de chape sneller droogt." },
    ],
    levering: {
      kop: "Leveren in Binche: E19 en dan de E42 oostwaarts",
      alinea:
        "De rit duurt ruim een uur, **via de ring, de E19 en de E42**. De leverdatum legt u vast bij de reservatie; het precieze uur bellen we met u af. Rond carnaval is de oude kern deels afgesloten. **Reserveer in die periode ruimer op voorhand** en zeg ons waar de technieker kan stoppen. Hij plaatst de toestellen, legt de afvoer en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Binche: meer dan twee uur heen en terug",
      alinea:
        "Aartselaar ligt **ruim een uur rijden** van Binche. Heen en terug kost dat al snel een halve voormiddag, en een droger moet rechtop in de wagen. Voor één compact toestel kan het. Voor een stadshuis of een mijnwoning in renovatie laat u ons beter leveren.",
    },
    buren: ["estinnes", "morlanwelz", "la-louviere", "anderlues"],
    faq: [
      {
        q: "Leveren jullie ook tijdens het carnaval in Binche?",
        a: "In de oude kern is dat rond de carnavalsdagen moeilijk, omdat straten afgesloten zijn en het er druk is. Plan uw levering liefst voor of na die periode, of geef een adres buiten de kern op. In de deelgemeenten verandert er meestal weinig.",
      },
      {
        q: "Hoeveel drogers heeft een kleine mijnwoning nodig?",
        a: "Vaak één compact toestel voor het gelijkvloers en een tweede voor de verdieping, met de deuren dicht. Ligt er een nieuwe chape, dan komt er een ventilator bij. De calculator op de site rekent met het volume, en de technieker bekijkt ter plaatse of dat klopt.",
      },
      {
        q: "Waarom ruikt mijn gewelfde kelder muf?",
        a: "Een gewelfde kelder staat met zijn muren tegen de grond, wordt weinig verlucht en blijft koud. De lucht raakt verzadigd met vocht, en dat ruikt muf. Een adsorptiedroger haalt het vocht weg. Komt er water door de muur, dan keert de geur terug. De vochtmeting bij de levering maakt dat duidelijk.",
      },
      {
        q: "Kan een droger blijven staan tot na de oplevering van de werken?",
        a: "Ja. U huurt zolang het nodig is, en we halen op wanneer u dat vraagt. Veel klanten laten het toestel nog enkele dagen staan nadat de schilder klaar is, omdat verse verf op een pas gedroogde muur ook vocht afgeeft.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "estinnes",
    title: "Bouwdroger huren Estinnes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Estinnes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Estinnes",
    kicker: "Henegouwen · hoeves op het open plateau",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Estinnes is **een uitgestrekte landelijke gemeente** tussen Binche en Bergen. Ze telt een reeks dorpen, waaronder Estinnes-au-Mont, Estinnes-au-Val, Haulchin, Vellereille, Rouveroy, Fauroeulx, Peissant en Croix-lez-Rouveroy. Wie er doorrijdt, ziet vooral **akkers, hoeves en windturbines**.",
      "De gemeente telt weinig inwoners op een grote oppervlakte. De meeste woningen zijn **oude hoeves en dorpswoningen in baksteen**, met nieuwere huizen aan de rand van de dorpen. Het werk is hier vaak **een hoeve die verbouwd wordt** of een oude woning die gerenoveerd wordt. Vanuit Aartselaar zijn we er in ruim een uur.",
    ],
    bouw: {
      kop: "Hoeves die woningen worden, en koude ruimtes in de winter",
      alineas: [
        "Een **hoeve in Estinnes** heeft vaak naast het woonhuis grote bijgebouwen: een stal, een schuur, een wagenhuis. Wie die tot woning verbouwt, brengt **een nieuwe vloerplaat, chape en pleisterwerk** aan in een hoog volume met dikke muren. Eén toestel in het midden droogt dan vooral de lucht rondom zich. Verspreide toestellen werken beter.",
        "Op het open plateau staat de wind vrij op de gevels, en een **onverwarmde ruimte** koelt in de winter sterk af. Onder ongeveer 15 °C haalt een condensdroger weinig water uit de lucht. In een koude stal of schuur zetten we daarom **eerst een bouwkachel** en dan de droger. Zo kan het werk ook in de winter doorgaan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde stal of schuur**: 110 liter per dag, voor een hoog, open volume tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "**Voor een koude hoeve in de winter**: 30 kW om de ruimte op werktemperatuur te brengen, op krachtstroom van 400 V." },
      { key: "radiaal2250", waarom: "Over **de nieuwe vloerplaat of chape** in een grote ruimte, waar de lucht vlak boven de vloer anders stilstaat." },
      { key: "ttk350", waarom: "Voor **het woonhuis zelf**, verdieping per verdieping: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
    ],
    levering: {
      kop: "Leveren in Estinnes: via de E19 en de E42, dan de landwegen",
      alinea:
        "De rit duurt ruim een uur, **over de ring, de E19 en de E42**, met het laatste stuk over landwegen. U legt bij de reservatie een leverdatum vast, en we spreken samen een uur af. Hebt u **een hoeve met een binnenkoer of een lange oprit**, zeg dan vooraf waar de technieker kan laden. Moet er een kachel mee, vermeld dan ook waar de aansluiting op 400 V zit.",
    },
    afhalen: {
      kop: "Afhalen is vanuit Estinnes geen goede ruil",
      alinea:
        "Aartselaar ligt **ruim een uur rijden** van Estinnes, en voor een hoeve hebt u meestal meerdere toestellen nodig. Die passen zelden in één wagen. Afhalen heeft alleen zin voor één compact toestel in een kamer. In alle andere gevallen is levering met plaatsing de logische keuze.",
    },
    buren: ["binche", "bergen", "quevy", "merbes-le-chateau"],
    faq: [
      {
        q: "Hoeveel toestellen heeft een verbouwde stal nodig?",
        a: "Dat hangt af van het volume en van hoeveel nat werk er gebeurd is. Een stal met een nieuwe vloerplaat en pleisterwerk vraagt meestal een grote droger, een ventilator over de vloer en in de winter een bouwkachel. Geef de afmetingen en de hoogte door, dan berekenen we vooraf de verdeling.",
      },
      {
        q: "Heeft mijn hoeve een 400 V-aansluiting nodig voor de kachel?",
        a: "Ja, de elektrische bouwkachels werken op 400 V. Veel hoeves hebben die aansluiting al, voor landbouwmachines of een werkplaats. Is dat niet zo, dan kan een werfkast van de aannemer helpen. De drogers en ventilatoren werken op een stopcontact van 230 V.",
      },
      {
        q: "Rijdt de technieker tot in Rouveroy en Croix-lez-Rouveroy?",
        a: "Ja, we leveren in alle dorpen van Estinnes, ook in de kleinste kernen. Meld bij de reservatie of de toegang via een smalle landweg of een onverharde oprit loopt. Dan weet de technieker vooraf waar hij aan toe is.",
      },
      {
        q: "Werkt een droger in een ruimte met open dakbalken?",
        a: "Ja, zolang de ruimte zelf afgesloten is. Open balken vergroten wel het volume dat moet drogen, en warme, vochtige lucht stijgt naar boven. Een ventilator die de lucht mengt, voorkomt dat het vocht onder het dak blijft hangen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "la-louviere",
    title: "Bouwdroger huren La Louvière, 100% Drooggarantie",
    description:
      "Bouwdroger huren in La Louvière? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in La Louvière",
    kicker: "Henegouwen · scheepsliften en mijnwijken",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "La Louvière is **een jonge stad**. Ze werd pas in de negentiende eeuw een zelfstandige gemeente, toen **steenkool, staal en aardewerk** de Centrumstreek groot maakten. De oude mijnsite van Bois-du-Luc in Houdeng-Aimeries staat op de werelderfgoedlijst van UNESCO.",
      "Door de stad loopt **het Centrumkanaal**, met drie van de vier historische scheepsliften en de grote **scheepslift van Strépy-Thieu**. Rond de mijnen en fabrieken groeiden wijken met rijen arbeiderswoningen, in Houdeng, Haine-Saint-Paul, Strépy-Bracquegnies en Trivières. Wij rijden vanuit Aartselaar in ruim een uur naar La Louvière.",
    ],
    bouw: {
      kop: "Arbeiderswijken, cités en een stad in renovatie",
      alineas: [
        "De **arbeiderswoningen en cités** rond de oude mijnen zijn klein, gebouwd in baksteen en vaak met een vloer op volle grond of een lage kelder. Veel van die huizen worden nu grondig vernieuwd: isolatie, nieuwe vloeren, een badkamer waar vroeger een buitentoilet stond. **In een klein volume komt dan veel water vrij**, en dat moet weg voor de afwerking begint.",
        "Ook in **het centrum** worden oudere stadswoningen en winkelpanden met een appartement erboven gerenoveerd. Daar zijn de trappen smal en is er weinig plaats. We zetten er **compacte toestellen** op een stopcontact van 230 V. De technieker legt de afvoer naar een gootsteen of een putje, zodat u geen reservoir hoeft te legen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een arbeiderswoning of een appartement boven een winkel**: 50 liter per dag en compact genoeg voor een smalle trap." },
      { key: "ttk350", waarom: "Voor **een volledige rijwoning in Houdeng of Strépy** die van voor tot achter gerenoveerd wordt: 70 liter per dag." },
      { key: "radiaal2250", waarom: "Over **de nieuwe chape** die de oude vloer op volle grond vervangt: hij blaast laag en gericht over het oppervlak." },
      { key: "revolution", waarom: "Voor **een lage, koude kelder** onder een oude woning, waar een condensdroger weinig rendement haalt." },
    ],
    levering: {
      kop: "Leveren in La Louvière: E19, dan de A501 tot in de stad",
      alinea:
        "De rit duurt ruim een uur, **via de ring, de E19 en de A501** tot in La Louvière. Bij de reservatie kiest u de dag; het uur van levering stemmen we met u af. De technieker plaatst de toestellen per zone, legt de afvoerslang en meet het vocht. In een cité met smalle straten helpt het als u **vooraf een parkeerplaats vrijhoudt**.",
    },
    afhalen: {
      kop: "Afhalen kost u vanuit La Louvière een halve dag",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden**, dus u bent heen en terug ruim twee uur onderweg. Voor één toestel kan dat, op voorwaarde dat de droger rechtop in uw wagen past. Bij een woning in volledige renovatie laat u de toestellen beter leveren en plaatsen.",
    },
    buren: ["le-roeulx", "binche", "morlanwelz", "manage"],
    faq: [
      {
        q: "Hoe droog ik een arbeiderswoning na het vervangen van de vloer?",
        a: "Met een droger in de ruimte en een radiaalventilator die over de nieuwe chape blaast, met ramen en deuren dicht. Een vloer op volle grond droogt vooral naar boven, dus de lucht erboven moet droog blijven. Wij meten de chape bij de start en voor het ophalen.",
      },
      {
        q: "Past een droger in een appartement boven een winkel met een smalle trap?",
        a: "Het compacte toestel past meestal wel. Voor de grotere modellen bekijken we de trap liever vooraf. Meld bij de reservatie dat het om een smalle trap gaat, dan stemt de technieker de keuze van de toestellen daarop af.",
      },
      {
        q: "Kan ik de huur verlengen als de muren nog nat zijn?",
        a: "Ja. Laat het ons weten voor de afgesproken einddatum, dan blijft het toestel staan. Twijfelt u, dan komt de technieker opnieuw meten. Zo huurt u niet langer dan nodig en stopt u niet te vroeg.",
      },
      {
        q: "Moet ik de ruimte verwarmen terwijl de droger werkt?",
        a: "In een bewoonde, verwarmde woning meestal niet extra. In een onverwarmde woning in de winter wel: onder ongeveer 15 °C haalt een condensdroger weinig water uit de lucht. Dan zetten we er een bouwkachel bij of kiezen we een adsorptiedroger.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "morlanwelz",
    title: "Bouwdroger huren Morlanwelz, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Morlanwelz? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Morlanwelz",
    kicker: "Henegouwen · het domein van Mariemont",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Morlanwelz ligt tussen La Louvière en Binche, in **de vallei van de Haine**. De bekendste plek is het **domein van Mariemont**, met zijn park en het Koninklijk Museum van Mariemont.",
      "De streek rond het domein leefde lang van **de steenkoolmijnen**. Morlanwelz, Carnières en Mont-Sainte-Aldegonde houden daar **rijen mijnwerkershuizen** aan over. Veel van die huizen krijgen nu nieuwe eigenaars die ze grondig renoveren. Wij rijden er vanuit Aartselaar in ruim een uur naartoe.",
    ],
    bouw: {
      kop: "Mijnwerkershuizen in de vallei van de Haine",
      alineas: [
        "Een **mijnwerkershuis** in Morlanwelz of Carnières is meestal klein en diep, met een smalle gevel, een achterkeuken en een vloer die op de grond ligt. Bij een renovatie wordt die vloer vaak uitgebroken en vervangen door een geïsoleerde vloer met chape. **Die chape bevat het meeste vocht in het huis**, en ze bepaalt wanneer de vloerder kan beginnen.",
        "Lager in de vallei is de grond vochtiger, en muren zonder vochtkering blijven er langer nat. Een droger haalt het bouwvocht weg, maar vocht dat uit de bodem optrekt, komt terug. De technieker meet bij de plaatsing **onderaan en hoger in de muur**. Zo droogt u geen weken aan vocht dat blijft terugkomen.",
      ],
    },
    toestellen: [
      { key: "radiaal2250", waarom: "**Over de nieuwe chape in een mijnwerkershuis**, waar de vloer het grootste deel van het vocht bevat." },
      { key: "ttk350", waarom: "Voor **een volledige woning in renovatie**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "Voor **de achterkeuken of een nieuwe badkamer** apart: compact, 50 liter per dag, op 230 V." },
      { key: "teddh20", waarom: "Voor **een leegstaand huis dat in de winter gerenoveerd wordt**: 20 kW om de koude ruimte op temperatuur te brengen, op 400 V." },
    ],
    levering: {
      kop: "Leveren in Morlanwelz: over de E19 en de E42",
      alinea:
        "De rit duurt ruim een uur, **via de ring, de E19 en de E42**. Bij de reservatie kiest u een leverdatum, en we leveren op een afgesproken uur. De technieker zet de toestellen per zone, legt de afvoerslang en noteert **de vochtmeting in de chape**, waarmee u later vergelijkt. In een smalle straat met rijwoningen helpt een vrije plaats voor de deur.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is vanuit Morlanwelz een lange rit",
      alinea:
        "Met **ruim een uur rijden per richting** heeft afhalen alleen zin als u toch richting Antwerpen moet. Voor een mijnwerkershuis met een nieuwe vloer hebt u meestal een droger én een ventilator nodig. Dan is levering met plaatsing en vochtmeting de betere keuze.",
    },
    buren: ["la-louviere", "binche", "manage", "chapelle-lez-herlaimont", "anderlues"],
    faq: [
      {
        q: "Hoe lang duurt het drogen van een mijnwerkershuis na een volledige renovatie?",
        a: "Reken op enkele weken als er een nieuwe chape en nieuw pleisterwerk in zitten. Meestal bepaalt de chape de duur: hoe dikker, hoe langer. Met een droger en een ventilator gaat het merkbaar sneller, en de meting toont wanneer de vloer klaar is voor de afwerking.",
      },
      {
        q: "Kan ik een huis drogen dat nog niet bewoond en niet verwarmd is?",
        a: "Ja. In een leeg, koud huis zetten we in de winter een bouwkachel naast de droger, want onder ongeveer 15 °C droogt een condensdroger nauwelijks. De kachel vraagt een aansluiting op 400 V. Heeft het huis die niet, dan kijken we samen naar een adsorptiedroger.",
      },
      {
        q: "Waarom komt er na een week nog evenveel water uit de afvoerslang?",
        a: "De droger blijft water uit de lucht halen zolang muren en vloer vocht afgeven. Daalt de hoeveelheid na enkele dagen, dan gaat het de goede kant op. Blijft ze gelijk, vraag ons dan om opnieuw te komen meten.",
      },
      {
        q: "Mag de droger in dezelfde ruimte staan als een pas geplaatste keuken?",
        a: "Ja, maar zet hem niet vlak tegen de kasten en richt de uitblaas niet op het werkblad. Een gematigde instelling van de hygrostaat volstaat. Hout en spaanplaat verdragen te snel drogen even slecht als te veel vocht.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "charleroi",
    title: "Bouwdroger huren Charleroi, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Charleroi? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Charleroi",
    kicker: "Henegouwen · de stad aan de Samber",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Charleroi is de grootste stad van Wallonië en het hart van het vroegere steenkoolbekken, het **Pays Noir**. De stad bestaat uit de Ville Haute op de heuvel en de **Ville Basse** beneden aan de Samber, waar ook het kanaal naar Brussel uitkomt.",
      "Sinds de fusie van 1977 horen ook Marcinelle, Jumet, Gilly, Gosselies en Marchienne-au-Pont bij Charleroi. Tussen de straten met rijwoningen liggen nog de terrils van de oude mijnen. Vanuit ons magazijn in Aartselaar zijn we **ruim een uur** onderweg naar Charleroi.",
    ],
    bouw: {
      kop: "Rijwoningen, herenhuizen en oude fabriekshallen",
      alineas: [
        "De meeste woningen in Charleroi zijn **bakstenen rijhuizen** uit de tijd van de mijnen en de staalindustrie: smal, diep en vaak met een gewelfde kelder onder de voorkamer. Bij een renovatie komen er nieuwe pleister en een nieuwe chape bij, in een huis waar de lucht slecht doorstroomt. Zet daarom **een droger per verdieping** en houd de deuren dicht. Dat werkt beter dan één groot toestel in de gang.",
        "In de Ville Haute staan herenhuizen met plafonds van drie meter en meer. In de benedenstad worden oude fabriekshallen en pakhuizen omgebouwd tot lofts of bedrijfsruimte. Zulke volumes vragen meerdere toestellen, verdeeld over de ruimte. **De technieker meet bij de plaatsing** hoeveel vocht er in vloer en muren zit.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor het klassieke rijhuis**: één toestel per verdieping, 70 liter per dag voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "**Voor een loft of hal** in de benedenstad: 110 liter per dag voor ruimtes tot ongeveer 600 m³. Voor een groter volume plaatsen we er meerdere." },
      { key: "teddh30", waarom: "Brengt een koude hal in de winter eerst op temperatuur, zodat de drogers hun werk kunnen doen. De kachel van 30 kW vraagt een 400 V-aansluiting." },
      { key: "ttv4500", waarom: "Duwt in een smal, diep rijhuis de lucht van de voorkamer naar de achterbouw, waar een droger alleen nauwelijks bij komt." },
    ],
    levering: {
      kop: "Leveren in Charleroi: via de ring en de A54",
      alinea:
        "We rijden vanuit Aartselaar via de Brusselse ring en de A54 langs Nijvel, **ruim een uur** onderweg. U kiest bij de reservatie een leverdatum. Het precieze uur spreken we met u af, want in Wallonië leveren we **op afspraak**. Houd in een smalle straat zo mogelijk een plek voor de deur vrij. De technieker plaatst de toestellen, legt de afvoer en meet het vocht.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is een halve dag",
      alinea:
        "Ons afhaalpunt ligt ruim een uur rijden van Charleroi. Heen en terug bent u dus **ruim twee uur** onderweg, en dat twee keer: bij het afhalen en bij het terugbrengen. Een droger vervoert u rechtop. Voor één klein toestel kan het als u toch richting Antwerpen moet. Voor een volledige woning of een hal laat u beter leveren.",
    },
    buren: ["courcelles", "fleurus", "chatelet", "farciennes", "montigny-le-tilleul"],
    faq: [
      {
        q: "Waarom blijft de gewelfde kelder van mijn rijhuis in Charleroi vochtig?",
        a: "Een gewelfde bakstenen kelder staat met zijn muren tegen de grond, wordt niet verlucht en blijft het hele jaar koel. Vocht uit de lucht slaat neer op de koude stenen en grondvocht trekt in het metselwerk. Een droger houdt de kelder bruikbaar. De technieker meet eerst of het om bouwvocht of om grondvocht gaat.",
      },
      {
        q: "Kunnen jullie een loft in een oude fabriekshal drogen?",
        a: "Ja, zodra de ruimte afgesloten is met ramen en deuren, of tijdelijk met folie. In een open hal droogt een toestel vooral de buitenlucht. Geef vooraf de oppervlakte en de hoogte door. Dan berekenen we hoeveel drogers er nodig zijn en of er een kachel bij moet.",
      },
      {
        q: "Hoe hoog mag een plafond zijn voor één bouwdroger?",
        a: "Het gaat niet om de hoogte maar om het volume in kubieke meter. Een kamer in een herenhuis met een plafond van drie meter bevat veel meer lucht dan een even grote kamer in een rijhuis. De calculator rekent met dat volume. Ter plaatse beslist de technieker of er een groter toestel of een tweede droger nodig is.",
      },
      {
        q: "Leveren jullie ook in Marcinelle, Jumet of Gosselies?",
        a: "Ja, we leveren in alle deelgemeenten van Charleroi, van Gosselies in het noorden tot Marcinelle en Couillet in het zuiden. U kiest een leverdatum bij de reservatie en we spreken het uur met u af. Meld een smalle straat of een moeilijke toegang vooraf.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chatelet",
    title: "Bouwdroger huren Châtelet, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Châtelet? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Châtelet",
    kicker: "Henegouwen · twee oevers van de Samber",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Châtelet ligt **stroomafwaarts van Charleroi**, aan weerszijden van de Samber. De gemeente bestaat uit Châtelet, Châtelineau en Bouffioulx. Dat laatste dorp staat al eeuwen bekend om zijn **zoutgeglazuurd steengoed**.",
      "Net als de rest van het bekken groeide Châtelet rond de mijnen en de metaalnijverheid. In de vallei staan dichte rijen bakstenen woningen, op de hellingen meer vrijstaande huizen. Vanuit Aartselaar rijden we er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Lage oevers en hellingen erboven",
      alineas: [
        "Wie dicht bij de Samber woont, heeft een huis op lage grond. Een kelder of gelijkvloers zonder vochtkering blijft daar vochtiger dan hogerop. Na een renovatie zit er dan **bouwvocht en grondvocht** in dezelfde muur. Het bouwvocht droogt weg, het grondvocht blijft. De technieker meet bij de plaatsing welk van beide u ziet.",
        "In Bouffioulx en op de hellingen gaat het vaker om oude dorpswoningen en verbouwde bijgebouwen met dikke muren. Zulke muren houden lang water vast. Laat ze **geleidelijk drogen**: een ventilator tegen de muur en een droger met de hygrostaat op een streefwaarde, zodat het pleisterwerk niet scheurt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning in Châtelet of Châtelineau**: één per verdieping, 70 liter per dag. Met de condenspomp loopt het water via een slang naar de afvoer." },
      { key: "revolution", waarom: "**Voor de koude kelder in de vallei**: deze adsorptiedroger neemt ook bij lage temperaturen nog vocht op." },
      { key: "ttv4500", waarom: "Blaast de vochtige luchtlaag weg van een dikke muur, zodat de muur zijn water sneller afgeeft." },
      { key: "ttk170", waarom: "Voor een badkamer of één kamer die apart vernieuwd wordt: compact, 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
    ],
    levering: {
      kop: "Leveren in Châtelet: voorbij Charleroi, langs de Samber",
      alinea:
        "De rit gaat via de ring, de A54 en de R3 rond Charleroi en duurt **ruim een uur**. U kiest bij de reservatie een leverdatum; het tijdstip spreken we samen af. Ligt uw woning aan **een steile straat**, meld het dan vooraf, zodat de technieker zich kan voorbereiden op de zwaardere toestellen.",
    },
    afhalen: {
      kop: "Afhalen loont vanuit Châtelet zelden",
      alinea:
        "Aartselaar ligt op meer dan honderd kilometer, ruim een uur rijden. Zelf afhalen en terugbrengen kost u twee keer een rit van **ruim twee uur** heen en terug. Voor een kelder of een woning aan de Samber kiest u beter levering: de vochtmeting bij de start toont of drogen daar zin heeft.",
    },
    buren: ["charleroi", "farciennes", "aiseau-presles", "gerpinnes"],
    faq: [
      {
        q: "Mijn huis in Châtelineau ligt dicht bij de Samber. Helpt een bouwdroger?",
        a: "Voor bouwvocht na een renovatie wel: dat water verdwijnt en komt niet terug. Komt het vocht uit de grond omdat de muur geen vochtkering heeft, dan houdt een droger de ruimte bruikbaar, maar de oorzaak blijft. De meting bij de levering maakt dat onderscheid.",
      },
      {
        q: "Hoe droog ik een oude stenen woning in Bouffioulx zonder dat de pleister scheurt?",
        a: "Laat de droger niet op volle kracht draaien. Een muur die aan de oppervlakte te snel droogt, krimpt ongelijk en dan scheurt de pleister. De technieker stelt de hygrostaat in op een streefwaarde en zet een ventilator tegen de muur, zodat het vocht gelijkmatig uit de steen trekt.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Vermeld bij de reservatie ook wie ter plaatse de deur opent en hoe we die persoon kunnen bereiken, zodat de levering vlot verloopt.",
      },
      {
        q: "Wat als het water in mijn kelder na elke regenbui terugkomt?",
        a: "Dan dringt er water van buiten binnen, en dat lost een droger niet op: wat hij vandaag wegneemt, komt bij de volgende bui terug. Wij meten bij de plaatsing en volgen of het vochtgehalte daalt. Blijft het hoog, dan zeggen we u dat. Een aannemer voor de waterdichting is dan de volgende stap.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "courcelles",
    title: "Bouwdroger huren Courcelles, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Courcelles? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Courcelles",
    kicker: "Henegouwen · het westen van het bekken",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Courcelles ligt **net ten westen van Charleroi**. Naast Courcelles zelf horen Souvret, Trazegnies en Gouy-lez-Piéton bij de gemeente. Het bekendste gebouw is het **kasteel van Trazegnies**.",
      "Lang was de steenkool hier de grote werkgever. Daarvan getuigen de straten met bakstenen mijnwerkerswoningen, met daartussen de verkavelingen van de voorbije decennia. Vanuit Aartselaar is Courcelles **ruim een uur** rijden.",
    ],
    bouw: {
      kop: "Mijnwerkershuizen en de verkaveling ernaast",
      alineas: [
        "Een **mijnwerkerswoning** is klein en laag, vaak met een aanbouw die er later bij kwam. Wie zo'n huis opknapt, legt nieuwe vloeren, pleistert opnieuw en isoleert, in een volume dat amper groter is dan een appartement. Eén compact toestel per verdieping volstaat meestal, op voorwaarde dat **de deuren dicht** blijven. Anders droogt het hele huis een beetje en geen enkele kamer echt.",
        "In de nieuwere wijken gaat het om een woning uit de jaren zeventig of later, of om nieuwbouw. Daar ligt vaak **een chape over het hele gelijkvloers**, naast gepleisterde wanden en soms een kelder of garage. Een droger met een ventilator over de vloer haalt het water eruit, en de meting bij de ophaling vertelt de vloerder of hij kan beginnen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een kleine mijnwerkerswoning**: compact, 50 liter per dag en geschikt voor ruimtes tot ongeveer 250 m³." },
      { key: "radiaal2250", waarom: "**Over een nieuwe chape**: de radiaalventilator blaast 2 250 m³ per uur laag en gericht over de vloer, waar het meeste water zit." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning of een ruimere verdieping: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "Verwarmt een onverwarmde garage of aanbouw in de winter, zodat de droger beter werkt. Deze kachel van 20 kW vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Leveren in Courcelles: via Nijvel en de A54",
      alinea:
        "Courcelles ligt **ruim een uur** van ons magazijn, via de ring en de A54. U kiest een leverdatum bij de reservatie, het uur spreken we met u af. De technieker zet de toestellen per droogzone, legt de afvoerslang en meet het vocht in vloer en muur. Zo ziet u later hoeveel vooruitgang er is.",
    },
    afhalen: {
      kop: "Zelf afhalen: reken op twee ritten",
      alinea:
        "Zelf afhalen betekent vanuit Courcelles twee keer naar Aartselaar en terug, telkens **ruim twee uur** rijden. Neemt u één klein toestel mee terwijl u toch in de buurt van Antwerpen moet zijn, dan kan het. Voor een chape laat u ons beter leveren en meten.",
    },
    buren: ["charleroi", "pont-a-celles", "fontaine-l-eveque", "chapelle-lez-herlaimont"],
    faq: [
      {
        q: "Volstaat één bouwdroger voor een kleine mijnwerkerswoning?",
        a: "Vaak wel, als er maar één verdieping tegelijk nat is. Zijn gelijkvloers en verdieping allebei vernieuwd, dan droogt u sneller met een toestel per verdieping en de deuren dicht. De calculator berekent het volume, de technieker past de opstelling ter plaatse aan.",
      },
      {
        q: "Wanneer kan mijn vloerder beginnen op een nieuwe chape in Trazegnies of Souvret?",
        a: "Zodra het restvocht onder de grenswaarde zit die de vloerder of de fabrikant van de vloerbekleding opgeeft. Die verschilt per soort chape en per afwerking. Wij meten bij de start en bij de ophaling, zodat de beslissing op een cijfer rust en niet op een gok.",
      },
      {
        q: "Mag ik de ramen openzetten terwijl de droger werkt?",
        a: "Liever niet. Een droger werkt in een gesloten ruimte. Met open ramen haalt hij vocht uit de buitenlucht en komt hij aan uw muren amper toe. Wilt u toch even luchten, zet het toestel dan zolang af.",
      },
      {
        q: "Kan de technieker zien of de vochtplek in mijn oude woning van de grond komt?",
        a: "Hij meet het vochtgehalte op verschillende hoogtes in de muur. Bouwvocht zit verspreid over het pleisterwerk, terwijl opstijgend vocht van onder naar boven afneemt. Uit dat patroon leidt hij af of drogen volstaat of dat de muur ook behandeld moet worden.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fleurus",
    title: "Bouwdroger huren Fleurus, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fleurus? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fleurus",
    kicker: "Henegouwen · tussen bekken en leemplateau",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Fleurus ligt **ten noordoosten van Charleroi** en is in de geschiedenisboeken bekend van de veldslagen van 1690 en 1794. Tot de gemeente horen onder meer Wanfercée-Baulet, Lambusart, Heppignies en Wangenies.",
      "Het zuiden hoort bij **het oude mijnbekken**, met arbeidersstraten die aansluiten op Farciennes en Charleroi. Naar het noorden toe wordt het landelijk, met akkers op vruchtbare leemgrond, hoeves en dorpen. Met de bestelwagen zijn we vanuit Aartselaar **ruim een uur** onderweg.",
    ],
    bouw: {
      kop: "Arbeidersstraten in het zuiden, hoeves in het noorden",
      alineas: [
        "In Lambusart en Wanfercée-Baulet staan veel bakstenen woningen uit de mijntijd, dicht op elkaar. Een renovatie betekent er meestal **pleisterwerk en een nieuwe vloer** in een huis met kleine kamers. Vaak is er ook een vochtige kelder, omdat de muren geen vochtkering hebben.",
        "Naar Wangenies en Brye toe worden vooral **hoeves en schuren** tot woning verbouwd, of wordt er nieuw gebouwd op een ruim perceel. Dat zijn grote, hoge volumes met een volledig nieuwe vloerplaat. Eén toestel droogt daar vooral zijn eigen hoek, dus verdeelt de technieker er meerdere over de ruimte.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur of hoeve**: 110 liter per dag voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast laag en gericht over een grote nieuwe vloerplaat, zodat de chape in het midden niet achterblijft." },
      { key: "ttk350", waarom: "**Voor een woning in de mijndorpen**: één per verdieping, 70 liter per dag voor ruimtes tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "Warmt een koude schuur in de winter eerst op. Deze kachel van 30 kW vraagt krachtstroom (400 V), die op een hoeve vaak al aanwezig is." },
    ],
    levering: {
      kop: "Leveren in Fleurus, ook op het platteland",
      alinea:
        "Fleurus ligt **ruim een uur** rijden van Aartselaar, via de ring en de A54. U kiest een leverdatum, het uur leggen we samen vast. Op een hoeve met een binnenkoer of aan een lange landweg hoort de technieker graag vooraf waar hij kan uitladen. Hij plaatst de toestellen, stelt de hygrostaat in en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een lange rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op ongeveer honderd kilometer. Afhalen en terugbrengen kost u twee ritten van **ruim twee uur** heen en terug. Voor een los toestel in een woning kan dat. In een schuur of hoeve bepaalt de opstelling mee hoe snel alles droogt, en die regelt de technieker beter ter plaatse.",
    },
    buren: ["charleroi", "farciennes", "les-bons-villers"],
    faq: [
      {
        q: "Hoeveel toestellen heeft een verbouwde schuur in Wangenies nodig?",
        a: "Dat hangt af van het volume. Een schuur van tien bij twintig meter met een gemiddelde hoogte van vijf meter telt al duizend kubieke meter. Daar is één droger te weinig: reken op meerdere toestellen en een ventilator over de vloer. De calculator geeft u een eerste raming.",
      },
      {
        q: "Werkt een bouwdroger in een onverwarmde ruimte in de winter?",
        a: "Een condensdroger heeft een ruimte boven ongeveer 15 °C nodig om goed te werken. In een koude schuur of kelder zetten we daarom een kachel bij, of we kiezen een adsorptiedroger, die ook in de kou vocht blijft opnemen.",
      },
      {
        q: "Waar loopt het water van de droger naartoe?",
        a: "Met de condenspomp hoeft u geen reservoir te legen. De technieker legt de afvoerslang naar een putje, een afvoer of naar buiten. Zo valt het toestel niet stil omdat het reservoir vol staat terwijl er niemand op de werf is.",
      },
      {
        q: "Rijden jullie ook naar Lambusart en Wanfercée-Baulet?",
        a: "Ja, we leveren in alle deelgemeenten van Fleurus, van de mijndorpen in het zuiden tot de landbouwdorpen in het noorden. U kiest een leverdatum bij de reservatie. Meld ook een moeilijke toegang, zoals een smalle landweg.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "farciennes",
    title: "Bouwdroger huren Farciennes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Farciennes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Farciennes",
    kicker: "Henegouwen · een mijngemeente aan de Samber",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Farciennes is een **kleine gemeente aan de Samber**, tussen Charleroi, Fleurus en Châtelet. Naast Farciennes zelf hoort alleen Pironchamps erbij. De gemeente is gevormd door de **steenkoolmijnen** die hier tot in de vorige eeuw draaiden.",
      "Dat ziet u nog overal: lange rijen arbeiderswoningen in baksteen, begroeide terrils en de ruïne van het kasteel van Farciennes. De bebouwing is dicht en oud. Vanuit Aartselaar zijn we **ruim een uur** onderweg naar Farciennes.",
    ],
    bouw: {
      kop: "Rijen oude woningen op lage, natte grond",
      alineas: [
        "Veel huizen staan **in de vallei van de Samber**, op lage grond en zonder vochtkering in de muur. Wie er oude pleister afkapt, ziet vaak zoutkringen en natte plinten. Een droger haalt het bouwvocht uit de nieuwe pleister, maar vocht uit de grond blijft komen tot de muur behandeld is. Na de meting vertelt de technieker u welk van beide het is.",
        "Een tweede geval is **waterschade** na een lek of een overgelopen afvoer, in een woning met een houten verdiepingsvloer. Dan moet het water ook uit de balken en de holte eronder. Een adsorptiedroger blaast via slangen droge lucht in die holte, vaak zonder dat de vloer open moet.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Na waterschade onder een vloer of in een koude kelder**: deze adsorptiedroger droogt via slangen in een holte en werkt ook in de kou." },
      { key: "ttk170", waarom: "**Voor de kleine arbeiderswoning**: compact, 50 liter per dag voor ruimtes tot ongeveer 250 m³. Op een trap draagt u hem best met twee." },
      { key: "ttk350", waarom: "Als het hele huis tegelijk gerenoveerd wordt: één per verdieping, 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Haalt na het afkappen van oude pleister de vochtige luchtlaag weg van de muur, zodat die sneller uitdroogt. Hij verplaatst 4 500 m³ lucht per uur." },
    ],
    levering: {
      kop: "Leveren in Farciennes: een rit langs Charleroi",
      alinea:
        "We rijden **ruim een uur**, via de ring, de A54 en de rondweg van Charleroi. Bij de reservatie kiest u een leverdatum en daarna maken we een afspraak voor het uur. In een straat met rijwoningen zonder voortuin helpt een vrije plek voor de deur. De technieker plaatst de toestellen, legt de afvoer en noteert de vochtwaarden bij de start.",
    },
    afhalen: {
      kop: "Van Farciennes naar Aartselaar en terug",
      alinea:
        "Zelf afhalen kost u vanuit Farciennes twee ritten van **ruim twee uur** heen en terug, samen meer dan vierhonderd kilometer. Voor de meeste werken is levering dan de logische keuze, en zeker na waterschade: daar bepaalt de meting welke toestellen er nodig zijn.",
    },
    buren: ["charleroi", "fleurus", "chatelet", "aiseau-presles"],
    faq: [
      {
        q: "Wat zijn die witte kringen op mijn muur na het afkappen van de pleister?",
        a: "Meestal zijn dat zouten die het grondwater de muur in gebracht heeft. Ze blijven achter waar het water verdampt en wijzen op opstijgend vocht. Een droger haalt het bouwvocht weg, maar voor de zouten en het grondvocht moet de muur zelf behandeld worden.",
      },
      {
        q: "Moet mijn houten vloer eruit na een waterlek?",
        a: "Niet altijd. Is de vloer niet vervormd, dan kan een adsorptiedroger via slangen droge lucht onder de planken blazen. De technieker meet het vocht in het hout en in de holte eronder. Bij de ophaling meet hij opnieuw, zodat u weet of de vloer droog genoeg is.",
      },
      {
        q: "Hoe zwaar is een bouwdroger om naar boven te dragen?",
        a: "Ook het compacte model weegt al enkele tientallen kilo. Het staat op wielen, maar op een trap draagt u het best met twee. Bij een levering zet de technieker de toestellen zelf op hun plaats; meld vooraf of er een vaste trap is.",
      },
      {
        q: "Hoe weet ik dat de muur droog genoeg is om te schilderen?",
        a: "Op het oog lukt dat niet: een muur kan droog aanvoelen en toch nog veel water bevatten. Wij meten bij de start en bij de ophaling. Zo gaat u met een cijfer naar de schilder in plaats van met een gevoel.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aiseau-presles",
    title: "Bouwdroger huren Aiseau-Presles, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aiseau-Presles? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aiseau-Presles",
    kicker: "Henegouwen · waar het bekken overgaat in het groen",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Aiseau-Presles ligt **aan de oostrand van het bekken van Charleroi**, tegen de provincie Namen. De gemeente bestaat uit Aiseau, Presles, Pont-de-Loup en Roselies. In het noorden vormt de Samber een deel van de grens.",
      "Langs de rivier staan de oudere woningen uit de industriële tijd. Naar het zuiden wordt het **heuvelachtig en bebost**, met het kasteeldomein van Presles en verspreide woningen. Vanuit Aartselaar duurt de rit **ruim een uur**, iets langer dan naar Charleroi.",
    ],
    bouw: {
      kop: "Beneden aan de rivier, boven tussen de bomen",
      alineas: [
        "In Pont-de-Loup en Aiseau staan bakstenen woningen dicht bij de Samber, vaak met **een kelder op vochtige grond**. Een renovatie draait daar om nieuwe pleister, een nieuwe vloer en een kelder die weer bruikbaar moet worden. Bij de start meet de technieker hoeveel van het vocht bouwvocht is. Zo droogt u niet wekenlang tegen water dat uit de grond blijft komen.",
        "Op de beboste hellingen naar Presles staan meer vrijstaande woningen, soms onder hoge bomen. Daar is **de buitenlucht vaak vochtig**, en met open ramen droogt een woning na de werken nauwelijks. Een droger werkt los van het weer. Een ventilator ernaast haalt het water uit de nieuwe chape of het pleisterwerk.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de vrijstaande woning op de helling**: 70 liter per dag en een bereik tot ongeveer 400 m³, één toestel per verdieping." },
      { key: "revolution", waarom: "**Voor een kelder dicht bij de Samber**: deze adsorptiedroger blijft vocht opnemen bij temperaturen waarop een condensdroger weinig meer doet." },
      { key: "radiaal2250", waarom: "Voor een nieuwe chape, die in een woning vaak als laatste droog is. De radiaalventilator blaast de lucht laag over de vloer." },
      { key: "teddh20", waarom: "Warmt een koude kelder of garage in de winter eerst op. Deze kachel van 20 kW werkt op 400 V; vraag na of die aansluiting er is." },
    ],
    levering: {
      kop: "Leveren in Aiseau-Presles: voorbij Charleroi, richting Namen",
      alinea:
        "We rijden **ruim een uur**, via de ring, de A54 en de rondweg van Charleroi, of via de E411 en Namen als dat vlotter loopt. Bij de reservatie legt u de leverdatum vast; het tijdstip bellen we met u af. Staat uw woning aan een smalle bosweg of een steile oprit, meld het dan vooraf. Dan weet de technieker waar hij kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen is hier geen gewoonte",
      alinea:
        "Aartselaar ligt meer dan honderd kilometer van Aiseau-Presles. Afhalen en terugbrengen kost u twee ritten van **ruim twee uur** heen en terug, en een droger moet rechtop in de wagen. Laat ons de toestellen brengen: de technieker meet meteen of drogen uw kelder of chape helpt.",
    },
    buren: ["farciennes", "chatelet"],
    faq: [
      {
        q: "Kan een kelder in Pont-de-Loup met een droger bruikbaar worden?",
        a: "Als bergruimte of werkruimte lukt dat meestal, zolang de droger draait en de hygrostaat het vocht op peil houdt. Dringt er water van buiten binnen, dan komt het terug zodra het toestel weg is. De meting bij de levering toont welk deel van het vocht verdwijnt.",
      },
      {
        q: "Droogt een woning onder de bomen in Presles trager?",
        a: "Vaak wel. Onder hoge bomen blijft de buitenlucht vochtig en krijgt de gevel weinig zon, dus luchten met open ramen helpt weinig. Met de ramen dicht en een droger binnen haalt u het bouwvocht er toch uit.",
      },
      {
        q: "Hoe lang staat de droger er na een badkamerrenovatie?",
        a: "Dat hangt af van de laagdikte van de chape, het materiaal en de temperatuur. Een vaste termijn kunnen we vooraf niet geven. De meting bij de ophaling toont of vloer en muren klaar zijn voor tegels of verf.",
      },
      {
        q: "Komen jullie ook tot in Roselies en Aiseau-dorp?",
        a: "Ja, de hele gemeente valt binnen ons leveringsgebied, ook de verspreide woningen buiten de kernen. Kies bij de reservatie een leverdatum en vermeld een moeilijk bereikbare oprit. Het uur van de levering spreken we daarna met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chapelle-lez-herlaimont",
    title: "Bouwdroger huren Chapelle-lez-Herlaimont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Chapelle-lez-Herlaimont? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Chapelle-lez-Herlaimont",
    kicker: "Henegouwen · tussen Centre en Charleroi",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "Chapelle-lez-Herlaimont ligt **tussen La Louvière en Charleroi**, met **Godarville en Piéton** als deelgemeenten. De gemeente groeide met de steenkoolmijnen. Die zijn al lang dicht, maar de arbeiderswijken uit die tijd bepalen nog het straatbeeld.",
      "In de kernen staan vooral **rijen bakstenen woningen**, aan de rand **naoorlogse verkavelingen**. Vanuit ons magazijn in Aartselaar rijden we er ruim een uur naartoe. Vragen in het Frans? Mail of bel ons gerust.",
    ],
    bouw: {
      kop: "Mijnwerkershuizen die een tweede leven krijgen",
      alineas: [
        "**Een mijnwerkershuis** is smal en heeft dunne gevelmuren. De kelder heeft vaak nog **een vloer in kasseien of aangestampte aarde**. Bij een verbouwing komen er meestal een nieuwe betonplaat of chape en nieuw pleisterwerk op alle muren. Zo brengt u veel water in een klein volume, en zonder droger blijft dat weken in de lucht hangen.",
        "In de **verkavelingswoningen** gaat het eerder om een uitbreiding achteraan of een nieuwe badkamer. Het volume is beperkt, maar de planning knelt: **de tegelzetter wil een droge ondergrond**. De technieker meet het vocht bij de start en bij het ophalen, zodat u de tegelzetter een cijfer kunt geven.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een volledig gerenoveerd mijnwerkershuis**: 70 liter per dag voor volumes tot 400 m³, genoeg voor een gelijkvloers met nieuwe chape en vers pleisterwerk." },
      { key: "teddh20", waarom: "Een kelder met een stenen vloer blijft in de winter koud. **Deze elektrische kachel van 20 kW** warmt hem op, zodat de droger beter werkt. Ze vraagt een aansluiting op 400 V." },
      { key: "ttk170", waarom: "Voor een nieuwe badkamer of een achterbouw: een compacte droger van 50 liter per dag die maar 0,75 kW verbruikt." },
      { key: "ttv4500", waarom: "In een smalle, diepe woning blijft vochtige lucht achteraan hangen. Deze ventilator brengt ze in beweging, **van de voorkamer tot de keuken**." },
    ],
    levering: {
      kop: "Leveren in Chapelle: over de A54 en de E42",
      alinea:
        "We rijden **via de ring rond Brussel en de A54**, het laatste stuk over **de E42**. Reken op ruim een uur. U kiest bij de reservatie een leverdatum, het uur spreken we met u af. De technieker zet de toestellen per ruimte, leidt de afvoer naar een putje of laat de tank staan, en noteert de vochtwaarden van muur en vloer.",
    },
    afhalen: {
      kop: "Zelf afhalen is een lange rit",
      alinea:
        "Het afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. Heen en terug kost u een halve werkdag, en bij het terugbrengen rijdt u die weg nog eens. Een droger moet bovendien rechtop in de wagen. Voor één klein toestel kan het; voor een volledige woning laat u beter leveren.",
    },
    buren: ["manage", "seneffe", "courcelles", "fontaine-l-eveque", "morlanwelz"],
    faq: [
      {
        q: "Mijn kelder heeft een vloer in aangestampte aarde. Heeft drogen dan zin?",
        a: "Gedeeltelijk. Een droger haalt het vocht uit de lucht en uit de muren, maar een aarden vloer voert vocht uit de grond aan zolang hij open ligt. Wilt u de kelder blijvend droog, leg dan eerst een vochtscherm en een betonplaat. Die plaat drogen we daarna uit.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een smal rijhuis van twee verdiepingen?",
        a: "Meestal één condensdroger per verdieping met de deuren dicht, en een ventilator op het niveau waar de nieuwe chape ligt. De technieker beslist ter plaatse, op basis van de vochtmeting en het volume van elke ruimte.",
      },
      {
        q: "Komen jullie ook naar Godarville en Piéton?",
        a: "Ja. Beide zijn deelgemeenten van Chapelle-lez-Herlaimont en liggen in onze leverzone. Vermeld bij de reservatie het volledige adres met de deelgemeente, zodat de planning de juiste rit maakt.",
      },
      {
        q: "Mag een droger aan blijven terwijl er niemand in de woning is?",
        a: "Ja, dat is de bedoeling: een bouwdroger draait dag en nacht door. Leidt u de afvoerslang naar een putje of een gootsteen, dan hoeft niemand de tank te legen en droogt het toestel ook tijdens het weekend verder.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fontaine-l-eveque",
    title: "Bouwdroger huren Fontaine-l'Évêque, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Fontaine-l'Évêque? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Fontaine-l'Évêque",
    kicker: "Henegouwen · westrand van Charleroi",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Fontaine-l'Évêque ligt **net ten westen van Charleroi**, met **Forchies-la-Marche en Leernes** als deelgemeenten. Het stadje heeft een historische kern, maar groeide vooral door de steenkoolontginning.",
      "Rond het centrum staan **arbeiderswoningen en kleine herenhuizen**; richting Leernes wordt het landelijker. Vanuit Aartselaar zijn we er in **ruim een uur**. Wilt u iets in het Frans vragen, stuur ons dan een mail of bel ons.",
    ],
    bouw: {
      kop: "Volle baksteen en oude kelders",
      alineas: [
        "Veel woningen zijn hier **gebouwd in volle baksteen zonder spouw**, en de gevel neemt bij slagregen water op. Isoleert u zo'n huis aan de binnenkant met een voorzetwand, dan moet **de muur eerst droog zijn**. Anders sluit u het vocht op, en dat ziet u pas een winter later als schimmel.",
        "**Oude kelders** hebben zelden een vochtkering. Komt er water door een barst of een slechte voeg, dan lost een droger dat niet op. **Na de herstelling** haalt hij het vocht uit muur en vloer, en de meting bij het ophalen toont of het wegblijft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een gevelmuur die droog moet voor de isolatie**: 70 liter per dag, in een gesloten gelijkvloers met de deuren dicht." },
      { key: "radiaal2250", waarom: "Blaast gericht tegen een muur of over een keldervloer, **waar de lucht anders stilstaat** en het drogen vertraagt." },
      { key: "teddh30", waarom: "Een kelder in volle baksteen blijft in de winter koud. **De elektrische kachel van 30 kW** brengt hem op een temperatuur waarbij een droger rendeert. Ze werkt op krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor één gerenoveerde kamer op de verdieping van een herenhuis: compact genoeg voor een smalle trap en zuinig met 0,75 kW." },
    ],
    levering: {
      kop: "Leveren in Fontaine-l'Évêque: voorbij Charleroi",
      alinea:
        "We rijden **via Brussel en de A54 richting Charleroi**, ruim een uur. Bij de reservatie legt u een **leverdatum** vast; het precieze moment bellen we met u af. De technieker zet de toestellen bij de natste muren, stelt de hygrostaat in en zegt u op welke waarde hij mikt.",
    },
    afhalen: {
      kop: "Afhalen: reken op een halve dag",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden** van Fontaine. Heen en terug zit u bijna drie uur in de wagen, en voor het terugbrengen nog eens. Voor de meeste klanten hier is leveren dus de logische keuze.",
    },
    buren: ["charleroi", "anderlues", "chapelle-lez-herlaimont", "courcelles", "montigny-le-tilleul"],
    faq: [
      {
        q: "Moet een muur droog zijn voor ik binnenisolatie plaats?",
        a: "Ja. Een voorzetwand met isolatie tegen een natte muur sluit het vocht op, en dan droogt de muur nauwelijks nog uit. Laat de muur eerst drogen en laat de technieker meten. Bij een volle bakstenen muur kan dat weken duren.",
      },
      {
        q: "Lost een droger een lekkende keldermuur op?",
        a: "Nee. Komt er water door een barst of een slechte voeg, dan moet die eerst hersteld worden. De droger is voor daarna: hij haalt het vocht uit de muur en de vloer, en de meting bij het ophalen toont of de herstelling gewerkt heeft.",
      },
      {
        q: "Leveren jullie in Forchies-la-Marche en Leernes?",
        a: "Ja, beide deelgemeenten horen bij Fontaine-l'Évêque en we leveren er net als in het centrum. Geef bij de reservatie door of er een trap is of dat de toestellen naar een kelder moeten, dan houdt de planning daar rekening mee.",
      },
      {
        q: "Waarom een kachel bij een droger in de winter?",
        a: "Omdat een condensdroger onder ongeveer 15 °C veel minder water uit de lucht haalt. In een onverwarmde kelder of een leegstaand huis brengt een bouwkachel de ruimte op temperatuur, en dan haalt de droger weer zijn volle capaciteit.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gerpinnes",
    title: "Bouwdroger huren Gerpinnes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gerpinnes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gerpinnes",
    kicker: "Henegouwen · Entre-Sambre-et-Meuse",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Gerpinnes ligt **ten zuiden van Charleroi**, op de rand van **Entre-Sambre-et-Meuse**. Tot de gemeente horen Loverval, Acoz, Gougnies, Joncret en Villers-Poterie. Bekend is de Marche Sainte-Rolende, een van de folkloristische stoeten van de streek.",
      "Loverval is een **villawijk tussen de bossen**. In de andere dorpen staan **oude huizen in natuursteen** naast nieuwere woningen op ruime percelen. De rit vanuit Aartselaar duurt ruim een uur. Stelt u uw vraag liever in het Frans, mail of bel ons dan.",
    ],
    bouw: {
      kop: "Villa's met grote volumes en stenen dorpshuizen",
      alineas: [
        "**Een villa uit de jaren zeventig of tachtig** wordt vaak in één keer aangepakt: vloerverwarming met nieuwe chape, nieuwe bepleistering, soms een uitbreiding met een grote leefruimte. **Dat zijn grote volumes.** Eén toestel in het midden krijgt de lucht in de hoeken niet droog; meerdere drogers, verdeeld over de zones, werken beter.",
        "**Oude dorpshuizen in kalksteen of zandsteen** hebben dikke muren die traag drogen. Na een renovatie met kalkpleister mag het niet te snel gaan, anders barst de pleister. **De technieker stelt de hygrostaat in op een streefwaarde**, niet op het droogste wat het toestel aankan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een villa met een open leefruimte en nieuwe vloerverwarming**: 110 liter per dag, voor volumes tot 600 m³." },
      { key: "ttk350", waarom: "Als tweede toestel in een villa, of als enige droger in een stenen dorpshuis waar de pleister rustig moet uitharden." },
      { key: "ttv4500", waarom: "Een grote open ruimte heeft hoeken waar de lucht stilstaat. **Deze ventilator verdeelt de droge lucht** over de hele chape." },
      { key: "radiaal2250", waarom: "Voor een uitbreiding met een nieuwe vloerplaat: deze radiaalventilator stuurt de luchtstroom vlak over de plaat, waar het meeste water zit." },
    ],
    levering: {
      kop: "Leveren in Gerpinnes: voorbij de ring van Charleroi",
      alinea:
        "We rijden via Brussel, de A54 en de ring rond Charleroi, samen **ruim een uur**. U kiest een **leverdatum**, en het uur spreken we met u af. Heeft de villa een lange oprit, laat dan weten of de technieker tot aan de deur kan rijden. Hij plaatst de toestellen per zone en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen loont hier zelden",
      alinea:
        "Met **ruim een uur rijden** naar Aartselaar is afhalen een uitstap van een halve dag, en voor een villa heeft u toch meerdere toestellen nodig. Laat ze leveren: de technieker ziet dan meteen of het aantal klopt.",
    },
    buren: ["charleroi", "chatelet", "aiseau-presles", "ham-sur-heure-nalinnes"],
    faq: [
      {
        q: "Hoeveel drogers heb ik nodig voor een villa met vloerverwarming?",
        a: "Dat hangt af van het volume en de dikte van de chape. In een ruime villa zijn het er vaak twee of drie, aangevuld met een ventilator. De calculator geeft een eerste schatting; de technieker stemt het aantal ter plaatse af.",
      },
      {
        q: "Mag ik de vloerverwarming gebruiken om de chape sneller te drogen?",
        a: "Dat beslist de chapeur of de installateur: er bestaat een opstookprotocol dat de temperatuur stap voor stap verhoogt. Een droger kan daarnaast draaien, want hij voert het vocht af dat de verwarming uit de chape drijft.",
      },
      {
        q: "Is drogen gevaarlijk voor kalkpleister in een oud stenen huis?",
        a: "Niet als het gecontroleerd gebeurt. Kalk moet rustig uitharden, dus de technieker zet de hygrostaat op een streefwaarde in plaats van op maximaal. Zo trekt het water er gelijkmatig uit en krijgt de pleister geen krimpbarsten.",
      },
      {
        q: "Leveren jullie ook in Loverval en de andere deelgemeenten?",
        a: "Ja. Loverval, Acoz, Gougnies, Joncret en Villers-Poterie horen bij Gerpinnes en liggen in onze leverzone. Vermeld de deelgemeente bij het adres, dan kiest de planning de kortste weg.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "les-bons-villers",
    title: "Bouwdroger huren Les Bons Villers, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Les Bons Villers? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Les Bons Villers",
    kicker: "Henegouwen · landbouwdorpen boven Charleroi",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Les Bons Villers is een **landelijke gemeente ten noorden van Charleroi**. Ze bestaat uit **Frasnes-lez-Gosselies, Mellet, Rèves, Villers-Perwin en Wayaux**. Tussen de dorpen liggen akkers, en de luchthaven van Charleroi is dichtbij.",
      "U vindt er **vierkantshoeves**, oude dorpshuizen langs de hoofdstraat en **nieuwere woningen** aan de dorpsranden. Vanuit Aartselaar zijn we er in ongeveer een uur. Een vraag in het Frans kunt u ons mailen of telefonisch stellen.",
    ],
    bouw: {
      kop: "Hoeves die woning worden",
      alineas: [
        "**Een hoeve ombouwen tot woning** betekent een stal of schuur met hoge muren, een nieuwe vloerplaat en vaak een volledig nieuwe binnenafwerking. **Dat volume is groot en open**, en vocht verdeelt zich er niet vanzelf. Meerdere toestellen, verspreid over de ruimte en aangevuld met een ventilator, werken sneller dan één groot toestel in een hoek.",
        "**In een nieuwe woning aan de dorpsrand** zit het vocht vooral in de vloerplaat, de chape en het metselwerk. Zodra ramen en deuren geplaatst zijn, **haalt een condensdroger dat restvocht** eruit voor de afwerking begint. Zo lang de ruimte open staat, heeft drogen weinig zin.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur of stal die woning wordt**: 110 liter per dag voor een groot, hoog volume met een nieuwe vloerplaat." },
      { key: "ttv4500", waarom: "In een open hoeveruimte blijft de lucht tussen de hoge muren hangen. Deze ventilator **zet ze in beweging**, zodat de drogers overal vocht vinden." },
      { key: "ttk350", waarom: "Voor een nieuwe woning aan de dorpsrand: 70 liter per dag, genoeg voor een gelijkvloers met chape en pleisterwerk." },
      { key: "teddh30", waarom: "Een onverwarmde schuur is in de winter te koud om goed te drogen. **De bouwkachel van 30 kW** brengt de temperatuur op peil; reken op een aansluiting van 400 V." },
    ],
    levering: {
      kop: "Leveren in Les Bons Villers: vlak bij de A54",
      alinea:
        "De gemeente ligt **dicht bij de A54 tussen Nijvel en Charleroi**; vanuit Aartselaar duurt de rit ongeveer een uur. Bij de reservatie kiest u een **leverdatum**, het tijdstip leggen we samen vast. Bij een hoeve met een binnenkoer rijdt de technieker tot aan de ruimte, plaatst de toestellen en meet het vocht in vloer en muren.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een uur rijden",
      alinea:
        "Aartselaar ligt op **ongeveer een uur**. Heen en terug kost dat twee uur, en u brengt de toestellen nadien ook terug. Voor één toestel in een kleine ruimte gaat dat; voor een hoeve laat u beter leveren.",
    },
    buren: ["pont-a-celles", "fleurus", "charleroi", "genepien"],
    faq: [
      {
        q: "Hoe droog ik een verbouwde schuur met hoge muren?",
        a: "Met meerdere toestellen verdeeld over de ruimte en een ventilator die de lucht laat circuleren. In een hoog volume stijgt warme, vochtige lucht naar boven, en zonder luchtbeweging blijft die daar hangen. De technieker bepaalt ter plaatse de opstelling.",
      },
      {
        q: "Waarom droogt een nieuwe kelder zo traag?",
        a: "Omdat beton veel water bevat en een kelder weinig verluchting heeft. Zolang de kelder niet afgewerkt is, haalt een condensdroger het vocht uit de lucht en uit de wanden. De meting bij het ophalen toont of de waarden laag genoeg zijn.",
      },
      {
        q: "Leveren jullie in alle dorpen van Les Bons Villers?",
        a: "Ja, Frasnes-lez-Gosselies, Mellet, Rèves, Villers-Perwin en Wayaux liggen allemaal in onze leverzone. Moet de technieker bij een hoeve via een binnenkoer, meld dat dan, zodat hij er tijd voor inplant.",
      },
      {
        q: "Kan een droger blijven draaien in een schuur zonder verwarming?",
        a: "Ja, maar onder ongeveer 15 °C haalt een condensdroger veel minder water uit de lucht. In de winter zetten we er daarom een bouwkachel bij, of kiezen we een adsorptiedroger, die ook in koude ruimtes werkt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "montigny-le-tilleul",
    title: "Bouwdroger huren Montigny-le-Tilleul, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Montigny-le-Tilleul? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Montigny-le-Tilleul",
    kicker: "Henegouwen · tussen Samber en Heure",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Montigny-le-Tilleul ligt **net ten zuidwesten van Charleroi**, met **Landelies** als deelgemeente aan de Samber. Door de gemeente stroomt de Heure, die verderop in de Samber uitmondt.",
      "Op de hellingen liggen **villawijken** met vrijstaande woningen; lager in de vallei staan oudere huizen dichter bij het water. Vanuit Aartselaar rijden we er **ruim een uur** over. Vragen in het Frans kunt u ons gerust mailen of telefonisch stellen.",
    ],
    bouw: {
      kop: "Villa's op de helling, huizen in de vallei",
      alineas: [
        "**Op de hellingen** worden vooral villa's gerenoveerd: een nieuwe keuken met chape, een badkamer, nieuwe bepleistering na het vervangen van leidingen. Wie tijdens de werken elders woont, wil snel terug. **Een droger van het juiste formaat** verkort de wachttijd tot de vloerder kan beginnen.",
        "**Lager in de vallei van de Heure en bij de Samber** liggen woningen dichter bij het water. Een kelder kan er bij zware regen vochtig worden, en na wateroverlast moet hij **grondig drogen voor er opnieuw iets in komt**. De technieker meet bij de plaatsing hoe diep het vocht in muur en vloer zit.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de villa in renovatie**: 70 liter per dag voor een gelijkvloers met een nieuwe keuken en verse chape." },
      { key: "ttk650", waarom: "Na wateroverlast in een kelder in de vallei: **110 liter per dag** haalt het meeste vocht eruit voor het dieper in de muren trekt." },
      { key: "revolution", waarom: "**Als er water onder een zwevende vloer of achter een voorzetwand kwam**: deze adsorptiedroger blaast via slangen droge lucht in de holte." },
      { key: "ttk170", waarom: "Voor één gerenoveerde badkamer of slaapkamer op de verdieping: compact, met 50 liter per dag." },
    ],
    levering: {
      kop: "Leveren in Montigny-le-Tilleul: via de ring van Charleroi",
      alinea:
        "We rijden **via Brussel, de A54 en de ring rond Charleroi**, ruim een uur. U kiest een **leverdatum** bij de reservatie en we maken een afspraak voor het uur. Gaat het om een kelder na wateroverlast, vermeld dan hoe hoog het water stond, zodat de technieker in één rit de juiste toestellen meebrengt.",
    },
    afhalen: {
      kop: "Afhalen is mogelijk, maar ver",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. Voor één compact toestel kan dat de rit waard zijn. Bij een natte kelder is leveren de betere keuze: u hoeft de woning niet te verlaten en de technieker meet meteen.",
    },
    buren: ["charleroi", "fontaine-l-eveque", "ham-sur-heure-nalinnes"],
    faq: [
      {
        q: "Mijn kelder bij de Heure is nat geworden. Wanneer kan de droger erin?",
        a: "Zodra het staande water weg is en de kelder uitgekuist is. Een droger werkt op het vocht dat in vloer en muren achterblijft, niet op water dat er nog staat. Geef bij de reservatie door hoe hoog het stond, dan kiest de technieker de juiste toestellen.",
      },
      {
        q: "Hoe snel is een nieuwe keuken met chape klaar voor de tegels?",
        a: "Dat hangt af van de dikte van de chape en het type vloer, en de tegelzetter bepaalt de grenswaarde. Met een droger gaat het sneller dan zonder. De technieker meet bij het ophalen, zodat u een waarde hebt om door te geven.",
      },
      {
        q: "Kunnen jullie drogen achter een voorzetwand zonder hem af te breken?",
        a: "Vaak wel. Een adsorptiedroger blaast droge lucht via slangen in de holte achter de wand of onder een zwevende vloer, door een paar kleine boorgaten. Of dat in uw geval volstaat, beoordeelt de technieker na een meting.",
      },
      {
        q: "Komen jullie ook naar Landelies?",
        a: "Ja, Landelies is een deelgemeente van Montigny-le-Tilleul aan de Samber en ligt in onze leverzone. Vermeld de deelgemeente bij het adres, dan rijdt de technieker meteen naar de juiste kant van de vallei.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pont-a-celles",
    title: "Bouwdroger huren Pont-à-Celles, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pont-à-Celles? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pont-à-Celles",
    kicker: "Henegouwen · langs het kanaal Charleroi-Brussel",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Pont-à-Celles ligt **aan het kanaal Charleroi-Brussel**, ten noorden van Charleroi. Tot de gemeente horen onder meer **Luttre, Liberchies, Obaix, Buzet, Rosseignies, Thiméon en Viesville**. In Liberchies lag in de Romeinse tijd een nederzetting langs de heerweg van Bavay naar Keulen.",
      "In Pont-à-Celles en Luttre staan **woningen langs het water en het spoor**; in de andere dorpen overheersen **akkers en hoeves**. Ons magazijn in Aartselaar ligt op ongeveer een uur rijden. Wilt u uw vraag in het Frans stellen, mail of bel ons dan gerust.",
    ],
    bouw: {
      kop: "Huizen bij het kanaal en boerderijen op het plateau",
      alineas: [
        "**Langs het kanaal en in de lagere delen** staan oudere woningen met kelders die in een natte periode vochtig kunnen worden. Wie zo'n woning renoveert, droogt vaak **twee dingen tegelijk**: het bouwvocht van de nieuwe chape en pleister, en de vochtige keldermuren. De technieker meet beide apart, zodat u weet wat verdwijnt en wat blijft.",
        "**Op het plateau** gaat het eerder om nieuwbouw en verbouwde hoeves. Een nieuwe woning met vloerverwarming bevat bij oplevering **veel water** in chape en metselwerk. Legt u de parket voor de chape droog is, dan riskeert u dat de planken later opbollen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning bij het kanaal in renovatie**: 70 liter per dag voor chape, pleister en een vochtige keldermuur samen." },
      { key: "ttk650", waarom: "Voor een nieuwbouwwoning op het plateau met vloerverwarming: **110 liter per dag**, zodat de parketlegger op tijd kan beginnen." },
      { key: "radiaal2250", waarom: "Blaast droge lucht gericht over een nieuwe chape of langs een keldermuur, **waar het vocht het langst blijft zitten**." },
      { key: "teddh20", waarom: "Voor een kelder of garage die in de winter koud blijft: **20 kW** brengt de ruimte op een temperatuur waarbij de droger rendeert. Nodig is een aansluiting op 400 V." },
    ],
    levering: {
      kop: "Leveren in Pont-à-Celles: aan de A54",
      alinea:
        "**De A54 loopt vlak langs de gemeente**, zodat de rit vanuit Aartselaar ongeveer een uur duurt. U legt bij de reservatie een **leverdatum** vast; het uur stemmen we met u af. De technieker plaatst de toestellen per zone, legt de afvoer en noteert de beginwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een uur rijden",
      alinea:
        "Ons afhaalpunt ligt op **ongeveer een uur**, via de A54 en de ring rond Brussel. Eén toestel past in een personenwagen, rechtop vastgezet. Voor een nieuwbouwwoning of een volledige renovatie heeft u er meerdere nodig, en dan is leveren eenvoudiger.",
    },
    buren: ["seneffe", "courcelles", "charleroi", "les-bons-villers"],
    faq: [
      {
        q: "Wanneer mag de parket op een nieuwe chape met vloerverwarming?",
        a: "Pas als de chape onder de grenswaarde zit die de parketlegger opgeeft, en bij vloerverwarming is die strenger. Een droger met een ventilator versnelt dat sterk. De technieker meet bij het ophalen, zodat de parketlegger een cijfer heeft.",
      },
      {
        q: "Mijn huis ligt vlak bij het kanaal. Is vocht in de kelder normaal?",
        a: "Een kelder in een lager gelegen deel kan in een natte periode vochtig worden, vooral in een oudere woning zonder vochtkering. Een droger haalt dat vocht uit de lucht en de muren. Komt het water van buitenaf binnen, dan is ook een herstelling of afdichting nodig.",
      },
      {
        q: "Rijden jullie ook naar Luttre, Obaix en Viesville?",
        a: "Ja, alle deelgemeenten van Pont-à-Celles vallen in onze leverzone, ook Liberchies, Buzet, Rosseignies en Thiméon. Vermeld de deelgemeente bij het adres, want sommige straatnamen komen in meer dan één dorp voor.",
      },
      {
        q: "Hoe lang staat een droger in een nieuwbouwwoning?",
        a: "Dat hangt af van de dikte van de chape, het seizoen en of de woning al verwarmd wordt. Reken op enkele weken. We spreken een einddatum af, en de meting bij het ophalen toont of het doel gehaald is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "anderlues",
    title: "Bouwdroger huren Anderlues, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Anderlues? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Anderlues",
    kicker: "Henegouwen · tussen Binche en Charleroi",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Anderlues ligt **tussen Binche en Charleroi**, op de zuidrand van het oude steenkoolbekken. De gemeente had **een eigen steenkoolmijn**, en de arbeiderswoningen uit die tijd bepalen nog het beeld van het centrum.",
      "Buiten de kern gaat Anderlues over in **velden en bossen** richting Thuin en Lobbes, met **nieuwere woonwijken** aan de rand. Wij rijden er vanuit Aartselaar ruim een uur naartoe. Spreekt u liever Frans, mail of bel ons dan met uw vraag.",
    ],
    bouw: {
      kop: "Rijwoningen uit de mijntijd en nieuwbouw aan de rand",
      alineas: [
        "**De rijwoningen uit de mijntijd** zijn klein, met een kelder of een kruipruimte en muren zonder vochtkering. Bij een renovatie komen er **nieuw pleisterwerk, een nieuwe vloer en vaak een nieuwe badkamer** bij, allemaal in een paar kamers. In zo'n klein volume loopt de luchtvochtigheid snel op, en dan droogt het pleisterwerk nauwelijks nog.",
        "**In de nieuwere wijken** gaat het om nieuwbouw of een uitbreiding, met een chape die op tijd droog moet zijn voor de vloer. **Een uitbreiding achteraan** heeft vaak een andere vloeropbouw dan het bestaande huis. De technieker meet daarom op beide plaatsen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een rijwoning uit de mijntijd**: compact genoeg voor een smalle trap, met 50 liter per dag voor een paar kamers met nieuwe pleister." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning of een uitbreiding met chape: 70 liter per dag, voor volumes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Als er water in een kruipruimte of onder een houten vloer stond: **de adsorptiedroger blaast via slangen** droge lucht onder de vloer." },
      { key: "ttv4500", waarom: "Laat de lucht circuleren tussen de oude woning en de nieuwe uitbreiding, **zodat beide delen even snel drogen**." },
    ],
    levering: {
      kop: "Leveren in Anderlues: via de E42",
      alinea:
        "We rijden **via Brussel en de A54**, het laatste stuk **over de E42 tussen Charleroi en Bergen**. Dat is ruim een uur. Bij de reservatie kiest u een leverdatum, waarna we het uur met u afspreken. De technieker brengt de toestellen binnen, zet ze in de juiste kamers en noteert de vochtwaarden.",
    },
    afhalen: {
      kop: "Afhalen kost u een halve dag",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden** van Anderlues. Heen en terug, en later nog eens om terug te brengen: dat is veel tijd voor één toestel. Laat u leveren, dan staat het droogpakket meteen op de juiste plek.",
    },
    buren: ["binche", "morlanwelz", "chapelle-lez-herlaimont", "fontaine-l-eveque", "thuin"],
    faq: [
      {
        q: "Hoeveel toestellen heb ik nodig voor een klein mijnwerkershuis?",
        a: "Vaak volstaat één compacte droger per verdieping, met de deuren dicht. Ligt er een nieuwe vloer in, dan komt er een ventilator bij. De technieker kijkt bij de plaatsing of het volume en de hoeveelheid vocht dat aantal verantwoorden.",
      },
      {
        q: "Kan een droger een kruipruimte drogen?",
        a: "Een gewone condensdroger kan er moeilijk bij, maar een adsorptiedroger blaast droge lucht via slangen in de kruipruimte of onder een houten vloer. Zo droogt de ruimte onder de vloer zonder dat u de planken eruit moet halen.",
      },
      {
        q: "Waarom droogt mijn uitbreiding trager dan de rest van het huis?",
        a: "Omdat een nieuwe vloerplaat en een nieuwe chape veel meer water bevatten dan het bestaande huis, en omdat een uitbreiding vaak koeler is. Een ventilator die de lucht tussen beide delen laat circuleren helpt, en de technieker meet beide vloeren apart.",
      },
      {
        q: "Wordt de droger ook weer opgehaald?",
        a: "Ja. Ophalen zit in het droogpakket. Op de afgesproken datum komt de technieker terug, meet het vocht opnieuw en neemt de toestellen mee. Is het doel nog niet gehaald, dan bespreekt hij met u hoe lang ze nog moeten blijven staan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bergen",
    title: "Bouwdroger huren Bergen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bergen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bergen",
    kicker: "Henegouwen · de provinciehoofdstad",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Bergen, in het Frans **Mons**, is de hoofdstad van Henegouwen. De oude stad ligt op een heuvel, met bovenaan **het belfort**, dat op de UNESCO-lijst staat. Elk jaar trekt de Doudou door die straten, met op de Grote Markt het gevecht tussen Sint-Joris en de draak.",
      "Rond de kern liggen deelgemeenten van een ander slag: **Jemappes, Cuesmes en Flénu** aan de kant van de Borinage, Nimy, Ghlin en Obourg in het noorden en landelijke dorpen als Spiennes en Harmignies in het zuiden. Vanuit ons magazijn in Aartselaar rijden we **ruim een uur** tot in Bergen.",
    ],
    bouw: {
      kop: "Herenhuizen op de heuvel, kelders onder de oude stad",
      alineas: [
        "In de binnenstad staan **diepe herenhuizen en burgerhuizen** met hoge plafonds en vaak een gewelfde kelder. Wie zo'n pand opsplitst in appartementen of opnieuw laat pleisteren, brengt veel bouwvocht in een groot volume. Door de hoge plafonds is dat volume groter dan de vloeroppervlakte doet vermoeden. **De technieker rekent het ter plaatse uit.**",
        "Een gewelfde kelder in oude baksteen blijft **ook in de zomer koel**. Een condensdroger werkt daar traag, een **adsorptiedroger** haalt er wel vocht uit. Krijgt de kelder een woonfunctie, als studio of als bar, dan zoeken we eerst uit of het vocht van buitenaf binnenkomt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een herenhuis met hoge plafonds** dat per verdieping gerenoveerd wordt: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "revolution", waarom: "**Voor de gewelfde kelder** onder een pand in de binnenstad. Een adsorptiedroger blijft ook in een koele, vochtige ruimte vocht afvoeren." },
      { key: "ttk350", waarom: "Voor een appartement in een opgesplitst burgerhuis of een woning in Jemappes of Cuesmes: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "In een hoge kamer blijft vochtige lucht onderaan hangen. Deze ventilator verplaatst 4 500 m³ lucht per uur, zodat **pleisterwerk tot tegen het plafond** gelijkmatig droogt." },
    ],
    levering: {
      kop: "Leveren in Bergen: over de E19, tot in de binnenstad",
      alinea:
        "We rijden ruim een uur, over de ring van Brussel en **de E19 richting Parijs**. U kiest bij de reservatie een leverdatum; in Wallonië leveren we op afspraak, dus het uur leggen we samen vast. De straten op de heuvel zijn smal en steil. Geef op voorhand door waar de bestelwagen kan stoppen, dan kan de technieker vlot uitladen en meten.",
    },
    afhalen: {
      kop: "Afhalen: ruim een uur per rit",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Bergen, en u maakt die rit twee keer: bij het afhalen en bij het terugbrengen. Dat loont alleen als u toch richting Antwerpen moet. Voor een herenhuis of een kelder **laat u beter leveren**, want daar telt de opstelling evenveel als het toestel.",
    },
    buren: ["jurbeke", "frameries", "quevy", "saint-ghislain", "le-roeulx"],
    faq: [
      {
        q: "Hoeveel drogers heb ik nodig voor een herenhuis met hoge plafonds?",
        a: "Dat hangt af van het volume, niet van de vloeroppervlakte. Een kamer van vier meter hoog bevat een derde meer lucht dan een kamer van drie meter. Meestal zetten we één grote droger per verdieping en blijven de deuren dicht. De technieker rekent het bij de plaatsing na.",
      },
      {
        q: "Kan een bouwdroger in een gewelfde kelder blijven draaien?",
        a: "Ja, als u het juiste type kiest. Een condensdroger werkt slecht in een kelder die onder 15 °C blijft. Een adsorptiedroger haalt daar wel vocht uit de lucht. We meten ook of er vocht door de muur blijft binnenkomen, want dat lost een droger niet op.",
      },
      {
        q: "Hoe leveren jullie in de smalle straten van de binnenstad?",
        a: "Geef bij de reservatie het adres en de parkeerregeling in uw straat door. De technieker zet de bestelwagen zo dicht mogelijk bij de deur en brengt de toestellen het laatste stuk met een steekwagen binnen. Een toestel op een verdieping zonder lift meldt u best vooraf.",
      },
      {
        q: "Leveren jullie ook in deelgemeenten zoals Obourg of Spiennes?",
        a: "Ja, we leveren in heel Bergen, ook in de landelijke deelgemeenten buiten de stad. Ligt de werf aan een smalle of onverharde weg, beschrijf dan de toegang bij de reservatie. Zo weet de technieker vooraf waar hij kan laden en lossen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jurbeke",
    title: "Bouwdroger huren Jurbeke, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Jurbeke? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Jurbeke",
    kicker: "Henegouwen · net ten noorden van Bergen",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Jurbeke, in het Frans **Jurbise**, ligt net ten noorden van Bergen, langs de E19. Naast Jurbise zelf horen **Erbaut, Erbisœul, Herchies, Masnuy-Saint-Jean en Masnuy-Saint-Pierre** bij de gemeente: dorpen tussen de akkers, met een station op de spoorlijn tussen Brussel en Bergen.",
      "Veel inwoners werken in Bergen of Brussel. Er wordt dan ook volop gebouwd en verbouwd, van nieuwe verkavelingen aan de dorpsrand tot **oude hoeves** die woning worden. Vanuit Aartselaar zijn we er in **ongeveer een uur**.",
    ],
    bouw: {
      kop: "Nieuwbouw in de verkaveling, verbouwing in de hoeve",
      alineas: [
        "In een **nieuwbouwwoning** zit het vocht vooral in de chape en het pleisterwerk. Wilt u vloeren of schilderen voor de verhuisdatum, dan moet dat water eerst weg. De drogers werken met **ramen en buitendeuren dicht**. Bij de start meet de technieker de chape, zodat u weet waar u staat tegenover de vloerder.",
        "Een **hoeve in Herchies of Masnuy** vraagt een andere aanpak. De muren zijn dik en hebben zelden een vochtkering, een stal wordt woonkamer en soms komt er een nieuwe vloer op volle grond. **Het vocht in die muren is ouder dan de werken.** De meting bij de plaatsing toont of een droger volstaat of dat de muur eerst een ingreep nodig heeft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning met verse chape**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³, met een afvoerslang naar een putje of de douche." },
      { key: "radiaal2250", waarom: "Blaast 2 250 m³ lucht per uur laag over **een nieuwe chape**, zodat de vloer gelijkmatiger droogt en niet alleen de bovenlaag." },
      { key: "ttk650", waarom: "Voor de verbouwde stal of schuur van een hoeve: een groot, open volume vraagt een droger van 110 liter per dag." },
      { key: "teddh30", waarom: "Voor een winterwerf in een hoeve zonder verwarming. Onder 15 °C verliest een condensdroger rendement; deze kachel van 30 kW op krachtstroom (400 V) warmt de ruimte op." },
    ],
    levering: {
      kop: "Leveren in Jurbeke: vlak bij de snelweg",
      alinea:
        "De rit duurt ongeveer een uur, bijna helemaal **over de E19**. U kiest bij de reservatie een leverdatum en we spreken het uur met u af, zoals overal in Wallonië. Heeft uw kavel in een nieuwe verkaveling nog geen huisnummer, geef dan **een beschrijving of een locatiepin** mee.",
    },
    afhalen: {
      kop: "Afhalen: een uur, bijna alles snelweg",
      alinea:
        "Omdat Jurbeke vlak bij de E19 ligt, is de rit naar Aartselaar eenvoudig: ongeveer een uur, bijna alles over de snelweg. Plaatst u zelf één droger in een nieuwbouwwoning, dan kan afhalen. Voor een hoeve of een volledige woning **laat u beter leveren en plaatsen**.",
    },
    buren: ["bergen", "lens", "zinnik", "brugelette"],
    faq: [
      {
        q: "Wanneer mag de vloerder beginnen na een nieuwe chape?",
        a: "Dat hangt af van het restvocht dat de vloerder of de leverancier van de vloerbekleding toelaat, niet van een vast aantal weken. Wij meten de chape bij de plaatsing. Zo hebt u een cijfer om met de vloerder te bespreken.",
      },
      {
        q: "Mogen de ramen open terwijl de bouwdroger draait?",
        a: "Liever niet. Een condensdroger haalt het vocht uit de lucht in de kamer. Staan de ramen open, dan droogt hij vooral buitenlucht. Kort verluchten tussendoor mag, maar houd ramen en buitendeuren verder dicht zolang het toestel werkt.",
      },
      {
        q: "We bouwen een oude stal om tot woning. Waar beginnen we?",
        a: "Met een vochtmeting. In een oude stal komt vaak vocht uit de grond en de muurvoet, bovenop het bouwvocht van nieuwe pleister en vloer. De technieker zegt bij de plaatsing welk deel een droger aankan en welk deel een andere aanpak vraagt.",
      },
      {
        q: "Kunnen jullie op een werf zonder huisnummer leveren?",
        a: "Ja. Geef bij de reservatie de straat, het kavelnummer of een locatiepin door, en het telefoonnummer van iemand op de werf. Dan hoeft de technieker niet te zoeken en kan hij meteen plaatsen en meten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "quevy",
    title: "Bouwdroger huren Quévy, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Quévy? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Quévy",
    kicker: "Henegouwen · landelijk, tegen de Franse grens",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Quévy ligt **ten zuiden van Bergen, tegen de Franse grens**. De gemeente telt tien dorpen, waaronder **Givry, Blaregnies, Genly, Havay, Quévy-le-Grand en Quévy-le-Petit**. Daartussen liggen akkers en weiden, en de snelweg naar Parijs loopt erdoorheen.",
      "Een centrale kern is er niet. De meeste mensen wonen in **een hoeve, een oud dorpshuis in natuursteen of baksteen** of een recentere woning aan de dorpsrand. Vanuit Aartselaar rijden we **ruim een uur** tot in Quévy.",
    ],
    bouw: {
      kop: "Hoeves en dorpshuizen op het Henegouwse platteland",
      alineas: [
        "**Een hoeve in Quévy** heeft dikke muren, vaak zonder vochtkering, en een woongedeelte dat in de loop der jaren is uitgebreid in de stal of de schuur. Bij een renovatie komen oud en nieuw samen: een nieuwe vloer die nat is van de chape, naast een oude muur die vocht uit de grond opneemt. **De technieker meet beide** en zegt wat een droger kan oplossen.",
        "Op het platteland wordt vaak **in de winter verbouwd, in een huis zonder verwarming**. Dan is het te koud voor een condensdroger. Zet u er een kachel bij, dan stijgt de temperatuur en droogt de ruimte wel. Voor een grote, open schuur kiezen we een droger met meer capaciteit.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve of schuur met een groot open volume**: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "**Voor een winterwerf in een onverwarmd dorpshuis**: 30 kW op krachtstroom (400 V). Zonder warmte zakt het rendement van een condensdroger." },
      { key: "ttk350", waarom: "Voor een woning van gemiddelde grootte of een nieuwbouw aan de dorpsrand: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Langs een dikke muur van natuur- en baksteen ververst hij de lucht aan het oppervlak, zodat die muur gelijkmatiger droogt." },
    ],
    levering: {
      kop: "Leveren in Quévy: voorbij Bergen, tot op het erf",
      alinea:
        "We rijden ruim een uur, **over de E19 tot voorbij Bergen**. U kiest bij de reservatie een leverdatum; omdat we in Wallonië op afspraak leveren, bellen we om het uur vast te leggen. Ligt de hoeve aan een smalle landweg of achter een poort, **beschrijf dan de toegang**. Zo weet de technieker of hij tot op het erf kan rijden.",
    },
    afhalen: {
      kop: "Afhalen: twee keer ruim een uur heen en terug",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Quévy. Afhalen en terugbrengen kost u dus twee keer een rit heen en terug, en dat loont zelden. Voor een hoeve of een verbouwing **leveren we**, en de technieker bepaalt ter plaatse hoeveel toestellen er nodig zijn.",
    },
    buren: ["bergen", "frameries", "estinnes", "honnelles"],
    faq: [
      {
        q: "Werkt een bouwdroger in een onverwarmde hoeve in de winter?",
        a: "Minder goed. Onder 15 °C verliest een condensdroger een groot deel van zijn rendement. Met een elektrische kachel erbij komt de ruimte op temperatuur, en dan haalt de droger weer voldoende vocht uit de lucht.",
      },
      {
        q: "Heeft een hoeve op het platteland genoeg stroom voor meerdere drogers?",
        a: "Meestal wel, maar dat hangt af van de installatie. Een droger vraagt 0,75 tot 1,4 kW, een bouwkachel van 20 of 30 kW heeft krachtstroom van 400 V nodig. Verdeel de drogers over verschillende kringen en meld bij de reservatie of u op een werfkast werkt.",
      },
      {
        q: "Kunnen jullie tot op het erf rijden?",
        a: "Meestal wel, met een bestelwagen. Ligt de hoeve aan een onverharde weg of achter een lage poort, meld dat dan bij de reservatie. De technieker brengt de toestellen dan het laatste stuk met een steekwagen naar hun plaats.",
      },
      {
        q: "Hoe lang moet een oude muur drogen na een renovatie?",
        a: "Een vaste termijn is er niet. Een dikke muur van natuur- en baksteen geeft zijn vocht traag en ongelijk af, dus meet tussendoor in plaats van te schatten. Trekt de muur vocht op uit de grond, dan droogt hij niet volledig zonder een ingreep aan de muurvoet.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "frameries",
    title: "Bouwdroger huren Frameries, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Frameries? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Frameries",
    kicker: "Henegouwen · de Borinage, ten zuidwesten van Bergen",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Frameries ligt ten zuidwesten van Bergen, **in de Borinage**, het vroegere steenkoolbekken. Bij de gemeente horen ook **La Bouverie, Eugies, Noirchain en Sars-la-Bruyère**. Het mijnverleden is overal te zien: terrils, oude mijnsites en lange rijen woningen die voor de mijnwerkers zijn gebouwd.",
      "Op de oude mijnsite van Crachet-Picquery staat vandaag het wetenschapscentrum Sparkoh!. De arbeiderswijken eromheen zijn **dicht bebouwd en klein van maat**, en worden huis per huis gerenoveerd. Vanuit Aartselaar zijn we er in **ruim een uur**.",
    ],
    bouw: {
      kop: "Arbeiderswoningen in de Borinage",
      alineas: [
        "**Een arbeiderswoning uit de mijntijd** is smal en heeft een kleine plattegrond, vaak met een achterbouw die later is aangebouwd. Bakstenen muren zonder vochtkering waren toen de regel. Bij een renovatie met nieuwe pleister en een nieuwe vloer komt het bouwvocht dus bovenop **vocht dat al jaren in de muur zit**.",
        "Bij de plaatsing meet de technieker hoe nat **muur en vloer** zijn en waar het vocht vandaan komt. In een kleine woning volstaat vaak één compacte droger per verdieping, met de deuren dicht. In de achterbouw, waar de lucht stilstaat, helpt een ventilator.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Op maat van een kleine arbeiderswoning**: 50 liter per dag voor ruimtes tot ongeveer 250 m³, compact en met een verbruik van 0,75 kW." },
      { key: "ttk350", waarom: "Voor een volledige renovatie van gelijkvloers en verdieping tegelijk: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "Voor **de achterbouw**, waar de lucht stilstaat: hij brengt de droge lucht van de droger tot tegen de natte muur." },
      { key: "revolution", waarom: "Voor een koele kelder: een adsorptiedroger blijft daar vocht afvoeren waar een condensdroger traag wordt." },
    ],
    levering: {
      kop: "Leveren in Frameries: langs Bergen, tot in de woonwijk",
      alinea:
        "We rijden ruim een uur, **over de E19 en langs Bergen**. U kiest bij de reservatie een leverdatum, en het uur spreken we met u af. In een straat met aaneengesloten woningen helpt het als u **een plaats voor de deur vrijhoudt**. De technieker brengt de toestellen binnen, legt de afvoer en meet voor hij vertrekt.",
    },
    afhalen: {
      kop: "Afhalen kan, voor één klein toestel",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Frameries. Voor één compacte droger die u zelf in een kamer zet, kan afhalen. Vervoer het toestel **rechtop**, zodat er geen water uit het reservoir loopt. Voor een volledige woning laat u ons leveren.",
    },
    buren: ["bergen", "quaregnon", "colfontaine", "quevy"],
    faq: [
      {
        q: "Past een bouwdroger in een kleine arbeiderswoning?",
        a: "Ja. De compacte droger neemt weinig plaats in en gaat door een smalle deur. Voor een steile trap zijn twee personen handig. In een kleine woning zet de technieker meestal één toestel per verdieping, zodat er nog ruimte overblijft om te werken.",
      },
      {
        q: "Komt het vocht in mijn muur van de werken of van de grond?",
        a: "Dat is de eerste vraag die de technieker beantwoordt. Bouwvocht zit verspreid in nieuwe pleister en vloer en neemt af. Opstijgend vocht zit vooral onderaan de muur en blijft. De meting bij de plaatsing toont welke van de twee de bovenhand heeft.",
      },
      {
        q: "Hoeveel stroom verbruikt een droger in een kleine woning?",
        a: "De compacte condensdroger heeft een vermogen van 0,75 kW. Wat u uiteindelijk verbruikt, hangt af van hoe lang hij draait en hoe vochtig de ruimte is. Hij werkt op een stopcontact van 230 V, zonder aparte aansluiting.",
      },
      {
        q: "Wat doe ik met het condenswater?",
        a: "De droger vangt het op in een reservoir dat u leegmaakt. U kunt er ook een condenspomp bij huren die het water naar een afvoer stuurt. Komt u niet elke dag langs in de woning, dan is die pomp aan te raden, want met een vol reservoir stopt de droger.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "quaregnon",
    title: "Bouwdroger huren Quaregnon, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Quaregnon? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Quaregnon",
    kicker: "Henegouwen · de Borinage, aan de Haine",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Quaregnon ligt met Wasmuël in het hart van **de Borinage**, tussen Bergen en Saint-Ghislain. De gemeente groeide met de steenkoolmijnen. In de Belgische geschiedenis is ze bekend van **het Charter van Quaregnon** uit 1894, het programma van de Belgische Werkliedenpartij.",
      "Quaregnon is **dicht bebouwd**: straat na straat met rijwoningen, kleine handelspanden en hier en daar een burgerhuis. Veel van die huizen zijn oud en worden nu gerenoveerd. Vanuit Aartselaar rijden we er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Rijwoningen in de vallei van de Haine",
      alineas: [
        "Het noorden van Quaregnon loopt af naar **de vallei van de Haine**. Heeft een oud huis daar een vochtige kelder of gelijkvloers, dan is de vraag waar dat vocht vandaan komt. **De technieker meet of het na de werken afneemt** of van buitenaf blijft binnenkomen.",
        "Wordt een **rijwoning volledig gestript**, met nieuwe leidingen, pleister en chape, dan komt er in één keer veel water vrij. We werken dan **per droogzone**: een droger per verdieping met de deuren dicht, en een ventilator over de nieuwe vloer. Zo kan de volgende ploeg sneller verder.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning die volledig gerenoveerd wordt**: 70 liter per dag, tot ongeveer 400 m³, met een afvoerslang naar een putje." },
      { key: "radiaal2250", waarom: "Voor **een nieuwe chape** in de lange, smalle plattegrond van een rijwoning: hij blaast gericht en laag over de vloer." },
      { key: "revolution", waarom: "Voor een koude kelder, waar een condensdroger traag wordt: de adsorptiedroger blijft er vocht uit de lucht halen." },
      { key: "ttk170", waarom: "Voor een kamer, een badkamer of de bovenverdieping van een smal huis: 50 liter per dag, compact, tot ongeveer 250 m³." },
    ],
    levering: {
      kop: "Leveren in Quaregnon: ook in een drukke straat",
      alinea:
        "We rijden ruim een uur, **over de E19 tot bij Bergen**. U kiest bij de reservatie een leverdatum, en omdat we in Wallonië op afspraak leveren, leggen we het uur samen vast. In een drukke straat met rijwoningen staat de bestelwagen kort voor de deur, dus **houd een plaats vrij** als dat kan. De technieker plaatst de toestellen, legt de afvoer en meet het vocht in muur en vloer.",
    },
    afhalen: {
      kop: "Afhalen: twee ritten heen en terug",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Quaregnon. Wie afhaalt, rijdt die afstand vier keer: heen en terug om het toestel te halen, en nog eens om het terug te brengen. Voor één kleine droger kan dat, maar **voor een volledige rijwoning leveren we**, met de meting die bepaalt hoeveel toestellen er nodig zijn.",
    },
    buren: ["bergen", "saint-ghislain", "frameries", "colfontaine"],
    faq: [
      {
        q: "Mijn rijwoning wordt volledig gestript. Hoeveel drogers heb ik nodig?",
        a: "Meestal één per verdieping, met de deuren dicht, en een ventilator waar een nieuwe chape ligt. In een kleine woning volstaat soms één grotere droger op het gelijkvloers. De technieker berekent het volume bij de plaatsing en stemt het aantal toestellen daarop af.",
      },
      {
        q: "Waarom blijft mijn kelder vochtig na de werken?",
        a: "Omdat dat vocht misschien niet van de werken komt. Een oude muur zonder vochtkering kan water uit de grond opnemen. Een droger houdt de lucht droog, maar houdt dat water niet tegen. Een meting toont of het vocht afneemt of blijft.",
      },
      {
        q: "Mag de droger blijven draaien als er niemand thuis is?",
        a: "Ja, daar is hij voor gemaakt. Is het reservoir vol, dan schakelt hij zichzelf uit. Wilt u dat hij dag en nacht doorwerkt zonder dat iemand langskomt, huur dan een condenspomp die het water naar een afvoer brengt.",
      },
      {
        q: "Kan ik de huurperiode verlengen als de chape trager droogt?",
        a: "Ja. Meld het voor het einde van de huurperiode, dan blijven de toestellen staan en loopt de huur door. Laat de chape eerst opnieuw meten, dan weet u of een extra week nodig is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "saint-ghislain",
    title: "Bouwdroger huren Saint-Ghislain, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Saint-Ghislain? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Saint-Ghislain",
    kicker: "Henegouwen · de Haine-vallei en het kanaal",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Saint-Ghislain ligt **in de vallei van de Haine**, ten westen van Bergen. Door de gemeente lopen de rivier en het kanaal Nimy-Blaton-Péronnes, en het station ligt op de spoorlijn naar Doornik. Bij de gemeente horen onder meer **Baudour, Hautrage, Tertre, Sirault, Villerot en Neufmaison**.",
      "Het zuiden hoort bij de Borinage, met woonwijken uit de mijntijd. Het noorden, rond Baudour en Sirault, is groener en bosrijker. Daartussen ligt de vlakke vallei, met industrie langs het kanaal. Vanuit Aartselaar duurt de rit **ruim een uur**.",
    ],
    bouw: {
      kop: "Een vlakke vallei en natte kelders",
      alineas: [
        "Een woning in de vallei heeft soms **een vochtige kelder of een koude, natte vloer**. Na een renovatie wilt u weten welk vocht van de werken komt en welk vocht van buitenaf blijft binnenkomen. **De technieker meet dat bij de plaatsing**, zodat u weet of drogen volstaat.",
        "Na **wateroverlast** of een ondergelopen kelder gaat het om ander werk. Eerst moet het staande water weg, daarna drogen we. Onder **een zwevende vloer of achter een voorzetwand** blaast een adsorptiedroger via slangen droge lucht in de holte. Zo hoeft niet alles uitgebroken te worden.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Na water in een kelder of onder een vloer**: de adsorptiedroger blaast via slangen in de holte en blijft ook in een koude ruimte werken." },
      { key: "ttk350", waarom: "**Voor een woning in renovatie** in Saint-Ghislain of Tertre: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Over een natte vloer na wateroverlast of over een nieuwe chape: deze radiaalventilator blaast laag en gericht langs het oppervlak." },
      { key: "ttk650", waarom: "Voor een grote woning in het groen rond Baudour of een open ruimte met veel volume: 110 liter per dag, tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Saint-Ghislain: voorbij Bergen, richting Doornik",
      alinea:
        "De rit duurt ruim een uur, **over de E19 tot voorbij Bergen** richting Doornik. U kiest bij de reservatie een leverdatum; het uur spreken we af, want in Wallonië leveren we op afspraak. Na wateroverlast vermeldt u best **hoe groot de natte zone is**, dan neemt de technieker de juiste toestellen en slangen mee.",
    },
    afhalen: {
      kop: "Afhalen: ruim een uur rijden per richting",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Saint-Ghislain. Na wateroverlast raden we afhalen af: er moet gemeten worden, en de opstelling hangt af van **waar het water zit**. Voor één kleine droger in een gewone kamer kan het wel.",
    },
    buren: ["bergen", "quaregnon", "boussu", "hensies", "beloeil"],
    faq: [
      {
        q: "Onze kelder liep onder. Kan een droger dat oplossen?",
        a: "Een droger haalt het vocht weg dat na het wegpompen in muur en vloer achterblijft. Water dat blijft binnenkomen, houdt hij niet tegen. De technieker meet bij de plaatsing hoe nat de muren zijn en zegt of de kelder kan drogen of eerst een ingreep nodig heeft.",
      },
      {
        q: "Moet onze zwevende vloer eruit na wateroverlast?",
        a: "Niet altijd. Met een adsorptiedroger en slangen blazen we droge lucht in de holte onder de vloer. Of dat volstaat, hangt af van hoe lang het water er stond en van het materiaal. Na de meting weet u of de vloer kan blijven liggen.",
      },
      {
        q: "Hoe weet ik wanneer de muren droog zijn?",
        a: "Door te meten, niet door te voelen. Een muur die aan het oppervlak droog aanvoelt, kan dieper nog nat zijn. Wij meten bij de start, zodat u een vertrekpunt hebt. Uw schilder of verzekeraar bepaalt welke waarde nodig is voor de afwerking.",
      },
      {
        q: "Zijn de toestellen luid als we in het huis blijven wonen?",
        a: "U hoort ze, vooral de ventilatoren. In een slaapkamer zetten we 's nachts liever geen toestel. Samen met u zoeken we een opstelling die het drogen niet vertraagt en het wonen in het huis mogelijk houdt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lens",
    title: "Bouwdroger huren Lens, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lens? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lens",
    kicker: "Henegouwen · landelijk, tussen Aat en Bergen",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Lens ligt **tussen Aat en Bergen**, in een open, glooiend landbouwgebied. De gemeente bestaat uit **Lens, Bauffe, Cambron-Saint-Vincent, Lombise en Montignies-lez-Lens**, vijf kleine dorpen met hoeves, dorpshuizen langs de hoofdweg en hier en daar een nieuwe woning.",
      "Wie hier verbouwt, werkt vaak aan een hoeve of een dorpshuis van een eeuw of ouder. Vanuit ons magazijn in Aartselaar rijden we **ongeveer een uur** tot in Lens.",
    ],
    bouw: {
      kop: "Hoeves en dorpshuizen in een landbouwstreek",
      alineas: [
        "**Een hoeve in Lens** heeft vaak een woonhuis met dikke bakstenen muren en bijgebouwen die nu woning of praktijkruimte worden. Bij zo'n verbouwing komt er **een nieuwe vloer op volle grond** en nieuwe pleister op oude muren. U hebt dan te maken met twee soorten vocht: het water van de werken en het vocht dat al in de muur zat.",
        "Een **dorpshuis langs de straat** is kleiner en eenvoudiger te drogen. Een droger per verdieping volstaat er vaak. Verbouwt u in de winter, in een huis zonder verwarming, dan **zetten we een kachel bij de droger**. In een koude ruimte haalt een condensdroger maar een deel van wat hij kan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde schuur of stal**: veel volume onder een hoog dak vraagt 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "**Voor een dorpshuis in renovatie**: 70 liter per dag, tot ongeveer 400 m³, met de afvoer naar een putje." },
      { key: "teddh30", waarom: "Voor een verbouwing in de winter, in een hoeve zonder werkende verwarming: deze kachel van 30 kW op 400 V brengt de ruimte op een temperatuur waarbij een droger goed werkt." },
      { key: "radiaal2250", waarom: "Over **een nieuwe vloer op volle grond** in een verbouwd bijgebouw: hij blaast gericht langs de chape." },
    ],
    levering: {
      kop: "Leveren in Lens: via de E19 en Jurbeke",
      alinea:
        "We rijden ongeveer een uur, **via de E19 en Jurbeke**. U kiest bij de reservatie een leverdatum, en het uur leggen we telefonisch vast. Een hoeve aan een smalle landweg vormt geen probleem, maar **beschrijf vooraf de toegang**, zodat de technieker weet waar hij kan laden en lossen.",
    },
    afhalen: {
      kop: "Afhalen: een uur, grotendeels snelweg",
      alinea:
        "Aartselaar ligt op ongeveer een uur rijden van Lens, het grootste deel over de snelweg. Afhalen kan dus voor één toestel dat u zelf plaatst. Voor een hoeve met dikke muren **laat u ons leveren en meten**.",
    },
    buren: ["jurbeke", "brugelette", "zinnik"],
    faq: [
      {
        q: "Gaat deze pagina over Lens in Henegouwen of over Lens in Frankrijk?",
        a: "Over de Belgische gemeente Lens tussen Aat en Bergen, met Bauffe, Cambron-Saint-Vincent, Lombise en Montignies-lez-Lens. Hebt u een werf in Frankrijk, neem dan contact met ons op voor u reserveert. Vragen in het Frans? Mail of bel ons gerust.",
      },
      {
        q: "We maken van een stal een woning. Hoe lang moet de nieuwe vloer drogen?",
        a: "Dat hangt af van de dikte van de chape, het seizoen en de ventilatie. Met drogers en een ventilator gaat het merkelijk sneller dan zonder. De technieker meet de vloer bij de start, zodat u met de vloerder kunt afspreken wanneer hij kan beginnen.",
      },
      {
        q: "Heeft het zin om in een koude hoeve een droger te zetten?",
        a: "Alleen met warmte erbij. Een condensdroger heeft een ruimte boven 15 °C nodig om goed te werken. In een onverwarmde hoeve zetten we er in de winter een elektrische kachel naast, en dan haalt de droger het vocht wel uit de lucht.",
      },
      {
        q: "Kan ik één droger huren voor een enkele kamer in een dorpshuis?",
        a: "Ja. Voor een kamer of een badkamer volstaat een compacte droger. U kunt hem laten leveren of zelf afhalen in Aartselaar. Twijfelt u over de grootte, vul dan de calculator op de site in of geef de afmetingen door bij de reservatie.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "boussu",
    title: "Bouwdroger huren Boussu, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Boussu? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Boussu",
    kicker: "Henegouwen · Borinage, Grand-Hornu en de Haine",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Boussu ligt in **de westelijke Borinage**, tussen Bergen en de Franse grens. Naast Boussu zelf hoort ook Hornu bij de gemeente. Daar staat **de Grand-Hornu**, een mijncomplex uit de negentiende eeuw dat op de werelderfgoedlijst van UNESCO staat.",
      "Rond de mijnen bouwde men **lange rijen arbeiderswoningen**, en die straten bepalen nog altijd het beeld van de gemeente. Naar het noorden toe daalt het terrein naar de vallei van de Haine. Vanuit ons magazijn in Aartselaar zijn we in ruim een uur bij u.",
    ],
    bouw: {
      kop: "Mijnwerkershuizen in rijen en kelders in de Haine-vallei",
      alineas: [
        "Een mijnwerkershuis uit de negentiende eeuw heeft volle bakstenen muren, zonder spouw en vaak zonder vochtkering. Nieuw pleisterwerk en een nieuwe chape brengen veel water in zo'n huis, en de muren geven dat traag af. **Bij de plaatsing meet de technieker het vocht in muur en vloer**, zodat u weet of het om bouwvocht of om opstijgend vocht gaat.",
        "**Lager in de gemeente, richting de Haine**, zijn kelders en gelijkvloersen vaak koel en vochtig. Na water in de kelder droogt zo'n ruimte niet vanzelf op. Daar plaatsen we een droger die ook bij lage temperatuur werkt, met een ventilator over de vloer.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een mijnwerkershuis dat volledig gerenoveerd wordt**: 70 liter per dag voor ruimtes tot 400 m³, genoeg voor een gelijkvloers met nieuw pleisterwerk." },
      { key: "revolution", waarom: "**Voor een koude, natte kelder richting de Haine**: deze adsorptiedroger blijft werken bij lage temperatuur en droogt via slangen op de plek waar het vocht zit." },
      { key: "radiaal2250", waarom: "Een rijwoning is lang en smal. Deze radiaalventilator van 2 250 m³/u blaast gericht over de natte vloer, tot achteraan in het huis." },
      { key: "ttk170", waarom: "Voor één kamer of een badkamer op de verdieping: compact, 50 liter per dag en een verbruik van 0,75 kW." },
    ],
    levering: {
      kop: "Leveren in Boussu: via de E19 voorbij Bergen",
      alinea:
        "We rijden via Brussel en **de E19 richting Bergen**, en zijn in ruim een uur bij u. U kiest een leverdatum bij de reservatie. Het precieze uur spreken we met u af, want in Wallonië leveren we **op afspraak**. In een straat met aaneengesloten rijwoningen helpt het als er een plek vrij is voor de deur.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim twee uur heen en terug",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ruim een uur rijden** van Boussu. Moet u toch richting Antwerpen, dan kunt u één klein toestel zelf meenemen. Voor een volledig huis of een natte kelder kiest u beter voor levering: de technieker bepaalt dan ter plaatse hoeveel toestellen er nodig zijn.",
    },
    buren: ["saint-ghislain", "quaregnon", "colfontaine", "dour", "hensies"],
    faq: [
      {
        q: "Werken jullie ook in Hornu, bij de Grand-Hornu?",
        a: "Ja. Hornu is een deelgemeente van Boussu en valt binnen ons leveringsgebied. Rond de oude mijnsite staan veel rijwoningen met bakstenen muren zonder vochtkering, en daar letten we bij de plaatsing extra op.",
      },
      {
        q: "Droogt een oud mijnwerkershuis even snel als een nieuwbouwwoning?",
        a: "Meestal niet. Een volle bakstenen muur van meer dan honderd jaar oud neemt bij een renovatie veel water op en geeft het langzaam af. Een vochtmeting bij de start en bij het ophalen toont u of de schilder of de vloerlegger aan de slag kan.",
      },
      {
        q: "Is een bouwdroger zinvol in een kelder die altijd vochtig is?",
        a: "Dat hangt af van de oorzaak. Bouwvocht en water na een lek droogt een bouwdroger uit. Komt het vocht voortdurend uit de grond, dan houdt een droger de kelder alleen droog zolang hij draait. Dat zegt de technieker u na de meting.",
      },
      {
        q: "Kan ik mijn vragen ook in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. We bekijken samen welke toestellen bij uw woning passen en spreken een leverdatum en een uur voor de plaatsing af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "colfontaine",
    title: "Bouwdroger huren Colfontaine, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Colfontaine? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Colfontaine",
    kicker: "Henegouwen · Pâturages, Wasmes en Warquignies",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Colfontaine ontstond uit de fusie van **Pâturages, Wasmes en Warquignies** en ligt in het hart van de Borinage, ten westen van Bergen. De gemeente is dichtbebouwd en heuvelachtig, met het bos van Colfontaine aan de zuidkant.",
      "De steenkoolmijnen hebben het straatbeeld gevormd: **rijen arbeiderswoningen**, kerken en scholen uit dezelfde periode, en hier en daar een terril. In Wasmes woonde Vincent van Gogh een tijd als evangelist tussen de mijnwerkers. Vanuit Aartselaar rijden we er ruim een uur over.",
    ],
    bouw: {
      kop: "Smalle huizen op een helling, met een kelder half in de grond",
      alineas: [
        "Veel woningen in Pâturages en Wasmes staan **tegen een helling**, met de achtergevel of de kelder deels in de grond. Die kant krijgt vocht van buitenaf en droogt na een verbouwing trager dan de voorgevel. We plaatsen de droger daarom aan de natte kant, met een ventilator tegen de muur.",
        "Wordt een arbeiderswoning **volledig gestript en opnieuw bepleisterd**, dan zit er in korte tijd veel water in een klein volume. In een smal huis werkt een compacte droger per verdieping, met de deuren dicht, beter dan één groot toestel in de woonkamer. De technieker past de opstelling aan de indeling van uw woning aan.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor de verdiepingen van een smalle arbeiderswoning**: 50 liter per dag bij een verbruik van 0,75 kW, en compact genoeg voor een smalle deur en een steile trap." },
      { key: "ttk350", waarom: "Voor het gelijkvloers na een volledige renovatie: 70 liter per dag voor ruimtes tot 400 m³, met de afvoerslang naar een putje." },
      { key: "ttv4500", waarom: "**Voor de muur aan de kant van de helling**, die het langst nat blijft: de ventilator van 4 500 m³/u houdt de lucht langs het oppervlak in beweging." },
      { key: "teddh20", waarom: "Voor een kelder die half in de grond zit en in de winter koud blijft. Deze bouwkachel van 20 kW vraagt een aansluiting op 400 V (krachtstroom)." },
    ],
    levering: {
      kop: "Leveren in Colfontaine: tot op de heuvels ten westen van Bergen",
      alinea:
        "Via de E19 en de afrit bij Bergen rijden we de Borinage in, een rit van ruim een uur. U kiest bij de reservatie een leverdatum, en het uur van de levering spreken we met u af. **Ligt uw woning in een smalle of steile straat?** Vermeld het, dan weet de technieker waar hij kan uitladen.",
    },
    afhalen: {
      kop: "Zelf afhalen: een lange rit voor één toestel",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden** van Colfontaine. Afhalen en terugbrengen betekent dus twee keer een rit heen en terug. Een droger moet bovendien rechtop vervoerd worden. Hebt u meer dan één toestel nodig, laat ons dan leveren.",
    },
    buren: ["boussu", "quaregnon", "frameries", "dour"],
    faq: [
      {
        q: "Leveren jullie in Pâturages, Wasmes en Warquignies?",
        a: "Ja, alle drie de deelgemeenten van Colfontaine vallen binnen ons leveringsgebied. Vermeld bij de reservatie of uw straat steil of smal is, zodat de technieker weet waar hij kan stoppen om uit te laden.",
      },
      {
        q: "Waarom blijft de achtermuur langer nat dan de rest van het huis?",
        a: "Bij een huis tegen een helling staat de achtermuur of de kelderwand deels tegen de grond. Daar komt vocht van buitenaf bij, bovenop het bouwvocht van de renovatie. We zetten er een ventilator bij en meten die muur apart, zodat u ziet hoe hij opdroogt.",
      },
      {
        q: "Is één grote droger beter dan twee kleine in een smalle woning?",
        a: "In een smalle woning met meerdere verdiepingen meestal niet. Droge lucht stijgt niet vanzelf de trap op. Een compacte droger per verdieping, met de deuren dicht, werkt daarom beter. Bij een open gelijkvloers volstaat soms één groter toestel.",
      },
      {
        q: "Heb ik in een koude kelder ook een kachel nodig?",
        a: "Ja, als de kelder in de winter onder ongeveer 15 °C blijft. Een condensdroger heeft een temperatuur boven 15 °C nodig om goed te werken, en koude muren geven hun vocht traag af. Een bouwkachel brengt de ruimte op temperatuur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dour",
    title: "Bouwdroger huren Dour, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dour? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dour",
    kicker: "Henegouwen · mijnstreek tegen de Franse grens",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Dour ligt in **het zuidwesten van de Borinage**, tegen de Franse grens. Ook Élouges, Wihéries en Blaugies horen bij de gemeente. Het noorden is oude mijnstreek met dichte bebouwing, het zuiden is landelijker.",
      "Rond de kern en in Élouges ziet u **rijen arbeiderswoningen en terrils**. In Blaugies en Wihéries staan eerder hoeves en vrijstaande huizen. Vanuit Aartselaar zijn we in ruim een uur in Dour, en we plaatsen er drogers in kleine rijhuizen en in grote boerderijen.",
    ],
    bouw: {
      kop: "Van een rijhuis in Élouges tot een hoeve in Blaugies",
      alineas: [
        "In **de oude mijnwijken** zijn de huizen smal en hebben ze dikke bakstenen muren zonder spouw. Nieuw pleisterwerk en een nieuwe chape maken ze tijdelijk erg nat. Omdat de zijmuren tegen de buren staan, kan het vocht alleen langs de voor- en achtergevel weg. Een droger per ruimte werkt daar het snelst.",
        "**Een hoeve of een verbouwde stal** heeft grote, hoge ruimtes en vaak muren van gemengd metselwerk. Daar telt het volume in kubieke meter, en dan is één groot toestel met een ventilator efficiënter dan drie kleine. Geef bij de reservatie de afmetingen van de ruimte door, dan stellen we het pakket daarop samen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve of een verbouwde schuur** met een groot, open volume: 110 liter per dag voor ruimtes tot 600 m³." },
      { key: "ttk350", waarom: "Voor een gerenoveerd rijhuis in de oude mijnwijken: 70 liter per dag, voldoende voor een gelijkvloers met een verse chape." },
      { key: "radiaal2250", waarom: "**Voor een nieuwe chape in een lange ruimte**: de radiaalventilator blaast laag over de vloer, zodat ook de hoeken gelijkmatig drogen." },
      { key: "teddh30", waarom: "Voor een onverwarmde schuur of stal in de winter: 30 kW op 400 V brengt een groot volume op temperatuur, zodat de droger weer vocht uit de lucht haalt." },
    ],
    levering: {
      kop: "Leveren in Dour, vlak bij de Franse grens",
      alinea:
        "Dour ligt voorbij Bergen en Boussu, op ruim een uur rijden van ons magazijn. U kiest een leverdatum bij de reservatie, en het uur spreken we vooraf met u af. **Heeft uw hoeve een oprit of een binnenkoer?** Laat ons weten waar de bestelwagen kan keren.",
    },
    afhalen: {
      kop: "Afhalen vanuit Dour: reken op een halve dag",
      alinea:
        "Het afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. Met de rit heen en terug en het laden erbij bent u een halve dag kwijt, en dat twee keer: bij het afhalen en bij het terugbrengen. Voor een hoeve of een volledig huis is levering daarom de betere keuze.",
    },
    buren: ["boussu", "colfontaine", "quievrain", "honnelles"],
    faq: [
      {
        q: "Hoe droog ik een grote stal die tot woning verbouwd wordt?",
        a: "Met een droger die op het volume berekend is, een ventilator over de vloer en in de winter een bouwkachel. Een hoge, open ruimte koelt snel af, en dan droogt een condensdroger traag. De calculator rekent in kubieke meter; de technieker stelt ter plaatse bij.",
      },
      {
        q: "Rijden jullie tot in Blaugies en Wihéries, vlak bij de grens?",
        a: "Ja. Blaugies, Wihéries en Élouges zijn deelgemeenten van Dour en vallen binnen ons leveringsgebied. Ligt uw woning aan een landweg, geef dan bij de reservatie een korte routebeschrijving mee.",
      },
      {
        q: "Waarom droogt een rijhuis tussen twee buren zo traag?",
        a: "Omdat het vocht alleen via de voor- en achtergevel en de binnenlucht weg kan. De zijmuren staan tegen de buren en geven niets af naar buiten. Een droger in elke natte ruimte, met de deuren dicht, haalt het water uit de lucht voor het naar de andere kamers trekt.",
      },
      {
        q: "Wanneer haalt de technieker de toestellen weer op?",
        a: "Op een datum die we bij de reservatie samen vastleggen. Bij het ophalen meet de technieker opnieuw, zodat u weet hoe ver het drogen staat. Is de vloer of muur nog niet droog genoeg, dan kunt u de huur verlengen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hensies",
    title: "Bouwdroger huren Hensies, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hensies? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hensies",
    kicker: "Henegouwen · de Haine-vallei aan de Franse grens",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Hensies ligt **in de vallei van de Haine**, vlak bij de Franse grens. Naast Hensies zelf horen Thulin, Hainin en Montrœul-sur-Haine bij de gemeente.",
      "Het landschap is **laag en vlak**, met weiden, grachten en natte stukken langs de rivier. In de dorpen staan oude arbeiderswoningen uit de mijntijd naast vrijstaande huizen op ruimere percelen. Hensies ligt op ruim een uur rijden van ons magazijn in Aartselaar.",
    ],
    bouw: {
      kop: "Lage grond, hoog grondwater en oude vloeren",
      alineas: [
        "Op **de natte gronden langs de Haine** zit het grondwater dicht onder het maaiveld. Een oude woning zonder vochtkering, of met een vloer rechtstreeks op de grond, merkt dat in de onderste meter van de muren. Bij een renovatie meet de technieker eerst of het vocht bouwvocht is of uit de bodem komt.",
        "Komt er **een nieuwe vloer met isolatie en chape**, dan zit er tijdelijk veel water in die vloer. Ze moet droog zijn voor er parket of tegels op komen. In een koude, lage ruimte houdt een bouwkachel de droger op temperatuur, want een condensdroger heeft boven 15 °C nodig.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwe chape op het gelijkvloers**: 70 liter per dag voor ruimtes tot 400 m³, met de afvoerslang naar een putje of gootsteen." },
      { key: "radiaal2250", waarom: "Blaast droge lucht gericht over de vloer. In de Haine-vallei zit het meeste vocht daar, en het blijft er ook het langst." },
      { key: "teddh20", waarom: "**Voor een koude ruimte zonder verwarming**: 20 kW op 400 V brengt de ruimte boven 15 °C, de temperatuur die een condensdroger nodig heeft." },
      { key: "revolution", waarom: "Zit er water onder een zwevende vloer of achter een voorzetwand? Deze adsorptiedroger blaast via slangen droge lucht in de holte." },
    ],
    levering: {
      kop: "Leveren in Hensies, tot aan de Franse grens",
      alinea:
        "We rijden **via de E19 voorbij Bergen** en dan verder westwaarts, een rit van ruim een uur. Bij de reservatie kiest u een leverdatum; het uur van de levering spreken we met u af. Ligt uw woning buiten de dorpskern, geef dan een korte routebeschrijving mee.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een flinke rit",
      alinea:
        "Vanuit Hensies is Aartselaar **ruim een uur** rijden. Moet u toch naar de omgeving van Antwerpen, dan kunt u een klein toestel zelf meenemen. Voor een volledige vloer of meerdere ruimtes bespaart levering u twee lange ritten.",
    },
    buren: ["quievrain", "boussu", "saint-ghislain", "bernissart"],
    faq: [
      {
        q: "Lost een bouwdroger het vocht onderaan mijn muren in Thulin op?",
        a: "Alleen als het om bouwvocht of lekwater gaat. Komt het vocht uit de grond omdat de muur geen vochtkering heeft, dan komt het terug. De technieker meet bij de plaatsing op verschillende hoogtes, zodat u weet met welk soort vocht u te maken hebt.",
      },
      {
        q: "Hoe lang moet een nieuwe chape drogen voor de parketlegger?",
        a: "Dat hangt af van het type en de dikte van de chape, en de parketlegger bepaalt welke restvochtwaarde hij aanvaardt. Met een droger en een ventilator gaat het sneller dan zonder. Bij het ophalen meten we, zodat u een waarde kunt doorgeven.",
      },
      {
        q: "Werkt een droger in een onverwarmd huis in de winter?",
        a: "Minder goed. Onder ongeveer 15 °C haalt een condensdroger veel minder water uit de lucht. In een lege, koude woning zetten we er daarom een elektrische bouwkachel bij. Die vraagt wel een aansluiting op 400 V.",
      },
      {
        q: "Mag ik de toestellen zelf verplaatsen naar een andere kamer?",
        a: "Dat kan, maar zet ze rechtop, laat de afvoerslang vrij aflopen en sluit de deuren van de ruimte waar ze staan. Twijfelt u, bel ons dan: de technieker heeft ze bewust bij de natste delen gezet.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "honnelles",
    title: "Bouwdroger huren Honnelles, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Honnelles? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Honnelles",
    kicker: "Henegouwen · dorpen in de valleien van de Honnelle",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Honnelles is **een landelijke gemeente** tegen de Franse grens, met dorpen als Roisin, Angre, Onnezies, Montignies-sur-Roc en Fayt-le-Franc. De naam komt van de Grande en de Petite Honnelle, twee beken die door beboste valleien lopen.",
      "Iets noordelijker liggen de mijnwijken van de Borinage. Honnelles zelf bestaat uit **hoeves, dorpskernen en vrijstaande huizen**, vaak met muren van natuursteen of oude baksteen. We leveren er vanuit Aartselaar, een rit van ruim een uur.",
    ],
    bouw: {
      kop: "Oude hoeves en stenen huizen langs de beken",
      alineas: [
        "**Een hoevemuur van gemengd metselwerk** neemt bij een renovatie veel water op en geeft het ongelijk af. Natuursteen, baksteen en kalkvoeg drogen elk in hun eigen tempo. We werken er met een droger per ruimte en een ventilator tegen de muur, en we zeggen u vooraf dat het langer duurt dan bij een moderne wand.",
        "**In de valleibodem, dicht bij de beken**, liggen kelders en gelijkvloersen lager en koeler. Een kelder die het hele jaar fris blijft, droogt met een condensdroger traag. Een adsorptiedroger, of een bouwkachel erbij, houdt het drogen op gang bij lage temperatuur.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een grote hoeve of een verbouwde schuur**: 110 liter per dag voor hoge, open ruimtes tot 600 m³." },
      { key: "ttv4500", waarom: "Voor een dikke stenen muur die traag droogt: de ventilator houdt de lucht langs de muur in beweging, zodat die gelijkmatiger uitdroogt." },
      { key: "revolution", waarom: "**Voor een koele kelder in de valleibodem**: een adsorptiedroger blijft werken bij lage temperatuur, waar een condensdroger veel minder rendeert." },
      { key: "ttk350", waarom: "Voor een dorpswoning na een renovatie: 70 liter per dag, genoeg voor een gelijkvloers met nieuw pleisterwerk of een nieuwe chape." },
    ],
    levering: {
      kop: "Leveren in Honnelles: tot in de kleinste dorpen",
      alinea:
        "Na de E19 tot voorbij Bergen gaat het verder **over landwegen naar het zuiden**, in totaal ruim een uur rijden. U kiest een leverdatum bij de reservatie, en het uur van de levering leggen we samen vast. Ligt uw hoeve aan een smalle weg of achter een binnenkoer, vermeld dan waar de bestelwagen kan stoppen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Honnelles: ruim een uur per richting",
      alinea:
        "Aartselaar ligt op **ruim een uur rijden**, en die rit maakt u heen en terug, zowel bij het afhalen als bij het terugbrengen. Voor een hoeve met meerdere ruimtes is levering met plaatsing de eenvoudigste keuze.",
    },
    buren: ["quievrain", "dour", "quevy", "colfontaine"],
    faq: [
      {
        q: "Waarom droogt een stenen hoevemuur zo ongelijk?",
        a: "Omdat natuursteen, oude baksteen en kalkmortel elk anders vocht opnemen en afgeven. De voegen blijven vaak langer nat dan de stenen. Een ventilator tegen de muur en een meting op meerdere plaatsen tonen hoe ver het drogen staat.",
      },
      {
        q: "Leveren jullie in alle dorpen van Honnelles, ook in Fayt-le-Franc en Montignies-sur-Roc?",
        a: "Ja, alle dorpen van de gemeente vallen binnen ons leveringsgebied. Ligt uw adres buiten de kern of aan een landweg, geef dan bij de reservatie een korte beschrijving, zodat de technieker meteen de juiste toegang vindt.",
      },
      {
        q: "Mag ik een bouwdroger gebruiken bij een muur met kalkpleister?",
        a: "Ja, maar met mate. Kalkpleister heeft tijd nodig om uit te harden en mag niet te snel uitdrogen. We stemmen de opstelling daarop af en raden aan de ruimte niet sterk op te warmen. Vermeld bij de reservatie dat het om kalk gaat.",
      },
      {
        q: "Werkt een bouwdroger ook in een hoeve zonder verwarming?",
        a: "Ja, maar in de winter trager. Een condensdroger heeft een temperatuur boven 15 °C nodig om goed te werken. In een koude hoeve zetten we er een bouwkachel bij, of kiezen we voor een adsorptiedroger.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "quievrain",
    title: "Bouwdroger huren Quiévrain, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Quiévrain? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Quiévrain",
    kicker: "Henegouwen · grensstadje op de weg naar Valenciennes",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Quiévrain is **een grensgemeente** in het westen van Henegouwen, met Baisieux en Audregnies als deelgemeenten. Aan de overkant van de grens ligt het Franse Quiévrechain; de bebouwing van beide loopt bijna in elkaar over.",
      "De kern is een **klein stadje met rijwoningen en handelspanden**. Richting Baisieux en Audregnies wordt het landelijk, met hoeves en verspreide woningen. Van ons magazijn in Aartselaar tot in Quiévrain is het ruim een uur rijden.",
    ],
    bouw: {
      kop: "Rijwoningen met een winkel beneden en hoeves aan de rand",
      alineas: [
        "In de kern staan veel **panden met een handelsruimte op het gelijkvloers** en een woning erboven. Bij een verbouwing wordt vaak één verdieping tegelijk aangepakt, terwijl de rest in gebruik blijft. Een compacte droger op de verdieping waar gewerkt wordt, met de deur dicht, voorkomt dat het vocht door het hele pand trekt.",
        "**Buiten de kern, in Baisieux en Audregnies**, gaat het eerder om oude hoeves en vrijstaande woningen. De ruimtes zijn er groter en de muren dikker, en dan loont een groot toestel met een ventilator. Wie een stal of schuur tot woning ombouwt, rekent best op een langere droogperiode.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor de bovenwoning van een handelspand**: compact, 50 liter per dag en 0,75 kW, zodat beneden de winkel open kan blijven." },
      { key: "ttk350", waarom: "Voor een gelijkvloers dat volledig vernieuwd wordt: 70 liter per dag voor ruimtes tot 400 m³." },
      { key: "ttk650", waarom: "**Voor een hoeve in Baisieux of Audregnies** met grote, hoge ruimtes: 110 liter per dag voor volumes tot 600 m³." },
      { key: "ttv4500", waarom: "In een diepe rijwoning stuwt deze ventilator van 4 500 m³/u de lucht van voor naar achter, waar ze anders blijft stilstaan." },
    ],
    levering: {
      kop: "Leveren in Quiévrain: tot net voor de Franse grens",
      alinea:
        "We rijden **over de E19 via Bergen** en verder westwaarts tot aan de grens, samen ruim een uur. Bij de reservatie kiest u een leverdatum, en het tijdstip leggen we samen vast. Voor een handelspand in de kern zoeken we een moment waarop we voor de deur kunnen laden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: weeg de rit af",
      alinea:
        "Van Quiévrain naar ons afhaalpunt is het **ruim een uur rijden**. Voor één droger in de koffer kan dat, als u de rit combineert met iets anders. Voor een hoeve of een volledige verbouwing laat u de toestellen beter leveren, plaatsen en weer ophalen.",
    },
    buren: ["hensies", "boussu", "dour", "honnelles"],
    faq: [
      {
        q: "Kan ik een droger laten draaien op de verdieping terwijl beneden de winkel open is?",
        a: "Ja. Een compacte droger werkt op een standaard stopcontact en staat op de verdieping waar gewerkt wordt. Houd de deur van die ruimte dicht, dan blijft het vocht boven en merkt de winkel er weinig van.",
      },
      {
        q: "Leveren jullie ook in Baisieux en Audregnies?",
        a: "Ja, beide deelgemeenten van Quiévrain vallen binnen ons leveringsgebied. Bij een hoeve buiten de kern vermeldt u best waar de bestelwagen kan stoppen of keren, dan verloopt het uitladen vlot.",
      },
      {
        q: "Leveren jullie ook aan de Franse kant, in Quiévrechain?",
        a: "We leveren in België en in het zuiden van Nederland. Voor een werf net over de grens in Frankrijk neemt u best vooraf contact op, dan bekijken we samen of levering mogelijk is.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een verbouwde schuur?",
        a: "Dat hangt af van het volume en het materiaal. Een hoge, open schuur vraagt meestal een groot toestel en een ventilator, in de winter aangevuld met een bouwkachel. Bereken het volume met de calculator; de technieker past de opstelling ter plaatse aan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bernissart",
    title: "Bouwdroger huren Bernissart, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bernissart? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bernissart",
    kicker: "Henegouwen · iguanodons, kanaal en moerassen",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Bernissart is bekend om **de iguanodons**: in 1878 vonden mijnwerkers diep in een steenkoolmijn van de gemeente een reeks skeletten van deze dinosauriërs. Ze staan nu in het Museum voor Natuurwetenschappen in Brussel. Ook Blaton, Harchies, Pommerœul en Ville-Pommerœul horen bij de gemeente.",
      "Door Blaton loopt **het kanaal Nimy-Blaton-Péronnes**, en rond Harchies ligt een natte laagte met moerassen en vijvers die als natuurgebied bekend is. In de kernen staan oude mijnwerkershuizen, aan de rand nieuwere woningen. Bernissart ligt op ruim een uur rijden van Aartselaar.",
    ],
    bouw: {
      kop: "Een natte laagte, een kanaal en huizen uit de mijntijd",
      alineas: [
        "**In de lage delen van de gemeente**, bij de moerassen en langs het kanaal, staat het grondwater hoog. Kelders en gelijkvloersen van oudere woningen houden daar vocht vast, ook lang na een renovatie. De technieker meet bij de plaatsing hoe hoog het vocht in de muur zit, zodat u weet wat een droger kan oplossen.",
        "In de kernen van **Bernissart en Blaton** staan arbeiderswoningen met volle bakstenen muren. Na nieuw pleisterwerk of een nieuwe chape komt er veel bouwvocht vrij in een beperkt volume. Een droger per verdieping en een ventilator over de natte vloer geven daar het snelste resultaat.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kelder in de natte laagte bij Harchies**: de adsorptiedroger werkt ook in een koude ruimte en droogt via slangen tot waar het vocht zit." },
      { key: "ttk350", waarom: "Voor een gerenoveerde arbeiderswoning in Bernissart of Blaton: 70 liter per dag, voor ruimtes tot 400 m³." },
      { key: "radiaal2250", waarom: "**Over een vloer die op natte grond ligt**: de radiaalventilator blaast gericht tot in de hoeken, waar het vocht het langst blijft hangen." },
      { key: "teddh20", waarom: "Voor een onverwarmde woning in de winter: deze kachel van 20 kW op 400 V brengt de ruimte boven 15 °C, zodat de condensdroger rendeert." },
    ],
    levering: {
      kop: "Leveren in Bernissart: via de E19 voorbij Bergen",
      alinea:
        "De rit gaat **over de E19 tot voorbij Bergen** en dan verder naar het westen, in totaal ruim een uur. U kiest een leverdatum bij de reservatie, en we leveren op een uur dat we vooraf met u afspreken. Ligt uw woning langs het kanaal of aan een landweg, geef dan een korte routebeschrijving mee.",
    },
    afhalen: {
      kop: "Afhalen vanuit Bernissart: ruim een uur per rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt op **ruim een uur rijden**. Afhalen en terugbrengen betekent dus vier lange ritten. Voor een kelder of een volledige woning is levering met plaatsing en meting de eenvoudigste weg.",
    },
    buren: ["hensies", "saint-ghislain", "peruwelz", "beloeil"],
    faq: [
      {
        q: "Mijn huis ligt vlak bij de moerassen van Harchies. Helpt een droger tegen vocht in de kelder?",
        a: "Tegen bouwvocht en water na een lek of een overstroming wel. Komt het vocht door de hoge grondwaterstand voortdurend binnen, dan houdt een droger de kelder alleen droog zolang hij draait. De technieker meet dat bij de plaatsing en bespreekt het met u.",
      },
      {
        q: "Werken jullie in Blaton, Pommerœul en Ville-Pommerœul?",
        a: "Ja, alle deelgemeenten van Bernissart vallen binnen ons leveringsgebied. Geef bij de reservatie aan of uw adres langs het kanaal of buiten de kern ligt, zodat de technieker weet waar hij kan stoppen.",
      },
      {
        q: "Wat is het verschil tussen een adsorptiedroger en een gewone bouwdroger?",
        a: "Een condensdroger koelt de lucht af en vangt het water op dat daarbij condenseert; in een koude ruimte werkt dat minder goed. Een adsorptiedroger bindt het vocht aan een droogmiddel en blijft ook bij lage temperatuur werken. Hij kan bovendien via slangen in een holte drogen.",
      },
      {
        q: "Waar gaat het water naartoe dat de droger opvangt?",
        a: "Een condensdroger voert het opgevangen water via een afvoerslang af naar een putje, een gootsteen of een emmer. De technieker legt die afvoer bij de plaatsing en toont u waar u tijdens de huur op moet letten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aat",
    title: "Bouwdroger huren Aat, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Aat? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Aat",
    kicker: "Henegouwen · de reuzenstad aan de Dender",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "Aat (Ath) is bekend om **de Ducasse**: eind augustus trekken de reuzen door het centrum, met Goliath en zijn bruid voorop. De reuzenstoet staat op de UNESCO-lijst van immaterieel erfgoed. In de stad komen de Oostelijke en de Westelijke Dender samen.",
      "Rond het oude centrum met de Burbanttoren liggen landelijke deelgemeenten met hoeves en dorpswoningen. Vanuit ons magazijn in Aartselaar rijden we **ruim een uur** tot bij u.",
    ],
    bouw: {
      kop: "Stadswoningen bij de Dender en hoeves op het platteland",
      alineas: [
        "In het centrum staan oude rij- en herenhuizen dicht bij de rivier, vaak met een gewelfde kelder en muren zonder vochtkering. Na een renovatie komt het nieuwe bouwvocht bovenop het vocht dat er al zat. **De technieker meet beide apart**, zodat u weet wat een droger kan wegnemen en wat niet.",
        "In de deelgemeenten verbouwt men vaker een hoeve of een schuur tot woning. Zo'n gebouw heeft een groot volume, hoge en dikke muren en vaak **een nieuwe vloerplaat over de hele oppervlakte**. Daar verdelen we meerdere toestellen over de ruimte in plaats van één zwaar toestel in het midden te zetten.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een herenhuis in het centrum**, één per verdieping: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **de gewelfde kelder onder een oud stadshuis**: deze adsorptiedroger werkt ook in een koude ruimte, waar een condensdroger weinig uithaalt." },
      { key: "ttk650", waarom: "Voor een verbouwde hoeveschuur: 110 liter per dag in een hoog volume tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Voor de nieuwe vloerplaat van zo'n schuur: de radiaalventilator blaast laag en breed over de chape." },
    ],
    levering: {
      kop: "Leveren in Aat: over de A8 voorbij Edingen",
      alinea:
        "We rijden **via de ring rond Brussel en de A8** en zijn ruim een uur onderweg. U kiest een leverdatum bij de reservatie, en in Wallonië leveren we op afspraak. Ter plaatse zet de technieker de toestellen per droogzone, legt **de afvoerslang** naar een putje en noteert de vochtwaarden in muur en vloer. In de smalle straten rond de Grand-Place helpt een vrije parkeerplaats voor de deur.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een halve dag rijden",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Aat. Voor het ophalen en het terugbrengen rijdt u die weg telkens heen en terug, dus **twee keer ruim twee uur**. Dat loont alleen als u toch richting Antwerpen moet. Voor een hoeve of een volledige woning laat u de toestellen beter leveren, want de plaatsing bepaalt mee hoe snel het droogt.",
    },
    buren: ["lessen", "opzullik", "brugelette", "chievres", "frasnes-lez-anvaing"],
    faq: [
      {
        q: "Kan een droger blijven draaien tijdens de Ducasse?",
        a: "Ja, het toestel draait door, ook als u de straat een paar dagen niet met de wagen in of uit kunt. Plan de levering en de ophaling wel buiten de dagen van de stoet. In het centrum raakt een bestelwagen dan nergens door.",
      },
      {
        q: "Hoe droog ik een gewelfde kelder onder een oud huis in Aat?",
        a: "Een gewelfde kelder is koud en de lucht beweegt er weinig. Daar zetten we bij voorkeur een adsorptiedroger, die ook bij lage temperatuur vocht opneemt. Komt het vocht via de vloer of de muren uit de grond, dan houdt de droger de kelder bruikbaar, maar de oorzaak neemt hij niet weg.",
      },
      {
        q: "Hoeveel toestellen heeft een verbouwde schuur in Ghislenghien of Ormeignies nodig?",
        a: "Dat hangt af van het volume en de hoogte. Als ruwe regel rekent u één grote droger per zeshonderd kubieke meter, aangevuld met ventilatoren over de nieuwe vloer. Geef bij de reservatie de lengte, de breedte en de nokhoogte door, dan rekenen we het vooraf uit.",
      },
      {
        q: "Moet de schuur al dicht zijn voor we beginnen te drogen?",
        a: "Ja. De ramen en poorten moeten erin zitten of tijdelijk dichtgemaakt zijn met plaat of folie. In een open ruimte droogt het toestel de buitenlucht, en aan de muren en de vloer verandert er nauwelijks iets.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beloeil",
    title: "Bouwdroger huren Belœil, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Belœil? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Belœil",
    kicker: "Henegouwen · rond het kasteel van de prinsen de Ligne",
    rit: { afstand: "circa 110 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Belœil is bekend om **het kasteel van de prinsen de Ligne**, met zijn Franse tuinen en vijvers. De gemeente bestaat verder uit dorpen als Quevaucamps, Basècles, Stambruges en Thumaide, verspreid over een vlak en groen landschap.",
      "Rond Stambruges liggen bossen, en in de dorpen staan veel oude bakstenen woningen. Hier wordt vooral verbouwd. Vanuit Aartselaar zijn we **bijna anderhalf uur** onderweg naar Belœil.",
    ],
    bouw: {
      kop: "Oude dorpshuizen en woningen aan de bosrand",
      alineas: [
        "Een oud dorpshuis in Quevaucamps of Basècles heeft muren van volle baksteen, zelden een spouw en meestal geen vochtkering. Nieuwe pleister en een nieuwe chape brengen **veel water in een muur die al vochtig was**. Een droger haalt dat nieuwe vocht eruit. Opstijgend vocht blijft, en dat hoort u van de technieker na de meting.",
        "Een woning aan de bosrand droogt na een renovatie trager. De buitenlucht onder de bomen is vochtig en er valt weinig zon op de gevel. **Ramen openzetten helpt daar niet**: de droger werkt het best in een gesloten ruimte met de deuren dicht.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Het werkpaard voor een dorpshuis in renovatie**: 70 liter per dag, één toestel per verdieping." },
      { key: "ttv4500", waarom: "Tegen een dikke bakstenen gevelmuur houdt deze ventilator de lucht in beweging, zodat de droger het vocht kan opnemen." },
      { key: "teddh30", waarom: "**Voor een onverwarmde woning in de winter**: deze kachel van 30 kW op 400 V brengt de ruimte boven 15 °C, waar een condensdroger goed werkt." },
      { key: "ttk170", waarom: "Voor één kamer of een badkamer die apart vernieuwd wordt: compact, 50 liter per dag." },
    ],
    levering: {
      kop: "Leveren in Belœil: een rit die we vooraf plannen",
      alinea:
        "Belœil ligt op bijna anderhalf uur rijden, via de A8 of via Bergen. U kiest een leverdatum bij de reservatie, en **we spreken het levermoment met u af**. Waar het kan, combineren we de rit met andere leveringen in de streek. De technieker zet de toestellen neer, stelt de hygrostaat in op een streefwaarde en zegt u wanneer de kachel uit mag.",
    },
    afhalen: {
      kop: "Afhalen is hier zelden zinvol",
      alinea:
        "Om een toestel in Aartselaar op te halen, rijdt u vanuit Belœil bijna anderhalf uur heen en evenveel terug. Bij het terugbrengen doet u dat nog eens. **Voor bijna elk werk kiest u hier beter levering**, met de plaatsing en de meting erbij.",
    },
    buren: ["chievres", "bernissart", "peruwelz", "leuze-en-hainaut"],
    faq: [
      {
        q: "Leveren jullie tot in Belœil?",
        a: "Ja, in de hele gemeente, ook in Thumaide, Stambruges en de kleinere kernen. Omdat de rit lang is, spreken we het levermoment vooraf met u af. Meld bij de reservatie of uw woning aan een onverharde weg of een smalle bosweg ligt.",
      },
      {
        q: "Waarom zit er na de renovatie nog een vochtrand onderaan de muur?",
        a: "In een oud dorpshuis zonder vochtkering trekt water uit de grond in de muur op. Een droger haalt het bouwvocht uit de nieuwe pleister, maar de rand onderaan blijft zolang er geen injectie of andere kering is. De vochtmeting bij de levering toont het verschil.",
      },
      {
        q: "Heb ik een 400 V-aansluiting nodig voor de kachel?",
        a: "Voor de elektrische bouwkachel wel, want die werkt op krachtstroom. De drogers en ventilatoren werken op een standaard stopcontact. Is er in de woning geen krachtstroom, meld dat dan bij de reservatie, zodat we samen een oplossing zoeken.",
      },
      {
        q: "Hoe lang blijven de toestellen in een gerenoveerd dorpshuis staan?",
        a: "Voor nieuwe pleister op een volle bakstenen muur rekent u op enkele weken, afhankelijk van de dikte en de temperatuur. Een chape vraagt meestal langer. De meting bij de start en bij de ophaling bepaalt wanneer het klaar is, niet de kalender.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "brugelette",
    title: "Bouwdroger huren Brugelette, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Brugelette? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Brugelette",
    kicker: "Henegouwen · de vallei van de Westelijke Dender",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "De meeste mensen kennen Brugelette van **Pairi Daiza**, het dierenpark op het terrein van de oude abdij van Cambron. De gemeente zelf is landelijk en telt de deelgemeenten Attre, Gages, Mévergnies en Cambron-Casteau. In Attre staat een kasteel dat u kunt bezoeken.",
      "De Westelijke Dender stroomt door de gemeente. De dorpen liggen deels in de vallei en deels op de akkers erboven, met hoeves, oude dorpswoningen en enkele recente verkavelingen. Wij rijden er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Hoeves en dorpswoningen langs de Dender",
      alineas: [
        "Onderin de Dendervallei staan woningen op natte grond. Een kelder of een gelijkvloers zonder vloerisolatie voelt er het hele jaar kil en vochtig aan. Ligt de vloer bij een renovatie toch open, dan is dat het moment om **de nieuwe chape gecontroleerd te drogen** voor er tegels of parket op komen.",
        "Hogerop, tussen de dorpen, verbouwt men vaak een hoeve in fases: eerst het woonhuis, later de stal of de schuur. Elk deel heeft zijn eigen droogtijd. **De technieker meet per ruimte**, zodat de afwerking niet op het traagste deel hoeft te wachten.",
      ],
    },
    toestellen: [
      { key: "radiaal2250", waarom: "**Voor de nieuwe chape in een woning in de vallei**: hij blaast laag over de vloer en haalt het water er gelijkmatig uit." },
      { key: "ttk350", waarom: "Voor het woonhuis van een hoeve, één per verdieping: 70 liter per dag." },
      { key: "ttk650", waarom: "Voor de stal of schuur die als laatste aan de beurt komt: 110 liter per dag in een groot volume." },
      { key: "teddh20", waarom: "**Voor een koud gelijkvloers in de winter**: deze kachel van 20 kW op 400 V warmt de ruimte eerst op." },
    ],
    levering: {
      kop: "Leveren in Brugelette: over de A8 via Aat",
      alinea:
        "We rijden ruim een uur, **over de A8 via Aat**. U kiest een leverdatum bij de reservatie en we spreken het uur met u af. Op een hoeve met een binnenkoer laat u best vooraf weten waar de technieker kan uitladen. Hij plaatst de toestellen, meet het vocht in de chape en stelt de hygrostaat in.",
    },
    afhalen: {
      kop: "Afhalen: twee keer heen en terug",
      alinea:
        "Aartselaar ligt op ruim een uur rijden van Brugelette. Ophalen en terugbrengen betekent **twee keer een rit heen en terug**. Voor een chape of een hoeve kiest u beter levering, met de meting erbij.",
    },
    buren: ["aat", "chievres", "lens"],
    faq: [
      {
        q: "Mijn huis ligt laag bij de Dender. Heeft drogen dan zin?",
        a: "Voor bouwvocht na een renovatie wel: dat verdwijnt voorgoed. Is de kelder of het gelijkvloers vochtig door een hoge grondwaterstand, dan houdt een droger de ruimte bruikbaar zolang hij draait. De meting bij de levering toont welk van de twee bij u speelt.",
      },
      {
        q: "Kan ik eerst het woonhuis laten drogen en later de schuur?",
        a: "Ja. U boekt per fase een droogpakket, en de technieker plaatst de toestellen telkens in het deel dat net klaar is. Zo huurt u geen toestellen voor een ruimte waar nog niemand aan werkt.",
      },
      {
        q: "Wanneer mogen er tegels op een nieuwe chape in een oude hoeve?",
        a: "Zodra het restvocht onder de waarde zit die de tegelzetter of de lijmfabrikant opgeeft. Op een koude, natte ondergrond duurt dat langer dan in nieuwbouw. Wij meten het, zodat u met een cijfer naar uw tegelzetter stapt.",
      },
      {
        q: "Heb ik een kachel nodig in een onverwarmde hoeve?",
        a: "In de koude maanden bijna altijd. Onder 15 °C zakt het rendement van een condensdroger sterk, en een oude hoeve zonder verwarming haalt die temperatuur in de winter zelden. Een elektrische kachel brengt de ruimte eerst op temperatuur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chievres",
    title: "Bouwdroger huren Chièvres, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Chièvres? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Chièvres",
    kicker: "Henegouwen · het stadje bij de vliegbasis",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Chièvres is een klein historisch stadje tussen Aat en Bergen. Veel mensen kennen de naam van **de vliegbasis**, die door het Amerikaanse leger gebruikt wordt. Daardoor wonen er ook buitenlandse gezinnen, vaak in een huurwoning.",
      "De deelgemeenten Ladeuze, Tongre-Notre-Dame, Tongre-Saint-Martin, Grosage, Huissignies en Vaudignies zijn landbouwdorpen met oude bakstenen boerderijen. Vanuit Aartselaar zijn we **ruim een uur** onderweg.",
    ],
    bouw: {
      kop: "Huurwoningen tussen twee bewoners en oude boerderijen",
      alineas: [
        "Een huurwoning die snel opnieuw verhuurd moet worden, heeft weinig tijd tussen het pleisterwerk en de nieuwe bewoner. Wie te vroeg schildert, ziet de verf na enkele weken bladderen of vindt schimmel achter de kasten. **Een droger per verdieping** maakt die planning haalbaar, en de vochtmeting geeft de eigenaar een cijfer in plaats van een gok.",
        "De boerderijen in de deelgemeenten hebben dikke, koude muren. Na een verbouwing duurt het drogen daar langer, vooral in de winter. Dan zetten we **een kachel naast de droger**, zodat het toestel in een ruimte boven 15 °C werkt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een huurwoning die snel klaar moet**: één toestel per verdieping, 70 liter per dag, op een standaard stopcontact." },
      { key: "ttv4500", waarom: "Voor vers pleisterwerk dat geschilderd moet worden: hij houdt de lucht langs de wand in beweging." },
      { key: "teddh30", waarom: "**Voor een koude boerderij in de winter**: 30 kW op 400 V om een groot volume op temperatuur te brengen." },
      { key: "ttk650", waarom: "Voor een volledig verbouwde boerderij met open ruimtes: 110 liter per dag, tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Chièvres: over de A8 tot Aat",
      alinea:
        "We rijden **via de A8 tot Aat** en dan zuidwaarts, ruim een uur in totaal. U kiest een leverdatum en we spreken het uur met u af. Staat de woning leeg tussen twee huurders, laat dan weten **wie de sleutel heeft**. De eigenaar hoeft niet zelf aanwezig te zijn, zolang iemand de technieker binnenlaat.",
    },
    afhalen: {
      kop: "Afhalen kost u een halve dag",
      alinea:
        "Aartselaar ligt op ruim een uur rijden. Ophalen en terugbrengen kost u dus twee keer een halve dag. Voor een huurwoning die snel klaar moet, is **levering met plaatsing en meting** de snellere weg.",
    },
    buren: ["aat", "brugelette", "beloeil", "leuze-en-hainaut"],
    faq: [
      {
        q: "Ik verhuur een woning in Chièvres. Wanneer kan de nieuwe huurder erin na de werken?",
        a: "Dat hangt af van wat er nat is. Een opnieuw gepleisterde kamer droogt met een toestel vaak in één tot twee weken, een nieuwe chape duurt langer. Wij meten bij de start en bij de ophaling, zodat u weet wanneer er geschilderd en gemeubeld kan worden.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. De reservatie op de site verloopt in het Nederlands. Geef bij uw boeking door wie de technieker ter plaatse ontvangt en hoe we die persoon bereiken.",
      },
      {
        q: "Moet de eigenaar thuis zijn bij de levering?",
        a: "Niet per se. Er moet wel iemand zijn die de technieker binnenlaat en toont welke ruimtes gedroogd moeten worden: de eigenaar, een aannemer of de huidige bewoner. Geef bij de reservatie door wie dat is.",
      },
      {
        q: "Waarom bladdert de verf op mijn nieuwe pleisterwerk?",
        a: "Meestal omdat er geschilderd is voor de pleister droog was. Het water in de muur wil naar buiten en duwt de verflaag los. Laat de wand eerst drogen tot de meting goed is, en schilder dan opnieuw met een dampopen verf.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "edingen",
    title: "Bouwdroger huren Edingen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Edingen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Edingen",
    kicker: "Henegouwen · aan de taalgrens met het Pajottenland",
    rit: { afstand: "circa 65 km", tijd: "bijna een uur" },
    intro: [
      "Edingen (Enghien) ligt **net over de taalgrens** met Vlaams-Brabant en is een faciliteitengemeente voor Nederlandstaligen. U reserveert bij ons volledig in het Nederlands.",
      "Het stadje is bekend om **het park van Edingen**, het kasteeldomein van de hertogen van Arenberg met zijn tuinen en vijvers. Rond het centrum liggen Marcq en Petit-Enghien, met oudere dorpswoningen en recentere verkavelingen. Vanuit Aartselaar rijden we er bijna een uur over.",
    ],
    bouw: {
      kop: "Een oude stadskern en nieuwe wijken aan de rand",
      alineas: [
        "In de oude kern staan smalle stadswoningen en herenhuizen, vaak met een kelder en een smalle trap. Een renovatie draait daar meestal om **pleisterwerk en een nieuwe badkamer** in een woning die bewoond blijft. Dan kiest u een compact toestel dat de bewoners niet in de weg staat.",
        "Aan de rand en in Marcq en Petit-Enghien wordt meer nieuw gebouwd of uitgebreid. Na de ruwbouw ligt daar **een volledige chape** die moet drogen voor de vloer erop kan. Een droger per verdieping en een ventilator over de vloer houden de planning van de afwerking haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een bewoond stadshuis in de kern**: compact, 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning of uitbreiding aan de rand: 70 liter per dag, één per verdieping." },
      { key: "radiaal2250", waarom: "**Voor de verse chape van een nieuwbouw**: hij blaast over de vloer, zodat de vloerder sneller kan beginnen." },
      { key: "revolution", waarom: "Voor de oude kelder onder een stadswoning, waar een condensdroger in de kou te weinig doet." },
    ],
    levering: {
      kop: "Leveren in Edingen: net voorbij Halle",
      alinea:
        "We rijden bijna een uur, **via de ring en de A8**. Bij de reservatie legt u de leverdatum vast; het precieze uur bellen we met u af. De technieker draagt de toestellen naar binnen, ook naar een bovenverdieping via een vaste trap. Hij legt **de afvoerslang**, zodat niemand een reservoir hoeft te legen.",
    },
    afhalen: {
      kop: "Afhalen kan, vooral voor één toestel",
      alinea:
        "Aartselaar ligt op bijna een uur rijden. Wie in Brussel of Antwerpen werkt, heeft het soms op de route. Voor één compact toestel is afhalen dan haalbaar. **Voor een chape laat u ons beter komen**, met de meting erbij.",
    },
    buren: ["pajottegem", "opzullik", "s-gravenbrakel", "lessen"],
    faq: [
      {
        q: "Kan ik in Edingen in het Nederlands geholpen worden?",
        a: "Ja. Onze site, de reservatie en de communicatie verlopen in het Nederlands. Spreekt iemand in uw gezin liever Frans en heeft die vragen in het Frans? Mail of bel ons gerust.",
      },
      {
        q: "Past een bouwdroger over de smalle trap van een oud stadshuis?",
        a: "Het compacte model is voor zulke woningen bedoeld. Voor de grotere toestellen kijken we liever vooraf. Meld bij de reservatie dat het om een smalle trap gaat, dan kiest de technieker het toestel daarop.",
      },
      {
        q: "Hoeveel sneller droogt een chape met een droger en een ventilator?",
        a: "Zonder hulp rekent men als vuistregel op een week per centimeter voor de eerste centimeters, en daarna trager. Met een droger in een gesloten ruimte en een ventilator over de vloer gaat het merkbaar sneller. Hoeveel precies hangt af van de dikte en de temperatuur, en daarom meten we.",
      },
      {
        q: "Mag de droger 's nachts draaien in een bewoonde woning?",
        a: "Ja, dat is zelfs de bedoeling. Een droger die 's nachts stilstaat, verliest een deel van wat hij overdag won. Zet hem in de ruimte die moet drogen, met de deur dicht, en laat de hygrostaat het werk doen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "elzele",
    title: "Bouwdroger huren Elzele, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Elzele? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Elzele",
    kicker: "Henegouwen · het heuvelland tegen de Vlaamse Ardennen",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Elzele (Ellezelles) ligt in het **Pays des Collines**, het Henegouwse heuvelland dat bij Ronse overgaat in de Vlaamse Ardennen. Het dorp is bekend om zijn heksenfolklore en om een landschap van holle wegen, bronnen en verspreide hoeves.",
      "Nieuwbouw is hier zeldzaam. Men verbouwt een hoeve tot woning, isoleert een oud huis of maakt een vakantiewoning klaar voor het seizoen. Wij rijden **ruim een uur** tot in Elzele.",
    ],
    bouw: {
      kop: "Hoeves op natte leemgrond, tegen de helling",
      alineas: [
        "De heuvels rond Elzele bestaan uit leem en klei, met veel bronnen en natte hellingen. Een hoeve die half in de helling gebouwd is, krijgt na elke regenperiode water tegen de muur aan de bergzijde. Dat is **geen bouwvocht**, en een droger lost het niet op. De technieker meet het verschil, zodat u niet dagenlang droogt aan vocht dat terugkomt.",
        "Bij de verbouwing van een oude hoeve gaat het wel om bouwvocht: nieuwe kalkpleister, een nieuwe vloer op een isolatielaag, soms een volledige binnenafwerking. Dat water verdwijnt voorgoed. In een **koud gebouw met dikke muren** gaat het sneller met een kachel en een droger samen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een hoeve die woning wordt**, per bouwdeel: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
      { key: "teddh20", waarom: "In een koude hoeve brengt deze kachel van 20 kW op 400 V de ruimte op temperatuur voor de droger." },
      { key: "revolution", waarom: "**Voor een vochtige kelder of berging tegen de helling**: deze adsorptiedroger werkt ook bij lage temperatuur." },
      { key: "ttv4500", waarom: "Tegen een dikke muur met nieuwe kalkpleister houdt hij de lucht in beweging, zodat het vocht er gelijkmatig uit komt." },
    ],
    levering: {
      kop: "Leveren in Elzele: over smalle wegen in het heuvelland",
      alinea:
        "We rijden ruim een uur, via de A8 of langs Oudenaarde en Ronse. De leverdatum kiest u zelf, het uur volgt in onderling overleg. Ligt de hoeve aan **een holle weg of een smalle veldweg**, meld dat dan bij de reservatie. Zo weet de technieker waar hij kan stoppen en neemt hij een steekkar mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: alleen als u toch die kant op moet",
      alinea:
        "Aartselaar ligt op ruim een uur rijden, dus u bent per rit heen en terug **meer dan twee uur** onderweg. Moet u geregeld in Antwerpen zijn, dan kan het voor één toestel lonen. Voor een verbouwde hoeve laat u de plaatsing en de vochtmeting beter aan ons over.",
    },
    buren: ["vloesberg", "frasnes-lez-anvaing", "ronse", "lessen"],
    faq: [
      {
        q: "Komen jullie tot op een hoeve aan een holle weg in Elzele?",
        a: "Ja, zolang er een bestelwagen langs kan. Is de weg te smal of te steil, dan stopt de technieker zo dicht mogelijk en brengt hij de toestellen met een steekkar verder. Meld het bij de reservatie, dan houdt hij er in de planning rekening mee.",
      },
      {
        q: "Hoe weet ik of het vocht in mijn hoeve van de helling komt?",
        a: "Vocht dat na elke regenperiode terugkomt, op de muren aan de bergzijde en vaak onderaan, wijst op water uit de grond. Bouwvocht zit gelijkmatiger in de nieuwe pleister en vloer en neemt geleidelijk af. De technieker meet op meerdere plaatsen en legt u het verschil uit.",
      },
      {
        q: "Kan ik een vakantiewoning voor het seizoen laten drogen?",
        a: "Ja. Een woning die de hele winter leeg en onverwarmd stond, voelt vochtig aan en ruikt muf. Een droger en een kachel samen maken haar opnieuw aangenaam. Stel de hygrostaat in op een streefwaarde, zodat het toestel niet onnodig doordraait.",
      },
      {
        q: "Werkt een droger in een hoeve met muren van een halve meter dik?",
        a: "Ja, maar het duurt langer dan in een recente woning, want een dikke muur geeft zijn vocht traag af. Een ventilator tegen de wand en een ruimte boven 15 °C helpen. Reken op weken, en laat de meting bepalen wanneer u afwerkt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "frasnes-lez-anvaing",
    title: "Bouwdroger huren Frasnes-lez-Anvaing, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Frasnes-lez-Anvaing? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Frasnes-lez-Anvaing",
    kicker: "Henegouwen · dorpen in het heuvelland",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Frasnes-lez-Anvaing is een **uitgestrekte landelijke gemeente** in het westen van het Pays des Collines. De dorpen, waaronder Frasnes, Anvaing, Arc-Ainières, Montroeul-au-Bois en Œudeghien, liggen verspreid over akkers en weiden.",
      "Een echte stadskern is er niet. U vindt er dorpskernen met oude woningen en hoeves in het open veld. Langs de A8 rijden we **ruim een uur** vanuit Aartselaar.",
    ],
    bouw: {
      kop: "Verspreide hoeves en dorpshuizen in leem en baksteen",
      alineas: [
        "In de dorpen staan veel oude bakstenen huizen en hoeves rond een binnenkoer. Bij een verbouwing wordt vaak **een stal of schuur bij de woning getrokken**. Dat levert een groot, hoog volume op met een nieuwe vloer en nieuwe binnenmuren, en daar zijn meerdere toestellen nodig, verdeeld over de ruimte.",
        "De bodem is leem, en in de lagere delen staat het grondwater na een natte winter hoog. **Een kelder of gelijkvloers zonder vloerisolatie** voelt dan kil en vochtig aan. Een droger houdt die ruimte bruikbaar; wie het vocht blijvend weg wil, pakt de vloer of de muur aan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor de schuur die bij de woning getrokken wordt**: 110 liter per dag, tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Voor de nieuwe vloerplaat in die schuur: hij blaast laag en breed over de chape, waar het meeste water zit." },
      { key: "ttk350", waarom: "Voor het woonhuis of een dorpshuis in renovatie: 70 liter per dag, één per verdieping." },
      { key: "teddh30", waarom: "**Voor een grote, koude ruimte in de winter**: 30 kW op 400 V om de temperatuur op te trekken tot de droger goed werkt." },
    ],
    levering: {
      kop: "Leveren in Frasnes-lez-Anvaing: langs de A8",
      alinea:
        "We rijden ruim een uur, **grotendeels over de A8**. U legt een leverdatum vast en wij maken een afspraak voor het uur. Omdat de gemeente zo verspreid ligt, vraagt de technieker **het juiste dorp en een herkenningspunt**. Op landelijke wegen zijn huisnummers niet altijd goed te vinden.",
    },
    afhalen: {
      kop: "Afhalen kost u het grootste deel van een dag",
      alinea:
        "Ons magazijn ligt op ruim een uur rijden. Twee keer heen en terug is voor een hoeve of een schuur zelden de moeite. Wij brengen de toestellen, zetten ze per zone en meten bij de start.",
    },
    buren: ["elzele", "vloesberg", "aat", "leuze-en-hainaut", "mont-de-l-enclus"],
    faq: [
      {
        q: "Leveren jullie in alle dorpen van Frasnes-lez-Anvaing?",
        a: "Ja, in de hele gemeente: Frasnes, Anvaing, Arc-Ainières, Montroeul-au-Bois, Œudeghien en de andere dorpen. Geef bij de reservatie het dorp en een herkenningspunt door, want op landelijke wegen zijn huisnummers niet altijd te vinden.",
      },
      {
        q: "Hoeveel toestellen heeft een schuur van vierhonderd vierkante meter nodig?",
        a: "Dat hangt vooral af van de hoogte. Reken het volume uit in kubieke meter: een grote droger dekt ongeveer zeshonderd kubieke meter, aangevuld met ventilatoren over de vloer. De calculator geeft een eerste raming, en de technieker verdeelt de toestellen ter plaatse.",
      },
      {
        q: "Kan de droger zijn water buiten afvoeren?",
        a: "Ja. De technieker sluit een condensslang aan en legt die naar een putje, een gootsteen of naar buiten. In een schuur zonder afvoer kan de slang door een kier van de poort, zolang ze niet bevriest. Moet het water naar een hoger gelegen afvoer, dan voegen we een condenspomp toe.",
      },
      {
        q: "Moet ik drogen als ik in de zomer verbouw?",
        a: "Ook in de zomer raakt de lucht in een dichte ruimte met verse pleister en chape snel verzadigd. Luchten helpt minder dan men denkt, vooral bij vochtig weer. Een droger houdt de luchtvochtigheid laag, zodat het water uit de muren en de vloer kan blijven ontsnappen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lessen",
    title: "Bouwdroger huren Lessen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lessen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lessen",
    kicker: "Henegouwen · de porfierstad aan de Dender",
    rit: { afstand: "circa 85 km", tijd: "ruim een uur" },
    intro: [
      "Lessen (Lessines) is de stad van **de porfier**, de harde grijsblauwe steen die hier uit diepe groeven komt en dient voor kasseien en steenslag. De Dender stroomt door het centrum, richting Geraardsbergen.",
      "Lessen is de geboortestad van René Magritte en heeft met het Hôpital Notre-Dame à la Rose een middeleeuws hospitaal dat nu museum is. Rond de groeven staan rijen arbeiderswoningen. Ons magazijn in Aartselaar ligt op **ruim een uur** rijden.",
    ],
    bouw: {
      kop: "Arbeiderswoningen en huizen in de Dendervallei",
      alineas: [
        "De arbeiderswoningen rond de groeven zijn smal en diep, met een klein gelijkvloers en een steile trap. Bij een renovatie pakt men vaak alles tegelijk aan: pleisterwerk, een nieuwe vloer en een badkamer. In zo'n kleine woning raakt **de lucht snel verzadigd**, en dan maakt een droger per verdieping het verschil tussen weken en maanden.",
        "In het centrum langs de Dender liggen oudere huizen op lage grond. De kelders zijn er koud en vochtig, en na hoog water op de rivier blijft een gelijkvloers zonder vochtkering lang nat. **De technieker meet bij de plaatsing** of het om bouwvocht gaat of om water uit de grond.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smalle arbeiderswoning met een steile trap**: compact, 50 liter per dag." },
      { key: "ttk350", waarom: "Voor een volledig gerenoveerde woning: 70 liter per dag, één toestel per verdieping." },
      { key: "revolution", waarom: "**Voor de koude kelder van een huis bij de Dender**: een adsorptiedroger blijft werken waar een condensdroger zijn rendement verliest." },
      { key: "ttv4500", waarom: "In een diepe, smalle woning stuurt hij de droge lucht tot achteraan." },
    ],
    levering: {
      kop: "Leveren in Lessen: via Edingen of langs Geraardsbergen",
      alinea:
        "We rijden ruim een uur, **over de A8 tot Edingen** en dan noordwaarts, of via Ninove en Geraardsbergen. Na uw reservatie met leverdatum bellen we om het uur af te spreken. De technieker draagt de toestellen naar binnen, ook over de steile trap van een arbeiderswoning, en stelt de hygrostaat in voor hij vertrekt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim twee uur heen en terug",
      alinea:
        "Vanuit Lessen bent u **ruim twee uur onderweg** om een toestel op te halen, en bij het terugbrengen nog eens. Voor één compact toestel kan dat als u toch richting Antwerpen rijdt. Voor een kelder bij de Dender laat u ons beter komen meten.",
    },
    buren: ["geraardsbergen", "bever", "vloesberg", "aat", "edingen"],
    faq: [
      {
        q: "Mijn huis in Lessen ligt dicht bij de Dender. Wat kan een droger doen?",
        a: "Na werken haalt hij het bouwvocht uit pleister en vloer, en dat verdwijnt voorgoed. Is de kelder vochtig door de nabijheid van de rivier, dan houdt de droger de ruimte bruikbaar zolang hij draait. Bij de levering meet de technieker welk van beide bij u speelt.",
      },
      {
        q: "Past een bouwdroger in een smalle arbeiderswoning?",
        a: "Het compacte toestel neemt weinig plaats in en past op de meeste trappen. In een woning met twee bouwlagen zetten we meestal één toestel per verdieping, met de deuren dicht. Meld een uitzonderlijk smalle trap bij de reservatie.",
      },
      {
        q: "Leveren jullie ook in Ogy, Papignies of Bois-de-Lessines?",
        a: "Ja, we leveren in alle deelgemeenten van Lessen. Geef bij de reservatie het juiste adres en eventueel een herkenningspunt door. Op een landelijke weg of bij een hoeve helpt het als u zegt waar de bestelwagen kan stoppen.",
      },
      {
        q: "Moet ik mijn meubels wegzetten voor de droger komt?",
        a: "Niet alles, maar laat ruimte vrij rond de natte muren en op de vloer waar een chape ligt. Kasten tegen een vochtige wand houden het vocht vast en geven schimmel een kans. De technieker zet de toestellen zo dat de lucht vrij langs de natte oppervlakken stroomt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "opzullik",
    title: "Bouwdroger huren Opzullik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Opzullik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Opzullik",
    kicker: "Henegouwen · de dorpen langs de Sille",
    rit: { afstand: "circa 75 km", tijd: "ongeveer een uur" },
    intro: [
      "Opzullik (Silly) is een landelijke gemeente tussen Edingen en Aat, genoemd naar **de Sille**, het riviertje dat er doorheen stroomt. Veel mensen kennen de naam van de brouwerij in het dorp.",
      "Tot de gemeente horen onder meer Bassilly, Graty, Hellebecq, Hoves en Thoricourt. Het is een streek van akkers, bossen en kleine dorpskernen, met oude woningen en hoeves die stilaan gerenoveerd worden. Vanuit Aartselaar rijden we er **ongeveer een uur** over.",
    ],
    bouw: {
      kop: "Dorpswoningen in de vallei, hoeves op de akkers",
      alineas: [
        "In het dal van de Sille staan oudere woningen dicht bij het water, vaak met een kelder of een gelijkvloers op volle grond. Na een renovatie met een nieuwe vloer is **de chape** het grootste waterreservoir in huis. Zij bepaalt wanneer de vloerafwerking erop kan.",
        "Op de akkers tussen de dorpen liggen hoeves met dikke muren en grote schuren. Wie zo'n gebouw verbouwt, moet een groot volume in een koud gebouw drogen. Daar werken **een droger, een ventilator en in de winter een kachel samen** beter dan één groot toestel alleen.",
      ],
    },
    toestellen: [
      { key: "radiaal2250", waarom: "**Voor de nieuwe chape in een dorpswoning bij de Sille**: hij haalt de natte luchtlaag van de vloer weg." },
      { key: "ttk350", waarom: "Voor de woning zelf, één per verdieping: 70 liter per dag in ruimtes tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "**Voor een hoeveschuur in verbouwing**: 110 liter per dag in een groot, hoog volume." },
      { key: "teddh20", waarom: "Voor een koude ruimte in de winter: 20 kW op 400 V, zodat de droger boven 15 °C werkt." },
    ],
    levering: {
      kop: "Leveren in Opzullik: over de ring en de A8",
      alinea:
        "We rijden ongeveer een uur, **over de ring en de A8**. U reserveert met een leverdatum, en het uur van levering spreken we samen af. In de kleinere dorpen helpt een herkenningspunt bij het adres. De technieker plaatst de toestellen, legt **de afvoerslang** en meet het vocht in de chape, zodat u een vertrekpunt hebt.",
    },
    afhalen: {
      kop: "Afhalen kan, voor één toestel",
      alinea:
        "Aartselaar ligt op ongeveer een uur rijden. Moet u toch richting Brussel of Antwerpen, dan kunt u één toestel zelf ophalen. Voor een chape of een hoeve kiest u beter levering, **met plaatsing en meting erbij**.",
    },
    buren: ["edingen", "lessen", "aat"],
    faq: [
      {
        q: "Hoe lang moet een nieuwe chape drogen voor er parket op mag?",
        a: "Tot het restvocht onder de grens zit die de parketlegger of de fabrikant opgeeft. Zonder hulp duurt dat weken tot maanden, met een droger en een ventilator merkbaar korter. Wij meten bij de start en bij de ophaling, zodat u met een cijfer naar uw parketlegger gaat.",
      },
      {
        q: "Leveren jullie in Bassilly, Graty en de andere dorpen van Opzullik?",
        a: "Ja, in alle deelgemeenten. Geef bij de reservatie het volledige adres en het dorp door. Op een hoeve met een binnenkoer of een lange oprit zegt u best ook waar de technieker kan uitladen.",
      },
      {
        q: "Waarom ruikt mijn kelder muf, ook al staat er geen water?",
        a: "Een kelder dicht bij een beek is koud en vochtig, en in vochtige lucht groeien schimmels die die geur geven. Een droger verlaagt de luchtvochtigheid, en de geur verdwijnt meestal na enkele dagen. Komt hij terug zodra het toestel weg is, dan zit de oorzaak in de muur of de vloer.",
      },
      {
        q: "Wat als het nog niet droog is op de geplande einddatum?",
        a: "Dan beslist de meting en niet de kalender. Zit het vocht bij de controle nog te hoog, dan kunt u de huur verlengen en blijven de toestellen staan. Wat dat kost, leest u in de voorwaarden van uw droogpakket.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vloesberg",
    title: "Bouwdroger huren Vloesberg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vloesberg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vloesberg",
    kicker: "Henegouwen · faciliteitengemeente in het heuvelland",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "Vloesberg (Flobecq) is een kleine gemeente in het **Pays des Collines**, pal tegen de taalgrens met Oost-Vlaanderen. Ze heeft taalfaciliteiten voor Nederlandstaligen.",
      "Het landschap is heuvelachtig en bebost, met verspreide hoeves, oude woningen langs smalle wegen en weinig nieuwbouw. Wie hier bouwt, renoveert meestal wat er al staat. Wij rijden **ruim een uur** tot in Vloesberg.",
    ],
    bouw: {
      kop: "Oude huizen op de heuvelflank",
      alineas: [
        "Een woning op de heuvelflank heeft een bergzijde en een dalzijde. Aan de bergzijde ligt grond tegen de muur, en na een natte winter dringt daar water door. **Dat is geen bouwvocht**, en wie het met een droger probeert weg te krijgen, blijft drogen. De vochtmeting bij de levering maakt het onderscheid.",
        "Bij de renovatie van een oude hoeve of dorpswoning gaat het om vocht dat wel verdwijnt: nieuwe pleister op oude muren, een nieuwe vloer, een nieuwe badkamer. In een **onverwarmd huis** droogt dat in de winter traag, en dan zetten we een kachel bij de droger.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een oude woning in renovatie**: één toestel per verdieping, 70 liter per dag." },
      { key: "teddh20", waarom: "Voor een onverwarmd huis in de winter: deze kachel van 20 kW op 400 V brengt de ruimte op werktemperatuur." },
      { key: "revolution", waarom: "**Voor de kelder of berging aan de bergzijde**, die het hele jaar koud en vochtig blijft." },
      { key: "ttk170", waarom: "Voor een kamer of badkamer die apart wordt aangepakt: compact, voor ruimtes tot ongeveer 250 m³." },
    ],
    levering: {
      kop: "Leveren in Vloesberg: tot op de heuvel",
      alinea:
        "We rijden ruim een uur, **via de A8 en Lessen** of langs Geraardsbergen. Levering gebeurt op afspraak, op de leverdatum die u bij de reservatie kiest. Woont u aan een smalle heuvelweg, meld dan vooraf waar de bestelwagen kan stoppen. De technieker brengt de toestellen met een steekkar binnen en zet ze per droogzone.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een lange rit",
      alinea:
        "Vanuit Vloesberg bent u heen en terug **ruim twee uur onderweg**, en bij het terugbrengen nog eens. Voor bijna elk werk is levering hier de logische keuze, met de meting bij de start erbij.",
    },
    buren: ["lessen", "elzele", "aat"],
    faq: [
      {
        q: "Vloesberg is een faciliteitengemeente. Wat betekent dat voor mijn reservatie?",
        a: "Vloesberg heeft taalfaciliteiten voor Nederlandstaligen. Voor uw reservatie bij ons maakt dat niets uit: onze site en onze communicatie zijn in het Nederlands. Hebt u vragen in het Frans? Mail of bel ons gerust.",
      },
      {
        q: "Waarom blijft de muur aan de achterkant van mijn huis nat?",
        a: "Op een heuvelflank ligt de achtergevel vaak tegen de helling, met grond tegen de muur. Na regen drukt het water daartegen. Een droger houdt de ruimte bruikbaar, maar drainage of een kering aan de buitenkant neemt de oorzaak weg. De meting toont of dat bij u speelt.",
      },
      {
        q: "Hoe lang duurt drogen in een onverwarmd huis in de winter?",
        a: "Merkbaar langer dan in een verwarmde woning, want onder 15 °C werkt een condensdroger slecht. Met een kachel erbij wint u het grootste deel van dat verschil terug. Reken voor nieuwe pleister op enkele weken; de meting bij de ophaling bevestigt het.",
      },
      {
        q: "Kan de bestelwagen tot aan mijn deur op een smalle heuvelweg?",
        a: "Meestal wel. Lukt het niet, dan stopt de technieker zo dicht mogelijk en brengt hij de toestellen met een steekkar verder. Zeg bij de reservatie of de weg smal, steil of onverhard is, zodat we de levering daarop afstemmen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "doornik",
    title: "Bouwdroger huren Doornik, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Doornik? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Doornik",
    kicker: "Henegouwen · de Scheldestad met de vijf torens",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Doornik, in het Frans **Tournai**, is een oude Scheldestad. Boven de daken staat de **kathedraal van Onze-Lieve-Vrouw met haar vijf torens**, net als het belfort erkend als UNESCO-werelderfgoed. Vanuit ons magazijn in Aartselaar zijn we er in ruim een uur.",
      "Rond de binnenstad ligt een **uitgestrekte gemeente** met dorpen als Kain, Froyennes, Templeuve, Gaurain-Ramecroix en Vaulx. U vindt er **rijwoningen, villa's en hoeves**, dicht bij de Franse grens en Rijsel.",
    ],
    bouw: {
      kop: "Doornikse steen, oude kelders en de Scheldeoevers",
      alineas: [
        "In de binnenstad zijn veel gevels en funderingen opgetrokken in **Doornikse steen**, een blauwgrijze kalksteen uit de streek. Het vocht in zo'n muur zit vooral in de **kalkmortel en de voegen**, en die geven het traag af. Nieuw pleisterwerk droogt daar dus langer dan in een recente bakstenen woning. Een ventilator die langs de muur blaast, versnelt dat.",
        "Oudere herenhuizen hebben vaak een **gewelfde kelder** die het hele jaar koel en vochtig blijft. Bij de plaatsing meet de technieker of het vocht uit de lucht komt of door de muur dringt. **Water dat door de muur drukt, lost een droger niet op**: dat vraagt eerst een ingreep aan de muur zelf.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een herenhuis in de binnenstad**, één toestel per verdieping: 70 liter per dag voor ruimtes tot ongeveer 400 m³. De afvoerslang loopt naar een putje of een gootsteen." },
      { key: "ttv4500", waarom: "Blaast langs **een dikke muur in Doornikse steen**, zodat de vochtige luchtlaag tegen het oppervlak niet blijft hangen en de droger het vocht kan opnemen." },
      { key: "revolution", waarom: "**Voor een koude gewelfde kelder**: deze adsorptiedroger blijft vocht uit de lucht halen bij temperaturen waarbij een condensdroger weinig rendement haalt." },
      { key: "ttk170", waarom: "Voor een appartement of één gerenoveerde kamer in Kain of Froyennes: compact, 50 liter per dag en aan te sluiten op een stopcontact." },
    ],
    levering: {
      kop: "Leveren in Doornik: over de A8 tot in de oude stad",
      alinea:
        "We rijden over de A8 naar Doornik, een rit van ruim een uur. U kiest bij de reservatie een **leverdatum**; in Wallonië spreken we het precieze moment daarna met u af. De technieker plaatst de toestellen per droogzone, legt de afvoer en noteert de vochtwaarden van muur en vloer. Meld in de smalle straten rond de Grote Markt vooraf **waar hij kort kan stilstaan**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur rijden, telkens heen en terug",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ruim een uur rijden** van Doornik, en u rijdt die weg vier keer: om het toestel op te halen en om het terug te brengen. Voor één toestel loont dat zelden. Laten we leveren, dan kiest de technieker ter plaatse de opstelling en haalt hij de toestellen ook weer op.",
    },
    buren: ["antoing", "brunehaut", "rumes", "pecq", "celles"],
    faq: [
      {
        q: "Waarom droogt een muur in Doornikse steen zo traag?",
        a: "De steen zelf is dicht, maar een oude muur bestaat ook uit kalkmortel en vulling die water vasthouden. Dat vocht kan alleen via de voegen naar buiten, en dat gaat traag. Een droger met een ventilator versnelt het, maar reken eerder op weken dan op dagen.",
      },
      {
        q: "Kunnen jullie een gewelfde kelder onder een herenhuis drogen?",
        a: "Ja, als het vocht uit de lucht en uit het oppervlak komt. Drukt er water door de muur, dan blijft het terugkomen zolang die muur niet behandeld is. De technieker meet bij de start waar het vocht vandaan komt en zegt u eerlijk of een droger hier zin heeft.",
      },
      {
        q: "Leveren jullie ook in Templeuve, Kain en Gaurain-Ramecroix?",
        a: "Ja, we leveren in alle deelgemeenten van Doornik, ook in de dorpen ver buiten de stad. Geef bij de reservatie het volledige adres met de deelgemeente door, want sommige straatnamen komen in meer dan één dorp voor.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. Onze website, de reservatie en de bevestiging zijn in het Nederlands, maar we zoeken samen met u uit welke toestellen u nodig hebt en wanneer we kunnen leveren.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "antoing",
    title: "Bouwdroger huren Antoing, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Antoing? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Antoing",
    kicker: "Henegouwen · kalkgroeven aan de Schelde",
    rit: { afstand: "circa 135 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Antoing ligt **aan de Schelde**, even stroomopwaarts van Doornik, met zijn **kasteel** boven de stad. Tot de gemeente horen onder meer Fontenoy, bekend van een veldslag in de achttiende eeuw, en Péronnes met zijn waterplassen langs het kanaal. Vanuit Aartselaar rijden we er ongeveer anderhalf uur.",
      "In het landschap vallen vooral de **kalkgroeven en de cementindustrie** op. De ondergrond bestaat uit kalksteen die hier al eeuwen ontgonnen wordt. Langs de rivier liggen natte weiden die deel uitmaken van het **natuurpark van de Scheldevlakte**.",
    ],
    bouw: {
      kop: "Arbeiderswoningen bij de groeven en huizen op natte grond",
      alineas: [
        "Rond de groeven staan **rijen arbeiderswoningen** en kleine hoeves in kalksteen en baksteen, meestal zonder vochtkering. Bij een renovatie komt het bouwvocht van nieuwe pleister en chape **bovenop het vocht dat al in de muur zat**. De technieker meet daarom eerst welk deel een droger kan wegnemen en welk deel blijft.",
        "Dichter bij de Schelde en de plassen van Péronnes staan woningen **op lage, natte grond**. Een kelder of een gelijkvloers zonder kruipruimte blijft er in de winter koud en klam. Daar plaatsen we liefst **een bouwkachel naast de droger**, want een condensdroger heeft een temperatuur boven 15 °C nodig om goed te werken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een arbeiderswoning die volledig opnieuw gepleisterd wordt**: 70 liter per dag, één toestel per verdieping, met de deuren van de droogzone dicht." },
      { key: "teddh20", waarom: "Verwarmt **een koud gelijkvloers op de lage grond langs de Schelde**, zodat de droger ernaast rendement haalt. Deze kachel van 20 kW vraagt een aansluiting op 400 V." },
      { key: "radiaal2250", waarom: "Blaast gericht over **een nieuwe chape** in een smalle woning, waar de lucht anders stil boven de vloer blijft hangen." },
      { key: "ttk650", waarom: "Voor **een verbouwde hoeve of schuur** met een groot volume: 110 liter per dag voor ruimtes tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Antoing: via Doornik naar de Schelde",
      alinea:
        "We rijden ongeveer anderhalf uur, over de A8 tot voorbij Doornik. U kiest een leverdatum bij de reservatie, en omdat Antoing in Wallonië ligt, leveren we **op afspraak**. De technieker zet de toestellen neer, stelt de hygrostaat in en legt de afvoer naar een putje. Woont u langs een weg met veel zwaar verkeer van de groeven, meld dan vooraf **waar hij veilig kan uitladen**.",
    },
    afhalen: {
      kop: "Zelf afhalen: twee keer anderhalf uur per rit",
      alinea:
        "Aartselaar ligt **ongeveer anderhalf uur rijden** van Antoing. Om een toestel op te halen en later terug te brengen, zit u dus een volle dag in de wagen. Wij brengen de toestellen, plaatsen ze en halen ze op wanneer de muren droog genoeg zijn.",
    },
    buren: ["doornik", "brunehaut", "peruwelz", "leuze-en-hainaut"],
    faq: [
      {
        q: "Lost een bouwdroger het vocht in een oude arbeiderswoning in Antoing op?",
        a: "Het bouwvocht van nieuwe pleister of een nieuwe chape wel. Opstijgend vocht uit de grond niet, want dat blijft komen zolang de muur geen vochtkering heeft. De technieker meet bij de plaatsing waar het vocht vandaan komt, zodat u weet of er ook een injectie nodig is.",
      },
      {
        q: "Mijn gelijkvloers ligt vlak bij de Schelde. Moet ik er een kachel bij nemen?",
        a: "In de winter meestal wel. Lage grond bij het water houdt een woning koud, en onder 15 °C verliest een condensdroger een groot deel van zijn rendement. Een kachel brengt de ruimte eerst op temperatuur. Ze werkt op krachtstroom (400 V), dus ga na of uw woning of werf die aansluiting heeft.",
      },
      {
        q: "Hoe lang duurt het drogen van een kalkstenen muur?",
        a: "Dat hangt af van de dikte van de muur en van hoe nat hij is. Reken op enkele weken, want kalksteen met brede voegen geeft zijn water langzaam af. De technieker meet bij de start, zodat u bij een volgende meting ziet hoeveel vocht er al uit is.",
      },
      {
        q: "Komen jullie tot in Fontenoy, Maubray en Bruyelle?",
        a: "Ja, de hele gemeente Antoing valt binnen ons leveringsgebied, ook de deelgemeenten buiten de kern. Meld bij de reservatie of de toegang via een smalle landweg of een binnenkoer met een poort loopt, dan houdt de technieker daar rekening mee.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "brunehaut",
    title: "Bouwdroger huren Brunehaut, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Brunehaut? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Brunehaut",
    kicker: "Henegouwen · dorpen in de Scheldevlakte",
    rit: { afstand: "circa 140 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Brunehaut is een **landelijke gemeente** ten zuiden van Doornik, genoemd naar de **menhir van Brunehaut** in Hollain. Dorpen als Bléharies, Guignies, Hollain, Lesdain, Rongy en Wez-Velvain liggen verspreid tussen akkers en weiden. Vanuit Aartselaar zijn we er in ruim anderhalf uur.",
      "De gemeente **grenst aan Frankrijk** en ligt grotendeels in het **natuurpark van de Scheldevlakte**. Aan de rand stroomt de Schelde, en tussen de dorpen lopen beken en grachten door een vlak, laag landschap.",
    ],
    bouw: {
      kop: "Hoeves en dorpswoningen op vlakke, natte grond",
      alineas: [
        "Wie hier verbouwt, heeft meestal **een oude dorpswoning of een bakstenen hoeve** in handen, op grond die 's winters lang nat blijft. Na het pleisteren en het gieten van een nieuwe vloer zit er **veel water in een gebouw dat van zichzelf al koel is**. Dat droogt trager dan een werf in de stad.",
        "Veel eigenaars bouwen **een schuur of een stal** om tot woning of atelier. Zo'n ruimte is groot en hoog, met een nieuwe vloerplaat en soms nieuwe binnenmuren. **Eén toestel in het midden volstaat daar niet.** De technieker verdeelt de drogers over de ruimte en zet een ventilator waar de lucht stilstaat.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde stal of schuur**: 110 liter per dag voor ruimtes tot ongeveer 600 m³, ook met een hoog plafond en een nieuwe vloerplaat." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging in **een lange schuur met hoge muren**, zodat de droge lucht ook de hoeken bereikt." },
      { key: "teddh30", waarom: "Verwarmt **een onverwarmde hoeve in de winter**, zodat de condensdroger zijn werk kan doen. Deze kachel van 30 kW werkt op krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor **een badkamer of één slaapkamer** in een dorpswoning: compact, 50 liter per dag en aan te sluiten op een stopcontact." },
    ],
    levering: {
      kop: "Leveren in Brunehaut: tot in de dorpen aan de grens",
      alinea:
        "De rit duurt ruim anderhalf uur, over de A8 en via Doornik. U kiest bij de reservatie een leverdatum, waarna we de levering **op afspraak** met u vastleggen. Ligt de werf op een erf of aan een lange oprit, zeg dan vooraf **waar de toestellen moeten staan**. De technieker plaatst ze, legt de afvoer en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Brunehaut: ruim anderhalf uur per rit",
      alinea:
        "Ons magazijn in Aartselaar ligt **ruim anderhalf uur rijden** van Brunehaut, en een droger moet rechtop in de wagen staan. Om hem op te halen en terug te brengen, rijdt u die afstand vier keer. Voor een hoeve of een volledige woning laat u ons beter leveren en plaatsen.",
    },
    buren: ["doornik", "antoing", "rumes"],
    faq: [
      {
        q: "Kunnen jullie een stal drogen die we tot woning verbouwen?",
        a: "Ja, zodra de ruimte dicht is: ramen en buitendeuren geplaatst, of de openingen tijdelijk afgesloten. In een open stal droogt een toestel alleen de buitenlucht. Geef vooraf de oppervlakte en de hoogte door, dan berekenen we hoeveel drogers en ventilatoren er nodig zijn.",
      },
      {
        q: "Waarom duurt drogen in een oude hoeve langer dan in een nieuwbouw?",
        a: "Een oude hoeve heeft dikke muren, vaak zonder isolatie of vochtkering, en staat op koele grond. Het bouwvocht moet eruit terwijl de muur zelf koud blijft. Warmte en luchtbeweging versnellen het drogen, maar reken toch op enkele weken.",
      },
      {
        q: "Rijden jullie ook naar Howardries en Laplaigne?",
        a: "Ja, we leveren in alle dorpen van Brunehaut, ook in de kleinere gehuchten tegen de Franse grens. Vermeld bij de reservatie het dorp bij het adres, zodat de technieker meteen op de juiste plek aankomt.",
      },
      {
        q: "Hoe weet ik of mijn chape droog genoeg is om te vloeren?",
        a: "Alleen met een meting. Een chape kan aan het oppervlak droog lijken terwijl de kern nog nat is. De technieker meet bij de plaatsing en bij het ophalen, en uw vloerder beslist op basis van zijn eigen grenswaarde of hij kan beginnen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rumes",
    title: "Bouwdroger huren Rumes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Rumes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Rumes",
    kicker: "Henegouwen · grensdorpen tussen Doornik en Rijsel",
    rit: { afstand: "circa 135 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Rumes is **een kleine grensgemeente** ten zuidwesten van Doornik, met de deelgemeenten **Taintignies en La Glanerie**. De gemeente grenst aan Frankrijk, en de agglomeratie van Rijsel ligt vlakbij. Vanuit Aartselaar rijden we er ongeveer anderhalf uur.",
      "Het landschap is landelijk, met **dorpswoningen langs de steenwegen** en verspreide hoeves. Daarnaast verschenen er de voorbije decennia **nieuwe verkavelingen** voor mensen die in de streek van Doornik of over de grens werken.",
    ],
    bouw: {
      kop: "Nieuwbouw in de verkavelingen, oude woningen langs de steenweg",
      alineas: [
        "In **een nieuwbouwwoning of na een grote renovatie** gaat het vooral om bouwvocht uit de chape en het pleisterwerk, vaak allemaal tegelijk aangebracht. **Een goed geïsoleerde, luchtdichte woning laat dat vocht nauwelijks vanzelf ontsnappen.** Het blijft dan in de vloer zitten tot de parket gelegd moet worden.",
        "In de **oudere dorpswoningen** staan de muren vaak zonder vochtkering op de grond. Na een renovatie zit er dan nieuw bouwvocht naast **vocht dat er altijd al zat**. De technieker meet beide bij de plaatsing, zodat u na het drogen niet verrast wordt door een vlek die terugkomt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning na het gieten van de chape**: 70 liter per dag, één toestel per verdieping, met de deuren dicht." },
      { key: "radiaal2250", waarom: "Blaast **vlak over de nieuwe chape** van een open leefruimte, zodat de hele vloer gelijkmatig droogt en niet alleen langs de randen." },
      { key: "ttk170", waarom: "Voor **een gerenoveerde kamer in een dorpswoning**: compact, 50 liter per dag, met een vermogen van 0,75 kW op een stopcontact." },
      { key: "ttv4500", waarom: "Stuurt de lucht door **een open keuken en living** naar de droger, zodat het hele gelijkvloers mee droogt." },
    ],
    levering: {
      kop: "Leveren in Rumes: langs Doornik tot aan de grens",
      alinea:
        "We rijden ongeveer anderhalf uur, via de A8 en Doornik. U kiest een leverdatum bij de reservatie, en we spreken de levering daarna **op afspraak** met u af. De technieker zet de toestellen op hun plaats, stelt ze in en noteert de beginwaarden. Is er **niet op elke verdieping stroom**, zeg dan vooraf waar de stopcontacten zitten.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: anderhalf uur rijden per rit",
      alinea:
        "Ons afhaalpunt ligt **ongeveer anderhalf uur rijden** van Rumes, en u rijdt die weg heen en terug om het toestel op te halen en nog eens om het terug te brengen. Voor een nieuwbouwwoning met meerdere toestellen laat u ze beter leveren en plaatsen. De technieker haalt ze op wanneer de meting in orde is.",
    },
    buren: ["doornik", "brunehaut"],
    faq: [
      {
        q: "Hoe lang moet een chape in een nieuwbouwwoning drogen voor de parket erop mag?",
        a: "Zonder hulp duurt dat weken tot maanden, afhankelijk van de dikte en het seizoen. Met een droger en een ventilator gaat het een stuk sneller. Uw vloerder bepaalt de grenswaarde. Wij meten bij de plaatsing en bij het ophalen, zodat hij een cijfer heeft om mee te werken.",
      },
      {
        q: "Mag de verwarming aan terwijl de droger draait?",
        a: "Ja, matige warmte helpt, want een condensdroger werkt beter boven 15 °C. Zet vloerverwarming pas aan volgens het opstookprotocol van uw installateur, en nooit meteen op volle kracht onder een verse chape.",
      },
      {
        q: "Leveren jullie in Taintignies en La Glanerie?",
        a: "Ja, de drie deelgemeenten van Rumes liggen binnen ons leveringsgebied. Stuurt de gps u bij uw adres makkelijk de grens over, geef dan bij de reservatie een herkenningspunt op.",
      },
      {
        q: "Hoeveel stroom verbruikt een bouwdroger in een nieuwbouwwoning?",
        a: "Onze compacte droger van 50 liter per dag heeft een vermogen van 0,75 kW en werkt op een stopcontact. Een hygrostaat schakelt hem uit zodra de lucht droog genoeg is, dus hij draait niet voortdurend op vol vermogen. Werkt u met een tijdelijke werfaansluiting, ga dan na hoeveel groepen er beschikbaar zijn.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pecq",
    title: "Bouwdroger huren Pecq, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Pecq? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Pecq",
    kicker: "Henegouwen · de Scheldevallei richting Kortrijk",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Pecq ligt **aan de Schelde**, stroomafwaarts van Doornik, op de weg naar Kortrijk. Samen met **Esquelmes, Hérinnes, Obigies en Warcoing** vormt het een gemeente van dorpen langs de rivier, vlak bij de grens met West-Vlaanderen. Vanuit Aartselaar rijden we er ruim een uur.",
      "Het landschap is **vlak en laag**, met meersen en weiden in de vallei en akkers op de iets hogere gronden. Wie hier bouwt of verbouwt, krijgt te maken met **de nabijheid van het water**, zowel in de grond als in de lucht.",
    ],
    bouw: {
      kop: "Dorpen in de vallei, met de Schelde op een steenworp",
      alineas: [
        "In de **dorpskernen langs de Schelde** staan oudere woningen op een natte ondergrond. Een kelder of een gelijkvloers zonder kruipruimte blijft er het hele jaar koel en vochtig, en nieuw pleisterwerk droogt er trager dan elders. **Verluchten met open ramen helpt weinig**, omdat de buitenlucht in de vallei zelf vochtig is.",
        "Na **wateroverlast** in een kelder of op het gelijkvloers zit het water niet alleen in de lucht. Het zit onder de tegels, achter een voorzetwand of in de isolatie van een zwevende vloer. **Een adsorptiedroger met slangen** blaast droge lucht in die holtes, zodat u niet meer hoeft uit te breken dan nodig.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Na water in een kelder of onder een vloer**: blaast via slangen droge lucht in holtes en blijft ook in een koude kelder werken." },
      { key: "ttk350", waarom: "Voor **een dorpswoning die opnieuw gepleisterd wordt**: 70 liter per dag voor ruimtes tot ongeveer 400 m³, één toestel per verdieping." },
      { key: "ttv4500", waarom: "Zet de lucht in beweging langs **natte muren**, waar ze anders als een koude, vochtige laag blijft hangen." },
      { key: "teddh20", waarom: "Verwarmt **een koude kelder of een koud gelijkvloers** in de winter, zodat de droger ernaast genoeg water uit de lucht haalt. Werkt op 400 V." },
    ],
    levering: {
      kop: "Leveren in Pecq: via Kortrijk naar de Schelde",
      alinea:
        "Naar Pecq rijden we ruim een uur, over de E17 tot Kortrijk en dan naar het zuiden. U kiest een leverdatum bij de reservatie, en in Wallonië leveren we **op afspraak**. De technieker plaatst de toestellen, legt de afvoerslang naar een putje of een gootsteen en meet het vocht in muur en vloer. Na wateroverlast meldt u best of **het staande water al weg is**.",
    },
    afhalen: {
      kop: "Afhalen: ruim een uur rijden per rit",
      alinea:
        "Aartselaar ligt **ruim een uur rijden** van Pecq. Voor één kleine droger kan afhalen, als u een wagen hebt waarin hij rechtop past. Na wateroverlast raden we het af: dan moet eerst gemeten worden hoeveel toestellen er nodig zijn en waar ze moeten staan.",
    },
    buren: ["doornik", "celles", "estaimpuis", "spiere-helkijn"],
    faq: [
      {
        q: "Waarom helpt ramen openzetten niet om mijn huis in Pecq te drogen?",
        a: "In de Scheldevallei is de buitenlucht vaak zelf vochtig, vooral 's avonds en in de herfst. Wie dan verlucht, haalt evenveel vocht binnen als er buiten gaat. Een droger werkt los van het weer en blijft water uit de lucht halen, ook als het buiten mistig is.",
      },
      {
        q: "Mijn kelder heeft onder water gestaan. Wanneer kan de droger erin?",
        a: "Zodra het staande water weggepompt is en de elektrische installatie in de kelder veilig is. Daarna meet de technieker hoe diep het vocht in muur en vloer zit. Op basis daarvan kiest hij een condensdroger of een adsorptiedroger met slangen, die ook de holte onder een vloer droogt.",
      },
      {
        q: "Leveren jullie ook in Warcoing en Obigies?",
        a: "Ja, we rijden naar alle deelgemeenten van Pecq, aan beide kanten van de rivier. Vermeld het dorp bij het adres in uw reservatie, dan plant de technieker zijn rit langs de juiste oever.",
      },
      {
        q: "Hoeveel liter water haalt een droger per dag uit een vochtige woning?",
        a: "Dat hangt af van hoe nat de ruimte is en van de temperatuur. Onze droger van 70 liter haalt onder goede omstandigheden tot 70 liter per dag, de kleinere tot 50 liter. Naarmate de woning droogt, daalt die hoeveelheid. Dat is net het teken dat het drogen werkt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "celles",
    title: "Bouwdroger huren Celles, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Celles? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Celles",
    kicker: "Henegouwen · tussen de Schelde en de Kluisberg",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Celles ligt **tussen de Schelde en de Kluisberg**, vlak bij de taalgrens met Kluisbergen en Avelgem. Met **Pottes, Escanaffles, Molenbaix, Popuelles en Velaines** is het een landelijke gemeente van dorpen en verspreide hoeves. Vanuit Aartselaar zijn we er in ruim een uur.",
      "In het westen ligt de gemeente **laag langs de rivier**. Naar het oosten toe loopt ze glooiend op naar de heuvels rond de Kluisberg. Op korte afstand verandert de bodem dus van **natte meersen bij de Schelde naar drogere hellingen**.",
    ],
    bouw: {
      kop: "Hoeves in baksteen, van de Scheldemeersen tot de heuvels",
      alineas: [
        "In **Pottes en Escanaffles**, dicht bij de Schelde, staan woningen op grond met een hoge waterstand. **Een kelder of een gelijkvloers zonder kruipruimte** blijft daar in de winter klam, en een nieuwe chape droogt er trager dan u zou verwachten.",
        "Hoger op de hellingen worden vooral oude hoeves en dorpswoningen verbouwd, soms met een **half ingegraven kelder** aan de bergzijde. Wordt die kelder na elke regenbui opnieuw nat, dan komt het water uit de helling en gaat het niet om bouwvocht. **De technieker meet dat verschil bij de levering**, zodat u niet wekenlang droogt wat eigenlijk drainage nodig heeft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een hoeve die tot woning gerenoveerd wordt**: 70 liter per dag per verdieping, met de afvoerslang naar een putje." },
      { key: "revolution", waarom: "Voor **een half ingegraven kelder die koud blijft**: deze adsorptiedroger haalt ook bij lage temperatuur vocht uit de lucht." },
      { key: "radiaal2250", waarom: "Droogt **een nieuwe chape in een woning bij de Schelde** door gericht over de vloer te blazen. Met IP55 is hij beschermd tegen spatwater." },
      { key: "ttk650", waarom: "Voor **een grote schuur die bij de woning getrokken wordt**: 110 liter per dag voor ruimtes tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Celles: via de E17 en de Scheldevallei",
      alinea:
        "We rijden ruim een uur, **over de E17 en dan langs de Schelde**. U kiest een leverdatum bij de reservatie, en we leggen de levering **op afspraak** vast. Heeft de hoeve een smalle toegang of een steile oprit naar de kelder, meld dat dan vooraf. De technieker plaatst de toestellen, stelt de hygrostaat in en meet het vocht.",
    },
    afhalen: {
      kop: "Afhalen kan, maar reken op een halve dag",
      alinea:
        "Celles ligt **ruim een uur rijden** van ons magazijn in Aartselaar, dichter dan de rest van de streek rond Doornik. Voor één toestel in een wagen waarin het rechtop past, kan afhalen. Voor een hoeve of een volledige woning laat u ons beter leveren.",
    },
    buren: ["doornik", "pecq", "mont-de-l-enclus", "frasnes-lez-anvaing"],
    faq: [
      {
        q: "Mijn kelder aan de bergkant wordt na regen telkens weer nat. Helpt een droger?",
        a: "Een droger haalt vocht uit de lucht en uit het oppervlak, maar water dat vanuit de helling door de muur drukt, blijft komen. De technieker meet bij de plaatsing of het om bouwvocht of om insijpelend water gaat. Zo weet u of er eerst drainage nodig is.",
      },
      {
        q: "Rijden jullie tot in Molenbaix en Popuelles?",
        a: "Ja, alle dorpen van Celles vallen binnen ons leveringsgebied, ook de hoeves op de hellingen richting de Kluisberg. Is de toegang smal of steil, vermeld dat dan bij de reservatie, zodat de technieker er rekening mee kan houden.",
      },
      {
        q: "Kan de droger blijven staan terwijl de schrijnwerker binnen werkt?",
        a: "Ja. De toestellen staan op wielen en kunnen een paar meter opzij als iemand ergens bij moet. Houd de deuren van de droogzone zoveel mogelijk dicht, want een droger die buitenlucht ontvangt, haalt weinig vocht uit de muren.",
      },
      {
        q: "Hoe lang laat ik de toestellen best staan na een verbouwing?",
        a: "Tot de meting aangeeft dat het droog genoeg is, niet tot een vaste datum. Na een nieuwe chape en pleisterwerk duurt dat vaak enkele weken. Duurt het langer, dan kunt u de huur verlengen, en bij het ophalen meet de technieker opnieuw.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "peruwelz",
    title: "Bouwdroger huren Péruwelz, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Péruwelz? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Péruwelz",
    kicker: "Henegouwen · Bon-Secours en de Scheldevlakte",
    rit: { afstand: "circa 130 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Péruwelz ligt in het westen van Henegouwen, **tegen de Franse grens**. Op de bosrand staat de **basiliek van Bon-Secours**, een bedevaartsoord vlak aan de grens. Vanuit Aartselaar rijden we er ongeveer anderhalf uur.",
      "Rond de stad liggen dorpen als **Wiers, Callenelle, Bury, Roucourt en Brasménil**. Het landschap gaat van bos op de heuvelrug bij Bon-Secours naar **lage, natte weiden** in de vlakte richting de Schelde, die deel uitmaakt van het natuurpark van de Scheldevlakte.",
    ],
    bouw: {
      kop: "Een stad aan de bosrand en dorpen in de natte vlakte",
      alineas: [
        "In het centrum van Péruwelz en in Bon-Secours staan veel **oudere rijwoningen en burgerhuizen**, vaak met een kelder. Wie zo'n woning grondig vernieuwt, brengt **nieuw pleisterwerk en een nieuwe vloer aan in een huis met koele, vochtige muren**. De technieker stelt de droger dan in op een streefwaarde in plaats van op het maximum, zodat de pleister niet scheurt.",
        "In **Wiers en de andere dorpen in de vlakte** raakt de grond in de winter verzadigd. Een gelijkvloers of een kelder blijft er **koud, ook als het bouwvocht weg is**. Breng de ruimte daar eerst op temperatuur, want een condensdroger heeft meer dan 15 °C nodig om goed te werken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een burgerhuis dat volledig vernieuwd wordt**: 70 liter per dag per verdieping, met een hygrostaat die op een streefwaarde ingesteld wordt." },
      { key: "teddh30", waarom: "**Voor een koud gelijkvloers in de natte vlakte**: deze kachel van 30 kW brengt de ruimte op temperatuur, zodat de droger rendement haalt. Vraagt een aansluiting op 400 V." },
      { key: "ttv4500", waarom: "Blaast langs **de vochtige muren van een woning met kelder**, zodat de luchtlaag tegen het oppervlak niet verzadigd blijft." },
      { key: "ttk170", waarom: "Voor **een gerenoveerde badkamer of zolderkamer**: 50 liter per dag en compact genoeg voor de smalle trap van een rijwoning." },
    ],
    levering: {
      kop: "Leveren in Péruwelz: over de A8 tot voorbij Leuze",
      alinea:
        "De rit duurt ongeveer anderhalf uur, over de A8 en vanaf Leuze naar het zuiden. U kiest een leverdatum bij de reservatie, waarna we de levering **op afspraak** met u vastleggen. De technieker plaatst de toestellen per ruimte, stelt de hygrostaat in en noteert het vocht in muur en vloer. In de steile straten naar Bon-Secours helpt het als u **een plaats vrijhoudt om te laden**.",
    },
    afhalen: {
      kop: "Afhalen vanuit Péruwelz: anderhalf uur per rit",
      alinea:
        "Aartselaar ligt **ongeveer anderhalf uur rijden** van Péruwelz, en u rijdt die weg heen en terug om het toestel te halen en nog eens om het terug te brengen. Laat u leveren, dan zetten wij de toestellen in de ruimte waar ze moeten staan en halen we ze op zodra de meting in orde is.",
    },
    buren: ["antoing", "leuze-en-hainaut", "beloeil", "bernissart"],
    faq: [
      {
        q: "Mijn woning in Wiers blijft vochtig, ook na de renovatie. Ligt dat aan de droger?",
        a: "Meestal niet. In de natte vlakte rond Wiers kan vocht uit de grond blijven optrekken in muren zonder vochtkering. Een droger haalt het bouwvocht eruit, maar optrekkend vocht stopt pas met een ingreep in de muur. De technieker meet bij de plaatsing waar het vocht vandaan komt.",
      },
      {
        q: "Kan nieuw pleisterwerk scheuren door een bouwdroger?",
        a: "Als het te snel droogt, wel. Daarom stelt de technieker de hygrostaat in op een streefwaarde in plaats van op het maximum, zodat de ruimte geleidelijk droogt. Houd u voor de eerste dagen na het pleisteren ook aan de droogtijd die uw stukadoor opgeeft.",
      },
      {
        q: "Leveren jullie ook in Callenelle, Roucourt en Bon-Secours?",
        a: "Ja, de hele gemeente Péruwelz ligt binnen ons leveringsgebied, ook de straten op de heuvel bij de basiliek. Meld een smalle of steile toegang bij de reservatie, dan houdt de technieker er rekening mee.",
      },
      {
        q: "Hoe voer ik het water af als er geen putje in de ruimte is?",
        a: "De droger heeft een afvoerslang die naar een putje, een gootsteen of een douche kan lopen. Ligt zo'n afvoer te ver, dan vangt het reservoir het water op en maakt u het af en toe leeg. U kunt er ook een condenspomp bij huren, die het water naar een hoger gelegen afvoer pompt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "moeskroen",
    title: "Bouwdroger huren Moeskroen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Moeskroen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Moeskroen",
    kicker: "Henegouwen · textielstad tussen Kortrijk en Rijsel",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Moeskroen, in het Frans **Mouscron**, ligt tussen Kortrijk, Menen en de Franse grens bij Roubaix en Tourcoing. Samen met Herseeuw, Dottenijs en Lowingen vormt het een stad die groeide dankzij de **textielnijverheid**. U ziet dat nog aan de lange straten met rijwoningen en de oude fabriekshallen daartussen.",
      "Vanuit ons magazijn in Aartselaar zijn we **ruim een uur** onderweg naar Moeskroen. Moeskroen is een gemeente met taalfaciliteiten, en onze reservatie, bevestiging en uitleg op de werf zijn in het Nederlands. Hebt u liever contact in het Frans? Mail of bel ons gerust.",
    ],
    bouw: {
      kop: "Arbeidershuizen en oude fabriekspanden",
      alineas: [
        "Een **typische Moeskroense woning** is een smalle rijwoning, gebouwd voor de arbeiders van de weverijen en spinnerijen. Veel van die huizen hebben volle bakstenen muren zonder spouw, een kelder onder de voorkamer en een achterbouw die later is aangezet. Bij een renovatie komen er nieuw pleisterwerk en een nieuwe chape bij, en dat vocht kan **alleen langs de binnenkant** weg.",
        "Een ander soort werf is de **herbestemming van een textielpand** tot lofts of kantoren. Daar zit het vocht in een grote betonvloer en dikke muren, in een volume waarin een kleine droger weinig uithaalt. Sluit de ruimte zo veel mogelijk af en werk per zone met **één zware droger en een ventilator**. Dat werkt beter dan vijf kleine toestellen verspreid over de hal.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smalle rijwoning in Herseeuw of het centrum**: compact genoeg voor een steile trap en geschikt voor een slaapkamer met vers pleisterwerk. Hij haalt tot 50 liter per dag uit de lucht." },
      { key: "ttk650", waarom: "**Voor een omgebouwd textielpand** met een hoog plafond: 110 liter per dag en geschikt tot ongeveer 600 m³, waar een kleiner toestel tekortschiet." },
      { key: "radiaal2250", waarom: "Blaast gericht over een **nieuwe betonvloer in een loft of hal**, zodat de lucht aan het oppervlak niet verzadigd blijft." },
      { key: "teddh30", waarom: "Voor een **koude kelder of hal in de winter**: een condensdroger werkt pas goed boven ongeveer 15 °C. De kachel van 30 kW vraagt een krachtstroomaansluiting van 400 V." },
    ],
    levering: {
      kop: "Leveren in Moeskroen: via de E17 en Kortrijk",
      alinea:
        "We rijden **over de E17 tot voorbij Kortrijk** en zijn zo ruim een uur onderweg. U kiest bij de reservatie een leverdatum, en omdat Moeskroen in Wallonië ligt, spreken we het precieze moment met u af. De technieker zet de toestellen per verdieping of zone, legt de afvoerslang en **meet het vocht in muur en vloer** als vertrekpunt. In een straat met rijwoningen helpt een vrijgehouden plek voor de deur.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is een lange rit",
      alinea:
        "Vanuit Moeskroen rijdt u **ruim een uur** naar ons afhaalpunt in Aartselaar, en dat twee keer: bij het ophalen en bij het terugbrengen. Voor één kleine droger kan dat passen als u toch richting Antwerpen moet. Voor een volledige woning of een hal laat u beter leveren. Dan bepaalt de technieker ter plaatse hoeveel toestellen er nodig zijn.",
    },
    buren: ["menen", "kortrijk", "spiere-helkijn", "estaimpuis"],
    faq: [
      {
        q: "Kan ik in Moeskroen in het Nederlands geholpen worden?",
        a: "Ja. De site, de reservatie en de uitleg van de technieker zijn in het Nederlands. In Moeskroen, een gemeente met taalfaciliteiten, is dat voor veel klanten het eenvoudigst. Stelt u uw vraag liever in het Frans, dan kunt u ons mailen of bellen.",
      },
      {
        q: "Hoe droog ik een oud textielpand dat lofts wordt?",
        a: "Werk met afgesloten zones in plaats van de hele hal tegelijk. In een open ruimte met een hoog plafond verdunt elke droger zijn effect over een groot volume. We plaatsen per zone een zware droger en een ventilator en meten de betonvloer. Laat het restvocht voor de vloerafwerking door uw vloerlegger bevestigen.",
      },
      {
        q: "Waarom blijft de muur van mijn rijhuis vochtig na het pleisteren?",
        a: "Een volle bakstenen muur zonder spouw neemt veel vocht op en kan het alleen langs de binnenkant afgeven. Een droger in een ruimte met gesloten ramen trekt dat vocht eruit. Blijft onderaan de muur een zone nat na het drogen, dan kan het om opstijgend vocht gaan. Dat meet de technieker apart.",
      },
      {
        q: "Leveren jullie ook in Dottenijs en Lowingen?",
        a: "Ja, we leveren in alle deelgemeenten van Moeskroen: het centrum, Herseeuw, Dottenijs en Lowingen. Geef het volledige werfadres op bij de reservatie en kies een leverdatum. Het precieze levermoment spreken we daarna met u af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "komen-waasten",
    title: "Bouwdroger huren Komen-Waasten, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Komen-Waasten? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Komen-Waasten",
    kicker: "Henegouwen · de Leievallei tussen Wervik en Mesen",
    rit: { afstand: "circa 120 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Komen-Waasten, in het Frans **Comines-Warneton**, hoort bij Henegouwen maar ligt los van de rest van de provincie, tussen West-Vlaanderen en Frankrijk. **De Leie** vormt hier de grens met Frankrijk. Naast Komen en Waasten horen ook Houthem, Neerwaasten en Ploegsteert bij de gemeente.",
      "Komen-Waasten heeft taalfaciliteiten voor Nederlandstaligen, en wij werken hier in het Nederlands. Vanuit Aartselaar rijden we er **bijna anderhalf uur** over, via Kortrijk en Wervik.",
    ],
    bouw: {
      kop: "Lage grond langs de Leie, hoeves richting Ploegsteert",
      alineas: [
        "**Langs de Leie** staan veel woningen op lage grond. Een kelder of gelijkvloers kan daar na een natte winter lang vochtig blijven, en na een renovatie is dat vocht niet altijd alleen bouwvocht. De technieker meet bij de plaatsing en zegt wat een droger kan oplossen en wat niet.",
        "**Richting Ploegsteert en Mesen** wordt het landelijker, met hoeves, verspreide woningen en het Ploegsteertbos. Daar gaat het vaker om een verbouwde boerderij of een nieuwe woning met chape en pleisterwerk. Een oude hoeve met dikke muren is in de winter koud, en dan zetten we een **kachel naast de droger**. Anders verloopt het drogen te traag.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een koele kelder langs de Leie**: een adsorptiedroger blijft werken bij temperaturen waarbij een condensdroger nauwelijks nog vocht opvangt." },
      { key: "ttk350", waarom: "Voor een gerenoveerde woning in Komen of Waasten: 70 liter per dag en geschikt tot ongeveer 400 m³, met de afvoer naar een putje." },
      { key: "teddh30", waarom: "**Voor een verbouwde hoeve richting Ploegsteert**: dikke muren in een onverwarmde ruimte drogen pas vlot als de temperatuur stijgt. Reken op een aansluiting van 400 V." },
      { key: "ttv4500", waarom: "Houdt de lucht in beweging in een **lang gelijkvloers of een omgebouwde stal**, zodat er geen vochtige hoeken achterblijven. Hij verplaatst 4 500 m³ lucht per uur." },
    ],
    levering: {
      kop: "Leveren in Komen-Waasten: via Kortrijk en Wervik",
      alinea:
        "We rijden **over de E17 naar Kortrijk en dan langs de Leie** naar Wervik en Komen, samen bijna anderhalf uur. U kiest een leverdatum bij de reservatie; omdat Komen-Waasten in Wallonië ligt, leveren we op afspraak. De technieker plaatst de toestellen, legt de afvoer naar een putje of gootsteen en **noteert de beginmeting** van muur en vloer. Woont u buiten de kern, bijvoorbeeld op een hoeve, geef dan door hoe we er geraken.",
    },
    afhalen: {
      kop: "Afhalen vanuit de Westhoek loont zelden",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **bijna anderhalf uur** rijden van Komen-Waasten, aan de andere kant van Gent. Met het ophalen en het terugbrengen rijdt u die afstand vier keer. Afhalen kan, maar voor een kelder of een volledige woning is leveren de logische keuze.",
    },
    buren: ["wervik", "menen", "heuvelland", "mesen"],
    faq: [
      {
        q: "Leveren jullie in Komen-Waasten, ook al ligt het los van Henegouwen?",
        a: "Ja, ook daar. Dat Komen-Waasten los van de rest van de provincie ligt, maakt voor de levering niets uit. We rijden via Kortrijk en Wervik en komen in alle dorpen van de gemeente, van Houthem tot Ploegsteert.",
      },
      {
        q: "Mijn kelder vlak bij de Leie blijft vochtig. Helpt een droger?",
        a: "Een droger houdt de ruimte droog, maar als het grondwater hoog staat, komt er vocht bij zolang die oorzaak blijft. De technieker meet bij de plaatsing of het om bouwvocht gaat dat verdwijnt of om vocht van buitenaf. Daarna weet u wat u van de droger kunt verwachten.",
      },
      {
        q: "Werkt een bouwdroger in een koude, verbouwde hoeve?",
        a: "Een condensdroger werkt minder goed onder ongeveer 15 °C, en een hoeve met dikke muren is in de winter vaak kouder dan dat. Dan zetten we er een elektrische bouwkachel bij, of kiezen we een adsorptiedroger die ook bij lage temperatuur blijft drogen.",
      },
      {
        q: "Gaat de uitleg bij de plaatsing in het Nederlands?",
        a: "Ja, de technieker legt in het Nederlands uit hoe de toestellen werken, waar de afvoer loopt en wanneer we komen meten en ophalen. Hebt u een vraag die u liever in het Frans stelt, mail of bel ons dan gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "estaimpuis",
    title: "Bouwdroger huren Estaimpuis, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Estaimpuis? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Estaimpuis",
    kicker: "Henegouwen · grensdorpen tegen Roubaix",
    rit: { afstand: "circa 115 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Estaimpuis ligt tussen Moeskroen en Doornik, **tegen de Franse grens** bij Roubaix. Naast Estaimpuis zelf horen Néchin, Leers-Nord, Estaimbourg, Bailleul, Évregnies en Saint-Léger bij de gemeente. Door de gemeente loopt **het Spierekanaal** richting de Schelde.",
      "Naast de oude dorpskernen staan er ook nieuwere verkavelingen. Vanuit Aartselaar zijn we **bijna anderhalf uur** onderweg naar Estaimpuis. Overlegt u de planning liever in het Frans? Bel of mail ons gerust.",
    ],
    bouw: {
      kop: "Verkavelingen en oude huizen langs het kanaal",
      alineas: [
        "**In de verkavelingen** gaat het meestal om nieuwbouw of een grondige verbouwing, met een chape die droog moet zijn voor de tegelzetter of de parketlegger. Een nieuwe woning bevat bij oplevering veel bouwvocht, en een strakke planning laat geen maanden toe om dat vanzelf te laten verdwijnen. **Een droger met een ventilator** versnelt dat.",
        "**Langs het Spierekanaal en in de oude kernen** staan bakstenen dorpswoningen en hoeves. Een kelder kan daar na een natte periode vochtig worden, en dan kijkt de technieker eerst waar het vocht vandaan komt. Bouwvocht verdwijnt met een droger. Vocht dat van onderuit of van buiten blijft komen, vraagt een andere oplossing.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een verkaveling**: 70 liter per dag en geschikt tot ongeveer 400 m³, genoeg voor een gelijkvloers met verse chape." },
      { key: "radiaal2250", waarom: "**Versnelt het drogen van een nieuwe chape**: de radiaalventilator blaast lucht gericht over het oppervlak, waar het vocht vrijkomt." },
      { key: "ttk170", waarom: "Voor een badkamer of een kamer in een dorpswoning in Bailleul of Saint-Léger: compact en zuinig, met 0,75 kW op een gewoon stopcontact." },
      { key: "revolution", waarom: "**Voor een kelder in een oude woning langs het kanaal**: in een koele, vochtige ruimte blijft een adsorptiedroger zijn werk doen." },
    ],
    levering: {
      kop: "Leveren in Estaimpuis: via Kortrijk en Moeskroen",
      alinea:
        "We rijden **via de E17 en Kortrijk**, langs Moeskroen naar Estaimpuis. U kiest bij de reservatie een leverdatum, waarna we het levermoment met u afspreken. De technieker plaatst droger en ventilator, legt de afvoer in een putje en **meet de chape of de muur** voor hij vertrekt. Bij nieuwbouw moet er een werfkast of een gewoon stopcontact beschikbaar zijn.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: reken op een halve dag",
      alinea:
        "Vanuit Estaimpuis rijdt u **bijna anderhalf uur** naar ons afhaalpunt, en bij het terugbrengen nog eens. Dat loont alleen als u toch in de buurt van Antwerpen moet zijn. Moet een chape op een vaste datum droog zijn, laat ons dan leveren en meten.",
    },
    buren: ["moeskroen", "spiere-helkijn", "pecq"],
    faq: [
      {
        q: "Wanneer mag de parketlegger op mijn nieuwe chape in Néchin?",
        a: "Dat bepaalt het restvocht in de chape, niet het aantal weken. Voor parket geldt een strengere grenswaarde dan voor tegels. Een droger en een ventilator versnellen het drogen, en de technieker meet bij het ophalen opnieuw. Laat uw parketlegger de eindwaarde bevestigen voor hij begint.",
      },
      {
        q: "Waar komt het vocht in een nieuwe woning vandaan?",
        a: "Uit de chape, het pleisterwerk, het metselwerk en het beton. Al dat water moet na de bouw nog uit de woning. Zonder droger komt het vrij in de maanden na de oplevering, vaak als condens op de ramen of als schimmel achter de kasten.",
      },
      {
        q: "Wat als de kelder van mijn oude woning bij het Spierekanaal vochtig blijft?",
        a: "Dan meet de technieker eerst of het om bouwvocht gaat of om vocht dat van buiten of van onderuit komt. Een droger houdt de kelder bruikbaar en haalt het bouwvocht weg. Blijft er water binnenkomen, dan moet u die oorzaak apart laten aanpakken.",
      },
      {
        q: "Kan ik de planning in het Frans afspreken?",
        a: "Dat kan. Hebt u een vraag over de leverdatum of de toegang tot de werf, dan mag u ons in het Frans mailen of bellen. De site, de reservatie en de bevestiging zijn in het Nederlands.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "mont-de-l-enclus",
    title: "Bouwdroger huren Mont-de-l'Enclus, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Mont-de-l'Enclus? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Mont-de-l'Enclus",
    kicker: "Henegouwen · de Waalse kant van de Kluisberg",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "Mont-de-l'Enclus ligt op de Waalse kant van **de Kluisberg**; de andere kant hoort bij het Vlaamse Kluisbergen. De gemeente bestaat uit **Amougies, Anserœul, Orroir en Russeignies**, tussen Ronse en de Scheldevallei.",
      "Het is een landelijke gemeente met verspreide woningen, hoeves en vakantiehuizen in het groen. Via Gent en Oudenaarde rijden we er vanuit Aartselaar in **ruim een uur** naartoe.",
    ],
    bouw: {
      kop: "Hoeves op de helling en natte grond onderaan",
      alineas: [
        "**Op de flanken van de Kluisberg** worden oude hoeves en woningen verbouwd tot gezinswoning of vakantiehuis. Bakstenen muren van een halve meter dik en een vloer zonder isolatie houden lang vocht vast. Na het pleisteren en een nieuwe chape duurt het drogen daardoor **langer dan in een nieuwbouw**, en dat zeggen we u vooraf.",
        "Bij een huis dat **tegen de helling** staat, loopt regenwater naar de achtergevel, en een muur die half in de grond zit, blijft dan vochtig. Lager, richting Orroir en de Schelde, is de grond natter. In beide gevallen meet de technieker eerst **of het om bouwvocht gaat of om vocht van buiten**, voor hij toestellen plaatst.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een hoeve die volledig verbouwd wordt**: 110 liter per dag en geschikt tot ongeveer 600 m³, ook voor een schuur die woonruimte wordt." },
      { key: "teddh30", waarom: "Een **oude hoeve is in de winter koud** binnen. Met de kachel erbij blijft de droger boven de temperatuur waarbij hij goed werkt. Er is wel krachtstroom van 400 V nodig." },
      { key: "ttv4500", waarom: "Tegen een **dikke muur die half in de helling zit**: de ventilator ververst de vochtige lucht aan het oppervlak, zodat de muur gelijkmatiger droogt." },
      { key: "ttk170", waarom: "Voor een vakantiehuis of een kamer met nieuw pleisterwerk: compact en makkelijk naar de verdieping te dragen." },
    ],
    levering: {
      kop: "Leveren in Mont-de-l'Enclus: via Oudenaarde en Kluisbergen",
      alinea:
        "We rijden **via Gent en Oudenaarde** naar de Kluisberg en zijn ruim een uur onderweg. Op de smalle, steile wegen rond de top is een beschrijving van de toegang welkom, vooral bij een hoeve aan het eind van een veldweg. U kiest bij de reservatie een leverdatum en we leveren op afspraak. De technieker plaatst de toestellen per ruimte, legt de afvoer en **meet muur en vloer** bij de start.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is ruim een uur rijden",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ruim een uur** van de Kluisberg. Een kleine droger past in een gewone wagen, maar reken op twee keer heen en terug. Voor een hoeve met meerdere ruimtes is leveren eenvoudiger: dan stemt de technieker het aantal toestellen ter plaatse af.",
    },
    buren: ["kluisbergen", "ronse", "celles", "frasnes-lez-anvaing"],
    faq: [
      {
        q: "Hoe lang duurt het drogen van een verbouwde hoeve op de Kluisberg?",
        a: "Langer dan bij een nieuwbouw, omdat dikke bakstenen muren en een ongeïsoleerde vloer veel vocht vasthouden. Reken eerder op weken dan op dagen. De technieker meet bij de start en opnieuw bij het ophalen. Zo ziet u hoe het vocht daalt, en uw schilder beslist of het pleisterwerk klaar is.",
      },
      {
        q: "Mijn huis staat tegen de helling en de achtermuur blijft nat. Wat nu?",
        a: "Dan komt het vocht waarschijnlijk van buiten, uit de grond tegen de muur. Een droger haalt het bouwvocht weg en houdt de ruimte bruikbaar, maar zolang de muur niet beschermd is, komt er nieuw vocht bij. De technieker meet dat en zegt u wat u kunt verwachten.",
      },
      {
        q: "Raken jullie met een bestelwagen tot bij een afgelegen hoeve?",
        a: "Meestal wel, ook via smalle veldwegen. Geef bij de reservatie door hoe de toegang is, of er een steile oprit is en waar we kunnen stoppen. Dan weet de technieker vooraf welke weg hij neemt en hoe ver hij de toestellen moet dragen.",
      },
      {
        q: "Leveren jullie in Amougies, Orroir en Russeignies?",
        a: "Ja, we leveren in alle dorpen van Mont-de-l'Enclus, aan beide kanten van de heuvel. Ook in Kluisbergen en Ronse, net over de taalgrens, komen we langs. Geef bij de reservatie het volledige adres en de toegang tot de werf door.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "leuze-en-hainaut",
    title: "Bouwdroger huren Leuze-en-Hainaut, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Leuze-en-Hainaut? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Leuze-en-Hainaut",
    kicker: "Henegouwen · aan de Dender tussen Aat en Doornik",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Leuze-en-Hainaut ligt **aan de Dender**, halfweg tussen Aat en Doornik. Rond het stadje met zijn collegiale kerk liggen dorpen als Blicquy, Pipaix, Tourpes, Thieulain, Grandmetz en Gallaix, in een open landbouwstreek.",
      "In en rond het centrum staan oudere rij- en stadswoningen, daarbuiten **hoeves, dorpswoningen en nieuwe verkavelingen**. Vanuit Aartselaar zijn we ruim een uur onderweg naar Leuze. Wilt u de planning in het Frans bespreken? U kunt ons daarvoor gerust bellen of mailen.",
    ],
    bouw: {
      kop: "Een stadje aan de Dender en hoeves op de leem",
      alineas: [
        "**In het centrum, dicht bij de Dender**, staan oudere stadswoningen en voormalige werkplaatsen met kelders. Waar de grond laag ligt, kan een kelder na een natte periode vochtig zijn, en na een verbouwing is niet al dat vocht bouwvocht. De technieker meet daarom eerst en zegt welk deel een droger kan wegnemen.",
        "**In de dorpen** gaat het vaker om een verbouwde hoeve of een nieuwe woning. Leemgrond houdt water lang vast, waardoor een kelder in aanbouw traag droogt, en een renovatie met dikke oude muren vraagt geduld. Met een droger per afgesloten ruimte en de ramen dicht blijft de planning voor de vloerder of de schilder haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een stadswoning in Leuze-centrum** die gerenoveerd wordt: 70 liter per dag en geschikt tot ongeveer 400 m³, met de afvoer naar een putje." },
      { key: "revolution", waarom: "**Voor een kelder dicht bij de Dender**: koel en vochtig, en daar blijft een adsorptiedroger werken waar een condensdroger vertraagt." },
      { key: "ttk650", waarom: "Voor een **verbouwde hoeve in Blicquy of Pipaix** met een groot volume: 110 liter per dag en geschikt tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast gericht over een **nieuwe chape in een verkavelingswoning**, zodat de vloer sneller klaar is voor tegels of parket." },
    ],
    levering: {
      kop: "Leveren in Leuze: via Brussel en de A8",
      alinea:
        "We rijden **via de Brusselse ring en de A8** naar Leuze en zijn ruim een uur onderweg. U kiest een leverdatum bij de reservatie, en het exacte levermoment spreken we met u af. De technieker plaatst de toestellen, legt de afvoer in een putje of gootsteen en **meet het vocht in muur en vloer** bij de start. Geef bij een hoeve door waar we kunnen laden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur per rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ruim een uur van Leuze**, aan de andere kant van Brussel. Voor één toestel kan afhalen passen, vooral als u toch naar Antwerpen moet. Voor een kelder of een volledige woning laat u ons beter leveren, dan meet de technieker meteen mee.",
    },
    buren: ["aat", "beloeil", "peruwelz", "frasnes-lez-anvaing"],
    faq: [
      {
        q: "Is een vochtige kelder in Leuze bij de Dender altijd bouwvocht?",
        a: "Nee. Na een verbouwing zit er bouwvocht in vers pleisterwerk of beton, maar een kelder op lage grond bij de rivier kan ook vocht van buiten krijgen. De technieker meet bij de plaatsing welk deel waar vandaan komt, zodat u weet wat de droger kan wegnemen.",
      },
      {
        q: "Waarom droogt een kelder in aanbouw op leemgrond zo traag?",
        a: "Leem laat water slecht door, dus regen- en grondwater blijven langer in en rond de put staan. Zodra de ruwbouw dicht is, haalt een droger met voldoende capaciteit het vocht uit de lucht en de wanden. Zo hoeft de afwerking niet maanden te wachten.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een verbouwde hoeve in Pipaix?",
        a: "Dat hangt af van het volume en het aantal ruimtes. Meestal plaatsen we één droger per afgesloten ruimte en een ventilator waar een nieuwe chape ligt. De calculator op de site rekent in kubieke meter, en de technieker stemt het ter plaatse af op wat hij meet.",
      },
      {
        q: "Wie bepaalt wanneer de toestellen weer opgehaald worden?",
        a: "De meting. Bij de plaatsing noteert de technieker het vochtgehalte, en bij het ophalen meet hij opnieuw. Is het op de afgesproken datum nog niet droog genoeg voor uw vloerder of schilder, dan spreken we samen een verlenging af.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "thuin",
    title: "Bouwdroger huren Thuin, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Thuin? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Thuin",
    kicker: "Henegouwen · bovenstad en Samberkade",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Thuin ligt op **een rotsrug waar de Biesmelle in de Samber uitmondt**. Bovenaan staat het belfort, dat op de werelderfgoedlijst van UNESCO staat. Op de steile flank liggen de **hangende tuinen**, smalle terrassen met stenen steunmuren die van de bovenstad naar de rivier afdalen.",
      "Onderaan ligt de benedenstad, met de oude schippersbuurt langs de kade. Ook Gozée, met de ruïnes van de abdij van Aulne, en dorpen als Ragnies, Biercée en Thuillies horen bij de gemeente. Ons magazijn in Aartselaar ligt op **ruim een uur** rijden.",
    ],
    bouw: {
      kop: "Huizen tegen de rots en huizen aan de kade",
      alineas: [
        "In de bovenstad staan veel woningen **tegen de helling**. Aan de bergkant zit rots of aarde tegen de muur, en na een natte periode trekt dat vocht naar binnen. Na een renovatie wilt u weten welk deel bouwvocht is en welk deel uit de helling komt. **De technieker meet dat** bij de plaatsing.",
        "Aan de Samber ligt de grond laag. Oudere huizen aan de kade hebben vaak **geen vochtkering** en een koud gelijkvloers. Na een renovatie droogt een dikke muur van natuursteen of baksteen traag. Een ventilator naast de droger houdt de lucht langs die muur in beweging, zodat het vocht sneller vrijkomt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning in de bovenstad die u verdieping per verdieping renoveert**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een kelder tegen de rots**: deze adsorptiedroger blijft ook in een koude ruimte vocht uit de lucht halen." },
      { key: "ttv4500", waarom: "Blaast 4 500 m³ lucht per uur langs een dikke stenen muur aan de kade, zodat de vochtige lucht niet tegen de wand blijft hangen." },
      { key: "teddh20", waarom: "Warmt een onverwarmd gelijkvloers aan het water eerst op tot boven 15 °C, want pas dan werkt een condensdroger goed. Sluit hem aan op 400 V." },
    ],
    levering: {
      kop: "Leveren in Thuin: via Brussel en Charleroi",
      alinea:
        "Van Aartselaar naar Thuin rijden we **ruim een uur**, via de Brusselse ring en Charleroi. Bij de reservatie kiest u een leverdatum; het uur spreken we met u af, want in Wallonië leveren we op afspraak. In de bovenstad zijn de straten **steil en smal**. Meld vooraf of de bestelwagen tot aan uw deur kan, dan neemt de technieker een steekkar mee.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar kost u vanuit Thuin een halve dag",
      alinea:
        "Heen en terug naar ons afhaalpunt rijdt u **ruim twee uur**, zonder file. Dat loont zelden. Bij levering plaatst de technieker de toestellen en meet hij meteen hoe nat de muren zijn. Bij een stenen huis aan de Samber is dat een nuttig vertrekpunt.",
    },
    buren: ["lobbes", "ham-sur-heure-nalinnes", "montigny-le-tilleul", "beaumont"],
    faq: [
      {
        q: "Mijn huis in de bovenstad ligt tegen de helling. Helpt een droger daar?",
        a: "Voor bouwvocht na een renovatie wel. Komt het vocht na elke regenbui terug in de muur aan de bergkant, dan komt het uit de helling. Dat lost een droger niet blijvend op. De technieker meet bij de plaatsing met welk van de twee u te maken hebt.",
      },
      {
        q: "Kan de bestelwagen tot in de smalle straten van de bovenstad?",
        a: "Meestal wel, maar niet overal tot aan de voordeur. Beschrijf bij de reservatie hoe steil en smal uw straat is. Dan brengt de technieker een steekkar mee en weet hij vooraf waar hij kan stoppen om uit te laden.",
      },
      {
        q: "Hoe lang duurt de rit van Aartselaar naar Thuin?",
        a: "Reken op ruim een uur, en meer in de spits rond Brussel en Charleroi. Bij de reservatie legt u de leverdatum vast. Het juiste uur spreken we daarna met u af, zodat u niet de hele dag thuis hoeft te blijven.",
      },
      {
        q: "Hoe droog ik een oud huis aan de Samberkade na een renovatie?",
        a: "Houd ramen en deuren dicht, zet een droger per verdieping en een ventilator bij de natste muur. Een oude stenen muur zonder vochtkering geeft zijn water traag af. Een vochtmeting bij de start geeft u een vergelijkingspunt voor later.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "lobbes",
    title: "Bouwdroger huren Lobbes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Lobbes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Lobbes",
    kicker: "Henegouwen · de abdijkerk aan de Samber",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Lobbes ligt **aan de Samber**, tussen Thuin en Merbes-le-Château. Boven de kern staat de **Sint-Ursmaruskerk**, de vroegere kerk van een middeleeuwse abdij, met een oude crypte.",
      "Bij de gemeente horen ook Mont-Sainte-Geneviève, Sars-la-Buissière en Bienne-lez-Happart. Dat zijn kleinere dorpen met stenen hoeves en nieuwere woningen. Ons magazijn in Aartselaar ligt **ruim een uur** van Lobbes.",
    ],
    bouw: {
      kop: "Rijwoningen in het dal, hoeves op de hoogte",
      alineas: [
        "In de kern staan **oudere rijwoningen** dicht bij het spoor en de rivier. Vaak hebben ze een kelder die vochtig wordt bij hoog grondwater, en een gelijkvloers zonder vochtkering. Na een nieuwe badkamer of keuken volstaat meestal één compact toestel per ruimte, met de deur dicht.",
        "Buiten de kern worden **hoeves en bijgebouwen** tot woning verbouwd. Dat betekent een nieuwe vloerplaat, chape en veel pleisterwerk in een groot volume met dikke muren. Daar zet u een groot toestel samen met een ventilator die laag over de vloer blaast. Zo is de chape sneller klaar voor de vloerder.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een badkamer of keuken in een rijwoning**: compact, 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
      { key: "ttk650", waarom: "Voor **een verbouwde stal of schuur**: 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Deze radiaalventilator blaast laag en gericht over een verse chape, waar in een verbouwde hoeve het meeste water zit." },
      { key: "revolution", waarom: "Voor **een koude kelder dicht bij de rivier**. Daar verliest een condensdroger rendement, deze adsorptiedroger niet." },
    ],
    levering: {
      kop: "Leveren in Lobbes: via Charleroi of Binche",
      alinea:
        "Tot in Lobbes rijden we **ruim een uur**, via Charleroi of via de E42 en Binche, afhankelijk van het verkeer. U kiest bij de reservatie een leverdatum, en het uur spreken we met u af. De technieker zet de toestellen per droogzone, legt de afvoerslang en **meet het vocht in muur en vloer** voor hij vertrekt.",
    },
    afhalen: {
      kop: "Zelf afhalen: ruim twee uur rijden voor één toestel",
      alinea:
        "Heen en terug naar Aartselaar rijdt u **ruim twee uur**. Voor een volledige hoeve of woning is levering de logische keuze. Moet u toch richting Antwerpen, dan kunt u een los toestel zelf ophalen.",
    },
    buren: ["thuin", "merbes-le-chateau", "anderlues", "binche"],
    faq: [
      {
        q: "Hoeveel toestellen vraagt een hoeve die tot woning verbouwd wordt?",
        a: "Dat hangt af van het volume en van hoeveel nat werk er gebeurd is. Reken op een groot toestel per open ruimte en een ventilator waar de nieuwe chape ligt. Geef bij de reservatie de oppervlakte en de hoogte door, dan stellen we de opstelling vooraf samen.",
      },
      {
        q: "Mijn kelder in Lobbes is vochtig na een natte winter. Is dat bouwvocht?",
        a: "Waarschijnlijk niet. Een kelder dicht bij de Samber krijgt bij hoog grondwater vocht van buiten, en dat komt terug zodra het toestel weg is. Een droger houdt de ruimte bruikbaar. De meting toont hoe diep het vocht in de muur zit.",
      },
      {
        q: "Rijden jullie ook naar Sars-la-Buissière en Bienne-lez-Happart?",
        a: "Ja, we leveren in alle deelgemeenten van Lobbes, ook buiten de kern. Ligt uw hoeve aan een onverharde oprit of een smalle landweg, meld dat dan bij de reservatie. Dan weet de technieker vooraf waar hij kan uitladen.",
      },
      {
        q: "Moet ik de droger elke dag leegmaken?",
        a: "Nee. De technieker sluit een condensslang aan en legt die naar een putje, een gootsteen of naar buiten. Zo blijft het toestel draaien terwijl u op het werk bent. De ingebouwde hygrostaat schakelt het terug zodra de ingestelde vochtigheid bereikt is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "merbes-le-chateau",
    title: "Bouwdroger huren Merbes-le-Château, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Merbes-le-Château? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Merbes-le-Château",
    kicker: "Henegouwen · Samberdorpen voor de grens",
    rit: { afstand: "circa 105 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Merbes-le-Château is **een landelijke gemeente aan de Samber**, tussen Lobbes en Erquelinnes. Ze bestaat uit vier dorpen: Merbes-le-Château, **Labuissière, Fontaine-Valmont en Merbes-Sainte-Marie**, elk met een eigen kern van oude stenen huizen.",
      "In het dal lopen de rivier en het spoor. Daarboven liggen akkers, weiden en hoeves, en een paar kilometer verder begint Frankrijk. Vanuit Aartselaar rijden we **bijna anderhalf uur** tot in Merbes.",
    ],
    bouw: {
      kop: "Dorpshuizen in steen en lage grond aan de Samber",
      alineas: [
        "De oude **dorpshuizen in natuursteen en baksteen** hebben dikke muren die veel water vasthouden. Na een renovatie met kalkpleister of een nieuwe vloer droogt zo'n muur traag. Zet de hygrostaat op een streefwaarde en niet op het maximum. Droogt het pleisterwerk te snel, dan kan het scheuren.",
        "Bij de Samber ligt de grond lager. Een kelder of gelijkvloers wordt daar na een natte periode vochtiger dan hogerop. **Een adsorptiedroger** houdt zo'n koude ruimte droog. Komt het water van buiten, dan zegt de technieker u dat drogen alleen niet volstaat.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpshuis dat u per verdieping opknapt**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor **een koude kelder in het Samberdal**: de adsorptiedroger blijft ook onder 15 °C vocht opnemen." },
      { key: "ttv4500", waarom: "Houdt de lucht langs een dikke stenen muur in beweging, zodat die gelijkmatig droogt en geen hoek nat blijft." },
      { key: "teddh30", waarom: "**Voor een grote, onverwarmde hoeve in de winter**: 30 kW om het volume op te warmen voor de droger begint. Vraagt krachtstroom (400 V)." },
    ],
    levering: {
      kop: "Leveren in Merbes-le-Château: een lange rit, goed voorbereid",
      alinea:
        "Merbes ligt op **bijna anderhalf uur rijden** van ons magazijn, via Brussel en de E42 richting Binche. U kiest een leverdatum bij de reservatie, en het precieze uur leggen we samen vast. De technieker plaatst de toestellen, stelt de hygrostaat in en meet het vocht. Zo staat alles bij de eerste plaatsing goed.",
    },
    afhalen: {
      kop: "Afhalen: reken op bijna drie uur heen en terug",
      alinea:
        "Vanuit Merbes rijdt u **bijna drie uur** heen en terug naar ons afhaalpunt in Aartselaar. Dat is zelden de moeite. Levering spaart u die tijd, en u krijgt er de vochtmeting bij.",
    },
    buren: ["lobbes", "erquelinnes", "estinnes", "binche"],
    faq: [
      {
        q: "Komen jullie vanuit Aartselaar tot in Merbes-le-Château?",
        a: "Ja, al is het met bijna anderhalf uur rijden een lange rit. Daarom bereiden we de levering goed voor. U kiest een leverdatum, we spreken een uur af en de technieker plaatst alles in één keer.",
      },
      {
        q: "Scheurt nieuwe kalkpleister als ik te snel droog?",
        a: "Dat kan. Kalkpleister op een oude stenen muur moet gelijkmatig uitharden. Daarom zet de technieker de hygrostaat op een streefwaarde en niet op het maximum, en richt hij de ventilator niet recht op vers pleisterwerk. Zo beperkt u het risico op krimpscheuren.",
      },
      {
        q: "Heb ik voor de grote kachel een speciale aansluiting nodig?",
        a: "Ja. Beide kachels, van 20 en van 30 kW, werken op 400 V. Is er op de hoeve geen krachtstroom, dan is een adsorptiedroger een beter idee, want die werkt ook in een koude ruimte. Vermeld bij de reservatie welke aansluiting er is.",
      },
      {
        q: "Kunnen jullie ook naar Fontaine-Valmont en Merbes-Sainte-Marie?",
        a: "Ja, alle vier de dorpen van de gemeente horen bij ons leveringsgebied. Ligt uw hoeve aan een smalle landweg of rond een binnenkoer, geef dan vooraf door waar de technieker kan stoppen. Dan verloopt de plaatsing vlot.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "erquelinnes",
    title: "Bouwdroger huren Erquelinnes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Erquelinnes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Erquelinnes",
    kicker: "Henegouwen · grensstad aan de Samber",
    rit: { afstand: "circa 110 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Erquelinnes ligt **op de Franse grens**, waar de Samber België binnenstroomt. Aan de overkant ligt het Franse Jeumont. Het **grensstation** aan de spoorlijn naar Parijs bepaalde lang het dorp, met douane, spoorpersoneel en de woningen die daarbij hoorden.",
      "Rond de kern liggen Grand-Reng, Hantes-Wihéries, Montignies-Saint-Christophe en Solre-sur-Sambre: landelijke dorpen met hoeves en stenen huizen. In Solre staat een **middeleeuwse burcht**. Naar Erquelinnes rijden we vanuit Aartselaar ongeveer anderhalf uur.",
    ],
    bouw: {
      kop: "Spoorwoningen aan de rivier en hoeves op de grens",
      alineas: [
        "In de kern staan **rijwoningen uit de tijd van het spoor en de douane**, dicht bij de Samber. Veel ervan worden nu grondig gerenoveerd. Met een kelder onder de voorkamer en een gelijkvloers zonder vochtkering zit er na de werken bouwvocht én grondvocht in de muur. De vochtmeting bij de start maakt dat onderscheid.",
        "In de dorpen gaat het vaker om **hoeves en grote stenen woningen** met hoge, koude ruimtes. In de winter haalt een condensdroger daar weinig water uit de lucht zolang de temperatuur laag blijft. Warm de ruimte dus eerst op en droog daarna.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning die volledig gerenoveerd wordt**: 70 liter per dag, één toestel per verdieping." },
      { key: "teddh20", waarom: "Voor **de koude achterkeuken of stal van een hoeve**: 20 kW om eerst op te warmen. Hij werkt op krachtstroom." },
      { key: "ttk650", waarom: "Voor een hoge, open ruimte in een stenen woning: 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast na een nieuwe chape laag over de vloer van een lange rijwoning, van voor naar achter." },
    ],
    levering: {
      kop: "Leveren in Erquelinnes: tot aan de grens",
      alinea:
        "Erquelinnes is **een van onze verste adressen**: we rijden er ongeveer anderhalf uur over. U kiest bij de reservatie een leverdatum. Omdat de rit lang is, leggen we het uur samen met u vast. De technieker plaatst de toestellen, legt de afvoerslang en meet het vocht, zodat alles bij de eerste plaatsing juist staat.",
    },
    afhalen: {
      kop: "Afhalen loont niet vanuit de grensstreek",
      alinea:
        "Naar Aartselaar en terug is het vanuit Erquelinnes **ongeveer drie uur rijden**. Dat is een halve werkdag voor één toestel. Kies liever voor levering: de meting bij de plaatsing geeft u meteen een beeld van hoe nat het huis is.",
    },
    buren: ["merbes-le-chateau", "beaumont"],
    faq: [
      {
        q: "Leveren jullie ook aan de Franse kant, in Jeumont?",
        a: "Voor een adres in Frankrijk neemt u best eerst contact met ons op, dan bekijken we wat mogelijk is. Erquelinnes en zijn deelgemeenten bedienen we wel. U kunt ook een toestel in Aartselaar afhalen, maar dat is een lange rit.",
      },
      {
        q: "Waarom droogt mijn hoeve in de winter zo traag?",
        a: "Een condensdroger haalt onder ongeveer 15 °C weinig water uit de lucht. In een onverwarmde stenen hoeve zakt de temperatuur in de winter ver daaronder. Een kachel brengt de ruimte eerst op temperatuur, daarna kan de droger zijn werk doen.",
      },
      {
        q: "Hoe ver ligt Erquelinnes van jullie magazijn?",
        a: "Ongeveer 110 kilometer, of anderhalf uur rijden via Brussel en Charleroi of Binche. U kiest een leverdatum, en het uur spreken we vooraf met u af. De technieker zorgt dat alles bij de eerste plaatsing goed staat.",
      },
      {
        q: "Kan ik iemand anders laten opendoen bij de levering?",
        a: "Ja, zolang die persoon weet welke ruimtes moeten drogen en waar de afvoer naartoe mag. De technieker legt uit hoe de toestellen werken en noteert de vochtwaarden, zodat u ze later kunt vergelijken.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "beaumont",
    title: "Bouwdroger huren Beaumont, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Beaumont? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Beaumont",
    kicker: "Henegouwen · de poort van de Botte du Hainaut",
    rit: { afstand: "circa 115 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Beaumont is **een klein stadje op een heuvel**. De **Salamandertoren** is een restant van de oude omwalling. Het stadje ligt aan de weg van Charleroi naar Chimay, aan de rand van de Botte du Hainaut, het smalle zuidelijke deel van de provincie.",
      "De gemeente is groot en landelijk, met dorpen als Barbençon, Leugnies, Solre-Saint-Géry, Strée en Thirimont. Tussen akkers en bossen staan **hoeves in natuursteen**. Vanuit Aartselaar is het ongeveer anderhalf uur rijden.",
    ],
    bouw: {
      kop: "Natuursteen, dikke muren en hoeves die woning worden",
      alineas: [
        "De oude huizen en hoeves rond Beaumont zijn vaak **in natuursteen** gebouwd. Zulke dikke muren nemen bij een renovatie met kalkpleister veel water op en geven het traag weer af. Wilt u afwerken, wacht dan op **een meting** en niet op de kalender.",
        "Een **schuur of stal die woonruimte wordt**, krijgt meestal een nieuwe vloer en nieuwe binnenwanden. Dat brengt veel water in een groot, hoog volume. Daar werken meerdere toestellen verspreid over de ruimte beter dan één groot toestel in het midden.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur met een hoge nok**: 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "ttv4500", waarom: "Blaast de vochtige luchtlaag weg van een dikke stenen muur, zodat de steen zijn water kan afgeven." },
      { key: "ttk350", waarom: "Voor een woonhuis in het stadje of een van de dorpen: 70 liter per dag, één toestel per verdieping." },
      { key: "teddh30", waarom: "Brengt een koude hoeve in de winter op temperatuur met 30 kW. Let op: hij werkt op 400 V." },
    ],
    levering: {
      kop: "Leveren in Beaumont: anderhalf uur rijden, één plaatsing",
      alinea:
        "Beaumont ligt op **ongeveer anderhalf uur rijden**, via Brussel en Charleroi naar het zuiden. U kiest bij de reservatie een leverdatum, en zoals overal in Wallonië leveren we op afspraak. De technieker plaatst de toestellen per zone en stelt de hygrostaat in voor een droging die enkele weken kan duren.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: drie uur rijden",
      alinea:
        "Heen en terug naar ons afhaalpunt bent u vanuit Beaumont **zo'n drie uur** onderweg. Dat is voor geen enkel toestel de moeite. Laat ons leveren en ophalen: u hoeft niet te rijden, en de vochtmeting bij de plaatsing krijgt u erbij.",
    },
    buren: ["thuin", "erquelinnes", "sivry-rance", "froidchapelle"],
    faq: [
      {
        q: "Hoe lang duurt het drogen van een stenen muur na een renovatie?",
        a: "Dat hangt af van de dikte van de muur, het materiaal en hoeveel water erin gekomen is. Een droger met een ventilator versnelt het. De technieker meet bij de start, zodat u later ziet hoeveel vocht er al uit is.",
      },
      {
        q: "Komen jullie tot in Beaumont en de Botte du Hainaut?",
        a: "Ja, al is het een van onze langere ritten. U kiest een leverdatum, we spreken samen een uur af, en de technieker zorgt dat alles bij de eerste plaatsing juist staat.",
      },
      {
        q: "Kan ik een droger en een kachel samen huren?",
        a: "Ja, en in een onverwarmde stenen hoeve in de winter raden we dat aan. De kachel brengt de ruimte boven 15 °C, waar de droger goed werkt. Vermeld bij de reservatie of er krachtstroom is, want beide kachels vragen 400 V.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een schuur die woning wordt?",
        a: "Meestal twee of drie, verdeeld over het volume, plus een ventilator over de nieuwe vloer. Eén toestel in het midden droogt vooral zijn eigen omgeving. Geef de oppervlakte en de nokhoogte door, dan berekenen we vooraf hoeveel toestellen u nodig hebt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sivry-rance",
    title: "Bouwdroger huren Sivry-Rance, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sivry-Rance? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sivry-Rance",
    kicker: "Henegouwen · het land van het rode marmer",
    rit: { afstand: "circa 130 km", tijd: "bijna twee uur" },
    intro: [
      "Sivry-Rance ligt **diep in de Botte du Hainaut**, tegen de Franse grens. Rance is bekend om **zijn rode marmer**, dat eeuwenlang in de groeven rond het dorp gewonnen werd. Het dorp heeft er een eigen marmermuseum voor.",
      "De gemeente bestaat uit Sivry, Rance, Grandrieu, Montbliart en Sautin: een landelijke streek van akkers, weiden en bos. De huizen zijn vaak oud en in steen. Vanuit Aartselaar rijden we er bijna twee uur over.",
    ],
    bouw: {
      kop: "Oude stenen huizen in een bosrijke streek",
      alineas: [
        "In een oud huis dat lang leeg heeft gestaan, blijven **de muren koud en vochtig**, ook in de zomer. Na een renovatie met pleisterwerk en een nieuwe vloer warmt u zo'n huis best eerst op. Anders haalt een condensdroger nauwelijks water uit de lucht.",
        "Bij een woning of hoeve aan de bosrand haalt verluchten weinig uit, want ook de buitenlucht is er vochtig. **Een droger in een gesloten ruimte** werkt los van het weer. Zo blijft de droging planbaar, ook in een natte herfst.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een huis dat lang leeg en koud heeft gestaan**: de adsorptiedroger blijft ook bij lage temperatuur werken." },
      { key: "teddh20", waarom: "Brengt een koude woonkamer of keuken eerst boven 15 °C, zodat een condensdroger er rendement haalt. Vraagt 400 V." },
      { key: "ttk350", waarom: "**Voor een renovatie per verdieping**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³, met afvoerslang." },
      { key: "radiaal2250", waarom: "Blaast na een nieuwe vloer in een oud stenen huis gericht over de chape." },
    ],
    levering: {
      kop: "Leveren in Sivry-Rance: een van onze verste ritten",
      alinea:
        "Sivry-Rance ligt op **bijna twee uur rijden** van Aartselaar. U kiest bij de reservatie een leverdatum; het uur van de levering spreken we vooraf met u af. De technieker zorgt dat alles bij de eerste plaatsing goed staat, want even langskomen om iets bij te stellen zit er op deze afstand niet in.",
    },
    afhalen: {
      kop: "Afhalen is vanuit Sivry-Rance zelden zinvol",
      alinea:
        "Naar Aartselaar en terug is **bijna vier uur rijden**. Moet u toch naar Antwerpen, dan kunt u een los toestel meenemen. In alle andere gevallen is levering de betere keuze: de toestellen blijven staan tot de meting zegt dat het droog is, en dan halen wij ze op.",
    },
    buren: ["beaumont", "froidchapelle", "chimay", "momignies"],
    faq: [
      {
        q: "Is Sivry-Rance niet te ver voor een levering vanuit Antwerpen?",
        a: "Het is een van onze verste ritten, bijna twee uur rijden. We leveren er wel, op een leverdatum die u zelf kiest en op een uur dat we samen afspreken. De technieker zet alles in één keer goed.",
      },
      {
        q: "Mijn huis heeft maanden leeg gestaan. Begin ik met verwarmen of met drogen?",
        a: "Begin met de kachel en zet de droger kort daarna aan. Een koude muur geeft zijn vocht traag af, en een condensdroger werkt slecht onder 15 °C. Zodra de ruimte warmer is, haalt de droger het vrijgekomen vocht uit de lucht.",
      },
      {
        q: "Werkt een droger als het buiten mistig en nat is?",
        a: "Ja, zolang ramen en deuren dicht blijven, want de droger werkt alleen met de lucht binnen. Open ramen in een natte herfst brengen juist vocht binnen. Wilt u kort verluchten, zet het toestel dan even uit.",
      },
      {
        q: "Hoe lang blijven de toestellen bij mij staan?",
        a: "Voor de periode die u bij de reservatie kiest. Zegt de vochtmeting dat het nog niet droog is, dan kunt u verlengen zonder dat de toestellen weg moeten. Bij een oud stenen huis houdt u daar best rekening mee.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "froidchapelle",
    title: "Bouwdroger huren Froidchapelle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Froidchapelle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Froidchapelle",
    kicker: "Henegouwen · aan de meren van de Eau d'Heure",
    rit: { afstand: "circa 125 km", tijd: "bijna twee uur" },
    intro: [
      "Froidchapelle ligt aan **de meren van de Eau d'Heure**, met de stuwdam van de Plate Taille. Het is een streek van water, bos en toerisme, met **vakantieparken, tweede verblijven en gîtes** tussen de dorpen.",
      "Ook Boussu-lez-Walcourt, Erpion, Fourbechies en Vergnies horen bij de gemeente, dorpen met oude hoeves en stenen huizen. Vanuit Aartselaar rijden we bijna twee uur tot aan de meren.",
    ],
    bouw: {
      kop: "Tweede verblijven en huizen die maanden dicht zijn",
      alineas: [
        "Een **vakantiewoning of tweede verblijf** staat een groot deel van het jaar dicht en onverwarmd. Bij het water en aan de bosrand is de lucht vochtig, en dat vocht slaat neer op koude muren. U merkt het aan een muffe geur, schimmel achter kasten en bladderende verf. Een droger, eventueel met een kachel, maakt zo'n woning weer klaar voor het seizoen.",
        "Daarnaast worden **oude hoeves tot gîte of woning verbouwd**. Dat brengt nieuwe vloeren, badkamers en pleisterwerk in stenen gebouwen die koud blijven. Wilt u klaar zijn voor de eerste gasten, plan de droging dan op basis van een meting en niet van een schatting.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een chalet of vakantiewoning die muf ruikt na de winter**: compact, 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
      { key: "teddh20", waarom: "Warmt een woning op die maanden onverwarmd stond, zodat het vocht uit de muren kan. Vraagt een 400 V-aansluiting." },
      { key: "ttk650", waarom: "**Voor een hoeve die tot gîte verbouwd wordt**: 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast over de nieuwe chape in een gîte, zodat de vloer sneller klaar is voor de afwerking." },
    ],
    levering: {
      kop: "Leveren in Froidchapelle: een rit tot aan de meren",
      alinea:
        "Froidchapelle ligt op **bijna twee uur rijden** van Aartselaar. Bij de reservatie kiest u een leverdatum, en het uur spreken we met u af. Bij een vakantiepark met slagboom of een gîte met sleutelkastje meldt u vooraf **hoe de technieker binnenkomt**. Hij plaatst de toestellen, legt de afvoer en meet het vocht.",
    },
    afhalen: {
      kop: "Afhalen: alleen als u toch vanuit Antwerpen komt",
      alinea:
        "Veel eigenaars van een tweede verblijf wonen zelf in Vlaanderen. Rijdt u vanuit de streek van Antwerpen naar de meren, dan kunt u een compact toestel in Aartselaar ophalen en meenemen. Heen en terug vanuit Froidchapelle is **bijna vier uur rijden**, dus voor een verbouwing laat u ons beter leveren.",
    },
    buren: ["beaumont", "sivry-rance", "chimay"],
    faq: [
      {
        q: "Mijn vakantiewoning bij de meren ruikt muf na de winter. Wat helpt?",
        a: "Zet een droger in de woning met ramen en deuren dicht, en een kachel als het er ijskoud is. De muffe geur komt van vocht dat op koude muren en in textiel neerslaat. Schimmel achter meubels moet u apart reinigen.",
      },
      {
        q: "Kan ik een droger laten plaatsen terwijl ik zelf niet ter plaatse ben?",
        a: "Ja, als iemand de technieker kan binnenlaten of als er een sleutelkastje is. Spreek dat bij de reservatie af. Met de condensslang naar een putje draait het toestel door zonder dat iemand een reservoir moet legen.",
      },
      {
        q: "Krijg ik mijn gîte droog voor de eerste gasten?",
        a: "Dat hangt af van hoeveel nat werk er gebeurd is en hoe dik de muren zijn. Een nieuwe chape en pleisterwerk in een stenen hoeve hebben tijd nodig. Begin dus op tijd en laat meten, zodat u op een cijfer kunt plannen.",
      },
      {
        q: "Kan ik een toestel in Aartselaar meenemen op weg naar mijn tweede verblijf?",
        a: "Ja, voor wie vanuit Vlaanderen naar de meren rijdt, is dat praktisch. Een droger is zwaar en moet rechtop vervoerd worden, dus zorg voor een geschikte wagen. Terugbrengen doet u ook in Aartselaar.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "chimay",
    title: "Bouwdroger huren Chimay, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Chimay? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Chimay",
    kicker: "Henegouwen · kasteelstad in de Botte du Hainaut",
    rit: { afstand: "circa 140 km", tijd: "ongeveer twee uur" },
    intro: [
      "Chimay is **de stad van het kasteel van de prinsen van Chimay**, met een oude kern rond de collegiale kerk en het plein. In Forges ligt de **trappistenabdij van Scourmont**, en vlak bij de stad ligt het meer van Virelles.",
      "De gemeente is uitgestrekt en bosrijk, met dorpen als Salles, Lompret, Bailièvre en Vaulx in het dal van de Eau Blanche en haar zijbeken. De streek hoort bij de Fagne. Vanuit Aartselaar is het ongeveer twee uur rijden.",
    ],
    bouw: {
      kop: "Smalle stadshuizen en koude hoeves",
      alineas: [
        "Veel oude huizen in de streek hebben **geen vochtkering**. Na een renovatie met nieuwe pleister komt het vocht dan uit muur én vloer. **De meting bij de plaatsing** toont welk deel bouwvocht is en welk deel uit de grond blijft komen.",
        "In de **smalle straten van de oude stad** staan de huizen dicht op elkaar, vaak met een smalle trap. Daar past een compact toestel beter dan een groot. Buiten de stad, in een hoeve aan de bosrand, is het omgekeerd: grote, koude ruimtes die eerst warm moeten.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een smal stadshuis in de oude kern**: het compacte toestel, 50 liter per dag, voor ruimtes tot ongeveer 250 m³." },
      { key: "revolution", waarom: "Voor **een koude kelder**, waar een condensdroger nauwelijks nog water opvangt en deze adsorptiedroger blijft werken." },
      { key: "teddh30", waarom: "Voor een grote hoeve aan de bosrand in de winter: 30 kW om het volume op te warmen. Daarvoor is een 400 V-aansluiting nodig." },
      { key: "ttk650", waarom: "**Voor een verbouwde schuur of grote woonruimte**: 110 liter per dag, tot ongeveer 600 m³." },
    ],
    levering: {
      kop: "Leveren in Chimay: een lange rit, dus één goede plaatsing",
      alinea:
        "Chimay is **een van onze verste bestemmingen**: reken op ongeveer twee uur rijden, via Charleroi. U kiest een leverdatum bij de reservatie en we spreken samen het uur af. De technieker plaatst alles in één keer, stelt de hygrostaat in en meet het vocht. Op deze afstand is even terugkomen om iets te verzetten geen kleinigheid.",
    },
    afhalen: {
      kop: "Afhalen vanuit Chimay: vier uur rijden",
      alinea:
        "Heen en terug naar Aartselaar bent u **ongeveer vier uur onderweg**. Dat raden we niemand aan. Laat ons leveren en ophalen, en verleng de huur als de meting zegt dat het nog niet droog is.",
    },
    buren: ["froidchapelle", "sivry-rance", "momignies"],
    faq: [
      {
        q: "Leveren jullie tot in Chimay?",
        a: "Ja, al is het met ongeveer twee uur rijden een van onze verste ritten. U kiest een leverdatum en we spreken vooraf een uur af. De technieker zorgt dat de toestellen bij de eerste plaatsing goed staan.",
      },
      {
        q: "Waarom blijft mijn kelder in Chimay nat, ook na drogen?",
        a: "Waarschijnlijk komt er water van buiten, bijvoorbeeld uit de grond tegen de keldermuur. Een droger haalt het vocht uit de lucht en uit de oppervlakte van de muur, maar zolang er water bijkomt, keert het terug. De meting toont of dat bij u het geval is.",
      },
      {
        q: "Past een bouwdroger door de smalle trap van een huis in de oude stad?",
        a: "Het compacte toestel past meestal wel. Voor de grotere modellen kijken we liever vooraf naar de afmetingen. Vermeld bij de reservatie dat de trap smal is, dan kiezen we samen het juiste toestel.",
      },
      {
        q: "Wat als de droging langer duurt dan gepland?",
        a: "Dan verlengt u de huur en blijven de toestellen staan. Op deze afstand is dat beter dan te vroeg ophalen en later opnieuw leveren. Geef ons een seintje, dan halen we ze pas op als het droog is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "momignies",
    title: "Bouwdroger huren Momignies, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Momignies? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Momignies",
    kicker: "Henegouwen · de zuidpunt aan de Franse grens",
    rit: { afstand: "circa 150 km", tijd: "ongeveer twee uur" },
    intro: [
      "Momignies is **de zuidelijkste gemeente van Henegouwen**, op de punt van de Botte du Hainaut, tegen de Franse grens. Het landschap hoort bij **de Thiérache**: weiden met hagen, kleine bossen en verspreide hoeves.",
      "Bij de gemeente horen Macon, Macquenoise, Seloignes, Beauwelz, Forge-Philippe en Monceau-Imbrechies. Momignies zelf heeft een lange traditie van glasnijverheid; de rest is landelijk, met oude huizen in steen en baksteen. Ons magazijn in Aartselaar ligt op ongeveer twee uur rijden.",
    ],
    bouw: {
      kop: "Hoeves in de Thiérache, ver van alles",
      alineas: [
        "De Thiérache is **een groene, natte streek**, met hoeves die laag in het landschap liggen. Een oude hoeve zonder vochtkering heeft na een verbouwing bouwvocht in de nieuwe vloer en vaak ook grondvocht onderaan de muren. **De technieker meet beide**, zodat u weet wat een droger oplost en wat niet.",
        "Veel eigenaars verbouwen hier in fasen: eerst de keuken, dan de badkamer, dan een kamer. Elke fase brengt wat nat werk mee. Een droger die u telkens naar de volgende ruimte verplaatst, houdt het huis in de tussentijd droog.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een hoeve die in fasen verbouwd wordt**: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "revolution", waarom: "Voor een koude, lage ruimte, waar de adsorptiedroger ook bij lage temperatuur blijft werken." },
      { key: "radiaal2250", waarom: "Blaast laag en gericht over een nieuwe vloer in een oude keuken of stal, daar waar het water zit." },
      { key: "teddh20", waarom: "**Voor een hoeve die in de winter niet verwarmd wordt**: eerst boven 15 °C, dan pas drogen. Werkt op 400 V." },
    ],
    levering: {
      kop: "Leveren in Momignies: helemaal in het zuiden",
      alinea:
        "Momignies ligt op **ongeveer twee uur rijden** van Aartselaar. We leveren er wel, maar we plannen de rit ruim vooraf. U kiest een leverdatum bij de reservatie, en het uur leggen we met u vast. De technieker zorgt dat de opstelling meteen klopt.",
    },
    afhalen: {
      kop: "Afhalen: vier uur onderweg voor één toestel",
      alinea:
        "Vanuit Momignies rijdt u **ongeveer vier uur** heen en terug naar ons afhaalpunt in Aartselaar. Dat staat niet in verhouding tot enkele weken huur. Levering spaart u die rit, en de meting bij de plaatsing toont wanneer het werk droog genoeg is.",
    },
    buren: ["chimay", "sivry-rance"],
    faq: [
      {
        q: "Hoe ver ligt Momignies van jullie magazijn?",
        a: "Ongeveer 150 kilometer, of zo'n twee uur rijden. Het is een van de verste ritten die we maken. Daarom plannen we de levering ruim vooraf, en zorgt de technieker dat alles bij de eerste plaatsing goed staat.",
      },
      {
        q: "Kan ik de droger meenemen naar de volgende kamer als ik in fasen verbouw?",
        a: "Ja, u mag de toestellen zelf verplaatsen, zolang ze rechtop blijven. Leg de afvoerslang telkens naar een putje of naar buiten, en houd de deur van de kamer die droogt dicht. Zo werkt één toestel meerdere fasen af.",
      },
      {
        q: "Kan iemand uit mijn familie het toestel afhalen in plaats van leveren?",
        a: "Dat kan, maar vanuit de Thiérache is het een lange rit. Werkt er iemand in de streek van Antwerpen, dan is afhalen praktisch. Anders is levering eenvoudiger en kost ze u minder tijd.",
      },
      {
        q: "Mijn hoeve staat laag en de vloer blijft nat. Is dat bouwvocht?",
        a: "Niet noodzakelijk. Een hoeve zonder vochtkering kan water uit de bodem optrekken, en dat blijft terugkomen. Bouwvocht in een nieuwe chape verdwijnt wel. De meting bij de levering maakt het onderscheid, voor u weken droogt aan iets dat terugkomt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "ham-sur-heure-nalinnes",
    title: "Bouwdroger huren Ham-sur-Heure-Nalinnes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Ham-sur-Heure-Nalinnes? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Ham-sur-Heure-Nalinnes",
    kicker: "Henegouwen · de vallei van de Heure",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Ham-sur-Heure-Nalinnes ligt **ten zuiden van Charleroi**, in de groene vallei van de Heure. In Ham-sur-Heure staat **het kasteel** midden in het dorp, en elk jaar trekt de Sint-Rochusmars door de straten.",
      "Nalinnes, Jamioulx, Marbaix en Cour-sur-Heure maken de gemeente compleet. Vooral Nalinnes is **residentieel**, met villa's en vrijstaande woningen op ruime percelen. In de vallei staan de oudere stenen huizen dichter bij het water. Vanuit Aartselaar rijden we ruim een uur tot hier.",
    ],
    bouw: {
      kop: "Villa's op het plateau, stenen huizen aan de Heure",
      alineas: [
        "In Nalinnes worden **oudere villa's** grondig gerenoveerd: nieuwe isolatie, nieuwe vloeren, een open keuken. Dat is veel nat werk in een groot volume. Zet daar een droger per verdieping en een ventilator waar de chape ligt, met de deuren dicht, in plaats van één toestel in de hal.",
        "In **de vallei van de Heure** ligt de grond lager. Oudere huizen dicht bij de rivier hebben vaak een koude kelder en muren zonder vochtkering. Na de meting zegt de technieker u of drogen volstaat, of dat het vocht uit de grond blijft komen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor de open leefruimte van een villa**: 110 liter per dag, voor volumes tot ongeveer 600 m³." },
      { key: "ttk350", waarom: "Voor de slaapverdieping of een aparte uitbreiding: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "**Over de nieuwe chape onder een open keuken**: blaast laag en gericht, zodat de vloerder sneller kan beginnen." },
      { key: "revolution", waarom: "Voor de koude kelder van een huis in de vallei, waar een condensdroger weinig uithaalt." },
    ],
    levering: {
      kop: "Leveren in Ham-sur-Heure-Nalinnes: via Charleroi",
      alinea:
        "We rijden **ruim een uur** tot hier, over de Brusselse ring en verder via Charleroi. U kiest een leverdatum bij de reservatie; de levering zelf gebeurt op afspraak. Bij een villa met een poort of een lange oprit zegt u vooraf hoe de technieker binnenkomt. Hij plaatst de toestellen per zone, legt de afvoer en meet het vocht.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim twee uur heen en terug",
      alinea:
        "Vanuit Nalinnes is ons afhaalpunt **ruim twee uur rijden heen en terug**. Voor één toestel, als u toch richting Antwerpen moet, kan dat. Een villa in renovatie droogt u beter met levering: dan staan de toestellen meteen op de juiste plek.",
    },
    buren: ["thuin", "montigny-le-tilleul", "charleroi", "gerpinnes"],
    faq: [
      {
        q: "Hoeveel drogers heeft een villa in Nalinnes nodig?",
        a: "Meestal twee tot drie: een droger per verdieping en een ventilator waar een nieuwe chape ligt. Het hangt af van het volume en van hoeveel nat werk er gebeurd is. Geef bij de reservatie de oppervlakte door, dan rekenen we het vooraf uit.",
      },
      {
        q: "Mijn huis ligt vlak bij de Heure. Droog ik dan anders?",
        a: "Vaak wel. Dicht bij de rivier is de kelder kouder en komt een deel van het vocht van buiten. Een adsorptiedroger houdt de kelder bruikbaar. De meting toont of er daarnaast iets aan de muur moet gebeuren.",
      },
      {
        q: "Hoe snel mag het parket op de chape in mijn verbouwde villa?",
        a: "Pas als het restvocht onder de grens zit die uw vloerder of de fabrikant opgeeft. Met een droger en een ventilator haalt u die grens sneller. Wij meten bij de start, zodat uw vloerder later op een cijfer kan beslissen.",
      },
      {
        q: "Kan ik mijn vragen in het Frans stellen?",
        a: "Vragen in het Frans? Mail of bel ons gerust. De site zelf is in het Nederlands. Vermeld bij de reservatie uw telefoonnummer, dan kunnen we de levering vooraf met u afspreken.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
