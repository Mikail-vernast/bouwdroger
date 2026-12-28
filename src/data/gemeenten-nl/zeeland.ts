import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "hulst",
    title: "Bouwdroger huren Hulst, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hulst? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hulst",
    kicker: "Zeeland · vestingstad aan de grens met het Waasland",
    rit: { afstand: "circa 45 km", tijd: "ongeveer drie kwartier" },
    intro: [
      "Hulst is de vestingstad van Oost-Zeeuws-Vlaanderen. De **wallen en grachten** liggen nog grotendeels rond het centrum, met daarbinnen oude stadswoningen en winkelpanden dicht op elkaar. Buiten de vesting liggen dorpen als Clinge, Sint Jansteen, Kloosterzande en Kapellebrug in een vlak polderlandschap.",
      "Hulst grenst aan het Waasland. Vanuit ons magazijn in Aartselaar rijden we er in **ongeveer drie kwartier** naartoe, via de Kennedytunnel en de E34. De leverdag spreken we samen met u af, zodat het toestel klaarstaat wanneer het adres zover is.",
    ],
    bouw: {
      kop: "Oude stadswoningen binnen de wallen en boerderijen op klei",
      alineas: [
        "**Binnen de vesting** gaat het vaak om de renovatie van panden met dikke bakstenen muren, soms met een kelder. Zulke muren houden vocht lang vast. Oud metselwerk op zeeklei bevat bovendien vaak zouten, en zout houdt vocht aan. Zo'n muur droogt trager, en tijdens het drogen kan er een **witte uitbloei** op verschijnen. Dat is zout dat naar buiten komt, geen fout van de droger.",
        "**In de polderdorpen** staan verbouwde boerderijen en nieuwbouw op zware kleigrond. Klei laat water slecht door, waardoor een bouwput of een nieuwe dekvloer na een natte periode lang vochtig blijft. Met een droger op het juiste formaat blijft de planning van de vloerlegger en de stukadoor haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een gerenoveerd stadspand binnen de wallen**: 70 liter per dag voor ruimtes tot ongeveer 400 m³, genoeg voor een benedenverdieping met nieuw stucwerk." },
      { key: "ttk170", waarom: "Voor een bovenwoning boven een winkel in het centrum: **compact en op een standaard stopcontact**, en goed te hanteren op een smalle trap." },
      { key: "teddh30", waarom: "**Voor een koude kelder of een onverwarmde schuur** in de winter. Een condensdroger werkt slecht in de kou; deze elektrische kachel van 30 kW brengt de ruimte op temperatuur. Hij vraagt een krachtstroomaansluiting van 400 V." },
      { key: "ttv4500", waarom: "In een lange boerderij met veel aparte vertrekken **brengt deze ventilator de lucht in beweging**, ook in de hoeken waar ze anders blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Hulst: op een dag die we samen afspreken",
      alinea:
        "In Nederland leveren we **op afspraak**. U kiest een leverdag, en waar het kan combineren we de rit van ongeveer drie kwartier met andere adressen in Zeeuws-Vlaanderen. De technicus plaatst het toestel en legt uit hoe u de waterbak leegt of de afvoerslang gebruikt. Binnen de wallen is parkeren soms krap: geef bij uw boeking door waar de bestelwagen het best kan staan.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Vanuit Hulst rijdt u **ongeveer drie kwartier** naar ons afhaalpunt in Aartselaar, via het Waasland en de Kennedytunnel. Een droger is zwaar en moet **rechtop vervoerd worden**. Eén kleiner toestel past in een ruime personenwagen; voor meer toestellen is levering eenvoudiger.",
    },
    buren: ["terneuzen", "sint-gillis-waas", "stekene", "beveren-kruibeke-zwijndrecht"],
    faq: [
      {
        q: "Er komt een witte aanslag op mijn muur terwijl de droger draait. Is dat erg?",
        a: "Meestal is dat zoutuitbloei. Oud metselwerk in Zeeuws-Vlaanderen bevat vaak zouten, en die komen tijdens het drogen naar het oppervlak. Borstel de aanslag droog weg en was hem niet af met water. Komt hij steeds terug, laat dan nagaan of er nog vocht van onderuit in de muur optrekt.",
      },
      {
        q: "Leveren jullie ook in Kloosterzande, Clinge en Sint Jansteen?",
        a: "Ja, we leveren in de hele gemeente Hulst, ook in de dorpen aan de Westerschelde en langs de Belgische grens. We spreken een leverdag met u af, en de technicus zet het toestel in de ruimte waar het moet drogen.",
      },
      {
        q: "Hoe ver ligt jullie magazijn van Hulst?",
        a: "Ongeveer 45 kilometer, zo'n drie kwartier rijden via het Waasland en de Kennedytunnel. Bij levering merkt u van die afstand niets. Haalt u zelf af, reken dan heen en terug met het laden erbij op ruim anderhalf uur.",
      },
      {
        q: "Kan ik een bouwdroger in een monumentaal pand binnen de vesting gebruiken?",
        a: "Ja. Een bouwdroger haalt vocht uit de lucht en raakt het pand zelf niet aan. Oude muren droogt u wel beter rustig dan geforceerd. We stemmen de capaciteit af op de ruimte, zodat kalkpleister en oud metselwerk niet te snel uitdrogen en gaan scheuren.",
      },
      {
        q: "Weet ik vooraf wat de huur naar Nederland kost?",
        a: "Ja. U krijgt vooraf een offerte met het toestel, de huurperiode, de levering en de ophaling. Zo weet u voor de start wat u betaalt en waarvoor. Vragen? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sluis",
    title: "Bouwdroger huren Sluis, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sluis? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sluis",
    kicker: "Zeeland · West-Zeeuws-Vlaanderen aan de kust",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "De gemeente Sluis beslaat **bijna heel West-Zeeuws-Vlaanderen**. Naast het stadje Sluis aan de grens met Knokke-Heist horen ook Oostburg, Aardenburg, IJzendijke, Breskens en Cadzand erbij. Tussen die kernen ligt veel open polder.",
      "Aan de kust staan appartementen en vakantiewoningen, in het binnenland oude dorpshuizen en boerderijen. Vanuit ons magazijn in Aartselaar rijden we er in **ruim een uur** naartoe, via de E34 en het Meetjesland. U kiest een leverdatum, en een rit naar Cadzand of Breskens bundelen we waar het kan met andere adressen in de streek.",
    ],
    bouw: {
      kop: "Tweede woningen aan zee en dorpshuizen in de polder",
      alineas: [
        "**Een vakantiewoning die maanden dicht heeft gezeten** ruikt muf zodra u de deur opent. Zonder verwarming en ventilatie trekt het vocht in muren, matrassen en kasten. Zeelucht brengt bovendien zout mee, dat zich in pleisterwerk zet en vocht vasthoudt. Voor het seizoen begint of na een renovatie is een week drogen met een condensdroger vaak genoeg.",
        "**In de dorpen achter de kust** staan oudere woningen op zeeklei, vaak zonder spouwmuur en met een vloer direct op de grond. Na een verbouwing met een nieuwe dekvloer of nieuw stucwerk droogt zo'n huis in de vochtige kustlucht traag. Een droger op het juiste formaat houdt de afspraak met de vloerlegger en de schilder haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een appartement aan de boulevard** of een kleine vakantiewoning: compact, op een standaard stopcontact en makkelijk mee in de lift." },
      { key: "ttk350", waarom: "Voor een dorpswoning in Oostburg of Aardenburg na een renovatie: **70 liter per dag** voor ruimtes tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "**Voor een vloer direct op de klei**, die het langst nat blijft: deze radiaalventilator blaast gericht over de vloer en tot in de hoeken." },
      { key: "teddh30", waarom: "Een vakantiehuis dat de hele winter onverwarmd stond, is te koud voor een condensdroger. **Deze elektrische kachel van 30 kW** warmt het eerst op; hij heeft een krachtstroomaansluiting van 400 V nodig." },
    ],
    levering: {
      kop: "Leveren in Sluis: op afspraak, ook aan de kust",
      alinea:
        "Met ruim een uur rijden is Sluis voor ons **een van de langste ritten**. Daarom plannen we hem zorgvuldig: u kiest een leverdatum en wij kijken welke andere adressen in West-Zeeuws-Vlaanderen op dezelfde route liggen. Staat de woning leeg, **spreek dan af wie er bij de plaatsing is**. De technicus zet het toestel op zijn plek en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een flinke rit",
      alinea:
        "Vanuit Sluis rijdt u **ruim een uur** naar Aartselaar, via het Meetjesland en de E34. Met de terugrit en het laden erbij kost één toestel u al snel een halve dag. Laten leveren bespaart u die rit.",
    },
    buren: ["knokke-heist", "damme", "maldegem", "sint-laureins", "terneuzen"],
    faq: [
      {
        q: "Mijn vakantiewoning in Cadzand ruikt muf na de winter. Helpt een bouwdroger?",
        a: "Ja. Die geur komt van vocht dat zich in muren, textiel en meubels heeft opgehoopt toen er niet gestookt werd. Een condensdroger haalt dat vocht er vaak binnen een week uit. Zet de verwarming daarnaast laag aan: warme lucht neemt meer vocht op, en de droger werkt dan beter.",
      },
      {
        q: "Kan de droger draaien terwijl ik niet in de woning ben?",
        a: "Ja, en bij een tweede woning is dat vaak de bedoeling. Met een afvoerslang naar een gootsteen of een putje hoeft niemand de waterbak te legen. De technicus sluit die slang aan bij de plaatsing en controleert of het toestel stabiel en veilig staat.",
      },
      {
        q: "Leveren jullie ook in Breskens en IJzendijke?",
        a: "Ja, in de hele gemeente Sluis, van Retranchement tot IJzendijke en Breskens. Omdat het een lange rit is, spreken we de leverdag vooraf af en combineren we hem waar mogelijk met andere leveringen in de streek.",
      },
      {
        q: "Waarom droogt een huis aan de kust trager?",
        a: "Omdat de buitenlucht er vaak vochtig is en zout aanvoert. Zout in pleister- of metselwerk trekt vocht uit de lucht aan, waardoor een muur langer nat blijft dan dezelfde muur verder landinwaarts. Een droger houdt de lucht binnen zo droog dat de muur zijn vocht toch kwijtraakt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "terneuzen",
    title: "Bouwdroger huren Terneuzen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Terneuzen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Terneuzen",
    kicker: "Zeeland · havenstad aan het kanaal Gent-Terneuzen",
    rit: { afstand: "circa 65 km", tijd: "een klein uur" },
    intro: [
      "Terneuzen ligt waar **het kanaal Gent-Terneuzen** uitkomt in de Westerschelde, met zeesluizen en havens aan de rand van de stad. Tot de gemeente horen ook Axel, Sas van Gent, Zaamslag, Philippine en Westdorpe.",
      "Bij de stad begint de Westerscheldetunnel naar Zuid-Beveland; in het zuiden grenst de gemeente aan Zelzate en Assenede. Vanuit Aartselaar rijden we er via de E34 en Zelzate in **een klein uur** naartoe. U kiest een leverdatum en wij plannen de rit daarop in.",
    ],
    bouw: {
      kop: "Naoorlogse wijken, kanaaldorpen en kleigrond",
      alineas: [
        "**In Terneuzen zelf** staan veel rijwoningen en wijken uit de tweede helft van de vorige eeuw. Een groot deel daarvan wordt nu gerenoveerd, met nieuwe keukens, badkamers, isolatie en gipsplaat met stucwerk. Een beter geïsoleerde woning houdt bouwvocht ook beter vast. Dat vocht moet u er dus actief uit halen.",
        "**Langs het kanaal en in de polder** liggen woningen op zware zeeklei met een hoge grondwaterstand. Kelders zijn hier zeldzaam, maar een vloer op de grond of een kruipruimte blijft na een verbouwing of een lek lang nat. Gericht drogen helpt daar meer dan een raam openzetten.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning die volledig gerenoveerd wordt**: 70 liter per dag, genoeg voor de begane grond met nieuw stucwerk en een verse dekvloer." },
      { key: "revolution", waarom: "**Voor een natte kruipruimte of vloeropbouw** op de klei: deze adsorptiedroger brengt droge lucht via slangen precies waar het vocht zit, ook als het koud is." },
      { key: "ttk650", waarom: "Voor een groter project, zoals een appartementengebouw of een bedrijfsruimte bij de haven: **110 liter per dag**, voor ruimtes tot ongeveer 600 m³." },
      { key: "ttv4500", waarom: "In een woning met een smalle gang en kamers achter elkaar **zet deze ventilator de lucht in beweging**, zodat ook de achterkamer droogt." },
    ],
    levering: {
      kop: "Leveren in Terneuzen: via Zelzate, op een afgesproken dag",
      alinea:
        "Ook naar Terneuzen leveren we **op afspraak**. U kiest een leverdatum, en de rit van een klein uur combineren we waar het kan met andere adressen in Zeeuws-Vlaanderen. De technicus zet het toestel op zijn plek, stelt het in en **meet het vocht**, zodat er bij het ophalen een vergelijking is. Woont u in een appartement zonder lift, meld dat dan bij uw boeking.",
    },
    afhalen: {
      kop: "Zelf ophalen: een klein uur over de E34",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **een klein uur rijden** van Terneuzen, via Zelzate en de E34. Een droger is zwaar en moet rechtop in de auto staan. Met een stationwagon of een bestelbus lukt dat het makkelijkst.",
    },
    buren: ["hulst", "sluis", "zelzate", "assenede"],
    faq: [
      {
        q: "Mijn kruipruimte staat na een lek onder water. Kan een bouwdroger daar iets mee?",
        a: "Eerst moet het staande water eruit, met een pomp of een natzuiger. Daarna kan een adsorptiedroger via slangen droge lucht in de kruipruimte blazen. Dat werkt veel beter dan een droger in de kamer erboven. Geef bij uw boeking door hoe hoog het water stond, dan brengt de technicus het juiste toestel mee.",
      },
      {
        q: "Leveren jullie ook in Axel, Zaamslag en Philippine?",
        a: "Ja, alle kernen van de gemeente Terneuzen vallen binnen ons gebied, ook Koewacht, Westdorpe en Sas van Gent. U kiest een leverdatum, en de technicus zet het toestel op de plek waar het vocht zit.",
      },
      {
        q: "Hoe lang moet nieuw stucwerk op gipsplaat drogen voor ik kan schilderen?",
        a: "Een dunne stuclaag op gipsplaat is met een droger in de ruimte vaak na enkele dagen tot een week droog. Dikker stucwerk op metselwerk heeft meer tijd nodig. De technicus meet bij het ophalen, zodat u en de schilder een meetwaarde hebben in plaats van een schatting.",
      },
      {
        q: "Werkt een bouwdroger ook als het buiten vriest?",
        a: "Een condensdroger werkt het best boven 15 °C. In een onverwarmde woning haalt hij in de winter dus weinig water uit de lucht. Verwarm de ruimte dan bij, of kies een adsorptiedroger: die werkt ook in koude ruimtes.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "borsele",
    title: "Bouwdroger huren Borsele, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Borsele? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Borsele",
    kicker: "Zeeland · Zuid-Beveland aan de Westerschelde",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Borsele is **een plattelandsgemeente met veel kleine kernen** op het westelijke deel van Zuid-Beveland. Het gemeentehuis staat in Heinkenszand; daarnaast liggen er dorpen als 's-Heerenhoek, Nisse, Ovezande, Kwadendamme, Baarland en Ellewoutsdijk. Aan de westkant liggen het Sloegebied en de kerncentrale bij Borssele.",
      "Bij Ellewoutsdijk komt de Westerscheldetunnel boven, de verbinding met Zeeuws-Vlaanderen. Vanuit Aartselaar rijden we er in **ongeveer een uur** naartoe, via Bergen op Zoom en de A58. De leverdatum stemmen we samen met u af.",
    ],
    bouw: {
      kop: "Dijkhuizen, boerderijen en dorpskernen in de polder",
      alineas: [
        "**Langs de Westerscheldedijk** staan oude dijkhuizen, tegen of net achter de dijk gebouwd. Ze hebben vaak geen spouwmuur en een vloer op de grond, en het grondwater onder de polder is brak. Het zout uit dat water zit in de onderste lagen van het metselwerk en houdt vocht vast. Een gerenoveerde muur droogt daardoor trager dan u zou verwachten.",
        "**In de dorpskernen en op de boerenerven** gaat het vaak om een verbouwde boerderij of een uitbreiding met een nieuwe dekvloer. Wordt een schuur woonruimte, dan heeft u een droger met voldoende bereik nodig. In de koude maanden komt daar warmte bij, want een onverwarmde schuur haalt zelden de 15 °C waarboven een condensdroger goed werkt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een schuur die woning wordt**: 110 liter per dag voor ruimtes tot ongeveer 600 m³, ook als die hoog en open is tot onder de nok." },
      { key: "teddh30", waarom: "Een onverwarmde schuur of boerderijvleugel blijft in de winter te koud. **Deze bouwkachel van 30 kW** brengt de ruimte op temperatuur, zodat de droger rendement haalt. Hij werkt op krachtstroom (400 V)." },
      { key: "ttk350", waarom: "**Voor een dorpswoning in Heinkenszand of 's-Heerenhoek** na een renovatie: 70 liter per dag voor een volledige benedenverdieping." },
      { key: "radiaal2250", waarom: "Voor **een vloer op de grond in een oud dijkhuis**: deze radiaalventilator stuurt de lucht laag over de vloer en langs de onderkant van de muren." },
    ],
    levering: {
      kop: "Leveren in Borsele: een rit die we samen plannen",
      alinea:
        "Borsele ligt **ongeveer een uur** van ons magazijn, aan de rand van ons gebied. We leveren op afspraak: u kiest een leverdatum, en waar het kan bundelen we de rit met adressen in Goes of Zeeuws-Vlaanderen. Ligt uw woning aan een smalle dijkweg, **meld dat dan bij uw boeking**. Zo weet de technicus waar hij de bestelbus het best kwijt kan.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een uur rijden",
      alinea:
        "Vanuit Heinkenszand rijdt u **ongeveer een uur** naar Aartselaar, via de A58 en Bergen op Zoom. Voor een groot toestel heeft u een bestelbus nodig, en met de terugrit erbij bent u al snel een halve dag kwijt. Levering is hier meestal de eenvoudigste keuze.",
    },
    buren: ["goes", "kapelle", "middelburg", "vlissingen"],
    faq: [
      {
        q: "Waarom droogt de onderkant van mijn muur in een dijkhuis zo traag?",
        a: "Omdat daar vaak zouten uit het brakke grondwater in het metselwerk zitten. Zout trekt vocht aan, ook uit de lucht, dus die zone blijft langer nat dan de rest van de muur. Een droger helpt, maar trekt er nog vocht van onderuit op, dan lost alleen een vochtkering dat op.",
      },
      {
        q: "Kan ik een bouwdroger in een schuur zetten die ik tot woning verbouw?",
        a: "Ja, als de ruimte min of meer gesloten is. In een open schuur verdwijnt de droge lucht naar buiten en werkt geen enkele droger. Zitten de ramen en deuren erin, dan kiezen we een toestel dat bij het volume past, met een kachel erbij als het buiten koud is.",
      },
      {
        q: "Leveren jullie ook in Nisse, Baarland en Kwadendamme?",
        a: "Ja, alle kernen van de gemeente Borsele horen bij ons leveringsgebied. We spreken de dag vooraf met u af. Staat er dezelfde week een levering in Goes of Kapelle gepland, dan rijden we die samen.",
      },
      {
        q: "Hoe weet ik wanneer de dekvloer droog genoeg is voor de vloerlegger?",
        a: "Door te meten. De technicus meet bij de plaatsing en bij het ophalen, zodat u een waarde hebt voor de vloerlegger. Welke waarde nodig is, hangt af van de vloerafwerking: de vloerlegger bepaalt die grens, niet de kalender.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "goes",
    title: "Bouwdroger huren Goes, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Goes? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Goes",
    kicker: "Zeeland · de stad van Zuid-Beveland",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Goes is **de centrumstad van Zuid-Beveland**. Het oude centrum ligt rond de Grote Markt en de Grote Kerk, met een havenkanaal dat de stad met de Oosterschelde verbindt. Rond het centrum liggen woonwijken, en tot de gemeente horen ook Kloetinge, 's-Heer Arendskerke, Kattendijke en Wolphaartsdijk aan het Veerse Meer.",
      "Vanuit Aartselaar rijden we in **ongeveer een uur** naar Goes, via Bergen op Zoom en de A58. U kiest een leverdatum. Verbouwt u in de binnenstad, laat dan weten of er venstertijden of parkeerregels gelden.",
    ],
    bouw: {
      kop: "Oude stadspanden en jonge woonwijken",
      alineas: [
        "**In het centrum** staan oude stadspanden met een winkel beneden en een woning erboven. Bij een renovatie komen er vaak nieuw stucwerk, een badkamer of een dekvloer bij, terwijl de winkel open blijft. Het toestel moet dan compact zijn en via een smalle trap naar boven kunnen.",
        "**In de nieuwere wijken** staan woningen die dicht en goed geïsoleerd zijn gebouwd. Dat is goed voor de energierekening, maar bouwvocht kan er moeilijk weg. Een anhydriet- of zandcementvloer geeft in een luchtdichte woning wekenlang vocht af. Zonder droger loopt de planning van de vloerlegger uit, en trekt het vocht in nieuwe kasten en kozijnen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor de bovenwoning boven een winkel aan de Grote Markt**: compact, op een standaard stopcontact en makkelijk de trap op." },
      { key: "ttk350", waarom: "Voor een nieuwbouwwoning met een verse dekvloer: **70 liter per dag**, genoeg voor een volledige benedenverdieping tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "In een luchtdichte woning beweegt de lucht weinig. **Deze ventilator houdt ze in beweging** over de vloer, zodat het vocht sneller bij de droger komt." },
      { key: "revolution", waarom: "**Voor een lek onder een zwevende vloer** of achter een voorzetwand: deze adsorptiedroger blaast droge lucht via slangen in de constructie zelf." },
    ],
    levering: {
      kop: "Leveren in Goes: samen een dag kiezen",
      alinea:
        "Leveringen naar Zuid-Beveland plannen we **op afspraak**. U kiest een leverdatum; wij plannen de rit van ongeveer een uur en voegen er waar het kan andere adressen in de buurt aan toe. In het centrum staat de bestelbus kort voor de deur terwijl de technicus uitlaadt. Hij plaatst het toestel, stelt het in en **meet het vocht bij de start**.",
    },
    afhalen: {
      kop: "Zelf afhalen: een uur rijden over de A58",
      alinea:
        "Het afhaalpunt in Aartselaar ligt **ongeveer een uur** van Goes, via de A58 en Bergen op Zoom. Heen en terug, met het laden erbij, kost dat een halve dag voor één toestel. Voor een verbouwing in Goes is levering meestal de handigste keuze.",
    },
    buren: ["kapelle", "borsele"],
    faq: [
      {
        q: "Mijn nieuwbouwwoning in Goes is luchtdicht. Waarom heb ik dan toch een droger nodig?",
        a: "Juist daarom. Een dekvloer en stucwerk brengen veel water in huis, en in een luchtdichte woning kan dat vocht nergens heen. Ventileren alleen gaat traag. Een droger haalt het water uit de lucht, zodat vloer en muren hun vocht sneller kwijtraken.",
      },
      {
        q: "Kan een bouwdroger draaien in een woning boven een open winkel?",
        a: "Ja. Een compacte droger werkt op een standaard stopcontact en neemt weinig ruimte in. Zet hem op een stevige, vlakke ondergrond en leg de afvoerslang naar een gootsteen, dan hoeft niemand boven elke dag de waterbak te legen.",
      },
      {
        q: "Leveren jullie ook in Wolphaartsdijk en Kattendijke?",
        a: "Ja, alle kernen van de gemeente Goes vallen binnen ons gebied, ook 's-Heer Arendskerke en Kloetinge. U kiest vooraf een leverdatum, en de technicus zet het toestel waar het moet staan.",
      },
      {
        q: "Hoe lang heb ik de droger nodig voor een anhydrietvloer?",
        a: "Dat hangt af van de dikte van de vloer, de temperatuur en de ventilatie. Onder parket of pvc moet een anhydrietvloer vaak droger zijn dan een zandcementvloer; de vloerlegger geeft de grenswaarde op. De technicus meet bij het ophalen, zodat u weet of de vloer die waarde haalt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "kapelle",
    title: "Bouwdroger huren Kapelle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Kapelle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Kapelle",
    kicker: "Zeeland · fruitdorpen op Zuid-Beveland",
    rit: { afstand: "circa 75 km", tijd: "een klein uur" },
    intro: [
      "Kapelle is **een kleine gemeente midden op Zuid-Beveland**, met de kernen Kapelle, Biezelinge, Wemeldinge en Schore. Het landschap bestaat uit fruitboomgaarden en akkers op klei. Wemeldinge ligt aan de Oosterschelde, waar het kanaal door Zuid-Beveland uitkomt.",
      "De dorpen liggen vlak bij de A58. Vanuit Aartselaar zijn we er via Bergen op Zoom in **een klein uur**. U kiest een leverdatum, zodat het toestel er staat zodra de stukadoor of de vloerlegger klaar is.",
    ],
    bouw: {
      kop: "Dorpswoningen, fruitbedrijven en huizen bij het kanaal",
      alineas: [
        "**In de dorpskernen** staan veel oudere dorpswoningen en rijtjeshuizen, vaak met een vloer op de grond en metselwerk zonder spouw. Bij een renovatie worden ze geïsoleerd en luchtdicht gemaakt. Het vocht uit nieuw stucwerk en een nieuwe dekvloer kan er dan niet meer vanzelf uit.",
        "**Op de fruitbedrijven** staan woonhuizen naast loodsen en schuren, en soms wordt een bedrijfswoning verbouwd. In Wemeldinge, aan het kanaal en de Oosterschelde, is de lucht vochtig en staat het grondwater hoog. Een kruipruimte of vloer die na een lek nat is geworden, droogt daar zonder hulp erg langzaam.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpswoning in Kapelle of Biezelinge** die volledig gerenoveerd wordt: 70 liter per dag voor een benedenverdieping met nieuwe dekvloer." },
      { key: "ttk170", waarom: "Voor een badkamer of één kamer met nieuw stucwerk: **compact en snel verplaatst** van de ene ruimte naar de andere." },
      { key: "revolution", waarom: "**Voor een natte kruipruimte in Wemeldinge**: deze adsorptiedroger blaast droge lucht via slangen onder de vloer, waar een condensdroger niet bij kan." },
      { key: "teddh30", waarom: "Een verbouwde bedrijfswoning zonder verwarming blijft in de winter koud. **Deze elektrische bouwkachel van 30 kW** brengt de temperatuur omhoog, zodat de droger zijn werk kan doen." },
    ],
    levering: {
      kop: "Leveren in Kapelle: dicht bij de A58",
      alinea:
        "Kapelle ligt **vlak naast de A58**, en dat maakt de rit van een klein uur voorspelbaar. We leveren op afspraak: u kiest een leverdatum, en vaak combineren we de rit met andere adressen op Zuid-Beveland. De technicus plaatst het toestel, sluit zo nodig **de afvoerslang** aan zodat u geen waterbak hoeft te legen, en meet het vocht bij de start.",
    },
    afhalen: {
      kop: "Zelf afhalen: richting Bergen op Zoom en Antwerpen",
      alinea:
        "Vanuit Kapelle rijdt u **een klein uur** naar Aartselaar, over de A58 en via Bergen op Zoom. Eén kleinere droger past rechtop in een ruime personenauto. Wilt u meer toestellen tegelijk, dan is levering eenvoudiger.",
    },
    buren: ["goes", "reimerswaal", "borsele"],
    faq: [
      {
        q: "Kan een bouwdroger de afvoer rechtstreeks naar een putje sturen?",
        a: "Ja. Onze condensdrogers hebben een aansluiting voor een afvoerslang. Legt de technicus die naar een gootsteen, een doucheputje of een andere afvoer, dan draait het toestel dag en nacht zonder dat iemand de bak hoeft te legen. Dat is handig in een woning waar u niet elke dag bent.",
      },
      {
        q: "Leveren jullie ook in Wemeldinge en Schore?",
        a: "Ja, alle kernen van de gemeente Kapelle vallen binnen ons gebied. We spreken de leverdag met u af, en de technicus brengt het toestel tot in de ruimte waar het moet staan, ook op de verdieping.",
      },
      {
        q: "Mijn kruipruimte is nat. Moet ik eerst de vloer openbreken?",
        a: "Meestal niet. Via een luik of een kleine opening kan een adsorptiedroger met slangen droge lucht in de kruipruimte blazen. Staat er nog water, dan moet dat eerst weg. Vermeld bij uw boeking hoe groot de kruipruimte is en hoe u erbij kunt.",
      },
      {
        q: "Hoe lang staat een droger in een gerenoveerde dorpswoning?",
        a: "Dat bepaalt de meting. Nieuw stucwerk is in een verwarmde woning vaak na een tot twee weken droog; een dikke dekvloer heeft meer tijd nodig. In een onverwarmd huis duurt het in de winter langer. De technicus meet bij het ophalen of de gewenste waarden gehaald zijn.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "reimerswaal",
    title: "Bouwdroger huren Reimerswaal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Reimerswaal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Reimerswaal",
    kicker: "Zeeland · Oost-Zuid-Beveland en Yerseke",
    rit: { afstand: "circa 60 km", tijd: "ongeveer drie kwartier" },
    intro: [
      "Reimerswaal is **het oostelijke deel van Zuid-Beveland**: de gemeente die u het eerst bereikt als u vanuit Brabant Zeeland binnenrijdt. De naam komt van een verdronken stad in de Oosterschelde. De kernen van nu zijn onder meer Yerseke, Kruiningen, Krabbendijke, Rilland, Waarde en Hansweert.",
      "Yerseke is bekend om zijn mosselen en oesters, de rest van de gemeente om de fruitteelt op vruchtbare klei. Vanuit Aartselaar is Reimerswaal **ongeveer drie kwartier** rijden, via Bergen op Zoom en de A58. U kiest een leverdatum, wij plannen de rit.",
    ],
    bouw: {
      kop: "Dijkdorpen, sluiswoningen en zilte grond",
      alineas: [
        "**In de dorpen langs de Oosterschelde en de Westerschelde** staan veel oudere woningen dicht bij de dijk, en in Hansweert huizen langs de sluizen van het kanaal door Zuid-Beveland. Het grondwater is hier zilt. Het zout komt in het metselwerk terecht en houdt daar vocht vast. Lijkt een muur na een renovatie maar niet droog te worden, dan speelt dat zout vaak mee.",
        "**Op de fruitbedrijven** rond Kruiningen en Krabbendijke worden woonhuizen verbouwd en loodsen ingericht als kantoor of personeelsruimte. Grote, hoge ruimtes met een nieuwe betonvloer of dekvloer vragen een droger met veel capaciteit. In de koude maanden is er ook een kachel nodig, want zo'n ruimte is zelden verwarmd.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een loods die kantoor of woonruimte wordt**: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Een onverwarmde loods op een fruitbedrijf blijft in de winter koud. **Deze bouwkachel van 30 kW op 400 V** brengt de ruimte op temperatuur, zodat de droger weer goed werkt." },
      { key: "ttk350", waarom: "**Voor een dijkwoning in Yerseke of Hansweert** na een renovatie: 70 liter per dag voor ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "In een lange, hoge ruimte blijft vochtige lucht in de hoeken hangen. **Deze ventilator mengt de lucht**, zodat de hele vloer gelijkmatig droogt." },
    ],
    levering: {
      kop: "Leveren in Reimerswaal: de eerste stop op Zuid-Beveland",
      alinea:
        "Reimerswaal ligt **aan de A58, net over de grens met Brabant**. Met ongeveer drie kwartier is het vanuit Aartselaar onze kortste rit naar Zuid-Beveland. U kiest een leverdatum, en waar het kan combineren we de levering met andere adressen in de buurt. De technicus plaatst het toestel, stelt het in en **meet het vocht**, zodat u bij het ophalen kunt vergelijken.",
    },
    afhalen: {
      kop: "Zelf afhalen: drie kwartier via Bergen op Zoom",
      alinea:
        "Vanuit Kruiningen of Rilland bent u **in ongeveer drie kwartier** in Aartselaar, via de A58, Bergen op Zoom en de ring van Antwerpen. Voor een groot toestel of een kachel heeft u een bestelbus nodig; één kleine droger past in een gewone auto.",
    },
    buren: ["kapelle", "woensdrecht"],
    faq: [
      {
        q: "Waarom blijft mijn muur in Yerseke vochtig, ook na weken stoken?",
        a: "Vaak door zout. Het grondwater in deze dijkdorpen is zilt, en zout in metselwerk of pleisterwerk trekt vocht uit de lucht aan. Zo'n muur voelt dan nat aan zonder dat er een lek is. Een droger verlaagt de luchtvochtigheid, maar zwaar zoutbelast pleisterwerk moet soms vervangen worden.",
      },
      {
        q: "Kan ik een bouwdroger in een fruitloods gebruiken?",
        a: "Ja, zolang de ruimte gesloten is. Voor een grote loods kiezen we een toestel op het volume, vaak met een ventilator om de lucht te mengen en in de winter een kachel erbij. Geef bij uw boeking de afmetingen van de ruimte door.",
      },
      {
        q: "Leveren jullie in Hansweert, Waarde en Rilland?",
        a: "Ja, de hele gemeente Reimerswaal valt binnen ons gebied. Omdat Reimerswaal van Zuid-Beveland het dichtst bij Aartselaar ligt, is het vaak de eerste stop op een rit, en dat maakt plannen eenvoudiger.",
      },
      {
        q: "Wat staat er in de offerte voor een levering in Nederland?",
        a: "Het toestel of het pakket, de huurperiode, de levering, de plaatsing en het ophalen. Zo ziet u vooraf wat de huur kost en waarvoor u betaalt. Twijfelt u welk toestel u nodig heeft? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "middelburg",
    title: "Bouwdroger huren Middelburg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Middelburg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Middelburg",
    kicker: "Zeeland · de hoofdstad van Walcheren",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Middelburg is **de hoofdstad van Zeeland** en ligt midden op Walcheren, op ruim een uur rijden van ons magazijn. De binnenstad binnen **de oude vestinggracht** telt veel monumenten, met **de abdij en de Lange Jan** als bekendste. Een groot deel van het centrum brandde in 1940 af en is daarna **in de oude stijl herbouwd**. Een gevel kan er daardoor ouder uitzien dan de constructie erachter.",
      "Bij de gemeente horen ook **Arnemuiden**, het vroegere vissersstadje aan het Veerse Meer, en **Nieuw- en Sint Joosland** richting het Sloegebied. Aan de randen groeit de stad met **nieuwbouwwijken op de klei** van het Walcherse polderland. Daar moeten dekvloer en stucwerk op tijd droog zijn voor de oplevering.",
    ],
    bouw: {
      kop: "Monumenten binnen de gracht en nieuwbouw op de klei",
      alineas: [
        "**Wie een monumentaal pand renoveert**, heeft meestal te maken met dikke bakstenen muren, kalkhoudend pleisterwerk en een houten balklaag. Die wilt u niet te snel laten drogen: hout en oude kalk scheuren als de lucht te droog wordt. **Geleidelijk drogen met de ramen dicht** werkt beter dan forceren. De technicus stelt het toestel af op de ruimte en meet bij de start hoeveel vocht er in muur en vloer zit.",
        "**De Walcherse zeeklei** houdt water lang vast, en een bouwput in een nieuwe wijk staat na een natte maand vaak blank. Een nieuwe woning krijgt zo meer vocht mee dan alleen uit de **anhydriet- of zandcementdekvloer**. Bij een oplevering in het najaar of de winter droogt u in koude, vochtige lucht die de zeewind blijft aanvoeren. Een droger met voldoende capaciteit houdt de planning van de vloerlegger dan haalbaar.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning aan de rand van de stad**: 70 liter per dag en bereik tot ongeveer 400 m³, genoeg voor een begane grond met verse dekvloer." },
      { key: "ttk170", waarom: "Voor **een bovenwoning of een kamer in een monumentaal pand**: compact, 0,75 kW op een standaard stopcontact en handzaam op een steile trap." },
      { key: "ttv4500", waarom: "In een diep pand achter een smalle gevel brengt deze ventilator droge lucht tot in de achterkamer, zodat niet alleen de voorkant opdroogt." },
      { key: "teddh30", waarom: "**Voor een onverwarmde werf in de wintermaanden** op Walcheren: hij brengt de ruimte boven 15 °C, waar een condensdroger pas goed werkt." },
    ],
    levering: {
      kop: "Leveren in Middelburg: op een dag die we samen afspreken",
      alinea:
        "Vanuit Aartselaar rijden we **door de Westerscheldetunnel of over de A58**, ruim een uur onderweg. Daarom spreken we **de leverdag samen af** en combineren we die waar het kan met andere adressen op Walcheren. In de binnenstad kunt u niet overal vrij laden en lossen. **Zeg bij de boeking waar de bestelwagen even kan staan**, dan neemt de technicus een steekwagen mee en plaatst hij de toestellen per ruimte.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: ruim twee uur heen en terug",
      alinea:
        "Ons magazijn ligt **bij Antwerpen, in België**. Vanuit Middelburg rijdt u ruim een uur per richting, plus de tunneltol als u de Westerscheldetunnel neemt. Voor één toestel kan dat als u toch die kant op moet. Voor een hele woning is levering eenvoudiger: **de offerte maakt vooraf duidelijk wat u betaalt**.",
    },
    buren: ["vlissingen", "veere"],
    faq: [
      {
        q: "Mag ik een bouwdroger gebruiken in een monumentaal pand in Middelburg?",
        a: "Ja, als het toestel rustig is afgesteld. Oude kalkmuren en houten balken verdragen geen te snelle droging. De technicus kiest daarom een lagere stand en meet bij de start. Zo droogt het nieuwe pleisterwerk zonder dat het oude hout of de kalk scheurt.",
      },
      {
        q: "Leveren jullie ook in Arnemuiden en Nieuw- en Sint Joosland?",
        a: "Ja, beide horen bij de gemeente Middelburg en vallen binnen ons leveringsgebied. We spreken de leverdag samen met u af en combineren de rit waar mogelijk met andere adressen op Walcheren. Zo past de levering in uw planning en in de onze.",
      },
      {
        q: "Hoe lang moet een anhydrietvloer drogen voor de vloerlegger komt?",
        a: "Dat hangt af van de dikte en van de grenswaarde die uw vloerlegger hanteert. Anhydriet vraagt een lager restvocht dan zandcement. Met een droger op het juiste formaat gaat het flink sneller dan zonder. Bij het ophalen meet de technicus opnieuw, zodat u een cijfer in handen hebt.",
      },
      {
        q: "Levert een Belgisch verhuurbedrijf tot in Middelburg?",
        a: "Ja. Ons magazijn staat in Aartselaar, net onder Antwerpen, en Walcheren ligt op ruim een uur rijden. Omdat het een lange rit is, leveren we op afspraak: we prikken samen een leverdag, en de offerte vermeldt vooraf wat de levering kost.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vlissingen",
    title: "Bouwdroger huren Vlissingen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vlissingen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vlissingen",
    kicker: "Zeeland · havenstad aan de monding van de Westerschelde",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Vlissingen ligt **aan de monding van de Westerschelde**, met de zee pal voor de deur. De stad kijkt over het water uit naar Breskens en leeft al eeuwen van **haven en scheepsbouw**. Langs **de boulevard** staan appartementsgebouwen met zicht op de schepen. Daarachter ligt de oude binnenstad rond de haven, op ruim een uur rijden van ons magazijn.",
      "Bij de gemeente horen ook **Oost-Souburg en Ritthem**. Op het terrein van de vroegere scheepswerf aan het water verrijst **een nieuwe woonwijk**, en in de naoorlogse wijken wordt volop **gerenoveerd en verduurzaamd**. Wie daar stuct, een nieuwe dekvloer laat leggen of een badkamer vernieuwt, wil een droge ruimte voor de volgende vakman komt.",
    ],
    bouw: {
      kop: "Zeelucht, boulevardflats en naoorlogse rijwoningen",
      alineas: [
        "**De zeewind brengt zout en vocht mee.** Aan de boulevard staat de gevel recht in de wind. Een appartement dat na een renovatie moet drogen, haalt bij elk open raam **vochtige buitenlucht** binnen. Droog hier daarom met **ramen en deuren dicht**: dan onttrekt de droger het vocht aan de ruimte zelf en niet aan de zeelucht.",
        "**In Oost-Souburg en de naoorlogse wijken** gaat het meestal om rijwoningen en portiekflats die een nieuwe badkamer, keuken of vloer krijgen. Het volume is beperkt, en de bewoners blijven er tijdens de verbouwing vaak wonen. **Een compact, stil toestel op een standaard stopcontact** past dan beter dan een grote werfmachine.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een appartement aan de boulevard**: 50 liter per dag, 0,75 kW, en compact genoeg voor een lift of een smalle trap." },
      { key: "ttk350", waarom: "Voor een gerenoveerde rijwoning in Oost-Souburg: 70 liter per dag, genoeg voor een volledige benedenverdieping met nieuw stucwerk." },
      { key: "ttk650", waarom: "**Voor nieuwbouw in de wijk op het oude werfterrein**: 110 liter per dag en bereik tot ongeveer 600 m³, voor een groot casco." },
      { key: "radiaal2250", waarom: "Blaast gericht over een verse dekvloer of langs een natte badkamerwand, zodat de lucht daar niet verzadigd blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Vlissingen: via de Westerscheldetunnel, op afspraak",
      alinea:
        "De kortste weg van Aartselaar naar Vlissingen loopt **door Zeeuws-Vlaanderen en de Westerscheldetunnel**, ruim een uur rijden. We plannen **de leverdag in overleg** en bedienen waar het kan meerdere Walcherse adressen in één rit. Bij een appartementsgebouw aan de boulevard helpt het als u **vooraf de toegang regelt**: de lift, de sleutel van de berging, een plek om te laden.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een lange rit",
      alinea:
        "Aartselaar ligt over de grens, **ten zuiden van Antwerpen**. Vanuit Vlissingen rijdt u ruim een uur per richting, heen en terug dus al snel tweeënhalf uur. Moet u toch naar Antwerpen, neem dan een los toestel mee. Voor een volledige woning laat u ons beter leveren: de technicus plaatst de toestellen en meet bij de start.",
    },
    buren: ["middelburg", "veere"],
    faq: [
      {
        q: "Moet ik in Vlissingen de ramen openzetten om sneller te drogen?",
        a: "Nee, liever niet. De lucht aan zee is bijna altijd vochtig, vooral met wind van het water. Met open ramen haalt de droger dat buitenvocht naar binnen. Houd ramen en deuren dicht, dan werkt het toestel op het vocht uit uw muren en vloer.",
      },
      {
        q: "Kan een bouwdroger in een appartement blijven terwijl wij er wonen?",
        a: "Ja. Onze compacte droger draait op een standaard stopcontact en is stil genoeg voor een bewoonde flat. De technicus zet hem in de natste ruimte, legt de afvoerslang naar een afvoerpunt en laat zien hoe u de stand afleest.",
      },
      {
        q: "Hoe komt de technicus vanuit België naar Vlissingen?",
        a: "Meestal via de E34, Terneuzen en de Westerscheldetunnel, soms over Bergen op Zoom en de A58. Omdat het om een lange rit gaat, leveren we niet op elk moment maar op een afgesproken dag, eventueel samen met andere adressen in de buurt.",
      },
      {
        q: "Werken jullie ook in Oost-Souburg en Ritthem?",
        a: "Ja, die horen bij de gemeente Vlissingen en vallen in hetzelfde rijgebied. In Oost-Souburg gaat het vaak om een rijwoning of portiekflat die vernieuwd wordt. Geef bij de boeking de oppervlakte en de verdieping door, dan kiezen we het passende toestel.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "veere",
    title: "Bouwdroger huren Veere, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Veere? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Veere",
    kicker: "Zeeland · de kust van Walcheren",
    rit: { afstand: "circa 115 km", tijd: "bijna anderhalf uur" },
    intro: [
      "De gemeente Veere beslaat **het grootste deel van Walcheren**: van het vestingstadje Veere aan het Veerse Meer tot de badplaatsen **Domburg, Oostkapelle, Westkapelle en Zoutelande** aan de kust. Daartussen liggen dorpen als Serooskerke, Koudekerke en Aagtekerke, midden in het polderland. Vanuit ons magazijn rijden we er bijna anderhalf uur over.",
      "Langs de kust staan **veel vakantiewoningen, chalets en appartementen**. In het seizoen zijn ze druk bezet, in de winter staan ze vaak leeg. In het voorjaar ruikt zo'n huisje dan **muf, met beslagen ramen of schimmel in de hoeken**. Dat moet weg voor de eerste gasten komen.",
    ],
    bouw: {
      kop: "Vakantiewoningen achter de duinen en dorpshuizen in de polder",
      alineas: [
        "**Een woning die maanden onverwarmd en dicht staat**, neemt het vocht van de zeelucht op. Matrassen, gordijnen en houten afwerking voelen klam aan, en in een badkamer zonder ventilatie zet zich schimmel op de voegen. **Droog eerst, en maak daarna schoon en schilder**: wie meteen verft, sluit het vocht in. Een droger die een paar dagen draait met de ramen dicht, maakt in het voorjaar een groot verschil.",
        "In de polderdorpen gaat het om **oudere boerderijen en dorpshuizen op zeeklei**, vaak zonder goede vochtkering. Bij een renovatie met nieuwe vloer en stucwerk droogt u dan een **koude, dikke muur** die zijn water traag afgeeft. Zet daar een ventilator naast de droger, gericht op de natste wand, en voeg in de winter wat warmte toe.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een vakantiewoning of chalet in het voorjaar**: compact, zuinig op een standaard stopcontact en vlot van het ene huisje naar het andere te verplaatsen." },
      { key: "ttk350", waarom: "Voor een dorpshuis of boerderij die verbouwd wordt: 70 liter per dag, bereik tot ongeveer 400 m³ voor een volledige verdieping." },
      { key: "revolution", waarom: "**Voor een kruipruimte of een koude ruimte achter de duinen**: de adsorptiedroger blijft ook bij lage temperatuur vocht opnemen en kan via slangen gericht drogen." },
      { key: "ttv4500", waarom: "Brengt in een oud polderhuis droge lucht langs de dikke buitenmuren, waar de vochtige luchtlaag anders blijft hangen." },
    ],
    levering: {
      kop: "Leveren aan de Walcherse kust: één leverdag voor meerdere huisjes",
      alinea:
        "Tot aan de kust van Walcheren is het **bijna anderhalf uur rijden** vanuit Aartselaar. We spreken **de leverdag samen af**. Dat komt goed uit als u meerdere vakantiewoningen tegelijk wilt laten drogen: de technicus zet dan op één dag **per woning het passende toestel**. Ligt een park achter een slagboom of een receptie, vermeld dat dan bij de boeking.",
    },
    afhalen: {
      kop: "Zelf afhalen: een halve dag voor de rit",
      alinea:
        "Aartselaar ligt **net onder Antwerpen, in België**. Vanuit Domburg of Westkapelle bent u heen en terug bijna drie uur onderweg, en dat loont zelden. Laat ons leveren: de technicus plaatst de toestellen, en de offerte maakt vooraf duidelijk wat de levering kost.",
    },
    buren: ["middelburg", "vlissingen", "noord-beveland"],
    faq: [
      {
        q: "Mijn vakantiewoning ruikt muf na de winter. Helpt een bouwdroger?",
        a: "Ja, een muffe geur is bijna altijd vocht dat zich in textiel, hout en muren heeft genesteld. Een paar dagen een droger met de ramen dicht haalt dat eruit. Schimmel op de voegen moet u daarna wel nog schoonmaken; de droger voorkomt dat hij snel terugkomt.",
      },
      {
        q: "Kunnen jullie meerdere vakantiewoningen in één keer drogen?",
        a: "Dat kan. Geef bij de boeking door hoeveel woningen het zijn en hoe groot ze ongeveer zijn. We rijden dan op een afgesproken dag naar het park of de straat en zetten per woning een toestel, zodat u voor de start van het seizoen klaar bent.",
      },
      {
        q: "Leveren jullie in Domburg, Westkapelle en Zoutelande?",
        a: "Ja, de badplaatsen horen bij de gemeente Veere en vallen in onze levering, net als Oostkapelle, Vrouwenpolder en de dorpen in het binnenland. Omdat de rit lang is, spreken we de leverdag met u af en combineren we waar mogelijk adressen.",
      },
      {
        q: "Hoe lang laat ik een droger staan in een huisje dat de hele winter leeg stond?",
        a: "Voor een gewone vakantiewoning is dat vaak een paar dagen tot een week, afhankelijk van hoe vochtig het is. Bij een renovatie met nieuw stucwerk duurt het langer. De technicus meet bij de plaatsing, zodat u weet waar u begint.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "noord-beveland",
    title: "Bouwdroger huren Noord-Beveland, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Noord-Beveland? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Noord-Beveland",
    kicker: "Zeeland · eiland tussen Oosterschelde en Veerse Meer",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Noord-Beveland is **een eiland tussen de Oosterschelde en het Veerse Meer**, en tegelijk één gemeente. De kernen zijn klein: **Kortgene, Wissenkerke, Kamperland, Colijnsplaat, Geersdijk en Kats**. Daarbuiten ligt vooral **open polderland** met akkerbouw, dijken en verspreide boerderijen.",
      "Aan het water liggen **jachthavens, campings en vakantieparken**, vooral rond Kamperland en langs het Veerse Meer. Bij Colijnsplaat begint **de Zeelandbrug** naar Schouwen-Duiveland. Vanuit Aartselaar zijn we ruim een uur onderweg naar het eiland, en ook andere vakmensen komen hier vaak van ver.",
    ],
    bouw: {
      kop: "Polderboerderijen, dijkhuizen en recreatiewoningen",
      alineas: [
        "**Een boerderij of schuur die tot woning verbouwd wordt**, krijgt een nieuwe vloer, een dekvloer en veel stucwerk in een groot volume. De zware **zeeklei** onder het eiland voert water traag af, en de zeewind over de open polder brengt weinig droge buitenlucht. **Een groot toestel per open ruimte** en een ventilator over de vloer houden zo'n verbouwing op schema.",
        "**Recreatiewoningen en chalets** op de parken staan in de winter vaak leeg en koud. Na een lekkage, een gesprongen leiding of een natte winter zit er vocht in vloer en wanden. Een compact toestel dat een paar dagen draait, maakt de woning dan **voor het seizoen** weer fris.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur of boerderij in de polder**: 110 liter per dag en bereik tot ongeveer 600 m³ voor een hoge, open ruimte." },
      { key: "radiaal2250", waarom: "Blaast laag over een verse dekvloer in een grote ruimte, waar de vloer het meeste water bevat en de lucht erboven snel verzadigd raakt." },
      { key: "ttk170", waarom: "**Voor een chalet of recreatiewoning na een lekkage**: compact, licht en met 0,75 kW op een standaard stopcontact." },
      { key: "teddh30", waarom: "Voor een koude stal die in de winter verbouwd wordt: de kachel brengt de ruimte op temperatuur zodat de droger rendement haalt. Vraagt krachtstroom." },
    ],
    levering: {
      kop: "Leveren op Noord-Beveland: op een afgesproken dag, via de A58",
      alinea:
        "We rijden **over Bergen op Zoom en de A58** tot bij Goes en dan het eiland op, ruim een uur onderweg. **De leverdag spreken we samen af**, en we combineren die graag met adressen op Walcheren of Zuid-Beveland. Ligt uw boerderij aan een smalle dijkweg of een onverhard erf, **vermeld dat bij de boeking**. Dan weet de technicus waar hij kan uitladen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: over de grens bij Antwerpen",
      alinea:
        "Ons afhaalpunt ligt **bij Antwerpen, in België**. Vanaf Noord-Beveland rijdt u heen en terug ruim twee uur. Voor een los toestel kan dat als u toch die kant op moet. Voor een verbouwde boerderij is leveren handiger, ook omdat een groot toestel rechtop vervoerd moet worden.",
    },
    buren: ["veere", "goes"],
    faq: [
      {
        q: "Hoeveel toestellen vraagt een verbouwde boerderij op Noord-Beveland?",
        a: "Dat bepalen de inhoud van het gebouw en de hoeveelheid nat werk. Reken op een groot toestel per open ruimte en een ventilator waar de nieuwe dekvloer ligt. Geef bij de boeking oppervlakte en hoogte door, dan rekenen we het vooraf uit.",
      },
      {
        q: "Mijn chalet op een vakantiepark had een lekkage. Wat nu?",
        a: "Eerst het lek dicht en het staande water weg, dan pas drogen. Een droger is bedoeld voor het vocht dat in vloer en wanden achterblijft. In een chalet volstaat meestal een compact toestel; bij een zwevende vloer kan gericht drogen via slangen nodig zijn.",
      },
      {
        q: "Rijden jullie ook naar Kamperland en Colijnsplaat?",
        a: "Ja, het hele eiland valt in onze levering, van Kamperland en Wissenkerke tot Colijnsplaat bij de Zeelandbrug. Omdat de rit lang is, plannen we een leverdag samen met u en rijden we waar mogelijk meer adressen in de buurt.",
      },
      {
        q: "Is er op een afgelegen erf genoeg stroom voor een bouwdroger?",
        a: "Voor een droger wel: ook de grote modellen draaien op een standaard stopcontact van 230 volt. Alleen de bouwkachel vraagt een krachtstroomaansluiting van 400 volt. De technicus controleert dat bij de levering. Is er geen krachtstroom, dan werken we zonder kachel en duurt het drogen langer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "schouwen-duiveland",
    title: "Bouwdroger huren Schouwen-Duiveland, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Schouwen-Duiveland? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Schouwen-Duiveland",
    kicker: "Zeeland · Zierikzee en de dorpen tussen duin en dijk",
    rit: { afstand: "circa 115 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Schouwen-Duiveland is **het noordelijkste eiland van Zeeland**, tussen de Oosterschelde en het Grevelingenmeer. **Zierikzee** is de oude hoofdplaats, met grachten, havenpoorten en de onvoltooide **Sint-Lievensmonstertoren**. Verder horen er dorpen bij als **Brouwershaven, Bruinisse, Nieuwerkerk en Burgh-Haamstede**, en aan de kust **Renesse** met zijn duinen.",
      "Het eiland werd **in 1953 zwaar getroffen door de watersnood**. In Ouwerkerk herinnert het Watersnoodmuseum daaraan. Veel dorpen zijn na die ramp **hersteld of opnieuw opgebouwd**, en die woningen uit de jaren vijftig zijn nu aan een grondige renovatie toe. Vanuit Aartselaar rijden we er ongeveer anderhalf uur over.",
    ],
    bouw: {
      kop: "Monumenten in Zierikzee, wederopbouw in de dorpen",
      alineas: [
        "**In de binnenstad van Zierikzee** staan veel oude koopmanshuizen en pakhuizen, vaak met **dikke muren en houten vloeren**. Bij een restauratie komt er nieuw kalk- of stucwerk op muren die al eeuwen vocht opnemen en weer afgeven. Droog daar **rustig en gelijkmatig**: wie te snel droogt, laat het hout werken en het pleisterwerk barsten.",
        "**De wederopbouwwoningen in de dorpen** zijn eenvoudiger gebouwd, maar krijgen nu na-isolatie, nieuwe vloeren en badkamers. In de duinen rond Renesse en Burgh-Haamstede staan bovendien **veel vakantiehuizen** die na een natte winter vochtig zijn. Op de **zeeklei van de polder** blijven kruipruimtes en vloeren lang nat. Daar werkt een droger het best samen met een ventilator die de lucht in beweging houdt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een wederopbouwwoning die gerenoveerd wordt**: 70 liter per dag, ruim genoeg voor een benedenverdieping met nieuwe vloer en stucwerk." },
      { key: "ttk170", waarom: "Voor een kamer in een Zierikzees pand of een vakantiehuis in Renesse: compact, stil, op een standaard stopcontact en handzaam op een smalle trap." },
      { key: "revolution", waarom: "**Voor een vochtige kruipruimte op de polderklei**: de adsorptiedroger blaast droge lucht via slangen onder de vloer, ook als het daar koud is." },
      { key: "ttv4500", waarom: "In een oud koopmanshuis met diepe kamers verdeelt hij de droge lucht, zodat de achterste ruimte niet achterblijft." },
    ],
    levering: {
      kop: "Leveren op Schouwen-Duiveland: een lange rit, dus op afspraak",
      alinea:
        "Schouwen-Duiveland is voor ons **een van de verste ritten**: via Bergen op Zoom en Tholen over de Philipsdam, of via Goes en de Zeelandbrug, ongeveer anderhalf uur. Daarom **spreken we de leverdag samen af**. In de smalle straten van Zierikzee kan de bestelwagen niet overal voor de deur staan; geef bij de boeking door waar we kunnen laden, dan neemt de technicus een steekwagen mee.",
    },
    afhalen: {
      kop: "Afhalen: drie uur rijden voor een toestel",
      alinea:
        "Heen en terug naar ons magazijn bij Antwerpen bent u vanaf het eiland **ongeveer drie uur onderweg**. Voor één toestel weegt dat zelden op. Laat ons leveren: de technicus zet de toestellen op de juiste plek, en de offerte vermeldt vooraf wat de rit kost.",
    },
    buren: ["noord-beveland", "tholen"],
    faq: [
      {
        q: "Hoe droog ik een gerestaureerd pand in de binnenstad van Zierikzee?",
        a: "Geleidelijk, met de ramen dicht en een droger die niet op de hoogste stand hoeft. Oude muren en houten vloeren verdragen geen te snelle droging. De technicus meet bij de start hoeveel vocht er in muur en vloer zit, en bij het ophalen opnieuw.",
      },
      {
        q: "Mijn woning uit de jaren vijftig krijgt nieuwe vloeren. Wat heb ik nodig?",
        a: "Meestal een middelgrote droger per verdieping en, bij een nieuwe dekvloer, een ventilator die laag over de vloer blaast. Is de kruipruimte vochtig, dan kan gericht drogen met een adsorptiedroger zinvol zijn. Geef de oppervlakte door, dan stellen we het pakket samen.",
      },
      {
        q: "Welke weg neemt de bestelwagen naar Zierikzee?",
        a: "Dat hangt af van de andere adressen die dag. Vanaf Antwerpen rijden we via Bergen op Zoom en Tholen over de Philipsdam en de Grevelingendam, of via de A58 en de Zeelandbrug. In beide gevallen is het ongeveer anderhalf uur, en daarom leveren we op afspraak.",
      },
      {
        q: "Kunnen jullie vakantiehuizen in Renesse voor het seizoen drogen?",
        a: "Ja. Een huis in de duinen dat de hele winter dicht stond, heeft vaak vocht in textiel, hout en hoeken opgenomen. Een compact toestel met de ramen dicht haalt dat er in een paar dagen uit. Gaat het om meerdere huizen, dan plannen we ze op dezelfde leverdag.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tholen",
    title: "Bouwdroger huren Tholen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tholen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tholen",
    kicker: "Zeeland · het eiland tegen de Brabantse Wal",
    rit: { afstand: "circa 60 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Tholen is **het Zeeuwse eiland dat het dichtst bij Brabant ligt**: alleen het Schelde-Rijnkanaal scheidt het stadje Tholen van Halsteren en **de Brabantse Wal** bij Bergen op Zoom. Bij de gemeente horen ook **Sint-Maartensdijk, Sint-Annaland, Stavenisse, Poortvliet, Scherpenisse, Oud-Vossemeer** en, aan de overkant van het water, **Sint Philipsland**.",
      "Het eiland is **landbouwgrond op zeeklei**, met dorpen die rond een kerk en een haventje gegroeid zijn. De bebouwing is overwegend **laag**: rijwoningen en twee-onder-een-kappers in de kernen, boerderijen en **dijkwoningen** daarbuiten. Met ongeveer vijftig minuten rijden is Tholen voor ons het dichtstbij gelegen deel van Zeeland.",
    ],
    bouw: {
      kop: "Dijkwoningen, dorpskernen en boerderijen op de klei",
      alineas: [
        "**Een woning tegen of op de dijk** heeft vaak een lager gelegen vertrek aan de polderkant, met **een muur die tegen de grond staat**. Na een natte periode trekt daar vocht in. Bij een renovatie met nieuw stucwerk wilt u weten welk deel bouwvocht is en welk deel van buiten komt. **De technicus meet het** bij de plaatsing.",
        "**In de dorpskernen** worden oudere rijwoningen en vrijstaande huizen verbouwd: een aanbouw met nieuwe vloer, een keuken, een badkamer. Op de zware klei loopt een bouwput na regen langzaam leeg. Een nieuwe dekvloer in een aanbouw heeft daardoor vaak **meer water te verliezen** dan de planning voorziet. Een droger op het juiste formaat houdt de vloerlegger op zijn datum.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een aanbouw met nieuwe dekvloer in een dorpswoning**: met 70 liter per dag ruim voldoende voor aanbouw en woonkamer samen." },
      { key: "ttk170", waarom: "Voor **het lage vertrek aan de polderkant van een dijkwoning**: compact, op een standaard stopcontact, en snel weer weg als de muur droog is." },
      { key: "radiaal2250", waarom: "Richt de luchtstroom op een natte muur of over de vloer van een aanbouw, waar de lucht anders stilstaat en verzadigd raakt." },
      { key: "ttk650", waarom: "**Voor een verbouwde schuur of een boerderij in de polder**, waar 110 liter per dag nodig is om een hoog volume bij te houden." },
    ],
    levering: {
      kop: "Leveren op Tholen: dichtbij, via Bergen op Zoom",
      alinea:
        "Tholen ligt **ongeveer vijftig minuten** van Aartselaar, via de A12 tot bij Bergen op Zoom en dan het kanaal over. We **spreken de leverdag samen af** en rijden die vaak samen met adressen in West-Brabant. Voor Sint Philipsland of een boerderij aan een smalle polderweg helpt het als u **bij de boeking aangeeft waar de bestelwagen kan staan**.",
    },
    afhalen: {
      kop: "Zelf afhalen: van Tholen naar Aartselaar is goed te doen",
      alinea:
        "Van alle Zeeuwse gemeenten ligt Tholen **het dichtst bij ons magazijn**, met een rit van bijna twee uur heen en terug samen. Voor één toestel en een ruime auto kan afhalen dus passen. Klap de achterbank plat, want **een droger moet rechtop mee**.",
    },
    buren: ["bergen-op-zoom", "steenbergen", "reimerswaal", "schouwen-duiveland"],
    faq: [
      {
        q: "Mijn dijkwoning heeft een vochtige muur aan de polderkant. Is dat bouwvocht?",
        a: "Niet altijd. Een muur die tegen de dijk of de grond staat, krijgt bij natte periodes vocht van buiten, en dat komt terug als het toestel weg is. Na een renovatie helpt een droger wel om het nieuwe stucwerk droog te krijgen; de meting toont welk deel van buiten komt.",
      },
      {
        q: "Rijden jullie ook naar Sint Philipsland en Stavenisse?",
        a: "Ja, alle kernen van de gemeente Tholen vallen in onze levering, ook Sint Philipsland aan de overkant van het water en Stavenisse aan de Oosterschelde. We spreken een leverdag met u af en combineren die waar mogelijk met andere adressen op het eiland.",
      },
      {
        q: "Hoe lang heeft een dekvloer in een aanbouw nodig om te drogen?",
        a: "Dat hangt af van het type, de dikte en de grenswaarde van uw vloerlegger. Een zandcementvloer van een paar centimeter heeft zonder hulp weken nodig, met een droger en een ventilator gaat dat duidelijk sneller. De technicus meet bij de start en bij het ophalen.",
      },
      {
        q: "Is afhalen vanuit Tholen de moeite waard?",
        a: "Voor een los toestel wel: u rijdt via Bergen op Zoom en de A12 in een klein uur naar Aartselaar. Voor meerdere toestellen of een verbouwing waar ook een ventilator bij moet, is levering eenvoudiger. Dan plaatst de technicus alles en meet hij meteen.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
