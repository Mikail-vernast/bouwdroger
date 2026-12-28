import type { Gemeente } from "../gemeenten.js";

/**
 * De Nederlandse teksten van de gemeentepagina's in deze provincie, gesleuteld
 * op de slug. Eén chunk per provincie: zie `laders.ts`.
 */
const G: Gemeente[] = [
  {
    slug: "bergen-op-zoom",
    title: "Bouwdroger huren Bergen op Zoom, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bergen op Zoom? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bergen op Zoom",
    kicker: "Noord-Brabant · stad aan de Brabantse Wal",
    rit: { afstand: "circa 50 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Bergen op Zoom ligt op ongeveer veertig minuten van ons magazijn, via de A12 langs de haven en daarna de A4. De stad ligt **tegen de Brabantse Wal**, de steilrand waar de hoge zandgrond van West-Brabant overgaat in de lage zeeklei langs de Oosterschelde. Rond de Grote Markt staan de Sint-Gertrudiskerk, in de stad bekend als **de Peperbus**, en het Markiezenhof.",
      "Halsteren en Lepelstraat, aan de noordkant, horen ook bij de gemeente. Daar ligt de grond lager en is hij kleiiger. Wie in Bergen op Zoom verbouwt, heeft binnen een paar kilometer met twee soorten ondergrond te maken. **Dat verschil merkt u in de kelder en aan de vloer**, niet aan de gevel.",
    ],
    bouw: {
      kop: "Binnenstadspanden op de helling, woningen op de klei",
      alineas: [
        "In de oude kern staan **smalle, diepe panden** met een kelder of een opkamer, vaak eeuwenoud en meermaals verbouwd. Wie zo'n pand splitst in appartementen of de verdiepingen opnieuw laat stucen, brengt veel water in oud metselwerk dat zijn vocht traag loslaat. Een droger per verdieping, met de deuren dicht, werkt daar beter dan één groot toestel in de gang.",
        "Aan de voet van de Wal komt grondwater van de hoge zandrug naar boven: **kwelwater**. Een kruipruimte of kelder in dat lage deel blijft daardoor vochtiger dan dezelfde ruimte op de helling. Na een nieuwe dekvloer wilt u weten of het vocht uit de vloer komt of van onderen. **Dat meet de technicus bij de plaatsing.**",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een binnenstadspand dat per verdieping gestuct wordt**: 70 liter per dag op een standaard stopcontact, genoeg voor een etage met hoge plafonds." },
      { key: "revolution", waarom: "Voor **een koele kelder onder een oud pand** in de binnenstad: een condensdroger wordt daar traag, een adsorptiedroger blijft doorwerken." },
      { key: "radiaal2250", waarom: "Een nieuwe dekvloer in een woning in Halsteren droogt gelijkmatiger als deze ventilator **vlak over de vloer blaast** en de lucht niet laat stilstaan." },
      { key: "teddh20", waarom: "Deze kachel warmt een onverwarmde benedenverdieping op de klei eerst op tot boven 15 °C. Pas daarboven rendeert een condensdroger goed." },
    ],
    levering: {
      kop: "Leveren in Bergen op Zoom: de leverdag spreken we samen af",
      alinea:
        "Leveren in Nederland gaat **op afspraak**. U kiest een leverdatum bij de boeking, en waar het kan combineren we de rit met andere adressen in West-Brabant. In de binnenstad zijn de straten smal: vermeld bij uw boeking waar het pand ligt en waar de bestelwagen kan stoppen. De technicus plaatst de toestellen, stelt ze in en **meet de vochtigheid bij de start**.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: een rit over de A4 en de A12",
      alinea:
        "Ons afhaalpunt ligt **net onder Antwerpen**, ongeveer veertig minuten rijden zonder file. Moet u toch richting Antwerpen, dan kunt u een toestel meenemen. Reken op **25 tot 40 kg per droger** en vervoer hem rechtop; in een personenauto past er doorgaans één.",
    },
    buren: ["woensdrecht", "roosendaal", "steenbergen", "tholen"],
    faq: [
      {
        q: "Mijn huis staat aan de voet van de Brabantse Wal. Waarom blijft de kelder nat?",
        a: "Aan de voet van de Wal komt grondwater van de hogere zandgrond naar boven. Een kelder of kruipruimte daar krijgt dat vocht van onderen aangevoerd. Een bouwdroger haalt het bouwvocht na een verbouwing weg, maar lost aanhoudend kwelwater niet op. De meting bij de start laat zien welk van de twee speelt.",
      },
      {
        q: "Leveren jullie ook in Halsteren en Lepelstraat?",
        a: "Ja, in de hele gemeente Bergen op Zoom, dus ook in Halsteren, Lepelstraat en de buitengebieden richting de Oosterschelde. De leverdag spreken we met u af, en waar het past combineren we de rit met andere adressen in de buurt.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een oud pand in de binnenstad?",
        a: "Meestal één droger per verdieping waar gestuct of gemetseld is, met de deuren dicht zodat elke etage een eigen droogzone wordt. Hoge plafonds tellen mee in het volume. De technicus rekent het ter plaatse na en past het aantal aan als het pand groter blijkt dan de plattegrond doet vermoeden.",
      },
      {
        q: "Komen jullie uit België, en wat betekent dat voor mijn offerte?",
        a: "Ons magazijn staat in Aartselaar, net onder Antwerpen. Voor u betekent dat vooral een korte rit over de grens. De offerte maakt vooraf duidelijk wat u betaalt voor huur, levering, plaatsing en ophaling, zodat er achteraf geen verrassingen zijn.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "woensdrecht",
    title: "Bouwdroger huren Woensdrecht, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Woensdrecht? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Woensdrecht",
    kicker: "Noord-Brabant · dorpen op de Wal, tegen de grens",
    rit: { afstand: "circa 40 km", tijd: "ongeveer een halfuur" },
    intro: [
      "Woensdrecht is een gemeente van **vijf dorpen**: Hoogerheide, Huijbergen, Ossendrecht, Putte en Woensdrecht zelf. Ze liggen op en langs **de Brabantse Wal**, met bos en heide op de zandrug en aan de westkant de lage polders richting het Schelde-Rijnkanaal. Naast Hoogerheide ligt de vliegbasis Woensdrecht.",
      "**Putte** ligt op de grens: het ene deel van het dorp hoort bij Woensdrecht, het andere bij Kapellen. Vanuit Aartselaar bent u er in ongeveer een halfuur, **een van onze kortste ritten naar Nederland**. Aan de oostkant loopt het groen door in het grensoverschrijdende park met de Kalmthoutse Heide.",
    ],
    bouw: {
      kop: "Dorpswoningen op het zand, polderhuizen aan de voet van de Wal",
      alineas: [
        "Op de zandrug staan vooral **vrijstaande en halfvrijstaande woningen** met tuin, vaak uit de jaren zestig en zeventig. Ze krijgen nu nieuwe isolatie en vaak **een nieuwe dekvloer met vloerverwarming**. Zandgrond voert water goed af, dus het vocht in zo'n verbouwing is vooral bouwvocht: stucwerk, tegellijm, een vers gegoten vloer.",
        "Aan de voet van de Wal, naar de polder toe, staat het grondwater hoger en drukt **kwel** van onderen tegen de vloer. Een woning met **een kruipruimte onder een houten vloer** heeft daar eerder last van muffe lucht en vocht in de plinten. Wie er verbouwt, moet bouwvocht en grondvocht uit elkaar houden, en dat begint met een meting.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een gerenoveerde woning uit de jaren zestig in Hoogerheide**: 70 liter per dag, ruim genoeg voor een benedenverdieping met nieuwe vloer en nieuw stucwerk." },
      { key: "radiaal2250", waarom: "Een **nieuwe dekvloer met vloerverwarming** droogt sneller als deze ventilator er gericht overheen blaast, kamer per kamer." },
      { key: "ttk170", waarom: "Voor één slaapkamer of een badkamer in een dorpswoning in Huijbergen of Ossendrecht: compact, 50 liter per dag op een standaard stopcontact." },
      { key: "ttv4500", waarom: "In een polderwoning met een **vochtige kruipruimte** helpt hij de lucht in beweging te houden, zodat de droger in de woonkamer er vat op krijgt." },
    ],
    levering: {
      kop: "Leveren in Woensdrecht: korte rit, leverdag in overleg",
      alinea:
        "Woensdrecht ligt **net over de grens**, een halfuur rijden over de A12. We leveren op afspraak: u kiest een leverdatum, en vaak combineren we de rit met adressen in Bergen op Zoom of de Noorderkempen. Ligt uw woning aan een bosweg of een smalle dijk, meld dat dan bij het boeken. **De technicus plaatst, stelt in en meet**, zodat u bij het ophalen ziet wat er veranderd is.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een halfuur over de A12",
      alinea:
        "Vanuit Woensdrecht is afhalen **een redelijke optie**: het afhaalpunt ligt op ongeveer een halfuur, via de A12 langs de haven. Een droger weegt **25 tot 40 kg** en reist rechtop. Moet de vloer gemeten worden of hebt u meerdere toestellen nodig, laat dan leveren.",
    },
    buren: ["bergen-op-zoom", "roosendaal", "reimerswaal", "kapellen", "essen"],
    faq: [
      {
        q: "Ik woon in het Nederlandse deel van Putte. Leveren jullie daar ook?",
        a: "Ja. Putte ligt voor ons dichtbij, aan beide kanten van de grens. Vermeld bij de boeking het volledige adres met postcode, dan weet de technicus meteen aan welke kant van de grens hij moet zijn. De leverdag spreken we samen af.",
      },
      {
        q: "Hoe lang moet een nieuwe dekvloer met vloerverwarming drogen voor de tegelzetter komt?",
        a: "Dat hangt af van de dikte en het soort dekvloer; een cementgebonden vloer van zes centimeter heeft zonder hulp al gauw maanden nodig. Met een droger en een vloerventilator gaat dat merkbaar sneller. Laat altijd meten voor er tegels of parket op komen, want het restvocht bepaalt of de vloer klaar is, niet de datum.",
      },
      {
        q: "Mijn woning onder de Wal ruikt muf na de verbouwing. Helpt een bouwdroger?",
        a: "Voor het bouwvocht van de verbouwing wel. Is de kruipruimte zelf nat door kwel of hoog grondwater, dan blijft dat vocht terugkomen en is een droger alleen een tijdelijke oplossing. De technicus meet bij de plaatsing hoe vochtig vloer en muren zijn, zodat u weet wat u aanpakt.",
      },
      {
        q: "Kan ik een bouwdroger eerder terugbrengen als het sneller droog is?",
        a: "Ja. Mail of bel ons zodra u denkt dat het droog is, dan spreken we een moment af om het toestel op te halen of in Aartselaar terug te brengen. Bij een droogpakket hoort een eindmeting: die bepaalt of de ruimte echt droog is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "roosendaal",
    title: "Bouwdroger huren Roosendaal, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Roosendaal? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Roosendaal",
    kicker: "Noord-Brabant · spoorstad aan de grens",
    rit: { afstand: "circa 60 km", tijd: "ongeveer drie kwartier" },
    intro: [
      "Roosendaal groeide als **spoorwegknooppunt** aan de lijn tussen Antwerpen en de Randstad, met aftakkingen naar Vlissingen en Breda. Rond het station ligt **een compact centrum**, met daaromheen grote naoorlogse woonwijken zoals Kroeven en Tolberg. Vanuit Aartselaar rijden we er in ongeveer drie kwartier naartoe.",
      "Ook **Wouw, Nispen, Heerle, Moerstraten en Wouwse Plantage** horen bij de gemeente. Nispen grenst aan Essen, en tussen de dorpen liggen akkers en bos op de Brabantse zandgrond. Richting Moerstraten wordt de grond lager en kleiiger.",
    ],
    bouw: {
      kop: "Rijwoningen uit de wederopbouw en dorpshuizen op het zand",
      alineas: [
        "In de wijken rond het centrum staan **rijwoningen en twee-onder-een-kappers uit de jaren vijftig tot zeventig**. Bij een renovatie komen er vaak nieuwe gipsplaatwanden, een nieuwe badkamer en een vloer met vloerverwarming bij. Na de verbouwing is de woning veel luchtdichter dan vroeger, en **het bouwvocht raakt er zonder droger moeilijk uit**.",
        "In Wouw, Heerle en Nispen staan **oudere dorpswoningen en omgebouwde boerderijen**. Een voormalige stal of schuur die woonruimte wordt, krijgt een nieuwe dekvloer op een oude ondergrond, tussen dikke muren die jarenlang onverwarmd stonden. Daar geldt: **eerst opwarmen, daarna drogen**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning in Kroeven of Tolberg die volledig gerenoveerd wordt**: één droger per verdieping, 70 liter per dag op een standaard stopcontact." },
      { key: "ttk650", waarom: "**Voor een omgebouwde schuur of stal** in Wouw of Heerle: een groot volume onder een hoog dak, tot ongeveer 600 m³ met één toestel." },
      { key: "teddh30", waarom: "Deze 30 kW-kachel brengt een **koude boerderijmuur** die maanden onverwarmd stond eerst op temperatuur. Hij werkt op krachtstroom (400 V); daarna haalt de droger zijn rendement." },
      { key: "radiaal2250", waarom: "Na een nieuwe dekvloer in een naoorlogse woning blaast deze ventilator **laag over de vloer**, zodat die van boven gelijk droogt." },
    ],
    levering: {
      kop: "Leveren in Roosendaal: een leverdag die we samen kiezen",
      alinea:
        "Naar Roosendaal is het ongeveer drie kwartier rijden. We leveren **op afspraak**: u kiest een leverdatum, en die combineren we waar mogelijk met andere ritten in West-Brabant. Woont u in een wijk met smalle stoepen of in het centrum, laat dan weten **waar de bestelwagen kort kan staan**. De technicus zet de toestellen per droogzone, stelt ze in en noteert de beginmeting.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar vanuit Roosendaal",
      alinea:
        "Heen en terug naar ons afhaalpunt bent u **ongeveer anderhalf uur onderweg**. Voor één toestel kan dat, vooral als u toch in Antwerpen moet zijn. Een droger moet **rechtop in de auto**. Voor een schuur of een volledige woning zijn al gauw drie of vier toestellen nodig, en dan ligt levering meer voor de hand.",
    },
    buren: ["bergen-op-zoom", "steenbergen", "halderberge", "rucphen", "essen"],
    faq: [
      {
        q: "Hoe droog ik gipsplaat en stucwerk in een luchtdicht gerenoveerde rijwoning?",
        a: "Met de ramen dicht en een droger die het vocht opvangt, niet met de ramen open. Een goed geïsoleerde woning houdt het vocht van stucwerk en tegellijm binnen, en zonder droger blijft het weken in de lucht hangen. Een droger per verdieping met de deuren dicht werkt het snelst.",
      },
      {
        q: "We bouwen een schuur in Wouw om tot woning. Welk toestel past daarbij?",
        a: "Een groot volume onder een hoog dak vraagt een grote condensdroger, vaak aangevuld met een kachel zolang het gebouw nog niet verwarmd wordt. Zolang de schuur koud blijft, haalt een droger weinig uit de lucht. De technicus bekijkt bij de plaatsing hoe groot de ruimte echt is en welke combinatie nodig is.",
      },
      {
        q: "Kan de levering samenvallen met de dag dat de dekvloer gestort is?",
        a: "Liever niet op de stortdag zelf: een verse dekvloer moet eerst uitharden voor u er gericht op gaat drogen. Overleg met uw vloerenlegger wanneer de vloer belast mag worden en spreek dan met ons een leverdag af die daarop aansluit. Zo staat de droger er op het juiste moment.",
      },
      {
        q: "Leveren jullie ook in Nispen en Wouwse Plantage, vlak bij de grens?",
        a: "Ja, in alle kernen van de gemeente Roosendaal, ook in Nispen, Moerstraten en Wouwse Plantage. Nispen ligt vanuit Aartselaar zelfs iets dichterbij dan het centrum. Vermeld bij het boeken het volledige adres en hoe de toegang is, dan rijdt de technicus meteen naar de juiste plek.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "steenbergen",
    title: "Bouwdroger huren Steenbergen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Steenbergen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Steenbergen",
    kicker: "Noord-Brabant · polders op de zeeklei",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Steenbergen ligt **in het polderland** ten noorden van Bergen op Zoom, waar West-Brabant afloopt naar het Volkerak. Het stadje was vroeger **een vestingstad**. Rondom liggen Dinteloord, Kruisland, Nieuw-Vossemeer, Welberg en De Heen, met lange dijken, rechte wegen en akkers vol suikerbieten en uien. Vanuit Aartselaar bent u er in ongeveer vijftig minuten.",
      "De ondergrond verschilt van de rest van West-Brabant: **zeeklei** in plaats van zand. Bij Dinteloord ligt bovendien een groot glastuinbouwgebied. Wie hier bouwt of verbouwt, heeft te maken met een zware bodem die water vasthoudt en **grondwater dat dicht onder het maaiveld staat**.",
    ],
    bouw: {
      kop: "Dijkwoningen, polderboerderijen en vloeren op de klei",
      alineas: [
        "Langs de dijken en in de dorpskernen staan **oudere woningen zonder kelder**, vaak met een lage kruipruimte op de klei. Na een verbouwing blijft het daaronder vochtig, en dat vocht trekt omhoog zodra het huis luchtdichter wordt. **Vloerisolatie of een nieuwe dekvloer** droogt hier trager dan op zandgrond.",
        "Op de **grote polderboerderijen** worden schuren en bijgebouwen omgebouwd tot woning of bedrijfsruimte: veel volume, dikke en koude muren. Daar zet de technicus liever **één grote droger met een kachel** dan drie kleine toestellen die tegen de kou niet opkunnen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een omgebouwde polderschuur** of een grote boerderijwoning: 110 liter per dag en een bereik tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Een **koud bijgebouw op de klei** haalt in het voorjaar zelden 15 °C. Deze kachel brengt de ruimte eerst op temperatuur, zodat de droger zijn werk kan doen." },
      { key: "ttk350", waarom: "Voor een dijkwoning in Dinteloord of Nieuw-Vossemeer die per verdieping gerenoveerd wordt: 70 liter per dag op een standaard stopcontact." },
      { key: "radiaal2250", waarom: "Op een **nieuwe dekvloer boven een vochtige kruipruimte** helpt hij het oppervlak gelijkmatig te drogen voor de vloer erop komt." },
    ],
    levering: {
      kop: "Leveren in Steenbergen en de polderdorpen, op een afgesproken dag",
      alinea:
        "Steenbergen ligt op ongeveer vijftig minuten, via de A12 en de A4 langs Bergen op Zoom. We leveren **op afspraak**: u kiest een leverdatum en wij combineren de rit waar het kan. Ligt de boerderij **aan een smalle dijkweg**, of kan de bestelwagen niet zomaar het erf op, beschrijf dan vooraf de toegang. De technicus plaatst de toestellen en meet bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Steenbergen: ruim anderhalf uur heen en terug",
      alinea:
        "Naar Aartselaar en terug bent u **ruim anderhalf uur onderweg**. Dat loont alleen als u toch richting Antwerpen moet. Voor een polderschuur of een woning met een vochtige kruipruimte **raden we levering aan**: daar bepaalt de opstelling meer dan het toestel zelf.",
    },
    buren: ["bergen-op-zoom", "roosendaal", "halderberge", "moerdijk", "tholen"],
    faq: [
      {
        q: "Waarom droogt mijn nieuwe vloer in de polder trager dan op zandgrond?",
        a: "Op de klei staat het grondwater hoog en houdt de bodem water vast. Een vloer boven een kruipruimte krijgt daardoor van onderen vochtige lucht, terwijl hij van boven moet drogen. Met een droger en een ventilator gaat het sneller, maar laat de kruipruimte ook nakijken op ventilatie.",
      },
      {
        q: "We bouwen een schuur op ons erf om. Kan de bestelwagen tot op het erf?",
        a: "Meestal wel. Loopt de toegang over een smalle dijk of een onverharde weg, vermeld dat dan bij de boeking. Dan houden we er bij de planning rekening mee en weet de technicus hoe hij de toestellen het laatste stuk naar binnen brengt.",
      },
      {
        q: "Is één grote droger beter dan een paar kleine in een open ruimte?",
        a: "In één grote, open ruimte meestal wel: een groot toestel trekt meer water uit de lucht en is makkelijker in de gaten te houden. In een woning met aparte kamers werkt een kleinere droger per zone met de deuren dicht beter. De technicus kiest dat bij de plaatsing op basis van het volume.",
      },
      {
        q: "Leveren jullie ook in De Heen en Welberg?",
        a: "Ja, in alle kernen van de gemeente Steenbergen, ook in De Heen, Welberg en het buitengebied tussen de dorpen. De leverdag spreken we vooraf met u af, en waar het past combineren we de rit met andere adressen in de streek.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "halderberge",
    title: "Bouwdroger huren Halderberge, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Halderberge? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Halderberge",
    kicker: "Noord-Brabant · van de basiliek naar de polder",
    rit: { afstand: "circa 75 km", tijd: "ongeveer een uur" },
    intro: [
      "Halderberge bestaat uit **Oudenbosch, Hoeven, Oud Gastel, Bosschenhoofd en Stampersgat**. Het bekendste gebouw staat in Oudenbosch: **de basiliek**, gebouwd naar het voorbeeld van de Sint-Pieter in Rome. Ernaast staat het Zouavenmuseum. Vanuit Aartselaar rijdt u er in ongeveer een uur naartoe.",
      "De gemeente ligt **op de overgang van zand naar klei**. Hoeven en Bosschenhoofd liggen op de hogere zandgrond met bossen, Oud Gastel en Stampersgat in de lage polders langs de Mark en de Dintel. Binnen één gemeente bouwt u dus op **twee verschillende ondergronden**.",
    ],
    bouw: {
      kop: "Dorpskernen op het zand, polderhuizen op de klei",
      alineas: [
        "In de kernen van Oudenbosch en Hoeven staan **vooroorlogse dorpswoningen** naast nieuwe wijken aan de rand. De oudere huizen hebben dikke bakstenen muren en vaak een opkamer of een kleine kelder. Laat u zo'n huis **opnieuw stucen of een badkamer inbouwen**, dan droogt u een muur die nooit een vochtkering kreeg.",
        "In Oud Gastel en Stampersgat ligt de grond laag en staat het grondwater hoog. Een nieuwbouwwoning krijgt daar meestal een dekvloer met vloerverwarming boven een geïsoleerde kruipruimte. **Die dekvloer moet onder een bepaald restvocht zitten** voor er parket of pvc op mag, en in een luchtdichte woning gaat dat zonder droger traag.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een vooroorlogse dorpswoning in Oudenbosch** die opnieuw gestuct wordt: 70 liter per dag, één droger per verdieping." },
      { key: "radiaal2250", waarom: "Voor **een nieuwe dekvloer in een nieuwbouwwoning in Oud Gastel**: hij blaast laag over het oppervlak tot de vloer klaar is voor parket of pvc." },
      { key: "ttk170", waarom: "Een badkamer of een enkele kamer in Hoeven of Bosschenhoofd droogt hij op een standaard stopcontact, zonder de hele woning in te nemen." },
      { key: "revolution", waarom: "Voor **een kleine kelder of opkamer** in een oude dorpswoning die koel blijft: een adsorptiedroger blijft daar vocht opnemen." },
    ],
    levering: {
      kop: "Leveren in Halderberge: een leverdag die bij uw planning past",
      alinea:
        "Halderberge ligt op **ongeveer een uur rijden**. We leveren **op afspraak**: u kiest een leverdatum die past bij de stukadoor of de vloerenlegger. Waar het kan, combineren we de rit met adressen in Roosendaal of Etten-Leur. De technicus zet de toestellen op hun plaats, stelt ze in en meet vloer en muren bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ongeveer twee uur heen en terug",
      alinea:
        "Afhalen vanuit Halderberge betekent **ongeveer twee uur in de auto**. Voor één klein toestel kan dat, als u toch in de buurt van Antwerpen bent. Moet de dekvloer gemeten worden, **laat dan leveren**: de meting bij de start en bij het ophalen hoort bij het pakket.",
    },
    buren: ["roosendaal", "steenbergen", "moerdijk", "etten-leur", "rucphen"],
    faq: [
      {
        q: "Wanneer mag er parket op mijn nieuwe dekvloer met vloerverwarming?",
        a: "Pas als het restvocht onder de norm van de parketlegger zit, en die is voor een vloer met vloerverwarming strenger dan zonder. Een meting geeft daar zekerheid over. Met een droger en een vloerventilator haalt u die waarde sneller dan door af te wachten, vooral in een luchtdichte nieuwbouwwoning.",
      },
      {
        q: "Hoe droog ik een oude muur zonder vochtkering na nieuw stucwerk?",
        a: "Met geduld en met een droger in een gesloten ruimte. Een oude bakstenen muur neemt veel water op van het nieuwe stucwerk en geeft het traag weer af. Reken eerder op weken dan op dagen, en laat bij de start meten zodat u later kunt vergelijken.",
      },
      {
        q: "Kunnen jullie de levering afstemmen op de dag dat de stukadoor klaar is?",
        a: "Ja, en daarom leveren we in Nederland op afspraak. Geef ons de datum waarop het stucwerk af is, dan kiezen we een leverdag die daar direct op volgt. Zo begint het drogen meteen en staat de droger niet in de weg zolang er nog gewerkt wordt.",
      },
      {
        q: "Leveren jullie ook in Stampersgat en Bosschenhoofd?",
        a: "Ja, in alle vijf de kernen van Halderberge en in het buitengebied ertussen. Woont u aan de polderdijk of op een afgelegen erf, beschrijf dan vooraf de toegang, zodat de technicus weet waar hij kan uitladen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "rucphen",
    title: "Bouwdroger huren Rucphen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Rucphen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Rucphen",
    kicker: "Noord-Brabant · vijf dorpen op het zand",
    rit: { afstand: "circa 65 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Rucphen is een **landelijke gemeente van vijf dorpen**: Rucphen, Sint Willebrord, Sprundel, Schijf en Zegge. Langs de wegen tussen de kernen loopt **lintbebouwing**, met daaromheen akkers, weilanden en de Rucphense bossen.",
      "De grond is hier **Brabants zand**, net als in de Kempen aan de Belgische kant. Water zakt makkelijk weg en kelders zijn er minder nat dan in de polder. Het vocht in een woning komt vooral **uit de verbouwing zelf**. Over de E19 en de A58 is het vanuit Aartselaar ongeveer vijftig minuten rijden.",
    ],
    bouw: {
      kop: "Dorpshuizen langs de lintweg en zelfbouw aan de rand",
      alineas: [
        "Langs de lintwegen staan **vrijstaande woningen en oude boerderijen**, vaak in fasen verbouwd door de bewoners zelf. Een uitbouw, een nieuwe keuken, een zolder die slaapkamer wordt: elke fase brengt nieuw stucwerk of een nieuwe vloer, en **elke fase moet droog zijn** voor de volgende begint.",
        "Aan de rand van Sint Willebrord en Rucphen kwamen **nieuwbouwwijken** bij, met woningen die vanaf het begin luchtdicht en goed geïsoleerd zijn. In zo'n huis **kan het bouwvocht nergens heen**: dekvloer en spuitwerk drogen niet vanzelf uit zolang de ramen dicht blijven en de vloerverwarming nog niet aan mag.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een zolder die slaapkamer wordt** of een kleine uitbouw: compact, licht genoeg om naar boven te dragen, op een standaard stopcontact." },
      { key: "ttk350", waarom: "Voor **een luchtdichte nieuwbouwwoning in Sint Willebrord** waar dekvloer en spuitwerk tegelijk moeten drogen: 70 liter per dag per verdieping." },
      { key: "radiaal2250", waarom: "Een dekvloer waarop de verwarming nog niet aan mag, krijgt met deze ventilator een gelijkmatige luchtstroom en droogt zonder warmte toch door." },
      { key: "ttv4500", waarom: "In een **langgerekte boerderijwoning** langs de lintweg verplaatst hij de droge lucht van de ene kant naar de andere, zodat geen hoek achterblijft." },
    ],
    levering: {
      kop: "Leveren in Rucphen en de dorpen: de leverdag kiezen we samen",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer vijftig minuten** naar Rucphen. In Nederland leveren we **op afspraak**: u kiest een leverdatum die bij uw verbouwing past, en wij stemmen de rit af op andere adressen in de buurt. Bij een woning aan de lintweg kan de bestelwagen meestal de oprit op. De technicus plaatst de toestellen en meet vloer en muren voor hij vertrekt.",
    },
    afhalen: {
      kop: "Afhalen vanuit Rucphen: reken op anderhalf tot twee uur",
      alinea:
        "Heen en terug naar ons afhaalpunt bent u **anderhalf tot twee uur onderweg**, afhankelijk van het verkeer rond Antwerpen. Verbouwt u in fasen en hebt u telkens één toestel nodig, dan kan dat lonen. Kom met **een auto waarin de droger rechtop past**.",
    },
    buren: ["roosendaal", "halderberge", "etten-leur", "zundert"],
    faq: [
      {
        q: "Ik verbouw in fasen. Kan ik de droger telkens naar de volgende ruimte verhuizen?",
        a: "Ja. Een droger is verplaatsbaar en hoeft niet opnieuw ingesteld te worden. Leeg wel eerst het waterreservoir of koppel de afvoerslang los. Gaat het om een droogpakket met meting, overleg dan even met ons, want de meting hoort bij de ruimte waarvoor het pakket bedoeld is.",
      },
      {
        q: "Mijn nieuwbouwwoning is luchtdicht. Moet ik niet gewoon ventileren?",
        a: "Ventileren helpt een beetje, maar bij koud of vochtig weer haalt het weinig water uit een dekvloer. Een droger met de ramen dicht onttrekt het vocht rechtstreeks aan de lucht, en dat werkt in een luchtdicht huis veel beter. Laat de mechanische ventilatie draaien zoals de installateur ze heeft ingesteld.",
      },
      {
        q: "Hoeveel stroom verbruikt een bouwdroger op een standaard stopcontact?",
        a: "Een compacte condensdroger vraagt ongeveer 0,75 kW, een middelgrote ongeveer 1,1 kW. Ze draaien wel dag en nacht. Zet niet te veel zware toestellen op dezelfde groep, en vraag het de technicus bij de plaatsing als u twijfelt welk stopcontact op welke groep zit.",
      },
      {
        q: "Komen jullie ook naar Schijf en Zegge, buiten de grotere kernen?",
        a: "Ja, we leveren in alle dorpen van de gemeente Rucphen en in het buitengebied. Ligt de woning aan een smalle zijweg, vermeld dat dan bij het boeken, zodat de technicus weet welke route hij neemt en waar hij de bestelwagen kwijt kan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "zundert",
    title: "Bouwdroger huren Zundert, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Zundert? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Zundert",
    kicker: "Noord-Brabant · het corsodorp aan de grens",
    rit: { afstand: "circa 50 km", tijd: "ongeveer veertig minuten" },
    intro: [
      "Zundert is in heel Nederland bekend om **het bloemencorso**, waarvoor de buurtschappen elk jaar wagens met dahlia's bekleden, en als geboortedorp van Vincent van Gogh. Het is ook een gemeente van **boomkwekerijen**: rond het dorp staan velden vol jonge bomen en heesters op de lichte zandgrond.",
      "Bij de gemeente horen ook **Rijsbergen, Wernhout, Achtmaal en Klein-Zundert**. Wernhout en Achtmaal liggen vlak bij de grens met Wuustwezel en Hoogstraten. Via de E19 is Zundert vanuit Aartselaar **ongeveer veertig minuten rijden**.",
    ],
    bouw: {
      kop: "Dorpswoningen, kwekerswoningen en loodsen op het zand",
      alineas: [
        "In de dorpen staan **vrijstaande woningen op ruime percelen**, vaak met een bedrijfsgedeelte of een loods ernaast. Een kwekerswoning in renovatie of **een kantoor dat in een loods wordt ingebouwd** krijgt nieuwe binnenwanden, een nieuwe vloer en nieuw stucwerk, in een ruimte die eerder alleen voor opslag diende.",
        "Zandgrond voert water goed af, dus kelders en kruipruimtes zijn hier zelden zo nat als op de klei. Het vocht na een verbouwing is vooral **bouwvocht**, en de vraag is hoe snel dat eruit kan. **In een loods met een hoog dak** zit dat vocht in een groot volume lucht, en daar schiet een te klein toestel tekort.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kantoor of kantine die in een loods wordt ingebouwd**: 110 liter per dag, tot ongeveer 600 m³ per toestel." },
      { key: "ttk350", waarom: "Voor een **kwekerswoning of vrijstaande dorpswoning** die per verdieping gerenoveerd wordt: 70 liter per dag op een standaard stopcontact." },
      { key: "teddh20", waarom: "Een loods die in het najaar nog niet verwarmd wordt, brengt deze kachel boven de 15 °C, zodat stucwerk en droger op gang komen. Hij werkt op krachtstroom (400 V)." },
      { key: "ttv4500", waarom: "In een hoge ruimte blijft de vochtige lucht onderaan hangen. Deze ventilator zet ze in beweging, zodat **nieuwe wanden tot boven** gelijk drogen." },
    ],
    levering: {
      kop: "Leveren in Zundert: via de E19, op een afgesproken dag",
      alinea:
        "We rijden **over de E19** en zijn in ongeveer veertig minuten in Zundert. We leveren op afspraak: u kiest een leverdatum die aansluit op uw aannemer, en vaak combineren we de rit met Breda of de grensdorpen. Op een bedrijfserf of bij een loods laat u vooraf weten waar de toestellen moeten komen. **De technicus plaatst, stelt in en meet** bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: anderhalf uur heen en terug",
      alinea:
        "Vanuit Zundert bent u **ongeveer anderhalf uur onderweg** om een toestel in Aartselaar te halen en terug te komen. Met een bestelwagen of aanhanger kunt u er meerdere tegelijk meenemen. Een droger reist **rechtop** en weegt 25 tot 40 kg.",
    },
    buren: ["rucphen", "etten-leur", "breda", "wuustwezel", "hoogstraten"],
    faq: [
      {
        q: "We bouwen een kantoor in onze loods. Hoeveel drogers hebben we nodig?",
        a: "Dat hangt af van het volume van de afgesloten ruimte, niet van de hele loods. Wordt het kantoor met wanden en een plafond afgescheiden, dan droogt u alleen dat deel en volstaat vaak één groot toestel. Staat het open in de loods, dan werkt een droger slecht; de technicus bekijkt dat bij de plaatsing.",
      },
      {
        q: "Kan een bouwdroger in een onverwarmde loods werken?",
        a: "Pas goed als de temperatuur boven ongeveer 15 °C komt. Een condensdroger haalt in een koude ruimte veel minder water uit de lucht. Daarom zetten we in het najaar en de winter vaak een elektrische kachel naast de droger, zodat de ruimte eerst opwarmt en daarna droogt.",
      },
      {
        q: "Leveren jullie in Wernhout en Achtmaal, vlak bij de Belgische grens?",
        a: "Ja. Die dorpen liggen voor ons op de route, vlak over de grens. Vermeld bij het boeken het volledige adres met postcode, dan spreken we de leverdag samen af en weet de technicus meteen waar hij moet zijn.",
      },
      {
        q: "Kan ik de huur verlengen als de vloer na de afgesproken periode nog niet droog is?",
        a: "Ja. Laat het ons weten voordat het ophalen gepland staat, dan schuiven we dat op. Bij een droogpakket bepaalt de eindmeting of het werk klaar is. Is de vloer dan nog te nat, dan bespreken we samen hoe lang het toestel nog blijft staan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "moerdijk",
    title: "Bouwdroger huren Moerdijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Moerdijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Moerdijk",
    kicker: "Noord-Brabant · aan het Hollandsch Diep",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "De gemeente Moerdijk ligt **aan het Hollandsch Diep**, waar de A16 en het spoor over de Moerdijkbruggen naar Holland gaan. Naast het dorp Moerdijk ligt **een groot haven- en industriegebied** met chemie, logistiek en opslag. Vanuit Aartselaar rijden we er in ongeveer een uur naartoe.",
      "De woonkernen liggen verspreid over **de zeekleipolders**: Zevenbergen, Klundert, Fijnaart, Standdaarbuiten, Zevenbergschen Hoek, Heijningen en Noordhoek. **Willemstad en Klundert** zijn oude vestingstadjes met wallen en grachten; Willemstad heeft een stervormige vesting aan het water.",
    ],
    bouw: {
      kop: "Vestingwoningen, polderdorpen en bedrijfshallen",
      alineas: [
        "Binnen de wallen van **Willemstad en Klundert** staan oude woningen dicht op elkaar, met dikke muren en weinig ruimte rond het huis. Door de grachten en het hoge grondwater blijft **een benedenverdieping hier koel en vochtig**. Zo'n woning droogt na een opknapbeurt traag, en een droger werkt er beter samen met een kachel.",
        "Op de bedrijventerreinen rond Zevenbergen en in het havengebied gaat het om hallen, kantoren en kantines, waar **een nieuwe gietvloer of dekvloer** snel droog moet zijn om de planning te halen. Daar telt het volume, en de vraag **of er al verwarming in het gebouw is**.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kantoor of kantine in een bedrijfshal** rond Zevenbergen of het havengebied: 110 liter per dag, bereik tot ongeveer 600 m³." },
      { key: "teddh30", waarom: "Een **hal of oude vestingwoning die nog niet verwarmd wordt**, brengt deze 30 kW-kachel op temperatuur voor het drogen begint. Reken op een aansluiting voor krachtstroom (400 V)." },
      { key: "radiaal2250", waarom: "Op een **nieuwe gietvloer of dekvloer** die snel klaar moet zijn, blaast hij laag over het oppervlak zodat het geheel gelijk droogt." },
      { key: "ttk350", waarom: "Voor een **polderwoning in Fijnaart of Klundert** die per verdieping gestuct wordt: 70 liter per dag op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Moerdijk: een uur rijden, op een afgesproken dag",
      alinea:
        "Moerdijk is voor ons **ongeveer een uur rijden** over de E19 en de A16 langs Breda. We leveren **op afspraak**: u kiest een leverdatum en wij plannen de rit. Geldt op een bedrijfsterrein een toegangscontrole of een vast laadmoment, laat dan vooraf weten bij wie de technicus zich moet melden. Hij plaatst de toestellen, stelt ze in en meet bij de start.",
    },
    afhalen: {
      kop: "Afhalen vanuit Moerdijk: ruim twee uur heen en terug",
      alinea:
        "Heen en terug naar Aartselaar bent u **ruim twee uur onderweg**, zonder file op de A16 en de Antwerpse ring. Dat loont zelden. Voor een hal of een vloer die gemeten moet worden **raden we levering aan**, met plaatsing en meting erbij.",
    },
    buren: ["halderberge", "steenbergen", "etten-leur", "drimmelen"],
    faq: [
      {
        q: "Kunnen jullie leveren op een bedrijfsterrein met toegangscontrole?",
        a: "Ja. Vermeld bij het boeken bij welke poort of receptie de technicus zich moet melden en of er een vast laadmoment geldt. Dan houden we daar bij de planning van de leverdag rekening mee, en heeft de technicus de gegevens voor de aanmelding bij zich.",
      },
      {
        q: "Hoe snel droogt een gietvloer in een nieuwe bedrijfshal?",
        a: "Dat hangt af van het type vloer, de dikte en de temperatuur in de hal. Een koude hal zonder verwarming droogt traag, en dan helpt een kachel naast de droger meer dan een extra droger. Laat altijd meten voor er een coating of afwerking op komt, want het restvocht bepaalt of dat kan.",
      },
      {
        q: "Mijn woning in Willemstad blijft koud en vochtig na de verbouwing. Wat helpt?",
        a: "Eerst opwarmen, dan drogen. Een oude woning binnen de vesting heeft dikke muren en een vochtige ondergrond, en een condensdroger werkt slecht onder ongeveer 15 °C. Met een kachel erbij komt de ruimte op temperatuur, en de meting bij de start laat zien hoe nat de muren echt zijn.",
      },
      {
        q: "Plannen jullie de rit samen met andere leveringen in de streek?",
        a: "Ja. De rit naar Moerdijk is lang genoeg om hem te combineren met adressen in Breda, Etten-Leur of Halderberge. Daarom leveren we op afspraak in plaats van een vaste termijn te beloven, en houden we rekening met het moment waarop uw aannemer klaar is. Vragen? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "breda",
    title: "Bouwdroger huren Breda, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Breda? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Breda",
    kicker: "Noord-Brabant · vestingstad aan de Mark",
    rit: { afstand: "circa 70 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Breda is een vestingstad aan de Mark, met het kasteel waarin **de Koninklijke Militaire Academie** zit. De binnenstad telt veel **oude panden** en wordt omringd door de singels. Wie daar verbouwt, werkt vaak in smalle panden met steile trappen, boven een winkel of in een gesloten rij.",
      "Buiten de singels liggen vooral **twintigste-eeuwse wijken**: het dorpse Ginneken tegen het Mastbos, Princenhage en latere wijken als de Haagse Beemden. Vanuit Aartselaar rijden we via **de A12 en de E19**, die in Nederland de A16 heet, en zijn we in ongeveer vijftig minuten in de stad.",
    ],
    bouw: {
      kop: "Stadspanden binnen de singels, kruipruimtes in de wijken",
      alineas: [
        "In de binnenstad gaat het meestal om **renovatie**: nieuw stucwerk op oude muren, een nieuwe badkamer, een verdieping die tot appartement wordt omgebouwd. Dikke muren houden vocht lang vast, en **een oud pand droogt trager** dan de oppervlakte doet vermoeden. Een compact toestel per verdieping, dat de trap op kan, werkt daar het best.",
        "In de wijken speelt vaker de **kruipruimte** een rol. Breda ligt op zandgrond, maar in de lage delen langs de Mark en de Aa of Weerijs staat het grondwater hoger, en een vochtige kruipruimte geeft dat door aan de vloer erboven. Bij een nieuwe **dekvloer** in een uitbouw of een vernieuwde benedenverdieping meet de technicus daarom eerst of het vocht van het werk komt of van onderuit.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een bovenwoning in de binnenstad**: 50 liter per dag op 0,75 kW, licht genoeg voor de steile trap van een oud stadspand." },
      { key: "ttk350", waarom: "Voor een verbouwde benedenverdieping in Ginneken of Princenhage: 70 liter per dag en bereik tot ongeveer 400 m³, genoeg voor een woonkamer met verse dekvloer." },
      { key: "revolution", waarom: "**Voor een vochtige kruipruimte**: blaast droge lucht via slangen in een ruimte waar een gewone droger niet in past, en blijft werken als het daar koud is." },
      { key: "radiaal2250", waarom: "Voor de dekvloer in een uitbouw: blaast de lucht laag over het oppervlak, zodat de vloer gelijkmatig droogt en niet alleen rond de droger." },
    ],
    levering: {
      kop: "Leveren in Breda: op een dag die we samen vastleggen",
      alinea:
        "Breda ligt voor ons **net over de grens aan de A16**. U kiest bij de boeking een leverdatum; de levering gebeurt op afspraak, vaak gecombineerd met andere adressen in West-Brabant. **In de binnenstad** kan de bestelwagen niet altijd voor de deur staan: zeg bij de boeking waar we kunnen laden en lossen.",
    },
    afhalen: {
      kop: "Zelf ophalen in Aartselaar",
      alinea:
        "Vijftig minuten heen en vijftig minuten terug. Voor één compact toestel in de kofferbak kan dat. Voor een volledig pakket met ventilator is leveren handiger, en dan **meet de technicus meteen** bij de plaatsing en bij het ophalen.",
    },
    buren: ["etten-leur", "oosterhout", "alphen-chaam", "zundert", "drimmelen"],
    faq: [
      {
        q: "Heeft een bouwdroger zin in een oud pand in de binnenstad?",
        a: "Ja, maar reken niet op een wonder in een paar dagen. De dikke muren van een oud stadspand hebben veel vocht opgenomen en geven het langzaam af. Een droger houdt de lucht droog zodat dat afgeven doorgaat, en bij het ophalen meet de technicus hoe ver het stucwerk is.",
      },
      {
        q: "Helpt een bouwdroger tegen een vochtige kruipruimte?",
        a: "Een gewone condensdroger moet in de ruimte zelf staan, en in een lage kruipruimte lukt dat zelden. Daar werkt een adsorptiedroger beter: die staat erboven en blaast droge lucht via slangen naar binnen. Komt het vocht door hoog grondwater, dan neemt drogen alleen de oorzaak niet weg.",
      },
      {
        q: "Leveren jullie ook in Prinsenbeek, Teteringen en Bavel?",
        a: "Ja, die dorpen horen bij de gemeente Breda en vallen in onze leverzone. Geef bij de boeking het volledige adres met postcode op, dan plannen we de rit samen met andere adressen in de omgeving.",
      },
      {
        q: "Hoe lang moet een dekvloer drogen voor de vloerlegger komt?",
        a: "Dat bepaalt de vloerlegger, met een grenswaarde die afhangt van het soort dekvloer: een anhydrietvloer moet droger zijn dan een zandcementvloer. Met een droger van het juiste formaat gaat het sneller dan vanzelf, en de technicus geeft u bij het ophalen een meetwaarde om door te geven.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "etten-leur",
    title: "Bouwdroger huren Etten-Leur, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Etten-Leur? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Etten-Leur",
    kicker: "West-Brabant · tussen Breda en Roosendaal",
    rit: { afstand: "circa 70 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Etten-Leur ontstond uit twee dorpen, **Etten en Leur**, die naar elkaar toe groeiden. Vincent van Gogh woonde in 1881 een tijd in Etten, waar zijn vader dominee was. Het grootste deel van de gemeente is veel jonger: in **de jaren zeventig en tachtig** groeide Etten-Leur snel en kwamen er hele wijken met rijwoningen bij.",
      "Die woningen zijn nu toe aan een tweede ronde: nieuwe keuken, nieuwe badkamer, **een uitbouw aan de achterkant**, de begane grond opnieuw afgewerkt. Etten-Leur ligt **aan de A58, net ten westen van Breda**; vanuit Aartselaar rijden we via de E19 en de A16 en zijn we er in ongeveer vijftig minuten.",
    ],
    bouw: {
      kop: "Rijwoningen in renovatie, polderklei aan de noordkant",
      alineas: [
        "**Een rijwoning uit die periode** heeft meestal een kruipruimte onder de vloer en een woonkamer die van voor tot achter doorloopt. Wordt die vloer vernieuwd of komt er **vloerverwarming in een nieuwe dekvloer**, dan zit er in één keer veel water in een huis dat vaak bewoond blijft. Een droger op een standaard stopcontact, die 's nachts mag doordraaien, doet dan het meeste werk.",
        "**Ten zuiden van de A58** ligt overwegend zand; **aan de noordkant**, richting de polders van Moerdijk, gaat de bodem over in zeeklei met een hoger grondwaterpeil. Daar blijft een bouwput of een fundering langer nat, en loont het om bij de plaatsing te meten of de kruipruimte vocht naar boven doorgeeft.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een doorzonwoonkamer met nieuwe dekvloer**: 70 liter per dag, bereik tot ongeveer 400 m³, ruim genoeg voor de hele begane grond." },
      { key: "ttv4500", waarom: "In een woonkamer die van voor tot achter doorloopt, verdeelt deze ventilator de droge lucht, zodat de tuinkant even snel droogt als de straatkant." },
      { key: "ttk170", waarom: "Voor de nieuwe badkamer of een slaapkamer boven: compact, 50 liter per dag en 0,75 kW, zodat hij naast de rest op dezelfde groep kan." },
      { key: "teddh20", waarom: "**Voor een uitbouw die in de winter nog niet verwarmd wordt**: 20 kW is voor een aanbouw de juiste maat, op een aansluiting van 400 V." },
    ],
    levering: {
      kop: "Leveren in Etten-Leur: leverdag in overleg",
      alinea:
        "Etten-Leur ligt aan de route langs Breda en Roosendaal, dus **we combineren de rit graag** met andere adressen in West-Brabant. U kiest bij de boeking een leverdatum, en het precieze moment van levering spreken we met u af. Bij de plaatsing kijkt de technicus naar de groepenkast, zodat de toestellen niet allemaal op dezelfde groep hangen als de keuken.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar",
      alinea:
        "Vijftig minuten heen en evenveel terug. Voor één droger voor de badkamer kan zelf ophalen goed passen. Voor de hele begane grond met ventilator en eventueel een kachel laat u het pakket beter brengen.",
    },
    buren: ["breda", "zundert", "rucphen", "halderberge", "moerdijk"],
    faq: [
      {
        q: "Kan ik blijven wonen terwijl de nieuwe dekvloer droogt?",
        a: "Ja, al is de woonkamer dan een tijd niet bruikbaar. De droger draait op een standaard stopcontact en mag dag en nacht doorlopen. Houd de deuren van de ruimte dicht, dan droogt het toestel de vloer en niet de rest van het huis.",
      },
      {
        q: "Mag een vloer met vloerverwarming sneller drogen met een bouwdroger?",
        a: "Een droger haalt het vocht uit de lucht en versnelt zo het drogen. De vloerverwarming zelf wordt pas aangezet volgens het opstookschema van de installateur. Samen zorgen ze ervoor dat de vloerlegger eerder aan de slag kan, maar de grenswaarde bepaalt hij zelf.",
      },
      {
        q: "Waarom droogt een woning aan de polderkant trager?",
        a: "Omdat de bodem daar uit klei bestaat en het grondwater hoger staat. Een kruipruimte blijft er vochtiger en geeft dat door aan de vloer. De technicus meet daarom bij de plaatsing niet alleen het bouwvocht, maar kijkt ook of er vocht van onderuit komt.",
      },
      {
        q: "Hebben jullie krachtstroom nodig voor de kachel in een uitbouw?",
        a: "Ja, de elektrische bouwkachel van 20 kW vraagt een aansluiting van 400 V. Op een bouwplaats is die er vaak, in een bewoonde rijwoning meestal niet. Laat het bij de boeking weten, dan zoeken we samen een oplossing voor de kou.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oosterhout",
    title: "Bouwdroger huren Oosterhout, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oosterhout? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oosterhout",
    kicker: "Noord-Brabant · stad van slotjes en kloosters",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Oosterhout is bekend om **zijn slotjes**, kleine kasteeltjes rond het centrum, en om de abdijen en kloosters die er van oudsher staan. Het centrum rond de Heuvel is klein en historisch; de rest van de stad is grotendeels **na de oorlog** gebouwd, toen Oosterhout flink groeide.",
      "Bij de gemeente horen ook **Dorst en Den Hout**, dorpen met een landelijk karakter. Oosterhout ligt **ten noordoosten van Breda, aan de A27 en de A59**; vanuit Aartselaar rijden we via de A16 en zijn we er in ongeveer een uur.",
    ],
    bouw: {
      kop: "Naoorlogse wijken en nieuwbouw aan de rand",
      alineas: [
        "**De wijken uit de jaren vijftig tot zeventig** zijn nu aan grondige renovatie toe: isolatie, nieuwe kozijnen, **een nieuwe dekvloer en stucwerk** in één keer. Een woning die na zo'n verbouwing goed dicht en geïsoleerd is, ventileert minder vanzelf. Het bouwvocht moet er dan actief uit, anders slaat het neer op de koudste plekken.",
        "**Aan de randen van de stad** wordt nieuw gebouwd, met grotere woningen en open leefruimtes. De bodem is overwegend **zand**, dat goed draineert, dus water van onderuit is hier zelden het probleem. Het gaat bijna altijd om bouwvocht dat na verloop van tijd verdwijnt, en de vraag is vooral welke capaciteit bij het volume past.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een nieuwbouwwoning met open leefruimte**: 110 liter per dag en bereik tot ongeveer 600 m³, één toestel voor de hele benedenverdieping." },
      { key: "ttk350", waarom: "Voor een gerenoveerde naoorlogse woning: 70 liter per dag, genoeg voor een verdieping waar stucwerk en dekvloer tegelijk drogen." },
      { key: "ttk170", waarom: "Voor een appartement of een bovenverdieping: licht, compact en 0,75 kW, zodat hij mee kan op een huishoudelijke groep." },
      { key: "ttv4500", waarom: "**In een nageïsoleerde woning** brengt deze ventilator beweging in lucht die anders stilstaat, zodat er geen vocht neerslaat in koude hoeken." },
    ],
    levering: {
      kop: "Leveren in Oosterhout: samen een dag kiezen",
      alinea:
        "Een uur rijden vanaf Aartselaar, via de A16 langs Breda. U kiest bij de boeking een leverdatum en **de levering gebeurt op afspraak**, vaak gecombineerd met andere adressen in de regio. Bij de plaatsing **meet de technicus** het vocht in vloer en muren, zodat u bij het ophalen ziet hoeveel er weg is.",
    },
    afhalen: {
      kop: "Ophalen in Aartselaar",
      alinea:
        "Een uur heen en een uur terug, dus reken op een halve dag. Gaat het om één compact toestel, dan kan dat. Voor een woning die in één keer droog moet, laat u het pakket beter brengen.",
    },
    buren: ["breda", "drimmelen", "geertruidenberg", "dongen", "gilze-en-rijen"],
    faq: [
      {
        q: "Waarom wordt mijn nageïsoleerde woning na de verbouwing vochtig?",
        a: "Omdat stucwerk en een nieuwe dekvloer veel water in huis brengen, terwijl nieuwe isolatie en kozijnen veel minder laten ontsnappen dan vroeger. Dat vocht slaat neer op ramen en in koude hoeken. Een bouwdroger haalt het eruit voordat het schimmel geeft.",
      },
      {
        q: "Leveren jullie ook in Dorst en Den Hout?",
        a: "Ja, beide horen bij de gemeente Oosterhout en we leveren er op dezelfde manier. Geef het volledige adres met postcode op, dan nemen we het mee in de planning met andere adressen rond Breda en Oosterhout.",
      },
      {
        q: "Welke maat droger past bij een nieuwbouwwoning?",
        a: "We rekenen op inhoud in kubieke meter, niet op vierkante meters. Een open benedenverdieping met een hoog plafond vraagt meer capaciteit dan dezelfde oppervlakte verdeeld over kleine kamers. Geef bij de boeking de maten op, dan stellen we het pakket daarop samen.",
      },
      {
        q: "Moeten de ramen open terwijl de droger draait?",
        a: "Nee, juist dicht. Met open ramen probeert de droger de buitenlucht droog te maken en komt hij aan uw muren en vloer niet toe. Even kort luchten mag, maar de rest van de tijd houdt u de ruimte gesloten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "drimmelen",
    title: "Bouwdroger huren Drimmelen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Drimmelen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Drimmelen",
    kicker: "Biesbosch · polderdorpen langs de Amer",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "De gemeente Drimmelen ligt **aan de Amer en aan de rand van de Biesbosch**. Hoofdplaats is **Made**; daarnaast horen het dorp Drimmelen met zijn jachthaven, Lage en Hooge Zwaluwe, Wagenberg en Terheijden erbij. Het zijn dorpen in de polder, met dijken, open land en veel water rondom.",
      "Vanuit Aartselaar rijden we via de A16 tot voorbij Breda, ongeveer een uur. Voor ons is het **een van de verdere adressen**, en daarom plannen we de rit liefst samen met andere afspraken in de buurt.",
    ],
    bouw: {
      kop: "Rivierklei, hoog grondwater en dijkwoningen",
      alineas: [
        "De bodem is hier grotendeels **rivierklei**. Klei laat water traag door en het grondwater staat hoog, waardoor een kruipruimte van nature vochtig is en een bouwput lang nat blijft. Een droger lost dat grondvocht niet op, maar voorkomt wel dat **het bouwvocht van een verbouwing** er nog eens bovenop komt.",
        "**Langs de dijken** staan oudere woningen, soms tegen het talud aan gebouwd, met muren die aan één kant tegen de grond liggen. Na **een lekkage of waterschade** droogt zo'n muur langzaam; dan helpt het om gericht te drogen en tussendoor te meten in plaats van op het oog af te gaan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Na waterschade in een polderwoning**: 110 liter per dag, om het meeste water uit de ruimte te halen voor het verder in de muren trekt." },
      { key: "revolution", waarom: "**Voor een zwevende vloer boven een natte kruipruimte**: blaast droge lucht via slangen onder de vloer, ook bij de lage temperatuur die daar heerst." },
      { key: "radiaal2250", waarom: "Voor een natte tegel- of dekvloer: blaast laag en gericht over het oppervlak, waar stilstaande lucht anders snel verzadigd raakt." },
      { key: "ttk350", waarom: "Voor een gewone verbouwing in Made of Lage Zwaluwe: 70 liter per dag en bereik tot ongeveer 400 m³, de maat voor een gemiddelde woonlaag." },
    ],
    levering: {
      kop: "Leveren in de Biesbosch-dorpen: rit op afspraak",
      alinea:
        "We leveren in alle kernen van Drimmelen, op een leverdatum die u bij de boeking kiest; **de levering zelf gebeurt op afspraak**. Gaat het om waterschade, **vertel dan hoe hoog het water stond** en of er een zwevende vloer is: dan brengt de technicus meteen de juiste combinatie mee en hoeft hij niet twee keer te komen.",
    },
    afhalen: {
      kop: "Afhalen: een uur rijden per richting",
      alinea:
        "Aartselaar ligt **een uur** verderop, en terug is dat nog eens een uur. Voor één toestel kan het, maar wie met waterschade zit, heeft er meer aan dat we het pakket brengen en plaatsen.",
    },
    buren: ["moerdijk", "breda", "oosterhout", "geertruidenberg", "altena"],
    faq: [
      {
        q: "Heeft drogen zin als het grondwater in de polder hoog staat?",
        a: "Voor het bouwvocht van een verbouwing wel, en dat is meestal het meeste water. Tegen grondwater dat via de bodem blijft opkomen, helpt drogen alleen tijdelijk: daarvoor is een bouwkundige oplossing nodig. De technicus meet bij de plaatsing waar het vocht vandaan komt.",
      },
      {
        q: "Leveren jullie ook in Terheijden, Wagenberg en de Zwaluwes?",
        a: "Ja, alle kernen van de gemeente Drimmelen vallen in onze leverzone. We plannen ze als één rit met andere adressen rond Breda en de Biesbosch, op afspraak.",
      },
      {
        q: "Wat moet ik doen na een lekkage in een dijkwoning?",
        a: "Eerst de bron dicht en het staande water weg, dan pas drogen. Een muur die aan één kant tegen het dijklichaam ligt, kan alleen naar binnen toe drogen en heeft daar dus meer tijd voor nodig. Vermeld bij de boeking hoe groot de natte zone is.",
      },
      {
        q: "Waarom een adsorptiedroger in plaats van een gewone bouwdroger?",
        a: "Omdat een condensdroger in een koude ruimte veel rendement verliest en alleen de lucht droogt waarin hij staat. Een adsorptiedroger werkt ook bij lage temperatuur en blaast via slangen droge lucht precies naar de plek waar het vocht zit, bijvoorbeeld onder een zwevende vloer.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "geertruidenberg",
    title: "Bouwdroger huren Geertruidenberg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Geertruidenberg? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Geertruidenberg",
    kicker: "Noord-Brabant · vestingstadje aan de Donge",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Geertruidenberg is **een klein vestingstadje** met een marktplein, wallen en historische panden. Aan de overkant van de Donge ligt **Raamsdonksveer**, het grootste deel van de gemeente, en iets verder het dorp Raamsdonk.",
      "De gemeente ligt **aan de A27 en de A59**, op de plek waar het rivierengebied begint; aan de noordkant stroomt **de Bergsche Maas**. Vanuit Aartselaar is het ongeveer een uur rijden via de A16 en de A59.",
    ],
    bouw: {
      kop: "Monumentale panden en woningen op klei",
      alineas: [
        "In de oude vesting staan panden met dikke bakstenen muren en houten vloeren. Een verbouwing daar gaat voorzichtig: **kalkpleister of nieuw stucwerk op oude muren** mag niet te snel uitdrogen, anders scheurt het. Daar kiest de technicus **een kleinere droger en een rustige opbouw**, en meet hij tussendoor.",
        "**In Raamsdonksveer** is het werk meer van deze tijd: rijwoningen, twee-onder-een-kapwoningen en bedrijfspanden langs de snelweg. De ondergrond is hier **klei met een hoge grondwaterstand**, dus een kruipruimte voert vaak vocht aan. Na een nieuwe dekvloer of een badkamerrenovatie is gerichte droging dan de manier om op schema te blijven.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een monumentaal pand in de vesting**: een kleinere droger die rustig werkt, zodat oud stucwerk niet scheurt door te snel uitdrogen." },
      { key: "ttk350", waarom: "Voor een rijwoning in Raamsdonksveer: 70 liter per dag en bereik tot ongeveer 400 m³, de juiste maat voor een begane grond met nieuwe dekvloer." },
      { key: "ttk650", waarom: "Voor een bedrijfsruimte of een grote verbouwing: 110 liter per dag, één toestel voor een hal of open ruimte tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Bij een nieuwe badkamer of keukenvloer: deze ventilator drijft de droge lucht de hoeken in, waar vocht anders blijft hangen." },
    ],
    levering: {
      kop: "Leveren in Geertruidenberg en Raamsdonksveer",
      alinea:
        "**De leverdag spreken we samen af**, en we combineren de rit met andere adressen langs de A27 of rond Breda. In de vesting is de ruimte beperkt; zeg vooraf **waar de bestelwagen kan staan**. De technicus plaatst de toestellen en meet bij de start het vocht in vloer en muren.",
    },
    afhalen: {
      kop: "Zelf ophalen kan ook",
      alinea:
        "Wie liever zelf rijdt, haalt in Aartselaar af: reken op **een uur per richting**. Voor een bedrijfsruimte of een grotere verbouwing is leveren eenvoudiger, omdat de technicus dan meteen de opstelling bepaalt.",
    },
    buren: ["drimmelen", "oosterhout", "dongen", "waalwijk"],
    faq: [
      {
        q: "Mag oud stucwerk in een monumentaal pand snel gedroogd worden?",
        a: "Liever niet te snel. Kalkpleister en stucwerk op oude muren kunnen scheuren als ze in een paar dagen uitdrogen. We zetten daar een kleinere droger, houden de ruimte matig warm en meten tussendoor, zodat het drogen gelijkmatig verloopt.",
      },
      {
        q: "Leveren jullie ook bij bedrijven in Raamsdonksveer?",
        a: "Ja, ook een kantoor, werkplaats of hal kan een droogpakket krijgen. Geef de afmetingen van de ruimte en de aard van het werk door, dan stellen we de combinatie samen. Voor een hal rekenen we vaak met een grotere droger en een ventilator.",
      },
      {
        q: "Waarom droogt een dekvloer in Raamsdonksveer trager dan verwacht?",
        a: "Vaak door wat eronder zit. Op klei met een hoge grondwaterstand voert een kruipruimte vocht aan dat de vloer van onderen nat houdt. De technicus meet daarom bij de plaatsing de vloer en kijkt naar de kruipruimte, zodat u weet of er meer nodig is dan alleen een droger.",
      },
      {
        q: "Hoe weet ik wanneer de muren droog genoeg zijn?",
        a: "Dat ziet u niet aan de buitenkant: stucwerk kan droog aanvoelen terwijl de muur erachter nog nat is. Daarom meet de technicus bij de plaatsing en bij het ophalen. Die waarden geeft u aan de schilder of vloerlegger, die zelf bepaalt wanneer hij kan beginnen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "altena",
    title: "Bouwdroger huren Altena, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Altena? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Altena",
    kicker: "Land van Altena · tussen Merwede en Maas",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "De gemeente Altena bestaat sinds 2019, toen **Aalburg, Werkendam en Woudrichem** samengingen. Ze ligt in de noordwesthoek van Noord-Brabant, ingesloten door **de Merwede, de Bergsche Maas en de Afgedamde Maas**, met de Biesbosch aan de westkant.",
      "Het is **een landelijke rivierstreek**: dijkdorpen, boerderijen, het vestingstadje Woudrichem aan het water en in Werkendam bedrijven die met water en scheepvaart te maken hebben. Vanuit Aartselaar is het voor ons **een lange rit** van ruim een uur, via de A16 en de A27.",
    ],
    bouw: {
      kop: "Dijkdorpen op klei, met water aan drie kanten",
      alineas: [
        "De ondergrond is **zware rivierklei** met een hoge grondwaterstand. Een fundering of kruipruimte is hier zelden helemaal droog, en na een verbouwing komt daar het bouwvocht van stucwerk en dekvloer nog bij. In een **oude dijkwoning** met dikke muren duurt het drogen lang, vooral als het huis in het stookseizoen maar half verwarmd is.",
        "**Boerderijen en schuren** worden steeds vaker verbouwd tot woning. Zo'n ruimte is groot, hoog en tijdens de verbouwing onverwarmd, en dan is **temperatuur** de beperking: onder ongeveer 15 °C haalt een condensdroger nog maar een deel van zijn capaciteit. In de winter hoort er daarom vaak een bouwkachel bij.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde schuur of boerderij**: 110 liter per dag en bereik tot ongeveer 600 m³, gemaakt voor grote, hoge ruimtes." },
      { key: "teddh30", waarom: "Voor de winter in een onverwarmde schuur: 30 kW brengt de ruimte op een temperatuur waarbij de droger weer rendement haalt. Vraagt 400 V krachtstroom." },
      { key: "revolution", waarom: "**Voor de kruipruimte of vloeropbouw van een dijkwoning**: droge lucht via slangen naar de natte plek, ook als het daar koud is." },
      { key: "ttv4500", waarom: "In een hoge ruimte blijft warme, vochtige lucht onder het dak hangen; deze ventilator mengt alles, zodat de droger ook die lucht te pakken krijgt." },
    ],
    levering: {
      kop: "Leveren in Altena: een rit die we vooraf plannen",
      alinea:
        "Altena is voor ons **een van de verste adressen in Noord-Brabant**. U kiest bij de boeking een leverdatum, **de levering zelf gebeurt op afspraak**, en waar het kan combineren we de rit met andere adressen. Op een winteradres controleert de technicus eerst of er 400 V beschikbaar is voor de kachel.",
    },
    afhalen: {
      kop: "Zelf afhalen is een lange rit",
      alinea:
        "Ruim een uur heen en evenveel terug: voor de meeste klanten in Altena is afhalen in Aartselaar geen logische keuze. Voor een schuur of een woning met meerdere ruimtes laat u het pakket beter brengen en plaatsen.",
    },
    buren: ["drimmelen", "geertruidenberg", "waalwijk", "heusden"],
    faq: [
      {
        q: "Is er krachtstroom nodig voor de bouwkachel in een schuur?",
        a: "Ja, de grote elektrische bouwkachel vraagt 400 V. Op een boerderij is dat vaak aanwezig, in een woning niet altijd. Laat het bij de boeking weten, dan kijken we samen of het kan of kiezen we een andere manier om de ruimte warm te krijgen.",
      },
      {
        q: "Leveren jullie in alle dorpen van Altena?",
        a: "Ja, van Werkendam en Woudrichem tot de kleinere dijkdorpen. Omdat het voor ons een lange rit is, plannen we liefst met wat speling en combineren we adressen. Geef het volledige adres met postcode op, dan zoeken we samen een geschikte dag.",
      },
      {
        q: "Hoe lang duurt het drogen van een verbouwde schuur?",
        a: "Dat hangt af van het volume, de temperatuur en hoeveel stucwerk en dekvloer er in de ruimte zit. Een hoge schuur droogt trager dan een woonkamer van dezelfde oppervlakte. Met een meting bij het plaatsen en bij het ophalen ziet u in cijfers hoeveel vocht eruit is.",
      },
      {
        q: "Kan een zwevende vloer na wateroverlast gered worden?",
        a: "Vaak wel, als er snel gedroogd wordt. Een adsorptiedroger blaast droge lucht via slangen onder de vloer of in de isolatie, zodat u niet hoeft uit te breken om erbij te komen. Of het in uw situatie lukt, schatten we liever eerst samen in.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "alphen-chaam",
    title: "Bouwdroger huren Alphen-Chaam, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Alphen-Chaam? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Alphen-Chaam",
    kicker: "Noord-Brabant · landelijk tussen Breda en Baarle",
    rit: { afstand: "circa 70 km", tijd: "ongeveer een uur" },
    intro: [
      "Alphen-Chaam is een landelijke gemeente met de dorpen **Alphen, Chaam, Galder en Strijbeek** en een paar buurtschappen ertussen. Het landschap bestaat uit bos, heide en beekdalen, met akkers en weilanden. Chaam is buiten de streek vooral bekend van **de Acht van Chaam**, een wielerronde.",
      "Er staan veel **vrijstaande woningen en boerderijen** op ruime kavels. De gemeente ligt tussen Breda, Tilburg en Baarle; vanuit Aartselaar rijden we er via de E19 en Hoogstraten heen, in ongeveer een uur.",
    ],
    bouw: {
      kop: "Boerderijen en vrijstaande woningen op zand",
      alineas: [
        "**De langgevelboerderij** is hier het klassieke type: woonhuis en stal onder één lange kap. Wie die verbouwt, maakt van de stal vaak woonruimte, met **een nieuwe dekvloer met vloerverwarming** en veel stucwerk. Het volume is groot en de kap hoog, en dat bepaalt hoeveel capaciteit er nodig is.",
        "De bodem is overwegend **zand**, droog en goed doorlatend, behalve **in de beekdalen** waar het grondwater dichter onder het maaiveld zit. Het werk gaat hier dus meestal om bouwvocht. In de winter is het grootste risico de kou in een onverwarmde stal, waar een condensdroger dan nauwelijks iets uithaalt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een stal die woonruimte wordt**: 110 liter per dag en bereik tot ongeveer 600 m³, voor een groot volume onder een hoge kap." },
      { key: "teddh30", waarom: "Voor een winterse verbouwing in een onverwarmde boerderij: 30 kW warmte, op 400 V krachtstroom." },
      { key: "ttk350", waarom: "Voor het woongedeelte of een vrijstaande woning: 70 liter per dag, genoeg voor een verdieping met vers stucwerk." },
      { key: "ttv4500", waarom: "Onder een hoge kap stijgt de warme, vochtige lucht naar de nok; deze ventilator brengt die terug naar beneden, naar de droger." },
    ],
    levering: {
      kop: "Leveren in Alphen, Chaam en Galder",
      alinea:
        "U kiest een leverdatum bij de boeking; **de levering gebeurt op afspraak** en we combineren de rit waar mogelijk met andere adressen rond Breda en Baarle. Op een boerderij met een lange oprit of een erf vol materiaal: zeg vooraf **waar de technicus kan lossen**, dan staat het pakket in één keer op de juiste plek.",
    },
    afhalen: {
      kop: "Afhalen via Hoogstraten",
      alinea:
        "Via Hoogstraten bent u in ongeveer een uur in Aartselaar. Voor één toestel kan zelf ophalen passen; voor een stal met kachel en ventilatoren is levering met plaatsing de betere keuze.",
    },
    buren: ["breda", "baarle-nassau", "gilze-en-rijen", "goirle"],
    faq: [
      {
        q: "Werkt een bouwdroger in een stal die nog niet verwarmd is?",
        a: "Ja, maar bij kou alleen met warmte erbij. Onder ongeveer 15 °C verliest een condensdroger een groot deel van zijn capaciteit. We zetten er dan een elektrische bouwkachel bij die de ruimte op temperatuur houdt, of kiezen een adsorptiedroger als het om een kleinere zone gaat.",
      },
      {
        q: "Hoe droog moet een dekvloer met vloerverwarming zijn?",
        a: "Dat bepaalt de vloerlegger, en bij vloerverwarming hoort bovendien een opstookprotocol dat de installateur volgt. Een droger versnelt het deel dat met de lucht te maken heeft. De technicus geeft u bij het ophalen meetwaarden, zodat de vloerlegger kan beslissen.",
      },
      {
        q: "Leveren jullie ook in het buitengebied, buiten de dorpskernen?",
        a: "Ja, ook bij een boerderij aan een zandweg of een woning tussen de bossen. Vermeld bij de boeking of de weg geschikt is voor een bestelwagen en waar we het best kunnen lossen, dan plannen we daar de juiste tijd voor in.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een langgevelboerderij?",
        a: "Dat hangt af van welk deel verbouwd wordt en van de hoogte onder de kap. De berekening gaat uit van de inhoud: een stal met een open kap vraagt al snel een grote droger met een ventilator, het woonhuis ernaast een kleiner toestel. Geef de maten door, dan maken we een voorstel.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "baarle-nassau",
    title: "Bouwdroger huren Baarle-Nassau, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Baarle-Nassau? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Baarle-Nassau",
    kicker: "Grensdorp · het Nederlandse deel van Baarle",
    rit: { afstand: "circa 50 km", tijd: "ongeveer drie kwartier" },
    intro: [
      "Baarle-Nassau is **de Nederlandse helft van Baarle**, verweven met **de Belgische enclaves van Baarle-Hertog**. De grens loopt door straten, tuinen en soms door een woning; aan het huisnummerbordje ziet u aan welke kant een voordeur ligt. Bij de gemeente horen ook Ulicoten en Castelré.",
      "Voor ons is Baarle **een van de dichtstbijzijnde Nederlandse adressen**: ongeveer drie kwartier via de E19 en Hoogstraten. Een adres aan de Nederlandse kant plannen we samen met andere ritten in de Noorderkempen.",
    ],
    bouw: {
      kop: "Dorpse woningen op zand, aan twee kanten van de grens",
      alineas: [
        "De bebouwing is dorps en landelijk: woningen in het centrum van Baarle, vrijstaande huizen langs de uitvalswegen en **boerderijen rond Ulicoten en Castelré**. De bodem is **zandgrond** die goed draineert, dus het droogwerk gaat bijna altijd over bouwvocht na een verbouwing en niet over water van onderuit.",
        "Wat Baarle eigen maakt, is **het adres**. Een woning in het centrum kan een Nederlands huisnummer hebben terwijl de buren in België wonen. Voor het drogen maakt dat niets uit, maar voor de planning wel: met **het volledige adres en de postcode** staat de bestelwagen meteen voor de juiste deur.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpswoning in renovatie**: 70 liter per dag en bereik tot ongeveer 400 m³, passend voor een begane grond met nieuw stucwerk." },
      { key: "ttk170", waarom: "Voor een kamer boven of een klein appartement in het centrum: 50 liter per dag op 0,75 kW, licht om naar boven te dragen." },
      { key: "teddh20", waarom: "**Voor een aanbouw of garage die in de winter onverwarmd is**: 20 kW is daar ruim genoeg. Vraagt 400 V." },
      { key: "radiaal2250", waarom: "Voor een nieuwe dekvloer: blaast de droge lucht vlak over de vloer, zodat ook de randen tegen de muur meedrogen." },
    ],
    levering: {
      kop: "Leveren in Baarle-Nassau: de juiste kant van de grens",
      alinea:
        "Bij de boeking kiest u een leverdatum, en **de levering gebeurt op afspraak**. Vermeld dat het om Baarle-Nassau gaat, zodat er geen verwarring ontstaat met een adres aan de Belgische kant. Bij aankomst zet de technicus alles op zijn plek en noteert hij een eerste meting.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Drie kwartier heen en drie kwartier terug: voor een compact toestel is zelf ophalen goed te doen. Voor een volledig pakket met kachel of ventilator blijft leveren de eenvoudigste weg, en dan **meet de technicus** ook meteen.",
    },
    buren: ["baarle-hertog", "alphen-chaam", "hoogstraten"],
    faq: [
      {
        q: "Maakt het uit of mijn woning aan de Nederlandse of Belgische kant ligt?",
        a: "Voor het drogen niet: het toestel werkt aan beide kanten hetzelfde. Voor de planning wel, omdat de adressen in Baarle door elkaar liggen. Met het volledige adres en de postcode sturen we de technicus naar de juiste voordeur.",
      },
      {
        q: "Rijden jullie ook naar Ulicoten en Castelré?",
        a: "Ja, beide horen bij Baarle-Nassau en we leveren er op dezelfde manier als in het dorp. Bij een boerderij of een woning in het buitengebied helpt het als u vermeldt waar we met de bestelwagen het best kunnen stoppen.",
      },
      {
        q: "Kan ik in de winter een aanbouw laten drogen?",
        a: "Ja, maar dan moet er warmte bij. Een condensdroger haalt onder ongeveer 15 °C maar een fractie van zijn normale capaciteit, en een nieuwe aanbouw is tijdens de werken meestal onverwarmd. Een elektrische bouwkachel van 20 kW houdt de ruimte op temperatuur; die vraagt wel 400 V.",
      },
      {
        q: "Hoe lang blijven de toestellen staan?",
        a: "Dat hangt af van hoeveel stucwerk en dekvloer er is, hoe dik de vloer is en hoe warm het binnen is. De technicus meet bij de plaatsing, en bij het ophalen ziet u aan een meetwaarde of het genoeg is. Moet het langer, dan verlengen we de huur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tilburg",
    title: "Bouwdroger huren Tilburg, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Tilburg? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Tilburg",
    kicker: "Noord-Brabant · de oude wolstad",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Tilburg is groot geworden met **wol en textiel**. Rond de oude fabrieken kwamen lange straten met arbeiderswoningen, en veel van die huizen worden nu een voor een verbouwd: een aanbouw, **een nieuwe vloer met vloerverwarming**, stucwerk in alle kamers.",
      "De stad heeft ook een jongere kant. **De Reeshof** in het westen is grotendeels vanaf de jaren tachtig gebouwd, met rijtjeshuizen en twee-onder-een-kappers die nu aan hun eerste grote renovatie toe zijn. In **de Spoorzone** krijgen oude werkplaatsen een nieuwe functie. Een bouwdroger staat hier dus even goed in een smal huis als in een groot casco.",
    ],
    bouw: {
      kop: "Arbeiderswoningen, de Reeshof en grote casco's",
      alineas: [
        "**Een oude Tilburgse arbeiderswoning** heeft vaak muren zonder spouw en een vloer die rechtstreeks op het zand ligt. Wie die vloer uitgraaft, isoleert en een nieuwe dekvloer laat storten, brengt in één keer **honderden liters water** in huis. Dat water moet eruit voordat de parketlegger begint, en in een smal huis met weinig ventilatie gaat dat traag.",
        "In de Reeshof gaat het vaker om een nieuwe keuken of badkamer, of om een uitbouw aan de achterkant. Dat is minder vocht, maar de planning is strak, omdat de bewoners er meestal blijven wonen. **In een groot casco**, zoals een verbouwde fabriekshal, telt vooral het volume: daar zetten we **meer of grotere toestellen**.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de uitgegraven vloer van een arbeiderswoning**: 70 liter per dag en een bereik tot ongeveer 400 m³, genoeg voor een volledige benedenverdieping met nieuwe dekvloer." },
      { key: "ttv4500", waarom: "Een smal, diep Tilburgs huis heeft weinig doorstroming. **Deze ventilator duwt de lucht van voor naar achter**, zodat de droger ook de achterkamer bereikt." },
      { key: "ttk170", waarom: "Voor een badkamer of een nieuwe uitbouw in de Reeshof: **compact en zuinig, op een standaard stopcontact**, terwijl u in huis blijft wonen." },
      { key: "ttk650", waarom: "**Voor een groot casco in een oud bedrijfspand**: 110 liter per dag en een bereik tot ongeveer 600 m³, waar een kleiner toestel tekortschiet." },
    ],
    levering: {
      kop: "Leveren in Tilburg: op een dag die we samen afspreken",
      alinea:
        "Tilburg ligt voor ons **ruim een uur rijden**, via de A16 en de A58. We spreken de leverdag samen met u af en combineren die rit waar het kan met andere adressen in de regio. De technicus zet de toestellen op hun plaats, stelt ze in en **meet bij de start het vocht**, zodat er een vertrekpunt is voor de rest van de droging.",
    },
    afhalen: {
      kop: "Zelf ophalen in Aartselaar, net over de grens",
      alinea:
        "Ons magazijn ligt in **Aartselaar, bij Antwerpen**, ruim een uur rijden vanuit Tilburg. Zelf ophalen loont dus vooral als u toch in de buurt moet zijn. Reken op **25 tot 40 kg per droger**, en vervoer hem altijd rechtop.",
    },
    buren: ["goirle", "hilvarenbeek", "oisterwijk", "dongen", "loon-op-zand"],
    faq: [
      {
        q: "Hoe lang droogt een nieuwe dekvloer in een oude Tilburgse arbeiderswoning?",
        a: "Dat hangt af van de dikte en het soort dekvloer, en de vloerlegger bepaalt onder welke grenswaarde hij mag beginnen. Met een droger van het juiste formaat gaat het duidelijk sneller dan met alleen ventileren. Bij het ophalen meet de technicus opnieuw, zodat u de vloerlegger een cijfer kunt geven.",
      },
      {
        q: "Kan een bouwdroger blijven draaien terwijl wij in de Reeshof thuis wonen?",
        a: "Ja. Een compacte droger maakt ongeveer het geluid van een koelkast en werkt op een standaard stopcontact. Zet hem in de ruimte die moet drogen en houd daar ramen en deuren dicht, anders droogt hij de buitenlucht in plaats van uw muren.",
      },
      {
        q: "Wij verbouwen een oud fabriekspand. Hoeveel toestellen zijn er nodig?",
        a: "Dat rekenen we uit het volume van de ruimte en de hoeveelheid nat materiaal, niet uit het aantal vierkante meters alleen. Een hoge hal heeft veel lucht, maar het water zit in de vloer en de wanden. Geef de maten en de laagdikte door, dan stellen we een combinatie voor.",
      },
      {
        q: "Waarom komt de bouwdroger uit België en niet uit Tilburg zelf?",
        a: "Ons magazijn staat in Aartselaar, bij Antwerpen, en van daaruit rijden we ook naar Midden-Brabant. Daarom leveren we in Tilburg op een dag die we samen afspreken, in plaats van op korte termijn. De offerte maakt vooraf duidelijk wat de huur en de levering kosten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "goirle",
    title: "Bouwdroger huren Goirle, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Goirle? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Goirle",
    kicker: "Noord-Brabant · tegen de grens bij Poppel",
    rit: { afstand: "circa 90 km", tijd: "ruim een uur" },
    intro: [
      "Goirle ligt **direct ten zuiden van Tilburg** en loopt door tot aan **de Belgische grens bij Poppel**. Ook het dorp Riel hoort bij de gemeente, met daartussen het natuurgebied de Regte Heide.",
      "Net als Tilburg heeft Goirle **een textielverleden**, maar vandaag bepalen **woonwijken met eengezinswoningen** en een rustig centrum het beeld. Wie hier verbouwt, doet dat meestal in een huis uit de tweede helft van de vorige eeuw.",
    ],
    bouw: {
      kop: "Eengezinswoningen op zandgrond",
      alineas: [
        "**De ondergrond is hier zand**, en daar loopt regenwater vlot weg. In Goirle komt vocht daarom minder vaak van buiten en vaker **uit de verbouwing zelf**: een nieuwe dekvloer, stucwerk op gipsplaat of een aanbouw met een betonvloer. Dat water blijft in huis tot u het eruit haalt.",
        "**Veel woningen hebben een kruipruimte** onder de vloer. Komt daar water in, bijvoorbeeld door een lekkende leiding, dan blijft het lang hangen, want een kruipruimte ventileert slecht. **Gericht drogen onder de vloer** voorkomt dat vloerbalken en isolatie het vocht vasthouden.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een benedenverdieping met nieuwe dekvloer** in een eengezinswoning: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "revolution", waarom: "**Na een lekkage in de kruipruimte**: deze adsorptiedroger blaast droge lucht via slangen onder de vloer, waar een gewone droger niet bij kan." },
      { key: "radiaal2250", waarom: "Voor een betonvloer in een nieuwe aanbouw: **gerichte lucht over het oppervlak** haalt het vocht sneller uit de bovenlaag." },
      { key: "ttk170", waarom: "Voor stucwerk in een of twee kamers: **compact, 0,75 kW** en makkelijk mee de trap op naar de slaapkamers." },
    ],
    levering: {
      kop: "Leveren in Goirle: we kiezen samen een dag",
      alinea:
        "Goirle ligt voor ons **ruim een uur rijden**, via de A58 of over Turnhout en Poppel. We leggen de leverdag samen met u vast en passen die in onze planning voor Midden-Brabant. **Staat er water in de kruipruimte**, zeg dat dan vooraf, zodat de technicus de slangen meebrengt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, via Turnhout",
      alinea:
        "Vanuit Goirle rijdt u via Poppel en Turnhout naar ons afhaalpunt in Aartselaar, **ruim een uur enkele reis**. Een droger weegt **25 tot 40 kg** en gaat rechtop in de auto, dus voor een groter pakket is levering handiger.",
    },
    buren: ["tilburg", "hilvarenbeek", "alphen-chaam", "ravels"],
    faq: [
      {
        q: "Er staat water in de kruipruimte van mijn huis in Goirle. Kan dat met een bouwdroger?",
        a: "Eerst moet het staande water weg en de oorzaak verholpen zijn. Daarna droogt u de kruipruimte het best met een adsorptiedroger die via slangen droge lucht onder de vloer blaast. Vertel ons bij de aanvraag hoe hoog de kruipruimte is.",
      },
      {
        q: "Leveren jullie ook in Riel?",
        a: "Ja, Riel hoort bij de gemeente Goirle en valt in onze leveringen. We spreken de leverdag samen af, en de technicus plaatst de toestellen en stelt ze in, net als in Goirle zelf.",
      },
      {
        q: "Hoeveel stroom verbruikt een bouwdroger in een woning?",
        a: "De compacte droger neemt ongeveer 0,75 kW op, de grotere 1,1 kW. Beide werken op een standaard stopcontact. Zet er niet te veel andere zware apparaten op dezelfde groep bij, zoals een elektrische kachel of een bouwlamp.",
      },
      {
        q: "Is het aan de grens bij Poppel lastiger om te leveren?",
        a: "Nee, eerder handig: vanuit Aartselaar rijden we over Turnhout en Poppel naar Goirle. De levering plannen we op een dag die we samen afspreken, en in de offerte staat vooraf wat u betaalt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "hilvarenbeek",
    title: "Bouwdroger huren Hilvarenbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Hilvarenbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Hilvarenbeek",
    kicker: "Noord-Brabant · kerkdorpen tussen Tilburg en de grens",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Hilvarenbeek is een landelijke gemeente **tussen Tilburg en de Belgische grens**. Naast het dorp zelf, met zijn brink en grote kerktoren, horen ook Diessen, Esbeek, Haghorst en Biest-Houtakker erbij. Aan de kant van Tilburg ligt **safaripark Beekse Bergen**.",
      "Het landschap bestaat uit **Brabants zand met beekdalen**, bossen en akkers. Wie hier verbouwt, heeft vaak **een oude boerderij of een dorpswoning** in handen, of een vrijstaand huis aan de rand van een kern.",
    ],
    bouw: {
      kop: "Boerderijen, stallen en dorpswoningen",
      alineas: [
        "**Een Brabantse boerderij** die een woning wordt, krijgt vaak alles tegelijk: nieuwe vloeren, nieuwe binnenmuren en een geïsoleerde schuur. Dat is **veel bouwvocht in een groot volume**, en een oude stenen muur geeft zijn water bovendien traag af. Een te klein toestel loopt dan weken achter.",
        "**In de lagere delen langs de beken** zit het grondwater dichter onder het maaiveld. Een kelder of kruipruimte blijft daar na een natte winter vochtig, en dat is iets anders dan bouwvocht. **De technicus kijkt bij de plaatsing of het vocht van onderuit komt**, want dan helpt drogen maar tijdelijk.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde boerderij of schuur**: 110 liter per dag en een bereik tot ongeveer 600 m³, voor een hoge ruimte met veel nieuw metselwerk." },
      { key: "teddh30", waarom: "Een oude schuur is in de winter koud, en **onder 15 °C verliest een condensdroger rendement**. Deze kachel van 30 kW brengt de ruimte op temperatuur, maar vraagt wel krachtstroom (400 V)." },
      { key: "ttv4500", waarom: "**Voor een lange deel of stal** waar de lucht stilstaat: deze ventilator verplaatst 4 500 m³ per uur en houdt de droge lucht in beweging." },
      { key: "ttk350", waarom: "Voor een dorpswoning in Diessen of Esbeek met een nieuwe dekvloer: 70 liter per dag, genoeg voor een volledige benedenverdieping." },
    ],
    levering: {
      kop: "Leveren in Hilvarenbeek en de kerkdorpen",
      alinea:
        "Hilvarenbeek ligt voor ons **ruim een uur rijden**, via Turnhout en de grens of via Tilburg. We kiezen samen een leverdag. Ligt de woning aan een landweg of achter een erf, **geef dan door hoe de bestelwagen het best kan aanrijden**, zodat de technicus de toestellen dicht bij de ingang kan uitladen.",
    },
    afhalen: {
      kop: "Afhalen kan, als het in uw rit past",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ruim een uur rijden** van Hilvarenbeek. Voor één toestel kan dat, maar voor een boerderij met meerdere drogers en een kachel is **levering met plaatsing** de logische keuze.",
    },
    buren: ["tilburg", "goirle", "oisterwijk", "ravels"],
    faq: [
      {
        q: "Wij bouwen een oude boerderij in Hilvarenbeek om tot woning. Waar beginnen we?",
        a: "Met het volume en de hoeveelheid nieuw nat materiaal: dekvloeren, stucwerk en metselwerk. In een hoge schuur is één groot toestel vaak beter dan twee kleine, en in de winter hoort er een kachel bij. Geef de maten door, dan maken we een voorstel.",
      },
      {
        q: "Werkt een bouwkachel op een standaard stopcontact?",
        a: "Nee, de kachel van 30 kW heeft een krachtstroomaansluiting van 400 volt nodig. Op een boerderij is die er vaak, in een woning niet altijd. Kijk dat na voordat u boekt; zonder krachtstroom zoeken we samen een andere oplossing.",
      },
      {
        q: "Mijn kelder blijft vochtig, ook zonder verbouwing. Helpt een droger dan?",
        a: "Tijdelijk wel, maar als het vocht van onderuit of door de muur komt, keert het terug zodra het toestel weg is. De technicus kijkt daarom bij de plaatsing waar het vocht vandaan komt. Bouwvocht en lekwater lossen we op, grondwater niet.",
      },
      {
        q: "Komen jullie ook in Biest-Houtakker en Haghorst?",
        a: "Ja, alle kernen van de gemeente Hilvarenbeek vallen in onze leveringen. We spreken een leverdag af en combineren die waar het kan met andere ritten in de omgeving van Tilburg.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oisterwijk",
    title: "Bouwdroger huren Oisterwijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oisterwijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oisterwijk",
    kicker: "Noord-Brabant · tussen de bossen en vennen",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Oisterwijk staat bekend om **de Oisterwijkse Bossen en Vennen**, een bosgebied met tientallen vennen vlak tegen de bebouwing. Ook **Moergestel, Heukelom en Haaren** horen bij de gemeente, Haaren sinds 2021.",
      "Rond het centrum en aan de bosrand staan ruime vrijstaande woningen en villa's, vaak al tientallen jaren oud. Wie zo'n huis **grondig verbouwt of verduurzaamt**, brengt in korte tijd **veel nat werk** binnen.",
    ],
    bouw: {
      kop: "Villa's aan de bosrand en vochtige plekken",
      alineas: [
        "**Een ven ontstaat waar een ondoorlatende laag** in de bodem het regenwater vasthoudt. Ook onder een woning kan het daardoor plaatselijk natter zijn dan de zandgrond doet vermoeden. **Een kelder of kruipruimte** die na een natte periode vochtig blijft, is hier geen uitzondering.",
        "**Een grote villa** die volledig verbouwd wordt, heeft een fors volume en vaak hoge ruimtes. Komen er tegelijk vloerverwarming, een nieuwe dekvloer en stucwerk in alle kamers bij, dan **is één droger te weinig**. Onder de bomen speelt nog iets mee: in de schaduw droogt een huis aan de buitenkant trager op.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een villa met een groot open volume**: 110 liter per dag en een bereik tot ongeveer 600 m³, zodat een vide of een hoge woonkamer mee droogt." },
      { key: "ttk350", waarom: "Als tweede toestel op de verdieping, of **voor een rijwoning in Moergestel** met een nieuwe dekvloer: 70 liter per dag." },
      { key: "radiaal2250", waarom: "**Voor vloerverwarming onder een verse dekvloer**: gerichte lucht over de vloer helpt de bovenlaag sneller op het juiste vochtgehalte." },
      { key: "revolution", waarom: "**Voor een vochtige kruipruimte of een zwevende vloer**: de adsorptiedroger brengt droge lucht via slangen precies waar het water zit." },
    ],
    levering: {
      kop: "Leveren in Oisterwijk: de dag spreken we samen af",
      alinea:
        "Oisterwijk ligt **ruim een uur rijden** van ons magazijn, via de A58 langs Tilburg. We leggen de leverdag samen met u vast en combineren die waar het kan met andere ritten. Staat de woning aan een bospad of heeft ze een smalle oprit, **zeg dan vooraf waar de bestelwagen kan staan**.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Het afhaalpunt ligt in Aartselaar, bij Antwerpen, **ruim een uur** van Oisterwijk. Voor een villa met meerdere toestellen loont die rit niet. Haalt u toch zelf af, reken dan op **25 tot 40 kg per droger** en vervoer hem rechtop.",
    },
    buren: ["tilburg", "hilvarenbeek", "boxtel", "vught", "oirschot"],
    faq: [
      {
        q: "Hoeveel bouwdrogers heeft een grote villa in Oisterwijk nodig?",
        a: "Dat hangt af van het volume en van wat er nat is. Een hoge woonkamer met vide telt mee, ook al zit het water vooral in de vloer. Vaak is een groot toestel beneden plus een tweede toestel boven de beste combinatie. Met de maten maken we een voorstel.",
      },
      {
        q: "Waarom is het onder ons huis aan de bosrand zo vochtig?",
        a: "In dit gebied houden ondoorlatende lagen in de bodem plaatselijk water vast; daar komen ook de vennen vandaan. Een kruipruimte kan daardoor nat blijven. Drogen helpt na een lekkage of verbouwing, maar bij grondwater is het een tijdelijke oplossing.",
      },
      {
        q: "Mag de vloerverwarming aan om de dekvloer sneller te drogen?",
        a: "Pas als de leverancier van de dekvloer dat toelaat, en dan volgens het opstookschema dat hij voorschrijft. Te vroeg of te hard stoken kan scheuren geven. Een droger met een ventilator erbij werkt in de tussentijd door.",
      },
      {
        q: "Leveren jullie ook in Haaren en Heukelom?",
        a: "Ja, Haaren hoort sinds 2021 bij Oisterwijk en valt net als Heukelom en Moergestel in onze leveringen. De leverdag leggen we samen met u vast. Vragen over de planning? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dongen",
    title: "Bouwdroger huren Dongen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Dongen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Dongen",
    kicker: "Noord-Brabant · aan de Dongense Vaart",
    rit: { afstand: "circa 85 km", tijd: "ongeveer een uur" },
    intro: [
      "Dongen ligt **tussen Tilburg en Oosterhout** en maakte naam met **leerlooierijen en schoenfabrieken**. De Dongense Vaart verbond het dorp vroeger met het rivierengebied, en langs dat water stonden de bedrijven.",
      "Tot de gemeente hoort ook **'s Gravenmoer**, in het noorden. Rond de oude kern zijn **nieuwbouwwijken** bijgekomen, en een deel van de oude bedrijfspanden heeft intussen een woonfunctie.",
    ],
    bouw: {
      kop: "Oude dorpswoningen en herbestemde bedrijfspanden",
      alineas: [
        "**Een dorpswoning in de oude kern** heeft vaak dikke muren zonder spouw en een vloer die bij een verbouwing volledig vernieuwd wordt. Dat geeft veel bouwvocht in een beperkte ruimte. **Stucwerk op oude muren** droogt bovendien trager dan op nieuwe gipsplaat, omdat de muur zelf ook water opneemt.",
        "**Een oud fabriekspand dat appartementen of lofts wordt**, heeft andere maten: hoge plafonds, grote vloeroppervlakken en soms nog weinig verwarming. Daar telt vooral capaciteit, en in het koude seizoen ook warmte, want in een koud casco werkt een condensdroger slecht.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpswoning die van onder tot boven verbouwd wordt**: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor een loft in een voormalig bedrijfspand: **110 liter per dag voor hoge ruimtes** met een groot vloeroppervlak." },
      { key: "teddh30", waarom: "**Voor een onverwarmd casco in de winter**: de kachel haalt de ruimte boven 15 °C, zodat de droger weer op volle kracht werkt. Ze vraagt een krachtstroomaansluiting (400 V)." },
      { key: "ttv4500", waarom: "Dikke oude muren drogen aan het oppervlak het snelst. **Deze ventilator blaast er voortdurend droge lucht langs** en voorkomt een verzadigde luchtlaag." },
    ],
    levering: {
      kop: "Leveren in Dongen: op afspraak, via de A27",
      alinea:
        "Dongen ligt **ongeveer een uur rijden** van Aartselaar, over de A16 en de A27 langs Breda en Oosterhout. De leverdag kiezen we samen, en bij de plaatsing **meet de technicus het vocht in de vloer of de muren**, zodat u bij het ophalen een vergelijking hebt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, langs Breda",
      alinea:
        "Ons afhaalpunt ligt **ongeveer een uur rijden** van Dongen, grotendeels over de snelweg. Voor één droger in de kofferbak kan dat. Denk eraan dat een toestel **rechtop vervoerd** moet worden en 25 tot 40 kg weegt.",
    },
    buren: ["tilburg", "oosterhout", "gilze-en-rijen", "loon-op-zand", "geertruidenberg"],
    faq: [
      {
        q: "Waarom droogt nieuw stucwerk op een oude muur in Dongen zo traag?",
        a: "Omdat de oude muur zelf ook vocht opneemt en weer moet afgeven. Een muur zonder spouw van een oud dorpshuis heeft veel massa. Met een droger en een ventilator die lucht langs het oppervlak blaast, gaat dat duidelijk sneller dan met alleen een open raam.",
      },
      {
        q: "We bouwen een loft in een oud fabriekspand. Is één groot toestel genoeg?",
        a: "Soms wel, maar bij hoge plafonds en een grote vloer vaak niet. Belangrijker nog is de temperatuur: in een onverwarmd casco werkt een condensdroger in de winter slecht, en dan hoort er een kachel bij. Geef het volume door, dan rekenen we het uit.",
      },
      {
        q: "Leveren jullie ook in 's Gravenmoer?",
        a: "Ja, 's Gravenmoer hoort bij de gemeente Dongen en valt in dezelfde leveringen. We spreken samen een dag af, en de technicus plaatst en stelt de toestellen in zoals in Dongen zelf.",
      },
      {
        q: "Wat staat er in de offerte voor een bouwdroger in Dongen?",
        a: "De huur van de toestellen, de levering met plaatsing en de ophaling, zodat u vooraf weet waar u aan toe bent. Haalt u de toestellen zelf af in Aartselaar, dan vervalt het leverdeel en betaalt u alleen de huur.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gilze-en-rijen",
    title: "Bouwdroger huren Gilze en Rijen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gilze en Rijen? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gilze en Rijen",
    kicker: "Noord-Brabant · vier kernen aan de A58",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Gilze en Rijen ligt **tussen Breda en Tilburg**, en de A58 loopt er dwars doorheen. De gemeente telt vier kernen: Gilze, Rijen, Hulten en Molenschot. Tussen de dorpen ligt **vliegbasis Gilze-Rijen**, die een groot deel van het grondgebied inneemt.",
      "Rijen is de grootste kern, met **woonwijken uit verschillende decennia** en een bedrijventerrein. Gilze en de kleinere dorpen zijn landelijker, met **vrijstaande huizen en boerderijen** aan de rand van het buitengebied.",
    ],
    bouw: {
      kop: "Woonwijken, bedrijfsruimtes en vrijstaande huizen",
      alineas: [
        "**In de woonwijken van Rijen en Gilze** gaat het meestal om de klassieke verbouwing: een nieuwe keuken, een badkamer of een uitbouw met een betonvloer. Het vocht zit dan vooral **in de dekvloer en het stucwerk**, en de bewoners willen er zo snel mogelijk weer in.",
        "**Op het bedrijventerrein** speelt iets anders: een nieuwe gietvloer in een hal of een kantoor dat na een lekkage moet drogen. Daar is het volume groot en de deadline vaak hard, omdat het bedrijf door moet. **Meer capaciteit in één keer** levert dan meer op dan een langere huurtermijn.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een uitbouw of verbouwde benedenverdieping in Rijen**: 70 liter per dag, genoeg voor een gangbare woning in één keer." },
      { key: "ttk650", waarom: "**Voor een bedrijfshal of kantoor** op het bedrijventerrein: 110 liter per dag en bereik tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Voor een nieuwe gietvloer of dekvloer: **lucht gericht over het oppervlak** helpt de toplaag gelijkmatig drogen." },
      { key: "ttk170", waarom: "Voor een badkamer of een enkele kamer in Molenschot of Hulten: **compact en zuinig op een standaard stopcontact**." },
    ],
    levering: {
      kop: "Leveren in Gilze en Rijen: vlak bij de snelweg",
      alinea:
        "Gilze en Rijen ligt **ongeveer een uur rijden** van ons magazijn, via de A16 en de A58, met afritten bij Gilze en bij Rijen. We spreken de leverdag samen af. **Bij een bedrijfspand** helpt het als u vooraf zegt waar we kunnen laden en lossen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar, ongeveer een uur verderop",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ongeveer een uur rijden** van Gilze en Rijen, langs Breda. Wie toch in de richting van Antwerpen moet, kan een droger zelf meenemen. Reken op **25 tot 40 kg per toestel**, rechtop vervoerd.",
    },
    buren: ["tilburg", "dongen", "oosterhout", "breda", "alphen-chaam"],
    faq: [
      {
        q: "Ons bedrijfspand in Rijen moet snel droog na een lekkage. Wat is de aanpak?",
        a: "Eerst het staande water weg en de lekkage verholpen, dan zoveel mogelijk capaciteit tegelijk plaatsen. In een kantoor of hal werkt een groot toestel met een ventilator vaak beter dan een kleine droger die weken blijft staan. Geef de oppervlakte en de hoogte door.",
      },
      {
        q: "Leveren jullie ook in de buurt van de vliegbasis?",
        a: "Ja, we leveren aan woningen en bedrijven in alle vier de kernen. Het terrein van de vliegbasis zelf is militair gebied en valt daarbuiten. Voor adressen in Gilze, Rijen, Hulten en Molenschot spreken we samen een leverdag af.",
      },
      {
        q: "Hoe snel is een nieuwe gietvloer klaar voor een coating?",
        a: "Dat bepaalt de leverancier van de vloer, met een grenswaarde voor het vochtgehalte. Met een droger en gerichte luchtcirculatie gaat het sneller dan vanzelf. De technicus meet bij het ophalen, zodat u een cijfer hebt voor de vloerenlegger.",
      },
      {
        q: "Wat moet ik doen voordat de technicus komt plaatsen?",
        a: "Zorg dat de ruimte bereikbaar is en dat er een vrij stopcontact in de buurt is. Tijdens het drogen blijven ramen en buitendeuren dicht. Staat er nog water op de vloer, laat het dan vooraf weghalen: een droger is bedoeld voor het vocht dat daarna achterblijft.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "loon-op-zand",
    title: "Bouwdroger huren Loon op Zand, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Loon op Zand? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Loon op Zand",
    kicker: "Noord-Brabant · Kaatsheuvel, Loon op Zand en De Moer",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "De gemeente Loon op Zand bestaat uit **Kaatsheuvel, Loon op Zand en De Moer**. Kaatsheuvel is de grootste kern en is bekend door **de Efteling**. Ten oosten van de dorpen begint het stuifzandgebied van de Loonse en Drunense Duinen.",
      "Buiten het pretpark is het vooral **een woongemeente**. Kaatsheuvel heeft een verleden in de schoenmakerij, en veel woningen zijn **rijtjeshuizen en twee-onder-een-kappers** uit de naoorlogse uitbreiding.",
    ],
    bouw: {
      kop: "Woningen op droog zand, verbouwingen van binnenuit",
      alineas: [
        "**De ondergrond is hier zand**, zoals de naam al zegt. Water zakt er snel weg, en vochtproblemen van buitenaf komen minder voor dan op de klei verder naar het noorden. Wat overblijft is **bouwvocht van de verbouwing zelf**: dekvloeren, stucwerk, een nieuwe badkamer.",
        "**Naoorlogse woningen** hebben vaak een kruipruimte en een spouwmuur die later is nageïsoleerd. Wordt de benedenverdieping vernieuwd met vloerverwarming, dan komt er **in één dag veel water in huis**. Een droger van het juiste formaat haalt dat eruit voordat de vloerafwerking erop komt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een vernieuwde benedenverdieping in Kaatsheuvel**: 70 liter per dag en een bereik tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "Voor een badkamer of een slaapkamer met nieuw stucwerk: **compact genoeg om mee naar boven te nemen**, 0,75 kW." },
      { key: "radiaal2250", waarom: "**Bij een dekvloer met vloerverwarming**: gerichte lucht over de vloer laat de bovenlaag gelijkmatiger drogen." },
      { key: "revolution", waarom: "Na een lekkage onder een houten vloer: **droge lucht via slangen in de kruipruimte**, zonder de vloer open te breken." },
    ],
    levering: {
      kop: "Leveren in Kaatsheuvel, Loon op Zand en De Moer",
      alinea:
        "Loon op Zand ligt voor ons **ruim een uur rijden**, via Breda. We kiezen de leverdag samen met u. Op drukke dagen in het seizoen is het verkeer rond de Efteling trager; **daar houden we rekening mee in de planning**.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Vanuit Loon op Zand is ons afhaalpunt **ruim een uur** rijden. Dat loont vooral als u één toestel nodig hebt en toch richting Antwerpen gaat. Een droger weegt **25 tot 40 kg** en moet rechtop in de auto.",
    },
    buren: ["tilburg", "dongen", "waalwijk", "heusden"],
    faq: [
      {
        q: "Leveren jullie in Kaatsheuvel, of alleen in het dorp Loon op Zand?",
        a: "In alle drie de kernen van de gemeente: Kaatsheuvel, Loon op Zand en De Moer. We spreken een leverdag af, en de technicus plaatst de toestellen, stelt ze in en meet het vocht bij de start.",
      },
      {
        q: "Ons huis staat op zand. Waarom is het dan toch vochtig na de verbouwing?",
        a: "Omdat het water niet van buiten komt maar uit de verbouwing zelf. Een nieuwe dekvloer van enkele centimeters brengt honderden liters water in huis, en stucwerk doet daar nog een flinke hoeveelheid bij. Dat moet eruit, hoe droog de grond ook is.",
      },
      {
        q: "Kan een adsorptiedroger een houten vloer redden na een lekkage?",
        a: "Vaak wel, als er snel gehandeld wordt. De adsorptiedroger blaast droge lucht via slangen onder de vloer of in de kruipruimte, waardoor u niet hoeft uit te breken. De technicus beoordeelt ter plekke of uw vloer zich daarvoor leent.",
      },
      {
        q: "Hoe lang blijft een bouwdroger in een rijtjeshuis staan?",
        a: "Zolang het vocht nog boven de grenswaarde zit. Voor stucwerk is dat vaak een week of twee, voor een dikke dekvloer langer. Bij het ophalen meet de technicus opnieuw, zodat u weet of de vloerlegger of schilder aan de slag kan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "waalwijk",
    title: "Bouwdroger huren Waalwijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Waalwijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Waalwijk",
    kicker: "Noord-Brabant · het hart van de Langstraat",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Waalwijk is de grootste plaats van **de Langstraat**, de rij dorpen tussen Geertruidenberg en 's-Hertogenbosch die groot werd met **leer en schoenen**. In de stad staat het Nederlands Leder- en Schoenenmuseum. Ook Sprang-Capelle en Waspik horen bij de gemeente.",
      "Aan de noordkant loopt **de Bergse Maas**, en daar wordt het landschap anders. De Langstraat ligt precies **op de overgang van hoger zand naar lage rivierklei**, en dat verschil merkt u in de bodem onder de huizen.",
    ],
    bouw: {
      kop: "Zand aan de zuidkant, klei richting de Maas",
      alineas: [
        "**Aan de noordkant van Waalwijk en in de polders** ligt klei, en klei houdt water vast. Een kruipruimte of een vloer op klei droogt na een natte periode trager, en **na een lekkage blijft het vocht er langer hangen** dan op zand. Daar loont het om meteen ruim te drogen.",
        "**Langs de oude lintbebouwing** staan nog veel woningen en voormalige werkplaatsen uit de tijd van de schoenmakerij. Wordt zo'n pand verbouwd, dan krijgt het vaak nieuwe vloeren en nieuw stucwerk op oude muren. **Oude muren nemen zelf vocht op**, waardoor drogen langer duurt dan in nieuwbouw.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een woning op klei na een lekkage**: 110 liter per dag, zodat het vocht eruit is voor het zich in vloer en muren vastzet." },
      { key: "revolution", waarom: "**Voor een kruipruimte op kleigrond**: droge lucht via slangen onder de vloer, waar het vocht anders blijft hangen." },
      { key: "ttk350", waarom: "Voor een verbouwde werkplaats of lintwoning met nieuwe dekvloer: 70 liter per dag en bereik tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "**Voor oude muren met nieuw stucwerk**: de ventilator blaast droge lucht langs het oppervlak en houdt het droogproces op gang." },
    ],
    levering: {
      kop: "Leveren in Waalwijk: een dag die u past",
      alinea:
        "Waalwijk ligt **ruim een uur rijden** van Aartselaar, via Breda en de A27 en A59 of via Tilburg. U spreekt de leverdag met ons af. Gaat het om een lekkage, **vertel dan waar het water stond en hoe lang**, dan brengt de technicus de toestellen mee die bij uw vloer passen.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is een rit",
      alinea:
        "Ons afhaalpunt in Aartselaar ligt **ruim een uur** van Waalwijk. Voor één toestel kan dat passen. Bij een lekkage is levering met plaatsing handiger, omdat de technicus dan meteen meet en de combinatie bijstelt.",
    },
    buren: ["loon-op-zand", "heusden", "dongen", "geertruidenberg"],
    faq: [
      {
        q: "Droogt een kruipruimte op klei in Waalwijk trager dan op zand?",
        a: "Ja, klei houdt water vast en laat het traag weglopen. Na een lekkage blijft het vocht daardoor langer onder de vloer hangen. Met een adsorptiedroger die droge lucht via slangen in de kruipruimte blaast, droogt u gericht waar het nodig is.",
      },
      {
        q: "We verbouwen een oude schoenenwerkplaats in de Langstraat. Waar moeten we op letten?",
        a: "Op de oude muren, die zelf vocht opnemen, en op het volume van de ruimte. Een werkplaats is vaak hoger en dieper dan een gewone woning. Geef de maten en de laagdikte van de nieuwe vloer door, dan stellen we een combinatie van droger en ventilator voor.",
      },
      {
        q: "Komen jullie ook in Sprang-Capelle en Waspik?",
        a: "Ja, beide kernen horen bij de gemeente Waalwijk en vallen in onze leveringen. We spreken een leverdag af en plannen die waar het kan samen met andere ritten in de Langstraat.",
      },
      {
        q: "Wat kost een bouwdroger huren in Waalwijk?",
        a: "Dat hangt af van het toestel, de huurduur en of we leveren of u zelf afhaalt. U krijgt vooraf een offerte met de huur, de levering en de ophaling, zodat u weet waar u aan toe bent voordat u boekt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heusden",
    title: "Bouwdroger huren Heusden, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Heusden? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Heusden",
    kicker: "Noord-Brabant · vestingstad aan de Maas",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "De gemeente Heusden is genoemd naar **het vestingstadje aan de Maas**, met zijn wallen, bastions en grachten. De meeste inwoners wonen echter in **Drunen en Vlijmen**, en verder in kernen als Nieuwkuijk, Haarsteeg, Elshout en Oudheusden.",
      "Tussen de kernen zit een groot verschil. **De vesting** staat vol monumentale panden, terwijl Drunen en Vlijmen vooral **woonwijken** zijn. Ten zuiden van Drunen liggen de Loonse en Drunense Duinen, en richting de Maas wordt de grond laag en kleiig.",
    ],
    bouw: {
      kop: "Monumenten in de vesting, woonwijken in Drunen en Vlijmen",
      alineas: [
        "**Een monumentaal pand in de vesting** vraagt een andere aanpak dan nieuwbouw. Oude muren met kalkmortel en houten balklagen mogen niet te snel en te hard gedroogd worden, anders gaat er iets scheuren of werken. **Rustig drogen met regelmatig meten** is hier beter dan zoveel mogelijk capaciteit tegelijk.",
        "**In Drunen en Vlijmen** gaat het om de gewone verbouwing: een keuken, een uitbouw, een nieuwe dekvloer. Wat de ligging wel uitmaakt: **dichter bij de Maas ligt klei**, en een kruipruimte op klei blijft na een lekkage langer vochtig dan een op het zand aan de kant van de duinen.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een monumentaal pand in de vesting**: een kleinere droger per ruimte laat oude muren en balken rustig drogen, zonder ze te forceren." },
      { key: "ttk350", waarom: "Voor een woning in Drunen of Vlijmen met een nieuwe dekvloer: **70 liter per dag**, genoeg voor een volledige benedenverdieping." },
      { key: "revolution", waarom: "**Voor een kruipruimte op klei richting de Maas**: droge lucht via slangen onder de vloer, ook bij lage temperatuur." },
      { key: "ttv4500", waarom: "Om de lucht in een oud pand met kleine kamers **in beweging te houden**, zodat er geen vochtige hoeken achterblijven." },
    ],
    levering: {
      kop: "Leveren in de vesting en de andere kernen",
      alinea:
        "Heusden ligt **ruim een uur rijden** van ons magazijn, via Breda en de A59. De leverdag spreken we samen af. **In de vesting** zijn de straten smal en is parkeren beperkt; zeg daarom vooraf waar de bestelwagen kort kan staan. De technicus draagt de toestellen naar binnen en stelt ze in.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is een lange rit",
      alinea:
        "Heusden ligt **ruim een uur** van ons afhaalpunt in Aartselaar, en heen en terug is dat een flinke rit. **Levering met plaatsing** bespaart u die rit en geeft meteen een vochtmeting bij de start.",
    },
    buren: ["waalwijk", "loon-op-zand", "s-hertogenbosch", "vught"],
    faq: [
      {
        q: "Mag je een monumentaal pand in de vesting van Heusden met een bouwdroger drogen?",
        a: "Ja, maar rustig. Oude muren met kalkmortel en houten balken mogen niet te snel uitdrogen. Daarom kiezen we daar liever een kleinere droger per ruimte en meten we tussentijds, in plaats van in één keer zoveel mogelijk capaciteit te plaatsen.",
      },
      {
        q: "Kunnen jullie leveren in de smalle straten binnen de wallen?",
        a: "Ja. De bestelwagen staat kort stil terwijl de technicus de toestellen naar binnen brengt. Geef vooraf door waar dat het best kan en of er een venstertijd geldt, dan houden we daar rekening mee bij de planning.",
      },
      {
        q: "Leveren jullie ook in Drunen, Vlijmen en Nieuwkuijk?",
        a: "Ja, alle kernen van de gemeente Heusden vallen in onze leveringen, ook Haarsteeg, Elshout en Oudheusden. We spreken samen een leverdag af en combineren die waar het kan met andere ritten in de buurt.",
      },
      {
        q: "Waarom blijft mijn kruipruimte in Vlijmen langer vochtig dan bij familie in Drunen?",
        a: "Waarschijnlijk door de bodem. Dichter bij de Maas ligt klei, die water vasthoudt, terwijl Drunen aan de kant van de duinen meer op zand ligt. Na een lekkage droogt een kruipruimte op klei daardoor trager en loont gericht drogen met slangen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "s-hertogenbosch",
    title: "Bouwdroger huren 's-Hertogenbosch, 100% Drooggarantie",
    description:
      "Bouwdroger huren in 's-Hertogenbosch? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in 's-Hertogenbosch",
    kicker: "Noord-Brabant · vestingstad waar Dommel en Aa samenkomen",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "'s-Hertogenbosch, in de volksmond **Den Bosch**, is een oude vestingstad op de plek waar de Dommel en de Aa samen de Dieze vormen. Onder de binnenstad loopt de **Binnendieze**, een waterloop die op veel plaatsen onder de huizen door stroomt. Water en bebouwing liggen hier letterlijk op elkaar.",
      "Buiten de vestingwallen liggen naoorlogse wijken, het **Paleiskwartier** bij het station en in Rosmalen de nieuwbouw van **De Groote Wielen**. Een bouwdroger huren betekent hier dus een middeleeuwse kelder drogen of een dekvloer in een nieuwe woning. Dat zijn twee verschillende opdrachten. Vanuit Aartselaar bent u ruim een uur onderweg naar de stad.",
    ],
    bouw: {
      kop: "Middeleeuwse kelders, monumenten en nieuwbouw aan de rand",
      alineas: [
        "In de binnenstad staan veel panden met **eeuwenoude kelders en dikke bakstenen muren**, sommige vlak naast of boven de Binnendieze. Zo'n muur zuigt vocht op en geeft het langzaam af. Na een lekkage of een verbouwing werkt **gestaag drogen bij een gematigde temperatuur** beter dan hard stoken: te snel drogen kan oud metselwerk en pleisterwerk doen scheuren.",
        "In Rosmalen, Empel en De Groote Wielen gaat het om nieuwbouw en uitbreidingen. **Een dekvloer (chape)** moet op tijd droog zijn voor het parket of de tegels, en gipsplaat en stucwerk mogen niet schimmelen voordat de schilder komt. Daar telt **capaciteit**: een toestel dat de hele verdieping in één keer aankan.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kelder in de binnenstad**: een adsorptiedroger blijft ook in een koude kelder werken, waar een condensdroger rendement verliest. Met de slangaansluitingen droogt hij een natte muur plaatselijk." },
      { key: "ttk170", waarom: "Voor een bovenwoning boven een winkel in het centrum: **compact genoeg voor een steile trap** en zuinig op een standaard stopcontact, met 50 liter per dag voor ruimtes tot 250 m³." },
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Rosmalen**: 70 liter per dag en geschikt tot ongeveer 400 m³, genoeg voor een benedenverdieping met een verse dekvloer." },
      { key: "ttv4500", waarom: "In een diep binnenstadspand met weinig luchtstroming zet deze ventilator 4 500 m³/u in beweging, zodat **de achterkamer even snel droogt als de voorkamer**." },
    ],
    levering: {
      kop: "Leveren in Den Bosch: op een leverdag die we samen afspreken",
      alinea:
        "Vanuit Aartselaar rijden we **via Breda en Tilburg of via Eindhoven over de A2** naar Den Bosch, ruim een uur onderweg. Levering gebeurt op afspraak: de leverdag spreken we samen af, en waar het kan combineren we de rit met andere adressen in de Meierij. In de binnenstad gelden **venstertijden voor laden en lossen**. Zeg bij de boeking in welke straat u zit, dan houden we daar rekening mee. De technicus plaatst het toestel, meet de beginwaarde en legt uit hoe het waterreservoir of de afvoerslang werkt.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: een hele rit",
      alinea:
        "Ons afhaalpunt ligt in Aartselaar bij Antwerpen, **ruim een uur rijden over de grens**. Heen en terug bent u al snel een halve dag kwijt, en dat twee keer: bij het halen en bij het terugbrengen. Een droger is zwaar en moet **rechtop vervoerd** worden. Afhalen kan, maar voor de meeste klanten in Den Bosch is laten leveren de logische keuze.",
    },
    buren: ["vught", "sint-michielsgestel", "bernheze", "oss", "heusden"],
    faq: [
      {
        q: "Kan een bouwdroger in een kelder naast de Binnendieze staan?",
        a: "Ja, maar een droger haalt geen water weg dat van buitenaf blijft binnenkomen. Dringt er vocht door een muur die aan de Binnendieze grenst, dan droogt de ruimte pas als die aanvoer beperkt is. De technicus meet bij de plaatsing en zegt eerlijk of drogen op dat moment zin heeft.",
      },
      {
        q: "Is snel drogen schadelijk voor een monumentaal pand?",
        a: "Dat kan. Oud metselwerk, kalkpleister en houten balken krimpen als ze te snel uitdrogen, en dan ontstaan scheuren. In een monument zetten we daarom liever een droger op een gematigde stand dan een grote kachel op volle kracht. Werkt u met een restauratiearchitect, stem de aanpak dan vooraf met hem of haar af.",
      },
      {
        q: "Kan er geleverd worden in de autoluwe binnenstad?",
        a: "Meestal wel, binnen de tijden waarop laden en lossen is toegestaan. Geef bij de boeking de straat door en vermeld of er een trap of lift is. Dan stemmen we de levering af op dat venster en weet de technicus vooraf welk toestel het makkelijkst naar binnen gaat.",
      },
      {
        q: "Hoe weet ik wanneer de dekvloer in mijn nieuwbouwwoning droog is?",
        a: "Dat bepaalt een meting, niet het aantal dagen. De vloerlegger hanteert een grenswaarde die afhangt van het type dekvloer en de vloerbedekking. Bij het ophalen meet de technicus opnieuw, zodat u een cijfer hebt voor de vloerlegger voordat het parket of de tegels erop gaan.",
      },
      {
        q: "Waarom huren in Den Bosch bij een bedrijf uit de buurt van Antwerpen?",
        a: "Omdat toestel en technicus samen komen: we plaatsen, meten en halen weer op. De rit duurt ruim een uur, en daarom spreken we de leverdag samen af en combineren we ritten in de regio. De offerte maakt vooraf duidelijk wat alles kost. Vragen? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "vught",
    title: "Bouwdroger huren Vught, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Vught? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Vught",
    kicker: "Noord-Brabant · villadorp tussen bos, heide en Dommel",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Vught ligt **direct ten zuiden van Den Bosch** en heeft een eigen karakter: lanen met hoge bomen, ruime villa's uit het begin van de twintigste eeuw en aan de rand de Vughtse Heide. Sinds 2021 horen ook **Helvoirt en Cromvoirt** bij de gemeente.",
      "Aan de oostkant stroomt **de Dommel**, met lage, natte graslanden langs de rivier. Vught heeft daardoor twee gezichten: droog zand op de hogere delen en een vochtige zone bij het beekdal. Veel oudere woningen worden er gerenoveerd. Vanuit Aartselaar rijdt u er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Renovatie van oudere villa's in een groene omgeving",
      alineas: [
        "Veel Vughtse woningen staan **in de schaduw van grote bomen**. Gevels drogen daar na regen trager op, en de binnenmuren van een oudere villa houden het vocht van een verbouwing langer vast dan die van een nieuwbouwwoning in de zon. Wilt u na het stucwerk of een nieuwe dekvloer verder, dan is **actief drogen** nodig.",
        "Een kelder of souterrain onder een oud huis komt hier vaak voor, vooral in de lagere delen richting de Dommel. Dringt er na een natte periode vocht binnen, dan droogt zo'n ruimte zonder hulp nauwelijks: **de muren staan tegen de grond en de temperatuur blijft laag**. Een droger met een **bouwkachel** erbij brengt het vochtgehalte in enkele weken terug naar een normaal niveau.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een villa in renovatie**: 70 liter per dag en geschikt tot ongeveer 400 m³, zodat een hele verdieping met nieuw stucwerk in één keer droogt." },
      { key: "teddh20", waarom: "Voor een kelder of souterrain dat in de winter koud blijft: **20 kW brengt de ruimte op temperatuur**, zodat de droger weer rendement haalt. Hij vraagt wel krachtstroom (400 V)." },
      { key: "ttk170", waarom: "Voor een badkamer of één kamer in een bewoond huis: **compact en zuinig**, met 0,75 kW op een standaard stopcontact." },
      { key: "radiaal2250", waarom: "**Voor een nieuwe dekvloer in een ruime woonkamer**: deze radiaalventilator blaast gericht over de vloer, zodat ook de hoeken bij de buitenmuur droog raken." },
    ],
    levering: {
      kop: "Leveren in Vught, Helvoirt en Cromvoirt",
      alinea:
        "Vught ligt **aan de A2 en de A65**, ruim een uur rijden vanuit Aartselaar. Levering gebeurt op afspraak: de leverdag spreken we samen af, vaak **gecombineerd met een rit naar Den Bosch of Boxtel**. Heeft uw villa een lange oprit of bereikt u de kelder via een buitentrap? Zeg het bij de boeking, dan kiest de technicus het toestel dat daar het makkelijkst binnen gaat.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar is ruim een uur rijden",
      alinea:
        "Zelf ophalen kan in ons magazijn in Aartselaar, **ruim een uur rijden via de A16 of de A2**. Met één toestel en een ruime auto is dat te doen, maar u rijdt de route twee keer: bij het halen en bij het terugbrengen. **Levering met plaatsing en meting** bespaart u die ritten.",
    },
    buren: ["s-hertogenbosch", "sint-michielsgestel", "boxtel", "oisterwijk"],
    faq: [
      {
        q: "Mijn villa staat onder hoge bomen. Droogt het stucwerk daardoor trager?",
        a: "Vaak wel. Door schaduw en vochtige lucht rond het huis blijven muren na een verbouwing langer nat, vooral aan de noordkant. Een droger binnen haalt het vocht uit de lucht, zodat de muren hun water kwijt kunnen. De technicus meet bij de start en bij het ophalen.",
      },
      {
        q: "Leveren jullie ook in Helvoirt en Cromvoirt?",
        a: "Ja. Helvoirt en Cromvoirt horen bij de gemeente Vught en vallen binnen onze leveringen in de regio. Ook daar worden oudere boerderijen en woningen verbouwd. De aanpak is dezelfde, met een leverdag die we samen vastleggen.",
      },
      {
        q: "Heb ik krachtstroom nodig voor een bouwkachel?",
        a: "Voor de elektrische bouwkachels wel: die vragen een aansluiting op 400 volt. Veel oudere villa's hebben die niet in de kelder. Laat het vooraf weten, dan bekijken we of een kachel mogelijk is of dat een adsorptiedroger, die ook in de kou blijft werken, de betere keuze is.",
      },
      {
        q: "Hoe lang blijft een droger in een Vughts souterrain staan?",
        a: "Dat hangt af van hoeveel vocht er in vloer en muren zit en hoe koud de ruimte is. Na een kleine lekkage gaat het om enkele dagen, na ernstige wateroverlast om enkele weken. De meting bepaalt wanneer we ophalen, niet een vaste datum op de kalender.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sint-michielsgestel",
    title: "Bouwdroger huren Sint-Michielsgestel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Sint-Michielsgestel? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Sint-Michielsgestel",
    kicker: "Noord-Brabant · dorpen langs de Dommel in de Meierij",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Sint-Michielsgestel is een gemeente van **dorpen in de Meierij**: naast Gestel zelf ook Berlicum, Den Dungen, Gemonde en Middelrode. Door de kern van Gestel slingert **de Dommel**, en rond het dorp liggen landgoederen met oude bomen, lanen en historische huizen.",
      "De rivier bepaalt veel. **Het beekdal is laag en nat**, met graslanden die in de winter onder water kunnen staan, terwijl de dorpen op iets hogere zandruggen liggen. Wie dicht bij de Dommel woont, kent de vochtige lucht in voor- en najaar. Vanuit Aartselaar rijden we er **ruim een uur** over.",
    ],
    bouw: {
      kop: "Dorpswoningen, verbouwde boerderijen en natte beekdalgrond",
      alineas: [
        "In de kernen staan veel woningen uit de jaren zestig en zeventig die nu grondig worden aangepakt: **nieuwe vloerisolatie, een dekvloer met vloerverwarming** en nieuw stucwerk. Zo'n renovatie brengt in korte tijd liters water in huis. Zonder droger wacht u **wekenlang op de afwerking**.",
        "Buiten de kernen worden oude **boerderijen en schuren verbouwd tot woning**. Een voormalige stal heeft dikke muren, vaak zonder spouw, en ligt soms dicht bij het beekdal waar de grond lang nat blijft. Meet daar eerst **hoeveel vocht er in de muren zit** voordat u aan de afwerking begint.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning met een nieuwe dekvloer en vloerverwarming**: 70 liter per dag, zodat de vloer op tijd klaar is om het opstookschema te starten." },
      { key: "ttk650", waarom: "Voor een verbouwde boerderij of schuur met een groot volume: **110 liter per dag en geschikt tot ongeveer 600 m³** in één toestel." },
      { key: "teddh30", waarom: "**Voor een onverwarmde stal in verbouwing**: in de winter is het daar te koud, en zonder kachel komt een condensdroger nauwelijks op gang. Deze kachel van 30 kW vraagt krachtstroom." },
      { key: "ttv4500", waarom: "In een lange boerderij met aparte ruimtes zet deze ventilator de lucht in beweging, zodat **ook de achterste kamer droge lucht krijgt**." },
    ],
    levering: {
      kop: "Leveren in Gestel, Berlicum en Den Dungen",
      alinea:
        "Sint-Michielsgestel ligt tussen Den Bosch en Boxtel, **ruim een uur rijden** vanuit Aartselaar. Levering gebeurt op afspraak: de leverdag spreken we samen af en we **koppelen de rit waar mogelijk aan andere leveringen in de Meierij**. Woont u op een boerderij in het buitengebied? Geef door of de bestelwagen tot aan de deur kan, dan weet de technicus wat hij moet meenemen.",
    },
    afhalen: {
      kop: "Afhalen kan, maar het is ver",
      alinea:
        "Ons magazijn ligt in Aartselaar, **net onder Antwerpen**. Vanuit Gestel rijdt u die afstand twee keer: bij het halen en bij het terugbrengen. Bovendien **meet de technicus bij levering het vocht**, en dat cijfer krijgt u bij afhalen niet. Voor de meeste klanten hier is laten leveren de eenvoudigste weg.",
    },
    buren: ["s-hertogenbosch", "vught", "boxtel", "meierijstad"],
    faq: [
      {
        q: "Ik woon vlak bij de Dommel. Heeft een droger dan wel zin?",
        a: "Ja, voor vocht van een verbouwing of een lekkage wel. Een droger houdt het grondwater niet tegen, maar haalt het vocht uit de lucht en uit muren en vloeren. Dringt er structureel water binnen, dan zegt de technicus dat eerlijk en kijken we eerst naar de oorzaak.",
      },
      {
        q: "Wanneer mag de vloerverwarming aan na een nieuwe dekvloer?",
        a: "Volg daarvoor het opstookschema van de leverancier van de dekvloer of van de installateur. Een droger helpt het restvocht sneller kwijt te raken, zodat u eerder aan dat schema kunt beginnen. De technicus meet bij de start en bij het ophalen, zodat u weet waar u staat.",
      },
      {
        q: "Hoe droog ik een verbouwde stal met dikke muren zonder spouw?",
        a: "Rustig en met warmte. Dikke massieve muren houden veel water vast en geven het traag af. In de winter zet de technicus daarom een bouwkachel naast de droger, en bij een groot volume liever één krachtig toestel dan drie kleine. De meting bepaalt wanneer u kunt afwerken.",
      },
      {
        q: "Leveren jullie ook in Middelrode en Gemonde?",
        a: "Ja, alle kernen van de gemeente vallen binnen onze leveringen: Gestel, Berlicum, Den Dungen, Gemonde, Middelrode en het buitengebied. De leverdag spreken we samen af, zodat u weet wanneer de technicus komt en er iemand thuis kan zijn.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "boxtel",
    title: "Bouwdroger huren Boxtel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Boxtel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Boxtel",
    kicker: "Noord-Brabant · aan de Dommel, tussen Den Bosch en Eindhoven",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Boxtel ligt **halverwege Den Bosch en Eindhoven**, aan het spoor en de A2. De Dommel stroomt dwars door het centrum, langs kasteel Stapelen en de Sint-Petrusbasiliek. Tot de gemeente horen ook **Liempde** en sinds 2021 Esch.",
      "Rond de oude kern ligt een ring van naoorlogse wijken en nieuwbouw, en daarbuiten een groen buitengebied met landgoederen, bossen en het beekdal. De bodem is **zandig op de hogere delen en nat langs de Dommel en de Essche Stroom**. Vanuit Aartselaar is Boxtel **ruim een uur rijden**.",
    ],
    bouw: {
      kop: "Van rijtjeshuis tot verbouwde langgevelboerderij",
      alineas: [
        "In de wijken rond het centrum staan veel rijtjes- en twee-onder-een-kapwoningen die nu energiezuinig worden gemaakt. **Een nieuwe dekvloer op vloerisolatie** en vers stucwerk komen dan vaak tegelijk, en het water uit die lagen moet weg **voordat de vloer gelegd wordt**.",
        "In Liempde, Esch en het buitengebied worden oude **Brabantse langgevelboerderijen** tot woning verbouwd. Ze hebben dikke muren, lage ruimtes onder het dak en soms een vloer **zonder vochtscherm op de zandgrond**. Daar telt een meting meer dan een vaste droogtermijn.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijtjeshuis met nieuwe dekvloer en stucwerk**: één toestel van 70 liter per dag, geschikt tot ongeveer 400 m³, volstaat voor de hele benedenverdieping." },
      { key: "radiaal2250", waarom: "Bij een dekvloer op vloerisolatie **blaast deze radiaalventilator gericht over het oppervlak**, zodat de vloer gelijkmatig droogt en aan de randen niet achterblijft." },
      { key: "ttk650", waarom: "**Voor een langgevelboerderij in verbouwing**: 110 liter per dag voor een groot, open volume tot ongeveer 600 m³ met veel natte muren." },
      { key: "teddh30", waarom: "Voor een verbouwing in de winter in een onverwarmde boerderij: **30 kW houdt de temperatuur boven het punt** waar een condensdroger goed werkt. Hij vraagt krachtstroom." },
    ],
    levering: {
      kop: "Leveren in Boxtel, Liempde en Esch",
      alinea:
        "Naar Boxtel rijden we **via Eindhoven over de A2 of via Tilburg**, ruim een uur vanuit Aartselaar. Levering gebeurt op afspraak: we spreken de leverdag met u af en **combineren de rit waar het kan met Vught of Den Bosch**. De technicus plaatst het toestel, meet de beginwaarde en legt uit hoe de afvoer werkt.",
    },
    afhalen: {
      kop: "Zelf ophalen vanuit Boxtel",
      alinea:
        "Afhalen gebeurt in **ons magazijn in Aartselaar**, ruim een uur rijden. Voor één huurperiode maakt u die rit twee keer. Het toestel moet bovendien **rechtop in de auto** staan. Voor één toestel lukt dat; voor een droogpakket met kachel en ventilator is leveren veel praktischer.",
    },
    buren: ["sint-michielsgestel", "vught", "meierijstad", "oirschot"],
    faq: [
      {
        q: "Mijn boerderijvloer ligt direct op het zand. Kan ik die drogen?",
        a: "Het vocht van de verbouwing wel. Een vloer zonder vochtscherm blijft echter vocht van onderuit opnemen, en dat lost een droger niet op. De technicus meet bij de plaatsing en vertelt of drogen volstaat of dat de vloeropbouw eerst aandacht nodig heeft.",
      },
      {
        q: "Kan ik met een droger de vloerlegger eerder laten komen?",
        a: "Vaak wel. Een dekvloer droogt vanzelf traag, vooral in de winter. Met een droger en een ventilator gaat het een flink stuk sneller. Hoeveel sneller hangt af van de dikte en het type, daarom bepaalt een meting wanneer de vloerlegger kan beginnen.",
      },
      {
        q: "Kom ik in Esch en Liempde ook in aanmerking voor levering?",
        a: "Ja. Esch hoort sinds 2021 bij Boxtel en Liempde al langer, en beide vallen binnen onze leveringen. Woont u op een boerderij in het buitengebied, geef dan door of de bestelwagen tot aan de woning kan rijden.",
      },
      {
        q: "Wat zit er in de prijs van een droogpakket?",
        a: "Het toestel of de toestellen, de levering, de plaatsing, de vochtmeting bij de start en het ophalen. U ziet het totaal in de offerte voordat u boekt, inclusief wat de rit naar Boxtel betekent, zodat er achteraf niets onverwachts bijkomt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "meierijstad",
    title: "Bouwdroger huren Meierijstad, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Meierijstad? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Meierijstad",
    kicker: "Noord-Brabant · Veghel, Schijndel en Sint-Oedenrode",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Meierijstad bestaat sinds 2017 en is ontstaan uit **Veghel, Schijndel en Sint-Oedenrode**, met kerkdorpen als Erp, Eerde, Zijtaart, Boskant en Nijnsel. Het is een uitgestrekte gemeente met een **mengeling van stad, dorp en platteland**.",
      "Door Veghel lopen de Aa en de Zuid-Willemsvaart, langs Sint-Oedenrode stroomt de Dommel. Tussen de beekdalen liggen hogere zandgronden met akkers en bossen. Veghel heeft langs de A50 bovendien **grote bedrijventerreinen**. Vanuit Aartselaar bent u er **bijna anderhalf uur** onderweg.",
    ],
    bouw: {
      kop: "Woonwijken, bedrijfshallen en beekdalen",
      alineas: [
        "In Veghel, Schijndel en Sint-Oedenrode wordt volop gebouwd en verbouwd: nieuwe wijken aan de rand, en in de oudere straten **woningen die van het gas af gaan** met een nieuwe dekvloer en vloerverwarming. Dat vocht moet in korte tijd weg, terwijl de bewoners vaak **in huis blijven wonen**.",
        "Op de bedrijventerreinen gaat het om grotere volumes: **een kantoor of kantine na waterschade**, of een nieuwe hal waar een vloer op tijd droog moet zijn. Daar werkt een combinatie van krachtige drogers en ventilatoren beter dan één toestel, en telt **een snelle start** vaak meer dan de prijs per dag.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een kantoor of hal na waterschade**: 110 liter per dag en geschikt tot ongeveer 600 m³. Boven dat volume zetten we er meerdere naast elkaar." },
      { key: "ttv4500", waarom: "In een open bedrijfsruimte houdt **4 500 m³/u luchtverplaatsing** de hele ruimte in beweging, zodat de drogers sneller werken. Hij verbruikt 0,2 kW." },
      { key: "ttk350", waarom: "**Voor een woning die van het gas af gaat**: een nieuwe dekvloer met vloerverwarming op de benedenverdieping droogt met 70 liter per dag in één toestel." },
      { key: "ttk170", waarom: "Voor een bewoond huis waar alleen de badkamer of één kamer is verbouwd: **compact en zuinig**, op een standaard stopcontact en met 50 liter per dag." },
    ],
    levering: {
      kop: "Leveren in Veghel, Schijndel en Sint-Oedenrode",
      alinea:
        "Meierijstad is groot: van Sint-Oedenrode naar Erp is al een flinke rit. Levering gebeurt daarom op afspraak: **we spreken de leverdag samen af** en plannen de route langs de A2 en de A50, bijna anderhalf uur vanuit Aartselaar. Bij een bedrijfspand helpt het als u doorgeeft **waar de bestelwagen kan laden** en of er een ontvangstprocedure is. De technicus plaatst, meet en spreekt het ophalen met u af.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: bijna anderhalf uur rijden",
      alinea:
        "Ons magazijn staat in Aartselaar bij Antwerpen, **bijna anderhalf uur rijden** vanuit Veghel. Voor een bedrijf met een eigen bestelwagen kan zelf ophalen passen. Voor een particulier met één personenauto is **levering met plaatsing** meestal de verstandigste keuze.",
    },
    buren: ["boxtel", "sint-michielsgestel", "bernheze", "maashorst", "son-en-breugel"],
    faq: [
      {
        q: "Leveren jullie ook aan bedrijven op de terreinen langs de A50?",
        a: "Ja. Voor bedrijfsruimtes werken we met dezelfde toestellen, vaak met meerdere drogers en ventilatoren samen. Geef het volume en de oorzaak van het vocht door, dan stellen we een offerte op met het aantal toestellen dat daar nodig is.",
      },
      {
        q: "Kan ik in mijn huis blijven wonen terwijl de droger draait?",
        a: "Meestal wel. Een droger maakt wel wat geluid, dus zet hem bij voorkeur niet in de slaapkamer. Houd deuren en ramen van de ruimte die droogt dicht, anders haalt de droger vocht van buiten binnen. De technicus zet het toestel waar het het minst in de weg staat.",
      },
      {
        q: "Welke kernen van Meierijstad vallen onder de levering?",
        a: "Allemaal: Veghel, Schijndel, Sint-Oedenrode en kerkdorpen als Erp, Eerde, Zijtaart, Mariaheide, Wijbosch, Boskant en Nijnsel. Omdat de gemeente groot is, stemmen we de leverdag af en combineren we ritten waar het kan.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een bedrijfshal?",
        a: "Dat hangt af van het volume en van hoe nat het is. Een Ultimate droogt ruimtes tot ongeveer 600 m³; daarboven plaatsen we er meerdere naast elkaar, met ventilatoren ertussen. Geef de afmetingen van de hal door, dan rekenen we het aantal vooraf uit in plaats van te gokken.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bernheze",
    title: "Bouwdroger huren Bernheze, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bernheze? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bernheze",
    kicker: "Noord-Brabant · vijf dorpen tussen Den Bosch en Uden",
    rit: { afstand: "circa 120 km", tijd: "bijna anderhalf uur" },
    intro: [
      "De gemeente Bernheze telt **vijf dorpen**: Heesch, Nistelrode, Vorstenbosch, Heeswijk-Dinther en Loosbroek. Ze liggen tussen Den Bosch, Oss en Uden, met **de A50 en de A59** vlakbij en veel landelijk gebied ertussen.",
      "In het westen stroomt **de Aa** langs Heeswijk-Dinther, met kasteel Heeswijk aan de rand van het beekdal. In het oosten loopt **de Peelrandbreuk**, waar plaatselijk natte grond op hoger gelegen terrein voorkomt. Zo kent één gemeente twee heel verschillende vochtsituaties. Vanuit Aartselaar rijden we er bijna anderhalf uur over.",
    ],
    bouw: {
      kop: "Dorpsuitbreiding, boerderijen en vocht uit de bodem",
      alineas: [
        "De dorpen groeien: er komen **nieuwe wijken aan de rand van Heesch en Nistelrode**, en in de kernen wordt gestaag gerenoveerd. Nieuwbouw brengt **veel bouwvocht** mee uit beton, dekvloer en stucwerk, en dat moet eruit voordat de vloerlegger en de schilder komen.",
        "Op het platteland tussen de dorpen krijgen boerderijen een tweede leven als woning of bedrijfsruimte. Langs de Aa en in de natte zones bij de breuk staat **het grondwater hoog**, en een kelder of een vloer op de grond houdt daar langer vocht vast. Daarom **meet de technicus eerst** en kiest hij pas daarna het toestel.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Heesch of Nistelrode**: 70 liter per dag tegen het bouwvocht uit beton, dekvloer en stucwerk, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk650", waarom: "Voor een **verbouwde boerderij of grote schuur**: 110 liter per dag en geschikt tot ongeveer 600 m³, ook als de ruimte nog open is." },
      { key: "revolution", waarom: "**Voor een kelder of vloer waar het grondwater hoog staat**: deze adsorptiedroger werkt ook bij lage temperatuur en droogt via slangen plaatselijk." },
      { key: "ttv4500", waarom: "In een lange boerderij of een nieuwbouwwoning met open trap zorgt deze ventilator ervoor dat **de droge lucht ook boven en achterin komt**." },
    ],
    levering: {
      kop: "Leveren in de vijf dorpen van Bernheze",
      alinea:
        "We rijden **via Eindhoven en de A50** of via Den Bosch naar Bernheze, bijna anderhalf uur vanuit Aartselaar. Levering gebeurt op afspraak: de leverdag stemmen we samen af en we **combineren de rit waar mogelijk met Meierijstad of Den Bosch**. Woont u in het buitengebied? Zeg bij de boeking of de toegangsweg geschikt is voor een bestelwagen.",
    },
    afhalen: {
      kop: "Afhalen vanuit Bernheze",
      alinea:
        "Zelf ophalen kan in ons magazijn in Aartselaar, **bijna anderhalf uur rijden**. Die rit maakt u heen en terug, en nog eens bij het terugbrengen. Heeft u een bestelwagen en moet u toch in de buurt van Antwerpen zijn, dan kunt u het combineren. Anders is **levering met plaatsing** de eenvoudigste weg.",
    },
    buren: ["s-hertogenbosch", "oss", "maashorst", "meierijstad"],
    faq: [
      {
        q: "Wat is de Peelrandbreuk en heeft die invloed op vocht in mijn huis?",
        a: "Het is een breuklijn in de ondergrond die langs de oostkant van Bernheze loopt. Op sommige plaatsen langs de breuk staat het grondwater hoog, ook op hogere grond. Dat kan een kelder of vloer vochtig houden. Een droger helpt tegen het vocht van een verbouwing, maar niet tegen water dat blijft toestromen.",
      },
      {
        q: "Leveren jullie in Loosbroek en Vorstenbosch?",
        a: "Ja, alle vijf de dorpen van Bernheze vallen binnen onze leveringen, inclusief het buitengebied ertussen. Omdat het een landelijke gemeente is, spreken we de leverdag af en combineren we ritten, zodat de technicus niet voor één adres apart hoeft te rijden.",
      },
      {
        q: "Hoeveel drogers heb ik nodig voor een verbouwde schuur?",
        a: "Dat hangt af van het volume en van hoeveel vocht er in muren en vloer zit. Voor een schuur tot ongeveer 600 m³ volstaat vaak één Ultimate met een ventilator erbij. Geef de afmetingen door, dan rekenen we het uit in de offerte en ziet u vooraf wat het kost.",
      },
      {
        q: "Mijn huis staat dicht bij de Aa. Waar moet ik op letten?",
        a: "Op de kelder en de benedenverdieping, want daar komt het vocht het eerst. Na een natte periode of een lekkage droogt zo'n ruimte niet vanzelf, omdat de lucht er stilstaat en koud blijft. Een droger met een ventilator haalt het weg; de technicus meet bij plaatsing en ophalen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oss",
    title: "Bouwdroger huren Oss, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oss? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oss",
    kicker: "Noord-Brabant · industriestad aan de Maas",
    rit: { afstand: "circa 135 km", tijd: "ruim een uur" },
    intro: [
      "Oss is **een industriestad**. Vleeswaren- en margarinefabrieken en later de farmaceutische industrie hebben de stad gevormd. Rond het centrum groeiden **wijken met arbeiderswoningen** en vanaf de jaren zestig grote uitbreidingen met rijtjeshuizen.",
      "De gemeente reikt veel verder dan de stad. In het noorden liggen **Lith, Megen en het vestingstadje Ravenstein** aan de Maas, met dijkdorpen en boerderijen langs de rivier. Dichter bij de stad liggen **Berghem, Herpen en Geffen**, op hoger en zandiger land. Vanuit ons magazijn bij Antwerpen bent u met ruim een uur rijden in Oss.",
    ],
    bouw: {
      kop: "Rijtjeshuizen in de stad, rivierklei langs de dijk",
      alineas: [
        "**In de oudere Osse wijken** wordt veel verbouwd: een nieuwe badkamer, een uitbouw aan de achterkant, **een nieuwe dekvloer** over de hele benedenverdieping. Een rijtjeshuis ventileert slecht. Het vocht uit pleisterwerk en dekvloer blijft binnen hangen tot een droger het eruit haalt.",
        "**Langs de Maas** ligt rivierklei. Regenwater zakt daar traag weg, en een woning of boerderij aan de dijk heeft vaak een kruipruimte of kelder die het hele jaar vochtig is. **De technicus meet bij de plaatsing** of het vocht uit de bouw komt of van onderuit. Dat laatste lost u met een droger alleen niet op.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor de benedenverdieping van een rijtjeshuis in Oss** met nieuwe dekvloer: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttv4500", waarom: "In een doorzonwoning met de keuken achter blaast hij de vochtige lucht van de dekvloer weg, zodat de droger **gelijkmatig over de hele vloer** werkt." },
      { key: "teddh20", waarom: "**Voor een koude uitbouw of garage in de winter**: een condensdroger presteert slecht onder 15 °C. Deze kachel van 20 kW op krachtstroom brengt de ruimte eerst op temperatuur." },
      { key: "ttk170", waarom: "Voor een badkamer of slaapkamer na een renovatie: compact, 0,75 kW op een standaard stopcontact en zonder moeite de trap op te dragen." },
    ],
    levering: {
      kop: "Leveren in Oss: op een dag die we samen afspreken",
      alinea:
        "We rijden naar Oss over de A16 en de A59, langs 's-Hertogenbosch: ruim een uur. Daarom spreken we **de leverdag samen met u af** en combineren we die waar het kan met andere adressen in de regio. Op die dag zet de technicus de toestellen per ruimte op, legt de afvoerslang en **noteert de vochtwaarden** van vloer en muur. Bij het ophalen meet hij opnieuw, zodat u het verschil ziet.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar: reken op een halve dag",
      alinea:
        "Ons afhaalpunt ligt bij Antwerpen, **ruim een uur rijden** vanuit Oss. Afhalen en terugbrengen kosten u samen twee halve dagen. Laat liever leveren: dan staat het toestel op de goede plek, met een meting erbij.",
    },
    buren: ["s-hertogenbosch", "bernheze", "maashorst"],
    faq: [
      {
        q: "Komen jullie vanuit België naar Oss?",
        a: "Ja. Ons magazijn staat in Aartselaar bij Antwerpen, en Oss ligt op ruim een uur rijden over de A16 en de A59. Omdat het geen rit om de hoek is, spreken we de leverdag samen met u af en combineren we hem waar mogelijk met andere leveringen in de buurt.",
      },
      {
        q: "Mijn huis in Lith staat op klei en de kruipruimte is altijd nat. Helpt een bouwdroger?",
        a: "Dat hangt van de oorzaak af. Staat er grondwater in de kruipruimte, dan moet eerst die oorzaak weg, anders droogt u elke week hetzelfde water. Gaat het om vocht dat na een verbouwing of een lekkage is achtergebleven, dan haalt een droger met een ventilator het eruit. De technicus meet dat bij de start.",
      },
      {
        q: "Hoe snel droogt een dekvloer in een rijtjeshuis met een droger?",
        a: "Een cementdekvloer droogt met een droger van het juiste formaat flink sneller dan vanzelf, maar de laagdikte en de temperatuur bepalen het tempo. De vloerlegger bepaalt de grenswaarde. Wij meten bij het ophalen, zodat u hem een cijfer kunt geven.",
      },
      {
        q: "Leveren jullie ook in Ravenstein, Megen en Geffen?",
        a: "Ja, alle kernen van de gemeente Oss vallen in onze levering, van de dijkdorpen aan de Maas tot Geffen en Herpen. Geef bij de boeking het volledige adres door en vermeld hoe het huis aan de dijk bereikbaar is, dan weet de technicus waar hij kan parkeren.",
      },
      {
        q: "Wat zit er in de prijs van een droogpakket?",
        a: "In een droogpakket zitten de toestellen, de levering, de plaatsing, de vochtmeting bij de start en bij het ophalen, en het ophalen zelf. De offerte maakt vooraf duidelijk wat u betaalt, zodat er achteraf geen verrassingen op de factuur staan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "maashorst",
    title: "Bouwdroger huren Maashorst, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Maashorst? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Maashorst",
    kicker: "Noord-Brabant · Uden en Landerd op de Peelrand",
    rit: { afstand: "circa 140 km", tijd: "ongeveer anderhalf uur" },
    intro: [
      "Maashorst is **een jonge gemeente**: in 2022 gingen Uden en Landerd samen. De naam komt van het natuurgebied De Maashorst tussen beide in. Uden is de grootste kern, met een winkelcentrum en **veel nieuwbouw** aan de randen. Daarnaast horen Volkel, Odiliapeel, Zeeland, Schaijk en Reek bij de gemeente.",
      "Bij Volkel ligt **de vliegbasis**, en verder bepalen **landbouw en kleine dorpen** het beeld. Wie hier bouwt of verbouwt, doet dat vaak in een rijtjeshuis uit de jaren zeventig, een vrijstaande woning in een nieuwe wijk of een boerderij die een tweede leven krijgt. Vanuit ons magazijn bij Antwerpen rijden we ongeveer anderhalf uur naar Uden.",
    ],
    bouw: {
      kop: "Zandgrond, natte wijstgronden en de Peelrandbreuk",
      alineas: [
        "Door het gebied loopt **de Peelrandbreuk**, een breuk in de ondergrond. Aan de hoge kant ervan blijft het grondwater hangen en ontstaan **wijstgronden**: plekken die ook in een droge zomer nat blijven. Een kelder of kruipruimte op zo'n plek krijgt vocht van onderuit. Een droger lost dat niet op, maar hij droogt een ruimte wel na een verbouwing of lekkage.",
        "**In de nieuwbouwwijken van Uden en Zeeland** is de vraag eenvoudiger. Een anhydrietvloer of cementdekvloer moet droog zijn voordat de vloerlegger komt, en **pleisterwerk en gipsplaat** moeten droog zijn voor de schilder. Dan draait het om tempo, en dus om een toestel dat bij het volume past.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een vrijstaande nieuwbouwwoning in Uden** met dekvloer op twee verdiepingen: 110 liter per dag, voor ruimtes tot ongeveer 600 m³." },
      { key: "radiaal2250", waarom: "Blaast **laag en gericht over een verse anhydrietvloer**, waar stilstaande lucht anders verzadigd raakt en het drogen stilvalt." },
      { key: "revolution", waarom: "**Voor een koele kelder op natte grond** langs de breuk: de adsorptiedroger blijft werken waar een condensdroger het opgeeft." },
      { key: "ttk170", waarom: "Voor een verbouwde kamer of badkamer in een rijtjeshuis in Volkel of Reek: zuinig, licht en op één standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Maashorst: de leverdag spreken we samen af",
      alinea:
        "Vanuit Aartselaar rijden we **over Eindhoven en de A50** naar Uden, ongeveer anderhalf uur. De leverdag spreken we samen met u af, en waar het kan rijden we die dag ook naar andere adressen in de buurt. De technicus plaatst de toestellen, stelt ze in en **meet het vocht in vloer en muur**, zodat u weet waar u staat.",
    },
    afhalen: {
      kop: "Afhalen bij Antwerpen: een lange rit voor één toestel",
      alinea:
        "Uden ligt **op ongeveer anderhalf uur** van ons afhaalpunt. U rijdt die afstand vier keer: heen en terug bij het afhalen, en nog eens bij het terugbrengen. Dat kost samen een volle werkdag. Afhalen kan, maar laten leveren ligt hier meer voor de hand.",
    },
    buren: ["oss", "bernheze", "meierijstad", "boekel", "land-van-cuijk"],
    faq: [
      {
        q: "Wat zijn wijstgronden, en waarom blijft mijn kruipruimte nat?",
        a: "Wijstgronden liggen aan de hoge kant van de Peelrandbreuk. De breuk werkt als een dam voor het grondwater, dat daardoor dicht onder het maaiveld blijft. Een kruipruimte of kelder op zo'n plek krijgt vocht van onderuit, en dat blijft komen zolang de oorzaak er is. Een droger helpt dan tijdelijk, niet blijvend.",
      },
      {
        q: "Mag een anhydrietvloer in Uden met een bouwdroger gedroogd worden?",
        a: "Ja, en dat gaat er sneller door, maar pas na de eerste dagen waarin de vloer niet mag tochten. Daarna haalt een droger met een ventilator die laag over de vloer blaast het vocht eruit. Volg de aanwijzingen van de leverancier van de vloer. Wij meten bij het ophalen.",
      },
      {
        q: "Leveren jullie ook in Schaijk, Zeeland en Reek?",
        a: "Ja. De kernen van het vroegere Landerd horen bij Maashorst en vallen in onze levering. Geef het volledige adres door bij de boeking, dan plannen we de leverdag zo dat de rit naar uw dorp past bij andere adressen in de regio.",
      },
      {
        q: "Hoe lang duurt de rit van jullie magazijn naar Uden?",
        a: "Ongeveer anderhalf uur, over Eindhoven en de A50 of over 's-Hertogenbosch. Daarom leveren we in Maashorst op afspraak en niet op een vaste termijn. We spreken samen een leverdag af die past, en de technicus plaatst de toestellen dan meteen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "boekel",
    title: "Bouwdroger huren Boekel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Boekel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Boekel",
    kicker: "Noord-Brabant · dorp aan de rand van de Peel",
    rit: { afstand: "circa 130 km", tijd: "ruim een uur" },
    intro: [
      "Boekel is **een kleine plattelandsgemeente** tussen Uden, Erp en Gemert, met twee kernen: **Boekel zelf en Venhorst**. Venhorst is een ontginningsdorp. Het ontstond in de twintigste eeuw, toen de woeste Peelgronden tot landbouwgrond werden gemaakt.",
      "Het landschap bestaat uit **verspreide boerderijen, lintbebouwing en een dorpskern** met nieuwbouw aan de rand. Veel bouwwerk hier is een **verbouwde boerderij of schuur**, of een vrijstaande woning op een kavel aan de rand van het dorp. Vanuit ons magazijn bij Antwerpen rijden we er ruim een uur over.",
    ],
    bouw: {
      kop: "Boerderijen en schuren die een woning worden",
      alineas: [
        "Een oude **Brabantse langgevelboerderij** of stal die een woning wordt, krijgt in één keer veel nat werk: **een nieuwe dekvloer met vloerverwarming**, gestukte muren, soms een nieuwe binnenschil. Al dat water moet weg uit een gebouw met dikke muren en een groot volume. Daar is meer dan één toestel voor nodig.",
        "**Op de zandgrond** rond het dorp zakt regenwater vlot weg, maar in lagere delen staat het grondwater hoog. Een oude stal zonder vochtscherm in de vloer **trekt dan vocht op**. De technicus meet bij de plaatsing of de vloer droogt of steeds nieuw vocht aanvoert, en vertelt u eerlijk wat hij ziet.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwde stal of schuur met een groot volume**: 110 liter per dag, zodat ook een hoge ruimte met nieuwe dekvloer op tempo droogt." },
      { key: "teddh30", waarom: "**Een schuur in de winter** blijft koud, en onder 15 °C verliest een condensdroger rendement. Deze kachel van 30 kW op krachtstroom brengt de ruimte eerst op temperatuur." },
      { key: "ttv4500", waarom: "In een lange boerderij komt droge lucht niet vanzelf in de verste hoek. Deze ventilator **verplaatst 4 500 m³ per uur** door de hele ruimte." },
      { key: "ttk350", waarom: "Voor een nieuwe vrijstaande woning aan de rand van het dorp: 70 liter per dag, genoeg voor een benedenverdieping met verse dekvloer." },
    ],
    levering: {
      kop: "Leveren in Boekel en Venhorst: op afspraak",
      alinea:
        "We rijden naar Boekel over Eindhoven en de A50, ruim een uur. De leverdag spreken we **samen met u af**, vaak in combinatie met andere adressen in het oosten van Brabant. Ligt uw adres op een erf of aan een smalle landweg, laat dan weten **waar de bestelwagen kan keren**. De technicus draagt de toestellen tot op hun plek en sluit ze aan.",
    },
    afhalen: {
      kop: "Zelf ophalen in Aartselaar: alleen als u toch die kant op moet",
      alinea:
        "Ons afhaalpunt bij Antwerpen ligt **op ruim een uur rijden** van Boekel, en u maakt die rit heen en terug, twee keer. Meerdere toestellen voor een boerderij passen bovendien niet in een personenauto. Laten leveren is hier de logische keuze.",
    },
    buren: ["maashorst", "meierijstad", "gemert-bakel"],
    faq: [
      {
        q: "Hoeveel toestellen heb ik nodig voor een verbouwde boerderij?",
        a: "Dat hangt af van het volume, de hoeveelheid nat werk en de temperatuur binnen. Een stal met een hoge nok en een nieuwe dekvloer vraagt vaak een grote droger met een ventilator, en in de winter een kachel erbij. Geef de afmetingen door, dan stellen we een pakket samen dat bij de ruimte past.",
      },
      {
        q: "Heb ik krachtstroom nodig voor een bouwkachel in een schuur?",
        a: "Ja, onze elektrische bouwkachels werken op 400 V krachtstroom, en op een boerenerf is die aansluiting er vaak al. Een bouwdroger draait op een standaard stopcontact. Vermeld bij de boeking welke aansluitingen er zijn, dan brengt de technicus toestellen mee die u ook kunt aansluiten.",
      },
      {
        q: "Komen jullie ook naar Venhorst en het buitengebied?",
        a: "Ja, de hele gemeente Boekel valt in onze levering, ook een boerderij aan een landweg buiten de kern. Geef het adres en de toegang tot het erf door, dan brengt de technicus de toestellen zonder zoeken tot bij de ruimte.",
      },
      {
        q: "Mijn oude stalvloer blijft nat, ook met een droger. Hoe kan dat?",
        a: "Een oude stalvloer heeft vaak geen vochtscherm, waardoor grondwater blijft optrekken. De bovenkant droogt, maar van onderuit komt nieuw vocht bij. De technicus meet dat bij de start en bij het ophalen. Blijft de waarde gelijk, dan zit de oorzaak in de vloer en niet in de lucht.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "gemert-bakel",
    title: "Bouwdroger huren Gemert-Bakel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Gemert-Bakel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Gemert-Bakel",
    kicker: "Noord-Brabant · Gemert, Bakel en de Peeldorpen",
    rit: { afstand: "circa 125 km", tijd: "ruim een uur" },
    intro: [
      "Gemert-Bakel ligt **op de rand van de Peel**, ten noordoosten van Helmond. De grootste kern is Gemert, met het kasteel van de **Duitse Orde** en een historisch centrum. Daarnaast horen Bakel, Milheeze, De Rips, De Mortel, Handel en Elsendorp bij de gemeente.",
      "De dorpen in het oosten, zoals **De Rips en Elsendorp**, zijn ontginningsdorpen op voormalig Peelgebied. Het westen is ouder land, met **lintdorpen en boerderijen** op de zandgrond. Alle kernen groeien met nieuwbouw aan de rand. Vanuit ons magazijn bij Antwerpen zijn we in ruim een uur in Gemert.",
    ],
    bouw: {
      kop: "Oude dorpskernen, nieuwe wijken en de natte Peel",
      alineas: [
        "**In het centrum van Gemert en Bakel** staan oudere woningen en dorpshuizen met dikke muren, soms met een kelder onder de voorkamer. Bij een renovatie komt daar **nieuw stucwerk** tegen een muur die zelf al vocht vasthoudt. Het drogen duurt dan langer dan de planning voorziet.",
        "**Richting de Peel** wordt de grond natter. Hier lag eeuwenlang hoogveen, en het grondwater staat op veel plekken hoog. Een woning met een kruipruimte op natte grond houdt de lucht beneden vochtig. In een nieuwe wijk draait het eerder om de dekvloer: **de planning van de vloerlegger** bepaalt wanneer die droog moet zijn.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een dorpswoning in Gemert of Bakel** na een renovatie: 70 liter per dag tegen nieuw stucwerk op oude, dikke muren." },
      { key: "revolution", waarom: "**Voor een koude kelder of kruipruimte op natte Peelgrond**: de adsorptiedroger werkt via slangen, ook waar het te kil is voor een condensdroger." },
      { key: "radiaal2250", waarom: "Voor een nieuwe dekvloer in een wijk aan de rand van het dorp: hij blaast **vlak over de vloer**, zodat die gelijkmatig droogt voordat de vloerlegger komt." },
      { key: "ttk170", waarom: "Voor één kamer, een zolder of een kleine uitbouw: 50 liter per dag op een standaard stopcontact, en licht genoeg voor een steile zoldertrap." },
    ],
    levering: {
      kop: "Leveren in Gemert-Bakel: via Eindhoven en Helmond",
      alinea:
        "Vanuit Aartselaar rijden we **over de E34 en de A67 naar Eindhoven** en dan langs Helmond verder, samen ruim een uur. De leverdag spreken we **samen met u af**, en waar het kan combineren we hem met andere ritten in de Peel. Bij de plaatsing kiest de technicus per ruimte het toestel, legt de afvoer en noteert de vochtwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur enkele reis",
      alinea:
        "Ons afhaalpunt bij Antwerpen ligt **op ruim een uur rijden** van Gemert. Met heen en terug, en later nog eens voor het terugbrengen, bent u twee halve dagen kwijt. Laten leveren bespaart u die ritten, en u krijgt er een meting bij.",
    },
    buren: ["boekel", "laarbeek", "deurne-nb"],
    faq: [
      {
        q: "Waarom droogt nieuw stucwerk in een oud Gemerts huis zo traag?",
        a: "Omdat de muur erachter vaak zelf vocht vasthoudt. Oude baksteen met kalkmortel neemt water op en geeft het traag af, en het nieuwe stucwerk droogt pas echt als de muur meedoet. Een droger met een ventilator die de luchtlaag langs de muur ververst, maakt dan het verschil.",
      },
      {
        q: "Is een kruipruimte in De Rips of Elsendorp met een droger te drogen?",
        a: "Na een lekkage of een overstroomde afvoer wel; dan haalt een adsorptiedroger het achtergebleven vocht eruit. Staat het grondwater zelf hoog, dan komt het vocht steeds terug en is een droger geen blijvende oplossing. De technicus meet bij de start en zegt u wat er speelt.",
      },
      {
        q: "Kan de levering samenvallen met de dag dat de dekvloer gestort wordt?",
        a: "Liever een paar dagen later. Een verse dekvloer moet eerst rustig uitharden, zonder tocht of geforceerde droging. Spreek met de vloerlegger af wanneer er gedroogd mag worden, en plan op die dag de levering met ons. Zo staat het toestel er precies wanneer het nut heeft.",
      },
      {
        q: "Leveren jullie in alle kernen van Gemert-Bakel?",
        a: "Ja, van Gemert en Bakel tot Handel, De Mortel, Milheeze, De Rips en Elsendorp. Het zijn dorpen met elk een eigen ligging, dus geef het volledige adres door, dan rekenen we de rit naar uw kern mee bij het plannen van de leverdag.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "land-van-cuijk",
    title: "Bouwdroger huren Land van Cuijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Land van Cuijk? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Land van Cuijk",
    kicker: "Noord-Brabant · van de Maas tot de Peel",
    rit: { afstand: "circa 150 km", tijd: "ruim anderhalf uur" },
    intro: [
      "Land van Cuijk is **in 2022 ontstaan** uit vijf gemeenten: Boxmeer, Cuijk, Grave, Mill en Sint Hubert, en Sint Anthonis. Het is een uitgestrekte gemeente in de noordoosthoek van Brabant, met **de Maas als oostgrens** en veel dorpen in het achterland.",
      "Langs de rivier liggen de oudere kernen, zoals **het vestingstadje Grave** en de stad Cuijk. Verder van de Maas worden de dorpen kleiner en landelijker, met **boerderijen, bossen en nieuwbouwwijken** rond Boxmeer, Mill en Sint Anthonis. Vanuit ons magazijn bij Antwerpen rijden we er ruim anderhalf uur over.",
    ],
    bouw: {
      kop: "Maasklei aan de rivier, zandgrond in het achterland",
      alineas: [
        "**Dicht bij de Maas** ligt rivierklei. Die houdt water vast, en een woning in een oude kern of aan de dijk heeft daardoor vaak **een vochtige kelder of kruipruimte**. Komt daar bij een verbouwing nieuw nat werk bij, dan moet u zowel het bouwvocht als de vochtige ondergrond in de gaten houden.",
        "**Verder van de rivier** ligt zandgrond, waar regenwater sneller wegzakt. Daar gaat het meestal om **een nieuwe woning of een verbouwde boerderij**: een dekvloer met vloerverwarming, stucwerk en gipsplaat die droog moeten zijn voor de afwerking. Het volume en de planning bepalen welk toestel er komt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een vrijstaande woning of verbouwde boerderij** in het achterland: 110 liter per dag voor een groot volume met verse dekvloer." },
      { key: "revolution", waarom: "**Voor een kelder in een oude kern aan de Maas**, waar het op klei kil en vochtig blijft: de adsorptiedroger werkt ook bij lage temperatuur." },
      { key: "ttv4500", waarom: "Ververst de lucht langs **dikke muren en in lange ruimtes**, zodat de droger vocht blijft opnemen in plaats van verzadigde lucht rond te pompen." },
      { key: "teddh20", waarom: "Voor een onverwarmde ruimte in de winter, zoals een uitbouw in aanbouw: de kachel van 20 kW op krachtstroom verwarmt tot de droger weer goed werkt." },
    ],
    levering: {
      kop: "Leveren in Land van Cuijk: op een afgesproken dag",
      alinea:
        "Dit is voor ons een lange rit van ruim anderhalf uur, via Eindhoven of 's-Hertogenbosch. Daarom spreken we **de leverdag samen af** en combineren we hem waar het kan met andere adressen in de buurt. Op die dag plaatst de technicus de toestellen, legt de afvoer en **meet het vocht in vloer en muur**.",
    },
    afhalen: {
      kop: "Afhalen bij Antwerpen: ruim drie uur heen en terug",
      alinea:
        "Vanuit Cuijk of Boxmeer rijdt u **ruim anderhalf uur** naar ons afhaalpunt in Aartselaar, en even lang terug. Voor één toestel is dat geen verstandige rit. Laat leveren, dan haalt de technicus de toestellen achteraf ook weer op.",
    },
    buren: ["maashorst", "venray", "gennep"],
    faq: [
      {
        q: "Leveren jullie in de hele gemeente, van Grave tot Sint Anthonis?",
        a: "Ja, alle kernen van Land van Cuijk vallen in onze levering: Cuijk, Boxmeer, Grave, Mill, Sint Anthonis en de dorpen daartussen. Omdat de gemeente groot is, helpt het als u bij de boeking het volledige adres doorgeeft. Zo kunnen we de rit goed inplannen.",
      },
      {
        q: "Mijn kelder in Grave blijft vochtig. Kan een bouwdroger dat verhelpen?",
        a: "Een droger haalt vocht uit de lucht en uit het oppervlak, bijvoorbeeld na een lekkage of een verbouwing. Komt het water door de muur of van onderuit omdat de kelder op natte klei ligt, dan keert het terug zodra het toestel weg is. De technicus meet dat en zegt eerlijk wat een droger hier kan.",
      },
      {
        q: "Waarom leveren jullie hier op afspraak en niet op korte termijn?",
        a: "Omdat ons magazijn bij Antwerpen staat en de rit naar het Land van Cuijk ruim anderhalf uur duurt. Door de leverdag samen af te spreken, kunnen we die rit combineren met andere leveringen, en weet u vooraf op welke dag de technicus komt.",
      },
      {
        q: "Hoe droog ik een verbouwde boerderij met vloerverwarming?",
        a: "Laat de dekvloer eerst rustig uitharden en volg het opstookprotocol van de installateur. Daarna zet een grote droger met een ventilator het vocht in beweging, en draait de vloerverwarming mee. Zo droogt de vloer gelijkmatiger en sneller dan met alleen de verwarming aan.",
      },
      {
        q: "Wat kost het om in Land van Cuijk een bouwdroger te huren?",
        a: "Een los toestel heeft een dagprijs, een droogpakket een vaste prijs die we vooraf berekenen uit het volume en het nat werk. Levering, plaatsing, de metingen en het ophalen zitten in dat pakket. De offerte maakt vooraf alles duidelijk, zodat u weet waar u aan toe bent.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "eindhoven",
    title: "Bouwdroger huren Eindhoven, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Eindhoven? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Eindhoven",
    kicker: "Noord-Brabant · de lichtstad van Brainport",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Eindhoven groeide in de twintigste eeuw uit van een klein stadje tot de vijfde stad van Nederland, grotendeels dankzij **Philips**, dat hier in 1891 met gloeilampen begon. In 1920 kwamen Woensel, Stratum, Gestel, Strijp en Tongelre bij de stad; die namen leven voort als stadsdelen.",
      "Vandaag is Eindhoven het hart van **Brainport**, de technologieregio rond de stad. Oude fabriekscomplexen zoals Strijp-S zijn omgebouwd tot woningen, ateliers en kantoren, en aan de randen van de stad komen nog steeds nieuwe wijken en bedrijfspanden bij.",
    ],
    bouw: {
      kop: "Betonnen fabriekshallen, Philipswoningen en nieuwbouw",
      alineas: [
        "Een loft in een voormalige fabriekshal heeft dikke betonnen vloeren en hoge plafonds. Komt daar een nieuwe **dekvloer of gietvloer** op, dan zit er veel water in een grote luchtmassa, en een kleine droger in een hoek maakt dan weinig verschil. Het gaat hier om **luchtvolume en luchtbeweging**: de droger haalt het vocht uit de lucht, een ventilator houdt die lucht langs de vloer in beweging.",
        "In de arbeiderswoningen uit de Philipstijd en de naoorlogse rijtjeshuizen in Woensel en Tongelre gaat het vaker om een verbouwing: een nieuwe badkamer, vers stucwerk, een uitbouw met een **anhydrietvloer**. De zandgrond voert regenwater snel af, maar in de lage delen langs de **Dommel** staat het grondwater hoger. Daar blijft een kruipruimte lang vochtig.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een loft of bedrijfsruimte op Strijp** met een grote nieuwe dekvloer: 110 liter per dag houdt een hoog volume droog genoeg om op schema te blijven." },
      { key: "radiaal2250", waarom: "Blaast gericht over **een gietvloer in een open fabriekshal**, waar de lucht anders boven de vloer blijft hangen en het water niet weg kan." },
      { key: "ttk350", waarom: "Voor een **rijtjeshuis in Woensel of Stratum** met een nieuwe dekvloer op de benedenverdieping: 70 liter per dag, voor ruimtes tot ongeveer 400 m³." },
      { key: "ttk170", waarom: "Voor een **appartement in het centrum** of één verbouwde kamer: 50 liter per dag op een standaard stopcontact, en compact genoeg voor een smalle trap." },
    ],
    levering: {
      kop: "Leveren in Eindhoven: een leverdag op afspraak",
      alinea:
        "Eindhoven ligt aan de **A67**, het Nederlandse vervolg van de E34 vanuit Antwerpen, op ruim een uur rijden van ons magazijn. Levering gebeurt op afspraak: u kiest bij de boeking een **leverdatum**, en waar het kan combineren we de rit met andere adressen in de regio. De technicus plaatst de toestellen per ruimte, legt de afvoerslang en meet de vochtwaarden van vloer en muur, zodat u later een vergelijkingspunt hebt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim twee uur heen en terug",
      alinea:
        "Ons afhaalpunt ligt net onder Antwerpen, vanuit Eindhoven **ruim een uur** rijden per richting. Voor één klein toestel kan dat passen als u toch naar België gaat. Voor een volledige set laat u **beter leveren**: de technicus bepaalt dan ter plaatse hoeveel toestellen er nodig zijn.",
    },
    buren: ["veldhoven", "best", "son-en-breugel", "nuenen", "geldrop-mierlo"],
    faq: [
      {
        q: "Hoe droogt u een dekvloer in een loft met een hoog plafond?",
        a: "Met een droger die op het volume is afgestemd en een ventilator die de lucht langs de vloer stuurt. In een hoge ruimte stijgt warme, vochtige lucht naar boven, terwijl het water juist onderin zit. De technicus kiest de opstelling ter plaatse en meet de vloer opnieuw bij het ophalen.",
      },
      {
        q: "Komen jullie vanuit België tot in Eindhoven?",
        a: "Ja. Eindhoven ligt aan dezelfde snelweg als ons magazijn in Aartselaar: de E34, die in Nederland A67 heet. Omdat het een langere rit is, gebeurt levering op afspraak, en waar mogelijk combineren we die met andere adressen in de buurt.",
      },
      {
        q: "Wanneer mag de vloerverwarming aan onder een nieuwe anhydrietvloer?",
        a: "Dat bepaalt de leverancier van de vloer: hij schrijft een opstookprotocol voor. Een bouwdroger versnelt het drogen ervoor en erna, maar vervangt dat protocol niet. Vraag de vloerlegger welke restvochtwaarde hij wil zien, dan weet u wanneer de droger zijn werk gedaan heeft.",
      },
      {
        q: "Kunnen jullie ook een bedrijfsruimte op een bedrijventerrein drogen?",
        a: "Ja, voor een hal of kantoorruimte stellen we een combinatie samen van zware drogers en ventilatoren. Geef bij de aanvraag de oppervlakte, de hoogte en de vloeropbouw door, dan maken we vooraf een offerte waarin het aantal toestellen en de huurduur duidelijk staan.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "veldhoven",
    title: "Bouwdroger huren Veldhoven, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Veldhoven? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Veldhoven",
    kicker: "Noord-Brabant · gegroeid naast Eindhoven",
    rit: { afstand: "circa 95 km", tijd: "ongeveer een uur" },
    intro: [
      "Veldhoven ligt tegen de westkant van Eindhoven en is ontstaan uit vier dorpen: **Veldhoven, Zeelst, Meerveldhoven en Oerle**. Vanaf de jaren zestig groeiden die naar elkaar toe tot één aaneengesloten gemeente.",
      "De bekendste werkgever is **ASML**, dat hier zijn hoofdkantoor heeft. Die groei ziet u in de bebouwing: grote nieuwbouwwijken, bedrijfspanden langs de A67 en de A2, en tussen de kernen nog **akkers en bossen op zandgrond**.",
    ],
    bouw: {
      kop: "Veel nieuwbouw, weinig kelders",
      alineas: [
        "Een groot deel van Veldhoven is sinds de jaren zestig gebouwd, met kalkzandsteen, betonnen vloeren en tegenwoordig vaak een **anhydriet- of cementdekvloer** over vloerverwarming. Kelders zijn zeldzaam: het vocht zit hier in de bouwmaterialen zelf. Wie een nieuwe woning oplevert of een uitbouw plaatst, wacht op een **droge vloer** voordat het parket of de pvc erop kan.",
        "In de oude dorpskernen van Oerle en Zeelst staan nog boerderijen en oudere woningen met een **kruipruimte**. Op de hoge zandgrond zakt regenwater snel weg, maar een kruipruimte zonder goede ventilatie houdt vocht vast. De technicus bekijkt daar eerst of het vocht van onderen komt, voordat hij een droger neerzet.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning met verse dekvloer** over vloerverwarming: 70 liter per dag, genoeg voor de hele benedenverdieping tot ongeveer 400 m³." },
      { key: "radiaal2250", waarom: "Legt een luchtstroom over **een anhydrietvloer**, zodat het oppervlak gelijkmatig droogt en de droger rendement blijft halen." },
      { key: "ttk650", waarom: "Voor een **bedrijfspand of showroom** langs de snelweg met een grote nieuwe vloer: 110 liter per dag voor een groot volume." },
      { key: "revolution", waarom: "**Voor de kruipruimte onder een oudere woning in Oerle of Zeelst**: droge lucht via slangen door het luik, ook als het daar koud is." },
    ],
    levering: {
      kop: "Leveren in Veldhoven: vlak bij de A67",
      alinea:
        "Veldhoven heeft **eigen afritten aan de A67** en ligt ongeveer een uur rijden van Aartselaar. Levering is op afspraak: u kiest een **leverdatum** en wij bevestigen die. De technicus plaatst en sluit aan, en noteert de beginwaarden van de dekvloer. Woont u in een nieuwe wijk waar nog gebouwd wordt, laat dan weten waar hij kan parkeren.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ongeveer een uur rijden",
      alinea:
        "Vanuit Veldhoven rijdt u **ongeveer een uur** naar ons afhaalpunt, over de A67 en de E34. Voor één toestel is dat te doen. Voor een nieuwbouwwoning met meerdere ruimtes is **leveren met plaatsing** praktischer: de technicus brengt de juiste combinatie mee en haalt alles weer op.",
    },
    buren: ["eindhoven", "waalre", "oirschot", "eersel"],
    faq: [
      {
        q: "Mijn nieuwbouwhuis heeft vloerverwarming. Kan de droger daar staan?",
        a: "Ja. De droger staat op de vloer en de afvoerslang loopt naar een putje of gootsteen. De vloerverwarming stookt u op volgens het protocol van de vloerleverancier; de droger haalt intussen het vrijgekomen vocht uit de lucht, zodat het niet in de muren trekt.",
      },
      {
        q: "Hoe weet ik wanneer de vloer droog genoeg is voor parket?",
        a: "De parketteur bepaalt de grenswaarde voor zijn vloer. Wij meten bij plaatsing en bij het ophalen, zodat u een vergelijking hebt. Voor een definitieve meting volgens de norm van de vloerlegger blijft zijn eigen controle doorslaggevend.",
      },
      {
        q: "Leveren jullie ook in Oerle, Zeelst en Meerveldhoven?",
        a: "Ja, in alle kernen van Veldhoven. Geef het volledige adres en eventueel een bouwnummer door als de woning nog geen huisnummer heeft, want in een nieuwe wijk staat een adres niet altijd al in de navigatie.",
      },
      {
        q: "Is een droger zinvol als de woning al opgeleverd is?",
        a: "Vaak wel. Een opgeleverde nieuwbouwwoning bevat nog veel bouwvocht in vloer, stucwerk en kalkzandsteen. Dat komt het eerste jaar vrij en geeft condens op ramen. Een droger een paar weken laten draaien voorkomt schimmel achter kasten en vochtplekken in pas geschilderde muren.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "best",
    title: "Bouwdroger huren Best, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Best? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Best",
    kicker: "Noord-Brabant · Batadorp aan de A2",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Best ligt ten noordwesten van Eindhoven, tussen de **A2** en het **Wilhelminakanaal**. In de jaren dertig vestigde de schoenfabrikant Bata zich hier, met een eigen fabrieksdorp voor het personeel.",
      "Ook **Philips** heeft in Best een grote vestiging. Rond het oude dorp zijn sinds de jaren zeventig flinke nieuwbouwwijken verrezen, en langs de snelweg en het kanaal liggen **bedrijventerreinen** met hallen en kantoren.",
    ],
    bouw: {
      kop: "Batawoningen, nieuwe wijken en hallen langs het kanaal",
      alineas: [
        "De woningen in het **Batadorp** zijn gebouwd in een strakke, moderne stijl met platte daken. Wie zo'n huis renoveert, krijgt te maken met nieuw stucwerk en vaak een nieuwe dekvloer. Na een lekkage kan een plat dak bovendien **nat isolatiemateriaal** achterlaten, dat pas droogt als de lucht eronder droog gehouden wordt.",
        "In de nieuwbouwwijken gaat het om de bekende Nederlandse opbouw: kalkzandsteen, betonnen vloeren en een **dekvloer met vloerverwarming**. Op de bedrijventerreinen bij het kanaal is het een betonvloer in een hal, die droog moet zijn voordat er een coating op mag. Een vloer die in de herfst gestort is, droogt **vanzelf traag**, ook op zandgrond die water goed afvoert.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "Voor een **woning in een van de nieuwbouwwijken**: 70 liter per dag voor een verse dekvloer en stucwerk op de benedenverdieping." },
      { key: "ttk650", waarom: "**Voor een hal op een bedrijventerrein aan het kanaal**: 110 liter per dag, voor een betonvloer die droog moet zijn voor de coating." },
      { key: "teddh30", waarom: "Voor een **hal die in de winter niet verwarmd wordt**: de kachel brengt de ruimte op temperatuur zodat de drogers rendement halen. Vraagt krachtstroom (400 V)." },
      { key: "ttk170", waarom: "**Voor één kamer in een Batawoning** na een lekkage onder het platte dak: compact, 50 liter per dag op een standaard stopcontact." },
    ],
    levering: {
      kop: "Leveren in Best: via de A2 tot aan de deur",
      alinea:
        "Best ligt **direct aan de A2**, met een eigen afrit, op ruim een uur van ons magazijn in Aartselaar. U kiest een **leverdatum**, en waar het kan combineren we de rit met andere adressen in de regio Eindhoven. Bij een bedrijfshal is het handig als u vooraf laat weten waar de krachtstroom zit en of er een roldeur is.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: reken op ruim twee uur rijden",
      alinea:
        "Een toestel ophalen in Aartselaar kost vanuit Best **ruim een uur per richting**. Voor een kleine droger kan dat, als u toch die kant op moet. Voor een hal of een hele woning laat u **ons leveren**, dan klopt de opstelling meteen.",
    },
    buren: ["eindhoven", "son-en-breugel", "oirschot", "meierijstad"],
    faq: [
      {
        q: "Ons platte dak heeft gelekt. Kan een droger het isolatiemateriaal drogen?",
        a: "Gedeeltelijk. Een droger haalt vocht uit de ruimte eronder en uit het plafond, maar doorweekte isolatie boven een dampscherm droogt daar nauwelijks mee. Laat eerst de dakdekker kijken; de technicus meet daarna wat er binnen nog nat is en stemt de opstelling daarop af.",
      },
      {
        q: "Wanneer kan er een coating op de betonvloer van onze hal?",
        a: "Dat hangt af van het type coating en de voorschriften van de leverancier, die een maximaal restvocht opgeeft. Een betonvloer in een onverwarmde hal droogt traag. Met drogers, een ventilator en in de winter een kachel gaat het merkbaar sneller.",
      },
      {
        q: "Is er krachtstroom nodig voor jullie toestellen?",
        a: "Voor de drogers en ventilatoren niet: die werken op een standaard stopcontact. Alleen de elektrische bouwkachel vraagt 400 V. Gaat het om een hal in de winter, geef dan door of er een krachtstroomaansluiting is, dan houden we daar rekening mee.",
      },
      {
        q: "Hoe lang blijven de toestellen in een nieuwbouwwoning staan?",
        a: "Voor een verse dekvloer rekent u meestal op enkele weken, afhankelijk van de dikte, het type vloer en het seizoen. U kunt de huur verlengen als de vloer nog niet ver genoeg is. De technicus meet bij het ophalen, zodat u weet waar u staat.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "son-en-breugel",
    title: "Bouwdroger huren Son en Breugel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Son en Breugel? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Son en Breugel",
    kicker: "Noord-Brabant · tussen Dommel en Wilhelminakanaal",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Son en Breugel bestaat uit **twee dorpen aan weerszijden van de Dommel**, net ten noorden van Eindhoven. Het Wilhelminakanaal loopt door de gemeente. De brug bij Son is bekend uit **september 1944**: Amerikaanse parachutisten wilden haar tijdens Market Garden innemen, maar de Duitsers bliezen haar op.",
      "Vandaag is het een groene woongemeente met villawijken, rijwoningen uit de jaren zeventig en tachtig en recente nieuwbouw. Aan de zuidkant ligt **bedrijventerrein Ekkersrijt**, met winkels, showrooms en bedrijfshallen.",
    ],
    bouw: {
      kop: "Het Dommeldal, nieuwbouw en hallen op Ekkersrijt",
      alineas: [
        "Langs de Dommel ligt het grondwater dichter onder het maaiveld dan op de hogere zandruggen. Woningen in die lage delen hebben vaker een **vochtige kruipruimte**, en na een natte winter ruikt u dat in huis. Een droger helpt daar alleen als de kruipruimte zelf goed geventileerd wordt; dat bekijkt de technicus voordat hij iets neerzet.",
        "In de nieuwbouw en op Ekkersrijt gaat het om bouwvocht: een **cement- of anhydrietdekvloer**, stucwerk, of de betonvloer van een hal of showroom die op tijd droog moet zijn voor de inrichting. Zo'n vloer droogt vanzelf in maanden; met een droger en luchtbeweging wordt dat **weken**.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kruipruimte in het Dommeldal**: de adsorptiedroger blaast droge lucht via slangen onder de vloer, ook als het daar koud is." },
      { key: "ttk650", waarom: "Voor **een showroom of hal op Ekkersrijt** met een nieuwe betonvloer: 110 liter per dag voor een groot volume." },
      { key: "ttk350", waarom: "**Voor een villa of rijwoning met verse dekvloer**: 70 liter per dag en bereik tot ongeveer 400 m³ voor de benedenverdieping." },
      { key: "ttv4500", waarom: "Zet de lucht in een **ruime showroom of hal** in beweging, zodat de droge lucht ook de verste hoek van de vloer bereikt." },
    ],
    levering: {
      kop: "Leveren in Son en Breugel: op een afgesproken dag",
      alinea:
        "We rijden via de A67 en de ring van Eindhoven naar Son en Breugel, ruim een uur vanaf Aartselaar. U kiest een **leverdatum** die u past, zodat u thuis bent of de bouwplaats bereikbaar is. De technicus plaatst de toestellen, kijkt bij een kruipruimte eerst naar **de ventilatieopeningen** en meet de beginwaarden.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: een lange rit voor één toestel",
      alinea:
        "Vanuit Son en Breugel bent u **ruim een uur** onderweg naar ons afhaalpunt bij Antwerpen. Wie toch in België moet zijn, kan een toestel meenemen. Voor een kruipruimte of een hal is **leveren** de betere keuze, omdat de opstelling daar het verschil maakt.",
    },
    buren: ["eindhoven", "best", "nuenen", "meierijstad"],
    faq: [
      {
        q: "Onze kruipruimte bij de Dommel blijft nat. Helpt een bouwdroger?",
        a: "Komt het vocht uit de lucht en de bodem van de kruipruimte, dan wel: een adsorptiedroger met slangen werkt ook bij lage temperaturen. Staat er water in de kruipruimte, dan moet dat eerst weg. De technicus kijkt bij de plaatsing wat er speelt.",
      },
      {
        q: "Kunnen jullie een showroom op Ekkersrijt drogen voor de inrichting?",
        a: "Ja. Voor een grote betonvloer combineren we zware drogers met ventilatoren. Geef door wanneer de vloer gestort is en wanneer de inrichting begint, dan stemmen we het aantal toestellen en de huurduur af en staat dat vooraf in de offerte.",
      },
      {
        q: "Werken jullie ook in Breugel, aan de oostkant van de Dommel?",
        a: "Ja, heel Son en Breugel valt in ons leveringsgebied. Geef het volledige adres door; waar het kan, combineren we de rit met andere adressen in de regio Eindhoven.",
      },
      {
        q: "Hoeveel stroom verbruikt een bouwdroger per dag?",
        a: "Dat hangt af van het toestel. De droger van 70 liter neemt ongeveer 1,1 kW op, de grootste 1,4 kW; draait zo'n toestel een volle dag zonder pauze, dan is dat 26 tot 34 kWh. Een droger op het juiste formaat is sneller klaar en verbruikt in totaal dus minder.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nuenen",
    title: "Bouwdroger huren Nuenen, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Nuenen? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Nuenen",
    kicker: "Noord-Brabant · het dorp van Van Gogh",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Nuenen ligt ten oosten van Eindhoven en is wereldwijd bekend omdat **Vincent van Gogh** hier van 1883 tot 1885 woonde, in de pastorie van zijn ouders. In die periode schilderde hij onder meer **De Aardappeleters**. De gemeente bestaat uit Nuenen, Gerwen en Nederwetten.",
      "Rond het oude centrum met zijn brede **Park** liggen ruime villawijken en, aan de randen, nieuwbouw. Gerwen en Nederwetten zijn landelijker gebleven, met boerderijen en woningen tussen akkers en beekdalen.",
    ],
    bouw: {
      kop: "Oude dorpspanden, villa's en verbouwde boerderijen",
      alineas: [
        "In het oude centrum staan panden met **dikke bakstenen muren**, soms met een kelder of een kruipruimte zonder isolatie. Na een renovatie met kalkpleister of nieuw stucwerk droogt zo'n muur traag, want het vocht moet door een dikke wand naar buiten. Een **ventilator langs de muur** voert de vochtige luchtlaag af, zodat de droger blijft werken.",
        "In Gerwen en Nederwetten worden oude **boerderijen** verbouwd tot woning, met een nieuwe dekvloer op de plek van de oude stal. Die ruimtes zijn groot, hoog en in de winter koud. Een droger alleen haalt daar weinig uit; pas met **verwarming en luchtbeweging** komt het drogen op gang.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een villa of een pand in het centrum**, per verdieping: 70 liter per dag voor nieuw stucwerk en een verse dekvloer." },
      { key: "ttv4500", waarom: "Tegen **een dikke bakstenen muur in een oud dorpspand**: blaast de verzadigde lucht weg zodat het vocht uit de wand kan blijven komen." },
      { key: "teddh30", waarom: "**Voor een verbouwde boerderij in Gerwen of Nederwetten** die in de winter niet warm te krijgen is: brengt de ruimte op werkingstemperatuur. Vraagt 400 V." },
      { key: "ttk650", waarom: "Voor **de grote, hoge ruimte van een voormalige stal** met een nieuwe dekvloer: 110 liter per dag voor dat volume." },
    ],
    levering: {
      kop: "Leveren in Nuenen: leverdag in overleg",
      alinea:
        "Nuenen ligt ruim een uur rijden van Aartselaar, via de A67 en langs Eindhoven. U kiest een **leverdatum**; de technicus bekijkt dan ter plaatse de ruimte, plaatst per droogzone en meet de beginwaarden van **muur en vloer**. Bij een verbouwde boerderij is het handig als u laat weten of er krachtstroom is.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: zelden de moeite",
      alinea:
        "Een toestel zelf halen betekent vanuit Nuenen **ruim twee uur heen en terug**. Voor één kleine droger kan het, maar bij een verbouwing met meerdere ruimtes **laat u beter leveren**: de technicus brengt meteen de combinatie mee die de ruimte nodig heeft.",
    },
    buren: ["eindhoven", "son-en-breugel", "geldrop-mierlo", "helmond"],
    faq: [
      {
        q: "Hoe droogt u een verbouwde boerderij met een koude stal?",
        a: "In een koude ruimte verliest een condensdroger veel rendement. Daarom combineren we drogers met een elektrische kachel die de ruimte op temperatuur brengt, en een ventilator voor luchtbeweging. Bij een hoge stal kijkt de technicus waar de toestellen het meeste effect hebben.",
      },
      {
        q: "Mijn oude dorpswoning heeft kalkpleister. Mag die snel drogen?",
        a: "Nee. Kalkpleister moet uitharden en mag niet te snel uitdrogen. Met een droger op een rustige stand en geen ventilator direct op de verse pleister gaat het goed. Vraag de stukadoor hoe snel de muur mag drogen; daar stemmen we de opstelling op af.",
      },
      {
        q: "Leveren jullie ook in Gerwen en Nederwetten?",
        a: "Ja, in de hele gemeente Nuenen. De dorpen buiten de kern liggen landelijk; vermeld daarom bij de boeking hoe de technicus bij de bouwplek komt, vooral bij een lange oprit of een erf met een smalle doorgang.",
      },
      {
        q: "Wat kost het huren van een bouwdroger in Nuenen?",
        a: "De dagprijzen per toestel staan op onze site. Levering in Nederland gebeurt op afspraak, en u krijgt vooraf een offerte waarin huur, levering en ophalen duidelijk staan. Vragen? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "geldrop-mierlo",
    title: "Bouwdroger huren Geldrop-Mierlo, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Geldrop-Mierlo? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Geldrop-Mierlo",
    kicker: "Noord-Brabant · textielverleden aan de Kleine Dommel",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Geldrop-Mierlo ontstond in 2004 uit de samenvoeging van **Geldrop en Mierlo**, tussen Eindhoven en Helmond. Geldrop was lang een **textielplaats** met weverijen langs de Kleine Dommel, en heeft met het Kasteel van Geldrop een historisch hart.",
      "Mierlo is een groen dorp met ruime woonwijken. Tussen beide kernen en aan de randen liggen **bossen en heide**, en de A67 loopt langs de zuidkant van Geldrop.",
    ],
    bouw: {
      kop: "Fabriekspanden, rijwoningen en woningen bij de beek",
      alineas: [
        "Een deel van de **oude textielfabrieken** in Geldrop is omgebouwd tot woningen of bedrijfsruimte. Zulke panden hebben dikke muren en grote vloeroppervlakken, en na een verbouwing zit er veel water in de nieuwe vloeren en het pleisterwerk. Langs de **Kleine Dommel** staat het grondwater hoger, waardoor een kruipruimte of kelder daar lang vochtig kan blijven.",
        "In Mierlo en de wijken van Geldrop gaat het meestal om rijwoningen en twee-onder-een-kappers uit de tweede helft van de vorige eeuw. Een nieuwe badkamer, een uitbouw of een **nieuwe dekvloer** brengt daar bouwvocht binnen dat weg moet voordat de vloerlegger of de schilder verder kan.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een verbouwd fabriekspand in Geldrop** met grote nieuwe vloeren: 110 liter per dag voor een ruimte met veel volume." },
      { key: "radiaal2250", waarom: "Blaast over **een grote nieuwe dekvloer in een omgebouwde fabriekshal**, ook onder de randen en in de hoeken." },
      { key: "ttk170", waarom: "Voor **een nieuwe badkamer of één kamer** in een rijwoning in Mierlo: 50 liter per dag op een standaard stopcontact." },
      { key: "revolution", waarom: "**Voor een kruipruimte of kelder bij de Kleine Dommel**: droge lucht via slangen, ook bij lage temperaturen onder de vloer." },
    ],
    levering: {
      kop: "Leveren in Geldrop-Mierlo: direct aan de A67",
      alinea:
        "Geldrop heeft een **eigen afrit aan de A67**, en Mierlo ligt er vlak achter; vanaf Aartselaar is het ruim een uur rijden. U kiest een leverdatum, en waar het kan combineren we de rit met andere adressen rond Eindhoven en Helmond. De technicus zet de toestellen op, legt de afvoer en noteert **de vochtwaarden** bij de start.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: over de A67 en de E34",
      alinea:
        "Ons afhaalpunt ligt op **ruim een uur** van Geldrop, langs dezelfde snelweg. Voor een kleine droger is dat haalbaar. Bij een verbouwd fabriekspand of een kruipruimte loont **leveren** meer, omdat de juiste opstelling daar het meeste verschil maakt.",
    },
    buren: ["eindhoven", "nuenen", "helmond", "heeze-leende"],
    faq: [
      {
        q: "We verbouwen een oud fabriekspand. Hoeveel drogers zijn nodig?",
        a: "Dat hangt af van het volume, de dikte van de nieuwe vloeren en of er nog stucwerk wordt gezet. Geef de oppervlakte en de hoogte door bij uw aanvraag; we stellen een combinatie van drogers en ventilatoren voor, en de technicus stuurt ter plaatse bij.",
      },
      {
        q: "Komen jullie zowel in Geldrop als in Mierlo?",
        a: "Ja, heel Geldrop-Mierlo valt in ons leveringsgebied. De twee kernen liggen dicht bij elkaar en bij de A67, dus voor beide geldt dezelfde rit en kiest u op dezelfde manier een leverdatum.",
      },
      {
        q: "Hoe snel droogt een nieuwe badkamer met een droger?",
        a: "Na het tegelwerk en stucwerk is een badkamer met een compacte droger meestal binnen enkele dagen tot een week droog genoeg om af te werken. Ramen en deur blijven dan dicht, zodat de droger alleen de lucht van die ruimte hoeft te verwerken.",
      },
      {
        q: "Kan de droger blijven draaien als we er niet zijn?",
        a: "Ja, de toestellen zijn gemaakt om dag en nacht te draaien. De afvoerslang loopt naar een putje of gootsteen, dus er hoeft geen bak geleegd te worden. Zorg wel dat ramen en deuren dicht blijven, anders droogt de droger de buitenlucht.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "waalre",
    title: "Bouwdroger huren Waalre, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Waalre? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Waalre",
    kicker: "Noord-Brabant · villa's tussen bos en Dommel",
    rit: { afstand: "circa 100 km", tijd: "ruim een uur" },
    intro: [
      "Waalre ligt ten zuiden van Eindhoven en bestaat uit twee kernen: **Aalst**, dat tegen Eindhoven aan gegroeid is, en **Waalre-dorp**. De gemeente staat bekend om haar bossen en villawijken, en de Dommel stroomt langs de oostkant.",
      "Veel woningen zijn **ruim en vrijstaand**, vaak gebouwd in de tweede helft van de twintigste eeuw en sindsdien meermaals verbouwd. Tussen de wijken liggen natuurgebieden in het beekdal en op de zandgrond.",
    ],
    bouw: {
      kop: "Vrijstaande villa's in het groen en het Dommeldal",
      alineas: [
        "Een villa onder hoge bomen krijgt weinig zon op de gevel, en na een verbouwing droogt zo'n huis trager dan u zou verwachten. Bij een grote renovatie met **nieuwe vloeren, een aanbouw en stucwerk** in meerdere ruimtes tegelijk komt er veel water in een groot woonvolume. Een opstelling **per verdieping** werkt dan beter dan één zware droger in de hal.",
        "In het Dommeldal staat het grondwater hoger. Woningen in die lagere delen hebben vaker een **vochtige kelder of kruipruimte**, vooral na een natte winter. De technicus meet eerst of het vocht van buiten binnenkomt, want dan helpt een droger maar tijdelijk.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Per verdieping van een vrijstaande villa**: 70 liter per dag en bereik tot ongeveer 400 m³, voor dekvloer en stucwerk." },
      { key: "ttk170", waarom: "Voor **een nieuwe aanbouw of één verbouwde ruimte**: compact, 50 liter per dag en stil genoeg naast een bewoond deel van het huis." },
      { key: "revolution", waarom: "**Voor een kelder in het Dommeldal** die koel blijft: de adsorptiedroger blijft werken waar een condensdroger veel rendement verliest." },
      { key: "radiaal2250", waarom: "Voor **een grote nieuwe vloer in een woonkamer met open keuken**: houdt de lucht over de vloer in beweging, tot onder het keukeneiland." },
    ],
    levering: {
      kop: "Leveren in Waalre: aan de zuidkant van Eindhoven",
      alinea:
        "We rijden via de A67 en de N69 naar Waalre, ruim een uur vanaf Aartselaar. Levering gebeurt **op afspraak**, op de leverdatum die u kiest. De technicus plaatst de toestellen per verdieping of ruimte, legt de afvoer naar een putje of gootsteen en meet de **beginwaarden**. Ligt het huis aan een lange oprit tussen de bomen, zeg dan waar hij kan staan.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: de grens over",
      alinea:
        "Van Waalre naar ons afhaalpunt bij Antwerpen is het **ruim een uur** rijden. Voor één kleine droger kan dat, als u toch in België moet zijn. Voor een villa met meerdere verdiepingen is **leveren met plaatsing** eenvoudiger.",
    },
    buren: ["eindhoven", "veldhoven", "valkenswaard", "heeze-leende"],
    faq: [
      {
        q: "We verbouwen een hele villa. Is één grote droger genoeg?",
        a: "Meestal niet. Vocht verspreidt zich slecht tussen verdiepingen en door gesloten deuren, dus één toestel in de hal haalt de verste kamer nauwelijks. Een droger per verdieping of per droogzone werkt beter. De technicus bekijkt de indeling en stelt de combinatie ter plaatse bij.",
      },
      {
        q: "Maakt een bouwdroger veel lawaai als we in het huis wonen?",
        a: "Een droger maakt een hoorbaar, constant geluid, vergelijkbaar met een ventilator. In een bewoond huis plaatsen we de toestellen bij voorkeur in de ruimtes die verbouwd worden, met de deur dicht. Een kleinere droger in een slaapkamer is goed te doen.",
      },
      {
        q: "Leveren jullie ook in Aalst?",
        a: "Ja, Aalst hoort bij de gemeente Waalre en valt in ons leveringsgebied, net als Waalre-dorp. Vermeld bij de boeking het volledige adres en waar de technicus kan parkeren, dan verloopt de levering vlot.",
      },
      {
        q: "Is drogen in de zomer sneller dan in de winter?",
        a: "Niet altijd. In de zomer is de lucht warmer, wat helpt, maar ook vochtiger. In de winter is binnenlucht droger maar kouder, en een condensdroger werkt dan minder goed zonder verwarming. Een gesloten ruimte met de juiste droger droogt in beide seizoenen goed.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "oirschot",
    title: "Bouwdroger huren Oirschot, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Oirschot? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Oirschot",
    kicker: "Noord-Brabant · monumentaal dorp in de Kempen",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Oirschot heeft een **historische dorpskern** met de Sint-Petrusbasiliek en een Markt vol oude panden. Het dorp is ook bekend om de **Oirschotse stoel** en om de kazerne aan de rand van de gemeente.",
      "Naast Oirschot zelf horen Middelbeers, Oostelbeers en Spoordonk bij de gemeente. Het is **Kempisch land**: zandgrond, akkers, bossen en de Beerze, met in het noorden het Wilhelminakanaal.",
    ],
    bouw: {
      kop: "Monumenten rond de Markt en Kempische boerderijen",
      alineas: [
        "Rond de Markt staan veel **beschermde monumenten** met dikke bakstenen muren en houten balklagen. Na een restauratie met kalkmortel of nieuw pleisterwerk moet zo'n gebouw voorzichtig drogen: te snel geeft scheuren, te traag geeft schimmel. Een droger op **een gematigde stand**, zonder ventilator direct op het pleisterwerk, is hier vaak de beste opstelling.",
        "In het buitengebied staan **langgevelboerderijen** die tot woning worden verbouwd, met de stal als nieuwe woonruimte. Een kelder ontbreekt meestal, maar de oude vloer ligt direct op de grond, en nieuwe **isolatie en dekvloer** brengen veel bouwvocht mee.",
      ],
    },
    toestellen: [
      { key: "ttk170", waarom: "**Voor een monumentaal pand rond de Markt**: compact, en de ingebouwde hygrostaat schakelt terug zodat nieuw pleisterwerk niet te snel uitdroogt." },
      { key: "ttk350", waarom: "Voor **een verbouwde langgevelboerderij** met nieuwe dekvloer in het woongedeelte: 70 liter per dag, tot ongeveer 400 m³." },
      { key: "teddh30", waarom: "**Voor een voormalige stal in Middelbeers of Spoordonk** die in de winter koud blijft: houdt de temperatuur hoog genoeg voor de drogers. Werkt op krachtstroom (400 V)." },
      { key: "ttk650", waarom: "Voor **een grote hoge stal of schuur** die in één keer verbouwd wordt: 110 liter per dag voor een groot volume." },
    ],
    levering: {
      kop: "Leveren in Oirschot: via de A58",
      alinea:
        "Oirschot ligt **aan de A58** tussen Tilburg en Eindhoven, ruim een uur van Aartselaar. U kiest een leverdatum, en waar het kan combineren we de rit met andere adressen in de Kempen. Rond de Markt is **parkeren beperkt**: laat vooraf weten waar de technicus kort kan laden en lossen.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: ruim een uur per richting",
      alinea:
        "Vanuit Oirschot rijdt u **ruim een uur** naar ons afhaalpunt, via de A58 en de E19 of via Eindhoven en de E34. Voor één droger is dat te doen. Voor een boerderij of een monument laat u **beter leveren**, zodat de technicus de opstelling op het pand afstemt.",
    },
    buren: ["best", "veldhoven", "eersel", "boxtel"],
    faq: [
      {
        q: "Mag een bouwdroger in een monumentaal pand?",
        a: "Ja, maar met een rustige opstelling. Historische materialen zoals kalkpleister en oud hout reageren slecht op snel uitdrogen. We zetten een droger op een gematigde stand en richten geen ventilator rechtstreeks op vers pleisterwerk. Overleg met de restaurateur hoe snel het mag.",
      },
      {
        q: "Hoe droogt u een stal die woonruimte wordt?",
        a: "Een stal is groot, hoog en in de winter koud. We combineren een of twee zware drogers met een elektrische kachel, zodat de ruimte warm genoeg is om te drogen. Geef bij uw aanvraag de afmetingen door en of er krachtstroom aanwezig is.",
      },
      {
        q: "Leveren jullie in Middelbeers, Oostelbeers en Spoordonk?",
        a: "Ja, in alle kernen van de gemeente Oirschot. Voor een adres in het buitengebied helpt het als u beschrijft hoe de technicus het erf op kan rijden, vooral met een bestelwagen en een zwaar toestel.",
      },
      {
        q: "Kan ik de huur verlengen als de vloer nog nat is?",
        a: "Ja. Bij een dikke dekvloer of een koude winter duurt drogen soms langer dan gepland. Laat het ons weten voor de geplande ophaaldag, dan verlengen we de huur. De technicus meet bij het ophalen, zodat u weet hoe ver de vloer is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "valkenswaard",
    title: "Bouwdroger huren Valkenswaard, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Valkenswaard? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Valkenswaard",
    kicker: "Noord-Brabant · aan de Dommel, vlak bij de grens",
    rit: { afstand: "circa 105 km", tijd: "ruim een uur" },
    intro: [
      "Valkenswaard is bekend om zijn **valkerij**: eeuwenlang vingen en trainden valkeniers hier op de heide valken voor vorstenhoven in heel Europa. Later werd het een **sigarenplaats**, met fabrieken in het centrum. De gemeente bestaat uit Valkenswaard, Dommelen en Borkel en Schaft.",
      "De **Dommel** stroomt van zuid naar noord door de gemeente. Ten zuiden van de kern liggen bossen en vennen, met daarachter de Belgische grens richting Achel en Lommel.",
    ],
    bouw: {
      kop: "Het beekdal, oude fabriekspanden en nieuwe wijken",
      alineas: [
        "Langs de Dommel en in Dommelen liggen woningen in een lager deel van het landschap, waar het grondwater dicht onder het maaiveld zit. Een **kruipruimte** blijft daar lang vochtig, en na een natte periode trekt dat vocht in de vloer. De technicus kijkt eerst naar **de ventilatie van de kruipruimte** voordat hij iets plaatst.",
        "Wie een **voormalig fabriekspand** in het centrum verbouwt, krijgt te maken met grote ruimtes, dikke muren en nieuwe vloeren. In de nieuwbouwwijken aan de rand gaat het om de bekende dekvloer met vloerverwarming, die droog moet zijn voordat de **vloerafwerking** erop komt.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kruipruimte in het Dommeldal**: droge lucht via slangen door het luik, en blijft werken bij de lage temperaturen onder de vloer." },
      { key: "ttk650", waarom: "Voor **een verbouwd fabriekspand in het centrum**: 110 liter per dag voor grote ruimtes met nieuwe vloeren en pleisterwerk." },
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning aan de rand van Valkenswaard**: 70 liter per dag voor een verse dekvloer over vloerverwarming." },
      { key: "ttv4500", waarom: "Tegen **de dikke muren van een oud fabriekspand**: houdt de lucht langs de wand in beweging, zodat het vocht eruit blijft komen." },
    ],
    levering: {
      kop: "Leveren in Valkenswaard: de N69 af naar het zuiden",
      alinea:
        "We rijden via de A67 en de N69 naar Valkenswaard, ruim een uur vanaf ons magazijn. Levering is **op afspraak**: u kiest een leverdatum, en waar het kan rijden we die samen met andere adressen in de regio. Bij een adres in Borkel en Schaft of aan de bosrand helpt het als u zegt **hoe de technicus het huis bereikt**.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: dichter bij België dan Eindhoven",
      alinea:
        "Valkenswaard ligt vlak bij de grens, maar naar ons afhaalpunt bij Antwerpen is het toch **ruim een uur** rijden. Een kleine droger kunt u zelf ophalen. Voor een kruipruimte of een groot pand **laat u leveren**, omdat de opstelling daar het werk doet.",
    },
    buren: ["waalre", "heeze-leende", "bergeijk", "cranendonck"],
    faq: [
      {
        q: "Onze kruipruimte bij de Dommel ruikt muf. Wat kan een droger doen?",
        a: "Een droger haalt het vocht uit de lucht in de kruipruimte en uit de onderkant van de vloer, waardoor de muffe geur meestal afneemt. Blijft de bodem nat door grondwater, dan komt het vocht terug. De technicus kijkt naar ventilatie en bodem en zegt eerlijk wat zinvol is.",
      },
      {
        q: "Komen jullie ook in Borkel en Schaft, vlak bij de grens?",
        a: "Ja, de hele gemeente Valkenswaard valt in ons leveringsgebied, ook de kleinere kernen aan de zuidkant. U kiest een leverdatum, en vaak combineren we de rit met andere adressen in de buurt.",
      },
      {
        q: "Kunnen jullie een verbouwd fabriekspand drogen?",
        a: "Ja. Voor grote ruimtes met dikke muren en nieuwe vloeren combineren we zware drogers met ventilatoren. Geef de oppervlakte, de hoogte en wat er nieuw is door, dan krijgt u vooraf een offerte met het aantal toestellen en de verwachte huurduur.",
      },
      {
        q: "Hoeveel liter water haalt een bouwdroger per dag uit de lucht?",
        a: "Dat verschilt per toestel: de kleinste droger haalt ongeveer 50 liter per dag, de zwaarste ongeveer 110 liter, onder gunstige omstandigheden. In een koude of al vrij droge ruimte is dat minder. De technicus kiest het formaat op basis van de ruimte en wat er nat is.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "heeze-leende",
    title: "Bouwdroger huren Heeze-Leende, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Heeze-Leende? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Heeze-Leende",
    kicker: "Noord-Brabant · dorpen tussen heide en bos",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Heeze-Leende ligt ten zuidoosten van Eindhoven en bestaat uit Heeze, Leende en Sterksel. Een groot deel van de gemeente is natuur: de **Strabrechtse Heide** en het **Leenderbos**, met vennen en bossen op zandgrond.",
      "In Heeze staat **Kasteel Heeze**, en de oude dorpskernen hebben nog veel Brabantse boerderijen en dorpswoningen. Bij **knooppunt Leenderheide** komen de A2 en de A67 samen, waardoor de gemeente goed bereikbaar is.",
    ],
    bouw: {
      kop: "Langgevelboerderijen, dorpswoningen en de Kleine Dommel",
      alineas: [
        "Een **Brabantse langgevelboerderij** heeft woonhuis en stal onder één dak. Wie de stal bij het woongedeelte trekt, legt een nieuwe geïsoleerde vloer in een ruimte die vroeger koud en open was. Die vloer brengt veel water mee en droogt zonder verwarming in de winter nauwelijks. **Warmte en luchtbeweging** maken daar het verschil.",
        "Langs de Kleine Dommel en in de lagere delen bij Heeze staat het grondwater hoger dan op de heide. Dorpswoningen daar hebben soms een **kruipruimte of kelder** die het hele jaar vochtig is. De technicus bepaalt eerst of het vocht uit de bodem komt of uit de lucht.",
      ],
    },
    toestellen: [
      { key: "teddh30", waarom: "**Voor een voormalige stal van een langgevelboerderij** die in de winter niet op temperatuur komt: zo blijven de drogers werken. Een aansluiting van 400 V is nodig." },
      { key: "ttk350", waarom: "Voor **een nieuwe vloer in het woongedeelte van een boerderij**: 70 liter per dag en bereik tot ongeveer 400 m³." },
      { key: "revolution", waarom: "**Voor een kelder of kruipruimte bij de Kleine Dommel**: de adsorptiedroger werkt met een droogmiddel, ook als het onder de vloer koud is." },
      { key: "radiaal2250", waarom: "Blaast over **de lange vloer van een verbouwde stal**, zodat het water ook aan het einde van de ruimte opdroogt." },
    ],
    levering: {
      kop: "Leveren in Heeze-Leende: bij knooppunt Leenderheide",
      alinea:
        "Leende en Heeze liggen **vlak bij de A67 en de A2**, ruim een uur van Aartselaar. U kiest een leverdatum, en waar het kan rijden we die samen met andere adressen rond Eindhoven. Bij een boerderij in het buitengebied helpt het als u vooraf laat weten of er **krachtstroom** is en hoe de technicus het erf op komt.",
    },
    afhalen: {
      kop: "Afhalen in Aartselaar: over de A67 terug naar België",
      alinea:
        "Vanuit Leende rijdt u **ruim een uur** naar ons afhaalpunt bij Antwerpen. Voor één droger is dat mogelijk. Een boerderijverbouwing vraagt meestal een combinatie van toestellen, en dan is **leveren met plaatsing** de logische keuze.",
    },
    buren: ["geldrop-mierlo", "waalre", "valkenswaard", "cranendonck", "someren"],
    faq: [
      {
        q: "Hoe drogen we de vloer van een stal die bij het huis komt?",
        a: "Met een combinatie van een droger, een ventilator die over de lange vloer blaast en in de winter een kachel. Een koude stal houdt vocht vast, hoe groot de droger ook is. De technicus stemt de opstelling af op de lengte en hoogte van de ruimte.",
      },
      {
        q: "Leveren jullie in Sterksel?",
        a: "Ja, Sterksel hoort bij Heeze-Leende en valt in ons leveringsgebied. Het ligt wat verder van de snelweg dan Heeze en Leende, maar dat verandert niets aan de levering: u kiest een leverdatum die u past.",
      },
      {
        q: "Hoe weet ik of mijn kelder droog te krijgen is?",
        a: "Dat hangt af van waar het vocht vandaan komt. Is de lucht vochtig door een verbouwing of een eenmalige lekkage, dan helpt een droger goed. Drukt grondwater door de muur of vloer, dan komt het steeds terug. De technicus meet dat bij de plaatsing en zegt het u eerlijk.",
      },
      {
        q: "Wat gebeurt er met het water dat de droger opvangt?",
        a: "Onze drogers voeren het water via een slang af naar een putje, gootsteen of andere afvoer, zodat niemand een bak hoeft te legen. Is er in een stal geen afvoer in de buurt, vermeld dat dan bij de boeking; de technicus zoekt ter plaatse de beste oplossing.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bladel",
    title: "Bouwdroger huren Bladel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bladel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bladel",
    kicker: "Noord-Brabant · Kempen aan de Belgische grens",
    rit: { afstand: "circa 80 km", tijd: "ongeveer een uur" },
    intro: [
      "Bladel ligt in de **Brabantse Kempen**, net boven de Belgische grens. Tot de gemeente horen Bladel, Hapert, Hoogeloon, Casteren en Netersel, met akkers, bos en heide op droge zandgrond. Vanuit ons magazijn in Aartselaar is het **ongeveer een uur** rijden.",
      "In de dorpen worden **oude boerderijen** tot woning verbouwd, aan de randen komen nieuwe woonwijken en bedrijfshallen bij. In beide gevallen zit het vocht vooral in het gebouw zelf: in de nieuwe dekvloer, het stucwerk en de oude muren.",
    ],
    bouw: {
      kop: "Verbouwde langgevels en nieuwbouw met verse dekvloer",
      alineas: [
        "De **Kempische langgevelboerderij**, met woonhuis en stal onder één lang dak, ziet u hier nog vaak. Bij een verbouwing wordt de stal leefruimte, met een nieuwe dekvloer, vloerverwarming en stucwerk tegen oude, dikke muren. Die muren houden lang vocht vast. Is het gebouw eenmaal geïsoleerd en dicht, dan kan dat vocht niet meer vanzelf weg.",
        "In de nieuwbouwwijken is de planning krap. Een zandcement- of anhydrietvloer moet droog zijn voordat de vloerlegger komt, en in een goed geïsoleerde woning zonder verwarming gaat dat traag. **Een bouwdroger van het juiste formaat** haalt het vocht gericht uit de lucht, terwijl de andere vakmensen doorwerken.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een verbouwde stal met nieuwe dekvloer.** Met 70 liter per dag en een bereik tot 400 m³ past dit toestel bij een lange, open ruimte onder één dak." },
      { key: "ttv4500", waarom: "Een langgevel is lang en smal. **Deze ventilator verplaatst 4 500 m³ lucht per uur**, zodat ook het verste deel van de ruimte meedroogt." },
      { key: "teddh30", waarom: "**Voor een verbouwing in de winter**, als het pand nog niet verwarmd is. Een condensdroger werkt het best boven 15 °C. Deze kachel van 30 kW vraagt een 400 V-aansluiting (krachtstroom)." },
      { key: "ttk170", waarom: "Voor een badkamer of slaapkamer in de bestaande woning: **compact, 50 liter per dag** en aan te sluiten op een standaard stopcontact." },
    ],
    levering: {
      kop: "Levering in Bladel op afspraak",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer een uur** naar Bladel, via Turnhout en Arendonk. U kiest een leverdatum bij uw boeking; de precieze leverdag stemmen we daarna met u af, en waar het kan combineren we de rit met andere adressen in de Kempen. **De technicus plaatst en start de toestellen** en legt uit hoe u de opstelling controleert.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Afhalen kan op afspraak in ons magazijn in Aartselaar, op **ongeveer een uur** rijden van Bladel. Reken op dezelfde rit wanneer u het toestel terugbrengt. Een bouwdroger vervoert u rechtop. Voor één toestel kan afhalen lonen; voor een volledige opstelling is **levering met plaatsing** eenvoudiger.",
    },
    buren: ["reusel-de-mierden", "eersel", "bergeijk", "oirschot"],
    faq: [
      {
        q: "Leveren jullie ook in Hapert, Hoogeloon, Casteren en Netersel?",
        a: "Ja, alle kernen van de gemeente Bladel vallen in ons leveringsgebied. U kiest een leverdatum bij de boeking en we stemmen de leverdag met u af. Op die dag plaatst de technicus de toestellen en stelt hij ze in.",
      },
      {
        q: "Hoe droog ik een oude stal die ik tot woning verbouw?",
        a: "Zet een bouwdroger in de ruimte en een ventilator die de lucht rondstuurt, want dikke stalmuren geven hun vocht traag af. Is het pand nog koud, dan zorgt een bouwkachel ervoor dat de droger op temperatuur kan werken. Geef de afmetingen door bij uw aanvraag, dan stemmen we de opstelling daarop af.",
      },
      {
        q: "Leveren jullie als Belgisch bedrijf ook in Bladel?",
        a: "Ja. Ons magazijn staat in Aartselaar bij Antwerpen en we leveren ook in het zuiden van Nederland. Bladel ligt op ongeveer een uur rijden. Uw offerte toont vooraf wat u betaalt. Vragen? Mail of bel ons gerust.",
      },
      {
        q: "Moet een anhydrietvloer anders gedroogd worden dan een zandcementvloer?",
        a: "Het principe is hetzelfde: droge, warme lucht die langs de vloer stroomt. Een anhydrietvloer is wel gevoeliger voor te veel restvocht onder parket of pvc. Uw vloerlegger bepaalt de grenswaarde en laat een vochtmeting doen voordat hij begint.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "eersel",
    title: "Bouwdroger huren Eersel, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Eersel? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Eersel",
    kicker: "Noord-Brabant · Kempendorpen langs de A67",
    rit: { afstand: "circa 90 km", tijd: "ongeveer een uur" },
    intro: [
      "Eersel is een Kempische gemeente met zes kernen: Eersel, **Duizel, Steensel, Knegsel, Vessem en Wintelre**. Het dorp Eersel heeft een **Markt met oude panden**, en de A67 loopt er vlak langs. Ons magazijn in Aartselaar ligt op ongeveer een uur rijden.",
      "Het werk is hier gemengd. In de oude kern worden panden met een lange geschiedenis gerenoveerd, in de kleinere kernen gaat het om boerderijen en vrijstaande woningen. Aan de rand van Eersel komt **nieuwbouw** bij die snel opgeleverd moet worden.",
    ],
    bouw: {
      kop: "Oude panden aan de Markt en nieuwe woningen aan de rand",
      alineas: [
        "Een **oud pand in de dorpskern** heeft vaak muren zonder spouw en een vloer zonder isolatie. Wordt zo'n pand nageïsoleerd en opnieuw gestuct, dan komt er in korte tijd veel water binnen in een gebouw dat dichter is dan vroeger. Dat vocht moet eruit voordat er geschilderd of behangen wordt, anders volgen **vlekken en loslatende verf**.",
        "Op het Kempische zand blijft een bouwput meestal droog. Het vocht in nieuwbouw komt dus vooral uit de bouw zelf: **beton, dekvloer en stucwerk**. Een bouwdroger met een ventilator die de lucht in beweging houdt, haalt dat vocht er sneller uit dan wachten en ventileren.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Het gangbare toestel voor een nieuwbouwwoning**: 70 liter per dag voor ruimtes tot 400 m³, genoeg voor dekvloer en stucwerk op een hele verdieping." },
      { key: "radiaal2250", waarom: "Voor een verse dekvloer. **Deze radiaalventilator (2 250 m³/u) blaast de lucht laag over de vloer**, ook in de hoeken en onder de trap, waar de vloer het traagst droogt." },
      { key: "ttk170", waarom: "Voor **een gerenoveerde kamer in een oud pand**: compact genoeg voor een smalle trap en geschikt voor ruimtes tot 250 m³." },
      { key: "revolution", waarom: "**Voor een muur of vloer die plaatselijk nat blijft**: deze adsorptiedroger droogt via slangen en werkt ook als de ruimte koud is." },
    ],
    levering: {
      kop: "Levering in Eersel op afspraak, via de A67",
      alinea:
        "Vanuit Aartselaar rijden we **ongeveer een uur** via de E34, die over de grens de A67 wordt. Eersel heeft er een eigen afrit. U kiest een leverdatum bij de boeking, en de leverdag stemmen we met u af. Staat er een steiger of container voor de deur, **meld dat vooraf**, zodat de technicus weet waar hij kan laden.",
    },
    afhalen: {
      kop: "Zelf afhalen: bijna de hele rit over de snelweg",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ongeveer een uur** rijden, bijna helemaal over de snelweg. Afhalen kan op afspraak. Kom met een auto waarin de droger **rechtop kan staan**: liggend vervoer kan de koelkring verstoren.",
    },
    buren: ["bladel", "bergeijk", "oirschot", "veldhoven"],
    faq: [
      {
        q: "Mijn pand aan de Markt wordt opnieuw gestuct. Hoe lang moet er gedroogd worden?",
        a: "Dat hangt af van de laagdikte, het seizoen en hoe luchtdicht het pand nu is. Een vaste termijn kunnen we daarom niet geven. Laat de schilder het restvocht meten voordat hij verder werkt, en verleng de huur als het drogen langer duurt.",
      },
      {
        q: "Leveren jullie ook in Vessem, Wintelre en Knegsel?",
        a: "Ja, alle zes de kernen van Eersel vallen in ons leveringsgebied, ook de dorpen ten noorden van de A67. De leverdag spreken we met u af en waar het kan combineren we die met andere ritten in de Kempen.",
      },
      {
        q: "Waarom zou ik een droger huren als het huis toch gaat ventileren?",
        a: "Omdat een nieuwe of nageïsoleerde woning veel dichter is dan een huis van vroeger. Ramen openzetten voert wel vocht af, maar traag en afhankelijk van het weer, en in de winter koelt de woning erdoor af. Een bouwdroger haalt het water gericht uit de lucht.",
      },
      {
        q: "Kan ik een droger liggend in mijn auto vervoeren?",
        a: "Liever niet. In een condensdroger zit een koelkring zoals in een koelkast, en liggend vervoer kan die verstoren. Moet het toch, laat het toestel dan enkele uren rechtop staan voordat u het aanzet.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bergeijk",
    title: "Bouwdroger huren Bergeijk, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Bergeijk? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Bergeijk",
    kicker: "Noord-Brabant · lintdorp naast Lommel",
    rit: { afstand: "circa 95 km", tijd: "ruim een uur" },
    intro: [
      "Bergeijk is een uitgestrekte Kempengemeente met de kernen Bergeijk, **Westerhoven, Riethoven en Luyksgestel**. Het dorp Bergeijk strekt zich als een **lang lint** langs de weg uit, en Luyksgestel grenst aan het Belgische Lommel.",
      "De gemeente ligt in het dal van **de Keersop**, tussen bos en heide. Het meeste werk is hier woningbouw en renovatie. Vanuit ons magazijn in Aartselaar is het **ruim een uur** rijden.",
    ],
    bouw: {
      kop: "Lange linten, beekdalen en woningen uit alle tijden",
      alineas: [
        "Langs het lint staan **woningen uit alle decennia** naast elkaar: oude boerderijen, jaren-zestigwoningen en nieuwbouw. Wie een woning uit de jaren zestig of zeventig ingrijpend renoveert, breekt vaak terug tot het casco en bouwt opnieuw op. Dan zit het hele huis in één keer vol bouwvocht uit **de nieuwe dekvloer en het stucwerk**.",
        "Dichter bij de beken is de grond vochtiger dan op de hogere zandruggen. Een kruipruimte of kelder kan daar in een natte winter **klam** blijven. Een bouwdroger lost dat niet blijvend op, maar haalt het vocht weg **tijdens de verbouwing**, zodat isolatie en afwerking niet in een vochtige ruimte terechtkomen.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een woning die tot het casco gerenoveerd is**: 110 liter per dag en een bereik tot 600 m³, voor een heel huis met nieuwe dekvloer en stucwerk." },
      { key: "ttv4500", waarom: "In een lang, open casco blijft vochtige lucht in de hoeken hangen. **Deze ventilator houdt de lucht in beweging**, zodat de droger alles bereikt." },
      { key: "revolution", waarom: "**Voor een klamme kruipruimte bij de beek**: deze adsorptiedroger blaast droge lucht via een slang onder de vloer en werkt ook bij lage temperaturen." },
      { key: "ttk170", waarom: "Voor een badkamer of zolderkamer die apart verbouwd wordt: **een compact toestel** dat 50 liter per dag uit de lucht haalt." },
    ],
    levering: {
      kop: "Levering in Bergeijk op afspraak",
      alinea:
        "Naar Bergeijk rijden we **ruim een uur**, via de E34 en de A67 of voor Luyksgestel soms via Lommel. U kiest bij de boeking een leverdatum en we stemmen de leverdag samen af. **De technicus plaatst de toestellen**, stelt ze in en sluit waar het kan een condensslang aan op een afvoer.",
    },
    afhalen: {
      kop: "Zelf afhalen is een flinke rit",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ruim een uur** rijden van Bergeijk, en die rit maakt u ook bij het terugbrengen. Afhalen loont vooral als u toch in de buurt van Antwerpen moet zijn. Vervoer een droger **rechtop** en kom met twee voor een groot toestel.",
    },
    buren: ["eersel", "bladel", "valkenswaard", "lommel"],
    faq: [
      {
        q: "Ik woon in Luyksgestel, vlak bij Lommel. Maakt dat uit voor de levering?",
        a: "Nee. Luyksgestel hoort bij Bergeijk en valt in ons leveringsgebied. Soms rijden we er via Lommel naartoe, omdat dat korter is. De leverdag stemmen we vooraf met u af.",
      },
      {
        q: "Lost een bouwdroger een vochtige kruipruimte op?",
        a: "Niet blijvend. Komt het vocht van onderuit, dan moet de oorzaak aangepakt worden, bijvoorbeeld met bodemafdekking of betere ventilatie. Een droger helpt wel om de kruipruimte droog te krijgen tijdens een verbouwing, zodat isolatie en vloer niet in een natte omgeving komen.",
      },
      {
        q: "Hoeveel toestellen heb ik nodig voor een volledige casco-renovatie?",
        a: "Dat hangt af van het volume en van hoeveel nieuwe dekvloer en stucwerk er is. Een groot toestel met een ventilator dekt vaak een gemiddelde woning; in een grotere woning komt er per verdieping een droger. Vermeld de oppervlakte bij uw aanvraag, dan stellen we de opstelling samen.",
      },
      {
        q: "Moet ik het condenswater zelf weggieten?",
        a: "Meestal niet. We sluiten standaard een condensslang aan op een afvoer in de buurt. Ligt de afvoer hoger, dan kan een condenspomp het water omhoog pompen. Is er geen afvoer, dan maakt u het reservoir af en toe leeg.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "reusel-de-mierden",
    title: "Bouwdroger huren Reusel-De Mierden, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Reusel-De Mierden? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Reusel-De Mierden",
    kicker: "Noord-Brabant · net over de grens bij Arendonk",
    rit: { afstand: "circa 75 km", tijd: "ongeveer vijftig minuten" },
    intro: [
      "Reusel-De Mierden ligt **pal tegen de Belgische grens**, tegenover Arendonk en Ravels. De gemeente telt vier kernen: Reusel, Hooge Mierde, Lage Mierde en Hulsel. Vanuit Aartselaar is het **ongeveer vijftig minuten** rijden.",
      "Het is een landelijke gemeente met veel agrarische bedrijven. Er wordt gebouwd aan **woningen in de kernen** en aan bedrijfsgebouwen in het buitengebied, en die vragen elk een andere aanpak van het bouwvocht.",
    ],
    bouw: {
      kop: "Van boerderijwoning tot werkplaats in een oude stal",
      alineas: [
        "Een **stal die werkplaats of opslag wordt**, krijgt meestal een nieuwe betonvloer en soms een geïsoleerde binnenschil. Zo'n ruimte is groot en hoog, en de vloer bevat veel water. Een kleine droger doet daar weinig: er is **capaciteit en luchtbeweging** nodig.",
        "In de dorpen gaat het vaker om een woning die wordt uitgebreid of gerenoveerd, zoals een aanbouw met een nieuwe dekvloer of een badkamer die opnieuw betegeld wordt. Daar telt dat het toestel in een bewoond huis kan draaien en op **een standaard stopcontact** werkt.",
      ],
    },
    toestellen: [
      { key: "ttk650", waarom: "**Voor een grote betonvloer in een verbouwde stal**: 110 liter per dag en een bereik tot 600 m³, het formaat voor een ruime hal." },
      { key: "ttv4500", waarom: "In een hoge ruimte blijft vochtige lucht boven de vloer hangen. **Deze ventilator verplaatst 4 500 m³ per uur** en houdt de droging gelijkmatig." },
      { key: "teddh30", waarom: "**Een stal is in de winter koud**, en een condensdroger werkt het best boven 15 °C. Deze kachel van 30 kW brengt de ruimte op temperatuur en vraagt een 400 V-aansluiting." },
      { key: "ttk170", waarom: "Voor een aanbouw of badkamer in een bewoond huis: **compact en zuinig**, met een opgenomen vermogen van 0,75 kW." },
    ],
    levering: {
      kop: "Levering in Reusel-De Mierden op afspraak",
      alinea:
        "De rit loopt via Turnhout en Arendonk en duurt **ongeveer vijftig minuten**. Bij de boeking kiest u een leverdatum, waarna we de leverdag samen vastleggen. Bij een landbouwbedrijf is het handig te weten **of een bestelwagen tot aan de stal kan rijden**. Vermeld dat bij uw aanvraag.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Ons magazijn ligt op **ongeveer vijftig minuten** rijden. Met een bestelwagen of aanhangwagen neemt u meerdere toestellen in één keer mee. Zet ze **rechtop en vastgesnoerd**, want een bouwdroger is zwaar.",
    },
    buren: ["bladel", "hilvarenbeek", "arendonk"],
    faq: [
      {
        q: "Kan ik een betonvloer in een loods of stal laten drogen?",
        a: "Ja. Voor een grote, hoge ruimte combineren we een zware droger met een ventilator, en in de winter vaak met een bouwkachel. Geef bij de aanvraag de oppervlakte en de hoogte van de ruimte door, dan stellen we de juiste opstelling samen.",
      },
      {
        q: "Rijden jullie ook naar Hooge Mierde en Lage Mierde?",
        a: "Ja, alle vier de kernen vallen in ons leveringsgebied, ook het buitengebied. De leverdag spreken we samen af, en waar het kan combineren we de rit met adressen in Arendonk of Bladel.",
      },
      {
        q: "Is een stopcontact in een stal genoeg voor een bouwdroger?",
        a: "Voor een bouwdroger meestal wel: die werkt op een standaard geaard stopcontact van 230 V. Een elektrische bouwkachel vraagt krachtstroom van 400 V. Weet u niet welke aansluiting er in de stal is, vermeld dat dan bij de aanvraag.",
      },
      {
        q: "Wat kost het om een bouwdroger in Reusel te laten leveren?",
        a: "De huurprijs en de levering staan samen in de offerte, zodat u vooraf weet waar u aan toe bent. Het totaal hangt af van het aantal toestellen en de huurduur, en u ziet het voordat u bevestigt. Vragen over de prijs? Mail of bel ons gerust.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "cranendonck",
    title: "Bouwdroger huren Cranendonck, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Cranendonck? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Cranendonck",
    kicker: "Noord-Brabant · Budel en Maarheeze aan de A2",
    rit: { afstand: "circa 110 km", tijd: "ruim een uur" },
    intro: [
      "Cranendonck bestaat uit **Budel, Budel-Dorplein, Budel-Schoot, Maarheeze, Soerendonk en Gastel**. De gemeente ligt in de zuidoostpunt van Noord-Brabant, tussen het Belgische Hamont-Achel en het Limburgse Weert. Vanuit Aartselaar is het **ruim een uur** rijden.",
      "Budel-Dorplein ontstond rond **de zinkfabriek** die de Belgische familie Dor er eind negentiende eeuw bouwde. Vandaag is Cranendonck een woongemeente aan de A2, met oudere dorpskernen en nieuwbouw daartussen.",
    ],
    bouw: {
      kop: "Arbeiderswoningen, dorpskernen en nieuwbouw aan de snelweg",
      alineas: [
        "In Budel-Dorplein staan **arbeiderswoningen uit de begintijd van de fabriek**, in Budel en Maarheeze oude dorpshuizen rond de kerk. Bij renovatie gaat het vaak om een nieuwe vloer op de benedenverdieping en stucwerk op oude muren. Dat vocht moet weg voordat de afwerking erop komt.",
        "Aan de randen van de kernen komen nieuwe woningen bij, dicht bij de A2 richting Eindhoven en Weert. In nieuwbouw zit het vocht in **beton, dekvloer en stucwerk**. Een goed geïsoleerde, luchtdichte schil houdt het binnen tot u het er actief uithaalt.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in Budel of Maarheeze**: 70 liter per dag en een bereik tot 400 m³, voor een hele verdieping met verse dekvloer." },
      { key: "radiaal2250", waarom: "**Voor de nieuwe vloer in een oude arbeiderswoning**: de radiaalventilator stuurt de lucht laag over de vloer, tot in de hoeken van een kleine kamer." },
      { key: "ttk170", waarom: "Voor één kamer of een badkamer in een bewoond dorpshuis: **een compacte droger** voor ruimtes tot 250 m³." },
      { key: "teddh20", waarom: "**Voor een koude woning in de winter**, als de verwarming nog niet werkt. Deze kachel levert 20 kW en vraagt een 400 V-aansluiting." },
    ],
    levering: {
      kop: "Levering in Cranendonck op afspraak",
      alinea:
        "Naar Budel rijden we **ruim een uur**, via Lommel en Hamont-Achel of via de A67 en de A2. U kiest een leverdatum bij de boeking en we spreken de leverdag samen af. **De technicus zet de toestellen op hun plaats**, start ze en legt uit waar u op moet letten.",
    },
    afhalen: {
      kop: "Zelf afhalen: ruim een uur rijden",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ruim een uur** van Budel. Voor de meeste klanten in Cranendonck is levering daarom de logische keuze. Haalt u toch zelf af, kom dan met een auto waarin het toestel **rechtop** past.",
    },
    buren: ["heeze-leende", "someren", "weert", "hamont-achel"],
    faq: [
      {
        q: "Ik woon in Budel-Dorplein, vlak bij Hamont. Kunnen jullie daar leveren?",
        a: "Ja, Budel-Dorplein en Budel-Schoot horen bij Cranendonck en vallen in ons leveringsgebied. Vanuit België zijn ze vlot bereikbaar via Hamont-Achel. De leverdag spreken we vooraf met u af.",
      },
      {
        q: "Wanneer is de nieuwe vloer droog genoeg voor tegels of laminaat?",
        a: "Dat bepaalt de leverancier van de vloerbekleding, met een grenswaarde voor het restvocht. Een droger met een ventilator brengt de vloer daar sneller naartoe dan vanzelf. Laat de vloerlegger het restvocht meten voordat hij tegels of laminaat legt.",
      },
      {
        q: "Is een bouwkachel nodig als ik in de winter verbouw?",
        a: "Vaak wel. Een condensdroger werkt het best boven ongeveer 15 °C, en een onverwarmde woning haalt dat in de winter niet. De kachel brengt de ruimte op temperatuur, zodat de droger meer water per dag uit de lucht haalt.",
      },
      {
        q: "Hoe lang huur ik een droger voor een renovatie in Maarheeze?",
        a: "Dat hangt af van de hoeveelheid nieuwe dekvloer en stucwerk, de temperatuur en het seizoen. Duurt het langer dan gepland, dan verlengt u de huur. De offerte toont vooraf wat de verschillende huurperiodes kosten.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "helmond",
    title: "Bouwdroger huren Helmond, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Helmond? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Helmond",
    kicker: "Noord-Brabant · stad aan de Zuid-Willemsvaart",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Helmond is na Eindhoven **de grootste stad van Zuidoost-Brabant**. De stad groeide rond het kasteel en de Zuid-Willemsvaart, die nog altijd door het centrum loopt, en werd groot met de textielindustrie. Daarvan getuigen de **arbeiderswijken** rond het oude centrum.",
      "Later kwamen er wijken bij als Mierlo-Hout, Stiphout en Rijpelberg, en de laatste decennia **Brandevoort en Dierdonk**. Er staan dus woningen uit elke periode. Ons magazijn in Aartselaar ligt op **ruim een uur** rijden.",
    ],
    bouw: {
      kop: "Van arbeidershuis tot nieuwbouwwijk",
      alineas: [
        "In de oudere wijken staan rijwoningen met een smalle plattegrond. Bij een renovatie wordt de benedenverdieping vaak opengebroken voor **vloerverwarming en een nieuwe dekvloer**. In zo'n smal huis gaat droge lucht niet vanzelf van voor naar achter, en **de keuken achterin droogt het traagst**.",
        "In Brandevoort en andere nieuwbouwwijken draait het om de oplevering: de dekvloer moet droog zijn voordat de vloerbedekking erop gaat, en het stucwerk moet drogen voordat de schilder komt. In **appartementen** telt bovendien of er een lift is, want een bouwdroger is zwaar.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een rijwoning met een nieuwe dekvloer** op de benedenverdieping: 70 liter per dag, genoeg voor de hele verdieping van voor tot achter." },
      { key: "ttv4500", waarom: "**In een smalle, diepe rijwoning** stuurt deze ventilator de droge lucht tot in de keuken achterin, waar de vloer anders het langst nat blijft." },
      { key: "ttk170", waarom: "Voor **een appartement** of een bovenverdieping: ons compactste toestel, voor ruimtes tot 250 m³." },
      { key: "ttk650", waarom: "**Voor een nieuwbouwwoning in Brandevoort** of Dierdonk die in één keer droog moet: 110 liter per dag en een bereik tot 600 m³." },
    ],
    levering: {
      kop: "Levering in Helmond op afspraak",
      alinea:
        "Helmond ligt voorbij Eindhoven, op **ruim een uur** rijden via de E34, de A67 en de A270. U kiest een leverdatum bij de boeking en we stemmen de leverdag met u af, vaak samen met andere ritten in de regio. Woont u in een appartement, **meld dan of er een lift is**.",
    },
    afhalen: {
      kop: "Zelf afhalen: alleen als u toch die kant op moet",
      alinea:
        "Vanuit Helmond is ons magazijn in Aartselaar **ruim een uur** rijden, en bij het terugbrengen nog eens. Afhalen is dus vooral handig als u toch in de buurt van Antwerpen bent. Een bouwdroger is zwaar en moet **rechtop** in de auto.",
    },
    buren: ["laarbeek", "nuenen", "geldrop-mierlo", "gemert-bakel", "deurne-nb"],
    faq: [
      {
        q: "Hoe droog ik een nieuwe vloer in een smalle Helmondse rijwoning?",
        a: "Zet een droger in het midden van de benedenverdieping en een ventilator die de lucht naar achteren stuurt. Zonder die luchtstroom droogt de voorkamer snel en blijft de keuken nat. De technicus plaatst beide zo dat de hele vloer gelijkmatig droogt.",
      },
      {
        q: "Ik krijg de sleutel van mijn nieuwbouwwoning. Moet ik dan nog drogen?",
        a: "Vaak wel. Bij oplevering zit er nog veel bouwvocht in de dekvloer en het stucwerk. Wilt u snel een houten vloer leggen of schilderen, dan is drogen de veiligste weg. Laat de vloer meten voordat u begint.",
      },
      {
        q: "Kan een bouwdroger in een appartement zonder lift?",
        a: "Ja, maar een bouwdroger is zwaar, dus voor de trap zijn twee mensen nodig. Vermeld bij uw aanvraag op welke verdieping het appartement ligt en hoe breed de trap is. Dan bekijken we vooraf welk toestel haalbaar is.",
      },
      {
        q: "Hoe ver is het van Aartselaar naar Helmond?",
        a: "Ongeveer 115 kilometer, ruim een uur rijden. Daarom spreken we de leverdag vooraf af, zodat de rit gepland kan worden en u weet wanneer de technicus komt.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "laarbeek",
    title: "Bouwdroger huren Laarbeek, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Laarbeek? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Laarbeek",
    kicker: "Noord-Brabant · vier dorpen tussen Aa en kanaal",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Laarbeek ontstond in 1997 uit **vier dorpen: Aarle-Rixtel, Beek en Donk, Lieshout en Mariahout**. De gemeente ligt ten noorden van Helmond. De Zuid-Willemsvaart loopt door Aarle-Rixtel en Beek en Donk, en de Aa stroomt er vlak langs.",
      "Elk dorp heeft een eigen kern en eigen nieuwbouwwijken. Voor bouwdroging gaat het vooral om **woningen**: renovatie in de kernen en nieuwbouw aan de randen. Vanuit ons magazijn in Aartselaar is het **bijna anderhalf uur** rijden.",
    ],
    bouw: {
      kop: "Woningen bij het water en nieuwe wijken aan de dorpsrand",
      alineas: [
        "**Langs de Aa en het kanaal** ligt de grond lager en vochtiger dan op de zandgronden rond Mariahout. Een kelder of kruipruimte kan daar in een natte periode klam worden. Bij een renovatie wilt u dat vocht weg hebben voordat er een nieuwe vloer of isolatie komt.",
        "In de nieuwbouwwijken is de opgave telkens dezelfde: een woning die bij oplevering **vol bouwvocht** zit. Een dekvloer van enkele centimeters bevat veel water, en een luchtdichte woning houdt dat vast. Een bouwdroger haalt het gericht uit de lucht, zodat de afwerking niet hoeft te wachten.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een nieuwbouwwoning in een van de vier dorpen**: 70 liter per dag en een bereik tot 400 m³, de gangbare maat voor een gezinswoning." },
      { key: "revolution", waarom: "**Voor een klamme kruipruimte dicht bij de Aa**: de adsorptiedroger blaast droge lucht via een slang onder de vloer, ook als het daar koud is." },
      { key: "radiaal2250", waarom: "Voor een verse dekvloer met vloerverwarming: **de radiaalventilator stuurt de lucht laag en gericht over de vloer**, tot onder de trap." },
      { key: "ttk170", waarom: "**Voor een badkamerrenovatie** in een bestaande woning: een compact toestel dat op een standaard stopcontact werkt." },
    ],
    levering: {
      kop: "Levering in Laarbeek op afspraak",
      alinea:
        "Laarbeek ligt net voorbij Helmond, op **bijna anderhalf uur** rijden via de A67 en de A270. Bij de boeking kiest u een leverdatum; de leverdag zelf spreken we samen af. **De technicus plaatst de toestellen**, start ze en spreekt af wanneer hij ze weer ophaalt.",
    },
    afhalen: {
      kop: "Zelf afhalen: een lange rit",
      alinea:
        "Laarbeek is een van de verste gemeenten waar we leveren. Reken op **bijna anderhalf uur** rijden naar Aartselaar, en hetzelfde terug. Afhalen kan op afspraak, maar levert hier zelden tijdwinst op.",
    },
    buren: ["helmond", "gemert-bakel", "boekel", "meierijstad", "nuenen"],
    faq: [
      {
        q: "Leveren jullie in alle vier de dorpen van Laarbeek?",
        a: "Ja, in Aarle-Rixtel, Beek en Donk, Lieshout en Mariahout. De dorpen liggen dicht bij elkaar, dus voor de planning maakt het geen verschil. We spreken de leverdag met u af en combineren die waar het kan met andere ritten rond Helmond.",
      },
      {
        q: "Mijn kruipruimte bij het kanaal is vochtig. Helpt een bouwdroger?",
        a: "Tijdelijk wel. Een adsorptiedroger blaast via een slang droge lucht in de kruipruimte, zodat die droog is als er geïsoleerd wordt. Komt het vocht blijvend van onderuit, dan zijn bodemafdekking of betere ventilatie de echte oplossing.",
      },
      {
        q: "Hoe snel droogt een dekvloer met vloerverwarming?",
        a: "Vloerverwarming kan het drogen helpen, maar alleen volgens het opstookprotocol van de installateur. Een droger met een ventilator haalt het vrijgekomen vocht uit de lucht. Laat uw vloerlegger met een vochtmeting bepalen wanneer de vloer klaar is.",
      },
      {
        q: "Leveren jullie vanuit Antwerpen echt tot in Laarbeek?",
        a: "Ja. We leveren ook in het zuiden van Nederland, met plaatsing en ophaling. Omdat de rit lang is, plannen we de leverdag vooraf. Uw offerte toont meteen wat de levering kost.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "deurne-nb",
    title: "Bouwdroger huren Deurne (NB), 100% Drooggarantie",
    description:
      "Bouwdroger huren in Deurne (Noord-Brabant)? All-in droogpakket met vaste prijs en einddatum vooraf. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Deurne (Noord-Brabant)",
    kicker: "Noord-Brabant · aan de rand van de Peel",
    rit: { afstand: "circa 125 km", tijd: "bijna anderhalf uur" },
    intro: [
      "Deurne ligt ten oosten van Helmond, **op de rand van de Peel**. Tot de gemeente horen ook Liessel, Vlierden, Neerkant en Helenaveen. De rit vanuit ons magazijn in Aartselaar duurt **bijna anderhalf uur**.",
      "De Peel is een oud hoogveengebied dat grotendeels is afgegraven, en **Helenaveen** ontstond rond die turfwinning. Het centrum van Deurne is ouder, met kasteel Huize Deurne. In de kern en de dorpen staan vooral woningen en boerderijen.",
    ],
    bouw: {
      kop: "Peelgrond, oude boerderijen en nieuwe wijken",
      alineas: [
        "Op **de natte gronden rond de Peel** staat het grondwater hoger dan op het Kempische zand verder naar het westen. Een kelder of kruipruimte kan daar lang vochtig blijven. Wie zo'n ruimte bij een verbouwing wil afwerken, moet eerst het vocht eruit halen.",
        "In Deurne zelf gaat het om nieuwbouw met **een dekvloer die droog moet zijn** voor de vloerlegger komt, en om oudere woningen waar een badkamer of keuken vernieuwd wordt. In de Peeldorpen worden vaker boerderijen tot ruime woningen verbouwd.",
      ],
    },
    toestellen: [
      { key: "revolution", waarom: "**Voor een kelder of kruipruimte op natte Peelgrond**: deze adsorptiedroger werkt ook bij lage temperaturen en droogt via slangen." },
      { key: "ttk350", waarom: "**Voor nieuwbouw in Deurne of Liessel**: 70 liter per dag, de maat voor een verdieping met verse dekvloer en stucwerk." },
      { key: "teddh30", waarom: "**Voor een verbouwde boerderij die in de winter nog onverwarmd is**: 30 kW brengt een grote ruimte op temperatuur. Een 400 V-aansluiting is nodig." },
      { key: "ttv4500", waarom: "**In een ruime boerderijwoning** houdt deze ventilator de lucht in beweging, zodat de droger ook de verste kamers bereikt." },
    ],
    levering: {
      kop: "Levering in Deurne op afspraak, via de A67",
      alinea:
        "Naar Deurne rijden we **bijna anderhalf uur**, via de A67. Na uw boeking, waarin u een leverdatum kiest, stemmen we de leverdag met u af. Op die dag plaatst de technicus de toestellen en spreekt hij de ophaling af. Woont u in **Helenaveen of Neerkant**, vermeld dat dan bij de aanvraag.",
    },
    afhalen: {
      kop: "Zelf afhalen: zelden de snelste weg",
      alinea:
        "Vanuit Deurne is ons magazijn in Aartselaar **bijna anderhalf uur** rijden. Zelf afhalen loont dus zelden. Doet u het toch, neem dan een auto waarin het toestel **rechtop** kan staan.",
    },
    buren: ["helmond", "gemert-bakel", "asten", "venray", "horst-aan-de-maas"],
    faq: [
      {
        q: "Ik zoek een bouwdroger in Deurne bij Antwerpen. Ben ik hier juist?",
        a: "Deze pagina gaat over Deurne in Noord-Brabant. Woont u in het Antwerpse district Deurne, kijk dan op onze pagina over Antwerpen stad en districten. Dat district ligt op ongeveer twintig minuten van ons magazijn.",
      },
      {
        q: "Waarom blijft mijn kelder in de Peel vochtig?",
        a: "Omdat het grondwater in en rond de Peel vaak hoog staat en een kelder dan vocht van buitenaf opneemt. Een droger haalt dat vocht tijdens een verbouwing uit de lucht, maar dicht een lekkende kelderwand niet. Daarvoor is een waterdichting nodig.",
      },
      {
        q: "Leveren jullie ook in Helenaveen en Neerkant?",
        a: "Ja, alle kernen van de gemeente Deurne vallen in ons leveringsgebied, ook de Peeldorpen aan de oostkant. Omdat de rit lang is, spreken we de leverdag vooraf met u af.",
      },
      {
        q: "Wat als mijn verbouwing langer duurt dan gepland?",
        a: "Dan verlengt u de huur. U hoeft de toestellen niet terug te brengen: laat ons weten tot wanneer u ze nodig hebt, dan schuift de ophaling mee. De offerte toont vooraf wat een langere huur kost.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "asten",
    title: "Bouwdroger huren Asten, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Asten? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Asten",
    kicker: "Noord-Brabant · aan de Groote Peel",
    rit: { afstand: "circa 120 km", tijd: "ruim een uur" },
    intro: [
      "Asten ligt **tussen Helmond en Weert** aan de A67, met de kernen Asten, Heusden en Ommel. Aan de oostkant begint **de Groote Peel**, het nationaal park dat Asten deelt met Someren en Nederweert.",
      "Het dorp is bekend om Museum Klok & Peel, maar Asten is in de eerste plaats een woongemeente met een agrarisch buitengebied. Gebouwd wordt er vooral **in en rond de kernen**. Vanuit Aartselaar rijden we er **ruim een uur** naartoe.",
    ],
    bouw: {
      kop: "Tussen Peelgrond en zandgrond",
      alineas: [
        "**Richting de Groote Peel** wordt de bodem natter en staat het grondwater hoger. Een woning in het buitengebied met een kruipruimte of kelder kan daar in een natte winter klam blijven. Verbouwt u zo'n woning, haal dan eerst het vocht weg voordat er geïsoleerd of afgewerkt wordt.",
        "In de kern van Asten gaat het om de gewone vochtbronnen van een verbouwing: **een nieuwe dekvloer, stucwerk en tegelwerk**. Met een droger van het juiste formaat gaat dat vocht er een stuk sneller uit dan wanneer u het vanzelf laat drogen.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een woning met nieuwe dekvloer en stucwerk**: 70 liter per dag en een bereik tot 400 m³, voldoende voor een hele verdieping." },
      { key: "revolution", waarom: "**Voor een kruipruimte aan de Peelkant**: de adsorptiedroger werkt ook in een koude ruimte en blaast droge lucht via een slang onder de vloer." },
      { key: "radiaal2250", waarom: "**Deze radiaalventilator stuurt de lucht laag over een verse dekvloer**, zodat ook de hoeken en de ruimte onder de trap meedrogen." },
      { key: "teddh20", waarom: "Voor een **kleinere woning die in de winter verbouwd wordt**: 20 kW brengt de kamers op een temperatuur waarbij de droger goed werkt. Hij werkt op krachtstroom van 400 V." },
    ],
    levering: {
      kop: "Levering in Asten op afspraak, via de A67",
      alinea:
        "Asten heeft een eigen afrit aan de A67; vanuit Aartselaar rijden we er **ruim een uur** over. Bij uw boeking kiest u een leverdatum; daarna spreken we de leverdag samen af. Ligt uw woning **in het buitengebied**, laat dan weten of er een verharde weg tot aan de deur loopt.",
    },
    afhalen: {
      kop: "Zelf afhalen in Aartselaar",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ruim een uur** van Asten, bijna helemaal over de snelweg. Moet u toch in de buurt van Antwerpen zijn, dan kunt u een toestel op afspraak meenemen; anders is levering eenvoudiger. Vervoer de droger **altijd rechtop**.",
    },
    buren: ["someren", "deurne-nb", "helmond", "nederweert"],
    faq: [
      {
        q: "Woon ik in Heusden of Ommel ook binnen jullie leveringsgebied?",
        a: "Ja. Heusden en Ommel horen bij de gemeente Asten en vallen in ons leveringsgebied. De leverdag spreken we met u af, en op die dag komt de technicus de toestellen plaatsen.",
      },
      {
        q: "Werkt een bouwdroger in een koude kruipruimte?",
        a: "Een condensdroger werkt slecht onder ongeveer 15 °C. Voor een koude kruipruimte gebruiken we daarom een adsorptiedroger, die ook bij lage temperaturen vocht opneemt en droge lucht via een slang onder de vloer blaast.",
      },
      {
        q: "Hoe weet ik welke droger ik nodig heb?",
        a: "Geef bij uw aanvraag door hoe groot de ruimte is en wat er nat is: dekvloer, stucwerk of vocht van onderuit. Op basis daarvan stellen we een opstelling voor. Twijfelt u? Mail of bel ons gerust.",
      },
      {
        q: "Kan de droger blijven draaien als ik niet thuis ben?",
        a: "Ja. We sluiten standaard een condensslang aan op een afvoer, zodat het reservoir niet volloopt. Zonder afvoer stopt de droger vanzelf als het reservoir vol is, en moet u het af en toe legen.",
      },
    ],
    realisaties: [],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "someren",
    title: "Bouwdroger huren Someren, 100% Drooggarantie",
    description:
      "Bouwdroger huren in Someren? All-in droogpakket: vaste prijs en einddatum vooraf, levering en ophaling inbegrepen. 100% droog of u huurt kosteloos verder.",
    h1: "Bouwdroger huren in Someren",
    kicker: "Noord-Brabant · tussen heide en Peel",
    rit: { afstand: "circa 115 km", tijd: "ruim een uur" },
    intro: [
      "Someren ligt **tussen de Strabrechtse Heide en de Peel**, met de kernen Someren, Someren-Eind, Someren-Heide en Lierop. Aan de westkant liggen heide en bos, aan de oostkant natte Peelgronden. Van ons magazijn in Aartselaar naar Someren is het **ruim een uur** rijden.",
      "De Zuid-Willemsvaart loopt langs Someren-Eind, en de A67 heeft een afrit bij de gemeente. Voor bouwdroging maakt de ligging verschil: op **het hogere zand** blijft een woning van onderen meestal droog, richting de Peel komt er vocht uit de grond bij.",
    ],
    bouw: {
      kop: "Twee bodems in één gemeente",
      alineas: [
        "In Lierop en aan de westkant van Someren staan veel woningen op droge zandgrond. Daar komt het vocht bij een verbouwing bijna helemaal uit **de bouw zelf**: dekvloer, stucwerk en nieuwe binnenmuren. Een droger met een ventilator haalt dat eruit, zodat de schilder en de vloerlegger kunnen beginnen.",
        "Richting de Peel en Someren-Heide wordt de grond natter. Een kruipruimte kan daar **lang klam** blijven. Renoveert u daar een oudere woning, dan wilt u weten of het vocht in de vloer van de bouw komt of van onderuit. Een vochtmeting op meerdere plekken geeft daar uitsluitsel over.",
      ],
    },
    toestellen: [
      { key: "ttk350", waarom: "**Voor een verbouwing op droge zandgrond**: 70 liter per dag haalt het bouwvocht uit een hele verdieping tot 400 m³." },
      { key: "ttv4500", waarom: "**Houdt de lucht op een open benedenverdieping in beweging**, zodat de droger ook de muren en hoeken bereikt waar het stucwerk het dikst is." },
      { key: "revolution", waarom: "**Voor een kruipruimte aan de Peelkant**: de adsorptiedroger werkt ook als het onder de vloer koud is, en de slang brengt de droge lucht waar ze nodig is." },
      { key: "ttk170", waarom: "Voor **een slaapkamer of badkamer** die apart verbouwd wordt: compact en zuinig, op een standaard stopcontact." },
    ],
    levering: {
      kop: "Levering in Someren op afspraak",
      alinea:
        "Naar Someren rijden we **ruim een uur**, via de E34 en de A67. U kiest bij de boeking een leverdatum; de leverdag leggen we samen vast en waar het kan combineren we de rit met adressen in Asten of Helmond. **De technicus plaatst de toestellen** en laat zien hoe de condensafvoer werkt.",
    },
    afhalen: {
      kop: "Zelf afhalen: reken op ruim een uur",
      alinea:
        "Ons magazijn in Aartselaar ligt op **ruim een uur** van Someren. Voor de meeste klanten hier is levering praktischer. Haalt u toch zelf af, zorg dan voor **voldoende hoogte in de auto**: een droger moet rechtop staan.",
    },
    buren: ["asten", "heeze-leende", "geldrop-mierlo", "cranendonck", "nederweert"],
    faq: [
      {
        q: "Komt het vocht in mijn vloer van de verbouwing of uit de grond?",
        a: "Dat is aan de Peelkant van Someren een terechte vraag. Een vochtmeting op verschillende plekken laat zien of het vocht gelijk verdeeld is of van onderuit komt. Komt het uit de grond, dan pakt u eerst de oorzaak aan; een droger helpt dan alleen tijdelijk.",
      },
      {
        q: "Leveren jullie ook in Lierop en Someren-Heide?",
        a: "Ja, alle kernen van de gemeente Someren vallen in ons leveringsgebied. U kiest een leverdatum bij de boeking, en op de afgesproken dag plaatst en start de technicus de toestellen.",
      },
      {
        q: "Hoeveel water haalt een bouwdroger per dag uit een woning?",
        a: "Onze bouwdrogers halen tussen 50 en 110 liter per dag uit de lucht, gemeten onder gunstige omstandigheden. In de praktijk hangt het af van temperatuur, luchtvochtigheid en hoeveel vocht er nog in vloer en muren zit. Aan het begin van een droging is dat het meest.",
      },
      {
        q: "Wat moet ik regelen voordat de technicus komt?",
        a: "Zorg voor een vrij standaard stopcontact in de ruimte en sluit ramen en buitendeuren zoveel mogelijk. Is er een afvoer in de buurt, dan sluiten we de condensslang daarop aan. De rest regelt de technicus bij de plaatsing.",
      },
    ],
    realisaties: [],
  },
];

export const GEMEENTEN: Record<string, Gemeente> = Object.fromEntries(
  G.map((g) => [g.slug, g])
);
